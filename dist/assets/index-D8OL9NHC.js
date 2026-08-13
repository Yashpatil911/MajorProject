(function () {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const a of document.querySelectorAll('link[rel="modulepreload"]')) n(a);
  new MutationObserver((a) => {
    for (const u of a)
      if (u.type === "childList")
        for (const l of u.addedNodes)
          l.tagName === "LINK" && l.rel === "modulepreload" && n(l);
  }).observe(document, { childList: !0, subtree: !0 });
  function r(a) {
    const u = {};
    return (
      a.integrity && (u.integrity = a.integrity),
      a.referrerPolicy && (u.referrerPolicy = a.referrerPolicy),
      a.crossOrigin === "use-credentials"
        ? (u.credentials = "include")
        : a.crossOrigin === "anonymous"
          ? (u.credentials = "omit")
          : (u.credentials = "same-origin"),
      u
    );
  }
  function n(a) {
    if (a.ep) return;
    a.ep = !0;
    const u = r(a);
    fetch(a.href, u);
  }
})();
var Ml =
  typeof globalThis < "u"
    ? globalThis
    : typeof window < "u"
      ? window
      : typeof global < "u"
        ? global
        : typeof self < "u"
          ? self
          : {};
function qe(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default")
    ? e.default
    : e;
}
var dd = { exports: {} },
  mo = {},
  pd = { exports: {} },
  Ee = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var A1;
function AC() {
  if (A1) return Ee;
  A1 = 1;
  var e = Symbol.for("react.element"),
    t = Symbol.for("react.portal"),
    r = Symbol.for("react.fragment"),
    n = Symbol.for("react.strict_mode"),
    a = Symbol.for("react.profiler"),
    u = Symbol.for("react.provider"),
    l = Symbol.for("react.context"),
    c = Symbol.for("react.forward_ref"),
    f = Symbol.for("react.suspense"),
    p = Symbol.for("react.memo"),
    v = Symbol.for("react.lazy"),
    h = Symbol.iterator;
  function m(I) {
    return I === null || typeof I != "object"
      ? null
      : ((I = (h && I[h]) || I["@@iterator"]),
        typeof I == "function" ? I : null);
  }
  var x = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    _ = Object.assign,
    w = {};
  function b(I, q, se) {
    ((this.props = I),
      (this.context = q),
      (this.refs = w),
      (this.updater = se || x));
  }
  ((b.prototype.isReactComponent = {}),
    (b.prototype.setState = function (I, q) {
      if (typeof I != "object" && typeof I != "function" && I != null)
        throw Error(
          "setState(...): takes an object of state variables to update or a function which returns an object of state variables.",
        );
      this.updater.enqueueSetState(this, I, q, "setState");
    }),
    (b.prototype.forceUpdate = function (I) {
      this.updater.enqueueForceUpdate(this, I, "forceUpdate");
    }));
  function A() {}
  A.prototype = b.prototype;
  function E(I, q, se) {
    ((this.props = I),
      (this.context = q),
      (this.refs = w),
      (this.updater = se || x));
  }
  var T = (E.prototype = new A());
  ((T.constructor = E), _(T, b.prototype), (T.isPureReactComponent = !0));
  var j = Array.isArray,
    S = Object.prototype.hasOwnProperty,
    O = { current: null },
    k = { key: !0, ref: !0, __self: !0, __source: !0 };
  function M(I, q, se) {
    var he,
      ge = {},
      Se = null,
      Ce = null;
    if (q != null)
      for (he in (q.ref !== void 0 && (Ce = q.ref),
      q.key !== void 0 && (Se = "" + q.key),
      q))
        S.call(q, he) && !k.hasOwnProperty(he) && (ge[he] = q[he]);
    var Oe = arguments.length - 2;
    if (Oe === 1) ge.children = se;
    else if (1 < Oe) {
      for (var ae = Array(Oe), me = 0; me < Oe; me++)
        ae[me] = arguments[me + 2];
      ge.children = ae;
    }
    if (I && I.defaultProps)
      for (he in ((Oe = I.defaultProps), Oe))
        ge[he] === void 0 && (ge[he] = Oe[he]);
    return {
      $$typeof: e,
      type: I,
      key: Se,
      ref: Ce,
      props: ge,
      _owner: O.current,
    };
  }
  function $(I, q) {
    return {
      $$typeof: e,
      type: I.type,
      key: q,
      ref: I.ref,
      props: I.props,
      _owner: I._owner,
    };
  }
  function V(I) {
    return typeof I == "object" && I !== null && I.$$typeof === e;
  }
  function B(I) {
    var q = { "=": "=0", ":": "=2" };
    return (
      "$" +
      I.replace(/[=:]/g, function (se) {
        return q[se];
      })
    );
  }
  var L = /\/+/g;
  function H(I, q) {
    return typeof I == "object" && I !== null && I.key != null
      ? B("" + I.key)
      : q.toString(36);
  }
  function G(I, q, se, he, ge) {
    var Se = typeof I;
    (Se === "undefined" || Se === "boolean") && (I = null);
    var Ce = !1;
    if (I === null) Ce = !0;
    else
      switch (Se) {
        case "string":
        case "number":
          Ce = !0;
          break;
        case "object":
          switch (I.$$typeof) {
            case e:
            case t:
              Ce = !0;
          }
      }
    if (Ce)
      return (
        (Ce = I),
        (ge = ge(Ce)),
        (I = he === "" ? "." + H(Ce, 0) : he),
        j(ge)
          ? ((se = ""),
            I != null && (se = I.replace(L, "$&/") + "/"),
            G(ge, q, se, "", function (me) {
              return me;
            }))
          : ge != null &&
            (V(ge) &&
              (ge = $(
                ge,
                se +
                  (!ge.key || (Ce && Ce.key === ge.key)
                    ? ""
                    : ("" + ge.key).replace(L, "$&/") + "/") +
                  I,
              )),
            q.push(ge)),
        1
      );
    if (((Ce = 0), (he = he === "" ? "." : he + ":"), j(I)))
      for (var Oe = 0; Oe < I.length; Oe++) {
        Se = I[Oe];
        var ae = he + H(Se, Oe);
        Ce += G(Se, q, se, ae, ge);
      }
    else if (((ae = m(I)), typeof ae == "function"))
      for (I = ae.call(I), Oe = 0; !(Se = I.next()).done; )
        ((Se = Se.value),
          (ae = he + H(Se, Oe++)),
          (Ce += G(Se, q, se, ae, ge)));
    else if (Se === "object")
      throw (
        (q = String(I)),
        Error(
          "Objects are not valid as a React child (found: " +
            (q === "[object Object]"
              ? "object with keys {" + Object.keys(I).join(", ") + "}"
              : q) +
            "). If you meant to render a collection of children, use an array instead.",
        )
      );
    return Ce;
  }
  function K(I, q, se) {
    if (I == null) return I;
    var he = [],
      ge = 0;
    return (
      G(I, he, "", "", function (Se) {
        return q.call(se, Se, ge++);
      }),
      he
    );
  }
  function ee(I) {
    if (I._status === -1) {
      var q = I._result;
      ((q = q()),
        q.then(
          function (se) {
            (I._status === 0 || I._status === -1) &&
              ((I._status = 1), (I._result = se));
          },
          function (se) {
            (I._status === 0 || I._status === -1) &&
              ((I._status = 2), (I._result = se));
          },
        ),
        I._status === -1 && ((I._status = 0), (I._result = q)));
    }
    if (I._status === 1) return I._result.default;
    throw I._result;
  }
  var J = { current: null },
    W = { transition: null },
    Z = {
      ReactCurrentDispatcher: J,
      ReactCurrentBatchConfig: W,
      ReactCurrentOwner: O,
    };
  function X() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return (
    (Ee.Children = {
      map: K,
      forEach: function (I, q, se) {
        K(
          I,
          function () {
            q.apply(this, arguments);
          },
          se,
        );
      },
      count: function (I) {
        var q = 0;
        return (
          K(I, function () {
            q++;
          }),
          q
        );
      },
      toArray: function (I) {
        return (
          K(I, function (q) {
            return q;
          }) || []
        );
      },
      only: function (I) {
        if (!V(I))
          throw Error(
            "React.Children.only expected to receive a single React element child.",
          );
        return I;
      },
    }),
    (Ee.Component = b),
    (Ee.Fragment = r),
    (Ee.Profiler = a),
    (Ee.PureComponent = E),
    (Ee.StrictMode = n),
    (Ee.Suspense = f),
    (Ee.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Z),
    (Ee.act = X),
    (Ee.cloneElement = function (I, q, se) {
      if (I == null)
        throw Error(
          "React.cloneElement(...): The argument must be a React element, but you passed " +
            I +
            ".",
        );
      var he = _({}, I.props),
        ge = I.key,
        Se = I.ref,
        Ce = I._owner;
      if (q != null) {
        if (
          (q.ref !== void 0 && ((Se = q.ref), (Ce = O.current)),
          q.key !== void 0 && (ge = "" + q.key),
          I.type && I.type.defaultProps)
        )
          var Oe = I.type.defaultProps;
        for (ae in q)
          S.call(q, ae) &&
            !k.hasOwnProperty(ae) &&
            (he[ae] = q[ae] === void 0 && Oe !== void 0 ? Oe[ae] : q[ae]);
      }
      var ae = arguments.length - 2;
      if (ae === 1) he.children = se;
      else if (1 < ae) {
        Oe = Array(ae);
        for (var me = 0; me < ae; me++) Oe[me] = arguments[me + 2];
        he.children = Oe;
      }
      return {
        $$typeof: e,
        type: I.type,
        key: ge,
        ref: Se,
        props: he,
        _owner: Ce,
      };
    }),
    (Ee.createContext = function (I) {
      return (
        (I = {
          $$typeof: l,
          _currentValue: I,
          _currentValue2: I,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
          _defaultValue: null,
          _globalName: null,
        }),
        (I.Provider = { $$typeof: u, _context: I }),
        (I.Consumer = I)
      );
    }),
    (Ee.createElement = M),
    (Ee.createFactory = function (I) {
      var q = M.bind(null, I);
      return ((q.type = I), q);
    }),
    (Ee.createRef = function () {
      return { current: null };
    }),
    (Ee.forwardRef = function (I) {
      return { $$typeof: c, render: I };
    }),
    (Ee.isValidElement = V),
    (Ee.lazy = function (I) {
      return { $$typeof: v, _payload: { _status: -1, _result: I }, _init: ee };
    }),
    (Ee.memo = function (I, q) {
      return { $$typeof: p, type: I, compare: q === void 0 ? null : q };
    }),
    (Ee.startTransition = function (I) {
      var q = W.transition;
      W.transition = {};
      try {
        I();
      } finally {
        W.transition = q;
      }
    }),
    (Ee.unstable_act = X),
    (Ee.useCallback = function (I, q) {
      return J.current.useCallback(I, q);
    }),
    (Ee.useContext = function (I) {
      return J.current.useContext(I);
    }),
    (Ee.useDebugValue = function () {}),
    (Ee.useDeferredValue = function (I) {
      return J.current.useDeferredValue(I);
    }),
    (Ee.useEffect = function (I, q) {
      return J.current.useEffect(I, q);
    }),
    (Ee.useId = function () {
      return J.current.useId();
    }),
    (Ee.useImperativeHandle = function (I, q, se) {
      return J.current.useImperativeHandle(I, q, se);
    }),
    (Ee.useInsertionEffect = function (I, q) {
      return J.current.useInsertionEffect(I, q);
    }),
    (Ee.useLayoutEffect = function (I, q) {
      return J.current.useLayoutEffect(I, q);
    }),
    (Ee.useMemo = function (I, q) {
      return J.current.useMemo(I, q);
    }),
    (Ee.useReducer = function (I, q, se) {
      return J.current.useReducer(I, q, se);
    }),
    (Ee.useRef = function (I) {
      return J.current.useRef(I);
    }),
    (Ee.useState = function (I) {
      return J.current.useState(I);
    }),
    (Ee.useSyncExternalStore = function (I, q, se) {
      return J.current.useSyncExternalStore(I, q, se);
    }),
    (Ee.useTransition = function () {
      return J.current.useTransition();
    }),
    (Ee.version = "18.3.1"),
    Ee
  );
}
var E1;
function Nm() {
  return (E1 || ((E1 = 1), (pd.exports = AC())), pd.exports);
}
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var T1;
function EC() {
  if (T1) return mo;
  T1 = 1;
  var e = Nm(),
    t = Symbol.for("react.element"),
    r = Symbol.for("react.fragment"),
    n = Object.prototype.hasOwnProperty,
    a = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
    u = { key: !0, ref: !0, __self: !0, __source: !0 };
  function l(c, f, p) {
    var v,
      h = {},
      m = null,
      x = null;
    (p !== void 0 && (m = "" + p),
      f.key !== void 0 && (m = "" + f.key),
      f.ref !== void 0 && (x = f.ref));
    for (v in f) n.call(f, v) && !u.hasOwnProperty(v) && (h[v] = f[v]);
    if (c && c.defaultProps)
      for (v in ((f = c.defaultProps), f)) h[v] === void 0 && (h[v] = f[v]);
    return {
      $$typeof: t,
      type: c,
      key: m,
      ref: x,
      props: h,
      _owner: a.current,
    };
  }
  return ((mo.Fragment = r), (mo.jsx = l), (mo.jsxs = l), mo);
}
var j1;
function TC() {
  return (j1 || ((j1 = 1), (dd.exports = EC())), dd.exports);
}
var Q = TC(),
  oe = Nm();
const D = qe(oe);
var Il = {},
  hd = { exports: {} },
  qt = {},
  vd = { exports: {} },
  yd = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var k1;
function jC() {
  return (
    k1 ||
      ((k1 = 1),
      (function (e) {
        function t(W, Z) {
          var X = W.length;
          W.push(Z);
          e: for (; 0 < X; ) {
            var I = (X - 1) >>> 1,
              q = W[I];
            if (0 < a(q, Z)) ((W[I] = Z), (W[X] = q), (X = I));
            else break e;
          }
        }
        function r(W) {
          return W.length === 0 ? null : W[0];
        }
        function n(W) {
          if (W.length === 0) return null;
          var Z = W[0],
            X = W.pop();
          if (X !== Z) {
            W[0] = X;
            e: for (var I = 0, q = W.length, se = q >>> 1; I < se; ) {
              var he = 2 * (I + 1) - 1,
                ge = W[he],
                Se = he + 1,
                Ce = W[Se];
              if (0 > a(ge, X))
                Se < q && 0 > a(Ce, ge)
                  ? ((W[I] = Ce), (W[Se] = X), (I = Se))
                  : ((W[I] = ge), (W[he] = X), (I = he));
              else if (Se < q && 0 > a(Ce, X))
                ((W[I] = Ce), (W[Se] = X), (I = Se));
              else break e;
            }
          }
          return Z;
        }
        function a(W, Z) {
          var X = W.sortIndex - Z.sortIndex;
          return X !== 0 ? X : W.id - Z.id;
        }
        if (
          typeof performance == "object" &&
          typeof performance.now == "function"
        ) {
          var u = performance;
          e.unstable_now = function () {
            return u.now();
          };
        } else {
          var l = Date,
            c = l.now();
          e.unstable_now = function () {
            return l.now() - c;
          };
        }
        var f = [],
          p = [],
          v = 1,
          h = null,
          m = 3,
          x = !1,
          _ = !1,
          w = !1,
          b = typeof setTimeout == "function" ? setTimeout : null,
          A = typeof clearTimeout == "function" ? clearTimeout : null,
          E = typeof setImmediate < "u" ? setImmediate : null;
        typeof navigator < "u" &&
          navigator.scheduling !== void 0 &&
          navigator.scheduling.isInputPending !== void 0 &&
          navigator.scheduling.isInputPending.bind(navigator.scheduling);
        function T(W) {
          for (var Z = r(p); Z !== null; ) {
            if (Z.callback === null) n(p);
            else if (Z.startTime <= W)
              (n(p), (Z.sortIndex = Z.expirationTime), t(f, Z));
            else break;
            Z = r(p);
          }
        }
        function j(W) {
          if (((w = !1), T(W), !_))
            if (r(f) !== null) ((_ = !0), ee(S));
            else {
              var Z = r(p);
              Z !== null && J(j, Z.startTime - W);
            }
        }
        function S(W, Z) {
          ((_ = !1), w && ((w = !1), A(M), (M = -1)), (x = !0));
          var X = m;
          try {
            for (
              T(Z), h = r(f);
              h !== null && (!(h.expirationTime > Z) || (W && !B()));
            ) {
              var I = h.callback;
              if (typeof I == "function") {
                ((h.callback = null), (m = h.priorityLevel));
                var q = I(h.expirationTime <= Z);
                ((Z = e.unstable_now()),
                  typeof q == "function"
                    ? (h.callback = q)
                    : h === r(f) && n(f),
                  T(Z));
              } else n(f);
              h = r(f);
            }
            if (h !== null) var se = !0;
            else {
              var he = r(p);
              (he !== null && J(j, he.startTime - Z), (se = !1));
            }
            return se;
          } finally {
            ((h = null), (m = X), (x = !1));
          }
        }
        var O = !1,
          k = null,
          M = -1,
          $ = 5,
          V = -1;
        function B() {
          return !(e.unstable_now() - V < $);
        }
        function L() {
          if (k !== null) {
            var W = e.unstable_now();
            V = W;
            var Z = !0;
            try {
              Z = k(!0, W);
            } finally {
              Z ? H() : ((O = !1), (k = null));
            }
          } else O = !1;
        }
        var H;
        if (typeof E == "function")
          H = function () {
            E(L);
          };
        else if (typeof MessageChannel < "u") {
          var G = new MessageChannel(),
            K = G.port2;
          ((G.port1.onmessage = L),
            (H = function () {
              K.postMessage(null);
            }));
        } else
          H = function () {
            b(L, 0);
          };
        function ee(W) {
          ((k = W), O || ((O = !0), H()));
        }
        function J(W, Z) {
          M = b(function () {
            W(e.unstable_now());
          }, Z);
        }
        ((e.unstable_IdlePriority = 5),
          (e.unstable_ImmediatePriority = 1),
          (e.unstable_LowPriority = 4),
          (e.unstable_NormalPriority = 3),
          (e.unstable_Profiling = null),
          (e.unstable_UserBlockingPriority = 2),
          (e.unstable_cancelCallback = function (W) {
            W.callback = null;
          }),
          (e.unstable_continueExecution = function () {
            _ || x || ((_ = !0), ee(S));
          }),
          (e.unstable_forceFrameRate = function (W) {
            0 > W || 125 < W
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
                )
              : ($ = 0 < W ? Math.floor(1e3 / W) : 5);
          }),
          (e.unstable_getCurrentPriorityLevel = function () {
            return m;
          }),
          (e.unstable_getFirstCallbackNode = function () {
            return r(f);
          }),
          (e.unstable_next = function (W) {
            switch (m) {
              case 1:
              case 2:
              case 3:
                var Z = 3;
                break;
              default:
                Z = m;
            }
            var X = m;
            m = Z;
            try {
              return W();
            } finally {
              m = X;
            }
          }),
          (e.unstable_pauseExecution = function () {}),
          (e.unstable_requestPaint = function () {}),
          (e.unstable_runWithPriority = function (W, Z) {
            switch (W) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                W = 3;
            }
            var X = m;
            m = W;
            try {
              return Z();
            } finally {
              m = X;
            }
          }),
          (e.unstable_scheduleCallback = function (W, Z, X) {
            var I = e.unstable_now();
            switch (
              (typeof X == "object" && X !== null
                ? ((X = X.delay),
                  (X = typeof X == "number" && 0 < X ? I + X : I))
                : (X = I),
              W)
            ) {
              case 1:
                var q = -1;
                break;
              case 2:
                q = 250;
                break;
              case 5:
                q = 1073741823;
                break;
              case 4:
                q = 1e4;
                break;
              default:
                q = 5e3;
            }
            return (
              (q = X + q),
              (W = {
                id: v++,
                callback: Z,
                priorityLevel: W,
                startTime: X,
                expirationTime: q,
                sortIndex: -1,
              }),
              X > I
                ? ((W.sortIndex = X),
                  t(p, W),
                  r(f) === null &&
                    W === r(p) &&
                    (w ? (A(M), (M = -1)) : (w = !0), J(j, X - I)))
                : ((W.sortIndex = q), t(f, W), _ || x || ((_ = !0), ee(S))),
              W
            );
          }),
          (e.unstable_shouldYield = B),
          (e.unstable_wrapCallback = function (W) {
            var Z = m;
            return function () {
              var X = m;
              m = Z;
              try {
                return W.apply(this, arguments);
              } finally {
                m = X;
              }
            };
          }));
      })(yd)),
    yd
  );
}
var C1;
function kC() {
  return (C1 || ((C1 = 1), (vd.exports = jC())), vd.exports);
}
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var M1;
function CC() {
  if (M1) return qt;
  M1 = 1;
  var e = Nm(),
    t = kC();
  function r(i) {
    for (
      var o = "https://reactjs.org/docs/error-decoder.html?invariant=" + i,
        s = 1;
      s < arguments.length;
      s++
    )
      o += "&args[]=" + encodeURIComponent(arguments[s]);
    return (
      "Minified React error #" +
      i +
      "; visit " +
      o +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  var n = new Set(),
    a = {};
  function u(i, o) {
    (l(i, o), l(i + "Capture", o));
  }
  function l(i, o) {
    for (a[i] = o, i = 0; i < o.length; i++) n.add(o[i]);
  }
  var c = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    f = Object.prototype.hasOwnProperty,
    p =
      /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
    v = {},
    h = {};
  function m(i) {
    return f.call(h, i)
      ? !0
      : f.call(v, i)
        ? !1
        : p.test(i)
          ? (h[i] = !0)
          : ((v[i] = !0), !1);
  }
  function x(i, o, s, d) {
    if (s !== null && s.type === 0) return !1;
    switch (typeof o) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return d
          ? !1
          : s !== null
            ? !s.acceptsBooleans
            : ((i = i.toLowerCase().slice(0, 5)),
              i !== "data-" && i !== "aria-");
      default:
        return !1;
    }
  }
  function _(i, o, s, d) {
    if (o === null || typeof o > "u" || x(i, o, s, d)) return !0;
    if (d) return !1;
    if (s !== null)
      switch (s.type) {
        case 3:
          return !o;
        case 4:
          return o === !1;
        case 5:
          return isNaN(o);
        case 6:
          return isNaN(o) || 1 > o;
      }
    return !1;
  }
  function w(i, o, s, d, y, g, P) {
    ((this.acceptsBooleans = o === 2 || o === 3 || o === 4),
      (this.attributeName = d),
      (this.attributeNamespace = y),
      (this.mustUseProperty = s),
      (this.propertyName = i),
      (this.type = o),
      (this.sanitizeURL = g),
      (this.removeEmptyString = P));
  }
  var b = {};
  ("children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
    .split(" ")
    .forEach(function (i) {
      b[i] = new w(i, 0, !1, i, null, !1, !1);
    }),
    [
      ["acceptCharset", "accept-charset"],
      ["className", "class"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
    ].forEach(function (i) {
      var o = i[0];
      b[o] = new w(o, 1, !1, i[1], null, !1, !1);
    }),
    ["contentEditable", "draggable", "spellCheck", "value"].forEach(
      function (i) {
        b[i] = new w(i, 2, !1, i.toLowerCase(), null, !1, !1);
      },
    ),
    [
      "autoReverse",
      "externalResourcesRequired",
      "focusable",
      "preserveAlpha",
    ].forEach(function (i) {
      b[i] = new w(i, 2, !1, i, null, !1, !1);
    }),
    "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
      .split(" ")
      .forEach(function (i) {
        b[i] = new w(i, 3, !1, i.toLowerCase(), null, !1, !1);
      }),
    ["checked", "multiple", "muted", "selected"].forEach(function (i) {
      b[i] = new w(i, 3, !0, i, null, !1, !1);
    }),
    ["capture", "download"].forEach(function (i) {
      b[i] = new w(i, 4, !1, i, null, !1, !1);
    }),
    ["cols", "rows", "size", "span"].forEach(function (i) {
      b[i] = new w(i, 6, !1, i, null, !1, !1);
    }),
    ["rowSpan", "start"].forEach(function (i) {
      b[i] = new w(i, 5, !1, i.toLowerCase(), null, !1, !1);
    }));
  var A = /[\-:]([a-z])/g;
  function E(i) {
    return i[1].toUpperCase();
  }
  ("accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
    .split(" ")
    .forEach(function (i) {
      var o = i.replace(A, E);
      b[o] = new w(o, 1, !1, i, null, !1, !1);
    }),
    "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
      .split(" ")
      .forEach(function (i) {
        var o = i.replace(A, E);
        b[o] = new w(o, 1, !1, i, "http://www.w3.org/1999/xlink", !1, !1);
      }),
    ["xml:base", "xml:lang", "xml:space"].forEach(function (i) {
      var o = i.replace(A, E);
      b[o] = new w(o, 1, !1, i, "http://www.w3.org/XML/1998/namespace", !1, !1);
    }),
    ["tabIndex", "crossOrigin"].forEach(function (i) {
      b[i] = new w(i, 1, !1, i.toLowerCase(), null, !1, !1);
    }),
    (b.xlinkHref = new w(
      "xlinkHref",
      1,
      !1,
      "xlink:href",
      "http://www.w3.org/1999/xlink",
      !0,
      !1,
    )),
    ["src", "href", "action", "formAction"].forEach(function (i) {
      b[i] = new w(i, 1, !1, i.toLowerCase(), null, !0, !0);
    }));
  function T(i, o, s, d) {
    var y = b.hasOwnProperty(o) ? b[o] : null;
    (y !== null
      ? y.type !== 0
      : d ||
        !(2 < o.length) ||
        (o[0] !== "o" && o[0] !== "O") ||
        (o[1] !== "n" && o[1] !== "N")) &&
      (_(o, s, y, d) && (s = null),
      d || y === null
        ? m(o) &&
          (s === null ? i.removeAttribute(o) : i.setAttribute(o, "" + s))
        : y.mustUseProperty
          ? (i[y.propertyName] = s === null ? (y.type === 3 ? !1 : "") : s)
          : ((o = y.attributeName),
            (d = y.attributeNamespace),
            s === null
              ? i.removeAttribute(o)
              : ((y = y.type),
                (s = y === 3 || (y === 4 && s === !0) ? "" : "" + s),
                d ? i.setAttributeNS(d, o, s) : i.setAttribute(o, s))));
  }
  var j = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
    S = Symbol.for("react.element"),
    O = Symbol.for("react.portal"),
    k = Symbol.for("react.fragment"),
    M = Symbol.for("react.strict_mode"),
    $ = Symbol.for("react.profiler"),
    V = Symbol.for("react.provider"),
    B = Symbol.for("react.context"),
    L = Symbol.for("react.forward_ref"),
    H = Symbol.for("react.suspense"),
    G = Symbol.for("react.suspense_list"),
    K = Symbol.for("react.memo"),
    ee = Symbol.for("react.lazy"),
    J = Symbol.for("react.offscreen"),
    W = Symbol.iterator;
  function Z(i) {
    return i === null || typeof i != "object"
      ? null
      : ((i = (W && i[W]) || i["@@iterator"]),
        typeof i == "function" ? i : null);
  }
  var X = Object.assign,
    I;
  function q(i) {
    if (I === void 0)
      try {
        throw Error();
      } catch (s) {
        var o = s.stack.trim().match(/\n( *(at )?)/);
        I = (o && o[1]) || "";
      }
    return (
      `
` +
      I +
      i
    );
  }
  var se = !1;
  function he(i, o) {
    if (!i || se) return "";
    se = !0;
    var s = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (o)
        if (
          ((o = function () {
            throw Error();
          }),
          Object.defineProperty(o.prototype, "props", {
            set: function () {
              throw Error();
            },
          }),
          typeof Reflect == "object" && Reflect.construct)
        ) {
          try {
            Reflect.construct(o, []);
          } catch (U) {
            var d = U;
          }
          Reflect.construct(i, [], o);
        } else {
          try {
            o.call();
          } catch (U) {
            d = U;
          }
          i.call(o.prototype);
        }
      else {
        try {
          throw Error();
        } catch (U) {
          d = U;
        }
        i();
      }
    } catch (U) {
      if (U && d && typeof U.stack == "string") {
        for (
          var y = U.stack.split(`
`),
            g = d.stack.split(`
`),
            P = y.length - 1,
            C = g.length - 1;
          1 <= P && 0 <= C && y[P] !== g[C];
        )
          C--;
        for (; 1 <= P && 0 <= C; P--, C--)
          if (y[P] !== g[C]) {
            if (P !== 1 || C !== 1)
              do
                if ((P--, C--, 0 > C || y[P] !== g[C])) {
                  var N =
                    `
` + y[P].replace(" at new ", " at ");
                  return (
                    i.displayName &&
                      N.includes("<anonymous>") &&
                      (N = N.replace("<anonymous>", i.displayName)),
                    N
                  );
                }
              while (1 <= P && 0 <= C);
            break;
          }
      }
    } finally {
      ((se = !1), (Error.prepareStackTrace = s));
    }
    return (i = i ? i.displayName || i.name : "") ? q(i) : "";
  }
  function ge(i) {
    switch (i.tag) {
      case 5:
        return q(i.type);
      case 16:
        return q("Lazy");
      case 13:
        return q("Suspense");
      case 19:
        return q("SuspenseList");
      case 0:
      case 2:
      case 15:
        return ((i = he(i.type, !1)), i);
      case 11:
        return ((i = he(i.type.render, !1)), i);
      case 1:
        return ((i = he(i.type, !0)), i);
      default:
        return "";
    }
  }
  function Se(i) {
    if (i == null) return null;
    if (typeof i == "function") return i.displayName || i.name || null;
    if (typeof i == "string") return i;
    switch (i) {
      case k:
        return "Fragment";
      case O:
        return "Portal";
      case $:
        return "Profiler";
      case M:
        return "StrictMode";
      case H:
        return "Suspense";
      case G:
        return "SuspenseList";
    }
    if (typeof i == "object")
      switch (i.$$typeof) {
        case B:
          return (i.displayName || "Context") + ".Consumer";
        case V:
          return (i._context.displayName || "Context") + ".Provider";
        case L:
          var o = i.render;
          return (
            (i = i.displayName),
            i ||
              ((i = o.displayName || o.name || ""),
              (i = i !== "" ? "ForwardRef(" + i + ")" : "ForwardRef")),
            i
          );
        case K:
          return (
            (o = i.displayName || null),
            o !== null ? o : Se(i.type) || "Memo"
          );
        case ee:
          ((o = i._payload), (i = i._init));
          try {
            return Se(i(o));
          } catch {}
      }
    return null;
  }
  function Ce(i) {
    var o = i.type;
    switch (i.tag) {
      case 24:
        return "Cache";
      case 9:
        return (o.displayName || "Context") + ".Consumer";
      case 10:
        return (o._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return (
          (i = o.render),
          (i = i.displayName || i.name || ""),
          o.displayName || (i !== "" ? "ForwardRef(" + i + ")" : "ForwardRef")
        );
      case 7:
        return "Fragment";
      case 5:
        return o;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return Se(o);
      case 8:
        return o === M ? "StrictMode" : "Mode";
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
        if (typeof o == "function") return o.displayName || o.name || null;
        if (typeof o == "string") return o;
    }
    return null;
  }
  function Oe(i) {
    switch (typeof i) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return i;
      case "object":
        return i;
      default:
        return "";
    }
  }
  function ae(i) {
    var o = i.type;
    return (
      (i = i.nodeName) &&
      i.toLowerCase() === "input" &&
      (o === "checkbox" || o === "radio")
    );
  }
  function me(i) {
    var o = ae(i) ? "checked" : "value",
      s = Object.getOwnPropertyDescriptor(i.constructor.prototype, o),
      d = "" + i[o];
    if (
      !i.hasOwnProperty(o) &&
      typeof s < "u" &&
      typeof s.get == "function" &&
      typeof s.set == "function"
    ) {
      var y = s.get,
        g = s.set;
      return (
        Object.defineProperty(i, o, {
          configurable: !0,
          get: function () {
            return y.call(this);
          },
          set: function (P) {
            ((d = "" + P), g.call(this, P));
          },
        }),
        Object.defineProperty(i, o, { enumerable: s.enumerable }),
        {
          getValue: function () {
            return d;
          },
          setValue: function (P) {
            d = "" + P;
          },
          stopTracking: function () {
            ((i._valueTracker = null), delete i[o]);
          },
        }
      );
    }
  }
  function Pe(i) {
    i._valueTracker || (i._valueTracker = me(i));
  }
  function ne(i) {
    if (!i) return !1;
    var o = i._valueTracker;
    if (!o) return !0;
    var s = o.getValue(),
      d = "";
    return (
      i && (d = ae(i) ? (i.checked ? "true" : "false") : i.value),
      (i = d),
      i !== s ? (o.setValue(i), !0) : !1
    );
  }
  function Fe(i) {
    if (
      ((i = i || (typeof document < "u" ? document : void 0)), typeof i > "u")
    )
      return null;
    try {
      return i.activeElement || i.body;
    } catch {
      return i.body;
    }
  }
  function Te(i, o) {
    var s = o.checked;
    return X({}, o, {
      defaultChecked: void 0,
      defaultValue: void 0,
      value: void 0,
      checked: s ?? i._wrapperState.initialChecked,
    });
  }
  function Je(i, o) {
    var s = o.defaultValue == null ? "" : o.defaultValue,
      d = o.checked != null ? o.checked : o.defaultChecked;
    ((s = Oe(o.value != null ? o.value : s)),
      (i._wrapperState = {
        initialChecked: d,
        initialValue: s,
        controlled:
          o.type === "checkbox" || o.type === "radio"
            ? o.checked != null
            : o.value != null,
      }));
  }
  function et(i, o) {
    ((o = o.checked), o != null && T(i, "checked", o, !1));
  }
  function ht(i, o) {
    et(i, o);
    var s = Oe(o.value),
      d = o.type;
    if (s != null)
      d === "number"
        ? ((s === 0 && i.value === "") || i.value != s) && (i.value = "" + s)
        : i.value !== "" + s && (i.value = "" + s);
    else if (d === "submit" || d === "reset") {
      i.removeAttribute("value");
      return;
    }
    (o.hasOwnProperty("value")
      ? Ar(i, o.type, s)
      : o.hasOwnProperty("defaultValue") && Ar(i, o.type, Oe(o.defaultValue)),
      o.checked == null &&
        o.defaultChecked != null &&
        (i.defaultChecked = !!o.defaultChecked));
  }
  function fr(i, o, s) {
    if (o.hasOwnProperty("value") || o.hasOwnProperty("defaultValue")) {
      var d = o.type;
      if (
        !(
          (d !== "submit" && d !== "reset") ||
          (o.value !== void 0 && o.value !== null)
        )
      )
        return;
      ((o = "" + i._wrapperState.initialValue),
        s || o === i.value || (i.value = o),
        (i.defaultValue = o));
    }
    ((s = i.name),
      s !== "" && (i.name = ""),
      (i.defaultChecked = !!i._wrapperState.initialChecked),
      s !== "" && (i.name = s));
  }
  function Ar(i, o, s) {
    (o !== "number" || Fe(i.ownerDocument) !== i) &&
      (s == null
        ? (i.defaultValue = "" + i._wrapperState.initialValue)
        : i.defaultValue !== "" + s && (i.defaultValue = "" + s));
  }
  var Er = Array.isArray;
  function Nt(i, o, s, d) {
    if (((i = i.options), o)) {
      o = {};
      for (var y = 0; y < s.length; y++) o["$" + s[y]] = !0;
      for (s = 0; s < i.length; s++)
        ((y = o.hasOwnProperty("$" + i[s].value)),
          i[s].selected !== y && (i[s].selected = y),
          y && d && (i[s].defaultSelected = !0));
    } else {
      for (s = "" + Oe(s), o = null, y = 0; y < i.length; y++) {
        if (i[y].value === s) {
          ((i[y].selected = !0), d && (i[y].defaultSelected = !0));
          return;
        }
        o !== null || i[y].disabled || (o = i[y]);
      }
      o !== null && (o.selected = !0);
    }
  }
  function dr(i, o) {
    if (o.dangerouslySetInnerHTML != null) throw Error(r(91));
    return X({}, o, {
      value: void 0,
      defaultValue: void 0,
      children: "" + i._wrapperState.initialValue,
    });
  }
  function mi(i, o) {
    var s = o.value;
    if (s == null) {
      if (((s = o.children), (o = o.defaultValue), s != null)) {
        if (o != null) throw Error(r(92));
        if (Er(s)) {
          if (1 < s.length) throw Error(r(93));
          s = s[0];
        }
        o = s;
      }
      (o == null && (o = ""), (s = o));
    }
    i._wrapperState = { initialValue: Oe(s) };
  }
  function ka(i, o) {
    var s = Oe(o.value),
      d = Oe(o.defaultValue);
    (s != null &&
      ((s = "" + s),
      s !== i.value && (i.value = s),
      o.defaultValue == null && i.defaultValue !== s && (i.defaultValue = s)),
      d != null && (i.defaultValue = "" + d));
  }
  function Ca(i) {
    var o = i.textContent;
    o === i._wrapperState.initialValue &&
      o !== "" &&
      o !== null &&
      (i.value = o);
  }
  function Bg(i) {
    switch (i) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function _c(i, o) {
    return i == null || i === "http://www.w3.org/1999/xhtml"
      ? Bg(o)
      : i === "http://www.w3.org/2000/svg" && o === "foreignObject"
        ? "http://www.w3.org/1999/xhtml"
        : i;
  }
  var Ou,
    qg = (function (i) {
      return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
        ? function (o, s, d, y) {
            MSApp.execUnsafeLocalFunction(function () {
              return i(o, s, d, y);
            });
          }
        : i;
    })(function (i, o) {
      if (i.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in i)
        i.innerHTML = o;
      else {
        for (
          Ou = Ou || document.createElement("div"),
            Ou.innerHTML = "<svg>" + o.valueOf().toString() + "</svg>",
            o = Ou.firstChild;
          i.firstChild;
        )
          i.removeChild(i.firstChild);
        for (; o.firstChild; ) i.appendChild(o.firstChild);
      }
    });
  function Ma(i, o) {
    if (o) {
      var s = i.firstChild;
      if (s && s === i.lastChild && s.nodeType === 3) {
        s.nodeValue = o;
        return;
      }
    }
    i.textContent = o;
  }
  var Ia = {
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
      strokeWidth: !0,
    },
    kj = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Ia).forEach(function (i) {
    kj.forEach(function (o) {
      ((o = o + i.charAt(0).toUpperCase() + i.substring(1)), (Ia[o] = Ia[i]));
    });
  });
  function Fg(i, o, s) {
    return o == null || typeof o == "boolean" || o === ""
      ? ""
      : s || typeof o != "number" || o === 0 || (Ia.hasOwnProperty(i) && Ia[i])
        ? ("" + o).trim()
        : o + "px";
  }
  function zg(i, o) {
    i = i.style;
    for (var s in o)
      if (o.hasOwnProperty(s)) {
        var d = s.indexOf("--") === 0,
          y = Fg(s, o[s], d);
        (s === "float" && (s = "cssFloat"),
          d ? i.setProperty(s, y) : (i[s] = y));
      }
  }
  var Cj = X(
    { menuitem: !0 },
    {
      area: !0,
      base: !0,
      br: !0,
      col: !0,
      embed: !0,
      hr: !0,
      img: !0,
      input: !0,
      keygen: !0,
      link: !0,
      meta: !0,
      param: !0,
      source: !0,
      track: !0,
      wbr: !0,
    },
  );
  function Sc(i, o) {
    if (o) {
      if (Cj[i] && (o.children != null || o.dangerouslySetInnerHTML != null))
        throw Error(r(137, i));
      if (o.dangerouslySetInnerHTML != null) {
        if (o.children != null) throw Error(r(60));
        if (
          typeof o.dangerouslySetInnerHTML != "object" ||
          !("__html" in o.dangerouslySetInnerHTML)
        )
          throw Error(r(61));
      }
      if (o.style != null && typeof o.style != "object") throw Error(r(62));
    }
  }
  function Oc(i, o) {
    if (i.indexOf("-") === -1) return typeof o.is == "string";
    switch (i) {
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
  var Pc = null;
  function Ac(i) {
    return (
      (i = i.target || i.srcElement || window),
      i.correspondingUseElement && (i = i.correspondingUseElement),
      i.nodeType === 3 ? i.parentNode : i
    );
  }
  var Ec = null,
    gi = null,
    bi = null;
  function Ug(i) {
    if ((i = to(i))) {
      if (typeof Ec != "function") throw Error(r(280));
      var o = i.stateNode;
      o && ((o = Gu(o)), Ec(i.stateNode, i.type, o));
    }
  }
  function Wg(i) {
    gi ? (bi ? bi.push(i) : (bi = [i])) : (gi = i);
  }
  function Hg() {
    if (gi) {
      var i = gi,
        o = bi;
      if (((bi = gi = null), Ug(i), o)) for (i = 0; i < o.length; i++) Ug(o[i]);
    }
  }
  function Vg(i, o) {
    return i(o);
  }
  function Gg() {}
  var Tc = !1;
  function Kg(i, o, s) {
    if (Tc) return i(o, s);
    Tc = !0;
    try {
      return Vg(i, o, s);
    } finally {
      ((Tc = !1), (gi !== null || bi !== null) && (Gg(), Hg()));
    }
  }
  function Na(i, o) {
    var s = i.stateNode;
    if (s === null) return null;
    var d = Gu(s);
    if (d === null) return null;
    s = d[o];
    e: switch (o) {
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
        ((d = !d.disabled) ||
          ((i = i.type),
          (d = !(
            i === "button" ||
            i === "input" ||
            i === "select" ||
            i === "textarea"
          ))),
          (i = !d));
        break e;
      default:
        i = !1;
    }
    if (i) return null;
    if (s && typeof s != "function") throw Error(r(231, o, typeof s));
    return s;
  }
  var jc = !1;
  if (c)
    try {
      var $a = {};
      (Object.defineProperty($a, "passive", {
        get: function () {
          jc = !0;
        },
      }),
        window.addEventListener("test", $a, $a),
        window.removeEventListener("test", $a, $a));
    } catch {
      jc = !1;
    }
  function Mj(i, o, s, d, y, g, P, C, N) {
    var U = Array.prototype.slice.call(arguments, 3);
    try {
      o.apply(s, U);
    } catch (re) {
      this.onError(re);
    }
  }
  var Ra = !1,
    Pu = null,
    Au = !1,
    kc = null,
    Ij = {
      onError: function (i) {
        ((Ra = !0), (Pu = i));
      },
    };
  function Nj(i, o, s, d, y, g, P, C, N) {
    ((Ra = !1), (Pu = null), Mj.apply(Ij, arguments));
  }
  function $j(i, o, s, d, y, g, P, C, N) {
    if ((Nj.apply(this, arguments), Ra)) {
      if (Ra) {
        var U = Pu;
        ((Ra = !1), (Pu = null));
      } else throw Error(r(198));
      Au || ((Au = !0), (kc = U));
    }
  }
  function qn(i) {
    var o = i,
      s = i;
    if (i.alternate) for (; o.return; ) o = o.return;
    else {
      i = o;
      do ((o = i), (o.flags & 4098) !== 0 && (s = o.return), (i = o.return));
      while (i);
    }
    return o.tag === 3 ? s : null;
  }
  function Xg(i) {
    if (i.tag === 13) {
      var o = i.memoizedState;
      if (
        (o === null && ((i = i.alternate), i !== null && (o = i.memoizedState)),
        o !== null)
      )
        return o.dehydrated;
    }
    return null;
  }
  function Yg(i) {
    if (qn(i) !== i) throw Error(r(188));
  }
  function Rj(i) {
    var o = i.alternate;
    if (!o) {
      if (((o = qn(i)), o === null)) throw Error(r(188));
      return o !== i ? null : i;
    }
    for (var s = i, d = o; ; ) {
      var y = s.return;
      if (y === null) break;
      var g = y.alternate;
      if (g === null) {
        if (((d = y.return), d !== null)) {
          s = d;
          continue;
        }
        break;
      }
      if (y.child === g.child) {
        for (g = y.child; g; ) {
          if (g === s) return (Yg(y), i);
          if (g === d) return (Yg(y), o);
          g = g.sibling;
        }
        throw Error(r(188));
      }
      if (s.return !== d.return) ((s = y), (d = g));
      else {
        for (var P = !1, C = y.child; C; ) {
          if (C === s) {
            ((P = !0), (s = y), (d = g));
            break;
          }
          if (C === d) {
            ((P = !0), (d = y), (s = g));
            break;
          }
          C = C.sibling;
        }
        if (!P) {
          for (C = g.child; C; ) {
            if (C === s) {
              ((P = !0), (s = g), (d = y));
              break;
            }
            if (C === d) {
              ((P = !0), (d = g), (s = y));
              break;
            }
            C = C.sibling;
          }
          if (!P) throw Error(r(189));
        }
      }
      if (s.alternate !== d) throw Error(r(190));
    }
    if (s.tag !== 3) throw Error(r(188));
    return s.stateNode.current === s ? i : o;
  }
  function Qg(i) {
    return ((i = Rj(i)), i !== null ? Zg(i) : null);
  }
  function Zg(i) {
    if (i.tag === 5 || i.tag === 6) return i;
    for (i = i.child; i !== null; ) {
      var o = Zg(i);
      if (o !== null) return o;
      i = i.sibling;
    }
    return null;
  }
  var Jg = t.unstable_scheduleCallback,
    e0 = t.unstable_cancelCallback,
    Dj = t.unstable_shouldYield,
    Lj = t.unstable_requestPaint,
    nt = t.unstable_now,
    Bj = t.unstable_getCurrentPriorityLevel,
    Cc = t.unstable_ImmediatePriority,
    t0 = t.unstable_UserBlockingPriority,
    Eu = t.unstable_NormalPriority,
    qj = t.unstable_LowPriority,
    r0 = t.unstable_IdlePriority,
    Tu = null,
    Tr = null;
  function Fj(i) {
    if (Tr && typeof Tr.onCommitFiberRoot == "function")
      try {
        Tr.onCommitFiberRoot(Tu, i, void 0, (i.current.flags & 128) === 128);
      } catch {}
  }
  var pr = Math.clz32 ? Math.clz32 : Wj,
    zj = Math.log,
    Uj = Math.LN2;
  function Wj(i) {
    return ((i >>>= 0), i === 0 ? 32 : (31 - ((zj(i) / Uj) | 0)) | 0);
  }
  var ju = 64,
    ku = 4194304;
  function Da(i) {
    switch (i & -i) {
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
        return i & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return i & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return i;
    }
  }
  function Cu(i, o) {
    var s = i.pendingLanes;
    if (s === 0) return 0;
    var d = 0,
      y = i.suspendedLanes,
      g = i.pingedLanes,
      P = s & 268435455;
    if (P !== 0) {
      var C = P & ~y;
      C !== 0 ? (d = Da(C)) : ((g &= P), g !== 0 && (d = Da(g)));
    } else ((P = s & ~y), P !== 0 ? (d = Da(P)) : g !== 0 && (d = Da(g)));
    if (d === 0) return 0;
    if (
      o !== 0 &&
      o !== d &&
      (o & y) === 0 &&
      ((y = d & -d), (g = o & -o), y >= g || (y === 16 && (g & 4194240) !== 0))
    )
      return o;
    if (((d & 4) !== 0 && (d |= s & 16), (o = i.entangledLanes), o !== 0))
      for (i = i.entanglements, o &= d; 0 < o; )
        ((s = 31 - pr(o)), (y = 1 << s), (d |= i[s]), (o &= ~y));
    return d;
  }
  function Hj(i, o) {
    switch (i) {
      case 1:
      case 2:
      case 4:
        return o + 250;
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
        return o + 5e3;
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
  function Vj(i, o) {
    for (
      var s = i.suspendedLanes,
        d = i.pingedLanes,
        y = i.expirationTimes,
        g = i.pendingLanes;
      0 < g;
    ) {
      var P = 31 - pr(g),
        C = 1 << P,
        N = y[P];
      (N === -1
        ? ((C & s) === 0 || (C & d) !== 0) && (y[P] = Hj(C, o))
        : N <= o && (i.expiredLanes |= C),
        (g &= ~C));
    }
  }
  function Mc(i) {
    return (
      (i = i.pendingLanes & -1073741825),
      i !== 0 ? i : i & 1073741824 ? 1073741824 : 0
    );
  }
  function n0() {
    var i = ju;
    return ((ju <<= 1), (ju & 4194240) === 0 && (ju = 64), i);
  }
  function Ic(i) {
    for (var o = [], s = 0; 31 > s; s++) o.push(i);
    return o;
  }
  function La(i, o, s) {
    ((i.pendingLanes |= o),
      o !== 536870912 && ((i.suspendedLanes = 0), (i.pingedLanes = 0)),
      (i = i.eventTimes),
      (o = 31 - pr(o)),
      (i[o] = s));
  }
  function Gj(i, o) {
    var s = i.pendingLanes & ~o;
    ((i.pendingLanes = o),
      (i.suspendedLanes = 0),
      (i.pingedLanes = 0),
      (i.expiredLanes &= o),
      (i.mutableReadLanes &= o),
      (i.entangledLanes &= o),
      (o = i.entanglements));
    var d = i.eventTimes;
    for (i = i.expirationTimes; 0 < s; ) {
      var y = 31 - pr(s),
        g = 1 << y;
      ((o[y] = 0), (d[y] = -1), (i[y] = -1), (s &= ~g));
    }
  }
  function Nc(i, o) {
    var s = (i.entangledLanes |= o);
    for (i = i.entanglements; s; ) {
      var d = 31 - pr(s),
        y = 1 << d;
      ((y & o) | (i[d] & o) && (i[d] |= o), (s &= ~y));
    }
  }
  var Le = 0;
  function i0(i) {
    return (
      (i &= -i),
      1 < i ? (4 < i ? ((i & 268435455) !== 0 ? 16 : 536870912) : 4) : 1
    );
  }
  var a0,
    $c,
    o0,
    u0,
    l0,
    Rc = !1,
    Mu = [],
    un = null,
    ln = null,
    sn = null,
    Ba = new Map(),
    qa = new Map(),
    cn = [],
    Kj =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
        " ",
      );
  function s0(i, o) {
    switch (i) {
      case "focusin":
      case "focusout":
        un = null;
        break;
      case "dragenter":
      case "dragleave":
        ln = null;
        break;
      case "mouseover":
      case "mouseout":
        sn = null;
        break;
      case "pointerover":
      case "pointerout":
        Ba.delete(o.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        qa.delete(o.pointerId);
    }
  }
  function Fa(i, o, s, d, y, g) {
    return i === null || i.nativeEvent !== g
      ? ((i = {
          blockedOn: o,
          domEventName: s,
          eventSystemFlags: d,
          nativeEvent: g,
          targetContainers: [y],
        }),
        o !== null && ((o = to(o)), o !== null && $c(o)),
        i)
      : ((i.eventSystemFlags |= d),
        (o = i.targetContainers),
        y !== null && o.indexOf(y) === -1 && o.push(y),
        i);
  }
  function Xj(i, o, s, d, y) {
    switch (o) {
      case "focusin":
        return ((un = Fa(un, i, o, s, d, y)), !0);
      case "dragenter":
        return ((ln = Fa(ln, i, o, s, d, y)), !0);
      case "mouseover":
        return ((sn = Fa(sn, i, o, s, d, y)), !0);
      case "pointerover":
        var g = y.pointerId;
        return (Ba.set(g, Fa(Ba.get(g) || null, i, o, s, d, y)), !0);
      case "gotpointercapture":
        return (
          (g = y.pointerId),
          qa.set(g, Fa(qa.get(g) || null, i, o, s, d, y)),
          !0
        );
    }
    return !1;
  }
  function c0(i) {
    var o = Fn(i.target);
    if (o !== null) {
      var s = qn(o);
      if (s !== null) {
        if (((o = s.tag), o === 13)) {
          if (((o = Xg(s)), o !== null)) {
            ((i.blockedOn = o),
              l0(i.priority, function () {
                o0(s);
              }));
            return;
          }
        } else if (o === 3 && s.stateNode.current.memoizedState.isDehydrated) {
          i.blockedOn = s.tag === 3 ? s.stateNode.containerInfo : null;
          return;
        }
      }
    }
    i.blockedOn = null;
  }
  function Iu(i) {
    if (i.blockedOn !== null) return !1;
    for (var o = i.targetContainers; 0 < o.length; ) {
      var s = Lc(i.domEventName, i.eventSystemFlags, o[0], i.nativeEvent);
      if (s === null) {
        s = i.nativeEvent;
        var d = new s.constructor(s.type, s);
        ((Pc = d), s.target.dispatchEvent(d), (Pc = null));
      } else return ((o = to(s)), o !== null && $c(o), (i.blockedOn = s), !1);
      o.shift();
    }
    return !0;
  }
  function f0(i, o, s) {
    Iu(i) && s.delete(o);
  }
  function Yj() {
    ((Rc = !1),
      un !== null && Iu(un) && (un = null),
      ln !== null && Iu(ln) && (ln = null),
      sn !== null && Iu(sn) && (sn = null),
      Ba.forEach(f0),
      qa.forEach(f0));
  }
  function za(i, o) {
    i.blockedOn === o &&
      ((i.blockedOn = null),
      Rc ||
        ((Rc = !0),
        t.unstable_scheduleCallback(t.unstable_NormalPriority, Yj)));
  }
  function Ua(i) {
    function o(y) {
      return za(y, i);
    }
    if (0 < Mu.length) {
      za(Mu[0], i);
      for (var s = 1; s < Mu.length; s++) {
        var d = Mu[s];
        d.blockedOn === i && (d.blockedOn = null);
      }
    }
    for (
      un !== null && za(un, i),
        ln !== null && za(ln, i),
        sn !== null && za(sn, i),
        Ba.forEach(o),
        qa.forEach(o),
        s = 0;
      s < cn.length;
      s++
    )
      ((d = cn[s]), d.blockedOn === i && (d.blockedOn = null));
    for (; 0 < cn.length && ((s = cn[0]), s.blockedOn === null); )
      (c0(s), s.blockedOn === null && cn.shift());
  }
  var xi = j.ReactCurrentBatchConfig,
    Nu = !0;
  function Qj(i, o, s, d) {
    var y = Le,
      g = xi.transition;
    xi.transition = null;
    try {
      ((Le = 1), Dc(i, o, s, d));
    } finally {
      ((Le = y), (xi.transition = g));
    }
  }
  function Zj(i, o, s, d) {
    var y = Le,
      g = xi.transition;
    xi.transition = null;
    try {
      ((Le = 4), Dc(i, o, s, d));
    } finally {
      ((Le = y), (xi.transition = g));
    }
  }
  function Dc(i, o, s, d) {
    if (Nu) {
      var y = Lc(i, o, s, d);
      if (y === null) (tf(i, o, d, $u, s), s0(i, d));
      else if (Xj(y, i, o, s, d)) d.stopPropagation();
      else if ((s0(i, d), o & 4 && -1 < Kj.indexOf(i))) {
        for (; y !== null; ) {
          var g = to(y);
          if (
            (g !== null && a0(g),
            (g = Lc(i, o, s, d)),
            g === null && tf(i, o, d, $u, s),
            g === y)
          )
            break;
          y = g;
        }
        y !== null && d.stopPropagation();
      } else tf(i, o, d, null, s);
    }
  }
  var $u = null;
  function Lc(i, o, s, d) {
    if ((($u = null), (i = Ac(d)), (i = Fn(i)), i !== null))
      if (((o = qn(i)), o === null)) i = null;
      else if (((s = o.tag), s === 13)) {
        if (((i = Xg(o)), i !== null)) return i;
        i = null;
      } else if (s === 3) {
        if (o.stateNode.current.memoizedState.isDehydrated)
          return o.tag === 3 ? o.stateNode.containerInfo : null;
        i = null;
      } else o !== i && (i = null);
    return (($u = i), null);
  }
  function d0(i) {
    switch (i) {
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
        switch (Bj()) {
          case Cc:
            return 1;
          case t0:
            return 4;
          case Eu:
          case qj:
            return 16;
          case r0:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var fn = null,
    Bc = null,
    Ru = null;
  function p0() {
    if (Ru) return Ru;
    var i,
      o = Bc,
      s = o.length,
      d,
      y = "value" in fn ? fn.value : fn.textContent,
      g = y.length;
    for (i = 0; i < s && o[i] === y[i]; i++);
    var P = s - i;
    for (d = 1; d <= P && o[s - d] === y[g - d]; d++);
    return (Ru = y.slice(i, 1 < d ? 1 - d : void 0));
  }
  function Du(i) {
    var o = i.keyCode;
    return (
      "charCode" in i
        ? ((i = i.charCode), i === 0 && o === 13 && (i = 13))
        : (i = o),
      i === 10 && (i = 13),
      32 <= i || i === 13 ? i : 0
    );
  }
  function Lu() {
    return !0;
  }
  function h0() {
    return !1;
  }
  function Ut(i) {
    function o(s, d, y, g, P) {
      ((this._reactName = s),
        (this._targetInst = y),
        (this.type = d),
        (this.nativeEvent = g),
        (this.target = P),
        (this.currentTarget = null));
      for (var C in i)
        i.hasOwnProperty(C) && ((s = i[C]), (this[C] = s ? s(g) : g[C]));
      return (
        (this.isDefaultPrevented = (
          g.defaultPrevented != null ? g.defaultPrevented : g.returnValue === !1
        )
          ? Lu
          : h0),
        (this.isPropagationStopped = h0),
        this
      );
    }
    return (
      X(o.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var s = this.nativeEvent;
          s &&
            (s.preventDefault
              ? s.preventDefault()
              : typeof s.returnValue != "unknown" && (s.returnValue = !1),
            (this.isDefaultPrevented = Lu));
        },
        stopPropagation: function () {
          var s = this.nativeEvent;
          s &&
            (s.stopPropagation
              ? s.stopPropagation()
              : typeof s.cancelBubble != "unknown" && (s.cancelBubble = !0),
            (this.isPropagationStopped = Lu));
        },
        persist: function () {},
        isPersistent: Lu,
      }),
      o
    );
  }
  var wi = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (i) {
        return i.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    qc = Ut(wi),
    Wa = X({}, wi, { view: 0, detail: 0 }),
    Jj = Ut(Wa),
    Fc,
    zc,
    Ha,
    Bu = X({}, Wa, {
      screenX: 0,
      screenY: 0,
      clientX: 0,
      clientY: 0,
      pageX: 0,
      pageY: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      getModifierState: Wc,
      button: 0,
      buttons: 0,
      relatedTarget: function (i) {
        return i.relatedTarget === void 0
          ? i.fromElement === i.srcElement
            ? i.toElement
            : i.fromElement
          : i.relatedTarget;
      },
      movementX: function (i) {
        return "movementX" in i
          ? i.movementX
          : (i !== Ha &&
              (Ha && i.type === "mousemove"
                ? ((Fc = i.screenX - Ha.screenX), (zc = i.screenY - Ha.screenY))
                : (zc = Fc = 0),
              (Ha = i)),
            Fc);
      },
      movementY: function (i) {
        return "movementY" in i ? i.movementY : zc;
      },
    }),
    v0 = Ut(Bu),
    ek = X({}, Bu, { dataTransfer: 0 }),
    tk = Ut(ek),
    rk = X({}, Wa, { relatedTarget: 0 }),
    Uc = Ut(rk),
    nk = X({}, wi, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    ik = Ut(nk),
    ak = X({}, wi, {
      clipboardData: function (i) {
        return "clipboardData" in i ? i.clipboardData : window.clipboardData;
      },
    }),
    ok = Ut(ak),
    uk = X({}, wi, { data: 0 }),
    y0 = Ut(uk),
    lk = {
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
      MozPrintableKey: "Unidentified",
    },
    sk = {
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
      224: "Meta",
    },
    ck = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function fk(i) {
    var o = this.nativeEvent;
    return o.getModifierState
      ? o.getModifierState(i)
      : (i = ck[i])
        ? !!o[i]
        : !1;
  }
  function Wc() {
    return fk;
  }
  var dk = X({}, Wa, {
      key: function (i) {
        if (i.key) {
          var o = lk[i.key] || i.key;
          if (o !== "Unidentified") return o;
        }
        return i.type === "keypress"
          ? ((i = Du(i)), i === 13 ? "Enter" : String.fromCharCode(i))
          : i.type === "keydown" || i.type === "keyup"
            ? sk[i.keyCode] || "Unidentified"
            : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: Wc,
      charCode: function (i) {
        return i.type === "keypress" ? Du(i) : 0;
      },
      keyCode: function (i) {
        return i.type === "keydown" || i.type === "keyup" ? i.keyCode : 0;
      },
      which: function (i) {
        return i.type === "keypress"
          ? Du(i)
          : i.type === "keydown" || i.type === "keyup"
            ? i.keyCode
            : 0;
      },
    }),
    pk = Ut(dk),
    hk = X({}, Bu, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    m0 = Ut(hk),
    vk = X({}, Wa, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: Wc,
    }),
    yk = Ut(vk),
    mk = X({}, wi, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    gk = Ut(mk),
    bk = X({}, Bu, {
      deltaX: function (i) {
        return "deltaX" in i
          ? i.deltaX
          : "wheelDeltaX" in i
            ? -i.wheelDeltaX
            : 0;
      },
      deltaY: function (i) {
        return "deltaY" in i
          ? i.deltaY
          : "wheelDeltaY" in i
            ? -i.wheelDeltaY
            : "wheelDelta" in i
              ? -i.wheelDelta
              : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    xk = Ut(bk),
    wk = [9, 13, 27, 32],
    Hc = c && "CompositionEvent" in window,
    Va = null;
  c && "documentMode" in document && (Va = document.documentMode);
  var _k = c && "TextEvent" in window && !Va,
    g0 = c && (!Hc || (Va && 8 < Va && 11 >= Va)),
    b0 = " ",
    x0 = !1;
  function w0(i, o) {
    switch (i) {
      case "keyup":
        return wk.indexOf(o.keyCode) !== -1;
      case "keydown":
        return o.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function _0(i) {
    return (
      (i = i.detail),
      typeof i == "object" && "data" in i ? i.data : null
    );
  }
  var _i = !1;
  function Sk(i, o) {
    switch (i) {
      case "compositionend":
        return _0(o);
      case "keypress":
        return o.which !== 32 ? null : ((x0 = !0), b0);
      case "textInput":
        return ((i = o.data), i === b0 && x0 ? null : i);
      default:
        return null;
    }
  }
  function Ok(i, o) {
    if (_i)
      return i === "compositionend" || (!Hc && w0(i, o))
        ? ((i = p0()), (Ru = Bc = fn = null), (_i = !1), i)
        : null;
    switch (i) {
      case "paste":
        return null;
      case "keypress":
        if (!(o.ctrlKey || o.altKey || o.metaKey) || (o.ctrlKey && o.altKey)) {
          if (o.char && 1 < o.char.length) return o.char;
          if (o.which) return String.fromCharCode(o.which);
        }
        return null;
      case "compositionend":
        return g0 && o.locale !== "ko" ? null : o.data;
      default:
        return null;
    }
  }
  var Pk = {
    color: !0,
    date: !0,
    datetime: !0,
    "datetime-local": !0,
    email: !0,
    month: !0,
    number: !0,
    password: !0,
    range: !0,
    search: !0,
    tel: !0,
    text: !0,
    time: !0,
    url: !0,
    week: !0,
  };
  function S0(i) {
    var o = i && i.nodeName && i.nodeName.toLowerCase();
    return o === "input" ? !!Pk[i.type] : o === "textarea";
  }
  function O0(i, o, s, d) {
    (Wg(d),
      (o = Wu(o, "onChange")),
      0 < o.length &&
        ((s = new qc("onChange", "change", null, s, d)),
        i.push({ event: s, listeners: o })));
  }
  var Ga = null,
    Ka = null;
  function Ak(i) {
    z0(i, 0);
  }
  function qu(i) {
    var o = Ei(i);
    if (ne(o)) return i;
  }
  function Ek(i, o) {
    if (i === "change") return o;
  }
  var P0 = !1;
  if (c) {
    var Vc;
    if (c) {
      var Gc = "oninput" in document;
      if (!Gc) {
        var A0 = document.createElement("div");
        (A0.setAttribute("oninput", "return;"),
          (Gc = typeof A0.oninput == "function"));
      }
      Vc = Gc;
    } else Vc = !1;
    P0 = Vc && (!document.documentMode || 9 < document.documentMode);
  }
  function E0() {
    Ga && (Ga.detachEvent("onpropertychange", T0), (Ka = Ga = null));
  }
  function T0(i) {
    if (i.propertyName === "value" && qu(Ka)) {
      var o = [];
      (O0(o, Ka, i, Ac(i)), Kg(Ak, o));
    }
  }
  function Tk(i, o, s) {
    i === "focusin"
      ? (E0(), (Ga = o), (Ka = s), Ga.attachEvent("onpropertychange", T0))
      : i === "focusout" && E0();
  }
  function jk(i) {
    if (i === "selectionchange" || i === "keyup" || i === "keydown")
      return qu(Ka);
  }
  function kk(i, o) {
    if (i === "click") return qu(o);
  }
  function Ck(i, o) {
    if (i === "input" || i === "change") return qu(o);
  }
  function Mk(i, o) {
    return (i === o && (i !== 0 || 1 / i === 1 / o)) || (i !== i && o !== o);
  }
  var hr = typeof Object.is == "function" ? Object.is : Mk;
  function Xa(i, o) {
    if (hr(i, o)) return !0;
    if (
      typeof i != "object" ||
      i === null ||
      typeof o != "object" ||
      o === null
    )
      return !1;
    var s = Object.keys(i),
      d = Object.keys(o);
    if (s.length !== d.length) return !1;
    for (d = 0; d < s.length; d++) {
      var y = s[d];
      if (!f.call(o, y) || !hr(i[y], o[y])) return !1;
    }
    return !0;
  }
  function j0(i) {
    for (; i && i.firstChild; ) i = i.firstChild;
    return i;
  }
  function k0(i, o) {
    var s = j0(i);
    i = 0;
    for (var d; s; ) {
      if (s.nodeType === 3) {
        if (((d = i + s.textContent.length), i <= o && d >= o))
          return { node: s, offset: o - i };
        i = d;
      }
      e: {
        for (; s; ) {
          if (s.nextSibling) {
            s = s.nextSibling;
            break e;
          }
          s = s.parentNode;
        }
        s = void 0;
      }
      s = j0(s);
    }
  }
  function C0(i, o) {
    return i && o
      ? i === o
        ? !0
        : i && i.nodeType === 3
          ? !1
          : o && o.nodeType === 3
            ? C0(i, o.parentNode)
            : "contains" in i
              ? i.contains(o)
              : i.compareDocumentPosition
                ? !!(i.compareDocumentPosition(o) & 16)
                : !1
      : !1;
  }
  function M0() {
    for (var i = window, o = Fe(); o instanceof i.HTMLIFrameElement; ) {
      try {
        var s = typeof o.contentWindow.location.href == "string";
      } catch {
        s = !1;
      }
      if (s) i = o.contentWindow;
      else break;
      o = Fe(i.document);
    }
    return o;
  }
  function Kc(i) {
    var o = i && i.nodeName && i.nodeName.toLowerCase();
    return (
      o &&
      ((o === "input" &&
        (i.type === "text" ||
          i.type === "search" ||
          i.type === "tel" ||
          i.type === "url" ||
          i.type === "password")) ||
        o === "textarea" ||
        i.contentEditable === "true")
    );
  }
  function Ik(i) {
    var o = M0(),
      s = i.focusedElem,
      d = i.selectionRange;
    if (
      o !== s &&
      s &&
      s.ownerDocument &&
      C0(s.ownerDocument.documentElement, s)
    ) {
      if (d !== null && Kc(s)) {
        if (
          ((o = d.start),
          (i = d.end),
          i === void 0 && (i = o),
          "selectionStart" in s)
        )
          ((s.selectionStart = o),
            (s.selectionEnd = Math.min(i, s.value.length)));
        else if (
          ((i = ((o = s.ownerDocument || document) && o.defaultView) || window),
          i.getSelection)
        ) {
          i = i.getSelection();
          var y = s.textContent.length,
            g = Math.min(d.start, y);
          ((d = d.end === void 0 ? g : Math.min(d.end, y)),
            !i.extend && g > d && ((y = d), (d = g), (g = y)),
            (y = k0(s, g)));
          var P = k0(s, d);
          y &&
            P &&
            (i.rangeCount !== 1 ||
              i.anchorNode !== y.node ||
              i.anchorOffset !== y.offset ||
              i.focusNode !== P.node ||
              i.focusOffset !== P.offset) &&
            ((o = o.createRange()),
            o.setStart(y.node, y.offset),
            i.removeAllRanges(),
            g > d
              ? (i.addRange(o), i.extend(P.node, P.offset))
              : (o.setEnd(P.node, P.offset), i.addRange(o)));
        }
      }
      for (o = [], i = s; (i = i.parentNode); )
        i.nodeType === 1 &&
          o.push({ element: i, left: i.scrollLeft, top: i.scrollTop });
      for (typeof s.focus == "function" && s.focus(), s = 0; s < o.length; s++)
        ((i = o[s]),
          (i.element.scrollLeft = i.left),
          (i.element.scrollTop = i.top));
    }
  }
  var Nk = c && "documentMode" in document && 11 >= document.documentMode,
    Si = null,
    Xc = null,
    Ya = null,
    Yc = !1;
  function I0(i, o, s) {
    var d =
      s.window === s ? s.document : s.nodeType === 9 ? s : s.ownerDocument;
    Yc ||
      Si == null ||
      Si !== Fe(d) ||
      ((d = Si),
      "selectionStart" in d && Kc(d)
        ? (d = { start: d.selectionStart, end: d.selectionEnd })
        : ((d = (
            (d.ownerDocument && d.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (d = {
            anchorNode: d.anchorNode,
            anchorOffset: d.anchorOffset,
            focusNode: d.focusNode,
            focusOffset: d.focusOffset,
          })),
      (Ya && Xa(Ya, d)) ||
        ((Ya = d),
        (d = Wu(Xc, "onSelect")),
        0 < d.length &&
          ((o = new qc("onSelect", "select", null, o, s)),
          i.push({ event: o, listeners: d }),
          (o.target = Si))));
  }
  function Fu(i, o) {
    var s = {};
    return (
      (s[i.toLowerCase()] = o.toLowerCase()),
      (s["Webkit" + i] = "webkit" + o),
      (s["Moz" + i] = "moz" + o),
      s
    );
  }
  var Oi = {
      animationend: Fu("Animation", "AnimationEnd"),
      animationiteration: Fu("Animation", "AnimationIteration"),
      animationstart: Fu("Animation", "AnimationStart"),
      transitionend: Fu("Transition", "TransitionEnd"),
    },
    Qc = {},
    N0 = {};
  c &&
    ((N0 = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete Oi.animationend.animation,
      delete Oi.animationiteration.animation,
      delete Oi.animationstart.animation),
    "TransitionEvent" in window || delete Oi.transitionend.transition);
  function zu(i) {
    if (Qc[i]) return Qc[i];
    if (!Oi[i]) return i;
    var o = Oi[i],
      s;
    for (s in o) if (o.hasOwnProperty(s) && s in N0) return (Qc[i] = o[s]);
    return i;
  }
  var $0 = zu("animationend"),
    R0 = zu("animationiteration"),
    D0 = zu("animationstart"),
    L0 = zu("transitionend"),
    B0 = new Map(),
    q0 =
      "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  function dn(i, o) {
    (B0.set(i, o), u(o, [i]));
  }
  for (var Zc = 0; Zc < q0.length; Zc++) {
    var Jc = q0[Zc],
      $k = Jc.toLowerCase(),
      Rk = Jc[0].toUpperCase() + Jc.slice(1);
    dn($k, "on" + Rk);
  }
  (dn($0, "onAnimationEnd"),
    dn(R0, "onAnimationIteration"),
    dn(D0, "onAnimationStart"),
    dn("dblclick", "onDoubleClick"),
    dn("focusin", "onFocus"),
    dn("focusout", "onBlur"),
    dn(L0, "onTransitionEnd"),
    l("onMouseEnter", ["mouseout", "mouseover"]),
    l("onMouseLeave", ["mouseout", "mouseover"]),
    l("onPointerEnter", ["pointerout", "pointerover"]),
    l("onPointerLeave", ["pointerout", "pointerover"]),
    u(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " ",
      ),
    ),
    u(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " ",
      ),
    ),
    u("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    u(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" "),
    ),
    u(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" "),
    ),
    u(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
    ));
  var Qa =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    Dk = new Set(
      "cancel close invalid load scroll toggle".split(" ").concat(Qa),
    );
  function F0(i, o, s) {
    var d = i.type || "unknown-event";
    ((i.currentTarget = s), $j(d, o, void 0, i), (i.currentTarget = null));
  }
  function z0(i, o) {
    o = (o & 4) !== 0;
    for (var s = 0; s < i.length; s++) {
      var d = i[s],
        y = d.event;
      d = d.listeners;
      e: {
        var g = void 0;
        if (o)
          for (var P = d.length - 1; 0 <= P; P--) {
            var C = d[P],
              N = C.instance,
              U = C.currentTarget;
            if (((C = C.listener), N !== g && y.isPropagationStopped()))
              break e;
            (F0(y, C, U), (g = N));
          }
        else
          for (P = 0; P < d.length; P++) {
            if (
              ((C = d[P]),
              (N = C.instance),
              (U = C.currentTarget),
              (C = C.listener),
              N !== g && y.isPropagationStopped())
            )
              break e;
            (F0(y, C, U), (g = N));
          }
      }
    }
    if (Au) throw ((i = kc), (Au = !1), (kc = null), i);
  }
  function He(i, o) {
    var s = o[lf];
    s === void 0 && (s = o[lf] = new Set());
    var d = i + "__bubble";
    s.has(d) || (U0(o, i, 2, !1), s.add(d));
  }
  function ef(i, o, s) {
    var d = 0;
    (o && (d |= 4), U0(s, i, d, o));
  }
  var Uu = "_reactListening" + Math.random().toString(36).slice(2);
  function Za(i) {
    if (!i[Uu]) {
      ((i[Uu] = !0),
        n.forEach(function (s) {
          s !== "selectionchange" && (Dk.has(s) || ef(s, !1, i), ef(s, !0, i));
        }));
      var o = i.nodeType === 9 ? i : i.ownerDocument;
      o === null || o[Uu] || ((o[Uu] = !0), ef("selectionchange", !1, o));
    }
  }
  function U0(i, o, s, d) {
    switch (d0(o)) {
      case 1:
        var y = Qj;
        break;
      case 4:
        y = Zj;
        break;
      default:
        y = Dc;
    }
    ((s = y.bind(null, o, s, i)),
      (y = void 0),
      !jc ||
        (o !== "touchstart" && o !== "touchmove" && o !== "wheel") ||
        (y = !0),
      d
        ? y !== void 0
          ? i.addEventListener(o, s, { capture: !0, passive: y })
          : i.addEventListener(o, s, !0)
        : y !== void 0
          ? i.addEventListener(o, s, { passive: y })
          : i.addEventListener(o, s, !1));
  }
  function tf(i, o, s, d, y) {
    var g = d;
    if ((o & 1) === 0 && (o & 2) === 0 && d !== null)
      e: for (;;) {
        if (d === null) return;
        var P = d.tag;
        if (P === 3 || P === 4) {
          var C = d.stateNode.containerInfo;
          if (C === y || (C.nodeType === 8 && C.parentNode === y)) break;
          if (P === 4)
            for (P = d.return; P !== null; ) {
              var N = P.tag;
              if (
                (N === 3 || N === 4) &&
                ((N = P.stateNode.containerInfo),
                N === y || (N.nodeType === 8 && N.parentNode === y))
              )
                return;
              P = P.return;
            }
          for (; C !== null; ) {
            if (((P = Fn(C)), P === null)) return;
            if (((N = P.tag), N === 5 || N === 6)) {
              d = g = P;
              continue e;
            }
            C = C.parentNode;
          }
        }
        d = d.return;
      }
    Kg(function () {
      var U = g,
        re = Ac(s),
        ie = [];
      e: {
        var te = B0.get(i);
        if (te !== void 0) {
          var ce = qc,
            pe = i;
          switch (i) {
            case "keypress":
              if (Du(s) === 0) break e;
            case "keydown":
            case "keyup":
              ce = pk;
              break;
            case "focusin":
              ((pe = "focus"), (ce = Uc));
              break;
            case "focusout":
              ((pe = "blur"), (ce = Uc));
              break;
            case "beforeblur":
            case "afterblur":
              ce = Uc;
              break;
            case "click":
              if (s.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              ce = v0;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              ce = tk;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              ce = yk;
              break;
            case $0:
            case R0:
            case D0:
              ce = ik;
              break;
            case L0:
              ce = gk;
              break;
            case "scroll":
              ce = Jj;
              break;
            case "wheel":
              ce = xk;
              break;
            case "copy":
            case "cut":
            case "paste":
              ce = ok;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              ce = m0;
          }
          var ve = (o & 4) !== 0,
            it = !ve && i === "scroll",
            F = ve ? (te !== null ? te + "Capture" : null) : te;
          ve = [];
          for (var R = U, z; R !== null; ) {
            z = R;
            var ue = z.stateNode;
            if (
              (z.tag === 5 &&
                ue !== null &&
                ((z = ue),
                F !== null &&
                  ((ue = Na(R, F)), ue != null && ve.push(Ja(R, ue, z)))),
              it)
            )
              break;
            R = R.return;
          }
          0 < ve.length &&
            ((te = new ce(te, pe, null, s, re)),
            ie.push({ event: te, listeners: ve }));
        }
      }
      if ((o & 7) === 0) {
        e: {
          if (
            ((te = i === "mouseover" || i === "pointerover"),
            (ce = i === "mouseout" || i === "pointerout"),
            te &&
              s !== Pc &&
              (pe = s.relatedTarget || s.fromElement) &&
              (Fn(pe) || pe[qr]))
          )
            break e;
          if (
            (ce || te) &&
            ((te =
              re.window === re
                ? re
                : (te = re.ownerDocument)
                  ? te.defaultView || te.parentWindow
                  : window),
            ce
              ? ((pe = s.relatedTarget || s.toElement),
                (ce = U),
                (pe = pe ? Fn(pe) : null),
                pe !== null &&
                  ((it = qn(pe)),
                  pe !== it || (pe.tag !== 5 && pe.tag !== 6)) &&
                  (pe = null))
              : ((ce = null), (pe = U)),
            ce !== pe)
          ) {
            if (
              ((ve = v0),
              (ue = "onMouseLeave"),
              (F = "onMouseEnter"),
              (R = "mouse"),
              (i === "pointerout" || i === "pointerover") &&
                ((ve = m0),
                (ue = "onPointerLeave"),
                (F = "onPointerEnter"),
                (R = "pointer")),
              (it = ce == null ? te : Ei(ce)),
              (z = pe == null ? te : Ei(pe)),
              (te = new ve(ue, R + "leave", ce, s, re)),
              (te.target = it),
              (te.relatedTarget = z),
              (ue = null),
              Fn(re) === U &&
                ((ve = new ve(F, R + "enter", pe, s, re)),
                (ve.target = z),
                (ve.relatedTarget = it),
                (ue = ve)),
              (it = ue),
              ce && pe)
            )
              t: {
                for (ve = ce, F = pe, R = 0, z = ve; z; z = Pi(z)) R++;
                for (z = 0, ue = F; ue; ue = Pi(ue)) z++;
                for (; 0 < R - z; ) ((ve = Pi(ve)), R--);
                for (; 0 < z - R; ) ((F = Pi(F)), z--);
                for (; R--; ) {
                  if (ve === F || (F !== null && ve === F.alternate)) break t;
                  ((ve = Pi(ve)), (F = Pi(F)));
                }
                ve = null;
              }
            else ve = null;
            (ce !== null && W0(ie, te, ce, ve, !1),
              pe !== null && it !== null && W0(ie, it, pe, ve, !0));
          }
        }
        e: {
          if (
            ((te = U ? Ei(U) : window),
            (ce = te.nodeName && te.nodeName.toLowerCase()),
            ce === "select" || (ce === "input" && te.type === "file"))
          )
            var ye = Ek;
          else if (S0(te))
            if (P0) ye = Ck;
            else {
              ye = jk;
              var be = Tk;
            }
          else
            (ce = te.nodeName) &&
              ce.toLowerCase() === "input" &&
              (te.type === "checkbox" || te.type === "radio") &&
              (ye = kk);
          if (ye && (ye = ye(i, U))) {
            O0(ie, ye, s, re);
            break e;
          }
          (be && be(i, te, U),
            i === "focusout" &&
              (be = te._wrapperState) &&
              be.controlled &&
              te.type === "number" &&
              Ar(te, "number", te.value));
        }
        switch (((be = U ? Ei(U) : window), i)) {
          case "focusin":
            (S0(be) || be.contentEditable === "true") &&
              ((Si = be), (Xc = U), (Ya = null));
            break;
          case "focusout":
            Ya = Xc = Si = null;
            break;
          case "mousedown":
            Yc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ((Yc = !1), I0(ie, s, re));
            break;
          case "selectionchange":
            if (Nk) break;
          case "keydown":
          case "keyup":
            I0(ie, s, re);
        }
        var xe;
        if (Hc)
          e: {
            switch (i) {
              case "compositionstart":
                var _e = "onCompositionStart";
                break e;
              case "compositionend":
                _e = "onCompositionEnd";
                break e;
              case "compositionupdate":
                _e = "onCompositionUpdate";
                break e;
            }
            _e = void 0;
          }
        else
          _i
            ? w0(i, s) && (_e = "onCompositionEnd")
            : i === "keydown" &&
              s.keyCode === 229 &&
              (_e = "onCompositionStart");
        (_e &&
          (g0 &&
            s.locale !== "ko" &&
            (_i || _e !== "onCompositionStart"
              ? _e === "onCompositionEnd" && _i && (xe = p0())
              : ((fn = re),
                (Bc = "value" in fn ? fn.value : fn.textContent),
                (_i = !0))),
          (be = Wu(U, _e)),
          0 < be.length &&
            ((_e = new y0(_e, i, null, s, re)),
            ie.push({ event: _e, listeners: be }),
            xe
              ? (_e.data = xe)
              : ((xe = _0(s)), xe !== null && (_e.data = xe)))),
          (xe = _k ? Sk(i, s) : Ok(i, s)) &&
            ((U = Wu(U, "onBeforeInput")),
            0 < U.length &&
              ((re = new y0("onBeforeInput", "beforeinput", null, s, re)),
              ie.push({ event: re, listeners: U }),
              (re.data = xe))));
      }
      z0(ie, o);
    });
  }
  function Ja(i, o, s) {
    return { instance: i, listener: o, currentTarget: s };
  }
  function Wu(i, o) {
    for (var s = o + "Capture", d = []; i !== null; ) {
      var y = i,
        g = y.stateNode;
      (y.tag === 5 &&
        g !== null &&
        ((y = g),
        (g = Na(i, s)),
        g != null && d.unshift(Ja(i, g, y)),
        (g = Na(i, o)),
        g != null && d.push(Ja(i, g, y))),
        (i = i.return));
    }
    return d;
  }
  function Pi(i) {
    if (i === null) return null;
    do i = i.return;
    while (i && i.tag !== 5);
    return i || null;
  }
  function W0(i, o, s, d, y) {
    for (var g = o._reactName, P = []; s !== null && s !== d; ) {
      var C = s,
        N = C.alternate,
        U = C.stateNode;
      if (N !== null && N === d) break;
      (C.tag === 5 &&
        U !== null &&
        ((C = U),
        y
          ? ((N = Na(s, g)), N != null && P.unshift(Ja(s, N, C)))
          : y || ((N = Na(s, g)), N != null && P.push(Ja(s, N, C)))),
        (s = s.return));
    }
    P.length !== 0 && i.push({ event: o, listeners: P });
  }
  var Lk = /\r\n?/g,
    Bk = /\u0000|\uFFFD/g;
  function H0(i) {
    return (typeof i == "string" ? i : "" + i)
      .replace(
        Lk,
        `
`,
      )
      .replace(Bk, "");
  }
  function Hu(i, o, s) {
    if (((o = H0(o)), H0(i) !== o && s)) throw Error(r(425));
  }
  function Vu() {}
  var rf = null,
    nf = null;
  function af(i, o) {
    return (
      i === "textarea" ||
      i === "noscript" ||
      typeof o.children == "string" ||
      typeof o.children == "number" ||
      (typeof o.dangerouslySetInnerHTML == "object" &&
        o.dangerouslySetInnerHTML !== null &&
        o.dangerouslySetInnerHTML.__html != null)
    );
  }
  var of = typeof setTimeout == "function" ? setTimeout : void 0,
    qk = typeof clearTimeout == "function" ? clearTimeout : void 0,
    V0 = typeof Promise == "function" ? Promise : void 0,
    Fk =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof V0 < "u"
          ? function (i) {
              return V0.resolve(null).then(i).catch(zk);
            }
          : of;
  function zk(i) {
    setTimeout(function () {
      throw i;
    });
  }
  function uf(i, o) {
    var s = o,
      d = 0;
    do {
      var y = s.nextSibling;
      if ((i.removeChild(s), y && y.nodeType === 8))
        if (((s = y.data), s === "/$")) {
          if (d === 0) {
            (i.removeChild(y), Ua(o));
            return;
          }
          d--;
        } else (s !== "$" && s !== "$?" && s !== "$!") || d++;
      s = y;
    } while (s);
    Ua(o);
  }
  function pn(i) {
    for (; i != null; i = i.nextSibling) {
      var o = i.nodeType;
      if (o === 1 || o === 3) break;
      if (o === 8) {
        if (((o = i.data), o === "$" || o === "$!" || o === "$?")) break;
        if (o === "/$") return null;
      }
    }
    return i;
  }
  function G0(i) {
    i = i.previousSibling;
    for (var o = 0; i; ) {
      if (i.nodeType === 8) {
        var s = i.data;
        if (s === "$" || s === "$!" || s === "$?") {
          if (o === 0) return i;
          o--;
        } else s === "/$" && o++;
      }
      i = i.previousSibling;
    }
    return null;
  }
  var Ai = Math.random().toString(36).slice(2),
    jr = "__reactFiber$" + Ai,
    eo = "__reactProps$" + Ai,
    qr = "__reactContainer$" + Ai,
    lf = "__reactEvents$" + Ai,
    Uk = "__reactListeners$" + Ai,
    Wk = "__reactHandles$" + Ai;
  function Fn(i) {
    var o = i[jr];
    if (o) return o;
    for (var s = i.parentNode; s; ) {
      if ((o = s[qr] || s[jr])) {
        if (
          ((s = o.alternate),
          o.child !== null || (s !== null && s.child !== null))
        )
          for (i = G0(i); i !== null; ) {
            if ((s = i[jr])) return s;
            i = G0(i);
          }
        return o;
      }
      ((i = s), (s = i.parentNode));
    }
    return null;
  }
  function to(i) {
    return (
      (i = i[jr] || i[qr]),
      !i || (i.tag !== 5 && i.tag !== 6 && i.tag !== 13 && i.tag !== 3)
        ? null
        : i
    );
  }
  function Ei(i) {
    if (i.tag === 5 || i.tag === 6) return i.stateNode;
    throw Error(r(33));
  }
  function Gu(i) {
    return i[eo] || null;
  }
  var sf = [],
    Ti = -1;
  function hn(i) {
    return { current: i };
  }
  function Ve(i) {
    0 > Ti || ((i.current = sf[Ti]), (sf[Ti] = null), Ti--);
  }
  function Ue(i, o) {
    (Ti++, (sf[Ti] = i.current), (i.current = o));
  }
  var vn = {},
    Ot = hn(vn),
    $t = hn(!1),
    zn = vn;
  function ji(i, o) {
    var s = i.type.contextTypes;
    if (!s) return vn;
    var d = i.stateNode;
    if (d && d.__reactInternalMemoizedUnmaskedChildContext === o)
      return d.__reactInternalMemoizedMaskedChildContext;
    var y = {},
      g;
    for (g in s) y[g] = o[g];
    return (
      d &&
        ((i = i.stateNode),
        (i.__reactInternalMemoizedUnmaskedChildContext = o),
        (i.__reactInternalMemoizedMaskedChildContext = y)),
      y
    );
  }
  function Rt(i) {
    return ((i = i.childContextTypes), i != null);
  }
  function Ku() {
    (Ve($t), Ve(Ot));
  }
  function K0(i, o, s) {
    if (Ot.current !== vn) throw Error(r(168));
    (Ue(Ot, o), Ue($t, s));
  }
  function X0(i, o, s) {
    var d = i.stateNode;
    if (((o = o.childContextTypes), typeof d.getChildContext != "function"))
      return s;
    d = d.getChildContext();
    for (var y in d) if (!(y in o)) throw Error(r(108, Ce(i) || "Unknown", y));
    return X({}, s, d);
  }
  function Xu(i) {
    return (
      (i =
        ((i = i.stateNode) && i.__reactInternalMemoizedMergedChildContext) ||
        vn),
      (zn = Ot.current),
      Ue(Ot, i),
      Ue($t, $t.current),
      !0
    );
  }
  function Y0(i, o, s) {
    var d = i.stateNode;
    if (!d) throw Error(r(169));
    (s
      ? ((i = X0(i, o, zn)),
        (d.__reactInternalMemoizedMergedChildContext = i),
        Ve($t),
        Ve(Ot),
        Ue(Ot, i))
      : Ve($t),
      Ue($t, s));
  }
  var Fr = null,
    Yu = !1,
    cf = !1;
  function Q0(i) {
    Fr === null ? (Fr = [i]) : Fr.push(i);
  }
  function Hk(i) {
    ((Yu = !0), Q0(i));
  }
  function yn() {
    if (!cf && Fr !== null) {
      cf = !0;
      var i = 0,
        o = Le;
      try {
        var s = Fr;
        for (Le = 1; i < s.length; i++) {
          var d = s[i];
          do d = d(!0);
          while (d !== null);
        }
        ((Fr = null), (Yu = !1));
      } catch (y) {
        throw (Fr !== null && (Fr = Fr.slice(i + 1)), Jg(Cc, yn), y);
      } finally {
        ((Le = o), (cf = !1));
      }
    }
    return null;
  }
  var ki = [],
    Ci = 0,
    Qu = null,
    Zu = 0,
    Qt = [],
    Zt = 0,
    Un = null,
    zr = 1,
    Ur = "";
  function Wn(i, o) {
    ((ki[Ci++] = Zu), (ki[Ci++] = Qu), (Qu = i), (Zu = o));
  }
  function Z0(i, o, s) {
    ((Qt[Zt++] = zr), (Qt[Zt++] = Ur), (Qt[Zt++] = Un), (Un = i));
    var d = zr;
    i = Ur;
    var y = 32 - pr(d) - 1;
    ((d &= ~(1 << y)), (s += 1));
    var g = 32 - pr(o) + y;
    if (30 < g) {
      var P = y - (y % 5);
      ((g = (d & ((1 << P) - 1)).toString(32)),
        (d >>= P),
        (y -= P),
        (zr = (1 << (32 - pr(o) + y)) | (s << y) | d),
        (Ur = g + i));
    } else ((zr = (1 << g) | (s << y) | d), (Ur = i));
  }
  function ff(i) {
    i.return !== null && (Wn(i, 1), Z0(i, 1, 0));
  }
  function df(i) {
    for (; i === Qu; )
      ((Qu = ki[--Ci]), (ki[Ci] = null), (Zu = ki[--Ci]), (ki[Ci] = null));
    for (; i === Un; )
      ((Un = Qt[--Zt]),
        (Qt[Zt] = null),
        (Ur = Qt[--Zt]),
        (Qt[Zt] = null),
        (zr = Qt[--Zt]),
        (Qt[Zt] = null));
  }
  var Wt = null,
    Ht = null,
    Ke = !1,
    vr = null;
  function J0(i, o) {
    var s = rr(5, null, null, 0);
    ((s.elementType = "DELETED"),
      (s.stateNode = o),
      (s.return = i),
      (o = i.deletions),
      o === null ? ((i.deletions = [s]), (i.flags |= 16)) : o.push(s));
  }
  function eb(i, o) {
    switch (i.tag) {
      case 5:
        var s = i.type;
        return (
          (o =
            o.nodeType !== 1 || s.toLowerCase() !== o.nodeName.toLowerCase()
              ? null
              : o),
          o !== null
            ? ((i.stateNode = o), (Wt = i), (Ht = pn(o.firstChild)), !0)
            : !1
        );
      case 6:
        return (
          (o = i.pendingProps === "" || o.nodeType !== 3 ? null : o),
          o !== null ? ((i.stateNode = o), (Wt = i), (Ht = null), !0) : !1
        );
      case 13:
        return (
          (o = o.nodeType !== 8 ? null : o),
          o !== null
            ? ((s = Un !== null ? { id: zr, overflow: Ur } : null),
              (i.memoizedState = {
                dehydrated: o,
                treeContext: s,
                retryLane: 1073741824,
              }),
              (s = rr(18, null, null, 0)),
              (s.stateNode = o),
              (s.return = i),
              (i.child = s),
              (Wt = i),
              (Ht = null),
              !0)
            : !1
        );
      default:
        return !1;
    }
  }
  function pf(i) {
    return (i.mode & 1) !== 0 && (i.flags & 128) === 0;
  }
  function hf(i) {
    if (Ke) {
      var o = Ht;
      if (o) {
        var s = o;
        if (!eb(i, o)) {
          if (pf(i)) throw Error(r(418));
          o = pn(s.nextSibling);
          var d = Wt;
          o && eb(i, o)
            ? J0(d, s)
            : ((i.flags = (i.flags & -4097) | 2), (Ke = !1), (Wt = i));
        }
      } else {
        if (pf(i)) throw Error(r(418));
        ((i.flags = (i.flags & -4097) | 2), (Ke = !1), (Wt = i));
      }
    }
  }
  function tb(i) {
    for (
      i = i.return;
      i !== null && i.tag !== 5 && i.tag !== 3 && i.tag !== 13;
    )
      i = i.return;
    Wt = i;
  }
  function Ju(i) {
    if (i !== Wt) return !1;
    if (!Ke) return (tb(i), (Ke = !0), !1);
    var o;
    if (
      ((o = i.tag !== 3) &&
        !(o = i.tag !== 5) &&
        ((o = i.type),
        (o = o !== "head" && o !== "body" && !af(i.type, i.memoizedProps))),
      o && (o = Ht))
    ) {
      if (pf(i)) throw (rb(), Error(r(418)));
      for (; o; ) (J0(i, o), (o = pn(o.nextSibling)));
    }
    if ((tb(i), i.tag === 13)) {
      if (((i = i.memoizedState), (i = i !== null ? i.dehydrated : null), !i))
        throw Error(r(317));
      e: {
        for (i = i.nextSibling, o = 0; i; ) {
          if (i.nodeType === 8) {
            var s = i.data;
            if (s === "/$") {
              if (o === 0) {
                Ht = pn(i.nextSibling);
                break e;
              }
              o--;
            } else (s !== "$" && s !== "$!" && s !== "$?") || o++;
          }
          i = i.nextSibling;
        }
        Ht = null;
      }
    } else Ht = Wt ? pn(i.stateNode.nextSibling) : null;
    return !0;
  }
  function rb() {
    for (var i = Ht; i; ) i = pn(i.nextSibling);
  }
  function Mi() {
    ((Ht = Wt = null), (Ke = !1));
  }
  function vf(i) {
    vr === null ? (vr = [i]) : vr.push(i);
  }
  var Vk = j.ReactCurrentBatchConfig;
  function ro(i, o, s) {
    if (
      ((i = s.ref),
      i !== null && typeof i != "function" && typeof i != "object")
    ) {
      if (s._owner) {
        if (((s = s._owner), s)) {
          if (s.tag !== 1) throw Error(r(309));
          var d = s.stateNode;
        }
        if (!d) throw Error(r(147, i));
        var y = d,
          g = "" + i;
        return o !== null &&
          o.ref !== null &&
          typeof o.ref == "function" &&
          o.ref._stringRef === g
          ? o.ref
          : ((o = function (P) {
              var C = y.refs;
              P === null ? delete C[g] : (C[g] = P);
            }),
            (o._stringRef = g),
            o);
      }
      if (typeof i != "string") throw Error(r(284));
      if (!s._owner) throw Error(r(290, i));
    }
    return i;
  }
  function el(i, o) {
    throw (
      (i = Object.prototype.toString.call(o)),
      Error(
        r(
          31,
          i === "[object Object]"
            ? "object with keys {" + Object.keys(o).join(", ") + "}"
            : i,
        ),
      )
    );
  }
  function nb(i) {
    var o = i._init;
    return o(i._payload);
  }
  function ib(i) {
    function o(F, R) {
      if (i) {
        var z = F.deletions;
        z === null ? ((F.deletions = [R]), (F.flags |= 16)) : z.push(R);
      }
    }
    function s(F, R) {
      if (!i) return null;
      for (; R !== null; ) (o(F, R), (R = R.sibling));
      return null;
    }
    function d(F, R) {
      for (F = new Map(); R !== null; )
        (R.key !== null ? F.set(R.key, R) : F.set(R.index, R), (R = R.sibling));
      return F;
    }
    function y(F, R) {
      return ((F = On(F, R)), (F.index = 0), (F.sibling = null), F);
    }
    function g(F, R, z) {
      return (
        (F.index = z),
        i
          ? ((z = F.alternate),
            z !== null
              ? ((z = z.index), z < R ? ((F.flags |= 2), R) : z)
              : ((F.flags |= 2), R))
          : ((F.flags |= 1048576), R)
      );
    }
    function P(F) {
      return (i && F.alternate === null && (F.flags |= 2), F);
    }
    function C(F, R, z, ue) {
      return R === null || R.tag !== 6
        ? ((R = od(z, F.mode, ue)), (R.return = F), R)
        : ((R = y(R, z)), (R.return = F), R);
    }
    function N(F, R, z, ue) {
      var ye = z.type;
      return ye === k
        ? re(F, R, z.props.children, ue, z.key)
        : R !== null &&
            (R.elementType === ye ||
              (typeof ye == "object" &&
                ye !== null &&
                ye.$$typeof === ee &&
                nb(ye) === R.type))
          ? ((ue = y(R, z.props)), (ue.ref = ro(F, R, z)), (ue.return = F), ue)
          : ((ue = Ol(z.type, z.key, z.props, null, F.mode, ue)),
            (ue.ref = ro(F, R, z)),
            (ue.return = F),
            ue);
    }
    function U(F, R, z, ue) {
      return R === null ||
        R.tag !== 4 ||
        R.stateNode.containerInfo !== z.containerInfo ||
        R.stateNode.implementation !== z.implementation
        ? ((R = ud(z, F.mode, ue)), (R.return = F), R)
        : ((R = y(R, z.children || [])), (R.return = F), R);
    }
    function re(F, R, z, ue, ye) {
      return R === null || R.tag !== 7
        ? ((R = Zn(z, F.mode, ue, ye)), (R.return = F), R)
        : ((R = y(R, z)), (R.return = F), R);
    }
    function ie(F, R, z) {
      if ((typeof R == "string" && R !== "") || typeof R == "number")
        return ((R = od("" + R, F.mode, z)), (R.return = F), R);
      if (typeof R == "object" && R !== null) {
        switch (R.$$typeof) {
          case S:
            return (
              (z = Ol(R.type, R.key, R.props, null, F.mode, z)),
              (z.ref = ro(F, null, R)),
              (z.return = F),
              z
            );
          case O:
            return ((R = ud(R, F.mode, z)), (R.return = F), R);
          case ee:
            var ue = R._init;
            return ie(F, ue(R._payload), z);
        }
        if (Er(R) || Z(R))
          return ((R = Zn(R, F.mode, z, null)), (R.return = F), R);
        el(F, R);
      }
      return null;
    }
    function te(F, R, z, ue) {
      var ye = R !== null ? R.key : null;
      if ((typeof z == "string" && z !== "") || typeof z == "number")
        return ye !== null ? null : C(F, R, "" + z, ue);
      if (typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case S:
            return z.key === ye ? N(F, R, z, ue) : null;
          case O:
            return z.key === ye ? U(F, R, z, ue) : null;
          case ee:
            return ((ye = z._init), te(F, R, ye(z._payload), ue));
        }
        if (Er(z) || Z(z)) return ye !== null ? null : re(F, R, z, ue, null);
        el(F, z);
      }
      return null;
    }
    function ce(F, R, z, ue, ye) {
      if ((typeof ue == "string" && ue !== "") || typeof ue == "number")
        return ((F = F.get(z) || null), C(R, F, "" + ue, ye));
      if (typeof ue == "object" && ue !== null) {
        switch (ue.$$typeof) {
          case S:
            return (
              (F = F.get(ue.key === null ? z : ue.key) || null),
              N(R, F, ue, ye)
            );
          case O:
            return (
              (F = F.get(ue.key === null ? z : ue.key) || null),
              U(R, F, ue, ye)
            );
          case ee:
            var be = ue._init;
            return ce(F, R, z, be(ue._payload), ye);
        }
        if (Er(ue) || Z(ue))
          return ((F = F.get(z) || null), re(R, F, ue, ye, null));
        el(R, ue);
      }
      return null;
    }
    function pe(F, R, z, ue) {
      for (
        var ye = null, be = null, xe = R, _e = (R = 0), mt = null;
        xe !== null && _e < z.length;
        _e++
      ) {
        xe.index > _e ? ((mt = xe), (xe = null)) : (mt = xe.sibling);
        var Ie = te(F, xe, z[_e], ue);
        if (Ie === null) {
          xe === null && (xe = mt);
          break;
        }
        (i && xe && Ie.alternate === null && o(F, xe),
          (R = g(Ie, R, _e)),
          be === null ? (ye = Ie) : (be.sibling = Ie),
          (be = Ie),
          (xe = mt));
      }
      if (_e === z.length) return (s(F, xe), Ke && Wn(F, _e), ye);
      if (xe === null) {
        for (; _e < z.length; _e++)
          ((xe = ie(F, z[_e], ue)),
            xe !== null &&
              ((R = g(xe, R, _e)),
              be === null ? (ye = xe) : (be.sibling = xe),
              (be = xe)));
        return (Ke && Wn(F, _e), ye);
      }
      for (xe = d(F, xe); _e < z.length; _e++)
        ((mt = ce(xe, F, _e, z[_e], ue)),
          mt !== null &&
            (i &&
              mt.alternate !== null &&
              xe.delete(mt.key === null ? _e : mt.key),
            (R = g(mt, R, _e)),
            be === null ? (ye = mt) : (be.sibling = mt),
            (be = mt)));
      return (
        i &&
          xe.forEach(function (Pn) {
            return o(F, Pn);
          }),
        Ke && Wn(F, _e),
        ye
      );
    }
    function ve(F, R, z, ue) {
      var ye = Z(z);
      if (typeof ye != "function") throw Error(r(150));
      if (((z = ye.call(z)), z == null)) throw Error(r(151));
      for (
        var be = (ye = null), xe = R, _e = (R = 0), mt = null, Ie = z.next();
        xe !== null && !Ie.done;
        _e++, Ie = z.next()
      ) {
        xe.index > _e ? ((mt = xe), (xe = null)) : (mt = xe.sibling);
        var Pn = te(F, xe, Ie.value, ue);
        if (Pn === null) {
          xe === null && (xe = mt);
          break;
        }
        (i && xe && Pn.alternate === null && o(F, xe),
          (R = g(Pn, R, _e)),
          be === null ? (ye = Pn) : (be.sibling = Pn),
          (be = Pn),
          (xe = mt));
      }
      if (Ie.done) return (s(F, xe), Ke && Wn(F, _e), ye);
      if (xe === null) {
        for (; !Ie.done; _e++, Ie = z.next())
          ((Ie = ie(F, Ie.value, ue)),
            Ie !== null &&
              ((R = g(Ie, R, _e)),
              be === null ? (ye = Ie) : (be.sibling = Ie),
              (be = Ie)));
        return (Ke && Wn(F, _e), ye);
      }
      for (xe = d(F, xe); !Ie.done; _e++, Ie = z.next())
        ((Ie = ce(xe, F, _e, Ie.value, ue)),
          Ie !== null &&
            (i &&
              Ie.alternate !== null &&
              xe.delete(Ie.key === null ? _e : Ie.key),
            (R = g(Ie, R, _e)),
            be === null ? (ye = Ie) : (be.sibling = Ie),
            (be = Ie)));
      return (
        i &&
          xe.forEach(function (PC) {
            return o(F, PC);
          }),
        Ke && Wn(F, _e),
        ye
      );
    }
    function it(F, R, z, ue) {
      if (
        (typeof z == "object" &&
          z !== null &&
          z.type === k &&
          z.key === null &&
          (z = z.props.children),
        typeof z == "object" && z !== null)
      ) {
        switch (z.$$typeof) {
          case S:
            e: {
              for (var ye = z.key, be = R; be !== null; ) {
                if (be.key === ye) {
                  if (((ye = z.type), ye === k)) {
                    if (be.tag === 7) {
                      (s(F, be.sibling),
                        (R = y(be, z.props.children)),
                        (R.return = F),
                        (F = R));
                      break e;
                    }
                  } else if (
                    be.elementType === ye ||
                    (typeof ye == "object" &&
                      ye !== null &&
                      ye.$$typeof === ee &&
                      nb(ye) === be.type)
                  ) {
                    (s(F, be.sibling),
                      (R = y(be, z.props)),
                      (R.ref = ro(F, be, z)),
                      (R.return = F),
                      (F = R));
                    break e;
                  }
                  s(F, be);
                  break;
                } else o(F, be);
                be = be.sibling;
              }
              z.type === k
                ? ((R = Zn(z.props.children, F.mode, ue, z.key)),
                  (R.return = F),
                  (F = R))
                : ((ue = Ol(z.type, z.key, z.props, null, F.mode, ue)),
                  (ue.ref = ro(F, R, z)),
                  (ue.return = F),
                  (F = ue));
            }
            return P(F);
          case O:
            e: {
              for (be = z.key; R !== null; ) {
                if (R.key === be)
                  if (
                    R.tag === 4 &&
                    R.stateNode.containerInfo === z.containerInfo &&
                    R.stateNode.implementation === z.implementation
                  ) {
                    (s(F, R.sibling),
                      (R = y(R, z.children || [])),
                      (R.return = F),
                      (F = R));
                    break e;
                  } else {
                    s(F, R);
                    break;
                  }
                else o(F, R);
                R = R.sibling;
              }
              ((R = ud(z, F.mode, ue)), (R.return = F), (F = R));
            }
            return P(F);
          case ee:
            return ((be = z._init), it(F, R, be(z._payload), ue));
        }
        if (Er(z)) return pe(F, R, z, ue);
        if (Z(z)) return ve(F, R, z, ue);
        el(F, z);
      }
      return (typeof z == "string" && z !== "") || typeof z == "number"
        ? ((z = "" + z),
          R !== null && R.tag === 6
            ? (s(F, R.sibling), (R = y(R, z)), (R.return = F), (F = R))
            : (s(F, R), (R = od(z, F.mode, ue)), (R.return = F), (F = R)),
          P(F))
        : s(F, R);
    }
    return it;
  }
  var Ii = ib(!0),
    ab = ib(!1),
    tl = hn(null),
    rl = null,
    Ni = null,
    yf = null;
  function mf() {
    yf = Ni = rl = null;
  }
  function gf(i) {
    var o = tl.current;
    (Ve(tl), (i._currentValue = o));
  }
  function bf(i, o, s) {
    for (; i !== null; ) {
      var d = i.alternate;
      if (
        ((i.childLanes & o) !== o
          ? ((i.childLanes |= o), d !== null && (d.childLanes |= o))
          : d !== null && (d.childLanes & o) !== o && (d.childLanes |= o),
        i === s)
      )
        break;
      i = i.return;
    }
  }
  function $i(i, o) {
    ((rl = i),
      (yf = Ni = null),
      (i = i.dependencies),
      i !== null &&
        i.firstContext !== null &&
        ((i.lanes & o) !== 0 && (Dt = !0), (i.firstContext = null)));
  }
  function Jt(i) {
    var o = i._currentValue;
    if (yf !== i)
      if (((i = { context: i, memoizedValue: o, next: null }), Ni === null)) {
        if (rl === null) throw Error(r(308));
        ((Ni = i), (rl.dependencies = { lanes: 0, firstContext: i }));
      } else Ni = Ni.next = i;
    return o;
  }
  var Hn = null;
  function xf(i) {
    Hn === null ? (Hn = [i]) : Hn.push(i);
  }
  function ob(i, o, s, d) {
    var y = o.interleaved;
    return (
      y === null ? ((s.next = s), xf(o)) : ((s.next = y.next), (y.next = s)),
      (o.interleaved = s),
      Wr(i, d)
    );
  }
  function Wr(i, o) {
    i.lanes |= o;
    var s = i.alternate;
    for (s !== null && (s.lanes |= o), s = i, i = i.return; i !== null; )
      ((i.childLanes |= o),
        (s = i.alternate),
        s !== null && (s.childLanes |= o),
        (s = i),
        (i = i.return));
    return s.tag === 3 ? s.stateNode : null;
  }
  var mn = !1;
  function wf(i) {
    i.updateQueue = {
      baseState: i.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, interleaved: null, lanes: 0 },
      effects: null,
    };
  }
  function ub(i, o) {
    ((i = i.updateQueue),
      o.updateQueue === i &&
        (o.updateQueue = {
          baseState: i.baseState,
          firstBaseUpdate: i.firstBaseUpdate,
          lastBaseUpdate: i.lastBaseUpdate,
          shared: i.shared,
          effects: i.effects,
        }));
  }
  function Hr(i, o) {
    return {
      eventTime: i,
      lane: o,
      tag: 0,
      payload: null,
      callback: null,
      next: null,
    };
  }
  function gn(i, o, s) {
    var d = i.updateQueue;
    if (d === null) return null;
    if (((d = d.shared), (Me & 2) !== 0)) {
      var y = d.pending;
      return (
        y === null ? (o.next = o) : ((o.next = y.next), (y.next = o)),
        (d.pending = o),
        Wr(i, s)
      );
    }
    return (
      (y = d.interleaved),
      y === null ? ((o.next = o), xf(d)) : ((o.next = y.next), (y.next = o)),
      (d.interleaved = o),
      Wr(i, s)
    );
  }
  function nl(i, o, s) {
    if (
      ((o = o.updateQueue), o !== null && ((o = o.shared), (s & 4194240) !== 0))
    ) {
      var d = o.lanes;
      ((d &= i.pendingLanes), (s |= d), (o.lanes = s), Nc(i, s));
    }
  }
  function lb(i, o) {
    var s = i.updateQueue,
      d = i.alternate;
    if (d !== null && ((d = d.updateQueue), s === d)) {
      var y = null,
        g = null;
      if (((s = s.firstBaseUpdate), s !== null)) {
        do {
          var P = {
            eventTime: s.eventTime,
            lane: s.lane,
            tag: s.tag,
            payload: s.payload,
            callback: s.callback,
            next: null,
          };
          (g === null ? (y = g = P) : (g = g.next = P), (s = s.next));
        } while (s !== null);
        g === null ? (y = g = o) : (g = g.next = o);
      } else y = g = o;
      ((s = {
        baseState: d.baseState,
        firstBaseUpdate: y,
        lastBaseUpdate: g,
        shared: d.shared,
        effects: d.effects,
      }),
        (i.updateQueue = s));
      return;
    }
    ((i = s.lastBaseUpdate),
      i === null ? (s.firstBaseUpdate = o) : (i.next = o),
      (s.lastBaseUpdate = o));
  }
  function il(i, o, s, d) {
    var y = i.updateQueue;
    mn = !1;
    var g = y.firstBaseUpdate,
      P = y.lastBaseUpdate,
      C = y.shared.pending;
    if (C !== null) {
      y.shared.pending = null;
      var N = C,
        U = N.next;
      ((N.next = null), P === null ? (g = U) : (P.next = U), (P = N));
      var re = i.alternate;
      re !== null &&
        ((re = re.updateQueue),
        (C = re.lastBaseUpdate),
        C !== P &&
          (C === null ? (re.firstBaseUpdate = U) : (C.next = U),
          (re.lastBaseUpdate = N)));
    }
    if (g !== null) {
      var ie = y.baseState;
      ((P = 0), (re = U = N = null), (C = g));
      do {
        var te = C.lane,
          ce = C.eventTime;
        if ((d & te) === te) {
          re !== null &&
            (re = re.next =
              {
                eventTime: ce,
                lane: 0,
                tag: C.tag,
                payload: C.payload,
                callback: C.callback,
                next: null,
              });
          e: {
            var pe = i,
              ve = C;
            switch (((te = o), (ce = s), ve.tag)) {
              case 1:
                if (((pe = ve.payload), typeof pe == "function")) {
                  ie = pe.call(ce, ie, te);
                  break e;
                }
                ie = pe;
                break e;
              case 3:
                pe.flags = (pe.flags & -65537) | 128;
              case 0:
                if (
                  ((pe = ve.payload),
                  (te = typeof pe == "function" ? pe.call(ce, ie, te) : pe),
                  te == null)
                )
                  break e;
                ie = X({}, ie, te);
                break e;
              case 2:
                mn = !0;
            }
          }
          C.callback !== null &&
            C.lane !== 0 &&
            ((i.flags |= 64),
            (te = y.effects),
            te === null ? (y.effects = [C]) : te.push(C));
        } else
          ((ce = {
            eventTime: ce,
            lane: te,
            tag: C.tag,
            payload: C.payload,
            callback: C.callback,
            next: null,
          }),
            re === null ? ((U = re = ce), (N = ie)) : (re = re.next = ce),
            (P |= te));
        if (((C = C.next), C === null)) {
          if (((C = y.shared.pending), C === null)) break;
          ((te = C),
            (C = te.next),
            (te.next = null),
            (y.lastBaseUpdate = te),
            (y.shared.pending = null));
        }
      } while (!0);
      if (
        (re === null && (N = ie),
        (y.baseState = N),
        (y.firstBaseUpdate = U),
        (y.lastBaseUpdate = re),
        (o = y.shared.interleaved),
        o !== null)
      ) {
        y = o;
        do ((P |= y.lane), (y = y.next));
        while (y !== o);
      } else g === null && (y.shared.lanes = 0);
      ((Kn |= P), (i.lanes = P), (i.memoizedState = ie));
    }
  }
  function sb(i, o, s) {
    if (((i = o.effects), (o.effects = null), i !== null))
      for (o = 0; o < i.length; o++) {
        var d = i[o],
          y = d.callback;
        if (y !== null) {
          if (((d.callback = null), (d = s), typeof y != "function"))
            throw Error(r(191, y));
          y.call(d);
        }
      }
  }
  var no = {},
    kr = hn(no),
    io = hn(no),
    ao = hn(no);
  function Vn(i) {
    if (i === no) throw Error(r(174));
    return i;
  }
  function _f(i, o) {
    switch ((Ue(ao, o), Ue(io, i), Ue(kr, no), (i = o.nodeType), i)) {
      case 9:
      case 11:
        o = (o = o.documentElement) ? o.namespaceURI : _c(null, "");
        break;
      default:
        ((i = i === 8 ? o.parentNode : o),
          (o = i.namespaceURI || null),
          (i = i.tagName),
          (o = _c(o, i)));
    }
    (Ve(kr), Ue(kr, o));
  }
  function Ri() {
    (Ve(kr), Ve(io), Ve(ao));
  }
  function cb(i) {
    Vn(ao.current);
    var o = Vn(kr.current),
      s = _c(o, i.type);
    o !== s && (Ue(io, i), Ue(kr, s));
  }
  function Sf(i) {
    io.current === i && (Ve(kr), Ve(io));
  }
  var Ye = hn(0);
  function al(i) {
    for (var o = i; o !== null; ) {
      if (o.tag === 13) {
        var s = o.memoizedState;
        if (
          s !== null &&
          ((s = s.dehydrated), s === null || s.data === "$?" || s.data === "$!")
        )
          return o;
      } else if (o.tag === 19 && o.memoizedProps.revealOrder !== void 0) {
        if ((o.flags & 128) !== 0) return o;
      } else if (o.child !== null) {
        ((o.child.return = o), (o = o.child));
        continue;
      }
      if (o === i) break;
      for (; o.sibling === null; ) {
        if (o.return === null || o.return === i) return null;
        o = o.return;
      }
      ((o.sibling.return = o.return), (o = o.sibling));
    }
    return null;
  }
  var Of = [];
  function Pf() {
    for (var i = 0; i < Of.length; i++)
      Of[i]._workInProgressVersionPrimary = null;
    Of.length = 0;
  }
  var ol = j.ReactCurrentDispatcher,
    Af = j.ReactCurrentBatchConfig,
    Gn = 0,
    Qe = null,
    lt = null,
    vt = null,
    ul = !1,
    oo = !1,
    uo = 0,
    Gk = 0;
  function Pt() {
    throw Error(r(321));
  }
  function Ef(i, o) {
    if (o === null) return !1;
    for (var s = 0; s < o.length && s < i.length; s++)
      if (!hr(i[s], o[s])) return !1;
    return !0;
  }
  function Tf(i, o, s, d, y, g) {
    if (
      ((Gn = g),
      (Qe = o),
      (o.memoizedState = null),
      (o.updateQueue = null),
      (o.lanes = 0),
      (ol.current = i === null || i.memoizedState === null ? Qk : Zk),
      (i = s(d, y)),
      oo)
    ) {
      g = 0;
      do {
        if (((oo = !1), (uo = 0), 25 <= g)) throw Error(r(301));
        ((g += 1),
          (vt = lt = null),
          (o.updateQueue = null),
          (ol.current = Jk),
          (i = s(d, y)));
      } while (oo);
    }
    if (
      ((ol.current = cl),
      (o = lt !== null && lt.next !== null),
      (Gn = 0),
      (vt = lt = Qe = null),
      (ul = !1),
      o)
    )
      throw Error(r(300));
    return i;
  }
  function jf() {
    var i = uo !== 0;
    return ((uo = 0), i);
  }
  function Cr() {
    var i = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return (vt === null ? (Qe.memoizedState = vt = i) : (vt = vt.next = i), vt);
  }
  function er() {
    if (lt === null) {
      var i = Qe.alternate;
      i = i !== null ? i.memoizedState : null;
    } else i = lt.next;
    var o = vt === null ? Qe.memoizedState : vt.next;
    if (o !== null) ((vt = o), (lt = i));
    else {
      if (i === null) throw Error(r(310));
      ((lt = i),
        (i = {
          memoizedState: lt.memoizedState,
          baseState: lt.baseState,
          baseQueue: lt.baseQueue,
          queue: lt.queue,
          next: null,
        }),
        vt === null ? (Qe.memoizedState = vt = i) : (vt = vt.next = i));
    }
    return vt;
  }
  function lo(i, o) {
    return typeof o == "function" ? o(i) : o;
  }
  function kf(i) {
    var o = er(),
      s = o.queue;
    if (s === null) throw Error(r(311));
    s.lastRenderedReducer = i;
    var d = lt,
      y = d.baseQueue,
      g = s.pending;
    if (g !== null) {
      if (y !== null) {
        var P = y.next;
        ((y.next = g.next), (g.next = P));
      }
      ((d.baseQueue = y = g), (s.pending = null));
    }
    if (y !== null) {
      ((g = y.next), (d = d.baseState));
      var C = (P = null),
        N = null,
        U = g;
      do {
        var re = U.lane;
        if ((Gn & re) === re)
          (N !== null &&
            (N = N.next =
              {
                lane: 0,
                action: U.action,
                hasEagerState: U.hasEagerState,
                eagerState: U.eagerState,
                next: null,
              }),
            (d = U.hasEagerState ? U.eagerState : i(d, U.action)));
        else {
          var ie = {
            lane: re,
            action: U.action,
            hasEagerState: U.hasEagerState,
            eagerState: U.eagerState,
            next: null,
          };
          (N === null ? ((C = N = ie), (P = d)) : (N = N.next = ie),
            (Qe.lanes |= re),
            (Kn |= re));
        }
        U = U.next;
      } while (U !== null && U !== g);
      (N === null ? (P = d) : (N.next = C),
        hr(d, o.memoizedState) || (Dt = !0),
        (o.memoizedState = d),
        (o.baseState = P),
        (o.baseQueue = N),
        (s.lastRenderedState = d));
    }
    if (((i = s.interleaved), i !== null)) {
      y = i;
      do ((g = y.lane), (Qe.lanes |= g), (Kn |= g), (y = y.next));
      while (y !== i);
    } else y === null && (s.lanes = 0);
    return [o.memoizedState, s.dispatch];
  }
  function Cf(i) {
    var o = er(),
      s = o.queue;
    if (s === null) throw Error(r(311));
    s.lastRenderedReducer = i;
    var d = s.dispatch,
      y = s.pending,
      g = o.memoizedState;
    if (y !== null) {
      s.pending = null;
      var P = (y = y.next);
      do ((g = i(g, P.action)), (P = P.next));
      while (P !== y);
      (hr(g, o.memoizedState) || (Dt = !0),
        (o.memoizedState = g),
        o.baseQueue === null && (o.baseState = g),
        (s.lastRenderedState = g));
    }
    return [g, d];
  }
  function fb() {}
  function db(i, o) {
    var s = Qe,
      d = er(),
      y = o(),
      g = !hr(d.memoizedState, y);
    if (
      (g && ((d.memoizedState = y), (Dt = !0)),
      (d = d.queue),
      Mf(vb.bind(null, s, d, i), [i]),
      d.getSnapshot !== o || g || (vt !== null && vt.memoizedState.tag & 1))
    ) {
      if (
        ((s.flags |= 2048),
        so(9, hb.bind(null, s, d, y, o), void 0, null),
        yt === null)
      )
        throw Error(r(349));
      (Gn & 30) !== 0 || pb(s, o, y);
    }
    return y;
  }
  function pb(i, o, s) {
    ((i.flags |= 16384),
      (i = { getSnapshot: o, value: s }),
      (o = Qe.updateQueue),
      o === null
        ? ((o = { lastEffect: null, stores: null }),
          (Qe.updateQueue = o),
          (o.stores = [i]))
        : ((s = o.stores), s === null ? (o.stores = [i]) : s.push(i)));
  }
  function hb(i, o, s, d) {
    ((o.value = s), (o.getSnapshot = d), yb(o) && mb(i));
  }
  function vb(i, o, s) {
    return s(function () {
      yb(o) && mb(i);
    });
  }
  function yb(i) {
    var o = i.getSnapshot;
    i = i.value;
    try {
      var s = o();
      return !hr(i, s);
    } catch {
      return !0;
    }
  }
  function mb(i) {
    var o = Wr(i, 1);
    o !== null && br(o, i, 1, -1);
  }
  function gb(i) {
    var o = Cr();
    return (
      typeof i == "function" && (i = i()),
      (o.memoizedState = o.baseState = i),
      (i = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: lo,
        lastRenderedState: i,
      }),
      (o.queue = i),
      (i = i.dispatch = Yk.bind(null, Qe, i)),
      [o.memoizedState, i]
    );
  }
  function so(i, o, s, d) {
    return (
      (i = { tag: i, create: o, destroy: s, deps: d, next: null }),
      (o = Qe.updateQueue),
      o === null
        ? ((o = { lastEffect: null, stores: null }),
          (Qe.updateQueue = o),
          (o.lastEffect = i.next = i))
        : ((s = o.lastEffect),
          s === null
            ? (o.lastEffect = i.next = i)
            : ((d = s.next), (s.next = i), (i.next = d), (o.lastEffect = i))),
      i
    );
  }
  function bb() {
    return er().memoizedState;
  }
  function ll(i, o, s, d) {
    var y = Cr();
    ((Qe.flags |= i),
      (y.memoizedState = so(1 | o, s, void 0, d === void 0 ? null : d)));
  }
  function sl(i, o, s, d) {
    var y = er();
    d = d === void 0 ? null : d;
    var g = void 0;
    if (lt !== null) {
      var P = lt.memoizedState;
      if (((g = P.destroy), d !== null && Ef(d, P.deps))) {
        y.memoizedState = so(o, s, g, d);
        return;
      }
    }
    ((Qe.flags |= i), (y.memoizedState = so(1 | o, s, g, d)));
  }
  function xb(i, o) {
    return ll(8390656, 8, i, o);
  }
  function Mf(i, o) {
    return sl(2048, 8, i, o);
  }
  function wb(i, o) {
    return sl(4, 2, i, o);
  }
  function _b(i, o) {
    return sl(4, 4, i, o);
  }
  function Sb(i, o) {
    if (typeof o == "function")
      return (
        (i = i()),
        o(i),
        function () {
          o(null);
        }
      );
    if (o != null)
      return (
        (i = i()),
        (o.current = i),
        function () {
          o.current = null;
        }
      );
  }
  function Ob(i, o, s) {
    return (
      (s = s != null ? s.concat([i]) : null),
      sl(4, 4, Sb.bind(null, o, i), s)
    );
  }
  function If() {}
  function Pb(i, o) {
    var s = er();
    o = o === void 0 ? null : o;
    var d = s.memoizedState;
    return d !== null && o !== null && Ef(o, d[1])
      ? d[0]
      : ((s.memoizedState = [i, o]), i);
  }
  function Ab(i, o) {
    var s = er();
    o = o === void 0 ? null : o;
    var d = s.memoizedState;
    return d !== null && o !== null && Ef(o, d[1])
      ? d[0]
      : ((i = i()), (s.memoizedState = [i, o]), i);
  }
  function Eb(i, o, s) {
    return (Gn & 21) === 0
      ? (i.baseState && ((i.baseState = !1), (Dt = !0)), (i.memoizedState = s))
      : (hr(s, o) ||
          ((s = n0()), (Qe.lanes |= s), (Kn |= s), (i.baseState = !0)),
        o);
  }
  function Kk(i, o) {
    var s = Le;
    ((Le = s !== 0 && 4 > s ? s : 4), i(!0));
    var d = Af.transition;
    Af.transition = {};
    try {
      (i(!1), o());
    } finally {
      ((Le = s), (Af.transition = d));
    }
  }
  function Tb() {
    return er().memoizedState;
  }
  function Xk(i, o, s) {
    var d = _n(i);
    if (
      ((s = {
        lane: d,
        action: s,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      jb(i))
    )
      kb(o, s);
    else if (((s = ob(i, o, s, d)), s !== null)) {
      var y = Mt();
      (br(s, i, d, y), Cb(s, o, d));
    }
  }
  function Yk(i, o, s) {
    var d = _n(i),
      y = {
        lane: d,
        action: s,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
    if (jb(i)) kb(o, y);
    else {
      var g = i.alternate;
      if (
        i.lanes === 0 &&
        (g === null || g.lanes === 0) &&
        ((g = o.lastRenderedReducer), g !== null)
      )
        try {
          var P = o.lastRenderedState,
            C = g(P, s);
          if (((y.hasEagerState = !0), (y.eagerState = C), hr(C, P))) {
            var N = o.interleaved;
            (N === null
              ? ((y.next = y), xf(o))
              : ((y.next = N.next), (N.next = y)),
              (o.interleaved = y));
            return;
          }
        } catch {
        } finally {
        }
      ((s = ob(i, o, y, d)),
        s !== null && ((y = Mt()), br(s, i, d, y), Cb(s, o, d)));
    }
  }
  function jb(i) {
    var o = i.alternate;
    return i === Qe || (o !== null && o === Qe);
  }
  function kb(i, o) {
    oo = ul = !0;
    var s = i.pending;
    (s === null ? (o.next = o) : ((o.next = s.next), (s.next = o)),
      (i.pending = o));
  }
  function Cb(i, o, s) {
    if ((s & 4194240) !== 0) {
      var d = o.lanes;
      ((d &= i.pendingLanes), (s |= d), (o.lanes = s), Nc(i, s));
    }
  }
  var cl = {
      readContext: Jt,
      useCallback: Pt,
      useContext: Pt,
      useEffect: Pt,
      useImperativeHandle: Pt,
      useInsertionEffect: Pt,
      useLayoutEffect: Pt,
      useMemo: Pt,
      useReducer: Pt,
      useRef: Pt,
      useState: Pt,
      useDebugValue: Pt,
      useDeferredValue: Pt,
      useTransition: Pt,
      useMutableSource: Pt,
      useSyncExternalStore: Pt,
      useId: Pt,
      unstable_isNewReconciler: !1,
    },
    Qk = {
      readContext: Jt,
      useCallback: function (i, o) {
        return ((Cr().memoizedState = [i, o === void 0 ? null : o]), i);
      },
      useContext: Jt,
      useEffect: xb,
      useImperativeHandle: function (i, o, s) {
        return (
          (s = s != null ? s.concat([i]) : null),
          ll(4194308, 4, Sb.bind(null, o, i), s)
        );
      },
      useLayoutEffect: function (i, o) {
        return ll(4194308, 4, i, o);
      },
      useInsertionEffect: function (i, o) {
        return ll(4, 2, i, o);
      },
      useMemo: function (i, o) {
        var s = Cr();
        return (
          (o = o === void 0 ? null : o),
          (i = i()),
          (s.memoizedState = [i, o]),
          i
        );
      },
      useReducer: function (i, o, s) {
        var d = Cr();
        return (
          (o = s !== void 0 ? s(o) : o),
          (d.memoizedState = d.baseState = o),
          (i = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: i,
            lastRenderedState: o,
          }),
          (d.queue = i),
          (i = i.dispatch = Xk.bind(null, Qe, i)),
          [d.memoizedState, i]
        );
      },
      useRef: function (i) {
        var o = Cr();
        return ((i = { current: i }), (o.memoizedState = i));
      },
      useState: gb,
      useDebugValue: If,
      useDeferredValue: function (i) {
        return (Cr().memoizedState = i);
      },
      useTransition: function () {
        var i = gb(!1),
          o = i[0];
        return ((i = Kk.bind(null, i[1])), (Cr().memoizedState = i), [o, i]);
      },
      useMutableSource: function () {},
      useSyncExternalStore: function (i, o, s) {
        var d = Qe,
          y = Cr();
        if (Ke) {
          if (s === void 0) throw Error(r(407));
          s = s();
        } else {
          if (((s = o()), yt === null)) throw Error(r(349));
          (Gn & 30) !== 0 || pb(d, o, s);
        }
        y.memoizedState = s;
        var g = { value: s, getSnapshot: o };
        return (
          (y.queue = g),
          xb(vb.bind(null, d, g, i), [i]),
          (d.flags |= 2048),
          so(9, hb.bind(null, d, g, s, o), void 0, null),
          s
        );
      },
      useId: function () {
        var i = Cr(),
          o = yt.identifierPrefix;
        if (Ke) {
          var s = Ur,
            d = zr;
          ((s = (d & ~(1 << (32 - pr(d) - 1))).toString(32) + s),
            (o = ":" + o + "R" + s),
            (s = uo++),
            0 < s && (o += "H" + s.toString(32)),
            (o += ":"));
        } else ((s = Gk++), (o = ":" + o + "r" + s.toString(32) + ":"));
        return (i.memoizedState = o);
      },
      unstable_isNewReconciler: !1,
    },
    Zk = {
      readContext: Jt,
      useCallback: Pb,
      useContext: Jt,
      useEffect: Mf,
      useImperativeHandle: Ob,
      useInsertionEffect: wb,
      useLayoutEffect: _b,
      useMemo: Ab,
      useReducer: kf,
      useRef: bb,
      useState: function () {
        return kf(lo);
      },
      useDebugValue: If,
      useDeferredValue: function (i) {
        var o = er();
        return Eb(o, lt.memoizedState, i);
      },
      useTransition: function () {
        var i = kf(lo)[0],
          o = er().memoizedState;
        return [i, o];
      },
      useMutableSource: fb,
      useSyncExternalStore: db,
      useId: Tb,
      unstable_isNewReconciler: !1,
    },
    Jk = {
      readContext: Jt,
      useCallback: Pb,
      useContext: Jt,
      useEffect: Mf,
      useImperativeHandle: Ob,
      useInsertionEffect: wb,
      useLayoutEffect: _b,
      useMemo: Ab,
      useReducer: Cf,
      useRef: bb,
      useState: function () {
        return Cf(lo);
      },
      useDebugValue: If,
      useDeferredValue: function (i) {
        var o = er();
        return lt === null ? (o.memoizedState = i) : Eb(o, lt.memoizedState, i);
      },
      useTransition: function () {
        var i = Cf(lo)[0],
          o = er().memoizedState;
        return [i, o];
      },
      useMutableSource: fb,
      useSyncExternalStore: db,
      useId: Tb,
      unstable_isNewReconciler: !1,
    };
  function yr(i, o) {
    if (i && i.defaultProps) {
      ((o = X({}, o)), (i = i.defaultProps));
      for (var s in i) o[s] === void 0 && (o[s] = i[s]);
      return o;
    }
    return o;
  }
  function Nf(i, o, s, d) {
    ((o = i.memoizedState),
      (s = s(d, o)),
      (s = s == null ? o : X({}, o, s)),
      (i.memoizedState = s),
      i.lanes === 0 && (i.updateQueue.baseState = s));
  }
  var fl = {
    isMounted: function (i) {
      return (i = i._reactInternals) ? qn(i) === i : !1;
    },
    enqueueSetState: function (i, o, s) {
      i = i._reactInternals;
      var d = Mt(),
        y = _n(i),
        g = Hr(d, y);
      ((g.payload = o),
        s != null && (g.callback = s),
        (o = gn(i, g, y)),
        o !== null && (br(o, i, y, d), nl(o, i, y)));
    },
    enqueueReplaceState: function (i, o, s) {
      i = i._reactInternals;
      var d = Mt(),
        y = _n(i),
        g = Hr(d, y);
      ((g.tag = 1),
        (g.payload = o),
        s != null && (g.callback = s),
        (o = gn(i, g, y)),
        o !== null && (br(o, i, y, d), nl(o, i, y)));
    },
    enqueueForceUpdate: function (i, o) {
      i = i._reactInternals;
      var s = Mt(),
        d = _n(i),
        y = Hr(s, d);
      ((y.tag = 2),
        o != null && (y.callback = o),
        (o = gn(i, y, d)),
        o !== null && (br(o, i, d, s), nl(o, i, d)));
    },
  };
  function Mb(i, o, s, d, y, g, P) {
    return (
      (i = i.stateNode),
      typeof i.shouldComponentUpdate == "function"
        ? i.shouldComponentUpdate(d, g, P)
        : o.prototype && o.prototype.isPureReactComponent
          ? !Xa(s, d) || !Xa(y, g)
          : !0
    );
  }
  function Ib(i, o, s) {
    var d = !1,
      y = vn,
      g = o.contextType;
    return (
      typeof g == "object" && g !== null
        ? (g = Jt(g))
        : ((y = Rt(o) ? zn : Ot.current),
          (d = o.contextTypes),
          (g = (d = d != null) ? ji(i, y) : vn)),
      (o = new o(s, g)),
      (i.memoizedState =
        o.state !== null && o.state !== void 0 ? o.state : null),
      (o.updater = fl),
      (i.stateNode = o),
      (o._reactInternals = i),
      d &&
        ((i = i.stateNode),
        (i.__reactInternalMemoizedUnmaskedChildContext = y),
        (i.__reactInternalMemoizedMaskedChildContext = g)),
      o
    );
  }
  function Nb(i, o, s, d) {
    ((i = o.state),
      typeof o.componentWillReceiveProps == "function" &&
        o.componentWillReceiveProps(s, d),
      typeof o.UNSAFE_componentWillReceiveProps == "function" &&
        o.UNSAFE_componentWillReceiveProps(s, d),
      o.state !== i && fl.enqueueReplaceState(o, o.state, null));
  }
  function $f(i, o, s, d) {
    var y = i.stateNode;
    ((y.props = s), (y.state = i.memoizedState), (y.refs = {}), wf(i));
    var g = o.contextType;
    (typeof g == "object" && g !== null
      ? (y.context = Jt(g))
      : ((g = Rt(o) ? zn : Ot.current), (y.context = ji(i, g))),
      (y.state = i.memoizedState),
      (g = o.getDerivedStateFromProps),
      typeof g == "function" && (Nf(i, o, g, s), (y.state = i.memoizedState)),
      typeof o.getDerivedStateFromProps == "function" ||
        typeof y.getSnapshotBeforeUpdate == "function" ||
        (typeof y.UNSAFE_componentWillMount != "function" &&
          typeof y.componentWillMount != "function") ||
        ((o = y.state),
        typeof y.componentWillMount == "function" && y.componentWillMount(),
        typeof y.UNSAFE_componentWillMount == "function" &&
          y.UNSAFE_componentWillMount(),
        o !== y.state && fl.enqueueReplaceState(y, y.state, null),
        il(i, s, y, d),
        (y.state = i.memoizedState)),
      typeof y.componentDidMount == "function" && (i.flags |= 4194308));
  }
  function Di(i, o) {
    try {
      var s = "",
        d = o;
      do ((s += ge(d)), (d = d.return));
      while (d);
      var y = s;
    } catch (g) {
      y =
        `
Error generating stack: ` +
        g.message +
        `
` +
        g.stack;
    }
    return { value: i, source: o, stack: y, digest: null };
  }
  function Rf(i, o, s) {
    return { value: i, source: null, stack: s ?? null, digest: o ?? null };
  }
  function Df(i, o) {
    try {
      console.error(o.value);
    } catch (s) {
      setTimeout(function () {
        throw s;
      });
    }
  }
  var eC = typeof WeakMap == "function" ? WeakMap : Map;
  function $b(i, o, s) {
    ((s = Hr(-1, s)), (s.tag = 3), (s.payload = { element: null }));
    var d = o.value;
    return (
      (s.callback = function () {
        (gl || ((gl = !0), (Zf = d)), Df(i, o));
      }),
      s
    );
  }
  function Rb(i, o, s) {
    ((s = Hr(-1, s)), (s.tag = 3));
    var d = i.type.getDerivedStateFromError;
    if (typeof d == "function") {
      var y = o.value;
      ((s.payload = function () {
        return d(y);
      }),
        (s.callback = function () {
          Df(i, o);
        }));
    }
    var g = i.stateNode;
    return (
      g !== null &&
        typeof g.componentDidCatch == "function" &&
        (s.callback = function () {
          (Df(i, o),
            typeof d != "function" &&
              (xn === null ? (xn = new Set([this])) : xn.add(this)));
          var P = o.stack;
          this.componentDidCatch(o.value, {
            componentStack: P !== null ? P : "",
          });
        }),
      s
    );
  }
  function Db(i, o, s) {
    var d = i.pingCache;
    if (d === null) {
      d = i.pingCache = new eC();
      var y = new Set();
      d.set(o, y);
    } else ((y = d.get(o)), y === void 0 && ((y = new Set()), d.set(o, y)));
    y.has(s) || (y.add(s), (i = hC.bind(null, i, o, s)), o.then(i, i));
  }
  function Lb(i) {
    do {
      var o;
      if (
        ((o = i.tag === 13) &&
          ((o = i.memoizedState),
          (o = o !== null ? o.dehydrated !== null : !0)),
        o)
      )
        return i;
      i = i.return;
    } while (i !== null);
    return null;
  }
  function Bb(i, o, s, d, y) {
    return (i.mode & 1) === 0
      ? (i === o
          ? (i.flags |= 65536)
          : ((i.flags |= 128),
            (s.flags |= 131072),
            (s.flags &= -52805),
            s.tag === 1 &&
              (s.alternate === null
                ? (s.tag = 17)
                : ((o = Hr(-1, 1)), (o.tag = 2), gn(s, o, 1))),
            (s.lanes |= 1)),
        i)
      : ((i.flags |= 65536), (i.lanes = y), i);
  }
  var tC = j.ReactCurrentOwner,
    Dt = !1;
  function Ct(i, o, s, d) {
    o.child = i === null ? ab(o, null, s, d) : Ii(o, i.child, s, d);
  }
  function qb(i, o, s, d, y) {
    s = s.render;
    var g = o.ref;
    return (
      $i(o, y),
      (d = Tf(i, o, s, d, g, y)),
      (s = jf()),
      i !== null && !Dt
        ? ((o.updateQueue = i.updateQueue),
          (o.flags &= -2053),
          (i.lanes &= ~y),
          Vr(i, o, y))
        : (Ke && s && ff(o), (o.flags |= 1), Ct(i, o, d, y), o.child)
    );
  }
  function Fb(i, o, s, d, y) {
    if (i === null) {
      var g = s.type;
      return typeof g == "function" &&
        !ad(g) &&
        g.defaultProps === void 0 &&
        s.compare === null &&
        s.defaultProps === void 0
        ? ((o.tag = 15), (o.type = g), zb(i, o, g, d, y))
        : ((i = Ol(s.type, null, d, o, o.mode, y)),
          (i.ref = o.ref),
          (i.return = o),
          (o.child = i));
    }
    if (((g = i.child), (i.lanes & y) === 0)) {
      var P = g.memoizedProps;
      if (
        ((s = s.compare), (s = s !== null ? s : Xa), s(P, d) && i.ref === o.ref)
      )
        return Vr(i, o, y);
    }
    return (
      (o.flags |= 1),
      (i = On(g, d)),
      (i.ref = o.ref),
      (i.return = o),
      (o.child = i)
    );
  }
  function zb(i, o, s, d, y) {
    if (i !== null) {
      var g = i.memoizedProps;
      if (Xa(g, d) && i.ref === o.ref)
        if (((Dt = !1), (o.pendingProps = d = g), (i.lanes & y) !== 0))
          (i.flags & 131072) !== 0 && (Dt = !0);
        else return ((o.lanes = i.lanes), Vr(i, o, y));
    }
    return Lf(i, o, s, d, y);
  }
  function Ub(i, o, s) {
    var d = o.pendingProps,
      y = d.children,
      g = i !== null ? i.memoizedState : null;
    if (d.mode === "hidden")
      if ((o.mode & 1) === 0)
        ((o.memoizedState = {
          baseLanes: 0,
          cachePool: null,
          transitions: null,
        }),
          Ue(Bi, Vt),
          (Vt |= s));
      else {
        if ((s & 1073741824) === 0)
          return (
            (i = g !== null ? g.baseLanes | s : s),
            (o.lanes = o.childLanes = 1073741824),
            (o.memoizedState = {
              baseLanes: i,
              cachePool: null,
              transitions: null,
            }),
            (o.updateQueue = null),
            Ue(Bi, Vt),
            (Vt |= i),
            null
          );
        ((o.memoizedState = {
          baseLanes: 0,
          cachePool: null,
          transitions: null,
        }),
          (d = g !== null ? g.baseLanes : s),
          Ue(Bi, Vt),
          (Vt |= d));
      }
    else
      (g !== null ? ((d = g.baseLanes | s), (o.memoizedState = null)) : (d = s),
        Ue(Bi, Vt),
        (Vt |= d));
    return (Ct(i, o, y, s), o.child);
  }
  function Wb(i, o) {
    var s = o.ref;
    ((i === null && s !== null) || (i !== null && i.ref !== s)) &&
      ((o.flags |= 512), (o.flags |= 2097152));
  }
  function Lf(i, o, s, d, y) {
    var g = Rt(s) ? zn : Ot.current;
    return (
      (g = ji(o, g)),
      $i(o, y),
      (s = Tf(i, o, s, d, g, y)),
      (d = jf()),
      i !== null && !Dt
        ? ((o.updateQueue = i.updateQueue),
          (o.flags &= -2053),
          (i.lanes &= ~y),
          Vr(i, o, y))
        : (Ke && d && ff(o), (o.flags |= 1), Ct(i, o, s, y), o.child)
    );
  }
  function Hb(i, o, s, d, y) {
    if (Rt(s)) {
      var g = !0;
      Xu(o);
    } else g = !1;
    if (($i(o, y), o.stateNode === null))
      (pl(i, o), Ib(o, s, d), $f(o, s, d, y), (d = !0));
    else if (i === null) {
      var P = o.stateNode,
        C = o.memoizedProps;
      P.props = C;
      var N = P.context,
        U = s.contextType;
      typeof U == "object" && U !== null
        ? (U = Jt(U))
        : ((U = Rt(s) ? zn : Ot.current), (U = ji(o, U)));
      var re = s.getDerivedStateFromProps,
        ie =
          typeof re == "function" ||
          typeof P.getSnapshotBeforeUpdate == "function";
      (ie ||
        (typeof P.UNSAFE_componentWillReceiveProps != "function" &&
          typeof P.componentWillReceiveProps != "function") ||
        ((C !== d || N !== U) && Nb(o, P, d, U)),
        (mn = !1));
      var te = o.memoizedState;
      ((P.state = te),
        il(o, d, P, y),
        (N = o.memoizedState),
        C !== d || te !== N || $t.current || mn
          ? (typeof re == "function" &&
              (Nf(o, s, re, d), (N = o.memoizedState)),
            (C = mn || Mb(o, s, C, d, te, N, U))
              ? (ie ||
                  (typeof P.UNSAFE_componentWillMount != "function" &&
                    typeof P.componentWillMount != "function") ||
                  (typeof P.componentWillMount == "function" &&
                    P.componentWillMount(),
                  typeof P.UNSAFE_componentWillMount == "function" &&
                    P.UNSAFE_componentWillMount()),
                typeof P.componentDidMount == "function" &&
                  (o.flags |= 4194308))
              : (typeof P.componentDidMount == "function" &&
                  (o.flags |= 4194308),
                (o.memoizedProps = d),
                (o.memoizedState = N)),
            (P.props = d),
            (P.state = N),
            (P.context = U),
            (d = C))
          : (typeof P.componentDidMount == "function" && (o.flags |= 4194308),
            (d = !1)));
    } else {
      ((P = o.stateNode),
        ub(i, o),
        (C = o.memoizedProps),
        (U = o.type === o.elementType ? C : yr(o.type, C)),
        (P.props = U),
        (ie = o.pendingProps),
        (te = P.context),
        (N = s.contextType),
        typeof N == "object" && N !== null
          ? (N = Jt(N))
          : ((N = Rt(s) ? zn : Ot.current), (N = ji(o, N))));
      var ce = s.getDerivedStateFromProps;
      ((re =
        typeof ce == "function" ||
        typeof P.getSnapshotBeforeUpdate == "function") ||
        (typeof P.UNSAFE_componentWillReceiveProps != "function" &&
          typeof P.componentWillReceiveProps != "function") ||
        ((C !== ie || te !== N) && Nb(o, P, d, N)),
        (mn = !1),
        (te = o.memoizedState),
        (P.state = te),
        il(o, d, P, y));
      var pe = o.memoizedState;
      C !== ie || te !== pe || $t.current || mn
        ? (typeof ce == "function" && (Nf(o, s, ce, d), (pe = o.memoizedState)),
          (U = mn || Mb(o, s, U, d, te, pe, N) || !1)
            ? (re ||
                (typeof P.UNSAFE_componentWillUpdate != "function" &&
                  typeof P.componentWillUpdate != "function") ||
                (typeof P.componentWillUpdate == "function" &&
                  P.componentWillUpdate(d, pe, N),
                typeof P.UNSAFE_componentWillUpdate == "function" &&
                  P.UNSAFE_componentWillUpdate(d, pe, N)),
              typeof P.componentDidUpdate == "function" && (o.flags |= 4),
              typeof P.getSnapshotBeforeUpdate == "function" &&
                (o.flags |= 1024))
            : (typeof P.componentDidUpdate != "function" ||
                (C === i.memoizedProps && te === i.memoizedState) ||
                (o.flags |= 4),
              typeof P.getSnapshotBeforeUpdate != "function" ||
                (C === i.memoizedProps && te === i.memoizedState) ||
                (o.flags |= 1024),
              (o.memoizedProps = d),
              (o.memoizedState = pe)),
          (P.props = d),
          (P.state = pe),
          (P.context = N),
          (d = U))
        : (typeof P.componentDidUpdate != "function" ||
            (C === i.memoizedProps && te === i.memoizedState) ||
            (o.flags |= 4),
          typeof P.getSnapshotBeforeUpdate != "function" ||
            (C === i.memoizedProps && te === i.memoizedState) ||
            (o.flags |= 1024),
          (d = !1));
    }
    return Bf(i, o, s, d, g, y);
  }
  function Bf(i, o, s, d, y, g) {
    Wb(i, o);
    var P = (o.flags & 128) !== 0;
    if (!d && !P) return (y && Y0(o, s, !1), Vr(i, o, g));
    ((d = o.stateNode), (tC.current = o));
    var C =
      P && typeof s.getDerivedStateFromError != "function" ? null : d.render();
    return (
      (o.flags |= 1),
      i !== null && P
        ? ((o.child = Ii(o, i.child, null, g)), (o.child = Ii(o, null, C, g)))
        : Ct(i, o, C, g),
      (o.memoizedState = d.state),
      y && Y0(o, s, !0),
      o.child
    );
  }
  function Vb(i) {
    var o = i.stateNode;
    (o.pendingContext
      ? K0(i, o.pendingContext, o.pendingContext !== o.context)
      : o.context && K0(i, o.context, !1),
      _f(i, o.containerInfo));
  }
  function Gb(i, o, s, d, y) {
    return (Mi(), vf(y), (o.flags |= 256), Ct(i, o, s, d), o.child);
  }
  var qf = { dehydrated: null, treeContext: null, retryLane: 0 };
  function Ff(i) {
    return { baseLanes: i, cachePool: null, transitions: null };
  }
  function Kb(i, o, s) {
    var d = o.pendingProps,
      y = Ye.current,
      g = !1,
      P = (o.flags & 128) !== 0,
      C;
    if (
      ((C = P) ||
        (C = i !== null && i.memoizedState === null ? !1 : (y & 2) !== 0),
      C
        ? ((g = !0), (o.flags &= -129))
        : (i === null || i.memoizedState !== null) && (y |= 1),
      Ue(Ye, y & 1),
      i === null)
    )
      return (
        hf(o),
        (i = o.memoizedState),
        i !== null && ((i = i.dehydrated), i !== null)
          ? ((o.mode & 1) === 0
              ? (o.lanes = 1)
              : i.data === "$!"
                ? (o.lanes = 8)
                : (o.lanes = 1073741824),
            null)
          : ((P = d.children),
            (i = d.fallback),
            g
              ? ((d = o.mode),
                (g = o.child),
                (P = { mode: "hidden", children: P }),
                (d & 1) === 0 && g !== null
                  ? ((g.childLanes = 0), (g.pendingProps = P))
                  : (g = Pl(P, d, 0, null)),
                (i = Zn(i, d, s, null)),
                (g.return = o),
                (i.return = o),
                (g.sibling = i),
                (o.child = g),
                (o.child.memoizedState = Ff(s)),
                (o.memoizedState = qf),
                i)
              : zf(o, P))
      );
    if (((y = i.memoizedState), y !== null && ((C = y.dehydrated), C !== null)))
      return rC(i, o, P, d, C, y, s);
    if (g) {
      ((g = d.fallback), (P = o.mode), (y = i.child), (C = y.sibling));
      var N = { mode: "hidden", children: d.children };
      return (
        (P & 1) === 0 && o.child !== y
          ? ((d = o.child),
            (d.childLanes = 0),
            (d.pendingProps = N),
            (o.deletions = null))
          : ((d = On(y, N)), (d.subtreeFlags = y.subtreeFlags & 14680064)),
        C !== null ? (g = On(C, g)) : ((g = Zn(g, P, s, null)), (g.flags |= 2)),
        (g.return = o),
        (d.return = o),
        (d.sibling = g),
        (o.child = d),
        (d = g),
        (g = o.child),
        (P = i.child.memoizedState),
        (P =
          P === null
            ? Ff(s)
            : {
                baseLanes: P.baseLanes | s,
                cachePool: null,
                transitions: P.transitions,
              }),
        (g.memoizedState = P),
        (g.childLanes = i.childLanes & ~s),
        (o.memoizedState = qf),
        d
      );
    }
    return (
      (g = i.child),
      (i = g.sibling),
      (d = On(g, { mode: "visible", children: d.children })),
      (o.mode & 1) === 0 && (d.lanes = s),
      (d.return = o),
      (d.sibling = null),
      i !== null &&
        ((s = o.deletions),
        s === null ? ((o.deletions = [i]), (o.flags |= 16)) : s.push(i)),
      (o.child = d),
      (o.memoizedState = null),
      d
    );
  }
  function zf(i, o) {
    return (
      (o = Pl({ mode: "visible", children: o }, i.mode, 0, null)),
      (o.return = i),
      (i.child = o)
    );
  }
  function dl(i, o, s, d) {
    return (
      d !== null && vf(d),
      Ii(o, i.child, null, s),
      (i = zf(o, o.pendingProps.children)),
      (i.flags |= 2),
      (o.memoizedState = null),
      i
    );
  }
  function rC(i, o, s, d, y, g, P) {
    if (s)
      return o.flags & 256
        ? ((o.flags &= -257), (d = Rf(Error(r(422)))), dl(i, o, P, d))
        : o.memoizedState !== null
          ? ((o.child = i.child), (o.flags |= 128), null)
          : ((g = d.fallback),
            (y = o.mode),
            (d = Pl({ mode: "visible", children: d.children }, y, 0, null)),
            (g = Zn(g, y, P, null)),
            (g.flags |= 2),
            (d.return = o),
            (g.return = o),
            (d.sibling = g),
            (o.child = d),
            (o.mode & 1) !== 0 && Ii(o, i.child, null, P),
            (o.child.memoizedState = Ff(P)),
            (o.memoizedState = qf),
            g);
    if ((o.mode & 1) === 0) return dl(i, o, P, null);
    if (y.data === "$!") {
      if (((d = y.nextSibling && y.nextSibling.dataset), d)) var C = d.dgst;
      return (
        (d = C),
        (g = Error(r(419))),
        (d = Rf(g, d, void 0)),
        dl(i, o, P, d)
      );
    }
    if (((C = (P & i.childLanes) !== 0), Dt || C)) {
      if (((d = yt), d !== null)) {
        switch (P & -P) {
          case 4:
            y = 2;
            break;
          case 16:
            y = 8;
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
            y = 32;
            break;
          case 536870912:
            y = 268435456;
            break;
          default:
            y = 0;
        }
        ((y = (y & (d.suspendedLanes | P)) !== 0 ? 0 : y),
          y !== 0 &&
            y !== g.retryLane &&
            ((g.retryLane = y), Wr(i, y), br(d, i, y, -1)));
      }
      return (id(), (d = Rf(Error(r(421)))), dl(i, o, P, d));
    }
    return y.data === "$?"
      ? ((o.flags |= 128),
        (o.child = i.child),
        (o = vC.bind(null, i)),
        (y._reactRetry = o),
        null)
      : ((i = g.treeContext),
        (Ht = pn(y.nextSibling)),
        (Wt = o),
        (Ke = !0),
        (vr = null),
        i !== null &&
          ((Qt[Zt++] = zr),
          (Qt[Zt++] = Ur),
          (Qt[Zt++] = Un),
          (zr = i.id),
          (Ur = i.overflow),
          (Un = o)),
        (o = zf(o, d.children)),
        (o.flags |= 4096),
        o);
  }
  function Xb(i, o, s) {
    i.lanes |= o;
    var d = i.alternate;
    (d !== null && (d.lanes |= o), bf(i.return, o, s));
  }
  function Uf(i, o, s, d, y) {
    var g = i.memoizedState;
    g === null
      ? (i.memoizedState = {
          isBackwards: o,
          rendering: null,
          renderingStartTime: 0,
          last: d,
          tail: s,
          tailMode: y,
        })
      : ((g.isBackwards = o),
        (g.rendering = null),
        (g.renderingStartTime = 0),
        (g.last = d),
        (g.tail = s),
        (g.tailMode = y));
  }
  function Yb(i, o, s) {
    var d = o.pendingProps,
      y = d.revealOrder,
      g = d.tail;
    if ((Ct(i, o, d.children, s), (d = Ye.current), (d & 2) !== 0))
      ((d = (d & 1) | 2), (o.flags |= 128));
    else {
      if (i !== null && (i.flags & 128) !== 0)
        e: for (i = o.child; i !== null; ) {
          if (i.tag === 13) i.memoizedState !== null && Xb(i, s, o);
          else if (i.tag === 19) Xb(i, s, o);
          else if (i.child !== null) {
            ((i.child.return = i), (i = i.child));
            continue;
          }
          if (i === o) break e;
          for (; i.sibling === null; ) {
            if (i.return === null || i.return === o) break e;
            i = i.return;
          }
          ((i.sibling.return = i.return), (i = i.sibling));
        }
      d &= 1;
    }
    if ((Ue(Ye, d), (o.mode & 1) === 0)) o.memoizedState = null;
    else
      switch (y) {
        case "forwards":
          for (s = o.child, y = null; s !== null; )
            ((i = s.alternate),
              i !== null && al(i) === null && (y = s),
              (s = s.sibling));
          ((s = y),
            s === null
              ? ((y = o.child), (o.child = null))
              : ((y = s.sibling), (s.sibling = null)),
            Uf(o, !1, y, s, g));
          break;
        case "backwards":
          for (s = null, y = o.child, o.child = null; y !== null; ) {
            if (((i = y.alternate), i !== null && al(i) === null)) {
              o.child = y;
              break;
            }
            ((i = y.sibling), (y.sibling = s), (s = y), (y = i));
          }
          Uf(o, !0, s, null, g);
          break;
        case "together":
          Uf(o, !1, null, null, void 0);
          break;
        default:
          o.memoizedState = null;
      }
    return o.child;
  }
  function pl(i, o) {
    (o.mode & 1) === 0 &&
      i !== null &&
      ((i.alternate = null), (o.alternate = null), (o.flags |= 2));
  }
  function Vr(i, o, s) {
    if (
      (i !== null && (o.dependencies = i.dependencies),
      (Kn |= o.lanes),
      (s & o.childLanes) === 0)
    )
      return null;
    if (i !== null && o.child !== i.child) throw Error(r(153));
    if (o.child !== null) {
      for (
        i = o.child, s = On(i, i.pendingProps), o.child = s, s.return = o;
        i.sibling !== null;
      )
        ((i = i.sibling),
          (s = s.sibling = On(i, i.pendingProps)),
          (s.return = o));
      s.sibling = null;
    }
    return o.child;
  }
  function nC(i, o, s) {
    switch (o.tag) {
      case 3:
        (Vb(o), Mi());
        break;
      case 5:
        cb(o);
        break;
      case 1:
        Rt(o.type) && Xu(o);
        break;
      case 4:
        _f(o, o.stateNode.containerInfo);
        break;
      case 10:
        var d = o.type._context,
          y = o.memoizedProps.value;
        (Ue(tl, d._currentValue), (d._currentValue = y));
        break;
      case 13:
        if (((d = o.memoizedState), d !== null))
          return d.dehydrated !== null
            ? (Ue(Ye, Ye.current & 1), (o.flags |= 128), null)
            : (s & o.child.childLanes) !== 0
              ? Kb(i, o, s)
              : (Ue(Ye, Ye.current & 1),
                (i = Vr(i, o, s)),
                i !== null ? i.sibling : null);
        Ue(Ye, Ye.current & 1);
        break;
      case 19:
        if (((d = (s & o.childLanes) !== 0), (i.flags & 128) !== 0)) {
          if (d) return Yb(i, o, s);
          o.flags |= 128;
        }
        if (
          ((y = o.memoizedState),
          y !== null &&
            ((y.rendering = null), (y.tail = null), (y.lastEffect = null)),
          Ue(Ye, Ye.current),
          d)
        )
          break;
        return null;
      case 22:
      case 23:
        return ((o.lanes = 0), Ub(i, o, s));
    }
    return Vr(i, o, s);
  }
  var Qb, Wf, Zb, Jb;
  ((Qb = function (i, o) {
    for (var s = o.child; s !== null; ) {
      if (s.tag === 5 || s.tag === 6) i.appendChild(s.stateNode);
      else if (s.tag !== 4 && s.child !== null) {
        ((s.child.return = s), (s = s.child));
        continue;
      }
      if (s === o) break;
      for (; s.sibling === null; ) {
        if (s.return === null || s.return === o) return;
        s = s.return;
      }
      ((s.sibling.return = s.return), (s = s.sibling));
    }
  }),
    (Wf = function () {}),
    (Zb = function (i, o, s, d) {
      var y = i.memoizedProps;
      if (y !== d) {
        ((i = o.stateNode), Vn(kr.current));
        var g = null;
        switch (s) {
          case "input":
            ((y = Te(i, y)), (d = Te(i, d)), (g = []));
            break;
          case "select":
            ((y = X({}, y, { value: void 0 })),
              (d = X({}, d, { value: void 0 })),
              (g = []));
            break;
          case "textarea":
            ((y = dr(i, y)), (d = dr(i, d)), (g = []));
            break;
          default:
            typeof y.onClick != "function" &&
              typeof d.onClick == "function" &&
              (i.onclick = Vu);
        }
        Sc(s, d);
        var P;
        s = null;
        for (U in y)
          if (!d.hasOwnProperty(U) && y.hasOwnProperty(U) && y[U] != null)
            if (U === "style") {
              var C = y[U];
              for (P in C) C.hasOwnProperty(P) && (s || (s = {}), (s[P] = ""));
            } else
              U !== "dangerouslySetInnerHTML" &&
                U !== "children" &&
                U !== "suppressContentEditableWarning" &&
                U !== "suppressHydrationWarning" &&
                U !== "autoFocus" &&
                (a.hasOwnProperty(U)
                  ? g || (g = [])
                  : (g = g || []).push(U, null));
        for (U in d) {
          var N = d[U];
          if (
            ((C = y != null ? y[U] : void 0),
            d.hasOwnProperty(U) && N !== C && (N != null || C != null))
          )
            if (U === "style")
              if (C) {
                for (P in C)
                  !C.hasOwnProperty(P) ||
                    (N && N.hasOwnProperty(P)) ||
                    (s || (s = {}), (s[P] = ""));
                for (P in N)
                  N.hasOwnProperty(P) &&
                    C[P] !== N[P] &&
                    (s || (s = {}), (s[P] = N[P]));
              } else (s || (g || (g = []), g.push(U, s)), (s = N));
            else
              U === "dangerouslySetInnerHTML"
                ? ((N = N ? N.__html : void 0),
                  (C = C ? C.__html : void 0),
                  N != null && C !== N && (g = g || []).push(U, N))
                : U === "children"
                  ? (typeof N != "string" && typeof N != "number") ||
                    (g = g || []).push(U, "" + N)
                  : U !== "suppressContentEditableWarning" &&
                    U !== "suppressHydrationWarning" &&
                    (a.hasOwnProperty(U)
                      ? (N != null && U === "onScroll" && He("scroll", i),
                        g || C === N || (g = []))
                      : (g = g || []).push(U, N));
        }
        s && (g = g || []).push("style", s);
        var U = g;
        (o.updateQueue = U) && (o.flags |= 4);
      }
    }),
    (Jb = function (i, o, s, d) {
      s !== d && (o.flags |= 4);
    }));
  function co(i, o) {
    if (!Ke)
      switch (i.tailMode) {
        case "hidden":
          o = i.tail;
          for (var s = null; o !== null; )
            (o.alternate !== null && (s = o), (o = o.sibling));
          s === null ? (i.tail = null) : (s.sibling = null);
          break;
        case "collapsed":
          s = i.tail;
          for (var d = null; s !== null; )
            (s.alternate !== null && (d = s), (s = s.sibling));
          d === null
            ? o || i.tail === null
              ? (i.tail = null)
              : (i.tail.sibling = null)
            : (d.sibling = null);
      }
  }
  function At(i) {
    var o = i.alternate !== null && i.alternate.child === i.child,
      s = 0,
      d = 0;
    if (o)
      for (var y = i.child; y !== null; )
        ((s |= y.lanes | y.childLanes),
          (d |= y.subtreeFlags & 14680064),
          (d |= y.flags & 14680064),
          (y.return = i),
          (y = y.sibling));
    else
      for (y = i.child; y !== null; )
        ((s |= y.lanes | y.childLanes),
          (d |= y.subtreeFlags),
          (d |= y.flags),
          (y.return = i),
          (y = y.sibling));
    return ((i.subtreeFlags |= d), (i.childLanes = s), o);
  }
  function iC(i, o, s) {
    var d = o.pendingProps;
    switch ((df(o), o.tag)) {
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
        return (At(o), null);
      case 1:
        return (Rt(o.type) && Ku(), At(o), null);
      case 3:
        return (
          (d = o.stateNode),
          Ri(),
          Ve($t),
          Ve(Ot),
          Pf(),
          d.pendingContext &&
            ((d.context = d.pendingContext), (d.pendingContext = null)),
          (i === null || i.child === null) &&
            (Ju(o)
              ? (o.flags |= 4)
              : i === null ||
                (i.memoizedState.isDehydrated && (o.flags & 256) === 0) ||
                ((o.flags |= 1024), vr !== null && (td(vr), (vr = null)))),
          Wf(i, o),
          At(o),
          null
        );
      case 5:
        Sf(o);
        var y = Vn(ao.current);
        if (((s = o.type), i !== null && o.stateNode != null))
          (Zb(i, o, s, d, y),
            i.ref !== o.ref && ((o.flags |= 512), (o.flags |= 2097152)));
        else {
          if (!d) {
            if (o.stateNode === null) throw Error(r(166));
            return (At(o), null);
          }
          if (((i = Vn(kr.current)), Ju(o))) {
            ((d = o.stateNode), (s = o.type));
            var g = o.memoizedProps;
            switch (((d[jr] = o), (d[eo] = g), (i = (o.mode & 1) !== 0), s)) {
              case "dialog":
                (He("cancel", d), He("close", d));
                break;
              case "iframe":
              case "object":
              case "embed":
                He("load", d);
                break;
              case "video":
              case "audio":
                for (y = 0; y < Qa.length; y++) He(Qa[y], d);
                break;
              case "source":
                He("error", d);
                break;
              case "img":
              case "image":
              case "link":
                (He("error", d), He("load", d));
                break;
              case "details":
                He("toggle", d);
                break;
              case "input":
                (Je(d, g), He("invalid", d));
                break;
              case "select":
                ((d._wrapperState = { wasMultiple: !!g.multiple }),
                  He("invalid", d));
                break;
              case "textarea":
                (mi(d, g), He("invalid", d));
            }
            (Sc(s, g), (y = null));
            for (var P in g)
              if (g.hasOwnProperty(P)) {
                var C = g[P];
                P === "children"
                  ? typeof C == "string"
                    ? d.textContent !== C &&
                      (g.suppressHydrationWarning !== !0 &&
                        Hu(d.textContent, C, i),
                      (y = ["children", C]))
                    : typeof C == "number" &&
                      d.textContent !== "" + C &&
                      (g.suppressHydrationWarning !== !0 &&
                        Hu(d.textContent, C, i),
                      (y = ["children", "" + C]))
                  : a.hasOwnProperty(P) &&
                    C != null &&
                    P === "onScroll" &&
                    He("scroll", d);
              }
            switch (s) {
              case "input":
                (Pe(d), fr(d, g, !0));
                break;
              case "textarea":
                (Pe(d), Ca(d));
                break;
              case "select":
              case "option":
                break;
              default:
                typeof g.onClick == "function" && (d.onclick = Vu);
            }
            ((d = y), (o.updateQueue = d), d !== null && (o.flags |= 4));
          } else {
            ((P = y.nodeType === 9 ? y : y.ownerDocument),
              i === "http://www.w3.org/1999/xhtml" && (i = Bg(s)),
              i === "http://www.w3.org/1999/xhtml"
                ? s === "script"
                  ? ((i = P.createElement("div")),
                    (i.innerHTML = "<script><\/script>"),
                    (i = i.removeChild(i.firstChild)))
                  : typeof d.is == "string"
                    ? (i = P.createElement(s, { is: d.is }))
                    : ((i = P.createElement(s)),
                      s === "select" &&
                        ((P = i),
                        d.multiple
                          ? (P.multiple = !0)
                          : d.size && (P.size = d.size)))
                : (i = P.createElementNS(i, s)),
              (i[jr] = o),
              (i[eo] = d),
              Qb(i, o, !1, !1),
              (o.stateNode = i));
            e: {
              switch (((P = Oc(s, d)), s)) {
                case "dialog":
                  (He("cancel", i), He("close", i), (y = d));
                  break;
                case "iframe":
                case "object":
                case "embed":
                  (He("load", i), (y = d));
                  break;
                case "video":
                case "audio":
                  for (y = 0; y < Qa.length; y++) He(Qa[y], i);
                  y = d;
                  break;
                case "source":
                  (He("error", i), (y = d));
                  break;
                case "img":
                case "image":
                case "link":
                  (He("error", i), He("load", i), (y = d));
                  break;
                case "details":
                  (He("toggle", i), (y = d));
                  break;
                case "input":
                  (Je(i, d), (y = Te(i, d)), He("invalid", i));
                  break;
                case "option":
                  y = d;
                  break;
                case "select":
                  ((i._wrapperState = { wasMultiple: !!d.multiple }),
                    (y = X({}, d, { value: void 0 })),
                    He("invalid", i));
                  break;
                case "textarea":
                  (mi(i, d), (y = dr(i, d)), He("invalid", i));
                  break;
                default:
                  y = d;
              }
              (Sc(s, y), (C = y));
              for (g in C)
                if (C.hasOwnProperty(g)) {
                  var N = C[g];
                  g === "style"
                    ? zg(i, N)
                    : g === "dangerouslySetInnerHTML"
                      ? ((N = N ? N.__html : void 0), N != null && qg(i, N))
                      : g === "children"
                        ? typeof N == "string"
                          ? (s !== "textarea" || N !== "") && Ma(i, N)
                          : typeof N == "number" && Ma(i, "" + N)
                        : g !== "suppressContentEditableWarning" &&
                          g !== "suppressHydrationWarning" &&
                          g !== "autoFocus" &&
                          (a.hasOwnProperty(g)
                            ? N != null && g === "onScroll" && He("scroll", i)
                            : N != null && T(i, g, N, P));
                }
              switch (s) {
                case "input":
                  (Pe(i), fr(i, d, !1));
                  break;
                case "textarea":
                  (Pe(i), Ca(i));
                  break;
                case "option":
                  d.value != null && i.setAttribute("value", "" + Oe(d.value));
                  break;
                case "select":
                  ((i.multiple = !!d.multiple),
                    (g = d.value),
                    g != null
                      ? Nt(i, !!d.multiple, g, !1)
                      : d.defaultValue != null &&
                        Nt(i, !!d.multiple, d.defaultValue, !0));
                  break;
                default:
                  typeof y.onClick == "function" && (i.onclick = Vu);
              }
              switch (s) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  d = !!d.autoFocus;
                  break e;
                case "img":
                  d = !0;
                  break e;
                default:
                  d = !1;
              }
            }
            d && (o.flags |= 4);
          }
          o.ref !== null && ((o.flags |= 512), (o.flags |= 2097152));
        }
        return (At(o), null);
      case 6:
        if (i && o.stateNode != null) Jb(i, o, i.memoizedProps, d);
        else {
          if (typeof d != "string" && o.stateNode === null) throw Error(r(166));
          if (((s = Vn(ao.current)), Vn(kr.current), Ju(o))) {
            if (
              ((d = o.stateNode),
              (s = o.memoizedProps),
              (d[jr] = o),
              (g = d.nodeValue !== s) && ((i = Wt), i !== null))
            )
              switch (i.tag) {
                case 3:
                  Hu(d.nodeValue, s, (i.mode & 1) !== 0);
                  break;
                case 5:
                  i.memoizedProps.suppressHydrationWarning !== !0 &&
                    Hu(d.nodeValue, s, (i.mode & 1) !== 0);
              }
            g && (o.flags |= 4);
          } else
            ((d = (s.nodeType === 9 ? s : s.ownerDocument).createTextNode(d)),
              (d[jr] = o),
              (o.stateNode = d));
        }
        return (At(o), null);
      case 13:
        if (
          (Ve(Ye),
          (d = o.memoizedState),
          i === null ||
            (i.memoizedState !== null && i.memoizedState.dehydrated !== null))
        ) {
          if (Ke && Ht !== null && (o.mode & 1) !== 0 && (o.flags & 128) === 0)
            (rb(), Mi(), (o.flags |= 98560), (g = !1));
          else if (((g = Ju(o)), d !== null && d.dehydrated !== null)) {
            if (i === null) {
              if (!g) throw Error(r(318));
              if (
                ((g = o.memoizedState),
                (g = g !== null ? g.dehydrated : null),
                !g)
              )
                throw Error(r(317));
              g[jr] = o;
            } else
              (Mi(),
                (o.flags & 128) === 0 && (o.memoizedState = null),
                (o.flags |= 4));
            (At(o), (g = !1));
          } else (vr !== null && (td(vr), (vr = null)), (g = !0));
          if (!g) return o.flags & 65536 ? o : null;
        }
        return (o.flags & 128) !== 0
          ? ((o.lanes = s), o)
          : ((d = d !== null),
            d !== (i !== null && i.memoizedState !== null) &&
              d &&
              ((o.child.flags |= 8192),
              (o.mode & 1) !== 0 &&
                (i === null || (Ye.current & 1) !== 0
                  ? st === 0 && (st = 3)
                  : id())),
            o.updateQueue !== null && (o.flags |= 4),
            At(o),
            null);
      case 4:
        return (
          Ri(),
          Wf(i, o),
          i === null && Za(o.stateNode.containerInfo),
          At(o),
          null
        );
      case 10:
        return (gf(o.type._context), At(o), null);
      case 17:
        return (Rt(o.type) && Ku(), At(o), null);
      case 19:
        if ((Ve(Ye), (g = o.memoizedState), g === null)) return (At(o), null);
        if (((d = (o.flags & 128) !== 0), (P = g.rendering), P === null))
          if (d) co(g, !1);
          else {
            if (st !== 0 || (i !== null && (i.flags & 128) !== 0))
              for (i = o.child; i !== null; ) {
                if (((P = al(i)), P !== null)) {
                  for (
                    o.flags |= 128,
                      co(g, !1),
                      d = P.updateQueue,
                      d !== null && ((o.updateQueue = d), (o.flags |= 4)),
                      o.subtreeFlags = 0,
                      d = s,
                      s = o.child;
                    s !== null;
                  )
                    ((g = s),
                      (i = d),
                      (g.flags &= 14680066),
                      (P = g.alternate),
                      P === null
                        ? ((g.childLanes = 0),
                          (g.lanes = i),
                          (g.child = null),
                          (g.subtreeFlags = 0),
                          (g.memoizedProps = null),
                          (g.memoizedState = null),
                          (g.updateQueue = null),
                          (g.dependencies = null),
                          (g.stateNode = null))
                        : ((g.childLanes = P.childLanes),
                          (g.lanes = P.lanes),
                          (g.child = P.child),
                          (g.subtreeFlags = 0),
                          (g.deletions = null),
                          (g.memoizedProps = P.memoizedProps),
                          (g.memoizedState = P.memoizedState),
                          (g.updateQueue = P.updateQueue),
                          (g.type = P.type),
                          (i = P.dependencies),
                          (g.dependencies =
                            i === null
                              ? null
                              : {
                                  lanes: i.lanes,
                                  firstContext: i.firstContext,
                                })),
                      (s = s.sibling));
                  return (Ue(Ye, (Ye.current & 1) | 2), o.child);
                }
                i = i.sibling;
              }
            g.tail !== null &&
              nt() > qi &&
              ((o.flags |= 128), (d = !0), co(g, !1), (o.lanes = 4194304));
          }
        else {
          if (!d)
            if (((i = al(P)), i !== null)) {
              if (
                ((o.flags |= 128),
                (d = !0),
                (s = i.updateQueue),
                s !== null && ((o.updateQueue = s), (o.flags |= 4)),
                co(g, !0),
                g.tail === null &&
                  g.tailMode === "hidden" &&
                  !P.alternate &&
                  !Ke)
              )
                return (At(o), null);
            } else
              2 * nt() - g.renderingStartTime > qi &&
                s !== 1073741824 &&
                ((o.flags |= 128), (d = !0), co(g, !1), (o.lanes = 4194304));
          g.isBackwards
            ? ((P.sibling = o.child), (o.child = P))
            : ((s = g.last),
              s !== null ? (s.sibling = P) : (o.child = P),
              (g.last = P));
        }
        return g.tail !== null
          ? ((o = g.tail),
            (g.rendering = o),
            (g.tail = o.sibling),
            (g.renderingStartTime = nt()),
            (o.sibling = null),
            (s = Ye.current),
            Ue(Ye, d ? (s & 1) | 2 : s & 1),
            o)
          : (At(o), null);
      case 22:
      case 23:
        return (
          nd(),
          (d = o.memoizedState !== null),
          i !== null && (i.memoizedState !== null) !== d && (o.flags |= 8192),
          d && (o.mode & 1) !== 0
            ? (Vt & 1073741824) !== 0 &&
              (At(o), o.subtreeFlags & 6 && (o.flags |= 8192))
            : At(o),
          null
        );
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(r(156, o.tag));
  }
  function aC(i, o) {
    switch ((df(o), o.tag)) {
      case 1:
        return (
          Rt(o.type) && Ku(),
          (i = o.flags),
          i & 65536 ? ((o.flags = (i & -65537) | 128), o) : null
        );
      case 3:
        return (
          Ri(),
          Ve($t),
          Ve(Ot),
          Pf(),
          (i = o.flags),
          (i & 65536) !== 0 && (i & 128) === 0
            ? ((o.flags = (i & -65537) | 128), o)
            : null
        );
      case 5:
        return (Sf(o), null);
      case 13:
        if (
          (Ve(Ye), (i = o.memoizedState), i !== null && i.dehydrated !== null)
        ) {
          if (o.alternate === null) throw Error(r(340));
          Mi();
        }
        return (
          (i = o.flags),
          i & 65536 ? ((o.flags = (i & -65537) | 128), o) : null
        );
      case 19:
        return (Ve(Ye), null);
      case 4:
        return (Ri(), null);
      case 10:
        return (gf(o.type._context), null);
      case 22:
      case 23:
        return (nd(), null);
      case 24:
        return null;
      default:
        return null;
    }
  }
  var hl = !1,
    Et = !1,
    oC = typeof WeakSet == "function" ? WeakSet : Set,
    fe = null;
  function Li(i, o) {
    var s = i.ref;
    if (s !== null)
      if (typeof s == "function")
        try {
          s(null);
        } catch (d) {
          tt(i, o, d);
        }
      else s.current = null;
  }
  function Hf(i, o, s) {
    try {
      s();
    } catch (d) {
      tt(i, o, d);
    }
  }
  var e1 = !1;
  function uC(i, o) {
    if (((rf = Nu), (i = M0()), Kc(i))) {
      if ("selectionStart" in i)
        var s = { start: i.selectionStart, end: i.selectionEnd };
      else
        e: {
          s = ((s = i.ownerDocument) && s.defaultView) || window;
          var d = s.getSelection && s.getSelection();
          if (d && d.rangeCount !== 0) {
            s = d.anchorNode;
            var y = d.anchorOffset,
              g = d.focusNode;
            d = d.focusOffset;
            try {
              (s.nodeType, g.nodeType);
            } catch {
              s = null;
              break e;
            }
            var P = 0,
              C = -1,
              N = -1,
              U = 0,
              re = 0,
              ie = i,
              te = null;
            t: for (;;) {
              for (
                var ce;
                ie !== s || (y !== 0 && ie.nodeType !== 3) || (C = P + y),
                  ie !== g || (d !== 0 && ie.nodeType !== 3) || (N = P + d),
                  ie.nodeType === 3 && (P += ie.nodeValue.length),
                  (ce = ie.firstChild) !== null;
              )
                ((te = ie), (ie = ce));
              for (;;) {
                if (ie === i) break t;
                if (
                  (te === s && ++U === y && (C = P),
                  te === g && ++re === d && (N = P),
                  (ce = ie.nextSibling) !== null)
                )
                  break;
                ((ie = te), (te = ie.parentNode));
              }
              ie = ce;
            }
            s = C === -1 || N === -1 ? null : { start: C, end: N };
          } else s = null;
        }
      s = s || { start: 0, end: 0 };
    } else s = null;
    for (
      nf = { focusedElem: i, selectionRange: s }, Nu = !1, fe = o;
      fe !== null;
    )
      if (
        ((o = fe), (i = o.child), (o.subtreeFlags & 1028) !== 0 && i !== null)
      )
        ((i.return = o), (fe = i));
      else
        for (; fe !== null; ) {
          o = fe;
          try {
            var pe = o.alternate;
            if ((o.flags & 1024) !== 0)
              switch (o.tag) {
                case 0:
                case 11:
                case 15:
                  break;
                case 1:
                  if (pe !== null) {
                    var ve = pe.memoizedProps,
                      it = pe.memoizedState,
                      F = o.stateNode,
                      R = F.getSnapshotBeforeUpdate(
                        o.elementType === o.type ? ve : yr(o.type, ve),
                        it,
                      );
                    F.__reactInternalSnapshotBeforeUpdate = R;
                  }
                  break;
                case 3:
                  var z = o.stateNode.containerInfo;
                  z.nodeType === 1
                    ? (z.textContent = "")
                    : z.nodeType === 9 &&
                      z.documentElement &&
                      z.removeChild(z.documentElement);
                  break;
                case 5:
                case 6:
                case 4:
                case 17:
                  break;
                default:
                  throw Error(r(163));
              }
          } catch (ue) {
            tt(o, o.return, ue);
          }
          if (((i = o.sibling), i !== null)) {
            ((i.return = o.return), (fe = i));
            break;
          }
          fe = o.return;
        }
    return ((pe = e1), (e1 = !1), pe);
  }
  function fo(i, o, s) {
    var d = o.updateQueue;
    if (((d = d !== null ? d.lastEffect : null), d !== null)) {
      var y = (d = d.next);
      do {
        if ((y.tag & i) === i) {
          var g = y.destroy;
          ((y.destroy = void 0), g !== void 0 && Hf(o, s, g));
        }
        y = y.next;
      } while (y !== d);
    }
  }
  function vl(i, o) {
    if (
      ((o = o.updateQueue), (o = o !== null ? o.lastEffect : null), o !== null)
    ) {
      var s = (o = o.next);
      do {
        if ((s.tag & i) === i) {
          var d = s.create;
          s.destroy = d();
        }
        s = s.next;
      } while (s !== o);
    }
  }
  function Vf(i) {
    var o = i.ref;
    if (o !== null) {
      var s = i.stateNode;
      switch (i.tag) {
        case 5:
          i = s;
          break;
        default:
          i = s;
      }
      typeof o == "function" ? o(i) : (o.current = i);
    }
  }
  function t1(i) {
    var o = i.alternate;
    (o !== null && ((i.alternate = null), t1(o)),
      (i.child = null),
      (i.deletions = null),
      (i.sibling = null),
      i.tag === 5 &&
        ((o = i.stateNode),
        o !== null &&
          (delete o[jr],
          delete o[eo],
          delete o[lf],
          delete o[Uk],
          delete o[Wk])),
      (i.stateNode = null),
      (i.return = null),
      (i.dependencies = null),
      (i.memoizedProps = null),
      (i.memoizedState = null),
      (i.pendingProps = null),
      (i.stateNode = null),
      (i.updateQueue = null));
  }
  function r1(i) {
    return i.tag === 5 || i.tag === 3 || i.tag === 4;
  }
  function n1(i) {
    e: for (;;) {
      for (; i.sibling === null; ) {
        if (i.return === null || r1(i.return)) return null;
        i = i.return;
      }
      for (
        i.sibling.return = i.return, i = i.sibling;
        i.tag !== 5 && i.tag !== 6 && i.tag !== 18;
      ) {
        if (i.flags & 2 || i.child === null || i.tag === 4) continue e;
        ((i.child.return = i), (i = i.child));
      }
      if (!(i.flags & 2)) return i.stateNode;
    }
  }
  function Gf(i, o, s) {
    var d = i.tag;
    if (d === 5 || d === 6)
      ((i = i.stateNode),
        o
          ? s.nodeType === 8
            ? s.parentNode.insertBefore(i, o)
            : s.insertBefore(i, o)
          : (s.nodeType === 8
              ? ((o = s.parentNode), o.insertBefore(i, s))
              : ((o = s), o.appendChild(i)),
            (s = s._reactRootContainer),
            s != null || o.onclick !== null || (o.onclick = Vu)));
    else if (d !== 4 && ((i = i.child), i !== null))
      for (Gf(i, o, s), i = i.sibling; i !== null; )
        (Gf(i, o, s), (i = i.sibling));
  }
  function Kf(i, o, s) {
    var d = i.tag;
    if (d === 5 || d === 6)
      ((i = i.stateNode), o ? s.insertBefore(i, o) : s.appendChild(i));
    else if (d !== 4 && ((i = i.child), i !== null))
      for (Kf(i, o, s), i = i.sibling; i !== null; )
        (Kf(i, o, s), (i = i.sibling));
  }
  var xt = null,
    mr = !1;
  function bn(i, o, s) {
    for (s = s.child; s !== null; ) (i1(i, o, s), (s = s.sibling));
  }
  function i1(i, o, s) {
    if (Tr && typeof Tr.onCommitFiberUnmount == "function")
      try {
        Tr.onCommitFiberUnmount(Tu, s);
      } catch {}
    switch (s.tag) {
      case 5:
        Et || Li(s, o);
      case 6:
        var d = xt,
          y = mr;
        ((xt = null),
          bn(i, o, s),
          (xt = d),
          (mr = y),
          xt !== null &&
            (mr
              ? ((i = xt),
                (s = s.stateNode),
                i.nodeType === 8
                  ? i.parentNode.removeChild(s)
                  : i.removeChild(s))
              : xt.removeChild(s.stateNode)));
        break;
      case 18:
        xt !== null &&
          (mr
            ? ((i = xt),
              (s = s.stateNode),
              i.nodeType === 8
                ? uf(i.parentNode, s)
                : i.nodeType === 1 && uf(i, s),
              Ua(i))
            : uf(xt, s.stateNode));
        break;
      case 4:
        ((d = xt),
          (y = mr),
          (xt = s.stateNode.containerInfo),
          (mr = !0),
          bn(i, o, s),
          (xt = d),
          (mr = y));
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (
          !Et &&
          ((d = s.updateQueue), d !== null && ((d = d.lastEffect), d !== null))
        ) {
          y = d = d.next;
          do {
            var g = y,
              P = g.destroy;
            ((g = g.tag),
              P !== void 0 && ((g & 2) !== 0 || (g & 4) !== 0) && Hf(s, o, P),
              (y = y.next));
          } while (y !== d);
        }
        bn(i, o, s);
        break;
      case 1:
        if (
          !Et &&
          (Li(s, o),
          (d = s.stateNode),
          typeof d.componentWillUnmount == "function")
        )
          try {
            ((d.props = s.memoizedProps),
              (d.state = s.memoizedState),
              d.componentWillUnmount());
          } catch (C) {
            tt(s, o, C);
          }
        bn(i, o, s);
        break;
      case 21:
        bn(i, o, s);
        break;
      case 22:
        s.mode & 1
          ? ((Et = (d = Et) || s.memoizedState !== null), bn(i, o, s), (Et = d))
          : bn(i, o, s);
        break;
      default:
        bn(i, o, s);
    }
  }
  function a1(i) {
    var o = i.updateQueue;
    if (o !== null) {
      i.updateQueue = null;
      var s = i.stateNode;
      (s === null && (s = i.stateNode = new oC()),
        o.forEach(function (d) {
          var y = yC.bind(null, i, d);
          s.has(d) || (s.add(d), d.then(y, y));
        }));
    }
  }
  function gr(i, o) {
    var s = o.deletions;
    if (s !== null)
      for (var d = 0; d < s.length; d++) {
        var y = s[d];
        try {
          var g = i,
            P = o,
            C = P;
          e: for (; C !== null; ) {
            switch (C.tag) {
              case 5:
                ((xt = C.stateNode), (mr = !1));
                break e;
              case 3:
                ((xt = C.stateNode.containerInfo), (mr = !0));
                break e;
              case 4:
                ((xt = C.stateNode.containerInfo), (mr = !0));
                break e;
            }
            C = C.return;
          }
          if (xt === null) throw Error(r(160));
          (i1(g, P, y), (xt = null), (mr = !1));
          var N = y.alternate;
          (N !== null && (N.return = null), (y.return = null));
        } catch (U) {
          tt(y, o, U);
        }
      }
    if (o.subtreeFlags & 12854)
      for (o = o.child; o !== null; ) (o1(o, i), (o = o.sibling));
  }
  function o1(i, o) {
    var s = i.alternate,
      d = i.flags;
    switch (i.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if ((gr(o, i), Mr(i), d & 4)) {
          try {
            (fo(3, i, i.return), vl(3, i));
          } catch (ve) {
            tt(i, i.return, ve);
          }
          try {
            fo(5, i, i.return);
          } catch (ve) {
            tt(i, i.return, ve);
          }
        }
        break;
      case 1:
        (gr(o, i), Mr(i), d & 512 && s !== null && Li(s, s.return));
        break;
      case 5:
        if (
          (gr(o, i),
          Mr(i),
          d & 512 && s !== null && Li(s, s.return),
          i.flags & 32)
        ) {
          var y = i.stateNode;
          try {
            Ma(y, "");
          } catch (ve) {
            tt(i, i.return, ve);
          }
        }
        if (d & 4 && ((y = i.stateNode), y != null)) {
          var g = i.memoizedProps,
            P = s !== null ? s.memoizedProps : g,
            C = i.type,
            N = i.updateQueue;
          if (((i.updateQueue = null), N !== null))
            try {
              (C === "input" &&
                g.type === "radio" &&
                g.name != null &&
                et(y, g),
                Oc(C, P));
              var U = Oc(C, g);
              for (P = 0; P < N.length; P += 2) {
                var re = N[P],
                  ie = N[P + 1];
                re === "style"
                  ? zg(y, ie)
                  : re === "dangerouslySetInnerHTML"
                    ? qg(y, ie)
                    : re === "children"
                      ? Ma(y, ie)
                      : T(y, re, ie, U);
              }
              switch (C) {
                case "input":
                  ht(y, g);
                  break;
                case "textarea":
                  ka(y, g);
                  break;
                case "select":
                  var te = y._wrapperState.wasMultiple;
                  y._wrapperState.wasMultiple = !!g.multiple;
                  var ce = g.value;
                  ce != null
                    ? Nt(y, !!g.multiple, ce, !1)
                    : te !== !!g.multiple &&
                      (g.defaultValue != null
                        ? Nt(y, !!g.multiple, g.defaultValue, !0)
                        : Nt(y, !!g.multiple, g.multiple ? [] : "", !1));
              }
              y[eo] = g;
            } catch (ve) {
              tt(i, i.return, ve);
            }
        }
        break;
      case 6:
        if ((gr(o, i), Mr(i), d & 4)) {
          if (i.stateNode === null) throw Error(r(162));
          ((y = i.stateNode), (g = i.memoizedProps));
          try {
            y.nodeValue = g;
          } catch (ve) {
            tt(i, i.return, ve);
          }
        }
        break;
      case 3:
        if (
          (gr(o, i), Mr(i), d & 4 && s !== null && s.memoizedState.isDehydrated)
        )
          try {
            Ua(o.containerInfo);
          } catch (ve) {
            tt(i, i.return, ve);
          }
        break;
      case 4:
        (gr(o, i), Mr(i));
        break;
      case 13:
        (gr(o, i),
          Mr(i),
          (y = i.child),
          y.flags & 8192 &&
            ((g = y.memoizedState !== null),
            (y.stateNode.isHidden = g),
            !g ||
              (y.alternate !== null && y.alternate.memoizedState !== null) ||
              (Qf = nt())),
          d & 4 && a1(i));
        break;
      case 22:
        if (
          ((re = s !== null && s.memoizedState !== null),
          i.mode & 1 ? ((Et = (U = Et) || re), gr(o, i), (Et = U)) : gr(o, i),
          Mr(i),
          d & 8192)
        ) {
          if (
            ((U = i.memoizedState !== null),
            (i.stateNode.isHidden = U) && !re && (i.mode & 1) !== 0)
          )
            for (fe = i, re = i.child; re !== null; ) {
              for (ie = fe = re; fe !== null; ) {
                switch (((te = fe), (ce = te.child), te.tag)) {
                  case 0:
                  case 11:
                  case 14:
                  case 15:
                    fo(4, te, te.return);
                    break;
                  case 1:
                    Li(te, te.return);
                    var pe = te.stateNode;
                    if (typeof pe.componentWillUnmount == "function") {
                      ((d = te), (s = te.return));
                      try {
                        ((o = d),
                          (pe.props = o.memoizedProps),
                          (pe.state = o.memoizedState),
                          pe.componentWillUnmount());
                      } catch (ve) {
                        tt(d, s, ve);
                      }
                    }
                    break;
                  case 5:
                    Li(te, te.return);
                    break;
                  case 22:
                    if (te.memoizedState !== null) {
                      s1(ie);
                      continue;
                    }
                }
                ce !== null ? ((ce.return = te), (fe = ce)) : s1(ie);
              }
              re = re.sibling;
            }
          e: for (re = null, ie = i; ; ) {
            if (ie.tag === 5) {
              if (re === null) {
                re = ie;
                try {
                  ((y = ie.stateNode),
                    U
                      ? ((g = y.style),
                        typeof g.setProperty == "function"
                          ? g.setProperty("display", "none", "important")
                          : (g.display = "none"))
                      : ((C = ie.stateNode),
                        (N = ie.memoizedProps.style),
                        (P =
                          N != null && N.hasOwnProperty("display")
                            ? N.display
                            : null),
                        (C.style.display = Fg("display", P))));
                } catch (ve) {
                  tt(i, i.return, ve);
                }
              }
            } else if (ie.tag === 6) {
              if (re === null)
                try {
                  ie.stateNode.nodeValue = U ? "" : ie.memoizedProps;
                } catch (ve) {
                  tt(i, i.return, ve);
                }
            } else if (
              ((ie.tag !== 22 && ie.tag !== 23) ||
                ie.memoizedState === null ||
                ie === i) &&
              ie.child !== null
            ) {
              ((ie.child.return = ie), (ie = ie.child));
              continue;
            }
            if (ie === i) break e;
            for (; ie.sibling === null; ) {
              if (ie.return === null || ie.return === i) break e;
              (re === ie && (re = null), (ie = ie.return));
            }
            (re === ie && (re = null),
              (ie.sibling.return = ie.return),
              (ie = ie.sibling));
          }
        }
        break;
      case 19:
        (gr(o, i), Mr(i), d & 4 && a1(i));
        break;
      case 21:
        break;
      default:
        (gr(o, i), Mr(i));
    }
  }
  function Mr(i) {
    var o = i.flags;
    if (o & 2) {
      try {
        e: {
          for (var s = i.return; s !== null; ) {
            if (r1(s)) {
              var d = s;
              break e;
            }
            s = s.return;
          }
          throw Error(r(160));
        }
        switch (d.tag) {
          case 5:
            var y = d.stateNode;
            d.flags & 32 && (Ma(y, ""), (d.flags &= -33));
            var g = n1(i);
            Kf(i, g, y);
            break;
          case 3:
          case 4:
            var P = d.stateNode.containerInfo,
              C = n1(i);
            Gf(i, C, P);
            break;
          default:
            throw Error(r(161));
        }
      } catch (N) {
        tt(i, i.return, N);
      }
      i.flags &= -3;
    }
    o & 4096 && (i.flags &= -4097);
  }
  function lC(i, o, s) {
    ((fe = i), u1(i));
  }
  function u1(i, o, s) {
    for (var d = (i.mode & 1) !== 0; fe !== null; ) {
      var y = fe,
        g = y.child;
      if (y.tag === 22 && d) {
        var P = y.memoizedState !== null || hl;
        if (!P) {
          var C = y.alternate,
            N = (C !== null && C.memoizedState !== null) || Et;
          C = hl;
          var U = Et;
          if (((hl = P), (Et = N) && !U))
            for (fe = y; fe !== null; )
              ((P = fe),
                (N = P.child),
                P.tag === 22 && P.memoizedState !== null
                  ? c1(y)
                  : N !== null
                    ? ((N.return = P), (fe = N))
                    : c1(y));
          for (; g !== null; ) ((fe = g), u1(g), (g = g.sibling));
          ((fe = y), (hl = C), (Et = U));
        }
        l1(i);
      } else
        (y.subtreeFlags & 8772) !== 0 && g !== null
          ? ((g.return = y), (fe = g))
          : l1(i);
    }
  }
  function l1(i) {
    for (; fe !== null; ) {
      var o = fe;
      if ((o.flags & 8772) !== 0) {
        var s = o.alternate;
        try {
          if ((o.flags & 8772) !== 0)
            switch (o.tag) {
              case 0:
              case 11:
              case 15:
                Et || vl(5, o);
                break;
              case 1:
                var d = o.stateNode;
                if (o.flags & 4 && !Et)
                  if (s === null) d.componentDidMount();
                  else {
                    var y =
                      o.elementType === o.type
                        ? s.memoizedProps
                        : yr(o.type, s.memoizedProps);
                    d.componentDidUpdate(
                      y,
                      s.memoizedState,
                      d.__reactInternalSnapshotBeforeUpdate,
                    );
                  }
                var g = o.updateQueue;
                g !== null && sb(o, g, d);
                break;
              case 3:
                var P = o.updateQueue;
                if (P !== null) {
                  if (((s = null), o.child !== null))
                    switch (o.child.tag) {
                      case 5:
                        s = o.child.stateNode;
                        break;
                      case 1:
                        s = o.child.stateNode;
                    }
                  sb(o, P, s);
                }
                break;
              case 5:
                var C = o.stateNode;
                if (s === null && o.flags & 4) {
                  s = C;
                  var N = o.memoizedProps;
                  switch (o.type) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                      N.autoFocus && s.focus();
                      break;
                    case "img":
                      N.src && (s.src = N.src);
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
                if (o.memoizedState === null) {
                  var U = o.alternate;
                  if (U !== null) {
                    var re = U.memoizedState;
                    if (re !== null) {
                      var ie = re.dehydrated;
                      ie !== null && Ua(ie);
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
                throw Error(r(163));
            }
          Et || (o.flags & 512 && Vf(o));
        } catch (te) {
          tt(o, o.return, te);
        }
      }
      if (o === i) {
        fe = null;
        break;
      }
      if (((s = o.sibling), s !== null)) {
        ((s.return = o.return), (fe = s));
        break;
      }
      fe = o.return;
    }
  }
  function s1(i) {
    for (; fe !== null; ) {
      var o = fe;
      if (o === i) {
        fe = null;
        break;
      }
      var s = o.sibling;
      if (s !== null) {
        ((s.return = o.return), (fe = s));
        break;
      }
      fe = o.return;
    }
  }
  function c1(i) {
    for (; fe !== null; ) {
      var o = fe;
      try {
        switch (o.tag) {
          case 0:
          case 11:
          case 15:
            var s = o.return;
            try {
              vl(4, o);
            } catch (N) {
              tt(o, s, N);
            }
            break;
          case 1:
            var d = o.stateNode;
            if (typeof d.componentDidMount == "function") {
              var y = o.return;
              try {
                d.componentDidMount();
              } catch (N) {
                tt(o, y, N);
              }
            }
            var g = o.return;
            try {
              Vf(o);
            } catch (N) {
              tt(o, g, N);
            }
            break;
          case 5:
            var P = o.return;
            try {
              Vf(o);
            } catch (N) {
              tt(o, P, N);
            }
        }
      } catch (N) {
        tt(o, o.return, N);
      }
      if (o === i) {
        fe = null;
        break;
      }
      var C = o.sibling;
      if (C !== null) {
        ((C.return = o.return), (fe = C));
        break;
      }
      fe = o.return;
    }
  }
  var sC = Math.ceil,
    yl = j.ReactCurrentDispatcher,
    Xf = j.ReactCurrentOwner,
    tr = j.ReactCurrentBatchConfig,
    Me = 0,
    yt = null,
    at = null,
    wt = 0,
    Vt = 0,
    Bi = hn(0),
    st = 0,
    po = null,
    Kn = 0,
    ml = 0,
    Yf = 0,
    ho = null,
    Lt = null,
    Qf = 0,
    qi = 1 / 0,
    Gr = null,
    gl = !1,
    Zf = null,
    xn = null,
    bl = !1,
    wn = null,
    xl = 0,
    vo = 0,
    Jf = null,
    wl = -1,
    _l = 0;
  function Mt() {
    return (Me & 6) !== 0 ? nt() : wl !== -1 ? wl : (wl = nt());
  }
  function _n(i) {
    return (i.mode & 1) === 0
      ? 1
      : (Me & 2) !== 0 && wt !== 0
        ? wt & -wt
        : Vk.transition !== null
          ? (_l === 0 && (_l = n0()), _l)
          : ((i = Le),
            i !== 0 ||
              ((i = window.event), (i = i === void 0 ? 16 : d0(i.type))),
            i);
  }
  function br(i, o, s, d) {
    if (50 < vo) throw ((vo = 0), (Jf = null), Error(r(185)));
    (La(i, s, d),
      ((Me & 2) === 0 || i !== yt) &&
        (i === yt && ((Me & 2) === 0 && (ml |= s), st === 4 && Sn(i, wt)),
        Bt(i, d),
        s === 1 &&
          Me === 0 &&
          (o.mode & 1) === 0 &&
          ((qi = nt() + 500), Yu && yn())));
  }
  function Bt(i, o) {
    var s = i.callbackNode;
    Vj(i, o);
    var d = Cu(i, i === yt ? wt : 0);
    if (d === 0)
      (s !== null && e0(s), (i.callbackNode = null), (i.callbackPriority = 0));
    else if (((o = d & -d), i.callbackPriority !== o)) {
      if ((s != null && e0(s), o === 1))
        (i.tag === 0 ? Hk(d1.bind(null, i)) : Q0(d1.bind(null, i)),
          Fk(function () {
            (Me & 6) === 0 && yn();
          }),
          (s = null));
      else {
        switch (i0(d)) {
          case 1:
            s = Cc;
            break;
          case 4:
            s = t0;
            break;
          case 16:
            s = Eu;
            break;
          case 536870912:
            s = r0;
            break;
          default:
            s = Eu;
        }
        s = x1(s, f1.bind(null, i));
      }
      ((i.callbackPriority = o), (i.callbackNode = s));
    }
  }
  function f1(i, o) {
    if (((wl = -1), (_l = 0), (Me & 6) !== 0)) throw Error(r(327));
    var s = i.callbackNode;
    if (Fi() && i.callbackNode !== s) return null;
    var d = Cu(i, i === yt ? wt : 0);
    if (d === 0) return null;
    if ((d & 30) !== 0 || (d & i.expiredLanes) !== 0 || o) o = Sl(i, d);
    else {
      o = d;
      var y = Me;
      Me |= 2;
      var g = h1();
      (yt !== i || wt !== o) && ((Gr = null), (qi = nt() + 500), Yn(i, o));
      do
        try {
          dC();
          break;
        } catch (C) {
          p1(i, C);
        }
      while (!0);
      (mf(),
        (yl.current = g),
        (Me = y),
        at !== null ? (o = 0) : ((yt = null), (wt = 0), (o = st)));
    }
    if (o !== 0) {
      if (
        (o === 2 && ((y = Mc(i)), y !== 0 && ((d = y), (o = ed(i, y)))),
        o === 1)
      )
        throw ((s = po), Yn(i, 0), Sn(i, d), Bt(i, nt()), s);
      if (o === 6) Sn(i, d);
      else {
        if (
          ((y = i.current.alternate),
          (d & 30) === 0 &&
            !cC(y) &&
            ((o = Sl(i, d)),
            o === 2 && ((g = Mc(i)), g !== 0 && ((d = g), (o = ed(i, g)))),
            o === 1))
        )
          throw ((s = po), Yn(i, 0), Sn(i, d), Bt(i, nt()), s);
        switch (((i.finishedWork = y), (i.finishedLanes = d), o)) {
          case 0:
          case 1:
            throw Error(r(345));
          case 2:
            Qn(i, Lt, Gr);
            break;
          case 3:
            if (
              (Sn(i, d),
              (d & 130023424) === d && ((o = Qf + 500 - nt()), 10 < o))
            ) {
              if (Cu(i, 0) !== 0) break;
              if (((y = i.suspendedLanes), (y & d) !== d)) {
                (Mt(), (i.pingedLanes |= i.suspendedLanes & y));
                break;
              }
              i.timeoutHandle = of(Qn.bind(null, i, Lt, Gr), o);
              break;
            }
            Qn(i, Lt, Gr);
            break;
          case 4:
            if ((Sn(i, d), (d & 4194240) === d)) break;
            for (o = i.eventTimes, y = -1; 0 < d; ) {
              var P = 31 - pr(d);
              ((g = 1 << P), (P = o[P]), P > y && (y = P), (d &= ~g));
            }
            if (
              ((d = y),
              (d = nt() - d),
              (d =
                (120 > d
                  ? 120
                  : 480 > d
                    ? 480
                    : 1080 > d
                      ? 1080
                      : 1920 > d
                        ? 1920
                        : 3e3 > d
                          ? 3e3
                          : 4320 > d
                            ? 4320
                            : 1960 * sC(d / 1960)) - d),
              10 < d)
            ) {
              i.timeoutHandle = of(Qn.bind(null, i, Lt, Gr), d);
              break;
            }
            Qn(i, Lt, Gr);
            break;
          case 5:
            Qn(i, Lt, Gr);
            break;
          default:
            throw Error(r(329));
        }
      }
    }
    return (Bt(i, nt()), i.callbackNode === s ? f1.bind(null, i) : null);
  }
  function ed(i, o) {
    var s = ho;
    return (
      i.current.memoizedState.isDehydrated && (Yn(i, o).flags |= 256),
      (i = Sl(i, o)),
      i !== 2 && ((o = Lt), (Lt = s), o !== null && td(o)),
      i
    );
  }
  function td(i) {
    Lt === null ? (Lt = i) : Lt.push.apply(Lt, i);
  }
  function cC(i) {
    for (var o = i; ; ) {
      if (o.flags & 16384) {
        var s = o.updateQueue;
        if (s !== null && ((s = s.stores), s !== null))
          for (var d = 0; d < s.length; d++) {
            var y = s[d],
              g = y.getSnapshot;
            y = y.value;
            try {
              if (!hr(g(), y)) return !1;
            } catch {
              return !1;
            }
          }
      }
      if (((s = o.child), o.subtreeFlags & 16384 && s !== null))
        ((s.return = o), (o = s));
      else {
        if (o === i) break;
        for (; o.sibling === null; ) {
          if (o.return === null || o.return === i) return !0;
          o = o.return;
        }
        ((o.sibling.return = o.return), (o = o.sibling));
      }
    }
    return !0;
  }
  function Sn(i, o) {
    for (
      o &= ~Yf,
        o &= ~ml,
        i.suspendedLanes |= o,
        i.pingedLanes &= ~o,
        i = i.expirationTimes;
      0 < o;
    ) {
      var s = 31 - pr(o),
        d = 1 << s;
      ((i[s] = -1), (o &= ~d));
    }
  }
  function d1(i) {
    if ((Me & 6) !== 0) throw Error(r(327));
    Fi();
    var o = Cu(i, 0);
    if ((o & 1) === 0) return (Bt(i, nt()), null);
    var s = Sl(i, o);
    if (i.tag !== 0 && s === 2) {
      var d = Mc(i);
      d !== 0 && ((o = d), (s = ed(i, d)));
    }
    if (s === 1) throw ((s = po), Yn(i, 0), Sn(i, o), Bt(i, nt()), s);
    if (s === 6) throw Error(r(345));
    return (
      (i.finishedWork = i.current.alternate),
      (i.finishedLanes = o),
      Qn(i, Lt, Gr),
      Bt(i, nt()),
      null
    );
  }
  function rd(i, o) {
    var s = Me;
    Me |= 1;
    try {
      return i(o);
    } finally {
      ((Me = s), Me === 0 && ((qi = nt() + 500), Yu && yn()));
    }
  }
  function Xn(i) {
    wn !== null && wn.tag === 0 && (Me & 6) === 0 && Fi();
    var o = Me;
    Me |= 1;
    var s = tr.transition,
      d = Le;
    try {
      if (((tr.transition = null), (Le = 1), i)) return i();
    } finally {
      ((Le = d), (tr.transition = s), (Me = o), (Me & 6) === 0 && yn());
    }
  }
  function nd() {
    ((Vt = Bi.current), Ve(Bi));
  }
  function Yn(i, o) {
    ((i.finishedWork = null), (i.finishedLanes = 0));
    var s = i.timeoutHandle;
    if ((s !== -1 && ((i.timeoutHandle = -1), qk(s)), at !== null))
      for (s = at.return; s !== null; ) {
        var d = s;
        switch ((df(d), d.tag)) {
          case 1:
            ((d = d.type.childContextTypes), d != null && Ku());
            break;
          case 3:
            (Ri(), Ve($t), Ve(Ot), Pf());
            break;
          case 5:
            Sf(d);
            break;
          case 4:
            Ri();
            break;
          case 13:
            Ve(Ye);
            break;
          case 19:
            Ve(Ye);
            break;
          case 10:
            gf(d.type._context);
            break;
          case 22:
          case 23:
            nd();
        }
        s = s.return;
      }
    if (
      ((yt = i),
      (at = i = On(i.current, null)),
      (wt = Vt = o),
      (st = 0),
      (po = null),
      (Yf = ml = Kn = 0),
      (Lt = ho = null),
      Hn !== null)
    ) {
      for (o = 0; o < Hn.length; o++)
        if (((s = Hn[o]), (d = s.interleaved), d !== null)) {
          s.interleaved = null;
          var y = d.next,
            g = s.pending;
          if (g !== null) {
            var P = g.next;
            ((g.next = y), (d.next = P));
          }
          s.pending = d;
        }
      Hn = null;
    }
    return i;
  }
  function p1(i, o) {
    do {
      var s = at;
      try {
        if ((mf(), (ol.current = cl), ul)) {
          for (var d = Qe.memoizedState; d !== null; ) {
            var y = d.queue;
            (y !== null && (y.pending = null), (d = d.next));
          }
          ul = !1;
        }
        if (
          ((Gn = 0),
          (vt = lt = Qe = null),
          (oo = !1),
          (uo = 0),
          (Xf.current = null),
          s === null || s.return === null)
        ) {
          ((st = 1), (po = o), (at = null));
          break;
        }
        e: {
          var g = i,
            P = s.return,
            C = s,
            N = o;
          if (
            ((o = wt),
            (C.flags |= 32768),
            N !== null && typeof N == "object" && typeof N.then == "function")
          ) {
            var U = N,
              re = C,
              ie = re.tag;
            if ((re.mode & 1) === 0 && (ie === 0 || ie === 11 || ie === 15)) {
              var te = re.alternate;
              te
                ? ((re.updateQueue = te.updateQueue),
                  (re.memoizedState = te.memoizedState),
                  (re.lanes = te.lanes))
                : ((re.updateQueue = null), (re.memoizedState = null));
            }
            var ce = Lb(P);
            if (ce !== null) {
              ((ce.flags &= -257),
                Bb(ce, P, C, g, o),
                ce.mode & 1 && Db(g, U, o),
                (o = ce),
                (N = U));
              var pe = o.updateQueue;
              if (pe === null) {
                var ve = new Set();
                (ve.add(N), (o.updateQueue = ve));
              } else pe.add(N);
              break e;
            } else {
              if ((o & 1) === 0) {
                (Db(g, U, o), id());
                break e;
              }
              N = Error(r(426));
            }
          } else if (Ke && C.mode & 1) {
            var it = Lb(P);
            if (it !== null) {
              ((it.flags & 65536) === 0 && (it.flags |= 256),
                Bb(it, P, C, g, o),
                vf(Di(N, C)));
              break e;
            }
          }
          ((g = N = Di(N, C)),
            st !== 4 && (st = 2),
            ho === null ? (ho = [g]) : ho.push(g),
            (g = P));
          do {
            switch (g.tag) {
              case 3:
                ((g.flags |= 65536), (o &= -o), (g.lanes |= o));
                var F = $b(g, N, o);
                lb(g, F);
                break e;
              case 1:
                C = N;
                var R = g.type,
                  z = g.stateNode;
                if (
                  (g.flags & 128) === 0 &&
                  (typeof R.getDerivedStateFromError == "function" ||
                    (z !== null &&
                      typeof z.componentDidCatch == "function" &&
                      (xn === null || !xn.has(z))))
                ) {
                  ((g.flags |= 65536), (o &= -o), (g.lanes |= o));
                  var ue = Rb(g, C, o);
                  lb(g, ue);
                  break e;
                }
            }
            g = g.return;
          } while (g !== null);
        }
        y1(s);
      } catch (ye) {
        ((o = ye), at === s && s !== null && (at = s = s.return));
        continue;
      }
      break;
    } while (!0);
  }
  function h1() {
    var i = yl.current;
    return ((yl.current = cl), i === null ? cl : i);
  }
  function id() {
    ((st === 0 || st === 3 || st === 2) && (st = 4),
      yt === null ||
        ((Kn & 268435455) === 0 && (ml & 268435455) === 0) ||
        Sn(yt, wt));
  }
  function Sl(i, o) {
    var s = Me;
    Me |= 2;
    var d = h1();
    (yt !== i || wt !== o) && ((Gr = null), Yn(i, o));
    do
      try {
        fC();
        break;
      } catch (y) {
        p1(i, y);
      }
    while (!0);
    if ((mf(), (Me = s), (yl.current = d), at !== null)) throw Error(r(261));
    return ((yt = null), (wt = 0), st);
  }
  function fC() {
    for (; at !== null; ) v1(at);
  }
  function dC() {
    for (; at !== null && !Dj(); ) v1(at);
  }
  function v1(i) {
    var o = b1(i.alternate, i, Vt);
    ((i.memoizedProps = i.pendingProps),
      o === null ? y1(i) : (at = o),
      (Xf.current = null));
  }
  function y1(i) {
    var o = i;
    do {
      var s = o.alternate;
      if (((i = o.return), (o.flags & 32768) === 0)) {
        if (((s = iC(s, o, Vt)), s !== null)) {
          at = s;
          return;
        }
      } else {
        if (((s = aC(s, o)), s !== null)) {
          ((s.flags &= 32767), (at = s));
          return;
        }
        if (i !== null)
          ((i.flags |= 32768), (i.subtreeFlags = 0), (i.deletions = null));
        else {
          ((st = 6), (at = null));
          return;
        }
      }
      if (((o = o.sibling), o !== null)) {
        at = o;
        return;
      }
      at = o = i;
    } while (o !== null);
    st === 0 && (st = 5);
  }
  function Qn(i, o, s) {
    var d = Le,
      y = tr.transition;
    try {
      ((tr.transition = null), (Le = 1), pC(i, o, s, d));
    } finally {
      ((tr.transition = y), (Le = d));
    }
    return null;
  }
  function pC(i, o, s, d) {
    do Fi();
    while (wn !== null);
    if ((Me & 6) !== 0) throw Error(r(327));
    s = i.finishedWork;
    var y = i.finishedLanes;
    if (s === null) return null;
    if (((i.finishedWork = null), (i.finishedLanes = 0), s === i.current))
      throw Error(r(177));
    ((i.callbackNode = null), (i.callbackPriority = 0));
    var g = s.lanes | s.childLanes;
    if (
      (Gj(i, g),
      i === yt && ((at = yt = null), (wt = 0)),
      ((s.subtreeFlags & 2064) === 0 && (s.flags & 2064) === 0) ||
        bl ||
        ((bl = !0),
        x1(Eu, function () {
          return (Fi(), null);
        })),
      (g = (s.flags & 15990) !== 0),
      (s.subtreeFlags & 15990) !== 0 || g)
    ) {
      ((g = tr.transition), (tr.transition = null));
      var P = Le;
      Le = 1;
      var C = Me;
      ((Me |= 4),
        (Xf.current = null),
        uC(i, s),
        o1(s, i),
        Ik(nf),
        (Nu = !!rf),
        (nf = rf = null),
        (i.current = s),
        lC(s),
        Lj(),
        (Me = C),
        (Le = P),
        (tr.transition = g));
    } else i.current = s;
    if (
      (bl && ((bl = !1), (wn = i), (xl = y)),
      (g = i.pendingLanes),
      g === 0 && (xn = null),
      Fj(s.stateNode),
      Bt(i, nt()),
      o !== null)
    )
      for (d = i.onRecoverableError, s = 0; s < o.length; s++)
        ((y = o[s]), d(y.value, { componentStack: y.stack, digest: y.digest }));
    if (gl) throw ((gl = !1), (i = Zf), (Zf = null), i);
    return (
      (xl & 1) !== 0 && i.tag !== 0 && Fi(),
      (g = i.pendingLanes),
      (g & 1) !== 0 ? (i === Jf ? vo++ : ((vo = 0), (Jf = i))) : (vo = 0),
      yn(),
      null
    );
  }
  function Fi() {
    if (wn !== null) {
      var i = i0(xl),
        o = tr.transition,
        s = Le;
      try {
        if (((tr.transition = null), (Le = 16 > i ? 16 : i), wn === null))
          var d = !1;
        else {
          if (((i = wn), (wn = null), (xl = 0), (Me & 6) !== 0))
            throw Error(r(331));
          var y = Me;
          for (Me |= 4, fe = i.current; fe !== null; ) {
            var g = fe,
              P = g.child;
            if ((fe.flags & 16) !== 0) {
              var C = g.deletions;
              if (C !== null) {
                for (var N = 0; N < C.length; N++) {
                  var U = C[N];
                  for (fe = U; fe !== null; ) {
                    var re = fe;
                    switch (re.tag) {
                      case 0:
                      case 11:
                      case 15:
                        fo(8, re, g);
                    }
                    var ie = re.child;
                    if (ie !== null) ((ie.return = re), (fe = ie));
                    else
                      for (; fe !== null; ) {
                        re = fe;
                        var te = re.sibling,
                          ce = re.return;
                        if ((t1(re), re === U)) {
                          fe = null;
                          break;
                        }
                        if (te !== null) {
                          ((te.return = ce), (fe = te));
                          break;
                        }
                        fe = ce;
                      }
                  }
                }
                var pe = g.alternate;
                if (pe !== null) {
                  var ve = pe.child;
                  if (ve !== null) {
                    pe.child = null;
                    do {
                      var it = ve.sibling;
                      ((ve.sibling = null), (ve = it));
                    } while (ve !== null);
                  }
                }
                fe = g;
              }
            }
            if ((g.subtreeFlags & 2064) !== 0 && P !== null)
              ((P.return = g), (fe = P));
            else
              e: for (; fe !== null; ) {
                if (((g = fe), (g.flags & 2048) !== 0))
                  switch (g.tag) {
                    case 0:
                    case 11:
                    case 15:
                      fo(9, g, g.return);
                  }
                var F = g.sibling;
                if (F !== null) {
                  ((F.return = g.return), (fe = F));
                  break e;
                }
                fe = g.return;
              }
          }
          var R = i.current;
          for (fe = R; fe !== null; ) {
            P = fe;
            var z = P.child;
            if ((P.subtreeFlags & 2064) !== 0 && z !== null)
              ((z.return = P), (fe = z));
            else
              e: for (P = R; fe !== null; ) {
                if (((C = fe), (C.flags & 2048) !== 0))
                  try {
                    switch (C.tag) {
                      case 0:
                      case 11:
                      case 15:
                        vl(9, C);
                    }
                  } catch (ye) {
                    tt(C, C.return, ye);
                  }
                if (C === P) {
                  fe = null;
                  break e;
                }
                var ue = C.sibling;
                if (ue !== null) {
                  ((ue.return = C.return), (fe = ue));
                  break e;
                }
                fe = C.return;
              }
          }
          if (
            ((Me = y),
            yn(),
            Tr && typeof Tr.onPostCommitFiberRoot == "function")
          )
            try {
              Tr.onPostCommitFiberRoot(Tu, i);
            } catch {}
          d = !0;
        }
        return d;
      } finally {
        ((Le = s), (tr.transition = o));
      }
    }
    return !1;
  }
  function m1(i, o, s) {
    ((o = Di(s, o)),
      (o = $b(i, o, 1)),
      (i = gn(i, o, 1)),
      (o = Mt()),
      i !== null && (La(i, 1, o), Bt(i, o)));
  }
  function tt(i, o, s) {
    if (i.tag === 3) m1(i, i, s);
    else
      for (; o !== null; ) {
        if (o.tag === 3) {
          m1(o, i, s);
          break;
        } else if (o.tag === 1) {
          var d = o.stateNode;
          if (
            typeof o.type.getDerivedStateFromError == "function" ||
            (typeof d.componentDidCatch == "function" &&
              (xn === null || !xn.has(d)))
          ) {
            ((i = Di(s, i)),
              (i = Rb(o, i, 1)),
              (o = gn(o, i, 1)),
              (i = Mt()),
              o !== null && (La(o, 1, i), Bt(o, i)));
            break;
          }
        }
        o = o.return;
      }
  }
  function hC(i, o, s) {
    var d = i.pingCache;
    (d !== null && d.delete(o),
      (o = Mt()),
      (i.pingedLanes |= i.suspendedLanes & s),
      yt === i &&
        (wt & s) === s &&
        (st === 4 || (st === 3 && (wt & 130023424) === wt && 500 > nt() - Qf)
          ? Yn(i, 0)
          : (Yf |= s)),
      Bt(i, o));
  }
  function g1(i, o) {
    o === 0 &&
      ((i.mode & 1) === 0
        ? (o = 1)
        : ((o = ku), (ku <<= 1), (ku & 130023424) === 0 && (ku = 4194304)));
    var s = Mt();
    ((i = Wr(i, o)), i !== null && (La(i, o, s), Bt(i, s)));
  }
  function vC(i) {
    var o = i.memoizedState,
      s = 0;
    (o !== null && (s = o.retryLane), g1(i, s));
  }
  function yC(i, o) {
    var s = 0;
    switch (i.tag) {
      case 13:
        var d = i.stateNode,
          y = i.memoizedState;
        y !== null && (s = y.retryLane);
        break;
      case 19:
        d = i.stateNode;
        break;
      default:
        throw Error(r(314));
    }
    (d !== null && d.delete(o), g1(i, s));
  }
  var b1;
  b1 = function (i, o, s) {
    if (i !== null)
      if (i.memoizedProps !== o.pendingProps || $t.current) Dt = !0;
      else {
        if ((i.lanes & s) === 0 && (o.flags & 128) === 0)
          return ((Dt = !1), nC(i, o, s));
        Dt = (i.flags & 131072) !== 0;
      }
    else ((Dt = !1), Ke && (o.flags & 1048576) !== 0 && Z0(o, Zu, o.index));
    switch (((o.lanes = 0), o.tag)) {
      case 2:
        var d = o.type;
        (pl(i, o), (i = o.pendingProps));
        var y = ji(o, Ot.current);
        ($i(o, s), (y = Tf(null, o, d, i, y, s)));
        var g = jf();
        return (
          (o.flags |= 1),
          typeof y == "object" &&
          y !== null &&
          typeof y.render == "function" &&
          y.$$typeof === void 0
            ? ((o.tag = 1),
              (o.memoizedState = null),
              (o.updateQueue = null),
              Rt(d) ? ((g = !0), Xu(o)) : (g = !1),
              (o.memoizedState =
                y.state !== null && y.state !== void 0 ? y.state : null),
              wf(o),
              (y.updater = fl),
              (o.stateNode = y),
              (y._reactInternals = o),
              $f(o, d, i, s),
              (o = Bf(null, o, d, !0, g, s)))
            : ((o.tag = 0), Ke && g && ff(o), Ct(null, o, y, s), (o = o.child)),
          o
        );
      case 16:
        d = o.elementType;
        e: {
          switch (
            (pl(i, o),
            (i = o.pendingProps),
            (y = d._init),
            (d = y(d._payload)),
            (o.type = d),
            (y = o.tag = gC(d)),
            (i = yr(d, i)),
            y)
          ) {
            case 0:
              o = Lf(null, o, d, i, s);
              break e;
            case 1:
              o = Hb(null, o, d, i, s);
              break e;
            case 11:
              o = qb(null, o, d, i, s);
              break e;
            case 14:
              o = Fb(null, o, d, yr(d.type, i), s);
              break e;
          }
          throw Error(r(306, d, ""));
        }
        return o;
      case 0:
        return (
          (d = o.type),
          (y = o.pendingProps),
          (y = o.elementType === d ? y : yr(d, y)),
          Lf(i, o, d, y, s)
        );
      case 1:
        return (
          (d = o.type),
          (y = o.pendingProps),
          (y = o.elementType === d ? y : yr(d, y)),
          Hb(i, o, d, y, s)
        );
      case 3:
        e: {
          if ((Vb(o), i === null)) throw Error(r(387));
          ((d = o.pendingProps),
            (g = o.memoizedState),
            (y = g.element),
            ub(i, o),
            il(o, d, null, s));
          var P = o.memoizedState;
          if (((d = P.element), g.isDehydrated))
            if (
              ((g = {
                element: d,
                isDehydrated: !1,
                cache: P.cache,
                pendingSuspenseBoundaries: P.pendingSuspenseBoundaries,
                transitions: P.transitions,
              }),
              (o.updateQueue.baseState = g),
              (o.memoizedState = g),
              o.flags & 256)
            ) {
              ((y = Di(Error(r(423)), o)), (o = Gb(i, o, d, s, y)));
              break e;
            } else if (d !== y) {
              ((y = Di(Error(r(424)), o)), (o = Gb(i, o, d, s, y)));
              break e;
            } else
              for (
                Ht = pn(o.stateNode.containerInfo.firstChild),
                  Wt = o,
                  Ke = !0,
                  vr = null,
                  s = ab(o, null, d, s),
                  o.child = s;
                s;
              )
                ((s.flags = (s.flags & -3) | 4096), (s = s.sibling));
          else {
            if ((Mi(), d === y)) {
              o = Vr(i, o, s);
              break e;
            }
            Ct(i, o, d, s);
          }
          o = o.child;
        }
        return o;
      case 5:
        return (
          cb(o),
          i === null && hf(o),
          (d = o.type),
          (y = o.pendingProps),
          (g = i !== null ? i.memoizedProps : null),
          (P = y.children),
          af(d, y) ? (P = null) : g !== null && af(d, g) && (o.flags |= 32),
          Wb(i, o),
          Ct(i, o, P, s),
          o.child
        );
      case 6:
        return (i === null && hf(o), null);
      case 13:
        return Kb(i, o, s);
      case 4:
        return (
          _f(o, o.stateNode.containerInfo),
          (d = o.pendingProps),
          i === null ? (o.child = Ii(o, null, d, s)) : Ct(i, o, d, s),
          o.child
        );
      case 11:
        return (
          (d = o.type),
          (y = o.pendingProps),
          (y = o.elementType === d ? y : yr(d, y)),
          qb(i, o, d, y, s)
        );
      case 7:
        return (Ct(i, o, o.pendingProps, s), o.child);
      case 8:
        return (Ct(i, o, o.pendingProps.children, s), o.child);
      case 12:
        return (Ct(i, o, o.pendingProps.children, s), o.child);
      case 10:
        e: {
          if (
            ((d = o.type._context),
            (y = o.pendingProps),
            (g = o.memoizedProps),
            (P = y.value),
            Ue(tl, d._currentValue),
            (d._currentValue = P),
            g !== null)
          )
            if (hr(g.value, P)) {
              if (g.children === y.children && !$t.current) {
                o = Vr(i, o, s);
                break e;
              }
            } else
              for (g = o.child, g !== null && (g.return = o); g !== null; ) {
                var C = g.dependencies;
                if (C !== null) {
                  P = g.child;
                  for (var N = C.firstContext; N !== null; ) {
                    if (N.context === d) {
                      if (g.tag === 1) {
                        ((N = Hr(-1, s & -s)), (N.tag = 2));
                        var U = g.updateQueue;
                        if (U !== null) {
                          U = U.shared;
                          var re = U.pending;
                          (re === null
                            ? (N.next = N)
                            : ((N.next = re.next), (re.next = N)),
                            (U.pending = N));
                        }
                      }
                      ((g.lanes |= s),
                        (N = g.alternate),
                        N !== null && (N.lanes |= s),
                        bf(g.return, s, o),
                        (C.lanes |= s));
                      break;
                    }
                    N = N.next;
                  }
                } else if (g.tag === 10) P = g.type === o.type ? null : g.child;
                else if (g.tag === 18) {
                  if (((P = g.return), P === null)) throw Error(r(341));
                  ((P.lanes |= s),
                    (C = P.alternate),
                    C !== null && (C.lanes |= s),
                    bf(P, s, o),
                    (P = g.sibling));
                } else P = g.child;
                if (P !== null) P.return = g;
                else
                  for (P = g; P !== null; ) {
                    if (P === o) {
                      P = null;
                      break;
                    }
                    if (((g = P.sibling), g !== null)) {
                      ((g.return = P.return), (P = g));
                      break;
                    }
                    P = P.return;
                  }
                g = P;
              }
          (Ct(i, o, y.children, s), (o = o.child));
        }
        return o;
      case 9:
        return (
          (y = o.type),
          (d = o.pendingProps.children),
          $i(o, s),
          (y = Jt(y)),
          (d = d(y)),
          (o.flags |= 1),
          Ct(i, o, d, s),
          o.child
        );
      case 14:
        return (
          (d = o.type),
          (y = yr(d, o.pendingProps)),
          (y = yr(d.type, y)),
          Fb(i, o, d, y, s)
        );
      case 15:
        return zb(i, o, o.type, o.pendingProps, s);
      case 17:
        return (
          (d = o.type),
          (y = o.pendingProps),
          (y = o.elementType === d ? y : yr(d, y)),
          pl(i, o),
          (o.tag = 1),
          Rt(d) ? ((i = !0), Xu(o)) : (i = !1),
          $i(o, s),
          Ib(o, d, y),
          $f(o, d, y, s),
          Bf(null, o, d, !0, i, s)
        );
      case 19:
        return Yb(i, o, s);
      case 22:
        return Ub(i, o, s);
    }
    throw Error(r(156, o.tag));
  };
  function x1(i, o) {
    return Jg(i, o);
  }
  function mC(i, o, s, d) {
    ((this.tag = i),
      (this.key = s),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.ref = null),
      (this.pendingProps = o),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = d),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null));
  }
  function rr(i, o, s, d) {
    return new mC(i, o, s, d);
  }
  function ad(i) {
    return ((i = i.prototype), !(!i || !i.isReactComponent));
  }
  function gC(i) {
    if (typeof i == "function") return ad(i) ? 1 : 0;
    if (i != null) {
      if (((i = i.$$typeof), i === L)) return 11;
      if (i === K) return 14;
    }
    return 2;
  }
  function On(i, o) {
    var s = i.alternate;
    return (
      s === null
        ? ((s = rr(i.tag, o, i.key, i.mode)),
          (s.elementType = i.elementType),
          (s.type = i.type),
          (s.stateNode = i.stateNode),
          (s.alternate = i),
          (i.alternate = s))
        : ((s.pendingProps = o),
          (s.type = i.type),
          (s.flags = 0),
          (s.subtreeFlags = 0),
          (s.deletions = null)),
      (s.flags = i.flags & 14680064),
      (s.childLanes = i.childLanes),
      (s.lanes = i.lanes),
      (s.child = i.child),
      (s.memoizedProps = i.memoizedProps),
      (s.memoizedState = i.memoizedState),
      (s.updateQueue = i.updateQueue),
      (o = i.dependencies),
      (s.dependencies =
        o === null ? null : { lanes: o.lanes, firstContext: o.firstContext }),
      (s.sibling = i.sibling),
      (s.index = i.index),
      (s.ref = i.ref),
      s
    );
  }
  function Ol(i, o, s, d, y, g) {
    var P = 2;
    if (((d = i), typeof i == "function")) ad(i) && (P = 1);
    else if (typeof i == "string") P = 5;
    else
      e: switch (i) {
        case k:
          return Zn(s.children, y, g, o);
        case M:
          ((P = 8), (y |= 8));
          break;
        case $:
          return (
            (i = rr(12, s, o, y | 2)),
            (i.elementType = $),
            (i.lanes = g),
            i
          );
        case H:
          return ((i = rr(13, s, o, y)), (i.elementType = H), (i.lanes = g), i);
        case G:
          return ((i = rr(19, s, o, y)), (i.elementType = G), (i.lanes = g), i);
        case J:
          return Pl(s, y, g, o);
        default:
          if (typeof i == "object" && i !== null)
            switch (i.$$typeof) {
              case V:
                P = 10;
                break e;
              case B:
                P = 9;
                break e;
              case L:
                P = 11;
                break e;
              case K:
                P = 14;
                break e;
              case ee:
                ((P = 16), (d = null));
                break e;
            }
          throw Error(r(130, i == null ? i : typeof i, ""));
      }
    return (
      (o = rr(P, s, o, y)),
      (o.elementType = i),
      (o.type = d),
      (o.lanes = g),
      o
    );
  }
  function Zn(i, o, s, d) {
    return ((i = rr(7, i, d, o)), (i.lanes = s), i);
  }
  function Pl(i, o, s, d) {
    return (
      (i = rr(22, i, d, o)),
      (i.elementType = J),
      (i.lanes = s),
      (i.stateNode = { isHidden: !1 }),
      i
    );
  }
  function od(i, o, s) {
    return ((i = rr(6, i, null, o)), (i.lanes = s), i);
  }
  function ud(i, o, s) {
    return (
      (o = rr(4, i.children !== null ? i.children : [], i.key, o)),
      (o.lanes = s),
      (o.stateNode = {
        containerInfo: i.containerInfo,
        pendingChildren: null,
        implementation: i.implementation,
      }),
      o
    );
  }
  function bC(i, o, s, d, y) {
    ((this.tag = o),
      (this.containerInfo = i),
      (this.finishedWork =
        this.pingCache =
        this.current =
        this.pendingChildren =
          null),
      (this.timeoutHandle = -1),
      (this.callbackNode = this.pendingContext = this.context = null),
      (this.callbackPriority = 0),
      (this.eventTimes = Ic(0)),
      (this.expirationTimes = Ic(-1)),
      (this.entangledLanes =
        this.finishedLanes =
        this.mutableReadLanes =
        this.expiredLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = Ic(0)),
      (this.identifierPrefix = d),
      (this.onRecoverableError = y),
      (this.mutableSourceEagerHydrationData = null));
  }
  function ld(i, o, s, d, y, g, P, C, N) {
    return (
      (i = new bC(i, o, s, C, N)),
      o === 1 ? ((o = 1), g === !0 && (o |= 8)) : (o = 0),
      (g = rr(3, null, null, o)),
      (i.current = g),
      (g.stateNode = i),
      (g.memoizedState = {
        element: d,
        isDehydrated: s,
        cache: null,
        transitions: null,
        pendingSuspenseBoundaries: null,
      }),
      wf(g),
      i
    );
  }
  function xC(i, o, s) {
    var d =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: O,
      key: d == null ? null : "" + d,
      children: i,
      containerInfo: o,
      implementation: s,
    };
  }
  function w1(i) {
    if (!i) return vn;
    i = i._reactInternals;
    e: {
      if (qn(i) !== i || i.tag !== 1) throw Error(r(170));
      var o = i;
      do {
        switch (o.tag) {
          case 3:
            o = o.stateNode.context;
            break e;
          case 1:
            if (Rt(o.type)) {
              o = o.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        o = o.return;
      } while (o !== null);
      throw Error(r(171));
    }
    if (i.tag === 1) {
      var s = i.type;
      if (Rt(s)) return X0(i, s, o);
    }
    return o;
  }
  function _1(i, o, s, d, y, g, P, C, N) {
    return (
      (i = ld(s, d, !0, i, y, g, P, C, N)),
      (i.context = w1(null)),
      (s = i.current),
      (d = Mt()),
      (y = _n(s)),
      (g = Hr(d, y)),
      (g.callback = o ?? null),
      gn(s, g, y),
      (i.current.lanes = y),
      La(i, y, d),
      Bt(i, d),
      i
    );
  }
  function Al(i, o, s, d) {
    var y = o.current,
      g = Mt(),
      P = _n(y);
    return (
      (s = w1(s)),
      o.context === null ? (o.context = s) : (o.pendingContext = s),
      (o = Hr(g, P)),
      (o.payload = { element: i }),
      (d = d === void 0 ? null : d),
      d !== null && (o.callback = d),
      (i = gn(y, o, P)),
      i !== null && (br(i, y, P, g), nl(i, y, P)),
      P
    );
  }
  function El(i) {
    if (((i = i.current), !i.child)) return null;
    switch (i.child.tag) {
      case 5:
        return i.child.stateNode;
      default:
        return i.child.stateNode;
    }
  }
  function S1(i, o) {
    if (((i = i.memoizedState), i !== null && i.dehydrated !== null)) {
      var s = i.retryLane;
      i.retryLane = s !== 0 && s < o ? s : o;
    }
  }
  function sd(i, o) {
    (S1(i, o), (i = i.alternate) && S1(i, o));
  }
  function wC() {
    return null;
  }
  var O1 =
    typeof reportError == "function"
      ? reportError
      : function (i) {
          console.error(i);
        };
  function cd(i) {
    this._internalRoot = i;
  }
  ((Tl.prototype.render = cd.prototype.render =
    function (i) {
      var o = this._internalRoot;
      if (o === null) throw Error(r(409));
      Al(i, o, null, null);
    }),
    (Tl.prototype.unmount = cd.prototype.unmount =
      function () {
        var i = this._internalRoot;
        if (i !== null) {
          this._internalRoot = null;
          var o = i.containerInfo;
          (Xn(function () {
            Al(null, i, null, null);
          }),
            (o[qr] = null));
        }
      }));
  function Tl(i) {
    this._internalRoot = i;
  }
  Tl.prototype.unstable_scheduleHydration = function (i) {
    if (i) {
      var o = u0();
      i = { blockedOn: null, target: i, priority: o };
      for (var s = 0; s < cn.length && o !== 0 && o < cn[s].priority; s++);
      (cn.splice(s, 0, i), s === 0 && c0(i));
    }
  };
  function fd(i) {
    return !(!i || (i.nodeType !== 1 && i.nodeType !== 9 && i.nodeType !== 11));
  }
  function jl(i) {
    return !(
      !i ||
      (i.nodeType !== 1 &&
        i.nodeType !== 9 &&
        i.nodeType !== 11 &&
        (i.nodeType !== 8 || i.nodeValue !== " react-mount-point-unstable "))
    );
  }
  function P1() {}
  function _C(i, o, s, d, y) {
    if (y) {
      if (typeof d == "function") {
        var g = d;
        d = function () {
          var U = El(P);
          g.call(U);
        };
      }
      var P = _1(o, d, i, 0, null, !1, !1, "", P1);
      return (
        (i._reactRootContainer = P),
        (i[qr] = P.current),
        Za(i.nodeType === 8 ? i.parentNode : i),
        Xn(),
        P
      );
    }
    for (; (y = i.lastChild); ) i.removeChild(y);
    if (typeof d == "function") {
      var C = d;
      d = function () {
        var U = El(N);
        C.call(U);
      };
    }
    var N = ld(i, 0, !1, null, null, !1, !1, "", P1);
    return (
      (i._reactRootContainer = N),
      (i[qr] = N.current),
      Za(i.nodeType === 8 ? i.parentNode : i),
      Xn(function () {
        Al(o, N, s, d);
      }),
      N
    );
  }
  function kl(i, o, s, d, y) {
    var g = s._reactRootContainer;
    if (g) {
      var P = g;
      if (typeof y == "function") {
        var C = y;
        y = function () {
          var N = El(P);
          C.call(N);
        };
      }
      Al(o, P, i, y);
    } else P = _C(s, o, i, y, d);
    return El(P);
  }
  ((a0 = function (i) {
    switch (i.tag) {
      case 3:
        var o = i.stateNode;
        if (o.current.memoizedState.isDehydrated) {
          var s = Da(o.pendingLanes);
          s !== 0 &&
            (Nc(o, s | 1),
            Bt(o, nt()),
            (Me & 6) === 0 && ((qi = nt() + 500), yn()));
        }
        break;
      case 13:
        (Xn(function () {
          var d = Wr(i, 1);
          if (d !== null) {
            var y = Mt();
            br(d, i, 1, y);
          }
        }),
          sd(i, 1));
    }
  }),
    ($c = function (i) {
      if (i.tag === 13) {
        var o = Wr(i, 134217728);
        if (o !== null) {
          var s = Mt();
          br(o, i, 134217728, s);
        }
        sd(i, 134217728);
      }
    }),
    (o0 = function (i) {
      if (i.tag === 13) {
        var o = _n(i),
          s = Wr(i, o);
        if (s !== null) {
          var d = Mt();
          br(s, i, o, d);
        }
        sd(i, o);
      }
    }),
    (u0 = function () {
      return Le;
    }),
    (l0 = function (i, o) {
      var s = Le;
      try {
        return ((Le = i), o());
      } finally {
        Le = s;
      }
    }),
    (Ec = function (i, o, s) {
      switch (o) {
        case "input":
          if ((ht(i, s), (o = s.name), s.type === "radio" && o != null)) {
            for (s = i; s.parentNode; ) s = s.parentNode;
            for (
              s = s.querySelectorAll(
                "input[name=" + JSON.stringify("" + o) + '][type="radio"]',
              ),
                o = 0;
              o < s.length;
              o++
            ) {
              var d = s[o];
              if (d !== i && d.form === i.form) {
                var y = Gu(d);
                if (!y) throw Error(r(90));
                (ne(d), ht(d, y));
              }
            }
          }
          break;
        case "textarea":
          ka(i, s);
          break;
        case "select":
          ((o = s.value), o != null && Nt(i, !!s.multiple, o, !1));
      }
    }),
    (Vg = rd),
    (Gg = Xn));
  var SC = { usingClientEntryPoint: !1, Events: [to, Ei, Gu, Wg, Hg, rd] },
    yo = {
      findFiberByHostInstance: Fn,
      bundleType: 0,
      version: "18.3.1",
      rendererPackageName: "react-dom",
    },
    OC = {
      bundleType: yo.bundleType,
      version: yo.version,
      rendererPackageName: yo.rendererPackageName,
      rendererConfig: yo.rendererConfig,
      overrideHookState: null,
      overrideHookStateDeletePath: null,
      overrideHookStateRenamePath: null,
      overrideProps: null,
      overridePropsDeletePath: null,
      overridePropsRenamePath: null,
      setErrorHandler: null,
      setSuspenseHandler: null,
      scheduleUpdate: null,
      currentDispatcherRef: j.ReactCurrentDispatcher,
      findHostInstanceByFiber: function (i) {
        return ((i = Qg(i)), i === null ? null : i.stateNode);
      },
      findFiberByHostInstance: yo.findFiberByHostInstance || wC,
      findHostInstancesForRefresh: null,
      scheduleRefresh: null,
      scheduleRoot: null,
      setRefreshHandler: null,
      getCurrentFiber: null,
      reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
    };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Cl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Cl.isDisabled && Cl.supportsFiber)
      try {
        ((Tu = Cl.inject(OC)), (Tr = Cl));
      } catch {}
  }
  return (
    (qt.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = SC),
    (qt.createPortal = function (i, o) {
      var s =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!fd(o)) throw Error(r(200));
      return xC(i, o, null, s);
    }),
    (qt.createRoot = function (i, o) {
      if (!fd(i)) throw Error(r(299));
      var s = !1,
        d = "",
        y = O1;
      return (
        o != null &&
          (o.unstable_strictMode === !0 && (s = !0),
          o.identifierPrefix !== void 0 && (d = o.identifierPrefix),
          o.onRecoverableError !== void 0 && (y = o.onRecoverableError)),
        (o = ld(i, 1, !1, null, null, s, !1, d, y)),
        (i[qr] = o.current),
        Za(i.nodeType === 8 ? i.parentNode : i),
        new cd(o)
      );
    }),
    (qt.findDOMNode = function (i) {
      if (i == null) return null;
      if (i.nodeType === 1) return i;
      var o = i._reactInternals;
      if (o === void 0)
        throw typeof i.render == "function"
          ? Error(r(188))
          : ((i = Object.keys(i).join(",")), Error(r(268, i)));
      return ((i = Qg(o)), (i = i === null ? null : i.stateNode), i);
    }),
    (qt.flushSync = function (i) {
      return Xn(i);
    }),
    (qt.hydrate = function (i, o, s) {
      if (!jl(o)) throw Error(r(200));
      return kl(null, i, o, !0, s);
    }),
    (qt.hydrateRoot = function (i, o, s) {
      if (!fd(i)) throw Error(r(405));
      var d = (s != null && s.hydratedSources) || null,
        y = !1,
        g = "",
        P = O1;
      if (
        (s != null &&
          (s.unstable_strictMode === !0 && (y = !0),
          s.identifierPrefix !== void 0 && (g = s.identifierPrefix),
          s.onRecoverableError !== void 0 && (P = s.onRecoverableError)),
        (o = _1(o, null, i, 1, s ?? null, y, !1, g, P)),
        (i[qr] = o.current),
        Za(i),
        d)
      )
        for (i = 0; i < d.length; i++)
          ((s = d[i]),
            (y = s._getVersion),
            (y = y(s._source)),
            o.mutableSourceEagerHydrationData == null
              ? (o.mutableSourceEagerHydrationData = [s, y])
              : o.mutableSourceEagerHydrationData.push(s, y));
      return new Tl(o);
    }),
    (qt.render = function (i, o, s) {
      if (!jl(o)) throw Error(r(200));
      return kl(null, i, o, !1, s);
    }),
    (qt.unmountComponentAtNode = function (i) {
      if (!jl(i)) throw Error(r(40));
      return i._reactRootContainer
        ? (Xn(function () {
            kl(null, null, i, !1, function () {
              ((i._reactRootContainer = null), (i[qr] = null));
            });
          }),
          !0)
        : !1;
    }),
    (qt.unstable_batchedUpdates = rd),
    (qt.unstable_renderSubtreeIntoContainer = function (i, o, s, d) {
      if (!jl(s)) throw Error(r(200));
      if (i == null || i._reactInternals === void 0) throw Error(r(38));
      return kl(i, o, s, !1, d);
    }),
    (qt.version = "18.3.1-next-f1338f8080-20240426"),
    qt
  );
}
var I1;
function MC() {
  if (I1) return hd.exports;
  I1 = 1;
  function e() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e);
      } catch (t) {
        console.error(t);
      }
  }
  return (e(), (hd.exports = CC()), hd.exports);
}
var N1;
function IC() {
  if (N1) return Il;
  N1 = 1;
  var e = MC();
  return ((Il.createRoot = e.createRoot), (Il.hydrateRoot = e.hydrateRoot), Il);
}
var NC = IC();
const $C = qe(NC),
  $1 = 2e3,
  R1 = 12,
  D1 = 21,
  RC = 0.85;
function L1(e) {
  const n = Math.exp(-0.5 * ((e - 12.5) / 2.8) ** 2);
  if (e < 5.5 || e > 19) return 0;
  const a = Math.min(1, (e - 5.5) / 1.5),
    u = Math.min(1, (19 - e) / 1.5);
  return n * a * u;
}
function DC(e, t = 0.02, r = -0.08, n = 0.08) {
  const a = (Math.random() - 0.5) * t;
  return Math.max(r, Math.min(n, e + a));
}
function B1(e) {
  return e < 5.5 || e > 19 ? 180 : 90 + ((e - 6) / 12) * 180;
}
function q1(e) {
  if (e < 5.5 || e > 19) return 0;
  const t = (e - 6) / 12;
  return 65 * Math.sin(t * Math.PI);
}
function F1(e) {
  if (e < 5.5 || e > 19) return "Parked — Night";
  const t = e - Math.floor(e);
  return t > 0.48 && t < 0.52 ? "Repositioning" : "Tracking Sun";
}
function LC(e) {
  return e.toLocaleTimeString("en-IN", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: !1,
  });
}
function BC() {
  const e = oe.useRef(0),
    t = oe.useRef(0),
    r = oe.useRef(null),
    n = oe.useRef(null),
    [a, u] = oe.useState(() => {
      const c = new Date(),
        f = c.getHours() + c.getMinutes() / 60,
        p = L1(f);
      return {
        powerNow: +(p * R1).toFixed(2),
        voltage: +(p * D1 * 0.82 + 0.3).toFixed(2),
        current: +(p * RC * 0.88 + 0.01).toFixed(2),
        energyToday: 0,
        energyYesterday: null,
        azimuth: +B1(f).toFixed(1),
        elevation: +q1(f).toFixed(1),
        trackingMode: F1(f),
        history: [],
      };
    }),
    l = oe.useCallback(() => {
      const c = new Date(),
        f = c.getHours() + c.getMinutes() / 60;
      (n.current !== null &&
        f < n.current &&
        ((r.current = t.current), (t.current = 0)),
        (n.current = f),
        (e.current = DC(e.current)));
      const p = Math.max(0, L1(f) + e.current),
        v = +(p * R1).toFixed(2),
        h = +(p * D1 * (0.8 + Math.random() * 0.04) + 0.3).toFixed(2),
        m = v > 0.1 ? +(v / Math.max(h, 0.1)).toFixed(2) : 0,
        x = $1 / 36e5;
      ((t.current += v * x),
        r.current === null && (r.current = 38 + Math.random() * 8));
      const _ = LC(c);
      u((w) => {
        const b = [...w.history, { time: _, power: v }].slice(-60);
        return {
          powerNow: v,
          voltage: h,
          current: m,
          energyToday: +t.current.toFixed(1),
          energyYesterday: +r.current.toFixed(1),
          azimuth: +B1(f).toFixed(1),
          elevation: +q1(f).toFixed(1),
          trackingMode: F1(f),
          history: b,
        };
      });
    }, []);
  return (
    oe.useEffect(() => {
      l();
      const c = setInterval(l, $1);
      return () => clearInterval(c);
    }, [l]),
    a
  );
}
function qC({ azimuth: e, elevation: t }) {
  return Q.jsx("header", {
    className: "header",
    id: "header",
    children: Q.jsxs("div", {
      className: "header__inner",
      children: [
        Q.jsxs("div", {
          className: "header__text",
          children: [
            Q.jsx("h1", {
              className: "header__title",
              children: "Seasonal Dual-Axis Solar Tracking System",
            }),
            Q.jsx("p", {
              className: "header__subtitle",
              children: "DQN-Based Adaptive Solar Tracker",
            }),
          ],
        }),
        Q.jsx("div", {
          className: "header__svg-wrap",
          children: Q.jsx(FC, { azimuth: e, elevation: t }),
        }),
      ],
    }),
  });
}
function FC({ azimuth: e = 180, elevation: t = 45 }) {
  const n = ((e - 180) / 90) * 12,
    a = -(t / 65) * 22;
  return Q.jsxs("svg", {
    width: "130",
    height: "120",
    viewBox: "0 0 130 120",
    fill: "none",
    xmlns: "http://www.w3.org/2000/svg",
    "aria-label": `Solar panel illustration — azimuth ${e}°, elevation ${t}°`,
    role: "img",
    children: [
      Q.jsx("circle", {
        cx: "105",
        cy: "22",
        r: "14",
        fill: "#E8A23D",
        opacity: "0.25",
      }),
      Q.jsx("circle", { cx: "105", cy: "22", r: "8", fill: "#E8A23D" }),
      [0, 45, 90, 135, 180, 225, 270, 315].map((u) =>
        Q.jsx(
          "line",
          {
            x1: 105 + Math.cos((u * Math.PI) / 180) * 12,
            y1: 22 + Math.sin((u * Math.PI) / 180) * 12,
            x2: 105 + Math.cos((u * Math.PI) / 180) * 17,
            y2: 22 + Math.sin((u * Math.PI) / 180) * 17,
            stroke: "#E8A23D",
            strokeWidth: "1.5",
            strokeLinecap: "round",
          },
          u,
        ),
      ),
      Q.jsx("rect", {
        x: "20",
        y: "108",
        width: "90",
        height: "4",
        rx: "2",
        fill: "#EFEAE0",
      }),
      Q.jsx("rect", {
        x: "60",
        y: "62",
        width: "6",
        height: "48",
        rx: "2",
        fill: "#1E3A5F",
      }),
      Q.jsx("circle", { cx: "63", cy: "62", r: "4", fill: "#1E3A5F" }),
      Q.jsxs("g", {
        style: {
          transform: `rotate(${n}deg) perspective(200px) rotateX(${a}deg)`,
          transformOrigin: "63px 58px",
          transition: "transform 0.6s ease",
        },
        children: [
          Q.jsx("rect", {
            x: "23",
            y: "42",
            width: "80",
            height: "32",
            rx: "4",
            fill: "#FFFFFF",
            stroke: "#1E3A5F",
            strokeWidth: "2",
          }),
          Q.jsx("line", {
            x1: "43",
            y1: "42",
            x2: "43",
            y2: "74",
            stroke: "#1E3A5F",
            strokeWidth: "0.6",
            opacity: "0.3",
          }),
          Q.jsx("line", {
            x1: "63",
            y1: "42",
            x2: "63",
            y2: "74",
            stroke: "#1E3A5F",
            strokeWidth: "0.6",
            opacity: "0.3",
          }),
          Q.jsx("line", {
            x1: "83",
            y1: "42",
            x2: "83",
            y2: "74",
            stroke: "#1E3A5F",
            strokeWidth: "0.6",
            opacity: "0.3",
          }),
          Q.jsx("line", {
            x1: "23",
            y1: "58",
            x2: "103",
            y2: "58",
            stroke: "#1E3A5F",
            strokeWidth: "0.6",
            opacity: "0.3",
          }),
          Q.jsx("rect", {
            x: "25",
            y: "44",
            width: "18",
            height: "12",
            rx: "1",
            fill: "#1E3A5F",
            opacity: "0.08",
          }),
          Q.jsx("rect", {
            x: "45",
            y: "44",
            width: "18",
            height: "12",
            rx: "1",
            fill: "#1E3A5F",
            opacity: "0.12",
          }),
          Q.jsx("rect", {
            x: "65",
            y: "44",
            width: "18",
            height: "12",
            rx: "1",
            fill: "#1E3A5F",
            opacity: "0.08",
          }),
          Q.jsx("rect", {
            x: "85",
            y: "44",
            width: "16",
            height: "12",
            rx: "1",
            fill: "#1E3A5F",
            opacity: "0.12",
          }),
          Q.jsx("rect", {
            x: "25",
            y: "60",
            width: "18",
            height: "12",
            rx: "1",
            fill: "#1E3A5F",
            opacity: "0.12",
          }),
          Q.jsx("rect", {
            x: "45",
            y: "60",
            width: "18",
            height: "12",
            rx: "1",
            fill: "#1E3A5F",
            opacity: "0.08",
          }),
          Q.jsx("rect", {
            x: "65",
            y: "60",
            width: "18",
            height: "12",
            rx: "1",
            fill: "#1E3A5F",
            opacity: "0.12",
          }),
          Q.jsx("rect", {
            x: "85",
            y: "60",
            width: "16",
            height: "12",
            rx: "1",
            fill: "#1E3A5F",
            opacity: "0.08",
          }),
        ],
      }),
    ],
  });
}
function zC() {
  const [e, t] = oe.useState(new Date());
  oe.useEffect(() => {
    const a = setInterval(() => t(new Date()), 1e3);
    return () => clearInterval(a);
  }, []);
  const r = e.toLocaleDateString("en-IN", {
      weekday: "long",
      year: "numeric",
      month: "long",
      day: "numeric",
    }),
    n = e.toLocaleTimeString("en-IN", {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
      hour12: !0,
    });
  return Q.jsxs("div", {
    className: "card datetime-card",
    id: "datetime-card",
    tabIndex: 0,
    children: [
      Q.jsxs("span", {
        className: "card__label",
        children: [
          Q.jsxs("svg", {
            className: "card__label-icon",
            viewBox: "0 0 16 16",
            fill: "none",
            children: [
              Q.jsx("circle", {
                cx: "8",
                cy: "8",
                r: "6.5",
                stroke: "#1E3A5F",
                strokeWidth: "1.3",
                fill: "none",
              }),
              Q.jsx("path", {
                d: "M8 4v4.5l3 1.5",
                stroke: "#1E3A5F",
                strokeWidth: "1.3",
                strokeLinecap: "round",
                strokeLinejoin: "round",
              }),
            ],
          }),
          "Date & Time",
        ],
      }),
      Q.jsxs("time", {
        className: "datetime-card__value",
        dateTime: e.toISOString(),
        children: [
          Q.jsx("span", { className: "datetime-card__date", children: r }),
          Q.jsx("span", {
            className: "datetime-card__separator",
            children: " · ",
          }),
          Q.jsx("span", { className: "datetime-card__time", children: n }),
        ],
      }),
    ],
  });
}
function UC({
  power: e,
  voltage: t,
  current: r,
  energyToday: n,
  energyYesterday: a,
}) {
  const u = a && a > 0 ? (((n - a) / a) * 100).toFixed(1) : null;
  return Q.jsxs("div", {
    className: "card card--power",
    id: "power-generated-card",
    tabIndex: 0,
    children: [
      Q.jsxs("span", {
        className: "card__label",
        children: [
          Q.jsx("svg", {
            className: "card__label-icon",
            viewBox: "0 0 16 16",
            fill: "none",
            children: Q.jsx("path", {
              d: "M8 1L2 9h5l-1 6 7-8H8l1-6z",
              fill: "#E8A23D",
            }),
          }),
          "Power Generated",
        ],
      }),
      Q.jsxs("div", {
        className: "card__value card__value--amber",
        children: [
          e.toFixed(1),
          Q.jsx("span", { className: "card__unit", children: "W" }),
        ],
      }),
      Q.jsx("p", {
        className: "card__sub",
        children: "Real-time panel output",
      }),
      Q.jsx("div", { className: "power-card-divider" }),
      Q.jsxs("div", {
        className: "vi-row",
        children: [
          Q.jsxs("div", {
            className: "vi-item",
            children: [
              Q.jsx("span", {
                className: "vi-item__label",
                children: "Voltage",
              }),
              Q.jsxs("span", {
                className: "vi-item__value",
                children: [
                  t.toFixed(2),
                  Q.jsx("span", { className: "vi-item__unit", children: "V" }),
                ],
              }),
            ],
          }),
          Q.jsx("div", { className: "vi-divider" }),
          Q.jsxs("div", {
            className: "vi-item",
            children: [
              Q.jsx("span", {
                className: "vi-item__label",
                children: "Current",
              }),
              Q.jsxs("span", {
                className: "vi-item__value",
                children: [
                  r.toFixed(2),
                  Q.jsx("span", { className: "vi-item__unit", children: "A" }),
                ],
              }),
            ],
          }),
        ],
      }),
      Q.jsx("div", { className: "power-card-divider" }),
      Q.jsxs("div", {
        className: "power-card__energy-row",
        children: [
          Q.jsx("span", {
            className: "power-card__energy-label",
            children: "Today:",
          }),
          Q.jsxs("span", {
            className: "power-card__energy-value",
            children: [
              n.toFixed(1),
              Q.jsx("span", { className: "vi-item__unit", children: " Wh" }),
            ],
          }),
          u !== null &&
            Q.jsxs("span", {
              className: `power-card__energy-diff ${Number(u) >= 0 ? "power-card__energy-diff--positive" : ""}`,
              children: [Number(u) >= 0 ? "+" : "", u, "% vs yesterday"],
            }),
        ],
      }),
    ],
  });
}
function WC({ mode: e, azimuth: t, elevation: r }) {
  const n =
      e === "Tracking Sun"
        ? "tracking-mode__dot--active"
        : e === "Repositioning"
          ? "tracking-mode__dot--repositioning"
          : "tracking-mode__dot--parked",
    a = t;
  return Q.jsxs("div", {
    className: "card",
    id: "tracking-card",
    tabIndex: 0,
    children: [
      Q.jsxs("span", {
        className: "card__label",
        children: [
          Q.jsxs("svg", {
            className: "card__label-icon",
            viewBox: "0 0 16 16",
            fill: "none",
            children: [
              Q.jsx("circle", {
                cx: "8",
                cy: "8",
                r: "6",
                stroke: "#1E3A5F",
                strokeWidth: "1.5",
                fill: "none",
              }),
              Q.jsx("circle", { cx: "8", cy: "8", r: "2", fill: "#1E3A5F" }),
            ],
          }),
          "Tracking Status",
        ],
      }),
      Q.jsxs("div", {
        className: "tracking-status",
        children: [
          Q.jsxs("div", {
            className: "tracking-mode",
            children: [
              Q.jsx("span", { className: `tracking-mode__dot ${n}` }),
              e,
            ],
          }),
          Q.jsxs("div", {
            className: "tracking-angles",
            children: [
              Q.jsxs("div", {
                className: "tracking-angles__item",
                children: [
                  Q.jsx("span", {
                    className: "tracking-angles__label",
                    children: "Azimuth",
                  }),
                  Q.jsxs("span", {
                    className: "tracking-angles__value",
                    children: [t.toFixed(1), "°"],
                  }),
                ],
              }),
              Q.jsxs("div", {
                className: "tracking-angles__item",
                children: [
                  Q.jsx("span", {
                    className: "tracking-angles__label",
                    children: "Elevation",
                  }),
                  Q.jsxs("span", {
                    className: "tracking-angles__value",
                    children: [r.toFixed(1), "°"],
                  }),
                ],
              }),
            ],
          }),
          Q.jsxs("svg", {
            className: "compass",
            viewBox: "0 0 56 56",
            "aria-hidden": "true",
            children: [
              Q.jsx("circle", {
                className: "compass__ring",
                cx: "28",
                cy: "28",
                r: "25",
              }),
              Q.jsx("circle", {
                className: "compass__ring",
                cx: "28",
                cy: "28",
                r: "18",
                strokeDasharray: "2 4",
              }),
              Q.jsx("text", {
                className: "compass__label",
                x: "28",
                y: "9",
                textAnchor: "middle",
                children: "N",
              }),
              Q.jsx("text", {
                className: "compass__label",
                x: "28",
                y: "53",
                textAnchor: "middle",
                children: "S",
              }),
              Q.jsx("text", {
                className: "compass__label",
                x: "5",
                y: "31",
                textAnchor: "middle",
                children: "W",
              }),
              Q.jsx("text", {
                className: "compass__label",
                x: "51",
                y: "31",
                textAnchor: "middle",
                children: "E",
              }),
              Q.jsx("polygon", {
                className: "compass__needle",
                points: "28,10 25,28 31,28",
                style: { transform: `rotate(${a}deg)` },
              }),
            ],
          }),
        ],
      }),
    ],
  });
}
function _A(e) {
  var t,
    r,
    n = "";
  if (typeof e == "string" || typeof e == "number") n += e;
  else if (typeof e == "object")
    if (Array.isArray(e)) {
      var a = e.length;
      for (t = 0; t < a; t++)
        e[t] && (r = _A(e[t])) && (n && (n += " "), (n += r));
    } else for (r in e) e[r] && (n && (n += " "), (n += r));
  return n;
}
function Ne() {
  for (var e, t, r = 0, n = "", a = arguments.length; r < a; r++)
    (e = arguments[r]) && (t = _A(e)) && (n && (n += " "), (n += t));
  return n;
}
var md, z1;
function zt() {
  if (z1) return md;
  z1 = 1;
  var e = Array.isArray;
  return ((md = e), md);
}
var gd, U1;
function SA() {
  if (U1) return gd;
  U1 = 1;
  var e = typeof Ml == "object" && Ml && Ml.Object === Object && Ml;
  return ((gd = e), gd);
}
var bd, W1;
function Br() {
  if (W1) return bd;
  W1 = 1;
  var e = SA(),
    t = typeof self == "object" && self && self.Object === Object && self,
    r = e || t || Function("return this")();
  return ((bd = r), bd);
}
var xd, H1;
function yu() {
  if (H1) return xd;
  H1 = 1;
  var e = Br(),
    t = e.Symbol;
  return ((xd = t), xd);
}
var wd, V1;
function HC() {
  if (V1) return wd;
  V1 = 1;
  var e = yu(),
    t = Object.prototype,
    r = t.hasOwnProperty,
    n = t.toString,
    a = e ? e.toStringTag : void 0;
  function u(l) {
    var c = r.call(l, a),
      f = l[a];
    try {
      l[a] = void 0;
      var p = !0;
    } catch {}
    var v = n.call(l);
    return (p && (c ? (l[a] = f) : delete l[a]), v);
  }
  return ((wd = u), wd);
}
var _d, G1;
function VC() {
  if (G1) return _d;
  G1 = 1;
  var e = Object.prototype,
    t = e.toString;
  function r(n) {
    return t.call(n);
  }
  return ((_d = r), _d);
}
var Sd, K1;
function nn() {
  if (K1) return Sd;
  K1 = 1;
  var e = yu(),
    t = HC(),
    r = VC(),
    n = "[object Null]",
    a = "[object Undefined]",
    u = e ? e.toStringTag : void 0;
  function l(c) {
    return c == null
      ? c === void 0
        ? a
        : n
      : u && u in Object(c)
        ? t(c)
        : r(c);
  }
  return ((Sd = l), Sd);
}
var Od, X1;
function an() {
  if (X1) return Od;
  X1 = 1;
  function e(t) {
    return t != null && typeof t == "object";
  }
  return ((Od = e), Od);
}
var Pd, Y1;
function wa() {
  if (Y1) return Pd;
  Y1 = 1;
  var e = nn(),
    t = an(),
    r = "[object Symbol]";
  function n(a) {
    return typeof a == "symbol" || (t(a) && e(a) == r);
  }
  return ((Pd = n), Pd);
}
var Ad, Q1;
function $m() {
  if (Q1) return Ad;
  Q1 = 1;
  var e = zt(),
    t = wa(),
    r = /\.|\[(?:[^[\]]*|(["'])(?:(?!\1)[^\\]|\\.)*?\1)\]/,
    n = /^\w*$/;
  function a(u, l) {
    if (e(u)) return !1;
    var c = typeof u;
    return c == "number" || c == "symbol" || c == "boolean" || u == null || t(u)
      ? !0
      : n.test(u) || !r.test(u) || (l != null && u in Object(l));
  }
  return ((Ad = a), Ad);
}
var Ed, Z1;
function Nn() {
  if (Z1) return Ed;
  Z1 = 1;
  function e(t) {
    var r = typeof t;
    return t != null && (r == "object" || r == "function");
  }
  return ((Ed = e), Ed);
}
var Td, J1;
function Rm() {
  if (J1) return Td;
  J1 = 1;
  var e = nn(),
    t = Nn(),
    r = "[object AsyncFunction]",
    n = "[object Function]",
    a = "[object GeneratorFunction]",
    u = "[object Proxy]";
  function l(c) {
    if (!t(c)) return !1;
    var f = e(c);
    return f == n || f == a || f == r || f == u;
  }
  return ((Td = l), Td);
}
var jd, ex;
function GC() {
  if (ex) return jd;
  ex = 1;
  var e = Br(),
    t = e["__core-js_shared__"];
  return ((jd = t), jd);
}
var kd, tx;
function KC() {
  if (tx) return kd;
  tx = 1;
  var e = GC(),
    t = (function () {
      var n = /[^.]+$/.exec((e && e.keys && e.keys.IE_PROTO) || "");
      return n ? "Symbol(src)_1." + n : "";
    })();
  function r(n) {
    return !!t && t in n;
  }
  return ((kd = r), kd);
}
var Cd, rx;
function OA() {
  if (rx) return Cd;
  rx = 1;
  var e = Function.prototype,
    t = e.toString;
  function r(n) {
    if (n != null) {
      try {
        return t.call(n);
      } catch {}
      try {
        return n + "";
      } catch {}
    }
    return "";
  }
  return ((Cd = r), Cd);
}
var Md, nx;
function XC() {
  if (nx) return Md;
  nx = 1;
  var e = Rm(),
    t = KC(),
    r = Nn(),
    n = OA(),
    a = /[\\^$.*+?()[\]{}|]/g,
    u = /^\[object .+?Constructor\]$/,
    l = Function.prototype,
    c = Object.prototype,
    f = l.toString,
    p = c.hasOwnProperty,
    v = RegExp(
      "^" +
        f
          .call(p)
          .replace(a, "\\$&")
          .replace(
            /hasOwnProperty|(function).*?(?=\\\()| for .+?(?=\\\])/g,
            "$1.*?",
          ) +
        "$",
    );
  function h(m) {
    if (!r(m) || t(m)) return !1;
    var x = e(m) ? v : u;
    return x.test(n(m));
  }
  return ((Md = h), Md);
}
var Id, ix;
function YC() {
  if (ix) return Id;
  ix = 1;
  function e(t, r) {
    return t == null ? void 0 : t[r];
  }
  return ((Id = e), Id);
}
var Nd, ax;
function pi() {
  if (ax) return Nd;
  ax = 1;
  var e = XC(),
    t = YC();
  function r(n, a) {
    var u = t(n, a);
    return e(u) ? u : void 0;
  }
  return ((Nd = r), Nd);
}
var $d, ox;
function Ws() {
  if (ox) return $d;
  ox = 1;
  var e = pi(),
    t = e(Object, "create");
  return (($d = t), $d);
}
var Rd, ux;
function QC() {
  if (ux) return Rd;
  ux = 1;
  var e = Ws();
  function t() {
    ((this.__data__ = e ? e(null) : {}), (this.size = 0));
  }
  return ((Rd = t), Rd);
}
var Dd, lx;
function ZC() {
  if (lx) return Dd;
  lx = 1;
  function e(t) {
    var r = this.has(t) && delete this.__data__[t];
    return ((this.size -= r ? 1 : 0), r);
  }
  return ((Dd = e), Dd);
}
var Ld, sx;
function JC() {
  if (sx) return Ld;
  sx = 1;
  var e = Ws(),
    t = "__lodash_hash_undefined__",
    r = Object.prototype,
    n = r.hasOwnProperty;
  function a(u) {
    var l = this.__data__;
    if (e) {
      var c = l[u];
      return c === t ? void 0 : c;
    }
    return n.call(l, u) ? l[u] : void 0;
  }
  return ((Ld = a), Ld);
}
var Bd, cx;
function eM() {
  if (cx) return Bd;
  cx = 1;
  var e = Ws(),
    t = Object.prototype,
    r = t.hasOwnProperty;
  function n(a) {
    var u = this.__data__;
    return e ? u[a] !== void 0 : r.call(u, a);
  }
  return ((Bd = n), Bd);
}
var qd, fx;
function tM() {
  if (fx) return qd;
  fx = 1;
  var e = Ws(),
    t = "__lodash_hash_undefined__";
  function r(n, a) {
    var u = this.__data__;
    return (
      (this.size += this.has(n) ? 0 : 1),
      (u[n] = e && a === void 0 ? t : a),
      this
    );
  }
  return ((qd = r), qd);
}
var Fd, dx;
function rM() {
  if (dx) return Fd;
  dx = 1;
  var e = QC(),
    t = ZC(),
    r = JC(),
    n = eM(),
    a = tM();
  function u(l) {
    var c = -1,
      f = l == null ? 0 : l.length;
    for (this.clear(); ++c < f; ) {
      var p = l[c];
      this.set(p[0], p[1]);
    }
  }
  return (
    (u.prototype.clear = e),
    (u.prototype.delete = t),
    (u.prototype.get = r),
    (u.prototype.has = n),
    (u.prototype.set = a),
    (Fd = u),
    Fd
  );
}
var zd, px;
function nM() {
  if (px) return zd;
  px = 1;
  function e() {
    ((this.__data__ = []), (this.size = 0));
  }
  return ((zd = e), zd);
}
var Ud, hx;
function Dm() {
  if (hx) return Ud;
  hx = 1;
  function e(t, r) {
    return t === r || (t !== t && r !== r);
  }
  return ((Ud = e), Ud);
}
var Wd, vx;
function Hs() {
  if (vx) return Wd;
  vx = 1;
  var e = Dm();
  function t(r, n) {
    for (var a = r.length; a--; ) if (e(r[a][0], n)) return a;
    return -1;
  }
  return ((Wd = t), Wd);
}
var Hd, yx;
function iM() {
  if (yx) return Hd;
  yx = 1;
  var e = Hs(),
    t = Array.prototype,
    r = t.splice;
  function n(a) {
    var u = this.__data__,
      l = e(u, a);
    if (l < 0) return !1;
    var c = u.length - 1;
    return (l == c ? u.pop() : r.call(u, l, 1), --this.size, !0);
  }
  return ((Hd = n), Hd);
}
var Vd, mx;
function aM() {
  if (mx) return Vd;
  mx = 1;
  var e = Hs();
  function t(r) {
    var n = this.__data__,
      a = e(n, r);
    return a < 0 ? void 0 : n[a][1];
  }
  return ((Vd = t), Vd);
}
var Gd, gx;
function oM() {
  if (gx) return Gd;
  gx = 1;
  var e = Hs();
  function t(r) {
    return e(this.__data__, r) > -1;
  }
  return ((Gd = t), Gd);
}
var Kd, bx;
function uM() {
  if (bx) return Kd;
  bx = 1;
  var e = Hs();
  function t(r, n) {
    var a = this.__data__,
      u = e(a, r);
    return (u < 0 ? (++this.size, a.push([r, n])) : (a[u][1] = n), this);
  }
  return ((Kd = t), Kd);
}
var Xd, xx;
function Vs() {
  if (xx) return Xd;
  xx = 1;
  var e = nM(),
    t = iM(),
    r = aM(),
    n = oM(),
    a = uM();
  function u(l) {
    var c = -1,
      f = l == null ? 0 : l.length;
    for (this.clear(); ++c < f; ) {
      var p = l[c];
      this.set(p[0], p[1]);
    }
  }
  return (
    (u.prototype.clear = e),
    (u.prototype.delete = t),
    (u.prototype.get = r),
    (u.prototype.has = n),
    (u.prototype.set = a),
    (Xd = u),
    Xd
  );
}
var Yd, wx;
function Lm() {
  if (wx) return Yd;
  wx = 1;
  var e = pi(),
    t = Br(),
    r = e(t, "Map");
  return ((Yd = r), Yd);
}
var Qd, _x;
function lM() {
  if (_x) return Qd;
  _x = 1;
  var e = rM(),
    t = Vs(),
    r = Lm();
  function n() {
    ((this.size = 0),
      (this.__data__ = {
        hash: new e(),
        map: new (r || t)(),
        string: new e(),
      }));
  }
  return ((Qd = n), Qd);
}
var Zd, Sx;
function sM() {
  if (Sx) return Zd;
  Sx = 1;
  function e(t) {
    var r = typeof t;
    return r == "string" || r == "number" || r == "symbol" || r == "boolean"
      ? t !== "__proto__"
      : t === null;
  }
  return ((Zd = e), Zd);
}
var Jd, Ox;
function Gs() {
  if (Ox) return Jd;
  Ox = 1;
  var e = sM();
  function t(r, n) {
    var a = r.__data__;
    return e(n) ? a[typeof n == "string" ? "string" : "hash"] : a.map;
  }
  return ((Jd = t), Jd);
}
var ep, Px;
function cM() {
  if (Px) return ep;
  Px = 1;
  var e = Gs();
  function t(r) {
    var n = e(this, r).delete(r);
    return ((this.size -= n ? 1 : 0), n);
  }
  return ((ep = t), ep);
}
var tp, Ax;
function fM() {
  if (Ax) return tp;
  Ax = 1;
  var e = Gs();
  function t(r) {
    return e(this, r).get(r);
  }
  return ((tp = t), tp);
}
var rp, Ex;
function dM() {
  if (Ex) return rp;
  Ex = 1;
  var e = Gs();
  function t(r) {
    return e(this, r).has(r);
  }
  return ((rp = t), rp);
}
var np, Tx;
function pM() {
  if (Tx) return np;
  Tx = 1;
  var e = Gs();
  function t(r, n) {
    var a = e(this, r),
      u = a.size;
    return (a.set(r, n), (this.size += a.size == u ? 0 : 1), this);
  }
  return ((np = t), np);
}
var ip, jx;
function Bm() {
  if (jx) return ip;
  jx = 1;
  var e = lM(),
    t = cM(),
    r = fM(),
    n = dM(),
    a = pM();
  function u(l) {
    var c = -1,
      f = l == null ? 0 : l.length;
    for (this.clear(); ++c < f; ) {
      var p = l[c];
      this.set(p[0], p[1]);
    }
  }
  return (
    (u.prototype.clear = e),
    (u.prototype.delete = t),
    (u.prototype.get = r),
    (u.prototype.has = n),
    (u.prototype.set = a),
    (ip = u),
    ip
  );
}
var ap, kx;
function PA() {
  if (kx) return ap;
  kx = 1;
  var e = Bm(),
    t = "Expected a function";
  function r(n, a) {
    if (typeof n != "function" || (a != null && typeof a != "function"))
      throw new TypeError(t);
    var u = function () {
      var l = arguments,
        c = a ? a.apply(this, l) : l[0],
        f = u.cache;
      if (f.has(c)) return f.get(c);
      var p = n.apply(this, l);
      return ((u.cache = f.set(c, p) || f), p);
    };
    return ((u.cache = new (r.Cache || e)()), u);
  }
  return ((r.Cache = e), (ap = r), ap);
}
var op, Cx;
function hM() {
  if (Cx) return op;
  Cx = 1;
  var e = PA(),
    t = 500;
  function r(n) {
    var a = e(n, function (l) {
        return (u.size === t && u.clear(), l);
      }),
      u = a.cache;
    return a;
  }
  return ((op = r), op);
}
var up, Mx;
function vM() {
  if (Mx) return up;
  Mx = 1;
  var e = hM(),
    t =
      /[^.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|$))/g,
    r = /\\(\\)?/g,
    n = e(function (a) {
      var u = [];
      return (
        a.charCodeAt(0) === 46 && u.push(""),
        a.replace(t, function (l, c, f, p) {
          u.push(f ? p.replace(r, "$1") : c || l);
        }),
        u
      );
    });
  return ((up = n), up);
}
var lp, Ix;
function qm() {
  if (Ix) return lp;
  Ix = 1;
  function e(t, r) {
    for (var n = -1, a = t == null ? 0 : t.length, u = Array(a); ++n < a; )
      u[n] = r(t[n], n, t);
    return u;
  }
  return ((lp = e), lp);
}
var sp, Nx;
function yM() {
  if (Nx) return sp;
  Nx = 1;
  var e = yu(),
    t = qm(),
    r = zt(),
    n = wa(),
    a = e ? e.prototype : void 0,
    u = a ? a.toString : void 0;
  function l(c) {
    if (typeof c == "string") return c;
    if (r(c)) return t(c, l) + "";
    if (n(c)) return u ? u.call(c) : "";
    var f = c + "";
    return f == "0" && 1 / c == -1 / 0 ? "-0" : f;
  }
  return ((sp = l), sp);
}
var cp, $x;
function AA() {
  if ($x) return cp;
  $x = 1;
  var e = yM();
  function t(r) {
    return r == null ? "" : e(r);
  }
  return ((cp = t), cp);
}
var fp, Rx;
function EA() {
  if (Rx) return fp;
  Rx = 1;
  var e = zt(),
    t = $m(),
    r = vM(),
    n = AA();
  function a(u, l) {
    return e(u) ? u : t(u, l) ? [u] : r(n(u));
  }
  return ((fp = a), fp);
}
var dp, Dx;
function Ks() {
  if (Dx) return dp;
  Dx = 1;
  var e = wa();
  function t(r) {
    if (typeof r == "string" || e(r)) return r;
    var n = r + "";
    return n == "0" && 1 / r == -1 / 0 ? "-0" : n;
  }
  return ((dp = t), dp);
}
var pp, Lx;
function Fm() {
  if (Lx) return pp;
  Lx = 1;
  var e = EA(),
    t = Ks();
  function r(n, a) {
    a = e(a, n);
    for (var u = 0, l = a.length; n != null && u < l; ) n = n[t(a[u++])];
    return u && u == l ? n : void 0;
  }
  return ((pp = r), pp);
}
var hp, Bx;
function TA() {
  if (Bx) return hp;
  Bx = 1;
  var e = Fm();
  function t(r, n, a) {
    var u = r == null ? void 0 : e(r, n);
    return u === void 0 ? a : u;
  }
  return ((hp = t), hp);
}
var mM = TA();
const lr = qe(mM);
var vp, qx;
function gM() {
  if (qx) return vp;
  qx = 1;
  function e(t) {
    return t == null;
  }
  return ((vp = e), vp);
}
var bM = gM();
const ke = qe(bM);
var yp, Fx;
function xM() {
  if (Fx) return yp;
  Fx = 1;
  var e = nn(),
    t = zt(),
    r = an(),
    n = "[object String]";
  function a(u) {
    return typeof u == "string" || (!t(u) && r(u) && e(u) == n);
  }
  return ((yp = a), yp);
}
var wM = xM();
const li = qe(wM);
var _M = Rm();
const Ae = qe(_M);
var SM = Nn();
const _a = qe(SM);
var mp = { exports: {} },
  Re = {};
/**
 * @license React
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var zx;
function OM() {
  if (zx) return Re;
  zx = 1;
  var e = Symbol.for("react.element"),
    t = Symbol.for("react.portal"),
    r = Symbol.for("react.fragment"),
    n = Symbol.for("react.strict_mode"),
    a = Symbol.for("react.profiler"),
    u = Symbol.for("react.provider"),
    l = Symbol.for("react.context"),
    c = Symbol.for("react.server_context"),
    f = Symbol.for("react.forward_ref"),
    p = Symbol.for("react.suspense"),
    v = Symbol.for("react.suspense_list"),
    h = Symbol.for("react.memo"),
    m = Symbol.for("react.lazy"),
    x = Symbol.for("react.offscreen"),
    _;
  _ = Symbol.for("react.module.reference");
  function w(b) {
    if (typeof b == "object" && b !== null) {
      var A = b.$$typeof;
      switch (A) {
        case e:
          switch (((b = b.type), b)) {
            case r:
            case a:
            case n:
            case p:
            case v:
              return b;
            default:
              switch (((b = b && b.$$typeof), b)) {
                case c:
                case l:
                case f:
                case m:
                case h:
                case u:
                  return b;
                default:
                  return A;
              }
          }
        case t:
          return A;
      }
    }
  }
  return (
    (Re.ContextConsumer = l),
    (Re.ContextProvider = u),
    (Re.Element = e),
    (Re.ForwardRef = f),
    (Re.Fragment = r),
    (Re.Lazy = m),
    (Re.Memo = h),
    (Re.Portal = t),
    (Re.Profiler = a),
    (Re.StrictMode = n),
    (Re.Suspense = p),
    (Re.SuspenseList = v),
    (Re.isAsyncMode = function () {
      return !1;
    }),
    (Re.isConcurrentMode = function () {
      return !1;
    }),
    (Re.isContextConsumer = function (b) {
      return w(b) === l;
    }),
    (Re.isContextProvider = function (b) {
      return w(b) === u;
    }),
    (Re.isElement = function (b) {
      return typeof b == "object" && b !== null && b.$$typeof === e;
    }),
    (Re.isForwardRef = function (b) {
      return w(b) === f;
    }),
    (Re.isFragment = function (b) {
      return w(b) === r;
    }),
    (Re.isLazy = function (b) {
      return w(b) === m;
    }),
    (Re.isMemo = function (b) {
      return w(b) === h;
    }),
    (Re.isPortal = function (b) {
      return w(b) === t;
    }),
    (Re.isProfiler = function (b) {
      return w(b) === a;
    }),
    (Re.isStrictMode = function (b) {
      return w(b) === n;
    }),
    (Re.isSuspense = function (b) {
      return w(b) === p;
    }),
    (Re.isSuspenseList = function (b) {
      return w(b) === v;
    }),
    (Re.isValidElementType = function (b) {
      return (
        typeof b == "string" ||
        typeof b == "function" ||
        b === r ||
        b === a ||
        b === n ||
        b === p ||
        b === v ||
        b === x ||
        (typeof b == "object" &&
          b !== null &&
          (b.$$typeof === m ||
            b.$$typeof === h ||
            b.$$typeof === u ||
            b.$$typeof === l ||
            b.$$typeof === f ||
            b.$$typeof === _ ||
            b.getModuleId !== void 0))
      );
    }),
    (Re.typeOf = w),
    Re
  );
}
var Ux;
function PM() {
  return (Ux || ((Ux = 1), (mp.exports = OM())), mp.exports);
}
var AM = PM(),
  gp,
  Wx;
function jA() {
  if (Wx) return gp;
  Wx = 1;
  var e = nn(),
    t = an(),
    r = "[object Number]";
  function n(a) {
    return typeof a == "number" || (t(a) && e(a) == r);
  }
  return ((gp = n), gp);
}
var bp, Hx;
function EM() {
  if (Hx) return bp;
  Hx = 1;
  var e = jA();
  function t(r) {
    return e(r) && r != +r;
  }
  return ((bp = t), bp);
}
var TM = EM();
const Sa = qe(TM);
var jM = jA();
const kM = qe(jM);
var Sr = function (t) {
    return t === 0 ? 0 : t > 0 ? 1 : -1;
  },
  my = function (t) {
    return li(t) && t.indexOf("%") === t.length - 1;
  },
  le = function (t) {
    return kM(t) && !Sa(t);
  },
  CM = function (t) {
    return ke(t);
  },
  dt = function (t) {
    return le(t) || li(t);
  },
  MM = 0,
  mu = function (t) {
    var r = ++MM;
    return "".concat(t || "").concat(r);
  },
  si = function (t, r) {
    var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 0,
      a = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
    if (!le(t) && !li(t)) return n;
    var u;
    if (my(t)) {
      var l = t.indexOf("%");
      u = (r * parseFloat(t.slice(0, l))) / 100;
    } else u = +t;
    return (Sa(u) && (u = n), a && u > r && (u = r), u);
  },
  Tn = function (t) {
    if (!t) return null;
    var r = Object.keys(t);
    return r && r.length ? t[r[0]] : null;
  },
  IM = function (t) {
    if (!Array.isArray(t)) return !1;
    for (var r = t.length, n = {}, a = 0; a < r; a++)
      if (!n[t[a]]) n[t[a]] = !0;
      else return !0;
    return !1;
  },
  or = function (t, r) {
    return le(t) && le(r)
      ? function (n) {
          return t + n * (r - t);
        }
      : function () {
          return r;
        };
  };
function Vl(e, t, r) {
  return !e || !e.length
    ? null
    : e.find(function (n) {
        return n && (typeof t == "function" ? t(n) : lr(n, t)) === r;
      });
}
var NM = function (t, r) {
  return le(t) && le(r)
    ? t - r
    : li(t) && li(r)
      ? t.localeCompare(r)
      : t instanceof Date && r instanceof Date
        ? t.getTime() - r.getTime()
        : String(t).localeCompare(String(r));
};
function Ki(e, t) {
  for (var r in e)
    if (
      {}.hasOwnProperty.call(e, r) &&
      (!{}.hasOwnProperty.call(t, r) || e[r] !== t[r])
    )
      return !1;
  for (var n in t)
    if ({}.hasOwnProperty.call(t, n) && !{}.hasOwnProperty.call(e, n))
      return !1;
  return !0;
}
function gy(e) {
  "@babel/helpers - typeof";
  return (
    (gy =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    gy(e)
  );
}
var $M = ["viewBox", "children"],
  RM = [
    "aria-activedescendant",
    "aria-atomic",
    "aria-autocomplete",
    "aria-busy",
    "aria-checked",
    "aria-colcount",
    "aria-colindex",
    "aria-colspan",
    "aria-controls",
    "aria-current",
    "aria-describedby",
    "aria-details",
    "aria-disabled",
    "aria-errormessage",
    "aria-expanded",
    "aria-flowto",
    "aria-haspopup",
    "aria-hidden",
    "aria-invalid",
    "aria-keyshortcuts",
    "aria-label",
    "aria-labelledby",
    "aria-level",
    "aria-live",
    "aria-modal",
    "aria-multiline",
    "aria-multiselectable",
    "aria-orientation",
    "aria-owns",
    "aria-placeholder",
    "aria-posinset",
    "aria-pressed",
    "aria-readonly",
    "aria-relevant",
    "aria-required",
    "aria-roledescription",
    "aria-rowcount",
    "aria-rowindex",
    "aria-rowspan",
    "aria-selected",
    "aria-setsize",
    "aria-sort",
    "aria-valuemax",
    "aria-valuemin",
    "aria-valuenow",
    "aria-valuetext",
    "className",
    "color",
    "height",
    "id",
    "lang",
    "max",
    "media",
    "method",
    "min",
    "name",
    "style",
    "target",
    "width",
    "role",
    "tabIndex",
    "accentHeight",
    "accumulate",
    "additive",
    "alignmentBaseline",
    "allowReorder",
    "alphabetic",
    "amplitude",
    "arabicForm",
    "ascent",
    "attributeName",
    "attributeType",
    "autoReverse",
    "azimuth",
    "baseFrequency",
    "baselineShift",
    "baseProfile",
    "bbox",
    "begin",
    "bias",
    "by",
    "calcMode",
    "capHeight",
    "clip",
    "clipPath",
    "clipPathUnits",
    "clipRule",
    "colorInterpolation",
    "colorInterpolationFilters",
    "colorProfile",
    "colorRendering",
    "contentScriptType",
    "contentStyleType",
    "cursor",
    "cx",
    "cy",
    "d",
    "decelerate",
    "descent",
    "diffuseConstant",
    "direction",
    "display",
    "divisor",
    "dominantBaseline",
    "dur",
    "dx",
    "dy",
    "edgeMode",
    "elevation",
    "enableBackground",
    "end",
    "exponent",
    "externalResourcesRequired",
    "fill",
    "fillOpacity",
    "fillRule",
    "filter",
    "filterRes",
    "filterUnits",
    "floodColor",
    "floodOpacity",
    "focusable",
    "fontFamily",
    "fontSize",
    "fontSizeAdjust",
    "fontStretch",
    "fontStyle",
    "fontVariant",
    "fontWeight",
    "format",
    "from",
    "fx",
    "fy",
    "g1",
    "g2",
    "glyphName",
    "glyphOrientationHorizontal",
    "glyphOrientationVertical",
    "glyphRef",
    "gradientTransform",
    "gradientUnits",
    "hanging",
    "horizAdvX",
    "horizOriginX",
    "href",
    "ideographic",
    "imageRendering",
    "in2",
    "in",
    "intercept",
    "k1",
    "k2",
    "k3",
    "k4",
    "k",
    "kernelMatrix",
    "kernelUnitLength",
    "kerning",
    "keyPoints",
    "keySplines",
    "keyTimes",
    "lengthAdjust",
    "letterSpacing",
    "lightingColor",
    "limitingConeAngle",
    "local",
    "markerEnd",
    "markerHeight",
    "markerMid",
    "markerStart",
    "markerUnits",
    "markerWidth",
    "mask",
    "maskContentUnits",
    "maskUnits",
    "mathematical",
    "mode",
    "numOctaves",
    "offset",
    "opacity",
    "operator",
    "order",
    "orient",
    "orientation",
    "origin",
    "overflow",
    "overlinePosition",
    "overlineThickness",
    "paintOrder",
    "panose1",
    "pathLength",
    "patternContentUnits",
    "patternTransform",
    "patternUnits",
    "pointerEvents",
    "pointsAtX",
    "pointsAtY",
    "pointsAtZ",
    "preserveAlpha",
    "preserveAspectRatio",
    "primitiveUnits",
    "r",
    "radius",
    "refX",
    "refY",
    "renderingIntent",
    "repeatCount",
    "repeatDur",
    "requiredExtensions",
    "requiredFeatures",
    "restart",
    "result",
    "rotate",
    "rx",
    "ry",
    "seed",
    "shapeRendering",
    "slope",
    "spacing",
    "specularConstant",
    "specularExponent",
    "speed",
    "spreadMethod",
    "startOffset",
    "stdDeviation",
    "stemh",
    "stemv",
    "stitchTiles",
    "stopColor",
    "stopOpacity",
    "strikethroughPosition",
    "strikethroughThickness",
    "string",
    "stroke",
    "strokeDasharray",
    "strokeDashoffset",
    "strokeLinecap",
    "strokeLinejoin",
    "strokeMiterlimit",
    "strokeOpacity",
    "strokeWidth",
    "surfaceScale",
    "systemLanguage",
    "tableValues",
    "targetX",
    "targetY",
    "textAnchor",
    "textDecoration",
    "textLength",
    "textRendering",
    "to",
    "transform",
    "u1",
    "u2",
    "underlinePosition",
    "underlineThickness",
    "unicode",
    "unicodeBidi",
    "unicodeRange",
    "unitsPerEm",
    "vAlphabetic",
    "values",
    "vectorEffect",
    "version",
    "vertAdvY",
    "vertOriginX",
    "vertOriginY",
    "vHanging",
    "vIdeographic",
    "viewTarget",
    "visibility",
    "vMathematical",
    "widths",
    "wordSpacing",
    "writingMode",
    "x1",
    "x2",
    "x",
    "xChannelSelector",
    "xHeight",
    "xlinkActuate",
    "xlinkArcrole",
    "xlinkHref",
    "xlinkRole",
    "xlinkShow",
    "xlinkTitle",
    "xlinkType",
    "xmlBase",
    "xmlLang",
    "xmlns",
    "xmlnsXlink",
    "xmlSpace",
    "y1",
    "y2",
    "y",
    "yChannelSelector",
    "z",
    "zoomAndPan",
    "ref",
    "key",
    "angle",
  ],
  Vx = ["points", "pathLength"],
  xp = { svg: $M, polygon: Vx, polyline: Vx },
  zm = [
    "dangerouslySetInnerHTML",
    "onCopy",
    "onCopyCapture",
    "onCut",
    "onCutCapture",
    "onPaste",
    "onPasteCapture",
    "onCompositionEnd",
    "onCompositionEndCapture",
    "onCompositionStart",
    "onCompositionStartCapture",
    "onCompositionUpdate",
    "onCompositionUpdateCapture",
    "onFocus",
    "onFocusCapture",
    "onBlur",
    "onBlurCapture",
    "onChange",
    "onChangeCapture",
    "onBeforeInput",
    "onBeforeInputCapture",
    "onInput",
    "onInputCapture",
    "onReset",
    "onResetCapture",
    "onSubmit",
    "onSubmitCapture",
    "onInvalid",
    "onInvalidCapture",
    "onLoad",
    "onLoadCapture",
    "onError",
    "onErrorCapture",
    "onKeyDown",
    "onKeyDownCapture",
    "onKeyPress",
    "onKeyPressCapture",
    "onKeyUp",
    "onKeyUpCapture",
    "onAbort",
    "onAbortCapture",
    "onCanPlay",
    "onCanPlayCapture",
    "onCanPlayThrough",
    "onCanPlayThroughCapture",
    "onDurationChange",
    "onDurationChangeCapture",
    "onEmptied",
    "onEmptiedCapture",
    "onEncrypted",
    "onEncryptedCapture",
    "onEnded",
    "onEndedCapture",
    "onLoadedData",
    "onLoadedDataCapture",
    "onLoadedMetadata",
    "onLoadedMetadataCapture",
    "onLoadStart",
    "onLoadStartCapture",
    "onPause",
    "onPauseCapture",
    "onPlay",
    "onPlayCapture",
    "onPlaying",
    "onPlayingCapture",
    "onProgress",
    "onProgressCapture",
    "onRateChange",
    "onRateChangeCapture",
    "onSeeked",
    "onSeekedCapture",
    "onSeeking",
    "onSeekingCapture",
    "onStalled",
    "onStalledCapture",
    "onSuspend",
    "onSuspendCapture",
    "onTimeUpdate",
    "onTimeUpdateCapture",
    "onVolumeChange",
    "onVolumeChangeCapture",
    "onWaiting",
    "onWaitingCapture",
    "onAuxClick",
    "onAuxClickCapture",
    "onClick",
    "onClickCapture",
    "onContextMenu",
    "onContextMenuCapture",
    "onDoubleClick",
    "onDoubleClickCapture",
    "onDrag",
    "onDragCapture",
    "onDragEnd",
    "onDragEndCapture",
    "onDragEnter",
    "onDragEnterCapture",
    "onDragExit",
    "onDragExitCapture",
    "onDragLeave",
    "onDragLeaveCapture",
    "onDragOver",
    "onDragOverCapture",
    "onDragStart",
    "onDragStartCapture",
    "onDrop",
    "onDropCapture",
    "onMouseDown",
    "onMouseDownCapture",
    "onMouseEnter",
    "onMouseLeave",
    "onMouseMove",
    "onMouseMoveCapture",
    "onMouseOut",
    "onMouseOutCapture",
    "onMouseOver",
    "onMouseOverCapture",
    "onMouseUp",
    "onMouseUpCapture",
    "onSelect",
    "onSelectCapture",
    "onTouchCancel",
    "onTouchCancelCapture",
    "onTouchEnd",
    "onTouchEndCapture",
    "onTouchMove",
    "onTouchMoveCapture",
    "onTouchStart",
    "onTouchStartCapture",
    "onPointerDown",
    "onPointerDownCapture",
    "onPointerMove",
    "onPointerMoveCapture",
    "onPointerUp",
    "onPointerUpCapture",
    "onPointerCancel",
    "onPointerCancelCapture",
    "onPointerEnter",
    "onPointerEnterCapture",
    "onPointerLeave",
    "onPointerLeaveCapture",
    "onPointerOver",
    "onPointerOverCapture",
    "onPointerOut",
    "onPointerOutCapture",
    "onGotPointerCapture",
    "onGotPointerCaptureCapture",
    "onLostPointerCapture",
    "onLostPointerCaptureCapture",
    "onScroll",
    "onScrollCapture",
    "onWheel",
    "onWheelCapture",
    "onAnimationStart",
    "onAnimationStartCapture",
    "onAnimationEnd",
    "onAnimationEndCapture",
    "onAnimationIteration",
    "onAnimationIterationCapture",
    "onTransitionEnd",
    "onTransitionEndCapture",
  ],
  Gl = function (t, r) {
    if (!t || typeof t == "function" || typeof t == "boolean") return null;
    var n = t;
    if ((oe.isValidElement(t) && (n = t.props), !_a(n))) return null;
    var a = {};
    return (
      Object.keys(n).forEach(function (u) {
        zm.includes(u) &&
          (a[u] =
            r ||
            function (l) {
              return n[u](n, l);
            });
      }),
      a
    );
  },
  DM = function (t, r, n) {
    return function (a) {
      return (t(r, n, a), null);
    };
  },
  Kl = function (t, r, n) {
    if (!_a(t) || gy(t) !== "object") return null;
    var a = null;
    return (
      Object.keys(t).forEach(function (u) {
        var l = t[u];
        zm.includes(u) &&
          typeof l == "function" &&
          (a || (a = {}), (a[u] = DM(l, r, n)));
      }),
      a
    );
  },
  LM = ["children"],
  BM = ["children"];
function Gx(e, t) {
  if (e == null) return {};
  var r = qM(e, t),
    n,
    a;
  if (Object.getOwnPropertySymbols) {
    var u = Object.getOwnPropertySymbols(e);
    for (a = 0; a < u.length; a++)
      ((n = u[a]),
        !(t.indexOf(n) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, n) &&
          (r[n] = e[n]));
  }
  return r;
}
function qM(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
function by(e) {
  "@babel/helpers - typeof";
  return (
    (by =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    by(e)
  );
}
var Kx = {
    click: "onClick",
    mousedown: "onMouseDown",
    mouseup: "onMouseUp",
    mouseover: "onMouseOver",
    mousemove: "onMouseMove",
    mouseout: "onMouseOut",
    mouseenter: "onMouseEnter",
    mouseleave: "onMouseLeave",
    touchcancel: "onTouchCancel",
    touchend: "onTouchEnd",
    touchmove: "onTouchMove",
    touchstart: "onTouchStart",
    contextmenu: "onContextMenu",
    dblclick: "onDoubleClick",
  },
  Cn = function (t) {
    return typeof t == "string"
      ? t
      : t
        ? t.displayName || t.name || "Component"
        : "";
  },
  Xx = null,
  wp = null,
  Um = function e(t) {
    if (t === Xx && Array.isArray(wp)) return wp;
    var r = [];
    return (
      oe.Children.forEach(t, function (n) {
        ke(n) ||
          (AM.isFragment(n) ? (r = r.concat(e(n.props.children))) : r.push(n));
      }),
      (wp = r),
      (Xx = t),
      r
    );
  };
function Or(e, t) {
  var r = [],
    n = [];
  return (
    Array.isArray(t)
      ? (n = t.map(function (a) {
          return Cn(a);
        }))
      : (n = [Cn(t)]),
    Um(e).forEach(function (a) {
      var u = lr(a, "type.displayName") || lr(a, "type.name");
      n.indexOf(u) !== -1 && r.push(a);
    }),
    r
  );
}
function Kt(e, t) {
  var r = Or(e, t);
  return r && r[0];
}
var Yx = function (t) {
    if (!t || !t.props) return !1;
    var r = t.props,
      n = r.width,
      a = r.height;
    return !(!le(n) || n <= 0 || !le(a) || a <= 0);
  },
  FM = [
    "a",
    "altGlyph",
    "altGlyphDef",
    "altGlyphItem",
    "animate",
    "animateColor",
    "animateMotion",
    "animateTransform",
    "circle",
    "clipPath",
    "color-profile",
    "cursor",
    "defs",
    "desc",
    "ellipse",
    "feBlend",
    "feColormatrix",
    "feComponentTransfer",
    "feComposite",
    "feConvolveMatrix",
    "feDiffuseLighting",
    "feDisplacementMap",
    "feDistantLight",
    "feFlood",
    "feFuncA",
    "feFuncB",
    "feFuncG",
    "feFuncR",
    "feGaussianBlur",
    "feImage",
    "feMerge",
    "feMergeNode",
    "feMorphology",
    "feOffset",
    "fePointLight",
    "feSpecularLighting",
    "feSpotLight",
    "feTile",
    "feTurbulence",
    "filter",
    "font",
    "font-face",
    "font-face-format",
    "font-face-name",
    "font-face-url",
    "foreignObject",
    "g",
    "glyph",
    "glyphRef",
    "hkern",
    "image",
    "line",
    "lineGradient",
    "marker",
    "mask",
    "metadata",
    "missing-glyph",
    "mpath",
    "path",
    "pattern",
    "polygon",
    "polyline",
    "radialGradient",
    "rect",
    "script",
    "set",
    "stop",
    "style",
    "svg",
    "switch",
    "symbol",
    "text",
    "textPath",
    "title",
    "tref",
    "tspan",
    "use",
    "view",
    "vkern",
  ],
  zM = function (t) {
    return t && t.type && li(t.type) && FM.indexOf(t.type) >= 0;
  },
  UM = function (t) {
    return t && by(t) === "object" && "clipDot" in t;
  },
  WM = function (t, r, n, a) {
    var u,
      l = (u = xp == null ? void 0 : xp[a]) !== null && u !== void 0 ? u : [];
    return (
      r.startsWith("data-") ||
      (!Ae(t) && ((a && l.includes(r)) || RM.includes(r))) ||
      (n && zm.includes(r))
    );
  },
  je = function (t, r, n) {
    if (!t || typeof t == "function" || typeof t == "boolean") return null;
    var a = t;
    if ((oe.isValidElement(t) && (a = t.props), !_a(a))) return null;
    var u = {};
    return (
      Object.keys(a).forEach(function (l) {
        var c;
        WM((c = a) === null || c === void 0 ? void 0 : c[l], l, r, n) &&
          (u[l] = a[l]);
      }),
      u
    );
  },
  xy = function e(t, r) {
    if (t === r) return !0;
    var n = oe.Children.count(t);
    if (n !== oe.Children.count(r)) return !1;
    if (n === 0) return !0;
    if (n === 1)
      return Qx(Array.isArray(t) ? t[0] : t, Array.isArray(r) ? r[0] : r);
    for (var a = 0; a < n; a++) {
      var u = t[a],
        l = r[a];
      if (Array.isArray(u) || Array.isArray(l)) {
        if (!e(u, l)) return !1;
      } else if (!Qx(u, l)) return !1;
    }
    return !0;
  },
  Qx = function (t, r) {
    if (ke(t) && ke(r)) return !0;
    if (!ke(t) && !ke(r)) {
      var n = t.props || {},
        a = n.children,
        u = Gx(n, LM),
        l = r.props || {},
        c = l.children,
        f = Gx(l, BM);
      return a && c ? Ki(u, f) && xy(a, c) : !a && !c ? Ki(u, f) : !1;
    }
    return !1;
  },
  Zx = function (t, r) {
    var n = [],
      a = {};
    return (
      Um(t).forEach(function (u, l) {
        if (zM(u)) n.push(u);
        else if (u) {
          var c = Cn(u.type),
            f = r[c] || {},
            p = f.handler,
            v = f.once;
          if (p && (!v || !a[c])) {
            var h = p(u, c, l);
            (n.push(h), (a[c] = !0));
          }
        }
      }),
      n
    );
  },
  HM = function (t) {
    var r = t && t.type;
    return r && Kx[r] ? Kx[r] : null;
  },
  VM = function (t, r) {
    return Um(r).indexOf(t);
  },
  GM = [
    "children",
    "width",
    "height",
    "viewBox",
    "className",
    "style",
    "title",
    "desc",
  ];
function wy() {
  return (
    (wy = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    wy.apply(this, arguments)
  );
}
function KM(e, t) {
  if (e == null) return {};
  var r = XM(e, t),
    n,
    a;
  if (Object.getOwnPropertySymbols) {
    var u = Object.getOwnPropertySymbols(e);
    for (a = 0; a < u.length; a++)
      ((n = u[a]),
        !(t.indexOf(n) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, n) &&
          (r[n] = e[n]));
  }
  return r;
}
function XM(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
function _y(e) {
  var t = e.children,
    r = e.width,
    n = e.height,
    a = e.viewBox,
    u = e.className,
    l = e.style,
    c = e.title,
    f = e.desc,
    p = KM(e, GM),
    v = a || { width: r, height: n, x: 0, y: 0 },
    h = Ne("recharts-surface", u);
  return D.createElement(
    "svg",
    wy({}, je(p, !0, "svg"), {
      className: h,
      width: r,
      height: n,
      style: l,
      viewBox: ""
        .concat(v.x, " ")
        .concat(v.y, " ")
        .concat(v.width, " ")
        .concat(v.height),
    }),
    D.createElement("title", null, c),
    D.createElement("desc", null, f),
    t,
  );
}
var YM = ["children", "className"];
function Sy() {
  return (
    (Sy = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    Sy.apply(this, arguments)
  );
}
function QM(e, t) {
  if (e == null) return {};
  var r = ZM(e, t),
    n,
    a;
  if (Object.getOwnPropertySymbols) {
    var u = Object.getOwnPropertySymbols(e);
    for (a = 0; a < u.length; a++)
      ((n = u[a]),
        !(t.indexOf(n) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, n) &&
          (r[n] = e[n]));
  }
  return r;
}
function ZM(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
var Ze = D.forwardRef(function (e, t) {
    var r = e.children,
      n = e.className,
      a = QM(e, YM),
      u = Ne("recharts-layer", n);
    return D.createElement("g", Sy({ className: u }, je(a, !0), { ref: t }), r);
  }),
  Zi = function (t, r) {
    for (
      var n = arguments.length, a = new Array(n > 2 ? n - 2 : 0), u = 2;
      u < n;
      u++
    )
      a[u - 2] = arguments[u];
  },
  _p,
  Jx;
function JM() {
  if (Jx) return _p;
  Jx = 1;
  function e(t, r, n) {
    var a = -1,
      u = t.length;
    (r < 0 && (r = -r > u ? 0 : u + r),
      (n = n > u ? u : n),
      n < 0 && (n += u),
      (u = r > n ? 0 : (n - r) >>> 0),
      (r >>>= 0));
    for (var l = Array(u); ++a < u; ) l[a] = t[a + r];
    return l;
  }
  return ((_p = e), _p);
}
var Sp, ew;
function e2() {
  if (ew) return Sp;
  ew = 1;
  var e = JM();
  function t(r, n, a) {
    var u = r.length;
    return ((a = a === void 0 ? u : a), !n && a >= u ? r : e(r, n, a));
  }
  return ((Sp = t), Sp);
}
var Op, tw;
function kA() {
  if (tw) return Op;
  tw = 1;
  var e = "\\ud800-\\udfff",
    t = "\\u0300-\\u036f",
    r = "\\ufe20-\\ufe2f",
    n = "\\u20d0-\\u20ff",
    a = t + r + n,
    u = "\\ufe0e\\ufe0f",
    l = "\\u200d",
    c = RegExp("[" + l + e + a + u + "]");
  function f(p) {
    return c.test(p);
  }
  return ((Op = f), Op);
}
var Pp, rw;
function t2() {
  if (rw) return Pp;
  rw = 1;
  function e(t) {
    return t.split("");
  }
  return ((Pp = e), Pp);
}
var Ap, nw;
function r2() {
  if (nw) return Ap;
  nw = 1;
  var e = "\\ud800-\\udfff",
    t = "\\u0300-\\u036f",
    r = "\\ufe20-\\ufe2f",
    n = "\\u20d0-\\u20ff",
    a = t + r + n,
    u = "\\ufe0e\\ufe0f",
    l = "[" + e + "]",
    c = "[" + a + "]",
    f = "\\ud83c[\\udffb-\\udfff]",
    p = "(?:" + c + "|" + f + ")",
    v = "[^" + e + "]",
    h = "(?:\\ud83c[\\udde6-\\uddff]){2}",
    m = "[\\ud800-\\udbff][\\udc00-\\udfff]",
    x = "\\u200d",
    _ = p + "?",
    w = "[" + u + "]?",
    b = "(?:" + x + "(?:" + [v, h, m].join("|") + ")" + w + _ + ")*",
    A = w + _ + b,
    E = "(?:" + [v + c + "?", c, h, m, l].join("|") + ")",
    T = RegExp(f + "(?=" + f + ")|" + E + A, "g");
  function j(S) {
    return S.match(T) || [];
  }
  return ((Ap = j), Ap);
}
var Ep, iw;
function n2() {
  if (iw) return Ep;
  iw = 1;
  var e = t2(),
    t = kA(),
    r = r2();
  function n(a) {
    return t(a) ? r(a) : e(a);
  }
  return ((Ep = n), Ep);
}
var Tp, aw;
function i2() {
  if (aw) return Tp;
  aw = 1;
  var e = e2(),
    t = kA(),
    r = n2(),
    n = AA();
  function a(u) {
    return function (l) {
      l = n(l);
      var c = t(l) ? r(l) : void 0,
        f = c ? c[0] : l.charAt(0),
        p = c ? e(c, 1).join("") : l.slice(1);
      return f[u]() + p;
    };
  }
  return ((Tp = a), Tp);
}
var jp, ow;
function a2() {
  if (ow) return jp;
  ow = 1;
  var e = i2(),
    t = e("toUpperCase");
  return ((jp = t), jp);
}
var o2 = a2();
const Xs = qe(o2);
function We(e) {
  return function () {
    return e;
  };
}
const CA = Math.cos,
  Xl = Math.sin,
  Pr = Math.sqrt,
  Yl = Math.PI,
  Ys = 2 * Yl,
  Oy = Math.PI,
  Py = 2 * Oy,
  ei = 1e-6,
  u2 = Py - ei;
function MA(e) {
  this._ += e[0];
  for (let t = 1, r = e.length; t < r; ++t) this._ += arguments[t] + e[t];
}
function l2(e) {
  let t = Math.floor(e);
  if (!(t >= 0)) throw new Error(`invalid digits: ${e}`);
  if (t > 15) return MA;
  const r = 10 ** t;
  return function (n) {
    this._ += n[0];
    for (let a = 1, u = n.length; a < u; ++a)
      this._ += Math.round(arguments[a] * r) / r + n[a];
  };
}
class s2 {
  constructor(t) {
    ((this._x0 = this._y0 = this._x1 = this._y1 = null),
      (this._ = ""),
      (this._append = t == null ? MA : l2(t)));
  }
  moveTo(t, r) {
    this._append`M${(this._x0 = this._x1 = +t)},${(this._y0 = this._y1 = +r)}`;
  }
  closePath() {
    this._x1 !== null &&
      ((this._x1 = this._x0), (this._y1 = this._y0), this._append`Z`);
  }
  lineTo(t, r) {
    this._append`L${(this._x1 = +t)},${(this._y1 = +r)}`;
  }
  quadraticCurveTo(t, r, n, a) {
    this._append`Q${+t},${+r},${(this._x1 = +n)},${(this._y1 = +a)}`;
  }
  bezierCurveTo(t, r, n, a, u, l) {
    this
      ._append`C${+t},${+r},${+n},${+a},${(this._x1 = +u)},${(this._y1 = +l)}`;
  }
  arcTo(t, r, n, a, u) {
    if (((t = +t), (r = +r), (n = +n), (a = +a), (u = +u), u < 0))
      throw new Error(`negative radius: ${u}`);
    let l = this._x1,
      c = this._y1,
      f = n - t,
      p = a - r,
      v = l - t,
      h = c - r,
      m = v * v + h * h;
    if (this._x1 === null) this._append`M${(this._x1 = t)},${(this._y1 = r)}`;
    else if (m > ei)
      if (!(Math.abs(h * f - p * v) > ei) || !u)
        this._append`L${(this._x1 = t)},${(this._y1 = r)}`;
      else {
        let x = n - l,
          _ = a - c,
          w = f * f + p * p,
          b = x * x + _ * _,
          A = Math.sqrt(w),
          E = Math.sqrt(m),
          T = u * Math.tan((Oy - Math.acos((w + m - b) / (2 * A * E))) / 2),
          j = T / E,
          S = T / A;
        (Math.abs(j - 1) > ei && this._append`L${t + j * v},${r + j * h}`,
          this
            ._append`A${u},${u},0,0,${+(h * x > v * _)},${(this._x1 = t + S * f)},${(this._y1 = r + S * p)}`);
      }
  }
  arc(t, r, n, a, u, l) {
    if (((t = +t), (r = +r), (n = +n), (l = !!l), n < 0))
      throw new Error(`negative radius: ${n}`);
    let c = n * Math.cos(a),
      f = n * Math.sin(a),
      p = t + c,
      v = r + f,
      h = 1 ^ l,
      m = l ? a - u : u - a;
    (this._x1 === null
      ? this._append`M${p},${v}`
      : (Math.abs(this._x1 - p) > ei || Math.abs(this._y1 - v) > ei) &&
        this._append`L${p},${v}`,
      n &&
        (m < 0 && (m = (m % Py) + Py),
        m > u2
          ? this
              ._append`A${n},${n},0,1,${h},${t - c},${r - f}A${n},${n},0,1,${h},${(this._x1 = p)},${(this._y1 = v)}`
          : m > ei &&
            this
              ._append`A${n},${n},0,${+(m >= Oy)},${h},${(this._x1 = t + n * Math.cos(u))},${(this._y1 = r + n * Math.sin(u))}`));
  }
  rect(t, r, n, a) {
    this
      ._append`M${(this._x0 = this._x1 = +t)},${(this._y0 = this._y1 = +r)}h${(n = +n)}v${+a}h${-n}Z`;
  }
  toString() {
    return this._;
  }
}
function Wm(e) {
  let t = 3;
  return (
    (e.digits = function (r) {
      if (!arguments.length) return t;
      if (r == null) t = null;
      else {
        const n = Math.floor(r);
        if (!(n >= 0)) throw new RangeError(`invalid digits: ${r}`);
        t = n;
      }
      return e;
    }),
    () => new s2(t)
  );
}
function Hm(e) {
  return typeof e == "object" && "length" in e ? e : Array.from(e);
}
function IA(e) {
  this._context = e;
}
IA.prototype = {
  areaStart: function () {
    this._line = 0;
  },
  areaEnd: function () {
    this._line = NaN;
  },
  lineStart: function () {
    this._point = 0;
  },
  lineEnd: function () {
    ((this._line || (this._line !== 0 && this._point === 1)) &&
      this._context.closePath(),
      (this._line = 1 - this._line));
  },
  point: function (e, t) {
    switch (((e = +e), (t = +t), this._point)) {
      case 0:
        ((this._point = 1),
          this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t));
        break;
      case 1:
        this._point = 2;
      default:
        this._context.lineTo(e, t);
        break;
    }
  },
};
function Qs(e) {
  return new IA(e);
}
function NA(e) {
  return e[0];
}
function $A(e) {
  return e[1];
}
function RA(e, t) {
  var r = We(!0),
    n = null,
    a = Qs,
    u = null,
    l = Wm(c);
  ((e = typeof e == "function" ? e : e === void 0 ? NA : We(e)),
    (t = typeof t == "function" ? t : t === void 0 ? $A : We(t)));
  function c(f) {
    var p,
      v = (f = Hm(f)).length,
      h,
      m = !1,
      x;
    for (n == null && (u = a((x = l()))), p = 0; p <= v; ++p)
      (!(p < v && r((h = f[p]), p, f)) === m &&
        ((m = !m) ? u.lineStart() : u.lineEnd()),
        m && u.point(+e(h, p, f), +t(h, p, f)));
    if (x) return ((u = null), x + "" || null);
  }
  return (
    (c.x = function (f) {
      return arguments.length
        ? ((e = typeof f == "function" ? f : We(+f)), c)
        : e;
    }),
    (c.y = function (f) {
      return arguments.length
        ? ((t = typeof f == "function" ? f : We(+f)), c)
        : t;
    }),
    (c.defined = function (f) {
      return arguments.length
        ? ((r = typeof f == "function" ? f : We(!!f)), c)
        : r;
    }),
    (c.curve = function (f) {
      return arguments.length ? ((a = f), n != null && (u = a(n)), c) : a;
    }),
    (c.context = function (f) {
      return arguments.length
        ? (f == null ? (n = u = null) : (u = a((n = f))), c)
        : n;
    }),
    c
  );
}
function Nl(e, t, r) {
  var n = null,
    a = We(!0),
    u = null,
    l = Qs,
    c = null,
    f = Wm(p);
  ((e = typeof e == "function" ? e : e === void 0 ? NA : We(+e)),
    (t = typeof t == "function" ? t : We(t === void 0 ? 0 : +t)),
    (r = typeof r == "function" ? r : r === void 0 ? $A : We(+r)));
  function p(h) {
    var m,
      x,
      _,
      w = (h = Hm(h)).length,
      b,
      A = !1,
      E,
      T = new Array(w),
      j = new Array(w);
    for (u == null && (c = l((E = f()))), m = 0; m <= w; ++m) {
      if (!(m < w && a((b = h[m]), m, h)) === A)
        if ((A = !A)) ((x = m), c.areaStart(), c.lineStart());
        else {
          for (c.lineEnd(), c.lineStart(), _ = m - 1; _ >= x; --_)
            c.point(T[_], j[_]);
          (c.lineEnd(), c.areaEnd());
        }
      A &&
        ((T[m] = +e(b, m, h)),
        (j[m] = +t(b, m, h)),
        c.point(n ? +n(b, m, h) : T[m], r ? +r(b, m, h) : j[m]));
    }
    if (E) return ((c = null), E + "" || null);
  }
  function v() {
    return RA().defined(a).curve(l).context(u);
  }
  return (
    (p.x = function (h) {
      return arguments.length
        ? ((e = typeof h == "function" ? h : We(+h)), (n = null), p)
        : e;
    }),
    (p.x0 = function (h) {
      return arguments.length
        ? ((e = typeof h == "function" ? h : We(+h)), p)
        : e;
    }),
    (p.x1 = function (h) {
      return arguments.length
        ? ((n = h == null ? null : typeof h == "function" ? h : We(+h)), p)
        : n;
    }),
    (p.y = function (h) {
      return arguments.length
        ? ((t = typeof h == "function" ? h : We(+h)), (r = null), p)
        : t;
    }),
    (p.y0 = function (h) {
      return arguments.length
        ? ((t = typeof h == "function" ? h : We(+h)), p)
        : t;
    }),
    (p.y1 = function (h) {
      return arguments.length
        ? ((r = h == null ? null : typeof h == "function" ? h : We(+h)), p)
        : r;
    }),
    (p.lineX0 = p.lineY0 =
      function () {
        return v().x(e).y(t);
      }),
    (p.lineY1 = function () {
      return v().x(e).y(r);
    }),
    (p.lineX1 = function () {
      return v().x(n).y(t);
    }),
    (p.defined = function (h) {
      return arguments.length
        ? ((a = typeof h == "function" ? h : We(!!h)), p)
        : a;
    }),
    (p.curve = function (h) {
      return arguments.length ? ((l = h), u != null && (c = l(u)), p) : l;
    }),
    (p.context = function (h) {
      return arguments.length
        ? (h == null ? (u = c = null) : (c = l((u = h))), p)
        : u;
    }),
    p
  );
}
class DA {
  constructor(t, r) {
    ((this._context = t), (this._x = r));
  }
  areaStart() {
    this._line = 0;
  }
  areaEnd() {
    this._line = NaN;
  }
  lineStart() {
    this._point = 0;
  }
  lineEnd() {
    ((this._line || (this._line !== 0 && this._point === 1)) &&
      this._context.closePath(),
      (this._line = 1 - this._line));
  }
  point(t, r) {
    switch (((t = +t), (r = +r), this._point)) {
      case 0: {
        ((this._point = 1),
          this._line ? this._context.lineTo(t, r) : this._context.moveTo(t, r));
        break;
      }
      case 1:
        this._point = 2;
      default: {
        this._x
          ? this._context.bezierCurveTo(
              (this._x0 = (this._x0 + t) / 2),
              this._y0,
              this._x0,
              r,
              t,
              r,
            )
          : this._context.bezierCurveTo(
              this._x0,
              (this._y0 = (this._y0 + r) / 2),
              t,
              this._y0,
              t,
              r,
            );
        break;
      }
    }
    ((this._x0 = t), (this._y0 = r));
  }
}
function c2(e) {
  return new DA(e, !0);
}
function f2(e) {
  return new DA(e, !1);
}
const Vm = {
    draw(e, t) {
      const r = Pr(t / Yl);
      (e.moveTo(r, 0), e.arc(0, 0, r, 0, Ys));
    },
  },
  d2 = {
    draw(e, t) {
      const r = Pr(t / 5) / 2;
      (e.moveTo(-3 * r, -r),
        e.lineTo(-r, -r),
        e.lineTo(-r, -3 * r),
        e.lineTo(r, -3 * r),
        e.lineTo(r, -r),
        e.lineTo(3 * r, -r),
        e.lineTo(3 * r, r),
        e.lineTo(r, r),
        e.lineTo(r, 3 * r),
        e.lineTo(-r, 3 * r),
        e.lineTo(-r, r),
        e.lineTo(-3 * r, r),
        e.closePath());
    },
  },
  LA = Pr(1 / 3),
  p2 = LA * 2,
  h2 = {
    draw(e, t) {
      const r = Pr(t / p2),
        n = r * LA;
      (e.moveTo(0, -r),
        e.lineTo(n, 0),
        e.lineTo(0, r),
        e.lineTo(-n, 0),
        e.closePath());
    },
  },
  v2 = {
    draw(e, t) {
      const r = Pr(t),
        n = -r / 2;
      e.rect(n, n, r, r);
    },
  },
  y2 = 0.8908130915292852,
  BA = Xl(Yl / 10) / Xl((7 * Yl) / 10),
  m2 = Xl(Ys / 10) * BA,
  g2 = -CA(Ys / 10) * BA,
  b2 = {
    draw(e, t) {
      const r = Pr(t * y2),
        n = m2 * r,
        a = g2 * r;
      (e.moveTo(0, -r), e.lineTo(n, a));
      for (let u = 1; u < 5; ++u) {
        const l = (Ys * u) / 5,
          c = CA(l),
          f = Xl(l);
        (e.lineTo(f * r, -c * r), e.lineTo(c * n - f * a, f * n + c * a));
      }
      e.closePath();
    },
  },
  kp = Pr(3),
  x2 = {
    draw(e, t) {
      const r = -Pr(t / (kp * 3));
      (e.moveTo(0, r * 2),
        e.lineTo(-kp * r, -r),
        e.lineTo(kp * r, -r),
        e.closePath());
    },
  },
  nr = -0.5,
  ir = Pr(3) / 2,
  Ay = 1 / Pr(12),
  w2 = (Ay / 2 + 1) * 3,
  _2 = {
    draw(e, t) {
      const r = Pr(t / w2),
        n = r / 2,
        a = r * Ay,
        u = n,
        l = r * Ay + r,
        c = -u,
        f = l;
      (e.moveTo(n, a),
        e.lineTo(u, l),
        e.lineTo(c, f),
        e.lineTo(nr * n - ir * a, ir * n + nr * a),
        e.lineTo(nr * u - ir * l, ir * u + nr * l),
        e.lineTo(nr * c - ir * f, ir * c + nr * f),
        e.lineTo(nr * n + ir * a, nr * a - ir * n),
        e.lineTo(nr * u + ir * l, nr * l - ir * u),
        e.lineTo(nr * c + ir * f, nr * f - ir * c),
        e.closePath());
    },
  };
function S2(e, t) {
  let r = null,
    n = Wm(a);
  ((e = typeof e == "function" ? e : We(e || Vm)),
    (t = typeof t == "function" ? t : We(t === void 0 ? 64 : +t)));
  function a() {
    let u;
    if (
      (r || (r = u = n()),
      e.apply(this, arguments).draw(r, +t.apply(this, arguments)),
      u)
    )
      return ((r = null), u + "" || null);
  }
  return (
    (a.type = function (u) {
      return arguments.length
        ? ((e = typeof u == "function" ? u : We(u)), a)
        : e;
    }),
    (a.size = function (u) {
      return arguments.length
        ? ((t = typeof u == "function" ? u : We(+u)), a)
        : t;
    }),
    (a.context = function (u) {
      return arguments.length ? ((r = u ?? null), a) : r;
    }),
    a
  );
}
function Ql() {}
function Zl(e, t, r) {
  e._context.bezierCurveTo(
    (2 * e._x0 + e._x1) / 3,
    (2 * e._y0 + e._y1) / 3,
    (e._x0 + 2 * e._x1) / 3,
    (e._y0 + 2 * e._y1) / 3,
    (e._x0 + 4 * e._x1 + t) / 6,
    (e._y0 + 4 * e._y1 + r) / 6,
  );
}
function qA(e) {
  this._context = e;
}
qA.prototype = {
  areaStart: function () {
    this._line = 0;
  },
  areaEnd: function () {
    this._line = NaN;
  },
  lineStart: function () {
    ((this._x0 = this._x1 = this._y0 = this._y1 = NaN), (this._point = 0));
  },
  lineEnd: function () {
    switch (this._point) {
      case 3:
        Zl(this, this._x1, this._y1);
      case 2:
        this._context.lineTo(this._x1, this._y1);
        break;
    }
    ((this._line || (this._line !== 0 && this._point === 1)) &&
      this._context.closePath(),
      (this._line = 1 - this._line));
  },
  point: function (e, t) {
    switch (((e = +e), (t = +t), this._point)) {
      case 0:
        ((this._point = 1),
          this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t));
        break;
      case 1:
        this._point = 2;
        break;
      case 2:
        ((this._point = 3),
          this._context.lineTo(
            (5 * this._x0 + this._x1) / 6,
            (5 * this._y0 + this._y1) / 6,
          ));
      default:
        Zl(this, e, t);
        break;
    }
    ((this._x0 = this._x1),
      (this._x1 = e),
      (this._y0 = this._y1),
      (this._y1 = t));
  },
};
function O2(e) {
  return new qA(e);
}
function FA(e) {
  this._context = e;
}
FA.prototype = {
  areaStart: Ql,
  areaEnd: Ql,
  lineStart: function () {
    ((this._x0 =
      this._x1 =
      this._x2 =
      this._x3 =
      this._x4 =
      this._y0 =
      this._y1 =
      this._y2 =
      this._y3 =
      this._y4 =
        NaN),
      (this._point = 0));
  },
  lineEnd: function () {
    switch (this._point) {
      case 1: {
        (this._context.moveTo(this._x2, this._y2), this._context.closePath());
        break;
      }
      case 2: {
        (this._context.moveTo(
          (this._x2 + 2 * this._x3) / 3,
          (this._y2 + 2 * this._y3) / 3,
        ),
          this._context.lineTo(
            (this._x3 + 2 * this._x2) / 3,
            (this._y3 + 2 * this._y2) / 3,
          ),
          this._context.closePath());
        break;
      }
      case 3: {
        (this.point(this._x2, this._y2),
          this.point(this._x3, this._y3),
          this.point(this._x4, this._y4));
        break;
      }
    }
  },
  point: function (e, t) {
    switch (((e = +e), (t = +t), this._point)) {
      case 0:
        ((this._point = 1), (this._x2 = e), (this._y2 = t));
        break;
      case 1:
        ((this._point = 2), (this._x3 = e), (this._y3 = t));
        break;
      case 2:
        ((this._point = 3),
          (this._x4 = e),
          (this._y4 = t),
          this._context.moveTo(
            (this._x0 + 4 * this._x1 + e) / 6,
            (this._y0 + 4 * this._y1 + t) / 6,
          ));
        break;
      default:
        Zl(this, e, t);
        break;
    }
    ((this._x0 = this._x1),
      (this._x1 = e),
      (this._y0 = this._y1),
      (this._y1 = t));
  },
};
function P2(e) {
  return new FA(e);
}
function zA(e) {
  this._context = e;
}
zA.prototype = {
  areaStart: function () {
    this._line = 0;
  },
  areaEnd: function () {
    this._line = NaN;
  },
  lineStart: function () {
    ((this._x0 = this._x1 = this._y0 = this._y1 = NaN), (this._point = 0));
  },
  lineEnd: function () {
    ((this._line || (this._line !== 0 && this._point === 3)) &&
      this._context.closePath(),
      (this._line = 1 - this._line));
  },
  point: function (e, t) {
    switch (((e = +e), (t = +t), this._point)) {
      case 0:
        this._point = 1;
        break;
      case 1:
        this._point = 2;
        break;
      case 2:
        this._point = 3;
        var r = (this._x0 + 4 * this._x1 + e) / 6,
          n = (this._y0 + 4 * this._y1 + t) / 6;
        this._line ? this._context.lineTo(r, n) : this._context.moveTo(r, n);
        break;
      case 3:
        this._point = 4;
      default:
        Zl(this, e, t);
        break;
    }
    ((this._x0 = this._x1),
      (this._x1 = e),
      (this._y0 = this._y1),
      (this._y1 = t));
  },
};
function A2(e) {
  return new zA(e);
}
function UA(e) {
  this._context = e;
}
UA.prototype = {
  areaStart: Ql,
  areaEnd: Ql,
  lineStart: function () {
    this._point = 0;
  },
  lineEnd: function () {
    this._point && this._context.closePath();
  },
  point: function (e, t) {
    ((e = +e),
      (t = +t),
      this._point
        ? this._context.lineTo(e, t)
        : ((this._point = 1), this._context.moveTo(e, t)));
  },
};
function E2(e) {
  return new UA(e);
}
function uw(e) {
  return e < 0 ? -1 : 1;
}
function lw(e, t, r) {
  var n = e._x1 - e._x0,
    a = t - e._x1,
    u = (e._y1 - e._y0) / (n || (a < 0 && -0)),
    l = (r - e._y1) / (a || (n < 0 && -0)),
    c = (u * a + l * n) / (n + a);
  return (
    (uw(u) + uw(l)) * Math.min(Math.abs(u), Math.abs(l), 0.5 * Math.abs(c)) || 0
  );
}
function sw(e, t) {
  var r = e._x1 - e._x0;
  return r ? ((3 * (e._y1 - e._y0)) / r - t) / 2 : t;
}
function Cp(e, t, r) {
  var n = e._x0,
    a = e._y0,
    u = e._x1,
    l = e._y1,
    c = (u - n) / 3;
  e._context.bezierCurveTo(n + c, a + c * t, u - c, l - c * r, u, l);
}
function Jl(e) {
  this._context = e;
}
Jl.prototype = {
  areaStart: function () {
    this._line = 0;
  },
  areaEnd: function () {
    this._line = NaN;
  },
  lineStart: function () {
    ((this._x0 = this._x1 = this._y0 = this._y1 = this._t0 = NaN),
      (this._point = 0));
  },
  lineEnd: function () {
    switch (this._point) {
      case 2:
        this._context.lineTo(this._x1, this._y1);
        break;
      case 3:
        Cp(this, this._t0, sw(this, this._t0));
        break;
    }
    ((this._line || (this._line !== 0 && this._point === 1)) &&
      this._context.closePath(),
      (this._line = 1 - this._line));
  },
  point: function (e, t) {
    var r = NaN;
    if (((e = +e), (t = +t), !(e === this._x1 && t === this._y1))) {
      switch (this._point) {
        case 0:
          ((this._point = 1),
            this._line
              ? this._context.lineTo(e, t)
              : this._context.moveTo(e, t));
          break;
        case 1:
          this._point = 2;
          break;
        case 2:
          ((this._point = 3), Cp(this, sw(this, (r = lw(this, e, t))), r));
          break;
        default:
          Cp(this, this._t0, (r = lw(this, e, t)));
          break;
      }
      ((this._x0 = this._x1),
        (this._x1 = e),
        (this._y0 = this._y1),
        (this._y1 = t),
        (this._t0 = r));
    }
  },
};
function WA(e) {
  this._context = new HA(e);
}
(WA.prototype = Object.create(Jl.prototype)).point = function (e, t) {
  Jl.prototype.point.call(this, t, e);
};
function HA(e) {
  this._context = e;
}
HA.prototype = {
  moveTo: function (e, t) {
    this._context.moveTo(t, e);
  },
  closePath: function () {
    this._context.closePath();
  },
  lineTo: function (e, t) {
    this._context.lineTo(t, e);
  },
  bezierCurveTo: function (e, t, r, n, a, u) {
    this._context.bezierCurveTo(t, e, n, r, u, a);
  },
};
function T2(e) {
  return new Jl(e);
}
function j2(e) {
  return new WA(e);
}
function VA(e) {
  this._context = e;
}
VA.prototype = {
  areaStart: function () {
    this._line = 0;
  },
  areaEnd: function () {
    this._line = NaN;
  },
  lineStart: function () {
    ((this._x = []), (this._y = []));
  },
  lineEnd: function () {
    var e = this._x,
      t = this._y,
      r = e.length;
    if (r)
      if (
        (this._line
          ? this._context.lineTo(e[0], t[0])
          : this._context.moveTo(e[0], t[0]),
        r === 2)
      )
        this._context.lineTo(e[1], t[1]);
      else
        for (var n = cw(e), a = cw(t), u = 0, l = 1; l < r; ++u, ++l)
          this._context.bezierCurveTo(
            n[0][u],
            a[0][u],
            n[1][u],
            a[1][u],
            e[l],
            t[l],
          );
    ((this._line || (this._line !== 0 && r === 1)) && this._context.closePath(),
      (this._line = 1 - this._line),
      (this._x = this._y = null));
  },
  point: function (e, t) {
    (this._x.push(+e), this._y.push(+t));
  },
};
function cw(e) {
  var t,
    r = e.length - 1,
    n,
    a = new Array(r),
    u = new Array(r),
    l = new Array(r);
  for (a[0] = 0, u[0] = 2, l[0] = e[0] + 2 * e[1], t = 1; t < r - 1; ++t)
    ((a[t] = 1), (u[t] = 4), (l[t] = 4 * e[t] + 2 * e[t + 1]));
  for (
    a[r - 1] = 2, u[r - 1] = 7, l[r - 1] = 8 * e[r - 1] + e[r], t = 1;
    t < r;
    ++t
  )
    ((n = a[t] / u[t - 1]), (u[t] -= n), (l[t] -= n * l[t - 1]));
  for (a[r - 1] = l[r - 1] / u[r - 1], t = r - 2; t >= 0; --t)
    a[t] = (l[t] - a[t + 1]) / u[t];
  for (u[r - 1] = (e[r] + a[r - 1]) / 2, t = 0; t < r - 1; ++t)
    u[t] = 2 * e[t + 1] - a[t + 1];
  return [a, u];
}
function k2(e) {
  return new VA(e);
}
function Zs(e, t) {
  ((this._context = e), (this._t = t));
}
Zs.prototype = {
  areaStart: function () {
    this._line = 0;
  },
  areaEnd: function () {
    this._line = NaN;
  },
  lineStart: function () {
    ((this._x = this._y = NaN), (this._point = 0));
  },
  lineEnd: function () {
    (0 < this._t &&
      this._t < 1 &&
      this._point === 2 &&
      this._context.lineTo(this._x, this._y),
      (this._line || (this._line !== 0 && this._point === 1)) &&
        this._context.closePath(),
      this._line >= 0 &&
        ((this._t = 1 - this._t), (this._line = 1 - this._line)));
  },
  point: function (e, t) {
    switch (((e = +e), (t = +t), this._point)) {
      case 0:
        ((this._point = 1),
          this._line ? this._context.lineTo(e, t) : this._context.moveTo(e, t));
        break;
      case 1:
        this._point = 2;
      default: {
        if (this._t <= 0)
          (this._context.lineTo(this._x, t), this._context.lineTo(e, t));
        else {
          var r = this._x * (1 - this._t) + e * this._t;
          (this._context.lineTo(r, this._y), this._context.lineTo(r, t));
        }
        break;
      }
    }
    ((this._x = e), (this._y = t));
  },
};
function C2(e) {
  return new Zs(e, 0.5);
}
function M2(e) {
  return new Zs(e, 0);
}
function I2(e) {
  return new Zs(e, 1);
}
function Ji(e, t) {
  if ((l = e.length) > 1)
    for (var r = 1, n, a, u = e[t[0]], l, c = u.length; r < l; ++r)
      for (a = u, u = e[t[r]], n = 0; n < c; ++n)
        u[n][1] += u[n][0] = isNaN(a[n][1]) ? a[n][0] : a[n][1];
}
function Ey(e) {
  for (var t = e.length, r = new Array(t); --t >= 0; ) r[t] = t;
  return r;
}
function N2(e, t) {
  return e[t];
}
function $2(e) {
  const t = [];
  return ((t.key = e), t);
}
function R2() {
  var e = We([]),
    t = Ey,
    r = Ji,
    n = N2;
  function a(u) {
    var l = Array.from(e.apply(this, arguments), $2),
      c,
      f = l.length,
      p = -1,
      v;
    for (const h of u)
      for (c = 0, ++p; c < f; ++c)
        (l[c][p] = [0, +n(h, l[c].key, p, u)]).data = h;
    for (c = 0, v = Hm(t(l)); c < f; ++c) l[v[c]].index = c;
    return (r(l, v), l);
  }
  return (
    (a.keys = function (u) {
      return arguments.length
        ? ((e = typeof u == "function" ? u : We(Array.from(u))), a)
        : e;
    }),
    (a.value = function (u) {
      return arguments.length
        ? ((n = typeof u == "function" ? u : We(+u)), a)
        : n;
    }),
    (a.order = function (u) {
      return arguments.length
        ? ((t =
            u == null ? Ey : typeof u == "function" ? u : We(Array.from(u))),
          a)
        : t;
    }),
    (a.offset = function (u) {
      return arguments.length ? ((r = u ?? Ji), a) : r;
    }),
    a
  );
}
function D2(e, t) {
  if ((n = e.length) > 0) {
    for (var r, n, a = 0, u = e[0].length, l; a < u; ++a) {
      for (l = r = 0; r < n; ++r) l += e[r][a][1] || 0;
      if (l) for (r = 0; r < n; ++r) e[r][a][1] /= l;
    }
    Ji(e, t);
  }
}
function L2(e, t) {
  if ((a = e.length) > 0) {
    for (var r = 0, n = e[t[0]], a, u = n.length; r < u; ++r) {
      for (var l = 0, c = 0; l < a; ++l) c += e[l][r][1] || 0;
      n[r][1] += n[r][0] = -c / 2;
    }
    Ji(e, t);
  }
}
function B2(e, t) {
  if (!(!((l = e.length) > 0) || !((u = (a = e[t[0]]).length) > 0))) {
    for (var r = 0, n = 1, a, u, l; n < u; ++n) {
      for (var c = 0, f = 0, p = 0; c < l; ++c) {
        for (
          var v = e[t[c]],
            h = v[n][1] || 0,
            m = v[n - 1][1] || 0,
            x = (h - m) / 2,
            _ = 0;
          _ < c;
          ++_
        ) {
          var w = e[t[_]],
            b = w[n][1] || 0,
            A = w[n - 1][1] || 0;
          x += b - A;
        }
        ((f += h), (p += x * h));
      }
      ((a[n - 1][1] += a[n - 1][0] = r), f && (r -= p / f));
    }
    ((a[n - 1][1] += a[n - 1][0] = r), Ji(e, t));
  }
}
function $o(e) {
  "@babel/helpers - typeof";
  return (
    ($o =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    $o(e)
  );
}
var q2 = ["type", "size", "sizeType"];
function Ty() {
  return (
    (Ty = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    Ty.apply(this, arguments)
  );
}
function fw(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (a) {
        return Object.getOwnPropertyDescriptor(e, a).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function dw(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? fw(Object(r), !0).forEach(function (n) {
          F2(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : fw(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function F2(e, t, r) {
  return (
    (t = z2(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function z2(e) {
  var t = U2(e, "string");
  return $o(t) == "symbol" ? t : t + "";
}
function U2(e, t) {
  if ($o(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if ($o(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function W2(e, t) {
  if (e == null) return {};
  var r = H2(e, t),
    n,
    a;
  if (Object.getOwnPropertySymbols) {
    var u = Object.getOwnPropertySymbols(e);
    for (a = 0; a < u.length; a++)
      ((n = u[a]),
        !(t.indexOf(n) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, n) &&
          (r[n] = e[n]));
  }
  return r;
}
function H2(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
var GA = {
    symbolCircle: Vm,
    symbolCross: d2,
    symbolDiamond: h2,
    symbolSquare: v2,
    symbolStar: b2,
    symbolTriangle: x2,
    symbolWye: _2,
  },
  V2 = Math.PI / 180,
  G2 = function (t) {
    var r = "symbol".concat(Xs(t));
    return GA[r] || Vm;
  },
  K2 = function (t, r, n) {
    if (r === "area") return t;
    switch (n) {
      case "cross":
        return (5 * t * t) / 9;
      case "diamond":
        return (0.5 * t * t) / Math.sqrt(3);
      case "square":
        return t * t;
      case "star": {
        var a = 18 * V2;
        return (
          1.25 *
          t *
          t *
          (Math.tan(a) - Math.tan(a * 2) * Math.pow(Math.tan(a), 2))
        );
      }
      case "triangle":
        return (Math.sqrt(3) * t * t) / 4;
      case "wye":
        return ((21 - 10 * Math.sqrt(3)) * t * t) / 8;
      default:
        return (Math.PI * t * t) / 4;
    }
  },
  X2 = function (t, r) {
    GA["symbol".concat(Xs(t))] = r;
  },
  Gm = function (t) {
    var r = t.type,
      n = r === void 0 ? "circle" : r,
      a = t.size,
      u = a === void 0 ? 64 : a,
      l = t.sizeType,
      c = l === void 0 ? "area" : l,
      f = W2(t, q2),
      p = dw(dw({}, f), {}, { type: n, size: u, sizeType: c }),
      v = function () {
        var b = G2(n),
          A = S2()
            .type(b)
            .size(K2(u, c, n));
        return A();
      },
      h = p.className,
      m = p.cx,
      x = p.cy,
      _ = je(p, !0);
    return m === +m && x === +x && u === +u
      ? D.createElement(
          "path",
          Ty({}, _, {
            className: Ne("recharts-symbols", h),
            transform: "translate(".concat(m, ", ").concat(x, ")"),
            d: v(),
          }),
        )
      : null;
  };
Gm.registerSymbol = X2;
function ea(e) {
  "@babel/helpers - typeof";
  return (
    (ea =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    ea(e)
  );
}
function jy() {
  return (
    (jy = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    jy.apply(this, arguments)
  );
}
function pw(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (a) {
        return Object.getOwnPropertyDescriptor(e, a).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function Y2(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? pw(Object(r), !0).forEach(function (n) {
          Ro(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : pw(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function Q2(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function Z2(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    ((n.enumerable = n.enumerable || !1),
      (n.configurable = !0),
      "value" in n && (n.writable = !0),
      Object.defineProperty(e, XA(n.key), n));
  }
}
function J2(e, t, r) {
  return (
    t && Z2(e.prototype, t),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function eI(e, t, r) {
  return (
    (t = es(t)),
    tI(
      e,
      KA() ? Reflect.construct(t, r || [], es(e).constructor) : t.apply(e, r),
    )
  );
}
function tI(e, t) {
  if (t && (ea(t) === "object" || typeof t == "function")) return t;
  if (t !== void 0)
    throw new TypeError(
      "Derived constructors may only return object or undefined",
    );
  return rI(e);
}
function rI(e) {
  if (e === void 0)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called",
    );
  return e;
}
function KA() {
  try {
    var e = !Boolean.prototype.valueOf.call(
      Reflect.construct(Boolean, [], function () {}),
    );
  } catch {}
  return (KA = function () {
    return !!e;
  })();
}
function es(e) {
  return (
    (es = Object.setPrototypeOf
      ? Object.getPrototypeOf.bind()
      : function (r) {
          return r.__proto__ || Object.getPrototypeOf(r);
        }),
    es(e)
  );
}
function nI(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  ((e.prototype = Object.create(t && t.prototype, {
    constructor: { value: e, writable: !0, configurable: !0 },
  })),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    t && ky(e, t));
}
function ky(e, t) {
  return (
    (ky = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (n, a) {
          return ((n.__proto__ = a), n);
        }),
    ky(e, t)
  );
}
function Ro(e, t, r) {
  return (
    (t = XA(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function XA(e) {
  var t = iI(e, "string");
  return ea(t) == "symbol" ? t : t + "";
}
function iI(e, t) {
  if (ea(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (ea(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
var ar = 32,
  Km = (function (e) {
    function t() {
      return (Q2(this, t), eI(this, t, arguments));
    }
    return (
      nI(t, e),
      J2(t, [
        {
          key: "renderIcon",
          value: function (n) {
            var a = this.props.inactiveColor,
              u = ar / 2,
              l = ar / 6,
              c = ar / 3,
              f = n.inactive ? a : n.color;
            if (n.type === "plainline")
              return D.createElement("line", {
                strokeWidth: 4,
                fill: "none",
                stroke: f,
                strokeDasharray: n.payload.strokeDasharray,
                x1: 0,
                y1: u,
                x2: ar,
                y2: u,
                className: "recharts-legend-icon",
              });
            if (n.type === "line")
              return D.createElement("path", {
                strokeWidth: 4,
                fill: "none",
                stroke: f,
                d: "M0,"
                  .concat(u, "h")
                  .concat(
                    c,
                    `
            A`,
                  )
                  .concat(l, ",")
                  .concat(l, ",0,1,1,")
                  .concat(2 * c, ",")
                  .concat(
                    u,
                    `
            H`,
                  )
                  .concat(ar, "M")
                  .concat(2 * c, ",")
                  .concat(
                    u,
                    `
            A`,
                  )
                  .concat(l, ",")
                  .concat(l, ",0,1,1,")
                  .concat(c, ",")
                  .concat(u),
                className: "recharts-legend-icon",
              });
            if (n.type === "rect")
              return D.createElement("path", {
                stroke: "none",
                fill: f,
                d: "M0,"
                  .concat(ar / 8, "h")
                  .concat(ar, "v")
                  .concat((ar * 3) / 4, "h")
                  .concat(-ar, "z"),
                className: "recharts-legend-icon",
              });
            if (D.isValidElement(n.legendIcon)) {
              var p = Y2({}, n);
              return (delete p.legendIcon, D.cloneElement(n.legendIcon, p));
            }
            return D.createElement(Gm, {
              fill: f,
              cx: u,
              cy: u,
              size: ar,
              sizeType: "diameter",
              type: n.type,
            });
          },
        },
        {
          key: "renderItems",
          value: function () {
            var n = this,
              a = this.props,
              u = a.payload,
              l = a.iconSize,
              c = a.layout,
              f = a.formatter,
              p = a.inactiveColor,
              v = { x: 0, y: 0, width: ar, height: ar },
              h = {
                display: c === "horizontal" ? "inline-block" : "block",
                marginRight: 10,
              },
              m = {
                display: "inline-block",
                verticalAlign: "middle",
                marginRight: 4,
              };
            return u.map(function (x, _) {
              var w = x.formatter || f,
                b = Ne(
                  Ro(
                    Ro(
                      { "recharts-legend-item": !0 },
                      "legend-item-".concat(_),
                      !0,
                    ),
                    "inactive",
                    x.inactive,
                  ),
                );
              if (x.type === "none") return null;
              var A = Ae(x.value) ? null : x.value;
              Zi(
                !Ae(x.value),
                `The name property is also required when using a function for the dataKey of a chart's cartesian components. Ex: <Bar name="Name of my Data"/>`,
              );
              var E = x.inactive ? p : x.color;
              return D.createElement(
                "li",
                jy(
                  { className: b, style: h, key: "legend-item-".concat(_) },
                  Kl(n.props, x, _),
                ),
                D.createElement(
                  _y,
                  { width: l, height: l, viewBox: v, style: m },
                  n.renderIcon(x),
                ),
                D.createElement(
                  "span",
                  {
                    className: "recharts-legend-item-text",
                    style: { color: E },
                  },
                  w ? w(A, x, _) : A,
                ),
              );
            });
          },
        },
        {
          key: "render",
          value: function () {
            var n = this.props,
              a = n.payload,
              u = n.layout,
              l = n.align;
            if (!a || !a.length) return null;
            var c = {
              padding: 0,
              margin: 0,
              textAlign: u === "horizontal" ? l : "left",
            };
            return D.createElement(
              "ul",
              { className: "recharts-default-legend", style: c },
              this.renderItems(),
            );
          },
        },
      ])
    );
  })(oe.PureComponent);
Ro(Km, "displayName", "Legend");
Ro(Km, "defaultProps", {
  iconSize: 14,
  layout: "horizontal",
  align: "center",
  verticalAlign: "middle",
  inactiveColor: "#ccc",
});
var Mp, hw;
function aI() {
  if (hw) return Mp;
  hw = 1;
  var e = Vs();
  function t() {
    ((this.__data__ = new e()), (this.size = 0));
  }
  return ((Mp = t), Mp);
}
var Ip, vw;
function oI() {
  if (vw) return Ip;
  vw = 1;
  function e(t) {
    var r = this.__data__,
      n = r.delete(t);
    return ((this.size = r.size), n);
  }
  return ((Ip = e), Ip);
}
var Np, yw;
function uI() {
  if (yw) return Np;
  yw = 1;
  function e(t) {
    return this.__data__.get(t);
  }
  return ((Np = e), Np);
}
var $p, mw;
function lI() {
  if (mw) return $p;
  mw = 1;
  function e(t) {
    return this.__data__.has(t);
  }
  return (($p = e), $p);
}
var Rp, gw;
function sI() {
  if (gw) return Rp;
  gw = 1;
  var e = Vs(),
    t = Lm(),
    r = Bm(),
    n = 200;
  function a(u, l) {
    var c = this.__data__;
    if (c instanceof e) {
      var f = c.__data__;
      if (!t || f.length < n - 1)
        return (f.push([u, l]), (this.size = ++c.size), this);
      c = this.__data__ = new r(f);
    }
    return (c.set(u, l), (this.size = c.size), this);
  }
  return ((Rp = a), Rp);
}
var Dp, bw;
function YA() {
  if (bw) return Dp;
  bw = 1;
  var e = Vs(),
    t = aI(),
    r = oI(),
    n = uI(),
    a = lI(),
    u = sI();
  function l(c) {
    var f = (this.__data__ = new e(c));
    this.size = f.size;
  }
  return (
    (l.prototype.clear = t),
    (l.prototype.delete = r),
    (l.prototype.get = n),
    (l.prototype.has = a),
    (l.prototype.set = u),
    (Dp = l),
    Dp
  );
}
var Lp, xw;
function cI() {
  if (xw) return Lp;
  xw = 1;
  var e = "__lodash_hash_undefined__";
  function t(r) {
    return (this.__data__.set(r, e), this);
  }
  return ((Lp = t), Lp);
}
var Bp, ww;
function fI() {
  if (ww) return Bp;
  ww = 1;
  function e(t) {
    return this.__data__.has(t);
  }
  return ((Bp = e), Bp);
}
var qp, _w;
function QA() {
  if (_w) return qp;
  _w = 1;
  var e = Bm(),
    t = cI(),
    r = fI();
  function n(a) {
    var u = -1,
      l = a == null ? 0 : a.length;
    for (this.__data__ = new e(); ++u < l; ) this.add(a[u]);
  }
  return (
    (n.prototype.add = n.prototype.push = t),
    (n.prototype.has = r),
    (qp = n),
    qp
  );
}
var Fp, Sw;
function ZA() {
  if (Sw) return Fp;
  Sw = 1;
  function e(t, r) {
    for (var n = -1, a = t == null ? 0 : t.length; ++n < a; )
      if (r(t[n], n, t)) return !0;
    return !1;
  }
  return ((Fp = e), Fp);
}
var zp, Ow;
function JA() {
  if (Ow) return zp;
  Ow = 1;
  function e(t, r) {
    return t.has(r);
  }
  return ((zp = e), zp);
}
var Up, Pw;
function eE() {
  if (Pw) return Up;
  Pw = 1;
  var e = QA(),
    t = ZA(),
    r = JA(),
    n = 1,
    a = 2;
  function u(l, c, f, p, v, h) {
    var m = f & n,
      x = l.length,
      _ = c.length;
    if (x != _ && !(m && _ > x)) return !1;
    var w = h.get(l),
      b = h.get(c);
    if (w && b) return w == c && b == l;
    var A = -1,
      E = !0,
      T = f & a ? new e() : void 0;
    for (h.set(l, c), h.set(c, l); ++A < x; ) {
      var j = l[A],
        S = c[A];
      if (p) var O = m ? p(S, j, A, c, l, h) : p(j, S, A, l, c, h);
      if (O !== void 0) {
        if (O) continue;
        E = !1;
        break;
      }
      if (T) {
        if (
          !t(c, function (k, M) {
            if (!r(T, M) && (j === k || v(j, k, f, p, h))) return T.push(M);
          })
        ) {
          E = !1;
          break;
        }
      } else if (!(j === S || v(j, S, f, p, h))) {
        E = !1;
        break;
      }
    }
    return (h.delete(l), h.delete(c), E);
  }
  return ((Up = u), Up);
}
var Wp, Aw;
function dI() {
  if (Aw) return Wp;
  Aw = 1;
  var e = Br(),
    t = e.Uint8Array;
  return ((Wp = t), Wp);
}
var Hp, Ew;
function pI() {
  if (Ew) return Hp;
  Ew = 1;
  function e(t) {
    var r = -1,
      n = Array(t.size);
    return (
      t.forEach(function (a, u) {
        n[++r] = [u, a];
      }),
      n
    );
  }
  return ((Hp = e), Hp);
}
var Vp, Tw;
function Xm() {
  if (Tw) return Vp;
  Tw = 1;
  function e(t) {
    var r = -1,
      n = Array(t.size);
    return (
      t.forEach(function (a) {
        n[++r] = a;
      }),
      n
    );
  }
  return ((Vp = e), Vp);
}
var Gp, jw;
function hI() {
  if (jw) return Gp;
  jw = 1;
  var e = yu(),
    t = dI(),
    r = Dm(),
    n = eE(),
    a = pI(),
    u = Xm(),
    l = 1,
    c = 2,
    f = "[object Boolean]",
    p = "[object Date]",
    v = "[object Error]",
    h = "[object Map]",
    m = "[object Number]",
    x = "[object RegExp]",
    _ = "[object Set]",
    w = "[object String]",
    b = "[object Symbol]",
    A = "[object ArrayBuffer]",
    E = "[object DataView]",
    T = e ? e.prototype : void 0,
    j = T ? T.valueOf : void 0;
  function S(O, k, M, $, V, B, L) {
    switch (M) {
      case E:
        if (O.byteLength != k.byteLength || O.byteOffset != k.byteOffset)
          return !1;
        ((O = O.buffer), (k = k.buffer));
      case A:
        return !(O.byteLength != k.byteLength || !B(new t(O), new t(k)));
      case f:
      case p:
      case m:
        return r(+O, +k);
      case v:
        return O.name == k.name && O.message == k.message;
      case x:
      case w:
        return O == k + "";
      case h:
        var H = a;
      case _:
        var G = $ & l;
        if ((H || (H = u), O.size != k.size && !G)) return !1;
        var K = L.get(O);
        if (K) return K == k;
        (($ |= c), L.set(O, k));
        var ee = n(H(O), H(k), $, V, B, L);
        return (L.delete(O), ee);
      case b:
        if (j) return j.call(O) == j.call(k);
    }
    return !1;
  }
  return ((Gp = S), Gp);
}
var Kp, kw;
function tE() {
  if (kw) return Kp;
  kw = 1;
  function e(t, r) {
    for (var n = -1, a = r.length, u = t.length; ++n < a; ) t[u + n] = r[n];
    return t;
  }
  return ((Kp = e), Kp);
}
var Xp, Cw;
function vI() {
  if (Cw) return Xp;
  Cw = 1;
  var e = tE(),
    t = zt();
  function r(n, a, u) {
    var l = a(n);
    return t(n) ? l : e(l, u(n));
  }
  return ((Xp = r), Xp);
}
var Yp, Mw;
function yI() {
  if (Mw) return Yp;
  Mw = 1;
  function e(t, r) {
    for (var n = -1, a = t == null ? 0 : t.length, u = 0, l = []; ++n < a; ) {
      var c = t[n];
      r(c, n, t) && (l[u++] = c);
    }
    return l;
  }
  return ((Yp = e), Yp);
}
var Qp, Iw;
function mI() {
  if (Iw) return Qp;
  Iw = 1;
  function e() {
    return [];
  }
  return ((Qp = e), Qp);
}
var Zp, Nw;
function gI() {
  if (Nw) return Zp;
  Nw = 1;
  var e = yI(),
    t = mI(),
    r = Object.prototype,
    n = r.propertyIsEnumerable,
    a = Object.getOwnPropertySymbols,
    u = a
      ? function (l) {
          return l == null
            ? []
            : ((l = Object(l)),
              e(a(l), function (c) {
                return n.call(l, c);
              }));
        }
      : t;
  return ((Zp = u), Zp);
}
var Jp, $w;
function bI() {
  if ($w) return Jp;
  $w = 1;
  function e(t, r) {
    for (var n = -1, a = Array(t); ++n < t; ) a[n] = r(n);
    return a;
  }
  return ((Jp = e), Jp);
}
var eh, Rw;
function xI() {
  if (Rw) return eh;
  Rw = 1;
  var e = nn(),
    t = an(),
    r = "[object Arguments]";
  function n(a) {
    return t(a) && e(a) == r;
  }
  return ((eh = n), eh);
}
var th, Dw;
function Ym() {
  if (Dw) return th;
  Dw = 1;
  var e = xI(),
    t = an(),
    r = Object.prototype,
    n = r.hasOwnProperty,
    a = r.propertyIsEnumerable,
    u = e(
      (function () {
        return arguments;
      })(),
    )
      ? e
      : function (l) {
          return t(l) && n.call(l, "callee") && !a.call(l, "callee");
        };
  return ((th = u), th);
}
var Eo = { exports: {} },
  rh,
  Lw;
function wI() {
  if (Lw) return rh;
  Lw = 1;
  function e() {
    return !1;
  }
  return ((rh = e), rh);
}
Eo.exports;
var Bw;
function rE() {
  return (
    Bw ||
      ((Bw = 1),
      (function (e, t) {
        var r = Br(),
          n = wI(),
          a = t && !t.nodeType && t,
          u = a && !0 && e && !e.nodeType && e,
          l = u && u.exports === a,
          c = l ? r.Buffer : void 0,
          f = c ? c.isBuffer : void 0,
          p = f || n;
        e.exports = p;
      })(Eo, Eo.exports)),
    Eo.exports
  );
}
var nh, qw;
function Qm() {
  if (qw) return nh;
  qw = 1;
  var e = 9007199254740991,
    t = /^(?:0|[1-9]\d*)$/;
  function r(n, a) {
    var u = typeof n;
    return (
      (a = a ?? e),
      !!a &&
        (u == "number" || (u != "symbol" && t.test(n))) &&
        n > -1 &&
        n % 1 == 0 &&
        n < a
    );
  }
  return ((nh = r), nh);
}
var ih, Fw;
function Zm() {
  if (Fw) return ih;
  Fw = 1;
  var e = 9007199254740991;
  function t(r) {
    return typeof r == "number" && r > -1 && r % 1 == 0 && r <= e;
  }
  return ((ih = t), ih);
}
var ah, zw;
function _I() {
  if (zw) return ah;
  zw = 1;
  var e = nn(),
    t = Zm(),
    r = an(),
    n = "[object Arguments]",
    a = "[object Array]",
    u = "[object Boolean]",
    l = "[object Date]",
    c = "[object Error]",
    f = "[object Function]",
    p = "[object Map]",
    v = "[object Number]",
    h = "[object Object]",
    m = "[object RegExp]",
    x = "[object Set]",
    _ = "[object String]",
    w = "[object WeakMap]",
    b = "[object ArrayBuffer]",
    A = "[object DataView]",
    E = "[object Float32Array]",
    T = "[object Float64Array]",
    j = "[object Int8Array]",
    S = "[object Int16Array]",
    O = "[object Int32Array]",
    k = "[object Uint8Array]",
    M = "[object Uint8ClampedArray]",
    $ = "[object Uint16Array]",
    V = "[object Uint32Array]",
    B = {};
  ((B[E] = B[T] = B[j] = B[S] = B[O] = B[k] = B[M] = B[$] = B[V] = !0),
    (B[n] =
      B[a] =
      B[b] =
      B[u] =
      B[A] =
      B[l] =
      B[c] =
      B[f] =
      B[p] =
      B[v] =
      B[h] =
      B[m] =
      B[x] =
      B[_] =
      B[w] =
        !1));
  function L(H) {
    return r(H) && t(H.length) && !!B[e(H)];
  }
  return ((ah = L), ah);
}
var oh, Uw;
function nE() {
  if (Uw) return oh;
  Uw = 1;
  function e(t) {
    return function (r) {
      return t(r);
    };
  }
  return ((oh = e), oh);
}
var To = { exports: {} };
To.exports;
var Ww;
function SI() {
  return (
    Ww ||
      ((Ww = 1),
      (function (e, t) {
        var r = SA(),
          n = t && !t.nodeType && t,
          a = n && !0 && e && !e.nodeType && e,
          u = a && a.exports === n,
          l = u && r.process,
          c = (function () {
            try {
              var f = a && a.require && a.require("util").types;
              return f || (l && l.binding && l.binding("util"));
            } catch {}
          })();
        e.exports = c;
      })(To, To.exports)),
    To.exports
  );
}
var uh, Hw;
function iE() {
  if (Hw) return uh;
  Hw = 1;
  var e = _I(),
    t = nE(),
    r = SI(),
    n = r && r.isTypedArray,
    a = n ? t(n) : e;
  return ((uh = a), uh);
}
var lh, Vw;
function OI() {
  if (Vw) return lh;
  Vw = 1;
  var e = bI(),
    t = Ym(),
    r = zt(),
    n = rE(),
    a = Qm(),
    u = iE(),
    l = Object.prototype,
    c = l.hasOwnProperty;
  function f(p, v) {
    var h = r(p),
      m = !h && t(p),
      x = !h && !m && n(p),
      _ = !h && !m && !x && u(p),
      w = h || m || x || _,
      b = w ? e(p.length, String) : [],
      A = b.length;
    for (var E in p)
      (v || c.call(p, E)) &&
        !(
          w &&
          (E == "length" ||
            (x && (E == "offset" || E == "parent")) ||
            (_ && (E == "buffer" || E == "byteLength" || E == "byteOffset")) ||
            a(E, A))
        ) &&
        b.push(E);
    return b;
  }
  return ((lh = f), lh);
}
var sh, Gw;
function PI() {
  if (Gw) return sh;
  Gw = 1;
  var e = Object.prototype;
  function t(r) {
    var n = r && r.constructor,
      a = (typeof n == "function" && n.prototype) || e;
    return r === a;
  }
  return ((sh = t), sh);
}
var ch, Kw;
function aE() {
  if (Kw) return ch;
  Kw = 1;
  function e(t, r) {
    return function (n) {
      return t(r(n));
    };
  }
  return ((ch = e), ch);
}
var fh, Xw;
function AI() {
  if (Xw) return fh;
  Xw = 1;
  var e = aE(),
    t = e(Object.keys, Object);
  return ((fh = t), fh);
}
var dh, Yw;
function EI() {
  if (Yw) return dh;
  Yw = 1;
  var e = PI(),
    t = AI(),
    r = Object.prototype,
    n = r.hasOwnProperty;
  function a(u) {
    if (!e(u)) return t(u);
    var l = [];
    for (var c in Object(u)) n.call(u, c) && c != "constructor" && l.push(c);
    return l;
  }
  return ((dh = a), dh);
}
var ph, Qw;
function gu() {
  if (Qw) return ph;
  Qw = 1;
  var e = Rm(),
    t = Zm();
  function r(n) {
    return n != null && t(n.length) && !e(n);
  }
  return ((ph = r), ph);
}
var hh, Zw;
function Js() {
  if (Zw) return hh;
  Zw = 1;
  var e = OI(),
    t = EI(),
    r = gu();
  function n(a) {
    return r(a) ? e(a) : t(a);
  }
  return ((hh = n), hh);
}
var vh, Jw;
function TI() {
  if (Jw) return vh;
  Jw = 1;
  var e = vI(),
    t = gI(),
    r = Js();
  function n(a) {
    return e(a, r, t);
  }
  return ((vh = n), vh);
}
var yh, e_;
function jI() {
  if (e_) return yh;
  e_ = 1;
  var e = TI(),
    t = 1,
    r = Object.prototype,
    n = r.hasOwnProperty;
  function a(u, l, c, f, p, v) {
    var h = c & t,
      m = e(u),
      x = m.length,
      _ = e(l),
      w = _.length;
    if (x != w && !h) return !1;
    for (var b = x; b--; ) {
      var A = m[b];
      if (!(h ? A in l : n.call(l, A))) return !1;
    }
    var E = v.get(u),
      T = v.get(l);
    if (E && T) return E == l && T == u;
    var j = !0;
    (v.set(u, l), v.set(l, u));
    for (var S = h; ++b < x; ) {
      A = m[b];
      var O = u[A],
        k = l[A];
      if (f) var M = h ? f(k, O, A, l, u, v) : f(O, k, A, u, l, v);
      if (!(M === void 0 ? O === k || p(O, k, c, f, v) : M)) {
        j = !1;
        break;
      }
      S || (S = A == "constructor");
    }
    if (j && !S) {
      var $ = u.constructor,
        V = l.constructor;
      $ != V &&
        "constructor" in u &&
        "constructor" in l &&
        !(
          typeof $ == "function" &&
          $ instanceof $ &&
          typeof V == "function" &&
          V instanceof V
        ) &&
        (j = !1);
    }
    return (v.delete(u), v.delete(l), j);
  }
  return ((yh = a), yh);
}
var mh, t_;
function kI() {
  if (t_) return mh;
  t_ = 1;
  var e = pi(),
    t = Br(),
    r = e(t, "DataView");
  return ((mh = r), mh);
}
var gh, r_;
function CI() {
  if (r_) return gh;
  r_ = 1;
  var e = pi(),
    t = Br(),
    r = e(t, "Promise");
  return ((gh = r), gh);
}
var bh, n_;
function oE() {
  if (n_) return bh;
  n_ = 1;
  var e = pi(),
    t = Br(),
    r = e(t, "Set");
  return ((bh = r), bh);
}
var xh, i_;
function MI() {
  if (i_) return xh;
  i_ = 1;
  var e = pi(),
    t = Br(),
    r = e(t, "WeakMap");
  return ((xh = r), xh);
}
var wh, a_;
function II() {
  if (a_) return wh;
  a_ = 1;
  var e = kI(),
    t = Lm(),
    r = CI(),
    n = oE(),
    a = MI(),
    u = nn(),
    l = OA(),
    c = "[object Map]",
    f = "[object Object]",
    p = "[object Promise]",
    v = "[object Set]",
    h = "[object WeakMap]",
    m = "[object DataView]",
    x = l(e),
    _ = l(t),
    w = l(r),
    b = l(n),
    A = l(a),
    E = u;
  return (
    ((e && E(new e(new ArrayBuffer(1))) != m) ||
      (t && E(new t()) != c) ||
      (r && E(r.resolve()) != p) ||
      (n && E(new n()) != v) ||
      (a && E(new a()) != h)) &&
      (E = function (T) {
        var j = u(T),
          S = j == f ? T.constructor : void 0,
          O = S ? l(S) : "";
        if (O)
          switch (O) {
            case x:
              return m;
            case _:
              return c;
            case w:
              return p;
            case b:
              return v;
            case A:
              return h;
          }
        return j;
      }),
    (wh = E),
    wh
  );
}
var _h, o_;
function NI() {
  if (o_) return _h;
  o_ = 1;
  var e = YA(),
    t = eE(),
    r = hI(),
    n = jI(),
    a = II(),
    u = zt(),
    l = rE(),
    c = iE(),
    f = 1,
    p = "[object Arguments]",
    v = "[object Array]",
    h = "[object Object]",
    m = Object.prototype,
    x = m.hasOwnProperty;
  function _(w, b, A, E, T, j) {
    var S = u(w),
      O = u(b),
      k = S ? v : a(w),
      M = O ? v : a(b);
    ((k = k == p ? h : k), (M = M == p ? h : M));
    var $ = k == h,
      V = M == h,
      B = k == M;
    if (B && l(w)) {
      if (!l(b)) return !1;
      ((S = !0), ($ = !1));
    }
    if (B && !$)
      return (
        j || (j = new e()),
        S || c(w) ? t(w, b, A, E, T, j) : r(w, b, k, A, E, T, j)
      );
    if (!(A & f)) {
      var L = $ && x.call(w, "__wrapped__"),
        H = V && x.call(b, "__wrapped__");
      if (L || H) {
        var G = L ? w.value() : w,
          K = H ? b.value() : b;
        return (j || (j = new e()), T(G, K, A, E, j));
      }
    }
    return B ? (j || (j = new e()), n(w, b, A, E, T, j)) : !1;
  }
  return ((_h = _), _h);
}
var Sh, u_;
function Jm() {
  if (u_) return Sh;
  u_ = 1;
  var e = NI(),
    t = an();
  function r(n, a, u, l, c) {
    return n === a
      ? !0
      : n == null || a == null || (!t(n) && !t(a))
        ? n !== n && a !== a
        : e(n, a, u, l, r, c);
  }
  return ((Sh = r), Sh);
}
var Oh, l_;
function $I() {
  if (l_) return Oh;
  l_ = 1;
  var e = YA(),
    t = Jm(),
    r = 1,
    n = 2;
  function a(u, l, c, f) {
    var p = c.length,
      v = p,
      h = !f;
    if (u == null) return !v;
    for (u = Object(u); p--; ) {
      var m = c[p];
      if (h && m[2] ? m[1] !== u[m[0]] : !(m[0] in u)) return !1;
    }
    for (; ++p < v; ) {
      m = c[p];
      var x = m[0],
        _ = u[x],
        w = m[1];
      if (h && m[2]) {
        if (_ === void 0 && !(x in u)) return !1;
      } else {
        var b = new e();
        if (f) var A = f(_, w, x, u, l, b);
        if (!(A === void 0 ? t(w, _, r | n, f, b) : A)) return !1;
      }
    }
    return !0;
  }
  return ((Oh = a), Oh);
}
var Ph, s_;
function uE() {
  if (s_) return Ph;
  s_ = 1;
  var e = Nn();
  function t(r) {
    return r === r && !e(r);
  }
  return ((Ph = t), Ph);
}
var Ah, c_;
function RI() {
  if (c_) return Ah;
  c_ = 1;
  var e = uE(),
    t = Js();
  function r(n) {
    for (var a = t(n), u = a.length; u--; ) {
      var l = a[u],
        c = n[l];
      a[u] = [l, c, e(c)];
    }
    return a;
  }
  return ((Ah = r), Ah);
}
var Eh, f_;
function lE() {
  if (f_) return Eh;
  f_ = 1;
  function e(t, r) {
    return function (n) {
      return n == null ? !1 : n[t] === r && (r !== void 0 || t in Object(n));
    };
  }
  return ((Eh = e), Eh);
}
var Th, d_;
function DI() {
  if (d_) return Th;
  d_ = 1;
  var e = $I(),
    t = RI(),
    r = lE();
  function n(a) {
    var u = t(a);
    return u.length == 1 && u[0][2]
      ? r(u[0][0], u[0][1])
      : function (l) {
          return l === a || e(l, a, u);
        };
  }
  return ((Th = n), Th);
}
var jh, p_;
function LI() {
  if (p_) return jh;
  p_ = 1;
  function e(t, r) {
    return t != null && r in Object(t);
  }
  return ((jh = e), jh);
}
var kh, h_;
function BI() {
  if (h_) return kh;
  h_ = 1;
  var e = EA(),
    t = Ym(),
    r = zt(),
    n = Qm(),
    a = Zm(),
    u = Ks();
  function l(c, f, p) {
    f = e(f, c);
    for (var v = -1, h = f.length, m = !1; ++v < h; ) {
      var x = u(f[v]);
      if (!(m = c != null && p(c, x))) break;
      c = c[x];
    }
    return m || ++v != h
      ? m
      : ((h = c == null ? 0 : c.length),
        !!h && a(h) && n(x, h) && (r(c) || t(c)));
  }
  return ((kh = l), kh);
}
var Ch, v_;
function qI() {
  if (v_) return Ch;
  v_ = 1;
  var e = LI(),
    t = BI();
  function r(n, a) {
    return n != null && t(n, a, e);
  }
  return ((Ch = r), Ch);
}
var Mh, y_;
function FI() {
  if (y_) return Mh;
  y_ = 1;
  var e = Jm(),
    t = TA(),
    r = qI(),
    n = $m(),
    a = uE(),
    u = lE(),
    l = Ks(),
    c = 1,
    f = 2;
  function p(v, h) {
    return n(v) && a(h)
      ? u(l(v), h)
      : function (m) {
          var x = t(m, v);
          return x === void 0 && x === h ? r(m, v) : e(h, x, c | f);
        };
  }
  return ((Mh = p), Mh);
}
var Ih, m_;
function Oa() {
  if (m_) return Ih;
  m_ = 1;
  function e(t) {
    return t;
  }
  return ((Ih = e), Ih);
}
var Nh, g_;
function zI() {
  if (g_) return Nh;
  g_ = 1;
  function e(t) {
    return function (r) {
      return r == null ? void 0 : r[t];
    };
  }
  return ((Nh = e), Nh);
}
var $h, b_;
function UI() {
  if (b_) return $h;
  b_ = 1;
  var e = Fm();
  function t(r) {
    return function (n) {
      return e(n, r);
    };
  }
  return (($h = t), $h);
}
var Rh, x_;
function WI() {
  if (x_) return Rh;
  x_ = 1;
  var e = zI(),
    t = UI(),
    r = $m(),
    n = Ks();
  function a(u) {
    return r(u) ? e(n(u)) : t(u);
  }
  return ((Rh = a), Rh);
}
var Dh, w_;
function $n() {
  if (w_) return Dh;
  w_ = 1;
  var e = DI(),
    t = FI(),
    r = Oa(),
    n = zt(),
    a = WI();
  function u(l) {
    return typeof l == "function"
      ? l
      : l == null
        ? r
        : typeof l == "object"
          ? n(l)
            ? t(l[0], l[1])
            : e(l)
          : a(l);
  }
  return ((Dh = u), Dh);
}
var Lh, __;
function sE() {
  if (__) return Lh;
  __ = 1;
  function e(t, r, n, a) {
    for (var u = t.length, l = n + (a ? 1 : -1); a ? l-- : ++l < u; )
      if (r(t[l], l, t)) return l;
    return -1;
  }
  return ((Lh = e), Lh);
}
var Bh, S_;
function HI() {
  if (S_) return Bh;
  S_ = 1;
  function e(t) {
    return t !== t;
  }
  return ((Bh = e), Bh);
}
var qh, O_;
function VI() {
  if (O_) return qh;
  O_ = 1;
  function e(t, r, n) {
    for (var a = n - 1, u = t.length; ++a < u; ) if (t[a] === r) return a;
    return -1;
  }
  return ((qh = e), qh);
}
var Fh, P_;
function GI() {
  if (P_) return Fh;
  P_ = 1;
  var e = sE(),
    t = HI(),
    r = VI();
  function n(a, u, l) {
    return u === u ? r(a, u, l) : e(a, t, l);
  }
  return ((Fh = n), Fh);
}
var zh, A_;
function KI() {
  if (A_) return zh;
  A_ = 1;
  var e = GI();
  function t(r, n) {
    var a = r == null ? 0 : r.length;
    return !!a && e(r, n, 0) > -1;
  }
  return ((zh = t), zh);
}
var Uh, E_;
function XI() {
  if (E_) return Uh;
  E_ = 1;
  function e(t, r, n) {
    for (var a = -1, u = t == null ? 0 : t.length; ++a < u; )
      if (n(r, t[a])) return !0;
    return !1;
  }
  return ((Uh = e), Uh);
}
var Wh, T_;
function YI() {
  if (T_) return Wh;
  T_ = 1;
  function e() {}
  return ((Wh = e), Wh);
}
var Hh, j_;
function QI() {
  if (j_) return Hh;
  j_ = 1;
  var e = oE(),
    t = YI(),
    r = Xm(),
    n = 1 / 0,
    a =
      e && 1 / r(new e([, -0]))[1] == n
        ? function (u) {
            return new e(u);
          }
        : t;
  return ((Hh = a), Hh);
}
var Vh, k_;
function ZI() {
  if (k_) return Vh;
  k_ = 1;
  var e = QA(),
    t = KI(),
    r = XI(),
    n = JA(),
    a = QI(),
    u = Xm(),
    l = 200;
  function c(f, p, v) {
    var h = -1,
      m = t,
      x = f.length,
      _ = !0,
      w = [],
      b = w;
    if (v) ((_ = !1), (m = r));
    else if (x >= l) {
      var A = p ? null : a(f);
      if (A) return u(A);
      ((_ = !1), (m = n), (b = new e()));
    } else b = p ? [] : w;
    e: for (; ++h < x; ) {
      var E = f[h],
        T = p ? p(E) : E;
      if (((E = v || E !== 0 ? E : 0), _ && T === T)) {
        for (var j = b.length; j--; ) if (b[j] === T) continue e;
        (p && b.push(T), w.push(E));
      } else m(b, T, v) || (b !== w && b.push(T), w.push(E));
    }
    return w;
  }
  return ((Vh = c), Vh);
}
var Gh, C_;
function JI() {
  if (C_) return Gh;
  C_ = 1;
  var e = $n(),
    t = ZI();
  function r(n, a) {
    return n && n.length ? t(n, e(a, 2)) : [];
  }
  return ((Gh = r), Gh);
}
var eN = JI();
const M_ = qe(eN);
function cE(e, t, r) {
  return t === !0 ? M_(e, r) : Ae(t) ? M_(e, t) : e;
}
function ta(e) {
  "@babel/helpers - typeof";
  return (
    (ta =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    ta(e)
  );
}
var tN = ["ref"];
function I_(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (a) {
        return Object.getOwnPropertyDescriptor(e, a).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function Kr(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? I_(Object(r), !0).forEach(function (n) {
          ec(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : I_(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function rN(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function N_(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    ((n.enumerable = n.enumerable || !1),
      (n.configurable = !0),
      "value" in n && (n.writable = !0),
      Object.defineProperty(e, dE(n.key), n));
  }
}
function nN(e, t, r) {
  return (
    t && N_(e.prototype, t),
    r && N_(e, r),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function iN(e, t, r) {
  return (
    (t = ts(t)),
    aN(
      e,
      fE() ? Reflect.construct(t, r || [], ts(e).constructor) : t.apply(e, r),
    )
  );
}
function aN(e, t) {
  if (t && (ta(t) === "object" || typeof t == "function")) return t;
  if (t !== void 0)
    throw new TypeError(
      "Derived constructors may only return object or undefined",
    );
  return oN(e);
}
function oN(e) {
  if (e === void 0)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called",
    );
  return e;
}
function fE() {
  try {
    var e = !Boolean.prototype.valueOf.call(
      Reflect.construct(Boolean, [], function () {}),
    );
  } catch {}
  return (fE = function () {
    return !!e;
  })();
}
function ts(e) {
  return (
    (ts = Object.setPrototypeOf
      ? Object.getPrototypeOf.bind()
      : function (r) {
          return r.__proto__ || Object.getPrototypeOf(r);
        }),
    ts(e)
  );
}
function uN(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  ((e.prototype = Object.create(t && t.prototype, {
    constructor: { value: e, writable: !0, configurable: !0 },
  })),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    t && Cy(e, t));
}
function Cy(e, t) {
  return (
    (Cy = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (n, a) {
          return ((n.__proto__ = a), n);
        }),
    Cy(e, t)
  );
}
function ec(e, t, r) {
  return (
    (t = dE(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function dE(e) {
  var t = lN(e, "string");
  return ta(t) == "symbol" ? t : t + "";
}
function lN(e, t) {
  if (ta(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (ta(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
function sN(e, t) {
  if (e == null) return {};
  var r = cN(e, t),
    n,
    a;
  if (Object.getOwnPropertySymbols) {
    var u = Object.getOwnPropertySymbols(e);
    for (a = 0; a < u.length; a++)
      ((n = u[a]),
        !(t.indexOf(n) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, n) &&
          (r[n] = e[n]));
  }
  return r;
}
function cN(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
function fN(e) {
  return e.value;
}
function dN(e, t) {
  if (D.isValidElement(e)) return D.cloneElement(e, t);
  if (typeof e == "function") return D.createElement(e, t);
  t.ref;
  var r = sN(t, tN);
  return D.createElement(Km, r);
}
var $_ = 1,
  Xi = (function (e) {
    function t() {
      var r;
      rN(this, t);
      for (var n = arguments.length, a = new Array(n), u = 0; u < n; u++)
        a[u] = arguments[u];
      return (
        (r = iN(this, t, [].concat(a))),
        ec(r, "lastBoundingBox", { width: -1, height: -1 }),
        r
      );
    }
    return (
      uN(t, e),
      nN(
        t,
        [
          {
            key: "componentDidMount",
            value: function () {
              this.updateBBox();
            },
          },
          {
            key: "componentDidUpdate",
            value: function () {
              this.updateBBox();
            },
          },
          {
            key: "getBBox",
            value: function () {
              if (this.wrapperNode && this.wrapperNode.getBoundingClientRect) {
                var n = this.wrapperNode.getBoundingClientRect();
                return (
                  (n.height = this.wrapperNode.offsetHeight),
                  (n.width = this.wrapperNode.offsetWidth),
                  n
                );
              }
              return null;
            },
          },
          {
            key: "updateBBox",
            value: function () {
              var n = this.props.onBBoxUpdate,
                a = this.getBBox();
              a
                ? (Math.abs(a.width - this.lastBoundingBox.width) > $_ ||
                    Math.abs(a.height - this.lastBoundingBox.height) > $_) &&
                  ((this.lastBoundingBox.width = a.width),
                  (this.lastBoundingBox.height = a.height),
                  n && n(a))
                : (this.lastBoundingBox.width !== -1 ||
                    this.lastBoundingBox.height !== -1) &&
                  ((this.lastBoundingBox.width = -1),
                  (this.lastBoundingBox.height = -1),
                  n && n(null));
            },
          },
          {
            key: "getBBoxSnapshot",
            value: function () {
              return this.lastBoundingBox.width >= 0 &&
                this.lastBoundingBox.height >= 0
                ? Kr({}, this.lastBoundingBox)
                : { width: 0, height: 0 };
            },
          },
          {
            key: "getDefaultPosition",
            value: function (n) {
              var a = this.props,
                u = a.layout,
                l = a.align,
                c = a.verticalAlign,
                f = a.margin,
                p = a.chartWidth,
                v = a.chartHeight,
                h,
                m;
              if (
                !n ||
                ((n.left === void 0 || n.left === null) &&
                  (n.right === void 0 || n.right === null))
              )
                if (l === "center" && u === "vertical") {
                  var x = this.getBBoxSnapshot();
                  h = { left: ((p || 0) - x.width) / 2 };
                } else
                  h =
                    l === "right"
                      ? { right: (f && f.right) || 0 }
                      : { left: (f && f.left) || 0 };
              if (
                !n ||
                ((n.top === void 0 || n.top === null) &&
                  (n.bottom === void 0 || n.bottom === null))
              )
                if (c === "middle") {
                  var _ = this.getBBoxSnapshot();
                  m = { top: ((v || 0) - _.height) / 2 };
                } else
                  m =
                    c === "bottom"
                      ? { bottom: (f && f.bottom) || 0 }
                      : { top: (f && f.top) || 0 };
              return Kr(Kr({}, h), m);
            },
          },
          {
            key: "render",
            value: function () {
              var n = this,
                a = this.props,
                u = a.content,
                l = a.width,
                c = a.height,
                f = a.wrapperStyle,
                p = a.payloadUniqBy,
                v = a.payload,
                h = Kr(
                  Kr(
                    {
                      position: "absolute",
                      width: l || "auto",
                      height: c || "auto",
                    },
                    this.getDefaultPosition(f),
                  ),
                  f,
                );
              return D.createElement(
                "div",
                {
                  className: "recharts-legend-wrapper",
                  style: h,
                  ref: function (x) {
                    n.wrapperNode = x;
                  },
                },
                dN(u, Kr(Kr({}, this.props), {}, { payload: cE(v, p, fN) })),
              );
            },
          },
        ],
        [
          {
            key: "getWithHeight",
            value: function (n, a) {
              var u = Kr(Kr({}, this.defaultProps), n.props),
                l = u.layout;
              return l === "vertical" && le(n.props.height)
                ? { height: n.props.height }
                : l === "horizontal"
                  ? { width: n.props.width || a }
                  : null;
            },
          },
        ],
      )
    );
  })(oe.PureComponent);
ec(Xi, "displayName", "Legend");
ec(Xi, "defaultProps", {
  iconSize: 14,
  layout: "horizontal",
  align: "center",
  verticalAlign: "bottom",
});
var Kh, R_;
function pN() {
  if (R_) return Kh;
  R_ = 1;
  var e = yu(),
    t = Ym(),
    r = zt(),
    n = e ? e.isConcatSpreadable : void 0;
  function a(u) {
    return r(u) || t(u) || !!(n && u && u[n]);
  }
  return ((Kh = a), Kh);
}
var Xh, D_;
function pE() {
  if (D_) return Xh;
  D_ = 1;
  var e = tE(),
    t = pN();
  function r(n, a, u, l, c) {
    var f = -1,
      p = n.length;
    for (u || (u = t), c || (c = []); ++f < p; ) {
      var v = n[f];
      a > 0 && u(v)
        ? a > 1
          ? r(v, a - 1, u, l, c)
          : e(c, v)
        : l || (c[c.length] = v);
    }
    return c;
  }
  return ((Xh = r), Xh);
}
var Yh, L_;
function hN() {
  if (L_) return Yh;
  L_ = 1;
  function e(t) {
    return function (r, n, a) {
      for (var u = -1, l = Object(r), c = a(r), f = c.length; f--; ) {
        var p = c[t ? f : ++u];
        if (n(l[p], p, l) === !1) break;
      }
      return r;
    };
  }
  return ((Yh = e), Yh);
}
var Qh, B_;
function vN() {
  if (B_) return Qh;
  B_ = 1;
  var e = hN(),
    t = e();
  return ((Qh = t), Qh);
}
var Zh, q_;
function hE() {
  if (q_) return Zh;
  q_ = 1;
  var e = vN(),
    t = Js();
  function r(n, a) {
    return n && e(n, a, t);
  }
  return ((Zh = r), Zh);
}
var Jh, F_;
function yN() {
  if (F_) return Jh;
  F_ = 1;
  var e = gu();
  function t(r, n) {
    return function (a, u) {
      if (a == null) return a;
      if (!e(a)) return r(a, u);
      for (
        var l = a.length, c = n ? l : -1, f = Object(a);
        (n ? c-- : ++c < l) && u(f[c], c, f) !== !1;
      );
      return a;
    };
  }
  return ((Jh = t), Jh);
}
var ev, z_;
function eg() {
  if (z_) return ev;
  z_ = 1;
  var e = hE(),
    t = yN(),
    r = t(e);
  return ((ev = r), ev);
}
var tv, U_;
function vE() {
  if (U_) return tv;
  U_ = 1;
  var e = eg(),
    t = gu();
  function r(n, a) {
    var u = -1,
      l = t(n) ? Array(n.length) : [];
    return (
      e(n, function (c, f, p) {
        l[++u] = a(c, f, p);
      }),
      l
    );
  }
  return ((tv = r), tv);
}
var rv, W_;
function mN() {
  if (W_) return rv;
  W_ = 1;
  function e(t, r) {
    var n = t.length;
    for (t.sort(r); n--; ) t[n] = t[n].value;
    return t;
  }
  return ((rv = e), rv);
}
var nv, H_;
function gN() {
  if (H_) return nv;
  H_ = 1;
  var e = wa();
  function t(r, n) {
    if (r !== n) {
      var a = r !== void 0,
        u = r === null,
        l = r === r,
        c = e(r),
        f = n !== void 0,
        p = n === null,
        v = n === n,
        h = e(n);
      if (
        (!p && !h && !c && r > n) ||
        (c && f && v && !p && !h) ||
        (u && f && v) ||
        (!a && v) ||
        !l
      )
        return 1;
      if (
        (!u && !c && !h && r < n) ||
        (h && a && l && !u && !c) ||
        (p && a && l) ||
        (!f && l) ||
        !v
      )
        return -1;
    }
    return 0;
  }
  return ((nv = t), nv);
}
var iv, V_;
function bN() {
  if (V_) return iv;
  V_ = 1;
  var e = gN();
  function t(r, n, a) {
    for (
      var u = -1, l = r.criteria, c = n.criteria, f = l.length, p = a.length;
      ++u < f;
    ) {
      var v = e(l[u], c[u]);
      if (v) {
        if (u >= p) return v;
        var h = a[u];
        return v * (h == "desc" ? -1 : 1);
      }
    }
    return r.index - n.index;
  }
  return ((iv = t), iv);
}
var av, G_;
function xN() {
  if (G_) return av;
  G_ = 1;
  var e = qm(),
    t = Fm(),
    r = $n(),
    n = vE(),
    a = mN(),
    u = nE(),
    l = bN(),
    c = Oa(),
    f = zt();
  function p(v, h, m) {
    h.length
      ? (h = e(h, function (w) {
          return f(w)
            ? function (b) {
                return t(b, w.length === 1 ? w[0] : w);
              }
            : w;
        }))
      : (h = [c]);
    var x = -1;
    h = e(h, u(r));
    var _ = n(v, function (w, b, A) {
      var E = e(h, function (T) {
        return T(w);
      });
      return { criteria: E, index: ++x, value: w };
    });
    return a(_, function (w, b) {
      return l(w, b, m);
    });
  }
  return ((av = p), av);
}
var ov, K_;
function wN() {
  if (K_) return ov;
  K_ = 1;
  function e(t, r, n) {
    switch (n.length) {
      case 0:
        return t.call(r);
      case 1:
        return t.call(r, n[0]);
      case 2:
        return t.call(r, n[0], n[1]);
      case 3:
        return t.call(r, n[0], n[1], n[2]);
    }
    return t.apply(r, n);
  }
  return ((ov = e), ov);
}
var uv, X_;
function _N() {
  if (X_) return uv;
  X_ = 1;
  var e = wN(),
    t = Math.max;
  function r(n, a, u) {
    return (
      (a = t(a === void 0 ? n.length - 1 : a, 0)),
      function () {
        for (
          var l = arguments, c = -1, f = t(l.length - a, 0), p = Array(f);
          ++c < f;
        )
          p[c] = l[a + c];
        c = -1;
        for (var v = Array(a + 1); ++c < a; ) v[c] = l[c];
        return ((v[a] = u(p)), e(n, this, v));
      }
    );
  }
  return ((uv = r), uv);
}
var lv, Y_;
function SN() {
  if (Y_) return lv;
  Y_ = 1;
  function e(t) {
    return function () {
      return t;
    };
  }
  return ((lv = e), lv);
}
var sv, Q_;
function yE() {
  if (Q_) return sv;
  Q_ = 1;
  var e = pi(),
    t = (function () {
      try {
        var r = e(Object, "defineProperty");
        return (r({}, "", {}), r);
      } catch {}
    })();
  return ((sv = t), sv);
}
var cv, Z_;
function ON() {
  if (Z_) return cv;
  Z_ = 1;
  var e = SN(),
    t = yE(),
    r = Oa(),
    n = t
      ? function (a, u) {
          return t(a, "toString", {
            configurable: !0,
            enumerable: !1,
            value: e(u),
            writable: !0,
          });
        }
      : r;
  return ((cv = n), cv);
}
var fv, J_;
function PN() {
  if (J_) return fv;
  J_ = 1;
  var e = 800,
    t = 16,
    r = Date.now;
  function n(a) {
    var u = 0,
      l = 0;
    return function () {
      var c = r(),
        f = t - (c - l);
      if (((l = c), f > 0)) {
        if (++u >= e) return arguments[0];
      } else u = 0;
      return a.apply(void 0, arguments);
    };
  }
  return ((fv = n), fv);
}
var dv, eS;
function AN() {
  if (eS) return dv;
  eS = 1;
  var e = ON(),
    t = PN(),
    r = t(e);
  return ((dv = r), dv);
}
var pv, tS;
function EN() {
  if (tS) return pv;
  tS = 1;
  var e = Oa(),
    t = _N(),
    r = AN();
  function n(a, u) {
    return r(t(a, u, e), a + "");
  }
  return ((pv = n), pv);
}
var hv, rS;
function tc() {
  if (rS) return hv;
  rS = 1;
  var e = Dm(),
    t = gu(),
    r = Qm(),
    n = Nn();
  function a(u, l, c) {
    if (!n(c)) return !1;
    var f = typeof l;
    return (f == "number" ? t(c) && r(l, c.length) : f == "string" && l in c)
      ? e(c[l], u)
      : !1;
  }
  return ((hv = a), hv);
}
var vv, nS;
function TN() {
  if (nS) return vv;
  nS = 1;
  var e = pE(),
    t = xN(),
    r = EN(),
    n = tc(),
    a = r(function (u, l) {
      if (u == null) return [];
      var c = l.length;
      return (
        c > 1 && n(u, l[0], l[1])
          ? (l = [])
          : c > 2 && n(l[0], l[1], l[2]) && (l = [l[0]]),
        t(u, e(l, 1), [])
      );
    });
  return ((vv = a), vv);
}
var jN = TN();
const tg = qe(jN);
function Do(e) {
  "@babel/helpers - typeof";
  return (
    (Do =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    Do(e)
  );
}
function My() {
  return (
    (My = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    My.apply(this, arguments)
  );
}
function kN(e, t) {
  return NN(e) || IN(e, t) || MN(e, t) || CN();
}
function CN() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function MN(e, t) {
  if (e) {
    if (typeof e == "string") return iS(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (r === "Object" && e.constructor && (r = e.constructor.name),
      r === "Map" || r === "Set")
    )
      return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))
      return iS(e, t);
  }
}
function iS(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function IN(e, t) {
  var r =
    e == null
      ? null
      : (typeof Symbol < "u" && e[Symbol.iterator]) || e["@@iterator"];
  if (r != null) {
    var n,
      a,
      u,
      l,
      c = [],
      f = !0,
      p = !1;
    try {
      if (((u = (r = r.call(e)).next), t !== 0))
        for (
          ;
          !(f = (n = u.call(r)).done) && (c.push(n.value), c.length !== t);
          f = !0
        );
    } catch (v) {
      ((p = !0), (a = v));
    } finally {
      try {
        if (!f && r.return != null && ((l = r.return()), Object(l) !== l))
          return;
      } finally {
        if (p) throw a;
      }
    }
    return c;
  }
}
function NN(e) {
  if (Array.isArray(e)) return e;
}
function aS(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (a) {
        return Object.getOwnPropertyDescriptor(e, a).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function yv(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? aS(Object(r), !0).forEach(function (n) {
          $N(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : aS(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function $N(e, t, r) {
  return (
    (t = RN(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function RN(e) {
  var t = DN(e, "string");
  return Do(t) == "symbol" ? t : t + "";
}
function DN(e, t) {
  if (Do(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Do(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function LN(e) {
  return Array.isArray(e) && dt(e[0]) && dt(e[1]) ? e.join(" ~ ") : e;
}
var BN = function (t) {
  var r = t.separator,
    n = r === void 0 ? " : " : r,
    a = t.contentStyle,
    u = a === void 0 ? {} : a,
    l = t.itemStyle,
    c = l === void 0 ? {} : l,
    f = t.labelStyle,
    p = f === void 0 ? {} : f,
    v = t.payload,
    h = t.formatter,
    m = t.itemSorter,
    x = t.wrapperClassName,
    _ = t.labelClassName,
    w = t.label,
    b = t.labelFormatter,
    A = t.accessibilityLayer,
    E = A === void 0 ? !1 : A,
    T = function () {
      if (v && v.length) {
        var L = { padding: 0, margin: 0 },
          H = (m ? tg(v, m) : v).map(function (G, K) {
            if (G.type === "none") return null;
            var ee = yv(
                {
                  display: "block",
                  paddingTop: 4,
                  paddingBottom: 4,
                  color: G.color || "#000",
                },
                c,
              ),
              J = G.formatter || h || LN,
              W = G.value,
              Z = G.name,
              X = W,
              I = Z;
            if (J && X != null && I != null) {
              var q = J(W, Z, G, K, v);
              if (Array.isArray(q)) {
                var se = kN(q, 2);
                ((X = se[0]), (I = se[1]));
              } else X = q;
            }
            return D.createElement(
              "li",
              {
                className: "recharts-tooltip-item",
                key: "tooltip-item-".concat(K),
                style: ee,
              },
              dt(I)
                ? D.createElement(
                    "span",
                    { className: "recharts-tooltip-item-name" },
                    I,
                  )
                : null,
              dt(I)
                ? D.createElement(
                    "span",
                    { className: "recharts-tooltip-item-separator" },
                    n,
                  )
                : null,
              D.createElement(
                "span",
                { className: "recharts-tooltip-item-value" },
                X,
              ),
              D.createElement(
                "span",
                { className: "recharts-tooltip-item-unit" },
                G.unit || "",
              ),
            );
          });
        return D.createElement(
          "ul",
          { className: "recharts-tooltip-item-list", style: L },
          H,
        );
      }
      return null;
    },
    j = yv(
      {
        margin: 0,
        padding: 10,
        backgroundColor: "#fff",
        border: "1px solid #ccc",
        whiteSpace: "nowrap",
      },
      u,
    ),
    S = yv({ margin: 0 }, p),
    O = !ke(w),
    k = O ? w : "",
    M = Ne("recharts-default-tooltip", x),
    $ = Ne("recharts-tooltip-label", _);
  O && b && v !== void 0 && v !== null && (k = b(w, v));
  var V = E ? { role: "status", "aria-live": "assertive" } : {};
  return D.createElement(
    "div",
    My({ className: M, style: j }, V),
    D.createElement(
      "p",
      { className: $, style: S },
      D.isValidElement(k) ? k : "".concat(k),
    ),
    T(),
  );
};
function Lo(e) {
  "@babel/helpers - typeof";
  return (
    (Lo =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    Lo(e)
  );
}
function $l(e, t, r) {
  return (
    (t = qN(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function qN(e) {
  var t = FN(e, "string");
  return Lo(t) == "symbol" ? t : t + "";
}
function FN(e, t) {
  if (Lo(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Lo(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var go = "recharts-tooltip-wrapper",
  zN = { visibility: "hidden" };
function UN(e) {
  var t = e.coordinate,
    r = e.translateX,
    n = e.translateY;
  return Ne(
    go,
    $l(
      $l(
        $l(
          $l({}, "".concat(go, "-right"), le(r) && t && le(t.x) && r >= t.x),
          "".concat(go, "-left"),
          le(r) && t && le(t.x) && r < t.x,
        ),
        "".concat(go, "-bottom"),
        le(n) && t && le(t.y) && n >= t.y,
      ),
      "".concat(go, "-top"),
      le(n) && t && le(t.y) && n < t.y,
    ),
  );
}
function oS(e) {
  var t = e.allowEscapeViewBox,
    r = e.coordinate,
    n = e.key,
    a = e.offsetTopLeft,
    u = e.position,
    l = e.reverseDirection,
    c = e.tooltipDimension,
    f = e.viewBox,
    p = e.viewBoxDimension;
  if (u && le(u[n])) return u[n];
  var v = r[n] - c - a,
    h = r[n] + a;
  if (t[n]) return l[n] ? v : h;
  if (l[n]) {
    var m = v,
      x = f[n];
    return m < x ? Math.max(h, f[n]) : Math.max(v, f[n]);
  }
  var _ = h + c,
    w = f[n] + p;
  return _ > w ? Math.max(v, f[n]) : Math.max(h, f[n]);
}
function WN(e) {
  var t = e.translateX,
    r = e.translateY,
    n = e.useTranslate3d;
  return {
    transform: n
      ? "translate3d(".concat(t, "px, ").concat(r, "px, 0)")
      : "translate(".concat(t, "px, ").concat(r, "px)"),
  };
}
function HN(e) {
  var t = e.allowEscapeViewBox,
    r = e.coordinate,
    n = e.offsetTopLeft,
    a = e.position,
    u = e.reverseDirection,
    l = e.tooltipBox,
    c = e.useTranslate3d,
    f = e.viewBox,
    p,
    v,
    h;
  return (
    l.height > 0 && l.width > 0 && r
      ? ((v = oS({
          allowEscapeViewBox: t,
          coordinate: r,
          key: "x",
          offsetTopLeft: n,
          position: a,
          reverseDirection: u,
          tooltipDimension: l.width,
          viewBox: f,
          viewBoxDimension: f.width,
        })),
        (h = oS({
          allowEscapeViewBox: t,
          coordinate: r,
          key: "y",
          offsetTopLeft: n,
          position: a,
          reverseDirection: u,
          tooltipDimension: l.height,
          viewBox: f,
          viewBoxDimension: f.height,
        })),
        (p = WN({ translateX: v, translateY: h, useTranslate3d: c })))
      : (p = zN),
    {
      cssProperties: p,
      cssClasses: UN({ translateX: v, translateY: h, coordinate: r }),
    }
  );
}
function ra(e) {
  "@babel/helpers - typeof";
  return (
    (ra =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    ra(e)
  );
}
function uS(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (a) {
        return Object.getOwnPropertyDescriptor(e, a).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function lS(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? uS(Object(r), !0).forEach(function (n) {
          Ny(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : uS(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function VN(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function GN(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    ((n.enumerable = n.enumerable || !1),
      (n.configurable = !0),
      "value" in n && (n.writable = !0),
      Object.defineProperty(e, gE(n.key), n));
  }
}
function KN(e, t, r) {
  return (
    t && GN(e.prototype, t),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function XN(e, t, r) {
  return (
    (t = rs(t)),
    YN(
      e,
      mE() ? Reflect.construct(t, r || [], rs(e).constructor) : t.apply(e, r),
    )
  );
}
function YN(e, t) {
  if (t && (ra(t) === "object" || typeof t == "function")) return t;
  if (t !== void 0)
    throw new TypeError(
      "Derived constructors may only return object or undefined",
    );
  return QN(e);
}
function QN(e) {
  if (e === void 0)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called",
    );
  return e;
}
function mE() {
  try {
    var e = !Boolean.prototype.valueOf.call(
      Reflect.construct(Boolean, [], function () {}),
    );
  } catch {}
  return (mE = function () {
    return !!e;
  })();
}
function rs(e) {
  return (
    (rs = Object.setPrototypeOf
      ? Object.getPrototypeOf.bind()
      : function (r) {
          return r.__proto__ || Object.getPrototypeOf(r);
        }),
    rs(e)
  );
}
function ZN(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  ((e.prototype = Object.create(t && t.prototype, {
    constructor: { value: e, writable: !0, configurable: !0 },
  })),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    t && Iy(e, t));
}
function Iy(e, t) {
  return (
    (Iy = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (n, a) {
          return ((n.__proto__ = a), n);
        }),
    Iy(e, t)
  );
}
function Ny(e, t, r) {
  return (
    (t = gE(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function gE(e) {
  var t = JN(e, "string");
  return ra(t) == "symbol" ? t : t + "";
}
function JN(e, t) {
  if (ra(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (ra(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
var sS = 1,
  e$ = (function (e) {
    function t() {
      var r;
      VN(this, t);
      for (var n = arguments.length, a = new Array(n), u = 0; u < n; u++)
        a[u] = arguments[u];
      return (
        (r = XN(this, t, [].concat(a))),
        Ny(r, "state", {
          dismissed: !1,
          dismissedAtCoordinate: { x: 0, y: 0 },
          lastBoundingBox: { width: -1, height: -1 },
        }),
        Ny(r, "handleKeyDown", function (l) {
          if (l.key === "Escape") {
            var c, f, p, v;
            r.setState({
              dismissed: !0,
              dismissedAtCoordinate: {
                x:
                  (c =
                    (f = r.props.coordinate) === null || f === void 0
                      ? void 0
                      : f.x) !== null && c !== void 0
                    ? c
                    : 0,
                y:
                  (p =
                    (v = r.props.coordinate) === null || v === void 0
                      ? void 0
                      : v.y) !== null && p !== void 0
                    ? p
                    : 0,
              },
            });
          }
        }),
        r
      );
    }
    return (
      ZN(t, e),
      KN(t, [
        {
          key: "updateBBox",
          value: function () {
            if (this.wrapperNode && this.wrapperNode.getBoundingClientRect) {
              var n = this.wrapperNode.getBoundingClientRect();
              (Math.abs(n.width - this.state.lastBoundingBox.width) > sS ||
                Math.abs(n.height - this.state.lastBoundingBox.height) > sS) &&
                this.setState({
                  lastBoundingBox: { width: n.width, height: n.height },
                });
            } else
              (this.state.lastBoundingBox.width !== -1 ||
                this.state.lastBoundingBox.height !== -1) &&
                this.setState({ lastBoundingBox: { width: -1, height: -1 } });
          },
        },
        {
          key: "componentDidMount",
          value: function () {
            (document.addEventListener("keydown", this.handleKeyDown),
              this.updateBBox());
          },
        },
        {
          key: "componentWillUnmount",
          value: function () {
            document.removeEventListener("keydown", this.handleKeyDown);
          },
        },
        {
          key: "componentDidUpdate",
          value: function () {
            var n, a;
            (this.props.active && this.updateBBox(),
              this.state.dismissed &&
                (((n = this.props.coordinate) === null || n === void 0
                  ? void 0
                  : n.x) !== this.state.dismissedAtCoordinate.x ||
                  ((a = this.props.coordinate) === null || a === void 0
                    ? void 0
                    : a.y) !== this.state.dismissedAtCoordinate.y) &&
                (this.state.dismissed = !1));
          },
        },
        {
          key: "render",
          value: function () {
            var n = this,
              a = this.props,
              u = a.active,
              l = a.allowEscapeViewBox,
              c = a.animationDuration,
              f = a.animationEasing,
              p = a.children,
              v = a.coordinate,
              h = a.hasPayload,
              m = a.isAnimationActive,
              x = a.offset,
              _ = a.position,
              w = a.reverseDirection,
              b = a.useTranslate3d,
              A = a.viewBox,
              E = a.wrapperStyle,
              T = HN({
                allowEscapeViewBox: l,
                coordinate: v,
                offsetTopLeft: x,
                position: _,
                reverseDirection: w,
                tooltipBox: this.state.lastBoundingBox,
                useTranslate3d: b,
                viewBox: A,
              }),
              j = T.cssClasses,
              S = T.cssProperties,
              O = lS(
                lS(
                  {
                    transition:
                      m && u ? "transform ".concat(c, "ms ").concat(f) : void 0,
                  },
                  S,
                ),
                {},
                {
                  pointerEvents: "none",
                  visibility:
                    !this.state.dismissed && u && h ? "visible" : "hidden",
                  position: "absolute",
                  top: 0,
                  left: 0,
                },
                E,
              );
            return D.createElement(
              "div",
              {
                tabIndex: -1,
                className: j,
                style: O,
                ref: function (M) {
                  n.wrapperNode = M;
                },
              },
              p,
            );
          },
        },
      ])
    );
  })(oe.PureComponent),
  t$ = function () {
    return !(
      typeof window < "u" &&
      window.document &&
      window.document.createElement &&
      window.setTimeout
    );
  },
  Pa = { isSsr: t$() };
function na(e) {
  "@babel/helpers - typeof";
  return (
    (na =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    na(e)
  );
}
function cS(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (a) {
        return Object.getOwnPropertyDescriptor(e, a).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function fS(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? cS(Object(r), !0).forEach(function (n) {
          rg(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : cS(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function r$(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function n$(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    ((n.enumerable = n.enumerable || !1),
      (n.configurable = !0),
      "value" in n && (n.writable = !0),
      Object.defineProperty(e, xE(n.key), n));
  }
}
function i$(e, t, r) {
  return (
    t && n$(e.prototype, t),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function a$(e, t, r) {
  return (
    (t = ns(t)),
    o$(
      e,
      bE() ? Reflect.construct(t, r || [], ns(e).constructor) : t.apply(e, r),
    )
  );
}
function o$(e, t) {
  if (t && (na(t) === "object" || typeof t == "function")) return t;
  if (t !== void 0)
    throw new TypeError(
      "Derived constructors may only return object or undefined",
    );
  return u$(e);
}
function u$(e) {
  if (e === void 0)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called",
    );
  return e;
}
function bE() {
  try {
    var e = !Boolean.prototype.valueOf.call(
      Reflect.construct(Boolean, [], function () {}),
    );
  } catch {}
  return (bE = function () {
    return !!e;
  })();
}
function ns(e) {
  return (
    (ns = Object.setPrototypeOf
      ? Object.getPrototypeOf.bind()
      : function (r) {
          return r.__proto__ || Object.getPrototypeOf(r);
        }),
    ns(e)
  );
}
function l$(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  ((e.prototype = Object.create(t && t.prototype, {
    constructor: { value: e, writable: !0, configurable: !0 },
  })),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    t && $y(e, t));
}
function $y(e, t) {
  return (
    ($y = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (n, a) {
          return ((n.__proto__ = a), n);
        }),
    $y(e, t)
  );
}
function rg(e, t, r) {
  return (
    (t = xE(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function xE(e) {
  var t = s$(e, "string");
  return na(t) == "symbol" ? t : t + "";
}
function s$(e, t) {
  if (na(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (na(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
function c$(e) {
  return e.dataKey;
}
function f$(e, t) {
  return D.isValidElement(e)
    ? D.cloneElement(e, t)
    : typeof e == "function"
      ? D.createElement(e, t)
      : D.createElement(BN, t);
}
var Ir = (function (e) {
  function t() {
    return (r$(this, t), a$(this, t, arguments));
  }
  return (
    l$(t, e),
    i$(t, [
      {
        key: "render",
        value: function () {
          var n = this,
            a = this.props,
            u = a.active,
            l = a.allowEscapeViewBox,
            c = a.animationDuration,
            f = a.animationEasing,
            p = a.content,
            v = a.coordinate,
            h = a.filterNull,
            m = a.isAnimationActive,
            x = a.offset,
            _ = a.payload,
            w = a.payloadUniqBy,
            b = a.position,
            A = a.reverseDirection,
            E = a.useTranslate3d,
            T = a.viewBox,
            j = a.wrapperStyle,
            S = _ ?? [];
          h &&
            S.length &&
            (S = cE(
              _.filter(function (k) {
                return (
                  k.value != null && (k.hide !== !0 || n.props.includeHidden)
                );
              }),
              w,
              c$,
            ));
          var O = S.length > 0;
          return D.createElement(
            e$,
            {
              allowEscapeViewBox: l,
              animationDuration: c,
              animationEasing: f,
              isAnimationActive: m,
              active: u,
              coordinate: v,
              hasPayload: O,
              offset: x,
              position: b,
              reverseDirection: A,
              useTranslate3d: E,
              viewBox: T,
              wrapperStyle: j,
            },
            f$(p, fS(fS({}, this.props), {}, { payload: S })),
          );
        },
      },
    ])
  );
})(oe.PureComponent);
rg(Ir, "displayName", "Tooltip");
rg(Ir, "defaultProps", {
  accessibilityLayer: !1,
  allowEscapeViewBox: { x: !1, y: !1 },
  animationDuration: 400,
  animationEasing: "ease",
  contentStyle: {},
  coordinate: { x: 0, y: 0 },
  cursor: !0,
  cursorStyle: {},
  filterNull: !0,
  isAnimationActive: !Pa.isSsr,
  itemStyle: {},
  labelStyle: {},
  offset: 10,
  reverseDirection: { x: !1, y: !1 },
  separator: " : ",
  trigger: "hover",
  useTranslate3d: !1,
  viewBox: { x: 0, y: 0, height: 0, width: 0 },
  wrapperStyle: {},
});
var mv, dS;
function d$() {
  if (dS) return mv;
  dS = 1;
  var e = Br(),
    t = function () {
      return e.Date.now();
    };
  return ((mv = t), mv);
}
var gv, pS;
function p$() {
  if (pS) return gv;
  pS = 1;
  var e = /\s/;
  function t(r) {
    for (var n = r.length; n-- && e.test(r.charAt(n)); );
    return n;
  }
  return ((gv = t), gv);
}
var bv, hS;
function h$() {
  if (hS) return bv;
  hS = 1;
  var e = p$(),
    t = /^\s+/;
  function r(n) {
    return n && n.slice(0, e(n) + 1).replace(t, "");
  }
  return ((bv = r), bv);
}
var xv, vS;
function wE() {
  if (vS) return xv;
  vS = 1;
  var e = h$(),
    t = Nn(),
    r = wa(),
    n = NaN,
    a = /^[-+]0x[0-9a-f]+$/i,
    u = /^0b[01]+$/i,
    l = /^0o[0-7]+$/i,
    c = parseInt;
  function f(p) {
    if (typeof p == "number") return p;
    if (r(p)) return n;
    if (t(p)) {
      var v = typeof p.valueOf == "function" ? p.valueOf() : p;
      p = t(v) ? v + "" : v;
    }
    if (typeof p != "string") return p === 0 ? p : +p;
    p = e(p);
    var h = u.test(p);
    return h || l.test(p) ? c(p.slice(2), h ? 2 : 8) : a.test(p) ? n : +p;
  }
  return ((xv = f), xv);
}
var wv, yS;
function v$() {
  if (yS) return wv;
  yS = 1;
  var e = Nn(),
    t = d$(),
    r = wE(),
    n = "Expected a function",
    a = Math.max,
    u = Math.min;
  function l(c, f, p) {
    var v,
      h,
      m,
      x,
      _,
      w,
      b = 0,
      A = !1,
      E = !1,
      T = !0;
    if (typeof c != "function") throw new TypeError(n);
    ((f = r(f) || 0),
      e(p) &&
        ((A = !!p.leading),
        (E = "maxWait" in p),
        (m = E ? a(r(p.maxWait) || 0, f) : m),
        (T = "trailing" in p ? !!p.trailing : T)));
    function j(H) {
      var G = v,
        K = h;
      return ((v = h = void 0), (b = H), (x = c.apply(K, G)), x);
    }
    function S(H) {
      return ((b = H), (_ = setTimeout(M, f)), A ? j(H) : x);
    }
    function O(H) {
      var G = H - w,
        K = H - b,
        ee = f - G;
      return E ? u(ee, m - K) : ee;
    }
    function k(H) {
      var G = H - w,
        K = H - b;
      return w === void 0 || G >= f || G < 0 || (E && K >= m);
    }
    function M() {
      var H = t();
      if (k(H)) return $(H);
      _ = setTimeout(M, O(H));
    }
    function $(H) {
      return ((_ = void 0), T && v ? j(H) : ((v = h = void 0), x));
    }
    function V() {
      (_ !== void 0 && clearTimeout(_), (b = 0), (v = w = h = _ = void 0));
    }
    function B() {
      return _ === void 0 ? x : $(t());
    }
    function L() {
      var H = t(),
        G = k(H);
      if (((v = arguments), (h = this), (w = H), G)) {
        if (_ === void 0) return S(w);
        if (E) return (clearTimeout(_), (_ = setTimeout(M, f)), j(w));
      }
      return (_ === void 0 && (_ = setTimeout(M, f)), x);
    }
    return ((L.cancel = V), (L.flush = B), L);
  }
  return ((wv = l), wv);
}
var _v, mS;
function y$() {
  if (mS) return _v;
  mS = 1;
  var e = v$(),
    t = Nn(),
    r = "Expected a function";
  function n(a, u, l) {
    var c = !0,
      f = !0;
    if (typeof a != "function") throw new TypeError(r);
    return (
      t(l) &&
        ((c = "leading" in l ? !!l.leading : c),
        (f = "trailing" in l ? !!l.trailing : f)),
      e(a, u, { leading: c, maxWait: u, trailing: f })
    );
  }
  return ((_v = n), _v);
}
var m$ = y$();
const g$ = qe(m$);
var _E = function (t) {
  return null;
};
_E.displayName = "Cell";
function Bo(e) {
  "@babel/helpers - typeof";
  return (
    (Bo =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    Bo(e)
  );
}
function gS(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (a) {
        return Object.getOwnPropertyDescriptor(e, a).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function Ry(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? gS(Object(r), !0).forEach(function (n) {
          b$(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : gS(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function b$(e, t, r) {
  return (
    (t = x$(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function x$(e) {
  var t = w$(e, "string");
  return Bo(t) == "symbol" ? t : t + "";
}
function w$(e, t) {
  if (Bo(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Bo(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var zi = { widthCache: {}, cacheCount: 0 },
  _$ = 2e3,
  S$ = {
    position: "absolute",
    top: "-20000px",
    left: 0,
    padding: 0,
    margin: 0,
    border: "none",
    whiteSpace: "pre",
  },
  bS = "recharts_measurement_span";
function O$(e) {
  var t = Ry({}, e);
  return (
    Object.keys(t).forEach(function (r) {
      t[r] || delete t[r];
    }),
    t
  );
}
var ko = function (t) {
    var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
    if (t == null || Pa.isSsr) return { width: 0, height: 0 };
    var n = O$(r),
      a = JSON.stringify({ text: t, copyStyle: n });
    if (zi.widthCache[a]) return zi.widthCache[a];
    try {
      var u = document.getElementById(bS);
      u ||
        ((u = document.createElement("span")),
        u.setAttribute("id", bS),
        u.setAttribute("aria-hidden", "true"),
        document.body.appendChild(u));
      var l = Ry(Ry({}, S$), n);
      (Object.assign(u.style, l), (u.textContent = "".concat(t)));
      var c = u.getBoundingClientRect(),
        f = { width: c.width, height: c.height };
      return (
        (zi.widthCache[a] = f),
        ++zi.cacheCount > _$ && ((zi.cacheCount = 0), (zi.widthCache = {})),
        f
      );
    } catch {
      return { width: 0, height: 0 };
    }
  },
  P$ = function (t) {
    return {
      top: t.top + window.scrollY - document.documentElement.clientTop,
      left: t.left + window.scrollX - document.documentElement.clientLeft,
    };
  };
function qo(e) {
  "@babel/helpers - typeof";
  return (
    (qo =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    qo(e)
  );
}
function is(e, t) {
  return j$(e) || T$(e, t) || E$(e, t) || A$();
}
function A$() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function E$(e, t) {
  if (e) {
    if (typeof e == "string") return xS(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (r === "Object" && e.constructor && (r = e.constructor.name),
      r === "Map" || r === "Set")
    )
      return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))
      return xS(e, t);
  }
}
function xS(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function T$(e, t) {
  var r =
    e == null
      ? null
      : (typeof Symbol < "u" && e[Symbol.iterator]) || e["@@iterator"];
  if (r != null) {
    var n,
      a,
      u,
      l,
      c = [],
      f = !0,
      p = !1;
    try {
      if (((u = (r = r.call(e)).next), t === 0)) {
        if (Object(r) !== r) return;
        f = !1;
      } else
        for (
          ;
          !(f = (n = u.call(r)).done) && (c.push(n.value), c.length !== t);
          f = !0
        );
    } catch (v) {
      ((p = !0), (a = v));
    } finally {
      try {
        if (!f && r.return != null && ((l = r.return()), Object(l) !== l))
          return;
      } finally {
        if (p) throw a;
      }
    }
    return c;
  }
}
function j$(e) {
  if (Array.isArray(e)) return e;
}
function k$(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function wS(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    ((n.enumerable = n.enumerable || !1),
      (n.configurable = !0),
      "value" in n && (n.writable = !0),
      Object.defineProperty(e, M$(n.key), n));
  }
}
function C$(e, t, r) {
  return (
    t && wS(e.prototype, t),
    r && wS(e, r),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function M$(e) {
  var t = I$(e, "string");
  return qo(t) == "symbol" ? t : t + "";
}
function I$(e, t) {
  if (qo(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (qo(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
var _S = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([*/])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
  SS = /(-?\d+(?:\.\d+)?[a-zA-Z%]*)([+-])(-?\d+(?:\.\d+)?[a-zA-Z%]*)/,
  N$ = /^px|cm|vh|vw|em|rem|%|mm|in|pt|pc|ex|ch|vmin|vmax|Q$/,
  $$ = /(-?\d+(?:\.\d+)?)([a-zA-Z%]+)?/,
  SE = {
    cm: 96 / 2.54,
    mm: 96 / 25.4,
    pt: 96 / 72,
    pc: 96 / 6,
    in: 96,
    Q: 96 / (2.54 * 40),
    px: 1,
  },
  R$ = Object.keys(SE),
  Hi = "NaN";
function D$(e, t) {
  return e * SE[t];
}
var Rl = (function () {
  function e(t, r) {
    (k$(this, e),
      (this.num = t),
      (this.unit = r),
      (this.num = t),
      (this.unit = r),
      Number.isNaN(t) && (this.unit = ""),
      r !== "" && !N$.test(r) && ((this.num = NaN), (this.unit = "")),
      R$.includes(r) && ((this.num = D$(t, r)), (this.unit = "px")));
  }
  return C$(
    e,
    [
      {
        key: "add",
        value: function (r) {
          return this.unit !== r.unit
            ? new e(NaN, "")
            : new e(this.num + r.num, this.unit);
        },
      },
      {
        key: "subtract",
        value: function (r) {
          return this.unit !== r.unit
            ? new e(NaN, "")
            : new e(this.num - r.num, this.unit);
        },
      },
      {
        key: "multiply",
        value: function (r) {
          return this.unit !== "" && r.unit !== "" && this.unit !== r.unit
            ? new e(NaN, "")
            : new e(this.num * r.num, this.unit || r.unit);
        },
      },
      {
        key: "divide",
        value: function (r) {
          return this.unit !== "" && r.unit !== "" && this.unit !== r.unit
            ? new e(NaN, "")
            : new e(this.num / r.num, this.unit || r.unit);
        },
      },
      {
        key: "toString",
        value: function () {
          return "".concat(this.num).concat(this.unit);
        },
      },
      {
        key: "isNaN",
        value: function () {
          return Number.isNaN(this.num);
        },
      },
    ],
    [
      {
        key: "parse",
        value: function (r) {
          var n,
            a = (n = $$.exec(r)) !== null && n !== void 0 ? n : [],
            u = is(a, 3),
            l = u[1],
            c = u[2];
          return new e(parseFloat(l), c ?? "");
        },
      },
    ],
  );
})();
function OE(e) {
  if (e.includes(Hi)) return Hi;
  for (var t = e; t.includes("*") || t.includes("/"); ) {
    var r,
      n = (r = _S.exec(t)) !== null && r !== void 0 ? r : [],
      a = is(n, 4),
      u = a[1],
      l = a[2],
      c = a[3],
      f = Rl.parse(u ?? ""),
      p = Rl.parse(c ?? ""),
      v = l === "*" ? f.multiply(p) : f.divide(p);
    if (v.isNaN()) return Hi;
    t = t.replace(_S, v.toString());
  }
  for (; t.includes("+") || /.-\d+(?:\.\d+)?/.test(t); ) {
    var h,
      m = (h = SS.exec(t)) !== null && h !== void 0 ? h : [],
      x = is(m, 4),
      _ = x[1],
      w = x[2],
      b = x[3],
      A = Rl.parse(_ ?? ""),
      E = Rl.parse(b ?? ""),
      T = w === "+" ? A.add(E) : A.subtract(E);
    if (T.isNaN()) return Hi;
    t = t.replace(SS, T.toString());
  }
  return t;
}
var OS = /\(([^()]*)\)/;
function L$(e) {
  for (var t = e; t.includes("("); ) {
    var r = OS.exec(t),
      n = is(r, 2),
      a = n[1];
    t = t.replace(OS, OE(a));
  }
  return t;
}
function B$(e) {
  var t = e.replace(/\s+/g, "");
  return ((t = L$(t)), (t = OE(t)), t);
}
function q$(e) {
  try {
    return B$(e);
  } catch {
    return Hi;
  }
}
function Sv(e) {
  var t = q$(e.slice(5, -1));
  return t === Hi ? "" : t;
}
var F$ = [
    "x",
    "y",
    "lineHeight",
    "capHeight",
    "scaleToFit",
    "textAnchor",
    "verticalAnchor",
    "fill",
  ],
  z$ = ["dx", "dy", "angle", "className", "breakAll"];
function Dy() {
  return (
    (Dy = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    Dy.apply(this, arguments)
  );
}
function PS(e, t) {
  if (e == null) return {};
  var r = U$(e, t),
    n,
    a;
  if (Object.getOwnPropertySymbols) {
    var u = Object.getOwnPropertySymbols(e);
    for (a = 0; a < u.length; a++)
      ((n = u[a]),
        !(t.indexOf(n) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, n) &&
          (r[n] = e[n]));
  }
  return r;
}
function U$(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
function AS(e, t) {
  return G$(e) || V$(e, t) || H$(e, t) || W$();
}
function W$() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function H$(e, t) {
  if (e) {
    if (typeof e == "string") return ES(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (r === "Object" && e.constructor && (r = e.constructor.name),
      r === "Map" || r === "Set")
    )
      return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))
      return ES(e, t);
  }
}
function ES(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function V$(e, t) {
  var r =
    e == null
      ? null
      : (typeof Symbol < "u" && e[Symbol.iterator]) || e["@@iterator"];
  if (r != null) {
    var n,
      a,
      u,
      l,
      c = [],
      f = !0,
      p = !1;
    try {
      if (((u = (r = r.call(e)).next), t === 0)) {
        if (Object(r) !== r) return;
        f = !1;
      } else
        for (
          ;
          !(f = (n = u.call(r)).done) && (c.push(n.value), c.length !== t);
          f = !0
        );
    } catch (v) {
      ((p = !0), (a = v));
    } finally {
      try {
        if (!f && r.return != null && ((l = r.return()), Object(l) !== l))
          return;
      } finally {
        if (p) throw a;
      }
    }
    return c;
  }
}
function G$(e) {
  if (Array.isArray(e)) return e;
}
var PE = /[ \f\n\r\t\v\u2028\u2029]+/,
  AE = function (t) {
    var r = t.children,
      n = t.breakAll,
      a = t.style;
    try {
      var u = [];
      ke(r) ||
        (n ? (u = r.toString().split("")) : (u = r.toString().split(PE)));
      var l = u.map(function (f) {
          return { word: f, width: ko(f, a).width };
        }),
        c = n ? 0 : ko(" ", a).width;
      return { wordsWithComputedWidth: l, spaceWidth: c };
    } catch {
      return null;
    }
  },
  K$ = function (t, r, n, a, u) {
    var l = t.maxLines,
      c = t.children,
      f = t.style,
      p = t.breakAll,
      v = le(l),
      h = c,
      m = function () {
        var K =
          arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [];
        return K.reduce(function (ee, J) {
          var W = J.word,
            Z = J.width,
            X = ee[ee.length - 1];
          if (X && (a == null || u || X.width + Z + n < Number(a)))
            (X.words.push(W), (X.width += Z + n));
          else {
            var I = { words: [W], width: Z };
            ee.push(I);
          }
          return ee;
        }, []);
      },
      x = m(r),
      _ = function (K) {
        return K.reduce(function (ee, J) {
          return ee.width > J.width ? ee : J;
        });
      };
    if (!v) return x;
    for (
      var w = "…",
        b = function (K) {
          var ee = h.slice(0, K),
            J = AE({
              breakAll: p,
              style: f,
              children: ee + w,
            }).wordsWithComputedWidth,
            W = m(J),
            Z = W.length > l || _(W).width > Number(a);
          return [Z, W];
        },
        A = 0,
        E = h.length - 1,
        T = 0,
        j;
      A <= E && T <= h.length - 1;
    ) {
      var S = Math.floor((A + E) / 2),
        O = S - 1,
        k = b(O),
        M = AS(k, 2),
        $ = M[0],
        V = M[1],
        B = b(S),
        L = AS(B, 1),
        H = L[0];
      if ((!$ && !H && (A = S + 1), $ && H && (E = S - 1), !$ && H)) {
        j = V;
        break;
      }
      T++;
    }
    return j || x;
  },
  TS = function (t) {
    var r = ke(t) ? [] : t.toString().split(PE);
    return [{ words: r }];
  },
  X$ = function (t) {
    var r = t.width,
      n = t.scaleToFit,
      a = t.children,
      u = t.style,
      l = t.breakAll,
      c = t.maxLines;
    if ((r || n) && !Pa.isSsr) {
      var f,
        p,
        v = AE({ breakAll: l, children: a, style: u });
      if (v) {
        var h = v.wordsWithComputedWidth,
          m = v.spaceWidth;
        ((f = h), (p = m));
      } else return TS(a);
      return K$(
        { breakAll: l, children: a, maxLines: c, style: u },
        f,
        p,
        r,
        n,
      );
    }
    return TS(a);
  },
  jS = "#808080",
  as = function (t) {
    var r = t.x,
      n = r === void 0 ? 0 : r,
      a = t.y,
      u = a === void 0 ? 0 : a,
      l = t.lineHeight,
      c = l === void 0 ? "1em" : l,
      f = t.capHeight,
      p = f === void 0 ? "0.71em" : f,
      v = t.scaleToFit,
      h = v === void 0 ? !1 : v,
      m = t.textAnchor,
      x = m === void 0 ? "start" : m,
      _ = t.verticalAnchor,
      w = _ === void 0 ? "end" : _,
      b = t.fill,
      A = b === void 0 ? jS : b,
      E = PS(t, F$),
      T = oe.useMemo(
        function () {
          return X$({
            breakAll: E.breakAll,
            children: E.children,
            maxLines: E.maxLines,
            scaleToFit: h,
            style: E.style,
            width: E.width,
          });
        },
        [E.breakAll, E.children, E.maxLines, h, E.style, E.width],
      ),
      j = E.dx,
      S = E.dy,
      O = E.angle,
      k = E.className,
      M = E.breakAll,
      $ = PS(E, z$);
    if (!dt(n) || !dt(u)) return null;
    var V = n + (le(j) ? j : 0),
      B = u + (le(S) ? S : 0),
      L;
    switch (w) {
      case "start":
        L = Sv("calc(".concat(p, ")"));
        break;
      case "middle":
        L = Sv(
          "calc("
            .concat((T.length - 1) / 2, " * -")
            .concat(c, " + (")
            .concat(p, " / 2))"),
        );
        break;
      default:
        L = Sv("calc(".concat(T.length - 1, " * -").concat(c, ")"));
        break;
    }
    var H = [];
    if (h) {
      var G = T[0].width,
        K = E.width;
      H.push("scale(".concat((le(K) ? K / G : 1) / G, ")"));
    }
    return (
      O && H.push("rotate(".concat(O, ", ").concat(V, ", ").concat(B, ")")),
      H.length && ($.transform = H.join(" ")),
      D.createElement(
        "text",
        Dy({}, je($, !0), {
          x: V,
          y: B,
          className: Ne("recharts-text", k),
          textAnchor: x,
          fill: A.includes("url") ? jS : A,
        }),
        T.map(function (ee, J) {
          var W = ee.words.join(M ? "" : " ");
          return D.createElement(
            "tspan",
            { x: V, dy: J === 0 ? L : c, key: "".concat(W, "-").concat(J) },
            W,
          );
        }),
      )
    );
  };
function Mn(e, t) {
  return e == null || t == null
    ? NaN
    : e < t
      ? -1
      : e > t
        ? 1
        : e >= t
          ? 0
          : NaN;
}
function Y$(e, t) {
  return e == null || t == null
    ? NaN
    : t < e
      ? -1
      : t > e
        ? 1
        : t >= e
          ? 0
          : NaN;
}
function ng(e) {
  let t, r, n;
  e.length !== 2
    ? ((t = Mn), (r = (c, f) => Mn(e(c), f)), (n = (c, f) => e(c) - f))
    : ((t = e === Mn || e === Y$ ? e : Q$), (r = e), (n = e));
  function a(c, f, p = 0, v = c.length) {
    if (p < v) {
      if (t(f, f) !== 0) return v;
      do {
        const h = (p + v) >>> 1;
        r(c[h], f) < 0 ? (p = h + 1) : (v = h);
      } while (p < v);
    }
    return p;
  }
  function u(c, f, p = 0, v = c.length) {
    if (p < v) {
      if (t(f, f) !== 0) return v;
      do {
        const h = (p + v) >>> 1;
        r(c[h], f) <= 0 ? (p = h + 1) : (v = h);
      } while (p < v);
    }
    return p;
  }
  function l(c, f, p = 0, v = c.length) {
    const h = a(c, f, p, v - 1);
    return h > p && n(c[h - 1], f) > -n(c[h], f) ? h - 1 : h;
  }
  return { left: a, center: l, right: u };
}
function Q$() {
  return 0;
}
function EE(e) {
  return e === null ? NaN : +e;
}
function* Z$(e, t) {
  for (let r of e) r != null && (r = +r) >= r && (yield r);
}
const J$ = ng(Mn),
  bu = J$.right;
ng(EE).center;
class kS extends Map {
  constructor(t, r = rR) {
    if (
      (super(),
      Object.defineProperties(this, {
        _intern: { value: new Map() },
        _key: { value: r },
      }),
      t != null)
    )
      for (const [n, a] of t) this.set(n, a);
  }
  get(t) {
    return super.get(CS(this, t));
  }
  has(t) {
    return super.has(CS(this, t));
  }
  set(t, r) {
    return super.set(eR(this, t), r);
  }
  delete(t) {
    return super.delete(tR(this, t));
  }
}
function CS({ _intern: e, _key: t }, r) {
  const n = t(r);
  return e.has(n) ? e.get(n) : r;
}
function eR({ _intern: e, _key: t }, r) {
  const n = t(r);
  return e.has(n) ? e.get(n) : (e.set(n, r), r);
}
function tR({ _intern: e, _key: t }, r) {
  const n = t(r);
  return (e.has(n) && ((r = e.get(n)), e.delete(n)), r);
}
function rR(e) {
  return e !== null && typeof e == "object" ? e.valueOf() : e;
}
function nR(e = Mn) {
  if (e === Mn) return TE;
  if (typeof e != "function") throw new TypeError("compare is not a function");
  return (t, r) => {
    const n = e(t, r);
    return n || n === 0 ? n : (e(r, r) === 0) - (e(t, t) === 0);
  };
}
function TE(e, t) {
  return (
    (e == null || !(e >= e)) - (t == null || !(t >= t)) ||
    (e < t ? -1 : e > t ? 1 : 0)
  );
}
const iR = Math.sqrt(50),
  aR = Math.sqrt(10),
  oR = Math.sqrt(2);
function os(e, t, r) {
  const n = (t - e) / Math.max(0, r),
    a = Math.floor(Math.log10(n)),
    u = n / Math.pow(10, a),
    l = u >= iR ? 10 : u >= aR ? 5 : u >= oR ? 2 : 1;
  let c, f, p;
  return (
    a < 0
      ? ((p = Math.pow(10, -a) / l),
        (c = Math.round(e * p)),
        (f = Math.round(t * p)),
        c / p < e && ++c,
        f / p > t && --f,
        (p = -p))
      : ((p = Math.pow(10, a) * l),
        (c = Math.round(e / p)),
        (f = Math.round(t / p)),
        c * p < e && ++c,
        f * p > t && --f),
    f < c && 0.5 <= r && r < 2 ? os(e, t, r * 2) : [c, f, p]
  );
}
function Ly(e, t, r) {
  if (((t = +t), (e = +e), (r = +r), !(r > 0))) return [];
  if (e === t) return [e];
  const n = t < e,
    [a, u, l] = n ? os(t, e, r) : os(e, t, r);
  if (!(u >= a)) return [];
  const c = u - a + 1,
    f = new Array(c);
  if (n)
    if (l < 0) for (let p = 0; p < c; ++p) f[p] = (u - p) / -l;
    else for (let p = 0; p < c; ++p) f[p] = (u - p) * l;
  else if (l < 0) for (let p = 0; p < c; ++p) f[p] = (a + p) / -l;
  else for (let p = 0; p < c; ++p) f[p] = (a + p) * l;
  return f;
}
function By(e, t, r) {
  return ((t = +t), (e = +e), (r = +r), os(e, t, r)[2]);
}
function qy(e, t, r) {
  ((t = +t), (e = +e), (r = +r));
  const n = t < e,
    a = n ? By(t, e, r) : By(e, t, r);
  return (n ? -1 : 1) * (a < 0 ? 1 / -a : a);
}
function MS(e, t) {
  let r;
  for (const n of e)
    n != null && (r < n || (r === void 0 && n >= n)) && (r = n);
  return r;
}
function IS(e, t) {
  let r;
  for (const n of e)
    n != null && (r > n || (r === void 0 && n >= n)) && (r = n);
  return r;
}
function jE(e, t, r = 0, n = 1 / 0, a) {
  if (
    ((t = Math.floor(t)),
    (r = Math.floor(Math.max(0, r))),
    (n = Math.floor(Math.min(e.length - 1, n))),
    !(r <= t && t <= n))
  )
    return e;
  for (a = a === void 0 ? TE : nR(a); n > r; ) {
    if (n - r > 600) {
      const f = n - r + 1,
        p = t - r + 1,
        v = Math.log(f),
        h = 0.5 * Math.exp((2 * v) / 3),
        m = 0.5 * Math.sqrt((v * h * (f - h)) / f) * (p - f / 2 < 0 ? -1 : 1),
        x = Math.max(r, Math.floor(t - (p * h) / f + m)),
        _ = Math.min(n, Math.floor(t + ((f - p) * h) / f + m));
      jE(e, t, x, _, a);
    }
    const u = e[t];
    let l = r,
      c = n;
    for (bo(e, r, t), a(e[n], u) > 0 && bo(e, r, n); l < c; ) {
      for (bo(e, l, c), ++l, --c; a(e[l], u) < 0; ) ++l;
      for (; a(e[c], u) > 0; ) --c;
    }
    (a(e[r], u) === 0 ? bo(e, r, c) : (++c, bo(e, c, n)),
      c <= t && (r = c + 1),
      t <= c && (n = c - 1));
  }
  return e;
}
function bo(e, t, r) {
  const n = e[t];
  ((e[t] = e[r]), (e[r] = n));
}
function uR(e, t, r) {
  if (((e = Float64Array.from(Z$(e))), !(!(n = e.length) || isNaN((t = +t))))) {
    if (t <= 0 || n < 2) return IS(e);
    if (t >= 1) return MS(e);
    var n,
      a = (n - 1) * t,
      u = Math.floor(a),
      l = MS(jE(e, u).subarray(0, u + 1)),
      c = IS(e.subarray(u + 1));
    return l + (c - l) * (a - u);
  }
}
function lR(e, t, r = EE) {
  if (!(!(n = e.length) || isNaN((t = +t)))) {
    if (t <= 0 || n < 2) return +r(e[0], 0, e);
    if (t >= 1) return +r(e[n - 1], n - 1, e);
    var n,
      a = (n - 1) * t,
      u = Math.floor(a),
      l = +r(e[u], u, e),
      c = +r(e[u + 1], u + 1, e);
    return l + (c - l) * (a - u);
  }
}
function sR(e, t, r) {
  ((e = +e),
    (t = +t),
    (r = (a = arguments.length) < 2 ? ((t = e), (e = 0), 1) : a < 3 ? 1 : +r));
  for (
    var n = -1, a = Math.max(0, Math.ceil((t - e) / r)) | 0, u = new Array(a);
    ++n < a;
  )
    u[n] = e + n * r;
  return u;
}
function cr(e, t) {
  switch (arguments.length) {
    case 0:
      break;
    case 1:
      this.range(e);
      break;
    default:
      this.range(t).domain(e);
      break;
  }
  return this;
}
function on(e, t) {
  switch (arguments.length) {
    case 0:
      break;
    case 1: {
      typeof e == "function" ? this.interpolator(e) : this.range(e);
      break;
    }
    default: {
      (this.domain(e),
        typeof t == "function" ? this.interpolator(t) : this.range(t));
      break;
    }
  }
  return this;
}
const Fy = Symbol("implicit");
function ig() {
  var e = new kS(),
    t = [],
    r = [],
    n = Fy;
  function a(u) {
    let l = e.get(u);
    if (l === void 0) {
      if (n !== Fy) return n;
      e.set(u, (l = t.push(u) - 1));
    }
    return r[l % r.length];
  }
  return (
    (a.domain = function (u) {
      if (!arguments.length) return t.slice();
      ((t = []), (e = new kS()));
      for (const l of u) e.has(l) || e.set(l, t.push(l) - 1);
      return a;
    }),
    (a.range = function (u) {
      return arguments.length ? ((r = Array.from(u)), a) : r.slice();
    }),
    (a.unknown = function (u) {
      return arguments.length ? ((n = u), a) : n;
    }),
    (a.copy = function () {
      return ig(t, r).unknown(n);
    }),
    cr.apply(a, arguments),
    a
  );
}
function Fo() {
  var e = ig().unknown(void 0),
    t = e.domain,
    r = e.range,
    n = 0,
    a = 1,
    u,
    l,
    c = !1,
    f = 0,
    p = 0,
    v = 0.5;
  delete e.unknown;
  function h() {
    var m = t().length,
      x = a < n,
      _ = x ? a : n,
      w = x ? n : a;
    ((u = (w - _) / Math.max(1, m - f + p * 2)),
      c && (u = Math.floor(u)),
      (_ += (w - _ - u * (m - f)) * v),
      (l = u * (1 - f)),
      c && ((_ = Math.round(_)), (l = Math.round(l))));
    var b = sR(m).map(function (A) {
      return _ + u * A;
    });
    return r(x ? b.reverse() : b);
  }
  return (
    (e.domain = function (m) {
      return arguments.length ? (t(m), h()) : t();
    }),
    (e.range = function (m) {
      return arguments.length
        ? (([n, a] = m), (n = +n), (a = +a), h())
        : [n, a];
    }),
    (e.rangeRound = function (m) {
      return (([n, a] = m), (n = +n), (a = +a), (c = !0), h());
    }),
    (e.bandwidth = function () {
      return l;
    }),
    (e.step = function () {
      return u;
    }),
    (e.round = function (m) {
      return arguments.length ? ((c = !!m), h()) : c;
    }),
    (e.padding = function (m) {
      return arguments.length ? ((f = Math.min(1, (p = +m))), h()) : f;
    }),
    (e.paddingInner = function (m) {
      return arguments.length ? ((f = Math.min(1, m)), h()) : f;
    }),
    (e.paddingOuter = function (m) {
      return arguments.length ? ((p = +m), h()) : p;
    }),
    (e.align = function (m) {
      return arguments.length ? ((v = Math.max(0, Math.min(1, m))), h()) : v;
    }),
    (e.copy = function () {
      return Fo(t(), [n, a]).round(c).paddingInner(f).paddingOuter(p).align(v);
    }),
    cr.apply(h(), arguments)
  );
}
function kE(e) {
  var t = e.copy;
  return (
    (e.padding = e.paddingOuter),
    delete e.paddingInner,
    delete e.paddingOuter,
    (e.copy = function () {
      return kE(t());
    }),
    e
  );
}
function Co() {
  return kE(Fo.apply(null, arguments).paddingInner(1));
}
function ag(e, t, r) {
  ((e.prototype = t.prototype = r), (r.constructor = e));
}
function CE(e, t) {
  var r = Object.create(e.prototype);
  for (var n in t) r[n] = t[n];
  return r;
}
function xu() {}
var zo = 0.7,
  us = 1 / zo,
  Yi = "\\s*([+-]?\\d+)\\s*",
  Uo = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)\\s*",
  Rr = "\\s*([+-]?(?:\\d*\\.)?\\d+(?:[eE][+-]?\\d+)?)%\\s*",
  cR = /^#([0-9a-f]{3,8})$/,
  fR = new RegExp(`^rgb\\(${Yi},${Yi},${Yi}\\)$`),
  dR = new RegExp(`^rgb\\(${Rr},${Rr},${Rr}\\)$`),
  pR = new RegExp(`^rgba\\(${Yi},${Yi},${Yi},${Uo}\\)$`),
  hR = new RegExp(`^rgba\\(${Rr},${Rr},${Rr},${Uo}\\)$`),
  vR = new RegExp(`^hsl\\(${Uo},${Rr},${Rr}\\)$`),
  yR = new RegExp(`^hsla\\(${Uo},${Rr},${Rr},${Uo}\\)$`),
  NS = {
    aliceblue: 15792383,
    antiquewhite: 16444375,
    aqua: 65535,
    aquamarine: 8388564,
    azure: 15794175,
    beige: 16119260,
    bisque: 16770244,
    black: 0,
    blanchedalmond: 16772045,
    blue: 255,
    blueviolet: 9055202,
    brown: 10824234,
    burlywood: 14596231,
    cadetblue: 6266528,
    chartreuse: 8388352,
    chocolate: 13789470,
    coral: 16744272,
    cornflowerblue: 6591981,
    cornsilk: 16775388,
    crimson: 14423100,
    cyan: 65535,
    darkblue: 139,
    darkcyan: 35723,
    darkgoldenrod: 12092939,
    darkgray: 11119017,
    darkgreen: 25600,
    darkgrey: 11119017,
    darkkhaki: 12433259,
    darkmagenta: 9109643,
    darkolivegreen: 5597999,
    darkorange: 16747520,
    darkorchid: 10040012,
    darkred: 9109504,
    darksalmon: 15308410,
    darkseagreen: 9419919,
    darkslateblue: 4734347,
    darkslategray: 3100495,
    darkslategrey: 3100495,
    darkturquoise: 52945,
    darkviolet: 9699539,
    deeppink: 16716947,
    deepskyblue: 49151,
    dimgray: 6908265,
    dimgrey: 6908265,
    dodgerblue: 2003199,
    firebrick: 11674146,
    floralwhite: 16775920,
    forestgreen: 2263842,
    fuchsia: 16711935,
    gainsboro: 14474460,
    ghostwhite: 16316671,
    gold: 16766720,
    goldenrod: 14329120,
    gray: 8421504,
    green: 32768,
    greenyellow: 11403055,
    grey: 8421504,
    honeydew: 15794160,
    hotpink: 16738740,
    indianred: 13458524,
    indigo: 4915330,
    ivory: 16777200,
    khaki: 15787660,
    lavender: 15132410,
    lavenderblush: 16773365,
    lawngreen: 8190976,
    lemonchiffon: 16775885,
    lightblue: 11393254,
    lightcoral: 15761536,
    lightcyan: 14745599,
    lightgoldenrodyellow: 16448210,
    lightgray: 13882323,
    lightgreen: 9498256,
    lightgrey: 13882323,
    lightpink: 16758465,
    lightsalmon: 16752762,
    lightseagreen: 2142890,
    lightskyblue: 8900346,
    lightslategray: 7833753,
    lightslategrey: 7833753,
    lightsteelblue: 11584734,
    lightyellow: 16777184,
    lime: 65280,
    limegreen: 3329330,
    linen: 16445670,
    magenta: 16711935,
    maroon: 8388608,
    mediumaquamarine: 6737322,
    mediumblue: 205,
    mediumorchid: 12211667,
    mediumpurple: 9662683,
    mediumseagreen: 3978097,
    mediumslateblue: 8087790,
    mediumspringgreen: 64154,
    mediumturquoise: 4772300,
    mediumvioletred: 13047173,
    midnightblue: 1644912,
    mintcream: 16121850,
    mistyrose: 16770273,
    moccasin: 16770229,
    navajowhite: 16768685,
    navy: 128,
    oldlace: 16643558,
    olive: 8421376,
    olivedrab: 7048739,
    orange: 16753920,
    orangered: 16729344,
    orchid: 14315734,
    palegoldenrod: 15657130,
    palegreen: 10025880,
    paleturquoise: 11529966,
    palevioletred: 14381203,
    papayawhip: 16773077,
    peachpuff: 16767673,
    peru: 13468991,
    pink: 16761035,
    plum: 14524637,
    powderblue: 11591910,
    purple: 8388736,
    rebeccapurple: 6697881,
    red: 16711680,
    rosybrown: 12357519,
    royalblue: 4286945,
    saddlebrown: 9127187,
    salmon: 16416882,
    sandybrown: 16032864,
    seagreen: 3050327,
    seashell: 16774638,
    sienna: 10506797,
    silver: 12632256,
    skyblue: 8900331,
    slateblue: 6970061,
    slategray: 7372944,
    slategrey: 7372944,
    snow: 16775930,
    springgreen: 65407,
    steelblue: 4620980,
    tan: 13808780,
    teal: 32896,
    thistle: 14204888,
    tomato: 16737095,
    turquoise: 4251856,
    violet: 15631086,
    wheat: 16113331,
    white: 16777215,
    whitesmoke: 16119285,
    yellow: 16776960,
    yellowgreen: 10145074,
  };
ag(xu, Wo, {
  copy(e) {
    return Object.assign(new this.constructor(), this, e);
  },
  displayable() {
    return this.rgb().displayable();
  },
  hex: $S,
  formatHex: $S,
  formatHex8: mR,
  formatHsl: gR,
  formatRgb: RS,
  toString: RS,
});
function $S() {
  return this.rgb().formatHex();
}
function mR() {
  return this.rgb().formatHex8();
}
function gR() {
  return ME(this).formatHsl();
}
function RS() {
  return this.rgb().formatRgb();
}
function Wo(e) {
  var t, r;
  return (
    (e = (e + "").trim().toLowerCase()),
    (t = cR.exec(e))
      ? ((r = t[1].length),
        (t = parseInt(t[1], 16)),
        r === 6
          ? DS(t)
          : r === 3
            ? new Ft(
                ((t >> 8) & 15) | ((t >> 4) & 240),
                ((t >> 4) & 15) | (t & 240),
                ((t & 15) << 4) | (t & 15),
                1,
              )
            : r === 8
              ? Dl(
                  (t >> 24) & 255,
                  (t >> 16) & 255,
                  (t >> 8) & 255,
                  (t & 255) / 255,
                )
              : r === 4
                ? Dl(
                    ((t >> 12) & 15) | ((t >> 8) & 240),
                    ((t >> 8) & 15) | ((t >> 4) & 240),
                    ((t >> 4) & 15) | (t & 240),
                    (((t & 15) << 4) | (t & 15)) / 255,
                  )
                : null)
      : (t = fR.exec(e))
        ? new Ft(t[1], t[2], t[3], 1)
        : (t = dR.exec(e))
          ? new Ft(
              (t[1] * 255) / 100,
              (t[2] * 255) / 100,
              (t[3] * 255) / 100,
              1,
            )
          : (t = pR.exec(e))
            ? Dl(t[1], t[2], t[3], t[4])
            : (t = hR.exec(e))
              ? Dl(
                  (t[1] * 255) / 100,
                  (t[2] * 255) / 100,
                  (t[3] * 255) / 100,
                  t[4],
                )
              : (t = vR.exec(e))
                ? qS(t[1], t[2] / 100, t[3] / 100, 1)
                : (t = yR.exec(e))
                  ? qS(t[1], t[2] / 100, t[3] / 100, t[4])
                  : NS.hasOwnProperty(e)
                    ? DS(NS[e])
                    : e === "transparent"
                      ? new Ft(NaN, NaN, NaN, 0)
                      : null
  );
}
function DS(e) {
  return new Ft((e >> 16) & 255, (e >> 8) & 255, e & 255, 1);
}
function Dl(e, t, r, n) {
  return (n <= 0 && (e = t = r = NaN), new Ft(e, t, r, n));
}
function bR(e) {
  return (
    e instanceof xu || (e = Wo(e)),
    e ? ((e = e.rgb()), new Ft(e.r, e.g, e.b, e.opacity)) : new Ft()
  );
}
function zy(e, t, r, n) {
  return arguments.length === 1 ? bR(e) : new Ft(e, t, r, n ?? 1);
}
function Ft(e, t, r, n) {
  ((this.r = +e), (this.g = +t), (this.b = +r), (this.opacity = +n));
}
ag(
  Ft,
  zy,
  CE(xu, {
    brighter(e) {
      return (
        (e = e == null ? us : Math.pow(us, e)),
        new Ft(this.r * e, this.g * e, this.b * e, this.opacity)
      );
    },
    darker(e) {
      return (
        (e = e == null ? zo : Math.pow(zo, e)),
        new Ft(this.r * e, this.g * e, this.b * e, this.opacity)
      );
    },
    rgb() {
      return this;
    },
    clamp() {
      return new Ft(oi(this.r), oi(this.g), oi(this.b), ls(this.opacity));
    },
    displayable() {
      return (
        -0.5 <= this.r &&
        this.r < 255.5 &&
        -0.5 <= this.g &&
        this.g < 255.5 &&
        -0.5 <= this.b &&
        this.b < 255.5 &&
        0 <= this.opacity &&
        this.opacity <= 1
      );
    },
    hex: LS,
    formatHex: LS,
    formatHex8: xR,
    formatRgb: BS,
    toString: BS,
  }),
);
function LS() {
  return `#${ri(this.r)}${ri(this.g)}${ri(this.b)}`;
}
function xR() {
  return `#${ri(this.r)}${ri(this.g)}${ri(this.b)}${ri((isNaN(this.opacity) ? 1 : this.opacity) * 255)}`;
}
function BS() {
  const e = ls(this.opacity);
  return `${e === 1 ? "rgb(" : "rgba("}${oi(this.r)}, ${oi(this.g)}, ${oi(this.b)}${e === 1 ? ")" : `, ${e})`}`;
}
function ls(e) {
  return isNaN(e) ? 1 : Math.max(0, Math.min(1, e));
}
function oi(e) {
  return Math.max(0, Math.min(255, Math.round(e) || 0));
}
function ri(e) {
  return ((e = oi(e)), (e < 16 ? "0" : "") + e.toString(16));
}
function qS(e, t, r, n) {
  return (
    n <= 0
      ? (e = t = r = NaN)
      : r <= 0 || r >= 1
        ? (e = t = NaN)
        : t <= 0 && (e = NaN),
    new _r(e, t, r, n)
  );
}
function ME(e) {
  if (e instanceof _r) return new _r(e.h, e.s, e.l, e.opacity);
  if ((e instanceof xu || (e = Wo(e)), !e)) return new _r();
  if (e instanceof _r) return e;
  e = e.rgb();
  var t = e.r / 255,
    r = e.g / 255,
    n = e.b / 255,
    a = Math.min(t, r, n),
    u = Math.max(t, r, n),
    l = NaN,
    c = u - a,
    f = (u + a) / 2;
  return (
    c
      ? (t === u
          ? (l = (r - n) / c + (r < n) * 6)
          : r === u
            ? (l = (n - t) / c + 2)
            : (l = (t - r) / c + 4),
        (c /= f < 0.5 ? u + a : 2 - u - a),
        (l *= 60))
      : (c = f > 0 && f < 1 ? 0 : l),
    new _r(l, c, f, e.opacity)
  );
}
function wR(e, t, r, n) {
  return arguments.length === 1 ? ME(e) : new _r(e, t, r, n ?? 1);
}
function _r(e, t, r, n) {
  ((this.h = +e), (this.s = +t), (this.l = +r), (this.opacity = +n));
}
ag(
  _r,
  wR,
  CE(xu, {
    brighter(e) {
      return (
        (e = e == null ? us : Math.pow(us, e)),
        new _r(this.h, this.s, this.l * e, this.opacity)
      );
    },
    darker(e) {
      return (
        (e = e == null ? zo : Math.pow(zo, e)),
        new _r(this.h, this.s, this.l * e, this.opacity)
      );
    },
    rgb() {
      var e = (this.h % 360) + (this.h < 0) * 360,
        t = isNaN(e) || isNaN(this.s) ? 0 : this.s,
        r = this.l,
        n = r + (r < 0.5 ? r : 1 - r) * t,
        a = 2 * r - n;
      return new Ft(
        Ov(e >= 240 ? e - 240 : e + 120, a, n),
        Ov(e, a, n),
        Ov(e < 120 ? e + 240 : e - 120, a, n),
        this.opacity,
      );
    },
    clamp() {
      return new _r(FS(this.h), Ll(this.s), Ll(this.l), ls(this.opacity));
    },
    displayable() {
      return (
        ((0 <= this.s && this.s <= 1) || isNaN(this.s)) &&
        0 <= this.l &&
        this.l <= 1 &&
        0 <= this.opacity &&
        this.opacity <= 1
      );
    },
    formatHsl() {
      const e = ls(this.opacity);
      return `${e === 1 ? "hsl(" : "hsla("}${FS(this.h)}, ${Ll(this.s) * 100}%, ${Ll(this.l) * 100}%${e === 1 ? ")" : `, ${e})`}`;
    },
  }),
);
function FS(e) {
  return ((e = (e || 0) % 360), e < 0 ? e + 360 : e);
}
function Ll(e) {
  return Math.max(0, Math.min(1, e || 0));
}
function Ov(e, t, r) {
  return (
    (e < 60
      ? t + ((r - t) * e) / 60
      : e < 180
        ? r
        : e < 240
          ? t + ((r - t) * (240 - e)) / 60
          : t) * 255
  );
}
const og = (e) => () => e;
function _R(e, t) {
  return function (r) {
    return e + r * t;
  };
}
function SR(e, t, r) {
  return (
    (e = Math.pow(e, r)),
    (t = Math.pow(t, r) - e),
    (r = 1 / r),
    function (n) {
      return Math.pow(e + n * t, r);
    }
  );
}
function OR(e) {
  return (e = +e) == 1
    ? IE
    : function (t, r) {
        return r - t ? SR(t, r, e) : og(isNaN(t) ? r : t);
      };
}
function IE(e, t) {
  var r = t - e;
  return r ? _R(e, r) : og(isNaN(e) ? t : e);
}
const zS = (function e(t) {
  var r = OR(t);
  function n(a, u) {
    var l = r((a = zy(a)).r, (u = zy(u)).r),
      c = r(a.g, u.g),
      f = r(a.b, u.b),
      p = IE(a.opacity, u.opacity);
    return function (v) {
      return (
        (a.r = l(v)),
        (a.g = c(v)),
        (a.b = f(v)),
        (a.opacity = p(v)),
        a + ""
      );
    };
  }
  return ((n.gamma = e), n);
})(1);
function PR(e, t) {
  t || (t = []);
  var r = e ? Math.min(t.length, e.length) : 0,
    n = t.slice(),
    a;
  return function (u) {
    for (a = 0; a < r; ++a) n[a] = e[a] * (1 - u) + t[a] * u;
    return n;
  };
}
function AR(e) {
  return ArrayBuffer.isView(e) && !(e instanceof DataView);
}
function ER(e, t) {
  var r = t ? t.length : 0,
    n = e ? Math.min(r, e.length) : 0,
    a = new Array(n),
    u = new Array(r),
    l;
  for (l = 0; l < n; ++l) a[l] = Aa(e[l], t[l]);
  for (; l < r; ++l) u[l] = t[l];
  return function (c) {
    for (l = 0; l < n; ++l) u[l] = a[l](c);
    return u;
  };
}
function TR(e, t) {
  var r = new Date();
  return (
    (e = +e),
    (t = +t),
    function (n) {
      return (r.setTime(e * (1 - n) + t * n), r);
    }
  );
}
function ss(e, t) {
  return (
    (e = +e),
    (t = +t),
    function (r) {
      return e * (1 - r) + t * r;
    }
  );
}
function jR(e, t) {
  var r = {},
    n = {},
    a;
  ((e === null || typeof e != "object") && (e = {}),
    (t === null || typeof t != "object") && (t = {}));
  for (a in t) a in e ? (r[a] = Aa(e[a], t[a])) : (n[a] = t[a]);
  return function (u) {
    for (a in r) n[a] = r[a](u);
    return n;
  };
}
var Uy = /[-+]?(?:\d+\.?\d*|\.?\d+)(?:[eE][-+]?\d+)?/g,
  Pv = new RegExp(Uy.source, "g");
function kR(e) {
  return function () {
    return e;
  };
}
function CR(e) {
  return function (t) {
    return e(t) + "";
  };
}
function MR(e, t) {
  var r = (Uy.lastIndex = Pv.lastIndex = 0),
    n,
    a,
    u,
    l = -1,
    c = [],
    f = [];
  for (e = e + "", t = t + ""; (n = Uy.exec(e)) && (a = Pv.exec(t)); )
    ((u = a.index) > r &&
      ((u = t.slice(r, u)), c[l] ? (c[l] += u) : (c[++l] = u)),
      (n = n[0]) === (a = a[0])
        ? c[l]
          ? (c[l] += a)
          : (c[++l] = a)
        : ((c[++l] = null), f.push({ i: l, x: ss(n, a) })),
      (r = Pv.lastIndex));
  return (
    r < t.length && ((u = t.slice(r)), c[l] ? (c[l] += u) : (c[++l] = u)),
    c.length < 2
      ? f[0]
        ? CR(f[0].x)
        : kR(t)
      : ((t = f.length),
        function (p) {
          for (var v = 0, h; v < t; ++v) c[(h = f[v]).i] = h.x(p);
          return c.join("");
        })
  );
}
function Aa(e, t) {
  var r = typeof t,
    n;
  return t == null || r === "boolean"
    ? og(t)
    : (r === "number"
        ? ss
        : r === "string"
          ? (n = Wo(t))
            ? ((t = n), zS)
            : MR
          : t instanceof Wo
            ? zS
            : t instanceof Date
              ? TR
              : AR(t)
                ? PR
                : Array.isArray(t)
                  ? ER
                  : (typeof t.valueOf != "function" &&
                        typeof t.toString != "function") ||
                      isNaN(t)
                    ? jR
                    : ss)(e, t);
}
function ug(e, t) {
  return (
    (e = +e),
    (t = +t),
    function (r) {
      return Math.round(e * (1 - r) + t * r);
    }
  );
}
function IR(e, t) {
  t === void 0 && ((t = e), (e = Aa));
  for (
    var r = 0, n = t.length - 1, a = t[0], u = new Array(n < 0 ? 0 : n);
    r < n;
  )
    u[r] = e(a, (a = t[++r]));
  return function (l) {
    var c = Math.max(0, Math.min(n - 1, Math.floor((l *= n))));
    return u[c](l - c);
  };
}
function NR(e) {
  return function () {
    return e;
  };
}
function cs(e) {
  return +e;
}
var US = [0, 1];
function It(e) {
  return e;
}
function Wy(e, t) {
  return (t -= e = +e)
    ? function (r) {
        return (r - e) / t;
      }
    : NR(isNaN(t) ? NaN : 0.5);
}
function $R(e, t) {
  var r;
  return (
    e > t && ((r = e), (e = t), (t = r)),
    function (n) {
      return Math.max(e, Math.min(t, n));
    }
  );
}
function RR(e, t, r) {
  var n = e[0],
    a = e[1],
    u = t[0],
    l = t[1];
  return (
    a < n ? ((n = Wy(a, n)), (u = r(l, u))) : ((n = Wy(n, a)), (u = r(u, l))),
    function (c) {
      return u(n(c));
    }
  );
}
function DR(e, t, r) {
  var n = Math.min(e.length, t.length) - 1,
    a = new Array(n),
    u = new Array(n),
    l = -1;
  for (
    e[n] < e[0] && ((e = e.slice().reverse()), (t = t.slice().reverse()));
    ++l < n;
  )
    ((a[l] = Wy(e[l], e[l + 1])), (u[l] = r(t[l], t[l + 1])));
  return function (c) {
    var f = bu(e, c, 1, n) - 1;
    return u[f](a[f](c));
  };
}
function wu(e, t) {
  return t
    .domain(e.domain())
    .range(e.range())
    .interpolate(e.interpolate())
    .clamp(e.clamp())
    .unknown(e.unknown());
}
function rc() {
  var e = US,
    t = US,
    r = Aa,
    n,
    a,
    u,
    l = It,
    c,
    f,
    p;
  function v() {
    var m = Math.min(e.length, t.length);
    return (
      l !== It && (l = $R(e[0], e[m - 1])),
      (c = m > 2 ? DR : RR),
      (f = p = null),
      h
    );
  }
  function h(m) {
    return m == null || isNaN((m = +m))
      ? u
      : (f || (f = c(e.map(n), t, r)))(n(l(m)));
  }
  return (
    (h.invert = function (m) {
      return l(a((p || (p = c(t, e.map(n), ss)))(m)));
    }),
    (h.domain = function (m) {
      return arguments.length ? ((e = Array.from(m, cs)), v()) : e.slice();
    }),
    (h.range = function (m) {
      return arguments.length ? ((t = Array.from(m)), v()) : t.slice();
    }),
    (h.rangeRound = function (m) {
      return ((t = Array.from(m)), (r = ug), v());
    }),
    (h.clamp = function (m) {
      return arguments.length ? ((l = m ? !0 : It), v()) : l !== It;
    }),
    (h.interpolate = function (m) {
      return arguments.length ? ((r = m), v()) : r;
    }),
    (h.unknown = function (m) {
      return arguments.length ? ((u = m), h) : u;
    }),
    function (m, x) {
      return ((n = m), (a = x), v());
    }
  );
}
function lg() {
  return rc()(It, It);
}
function LR(e) {
  return Math.abs((e = Math.round(e))) >= 1e21
    ? e.toLocaleString("en").replace(/,/g, "")
    : e.toString(10);
}
function fs(e, t) {
  if (!isFinite(e) || e === 0) return null;
  var r = (e = t ? e.toExponential(t - 1) : e.toExponential()).indexOf("e"),
    n = e.slice(0, r);
  return [n.length > 1 ? n[0] + n.slice(2) : n, +e.slice(r + 1)];
}
function ia(e) {
  return ((e = fs(Math.abs(e))), e ? e[1] : NaN);
}
function BR(e, t) {
  return function (r, n) {
    for (
      var a = r.length, u = [], l = 0, c = e[0], f = 0;
      a > 0 &&
      c > 0 &&
      (f + c + 1 > n && (c = Math.max(1, n - f)),
      u.push(r.substring((a -= c), a + c)),
      !((f += c + 1) > n));
    )
      c = e[(l = (l + 1) % e.length)];
    return u.reverse().join(t);
  };
}
function qR(e) {
  return function (t) {
    return t.replace(/[0-9]/g, function (r) {
      return e[+r];
    });
  };
}
var FR =
  /^(?:(.)?([<>=^]))?([+\-( ])?([$#])?(0)?(\d+)?(,)?(\.\d+)?(~)?([a-z%])?$/i;
function Ho(e) {
  if (!(t = FR.exec(e))) throw new Error("invalid format: " + e);
  var t;
  return new sg({
    fill: t[1],
    align: t[2],
    sign: t[3],
    symbol: t[4],
    zero: t[5],
    width: t[6],
    comma: t[7],
    precision: t[8] && t[8].slice(1),
    trim: t[9],
    type: t[10],
  });
}
Ho.prototype = sg.prototype;
function sg(e) {
  ((this.fill = e.fill === void 0 ? " " : e.fill + ""),
    (this.align = e.align === void 0 ? ">" : e.align + ""),
    (this.sign = e.sign === void 0 ? "-" : e.sign + ""),
    (this.symbol = e.symbol === void 0 ? "" : e.symbol + ""),
    (this.zero = !!e.zero),
    (this.width = e.width === void 0 ? void 0 : +e.width),
    (this.comma = !!e.comma),
    (this.precision = e.precision === void 0 ? void 0 : +e.precision),
    (this.trim = !!e.trim),
    (this.type = e.type === void 0 ? "" : e.type + ""));
}
sg.prototype.toString = function () {
  return (
    this.fill +
    this.align +
    this.sign +
    this.symbol +
    (this.zero ? "0" : "") +
    (this.width === void 0 ? "" : Math.max(1, this.width | 0)) +
    (this.comma ? "," : "") +
    (this.precision === void 0 ? "" : "." + Math.max(0, this.precision | 0)) +
    (this.trim ? "~" : "") +
    this.type
  );
};
function zR(e) {
  e: for (var t = e.length, r = 1, n = -1, a; r < t; ++r)
    switch (e[r]) {
      case ".":
        n = a = r;
        break;
      case "0":
        (n === 0 && (n = r), (a = r));
        break;
      default:
        if (!+e[r]) break e;
        n > 0 && (n = 0);
        break;
    }
  return n > 0 ? e.slice(0, n) + e.slice(a + 1) : e;
}
var ds;
function UR(e, t) {
  var r = fs(e, t);
  if (!r) return ((ds = void 0), e.toPrecision(t));
  var n = r[0],
    a = r[1],
    u = a - (ds = Math.max(-8, Math.min(8, Math.floor(a / 3))) * 3) + 1,
    l = n.length;
  return u === l
    ? n
    : u > l
      ? n + new Array(u - l + 1).join("0")
      : u > 0
        ? n.slice(0, u) + "." + n.slice(u)
        : "0." + new Array(1 - u).join("0") + fs(e, Math.max(0, t + u - 1))[0];
}
function WS(e, t) {
  var r = fs(e, t);
  if (!r) return e + "";
  var n = r[0],
    a = r[1];
  return a < 0
    ? "0." + new Array(-a).join("0") + n
    : n.length > a + 1
      ? n.slice(0, a + 1) + "." + n.slice(a + 1)
      : n + new Array(a - n.length + 2).join("0");
}
const HS = {
  "%": (e, t) => (e * 100).toFixed(t),
  b: (e) => Math.round(e).toString(2),
  c: (e) => e + "",
  d: LR,
  e: (e, t) => e.toExponential(t),
  f: (e, t) => e.toFixed(t),
  g: (e, t) => e.toPrecision(t),
  o: (e) => Math.round(e).toString(8),
  p: (e, t) => WS(e * 100, t),
  r: WS,
  s: UR,
  X: (e) => Math.round(e).toString(16).toUpperCase(),
  x: (e) => Math.round(e).toString(16),
};
function VS(e) {
  return e;
}
var GS = Array.prototype.map,
  KS = [
    "y",
    "z",
    "a",
    "f",
    "p",
    "n",
    "µ",
    "m",
    "",
    "k",
    "M",
    "G",
    "T",
    "P",
    "E",
    "Z",
    "Y",
  ];
function WR(e) {
  var t =
      e.grouping === void 0 || e.thousands === void 0
        ? VS
        : BR(GS.call(e.grouping, Number), e.thousands + ""),
    r = e.currency === void 0 ? "" : e.currency[0] + "",
    n = e.currency === void 0 ? "" : e.currency[1] + "",
    a = e.decimal === void 0 ? "." : e.decimal + "",
    u = e.numerals === void 0 ? VS : qR(GS.call(e.numerals, String)),
    l = e.percent === void 0 ? "%" : e.percent + "",
    c = e.minus === void 0 ? "−" : e.minus + "",
    f = e.nan === void 0 ? "NaN" : e.nan + "";
  function p(h, m) {
    h = Ho(h);
    var x = h.fill,
      _ = h.align,
      w = h.sign,
      b = h.symbol,
      A = h.zero,
      E = h.width,
      T = h.comma,
      j = h.precision,
      S = h.trim,
      O = h.type;
    (O === "n"
      ? ((T = !0), (O = "g"))
      : HS[O] || (j === void 0 && (j = 12), (S = !0), (O = "g")),
      (A || (x === "0" && _ === "=")) && ((A = !0), (x = "0"), (_ = "=")));
    var k =
        (m && m.prefix !== void 0 ? m.prefix : "") +
        (b === "$"
          ? r
          : b === "#" && /[boxX]/.test(O)
            ? "0" + O.toLowerCase()
            : ""),
      M =
        (b === "$" ? n : /[%p]/.test(O) ? l : "") +
        (m && m.suffix !== void 0 ? m.suffix : ""),
      $ = HS[O],
      V = /[defgprs%]/.test(O);
    j =
      j === void 0
        ? 6
        : /[gprs]/.test(O)
          ? Math.max(1, Math.min(21, j))
          : Math.max(0, Math.min(20, j));
    function B(L) {
      var H = k,
        G = M,
        K,
        ee,
        J;
      if (O === "c") ((G = $(L) + G), (L = ""));
      else {
        L = +L;
        var W = L < 0 || 1 / L < 0;
        if (
          ((L = isNaN(L) ? f : $(Math.abs(L), j)),
          S && (L = zR(L)),
          W && +L == 0 && w !== "+" && (W = !1),
          (H = (W ? (w === "(" ? w : c) : w === "-" || w === "(" ? "" : w) + H),
          (G =
            (O === "s" && !isNaN(L) && ds !== void 0 ? KS[8 + ds / 3] : "") +
            G +
            (W && w === "(" ? ")" : "")),
          V)
        ) {
          for (K = -1, ee = L.length; ++K < ee; )
            if (((J = L.charCodeAt(K)), 48 > J || J > 57)) {
              ((G = (J === 46 ? a + L.slice(K + 1) : L.slice(K)) + G),
                (L = L.slice(0, K)));
              break;
            }
        }
      }
      T && !A && (L = t(L, 1 / 0));
      var Z = H.length + L.length + G.length,
        X = Z < E ? new Array(E - Z + 1).join(x) : "";
      switch (
        (T && A && ((L = t(X + L, X.length ? E - G.length : 1 / 0)), (X = "")),
        _)
      ) {
        case "<":
          L = H + L + G + X;
          break;
        case "=":
          L = H + X + L + G;
          break;
        case "^":
          L = X.slice(0, (Z = X.length >> 1)) + H + L + G + X.slice(Z);
          break;
        default:
          L = X + H + L + G;
          break;
      }
      return u(L);
    }
    return (
      (B.toString = function () {
        return h + "";
      }),
      B
    );
  }
  function v(h, m) {
    var x = Math.max(-8, Math.min(8, Math.floor(ia(m) / 3))) * 3,
      _ = Math.pow(10, -x),
      w = p(((h = Ho(h)), (h.type = "f"), h), { suffix: KS[8 + x / 3] });
    return function (b) {
      return w(_ * b);
    };
  }
  return { format: p, formatPrefix: v };
}
var Bl, cg, NE;
HR({ thousands: ",", grouping: [3], currency: ["$", ""] });
function HR(e) {
  return ((Bl = WR(e)), (cg = Bl.format), (NE = Bl.formatPrefix), Bl);
}
function VR(e) {
  return Math.max(0, -ia(Math.abs(e)));
}
function GR(e, t) {
  return Math.max(
    0,
    Math.max(-8, Math.min(8, Math.floor(ia(t) / 3))) * 3 - ia(Math.abs(e)),
  );
}
function KR(e, t) {
  return (
    (e = Math.abs(e)),
    (t = Math.abs(t) - e),
    Math.max(0, ia(t) - ia(e)) + 1
  );
}
function $E(e, t, r, n) {
  var a = qy(e, t, r),
    u;
  switch (((n = Ho(n ?? ",f")), n.type)) {
    case "s": {
      var l = Math.max(Math.abs(e), Math.abs(t));
      return (
        n.precision == null && !isNaN((u = GR(a, l))) && (n.precision = u),
        NE(n, l)
      );
    }
    case "":
    case "e":
    case "g":
    case "p":
    case "r": {
      n.precision == null &&
        !isNaN((u = KR(a, Math.max(Math.abs(e), Math.abs(t))))) &&
        (n.precision = u - (n.type === "e"));
      break;
    }
    case "f":
    case "%": {
      n.precision == null &&
        !isNaN((u = VR(a))) &&
        (n.precision = u - (n.type === "%") * 2);
      break;
    }
  }
  return cg(n);
}
function Rn(e) {
  var t = e.domain;
  return (
    (e.ticks = function (r) {
      var n = t();
      return Ly(n[0], n[n.length - 1], r ?? 10);
    }),
    (e.tickFormat = function (r, n) {
      var a = t();
      return $E(a[0], a[a.length - 1], r ?? 10, n);
    }),
    (e.nice = function (r) {
      r == null && (r = 10);
      var n = t(),
        a = 0,
        u = n.length - 1,
        l = n[a],
        c = n[u],
        f,
        p,
        v = 10;
      for (
        c < l && ((p = l), (l = c), (c = p), (p = a), (a = u), (u = p));
        v-- > 0;
      ) {
        if (((p = By(l, c, r)), p === f)) return ((n[a] = l), (n[u] = c), t(n));
        if (p > 0) ((l = Math.floor(l / p) * p), (c = Math.ceil(c / p) * p));
        else if (p < 0)
          ((l = Math.ceil(l * p) / p), (c = Math.floor(c * p) / p));
        else break;
        f = p;
      }
      return e;
    }),
    e
  );
}
function ps() {
  var e = lg();
  return (
    (e.copy = function () {
      return wu(e, ps());
    }),
    cr.apply(e, arguments),
    Rn(e)
  );
}
function RE(e) {
  var t;
  function r(n) {
    return n == null || isNaN((n = +n)) ? t : n;
  }
  return (
    (r.invert = r),
    (r.domain = r.range =
      function (n) {
        return arguments.length ? ((e = Array.from(n, cs)), r) : e.slice();
      }),
    (r.unknown = function (n) {
      return arguments.length ? ((t = n), r) : t;
    }),
    (r.copy = function () {
      return RE(e).unknown(t);
    }),
    (e = arguments.length ? Array.from(e, cs) : [0, 1]),
    Rn(r)
  );
}
function DE(e, t) {
  e = e.slice();
  var r = 0,
    n = e.length - 1,
    a = e[r],
    u = e[n],
    l;
  return (
    u < a && ((l = r), (r = n), (n = l), (l = a), (a = u), (u = l)),
    (e[r] = t.floor(a)),
    (e[n] = t.ceil(u)),
    e
  );
}
function XS(e) {
  return Math.log(e);
}
function YS(e) {
  return Math.exp(e);
}
function XR(e) {
  return -Math.log(-e);
}
function YR(e) {
  return -Math.exp(-e);
}
function QR(e) {
  return isFinite(e) ? +("1e" + e) : e < 0 ? 0 : e;
}
function ZR(e) {
  return e === 10 ? QR : e === Math.E ? Math.exp : (t) => Math.pow(e, t);
}
function JR(e) {
  return e === Math.E
    ? Math.log
    : (e === 10 && Math.log10) ||
        (e === 2 && Math.log2) ||
        ((e = Math.log(e)), (t) => Math.log(t) / e);
}
function QS(e) {
  return (t, r) => -e(-t, r);
}
function fg(e) {
  const t = e(XS, YS),
    r = t.domain;
  let n = 10,
    a,
    u;
  function l() {
    return (
      (a = JR(n)),
      (u = ZR(n)),
      r()[0] < 0 ? ((a = QS(a)), (u = QS(u)), e(XR, YR)) : e(XS, YS),
      t
    );
  }
  return (
    (t.base = function (c) {
      return arguments.length ? ((n = +c), l()) : n;
    }),
    (t.domain = function (c) {
      return arguments.length ? (r(c), l()) : r();
    }),
    (t.ticks = (c) => {
      const f = r();
      let p = f[0],
        v = f[f.length - 1];
      const h = v < p;
      h && ([p, v] = [v, p]);
      let m = a(p),
        x = a(v),
        _,
        w;
      const b = c == null ? 10 : +c;
      let A = [];
      if (!(n % 1) && x - m < b) {
        if (((m = Math.floor(m)), (x = Math.ceil(x)), p > 0)) {
          for (; m <= x; ++m)
            for (_ = 1; _ < n; ++_)
              if (((w = m < 0 ? _ / u(-m) : _ * u(m)), !(w < p))) {
                if (w > v) break;
                A.push(w);
              }
        } else
          for (; m <= x; ++m)
            for (_ = n - 1; _ >= 1; --_)
              if (((w = m > 0 ? _ / u(-m) : _ * u(m)), !(w < p))) {
                if (w > v) break;
                A.push(w);
              }
        A.length * 2 < b && (A = Ly(p, v, b));
      } else A = Ly(m, x, Math.min(x - m, b)).map(u);
      return h ? A.reverse() : A;
    }),
    (t.tickFormat = (c, f) => {
      if (
        (c == null && (c = 10),
        f == null && (f = n === 10 ? "s" : ","),
        typeof f != "function" &&
          (!(n % 1) && (f = Ho(f)).precision == null && (f.trim = !0),
          (f = cg(f))),
        c === 1 / 0)
      )
        return f;
      const p = Math.max(1, (n * c) / t.ticks().length);
      return (v) => {
        let h = v / u(Math.round(a(v)));
        return (h * n < n - 0.5 && (h *= n), h <= p ? f(v) : "");
      };
    }),
    (t.nice = () =>
      r(
        DE(r(), {
          floor: (c) => u(Math.floor(a(c))),
          ceil: (c) => u(Math.ceil(a(c))),
        }),
      )),
    t
  );
}
function LE() {
  const e = fg(rc()).domain([1, 10]);
  return (
    (e.copy = () => wu(e, LE()).base(e.base())),
    cr.apply(e, arguments),
    e
  );
}
function ZS(e) {
  return function (t) {
    return Math.sign(t) * Math.log1p(Math.abs(t / e));
  };
}
function JS(e) {
  return function (t) {
    return Math.sign(t) * Math.expm1(Math.abs(t)) * e;
  };
}
function dg(e) {
  var t = 1,
    r = e(ZS(t), JS(t));
  return (
    (r.constant = function (n) {
      return arguments.length ? e(ZS((t = +n)), JS(t)) : t;
    }),
    Rn(r)
  );
}
function BE() {
  var e = dg(rc());
  return (
    (e.copy = function () {
      return wu(e, BE()).constant(e.constant());
    }),
    cr.apply(e, arguments)
  );
}
function eO(e) {
  return function (t) {
    return t < 0 ? -Math.pow(-t, e) : Math.pow(t, e);
  };
}
function eD(e) {
  return e < 0 ? -Math.sqrt(-e) : Math.sqrt(e);
}
function tD(e) {
  return e < 0 ? -e * e : e * e;
}
function pg(e) {
  var t = e(It, It),
    r = 1;
  function n() {
    return r === 1 ? e(It, It) : r === 0.5 ? e(eD, tD) : e(eO(r), eO(1 / r));
  }
  return (
    (t.exponent = function (a) {
      return arguments.length ? ((r = +a), n()) : r;
    }),
    Rn(t)
  );
}
function hg() {
  var e = pg(rc());
  return (
    (e.copy = function () {
      return wu(e, hg()).exponent(e.exponent());
    }),
    cr.apply(e, arguments),
    e
  );
}
function rD() {
  return hg.apply(null, arguments).exponent(0.5);
}
function tO(e) {
  return Math.sign(e) * e * e;
}
function nD(e) {
  return Math.sign(e) * Math.sqrt(Math.abs(e));
}
function qE() {
  var e = lg(),
    t = [0, 1],
    r = !1,
    n;
  function a(u) {
    var l = nD(e(u));
    return isNaN(l) ? n : r ? Math.round(l) : l;
  }
  return (
    (a.invert = function (u) {
      return e.invert(tO(u));
    }),
    (a.domain = function (u) {
      return arguments.length ? (e.domain(u), a) : e.domain();
    }),
    (a.range = function (u) {
      return arguments.length
        ? (e.range((t = Array.from(u, cs)).map(tO)), a)
        : t.slice();
    }),
    (a.rangeRound = function (u) {
      return a.range(u).round(!0);
    }),
    (a.round = function (u) {
      return arguments.length ? ((r = !!u), a) : r;
    }),
    (a.clamp = function (u) {
      return arguments.length ? (e.clamp(u), a) : e.clamp();
    }),
    (a.unknown = function (u) {
      return arguments.length ? ((n = u), a) : n;
    }),
    (a.copy = function () {
      return qE(e.domain(), t).round(r).clamp(e.clamp()).unknown(n);
    }),
    cr.apply(a, arguments),
    Rn(a)
  );
}
function FE() {
  var e = [],
    t = [],
    r = [],
    n;
  function a() {
    var l = 0,
      c = Math.max(1, t.length);
    for (r = new Array(c - 1); ++l < c; ) r[l - 1] = lR(e, l / c);
    return u;
  }
  function u(l) {
    return l == null || isNaN((l = +l)) ? n : t[bu(r, l)];
  }
  return (
    (u.invertExtent = function (l) {
      var c = t.indexOf(l);
      return c < 0
        ? [NaN, NaN]
        : [c > 0 ? r[c - 1] : e[0], c < r.length ? r[c] : e[e.length - 1]];
    }),
    (u.domain = function (l) {
      if (!arguments.length) return e.slice();
      e = [];
      for (let c of l) c != null && !isNaN((c = +c)) && e.push(c);
      return (e.sort(Mn), a());
    }),
    (u.range = function (l) {
      return arguments.length ? ((t = Array.from(l)), a()) : t.slice();
    }),
    (u.unknown = function (l) {
      return arguments.length ? ((n = l), u) : n;
    }),
    (u.quantiles = function () {
      return r.slice();
    }),
    (u.copy = function () {
      return FE().domain(e).range(t).unknown(n);
    }),
    cr.apply(u, arguments)
  );
}
function zE() {
  var e = 0,
    t = 1,
    r = 1,
    n = [0.5],
    a = [0, 1],
    u;
  function l(f) {
    return f != null && f <= f ? a[bu(n, f, 0, r)] : u;
  }
  function c() {
    var f = -1;
    for (n = new Array(r); ++f < r; )
      n[f] = ((f + 1) * t - (f - r) * e) / (r + 1);
    return l;
  }
  return (
    (l.domain = function (f) {
      return arguments.length
        ? (([e, t] = f), (e = +e), (t = +t), c())
        : [e, t];
    }),
    (l.range = function (f) {
      return arguments.length
        ? ((r = (a = Array.from(f)).length - 1), c())
        : a.slice();
    }),
    (l.invertExtent = function (f) {
      var p = a.indexOf(f);
      return p < 0
        ? [NaN, NaN]
        : p < 1
          ? [e, n[0]]
          : p >= r
            ? [n[r - 1], t]
            : [n[p - 1], n[p]];
    }),
    (l.unknown = function (f) {
      return (arguments.length && (u = f), l);
    }),
    (l.thresholds = function () {
      return n.slice();
    }),
    (l.copy = function () {
      return zE().domain([e, t]).range(a).unknown(u);
    }),
    cr.apply(Rn(l), arguments)
  );
}
function UE() {
  var e = [0.5],
    t = [0, 1],
    r,
    n = 1;
  function a(u) {
    return u != null && u <= u ? t[bu(e, u, 0, n)] : r;
  }
  return (
    (a.domain = function (u) {
      return arguments.length
        ? ((e = Array.from(u)), (n = Math.min(e.length, t.length - 1)), a)
        : e.slice();
    }),
    (a.range = function (u) {
      return arguments.length
        ? ((t = Array.from(u)), (n = Math.min(e.length, t.length - 1)), a)
        : t.slice();
    }),
    (a.invertExtent = function (u) {
      var l = t.indexOf(u);
      return [e[l - 1], e[l]];
    }),
    (a.unknown = function (u) {
      return arguments.length ? ((r = u), a) : r;
    }),
    (a.copy = function () {
      return UE().domain(e).range(t).unknown(r);
    }),
    cr.apply(a, arguments)
  );
}
const Av = new Date(),
  Ev = new Date();
function pt(e, t, r, n) {
  function a(u) {
    return (e((u = arguments.length === 0 ? new Date() : new Date(+u))), u);
  }
  return (
    (a.floor = (u) => (e((u = new Date(+u))), u)),
    (a.ceil = (u) => (e((u = new Date(u - 1))), t(u, 1), e(u), u)),
    (a.round = (u) => {
      const l = a(u),
        c = a.ceil(u);
      return u - l < c - u ? l : c;
    }),
    (a.offset = (u, l) => (
      t((u = new Date(+u)), l == null ? 1 : Math.floor(l)),
      u
    )),
    (a.range = (u, l, c) => {
      const f = [];
      if (
        ((u = a.ceil(u)),
        (c = c == null ? 1 : Math.floor(c)),
        !(u < l) || !(c > 0))
      )
        return f;
      let p;
      do (f.push((p = new Date(+u))), t(u, c), e(u));
      while (p < u && u < l);
      return f;
    }),
    (a.filter = (u) =>
      pt(
        (l) => {
          if (l >= l) for (; e(l), !u(l); ) l.setTime(l - 1);
        },
        (l, c) => {
          if (l >= l)
            if (c < 0) for (; ++c <= 0; ) for (; t(l, -1), !u(l); );
            else for (; --c >= 0; ) for (; t(l, 1), !u(l); );
        },
      )),
    r &&
      ((a.count = (u, l) => (
        Av.setTime(+u),
        Ev.setTime(+l),
        e(Av),
        e(Ev),
        Math.floor(r(Av, Ev))
      )),
      (a.every = (u) => (
        (u = Math.floor(u)),
        !isFinite(u) || !(u > 0)
          ? null
          : u > 1
            ? a.filter(
                n ? (l) => n(l) % u === 0 : (l) => a.count(0, l) % u === 0,
              )
            : a
      ))),
    a
  );
}
const hs = pt(
  () => {},
  (e, t) => {
    e.setTime(+e + t);
  },
  (e, t) => t - e,
);
hs.every = (e) => (
  (e = Math.floor(e)),
  !isFinite(e) || !(e > 0)
    ? null
    : e > 1
      ? pt(
          (t) => {
            t.setTime(Math.floor(t / e) * e);
          },
          (t, r) => {
            t.setTime(+t + r * e);
          },
          (t, r) => (r - t) / e,
        )
      : hs
);
hs.range;
const Xr = 1e3,
  ur = Xr * 60,
  Yr = ur * 60,
  Jr = Yr * 24,
  vg = Jr * 7,
  rO = Jr * 30,
  Tv = Jr * 365,
  ni = pt(
    (e) => {
      e.setTime(e - e.getMilliseconds());
    },
    (e, t) => {
      e.setTime(+e + t * Xr);
    },
    (e, t) => (t - e) / Xr,
    (e) => e.getUTCSeconds(),
  );
ni.range;
const yg = pt(
  (e) => {
    e.setTime(e - e.getMilliseconds() - e.getSeconds() * Xr);
  },
  (e, t) => {
    e.setTime(+e + t * ur);
  },
  (e, t) => (t - e) / ur,
  (e) => e.getMinutes(),
);
yg.range;
const mg = pt(
  (e) => {
    e.setUTCSeconds(0, 0);
  },
  (e, t) => {
    e.setTime(+e + t * ur);
  },
  (e, t) => (t - e) / ur,
  (e) => e.getUTCMinutes(),
);
mg.range;
const gg = pt(
  (e) => {
    e.setTime(
      e - e.getMilliseconds() - e.getSeconds() * Xr - e.getMinutes() * ur,
    );
  },
  (e, t) => {
    e.setTime(+e + t * Yr);
  },
  (e, t) => (t - e) / Yr,
  (e) => e.getHours(),
);
gg.range;
const bg = pt(
  (e) => {
    e.setUTCMinutes(0, 0, 0);
  },
  (e, t) => {
    e.setTime(+e + t * Yr);
  },
  (e, t) => (t - e) / Yr,
  (e) => e.getUTCHours(),
);
bg.range;
const _u = pt(
  (e) => e.setHours(0, 0, 0, 0),
  (e, t) => e.setDate(e.getDate() + t),
  (e, t) => (t - e - (t.getTimezoneOffset() - e.getTimezoneOffset()) * ur) / Jr,
  (e) => e.getDate() - 1,
);
_u.range;
const nc = pt(
  (e) => {
    e.setUTCHours(0, 0, 0, 0);
  },
  (e, t) => {
    e.setUTCDate(e.getUTCDate() + t);
  },
  (e, t) => (t - e) / Jr,
  (e) => e.getUTCDate() - 1,
);
nc.range;
const WE = pt(
  (e) => {
    e.setUTCHours(0, 0, 0, 0);
  },
  (e, t) => {
    e.setUTCDate(e.getUTCDate() + t);
  },
  (e, t) => (t - e) / Jr,
  (e) => Math.floor(e / Jr),
);
WE.range;
function hi(e) {
  return pt(
    (t) => {
      (t.setDate(t.getDate() - ((t.getDay() + 7 - e) % 7)),
        t.setHours(0, 0, 0, 0));
    },
    (t, r) => {
      t.setDate(t.getDate() + r * 7);
    },
    (t, r) =>
      (r - t - (r.getTimezoneOffset() - t.getTimezoneOffset()) * ur) / vg,
  );
}
const ic = hi(0),
  vs = hi(1),
  iD = hi(2),
  aD = hi(3),
  aa = hi(4),
  oD = hi(5),
  uD = hi(6);
ic.range;
vs.range;
iD.range;
aD.range;
aa.range;
oD.range;
uD.range;
function vi(e) {
  return pt(
    (t) => {
      (t.setUTCDate(t.getUTCDate() - ((t.getUTCDay() + 7 - e) % 7)),
        t.setUTCHours(0, 0, 0, 0));
    },
    (t, r) => {
      t.setUTCDate(t.getUTCDate() + r * 7);
    },
    (t, r) => (r - t) / vg,
  );
}
const ac = vi(0),
  ys = vi(1),
  lD = vi(2),
  sD = vi(3),
  oa = vi(4),
  cD = vi(5),
  fD = vi(6);
ac.range;
ys.range;
lD.range;
sD.range;
oa.range;
cD.range;
fD.range;
const xg = pt(
  (e) => {
    (e.setDate(1), e.setHours(0, 0, 0, 0));
  },
  (e, t) => {
    e.setMonth(e.getMonth() + t);
  },
  (e, t) =>
    t.getMonth() - e.getMonth() + (t.getFullYear() - e.getFullYear()) * 12,
  (e) => e.getMonth(),
);
xg.range;
const wg = pt(
  (e) => {
    (e.setUTCDate(1), e.setUTCHours(0, 0, 0, 0));
  },
  (e, t) => {
    e.setUTCMonth(e.getUTCMonth() + t);
  },
  (e, t) =>
    t.getUTCMonth() -
    e.getUTCMonth() +
    (t.getUTCFullYear() - e.getUTCFullYear()) * 12,
  (e) => e.getUTCMonth(),
);
wg.range;
const en = pt(
  (e) => {
    (e.setMonth(0, 1), e.setHours(0, 0, 0, 0));
  },
  (e, t) => {
    e.setFullYear(e.getFullYear() + t);
  },
  (e, t) => t.getFullYear() - e.getFullYear(),
  (e) => e.getFullYear(),
);
en.every = (e) =>
  !isFinite((e = Math.floor(e))) || !(e > 0)
    ? null
    : pt(
        (t) => {
          (t.setFullYear(Math.floor(t.getFullYear() / e) * e),
            t.setMonth(0, 1),
            t.setHours(0, 0, 0, 0));
        },
        (t, r) => {
          t.setFullYear(t.getFullYear() + r * e);
        },
      );
en.range;
const tn = pt(
  (e) => {
    (e.setUTCMonth(0, 1), e.setUTCHours(0, 0, 0, 0));
  },
  (e, t) => {
    e.setUTCFullYear(e.getUTCFullYear() + t);
  },
  (e, t) => t.getUTCFullYear() - e.getUTCFullYear(),
  (e) => e.getUTCFullYear(),
);
tn.every = (e) =>
  !isFinite((e = Math.floor(e))) || !(e > 0)
    ? null
    : pt(
        (t) => {
          (t.setUTCFullYear(Math.floor(t.getUTCFullYear() / e) * e),
            t.setUTCMonth(0, 1),
            t.setUTCHours(0, 0, 0, 0));
        },
        (t, r) => {
          t.setUTCFullYear(t.getUTCFullYear() + r * e);
        },
      );
tn.range;
function HE(e, t, r, n, a, u) {
  const l = [
    [ni, 1, Xr],
    [ni, 5, 5 * Xr],
    [ni, 15, 15 * Xr],
    [ni, 30, 30 * Xr],
    [u, 1, ur],
    [u, 5, 5 * ur],
    [u, 15, 15 * ur],
    [u, 30, 30 * ur],
    [a, 1, Yr],
    [a, 3, 3 * Yr],
    [a, 6, 6 * Yr],
    [a, 12, 12 * Yr],
    [n, 1, Jr],
    [n, 2, 2 * Jr],
    [r, 1, vg],
    [t, 1, rO],
    [t, 3, 3 * rO],
    [e, 1, Tv],
  ];
  function c(p, v, h) {
    const m = v < p;
    m && ([p, v] = [v, p]);
    const x = h && typeof h.range == "function" ? h : f(p, v, h),
      _ = x ? x.range(p, +v + 1) : [];
    return m ? _.reverse() : _;
  }
  function f(p, v, h) {
    const m = Math.abs(v - p) / h,
      x = ng(([, , b]) => b).right(l, m);
    if (x === l.length) return e.every(qy(p / Tv, v / Tv, h));
    if (x === 0) return hs.every(Math.max(qy(p, v, h), 1));
    const [_, w] = l[m / l[x - 1][2] < l[x][2] / m ? x - 1 : x];
    return _.every(w);
  }
  return [c, f];
}
const [dD, pD] = HE(tn, wg, ac, WE, bg, mg),
  [hD, vD] = HE(en, xg, ic, _u, gg, yg);
function jv(e) {
  if (0 <= e.y && e.y < 100) {
    var t = new Date(-1, e.m, e.d, e.H, e.M, e.S, e.L);
    return (t.setFullYear(e.y), t);
  }
  return new Date(e.y, e.m, e.d, e.H, e.M, e.S, e.L);
}
function kv(e) {
  if (0 <= e.y && e.y < 100) {
    var t = new Date(Date.UTC(-1, e.m, e.d, e.H, e.M, e.S, e.L));
    return (t.setUTCFullYear(e.y), t);
  }
  return new Date(Date.UTC(e.y, e.m, e.d, e.H, e.M, e.S, e.L));
}
function xo(e, t, r) {
  return { y: e, m: t, d: r, H: 0, M: 0, S: 0, L: 0 };
}
function yD(e) {
  var t = e.dateTime,
    r = e.date,
    n = e.time,
    a = e.periods,
    u = e.days,
    l = e.shortDays,
    c = e.months,
    f = e.shortMonths,
    p = wo(a),
    v = _o(a),
    h = wo(u),
    m = _o(u),
    x = wo(l),
    _ = _o(l),
    w = wo(c),
    b = _o(c),
    A = wo(f),
    E = _o(f),
    T = {
      a: J,
      A: W,
      b: Z,
      B: X,
      c: null,
      d: lO,
      e: lO,
      f: BD,
      g: XD,
      G: QD,
      H: RD,
      I: DD,
      j: LD,
      L: VE,
      m: qD,
      M: FD,
      p: I,
      q,
      Q: fO,
      s: dO,
      S: zD,
      u: UD,
      U: WD,
      V: HD,
      w: VD,
      W: GD,
      x: null,
      X: null,
      y: KD,
      Y: YD,
      Z: ZD,
      "%": cO,
    },
    j = {
      a: se,
      A: he,
      b: ge,
      B: Se,
      c: null,
      d: sO,
      e: sO,
      f: rL,
      g: dL,
      G: hL,
      H: JD,
      I: eL,
      j: tL,
      L: KE,
      m: nL,
      M: iL,
      p: Ce,
      q: Oe,
      Q: fO,
      s: dO,
      S: aL,
      u: oL,
      U: uL,
      V: lL,
      w: sL,
      W: cL,
      x: null,
      X: null,
      y: fL,
      Y: pL,
      Z: vL,
      "%": cO,
    },
    S = {
      a: V,
      A: B,
      b: L,
      B: H,
      c: G,
      d: oO,
      e: oO,
      f: MD,
      g: aO,
      G: iO,
      H: uO,
      I: uO,
      j: TD,
      L: CD,
      m: ED,
      M: jD,
      p: $,
      q: AD,
      Q: ND,
      s: $D,
      S: kD,
      u: wD,
      U: _D,
      V: SD,
      w: xD,
      W: OD,
      x: K,
      X: ee,
      y: aO,
      Y: iO,
      Z: PD,
      "%": ID,
    };
  ((T.x = O(r, T)),
    (T.X = O(n, T)),
    (T.c = O(t, T)),
    (j.x = O(r, j)),
    (j.X = O(n, j)),
    (j.c = O(t, j)));
  function O(ae, me) {
    return function (Pe) {
      var ne = [],
        Fe = -1,
        Te = 0,
        Je = ae.length,
        et,
        ht,
        fr;
      for (Pe instanceof Date || (Pe = new Date(+Pe)); ++Fe < Je; )
        ae.charCodeAt(Fe) === 37 &&
          (ne.push(ae.slice(Te, Fe)),
          (ht = nO[(et = ae.charAt(++Fe))]) != null
            ? (et = ae.charAt(++Fe))
            : (ht = et === "e" ? " " : "0"),
          (fr = me[et]) && (et = fr(Pe, ht)),
          ne.push(et),
          (Te = Fe + 1));
      return (ne.push(ae.slice(Te, Fe)), ne.join(""));
    };
  }
  function k(ae, me) {
    return function (Pe) {
      var ne = xo(1900, void 0, 1),
        Fe = M(ne, ae, (Pe += ""), 0),
        Te,
        Je;
      if (Fe != Pe.length) return null;
      if ("Q" in ne) return new Date(ne.Q);
      if ("s" in ne) return new Date(ne.s * 1e3 + ("L" in ne ? ne.L : 0));
      if (
        (me && !("Z" in ne) && (ne.Z = 0),
        "p" in ne && (ne.H = (ne.H % 12) + ne.p * 12),
        ne.m === void 0 && (ne.m = "q" in ne ? ne.q : 0),
        "V" in ne)
      ) {
        if (ne.V < 1 || ne.V > 53) return null;
        ("w" in ne || (ne.w = 1),
          "Z" in ne
            ? ((Te = kv(xo(ne.y, 0, 1))),
              (Je = Te.getUTCDay()),
              (Te = Je > 4 || Je === 0 ? ys.ceil(Te) : ys(Te)),
              (Te = nc.offset(Te, (ne.V - 1) * 7)),
              (ne.y = Te.getUTCFullYear()),
              (ne.m = Te.getUTCMonth()),
              (ne.d = Te.getUTCDate() + ((ne.w + 6) % 7)))
            : ((Te = jv(xo(ne.y, 0, 1))),
              (Je = Te.getDay()),
              (Te = Je > 4 || Je === 0 ? vs.ceil(Te) : vs(Te)),
              (Te = _u.offset(Te, (ne.V - 1) * 7)),
              (ne.y = Te.getFullYear()),
              (ne.m = Te.getMonth()),
              (ne.d = Te.getDate() + ((ne.w + 6) % 7))));
      } else
        ("W" in ne || "U" in ne) &&
          ("w" in ne || (ne.w = "u" in ne ? ne.u % 7 : "W" in ne ? 1 : 0),
          (Je =
            "Z" in ne
              ? kv(xo(ne.y, 0, 1)).getUTCDay()
              : jv(xo(ne.y, 0, 1)).getDay()),
          (ne.m = 0),
          (ne.d =
            "W" in ne
              ? ((ne.w + 6) % 7) + ne.W * 7 - ((Je + 5) % 7)
              : ne.w + ne.U * 7 - ((Je + 6) % 7)));
      return "Z" in ne
        ? ((ne.H += (ne.Z / 100) | 0), (ne.M += ne.Z % 100), kv(ne))
        : jv(ne);
    };
  }
  function M(ae, me, Pe, ne) {
    for (var Fe = 0, Te = me.length, Je = Pe.length, et, ht; Fe < Te; ) {
      if (ne >= Je) return -1;
      if (((et = me.charCodeAt(Fe++)), et === 37)) {
        if (
          ((et = me.charAt(Fe++)),
          (ht = S[et in nO ? me.charAt(Fe++) : et]),
          !ht || (ne = ht(ae, Pe, ne)) < 0)
        )
          return -1;
      } else if (et != Pe.charCodeAt(ne++)) return -1;
    }
    return ne;
  }
  function $(ae, me, Pe) {
    var ne = p.exec(me.slice(Pe));
    return ne ? ((ae.p = v.get(ne[0].toLowerCase())), Pe + ne[0].length) : -1;
  }
  function V(ae, me, Pe) {
    var ne = x.exec(me.slice(Pe));
    return ne ? ((ae.w = _.get(ne[0].toLowerCase())), Pe + ne[0].length) : -1;
  }
  function B(ae, me, Pe) {
    var ne = h.exec(me.slice(Pe));
    return ne ? ((ae.w = m.get(ne[0].toLowerCase())), Pe + ne[0].length) : -1;
  }
  function L(ae, me, Pe) {
    var ne = A.exec(me.slice(Pe));
    return ne ? ((ae.m = E.get(ne[0].toLowerCase())), Pe + ne[0].length) : -1;
  }
  function H(ae, me, Pe) {
    var ne = w.exec(me.slice(Pe));
    return ne ? ((ae.m = b.get(ne[0].toLowerCase())), Pe + ne[0].length) : -1;
  }
  function G(ae, me, Pe) {
    return M(ae, t, me, Pe);
  }
  function K(ae, me, Pe) {
    return M(ae, r, me, Pe);
  }
  function ee(ae, me, Pe) {
    return M(ae, n, me, Pe);
  }
  function J(ae) {
    return l[ae.getDay()];
  }
  function W(ae) {
    return u[ae.getDay()];
  }
  function Z(ae) {
    return f[ae.getMonth()];
  }
  function X(ae) {
    return c[ae.getMonth()];
  }
  function I(ae) {
    return a[+(ae.getHours() >= 12)];
  }
  function q(ae) {
    return 1 + ~~(ae.getMonth() / 3);
  }
  function se(ae) {
    return l[ae.getUTCDay()];
  }
  function he(ae) {
    return u[ae.getUTCDay()];
  }
  function ge(ae) {
    return f[ae.getUTCMonth()];
  }
  function Se(ae) {
    return c[ae.getUTCMonth()];
  }
  function Ce(ae) {
    return a[+(ae.getUTCHours() >= 12)];
  }
  function Oe(ae) {
    return 1 + ~~(ae.getUTCMonth() / 3);
  }
  return {
    format: function (ae) {
      var me = O((ae += ""), T);
      return (
        (me.toString = function () {
          return ae;
        }),
        me
      );
    },
    parse: function (ae) {
      var me = k((ae += ""), !1);
      return (
        (me.toString = function () {
          return ae;
        }),
        me
      );
    },
    utcFormat: function (ae) {
      var me = O((ae += ""), j);
      return (
        (me.toString = function () {
          return ae;
        }),
        me
      );
    },
    utcParse: function (ae) {
      var me = k((ae += ""), !0);
      return (
        (me.toString = function () {
          return ae;
        }),
        me
      );
    },
  };
}
var nO = { "-": "", _: " ", 0: "0" },
  bt = /^\s*\d+/,
  mD = /^%/,
  gD = /[\\^$*+?|[\]().{}]/g;
function $e(e, t, r) {
  var n = e < 0 ? "-" : "",
    a = (n ? -e : e) + "",
    u = a.length;
  return n + (u < r ? new Array(r - u + 1).join(t) + a : a);
}
function bD(e) {
  return e.replace(gD, "\\$&");
}
function wo(e) {
  return new RegExp("^(?:" + e.map(bD).join("|") + ")", "i");
}
function _o(e) {
  return new Map(e.map((t, r) => [t.toLowerCase(), r]));
}
function xD(e, t, r) {
  var n = bt.exec(t.slice(r, r + 1));
  return n ? ((e.w = +n[0]), r + n[0].length) : -1;
}
function wD(e, t, r) {
  var n = bt.exec(t.slice(r, r + 1));
  return n ? ((e.u = +n[0]), r + n[0].length) : -1;
}
function _D(e, t, r) {
  var n = bt.exec(t.slice(r, r + 2));
  return n ? ((e.U = +n[0]), r + n[0].length) : -1;
}
function SD(e, t, r) {
  var n = bt.exec(t.slice(r, r + 2));
  return n ? ((e.V = +n[0]), r + n[0].length) : -1;
}
function OD(e, t, r) {
  var n = bt.exec(t.slice(r, r + 2));
  return n ? ((e.W = +n[0]), r + n[0].length) : -1;
}
function iO(e, t, r) {
  var n = bt.exec(t.slice(r, r + 4));
  return n ? ((e.y = +n[0]), r + n[0].length) : -1;
}
function aO(e, t, r) {
  var n = bt.exec(t.slice(r, r + 2));
  return n ? ((e.y = +n[0] + (+n[0] > 68 ? 1900 : 2e3)), r + n[0].length) : -1;
}
function PD(e, t, r) {
  var n = /^(Z)|([+-]\d\d)(?::?(\d\d))?/.exec(t.slice(r, r + 6));
  return n
    ? ((e.Z = n[1] ? 0 : -(n[2] + (n[3] || "00"))), r + n[0].length)
    : -1;
}
function AD(e, t, r) {
  var n = bt.exec(t.slice(r, r + 1));
  return n ? ((e.q = n[0] * 3 - 3), r + n[0].length) : -1;
}
function ED(e, t, r) {
  var n = bt.exec(t.slice(r, r + 2));
  return n ? ((e.m = n[0] - 1), r + n[0].length) : -1;
}
function oO(e, t, r) {
  var n = bt.exec(t.slice(r, r + 2));
  return n ? ((e.d = +n[0]), r + n[0].length) : -1;
}
function TD(e, t, r) {
  var n = bt.exec(t.slice(r, r + 3));
  return n ? ((e.m = 0), (e.d = +n[0]), r + n[0].length) : -1;
}
function uO(e, t, r) {
  var n = bt.exec(t.slice(r, r + 2));
  return n ? ((e.H = +n[0]), r + n[0].length) : -1;
}
function jD(e, t, r) {
  var n = bt.exec(t.slice(r, r + 2));
  return n ? ((e.M = +n[0]), r + n[0].length) : -1;
}
function kD(e, t, r) {
  var n = bt.exec(t.slice(r, r + 2));
  return n ? ((e.S = +n[0]), r + n[0].length) : -1;
}
function CD(e, t, r) {
  var n = bt.exec(t.slice(r, r + 3));
  return n ? ((e.L = +n[0]), r + n[0].length) : -1;
}
function MD(e, t, r) {
  var n = bt.exec(t.slice(r, r + 6));
  return n ? ((e.L = Math.floor(n[0] / 1e3)), r + n[0].length) : -1;
}
function ID(e, t, r) {
  var n = mD.exec(t.slice(r, r + 1));
  return n ? r + n[0].length : -1;
}
function ND(e, t, r) {
  var n = bt.exec(t.slice(r));
  return n ? ((e.Q = +n[0]), r + n[0].length) : -1;
}
function $D(e, t, r) {
  var n = bt.exec(t.slice(r));
  return n ? ((e.s = +n[0]), r + n[0].length) : -1;
}
function lO(e, t) {
  return $e(e.getDate(), t, 2);
}
function RD(e, t) {
  return $e(e.getHours(), t, 2);
}
function DD(e, t) {
  return $e(e.getHours() % 12 || 12, t, 2);
}
function LD(e, t) {
  return $e(1 + _u.count(en(e), e), t, 3);
}
function VE(e, t) {
  return $e(e.getMilliseconds(), t, 3);
}
function BD(e, t) {
  return VE(e, t) + "000";
}
function qD(e, t) {
  return $e(e.getMonth() + 1, t, 2);
}
function FD(e, t) {
  return $e(e.getMinutes(), t, 2);
}
function zD(e, t) {
  return $e(e.getSeconds(), t, 2);
}
function UD(e) {
  var t = e.getDay();
  return t === 0 ? 7 : t;
}
function WD(e, t) {
  return $e(ic.count(en(e) - 1, e), t, 2);
}
function GE(e) {
  var t = e.getDay();
  return t >= 4 || t === 0 ? aa(e) : aa.ceil(e);
}
function HD(e, t) {
  return ((e = GE(e)), $e(aa.count(en(e), e) + (en(e).getDay() === 4), t, 2));
}
function VD(e) {
  return e.getDay();
}
function GD(e, t) {
  return $e(vs.count(en(e) - 1, e), t, 2);
}
function KD(e, t) {
  return $e(e.getFullYear() % 100, t, 2);
}
function XD(e, t) {
  return ((e = GE(e)), $e(e.getFullYear() % 100, t, 2));
}
function YD(e, t) {
  return $e(e.getFullYear() % 1e4, t, 4);
}
function QD(e, t) {
  var r = e.getDay();
  return (
    (e = r >= 4 || r === 0 ? aa(e) : aa.ceil(e)),
    $e(e.getFullYear() % 1e4, t, 4)
  );
}
function ZD(e) {
  var t = e.getTimezoneOffset();
  return (
    (t > 0 ? "-" : ((t *= -1), "+")) +
    $e((t / 60) | 0, "0", 2) +
    $e(t % 60, "0", 2)
  );
}
function sO(e, t) {
  return $e(e.getUTCDate(), t, 2);
}
function JD(e, t) {
  return $e(e.getUTCHours(), t, 2);
}
function eL(e, t) {
  return $e(e.getUTCHours() % 12 || 12, t, 2);
}
function tL(e, t) {
  return $e(1 + nc.count(tn(e), e), t, 3);
}
function KE(e, t) {
  return $e(e.getUTCMilliseconds(), t, 3);
}
function rL(e, t) {
  return KE(e, t) + "000";
}
function nL(e, t) {
  return $e(e.getUTCMonth() + 1, t, 2);
}
function iL(e, t) {
  return $e(e.getUTCMinutes(), t, 2);
}
function aL(e, t) {
  return $e(e.getUTCSeconds(), t, 2);
}
function oL(e) {
  var t = e.getUTCDay();
  return t === 0 ? 7 : t;
}
function uL(e, t) {
  return $e(ac.count(tn(e) - 1, e), t, 2);
}
function XE(e) {
  var t = e.getUTCDay();
  return t >= 4 || t === 0 ? oa(e) : oa.ceil(e);
}
function lL(e, t) {
  return (
    (e = XE(e)),
    $e(oa.count(tn(e), e) + (tn(e).getUTCDay() === 4), t, 2)
  );
}
function sL(e) {
  return e.getUTCDay();
}
function cL(e, t) {
  return $e(ys.count(tn(e) - 1, e), t, 2);
}
function fL(e, t) {
  return $e(e.getUTCFullYear() % 100, t, 2);
}
function dL(e, t) {
  return ((e = XE(e)), $e(e.getUTCFullYear() % 100, t, 2));
}
function pL(e, t) {
  return $e(e.getUTCFullYear() % 1e4, t, 4);
}
function hL(e, t) {
  var r = e.getUTCDay();
  return (
    (e = r >= 4 || r === 0 ? oa(e) : oa.ceil(e)),
    $e(e.getUTCFullYear() % 1e4, t, 4)
  );
}
function vL() {
  return "+0000";
}
function cO() {
  return "%";
}
function fO(e) {
  return +e;
}
function dO(e) {
  return Math.floor(+e / 1e3);
}
var Ui, YE, QE;
yL({
  dateTime: "%x, %X",
  date: "%-m/%-d/%Y",
  time: "%-I:%M:%S %p",
  periods: ["AM", "PM"],
  days: [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ],
  shortDays: ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"],
  months: [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ],
  shortMonths: [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ],
});
function yL(e) {
  return (
    (Ui = yD(e)),
    (YE = Ui.format),
    Ui.parse,
    (QE = Ui.utcFormat),
    Ui.utcParse,
    Ui
  );
}
function mL(e) {
  return new Date(e);
}
function gL(e) {
  return e instanceof Date ? +e : +new Date(+e);
}
function _g(e, t, r, n, a, u, l, c, f, p) {
  var v = lg(),
    h = v.invert,
    m = v.domain,
    x = p(".%L"),
    _ = p(":%S"),
    w = p("%I:%M"),
    b = p("%I %p"),
    A = p("%a %d"),
    E = p("%b %d"),
    T = p("%B"),
    j = p("%Y");
  function S(O) {
    return (
      f(O) < O
        ? x
        : c(O) < O
          ? _
          : l(O) < O
            ? w
            : u(O) < O
              ? b
              : n(O) < O
                ? a(O) < O
                  ? A
                  : E
                : r(O) < O
                  ? T
                  : j
    )(O);
  }
  return (
    (v.invert = function (O) {
      return new Date(h(O));
    }),
    (v.domain = function (O) {
      return arguments.length ? m(Array.from(O, gL)) : m().map(mL);
    }),
    (v.ticks = function (O) {
      var k = m();
      return e(k[0], k[k.length - 1], O ?? 10);
    }),
    (v.tickFormat = function (O, k) {
      return k == null ? S : p(k);
    }),
    (v.nice = function (O) {
      var k = m();
      return (
        (!O || typeof O.range != "function") &&
          (O = t(k[0], k[k.length - 1], O ?? 10)),
        O ? m(DE(k, O)) : v
      );
    }),
    (v.copy = function () {
      return wu(v, _g(e, t, r, n, a, u, l, c, f, p));
    }),
    v
  );
}
function bL() {
  return cr.apply(
    _g(hD, vD, en, xg, ic, _u, gg, yg, ni, YE).domain([
      new Date(2e3, 0, 1),
      new Date(2e3, 0, 2),
    ]),
    arguments,
  );
}
function xL() {
  return cr.apply(
    _g(dD, pD, tn, wg, ac, nc, bg, mg, ni, QE).domain([
      Date.UTC(2e3, 0, 1),
      Date.UTC(2e3, 0, 2),
    ]),
    arguments,
  );
}
function oc() {
  var e = 0,
    t = 1,
    r,
    n,
    a,
    u,
    l = It,
    c = !1,
    f;
  function p(h) {
    return h == null || isNaN((h = +h))
      ? f
      : l(
          a === 0
            ? 0.5
            : ((h = (u(h) - r) * a), c ? Math.max(0, Math.min(1, h)) : h),
        );
  }
  ((p.domain = function (h) {
    return arguments.length
      ? (([e, t] = h),
        (r = u((e = +e))),
        (n = u((t = +t))),
        (a = r === n ? 0 : 1 / (n - r)),
        p)
      : [e, t];
  }),
    (p.clamp = function (h) {
      return arguments.length ? ((c = !!h), p) : c;
    }),
    (p.interpolator = function (h) {
      return arguments.length ? ((l = h), p) : l;
    }));
  function v(h) {
    return function (m) {
      var x, _;
      return arguments.length ? (([x, _] = m), (l = h(x, _)), p) : [l(0), l(1)];
    };
  }
  return (
    (p.range = v(Aa)),
    (p.rangeRound = v(ug)),
    (p.unknown = function (h) {
      return arguments.length ? ((f = h), p) : f;
    }),
    function (h) {
      return (
        (u = h),
        (r = h(e)),
        (n = h(t)),
        (a = r === n ? 0 : 1 / (n - r)),
        p
      );
    }
  );
}
function Dn(e, t) {
  return t
    .domain(e.domain())
    .interpolator(e.interpolator())
    .clamp(e.clamp())
    .unknown(e.unknown());
}
function ZE() {
  var e = Rn(oc()(It));
  return (
    (e.copy = function () {
      return Dn(e, ZE());
    }),
    on.apply(e, arguments)
  );
}
function JE() {
  var e = fg(oc()).domain([1, 10]);
  return (
    (e.copy = function () {
      return Dn(e, JE()).base(e.base());
    }),
    on.apply(e, arguments)
  );
}
function eT() {
  var e = dg(oc());
  return (
    (e.copy = function () {
      return Dn(e, eT()).constant(e.constant());
    }),
    on.apply(e, arguments)
  );
}
function Sg() {
  var e = pg(oc());
  return (
    (e.copy = function () {
      return Dn(e, Sg()).exponent(e.exponent());
    }),
    on.apply(e, arguments)
  );
}
function wL() {
  return Sg.apply(null, arguments).exponent(0.5);
}
function tT() {
  var e = [],
    t = It;
  function r(n) {
    if (n != null && !isNaN((n = +n)))
      return t((bu(e, n, 1) - 1) / (e.length - 1));
  }
  return (
    (r.domain = function (n) {
      if (!arguments.length) return e.slice();
      e = [];
      for (let a of n) a != null && !isNaN((a = +a)) && e.push(a);
      return (e.sort(Mn), r);
    }),
    (r.interpolator = function (n) {
      return arguments.length ? ((t = n), r) : t;
    }),
    (r.range = function () {
      return e.map((n, a) => t(a / (e.length - 1)));
    }),
    (r.quantiles = function (n) {
      return Array.from({ length: n + 1 }, (a, u) => uR(e, u / n));
    }),
    (r.copy = function () {
      return tT(t).domain(e);
    }),
    on.apply(r, arguments)
  );
}
function uc() {
  var e = 0,
    t = 0.5,
    r = 1,
    n = 1,
    a,
    u,
    l,
    c,
    f,
    p = It,
    v,
    h = !1,
    m;
  function x(w) {
    return isNaN((w = +w))
      ? m
      : ((w = 0.5 + ((w = +v(w)) - u) * (n * w < n * u ? c : f)),
        p(h ? Math.max(0, Math.min(1, w)) : w));
  }
  ((x.domain = function (w) {
    return arguments.length
      ? (([e, t, r] = w),
        (a = v((e = +e))),
        (u = v((t = +t))),
        (l = v((r = +r))),
        (c = a === u ? 0 : 0.5 / (u - a)),
        (f = u === l ? 0 : 0.5 / (l - u)),
        (n = u < a ? -1 : 1),
        x)
      : [e, t, r];
  }),
    (x.clamp = function (w) {
      return arguments.length ? ((h = !!w), x) : h;
    }),
    (x.interpolator = function (w) {
      return arguments.length ? ((p = w), x) : p;
    }));
  function _(w) {
    return function (b) {
      var A, E, T;
      return arguments.length
        ? (([A, E, T] = b), (p = IR(w, [A, E, T])), x)
        : [p(0), p(0.5), p(1)];
    };
  }
  return (
    (x.range = _(Aa)),
    (x.rangeRound = _(ug)),
    (x.unknown = function (w) {
      return arguments.length ? ((m = w), x) : m;
    }),
    function (w) {
      return (
        (v = w),
        (a = w(e)),
        (u = w(t)),
        (l = w(r)),
        (c = a === u ? 0 : 0.5 / (u - a)),
        (f = u === l ? 0 : 0.5 / (l - u)),
        (n = u < a ? -1 : 1),
        x
      );
    }
  );
}
function rT() {
  var e = Rn(uc()(It));
  return (
    (e.copy = function () {
      return Dn(e, rT());
    }),
    on.apply(e, arguments)
  );
}
function nT() {
  var e = fg(uc()).domain([0.1, 1, 10]);
  return (
    (e.copy = function () {
      return Dn(e, nT()).base(e.base());
    }),
    on.apply(e, arguments)
  );
}
function iT() {
  var e = dg(uc());
  return (
    (e.copy = function () {
      return Dn(e, iT()).constant(e.constant());
    }),
    on.apply(e, arguments)
  );
}
function Og() {
  var e = pg(uc());
  return (
    (e.copy = function () {
      return Dn(e, Og()).exponent(e.exponent());
    }),
    on.apply(e, arguments)
  );
}
function _L() {
  return Og.apply(null, arguments).exponent(0.5);
}
const pO = Object.freeze(
  Object.defineProperty(
    {
      __proto__: null,
      scaleBand: Fo,
      scaleDiverging: rT,
      scaleDivergingLog: nT,
      scaleDivergingPow: Og,
      scaleDivergingSqrt: _L,
      scaleDivergingSymlog: iT,
      scaleIdentity: RE,
      scaleImplicit: Fy,
      scaleLinear: ps,
      scaleLog: LE,
      scaleOrdinal: ig,
      scalePoint: Co,
      scalePow: hg,
      scaleQuantile: FE,
      scaleQuantize: zE,
      scaleRadial: qE,
      scaleSequential: ZE,
      scaleSequentialLog: JE,
      scaleSequentialPow: Sg,
      scaleSequentialQuantile: tT,
      scaleSequentialSqrt: wL,
      scaleSequentialSymlog: eT,
      scaleSqrt: rD,
      scaleSymlog: BE,
      scaleThreshold: UE,
      scaleTime: bL,
      scaleUtc: xL,
      tickFormat: $E,
    },
    Symbol.toStringTag,
    { value: "Module" },
  ),
);
var Cv, hO;
function aT() {
  if (hO) return Cv;
  hO = 1;
  var e = wa();
  function t(r, n, a) {
    for (var u = -1, l = r.length; ++u < l; ) {
      var c = r[u],
        f = n(c);
      if (f != null && (p === void 0 ? f === f && !e(f) : a(f, p)))
        var p = f,
          v = c;
    }
    return v;
  }
  return ((Cv = t), Cv);
}
var Mv, vO;
function SL() {
  if (vO) return Mv;
  vO = 1;
  function e(t, r) {
    return t > r;
  }
  return ((Mv = e), Mv);
}
var Iv, yO;
function OL() {
  if (yO) return Iv;
  yO = 1;
  var e = aT(),
    t = SL(),
    r = Oa();
  function n(a) {
    return a && a.length ? e(a, r, t) : void 0;
  }
  return ((Iv = n), Iv);
}
var PL = OL();
const jn = qe(PL);
var Nv, mO;
function AL() {
  if (mO) return Nv;
  mO = 1;
  function e(t, r) {
    return t < r;
  }
  return ((Nv = e), Nv);
}
var $v, gO;
function EL() {
  if (gO) return $v;
  gO = 1;
  var e = aT(),
    t = AL(),
    r = Oa();
  function n(a) {
    return a && a.length ? e(a, r, t) : void 0;
  }
  return (($v = n), $v);
}
var TL = EL();
const lc = qe(TL);
var Rv, bO;
function jL() {
  if (bO) return Rv;
  bO = 1;
  var e = qm(),
    t = $n(),
    r = vE(),
    n = zt();
  function a(u, l) {
    var c = n(u) ? e : r;
    return c(u, t(l, 3));
  }
  return ((Rv = a), Rv);
}
var Dv, xO;
function kL() {
  if (xO) return Dv;
  xO = 1;
  var e = pE(),
    t = jL();
  function r(n, a) {
    return e(t(n, a), 1);
  }
  return ((Dv = r), Dv);
}
var CL = kL();
const ML = qe(CL);
var Lv, wO;
function IL() {
  if (wO) return Lv;
  wO = 1;
  var e = Jm();
  function t(r, n) {
    return e(r, n);
  }
  return ((Lv = t), Lv);
}
var NL = IL();
const Vo = qe(NL);
var Ea = 1e9,
  $L = {
    precision: 20,
    rounding: 4,
    toExpNeg: -7,
    toExpPos: 21,
    LN10: "2.302585092994045684017991454684364207601101488628772976033327900967572609677352480235997205089598298341967784042286",
  },
  Ag,
  Xe = !0,
  sr = "[DecimalError] ",
  ui = sr + "Invalid argument: ",
  Pg = sr + "Exponent out of range: ",
  Ta = Math.floor,
  ti = Math.pow,
  RL = /^(\d+(\.\d*)?|\.\d+)(e[+-]?\d+)?$/i,
  Xt,
  gt = 1e7,
  Ge = 7,
  oT = 9007199254740991,
  ms = Ta(oT / Ge),
  de = {};
de.absoluteValue = de.abs = function () {
  var e = new this.constructor(this);
  return (e.s && (e.s = 1), e);
};
de.comparedTo = de.cmp = function (e) {
  var t,
    r,
    n,
    a,
    u = this;
  if (((e = new u.constructor(e)), u.s !== e.s)) return u.s || -e.s;
  if (u.e !== e.e) return (u.e > e.e) ^ (u.s < 0) ? 1 : -1;
  for (n = u.d.length, a = e.d.length, t = 0, r = n < a ? n : a; t < r; ++t)
    if (u.d[t] !== e.d[t]) return (u.d[t] > e.d[t]) ^ (u.s < 0) ? 1 : -1;
  return n === a ? 0 : (n > a) ^ (u.s < 0) ? 1 : -1;
};
de.decimalPlaces = de.dp = function () {
  var e = this,
    t = e.d.length - 1,
    r = (t - e.e) * Ge;
  if (((t = e.d[t]), t)) for (; t % 10 == 0; t /= 10) r--;
  return r < 0 ? 0 : r;
};
de.dividedBy = de.div = function (e) {
  return Zr(this, new this.constructor(e));
};
de.dividedToIntegerBy = de.idiv = function (e) {
  var t = this,
    r = t.constructor;
  return ze(Zr(t, new r(e), 0, 1), r.precision);
};
de.equals = de.eq = function (e) {
  return !this.cmp(e);
};
de.exponent = function () {
  return ut(this);
};
de.greaterThan = de.gt = function (e) {
  return this.cmp(e) > 0;
};
de.greaterThanOrEqualTo = de.gte = function (e) {
  return this.cmp(e) >= 0;
};
de.isInteger = de.isint = function () {
  return this.e > this.d.length - 2;
};
de.isNegative = de.isneg = function () {
  return this.s < 0;
};
de.isPositive = de.ispos = function () {
  return this.s > 0;
};
de.isZero = function () {
  return this.s === 0;
};
de.lessThan = de.lt = function (e) {
  return this.cmp(e) < 0;
};
de.lessThanOrEqualTo = de.lte = function (e) {
  return this.cmp(e) < 1;
};
de.logarithm = de.log = function (e) {
  var t,
    r = this,
    n = r.constructor,
    a = n.precision,
    u = a + 5;
  if (e === void 0) e = new n(10);
  else if (((e = new n(e)), e.s < 1 || e.eq(Xt))) throw Error(sr + "NaN");
  if (r.s < 1) throw Error(sr + (r.s ? "NaN" : "-Infinity"));
  return r.eq(Xt)
    ? new n(0)
    : ((Xe = !1), (t = Zr(Go(r, u), Go(e, u), u)), (Xe = !0), ze(t, a));
};
de.minus = de.sub = function (e) {
  var t = this;
  return (
    (e = new t.constructor(e)),
    t.s == e.s ? sT(t, e) : uT(t, ((e.s = -e.s), e))
  );
};
de.modulo = de.mod = function (e) {
  var t,
    r = this,
    n = r.constructor,
    a = n.precision;
  if (((e = new n(e)), !e.s)) throw Error(sr + "NaN");
  return r.s
    ? ((Xe = !1), (t = Zr(r, e, 0, 1).times(e)), (Xe = !0), r.minus(t))
    : ze(new n(r), a);
};
de.naturalExponential = de.exp = function () {
  return lT(this);
};
de.naturalLogarithm = de.ln = function () {
  return Go(this);
};
de.negated = de.neg = function () {
  var e = new this.constructor(this);
  return ((e.s = -e.s || 0), e);
};
de.plus = de.add = function (e) {
  var t = this;
  return (
    (e = new t.constructor(e)),
    t.s == e.s ? uT(t, e) : sT(t, ((e.s = -e.s), e))
  );
};
de.precision = de.sd = function (e) {
  var t,
    r,
    n,
    a = this;
  if (e !== void 0 && e !== !!e && e !== 1 && e !== 0) throw Error(ui + e);
  if (
    ((t = ut(a) + 1), (n = a.d.length - 1), (r = n * Ge + 1), (n = a.d[n]), n)
  ) {
    for (; n % 10 == 0; n /= 10) r--;
    for (n = a.d[0]; n >= 10; n /= 10) r++;
  }
  return e && t > r ? t : r;
};
de.squareRoot = de.sqrt = function () {
  var e,
    t,
    r,
    n,
    a,
    u,
    l,
    c = this,
    f = c.constructor;
  if (c.s < 1) {
    if (!c.s) return new f(0);
    throw Error(sr + "NaN");
  }
  for (
    e = ut(c),
      Xe = !1,
      a = Math.sqrt(+c),
      a == 0 || a == 1 / 0
        ? ((t = Nr(c.d)),
          (t.length + e) % 2 == 0 && (t += "0"),
          (a = Math.sqrt(t)),
          (e = Ta((e + 1) / 2) - (e < 0 || e % 2)),
          a == 1 / 0
            ? (t = "5e" + e)
            : ((t = a.toExponential()),
              (t = t.slice(0, t.indexOf("e") + 1) + e)),
          (n = new f(t)))
        : (n = new f(a.toString())),
      r = f.precision,
      a = l = r + 3;
    ;
  )
    if (
      ((u = n),
      (n = u.plus(Zr(c, u, l + 2)).times(0.5)),
      Nr(u.d).slice(0, l) === (t = Nr(n.d)).slice(0, l))
    ) {
      if (((t = t.slice(l - 3, l + 1)), a == l && t == "4999")) {
        if ((ze(u, r + 1, 0), u.times(u).eq(c))) {
          n = u;
          break;
        }
      } else if (t != "9999") break;
      l += 4;
    }
  return ((Xe = !0), ze(n, r));
};
de.times = de.mul = function (e) {
  var t,
    r,
    n,
    a,
    u,
    l,
    c,
    f,
    p,
    v = this,
    h = v.constructor,
    m = v.d,
    x = (e = new h(e)).d;
  if (!v.s || !e.s) return new h(0);
  for (
    e.s *= v.s,
      r = v.e + e.e,
      f = m.length,
      p = x.length,
      f < p && ((u = m), (m = x), (x = u), (l = f), (f = p), (p = l)),
      u = [],
      l = f + p,
      n = l;
    n--;
  )
    u.push(0);
  for (n = p; --n >= 0; ) {
    for (t = 0, a = f + n; a > n; )
      ((c = u[a] + x[n] * m[a - n - 1] + t),
        (u[a--] = (c % gt) | 0),
        (t = (c / gt) | 0));
    u[a] = ((u[a] + t) % gt) | 0;
  }
  for (; !u[--l]; ) u.pop();
  return (
    t ? ++r : u.shift(),
    (e.d = u),
    (e.e = r),
    Xe ? ze(e, h.precision) : e
  );
};
de.toDecimalPlaces = de.todp = function (e, t) {
  var r = this,
    n = r.constructor;
  return (
    (r = new n(r)),
    e === void 0
      ? r
      : (Lr(e, 0, Ea),
        t === void 0 ? (t = n.rounding) : Lr(t, 0, 8),
        ze(r, e + ut(r) + 1, t))
  );
};
de.toExponential = function (e, t) {
  var r,
    n = this,
    a = n.constructor;
  return (
    e === void 0
      ? (r = ci(n, !0))
      : (Lr(e, 0, Ea),
        t === void 0 ? (t = a.rounding) : Lr(t, 0, 8),
        (n = ze(new a(n), e + 1, t)),
        (r = ci(n, !0, e + 1))),
    r
  );
};
de.toFixed = function (e, t) {
  var r,
    n,
    a = this,
    u = a.constructor;
  return e === void 0
    ? ci(a)
    : (Lr(e, 0, Ea),
      t === void 0 ? (t = u.rounding) : Lr(t, 0, 8),
      (n = ze(new u(a), e + ut(a) + 1, t)),
      (r = ci(n.abs(), !1, e + ut(n) + 1)),
      a.isneg() && !a.isZero() ? "-" + r : r);
};
de.toInteger = de.toint = function () {
  var e = this,
    t = e.constructor;
  return ze(new t(e), ut(e) + 1, t.rounding);
};
de.toNumber = function () {
  return +this;
};
de.toPower = de.pow = function (e) {
  var t,
    r,
    n,
    a,
    u,
    l,
    c = this,
    f = c.constructor,
    p = 12,
    v = +(e = new f(e));
  if (!e.s) return new f(Xt);
  if (((c = new f(c)), !c.s)) {
    if (e.s < 1) throw Error(sr + "Infinity");
    return c;
  }
  if (c.eq(Xt)) return c;
  if (((n = f.precision), e.eq(Xt))) return ze(c, n);
  if (((t = e.e), (r = e.d.length - 1), (l = t >= r), (u = c.s), l)) {
    if ((r = v < 0 ? -v : v) <= oT) {
      for (
        a = new f(Xt), t = Math.ceil(n / Ge + 4), Xe = !1;
        r % 2 && ((a = a.times(c)), SO(a.d, t)), (r = Ta(r / 2)), r !== 0;
      )
        ((c = c.times(c)), SO(c.d, t));
      return ((Xe = !0), e.s < 0 ? new f(Xt).div(a) : ze(a, n));
    }
  } else if (u < 0) throw Error(sr + "NaN");
  return (
    (u = u < 0 && e.d[Math.max(t, r)] & 1 ? -1 : 1),
    (c.s = 1),
    (Xe = !1),
    (a = e.times(Go(c, n + p))),
    (Xe = !0),
    (a = lT(a)),
    (a.s = u),
    a
  );
};
de.toPrecision = function (e, t) {
  var r,
    n,
    a = this,
    u = a.constructor;
  return (
    e === void 0
      ? ((r = ut(a)), (n = ci(a, r <= u.toExpNeg || r >= u.toExpPos)))
      : (Lr(e, 1, Ea),
        t === void 0 ? (t = u.rounding) : Lr(t, 0, 8),
        (a = ze(new u(a), e, t)),
        (r = ut(a)),
        (n = ci(a, e <= r || r <= u.toExpNeg, e))),
    n
  );
};
de.toSignificantDigits = de.tosd = function (e, t) {
  var r = this,
    n = r.constructor;
  return (
    e === void 0
      ? ((e = n.precision), (t = n.rounding))
      : (Lr(e, 1, Ea), t === void 0 ? (t = n.rounding) : Lr(t, 0, 8)),
    ze(new n(r), e, t)
  );
};
de.toString =
  de.valueOf =
  de.val =
  de.toJSON =
  de[Symbol.for("nodejs.util.inspect.custom")] =
    function () {
      var e = this,
        t = ut(e),
        r = e.constructor;
      return ci(e, t <= r.toExpNeg || t >= r.toExpPos);
    };
function uT(e, t) {
  var r,
    n,
    a,
    u,
    l,
    c,
    f,
    p,
    v = e.constructor,
    h = v.precision;
  if (!e.s || !t.s) return (t.s || (t = new v(e)), Xe ? ze(t, h) : t);
  if (
    ((f = e.d),
    (p = t.d),
    (l = e.e),
    (a = t.e),
    (f = f.slice()),
    (u = l - a),
    u)
  ) {
    for (
      u < 0
        ? ((n = f), (u = -u), (c = p.length))
        : ((n = p), (a = l), (c = f.length)),
        l = Math.ceil(h / Ge),
        c = l > c ? l + 1 : c + 1,
        u > c && ((u = c), (n.length = 1)),
        n.reverse();
      u--;
    )
      n.push(0);
    n.reverse();
  }
  for (
    c = f.length,
      u = p.length,
      c - u < 0 && ((u = c), (n = p), (p = f), (f = n)),
      r = 0;
    u;
  )
    ((r = ((f[--u] = f[u] + p[u] + r) / gt) | 0), (f[u] %= gt));
  for (r && (f.unshift(r), ++a), c = f.length; f[--c] == 0; ) f.pop();
  return ((t.d = f), (t.e = a), Xe ? ze(t, h) : t);
}
function Lr(e, t, r) {
  if (e !== ~~e || e < t || e > r) throw Error(ui + e);
}
function Nr(e) {
  var t,
    r,
    n,
    a = e.length - 1,
    u = "",
    l = e[0];
  if (a > 0) {
    for (u += l, t = 1; t < a; t++)
      ((n = e[t] + ""), (r = Ge - n.length), r && (u += En(r)), (u += n));
    ((l = e[t]), (n = l + ""), (r = Ge - n.length), r && (u += En(r)));
  } else if (l === 0) return "0";
  for (; l % 10 === 0; ) l /= 10;
  return u + l;
}
var Zr = (function () {
  function e(n, a) {
    var u,
      l = 0,
      c = n.length;
    for (n = n.slice(); c--; )
      ((u = n[c] * a + l), (n[c] = (u % gt) | 0), (l = (u / gt) | 0));
    return (l && n.unshift(l), n);
  }
  function t(n, a, u, l) {
    var c, f;
    if (u != l) f = u > l ? 1 : -1;
    else
      for (c = f = 0; c < u; c++)
        if (n[c] != a[c]) {
          f = n[c] > a[c] ? 1 : -1;
          break;
        }
    return f;
  }
  function r(n, a, u) {
    for (var l = 0; u--; )
      ((n[u] -= l), (l = n[u] < a[u] ? 1 : 0), (n[u] = l * gt + n[u] - a[u]));
    for (; !n[0] && n.length > 1; ) n.shift();
  }
  return function (n, a, u, l) {
    var c,
      f,
      p,
      v,
      h,
      m,
      x,
      _,
      w,
      b,
      A,
      E,
      T,
      j,
      S,
      O,
      k,
      M,
      $ = n.constructor,
      V = n.s == a.s ? 1 : -1,
      B = n.d,
      L = a.d;
    if (!n.s) return new $(n);
    if (!a.s) throw Error(sr + "Division by zero");
    for (
      f = n.e - a.e,
        k = L.length,
        S = B.length,
        x = new $(V),
        _ = x.d = [],
        p = 0;
      L[p] == (B[p] || 0);
    )
      ++p;
    if (
      (L[p] > (B[p] || 0) && --f,
      u == null
        ? (E = u = $.precision)
        : l
          ? (E = u + (ut(n) - ut(a)) + 1)
          : (E = u),
      E < 0)
    )
      return new $(0);
    if (((E = (E / Ge + 2) | 0), (p = 0), k == 1))
      for (v = 0, L = L[0], E++; (p < S || v) && E--; p++)
        ((T = v * gt + (B[p] || 0)), (_[p] = (T / L) | 0), (v = (T % L) | 0));
    else {
      for (
        v = (gt / (L[0] + 1)) | 0,
          v > 1 &&
            ((L = e(L, v)), (B = e(B, v)), (k = L.length), (S = B.length)),
          j = k,
          w = B.slice(0, k),
          b = w.length;
        b < k;
      )
        w[b++] = 0;
      ((M = L.slice()), M.unshift(0), (O = L[0]), L[1] >= gt / 2 && ++O);
      do
        ((v = 0),
          (c = t(L, w, k, b)),
          c < 0
            ? ((A = w[0]),
              k != b && (A = A * gt + (w[1] || 0)),
              (v = (A / O) | 0),
              v > 1
                ? (v >= gt && (v = gt - 1),
                  (h = e(L, v)),
                  (m = h.length),
                  (b = w.length),
                  (c = t(h, w, m, b)),
                  c == 1 && (v--, r(h, k < m ? M : L, m)))
                : (v == 0 && (c = v = 1), (h = L.slice())),
              (m = h.length),
              m < b && h.unshift(0),
              r(w, h, b),
              c == -1 &&
                ((b = w.length),
                (c = t(L, w, k, b)),
                c < 1 && (v++, r(w, k < b ? M : L, b))),
              (b = w.length))
            : c === 0 && (v++, (w = [0])),
          (_[p++] = v),
          c && w[0] ? (w[b++] = B[j] || 0) : ((w = [B[j]]), (b = 1)));
      while ((j++ < S || w[0] !== void 0) && E--);
    }
    return (_[0] || _.shift(), (x.e = f), ze(x, l ? u + ut(x) + 1 : u));
  };
})();
function lT(e, t) {
  var r,
    n,
    a,
    u,
    l,
    c,
    f = 0,
    p = 0,
    v = e.constructor,
    h = v.precision;
  if (ut(e) > 16) throw Error(Pg + ut(e));
  if (!e.s) return new v(Xt);
  for (Xe = !1, c = h, l = new v(0.03125); e.abs().gte(0.1); )
    ((e = e.times(l)), (p += 5));
  for (
    n = ((Math.log(ti(2, p)) / Math.LN10) * 2 + 5) | 0,
      c += n,
      r = a = u = new v(Xt),
      v.precision = c;
    ;
  ) {
    if (
      ((a = ze(a.times(e), c)),
      (r = r.times(++f)),
      (l = u.plus(Zr(a, r, c))),
      Nr(l.d).slice(0, c) === Nr(u.d).slice(0, c))
    ) {
      for (; p--; ) u = ze(u.times(u), c);
      return ((v.precision = h), t == null ? ((Xe = !0), ze(u, h)) : u);
    }
    u = l;
  }
}
function ut(e) {
  for (var t = e.e * Ge, r = e.d[0]; r >= 10; r /= 10) t++;
  return t;
}
function Bv(e, t, r) {
  if (t > e.LN10.sd())
    throw (
      (Xe = !0),
      r && (e.precision = r),
      Error(sr + "LN10 precision limit exceeded")
    );
  return ze(new e(e.LN10), t);
}
function En(e) {
  for (var t = ""; e--; ) t += "0";
  return t;
}
function Go(e, t) {
  var r,
    n,
    a,
    u,
    l,
    c,
    f,
    p,
    v,
    h = 1,
    m = 10,
    x = e,
    _ = x.d,
    w = x.constructor,
    b = w.precision;
  if (x.s < 1) throw Error(sr + (x.s ? "NaN" : "-Infinity"));
  if (x.eq(Xt)) return new w(0);
  if ((t == null ? ((Xe = !1), (p = b)) : (p = t), x.eq(10)))
    return (t == null && (Xe = !0), Bv(w, p));
  if (
    ((p += m),
    (w.precision = p),
    (r = Nr(_)),
    (n = r.charAt(0)),
    (u = ut(x)),
    Math.abs(u) < 15e14)
  ) {
    for (; (n < 7 && n != 1) || (n == 1 && r.charAt(1) > 3); )
      ((x = x.times(e)), (r = Nr(x.d)), (n = r.charAt(0)), h++);
    ((u = ut(x)),
      n > 1 ? ((x = new w("0." + r)), u++) : (x = new w(n + "." + r.slice(1))));
  } else
    return (
      (f = Bv(w, p + 2, b).times(u + "")),
      (x = Go(new w(n + "." + r.slice(1)), p - m).plus(f)),
      (w.precision = b),
      t == null ? ((Xe = !0), ze(x, b)) : x
    );
  for (
    c = l = x = Zr(x.minus(Xt), x.plus(Xt), p), v = ze(x.times(x), p), a = 3;
    ;
  ) {
    if (
      ((l = ze(l.times(v), p)),
      (f = c.plus(Zr(l, new w(a), p))),
      Nr(f.d).slice(0, p) === Nr(c.d).slice(0, p))
    )
      return (
        (c = c.times(2)),
        u !== 0 && (c = c.plus(Bv(w, p + 2, b).times(u + ""))),
        (c = Zr(c, new w(h), p)),
        (w.precision = b),
        t == null ? ((Xe = !0), ze(c, b)) : c
      );
    ((c = f), (a += 2));
  }
}
function _O(e, t) {
  var r, n, a;
  for (
    (r = t.indexOf(".")) > -1 && (t = t.replace(".", "")),
      (n = t.search(/e/i)) > 0
        ? (r < 0 && (r = n), (r += +t.slice(n + 1)), (t = t.substring(0, n)))
        : r < 0 && (r = t.length),
      n = 0;
    t.charCodeAt(n) === 48;
  )
    ++n;
  for (a = t.length; t.charCodeAt(a - 1) === 48; ) --a;
  if (((t = t.slice(n, a)), t)) {
    if (
      ((a -= n),
      (r = r - n - 1),
      (e.e = Ta(r / Ge)),
      (e.d = []),
      (n = (r + 1) % Ge),
      r < 0 && (n += Ge),
      n < a)
    ) {
      for (n && e.d.push(+t.slice(0, n)), a -= Ge; n < a; )
        e.d.push(+t.slice(n, (n += Ge)));
      ((t = t.slice(n)), (n = Ge - t.length));
    } else n -= a;
    for (; n--; ) t += "0";
    if ((e.d.push(+t), Xe && (e.e > ms || e.e < -ms))) throw Error(Pg + r);
  } else ((e.s = 0), (e.e = 0), (e.d = [0]));
  return e;
}
function ze(e, t, r) {
  var n,
    a,
    u,
    l,
    c,
    f,
    p,
    v,
    h = e.d;
  for (l = 1, u = h[0]; u >= 10; u /= 10) l++;
  if (((n = t - l), n < 0)) ((n += Ge), (a = t), (p = h[(v = 0)]));
  else {
    if (((v = Math.ceil((n + 1) / Ge)), (u = h.length), v >= u)) return e;
    for (p = u = h[v], l = 1; u >= 10; u /= 10) l++;
    ((n %= Ge), (a = n - Ge + l));
  }
  if (
    (r !== void 0 &&
      ((u = ti(10, l - a - 1)),
      (c = ((p / u) % 10) | 0),
      (f = t < 0 || h[v + 1] !== void 0 || p % u),
      (f =
        r < 4
          ? (c || f) && (r == 0 || r == (e.s < 0 ? 3 : 2))
          : c > 5 ||
            (c == 5 &&
              (r == 4 ||
                f ||
                (r == 6 &&
                  ((n > 0 ? (a > 0 ? p / ti(10, l - a) : 0) : h[v - 1]) % 10) &
                    1) ||
                r == (e.s < 0 ? 8 : 7))))),
    t < 1 || !h[0])
  )
    return (
      f
        ? ((u = ut(e)),
          (h.length = 1),
          (t = t - u - 1),
          (h[0] = ti(10, (Ge - (t % Ge)) % Ge)),
          (e.e = Ta(-t / Ge) || 0))
        : ((h.length = 1), (h[0] = e.e = e.s = 0)),
      e
    );
  if (
    (n == 0
      ? ((h.length = v), (u = 1), v--)
      : ((h.length = v + 1),
        (u = ti(10, Ge - n)),
        (h[v] = a > 0 ? (((p / ti(10, l - a)) % ti(10, a)) | 0) * u : 0)),
    f)
  )
    for (;;)
      if (v == 0) {
        (h[0] += u) == gt && ((h[0] = 1), ++e.e);
        break;
      } else {
        if (((h[v] += u), h[v] != gt)) break;
        ((h[v--] = 0), (u = 1));
      }
  for (n = h.length; h[--n] === 0; ) h.pop();
  if (Xe && (e.e > ms || e.e < -ms)) throw Error(Pg + ut(e));
  return e;
}
function sT(e, t) {
  var r,
    n,
    a,
    u,
    l,
    c,
    f,
    p,
    v,
    h,
    m = e.constructor,
    x = m.precision;
  if (!e.s || !t.s)
    return (t.s ? (t.s = -t.s) : (t = new m(e)), Xe ? ze(t, x) : t);
  if (
    ((f = e.d),
    (h = t.d),
    (n = t.e),
    (p = e.e),
    (f = f.slice()),
    (l = p - n),
    l)
  ) {
    for (
      v = l < 0,
        v
          ? ((r = f), (l = -l), (c = h.length))
          : ((r = h), (n = p), (c = f.length)),
        a = Math.max(Math.ceil(x / Ge), c) + 2,
        l > a && ((l = a), (r.length = 1)),
        r.reverse(),
        a = l;
      a--;
    )
      r.push(0);
    r.reverse();
  } else {
    for (a = f.length, c = h.length, v = a < c, v && (c = a), a = 0; a < c; a++)
      if (f[a] != h[a]) {
        v = f[a] < h[a];
        break;
      }
    l = 0;
  }
  for (
    v && ((r = f), (f = h), (h = r), (t.s = -t.s)),
      c = f.length,
      a = h.length - c;
    a > 0;
    --a
  )
    f[c++] = 0;
  for (a = h.length; a > l; ) {
    if (f[--a] < h[a]) {
      for (u = a; u && f[--u] === 0; ) f[u] = gt - 1;
      (--f[u], (f[a] += gt));
    }
    f[a] -= h[a];
  }
  for (; f[--c] === 0; ) f.pop();
  for (; f[0] === 0; f.shift()) --n;
  return f[0] ? ((t.d = f), (t.e = n), Xe ? ze(t, x) : t) : new m(0);
}
function ci(e, t, r) {
  var n,
    a = ut(e),
    u = Nr(e.d),
    l = u.length;
  return (
    t
      ? (r && (n = r - l) > 0
          ? (u = u.charAt(0) + "." + u.slice(1) + En(n))
          : l > 1 && (u = u.charAt(0) + "." + u.slice(1)),
        (u = u + (a < 0 ? "e" : "e+") + a))
      : a < 0
        ? ((u = "0." + En(-a - 1) + u), r && (n = r - l) > 0 && (u += En(n)))
        : a >= l
          ? ((u += En(a + 1 - l)),
            r && (n = r - a - 1) > 0 && (u = u + "." + En(n)))
          : ((n = a + 1) < l && (u = u.slice(0, n) + "." + u.slice(n)),
            r && (n = r - l) > 0 && (a + 1 === l && (u += "."), (u += En(n)))),
    e.s < 0 ? "-" + u : u
  );
}
function SO(e, t) {
  if (e.length > t) return ((e.length = t), !0);
}
function cT(e) {
  var t, r, n;
  function a(u) {
    var l = this;
    if (!(l instanceof a)) return new a(u);
    if (((l.constructor = a), u instanceof a)) {
      ((l.s = u.s), (l.e = u.e), (l.d = (u = u.d) ? u.slice() : u));
      return;
    }
    if (typeof u == "number") {
      if (u * 0 !== 0) throw Error(ui + u);
      if (u > 0) l.s = 1;
      else if (u < 0) ((u = -u), (l.s = -1));
      else {
        ((l.s = 0), (l.e = 0), (l.d = [0]));
        return;
      }
      if (u === ~~u && u < 1e7) {
        ((l.e = 0), (l.d = [u]));
        return;
      }
      return _O(l, u.toString());
    } else if (typeof u != "string") throw Error(ui + u);
    if (
      (u.charCodeAt(0) === 45 ? ((u = u.slice(1)), (l.s = -1)) : (l.s = 1),
      RL.test(u))
    )
      _O(l, u);
    else throw Error(ui + u);
  }
  if (
    ((a.prototype = de),
    (a.ROUND_UP = 0),
    (a.ROUND_DOWN = 1),
    (a.ROUND_CEIL = 2),
    (a.ROUND_FLOOR = 3),
    (a.ROUND_HALF_UP = 4),
    (a.ROUND_HALF_DOWN = 5),
    (a.ROUND_HALF_EVEN = 6),
    (a.ROUND_HALF_CEIL = 7),
    (a.ROUND_HALF_FLOOR = 8),
    (a.clone = cT),
    (a.config = a.set = DL),
    e === void 0 && (e = {}),
    e)
  )
    for (
      n = ["precision", "rounding", "toExpNeg", "toExpPos", "LN10"], t = 0;
      t < n.length;
    )
      e.hasOwnProperty((r = n[t++])) || (e[r] = this[r]);
  return (a.config(e), a);
}
function DL(e) {
  if (!e || typeof e != "object") throw Error(sr + "Object expected");
  var t,
    r,
    n,
    a = [
      "precision",
      1,
      Ea,
      "rounding",
      0,
      8,
      "toExpNeg",
      -1 / 0,
      0,
      "toExpPos",
      0,
      1 / 0,
    ];
  for (t = 0; t < a.length; t += 3)
    if ((n = e[(r = a[t])]) !== void 0)
      if (Ta(n) === n && n >= a[t + 1] && n <= a[t + 2]) this[r] = n;
      else throw Error(ui + r + ": " + n);
  if ((n = e[(r = "LN10")]) !== void 0)
    if (n == Math.LN10) this[r] = new this(n);
    else throw Error(ui + r + ": " + n);
  return this;
}
var Ag = cT($L);
Xt = new Ag(1);
const Be = Ag;
function LL(e) {
  return zL(e) || FL(e) || qL(e) || BL();
}
function BL() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function qL(e, t) {
  if (e) {
    if (typeof e == "string") return Hy(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (r === "Object" && e.constructor && (r = e.constructor.name),
      r === "Map" || r === "Set")
    )
      return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))
      return Hy(e, t);
  }
}
function FL(e) {
  if (typeof Symbol < "u" && Symbol.iterator in Object(e)) return Array.from(e);
}
function zL(e) {
  if (Array.isArray(e)) return Hy(e);
}
function Hy(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
var UL = function (t) {
    return t;
  },
  fT = {},
  dT = function (t) {
    return t === fT;
  },
  OO = function (t) {
    return function r() {
      return arguments.length === 0 ||
        (arguments.length === 1 &&
          dT(arguments.length <= 0 ? void 0 : arguments[0]))
        ? r
        : t.apply(void 0, arguments);
    };
  },
  WL = function e(t, r) {
    return t === 1
      ? r
      : OO(function () {
          for (var n = arguments.length, a = new Array(n), u = 0; u < n; u++)
            a[u] = arguments[u];
          var l = a.filter(function (c) {
            return c !== fT;
          }).length;
          return l >= t
            ? r.apply(void 0, a)
            : e(
                t - l,
                OO(function () {
                  for (
                    var c = arguments.length, f = new Array(c), p = 0;
                    p < c;
                    p++
                  )
                    f[p] = arguments[p];
                  var v = a.map(function (h) {
                    return dT(h) ? f.shift() : h;
                  });
                  return r.apply(void 0, LL(v).concat(f));
                }),
              );
        });
  },
  sc = function (t) {
    return WL(t.length, t);
  },
  Vy = function (t, r) {
    for (var n = [], a = t; a < r; ++a) n[a - t] = a;
    return n;
  },
  HL = sc(function (e, t) {
    return Array.isArray(t)
      ? t.map(e)
      : Object.keys(t)
          .map(function (r) {
            return t[r];
          })
          .map(e);
  }),
  VL = function () {
    for (var t = arguments.length, r = new Array(t), n = 0; n < t; n++)
      r[n] = arguments[n];
    if (!r.length) return UL;
    var a = r.reverse(),
      u = a[0],
      l = a.slice(1);
    return function () {
      return l.reduce(
        function (c, f) {
          return f(c);
        },
        u.apply(void 0, arguments),
      );
    };
  },
  Gy = function (t) {
    return Array.isArray(t) ? t.reverse() : t.split("").reverse.join("");
  },
  pT = function (t) {
    var r = null,
      n = null;
    return function () {
      for (var a = arguments.length, u = new Array(a), l = 0; l < a; l++)
        u[l] = arguments[l];
      return (
        (r &&
          u.every(function (c, f) {
            return c === r[f];
          })) ||
          ((r = u), (n = t.apply(void 0, u))),
        n
      );
    };
  };
function GL(e) {
  var t;
  return (
    e === 0
      ? (t = 1)
      : (t = Math.floor(new Be(e).abs().log(10).toNumber()) + 1),
    t
  );
}
function KL(e, t, r) {
  for (var n = new Be(e), a = 0, u = []; n.lt(t) && a < 1e5; )
    (u.push(n.toNumber()), (n = n.add(r)), a++);
  return u;
}
var XL = sc(function (e, t, r) {
    var n = +e,
      a = +t;
    return n + r * (a - n);
  }),
  YL = sc(function (e, t, r) {
    var n = t - +e;
    return ((n = n || 1 / 0), (r - e) / n);
  }),
  QL = sc(function (e, t, r) {
    var n = t - +e;
    return ((n = n || 1 / 0), Math.max(0, Math.min(1, (r - e) / n)));
  });
const cc = {
  rangeStep: KL,
  getDigitCount: GL,
  interpolateNumber: XL,
  uninterpolateNumber: YL,
  uninterpolateTruncation: QL,
};
function Ky(e) {
  return e3(e) || JL(e) || hT(e) || ZL();
}
function ZL() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function JL(e) {
  if (typeof Symbol < "u" && Symbol.iterator in Object(e)) return Array.from(e);
}
function e3(e) {
  if (Array.isArray(e)) return Xy(e);
}
function Ko(e, t) {
  return n3(e) || r3(e, t) || hT(e, t) || t3();
}
function t3() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function hT(e, t) {
  if (e) {
    if (typeof e == "string") return Xy(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (r === "Object" && e.constructor && (r = e.constructor.name),
      r === "Map" || r === "Set")
    )
      return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))
      return Xy(e, t);
  }
}
function Xy(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function r3(e, t) {
  if (!(typeof Symbol > "u" || !(Symbol.iterator in Object(e)))) {
    var r = [],
      n = !0,
      a = !1,
      u = void 0;
    try {
      for (
        var l = e[Symbol.iterator](), c;
        !(n = (c = l.next()).done) && (r.push(c.value), !(t && r.length === t));
        n = !0
      );
    } catch (f) {
      ((a = !0), (u = f));
    } finally {
      try {
        !n && l.return != null && l.return();
      } finally {
        if (a) throw u;
      }
    }
    return r;
  }
}
function n3(e) {
  if (Array.isArray(e)) return e;
}
function vT(e) {
  var t = Ko(e, 2),
    r = t[0],
    n = t[1],
    a = r,
    u = n;
  return (r > n && ((a = n), (u = r)), [a, u]);
}
function yT(e, t, r) {
  if (e.lte(0)) return new Be(0);
  var n = cc.getDigitCount(e.toNumber()),
    a = new Be(10).pow(n),
    u = e.div(a),
    l = n !== 1 ? 0.05 : 0.1,
    c = new Be(Math.ceil(u.div(l).toNumber())).add(r).mul(l),
    f = c.mul(a);
  return t ? f : new Be(Math.ceil(f));
}
function i3(e, t, r) {
  var n = 1,
    a = new Be(e);
  if (!a.isint() && r) {
    var u = Math.abs(e);
    u < 1
      ? ((n = new Be(10).pow(cc.getDigitCount(e) - 1)),
        (a = new Be(Math.floor(a.div(n).toNumber())).mul(n)))
      : u > 1 && (a = new Be(Math.floor(e)));
  } else
    e === 0
      ? (a = new Be(Math.floor((t - 1) / 2)))
      : r || (a = new Be(Math.floor(e)));
  var l = Math.floor((t - 1) / 2),
    c = VL(
      HL(function (f) {
        return a.add(new Be(f - l).mul(n)).toNumber();
      }),
      Vy,
    );
  return c(0, t);
}
function mT(e, t, r, n) {
  var a = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : 0;
  if (!Number.isFinite((t - e) / (r - 1)))
    return { step: new Be(0), tickMin: new Be(0), tickMax: new Be(0) };
  var u = yT(new Be(t).sub(e).div(r - 1), n, a),
    l;
  e <= 0 && t >= 0
    ? (l = new Be(0))
    : ((l = new Be(e).add(t).div(2)), (l = l.sub(new Be(l).mod(u))));
  var c = Math.ceil(l.sub(e).div(u).toNumber()),
    f = Math.ceil(new Be(t).sub(l).div(u).toNumber()),
    p = c + f + 1;
  return p > r
    ? mT(e, t, r, n, a + 1)
    : (p < r && ((f = t > 0 ? f + (r - p) : f), (c = t > 0 ? c : c + (r - p))),
      {
        step: u,
        tickMin: l.sub(new Be(c).mul(u)),
        tickMax: l.add(new Be(f).mul(u)),
      });
}
function a3(e) {
  var t = Ko(e, 2),
    r = t[0],
    n = t[1],
    a = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 6,
    u = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0,
    l = Math.max(a, 2),
    c = vT([r, n]),
    f = Ko(c, 2),
    p = f[0],
    v = f[1];
  if (p === -1 / 0 || v === 1 / 0) {
    var h =
      v === 1 / 0
        ? [p].concat(
            Ky(
              Vy(0, a - 1).map(function () {
                return 1 / 0;
              }),
            ),
          )
        : [].concat(
            Ky(
              Vy(0, a - 1).map(function () {
                return -1 / 0;
              }),
            ),
            [v],
          );
    return r > n ? Gy(h) : h;
  }
  if (p === v) return i3(p, a, u);
  var m = mT(p, v, l, u),
    x = m.step,
    _ = m.tickMin,
    w = m.tickMax,
    b = cc.rangeStep(_, w.add(new Be(0.1).mul(x)), x);
  return r > n ? Gy(b) : b;
}
function o3(e, t) {
  var r = Ko(e, 2),
    n = r[0],
    a = r[1],
    u = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0,
    l = vT([n, a]),
    c = Ko(l, 2),
    f = c[0],
    p = c[1];
  if (f === -1 / 0 || p === 1 / 0) return [n, a];
  if (f === p) return [f];
  var v = Math.max(t, 2),
    h = yT(new Be(p).sub(f).div(v - 1), u, 0),
    m = [].concat(
      Ky(cc.rangeStep(new Be(f), new Be(p).sub(new Be(0.99).mul(h)), h)),
      [p],
    );
  return n > a ? Gy(m) : m;
}
var u3 = pT(a3),
  l3 = pT(o3),
  s3 = "Invariant failed";
function fi(e, t) {
  throw new Error(s3);
}
var c3 = [
  "offset",
  "layout",
  "width",
  "dataKey",
  "data",
  "dataPointFormatter",
  "xAxis",
  "yAxis",
];
function ua(e) {
  "@babel/helpers - typeof";
  return (
    (ua =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    ua(e)
  );
}
function gs() {
  return (
    (gs = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    gs.apply(this, arguments)
  );
}
function f3(e, t) {
  return v3(e) || h3(e, t) || p3(e, t) || d3();
}
function d3() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function p3(e, t) {
  if (e) {
    if (typeof e == "string") return PO(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (r === "Object" && e.constructor && (r = e.constructor.name),
      r === "Map" || r === "Set")
    )
      return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))
      return PO(e, t);
  }
}
function PO(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function h3(e, t) {
  var r =
    e == null
      ? null
      : (typeof Symbol < "u" && e[Symbol.iterator]) || e["@@iterator"];
  if (r != null) {
    var n,
      a,
      u,
      l,
      c = [],
      f = !0,
      p = !1;
    try {
      if (((u = (r = r.call(e)).next), t !== 0))
        for (
          ;
          !(f = (n = u.call(r)).done) && (c.push(n.value), c.length !== t);
          f = !0
        );
    } catch (v) {
      ((p = !0), (a = v));
    } finally {
      try {
        if (!f && r.return != null && ((l = r.return()), Object(l) !== l))
          return;
      } finally {
        if (p) throw a;
      }
    }
    return c;
  }
}
function v3(e) {
  if (Array.isArray(e)) return e;
}
function y3(e, t) {
  if (e == null) return {};
  var r = m3(e, t),
    n,
    a;
  if (Object.getOwnPropertySymbols) {
    var u = Object.getOwnPropertySymbols(e);
    for (a = 0; a < u.length; a++)
      ((n = u[a]),
        !(t.indexOf(n) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, n) &&
          (r[n] = e[n]));
  }
  return r;
}
function m3(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
function g3(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function b3(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    ((n.enumerable = n.enumerable || !1),
      (n.configurable = !0),
      "value" in n && (n.writable = !0),
      Object.defineProperty(e, xT(n.key), n));
  }
}
function x3(e, t, r) {
  return (
    t && b3(e.prototype, t),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function w3(e, t, r) {
  return (
    (t = bs(t)),
    _3(
      e,
      gT() ? Reflect.construct(t, r || [], bs(e).constructor) : t.apply(e, r),
    )
  );
}
function _3(e, t) {
  if (t && (ua(t) === "object" || typeof t == "function")) return t;
  if (t !== void 0)
    throw new TypeError(
      "Derived constructors may only return object or undefined",
    );
  return S3(e);
}
function S3(e) {
  if (e === void 0)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called",
    );
  return e;
}
function gT() {
  try {
    var e = !Boolean.prototype.valueOf.call(
      Reflect.construct(Boolean, [], function () {}),
    );
  } catch {}
  return (gT = function () {
    return !!e;
  })();
}
function bs(e) {
  return (
    (bs = Object.setPrototypeOf
      ? Object.getPrototypeOf.bind()
      : function (r) {
          return r.__proto__ || Object.getPrototypeOf(r);
        }),
    bs(e)
  );
}
function O3(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  ((e.prototype = Object.create(t && t.prototype, {
    constructor: { value: e, writable: !0, configurable: !0 },
  })),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    t && Yy(e, t));
}
function Yy(e, t) {
  return (
    (Yy = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (n, a) {
          return ((n.__proto__ = a), n);
        }),
    Yy(e, t)
  );
}
function bT(e, t, r) {
  return (
    (t = xT(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function xT(e) {
  var t = P3(e, "string");
  return ua(t) == "symbol" ? t : t + "";
}
function P3(e, t) {
  if (ua(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (ua(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
var fc = (function (e) {
  function t() {
    return (g3(this, t), w3(this, t, arguments));
  }
  return (
    O3(t, e),
    x3(t, [
      {
        key: "render",
        value: function () {
          var n = this.props,
            a = n.offset,
            u = n.layout,
            l = n.width,
            c = n.dataKey,
            f = n.data,
            p = n.dataPointFormatter,
            v = n.xAxis,
            h = n.yAxis,
            m = y3(n, c3),
            x = je(m, !1);
          this.props.direction === "x" && v.type !== "number" && fi();
          var _ = f.map(function (w) {
            var b = p(w, c),
              A = b.x,
              E = b.y,
              T = b.value,
              j = b.errorVal;
            if (!j) return null;
            var S = [],
              O,
              k;
            if (Array.isArray(j)) {
              var M = f3(j, 2);
              ((O = M[0]), (k = M[1]));
            } else O = k = j;
            if (u === "vertical") {
              var $ = v.scale,
                V = E + a,
                B = V + l,
                L = V - l,
                H = $(T - O),
                G = $(T + k);
              (S.push({ x1: G, y1: B, x2: G, y2: L }),
                S.push({ x1: H, y1: V, x2: G, y2: V }),
                S.push({ x1: H, y1: B, x2: H, y2: L }));
            } else if (u === "horizontal") {
              var K = h.scale,
                ee = A + a,
                J = ee - l,
                W = ee + l,
                Z = K(T - O),
                X = K(T + k);
              (S.push({ x1: J, y1: X, x2: W, y2: X }),
                S.push({ x1: ee, y1: Z, x2: ee, y2: X }),
                S.push({ x1: J, y1: Z, x2: W, y2: Z }));
            }
            return D.createElement(
              Ze,
              gs(
                {
                  className: "recharts-errorBar",
                  key: "bar-".concat(
                    S.map(function (I) {
                      return ""
                        .concat(I.x1, "-")
                        .concat(I.x2, "-")
                        .concat(I.y1, "-")
                        .concat(I.y2);
                    }),
                  ),
                },
                x,
              ),
              S.map(function (I) {
                return D.createElement(
                  "line",
                  gs({}, I, {
                    key: "line-"
                      .concat(I.x1, "-")
                      .concat(I.x2, "-")
                      .concat(I.y1, "-")
                      .concat(I.y2),
                  }),
                );
              }),
            );
          });
          return D.createElement(Ze, { className: "recharts-errorBars" }, _);
        },
      },
    ])
  );
})(D.Component);
bT(fc, "defaultProps", {
  stroke: "black",
  strokeWidth: 1.5,
  width: 5,
  offset: 0,
  layout: "horizontal",
});
bT(fc, "displayName", "ErrorBar");
function Xo(e) {
  "@babel/helpers - typeof";
  return (
    (Xo =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    Xo(e)
  );
}
function AO(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (a) {
        return Object.getOwnPropertyDescriptor(e, a).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function Jn(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? AO(Object(r), !0).forEach(function (n) {
          A3(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : AO(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function A3(e, t, r) {
  return (
    (t = E3(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function E3(e) {
  var t = T3(e, "string");
  return Xo(t) == "symbol" ? t : t + "";
}
function T3(e, t) {
  if (Xo(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Xo(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var wT = function (t) {
  var r = t.children,
    n = t.formattedGraphicalItems,
    a = t.legendWidth,
    u = t.legendContent,
    l = Kt(r, Xi);
  if (!l) return null;
  var c = Xi.defaultProps,
    f = c !== void 0 ? Jn(Jn({}, c), l.props) : {},
    p;
  return (
    l.props && l.props.payload
      ? (p = l.props && l.props.payload)
      : u === "children"
        ? (p = (n || []).reduce(function (v, h) {
            var m = h.item,
              x = h.props,
              _ = x.sectors || x.data || [];
            return v.concat(
              _.map(function (w) {
                return {
                  type: l.props.iconType || m.props.legendType,
                  value: w.name,
                  color: w.fill,
                  payload: w,
                };
              }),
            );
          }, []))
        : (p = (n || []).map(function (v) {
            var h = v.item,
              m = h.type.defaultProps,
              x = m !== void 0 ? Jn(Jn({}, m), h.props) : {},
              _ = x.dataKey,
              w = x.name,
              b = x.legendType,
              A = x.hide;
            return {
              inactive: A,
              dataKey: _,
              type: f.iconType || b || "square",
              color: Eg(h),
              value: w || _,
              payload: x,
            };
          })),
    Jn(Jn(Jn({}, f), Xi.getWithHeight(l, a)), {}, { payload: p, item: l })
  );
};
function Yo(e) {
  "@babel/helpers - typeof";
  return (
    (Yo =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    Yo(e)
  );
}
function EO(e) {
  return M3(e) || C3(e) || k3(e) || j3();
}
function j3() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function k3(e, t) {
  if (e) {
    if (typeof e == "string") return Qy(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (r === "Object" && e.constructor && (r = e.constructor.name),
      r === "Map" || r === "Set")
    )
      return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))
      return Qy(e, t);
  }
}
function C3(e) {
  if (
    (typeof Symbol < "u" && e[Symbol.iterator] != null) ||
    e["@@iterator"] != null
  )
    return Array.from(e);
}
function M3(e) {
  if (Array.isArray(e)) return Qy(e);
}
function Qy(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function TO(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (a) {
        return Object.getOwnPropertyDescriptor(e, a).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function rt(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? TO(Object(r), !0).forEach(function (n) {
          Qi(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : TO(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function Qi(e, t, r) {
  return (
    (t = I3(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function I3(e) {
  var t = N3(e, "string");
  return Yo(t) == "symbol" ? t : t + "";
}
function N3(e, t) {
  if (Yo(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Yo(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Yt(e, t, r) {
  return ke(e) || ke(t) ? r : dt(t) ? lr(e, t, r) : Ae(t) ? t(e) : r;
}
function Mo(e, t, r, n) {
  var a = ML(e, function (c) {
    return Yt(c, t);
  });
  if (r === "number") {
    var u = a.filter(function (c) {
      return le(c) || parseFloat(c);
    });
    return u.length ? [lc(u), jn(u)] : [1 / 0, -1 / 0];
  }
  var l = n
    ? a.filter(function (c) {
        return !ke(c);
      })
    : a;
  return l.map(function (c) {
    return dt(c) || c instanceof Date ? c : "";
  });
}
var $3 = function (t) {
    var r,
      n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : [],
      a = arguments.length > 2 ? arguments[2] : void 0,
      u = arguments.length > 3 ? arguments[3] : void 0,
      l = -1,
      c = (r = n == null ? void 0 : n.length) !== null && r !== void 0 ? r : 0;
    if (c <= 1) return 0;
    if (
      u &&
      u.axisType === "angleAxis" &&
      Math.abs(Math.abs(u.range[1] - u.range[0]) - 360) <= 1e-6
    )
      for (var f = u.range, p = 0; p < c; p++) {
        var v = p > 0 ? a[p - 1].coordinate : a[c - 1].coordinate,
          h = a[p].coordinate,
          m = p >= c - 1 ? a[0].coordinate : a[p + 1].coordinate,
          x = void 0;
        if (Sr(h - v) !== Sr(m - h)) {
          var _ = [];
          if (Sr(m - h) === Sr(f[1] - f[0])) {
            x = m;
            var w = h + f[1] - f[0];
            ((_[0] = Math.min(w, (w + v) / 2)),
              (_[1] = Math.max(w, (w + v) / 2)));
          } else {
            x = v;
            var b = m + f[1] - f[0];
            ((_[0] = Math.min(h, (b + h) / 2)),
              (_[1] = Math.max(h, (b + h) / 2)));
          }
          var A = [Math.min(h, (x + h) / 2), Math.max(h, (x + h) / 2)];
          if ((t > A[0] && t <= A[1]) || (t >= _[0] && t <= _[1])) {
            l = a[p].index;
            break;
          }
        } else {
          var E = Math.min(v, m),
            T = Math.max(v, m);
          if (t > (E + h) / 2 && t <= (T + h) / 2) {
            l = a[p].index;
            break;
          }
        }
      }
    else
      for (var j = 0; j < c; j++)
        if (
          (j === 0 && t <= (n[j].coordinate + n[j + 1].coordinate) / 2) ||
          (j > 0 &&
            j < c - 1 &&
            t > (n[j].coordinate + n[j - 1].coordinate) / 2 &&
            t <= (n[j].coordinate + n[j + 1].coordinate) / 2) ||
          (j === c - 1 && t > (n[j].coordinate + n[j - 1].coordinate) / 2)
        ) {
          l = n[j].index;
          break;
        }
    return l;
  },
  Eg = function (t) {
    var r,
      n = t,
      a = n.type.displayName,
      u =
        (r = t.type) !== null && r !== void 0 && r.defaultProps
          ? rt(rt({}, t.type.defaultProps), t.props)
          : t.props,
      l = u.stroke,
      c = u.fill,
      f;
    switch (a) {
      case "Line":
        f = l;
        break;
      case "Area":
      case "Radar":
        f = l && l !== "none" ? l : c;
        break;
      default:
        f = c;
        break;
    }
    return f;
  },
  R3 = function (t) {
    var r = t.barSize,
      n = t.totalSize,
      a = t.stackGroups,
      u = a === void 0 ? {} : a;
    if (!u) return {};
    for (var l = {}, c = Object.keys(u), f = 0, p = c.length; f < p; f++)
      for (
        var v = u[c[f]].stackGroups, h = Object.keys(v), m = 0, x = h.length;
        m < x;
        m++
      ) {
        var _ = v[h[m]],
          w = _.items,
          b = _.cateAxisId,
          A = w.filter(function (k) {
            return Cn(k.type).indexOf("Bar") >= 0;
          });
        if (A && A.length) {
          var E = A[0].type.defaultProps,
            T = E !== void 0 ? rt(rt({}, E), A[0].props) : A[0].props,
            j = T.barSize,
            S = T[b];
          l[S] || (l[S] = []);
          var O = ke(j) ? r : j;
          l[S].push({
            item: A[0],
            stackList: A.slice(1),
            barSize: ke(O) ? void 0 : si(O, n, 0),
          });
        }
      }
    return l;
  },
  D3 = function (t) {
    var r = t.barGap,
      n = t.barCategoryGap,
      a = t.bandSize,
      u = t.sizeList,
      l = u === void 0 ? [] : u,
      c = t.maxBarSize,
      f = l.length;
    if (f < 1) return null;
    var p = si(r, a, 0, !0),
      v,
      h = [];
    if (l[0].barSize === +l[0].barSize) {
      var m = !1,
        x = a / f,
        _ = l.reduce(function (j, S) {
          return j + S.barSize || 0;
        }, 0);
      ((_ += (f - 1) * p),
        _ >= a && ((_ -= (f - 1) * p), (p = 0)),
        _ >= a && x > 0 && ((m = !0), (x *= 0.9), (_ = f * x)));
      var w = ((a - _) / 2) >> 0,
        b = { offset: w - p, size: 0 };
      v = l.reduce(function (j, S) {
        var O = {
            item: S.item,
            position: {
              offset: b.offset + b.size + p,
              size: m ? x : S.barSize,
            },
          },
          k = [].concat(EO(j), [O]);
        return (
          (b = k[k.length - 1].position),
          S.stackList &&
            S.stackList.length &&
            S.stackList.forEach(function (M) {
              k.push({ item: M, position: b });
            }),
          k
        );
      }, h);
    } else {
      var A = si(n, a, 0, !0);
      a - 2 * A - (f - 1) * p <= 0 && (p = 0);
      var E = (a - 2 * A - (f - 1) * p) / f;
      E > 1 && (E >>= 0);
      var T = c === +c ? Math.min(E, c) : E;
      v = l.reduce(function (j, S, O) {
        var k = [].concat(EO(j), [
          {
            item: S.item,
            position: { offset: A + (E + p) * O + (E - T) / 2, size: T },
          },
        ]);
        return (
          S.stackList &&
            S.stackList.length &&
            S.stackList.forEach(function (M) {
              k.push({ item: M, position: k[k.length - 1].position });
            }),
          k
        );
      }, h);
    }
    return v;
  },
  L3 = function (t, r, n, a) {
    var u = n.children,
      l = n.width,
      c = n.margin,
      f = l - (c.left || 0) - (c.right || 0),
      p = wT({ children: u, legendWidth: f });
    if (p) {
      var v = a || {},
        h = v.width,
        m = v.height,
        x = p.align,
        _ = p.verticalAlign,
        w = p.layout;
      if (
        (w === "vertical" || (w === "horizontal" && _ === "middle")) &&
        x !== "center" &&
        le(t[x])
      )
        return rt(rt({}, t), {}, Qi({}, x, t[x] + (h || 0)));
      if (
        (w === "horizontal" || (w === "vertical" && x === "center")) &&
        _ !== "middle" &&
        le(t[_])
      )
        return rt(rt({}, t), {}, Qi({}, _, t[_] + (m || 0)));
    }
    return t;
  },
  B3 = function (t, r, n) {
    return ke(r)
      ? !0
      : t === "horizontal"
        ? r === "yAxis"
        : t === "vertical" || n === "x"
          ? r === "xAxis"
          : n === "y"
            ? r === "yAxis"
            : !0;
  },
  _T = function (t, r, n, a, u) {
    var l = r.props.children,
      c = Or(l, fc).filter(function (p) {
        return B3(a, u, p.props.direction);
      });
    if (c && c.length) {
      var f = c.map(function (p) {
        return p.props.dataKey;
      });
      return t.reduce(
        function (p, v) {
          var h = Yt(v, n);
          if (ke(h)) return p;
          var m = Array.isArray(h) ? [lc(h), jn(h)] : [h, h],
            x = f.reduce(
              function (_, w) {
                var b = Yt(v, w, 0),
                  A = m[0] - Math.abs(Array.isArray(b) ? b[0] : b),
                  E = m[1] + Math.abs(Array.isArray(b) ? b[1] : b);
                return [Math.min(A, _[0]), Math.max(E, _[1])];
              },
              [1 / 0, -1 / 0],
            );
          return [Math.min(x[0], p[0]), Math.max(x[1], p[1])];
        },
        [1 / 0, -1 / 0],
      );
    }
    return null;
  },
  q3 = function (t, r, n, a, u) {
    var l = r
      .map(function (c) {
        return _T(t, c, n, u, a);
      })
      .filter(function (c) {
        return !ke(c);
      });
    return l && l.length
      ? l.reduce(
          function (c, f) {
            return [Math.min(c[0], f[0]), Math.max(c[1], f[1])];
          },
          [1 / 0, -1 / 0],
        )
      : null;
  },
  ST = function (t, r, n, a, u) {
    var l = r.map(function (f) {
      var p = f.props.dataKey;
      return (n === "number" && p && _T(t, f, p, a)) || Mo(t, p, n, u);
    });
    if (n === "number")
      return l.reduce(
        function (f, p) {
          return [Math.min(f[0], p[0]), Math.max(f[1], p[1])];
        },
        [1 / 0, -1 / 0],
      );
    var c = {};
    return l.reduce(function (f, p) {
      for (var v = 0, h = p.length; v < h; v++)
        c[p[v]] || ((c[p[v]] = !0), f.push(p[v]));
      return f;
    }, []);
  },
  OT = function (t, r) {
    return (
      (t === "horizontal" && r === "xAxis") ||
      (t === "vertical" && r === "yAxis") ||
      (t === "centric" && r === "angleAxis") ||
      (t === "radial" && r === "radiusAxis")
    );
  },
  PT = function (t, r, n, a) {
    if (a)
      return t.map(function (f) {
        return f.coordinate;
      });
    var u,
      l,
      c = t.map(function (f) {
        return (
          f.coordinate === r && (u = !0),
          f.coordinate === n && (l = !0),
          f.coordinate
        );
      });
    return (u || c.push(r), l || c.push(n), c);
  },
  Qr = function (t, r, n) {
    if (!t) return null;
    var a = t.scale,
      u = t.duplicateDomain,
      l = t.type,
      c = t.range,
      f = t.realScaleType === "scaleBand" ? a.bandwidth() / 2 : 2,
      p = (r || n) && l === "category" && a.bandwidth ? a.bandwidth() / f : 0;
    if (
      ((p =
        t.axisType === "angleAxis" && (c == null ? void 0 : c.length) >= 2
          ? Sr(c[0] - c[1]) * 2 * p
          : p),
      r && (t.ticks || t.niceTicks))
    ) {
      var v = (t.ticks || t.niceTicks).map(function (h) {
        var m = u ? u.indexOf(h) : h;
        return { coordinate: a(m) + p, value: h, offset: p };
      });
      return v.filter(function (h) {
        return !Sa(h.coordinate);
      });
    }
    return t.isCategorical && t.categoricalDomain
      ? t.categoricalDomain.map(function (h, m) {
          return { coordinate: a(h) + p, value: h, index: m, offset: p };
        })
      : a.ticks && !n
        ? a.ticks(t.tickCount).map(function (h) {
            return { coordinate: a(h) + p, value: h, offset: p };
          })
        : a.domain().map(function (h, m) {
            return {
              coordinate: a(h) + p,
              value: u ? u[h] : h,
              index: m,
              offset: p,
            };
          });
  },
  qv = new WeakMap(),
  ql = function (t, r) {
    if (typeof r != "function") return t;
    qv.has(t) || qv.set(t, new WeakMap());
    var n = qv.get(t);
    if (n.has(r)) return n.get(r);
    var a = function () {
      (t.apply(void 0, arguments), r.apply(void 0, arguments));
    };
    return (n.set(r, a), a);
  },
  F3 = function (t, r, n) {
    var a = t.scale,
      u = t.type,
      l = t.layout,
      c = t.axisType;
    if (a === "auto")
      return l === "radial" && c === "radiusAxis"
        ? { scale: Fo(), realScaleType: "band" }
        : l === "radial" && c === "angleAxis"
          ? { scale: ps(), realScaleType: "linear" }
          : u === "category" &&
              r &&
              (r.indexOf("LineChart") >= 0 ||
                r.indexOf("AreaChart") >= 0 ||
                (r.indexOf("ComposedChart") >= 0 && !n))
            ? { scale: Co(), realScaleType: "point" }
            : u === "category"
              ? { scale: Fo(), realScaleType: "band" }
              : { scale: ps(), realScaleType: "linear" };
    if (li(a)) {
      var f = "scale".concat(Xs(a));
      return { scale: (pO[f] || Co)(), realScaleType: pO[f] ? f : "point" };
    }
    return Ae(a) ? { scale: a } : { scale: Co(), realScaleType: "point" };
  },
  jO = 1e-4,
  z3 = function (t) {
    var r = t.domain();
    if (!(!r || r.length <= 2)) {
      var n = r.length,
        a = t.range(),
        u = Math.min(a[0], a[1]) - jO,
        l = Math.max(a[0], a[1]) + jO,
        c = t(r[0]),
        f = t(r[n - 1]);
      (c < u || c > l || f < u || f > l) && t.domain([r[0], r[n - 1]]);
    }
  },
  U3 = function (t, r) {
    if (!t) return null;
    for (var n = 0, a = t.length; n < a; n++)
      if (t[n].item === r) return t[n].position;
    return null;
  },
  W3 = function (t, r) {
    if (!r || r.length !== 2 || !le(r[0]) || !le(r[1])) return t;
    var n = Math.min(r[0], r[1]),
      a = Math.max(r[0], r[1]),
      u = [t[0], t[1]];
    return (
      (!le(t[0]) || t[0] < n) && (u[0] = n),
      (!le(t[1]) || t[1] > a) && (u[1] = a),
      u[0] > a && (u[0] = a),
      u[1] < n && (u[1] = n),
      u
    );
  },
  H3 = function (t) {
    var r = t.length;
    if (!(r <= 0))
      for (var n = 0, a = t[0].length; n < a; ++n)
        for (var u = 0, l = 0, c = 0; c < r; ++c) {
          var f = Sa(t[c][n][1]) ? t[c][n][0] : t[c][n][1];
          f >= 0
            ? ((t[c][n][0] = u), (t[c][n][1] = u + f), (u = t[c][n][1]))
            : ((t[c][n][0] = l), (t[c][n][1] = l + f), (l = t[c][n][1]));
        }
  },
  V3 = function (t) {
    var r = t.length;
    if (!(r <= 0))
      for (var n = 0, a = t[0].length; n < a; ++n)
        for (var u = 0, l = 0; l < r; ++l) {
          var c = Sa(t[l][n][1]) ? t[l][n][0] : t[l][n][1];
          c >= 0
            ? ((t[l][n][0] = u), (t[l][n][1] = u + c), (u = t[l][n][1]))
            : ((t[l][n][0] = 0), (t[l][n][1] = 0));
        }
  },
  G3 = {
    sign: H3,
    expand: D2,
    none: Ji,
    silhouette: L2,
    wiggle: B2,
    positive: V3,
  },
  K3 = function (t, r, n) {
    var a = r.map(function (c) {
        return c.props.dataKey;
      }),
      u = G3[n],
      l = R2()
        .keys(a)
        .value(function (c, f) {
          return +Yt(c, f, 0);
        })
        .order(Ey)
        .offset(u);
    return l(t);
  },
  X3 = function (t, r, n, a, u, l) {
    if (!t) return null;
    var c = l ? r.reverse() : r,
      f = {},
      p = c.reduce(function (h, m) {
        var x,
          _ =
            (x = m.type) !== null && x !== void 0 && x.defaultProps
              ? rt(rt({}, m.type.defaultProps), m.props)
              : m.props,
          w = _.stackId,
          b = _.hide;
        if (b) return h;
        var A = _[n],
          E = h[A] || { hasStack: !1, stackGroups: {} };
        if (dt(w)) {
          var T = E.stackGroups[w] || {
            numericAxisId: n,
            cateAxisId: a,
            items: [],
          };
          (T.items.push(m), (E.hasStack = !0), (E.stackGroups[w] = T));
        } else
          E.stackGroups[mu("_stackId_")] = {
            numericAxisId: n,
            cateAxisId: a,
            items: [m],
          };
        return rt(rt({}, h), {}, Qi({}, A, E));
      }, f),
      v = {};
    return Object.keys(p).reduce(function (h, m) {
      var x = p[m];
      if (x.hasStack) {
        var _ = {};
        x.stackGroups = Object.keys(x.stackGroups).reduce(function (w, b) {
          var A = x.stackGroups[b];
          return rt(
            rt({}, w),
            {},
            Qi({}, b, {
              numericAxisId: n,
              cateAxisId: a,
              items: A.items,
              stackedData: K3(t, A.items, u),
            }),
          );
        }, _);
      }
      return rt(rt({}, h), {}, Qi({}, m, x));
    }, v);
  },
  Y3 = function (t, r) {
    var n = r.realScaleType,
      a = r.type,
      u = r.tickCount,
      l = r.originalDomain,
      c = r.allowDecimals,
      f = n || r.scale;
    if (f !== "auto" && f !== "linear") return null;
    if (u && a === "number" && l && (l[0] === "auto" || l[1] === "auto")) {
      var p = t.domain();
      if (!p.length) return null;
      var v = u3(p, u, c);
      return (t.domain([lc(v), jn(v)]), { niceTicks: v });
    }
    if (u && a === "number") {
      var h = t.domain(),
        m = l3(h, u, c);
      return { niceTicks: m };
    }
    return null;
  };
function kO(e) {
  var t = e.axis,
    r = e.ticks,
    n = e.bandSize,
    a = e.entry,
    u = e.index,
    l = e.dataKey;
  if (t.type === "category") {
    if (!t.allowDuplicatedCategory && t.dataKey && !ke(a[t.dataKey])) {
      var c = Vl(r, "value", a[t.dataKey]);
      if (c) return c.coordinate + n / 2;
    }
    return r[u] ? r[u].coordinate + n / 2 : null;
  }
  var f = Yt(a, ke(l) ? t.dataKey : l);
  return ke(f) ? null : t.scale(f);
}
var CO = function (t) {
    var r = t.axis,
      n = t.ticks,
      a = t.offset,
      u = t.bandSize,
      l = t.entry,
      c = t.index;
    if (r.type === "category") return n[c] ? n[c].coordinate + a : null;
    var f = Yt(l, r.dataKey, r.domain[c]);
    return ke(f) ? null : r.scale(f) - u / 2 + a;
  },
  Q3 = function (t) {
    var r = t.numericAxis,
      n = r.scale.domain();
    if (r.type === "number") {
      var a = Math.min(n[0], n[1]),
        u = Math.max(n[0], n[1]);
      return a <= 0 && u >= 0 ? 0 : u < 0 ? u : a;
    }
    return n[0];
  },
  Z3 = function (t, r) {
    var n,
      a =
        (n = t.type) !== null && n !== void 0 && n.defaultProps
          ? rt(rt({}, t.type.defaultProps), t.props)
          : t.props,
      u = a.stackId;
    if (dt(u)) {
      var l = r[u];
      if (l) {
        var c = l.items.indexOf(t);
        return c >= 0 ? l.stackedData[c] : null;
      }
    }
    return null;
  },
  J3 = function (t) {
    return t.reduce(
      function (r, n) {
        return [
          lc(n.concat([r[0]]).filter(le)),
          jn(n.concat([r[1]]).filter(le)),
        ];
      },
      [1 / 0, -1 / 0],
    );
  },
  AT = function (t, r, n) {
    return Object.keys(t)
      .reduce(
        function (a, u) {
          var l = t[u],
            c = l.stackedData,
            f = c.reduce(
              function (p, v) {
                var h = J3(v.slice(r, n + 1));
                return [Math.min(p[0], h[0]), Math.max(p[1], h[1])];
              },
              [1 / 0, -1 / 0],
            );
          return [Math.min(f[0], a[0]), Math.max(f[1], a[1])];
        },
        [1 / 0, -1 / 0],
      )
      .map(function (a) {
        return a === 1 / 0 || a === -1 / 0 ? 0 : a;
      });
  },
  MO = /^dataMin[\s]*-[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
  IO = /^dataMax[\s]*\+[\s]*([0-9]+([.]{1}[0-9]+){0,1})$/,
  Zy = function (t, r, n) {
    if (Ae(t)) return t(r, n);
    if (!Array.isArray(t)) return r;
    var a = [];
    if (le(t[0])) a[0] = n ? t[0] : Math.min(t[0], r[0]);
    else if (MO.test(t[0])) {
      var u = +MO.exec(t[0])[1];
      a[0] = r[0] - u;
    } else Ae(t[0]) ? (a[0] = t[0](r[0])) : (a[0] = r[0]);
    if (le(t[1])) a[1] = n ? t[1] : Math.max(t[1], r[1]);
    else if (IO.test(t[1])) {
      var l = +IO.exec(t[1])[1];
      a[1] = r[1] + l;
    } else Ae(t[1]) ? (a[1] = t[1](r[1])) : (a[1] = r[1]);
    return a;
  },
  xs = function (t, r, n) {
    if (t && t.scale && t.scale.bandwidth) {
      var a = t.scale.bandwidth();
      if (!n || a > 0) return a;
    }
    if (t && r && r.length >= 2) {
      for (
        var u = tg(r, function (h) {
            return h.coordinate;
          }),
          l = 1 / 0,
          c = 1,
          f = u.length;
        c < f;
        c++
      ) {
        var p = u[c],
          v = u[c - 1];
        l = Math.min((p.coordinate || 0) - (v.coordinate || 0), l);
      }
      return l === 1 / 0 ? 0 : l;
    }
    return n ? void 0 : 0;
  },
  NO = function (t, r, n) {
    return !t || !t.length || Vo(t, lr(n, "type.defaultProps.domain")) ? r : t;
  },
  ET = function (t, r) {
    var n = t.type.defaultProps
        ? rt(rt({}, t.type.defaultProps), t.props)
        : t.props,
      a = n.dataKey,
      u = n.name,
      l = n.unit,
      c = n.formatter,
      f = n.tooltipType,
      p = n.chartType,
      v = n.hide;
    return rt(
      rt({}, je(t, !1)),
      {},
      {
        dataKey: a,
        unit: l,
        formatter: c,
        name: u || a,
        color: Eg(t),
        value: Yt(r, a),
        type: f,
        payload: r,
        chartType: p,
        hide: v,
      },
    );
  };
function Qo(e) {
  "@babel/helpers - typeof";
  return (
    (Qo =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    Qo(e)
  );
}
function $O(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (a) {
        return Object.getOwnPropertyDescriptor(e, a).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function RO(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? $O(Object(r), !0).forEach(function (n) {
          eB(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : $O(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function eB(e, t, r) {
  return (
    (t = tB(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function tB(e) {
  var t = rB(e, "string");
  return Qo(t) == "symbol" ? t : t + "";
}
function rB(e, t) {
  if (Qo(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Qo(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var ws = Math.PI / 180,
  nB = function (t) {
    return (t * 180) / Math.PI;
  },
  St = function (t, r, n, a) {
    return { x: t + Math.cos(-ws * a) * n, y: r + Math.sin(-ws * a) * n };
  },
  iB = function (t, r) {
    var n = t.x,
      a = t.y,
      u = r.x,
      l = r.y;
    return Math.sqrt(Math.pow(n - u, 2) + Math.pow(a - l, 2));
  },
  aB = function (t, r) {
    var n = t.x,
      a = t.y,
      u = r.cx,
      l = r.cy,
      c = iB({ x: n, y: a }, { x: u, y: l });
    if (c <= 0) return { radius: c };
    var f = (n - u) / c,
      p = Math.acos(f);
    return (
      a > l && (p = 2 * Math.PI - p),
      { radius: c, angle: nB(p), angleInRadian: p }
    );
  },
  oB = function (t) {
    var r = t.startAngle,
      n = t.endAngle,
      a = Math.floor(r / 360),
      u = Math.floor(n / 360),
      l = Math.min(a, u);
    return { startAngle: r - l * 360, endAngle: n - l * 360 };
  },
  uB = function (t, r) {
    var n = r.startAngle,
      a = r.endAngle,
      u = Math.floor(n / 360),
      l = Math.floor(a / 360),
      c = Math.min(u, l);
    return t + c * 360;
  },
  DO = function (t, r) {
    var n = t.x,
      a = t.y,
      u = aB({ x: n, y: a }, r),
      l = u.radius,
      c = u.angle,
      f = r.innerRadius,
      p = r.outerRadius;
    if (l < f || l > p) return !1;
    if (l === 0) return !0;
    var v = oB(r),
      h = v.startAngle,
      m = v.endAngle,
      x = c,
      _;
    if (h <= m) {
      for (; x > m; ) x -= 360;
      for (; x < h; ) x += 360;
      _ = x >= h && x <= m;
    } else {
      for (; x > h; ) x -= 360;
      for (; x < m; ) x += 360;
      _ = x >= m && x <= h;
    }
    return _ ? RO(RO({}, r), {}, { radius: l, angle: uB(x, r) }) : null;
  };
function Zo(e) {
  "@babel/helpers - typeof";
  return (
    (Zo =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    Zo(e)
  );
}
var lB = ["offset"];
function sB(e) {
  return pB(e) || dB(e) || fB(e) || cB();
}
function cB() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function fB(e, t) {
  if (e) {
    if (typeof e == "string") return Jy(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (r === "Object" && e.constructor && (r = e.constructor.name),
      r === "Map" || r === "Set")
    )
      return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))
      return Jy(e, t);
  }
}
function dB(e) {
  if (
    (typeof Symbol < "u" && e[Symbol.iterator] != null) ||
    e["@@iterator"] != null
  )
    return Array.from(e);
}
function pB(e) {
  if (Array.isArray(e)) return Jy(e);
}
function Jy(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function hB(e, t) {
  if (e == null) return {};
  var r = vB(e, t),
    n,
    a;
  if (Object.getOwnPropertySymbols) {
    var u = Object.getOwnPropertySymbols(e);
    for (a = 0; a < u.length; a++)
      ((n = u[a]),
        !(t.indexOf(n) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, n) &&
          (r[n] = e[n]));
  }
  return r;
}
function vB(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
function LO(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (a) {
        return Object.getOwnPropertyDescriptor(e, a).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function ft(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? LO(Object(r), !0).forEach(function (n) {
          yB(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : LO(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function yB(e, t, r) {
  return (
    (t = mB(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function mB(e) {
  var t = gB(e, "string");
  return Zo(t) == "symbol" ? t : t + "";
}
function gB(e, t) {
  if (Zo(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (Zo(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Jo() {
  return (
    (Jo = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    Jo.apply(this, arguments)
  );
}
var bB = function (t) {
    var r = t.value,
      n = t.formatter,
      a = ke(t.children) ? r : t.children;
    return Ae(n) ? n(a) : a;
  },
  xB = function (t, r) {
    var n = Sr(r - t),
      a = Math.min(Math.abs(r - t), 360);
    return n * a;
  },
  wB = function (t, r, n) {
    var a = t.position,
      u = t.viewBox,
      l = t.offset,
      c = t.className,
      f = u,
      p = f.cx,
      v = f.cy,
      h = f.innerRadius,
      m = f.outerRadius,
      x = f.startAngle,
      _ = f.endAngle,
      w = f.clockWise,
      b = (h + m) / 2,
      A = xB(x, _),
      E = A >= 0 ? 1 : -1,
      T,
      j;
    (a === "insideStart"
      ? ((T = x + E * l), (j = w))
      : a === "insideEnd"
        ? ((T = _ - E * l), (j = !w))
        : a === "end" && ((T = _ + E * l), (j = w)),
      (j = A <= 0 ? j : !j));
    var S = St(p, v, b, T),
      O = St(p, v, b, T + (j ? 1 : -1) * 359),
      k = "M"
        .concat(S.x, ",")
        .concat(
          S.y,
          `
    A`,
        )
        .concat(b, ",")
        .concat(b, ",0,1,")
        .concat(
          j ? 0 : 1,
          `,
    `,
        )
        .concat(O.x, ",")
        .concat(O.y),
      M = ke(t.id) ? mu("recharts-radial-line-") : t.id;
    return D.createElement(
      "text",
      Jo({}, n, {
        dominantBaseline: "central",
        className: Ne("recharts-radial-bar-label", c),
      }),
      D.createElement("defs", null, D.createElement("path", { id: M, d: k })),
      D.createElement("textPath", { xlinkHref: "#".concat(M) }, r),
    );
  },
  _B = function (t) {
    var r = t.viewBox,
      n = t.offset,
      a = t.position,
      u = r,
      l = u.cx,
      c = u.cy,
      f = u.innerRadius,
      p = u.outerRadius,
      v = u.startAngle,
      h = u.endAngle,
      m = (v + h) / 2;
    if (a === "outside") {
      var x = St(l, c, p + n, m),
        _ = x.x,
        w = x.y;
      return {
        x: _,
        y: w,
        textAnchor: _ >= l ? "start" : "end",
        verticalAnchor: "middle",
      };
    }
    if (a === "center")
      return { x: l, y: c, textAnchor: "middle", verticalAnchor: "middle" };
    if (a === "centerTop")
      return { x: l, y: c, textAnchor: "middle", verticalAnchor: "start" };
    if (a === "centerBottom")
      return { x: l, y: c, textAnchor: "middle", verticalAnchor: "end" };
    var b = (f + p) / 2,
      A = St(l, c, b, m),
      E = A.x,
      T = A.y;
    return { x: E, y: T, textAnchor: "middle", verticalAnchor: "middle" };
  },
  SB = function (t) {
    var r = t.viewBox,
      n = t.parentViewBox,
      a = t.offset,
      u = t.position,
      l = r,
      c = l.x,
      f = l.y,
      p = l.width,
      v = l.height,
      h = v >= 0 ? 1 : -1,
      m = h * a,
      x = h > 0 ? "end" : "start",
      _ = h > 0 ? "start" : "end",
      w = p >= 0 ? 1 : -1,
      b = w * a,
      A = w > 0 ? "end" : "start",
      E = w > 0 ? "start" : "end";
    if (u === "top") {
      var T = {
        x: c + p / 2,
        y: f - h * a,
        textAnchor: "middle",
        verticalAnchor: x,
      };
      return ft(ft({}, T), n ? { height: Math.max(f - n.y, 0), width: p } : {});
    }
    if (u === "bottom") {
      var j = {
        x: c + p / 2,
        y: f + v + m,
        textAnchor: "middle",
        verticalAnchor: _,
      };
      return ft(
        ft({}, j),
        n ? { height: Math.max(n.y + n.height - (f + v), 0), width: p } : {},
      );
    }
    if (u === "left") {
      var S = {
        x: c - b,
        y: f + v / 2,
        textAnchor: A,
        verticalAnchor: "middle",
      };
      return ft(
        ft({}, S),
        n ? { width: Math.max(S.x - n.x, 0), height: v } : {},
      );
    }
    if (u === "right") {
      var O = {
        x: c + p + b,
        y: f + v / 2,
        textAnchor: E,
        verticalAnchor: "middle",
      };
      return ft(
        ft({}, O),
        n ? { width: Math.max(n.x + n.width - O.x, 0), height: v } : {},
      );
    }
    var k = n ? { width: p, height: v } : {};
    return u === "insideLeft"
      ? ft(
          { x: c + b, y: f + v / 2, textAnchor: E, verticalAnchor: "middle" },
          k,
        )
      : u === "insideRight"
        ? ft(
            {
              x: c + p - b,
              y: f + v / 2,
              textAnchor: A,
              verticalAnchor: "middle",
            },
            k,
          )
        : u === "insideTop"
          ? ft(
              {
                x: c + p / 2,
                y: f + m,
                textAnchor: "middle",
                verticalAnchor: _,
              },
              k,
            )
          : u === "insideBottom"
            ? ft(
                {
                  x: c + p / 2,
                  y: f + v - m,
                  textAnchor: "middle",
                  verticalAnchor: x,
                },
                k,
              )
            : u === "insideTopLeft"
              ? ft({ x: c + b, y: f + m, textAnchor: E, verticalAnchor: _ }, k)
              : u === "insideTopRight"
                ? ft(
                    {
                      x: c + p - b,
                      y: f + m,
                      textAnchor: A,
                      verticalAnchor: _,
                    },
                    k,
                  )
                : u === "insideBottomLeft"
                  ? ft(
                      {
                        x: c + b,
                        y: f + v - m,
                        textAnchor: E,
                        verticalAnchor: x,
                      },
                      k,
                    )
                  : u === "insideBottomRight"
                    ? ft(
                        {
                          x: c + p - b,
                          y: f + v - m,
                          textAnchor: A,
                          verticalAnchor: x,
                        },
                        k,
                      )
                    : _a(u) && (le(u.x) || my(u.x)) && (le(u.y) || my(u.y))
                      ? ft(
                          {
                            x: c + si(u.x, p),
                            y: f + si(u.y, v),
                            textAnchor: "end",
                            verticalAnchor: "end",
                          },
                          k,
                        )
                      : ft(
                          {
                            x: c + p / 2,
                            y: f + v / 2,
                            textAnchor: "middle",
                            verticalAnchor: "middle",
                          },
                          k,
                        );
  },
  OB = function (t) {
    return "cx" in t && le(t.cx);
  };
function jt(e) {
  var t = e.offset,
    r = t === void 0 ? 5 : t,
    n = hB(e, lB),
    a = ft({ offset: r }, n),
    u = a.viewBox,
    l = a.position,
    c = a.value,
    f = a.children,
    p = a.content,
    v = a.className,
    h = v === void 0 ? "" : v,
    m = a.textBreakAll;
  if (!u || (ke(c) && ke(f) && !oe.isValidElement(p) && !Ae(p))) return null;
  if (oe.isValidElement(p)) return oe.cloneElement(p, a);
  var x;
  if (Ae(p)) {
    if (((x = oe.createElement(p, a)), oe.isValidElement(x))) return x;
  } else x = bB(a);
  var _ = OB(u),
    w = je(a, !0);
  if (_ && (l === "insideStart" || l === "insideEnd" || l === "end"))
    return wB(a, x, w);
  var b = _ ? _B(a) : SB(a);
  return D.createElement(
    as,
    Jo({ className: Ne("recharts-label", h) }, w, b, { breakAll: m }),
    x,
  );
}
jt.displayName = "Label";
var TT = function (t) {
    var r = t.cx,
      n = t.cy,
      a = t.angle,
      u = t.startAngle,
      l = t.endAngle,
      c = t.r,
      f = t.radius,
      p = t.innerRadius,
      v = t.outerRadius,
      h = t.x,
      m = t.y,
      x = t.top,
      _ = t.left,
      w = t.width,
      b = t.height,
      A = t.clockWise,
      E = t.labelViewBox;
    if (E) return E;
    if (le(w) && le(b)) {
      if (le(h) && le(m)) return { x: h, y: m, width: w, height: b };
      if (le(x) && le(_)) return { x, y: _, width: w, height: b };
    }
    return le(h) && le(m)
      ? { x: h, y: m, width: 0, height: 0 }
      : le(r) && le(n)
        ? {
            cx: r,
            cy: n,
            startAngle: u || a || 0,
            endAngle: l || a || 0,
            innerRadius: p || 0,
            outerRadius: v || f || c || 0,
            clockWise: A,
          }
        : t.viewBox
          ? t.viewBox
          : {};
  },
  PB = function (t, r) {
    return t
      ? t === !0
        ? D.createElement(jt, { key: "label-implicit", viewBox: r })
        : dt(t)
          ? D.createElement(jt, { key: "label-implicit", viewBox: r, value: t })
          : oe.isValidElement(t)
            ? t.type === jt
              ? oe.cloneElement(t, { key: "label-implicit", viewBox: r })
              : D.createElement(jt, {
                  key: "label-implicit",
                  content: t,
                  viewBox: r,
                })
            : Ae(t)
              ? D.createElement(jt, {
                  key: "label-implicit",
                  content: t,
                  viewBox: r,
                })
              : _a(t)
                ? D.createElement(
                    jt,
                    Jo({ viewBox: r }, t, { key: "label-implicit" }),
                  )
                : null
      : null;
  },
  AB = function (t, r) {
    var n = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0;
    if (!t || (!t.children && n && !t.label)) return null;
    var a = t.children,
      u = TT(t),
      l = Or(a, jt).map(function (f, p) {
        return oe.cloneElement(f, { viewBox: r || u, key: "label-".concat(p) });
      });
    if (!n) return l;
    var c = PB(t.label, r || u);
    return [c].concat(sB(l));
  };
jt.parseViewBox = TT;
jt.renderCallByParent = AB;
var Fv, BO;
function EB() {
  if (BO) return Fv;
  BO = 1;
  function e(t) {
    var r = t == null ? 0 : t.length;
    return r ? t[r - 1] : void 0;
  }
  return ((Fv = e), Fv);
}
var TB = EB();
const jB = qe(TB);
function eu(e) {
  "@babel/helpers - typeof";
  return (
    (eu =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    eu(e)
  );
}
var kB = ["valueAccessor"],
  CB = ["data", "dataKey", "clockWise", "id", "textBreakAll"];
function MB(e) {
  return RB(e) || $B(e) || NB(e) || IB();
}
function IB() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function NB(e, t) {
  if (e) {
    if (typeof e == "string") return em(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (r === "Object" && e.constructor && (r = e.constructor.name),
      r === "Map" || r === "Set")
    )
      return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))
      return em(e, t);
  }
}
function $B(e) {
  if (
    (typeof Symbol < "u" && e[Symbol.iterator] != null) ||
    e["@@iterator"] != null
  )
    return Array.from(e);
}
function RB(e) {
  if (Array.isArray(e)) return em(e);
}
function em(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function _s() {
  return (
    (_s = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    _s.apply(this, arguments)
  );
}
function qO(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (a) {
        return Object.getOwnPropertyDescriptor(e, a).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function FO(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? qO(Object(r), !0).forEach(function (n) {
          DB(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : qO(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function DB(e, t, r) {
  return (
    (t = LB(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function LB(e) {
  var t = BB(e, "string");
  return eu(t) == "symbol" ? t : t + "";
}
function BB(e, t) {
  if (eu(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (eu(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function zO(e, t) {
  if (e == null) return {};
  var r = qB(e, t),
    n,
    a;
  if (Object.getOwnPropertySymbols) {
    var u = Object.getOwnPropertySymbols(e);
    for (a = 0; a < u.length; a++)
      ((n = u[a]),
        !(t.indexOf(n) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, n) &&
          (r[n] = e[n]));
  }
  return r;
}
function qB(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
var FB = function (t) {
  return Array.isArray(t.value) ? jB(t.value) : t.value;
};
function In(e) {
  var t = e.valueAccessor,
    r = t === void 0 ? FB : t,
    n = zO(e, kB),
    a = n.data,
    u = n.dataKey,
    l = n.clockWise,
    c = n.id,
    f = n.textBreakAll,
    p = zO(n, CB);
  return !a || !a.length
    ? null
    : D.createElement(
        Ze,
        { className: "recharts-label-list" },
        a.map(function (v, h) {
          var m = ke(u) ? r(v, h) : Yt(v && v.payload, u),
            x = ke(c) ? {} : { id: "".concat(c, "-").concat(h) };
          return D.createElement(
            jt,
            _s({}, je(v, !0), p, x, {
              parentViewBox: v.parentViewBox,
              value: m,
              textBreakAll: f,
              viewBox: jt.parseViewBox(
                ke(l) ? v : FO(FO({}, v), {}, { clockWise: l }),
              ),
              key: "label-".concat(h),
              index: h,
            }),
          );
        }),
      );
}
In.displayName = "LabelList";
function zB(e, t) {
  return e
    ? e === !0
      ? D.createElement(In, { key: "labelList-implicit", data: t })
      : D.isValidElement(e) || Ae(e)
        ? D.createElement(In, {
            key: "labelList-implicit",
            data: t,
            content: e,
          })
        : _a(e)
          ? D.createElement(
              In,
              _s({ data: t }, e, { key: "labelList-implicit" }),
            )
          : null
    : null;
}
function UB(e, t) {
  var r = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !0;
  if (!e || (!e.children && r && !e.label)) return null;
  var n = e.children,
    a = Or(n, In).map(function (l, c) {
      return oe.cloneElement(l, { data: t, key: "labelList-".concat(c) });
    });
  if (!r) return a;
  var u = zB(e.label, t);
  return [u].concat(MB(a));
}
In.renderCallByParent = UB;
function tu(e) {
  "@babel/helpers - typeof";
  return (
    (tu =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    tu(e)
  );
}
function tm() {
  return (
    (tm = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    tm.apply(this, arguments)
  );
}
function UO(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (a) {
        return Object.getOwnPropertyDescriptor(e, a).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function WO(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? UO(Object(r), !0).forEach(function (n) {
          WB(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : UO(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function WB(e, t, r) {
  return (
    (t = HB(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function HB(e) {
  var t = VB(e, "string");
  return tu(t) == "symbol" ? t : t + "";
}
function VB(e, t) {
  if (tu(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (tu(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var GB = function (t, r) {
    var n = Sr(r - t),
      a = Math.min(Math.abs(r - t), 359.999);
    return n * a;
  },
  Fl = function (t) {
    var r = t.cx,
      n = t.cy,
      a = t.radius,
      u = t.angle,
      l = t.sign,
      c = t.isExternal,
      f = t.cornerRadius,
      p = t.cornerIsExternal,
      v = f * (c ? 1 : -1) + a,
      h = Math.asin(f / v) / ws,
      m = p ? u : u + l * h,
      x = St(r, n, v, m),
      _ = St(r, n, a, m),
      w = p ? u - l * h : u,
      b = St(r, n, v * Math.cos(h * ws), w);
    return { center: x, circleTangency: _, lineTangency: b, theta: h };
  },
  jT = function (t) {
    var r = t.cx,
      n = t.cy,
      a = t.innerRadius,
      u = t.outerRadius,
      l = t.startAngle,
      c = t.endAngle,
      f = GB(l, c),
      p = l + f,
      v = St(r, n, u, l),
      h = St(r, n, u, p),
      m = "M "
        .concat(v.x, ",")
        .concat(
          v.y,
          `
    A `,
        )
        .concat(u, ",")
        .concat(
          u,
          `,0,
    `,
        )
        .concat(+(Math.abs(f) > 180), ",")
        .concat(
          +(l > p),
          `,
    `,
        )
        .concat(h.x, ",")
        .concat(
          h.y,
          `
  `,
        );
    if (a > 0) {
      var x = St(r, n, a, l),
        _ = St(r, n, a, p);
      m += "L "
        .concat(_.x, ",")
        .concat(
          _.y,
          `
            A `,
        )
        .concat(a, ",")
        .concat(
          a,
          `,0,
            `,
        )
        .concat(+(Math.abs(f) > 180), ",")
        .concat(
          +(l <= p),
          `,
            `,
        )
        .concat(x.x, ",")
        .concat(x.y, " Z");
    } else m += "L ".concat(r, ",").concat(n, " Z");
    return m;
  },
  KB = function (t) {
    var r = t.cx,
      n = t.cy,
      a = t.innerRadius,
      u = t.outerRadius,
      l = t.cornerRadius,
      c = t.forceCornerRadius,
      f = t.cornerIsExternal,
      p = t.startAngle,
      v = t.endAngle,
      h = Sr(v - p),
      m = Fl({
        cx: r,
        cy: n,
        radius: u,
        angle: p,
        sign: h,
        cornerRadius: l,
        cornerIsExternal: f,
      }),
      x = m.circleTangency,
      _ = m.lineTangency,
      w = m.theta,
      b = Fl({
        cx: r,
        cy: n,
        radius: u,
        angle: v,
        sign: -h,
        cornerRadius: l,
        cornerIsExternal: f,
      }),
      A = b.circleTangency,
      E = b.lineTangency,
      T = b.theta,
      j = f ? Math.abs(p - v) : Math.abs(p - v) - w - T;
    if (j < 0)
      return c
        ? "M "
            .concat(_.x, ",")
            .concat(
              _.y,
              `
        a`,
            )
            .concat(l, ",")
            .concat(l, ",0,0,1,")
            .concat(
              l * 2,
              `,0
        a`,
            )
            .concat(l, ",")
            .concat(l, ",0,0,1,")
            .concat(
              -l * 2,
              `,0
      `,
            )
        : jT({
            cx: r,
            cy: n,
            innerRadius: a,
            outerRadius: u,
            startAngle: p,
            endAngle: v,
          });
    var S = "M "
      .concat(_.x, ",")
      .concat(
        _.y,
        `
    A`,
      )
      .concat(l, ",")
      .concat(l, ",0,0,")
      .concat(+(h < 0), ",")
      .concat(x.x, ",")
      .concat(
        x.y,
        `
    A`,
      )
      .concat(u, ",")
      .concat(u, ",0,")
      .concat(+(j > 180), ",")
      .concat(+(h < 0), ",")
      .concat(A.x, ",")
      .concat(
        A.y,
        `
    A`,
      )
      .concat(l, ",")
      .concat(l, ",0,0,")
      .concat(+(h < 0), ",")
      .concat(E.x, ",")
      .concat(
        E.y,
        `
  `,
      );
    if (a > 0) {
      var O = Fl({
          cx: r,
          cy: n,
          radius: a,
          angle: p,
          sign: h,
          isExternal: !0,
          cornerRadius: l,
          cornerIsExternal: f,
        }),
        k = O.circleTangency,
        M = O.lineTangency,
        $ = O.theta,
        V = Fl({
          cx: r,
          cy: n,
          radius: a,
          angle: v,
          sign: -h,
          isExternal: !0,
          cornerRadius: l,
          cornerIsExternal: f,
        }),
        B = V.circleTangency,
        L = V.lineTangency,
        H = V.theta,
        G = f ? Math.abs(p - v) : Math.abs(p - v) - $ - H;
      if (G < 0 && l === 0)
        return "".concat(S, "L").concat(r, ",").concat(n, "Z");
      S += "L"
        .concat(L.x, ",")
        .concat(
          L.y,
          `
      A`,
        )
        .concat(l, ",")
        .concat(l, ",0,0,")
        .concat(+(h < 0), ",")
        .concat(B.x, ",")
        .concat(
          B.y,
          `
      A`,
        )
        .concat(a, ",")
        .concat(a, ",0,")
        .concat(+(G > 180), ",")
        .concat(+(h > 0), ",")
        .concat(k.x, ",")
        .concat(
          k.y,
          `
      A`,
        )
        .concat(l, ",")
        .concat(l, ",0,0,")
        .concat(+(h < 0), ",")
        .concat(M.x, ",")
        .concat(M.y, "Z");
    } else S += "L".concat(r, ",").concat(n, "Z");
    return S;
  },
  XB = {
    cx: 0,
    cy: 0,
    innerRadius: 0,
    outerRadius: 0,
    startAngle: 0,
    endAngle: 0,
    cornerRadius: 0,
    forceCornerRadius: !1,
    cornerIsExternal: !1,
  },
  kT = function (t) {
    var r = WO(WO({}, XB), t),
      n = r.cx,
      a = r.cy,
      u = r.innerRadius,
      l = r.outerRadius,
      c = r.cornerRadius,
      f = r.forceCornerRadius,
      p = r.cornerIsExternal,
      v = r.startAngle,
      h = r.endAngle,
      m = r.className;
    if (l < u || v === h) return null;
    var x = Ne("recharts-sector", m),
      _ = l - u,
      w = si(c, _, 0, !0),
      b;
    return (
      w > 0 && Math.abs(v - h) < 360
        ? (b = KB({
            cx: n,
            cy: a,
            innerRadius: u,
            outerRadius: l,
            cornerRadius: Math.min(w, _ / 2),
            forceCornerRadius: f,
            cornerIsExternal: p,
            startAngle: v,
            endAngle: h,
          }))
        : (b = jT({
            cx: n,
            cy: a,
            innerRadius: u,
            outerRadius: l,
            startAngle: v,
            endAngle: h,
          })),
      D.createElement(
        "path",
        tm({}, je(r, !0), { className: x, d: b, role: "img" }),
      )
    );
  };
function ru(e) {
  "@babel/helpers - typeof";
  return (
    (ru =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    ru(e)
  );
}
function rm() {
  return (
    (rm = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    rm.apply(this, arguments)
  );
}
function HO(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (a) {
        return Object.getOwnPropertyDescriptor(e, a).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function VO(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? HO(Object(r), !0).forEach(function (n) {
          YB(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : HO(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function YB(e, t, r) {
  return (
    (t = QB(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function QB(e) {
  var t = ZB(e, "string");
  return ru(t) == "symbol" ? t : t + "";
}
function ZB(e, t) {
  if (ru(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (ru(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var GO = {
    curveBasisClosed: P2,
    curveBasisOpen: A2,
    curveBasis: O2,
    curveBumpX: c2,
    curveBumpY: f2,
    curveLinearClosed: E2,
    curveLinear: Qs,
    curveMonotoneX: T2,
    curveMonotoneY: j2,
    curveNatural: k2,
    curveStep: C2,
    curveStepAfter: I2,
    curveStepBefore: M2,
  },
  zl = function (t) {
    return t.x === +t.x && t.y === +t.y;
  },
  So = function (t) {
    return t.x;
  },
  Oo = function (t) {
    return t.y;
  },
  JB = function (t, r) {
    if (Ae(t)) return t;
    var n = "curve".concat(Xs(t));
    return (n === "curveMonotone" || n === "curveBump") && r
      ? GO["".concat(n).concat(r === "vertical" ? "Y" : "X")]
      : GO[n] || Qs;
  },
  eq = function (t) {
    var r = t.type,
      n = r === void 0 ? "linear" : r,
      a = t.points,
      u = a === void 0 ? [] : a,
      l = t.baseLine,
      c = t.layout,
      f = t.connectNulls,
      p = f === void 0 ? !1 : f,
      v = JB(n, c),
      h = p
        ? u.filter(function (w) {
            return zl(w);
          })
        : u,
      m;
    if (Array.isArray(l)) {
      var x = p
          ? l.filter(function (w) {
              return zl(w);
            })
          : l,
        _ = h.map(function (w, b) {
          return VO(VO({}, w), {}, { base: x[b] });
        });
      return (
        c === "vertical"
          ? (m = Nl()
              .y(Oo)
              .x1(So)
              .x0(function (w) {
                return w.base.x;
              }))
          : (m = Nl()
              .x(So)
              .y1(Oo)
              .y0(function (w) {
                return w.base.y;
              })),
        m.defined(zl).curve(v),
        m(_)
      );
    }
    return (
      c === "vertical" && le(l)
        ? (m = Nl().y(Oo).x1(So).x0(l))
        : le(l)
          ? (m = Nl().x(So).y1(Oo).y0(l))
          : (m = RA().x(So).y(Oo)),
      m.defined(zl).curve(v),
      m(h)
    );
  },
  Io = function (t) {
    var r = t.className,
      n = t.points,
      a = t.path,
      u = t.pathRef;
    if ((!n || !n.length) && !a) return null;
    var l = n && n.length ? eq(t) : a;
    return oe.createElement(
      "path",
      rm({}, je(t, !1), Gl(t), {
        className: Ne("recharts-curve", r),
        d: l,
        ref: u,
      }),
    );
  },
  zv = { exports: {} },
  Uv,
  KO;
function tq() {
  if (KO) return Uv;
  KO = 1;
  var e = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
  return ((Uv = e), Uv);
}
var Wv, XO;
function rq() {
  if (XO) return Wv;
  XO = 1;
  var e = tq();
  function t() {}
  function r() {}
  return (
    (r.resetWarningCache = t),
    (Wv = function () {
      function n(l, c, f, p, v, h) {
        if (h !== e) {
          var m = new Error(
            "Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types",
          );
          throw ((m.name = "Invariant Violation"), m);
        }
      }
      n.isRequired = n;
      function a() {
        return n;
      }
      var u = {
        array: n,
        bigint: n,
        bool: n,
        func: n,
        number: n,
        object: n,
        string: n,
        symbol: n,
        any: n,
        arrayOf: a,
        element: n,
        elementType: n,
        instanceOf: a,
        node: n,
        objectOf: a,
        oneOf: a,
        oneOfType: a,
        shape: a,
        exact: a,
        checkPropTypes: r,
        resetWarningCache: t,
      };
      return ((u.PropTypes = u), u);
    }),
    Wv
  );
}
var YO;
function nq() {
  return (YO || ((YO = 1), (zv.exports = rq()())), zv.exports);
}
var iq = nq();
const De = qe(iq),
  { getOwnPropertyNames: aq, getOwnPropertySymbols: oq } = Object,
  { hasOwnProperty: uq } = Object.prototype;
function Hv(e, t) {
  return function (n, a, u) {
    return e(n, a, u) && t(n, a, u);
  };
}
function Ul(e) {
  return function (r, n, a) {
    if (!r || !n || typeof r != "object" || typeof n != "object")
      return e(r, n, a);
    const { cache: u } = a,
      l = u.get(r),
      c = u.get(n);
    if (l && c) return l === n && c === r;
    (u.set(r, n), u.set(n, r));
    const f = e(r, n, a);
    return (u.delete(r), u.delete(n), f);
  };
}
function lq(e) {
  return e != null ? e[Symbol.toStringTag] : void 0;
}
function QO(e) {
  return aq(e).concat(oq(e));
}
const sq = Object.hasOwn || ((e, t) => uq.call(e, t));
function yi(e, t) {
  return e === t || (!e && !t && e !== e && t !== t);
}
const cq = "__v",
  fq = "__o",
  dq = "_owner",
  { getOwnPropertyDescriptor: ZO, keys: JO } = Object;
function pq(e, t) {
  return (
    e.byteLength === t.byteLength && Ss(new Uint8Array(e), new Uint8Array(t))
  );
}
function hq(e, t, r) {
  let n = e.length;
  if (t.length !== n) return !1;
  for (; n-- > 0; ) if (!r.equals(e[n], t[n], n, n, e, t, r)) return !1;
  return !0;
}
function vq(e, t) {
  return (
    e.byteLength === t.byteLength &&
    Ss(
      new Uint8Array(e.buffer, e.byteOffset, e.byteLength),
      new Uint8Array(t.buffer, t.byteOffset, t.byteLength),
    )
  );
}
function yq(e, t) {
  return yi(e.getTime(), t.getTime());
}
function mq(e, t) {
  return (
    e.name === t.name &&
    e.message === t.message &&
    e.cause === t.cause &&
    e.stack === t.stack
  );
}
function gq(e, t) {
  return e === t;
}
function eP(e, t, r) {
  const n = e.size;
  if (n !== t.size) return !1;
  if (!n) return !0;
  const a = new Array(n),
    u = e.entries();
  let l,
    c,
    f = 0;
  for (; (l = u.next()) && !l.done; ) {
    const p = t.entries();
    let v = !1,
      h = 0;
    for (; (c = p.next()) && !c.done; ) {
      if (a[h]) {
        h++;
        continue;
      }
      const m = l.value,
        x = c.value;
      if (
        r.equals(m[0], x[0], f, h, e, t, r) &&
        r.equals(m[1], x[1], m[0], x[0], e, t, r)
      ) {
        v = a[h] = !0;
        break;
      }
      h++;
    }
    if (!v) return !1;
    f++;
  }
  return !0;
}
const bq = yi;
function xq(e, t, r) {
  const n = JO(e);
  let a = n.length;
  if (JO(t).length !== a) return !1;
  for (; a-- > 0; ) if (!CT(e, t, r, n[a])) return !1;
  return !0;
}
function Po(e, t, r) {
  const n = QO(e);
  let a = n.length;
  if (QO(t).length !== a) return !1;
  let u, l, c;
  for (; a-- > 0; )
    if (
      ((u = n[a]),
      !CT(e, t, r, u) ||
        ((l = ZO(e, u)),
        (c = ZO(t, u)),
        (l || c) &&
          (!l ||
            !c ||
            l.configurable !== c.configurable ||
            l.enumerable !== c.enumerable ||
            l.writable !== c.writable)))
    )
      return !1;
  return !0;
}
function wq(e, t) {
  return yi(e.valueOf(), t.valueOf());
}
function _q(e, t) {
  return e.source === t.source && e.flags === t.flags;
}
function tP(e, t, r) {
  const n = e.size;
  if (n !== t.size) return !1;
  if (!n) return !0;
  const a = new Array(n),
    u = e.values();
  let l, c;
  for (; (l = u.next()) && !l.done; ) {
    const f = t.values();
    let p = !1,
      v = 0;
    for (; (c = f.next()) && !c.done; ) {
      if (!a[v] && r.equals(l.value, c.value, l.value, c.value, e, t, r)) {
        p = a[v] = !0;
        break;
      }
      v++;
    }
    if (!p) return !1;
  }
  return !0;
}
function Ss(e, t) {
  let r = e.byteLength;
  if (t.byteLength !== r || e.byteOffset !== t.byteOffset) return !1;
  for (; r-- > 0; ) if (e[r] !== t[r]) return !1;
  return !0;
}
function Sq(e, t) {
  return (
    e.hostname === t.hostname &&
    e.pathname === t.pathname &&
    e.protocol === t.protocol &&
    e.port === t.port &&
    e.hash === t.hash &&
    e.username === t.username &&
    e.password === t.password
  );
}
function CT(e, t, r, n) {
  return (n === dq || n === fq || n === cq) && (e.$$typeof || t.$$typeof)
    ? !0
    : sq(t, n) && r.equals(e[n], t[n], n, n, e, t, r);
}
const Oq = "[object ArrayBuffer]",
  Pq = "[object Arguments]",
  Aq = "[object Boolean]",
  Eq = "[object DataView]",
  Tq = "[object Date]",
  jq = "[object Error]",
  kq = "[object Map]",
  Cq = "[object Number]",
  Mq = "[object Object]",
  Iq = "[object RegExp]",
  Nq = "[object Set]",
  $q = "[object String]",
  Rq = {
    "[object Int8Array]": !0,
    "[object Uint8Array]": !0,
    "[object Uint8ClampedArray]": !0,
    "[object Int16Array]": !0,
    "[object Uint16Array]": !0,
    "[object Int32Array]": !0,
    "[object Uint32Array]": !0,
    "[object Float16Array]": !0,
    "[object Float32Array]": !0,
    "[object Float64Array]": !0,
    "[object BigInt64Array]": !0,
    "[object BigUint64Array]": !0,
  },
  Dq = "[object URL]",
  Lq = Object.prototype.toString;
function Bq({
  areArrayBuffersEqual: e,
  areArraysEqual: t,
  areDataViewsEqual: r,
  areDatesEqual: n,
  areErrorsEqual: a,
  areFunctionsEqual: u,
  areMapsEqual: l,
  areNumbersEqual: c,
  areObjectsEqual: f,
  arePrimitiveWrappersEqual: p,
  areRegExpsEqual: v,
  areSetsEqual: h,
  areTypedArraysEqual: m,
  areUrlsEqual: x,
  unknownTagComparators: _,
}) {
  return function (b, A, E) {
    if (b === A) return !0;
    if (b == null || A == null) return !1;
    const T = typeof b;
    if (T !== typeof A) return !1;
    if (T !== "object")
      return T === "number" ? c(b, A, E) : T === "function" ? u(b, A, E) : !1;
    const j = b.constructor;
    if (j !== A.constructor) return !1;
    if (j === Object) return f(b, A, E);
    if (Array.isArray(b)) return t(b, A, E);
    if (j === Date) return n(b, A, E);
    if (j === RegExp) return v(b, A, E);
    if (j === Map) return l(b, A, E);
    if (j === Set) return h(b, A, E);
    const S = Lq.call(b);
    if (S === Tq) return n(b, A, E);
    if (S === Iq) return v(b, A, E);
    if (S === kq) return l(b, A, E);
    if (S === Nq) return h(b, A, E);
    if (S === Mq)
      return (
        typeof b.then != "function" && typeof A.then != "function" && f(b, A, E)
      );
    if (S === Dq) return x(b, A, E);
    if (S === jq) return a(b, A, E);
    if (S === Pq) return f(b, A, E);
    if (Rq[S]) return m(b, A, E);
    if (S === Oq) return e(b, A, E);
    if (S === Eq) return r(b, A, E);
    if (S === Aq || S === Cq || S === $q) return p(b, A, E);
    if (_) {
      let O = _[S];
      if (!O) {
        const k = lq(b);
        k && (O = _[k]);
      }
      if (O) return O(b, A, E);
    }
    return !1;
  };
}
function qq({ circular: e, createCustomConfig: t, strict: r }) {
  let n = {
    areArrayBuffersEqual: pq,
    areArraysEqual: r ? Po : hq,
    areDataViewsEqual: vq,
    areDatesEqual: yq,
    areErrorsEqual: mq,
    areFunctionsEqual: gq,
    areMapsEqual: r ? Hv(eP, Po) : eP,
    areNumbersEqual: bq,
    areObjectsEqual: r ? Po : xq,
    arePrimitiveWrappersEqual: wq,
    areRegExpsEqual: _q,
    areSetsEqual: r ? Hv(tP, Po) : tP,
    areTypedArraysEqual: r ? Hv(Ss, Po) : Ss,
    areUrlsEqual: Sq,
    unknownTagComparators: void 0,
  };
  if ((t && (n = Object.assign({}, n, t(n))), e)) {
    const a = Ul(n.areArraysEqual),
      u = Ul(n.areMapsEqual),
      l = Ul(n.areObjectsEqual),
      c = Ul(n.areSetsEqual);
    n = Object.assign({}, n, {
      areArraysEqual: a,
      areMapsEqual: u,
      areObjectsEqual: l,
      areSetsEqual: c,
    });
  }
  return n;
}
function Fq(e) {
  return function (t, r, n, a, u, l, c) {
    return e(t, r, c);
  };
}
function zq({
  circular: e,
  comparator: t,
  createState: r,
  equals: n,
  strict: a,
}) {
  if (r)
    return function (c, f) {
      const { cache: p = e ? new WeakMap() : void 0, meta: v } = r();
      return t(c, f, { cache: p, equals: n, meta: v, strict: a });
    };
  if (e)
    return function (c, f) {
      return t(c, f, {
        cache: new WeakMap(),
        equals: n,
        meta: void 0,
        strict: a,
      });
    };
  const u = { cache: void 0, equals: n, meta: void 0, strict: a };
  return function (c, f) {
    return t(c, f, u);
  };
}
const Uq = Ln();
Ln({ strict: !0 });
Ln({ circular: !0 });
Ln({ circular: !0, strict: !0 });
Ln({ createInternalComparator: () => yi });
Ln({ strict: !0, createInternalComparator: () => yi });
Ln({ circular: !0, createInternalComparator: () => yi });
Ln({ circular: !0, createInternalComparator: () => yi, strict: !0 });
function Ln(e = {}) {
  const {
      circular: t = !1,
      createInternalComparator: r,
      createState: n,
      strict: a = !1,
    } = e,
    u = qq(e),
    l = Bq(u),
    c = r ? r(l) : Fq(l);
  return zq({
    circular: t,
    comparator: l,
    createState: n,
    equals: c,
    strict: a,
  });
}
function Wq(e) {
  typeof requestAnimationFrame < "u" && requestAnimationFrame(e);
}
function rP(e) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0,
    r = -1,
    n = function a(u) {
      (r < 0 && (r = u), u - r > t ? (e(u), (r = -1)) : Wq(a));
    };
  requestAnimationFrame(n);
}
function nm(e) {
  "@babel/helpers - typeof";
  return (
    (nm =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    nm(e)
  );
}
function Hq(e) {
  return Xq(e) || Kq(e) || Gq(e) || Vq();
}
function Vq() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Gq(e, t) {
  if (e) {
    if (typeof e == "string") return nP(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (r === "Object" && e.constructor && (r = e.constructor.name),
      r === "Map" || r === "Set")
    )
      return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))
      return nP(e, t);
  }
}
function nP(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function Kq(e) {
  if (
    (typeof Symbol < "u" && e[Symbol.iterator] != null) ||
    e["@@iterator"] != null
  )
    return Array.from(e);
}
function Xq(e) {
  if (Array.isArray(e)) return e;
}
function Yq() {
  var e = {},
    t = function () {
      return null;
    },
    r = !1,
    n = function a(u) {
      if (!r) {
        if (Array.isArray(u)) {
          if (!u.length) return;
          var l = u,
            c = Hq(l),
            f = c[0],
            p = c.slice(1);
          if (typeof f == "number") {
            rP(a.bind(null, p), f);
            return;
          }
          (a(f), rP(a.bind(null, p)));
          return;
        }
        (nm(u) === "object" && ((e = u), t(e)), typeof u == "function" && u());
      }
    };
  return {
    stop: function () {
      r = !0;
    },
    start: function (u) {
      ((r = !1), n(u));
    },
    subscribe: function (u) {
      return (
        (t = u),
        function () {
          t = function () {
            return null;
          };
        }
      );
    },
  };
}
function nu(e) {
  "@babel/helpers - typeof";
  return (
    (nu =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    nu(e)
  );
}
function iP(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (a) {
        return Object.getOwnPropertyDescriptor(e, a).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function aP(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? iP(Object(r), !0).forEach(function (n) {
          MT(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : iP(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function MT(e, t, r) {
  return (
    (t = Qq(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function Qq(e) {
  var t = Zq(e, "string");
  return nu(t) === "symbol" ? t : String(t);
}
function Zq(e, t) {
  if (nu(e) !== "object" || e === null) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (nu(n) !== "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Jq = function (t, r) {
    return [Object.keys(t), Object.keys(r)].reduce(function (n, a) {
      return n.filter(function (u) {
        return a.includes(u);
      });
    });
  },
  eF = function (t) {
    return t;
  },
  tF = function (t) {
    return t.replace(/([A-Z])/g, function (r) {
      return "-".concat(r.toLowerCase());
    });
  },
  No = function (t, r) {
    return Object.keys(r).reduce(function (n, a) {
      return aP(aP({}, n), {}, MT({}, a, t(a, r[a])));
    }, {});
  },
  oP = function (t, r, n) {
    return t
      .map(function (a) {
        return "".concat(tF(a), " ").concat(r, "ms ").concat(n);
      })
      .join(",");
  };
function rF(e, t) {
  return aF(e) || iF(e, t) || IT(e, t) || nF();
}
function nF() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function iF(e, t) {
  var r =
    e == null
      ? null
      : (typeof Symbol < "u" && e[Symbol.iterator]) || e["@@iterator"];
  if (r != null) {
    var n,
      a,
      u,
      l,
      c = [],
      f = !0,
      p = !1;
    try {
      if (((u = (r = r.call(e)).next), t !== 0))
        for (
          ;
          !(f = (n = u.call(r)).done) && (c.push(n.value), c.length !== t);
          f = !0
        );
    } catch (v) {
      ((p = !0), (a = v));
    } finally {
      try {
        if (!f && r.return != null && ((l = r.return()), Object(l) !== l))
          return;
      } finally {
        if (p) throw a;
      }
    }
    return c;
  }
}
function aF(e) {
  if (Array.isArray(e)) return e;
}
function oF(e) {
  return sF(e) || lF(e) || IT(e) || uF();
}
function uF() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function IT(e, t) {
  if (e) {
    if (typeof e == "string") return im(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (r === "Object" && e.constructor && (r = e.constructor.name),
      r === "Map" || r === "Set")
    )
      return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))
      return im(e, t);
  }
}
function lF(e) {
  if (
    (typeof Symbol < "u" && e[Symbol.iterator] != null) ||
    e["@@iterator"] != null
  )
    return Array.from(e);
}
function sF(e) {
  if (Array.isArray(e)) return im(e);
}
function im(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
var Os = 1e-4,
  NT = function (t, r) {
    return [0, 3 * t, 3 * r - 6 * t, 3 * t - 3 * r + 1];
  },
  $T = function (t, r) {
    return t
      .map(function (n, a) {
        return n * Math.pow(r, a);
      })
      .reduce(function (n, a) {
        return n + a;
      });
  },
  uP = function (t, r) {
    return function (n) {
      var a = NT(t, r);
      return $T(a, n);
    };
  },
  cF = function (t, r) {
    return function (n) {
      var a = NT(t, r),
        u = [].concat(
          oF(
            a
              .map(function (l, c) {
                return l * c;
              })
              .slice(1),
          ),
          [0],
        );
      return $T(u, n);
    };
  },
  lP = function () {
    for (var t = arguments.length, r = new Array(t), n = 0; n < t; n++)
      r[n] = arguments[n];
    var a = r[0],
      u = r[1],
      l = r[2],
      c = r[3];
    if (r.length === 1)
      switch (r[0]) {
        case "linear":
          ((a = 0), (u = 0), (l = 1), (c = 1));
          break;
        case "ease":
          ((a = 0.25), (u = 0.1), (l = 0.25), (c = 1));
          break;
        case "ease-in":
          ((a = 0.42), (u = 0), (l = 1), (c = 1));
          break;
        case "ease-out":
          ((a = 0.42), (u = 0), (l = 0.58), (c = 1));
          break;
        case "ease-in-out":
          ((a = 0), (u = 0), (l = 0.58), (c = 1));
          break;
        default: {
          var f = r[0].split("(");
          if (
            f[0] === "cubic-bezier" &&
            f[1].split(")")[0].split(",").length === 4
          ) {
            var p = f[1]
                .split(")")[0]
                .split(",")
                .map(function (b) {
                  return parseFloat(b);
                }),
              v = rF(p, 4);
            ((a = v[0]), (u = v[1]), (l = v[2]), (c = v[3]));
          }
        }
      }
    var h = uP(a, l),
      m = uP(u, c),
      x = cF(a, l),
      _ = function (A) {
        return A > 1 ? 1 : A < 0 ? 0 : A;
      },
      w = function (A) {
        for (var E = A > 1 ? 1 : A, T = E, j = 0; j < 8; ++j) {
          var S = h(T) - E,
            O = x(T);
          if (Math.abs(S - E) < Os || O < Os) return m(T);
          T = _(T - S / O);
        }
        return m(T);
      };
    return ((w.isStepper = !1), w);
  },
  fF = function () {
    var t = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {},
      r = t.stiff,
      n = r === void 0 ? 100 : r,
      a = t.damping,
      u = a === void 0 ? 8 : a,
      l = t.dt,
      c = l === void 0 ? 17 : l,
      f = function (v, h, m) {
        var x = -(v - h) * n,
          _ = m * u,
          w = m + ((x - _) * c) / 1e3,
          b = (m * c) / 1e3 + v;
        return Math.abs(b - h) < Os && Math.abs(w) < Os ? [h, 0] : [b, w];
      };
    return ((f.isStepper = !0), (f.dt = c), f);
  },
  dF = function () {
    for (var t = arguments.length, r = new Array(t), n = 0; n < t; n++)
      r[n] = arguments[n];
    var a = r[0];
    if (typeof a == "string")
      switch (a) {
        case "ease":
        case "ease-in-out":
        case "ease-out":
        case "ease-in":
        case "linear":
          return lP(a);
        case "spring":
          return fF();
        default:
          if (a.split("(")[0] === "cubic-bezier") return lP(a);
      }
    return typeof a == "function" ? a : null;
  };
function iu(e) {
  "@babel/helpers - typeof";
  return (
    (iu =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    iu(e)
  );
}
function sP(e) {
  return vF(e) || hF(e) || RT(e) || pF();
}
function pF() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function hF(e) {
  if (
    (typeof Symbol < "u" && e[Symbol.iterator] != null) ||
    e["@@iterator"] != null
  )
    return Array.from(e);
}
function vF(e) {
  if (Array.isArray(e)) return om(e);
}
function cP(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (a) {
        return Object.getOwnPropertyDescriptor(e, a).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function _t(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? cP(Object(r), !0).forEach(function (n) {
          am(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : cP(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function am(e, t, r) {
  return (
    (t = yF(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function yF(e) {
  var t = mF(e, "string");
  return iu(t) === "symbol" ? t : String(t);
}
function mF(e, t) {
  if (iu(e) !== "object" || e === null) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (iu(n) !== "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function gF(e, t) {
  return wF(e) || xF(e, t) || RT(e, t) || bF();
}
function bF() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function RT(e, t) {
  if (e) {
    if (typeof e == "string") return om(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (r === "Object" && e.constructor && (r = e.constructor.name),
      r === "Map" || r === "Set")
    )
      return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))
      return om(e, t);
  }
}
function om(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function xF(e, t) {
  var r =
    e == null
      ? null
      : (typeof Symbol < "u" && e[Symbol.iterator]) || e["@@iterator"];
  if (r != null) {
    var n,
      a,
      u,
      l,
      c = [],
      f = !0,
      p = !1;
    try {
      if (((u = (r = r.call(e)).next), t !== 0))
        for (
          ;
          !(f = (n = u.call(r)).done) && (c.push(n.value), c.length !== t);
          f = !0
        );
    } catch (v) {
      ((p = !0), (a = v));
    } finally {
      try {
        if (!f && r.return != null && ((l = r.return()), Object(l) !== l))
          return;
      } finally {
        if (p) throw a;
      }
    }
    return c;
  }
}
function wF(e) {
  if (Array.isArray(e)) return e;
}
var Ps = function (t, r, n) {
    return t + (r - t) * n;
  },
  um = function (t) {
    var r = t.from,
      n = t.to;
    return r !== n;
  },
  _F = function e(t, r, n) {
    var a = No(function (u, l) {
      if (um(l)) {
        var c = t(l.from, l.to, l.velocity),
          f = gF(c, 2),
          p = f[0],
          v = f[1];
        return _t(_t({}, l), {}, { from: p, velocity: v });
      }
      return l;
    }, r);
    return n < 1
      ? No(function (u, l) {
          return um(l)
            ? _t(
                _t({}, l),
                {},
                {
                  velocity: Ps(l.velocity, a[u].velocity, n),
                  from: Ps(l.from, a[u].from, n),
                },
              )
            : l;
        }, r)
      : e(t, a, n - 1);
  };
const SF = function (e, t, r, n, a) {
  var u = Jq(e, t),
    l = u.reduce(function (b, A) {
      return _t(_t({}, b), {}, am({}, A, [e[A], t[A]]));
    }, {}),
    c = u.reduce(function (b, A) {
      return _t(
        _t({}, b),
        {},
        am({}, A, { from: e[A], velocity: 0, to: t[A] }),
      );
    }, {}),
    f = -1,
    p,
    v,
    h = function () {
      return null;
    },
    m = function () {
      return No(function (A, E) {
        return E.from;
      }, c);
    },
    x = function () {
      return !Object.values(c).filter(um).length;
    },
    _ = function (A) {
      p || (p = A);
      var E = A - p,
        T = E / r.dt;
      ((c = _F(r, c, T)),
        a(_t(_t(_t({}, e), t), m())),
        (p = A),
        x() || (f = requestAnimationFrame(h)));
    },
    w = function (A) {
      v || (v = A);
      var E = (A - v) / n,
        T = No(function (S, O) {
          return Ps.apply(void 0, sP(O).concat([r(E)]));
        }, l);
      if ((a(_t(_t(_t({}, e), t), T)), E < 1)) f = requestAnimationFrame(h);
      else {
        var j = No(function (S, O) {
          return Ps.apply(void 0, sP(O).concat([r(1)]));
        }, l);
        a(_t(_t(_t({}, e), t), j));
      }
    };
  return (
    (h = r.isStepper ? _ : w),
    function () {
      return (
        requestAnimationFrame(h),
        function () {
          cancelAnimationFrame(f);
        }
      );
    }
  );
};
function la(e) {
  "@babel/helpers - typeof";
  return (
    (la =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    la(e)
  );
}
var OF = [
  "children",
  "begin",
  "duration",
  "attributeName",
  "easing",
  "isActive",
  "steps",
  "from",
  "to",
  "canBegin",
  "onAnimationEnd",
  "shouldReAnimate",
  "onAnimationReStart",
];
function PF(e, t) {
  if (e == null) return {};
  var r = AF(e, t),
    n,
    a;
  if (Object.getOwnPropertySymbols) {
    var u = Object.getOwnPropertySymbols(e);
    for (a = 0; a < u.length; a++)
      ((n = u[a]),
        !(t.indexOf(n) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, n) &&
          (r[n] = e[n]));
  }
  return r;
}
function AF(e, t) {
  if (e == null) return {};
  var r = {},
    n = Object.keys(e),
    a,
    u;
  for (u = 0; u < n.length; u++)
    ((a = n[u]), !(t.indexOf(a) >= 0) && (r[a] = e[a]));
  return r;
}
function Vv(e) {
  return kF(e) || jF(e) || TF(e) || EF();
}
function EF() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function TF(e, t) {
  if (e) {
    if (typeof e == "string") return lm(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (r === "Object" && e.constructor && (r = e.constructor.name),
      r === "Map" || r === "Set")
    )
      return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))
      return lm(e, t);
  }
}
function jF(e) {
  if (
    (typeof Symbol < "u" && e[Symbol.iterator] != null) ||
    e["@@iterator"] != null
  )
    return Array.from(e);
}
function kF(e) {
  if (Array.isArray(e)) return lm(e);
}
function lm(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function fP(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (a) {
        return Object.getOwnPropertyDescriptor(e, a).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function xr(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? fP(Object(r), !0).forEach(function (n) {
          jo(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : fP(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function jo(e, t, r) {
  return (
    (t = DT(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function CF(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function MF(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    ((n.enumerable = n.enumerable || !1),
      (n.configurable = !0),
      "value" in n && (n.writable = !0),
      Object.defineProperty(e, DT(n.key), n));
  }
}
function IF(e, t, r) {
  return (
    t && MF(e.prototype, t),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function DT(e) {
  var t = NF(e, "string");
  return la(t) === "symbol" ? t : String(t);
}
function NF(e, t) {
  if (la(e) !== "object" || e === null) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (la(n) !== "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function $F(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  ((e.prototype = Object.create(t && t.prototype, {
    constructor: { value: e, writable: !0, configurable: !0 },
  })),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    t && sm(e, t));
}
function sm(e, t) {
  return (
    (sm = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (n, a) {
          return ((n.__proto__ = a), n);
        }),
    sm(e, t)
  );
}
function RF(e) {
  var t = DF();
  return function () {
    var n = As(e),
      a;
    if (t) {
      var u = As(this).constructor;
      a = Reflect.construct(n, arguments, u);
    } else a = n.apply(this, arguments);
    return cm(this, a);
  };
}
function cm(e, t) {
  if (t && (la(t) === "object" || typeof t == "function")) return t;
  if (t !== void 0)
    throw new TypeError(
      "Derived constructors may only return object or undefined",
    );
  return fm(e);
}
function fm(e) {
  if (e === void 0)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called",
    );
  return e;
}
function DF() {
  if (typeof Reflect > "u" || !Reflect.construct || Reflect.construct.sham)
    return !1;
  if (typeof Proxy == "function") return !0;
  try {
    return (
      Boolean.prototype.valueOf.call(
        Reflect.construct(Boolean, [], function () {}),
      ),
      !0
    );
  } catch {
    return !1;
  }
}
function As(e) {
  return (
    (As = Object.setPrototypeOf
      ? Object.getPrototypeOf.bind()
      : function (r) {
          return r.__proto__ || Object.getPrototypeOf(r);
        }),
    As(e)
  );
}
var rn = (function (e) {
  $F(r, e);
  var t = RF(r);
  function r(n, a) {
    var u;
    (CF(this, r), (u = t.call(this, n, a)));
    var l = u.props,
      c = l.isActive,
      f = l.attributeName,
      p = l.from,
      v = l.to,
      h = l.steps,
      m = l.children,
      x = l.duration;
    if (
      ((u.handleStyleChange = u.handleStyleChange.bind(fm(u))),
      (u.changeStyle = u.changeStyle.bind(fm(u))),
      !c || x <= 0)
    )
      return (
        (u.state = { style: {} }),
        typeof m == "function" && (u.state = { style: v }),
        cm(u)
      );
    if (h && h.length) u.state = { style: h[0].style };
    else if (p) {
      if (typeof m == "function") return ((u.state = { style: p }), cm(u));
      u.state = { style: f ? jo({}, f, p) : p };
    } else u.state = { style: {} };
    return u;
  }
  return (
    IF(r, [
      {
        key: "componentDidMount",
        value: function () {
          var a = this.props,
            u = a.isActive,
            l = a.canBegin;
          ((this.mounted = !0), !(!u || !l) && this.runAnimation(this.props));
        },
      },
      {
        key: "componentDidUpdate",
        value: function (a) {
          var u = this.props,
            l = u.isActive,
            c = u.canBegin,
            f = u.attributeName,
            p = u.shouldReAnimate,
            v = u.to,
            h = u.from,
            m = this.state.style;
          if (c) {
            if (!l) {
              var x = { style: f ? jo({}, f, v) : v };
              this.state &&
                m &&
                ((f && m[f] !== v) || (!f && m !== v)) &&
                this.setState(x);
              return;
            }
            if (!(Uq(a.to, v) && a.canBegin && a.isActive)) {
              var _ = !a.canBegin || !a.isActive;
              (this.manager && this.manager.stop(),
                this.stopJSAnimation && this.stopJSAnimation());
              var w = _ || p ? h : a.to;
              if (this.state && m) {
                var b = { style: f ? jo({}, f, w) : w };
                ((f && m[f] !== w) || (!f && m !== w)) && this.setState(b);
              }
              this.runAnimation(
                xr(xr({}, this.props), {}, { from: w, begin: 0 }),
              );
            }
          }
        },
      },
      {
        key: "componentWillUnmount",
        value: function () {
          this.mounted = !1;
          var a = this.props.onAnimationEnd;
          (this.unSubscribe && this.unSubscribe(),
            this.manager && (this.manager.stop(), (this.manager = null)),
            this.stopJSAnimation && this.stopJSAnimation(),
            a && a());
        },
      },
      {
        key: "handleStyleChange",
        value: function (a) {
          this.changeStyle(a);
        },
      },
      {
        key: "changeStyle",
        value: function (a) {
          this.mounted && this.setState({ style: a });
        },
      },
      {
        key: "runJSAnimation",
        value: function (a) {
          var u = this,
            l = a.from,
            c = a.to,
            f = a.duration,
            p = a.easing,
            v = a.begin,
            h = a.onAnimationEnd,
            m = a.onAnimationStart,
            x = SF(l, c, dF(p), f, this.changeStyle),
            _ = function () {
              u.stopJSAnimation = x();
            };
          this.manager.start([m, v, _, f, h]);
        },
      },
      {
        key: "runStepAnimation",
        value: function (a) {
          var u = this,
            l = a.steps,
            c = a.begin,
            f = a.onAnimationStart,
            p = l[0],
            v = p.style,
            h = p.duration,
            m = h === void 0 ? 0 : h,
            x = function (w, b, A) {
              if (A === 0) return w;
              var E = b.duration,
                T = b.easing,
                j = T === void 0 ? "ease" : T,
                S = b.style,
                O = b.properties,
                k = b.onAnimationEnd,
                M = A > 0 ? l[A - 1] : b,
                $ = O || Object.keys(S);
              if (typeof j == "function" || j === "spring")
                return [].concat(Vv(w), [
                  u.runJSAnimation.bind(u, {
                    from: M.style,
                    to: S,
                    duration: E,
                    easing: j,
                  }),
                  E,
                ]);
              var V = oP($, E, j),
                B = xr(xr(xr({}, M.style), S), {}, { transition: V });
              return [].concat(Vv(w), [B, E, k]).filter(eF);
            };
          return this.manager.start(
            [f].concat(Vv(l.reduce(x, [v, Math.max(m, c)])), [
              a.onAnimationEnd,
            ]),
          );
        },
      },
      {
        key: "runAnimation",
        value: function (a) {
          this.manager || (this.manager = Yq());
          var u = a.begin,
            l = a.duration,
            c = a.attributeName,
            f = a.to,
            p = a.easing,
            v = a.onAnimationStart,
            h = a.onAnimationEnd,
            m = a.steps,
            x = a.children,
            _ = this.manager;
          if (
            ((this.unSubscribe = _.subscribe(this.handleStyleChange)),
            typeof p == "function" || typeof x == "function" || p === "spring")
          ) {
            this.runJSAnimation(a);
            return;
          }
          if (m.length > 1) {
            this.runStepAnimation(a);
            return;
          }
          var w = c ? jo({}, c, f) : f,
            b = oP(Object.keys(w), l, p);
          _.start([v, u, xr(xr({}, w), {}, { transition: b }), l, h]);
        },
      },
      {
        key: "render",
        value: function () {
          var a = this.props,
            u = a.children;
          a.begin;
          var l = a.duration;
          (a.attributeName, a.easing);
          var c = a.isActive;
          (a.steps,
            a.from,
            a.to,
            a.canBegin,
            a.onAnimationEnd,
            a.shouldReAnimate,
            a.onAnimationReStart);
          var f = PF(a, OF),
            p = oe.Children.count(u),
            v = this.state.style;
          if (typeof u == "function") return u(v);
          if (!c || p === 0 || l <= 0) return u;
          var h = function (x) {
            var _ = x.props,
              w = _.style,
              b = w === void 0 ? {} : w,
              A = _.className,
              E = oe.cloneElement(
                x,
                xr(xr({}, f), {}, { style: xr(xr({}, b), v), className: A }),
              );
            return E;
          };
          return p === 1
            ? h(oe.Children.only(u))
            : D.createElement(
                "div",
                null,
                oe.Children.map(u, function (m) {
                  return h(m);
                }),
              );
        },
      },
    ]),
    r
  );
})(oe.PureComponent);
rn.displayName = "Animate";
rn.defaultProps = {
  begin: 0,
  duration: 1e3,
  from: "",
  to: "",
  attributeName: "",
  easing: "ease",
  isActive: !0,
  canBegin: !0,
  steps: [],
  onAnimationEnd: function () {},
  onAnimationStart: function () {},
};
rn.propTypes = {
  from: De.oneOfType([De.object, De.string]),
  to: De.oneOfType([De.object, De.string]),
  attributeName: De.string,
  duration: De.number,
  begin: De.number,
  easing: De.oneOfType([De.string, De.func]),
  steps: De.arrayOf(
    De.shape({
      duration: De.number.isRequired,
      style: De.object.isRequired,
      easing: De.oneOfType([
        De.oneOf(["ease", "ease-in", "ease-out", "ease-in-out", "linear"]),
        De.func,
      ]),
      properties: De.arrayOf("string"),
      onAnimationEnd: De.func,
    }),
  ),
  children: De.oneOfType([De.node, De.func]),
  isActive: De.bool,
  canBegin: De.bool,
  onAnimationEnd: De.func,
  shouldReAnimate: De.bool,
  onAnimationStart: De.func,
  onAnimationReStart: De.func,
};
function au(e) {
  "@babel/helpers - typeof";
  return (
    (au =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    au(e)
  );
}
function Es() {
  return (
    (Es = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    Es.apply(this, arguments)
  );
}
function LF(e, t) {
  return zF(e) || FF(e, t) || qF(e, t) || BF();
}
function BF() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function qF(e, t) {
  if (e) {
    if (typeof e == "string") return dP(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (r === "Object" && e.constructor && (r = e.constructor.name),
      r === "Map" || r === "Set")
    )
      return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))
      return dP(e, t);
  }
}
function dP(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function FF(e, t) {
  var r =
    e == null
      ? null
      : (typeof Symbol < "u" && e[Symbol.iterator]) || e["@@iterator"];
  if (r != null) {
    var n,
      a,
      u,
      l,
      c = [],
      f = !0,
      p = !1;
    try {
      if (((u = (r = r.call(e)).next), t !== 0))
        for (
          ;
          !(f = (n = u.call(r)).done) && (c.push(n.value), c.length !== t);
          f = !0
        );
    } catch (v) {
      ((p = !0), (a = v));
    } finally {
      try {
        if (!f && r.return != null && ((l = r.return()), Object(l) !== l))
          return;
      } finally {
        if (p) throw a;
      }
    }
    return c;
  }
}
function zF(e) {
  if (Array.isArray(e)) return e;
}
function pP(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (a) {
        return Object.getOwnPropertyDescriptor(e, a).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function hP(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? pP(Object(r), !0).forEach(function (n) {
          UF(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : pP(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function UF(e, t, r) {
  return (
    (t = WF(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function WF(e) {
  var t = HF(e, "string");
  return au(t) == "symbol" ? t : t + "";
}
function HF(e, t) {
  if (au(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (au(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var vP = function (t, r, n, a, u) {
    var l = Math.min(Math.abs(n) / 2, Math.abs(a) / 2),
      c = a >= 0 ? 1 : -1,
      f = n >= 0 ? 1 : -1,
      p = (a >= 0 && n >= 0) || (a < 0 && n < 0) ? 1 : 0,
      v;
    if (l > 0 && u instanceof Array) {
      for (var h = [0, 0, 0, 0], m = 0, x = 4; m < x; m++)
        h[m] = u[m] > l ? l : u[m];
      ((v = "M".concat(t, ",").concat(r + c * h[0])),
        h[0] > 0 &&
          (v += "A "
            .concat(h[0], ",")
            .concat(h[0], ",0,0,")
            .concat(p, ",")
            .concat(t + f * h[0], ",")
            .concat(r)),
        (v += "L ".concat(t + n - f * h[1], ",").concat(r)),
        h[1] > 0 &&
          (v += "A "
            .concat(h[1], ",")
            .concat(h[1], ",0,0,")
            .concat(
              p,
              `,
        `,
            )
            .concat(t + n, ",")
            .concat(r + c * h[1])),
        (v += "L ".concat(t + n, ",").concat(r + a - c * h[2])),
        h[2] > 0 &&
          (v += "A "
            .concat(h[2], ",")
            .concat(h[2], ",0,0,")
            .concat(
              p,
              `,
        `,
            )
            .concat(t + n - f * h[2], ",")
            .concat(r + a)),
        (v += "L ".concat(t + f * h[3], ",").concat(r + a)),
        h[3] > 0 &&
          (v += "A "
            .concat(h[3], ",")
            .concat(h[3], ",0,0,")
            .concat(
              p,
              `,
        `,
            )
            .concat(t, ",")
            .concat(r + a - c * h[3])),
        (v += "Z"));
    } else if (l > 0 && u === +u && u > 0) {
      var _ = Math.min(l, u);
      v = "M "
        .concat(t, ",")
        .concat(
          r + c * _,
          `
            A `,
        )
        .concat(_, ",")
        .concat(_, ",0,0,")
        .concat(p, ",")
        .concat(t + f * _, ",")
        .concat(
          r,
          `
            L `,
        )
        .concat(t + n - f * _, ",")
        .concat(
          r,
          `
            A `,
        )
        .concat(_, ",")
        .concat(_, ",0,0,")
        .concat(p, ",")
        .concat(t + n, ",")
        .concat(
          r + c * _,
          `
            L `,
        )
        .concat(t + n, ",")
        .concat(
          r + a - c * _,
          `
            A `,
        )
        .concat(_, ",")
        .concat(_, ",0,0,")
        .concat(p, ",")
        .concat(t + n - f * _, ",")
        .concat(
          r + a,
          `
            L `,
        )
        .concat(t + f * _, ",")
        .concat(
          r + a,
          `
            A `,
        )
        .concat(_, ",")
        .concat(_, ",0,0,")
        .concat(p, ",")
        .concat(t, ",")
        .concat(r + a - c * _, " Z");
    } else
      v = "M "
        .concat(t, ",")
        .concat(r, " h ")
        .concat(n, " v ")
        .concat(a, " h ")
        .concat(-n, " Z");
    return v;
  },
  VF = function (t, r) {
    if (!t || !r) return !1;
    var n = t.x,
      a = t.y,
      u = r.x,
      l = r.y,
      c = r.width,
      f = r.height;
    if (Math.abs(c) > 0 && Math.abs(f) > 0) {
      var p = Math.min(u, u + c),
        v = Math.max(u, u + c),
        h = Math.min(l, l + f),
        m = Math.max(l, l + f);
      return n >= p && n <= v && a >= h && a <= m;
    }
    return !1;
  },
  GF = {
    x: 0,
    y: 0,
    width: 0,
    height: 0,
    radius: 0,
    isAnimationActive: !1,
    isUpdateAnimationActive: !1,
    animationBegin: 0,
    animationDuration: 1500,
    animationEasing: "ease",
  },
  Tg = function (t) {
    var r = hP(hP({}, GF), t),
      n = oe.useRef(),
      a = oe.useState(-1),
      u = LF(a, 2),
      l = u[0],
      c = u[1];
    oe.useEffect(function () {
      if (n.current && n.current.getTotalLength)
        try {
          var j = n.current.getTotalLength();
          j && c(j);
        } catch {}
    }, []);
    var f = r.x,
      p = r.y,
      v = r.width,
      h = r.height,
      m = r.radius,
      x = r.className,
      _ = r.animationEasing,
      w = r.animationDuration,
      b = r.animationBegin,
      A = r.isAnimationActive,
      E = r.isUpdateAnimationActive;
    if (f !== +f || p !== +p || v !== +v || h !== +h || v === 0 || h === 0)
      return null;
    var T = Ne("recharts-rectangle", x);
    return E
      ? D.createElement(
          rn,
          {
            canBegin: l > 0,
            from: { width: v, height: h, x: f, y: p },
            to: { width: v, height: h, x: f, y: p },
            duration: w,
            animationEasing: _,
            isActive: E,
          },
          function (j) {
            var S = j.width,
              O = j.height,
              k = j.x,
              M = j.y;
            return D.createElement(
              rn,
              {
                canBegin: l > 0,
                from: "0px ".concat(l === -1 ? 1 : l, "px"),
                to: "".concat(l, "px 0px"),
                attributeName: "strokeDasharray",
                begin: b,
                duration: w,
                isActive: A,
                easing: _,
              },
              D.createElement(
                "path",
                Es({}, je(r, !0), {
                  className: T,
                  d: vP(k, M, S, O, m),
                  ref: n,
                }),
              ),
            );
          },
        )
      : D.createElement(
          "path",
          Es({}, je(r, !0), { className: T, d: vP(f, p, v, h, m) }),
        );
  };
function dm() {
  return (
    (dm = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    dm.apply(this, arguments)
  );
}
var jg = function (t) {
  var r = t.cx,
    n = t.cy,
    a = t.r,
    u = t.className,
    l = Ne("recharts-dot", u);
  return r === +r && n === +n && a === +a
    ? oe.createElement(
        "circle",
        dm({}, je(t, !1), Gl(t), { className: l, cx: r, cy: n, r: a }),
      )
    : null;
};
function ou(e) {
  "@babel/helpers - typeof";
  return (
    (ou =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    ou(e)
  );
}
var KF = ["x", "y", "top", "left", "width", "height", "className"];
function pm() {
  return (
    (pm = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    pm.apply(this, arguments)
  );
}
function yP(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (a) {
        return Object.getOwnPropertyDescriptor(e, a).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function XF(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? yP(Object(r), !0).forEach(function (n) {
          YF(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : yP(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function YF(e, t, r) {
  return (
    (t = QF(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function QF(e) {
  var t = ZF(e, "string");
  return ou(t) == "symbol" ? t : t + "";
}
function ZF(e, t) {
  if (ou(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (ou(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function JF(e, t) {
  if (e == null) return {};
  var r = ez(e, t),
    n,
    a;
  if (Object.getOwnPropertySymbols) {
    var u = Object.getOwnPropertySymbols(e);
    for (a = 0; a < u.length; a++)
      ((n = u[a]),
        !(t.indexOf(n) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, n) &&
          (r[n] = e[n]));
  }
  return r;
}
function ez(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
var tz = function (t, r, n, a, u, l) {
    return "M"
      .concat(t, ",")
      .concat(u, "v")
      .concat(a, "M")
      .concat(l, ",")
      .concat(r, "h")
      .concat(n);
  },
  rz = function (t) {
    var r = t.x,
      n = r === void 0 ? 0 : r,
      a = t.y,
      u = a === void 0 ? 0 : a,
      l = t.top,
      c = l === void 0 ? 0 : l,
      f = t.left,
      p = f === void 0 ? 0 : f,
      v = t.width,
      h = v === void 0 ? 0 : v,
      m = t.height,
      x = m === void 0 ? 0 : m,
      _ = t.className,
      w = JF(t, KF),
      b = XF({ x: n, y: u, top: c, left: p, width: h, height: x }, w);
    return !le(n) || !le(u) || !le(h) || !le(x) || !le(c) || !le(p)
      ? null
      : D.createElement(
          "path",
          pm({}, je(b, !0), {
            className: Ne("recharts-cross", _),
            d: tz(n, u, h, x, c, p),
          }),
        );
  },
  Gv,
  mP;
function nz() {
  if (mP) return Gv;
  mP = 1;
  var e = aE(),
    t = e(Object.getPrototypeOf, Object);
  return ((Gv = t), Gv);
}
var Kv, gP;
function iz() {
  if (gP) return Kv;
  gP = 1;
  var e = nn(),
    t = nz(),
    r = an(),
    n = "[object Object]",
    a = Function.prototype,
    u = Object.prototype,
    l = a.toString,
    c = u.hasOwnProperty,
    f = l.call(Object);
  function p(v) {
    if (!r(v) || e(v) != n) return !1;
    var h = t(v);
    if (h === null) return !0;
    var m = c.call(h, "constructor") && h.constructor;
    return typeof m == "function" && m instanceof m && l.call(m) == f;
  }
  return ((Kv = p), Kv);
}
var az = iz();
const oz = qe(az);
var Xv, bP;
function uz() {
  if (bP) return Xv;
  bP = 1;
  var e = nn(),
    t = an(),
    r = "[object Boolean]";
  function n(a) {
    return a === !0 || a === !1 || (t(a) && e(a) == r);
  }
  return ((Xv = n), Xv);
}
var lz = uz();
const sz = qe(lz);
function uu(e) {
  "@babel/helpers - typeof";
  return (
    (uu =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    uu(e)
  );
}
function Ts() {
  return (
    (Ts = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    Ts.apply(this, arguments)
  );
}
function cz(e, t) {
  return hz(e) || pz(e, t) || dz(e, t) || fz();
}
function fz() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function dz(e, t) {
  if (e) {
    if (typeof e == "string") return xP(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (r === "Object" && e.constructor && (r = e.constructor.name),
      r === "Map" || r === "Set")
    )
      return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))
      return xP(e, t);
  }
}
function xP(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function pz(e, t) {
  var r =
    e == null
      ? null
      : (typeof Symbol < "u" && e[Symbol.iterator]) || e["@@iterator"];
  if (r != null) {
    var n,
      a,
      u,
      l,
      c = [],
      f = !0,
      p = !1;
    try {
      if (((u = (r = r.call(e)).next), t !== 0))
        for (
          ;
          !(f = (n = u.call(r)).done) && (c.push(n.value), c.length !== t);
          f = !0
        );
    } catch (v) {
      ((p = !0), (a = v));
    } finally {
      try {
        if (!f && r.return != null && ((l = r.return()), Object(l) !== l))
          return;
      } finally {
        if (p) throw a;
      }
    }
    return c;
  }
}
function hz(e) {
  if (Array.isArray(e)) return e;
}
function wP(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (a) {
        return Object.getOwnPropertyDescriptor(e, a).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function _P(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? wP(Object(r), !0).forEach(function (n) {
          vz(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : wP(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function vz(e, t, r) {
  return (
    (t = yz(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function yz(e) {
  var t = mz(e, "string");
  return uu(t) == "symbol" ? t : t + "";
}
function mz(e, t) {
  if (uu(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (uu(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var SP = function (t, r, n, a, u) {
    var l = n - a,
      c;
    return (
      (c = "M ".concat(t, ",").concat(r)),
      (c += "L ".concat(t + n, ",").concat(r)),
      (c += "L ".concat(t + n - l / 2, ",").concat(r + u)),
      (c += "L ".concat(t + n - l / 2 - a, ",").concat(r + u)),
      (c += "L ".concat(t, ",").concat(r, " Z")),
      c
    );
  },
  gz = {
    x: 0,
    y: 0,
    upperWidth: 0,
    lowerWidth: 0,
    height: 0,
    isUpdateAnimationActive: !1,
    animationBegin: 0,
    animationDuration: 1500,
    animationEasing: "ease",
  },
  bz = function (t) {
    var r = _P(_P({}, gz), t),
      n = oe.useRef(),
      a = oe.useState(-1),
      u = cz(a, 2),
      l = u[0],
      c = u[1];
    oe.useEffect(function () {
      if (n.current && n.current.getTotalLength)
        try {
          var T = n.current.getTotalLength();
          T && c(T);
        } catch {}
    }, []);
    var f = r.x,
      p = r.y,
      v = r.upperWidth,
      h = r.lowerWidth,
      m = r.height,
      x = r.className,
      _ = r.animationEasing,
      w = r.animationDuration,
      b = r.animationBegin,
      A = r.isUpdateAnimationActive;
    if (
      f !== +f ||
      p !== +p ||
      v !== +v ||
      h !== +h ||
      m !== +m ||
      (v === 0 && h === 0) ||
      m === 0
    )
      return null;
    var E = Ne("recharts-trapezoid", x);
    return A
      ? D.createElement(
          rn,
          {
            canBegin: l > 0,
            from: { upperWidth: 0, lowerWidth: 0, height: m, x: f, y: p },
            to: { upperWidth: v, lowerWidth: h, height: m, x: f, y: p },
            duration: w,
            animationEasing: _,
            isActive: A,
          },
          function (T) {
            var j = T.upperWidth,
              S = T.lowerWidth,
              O = T.height,
              k = T.x,
              M = T.y;
            return D.createElement(
              rn,
              {
                canBegin: l > 0,
                from: "0px ".concat(l === -1 ? 1 : l, "px"),
                to: "".concat(l, "px 0px"),
                attributeName: "strokeDasharray",
                begin: b,
                duration: w,
                easing: _,
              },
              D.createElement(
                "path",
                Ts({}, je(r, !0), {
                  className: E,
                  d: SP(k, M, j, S, O),
                  ref: n,
                }),
              ),
            );
          },
        )
      : D.createElement(
          "g",
          null,
          D.createElement(
            "path",
            Ts({}, je(r, !0), { className: E, d: SP(f, p, v, h, m) }),
          ),
        );
  },
  xz = [
    "option",
    "shapeType",
    "propTransformer",
    "activeClassName",
    "isActive",
  ];
function lu(e) {
  "@babel/helpers - typeof";
  return (
    (lu =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    lu(e)
  );
}
function wz(e, t) {
  if (e == null) return {};
  var r = _z(e, t),
    n,
    a;
  if (Object.getOwnPropertySymbols) {
    var u = Object.getOwnPropertySymbols(e);
    for (a = 0; a < u.length; a++)
      ((n = u[a]),
        !(t.indexOf(n) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, n) &&
          (r[n] = e[n]));
  }
  return r;
}
function _z(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
function OP(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (a) {
        return Object.getOwnPropertyDescriptor(e, a).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function js(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? OP(Object(r), !0).forEach(function (n) {
          Sz(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : OP(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function Sz(e, t, r) {
  return (
    (t = Oz(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function Oz(e) {
  var t = Pz(e, "string");
  return lu(t) == "symbol" ? t : t + "";
}
function Pz(e, t) {
  if (lu(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (lu(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function Az(e, t) {
  return js(js({}, t), e);
}
function Ez(e, t) {
  return e === "symbols";
}
function PP(e) {
  var t = e.shapeType,
    r = e.elementProps;
  switch (t) {
    case "rectangle":
      return D.createElement(Tg, r);
    case "trapezoid":
      return D.createElement(bz, r);
    case "sector":
      return D.createElement(kT, r);
    case "symbols":
      if (Ez(t)) return D.createElement(Gm, r);
      break;
    default:
      return null;
  }
}
function Tz(e) {
  return oe.isValidElement(e) ? e.props : e;
}
function jz(e) {
  var t = e.option,
    r = e.shapeType,
    n = e.propTransformer,
    a = n === void 0 ? Az : n,
    u = e.activeClassName,
    l = u === void 0 ? "recharts-active-shape" : u,
    c = e.isActive,
    f = wz(e, xz),
    p;
  if (oe.isValidElement(t)) p = oe.cloneElement(t, js(js({}, f), Tz(t)));
  else if (Ae(t)) p = t(f);
  else if (oz(t) && !sz(t)) {
    var v = a(t, f);
    p = D.createElement(PP, { shapeType: r, elementProps: v });
  } else {
    var h = f;
    p = D.createElement(PP, { shapeType: r, elementProps: h });
  }
  return c ? D.createElement(Ze, { className: l }, p) : p;
}
function dc(e, t) {
  return t != null && "trapezoids" in e.props;
}
function pc(e, t) {
  return t != null && "sectors" in e.props;
}
function su(e, t) {
  return t != null && "points" in e.props;
}
function kz(e, t) {
  var r,
    n,
    a =
      e.x ===
        (t == null || (r = t.labelViewBox) === null || r === void 0
          ? void 0
          : r.x) || e.x === t.x,
    u =
      e.y ===
        (t == null || (n = t.labelViewBox) === null || n === void 0
          ? void 0
          : n.y) || e.y === t.y;
  return a && u;
}
function Cz(e, t) {
  var r = e.endAngle === t.endAngle,
    n = e.startAngle === t.startAngle;
  return r && n;
}
function Mz(e, t) {
  var r = e.x === t.x,
    n = e.y === t.y,
    a = e.z === t.z;
  return r && n && a;
}
function Iz(e, t) {
  var r;
  return (dc(e, t) ? (r = kz) : pc(e, t) ? (r = Cz) : su(e, t) && (r = Mz), r);
}
function Nz(e, t) {
  var r;
  return (
    dc(e, t)
      ? (r = "trapezoids")
      : pc(e, t)
        ? (r = "sectors")
        : su(e, t) && (r = "points"),
    r
  );
}
function $z(e, t) {
  if (dc(e, t)) {
    var r;
    return (r = t.tooltipPayload) === null ||
      r === void 0 ||
      (r = r[0]) === null ||
      r === void 0 ||
      (r = r.payload) === null ||
      r === void 0
      ? void 0
      : r.payload;
  }
  if (pc(e, t)) {
    var n;
    return (n = t.tooltipPayload) === null ||
      n === void 0 ||
      (n = n[0]) === null ||
      n === void 0 ||
      (n = n.payload) === null ||
      n === void 0
      ? void 0
      : n.payload;
  }
  return su(e, t) ? t.payload : {};
}
function Rz(e) {
  var t = e.activeTooltipItem,
    r = e.graphicalItem,
    n = e.itemData,
    a = Nz(r, t),
    u = $z(r, t),
    l = n.filter(function (f, p) {
      var v = Vo(u, f),
        h = r.props[a].filter(function (_) {
          var w = Iz(r, t);
          return w(_, t);
        }),
        m = r.props[a].indexOf(h[h.length - 1]),
        x = p === m;
      return v && x;
    }),
    c = n.indexOf(l[l.length - 1]);
  return c;
}
var Yv, AP;
function Dz() {
  if (AP) return Yv;
  AP = 1;
  var e = Math.ceil,
    t = Math.max;
  function r(n, a, u, l) {
    for (var c = -1, f = t(e((a - n) / (u || 1)), 0), p = Array(f); f--; )
      ((p[l ? f : ++c] = n), (n += u));
    return p;
  }
  return ((Yv = r), Yv);
}
var Qv, EP;
function LT() {
  if (EP) return Qv;
  EP = 1;
  var e = wE(),
    t = 1 / 0,
    r = 17976931348623157e292;
  function n(a) {
    if (!a) return a === 0 ? a : 0;
    if (((a = e(a)), a === t || a === -t)) {
      var u = a < 0 ? -1 : 1;
      return u * r;
    }
    return a === a ? a : 0;
  }
  return ((Qv = n), Qv);
}
var Zv, TP;
function Lz() {
  if (TP) return Zv;
  TP = 1;
  var e = Dz(),
    t = tc(),
    r = LT();
  function n(a) {
    return function (u, l, c) {
      return (
        c && typeof c != "number" && t(u, l, c) && (l = c = void 0),
        (u = r(u)),
        l === void 0 ? ((l = u), (u = 0)) : (l = r(l)),
        (c = c === void 0 ? (u < l ? 1 : -1) : r(c)),
        e(u, l, c, a)
      );
    };
  }
  return ((Zv = n), Zv);
}
var Jv, jP;
function Bz() {
  if (jP) return Jv;
  jP = 1;
  var e = Lz(),
    t = e();
  return ((Jv = t), Jv);
}
var qz = Bz();
const ks = qe(qz);
function cu(e) {
  "@babel/helpers - typeof";
  return (
    (cu =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    cu(e)
  );
}
function kP(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (a) {
        return Object.getOwnPropertyDescriptor(e, a).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function CP(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? kP(Object(r), !0).forEach(function (n) {
          BT(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : kP(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function BT(e, t, r) {
  return (
    (t = Fz(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function Fz(e) {
  var t = zz(e, "string");
  return cu(t) == "symbol" ? t : t + "";
}
function zz(e, t) {
  if (cu(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (cu(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var Uz = ["Webkit", "Moz", "O", "ms"],
  Wz = function (t, r) {
    var n = t.replace(/(\w)/, function (u) {
        return u.toUpperCase();
      }),
      a = Uz.reduce(function (u, l) {
        return CP(CP({}, u), {}, BT({}, l + n, r));
      }, {});
    return ((a[t] = r), a);
  };
function sa(e) {
  "@babel/helpers - typeof";
  return (
    (sa =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    sa(e)
  );
}
function Cs() {
  return (
    (Cs = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    Cs.apply(this, arguments)
  );
}
function MP(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (a) {
        return Object.getOwnPropertyDescriptor(e, a).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function ey(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? MP(Object(r), !0).forEach(function (n) {
          Gt(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : MP(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function Hz(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function IP(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    ((n.enumerable = n.enumerable || !1),
      (n.configurable = !0),
      "value" in n && (n.writable = !0),
      Object.defineProperty(e, FT(n.key), n));
  }
}
function Vz(e, t, r) {
  return (
    t && IP(e.prototype, t),
    r && IP(e, r),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function Gz(e, t, r) {
  return (
    (t = Ms(t)),
    Kz(
      e,
      qT() ? Reflect.construct(t, r || [], Ms(e).constructor) : t.apply(e, r),
    )
  );
}
function Kz(e, t) {
  if (t && (sa(t) === "object" || typeof t == "function")) return t;
  if (t !== void 0)
    throw new TypeError(
      "Derived constructors may only return object or undefined",
    );
  return Xz(e);
}
function Xz(e) {
  if (e === void 0)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called",
    );
  return e;
}
function qT() {
  try {
    var e = !Boolean.prototype.valueOf.call(
      Reflect.construct(Boolean, [], function () {}),
    );
  } catch {}
  return (qT = function () {
    return !!e;
  })();
}
function Ms(e) {
  return (
    (Ms = Object.setPrototypeOf
      ? Object.getPrototypeOf.bind()
      : function (r) {
          return r.__proto__ || Object.getPrototypeOf(r);
        }),
    Ms(e)
  );
}
function Yz(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  ((e.prototype = Object.create(t && t.prototype, {
    constructor: { value: e, writable: !0, configurable: !0 },
  })),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    t && hm(e, t));
}
function hm(e, t) {
  return (
    (hm = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (n, a) {
          return ((n.__proto__ = a), n);
        }),
    hm(e, t)
  );
}
function Gt(e, t, r) {
  return (
    (t = FT(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function FT(e) {
  var t = Qz(e, "string");
  return sa(t) == "symbol" ? t : t + "";
}
function Qz(e, t) {
  if (sa(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (sa(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
var Zz = function (t) {
    var r = t.data,
      n = t.startIndex,
      a = t.endIndex,
      u = t.x,
      l = t.width,
      c = t.travellerWidth;
    if (!r || !r.length) return {};
    var f = r.length,
      p = Co()
        .domain(ks(0, f))
        .range([u, u + l - c]),
      v = p.domain().map(function (h) {
        return p(h);
      });
    return {
      isTextActive: !1,
      isSlideMoving: !1,
      isTravellerMoving: !1,
      isTravellerFocused: !1,
      startX: p(n),
      endX: p(a),
      scale: p,
      scaleValues: v,
    };
  },
  NP = function (t) {
    return t.changedTouches && !!t.changedTouches.length;
  },
  ca = (function (e) {
    function t(r) {
      var n;
      return (
        Hz(this, t),
        (n = Gz(this, t, [r])),
        Gt(n, "handleDrag", function (a) {
          (n.leaveTimer && (clearTimeout(n.leaveTimer), (n.leaveTimer = null)),
            n.state.isTravellerMoving
              ? n.handleTravellerMove(a)
              : n.state.isSlideMoving && n.handleSlideDrag(a));
        }),
        Gt(n, "handleTouchMove", function (a) {
          a.changedTouches != null &&
            a.changedTouches.length > 0 &&
            n.handleDrag(a.changedTouches[0]);
        }),
        Gt(n, "handleDragEnd", function () {
          (n.setState(
            { isTravellerMoving: !1, isSlideMoving: !1 },
            function () {
              var a = n.props,
                u = a.endIndex,
                l = a.onDragEnd,
                c = a.startIndex;
              l == null || l({ endIndex: u, startIndex: c });
            },
          ),
            n.detachDragEndListener());
        }),
        Gt(n, "handleLeaveWrapper", function () {
          (n.state.isTravellerMoving || n.state.isSlideMoving) &&
            (n.leaveTimer = window.setTimeout(
              n.handleDragEnd,
              n.props.leaveTimeOut,
            ));
        }),
        Gt(n, "handleEnterSlideOrTraveller", function () {
          n.setState({ isTextActive: !0 });
        }),
        Gt(n, "handleLeaveSlideOrTraveller", function () {
          n.setState({ isTextActive: !1 });
        }),
        Gt(n, "handleSlideDragStart", function (a) {
          var u = NP(a) ? a.changedTouches[0] : a;
          (n.setState({
            isTravellerMoving: !1,
            isSlideMoving: !0,
            slideMoveStartX: u.pageX,
          }),
            n.attachDragEndListener());
        }),
        (n.travellerDragStartHandlers = {
          startX: n.handleTravellerDragStart.bind(n, "startX"),
          endX: n.handleTravellerDragStart.bind(n, "endX"),
        }),
        (n.state = {}),
        n
      );
    }
    return (
      Yz(t, e),
      Vz(
        t,
        [
          {
            key: "componentWillUnmount",
            value: function () {
              (this.leaveTimer &&
                (clearTimeout(this.leaveTimer), (this.leaveTimer = null)),
                this.detachDragEndListener());
            },
          },
          {
            key: "getIndex",
            value: function (n) {
              var a = n.startX,
                u = n.endX,
                l = this.state.scaleValues,
                c = this.props,
                f = c.gap,
                p = c.data,
                v = p.length - 1,
                h = Math.min(a, u),
                m = Math.max(a, u),
                x = t.getIndexInRange(l, h),
                _ = t.getIndexInRange(l, m);
              return {
                startIndex: x - (x % f),
                endIndex: _ === v ? v : _ - (_ % f),
              };
            },
          },
          {
            key: "getTextOfTick",
            value: function (n) {
              var a = this.props,
                u = a.data,
                l = a.tickFormatter,
                c = a.dataKey,
                f = Yt(u[n], c, n);
              return Ae(l) ? l(f, n) : f;
            },
          },
          {
            key: "attachDragEndListener",
            value: function () {
              (window.addEventListener("mouseup", this.handleDragEnd, !0),
                window.addEventListener("touchend", this.handleDragEnd, !0),
                window.addEventListener("mousemove", this.handleDrag, !0));
            },
          },
          {
            key: "detachDragEndListener",
            value: function () {
              (window.removeEventListener("mouseup", this.handleDragEnd, !0),
                window.removeEventListener("touchend", this.handleDragEnd, !0),
                window.removeEventListener("mousemove", this.handleDrag, !0));
            },
          },
          {
            key: "handleSlideDrag",
            value: function (n) {
              var a = this.state,
                u = a.slideMoveStartX,
                l = a.startX,
                c = a.endX,
                f = this.props,
                p = f.x,
                v = f.width,
                h = f.travellerWidth,
                m = f.startIndex,
                x = f.endIndex,
                _ = f.onChange,
                w = n.pageX - u;
              w > 0
                ? (w = Math.min(w, p + v - h - c, p + v - h - l))
                : w < 0 && (w = Math.max(w, p - l, p - c));
              var b = this.getIndex({ startX: l + w, endX: c + w });
              ((b.startIndex !== m || b.endIndex !== x) && _ && _(b),
                this.setState({
                  startX: l + w,
                  endX: c + w,
                  slideMoveStartX: n.pageX,
                }));
            },
          },
          {
            key: "handleTravellerDragStart",
            value: function (n, a) {
              var u = NP(a) ? a.changedTouches[0] : a;
              (this.setState({
                isSlideMoving: !1,
                isTravellerMoving: !0,
                movingTravellerId: n,
                brushMoveStartX: u.pageX,
              }),
                this.attachDragEndListener());
            },
          },
          {
            key: "handleTravellerMove",
            value: function (n) {
              var a = this.state,
                u = a.brushMoveStartX,
                l = a.movingTravellerId,
                c = a.endX,
                f = a.startX,
                p = this.state[l],
                v = this.props,
                h = v.x,
                m = v.width,
                x = v.travellerWidth,
                _ = v.onChange,
                w = v.gap,
                b = v.data,
                A = { startX: this.state.startX, endX: this.state.endX },
                E = n.pageX - u;
              (E > 0
                ? (E = Math.min(E, h + m - x - p))
                : E < 0 && (E = Math.max(E, h - p)),
                (A[l] = p + E));
              var T = this.getIndex(A),
                j = T.startIndex,
                S = T.endIndex,
                O = function () {
                  var M = b.length - 1;
                  return (
                    (l === "startX" && (c > f ? j % w === 0 : S % w === 0)) ||
                    (c < f && S === M) ||
                    (l === "endX" && (c > f ? S % w === 0 : j % w === 0)) ||
                    (c > f && S === M)
                  );
                };
              this.setState(
                Gt(Gt({}, l, p + E), "brushMoveStartX", n.pageX),
                function () {
                  _ && O() && _(T);
                },
              );
            },
          },
          {
            key: "handleTravellerMoveKeyboard",
            value: function (n, a) {
              var u = this,
                l = this.state,
                c = l.scaleValues,
                f = l.startX,
                p = l.endX,
                v = this.state[a],
                h = c.indexOf(v);
              if (h !== -1) {
                var m = h + n;
                if (!(m === -1 || m >= c.length)) {
                  var x = c[m];
                  (a === "startX" && x >= p) ||
                    (a === "endX" && x <= f) ||
                    this.setState(Gt({}, a, x), function () {
                      u.props.onChange(
                        u.getIndex({
                          startX: u.state.startX,
                          endX: u.state.endX,
                        }),
                      );
                    });
                }
              }
            },
          },
          {
            key: "renderBackground",
            value: function () {
              var n = this.props,
                a = n.x,
                u = n.y,
                l = n.width,
                c = n.height,
                f = n.fill,
                p = n.stroke;
              return D.createElement("rect", {
                stroke: p,
                fill: f,
                x: a,
                y: u,
                width: l,
                height: c,
              });
            },
          },
          {
            key: "renderPanorama",
            value: function () {
              var n = this.props,
                a = n.x,
                u = n.y,
                l = n.width,
                c = n.height,
                f = n.data,
                p = n.children,
                v = n.padding,
                h = oe.Children.only(p);
              return h
                ? D.cloneElement(h, {
                    x: a,
                    y: u,
                    width: l,
                    height: c,
                    margin: v,
                    compact: !0,
                    data: f,
                  })
                : null;
            },
          },
          {
            key: "renderTravellerLayer",
            value: function (n, a) {
              var u,
                l,
                c = this,
                f = this.props,
                p = f.y,
                v = f.travellerWidth,
                h = f.height,
                m = f.traveller,
                x = f.ariaLabel,
                _ = f.data,
                w = f.startIndex,
                b = f.endIndex,
                A = Math.max(n, this.props.x),
                E = ey(
                  ey({}, je(this.props, !1)),
                  {},
                  { x: A, y: p, width: v, height: h },
                ),
                T =
                  x ||
                  "Min value: "
                    .concat(
                      (u = _[w]) === null || u === void 0 ? void 0 : u.name,
                      ", Max value: ",
                    )
                    .concat(
                      (l = _[b]) === null || l === void 0 ? void 0 : l.name,
                    );
              return D.createElement(
                Ze,
                {
                  tabIndex: 0,
                  role: "slider",
                  "aria-label": T,
                  "aria-valuenow": n,
                  className: "recharts-brush-traveller",
                  onMouseEnter: this.handleEnterSlideOrTraveller,
                  onMouseLeave: this.handleLeaveSlideOrTraveller,
                  onMouseDown: this.travellerDragStartHandlers[a],
                  onTouchStart: this.travellerDragStartHandlers[a],
                  onKeyDown: function (S) {
                    ["ArrowLeft", "ArrowRight"].includes(S.key) &&
                      (S.preventDefault(),
                      S.stopPropagation(),
                      c.handleTravellerMoveKeyboard(
                        S.key === "ArrowRight" ? 1 : -1,
                        a,
                      ));
                  },
                  onFocus: function () {
                    c.setState({ isTravellerFocused: !0 });
                  },
                  onBlur: function () {
                    c.setState({ isTravellerFocused: !1 });
                  },
                  style: { cursor: "col-resize" },
                },
                t.renderTraveller(m, E),
              );
            },
          },
          {
            key: "renderSlide",
            value: function (n, a) {
              var u = this.props,
                l = u.y,
                c = u.height,
                f = u.stroke,
                p = u.travellerWidth,
                v = Math.min(n, a) + p,
                h = Math.max(Math.abs(a - n) - p, 0);
              return D.createElement("rect", {
                className: "recharts-brush-slide",
                onMouseEnter: this.handleEnterSlideOrTraveller,
                onMouseLeave: this.handleLeaveSlideOrTraveller,
                onMouseDown: this.handleSlideDragStart,
                onTouchStart: this.handleSlideDragStart,
                style: { cursor: "move" },
                stroke: "none",
                fill: f,
                fillOpacity: 0.2,
                x: v,
                y: l,
                width: h,
                height: c,
              });
            },
          },
          {
            key: "renderText",
            value: function () {
              var n = this.props,
                a = n.startIndex,
                u = n.endIndex,
                l = n.y,
                c = n.height,
                f = n.travellerWidth,
                p = n.stroke,
                v = this.state,
                h = v.startX,
                m = v.endX,
                x = 5,
                _ = { pointerEvents: "none", fill: p };
              return D.createElement(
                Ze,
                { className: "recharts-brush-texts" },
                D.createElement(
                  as,
                  Cs(
                    {
                      textAnchor: "end",
                      verticalAnchor: "middle",
                      x: Math.min(h, m) - x,
                      y: l + c / 2,
                    },
                    _,
                  ),
                  this.getTextOfTick(a),
                ),
                D.createElement(
                  as,
                  Cs(
                    {
                      textAnchor: "start",
                      verticalAnchor: "middle",
                      x: Math.max(h, m) + f + x,
                      y: l + c / 2,
                    },
                    _,
                  ),
                  this.getTextOfTick(u),
                ),
              );
            },
          },
          {
            key: "render",
            value: function () {
              var n = this.props,
                a = n.data,
                u = n.className,
                l = n.children,
                c = n.x,
                f = n.y,
                p = n.width,
                v = n.height,
                h = n.alwaysShowText,
                m = this.state,
                x = m.startX,
                _ = m.endX,
                w = m.isTextActive,
                b = m.isSlideMoving,
                A = m.isTravellerMoving,
                E = m.isTravellerFocused;
              if (
                !a ||
                !a.length ||
                !le(c) ||
                !le(f) ||
                !le(p) ||
                !le(v) ||
                p <= 0 ||
                v <= 0
              )
                return null;
              var T = Ne("recharts-brush", u),
                j = D.Children.count(l) === 1,
                S = Wz("userSelect", "none");
              return D.createElement(
                Ze,
                {
                  className: T,
                  onMouseLeave: this.handleLeaveWrapper,
                  onTouchMove: this.handleTouchMove,
                  style: S,
                },
                this.renderBackground(),
                j && this.renderPanorama(),
                this.renderSlide(x, _),
                this.renderTravellerLayer(x, "startX"),
                this.renderTravellerLayer(_, "endX"),
                (w || b || A || E || h) && this.renderText(),
              );
            },
          },
        ],
        [
          {
            key: "renderDefaultTraveller",
            value: function (n) {
              var a = n.x,
                u = n.y,
                l = n.width,
                c = n.height,
                f = n.stroke,
                p = Math.floor(u + c / 2) - 1;
              return D.createElement(
                D.Fragment,
                null,
                D.createElement("rect", {
                  x: a,
                  y: u,
                  width: l,
                  height: c,
                  fill: f,
                  stroke: "none",
                }),
                D.createElement("line", {
                  x1: a + 1,
                  y1: p,
                  x2: a + l - 1,
                  y2: p,
                  fill: "none",
                  stroke: "#fff",
                }),
                D.createElement("line", {
                  x1: a + 1,
                  y1: p + 2,
                  x2: a + l - 1,
                  y2: p + 2,
                  fill: "none",
                  stroke: "#fff",
                }),
              );
            },
          },
          {
            key: "renderTraveller",
            value: function (n, a) {
              var u;
              return (
                D.isValidElement(n)
                  ? (u = D.cloneElement(n, a))
                  : Ae(n)
                    ? (u = n(a))
                    : (u = t.renderDefaultTraveller(a)),
                u
              );
            },
          },
          {
            key: "getDerivedStateFromProps",
            value: function (n, a) {
              var u = n.data,
                l = n.width,
                c = n.x,
                f = n.travellerWidth,
                p = n.updateId,
                v = n.startIndex,
                h = n.endIndex;
              if (u !== a.prevData || p !== a.prevUpdateId)
                return ey(
                  {
                    prevData: u,
                    prevTravellerWidth: f,
                    prevUpdateId: p,
                    prevX: c,
                    prevWidth: l,
                  },
                  u && u.length
                    ? Zz({
                        data: u,
                        width: l,
                        x: c,
                        travellerWidth: f,
                        startIndex: v,
                        endIndex: h,
                      })
                    : { scale: null, scaleValues: null },
                );
              if (
                a.scale &&
                (l !== a.prevWidth ||
                  c !== a.prevX ||
                  f !== a.prevTravellerWidth)
              ) {
                a.scale.range([c, c + l - f]);
                var m = a.scale.domain().map(function (x) {
                  return a.scale(x);
                });
                return {
                  prevData: u,
                  prevTravellerWidth: f,
                  prevUpdateId: p,
                  prevX: c,
                  prevWidth: l,
                  startX: a.scale(n.startIndex),
                  endX: a.scale(n.endIndex),
                  scaleValues: m,
                };
              }
              return null;
            },
          },
          {
            key: "getIndexInRange",
            value: function (n, a) {
              for (var u = n.length, l = 0, c = u - 1; c - l > 1; ) {
                var f = Math.floor((l + c) / 2);
                n[f] > a ? (c = f) : (l = f);
              }
              return a >= n[c] ? c : l;
            },
          },
        ],
      )
    );
  })(oe.PureComponent);
Gt(ca, "displayName", "Brush");
Gt(ca, "defaultProps", {
  height: 40,
  travellerWidth: 5,
  gap: 1,
  fill: "#fff",
  stroke: "#666",
  padding: { top: 1, right: 1, bottom: 1, left: 1 },
  leaveTimeOut: 1e3,
  alwaysShowText: !1,
});
var ty, $P;
function Jz() {
  if ($P) return ty;
  $P = 1;
  var e = eg();
  function t(r, n) {
    var a;
    return (
      e(r, function (u, l, c) {
        return ((a = n(u, l, c)), !a);
      }),
      !!a
    );
  }
  return ((ty = t), ty);
}
var ry, RP;
function e8() {
  if (RP) return ry;
  RP = 1;
  var e = ZA(),
    t = $n(),
    r = Jz(),
    n = zt(),
    a = tc();
  function u(l, c, f) {
    var p = n(l) ? e : r;
    return (f && a(l, c, f) && (c = void 0), p(l, t(c, 3)));
  }
  return ((ry = u), ry);
}
var t8 = e8();
const r8 = qe(t8);
var Dr = function (t, r) {
    var n = t.alwaysShow,
      a = t.ifOverflow;
    return (n && (a = "extendDomain"), a === r);
  },
  ny,
  DP;
function n8() {
  if (DP) return ny;
  DP = 1;
  var e = yE();
  function t(r, n, a) {
    n == "__proto__" && e
      ? e(r, n, { configurable: !0, enumerable: !0, value: a, writable: !0 })
      : (r[n] = a);
  }
  return ((ny = t), ny);
}
var iy, LP;
function i8() {
  if (LP) return iy;
  LP = 1;
  var e = n8(),
    t = hE(),
    r = $n();
  function n(a, u) {
    var l = {};
    return (
      (u = r(u, 3)),
      t(a, function (c, f, p) {
        e(l, f, u(c, f, p));
      }),
      l
    );
  }
  return ((iy = n), iy);
}
var a8 = i8();
const o8 = qe(a8);
var ay, BP;
function u8() {
  if (BP) return ay;
  BP = 1;
  function e(t, r) {
    for (var n = -1, a = t == null ? 0 : t.length; ++n < a; )
      if (!r(t[n], n, t)) return !1;
    return !0;
  }
  return ((ay = e), ay);
}
var oy, qP;
function l8() {
  if (qP) return oy;
  qP = 1;
  var e = eg();
  function t(r, n) {
    var a = !0;
    return (
      e(r, function (u, l, c) {
        return ((a = !!n(u, l, c)), a);
      }),
      a
    );
  }
  return ((oy = t), oy);
}
var uy, FP;
function s8() {
  if (FP) return uy;
  FP = 1;
  var e = u8(),
    t = l8(),
    r = $n(),
    n = zt(),
    a = tc();
  function u(l, c, f) {
    var p = n(l) ? e : t;
    return (f && a(l, c, f) && (c = void 0), p(l, r(c, 3)));
  }
  return ((uy = u), uy);
}
var c8 = s8();
const zT = qe(c8);
var f8 = ["x", "y"];
function fu(e) {
  "@babel/helpers - typeof";
  return (
    (fu =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    fu(e)
  );
}
function vm() {
  return (
    (vm = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    vm.apply(this, arguments)
  );
}
function zP(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (a) {
        return Object.getOwnPropertyDescriptor(e, a).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function Ao(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? zP(Object(r), !0).forEach(function (n) {
          d8(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : zP(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function d8(e, t, r) {
  return (
    (t = p8(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function p8(e) {
  var t = h8(e, "string");
  return fu(t) == "symbol" ? t : t + "";
}
function h8(e, t) {
  if (fu(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (fu(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function v8(e, t) {
  if (e == null) return {};
  var r = y8(e, t),
    n,
    a;
  if (Object.getOwnPropertySymbols) {
    var u = Object.getOwnPropertySymbols(e);
    for (a = 0; a < u.length; a++)
      ((n = u[a]),
        !(t.indexOf(n) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, n) &&
          (r[n] = e[n]));
  }
  return r;
}
function y8(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
function m8(e, t) {
  var r = e.x,
    n = e.y,
    a = v8(e, f8),
    u = "".concat(r),
    l = parseInt(u, 10),
    c = "".concat(n),
    f = parseInt(c, 10),
    p = "".concat(t.height || a.height),
    v = parseInt(p, 10),
    h = "".concat(t.width || a.width),
    m = parseInt(h, 10);
  return Ao(
    Ao(Ao(Ao(Ao({}, t), a), l ? { x: l } : {}), f ? { y: f } : {}),
    {},
    { height: v, width: m, name: t.name, radius: t.radius },
  );
}
function UP(e) {
  return D.createElement(
    jz,
    vm(
      {
        shapeType: "rectangle",
        propTransformer: m8,
        activeClassName: "recharts-active-bar",
      },
      e,
    ),
  );
}
var g8 = function (t) {
    var r = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0;
    return function (n, a) {
      if (typeof t == "number") return t;
      var u = le(n) || CM(n);
      return u ? t(n, a) : (u || fi(), r);
    };
  },
  b8 = ["value", "background"],
  UT;
function fa(e) {
  "@babel/helpers - typeof";
  return (
    (fa =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    fa(e)
  );
}
function x8(e, t) {
  if (e == null) return {};
  var r = w8(e, t),
    n,
    a;
  if (Object.getOwnPropertySymbols) {
    var u = Object.getOwnPropertySymbols(e);
    for (a = 0; a < u.length; a++)
      ((n = u[a]),
        !(t.indexOf(n) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, n) &&
          (r[n] = e[n]));
  }
  return r;
}
function w8(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
function Is() {
  return (
    (Is = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    Is.apply(this, arguments)
  );
}
function WP(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (a) {
        return Object.getOwnPropertyDescriptor(e, a).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function ot(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? WP(Object(r), !0).forEach(function (n) {
          kn(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : WP(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function _8(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function HP(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    ((n.enumerable = n.enumerable || !1),
      (n.configurable = !0),
      "value" in n && (n.writable = !0),
      Object.defineProperty(e, HT(n.key), n));
  }
}
function S8(e, t, r) {
  return (
    t && HP(e.prototype, t),
    r && HP(e, r),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function O8(e, t, r) {
  return (
    (t = Ns(t)),
    P8(
      e,
      WT() ? Reflect.construct(t, r || [], Ns(e).constructor) : t.apply(e, r),
    )
  );
}
function P8(e, t) {
  if (t && (fa(t) === "object" || typeof t == "function")) return t;
  if (t !== void 0)
    throw new TypeError(
      "Derived constructors may only return object or undefined",
    );
  return A8(e);
}
function A8(e) {
  if (e === void 0)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called",
    );
  return e;
}
function WT() {
  try {
    var e = !Boolean.prototype.valueOf.call(
      Reflect.construct(Boolean, [], function () {}),
    );
  } catch {}
  return (WT = function () {
    return !!e;
  })();
}
function Ns(e) {
  return (
    (Ns = Object.setPrototypeOf
      ? Object.getPrototypeOf.bind()
      : function (r) {
          return r.__proto__ || Object.getPrototypeOf(r);
        }),
    Ns(e)
  );
}
function E8(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  ((e.prototype = Object.create(t && t.prototype, {
    constructor: { value: e, writable: !0, configurable: !0 },
  })),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    t && ym(e, t));
}
function ym(e, t) {
  return (
    (ym = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (n, a) {
          return ((n.__proto__ = a), n);
        }),
    ym(e, t)
  );
}
function kn(e, t, r) {
  return (
    (t = HT(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function HT(e) {
  var t = T8(e, "string");
  return fa(t) == "symbol" ? t : t + "";
}
function T8(e, t) {
  if (fa(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (fa(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
var Su = (function (e) {
  function t() {
    var r;
    _8(this, t);
    for (var n = arguments.length, a = new Array(n), u = 0; u < n; u++)
      a[u] = arguments[u];
    return (
      (r = O8(this, t, [].concat(a))),
      kn(r, "state", { isAnimationFinished: !1 }),
      kn(r, "id", mu("recharts-bar-")),
      kn(r, "handleAnimationEnd", function () {
        var l = r.props.onAnimationEnd;
        (r.setState({ isAnimationFinished: !0 }), l && l());
      }),
      kn(r, "handleAnimationStart", function () {
        var l = r.props.onAnimationStart;
        (r.setState({ isAnimationFinished: !1 }), l && l());
      }),
      r
    );
  }
  return (
    E8(t, e),
    S8(
      t,
      [
        {
          key: "renderRectanglesStatically",
          value: function (n) {
            var a = this,
              u = this.props,
              l = u.shape,
              c = u.dataKey,
              f = u.activeIndex,
              p = u.activeBar,
              v = je(this.props, !1);
            return (
              n &&
              n.map(function (h, m) {
                var x = m === f,
                  _ = x ? p : l,
                  w = ot(
                    ot(ot({}, v), h),
                    {},
                    {
                      isActive: x,
                      option: _,
                      index: m,
                      dataKey: c,
                      onAnimationStart: a.handleAnimationStart,
                      onAnimationEnd: a.handleAnimationEnd,
                    },
                  );
                return D.createElement(
                  Ze,
                  Is(
                    { className: "recharts-bar-rectangle" },
                    Kl(a.props, h, m),
                    {
                      key: "rectangle-"
                        .concat(h == null ? void 0 : h.x, "-")
                        .concat(h == null ? void 0 : h.y, "-")
                        .concat(h == null ? void 0 : h.value, "-")
                        .concat(m),
                    },
                  ),
                  D.createElement(UP, w),
                );
              })
            );
          },
        },
        {
          key: "renderRectanglesWithAnimation",
          value: function () {
            var n = this,
              a = this.props,
              u = a.data,
              l = a.layout,
              c = a.isAnimationActive,
              f = a.animationBegin,
              p = a.animationDuration,
              v = a.animationEasing,
              h = a.animationId,
              m = this.state.prevData;
            return D.createElement(
              rn,
              {
                begin: f,
                duration: p,
                isActive: c,
                easing: v,
                from: { t: 0 },
                to: { t: 1 },
                key: "bar-".concat(h),
                onAnimationEnd: this.handleAnimationEnd,
                onAnimationStart: this.handleAnimationStart,
              },
              function (x) {
                var _ = x.t,
                  w = u.map(function (b, A) {
                    var E = m && m[A];
                    if (E) {
                      var T = or(E.x, b.x),
                        j = or(E.y, b.y),
                        S = or(E.width, b.width),
                        O = or(E.height, b.height);
                      return ot(
                        ot({}, b),
                        {},
                        { x: T(_), y: j(_), width: S(_), height: O(_) },
                      );
                    }
                    if (l === "horizontal") {
                      var k = or(0, b.height),
                        M = k(_);
                      return ot(
                        ot({}, b),
                        {},
                        { y: b.y + b.height - M, height: M },
                      );
                    }
                    var $ = or(0, b.width),
                      V = $(_);
                    return ot(ot({}, b), {}, { width: V });
                  });
                return D.createElement(
                  Ze,
                  null,
                  n.renderRectanglesStatically(w),
                );
              },
            );
          },
        },
        {
          key: "renderRectangles",
          value: function () {
            var n = this.props,
              a = n.data,
              u = n.isAnimationActive,
              l = this.state.prevData;
            return u && a && a.length && (!l || !Vo(l, a))
              ? this.renderRectanglesWithAnimation()
              : this.renderRectanglesStatically(a);
          },
        },
        {
          key: "renderBackground",
          value: function () {
            var n = this,
              a = this.props,
              u = a.data,
              l = a.dataKey,
              c = a.activeIndex,
              f = je(this.props.background, !1);
            return u.map(function (p, v) {
              p.value;
              var h = p.background,
                m = x8(p, b8);
              if (!h) return null;
              var x = ot(
                ot(
                  ot(ot(ot({}, m), {}, { fill: "#eee" }, h), f),
                  Kl(n.props, p, v),
                ),
                {},
                {
                  onAnimationStart: n.handleAnimationStart,
                  onAnimationEnd: n.handleAnimationEnd,
                  dataKey: l,
                  index: v,
                  className: "recharts-bar-background-rectangle",
                },
              );
              return D.createElement(
                UP,
                Is(
                  {
                    key: "background-bar-".concat(v),
                    option: n.props.background,
                    isActive: v === c,
                  },
                  x,
                ),
              );
            });
          },
        },
        {
          key: "renderErrorBar",
          value: function (n, a) {
            if (this.props.isAnimationActive && !this.state.isAnimationFinished)
              return null;
            var u = this.props,
              l = u.data,
              c = u.xAxis,
              f = u.yAxis,
              p = u.layout,
              v = u.children,
              h = Or(v, fc);
            if (!h) return null;
            var m = p === "vertical" ? l[0].height / 2 : l[0].width / 2,
              x = function (b, A) {
                var E = Array.isArray(b.value) ? b.value[1] : b.value;
                return { x: b.x, y: b.y, value: E, errorVal: Yt(b, A) };
              },
              _ = { clipPath: n ? "url(#clipPath-".concat(a, ")") : null };
            return D.createElement(
              Ze,
              _,
              h.map(function (w) {
                return D.cloneElement(w, {
                  key: "error-bar-".concat(a, "-").concat(w.props.dataKey),
                  data: l,
                  xAxis: c,
                  yAxis: f,
                  layout: p,
                  offset: m,
                  dataPointFormatter: x,
                });
              }),
            );
          },
        },
        {
          key: "render",
          value: function () {
            var n = this.props,
              a = n.hide,
              u = n.data,
              l = n.className,
              c = n.xAxis,
              f = n.yAxis,
              p = n.left,
              v = n.top,
              h = n.width,
              m = n.height,
              x = n.isAnimationActive,
              _ = n.background,
              w = n.id;
            if (a || !u || !u.length) return null;
            var b = this.state.isAnimationFinished,
              A = Ne("recharts-bar", l),
              E = c && c.allowDataOverflow,
              T = f && f.allowDataOverflow,
              j = E || T,
              S = ke(w) ? this.id : w;
            return D.createElement(
              Ze,
              { className: A },
              E || T
                ? D.createElement(
                    "defs",
                    null,
                    D.createElement(
                      "clipPath",
                      { id: "clipPath-".concat(S) },
                      D.createElement("rect", {
                        x: E ? p : p - h / 2,
                        y: T ? v : v - m / 2,
                        width: E ? h : h * 2,
                        height: T ? m : m * 2,
                      }),
                    ),
                  )
                : null,
              D.createElement(
                Ze,
                {
                  className: "recharts-bar-rectangles",
                  clipPath: j ? "url(#clipPath-".concat(S, ")") : null,
                },
                _ ? this.renderBackground() : null,
                this.renderRectangles(),
              ),
              this.renderErrorBar(j, S),
              (!x || b) && In.renderCallByParent(this.props, u),
            );
          },
        },
      ],
      [
        {
          key: "getDerivedStateFromProps",
          value: function (n, a) {
            return n.animationId !== a.prevAnimationId
              ? {
                  prevAnimationId: n.animationId,
                  curData: n.data,
                  prevData: a.curData,
                }
              : n.data !== a.curData
                ? { curData: n.data }
                : null;
          },
        },
      ],
    )
  );
})(oe.PureComponent);
UT = Su;
kn(Su, "displayName", "Bar");
kn(Su, "defaultProps", {
  xAxisId: 0,
  yAxisId: 0,
  legendType: "rect",
  minPointSize: 0,
  hide: !1,
  data: [],
  layout: "vertical",
  activeBar: !1,
  isAnimationActive: !Pa.isSsr,
  animationBegin: 0,
  animationDuration: 400,
  animationEasing: "ease",
});
kn(Su, "getComposedData", function (e) {
  var t = e.props,
    r = e.item,
    n = e.barPosition,
    a = e.bandSize,
    u = e.xAxis,
    l = e.yAxis,
    c = e.xAxisTicks,
    f = e.yAxisTicks,
    p = e.stackedData,
    v = e.dataStartIndex,
    h = e.displayedData,
    m = e.offset,
    x = U3(n, r);
  if (!x) return null;
  var _ = t.layout,
    w = r.type.defaultProps,
    b = w !== void 0 ? ot(ot({}, w), r.props) : r.props,
    A = b.dataKey,
    E = b.children,
    T = b.minPointSize,
    j = _ === "horizontal" ? l : u,
    S = p ? j.scale.domain() : null,
    O = Q3({ numericAxis: j }),
    k = Or(E, _E),
    M = h.map(function ($, V) {
      var B, L, H, G, K, ee;
      p
        ? (B = W3(p[v + V], S))
        : ((B = Yt($, A)), Array.isArray(B) || (B = [O, B]));
      var J = g8(T, UT.defaultProps.minPointSize)(B[1], V);
      if (_ === "horizontal") {
        var W,
          Z = [l.scale(B[0]), l.scale(B[1])],
          X = Z[0],
          I = Z[1];
        ((L = CO({
          axis: u,
          ticks: c,
          bandSize: a,
          offset: x.offset,
          entry: $,
          index: V,
        })),
          (H = (W = I ?? X) !== null && W !== void 0 ? W : void 0),
          (G = x.size));
        var q = X - I;
        if (
          ((K = Number.isNaN(q) ? 0 : q),
          (ee = { x: L, y: l.y, width: G, height: l.height }),
          Math.abs(J) > 0 && Math.abs(K) < Math.abs(J))
        ) {
          var se = Sr(K || J) * (Math.abs(J) - Math.abs(K));
          ((H -= se), (K += se));
        }
      } else {
        var he = [u.scale(B[0]), u.scale(B[1])],
          ge = he[0],
          Se = he[1];
        if (
          ((L = ge),
          (H = CO({
            axis: l,
            ticks: f,
            bandSize: a,
            offset: x.offset,
            entry: $,
            index: V,
          })),
          (G = Se - ge),
          (K = x.size),
          (ee = { x: u.x, y: H, width: u.width, height: K }),
          Math.abs(J) > 0 && Math.abs(G) < Math.abs(J))
        ) {
          var Ce = Sr(G || J) * (Math.abs(J) - Math.abs(G));
          G += Ce;
        }
      }
      return ot(
        ot(
          ot({}, $),
          {},
          {
            x: L,
            y: H,
            width: G,
            height: K,
            value: p ? B : B[1],
            payload: $,
            background: ee,
          },
          k && k[V] && k[V].props,
        ),
        {},
        {
          tooltipPayload: [ET(r, $)],
          tooltipPosition: { x: L + G / 2, y: H + K / 2 },
        },
      );
    });
  return ot({ data: M, layout: _ }, m);
});
function du(e) {
  "@babel/helpers - typeof";
  return (
    (du =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    du(e)
  );
}
function j8(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function VP(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    ((n.enumerable = n.enumerable || !1),
      (n.configurable = !0),
      "value" in n && (n.writable = !0),
      Object.defineProperty(e, VT(n.key), n));
  }
}
function k8(e, t, r) {
  return (
    t && VP(e.prototype, t),
    r && VP(e, r),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function GP(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (a) {
        return Object.getOwnPropertyDescriptor(e, a).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function wr(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? GP(Object(r), !0).forEach(function (n) {
          hc(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : GP(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function hc(e, t, r) {
  return (
    (t = VT(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function VT(e) {
  var t = C8(e, "string");
  return du(t) == "symbol" ? t : t + "";
}
function C8(e, t) {
  if (du(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (du(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var M8 = function (t, r, n, a, u) {
    var l = t.width,
      c = t.height,
      f = t.layout,
      p = t.children,
      v = Object.keys(r),
      h = {
        left: n.left,
        leftMirror: n.left,
        right: l - n.right,
        rightMirror: l - n.right,
        top: n.top,
        topMirror: n.top,
        bottom: c - n.bottom,
        bottomMirror: c - n.bottom,
      },
      m = !!Kt(p, Su);
    return v.reduce(function (x, _) {
      var w = r[_],
        b = w.orientation,
        A = w.domain,
        E = w.padding,
        T = E === void 0 ? {} : E,
        j = w.mirror,
        S = w.reversed,
        O = "".concat(b).concat(j ? "Mirror" : ""),
        k,
        M,
        $,
        V,
        B;
      if (
        w.type === "number" &&
        (w.padding === "gap" || w.padding === "no-gap")
      ) {
        var L = A[1] - A[0],
          H = 1 / 0,
          G = w.categoricalDomain.sort(NM);
        if (
          (G.forEach(function (he, ge) {
            ge > 0 && (H = Math.min((he || 0) - (G[ge - 1] || 0), H));
          }),
          Number.isFinite(H))
        ) {
          var K = H / L,
            ee = w.layout === "vertical" ? n.height : n.width;
          if (
            (w.padding === "gap" && (k = (K * ee) / 2), w.padding === "no-gap")
          ) {
            var J = si(t.barCategoryGap, K * ee),
              W = (K * ee) / 2;
            k = W - J - ((W - J) / ee) * J;
          }
        }
      }
      (a === "xAxis"
        ? (M = [
            n.left + (T.left || 0) + (k || 0),
            n.left + n.width - (T.right || 0) - (k || 0),
          ])
        : a === "yAxis"
          ? (M =
              f === "horizontal"
                ? [n.top + n.height - (T.bottom || 0), n.top + (T.top || 0)]
                : [
                    n.top + (T.top || 0) + (k || 0),
                    n.top + n.height - (T.bottom || 0) - (k || 0),
                  ])
          : (M = w.range),
        S && (M = [M[1], M[0]]));
      var Z = F3(w, u, m),
        X = Z.scale,
        I = Z.realScaleType;
      (X.domain(A).range(M), z3(X));
      var q = Y3(X, wr(wr({}, w), {}, { realScaleType: I }));
      a === "xAxis"
        ? ((B = (b === "top" && !j) || (b === "bottom" && j)),
          ($ = n.left),
          (V = h[O] - B * w.height))
        : a === "yAxis" &&
          ((B = (b === "left" && !j) || (b === "right" && j)),
          ($ = h[O] - B * w.width),
          (V = n.top));
      var se = wr(
        wr(wr({}, w), q),
        {},
        {
          realScaleType: I,
          x: $,
          y: V,
          scale: X,
          width: a === "xAxis" ? n.width : w.width,
          height: a === "yAxis" ? n.height : w.height,
        },
      );
      return (
        (se.bandSize = xs(se, q)),
        !w.hide && a === "xAxis"
          ? (h[O] += (B ? -1 : 1) * se.height)
          : w.hide || (h[O] += (B ? -1 : 1) * se.width),
        wr(wr({}, x), {}, hc({}, _, se))
      );
    }, {});
  },
  GT = function (t, r) {
    var n = t.x,
      a = t.y,
      u = r.x,
      l = r.y;
    return {
      x: Math.min(n, u),
      y: Math.min(a, l),
      width: Math.abs(u - n),
      height: Math.abs(l - a),
    };
  },
  I8 = function (t) {
    var r = t.x1,
      n = t.y1,
      a = t.x2,
      u = t.y2;
    return GT({ x: r, y: n }, { x: a, y: u });
  },
  KT = (function () {
    function e(t) {
      (j8(this, e), (this.scale = t));
    }
    return k8(
      e,
      [
        {
          key: "domain",
          get: function () {
            return this.scale.domain;
          },
        },
        {
          key: "range",
          get: function () {
            return this.scale.range;
          },
        },
        {
          key: "rangeMin",
          get: function () {
            return this.range()[0];
          },
        },
        {
          key: "rangeMax",
          get: function () {
            return this.range()[1];
          },
        },
        {
          key: "bandwidth",
          get: function () {
            return this.scale.bandwidth;
          },
        },
        {
          key: "apply",
          value: function (r) {
            var n =
                arguments.length > 1 && arguments[1] !== void 0
                  ? arguments[1]
                  : {},
              a = n.bandAware,
              u = n.position;
            if (r !== void 0) {
              if (u)
                switch (u) {
                  case "start":
                    return this.scale(r);
                  case "middle": {
                    var l = this.bandwidth ? this.bandwidth() / 2 : 0;
                    return this.scale(r) + l;
                  }
                  case "end": {
                    var c = this.bandwidth ? this.bandwidth() : 0;
                    return this.scale(r) + c;
                  }
                  default:
                    return this.scale(r);
                }
              if (a) {
                var f = this.bandwidth ? this.bandwidth() / 2 : 0;
                return this.scale(r) + f;
              }
              return this.scale(r);
            }
          },
        },
        {
          key: "isInRange",
          value: function (r) {
            var n = this.range(),
              a = n[0],
              u = n[n.length - 1];
            return a <= u ? r >= a && r <= u : r >= u && r <= a;
          },
        },
      ],
      [
        {
          key: "create",
          value: function (r) {
            return new e(r);
          },
        },
      ],
    );
  })();
hc(KT, "EPS", 1e-4);
var kg = function (t) {
  var r = Object.keys(t).reduce(function (n, a) {
    return wr(wr({}, n), {}, hc({}, a, KT.create(t[a])));
  }, {});
  return wr(
    wr({}, r),
    {},
    {
      apply: function (a) {
        var u =
            arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
          l = u.bandAware,
          c = u.position;
        return o8(a, function (f, p) {
          return r[p].apply(f, { bandAware: l, position: c });
        });
      },
      isInRange: function (a) {
        return zT(a, function (u, l) {
          return r[l].isInRange(u);
        });
      },
    },
  );
};
function N8(e) {
  return ((e % 180) + 180) % 180;
}
var $8 = function (t) {
    var r = t.width,
      n = t.height,
      a = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 0,
      u = N8(a),
      l = (u * Math.PI) / 180,
      c = Math.atan(n / r),
      f = l > c && l < Math.PI - c ? n / Math.sin(l) : r / Math.cos(l);
    return Math.abs(f);
  },
  ly,
  KP;
function R8() {
  if (KP) return ly;
  KP = 1;
  var e = $n(),
    t = gu(),
    r = Js();
  function n(a) {
    return function (u, l, c) {
      var f = Object(u);
      if (!t(u)) {
        var p = e(l, 3);
        ((u = r(u)),
          (l = function (h) {
            return p(f[h], h, f);
          }));
      }
      var v = a(u, l, c);
      return v > -1 ? f[p ? u[v] : v] : void 0;
    };
  }
  return ((ly = n), ly);
}
var sy, XP;
function D8() {
  if (XP) return sy;
  XP = 1;
  var e = LT();
  function t(r) {
    var n = e(r),
      a = n % 1;
    return n === n ? (a ? n - a : n) : 0;
  }
  return ((sy = t), sy);
}
var cy, YP;
function L8() {
  if (YP) return cy;
  YP = 1;
  var e = sE(),
    t = $n(),
    r = D8(),
    n = Math.max;
  function a(u, l, c) {
    var f = u == null ? 0 : u.length;
    if (!f) return -1;
    var p = c == null ? 0 : r(c);
    return (p < 0 && (p = n(f + p, 0)), e(u, t(l, 3), p));
  }
  return ((cy = a), cy);
}
var fy, QP;
function B8() {
  if (QP) return fy;
  QP = 1;
  var e = R8(),
    t = L8(),
    r = e(t);
  return ((fy = r), fy);
}
var q8 = B8();
const F8 = qe(q8);
var z8 = PA();
const U8 = qe(z8);
var W8 = U8(
    function (e) {
      return { x: e.left, y: e.top, width: e.width, height: e.height };
    },
    function (e) {
      return ["l", e.left, "t", e.top, "w", e.width, "h", e.height].join("");
    },
  ),
  Cg = oe.createContext(void 0),
  Mg = oe.createContext(void 0),
  XT = oe.createContext(void 0),
  YT = oe.createContext({}),
  QT = oe.createContext(void 0),
  ZT = oe.createContext(0),
  JT = oe.createContext(0),
  ZP = function (t) {
    var r = t.state,
      n = r.xAxisMap,
      a = r.yAxisMap,
      u = r.offset,
      l = t.clipPathId,
      c = t.children,
      f = t.width,
      p = t.height,
      v = W8(u);
    return D.createElement(
      Cg.Provider,
      { value: n },
      D.createElement(
        Mg.Provider,
        { value: a },
        D.createElement(
          YT.Provider,
          { value: u },
          D.createElement(
            XT.Provider,
            { value: v },
            D.createElement(
              QT.Provider,
              { value: l },
              D.createElement(
                ZT.Provider,
                { value: p },
                D.createElement(JT.Provider, { value: f }, c),
              ),
            ),
          ),
        ),
      ),
    );
  },
  H8 = function () {
    return oe.useContext(QT);
  },
  ej = function (t) {
    var r = oe.useContext(Cg);
    r == null && fi();
    var n = r[t];
    return (n == null && fi(), n);
  },
  V8 = function () {
    var t = oe.useContext(Cg);
    return Tn(t);
  },
  G8 = function () {
    var t = oe.useContext(Mg),
      r = F8(t, function (n) {
        return zT(n.domain, Number.isFinite);
      });
    return r || Tn(t);
  },
  tj = function (t) {
    var r = oe.useContext(Mg);
    r == null && fi();
    var n = r[t];
    return (n == null && fi(), n);
  },
  K8 = function () {
    var t = oe.useContext(XT);
    return t;
  },
  X8 = function () {
    return oe.useContext(YT);
  },
  Ig = function () {
    return oe.useContext(JT);
  },
  Ng = function () {
    return oe.useContext(ZT);
  };
function da(e) {
  "@babel/helpers - typeof";
  return (
    (da =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    da(e)
  );
}
function Y8(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function Q8(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    ((n.enumerable = n.enumerable || !1),
      (n.configurable = !0),
      "value" in n && (n.writable = !0),
      Object.defineProperty(e, nj(n.key), n));
  }
}
function Z8(e, t, r) {
  return (
    t && Q8(e.prototype, t),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function J8(e, t, r) {
  return (
    (t = $s(t)),
    e4(
      e,
      rj() ? Reflect.construct(t, r || [], $s(e).constructor) : t.apply(e, r),
    )
  );
}
function e4(e, t) {
  if (t && (da(t) === "object" || typeof t == "function")) return t;
  if (t !== void 0)
    throw new TypeError(
      "Derived constructors may only return object or undefined",
    );
  return t4(e);
}
function t4(e) {
  if (e === void 0)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called",
    );
  return e;
}
function rj() {
  try {
    var e = !Boolean.prototype.valueOf.call(
      Reflect.construct(Boolean, [], function () {}),
    );
  } catch {}
  return (rj = function () {
    return !!e;
  })();
}
function $s(e) {
  return (
    ($s = Object.setPrototypeOf
      ? Object.getPrototypeOf.bind()
      : function (r) {
          return r.__proto__ || Object.getPrototypeOf(r);
        }),
    $s(e)
  );
}
function r4(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  ((e.prototype = Object.create(t && t.prototype, {
    constructor: { value: e, writable: !0, configurable: !0 },
  })),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    t && mm(e, t));
}
function mm(e, t) {
  return (
    (mm = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (n, a) {
          return ((n.__proto__ = a), n);
        }),
    mm(e, t)
  );
}
function JP(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (a) {
        return Object.getOwnPropertyDescriptor(e, a).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function eA(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? JP(Object(r), !0).forEach(function (n) {
          $g(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : JP(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function $g(e, t, r) {
  return (
    (t = nj(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function nj(e) {
  var t = n4(e, "string");
  return da(t) == "symbol" ? t : t + "";
}
function n4(e, t) {
  if (da(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (da(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
function i4(e, t) {
  return l4(e) || u4(e, t) || o4(e, t) || a4();
}
function a4() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function o4(e, t) {
  if (e) {
    if (typeof e == "string") return tA(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (r === "Object" && e.constructor && (r = e.constructor.name),
      r === "Map" || r === "Set")
    )
      return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))
      return tA(e, t);
  }
}
function tA(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function u4(e, t) {
  var r =
    e == null
      ? null
      : (typeof Symbol < "u" && e[Symbol.iterator]) || e["@@iterator"];
  if (r != null) {
    var n,
      a,
      u,
      l,
      c = [],
      f = !0,
      p = !1;
    try {
      if (((u = (r = r.call(e)).next), t !== 0))
        for (
          ;
          !(f = (n = u.call(r)).done) && (c.push(n.value), c.length !== t);
          f = !0
        );
    } catch (v) {
      ((p = !0), (a = v));
    } finally {
      try {
        if (!f && r.return != null && ((l = r.return()), Object(l) !== l))
          return;
      } finally {
        if (p) throw a;
      }
    }
    return c;
  }
}
function l4(e) {
  if (Array.isArray(e)) return e;
}
function gm() {
  return (
    (gm = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    gm.apply(this, arguments)
  );
}
var s4 = function (t, r) {
    var n;
    return (
      D.isValidElement(t)
        ? (n = D.cloneElement(t, r))
        : Ae(t)
          ? (n = t(r))
          : (n = D.createElement(
              "line",
              gm({}, r, { className: "recharts-reference-line-line" }),
            )),
      n
    );
  },
  c4 = function (t, r, n, a, u, l, c, f, p) {
    var v = u.x,
      h = u.y,
      m = u.width,
      x = u.height;
    if (n) {
      var _ = p.y,
        w = t.y.apply(_, { position: l });
      if (Dr(p, "discard") && !t.y.isInRange(w)) return null;
      var b = [
        { x: v + m, y: w },
        { x: v, y: w },
      ];
      return f === "left" ? b.reverse() : b;
    }
    if (r) {
      var A = p.x,
        E = t.x.apply(A, { position: l });
      if (Dr(p, "discard") && !t.x.isInRange(E)) return null;
      var T = [
        { x: E, y: h + x },
        { x: E, y: h },
      ];
      return c === "top" ? T.reverse() : T;
    }
    if (a) {
      var j = p.segment,
        S = j.map(function (O) {
          return t.apply(O, { position: l });
        });
      return Dr(p, "discard") &&
        r8(S, function (O) {
          return !t.isInRange(O);
        })
        ? null
        : S;
    }
    return null;
  };
function f4(e) {
  var t = e.x,
    r = e.y,
    n = e.segment,
    a = e.xAxisId,
    u = e.yAxisId,
    l = e.shape,
    c = e.className,
    f = e.alwaysShow,
    p = H8(),
    v = ej(a),
    h = tj(u),
    m = K8();
  if (!p || !m) return null;
  Zi(
    f === void 0,
    'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.',
  );
  var x = kg({ x: v.scale, y: h.scale }),
    _ = dt(t),
    w = dt(r),
    b = n && n.length === 2,
    A = c4(x, _, w, b, m, e.position, v.orientation, h.orientation, e);
  if (!A) return null;
  var E = i4(A, 2),
    T = E[0],
    j = T.x,
    S = T.y,
    O = E[1],
    k = O.x,
    M = O.y,
    $ = Dr(e, "hidden") ? "url(#".concat(p, ")") : void 0,
    V = eA(eA({ clipPath: $ }, je(e, !0)), {}, { x1: j, y1: S, x2: k, y2: M });
  return D.createElement(
    Ze,
    { className: Ne("recharts-reference-line", c) },
    s4(l, V),
    jt.renderCallByParent(e, I8({ x1: j, y1: S, x2: k, y2: M })),
  );
}
var Rg = (function (e) {
  function t() {
    return (Y8(this, t), J8(this, t, arguments));
  }
  return (
    r4(t, e),
    Z8(t, [
      {
        key: "render",
        value: function () {
          return D.createElement(f4, this.props);
        },
      },
    ])
  );
})(D.Component);
$g(Rg, "displayName", "ReferenceLine");
$g(Rg, "defaultProps", {
  isFront: !1,
  ifOverflow: "discard",
  xAxisId: 0,
  yAxisId: 0,
  fill: "none",
  stroke: "#ccc",
  fillOpacity: 1,
  strokeWidth: 1,
  position: "middle",
});
function bm() {
  return (
    (bm = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    bm.apply(this, arguments)
  );
}
function pa(e) {
  "@babel/helpers - typeof";
  return (
    (pa =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    pa(e)
  );
}
function rA(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (a) {
        return Object.getOwnPropertyDescriptor(e, a).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function nA(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? rA(Object(r), !0).forEach(function (n) {
          vc(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : rA(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function d4(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function p4(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    ((n.enumerable = n.enumerable || !1),
      (n.configurable = !0),
      "value" in n && (n.writable = !0),
      Object.defineProperty(e, aj(n.key), n));
  }
}
function h4(e, t, r) {
  return (
    t && p4(e.prototype, t),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function v4(e, t, r) {
  return (
    (t = Rs(t)),
    y4(
      e,
      ij() ? Reflect.construct(t, r || [], Rs(e).constructor) : t.apply(e, r),
    )
  );
}
function y4(e, t) {
  if (t && (pa(t) === "object" || typeof t == "function")) return t;
  if (t !== void 0)
    throw new TypeError(
      "Derived constructors may only return object or undefined",
    );
  return m4(e);
}
function m4(e) {
  if (e === void 0)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called",
    );
  return e;
}
function ij() {
  try {
    var e = !Boolean.prototype.valueOf.call(
      Reflect.construct(Boolean, [], function () {}),
    );
  } catch {}
  return (ij = function () {
    return !!e;
  })();
}
function Rs(e) {
  return (
    (Rs = Object.setPrototypeOf
      ? Object.getPrototypeOf.bind()
      : function (r) {
          return r.__proto__ || Object.getPrototypeOf(r);
        }),
    Rs(e)
  );
}
function g4(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  ((e.prototype = Object.create(t && t.prototype, {
    constructor: { value: e, writable: !0, configurable: !0 },
  })),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    t && xm(e, t));
}
function xm(e, t) {
  return (
    (xm = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (n, a) {
          return ((n.__proto__ = a), n);
        }),
    xm(e, t)
  );
}
function vc(e, t, r) {
  return (
    (t = aj(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function aj(e) {
  var t = b4(e, "string");
  return pa(t) == "symbol" ? t : t + "";
}
function b4(e, t) {
  if (pa(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (pa(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
var x4 = function (t) {
    var r = t.x,
      n = t.y,
      a = t.xAxis,
      u = t.yAxis,
      l = kg({ x: a.scale, y: u.scale }),
      c = l.apply({ x: r, y: n }, { bandAware: !0 });
    return Dr(t, "discard") && !l.isInRange(c) ? null : c;
  },
  yc = (function (e) {
    function t() {
      return (d4(this, t), v4(this, t, arguments));
    }
    return (
      g4(t, e),
      h4(t, [
        {
          key: "render",
          value: function () {
            var n = this.props,
              a = n.x,
              u = n.y,
              l = n.r,
              c = n.alwaysShow,
              f = n.clipPathId,
              p = dt(a),
              v = dt(u);
            if (
              (Zi(
                c === void 0,
                'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.',
              ),
              !p || !v)
            )
              return null;
            var h = x4(this.props);
            if (!h) return null;
            var m = h.x,
              x = h.y,
              _ = this.props,
              w = _.shape,
              b = _.className,
              A = Dr(this.props, "hidden") ? "url(#".concat(f, ")") : void 0,
              E = nA(
                nA({ clipPath: A }, je(this.props, !0)),
                {},
                { cx: m, cy: x },
              );
            return D.createElement(
              Ze,
              { className: Ne("recharts-reference-dot", b) },
              t.renderDot(w, E),
              jt.renderCallByParent(this.props, {
                x: m - l,
                y: x - l,
                width: 2 * l,
                height: 2 * l,
              }),
            );
          },
        },
      ])
    );
  })(D.Component);
vc(yc, "displayName", "ReferenceDot");
vc(yc, "defaultProps", {
  isFront: !1,
  ifOverflow: "discard",
  xAxisId: 0,
  yAxisId: 0,
  r: 10,
  fill: "#fff",
  stroke: "#ccc",
  fillOpacity: 1,
  strokeWidth: 1,
});
vc(yc, "renderDot", function (e, t) {
  var r;
  return (
    D.isValidElement(e)
      ? (r = D.cloneElement(e, t))
      : Ae(e)
        ? (r = e(t))
        : (r = D.createElement(
            jg,
            bm({}, t, {
              cx: t.cx,
              cy: t.cy,
              className: "recharts-reference-dot-dot",
            }),
          )),
    r
  );
});
function wm() {
  return (
    (wm = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    wm.apply(this, arguments)
  );
}
function ha(e) {
  "@babel/helpers - typeof";
  return (
    (ha =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    ha(e)
  );
}
function iA(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (a) {
        return Object.getOwnPropertyDescriptor(e, a).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function aA(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? iA(Object(r), !0).forEach(function (n) {
          mc(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : iA(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function w4(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function _4(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    ((n.enumerable = n.enumerable || !1),
      (n.configurable = !0),
      "value" in n && (n.writable = !0),
      Object.defineProperty(e, uj(n.key), n));
  }
}
function S4(e, t, r) {
  return (
    t && _4(e.prototype, t),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function O4(e, t, r) {
  return (
    (t = Ds(t)),
    P4(
      e,
      oj() ? Reflect.construct(t, r || [], Ds(e).constructor) : t.apply(e, r),
    )
  );
}
function P4(e, t) {
  if (t && (ha(t) === "object" || typeof t == "function")) return t;
  if (t !== void 0)
    throw new TypeError(
      "Derived constructors may only return object or undefined",
    );
  return A4(e);
}
function A4(e) {
  if (e === void 0)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called",
    );
  return e;
}
function oj() {
  try {
    var e = !Boolean.prototype.valueOf.call(
      Reflect.construct(Boolean, [], function () {}),
    );
  } catch {}
  return (oj = function () {
    return !!e;
  })();
}
function Ds(e) {
  return (
    (Ds = Object.setPrototypeOf
      ? Object.getPrototypeOf.bind()
      : function (r) {
          return r.__proto__ || Object.getPrototypeOf(r);
        }),
    Ds(e)
  );
}
function E4(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  ((e.prototype = Object.create(t && t.prototype, {
    constructor: { value: e, writable: !0, configurable: !0 },
  })),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    t && _m(e, t));
}
function _m(e, t) {
  return (
    (_m = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (n, a) {
          return ((n.__proto__ = a), n);
        }),
    _m(e, t)
  );
}
function mc(e, t, r) {
  return (
    (t = uj(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function uj(e) {
  var t = T4(e, "string");
  return ha(t) == "symbol" ? t : t + "";
}
function T4(e, t) {
  if (ha(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (ha(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
var j4 = function (t, r, n, a, u) {
    var l = u.x1,
      c = u.x2,
      f = u.y1,
      p = u.y2,
      v = u.xAxis,
      h = u.yAxis;
    if (!v || !h) return null;
    var m = kg({ x: v.scale, y: h.scale }),
      x = {
        x: t ? m.x.apply(l, { position: "start" }) : m.x.rangeMin,
        y: n ? m.y.apply(f, { position: "start" }) : m.y.rangeMin,
      },
      _ = {
        x: r ? m.x.apply(c, { position: "end" }) : m.x.rangeMax,
        y: a ? m.y.apply(p, { position: "end" }) : m.y.rangeMax,
      };
    return Dr(u, "discard") && (!m.isInRange(x) || !m.isInRange(_))
      ? null
      : GT(x, _);
  },
  gc = (function (e) {
    function t() {
      return (w4(this, t), O4(this, t, arguments));
    }
    return (
      E4(t, e),
      S4(t, [
        {
          key: "render",
          value: function () {
            var n = this.props,
              a = n.x1,
              u = n.x2,
              l = n.y1,
              c = n.y2,
              f = n.className,
              p = n.alwaysShow,
              v = n.clipPathId;
            Zi(
              p === void 0,
              'The alwaysShow prop is deprecated. Please use ifOverflow="extendDomain" instead.',
            );
            var h = dt(a),
              m = dt(u),
              x = dt(l),
              _ = dt(c),
              w = this.props.shape;
            if (!h && !m && !x && !_ && !w) return null;
            var b = j4(h, m, x, _, this.props);
            if (!b && !w) return null;
            var A = Dr(this.props, "hidden") ? "url(#".concat(v, ")") : void 0;
            return D.createElement(
              Ze,
              { className: Ne("recharts-reference-area", f) },
              t.renderRect(w, aA(aA({ clipPath: A }, je(this.props, !0)), b)),
              jt.renderCallByParent(this.props, b),
            );
          },
        },
      ])
    );
  })(D.Component);
mc(gc, "displayName", "ReferenceArea");
mc(gc, "defaultProps", {
  isFront: !1,
  ifOverflow: "discard",
  xAxisId: 0,
  yAxisId: 0,
  r: 10,
  fill: "#ccc",
  fillOpacity: 0.5,
  stroke: "none",
  strokeWidth: 1,
});
mc(gc, "renderRect", function (e, t) {
  var r;
  return (
    D.isValidElement(e)
      ? (r = D.cloneElement(e, t))
      : Ae(e)
        ? (r = e(t))
        : (r = D.createElement(
            Tg,
            wm({}, t, { className: "recharts-reference-area-rect" }),
          )),
    r
  );
});
function lj(e, t, r) {
  if (t < 1) return [];
  if (t === 1 && r === void 0) return e;
  for (var n = [], a = 0; a < e.length; a += t) n.push(e[a]);
  return n;
}
function k4(e, t, r) {
  var n = { width: e.width + t.width, height: e.height + t.height };
  return $8(n, r);
}
function C4(e, t, r) {
  var n = r === "width",
    a = e.x,
    u = e.y,
    l = e.width,
    c = e.height;
  return t === 1
    ? { start: n ? a : u, end: n ? a + l : u + c }
    : { start: n ? a + l : u + c, end: n ? a : u };
}
function Ls(e, t, r, n, a) {
  if (e * t < e * n || e * t > e * a) return !1;
  var u = r();
  return e * (t - (e * u) / 2 - n) >= 0 && e * (t + (e * u) / 2 - a) <= 0;
}
function M4(e, t) {
  return lj(e, t + 1);
}
function I4(e, t, r, n, a) {
  for (
    var u = (n || []).slice(),
      l = t.start,
      c = t.end,
      f = 0,
      p = 1,
      v = l,
      h = function () {
        var _ = n == null ? void 0 : n[f];
        if (_ === void 0) return { v: lj(n, p) };
        var w = f,
          b,
          A = function () {
            return (b === void 0 && (b = r(_, w)), b);
          },
          E = _.coordinate,
          T = f === 0 || Ls(e, E, A, v, c);
        (T || ((f = 0), (v = l), (p += 1)),
          T && ((v = E + e * (A() / 2 + a)), (f += p)));
      },
      m;
    p <= u.length;
  )
    if (((m = h()), m)) return m.v;
  return [];
}
function pu(e) {
  "@babel/helpers - typeof";
  return (
    (pu =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    pu(e)
  );
}
function oA(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (a) {
        return Object.getOwnPropertyDescriptor(e, a).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function Tt(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? oA(Object(r), !0).forEach(function (n) {
          N4(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : oA(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function N4(e, t, r) {
  return (
    (t = $4(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function $4(e) {
  var t = R4(e, "string");
  return pu(t) == "symbol" ? t : t + "";
}
function R4(e, t) {
  if (pu(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (pu(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function D4(e, t, r, n, a) {
  for (
    var u = (n || []).slice(),
      l = u.length,
      c = t.start,
      f = t.end,
      p = function (m) {
        var x = u[m],
          _,
          w = function () {
            return (_ === void 0 && (_ = r(x, m)), _);
          };
        if (m === l - 1) {
          var b = e * (x.coordinate + (e * w()) / 2 - f);
          u[m] = x = Tt(
            Tt({}, x),
            {},
            { tickCoord: b > 0 ? x.coordinate - b * e : x.coordinate },
          );
        } else u[m] = x = Tt(Tt({}, x), {}, { tickCoord: x.coordinate });
        var A = Ls(e, x.tickCoord, w, c, f);
        A &&
          ((f = x.tickCoord - e * (w() / 2 + a)),
          (u[m] = Tt(Tt({}, x), {}, { isShow: !0 })));
      },
      v = l - 1;
    v >= 0;
    v--
  )
    p(v);
  return u;
}
function L4(e, t, r, n, a, u) {
  var l = (n || []).slice(),
    c = l.length,
    f = t.start,
    p = t.end;
  if (u) {
    var v = n[c - 1],
      h = r(v, c - 1),
      m = e * (v.coordinate + (e * h) / 2 - p);
    l[c - 1] = v = Tt(
      Tt({}, v),
      {},
      { tickCoord: m > 0 ? v.coordinate - m * e : v.coordinate },
    );
    var x = Ls(
      e,
      v.tickCoord,
      function () {
        return h;
      },
      f,
      p,
    );
    x &&
      ((p = v.tickCoord - e * (h / 2 + a)),
      (l[c - 1] = Tt(Tt({}, v), {}, { isShow: !0 })));
  }
  for (
    var _ = u ? c - 1 : c,
      w = function (E) {
        var T = l[E],
          j,
          S = function () {
            return (j === void 0 && (j = r(T, E)), j);
          };
        if (E === 0) {
          var O = e * (T.coordinate - (e * S()) / 2 - f);
          l[E] = T = Tt(
            Tt({}, T),
            {},
            { tickCoord: O < 0 ? T.coordinate - O * e : T.coordinate },
          );
        } else l[E] = T = Tt(Tt({}, T), {}, { tickCoord: T.coordinate });
        var k = Ls(e, T.tickCoord, S, f, p);
        k &&
          ((f = T.tickCoord + e * (S() / 2 + a)),
          (l[E] = Tt(Tt({}, T), {}, { isShow: !0 })));
      },
      b = 0;
    b < _;
    b++
  )
    w(b);
  return l;
}
function Dg(e, t, r) {
  var n = e.tick,
    a = e.ticks,
    u = e.viewBox,
    l = e.minTickGap,
    c = e.orientation,
    f = e.interval,
    p = e.tickFormatter,
    v = e.unit,
    h = e.angle;
  if (!a || !a.length || !n) return [];
  if (le(f) || Pa.isSsr) return M4(a, typeof f == "number" && le(f) ? f : 0);
  var m = [],
    x = c === "top" || c === "bottom" ? "width" : "height",
    _ =
      v && x === "width"
        ? ko(v, { fontSize: t, letterSpacing: r })
        : { width: 0, height: 0 },
    w = function (T, j) {
      var S = Ae(p) ? p(T.value, j) : T.value;
      return x === "width"
        ? k4(ko(S, { fontSize: t, letterSpacing: r }), _, h)
        : ko(S, { fontSize: t, letterSpacing: r })[x];
    },
    b = a.length >= 2 ? Sr(a[1].coordinate - a[0].coordinate) : 1,
    A = C4(u, b, x);
  return f === "equidistantPreserveStart"
    ? I4(b, A, w, a, l)
    : (f === "preserveStart" || f === "preserveStartEnd"
        ? (m = L4(b, A, w, a, l, f === "preserveStartEnd"))
        : (m = D4(b, A, w, a, l)),
      m.filter(function (E) {
        return E.isShow;
      }));
}
var B4 = ["viewBox"],
  q4 = ["viewBox"],
  F4 = ["ticks"];
function va(e) {
  "@babel/helpers - typeof";
  return (
    (va =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    va(e)
  );
}
function Vi() {
  return (
    (Vi = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    Vi.apply(this, arguments)
  );
}
function uA(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (a) {
        return Object.getOwnPropertyDescriptor(e, a).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function ct(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? uA(Object(r), !0).forEach(function (n) {
          Lg(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : uA(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function dy(e, t) {
  if (e == null) return {};
  var r = z4(e, t),
    n,
    a;
  if (Object.getOwnPropertySymbols) {
    var u = Object.getOwnPropertySymbols(e);
    for (a = 0; a < u.length; a++)
      ((n = u[a]),
        !(t.indexOf(n) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, n) &&
          (r[n] = e[n]));
  }
  return r;
}
function z4(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
function U4(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function lA(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    ((n.enumerable = n.enumerable || !1),
      (n.configurable = !0),
      "value" in n && (n.writable = !0),
      Object.defineProperty(e, cj(n.key), n));
  }
}
function W4(e, t, r) {
  return (
    t && lA(e.prototype, t),
    r && lA(e, r),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function H4(e, t, r) {
  return (
    (t = Bs(t)),
    V4(
      e,
      sj() ? Reflect.construct(t, r || [], Bs(e).constructor) : t.apply(e, r),
    )
  );
}
function V4(e, t) {
  if (t && (va(t) === "object" || typeof t == "function")) return t;
  if (t !== void 0)
    throw new TypeError(
      "Derived constructors may only return object or undefined",
    );
  return G4(e);
}
function G4(e) {
  if (e === void 0)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called",
    );
  return e;
}
function sj() {
  try {
    var e = !Boolean.prototype.valueOf.call(
      Reflect.construct(Boolean, [], function () {}),
    );
  } catch {}
  return (sj = function () {
    return !!e;
  })();
}
function Bs(e) {
  return (
    (Bs = Object.setPrototypeOf
      ? Object.getPrototypeOf.bind()
      : function (r) {
          return r.__proto__ || Object.getPrototypeOf(r);
        }),
    Bs(e)
  );
}
function K4(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  ((e.prototype = Object.create(t && t.prototype, {
    constructor: { value: e, writable: !0, configurable: !0 },
  })),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    t && Sm(e, t));
}
function Sm(e, t) {
  return (
    (Sm = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (n, a) {
          return ((n.__proto__ = a), n);
        }),
    Sm(e, t)
  );
}
function Lg(e, t, r) {
  return (
    (t = cj(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function cj(e) {
  var t = X4(e, "string");
  return va(t) == "symbol" ? t : t + "";
}
function X4(e, t) {
  if (va(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (va(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
var ja = (function (e) {
  function t(r) {
    var n;
    return (
      U4(this, t),
      (n = H4(this, t, [r])),
      (n.state = { fontSize: "", letterSpacing: "" }),
      n
    );
  }
  return (
    K4(t, e),
    W4(
      t,
      [
        {
          key: "shouldComponentUpdate",
          value: function (n, a) {
            var u = n.viewBox,
              l = dy(n, B4),
              c = this.props,
              f = c.viewBox,
              p = dy(c, q4);
            return !Ki(u, f) || !Ki(l, p) || !Ki(a, this.state);
          },
        },
        {
          key: "componentDidMount",
          value: function () {
            var n = this.layerReference;
            if (n) {
              var a = n.getElementsByClassName(
                "recharts-cartesian-axis-tick-value",
              )[0];
              a &&
                this.setState({
                  fontSize: window.getComputedStyle(a).fontSize,
                  letterSpacing: window.getComputedStyle(a).letterSpacing,
                });
            }
          },
        },
        {
          key: "getTickLineCoord",
          value: function (n) {
            var a = this.props,
              u = a.x,
              l = a.y,
              c = a.width,
              f = a.height,
              p = a.orientation,
              v = a.tickSize,
              h = a.mirror,
              m = a.tickMargin,
              x,
              _,
              w,
              b,
              A,
              E,
              T = h ? -1 : 1,
              j = n.tickSize || v,
              S = le(n.tickCoord) ? n.tickCoord : n.coordinate;
            switch (p) {
              case "top":
                ((x = _ = n.coordinate),
                  (b = l + +!h * f),
                  (w = b - T * j),
                  (E = w - T * m),
                  (A = S));
                break;
              case "left":
                ((w = b = n.coordinate),
                  (_ = u + +!h * c),
                  (x = _ - T * j),
                  (A = x - T * m),
                  (E = S));
                break;
              case "right":
                ((w = b = n.coordinate),
                  (_ = u + +h * c),
                  (x = _ + T * j),
                  (A = x + T * m),
                  (E = S));
                break;
              default:
                ((x = _ = n.coordinate),
                  (b = l + +h * f),
                  (w = b + T * j),
                  (E = w + T * m),
                  (A = S));
                break;
            }
            return {
              line: { x1: x, y1: w, x2: _, y2: b },
              tick: { x: A, y: E },
            };
          },
        },
        {
          key: "getTickTextAnchor",
          value: function () {
            var n = this.props,
              a = n.orientation,
              u = n.mirror,
              l;
            switch (a) {
              case "left":
                l = u ? "start" : "end";
                break;
              case "right":
                l = u ? "end" : "start";
                break;
              default:
                l = "middle";
                break;
            }
            return l;
          },
        },
        {
          key: "getTickVerticalAnchor",
          value: function () {
            var n = this.props,
              a = n.orientation,
              u = n.mirror,
              l = "end";
            switch (a) {
              case "left":
              case "right":
                l = "middle";
                break;
              case "top":
                l = u ? "start" : "end";
                break;
              default:
                l = u ? "end" : "start";
                break;
            }
            return l;
          },
        },
        {
          key: "renderAxisLine",
          value: function () {
            var n = this.props,
              a = n.x,
              u = n.y,
              l = n.width,
              c = n.height,
              f = n.orientation,
              p = n.mirror,
              v = n.axisLine,
              h = ct(
                ct(ct({}, je(this.props, !1)), je(v, !1)),
                {},
                { fill: "none" },
              );
            if (f === "top" || f === "bottom") {
              var m = +((f === "top" && !p) || (f === "bottom" && p));
              h = ct(
                ct({}, h),
                {},
                { x1: a, y1: u + m * c, x2: a + l, y2: u + m * c },
              );
            } else {
              var x = +((f === "left" && !p) || (f === "right" && p));
              h = ct(
                ct({}, h),
                {},
                { x1: a + x * l, y1: u, x2: a + x * l, y2: u + c },
              );
            }
            return D.createElement(
              "line",
              Vi({}, h, {
                className: Ne(
                  "recharts-cartesian-axis-line",
                  lr(v, "className"),
                ),
              }),
            );
          },
        },
        {
          key: "renderTicks",
          value: function (n, a, u) {
            var l = this,
              c = this.props,
              f = c.tickLine,
              p = c.stroke,
              v = c.tick,
              h = c.tickFormatter,
              m = c.unit,
              x = Dg(ct(ct({}, this.props), {}, { ticks: n }), a, u),
              _ = this.getTickTextAnchor(),
              w = this.getTickVerticalAnchor(),
              b = je(this.props, !1),
              A = je(v, !1),
              E = ct(ct({}, b), {}, { fill: "none" }, je(f, !1)),
              T = x.map(function (j, S) {
                var O = l.getTickLineCoord(j),
                  k = O.line,
                  M = O.tick,
                  $ = ct(
                    ct(
                      ct(
                        ct({ textAnchor: _, verticalAnchor: w }, b),
                        {},
                        { stroke: "none", fill: p },
                        A,
                      ),
                      M,
                    ),
                    {},
                    {
                      index: S,
                      payload: j,
                      visibleTicksCount: x.length,
                      tickFormatter: h,
                    },
                  );
                return D.createElement(
                  Ze,
                  Vi(
                    {
                      className: "recharts-cartesian-axis-tick",
                      key: "tick-"
                        .concat(j.value, "-")
                        .concat(j.coordinate, "-")
                        .concat(j.tickCoord),
                    },
                    Kl(l.props, j, S),
                  ),
                  f &&
                    D.createElement(
                      "line",
                      Vi({}, E, k, {
                        className: Ne(
                          "recharts-cartesian-axis-tick-line",
                          lr(f, "className"),
                        ),
                      }),
                    ),
                  v &&
                    t.renderTickItem(
                      v,
                      $,
                      ""
                        .concat(Ae(h) ? h(j.value, S) : j.value)
                        .concat(m || ""),
                    ),
                );
              });
            return D.createElement(
              "g",
              { className: "recharts-cartesian-axis-ticks" },
              T,
            );
          },
        },
        {
          key: "render",
          value: function () {
            var n = this,
              a = this.props,
              u = a.axisLine,
              l = a.width,
              c = a.height,
              f = a.ticksGenerator,
              p = a.className,
              v = a.hide;
            if (v) return null;
            var h = this.props,
              m = h.ticks,
              x = dy(h, F4),
              _ = m;
            return (
              Ae(f) && (_ = m && m.length > 0 ? f(this.props) : f(x)),
              l <= 0 || c <= 0 || !_ || !_.length
                ? null
                : D.createElement(
                    Ze,
                    {
                      className: Ne("recharts-cartesian-axis", p),
                      ref: function (b) {
                        n.layerReference = b;
                      },
                    },
                    u && this.renderAxisLine(),
                    this.renderTicks(
                      _,
                      this.state.fontSize,
                      this.state.letterSpacing,
                    ),
                    jt.renderCallByParent(this.props),
                  )
            );
          },
        },
      ],
      [
        {
          key: "renderTickItem",
          value: function (n, a, u) {
            var l,
              c = Ne(a.className, "recharts-cartesian-axis-tick-value");
            return (
              D.isValidElement(n)
                ? (l = D.cloneElement(n, ct(ct({}, a), {}, { className: c })))
                : Ae(n)
                  ? (l = n(ct(ct({}, a), {}, { className: c })))
                  : (l = D.createElement(
                      as,
                      Vi({}, a, {
                        className: "recharts-cartesian-axis-tick-value",
                      }),
                      u,
                    )),
              l
            );
          },
        },
      ],
    )
  );
})(oe.Component);
Lg(ja, "displayName", "CartesianAxis");
Lg(ja, "defaultProps", {
  x: 0,
  y: 0,
  width: 0,
  height: 0,
  viewBox: { x: 0, y: 0, width: 0, height: 0 },
  orientation: "bottom",
  ticks: [],
  stroke: "#666",
  tickLine: !0,
  axisLine: !0,
  tick: !0,
  mirror: !1,
  minTickGap: 5,
  tickSize: 6,
  tickMargin: 2,
  interval: "preserveEnd",
});
var Y4 = ["x1", "y1", "x2", "y2", "key"],
  Q4 = ["offset"];
function di(e) {
  "@babel/helpers - typeof";
  return (
    (di =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    di(e)
  );
}
function sA(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (a) {
        return Object.getOwnPropertyDescriptor(e, a).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function kt(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? sA(Object(r), !0).forEach(function (n) {
          Z4(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : sA(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function Z4(e, t, r) {
  return (
    (t = J4(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function J4(e) {
  var t = e5(e, "string");
  return di(t) == "symbol" ? t : t + "";
}
function e5(e, t) {
  if (di(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (di(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function ii() {
  return (
    (ii = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    ii.apply(this, arguments)
  );
}
function cA(e, t) {
  if (e == null) return {};
  var r = t5(e, t),
    n,
    a;
  if (Object.getOwnPropertySymbols) {
    var u = Object.getOwnPropertySymbols(e);
    for (a = 0; a < u.length; a++)
      ((n = u[a]),
        !(t.indexOf(n) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, n) &&
          (r[n] = e[n]));
  }
  return r;
}
function t5(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
var r5 = function (t) {
  var r = t.fill;
  if (!r || r === "none") return null;
  var n = t.fillOpacity,
    a = t.x,
    u = t.y,
    l = t.width,
    c = t.height,
    f = t.ry;
  return D.createElement("rect", {
    x: a,
    y: u,
    ry: f,
    width: l,
    height: c,
    stroke: "none",
    fill: r,
    fillOpacity: n,
    className: "recharts-cartesian-grid-bg",
  });
};
function fj(e, t) {
  var r;
  if (D.isValidElement(e)) r = D.cloneElement(e, t);
  else if (Ae(e)) r = e(t);
  else {
    var n = t.x1,
      a = t.y1,
      u = t.x2,
      l = t.y2,
      c = t.key,
      f = cA(t, Y4),
      p = je(f, !1);
    p.offset;
    var v = cA(p, Q4);
    r = D.createElement(
      "line",
      ii({}, v, { x1: n, y1: a, x2: u, y2: l, fill: "none", key: c }),
    );
  }
  return r;
}
function n5(e) {
  var t = e.x,
    r = e.width,
    n = e.horizontal,
    a = n === void 0 ? !0 : n,
    u = e.horizontalPoints;
  if (!a || !u || !u.length) return null;
  var l = u.map(function (c, f) {
    var p = kt(
      kt({}, e),
      {},
      { x1: t, y1: c, x2: t + r, y2: c, key: "line-".concat(f), index: f },
    );
    return fj(a, p);
  });
  return D.createElement(
    "g",
    { className: "recharts-cartesian-grid-horizontal" },
    l,
  );
}
function i5(e) {
  var t = e.y,
    r = e.height,
    n = e.vertical,
    a = n === void 0 ? !0 : n,
    u = e.verticalPoints;
  if (!a || !u || !u.length) return null;
  var l = u.map(function (c, f) {
    var p = kt(
      kt({}, e),
      {},
      { x1: c, y1: t, x2: c, y2: t + r, key: "line-".concat(f), index: f },
    );
    return fj(a, p);
  });
  return D.createElement(
    "g",
    { className: "recharts-cartesian-grid-vertical" },
    l,
  );
}
function a5(e) {
  var t = e.horizontalFill,
    r = e.fillOpacity,
    n = e.x,
    a = e.y,
    u = e.width,
    l = e.height,
    c = e.horizontalPoints,
    f = e.horizontal,
    p = f === void 0 ? !0 : f;
  if (!p || !t || !t.length) return null;
  var v = c
    .map(function (m) {
      return Math.round(m + a - a);
    })
    .sort(function (m, x) {
      return m - x;
    });
  a !== v[0] && v.unshift(0);
  var h = v.map(function (m, x) {
    var _ = !v[x + 1],
      w = _ ? a + l - m : v[x + 1] - m;
    if (w <= 0) return null;
    var b = x % t.length;
    return D.createElement("rect", {
      key: "react-".concat(x),
      y: m,
      x: n,
      height: w,
      width: u,
      stroke: "none",
      fill: t[b],
      fillOpacity: r,
      className: "recharts-cartesian-grid-bg",
    });
  });
  return D.createElement(
    "g",
    { className: "recharts-cartesian-gridstripes-horizontal" },
    h,
  );
}
function o5(e) {
  var t = e.vertical,
    r = t === void 0 ? !0 : t,
    n = e.verticalFill,
    a = e.fillOpacity,
    u = e.x,
    l = e.y,
    c = e.width,
    f = e.height,
    p = e.verticalPoints;
  if (!r || !n || !n.length) return null;
  var v = p
    .map(function (m) {
      return Math.round(m + u - u);
    })
    .sort(function (m, x) {
      return m - x;
    });
  u !== v[0] && v.unshift(0);
  var h = v.map(function (m, x) {
    var _ = !v[x + 1],
      w = _ ? u + c - m : v[x + 1] - m;
    if (w <= 0) return null;
    var b = x % n.length;
    return D.createElement("rect", {
      key: "react-".concat(x),
      x: m,
      y: l,
      width: w,
      height: f,
      stroke: "none",
      fill: n[b],
      fillOpacity: a,
      className: "recharts-cartesian-grid-bg",
    });
  });
  return D.createElement(
    "g",
    { className: "recharts-cartesian-gridstripes-vertical" },
    h,
  );
}
var u5 = function (t, r) {
    var n = t.xAxis,
      a = t.width,
      u = t.height,
      l = t.offset;
    return PT(
      Dg(
        kt(
          kt(kt({}, ja.defaultProps), n),
          {},
          { ticks: Qr(n, !0), viewBox: { x: 0, y: 0, width: a, height: u } },
        ),
      ),
      l.left,
      l.left + l.width,
      r,
    );
  },
  l5 = function (t, r) {
    var n = t.yAxis,
      a = t.width,
      u = t.height,
      l = t.offset;
    return PT(
      Dg(
        kt(
          kt(kt({}, ja.defaultProps), n),
          {},
          { ticks: Qr(n, !0), viewBox: { x: 0, y: 0, width: a, height: u } },
        ),
      ),
      l.top,
      l.top + l.height,
      r,
    );
  },
  Wi = {
    horizontal: !0,
    vertical: !0,
    stroke: "#ccc",
    fill: "none",
    verticalFill: [],
    horizontalFill: [],
  };
function dj(e) {
  var t,
    r,
    n,
    a,
    u,
    l,
    c = Ig(),
    f = Ng(),
    p = X8(),
    v = kt(
      kt({}, e),
      {},
      {
        stroke: (t = e.stroke) !== null && t !== void 0 ? t : Wi.stroke,
        fill: (r = e.fill) !== null && r !== void 0 ? r : Wi.fill,
        horizontal:
          (n = e.horizontal) !== null && n !== void 0 ? n : Wi.horizontal,
        horizontalFill:
          (a = e.horizontalFill) !== null && a !== void 0
            ? a
            : Wi.horizontalFill,
        vertical: (u = e.vertical) !== null && u !== void 0 ? u : Wi.vertical,
        verticalFill:
          (l = e.verticalFill) !== null && l !== void 0 ? l : Wi.verticalFill,
        x: le(e.x) ? e.x : p.left,
        y: le(e.y) ? e.y : p.top,
        width: le(e.width) ? e.width : p.width,
        height: le(e.height) ? e.height : p.height,
      },
    ),
    h = v.x,
    m = v.y,
    x = v.width,
    _ = v.height,
    w = v.syncWithTicks,
    b = v.horizontalValues,
    A = v.verticalValues,
    E = V8(),
    T = G8();
  if (
    !le(x) ||
    x <= 0 ||
    !le(_) ||
    _ <= 0 ||
    !le(h) ||
    h !== +h ||
    !le(m) ||
    m !== +m
  )
    return null;
  var j = v.verticalCoordinatesGenerator || u5,
    S = v.horizontalCoordinatesGenerator || l5,
    O = v.horizontalPoints,
    k = v.verticalPoints;
  if ((!O || !O.length) && Ae(S)) {
    var M = b && b.length,
      $ = S(
        {
          yAxis: T ? kt(kt({}, T), {}, { ticks: M ? b : T.ticks }) : void 0,
          width: c,
          height: f,
          offset: p,
        },
        M ? !0 : w,
      );
    (Zi(
      Array.isArray($),
      "horizontalCoordinatesGenerator should return Array but instead it returned [".concat(
        di($),
        "]",
      ),
    ),
      Array.isArray($) && (O = $));
  }
  if ((!k || !k.length) && Ae(j)) {
    var V = A && A.length,
      B = j(
        {
          xAxis: E ? kt(kt({}, E), {}, { ticks: V ? A : E.ticks }) : void 0,
          width: c,
          height: f,
          offset: p,
        },
        V ? !0 : w,
      );
    (Zi(
      Array.isArray(B),
      "verticalCoordinatesGenerator should return Array but instead it returned [".concat(
        di(B),
        "]",
      ),
    ),
      Array.isArray(B) && (k = B));
  }
  return D.createElement(
    "g",
    { className: "recharts-cartesian-grid" },
    D.createElement(r5, {
      fill: v.fill,
      fillOpacity: v.fillOpacity,
      x: v.x,
      y: v.y,
      width: v.width,
      height: v.height,
      ry: v.ry,
    }),
    D.createElement(
      n5,
      ii({}, v, { offset: p, horizontalPoints: O, xAxis: E, yAxis: T }),
    ),
    D.createElement(
      i5,
      ii({}, v, { offset: p, verticalPoints: k, xAxis: E, yAxis: T }),
    ),
    D.createElement(a5, ii({}, v, { horizontalPoints: O })),
    D.createElement(o5, ii({}, v, { verticalPoints: k })),
  );
}
dj.displayName = "CartesianGrid";
var s5 = ["layout", "type", "stroke", "connectNulls", "isRange", "ref"],
  c5 = ["key"],
  pj;
function ya(e) {
  "@babel/helpers - typeof";
  return (
    (ya =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    ya(e)
  );
}
function hj(e, t) {
  if (e == null) return {};
  var r = f5(e, t),
    n,
    a;
  if (Object.getOwnPropertySymbols) {
    var u = Object.getOwnPropertySymbols(e);
    for (a = 0; a < u.length; a++)
      ((n = u[a]),
        !(t.indexOf(n) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, n) &&
          (r[n] = e[n]));
  }
  return r;
}
function f5(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
function ai() {
  return (
    (ai = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    ai.apply(this, arguments)
  );
}
function fA(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (a) {
        return Object.getOwnPropertyDescriptor(e, a).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function An(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? fA(Object(r), !0).forEach(function (n) {
          $r(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : fA(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function d5(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function dA(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    ((n.enumerable = n.enumerable || !1),
      (n.configurable = !0),
      "value" in n && (n.writable = !0),
      Object.defineProperty(e, yj(n.key), n));
  }
}
function p5(e, t, r) {
  return (
    t && dA(e.prototype, t),
    r && dA(e, r),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function h5(e, t, r) {
  return (
    (t = qs(t)),
    v5(
      e,
      vj() ? Reflect.construct(t, r || [], qs(e).constructor) : t.apply(e, r),
    )
  );
}
function v5(e, t) {
  if (t && (ya(t) === "object" || typeof t == "function")) return t;
  if (t !== void 0)
    throw new TypeError(
      "Derived constructors may only return object or undefined",
    );
  return y5(e);
}
function y5(e) {
  if (e === void 0)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called",
    );
  return e;
}
function vj() {
  try {
    var e = !Boolean.prototype.valueOf.call(
      Reflect.construct(Boolean, [], function () {}),
    );
  } catch {}
  return (vj = function () {
    return !!e;
  })();
}
function qs(e) {
  return (
    (qs = Object.setPrototypeOf
      ? Object.getPrototypeOf.bind()
      : function (r) {
          return r.__proto__ || Object.getPrototypeOf(r);
        }),
    qs(e)
  );
}
function m5(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  ((e.prototype = Object.create(t && t.prototype, {
    constructor: { value: e, writable: !0, configurable: !0 },
  })),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    t && Om(e, t));
}
function Om(e, t) {
  return (
    (Om = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (n, a) {
          return ((n.__proto__ = a), n);
        }),
    Om(e, t)
  );
}
function $r(e, t, r) {
  return (
    (t = yj(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function yj(e) {
  var t = g5(e, "string");
  return ya(t) == "symbol" ? t : t + "";
}
function g5(e, t) {
  if (ya(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (ya(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
var Bn = (function (e) {
  function t() {
    var r;
    d5(this, t);
    for (var n = arguments.length, a = new Array(n), u = 0; u < n; u++)
      a[u] = arguments[u];
    return (
      (r = h5(this, t, [].concat(a))),
      $r(r, "state", { isAnimationFinished: !0 }),
      $r(r, "id", mu("recharts-area-")),
      $r(r, "handleAnimationEnd", function () {
        var l = r.props.onAnimationEnd;
        (r.setState({ isAnimationFinished: !0 }), Ae(l) && l());
      }),
      $r(r, "handleAnimationStart", function () {
        var l = r.props.onAnimationStart;
        (r.setState({ isAnimationFinished: !1 }), Ae(l) && l());
      }),
      r
    );
  }
  return (
    m5(t, e),
    p5(
      t,
      [
        {
          key: "renderDots",
          value: function (n, a, u) {
            var l = this.props.isAnimationActive,
              c = this.state.isAnimationFinished;
            if (l && !c) return null;
            var f = this.props,
              p = f.dot,
              v = f.points,
              h = f.dataKey,
              m = je(this.props, !1),
              x = je(p, !0),
              _ = v.map(function (b, A) {
                var E = An(
                  An(An({ key: "dot-".concat(A), r: 3 }, m), x),
                  {},
                  {
                    index: A,
                    cx: b.x,
                    cy: b.y,
                    dataKey: h,
                    value: b.value,
                    payload: b.payload,
                    points: v,
                  },
                );
                return t.renderDotItem(p, E);
              }),
              w = {
                clipPath: n
                  ? "url(#clipPath-".concat(a ? "" : "dots-").concat(u, ")")
                  : null,
              };
            return D.createElement(
              Ze,
              ai({ className: "recharts-area-dots" }, w),
              _,
            );
          },
        },
        {
          key: "renderHorizontalRect",
          value: function (n) {
            var a = this.props,
              u = a.baseLine,
              l = a.points,
              c = a.strokeWidth,
              f = l[0].x,
              p = l[l.length - 1].x,
              v = n * Math.abs(f - p),
              h = jn(
                l.map(function (m) {
                  return m.y || 0;
                }),
              );
            return (
              le(u) && typeof u == "number"
                ? (h = Math.max(u, h))
                : u &&
                  Array.isArray(u) &&
                  u.length &&
                  (h = Math.max(
                    jn(
                      u.map(function (m) {
                        return m.y || 0;
                      }),
                    ),
                    h,
                  )),
              le(h)
                ? D.createElement("rect", {
                    x: f < p ? f : f - v,
                    y: 0,
                    width: v,
                    height: Math.floor(
                      h + (c ? parseInt("".concat(c), 10) : 1),
                    ),
                  })
                : null
            );
          },
        },
        {
          key: "renderVerticalRect",
          value: function (n) {
            var a = this.props,
              u = a.baseLine,
              l = a.points,
              c = a.strokeWidth,
              f = l[0].y,
              p = l[l.length - 1].y,
              v = n * Math.abs(f - p),
              h = jn(
                l.map(function (m) {
                  return m.x || 0;
                }),
              );
            return (
              le(u) && typeof u == "number"
                ? (h = Math.max(u, h))
                : u &&
                  Array.isArray(u) &&
                  u.length &&
                  (h = Math.max(
                    jn(
                      u.map(function (m) {
                        return m.x || 0;
                      }),
                    ),
                    h,
                  )),
              le(h)
                ? D.createElement("rect", {
                    x: 0,
                    y: f < p ? f : f - v,
                    width: h + (c ? parseInt("".concat(c), 10) : 1),
                    height: Math.floor(v),
                  })
                : null
            );
          },
        },
        {
          key: "renderClipRect",
          value: function (n) {
            var a = this.props.layout;
            return a === "vertical"
              ? this.renderVerticalRect(n)
              : this.renderHorizontalRect(n);
          },
        },
        {
          key: "renderAreaStatically",
          value: function (n, a, u, l) {
            var c = this.props,
              f = c.layout,
              p = c.type,
              v = c.stroke,
              h = c.connectNulls,
              m = c.isRange;
            c.ref;
            var x = hj(c, s5);
            return D.createElement(
              Ze,
              { clipPath: u ? "url(#clipPath-".concat(l, ")") : null },
              D.createElement(
                Io,
                ai({}, je(x, !0), {
                  points: n,
                  connectNulls: h,
                  type: p,
                  baseLine: a,
                  layout: f,
                  stroke: "none",
                  className: "recharts-area-area",
                }),
              ),
              v !== "none" &&
                D.createElement(
                  Io,
                  ai({}, je(this.props, !1), {
                    className: "recharts-area-curve",
                    layout: f,
                    type: p,
                    connectNulls: h,
                    fill: "none",
                    points: n,
                  }),
                ),
              v !== "none" &&
                m &&
                D.createElement(
                  Io,
                  ai({}, je(this.props, !1), {
                    className: "recharts-area-curve",
                    layout: f,
                    type: p,
                    connectNulls: h,
                    fill: "none",
                    points: a,
                  }),
                ),
            );
          },
        },
        {
          key: "renderAreaWithAnimation",
          value: function (n, a) {
            var u = this,
              l = this.props,
              c = l.points,
              f = l.baseLine,
              p = l.isAnimationActive,
              v = l.animationBegin,
              h = l.animationDuration,
              m = l.animationEasing,
              x = l.animationId,
              _ = this.state,
              w = _.prevPoints,
              b = _.prevBaseLine;
            return D.createElement(
              rn,
              {
                begin: v,
                duration: h,
                isActive: p,
                easing: m,
                from: { t: 0 },
                to: { t: 1 },
                key: "area-".concat(x),
                onAnimationEnd: this.handleAnimationEnd,
                onAnimationStart: this.handleAnimationStart,
              },
              function (A) {
                var E = A.t;
                if (w) {
                  var T = w.length / c.length,
                    j = c.map(function (M, $) {
                      var V = Math.floor($ * T);
                      if (w[V]) {
                        var B = w[V],
                          L = or(B.x, M.x),
                          H = or(B.y, M.y);
                        return An(An({}, M), {}, { x: L(E), y: H(E) });
                      }
                      return M;
                    }),
                    S;
                  if (le(f) && typeof f == "number") {
                    var O = or(b, f);
                    S = O(E);
                  } else if (ke(f) || Sa(f)) {
                    var k = or(b, 0);
                    S = k(E);
                  } else
                    S = f.map(function (M, $) {
                      var V = Math.floor($ * T);
                      if (b[V]) {
                        var B = b[V],
                          L = or(B.x, M.x),
                          H = or(B.y, M.y);
                        return An(An({}, M), {}, { x: L(E), y: H(E) });
                      }
                      return M;
                    });
                  return u.renderAreaStatically(j, S, n, a);
                }
                return D.createElement(
                  Ze,
                  null,
                  D.createElement(
                    "defs",
                    null,
                    D.createElement(
                      "clipPath",
                      { id: "animationClipPath-".concat(a) },
                      u.renderClipRect(E),
                    ),
                  ),
                  D.createElement(
                    Ze,
                    { clipPath: "url(#animationClipPath-".concat(a, ")") },
                    u.renderAreaStatically(c, f, n, a),
                  ),
                );
              },
            );
          },
        },
        {
          key: "renderArea",
          value: function (n, a) {
            var u = this.props,
              l = u.points,
              c = u.baseLine,
              f = u.isAnimationActive,
              p = this.state,
              v = p.prevPoints,
              h = p.prevBaseLine,
              m = p.totalLength;
            return f &&
              l &&
              l.length &&
              ((!v && m > 0) || !Vo(v, l) || !Vo(h, c))
              ? this.renderAreaWithAnimation(n, a)
              : this.renderAreaStatically(l, c, n, a);
          },
        },
        {
          key: "render",
          value: function () {
            var n,
              a = this.props,
              u = a.hide,
              l = a.dot,
              c = a.points,
              f = a.className,
              p = a.top,
              v = a.left,
              h = a.xAxis,
              m = a.yAxis,
              x = a.width,
              _ = a.height,
              w = a.isAnimationActive,
              b = a.id;
            if (u || !c || !c.length) return null;
            var A = this.state.isAnimationFinished,
              E = c.length === 1,
              T = Ne("recharts-area", f),
              j = h && h.allowDataOverflow,
              S = m && m.allowDataOverflow,
              O = j || S,
              k = ke(b) ? this.id : b,
              M =
                (n = je(l, !1)) !== null && n !== void 0
                  ? n
                  : { r: 3, strokeWidth: 2 },
              $ = M.r,
              V = $ === void 0 ? 3 : $,
              B = M.strokeWidth,
              L = B === void 0 ? 2 : B,
              H = UM(l) ? l : {},
              G = H.clipDot,
              K = G === void 0 ? !0 : G,
              ee = V * 2 + L;
            return D.createElement(
              Ze,
              { className: T },
              j || S
                ? D.createElement(
                    "defs",
                    null,
                    D.createElement(
                      "clipPath",
                      { id: "clipPath-".concat(k) },
                      D.createElement("rect", {
                        x: j ? v : v - x / 2,
                        y: S ? p : p - _ / 2,
                        width: j ? x : x * 2,
                        height: S ? _ : _ * 2,
                      }),
                    ),
                    !K &&
                      D.createElement(
                        "clipPath",
                        { id: "clipPath-dots-".concat(k) },
                        D.createElement("rect", {
                          x: v - ee / 2,
                          y: p - ee / 2,
                          width: x + ee,
                          height: _ + ee,
                        }),
                      ),
                  )
                : null,
              E ? null : this.renderArea(O, k),
              (l || E) && this.renderDots(O, K, k),
              (!w || A) && In.renderCallByParent(this.props, c),
            );
          },
        },
      ],
      [
        {
          key: "getDerivedStateFromProps",
          value: function (n, a) {
            return n.animationId !== a.prevAnimationId
              ? {
                  prevAnimationId: n.animationId,
                  curPoints: n.points,
                  curBaseLine: n.baseLine,
                  prevPoints: a.curPoints,
                  prevBaseLine: a.curBaseLine,
                }
              : n.points !== a.curPoints || n.baseLine !== a.curBaseLine
                ? { curPoints: n.points, curBaseLine: n.baseLine }
                : null;
          },
        },
      ],
    )
  );
})(oe.PureComponent);
pj = Bn;
$r(Bn, "displayName", "Area");
$r(Bn, "defaultProps", {
  stroke: "#3182bd",
  fill: "#3182bd",
  fillOpacity: 0.6,
  xAxisId: 0,
  yAxisId: 0,
  legendType: "line",
  connectNulls: !1,
  points: [],
  dot: !1,
  activeDot: !0,
  hide: !1,
  isAnimationActive: !Pa.isSsr,
  animationBegin: 0,
  animationDuration: 1500,
  animationEasing: "ease",
});
$r(Bn, "getBaseValue", function (e, t, r, n) {
  var a = e.layout,
    u = e.baseValue,
    l = t.props.baseValue,
    c = l ?? u;
  if (le(c) && typeof c == "number") return c;
  var f = a === "horizontal" ? n : r,
    p = f.scale.domain();
  if (f.type === "number") {
    var v = Math.max(p[0], p[1]),
      h = Math.min(p[0], p[1]);
    return c === "dataMin"
      ? h
      : c === "dataMax" || v < 0
        ? v
        : Math.max(Math.min(p[0], p[1]), 0);
  }
  return c === "dataMin" ? p[0] : c === "dataMax" ? p[1] : p[0];
});
$r(Bn, "getComposedData", function (e) {
  var t = e.props,
    r = e.item,
    n = e.xAxis,
    a = e.yAxis,
    u = e.xAxisTicks,
    l = e.yAxisTicks,
    c = e.bandSize,
    f = e.dataKey,
    p = e.stackedData,
    v = e.dataStartIndex,
    h = e.displayedData,
    m = e.offset,
    x = t.layout,
    _ = p && p.length,
    w = pj.getBaseValue(t, r, n, a),
    b = x === "horizontal",
    A = !1,
    E = h.map(function (j, S) {
      var O;
      _
        ? (O = p[v + S])
        : ((O = Yt(j, f)), Array.isArray(O) ? (A = !0) : (O = [w, O]));
      var k = O[1] == null || (_ && Yt(j, f) == null);
      return b
        ? {
            x: kO({ axis: n, ticks: u, bandSize: c, entry: j, index: S }),
            y: k ? null : a.scale(O[1]),
            value: O,
            payload: j,
          }
        : {
            x: k ? null : n.scale(O[1]),
            y: kO({ axis: a, ticks: l, bandSize: c, entry: j, index: S }),
            value: O,
            payload: j,
          };
    }),
    T;
  return (
    _ || A
      ? (T = E.map(function (j) {
          var S = Array.isArray(j.value) ? j.value[0] : null;
          return b
            ? { x: j.x, y: S != null && j.y != null ? a.scale(S) : null }
            : { x: S != null ? n.scale(S) : null, y: j.y };
        }))
      : (T = b ? a.scale(w) : n.scale(w)),
    An({ points: E, baseLine: T, layout: x, isRange: A }, m)
  );
});
$r(Bn, "renderDotItem", function (e, t) {
  var r;
  if (D.isValidElement(e)) r = D.cloneElement(e, t);
  else if (Ae(e)) r = e(t);
  else {
    var n = Ne("recharts-area-dot", typeof e != "boolean" ? e.className : ""),
      a = t.key,
      u = hj(t, c5);
    r = D.createElement(jg, ai({}, u, { key: a, className: n }));
  }
  return r;
});
function ma(e) {
  "@babel/helpers - typeof";
  return (
    (ma =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    ma(e)
  );
}
function b5(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function x5(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    ((n.enumerable = n.enumerable || !1),
      (n.configurable = !0),
      "value" in n && (n.writable = !0),
      Object.defineProperty(e, bj(n.key), n));
  }
}
function w5(e, t, r) {
  return (
    t && x5(e.prototype, t),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function _5(e, t, r) {
  return (
    (t = Fs(t)),
    S5(
      e,
      mj() ? Reflect.construct(t, r || [], Fs(e).constructor) : t.apply(e, r),
    )
  );
}
function S5(e, t) {
  if (t && (ma(t) === "object" || typeof t == "function")) return t;
  if (t !== void 0)
    throw new TypeError(
      "Derived constructors may only return object or undefined",
    );
  return O5(e);
}
function O5(e) {
  if (e === void 0)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called",
    );
  return e;
}
function mj() {
  try {
    var e = !Boolean.prototype.valueOf.call(
      Reflect.construct(Boolean, [], function () {}),
    );
  } catch {}
  return (mj = function () {
    return !!e;
  })();
}
function Fs(e) {
  return (
    (Fs = Object.setPrototypeOf
      ? Object.getPrototypeOf.bind()
      : function (r) {
          return r.__proto__ || Object.getPrototypeOf(r);
        }),
    Fs(e)
  );
}
function P5(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  ((e.prototype = Object.create(t && t.prototype, {
    constructor: { value: e, writable: !0, configurable: !0 },
  })),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    t && Pm(e, t));
}
function Pm(e, t) {
  return (
    (Pm = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (n, a) {
          return ((n.__proto__ = a), n);
        }),
    Pm(e, t)
  );
}
function gj(e, t, r) {
  return (
    (t = bj(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function bj(e) {
  var t = A5(e, "string");
  return ma(t) == "symbol" ? t : t + "";
}
function A5(e, t) {
  if (ma(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (ma(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
function Am() {
  return (
    (Am = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    Am.apply(this, arguments)
  );
}
function E5(e) {
  var t = e.xAxisId,
    r = Ig(),
    n = Ng(),
    a = ej(t);
  return a == null
    ? null
    : oe.createElement(
        ja,
        Am({}, a, {
          className: Ne(
            "recharts-".concat(a.axisType, " ").concat(a.axisType),
            a.className,
          ),
          viewBox: { x: 0, y: 0, width: r, height: n },
          ticksGenerator: function (l) {
            return Qr(l, !0);
          },
        }),
      );
}
var bc = (function (e) {
  function t() {
    return (b5(this, t), _5(this, t, arguments));
  }
  return (
    P5(t, e),
    w5(t, [
      {
        key: "render",
        value: function () {
          return oe.createElement(E5, this.props);
        },
      },
    ])
  );
})(oe.Component);
gj(bc, "displayName", "XAxis");
gj(bc, "defaultProps", {
  allowDecimals: !0,
  hide: !1,
  orientation: "bottom",
  width: 0,
  height: 30,
  mirror: !1,
  xAxisId: 0,
  tickCount: 5,
  type: "category",
  padding: { left: 0, right: 0 },
  allowDataOverflow: !1,
  scale: "auto",
  reversed: !1,
  allowDuplicatedCategory: !0,
});
function ga(e) {
  "@babel/helpers - typeof";
  return (
    (ga =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    ga(e)
  );
}
function T5(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function j5(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    ((n.enumerable = n.enumerable || !1),
      (n.configurable = !0),
      "value" in n && (n.writable = !0),
      Object.defineProperty(e, _j(n.key), n));
  }
}
function k5(e, t, r) {
  return (
    t && j5(e.prototype, t),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function C5(e, t, r) {
  return (
    (t = zs(t)),
    M5(
      e,
      xj() ? Reflect.construct(t, r || [], zs(e).constructor) : t.apply(e, r),
    )
  );
}
function M5(e, t) {
  if (t && (ga(t) === "object" || typeof t == "function")) return t;
  if (t !== void 0)
    throw new TypeError(
      "Derived constructors may only return object or undefined",
    );
  return I5(e);
}
function I5(e) {
  if (e === void 0)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called",
    );
  return e;
}
function xj() {
  try {
    var e = !Boolean.prototype.valueOf.call(
      Reflect.construct(Boolean, [], function () {}),
    );
  } catch {}
  return (xj = function () {
    return !!e;
  })();
}
function zs(e) {
  return (
    (zs = Object.setPrototypeOf
      ? Object.getPrototypeOf.bind()
      : function (r) {
          return r.__proto__ || Object.getPrototypeOf(r);
        }),
    zs(e)
  );
}
function N5(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  ((e.prototype = Object.create(t && t.prototype, {
    constructor: { value: e, writable: !0, configurable: !0 },
  })),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    t && Em(e, t));
}
function Em(e, t) {
  return (
    (Em = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (n, a) {
          return ((n.__proto__ = a), n);
        }),
    Em(e, t)
  );
}
function wj(e, t, r) {
  return (
    (t = _j(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function _j(e) {
  var t = $5(e, "string");
  return ga(t) == "symbol" ? t : t + "";
}
function $5(e, t) {
  if (ga(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (ga(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
function Tm() {
  return (
    (Tm = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    Tm.apply(this, arguments)
  );
}
var R5 = function (t) {
    var r = t.yAxisId,
      n = Ig(),
      a = Ng(),
      u = tj(r);
    return u == null
      ? null
      : oe.createElement(
          ja,
          Tm({}, u, {
            className: Ne(
              "recharts-".concat(u.axisType, " ").concat(u.axisType),
              u.className,
            ),
            viewBox: { x: 0, y: 0, width: n, height: a },
            ticksGenerator: function (c) {
              return Qr(c, !0);
            },
          }),
        );
  },
  xc = (function (e) {
    function t() {
      return (T5(this, t), C5(this, t, arguments));
    }
    return (
      N5(t, e),
      k5(t, [
        {
          key: "render",
          value: function () {
            return oe.createElement(R5, this.props);
          },
        },
      ])
    );
  })(oe.Component);
wj(xc, "displayName", "YAxis");
wj(xc, "defaultProps", {
  allowDuplicatedCategory: !0,
  allowDecimals: !0,
  hide: !1,
  orientation: "left",
  width: 60,
  height: 0,
  mirror: !1,
  yAxisId: 0,
  tickCount: 5,
  type: "number",
  padding: { top: 0, bottom: 0 },
  allowDataOverflow: !1,
  scale: "auto",
  reversed: !1,
});
function pA(e) {
  return q5(e) || B5(e) || L5(e) || D5();
}
function D5() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function L5(e, t) {
  if (e) {
    if (typeof e == "string") return jm(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (r === "Object" && e.constructor && (r = e.constructor.name),
      r === "Map" || r === "Set")
    )
      return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))
      return jm(e, t);
  }
}
function B5(e) {
  if (
    (typeof Symbol < "u" && e[Symbol.iterator] != null) ||
    e["@@iterator"] != null
  )
    return Array.from(e);
}
function q5(e) {
  if (Array.isArray(e)) return jm(e);
}
function jm(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
var km = function (t, r, n, a, u) {
    var l = Or(t, Rg),
      c = Or(t, yc),
      f = [].concat(pA(l), pA(c)),
      p = Or(t, gc),
      v = "".concat(a, "Id"),
      h = a[0],
      m = r;
    if (
      (f.length &&
        (m = f.reduce(function (w, b) {
          if (
            b.props[v] === n &&
            Dr(b.props, "extendDomain") &&
            le(b.props[h])
          ) {
            var A = b.props[h];
            return [Math.min(w[0], A), Math.max(w[1], A)];
          }
          return w;
        }, m)),
      p.length)
    ) {
      var x = "".concat(h, "1"),
        _ = "".concat(h, "2");
      m = p.reduce(function (w, b) {
        if (
          b.props[v] === n &&
          Dr(b.props, "extendDomain") &&
          le(b.props[x]) &&
          le(b.props[_])
        ) {
          var A = b.props[x],
            E = b.props[_];
          return [Math.min(w[0], A, E), Math.max(w[1], A, E)];
        }
        return w;
      }, m);
    }
    return (
      u &&
        u.length &&
        (m = u.reduce(function (w, b) {
          return le(b) ? [Math.min(w[0], b), Math.max(w[1], b)] : w;
        }, m)),
      m
    );
  },
  py = { exports: {} },
  hA;
function F5() {
  return (
    hA ||
      ((hA = 1),
      (function (e) {
        var t = Object.prototype.hasOwnProperty,
          r = "~";
        function n() {}
        Object.create &&
          ((n.prototype = Object.create(null)), new n().__proto__ || (r = !1));
        function a(f, p, v) {
          ((this.fn = f), (this.context = p), (this.once = v || !1));
        }
        function u(f, p, v, h, m) {
          if (typeof v != "function")
            throw new TypeError("The listener must be a function");
          var x = new a(v, h || f, m),
            _ = r ? r + p : p;
          return (
            f._events[_]
              ? f._events[_].fn
                ? (f._events[_] = [f._events[_], x])
                : f._events[_].push(x)
              : ((f._events[_] = x), f._eventsCount++),
            f
          );
        }
        function l(f, p) {
          --f._eventsCount === 0 ? (f._events = new n()) : delete f._events[p];
        }
        function c() {
          ((this._events = new n()), (this._eventsCount = 0));
        }
        ((c.prototype.eventNames = function () {
          var p = [],
            v,
            h;
          if (this._eventsCount === 0) return p;
          for (h in (v = this._events))
            t.call(v, h) && p.push(r ? h.slice(1) : h);
          return Object.getOwnPropertySymbols
            ? p.concat(Object.getOwnPropertySymbols(v))
            : p;
        }),
          (c.prototype.listeners = function (p) {
            var v = r ? r + p : p,
              h = this._events[v];
            if (!h) return [];
            if (h.fn) return [h.fn];
            for (var m = 0, x = h.length, _ = new Array(x); m < x; m++)
              _[m] = h[m].fn;
            return _;
          }),
          (c.prototype.listenerCount = function (p) {
            var v = r ? r + p : p,
              h = this._events[v];
            return h ? (h.fn ? 1 : h.length) : 0;
          }),
          (c.prototype.emit = function (p, v, h, m, x, _) {
            var w = r ? r + p : p;
            if (!this._events[w]) return !1;
            var b = this._events[w],
              A = arguments.length,
              E,
              T;
            if (b.fn) {
              switch ((b.once && this.removeListener(p, b.fn, void 0, !0), A)) {
                case 1:
                  return (b.fn.call(b.context), !0);
                case 2:
                  return (b.fn.call(b.context, v), !0);
                case 3:
                  return (b.fn.call(b.context, v, h), !0);
                case 4:
                  return (b.fn.call(b.context, v, h, m), !0);
                case 5:
                  return (b.fn.call(b.context, v, h, m, x), !0);
                case 6:
                  return (b.fn.call(b.context, v, h, m, x, _), !0);
              }
              for (T = 1, E = new Array(A - 1); T < A; T++)
                E[T - 1] = arguments[T];
              b.fn.apply(b.context, E);
            } else {
              var j = b.length,
                S;
              for (T = 0; T < j; T++)
                switch (
                  (b[T].once && this.removeListener(p, b[T].fn, void 0, !0), A)
                ) {
                  case 1:
                    b[T].fn.call(b[T].context);
                    break;
                  case 2:
                    b[T].fn.call(b[T].context, v);
                    break;
                  case 3:
                    b[T].fn.call(b[T].context, v, h);
                    break;
                  case 4:
                    b[T].fn.call(b[T].context, v, h, m);
                    break;
                  default:
                    if (!E)
                      for (S = 1, E = new Array(A - 1); S < A; S++)
                        E[S - 1] = arguments[S];
                    b[T].fn.apply(b[T].context, E);
                }
            }
            return !0;
          }),
          (c.prototype.on = function (p, v, h) {
            return u(this, p, v, h, !1);
          }),
          (c.prototype.once = function (p, v, h) {
            return u(this, p, v, h, !0);
          }),
          (c.prototype.removeListener = function (p, v, h, m) {
            var x = r ? r + p : p;
            if (!this._events[x]) return this;
            if (!v) return (l(this, x), this);
            var _ = this._events[x];
            if (_.fn)
              _.fn === v &&
                (!m || _.once) &&
                (!h || _.context === h) &&
                l(this, x);
            else {
              for (var w = 0, b = [], A = _.length; w < A; w++)
                (_[w].fn !== v ||
                  (m && !_[w].once) ||
                  (h && _[w].context !== h)) &&
                  b.push(_[w]);
              b.length
                ? (this._events[x] = b.length === 1 ? b[0] : b)
                : l(this, x);
            }
            return this;
          }),
          (c.prototype.removeAllListeners = function (p) {
            var v;
            return (
              p
                ? ((v = r ? r + p : p), this._events[v] && l(this, v))
                : ((this._events = new n()), (this._eventsCount = 0)),
              this
            );
          }),
          (c.prototype.off = c.prototype.removeListener),
          (c.prototype.addListener = c.prototype.on),
          (c.prefixed = r),
          (c.EventEmitter = c),
          (e.exports = c));
      })(py)),
    py.exports
  );
}
var z5 = F5();
const U5 = qe(z5);
var hy = new U5(),
  vy = "recharts.syncMouseEvents";
function hu(e) {
  "@babel/helpers - typeof";
  return (
    (hu =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    hu(e)
  );
}
function W5(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function H5(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    ((n.enumerable = n.enumerable || !1),
      (n.configurable = !0),
      "value" in n && (n.writable = !0),
      Object.defineProperty(e, Sj(n.key), n));
  }
}
function V5(e, t, r) {
  return (
    t && H5(e.prototype, t),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function yy(e, t, r) {
  return (
    (t = Sj(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function Sj(e) {
  var t = G5(e, "string");
  return hu(t) == "symbol" ? t : t + "";
}
function G5(e, t) {
  if (hu(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (hu(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(e);
}
var K5 = (function () {
  function e() {
    (W5(this, e),
      yy(this, "activeIndex", 0),
      yy(this, "coordinateList", []),
      yy(this, "layout", "horizontal"));
  }
  return V5(e, [
    {
      key: "setDetails",
      value: function (r) {
        var n,
          a = r.coordinateList,
          u = a === void 0 ? null : a,
          l = r.container,
          c = l === void 0 ? null : l,
          f = r.layout,
          p = f === void 0 ? null : f,
          v = r.offset,
          h = v === void 0 ? null : v,
          m = r.mouseHandlerCallback,
          x = m === void 0 ? null : m;
        ((this.coordinateList =
          (n = u ?? this.coordinateList) !== null && n !== void 0 ? n : []),
          (this.container = c ?? this.container),
          (this.layout = p ?? this.layout),
          (this.offset = h ?? this.offset),
          (this.mouseHandlerCallback = x ?? this.mouseHandlerCallback),
          (this.activeIndex = Math.min(
            Math.max(this.activeIndex, 0),
            this.coordinateList.length - 1,
          )));
      },
    },
    {
      key: "focus",
      value: function () {
        this.spoofMouse();
      },
    },
    {
      key: "keyboardEvent",
      value: function (r) {
        if (this.coordinateList.length !== 0)
          switch (r.key) {
            case "ArrowRight": {
              if (this.layout !== "horizontal") return;
              ((this.activeIndex = Math.min(
                this.activeIndex + 1,
                this.coordinateList.length - 1,
              )),
                this.spoofMouse());
              break;
            }
            case "ArrowLeft": {
              if (this.layout !== "horizontal") return;
              ((this.activeIndex = Math.max(this.activeIndex - 1, 0)),
                this.spoofMouse());
              break;
            }
          }
      },
    },
    {
      key: "setIndex",
      value: function (r) {
        this.activeIndex = r;
      },
    },
    {
      key: "spoofMouse",
      value: function () {
        var r, n;
        if (this.layout === "horizontal" && this.coordinateList.length !== 0) {
          var a = this.container.getBoundingClientRect(),
            u = a.x,
            l = a.y,
            c = a.height,
            f = this.coordinateList[this.activeIndex].coordinate,
            p =
              ((r = window) === null || r === void 0 ? void 0 : r.scrollX) || 0,
            v =
              ((n = window) === null || n === void 0 ? void 0 : n.scrollY) || 0,
            h = u + f + p,
            m = l + this.offset.top + c / 2 + v;
          this.mouseHandlerCallback({ pageX: h, pageY: m });
        }
      },
    },
  ]);
})();
function X5(e, t, r) {
  if (r === "number" && t === !0 && Array.isArray(e)) {
    var n = e == null ? void 0 : e[0],
      a = e == null ? void 0 : e[1];
    if (n && a && le(n) && le(a)) return !0;
  }
  return !1;
}
function Y5(e, t, r, n) {
  var a = n / 2;
  return {
    stroke: "none",
    fill: "#ccc",
    x: e === "horizontal" ? t.x - a : r.left + 0.5,
    y: e === "horizontal" ? r.top + 0.5 : t.y - a,
    width: e === "horizontal" ? n : r.width - 1,
    height: e === "horizontal" ? r.height - 1 : n,
  };
}
function Oj(e) {
  var t = e.cx,
    r = e.cy,
    n = e.radius,
    a = e.startAngle,
    u = e.endAngle,
    l = St(t, r, n, a),
    c = St(t, r, n, u);
  return {
    points: [l, c],
    cx: t,
    cy: r,
    radius: n,
    startAngle: a,
    endAngle: u,
  };
}
function Q5(e, t, r) {
  var n, a, u, l;
  if (e === "horizontal")
    ((n = t.x), (u = n), (a = r.top), (l = r.top + r.height));
  else if (e === "vertical")
    ((a = t.y), (l = a), (n = r.left), (u = r.left + r.width));
  else if (t.cx != null && t.cy != null)
    if (e === "centric") {
      var c = t.cx,
        f = t.cy,
        p = t.innerRadius,
        v = t.outerRadius,
        h = t.angle,
        m = St(c, f, p, h),
        x = St(c, f, v, h);
      ((n = m.x), (a = m.y), (u = x.x), (l = x.y));
    } else return Oj(t);
  return [
    { x: n, y: a },
    { x: u, y: l },
  ];
}
function vu(e) {
  "@babel/helpers - typeof";
  return (
    (vu =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    vu(e)
  );
}
function vA(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (a) {
        return Object.getOwnPropertyDescriptor(e, a).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function Wl(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? vA(Object(r), !0).forEach(function (n) {
          Z5(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : vA(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function Z5(e, t, r) {
  return (
    (t = J5(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function J5(e) {
  var t = e6(e, "string");
  return vu(t) == "symbol" ? t : t + "";
}
function e6(e, t) {
  if (vu(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (vu(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
function t6(e) {
  var t,
    r,
    n = e.element,
    a = e.tooltipEventType,
    u = e.isActive,
    l = e.activeCoordinate,
    c = e.activePayload,
    f = e.offset,
    p = e.activeTooltipIndex,
    v = e.tooltipAxisBandSize,
    h = e.layout,
    m = e.chartName,
    x =
      (t = n.props.cursor) !== null && t !== void 0
        ? t
        : (r = n.type.defaultProps) === null || r === void 0
          ? void 0
          : r.cursor;
  if (!n || !x || !u || !l || (m !== "ScatterChart" && a !== "axis"))
    return null;
  var _,
    w = Io;
  if (m === "ScatterChart") ((_ = l), (w = rz));
  else if (m === "BarChart") ((_ = Y5(h, l, f, v)), (w = Tg));
  else if (h === "radial") {
    var b = Oj(l),
      A = b.cx,
      E = b.cy,
      T = b.radius,
      j = b.startAngle,
      S = b.endAngle;
    ((_ = {
      cx: A,
      cy: E,
      startAngle: j,
      endAngle: S,
      innerRadius: T,
      outerRadius: T,
    }),
      (w = kT));
  } else ((_ = { points: Q5(h, l, f) }), (w = Io));
  var O = Wl(
    Wl(Wl(Wl({ stroke: "#ccc", pointerEvents: "none" }, f), _), je(x, !1)),
    {},
    {
      payload: c,
      payloadIndex: p,
      className: Ne("recharts-tooltip-cursor", x.className),
    },
  );
  return oe.isValidElement(x) ? oe.cloneElement(x, O) : oe.createElement(w, O);
}
var r6 = ["item"],
  n6 = [
    "children",
    "className",
    "width",
    "height",
    "style",
    "compact",
    "title",
    "desc",
  ];
function ba(e) {
  "@babel/helpers - typeof";
  return (
    (ba =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (t) {
            return typeof t;
          }
        : function (t) {
            return t &&
              typeof Symbol == "function" &&
              t.constructor === Symbol &&
              t !== Symbol.prototype
              ? "symbol"
              : typeof t;
          }),
    ba(e)
  );
}
function Gi() {
  return (
    (Gi = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var t = 1; t < arguments.length; t++) {
            var r = arguments[t];
            for (var n in r)
              Object.prototype.hasOwnProperty.call(r, n) && (e[n] = r[n]);
          }
          return e;
        }),
    Gi.apply(this, arguments)
  );
}
function yA(e, t) {
  return o6(e) || a6(e, t) || Aj(e, t) || i6();
}
function i6() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function a6(e, t) {
  var r =
    e == null
      ? null
      : (typeof Symbol < "u" && e[Symbol.iterator]) || e["@@iterator"];
  if (r != null) {
    var n,
      a,
      u,
      l,
      c = [],
      f = !0,
      p = !1;
    try {
      if (((u = (r = r.call(e)).next), t !== 0))
        for (
          ;
          !(f = (n = u.call(r)).done) && (c.push(n.value), c.length !== t);
          f = !0
        );
    } catch (v) {
      ((p = !0), (a = v));
    } finally {
      try {
        if (!f && r.return != null && ((l = r.return()), Object(l) !== l))
          return;
      } finally {
        if (p) throw a;
      }
    }
    return c;
  }
}
function o6(e) {
  if (Array.isArray(e)) return e;
}
function mA(e, t) {
  if (e == null) return {};
  var r = u6(e, t),
    n,
    a;
  if (Object.getOwnPropertySymbols) {
    var u = Object.getOwnPropertySymbols(e);
    for (a = 0; a < u.length; a++)
      ((n = u[a]),
        !(t.indexOf(n) >= 0) &&
          Object.prototype.propertyIsEnumerable.call(e, n) &&
          (r[n] = e[n]));
  }
  return r;
}
function u6(e, t) {
  if (e == null) return {};
  var r = {};
  for (var n in e)
    if (Object.prototype.hasOwnProperty.call(e, n)) {
      if (t.indexOf(n) >= 0) continue;
      r[n] = e[n];
    }
  return r;
}
function l6(e, t) {
  if (!(e instanceof t))
    throw new TypeError("Cannot call a class as a function");
}
function s6(e, t) {
  for (var r = 0; r < t.length; r++) {
    var n = t[r];
    ((n.enumerable = n.enumerable || !1),
      (n.configurable = !0),
      "value" in n && (n.writable = !0),
      Object.defineProperty(e, Ej(n.key), n));
  }
}
function c6(e, t, r) {
  return (
    t && s6(e.prototype, t),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function f6(e, t, r) {
  return (
    (t = Us(t)),
    d6(
      e,
      Pj() ? Reflect.construct(t, r || [], Us(e).constructor) : t.apply(e, r),
    )
  );
}
function d6(e, t) {
  if (t && (ba(t) === "object" || typeof t == "function")) return t;
  if (t !== void 0)
    throw new TypeError(
      "Derived constructors may only return object or undefined",
    );
  return p6(e);
}
function p6(e) {
  if (e === void 0)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called",
    );
  return e;
}
function Pj() {
  try {
    var e = !Boolean.prototype.valueOf.call(
      Reflect.construct(Boolean, [], function () {}),
    );
  } catch {}
  return (Pj = function () {
    return !!e;
  })();
}
function Us(e) {
  return (
    (Us = Object.setPrototypeOf
      ? Object.getPrototypeOf.bind()
      : function (r) {
          return r.__proto__ || Object.getPrototypeOf(r);
        }),
    Us(e)
  );
}
function h6(e, t) {
  if (typeof t != "function" && t !== null)
    throw new TypeError("Super expression must either be null or a function");
  ((e.prototype = Object.create(t && t.prototype, {
    constructor: { value: e, writable: !0, configurable: !0 },
  })),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    t && Cm(e, t));
}
function Cm(e, t) {
  return (
    (Cm = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (n, a) {
          return ((n.__proto__ = a), n);
        }),
    Cm(e, t)
  );
}
function xa(e) {
  return m6(e) || y6(e) || Aj(e) || v6();
}
function v6() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function Aj(e, t) {
  if (e) {
    if (typeof e == "string") return Mm(e, t);
    var r = Object.prototype.toString.call(e).slice(8, -1);
    if (
      (r === "Object" && e.constructor && (r = e.constructor.name),
      r === "Map" || r === "Set")
    )
      return Array.from(e);
    if (r === "Arguments" || /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r))
      return Mm(e, t);
  }
}
function y6(e) {
  if (
    (typeof Symbol < "u" && e[Symbol.iterator] != null) ||
    e["@@iterator"] != null
  )
    return Array.from(e);
}
function m6(e) {
  if (Array.isArray(e)) return Mm(e);
}
function Mm(e, t) {
  (t == null || t > e.length) && (t = e.length);
  for (var r = 0, n = new Array(t); r < t; r++) n[r] = e[r];
  return n;
}
function gA(e, t) {
  var r = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var n = Object.getOwnPropertySymbols(e);
    (t &&
      (n = n.filter(function (a) {
        return Object.getOwnPropertyDescriptor(e, a).enumerable;
      })),
      r.push.apply(r, n));
  }
  return r;
}
function Y(e) {
  for (var t = 1; t < arguments.length; t++) {
    var r = arguments[t] != null ? arguments[t] : {};
    t % 2
      ? gA(Object(r), !0).forEach(function (n) {
          we(e, n, r[n]);
        })
      : Object.getOwnPropertyDescriptors
        ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(r))
        : gA(Object(r)).forEach(function (n) {
            Object.defineProperty(e, n, Object.getOwnPropertyDescriptor(r, n));
          });
  }
  return e;
}
function we(e, t, r) {
  return (
    (t = Ej(t)),
    t in e
      ? Object.defineProperty(e, t, {
          value: r,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[t] = r),
    e
  );
}
function Ej(e) {
  var t = g6(e, "string");
  return ba(t) == "symbol" ? t : t + "";
}
function g6(e, t) {
  if (ba(e) != "object" || !e) return e;
  var r = e[Symbol.toPrimitive];
  if (r !== void 0) {
    var n = r.call(e, t);
    if (ba(n) != "object") return n;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (t === "string" ? String : Number)(e);
}
var b6 = { xAxis: ["bottom", "top"], yAxis: ["left", "right"] },
  x6 = { width: "100%", height: "100%" },
  Tj = { x: 0, y: 0 };
function Hl(e) {
  return e;
}
var w6 = function (t, r) {
    return r === "horizontal"
      ? t.x
      : r === "vertical"
        ? t.y
        : r === "centric"
          ? t.angle
          : t.radius;
  },
  _6 = function (t, r, n, a) {
    var u = r.find(function (v) {
      return v && v.index === n;
    });
    if (u) {
      if (t === "horizontal") return { x: u.coordinate, y: a.y };
      if (t === "vertical") return { x: a.x, y: u.coordinate };
      if (t === "centric") {
        var l = u.coordinate,
          c = a.radius;
        return Y(
          Y(Y({}, a), St(a.cx, a.cy, c, l)),
          {},
          { angle: l, radius: c },
        );
      }
      var f = u.coordinate,
        p = a.angle;
      return Y(Y(Y({}, a), St(a.cx, a.cy, f, p)), {}, { angle: p, radius: f });
    }
    return Tj;
  },
  wc = function (t, r) {
    var n = r.graphicalItems,
      a = r.dataStartIndex,
      u = r.dataEndIndex,
      l = (n ?? []).reduce(function (c, f) {
        var p = f.props.data;
        return p && p.length ? [].concat(xa(c), xa(p)) : c;
      }, []);
    return l.length > 0
      ? l
      : t && t.length && le(a) && le(u)
        ? t.slice(a, u + 1)
        : [];
  };
function jj(e) {
  return e === "number" ? [0, "auto"] : void 0;
}
var Im = function (t, r, n, a) {
    var u = t.graphicalItems,
      l = t.tooltipAxis,
      c = wc(r, t);
    return n < 0 || !u || !u.length || n >= c.length
      ? null
      : u.reduce(function (f, p) {
          var v,
            h = (v = p.props.data) !== null && v !== void 0 ? v : r;
          h &&
            t.dataStartIndex + t.dataEndIndex !== 0 &&
            t.dataEndIndex - t.dataStartIndex >= n &&
            (h = h.slice(t.dataStartIndex, t.dataEndIndex + 1));
          var m;
          if (l.dataKey && !l.allowDuplicatedCategory) {
            var x = h === void 0 ? c : h;
            m = Vl(x, l.dataKey, a);
          } else m = (h && h[n]) || c[n];
          return m ? [].concat(xa(f), [ET(p, m)]) : f;
        }, []);
  },
  bA = function (t, r, n, a) {
    var u = a || { x: t.chartX, y: t.chartY },
      l = w6(u, n),
      c = t.orderedTooltipTicks,
      f = t.tooltipAxis,
      p = t.tooltipTicks,
      v = $3(l, c, p, f);
    if (v >= 0 && p) {
      var h = p[v] && p[v].value,
        m = Im(t, r, v, h),
        x = _6(n, c, v, u);
      return {
        activeTooltipIndex: v,
        activeLabel: h,
        activePayload: m,
        activeCoordinate: x,
      };
    }
    return null;
  },
  S6 = function (t, r) {
    var n = r.axes,
      a = r.graphicalItems,
      u = r.axisType,
      l = r.axisIdKey,
      c = r.stackGroups,
      f = r.dataStartIndex,
      p = r.dataEndIndex,
      v = t.layout,
      h = t.children,
      m = t.stackOffset,
      x = OT(v, u);
    return n.reduce(function (_, w) {
      var b,
        A =
          w.type.defaultProps !== void 0
            ? Y(Y({}, w.type.defaultProps), w.props)
            : w.props,
        E = A.type,
        T = A.dataKey,
        j = A.allowDataOverflow,
        S = A.allowDuplicatedCategory,
        O = A.scale,
        k = A.ticks,
        M = A.includeHidden,
        $ = A[l];
      if (_[$]) return _;
      var V = wc(t.data, {
          graphicalItems: a.filter(function (q) {
            var se,
              he =
                l in q.props
                  ? q.props[l]
                  : (se = q.type.defaultProps) === null || se === void 0
                    ? void 0
                    : se[l];
            return he === $;
          }),
          dataStartIndex: f,
          dataEndIndex: p,
        }),
        B = V.length,
        L,
        H,
        G;
      X5(A.domain, j, E) &&
        ((L = Zy(A.domain, null, j)),
        x && (E === "number" || O !== "auto") && (G = Mo(V, T, "category")));
      var K = jj(E);
      if (!L || L.length === 0) {
        var ee,
          J = (ee = A.domain) !== null && ee !== void 0 ? ee : K;
        if (T) {
          if (((L = Mo(V, T, E)), E === "category" && x)) {
            var W = IM(L);
            S && W
              ? ((H = L), (L = ks(0, B)))
              : S ||
                (L = NO(J, L, w).reduce(function (q, se) {
                  return q.indexOf(se) >= 0 ? q : [].concat(xa(q), [se]);
                }, []));
          } else if (E === "category")
            S
              ? (L = L.filter(function (q) {
                  return q !== "" && !ke(q);
                }))
              : (L = NO(J, L, w).reduce(function (q, se) {
                  return q.indexOf(se) >= 0 || se === "" || ke(se)
                    ? q
                    : [].concat(xa(q), [se]);
                }, []));
          else if (E === "number") {
            var Z = q3(
              V,
              a.filter(function (q) {
                var se,
                  he,
                  ge =
                    l in q.props
                      ? q.props[l]
                      : (se = q.type.defaultProps) === null || se === void 0
                        ? void 0
                        : se[l],
                  Se =
                    "hide" in q.props
                      ? q.props.hide
                      : (he = q.type.defaultProps) === null || he === void 0
                        ? void 0
                        : he.hide;
                return ge === $ && (M || !Se);
              }),
              T,
              u,
              v,
            );
            Z && (L = Z);
          }
          x && (E === "number" || O !== "auto") && (G = Mo(V, T, "category"));
        } else
          x
            ? (L = ks(0, B))
            : c && c[$] && c[$].hasStack && E === "number"
              ? (L = m === "expand" ? [0, 1] : AT(c[$].stackGroups, f, p))
              : (L = ST(
                  V,
                  a.filter(function (q) {
                    var se = l in q.props ? q.props[l] : q.type.defaultProps[l],
                      he =
                        "hide" in q.props
                          ? q.props.hide
                          : q.type.defaultProps.hide;
                    return se === $ && (M || !he);
                  }),
                  E,
                  v,
                  !0,
                ));
        if (E === "number") ((L = km(h, L, $, u, k)), J && (L = Zy(J, L, j)));
        else if (E === "category" && J) {
          var X = J,
            I = L.every(function (q) {
              return X.indexOf(q) >= 0;
            });
          I && (L = X);
        }
      }
      return Y(
        Y({}, _),
        {},
        we(
          {},
          $,
          Y(
            Y({}, A),
            {},
            {
              axisType: u,
              domain: L,
              categoricalDomain: G,
              duplicateDomain: H,
              originalDomain: (b = A.domain) !== null && b !== void 0 ? b : K,
              isCategorical: x,
              layout: v,
            },
          ),
        ),
      );
    }, {});
  },
  O6 = function (t, r) {
    var n = r.graphicalItems,
      a = r.Axis,
      u = r.axisType,
      l = r.axisIdKey,
      c = r.stackGroups,
      f = r.dataStartIndex,
      p = r.dataEndIndex,
      v = t.layout,
      h = t.children,
      m = wc(t.data, { graphicalItems: n, dataStartIndex: f, dataEndIndex: p }),
      x = m.length,
      _ = OT(v, u),
      w = -1;
    return n.reduce(function (b, A) {
      var E =
          A.type.defaultProps !== void 0
            ? Y(Y({}, A.type.defaultProps), A.props)
            : A.props,
        T = E[l],
        j = jj("number");
      if (!b[T]) {
        w++;
        var S;
        return (
          _
            ? (S = ks(0, x))
            : c && c[T] && c[T].hasStack
              ? ((S = AT(c[T].stackGroups, f, p)), (S = km(h, S, T, u)))
              : ((S = Zy(
                  j,
                  ST(
                    m,
                    n.filter(function (O) {
                      var k,
                        M,
                        $ =
                          l in O.props
                            ? O.props[l]
                            : (k = O.type.defaultProps) === null || k === void 0
                              ? void 0
                              : k[l],
                        V =
                          "hide" in O.props
                            ? O.props.hide
                            : (M = O.type.defaultProps) === null || M === void 0
                              ? void 0
                              : M.hide;
                      return $ === T && !V;
                    }),
                    "number",
                    v,
                  ),
                  a.defaultProps.allowDataOverflow,
                )),
                (S = km(h, S, T, u))),
          Y(
            Y({}, b),
            {},
            we(
              {},
              T,
              Y(
                Y({ axisType: u }, a.defaultProps),
                {},
                {
                  hide: !0,
                  orientation: lr(b6, "".concat(u, ".").concat(w % 2), null),
                  domain: S,
                  originalDomain: j,
                  isCategorical: _,
                  layout: v,
                },
              ),
            ),
          )
        );
      }
      return b;
    }, {});
  },
  P6 = function (t, r) {
    var n = r.axisType,
      a = n === void 0 ? "xAxis" : n,
      u = r.AxisComp,
      l = r.graphicalItems,
      c = r.stackGroups,
      f = r.dataStartIndex,
      p = r.dataEndIndex,
      v = t.children,
      h = "".concat(a, "Id"),
      m = Or(v, u),
      x = {};
    return (
      m && m.length
        ? (x = S6(t, {
            axes: m,
            graphicalItems: l,
            axisType: a,
            axisIdKey: h,
            stackGroups: c,
            dataStartIndex: f,
            dataEndIndex: p,
          }))
        : l &&
          l.length &&
          (x = O6(t, {
            Axis: u,
            graphicalItems: l,
            axisType: a,
            axisIdKey: h,
            stackGroups: c,
            dataStartIndex: f,
            dataEndIndex: p,
          })),
      x
    );
  },
  A6 = function (t) {
    var r = Tn(t),
      n = Qr(r, !1, !0);
    return {
      tooltipTicks: n,
      orderedTooltipTicks: tg(n, function (a) {
        return a.coordinate;
      }),
      tooltipAxis: r,
      tooltipAxisBandSize: xs(r, n),
    };
  },
  xA = function (t) {
    var r = t.children,
      n = t.defaultShowTooltip,
      a = Kt(r, ca),
      u = 0,
      l = 0;
    return (
      t.data && t.data.length !== 0 && (l = t.data.length - 1),
      a &&
        a.props &&
        (a.props.startIndex >= 0 && (u = a.props.startIndex),
        a.props.endIndex >= 0 && (l = a.props.endIndex)),
      {
        chartX: 0,
        chartY: 0,
        dataStartIndex: u,
        dataEndIndex: l,
        activeTooltipIndex: -1,
        isTooltipActive: !!n,
      }
    );
  },
  E6 = function (t) {
    return !t || !t.length
      ? !1
      : t.some(function (r) {
          var n = Cn(r && r.type);
          return n && n.indexOf("Bar") >= 0;
        });
  },
  wA = function (t) {
    return t === "horizontal"
      ? { numericAxisName: "yAxis", cateAxisName: "xAxis" }
      : t === "vertical"
        ? { numericAxisName: "xAxis", cateAxisName: "yAxis" }
        : t === "centric"
          ? { numericAxisName: "radiusAxis", cateAxisName: "angleAxis" }
          : { numericAxisName: "angleAxis", cateAxisName: "radiusAxis" };
  },
  T6 = function (t, r) {
    var n = t.props,
      a = t.graphicalItems,
      u = t.xAxisMap,
      l = u === void 0 ? {} : u,
      c = t.yAxisMap,
      f = c === void 0 ? {} : c,
      p = n.width,
      v = n.height,
      h = n.children,
      m = n.margin || {},
      x = Kt(h, ca),
      _ = Kt(h, Xi),
      w = Object.keys(f).reduce(
        function (S, O) {
          var k = f[O],
            M = k.orientation;
          return !k.mirror && !k.hide
            ? Y(Y({}, S), {}, we({}, M, S[M] + k.width))
            : S;
        },
        { left: m.left || 0, right: m.right || 0 },
      ),
      b = Object.keys(l).reduce(
        function (S, O) {
          var k = l[O],
            M = k.orientation;
          return !k.mirror && !k.hide
            ? Y(Y({}, S), {}, we({}, M, lr(S, "".concat(M)) + k.height))
            : S;
        },
        { top: m.top || 0, bottom: m.bottom || 0 },
      ),
      A = Y(Y({}, b), w),
      E = A.bottom;
    (x && (A.bottom += x.props.height || ca.defaultProps.height),
      _ && r && (A = L3(A, a, n, r)));
    var T = p - A.left - A.right,
      j = v - A.top - A.bottom;
    return Y(
      Y({ brushBottom: E }, A),
      {},
      { width: Math.max(T, 0), height: Math.max(j, 0) },
    );
  },
  j6 = function (t, r) {
    if (r === "xAxis") return t[r].width;
    if (r === "yAxis") return t[r].height;
  },
  k6 = function (t) {
    var r = t.chartName,
      n = t.GraphicalChild,
      a = t.defaultTooltipEventType,
      u = a === void 0 ? "axis" : a,
      l = t.validateTooltipEventTypes,
      c = l === void 0 ? ["axis"] : l,
      f = t.axisComponents,
      p = t.legendContent,
      v = t.formatAxisMap,
      h = t.defaultProps,
      m = function (A, E) {
        var T = E.graphicalItems,
          j = E.stackGroups,
          S = E.offset,
          O = E.updateId,
          k = E.dataStartIndex,
          M = E.dataEndIndex,
          $ = A.barSize,
          V = A.layout,
          B = A.barGap,
          L = A.barCategoryGap,
          H = A.maxBarSize,
          G = wA(V),
          K = G.numericAxisName,
          ee = G.cateAxisName,
          J = E6(T),
          W = [];
        return (
          T.forEach(function (Z, X) {
            var I = wc(A.data, {
                graphicalItems: [Z],
                dataStartIndex: k,
                dataEndIndex: M,
              }),
              q =
                Z.type.defaultProps !== void 0
                  ? Y(Y({}, Z.type.defaultProps), Z.props)
                  : Z.props,
              se = q.dataKey,
              he = q.maxBarSize,
              ge = q["".concat(K, "Id")],
              Se = q["".concat(ee, "Id")],
              Ce = {},
              Oe = f.reduce(function (Nt, dr) {
                var mi = E["".concat(dr.axisType, "Map")],
                  ka = q["".concat(dr.axisType, "Id")];
                (mi && mi[ka]) || dr.axisType === "zAxis" || fi();
                var Ca = mi[ka];
                return Y(
                  Y({}, Nt),
                  {},
                  we(
                    we({}, dr.axisType, Ca),
                    "".concat(dr.axisType, "Ticks"),
                    Qr(Ca),
                  ),
                );
              }, Ce),
              ae = Oe[ee],
              me = Oe["".concat(ee, "Ticks")],
              Pe = j && j[ge] && j[ge].hasStack && Z3(Z, j[ge].stackGroups),
              ne = Cn(Z.type).indexOf("Bar") >= 0,
              Fe = xs(ae, me),
              Te = [],
              Je =
                J && R3({ barSize: $, stackGroups: j, totalSize: j6(Oe, ee) });
            if (ne) {
              var et,
                ht,
                fr = ke(he) ? H : he,
                Ar =
                  (et =
                    (ht = xs(ae, me, !0)) !== null && ht !== void 0
                      ? ht
                      : fr) !== null && et !== void 0
                    ? et
                    : 0;
              ((Te = D3({
                barGap: B,
                barCategoryGap: L,
                bandSize: Ar !== Fe ? Ar : Fe,
                sizeList: Je[Se],
                maxBarSize: fr,
              })),
                Ar !== Fe &&
                  (Te = Te.map(function (Nt) {
                    return Y(
                      Y({}, Nt),
                      {},
                      {
                        position: Y(
                          Y({}, Nt.position),
                          {},
                          { offset: Nt.position.offset - Ar / 2 },
                        ),
                      },
                    );
                  })));
            }
            var Er = Z && Z.type && Z.type.getComposedData;
            Er &&
              W.push({
                props: Y(
                  Y(
                    {},
                    Er(
                      Y(
                        Y({}, Oe),
                        {},
                        {
                          displayedData: I,
                          props: A,
                          dataKey: se,
                          item: Z,
                          bandSize: Fe,
                          barPosition: Te,
                          offset: S,
                          stackedData: Pe,
                          layout: V,
                          dataStartIndex: k,
                          dataEndIndex: M,
                        },
                      ),
                    ),
                  ),
                  {},
                  we(
                    we(
                      we({ key: Z.key || "item-".concat(X) }, K, Oe[K]),
                      ee,
                      Oe[ee],
                    ),
                    "animationId",
                    O,
                  ),
                ),
                childIndex: VM(Z, A.children),
                item: Z,
              });
          }),
          W
        );
      },
      x = function (A, E) {
        var T = A.props,
          j = A.dataStartIndex,
          S = A.dataEndIndex,
          O = A.updateId;
        if (!Yx({ props: T })) return null;
        var k = T.children,
          M = T.layout,
          $ = T.stackOffset,
          V = T.data,
          B = T.reverseStackOrder,
          L = wA(M),
          H = L.numericAxisName,
          G = L.cateAxisName,
          K = Or(k, n),
          ee = X3(V, K, "".concat(H, "Id"), "".concat(G, "Id"), $, B),
          J = f.reduce(function (q, se) {
            var he = "".concat(se.axisType, "Map");
            return Y(
              Y({}, q),
              {},
              we(
                {},
                he,
                P6(
                  T,
                  Y(
                    Y({}, se),
                    {},
                    {
                      graphicalItems: K,
                      stackGroups: se.axisType === H && ee,
                      dataStartIndex: j,
                      dataEndIndex: S,
                    },
                  ),
                ),
              ),
            );
          }, {}),
          W = T6(
            Y(Y({}, J), {}, { props: T, graphicalItems: K }),
            E == null ? void 0 : E.legendBBox,
          );
        Object.keys(J).forEach(function (q) {
          J[q] = v(T, J[q], W, q.replace("Map", ""), r);
        });
        var Z = J["".concat(G, "Map")],
          X = A6(Z),
          I = m(
            T,
            Y(
              Y({}, J),
              {},
              {
                dataStartIndex: j,
                dataEndIndex: S,
                updateId: O,
                graphicalItems: K,
                stackGroups: ee,
                offset: W,
              },
            ),
          );
        return Y(
          Y(
            {
              formattedGraphicalItems: I,
              graphicalItems: K,
              offset: W,
              stackGroups: ee,
            },
            X,
          ),
          J,
        );
      },
      _ = (function (b) {
        function A(E) {
          var T, j, S;
          return (
            l6(this, A),
            (S = f6(this, A, [E])),
            we(S, "eventEmitterSymbol", Symbol("rechartsEventEmitter")),
            we(S, "accessibilityManager", new K5()),
            we(S, "handleLegendBBoxUpdate", function (O) {
              if (O) {
                var k = S.state,
                  M = k.dataStartIndex,
                  $ = k.dataEndIndex,
                  V = k.updateId;
                S.setState(
                  Y(
                    { legendBBox: O },
                    x(
                      {
                        props: S.props,
                        dataStartIndex: M,
                        dataEndIndex: $,
                        updateId: V,
                      },
                      Y(Y({}, S.state), {}, { legendBBox: O }),
                    ),
                  ),
                );
              }
            }),
            we(S, "handleReceiveSyncEvent", function (O, k, M) {
              if (S.props.syncId === O) {
                if (
                  M === S.eventEmitterSymbol &&
                  typeof S.props.syncMethod != "function"
                )
                  return;
                S.applySyncEvent(k);
              }
            }),
            we(S, "handleBrushChange", function (O) {
              var k = O.startIndex,
                M = O.endIndex;
              if (k !== S.state.dataStartIndex || M !== S.state.dataEndIndex) {
                var $ = S.state.updateId;
                (S.setState(function () {
                  return Y(
                    { dataStartIndex: k, dataEndIndex: M },
                    x(
                      {
                        props: S.props,
                        dataStartIndex: k,
                        dataEndIndex: M,
                        updateId: $,
                      },
                      S.state,
                    ),
                  );
                }),
                  S.triggerSyncEvent({ dataStartIndex: k, dataEndIndex: M }));
              }
            }),
            we(S, "handleMouseEnter", function (O) {
              var k = S.getMouseInfo(O);
              if (k) {
                var M = Y(Y({}, k), {}, { isTooltipActive: !0 });
                (S.setState(M), S.triggerSyncEvent(M));
                var $ = S.props.onMouseEnter;
                Ae($) && $(M, O);
              }
            }),
            we(S, "triggeredAfterMouseMove", function (O) {
              var k = S.getMouseInfo(O),
                M = k
                  ? Y(Y({}, k), {}, { isTooltipActive: !0 })
                  : { isTooltipActive: !1 };
              (S.setState(M), S.triggerSyncEvent(M));
              var $ = S.props.onMouseMove;
              Ae($) && $(M, O);
            }),
            we(S, "handleItemMouseEnter", function (O) {
              S.setState(function () {
                return {
                  isTooltipActive: !0,
                  activeItem: O,
                  activePayload: O.tooltipPayload,
                  activeCoordinate: O.tooltipPosition || { x: O.cx, y: O.cy },
                };
              });
            }),
            we(S, "handleItemMouseLeave", function () {
              S.setState(function () {
                return { isTooltipActive: !1 };
              });
            }),
            we(S, "handleMouseMove", function (O) {
              (O.persist(), S.throttleTriggeredAfterMouseMove(O));
            }),
            we(S, "handleMouseLeave", function (O) {
              S.throttleTriggeredAfterMouseMove.cancel();
              var k = { isTooltipActive: !1 };
              (S.setState(k), S.triggerSyncEvent(k));
              var M = S.props.onMouseLeave;
              Ae(M) && M(k, O);
            }),
            we(S, "handleOuterEvent", function (O) {
              var k = HM(O),
                M = lr(S.props, "".concat(k));
              if (k && Ae(M)) {
                var $, V;
                (/.*touch.*/i.test(k)
                  ? (V = S.getMouseInfo(O.changedTouches[0]))
                  : (V = S.getMouseInfo(O)),
                  M(($ = V) !== null && $ !== void 0 ? $ : {}, O));
              }
            }),
            we(S, "handleClick", function (O) {
              var k = S.getMouseInfo(O);
              if (k) {
                var M = Y(Y({}, k), {}, { isTooltipActive: !0 });
                (S.setState(M), S.triggerSyncEvent(M));
                var $ = S.props.onClick;
                Ae($) && $(M, O);
              }
            }),
            we(S, "handleMouseDown", function (O) {
              var k = S.props.onMouseDown;
              if (Ae(k)) {
                var M = S.getMouseInfo(O);
                k(M, O);
              }
            }),
            we(S, "handleMouseUp", function (O) {
              var k = S.props.onMouseUp;
              if (Ae(k)) {
                var M = S.getMouseInfo(O);
                k(M, O);
              }
            }),
            we(S, "handleTouchMove", function (O) {
              O.changedTouches != null &&
                O.changedTouches.length > 0 &&
                S.throttleTriggeredAfterMouseMove(O.changedTouches[0]);
            }),
            we(S, "handleTouchStart", function (O) {
              O.changedTouches != null &&
                O.changedTouches.length > 0 &&
                S.handleMouseDown(O.changedTouches[0]);
            }),
            we(S, "handleTouchEnd", function (O) {
              O.changedTouches != null &&
                O.changedTouches.length > 0 &&
                S.handleMouseUp(O.changedTouches[0]);
            }),
            we(S, "handleDoubleClick", function (O) {
              var k = S.props.onDoubleClick;
              if (Ae(k)) {
                var M = S.getMouseInfo(O);
                k(M, O);
              }
            }),
            we(S, "handleContextMenu", function (O) {
              var k = S.props.onContextMenu;
              if (Ae(k)) {
                var M = S.getMouseInfo(O);
                k(M, O);
              }
            }),
            we(S, "triggerSyncEvent", function (O) {
              S.props.syncId !== void 0 &&
                hy.emit(vy, S.props.syncId, O, S.eventEmitterSymbol);
            }),
            we(S, "applySyncEvent", function (O) {
              var k = S.props,
                M = k.layout,
                $ = k.syncMethod,
                V = S.state.updateId,
                B = O.dataStartIndex,
                L = O.dataEndIndex;
              if (O.dataStartIndex !== void 0 || O.dataEndIndex !== void 0)
                S.setState(
                  Y(
                    { dataStartIndex: B, dataEndIndex: L },
                    x(
                      {
                        props: S.props,
                        dataStartIndex: B,
                        dataEndIndex: L,
                        updateId: V,
                      },
                      S.state,
                    ),
                  ),
                );
              else if (O.activeTooltipIndex !== void 0) {
                var H = O.chartX,
                  G = O.chartY,
                  K = O.activeTooltipIndex,
                  ee = S.state,
                  J = ee.offset,
                  W = ee.tooltipTicks;
                if (!J) return;
                if (typeof $ == "function") K = $(W, O);
                else if ($ === "value") {
                  K = -1;
                  for (var Z = 0; Z < W.length; Z++)
                    if (W[Z].value === O.activeLabel) {
                      K = Z;
                      break;
                    }
                }
                var X = Y(Y({}, J), {}, { x: J.left, y: J.top }),
                  I = Math.min(H, X.x + X.width),
                  q = Math.min(G, X.y + X.height),
                  se = W[K] && W[K].value,
                  he = Im(S.state, S.props.data, K),
                  ge = W[K]
                    ? {
                        x: M === "horizontal" ? W[K].coordinate : I,
                        y: M === "horizontal" ? q : W[K].coordinate,
                      }
                    : Tj;
                S.setState(
                  Y(
                    Y({}, O),
                    {},
                    {
                      activeLabel: se,
                      activeCoordinate: ge,
                      activePayload: he,
                      activeTooltipIndex: K,
                    },
                  ),
                );
              } else S.setState(O);
            }),
            we(S, "renderCursor", function (O) {
              var k,
                M = S.state,
                $ = M.isTooltipActive,
                V = M.activeCoordinate,
                B = M.activePayload,
                L = M.offset,
                H = M.activeTooltipIndex,
                G = M.tooltipAxisBandSize,
                K = S.getTooltipEventType(),
                ee = (k = O.props.active) !== null && k !== void 0 ? k : $,
                J = S.props.layout,
                W = O.key || "_recharts-cursor";
              return D.createElement(t6, {
                key: W,
                activeCoordinate: V,
                activePayload: B,
                activeTooltipIndex: H,
                chartName: r,
                element: O,
                isActive: ee,
                layout: J,
                offset: L,
                tooltipAxisBandSize: G,
                tooltipEventType: K,
              });
            }),
            we(S, "renderPolarAxis", function (O, k, M) {
              var $ = lr(O, "type.axisType"),
                V = lr(S.state, "".concat($, "Map")),
                B = O.type.defaultProps,
                L = B !== void 0 ? Y(Y({}, B), O.props) : O.props,
                H = V && V[L["".concat($, "Id")]];
              return oe.cloneElement(
                O,
                Y(
                  Y({}, H),
                  {},
                  {
                    className: Ne($, H.className),
                    key: O.key || "".concat(k, "-").concat(M),
                    ticks: Qr(H, !0),
                  },
                ),
              );
            }),
            we(S, "renderPolarGrid", function (O) {
              var k = O.props,
                M = k.radialLines,
                $ = k.polarAngles,
                V = k.polarRadius,
                B = S.state,
                L = B.radiusAxisMap,
                H = B.angleAxisMap,
                G = Tn(L),
                K = Tn(H),
                ee = K.cx,
                J = K.cy,
                W = K.innerRadius,
                Z = K.outerRadius;
              return oe.cloneElement(O, {
                polarAngles: Array.isArray($)
                  ? $
                  : Qr(K, !0).map(function (X) {
                      return X.coordinate;
                    }),
                polarRadius: Array.isArray(V)
                  ? V
                  : Qr(G, !0).map(function (X) {
                      return X.coordinate;
                    }),
                cx: ee,
                cy: J,
                innerRadius: W,
                outerRadius: Z,
                key: O.key || "polar-grid",
                radialLines: M,
              });
            }),
            we(S, "renderLegend", function () {
              var O = S.state.formattedGraphicalItems,
                k = S.props,
                M = k.children,
                $ = k.width,
                V = k.height,
                B = S.props.margin || {},
                L = $ - (B.left || 0) - (B.right || 0),
                H = wT({
                  children: M,
                  formattedGraphicalItems: O,
                  legendWidth: L,
                  legendContent: p,
                });
              if (!H) return null;
              var G = H.item,
                K = mA(H, r6);
              return oe.cloneElement(
                G,
                Y(
                  Y({}, K),
                  {},
                  {
                    chartWidth: $,
                    chartHeight: V,
                    margin: B,
                    onBBoxUpdate: S.handleLegendBBoxUpdate,
                  },
                ),
              );
            }),
            we(S, "renderTooltip", function () {
              var O,
                k = S.props,
                M = k.children,
                $ = k.accessibilityLayer,
                V = Kt(M, Ir);
              if (!V) return null;
              var B = S.state,
                L = B.isTooltipActive,
                H = B.activeCoordinate,
                G = B.activePayload,
                K = B.activeLabel,
                ee = B.offset,
                J = (O = V.props.active) !== null && O !== void 0 ? O : L;
              return oe.cloneElement(V, {
                viewBox: Y(Y({}, ee), {}, { x: ee.left, y: ee.top }),
                active: J,
                label: K,
                payload: J ? G : [],
                coordinate: H,
                accessibilityLayer: $,
              });
            }),
            we(S, "renderBrush", function (O) {
              var k = S.props,
                M = k.margin,
                $ = k.data,
                V = S.state,
                B = V.offset,
                L = V.dataStartIndex,
                H = V.dataEndIndex,
                G = V.updateId;
              return oe.cloneElement(O, {
                key: O.key || "_recharts-brush",
                onChange: ql(S.handleBrushChange, O.props.onChange),
                data: $,
                x: le(O.props.x) ? O.props.x : B.left,
                y: le(O.props.y)
                  ? O.props.y
                  : B.top + B.height + B.brushBottom - (M.bottom || 0),
                width: le(O.props.width) ? O.props.width : B.width,
                startIndex: L,
                endIndex: H,
                updateId: "brush-".concat(G),
              });
            }),
            we(S, "renderReferenceElement", function (O, k, M) {
              if (!O) return null;
              var $ = S,
                V = $.clipPathId,
                B = S.state,
                L = B.xAxisMap,
                H = B.yAxisMap,
                G = B.offset,
                K = O.type.defaultProps || {},
                ee = O.props,
                J = ee.xAxisId,
                W = J === void 0 ? K.xAxisId : J,
                Z = ee.yAxisId,
                X = Z === void 0 ? K.yAxisId : Z;
              return oe.cloneElement(O, {
                key: O.key || "".concat(k, "-").concat(M),
                xAxis: L[W],
                yAxis: H[X],
                viewBox: {
                  x: G.left,
                  y: G.top,
                  width: G.width,
                  height: G.height,
                },
                clipPathId: V,
              });
            }),
            we(S, "renderActivePoints", function (O) {
              var k = O.item,
                M = O.activePoint,
                $ = O.basePoint,
                V = O.childIndex,
                B = O.isRange,
                L = [],
                H = k.props.key,
                G =
                  k.item.type.defaultProps !== void 0
                    ? Y(Y({}, k.item.type.defaultProps), k.item.props)
                    : k.item.props,
                K = G.activeDot,
                ee = G.dataKey,
                J = Y(
                  Y(
                    {
                      index: V,
                      dataKey: ee,
                      cx: M.x,
                      cy: M.y,
                      r: 4,
                      fill: Eg(k.item),
                      strokeWidth: 2,
                      stroke: "#fff",
                      payload: M.payload,
                      value: M.value,
                    },
                    je(K, !1),
                  ),
                  Gl(K),
                );
              return (
                L.push(
                  A.renderActiveDot(
                    K,
                    J,
                    "".concat(H, "-activePoint-").concat(V),
                  ),
                ),
                $
                  ? L.push(
                      A.renderActiveDot(
                        K,
                        Y(Y({}, J), {}, { cx: $.x, cy: $.y }),
                        "".concat(H, "-basePoint-").concat(V),
                      ),
                    )
                  : B && L.push(null),
                L
              );
            }),
            we(S, "renderGraphicChild", function (O, k, M) {
              var $ = S.filterFormatItem(O, k, M);
              if (!$) return null;
              var V = S.getTooltipEventType(),
                B = S.state,
                L = B.isTooltipActive,
                H = B.tooltipAxis,
                G = B.activeTooltipIndex,
                K = B.activeLabel,
                ee = S.props.children,
                J = Kt(ee, Ir),
                W = $.props,
                Z = W.points,
                X = W.isRange,
                I = W.baseLine,
                q =
                  $.item.type.defaultProps !== void 0
                    ? Y(Y({}, $.item.type.defaultProps), $.item.props)
                    : $.item.props,
                se = q.activeDot,
                he = q.hide,
                ge = q.activeBar,
                Se = q.activeShape,
                Ce = !!(!he && L && J && (se || ge || Se)),
                Oe = {};
              V !== "axis" && J && J.props.trigger === "click"
                ? (Oe = {
                    onClick: ql(S.handleItemMouseEnter, O.props.onClick),
                  })
                : V !== "axis" &&
                  (Oe = {
                    onMouseLeave: ql(
                      S.handleItemMouseLeave,
                      O.props.onMouseLeave,
                    ),
                    onMouseEnter: ql(
                      S.handleItemMouseEnter,
                      O.props.onMouseEnter,
                    ),
                  });
              var ae = oe.cloneElement(O, Y(Y({}, $.props), Oe));
              function me(dr) {
                return typeof H.dataKey == "function"
                  ? H.dataKey(dr.payload)
                  : null;
              }
              if (Ce)
                if (G >= 0) {
                  var Pe, ne;
                  if (H.dataKey && !H.allowDuplicatedCategory) {
                    var Fe =
                      typeof H.dataKey == "function"
                        ? me
                        : "payload.".concat(H.dataKey.toString());
                    ((Pe = Vl(Z, Fe, K)), (ne = X && I && Vl(I, Fe, K)));
                  } else
                    ((Pe = Z == null ? void 0 : Z[G]), (ne = X && I && I[G]));
                  if (Se || ge) {
                    var Te =
                      O.props.activeIndex !== void 0 ? O.props.activeIndex : G;
                    return [
                      oe.cloneElement(
                        O,
                        Y(Y(Y({}, $.props), Oe), {}, { activeIndex: Te }),
                      ),
                      null,
                      null,
                    ];
                  }
                  if (!ke(Pe))
                    return [ae].concat(
                      xa(
                        S.renderActivePoints({
                          item: $,
                          activePoint: Pe,
                          basePoint: ne,
                          childIndex: G,
                          isRange: X,
                        }),
                      ),
                    );
                } else {
                  var Je,
                    et =
                      (Je = S.getItemByXY(S.state.activeCoordinate)) !== null &&
                      Je !== void 0
                        ? Je
                        : { graphicalItem: ae },
                    ht = et.graphicalItem,
                    fr = ht.item,
                    Ar = fr === void 0 ? O : fr,
                    Er = ht.childIndex,
                    Nt = Y(Y(Y({}, $.props), Oe), {}, { activeIndex: Er });
                  return [oe.cloneElement(Ar, Nt), null, null];
                }
              return X ? [ae, null, null] : [ae, null];
            }),
            we(S, "renderCustomized", function (O, k, M) {
              return oe.cloneElement(
                O,
                Y(
                  Y({ key: "recharts-customized-".concat(M) }, S.props),
                  S.state,
                ),
              );
            }),
            we(S, "renderMap", {
              CartesianGrid: { handler: Hl, once: !0 },
              ReferenceArea: { handler: S.renderReferenceElement },
              ReferenceLine: { handler: Hl },
              ReferenceDot: { handler: S.renderReferenceElement },
              XAxis: { handler: Hl },
              YAxis: { handler: Hl },
              Brush: { handler: S.renderBrush, once: !0 },
              Bar: { handler: S.renderGraphicChild },
              Line: { handler: S.renderGraphicChild },
              Area: { handler: S.renderGraphicChild },
              Radar: { handler: S.renderGraphicChild },
              RadialBar: { handler: S.renderGraphicChild },
              Scatter: { handler: S.renderGraphicChild },
              Pie: { handler: S.renderGraphicChild },
              Funnel: { handler: S.renderGraphicChild },
              Tooltip: { handler: S.renderCursor, once: !0 },
              PolarGrid: { handler: S.renderPolarGrid, once: !0 },
              PolarAngleAxis: { handler: S.renderPolarAxis },
              PolarRadiusAxis: { handler: S.renderPolarAxis },
              Customized: { handler: S.renderCustomized },
            }),
            (S.clipPathId = "".concat(
              (T = E.id) !== null && T !== void 0 ? T : mu("recharts"),
              "-clip",
            )),
            (S.throttleTriggeredAfterMouseMove = g$(
              S.triggeredAfterMouseMove,
              (j = E.throttleDelay) !== null && j !== void 0 ? j : 1e3 / 60,
            )),
            (S.state = {}),
            S
          );
        }
        return (
          h6(A, b),
          c6(A, [
            {
              key: "componentDidMount",
              value: function () {
                var T, j;
                (this.addListener(),
                  this.accessibilityManager.setDetails({
                    container: this.container,
                    offset: {
                      left:
                        (T = this.props.margin.left) !== null && T !== void 0
                          ? T
                          : 0,
                      top:
                        (j = this.props.margin.top) !== null && j !== void 0
                          ? j
                          : 0,
                    },
                    coordinateList: this.state.tooltipTicks,
                    mouseHandlerCallback: this.triggeredAfterMouseMove,
                    layout: this.props.layout,
                  }),
                  this.displayDefaultTooltip());
              },
            },
            {
              key: "displayDefaultTooltip",
              value: function () {
                var T = this.props,
                  j = T.children,
                  S = T.data,
                  O = T.height,
                  k = T.layout,
                  M = Kt(j, Ir);
                if (M) {
                  var $ = M.props.defaultIndex;
                  if (
                    !(
                      typeof $ != "number" ||
                      $ < 0 ||
                      $ > this.state.tooltipTicks.length - 1
                    )
                  ) {
                    var V =
                        this.state.tooltipTicks[$] &&
                        this.state.tooltipTicks[$].value,
                      B = Im(this.state, S, $, V),
                      L = this.state.tooltipTicks[$].coordinate,
                      H = (this.state.offset.top + O) / 2,
                      G = k === "horizontal",
                      K = G ? { x: L, y: H } : { y: L, x: H },
                      ee = this.state.formattedGraphicalItems.find(
                        function (W) {
                          var Z = W.item;
                          return Z.type.name === "Scatter";
                        },
                      );
                    ee &&
                      ((K = Y(Y({}, K), ee.props.points[$].tooltipPosition)),
                      (B = ee.props.points[$].tooltipPayload));
                    var J = {
                      activeTooltipIndex: $,
                      isTooltipActive: !0,
                      activeLabel: V,
                      activePayload: B,
                      activeCoordinate: K,
                    };
                    (this.setState(J),
                      this.renderCursor(M),
                      this.accessibilityManager.setIndex($));
                  }
                }
              },
            },
            {
              key: "getSnapshotBeforeUpdate",
              value: function (T, j) {
                if (!this.props.accessibilityLayer) return null;
                if (
                  (this.state.tooltipTicks !== j.tooltipTicks &&
                    this.accessibilityManager.setDetails({
                      coordinateList: this.state.tooltipTicks,
                    }),
                  this.props.layout !== T.layout &&
                    this.accessibilityManager.setDetails({
                      layout: this.props.layout,
                    }),
                  this.props.margin !== T.margin)
                ) {
                  var S, O;
                  this.accessibilityManager.setDetails({
                    offset: {
                      left:
                        (S = this.props.margin.left) !== null && S !== void 0
                          ? S
                          : 0,
                      top:
                        (O = this.props.margin.top) !== null && O !== void 0
                          ? O
                          : 0,
                    },
                  });
                }
                return null;
              },
            },
            {
              key: "componentDidUpdate",
              value: function (T) {
                xy([Kt(T.children, Ir)], [Kt(this.props.children, Ir)]) ||
                  this.displayDefaultTooltip();
              },
            },
            {
              key: "componentWillUnmount",
              value: function () {
                (this.removeListener(),
                  this.throttleTriggeredAfterMouseMove.cancel());
              },
            },
            {
              key: "getTooltipEventType",
              value: function () {
                var T = Kt(this.props.children, Ir);
                if (T && typeof T.props.shared == "boolean") {
                  var j = T.props.shared ? "axis" : "item";
                  return c.indexOf(j) >= 0 ? j : u;
                }
                return u;
              },
            },
            {
              key: "getMouseInfo",
              value: function (T) {
                if (!this.container) return null;
                var j = this.container,
                  S = j.getBoundingClientRect(),
                  O = P$(S),
                  k = {
                    chartX: Math.round(T.pageX - O.left),
                    chartY: Math.round(T.pageY - O.top),
                  },
                  M = S.width / j.offsetWidth || 1,
                  $ = this.inRange(k.chartX, k.chartY, M);
                if (!$) return null;
                var V = this.state,
                  B = V.xAxisMap,
                  L = V.yAxisMap,
                  H = this.getTooltipEventType(),
                  G = bA(this.state, this.props.data, this.props.layout, $);
                if (H !== "axis" && B && L) {
                  var K = Tn(B).scale,
                    ee = Tn(L).scale,
                    J = K && K.invert ? K.invert(k.chartX) : null,
                    W = ee && ee.invert ? ee.invert(k.chartY) : null;
                  return Y(Y({}, k), {}, { xValue: J, yValue: W }, G);
                }
                return G ? Y(Y({}, k), G) : null;
              },
            },
            {
              key: "inRange",
              value: function (T, j) {
                var S =
                    arguments.length > 2 && arguments[2] !== void 0
                      ? arguments[2]
                      : 1,
                  O = this.props.layout,
                  k = T / S,
                  M = j / S;
                if (O === "horizontal" || O === "vertical") {
                  var $ = this.state.offset,
                    V =
                      k >= $.left &&
                      k <= $.left + $.width &&
                      M >= $.top &&
                      M <= $.top + $.height;
                  return V ? { x: k, y: M } : null;
                }
                var B = this.state,
                  L = B.angleAxisMap,
                  H = B.radiusAxisMap;
                if (L && H) {
                  var G = Tn(L);
                  return DO({ x: k, y: M }, G);
                }
                return null;
              },
            },
            {
              key: "parseEventsOfWrapper",
              value: function () {
                var T = this.props.children,
                  j = this.getTooltipEventType(),
                  S = Kt(T, Ir),
                  O = {};
                S &&
                  j === "axis" &&
                  (S.props.trigger === "click"
                    ? (O = { onClick: this.handleClick })
                    : (O = {
                        onMouseEnter: this.handleMouseEnter,
                        onDoubleClick: this.handleDoubleClick,
                        onMouseMove: this.handleMouseMove,
                        onMouseLeave: this.handleMouseLeave,
                        onTouchMove: this.handleTouchMove,
                        onTouchStart: this.handleTouchStart,
                        onTouchEnd: this.handleTouchEnd,
                        onContextMenu: this.handleContextMenu,
                      }));
                var k = Gl(this.props, this.handleOuterEvent);
                return Y(Y({}, k), O);
              },
            },
            {
              key: "addListener",
              value: function () {
                hy.on(vy, this.handleReceiveSyncEvent);
              },
            },
            {
              key: "removeListener",
              value: function () {
                hy.removeListener(vy, this.handleReceiveSyncEvent);
              },
            },
            {
              key: "filterFormatItem",
              value: function (T, j, S) {
                for (
                  var O = this.state.formattedGraphicalItems,
                    k = 0,
                    M = O.length;
                  k < M;
                  k++
                ) {
                  var $ = O[k];
                  if (
                    $.item === T ||
                    $.props.key === T.key ||
                    (j === Cn($.item.type) && S === $.childIndex)
                  )
                    return $;
                }
                return null;
              },
            },
            {
              key: "renderClipPath",
              value: function () {
                var T = this.clipPathId,
                  j = this.state.offset,
                  S = j.left,
                  O = j.top,
                  k = j.height,
                  M = j.width;
                return D.createElement(
                  "defs",
                  null,
                  D.createElement(
                    "clipPath",
                    { id: T },
                    D.createElement("rect", {
                      x: S,
                      y: O,
                      height: k,
                      width: M,
                    }),
                  ),
                );
              },
            },
            {
              key: "getXScales",
              value: function () {
                var T = this.state.xAxisMap;
                return T
                  ? Object.entries(T).reduce(function (j, S) {
                      var O = yA(S, 2),
                        k = O[0],
                        M = O[1];
                      return Y(Y({}, j), {}, we({}, k, M.scale));
                    }, {})
                  : null;
              },
            },
            {
              key: "getYScales",
              value: function () {
                var T = this.state.yAxisMap;
                return T
                  ? Object.entries(T).reduce(function (j, S) {
                      var O = yA(S, 2),
                        k = O[0],
                        M = O[1];
                      return Y(Y({}, j), {}, we({}, k, M.scale));
                    }, {})
                  : null;
              },
            },
            {
              key: "getXScaleByAxisId",
              value: function (T) {
                var j;
                return (j = this.state.xAxisMap) === null ||
                  j === void 0 ||
                  (j = j[T]) === null ||
                  j === void 0
                  ? void 0
                  : j.scale;
              },
            },
            {
              key: "getYScaleByAxisId",
              value: function (T) {
                var j;
                return (j = this.state.yAxisMap) === null ||
                  j === void 0 ||
                  (j = j[T]) === null ||
                  j === void 0
                  ? void 0
                  : j.scale;
              },
            },
            {
              key: "getItemByXY",
              value: function (T) {
                var j = this.state,
                  S = j.formattedGraphicalItems,
                  O = j.activeItem;
                if (S && S.length)
                  for (var k = 0, M = S.length; k < M; k++) {
                    var $ = S[k],
                      V = $.props,
                      B = $.item,
                      L =
                        B.type.defaultProps !== void 0
                          ? Y(Y({}, B.type.defaultProps), B.props)
                          : B.props,
                      H = Cn(B.type);
                    if (H === "Bar") {
                      var G = (V.data || []).find(function (W) {
                        return VF(T, W);
                      });
                      if (G) return { graphicalItem: $, payload: G };
                    } else if (H === "RadialBar") {
                      var K = (V.data || []).find(function (W) {
                        return DO(T, W);
                      });
                      if (K) return { graphicalItem: $, payload: K };
                    } else if (dc($, O) || pc($, O) || su($, O)) {
                      var ee = Rz({
                          graphicalItem: $,
                          activeTooltipItem: O,
                          itemData: L.data,
                        }),
                        J = L.activeIndex === void 0 ? ee : L.activeIndex;
                      return {
                        graphicalItem: Y(Y({}, $), {}, { childIndex: J }),
                        payload: su($, O) ? L.data[ee] : $.props.data[ee],
                      };
                    }
                  }
                return null;
              },
            },
            {
              key: "render",
              value: function () {
                var T = this;
                if (!Yx(this)) return null;
                var j = this.props,
                  S = j.children,
                  O = j.className,
                  k = j.width,
                  M = j.height,
                  $ = j.style,
                  V = j.compact,
                  B = j.title,
                  L = j.desc,
                  H = mA(j, n6),
                  G = je(H, !1);
                if (V)
                  return D.createElement(
                    ZP,
                    {
                      state: this.state,
                      width: this.props.width,
                      height: this.props.height,
                      clipPathId: this.clipPathId,
                    },
                    D.createElement(
                      _y,
                      Gi({}, G, { width: k, height: M, title: B, desc: L }),
                      this.renderClipPath(),
                      Zx(S, this.renderMap),
                    ),
                  );
                if (this.props.accessibilityLayer) {
                  var K, ee;
                  ((G.tabIndex =
                    (K = this.props.tabIndex) !== null && K !== void 0 ? K : 0),
                    (G.role =
                      (ee = this.props.role) !== null && ee !== void 0
                        ? ee
                        : "application"),
                    (G.onKeyDown = function (W) {
                      T.accessibilityManager.keyboardEvent(W);
                    }),
                    (G.onFocus = function () {
                      T.accessibilityManager.focus();
                    }));
                }
                var J = this.parseEventsOfWrapper();
                return D.createElement(
                  ZP,
                  {
                    state: this.state,
                    width: this.props.width,
                    height: this.props.height,
                    clipPathId: this.clipPathId,
                  },
                  D.createElement(
                    "div",
                    Gi(
                      {
                        className: Ne("recharts-wrapper", O),
                        style: Y(
                          {
                            position: "relative",
                            cursor: "default",
                            width: k,
                            height: M,
                          },
                          $,
                        ),
                      },
                      J,
                      {
                        ref: function (Z) {
                          T.container = Z;
                        },
                      },
                    ),
                    D.createElement(
                      _y,
                      Gi({}, G, {
                        width: k,
                        height: M,
                        title: B,
                        desc: L,
                        style: x6,
                      }),
                      this.renderClipPath(),
                      Zx(S, this.renderMap),
                    ),
                    this.renderLegend(),
                    this.renderTooltip(),
                  ),
                );
              },
            },
          ])
        );
      })(oe.Component);
    (we(_, "displayName", r),
      we(
        _,
        "defaultProps",
        Y(
          {
            layout: "horizontal",
            stackOffset: "none",
            barCategoryGap: "10%",
            barGap: 4,
            margin: { top: 5, right: 5, bottom: 5, left: 5 },
            reverseStackOrder: !1,
            syncMethod: "index",
          },
          h,
        ),
      ),
      we(_, "getDerivedStateFromProps", function (b, A) {
        var E = b.dataKey,
          T = b.data,
          j = b.children,
          S = b.width,
          O = b.height,
          k = b.layout,
          M = b.stackOffset,
          $ = b.margin,
          V = A.dataStartIndex,
          B = A.dataEndIndex;
        if (A.updateId === void 0) {
          var L = xA(b);
          return Y(
            Y(
              Y({}, L),
              {},
              { updateId: 0 },
              x(Y(Y({ props: b }, L), {}, { updateId: 0 }), A),
            ),
            {},
            {
              prevDataKey: E,
              prevData: T,
              prevWidth: S,
              prevHeight: O,
              prevLayout: k,
              prevStackOffset: M,
              prevMargin: $,
              prevChildren: j,
            },
          );
        }
        if (
          E !== A.prevDataKey ||
          T !== A.prevData ||
          S !== A.prevWidth ||
          O !== A.prevHeight ||
          k !== A.prevLayout ||
          M !== A.prevStackOffset ||
          !Ki($, A.prevMargin)
        ) {
          var H = xA(b),
            G = {
              chartX: A.chartX,
              chartY: A.chartY,
              isTooltipActive: A.isTooltipActive,
            },
            K = Y(Y({}, bA(A, T, k)), {}, { updateId: A.updateId + 1 }),
            ee = Y(Y(Y({}, H), G), K);
          return Y(
            Y(Y({}, ee), x(Y({ props: b }, ee), A)),
            {},
            {
              prevDataKey: E,
              prevData: T,
              prevWidth: S,
              prevHeight: O,
              prevLayout: k,
              prevStackOffset: M,
              prevMargin: $,
              prevChildren: j,
            },
          );
        }
        if (!xy(j, A.prevChildren)) {
          var J,
            W,
            Z,
            X,
            I = Kt(j, ca),
            q =
              I &&
              (J =
                (W = I.props) === null || W === void 0
                  ? void 0
                  : W.startIndex) !== null &&
              J !== void 0
                ? J
                : V,
            se =
              I &&
              (Z =
                (X = I.props) === null || X === void 0
                  ? void 0
                  : X.endIndex) !== null &&
              Z !== void 0
                ? Z
                : B,
            he = q !== V || se !== B,
            ge = !ke(T),
            Se = ge && !he ? A.updateId : A.updateId + 1;
          return Y(
            Y(
              { updateId: Se },
              x(
                Y(
                  Y({ props: b }, A),
                  {},
                  { updateId: Se, dataStartIndex: q, dataEndIndex: se },
                ),
                A,
              ),
            ),
            {},
            { prevChildren: j, dataStartIndex: q, dataEndIndex: se },
          );
        }
        return null;
      }),
      we(_, "renderActiveDot", function (b, A, E) {
        var T;
        return (
          oe.isValidElement(b)
            ? (T = oe.cloneElement(b, A))
            : Ae(b)
              ? (T = b(A))
              : (T = D.createElement(jg, A)),
          D.createElement(Ze, { className: "recharts-active-dot", key: E }, T)
        );
      }));
    var w = oe.forwardRef(function (A, E) {
      return D.createElement(_, Gi({}, A, { ref: E }));
    });
    return ((w.displayName = _.displayName), w);
  },
  C6 = k6({
    chartName: "AreaChart",
    GraphicalChild: Bn,
    axisComponents: [
      { axisType: "xAxis", AxisComp: bc },
      { axisType: "yAxis", AxisComp: xc },
    ],
    formatAxisMap: M8,
  });
function M6({ active: e, payload: t }) {
  if (!e || !(t != null && t.length)) return null;
  const { time: r, power: n } = t[0].payload;
  return Q.jsxs("div", {
    className: "custom-tooltip",
    children: [
      Q.jsx("p", { className: "custom-tooltip__time", children: r }),
      Q.jsxs("p", {
        className: "custom-tooltip__value",
        children: [n.toFixed(2), " W"],
      }),
    ],
  });
}
function I6({ history: e }) {
  const t = "powerGradient",
    r = oe.useRef(null),
    [n, a] = oe.useState({ w: 500, h: 340 });
  return (
    oe.useEffect(() => {
      function u() {
        if (r.current) {
          const c = r.current.getBoundingClientRect();
          c.width > 0 &&
            c.height > 0 &&
            a({ w: Math.floor(c.width), h: Math.floor(c.height) });
        }
      }
      (u(), window.addEventListener("resize", u));
      const l = setTimeout(u, 200);
      return () => {
        (window.removeEventListener("resize", u), clearTimeout(l));
      };
    }, []),
    Q.jsxs("div", {
      className: "card chart-card",
      id: "chart-card",
      tabIndex: 0,
      children: [
        Q.jsxs("div", {
          className: "chart-card__header",
          children: [
            Q.jsx("h2", {
              className: "chart-card__title",
              children: "Real-Time Power Output",
            }),
            Q.jsxs("span", {
              className: "live-badge",
              "aria-label": "Data is streaming live",
              children: [
                Q.jsx("span", { className: "live-badge__dot" }),
                "Live",
              ],
            }),
          ],
        }),
        Q.jsx("div", {
          ref: r,
          className: "chart-wrap",
          style: { width: "100%", height: 340 },
          children: Q.jsxs(C6, {
            width: n.w,
            height: n.h,
            data: e,
            margin: { top: 8, right: 12, left: -8, bottom: 0 },
            children: [
              Q.jsx("defs", {
                children: Q.jsxs("linearGradient", {
                  id: t,
                  x1: "0",
                  y1: "0",
                  x2: "0",
                  y2: "1",
                  children: [
                    Q.jsx("stop", {
                      offset: "0%",
                      stopColor: "#E8A23D",
                      stopOpacity: 0.35,
                    }),
                    Q.jsx("stop", {
                      offset: "95%",
                      stopColor: "#E8A23D",
                      stopOpacity: 0.03,
                    }),
                  ],
                }),
              }),
              Q.jsx(dj, { strokeDasharray: "3 6", stroke: "#EFEAE0" }),
              Q.jsx(bc, {
                dataKey: "time",
                tick: {
                  fontSize: 10,
                  fontFamily: "IBM Plex Mono",
                  fill: "#9CA3AF",
                },
                tickLine: !1,
                axisLine: { stroke: "#EFEAE0" },
                interval: "preserveStartEnd",
                minTickGap: 40,
              }),
              Q.jsx(xc, {
                tick: {
                  fontSize: 10,
                  fontFamily: "IBM Plex Mono",
                  fill: "#9CA3AF",
                },
                tickLine: !1,
                axisLine: !1,
                domain: [0, "auto"],
                unit: " W",
                width: 52,
              }),
              Q.jsx(Ir, { content: Q.jsx(M6, {}) }),
              Q.jsx(Bn, {
                type: "monotone",
                dataKey: "power",
                stroke: "#C97A1D",
                strokeWidth: 2.5,
                fill: `url(#${t})`,
                isAnimationActive: !0,
                animationDuration: 600,
                dot: !1,
                activeDot: {
                  r: 5,
                  stroke: "#C97A1D",
                  strokeWidth: 2,
                  fill: "#FFFFFF",
                },
              }),
            ],
          }),
        }),
      ],
    })
  );
}
function N6() {
  return Q.jsx("footer", {
    className: "footer",
    id: "footer",
    children: Q.jsx("div", {
      className: "footer__inner",
      children: Q.jsxs("div", {
        className: "footer__about",
        children: [
          Q.jsx("h2", {
            className: "footer__heading",
            children: "About This Project",
          }),
          Q.jsx("p", {
            className: "footer__text",
            children:
              "This dual-axis solar tracker uses a Deep Q-Network (DQN) reinforcement-learning agent to learn optimal azimuth and elevation adjustments across seasons. Unlike fixed-tilt or simple single-axis systems, the DQN continuously adapts its tracking strategy based on real-time irradiance feedback, maximising energy harvest while minimising motor repositioning overhead. The system behaves like a sunflower — physically rotating to follow the sun throughout the day and adjusting its seasonal tilt angle for year-round efficiency.",
          }),
        ],
      }),
    }),
  });
}
function $6() {
  const {
    powerNow: e,
    voltage: t,
    current: r,
    energyToday: n,
    energyYesterday: a,
    azimuth: u,
    elevation: l,
    trackingMode: c,
    history: f,
  } = BC();
  return Q.jsxs(Q.Fragment, {
    children: [
      Q.jsx(qC, { azimuth: u, elevation: l }),
      Q.jsx("main", {
        className: "dashboard",
        id: "dashboard",
        children: Q.jsxs("div", {
          className: "main-grid",
          children: [
            Q.jsxs("div", {
              className: "left-column",
              children: [
                Q.jsx(zC, {}),
                Q.jsxs("div", {
                  className: "stats-row",
                  children: [
                    Q.jsx(UC, {
                      power: e,
                      voltage: t,
                      current: r,
                      energyToday: n,
                      energyYesterday: a,
                    }),
                    Q.jsx(WC, { mode: c, azimuth: u, elevation: l }),
                  ],
                }),
              ],
            }),
            Q.jsx(I6, { history: f }),
          ],
        }),
      }),
      Q.jsx(N6, {}),
    ],
  });
}
$C.createRoot(document.getElementById("root")).render(
  Q.jsx(D.StrictMode, { children: Q.jsx($6, {}) }),
);
