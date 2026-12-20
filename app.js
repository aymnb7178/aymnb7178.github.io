(()=>{ const shared=window.siteContent.shared; const asset=value=>value.replace(/^images\/(github\/)?/,""); shared.portrait=asset(shared.portrait); for(const k of Object.keys(shared.covers))shared.covers[k]=asset(shared.covers[k]); for(const item of shared.repositories)if(item.chart)item.chart=asset(item.chart); })();
(() => {
  "use strict";
  var s1 = Object.defineProperty;
  var o1 = (t, e, r) =>
    e in t
      ? s1(t, e, { enumerable: !0, configurable: !0, writable: !0, value: r })
      : (t[e] = r);
  var $ = (t, e, r) => o1(t, typeof e != "symbol" ? e + "" : e, r);
  function a1(t, e) {
    for (var r = 0; r < e.length; r++) {
      const n = e[r];
      if (typeof n != "string" && !Array.isArray(n)) {
        for (const i in n)
          if (i !== "default" && !(i in t)) {
            const s = Object.getOwnPropertyDescriptor(n, i);
            s &&
              Object.defineProperty(
                t,
                i,
                s.get ? s : { enumerable: !0, get: () => n[i] },
              );
          }
      }
    }
    return Object.freeze(
      Object.defineProperty(t, Symbol.toStringTag, { value: "Module" }),
    );
  }
  (function () {
    const e = document.createElement("link").relList;
    if (e && e.supports && e.supports("modulepreload")) return;
    for (const i of document.querySelectorAll('link[rel="modulepreload"]'))
      n(i);
    new MutationObserver((i) => {
      for (const s of i)
        if (s.type === "childList")
          for (const o of s.addedNodes)
            o.tagName === "LINK" && o.rel === "modulepreload" && n(o);
    }).observe(document, { childList: !0, subtree: !0 });
    function r(i) {
      const s = {};
      return (
        i.integrity && (s.integrity = i.integrity),
        i.referrerPolicy && (s.referrerPolicy = i.referrerPolicy),
        i.crossOrigin === "use-credentials"
          ? (s.credentials = "include")
          : i.crossOrigin === "anonymous"
            ? (s.credentials = "omit")
            : (s.credentials = "same-origin"),
        s
      );
    }
    function n(i) {
      if (i.ep) return;
      i.ep = !0;
      const s = r(i);
      fetch(i.href, s);
    }
  })();
  function l1(t) {
    return t &&
      t.__esModule &&
      Object.prototype.hasOwnProperty.call(t, "default")
      ? t.default
      : t;
  }
  var Sv = { exports: {} },
    eh = {},
    kv = { exports: {} },
    ae = {};
  /**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   */ var Hl = Symbol.for("react.element"),
    u1 = Symbol.for("react.portal"),
    c1 = Symbol.for("react.fragment"),
    h1 = Symbol.for("react.strict_mode"),
    d1 = Symbol.for("react.profiler"),
    f1 = Symbol.for("react.provider"),
    p1 = Symbol.for("react.context"),
    m1 = Symbol.for("react.forward_ref"),
    g1 = Symbol.for("react.suspense"),
    v1 = Symbol.for("react.memo"),
    y1 = Symbol.for("react.lazy"),
    Pm = Symbol.iterator;
  function _1(t) {
    return t === null || typeof t != "object"
      ? null
      : ((t = (Pm && t[Pm]) || t["@@iterator"]),
        typeof t == "function" ? t : null);
  }
  var bv = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    Ev = Object.assign,
    Tv = {};
  function ta(t, e, r) {
    (this.props = t),
      (this.context = e),
      (this.refs = Tv),
      (this.updater = r || bv);
  }
  ta.prototype.isReactComponent = {};
  ta.prototype.setState = function (t, e) {
    if (typeof t != "object" && typeof t != "function" && t != null)
      throw Error(
        "setState(...): takes an object of state variables to update or a function which returns an object of state variables.",
      );
    this.updater.enqueueSetState(this, t, e, "setState");
  };
  ta.prototype.forceUpdate = function (t) {
    this.updater.enqueueForceUpdate(this, t, "forceUpdate");
  };
  function Cv() {}
  Cv.prototype = ta.prototype;
  function ip(t, e, r) {
    (this.props = t),
      (this.context = e),
      (this.refs = Tv),
      (this.updater = r || bv);
  }
  var sp = (ip.prototype = new Cv());
  sp.constructor = ip;
  Ev(sp, ta.prototype);
  sp.isPureReactComponent = !0;
  var Om = Array.isArray,
    Rv = Object.prototype.hasOwnProperty,
    op = { current: null },
    Pv = { key: !0, ref: !0, __self: !0, __source: !0 };
  function Ov(t, e, r) {
    var n,
      i = {},
      s = null,
      o = null;
    if (e != null)
      for (n in (e.ref !== void 0 && (o = e.ref),
      e.key !== void 0 && (s = "" + e.key),
      e))
        Rv.call(e, n) && !Pv.hasOwnProperty(n) && (i[n] = e[n]);
    var a = arguments.length - 2;
    if (a === 1) i.children = r;
    else if (1 < a) {
      for (var l = Array(a), u = 0; u < a; u++) l[u] = arguments[u + 2];
      i.children = l;
    }
    if (t && t.defaultProps)
      for (n in ((a = t.defaultProps), a)) i[n] === void 0 && (i[n] = a[n]);
    return {
      $$typeof: Hl,
      type: t,
      key: s,
      ref: o,
      props: i,
      _owner: op.current,
    };
  }
  function w1(t, e) {
    return {
      $$typeof: Hl,
      type: t.type,
      key: e,
      ref: t.ref,
      props: t.props,
      _owner: t._owner,
    };
  }
  function ap(t) {
    return typeof t == "object" && t !== null && t.$$typeof === Hl;
  }
  function x1(t) {
    var e = { "=": "=0", ":": "=2" };
    return (
      "$" +
      t.replace(/[=:]/g, function (r) {
        return e[r];
      })
    );
  }
  var Am = /\/+/g;
  function Ah(t, e) {
    return typeof t == "object" && t !== null && t.key != null
      ? x1("" + t.key)
      : e.toString(36);
  }
  function $u(t, e, r, n, i) {
    var s = typeof t;
    (s === "undefined" || s === "boolean") && (t = null);
    var o = !1;
    if (t === null) o = !0;
    else
      switch (s) {
        case "string":
        case "number":
          o = !0;
          break;
        case "object":
          switch (t.$$typeof) {
            case Hl:
            case u1:
              o = !0;
          }
      }
    if (o)
      return (
        (o = t),
        (i = i(o)),
        (t = n === "" ? "." + Ah(o, 0) : n),
        Om(i)
          ? ((r = ""),
            t != null && (r = t.replace(Am, "$&/") + "/"),
            $u(i, e, r, "", function (u) {
              return u;
            }))
          : i != null &&
            (ap(i) &&
              (i = w1(
                i,
                r +
                  (!i.key || (o && o.key === i.key)
                    ? ""
                    : ("" + i.key).replace(Am, "$&/") + "/") +
                  t,
              )),
            e.push(i)),
        1
      );
    if (((o = 0), (n = n === "" ? "." : n + ":"), Om(t)))
      for (var a = 0; a < t.length; a++) {
        s = t[a];
        var l = n + Ah(s, a);
        o += $u(s, e, r, l, i);
      }
    else if (((l = _1(t)), typeof l == "function"))
      for (t = l.call(t), a = 0; !(s = t.next()).done; )
        (s = s.value), (l = n + Ah(s, a++)), (o += $u(s, e, r, l, i));
    else if (s === "object")
      throw (
        ((e = String(t)),
        Error(
          "Objects are not valid as a React child (found: " +
            (e === "[object Object]"
              ? "object with keys {" + Object.keys(t).join(", ") + "}"
              : e) +
            "). If you meant to render a collection of children, use an array instead.",
        ))
      );
    return o;
  }
  function eu(t, e, r) {
    if (t == null) return t;
    var n = [],
      i = 0;
    return (
      $u(t, n, "", "", function (s) {
        return e.call(r, s, i++);
      }),
      n
    );
  }
  function S1(t) {
    if (t._status === -1) {
      var e = t._result;
      (e = e()),
        e.then(
          function (r) {
            (t._status === 0 || t._status === -1) &&
              ((t._status = 1), (t._result = r));
          },
          function (r) {
            (t._status === 0 || t._status === -1) &&
              ((t._status = 2), (t._result = r));
          },
        ),
        t._status === -1 && ((t._status = 0), (t._result = e));
    }
    if (t._status === 1) return t._result.default;
    throw t._result;
  }
  var Gt = { current: null },
    Uu = { transition: null },
    k1 = {
      ReactCurrentDispatcher: Gt,
      ReactCurrentBatchConfig: Uu,
      ReactCurrentOwner: op,
    };
  function Av() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  ae.Children = {
    map: eu,
    forEach: function (t, e, r) {
      eu(
        t,
        function () {
          e.apply(this, arguments);
        },
        r,
      );
    },
    count: function (t) {
      var e = 0;
      return (
        eu(t, function () {
          e++;
        }),
        e
      );
    },
    toArray: function (t) {
      return (
        eu(t, function (e) {
          return e;
        }) || []
      );
    },
    only: function (t) {
      if (!ap(t))
        throw Error(
          "React.Children.only expected to receive a single React element child.",
        );
      return t;
    },
  };
  ae.Component = ta;
  ae.Fragment = c1;
  ae.Profiler = d1;
  ae.PureComponent = ip;
  ae.StrictMode = h1;
  ae.Suspense = g1;
  ae.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = k1;
  ae.act = Av;
  ae.cloneElement = function (t, e, r) {
    if (t == null)
      throw Error(
        "React.cloneElement(...): The argument must be a React element, but you passed " +
          t +
          ".",
      );
    var n = Ev({}, t.props),
      i = t.key,
      s = t.ref,
      o = t._owner;
    if (e != null) {
      if (
        (e.ref !== void 0 && ((s = e.ref), (o = op.current)),
        e.key !== void 0 && (i = "" + e.key),
        t.type && t.type.defaultProps)
      )
        var a = t.type.defaultProps;
      for (l in e)
        Rv.call(e, l) &&
          !Pv.hasOwnProperty(l) &&
          (n[l] = e[l] === void 0 && a !== void 0 ? a[l] : e[l]);
    }
    var l = arguments.length - 2;
    if (l === 1) n.children = r;
    else if (1 < l) {
      a = Array(l);
      for (var u = 0; u < l; u++) a[u] = arguments[u + 2];
      n.children = a;
    }
    return { $$typeof: Hl, type: t.type, key: i, ref: s, props: n, _owner: o };
  };
  ae.createContext = function (t) {
    return (
      (t = {
        $$typeof: p1,
        _currentValue: t,
        _currentValue2: t,
        _threadCount: 0,
        Provider: null,
        Consumer: null,
        _defaultValue: null,
        _globalName: null,
      }),
      (t.Provider = { $$typeof: f1, _context: t }),
      (t.Consumer = t)
    );
  };
  ae.createElement = Ov;
  ae.createFactory = function (t) {
    var e = Ov.bind(null, t);
    return (e.type = t), e;
  };
  ae.createRef = function () {
    return { current: null };
  };
  ae.forwardRef = function (t) {
    return { $$typeof: m1, render: t };
  };
  ae.isValidElement = ap;
  ae.lazy = function (t) {
    return { $$typeof: y1, _payload: { _status: -1, _result: t }, _init: S1 };
  };
  ae.memo = function (t, e) {
    return { $$typeof: v1, type: t, compare: e === void 0 ? null : e };
  };
  ae.startTransition = function (t) {
    var e = Uu.transition;
    Uu.transition = {};
    try {
      t();
    } finally {
      Uu.transition = e;
    }
  };
  ae.unstable_act = Av;
  ae.useCallback = function (t, e) {
    return Gt.current.useCallback(t, e);
  };
  ae.useContext = function (t) {
    return Gt.current.useContext(t);
  };
  ae.useDebugValue = function () {};
  ae.useDeferredValue = function (t) {
    return Gt.current.useDeferredValue(t);
  };
  ae.useEffect = function (t, e) {
    return Gt.current.useEffect(t, e);
  };
  ae.useId = function () {
    return Gt.current.useId();
  };
  ae.useImperativeHandle = function (t, e, r) {
    return Gt.current.useImperativeHandle(t, e, r);
  };
  ae.useInsertionEffect = function (t, e) {
    return Gt.current.useInsertionEffect(t, e);
  };
  ae.useLayoutEffect = function (t, e) {
    return Gt.current.useLayoutEffect(t, e);
  };
  ae.useMemo = function (t, e) {
    return Gt.current.useMemo(t, e);
  };
  ae.useReducer = function (t, e, r) {
    return Gt.current.useReducer(t, e, r);
  };
  ae.useRef = function (t) {
    return Gt.current.useRef(t);
  };
  ae.useState = function (t) {
    return Gt.current.useState(t);
  };
  ae.useSyncExternalStore = function (t, e, r) {
    return Gt.current.useSyncExternalStore(t, e, r);
  };
  ae.useTransition = function () {
    return Gt.current.useTransition();
  };
  ae.version = "18.3.1";
  kv.exports = ae;
  var T = kv.exports;
  const jv = l1(T),
    b1 = a1({ __proto__: null, default: jv }, [T]);
  /**
   * @license React
   * react-jsx-runtime.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   */ var E1 = T,
    T1 = Symbol.for("react.element"),
    C1 = Symbol.for("react.fragment"),
    R1 = Object.prototype.hasOwnProperty,
    P1 =
      E1.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
    O1 = { key: !0, ref: !0, __self: !0, __source: !0 };
  function Nv(t, e, r) {
    var n,
      i = {},
      s = null,
      o = null;
    r !== void 0 && (s = "" + r),
      e.key !== void 0 && (s = "" + e.key),
      e.ref !== void 0 && (o = e.ref);
    for (n in e) R1.call(e, n) && !O1.hasOwnProperty(n) && (i[n] = e[n]);
    if (t && t.defaultProps)
      for (n in ((e = t.defaultProps), e)) i[n] === void 0 && (i[n] = e[n]);
    return {
      $$typeof: T1,
      type: t,
      key: s,
      ref: o,
      props: i,
      _owner: P1.current,
    };
  }
  eh.Fragment = C1;
  eh.jsx = Nv;
  eh.jsxs = Nv;
  Sv.exports = eh;
  var w = Sv.exports,
    Td = {},
    Iv = { exports: {} },
    Ar = {},
    Lv = { exports: {} },
    Dv = {};
  /**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   */ (function (t) {
    function e(A, I) {
      var b = A.length;
      A.push(I);
      e: for (; 0 < b; ) {
        var Y = (b - 1) >>> 1,
          se = A[Y];
        if (0 < i(se, I)) (A[Y] = I), (A[b] = se), (b = Y);
        else break e;
      }
    }
    function r(A) {
      return A.length === 0 ? null : A[0];
    }
    function n(A) {
      if (A.length === 0) return null;
      var I = A[0],
        b = A.pop();
      if (b !== I) {
        A[0] = b;
        e: for (var Y = 0, se = A.length, St = se >>> 1; Y < St; ) {
          var pe = 2 * (Y + 1) - 1,
            We = A[pe],
            Te = pe + 1,
            ke = A[Te];
          if (0 > i(We, b))
            Te < se && 0 > i(ke, We)
              ? ((A[Y] = ke), (A[Te] = b), (Y = Te))
              : ((A[Y] = We), (A[pe] = b), (Y = pe));
          else if (Te < se && 0 > i(ke, b)) (A[Y] = ke), (A[Te] = b), (Y = Te);
          else break e;
        }
      }
      return I;
    }
    function i(A, I) {
      var b = A.sortIndex - I.sortIndex;
      return b !== 0 ? b : A.id - I.id;
    }
    if (
      typeof performance == "object" &&
      typeof performance.now == "function"
    ) {
      var s = performance;
      t.unstable_now = function () {
        return s.now();
      };
    } else {
      var o = Date,
        a = o.now();
      t.unstable_now = function () {
        return o.now() - a;
      };
    }
    var l = [],
      u = [],
      c = 1,
      h = null,
      d = 3,
      f = !1,
      m = !1,
      g = !1,
      _ = typeof setTimeout == "function" ? setTimeout : null,
      v = typeof clearTimeout == "function" ? clearTimeout : null,
      p = typeof setImmediate < "u" ? setImmediate : null;
    typeof navigator < "u" &&
      navigator.scheduling !== void 0 &&
      navigator.scheduling.isInputPending !== void 0 &&
      navigator.scheduling.isInputPending.bind(navigator.scheduling);
    function y(A) {
      for (var I = r(u); I !== null; ) {
        if (I.callback === null) n(u);
        else if (I.startTime <= A)
          n(u), (I.sortIndex = I.expirationTime), e(l, I);
        else break;
        I = r(u);
      }
    }
    function x(A) {
      if (((g = !1), y(A), !m))
        if (r(l) !== null) (m = !0), G(S);
        else {
          var I = r(u);
          I !== null && H(x, I.startTime - A);
        }
    }
    function S(A, I) {
      (m = !1), g && ((g = !1), v(C), (C = -1)), (f = !0);
      var b = d;
      try {
        for (
          y(I), h = r(l);
          h !== null && (!(h.expirationTime > I) || (A && !F()));

        ) {
          var Y = h.callback;
          if (typeof Y == "function") {
            (h.callback = null), (d = h.priorityLevel);
            var se = Y(h.expirationTime <= I);
            (I = t.unstable_now()),
              typeof se == "function" ? (h.callback = se) : h === r(l) && n(l),
              y(I);
          } else n(l);
          h = r(l);
        }
        if (h !== null) var St = !0;
        else {
          var pe = r(u);
          pe !== null && H(x, pe.startTime - I), (St = !1);
        }
        return St;
      } finally {
        (h = null), (d = b), (f = !1);
      }
    }
    var E = !1,
      k = null,
      C = -1,
      P = 5,
      R = -1;
    function F() {
      return !(t.unstable_now() - R < P);
    }
    function N() {
      if (k !== null) {
        var A = t.unstable_now();
        R = A;
        var I = !0;
        try {
          I = k(!0, A);
        } finally {
          I ? B() : ((E = !1), (k = null));
        }
      } else E = !1;
    }
    var B;
    if (typeof p == "function")
      B = function () {
        p(N);
      };
    else if (typeof MessageChannel < "u") {
      var V = new MessageChannel(),
        Q = V.port2;
      (V.port1.onmessage = N),
        (B = function () {
          Q.postMessage(null);
        });
    } else
      B = function () {
        _(N, 0);
      };
    function G(A) {
      (k = A), E || ((E = !0), B());
    }
    function H(A, I) {
      C = _(function () {
        A(t.unstable_now());
      }, I);
    }
    (t.unstable_IdlePriority = 5),
      (t.unstable_ImmediatePriority = 1),
      (t.unstable_LowPriority = 4),
      (t.unstable_NormalPriority = 3),
      (t.unstable_Profiling = null),
      (t.unstable_UserBlockingPriority = 2),
      (t.unstable_cancelCallback = function (A) {
        A.callback = null;
      }),
      (t.unstable_continueExecution = function () {
        m || f || ((m = !0), G(S));
      }),
      (t.unstable_forceFrameRate = function (A) {
        0 > A || 125 < A
          ? console.error(
              "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported",
            )
          : (P = 0 < A ? Math.floor(1e3 / A) : 5);
      }),
      (t.unstable_getCurrentPriorityLevel = function () {
        return d;
      }),
      (t.unstable_getFirstCallbackNode = function () {
        return r(l);
      }),
      (t.unstable_next = function (A) {
        switch (d) {
          case 1:
          case 2:
          case 3:
            var I = 3;
            break;
          default:
            I = d;
        }
        var b = d;
        d = I;
        try {
          return A();
        } finally {
          d = b;
        }
      }),
      (t.unstable_pauseExecution = function () {}),
      (t.unstable_requestPaint = function () {}),
      (t.unstable_runWithPriority = function (A, I) {
        switch (A) {
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
            break;
          default:
            A = 3;
        }
        var b = d;
        d = A;
        try {
          return I();
        } finally {
          d = b;
        }
      }),
      (t.unstable_scheduleCallback = function (A, I, b) {
        var Y = t.unstable_now();
        switch (
          (typeof b == "object" && b !== null
            ? ((b = b.delay), (b = typeof b == "number" && 0 < b ? Y + b : Y))
            : (b = Y),
          A)
        ) {
          case 1:
            var se = -1;
            break;
          case 2:
            se = 250;
            break;
          case 5:
            se = 1073741823;
            break;
          case 4:
            se = 1e4;
            break;
          default:
            se = 5e3;
        }
        return (
          (se = b + se),
          (A = {
            id: c++,
            callback: I,
            priorityLevel: A,
            startTime: b,
            expirationTime: se,
            sortIndex: -1,
          }),
          b > Y
            ? ((A.sortIndex = b),
              e(u, A),
              r(l) === null &&
                A === r(u) &&
                (g ? (v(C), (C = -1)) : (g = !0), H(x, b - Y)))
            : ((A.sortIndex = se), e(l, A), m || f || ((m = !0), G(S))),
          A
        );
      }),
      (t.unstable_shouldYield = F),
      (t.unstable_wrapCallback = function (A) {
        var I = d;
        return function () {
          var b = d;
          d = I;
          try {
            return A.apply(this, arguments);
          } finally {
            d = b;
          }
        };
      });
  })(Dv);
  Lv.exports = Dv;
  var A1 = Lv.exports;
  /**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   */ var j1 = T,
    Rr = A1;
  function j(t) {
    for (
      var e = "https://reactjs.org/docs/error-decoder.html?invariant=" + t,
        r = 1;
      r < arguments.length;
      r++
    )
      e += "&args[]=" + encodeURIComponent(arguments[r]);
    return (
      "Minified React error #" +
      t +
      "; visit " +
      e +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  var Mv = new Set(),
    sl = {};
  function Fs(t, e) {
    Uo(t, e), Uo(t + "Capture", e);
  }
  function Uo(t, e) {
    for (sl[t] = e, t = 0; t < e.length; t++) Mv.add(e[t]);
  }
  var Zn = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    Cd = Object.prototype.hasOwnProperty,
    N1 =
      /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
    jm = {},
    Nm = {};
  function I1(t) {
    return Cd.call(Nm, t)
      ? !0
      : Cd.call(jm, t)
        ? !1
        : N1.test(t)
          ? (Nm[t] = !0)
          : ((jm[t] = !0), !1);
  }
  function L1(t, e, r, n) {
    if (r !== null && r.type === 0) return !1;
    switch (typeof e) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return n
          ? !1
          : r !== null
            ? !r.acceptsBooleans
            : ((t = t.toLowerCase().slice(0, 5)),
              t !== "data-" && t !== "aria-");
      default:
        return !1;
    }
  }
  function D1(t, e, r, n) {
    if (e === null || typeof e > "u" || L1(t, e, r, n)) return !0;
    if (n) return !1;
    if (r !== null)
      switch (r.type) {
        case 3:
          return !e;
        case 4:
          return e === !1;
        case 5:
          return isNaN(e);
        case 6:
          return isNaN(e) || 1 > e;
      }
    return !1;
  }
  function Yt(t, e, r, n, i, s, o) {
    (this.acceptsBooleans = e === 2 || e === 3 || e === 4),
      (this.attributeName = n),
      (this.attributeNamespace = i),
      (this.mustUseProperty = r),
      (this.propertyName = t),
      (this.type = e),
      (this.sanitizeURL = s),
      (this.removeEmptyString = o);
  }
  var xt = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
    .split(" ")
    .forEach(function (t) {
      xt[t] = new Yt(t, 0, !1, t, null, !1, !1);
    });
  [
    ["acceptCharset", "accept-charset"],
    ["className", "class"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
  ].forEach(function (t) {
    var e = t[0];
    xt[e] = new Yt(e, 1, !1, t[1], null, !1, !1);
  });
  ["contentEditable", "draggable", "spellCheck", "value"].forEach(function (t) {
    xt[t] = new Yt(t, 2, !1, t.toLowerCase(), null, !1, !1);
  });
  [
    "autoReverse",
    "externalResourcesRequired",
    "focusable",
    "preserveAlpha",
  ].forEach(function (t) {
    xt[t] = new Yt(t, 2, !1, t, null, !1, !1);
  });
  "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
    .split(" ")
    .forEach(function (t) {
      xt[t] = new Yt(t, 3, !1, t.toLowerCase(), null, !1, !1);
    });
  ["checked", "multiple", "muted", "selected"].forEach(function (t) {
    xt[t] = new Yt(t, 3, !0, t, null, !1, !1);
  });
  ["capture", "download"].forEach(function (t) {
    xt[t] = new Yt(t, 4, !1, t, null, !1, !1);
  });
  ["cols", "rows", "size", "span"].forEach(function (t) {
    xt[t] = new Yt(t, 6, !1, t, null, !1, !1);
  });
  ["rowSpan", "start"].forEach(function (t) {
    xt[t] = new Yt(t, 5, !1, t.toLowerCase(), null, !1, !1);
  });
  var lp = /[\-:]([a-z])/g;
  function up(t) {
    return t[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
    .split(" ")
    .forEach(function (t) {
      var e = t.replace(lp, up);
      xt[e] = new Yt(e, 1, !1, t, null, !1, !1);
    });
  "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
    .split(" ")
    .forEach(function (t) {
      var e = t.replace(lp, up);
      xt[e] = new Yt(e, 1, !1, t, "http://www.w3.org/1999/xlink", !1, !1);
    });
  ["xml:base", "xml:lang", "xml:space"].forEach(function (t) {
    var e = t.replace(lp, up);
    xt[e] = new Yt(e, 1, !1, t, "http://www.w3.org/XML/1998/namespace", !1, !1);
  });
  ["tabIndex", "crossOrigin"].forEach(function (t) {
    xt[t] = new Yt(t, 1, !1, t.toLowerCase(), null, !1, !1);
  });
  xt.xlinkHref = new Yt(
    "xlinkHref",
    1,
    !1,
    "xlink:href",
    "http://www.w3.org/1999/xlink",
    !0,
    !1,
  );
  ["src", "href", "action", "formAction"].forEach(function (t) {
    xt[t] = new Yt(t, 1, !1, t.toLowerCase(), null, !0, !0);
  });
  function cp(t, e, r, n) {
    var i = xt.hasOwnProperty(e) ? xt[e] : null;
    (i !== null
      ? i.type !== 0
      : n ||
        !(2 < e.length) ||
        (e[0] !== "o" && e[0] !== "O") ||
        (e[1] !== "n" && e[1] !== "N")) &&
      (D1(e, r, i, n) && (r = null),
      n || i === null
        ? I1(e) &&
          (r === null ? t.removeAttribute(e) : t.setAttribute(e, "" + r))
        : i.mustUseProperty
          ? (t[i.propertyName] = r === null ? (i.type === 3 ? !1 : "") : r)
          : ((e = i.attributeName),
            (n = i.attributeNamespace),
            r === null
              ? t.removeAttribute(e)
              : ((i = i.type),
                (r = i === 3 || (i === 4 && r === !0) ? "" : "" + r),
                n ? t.setAttributeNS(n, e, r) : t.setAttribute(e, r))));
  }
  var si = j1.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
    tu = Symbol.for("react.element"),
    ao = Symbol.for("react.portal"),
    lo = Symbol.for("react.fragment"),
    hp = Symbol.for("react.strict_mode"),
    Rd = Symbol.for("react.profiler"),
    $v = Symbol.for("react.provider"),
    Uv = Symbol.for("react.context"),
    dp = Symbol.for("react.forward_ref"),
    Pd = Symbol.for("react.suspense"),
    Od = Symbol.for("react.suspense_list"),
    fp = Symbol.for("react.memo"),
    vi = Symbol.for("react.lazy"),
    zv = Symbol.for("react.offscreen"),
    Im = Symbol.iterator;
  function ha(t) {
    return t === null || typeof t != "object"
      ? null
      : ((t = (Im && t[Im]) || t["@@iterator"]),
        typeof t == "function" ? t : null);
  }
  var Me = Object.assign,
    jh;
  function ka(t) {
    if (jh === void 0)
      try {
        throw Error();
      } catch (r) {
        var e = r.stack.trim().match(/\n( *(at )?)/);
        jh = (e && e[1]) || "";
      }
    return (
      `
` +
      jh +
      t
    );
  }
  var Nh = !1;
  function Ih(t, e) {
    if (!t || Nh) return "";
    Nh = !0;
    var r = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (e)
        if (
          ((e = function () {
            throw Error();
          }),
          Object.defineProperty(e.prototype, "props", {
            set: function () {
              throw Error();
            },
          }),
          typeof Reflect == "object" && Reflect.construct)
        ) {
          try {
            Reflect.construct(e, []);
          } catch (u) {
            var n = u;
          }
          Reflect.construct(t, [], e);
        } else {
          try {
            e.call();
          } catch (u) {
            n = u;
          }
          t.call(e.prototype);
        }
      else {
        try {
          throw Error();
        } catch (u) {
          n = u;
        }
        t();
      }
    } catch (u) {
      if (u && n && typeof u.stack == "string") {
        for (
          var i = u.stack.split(`
`),
            s = n.stack.split(`
`),
            o = i.length - 1,
            a = s.length - 1;
          1 <= o && 0 <= a && i[o] !== s[a];

        )
          a--;
        for (; 1 <= o && 0 <= a; o--, a--)
          if (i[o] !== s[a]) {
            if (o !== 1 || a !== 1)
              do
                if ((o--, a--, 0 > a || i[o] !== s[a])) {
                  var l =
                    `
` + i[o].replace(" at new ", " at ");
                  return (
                    t.displayName &&
                      l.includes("<anonymous>") &&
                      (l = l.replace("<anonymous>", t.displayName)),
                    l
                  );
                }
              while (1 <= o && 0 <= a);
            break;
          }
      }
    } finally {
      (Nh = !1), (Error.prepareStackTrace = r);
    }
    return (t = t ? t.displayName || t.name : "") ? ka(t) : "";
  }
  function M1(t) {
    switch (t.tag) {
      case 5:
        return ka(t.type);
      case 16:
        return ka("Lazy");
      case 13:
        return ka("Suspense");
      case 19:
        return ka("SuspenseList");
      case 0:
      case 2:
      case 15:
        return (t = Ih(t.type, !1)), t;
      case 11:
        return (t = Ih(t.type.render, !1)), t;
      case 1:
        return (t = Ih(t.type, !0)), t;
      default:
        return "";
    }
  }
  function Ad(t) {
    if (t == null) return null;
    if (typeof t == "function") return t.displayName || t.name || null;
    if (typeof t == "string") return t;
    switch (t) {
      case lo:
        return "Fragment";
      case ao:
        return "Portal";
      case Rd:
        return "Profiler";
      case hp:
        return "StrictMode";
      case Pd:
        return "Suspense";
      case Od:
        return "SuspenseList";
    }
    if (typeof t == "object")
      switch (t.$$typeof) {
        case Uv:
          return (t.displayName || "Context") + ".Consumer";
        case $v:
          return (t._context.displayName || "Context") + ".Provider";
        case dp:
          var e = t.render;
          return (
            (t = t.displayName),
            t ||
              ((t = e.displayName || e.name || ""),
              (t = t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef")),
            t
          );
        case fp:
          return (
            (e = t.displayName || null), e !== null ? e : Ad(t.type) || "Memo"
          );
        case vi:
          (e = t._payload), (t = t._init);
          try {
            return Ad(t(e));
          } catch {}
      }
    return null;
  }
  function $1(t) {
    var e = t.type;
    switch (t.tag) {
      case 24:
        return "Cache";
      case 9:
        return (e.displayName || "Context") + ".Consumer";
      case 10:
        return (e._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return (
          (t = e.render),
          (t = t.displayName || t.name || ""),
          e.displayName || (t !== "" ? "ForwardRef(" + t + ")" : "ForwardRef")
        );
      case 7:
        return "Fragment";
      case 5:
        return e;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return Ad(e);
      case 8:
        return e === hp ? "StrictMode" : "Mode";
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
        if (typeof e == "function") return e.displayName || e.name || null;
        if (typeof e == "string") return e;
    }
    return null;
  }
  function Wi(t) {
    switch (typeof t) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return t;
      case "object":
        return t;
      default:
        return "";
    }
  }
  function Fv(t) {
    var e = t.type;
    return (
      (t = t.nodeName) &&
      t.toLowerCase() === "input" &&
      (e === "checkbox" || e === "radio")
    );
  }
  function U1(t) {
    var e = Fv(t) ? "checked" : "value",
      r = Object.getOwnPropertyDescriptor(t.constructor.prototype, e),
      n = "" + t[e];
    if (
      !t.hasOwnProperty(e) &&
      typeof r < "u" &&
      typeof r.get == "function" &&
      typeof r.set == "function"
    ) {
      var i = r.get,
        s = r.set;
      return (
        Object.defineProperty(t, e, {
          configurable: !0,
          get: function () {
            return i.call(this);
          },
          set: function (o) {
            (n = "" + o), s.call(this, o);
          },
        }),
        Object.defineProperty(t, e, { enumerable: r.enumerable }),
        {
          getValue: function () {
            return n;
          },
          setValue: function (o) {
            n = "" + o;
          },
          stopTracking: function () {
            (t._valueTracker = null), delete t[e];
          },
        }
      );
    }
  }
  function ru(t) {
    t._valueTracker || (t._valueTracker = U1(t));
  }
  function Bv(t) {
    if (!t) return !1;
    var e = t._valueTracker;
    if (!e) return !0;
    var r = e.getValue(),
      n = "";
    return (
      t && (n = Fv(t) ? (t.checked ? "true" : "false") : t.value),
      (t = n),
      t !== r ? (e.setValue(t), !0) : !1
    );
  }
  function lc(t) {
    if (
      ((t = t || (typeof document < "u" ? document : void 0)), typeof t > "u")
    )
      return null;
    try {
      return t.activeElement || t.body;
    } catch {
      return t.body;
    }
  }
  function jd(t, e) {
    var r = e.checked;
    return Me({}, e, {
      defaultChecked: void 0,
      defaultValue: void 0,
      value: void 0,
      checked: r ?? t._wrapperState.initialChecked,
    });
  }
  function Lm(t, e) {
    var r = e.defaultValue == null ? "" : e.defaultValue,
      n = e.checked != null ? e.checked : e.defaultChecked;
    (r = Wi(e.value != null ? e.value : r)),
      (t._wrapperState = {
        initialChecked: n,
        initialValue: r,
        controlled:
          e.type === "checkbox" || e.type === "radio"
            ? e.checked != null
            : e.value != null,
      });
  }
  function Wv(t, e) {
    (e = e.checked), e != null && cp(t, "checked", e, !1);
  }
  function Nd(t, e) {
    Wv(t, e);
    var r = Wi(e.value),
      n = e.type;
    if (r != null)
      n === "number"
        ? ((r === 0 && t.value === "") || t.value != r) && (t.value = "" + r)
        : t.value !== "" + r && (t.value = "" + r);
    else if (n === "submit" || n === "reset") {
      t.removeAttribute("value");
      return;
    }
    e.hasOwnProperty("value")
      ? Id(t, e.type, r)
      : e.hasOwnProperty("defaultValue") && Id(t, e.type, Wi(e.defaultValue)),
      e.checked == null &&
        e.defaultChecked != null &&
        (t.defaultChecked = !!e.defaultChecked);
  }
  function Dm(t, e, r) {
    if (e.hasOwnProperty("value") || e.hasOwnProperty("defaultValue")) {
      var n = e.type;
      if (
        !(
          (n !== "submit" && n !== "reset") ||
          (e.value !== void 0 && e.value !== null)
        )
      )
        return;
      (e = "" + t._wrapperState.initialValue),
        r || e === t.value || (t.value = e),
        (t.defaultValue = e);
    }
    (r = t.name),
      r !== "" && (t.name = ""),
      (t.defaultChecked = !!t._wrapperState.initialChecked),
      r !== "" && (t.name = r);
  }
  function Id(t, e, r) {
    (e !== "number" || lc(t.ownerDocument) !== t) &&
      (r == null
        ? (t.defaultValue = "" + t._wrapperState.initialValue)
        : t.defaultValue !== "" + r && (t.defaultValue = "" + r));
  }
  var ba = Array.isArray;
  function ko(t, e, r, n) {
    if (((t = t.options), e)) {
      e = {};
      for (var i = 0; i < r.length; i++) e["$" + r[i]] = !0;
      for (r = 0; r < t.length; r++)
        (i = e.hasOwnProperty("$" + t[r].value)),
          t[r].selected !== i && (t[r].selected = i),
          i && n && (t[r].defaultSelected = !0);
    } else {
      for (r = "" + Wi(r), e = null, i = 0; i < t.length; i++) {
        if (t[i].value === r) {
          (t[i].selected = !0), n && (t[i].defaultSelected = !0);
          return;
        }
        e !== null || t[i].disabled || (e = t[i]);
      }
      e !== null && (e.selected = !0);
    }
  }
  function Ld(t, e) {
    if (e.dangerouslySetInnerHTML != null) throw Error(j(91));
    return Me({}, e, {
      value: void 0,
      defaultValue: void 0,
      children: "" + t._wrapperState.initialValue,
    });
  }
  function Mm(t, e) {
    var r = e.value;
    if (r == null) {
      if (((r = e.children), (e = e.defaultValue), r != null)) {
        if (e != null) throw Error(j(92));
        if (ba(r)) {
          if (1 < r.length) throw Error(j(93));
          r = r[0];
        }
        e = r;
      }
      e == null && (e = ""), (r = e);
    }
    t._wrapperState = { initialValue: Wi(r) };
  }
  function Hv(t, e) {
    var r = Wi(e.value),
      n = Wi(e.defaultValue);
    r != null &&
      ((r = "" + r),
      r !== t.value && (t.value = r),
      e.defaultValue == null && t.defaultValue !== r && (t.defaultValue = r)),
      n != null && (t.defaultValue = "" + n);
  }
  function $m(t) {
    var e = t.textContent;
    e === t._wrapperState.initialValue &&
      e !== "" &&
      e !== null &&
      (t.value = e);
  }
  function Vv(t) {
    switch (t) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function Dd(t, e) {
    return t == null || t === "http://www.w3.org/1999/xhtml"
      ? Vv(e)
      : t === "http://www.w3.org/2000/svg" && e === "foreignObject"
        ? "http://www.w3.org/1999/xhtml"
        : t;
  }
  var nu,
    qv = (function (t) {
      return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
        ? function (e, r, n, i) {
            MSApp.execUnsafeLocalFunction(function () {
              return t(e, r, n, i);
            });
          }
        : t;
    })(function (t, e) {
      if (t.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in t)
        t.innerHTML = e;
      else {
        for (
          nu = nu || document.createElement("div"),
            nu.innerHTML = "<svg>" + e.valueOf().toString() + "</svg>",
            e = nu.firstChild;
          t.firstChild;

        )
          t.removeChild(t.firstChild);
        for (; e.firstChild; ) t.appendChild(e.firstChild);
      }
    });
  function ol(t, e) {
    if (e) {
      var r = t.firstChild;
      if (r && r === t.lastChild && r.nodeType === 3) {
        r.nodeValue = e;
        return;
      }
    }
    t.textContent = e;
  }
  var Ma = {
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
    z1 = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Ma).forEach(function (t) {
    z1.forEach(function (e) {
      (e = e + t.charAt(0).toUpperCase() + t.substring(1)), (Ma[e] = Ma[t]);
    });
  });
  function Kv(t, e, r) {
    return e == null || typeof e == "boolean" || e === ""
      ? ""
      : r || typeof e != "number" || e === 0 || (Ma.hasOwnProperty(t) && Ma[t])
        ? ("" + e).trim()
        : e + "px";
  }
  function Gv(t, e) {
    t = t.style;
    for (var r in e)
      if (e.hasOwnProperty(r)) {
        var n = r.indexOf("--") === 0,
          i = Kv(r, e[r], n);
        r === "float" && (r = "cssFloat"), n ? t.setProperty(r, i) : (t[r] = i);
      }
  }
  var F1 = Me(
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
  function Md(t, e) {
    if (e) {
      if (F1[t] && (e.children != null || e.dangerouslySetInnerHTML != null))
        throw Error(j(137, t));
      if (e.dangerouslySetInnerHTML != null) {
        if (e.children != null) throw Error(j(60));
        if (
          typeof e.dangerouslySetInnerHTML != "object" ||
          !("__html" in e.dangerouslySetInnerHTML)
        )
          throw Error(j(61));
      }
      if (e.style != null && typeof e.style != "object") throw Error(j(62));
    }
  }
  function $d(t, e) {
    if (t.indexOf("-") === -1) return typeof e.is == "string";
    switch (t) {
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
  var Ud = null;
  function pp(t) {
    return (
      (t = t.target || t.srcElement || window),
      t.correspondingUseElement && (t = t.correspondingUseElement),
      t.nodeType === 3 ? t.parentNode : t
    );
  }
  var zd = null,
    bo = null,
    Eo = null;
  function Um(t) {
    if ((t = Kl(t))) {
      if (typeof zd != "function") throw Error(j(280));
      var e = t.stateNode;
      e && ((e = sh(e)), zd(t.stateNode, t.type, e));
    }
  }
  function Yv(t) {
    bo ? (Eo ? Eo.push(t) : (Eo = [t])) : (bo = t);
  }
  function Xv() {
    if (bo) {
      var t = bo,
        e = Eo;
      if (((Eo = bo = null), Um(t), e)) for (t = 0; t < e.length; t++) Um(e[t]);
    }
  }
  function Jv(t, e) {
    return t(e);
  }
  function Qv() {}
  var Lh = !1;
  function Zv(t, e, r) {
    if (Lh) return t(e, r);
    Lh = !0;
    try {
      return Jv(t, e, r);
    } finally {
      (Lh = !1), (bo !== null || Eo !== null) && (Qv(), Xv());
    }
  }
  function al(t, e) {
    var r = t.stateNode;
    if (r === null) return null;
    var n = sh(r);
    if (n === null) return null;
    r = n[e];
    e: switch (e) {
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
        (n = !n.disabled) ||
          ((t = t.type),
          (n = !(
            t === "button" ||
            t === "input" ||
            t === "select" ||
            t === "textarea"
          ))),
          (t = !n);
        break e;
      default:
        t = !1;
    }
    if (t) return null;
    if (r && typeof r != "function") throw Error(j(231, e, typeof r));
    return r;
  }
  var Fd = !1;
  if (Zn)
    try {
      var da = {};
      Object.defineProperty(da, "passive", {
        get: function () {
          Fd = !0;
        },
      }),
        window.addEventListener("test", da, da),
        window.removeEventListener("test", da, da);
    } catch {
      Fd = !1;
    }
  function B1(t, e, r, n, i, s, o, a, l) {
    var u = Array.prototype.slice.call(arguments, 3);
    try {
      e.apply(r, u);
    } catch (c) {
      this.onError(c);
    }
  }
  var $a = !1,
    uc = null,
    cc = !1,
    Bd = null,
    W1 = {
      onError: function (t) {
        ($a = !0), (uc = t);
      },
    };
  function H1(t, e, r, n, i, s, o, a, l) {
    ($a = !1), (uc = null), B1.apply(W1, arguments);
  }
  function V1(t, e, r, n, i, s, o, a, l) {
    if ((H1.apply(this, arguments), $a)) {
      if ($a) {
        var u = uc;
        ($a = !1), (uc = null);
      } else throw Error(j(198));
      cc || ((cc = !0), (Bd = u));
    }
  }
  function Bs(t) {
    var e = t,
      r = t;
    if (t.alternate) for (; e.return; ) e = e.return;
    else {
      t = e;
      do (e = t), e.flags & 4098 && (r = e.return), (t = e.return);
      while (t);
    }
    return e.tag === 3 ? r : null;
  }
  function ey(t) {
    if (t.tag === 13) {
      var e = t.memoizedState;
      if (
        (e === null && ((t = t.alternate), t !== null && (e = t.memoizedState)),
        e !== null)
      )
        return e.dehydrated;
    }
    return null;
  }
  function zm(t) {
    if (Bs(t) !== t) throw Error(j(188));
  }
  function q1(t) {
    var e = t.alternate;
    if (!e) {
      if (((e = Bs(t)), e === null)) throw Error(j(188));
      return e !== t ? null : t;
    }
    for (var r = t, n = e; ; ) {
      var i = r.return;
      if (i === null) break;
      var s = i.alternate;
      if (s === null) {
        if (((n = i.return), n !== null)) {
          r = n;
          continue;
        }
        break;
      }
      if (i.child === s.child) {
        for (s = i.child; s; ) {
          if (s === r) return zm(i), t;
          if (s === n) return zm(i), e;
          s = s.sibling;
        }
        throw Error(j(188));
      }
      if (r.return !== n.return) (r = i), (n = s);
      else {
        for (var o = !1, a = i.child; a; ) {
          if (a === r) {
            (o = !0), (r = i), (n = s);
            break;
          }
          if (a === n) {
            (o = !0), (n = i), (r = s);
            break;
          }
          a = a.sibling;
        }
        if (!o) {
          for (a = s.child; a; ) {
            if (a === r) {
              (o = !0), (r = s), (n = i);
              break;
            }
            if (a === n) {
              (o = !0), (n = s), (r = i);
              break;
            }
            a = a.sibling;
          }
          if (!o) throw Error(j(189));
        }
      }
      if (r.alternate !== n) throw Error(j(190));
    }
    if (r.tag !== 3) throw Error(j(188));
    return r.stateNode.current === r ? t : e;
  }
  function ty(t) {
    return (t = q1(t)), t !== null ? ry(t) : null;
  }
  function ry(t) {
    if (t.tag === 5 || t.tag === 6) return t;
    for (t = t.child; t !== null; ) {
      var e = ry(t);
      if (e !== null) return e;
      t = t.sibling;
    }
    return null;
  }
  var ny = Rr.unstable_scheduleCallback,
    Fm = Rr.unstable_cancelCallback,
    K1 = Rr.unstable_shouldYield,
    G1 = Rr.unstable_requestPaint,
    Ge = Rr.unstable_now,
    Y1 = Rr.unstable_getCurrentPriorityLevel,
    mp = Rr.unstable_ImmediatePriority,
    iy = Rr.unstable_UserBlockingPriority,
    hc = Rr.unstable_NormalPriority,
    X1 = Rr.unstable_LowPriority,
    sy = Rr.unstable_IdlePriority,
    th = null,
    Tn = null;
  function J1(t) {
    if (Tn && typeof Tn.onCommitFiberRoot == "function")
      try {
        Tn.onCommitFiberRoot(th, t, void 0, (t.current.flags & 128) === 128);
      } catch {}
  }
  var cn = Math.clz32 ? Math.clz32 : eS,
    Q1 = Math.log,
    Z1 = Math.LN2;
  function eS(t) {
    return (t >>>= 0), t === 0 ? 32 : (31 - ((Q1(t) / Z1) | 0)) | 0;
  }
  var iu = 64,
    su = 4194304;
  function Ea(t) {
    switch (t & -t) {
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
        return t & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return t & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return t;
    }
  }
  function dc(t, e) {
    var r = t.pendingLanes;
    if (r === 0) return 0;
    var n = 0,
      i = t.suspendedLanes,
      s = t.pingedLanes,
      o = r & 268435455;
    if (o !== 0) {
      var a = o & ~i;
      a !== 0 ? (n = Ea(a)) : ((s &= o), s !== 0 && (n = Ea(s)));
    } else (o = r & ~i), o !== 0 ? (n = Ea(o)) : s !== 0 && (n = Ea(s));
    if (n === 0) return 0;
    if (
      e !== 0 &&
      e !== n &&
      !(e & i) &&
      ((i = n & -n), (s = e & -e), i >= s || (i === 16 && (s & 4194240) !== 0))
    )
      return e;
    if ((n & 4 && (n |= r & 16), (e = t.entangledLanes), e !== 0))
      for (t = t.entanglements, e &= n; 0 < e; )
        (r = 31 - cn(e)), (i = 1 << r), (n |= t[r]), (e &= ~i);
    return n;
  }
  function tS(t, e) {
    switch (t) {
      case 1:
      case 2:
      case 4:
        return e + 250;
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
        return e + 5e3;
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
  function rS(t, e) {
    for (
      var r = t.suspendedLanes,
        n = t.pingedLanes,
        i = t.expirationTimes,
        s = t.pendingLanes;
      0 < s;

    ) {
      var o = 31 - cn(s),
        a = 1 << o,
        l = i[o];
      l === -1
        ? (!(a & r) || a & n) && (i[o] = tS(a, e))
        : l <= e && (t.expiredLanes |= a),
        (s &= ~a);
    }
  }
  function Wd(t) {
    return (
      (t = t.pendingLanes & -1073741825),
      t !== 0 ? t : t & 1073741824 ? 1073741824 : 0
    );
  }
  function oy() {
    var t = iu;
    return (iu <<= 1), !(iu & 4194240) && (iu = 64), t;
  }
  function Dh(t) {
    for (var e = [], r = 0; 31 > r; r++) e.push(t);
    return e;
  }
  function Vl(t, e, r) {
    (t.pendingLanes |= e),
      e !== 536870912 && ((t.suspendedLanes = 0), (t.pingedLanes = 0)),
      (t = t.eventTimes),
      (e = 31 - cn(e)),
      (t[e] = r);
  }
  function nS(t, e) {
    var r = t.pendingLanes & ~e;
    (t.pendingLanes = e),
      (t.suspendedLanes = 0),
      (t.pingedLanes = 0),
      (t.expiredLanes &= e),
      (t.mutableReadLanes &= e),
      (t.entangledLanes &= e),
      (e = t.entanglements);
    var n = t.eventTimes;
    for (t = t.expirationTimes; 0 < r; ) {
      var i = 31 - cn(r),
        s = 1 << i;
      (e[i] = 0), (n[i] = -1), (t[i] = -1), (r &= ~s);
    }
  }
  function gp(t, e) {
    var r = (t.entangledLanes |= e);
    for (t = t.entanglements; r; ) {
      var n = 31 - cn(r),
        i = 1 << n;
      (i & e) | (t[n] & e) && (t[n] |= e), (r &= ~i);
    }
  }
  var ve = 0;
  function ay(t) {
    return (
      (t &= -t), 1 < t ? (4 < t ? (t & 268435455 ? 16 : 536870912) : 4) : 1
    );
  }
  var ly,
    vp,
    uy,
    cy,
    hy,
    Hd = !1,
    ou = [],
    Ai = null,
    ji = null,
    Ni = null,
    ll = new Map(),
    ul = new Map(),
    _i = [],
    iS =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
        " ",
      );
  function Bm(t, e) {
    switch (t) {
      case "focusin":
      case "focusout":
        Ai = null;
        break;
      case "dragenter":
      case "dragleave":
        ji = null;
        break;
      case "mouseover":
      case "mouseout":
        Ni = null;
        break;
      case "pointerover":
      case "pointerout":
        ll.delete(e.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        ul.delete(e.pointerId);
    }
  }
  function fa(t, e, r, n, i, s) {
    return t === null || t.nativeEvent !== s
      ? ((t = {
          blockedOn: e,
          domEventName: r,
          eventSystemFlags: n,
          nativeEvent: s,
          targetContainers: [i],
        }),
        e !== null && ((e = Kl(e)), e !== null && vp(e)),
        t)
      : ((t.eventSystemFlags |= n),
        (e = t.targetContainers),
        i !== null && e.indexOf(i) === -1 && e.push(i),
        t);
  }
  function sS(t, e, r, n, i) {
    switch (e) {
      case "focusin":
        return (Ai = fa(Ai, t, e, r, n, i)), !0;
      case "dragenter":
        return (ji = fa(ji, t, e, r, n, i)), !0;
      case "mouseover":
        return (Ni = fa(Ni, t, e, r, n, i)), !0;
      case "pointerover":
        var s = i.pointerId;
        return ll.set(s, fa(ll.get(s) || null, t, e, r, n, i)), !0;
      case "gotpointercapture":
        return (
          (s = i.pointerId), ul.set(s, fa(ul.get(s) || null, t, e, r, n, i)), !0
        );
    }
    return !1;
  }
  function dy(t) {
    var e = ms(t.target);
    if (e !== null) {
      var r = Bs(e);
      if (r !== null) {
        if (((e = r.tag), e === 13)) {
          if (((e = ey(r)), e !== null)) {
            (t.blockedOn = e),
              hy(t.priority, function () {
                uy(r);
              });
            return;
          }
        } else if (e === 3 && r.stateNode.current.memoizedState.isDehydrated) {
          t.blockedOn = r.tag === 3 ? r.stateNode.containerInfo : null;
          return;
        }
      }
    }
    t.blockedOn = null;
  }
  function zu(t) {
    if (t.blockedOn !== null) return !1;
    for (var e = t.targetContainers; 0 < e.length; ) {
      var r = Vd(t.domEventName, t.eventSystemFlags, e[0], t.nativeEvent);
      if (r === null) {
        r = t.nativeEvent;
        var n = new r.constructor(r.type, r);
        (Ud = n), r.target.dispatchEvent(n), (Ud = null);
      } else return (e = Kl(r)), e !== null && vp(e), (t.blockedOn = r), !1;
      e.shift();
    }
    return !0;
  }
  function Wm(t, e, r) {
    zu(t) && r.delete(e);
  }
  function oS() {
    (Hd = !1),
      Ai !== null && zu(Ai) && (Ai = null),
      ji !== null && zu(ji) && (ji = null),
      Ni !== null && zu(Ni) && (Ni = null),
      ll.forEach(Wm),
      ul.forEach(Wm);
  }
  function pa(t, e) {
    t.blockedOn === e &&
      ((t.blockedOn = null),
      Hd ||
        ((Hd = !0),
        Rr.unstable_scheduleCallback(Rr.unstable_NormalPriority, oS)));
  }
  function cl(t) {
    function e(i) {
      return pa(i, t);
    }
    if (0 < ou.length) {
      pa(ou[0], t);
      for (var r = 1; r < ou.length; r++) {
        var n = ou[r];
        n.blockedOn === t && (n.blockedOn = null);
      }
    }
    for (
      Ai !== null && pa(Ai, t),
        ji !== null && pa(ji, t),
        Ni !== null && pa(Ni, t),
        ll.forEach(e),
        ul.forEach(e),
        r = 0;
      r < _i.length;
      r++
    )
      (n = _i[r]), n.blockedOn === t && (n.blockedOn = null);
    for (; 0 < _i.length && ((r = _i[0]), r.blockedOn === null); )
      dy(r), r.blockedOn === null && _i.shift();
  }
  var To = si.ReactCurrentBatchConfig,
    fc = !0;
  function aS(t, e, r, n) {
    var i = ve,
      s = To.transition;
    To.transition = null;
    try {
      (ve = 1), yp(t, e, r, n);
    } finally {
      (ve = i), (To.transition = s);
    }
  }
  function lS(t, e, r, n) {
    var i = ve,
      s = To.transition;
    To.transition = null;
    try {
      (ve = 4), yp(t, e, r, n);
    } finally {
      (ve = i), (To.transition = s);
    }
  }
  function yp(t, e, r, n) {
    if (fc) {
      var i = Vd(t, e, r, n);
      if (i === null) qh(t, e, n, pc, r), Bm(t, n);
      else if (sS(i, t, e, r, n)) n.stopPropagation();
      else if ((Bm(t, n), e & 4 && -1 < iS.indexOf(t))) {
        for (; i !== null; ) {
          var s = Kl(i);
          if (
            (s !== null && ly(s),
            (s = Vd(t, e, r, n)),
            s === null && qh(t, e, n, pc, r),
            s === i)
          )
            break;
          i = s;
        }
        i !== null && n.stopPropagation();
      } else qh(t, e, n, null, r);
    }
  }
  var pc = null;
  function Vd(t, e, r, n) {
    if (((pc = null), (t = pp(n)), (t = ms(t)), t !== null))
      if (((e = Bs(t)), e === null)) t = null;
      else if (((r = e.tag), r === 13)) {
        if (((t = ey(e)), t !== null)) return t;
        t = null;
      } else if (r === 3) {
        if (e.stateNode.current.memoizedState.isDehydrated)
          return e.tag === 3 ? e.stateNode.containerInfo : null;
        t = null;
      } else e !== t && (t = null);
    return (pc = t), null;
  }
  function fy(t) {
    switch (t) {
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
        switch (Y1()) {
          case mp:
            return 1;
          case iy:
            return 4;
          case hc:
          case X1:
            return 16;
          case sy:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var ki = null,
    _p = null,
    Fu = null;
  function py() {
    if (Fu) return Fu;
    var t,
      e = _p,
      r = e.length,
      n,
      i = "value" in ki ? ki.value : ki.textContent,
      s = i.length;
    for (t = 0; t < r && e[t] === i[t]; t++);
    var o = r - t;
    for (n = 1; n <= o && e[r - n] === i[s - n]; n++);
    return (Fu = i.slice(t, 1 < n ? 1 - n : void 0));
  }
  function Bu(t) {
    var e = t.keyCode;
    return (
      "charCode" in t
        ? ((t = t.charCode), t === 0 && e === 13 && (t = 13))
        : (t = e),
      t === 10 && (t = 13),
      32 <= t || t === 13 ? t : 0
    );
  }
  function au() {
    return !0;
  }
  function Hm() {
    return !1;
  }
  function jr(t) {
    function e(r, n, i, s, o) {
      (this._reactName = r),
        (this._targetInst = i),
        (this.type = n),
        (this.nativeEvent = s),
        (this.target = o),
        (this.currentTarget = null);
      for (var a in t)
        t.hasOwnProperty(a) && ((r = t[a]), (this[a] = r ? r(s) : s[a]));
      return (
        (this.isDefaultPrevented = (
          s.defaultPrevented != null ? s.defaultPrevented : s.returnValue === !1
        )
          ? au
          : Hm),
        (this.isPropagationStopped = Hm),
        this
      );
    }
    return (
      Me(e.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var r = this.nativeEvent;
          r &&
            (r.preventDefault
              ? r.preventDefault()
              : typeof r.returnValue != "unknown" && (r.returnValue = !1),
            (this.isDefaultPrevented = au));
        },
        stopPropagation: function () {
          var r = this.nativeEvent;
          r &&
            (r.stopPropagation
              ? r.stopPropagation()
              : typeof r.cancelBubble != "unknown" && (r.cancelBubble = !0),
            (this.isPropagationStopped = au));
        },
        persist: function () {},
        isPersistent: au,
      }),
      e
    );
  }
  var ra = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (t) {
        return t.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    wp = jr(ra),
    ql = Me({}, ra, { view: 0, detail: 0 }),
    uS = jr(ql),
    Mh,
    $h,
    ma,
    rh = Me({}, ql, {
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
      getModifierState: xp,
      button: 0,
      buttons: 0,
      relatedTarget: function (t) {
        return t.relatedTarget === void 0
          ? t.fromElement === t.srcElement
            ? t.toElement
            : t.fromElement
          : t.relatedTarget;
      },
      movementX: function (t) {
        return "movementX" in t
          ? t.movementX
          : (t !== ma &&
              (ma && t.type === "mousemove"
                ? ((Mh = t.screenX - ma.screenX), ($h = t.screenY - ma.screenY))
                : ($h = Mh = 0),
              (ma = t)),
            Mh);
      },
      movementY: function (t) {
        return "movementY" in t ? t.movementY : $h;
      },
    }),
    Vm = jr(rh),
    cS = Me({}, rh, { dataTransfer: 0 }),
    hS = jr(cS),
    dS = Me({}, ql, { relatedTarget: 0 }),
    Uh = jr(dS),
    fS = Me({}, ra, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    pS = jr(fS),
    mS = Me({}, ra, {
      clipboardData: function (t) {
        return "clipboardData" in t ? t.clipboardData : window.clipboardData;
      },
    }),
    gS = jr(mS),
    vS = Me({}, ra, { data: 0 }),
    qm = jr(vS),
    yS = {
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
    _S = {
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
    wS = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function xS(t) {
    var e = this.nativeEvent;
    return e.getModifierState
      ? e.getModifierState(t)
      : (t = wS[t])
        ? !!e[t]
        : !1;
  }
  function xp() {
    return xS;
  }
  var SS = Me({}, ql, {
      key: function (t) {
        if (t.key) {
          var e = yS[t.key] || t.key;
          if (e !== "Unidentified") return e;
        }
        return t.type === "keypress"
          ? ((t = Bu(t)), t === 13 ? "Enter" : String.fromCharCode(t))
          : t.type === "keydown" || t.type === "keyup"
            ? _S[t.keyCode] || "Unidentified"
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
      getModifierState: xp,
      charCode: function (t) {
        return t.type === "keypress" ? Bu(t) : 0;
      },
      keyCode: function (t) {
        return t.type === "keydown" || t.type === "keyup" ? t.keyCode : 0;
      },
      which: function (t) {
        return t.type === "keypress"
          ? Bu(t)
          : t.type === "keydown" || t.type === "keyup"
            ? t.keyCode
            : 0;
      },
    }),
    kS = jr(SS),
    bS = Me({}, rh, {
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
    Km = jr(bS),
    ES = Me({}, ql, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: xp,
    }),
    TS = jr(ES),
    CS = Me({}, ra, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    RS = jr(CS),
    PS = Me({}, rh, {
      deltaX: function (t) {
        return "deltaX" in t
          ? t.deltaX
          : "wheelDeltaX" in t
            ? -t.wheelDeltaX
            : 0;
      },
      deltaY: function (t) {
        return "deltaY" in t
          ? t.deltaY
          : "wheelDeltaY" in t
            ? -t.wheelDeltaY
            : "wheelDelta" in t
              ? -t.wheelDelta
              : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    OS = jr(PS),
    AS = [9, 13, 27, 32],
    Sp = Zn && "CompositionEvent" in window,
    Ua = null;
  Zn && "documentMode" in document && (Ua = document.documentMode);
  var jS = Zn && "TextEvent" in window && !Ua,
    my = Zn && (!Sp || (Ua && 8 < Ua && 11 >= Ua)),
    Gm = " ",
    Ym = !1;
  function gy(t, e) {
    switch (t) {
      case "keyup":
        return AS.indexOf(e.keyCode) !== -1;
      case "keydown":
        return e.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function vy(t) {
    return (t = t.detail), typeof t == "object" && "data" in t ? t.data : null;
  }
  var uo = !1;
  function NS(t, e) {
    switch (t) {
      case "compositionend":
        return vy(e);
      case "keypress":
        return e.which !== 32 ? null : ((Ym = !0), Gm);
      case "textInput":
        return (t = e.data), t === Gm && Ym ? null : t;
      default:
        return null;
    }
  }
  function IS(t, e) {
    if (uo)
      return t === "compositionend" || (!Sp && gy(t, e))
        ? ((t = py()), (Fu = _p = ki = null), (uo = !1), t)
        : null;
    switch (t) {
      case "paste":
        return null;
      case "keypress":
        if (!(e.ctrlKey || e.altKey || e.metaKey) || (e.ctrlKey && e.altKey)) {
          if (e.char && 1 < e.char.length) return e.char;
          if (e.which) return String.fromCharCode(e.which);
        }
        return null;
      case "compositionend":
        return my && e.locale !== "ko" ? null : e.data;
      default:
        return null;
    }
  }
  var LS = {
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
  function Xm(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return e === "input" ? !!LS[t.type] : e === "textarea";
  }
  function yy(t, e, r, n) {
    Yv(n),
      (e = mc(e, "onChange")),
      0 < e.length &&
        ((r = new wp("onChange", "change", null, r, n)),
        t.push({ event: r, listeners: e }));
  }
  var za = null,
    hl = null;
  function DS(t) {
    Py(t, 0);
  }
  function nh(t) {
    var e = fo(t);
    if (Bv(e)) return t;
  }
  function MS(t, e) {
    if (t === "change") return e;
  }
  var _y = !1;
  if (Zn) {
    var zh;
    if (Zn) {
      var Fh = "oninput" in document;
      if (!Fh) {
        var Jm = document.createElement("div");
        Jm.setAttribute("oninput", "return;"),
          (Fh = typeof Jm.oninput == "function");
      }
      zh = Fh;
    } else zh = !1;
    _y = zh && (!document.documentMode || 9 < document.documentMode);
  }
  function Qm() {
    za && (za.detachEvent("onpropertychange", wy), (hl = za = null));
  }
  function wy(t) {
    if (t.propertyName === "value" && nh(hl)) {
      var e = [];
      yy(e, hl, t, pp(t)), Zv(DS, e);
    }
  }
  function $S(t, e, r) {
    t === "focusin"
      ? (Qm(), (za = e), (hl = r), za.attachEvent("onpropertychange", wy))
      : t === "focusout" && Qm();
  }
  function US(t) {
    if (t === "selectionchange" || t === "keyup" || t === "keydown")
      return nh(hl);
  }
  function zS(t, e) {
    if (t === "click") return nh(e);
  }
  function FS(t, e) {
    if (t === "input" || t === "change") return nh(e);
  }
  function BS(t, e) {
    return (t === e && (t !== 0 || 1 / t === 1 / e)) || (t !== t && e !== e);
  }
  var dn = typeof Object.is == "function" ? Object.is : BS;
  function dl(t, e) {
    if (dn(t, e)) return !0;
    if (
      typeof t != "object" ||
      t === null ||
      typeof e != "object" ||
      e === null
    )
      return !1;
    var r = Object.keys(t),
      n = Object.keys(e);
    if (r.length !== n.length) return !1;
    for (n = 0; n < r.length; n++) {
      var i = r[n];
      if (!Cd.call(e, i) || !dn(t[i], e[i])) return !1;
    }
    return !0;
  }
  function Zm(t) {
    for (; t && t.firstChild; ) t = t.firstChild;
    return t;
  }
  function eg(t, e) {
    var r = Zm(t);
    t = 0;
    for (var n; r; ) {
      if (r.nodeType === 3) {
        if (((n = t + r.textContent.length), t <= e && n >= e))
          return { node: r, offset: e - t };
        t = n;
      }
      e: {
        for (; r; ) {
          if (r.nextSibling) {
            r = r.nextSibling;
            break e;
          }
          r = r.parentNode;
        }
        r = void 0;
      }
      r = Zm(r);
    }
  }
  function xy(t, e) {
    return t && e
      ? t === e
        ? !0
        : t && t.nodeType === 3
          ? !1
          : e && e.nodeType === 3
            ? xy(t, e.parentNode)
            : "contains" in t
              ? t.contains(e)
              : t.compareDocumentPosition
                ? !!(t.compareDocumentPosition(e) & 16)
                : !1
      : !1;
  }
  function Sy() {
    for (var t = window, e = lc(); e instanceof t.HTMLIFrameElement; ) {
      try {
        var r = typeof e.contentWindow.location.href == "string";
      } catch {
        r = !1;
      }
      if (r) t = e.contentWindow;
      else break;
      e = lc(t.document);
    }
    return e;
  }
  function kp(t) {
    var e = t && t.nodeName && t.nodeName.toLowerCase();
    return (
      e &&
      ((e === "input" &&
        (t.type === "text" ||
          t.type === "search" ||
          t.type === "tel" ||
          t.type === "url" ||
          t.type === "password")) ||
        e === "textarea" ||
        t.contentEditable === "true")
    );
  }
  function WS(t) {
    var e = Sy(),
      r = t.focusedElem,
      n = t.selectionRange;
    if (
      e !== r &&
      r &&
      r.ownerDocument &&
      xy(r.ownerDocument.documentElement, r)
    ) {
      if (n !== null && kp(r)) {
        if (
          ((e = n.start),
          (t = n.end),
          t === void 0 && (t = e),
          "selectionStart" in r)
        )
          (r.selectionStart = e),
            (r.selectionEnd = Math.min(t, r.value.length));
        else if (
          ((t = ((e = r.ownerDocument || document) && e.defaultView) || window),
          t.getSelection)
        ) {
          t = t.getSelection();
          var i = r.textContent.length,
            s = Math.min(n.start, i);
          (n = n.end === void 0 ? s : Math.min(n.end, i)),
            !t.extend && s > n && ((i = n), (n = s), (s = i)),
            (i = eg(r, s));
          var o = eg(r, n);
          i &&
            o &&
            (t.rangeCount !== 1 ||
              t.anchorNode !== i.node ||
              t.anchorOffset !== i.offset ||
              t.focusNode !== o.node ||
              t.focusOffset !== o.offset) &&
            ((e = e.createRange()),
            e.setStart(i.node, i.offset),
            t.removeAllRanges(),
            s > n
              ? (t.addRange(e), t.extend(o.node, o.offset))
              : (e.setEnd(o.node, o.offset), t.addRange(e)));
        }
      }
      for (e = [], t = r; (t = t.parentNode); )
        t.nodeType === 1 &&
          e.push({ element: t, left: t.scrollLeft, top: t.scrollTop });
      for (typeof r.focus == "function" && r.focus(), r = 0; r < e.length; r++)
        (t = e[r]),
          (t.element.scrollLeft = t.left),
          (t.element.scrollTop = t.top);
    }
  }
  var HS = Zn && "documentMode" in document && 11 >= document.documentMode,
    co = null,
    qd = null,
    Fa = null,
    Kd = !1;
  function tg(t, e, r) {
    var n =
      r.window === r ? r.document : r.nodeType === 9 ? r : r.ownerDocument;
    Kd ||
      co == null ||
      co !== lc(n) ||
      ((n = co),
      "selectionStart" in n && kp(n)
        ? (n = { start: n.selectionStart, end: n.selectionEnd })
        : ((n = (
            (n.ownerDocument && n.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (n = {
            anchorNode: n.anchorNode,
            anchorOffset: n.anchorOffset,
            focusNode: n.focusNode,
            focusOffset: n.focusOffset,
          })),
      (Fa && dl(Fa, n)) ||
        ((Fa = n),
        (n = mc(qd, "onSelect")),
        0 < n.length &&
          ((e = new wp("onSelect", "select", null, e, r)),
          t.push({ event: e, listeners: n }),
          (e.target = co))));
  }
  function lu(t, e) {
    var r = {};
    return (
      (r[t.toLowerCase()] = e.toLowerCase()),
      (r["Webkit" + t] = "webkit" + e),
      (r["Moz" + t] = "moz" + e),
      r
    );
  }
  var ho = {
      animationend: lu("Animation", "AnimationEnd"),
      animationiteration: lu("Animation", "AnimationIteration"),
      animationstart: lu("Animation", "AnimationStart"),
      transitionend: lu("Transition", "TransitionEnd"),
    },
    Bh = {},
    ky = {};
  Zn &&
    ((ky = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete ho.animationend.animation,
      delete ho.animationiteration.animation,
      delete ho.animationstart.animation),
    "TransitionEvent" in window || delete ho.transitionend.transition);
  function ih(t) {
    if (Bh[t]) return Bh[t];
    if (!ho[t]) return t;
    var e = ho[t],
      r;
    for (r in e) if (e.hasOwnProperty(r) && r in ky) return (Bh[t] = e[r]);
    return t;
  }
  var by = ih("animationend"),
    Ey = ih("animationiteration"),
    Ty = ih("animationstart"),
    Cy = ih("transitionend"),
    Ry = new Map(),
    rg =
      "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " ",
      );
  function Yi(t, e) {
    Ry.set(t, e), Fs(e, [t]);
  }
  for (var Wh = 0; Wh < rg.length; Wh++) {
    var Hh = rg[Wh],
      VS = Hh.toLowerCase(),
      qS = Hh[0].toUpperCase() + Hh.slice(1);
    Yi(VS, "on" + qS);
  }
  Yi(by, "onAnimationEnd");
  Yi(Ey, "onAnimationIteration");
  Yi(Ty, "onAnimationStart");
  Yi("dblclick", "onDoubleClick");
  Yi("focusin", "onFocus");
  Yi("focusout", "onBlur");
  Yi(Cy, "onTransitionEnd");
  Uo("onMouseEnter", ["mouseout", "mouseover"]);
  Uo("onMouseLeave", ["mouseout", "mouseover"]);
  Uo("onPointerEnter", ["pointerout", "pointerover"]);
  Uo("onPointerLeave", ["pointerout", "pointerover"]);
  Fs(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(
      " ",
    ),
  );
  Fs(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " ",
    ),
  );
  Fs("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
  Fs(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" "),
  );
  Fs(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" "),
  );
  Fs(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" "),
  );
  var Ta =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " ",
      ),
    KS = new Set(
      "cancel close invalid load scroll toggle".split(" ").concat(Ta),
    );
  function ng(t, e, r) {
    var n = t.type || "unknown-event";
    (t.currentTarget = r), V1(n, e, void 0, t), (t.currentTarget = null);
  }
  function Py(t, e) {
    e = (e & 4) !== 0;
    for (var r = 0; r < t.length; r++) {
      var n = t[r],
        i = n.event;
      n = n.listeners;
      e: {
        var s = void 0;
        if (e)
          for (var o = n.length - 1; 0 <= o; o--) {
            var a = n[o],
              l = a.instance,
              u = a.currentTarget;
            if (((a = a.listener), l !== s && i.isPropagationStopped()))
              break e;
            ng(i, a, u), (s = l);
          }
        else
          for (o = 0; o < n.length; o++) {
            if (
              ((a = n[o]),
              (l = a.instance),
              (u = a.currentTarget),
              (a = a.listener),
              l !== s && i.isPropagationStopped())
            )
              break e;
            ng(i, a, u), (s = l);
          }
      }
    }
    if (cc) throw ((t = Bd), (cc = !1), (Bd = null), t);
  }
  function be(t, e) {
    var r = e[Qd];
    r === void 0 && (r = e[Qd] = new Set());
    var n = t + "__bubble";
    r.has(n) || (Oy(e, t, 2, !1), r.add(n));
  }
  function Vh(t, e, r) {
    var n = 0;
    e && (n |= 4), Oy(r, t, n, e);
  }
  var uu = "_reactListening" + Math.random().toString(36).slice(2);
  function fl(t) {
    if (!t[uu]) {
      (t[uu] = !0),
        Mv.forEach(function (r) {
          r !== "selectionchange" && (KS.has(r) || Vh(r, !1, t), Vh(r, !0, t));
        });
      var e = t.nodeType === 9 ? t : t.ownerDocument;
      e === null || e[uu] || ((e[uu] = !0), Vh("selectionchange", !1, e));
    }
  }
  function Oy(t, e, r, n) {
    switch (fy(e)) {
      case 1:
        var i = aS;
        break;
      case 4:
        i = lS;
        break;
      default:
        i = yp;
    }
    (r = i.bind(null, e, r, t)),
      (i = void 0),
      !Fd ||
        (e !== "touchstart" && e !== "touchmove" && e !== "wheel") ||
        (i = !0),
      n
        ? i !== void 0
          ? t.addEventListener(e, r, { capture: !0, passive: i })
          : t.addEventListener(e, r, !0)
        : i !== void 0
          ? t.addEventListener(e, r, { passive: i })
          : t.addEventListener(e, r, !1);
  }
  function qh(t, e, r, n, i) {
    var s = n;
    if (!(e & 1) && !(e & 2) && n !== null)
      e: for (;;) {
        if (n === null) return;
        var o = n.tag;
        if (o === 3 || o === 4) {
          var a = n.stateNode.containerInfo;
          if (a === i || (a.nodeType === 8 && a.parentNode === i)) break;
          if (o === 4)
            for (o = n.return; o !== null; ) {
              var l = o.tag;
              if (
                (l === 3 || l === 4) &&
                ((l = o.stateNode.containerInfo),
                l === i || (l.nodeType === 8 && l.parentNode === i))
              )
                return;
              o = o.return;
            }
          for (; a !== null; ) {
            if (((o = ms(a)), o === null)) return;
            if (((l = o.tag), l === 5 || l === 6)) {
              n = s = o;
              continue e;
            }
            a = a.parentNode;
          }
        }
        n = n.return;
      }
    Zv(function () {
      var u = s,
        c = pp(r),
        h = [];
      e: {
        var d = Ry.get(t);
        if (d !== void 0) {
          var f = wp,
            m = t;
          switch (t) {
            case "keypress":
              if (Bu(r) === 0) break e;
            case "keydown":
            case "keyup":
              f = kS;
              break;
            case "focusin":
              (m = "focus"), (f = Uh);
              break;
            case "focusout":
              (m = "blur"), (f = Uh);
              break;
            case "beforeblur":
            case "afterblur":
              f = Uh;
              break;
            case "click":
              if (r.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              f = Vm;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              f = hS;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              f = TS;
              break;
            case by:
            case Ey:
            case Ty:
              f = pS;
              break;
            case Cy:
              f = RS;
              break;
            case "scroll":
              f = uS;
              break;
            case "wheel":
              f = OS;
              break;
            case "copy":
            case "cut":
            case "paste":
              f = gS;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              f = Km;
          }
          var g = (e & 4) !== 0,
            _ = !g && t === "scroll",
            v = g ? (d !== null ? d + "Capture" : null) : d;
          g = [];
          for (var p = u, y; p !== null; ) {
            y = p;
            var x = y.stateNode;
            if (
              (y.tag === 5 &&
                x !== null &&
                ((y = x),
                v !== null &&
                  ((x = al(p, v)), x != null && g.push(pl(p, x, y)))),
              _)
            )
              break;
            p = p.return;
          }
          0 < g.length &&
            ((d = new f(d, m, null, r, c)), h.push({ event: d, listeners: g }));
        }
      }
      if (!(e & 7)) {
        e: {
          if (
            ((d = t === "mouseover" || t === "pointerover"),
            (f = t === "mouseout" || t === "pointerout"),
            d &&
              r !== Ud &&
              (m = r.relatedTarget || r.fromElement) &&
              (ms(m) || m[ei]))
          )
            break e;
          if (
            (f || d) &&
            ((d =
              c.window === c
                ? c
                : (d = c.ownerDocument)
                  ? d.defaultView || d.parentWindow
                  : window),
            f
              ? ((m = r.relatedTarget || r.toElement),
                (f = u),
                (m = m ? ms(m) : null),
                m !== null &&
                  ((_ = Bs(m)), m !== _ || (m.tag !== 5 && m.tag !== 6)) &&
                  (m = null))
              : ((f = null), (m = u)),
            f !== m)
          ) {
            if (
              ((g = Vm),
              (x = "onMouseLeave"),
              (v = "onMouseEnter"),
              (p = "mouse"),
              (t === "pointerout" || t === "pointerover") &&
                ((g = Km),
                (x = "onPointerLeave"),
                (v = "onPointerEnter"),
                (p = "pointer")),
              (_ = f == null ? d : fo(f)),
              (y = m == null ? d : fo(m)),
              (d = new g(x, p + "leave", f, r, c)),
              (d.target = _),
              (d.relatedTarget = y),
              (x = null),
              ms(c) === u &&
                ((g = new g(v, p + "enter", m, r, c)),
                (g.target = y),
                (g.relatedTarget = _),
                (x = g)),
              (_ = x),
              f && m)
            )
              t: {
                for (g = f, v = m, p = 0, y = g; y; y = Gs(y)) p++;
                for (y = 0, x = v; x; x = Gs(x)) y++;
                for (; 0 < p - y; ) (g = Gs(g)), p--;
                for (; 0 < y - p; ) (v = Gs(v)), y--;
                for (; p--; ) {
                  if (g === v || (v !== null && g === v.alternate)) break t;
                  (g = Gs(g)), (v = Gs(v));
                }
                g = null;
              }
            else g = null;
            f !== null && ig(h, d, f, g, !1),
              m !== null && _ !== null && ig(h, _, m, g, !0);
          }
        }
        e: {
          if (
            ((d = u ? fo(u) : window),
            (f = d.nodeName && d.nodeName.toLowerCase()),
            f === "select" || (f === "input" && d.type === "file"))
          )
            var S = MS;
          else if (Xm(d))
            if (_y) S = FS;
            else {
              S = US;
              var E = $S;
            }
          else
            (f = d.nodeName) &&
              f.toLowerCase() === "input" &&
              (d.type === "checkbox" || d.type === "radio") &&
              (S = zS);
          if (S && (S = S(t, u))) {
            yy(h, S, r, c);
            break e;
          }
          E && E(t, d, u),
            t === "focusout" &&
              (E = d._wrapperState) &&
              E.controlled &&
              d.type === "number" &&
              Id(d, "number", d.value);
        }
        switch (((E = u ? fo(u) : window), t)) {
          case "focusin":
            (Xm(E) || E.contentEditable === "true") &&
              ((co = E), (qd = u), (Fa = null));
            break;
          case "focusout":
            Fa = qd = co = null;
            break;
          case "mousedown":
            Kd = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            (Kd = !1), tg(h, r, c);
            break;
          case "selectionchange":
            if (HS) break;
          case "keydown":
          case "keyup":
            tg(h, r, c);
        }
        var k;
        if (Sp)
          e: {
            switch (t) {
              case "compositionstart":
                var C = "onCompositionStart";
                break e;
              case "compositionend":
                C = "onCompositionEnd";
                break e;
              case "compositionupdate":
                C = "onCompositionUpdate";
                break e;
            }
            C = void 0;
          }
        else
          uo
            ? gy(t, r) && (C = "onCompositionEnd")
            : t === "keydown" &&
              r.keyCode === 229 &&
              (C = "onCompositionStart");
        C &&
          (my &&
            r.locale !== "ko" &&
            (uo || C !== "onCompositionStart"
              ? C === "onCompositionEnd" && uo && (k = py())
              : ((ki = c),
                (_p = "value" in ki ? ki.value : ki.textContent),
                (uo = !0))),
          (E = mc(u, C)),
          0 < E.length &&
            ((C = new qm(C, t, null, r, c)),
            h.push({ event: C, listeners: E }),
            k ? (C.data = k) : ((k = vy(r)), k !== null && (C.data = k)))),
          (k = jS ? NS(t, r) : IS(t, r)) &&
            ((u = mc(u, "onBeforeInput")),
            0 < u.length &&
              ((c = new qm("onBeforeInput", "beforeinput", null, r, c)),
              h.push({ event: c, listeners: u }),
              (c.data = k)));
      }
      Py(h, e);
    });
  }
  function pl(t, e, r) {
    return { instance: t, listener: e, currentTarget: r };
  }
  function mc(t, e) {
    for (var r = e + "Capture", n = []; t !== null; ) {
      var i = t,
        s = i.stateNode;
      i.tag === 5 &&
        s !== null &&
        ((i = s),
        (s = al(t, r)),
        s != null && n.unshift(pl(t, s, i)),
        (s = al(t, e)),
        s != null && n.push(pl(t, s, i))),
        (t = t.return);
    }
    return n;
  }
  function Gs(t) {
    if (t === null) return null;
    do t = t.return;
    while (t && t.tag !== 5);
    return t || null;
  }
  function ig(t, e, r, n, i) {
    for (var s = e._reactName, o = []; r !== null && r !== n; ) {
      var a = r,
        l = a.alternate,
        u = a.stateNode;
      if (l !== null && l === n) break;
      a.tag === 5 &&
        u !== null &&
        ((a = u),
        i
          ? ((l = al(r, s)), l != null && o.unshift(pl(r, l, a)))
          : i || ((l = al(r, s)), l != null && o.push(pl(r, l, a)))),
        (r = r.return);
    }
    o.length !== 0 && t.push({ event: e, listeners: o });
  }
  var GS = /\r\n?/g,
    YS = /\u0000|\uFFFD/g;
  function sg(t) {
    return (typeof t == "string" ? t : "" + t)
      .replace(
        GS,
        `
`,
      )
      .replace(YS, "");
  }
  function cu(t, e, r) {
    if (((e = sg(e)), sg(t) !== e && r)) throw Error(j(425));
  }
  function gc() {}
  var Gd = null,
    Yd = null;
  function Xd(t, e) {
    return (
      t === "textarea" ||
      t === "noscript" ||
      typeof e.children == "string" ||
      typeof e.children == "number" ||
      (typeof e.dangerouslySetInnerHTML == "object" &&
        e.dangerouslySetInnerHTML !== null &&
        e.dangerouslySetInnerHTML.__html != null)
    );
  }
  var Jd = typeof setTimeout == "function" ? setTimeout : void 0,
    XS = typeof clearTimeout == "function" ? clearTimeout : void 0,
    og = typeof Promise == "function" ? Promise : void 0,
    JS =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof og < "u"
          ? function (t) {
              return og.resolve(null).then(t).catch(QS);
            }
          : Jd;
  function QS(t) {
    setTimeout(function () {
      throw t;
    });
  }
  function Kh(t, e) {
    var r = e,
      n = 0;
    do {
      var i = r.nextSibling;
      if ((t.removeChild(r), i && i.nodeType === 8))
        if (((r = i.data), r === "/$")) {
          if (n === 0) {
            t.removeChild(i), cl(e);
            return;
          }
          n--;
        } else (r !== "$" && r !== "$?" && r !== "$!") || n++;
      r = i;
    } while (r);
    cl(e);
  }
  function Ii(t) {
    for (; t != null; t = t.nextSibling) {
      var e = t.nodeType;
      if (e === 1 || e === 3) break;
      if (e === 8) {
        if (((e = t.data), e === "$" || e === "$!" || e === "$?")) break;
        if (e === "/$") return null;
      }
    }
    return t;
  }
  function ag(t) {
    t = t.previousSibling;
    for (var e = 0; t; ) {
      if (t.nodeType === 8) {
        var r = t.data;
        if (r === "$" || r === "$!" || r === "$?") {
          if (e === 0) return t;
          e--;
        } else r === "/$" && e++;
      }
      t = t.previousSibling;
    }
    return null;
  }
  var na = Math.random().toString(36).slice(2),
    Sn = "__reactFiber$" + na,
    ml = "__reactProps$" + na,
    ei = "__reactContainer$" + na,
    Qd = "__reactEvents$" + na,
    ZS = "__reactListeners$" + na,
    ek = "__reactHandles$" + na;
  function ms(t) {
    var e = t[Sn];
    if (e) return e;
    for (var r = t.parentNode; r; ) {
      if ((e = r[ei] || r[Sn])) {
        if (
          ((r = e.alternate),
          e.child !== null || (r !== null && r.child !== null))
        )
          for (t = ag(t); t !== null; ) {
            if ((r = t[Sn])) return r;
            t = ag(t);
          }
        return e;
      }
      (t = r), (r = t.parentNode);
    }
    return null;
  }
  function Kl(t) {
    return (
      (t = t[Sn] || t[ei]),
      !t || (t.tag !== 5 && t.tag !== 6 && t.tag !== 13 && t.tag !== 3)
        ? null
        : t
    );
  }
  function fo(t) {
    if (t.tag === 5 || t.tag === 6) return t.stateNode;
    throw Error(j(33));
  }
  function sh(t) {
    return t[ml] || null;
  }
  var Zd = [],
    po = -1;
  function Xi(t) {
    return { current: t };
  }
  function Ee(t) {
    0 > po || ((t.current = Zd[po]), (Zd[po] = null), po--);
  }
  function Se(t, e) {
    po++, (Zd[po] = t.current), (t.current = e);
  }
  var Hi = {},
    Dt = Xi(Hi),
    nr = Xi(!1),
    js = Hi;
  function zo(t, e) {
    var r = t.type.contextTypes;
    if (!r) return Hi;
    var n = t.stateNode;
    if (n && n.__reactInternalMemoizedUnmaskedChildContext === e)
      return n.__reactInternalMemoizedMaskedChildContext;
    var i = {},
      s;
    for (s in r) i[s] = e[s];
    return (
      n &&
        ((t = t.stateNode),
        (t.__reactInternalMemoizedUnmaskedChildContext = e),
        (t.__reactInternalMemoizedMaskedChildContext = i)),
      i
    );
  }
  function ir(t) {
    return (t = t.childContextTypes), t != null;
  }
  function vc() {
    Ee(nr), Ee(Dt);
  }
  function lg(t, e, r) {
    if (Dt.current !== Hi) throw Error(j(168));
    Se(Dt, e), Se(nr, r);
  }
  function Ay(t, e, r) {
    var n = t.stateNode;
    if (((e = e.childContextTypes), typeof n.getChildContext != "function"))
      return r;
    n = n.getChildContext();
    for (var i in n) if (!(i in e)) throw Error(j(108, $1(t) || "Unknown", i));
    return Me({}, r, n);
  }
  function yc(t) {
    return (
      (t =
        ((t = t.stateNode) && t.__reactInternalMemoizedMergedChildContext) ||
        Hi),
      (js = Dt.current),
      Se(Dt, t),
      Se(nr, nr.current),
      !0
    );
  }
  function ug(t, e, r) {
    var n = t.stateNode;
    if (!n) throw Error(j(169));
    r
      ? ((t = Ay(t, e, js)),
        (n.__reactInternalMemoizedMergedChildContext = t),
        Ee(nr),
        Ee(Dt),
        Se(Dt, t))
      : Ee(nr),
      Se(nr, r);
  }
  var Hn = null,
    oh = !1,
    Gh = !1;
  function jy(t) {
    Hn === null ? (Hn = [t]) : Hn.push(t);
  }
  function tk(t) {
    (oh = !0), jy(t);
  }
  function Ji() {
    if (!Gh && Hn !== null) {
      Gh = !0;
      var t = 0,
        e = ve;
      try {
        var r = Hn;
        for (ve = 1; t < r.length; t++) {
          var n = r[t];
          do n = n(!0);
          while (n !== null);
        }
        (Hn = null), (oh = !1);
      } catch (i) {
        throw (Hn !== null && (Hn = Hn.slice(t + 1)), ny(mp, Ji), i);
      } finally {
        (ve = e), (Gh = !1);
      }
    }
    return null;
  }
  var mo = [],
    go = 0,
    _c = null,
    wc = 0,
    Mr = [],
    $r = 0,
    Ns = null,
    Gn = 1,
    Yn = "";
  function ls(t, e) {
    (mo[go++] = wc), (mo[go++] = _c), (_c = t), (wc = e);
  }
  function Ny(t, e, r) {
    (Mr[$r++] = Gn), (Mr[$r++] = Yn), (Mr[$r++] = Ns), (Ns = t);
    var n = Gn;
    t = Yn;
    var i = 32 - cn(n) - 1;
    (n &= ~(1 << i)), (r += 1);
    var s = 32 - cn(e) + i;
    if (30 < s) {
      var o = i - (i % 5);
      (s = (n & ((1 << o) - 1)).toString(32)),
        (n >>= o),
        (i -= o),
        (Gn = (1 << (32 - cn(e) + i)) | (r << i) | n),
        (Yn = s + t);
    } else (Gn = (1 << s) | (r << i) | n), (Yn = t);
  }
  function bp(t) {
    t.return !== null && (ls(t, 1), Ny(t, 1, 0));
  }
  function Ep(t) {
    for (; t === _c; )
      (_c = mo[--go]), (mo[go] = null), (wc = mo[--go]), (mo[go] = null);
    for (; t === Ns; )
      (Ns = Mr[--$r]),
        (Mr[$r] = null),
        (Yn = Mr[--$r]),
        (Mr[$r] = null),
        (Gn = Mr[--$r]),
        (Mr[$r] = null);
  }
  var Tr = null,
    Sr = null,
    Re = !1,
    ln = null;
  function Iy(t, e) {
    var r = Br(5, null, null, 0);
    (r.elementType = "DELETED"),
      (r.stateNode = e),
      (r.return = t),
      (e = t.deletions),
      e === null ? ((t.deletions = [r]), (t.flags |= 16)) : e.push(r);
  }
  function cg(t, e) {
    switch (t.tag) {
      case 5:
        var r = t.type;
        return (
          (e =
            e.nodeType !== 1 || r.toLowerCase() !== e.nodeName.toLowerCase()
              ? null
              : e),
          e !== null
            ? ((t.stateNode = e), (Tr = t), (Sr = Ii(e.firstChild)), !0)
            : !1
        );
      case 6:
        return (
          (e = t.pendingProps === "" || e.nodeType !== 3 ? null : e),
          e !== null ? ((t.stateNode = e), (Tr = t), (Sr = null), !0) : !1
        );
      case 13:
        return (
          (e = e.nodeType !== 8 ? null : e),
          e !== null
            ? ((r = Ns !== null ? { id: Gn, overflow: Yn } : null),
              (t.memoizedState = {
                dehydrated: e,
                treeContext: r,
                retryLane: 1073741824,
              }),
              (r = Br(18, null, null, 0)),
              (r.stateNode = e),
              (r.return = t),
              (t.child = r),
              (Tr = t),
              (Sr = null),
              !0)
            : !1
        );
      default:
        return !1;
    }
  }
  function ef(t) {
    return (t.mode & 1) !== 0 && (t.flags & 128) === 0;
  }
  function tf(t) {
    if (Re) {
      var e = Sr;
      if (e) {
        var r = e;
        if (!cg(t, e)) {
          if (ef(t)) throw Error(j(418));
          e = Ii(r.nextSibling);
          var n = Tr;
          e && cg(t, e)
            ? Iy(n, r)
            : ((t.flags = (t.flags & -4097) | 2), (Re = !1), (Tr = t));
        }
      } else {
        if (ef(t)) throw Error(j(418));
        (t.flags = (t.flags & -4097) | 2), (Re = !1), (Tr = t);
      }
    }
  }
  function hg(t) {
    for (
      t = t.return;
      t !== null && t.tag !== 5 && t.tag !== 3 && t.tag !== 13;

    )
      t = t.return;
    Tr = t;
  }
  function hu(t) {
    if (t !== Tr) return !1;
    if (!Re) return hg(t), (Re = !0), !1;
    var e;
    if (
      ((e = t.tag !== 3) &&
        !(e = t.tag !== 5) &&
        ((e = t.type),
        (e = e !== "head" && e !== "body" && !Xd(t.type, t.memoizedProps))),
      e && (e = Sr))
    ) {
      if (ef(t)) throw (Ly(), Error(j(418)));
      for (; e; ) Iy(t, e), (e = Ii(e.nextSibling));
    }
    if ((hg(t), t.tag === 13)) {
      if (((t = t.memoizedState), (t = t !== null ? t.dehydrated : null), !t))
        throw Error(j(317));
      e: {
        for (t = t.nextSibling, e = 0; t; ) {
          if (t.nodeType === 8) {
            var r = t.data;
            if (r === "/$") {
              if (e === 0) {
                Sr = Ii(t.nextSibling);
                break e;
              }
              e--;
            } else (r !== "$" && r !== "$!" && r !== "$?") || e++;
          }
          t = t.nextSibling;
        }
        Sr = null;
      }
    } else Sr = Tr ? Ii(t.stateNode.nextSibling) : null;
    return !0;
  }
  function Ly() {
    for (var t = Sr; t; ) t = Ii(t.nextSibling);
  }
  function Fo() {
    (Sr = Tr = null), (Re = !1);
  }
  function Tp(t) {
    ln === null ? (ln = [t]) : ln.push(t);
  }
  var rk = si.ReactCurrentBatchConfig;
  function ga(t, e, r) {
    if (
      ((t = r.ref),
      t !== null && typeof t != "function" && typeof t != "object")
    ) {
      if (r._owner) {
        if (((r = r._owner), r)) {
          if (r.tag !== 1) throw Error(j(309));
          var n = r.stateNode;
        }
        if (!n) throw Error(j(147, t));
        var i = n,
          s = "" + t;
        return e !== null &&
          e.ref !== null &&
          typeof e.ref == "function" &&
          e.ref._stringRef === s
          ? e.ref
          : ((e = function (o) {
              var a = i.refs;
              o === null ? delete a[s] : (a[s] = o);
            }),
            (e._stringRef = s),
            e);
      }
      if (typeof t != "string") throw Error(j(284));
      if (!r._owner) throw Error(j(290, t));
    }
    return t;
  }
  function du(t, e) {
    throw (
      ((t = Object.prototype.toString.call(e)),
      Error(
        j(
          31,
          t === "[object Object]"
            ? "object with keys {" + Object.keys(e).join(", ") + "}"
            : t,
        ),
      ))
    );
  }
  function dg(t) {
    var e = t._init;
    return e(t._payload);
  }
  function Dy(t) {
    function e(v, p) {
      if (t) {
        var y = v.deletions;
        y === null ? ((v.deletions = [p]), (v.flags |= 16)) : y.push(p);
      }
    }
    function r(v, p) {
      if (!t) return null;
      for (; p !== null; ) e(v, p), (p = p.sibling);
      return null;
    }
    function n(v, p) {
      for (v = new Map(); p !== null; )
        p.key !== null ? v.set(p.key, p) : v.set(p.index, p), (p = p.sibling);
      return v;
    }
    function i(v, p) {
      return (v = $i(v, p)), (v.index = 0), (v.sibling = null), v;
    }
    function s(v, p, y) {
      return (
        (v.index = y),
        t
          ? ((y = v.alternate),
            y !== null
              ? ((y = y.index), y < p ? ((v.flags |= 2), p) : y)
              : ((v.flags |= 2), p))
          : ((v.flags |= 1048576), p)
      );
    }
    function o(v) {
      return t && v.alternate === null && (v.flags |= 2), v;
    }
    function a(v, p, y, x) {
      return p === null || p.tag !== 6
        ? ((p = td(y, v.mode, x)), (p.return = v), p)
        : ((p = i(p, y)), (p.return = v), p);
    }
    function l(v, p, y, x) {
      var S = y.type;
      return S === lo
        ? c(v, p, y.props.children, x, y.key)
        : p !== null &&
            (p.elementType === S ||
              (typeof S == "object" &&
                S !== null &&
                S.$$typeof === vi &&
                dg(S) === p.type))
          ? ((x = i(p, y.props)), (x.ref = ga(v, p, y)), (x.return = v), x)
          : ((x = Yu(y.type, y.key, y.props, null, v.mode, x)),
            (x.ref = ga(v, p, y)),
            (x.return = v),
            x);
    }
    function u(v, p, y, x) {
      return p === null ||
        p.tag !== 4 ||
        p.stateNode.containerInfo !== y.containerInfo ||
        p.stateNode.implementation !== y.implementation
        ? ((p = rd(y, v.mode, x)), (p.return = v), p)
        : ((p = i(p, y.children || [])), (p.return = v), p);
    }
    function c(v, p, y, x, S) {
      return p === null || p.tag !== 7
        ? ((p = bs(y, v.mode, x, S)), (p.return = v), p)
        : ((p = i(p, y)), (p.return = v), p);
    }
    function h(v, p, y) {
      if ((typeof p == "string" && p !== "") || typeof p == "number")
        return (p = td("" + p, v.mode, y)), (p.return = v), p;
      if (typeof p == "object" && p !== null) {
        switch (p.$$typeof) {
          case tu:
            return (
              (y = Yu(p.type, p.key, p.props, null, v.mode, y)),
              (y.ref = ga(v, null, p)),
              (y.return = v),
              y
            );
          case ao:
            return (p = rd(p, v.mode, y)), (p.return = v), p;
          case vi:
            var x = p._init;
            return h(v, x(p._payload), y);
        }
        if (ba(p) || ha(p))
          return (p = bs(p, v.mode, y, null)), (p.return = v), p;
        du(v, p);
      }
      return null;
    }
    function d(v, p, y, x) {
      var S = p !== null ? p.key : null;
      if ((typeof y == "string" && y !== "") || typeof y == "number")
        return S !== null ? null : a(v, p, "" + y, x);
      if (typeof y == "object" && y !== null) {
        switch (y.$$typeof) {
          case tu:
            return y.key === S ? l(v, p, y, x) : null;
          case ao:
            return y.key === S ? u(v, p, y, x) : null;
          case vi:
            return (S = y._init), d(v, p, S(y._payload), x);
        }
        if (ba(y) || ha(y)) return S !== null ? null : c(v, p, y, x, null);
        du(v, y);
      }
      return null;
    }
    function f(v, p, y, x, S) {
      if ((typeof x == "string" && x !== "") || typeof x == "number")
        return (v = v.get(y) || null), a(p, v, "" + x, S);
      if (typeof x == "object" && x !== null) {
        switch (x.$$typeof) {
          case tu:
            return (
              (v = v.get(x.key === null ? y : x.key) || null), l(p, v, x, S)
            );
          case ao:
            return (
              (v = v.get(x.key === null ? y : x.key) || null), u(p, v, x, S)
            );
          case vi:
            var E = x._init;
            return f(v, p, y, E(x._payload), S);
        }
        if (ba(x) || ha(x)) return (v = v.get(y) || null), c(p, v, x, S, null);
        du(p, x);
      }
      return null;
    }
    function m(v, p, y, x) {
      for (
        var S = null, E = null, k = p, C = (p = 0), P = null;
        k !== null && C < y.length;
        C++
      ) {
        k.index > C ? ((P = k), (k = null)) : (P = k.sibling);
        var R = d(v, k, y[C], x);
        if (R === null) {
          k === null && (k = P);
          break;
        }
        t && k && R.alternate === null && e(v, k),
          (p = s(R, p, C)),
          E === null ? (S = R) : (E.sibling = R),
          (E = R),
          (k = P);
      }
      if (C === y.length) return r(v, k), Re && ls(v, C), S;
      if (k === null) {
        for (; C < y.length; C++)
          (k = h(v, y[C], x)),
            k !== null &&
              ((p = s(k, p, C)),
              E === null ? (S = k) : (E.sibling = k),
              (E = k));
        return Re && ls(v, C), S;
      }
      for (k = n(v, k); C < y.length; C++)
        (P = f(k, v, C, y[C], x)),
          P !== null &&
            (t && P.alternate !== null && k.delete(P.key === null ? C : P.key),
            (p = s(P, p, C)),
            E === null ? (S = P) : (E.sibling = P),
            (E = P));
      return (
        t &&
          k.forEach(function (F) {
            return e(v, F);
          }),
        Re && ls(v, C),
        S
      );
    }
    function g(v, p, y, x) {
      var S = ha(y);
      if (typeof S != "function") throw Error(j(150));
      if (((y = S.call(y)), y == null)) throw Error(j(151));
      for (
        var E = (S = null), k = p, C = (p = 0), P = null, R = y.next();
        k !== null && !R.done;
        C++, R = y.next()
      ) {
        k.index > C ? ((P = k), (k = null)) : (P = k.sibling);
        var F = d(v, k, R.value, x);
        if (F === null) {
          k === null && (k = P);
          break;
        }
        t && k && F.alternate === null && e(v, k),
          (p = s(F, p, C)),
          E === null ? (S = F) : (E.sibling = F),
          (E = F),
          (k = P);
      }
      if (R.done) return r(v, k), Re && ls(v, C), S;
      if (k === null) {
        for (; !R.done; C++, R = y.next())
          (R = h(v, R.value, x)),
            R !== null &&
              ((p = s(R, p, C)),
              E === null ? (S = R) : (E.sibling = R),
              (E = R));
        return Re && ls(v, C), S;
      }
      for (k = n(v, k); !R.done; C++, R = y.next())
        (R = f(k, v, C, R.value, x)),
          R !== null &&
            (t && R.alternate !== null && k.delete(R.key === null ? C : R.key),
            (p = s(R, p, C)),
            E === null ? (S = R) : (E.sibling = R),
            (E = R));
      return (
        t &&
          k.forEach(function (N) {
            return e(v, N);
          }),
        Re && ls(v, C),
        S
      );
    }
    function _(v, p, y, x) {
      if (
        (typeof y == "object" &&
          y !== null &&
          y.type === lo &&
          y.key === null &&
          (y = y.props.children),
        typeof y == "object" && y !== null)
      ) {
        switch (y.$$typeof) {
          case tu:
            e: {
              for (var S = y.key, E = p; E !== null; ) {
                if (E.key === S) {
                  if (((S = y.type), S === lo)) {
                    if (E.tag === 7) {
                      r(v, E.sibling),
                        (p = i(E, y.props.children)),
                        (p.return = v),
                        (v = p);
                      break e;
                    }
                  } else if (
                    E.elementType === S ||
                    (typeof S == "object" &&
                      S !== null &&
                      S.$$typeof === vi &&
                      dg(S) === E.type)
                  ) {
                    r(v, E.sibling),
                      (p = i(E, y.props)),
                      (p.ref = ga(v, E, y)),
                      (p.return = v),
                      (v = p);
                    break e;
                  }
                  r(v, E);
                  break;
                } else e(v, E);
                E = E.sibling;
              }
              y.type === lo
                ? ((p = bs(y.props.children, v.mode, x, y.key)),
                  (p.return = v),
                  (v = p))
                : ((x = Yu(y.type, y.key, y.props, null, v.mode, x)),
                  (x.ref = ga(v, p, y)),
                  (x.return = v),
                  (v = x));
            }
            return o(v);
          case ao:
            e: {
              for (E = y.key; p !== null; ) {
                if (p.key === E)
                  if (
                    p.tag === 4 &&
                    p.stateNode.containerInfo === y.containerInfo &&
                    p.stateNode.implementation === y.implementation
                  ) {
                    r(v, p.sibling),
                      (p = i(p, y.children || [])),
                      (p.return = v),
                      (v = p);
                    break e;
                  } else {
                    r(v, p);
                    break;
                  }
                else e(v, p);
                p = p.sibling;
              }
              (p = rd(y, v.mode, x)), (p.return = v), (v = p);
            }
            return o(v);
          case vi:
            return (E = y._init), _(v, p, E(y._payload), x);
        }
        if (ba(y)) return m(v, p, y, x);
        if (ha(y)) return g(v, p, y, x);
        du(v, y);
      }
      return (typeof y == "string" && y !== "") || typeof y == "number"
        ? ((y = "" + y),
          p !== null && p.tag === 6
            ? (r(v, p.sibling), (p = i(p, y)), (p.return = v), (v = p))
            : (r(v, p), (p = td(y, v.mode, x)), (p.return = v), (v = p)),
          o(v))
        : r(v, p);
    }
    return _;
  }
  var Bo = Dy(!0),
    My = Dy(!1),
    xc = Xi(null),
    Sc = null,
    vo = null,
    Cp = null;
  function Rp() {
    Cp = vo = Sc = null;
  }
  function Pp(t) {
    var e = xc.current;
    Ee(xc), (t._currentValue = e);
  }
  function rf(t, e, r) {
    for (; t !== null; ) {
      var n = t.alternate;
      if (
        ((t.childLanes & e) !== e
          ? ((t.childLanes |= e), n !== null && (n.childLanes |= e))
          : n !== null && (n.childLanes & e) !== e && (n.childLanes |= e),
        t === r)
      )
        break;
      t = t.return;
    }
  }
  function Co(t, e) {
    (Sc = t),
      (Cp = vo = null),
      (t = t.dependencies),
      t !== null &&
        t.firstContext !== null &&
        (t.lanes & e && (rr = !0), (t.firstContext = null));
  }
  function Kr(t) {
    var e = t._currentValue;
    if (Cp !== t)
      if (((t = { context: t, memoizedValue: e, next: null }), vo === null)) {
        if (Sc === null) throw Error(j(308));
        (vo = t), (Sc.dependencies = { lanes: 0, firstContext: t });
      } else vo = vo.next = t;
    return e;
  }
  var gs = null;
  function Op(t) {
    gs === null ? (gs = [t]) : gs.push(t);
  }
  function $y(t, e, r, n) {
    var i = e.interleaved;
    return (
      i === null ? ((r.next = r), Op(e)) : ((r.next = i.next), (i.next = r)),
      (e.interleaved = r),
      ti(t, n)
    );
  }
  function ti(t, e) {
    t.lanes |= e;
    var r = t.alternate;
    for (r !== null && (r.lanes |= e), r = t, t = t.return; t !== null; )
      (t.childLanes |= e),
        (r = t.alternate),
        r !== null && (r.childLanes |= e),
        (r = t),
        (t = t.return);
    return r.tag === 3 ? r.stateNode : null;
  }
  var yi = !1;
  function Ap(t) {
    t.updateQueue = {
      baseState: t.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, interleaved: null, lanes: 0 },
      effects: null,
    };
  }
  function Uy(t, e) {
    (t = t.updateQueue),
      e.updateQueue === t &&
        (e.updateQueue = {
          baseState: t.baseState,
          firstBaseUpdate: t.firstBaseUpdate,
          lastBaseUpdate: t.lastBaseUpdate,
          shared: t.shared,
          effects: t.effects,
        });
  }
  function Jn(t, e) {
    return {
      eventTime: t,
      lane: e,
      tag: 0,
      payload: null,
      callback: null,
      next: null,
    };
  }
  function Li(t, e, r) {
    var n = t.updateQueue;
    if (n === null) return null;
    if (((n = n.shared), de & 2)) {
      var i = n.pending;
      return (
        i === null ? (e.next = e) : ((e.next = i.next), (i.next = e)),
        (n.pending = e),
        ti(t, r)
      );
    }
    return (
      (i = n.interleaved),
      i === null ? ((e.next = e), Op(n)) : ((e.next = i.next), (i.next = e)),
      (n.interleaved = e),
      ti(t, r)
    );
  }
  function Wu(t, e, r) {
    if (
      ((e = e.updateQueue), e !== null && ((e = e.shared), (r & 4194240) !== 0))
    ) {
      var n = e.lanes;
      (n &= t.pendingLanes), (r |= n), (e.lanes = r), gp(t, r);
    }
  }
  function fg(t, e) {
    var r = t.updateQueue,
      n = t.alternate;
    if (n !== null && ((n = n.updateQueue), r === n)) {
      var i = null,
        s = null;
      if (((r = r.firstBaseUpdate), r !== null)) {
        do {
          var o = {
            eventTime: r.eventTime,
            lane: r.lane,
            tag: r.tag,
            payload: r.payload,
            callback: r.callback,
            next: null,
          };
          s === null ? (i = s = o) : (s = s.next = o), (r = r.next);
        } while (r !== null);
        s === null ? (i = s = e) : (s = s.next = e);
      } else i = s = e;
      (r = {
        baseState: n.baseState,
        firstBaseUpdate: i,
        lastBaseUpdate: s,
        shared: n.shared,
        effects: n.effects,
      }),
        (t.updateQueue = r);
      return;
    }
    (t = r.lastBaseUpdate),
      t === null ? (r.firstBaseUpdate = e) : (t.next = e),
      (r.lastBaseUpdate = e);
  }
  function kc(t, e, r, n) {
    var i = t.updateQueue;
    yi = !1;
    var s = i.firstBaseUpdate,
      o = i.lastBaseUpdate,
      a = i.shared.pending;
    if (a !== null) {
      i.shared.pending = null;
      var l = a,
        u = l.next;
      (l.next = null), o === null ? (s = u) : (o.next = u), (o = l);
      var c = t.alternate;
      c !== null &&
        ((c = c.updateQueue),
        (a = c.lastBaseUpdate),
        a !== o &&
          (a === null ? (c.firstBaseUpdate = u) : (a.next = u),
          (c.lastBaseUpdate = l)));
    }
    if (s !== null) {
      var h = i.baseState;
      (o = 0), (c = u = l = null), (a = s);
      do {
        var d = a.lane,
          f = a.eventTime;
        if ((n & d) === d) {
          c !== null &&
            (c = c.next =
              {
                eventTime: f,
                lane: 0,
                tag: a.tag,
                payload: a.payload,
                callback: a.callback,
                next: null,
              });
          e: {
            var m = t,
              g = a;
            switch (((d = e), (f = r), g.tag)) {
              case 1:
                if (((m = g.payload), typeof m == "function")) {
                  h = m.call(f, h, d);
                  break e;
                }
                h = m;
                break e;
              case 3:
                m.flags = (m.flags & -65537) | 128;
              case 0:
                if (
                  ((m = g.payload),
                  (d = typeof m == "function" ? m.call(f, h, d) : m),
                  d == null)
                )
                  break e;
                h = Me({}, h, d);
                break e;
              case 2:
                yi = !0;
            }
          }
          a.callback !== null &&
            a.lane !== 0 &&
            ((t.flags |= 64),
            (d = i.effects),
            d === null ? (i.effects = [a]) : d.push(a));
        } else
          (f = {
            eventTime: f,
            lane: d,
            tag: a.tag,
            payload: a.payload,
            callback: a.callback,
            next: null,
          }),
            c === null ? ((u = c = f), (l = h)) : (c = c.next = f),
            (o |= d);
        if (((a = a.next), a === null)) {
          if (((a = i.shared.pending), a === null)) break;
          (d = a),
            (a = d.next),
            (d.next = null),
            (i.lastBaseUpdate = d),
            (i.shared.pending = null);
        }
      } while (!0);
      if (
        (c === null && (l = h),
        (i.baseState = l),
        (i.firstBaseUpdate = u),
        (i.lastBaseUpdate = c),
        (e = i.shared.interleaved),
        e !== null)
      ) {
        i = e;
        do (o |= i.lane), (i = i.next);
        while (i !== e);
      } else s === null && (i.shared.lanes = 0);
      (Ls |= o), (t.lanes = o), (t.memoizedState = h);
    }
  }
  function pg(t, e, r) {
    if (((t = e.effects), (e.effects = null), t !== null))
      for (e = 0; e < t.length; e++) {
        var n = t[e],
          i = n.callback;
        if (i !== null) {
          if (((n.callback = null), (n = r), typeof i != "function"))
            throw Error(j(191, i));
          i.call(n);
        }
      }
  }
  var Gl = {},
    Cn = Xi(Gl),
    gl = Xi(Gl),
    vl = Xi(Gl);
  function vs(t) {
    if (t === Gl) throw Error(j(174));
    return t;
  }
  function jp(t, e) {
    switch ((Se(vl, e), Se(gl, t), Se(Cn, Gl), (t = e.nodeType), t)) {
      case 9:
      case 11:
        e = (e = e.documentElement) ? e.namespaceURI : Dd(null, "");
        break;
      default:
        (t = t === 8 ? e.parentNode : e),
          (e = t.namespaceURI || null),
          (t = t.tagName),
          (e = Dd(e, t));
    }
    Ee(Cn), Se(Cn, e);
  }
  function Wo() {
    Ee(Cn), Ee(gl), Ee(vl);
  }
  function zy(t) {
    vs(vl.current);
    var e = vs(Cn.current),
      r = Dd(e, t.type);
    e !== r && (Se(gl, t), Se(Cn, r));
  }
  function Np(t) {
    gl.current === t && (Ee(Cn), Ee(gl));
  }
  var je = Xi(0);
  function bc(t) {
    for (var e = t; e !== null; ) {
      if (e.tag === 13) {
        var r = e.memoizedState;
        if (
          r !== null &&
          ((r = r.dehydrated), r === null || r.data === "$?" || r.data === "$!")
        )
          return e;
      } else if (e.tag === 19 && e.memoizedProps.revealOrder !== void 0) {
        if (e.flags & 128) return e;
      } else if (e.child !== null) {
        (e.child.return = e), (e = e.child);
        continue;
      }
      if (e === t) break;
      for (; e.sibling === null; ) {
        if (e.return === null || e.return === t) return null;
        e = e.return;
      }
      (e.sibling.return = e.return), (e = e.sibling);
    }
    return null;
  }
  var Yh = [];
  function Ip() {
    for (var t = 0; t < Yh.length; t++)
      Yh[t]._workInProgressVersionPrimary = null;
    Yh.length = 0;
  }
  var Hu = si.ReactCurrentDispatcher,
    Xh = si.ReactCurrentBatchConfig,
    Is = 0,
    Le = null,
    nt = null,
    ht = null,
    Ec = !1,
    Ba = !1,
    yl = 0,
    nk = 0;
  function Ct() {
    throw Error(j(321));
  }
  function Lp(t, e) {
    if (e === null) return !1;
    for (var r = 0; r < e.length && r < t.length; r++)
      if (!dn(t[r], e[r])) return !1;
    return !0;
  }
  function Dp(t, e, r, n, i, s) {
    if (
      ((Is = s),
      (Le = e),
      (e.memoizedState = null),
      (e.updateQueue = null),
      (e.lanes = 0),
      (Hu.current = t === null || t.memoizedState === null ? ak : lk),
      (t = r(n, i)),
      Ba)
    ) {
      s = 0;
      do {
        if (((Ba = !1), (yl = 0), 25 <= s)) throw Error(j(301));
        (s += 1),
          (ht = nt = null),
          (e.updateQueue = null),
          (Hu.current = uk),
          (t = r(n, i));
      } while (Ba);
    }
    if (
      ((Hu.current = Tc),
      (e = nt !== null && nt.next !== null),
      (Is = 0),
      (ht = nt = Le = null),
      (Ec = !1),
      e)
    )
      throw Error(j(300));
    return t;
  }
  function Mp() {
    var t = yl !== 0;
    return (yl = 0), t;
  }
  function vn() {
    var t = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return ht === null ? (Le.memoizedState = ht = t) : (ht = ht.next = t), ht;
  }
  function Gr() {
    if (nt === null) {
      var t = Le.alternate;
      t = t !== null ? t.memoizedState : null;
    } else t = nt.next;
    var e = ht === null ? Le.memoizedState : ht.next;
    if (e !== null) (ht = e), (nt = t);
    else {
      if (t === null) throw Error(j(310));
      (nt = t),
        (t = {
          memoizedState: nt.memoizedState,
          baseState: nt.baseState,
          baseQueue: nt.baseQueue,
          queue: nt.queue,
          next: null,
        }),
        ht === null ? (Le.memoizedState = ht = t) : (ht = ht.next = t);
    }
    return ht;
  }
  function _l(t, e) {
    return typeof e == "function" ? e(t) : e;
  }
  function Jh(t) {
    var e = Gr(),
      r = e.queue;
    if (r === null) throw Error(j(311));
    r.lastRenderedReducer = t;
    var n = nt,
      i = n.baseQueue,
      s = r.pending;
    if (s !== null) {
      if (i !== null) {
        var o = i.next;
        (i.next = s.next), (s.next = o);
      }
      (n.baseQueue = i = s), (r.pending = null);
    }
    if (i !== null) {
      (s = i.next), (n = n.baseState);
      var a = (o = null),
        l = null,
        u = s;
      do {
        var c = u.lane;
        if ((Is & c) === c)
          l !== null &&
            (l = l.next =
              {
                lane: 0,
                action: u.action,
                hasEagerState: u.hasEagerState,
                eagerState: u.eagerState,
                next: null,
              }),
            (n = u.hasEagerState ? u.eagerState : t(n, u.action));
        else {
          var h = {
            lane: c,
            action: u.action,
            hasEagerState: u.hasEagerState,
            eagerState: u.eagerState,
            next: null,
          };
          l === null ? ((a = l = h), (o = n)) : (l = l.next = h),
            (Le.lanes |= c),
            (Ls |= c);
        }
        u = u.next;
      } while (u !== null && u !== s);
      l === null ? (o = n) : (l.next = a),
        dn(n, e.memoizedState) || (rr = !0),
        (e.memoizedState = n),
        (e.baseState = o),
        (e.baseQueue = l),
        (r.lastRenderedState = n);
    }
    if (((t = r.interleaved), t !== null)) {
      i = t;
      do (s = i.lane), (Le.lanes |= s), (Ls |= s), (i = i.next);
      while (i !== t);
    } else i === null && (r.lanes = 0);
    return [e.memoizedState, r.dispatch];
  }
  function Qh(t) {
    var e = Gr(),
      r = e.queue;
    if (r === null) throw Error(j(311));
    r.lastRenderedReducer = t;
    var n = r.dispatch,
      i = r.pending,
      s = e.memoizedState;
    if (i !== null) {
      r.pending = null;
      var o = (i = i.next);
      do (s = t(s, o.action)), (o = o.next);
      while (o !== i);
      dn(s, e.memoizedState) || (rr = !0),
        (e.memoizedState = s),
        e.baseQueue === null && (e.baseState = s),
        (r.lastRenderedState = s);
    }
    return [s, n];
  }
  function Fy() {}
  function By(t, e) {
    var r = Le,
      n = Gr(),
      i = e(),
      s = !dn(n.memoizedState, i);
    if (
      (s && ((n.memoizedState = i), (rr = !0)),
      (n = n.queue),
      $p(Vy.bind(null, r, n, t), [t]),
      n.getSnapshot !== e || s || (ht !== null && ht.memoizedState.tag & 1))
    ) {
      if (
        ((r.flags |= 2048),
        wl(9, Hy.bind(null, r, n, i, e), void 0, null),
        dt === null)
      )
        throw Error(j(349));
      Is & 30 || Wy(r, e, i);
    }
    return i;
  }
  function Wy(t, e, r) {
    (t.flags |= 16384),
      (t = { getSnapshot: e, value: r }),
      (e = Le.updateQueue),
      e === null
        ? ((e = { lastEffect: null, stores: null }),
          (Le.updateQueue = e),
          (e.stores = [t]))
        : ((r = e.stores), r === null ? (e.stores = [t]) : r.push(t));
  }
  function Hy(t, e, r, n) {
    (e.value = r), (e.getSnapshot = n), qy(e) && Ky(t);
  }
  function Vy(t, e, r) {
    return r(function () {
      qy(e) && Ky(t);
    });
  }
  function qy(t) {
    var e = t.getSnapshot;
    t = t.value;
    try {
      var r = e();
      return !dn(t, r);
    } catch {
      return !0;
    }
  }
  function Ky(t) {
    var e = ti(t, 1);
    e !== null && hn(e, t, 1, -1);
  }
  function mg(t) {
    var e = vn();
    return (
      typeof t == "function" && (t = t()),
      (e.memoizedState = e.baseState = t),
      (t = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: _l,
        lastRenderedState: t,
      }),
      (e.queue = t),
      (t = t.dispatch = ok.bind(null, Le, t)),
      [e.memoizedState, t]
    );
  }
  function wl(t, e, r, n) {
    return (
      (t = { tag: t, create: e, destroy: r, deps: n, next: null }),
      (e = Le.updateQueue),
      e === null
        ? ((e = { lastEffect: null, stores: null }),
          (Le.updateQueue = e),
          (e.lastEffect = t.next = t))
        : ((r = e.lastEffect),
          r === null
            ? (e.lastEffect = t.next = t)
            : ((n = r.next), (r.next = t), (t.next = n), (e.lastEffect = t))),
      t
    );
  }
  function Gy() {
    return Gr().memoizedState;
  }
  function Vu(t, e, r, n) {
    var i = vn();
    (Le.flags |= t),
      (i.memoizedState = wl(1 | e, r, void 0, n === void 0 ? null : n));
  }
  function ah(t, e, r, n) {
    var i = Gr();
    n = n === void 0 ? null : n;
    var s = void 0;
    if (nt !== null) {
      var o = nt.memoizedState;
      if (((s = o.destroy), n !== null && Lp(n, o.deps))) {
        i.memoizedState = wl(e, r, s, n);
        return;
      }
    }
    (Le.flags |= t), (i.memoizedState = wl(1 | e, r, s, n));
  }
  function gg(t, e) {
    return Vu(8390656, 8, t, e);
  }
  function $p(t, e) {
    return ah(2048, 8, t, e);
  }
  function Yy(t, e) {
    return ah(4, 2, t, e);
  }
  function Xy(t, e) {
    return ah(4, 4, t, e);
  }
  function Jy(t, e) {
    if (typeof e == "function")
      return (
        (t = t()),
        e(t),
        function () {
          e(null);
        }
      );
    if (e != null)
      return (
        (t = t()),
        (e.current = t),
        function () {
          e.current = null;
        }
      );
  }
  function Qy(t, e, r) {
    return (
      (r = r != null ? r.concat([t]) : null), ah(4, 4, Jy.bind(null, e, t), r)
    );
  }
  function Up() {}
  function Zy(t, e) {
    var r = Gr();
    e = e === void 0 ? null : e;
    var n = r.memoizedState;
    return n !== null && e !== null && Lp(e, n[1])
      ? n[0]
      : ((r.memoizedState = [t, e]), t);
  }
  function e_(t, e) {
    var r = Gr();
    e = e === void 0 ? null : e;
    var n = r.memoizedState;
    return n !== null && e !== null && Lp(e, n[1])
      ? n[0]
      : ((t = t()), (r.memoizedState = [t, e]), t);
  }
  function t_(t, e, r) {
    return Is & 21
      ? (dn(r, e) ||
          ((r = oy()), (Le.lanes |= r), (Ls |= r), (t.baseState = !0)),
        e)
      : (t.baseState && ((t.baseState = !1), (rr = !0)), (t.memoizedState = r));
  }
  function ik(t, e) {
    var r = ve;
    (ve = r !== 0 && 4 > r ? r : 4), t(!0);
    var n = Xh.transition;
    Xh.transition = {};
    try {
      t(!1), e();
    } finally {
      (ve = r), (Xh.transition = n);
    }
  }
  function r_() {
    return Gr().memoizedState;
  }
  function sk(t, e, r) {
    var n = Mi(t);
    if (
      ((r = {
        lane: n,
        action: r,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      n_(t))
    )
      i_(e, r);
    else if (((r = $y(t, e, r, n)), r !== null)) {
      var i = Kt();
      hn(r, t, n, i), s_(r, e, n);
    }
  }
  function ok(t, e, r) {
    var n = Mi(t),
      i = {
        lane: n,
        action: r,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
    if (n_(t)) i_(e, i);
    else {
      var s = t.alternate;
      if (
        t.lanes === 0 &&
        (s === null || s.lanes === 0) &&
        ((s = e.lastRenderedReducer), s !== null)
      )
        try {
          var o = e.lastRenderedState,
            a = s(o, r);
          if (((i.hasEagerState = !0), (i.eagerState = a), dn(a, o))) {
            var l = e.interleaved;
            l === null
              ? ((i.next = i), Op(e))
              : ((i.next = l.next), (l.next = i)),
              (e.interleaved = i);
            return;
          }
        } catch {
        } finally {
        }
      (r = $y(t, e, i, n)),
        r !== null && ((i = Kt()), hn(r, t, n, i), s_(r, e, n));
    }
  }
  function n_(t) {
    var e = t.alternate;
    return t === Le || (e !== null && e === Le);
  }
  function i_(t, e) {
    Ba = Ec = !0;
    var r = t.pending;
    r === null ? (e.next = e) : ((e.next = r.next), (r.next = e)),
      (t.pending = e);
  }
  function s_(t, e, r) {
    if (r & 4194240) {
      var n = e.lanes;
      (n &= t.pendingLanes), (r |= n), (e.lanes = r), gp(t, r);
    }
  }
  var Tc = {
      readContext: Kr,
      useCallback: Ct,
      useContext: Ct,
      useEffect: Ct,
      useImperativeHandle: Ct,
      useInsertionEffect: Ct,
      useLayoutEffect: Ct,
      useMemo: Ct,
      useReducer: Ct,
      useRef: Ct,
      useState: Ct,
      useDebugValue: Ct,
      useDeferredValue: Ct,
      useTransition: Ct,
      useMutableSource: Ct,
      useSyncExternalStore: Ct,
      useId: Ct,
      unstable_isNewReconciler: !1,
    },
    ak = {
      readContext: Kr,
      useCallback: function (t, e) {
        return (vn().memoizedState = [t, e === void 0 ? null : e]), t;
      },
      useContext: Kr,
      useEffect: gg,
      useImperativeHandle: function (t, e, r) {
        return (
          (r = r != null ? r.concat([t]) : null),
          Vu(4194308, 4, Jy.bind(null, e, t), r)
        );
      },
      useLayoutEffect: function (t, e) {
        return Vu(4194308, 4, t, e);
      },
      useInsertionEffect: function (t, e) {
        return Vu(4, 2, t, e);
      },
      useMemo: function (t, e) {
        var r = vn();
        return (
          (e = e === void 0 ? null : e),
          (t = t()),
          (r.memoizedState = [t, e]),
          t
        );
      },
      useReducer: function (t, e, r) {
        var n = vn();
        return (
          (e = r !== void 0 ? r(e) : e),
          (n.memoizedState = n.baseState = e),
          (t = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: t,
            lastRenderedState: e,
          }),
          (n.queue = t),
          (t = t.dispatch = sk.bind(null, Le, t)),
          [n.memoizedState, t]
        );
      },
      useRef: function (t) {
        var e = vn();
        return (t = { current: t }), (e.memoizedState = t);
      },
      useState: mg,
      useDebugValue: Up,
      useDeferredValue: function (t) {
        return (vn().memoizedState = t);
      },
      useTransition: function () {
        var t = mg(!1),
          e = t[0];
        return (t = ik.bind(null, t[1])), (vn().memoizedState = t), [e, t];
      },
      useMutableSource: function () {},
      useSyncExternalStore: function (t, e, r) {
        var n = Le,
          i = vn();
        if (Re) {
          if (r === void 0) throw Error(j(407));
          r = r();
        } else {
          if (((r = e()), dt === null)) throw Error(j(349));
          Is & 30 || Wy(n, e, r);
        }
        i.memoizedState = r;
        var s = { value: r, getSnapshot: e };
        return (
          (i.queue = s),
          gg(Vy.bind(null, n, s, t), [t]),
          (n.flags |= 2048),
          wl(9, Hy.bind(null, n, s, r, e), void 0, null),
          r
        );
      },
      useId: function () {
        var t = vn(),
          e = dt.identifierPrefix;
        if (Re) {
          var r = Yn,
            n = Gn;
          (r = (n & ~(1 << (32 - cn(n) - 1))).toString(32) + r),
            (e = ":" + e + "R" + r),
            (r = yl++),
            0 < r && (e += "H" + r.toString(32)),
            (e += ":");
        } else (r = nk++), (e = ":" + e + "r" + r.toString(32) + ":");
        return (t.memoizedState = e);
      },
      unstable_isNewReconciler: !1,
    },
    lk = {
      readContext: Kr,
      useCallback: Zy,
      useContext: Kr,
      useEffect: $p,
      useImperativeHandle: Qy,
      useInsertionEffect: Yy,
      useLayoutEffect: Xy,
      useMemo: e_,
      useReducer: Jh,
      useRef: Gy,
      useState: function () {
        return Jh(_l);
      },
      useDebugValue: Up,
      useDeferredValue: function (t) {
        var e = Gr();
        return t_(e, nt.memoizedState, t);
      },
      useTransition: function () {
        var t = Jh(_l)[0],
          e = Gr().memoizedState;
        return [t, e];
      },
      useMutableSource: Fy,
      useSyncExternalStore: By,
      useId: r_,
      unstable_isNewReconciler: !1,
    },
    uk = {
      readContext: Kr,
      useCallback: Zy,
      useContext: Kr,
      useEffect: $p,
      useImperativeHandle: Qy,
      useInsertionEffect: Yy,
      useLayoutEffect: Xy,
      useMemo: e_,
      useReducer: Qh,
      useRef: Gy,
      useState: function () {
        return Qh(_l);
      },
      useDebugValue: Up,
      useDeferredValue: function (t) {
        var e = Gr();
        return nt === null ? (e.memoizedState = t) : t_(e, nt.memoizedState, t);
      },
      useTransition: function () {
        var t = Qh(_l)[0],
          e = Gr().memoizedState;
        return [t, e];
      },
      useMutableSource: Fy,
      useSyncExternalStore: By,
      useId: r_,
      unstable_isNewReconciler: !1,
    };
  function sn(t, e) {
    if (t && t.defaultProps) {
      (e = Me({}, e)), (t = t.defaultProps);
      for (var r in t) e[r] === void 0 && (e[r] = t[r]);
      return e;
    }
    return e;
  }
  function nf(t, e, r, n) {
    (e = t.memoizedState),
      (r = r(n, e)),
      (r = r == null ? e : Me({}, e, r)),
      (t.memoizedState = r),
      t.lanes === 0 && (t.updateQueue.baseState = r);
  }
  var lh = {
    isMounted: function (t) {
      return (t = t._reactInternals) ? Bs(t) === t : !1;
    },
    enqueueSetState: function (t, e, r) {
      t = t._reactInternals;
      var n = Kt(),
        i = Mi(t),
        s = Jn(n, i);
      (s.payload = e),
        r != null && (s.callback = r),
        (e = Li(t, s, i)),
        e !== null && (hn(e, t, i, n), Wu(e, t, i));
    },
    enqueueReplaceState: function (t, e, r) {
      t = t._reactInternals;
      var n = Kt(),
        i = Mi(t),
        s = Jn(n, i);
      (s.tag = 1),
        (s.payload = e),
        r != null && (s.callback = r),
        (e = Li(t, s, i)),
        e !== null && (hn(e, t, i, n), Wu(e, t, i));
    },
    enqueueForceUpdate: function (t, e) {
      t = t._reactInternals;
      var r = Kt(),
        n = Mi(t),
        i = Jn(r, n);
      (i.tag = 2),
        e != null && (i.callback = e),
        (e = Li(t, i, n)),
        e !== null && (hn(e, t, n, r), Wu(e, t, n));
    },
  };
  function vg(t, e, r, n, i, s, o) {
    return (
      (t = t.stateNode),
      typeof t.shouldComponentUpdate == "function"
        ? t.shouldComponentUpdate(n, s, o)
        : e.prototype && e.prototype.isPureReactComponent
          ? !dl(r, n) || !dl(i, s)
          : !0
    );
  }
  function o_(t, e, r) {
    var n = !1,
      i = Hi,
      s = e.contextType;
    return (
      typeof s == "object" && s !== null
        ? (s = Kr(s))
        : ((i = ir(e) ? js : Dt.current),
          (n = e.contextTypes),
          (s = (n = n != null) ? zo(t, i) : Hi)),
      (e = new e(r, s)),
      (t.memoizedState =
        e.state !== null && e.state !== void 0 ? e.state : null),
      (e.updater = lh),
      (t.stateNode = e),
      (e._reactInternals = t),
      n &&
        ((t = t.stateNode),
        (t.__reactInternalMemoizedUnmaskedChildContext = i),
        (t.__reactInternalMemoizedMaskedChildContext = s)),
      e
    );
  }
  function yg(t, e, r, n) {
    (t = e.state),
      typeof e.componentWillReceiveProps == "function" &&
        e.componentWillReceiveProps(r, n),
      typeof e.UNSAFE_componentWillReceiveProps == "function" &&
        e.UNSAFE_componentWillReceiveProps(r, n),
      e.state !== t && lh.enqueueReplaceState(e, e.state, null);
  }
  function sf(t, e, r, n) {
    var i = t.stateNode;
    (i.props = r), (i.state = t.memoizedState), (i.refs = {}), Ap(t);
    var s = e.contextType;
    typeof s == "object" && s !== null
      ? (i.context = Kr(s))
      : ((s = ir(e) ? js : Dt.current), (i.context = zo(t, s))),
      (i.state = t.memoizedState),
      (s = e.getDerivedStateFromProps),
      typeof s == "function" && (nf(t, e, s, r), (i.state = t.memoizedState)),
      typeof e.getDerivedStateFromProps == "function" ||
        typeof i.getSnapshotBeforeUpdate == "function" ||
        (typeof i.UNSAFE_componentWillMount != "function" &&
          typeof i.componentWillMount != "function") ||
        ((e = i.state),
        typeof i.componentWillMount == "function" && i.componentWillMount(),
        typeof i.UNSAFE_componentWillMount == "function" &&
          i.UNSAFE_componentWillMount(),
        e !== i.state && lh.enqueueReplaceState(i, i.state, null),
        kc(t, r, i, n),
        (i.state = t.memoizedState)),
      typeof i.componentDidMount == "function" && (t.flags |= 4194308);
  }
  function Ho(t, e) {
    try {
      var r = "",
        n = e;
      do (r += M1(n)), (n = n.return);
      while (n);
      var i = r;
    } catch (s) {
      i =
        `
Error generating stack: ` +
        s.message +
        `
` +
        s.stack;
    }
    return { value: t, source: e, stack: i, digest: null };
  }
  function Zh(t, e, r) {
    return { value: t, source: null, stack: r ?? null, digest: e ?? null };
  }
  function of(t, e) {
    try {
      console.error(e.value);
    } catch (r) {
      setTimeout(function () {
        throw r;
      });
    }
  }
  var ck = typeof WeakMap == "function" ? WeakMap : Map;
  function a_(t, e, r) {
    (r = Jn(-1, r)), (r.tag = 3), (r.payload = { element: null });
    var n = e.value;
    return (
      (r.callback = function () {
        Rc || ((Rc = !0), (gf = n)), of(t, e);
      }),
      r
    );
  }
  function l_(t, e, r) {
    (r = Jn(-1, r)), (r.tag = 3);
    var n = t.type.getDerivedStateFromError;
    if (typeof n == "function") {
      var i = e.value;
      (r.payload = function () {
        return n(i);
      }),
        (r.callback = function () {
          of(t, e);
        });
    }
    var s = t.stateNode;
    return (
      s !== null &&
        typeof s.componentDidCatch == "function" &&
        (r.callback = function () {
          of(t, e),
            typeof n != "function" &&
              (Di === null ? (Di = new Set([this])) : Di.add(this));
          var o = e.stack;
          this.componentDidCatch(e.value, {
            componentStack: o !== null ? o : "",
          });
        }),
      r
    );
  }
  function _g(t, e, r) {
    var n = t.pingCache;
    if (n === null) {
      n = t.pingCache = new ck();
      var i = new Set();
      n.set(e, i);
    } else (i = n.get(e)), i === void 0 && ((i = new Set()), n.set(e, i));
    i.has(r) || (i.add(r), (t = bk.bind(null, t, e, r)), e.then(t, t));
  }
  function wg(t) {
    do {
      var e;
      if (
        ((e = t.tag === 13) &&
          ((e = t.memoizedState),
          (e = e !== null ? e.dehydrated !== null : !0)),
        e)
      )
        return t;
      t = t.return;
    } while (t !== null);
    return null;
  }
  function xg(t, e, r, n, i) {
    return t.mode & 1
      ? ((t.flags |= 65536), (t.lanes = i), t)
      : (t === e
          ? (t.flags |= 65536)
          : ((t.flags |= 128),
            (r.flags |= 131072),
            (r.flags &= -52805),
            r.tag === 1 &&
              (r.alternate === null
                ? (r.tag = 17)
                : ((e = Jn(-1, 1)), (e.tag = 2), Li(r, e, 1))),
            (r.lanes |= 1)),
        t);
  }
  var hk = si.ReactCurrentOwner,
    rr = !1;
  function Wt(t, e, r, n) {
    e.child = t === null ? My(e, null, r, n) : Bo(e, t.child, r, n);
  }
  function Sg(t, e, r, n, i) {
    r = r.render;
    var s = e.ref;
    return (
      Co(e, i),
      (n = Dp(t, e, r, n, s, i)),
      (r = Mp()),
      t !== null && !rr
        ? ((e.updateQueue = t.updateQueue),
          (e.flags &= -2053),
          (t.lanes &= ~i),
          ri(t, e, i))
        : (Re && r && bp(e), (e.flags |= 1), Wt(t, e, n, i), e.child)
    );
  }
  function kg(t, e, r, n, i) {
    if (t === null) {
      var s = r.type;
      return typeof s == "function" &&
        !Kp(s) &&
        s.defaultProps === void 0 &&
        r.compare === null &&
        r.defaultProps === void 0
        ? ((e.tag = 15), (e.type = s), u_(t, e, s, n, i))
        : ((t = Yu(r.type, null, n, e, e.mode, i)),
          (t.ref = e.ref),
          (t.return = e),
          (e.child = t));
    }
    if (((s = t.child), !(t.lanes & i))) {
      var o = s.memoizedProps;
      if (
        ((r = r.compare), (r = r !== null ? r : dl), r(o, n) && t.ref === e.ref)
      )
        return ri(t, e, i);
    }
    return (
      (e.flags |= 1),
      (t = $i(s, n)),
      (t.ref = e.ref),
      (t.return = e),
      (e.child = t)
    );
  }
  function u_(t, e, r, n, i) {
    if (t !== null) {
      var s = t.memoizedProps;
      if (dl(s, n) && t.ref === e.ref)
        if (((rr = !1), (e.pendingProps = n = s), (t.lanes & i) !== 0))
          t.flags & 131072 && (rr = !0);
        else return (e.lanes = t.lanes), ri(t, e, i);
    }
    return af(t, e, r, n, i);
  }
  function c_(t, e, r) {
    var n = e.pendingProps,
      i = n.children,
      s = t !== null ? t.memoizedState : null;
    if (n.mode === "hidden")
      if (!(e.mode & 1))
        (e.memoizedState = {
          baseLanes: 0,
          cachePool: null,
          transitions: null,
        }),
          Se(_o, mr),
          (mr |= r);
      else {
        if (!(r & 1073741824))
          return (
            (t = s !== null ? s.baseLanes | r : r),
            (e.lanes = e.childLanes = 1073741824),
            (e.memoizedState = {
              baseLanes: t,
              cachePool: null,
              transitions: null,
            }),
            (e.updateQueue = null),
            Se(_o, mr),
            (mr |= t),
            null
          );
        (e.memoizedState = {
          baseLanes: 0,
          cachePool: null,
          transitions: null,
        }),
          (n = s !== null ? s.baseLanes : r),
          Se(_o, mr),
          (mr |= n);
      }
    else
      s !== null ? ((n = s.baseLanes | r), (e.memoizedState = null)) : (n = r),
        Se(_o, mr),
        (mr |= n);
    return Wt(t, e, i, r), e.child;
  }
  function h_(t, e) {
    var r = e.ref;
    ((t === null && r !== null) || (t !== null && t.ref !== r)) &&
      ((e.flags |= 512), (e.flags |= 2097152));
  }
  function af(t, e, r, n, i) {
    var s = ir(r) ? js : Dt.current;
    return (
      (s = zo(e, s)),
      Co(e, i),
      (r = Dp(t, e, r, n, s, i)),
      (n = Mp()),
      t !== null && !rr
        ? ((e.updateQueue = t.updateQueue),
          (e.flags &= -2053),
          (t.lanes &= ~i),
          ri(t, e, i))
        : (Re && n && bp(e), (e.flags |= 1), Wt(t, e, r, i), e.child)
    );
  }
  function bg(t, e, r, n, i) {
    if (ir(r)) {
      var s = !0;
      yc(e);
    } else s = !1;
    if ((Co(e, i), e.stateNode === null))
      qu(t, e), o_(e, r, n), sf(e, r, n, i), (n = !0);
    else if (t === null) {
      var o = e.stateNode,
        a = e.memoizedProps;
      o.props = a;
      var l = o.context,
        u = r.contextType;
      typeof u == "object" && u !== null
        ? (u = Kr(u))
        : ((u = ir(r) ? js : Dt.current), (u = zo(e, u)));
      var c = r.getDerivedStateFromProps,
        h =
          typeof c == "function" ||
          typeof o.getSnapshotBeforeUpdate == "function";
      h ||
        (typeof o.UNSAFE_componentWillReceiveProps != "function" &&
          typeof o.componentWillReceiveProps != "function") ||
        ((a !== n || l !== u) && yg(e, o, n, u)),
        (yi = !1);
      var d = e.memoizedState;
      (o.state = d),
        kc(e, n, o, i),
        (l = e.memoizedState),
        a !== n || d !== l || nr.current || yi
          ? (typeof c == "function" && (nf(e, r, c, n), (l = e.memoizedState)),
            (a = yi || vg(e, r, a, n, d, l, u))
              ? (h ||
                  (typeof o.UNSAFE_componentWillMount != "function" &&
                    typeof o.componentWillMount != "function") ||
                  (typeof o.componentWillMount == "function" &&
                    o.componentWillMount(),
                  typeof o.UNSAFE_componentWillMount == "function" &&
                    o.UNSAFE_componentWillMount()),
                typeof o.componentDidMount == "function" &&
                  (e.flags |= 4194308))
              : (typeof o.componentDidMount == "function" &&
                  (e.flags |= 4194308),
                (e.memoizedProps = n),
                (e.memoizedState = l)),
            (o.props = n),
            (o.state = l),
            (o.context = u),
            (n = a))
          : (typeof o.componentDidMount == "function" && (e.flags |= 4194308),
            (n = !1));
    } else {
      (o = e.stateNode),
        Uy(t, e),
        (a = e.memoizedProps),
        (u = e.type === e.elementType ? a : sn(e.type, a)),
        (o.props = u),
        (h = e.pendingProps),
        (d = o.context),
        (l = r.contextType),
        typeof l == "object" && l !== null
          ? (l = Kr(l))
          : ((l = ir(r) ? js : Dt.current), (l = zo(e, l)));
      var f = r.getDerivedStateFromProps;
      (c =
        typeof f == "function" ||
        typeof o.getSnapshotBeforeUpdate == "function") ||
        (typeof o.UNSAFE_componentWillReceiveProps != "function" &&
          typeof o.componentWillReceiveProps != "function") ||
        ((a !== h || d !== l) && yg(e, o, n, l)),
        (yi = !1),
        (d = e.memoizedState),
        (o.state = d),
        kc(e, n, o, i);
      var m = e.memoizedState;
      a !== h || d !== m || nr.current || yi
        ? (typeof f == "function" && (nf(e, r, f, n), (m = e.memoizedState)),
          (u = yi || vg(e, r, u, n, d, m, l) || !1)
            ? (c ||
                (typeof o.UNSAFE_componentWillUpdate != "function" &&
                  typeof o.componentWillUpdate != "function") ||
                (typeof o.componentWillUpdate == "function" &&
                  o.componentWillUpdate(n, m, l),
                typeof o.UNSAFE_componentWillUpdate == "function" &&
                  o.UNSAFE_componentWillUpdate(n, m, l)),
              typeof o.componentDidUpdate == "function" && (e.flags |= 4),
              typeof o.getSnapshotBeforeUpdate == "function" &&
                (e.flags |= 1024))
            : (typeof o.componentDidUpdate != "function" ||
                (a === t.memoizedProps && d === t.memoizedState) ||
                (e.flags |= 4),
              typeof o.getSnapshotBeforeUpdate != "function" ||
                (a === t.memoizedProps && d === t.memoizedState) ||
                (e.flags |= 1024),
              (e.memoizedProps = n),
              (e.memoizedState = m)),
          (o.props = n),
          (o.state = m),
          (o.context = l),
          (n = u))
        : (typeof o.componentDidUpdate != "function" ||
            (a === t.memoizedProps && d === t.memoizedState) ||
            (e.flags |= 4),
          typeof o.getSnapshotBeforeUpdate != "function" ||
            (a === t.memoizedProps && d === t.memoizedState) ||
            (e.flags |= 1024),
          (n = !1));
    }
    return lf(t, e, r, n, s, i);
  }
  function lf(t, e, r, n, i, s) {
    h_(t, e);
    var o = (e.flags & 128) !== 0;
    if (!n && !o) return i && ug(e, r, !1), ri(t, e, s);
    (n = e.stateNode), (hk.current = e);
    var a =
      o && typeof r.getDerivedStateFromError != "function" ? null : n.render();
    return (
      (e.flags |= 1),
      t !== null && o
        ? ((e.child = Bo(e, t.child, null, s)), (e.child = Bo(e, null, a, s)))
        : Wt(t, e, a, s),
      (e.memoizedState = n.state),
      i && ug(e, r, !0),
      e.child
    );
  }
  function d_(t) {
    var e = t.stateNode;
    e.pendingContext
      ? lg(t, e.pendingContext, e.pendingContext !== e.context)
      : e.context && lg(t, e.context, !1),
      jp(t, e.containerInfo);
  }
  function Eg(t, e, r, n, i) {
    return Fo(), Tp(i), (e.flags |= 256), Wt(t, e, r, n), e.child;
  }
  var uf = { dehydrated: null, treeContext: null, retryLane: 0 };
  function cf(t) {
    return { baseLanes: t, cachePool: null, transitions: null };
  }
  function f_(t, e, r) {
    var n = e.pendingProps,
      i = je.current,
      s = !1,
      o = (e.flags & 128) !== 0,
      a;
    if (
      ((a = o) ||
        (a = t !== null && t.memoizedState === null ? !1 : (i & 2) !== 0),
      a
        ? ((s = !0), (e.flags &= -129))
        : (t === null || t.memoizedState !== null) && (i |= 1),
      Se(je, i & 1),
      t === null)
    )
      return (
        tf(e),
        (t = e.memoizedState),
        t !== null && ((t = t.dehydrated), t !== null)
          ? (e.mode & 1
              ? t.data === "$!"
                ? (e.lanes = 8)
                : (e.lanes = 1073741824)
              : (e.lanes = 1),
            null)
          : ((o = n.children),
            (t = n.fallback),
            s
              ? ((n = e.mode),
                (s = e.child),
                (o = { mode: "hidden", children: o }),
                !(n & 1) && s !== null
                  ? ((s.childLanes = 0), (s.pendingProps = o))
                  : (s = hh(o, n, 0, null)),
                (t = bs(t, n, r, null)),
                (s.return = e),
                (t.return = e),
                (s.sibling = t),
                (e.child = s),
                (e.child.memoizedState = cf(r)),
                (e.memoizedState = uf),
                t)
              : zp(e, o))
      );
    if (((i = t.memoizedState), i !== null && ((a = i.dehydrated), a !== null)))
      return dk(t, e, o, n, a, i, r);
    if (s) {
      (s = n.fallback), (o = e.mode), (i = t.child), (a = i.sibling);
      var l = { mode: "hidden", children: n.children };
      return (
        !(o & 1) && e.child !== i
          ? ((n = e.child),
            (n.childLanes = 0),
            (n.pendingProps = l),
            (e.deletions = null))
          : ((n = $i(i, l)), (n.subtreeFlags = i.subtreeFlags & 14680064)),
        a !== null ? (s = $i(a, s)) : ((s = bs(s, o, r, null)), (s.flags |= 2)),
        (s.return = e),
        (n.return = e),
        (n.sibling = s),
        (e.child = n),
        (n = s),
        (s = e.child),
        (o = t.child.memoizedState),
        (o =
          o === null
            ? cf(r)
            : {
                baseLanes: o.baseLanes | r,
                cachePool: null,
                transitions: o.transitions,
              }),
        (s.memoizedState = o),
        (s.childLanes = t.childLanes & ~r),
        (e.memoizedState = uf),
        n
      );
    }
    return (
      (s = t.child),
      (t = s.sibling),
      (n = $i(s, { mode: "visible", children: n.children })),
      !(e.mode & 1) && (n.lanes = r),
      (n.return = e),
      (n.sibling = null),
      t !== null &&
        ((r = e.deletions),
        r === null ? ((e.deletions = [t]), (e.flags |= 16)) : r.push(t)),
      (e.child = n),
      (e.memoizedState = null),
      n
    );
  }
  function zp(t, e) {
    return (
      (e = hh({ mode: "visible", children: e }, t.mode, 0, null)),
      (e.return = t),
      (t.child = e)
    );
  }
  function fu(t, e, r, n) {
    return (
      n !== null && Tp(n),
      Bo(e, t.child, null, r),
      (t = zp(e, e.pendingProps.children)),
      (t.flags |= 2),
      (e.memoizedState = null),
      t
    );
  }
  function dk(t, e, r, n, i, s, o) {
    if (r)
      return e.flags & 256
        ? ((e.flags &= -257), (n = Zh(Error(j(422)))), fu(t, e, o, n))
        : e.memoizedState !== null
          ? ((e.child = t.child), (e.flags |= 128), null)
          : ((s = n.fallback),
            (i = e.mode),
            (n = hh({ mode: "visible", children: n.children }, i, 0, null)),
            (s = bs(s, i, o, null)),
            (s.flags |= 2),
            (n.return = e),
            (s.return = e),
            (n.sibling = s),
            (e.child = n),
            e.mode & 1 && Bo(e, t.child, null, o),
            (e.child.memoizedState = cf(o)),
            (e.memoizedState = uf),
            s);
    if (!(e.mode & 1)) return fu(t, e, o, null);
    if (i.data === "$!") {
      if (((n = i.nextSibling && i.nextSibling.dataset), n)) var a = n.dgst;
      return (
        (n = a), (s = Error(j(419))), (n = Zh(s, n, void 0)), fu(t, e, o, n)
      );
    }
    if (((a = (o & t.childLanes) !== 0), rr || a)) {
      if (((n = dt), n !== null)) {
        switch (o & -o) {
          case 4:
            i = 2;
            break;
          case 16:
            i = 8;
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
            i = 32;
            break;
          case 536870912:
            i = 268435456;
            break;
          default:
            i = 0;
        }
        (i = i & (n.suspendedLanes | o) ? 0 : i),
          i !== 0 &&
            i !== s.retryLane &&
            ((s.retryLane = i), ti(t, i), hn(n, t, i, -1));
      }
      return qp(), (n = Zh(Error(j(421)))), fu(t, e, o, n);
    }
    return i.data === "$?"
      ? ((e.flags |= 128),
        (e.child = t.child),
        (e = Ek.bind(null, t)),
        (i._reactRetry = e),
        null)
      : ((t = s.treeContext),
        (Sr = Ii(i.nextSibling)),
        (Tr = e),
        (Re = !0),
        (ln = null),
        t !== null &&
          ((Mr[$r++] = Gn),
          (Mr[$r++] = Yn),
          (Mr[$r++] = Ns),
          (Gn = t.id),
          (Yn = t.overflow),
          (Ns = e)),
        (e = zp(e, n.children)),
        (e.flags |= 4096),
        e);
  }
  function Tg(t, e, r) {
    t.lanes |= e;
    var n = t.alternate;
    n !== null && (n.lanes |= e), rf(t.return, e, r);
  }
  function ed(t, e, r, n, i) {
    var s = t.memoizedState;
    s === null
      ? (t.memoizedState = {
          isBackwards: e,
          rendering: null,
          renderingStartTime: 0,
          last: n,
          tail: r,
          tailMode: i,
        })
      : ((s.isBackwards = e),
        (s.rendering = null),
        (s.renderingStartTime = 0),
        (s.last = n),
        (s.tail = r),
        (s.tailMode = i));
  }
  function p_(t, e, r) {
    var n = e.pendingProps,
      i = n.revealOrder,
      s = n.tail;
    if ((Wt(t, e, n.children, r), (n = je.current), n & 2))
      (n = (n & 1) | 2), (e.flags |= 128);
    else {
      if (t !== null && t.flags & 128)
        e: for (t = e.child; t !== null; ) {
          if (t.tag === 13) t.memoizedState !== null && Tg(t, r, e);
          else if (t.tag === 19) Tg(t, r, e);
          else if (t.child !== null) {
            (t.child.return = t), (t = t.child);
            continue;
          }
          if (t === e) break e;
          for (; t.sibling === null; ) {
            if (t.return === null || t.return === e) break e;
            t = t.return;
          }
          (t.sibling.return = t.return), (t = t.sibling);
        }
      n &= 1;
    }
    if ((Se(je, n), !(e.mode & 1))) e.memoizedState = null;
    else
      switch (i) {
        case "forwards":
          for (r = e.child, i = null; r !== null; )
            (t = r.alternate),
              t !== null && bc(t) === null && (i = r),
              (r = r.sibling);
          (r = i),
            r === null
              ? ((i = e.child), (e.child = null))
              : ((i = r.sibling), (r.sibling = null)),
            ed(e, !1, i, r, s);
          break;
        case "backwards":
          for (r = null, i = e.child, e.child = null; i !== null; ) {
            if (((t = i.alternate), t !== null && bc(t) === null)) {
              e.child = i;
              break;
            }
            (t = i.sibling), (i.sibling = r), (r = i), (i = t);
          }
          ed(e, !0, r, null, s);
          break;
        case "together":
          ed(e, !1, null, null, void 0);
          break;
        default:
          e.memoizedState = null;
      }
    return e.child;
  }
  function qu(t, e) {
    !(e.mode & 1) &&
      t !== null &&
      ((t.alternate = null), (e.alternate = null), (e.flags |= 2));
  }
  function ri(t, e, r) {
    if (
      (t !== null && (e.dependencies = t.dependencies),
      (Ls |= e.lanes),
      !(r & e.childLanes))
    )
      return null;
    if (t !== null && e.child !== t.child) throw Error(j(153));
    if (e.child !== null) {
      for (
        t = e.child, r = $i(t, t.pendingProps), e.child = r, r.return = e;
        t.sibling !== null;

      )
        (t = t.sibling),
          (r = r.sibling = $i(t, t.pendingProps)),
          (r.return = e);
      r.sibling = null;
    }
    return e.child;
  }
  function fk(t, e, r) {
    switch (e.tag) {
      case 3:
        d_(e), Fo();
        break;
      case 5:
        zy(e);
        break;
      case 1:
        ir(e.type) && yc(e);
        break;
      case 4:
        jp(e, e.stateNode.containerInfo);
        break;
      case 10:
        var n = e.type._context,
          i = e.memoizedProps.value;
        Se(xc, n._currentValue), (n._currentValue = i);
        break;
      case 13:
        if (((n = e.memoizedState), n !== null))
          return n.dehydrated !== null
            ? (Se(je, je.current & 1), (e.flags |= 128), null)
            : r & e.child.childLanes
              ? f_(t, e, r)
              : (Se(je, je.current & 1),
                (t = ri(t, e, r)),
                t !== null ? t.sibling : null);
        Se(je, je.current & 1);
        break;
      case 19:
        if (((n = (r & e.childLanes) !== 0), t.flags & 128)) {
          if (n) return p_(t, e, r);
          e.flags |= 128;
        }
        if (
          ((i = e.memoizedState),
          i !== null &&
            ((i.rendering = null), (i.tail = null), (i.lastEffect = null)),
          Se(je, je.current),
          n)
        )
          break;
        return null;
      case 22:
      case 23:
        return (e.lanes = 0), c_(t, e, r);
    }
    return ri(t, e, r);
  }
  var m_, hf, g_, v_;
  m_ = function (t, e) {
    for (var r = e.child; r !== null; ) {
      if (r.tag === 5 || r.tag === 6) t.appendChild(r.stateNode);
      else if (r.tag !== 4 && r.child !== null) {
        (r.child.return = r), (r = r.child);
        continue;
      }
      if (r === e) break;
      for (; r.sibling === null; ) {
        if (r.return === null || r.return === e) return;
        r = r.return;
      }
      (r.sibling.return = r.return), (r = r.sibling);
    }
  };
  hf = function () {};
  g_ = function (t, e, r, n) {
    var i = t.memoizedProps;
    if (i !== n) {
      (t = e.stateNode), vs(Cn.current);
      var s = null;
      switch (r) {
        case "input":
          (i = jd(t, i)), (n = jd(t, n)), (s = []);
          break;
        case "select":
          (i = Me({}, i, { value: void 0 })),
            (n = Me({}, n, { value: void 0 })),
            (s = []);
          break;
        case "textarea":
          (i = Ld(t, i)), (n = Ld(t, n)), (s = []);
          break;
        default:
          typeof i.onClick != "function" &&
            typeof n.onClick == "function" &&
            (t.onclick = gc);
      }
      Md(r, n);
      var o;
      r = null;
      for (u in i)
        if (!n.hasOwnProperty(u) && i.hasOwnProperty(u) && i[u] != null)
          if (u === "style") {
            var a = i[u];
            for (o in a) a.hasOwnProperty(o) && (r || (r = {}), (r[o] = ""));
          } else
            u !== "dangerouslySetInnerHTML" &&
              u !== "children" &&
              u !== "suppressContentEditableWarning" &&
              u !== "suppressHydrationWarning" &&
              u !== "autoFocus" &&
              (sl.hasOwnProperty(u)
                ? s || (s = [])
                : (s = s || []).push(u, null));
      for (u in n) {
        var l = n[u];
        if (
          ((a = i != null ? i[u] : void 0),
          n.hasOwnProperty(u) && l !== a && (l != null || a != null))
        )
          if (u === "style")
            if (a) {
              for (o in a)
                !a.hasOwnProperty(o) ||
                  (l && l.hasOwnProperty(o)) ||
                  (r || (r = {}), (r[o] = ""));
              for (o in l)
                l.hasOwnProperty(o) &&
                  a[o] !== l[o] &&
                  (r || (r = {}), (r[o] = l[o]));
            } else r || (s || (s = []), s.push(u, r)), (r = l);
          else
            u === "dangerouslySetInnerHTML"
              ? ((l = l ? l.__html : void 0),
                (a = a ? a.__html : void 0),
                l != null && a !== l && (s = s || []).push(u, l))
              : u === "children"
                ? (typeof l != "string" && typeof l != "number") ||
                  (s = s || []).push(u, "" + l)
                : u !== "suppressContentEditableWarning" &&
                  u !== "suppressHydrationWarning" &&
                  (sl.hasOwnProperty(u)
                    ? (l != null && u === "onScroll" && be("scroll", t),
                      s || a === l || (s = []))
                    : (s = s || []).push(u, l));
      }
      r && (s = s || []).push("style", r);
      var u = s;
      (e.updateQueue = u) && (e.flags |= 4);
    }
  };
  v_ = function (t, e, r, n) {
    r !== n && (e.flags |= 4);
  };
  function va(t, e) {
    if (!Re)
      switch (t.tailMode) {
        case "hidden":
          e = t.tail;
          for (var r = null; e !== null; )
            e.alternate !== null && (r = e), (e = e.sibling);
          r === null ? (t.tail = null) : (r.sibling = null);
          break;
        case "collapsed":
          r = t.tail;
          for (var n = null; r !== null; )
            r.alternate !== null && (n = r), (r = r.sibling);
          n === null
            ? e || t.tail === null
              ? (t.tail = null)
              : (t.tail.sibling = null)
            : (n.sibling = null);
      }
  }
  function Rt(t) {
    var e = t.alternate !== null && t.alternate.child === t.child,
      r = 0,
      n = 0;
    if (e)
      for (var i = t.child; i !== null; )
        (r |= i.lanes | i.childLanes),
          (n |= i.subtreeFlags & 14680064),
          (n |= i.flags & 14680064),
          (i.return = t),
          (i = i.sibling);
    else
      for (i = t.child; i !== null; )
        (r |= i.lanes | i.childLanes),
          (n |= i.subtreeFlags),
          (n |= i.flags),
          (i.return = t),
          (i = i.sibling);
    return (t.subtreeFlags |= n), (t.childLanes = r), e;
  }
  function pk(t, e, r) {
    var n = e.pendingProps;
    switch ((Ep(e), e.tag)) {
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
        return Rt(e), null;
      case 1:
        return ir(e.type) && vc(), Rt(e), null;
      case 3:
        return (
          (n = e.stateNode),
          Wo(),
          Ee(nr),
          Ee(Dt),
          Ip(),
          n.pendingContext &&
            ((n.context = n.pendingContext), (n.pendingContext = null)),
          (t === null || t.child === null) &&
            (hu(e)
              ? (e.flags |= 4)
              : t === null ||
                (t.memoizedState.isDehydrated && !(e.flags & 256)) ||
                ((e.flags |= 1024), ln !== null && (_f(ln), (ln = null)))),
          hf(t, e),
          Rt(e),
          null
        );
      case 5:
        Np(e);
        var i = vs(vl.current);
        if (((r = e.type), t !== null && e.stateNode != null))
          g_(t, e, r, n, i),
            t.ref !== e.ref && ((e.flags |= 512), (e.flags |= 2097152));
        else {
          if (!n) {
            if (e.stateNode === null) throw Error(j(166));
            return Rt(e), null;
          }
          if (((t = vs(Cn.current)), hu(e))) {
            (n = e.stateNode), (r = e.type);
            var s = e.memoizedProps;
            switch (((n[Sn] = e), (n[ml] = s), (t = (e.mode & 1) !== 0), r)) {
              case "dialog":
                be("cancel", n), be("close", n);
                break;
              case "iframe":
              case "object":
              case "embed":
                be("load", n);
                break;
              case "video":
              case "audio":
                for (i = 0; i < Ta.length; i++) be(Ta[i], n);
                break;
              case "source":
                be("error", n);
                break;
              case "img":
              case "image":
              case "link":
                be("error", n), be("load", n);
                break;
              case "details":
                be("toggle", n);
                break;
              case "input":
                Lm(n, s), be("invalid", n);
                break;
              case "select":
                (n._wrapperState = { wasMultiple: !!s.multiple }),
                  be("invalid", n);
                break;
              case "textarea":
                Mm(n, s), be("invalid", n);
            }
            Md(r, s), (i = null);
            for (var o in s)
              if (s.hasOwnProperty(o)) {
                var a = s[o];
                o === "children"
                  ? typeof a == "string"
                    ? n.textContent !== a &&
                      (s.suppressHydrationWarning !== !0 &&
                        cu(n.textContent, a, t),
                      (i = ["children", a]))
                    : typeof a == "number" &&
                      n.textContent !== "" + a &&
                      (s.suppressHydrationWarning !== !0 &&
                        cu(n.textContent, a, t),
                      (i = ["children", "" + a]))
                  : sl.hasOwnProperty(o) &&
                    a != null &&
                    o === "onScroll" &&
                    be("scroll", n);
              }
            switch (r) {
              case "input":
                ru(n), Dm(n, s, !0);
                break;
              case "textarea":
                ru(n), $m(n);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof s.onClick == "function" && (n.onclick = gc);
            }
            (n = i), (e.updateQueue = n), n !== null && (e.flags |= 4);
          } else {
            (o = i.nodeType === 9 ? i : i.ownerDocument),
              t === "http://www.w3.org/1999/xhtml" && (t = Vv(r)),
              t === "http://www.w3.org/1999/xhtml"
                ? r === "script"
                  ? ((t = o.createElement("div")),
                    (t.innerHTML = "<script><\/script>"),
                    (t = t.removeChild(t.firstChild)))
                  : typeof n.is == "string"
                    ? (t = o.createElement(r, { is: n.is }))
                    : ((t = o.createElement(r)),
                      r === "select" &&
                        ((o = t),
                        n.multiple
                          ? (o.multiple = !0)
                          : n.size && (o.size = n.size)))
                : (t = o.createElementNS(t, r)),
              (t[Sn] = e),
              (t[ml] = n),
              m_(t, e, !1, !1),
              (e.stateNode = t);
            e: {
              switch (((o = $d(r, n)), r)) {
                case "dialog":
                  be("cancel", t), be("close", t), (i = n);
                  break;
                case "iframe":
                case "object":
                case "embed":
                  be("load", t), (i = n);
                  break;
                case "video":
                case "audio":
                  for (i = 0; i < Ta.length; i++) be(Ta[i], t);
                  i = n;
                  break;
                case "source":
                  be("error", t), (i = n);
                  break;
                case "img":
                case "image":
                case "link":
                  be("error", t), be("load", t), (i = n);
                  break;
                case "details":
                  be("toggle", t), (i = n);
                  break;
                case "input":
                  Lm(t, n), (i = jd(t, n)), be("invalid", t);
                  break;
                case "option":
                  i = n;
                  break;
                case "select":
                  (t._wrapperState = { wasMultiple: !!n.multiple }),
                    (i = Me({}, n, { value: void 0 })),
                    be("invalid", t);
                  break;
                case "textarea":
                  Mm(t, n), (i = Ld(t, n)), be("invalid", t);
                  break;
                default:
                  i = n;
              }
              Md(r, i), (a = i);
              for (s in a)
                if (a.hasOwnProperty(s)) {
                  var l = a[s];
                  s === "style"
                    ? Gv(t, l)
                    : s === "dangerouslySetInnerHTML"
                      ? ((l = l ? l.__html : void 0), l != null && qv(t, l))
                      : s === "children"
                        ? typeof l == "string"
                          ? (r !== "textarea" || l !== "") && ol(t, l)
                          : typeof l == "number" && ol(t, "" + l)
                        : s !== "suppressContentEditableWarning" &&
                          s !== "suppressHydrationWarning" &&
                          s !== "autoFocus" &&
                          (sl.hasOwnProperty(s)
                            ? l != null && s === "onScroll" && be("scroll", t)
                            : l != null && cp(t, s, l, o));
                }
              switch (r) {
                case "input":
                  ru(t), Dm(t, n, !1);
                  break;
                case "textarea":
                  ru(t), $m(t);
                  break;
                case "option":
                  n.value != null && t.setAttribute("value", "" + Wi(n.value));
                  break;
                case "select":
                  (t.multiple = !!n.multiple),
                    (s = n.value),
                    s != null
                      ? ko(t, !!n.multiple, s, !1)
                      : n.defaultValue != null &&
                        ko(t, !!n.multiple, n.defaultValue, !0);
                  break;
                default:
                  typeof i.onClick == "function" && (t.onclick = gc);
              }
              switch (r) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  n = !!n.autoFocus;
                  break e;
                case "img":
                  n = !0;
                  break e;
                default:
                  n = !1;
              }
            }
            n && (e.flags |= 4);
          }
          e.ref !== null && ((e.flags |= 512), (e.flags |= 2097152));
        }
        return Rt(e), null;
      case 6:
        if (t && e.stateNode != null) v_(t, e, t.memoizedProps, n);
        else {
          if (typeof n != "string" && e.stateNode === null) throw Error(j(166));
          if (((r = vs(vl.current)), vs(Cn.current), hu(e))) {
            if (
              ((n = e.stateNode),
              (r = e.memoizedProps),
              (n[Sn] = e),
              (s = n.nodeValue !== r) && ((t = Tr), t !== null))
            )
              switch (t.tag) {
                case 3:
                  cu(n.nodeValue, r, (t.mode & 1) !== 0);
                  break;
                case 5:
                  t.memoizedProps.suppressHydrationWarning !== !0 &&
                    cu(n.nodeValue, r, (t.mode & 1) !== 0);
              }
            s && (e.flags |= 4);
          } else
            (n = (r.nodeType === 9 ? r : r.ownerDocument).createTextNode(n)),
              (n[Sn] = e),
              (e.stateNode = n);
        }
        return Rt(e), null;
      case 13:
        if (
          (Ee(je),
          (n = e.memoizedState),
          t === null ||
            (t.memoizedState !== null && t.memoizedState.dehydrated !== null))
        ) {
          if (Re && Sr !== null && e.mode & 1 && !(e.flags & 128))
            Ly(), Fo(), (e.flags |= 98560), (s = !1);
          else if (((s = hu(e)), n !== null && n.dehydrated !== null)) {
            if (t === null) {
              if (!s) throw Error(j(318));
              if (
                ((s = e.memoizedState),
                (s = s !== null ? s.dehydrated : null),
                !s)
              )
                throw Error(j(317));
              s[Sn] = e;
            } else
              Fo(),
                !(e.flags & 128) && (e.memoizedState = null),
                (e.flags |= 4);
            Rt(e), (s = !1);
          } else ln !== null && (_f(ln), (ln = null)), (s = !0);
          if (!s) return e.flags & 65536 ? e : null;
        }
        return e.flags & 128
          ? ((e.lanes = r), e)
          : ((n = n !== null),
            n !== (t !== null && t.memoizedState !== null) &&
              n &&
              ((e.child.flags |= 8192),
              e.mode & 1 &&
                (t === null || je.current & 1 ? st === 0 && (st = 3) : qp())),
            e.updateQueue !== null && (e.flags |= 4),
            Rt(e),
            null);
      case 4:
        return (
          Wo(),
          hf(t, e),
          t === null && fl(e.stateNode.containerInfo),
          Rt(e),
          null
        );
      case 10:
        return Pp(e.type._context), Rt(e), null;
      case 17:
        return ir(e.type) && vc(), Rt(e), null;
      case 19:
        if ((Ee(je), (s = e.memoizedState), s === null)) return Rt(e), null;
        if (((n = (e.flags & 128) !== 0), (o = s.rendering), o === null))
          if (n) va(s, !1);
          else {
            if (st !== 0 || (t !== null && t.flags & 128))
              for (t = e.child; t !== null; ) {
                if (((o = bc(t)), o !== null)) {
                  for (
                    e.flags |= 128,
                      va(s, !1),
                      n = o.updateQueue,
                      n !== null && ((e.updateQueue = n), (e.flags |= 4)),
                      e.subtreeFlags = 0,
                      n = r,
                      r = e.child;
                    r !== null;

                  )
                    (s = r),
                      (t = n),
                      (s.flags &= 14680066),
                      (o = s.alternate),
                      o === null
                        ? ((s.childLanes = 0),
                          (s.lanes = t),
                          (s.child = null),
                          (s.subtreeFlags = 0),
                          (s.memoizedProps = null),
                          (s.memoizedState = null),
                          (s.updateQueue = null),
                          (s.dependencies = null),
                          (s.stateNode = null))
                        : ((s.childLanes = o.childLanes),
                          (s.lanes = o.lanes),
                          (s.child = o.child),
                          (s.subtreeFlags = 0),
                          (s.deletions = null),
                          (s.memoizedProps = o.memoizedProps),
                          (s.memoizedState = o.memoizedState),
                          (s.updateQueue = o.updateQueue),
                          (s.type = o.type),
                          (t = o.dependencies),
                          (s.dependencies =
                            t === null
                              ? null
                              : {
                                  lanes: t.lanes,
                                  firstContext: t.firstContext,
                                })),
                      (r = r.sibling);
                  return Se(je, (je.current & 1) | 2), e.child;
                }
                t = t.sibling;
              }
            s.tail !== null &&
              Ge() > Vo &&
              ((e.flags |= 128), (n = !0), va(s, !1), (e.lanes = 4194304));
          }
        else {
          if (!n)
            if (((t = bc(o)), t !== null)) {
              if (
                ((e.flags |= 128),
                (n = !0),
                (r = t.updateQueue),
                r !== null && ((e.updateQueue = r), (e.flags |= 4)),
                va(s, !0),
                s.tail === null &&
                  s.tailMode === "hidden" &&
                  !o.alternate &&
                  !Re)
              )
                return Rt(e), null;
            } else
              2 * Ge() - s.renderingStartTime > Vo &&
                r !== 1073741824 &&
                ((e.flags |= 128), (n = !0), va(s, !1), (e.lanes = 4194304));
          s.isBackwards
            ? ((o.sibling = e.child), (e.child = o))
            : ((r = s.last),
              r !== null ? (r.sibling = o) : (e.child = o),
              (s.last = o));
        }
        return s.tail !== null
          ? ((e = s.tail),
            (s.rendering = e),
            (s.tail = e.sibling),
            (s.renderingStartTime = Ge()),
            (e.sibling = null),
            (r = je.current),
            Se(je, n ? (r & 1) | 2 : r & 1),
            e)
          : (Rt(e), null);
      case 22:
      case 23:
        return (
          Vp(),
          (n = e.memoizedState !== null),
          t !== null && (t.memoizedState !== null) !== n && (e.flags |= 8192),
          n && e.mode & 1
            ? mr & 1073741824 &&
              (Rt(e), e.subtreeFlags & 6 && (e.flags |= 8192))
            : Rt(e),
          null
        );
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(j(156, e.tag));
  }
  function mk(t, e) {
    switch ((Ep(e), e.tag)) {
      case 1:
        return (
          ir(e.type) && vc(),
          (t = e.flags),
          t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 3:
        return (
          Wo(),
          Ee(nr),
          Ee(Dt),
          Ip(),
          (t = e.flags),
          t & 65536 && !(t & 128) ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 5:
        return Np(e), null;
      case 13:
        if (
          (Ee(je), (t = e.memoizedState), t !== null && t.dehydrated !== null)
        ) {
          if (e.alternate === null) throw Error(j(340));
          Fo();
        }
        return (
          (t = e.flags), t & 65536 ? ((e.flags = (t & -65537) | 128), e) : null
        );
      case 19:
        return Ee(je), null;
      case 4:
        return Wo(), null;
      case 10:
        return Pp(e.type._context), null;
      case 22:
      case 23:
        return Vp(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var pu = !1,
    jt = !1,
    gk = typeof WeakSet == "function" ? WeakSet : Set,
    M = null;
  function yo(t, e) {
    var r = t.ref;
    if (r !== null)
      if (typeof r == "function")
        try {
          r(null);
        } catch (n) {
          Fe(t, e, n);
        }
      else r.current = null;
  }
  function df(t, e, r) {
    try {
      r();
    } catch (n) {
      Fe(t, e, n);
    }
  }
  var Cg = !1;
  function vk(t, e) {
    if (((Gd = fc), (t = Sy()), kp(t))) {
      if ("selectionStart" in t)
        var r = { start: t.selectionStart, end: t.selectionEnd };
      else
        e: {
          r = ((r = t.ownerDocument) && r.defaultView) || window;
          var n = r.getSelection && r.getSelection();
          if (n && n.rangeCount !== 0) {
            r = n.anchorNode;
            var i = n.anchorOffset,
              s = n.focusNode;
            n = n.focusOffset;
            try {
              r.nodeType, s.nodeType;
            } catch {
              r = null;
              break e;
            }
            var o = 0,
              a = -1,
              l = -1,
              u = 0,
              c = 0,
              h = t,
              d = null;
            t: for (;;) {
              for (
                var f;
                h !== r || (i !== 0 && h.nodeType !== 3) || (a = o + i),
                  h !== s || (n !== 0 && h.nodeType !== 3) || (l = o + n),
                  h.nodeType === 3 && (o += h.nodeValue.length),
                  (f = h.firstChild) !== null;

              )
                (d = h), (h = f);
              for (;;) {
                if (h === t) break t;
                if (
                  (d === r && ++u === i && (a = o),
                  d === s && ++c === n && (l = o),
                  (f = h.nextSibling) !== null)
                )
                  break;
                (h = d), (d = h.parentNode);
              }
              h = f;
            }
            r = a === -1 || l === -1 ? null : { start: a, end: l };
          } else r = null;
        }
      r = r || { start: 0, end: 0 };
    } else r = null;
    for (
      Yd = { focusedElem: t, selectionRange: r }, fc = !1, M = e;
      M !== null;

    )
      if (((e = M), (t = e.child), (e.subtreeFlags & 1028) !== 0 && t !== null))
        (t.return = e), (M = t);
      else
        for (; M !== null; ) {
          e = M;
          try {
            var m = e.alternate;
            if (e.flags & 1024)
              switch (e.tag) {
                case 0:
                case 11:
                case 15:
                  break;
                case 1:
                  if (m !== null) {
                    var g = m.memoizedProps,
                      _ = m.memoizedState,
                      v = e.stateNode,
                      p = v.getSnapshotBeforeUpdate(
                        e.elementType === e.type ? g : sn(e.type, g),
                        _,
                      );
                    v.__reactInternalSnapshotBeforeUpdate = p;
                  }
                  break;
                case 3:
                  var y = e.stateNode.containerInfo;
                  y.nodeType === 1
                    ? (y.textContent = "")
                    : y.nodeType === 9 &&
                      y.documentElement &&
                      y.removeChild(y.documentElement);
                  break;
                case 5:
                case 6:
                case 4:
                case 17:
                  break;
                default:
                  throw Error(j(163));
              }
          } catch (x) {
            Fe(e, e.return, x);
          }
          if (((t = e.sibling), t !== null)) {
            (t.return = e.return), (M = t);
            break;
          }
          M = e.return;
        }
    return (m = Cg), (Cg = !1), m;
  }
  function Wa(t, e, r) {
    var n = e.updateQueue;
    if (((n = n !== null ? n.lastEffect : null), n !== null)) {
      var i = (n = n.next);
      do {
        if ((i.tag & t) === t) {
          var s = i.destroy;
          (i.destroy = void 0), s !== void 0 && df(e, r, s);
        }
        i = i.next;
      } while (i !== n);
    }
  }
  function uh(t, e) {
    if (
      ((e = e.updateQueue), (e = e !== null ? e.lastEffect : null), e !== null)
    ) {
      var r = (e = e.next);
      do {
        if ((r.tag & t) === t) {
          var n = r.create;
          r.destroy = n();
        }
        r = r.next;
      } while (r !== e);
    }
  }
  function ff(t) {
    var e = t.ref;
    if (e !== null) {
      var r = t.stateNode;
      switch (t.tag) {
        case 5:
          t = r;
          break;
        default:
          t = r;
      }
      typeof e == "function" ? e(t) : (e.current = t);
    }
  }
  function y_(t) {
    var e = t.alternate;
    e !== null && ((t.alternate = null), y_(e)),
      (t.child = null),
      (t.deletions = null),
      (t.sibling = null),
      t.tag === 5 &&
        ((e = t.stateNode),
        e !== null &&
          (delete e[Sn],
          delete e[ml],
          delete e[Qd],
          delete e[ZS],
          delete e[ek])),
      (t.stateNode = null),
      (t.return = null),
      (t.dependencies = null),
      (t.memoizedProps = null),
      (t.memoizedState = null),
      (t.pendingProps = null),
      (t.stateNode = null),
      (t.updateQueue = null);
  }
  function __(t) {
    return t.tag === 5 || t.tag === 3 || t.tag === 4;
  }
  function Rg(t) {
    e: for (;;) {
      for (; t.sibling === null; ) {
        if (t.return === null || __(t.return)) return null;
        t = t.return;
      }
      for (
        t.sibling.return = t.return, t = t.sibling;
        t.tag !== 5 && t.tag !== 6 && t.tag !== 18;

      ) {
        if (t.flags & 2 || t.child === null || t.tag === 4) continue e;
        (t.child.return = t), (t = t.child);
      }
      if (!(t.flags & 2)) return t.stateNode;
    }
  }
  function pf(t, e, r) {
    var n = t.tag;
    if (n === 5 || n === 6)
      (t = t.stateNode),
        e
          ? r.nodeType === 8
            ? r.parentNode.insertBefore(t, e)
            : r.insertBefore(t, e)
          : (r.nodeType === 8
              ? ((e = r.parentNode), e.insertBefore(t, r))
              : ((e = r), e.appendChild(t)),
            (r = r._reactRootContainer),
            r != null || e.onclick !== null || (e.onclick = gc));
    else if (n !== 4 && ((t = t.child), t !== null))
      for (pf(t, e, r), t = t.sibling; t !== null; )
        pf(t, e, r), (t = t.sibling);
  }
  function mf(t, e, r) {
    var n = t.tag;
    if (n === 5 || n === 6)
      (t = t.stateNode), e ? r.insertBefore(t, e) : r.appendChild(t);
    else if (n !== 4 && ((t = t.child), t !== null))
      for (mf(t, e, r), t = t.sibling; t !== null; )
        mf(t, e, r), (t = t.sibling);
  }
  var vt = null,
    an = !1;
  function pi(t, e, r) {
    for (r = r.child; r !== null; ) w_(t, e, r), (r = r.sibling);
  }
  function w_(t, e, r) {
    if (Tn && typeof Tn.onCommitFiberUnmount == "function")
      try {
        Tn.onCommitFiberUnmount(th, r);
      } catch {}
    switch (r.tag) {
      case 5:
        jt || yo(r, e);
      case 6:
        var n = vt,
          i = an;
        (vt = null),
          pi(t, e, r),
          (vt = n),
          (an = i),
          vt !== null &&
            (an
              ? ((t = vt),
                (r = r.stateNode),
                t.nodeType === 8
                  ? t.parentNode.removeChild(r)
                  : t.removeChild(r))
              : vt.removeChild(r.stateNode));
        break;
      case 18:
        vt !== null &&
          (an
            ? ((t = vt),
              (r = r.stateNode),
              t.nodeType === 8
                ? Kh(t.parentNode, r)
                : t.nodeType === 1 && Kh(t, r),
              cl(t))
            : Kh(vt, r.stateNode));
        break;
      case 4:
        (n = vt),
          (i = an),
          (vt = r.stateNode.containerInfo),
          (an = !0),
          pi(t, e, r),
          (vt = n),
          (an = i);
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (
          !jt &&
          ((n = r.updateQueue), n !== null && ((n = n.lastEffect), n !== null))
        ) {
          i = n = n.next;
          do {
            var s = i,
              o = s.destroy;
            (s = s.tag),
              o !== void 0 && (s & 2 || s & 4) && df(r, e, o),
              (i = i.next);
          } while (i !== n);
        }
        pi(t, e, r);
        break;
      case 1:
        if (
          !jt &&
          (yo(r, e),
          (n = r.stateNode),
          typeof n.componentWillUnmount == "function")
        )
          try {
            (n.props = r.memoizedProps),
              (n.state = r.memoizedState),
              n.componentWillUnmount();
          } catch (a) {
            Fe(r, e, a);
          }
        pi(t, e, r);
        break;
      case 21:
        pi(t, e, r);
        break;
      case 22:
        r.mode & 1
          ? ((jt = (n = jt) || r.memoizedState !== null), pi(t, e, r), (jt = n))
          : pi(t, e, r);
        break;
      default:
        pi(t, e, r);
    }
  }
  function Pg(t) {
    var e = t.updateQueue;
    if (e !== null) {
      t.updateQueue = null;
      var r = t.stateNode;
      r === null && (r = t.stateNode = new gk()),
        e.forEach(function (n) {
          var i = Tk.bind(null, t, n);
          r.has(n) || (r.add(n), n.then(i, i));
        });
    }
  }
  function en(t, e) {
    var r = e.deletions;
    if (r !== null)
      for (var n = 0; n < r.length; n++) {
        var i = r[n];
        try {
          var s = t,
            o = e,
            a = o;
          e: for (; a !== null; ) {
            switch (a.tag) {
              case 5:
                (vt = a.stateNode), (an = !1);
                break e;
              case 3:
                (vt = a.stateNode.containerInfo), (an = !0);
                break e;
              case 4:
                (vt = a.stateNode.containerInfo), (an = !0);
                break e;
            }
            a = a.return;
          }
          if (vt === null) throw Error(j(160));
          w_(s, o, i), (vt = null), (an = !1);
          var l = i.alternate;
          l !== null && (l.return = null), (i.return = null);
        } catch (u) {
          Fe(i, e, u);
        }
      }
    if (e.subtreeFlags & 12854)
      for (e = e.child; e !== null; ) x_(e, t), (e = e.sibling);
  }
  function x_(t, e) {
    var r = t.alternate,
      n = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if ((en(e, t), gn(t), n & 4)) {
          try {
            Wa(3, t, t.return), uh(3, t);
          } catch (g) {
            Fe(t, t.return, g);
          }
          try {
            Wa(5, t, t.return);
          } catch (g) {
            Fe(t, t.return, g);
          }
        }
        break;
      case 1:
        en(e, t), gn(t), n & 512 && r !== null && yo(r, r.return);
        break;
      case 5:
        if (
          (en(e, t),
          gn(t),
          n & 512 && r !== null && yo(r, r.return),
          t.flags & 32)
        ) {
          var i = t.stateNode;
          try {
            ol(i, "");
          } catch (g) {
            Fe(t, t.return, g);
          }
        }
        if (n & 4 && ((i = t.stateNode), i != null)) {
          var s = t.memoizedProps,
            o = r !== null ? r.memoizedProps : s,
            a = t.type,
            l = t.updateQueue;
          if (((t.updateQueue = null), l !== null))
            try {
              a === "input" && s.type === "radio" && s.name != null && Wv(i, s),
                $d(a, o);
              var u = $d(a, s);
              for (o = 0; o < l.length; o += 2) {
                var c = l[o],
                  h = l[o + 1];
                c === "style"
                  ? Gv(i, h)
                  : c === "dangerouslySetInnerHTML"
                    ? qv(i, h)
                    : c === "children"
                      ? ol(i, h)
                      : cp(i, c, h, u);
              }
              switch (a) {
                case "input":
                  Nd(i, s);
                  break;
                case "textarea":
                  Hv(i, s);
                  break;
                case "select":
                  var d = i._wrapperState.wasMultiple;
                  i._wrapperState.wasMultiple = !!s.multiple;
                  var f = s.value;
                  f != null
                    ? ko(i, !!s.multiple, f, !1)
                    : d !== !!s.multiple &&
                      (s.defaultValue != null
                        ? ko(i, !!s.multiple, s.defaultValue, !0)
                        : ko(i, !!s.multiple, s.multiple ? [] : "", !1));
              }
              i[ml] = s;
            } catch (g) {
              Fe(t, t.return, g);
            }
        }
        break;
      case 6:
        if ((en(e, t), gn(t), n & 4)) {
          if (t.stateNode === null) throw Error(j(162));
          (i = t.stateNode), (s = t.memoizedProps);
          try {
            i.nodeValue = s;
          } catch (g) {
            Fe(t, t.return, g);
          }
        }
        break;
      case 3:
        if (
          (en(e, t), gn(t), n & 4 && r !== null && r.memoizedState.isDehydrated)
        )
          try {
            cl(e.containerInfo);
          } catch (g) {
            Fe(t, t.return, g);
          }
        break;
      case 4:
        en(e, t), gn(t);
        break;
      case 13:
        en(e, t),
          gn(t),
          (i = t.child),
          i.flags & 8192 &&
            ((s = i.memoizedState !== null),
            (i.stateNode.isHidden = s),
            !s ||
              (i.alternate !== null && i.alternate.memoizedState !== null) ||
              (Wp = Ge())),
          n & 4 && Pg(t);
        break;
      case 22:
        if (
          ((c = r !== null && r.memoizedState !== null),
          t.mode & 1 ? ((jt = (u = jt) || c), en(e, t), (jt = u)) : en(e, t),
          gn(t),
          n & 8192)
        ) {
          if (
            ((u = t.memoizedState !== null),
            (t.stateNode.isHidden = u) && !c && t.mode & 1)
          )
            for (M = t, c = t.child; c !== null; ) {
              for (h = M = c; M !== null; ) {
                switch (((d = M), (f = d.child), d.tag)) {
                  case 0:
                  case 11:
                  case 14:
                  case 15:
                    Wa(4, d, d.return);
                    break;
                  case 1:
                    yo(d, d.return);
                    var m = d.stateNode;
                    if (typeof m.componentWillUnmount == "function") {
                      (n = d), (r = d.return);
                      try {
                        (e = n),
                          (m.props = e.memoizedProps),
                          (m.state = e.memoizedState),
                          m.componentWillUnmount();
                      } catch (g) {
                        Fe(n, r, g);
                      }
                    }
                    break;
                  case 5:
                    yo(d, d.return);
                    break;
                  case 22:
                    if (d.memoizedState !== null) {
                      Ag(h);
                      continue;
                    }
                }
                f !== null ? ((f.return = d), (M = f)) : Ag(h);
              }
              c = c.sibling;
            }
          e: for (c = null, h = t; ; ) {
            if (h.tag === 5) {
              if (c === null) {
                c = h;
                try {
                  (i = h.stateNode),
                    u
                      ? ((s = i.style),
                        typeof s.setProperty == "function"
                          ? s.setProperty("display", "none", "important")
                          : (s.display = "none"))
                      : ((a = h.stateNode),
                        (l = h.memoizedProps.style),
                        (o =
                          l != null && l.hasOwnProperty("display")
                            ? l.display
                            : null),
                        (a.style.display = Kv("display", o)));
                } catch (g) {
                  Fe(t, t.return, g);
                }
              }
            } else if (h.tag === 6) {
              if (c === null)
                try {
                  h.stateNode.nodeValue = u ? "" : h.memoizedProps;
                } catch (g) {
                  Fe(t, t.return, g);
                }
            } else if (
              ((h.tag !== 22 && h.tag !== 23) ||
                h.memoizedState === null ||
                h === t) &&
              h.child !== null
            ) {
              (h.child.return = h), (h = h.child);
              continue;
            }
            if (h === t) break e;
            for (; h.sibling === null; ) {
              if (h.return === null || h.return === t) break e;
              c === h && (c = null), (h = h.return);
            }
            c === h && (c = null),
              (h.sibling.return = h.return),
              (h = h.sibling);
          }
        }
        break;
      case 19:
        en(e, t), gn(t), n & 4 && Pg(t);
        break;
      case 21:
        break;
      default:
        en(e, t), gn(t);
    }
  }
  function gn(t) {
    var e = t.flags;
    if (e & 2) {
      try {
        e: {
          for (var r = t.return; r !== null; ) {
            if (__(r)) {
              var n = r;
              break e;
            }
            r = r.return;
          }
          throw Error(j(160));
        }
        switch (n.tag) {
          case 5:
            var i = n.stateNode;
            n.flags & 32 && (ol(i, ""), (n.flags &= -33));
            var s = Rg(t);
            mf(t, s, i);
            break;
          case 3:
          case 4:
            var o = n.stateNode.containerInfo,
              a = Rg(t);
            pf(t, a, o);
            break;
          default:
            throw Error(j(161));
        }
      } catch (l) {
        Fe(t, t.return, l);
      }
      t.flags &= -3;
    }
    e & 4096 && (t.flags &= -4097);
  }
  function yk(t, e, r) {
    (M = t), S_(t);
  }
  function S_(t, e, r) {
    for (var n = (t.mode & 1) !== 0; M !== null; ) {
      var i = M,
        s = i.child;
      if (i.tag === 22 && n) {
        var o = i.memoizedState !== null || pu;
        if (!o) {
          var a = i.alternate,
            l = (a !== null && a.memoizedState !== null) || jt;
          a = pu;
          var u = jt;
          if (((pu = o), (jt = l) && !u))
            for (M = i; M !== null; )
              (o = M),
                (l = o.child),
                o.tag === 22 && o.memoizedState !== null
                  ? jg(i)
                  : l !== null
                    ? ((l.return = o), (M = l))
                    : jg(i);
          for (; s !== null; ) (M = s), S_(s), (s = s.sibling);
          (M = i), (pu = a), (jt = u);
        }
        Og(t);
      } else
        i.subtreeFlags & 8772 && s !== null ? ((s.return = i), (M = s)) : Og(t);
    }
  }
  function Og(t) {
    for (; M !== null; ) {
      var e = M;
      if (e.flags & 8772) {
        var r = e.alternate;
        try {
          if (e.flags & 8772)
            switch (e.tag) {
              case 0:
              case 11:
              case 15:
                jt || uh(5, e);
                break;
              case 1:
                var n = e.stateNode;
                if (e.flags & 4 && !jt)
                  if (r === null) n.componentDidMount();
                  else {
                    var i =
                      e.elementType === e.type
                        ? r.memoizedProps
                        : sn(e.type, r.memoizedProps);
                    n.componentDidUpdate(
                      i,
                      r.memoizedState,
                      n.__reactInternalSnapshotBeforeUpdate,
                    );
                  }
                var s = e.updateQueue;
                s !== null && pg(e, s, n);
                break;
              case 3:
                var o = e.updateQueue;
                if (o !== null) {
                  if (((r = null), e.child !== null))
                    switch (e.child.tag) {
                      case 5:
                        r = e.child.stateNode;
                        break;
                      case 1:
                        r = e.child.stateNode;
                    }
                  pg(e, o, r);
                }
                break;
              case 5:
                var a = e.stateNode;
                if (r === null && e.flags & 4) {
                  r = a;
                  var l = e.memoizedProps;
                  switch (e.type) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                      l.autoFocus && r.focus();
                      break;
                    case "img":
                      l.src && (r.src = l.src);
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
                if (e.memoizedState === null) {
                  var u = e.alternate;
                  if (u !== null) {
                    var c = u.memoizedState;
                    if (c !== null) {
                      var h = c.dehydrated;
                      h !== null && cl(h);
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
                throw Error(j(163));
            }
          jt || (e.flags & 512 && ff(e));
        } catch (d) {
          Fe(e, e.return, d);
        }
      }
      if (e === t) {
        M = null;
        break;
      }
      if (((r = e.sibling), r !== null)) {
        (r.return = e.return), (M = r);
        break;
      }
      M = e.return;
    }
  }
  function Ag(t) {
    for (; M !== null; ) {
      var e = M;
      if (e === t) {
        M = null;
        break;
      }
      var r = e.sibling;
      if (r !== null) {
        (r.return = e.return), (M = r);
        break;
      }
      M = e.return;
    }
  }
  function jg(t) {
    for (; M !== null; ) {
      var e = M;
      try {
        switch (e.tag) {
          case 0:
          case 11:
          case 15:
            var r = e.return;
            try {
              uh(4, e);
            } catch (l) {
              Fe(e, r, l);
            }
            break;
          case 1:
            var n = e.stateNode;
            if (typeof n.componentDidMount == "function") {
              var i = e.return;
              try {
                n.componentDidMount();
              } catch (l) {
                Fe(e, i, l);
              }
            }
            var s = e.return;
            try {
              ff(e);
            } catch (l) {
              Fe(e, s, l);
            }
            break;
          case 5:
            var o = e.return;
            try {
              ff(e);
            } catch (l) {
              Fe(e, o, l);
            }
        }
      } catch (l) {
        Fe(e, e.return, l);
      }
      if (e === t) {
        M = null;
        break;
      }
      var a = e.sibling;
      if (a !== null) {
        (a.return = e.return), (M = a);
        break;
      }
      M = e.return;
    }
  }
  var _k = Math.ceil,
    Cc = si.ReactCurrentDispatcher,
    Fp = si.ReactCurrentOwner,
    Vr = si.ReactCurrentBatchConfig,
    de = 0,
    dt = null,
    et = null,
    _t = 0,
    mr = 0,
    _o = Xi(0),
    st = 0,
    xl = null,
    Ls = 0,
    ch = 0,
    Bp = 0,
    Ha = null,
    Zt = null,
    Wp = 0,
    Vo = 1 / 0,
    $n = null,
    Rc = !1,
    gf = null,
    Di = null,
    mu = !1,
    bi = null,
    Pc = 0,
    Va = 0,
    vf = null,
    Ku = -1,
    Gu = 0;
  function Kt() {
    return de & 6 ? Ge() : Ku !== -1 ? Ku : (Ku = Ge());
  }
  function Mi(t) {
    return t.mode & 1
      ? de & 2 && _t !== 0
        ? _t & -_t
        : rk.transition !== null
          ? (Gu === 0 && (Gu = oy()), Gu)
          : ((t = ve),
            t !== 0 ||
              ((t = window.event), (t = t === void 0 ? 16 : fy(t.type))),
            t)
      : 1;
  }
  function hn(t, e, r, n) {
    if (50 < Va) throw ((Va = 0), (vf = null), Error(j(185)));
    Vl(t, r, n),
      (!(de & 2) || t !== dt) &&
        (t === dt && (!(de & 2) && (ch |= r), st === 4 && wi(t, _t)),
        sr(t, n),
        r === 1 &&
          de === 0 &&
          !(e.mode & 1) &&
          ((Vo = Ge() + 500), oh && Ji()));
  }
  function sr(t, e) {
    var r = t.callbackNode;
    rS(t, e);
    var n = dc(t, t === dt ? _t : 0);
    if (n === 0)
      r !== null && Fm(r), (t.callbackNode = null), (t.callbackPriority = 0);
    else if (((e = n & -n), t.callbackPriority !== e)) {
      if ((r != null && Fm(r), e === 1))
        t.tag === 0 ? tk(Ng.bind(null, t)) : jy(Ng.bind(null, t)),
          JS(function () {
            !(de & 6) && Ji();
          }),
          (r = null);
      else {
        switch (ay(n)) {
          case 1:
            r = mp;
            break;
          case 4:
            r = iy;
            break;
          case 16:
            r = hc;
            break;
          case 536870912:
            r = sy;
            break;
          default:
            r = hc;
        }
        r = O_(r, k_.bind(null, t));
      }
      (t.callbackPriority = e), (t.callbackNode = r);
    }
  }
  function k_(t, e) {
    if (((Ku = -1), (Gu = 0), de & 6)) throw Error(j(327));
    var r = t.callbackNode;
    if (Ro() && t.callbackNode !== r) return null;
    var n = dc(t, t === dt ? _t : 0);
    if (n === 0) return null;
    if (n & 30 || n & t.expiredLanes || e) e = Oc(t, n);
    else {
      e = n;
      var i = de;
      de |= 2;
      var s = E_();
      (dt !== t || _t !== e) && (($n = null), (Vo = Ge() + 500), ks(t, e));
      do
        try {
          Sk();
          break;
        } catch (a) {
          b_(t, a);
        }
      while (!0);
      Rp(),
        (Cc.current = s),
        (de = i),
        et !== null ? (e = 0) : ((dt = null), (_t = 0), (e = st));
    }
    if (e !== 0) {
      if (
        (e === 2 && ((i = Wd(t)), i !== 0 && ((n = i), (e = yf(t, i)))),
        e === 1)
      )
        throw ((r = xl), ks(t, 0), wi(t, n), sr(t, Ge()), r);
      if (e === 6) wi(t, n);
      else {
        if (
          ((i = t.current.alternate),
          !(n & 30) &&
            !wk(i) &&
            ((e = Oc(t, n)),
            e === 2 && ((s = Wd(t)), s !== 0 && ((n = s), (e = yf(t, s)))),
            e === 1))
        )
          throw ((r = xl), ks(t, 0), wi(t, n), sr(t, Ge()), r);
        switch (((t.finishedWork = i), (t.finishedLanes = n), e)) {
          case 0:
          case 1:
            throw Error(j(345));
          case 2:
            us(t, Zt, $n);
            break;
          case 3:
            if (
              (wi(t, n),
              (n & 130023424) === n && ((e = Wp + 500 - Ge()), 10 < e))
            ) {
              if (dc(t, 0) !== 0) break;
              if (((i = t.suspendedLanes), (i & n) !== n)) {
                Kt(), (t.pingedLanes |= t.suspendedLanes & i);
                break;
              }
              t.timeoutHandle = Jd(us.bind(null, t, Zt, $n), e);
              break;
            }
            us(t, Zt, $n);
            break;
          case 4:
            if ((wi(t, n), (n & 4194240) === n)) break;
            for (e = t.eventTimes, i = -1; 0 < n; ) {
              var o = 31 - cn(n);
              (s = 1 << o), (o = e[o]), o > i && (i = o), (n &= ~s);
            }
            if (
              ((n = i),
              (n = Ge() - n),
              (n =
                (120 > n
                  ? 120
                  : 480 > n
                    ? 480
                    : 1080 > n
                      ? 1080
                      : 1920 > n
                        ? 1920
                        : 3e3 > n
                          ? 3e3
                          : 4320 > n
                            ? 4320
                            : 1960 * _k(n / 1960)) - n),
              10 < n)
            ) {
              t.timeoutHandle = Jd(us.bind(null, t, Zt, $n), n);
              break;
            }
            us(t, Zt, $n);
            break;
          case 5:
            us(t, Zt, $n);
            break;
          default:
            throw Error(j(329));
        }
      }
    }
    return sr(t, Ge()), t.callbackNode === r ? k_.bind(null, t) : null;
  }
  function yf(t, e) {
    var r = Ha;
    return (
      t.current.memoizedState.isDehydrated && (ks(t, e).flags |= 256),
      (t = Oc(t, e)),
      t !== 2 && ((e = Zt), (Zt = r), e !== null && _f(e)),
      t
    );
  }
  function _f(t) {
    Zt === null ? (Zt = t) : Zt.push.apply(Zt, t);
  }
  function wk(t) {
    for (var e = t; ; ) {
      if (e.flags & 16384) {
        var r = e.updateQueue;
        if (r !== null && ((r = r.stores), r !== null))
          for (var n = 0; n < r.length; n++) {
            var i = r[n],
              s = i.getSnapshot;
            i = i.value;
            try {
              if (!dn(s(), i)) return !1;
            } catch {
              return !1;
            }
          }
      }
      if (((r = e.child), e.subtreeFlags & 16384 && r !== null))
        (r.return = e), (e = r);
      else {
        if (e === t) break;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t) return !0;
          e = e.return;
        }
        (e.sibling.return = e.return), (e = e.sibling);
      }
    }
    return !0;
  }
  function wi(t, e) {
    for (
      e &= ~Bp,
        e &= ~ch,
        t.suspendedLanes |= e,
        t.pingedLanes &= ~e,
        t = t.expirationTimes;
      0 < e;

    ) {
      var r = 31 - cn(e),
        n = 1 << r;
      (t[r] = -1), (e &= ~n);
    }
  }
  function Ng(t) {
    if (de & 6) throw Error(j(327));
    Ro();
    var e = dc(t, 0);
    if (!(e & 1)) return sr(t, Ge()), null;
    var r = Oc(t, e);
    if (t.tag !== 0 && r === 2) {
      var n = Wd(t);
      n !== 0 && ((e = n), (r = yf(t, n)));
    }
    if (r === 1) throw ((r = xl), ks(t, 0), wi(t, e), sr(t, Ge()), r);
    if (r === 6) throw Error(j(345));
    return (
      (t.finishedWork = t.current.alternate),
      (t.finishedLanes = e),
      us(t, Zt, $n),
      sr(t, Ge()),
      null
    );
  }
  function Hp(t, e) {
    var r = de;
    de |= 1;
    try {
      return t(e);
    } finally {
      (de = r), de === 0 && ((Vo = Ge() + 500), oh && Ji());
    }
  }
  function Ds(t) {
    bi !== null && bi.tag === 0 && !(de & 6) && Ro();
    var e = de;
    de |= 1;
    var r = Vr.transition,
      n = ve;
    try {
      if (((Vr.transition = null), (ve = 1), t)) return t();
    } finally {
      (ve = n), (Vr.transition = r), (de = e), !(de & 6) && Ji();
    }
  }
  function Vp() {
    (mr = _o.current), Ee(_o);
  }
  function ks(t, e) {
    (t.finishedWork = null), (t.finishedLanes = 0);
    var r = t.timeoutHandle;
    if ((r !== -1 && ((t.timeoutHandle = -1), XS(r)), et !== null))
      for (r = et.return; r !== null; ) {
        var n = r;
        switch ((Ep(n), n.tag)) {
          case 1:
            (n = n.type.childContextTypes), n != null && vc();
            break;
          case 3:
            Wo(), Ee(nr), Ee(Dt), Ip();
            break;
          case 5:
            Np(n);
            break;
          case 4:
            Wo();
            break;
          case 13:
            Ee(je);
            break;
          case 19:
            Ee(je);
            break;
          case 10:
            Pp(n.type._context);
            break;
          case 22:
          case 23:
            Vp();
        }
        r = r.return;
      }
    if (
      ((dt = t),
      (et = t = $i(t.current, null)),
      (_t = mr = e),
      (st = 0),
      (xl = null),
      (Bp = ch = Ls = 0),
      (Zt = Ha = null),
      gs !== null)
    ) {
      for (e = 0; e < gs.length; e++)
        if (((r = gs[e]), (n = r.interleaved), n !== null)) {
          r.interleaved = null;
          var i = n.next,
            s = r.pending;
          if (s !== null) {
            var o = s.next;
            (s.next = i), (n.next = o);
          }
          r.pending = n;
        }
      gs = null;
    }
    return t;
  }
  function b_(t, e) {
    do {
      var r = et;
      try {
        if ((Rp(), (Hu.current = Tc), Ec)) {
          for (var n = Le.memoizedState; n !== null; ) {
            var i = n.queue;
            i !== null && (i.pending = null), (n = n.next);
          }
          Ec = !1;
        }
        if (
          ((Is = 0),
          (ht = nt = Le = null),
          (Ba = !1),
          (yl = 0),
          (Fp.current = null),
          r === null || r.return === null)
        ) {
          (st = 1), (xl = e), (et = null);
          break;
        }
        e: {
          var s = t,
            o = r.return,
            a = r,
            l = e;
          if (
            ((e = _t),
            (a.flags |= 32768),
            l !== null && typeof l == "object" && typeof l.then == "function")
          ) {
            var u = l,
              c = a,
              h = c.tag;
            if (!(c.mode & 1) && (h === 0 || h === 11 || h === 15)) {
              var d = c.alternate;
              d
                ? ((c.updateQueue = d.updateQueue),
                  (c.memoizedState = d.memoizedState),
                  (c.lanes = d.lanes))
                : ((c.updateQueue = null), (c.memoizedState = null));
            }
            var f = wg(o);
            if (f !== null) {
              (f.flags &= -257),
                xg(f, o, a, s, e),
                f.mode & 1 && _g(s, u, e),
                (e = f),
                (l = u);
              var m = e.updateQueue;
              if (m === null) {
                var g = new Set();
                g.add(l), (e.updateQueue = g);
              } else m.add(l);
              break e;
            } else {
              if (!(e & 1)) {
                _g(s, u, e), qp();
                break e;
              }
              l = Error(j(426));
            }
          } else if (Re && a.mode & 1) {
            var _ = wg(o);
            if (_ !== null) {
              !(_.flags & 65536) && (_.flags |= 256),
                xg(_, o, a, s, e),
                Tp(Ho(l, a));
              break e;
            }
          }
          (s = l = Ho(l, a)),
            st !== 4 && (st = 2),
            Ha === null ? (Ha = [s]) : Ha.push(s),
            (s = o);
          do {
            switch (s.tag) {
              case 3:
                (s.flags |= 65536), (e &= -e), (s.lanes |= e);
                var v = a_(s, l, e);
                fg(s, v);
                break e;
              case 1:
                a = l;
                var p = s.type,
                  y = s.stateNode;
                if (
                  !(s.flags & 128) &&
                  (typeof p.getDerivedStateFromError == "function" ||
                    (y !== null &&
                      typeof y.componentDidCatch == "function" &&
                      (Di === null || !Di.has(y))))
                ) {
                  (s.flags |= 65536), (e &= -e), (s.lanes |= e);
                  var x = l_(s, a, e);
                  fg(s, x);
                  break e;
                }
            }
            s = s.return;
          } while (s !== null);
        }
        C_(r);
      } catch (S) {
        (e = S), et === r && r !== null && (et = r = r.return);
        continue;
      }
      break;
    } while (!0);
  }
  function E_() {
    var t = Cc.current;
    return (Cc.current = Tc), t === null ? Tc : t;
  }
  function qp() {
    (st === 0 || st === 3 || st === 2) && (st = 4),
      dt === null || (!(Ls & 268435455) && !(ch & 268435455)) || wi(dt, _t);
  }
  function Oc(t, e) {
    var r = de;
    de |= 2;
    var n = E_();
    (dt !== t || _t !== e) && (($n = null), ks(t, e));
    do
      try {
        xk();
        break;
      } catch (i) {
        b_(t, i);
      }
    while (!0);
    if ((Rp(), (de = r), (Cc.current = n), et !== null)) throw Error(j(261));
    return (dt = null), (_t = 0), st;
  }
  function xk() {
    for (; et !== null; ) T_(et);
  }
  function Sk() {
    for (; et !== null && !K1(); ) T_(et);
  }
  function T_(t) {
    var e = P_(t.alternate, t, mr);
    (t.memoizedProps = t.pendingProps),
      e === null ? C_(t) : (et = e),
      (Fp.current = null);
  }
  function C_(t) {
    var e = t;
    do {
      var r = e.alternate;
      if (((t = e.return), e.flags & 32768)) {
        if (((r = mk(r, e)), r !== null)) {
          (r.flags &= 32767), (et = r);
          return;
        }
        if (t !== null)
          (t.flags |= 32768), (t.subtreeFlags = 0), (t.deletions = null);
        else {
          (st = 6), (et = null);
          return;
        }
      } else if (((r = pk(r, e, mr)), r !== null)) {
        et = r;
        return;
      }
      if (((e = e.sibling), e !== null)) {
        et = e;
        return;
      }
      et = e = t;
    } while (e !== null);
    st === 0 && (st = 5);
  }
  function us(t, e, r) {
    var n = ve,
      i = Vr.transition;
    try {
      (Vr.transition = null), (ve = 1), kk(t, e, r, n);
    } finally {
      (Vr.transition = i), (ve = n);
    }
    return null;
  }
  function kk(t, e, r, n) {
    do Ro();
    while (bi !== null);
    if (de & 6) throw Error(j(327));
    r = t.finishedWork;
    var i = t.finishedLanes;
    if (r === null) return null;
    if (((t.finishedWork = null), (t.finishedLanes = 0), r === t.current))
      throw Error(j(177));
    (t.callbackNode = null), (t.callbackPriority = 0);
    var s = r.lanes | r.childLanes;
    if (
      (nS(t, s),
      t === dt && ((et = dt = null), (_t = 0)),
      (!(r.subtreeFlags & 2064) && !(r.flags & 2064)) ||
        mu ||
        ((mu = !0),
        O_(hc, function () {
          return Ro(), null;
        })),
      (s = (r.flags & 15990) !== 0),
      r.subtreeFlags & 15990 || s)
    ) {
      (s = Vr.transition), (Vr.transition = null);
      var o = ve;
      ve = 1;
      var a = de;
      (de |= 4),
        (Fp.current = null),
        vk(t, r),
        x_(r, t),
        WS(Yd),
        (fc = !!Gd),
        (Yd = Gd = null),
        (t.current = r),
        yk(r),
        G1(),
        (de = a),
        (ve = o),
        (Vr.transition = s);
    } else t.current = r;
    if (
      (mu && ((mu = !1), (bi = t), (Pc = i)),
      (s = t.pendingLanes),
      s === 0 && (Di = null),
      J1(r.stateNode),
      sr(t, Ge()),
      e !== null)
    )
      for (n = t.onRecoverableError, r = 0; r < e.length; r++)
        (i = e[r]), n(i.value, { componentStack: i.stack, digest: i.digest });
    if (Rc) throw ((Rc = !1), (t = gf), (gf = null), t);
    return (
      Pc & 1 && t.tag !== 0 && Ro(),
      (s = t.pendingLanes),
      s & 1 ? (t === vf ? Va++ : ((Va = 0), (vf = t))) : (Va = 0),
      Ji(),
      null
    );
  }
  function Ro() {
    if (bi !== null) {
      var t = ay(Pc),
        e = Vr.transition,
        r = ve;
      try {
        if (((Vr.transition = null), (ve = 16 > t ? 16 : t), bi === null))
          var n = !1;
        else {
          if (((t = bi), (bi = null), (Pc = 0), de & 6)) throw Error(j(331));
          var i = de;
          for (de |= 4, M = t.current; M !== null; ) {
            var s = M,
              o = s.child;
            if (M.flags & 16) {
              var a = s.deletions;
              if (a !== null) {
                for (var l = 0; l < a.length; l++) {
                  var u = a[l];
                  for (M = u; M !== null; ) {
                    var c = M;
                    switch (c.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Wa(8, c, s);
                    }
                    var h = c.child;
                    if (h !== null) (h.return = c), (M = h);
                    else
                      for (; M !== null; ) {
                        c = M;
                        var d = c.sibling,
                          f = c.return;
                        if ((y_(c), c === u)) {
                          M = null;
                          break;
                        }
                        if (d !== null) {
                          (d.return = f), (M = d);
                          break;
                        }
                        M = f;
                      }
                  }
                }
                var m = s.alternate;
                if (m !== null) {
                  var g = m.child;
                  if (g !== null) {
                    m.child = null;
                    do {
                      var _ = g.sibling;
                      (g.sibling = null), (g = _);
                    } while (g !== null);
                  }
                }
                M = s;
              }
            }
            if (s.subtreeFlags & 2064 && o !== null) (o.return = s), (M = o);
            else
              e: for (; M !== null; ) {
                if (((s = M), s.flags & 2048))
                  switch (s.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Wa(9, s, s.return);
                  }
                var v = s.sibling;
                if (v !== null) {
                  (v.return = s.return), (M = v);
                  break e;
                }
                M = s.return;
              }
          }
          var p = t.current;
          for (M = p; M !== null; ) {
            o = M;
            var y = o.child;
            if (o.subtreeFlags & 2064 && y !== null) (y.return = o), (M = y);
            else
              e: for (o = p; M !== null; ) {
                if (((a = M), a.flags & 2048))
                  try {
                    switch (a.tag) {
                      case 0:
                      case 11:
                      case 15:
                        uh(9, a);
                    }
                  } catch (S) {
                    Fe(a, a.return, S);
                  }
                if (a === o) {
                  M = null;
                  break e;
                }
                var x = a.sibling;
                if (x !== null) {
                  (x.return = a.return), (M = x);
                  break e;
                }
                M = a.return;
              }
          }
          if (
            ((de = i),
            Ji(),
            Tn && typeof Tn.onPostCommitFiberRoot == "function")
          )
            try {
              Tn.onPostCommitFiberRoot(th, t);
            } catch {}
          n = !0;
        }
        return n;
      } finally {
        (ve = r), (Vr.transition = e);
      }
    }
    return !1;
  }
  function Ig(t, e, r) {
    (e = Ho(r, e)),
      (e = a_(t, e, 1)),
      (t = Li(t, e, 1)),
      (e = Kt()),
      t !== null && (Vl(t, 1, e), sr(t, e));
  }
  function Fe(t, e, r) {
    if (t.tag === 3) Ig(t, t, r);
    else
      for (; e !== null; ) {
        if (e.tag === 3) {
          Ig(e, t, r);
          break;
        } else if (e.tag === 1) {
          var n = e.stateNode;
          if (
            typeof e.type.getDerivedStateFromError == "function" ||
            (typeof n.componentDidCatch == "function" &&
              (Di === null || !Di.has(n)))
          ) {
            (t = Ho(r, t)),
              (t = l_(e, t, 1)),
              (e = Li(e, t, 1)),
              (t = Kt()),
              e !== null && (Vl(e, 1, t), sr(e, t));
            break;
          }
        }
        e = e.return;
      }
  }
  function bk(t, e, r) {
    var n = t.pingCache;
    n !== null && n.delete(e),
      (e = Kt()),
      (t.pingedLanes |= t.suspendedLanes & r),
      dt === t &&
        (_t & r) === r &&
        (st === 4 || (st === 3 && (_t & 130023424) === _t && 500 > Ge() - Wp)
          ? ks(t, 0)
          : (Bp |= r)),
      sr(t, e);
  }
  function R_(t, e) {
    e === 0 &&
      (t.mode & 1
        ? ((e = su), (su <<= 1), !(su & 130023424) && (su = 4194304))
        : (e = 1));
    var r = Kt();
    (t = ti(t, e)), t !== null && (Vl(t, e, r), sr(t, r));
  }
  function Ek(t) {
    var e = t.memoizedState,
      r = 0;
    e !== null && (r = e.retryLane), R_(t, r);
  }
  function Tk(t, e) {
    var r = 0;
    switch (t.tag) {
      case 13:
        var n = t.stateNode,
          i = t.memoizedState;
        i !== null && (r = i.retryLane);
        break;
      case 19:
        n = t.stateNode;
        break;
      default:
        throw Error(j(314));
    }
    n !== null && n.delete(e), R_(t, r);
  }
  var P_;
  P_ = function (t, e, r) {
    if (t !== null)
      if (t.memoizedProps !== e.pendingProps || nr.current) rr = !0;
      else {
        if (!(t.lanes & r) && !(e.flags & 128)) return (rr = !1), fk(t, e, r);
        rr = !!(t.flags & 131072);
      }
    else (rr = !1), Re && e.flags & 1048576 && Ny(e, wc, e.index);
    switch (((e.lanes = 0), e.tag)) {
      case 2:
        var n = e.type;
        qu(t, e), (t = e.pendingProps);
        var i = zo(e, Dt.current);
        Co(e, r), (i = Dp(null, e, n, t, i, r));
        var s = Mp();
        return (
          (e.flags |= 1),
          typeof i == "object" &&
          i !== null &&
          typeof i.render == "function" &&
          i.$$typeof === void 0
            ? ((e.tag = 1),
              (e.memoizedState = null),
              (e.updateQueue = null),
              ir(n) ? ((s = !0), yc(e)) : (s = !1),
              (e.memoizedState =
                i.state !== null && i.state !== void 0 ? i.state : null),
              Ap(e),
              (i.updater = lh),
              (e.stateNode = i),
              (i._reactInternals = e),
              sf(e, n, t, r),
              (e = lf(null, e, n, !0, s, r)))
            : ((e.tag = 0), Re && s && bp(e), Wt(null, e, i, r), (e = e.child)),
          e
        );
      case 16:
        n = e.elementType;
        e: {
          switch (
            (qu(t, e),
            (t = e.pendingProps),
            (i = n._init),
            (n = i(n._payload)),
            (e.type = n),
            (i = e.tag = Rk(n)),
            (t = sn(n, t)),
            i)
          ) {
            case 0:
              e = af(null, e, n, t, r);
              break e;
            case 1:
              e = bg(null, e, n, t, r);
              break e;
            case 11:
              e = Sg(null, e, n, t, r);
              break e;
            case 14:
              e = kg(null, e, n, sn(n.type, t), r);
              break e;
          }
          throw Error(j(306, n, ""));
        }
        return e;
      case 0:
        return (
          (n = e.type),
          (i = e.pendingProps),
          (i = e.elementType === n ? i : sn(n, i)),
          af(t, e, n, i, r)
        );
      case 1:
        return (
          (n = e.type),
          (i = e.pendingProps),
          (i = e.elementType === n ? i : sn(n, i)),
          bg(t, e, n, i, r)
        );
      case 3:
        e: {
          if ((d_(e), t === null)) throw Error(j(387));
          (n = e.pendingProps),
            (s = e.memoizedState),
            (i = s.element),
            Uy(t, e),
            kc(e, n, null, r);
          var o = e.memoizedState;
          if (((n = o.element), s.isDehydrated))
            if (
              ((s = {
                element: n,
                isDehydrated: !1,
                cache: o.cache,
                pendingSuspenseBoundaries: o.pendingSuspenseBoundaries,
                transitions: o.transitions,
              }),
              (e.updateQueue.baseState = s),
              (e.memoizedState = s),
              e.flags & 256)
            ) {
              (i = Ho(Error(j(423)), e)), (e = Eg(t, e, n, r, i));
              break e;
            } else if (n !== i) {
              (i = Ho(Error(j(424)), e)), (e = Eg(t, e, n, r, i));
              break e;
            } else
              for (
                Sr = Ii(e.stateNode.containerInfo.firstChild),
                  Tr = e,
                  Re = !0,
                  ln = null,
                  r = My(e, null, n, r),
                  e.child = r;
                r;

              )
                (r.flags = (r.flags & -3) | 4096), (r = r.sibling);
          else {
            if ((Fo(), n === i)) {
              e = ri(t, e, r);
              break e;
            }
            Wt(t, e, n, r);
          }
          e = e.child;
        }
        return e;
      case 5:
        return (
          zy(e),
          t === null && tf(e),
          (n = e.type),
          (i = e.pendingProps),
          (s = t !== null ? t.memoizedProps : null),
          (o = i.children),
          Xd(n, i) ? (o = null) : s !== null && Xd(n, s) && (e.flags |= 32),
          h_(t, e),
          Wt(t, e, o, r),
          e.child
        );
      case 6:
        return t === null && tf(e), null;
      case 13:
        return f_(t, e, r);
      case 4:
        return (
          jp(e, e.stateNode.containerInfo),
          (n = e.pendingProps),
          t === null ? (e.child = Bo(e, null, n, r)) : Wt(t, e, n, r),
          e.child
        );
      case 11:
        return (
          (n = e.type),
          (i = e.pendingProps),
          (i = e.elementType === n ? i : sn(n, i)),
          Sg(t, e, n, i, r)
        );
      case 7:
        return Wt(t, e, e.pendingProps, r), e.child;
      case 8:
        return Wt(t, e, e.pendingProps.children, r), e.child;
      case 12:
        return Wt(t, e, e.pendingProps.children, r), e.child;
      case 10:
        e: {
          if (
            ((n = e.type._context),
            (i = e.pendingProps),
            (s = e.memoizedProps),
            (o = i.value),
            Se(xc, n._currentValue),
            (n._currentValue = o),
            s !== null)
          )
            if (dn(s.value, o)) {
              if (s.children === i.children && !nr.current) {
                e = ri(t, e, r);
                break e;
              }
            } else
              for (s = e.child, s !== null && (s.return = e); s !== null; ) {
                var a = s.dependencies;
                if (a !== null) {
                  o = s.child;
                  for (var l = a.firstContext; l !== null; ) {
                    if (l.context === n) {
                      if (s.tag === 1) {
                        (l = Jn(-1, r & -r)), (l.tag = 2);
                        var u = s.updateQueue;
                        if (u !== null) {
                          u = u.shared;
                          var c = u.pending;
                          c === null
                            ? (l.next = l)
                            : ((l.next = c.next), (c.next = l)),
                            (u.pending = l);
                        }
                      }
                      (s.lanes |= r),
                        (l = s.alternate),
                        l !== null && (l.lanes |= r),
                        rf(s.return, r, e),
                        (a.lanes |= r);
                      break;
                    }
                    l = l.next;
                  }
                } else if (s.tag === 10) o = s.type === e.type ? null : s.child;
                else if (s.tag === 18) {
                  if (((o = s.return), o === null)) throw Error(j(341));
                  (o.lanes |= r),
                    (a = o.alternate),
                    a !== null && (a.lanes |= r),
                    rf(o, r, e),
                    (o = s.sibling);
                } else o = s.child;
                if (o !== null) o.return = s;
                else
                  for (o = s; o !== null; ) {
                    if (o === e) {
                      o = null;
                      break;
                    }
                    if (((s = o.sibling), s !== null)) {
                      (s.return = o.return), (o = s);
                      break;
                    }
                    o = o.return;
                  }
                s = o;
              }
          Wt(t, e, i.children, r), (e = e.child);
        }
        return e;
      case 9:
        return (
          (i = e.type),
          (n = e.pendingProps.children),
          Co(e, r),
          (i = Kr(i)),
          (n = n(i)),
          (e.flags |= 1),
          Wt(t, e, n, r),
          e.child
        );
      case 14:
        return (
          (n = e.type),
          (i = sn(n, e.pendingProps)),
          (i = sn(n.type, i)),
          kg(t, e, n, i, r)
        );
      case 15:
        return u_(t, e, e.type, e.pendingProps, r);
      case 17:
        return (
          (n = e.type),
          (i = e.pendingProps),
          (i = e.elementType === n ? i : sn(n, i)),
          qu(t, e),
          (e.tag = 1),
          ir(n) ? ((t = !0), yc(e)) : (t = !1),
          Co(e, r),
          o_(e, n, i),
          sf(e, n, i, r),
          lf(null, e, n, !0, t, r)
        );
      case 19:
        return p_(t, e, r);
      case 22:
        return c_(t, e, r);
    }
    throw Error(j(156, e.tag));
  };
  function O_(t, e) {
    return ny(t, e);
  }
  function Ck(t, e, r, n) {
    (this.tag = t),
      (this.key = r),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.ref = null),
      (this.pendingProps = e),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = n),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null);
  }
  function Br(t, e, r, n) {
    return new Ck(t, e, r, n);
  }
  function Kp(t) {
    return (t = t.prototype), !(!t || !t.isReactComponent);
  }
  function Rk(t) {
    if (typeof t == "function") return Kp(t) ? 1 : 0;
    if (t != null) {
      if (((t = t.$$typeof), t === dp)) return 11;
      if (t === fp) return 14;
    }
    return 2;
  }
  function $i(t, e) {
    var r = t.alternate;
    return (
      r === null
        ? ((r = Br(t.tag, e, t.key, t.mode)),
          (r.elementType = t.elementType),
          (r.type = t.type),
          (r.stateNode = t.stateNode),
          (r.alternate = t),
          (t.alternate = r))
        : ((r.pendingProps = e),
          (r.type = t.type),
          (r.flags = 0),
          (r.subtreeFlags = 0),
          (r.deletions = null)),
      (r.flags = t.flags & 14680064),
      (r.childLanes = t.childLanes),
      (r.lanes = t.lanes),
      (r.child = t.child),
      (r.memoizedProps = t.memoizedProps),
      (r.memoizedState = t.memoizedState),
      (r.updateQueue = t.updateQueue),
      (e = t.dependencies),
      (r.dependencies =
        e === null ? null : { lanes: e.lanes, firstContext: e.firstContext }),
      (r.sibling = t.sibling),
      (r.index = t.index),
      (r.ref = t.ref),
      r
    );
  }
  function Yu(t, e, r, n, i, s) {
    var o = 2;
    if (((n = t), typeof t == "function")) Kp(t) && (o = 1);
    else if (typeof t == "string") o = 5;
    else
      e: switch (t) {
        case lo:
          return bs(r.children, i, s, e);
        case hp:
          (o = 8), (i |= 8);
          break;
        case Rd:
          return (
            (t = Br(12, r, e, i | 2)), (t.elementType = Rd), (t.lanes = s), t
          );
        case Pd:
          return (t = Br(13, r, e, i)), (t.elementType = Pd), (t.lanes = s), t;
        case Od:
          return (t = Br(19, r, e, i)), (t.elementType = Od), (t.lanes = s), t;
        case zv:
          return hh(r, i, s, e);
        default:
          if (typeof t == "object" && t !== null)
            switch (t.$$typeof) {
              case $v:
                o = 10;
                break e;
              case Uv:
                o = 9;
                break e;
              case dp:
                o = 11;
                break e;
              case fp:
                o = 14;
                break e;
              case vi:
                (o = 16), (n = null);
                break e;
            }
          throw Error(j(130, t == null ? t : typeof t, ""));
      }
    return (
      (e = Br(o, r, e, i)), (e.elementType = t), (e.type = n), (e.lanes = s), e
    );
  }
  function bs(t, e, r, n) {
    return (t = Br(7, t, n, e)), (t.lanes = r), t;
  }
  function hh(t, e, r, n) {
    return (
      (t = Br(22, t, n, e)),
      (t.elementType = zv),
      (t.lanes = r),
      (t.stateNode = { isHidden: !1 }),
      t
    );
  }
  function td(t, e, r) {
    return (t = Br(6, t, null, e)), (t.lanes = r), t;
  }
  function rd(t, e, r) {
    return (
      (e = Br(4, t.children !== null ? t.children : [], t.key, e)),
      (e.lanes = r),
      (e.stateNode = {
        containerInfo: t.containerInfo,
        pendingChildren: null,
        implementation: t.implementation,
      }),
      e
    );
  }
  function Pk(t, e, r, n, i) {
    (this.tag = e),
      (this.containerInfo = t),
      (this.finishedWork =
        this.pingCache =
        this.current =
        this.pendingChildren =
          null),
      (this.timeoutHandle = -1),
      (this.callbackNode = this.pendingContext = this.context = null),
      (this.callbackPriority = 0),
      (this.eventTimes = Dh(0)),
      (this.expirationTimes = Dh(-1)),
      (this.entangledLanes =
        this.finishedLanes =
        this.mutableReadLanes =
        this.expiredLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = Dh(0)),
      (this.identifierPrefix = n),
      (this.onRecoverableError = i),
      (this.mutableSourceEagerHydrationData = null);
  }
  function Gp(t, e, r, n, i, s, o, a, l) {
    return (
      (t = new Pk(t, e, r, a, l)),
      e === 1 ? ((e = 1), s === !0 && (e |= 8)) : (e = 0),
      (s = Br(3, null, null, e)),
      (t.current = s),
      (s.stateNode = t),
      (s.memoizedState = {
        element: n,
        isDehydrated: r,
        cache: null,
        transitions: null,
        pendingSuspenseBoundaries: null,
      }),
      Ap(s),
      t
    );
  }
  function Ok(t, e, r) {
    var n =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: ao,
      key: n == null ? null : "" + n,
      children: t,
      containerInfo: e,
      implementation: r,
    };
  }
  function A_(t) {
    if (!t) return Hi;
    t = t._reactInternals;
    e: {
      if (Bs(t) !== t || t.tag !== 1) throw Error(j(170));
      var e = t;
      do {
        switch (e.tag) {
          case 3:
            e = e.stateNode.context;
            break e;
          case 1:
            if (ir(e.type)) {
              e = e.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        e = e.return;
      } while (e !== null);
      throw Error(j(171));
    }
    if (t.tag === 1) {
      var r = t.type;
      if (ir(r)) return Ay(t, r, e);
    }
    return e;
  }
  function j_(t, e, r, n, i, s, o, a, l) {
    return (
      (t = Gp(r, n, !0, t, i, s, o, a, l)),
      (t.context = A_(null)),
      (r = t.current),
      (n = Kt()),
      (i = Mi(r)),
      (s = Jn(n, i)),
      (s.callback = e ?? null),
      Li(r, s, i),
      (t.current.lanes = i),
      Vl(t, i, n),
      sr(t, n),
      t
    );
  }
  function dh(t, e, r, n) {
    var i = e.current,
      s = Kt(),
      o = Mi(i);
    return (
      (r = A_(r)),
      e.context === null ? (e.context = r) : (e.pendingContext = r),
      (e = Jn(s, o)),
      (e.payload = { element: t }),
      (n = n === void 0 ? null : n),
      n !== null && (e.callback = n),
      (t = Li(i, e, o)),
      t !== null && (hn(t, i, o, s), Wu(t, i, o)),
      o
    );
  }
  function Ac(t) {
    if (((t = t.current), !t.child)) return null;
    switch (t.child.tag) {
      case 5:
        return t.child.stateNode;
      default:
        return t.child.stateNode;
    }
  }
  function Lg(t, e) {
    if (((t = t.memoizedState), t !== null && t.dehydrated !== null)) {
      var r = t.retryLane;
      t.retryLane = r !== 0 && r < e ? r : e;
    }
  }
  function Yp(t, e) {
    Lg(t, e), (t = t.alternate) && Lg(t, e);
  }
  function Ak() {
    return null;
  }
  var N_ =
    typeof reportError == "function"
      ? reportError
      : function (t) {
          console.error(t);
        };
  function Xp(t) {
    this._internalRoot = t;
  }
  fh.prototype.render = Xp.prototype.render = function (t) {
    var e = this._internalRoot;
    if (e === null) throw Error(j(409));
    dh(t, e, null, null);
  };
  fh.prototype.unmount = Xp.prototype.unmount = function () {
    var t = this._internalRoot;
    if (t !== null) {
      this._internalRoot = null;
      var e = t.containerInfo;
      Ds(function () {
        dh(null, t, null, null);
      }),
        (e[ei] = null);
    }
  };
  function fh(t) {
    this._internalRoot = t;
  }
  fh.prototype.unstable_scheduleHydration = function (t) {
    if (t) {
      var e = cy();
      t = { blockedOn: null, target: t, priority: e };
      for (var r = 0; r < _i.length && e !== 0 && e < _i[r].priority; r++);
      _i.splice(r, 0, t), r === 0 && dy(t);
    }
  };
  function Jp(t) {
    return !(!t || (t.nodeType !== 1 && t.nodeType !== 9 && t.nodeType !== 11));
  }
  function ph(t) {
    return !(
      !t ||
      (t.nodeType !== 1 &&
        t.nodeType !== 9 &&
        t.nodeType !== 11 &&
        (t.nodeType !== 8 || t.nodeValue !== " react-mount-point-unstable "))
    );
  }
  function Dg() {}
  function jk(t, e, r, n, i) {
    if (i) {
      if (typeof n == "function") {
        var s = n;
        n = function () {
          var u = Ac(o);
          s.call(u);
        };
      }
      var o = j_(e, n, t, 0, null, !1, !1, "", Dg);
      return (
        (t._reactRootContainer = o),
        (t[ei] = o.current),
        fl(t.nodeType === 8 ? t.parentNode : t),
        Ds(),
        o
      );
    }
    for (; (i = t.lastChild); ) t.removeChild(i);
    if (typeof n == "function") {
      var a = n;
      n = function () {
        var u = Ac(l);
        a.call(u);
      };
    }
    var l = Gp(t, 0, !1, null, null, !1, !1, "", Dg);
    return (
      (t._reactRootContainer = l),
      (t[ei] = l.current),
      fl(t.nodeType === 8 ? t.parentNode : t),
      Ds(function () {
        dh(e, l, r, n);
      }),
      l
    );
  }
  function mh(t, e, r, n, i) {
    var s = r._reactRootContainer;
    if (s) {
      var o = s;
      if (typeof i == "function") {
        var a = i;
        i = function () {
          var l = Ac(o);
          a.call(l);
        };
      }
      dh(e, o, t, i);
    } else o = jk(r, e, t, i, n);
    return Ac(o);
  }
  ly = function (t) {
    switch (t.tag) {
      case 3:
        var e = t.stateNode;
        if (e.current.memoizedState.isDehydrated) {
          var r = Ea(e.pendingLanes);
          r !== 0 &&
            (gp(e, r | 1), sr(e, Ge()), !(de & 6) && ((Vo = Ge() + 500), Ji()));
        }
        break;
      case 13:
        Ds(function () {
          var n = ti(t, 1);
          if (n !== null) {
            var i = Kt();
            hn(n, t, 1, i);
          }
        }),
          Yp(t, 1);
    }
  };
  vp = function (t) {
    if (t.tag === 13) {
      var e = ti(t, 134217728);
      if (e !== null) {
        var r = Kt();
        hn(e, t, 134217728, r);
      }
      Yp(t, 134217728);
    }
  };
  uy = function (t) {
    if (t.tag === 13) {
      var e = Mi(t),
        r = ti(t, e);
      if (r !== null) {
        var n = Kt();
        hn(r, t, e, n);
      }
      Yp(t, e);
    }
  };
  cy = function () {
    return ve;
  };
  hy = function (t, e) {
    var r = ve;
    try {
      return (ve = t), e();
    } finally {
      ve = r;
    }
  };
  zd = function (t, e, r) {
    switch (e) {
      case "input":
        if ((Nd(t, r), (e = r.name), r.type === "radio" && e != null)) {
          for (r = t; r.parentNode; ) r = r.parentNode;
          for (
            r = r.querySelectorAll(
              "input[name=" + JSON.stringify("" + e) + '][type="radio"]',
            ),
              e = 0;
            e < r.length;
            e++
          ) {
            var n = r[e];
            if (n !== t && n.form === t.form) {
              var i = sh(n);
              if (!i) throw Error(j(90));
              Bv(n), Nd(n, i);
            }
          }
        }
        break;
      case "textarea":
        Hv(t, r);
        break;
      case "select":
        (e = r.value), e != null && ko(t, !!r.multiple, e, !1);
    }
  };
  Jv = Hp;
  Qv = Ds;
  var Nk = { usingClientEntryPoint: !1, Events: [Kl, fo, sh, Yv, Xv, Hp] },
    ya = {
      findFiberByHostInstance: ms,
      bundleType: 0,
      version: "18.3.1",
      rendererPackageName: "react-dom",
    },
    Ik = {
      bundleType: ya.bundleType,
      version: ya.version,
      rendererPackageName: ya.rendererPackageName,
      rendererConfig: ya.rendererConfig,
      overrideHookState: null,
      overrideHookStateDeletePath: null,
      overrideHookStateRenamePath: null,
      overrideProps: null,
      overridePropsDeletePath: null,
      overridePropsRenamePath: null,
      setErrorHandler: null,
      setSuspenseHandler: null,
      scheduleUpdate: null,
      currentDispatcherRef: si.ReactCurrentDispatcher,
      findHostInstanceByFiber: function (t) {
        return (t = ty(t)), t === null ? null : t.stateNode;
      },
      findFiberByHostInstance: ya.findFiberByHostInstance || Ak,
      findHostInstancesForRefresh: null,
      scheduleRefresh: null,
      scheduleRoot: null,
      setRefreshHandler: null,
      getCurrentFiber: null,
      reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
    };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var gu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!gu.isDisabled && gu.supportsFiber)
      try {
        (th = gu.inject(Ik)), (Tn = gu);
      } catch {}
  }
  Ar.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Nk;
  Ar.createPortal = function (t, e) {
    var r =
      2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!Jp(e)) throw Error(j(200));
    return Ok(t, e, null, r);
  };
  Ar.createRoot = function (t, e) {
    if (!Jp(t)) throw Error(j(299));
    var r = !1,
      n = "",
      i = N_;
    return (
      e != null &&
        (e.unstable_strictMode === !0 && (r = !0),
        e.identifierPrefix !== void 0 && (n = e.identifierPrefix),
        e.onRecoverableError !== void 0 && (i = e.onRecoverableError)),
      (e = Gp(t, 1, !1, null, null, r, !1, n, i)),
      (t[ei] = e.current),
      fl(t.nodeType === 8 ? t.parentNode : t),
      new Xp(e)
    );
  };
  Ar.findDOMNode = function (t) {
    if (t == null) return null;
    if (t.nodeType === 1) return t;
    var e = t._reactInternals;
    if (e === void 0)
      throw typeof t.render == "function"
        ? Error(j(188))
        : ((t = Object.keys(t).join(",")), Error(j(268, t)));
    return (t = ty(e)), (t = t === null ? null : t.stateNode), t;
  };
  Ar.flushSync = function (t) {
    return Ds(t);
  };
  Ar.hydrate = function (t, e, r) {
    if (!ph(e)) throw Error(j(200));
    return mh(null, t, e, !0, r);
  };
  Ar.hydrateRoot = function (t, e, r) {
    if (!Jp(t)) throw Error(j(405));
    var n = (r != null && r.hydratedSources) || null,
      i = !1,
      s = "",
      o = N_;
    if (
      (r != null &&
        (r.unstable_strictMode === !0 && (i = !0),
        r.identifierPrefix !== void 0 && (s = r.identifierPrefix),
        r.onRecoverableError !== void 0 && (o = r.onRecoverableError)),
      (e = j_(e, null, t, 1, r ?? null, i, !1, s, o)),
      (t[ei] = e.current),
      fl(t),
      n)
    )
      for (t = 0; t < n.length; t++)
        (r = n[t]),
          (i = r._getVersion),
          (i = i(r._source)),
          e.mutableSourceEagerHydrationData == null
            ? (e.mutableSourceEagerHydrationData = [r, i])
            : e.mutableSourceEagerHydrationData.push(r, i);
    return new fh(e);
  };
  Ar.render = function (t, e, r) {
    if (!ph(e)) throw Error(j(200));
    return mh(null, t, e, !1, r);
  };
  Ar.unmountComponentAtNode = function (t) {
    if (!ph(t)) throw Error(j(40));
    return t._reactRootContainer
      ? (Ds(function () {
          mh(null, null, t, !1, function () {
            (t._reactRootContainer = null), (t[ei] = null);
          });
        }),
        !0)
      : !1;
  };
  Ar.unstable_batchedUpdates = Hp;
  Ar.unstable_renderSubtreeIntoContainer = function (t, e, r, n) {
    if (!ph(r)) throw Error(j(200));
    if (t == null || t._reactInternals === void 0) throw Error(j(38));
    return mh(t, e, r, !1, n);
  };
  Ar.version = "18.3.1-next-f1338f8080-20240426";
  function I_() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(I_);
      } catch (t) {
        console.error(t);
      }
  }
  I_(), (Iv.exports = Ar);
  var Lk = Iv.exports,
    Mg = Lk;
  (Td.createRoot = Mg.createRoot), (Td.hydrateRoot = Mg.hydrateRoot);
  /**
   * @remix-run/router v1.23.4
   *
   * Copyright (c) Remix Software Inc.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   */ function Sl() {
    return (
      (Sl = Object.assign
        ? Object.assign.bind()
        : function (t) {
            for (var e = 1; e < arguments.length; e++) {
              var r = arguments[e];
              for (var n in r) ({}).hasOwnProperty.call(r, n) && (t[n] = r[n]);
            }
            return t;
          }),
      Sl.apply(null, arguments)
    );
  }
  var Ei;
  (function (t) {
    (t.Pop = "POP"), (t.Push = "PUSH"), (t.Replace = "REPLACE");
  })(Ei || (Ei = {}));
  const $g = "popstate";
  function Dk(t) {
    t === void 0 && (t = {});
    function e(n, i) {
      let {
        pathname: s,
        search: o,
        hash: a,
      } = new URL(
        n.location.hash.startsWith("#/")
          ? n.location.hash.slice(1)
          : "/" + n.location.hash,
        "https://local.invalid",
      );
      return wf(
        "",
        { pathname: s, search: o, hash: a },
        (i.state && i.state.usr) || null,
        (i.state && i.state.key) || "default",
      );
    }
    function r(n, i) {
      return "#" + (typeof i == "string" ? i : jc(i));
    }
    return $k(e, r, null, t);
  }
  function De(t, e) {
    if (t === !1 || t === null || typeof t > "u") throw new Error(e);
  }
  function L_(t, e) {
    if (!t) {
      typeof console < "u" && console.warn(e);
      try {
        throw new Error(e);
      } catch {}
    }
  }
  function Mk() {
    return Math.random().toString(36).substr(2, 8);
  }
  function Ug(t, e) {
    return { usr: t.state, key: t.key, idx: e };
  }
  function wf(t, e, r, n) {
    return (
      r === void 0 && (r = null),
      Sl(
        {
          pathname: typeof t == "string" ? t : t.pathname,
          search: "",
          hash: "",
        },
        typeof e == "string" ? ia(e) : e,
        { state: r, key: (e && e.key) || n || Mk() },
      )
    );
  }
  function jc(t) {
    let { pathname: e = "/", search: r = "", hash: n = "" } = t;
    return (
      r && r !== "?" && (e += r.charAt(0) === "?" ? r : "?" + r),
      n && n !== "#" && (e += n.charAt(0) === "#" ? n : "#" + n),
      e
    );
  }
  function ia(t) {
    let e = {};
    if (t) {
      let r = t.indexOf("#");
      r >= 0 && ((e.hash = t.substr(r)), (t = t.substr(0, r)));
      let n = t.indexOf("?");
      n >= 0 && ((e.search = t.substr(n)), (t = t.substr(0, n))),
        t && (e.pathname = t);
    }
    return e;
  }
  function $k(t, e, r, n) {
    n === void 0 && (n = {});
    let { window: i = document.defaultView, v5Compat: s = !1 } = n,
      o = i.history,
      a = Ei.Pop,
      l = null,
      u = c();
    u == null && ((u = 0), o.replaceState(Sl({}, o.state, { idx: u }), ""));
    function c() {
      return (o.state || { idx: null }).idx;
    }
    function h() {
      a = Ei.Pop;
      let _ = c(),
        v = _ == null ? null : _ - u;
      (u = _), l && l({ action: a, location: g.location, delta: v });
    }
    function d(_, v) {
      a = Ei.Push;
      let p = wf(g.location, _, v);
      u = c() + 1;
      let y = Ug(p, u),
        x = g.createHref(p);
      try {
        o.pushState(y, "", x);
      } catch (S) {
        if (S instanceof DOMException && S.name === "DataCloneError") throw S;
        i.location.assign(x);
      }
      s && l && l({ action: a, location: g.location, delta: 1 });
    }
    function f(_, v) {
      a = Ei.Replace;
      let p = wf(g.location, _, v);
      u = c();
      let y = Ug(p, u),
        x = g.createHref(p);
      o.replaceState(y, "", x),
        s && l && l({ action: a, location: g.location, delta: 0 });
    }
    function m(_) {
      let v =
          i.location.origin !== "null" ? i.location.origin : document.baseURI,
        p = typeof _ == "string" ? _ : jc(_);
      return (
        (p = p.replace(/ $/, "%20")),
        De(
          v,
          "No window.location.(origin|href) available to create URL for href: " +
            p,
        ),
        new URL(p, v)
      );
    }
    let g = {
      get action() {
        return a;
      },
      get location() {
        return t(i, o);
      },
      listen(_) {
        if (l) throw new Error("A history only accepts one active listener");
        return (
          i.addEventListener($g, h),
          (l = _),
          () => {
            i.removeEventListener($g, h), (l = null);
          }
        );
      },
      createHref(_) {
        return e(i, _);
      },
      createURL: m,
      encodeLocation(_) {
        let v = m(_);
        return { pathname: v.pathname, search: v.search, hash: v.hash };
      },
      push: d,
      replace: f,
      go(_) {
        return o.go(_);
      },
    };
    return g;
  }
  var zg;
  (function (t) {
    (t.data = "data"),
      (t.deferred = "deferred"),
      (t.redirect = "redirect"),
      (t.error = "error");
  })(zg || (zg = {}));
  function Uk(t, e, r) {
    return r === void 0 && (r = "/"), zk(t, e, r);
  }
  function zk(t, e, r, n) {
    let i = typeof e == "string" ? ia(e) : e,
      s = qo(i.pathname || "/", r);
    if (s == null) return null;
    let o = D_(t);
    Fk(o);
    let a = null,
      l = Qk(s);
    for (let u = 0; a == null && u < o.length; ++u) a = Xk(o[u], l);
    return a;
  }
  function D_(t, e, r, n) {
    e === void 0 && (e = []),
      r === void 0 && (r = []),
      n === void 0 && (n = "");
    let i = (s, o, a) => {
      let l = {
        relativePath: a === void 0 ? s.path || "" : a,
        caseSensitive: s.caseSensitive === !0,
        childrenIndex: o,
        route: s,
      };
      l.relativePath.startsWith("/") &&
        (De(
          l.relativePath.startsWith(n),
          'Absolute route path "' +
            l.relativePath +
            '" nested under path ' +
            ('"' + n + '" is not valid. An absolute child route path ') +
            "must start with the combined path of all its parent routes.",
        ),
        (l.relativePath = l.relativePath.slice(n.length)));
      let u = Ui([n, l.relativePath]),
        c = r.concat(l);
      s.children &&
        s.children.length > 0 &&
        (De(
          s.index !== !0,
          "Index routes must not have child routes. Please remove " +
            ('all child routes from route path "' + u + '".'),
        ),
        D_(s.children, e, c, u)),
        !(s.path == null && !s.index) &&
          e.push({ path: u, score: Gk(u, s.index), routesMeta: c });
    };
    return (
      t.forEach((s, o) => {
        var a;
        if (s.path === "" || !((a = s.path) != null && a.includes("?")))
          i(s, o);
        else for (let l of M_(s.path)) i(s, o, l);
      }),
      e
    );
  }
  function M_(t) {
    let e = t.split("/");
    if (e.length === 0) return [];
    let [r, ...n] = e,
      i = r.endsWith("?"),
      s = r.replace(/\?$/, "");
    if (n.length === 0) return i ? [s, ""] : [s];
    let o = M_(n.join("/")),
      a = [];
    return (
      a.push(...o.map((l) => (l === "" ? s : [s, l].join("/")))),
      i && a.push(...o),
      a.map((l) => (t.startsWith("/") && l === "" ? "/" : l))
    );
  }
  function Fk(t) {
    t.sort((e, r) =>
      e.score !== r.score
        ? r.score - e.score
        : Yk(
            e.routesMeta.map((n) => n.childrenIndex),
            r.routesMeta.map((n) => n.childrenIndex),
          ),
    );
  }
  const Bk = /^:[\w-]+$/,
    Wk = 3,
    Hk = 2,
    Vk = 1,
    qk = 10,
    Kk = -2,
    Fg = (t) => t === "*";
  function Gk(t, e) {
    let r = t.split("/"),
      n = r.length;
    return (
      r.some(Fg) && (n += Kk),
      e && (n += Hk),
      r
        .filter((i) => !Fg(i))
        .reduce((i, s) => i + (Bk.test(s) ? Wk : s === "" ? Vk : qk), n)
    );
  }
  function Yk(t, e) {
    return t.length === e.length && t.slice(0, -1).every((n, i) => n === e[i])
      ? t[t.length - 1] - e[e.length - 1]
      : 0;
  }
  function Xk(t, e, r) {
    let { routesMeta: n } = t,
      i = {},
      s = "/",
      o = [];
    for (let a = 0; a < n.length; ++a) {
      let l = n[a],
        u = a === n.length - 1,
        c = s === "/" ? e : e.slice(s.length) || "/",
        h = xf(
          { path: l.relativePath, caseSensitive: l.caseSensitive, end: u },
          c,
        ),
        d = l.route;
      if (!h) return null;
      Object.assign(i, h.params),
        o.push({
          params: i,
          pathname: Ui([s, h.pathname]),
          pathnameBase: tb(Ui([s, h.pathnameBase])),
          route: d,
        }),
        h.pathnameBase !== "/" && (s = Ui([s, h.pathnameBase]));
    }
    return o;
  }
  function xf(t, e) {
    typeof t == "string" && (t = { path: t, caseSensitive: !1, end: !0 });
    let [r, n] = Jk(t.path, t.caseSensitive, t.end),
      i = e.match(r);
    if (!i) return null;
    let s = i[0],
      o = s.replace(/(.)\/+$/, "$1"),
      a = i.slice(1);
    return {
      params: n.reduce((u, c, h) => {
        let { paramName: d, isOptional: f } = c;
        if (d === "*") {
          let g = a[h] || "";
          o = s.slice(0, s.length - g.length).replace(/(.)\/+$/, "$1");
        }
        const m = a[h];
        return (
          f && !m ? (u[d] = void 0) : (u[d] = (m || "").replace(/%2F/g, "/")), u
        );
      }, {}),
      pathname: s,
      pathnameBase: o,
      pattern: t,
    };
  }
  function Jk(t, e, r) {
    e === void 0 && (e = !1),
      r === void 0 && (r = !0),
      L_(
        t === "*" || !t.endsWith("*") || t.endsWith("/*"),
        'Route path "' +
          t +
          '" will be treated as if it were ' +
          ('"' + t.replace(/\*$/, "/*") + '" because the `*` character must ') +
          "always follow a `/` in the pattern. To get rid of this warning, " +
          ('please change the route path to "' + t.replace(/\*$/, "/*") + '".'),
      );
    let n = [],
      i =
        "^" +
        t
          .replace(/\/*\*?$/, "")
          .replace(/^\/*/, "/")
          .replace(/[\\.*+^${}|()[\]]/g, "\\$&")
          .replace(
            /\/:([\w-]+)(\?)?/g,
            (o, a, l) => (
              n.push({ paramName: a, isOptional: l != null }),
              l ? "/?([^\\/]+)?" : "/([^\\/]+)"
            ),
          );
    return (
      t.endsWith("*")
        ? (n.push({ paramName: "*" }),
          (i += t === "*" || t === "/*" ? "(.*)$" : "(?:\\/(.+)|\\/*)$"))
        : r
          ? (i += "\\/*$")
          : t !== "" && t !== "/" && (i += "(?:(?=\\/|$))"),
      [new RegExp(i, e ? void 0 : "i"), n]
    );
  }
  function Qk(t) {
    try {
      return t
        .split("/")
        .map((e) => decodeURIComponent(e).replace(/\//g, "%2F"))
        .join("/");
    } catch (e) {
      return (
        L_(
          !1,
          'The URL path "' +
            t +
            '" could not be decoded because it is is a malformed URL segment. This is probably due to a bad percent ' +
            ("encoding (" + e + ")."),
        ),
        t
      );
    }
  }
  function qo(t, e) {
    if (e === "/") return t;
    if (!t.toLowerCase().startsWith(e.toLowerCase())) return null;
    let r = e.endsWith("/") ? e.length - 1 : e.length,
      n = t.charAt(r);
    return n && n !== "/" ? null : t.slice(r) || "/";
  }
  function Zk(t, e) {
    e === void 0 && (e = "/");
    let {
        pathname: r,
        search: n = "",
        hash: i = "",
      } = typeof t == "string" ? ia(t) : t,
      s;
    return (
      r
        ? ((r = $_(r)),
          r.startsWith("/") ? (s = Bg(r.substring(1), "/")) : (s = Bg(r, e)))
        : (s = e),
      { pathname: s, search: rb(n), hash: nb(i) }
    );
  }
  function Bg(t, e) {
    let r = e.replace(/\/+$/, "").split("/");
    return (
      t.split("/").forEach((i) => {
        i === ".." ? r.length > 1 && r.pop() : i !== "." && r.push(i);
      }),
      r.length > 1 ? r.join("/") : "/"
    );
  }
  function nd(t, e, r, n) {
    return (
      "Cannot include a '" +
      t +
      "' character in a manually specified " +
      ("`to." +
        e +
        "` field [" +
        JSON.stringify(n) +
        "].  Please separate it out to the ") +
      ("`to." +
        r +
        "` field. Alternatively you may provide the full path as ") +
      'a string in <Link to="..."> and the router will parse it for you.'
    );
  }
  function eb(t) {
    return t.filter(
      (e, r) => r === 0 || (e.route.path && e.route.path.length > 0),
    );
  }
  function Qp(t, e) {
    let r = eb(t);
    return e
      ? r.map((n, i) => (i === r.length - 1 ? n.pathname : n.pathnameBase))
      : r.map((n) => n.pathnameBase);
  }
  function Zp(t, e, r, n) {
    n === void 0 && (n = !1);
    let i;
    typeof t == "string"
      ? (i = ia(t))
      : ((i = Sl({}, t)),
        De(
          !i.pathname || !i.pathname.includes("?"),
          nd("?", "pathname", "search", i),
        ),
        De(
          !i.pathname || !i.pathname.includes("#"),
          nd("#", "pathname", "hash", i),
        ),
        De(!i.search || !i.search.includes("#"), nd("#", "search", "hash", i)));
    let s = t === "" || i.pathname === "",
      o = s ? "/" : i.pathname,
      a;
    if (o == null) a = r;
    else {
      let h = e.length - 1;
      if (!n && o.startsWith("..")) {
        let d = o.split("/");
        for (; d[0] === ".."; ) d.shift(), (h -= 1);
        i.pathname = d.join("/");
      }
      a = h >= 0 ? e[h] : "/";
    }
    let l = Zk(i, a),
      u = o && o !== "/" && o.endsWith("/"),
      c = (s || o === ".") && r.endsWith("/");
    return !l.pathname.endsWith("/") && (u || c) && (l.pathname += "/"), l;
  }
  const $_ = (t) => t.replace(/\/\/+/g, "/"),
    Ui = (t) => $_(t.join("/")),
    tb = (t) => t.replace(/\/+$/, "").replace(/^\/*/, "/"),
    rb = (t) => (!t || t === "?" ? "" : t.startsWith("?") ? t : "?" + t),
    nb = (t) => (!t || t === "#" ? "" : t.startsWith("#") ? t : "#" + t);
  function ib(t) {
    return (
      t != null &&
      typeof t.status == "number" &&
      typeof t.statusText == "string" &&
      typeof t.internal == "boolean" &&
      "data" in t
    );
  }
  const U_ = ["post", "put", "patch", "delete"];
  new Set(U_);
  const sb = ["get", ...U_];
  new Set(sb);
  /**
   * React Router v6.30.6
   *
   * Copyright (c) Remix Software Inc.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   */ function kl() {
    return (
      (kl = Object.assign
        ? Object.assign.bind()
        : function (t) {
            for (var e = 1; e < arguments.length; e++) {
              var r = arguments[e];
              for (var n in r) ({}).hasOwnProperty.call(r, n) && (t[n] = r[n]);
            }
            return t;
          }),
      kl.apply(null, arguments)
    );
  }
  const gh = T.createContext(null),
    z_ = T.createContext(null),
    oi = T.createContext(null),
    vh = T.createContext(null),
    On = T.createContext({ outlet: null, matches: [], isDataRoute: !1 }),
    F_ = T.createContext(null);
  function ob(t, e) {
    let { relative: r } = e === void 0 ? {} : e;
    sa() || De(!1);
    let { basename: n, navigator: i } = T.useContext(oi),
      { hash: s, pathname: o, search: a } = yh(t, { relative: r }),
      l = o;
    return (
      n !== "/" && (l = o === "/" ? n : Ui([n, o])),
      i.createHref({ pathname: l, search: a, hash: s })
    );
  }
  function sa() {
    return T.useContext(vh) != null;
  }
  function Qi() {
    return sa() || De(!1), T.useContext(vh).location;
  }
  function B_(t) {
    T.useContext(oi).static || T.useLayoutEffect(t);
  }
  function W_() {
    let { isDataRoute: t } = T.useContext(On);
    return t ? Sb() : ab();
  }
  function ab() {
    sa() || De(!1);
    let t = T.useContext(gh),
      { basename: e, future: r, navigator: n } = T.useContext(oi),
      { matches: i } = T.useContext(On),
      { pathname: s } = Qi(),
      o = JSON.stringify(Qp(i, r.v7_relativeSplatPath)),
      a = T.useRef(!1);
    return (
      B_(() => {
        a.current = !0;
      }),
      T.useCallback(
        function (u, c) {
          if ((c === void 0 && (c = {}), !a.current)) return;
          if (typeof u == "number") {
            n.go(u);
            return;
          }
          let h = Zp(u, JSON.parse(o), s, c.relative === "path");
          t == null &&
            e !== "/" &&
            (h.pathname = h.pathname === "/" ? e : Ui([e, h.pathname])),
            (c.replace ? n.replace : n.push)(h, c.state, c);
        },
        [e, n, o, s, t],
      )
    );
  }
  const lb = T.createContext(null);
  function ub(t) {
    let e = T.useContext(On).outlet;
    return e && T.createElement(lb.Provider, { value: t }, e);
  }
  function cb() {
    let { matches: t } = T.useContext(On),
      e = t[t.length - 1];
    return e ? e.params : {};
  }
  function yh(t, e) {
    let { relative: r } = e === void 0 ? {} : e,
      { future: n } = T.useContext(oi),
      { matches: i } = T.useContext(On),
      { pathname: s } = Qi(),
      o = JSON.stringify(Qp(i, n.v7_relativeSplatPath));
    return T.useMemo(() => Zp(t, JSON.parse(o), s, r === "path"), [t, o, s, r]);
  }
  function hb(t, e) {
    return db(t, e);
  }
  function db(t, e, r, n) {
    sa() || De(!1);
    let { navigator: i } = T.useContext(oi),
      { matches: s } = T.useContext(On),
      o = s[s.length - 1],
      a = o ? o.params : {};
    o && o.pathname;
    let l = o ? o.pathnameBase : "/";
    o && o.route;
    let u = Qi(),
      c;
    if (e) {
      var h;
      let _ = typeof e == "string" ? ia(e) : e;
      l === "/" || ((h = _.pathname) != null && h.startsWith(l)) || De(!1),
        (c = _);
    } else c = u;
    let d = c.pathname || "/",
      f = d;
    if (l !== "/") {
      let _ = l.replace(/^\//, "").split("/");
      f = "/" + d.replace(/^\//, "").split("/").slice(_.length).join("/");
    }
    let m = Uk(t, { pathname: f }),
      g = vb(
        m &&
          m.map((_) =>
            Object.assign({}, _, {
              params: Object.assign({}, a, _.params),
              pathname: Ui([
                l,
                i.encodeLocation
                  ? i.encodeLocation(_.pathname).pathname
                  : _.pathname,
              ]),
              pathnameBase:
                _.pathnameBase === "/"
                  ? l
                  : Ui([
                      l,
                      i.encodeLocation
                        ? i.encodeLocation(_.pathnameBase).pathname
                        : _.pathnameBase,
                    ]),
            }),
          ),
        s,
        r,
        n,
      );
    return e && g
      ? T.createElement(
          vh.Provider,
          {
            value: {
              location: kl(
                {
                  pathname: "/",
                  search: "",
                  hash: "",
                  state: null,
                  key: "default",
                },
                c,
              ),
              navigationType: Ei.Pop,
            },
          },
          g,
        )
      : g;
  }
  function fb() {
    let t = xb(),
      e = ib(t)
        ? t.status + " " + t.statusText
        : t instanceof Error
          ? t.message
          : JSON.stringify(t),
      r = t instanceof Error ? t.stack : null,
      i = { padding: "0.5rem", backgroundColor: "rgba(200,200,200, 0.5)" };
    return T.createElement(
      T.Fragment,
      null,
      T.createElement("h2", null, "Unexpected Application Error!"),
      T.createElement("h3", { style: { fontStyle: "italic" } }, e),
      r ? T.createElement("pre", { style: i }, r) : null,
      null,
    );
  }
  const pb = T.createElement(fb, null);
  class mb extends T.Component {
    constructor(e) {
      super(e),
        (this.state = {
          location: e.location,
          revalidation: e.revalidation,
          error: e.error,
        });
    }
    static getDerivedStateFromError(e) {
      return { error: e };
    }
    static getDerivedStateFromProps(e, r) {
      return r.location !== e.location ||
        (r.revalidation !== "idle" && e.revalidation === "idle")
        ? { error: e.error, location: e.location, revalidation: e.revalidation }
        : {
            error: e.error !== void 0 ? e.error : r.error,
            location: r.location,
            revalidation: e.revalidation || r.revalidation,
          };
    }
    componentDidCatch(e, r) {
      console.error(
        "React Router caught the following error during render",
        e,
        r,
      );
    }
    render() {
      return this.state.error !== void 0
        ? T.createElement(
            On.Provider,
            { value: this.props.routeContext },
            T.createElement(F_.Provider, {
              value: this.state.error,
              children: this.props.component,
            }),
          )
        : this.props.children;
    }
  }
  function gb(t) {
    let { routeContext: e, match: r, children: n } = t,
      i = T.useContext(gh);
    return (
      i &&
        i.static &&
        i.staticContext &&
        (r.route.errorElement || r.route.ErrorBoundary) &&
        (i.staticContext._deepestRenderedBoundaryId = r.route.id),
      T.createElement(On.Provider, { value: e }, n)
    );
  }
  function vb(t, e, r, n) {
    var i;
    if (
      (e === void 0 && (e = []),
      r === void 0 && (r = null),
      n === void 0 && (n = null),
      t == null)
    ) {
      var s;
      if (!r) return null;
      if (r.errors) t = r.matches;
      else if (
        (s = n) != null &&
        s.v7_partialHydration &&
        e.length === 0 &&
        !r.initialized &&
        r.matches.length > 0
      )
        t = r.matches;
      else return null;
    }
    let o = t,
      a = (i = r) == null ? void 0 : i.errors;
    if (a != null) {
      let c = o.findIndex(
        (h) => h.route.id && (a == null ? void 0 : a[h.route.id]) !== void 0,
      );
      c >= 0 || De(!1), (o = o.slice(0, Math.min(o.length, c + 1)));
    }
    let l = !1,
      u = -1;
    if (r && n && n.v7_partialHydration)
      for (let c = 0; c < o.length; c++) {
        let h = o[c];
        if (
          ((h.route.HydrateFallback || h.route.hydrateFallbackElement) &&
            (u = c),
          h.route.id)
        ) {
          let { loaderData: d, errors: f } = r,
            m =
              h.route.loader &&
              d[h.route.id] === void 0 &&
              (!f || f[h.route.id] === void 0);
          if (h.route.lazy || m) {
            (l = !0), u >= 0 ? (o = o.slice(0, u + 1)) : (o = [o[0]]);
            break;
          }
        }
      }
    return o.reduceRight((c, h, d) => {
      let f,
        m = !1,
        g = null,
        _ = null;
      r &&
        ((f = a && h.route.id ? a[h.route.id] : void 0),
        (g = h.route.errorElement || pb),
        l &&
          (u < 0 && d === 0
            ? (kb("route-fallback"), (m = !0), (_ = null))
            : u === d &&
              ((m = !0), (_ = h.route.hydrateFallbackElement || null))));
      let v = e.concat(o.slice(0, d + 1)),
        p = () => {
          let y;
          return (
            f
              ? (y = g)
              : m
                ? (y = _)
                : h.route.Component
                  ? (y = T.createElement(h.route.Component, null))
                  : h.route.element
                    ? (y = h.route.element)
                    : (y = c),
            T.createElement(gb, {
              match: h,
              routeContext: { outlet: c, matches: v, isDataRoute: r != null },
              children: y,
            })
          );
        };
      return r && (h.route.ErrorBoundary || h.route.errorElement || d === 0)
        ? T.createElement(mb, {
            location: r.location,
            revalidation: r.revalidation,
            component: g,
            error: f,
            children: p(),
            routeContext: { outlet: null, matches: v, isDataRoute: !0 },
          })
        : p();
    }, null);
  }
  var H_ = (function (t) {
      return (
        (t.UseBlocker = "useBlocker"),
        (t.UseRevalidator = "useRevalidator"),
        (t.UseNavigateStable = "useNavigate"),
        t
      );
    })(H_ || {}),
    V_ = (function (t) {
      return (
        (t.UseBlocker = "useBlocker"),
        (t.UseLoaderData = "useLoaderData"),
        (t.UseActionData = "useActionData"),
        (t.UseRouteError = "useRouteError"),
        (t.UseNavigation = "useNavigation"),
        (t.UseRouteLoaderData = "useRouteLoaderData"),
        (t.UseMatches = "useMatches"),
        (t.UseRevalidator = "useRevalidator"),
        (t.UseNavigateStable = "useNavigate"),
        (t.UseRouteId = "useRouteId"),
        t
      );
    })(V_ || {});
  function yb(t) {
    let e = T.useContext(gh);
    return e || De(!1), e;
  }
  function _b(t) {
    let e = T.useContext(z_);
    return e || De(!1), e;
  }
  function wb(t) {
    let e = T.useContext(On);
    return e || De(!1), e;
  }
  function q_(t) {
    let e = wb(),
      r = e.matches[e.matches.length - 1];
    return r.route.id || De(!1), r.route.id;
  }
  function xb() {
    var t;
    let e = T.useContext(F_),
      r = _b(),
      n = q_();
    return e !== void 0 ? e : (t = r.errors) == null ? void 0 : t[n];
  }
  function Sb() {
    let { router: t } = yb(H_.UseNavigateStable),
      e = q_(V_.UseNavigateStable),
      r = T.useRef(!1);
    return (
      B_(() => {
        r.current = !0;
      }),
      T.useCallback(
        function (i, s) {
          s === void 0 && (s = {}),
            r.current &&
              (typeof i == "number"
                ? t.navigate(i)
                : t.navigate(i, kl({ fromRouteId: e }, s)));
        },
        [t, e],
      )
    );
  }
  const Wg = {};
  function kb(t, e, r) {
    Wg[t] || (Wg[t] = !0);
  }
  function bb(t, e) {
    t == null || t.v7_startTransition, t == null || t.v7_relativeSplatPath;
  }
  function Eb(t) {
    let { to: e, replace: r, state: n, relative: i } = t;
    sa() || De(!1);
    let { future: s, static: o } = T.useContext(oi),
      { matches: a } = T.useContext(On),
      { pathname: l } = Qi(),
      u = W_(),
      c = Zp(e, Qp(a, s.v7_relativeSplatPath), l, i === "path"),
      h = JSON.stringify(c);
    return (
      T.useEffect(
        () => u(JSON.parse(h), { replace: r, state: n, relative: i }),
        [u, h, i, r, n],
      ),
      null
    );
  }
  function BO(t) {
    return ub(t.context);
  }
  function Dr(t) {
    De(!1);
  }
  function Tb(t) {
    let {
      basename: e = "/",
      children: r = null,
      location: n,
      navigationType: i = Ei.Pop,
      navigator: s,
      static: o = !1,
      future: a,
    } = t;
    sa() && De(!1);
    let l = e.replace(/^\/*/, "/"),
      u = T.useMemo(
        () => ({
          basename: l,
          navigator: s,
          static: o,
          future: kl({ v7_relativeSplatPath: !1 }, a),
        }),
        [l, a, s, o],
      );
    typeof n == "string" && (n = ia(n));
    let {
        pathname: c = "/",
        search: h = "",
        hash: d = "",
        state: f = null,
        key: m = "default",
      } = n,
      g = T.useMemo(() => {
        let _ = qo(c, l);
        return _ == null
          ? null
          : {
              location: { pathname: _, search: h, hash: d, state: f, key: m },
              navigationType: i,
            };
      }, [l, c, h, d, f, m, i]);
    return g == null
      ? null
      : T.createElement(
          oi.Provider,
          { value: u },
          T.createElement(vh.Provider, { children: r, value: g }),
        );
  }
  function K_(t) {
    let { children: e, location: r } = t;
    return hb(Sf(e), r);
  }
  new Promise(() => {});
  function Sf(t, e) {
    e === void 0 && (e = []);
    let r = [];
    return (
      T.Children.forEach(t, (n, i) => {
        if (!T.isValidElement(n)) return;
        let s = [...e, i];
        if (n.type === T.Fragment) {
          r.push.apply(r, Sf(n.props.children, s));
          return;
        }
        n.type !== Dr && De(!1), !n.props.index || !n.props.children || De(!1);
        let o = {
          id: n.props.id || s.join("-"),
          caseSensitive: n.props.caseSensitive,
          element: n.props.element,
          Component: n.props.Component,
          index: n.props.index,
          path: n.props.path,
          loader: n.props.loader,
          action: n.props.action,
          errorElement: n.props.errorElement,
          ErrorBoundary: n.props.ErrorBoundary,
          hasErrorBoundary:
            n.props.ErrorBoundary != null || n.props.errorElement != null,
          shouldRevalidate: n.props.shouldRevalidate,
          handle: n.props.handle,
          lazy: n.props.lazy,
        };
        n.props.children && (o.children = Sf(n.props.children, s)), r.push(o);
      }),
      r
    );
  }
  /**
   * React Router DOM v6.30.6
   *
   * Copyright (c) Remix Software Inc.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   */ function Nc() {
    return (
      (Nc = Object.assign
        ? Object.assign.bind()
        : function (t) {
            for (var e = 1; e < arguments.length; e++) {
              var r = arguments[e];
              for (var n in r) ({}).hasOwnProperty.call(r, n) && (t[n] = r[n]);
            }
            return t;
          }),
      Nc.apply(null, arguments)
    );
  }
  function G_(t, e) {
    if (t == null) return {};
    var r = {};
    for (var n in t)
      if ({}.hasOwnProperty.call(t, n)) {
        if (e.indexOf(n) !== -1) continue;
        r[n] = t[n];
      }
    return r;
  }
  function Cb(t) {
    return !!(t.metaKey || t.altKey || t.ctrlKey || t.shiftKey);
  }
  function Rb(t, e) {
    return t.button === 0 && (!e || e === "_self") && !Cb(t);
  }
  const Pb = [
      "onClick",
      "relative",
      "reloadDocument",
      "replace",
      "state",
      "target",
      "to",
      "preventScrollReset",
      "viewTransition",
    ],
    Ob = [
      "aria-current",
      "caseSensitive",
      "className",
      "end",
      "style",
      "to",
      "viewTransition",
      "children",
    ],
    Ab = "6";
  try {
    window.__reactRouterVersion = Ab;
  } catch {}
  const jb = T.createContext({ isTransitioning: !1 }),
    Nb = "startTransition",
    Hg = b1[Nb];
  function Ib(t) {
    let { basename: e, children: r, future: n, window: i } = t,
      s = T.useRef();
    s.current == null && (s.current = Dk({ window: i, v5Compat: !0 }));
    let o = s.current,
      [a, l] = T.useState({ action: o.action, location: o.location }),
      { v7_startTransition: u } = n || {},
      c = T.useCallback(
        (h) => {
          u && Hg ? Hg(() => l(h)) : l(h);
        },
        [l, u],
      );
    return (
      T.useLayoutEffect(() => o.listen(c), [o, c]),
      T.useEffect(() => bb(n), [n]),
      T.createElement(Tb, {
        basename: e,
        children: r,
        location: a.location,
        navigationType: a.action,
        navigator: o,
        future: n,
      })
    );
  }
  const Lb =
      typeof window < "u" &&
      typeof window.document < "u" &&
      typeof window.document.createElement < "u",
    Db = /^(?:[a-z][a-z0-9+.-]*:|\/\/)/i,
    bl = T.forwardRef(function (e, r) {
      let {
          onClick: n,
          relative: i,
          reloadDocument: s,
          replace: o,
          state: a,
          target: l,
          to: u,
          preventScrollReset: c,
          viewTransition: h,
        } = e,
        d = G_(e, Pb),
        { basename: f } = T.useContext(oi),
        m,
        g = !1;
      if (typeof u == "string" && Db.test(u) && ((m = u), Lb))
        try {
          let y = new URL(window.location.href),
            x = u.startsWith("//") ? new URL(y.protocol + u) : new URL(u),
            S = qo(x.pathname, f);
          x.origin === y.origin && S != null
            ? (u = S + x.search + x.hash)
            : (g = !0);
        } catch {}
      let _ = ob(u, { relative: i }),
        v = $b(u, {
          replace: o,
          state: a,
          target: l,
          preventScrollReset: c,
          relative: i,
          viewTransition: h,
        });
      function p(y) {
        n && n(y), y.defaultPrevented || v(y);
      }
      return T.createElement(
        "a",
        Nc({}, d, { href: m || _, onClick: g || s ? n : p, ref: r, target: l }),
      );
    }),
    WO = T.forwardRef(function (e, r) {
      let {
          "aria-current": n = "page",
          caseSensitive: i = !1,
          className: s = "",
          end: o = !1,
          style: a,
          to: l,
          viewTransition: u,
          children: c,
        } = e,
        h = G_(e, Ob),
        d = yh(l, { relative: h.relative }),
        f = Qi(),
        m = T.useContext(z_),
        { navigator: g, basename: _ } = T.useContext(oi),
        v = m != null && Ub(d) && u === !0,
        p = g.encodeLocation ? g.encodeLocation(d).pathname : d.pathname,
        y = f.pathname,
        x =
          m && m.navigation && m.navigation.location
            ? m.navigation.location.pathname
            : null;
      i ||
        ((y = y.toLowerCase()),
        (x = x ? x.toLowerCase() : null),
        (p = p.toLowerCase())),
        x && _ && (x = qo(x, _) || x);
      const S = p !== "/" && p.endsWith("/") ? p.length - 1 : p.length;
      let E = y === p || (!o && y.startsWith(p) && y.charAt(S) === "/"),
        k =
          x != null &&
          (x === p || (!o && x.startsWith(p) && x.charAt(p.length) === "/")),
        C = { isActive: E, isPending: k, isTransitioning: v },
        P = E ? n : void 0,
        R;
      typeof s == "function"
        ? (R = s(C))
        : (R = [
            s,
            E ? "active" : null,
            k ? "pending" : null,
            v ? "transitioning" : null,
          ]
            .filter(Boolean)
            .join(" "));
      let F = typeof a == "function" ? a(C) : a;
      return T.createElement(
        bl,
        Nc({}, h, {
          "aria-current": P,
          className: R,
          ref: r,
          style: F,
          to: l,
          viewTransition: u,
        }),
        typeof c == "function" ? c(C) : c,
      );
    });
  var kf;
  (function (t) {
    (t.UseScrollRestoration = "useScrollRestoration"),
      (t.UseSubmit = "useSubmit"),
      (t.UseSubmitFetcher = "useSubmitFetcher"),
      (t.UseFetcher = "useFetcher"),
      (t.useViewTransitionState = "useViewTransitionState");
  })(kf || (kf = {}));
  var Vg;
  (function (t) {
    (t.UseFetcher = "useFetcher"),
      (t.UseFetchers = "useFetchers"),
      (t.UseScrollRestoration = "useScrollRestoration");
  })(Vg || (Vg = {}));
  function Mb(t) {
    let e = T.useContext(gh);
    return e || De(!1), e;
  }
  function $b(t, e) {
    let {
        target: r,
        replace: n,
        state: i,
        preventScrollReset: s,
        relative: o,
        viewTransition: a,
      } = e === void 0 ? {} : e,
      l = W_(),
      u = Qi(),
      c = yh(t, { relative: o });
    return T.useCallback(
      (h) => {
        if (Rb(h, r)) {
          h.preventDefault();
          let d = n !== void 0 ? n : jc(u) === jc(c);
          l(t, {
            replace: d,
            state: i,
            preventScrollReset: s,
            relative: o,
            viewTransition: a,
          });
        }
      },
      [u, l, c, n, i, r, t, s, o, a],
    );
  }
  function Ub(t, e) {
    e === void 0 && (e = {});
    let r = T.useContext(jb);
    r == null && De(!1);
    let { basename: n } = Mb(kf.useViewTransitionState),
      i = yh(t, { relative: e.relative });
    if (!r.isTransitioning) return !1;
    let s = qo(r.currentLocation.pathname, n) || r.currentLocation.pathname,
      o = qo(r.nextLocation.pathname, n) || r.nextLocation.pathname;
    return xf(i.pathname, o) != null || xf(i.pathname, s) != null;
  }
  const zb = "modulepreload",
    Fb = function (t) {
      return "/" + t;
    },
    qg = {},
    Ws = function (e, r, n) {
      let i = Promise.resolve();
      if (r && r.length > 0) {
        document.getElementsByTagName("link");
        const o = document.querySelector("meta[property=csp-nonce]"),
          a =
            (o == null ? void 0 : o.nonce) ||
            (o == null ? void 0 : o.getAttribute("nonce"));
        i = Promise.allSettled(
          r.map((l) => {
            if (((l = Fb(l)), l in qg)) return;
            qg[l] = !0;
            const u = l.endsWith(".css"),
              c = u ? '[rel="stylesheet"]' : "";
            if (document.querySelector(`link[href="${l}"]${c}`)) return;
            const h = document.createElement("link");
            if (
              ((h.rel = u ? "stylesheet" : zb),
              u || (h.as = "script"),
              (h.crossOrigin = ""),
              (h.href = l),
              a && h.setAttribute("nonce", a),
              document.head.appendChild(h),
              u)
            )
              return new Promise((d, f) => {
                h.addEventListener("load", d),
                  h.addEventListener("error", () =>
                    f(new Error(`Unable to preload CSS for ${l}`)),
                  );
              });
          }),
        );
      }
      function s(o) {
        const a = new Event("vite:preloadError", { cancelable: !0 });
        if (((a.payload = o), window.dispatchEvent(a), !a.defaultPrevented))
          throw o;
      }
      return i.then((o) => {
        for (const a of o || []) a.status === "rejected" && s(a.reason);
        return e().catch(s);
      });
    };

  function Un(t) {
    if (t === void 0)
      throw new ReferenceError(
        "this hasn't been initialised - super() hasn't been called",
      );
    return t;
  }
  function Y_(t, e) {
    (t.prototype = Object.create(e.prototype)),
      (t.prototype.constructor = t),
      (t.__proto__ = e);
  }
  /*!
   * GSAP 3.15.0
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
   */ var Cr = {
      autoSleep: 120,
      force3D: "auto",
      nullTargetWarn: 1,
      units: { lineHeight: "" },
    },
    El = { duration: 0.5, overwrite: !1, delay: 0 },
    em,
    wt,
    Pe,
    Wr = 1e8,
    we = 1 / Wr,
    bf = Math.PI * 2,
    Bb = bf / 4,
    Wb = 0,
    X_ = Math.sqrt,
    Hb = Math.cos,
    Vb = Math.sin,
    ft = function (e) {
      return typeof e == "string";
    },
    Be = function (e) {
      return typeof e == "function";
    },
    ni = function (e) {
      return typeof e == "number";
    },
    tm = function (e) {
      return typeof e > "u";
    },
    Pn = function (e) {
      return typeof e == "object";
    },
    or = function (e) {
      return e !== !1;
    },
    rm = function () {
      return typeof window < "u";
    },
    vu = function (e) {
      return Be(e) || ft(e);
    },
    J_ =
      (typeof ArrayBuffer == "function" && ArrayBuffer.isView) ||
      function () {},
    Lt = Array.isArray,
    qb = /random\([^)]+\)/g,
    Kb = /,\s*/g,
    Kg = /(?:-?\.?\d|\.)+/gi,
    Q_ = /[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,
    wo = /[-+=.]*\d+[.e-]*\d*[a-z%]*/g,
    id = /[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,
    Z_ = /[+-]=-?[.\d]+/,
    Gb = /[^,'"\[\]\s]+/gi,
    Yb = /^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,
    Ne,
    yn,
    Ef,
    nm,
    Pr = {},
    Ic = {},
    ew,
    tw = function (e) {
      return (Ic = Ko(e, Pr)) && cr;
    },
    im = function (e, r) {
      return console.warn(
        "Invalid property",
        e,
        "set to",
        r,
        "Missing plugin? gsap.registerPlugin()",
      );
    },
    Tl = function (e, r) {
      return !r && console.warn(e);
    },
    rw = function (e, r) {
      return (e && (Pr[e] = r) && Ic && (Ic[e] = r)) || Pr;
    },
    Cl = function () {
      return 0;
    },
    Xb = { suppressEvents: !0, isStart: !0, kill: !1 },
    Xu = { suppressEvents: !0, kill: !1 },
    Jb = { suppressEvents: !0 },
    sm = {},
    zi = [],
    Tf = {},
    nw,
    vr = {},
    sd = {},
    Gg = 30,
    Ju = [],
    om = "",
    am = function (e) {
      var r = e[0],
        n,
        i;
      if ((Pn(r) || Be(r) || (e = [e]), !(n = (r._gsap || {}).harness))) {
        for (i = Ju.length; i-- && !Ju[i].targetTest(r); );
        n = Ju[i];
      }
      for (i = e.length; i--; )
        (e[i] && (e[i]._gsap || (e[i]._gsap = new Ew(e[i], n)))) ||
          e.splice(i, 1);
      return e;
    },
    Es = function (e) {
      return e._gsap || am(Hr(e))[0]._gsap;
    },
    iw = function (e, r, n) {
      return (n = e[r]) && Be(n)
        ? e[r]()
        : (tm(n) && e.getAttribute && e.getAttribute(r)) || n;
    },
    ar = function (e, r) {
      return (e = e.split(",")).forEach(r) || e;
    },
    Ke = function (e) {
      return Math.round(e * 1e5) / 1e5 || 0;
    },
    Ae = function (e) {
      return Math.round(e * 1e7) / 1e7 || 0;
    },
    Po = function (e, r) {
      var n = r.charAt(0),
        i = parseFloat(r.substr(2));
      return (
        (e = parseFloat(e)),
        n === "+" ? e + i : n === "-" ? e - i : n === "*" ? e * i : e / i
      );
    },
    Qb = function (e, r) {
      for (var n = r.length, i = 0; e.indexOf(r[i]) < 0 && ++i < n; );
      return i < n;
    },
    Lc = function () {
      var e = zi.length,
        r = zi.slice(0),
        n,
        i;
      for (Tf = {}, zi.length = 0, n = 0; n < e; n++)
        (i = r[n]),
          i && i._lazy && (i.render(i._lazy[0], i._lazy[1], !0)._lazy = 0);
    },
    lm = function (e) {
      return !!(e._initted || e._startAt || e.add);
    },
    sw = function (e, r, n, i) {
      zi.length && !wt && Lc(),
        e.render(r, n, !!(wt && r < 0 && lm(e))),
        zi.length && !wt && Lc();
    },
    ow = function (e) {
      var r = parseFloat(e);
      return (r || r === 0) && (e + "").match(Gb).length < 2
        ? r
        : ft(e)
          ? e.trim()
          : e;
    },
    aw = function (e) {
      return e;
    },
    Or = function (e, r) {
      for (var n in r) n in e || (e[n] = r[n]);
      return e;
    },
    Zb = function (e) {
      return function (r, n) {
        for (var i in n)
          i in r || (i === "duration" && e) || i === "ease" || (r[i] = n[i]);
      };
    },
    Ko = function (e, r) {
      for (var n in r) e[n] = r[n];
      return e;
    },
    Yg = function t(e, r) {
      for (var n in r)
        n !== "__proto__" &&
          n !== "constructor" &&
          n !== "prototype" &&
          (e[n] = Pn(r[n]) ? t(e[n] || (e[n] = {}), r[n]) : r[n]);
      return e;
    },
    Dc = function (e, r) {
      var n = {},
        i;
      for (i in e) i in r || (n[i] = e[i]);
      return n;
    },
    qa = function (e) {
      var r = e.parent || Ne,
        n = e.keyframes ? Zb(Lt(e.keyframes)) : Or;
      if (or(e.inherit))
        for (; r; ) n(e, r.vars.defaults), (r = r.parent || r._dp);
      return e;
    },
    eE = function (e, r) {
      for (var n = e.length, i = n === r.length; i && n-- && e[n] === r[n]; );
      return n < 0;
    },
    lw = function (e, r, n, i, s) {
      var o = e[i],
        a;
      if (s) for (a = r[s]; o && o[s] > a; ) o = o._prev;
      return (
        o
          ? ((r._next = o._next), (o._next = r))
          : ((r._next = e[n]), (e[n] = r)),
        r._next ? (r._next._prev = r) : (e[i] = r),
        (r._prev = o),
        (r.parent = r._dp = e),
        r
      );
    },
    _h = function (e, r, n, i) {
      n === void 0 && (n = "_first"), i === void 0 && (i = "_last");
      var s = r._prev,
        o = r._next;
      s ? (s._next = o) : e[n] === r && (e[n] = o),
        o ? (o._prev = s) : e[i] === r && (e[i] = s),
        (r._next = r._prev = r.parent = null);
    },
    Vi = function (e, r) {
      e.parent &&
        (!r || e.parent.autoRemoveChildren) &&
        e.parent.remove &&
        e.parent.remove(e),
        (e._act = 0);
    },
    Ts = function (e, r) {
      if (e && (!r || r._end > e._dur || r._start < 0))
        for (var n = e; n; ) (n._dirty = 1), (n = n.parent);
      return e;
    },
    tE = function (e) {
      for (var r = e.parent; r && r.parent; )
        (r._dirty = 1), r.totalDuration(), (r = r.parent);
      return e;
    },
    Cf = function (e, r, n, i) {
      return (
        e._startAt &&
        (wt
          ? e._startAt.revert(Xu)
          : (e.vars.immediateRender && !e.vars.autoRevert) ||
            e._startAt.render(r, !0, i))
      );
    },
    rE = function t(e) {
      return !e || (e._ts && t(e.parent));
    },
    Xg = function (e) {
      return e._repeat ? Go(e._tTime, (e = e.duration() + e._rDelay)) * e : 0;
    },
    Go = function (e, r) {
      var n = Math.floor((e = Ae(e / r)));
      return e && n === e ? n - 1 : n;
    },
    Mc = function (e, r) {
      return (
        (e - r._start) * r._ts +
        (r._ts >= 0 ? 0 : r._dirty ? r.totalDuration() : r._tDur)
      );
    },
    wh = function (e) {
      return (e._end = Ae(
        e._start + (e._tDur / Math.abs(e._ts || e._rts || we) || 0),
      ));
    },
    xh = function (e, r) {
      var n = e._dp;
      return (
        n &&
          n.smoothChildTiming &&
          e._ts &&
          ((e._start = Ae(
            n._time -
              (e._ts > 0
                ? r / e._ts
                : ((e._dirty ? e.totalDuration() : e._tDur) - r) / -e._ts),
          )),
          wh(e),
          n._dirty || Ts(n, e)),
        e
      );
    },
    uw = function (e, r) {
      var n;
      if (
        ((r._time ||
          (!r._dur && r._initted) ||
          (r._start < e._time && (r._dur || !r.add))) &&
          ((n = Mc(e.rawTime(), r)),
          (!r._dur || Yl(0, r.totalDuration(), n) - r._tTime > we) &&
            r.render(n, !0)),
        Ts(e, r)._dp && e._initted && e._time >= e._dur && e._ts)
      ) {
        if (e._dur < e.duration())
          for (n = e; n._dp; )
            n.rawTime() >= 0 && n.totalTime(n._tTime), (n = n._dp);
        e._zTime = -we;
      }
    },
    kn = function (e, r, n, i) {
      return (
        r.parent && Vi(r),
        (r._start = Ae(
          (ni(n) ? n : n || e !== Ne ? Lr(e, n, r) : e._time) + r._delay,
        )),
        (r._end = Ae(
          r._start + (r.totalDuration() / Math.abs(r.timeScale()) || 0),
        )),
        lw(e, r, "_first", "_last", e._sort ? "_start" : 0),
        Rf(r) || (e._recent = r),
        i || uw(e, r),
        e._ts < 0 && xh(e, e._tTime),
        e
      );
    },
    cw = function (e, r) {
      return (
        (Pr.ScrollTrigger || im("scrollTrigger", r)) &&
        Pr.ScrollTrigger.create(r, e)
      );
    },
    hw = function (e, r, n, i, s) {
      if ((cm(e, r, s), !e._initted)) return 1;
      if (
        !n &&
        e._pt &&
        !wt &&
        ((e._dur && e.vars.lazy !== !1) || (!e._dur && e.vars.lazy)) &&
        nw !== _r.frame
      )
        return zi.push(e), (e._lazy = [s, i]), 1;
    },
    nE = function t(e) {
      var r = e.parent;
      return r && r._ts && r._initted && !r._lock && (r.rawTime() < 0 || t(r));
    },
    Rf = function (e) {
      var r = e.data;
      return r === "isFromStart" || r === "isStart";
    },
    iE = function (e, r, n, i) {
      var s = e.ratio,
        o =
          r < 0 ||
          (!r &&
            ((!e._start && nE(e) && !(!e._initted && Rf(e))) ||
              ((e._ts < 0 || e._dp._ts < 0) && !Rf(e))))
            ? 0
            : 1,
        a = e._rDelay,
        l = 0,
        u,
        c,
        h;
      if (
        (a &&
          e._repeat &&
          ((l = Yl(0, e._tDur, r)),
          (c = Go(l, a)),
          e._yoyo && c & 1 && (o = 1 - o),
          c !== Go(e._tTime, a) &&
            ((s = 1 - o),
            e.vars.repeatRefresh && e._initted && e.invalidate())),
        o !== s || wt || i || e._zTime === we || (!r && e._zTime))
      ) {
        if (!e._initted && hw(e, r, i, n, l)) return;
        for (
          h = e._zTime,
            e._zTime = r || (n ? we : 0),
            n || (n = r && !h),
            e.ratio = o,
            e._from && (o = 1 - o),
            e._time = 0,
            e._tTime = l,
            u = e._pt;
          u;

        )
          u.r(o, u.d), (u = u._next);
        r < 0 && Cf(e, r, n, !0),
          e._onUpdate && !n && kr(e, "onUpdate"),
          l && e._repeat && !n && e.parent && kr(e, "onRepeat"),
          (r >= e._tDur || r < 0) &&
            e.ratio === o &&
            (o && Vi(e, 1),
            !n &&
              !wt &&
              (kr(e, o ? "onComplete" : "onReverseComplete", !0),
              e._prom && e._prom()));
      } else e._zTime || (e._zTime = r);
    },
    sE = function (e, r, n) {
      var i;
      if (n > r)
        for (i = e._first; i && i._start <= n; ) {
          if (i.data === "isPause" && i._start > r) return i;
          i = i._next;
        }
      else
        for (i = e._last; i && i._start >= n; ) {
          if (i.data === "isPause" && i._start < r) return i;
          i = i._prev;
        }
    },
    Yo = function (e, r, n, i) {
      var s = e._repeat,
        o = Ae(r) || 0,
        a = e._tTime / e._tDur;
      return (
        a && !i && (e._time *= o / e._dur),
        (e._dur = o),
        (e._tDur = s ? (s < 0 ? 1e10 : Ae(o * (s + 1) + e._rDelay * s)) : o),
        a > 0 && !i && xh(e, (e._tTime = e._tDur * a)),
        e.parent && wh(e),
        n || Ts(e.parent, e),
        e
      );
    },
    Jg = function (e) {
      return e instanceof tr ? Ts(e) : Yo(e, e._dur);
    },
    oE = { _start: 0, endTime: Cl, totalDuration: Cl },
    Lr = function t(e, r, n) {
      var i = e.labels,
        s = e._recent || oE,
        o = e.duration() >= Wr ? s.endTime(!1) : e._dur,
        a,
        l,
        u;
      return ft(r) && (isNaN(r) || r in i)
        ? ((l = r.charAt(0)),
          (u = r.substr(-1) === "%"),
          (a = r.indexOf("=")),
          l === "<" || l === ">"
            ? (a >= 0 && (r = r.replace(/=/, "")),
              (l === "<" ? s._start : s.endTime(s._repeat >= 0)) +
                (parseFloat(r.substr(1)) || 0) *
                  (u ? (a < 0 ? s : n).totalDuration() / 100 : 1))
            : a < 0
              ? (r in i || (i[r] = o), i[r])
              : ((l = parseFloat(r.charAt(a - 1) + r.substr(a + 1))),
                u && n && (l = (l / 100) * (Lt(n) ? n[0] : n).totalDuration()),
                a > 1 ? t(e, r.substr(0, a - 1), n) + l : o + l))
        : r == null
          ? o
          : +r;
    },
    Ka = function (e, r, n) {
      var i = ni(r[1]),
        s = (i ? 2 : 1) + (e < 2 ? 0 : 1),
        o = r[s],
        a,
        l;
      if ((i && (o.duration = r[1]), (o.parent = n), e)) {
        for (a = o, l = n; l && !("immediateRender" in a); )
          (a = l.vars.defaults || {}), (l = or(l.vars.inherit) && l.parent);
        (o.immediateRender = or(a.immediateRender)),
          e < 2 ? (o.runBackwards = 1) : (o.startAt = r[s - 1]);
      }
      return new Ze(r[0], o, r[s + 1]);
    },
    Zi = function (e, r) {
      return e || e === 0 ? r(e) : r;
    },
    Yl = function (e, r, n) {
      return n < e ? e : n > r ? r : n;
    },
    Nt = function (e, r) {
      return !ft(e) || !(r = Yb.exec(e)) ? "" : r[1];
    },
    aE = function (e, r, n) {
      return Zi(n, function (i) {
        return Yl(e, r, i);
      });
    },
    Pf = [].slice,
    dw = function (e, r) {
      return (
        e &&
        Pn(e) &&
        "length" in e &&
        ((!r && !e.length) || (e.length - 1 in e && Pn(e[0]))) &&
        !e.nodeType &&
        e !== yn
      );
    },
    lE = function (e, r, n) {
      return (
        n === void 0 && (n = []),
        e.forEach(function (i) {
          var s;
          return (ft(i) && !r) || dw(i, 1)
            ? (s = n).push.apply(s, Hr(i))
            : n.push(i);
        }) || n
      );
    },
    Hr = function (e, r, n) {
      return Pe && !r && Pe.selector
        ? Pe.selector(e)
        : ft(e) && !n && (Ef || !Xo())
          ? Pf.call((r || nm).querySelectorAll(e), 0)
          : Lt(e)
            ? lE(e, n)
            : dw(e)
              ? Pf.call(e, 0)
              : e
                ? [e]
                : [];
    },
    Of = function (e) {
      return (
        (e = Hr(e)[0] || Tl("Invalid scope") || {}),
        function (r) {
          var n = e.current || e.nativeElement || e;
          return Hr(
            r,
            n.querySelectorAll
              ? n
              : n === e
                ? Tl("Invalid scope") || nm.createElement("div")
                : e,
          );
        }
      );
    },
    fw = function (e) {
      return e.sort(function () {
        return 0.5 - Math.random();
      });
    },
    pw = function (e) {
      if (Be(e)) return e;
      var r = Pn(e) ? e : { each: e },
        n = Cs(r.ease),
        i = r.from || 0,
        s = parseFloat(r.base) || 0,
        o = {},
        a = i > 0 && i < 1,
        l = isNaN(i) || a,
        u = r.axis,
        c = i,
        h = i;
      return (
        ft(i)
          ? (c = h = { center: 0.5, edges: 0.5, end: 1 }[i] || 0)
          : !a && l && ((c = i[0]), (h = i[1])),
        function (d, f, m) {
          var g = (m || r).length,
            _ = o[g],
            v,
            p,
            y,
            x,
            S,
            E,
            k,
            C,
            P;
          if (!_) {
            if (((P = r.grid === "auto" ? 0 : (r.grid || [1, Wr])[1]), !P)) {
              for (
                k = -Wr;
                k < (k = m[P++].getBoundingClientRect().left) && P < g;

              );
              P < g && P--;
            }
            for (
              _ = o[g] = [],
                v = l ? Math.min(P, g) * c - 0.5 : i % P,
                p = P === Wr ? 0 : l ? (g * h) / P - 0.5 : (i / P) | 0,
                k = 0,
                C = Wr,
                E = 0;
              E < g;
              E++
            )
              (y = (E % P) - v),
                (x = p - ((E / P) | 0)),
                (_[E] = S =
                  u ? Math.abs(u === "y" ? x : y) : X_(y * y + x * x)),
                S > k && (k = S),
                S < C && (C = S);
            i === "random" && fw(_),
              (_.max = k - C),
              (_.min = C),
              (_.v = g =
                (parseFloat(r.amount) ||
                  parseFloat(r.each) *
                    (P > g
                      ? g - 1
                      : u
                        ? u === "y"
                          ? g / P
                          : P
                        : Math.max(P, g / P)) ||
                  0) * (i === "edges" ? -1 : 1)),
              (_.b = g < 0 ? s - g : s),
              (_.u = Nt(r.amount || r.each) || 0),
              (n = n && g < 0 ? xE(n) : n);
          }
          return (
            (g = (_[d] - _.min) / _.max || 0),
            Ae(_.b + (n ? n(g) : g) * _.v) + _.u
          );
        }
      );
    },
    Af = function (e) {
      var r = Math.pow(10, ((e + "").split(".")[1] || "").length);
      return function (n) {
        var i = Ae(Math.round(parseFloat(n) / e) * e * r);
        return (i - (i % 1)) / r + (ni(n) ? 0 : Nt(n));
      };
    },
    mw = function (e, r) {
      var n = Lt(e),
        i,
        s;
      return (
        !n &&
          Pn(e) &&
          ((i = n = e.radius || Wr),
          e.values
            ? ((e = Hr(e.values)), (s = !ni(e[0])) && (i *= i))
            : (e = Af(e.increment))),
        Zi(
          r,
          n
            ? Be(e)
              ? function (o) {
                  return (s = e(o)), Math.abs(s - o) <= i ? s : o;
                }
              : function (o) {
                  for (
                    var a = parseFloat(s ? o.x : o),
                      l = parseFloat(s ? o.y : 0),
                      u = Wr,
                      c = 0,
                      h = e.length,
                      d,
                      f;
                    h--;

                  )
                    s
                      ? ((d = e[h].x - a),
                        (f = e[h].y - l),
                        (d = d * d + f * f))
                      : (d = Math.abs(e[h] - a)),
                      d < u && ((u = d), (c = h));
                  return (
                    (c = !i || u <= i ? e[c] : o),
                    s || c === o || ni(o) ? c : c + Nt(o)
                  );
                }
            : Af(e),
        )
      );
    },
    gw = function (e, r, n, i) {
      return Zi(Lt(e) ? !r : n === !0 ? !!(n = 0) : !i, function () {
        return Lt(e)
          ? e[~~(Math.random() * e.length)]
          : (n = n || 1e-5) &&
              (i = n < 1 ? Math.pow(10, (n + "").length - 2) : 1) &&
              Math.floor(
                Math.round(
                  (e - n / 2 + Math.random() * (r - e + n * 0.99)) / n,
                ) *
                  n *
                  i,
              ) / i;
      });
    },
    uE = function () {
      for (var e = arguments.length, r = new Array(e), n = 0; n < e; n++)
        r[n] = arguments[n];
      return function (i) {
        return r.reduce(function (s, o) {
          return o(s);
        }, i);
      };
    },
    cE = function (e, r) {
      return function (n) {
        return e(parseFloat(n)) + (r || Nt(n));
      };
    },
    hE = function (e, r, n) {
      return yw(e, r, 0, 1, n);
    },
    vw = function (e, r, n) {
      return Zi(n, function (i) {
        return e[~~r(i)];
      });
    },
    dE = function t(e, r, n) {
      var i = r - e;
      return Lt(e)
        ? vw(e, t(0, e.length), r)
        : Zi(n, function (s) {
            return ((i + ((s - e) % i)) % i) + e;
          });
    },
    fE = function t(e, r, n) {
      var i = r - e,
        s = i * 2;
      return Lt(e)
        ? vw(e, t(0, e.length - 1), r)
        : Zi(n, function (o) {
            return (o = (s + ((o - e) % s)) % s || 0), e + (o > i ? s - o : o);
          });
    },
    Rl = function (e) {
      return e.replace(qb, function (r) {
        var n = r.indexOf("[") + 1,
          i = r.substring(n || 7, n ? r.indexOf("]") : r.length - 1).split(Kb);
        return gw(n ? i : +i[0], n ? 0 : +i[1], +i[2] || 1e-5);
      });
    },
    yw = function (e, r, n, i, s) {
      var o = r - e,
        a = i - n;
      return Zi(s, function (l) {
        return n + (((l - e) / o) * a || 0);
      });
    },
    pE = function t(e, r, n, i) {
      var s = isNaN(e + r)
        ? 0
        : function (f) {
            return (1 - f) * e + f * r;
          };
      if (!s) {
        var o = ft(e),
          a = {},
          l,
          u,
          c,
          h,
          d;
        if ((n === !0 && (i = 1) && (n = null), o))
          (e = { p: e }), (r = { p: r });
        else if (Lt(e) && !Lt(r)) {
          for (c = [], h = e.length, d = h - 2, u = 1; u < h; u++)
            c.push(t(e[u - 1], e[u]));
          h--,
            (s = function (m) {
              m *= h;
              var g = Math.min(d, ~~m);
              return c[g](m - g);
            }),
            (n = r);
        } else i || (e = Ko(Lt(e) ? [] : {}, e));
        if (!c) {
          for (l in r) um.call(a, e, l, "get", r[l]);
          s = function (m) {
            return fm(m, a) || (o ? e.p : e);
          };
        }
      }
      return Zi(n, s);
    },
    Qg = function (e, r, n) {
      var i = e.labels,
        s = Wr,
        o,
        a,
        l;
      for (o in i)
        (a = i[o] - r),
          a < 0 == !!n && a && s > (a = Math.abs(a)) && ((l = o), (s = a));
      return l;
    },
    kr = function (e, r, n) {
      var i = e.vars,
        s = i[r],
        o = Pe,
        a = e._ctx,
        l,
        u,
        c;
      if (s)
        return (
          (l = i[r + "Params"]),
          (u = i.callbackScope || e),
          n && zi.length && Lc(),
          a && (Pe = a),
          (c = l ? s.apply(u, l) : s.call(u)),
          (Pe = o),
          c
        );
    },
    Ca = function (e) {
      return (
        Vi(e),
        e.scrollTrigger && e.scrollTrigger.kill(!!wt),
        e.progress() < 1 && kr(e, "onInterrupt"),
        e
      );
    },
    xo,
    _w = [],
    ww = function (e) {
      if (e)
        if (((e = (!e.name && e.default) || e), rm() || e.headless)) {
          var r = e.name,
            n = Be(e),
            i =
              r && !n && e.init
                ? function () {
                    this._props = [];
                  }
                : e,
            s = {
              init: Cl,
              render: fm,
              add: um,
              kill: AE,
              modifier: OE,
              rawVars: 0,
            },
            o = {
              targetTest: 0,
              get: 0,
              getSetter: dm,
              aliases: {},
              register: 0,
            };
          if ((Xo(), e !== i)) {
            if (vr[r]) return;
            Or(i, Or(Dc(e, s), o)),
              Ko(i.prototype, Ko(s, Dc(e, o))),
              (vr[(i.prop = r)] = i),
              e.targetTest && (Ju.push(i), (sm[r] = 1)),
              (r =
                (r === "css"
                  ? "CSS"
                  : r.charAt(0).toUpperCase() + r.substr(1)) + "Plugin");
          }
          rw(r, i), e.register && e.register(cr, i, lr);
        } else _w.push(e);
    },
    _e = 255,
    Ra = {
      aqua: [0, _e, _e],
      lime: [0, _e, 0],
      silver: [192, 192, 192],
      black: [0, 0, 0],
      maroon: [128, 0, 0],
      teal: [0, 128, 128],
      blue: [0, 0, _e],
      navy: [0, 0, 128],
      white: [_e, _e, _e],
      olive: [128, 128, 0],
      yellow: [_e, _e, 0],
      orange: [_e, 165, 0],
      gray: [128, 128, 128],
      purple: [128, 0, 128],
      green: [0, 128, 0],
      red: [_e, 0, 0],
      pink: [_e, 192, 203],
      cyan: [0, _e, _e],
      transparent: [_e, _e, _e, 0],
    },
    od = function (e, r, n) {
      return (
        (e += e < 0 ? 1 : e > 1 ? -1 : 0),
        ((e * 6 < 1
          ? r + (n - r) * e * 6
          : e < 0.5
            ? n
            : e * 3 < 2
              ? r + (n - r) * (2 / 3 - e) * 6
              : r) *
          _e +
          0.5) |
          0
      );
    },
    xw = function (e, r, n) {
      var i = e ? (ni(e) ? [e >> 16, (e >> 8) & _e, e & _e] : 0) : Ra.black,
        s,
        o,
        a,
        l,
        u,
        c,
        h,
        d,
        f,
        m;
      if (!i) {
        if ((e.substr(-1) === "," && (e = e.substr(0, e.length - 1)), Ra[e]))
          i = Ra[e];
        else if (e.charAt(0) === "#") {
          if (
            (e.length < 6 &&
              ((s = e.charAt(1)),
              (o = e.charAt(2)),
              (a = e.charAt(3)),
              (e =
                "#" +
                s +
                s +
                o +
                o +
                a +
                a +
                (e.length === 5 ? e.charAt(4) + e.charAt(4) : ""))),
            e.length === 9)
          )
            return (
              (i = parseInt(e.substr(1, 6), 16)),
              [i >> 16, (i >> 8) & _e, i & _e, parseInt(e.substr(7), 16) / 255]
            );
          (e = parseInt(e.substr(1), 16)),
            (i = [e >> 16, (e >> 8) & _e, e & _e]);
        } else if (e.substr(0, 3) === "hsl") {
          if (((i = m = e.match(Kg)), !r))
            (l = (+i[0] % 360) / 360),
              (u = +i[1] / 100),
              (c = +i[2] / 100),
              (o = c <= 0.5 ? c * (u + 1) : c + u - c * u),
              (s = c * 2 - o),
              i.length > 3 && (i[3] *= 1),
              (i[0] = od(l + 1 / 3, s, o)),
              (i[1] = od(l, s, o)),
              (i[2] = od(l - 1 / 3, s, o));
          else if (~e.indexOf("="))
            return (i = e.match(Q_)), n && i.length < 4 && (i[3] = 1), i;
        } else i = e.match(Kg) || Ra.transparent;
        i = i.map(Number);
      }
      return (
        r &&
          !m &&
          ((s = i[0] / _e),
          (o = i[1] / _e),
          (a = i[2] / _e),
          (h = Math.max(s, o, a)),
          (d = Math.min(s, o, a)),
          (c = (h + d) / 2),
          h === d
            ? (l = u = 0)
            : ((f = h - d),
              (u = c > 0.5 ? f / (2 - h - d) : f / (h + d)),
              (l =
                h === s
                  ? (o - a) / f + (o < a ? 6 : 0)
                  : h === o
                    ? (a - s) / f + 2
                    : (s - o) / f + 4),
              (l *= 60)),
          (i[0] = ~~(l + 0.5)),
          (i[1] = ~~(u * 100 + 0.5)),
          (i[2] = ~~(c * 100 + 0.5))),
        n && i.length < 4 && (i[3] = 1),
        i
      );
    },
    Sw = function (e) {
      var r = [],
        n = [],
        i = -1;
      return (
        e.split(Fi).forEach(function (s) {
          var o = s.match(wo) || [];
          r.push.apply(r, o), n.push((i += o.length + 1));
        }),
        (r.c = n),
        r
      );
    },
    Zg = function (e, r, n) {
      var i = "",
        s = (e + i).match(Fi),
        o = r ? "hsla(" : "rgba(",
        a = 0,
        l,
        u,
        c,
        h;
      if (!s) return e;
      if (
        ((s = s.map(function (d) {
          return (
            (d = xw(d, r, 1)) &&
            o +
              (r
                ? d[0] + "," + d[1] + "%," + d[2] + "%," + d[3]
                : d.join(",")) +
              ")"
          );
        })),
        n && ((c = Sw(e)), (l = n.c), l.join(i) !== c.c.join(i)))
      )
        for (u = e.replace(Fi, "1").split(wo), h = u.length - 1; a < h; a++)
          i +=
            u[a] +
            (~l.indexOf(a)
              ? s.shift() || o + "0,0,0,0)"
              : (c.length ? c : s.length ? s : n).shift());
      if (!u)
        for (u = e.split(Fi), h = u.length - 1; a < h; a++) i += u[a] + s[a];
      return i + u[h];
    },
    Fi = (function () {
      var t =
          "(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b",
        e;
      for (e in Ra) t += "|" + e + "\\b";
      return new RegExp(t + ")", "gi");
    })(),
    mE = /hsl[a]?\(/,
    kw = function (e) {
      var r = e.join(" "),
        n;
      if (((Fi.lastIndex = 0), Fi.test(r)))
        return (
          (n = mE.test(r)),
          (e[1] = Zg(e[1], n)),
          (e[0] = Zg(e[0], n, Sw(e[1]))),
          !0
        );
    },
    Pl,
    _r = (function () {
      var t = Date.now,
        e = 500,
        r = 33,
        n = t(),
        i = n,
        s = 1e3 / 240,
        o = s,
        a = [],
        l,
        u,
        c,
        h,
        d,
        f,
        m = function g(_) {
          var v = t() - i,
            p = _ === !0,
            y,
            x,
            S,
            E;
          if (
            ((v > e || v < 0) && (n += v - r),
            (i += v),
            (S = i - n),
            (y = S - o),
            (y > 0 || p) &&
              ((E = ++h.frame),
              (d = S - h.time * 1e3),
              (h.time = S = S / 1e3),
              (o += y + (y >= s ? 4 : s - y)),
              (x = 1)),
            p || (l = u(g)),
            x)
          )
            for (f = 0; f < a.length; f++) a[f](S, d, E, _);
        };
      return (
        (h = {
          time: 0,
          frame: 0,
          tick: function () {
            m(!0);
          },
          deltaRatio: function (_) {
            return d / (1e3 / (_ || 60));
          },
          wake: function () {
            ew &&
              (!Ef &&
                rm() &&
                ((yn = Ef = window),
                (nm = yn.document || {}),
                (Pr.gsap = cr),
                (yn.gsapVersions || (yn.gsapVersions = [])).push(cr.version),
                tw(Ic || yn.GreenSockGlobals || (!yn.gsap && yn) || {}),
                _w.forEach(ww)),
              (c = typeof requestAnimationFrame < "u" && requestAnimationFrame),
              l && h.sleep(),
              (u =
                c ||
                function (_) {
                  return setTimeout(_, (o - h.time * 1e3 + 1) | 0);
                }),
              (Pl = 1),
              m(2));
          },
          sleep: function () {
            (c ? cancelAnimationFrame : clearTimeout)(l), (Pl = 0), (u = Cl);
          },
          lagSmoothing: function (_, v) {
            (e = _ || 1 / 0), (r = Math.min(v || 33, e));
          },
          fps: function (_) {
            (s = 1e3 / (_ || 240)), (o = h.time * 1e3 + s);
          },
          add: function (_, v, p) {
            var y = v
              ? function (x, S, E, k) {
                  _(x, S, E, k), h.remove(y);
                }
              : _;
            return h.remove(_), a[p ? "unshift" : "push"](y), Xo(), y;
          },
          remove: function (_, v) {
            ~(v = a.indexOf(_)) && a.splice(v, 1) && f >= v && f--;
          },
          _listeners: a,
        }),
        h
      );
    })(),
    Xo = function () {
      return !Pl && _r.wake();
    },
    ue = {},
    gE = /^[\d.\-M][\d.\-,\s]/,
    vE = /["']/g,
    yE = function (e) {
      for (
        var r = {},
          n = e.substr(1, e.length - 3).split(":"),
          i = n[0],
          s = 1,
          o = n.length,
          a,
          l,
          u;
        s < o;
        s++
      )
        (l = n[s]),
          (a = s !== o - 1 ? l.lastIndexOf(",") : l.length),
          (u = l.substr(0, a)),
          (r[i] = isNaN(u) ? u.replace(vE, "").trim() : +u),
          (i = l.substr(a + 1).trim());
      return r;
    },
    _E = function (e) {
      var r = e.indexOf("(") + 1,
        n = e.indexOf(")"),
        i = e.indexOf("(", r);
      return e.substring(r, ~i && i < n ? e.indexOf(")", n + 1) : n);
    },
    wE = function (e) {
      var r = (e + "").split("("),
        n = ue[r[0]];
      return n && r.length > 1 && n.config
        ? n.config.apply(
            null,
            ~e.indexOf("{") ? [yE(r[1])] : _E(e).split(",").map(ow),
          )
        : ue._CE && gE.test(e)
          ? ue._CE("", e)
          : n;
    },
    xE = function (e) {
      return function (r) {
        return 1 - e(1 - r);
      };
    },
    Cs = function (e, r) {
      return (e && (Be(e) ? e : ue[e] || wE(e))) || r;
    },
    Hs = function (e, r, n, i) {
      n === void 0 &&
        (n = function (l) {
          return 1 - r(1 - l);
        }),
        i === void 0 &&
          (i = function (l) {
            return l < 0.5 ? r(l * 2) / 2 : 1 - r((1 - l) * 2) / 2;
          });
      var s = { easeIn: r, easeOut: n, easeInOut: i },
        o;
      return (
        ar(e, function (a) {
          (ue[a] = Pr[a] = s), (ue[(o = a.toLowerCase())] = n);
          for (var l in s)
            ue[
              o + (l === "easeIn" ? ".in" : l === "easeOut" ? ".out" : ".inOut")
            ] = ue[a + "." + l] = s[l];
        }),
        s
      );
    },
    bw = function (e) {
      return function (r) {
        return r < 0.5 ? (1 - e(1 - r * 2)) / 2 : 0.5 + e((r - 0.5) * 2) / 2;
      };
    },
    ad = function t(e, r, n) {
      var i = r >= 1 ? r : 1,
        s = (n || (e ? 0.3 : 0.45)) / (r < 1 ? r : 1),
        o = (s / bf) * (Math.asin(1 / i) || 0),
        a = function (c) {
          return c === 1 ? 1 : i * Math.pow(2, -10 * c) * Vb((c - o) * s) + 1;
        },
        l =
          e === "out"
            ? a
            : e === "in"
              ? function (u) {
                  return 1 - a(1 - u);
                }
              : bw(a);
      return (
        (s = bf / s),
        (l.config = function (u, c) {
          return t(e, u, c);
        }),
        l
      );
    },
    ld = function t(e, r) {
      r === void 0 && (r = 1.70158);
      var n = function (o) {
          return o ? --o * o * ((r + 1) * o + r) + 1 : 0;
        },
        i =
          e === "out"
            ? n
            : e === "in"
              ? function (s) {
                  return 1 - n(1 - s);
                }
              : bw(n);
      return (
        (i.config = function (s) {
          return t(e, s);
        }),
        i
      );
    };
  ar("Linear,Quad,Cubic,Quart,Quint,Strong", function (t, e) {
    var r = e < 5 ? e + 1 : e;
    Hs(
      t + ",Power" + (r - 1),
      e
        ? function (n) {
            return Math.pow(n, r);
          }
        : function (n) {
            return n;
          },
      function (n) {
        return 1 - Math.pow(1 - n, r);
      },
      function (n) {
        return n < 0.5
          ? Math.pow(n * 2, r) / 2
          : 1 - Math.pow((1 - n) * 2, r) / 2;
      },
    );
  });
  ue.Linear.easeNone = ue.none = ue.Linear.easeIn;
  Hs("Elastic", ad("in"), ad("out"), ad());
  (function (t, e) {
    var r = 1 / e,
      n = 2 * r,
      i = 2.5 * r,
      s = function (a) {
        return a < r
          ? t * a * a
          : a < n
            ? t * Math.pow(a - 1.5 / e, 2) + 0.75
            : a < i
              ? t * (a -= 2.25 / e) * a + 0.9375
              : t * Math.pow(a - 2.625 / e, 2) + 0.984375;
      };
    Hs(
      "Bounce",
      function (o) {
        return 1 - s(1 - o);
      },
      s,
    );
  })(7.5625, 2.75);
  Hs("Expo", function (t) {
    return Math.pow(2, 10 * (t - 1)) * t + t * t * t * t * t * t * (1 - t);
  });
  Hs("Circ", function (t) {
    return -(X_(1 - t * t) - 1);
  });
  Hs("Sine", function (t) {
    return t === 1 ? 1 : -Hb(t * Bb) + 1;
  });
  Hs("Back", ld("in"), ld("out"), ld());
  ue.SteppedEase =
    ue.steps =
    Pr.SteppedEase =
      {
        config: function (e, r) {
          e === void 0 && (e = 1);
          var n = 1 / e,
            i = e + (r ? 0 : 1),
            s = r ? 1 : 0,
            o = 1 - we;
          return function (a) {
            return (((i * Yl(0, o, a)) | 0) + s) * n;
          };
        },
      };
  El.ease = ue["quad.out"];
  ar(
    "onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt",
    function (t) {
      return (om += t + "," + t + "Params,");
    },
  );
  var Ew = function (e, r) {
      (this.id = Wb++),
        (e._gsap = this),
        (this.target = e),
        (this.harness = r),
        (this.get = r ? r.get : iw),
        (this.set = r ? r.getSetter : dm);
    },
    Ol = (function () {
      function t(r) {
        (this.vars = r),
          (this._delay = +r.delay || 0),
          (this._repeat = r.repeat === 1 / 0 ? -2 : r.repeat || 0) &&
            ((this._rDelay = r.repeatDelay || 0),
            (this._yoyo = !!r.yoyo || !!r.yoyoEase)),
          (this._ts = 1),
          Yo(this, +r.duration, 1, 1),
          (this.data = r.data),
          Pe && ((this._ctx = Pe), Pe.data.push(this)),
          Pl || _r.wake();
      }
      var e = t.prototype;
      return (
        (e.delay = function (n) {
          return n || n === 0
            ? (this.parent &&
                this.parent.smoothChildTiming &&
                this.startTime(this._start + n - this._delay),
              (this._delay = n),
              this)
            : this._delay;
        }),
        (e.duration = function (n) {
          return arguments.length
            ? this.totalDuration(
                this._repeat > 0 ? n + (n + this._rDelay) * this._repeat : n,
              )
            : this.totalDuration() && this._dur;
        }),
        (e.totalDuration = function (n) {
          return arguments.length
            ? ((this._dirty = 0),
              Yo(
                this,
                this._repeat < 0
                  ? n
                  : (n - this._repeat * this._rDelay) / (this._repeat + 1),
              ))
            : this._tDur;
        }),
        (e.totalTime = function (n, i) {
          if ((Xo(), !arguments.length)) return this._tTime;
          var s = this._dp;
          if (s && s.smoothChildTiming && this._ts) {
            for (
              xh(this, n), !s._dp || s.parent || uw(s, this);
              s && s.parent;

            )
              s.parent._time !==
                s._start +
                  (s._ts >= 0
                    ? s._tTime / s._ts
                    : (s.totalDuration() - s._tTime) / -s._ts) &&
                s.totalTime(s._tTime, !0),
                (s = s.parent);
            !this.parent &&
              this._dp.autoRemoveChildren &&
              ((this._ts > 0 && n < this._tDur) ||
                (this._ts < 0 && n > 0) ||
                (!this._tDur && !n)) &&
              kn(this._dp, this, this._start - this._delay);
          }
          return (
            (this._tTime !== n ||
              (!this._dur && !i) ||
              (this._initted && Math.abs(this._zTime) === we) ||
              (!this._initted && this._dur && n) ||
              (!n && !this._initted && (this.add || this._ptLookup))) &&
              (this._ts || (this._pTime = n), sw(this, n, i)),
            this
          );
        }),
        (e.time = function (n, i) {
          return arguments.length
            ? this.totalTime(
                Math.min(this.totalDuration(), n + Xg(this)) %
                  (this._dur + this._rDelay) || (n ? this._dur : 0),
                i,
              )
            : this._time;
        }),
        (e.totalProgress = function (n, i) {
          return arguments.length
            ? this.totalTime(this.totalDuration() * n, i)
            : this.totalDuration()
              ? Math.min(1, this._tTime / this._tDur)
              : this.rawTime() >= 0 && this._initted
                ? 1
                : 0;
        }),
        (e.progress = function (n, i) {
          return arguments.length
            ? this.totalTime(
                this.duration() *
                  (this._yoyo && !(this.iteration() & 1) ? 1 - n : n) +
                  Xg(this),
                i,
              )
            : this.duration()
              ? Math.min(1, this._time / this._dur)
              : this.rawTime() > 0
                ? 1
                : 0;
        }),
        (e.iteration = function (n, i) {
          var s = this.duration() + this._rDelay;
          return arguments.length
            ? this.totalTime(this._time + (n - 1) * s, i)
            : this._repeat
              ? Go(this._tTime, s) + 1
              : 1;
        }),
        (e.timeScale = function (n, i) {
          if (!arguments.length) return this._rts === -we ? 0 : this._rts;
          if (this._rts === n) return this;
          var s =
            this.parent && this._ts ? Mc(this.parent._time, this) : this._tTime;
          return (
            (this._rts = +n || 0),
            (this._ts = this._ps || n === -we ? 0 : this._rts),
            this.totalTime(
              Yl(-Math.abs(this._delay), this.totalDuration(), s),
              i !== !1,
            ),
            wh(this),
            tE(this)
          );
        }),
        (e.paused = function (n) {
          return arguments.length
            ? (this._ps !== n &&
                ((this._ps = n),
                n
                  ? ((this._pTime =
                      this._tTime || Math.max(-this._delay, this.rawTime())),
                    (this._ts = this._act = 0))
                  : (Xo(),
                    (this._ts = this._rts),
                    this.totalTime(
                      this.parent && !this.parent.smoothChildTiming
                        ? this.rawTime()
                        : this._tTime || this._pTime,
                      this.progress() === 1 &&
                        Math.abs(this._zTime) !== we &&
                        (this._tTime -= we),
                    ))),
              this)
            : this._ps;
        }),
        (e.startTime = function (n) {
          if (arguments.length) {
            this._start = Ae(n);
            var i = this.parent || this._dp;
            return (
              i &&
                (i._sort || !this.parent) &&
                kn(i, this, this._start - this._delay),
              this
            );
          }
          return this._start;
        }),
        (e.endTime = function (n) {
          return (
            this._start +
            (or(n) ? this.totalDuration() : this.duration()) /
              Math.abs(this._ts || 1)
          );
        }),
        (e.rawTime = function (n) {
          var i = this.parent || this._dp;
          return i
            ? n &&
              (!this._ts ||
                (this._repeat && this._time && this.totalProgress() < 1))
              ? this._tTime % (this._dur + this._rDelay)
              : this._ts
                ? Mc(i.rawTime(n), this)
                : this._tTime
            : this._tTime;
        }),
        (e.revert = function (n) {
          n === void 0 && (n = Jb);
          var i = wt;
          return (
            (wt = n),
            lm(this) &&
              (this.timeline && this.timeline.revert(n),
              this.totalTime(-0.01, n.suppressEvents)),
            this.data !== "nested" && n.kill !== !1 && this.kill(),
            (wt = i),
            this
          );
        }),
        (e.globalTime = function (n) {
          for (var i = this, s = arguments.length ? n : i.rawTime(); i; )
            (s = i._start + s / (Math.abs(i._ts) || 1)), (i = i._dp);
          return !this.parent && this._sat ? this._sat.globalTime(n) : s;
        }),
        (e.repeat = function (n) {
          return arguments.length
            ? ((this._repeat = n === 1 / 0 ? -2 : n), Jg(this))
            : this._repeat === -2
              ? 1 / 0
              : this._repeat;
        }),
        (e.repeatDelay = function (n) {
          if (arguments.length) {
            var i = this._time;
            return (this._rDelay = n), Jg(this), i ? this.time(i) : this;
          }
          return this._rDelay;
        }),
        (e.yoyo = function (n) {
          return arguments.length ? ((this._yoyo = n), this) : this._yoyo;
        }),
        (e.seek = function (n, i) {
          return this.totalTime(Lr(this, n), or(i));
        }),
        (e.restart = function (n, i) {
          return (
            this.play().totalTime(n ? -this._delay : 0, or(i)),
            this._dur || (this._zTime = -we),
            this
          );
        }),
        (e.play = function (n, i) {
          return n != null && this.seek(n, i), this.reversed(!1).paused(!1);
        }),
        (e.reverse = function (n, i) {
          return (
            n != null && this.seek(n || this.totalDuration(), i),
            this.reversed(!0).paused(!1)
          );
        }),
        (e.pause = function (n, i) {
          return n != null && this.seek(n, i), this.paused(!0);
        }),
        (e.resume = function () {
          return this.paused(!1);
        }),
        (e.reversed = function (n) {
          return arguments.length
            ? (!!n !== this.reversed() &&
                this.timeScale(-this._rts || (n ? -we : 0)),
              this)
            : this._rts < 0;
        }),
        (e.invalidate = function () {
          return (this._initted = this._act = 0), (this._zTime = -we), this;
        }),
        (e.isActive = function () {
          var n = this.parent || this._dp,
            i = this._start,
            s;
          return !!(
            !n ||
            (this._ts &&
              this._initted &&
              n.isActive() &&
              (s = n.rawTime(!0)) >= i &&
              s < this.endTime(!0) - we)
          );
        }),
        (e.eventCallback = function (n, i, s) {
          var o = this.vars;
          return arguments.length > 1
            ? (i
                ? ((o[n] = i),
                  s && (o[n + "Params"] = s),
                  n === "onUpdate" && (this._onUpdate = i))
                : delete o[n],
              this)
            : o[n];
        }),
        (e.then = function (n) {
          var i = this,
            s = i._prom;
          return new Promise(function (o) {
            var a = Be(n) ? n : aw,
              l = function () {
                var c = i.then;
                (i.then = null),
                  s && s(),
                  Be(a) && (a = a(i)) && (a.then || a === i) && (i.then = c),
                  o(a),
                  (i.then = c);
              };
            (i._initted && i.totalProgress() === 1 && i._ts >= 0) ||
            (!i._tTime && i._ts < 0)
              ? l()
              : (i._prom = l);
          });
        }),
        (e.kill = function () {
          Ca(this);
        }),
        t
      );
    })();
  Or(Ol.prototype, {
    _time: 0,
    _start: 0,
    _end: 0,
    _tTime: 0,
    _tDur: 0,
    _dirty: 0,
    _repeat: 0,
    _yoyo: !1,
    parent: null,
    _initted: !1,
    _rDelay: 0,
    _ts: 1,
    _dp: 0,
    ratio: 0,
    _zTime: -we,
    _prom: 0,
    _ps: !1,
    _rts: 1,
  });
  var tr = (function (t) {
    Y_(e, t);
    function e(n, i) {
      var s;
      return (
        n === void 0 && (n = {}),
        (s = t.call(this, n) || this),
        (s.labels = {}),
        (s.smoothChildTiming = !!n.smoothChildTiming),
        (s.autoRemoveChildren = !!n.autoRemoveChildren),
        (s._sort = or(n.sortChildren)),
        Ne && kn(n.parent || Ne, Un(s), i),
        n.reversed && s.reverse(),
        n.paused && s.paused(!0),
        n.scrollTrigger && cw(Un(s), n.scrollTrigger),
        s
      );
    }
    var r = e.prototype;
    return (
      (r.to = function (i, s, o) {
        return Ka(0, arguments, this), this;
      }),
      (r.from = function (i, s, o) {
        return Ka(1, arguments, this), this;
      }),
      (r.fromTo = function (i, s, o, a) {
        return Ka(2, arguments, this), this;
      }),
      (r.set = function (i, s, o) {
        return (
          (s.duration = 0),
          (s.parent = this),
          qa(s).repeatDelay || (s.repeat = 0),
          (s.immediateRender = !!s.immediateRender),
          new Ze(i, s, Lr(this, o), 1),
          this
        );
      }),
      (r.call = function (i, s, o) {
        return kn(this, Ze.delayedCall(0, i, s), o);
      }),
      (r.staggerTo = function (i, s, o, a, l, u, c) {
        return (
          (o.duration = s),
          (o.stagger = o.stagger || a),
          (o.onComplete = u),
          (o.onCompleteParams = c),
          (o.parent = this),
          new Ze(i, o, Lr(this, l)),
          this
        );
      }),
      (r.staggerFrom = function (i, s, o, a, l, u, c) {
        return (
          (o.runBackwards = 1),
          (qa(o).immediateRender = or(o.immediateRender)),
          this.staggerTo(i, s, o, a, l, u, c)
        );
      }),
      (r.staggerFromTo = function (i, s, o, a, l, u, c, h) {
        return (
          (a.startAt = o),
          (qa(a).immediateRender = or(a.immediateRender)),
          this.staggerTo(i, s, a, l, u, c, h)
        );
      }),
      (r.render = function (i, s, o) {
        var a = this._time,
          l = this._dirty ? this.totalDuration() : this._tDur,
          u = this._dur,
          c = i <= 0 ? 0 : Ae(i),
          h = this._zTime < 0 != i < 0 && (this._initted || !u),
          d,
          f,
          m,
          g,
          _,
          v,
          p,
          y,
          x,
          S,
          E,
          k;
        if (
          (this !== Ne && c > l && i >= 0 && (c = l),
          c !== this._tTime || o || h)
        ) {
          if (
            (a !== this._time &&
              u &&
              ((c += this._time - a), (i += this._time - a)),
            (d = c),
            (x = this._start),
            (y = this._ts),
            (v = !y),
            h && (u || (a = this._zTime), (i || !s) && (this._zTime = i)),
            this._repeat)
          ) {
            if (
              ((E = this._yoyo),
              (_ = u + this._rDelay),
              this._repeat < -1 && i < 0)
            )
              return this.totalTime(_ * 100 + i, s, o);
            if (
              ((d = Ae(c % _)),
              c === l
                ? ((g = this._repeat), (d = u))
                : ((S = Ae(c / _)),
                  (g = ~~S),
                  g && g === S && ((d = u), g--),
                  d > u && (d = u)),
              (S = Go(this._tTime, _)),
              !a &&
                this._tTime &&
                S !== g &&
                this._tTime - S * _ - this._dur <= 0 &&
                (S = g),
              E && g & 1 && ((d = u - d), (k = 1)),
              g !== S && !this._lock)
            ) {
              var C = E && S & 1,
                P = C === (E && g & 1);
              if (
                (g < S && (C = !C),
                (a = C ? 0 : c % u ? u : c),
                (this._lock = 1),
                (this.render(a || (k ? 0 : Ae(g * _)), s, !u)._lock = 0),
                (this._tTime = c),
                !s && this.parent && kr(this, "onRepeat"),
                this.vars.repeatRefresh &&
                  !k &&
                  ((this.invalidate()._lock = 1), (S = g)),
                (a && a !== this._time) ||
                  v !== !this._ts ||
                  (this.vars.onRepeat && !this.parent && !this._act))
              )
                return this;
              if (
                ((u = this._dur),
                (l = this._tDur),
                P &&
                  ((this._lock = 2),
                  (a = C ? u : -1e-4),
                  this.render(a, !0),
                  this.vars.repeatRefresh && !k && this.invalidate()),
                (this._lock = 0),
                !this._ts && !v)
              )
                return this;
            }
          }
          if (
            (this._hasPause &&
              !this._forcing &&
              this._lock < 2 &&
              ((p = sE(this, Ae(a), Ae(d))), p && (c -= d - (d = p._start))),
            (this._tTime = c),
            (this._time = d),
            (this._act = !!y),
            this._initted ||
              ((this._onUpdate = this.vars.onUpdate),
              (this._initted = 1),
              (this._zTime = i),
              (a = 0)),
            !a &&
              c &&
              u &&
              !s &&
              !S &&
              (kr(this, "onStart"), this._tTime !== c))
          )
            return this;
          if (d >= a && i >= 0)
            for (f = this._first; f; ) {
              if (
                ((m = f._next), (f._act || d >= f._start) && f._ts && p !== f)
              ) {
                if (f.parent !== this) return this.render(i, s, o);
                if (
                  (f.render(
                    f._ts > 0
                      ? (d - f._start) * f._ts
                      : (f._dirty ? f.totalDuration() : f._tDur) +
                          (d - f._start) * f._ts,
                    s,
                    o,
                  ),
                  d !== this._time || (!this._ts && !v))
                ) {
                  (p = 0), m && (c += this._zTime = -we);
                  break;
                }
              }
              f = m;
            }
          else {
            f = this._last;
            for (var R = i < 0 ? i : d; f; ) {
              if (
                ((m = f._prev), (f._act || R <= f._end) && f._ts && p !== f)
              ) {
                if (f.parent !== this) return this.render(i, s, o);
                if (
                  (f.render(
                    f._ts > 0
                      ? (R - f._start) * f._ts
                      : (f._dirty ? f.totalDuration() : f._tDur) +
                          (R - f._start) * f._ts,
                    s,
                    o || (wt && lm(f)),
                  ),
                  d !== this._time || (!this._ts && !v))
                ) {
                  (p = 0), m && (c += this._zTime = R ? -we : we);
                  break;
                }
              }
              f = m;
            }
          }
          if (
            p &&
            !s &&
            (this.pause(),
            (p.render(d >= a ? 0 : -we)._zTime = d >= a ? 1 : -1),
            this._ts)
          )
            return (this._start = x), wh(this), this.render(i, s, o);
          this._onUpdate && !s && kr(this, "onUpdate", !0),
            ((c === l && this._tTime >= this.totalDuration()) || (!c && a)) &&
              (x === this._start || Math.abs(y) !== Math.abs(this._ts)) &&
              (this._lock ||
                ((i || !u) &&
                  ((c === l && this._ts > 0) || (!c && this._ts < 0)) &&
                  Vi(this, 1),
                !s &&
                  !(i < 0 && !a) &&
                  (c || a || !l) &&
                  (kr(
                    this,
                    c === l && i >= 0 ? "onComplete" : "onReverseComplete",
                    !0,
                  ),
                  this._prom &&
                    !(c < l && this.timeScale() > 0) &&
                    this._prom())));
        }
        return this;
      }),
      (r.add = function (i, s) {
        var o = this;
        if ((ni(s) || (s = Lr(this, s, i)), !(i instanceof Ol))) {
          if (Lt(i))
            return (
              i.forEach(function (a) {
                return o.add(a, s);
              }),
              this
            );
          if (ft(i)) return this.addLabel(i, s);
          if (Be(i)) i = Ze.delayedCall(0, i);
          else return this;
        }
        return this !== i ? kn(this, i, s) : this;
      }),
      (r.getChildren = function (i, s, o, a) {
        i === void 0 && (i = !0),
          s === void 0 && (s = !0),
          o === void 0 && (o = !0),
          a === void 0 && (a = -Wr);
        for (var l = [], u = this._first; u; )
          u._start >= a &&
            (u instanceof Ze
              ? s && l.push(u)
              : (o && l.push(u),
                i && l.push.apply(l, u.getChildren(!0, s, o)))),
            (u = u._next);
        return l;
      }),
      (r.getById = function (i) {
        for (var s = this.getChildren(1, 1, 1), o = s.length; o--; )
          if (s[o].vars.id === i) return s[o];
      }),
      (r.remove = function (i) {
        return ft(i)
          ? this.removeLabel(i)
          : Be(i)
            ? this.killTweensOf(i)
            : (i.parent === this && _h(this, i),
              i === this._recent && (this._recent = this._last),
              Ts(this));
      }),
      (r.totalTime = function (i, s) {
        return arguments.length
          ? ((this._forcing = 1),
            !this._dp &&
              this._ts &&
              (this._start = Ae(
                _r.time -
                  (this._ts > 0
                    ? i / this._ts
                    : (this.totalDuration() - i) / -this._ts),
              )),
            t.prototype.totalTime.call(this, i, s),
            (this._forcing = 0),
            this)
          : this._tTime;
      }),
      (r.addLabel = function (i, s) {
        return (this.labels[i] = Lr(this, s)), this;
      }),
      (r.removeLabel = function (i) {
        return delete this.labels[i], this;
      }),
      (r.addPause = function (i, s, o) {
        var a = Ze.delayedCall(0, s || Cl, o);
        return (
          (a.data = "isPause"), (this._hasPause = 1), kn(this, a, Lr(this, i))
        );
      }),
      (r.removePause = function (i) {
        var s = this._first;
        for (i = Lr(this, i); s; )
          s._start === i && s.data === "isPause" && Vi(s), (s = s._next);
      }),
      (r.killTweensOf = function (i, s, o) {
        for (var a = this.getTweensOf(i, o), l = a.length; l--; )
          Ti !== a[l] && a[l].kill(i, s);
        return this;
      }),
      (r.getTweensOf = function (i, s) {
        for (var o = [], a = Hr(i), l = this._first, u = ni(s), c; l; )
          l instanceof Ze
            ? Qb(l._targets, a) &&
              (u
                ? (!Ti || (l._initted && l._ts)) &&
                  l.globalTime(0) <= s &&
                  l.globalTime(l.totalDuration()) > s
                : !s || l.isActive()) &&
              o.push(l)
            : (c = l.getTweensOf(a, s)).length && o.push.apply(o, c),
            (l = l._next);
        return o;
      }),
      (r.tweenTo = function (i, s) {
        s = s || {};
        var o = this,
          a = Lr(o, i),
          l = s,
          u = l.startAt,
          c = l.onStart,
          h = l.onStartParams,
          d = l.immediateRender,
          f,
          m = Ze.to(
            o,
            Or(
              {
                ease: s.ease || "none",
                lazy: !1,
                immediateRender: !1,
                time: a,
                overwrite: "auto",
                duration:
                  s.duration ||
                  Math.abs(
                    (a - (u && "time" in u ? u.time : o._time)) / o.timeScale(),
                  ) ||
                  we,
                onStart: function () {
                  if ((o.pause(), !f)) {
                    var _ =
                      s.duration ||
                      Math.abs(
                        (a - (u && "time" in u ? u.time : o._time)) /
                          o.timeScale(),
                      );
                    m._dur !== _ && Yo(m, _, 0, 1).render(m._time, !0, !0),
                      (f = 1);
                  }
                  c && c.apply(m, h || []);
                },
              },
              s,
            ),
          );
        return d ? m.render(0) : m;
      }),
      (r.tweenFromTo = function (i, s, o) {
        return this.tweenTo(s, Or({ startAt: { time: Lr(this, i) } }, o));
      }),
      (r.recent = function () {
        return this._recent;
      }),
      (r.nextLabel = function (i) {
        return i === void 0 && (i = this._time), Qg(this, Lr(this, i));
      }),
      (r.previousLabel = function (i) {
        return i === void 0 && (i = this._time), Qg(this, Lr(this, i), 1);
      }),
      (r.currentLabel = function (i) {
        return arguments.length
          ? this.seek(i, !0)
          : this.previousLabel(this._time + we);
      }),
      (r.shiftChildren = function (i, s, o) {
        o === void 0 && (o = 0);
        var a = this._first,
          l = this.labels,
          u;
        for (i = Ae(i); a; )
          a._start >= o && ((a._start += i), (a._end += i)), (a = a._next);
        if (s) for (u in l) l[u] >= o && (l[u] += i);
        return Ts(this);
      }),
      (r.invalidate = function (i) {
        var s = this._first;
        for (this._lock = 0; s; ) s.invalidate(i), (s = s._next);
        return t.prototype.invalidate.call(this, i);
      }),
      (r.clear = function (i) {
        i === void 0 && (i = !0);
        for (var s = this._first, o; s; )
          (o = s._next), this.remove(s), (s = o);
        return (
          this._dp && (this._time = this._tTime = this._pTime = 0),
          i && (this.labels = {}),
          Ts(this)
        );
      }),
      (r.totalDuration = function (i) {
        var s = 0,
          o = this,
          a = o._last,
          l = Wr,
          u,
          c,
          h;
        if (arguments.length)
          return o.timeScale(
            (o._repeat < 0 ? o.duration() : o.totalDuration()) /
              (o.reversed() ? -i : i),
          );
        if (o._dirty) {
          for (h = o.parent; a; )
            (u = a._prev),
              a._dirty && a.totalDuration(),
              (c = a._start),
              c > l && o._sort && a._ts && !o._lock
                ? ((o._lock = 1), (kn(o, a, c - a._delay, 1)._lock = 0))
                : (l = c),
              c < 0 &&
                a._ts &&
                ((s -= c),
                ((!h && !o._dp) || (h && h.smoothChildTiming)) &&
                  ((o._start += Ae(c / o._ts)),
                  (o._time -= c),
                  (o._tTime -= c)),
                o.shiftChildren(-c, !1, -1 / 0),
                (l = 0)),
              a._end > s && a._ts && (s = a._end),
              (a = u);
          Yo(o, o === Ne && o._time > s ? o._time : s, 1, 1), (o._dirty = 0);
        }
        return o._tDur;
      }),
      (e.updateRoot = function (i) {
        if ((Ne._ts && (sw(Ne, Mc(i, Ne)), (nw = _r.frame)), _r.frame >= Gg)) {
          Gg += Cr.autoSleep || 120;
          var s = Ne._first;
          if ((!s || !s._ts) && Cr.autoSleep && _r._listeners.length < 2) {
            for (; s && !s._ts; ) s = s._next;
            s || _r.sleep();
          }
        }
      }),
      e
    );
  })(Ol);
  Or(tr.prototype, { _lock: 0, _hasPause: 0, _forcing: 0 });
  var SE = function (e, r, n, i, s, o, a) {
      var l = new lr(this._pt, e, r, 0, 1, Aw, null, s),
        u = 0,
        c = 0,
        h,
        d,
        f,
        m,
        g,
        _,
        v,
        p;
      for (
        l.b = n,
          l.e = i,
          n += "",
          i += "",
          (v = ~i.indexOf("random(")) && (i = Rl(i)),
          o && ((p = [n, i]), o(p, e, r), (n = p[0]), (i = p[1])),
          d = n.match(id) || [];
        (h = id.exec(i));

      )
        (m = h[0]),
          (g = i.substring(u, h.index)),
          f ? (f = (f + 1) % 5) : g.substr(-5) === "rgba(" && (f = 1),
          m !== d[c++] &&
            ((_ = parseFloat(d[c - 1]) || 0),
            (l._pt = {
              _next: l._pt,
              p: g || c === 1 ? g : ",",
              s: _,
              c: m.charAt(1) === "=" ? Po(_, m) - _ : parseFloat(m) - _,
              m: f && f < 4 ? Math.round : 0,
            }),
            (u = id.lastIndex));
      return (
        (l.c = u < i.length ? i.substring(u, i.length) : ""),
        (l.fp = a),
        (Z_.test(i) || v) && (l.e = 0),
        (this._pt = l),
        l
      );
    },
    um = function (e, r, n, i, s, o, a, l, u, c) {
      Be(i) && (i = i(s || 0, e, o));
      var h = e[r],
        d =
          n !== "get"
            ? n
            : Be(h)
              ? u
                ? e[
                    r.indexOf("set") || !Be(e["get" + r.substr(3)])
                      ? r
                      : "get" + r.substr(3)
                  ](u)
                : e[r]()
              : h,
        f = Be(h) ? (u ? CE : Pw) : hm,
        m;
      if (
        (ft(i) &&
          (~i.indexOf("random(") && (i = Rl(i)),
          i.charAt(1) === "=" &&
            ((m = Po(d, i) + (Nt(d) || 0)), (m || m === 0) && (i = m))),
        !c || d !== i || jf)
      )
        return !isNaN(d * i) && i !== ""
          ? ((m = new lr(
              this._pt,
              e,
              r,
              +d || 0,
              i - (d || 0),
              typeof h == "boolean" ? PE : Ow,
              0,
              f,
            )),
            u && (m.fp = u),
            a && m.modifier(a, this, e),
            (this._pt = m))
          : (!h && !(r in e) && im(r, i),
            SE.call(this, e, r, d, i, f, l || Cr.stringFilter, u));
    },
    kE = function (e, r, n, i, s) {
      if (
        (Be(e) && (e = Ga(e, s, r, n, i)),
        !Pn(e) || (e.style && e.nodeType) || Lt(e) || J_(e))
      )
        return ft(e) ? Ga(e, s, r, n, i) : e;
      var o = {},
        a;
      for (a in e) o[a] = Ga(e[a], s, r, n, i);
      return o;
    },
    Tw = function (e, r, n, i, s, o) {
      var a, l, u, c;
      if (
        vr[e] &&
        (a = new vr[e]()).init(
          s,
          a.rawVars ? r[e] : kE(r[e], i, s, o, n),
          n,
          i,
          o,
        ) !== !1 &&
        ((n._pt = l = new lr(n._pt, s, e, 0, 1, a.render, a, 0, a.priority)),
        n !== xo)
      )
        for (u = n._ptLookup[n._targets.indexOf(s)], c = a._props.length; c--; )
          u[a._props[c]] = l;
      return a;
    },
    Ti,
    jf,
    cm = function t(e, r, n) {
      var i = e.vars,
        s = i.ease,
        o = i.startAt,
        a = i.immediateRender,
        l = i.lazy,
        u = i.onUpdate,
        c = i.runBackwards,
        h = i.yoyoEase,
        d = i.keyframes,
        f = i.autoRevert,
        m = e._dur,
        g = e._startAt,
        _ = e._targets,
        v = e.parent,
        p = v && v.data === "nested" ? v.vars.targets : _,
        y = e._overwrite === "auto" && !em,
        x = e.timeline,
        S = i.easeReverse || h,
        E,
        k,
        C,
        P,
        R,
        F,
        N,
        B,
        V,
        Q,
        G,
        H,
        A;
      if (
        (x && (!d || !s) && (s = "none"),
        (e._ease = Cs(s, El.ease)),
        (e._rEase = S && (Cs(S) || e._ease)),
        (e._from = !x && !!i.runBackwards),
        e._from && (e.ratio = 1),
        !x || (d && !i.stagger))
      ) {
        if (
          ((B = _[0] ? Es(_[0]).harness : 0),
          (H = B && i[B.prop]),
          (E = Dc(i, sm)),
          g &&
            (g._zTime < 0 && g.progress(1),
            r < 0 && c && a && !f
              ? g.render(-1, !0)
              : g.revert(c && m ? Xu : Xb),
            (g._lazy = 0)),
          o)
        ) {
          if (
            (Vi(
              (e._startAt = Ze.set(
                _,
                Or(
                  {
                    data: "isStart",
                    overwrite: !1,
                    parent: v,
                    immediateRender: !0,
                    lazy: !g && or(l),
                    startAt: null,
                    delay: 0,
                    onUpdate:
                      u &&
                      function () {
                        return kr(e, "onUpdate");
                      },
                    stagger: 0,
                  },
                  o,
                ),
              )),
            ),
            (e._startAt._dp = 0),
            (e._startAt._sat = e),
            r < 0 && (wt || (!a && !f)) && e._startAt.revert(Xu),
            a && m && r <= 0 && n <= 0)
          ) {
            r && (e._zTime = r);
            return;
          }
        } else if (c && m && !g) {
          if (
            (r && (a = !1),
            (C = Or(
              {
                overwrite: !1,
                data: "isFromStart",
                lazy: a && !g && or(l),
                immediateRender: a,
                stagger: 0,
                parent: v,
              },
              E,
            )),
            H && (C[B.prop] = H),
            Vi((e._startAt = Ze.set(_, C))),
            (e._startAt._dp = 0),
            (e._startAt._sat = e),
            r < 0 && (wt ? e._startAt.revert(Xu) : e._startAt.render(-1, !0)),
            (e._zTime = r),
            !a)
          )
            t(e._startAt, we, we);
          else if (!r) return;
        }
        for (
          e._pt = e._ptCache = 0, l = (m && or(l)) || (l && !m), k = 0;
          k < _.length;
          k++
        ) {
          if (
            ((R = _[k]),
            (N = R._gsap || am(_)[k]._gsap),
            (e._ptLookup[k] = Q = {}),
            Tf[N.id] && zi.length && Lc(),
            (G = p === _ ? k : p.indexOf(R)),
            B &&
              (V = new B()).init(R, H || E, e, G, p) !== !1 &&
              ((e._pt = P =
                new lr(e._pt, R, V.name, 0, 1, V.render, V, 0, V.priority)),
              V._props.forEach(function (I) {
                Q[I] = P;
              }),
              V.priority && (F = 1)),
            !B || H)
          )
            for (C in E)
              vr[C] && (V = Tw(C, E, e, G, R, p))
                ? V.priority && (F = 1)
                : (Q[C] = P =
                    um.call(e, R, C, "get", E[C], G, p, 0, i.stringFilter));
          e._op && e._op[k] && e.kill(R, e._op[k]),
            y &&
              e._pt &&
              ((Ti = e),
              Ne.killTweensOf(R, Q, e.globalTime(r)),
              (A = !e.parent),
              (Ti = 0)),
            e._pt && l && (Tf[N.id] = 1);
        }
        F && jw(e), e._onInit && e._onInit(e);
      }
      (e._onUpdate = u),
        (e._initted = (!e._op || e._pt) && !A),
        d && r <= 0 && x.render(Wr, !0, !0);
    },
    bE = function (e, r, n, i, s, o, a, l) {
      var u = ((e._pt && e._ptCache) || (e._ptCache = {}))[r],
        c,
        h,
        d,
        f;
      if (!u)
        for (
          u = e._ptCache[r] = [], d = e._ptLookup, f = e._targets.length;
          f--;

        ) {
          if (((c = d[f][r]), c && c.d && c.d._pt))
            for (c = c.d._pt; c && c.p !== r && c.fp !== r; ) c = c._next;
          if (!c)
            return (
              (jf = 1),
              (e.vars[r] = "+=0"),
              cm(e, a),
              (jf = 0),
              l
                ? Tl(
                    r +
                      " not eligible for reset. Try splitting into individual properties",
                  )
                : 1
            );
          u.push(c);
        }
      for (f = u.length; f--; )
        (h = u[f]),
          (c = h._pt || h),
          (c.s = (i || i === 0) && !s ? i : c.s + (i || 0) + o * c.c),
          (c.c = n - c.s),
          h.e && (h.e = Ke(n) + Nt(h.e)),
          h.b && (h.b = c.s + Nt(h.b));
    },
    EE = function (e, r) {
      var n = e[0] ? Es(e[0]).harness : 0,
        i = n && n.aliases,
        s,
        o,
        a,
        l;
      if (!i) return r;
      s = Ko({}, r);
      for (o in i)
        if (o in s)
          for (l = i[o].split(","), a = l.length; a--; ) s[l[a]] = s[o];
      return s;
    },
    TE = function (e, r, n, i) {
      var s = r.ease || i || "power1.inOut",
        o,
        a;
      if (Lt(r))
        (a = n[e] || (n[e] = [])),
          r.forEach(function (l, u) {
            return a.push({ t: (u / (r.length - 1)) * 100, v: l, e: s });
          });
      else
        for (o in r)
          (a = n[o] || (n[o] = [])),
            o === "ease" || a.push({ t: parseFloat(e), v: r[o], e: s });
    },
    Ga = function (e, r, n, i, s) {
      return Be(e)
        ? e.call(r, n, i, s)
        : ft(e) && ~e.indexOf("random(")
          ? Rl(e)
          : e;
    },
    Cw =
      om +
      "repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert",
    Rw = {};
  ar(Cw + ",id,stagger,delay,duration,paused,scrollTrigger", function (t) {
    return (Rw[t] = 1);
  });
  var Ze = (function (t) {
    Y_(e, t);
    function e(n, i, s, o) {
      var a;
      typeof i == "number" && ((s.duration = i), (i = s), (s = null)),
        (a = t.call(this, o ? i : qa(i)) || this);
      var l = a.vars,
        u = l.duration,
        c = l.delay,
        h = l.immediateRender,
        d = l.stagger,
        f = l.overwrite,
        m = l.keyframes,
        g = l.defaults,
        _ = l.scrollTrigger,
        v = i.parent || Ne,
        p = (Lt(n) || J_(n) ? ni(n[0]) : "length" in i) ? [n] : Hr(n),
        y,
        x,
        S,
        E,
        k,
        C,
        P,
        R;
      if (
        ((a._targets = p.length
          ? am(p)
          : Tl(
              "GSAP target " + n + " not found. https://gsap.com",
              !Cr.nullTargetWarn,
            ) || []),
        (a._ptLookup = []),
        (a._overwrite = f),
        m || d || vu(u) || vu(c))
      ) {
        i = a.vars;
        var F = i.easeReverse || i.yoyoEase;
        if (
          ((y = a.timeline =
            new tr({
              data: "nested",
              defaults: g || {},
              targets: v && v.data === "nested" ? v.vars.targets : p,
            })),
          y.kill(),
          (y.parent = y._dp = Un(a)),
          (y._start = 0),
          d || vu(u) || vu(c))
        ) {
          if (((E = p.length), (P = d && pw(d)), Pn(d)))
            for (k in d) ~Cw.indexOf(k) && (R || (R = {}), (R[k] = d[k]));
          for (x = 0; x < E; x++)
            (S = Dc(i, Rw)),
              (S.stagger = 0),
              F && (S.easeReverse = F),
              R && Ko(S, R),
              (C = p[x]),
              (S.duration = +Ga(u, Un(a), x, C, p)),
              (S.delay = (+Ga(c, Un(a), x, C, p) || 0) - a._delay),
              !d &&
                E === 1 &&
                S.delay &&
                ((a._delay = c = S.delay), (a._start += c), (S.delay = 0)),
              y.to(C, S, P ? P(x, C, p) : 0),
              (y._ease = ue.none);
          y.duration() ? (u = c = 0) : (a.timeline = 0);
        } else if (m) {
          qa(Or(y.vars.defaults, { ease: "none" })),
            (y._ease = Cs(m.ease || i.ease || "none"));
          var N = 0,
            B,
            V,
            Q;
          if (Lt(m))
            m.forEach(function (G) {
              return y.to(p, G, ">");
            }),
              y.duration();
          else {
            S = {};
            for (k in m)
              k === "ease" || k === "easeEach" || TE(k, m[k], S, m.easeEach);
            for (k in S)
              for (
                B = S[k].sort(function (G, H) {
                  return G.t - H.t;
                }),
                  N = 0,
                  x = 0;
                x < B.length;
                x++
              )
                (V = B[x]),
                  (Q = {
                    ease: V.e,
                    duration: ((V.t - (x ? B[x - 1].t : 0)) / 100) * u,
                  }),
                  (Q[k] = V.v),
                  y.to(p, Q, N),
                  (N += Q.duration);
            y.duration() < u && y.to({}, { duration: u - y.duration() });
          }
        }
        u || a.duration((u = y.duration()));
      } else a.timeline = 0;
      return (
        f === !0 && !em && ((Ti = Un(a)), Ne.killTweensOf(p), (Ti = 0)),
        kn(v, Un(a), s),
        i.reversed && a.reverse(),
        i.paused && a.paused(!0),
        (h ||
          (!u &&
            !m &&
            a._start === Ae(v._time) &&
            or(h) &&
            rE(Un(a)) &&
            v.data !== "nested")) &&
          ((a._tTime = -we), a.render(Math.max(0, -c) || 0)),
        _ && cw(Un(a), _),
        a
      );
    }
    var r = e.prototype;
    return (
      (r.render = function (i, s, o) {
        var a = this._time,
          l = this._tDur,
          u = this._dur,
          c = i < 0,
          h = i > l - we && !c ? l : i < we ? 0 : i,
          d,
          f,
          m,
          g,
          _,
          v,
          p,
          y;
        if (!u) iE(this, i, s, o);
        else if (
          h !== this._tTime ||
          !i ||
          o ||
          (!this._initted && this._tTime) ||
          (this._startAt && this._zTime < 0 !== c) ||
          this._lazy
        ) {
          if (((d = h), (y = this.timeline), this._repeat)) {
            if (((g = u + this._rDelay), this._repeat < -1 && c))
              return this.totalTime(g * 100 + i, s, o);
            if (
              ((d = Ae(h % g)),
              h === l
                ? ((m = this._repeat), (d = u))
                : ((_ = Ae(h / g)),
                  (m = ~~_),
                  m && m === _ ? ((d = u), m--) : d > u && (d = u)),
              (v = this._yoyo && m & 1),
              v && (d = u - d),
              (_ = Go(this._tTime, g)),
              d === a && !o && this._initted && m === _)
            )
              return (this._tTime = h), this;
            m !== _ &&
              this.vars.repeatRefresh &&
              !v &&
              !this._lock &&
              d !== g &&
              this._initted &&
              ((this._lock = o = 1),
              (this.render(Ae(g * m), !0).invalidate()._lock = 0));
          }
          if (!this._initted) {
            if (hw(this, c ? i : d, o, s, h)) return (this._tTime = 0), this;
            if (a !== this._time && !(o && this.vars.repeatRefresh && m !== _))
              return this;
            if (u !== this._dur) return this.render(i, s, o);
          }
          if (this._rEase) {
            var x = d < a;
            if (x !== this._inv) {
              var S = x ? a : u - a;
              (this._inv = x),
                this._from && (this.ratio = 1 - this.ratio),
                (this._invRatio = this.ratio),
                (this._invTime = a),
                (this._invRecip = S ? (x ? -1 : 1) / S : 0),
                (this._invScale = x ? -this.ratio : 1 - this.ratio),
                (this._invEase = x ? this._rEase : this._ease);
            }
            this.ratio = p =
              this._invRatio +
              this._invScale *
                this._invEase((d - this._invTime) * this._invRecip);
          } else this.ratio = p = this._ease(d / u);
          if (
            (this._from && (this.ratio = p = 1 - p),
            (this._tTime = h),
            (this._time = d),
            !this._act && this._ts && ((this._act = 1), (this._lazy = 0)),
            !a && h && !s && !_ && (kr(this, "onStart"), this._tTime !== h))
          )
            return this;
          for (f = this._pt; f; ) f.r(p, f.d), (f = f._next);
          (y && y.render(i < 0 ? i : y._dur * y._ease(d / this._dur), s, o)) ||
            (this._startAt && (this._zTime = i)),
            this._onUpdate &&
              !s &&
              (c && Cf(this, i, s, o), kr(this, "onUpdate")),
            this._repeat &&
              m !== _ &&
              this.vars.onRepeat &&
              !s &&
              this.parent &&
              kr(this, "onRepeat"),
            (h === this._tDur || !h) &&
              this._tTime === h &&
              (c && !this._onUpdate && Cf(this, i, !0, !0),
              (i || !u) &&
                ((h === this._tDur && this._ts > 0) || (!h && this._ts < 0)) &&
                Vi(this, 1),
              !s &&
                !(c && !a) &&
                (h || a || v) &&
                (kr(this, h === l ? "onComplete" : "onReverseComplete", !0),
                this._prom &&
                  !(h < l && this.timeScale() > 0) &&
                  this._prom()));
        }
        return this;
      }),
      (r.targets = function () {
        return this._targets;
      }),
      (r.invalidate = function (i) {
        return (
          (!i || !this.vars.runBackwards) && (this._startAt = 0),
          (this._pt = this._op = this._onUpdate = this._lazy = this.ratio = 0),
          (this._ptLookup = []),
          this.timeline && this.timeline.invalidate(i),
          t.prototype.invalidate.call(this, i)
        );
      }),
      (r.resetTo = function (i, s, o, a, l) {
        Pl || _r.wake(), this._ts || this.play();
        var u = Math.min(this._dur, (this._dp._time - this._start) * this._ts),
          c;
        return (
          this._initted || cm(this, u),
          (c = this._ease(u / this._dur)),
          bE(this, i, s, o, a, c, u, l)
            ? this.resetTo(i, s, o, a, 1)
            : (xh(this, 0),
              this.parent ||
                lw(
                  this._dp,
                  this,
                  "_first",
                  "_last",
                  this._dp._sort ? "_start" : 0,
                ),
              this.render(0))
        );
      }),
      (r.kill = function (i, s) {
        if ((s === void 0 && (s = "all"), !i && (!s || s === "all")))
          return (
            (this._lazy = this._pt = 0),
            this.parent
              ? Ca(this)
              : this.scrollTrigger && this.scrollTrigger.kill(!!wt),
            this
          );
        if (this.timeline) {
          var o = this.timeline.totalDuration();
          return (
            this.timeline.killTweensOf(i, s, Ti && Ti.vars.overwrite !== !0)
              ._first || Ca(this),
            this.parent &&
              o !== this.timeline.totalDuration() &&
              Yo(this, (this._dur * this.timeline._tDur) / o, 0, 1),
            this
          );
        }
        var a = this._targets,
          l = i ? Hr(i) : a,
          u = this._ptLookup,
          c = this._pt,
          h,
          d,
          f,
          m,
          g,
          _,
          v;
        if ((!s || s === "all") && eE(a, l))
          return s === "all" && (this._pt = 0), Ca(this);
        for (
          h = this._op = this._op || [],
            s !== "all" &&
              (ft(s) &&
                ((g = {}),
                ar(s, function (p) {
                  return (g[p] = 1);
                }),
                (s = g)),
              (s = EE(a, s))),
            v = a.length;
          v--;

        )
          if (~l.indexOf(a[v])) {
            (d = u[v]),
              s === "all"
                ? ((h[v] = s), (m = d), (f = {}))
                : ((f = h[v] = h[v] || {}), (m = s));
            for (g in m)
              (_ = d && d[g]),
                _ &&
                  ((!("kill" in _.d) || _.d.kill(g) === !0) &&
                    _h(this, _, "_pt"),
                  delete d[g]),
                f !== "all" && (f[g] = 1);
          }
        return this._initted && !this._pt && c && Ca(this), this;
      }),
      (e.to = function (i, s) {
        return new e(i, s, arguments[2]);
      }),
      (e.from = function (i, s) {
        return Ka(1, arguments);
      }),
      (e.delayedCall = function (i, s, o, a) {
        return new e(s, 0, {
          immediateRender: !1,
          lazy: !1,
          overwrite: !1,
          delay: i,
          onComplete: s,
          onReverseComplete: s,
          onCompleteParams: o,
          onReverseCompleteParams: o,
          callbackScope: a,
        });
      }),
      (e.fromTo = function (i, s, o) {
        return Ka(2, arguments);
      }),
      (e.set = function (i, s) {
        return (s.duration = 0), s.repeatDelay || (s.repeat = 0), new e(i, s);
      }),
      (e.killTweensOf = function (i, s, o) {
        return Ne.killTweensOf(i, s, o);
      }),
      e
    );
  })(Ol);
  Or(Ze.prototype, { _targets: [], _lazy: 0, _startAt: 0, _op: 0, _onInit: 0 });
  ar("staggerTo,staggerFrom,staggerFromTo", function (t) {
    Ze[t] = function () {
      var e = new tr(),
        r = Pf.call(arguments, 0);
      return r.splice(t === "staggerFromTo" ? 5 : 4, 0, 0), e[t].apply(e, r);
    };
  });
  var hm = function (e, r, n) {
      return (e[r] = n);
    },
    Pw = function (e, r, n) {
      return e[r](n);
    },
    CE = function (e, r, n, i) {
      return e[r](i.fp, n);
    },
    RE = function (e, r, n) {
      return e.setAttribute(r, n);
    },
    dm = function (e, r) {
      return Be(e[r]) ? Pw : tm(e[r]) && e.setAttribute ? RE : hm;
    },
    Ow = function (e, r) {
      return r.set(r.t, r.p, Math.round((r.s + r.c * e) * 1e6) / 1e6, r);
    },
    PE = function (e, r) {
      return r.set(r.t, r.p, !!(r.s + r.c * e), r);
    },
    Aw = function (e, r) {
      var n = r._pt,
        i = "";
      if (!e && r.b) i = r.b;
      else if (e === 1 && r.e) i = r.e;
      else {
        for (; n; )
          (i =
            n.p +
            (n.m
              ? n.m(n.s + n.c * e)
              : Math.round((n.s + n.c * e) * 1e4) / 1e4) +
            i),
            (n = n._next);
        i += r.c;
      }
      r.set(r.t, r.p, i, r);
    },
    fm = function (e, r) {
      for (var n = r._pt; n; ) n.r(e, n.d), (n = n._next);
    },
    OE = function (e, r, n, i) {
      for (var s = this._pt, o; s; )
        (o = s._next), s.p === i && s.modifier(e, r, n), (s = o);
    },
    AE = function (e) {
      for (var r = this._pt, n, i; r; )
        (i = r._next),
          (r.p === e && !r.op) || r.op === e
            ? _h(this, r, "_pt")
            : r.dep || (n = 1),
          (r = i);
      return !n;
    },
    jE = function (e, r, n, i) {
      i.mSet(e, r, i.m.call(i.tween, n, i.mt), i);
    },
    jw = function (e) {
      for (var r = e._pt, n, i, s, o; r; ) {
        for (n = r._next, i = s; i && i.pr > r.pr; ) i = i._next;
        (r._prev = i ? i._prev : o) ? (r._prev._next = r) : (s = r),
          (r._next = i) ? (i._prev = r) : (o = r),
          (r = n);
      }
      e._pt = s;
    },
    lr = (function () {
      function t(r, n, i, s, o, a, l, u, c) {
        (this.t = n),
          (this.s = s),
          (this.c = o),
          (this.p = i),
          (this.r = a || Ow),
          (this.d = l || this),
          (this.set = u || hm),
          (this.pr = c || 0),
          (this._next = r),
          r && (r._prev = this);
      }
      var e = t.prototype;
      return (
        (e.modifier = function (n, i, s) {
          (this.mSet = this.mSet || this.set),
            (this.set = jE),
            (this.m = n),
            (this.mt = s),
            (this.tween = i);
        }),
        t
      );
    })();
  ar(
    om +
      "parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse",
    function (t) {
      return (sm[t] = 1);
    },
  );
  Pr.TweenMax = Pr.TweenLite = Ze;
  Pr.TimelineLite = Pr.TimelineMax = tr;
  Ne = new tr({
    sortChildren: !1,
    defaults: El,
    autoRemoveChildren: !0,
    id: "root",
    smoothChildTiming: !0,
  });
  Cr.stringFilter = kw;
  var Rs = [],
    Qu = {},
    NE = [],
    e0 = 0,
    IE = 0,
    ud = function (e) {
      return (Qu[e] || NE).map(function (r) {
        return r();
      });
    },
    Nf = function () {
      var e = Date.now(),
        r = [];
      e - e0 > 2 &&
        (ud("matchMediaInit"),
        Rs.forEach(function (n) {
          var i = n.queries,
            s = n.conditions,
            o,
            a,
            l,
            u;
          for (a in i)
            (o = yn.matchMedia(i[a]).matches),
              o && (l = 1),
              o !== s[a] && ((s[a] = o), (u = 1));
          u && (n.revert(), l && r.push(n));
        }),
        ud("matchMediaRevert"),
        r.forEach(function (n) {
          return n.onMatch(n, function (i) {
            return n.add(null, i);
          });
        }),
        (e0 = e),
        ud("matchMedia"));
    },
    Nw = (function () {
      function t(r, n) {
        (this.selector = n && Of(n)),
          (this.data = []),
          (this._r = []),
          (this.isReverted = !1),
          (this.id = IE++),
          r && this.add(r);
      }
      var e = t.prototype;
      return (
        (e.add = function (n, i, s) {
          Be(n) && ((s = i), (i = n), (n = Be));
          var o = this,
            a = function () {
              var u = Pe,
                c = o.selector,
                h;
              return (
                u && u !== o && u.data.push(o),
                s && (o.selector = Of(s)),
                (Pe = o),
                (h = i.apply(o, arguments)),
                Be(h) && o._r.push(h),
                (Pe = u),
                (o.selector = c),
                (o.isReverted = !1),
                h
              );
            };
          return (
            (o.last = a),
            n === Be
              ? a(o, function (l) {
                  return o.add(null, l);
                })
              : n
                ? (o[n] = a)
                : a
          );
        }),
        (e.ignore = function (n) {
          var i = Pe;
          (Pe = null), n(this), (Pe = i);
        }),
        (e.getTweens = function () {
          var n = [];
          return (
            this.data.forEach(function (i) {
              return i instanceof t
                ? n.push.apply(n, i.getTweens())
                : i instanceof Ze &&
                    !(i.parent && i.parent.data === "nested") &&
                    n.push(i);
            }),
            n
          );
        }),
        (e.clear = function () {
          this._r.length = this.data.length = 0;
        }),
        (e.kill = function (n, i) {
          var s = this;
          if (
            (n
              ? (function () {
                  for (var a = s.getTweens(), l = s.data.length, u; l--; )
                    (u = s.data[l]),
                      u.data === "isFlip" &&
                        (u.revert(),
                        u.getChildren(!0, !0, !1).forEach(function (c) {
                          return a.splice(a.indexOf(c), 1);
                        }));
                  for (
                    a
                      .map(function (c) {
                        return {
                          g:
                            c._dur ||
                            c._delay ||
                            (c._sat && !c._sat.vars.immediateRender)
                              ? c.globalTime(0)
                              : -1 / 0,
                          t: c,
                        };
                      })
                      .sort(function (c, h) {
                        return h.g - c.g || -1 / 0;
                      })
                      .forEach(function (c) {
                        return c.t.revert(n);
                      }),
                      l = s.data.length;
                    l--;

                  )
                    (u = s.data[l]),
                      u instanceof tr
                        ? u.data !== "nested" &&
                          (u.scrollTrigger && u.scrollTrigger.revert(),
                          u.kill())
                        : !(u instanceof Ze) && u.revert && u.revert(n);
                  s._r.forEach(function (c) {
                    return c(n, s);
                  }),
                    (s.isReverted = !0);
                })()
              : this.data.forEach(function (a) {
                  return a.kill && a.kill();
                }),
            this.clear(),
            i)
          )
            for (var o = Rs.length; o--; )
              Rs[o].id === this.id && Rs.splice(o, 1);
        }),
        (e.revert = function (n) {
          this.kill(n || {});
        }),
        t
      );
    })(),
    LE = (function () {
      function t(r) {
        (this.contexts = []), (this.scope = r), Pe && Pe.data.push(this);
      }
      var e = t.prototype;
      return (
        (e.add = function (n, i, s) {
          Pn(n) || (n = { matches: n });
          var o = new Nw(0, s || this.scope),
            a = (o.conditions = {}),
            l,
            u,
            c;
          Pe && !o.selector && (o.selector = Pe.selector),
            this.contexts.push(o),
            (i = o.add("onMatch", i)),
            (o.queries = n);
          for (u in n)
            u === "all"
              ? (c = 1)
              : ((l = yn.matchMedia(n[u])),
                l &&
                  (Rs.indexOf(o) < 0 && Rs.push(o),
                  (a[u] = l.matches) && (c = 1),
                  l.addListener
                    ? l.addListener(Nf)
                    : l.addEventListener("change", Nf)));
          return (
            c &&
              i(o, function (h) {
                return o.add(null, h);
              }),
            this
          );
        }),
        (e.revert = function (n) {
          this.kill(n || {});
        }),
        (e.kill = function (n) {
          this.contexts.forEach(function (i) {
            return i.kill(n, !0);
          });
        }),
        t
      );
    })(),
    $c = {
      registerPlugin: function () {
        for (var e = arguments.length, r = new Array(e), n = 0; n < e; n++)
          r[n] = arguments[n];
        r.forEach(function (i) {
          return ww(i);
        });
      },
      timeline: function (e) {
        return new tr(e);
      },
      getTweensOf: function (e, r) {
        return Ne.getTweensOf(e, r);
      },
      getProperty: function (e, r, n, i) {
        ft(e) && (e = Hr(e)[0]);
        var s = Es(e || {}).get,
          o = n ? aw : ow;
        return (
          n === "native" && (n = ""),
          e &&
            (r
              ? o(((vr[r] && vr[r].get) || s)(e, r, n, i))
              : function (a, l, u) {
                  return o(((vr[a] && vr[a].get) || s)(e, a, l, u));
                })
        );
      },
      quickSetter: function (e, r, n) {
        if (((e = Hr(e)), e.length > 1)) {
          var i = e.map(function (c) {
              return cr.quickSetter(c, r, n);
            }),
            s = i.length;
          return function (c) {
            for (var h = s; h--; ) i[h](c);
          };
        }
        e = e[0] || {};
        var o = vr[r],
          a = Es(e),
          l = (a.harness && (a.harness.aliases || {})[r]) || r,
          u = o
            ? function (c) {
                var h = new o();
                (xo._pt = 0),
                  h.init(e, n ? c + n : c, xo, 0, [e]),
                  h.render(1, h),
                  xo._pt && fm(1, xo);
              }
            : a.set(e, l);
        return o
          ? u
          : function (c) {
              return u(e, l, n ? c + n : c, a, 1);
            };
      },
      quickTo: function (e, r, n) {
        var i,
          s = cr.to(
            e,
            Or(
              ((i = {}), (i[r] = "+=0.1"), (i.paused = !0), (i.stagger = 0), i),
              n || {},
            ),
          ),
          o = function (l, u, c) {
            return s.resetTo(r, l, u, c);
          };
        return (o.tween = s), o;
      },
      isTweening: function (e) {
        return Ne.getTweensOf(e, !0).length > 0;
      },
      defaults: function (e) {
        return e && e.ease && (e.ease = Cs(e.ease, El.ease)), Yg(El, e || {});
      },
      config: function (e) {
        return Yg(Cr, e || {});
      },
      registerEffect: function (e) {
        var r = e.name,
          n = e.effect,
          i = e.plugins,
          s = e.defaults,
          o = e.extendTimeline;
        (i || "").split(",").forEach(function (a) {
          return (
            a &&
            !vr[a] &&
            !Pr[a] &&
            Tl(r + " effect requires " + a + " plugin.")
          );
        }),
          (sd[r] = function (a, l, u) {
            return n(Hr(a), Or(l || {}, s), u);
          }),
          o &&
            (tr.prototype[r] = function (a, l, u) {
              return this.add(sd[r](a, Pn(l) ? l : (u = l) && {}, this), u);
            });
      },
      registerEase: function (e, r) {
        ue[e] = Cs(r);
      },
      parseEase: function (e, r) {
        return arguments.length ? Cs(e, r) : ue;
      },
      getById: function (e) {
        return Ne.getById(e);
      },
      exportRoot: function (e, r) {
        e === void 0 && (e = {});
        var n = new tr(e),
          i,
          s;
        for (
          n.smoothChildTiming = or(e.smoothChildTiming),
            Ne.remove(n),
            n._dp = 0,
            n._time = n._tTime = Ne._time,
            i = Ne._first;
          i;

        )
          (s = i._next),
            (r ||
              !(
                !i._dur &&
                i instanceof Ze &&
                i.vars.onComplete === i._targets[0]
              )) &&
              kn(n, i, i._start - i._delay),
            (i = s);
        return kn(Ne, n, 0), n;
      },
      context: function (e, r) {
        return e ? new Nw(e, r) : Pe;
      },
      matchMedia: function (e) {
        return new LE(e);
      },
      matchMediaRefresh: function () {
        return (
          Rs.forEach(function (e) {
            var r = e.conditions,
              n,
              i;
            for (i in r) r[i] && ((r[i] = !1), (n = 1));
            n && e.revert();
          }) || Nf()
        );
      },
      addEventListener: function (e, r) {
        var n = Qu[e] || (Qu[e] = []);
        ~n.indexOf(r) || n.push(r);
      },
      removeEventListener: function (e, r) {
        var n = Qu[e],
          i = n && n.indexOf(r);
        i >= 0 && n.splice(i, 1);
      },
      utils: {
        wrap: dE,
        wrapYoyo: fE,
        distribute: pw,
        random: gw,
        snap: mw,
        normalize: hE,
        getUnit: Nt,
        clamp: aE,
        splitColor: xw,
        toArray: Hr,
        selector: Of,
        mapRange: yw,
        pipe: uE,
        unitize: cE,
        interpolate: pE,
        shuffle: fw,
      },
      install: tw,
      effects: sd,
      ticker: _r,
      updateRoot: tr.updateRoot,
      plugins: vr,
      globalTimeline: Ne,
      core: {
        PropTween: lr,
        globals: rw,
        Tween: Ze,
        Timeline: tr,
        Animation: Ol,
        getCache: Es,
        _removeLinkedListItem: _h,
        reverting: function () {
          return wt;
        },
        context: function (e) {
          return e && Pe && (Pe.data.push(e), (e._ctx = Pe)), Pe;
        },
        suppressOverwrites: function (e) {
          return (em = e);
        },
      },
    };
  ar("to,from,fromTo,delayedCall,set,killTweensOf", function (t) {
    return ($c[t] = Ze[t]);
  });
  _r.add(tr.updateRoot);
  xo = $c.to({}, { duration: 0 });
  var DE = function (e, r) {
      for (var n = e._pt; n && n.p !== r && n.op !== r && n.fp !== r; )
        n = n._next;
      return n;
    },
    ME = function (e, r) {
      var n = e._targets,
        i,
        s,
        o;
      for (i in r)
        for (s = n.length; s--; )
          (o = e._ptLookup[s][i]),
            o &&
              (o = o.d) &&
              (o._pt && (o = DE(o, i)),
              o && o.modifier && o.modifier(r[i], e, n[s], i));
    },
    cd = function (e, r) {
      return {
        name: e,
        headless: 1,
        rawVars: 1,
        init: function (i, s, o) {
          o._onInit = function (a) {
            var l, u;
            if (
              (ft(s) &&
                ((l = {}),
                ar(s, function (c) {
                  return (l[c] = 1);
                }),
                (s = l)),
              r)
            ) {
              l = {};
              for (u in s) l[u] = r(s[u]);
              s = l;
            }
            ME(a, s);
          };
        },
      };
    },
    cr =
      $c.registerPlugin(
        {
          name: "attr",
          init: function (e, r, n, i, s) {
            var o, a, l;
            this.tween = n;
            for (o in r)
              (l = e.getAttribute(o) || ""),
                (a = this.add(
                  e,
                  "setAttribute",
                  (l || 0) + "",
                  r[o],
                  i,
                  s,
                  0,
                  0,
                  o,
                )),
                (a.op = o),
                (a.b = l),
                this._props.push(o);
          },
          render: function (e, r) {
            for (var n = r._pt; n; )
              wt ? n.set(n.t, n.p, n.b, n) : n.r(e, n.d), (n = n._next);
          },
        },
        {
          name: "endArray",
          headless: 1,
          init: function (e, r) {
            for (var n = r.length; n--; )
              this.add(e, n, e[n] || 0, r[n], 0, 0, 0, 0, 0, 1);
          },
        },
        cd("roundProps", Af),
        cd("modifiers"),
        cd("snap", mw),
      ) || $c;
  Ze.version = tr.version = cr.version = "3.15.0";
  ew = 1;
  rm() && Xo();
  ue.Power0;
  ue.Power1;
  ue.Power2;
  ue.Power3;
  ue.Power4;
  ue.Linear;
  ue.Quad;
  ue.Cubic;
  ue.Quart;
  ue.Quint;
  ue.Strong;
  ue.Elastic;
  ue.Back;
  ue.SteppedEase;
  ue.Bounce;
  ue.Sine;
  ue.Expo;
  ue.Circ;
  /*!
   * CSSPlugin 3.15.0
   * https://gsap.com
   *
   * Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
   */ var t0,
    Ci,
    Oo,
    pm,
    ys,
    r0,
    mm,
    $E = function () {
      return typeof window < "u";
    },
    ii = {},
    cs = 180 / Math.PI,
    Ao = Math.PI / 180,
    Ys = Math.atan2,
    n0 = 1e8,
    gm = /([A-Z])/g,
    UE = /(left|right|width|margin|padding|x)/i,
    zE = /[\s,\(]\S/,
    bn = {
      autoAlpha: "opacity,visibility",
      scale: "scaleX,scaleY",
      alpha: "opacity",
    },
    If = function (e, r) {
      return r.set(r.t, r.p, Math.round((r.s + r.c * e) * 1e4) / 1e4 + r.u, r);
    },
    FE = function (e, r) {
      return r.set(
        r.t,
        r.p,
        e === 1 ? r.e : Math.round((r.s + r.c * e) * 1e4) / 1e4 + r.u,
        r,
      );
    },
    BE = function (e, r) {
      return r.set(
        r.t,
        r.p,
        e ? Math.round((r.s + r.c * e) * 1e4) / 1e4 + r.u : r.b,
        r,
      );
    },
    WE = function (e, r) {
      return r.set(
        r.t,
        r.p,
        e === 1 ? r.e : e ? Math.round((r.s + r.c * e) * 1e4) / 1e4 + r.u : r.b,
        r,
      );
    },
    HE = function (e, r) {
      var n = r.s + r.c * e;
      r.set(r.t, r.p, ~~(n + (n < 0 ? -0.5 : 0.5)) + r.u, r);
    },
    Iw = function (e, r) {
      return r.set(r.t, r.p, e ? r.e : r.b, r);
    },
    Lw = function (e, r) {
      return r.set(r.t, r.p, e !== 1 ? r.b : r.e, r);
    },
    VE = function (e, r, n) {
      return (e.style[r] = n);
    },
    qE = function (e, r, n) {
      return e.style.setProperty(r, n);
    },
    KE = function (e, r, n) {
      return (e._gsap[r] = n);
    },
    GE = function (e, r, n) {
      return (e._gsap.scaleX = e._gsap.scaleY = n);
    },
    YE = function (e, r, n, i, s) {
      var o = e._gsap;
      (o.scaleX = o.scaleY = n), o.renderTransform(s, o);
    },
    XE = function (e, r, n, i, s) {
      var o = e._gsap;
      (o[r] = n), o.renderTransform(s, o);
    },
    Ie = "transform",
    ur = Ie + "Origin",
    JE = function t(e, r) {
      var n = this,
        i = this.target,
        s = i.style,
        o = i._gsap;
      if (e in ii && s) {
        if (((this.tfm = this.tfm || {}), e !== "transform"))
          (e = bn[e] || e),
            ~e.indexOf(",")
              ? e.split(",").forEach(function (a) {
                  return (n.tfm[a] = Vn(i, a));
                })
              : (this.tfm[e] = o.x ? o[e] : Vn(i, e)),
            e === ur && (this.tfm.zOrigin = o.zOrigin);
        else
          return bn.transform.split(",").forEach(function (a) {
            return t.call(n, a, r);
          });
        if (this.props.indexOf(Ie) >= 0) return;
        o.svg &&
          ((this.svgo = i.getAttribute("data-svg-origin")),
          this.props.push(ur, r, "")),
          (e = Ie);
      }
      (s || r) && this.props.push(e, r, s[e]);
    },
    Dw = function (e) {
      e.translate &&
        (e.removeProperty("translate"),
        e.removeProperty("scale"),
        e.removeProperty("rotate"));
    },
    QE = function () {
      var e = this.props,
        r = this.target,
        n = r.style,
        i = r._gsap,
        s,
        o;
      for (s = 0; s < e.length; s += 3)
        e[s + 1]
          ? e[s + 1] === 2
            ? r[e[s]](e[s + 2])
            : (r[e[s]] = e[s + 2])
          : e[s + 2]
            ? (n[e[s]] = e[s + 2])
            : n.removeProperty(
                e[s].substr(0, 2) === "--"
                  ? e[s]
                  : e[s].replace(gm, "-$1").toLowerCase(),
              );
      if (this.tfm) {
        for (o in this.tfm) i[o] = this.tfm[o];
        i.svg &&
          (i.renderTransform(),
          r.setAttribute("data-svg-origin", this.svgo || "")),
          (s = mm()),
          (!s || !s.isStart) &&
            !n[Ie] &&
            (Dw(n),
            i.zOrigin &&
              n[ur] &&
              ((n[ur] += " " + i.zOrigin + "px"),
              (i.zOrigin = 0),
              i.renderTransform()),
            (i.uncache = 1));
      }
    },
    Mw = function (e, r) {
      var n = { target: e, props: [], revert: QE, save: JE };
      return (
        e._gsap || cr.core.getCache(e),
        r &&
          e.style &&
          e.nodeType &&
          r.split(",").forEach(function (i) {
            return n.save(i);
          }),
        n
      );
    },
    $w,
    Lf = function (e, r) {
      var n = Ci.createElementNS
        ? Ci.createElementNS(
            (r || "http://www.w3.org/1999/xhtml").replace(/^https/, "http"),
            e,
          )
        : Ci.createElement(e);
      return n && n.style ? n : Ci.createElement(e);
    },
    br = function t(e, r, n) {
      var i = getComputedStyle(e);
      return (
        i[r] ||
        i.getPropertyValue(r.replace(gm, "-$1").toLowerCase()) ||
        i.getPropertyValue(r) ||
        (!n && t(e, Jo(r) || r, 1)) ||
        ""
      );
    },
    i0 = "O,Moz,ms,Ms,Webkit".split(","),
    Jo = function (e, r, n) {
      var i = r || ys,
        s = i.style,
        o = 5;
      if (e in s && !n) return e;
      for (
        e = e.charAt(0).toUpperCase() + e.substr(1);
        o-- && !(i0[o] + e in s);

      );
      return o < 0 ? null : (o === 3 ? "ms" : o >= 0 ? i0[o] : "") + e;
    },
    Df = function () {
      $E() &&
        window.document &&
        ((t0 = window),
        (Ci = t0.document),
        (Oo = Ci.documentElement),
        (ys = Lf("div") || { style: {} }),
        Lf("div"),
        (Ie = Jo(Ie)),
        (ur = Ie + "Origin"),
        (ys.style.cssText =
          "border-width:0;line-height:0;position:absolute;padding:0"),
        ($w = !!Jo("perspective")),
        (mm = cr.core.reverting),
        (pm = 1));
    },
    s0 = function (e) {
      var r = e.ownerSVGElement,
        n = Lf(
          "svg",
          (r && r.getAttribute("xmlns")) || "http://www.w3.org/2000/svg",
        ),
        i = e.cloneNode(!0),
        s;
      (i.style.display = "block"), n.appendChild(i), Oo.appendChild(n);
      try {
        s = i.getBBox();
      } catch {}
      return n.removeChild(i), Oo.removeChild(n), s;
    },
    o0 = function (e, r) {
      for (var n = r.length; n--; )
        if (e.hasAttribute(r[n])) return e.getAttribute(r[n]);
    },
    Uw = function (e) {
      var r, n;
      try {
        r = e.getBBox();
      } catch {
        (r = s0(e)), (n = 1);
      }
      return (
        (r && (r.width || r.height)) || n || (r = s0(e)),
        r && !r.width && !r.x && !r.y
          ? {
              x: +o0(e, ["x", "cx", "x1"]) || 0,
              y: +o0(e, ["y", "cy", "y1"]) || 0,
              width: 0,
              height: 0,
            }
          : r
      );
    },
    zw = function (e) {
      return !!(e.getCTM && (!e.parentNode || e.ownerSVGElement) && Uw(e));
    },
    qi = function (e, r) {
      if (r) {
        var n = e.style,
          i;
        r in ii && r !== ur && (r = Ie),
          n.removeProperty
            ? ((i = r.substr(0, 2)),
              (i === "ms" || r.substr(0, 6) === "webkit") && (r = "-" + r),
              n.removeProperty(
                i === "--" ? r : r.replace(gm, "-$1").toLowerCase(),
              ))
            : n.removeAttribute(r);
      }
    },
    Ri = function (e, r, n, i, s, o) {
      var a = new lr(e._pt, r, n, 0, 1, o ? Lw : Iw);
      return (e._pt = a), (a.b = i), (a.e = s), e._props.push(n), a;
    },
    a0 = { deg: 1, rad: 1, turn: 1 },
    ZE = { grid: 1, flex: 1 },
    Ki = function t(e, r, n, i) {
      var s = parseFloat(n) || 0,
        o = (n + "").trim().substr((s + "").length) || "px",
        a = ys.style,
        l = UE.test(r),
        u = e.tagName.toLowerCase() === "svg",
        c = (u ? "client" : "offset") + (l ? "Width" : "Height"),
        h = 100,
        d = i === "px",
        f = i === "%",
        m,
        g,
        _,
        v;
      if (i === o || !s || a0[i] || a0[o]) return s;
      if (
        (o !== "px" && !d && (s = t(e, r, n, "px")),
        (v = e.getCTM && zw(e)),
        (f || o === "%") && (ii[r] || ~r.indexOf("adius")))
      )
        return (
          (m = v ? e.getBBox()[l ? "width" : "height"] : e[c]),
          Ke(f ? (s / m) * h : (s / 100) * m)
        );
      if (
        ((a[l ? "width" : "height"] = h + (d ? o : i)),
        (g =
          (i !== "rem" && ~r.indexOf("adius")) ||
          (i === "em" && e.appendChild && !u)
            ? e
            : e.parentNode),
        v && (g = (e.ownerSVGElement || {}).parentNode),
        (!g || g === Ci || !g.appendChild) && (g = Ci.body),
        (_ = g._gsap),
        _ && f && _.width && l && _.time === _r.time && !_.uncache)
      )
        return Ke((s / _.width) * h);
      if (f && (r === "height" || r === "width")) {
        var p = e.style[r];
        (e.style[r] = h + i), (m = e[c]), p ? (e.style[r] = p) : qi(e, r);
      } else
        (f || o === "%") &&
          !ZE[br(g, "display")] &&
          (a.position = br(e, "position")),
          g === e && (a.position = "static"),
          g.appendChild(ys),
          (m = ys[c]),
          g.removeChild(ys),
          (a.position = "absolute");
      return (
        l && f && ((_ = Es(g)), (_.time = _r.time), (_.width = g[c])),
        Ke(d ? (m * s) / h : m && s ? (h / m) * s : 0)
      );
    },
    Vn = function (e, r, n, i) {
      var s;
      return (
        pm || Df(),
        r in bn &&
          r !== "transform" &&
          ((r = bn[r]), ~r.indexOf(",") && (r = r.split(",")[0])),
        ii[r] && r !== "transform"
          ? ((s = jl(e, i)),
            (s =
              r !== "transformOrigin"
                ? s[r]
                : s.svg
                  ? s.origin
                  : zc(br(e, ur)) + " " + s.zOrigin + "px"))
          : ((s = e.style[r]),
            (!s || s === "auto" || i || ~(s + "").indexOf("calc(")) &&
              (s =
                (Uc[r] && Uc[r](e, r, n)) ||
                br(e, r) ||
                iw(e, r) ||
                (r === "opacity" ? 1 : 0))),
        n && !~(s + "").trim().indexOf(" ") ? Ki(e, r, s, n) + n : s
      );
    },
    eT = function (e, r, n, i) {
      if (!n || n === "none") {
        var s = Jo(r, e, 1),
          o = s && br(e, s, 1);
        o && o !== n
          ? ((r = s), (n = o))
          : r === "borderColor" && (n = br(e, "borderTopColor"));
      }
      var a = new lr(this._pt, e.style, r, 0, 1, Aw),
        l = 0,
        u = 0,
        c,
        h,
        d,
        f,
        m,
        g,
        _,
        v,
        p,
        y,
        x,
        S;
      if (
        ((a.b = n),
        (a.e = i),
        (n += ""),
        (i += ""),
        i.substring(0, 6) === "var(--" &&
          (i = br(e, i.substring(4, i.indexOf(")")))),
        i === "auto" &&
          ((g = e.style[r]),
          (e.style[r] = i),
          (i = br(e, r) || i),
          g ? (e.style[r] = g) : qi(e, r)),
        (c = [n, i]),
        kw(c),
        (n = c[0]),
        (i = c[1]),
        (d = n.match(wo) || []),
        (S = i.match(wo) || []),
        S.length)
      ) {
        for (; (h = wo.exec(i)); )
          (_ = h[0]),
            (p = i.substring(l, h.index)),
            m
              ? (m = (m + 1) % 5)
              : (p.substr(-5) === "rgba(" || p.substr(-5) === "hsla(") &&
                (m = 1),
            _ !== (g = d[u++] || "") &&
              ((f = parseFloat(g) || 0),
              (x = g.substr((f + "").length)),
              _.charAt(1) === "=" && (_ = Po(f, _) + x),
              (v = parseFloat(_)),
              (y = _.substr((v + "").length)),
              (l = wo.lastIndex - y.length),
              y ||
                ((y = y || Cr.units[r] || x),
                l === i.length && ((i += y), (a.e += y))),
              x !== y && (f = Ki(e, r, g, y) || 0),
              (a._pt = {
                _next: a._pt,
                p: p || u === 1 ? p : ",",
                s: f,
                c: v - f,
                m: (m && m < 4) || r === "zIndex" ? Math.round : 0,
              }));
        a.c = l < i.length ? i.substring(l, i.length) : "";
      } else a.r = r === "display" && i === "none" ? Lw : Iw;
      return Z_.test(i) && (a.e = 0), (this._pt = a), a;
    },
    l0 = {
      top: "0%",
      bottom: "100%",
      left: "0%",
      right: "100%",
      center: "50%",
    },
    tT = function (e) {
      var r = e.split(" "),
        n = r[0],
        i = r[1] || "50%";
      return (
        (n === "top" || n === "bottom" || i === "left" || i === "right") &&
          ((e = n), (n = i), (i = e)),
        (r[0] = l0[n] || n),
        (r[1] = l0[i] || i),
        r.join(" ")
      );
    },
    rT = function (e, r) {
      if (r.tween && r.tween._time === r.tween._dur) {
        var n = r.t,
          i = n.style,
          s = r.u,
          o = n._gsap,
          a,
          l,
          u;
        if (s === "all" || s === !0) (i.cssText = ""), (l = 1);
        else
          for (s = s.split(","), u = s.length; --u > -1; )
            (a = s[u]),
              ii[a] && ((l = 1), (a = a === "transformOrigin" ? ur : Ie)),
              qi(n, a);
        l &&
          (qi(n, Ie),
          o &&
            (o.svg && n.removeAttribute("transform"),
            (i.scale = i.rotate = i.translate = "none"),
            jl(n, 1),
            (o.uncache = 1),
            Dw(i)));
      }
    },
    Uc = {
      clearProps: function (e, r, n, i, s) {
        if (s.data !== "isFromStart") {
          var o = (e._pt = new lr(e._pt, r, n, 0, 0, rT));
          return (o.u = i), (o.pr = -10), (o.tween = s), e._props.push(n), 1;
        }
      },
    },
    Al = [1, 0, 0, 1, 0, 0],
    Fw = {},
    Bw = function (e) {
      return e === "matrix(1, 0, 0, 1, 0, 0)" || e === "none" || !e;
    },
    u0 = function (e) {
      var r = br(e, Ie);
      return Bw(r) ? Al : r.substr(7).match(Q_).map(Ke);
    },
    vm = function (e, r) {
      var n = e._gsap || Es(e),
        i = e.style,
        s = u0(e),
        o,
        a,
        l,
        u;
      return n.svg && e.getAttribute("transform")
        ? ((l = e.transform.baseVal.consolidate().matrix),
          (s = [l.a, l.b, l.c, l.d, l.e, l.f]),
          s.join(",") === "1,0,0,1,0,0" ? Al : s)
        : (s === Al &&
            !e.offsetParent &&
            e !== Oo &&
            !n.svg &&
            ((l = i.display),
            (i.display = "block"),
            (o = e.parentNode),
            (!o || (!e.offsetParent && !e.getBoundingClientRect().width)) &&
              ((u = 1), (a = e.nextElementSibling), Oo.appendChild(e)),
            (s = u0(e)),
            l ? (i.display = l) : qi(e, "display"),
            u &&
              (a
                ? o.insertBefore(e, a)
                : o
                  ? o.appendChild(e)
                  : Oo.removeChild(e))),
          r && s.length > 6 ? [s[0], s[1], s[4], s[5], s[12], s[13]] : s);
    },
    Mf = function (e, r, n, i, s, o) {
      var a = e._gsap,
        l = s || vm(e, !0),
        u = a.xOrigin || 0,
        c = a.yOrigin || 0,
        h = a.xOffset || 0,
        d = a.yOffset || 0,
        f = l[0],
        m = l[1],
        g = l[2],
        _ = l[3],
        v = l[4],
        p = l[5],
        y = r.split(" "),
        x = parseFloat(y[0]) || 0,
        S = parseFloat(y[1]) || 0,
        E,
        k,
        C,
        P;
      n
        ? l !== Al &&
          (k = f * _ - m * g) &&
          ((C = x * (_ / k) + S * (-g / k) + (g * p - _ * v) / k),
          (P = x * (-m / k) + S * (f / k) - (f * p - m * v) / k),
          (x = C),
          (S = P))
        : ((E = Uw(e)),
          (x = E.x + (~y[0].indexOf("%") ? (x / 100) * E.width : x)),
          (S =
            E.y + (~(y[1] || y[0]).indexOf("%") ? (S / 100) * E.height : S))),
        i || (i !== !1 && a.smooth)
          ? ((v = x - u),
            (p = S - c),
            (a.xOffset = h + (v * f + p * g) - v),
            (a.yOffset = d + (v * m + p * _) - p))
          : (a.xOffset = a.yOffset = 0),
        (a.xOrigin = x),
        (a.yOrigin = S),
        (a.smooth = !!i),
        (a.origin = r),
        (a.originIsAbsolute = !!n),
        (e.style[ur] = "0px 0px"),
        o &&
          (Ri(o, a, "xOrigin", u, x),
          Ri(o, a, "yOrigin", c, S),
          Ri(o, a, "xOffset", h, a.xOffset),
          Ri(o, a, "yOffset", d, a.yOffset)),
        e.setAttribute("data-svg-origin", x + " " + S);
    },
    jl = function (e, r) {
      var n = e._gsap || new Ew(e);
      if ("x" in n && !r && !n.uncache) return n;
      var i = e.style,
        s = n.scaleX < 0,
        o = "px",
        a = "deg",
        l = getComputedStyle(e),
        u = br(e, ur) || "0",
        c,
        h,
        d,
        f,
        m,
        g,
        _,
        v,
        p,
        y,
        x,
        S,
        E,
        k,
        C,
        P,
        R,
        F,
        N,
        B,
        V,
        Q,
        G,
        H,
        A,
        I,
        b,
        Y,
        se,
        St,
        pe,
        We;
      return (
        (c = h = d = g = _ = v = p = y = x = 0),
        (f = m = 1),
        (n.svg = !!(e.getCTM && zw(e))),
        l.translate &&
          ((l.translate !== "none" ||
            l.scale !== "none" ||
            l.rotate !== "none") &&
            (i[Ie] =
              (l.translate !== "none"
                ? "translate3d(" +
                  (l.translate + " 0 0").split(" ").slice(0, 3).join(", ") +
                  ") "
                : "") +
              (l.rotate !== "none" ? "rotate(" + l.rotate + ") " : "") +
              (l.scale !== "none"
                ? "scale(" + l.scale.split(" ").join(",") + ") "
                : "") +
              (l[Ie] !== "none" ? l[Ie] : "")),
          (i.scale = i.rotate = i.translate = "none")),
        (k = vm(e, n.svg)),
        n.svg &&
          (n.uncache
            ? ((A = e.getBBox()),
              (u = n.xOrigin - A.x + "px " + (n.yOrigin - A.y) + "px"),
              (H = ""))
            : (H = !r && e.getAttribute("data-svg-origin")),
          Mf(e, H || u, !!H || n.originIsAbsolute, n.smooth !== !1, k)),
        (S = n.xOrigin || 0),
        (E = n.yOrigin || 0),
        k !== Al &&
          ((F = k[0]),
          (N = k[1]),
          (B = k[2]),
          (V = k[3]),
          (c = Q = k[4]),
          (h = G = k[5]),
          k.length === 6
            ? ((f = Math.sqrt(F * F + N * N)),
              (m = Math.sqrt(V * V + B * B)),
              (g = F || N ? Ys(N, F) * cs : 0),
              (p = B || V ? Ys(B, V) * cs + g : 0),
              p && (m *= Math.abs(Math.cos(p * Ao))),
              n.svg && ((c -= S - (S * F + E * B)), (h -= E - (S * N + E * V))))
            : ((We = k[6]),
              (St = k[7]),
              (b = k[8]),
              (Y = k[9]),
              (se = k[10]),
              (pe = k[11]),
              (c = k[12]),
              (h = k[13]),
              (d = k[14]),
              (C = Ys(We, se)),
              (_ = C * cs),
              C &&
                ((P = Math.cos(-C)),
                (R = Math.sin(-C)),
                (H = Q * P + b * R),
                (A = G * P + Y * R),
                (I = We * P + se * R),
                (b = Q * -R + b * P),
                (Y = G * -R + Y * P),
                (se = We * -R + se * P),
                (pe = St * -R + pe * P),
                (Q = H),
                (G = A),
                (We = I)),
              (C = Ys(-B, se)),
              (v = C * cs),
              C &&
                ((P = Math.cos(-C)),
                (R = Math.sin(-C)),
                (H = F * P - b * R),
                (A = N * P - Y * R),
                (I = B * P - se * R),
                (pe = V * R + pe * P),
                (F = H),
                (N = A),
                (B = I)),
              (C = Ys(N, F)),
              (g = C * cs),
              C &&
                ((P = Math.cos(C)),
                (R = Math.sin(C)),
                (H = F * P + N * R),
                (A = Q * P + G * R),
                (N = N * P - F * R),
                (G = G * P - Q * R),
                (F = H),
                (Q = A)),
              _ &&
                Math.abs(_) + Math.abs(g) > 359.9 &&
                ((_ = g = 0), (v = 180 - v)),
              (f = Ke(Math.sqrt(F * F + N * N + B * B))),
              (m = Ke(Math.sqrt(G * G + We * We))),
              (C = Ys(Q, G)),
              (p = Math.abs(C) > 2e-4 ? C * cs : 0),
              (x = pe ? 1 / (pe < 0 ? -pe : pe) : 0)),
          n.svg &&
            ((H = e.getAttribute("transform")),
            (n.forceCSS = e.setAttribute("transform", "") || !Bw(br(e, Ie))),
            H && e.setAttribute("transform", H))),
        Math.abs(p) > 90 &&
          Math.abs(p) < 270 &&
          (s
            ? ((f *= -1),
              (p += g <= 0 ? 180 : -180),
              (g += g <= 0 ? 180 : -180))
            : ((m *= -1), (p += p <= 0 ? 180 : -180))),
        (r = r || n.uncache),
        (n.x =
          c -
          ((n.xPercent =
            c &&
            ((!r && n.xPercent) ||
              (Math.round(e.offsetWidth / 2) === Math.round(-c) ? -50 : 0)))
            ? (e.offsetWidth * n.xPercent) / 100
            : 0) +
          o),
        (n.y =
          h -
          ((n.yPercent =
            h &&
            ((!r && n.yPercent) ||
              (Math.round(e.offsetHeight / 2) === Math.round(-h) ? -50 : 0)))
            ? (e.offsetHeight * n.yPercent) / 100
            : 0) +
          o),
        (n.z = d + o),
        (n.scaleX = Ke(f)),
        (n.scaleY = Ke(m)),
        (n.rotation = Ke(g) + a),
        (n.rotationX = Ke(_) + a),
        (n.rotationY = Ke(v) + a),
        (n.skewX = p + a),
        (n.skewY = y + a),
        (n.transformPerspective = x + o),
        (n.zOrigin = parseFloat(u.split(" ")[2]) || (!r && n.zOrigin) || 0) &&
          (i[ur] = zc(u)),
        (n.xOffset = n.yOffset = 0),
        (n.force3D = Cr.force3D),
        (n.renderTransform = n.svg ? iT : $w ? Ww : nT),
        (n.uncache = 0),
        n
      );
    },
    zc = function (e) {
      return (e = e.split(" "))[0] + " " + e[1];
    },
    hd = function (e, r, n) {
      var i = Nt(r);
      return Ke(parseFloat(r) + parseFloat(Ki(e, "x", n + "px", i))) + i;
    },
    nT = function (e, r) {
      (r.z = "0px"),
        (r.rotationY = r.rotationX = "0deg"),
        (r.force3D = 0),
        Ww(e, r);
    },
    ss = "0deg",
    _a = "0px",
    os = ") ",
    Ww = function (e, r) {
      var n = r || this,
        i = n.xPercent,
        s = n.yPercent,
        o = n.x,
        a = n.y,
        l = n.z,
        u = n.rotation,
        c = n.rotationY,
        h = n.rotationX,
        d = n.skewX,
        f = n.skewY,
        m = n.scaleX,
        g = n.scaleY,
        _ = n.transformPerspective,
        v = n.force3D,
        p = n.target,
        y = n.zOrigin,
        x = "",
        S = (v === "auto" && e && e !== 1) || v === !0;
      if (y && (h !== ss || c !== ss)) {
        var E = parseFloat(c) * Ao,
          k = Math.sin(E),
          C = Math.cos(E),
          P;
        (E = parseFloat(h) * Ao),
          (P = Math.cos(E)),
          (o = hd(p, o, k * P * -y)),
          (a = hd(p, a, -Math.sin(E) * -y)),
          (l = hd(p, l, C * P * -y + y));
      }
      _ !== _a && (x += "perspective(" + _ + os),
        (i || s) && (x += "translate(" + i + "%, " + s + "%) "),
        (S || o !== _a || a !== _a || l !== _a) &&
          (x +=
            l !== _a || S
              ? "translate3d(" + o + ", " + a + ", " + l + ") "
              : "translate(" + o + ", " + a + os),
        u !== ss && (x += "rotate(" + u + os),
        c !== ss && (x += "rotateY(" + c + os),
        h !== ss && (x += "rotateX(" + h + os),
        (d !== ss || f !== ss) && (x += "skew(" + d + ", " + f + os),
        (m !== 1 || g !== 1) && (x += "scale(" + m + ", " + g + os),
        (p.style[Ie] = x || "translate(0, 0)");
    },
    iT = function (e, r) {
      var n = r || this,
        i = n.xPercent,
        s = n.yPercent,
        o = n.x,
        a = n.y,
        l = n.rotation,
        u = n.skewX,
        c = n.skewY,
        h = n.scaleX,
        d = n.scaleY,
        f = n.target,
        m = n.xOrigin,
        g = n.yOrigin,
        _ = n.xOffset,
        v = n.yOffset,
        p = n.forceCSS,
        y = parseFloat(o),
        x = parseFloat(a),
        S,
        E,
        k,
        C,
        P;
      (l = parseFloat(l)),
        (u = parseFloat(u)),
        (c = parseFloat(c)),
        c && ((c = parseFloat(c)), (u += c), (l += c)),
        l || u
          ? ((l *= Ao),
            (u *= Ao),
            (S = Math.cos(l) * h),
            (E = Math.sin(l) * h),
            (k = Math.sin(l - u) * -d),
            (C = Math.cos(l - u) * d),
            u &&
              ((c *= Ao),
              (P = Math.tan(u - c)),
              (P = Math.sqrt(1 + P * P)),
              (k *= P),
              (C *= P),
              c &&
                ((P = Math.tan(c)),
                (P = Math.sqrt(1 + P * P)),
                (S *= P),
                (E *= P))),
            (S = Ke(S)),
            (E = Ke(E)),
            (k = Ke(k)),
            (C = Ke(C)))
          : ((S = h), (C = d), (E = k = 0)),
        ((y && !~(o + "").indexOf("px")) || (x && !~(a + "").indexOf("px"))) &&
          ((y = Ki(f, "x", o, "px")), (x = Ki(f, "y", a, "px"))),
        (m || g || _ || v) &&
          ((y = Ke(y + m - (m * S + g * k) + _)),
          (x = Ke(x + g - (m * E + g * C) + v))),
        (i || s) &&
          ((P = f.getBBox()),
          (y = Ke(y + (i / 100) * P.width)),
          (x = Ke(x + (s / 100) * P.height))),
        (P =
          "matrix(" +
          S +
          "," +
          E +
          "," +
          k +
          "," +
          C +
          "," +
          y +
          "," +
          x +
          ")"),
        f.setAttribute("transform", P),
        p && (f.style[Ie] = P);
    },
    sT = function (e, r, n, i, s) {
      var o = 360,
        a = ft(s),
        l = parseFloat(s) * (a && ~s.indexOf("rad") ? cs : 1),
        u = l - i,
        c = i + u + "deg",
        h,
        d;
      return (
        a &&
          ((h = s.split("_")[1]),
          h === "short" &&
            ((u %= o), u !== u % (o / 2) && (u += u < 0 ? o : -o)),
          h === "cw" && u < 0
            ? (u = ((u + o * n0) % o) - ~~(u / o) * o)
            : h === "ccw" && u > 0 && (u = ((u - o * n0) % o) - ~~(u / o) * o)),
        (e._pt = d = new lr(e._pt, r, n, i, u, FE)),
        (d.e = c),
        (d.u = "deg"),
        e._props.push(n),
        d
      );
    },
    c0 = function (e, r) {
      for (var n in r) e[n] = r[n];
      return e;
    },
    oT = function (e, r, n) {
      var i = c0({}, n._gsap),
        s = "perspective,force3D,transformOrigin,svgOrigin",
        o = n.style,
        a,
        l,
        u,
        c,
        h,
        d,
        f,
        m;
      i.svg
        ? ((u = n.getAttribute("transform")),
          n.setAttribute("transform", ""),
          (o[Ie] = r),
          (a = jl(n, 1)),
          qi(n, Ie),
          n.setAttribute("transform", u))
        : ((u = getComputedStyle(n)[Ie]),
          (o[Ie] = r),
          (a = jl(n, 1)),
          (o[Ie] = u));
      for (l in ii)
        (u = i[l]),
          (c = a[l]),
          u !== c &&
            s.indexOf(l) < 0 &&
            ((f = Nt(u)),
            (m = Nt(c)),
            (h = f !== m ? Ki(n, l, u, m) : parseFloat(u)),
            (d = parseFloat(c)),
            (e._pt = new lr(e._pt, a, l, h, d - h, If)),
            (e._pt.u = m || 0),
            e._props.push(l));
      c0(a, i);
    };
  ar("padding,margin,Width,Radius", function (t, e) {
    var r = "Top",
      n = "Right",
      i = "Bottom",
      s = "Left",
      o = (e < 3 ? [r, n, i, s] : [r + s, r + n, i + n, i + s]).map(
        function (a) {
          return e < 2 ? t + a : "border" + a + t;
        },
      );
    Uc[e > 1 ? "border" + t : t] = function (a, l, u, c, h) {
      var d, f;
      if (arguments.length < 4)
        return (
          (d = o.map(function (m) {
            return Vn(a, m, u);
          })),
          (f = d.join(" ")),
          f.split(d[0]).length === 5 ? d[0] : f
        );
      (d = (c + "").split(" ")),
        (f = {}),
        o.forEach(function (m, g) {
          return (f[m] = d[g] = d[g] || d[((g - 1) / 2) | 0]);
        }),
        a.init(l, f, h);
    };
  });
  var Hw = {
    name: "css",
    register: Df,
    targetTest: function (e) {
      return e.style && e.nodeType;
    },
    init: function (e, r, n, i, s) {
      var o = this._props,
        a = e.style,
        l = n.vars.startAt,
        u,
        c,
        h,
        d,
        f,
        m,
        g,
        _,
        v,
        p,
        y,
        x,
        S,
        E,
        k,
        C,
        P;
      pm || Df(),
        (this.styles = this.styles || Mw(e)),
        (C = this.styles.props),
        (this.tween = n);
      for (g in r)
        if (
          g !== "autoRound" &&
          ((c = r[g]), !(vr[g] && Tw(g, r, n, i, e, s)))
        ) {
          if (
            ((f = typeof c),
            (m = Uc[g]),
            f === "function" && ((c = c.call(n, i, e, s)), (f = typeof c)),
            f === "string" && ~c.indexOf("random(") && (c = Rl(c)),
            m)
          )
            m(this, e, g, c, n) && (k = 1);
          else if (g.substr(0, 2) === "--")
            (u = (getComputedStyle(e).getPropertyValue(g) + "").trim()),
              (c += ""),
              (Fi.lastIndex = 0),
              Fi.test(u) ||
                ((_ = Nt(u)),
                (v = Nt(c)),
                v ? _ !== v && (u = Ki(e, g, u, v) + v) : _ && (c += _)),
              this.add(a, "setProperty", u, c, i, s, 0, 0, g),
              o.push(g),
              C.push(g, 0, a[g]);
          else if (f !== "undefined") {
            if (
              (l && g in l
                ? ((u =
                    typeof l[g] == "function" ? l[g].call(n, i, e, s) : l[g]),
                  ft(u) && ~u.indexOf("random(") && (u = Rl(u)),
                  Nt(u + "") ||
                    u === "auto" ||
                    (u += Cr.units[g] || Nt(Vn(e, g)) || ""),
                  (u + "").charAt(1) === "=" && (u = Vn(e, g)))
                : (u = Vn(e, g)),
              (d = parseFloat(u)),
              (p = f === "string" && c.charAt(1) === "=" && c.substr(0, 2)),
              p && (c = c.substr(2)),
              (h = parseFloat(c)),
              g in bn &&
                (g === "autoAlpha" &&
                  (d === 1 && Vn(e, "visibility") === "hidden" && h && (d = 0),
                  C.push("visibility", 0, a.visibility),
                  Ri(
                    this,
                    a,
                    "visibility",
                    d ? "inherit" : "hidden",
                    h ? "inherit" : "hidden",
                    !h,
                  )),
                g !== "scale" &&
                  g !== "transform" &&
                  ((g = bn[g]), ~g.indexOf(",") && (g = g.split(",")[0]))),
              (y = g in ii),
              y)
            ) {
              if (
                (this.styles.save(g),
                (P = c),
                f === "string" && c.substring(0, 6) === "var(--")
              ) {
                if (
                  ((c = br(e, c.substring(4, c.indexOf(")")))),
                  c.substring(0, 5) === "calc(")
                ) {
                  var R = e.style.perspective;
                  (e.style.perspective = c),
                    (c = br(e, "perspective")),
                    R ? (e.style.perspective = R) : qi(e, "perspective");
                }
                h = parseFloat(c);
              }
              if (
                (x ||
                  ((S = e._gsap),
                  (S.renderTransform && !r.parseTransform) ||
                    jl(e, r.parseTransform),
                  (E = r.smoothOrigin !== !1 && S.smooth),
                  (x = this._pt =
                    new lr(this._pt, a, Ie, 0, 1, S.renderTransform, S, 0, -1)),
                  (x.dep = 1)),
                g === "scale")
              )
                (this._pt = new lr(
                  this._pt,
                  S,
                  "scaleY",
                  S.scaleY,
                  (p ? Po(S.scaleY, p + h) : h) - S.scaleY || 0,
                  If,
                )),
                  (this._pt.u = 0),
                  o.push("scaleY", g),
                  (g += "X");
              else if (g === "transformOrigin") {
                C.push(ur, 0, a[ur]),
                  (c = tT(c)),
                  S.svg
                    ? Mf(e, c, 0, E, 0, this)
                    : ((v = parseFloat(c.split(" ")[2]) || 0),
                      v !== S.zOrigin && Ri(this, S, "zOrigin", S.zOrigin, v),
                      Ri(this, a, g, zc(u), zc(c)));
                continue;
              } else if (g === "svgOrigin") {
                Mf(e, c, 1, E, 0, this);
                continue;
              } else if (g in Fw) {
                sT(this, S, g, d, p ? Po(d, p + c) : c);
                continue;
              } else if (g === "smoothOrigin") {
                Ri(this, S, "smooth", S.smooth, c);
                continue;
              } else if (g === "force3D") {
                S[g] = c;
                continue;
              } else if (g === "transform") {
                oT(this, c, e);
                continue;
              }
            } else g in a || (g = Jo(g) || g);
            if (
              y ||
              ((h || h === 0) && (d || d === 0) && !zE.test(c) && g in a)
            )
              (_ = (u + "").substr((d + "").length)),
                h || (h = 0),
                (v = Nt(c) || (g in Cr.units ? Cr.units[g] : _)),
                _ !== v && (d = Ki(e, g, u, v)),
                (this._pt = new lr(
                  this._pt,
                  y ? S : a,
                  g,
                  d,
                  (p ? Po(d, p + h) : h) - d,
                  !y && (v === "px" || g === "zIndex") && r.autoRound !== !1
                    ? HE
                    : If,
                )),
                (this._pt.u = v || 0),
                y && P !== c
                  ? ((this._pt.b = u), (this._pt.e = P), (this._pt.r = WE))
                  : _ !== v &&
                    v !== "%" &&
                    ((this._pt.b = u), (this._pt.r = BE));
            else if (g in a) eT.call(this, e, g, u, p ? p + c : c);
            else if (g in e) this.add(e, g, u || e[g], p ? p + c : c, i, s);
            else if (g !== "parseTransform") {
              im(g, c);
              continue;
            }
            y ||
              (g in a
                ? C.push(g, 0, a[g])
                : typeof e[g] == "function"
                  ? C.push(g, 2, e[g]())
                  : C.push(g, 1, u || e[g])),
              o.push(g);
          }
        }
      k && jw(this);
    },
    render: function (e, r) {
      if (r.tween._time || !mm())
        for (var n = r._pt; n; ) n.r(e, n.d), (n = n._next);
      else r.styles.revert();
    },
    get: Vn,
    aliases: bn,
    getSetter: function (e, r, n) {
      var i = bn[r];
      return (
        i && i.indexOf(",") < 0 && (r = i),
        r in ii && r !== ur && (e._gsap.x || Vn(e, "x"))
          ? n && r0 === n
            ? r === "scale"
              ? GE
              : KE
            : (r0 = n || {}) && (r === "scale" ? YE : XE)
          : e.style && !tm(e.style[r])
            ? VE
            : ~r.indexOf("-")
              ? qE
              : dm(e, r)
      );
    },
    core: { _removeProperty: qi, _getMatrix: vm },
  };
  cr.utils.checkPrefix = Jo;
  cr.core.getStyleSaver = Mw;
  (function (t, e, r, n) {
    var i = ar(t + "," + e + "," + r, function (s) {
      ii[s] = 1;
    });
    ar(e, function (s) {
      (Cr.units[s] = "deg"), (Fw[s] = 1);
    }),
      (bn[i[13]] = t + "," + e),
      ar(n, function (s) {
        var o = s.split(":");
        bn[o[1]] = i[o[0]];
      });
  })(
    "x,y,z,scale,scaleX,scaleY,xPercent,yPercent",
    "rotation,rotationX,rotationY,skewX,skewY",
    "transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective",
    "0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY",
  );
  ar(
    "x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective",
    function (t) {
      Cr.units[t] = "px";
    },
  );
  cr.registerPlugin(Hw);
  var W = cr.registerPlugin(Hw) || cr;
  W.core.Tween;
  function aT(t, e) {
    for (var r = 0; r < e.length; r++) {
      var n = e[r];
      (n.enumerable = n.enumerable || !1),
        (n.configurable = !0),
        "value" in n && (n.writable = !0),
        Object.defineProperty(t, n.key, n);
    }
  }
  function lT(t, e, r) {
    return e && aT(t.prototype, e), t;
  }
  /*!
   * Observer 3.15.0
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
   */ var yt,
    Zu,
    wr,
    Pi,
    Oi,
    jo,
    Vw,
    hs,
    No,
    qw,
    Xn,
    rn,
    Kw,
    Gw = function () {
      return (
        yt ||
        (typeof window < "u" && (yt = window.gsap) && yt.registerPlugin && yt)
      );
    },
    Yw = 1,
    So = [],
    ie = [],
    Rn = [],
    Ya = Date.now,
    $f = function (e, r) {
      return r;
    },
    uT = function () {
      var e = No.core,
        r = e.bridge || {},
        n = e._scrollers,
        i = e._proxies;
      n.push.apply(n, ie),
        i.push.apply(i, Rn),
        (ie = n),
        (Rn = i),
        ($f = function (o, a) {
          return r[o](a);
        });
    },
    Bi = function (e, r) {
      return ~Rn.indexOf(e) && Rn[Rn.indexOf(e) + 1][r];
    },
    Xa = function (e) {
      return !!~qw.indexOf(e);
    },
    Ft = function (e, r, n, i, s) {
      return e.addEventListener(r, n, { passive: i !== !1, capture: !!s });
    },
    zt = function (e, r, n, i) {
      return e.removeEventListener(r, n, !!i);
    },
    yu = "scrollLeft",
    _u = "scrollTop",
    Uf = function () {
      return (Xn && Xn.isPressed) || ie.cache++;
    },
    Fc = function (e, r) {
      var n = function i(s) {
        if (s || s === 0) {
          Yw && (wr.history.scrollRestoration = "manual");
          var o = Xn && Xn.isPressed;
          (s = i.v = Math.round(s) || (Xn && Xn.iOS ? 1 : 0)),
            e(s),
            (i.cacheID = ie.cache),
            o && $f("ss", s);
        } else
          (r || ie.cache !== i.cacheID || $f("ref")) &&
            ((i.cacheID = ie.cache), (i.v = e()));
        return i.v + i.offset;
      };
      return (n.offset = 0), e && n;
    },
    qt = {
      s: yu,
      p: "left",
      p2: "Left",
      os: "right",
      os2: "Right",
      d: "width",
      d2: "Width",
      a: "x",
      sc: Fc(function (t) {
        return arguments.length
          ? wr.scrollTo(t, it.sc())
          : wr.pageXOffset || Pi[yu] || Oi[yu] || jo[yu] || 0;
      }),
    },
    it = {
      s: _u,
      p: "top",
      p2: "Top",
      os: "bottom",
      os2: "Bottom",
      d: "height",
      d2: "Height",
      a: "y",
      op: qt,
      sc: Fc(function (t) {
        return arguments.length
          ? wr.scrollTo(qt.sc(), t)
          : wr.pageYOffset || Pi[_u] || Oi[_u] || jo[_u] || 0;
      }),
    },
    Qt = function (e, r) {
      return (
        ((r && r._ctx && r._ctx.selector) || yt.utils.toArray)(e)[0] ||
        (typeof e == "string" && yt.config().nullTargetWarn !== !1
          ? console.warn("Element not found:", e)
          : null)
      );
    },
    cT = function (e, r) {
      for (var n = r.length; n--; )
        if (r[n] === e || r[n].contains(e)) return !0;
      return !1;
    },
    Gi = function (e, r) {
      var n = r.s,
        i = r.sc;
      Xa(e) && (e = Pi.scrollingElement || Oi);
      var s = ie.indexOf(e),
        o = i === it.sc ? 1 : 2;
      !~s && (s = ie.push(e) - 1), ie[s + o] || Ft(e, "scroll", Uf);
      var a = ie[s + o],
        l =
          a ||
          (ie[s + o] =
            Fc(Bi(e, n), !0) ||
            (Xa(e)
              ? i
              : Fc(function (u) {
                  return arguments.length ? (e[n] = u) : e[n];
                })));
      return (
        (l.target = e),
        a || (l.smooth = yt.getProperty(e, "scrollBehavior") === "smooth"),
        l
      );
    },
    zf = function (e, r, n) {
      var i = e,
        s = e,
        o = Ya(),
        a = o,
        l = r || 50,
        u = Math.max(500, l * 3),
        c = function (m, g) {
          var _ = Ya();
          g || _ - o > l
            ? ((s = i), (i = m), (a = o), (o = _))
            : n
              ? (i += m)
              : (i = s + ((m - s) / (_ - a)) * (o - a));
        },
        h = function () {
          (s = i = n ? 0 : i), (a = o = 0);
        },
        d = function (m) {
          var g = a,
            _ = s,
            v = Ya();
          return (
            (m || m === 0) && m !== i && c(m),
            o === a || v - a > u
              ? 0
              : ((i + (n ? _ : -_)) / ((n ? v : o) - g)) * 1e3
          );
        };
      return { update: c, reset: h, getVelocity: d };
    },
    wa = function (e, r) {
      return (
        r && !e._gsapAllow && e.cancelable !== !1 && e.preventDefault(),
        e.changedTouches ? e.changedTouches[0] : e
      );
    },
    h0 = function (e) {
      var r = Math.max.apply(Math, e),
        n = Math.min.apply(Math, e);
      return Math.abs(r) >= Math.abs(n) ? r : n;
    },
    Xw = function () {
      (No = yt.core.globals().ScrollTrigger), No && No.core && uT();
    },
    Jw = function (e) {
      return (
        (yt = e || Gw()),
        !Zu &&
          yt &&
          typeof document < "u" &&
          document.body &&
          ((wr = window),
          (Pi = document),
          (Oi = Pi.documentElement),
          (jo = Pi.body),
          (qw = [wr, Pi, Oi, jo]),
          yt.utils.clamp,
          (Kw = yt.core.context || function () {}),
          (hs = "onpointerenter" in jo ? "pointer" : "mouse"),
          (Vw = Ye.isTouch =
            wr.matchMedia &&
            wr.matchMedia("(hover: none), (pointer: coarse)").matches
              ? 1
              : "ontouchstart" in wr ||
                  navigator.maxTouchPoints > 0 ||
                  navigator.msMaxTouchPoints > 0
                ? 2
                : 0),
          (rn = Ye.eventTypes =
            (
              "ontouchstart" in Oi
                ? "touchstart,touchmove,touchcancel,touchend"
                : "onpointerdown" in Oi
                  ? "pointerdown,pointermove,pointercancel,pointerup"
                  : "mousedown,mousemove,mouseup,mouseup"
            ).split(",")),
          setTimeout(function () {
            return (Yw = 0);
          }, 500),
          (Zu = 1)),
        No || Xw(),
        Zu
      );
    };
  qt.op = it;
  ie.cache = 0;
  var Ye = (function () {
    function t(r) {
      this.init(r);
    }
    var e = t.prototype;
    return (
      (e.init = function (n) {
        Zu || Jw(yt) || console.warn("Please gsap.registerPlugin(Observer)"),
          No || Xw();
        var i = n.tolerance,
          s = n.dragMinimum,
          o = n.type,
          a = n.target,
          l = n.lineHeight,
          u = n.debounce,
          c = n.preventDefault,
          h = n.onStop,
          d = n.onStopDelay,
          f = n.ignore,
          m = n.wheelSpeed,
          g = n.event,
          _ = n.onDragStart,
          v = n.onDragEnd,
          p = n.onDrag,
          y = n.onPress,
          x = n.onRelease,
          S = n.onRight,
          E = n.onLeft,
          k = n.onUp,
          C = n.onDown,
          P = n.onChangeX,
          R = n.onChangeY,
          F = n.onChange,
          N = n.onToggleX,
          B = n.onToggleY,
          V = n.onHover,
          Q = n.onHoverEnd,
          G = n.onMove,
          H = n.ignoreCheck,
          A = n.isNormalizer,
          I = n.onGestureStart,
          b = n.onGestureEnd,
          Y = n.onWheel,
          se = n.onEnable,
          St = n.onDisable,
          pe = n.onClick,
          We = n.scrollSpeed,
          Te = n.capture,
          ke = n.allowClicks,
          Mt = n.lockAxis,
          kt = n.onLockAxis;
        (this.target = a = Qt(a) || Oi),
          (this.vars = n),
          f && (f = yt.utils.toArray(f)),
          (i = i || 1e-9),
          (s = s || 0),
          (m = m || 1),
          (We = We || 1),
          (o = o || "wheel,touch,pointer"),
          (u = u !== !1),
          l || (l = parseFloat(wr.getComputedStyle(jo).lineHeight) || 22);
        var li,
          $t,
          Ut,
          he,
          He,
          Xt,
          hr,
          O = this,
          dr = 0,
          jn = 0,
          ui = n.passive || (!c && n.passive !== !1),
          $e = Gi(a, qt),
          Nn = Gi(a, it),
          ci = $e(),
          es = Nn(),
          ot =
            ~o.indexOf("touch") &&
            !~o.indexOf("pointer") &&
            rn[0] === "pointerdown",
          hi = Xa(a),
          Ve = a.ownerDocument || Pi,
          Yr = [0, 0, 0],
          Nr = [0, 0, 0],
          In = 0,
          aa = function () {
            return (In = Ya());
          },
          Xe = function (X, fe) {
            return (
              ((O.event = X) && f && cT(X.target, f)) ||
              (fe && ot && X.pointerType !== "touch") ||
              (H && H(X, fe))
            );
          },
          Jl = function () {
            O._vx.reset(), O._vy.reset(), $t.pause(), h && h(O);
          },
          Ln = function () {
            var X = (O.deltaX = h0(Yr)),
              fe = (O.deltaY = h0(Nr)),
              D = Math.abs(X) >= i,
              Z = Math.abs(fe) >= i;
            F && (D || Z) && F(O, X, fe, Yr, Nr),
              D &&
                (S && O.deltaX > 0 && S(O),
                E && O.deltaX < 0 && E(O),
                P && P(O),
                N && O.deltaX < 0 != dr < 0 && N(O),
                (dr = O.deltaX),
                (Yr[0] = Yr[1] = Yr[2] = 0)),
              Z &&
                (C && O.deltaY > 0 && C(O),
                k && O.deltaY < 0 && k(O),
                R && R(O),
                B && O.deltaY < 0 != jn < 0 && B(O),
                (jn = O.deltaY),
                (Nr[0] = Nr[1] = Nr[2] = 0)),
              (he || Ut) &&
                (G && G(O),
                Ut && (_ && Ut === 1 && _(O), p && p(O), (Ut = 0)),
                (he = !1)),
              Xt && !(Xt = !1) && kt && kt(O),
              He && (Y(O), (He = !1)),
              (li = 0);
          },
          Vs = function (X, fe, D) {
            (Yr[D] += X),
              (Nr[D] += fe),
              O._vx.update(X),
              O._vy.update(fe),
              u ? li || (li = requestAnimationFrame(Ln)) : Ln();
          },
          qs = function (X, fe) {
            Mt &&
              !hr &&
              ((O.axis = hr = Math.abs(X) > Math.abs(fe) ? "x" : "y"),
              (Xt = !0)),
              hr !== "y" && ((Yr[2] += X), O._vx.update(X, !0)),
              hr !== "x" && ((Nr[2] += fe), O._vy.update(fe, !0)),
              u ? li || (li = requestAnimationFrame(Ln)) : Ln();
          },
          di = function (X) {
            if (!Xe(X, 1)) {
              X = wa(X, c);
              var fe = X.clientX,
                D = X.clientY,
                Z = fe - O.x,
                K = D - O.y,
                ee = O.isDragging;
              (O.x = fe),
                (O.y = D),
                (ee ||
                  ((Z || K) &&
                    (Math.abs(O.startX - fe) >= s ||
                      Math.abs(O.startY - D) >= s))) &&
                  (Ut || (Ut = ee ? 2 : 1),
                  ee || (O.isDragging = !0),
                  qs(Z, K));
            }
          },
          ts = (O.onPress = function (te) {
            Xe(te, 1) ||
              (te && te.button) ||
              ((O.axis = hr = null),
              $t.pause(),
              (O.isPressed = !0),
              (te = wa(te)),
              (dr = jn = 0),
              (O.startX = O.x = te.clientX),
              (O.startY = O.y = te.clientY),
              O._vx.reset(),
              O._vy.reset(),
              Ft(A ? a : Ve, rn[1], di, ui, !0),
              (O.deltaX = O.deltaY = 0),
              y && y(O));
          }),
          oe = (O.onRelease = function (te) {
            if (!Xe(te, 1)) {
              zt(A ? a : Ve, rn[1], di, !0);
              var X = !isNaN(O.y - O.startY),
                fe = O.isDragging,
                D =
                  fe &&
                  (Math.abs(O.x - O.startX) > 3 ||
                    Math.abs(O.y - O.startY) > 3),
                Z = wa(te);
              !D &&
                X &&
                (O._vx.reset(),
                O._vy.reset(),
                c &&
                  ke &&
                  yt.delayedCall(0.08, function () {
                    if (Ya() - In > 300 && !te.defaultPrevented) {
                      if (te.target.click) te.target.click();
                      else if (Ve.createEvent) {
                        var K = Ve.createEvent("MouseEvents");
                        K.initMouseEvent(
                          "click",
                          !0,
                          !0,
                          wr,
                          1,
                          Z.screenX,
                          Z.screenY,
                          Z.clientX,
                          Z.clientY,
                          !1,
                          !1,
                          !1,
                          !1,
                          0,
                          null,
                        ),
                          te.target.dispatchEvent(K);
                      }
                    }
                  })),
                (O.isDragging = O.isGesturing = O.isPressed = !1),
                h && fe && !A && $t.restart(!0),
                Ut && Ln(),
                v && fe && v(O),
                x && x(O, D);
            }
          }),
          rs = function (X) {
            return (
              X.touches &&
              X.touches.length > 1 &&
              (O.isGesturing = !0) &&
              I(X, O.isDragging)
            );
          },
          Xr = function () {
            return (O.isGesturing = !1) || b(O);
          },
          Jr = function (X) {
            if (!Xe(X)) {
              var fe = $e(),
                D = Nn();
              Vs((fe - ci) * We, (D - es) * We, 1),
                (ci = fe),
                (es = D),
                h && $t.restart(!0);
            }
          },
          Qr = function (X) {
            if (!Xe(X)) {
              (X = wa(X, c)), Y && (He = !0);
              var fe =
                (X.deltaMode === 1
                  ? l
                  : X.deltaMode === 2
                    ? wr.innerHeight
                    : 1) * m;
              Vs(X.deltaX * fe, X.deltaY * fe, 0), h && !A && $t.restart(!0);
            }
          },
          ns = function (X) {
            if (!Xe(X)) {
              var fe = X.clientX,
                D = X.clientY,
                Z = fe - O.x,
                K = D - O.y;
              (O.x = fe),
                (O.y = D),
                (he = !0),
                h && $t.restart(!0),
                (Z || K) && qs(Z, K);
            }
          },
          Ks = function (X) {
            (O.event = X), V(O);
          },
          Dn = function (X) {
            (O.event = X), Q(O);
          },
          la = function (X) {
            return Xe(X) || (wa(X, c) && pe(O));
          };
        ($t = O._dc = yt.delayedCall(d || 0.25, Jl).pause()),
          (O.deltaX = O.deltaY = 0),
          (O._vx = zf(0, 50, !0)),
          (O._vy = zf(0, 50, !0)),
          (O.scrollX = $e),
          (O.scrollY = Nn),
          (O.isDragging = O.isGesturing = O.isPressed = !1),
          Kw(this),
          (O.enable = function (te) {
            return (
              O.isEnabled ||
                (Ft(hi ? Ve : a, "scroll", Uf),
                o.indexOf("scroll") >= 0 &&
                  Ft(hi ? Ve : a, "scroll", Jr, ui, Te),
                o.indexOf("wheel") >= 0 && Ft(a, "wheel", Qr, ui, Te),
                ((o.indexOf("touch") >= 0 && Vw) ||
                  o.indexOf("pointer") >= 0) &&
                  (Ft(a, rn[0], ts, ui, Te),
                  Ft(Ve, rn[2], oe),
                  Ft(Ve, rn[3], oe),
                  ke && Ft(a, "click", aa, !0, !0),
                  pe && Ft(a, "click", la),
                  I && Ft(Ve, "gesturestart", rs),
                  b && Ft(Ve, "gestureend", Xr),
                  V && Ft(a, hs + "enter", Ks),
                  Q && Ft(a, hs + "leave", Dn),
                  G && Ft(a, hs + "move", ns)),
                (O.isEnabled = !0),
                (O.isDragging = O.isGesturing = O.isPressed = he = Ut = !1),
                O._vx.reset(),
                O._vy.reset(),
                (ci = $e()),
                (es = Nn()),
                te && te.type && ts(te),
                se && se(O)),
              O
            );
          }),
          (O.disable = function () {
            O.isEnabled &&
              (So.filter(function (te) {
                return te !== O && Xa(te.target);
              }).length || zt(hi ? Ve : a, "scroll", Uf),
              O.isPressed &&
                (O._vx.reset(), O._vy.reset(), zt(A ? a : Ve, rn[1], di, !0)),
              zt(hi ? Ve : a, "scroll", Jr, Te),
              zt(a, "wheel", Qr, Te),
              zt(a, rn[0], ts, Te),
              zt(Ve, rn[2], oe),
              zt(Ve, rn[3], oe),
              zt(a, "click", aa, !0),
              zt(a, "click", la),
              zt(Ve, "gesturestart", rs),
              zt(Ve, "gestureend", Xr),
              zt(a, hs + "enter", Ks),
              zt(a, hs + "leave", Dn),
              zt(a, hs + "move", ns),
              (O.isEnabled = O.isPressed = O.isDragging = !1),
              St && St(O));
          }),
          (O.kill = O.revert =
            function () {
              O.disable();
              var te = So.indexOf(O);
              te >= 0 && So.splice(te, 1), Xn === O && (Xn = 0);
            }),
          So.push(O),
          A && Xa(a) && (Xn = O),
          O.enable(g);
      }),
      lT(t, [
        {
          key: "velocityX",
          get: function () {
            return this._vx.getVelocity();
          },
        },
        {
          key: "velocityY",
          get: function () {
            return this._vy.getVelocity();
          },
        },
      ]),
      t
    );
  })();
  Ye.version = "3.15.0";
  Ye.create = function (t) {
    return new Ye(t);
  };
  Ye.register = Jw;
  Ye.getAll = function () {
    return So.slice();
  };
  Ye.getById = function (t) {
    return So.filter(function (e) {
      return e.vars.id === t;
    })[0];
  };
  Gw() && yt.registerPlugin(Ye);
  /*!
   * ScrollTrigger 3.15.0
   * https://gsap.com
   *
   * @license Copyright 2008-2026, GreenSock. All rights reserved.
   * Subject to the terms at https://gsap.com/standard-license
   * @author: Jack Doyle, jack@greensock.com
   */ var U,
    no,
    ne,
    ge,
    yr,
    me,
    ym,
    Bc,
    Nl,
    Ja,
    Pa,
    wu,
    Pt,
    Sh,
    Ff,
    Ht,
    d0,
    f0,
    io,
    Qw,
    dd,
    Zw,
    Bt,
    Bf,
    ex,
    tx,
    gi,
    Wf,
    _m,
    Io,
    wm,
    Qa,
    Hf,
    fd,
    xu = 1,
    At = Date.now,
    pd = At(),
    qr = 0,
    Oa = 0,
    p0 = function (e, r, n) {
      var i = gr(e) && (e.substr(0, 6) === "clamp(" || e.indexOf("max") > -1);
      return (n["_" + r + "Clamp"] = i), i ? e.substr(6, e.length - 7) : e;
    },
    m0 = function (e, r) {
      return r && (!gr(e) || e.substr(0, 6) !== "clamp(")
        ? "clamp(" + e + ")"
        : e;
    },
    hT = function t() {
      return Oa && requestAnimationFrame(t);
    },
    g0 = function () {
      return (Sh = 1);
    },
    v0 = function () {
      return (Sh = 0);
    },
    _n = function (e) {
      return e;
    },
    Aa = function (e) {
      return Math.round(e * 1e5) / 1e5 || 0;
    },
    rx = function () {
      return typeof window < "u";
    },
    nx = function () {
      return U || (rx() && (U = window.gsap) && U.registerPlugin && U);
    },
    Ms = function (e) {
      return !!~ym.indexOf(e);
    },
    ix = function (e) {
      return (
        (e === "Height" ? wm : ne["inner" + e]) ||
        yr["client" + e] ||
        me["client" + e]
      );
    },
    sx = function (e) {
      return (
        Bi(e, "getBoundingClientRect") ||
        (Ms(e)
          ? function () {
              return (ic.width = ne.innerWidth), (ic.height = wm), ic;
            }
          : function () {
              return qn(e);
            })
      );
    },
    dT = function (e, r, n) {
      var i = n.d,
        s = n.d2,
        o = n.a;
      return (o = Bi(e, "getBoundingClientRect"))
        ? function () {
            return o()[i];
          }
        : function () {
            return (r ? ix(s) : e["client" + s]) || 0;
          };
    },
    fT = function (e, r) {
      return !r || ~Rn.indexOf(e)
        ? sx(e)
        : function () {
            return ic;
          };
    },
    En = function (e, r) {
      var n = r.s,
        i = r.d2,
        s = r.d,
        o = r.a;
      return Math.max(
        0,
        (n = "scroll" + i) && (o = Bi(e, n))
          ? o() - sx(e)()[s]
          : Ms(e)
            ? (yr[n] || me[n]) - ix(i)
            : e[n] - e["offset" + i],
      );
    },
    Su = function (e, r) {
      for (var n = 0; n < io.length; n += 3)
        (!r || ~r.indexOf(io[n + 1])) && e(io[n], io[n + 1], io[n + 2]);
    },
    gr = function (e) {
      return typeof e == "string";
    },
    It = function (e) {
      return typeof e == "function";
    },
    ja = function (e) {
      return typeof e == "number";
    },
    ds = function (e) {
      return typeof e == "object";
    },
    xa = function (e, r, n) {
      return e && e.progress(r ? 0 : 1) && n && e.pause();
    },
    Xs = function (e, r, n) {
      if (e.enabled) {
        var i = e._ctx
          ? e._ctx.add(function () {
              return r(e, n);
            })
          : r(e, n);
        i && i.totalTime && (e.callbackAnimation = i);
      }
    },
    Js = Math.abs,
    ox = "left",
    ax = "top",
    xm = "right",
    Sm = "bottom",
    Ps = "width",
    Os = "height",
    Za = "Right",
    el = "Left",
    tl = "Top",
    rl = "Bottom",
    Qe = "padding",
    Ur = "margin",
    Qo = "Width",
    km = "Height",
    rt = "px",
    zr = function (e) {
      return ne.getComputedStyle(
        e.nodeType === Node.DOCUMENT_NODE ? e.scrollingElement : e,
      );
    },
    pT = function (e) {
      var r = zr(e).position;
      e.style.position = r === "absolute" || r === "fixed" ? r : "relative";
    },
    y0 = function (e, r) {
      for (var n in r) n in e || (e[n] = r[n]);
      return e;
    },
    qn = function (e, r) {
      var n =
          r &&
          zr(e)[Ff] !== "matrix(1, 0, 0, 1, 0, 0)" &&
          U.to(e, {
            x: 0,
            y: 0,
            xPercent: 0,
            yPercent: 0,
            rotation: 0,
            rotationX: 0,
            rotationY: 0,
            scale: 1,
            skewX: 0,
            skewY: 0,
          }).progress(1),
        i = e.getBoundingClientRect
          ? e.getBoundingClientRect()
          : e.scrollingElement.getBoundingClientRect();
      return n && n.progress(0).kill(), i;
    },
    Wc = function (e, r) {
      var n = r.d2;
      return e["offset" + n] || e["client" + n] || 0;
    },
    lx = function (e) {
      var r = [],
        n = e.labels,
        i = e.duration(),
        s;
      for (s in n) r.push(n[s] / i);
      return r;
    },
    mT = function (e) {
      return function (r) {
        return U.utils.snap(lx(e), r);
      };
    },
    bm = function (e) {
      var r = U.utils.snap(e),
        n =
          Array.isArray(e) &&
          e.slice(0).sort(function (i, s) {
            return i - s;
          });
      return n
        ? function (i, s, o) {
            o === void 0 && (o = 0.001);
            var a;
            if (!s) return r(i);
            if (s > 0) {
              for (i -= o, a = 0; a < n.length; a++) if (n[a] >= i) return n[a];
              return n[a - 1];
            } else for (a = n.length, i += o; a--; ) if (n[a] <= i) return n[a];
            return n[0];
          }
        : function (i, s, o) {
            o === void 0 && (o = 0.001);
            var a = r(i);
            return !s || Math.abs(a - i) < o || a - i < 0 == s < 0
              ? a
              : r(s < 0 ? i - e : i + e);
          };
    },
    gT = function (e) {
      return function (r, n) {
        return bm(lx(e))(r, n.direction);
      };
    },
    ku = function (e, r, n, i) {
      return n.split(",").forEach(function (s) {
        return e(r, s, i);
      });
    },
    ct = function (e, r, n, i, s) {
      return e.addEventListener(r, n, { passive: !i, capture: !!s });
    },
    ut = function (e, r, n, i) {
      return e.removeEventListener(r, n, !!i);
    },
    bu = function (e, r, n) {
      (n = n && n.wheelHandler), n && (e(r, "wheel", n), e(r, "touchmove", n));
    },
    _0 = {
      startColor: "green",
      endColor: "red",
      indent: 0,
      fontSize: "16px",
      fontWeight: "normal",
    },
    Eu = { toggleActions: "play", anticipatePin: 0 },
    Hc = { top: 0, left: 0, center: 0.5, bottom: 1, right: 1 },
    ec = function (e, r) {
      if (gr(e)) {
        var n = e.indexOf("="),
          i = ~n ? +(e.charAt(n - 1) + 1) * parseFloat(e.substr(n + 1)) : 0;
        ~n && (e.indexOf("%") > n && (i *= r / 100), (e = e.substr(0, n - 1))),
          (e =
            i +
            (e in Hc
              ? Hc[e] * r
              : ~e.indexOf("%")
                ? (parseFloat(e) * r) / 100
                : parseFloat(e) || 0));
      }
      return e;
    },
    Tu = function (e, r, n, i, s, o, a, l) {
      var u = s.startColor,
        c = s.endColor,
        h = s.fontSize,
        d = s.indent,
        f = s.fontWeight,
        m = ge.createElement("div"),
        g = Ms(n) || Bi(n, "pinType") === "fixed",
        _ = e.indexOf("scroller") !== -1,
        v = g ? me : n.tagName === "IFRAME" ? n.contentDocument.body : n,
        p = e.indexOf("start") !== -1,
        y = p ? u : c,
        x =
          "border-color:" +
          y +
          ";font-size:" +
          h +
          ";color:" +
          y +
          ";font-weight:" +
          f +
          ";pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;";
      return (
        (x += "position:" + ((_ || l) && g ? "fixed;" : "absolute;")),
        (_ || l || !g) &&
          (x += (i === it ? xm : Sm) + ":" + (o + parseFloat(d)) + "px;"),
        a &&
          (x +=
            "box-sizing:border-box;text-align:left;width:" +
            a.offsetWidth +
            "px;"),
        (m._isStart = p),
        m.setAttribute("class", "gsap-marker-" + e + (r ? " marker-" + r : "")),
        (m.style.cssText = x),
        (m.innerText = r || r === 0 ? e + "-" + r : e),
        v.children[0] ? v.insertBefore(m, v.children[0]) : v.appendChild(m),
        (m._offset = m["offset" + i.op.d2]),
        tc(m, 0, i, p),
        m
      );
    },
    tc = function (e, r, n, i) {
      var s = { display: "block" },
        o = n[i ? "os2" : "p2"],
        a = n[i ? "p2" : "os2"];
      (e._isFlipped = i),
        (s[n.a + "Percent"] = i ? -100 : 0),
        (s[n.a] = i ? "1px" : 0),
        (s["border" + o + Qo] = 1),
        (s["border" + a + Qo] = 0),
        (s[n.p] = r + "px"),
        U.set(e, s);
    },
    re = [],
    Vf = {},
    Il,
    w0 = function () {
      return At() - qr > 34 && (Il || (Il = requestAnimationFrame(Qn)));
    },
    Qs = function () {
      (!Bt || !Bt.isPressed || Bt.startX > me.clientWidth) &&
        (ie.cache++,
        Bt ? Il || (Il = requestAnimationFrame(Qn)) : Qn(),
        qr || Us("scrollStart"),
        (qr = At()));
    },
    md = function () {
      (tx = ne.innerWidth), (ex = ne.innerHeight);
    },
    Na = function (e) {
      ie.cache++,
        (e === !0 ||
          (!Pt &&
            !Zw &&
            !ge.fullscreenElement &&
            !ge.webkitFullscreenElement &&
            (!Bf ||
              tx !== ne.innerWidth ||
              Math.abs(ne.innerHeight - ex) > ne.innerHeight * 0.25))) &&
          Bc.restart(!0);
    },
    $s = {},
    vT = [],
    ux = function t() {
      return ut(J, "scrollEnd", t) || _s(!0);
    },
    Us = function (e) {
      return (
        ($s[e] &&
          $s[e].map(function (r) {
            return r();
          })) ||
        vT
      );
    },
    pr = [],
    cx = function (e) {
      for (var r = 0; r < pr.length; r += 5)
        (!e || (pr[r + 4] && pr[r + 4].query === e)) &&
          ((pr[r].style.cssText = pr[r + 1]),
          pr[r].getBBox && pr[r].setAttribute("transform", pr[r + 2] || ""),
          (pr[r + 3].uncache = 1));
    },
    hx = function () {
      return ie.forEach(function (e) {
        return It(e) && ++e.cacheID && (e.rec = e());
      });
    },
    Em = function (e, r) {
      var n;
      for (Ht = 0; Ht < re.length; Ht++)
        (n = re[Ht]),
          n && (!r || n._ctx === r) && (e ? n.kill(1) : n.revert(!0, !0));
      (Qa = !0), r && cx(r), r || Us("revert");
    },
    dx = function (e, r) {
      ie.cache++,
        (r || !Vt) &&
          ie.forEach(function (n) {
            return It(n) && n.cacheID++ && (n.rec = 0);
          }),
        gr(e) && (ne.history.scrollRestoration = _m = e);
    },
    Vt,
    As = 0,
    x0,
    yT = function () {
      if (x0 !== As) {
        var e = (x0 = As);
        requestAnimationFrame(function () {
          return e === As && _s(!0);
        });
      }
    },
    fx = function () {
      me.appendChild(Io),
        (wm = (!Bt && Io.offsetHeight) || ne.innerHeight),
        me.removeChild(Io);
    },
    S0 = function (e) {
      return Nl(
        ".gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end",
      ).forEach(function (r) {
        return (r.style.display = e ? "none" : "block");
      });
    },
    _s = function (e, r) {
      if (
        ((yr = ge.documentElement),
        (me = ge.body),
        (ym = [ne, ge, yr, me]),
        qr && !e && !Qa)
      ) {
        ct(J, "scrollEnd", ux);
        return;
      }
      fx(), (Vt = J.isRefreshing = !0), Qa || hx();
      var n = Us("refreshInit");
      Qw && J.sort(),
        r || Em(),
        ie.forEach(function (i) {
          It(i) && (i.smooth && (i.target.style.scrollBehavior = "auto"), i(0));
        }),
        re.slice(0).forEach(function (i) {
          return i.refresh();
        }),
        (Qa = !1),
        re.forEach(function (i) {
          if (i._subPinOffset && i.pin) {
            var s = i.vars.horizontal ? "offsetWidth" : "offsetHeight",
              o = i.pin[s];
            i.revert(!0, 1), i.adjustPinSpacing(i.pin[s] - o), i.refresh();
          }
        }),
        (Hf = 1),
        S0(!0),
        re.forEach(function (i) {
          var s = En(i.scroller, i._dir),
            o = i.vars.end === "max" || (i._endClamp && i.end > s),
            a = i._startClamp && i.start >= s;
          (o || a) &&
            i.setPositions(
              a ? s - 1 : i.start,
              o ? Math.max(a ? s : i.start + 1, s) : i.end,
              !0,
            );
        }),
        S0(!1),
        (Hf = 0),
        n.forEach(function (i) {
          return i && i.render && i.render(-1);
        }),
        ie.forEach(function (i) {
          It(i) &&
            (i.smooth &&
              requestAnimationFrame(function () {
                return (i.target.style.scrollBehavior = "smooth");
              }),
            i.rec && i(i.rec));
        }),
        dx(_m, 1),
        Bc.pause(),
        As++,
        (Vt = 2),
        Qn(2),
        re.forEach(function (i) {
          return It(i.vars.onRefresh) && i.vars.onRefresh(i);
        }),
        (Vt = J.isRefreshing = !1),
        Us("refresh");
    },
    qf = 0,
    rc = 1,
    nl,
    Qn = function (e) {
      if (e === 2 || (!Vt && !Qa)) {
        (J.isUpdating = !0), nl && nl.update(0);
        var r = re.length,
          n = At(),
          i = n - pd >= 50,
          s = r && re[0].scroll();
        if (
          ((rc = qf > s ? -1 : 1),
          Vt || (qf = s),
          i &&
            (qr && !Sh && n - qr > 200 && ((qr = 0), Us("scrollEnd")),
            (Pa = pd),
            (pd = n)),
          rc < 0)
        ) {
          for (Ht = r; Ht-- > 0; ) re[Ht] && re[Ht].update(0, i);
          rc = 1;
        } else for (Ht = 0; Ht < r; Ht++) re[Ht] && re[Ht].update(0, i);
        J.isUpdating = !1;
      }
      Il = 0;
    },
    Kf = [
      ox,
      ax,
      Sm,
      xm,
      Ur + rl,
      Ur + Za,
      Ur + tl,
      Ur + el,
      "display",
      "flexShrink",
      "float",
      "zIndex",
      "gridColumnStart",
      "gridColumnEnd",
      "gridRowStart",
      "gridRowEnd",
      "gridArea",
      "justifySelf",
      "alignSelf",
      "placeSelf",
      "order",
    ],
    nc = Kf.concat([
      Ps,
      Os,
      "boxSizing",
      "max" + Qo,
      "max" + km,
      "position",
      Ur,
      Qe,
      Qe + tl,
      Qe + Za,
      Qe + rl,
      Qe + el,
    ]),
    _T = function (e, r, n) {
      Lo(n);
      var i = e._gsap;
      if (i.spacerIsNative) Lo(i.spacerState);
      else if (e._gsap.swappedIn) {
        var s = r.parentNode;
        s && (s.insertBefore(e, r), s.removeChild(r));
      }
      e._gsap.swappedIn = !1;
    },
    gd = function (e, r, n, i) {
      if (!e._gsap.swappedIn) {
        for (var s = Kf.length, o = r.style, a = e.style, l; s--; )
          (l = Kf[s]), (o[l] = n[l]);
        (o.position = n.position === "absolute" ? "absolute" : "relative"),
          n.display === "inline" && (o.display = "inline-block"),
          (a[Sm] = a[xm] = "auto"),
          (o.flexBasis = n.flexBasis || "auto"),
          (o.overflow = "visible"),
          (o.boxSizing = "border-box"),
          (o[Ps] = Wc(e, qt) + rt),
          (o[Os] = Wc(e, it) + rt),
          (o[Qe] = a[Ur] = a[ax] = a[ox] = "0"),
          Lo(i),
          (a[Ps] = a["max" + Qo] = n[Ps]),
          (a[Os] = a["max" + km] = n[Os]),
          (a[Qe] = n[Qe]),
          e.parentNode !== r &&
            (e.parentNode.insertBefore(r, e), r.appendChild(e)),
          (e._gsap.swappedIn = !0);
      }
    },
    wT = /([A-Z])/g,
    Lo = function (e) {
      if (e) {
        var r = e.t.style,
          n = e.length,
          i = 0,
          s,
          o;
        for ((e.t._gsap || U.core.getCache(e.t)).uncache = 1; i < n; i += 2)
          (o = e[i + 1]),
            (s = e[i]),
            o
              ? (r[s] = o)
              : r[s] && r.removeProperty(s.replace(wT, "-$1").toLowerCase());
      }
    },
    Cu = function (e) {
      for (var r = nc.length, n = e.style, i = [], s = 0; s < r; s++)
        i.push(nc[s], n[nc[s]]);
      return (i.t = e), i;
    },
    xT = function (e, r, n) {
      for (var i = [], s = e.length, o = n ? 8 : 0, a; o < s; o += 2)
        (a = e[o]), i.push(a, a in r ? r[a] : e[o + 1]);
      return (i.t = e.t), i;
    },
    ic = { left: 0, top: 0 },
    k0 = function (e, r, n, i, s, o, a, l, u, c, h, d, f, m) {
      It(e) && (e = e(l)),
        gr(e) &&
          e.substr(0, 3) === "max" &&
          (e = d + (e.charAt(4) === "=" ? ec("0" + e.substr(3), n) : 0));
      var g = f ? f.time() : 0,
        _,
        v,
        p;
      if ((f && f.seek(0), isNaN(e) || (e = +e), ja(e)))
        f &&
          (e = U.utils.mapRange(
            f.scrollTrigger.start,
            f.scrollTrigger.end,
            0,
            d,
            e,
          )),
          a && tc(a, n, i, !0);
      else {
        It(r) && (r = r(l));
        var y = (e || "0").split(" "),
          x,
          S,
          E,
          k;
        (p = Qt(r, l) || me),
          (x = qn(p) || {}),
          (!x || (!x.left && !x.top)) &&
            zr(p).display === "none" &&
            ((k = p.style.display),
            (p.style.display = "block"),
            (x = qn(p)),
            k ? (p.style.display = k) : p.style.removeProperty("display")),
          (S = ec(y[0], x[i.d])),
          (E = ec(y[1] || "0", n)),
          (e = x[i.p] - u[i.p] - c + S + s - E),
          a && tc(a, E, i, n - E < 20 || (a._isStart && E > 20)),
          (n -= n - E);
      }
      if ((m && ((l[m] = e || -0.001), e < 0 && (e = 0)), o)) {
        var C = e + n,
          P = o._isStart;
        (_ = "scroll" + i.d2),
          tc(
            o,
            C,
            i,
            (P && C > 20) ||
              (!P && (h ? Math.max(me[_], yr[_]) : o.parentNode[_]) <= C + 1),
          ),
          h &&
            ((u = qn(a)),
            h && (o.style[i.op.p] = u[i.op.p] - i.op.m - o._offset + rt));
      }
      return (
        f &&
          p &&
          ((_ = qn(p)),
          f.seek(d),
          (v = qn(p)),
          (f._caScrollDist = _[i.p] - v[i.p]),
          (e = (e / f._caScrollDist) * d)),
        f && f.seek(g),
        f ? e : Math.round(e)
      );
    },
    ST = /(webkit|moz|length|cssText|inset)/i,
    b0 = function (e, r, n, i) {
      if (e.parentNode !== r) {
        var s = e.style,
          o,
          a;
        if (r === me) {
          (e._stOrig = s.cssText), (a = zr(e));
          for (o in a)
            !+o &&
              !ST.test(o) &&
              a[o] &&
              typeof s[o] == "string" &&
              o !== "0" &&
              (s[o] = a[o]);
          (s.top = n), (s.left = i);
        } else s.cssText = e._stOrig;
        (U.core.getCache(e).uncache = 1), r.appendChild(e);
      }
    },
    px = function (e, r, n) {
      var i = r,
        s = i;
      return function (o) {
        var a = Math.round(e());
        return (
          a !== i &&
            a !== s &&
            Math.abs(a - i) > 3 &&
            Math.abs(a - s) > 3 &&
            ((o = a), n && n()),
          (s = i),
          (i = Math.round(o)),
          i
        );
      };
    },
    Ru = function (e, r, n) {
      var i = {};
      (i[r.p] = "+=" + n), U.set(e, i);
    },
    E0 = function (e, r) {
      var n = Gi(e, r),
        i = "_scroll" + r.p2,
        s = function o(a, l, u, c, h) {
          var d = o.tween,
            f = l.onComplete,
            m = {};
          u = u || n();
          var g = px(n, u, function () {
            d.kill(), (o.tween = 0);
          });
          return (
            (h = (c && h) || 0),
            (c = c || a - u),
            d && d.kill(),
            (l[i] = a),
            (l.inherit = !1),
            (l.modifiers = m),
            (m[i] = function () {
              return g(u + c * d.ratio + h * d.ratio * d.ratio);
            }),
            (l.onUpdate = function () {
              ie.cache++, o.tween && Qn();
            }),
            (l.onComplete = function () {
              (o.tween = 0), f && f.call(d);
            }),
            (d = o.tween = U.to(e, l)),
            d
          );
        };
      return (
        (e[i] = n),
        (n.wheelHandler = function () {
          return s.tween && s.tween.kill() && (s.tween = 0);
        }),
        ct(e, "wheel", n.wheelHandler),
        J.isTouch && ct(e, "touchmove", n.wheelHandler),
        s
      );
    },
    J = (function () {
      function t(r, n) {
        no ||
          t.register(U) ||
          console.warn("Please gsap.registerPlugin(ScrollTrigger)"),
          Wf(this),
          this.init(r, n);
      }
      var e = t.prototype;
      return (
        (e.init = function (n, i) {
          if (
            ((this.progress = this.start = 0),
            this.vars && this.kill(!0, !0),
            !Oa)
          ) {
            this.update = this.refresh = this.kill = _n;
            return;
          }
          n = y0(gr(n) || ja(n) || n.nodeType ? { trigger: n } : n, Eu);
          var s = n,
            o = s.onUpdate,
            a = s.toggleClass,
            l = s.id,
            u = s.onToggle,
            c = s.onRefresh,
            h = s.scrub,
            d = s.trigger,
            f = s.pin,
            m = s.pinSpacing,
            g = s.invalidateOnRefresh,
            _ = s.anticipatePin,
            v = s.onScrubComplete,
            p = s.onSnapComplete,
            y = s.once,
            x = s.snap,
            S = s.pinReparent,
            E = s.pinSpacer,
            k = s.containerAnimation,
            C = s.fastScrollEnd,
            P = s.preventOverlaps,
            R =
              n.horizontal || (n.containerAnimation && n.horizontal !== !1)
                ? qt
                : it,
            F = !h && h !== 0,
            N = Qt(n.scroller || ne),
            B = U.core.getCache(N),
            V = Ms(N),
            Q =
              ("pinType" in n
                ? n.pinType
                : Bi(N, "pinType") || (V && "fixed")) === "fixed",
            G = [n.onEnter, n.onLeave, n.onEnterBack, n.onLeaveBack],
            H = F && n.toggleActions.split(" "),
            A = "markers" in n ? n.markers : Eu.markers,
            I = V ? 0 : parseFloat(zr(N)["border" + R.p2 + Qo]) || 0,
            b = this,
            Y =
              n.onRefreshInit &&
              function () {
                return n.onRefreshInit(b);
              },
            se = dT(N, V, R),
            St = fT(N, V),
            pe = 0,
            We = 0,
            Te = 0,
            ke = Gi(N, R),
            Mt,
            kt,
            li,
            $t,
            Ut,
            he,
            He,
            Xt,
            hr,
            O,
            dr,
            jn,
            ui,
            $e,
            Nn,
            ci,
            es,
            ot,
            hi,
            Ve,
            Yr,
            Nr,
            In,
            aa,
            Xe,
            Jl,
            Ln,
            Vs,
            qs,
            di,
            ts,
            oe,
            rs,
            Xr,
            Jr,
            Qr,
            ns,
            Ks,
            Dn;
          if (
            ((b._startClamp = b._endClamp = !1),
            (b._dir = R),
            (_ *= 45),
            (b.scroller = N),
            (b.scroll = k ? k.time.bind(k) : ke),
            ($t = ke()),
            (b.vars = n),
            (i = i || n.animation),
            "refreshPriority" in n &&
              ((Qw = 1), n.refreshPriority === -9999 && (nl = b)),
            (B.tweenScroll = B.tweenScroll || {
              top: E0(N, it),
              left: E0(N, qt),
            }),
            (b.tweenTo = Mt = B.tweenScroll[R.p]),
            (b.scrubDuration = function (D) {
              (rs = ja(D) && D),
                rs
                  ? oe
                    ? oe.duration(D)
                    : (oe = U.to(i, {
                        ease: "expo",
                        totalProgress: "+=0",
                        inherit: !1,
                        duration: rs,
                        paused: !0,
                        onComplete: function () {
                          return v && v(b);
                        },
                      }))
                  : (oe && oe.progress(1).kill(), (oe = 0));
            }),
            i &&
              ((i.vars.lazy = !1),
              (i._initted && !b.isReverted) ||
                (i.vars.immediateRender !== !1 &&
                  n.immediateRender !== !1 &&
                  i.duration() &&
                  i.render(0, !0, !0)),
              (b.animation = i.pause()),
              (i.scrollTrigger = b),
              b.scrubDuration(h),
              (di = 0),
              l || (l = i.vars.id)),
            x &&
              ((!ds(x) || x.push) && (x = { snapTo: x }),
              "scrollBehavior" in me.style &&
                U.set(V ? [me, yr] : N, { scrollBehavior: "auto" }),
              ie.forEach(function (D) {
                return (
                  It(D) &&
                  D.target === (V ? ge.scrollingElement || yr : N) &&
                  (D.smooth = !1)
                );
              }),
              (li = It(x.snapTo)
                ? x.snapTo
                : x.snapTo === "labels"
                  ? mT(i)
                  : x.snapTo === "labelsDirectional"
                    ? gT(i)
                    : x.directional !== !1
                      ? function (D, Z) {
                          return bm(x.snapTo)(
                            D,
                            At() - We < 500 ? 0 : Z.direction,
                          );
                        }
                      : U.utils.snap(x.snapTo)),
              (Xr = x.duration || { min: 0.1, max: 2 }),
              (Xr = ds(Xr) ? Ja(Xr.min, Xr.max) : Ja(Xr, Xr)),
              (Jr = U.delayedCall(x.delay || rs / 2 || 0.1, function () {
                var D = ke(),
                  Z = At() - We < 500,
                  K = Mt.tween;
                if (
                  (Z || Math.abs(b.getVelocity()) < 10) &&
                  !K &&
                  !Sh &&
                  pe !== D
                ) {
                  var ee = (D - he) / $e,
                    at = i && !F ? i.totalProgress() : ee,
                    le = Z ? 0 : ((at - ts) / (At() - Pa)) * 1e3 || 0,
                    qe = U.utils.clamp(-ee, 1 - ee, (Js(le / 2) * le) / 0.185),
                    bt = ee + (x.inertia === !1 ? 0 : qe),
                    Ue,
                    Ce,
                    ye = x,
                    Zr = ye.onStart,
                    Oe = ye.onInterrupt,
                    fr = ye.onComplete;
                  if (
                    ((Ue = li(bt, b)),
                    ja(Ue) || (Ue = bt),
                    (Ce = Math.max(0, Math.round(he + Ue * $e))),
                    D <= He && D >= he && Ce !== D)
                  ) {
                    if (K && !K._initted && K.data <= Js(Ce - D)) return;
                    x.inertia === !1 && (qe = Ue - ee),
                      Mt(
                        Ce,
                        {
                          duration: Xr(
                            Js(
                              (Math.max(Js(bt - at), Js(Ue - at)) * 0.185) /
                                le /
                                0.05 || 0,
                            ),
                          ),
                          ease: x.ease || "power3",
                          data: Js(Ce - D),
                          onInterrupt: function () {
                            return Jr.restart(!0) && Oe && Xs(b, Oe);
                          },
                          onComplete: function () {
                            b.update(),
                              (pe = ke()),
                              i &&
                                !F &&
                                (oe
                                  ? oe.resetTo(
                                      "totalProgress",
                                      Ue,
                                      i._tTime / i._tDur,
                                    )
                                  : i.progress(Ue)),
                              (di = ts =
                                i && !F ? i.totalProgress() : b.progress),
                              p && p(b),
                              fr && Xs(b, fr);
                          },
                        },
                        D,
                        qe * $e,
                        Ce - D - qe * $e,
                      ),
                      Zr && Xs(b, Zr, Mt.tween);
                  }
                } else b.isActive && pe !== D && Jr.restart(!0);
              }).pause())),
            l && (Vf[l] = b),
            (d = b.trigger = Qt(d || (f !== !0 && f))),
            (Dn = d && d._gsap && d._gsap.stRevert),
            Dn && (Dn = Dn(b)),
            (f = f === !0 ? d : Qt(f)),
            gr(a) && (a = { targets: d, className: a }),
            f &&
              (m === !1 ||
                m === Ur ||
                (m =
                  !m &&
                  f.parentNode &&
                  f.parentNode.style &&
                  zr(f.parentNode).display === "flex"
                    ? !1
                    : Qe),
              (b.pin = f),
              (kt = U.core.getCache(f)),
              kt.spacer
                ? (Nn = kt.pinState)
                : (E &&
                    ((E = Qt(E)),
                    E && !E.nodeType && (E = E.current || E.nativeElement),
                    (kt.spacerIsNative = !!E),
                    E && (kt.spacerState = Cu(E))),
                  (kt.spacer = ot = E || ge.createElement("div")),
                  ot.classList.add("pin-spacer"),
                  l && ot.classList.add("pin-spacer-" + l),
                  (kt.pinState = Nn = Cu(f))),
              n.force3D !== !1 && U.set(f, { force3D: !0 }),
              (b.spacer = ot = kt.spacer),
              (qs = zr(f)),
              (aa = qs[m + R.os2]),
              (Ve = U.getProperty(f)),
              (Yr = U.quickSetter(f, R.a, rt)),
              gd(f, ot, qs),
              (es = Cu(f))),
            A)
          ) {
            (jn = ds(A) ? y0(A, _0) : _0),
              (O = Tu("scroller-start", l, N, R, jn, 0)),
              (dr = Tu("scroller-end", l, N, R, jn, 0, O)),
              (hi = O["offset" + R.op.d2]);
            var la = Qt(Bi(N, "content") || N);
            (Xt = this.markerStart = Tu("start", l, la, R, jn, hi, 0, k)),
              (hr = this.markerEnd = Tu("end", l, la, R, jn, hi, 0, k)),
              k && (Ks = U.quickSetter([Xt, hr], R.a, rt)),
              !Q &&
                !(Rn.length && Bi(N, "fixedMarkers") === !0) &&
                (pT(V ? me : N),
                U.set([O, dr], { force3D: !0 }),
                (Jl = U.quickSetter(O, R.a, rt)),
                (Vs = U.quickSetter(dr, R.a, rt)));
          }
          if (k) {
            var te = k.vars.onUpdate,
              X = k.vars.onUpdateParams;
            k.eventCallback("onUpdate", function () {
              b.update(0, 0, 1), te && te.apply(k, X || []);
            });
          }
          if (
            ((b.previous = function () {
              return re[re.indexOf(b) - 1];
            }),
            (b.next = function () {
              return re[re.indexOf(b) + 1];
            }),
            (b.revert = function (D, Z) {
              if (!Z) return b.kill(!0);
              var K = D !== !1 || !b.enabled,
                ee = Pt;
              K !== b.isReverted &&
                (K &&
                  ((Qr = Math.max(ke(), b.scroll.rec || 0)),
                  (Te = b.progress),
                  (ns = i && i.progress())),
                Xt &&
                  [Xt, hr, O, dr].forEach(function (at) {
                    return (at.style.display = K ? "none" : "block");
                  }),
                K && ((Pt = b), b.update(K)),
                f &&
                  (!S || !b.isActive) &&
                  (K ? _T(f, ot, Nn) : gd(f, ot, zr(f), Xe)),
                K || b.update(K),
                (Pt = ee),
                (b.isReverted = K));
            }),
            (b.refresh = function (D, Z, K, ee) {
              if (!((Pt || !b.enabled) && !Z)) {
                if (f && D && qr) {
                  ct(t, "scrollEnd", ux);
                  return;
                }
                !Vt && Y && Y(b),
                  (Pt = b),
                  Mt.tween && !K && (Mt.tween.kill(), (Mt.tween = 0)),
                  oe && oe.pause(),
                  g &&
                    i &&
                    (i.revert({ kill: !1 }).invalidate(),
                    i.getChildren
                      ? i.getChildren(!0, !0, !1).forEach(function (fi) {
                          return (
                            fi.vars.immediateRender && fi.render(0, !0, !0)
                          );
                        })
                      : i.vars.immediateRender && i.render(0, !0, !0)),
                  b.isReverted || b.revert(!0, !0),
                  (b._subPinOffset = !1);
                var at = se(),
                  le = St(),
                  qe = k ? k.duration() : En(N, R),
                  bt = $e <= 0.01 || !$e,
                  Ue = 0,
                  Ce = ee || 0,
                  ye = ds(K) ? K.end : n.end,
                  Zr = n.endTrigger || d,
                  Oe = ds(K)
                    ? K.start
                    : n.start ||
                      (n.start === 0 || !d ? 0 : f ? "0 0" : "0 100%"),
                  fr = (b.pinnedContainer =
                    n.pinnedContainer && Qt(n.pinnedContainer, b)),
                  fn = (d && Math.max(0, re.indexOf(b))) || 0,
                  pt = fn,
                  mt,
                  Et,
                  is,
                  Ql,
                  Tt,
                  tt,
                  pn,
                  Oh,
                  Rm,
                  ua,
                  mn,
                  ca,
                  Zl;
                for (
                  A &&
                  ds(K) &&
                  ((ca = U.getProperty(O, R.p)), (Zl = U.getProperty(dr, R.p)));
                  pt-- > 0;

                )
                  (tt = re[pt]),
                    tt.end || tt.refresh(0, 1) || (Pt = b),
                    (pn = tt.pin),
                    pn &&
                      (pn === d || pn === f || pn === fr) &&
                      !tt.isReverted &&
                      (ua || (ua = []), ua.unshift(tt), tt.revert(!0, !0)),
                    tt !== re[pt] && (fn--, pt--);
                for (
                  It(Oe) && (Oe = Oe(b)),
                    Oe = p0(Oe, "start", b),
                    he =
                      k0(
                        Oe,
                        d,
                        at,
                        R,
                        ke(),
                        Xt,
                        O,
                        b,
                        le,
                        I,
                        Q,
                        qe,
                        k,
                        b._startClamp && "_startClamp",
                      ) || (f ? -0.001 : 0),
                    It(ye) && (ye = ye(b)),
                    gr(ye) &&
                      !ye.indexOf("+=") &&
                      (~ye.indexOf(" ")
                        ? (ye = (gr(Oe) ? Oe.split(" ")[0] : "") + ye)
                        : ((Ue = ec(ye.substr(2), at)),
                          (ye = gr(Oe)
                            ? Oe
                            : (k
                                ? U.utils.mapRange(
                                    0,
                                    k.duration(),
                                    k.scrollTrigger.start,
                                    k.scrollTrigger.end,
                                    he,
                                  )
                                : he) + Ue),
                          (Zr = d))),
                    ye = p0(ye, "end", b),
                    He =
                      Math.max(
                        he,
                        k0(
                          ye || (Zr ? "100% 0" : qe),
                          Zr,
                          at,
                          R,
                          ke() + Ue,
                          hr,
                          dr,
                          b,
                          le,
                          I,
                          Q,
                          qe,
                          k,
                          b._endClamp && "_endClamp",
                        ),
                      ) || -0.001,
                    Ue = 0,
                    pt = fn;
                  pt--;

                )
                  (tt = re[pt] || {}),
                    (pn = tt.pin),
                    pn &&
                      tt.start - tt._pinPush <= he &&
                      !k &&
                      tt.end > 0 &&
                      ((mt =
                        tt.end -
                        (b._startClamp ? Math.max(0, tt.start) : tt.start)),
                      ((pn === d && tt.start - tt._pinPush < he) ||
                        pn === fr) &&
                        isNaN(Oe) &&
                        (Ue += mt * (1 - tt.progress)),
                      pn === f && (Ce += mt));
                if (
                  ((he += Ue),
                  (He += Ue),
                  b._startClamp && (b._startClamp += Ue),
                  b._endClamp &&
                    !Vt &&
                    ((b._endClamp = He || -0.001),
                    (He = Math.min(He, En(N, R)))),
                  ($e = He - he || ((he -= 0.01) && 0.001)),
                  bt &&
                    (Te = U.utils.clamp(0, 1, U.utils.normalize(he, He, Qr))),
                  (b._pinPush = Ce),
                  Xt &&
                    Ue &&
                    ((mt = {}),
                    (mt[R.a] = "+=" + Ue),
                    fr && (mt[R.p] = "-=" + ke()),
                    U.set([Xt, hr], mt)),
                  f && !(Hf && b.end >= En(N, R)))
                )
                  (mt = zr(f)),
                    (Ql = R === it),
                    (is = ke()),
                    (Nr = parseFloat(Ve(R.a)) + Ce),
                    !qe &&
                      He > 1 &&
                      ((mn = (V ? ge.scrollingElement || yr : N).style),
                      (mn = {
                        style: mn,
                        value: mn["overflow" + R.a.toUpperCase()],
                      }),
                      V &&
                        zr(me)["overflow" + R.a.toUpperCase()] !== "scroll" &&
                        (mn.style["overflow" + R.a.toUpperCase()] = "scroll")),
                    gd(f, ot, mt),
                    (es = Cu(f)),
                    (Et = qn(f, !0)),
                    (Oh = Q && Gi(N, Ql ? qt : it)()),
                    m
                      ? ((Xe = [m + R.os2, $e + Ce + rt]),
                        (Xe.t = ot),
                        (pt = m === Qe ? Wc(f, R) + $e + Ce : 0),
                        pt &&
                          (Xe.push(R.d, pt + rt),
                          ot.style.flexBasis !== "auto" &&
                            (ot.style.flexBasis = pt + rt)),
                        Lo(Xe),
                        fr &&
                          re.forEach(function (fi) {
                            fi.pin === fr &&
                              fi.vars.pinSpacing !== !1 &&
                              (fi._subPinOffset = !0);
                          }),
                        Q && ke(Qr))
                      : ((pt = Wc(f, R)),
                        pt &&
                          ot.style.flexBasis !== "auto" &&
                          (ot.style.flexBasis = pt + rt)),
                    Q &&
                      ((Tt = {
                        top: Et.top + (Ql ? is - he : Oh) + rt,
                        left: Et.left + (Ql ? Oh : is - he) + rt,
                        boxSizing: "border-box",
                        position: "fixed",
                      }),
                      (Tt[Ps] = Tt["max" + Qo] = Math.ceil(Et.width) + rt),
                      (Tt[Os] = Tt["max" + km] = Math.ceil(Et.height) + rt),
                      (Tt[Ur] =
                        Tt[Ur + tl] =
                        Tt[Ur + Za] =
                        Tt[Ur + rl] =
                        Tt[Ur + el] =
                          "0"),
                      (Tt[Qe] = mt[Qe]),
                      (Tt[Qe + tl] = mt[Qe + tl]),
                      (Tt[Qe + Za] = mt[Qe + Za]),
                      (Tt[Qe + rl] = mt[Qe + rl]),
                      (Tt[Qe + el] = mt[Qe + el]),
                      (ci = xT(Nn, Tt, S)),
                      Vt && ke(0)),
                    i
                      ? ((Rm = i._initted),
                        dd(1),
                        i.render(i.duration(), !0, !0),
                        (In = Ve(R.a) - Nr + $e + Ce),
                        (Ln = Math.abs($e - In) > 1),
                        Q && Ln && ci.splice(ci.length - 2, 2),
                        i.render(0, !0, !0),
                        Rm || i.invalidate(!0),
                        i.parent || i.totalTime(i.totalTime()),
                        dd(0))
                      : (In = $e),
                    mn &&
                      (mn.value
                        ? (mn.style["overflow" + R.a.toUpperCase()] = mn.value)
                        : mn.style.removeProperty("overflow-" + R.a));
                else if (d && ke() && !k)
                  for (Et = d.parentNode; Et && Et !== me; )
                    Et._pinOffset &&
                      ((he -= Et._pinOffset), (He -= Et._pinOffset)),
                      (Et = Et.parentNode);
                ua &&
                  ua.forEach(function (fi) {
                    return fi.revert(!1, !0);
                  }),
                  (b.start = he),
                  (b.end = He),
                  ($t = Ut = Vt ? Qr : ke()),
                  !k && !Vt && ($t < Qr && ke(Qr), (b.scroll.rec = 0)),
                  b.revert(!1, !0),
                  (We = At()),
                  Jr && ((pe = -1), Jr.restart(!0)),
                  (Pt = 0),
                  i &&
                    F &&
                    (i._initted || ns) &&
                    i.progress() !== ns &&
                    i.progress(ns || 0, !0).render(i.time(), !0, !0),
                  (bt || Te !== b.progress || k || g || (i && !i._initted)) &&
                    (i &&
                      !F &&
                      (i._initted || Te || i.vars.immediateRender !== !1) &&
                      i.totalProgress(
                        k && he < -0.001 && !Te
                          ? U.utils.normalize(he, He, 0)
                          : Te,
                        !0,
                      ),
                    (b.progress = bt || ($t - he) / $e === Te ? 0 : Te)),
                  f && m && (ot._pinOffset = Math.round(b.progress * In)),
                  oe && oe.invalidate(),
                  isNaN(ca) ||
                    ((ca -= U.getProperty(O, R.p)),
                    (Zl -= U.getProperty(dr, R.p)),
                    Ru(O, R, ca),
                    Ru(Xt, R, ca - (ee || 0)),
                    Ru(dr, R, Zl),
                    Ru(hr, R, Zl - (ee || 0))),
                  bt && !Vt && b.update(),
                  c && !Vt && !ui && ((ui = !0), c(b), (ui = !1));
              }
            }),
            (b.getVelocity = function () {
              return ((ke() - Ut) / (At() - Pa)) * 1e3 || 0;
            }),
            (b.endAnimation = function () {
              xa(b.callbackAnimation),
                i &&
                  (oe
                    ? oe.progress(1)
                    : i.paused()
                      ? F || xa(i, b.direction < 0, 1)
                      : xa(i, i.reversed()));
            }),
            (b.labelToScroll = function (D) {
              return (
                (i &&
                  i.labels &&
                  (he || b.refresh() || he) +
                    (i.labels[D] / i.duration()) * $e) ||
                0
              );
            }),
            (b.getTrailing = function (D) {
              var Z = re.indexOf(b),
                K =
                  b.direction > 0 ? re.slice(0, Z).reverse() : re.slice(Z + 1);
              return (
                gr(D)
                  ? K.filter(function (ee) {
                      return ee.vars.preventOverlaps === D;
                    })
                  : K
              ).filter(function (ee) {
                return b.direction > 0 ? ee.end <= he : ee.start >= He;
              });
            }),
            (b.update = function (D, Z, K) {
              if (!(k && !K && !D)) {
                var ee = Vt === !0 ? Qr : b.scroll(),
                  at = D ? 0 : (ee - he) / $e,
                  le = at < 0 ? 0 : at > 1 ? 1 : at || 0,
                  qe = b.progress,
                  bt,
                  Ue,
                  Ce,
                  ye,
                  Zr,
                  Oe,
                  fr,
                  fn;
                if (
                  (Z &&
                    ((Ut = $t),
                    ($t = k ? ke() : ee),
                    x && ((ts = di), (di = i && !F ? i.totalProgress() : le))),
                  _ &&
                    f &&
                    !Pt &&
                    !xu &&
                    qr &&
                    (!le && he < ee + ((ee - Ut) / (At() - Pa)) * _
                      ? (le = 1e-4)
                      : le === 1 &&
                        He > ee + ((ee - Ut) / (At() - Pa)) * _ &&
                        (le = 0.9999)),
                  le !== qe && b.enabled)
                ) {
                  if (
                    ((bt = b.isActive = !!le && le < 1),
                    (Ue = !!qe && qe < 1),
                    (Oe = bt !== Ue),
                    (Zr = Oe || !!le != !!qe),
                    (b.direction = le > qe ? 1 : -1),
                    (b.progress = le),
                    Zr &&
                      !Pt &&
                      ((Ce = le && !qe ? 0 : le === 1 ? 1 : qe === 1 ? 2 : 3),
                      F &&
                        ((ye =
                          (!Oe && H[Ce + 1] !== "none" && H[Ce + 1]) || H[Ce]),
                        (fn =
                          i &&
                          (ye === "complete" || ye === "reset" || ye in i)))),
                    P &&
                      (Oe || fn) &&
                      (fn || h || !i) &&
                      (It(P)
                        ? P(b)
                        : b.getTrailing(P).forEach(function (is) {
                            return is.endAnimation();
                          })),
                    F ||
                      (oe && !Pt && !xu
                        ? (oe._dp._time - oe._start !== oe._time &&
                            oe.render(oe._dp._time - oe._start),
                          oe.resetTo
                            ? oe.resetTo(
                                "totalProgress",
                                le,
                                i._tTime / i._tDur,
                              )
                            : ((oe.vars.totalProgress = le),
                              oe.invalidate().restart()))
                        : i && i.totalProgress(le, !!(Pt && (We || D)))),
                    f)
                  ) {
                    if ((D && m && (ot.style[m + R.os2] = aa), !Q))
                      Yr(Aa(Nr + In * le));
                    else if (Zr) {
                      if (
                        ((fr =
                          !D && le > qe && He + 1 > ee && ee + 1 >= En(N, R)),
                        S)
                      )
                        if (!D && (bt || fr)) {
                          var pt = qn(f, !0),
                            mt = ee - he;
                          b0(
                            f,
                            me,
                            pt.top + (R === it ? mt : 0) + rt,
                            pt.left + (R === it ? 0 : mt) + rt,
                          );
                        } else b0(f, ot);
                      Lo(bt || fr ? ci : es),
                        (Ln && le < 1 && bt) ||
                          Yr(Nr + (le === 1 && !fr ? In : 0));
                    }
                  }
                  x && !Mt.tween && !Pt && !xu && Jr.restart(!0),
                    a &&
                      (Oe || (y && le && (le < 1 || !fd))) &&
                      Nl(a.targets).forEach(function (is) {
                        return is.classList[bt || y ? "add" : "remove"](
                          a.className,
                        );
                      }),
                    o && !F && !D && o(b),
                    Zr && !Pt
                      ? (F &&
                          (fn &&
                            (ye === "complete"
                              ? i.pause().totalProgress(1)
                              : ye === "reset"
                                ? i.restart(!0).pause()
                                : ye === "restart"
                                  ? i.restart(!0)
                                  : i[ye]()),
                          o && o(b)),
                        (Oe || !fd) &&
                          (u && Oe && Xs(b, u),
                          G[Ce] && Xs(b, G[Ce]),
                          y && (le === 1 ? b.kill(!1, 1) : (G[Ce] = 0)),
                          Oe ||
                            ((Ce = le === 1 ? 1 : 3), G[Ce] && Xs(b, G[Ce]))),
                        C &&
                          !bt &&
                          Math.abs(b.getVelocity()) > (ja(C) ? C : 2500) &&
                          (xa(b.callbackAnimation),
                          oe
                            ? oe.progress(1)
                            : xa(i, ye === "reverse" ? 1 : !le, 1)))
                      : F && o && !Pt && o(b);
                }
                if (Vs) {
                  var Et = k
                    ? (ee / k.duration()) * (k._caScrollDist || 0)
                    : ee;
                  Jl(Et + (O._isFlipped ? 1 : 0)), Vs(Et);
                }
                Ks && Ks((-ee / k.duration()) * (k._caScrollDist || 0));
              }
            }),
            (b.enable = function (D, Z) {
              b.enabled ||
                ((b.enabled = !0),
                ct(N, "resize", Na),
                V || ct(N, "scroll", Qs),
                Y && ct(t, "refreshInit", Y),
                D !== !1 && ((b.progress = Te = 0), ($t = Ut = pe = ke())),
                Z !== !1 && b.refresh());
            }),
            (b.getTween = function (D) {
              return D && Mt ? Mt.tween : oe;
            }),
            (b.setPositions = function (D, Z, K, ee) {
              if (k) {
                var at = k.scrollTrigger,
                  le = k.duration(),
                  qe = at.end - at.start;
                (D = at.start + (qe * D) / le), (Z = at.start + (qe * Z) / le);
              }
              b.refresh(
                !1,
                !1,
                {
                  start: m0(D, K && !!b._startClamp),
                  end: m0(Z, K && !!b._endClamp),
                },
                ee,
              ),
                b.update();
            }),
            (b.adjustPinSpacing = function (D) {
              if (Xe && D) {
                var Z = Xe.indexOf(R.d) + 1;
                (Xe[Z] = parseFloat(Xe[Z]) + D + rt),
                  (Xe[1] = parseFloat(Xe[1]) + D + rt),
                  Lo(Xe);
              }
            }),
            (b.disable = function (D, Z) {
              if (
                (D !== !1 && b.revert(!0, !0),
                b.enabled &&
                  ((b.enabled = b.isActive = !1),
                  Z || (oe && oe.pause()),
                  (Qr = 0),
                  kt && (kt.uncache = 1),
                  Y && ut(t, "refreshInit", Y),
                  Jr &&
                    (Jr.pause(), Mt.tween && Mt.tween.kill() && (Mt.tween = 0)),
                  !V))
              ) {
                for (var K = re.length; K--; )
                  if (re[K].scroller === N && re[K] !== b) return;
                ut(N, "resize", Na), V || ut(N, "scroll", Qs);
              }
            }),
            (b.kill = function (D, Z) {
              b.disable(D, Z), oe && !Z && oe.kill(), l && delete Vf[l];
              var K = re.indexOf(b);
              K >= 0 && re.splice(K, 1),
                K === Ht && rc > 0 && Ht--,
                (K = 0),
                re.forEach(function (ee) {
                  return ee.scroller === b.scroller && (K = 1);
                }),
                K || Vt || (b.scroll.rec = 0),
                i &&
                  ((i.scrollTrigger = null),
                  D && i.revert({ kill: !1 }),
                  Z || i.kill()),
                Xt &&
                  [Xt, hr, O, dr].forEach(function (ee) {
                    return ee.parentNode && ee.parentNode.removeChild(ee);
                  }),
                nl === b && (nl = 0),
                f &&
                  (kt && (kt.uncache = 1),
                  (K = 0),
                  re.forEach(function (ee) {
                    return ee.pin === f && K++;
                  }),
                  K || (kt.spacer = 0)),
                n.onKill && n.onKill(b);
            }),
            re.push(b),
            b.enable(!1, !1),
            Dn && Dn(b),
            i && i.add && !$e)
          ) {
            var fe = b.update;
            (b.update = function () {
              (b.update = fe), ie.cache++, he || He || b.refresh();
            }),
              U.delayedCall(0.01, b.update),
              ($e = 0.01),
              (he = He = 0);
          } else b.refresh();
          f && yT();
        }),
        (t.register = function (n) {
          return (
            no ||
              ((U = n || nx()),
              rx() && window.document && t.enable(),
              (no = Oa)),
            no
          );
        }),
        (t.defaults = function (n) {
          if (n) for (var i in n) Eu[i] = n[i];
          return Eu;
        }),
        (t.disable = function (n, i) {
          (Oa = 0),
            re.forEach(function (o) {
              return o[i ? "kill" : "disable"](n);
            }),
            ut(ne, "wheel", Qs),
            ut(ge, "scroll", Qs),
            clearInterval(wu),
            ut(ge, "touchcancel", _n),
            ut(me, "touchstart", _n),
            ku(ut, ge, "pointerdown,touchstart,mousedown", g0),
            ku(ut, ge, "pointerup,touchend,mouseup", v0),
            Bc.kill(),
            Su(ut);
          for (var s = 0; s < ie.length; s += 3)
            bu(ut, ie[s], ie[s + 1]), bu(ut, ie[s], ie[s + 2]);
        }),
        (t.enable = function () {
          if (
            ((ne = window),
            (ge = document),
            (yr = ge.documentElement),
            (me = ge.body),
            U)
          ) {
            if (
              ((Nl = U.utils.toArray),
              (Ja = U.utils.clamp),
              (Wf = U.core.context || _n),
              (dd = U.core.suppressOverwrites || _n),
              (_m = ne.history.scrollRestoration || "auto"),
              (qf = ne.pageYOffset || 0),
              U.core.globals("ScrollTrigger", t),
              me)
            ) {
              (Oa = 1),
                (Io = document.createElement("div")),
                (Io.style.height = "100vh"),
                (Io.style.position = "absolute"),
                fx(),
                hT(),
                Ye.register(U),
                (t.isTouch = Ye.isTouch),
                (gi =
                  Ye.isTouch &&
                  /(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent)),
                (Bf = Ye.isTouch === 1),
                ct(ne, "wheel", Qs),
                (ym = [ne, ge, yr, me]),
                U.matchMedia
                  ? ((t.matchMedia = function (c) {
                      var h = U.matchMedia(),
                        d;
                      for (d in c) h.add(d, c[d]);
                      return h;
                    }),
                    U.addEventListener("matchMediaInit", function () {
                      hx(), Em();
                    }),
                    U.addEventListener("matchMediaRevert", function () {
                      return cx();
                    }),
                    U.addEventListener("matchMedia", function () {
                      _s(0, 1), Us("matchMedia");
                    }),
                    U.matchMedia().add("(orientation: portrait)", function () {
                      return md(), md;
                    }))
                  : console.warn("Requires GSAP 3.11.0 or later"),
                md(),
                ct(ge, "scroll", Qs);
              var n = me.hasAttribute("style"),
                i = me.style,
                s = i.borderTopStyle,
                o = U.core.Animation.prototype,
                a,
                l;
              for (
                o.revert ||
                  Object.defineProperty(o, "revert", {
                    value: function () {
                      return this.time(-0.01, !0);
                    },
                  }),
                  i.borderTopStyle = "solid",
                  a = qn(me),
                  it.m = Math.round(a.top + it.sc()) || 0,
                  qt.m = Math.round(a.left + qt.sc()) || 0,
                  s
                    ? (i.borderTopStyle = s)
                    : i.removeProperty("border-top-style"),
                  n ||
                    (me.setAttribute("style", ""), me.removeAttribute("style")),
                  wu = setInterval(w0, 250),
                  U.delayedCall(0.5, function () {
                    return (xu = 0);
                  }),
                  ct(ge, "touchcancel", _n),
                  ct(me, "touchstart", _n),
                  ku(ct, ge, "pointerdown,touchstart,mousedown", g0),
                  ku(ct, ge, "pointerup,touchend,mouseup", v0),
                  Ff = U.utils.checkPrefix("transform"),
                  nc.push(Ff),
                  no = At(),
                  Bc = U.delayedCall(0.2, _s).pause(),
                  io = [
                    ge,
                    "visibilitychange",
                    function () {
                      var c = ne.innerWidth,
                        h = ne.innerHeight;
                      ge.hidden
                        ? ((d0 = c), (f0 = h))
                        : (d0 !== c || f0 !== h) && Na();
                    },
                    ge,
                    "DOMContentLoaded",
                    _s,
                    ne,
                    "load",
                    _s,
                    ne,
                    "resize",
                    Na,
                  ],
                  Su(ct),
                  re.forEach(function (c) {
                    return c.enable(0, 1);
                  }),
                  l = 0;
                l < ie.length;
                l += 3
              )
                bu(ut, ie[l], ie[l + 1]), bu(ut, ie[l], ie[l + 2]);
            } else if (ge) {
              var u = function c() {
                t.enable(), ge.removeEventListener("DOMContentLoaded", c);
              };
              ge.addEventListener("DOMContentLoaded", u);
            }
          }
        }),
        (t.config = function (n) {
          "limitCallbacks" in n && (fd = !!n.limitCallbacks);
          var i = n.syncInterval;
          (i && clearInterval(wu)) || ((wu = i) && setInterval(w0, i)),
            "ignoreMobileResize" in n &&
              (Bf = t.isTouch === 1 && n.ignoreMobileResize),
            "autoRefreshEvents" in n &&
              (Su(ut) || Su(ct, n.autoRefreshEvents || "none"),
              (Zw = (n.autoRefreshEvents + "").indexOf("resize") === -1));
        }),
        (t.scrollerProxy = function (n, i) {
          var s = Qt(n),
            o = ie.indexOf(s),
            a = Ms(s);
          ~o && ie.splice(o, a ? 6 : 2),
            i && (a ? Rn.unshift(ne, i, me, i, yr, i) : Rn.unshift(s, i));
        }),
        (t.clearMatchMedia = function (n) {
          re.forEach(function (i) {
            return i._ctx && i._ctx.query === n && i._ctx.kill(!0, !0);
          });
        }),
        (t.isInViewport = function (n, i, s) {
          var o = (gr(n) ? Qt(n) : n).getBoundingClientRect(),
            a = o[s ? Ps : Os] * i || 0;
          return s
            ? o.right - a > 0 && o.left + a < ne.innerWidth
            : o.bottom - a > 0 && o.top + a < ne.innerHeight;
        }),
        (t.positionInViewport = function (n, i, s) {
          gr(n) && (n = Qt(n));
          var o = n.getBoundingClientRect(),
            a = o[s ? Ps : Os],
            l =
              i == null
                ? a / 2
                : i in Hc
                  ? Hc[i] * a
                  : ~i.indexOf("%")
                    ? (parseFloat(i) * a) / 100
                    : parseFloat(i) || 0;
          return s
            ? (o.left + l) / ne.innerWidth
            : (o.top + l) / ne.innerHeight;
        }),
        (t.killAll = function (n) {
          if (
            (re.slice(0).forEach(function (s) {
              return s.vars.id !== "ScrollSmoother" && s.kill();
            }),
            n !== !0)
          ) {
            var i = $s.killAll || [];
            ($s = {}),
              i.forEach(function (s) {
                return s();
              });
          }
        }),
        t
      );
    })();
  J.version = "3.15.0";
  J.saveStyles = function (t) {
    return t
      ? Nl(t).forEach(function (e) {
          if (e && e.style) {
            var r = pr.indexOf(e);
            r >= 0 && pr.splice(r, 5),
              pr.push(
                e,
                e.style.cssText,
                e.getBBox && e.getAttribute("transform"),
                U.core.getCache(e),
                Wf(),
              );
          }
        })
      : pr;
  };
  J.revert = function (t, e) {
    return Em(!t, e);
  };
  J.create = function (t, e) {
    return new J(t, e);
  };
  J.refresh = function (t) {
    return t ? Na(!0) : (no || J.register()) && _s(!0);
  };
  J.update = function (t) {
    return ++ie.cache && Qn(t === !0 ? 2 : 0);
  };
  J.clearScrollMemory = dx;
  J.maxScroll = function (t, e) {
    return En(t, e ? qt : it);
  };
  J.getScrollFunc = function (t, e) {
    return Gi(Qt(t), e ? qt : it);
  };
  J.getById = function (t) {
    return Vf[t];
  };
  J.getAll = function () {
    return re.filter(function (t) {
      return t.vars.id !== "ScrollSmoother";
    });
  };
  J.isScrolling = function () {
    return !!qr;
  };
  J.snapDirectional = bm;
  J.addEventListener = function (t, e) {
    var r = $s[t] || ($s[t] = []);
    ~r.indexOf(e) || r.push(e);
  };
  J.removeEventListener = function (t, e) {
    var r = $s[t],
      n = r && r.indexOf(e);
    n >= 0 && r.splice(n, 1);
  };
  J.batch = function (t, e) {
    var r = [],
      n = {},
      i = e.interval || 0.016,
      s = e.batchMax || 1e9,
      o = function (u, c) {
        var h = [],
          d = [],
          f = U.delayedCall(i, function () {
            c(h, d), (h = []), (d = []);
          }).pause();
        return function (m) {
          h.length || f.restart(!0),
            h.push(m.trigger),
            d.push(m),
            s <= h.length && f.progress(1);
        };
      },
      a;
    for (a in e)
      n[a] =
        a.substr(0, 2) === "on" && It(e[a]) && a !== "onRefreshInit"
          ? o(a, e[a])
          : e[a];
    return (
      It(s) &&
        ((s = s()),
        ct(J, "refresh", function () {
          return (s = e.batchMax());
        })),
      Nl(t).forEach(function (l) {
        var u = {};
        for (a in n) u[a] = n[a];
        (u.trigger = l), r.push(J.create(u));
      }),
      r
    );
  };
  var T0 = function (e, r, n, i) {
      return (
        r > i ? e(i) : r < 0 && e(0),
        n > i ? (i - r) / (n - r) : n < 0 ? r / (r - n) : 1
      );
    },
    vd = function t(e, r) {
      r === !0
        ? e.style.removeProperty("touch-action")
        : (e.style.touchAction =
            r === !0
              ? "auto"
              : r
                ? "pan-" + r + (Ye.isTouch ? " pinch-zoom" : "")
                : "none"),
        e === yr && t(me, r);
    },
    Pu = { auto: 1, scroll: 1 },
    kT = function (e) {
      var r = e.event,
        n = e.target,
        i = e.axis,
        s = (r.changedTouches ? r.changedTouches[0] : r).target,
        o = s._gsap || U.core.getCache(s),
        a = At(),
        l;
      if (!o._isScrollT || a - o._isScrollT > 2e3) {
        for (
          ;
          s &&
          s !== me &&
          ((s.scrollHeight <= s.clientHeight &&
            s.scrollWidth <= s.clientWidth) ||
            !(Pu[(l = zr(s)).overflowY] || Pu[l.overflowX]));

        )
          s = s.parentNode;
        (o._isScroll =
          s &&
          s !== n &&
          !Ms(s) &&
          (Pu[(l = zr(s)).overflowY] || Pu[l.overflowX])),
          (o._isScrollT = a);
      }
      (o._isScroll || i === "x") && (r.stopPropagation(), (r._gsapAllow = !0));
    },
    mx = function (e, r, n, i) {
      return Ye.create({
        target: e,
        capture: !0,
        debounce: !1,
        lockAxis: !0,
        type: r,
        onWheel: (i = i && kT),
        onPress: i,
        onDrag: i,
        onScroll: i,
        onEnable: function () {
          return n && ct(ge, Ye.eventTypes[0], R0, !1, !0);
        },
        onDisable: function () {
          return ut(ge, Ye.eventTypes[0], R0, !0);
        },
      });
    },
    bT = /(input|label|select|textarea)/i,
    C0,
    R0 = function (e) {
      var r = bT.test(e.target.tagName);
      (r || C0) && ((e._gsapAllow = !0), (C0 = r));
    },
    ET = function (e) {
      ds(e) || (e = {}),
        (e.preventDefault = e.isNormalizer = e.allowClicks = !0),
        e.type || (e.type = "wheel,touch"),
        (e.debounce = !!e.debounce),
        (e.id = e.id || "normalizer");
      var r = e,
        n = r.normalizeScrollX,
        i = r.momentum,
        s = r.allowNestedScroll,
        o = r.onRelease,
        a,
        l,
        u = Qt(e.target) || yr,
        c = U.core.globals().ScrollSmoother,
        h = c && c.get(),
        d =
          gi &&
          ((e.content && Qt(e.content)) ||
            (h && e.content !== !1 && !h.smooth() && h.content())),
        f = Gi(u, it),
        m = Gi(u, qt),
        g = 1,
        _ =
          (Ye.isTouch && ne.visualViewport
            ? ne.visualViewport.scale * ne.visualViewport.width
            : ne.outerWidth) / ne.innerWidth,
        v = 0,
        p = It(i)
          ? function () {
              return i(a);
            }
          : function () {
              return i || 2.8;
            },
        y,
        x,
        S = mx(u, e.type, !0, s),
        E = function () {
          return (x = !1);
        },
        k = _n,
        C = _n,
        P = function () {
          (l = En(u, it)),
            (C = Ja(gi ? 1 : 0, l)),
            n && (k = Ja(0, En(u, qt))),
            (y = As);
        },
        R = function () {
          (d._gsap.y = Aa(parseFloat(d._gsap.y) + f.offset) + "px"),
            (d.style.transform =
              "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " +
              parseFloat(d._gsap.y) +
              ", 0, 1)"),
            (f.offset = f.cacheID = 0);
        },
        F = function () {
          if (x) {
            requestAnimationFrame(E);
            var A = Aa(a.deltaY / 2),
              I = C(f.v - A);
            if (d && I !== f.v + f.offset) {
              f.offset = I - f.v;
              var b = Aa((parseFloat(d && d._gsap.y) || 0) - f.offset);
              (d.style.transform =
                "matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, " +
                b +
                ", 0, 1)"),
                (d._gsap.y = b + "px"),
                (f.cacheID = ie.cache),
                Qn();
            }
            return !0;
          }
          f.offset && R(), (x = !0);
        },
        N,
        B,
        V,
        Q,
        G = function () {
          P(),
            N.isActive() &&
              N.vars.scrollY > l &&
              (f() > l ? N.progress(1) && f(l) : N.resetTo("scrollY", l));
        };
      return (
        d && U.set(d, { y: "+=0" }),
        (e.ignoreCheck = function (H) {
          return (
            (gi && H.type === "touchmove" && F()) ||
            (g > 1.05 && H.type !== "touchstart") ||
            a.isGesturing ||
            (H.touches && H.touches.length > 1)
          );
        }),
        (e.onPress = function () {
          x = !1;
          var H = g;
          (g = Aa(((ne.visualViewport && ne.visualViewport.scale) || 1) / _)),
            N.pause(),
            H !== g && vd(u, g > 1.01 ? !0 : n ? !1 : "x"),
            (B = m()),
            (V = f()),
            P(),
            (y = As);
        }),
        (e.onRelease = e.onGestureStart =
          function (H, A) {
            if ((f.offset && R(), !A)) Q.restart(!0);
            else {
              ie.cache++;
              var I = p(),
                b,
                Y;
              n &&
                ((b = m()),
                (Y = b + (I * 0.05 * -H.velocityX) / 0.227),
                (I *= T0(m, b, Y, En(u, qt))),
                (N.vars.scrollX = k(Y))),
                (b = f()),
                (Y = b + (I * 0.05 * -H.velocityY) / 0.227),
                (I *= T0(f, b, Y, En(u, it))),
                (N.vars.scrollY = C(Y)),
                N.invalidate().duration(I).play(0.01),
                ((gi && N.vars.scrollY >= l) || b >= l - 1) &&
                  U.to({}, { onUpdate: G, duration: I });
            }
            o && o(H);
          }),
        (e.onWheel = function () {
          N._ts && N.pause(), At() - v > 1e3 && ((y = 0), (v = At()));
        }),
        (e.onChange = function (H, A, I, b, Y) {
          if (
            (As !== y && P(),
            A && n && m(k(b[2] === A ? B + (H.startX - H.x) : m() + A - b[1])),
            I)
          ) {
            f.offset && R();
            var se = Y[2] === I,
              St = se ? V + H.startY - H.y : f() + I - Y[1],
              pe = C(St);
            se && St !== pe && (V += pe - St), f(pe);
          }
          (I || A) && Qn();
        }),
        (e.onEnable = function () {
          vd(u, n ? !1 : "x"),
            J.addEventListener("refresh", G),
            ct(ne, "resize", G),
            f.smooth &&
              ((f.target.style.scrollBehavior = "auto"),
              (f.smooth = m.smooth = !1)),
            S.enable();
        }),
        (e.onDisable = function () {
          vd(u, !0),
            ut(ne, "resize", G),
            J.removeEventListener("refresh", G),
            S.kill();
        }),
        (e.lockAxis = e.lockAxis !== !1),
        (a = new Ye(e)),
        (a.iOS = gi),
        gi && !f() && f(1),
        gi && U.ticker.add(_n),
        (Q = a._dc),
        (N = U.to(a, {
          ease: "power4",
          paused: !0,
          inherit: !1,
          scrollX: n ? "+=0.1" : "+=0",
          scrollY: "+=0.1",
          modifiers: {
            scrollY: px(f, f(), function () {
              return N.pause();
            }),
          },
          onUpdate: Qn,
          onComplete: Q.vars.onComplete,
        })),
        a
      );
    };
  J.sort = function (t) {
    if (It(t)) return re.sort(t);
    var e = ne.pageYOffset || 0;
    return (
      J.getAll().forEach(function (r) {
        return (r._sortY = r.trigger
          ? e + r.trigger.getBoundingClientRect().top
          : r.start + ne.innerHeight);
      }),
      re.sort(
        t ||
          function (r, n) {
            return (
              (r.vars.refreshPriority || 0) * -1e6 +
              (r.vars.containerAnimation ? 1e6 : r._sortY) -
              ((n.vars.containerAnimation ? 1e6 : n._sortY) +
                (n.vars.refreshPriority || 0) * -1e6)
            );
          },
      )
    );
  };
  J.observe = function (t) {
    return new Ye(t);
  };
  J.normalizeScroll = function (t) {
    if (typeof t > "u") return Bt;
    if (t === !0 && Bt) return Bt.enable();
    if (t === !1) {
      Bt && Bt.kill(), (Bt = t);
      return;
    }
    var e = t instanceof Ye ? t : ET(t);
    return (
      Bt && Bt.target === e.target && Bt.kill(), Ms(e.target) && (Bt = e), e
    );
  };
  J.core = {
    _getVelocityProp: zf,
    _inputObserver: mx,
    _scrollers: ie,
    _proxies: Rn,
    bridge: {
      ss: function () {
        qr || Us("scrollStart"), (qr = At());
      },
      ref: function () {
        return Pt;
      },
    },
  };
  nx() && U.registerPlugin(J);
  W.registerPlugin(J);
  W.defaults({ ease: "power3.out", duration: 0.9 });
  function kh({ children: t }) {
    return w.jsxs("span", {
      className: "roll-text",
      children: [
        w.jsx("span", { children: t }),
        w.jsx("span", { "aria-hidden": "true", children: t }),
      ],
    });
  }
  function TT() {
    const ce = T.useContext(SiteLocale);
    const currentPage = Qi().pathname;
    const t = T.useRef(null),
      e = T.useRef(null),
      [r, n] = T.useState(!1),
      [i, s] = T.useState(null);
    T.useEffect(() => {
      const a = t.current;
      !a ||
        window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        (W.set(a, { y: -80, opacity: 0 }),
        W.to(a, {
          y: 0,
          opacity: 1,
          duration: 0.9,
          delay: 0.15,
          ease: "power3.out",
        }));
    }, []),
      T.useEffect(() => {
        const a = ce.nav
          .map((u) => document.querySelector(u.href))
          .filter((u) => !!u);
        if (a.length === 0) return;
        const l = new IntersectionObserver(
          (u) => {
            const c = u
              .filter((h) => h.isIntersecting)
              .sort((h, d) => d.intersectionRatio - h.intersectionRatio)[0];
            c && s(`#${c.target.id}`);
          },
          {
            rootMargin: "-45% 0px -45% 0px",
            threshold: [0, 0.25, 0.5, 0.75, 1],
          },
        );
        return a.forEach((u) => l.observe(u)), () => l.disconnect();
      }, [currentPage, ce]),
      T.useEffect(() => {
        const a = e.current;
        if (
          !a ||
          window.matchMedia(
            "(prefers-reduced-motion: reduce), (pointer: coarse)",
          ).matches
        )
          return;
        function l(c) {
          const h = a.getBoundingClientRect(),
            d = c.clientX - (h.left + h.width / 2),
            f = c.clientY - (h.top + h.height / 2);
          W.to(a, {
            x: d * 0.25,
            y: f * 0.5,
            duration: 0.4,
            ease: "power2.out",
          });
        }
        function u() {
          W.to(a, { x: 0, y: 0, duration: 0.5, ease: "elastic.out(1, 0.4)" });
        }
        return (
          a.addEventListener("mousemove", l),
          a.addEventListener("mouseleave", u),
          () => {
            a.removeEventListener("mousemove", l),
              a.removeEventListener("mouseleave", u);
          }
        );
      }, []);
    function o(a) {
      n(!1);
      scrollToSection(a);
    }
    return w.jsx("div", {
      className:
        "fixed top-4 left-1/2 z-50 w-[min(920px,92vw)] -translate-x-1/2",
      children: w.jsxs("div", {
        ref: t,
        children: [
          w.jsxs("nav", {
            className:
              "flex items-center justify-between rounded-full border border-line/70 bg-white/80 px-3 py-2 shadow-[0_8px_30px_rgba(11,12,15,0.06)] backdrop-blur-md",
            children: [
              w.jsxs("a", {
                href: "#top",
                onClick: (event) => {
                  event.preventDefault();
                  o("#top");
                },
                className:
                  "flex items-center gap-1.5 pl-2 font-display text-[15px] font-800 tracking-tight",
                children: [
                  w.jsx("span", {
                    "aria-hidden": !0,
                    className: "text-lg leading-none",
                    children: "↗",
                  }),
                  ce.brand,
                ],
              }),
              w.jsx("div", {
                className: "hidden items-center gap-6 md:flex",
                children: ce.nav.map((a) => {
                  const l = i === a.href;
                  return w.jsxs(
                    "button",
                    {
                      onClick: () => o(a.href),
                      className: `group relative flex flex-col items-center gap-1 text-[14px] font-medium transition-colors ${l ? "text-ink" : "text-ink/70 hover:text-ink"}`,
                      children: [
                        w.jsx(kh, { children: a.label }),
                        w.jsx("span", {
                          className: `h-[3px] w-[3px] rounded-full bg-accent transition-opacity ${l ? "opacity-100" : "opacity-0 group-hover:opacity-40"}`,
                          "aria-hidden": !0,
                        }),
                      ],
                    },
                    a.label,
                  );
                }),
              }),
              w.jsx(LanguageButton, { onSwitch: () => n(false) }),
              w.jsx("a", {
                ref: e,
                href: "#contact",
                onClick: (a) => {
                  a.preventDefault(), o("#contact");
                },
                className:
                  "hidden rounded-full bg-ink px-5 py-2.5 text-[13px] font-semibold text-white transition-transform hover:scale-[1.03] active:scale-[0.98] md:block",
                children: ce.ui.contact,
              }),
              w.jsx("button", {
                className: "mr-1 rounded-full p-2 md:hidden",
                "aria-label": ce.ui.menu,
                "aria-expanded": r,
                "aria-controls": "mobile-navigation",
                onClick: () => n((a) => !a),
                children: w.jsxs("div", {
                  className: "space-y-1.5",
                  children: [
                    w.jsx("span", {
                      className: `block h-0.5 w-5 bg-ink transition-transform ${r ? "translate-y-2 rotate-45" : ""}`,
                    }),
                    w.jsx("span", {
                      className: `block h-0.5 w-5 bg-ink transition-opacity ${r ? "opacity-0" : ""}`,
                    }),
                    w.jsx("span", {
                      className: `block h-0.5 w-5 bg-ink transition-transform ${r ? "-translate-y-2 -rotate-45" : ""}`,
                    }),
                  ],
                }),
              }),
            ],
          }),
          r &&
            w.jsxs("div", {
              id: "mobile-navigation",
              className:
                "mobile-navigation mt-2 flex flex-col gap-1 rounded-3xl border border-line/70 bg-white/95 p-3 shadow-lg backdrop-blur-md md:hidden",
              children: [
                ce.nav.map((a) =>
                  w.jsxs(
                    "button",
                    {
                      onClick: () => o(a.href),
                      className: `flex items-center justify-between rounded-xl px-4 py-3 text-left text-[15px] font-medium hover:bg-ink/5 ${i === a.href ? "text-ink" : "text-ink/80"}`,
                      children: [
                        a.label,
                        i === a.href &&
                          w.jsx("span", {
                            className: "h-1.5 w-1.5 rounded-full bg-accent",
                            "aria-hidden": !0,
                          }),
                      ],
                    },
                    a.label,
                  ),
                ),
                w.jsx("button", {
                  onClick: () => o("#contact"),
                  className:
                    "mt-1 rounded-xl bg-ink px-4 py-3 text-center text-[14px] font-semibold text-white",
                  children: ce.ui.contact,
                }),
              ],
            }),
        ],
      }),
    });
  }
  function zs({
    children: t,
    per: e = "word",
    preset: r = "blur",
    className: n = "",
  }) {
    const ce = T.useContext(SiteLocale);
    const i = T.useRef(null);
    return (
      T.useLayoutEffect(() => {
        const s = W.matchMedia();
        return (
          s.add("(prefers-reduced-motion: no-preference)", () => {
            const o = W.context(() => {
              var u;
              const a =
                (u = i.current) == null
                  ? void 0
                  : u.querySelectorAll(".text-effect-segment");
              if (!(a != null && a.length)) return;
              const l = r === "scroll";
              W.fromTo(
                a,
                {
                  opacity: l ? 0.35 : 0,
                  yPercent: l ? 0 : 75,
                  filter: r === "blur" ? "blur(5px)" : "blur(0px)",
                },
                {
                  opacity: 1,
                  yPercent: 0,
                  filter: "blur(0px)",
                  duration: 0.7,
                  ease: l ? "none" : "power3.out",
                  stagger: { amount: l ? 1 : Math.min(0.55, a.length * 0.035) },
                  scrollTrigger: {
                    trigger: i.current,
                    start: "top 90%",
                    end: "bottom 55%",
                    scrub: l ? 0.4 : !1,
                    once: !l,
                  },
                },
              );
            }, i);
            return () => o.revert();
          }),
          () => s.revert()
        );
      }, [t, e, r]),
      w.jsxs("span", {
        ref: i,
        className: `text-effect ${n}`,
        children: [
          w.jsx("span", { className: "sr-only", children: t }),
          w.jsx("span", {
            "aria-hidden": "true",
            children: t.split(/(\s+)/).map((s, o) =>
              /^\s+$/.test(s)
                ? s
                : w.jsx(
                    "span",
                    {
                      className: "text-effect-word",
                      children:
                        e === "char" && !ce.ar
                          ? Array.from(s).map((a, l) =>
                              w.jsx(
                                "span",
                                {
                                  className: "text-effect-segment",
                                  children: a,
                                },
                                l,
                              ),
                            )
                          : w.jsx("span", {
                              className: "text-effect-segment",
                              children: s,
                            }),
                    },
                    o,
                  ),
            ),
          }),
        ],
      })
    );
  }
  // The two translations share links, media and project slugs.
  const SiteLocale = T.createContext(null);
  function initialLocale() {
    const requested =
      window.previewLocale || new URLSearchParams(location.search).get("lang");
    if (requested === "ar" || requested === "en") return requested;
    try {
      return localStorage.getItem("aymen.locale") === "ar" ? "ar" : "en";
    } catch {
      return "en";
    }
  }
  function Portfolio() {
    const [lang, setLang] = T.useState(initialLocale);
    const ce = T.useMemo(() => {
      const data = window.siteContent;
      const copy = data[lang];
      return {
        ...data.shared,
        ...copy,
        lang,
        ar: lang === "ar",
        nav: Object.entries(copy.nav).map(([id, label]) => ({
          label,
          href: "#" + id,
        })),
        projects: copy.projects.map((p) => ({
          ...p,
          id: p.slug,
          cover_image: data.shared.covers[p.slug],
        })),
        switchLanguage() {
          const next = lang === "ar" ? "en" : "ar";
          try {
            if (!window.previewLocale)
              localStorage.setItem("aymen.locale", next);
          } catch {}
          const url = new URL(location.href);
          if (url.searchParams.has("lang")) {
            url.searchParams.set("lang", next);
            try {
              history.replaceState(history.state, "", url.href);
            } catch {}
          }
          setLang(next);
        },
      };
    }, [lang]);
    T.useLayoutEffect(() => {
      const html = document.documentElement;
      html.lang = lang;
      html.dir = ce.ar ? "rtl" : "ltr";
      document.title = ce.name + " — " + ce.roles.join(" · ");
      document
        .querySelectorAll(
          'meta[name="description"],meta[property="og:description"],meta[name="twitter:description"]',
        )
        .forEach((tag) => (tag.content = ce.heroSub));
      document
        .querySelectorAll(
          'meta[property="og:title"],meta[name="twitter:title"]',
        )
        .forEach((tag) => (tag.content = document.title));
      document
        .querySelectorAll('meta[property="og:site_name"]')
        .forEach((tag) => (tag.content = ce.name));
      document
        .querySelectorAll(
          'meta[property="og:image"],meta[name="twitter:image"]',
        )
        .forEach((tag) => (tag.content = ce.portrait));
      const refresh = requestAnimationFrame(() => {
        J.refresh();
        document.fonts.ready.then(() => J.refresh());
      });
      return () => cancelAnimationFrame(refresh);
    }, [ce]);
    return w.jsx(SiteLocale.Provider, { value: ce, children: w.jsx(zO, {}) });
  }
  function LanguageButton({ onSwitch }) {
    const ce = T.useContext(SiteLocale),
      h = T.createElement;
    return h(
      "button",
      {
        type: "button",
        className: "language-button",
        lang: ce.ar ? "en" : "ar",
        dir: ce.ar ? "ltr" : "rtl",
        "data-no-magnetic": true,
        onClick: () => {
          ce.switchLanguage();
          onSwitch?.();
        },
      },
      h(
        "svg",
        {
          viewBox: "0 0 24 24",
          width: 17,
          height: 17,
          fill: "none",
          stroke: "currentColor",
          strokeWidth: 1.6,
          "aria-hidden": true,
        },
        h("circle", { cx: 12, cy: 12, r: 9.4 }),
        h("ellipse", { cx: 12, cy: 12, rx: 4.3, ry: 9.4 }),
        h("path", { d: "M3 12H21" }),
      ),
      ce.ar ? "English" : "العربية",
    );
  }
  function scrollToSection(target, instant = false) {
    const anchor = document.getElementById(target.slice(1));
    if (!anchor) {
      location.hash = target;
      return;
    }
    // Refresh Lenis' scroll limit after the short project page unmounts.
    if (instant && Fr) Fr.resize();
    const position =
      target === "#top"
        ? 0
        : anchor.getBoundingClientRect().top + window.scrollY;
    if (Fr)
      Fr.scrollTo(position, {
        immediate: instant,
        duration: 0.95,
        force: true,
      });
    else
      window.scrollTo({
        top: position,
        behavior:
          instant || matchMedia("(prefers-reduced-motion: reduce)").matches
            ? "instant"
            : "smooth",
      });
  }
  function sectionLink(target) {
    return (e) => {
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      e.preventDefault();
      scrollToSection(target);
    };
  }
  function ResumeLink() {
    const ce = T.useContext(SiteLocale),
      localFile = document.baseURI.startsWith("file:"),
      h = T.createElement;
    return h(
      "a",
      {
        className: "resume-link",
        href: ce.cv,
        download: localFile ? undefined : "",
        target: "_blank",
        rel: "noopener noreferrer",
        title: ce.ar ? "السيرة الذاتية بالإنجليزية (PDF)" : "PDF · English",
        hrefLang: "en",
      },
      h(
        "svg",
        {
          viewBox: "0 0 24 24",
          width: 17,
          height: 17,
          fill: "none",
          stroke: "currentColor",
          strokeWidth: 1.8,
          strokeLinecap: "round",
          strokeLinejoin: "round",
          "aria-hidden": true,
        },
        h("path", {
          d: localFile
            ? "M14 3h7v7M21 3 11 13M10 5H4v15h15v-6"
            : "M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4",
        }),
      ),
      localFile ? ce.ui.viewCV : ce.ui.cv,
    );
  }
  function Portrait() {
    const ce = T.useContext(SiteLocale),
      h = T.createElement;
    // Layout mask for this portrait only. The supplied photo stays intact.
    const original = ce.portrait === "aymen.png";
    return h(
      "div",
      { className: "portrait-frame" + (original ? " portrait-original" : "") },
      original &&
        h(
          "svg",
          {
            width: 0,
            height: 0,
            "aria-hidden": true,
            style: { position: "absolute" },
          },
          h(
            "defs",
            null,
            h(
              "clipPath",
              { id: "portrait-outline", clipPathUnits: "objectBoundingBox" },
              h("path", {
                transform: "scale(0.001157407407 0.000877963126)",
                d: "M140 940 C158 845 162 717 209 655 Q218 637 283 590 Q289 586 314 582 C293 517 266 448 294 393 C319 364 331 325 360 286 Q339 274 357 257 Q351 234 380 230 L407 224 C463 191 486 192 540 211 Q557 207 563 214 Q596 216 595 236 Q626 254 596 269 C619 307 625 345 648 378 Q676 422 664 484 C704 577 679 567 703 577 C734 585 770 579 783 593 Q840 664 864 790 V1139 H112 Z",
              }),
            ),
          ),
        ),
      h("img", {
        src: ce.portrait,
        alt: ce.name,
        fetchPriority: "high",
        draggable: false,
      }),
    );
  }
  function Heading({ label, title }) {
    const h = T.createElement;
    return h(
      "div",
      { className: "section-heading" },
      h(
        "p",
        { className: "eyebrow" },
        h("span", { className: "contact-spark", "aria-hidden": true }),
        h(Ph, null, label),
      ),
      h("h2", { className: "font-display" }, h(zs, { per: "char" }, title)),
    );
  }
  function Education() {
    const ce = T.useContext(SiteLocale),
      h = T.createElement,
      edu = ce.education;
    return h(
      "section",
      { id: "education", className: "credentials" },
      h(Heading, {
        label: ce.nav.find((a) => a.href === "#education").label,
        title: edu.heading,
      }),
      h(
        "div",
        { className: "academic-grid" },
        h(
          "div",
          { className: "degree-panel" },
          h(
            "div",
            { className: "uni-row" },
            h("span", null, edu.university),
            h(
              "svg",
              {
                width: 34,
                height: 34,
                viewBox: "0 0 32 32",
                fill: "none",
                stroke: "currentColor",
                strokeWidth: 1.6,
                strokeLinejoin: "round",
                "aria-hidden": true,
              },
              h("path", {
                d: "M2 12 16 5 30 12 16 19Z M7 15V23 Q16 30 25 23V15 M30 12V23",
              }),
            ),
          ),
          h("h3", { className: "font-display" }, edu.degree),
          h("p", null, edu.graduation),
          h(
            "div",
            { className: "grade" },
            h("span", null, ce.ui.gpa),
            h("bdi", { dir: "ltr" }, edu.gpa),
          ),
        ),
        h(
          "div",
          { className: "academic-list" },
          h("h3", null, ce.ui.languages),
          ...edu.languages.map((v, k) => h("p", { key: k }, v)),
          h(
            "details",
            { onToggle: () => J.refresh() },
            h(
              "summary",
              null,
              ce.ui.certs,
              h("span", { "aria-hidden": true }, "+"),
            ),
            h(
              "ul",
              null,
              edu.certifications.map((v, k) => h("li", { key: k }, v)),
            ),
          ),
          h(ResumeLink),
        ),
      ),
    );
  }
  function SocialLink({ id }) {
    const ce = T.useContext(SiteLocale),
      h = T.createElement;
    if (!ce.social[id]) return null;
    return h(
      "a",
      {
        className: "social-link " + id,
        href: ce.social[id],
        target: "_blank",
        rel: "noopener noreferrer",
      },
      ce.ui.social[id],
      h("span", { "aria-hidden": true }, "↗"),
    );
  }
  function Contact() {
    const ce = T.useContext(SiteLocale),
      h = T.createElement,
      c = ce.contact;
    const [opened, setOpened] = T.useState(false);
    function draft(e) {
      e.preventDefault();
      const values = new FormData(e.currentTarget);
      const subject = c.subject + " " + values.get("name");
      const body = Array.from(values)
        .filter(([, v]) => v.trim())
        .map(([key, value]) => c.fields[key] + ": " + value)
        .join("\n");
      location.href =
        "mailto:" +
        ce.email +
        "?subject=" +
        encodeURIComponent(subject) +
        "&body=" +
        encodeURIComponent(body);
      setOpened(true);
    }
    return h(
      "section",
      { id: "contact", className: "contact-block" },
      h(Heading, { label: ce.ui.contact, title: c.heading }),
      h("p", { className: "contact-intro" }, c.intro),
      h(
        "div",
        { className: "social-actions" },
        ...["whatsapp", "instagram", "tiktok"].map((id) =>
          h(SocialLink, { id, key: id }),
        ),
      ),
      h(
        "form",
        { onSubmit: draft, onInput: () => setOpened(false) },
        ...Object.entries(c.fields).map(([id, label]) => {
          const props = {
            key: id,
            name: id,
            className: "input",
            placeholder: label,
            "aria-label": label,
            required: ["name", "email", "message"].includes(id),
            dir: "auto",
          };
          if (id === "message") return h("textarea", { ...props, rows: 5 });
          return h("input", {
            ...props,
            autoComplete: { business: "organization", phone: "tel" }[id] || id,
            type: { phone: "tel", email: "email" }[id] || "text",
          });
        }),
        h(
          "button",
          { type: "submit", className: "solid-button" },
          h(kh, null, c.send),
          " ↗",
        ),
        opened && h("p", { role: "status" }, c.hint),
      ),
      h(
        "p",
        { className: "mail-line" },
        ce.ui.direct,
        " ",
        h("a", { dir: "ltr", href: "mailto:" + ce.email }, ce.email),
      ),
    );
  }
  function Footer() {
    const ce = T.useContext(SiteLocale),
      h = T.createElement;
    const column = (title, ...links) =>
      h("div", { className: "foot-links" }, h("h4", null, title), ...links);
    const socials = (ids) => ids.map((id) => h(SocialLink, { id, key: id }));
    return h(
      "footer",
      { className: "portfolio-footer" },
      h(
        "div",
        { className: "foot-wrap" },
        h(
          "div",
          { className: "foot-grid" },
          column(
            ce.ui.contact,
            h(
              "a",
              { dir: "ltr", href: "tel:" + ce.phone.replace(/ /g, "") },
              ce.phone,
            ),
            h("a", { dir: "ltr", href: "mailto:" + ce.email }, ce.email),
            h("span", null, ce.location),
          ),
          column(
            ce.ui.links,
            ...ce.nav.map((link) =>
              h(
                "a",
                {
                  href: link.href,
                  key: link.href,
                  onClick: sectionLink(link.href),
                },
                h(kh, null, link.label),
              ),
            ),
          ),
          column(
            ce.ui.socials,
            ...socials(["whatsapp", "instagram", "tiktok"]),
          ),
          column(
            ce.ui.profiles,
            ...socials(["github", "linkedin", "portfolio"]),
          ),
        ),
        h(
          "div",
          { className: "wordmark-huge", "aria-hidden": true },
          h(zs, { per: "char", preset: "slide" }, ce.wordmark),
        ),
        h(
          "div",
          { className: "copyright" },
          h(
            "span",
            null,
            "© ",
            new Date().getFullYear(),
            " ",
            ce.name,
            ". ",
            ce.ui.rights,
          ),
          h(
            "a",
            { href: "#top", onClick: sectionLink("#top") },
            ce.brand,
            " ↑",
          ),
        ),
        ce.creditUrl && ce.ui.credit && h(
          "p",
          { className: "site-credit" },
          ce.ui.credit.before,
          " ",
          h("a", { href: ce.creditUrl }, ce.ui.credit.name),
          " ",
          ce.ui.credit.after,
        ),
      ),
    );
  }
  function ProjectPage() {
    const ce = T.useContext(SiteLocale),
      h = T.createElement,
      { slug } = cb();
    const project = ce.projects.find((p) => p.slug === slug);
    const link =
      project?.slug === "spatialos"
        ? "portfolio"
        : project?.slug === "community"
          ? null
          : "github";
    return h(
      "article",
      { className: "detail-page" },
      h(
        "a",
        {
          className: "back-link",
          href: "#projects",
          onClick: sectionLink("#projects"),
        },
        ce.ar ? "→ " : "← ",
        ce.ui.back,
      ),
      !project
        ? h("h1", null, ce.ui.missing)
        : h(
            T.Fragment,
            null,
            h(
              "h1",
              { className: "font-display" },
              h("bdi", null, project.title),
            ),
            h("p", { className: "detail-category" }, project.category),
            h("img", {
              src: project.cover_image,
              alt: project.title,
              width: 960,
              height: 720,
            }),
            h("p", { className: "detail-description" }, project.description),
            h(
              "ul",
              null,
              project.technologies.map((item, i) =>
                h("li", { key: i, dir: "auto" }, item),
              ),
            ),
            project.repo &&
              h(
                "a",
                {
                  className: "solid-button detail-repo",
                  href: ce.social.github + "/" + project.repo,
                  target: "_blank",
                  rel: "noopener noreferrer",
                },
                ce.library.see,
                " ↗",
              ),
            link &&
              ce.social[link] &&
              h(
                "a",
                {
                  href: ce.social[link],
                  className: "solid-button",
                  target: "_blank",
                  rel: "noopener noreferrer",
                },
                link === "github" ? ce.ui.github : ce.ui.social.portfolio,
                " ↗",
              ),
          ),
    );
  }

  var vv = "1.3.26";
  function Jx(t, e, r) {
    return Math.max(t, Math.min(e, r));
  }
  function YP(t, e, r) {
    return (1 - r) * t + r * e;
  }
  function XP(t, e, r, n) {
    return YP(t, e, 1 - Math.exp(-r * n));
  }
  function JP(t, e) {
    return ((t % e) + e) % e;
  }
  var QP = class {
    constructor() {
      $(this, "isRunning", !1);
      $(this, "value", 0);
      $(this, "from", 0);
      $(this, "to", 0);
      $(this, "currentTime", 0);
      $(this, "lerp");
      $(this, "duration");
      $(this, "easing");
      $(this, "onUpdate");
    }
    advance(t) {
      var r;
      if (!this.isRunning) return;
      let e = !1;
      if (this.duration && this.easing) {
        this.currentTime += t;
        const n = Jx(0, this.currentTime / this.duration, 1);
        e = n >= 1;
        const i = e ? 1 : this.easing(n);
        this.value = this.from + (this.to - this.from) * i;
      } else
        this.lerp
          ? ((this.value = XP(this.value, this.to, this.lerp * 60, t)),
            Math.round(this.value) === Math.round(this.to) &&
              ((this.value = this.to), (e = !0)))
          : ((this.value = this.to), (e = !0));
      e && this.stop(),
        (r = this.onUpdate) == null || r.call(this, this.value, e);
    }
    stop() {
      this.isRunning = !1;
    }
    fromTo(t, e, { lerp: r, duration: n, easing: i, onStart: s, onUpdate: o }) {
      (this.from = this.value = t),
        (this.to = e),
        (this.lerp = r),
        (this.duration = n),
        (this.easing = i),
        (this.currentTime = 0),
        (this.isRunning = !0),
        s == null || s(),
        (this.onUpdate = o);
    }
  };
  function ZP(t, e) {
    let r;
    return function (...n) {
      clearTimeout(r),
        (r = setTimeout(() => {
          (r = void 0), t.apply(this, n);
        }, e));
    };
  }
  var eO = class {
      constructor(t, e, { autoResize: r = !0, debounce: n = 250 } = {}) {
        $(this, "width", 0);
        $(this, "height", 0);
        $(this, "scrollHeight", 0);
        $(this, "scrollWidth", 0);
        $(this, "debouncedResize");
        $(this, "wrapperResizeObserver");
        $(this, "contentResizeObserver");
        $(this, "resize", () => {
          this.onWrapperResize(), this.onContentResize();
        });
        $(this, "onWrapperResize", () => {
          this.wrapper instanceof Window
            ? ((this.width = window.innerWidth),
              (this.height = window.innerHeight))
            : ((this.width = this.wrapper.clientWidth),
              (this.height = this.wrapper.clientHeight));
        });
        $(this, "onContentResize", () => {
          this.wrapper instanceof Window
            ? ((this.scrollHeight = this.content.scrollHeight),
              (this.scrollWidth = this.content.scrollWidth))
            : ((this.scrollHeight = this.wrapper.scrollHeight),
              (this.scrollWidth = this.wrapper.scrollWidth));
        });
        (this.wrapper = t),
          (this.content = e),
          r &&
            ((this.debouncedResize = ZP(this.resize, n)),
            this.wrapper instanceof Window
              ? window.addEventListener("resize", this.debouncedResize)
              : ((this.wrapperResizeObserver = new ResizeObserver(
                  this.debouncedResize,
                )),
                this.wrapperResizeObserver.observe(this.wrapper)),
            (this.contentResizeObserver = new ResizeObserver(
              this.debouncedResize,
            )),
            this.contentResizeObserver.observe(this.content)),
          this.resize();
      }
      destroy() {
        var t, e;
        (t = this.wrapperResizeObserver) == null || t.disconnect(),
          (e = this.contentResizeObserver) == null || e.disconnect(),
          this.wrapper === window &&
            this.debouncedResize &&
            window.removeEventListener("resize", this.debouncedResize);
      }
      get limit() {
        return {
          x: this.scrollWidth - this.width,
          y: this.scrollHeight - this.height,
        };
      }
    },
    Qx = class {
      constructor() {
        $(this, "events", {});
      }
      emit(t, ...e) {
        var n;
        const r = this.events[t] || [];
        for (let i = 0, s = r.length; i < s; i++)
          (n = r[i]) == null || n.call(r, ...e);
      }
      on(t, e) {
        return (
          this.events[t] ? this.events[t].push(e) : (this.events[t] = [e]),
          () => {
            var r;
            this.events[t] =
              (r = this.events[t]) == null ? void 0 : r.filter((n) => e !== n);
          }
        );
      }
      off(t, e) {
        var r;
        this.events[t] =
          (r = this.events[t]) == null ? void 0 : r.filter((n) => e !== n);
      }
      destroy() {
        this.events = {};
      }
    };
  const tO = 100 / 6,
    mi = { passive: !1 };
  function yv(t, e) {
    return t === 1 ? tO : t === 2 ? e : 1;
  }
  var rO = class {
    constructor(t, e = { wheelMultiplier: 1, touchMultiplier: 1 }) {
      $(this, "touchStart", { x: 0, y: 0 });
      $(this, "lastDelta", { x: 0, y: 0 });
      $(this, "window", { width: 0, height: 0 });
      $(this, "emitter", new Qx());
      $(this, "onTouchStart", (t) => {
        const { clientX: e, clientY: r } = t.targetTouches
          ? t.targetTouches[0]
          : t;
        (this.touchStart.x = e),
          (this.touchStart.y = r),
          (this.lastDelta = { x: 0, y: 0 }),
          this.emitter.emit("scroll", { deltaX: 0, deltaY: 0, event: t });
      });
      $(this, "onTouchMove", (t) => {
        const { clientX: e, clientY: r } = t.targetTouches
            ? t.targetTouches[0]
            : t,
          n = -(e - this.touchStart.x) * this.options.touchMultiplier,
          i = -(r - this.touchStart.y) * this.options.touchMultiplier;
        (this.touchStart.x = e),
          (this.touchStart.y = r),
          (this.lastDelta = { x: n, y: i }),
          this.emitter.emit("scroll", { deltaX: n, deltaY: i, event: t });
      });
      $(this, "onTouchEnd", (t) => {
        this.emitter.emit("scroll", {
          deltaX: this.lastDelta.x,
          deltaY: this.lastDelta.y,
          event: t,
        });
      });
      $(this, "onWheel", (t) => {
        let { deltaX: e, deltaY: r, deltaMode: n } = t;
        const i = yv(n, this.window.width),
          s = yv(n, this.window.height);
        (e *= i),
          (r *= s),
          (e *= this.options.wheelMultiplier),
          (r *= this.options.wheelMultiplier),
          this.emitter.emit("scroll", { deltaX: e, deltaY: r, event: t });
      });
      $(this, "onWindowResize", () => {
        this.window = { width: window.innerWidth, height: window.innerHeight };
      });
      (this.element = t),
        (this.options = e),
        window.addEventListener("resize", this.onWindowResize),
        this.onWindowResize(),
        this.element.addEventListener("wheel", this.onWheel, mi),
        this.element.addEventListener("touchstart", this.onTouchStart, mi),
        this.element.addEventListener("touchmove", this.onTouchMove, mi),
        this.element.addEventListener("touchend", this.onTouchEnd, mi);
    }
    on(t, e) {
      return this.emitter.on(t, e);
    }
    destroy() {
      this.emitter.destroy(),
        window.removeEventListener("resize", this.onWindowResize),
        this.element.removeEventListener("wheel", this.onWheel, mi),
        this.element.removeEventListener("touchstart", this.onTouchStart, mi),
        this.element.removeEventListener("touchmove", this.onTouchMove, mi),
        this.element.removeEventListener("touchend", this.onTouchEnd, mi);
    }
  };
  const _v = (t) => Math.min(1, 1.001 - 2 ** (-10 * t));
  var nO = class {
    constructor({
      wrapper: t = window,
      content: e = document.documentElement,
      eventsTarget: r = t,
      smoothWheel: n = !0,
      syncTouch: i = !1,
      syncTouchLerp: s = 0.075,
      touchInertiaExponent: o = 1.7,
      duration: a,
      easing: l,
      lerp: u = 0.1,
      infinite: c = !1,
      orientation: h = "vertical",
      gestureOrientation: d = h === "horizontal" ? "both" : "vertical",
      touchMultiplier: f = 1,
      wheelMultiplier: m = 1,
      autoResize: g = !0,
      prevent: _,
      virtualScroll: v,
      overscroll: p = !0,
      autoRaf: y = !1,
      anchors: x = !1,
      autoToggle: S = !1,
      allowNestedScroll: E = !1,
      __experimental__naiveDimensions: k = !1,
      naiveDimensions: C = k,
      stopInertiaOnNavigate: P = !1,
      respectReducedMotion: R = !0,
    } = {}) {
      $(this, "_isScrolling", !1);
      $(this, "_isStopped", !1);
      $(this, "_isLocked", !1);
      $(this, "_preventNextNativeScrollEvent", !1);
      $(this, "_resetVelocityTimeout", null);
      $(this, "_rafId", null);
      $(this, "_isDraggingSelection", !1);
      $(
        this,
        "reducedMotionMediaQuery",
        window.matchMedia("(prefers-reduced-motion: reduce)"),
      );
      $(this, "isTouching");
      $(this, "isIos");
      $(this, "time", 0);
      $(this, "userData", {});
      $(this, "lastVelocity", 0);
      $(this, "velocity", 0);
      $(this, "direction", 0);
      $(this, "options");
      $(this, "targetScroll");
      $(this, "animatedScroll");
      $(this, "animate", new QP());
      $(this, "emitter", new Qx());
      $(this, "dimensions");
      $(this, "virtualScroll");
      $(this, "onScrollEnd", (t) => {
        t instanceof CustomEvent ||
          ((this.isScrolling === "smooth" || this.isScrolling === !1) &&
            t.stopPropagation());
      });
      $(this, "dispatchScrollendEvent", () => {
        this.options.wrapper.dispatchEvent(
          new CustomEvent("scrollend", {
            bubbles: this.options.wrapper === window,
            detail: { lenisScrollEnd: !0 },
          }),
        );
      });
      $(this, "onTransitionEnd", (t) => {
        var e;
        (e = t.propertyName) != null &&
          e.includes("overflow") &&
          t.target === this.rootElement &&
          this.checkOverflow();
      });
      $(this, "onClick", (t) => {
        const e = t
            .composedPath()
            .filter((n) => n instanceof HTMLAnchorElement && n.href)
            .map((n) => new URL(n.href)),
          r = new URL(window.location.href);
        if (this.options.anchors) {
          const n = e.find(
            (i) => r.host === i.host && r.pathname === i.pathname && i.hash,
          );
          if (n) {
            const i =
                typeof this.options.anchors == "object" && this.options.anchors
                  ? this.options.anchors
                  : void 0,
              s = decodeURIComponent(n.hash);
            this.scrollTo(s, i);
            return;
          }
        }
        if (
          this.options.stopInertiaOnNavigate &&
          e.some((n) => r.host === n.host && r.pathname !== n.pathname)
        ) {
          this.reset();
          return;
        }
      });
      $(this, "onPointerDown", (t) => {
        t.button === 1 && this.reset();
      });
      $(this, "onVirtualScroll", (t) => {
        if (
          typeof this.options.virtualScroll == "function" &&
          this.options.virtualScroll(t) === !1
        )
          return;
        const { deltaX: e, deltaY: r, event: n } = t;
        if (
          (this.emitter.emit("virtual-scroll", {
            deltaX: e,
            deltaY: r,
            event: n,
          }),
          n.ctrlKey || n.lenisStopPropagation)
        )
          return;
        const i = n.type.includes("touch"),
          s = n.type.includes("wheel");
        if (
          i &&
          this.isIos &&
          (n.type === "touchstart" &&
            (this._isDraggingSelection = this.isTouchOnSelectionHandle(n)),
          this._isDraggingSelection)
        ) {
          n.type === "touchend" && (this._isDraggingSelection = !1);
          return;
        }
        this.isTouching = n.type === "touchstart" || n.type === "touchmove";
        const o = e === 0 && r === 0;
        if (
          this.options.syncTouch &&
          i &&
          n.type === "touchstart" &&
          o &&
          !this.isStopped &&
          !this.isLocked
        ) {
          this.reset();
          return;
        }
        const a =
          (this.options.gestureOrientation === "vertical" && r === 0) ||
          (this.options.gestureOrientation === "horizontal" && e === 0);
        if (o || a) return;
        let l = n.composedPath();
        l = l.slice(0, l.indexOf(this.rootElement));
        const u = this.options.prevent,
          c = Math.abs(e) >= Math.abs(r) ? "horizontal" : "vertical";
        if (
          l.find((m) => {
            var g, _, v, p, y;
            return (
              m instanceof HTMLElement &&
              ((typeof u == "function" && (u == null ? void 0 : u(m))) ||
                ((g = m.hasAttribute) == null
                  ? void 0
                  : g.call(m, "data-lenis-prevent")) ||
                (c === "vertical" &&
                  ((_ = m.hasAttribute) == null
                    ? void 0
                    : _.call(m, "data-lenis-prevent-vertical"))) ||
                (c === "horizontal" &&
                  ((v = m.hasAttribute) == null
                    ? void 0
                    : v.call(m, "data-lenis-prevent-horizontal"))) ||
                (i &&
                  ((p = m.hasAttribute) == null
                    ? void 0
                    : p.call(m, "data-lenis-prevent-touch"))) ||
                (s &&
                  ((y = m.hasAttribute) == null
                    ? void 0
                    : y.call(m, "data-lenis-prevent-wheel"))) ||
                (this.options.allowNestedScroll &&
                  this.hasNestedScroll(m, { deltaX: e, deltaY: r })))
            );
          })
        )
          return;
        if (this.isStopped || this.isLocked) {
          n.cancelable && n.preventDefault();
          return;
        }
        if (
          !((this.options.syncTouch && i) || (this.options.smoothWheel && s))
        ) {
          (this.isScrolling = "native"),
            this.animate.stop(),
            (n.lenisStopPropagation = !0);
          return;
        }
        let h = r;
        this.options.gestureOrientation === "both"
          ? (h = Math.abs(r) > Math.abs(e) ? r : e)
          : this.options.gestureOrientation === "horizontal" && (h = e),
          (!this.options.overscroll ||
            this.options.infinite ||
            (this.options.wrapper !== window &&
              this.limit > 0 &&
              ((this.animatedScroll > 0 && this.animatedScroll < this.limit) ||
                (this.animatedScroll === 0 && r > 0) ||
                (this.animatedScroll === this.limit && r < 0)))) &&
            (n.lenisStopPropagation = !0),
          n.cancelable && n.preventDefault();
        const d = i && this.options.syncTouch,
          f = i && n.type === "touchend";
        f &&
          (h =
            Math.sign(h) *
            Math.abs(this.velocity) ** this.options.touchInertiaExponent),
          this.scrollTo(this.targetScroll + h, {
            programmatic: !1,
            ...(d
              ? { lerp: f ? this.options.syncTouchLerp : 1 }
              : {
                  lerp: this.options.lerp,
                  duration: this.options.duration,
                  easing: this.options.easing,
                }),
          });
      });
      $(this, "onNativeScroll", () => {
        if (
          (this._resetVelocityTimeout !== null &&
            (clearTimeout(this._resetVelocityTimeout),
            (this._resetVelocityTimeout = null)),
          this._preventNextNativeScrollEvent)
        ) {
          this._preventNextNativeScrollEvent = !1;
          return;
        }
        if (this.isScrolling === !1 || this.isScrolling === "native") {
          const t = this.animatedScroll;
          (this.animatedScroll = this.targetScroll = this.actualScroll),
            (this.lastVelocity = this.velocity),
            (this.velocity = this.animatedScroll - t),
            (this.direction = Math.sign(this.animatedScroll - t)),
            this.isStopped || (this.isScrolling = "native"),
            this.emit(),
            this.velocity !== 0 &&
              (this._resetVelocityTimeout = setTimeout(() => {
                (this.lastVelocity = this.velocity),
                  (this.velocity = 0),
                  (this.isScrolling = !1),
                  this.emit();
              }, 400));
        }
      });
      $(this, "raf", (t) => {
        const e = t - (this.time || t);
        (this.time = t),
          this.animate.advance(e * 0.001),
          this.options.autoRaf &&
            (this._rafId = requestAnimationFrame(this.raf));
      });
      (window.lenisVersion = vv),
        window.lenis || (window.lenis = {}),
        (window.lenis.version = vv),
        h === "horizontal" && (window.lenis.horizontal = !0),
        i === !0 && (window.lenis.touch = !0),
        (this.isIos = /(iPad|iPhone|iPod)/g.test(navigator.userAgent)),
        (!t || t === document.documentElement) && (t = window),
        typeof a == "number" && typeof l != "function"
          ? (l = _v)
          : typeof l == "function" && typeof a != "number" && (a = 1),
        (this.options = {
          wrapper: t,
          content: e,
          eventsTarget: r,
          smoothWheel: n,
          syncTouch: i,
          syncTouchLerp: s,
          touchInertiaExponent: o,
          duration: a,
          easing: l,
          lerp: u,
          infinite: c,
          gestureOrientation: d,
          orientation: h,
          touchMultiplier: f,
          wheelMultiplier: m,
          autoResize: g,
          prevent: _,
          virtualScroll: v,
          overscroll: p,
          autoRaf: y,
          anchors: x,
          autoToggle: S,
          allowNestedScroll: E,
          naiveDimensions: C,
          stopInertiaOnNavigate: P,
          respectReducedMotion: R,
        }),
        (this.dimensions = new eO(t, e, { autoResize: g })),
        this.updateClassName(),
        (this.targetScroll = this.animatedScroll = this.actualScroll),
        this.options.wrapper.addEventListener("scroll", this.onNativeScroll),
        this.options.wrapper.addEventListener("scrollend", this.onScrollEnd, {
          capture: !0,
        }),
        (this.options.anchors || this.options.stopInertiaOnNavigate) &&
          this.options.wrapper.addEventListener("click", this.onClick),
        this.options.wrapper.addEventListener(
          "pointerdown",
          this.onPointerDown,
        ),
        (this.virtualScroll = new rO(r, {
          touchMultiplier: f,
          wheelMultiplier: m,
        })),
        this.virtualScroll.on("scroll", this.onVirtualScroll),
        this.options.autoToggle &&
          (this.checkOverflow(),
          this.rootElement.addEventListener(
            "transitionend",
            this.onTransitionEnd,
          )),
        this.options.autoRaf && (this._rafId = requestAnimationFrame(this.raf));
    }
    destroy() {
      this.emitter.destroy(),
        this.options.wrapper.removeEventListener("scroll", this.onNativeScroll),
        this.options.wrapper.removeEventListener(
          "scrollend",
          this.onScrollEnd,
          { capture: !0 },
        ),
        this.options.wrapper.removeEventListener(
          "pointerdown",
          this.onPointerDown,
        ),
        (this.options.anchors || this.options.stopInertiaOnNavigate) &&
          this.options.wrapper.removeEventListener("click", this.onClick),
        this.virtualScroll.destroy(),
        this.dimensions.destroy(),
        this.cleanUpClassName(),
        this._rafId && cancelAnimationFrame(this._rafId);
    }
    on(t, e) {
      return this.emitter.on(t, e);
    }
    off(t, e) {
      return this.emitter.off(t, e);
    }
    get overflow() {
      const t = this.isHorizontal ? "overflow-x" : "overflow-y";
      return getComputedStyle(this.rootElement)[t];
    }
    checkOverflow() {
      ["hidden", "clip"].includes(this.overflow)
        ? this.internalStop()
        : this.internalStart();
    }
    setScroll(t) {
      this.isHorizontal
        ? this.options.wrapper.scrollTo({ left: t, behavior: "instant" })
        : this.options.wrapper.scrollTo({ top: t, behavior: "instant" });
    }
    isTouchOnSelectionHandle(t) {
      const e = window.getSelection();
      if (!e || e.isCollapsed || e.rangeCount === 0) return !1;
      const r = t.targetTouches[0] ?? t.changedTouches[0];
      if (!r) return !1;
      const n = e.getRangeAt(0).getClientRects();
      if (n.length === 0) return !1;
      const i = n[0],
        s = n[n.length - 1],
        o = 40,
        a = Math.hypot(r.clientX - i.left, r.clientY - i.top) <= o,
        l = Math.hypot(r.clientX - s.right, r.clientY - s.bottom) <= o;
      return a || l;
    }
    resize() {
      this.dimensions.resize(),
        (this.animatedScroll = this.targetScroll = this.actualScroll),
        this.emit();
    }
    emit() {
      this.emitter.emit("scroll", this);
    }
    reset() {
      (this.isLocked = !1),
        (this.isScrolling = !1),
        (this.animatedScroll = this.targetScroll = this.actualScroll),
        (this.lastVelocity = this.velocity = 0),
        this.animate.stop();
    }
    start() {
      if (this.isStopped) {
        if (this.options.autoToggle) {
          this.rootElement.style.removeProperty("overflow");
          return;
        }
        this.internalStart();
      }
    }
    internalStart() {
      this.isStopped && (this.reset(), (this.isStopped = !1), this.emit());
    }
    stop() {
      if (!this.isStopped) {
        if (this.options.autoToggle) {
          this.rootElement.style.setProperty("overflow", "clip");
          return;
        }
        this.internalStop();
      }
    }
    internalStop() {
      this.isStopped || (this.reset(), (this.isStopped = !0), this.emit());
    }
    scrollTo(
      t,
      {
        offset: e = 0,
        immediate: r = !1,
        lock: n = !1,
        programmatic: i = !0,
        lerp: s = i ? this.options.lerp : void 0,
        duration: o = i ? this.options.duration : void 0,
        easing: a = i ? this.options.easing : void 0,
        onStart: l,
        onComplete: u,
        force: c = !1,
        userData: h,
      } = {},
    ) {
      if (
        (this.prefersReducedMotion &&
          (i ? (r = !0) : ((s = 1), (o = void 0), (a = void 0))),
        (this.isStopped || this.isLocked) && !c)
      )
        return;
      let d = t,
        f = e;
      if (typeof d == "string" && ["top", "left", "start", "#"].includes(d))
        d = 0;
      else if (typeof d == "string" && ["bottom", "right", "end"].includes(d))
        d = this.limit;
      else {
        let m = null;
        if (
          (typeof d == "string"
            ? ((m = d.startsWith("#")
                ? document.getElementById(d.slice(1))
                : document.querySelector(d)),
              m ||
                (d === "#top"
                  ? (d = 0)
                  : console.warn("Lenis: Target not found", d)))
            : d instanceof HTMLElement && d != null && d.nodeType && (m = d),
          m)
        ) {
          if (this.options.wrapper !== window) {
            const x = this.rootElement.getBoundingClientRect();
            f -= this.isHorizontal ? x.left : x.top;
          }
          const g = m.getBoundingClientRect(),
            _ = getComputedStyle(m),
            v = this.isHorizontal
              ? Number.parseFloat(_.scrollMarginLeft)
              : Number.parseFloat(_.scrollMarginTop),
            p = getComputedStyle(this.rootElement),
            y = this.isHorizontal
              ? Number.parseFloat(p.scrollPaddingLeft)
              : Number.parseFloat(p.scrollPaddingTop);
          d =
            (this.isHorizontal ? g.left : g.top) +
            this.animatedScroll -
            (Number.isNaN(v) ? 0 : v) -
            (Number.isNaN(y) ? 0 : y);
        }
      }
      if (typeof d == "number") {
        if (((d += f), this.options.infinite)) {
          if (i) {
            this.targetScroll = this.animatedScroll = this.scroll;
            const m = d - this.animatedScroll;
            m > this.limit / 2
              ? (d -= this.limit)
              : m < -this.limit / 2 && (d += this.limit);
          }
        } else d = Jx(0, d, this.limit);
        if (d === this.targetScroll) {
          l == null || l(this), u == null || u(this);
          return;
        }
        if (((this.userData = h ?? {}), r)) {
          (this.animatedScroll = this.targetScroll = d),
            this.setScroll(this.scroll),
            this.reset(),
            this.preventNextNativeScrollEvent(),
            this.emit(),
            u == null || u(this),
            (this.userData = {}),
            requestAnimationFrame(() => {
              this.dispatchScrollendEvent();
            });
          return;
        }
        i || (this.targetScroll = d),
          typeof o == "number" && typeof a != "function"
            ? (a = _v)
            : typeof a == "function" && typeof o != "number" && (o = 1),
          this.animate.fromTo(this.animatedScroll, d, {
            duration: o,
            easing: a,
            lerp: s,
            onStart: () => {
              n && (this.isLocked = !0),
                (this.isScrolling = "smooth"),
                l == null || l(this);
            },
            onUpdate: (m, g) => {
              (this.isScrolling = "smooth"),
                (this.lastVelocity = this.velocity),
                (this.velocity = m - this.animatedScroll),
                (this.direction = Math.sign(this.velocity)),
                (this.animatedScroll = m),
                this.setScroll(this.scroll),
                i && (this.targetScroll = m),
                g || this.emit(),
                g &&
                  (this.reset(),
                  this.emit(),
                  u == null || u(this),
                  (this.userData = {}),
                  requestAnimationFrame(() => {
                    this.dispatchScrollendEvent();
                  }),
                  this.preventNextNativeScrollEvent());
            },
          });
      }
    }
    preventNextNativeScrollEvent() {
      (this._preventNextNativeScrollEvent = !0),
        requestAnimationFrame(() => {
          this._preventNextNativeScrollEvent = !1;
        });
    }
    hasNestedScroll(t, { deltaX: e, deltaY: r }) {
      const n = Date.now();
      t._lenis || (t._lenis = {});
      const i = t._lenis;
      let s, o, a, l, u, c, h, d, f, m;
      if (n - (i.time ?? 0) > 2e3) {
        i.time = Date.now();
        const E = window.getComputedStyle(t);
        if (
          ((i.computedStyle = E),
          (s = ["auto", "overlay", "scroll"].includes(E.overflowX)),
          (o = ["auto", "overlay", "scroll"].includes(E.overflowY)),
          (u = ["auto"].includes(E.overscrollBehaviorX)),
          (c = ["auto"].includes(E.overscrollBehaviorY)),
          (i.hasOverflowX = s),
          (i.hasOverflowY = o),
          !(s || o))
        )
          return !1;
        (h = t.scrollWidth),
          (d = t.scrollHeight),
          (f = t.clientWidth),
          (m = t.clientHeight),
          (a = h > f),
          (l = d > m),
          (i.isScrollableX = a),
          (i.isScrollableY = l),
          (i.scrollWidth = h),
          (i.scrollHeight = d),
          (i.clientWidth = f),
          (i.clientHeight = m),
          (i.hasOverscrollBehaviorX = u),
          (i.hasOverscrollBehaviorY = c);
      } else
        (a = i.isScrollableX),
          (l = i.isScrollableY),
          (s = i.hasOverflowX),
          (o = i.hasOverflowY),
          (h = i.scrollWidth),
          (d = i.scrollHeight),
          (f = i.clientWidth),
          (m = i.clientHeight),
          (u = i.hasOverscrollBehaviorX),
          (c = i.hasOverscrollBehaviorY);
      if (!((s && a) || (o && l))) return !1;
      const g = Math.abs(e) >= Math.abs(r) ? "horizontal" : "vertical";
      let _, v, p, y, x, S;
      if (g === "horizontal")
        (_ = Math.round(t.scrollLeft)),
          (v = h - f),
          (p = e),
          (y = s),
          (x = a),
          (S = u);
      else if (g === "vertical")
        (_ = Math.round(t.scrollTop)),
          (v = d - m),
          (p = r),
          (y = o),
          (x = l),
          (S = c);
      else return !1;
      return !S && (_ >= v || _ <= 0) ? !0 : (p > 0 ? _ < v : _ > 0) && y && x;
    }
    get rootElement() {
      return this.options.wrapper === window
        ? document.documentElement
        : this.options.wrapper;
    }
    get limit() {
      return this.options.naiveDimensions
        ? this.isHorizontal
          ? this.rootElement.scrollWidth - this.rootElement.clientWidth
          : this.rootElement.scrollHeight - this.rootElement.clientHeight
        : this.dimensions.limit[this.isHorizontal ? "x" : "y"];
    }
    get isHorizontal() {
      return this.options.orientation === "horizontal";
    }
    get actualScroll() {
      const t = this.options.wrapper;
      return this.isHorizontal
        ? (t.scrollX ?? t.scrollLeft)
        : (t.scrollY ?? t.scrollTop);
    }
    get scroll() {
      return this.options.infinite
        ? JP(this.animatedScroll, this.limit)
        : this.animatedScroll;
    }
    get progress() {
      return this.limit === 0 ? 1 : this.scroll / this.limit;
    }
    get isScrolling() {
      return this._isScrolling;
    }
    set isScrolling(t) {
      this._isScrolling !== t &&
        ((this._isScrolling = t), this.updateClassName());
    }
    get isStopped() {
      return this._isStopped;
    }
    set isStopped(t) {
      this._isStopped !== t && ((this._isStopped = t), this.updateClassName());
    }
    get isLocked() {
      return this._isLocked;
    }
    set isLocked(t) {
      this._isLocked !== t && ((this._isLocked = t), this.updateClassName());
    }
    get isSmooth() {
      return this.isScrolling === "smooth";
    }
    get prefersReducedMotion() {
      return (
        this.options.respectReducedMotion &&
        this.reducedMotionMediaQuery.matches
      );
    }
    get className() {
      let t = "lenis";
      return (
        this.options.autoToggle && (t += " lenis-autoToggle"),
        this.isStopped && (t += " lenis-stopped"),
        this.isLocked && (t += " lenis-locked"),
        this.isScrolling && (t += " lenis-scrolling"),
        this.isScrolling === "smooth" && (t += " lenis-smooth"),
        t
      );
    }
    updateClassName() {
      this.cleanUpClassName(),
        this.className.split(" ").forEach((t) => {
          this.rootElement.classList.add(t);
        });
    }
    cleanUpClassName() {
      for (const t of Array.from(this.rootElement.classList))
        (t === "lenis" || t.startsWith("lenis-")) &&
          this.rootElement.classList.remove(t);
    }
  };
  let Fr = null;
  const Zx = (t) => (Fr == null ? void 0 : Fr.raf(t * 1e3));
  function iO() {
    return (
      Fr ||
      (window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? null
        : ((Fr = new nO({ duration: 1.1, smoothWheel: !0 })),
          Fr.on("scroll", J.update),
          W.ticker.add(Zx),
          W.ticker.lagSmoothing(0),
          Fr))
    );
  }
  function sO() {
    W.ticker.remove(Zx), Fr == null || Fr.destroy(), (Fr = null);
  }
  class oO {
    constructor(e, r) {
      $(this, "pos");
      $(this, "vel", { x: 0, y: 0 });
      $(this, "target");
      $(this, "opacity", 1);
      $(this, "active", !0);
      (this.pos = { x: e, y: r }), (this.target = { x: e, y: r });
    }
    move(e) {
      (this.vel.x +=
        ((this.target.x - this.pos.x) * 110 - this.vel.x * 21) * e),
        (this.vel.y +=
          ((this.target.y - this.pos.y) * 110 - this.vel.y * 21) * e),
        (this.pos.x += this.vel.x * e),
        (this.pos.y += this.vel.y * e),
        (this.opacity +=
          ((this.active ? 1 : 0) - this.opacity) * Math.min(1, e * 9));
    }
    draw(e, r) {
      this.opacity < 0.01 ||
        ((e.globalAlpha = this.opacity),
        e.fillRect(this.pos.x, this.pos.y, r, r));
    }
  }
  function lO({ onComplete: e }) {
    const ce = T.useContext(SiteLocale);
    const t = ce.ui.intro;

    const r = T.useRef(null),
      n = T.useRef(null),
      i = T.useRef(e);
    return (
      (i.current = e),
      T.useEffect(() => {
        const s = r.current,
          o = n.current,
          a = s == null ? void 0 : s.getContext("2d");
        if (!s || !o || !a || t.length === 0) {
          i.current();
          return;
        }
        const l = window.matchMedia("(prefers-reduced-motion: reduce)");
        if (l.matches) {
          i.current();
          return;
        }
        const u = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        let c = 0,
          h = 0,
          d = 0,
          f = -1,
          m = 0,
          g = 0,
          _ = 0,
          v = !1;
        const p = [],
          y = 850,
          x = () => {
            v || ((v = !0), cancelAnimationFrame(_), i.current());
          };
        function S(N) {
          if (!s) return;
          const B = document.createElement("canvas");
          (B.width = Math.ceil(c)), (B.height = Math.ceil(d * 1.6));
          const V = B.getContext("2d", { willReadFrequently: !0 });
          if (!V) {
            x();
            return;
          }
          (V.font = `800 ${d}px Arial, sans-serif`),
            (V.textAlign = "center"),
            (V.textBaseline = "middle"),
            V.fillText(t[N], c / 2, B.height / 2);
          const Q = V.getImageData(0, 0, B.width, B.height).data,
            G = [],
            H = c < 640 ? 2 : 3;
          for (let I = 0; I < B.height; I += H)
            for (let b = 0; b < B.width; b += H)
              Q[(I * B.width + b) * 4 + 3] > 150 &&
                G.push({ x: b, y: I + (h - B.height) / 2 });
          for (let I = G.length - 1; I > 0; I--) {
            const b = Math.floor(Math.random() * (I + 1));
            [G[I], G[b]] = [G[b], G[I]];
          }
          const A = G.slice(0, c < 640 ? 1500 : 2400);
          A.forEach((I, b) => {
            if (!p[b]) {
              const Y = Math.random() * Math.PI * 2,
                se = Math.min(c, h) * (0.3 + Math.random() * 0.25);
              p[b] = new oO(c / 2 + Math.cos(Y) * se, h / 2 + Math.sin(Y) * se);
            }
            (p[b].target = I), (p[b].active = !0);
          });
          for (let I = A.length; I < p.length; I++) {
            const b = p[I];
            b.active &&
              (b.target = {
                x: b.pos.x + (Math.random() - 0.5) * 120,
                y: b.pos.y + (Math.random() - 0.5) * 100,
              }),
              (b.active = !1);
          }
        }
        function E() {
          if (!s || !a || !o) return;
          const N = o.getBoundingClientRect();
          (c = Math.max(1, Math.round(N.width))),
            (h = Math.max(1, Math.round(N.height)));
          const B = Math.min(window.devicePixelRatio || 1, 2);
          (s.width = Math.round(c * B)),
            (s.height = Math.round(h * B)),
            a.setTransform(B, 0, 0, B, 0, 0),
            (a.font = "800 100px Arial, sans-serif");
          const V = Math.max(...t.map((Q) => a.measureText(Q).width));
          (d = Math.min(140, h * 0.22, ((c - 40) * 100) / Math.max(1, V))),
            (a.fillStyle = "#fff"),
            a.fillRect(0, 0, c, h),
            f >= 0 && S(f);
        }
        function k(N) {
          if (v || !a || !o) return;
          const B = g ? Math.min(N - g, 50) : 0;
          (g = N), (m += B);
          const V = Math.min(t.length - 1, Math.floor(m / y));
          V !== f && ((f = V), S(V)),
            (a.globalAlpha = 1),
            (a.fillStyle = "rgba(255,255,255,0.4)"),
            a.fillRect(0, 0, c, h),
            (a.fillStyle = "#000");
          const Q = Math.max(1, Math.ceil(B / 16));
          for (const H of p) {
            for (let A = 0; A < Q; A++) H.move(B / Q / 1e3);
            H.draw(a, c < 640 ? 1.7 : 2.3);
          }
          a.globalAlpha = 1;
          const G = Math.max(0, (m - t.length * y) / 450);
          if (((o.style.opacity = String(1 - Math.min(1, G))), G >= 1)) {
            x();
            return;
          }
          _ = requestAnimationFrame(k);
        }
        const C = () => {
            g = 0;
          },
          P = () => {
            l.matches && x();
          },
          R = (N) => {
            N.key === "Escape" && x();
          };
        E();
        const F = new ResizeObserver(E);
        return (
          F.observe(o),
          document.addEventListener("visibilitychange", C),
          document.addEventListener("keydown", R),
          l.addEventListener("change", P),
          (_ = requestAnimationFrame(k)),
          () => {
            (v = !0),
              cancelAnimationFrame(_),
              F.disconnect(),
              (document.body.style.overflow = u),
              document.removeEventListener("visibilitychange", C),
              document.removeEventListener("keydown", R),
              l.removeEventListener("change", P);
          }
        );
      }, [t]),
      w.jsxs("div", {
        ref: n,
        className: "site-intro",
        children: [
          w.jsx("p", {
            className: "sr-only",
            children: t.join(" "),
          }),
          w.jsx("canvas", {
            ref: r,
            "aria-hidden": "true",
            className: "site-intro-canvas",
          }),
          w.jsx(LanguageButton, { onSwitch: e }),
          w.jsxs("button", {
            type: "button",
            className: "site-intro-skip",
            onClick: e,
            children: [
              ce.ui.skip + " ",
              w.jsx("span", { "aria-hidden": "true", children: "↗" }),
            ],
          }),
        ],
      })
    );
  }
  function uO() {
    const t = T.useRef(null);
    return (
      T.useLayoutEffect(() => {
        const e = W.context(() => {
          W.fromTo(
            t.current,
            { scaleX: 0 },
            {
              scaleX: 1,
              ease: "none",
              scrollTrigger: {
                start: 0,
                end: "max",
                scrub: 0.2,
                invalidateOnRefresh: !0,
              },
            },
          );
        });
        return () => e.revert();
      }, []),
      w.jsx("div", {
        ref: t,
        className: "site-scroll-progress",
        "aria-hidden": "true",
      })
    );
  }
  function cO() {
    const t = T.useRef(null);
    return (
      T.useEffect(() => {
        const e = t.current;
        if (!e || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
          return;
        let r = 0,
          n = window.innerWidth / 2,
          i = window.innerHeight / 2,
          s = n,
          o = i;
        const a = (u) => {
            (n = u.clientX),
              (i = u.clientY),
              r || (r = requestAnimationFrame(l));
          },
          l = () => {
            (s += (n - s) * 0.16),
              (o += (i - o) * 0.16),
              e.style.setProperty("--kx", `${s}px`),
              e.style.setProperty("--ky", `${o}px`),
              Math.abs(n - s) > 0.4 || Math.abs(i - o) > 0.4
                ? (r = requestAnimationFrame(l))
                : (r = 0);
          };
        return (
          window.addEventListener("pointermove", a, { passive: !0 }),
          () => {
            window.removeEventListener("pointermove", a),
              r && cancelAnimationFrame(r);
          }
        );
      }, []),
      w.jsxs("div", {
        ref: t,
        className: "kinetic-overlay",
        "aria-hidden": "true",
        children: [
          w.jsx("span", {
            className: "kinetic-overlay-line kinetic-overlay-line-x",
          }),
          w.jsx("span", {
            className: "kinetic-overlay-line kinetic-overlay-line-y",
          }),
          w.jsx("span", { className: "kinetic-overlay-cursor" }),
        ],
      })
    );
  }
  function hO() {
    const t = T.useRef(null);
    return (
      T.useEffect(() => {
        const e = t.current;
        if (!e || window.matchMedia("(prefers-reduced-motion: reduce)").matches)
          return;
        const r = e.getContext("2d", { alpha: !0 });
        if (!r) return;
        let n = 0,
          i = 0,
          s = 1,
          o = 0,
          a = 0,
          l = window.scrollY;
        const u = {
          x: window.innerWidth * 0.5,
          y: window.innerHeight * 0.5,
          active: !1,
        };
        let c = [];
        const h = () => {
            const _ = window.matchMedia("(pointer: coarse)").matches,
              v = _ ? 22 : 44;
            c = Array.from({ length: v }, (p, y) => ({
              x: Math.random() * n,
              y: Math.random() * i,
              vx: (Math.random() - 0.5) * (_ ? 0.18 : 0.32),
              vy: (Math.random() - 0.5) * (_ ? 0.14 : 0.24),
              size: 1.4 + Math.random() * (_ ? 2.2 : 3.6),
              hue: y % 3 === 0 ? 254 : y % 3 === 1 ? 184 : 14,
              phase: Math.random() * Math.PI * 2,
            }));
          },
          d = () => {
            (s = Math.min(window.devicePixelRatio || 1, 2)),
              (n = window.innerWidth),
              (i = window.innerHeight),
              (e.width = Math.round(n * s)),
              (e.height = Math.round(i * s)),
              (e.style.width = `${n}px`),
              (e.style.height = `${i}px`),
              r.setTransform(s, 0, 0, s, 0, 0),
              h();
          },
          f = (_) => {
            (u.x = _.clientX), (u.y = _.clientY), (u.active = !0);
          },
          m = () => {
            l = window.scrollY;
          },
          g = () => {
            (a += 0.008), r.clearRect(0, 0, n, i);
            const _ = Math.sin(l * 0.002 + a) * 0.5 + 0.5,
              v = r.createRadialGradient(
                u.x,
                u.y,
                0,
                u.x,
                u.y,
                Math.max(n, i) * 0.72,
              );
            v.addColorStop(
              0,
              u.active
                ? "rgba(124, 108, 242, 0.18)"
                : "rgba(124, 108, 242, 0.10)",
            ),
              v.addColorStop(0.34, `rgba(20, 184, 166, ${0.035 + _ * 0.035})`),
              v.addColorStop(1, "rgba(255, 255, 255, 0)"),
              (r.fillStyle = v),
              r.fillRect(0, 0, n, i),
              c.forEach((p, y) => {
                const x = p.x - u.x,
                  S = p.y - u.y,
                  E = Math.max(Math.sqrt(x * x + S * S), 1),
                  k = u.active ? Math.max(0, 1 - E / 260) : 0;
                (p.vx += (x / E) * k * 0.012),
                  (p.vy += (S / E) * k * 0.012),
                  (p.vx *= 0.992),
                  (p.vy *= 0.992),
                  (p.x += p.vx + Math.sin(a + p.phase) * 0.12),
                  (p.y += p.vy + Math.cos(a * 0.8 + p.phase) * 0.1),
                  p.x < -30 && (p.x = n + 30),
                  p.x > n + 30 && (p.x = -30),
                  p.y < -30 && (p.y = i + 30),
                  p.y > i + 30 && (p.y = -30);
                for (let C = y + 1; C < c.length; C += 1) {
                  const P = c[C],
                    R = P.x - p.x,
                    F = P.y - p.y,
                    N = Math.sqrt(R * R + F * F);
                  N < 150 &&
                    ((r.strokeStyle = `rgba(17, 17, 23, ${0.055 * (1 - N / 150)})`),
                    (r.lineWidth = 1),
                    r.beginPath(),
                    r.moveTo(p.x, p.y),
                    r.lineTo(P.x, P.y),
                    r.stroke());
                }
                (r.fillStyle = `hsla(${p.hue}, 78%, 60%, ${0.16 + k * 0.22})`),
                  r.beginPath(),
                  r.arc(p.x, p.y, p.size + k * 3, 0, Math.PI * 2),
                  r.fill();
              }),
              (r.strokeStyle = "rgba(124, 108, 242, 0.08)"),
              (r.lineWidth = 1);
            for (let p = 0; p < 3; p += 1)
              r.beginPath(),
                r.ellipse(
                  n * (0.18 + p * 0.3),
                  i * (0.18 + ((p + 1) % 3) * 0.22),
                  90 + Math.sin(a + p) * 25,
                  28 + Math.cos(a + p) * 10,
                  a * (p % 2 ? -0.7 : 0.7),
                  0,
                  Math.PI * 2,
                ),
                r.stroke();
            o = requestAnimationFrame(g);
          };
        return (
          d(),
          window.addEventListener("resize", d),
          window.addEventListener("pointermove", f, { passive: !0 }),
          window.addEventListener("scroll", m, { passive: !0 }),
          (o = requestAnimationFrame(g)),
          () => {
            cancelAnimationFrame(o),
              window.removeEventListener("resize", d),
              window.removeEventListener("pointermove", f),
              window.removeEventListener("scroll", m);
          }
        );
      }, []),
      w.jsx("canvas", {
        ref: t,
        className: "ambient-canvas",
        "aria-hidden": "true",
      })
    );
  }
  function dO() {
    return (
      T.useLayoutEffect(() => {
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
          return;
        const t = [],
          e = W.context(() => {
            Array.from(
              document.querySelectorAll("main section, section[id]:not(#top)"),
            ).forEach((n) => {
              n.classList.add("cinematic-section"),
                W.fromTo(
                  n,
                  { "--section-glow": 0, "--section-line": 0 },
                  {
                    "--section-glow": 1,
                    "--section-line": 1,
                    ease: "none",
                    scrollTrigger: {
                      trigger: n,
                      start: "top 84%",
                      end: "center 48%",
                      scrub: 0.8,
                    },
                  },
                );
              const i = n.querySelectorAll("h2, h3");
              W.fromTo(
                i,
                { filter: "blur(10px)", y: 34, opacity: 0.4 },
                {
                  filter: "blur(0px)",
                  y: 0,
                  opacity: 1,
                  duration: 0.9,
                  stagger: 0.08,
                  ease: "power3.out",
                  scrollTrigger: { trigger: n, start: "top 76%" },
                },
              );
            }),
              window.matchMedia("(pointer: coarse)").matches ||
                document
                  .querySelectorAll(
                    'a[href^="#"], button, .motion-card-shell, .toolkit-tile',
                  )
                  .forEach((n) => {
                    if (n.closest("[data-no-magnetic]")) return;
                    const i = n.matches(".motion-card-shell, .toolkit-tile")
                        ? 0.08
                        : 0.18,
                      s = (a) => {
                        const l = n.getBoundingClientRect(),
                          u = a.clientX - l.left - l.width / 2,
                          c = a.clientY - l.top - l.height / 2;
                        W.to(n, {
                          x: u * i,
                          y: c * i,
                          duration: 0.45,
                          ease: "power3.out",
                        });
                      },
                      o = () => {
                        W.to(n, {
                          x: 0,
                          y: 0,
                          duration: 0.75,
                          ease: "elastic.out(1, 0.45)",
                        });
                      };
                    n.addEventListener("mousemove", s),
                      n.addEventListener("mouseleave", o),
                      t.push(() => {
                        n.removeEventListener("mousemove", s),
                          n.removeEventListener("mouseleave", o);
                      });
                  }),
              W.to(".wordmark-huge", {
                backgroundPositionX: "140%",
                ease: "none",
                scrollTrigger: { start: 0, end: "max", scrub: 1 },
              }),
              J.refresh();
          });
        return () => {
          t.forEach((r) => r()), e.revert();
        };
      }, []),
      null
    );
  }
  const fO = {
      coral: ["#ff9a7b", "#ff6b4a"],
      teal: ["#7fe3d1", "#3ec9b0"],
      violet: ["#a99bff", "#7c6cf2"],
      sky: ["#8ec0ff", "#4f8ef7"],
      lime: ["#d7ef8a", "#b8d94a"],
    },
    ea = T.forwardRef(
      (
        {
          kind: t,
          color: e = "coral",
          size: r = 96,
          className: n = "",
          style: i,
        },
        s,
      ) => {
        const [o, a] = fO[e],
          l = `shape-${T.useId().replace(/:/g, "")}`;
        return w.jsx("div", {
          ref: s,
          className: `pointer-events-none will-change-transform drop-shadow-[0_18px_30px_rgba(0,0,0,0.14)] ${n}`,
          style: { width: r, height: r, ...i },
          children: w.jsxs("svg", {
            viewBox: "0 0 100 100",
            width: "100%",
            height: "100%",
            children: [
              w.jsx("defs", {
                children: w.jsxs("radialGradient", {
                  id: l,
                  cx: "35%",
                  cy: "30%",
                  r: "75%",
                  children: [
                    w.jsx("stop", { offset: "0%", stopColor: o }),
                    w.jsx("stop", { offset: "100%", stopColor: a }),
                  ],
                }),
              }),
              t === "sphere" &&
                w.jsx("circle", {
                  cx: "50",
                  cy: "50",
                  r: "42",
                  fill: `url(#${l})`,
                }),
              t === "cube" &&
                w.jsx("rect", {
                  x: "14",
                  y: "14",
                  width: "72",
                  height: "72",
                  rx: "18",
                  fill: `url(#${l})`,
                }),
              t === "pyramid" &&
                w.jsx("path", {
                  d: "M50 8 L92 88 L8 88 Z",
                  fill: `url(#${l})`,
                  strokeLinejoin: "round",
                }),
              t === "star" &&
                w.jsx("path", {
                  d: "M50 6c4 16 10 22 26 26-16 4-22 10-26 26-4-16-10-22-26-26 16-4 22-10 26-26Z",
                  fill: `url(#${l})`,
                }),
              t === "cylinder" &&
                w.jsxs(w.Fragment, {
                  children: [
                    w.jsx("rect", {
                      x: "20",
                      y: "22",
                      width: "60",
                      height: "56",
                      rx: "10",
                      fill: `url(#${l})`,
                    }),
                    w.jsx("ellipse", {
                      cx: "50",
                      cy: "22",
                      rx: "30",
                      ry: "10",
                      fill: o,
                      opacity: 0.9,
                    }),
                  ],
                }),
              t === "gem" &&
                w.jsx("path", {
                  d: "M50 10 L86 38 L64 90 L36 90 L14 38 Z",
                  fill: `url(#${l})`,
                }),
            ],
          }),
        });
      },
    );
  ea.displayName = "Shape";
  const wv = [
    {
      kind: "pyramid",
      color: "coral",
      size: 84,
      pos: "left-[4%] top-[12%]",
      drift: { x: -70, y: -46 },
    },
    {
      kind: "star",
      color: "teal",
      size: 74,
      pos: "right-[5%] top-[8%]",
      drift: { x: 76, y: -54 },
    },
    {
      kind: "sphere",
      color: "violet",
      size: 92,
      pos: "left-[5%] top-[58%]",
      drift: { x: -96, y: 34 },
    },
    {
      kind: "cylinder",
      color: "sky",
      size: 78,
      pos: "left-[7%] bottom-[7%]",
      drift: { x: -54, y: 76 },
    },
    {
      kind: "cube",
      color: "lime",
      size: 72,
      pos: "right-[7%] bottom-[9%]",
      drift: { x: 86, y: 64 },
    },
  ];
  function pO() {
    const ce = T.useContext(SiteLocale);
    const t = T.useRef(null),
      e = T.useRef(null),
      r = T.useRef(null),
      n = T.useRef(null),
      i = T.useRef(null),
      s = T.useRef(null),
      o = T.useRef(null),
      a = T.useRef(null),
      l = T.useRef(null),
      u = T.useRef(null),
      c = T.useRef([]),
      h = T.useRef([]);
    return (
      T.useLayoutEffect(() => {
        const d = W.matchMedia();
        return (
          d.add(
            {
              mobile: "(max-width: 639px)",
              desktop: "(min-width: 640px)",
              reduced: "(prefers-reduced-motion: reduce)",
            },
            () => {
              const f = W.context(() => {
                var p;
                const m = h.current.filter(Boolean);
                if (
                  window.matchMedia("(prefers-reduced-motion: reduce)").matches
                )
                  return;
                if (window.matchMedia("(max-width: 639px)").matches) {
                  W.timeline({ defaults: { ease: "power3.out" } })
                    .fromTo(
                      r.current,
                      { xPercent: 12, opacity: 0 },
                      { xPercent: 0, opacity: 1, duration: 1.3 },
                      0,
                    )
                    .fromTo(
                      i.current,
                      { y: 65, scale: 0.86, rotation: -5, opacity: 0 },
                      {
                        y: 0,
                        scale: 1,
                        rotation: 0,
                        opacity: 1,
                        duration: 1.25,
                      },
                      0.08,
                    )
                    .fromTo(
                      ".hero-title-word",
                      { yPercent: 110, rotation: 5 },
                      {
                        yPercent: 0,
                        rotation: 0,
                        duration: 0.85,
                        stagger: 0.09,
                      },
                      0.4,
                    )
                    .fromTo(
                      ((p = a.current) == null ? void 0 : p.children) || [],
                      { y: 18, opacity: 0 },
                      { y: 0, opacity: 1, duration: 0.65, stagger: 0.08 },
                      0.7,
                    )
                    .fromTo(
                      [l.current, u.current],
                      { y: 22, opacity: 0 },
                      { y: 0, opacity: 1, duration: 0.7, stagger: 0.12 },
                      0.9,
                    )
                    .fromTo(
                      ".hero-shape-arrival",
                      { scale: 0.35, rotation: -45, opacity: 0 },
                      {
                        scale: 1,
                        rotation: 0,
                        opacity: 1,
                        duration: 1.1,
                        stagger: 0.1,
                      },
                      0.18,
                    );
                  const x = W.timeline({
                    scrollTrigger: {
                      trigger: t.current,
                      start: "top top",
                      end: "bottom top",
                      scrub: 0.7,
                    },
                    defaults: { ease: "none" },
                  });
                  x
                    .to(e.current, { xPercent: -24, y: 95, duration: 1 }, 0)
                    .to(
                      n.current,
                      { y: 115, scale: 0.9, rotation: 4, duration: 1 },
                      0,
                    ),
                    c.current.forEach((k, C) => {
                      x.to(
                        k,
                        {
                          y: [-90, 130, -65, 75, -110][C],
                          x: C % 2 ? -14 : 14,
                          rotation: C % 2 ? -65 : 70,
                          duration: 1,
                        },
                        0,
                      );
                    });
                  const S = m.map((k, C) =>
                    W.to(k, {
                      y: C % 2 ? 10 : -10,
                      x: C % 2 ? -4 : 4,
                      rotation: C % 2 ? -12 : 12,
                      duration: 3.2 + C * 0.35,
                      ease: "sine.inOut",
                      repeat: -1,
                      yoyo: !0,
                      paused: !0,
                    }),
                  );
                  J.create({
                    trigger: t.current,
                    start: "top bottom",
                    end: "bottom top",
                    onToggle: (k) =>
                      S.forEach((C) => (k.isActive ? C.play() : C.pause())),
                  }).isActive && S.forEach((k) => k.play());
                  return;
                }
                W.timeline({ defaults: { ease: "expo.out" } })
                  .fromTo(
                    r.current,
                    { autoAlpha: 0, scale: 1.06 },
                    { autoAlpha: 1, scale: 1, duration: 1.2 },
                  )
                  .fromTo(
                    m,
                    { autoAlpha: 0, y: -30, scale: 0.6, rotate: -20 },
                    {
                      autoAlpha: 1,
                      y: 0,
                      scale: 1,
                      rotate: 0,
                      duration: 0.9,
                      stagger: 0.08,
                    },
                    "-=0.7",
                  )
                  .fromTo(
                    i.current,
                    { autoAlpha: 0, scale: 0.9, y: 24 },
                    { autoAlpha: 1, scale: 1, y: 0, duration: 1 },
                    "-=0.6",
                  )
                  .fromTo(
                    o.current,
                    { autoAlpha: 0, y: 24 },
                    { autoAlpha: 1, y: 0, duration: 0.7 },
                    "-=0.55",
                  )
                  .fromTo(
                    a.current,
                    { autoAlpha: 0, y: 16 },
                    { autoAlpha: 1, y: 0, duration: 0.6 },
                    "-=0.35",
                  )
                  .fromTo(
                    l.current,
                    { autoAlpha: 0, y: 16 },
                    { autoAlpha: 1, y: 0, duration: 0.6 },
                    "-=0.4",
                  )
                  .fromTo(
                    u.current,
                    { autoAlpha: 0, y: 16 },
                    { autoAlpha: 1, y: 0, duration: 0.6 },
                    "-=0.4",
                  );
                const _ = window.matchMedia("(max-width: 639px)").matches,
                  v = W.timeline({
                    scrollTrigger: {
                      trigger: t.current,
                      start: "top top",
                      end: _ ? "bottom top" : "+=130%",
                      scrub: 0.6,
                      pin: !_,
                      pinSpacing: !0,
                    },
                  });
                if (
                  (v
                    .to(
                      e.current,
                      {
                        ease: "none",
                        keyframes: {
                          "0%": { y: 0, scale: 1, autoAlpha: 1 },
                          "20%": { y: -10, scale: 1.02 },
                          "55%": { y: -26, scale: 1.06, autoAlpha: 0.85 },
                          "100%": { y: -48, scale: 1.12, autoAlpha: 0 },
                        },
                      },
                      0,
                    )
                    .to(
                      n.current,
                      {
                        ease: "none",
                        keyframes: {
                          "0%": { y: 0, scale: 0.96, autoAlpha: 1 },
                          "20%": { y: -14, scale: 1 },
                          "55%": { y: -38, scale: 1.02, autoAlpha: 1 },
                          "100%": { y: -70, scale: 1.05, autoAlpha: 0 },
                        },
                      },
                      0,
                    )
                    .to(
                      s.current,
                      {
                        ease: "none",
                        keyframes: {
                          "0%": { y: 0, scale: 1, autoAlpha: 1 },
                          "20%": { y: -6 },
                          "55%": { y: -32, scale: 0.98, autoAlpha: 0.9 },
                          "100%": { y: -84, scale: 0.9, autoAlpha: 0 },
                        },
                      },
                      0,
                    ),
                  wv.forEach((y, x) => {
                    const S = c.current[x];
                    if (!S) return;
                    const E = x % 2 === 0 ? 12 : -12,
                      k = x % 2 === 0 ? 30 : -30;
                    v.to(
                      S,
                      {
                        ease: "none",
                        keyframes: {
                          "0%": { x: 0, y: 0, rotate: 0 },
                          "35%": { rotate: E },
                          "100%": {
                            x: y.drift.x * (_ ? 0.25 : 1),
                            y: y.drift.y * (_ ? 0.4 : 1),
                            rotate: k,
                          },
                        },
                      },
                      0,
                    );
                  }),
                  !window.matchMedia("(prefers-reduced-motion: reduce)")
                    .matches)
                ) {
                  const y = m.map((x, S) =>
                    W.to(x, {
                      y: `+=${(10 + S * 3) * (_ ? 0.5 : 1)}`,
                      rotate: `+=${8 + S * 2}`,
                      duration: 3.5 + S * 0.6,
                      delay: 1.6 + S * 0.15,
                      ease: "sine.inOut",
                      yoyo: !0,
                      repeat: -1,
                      paused: !0,
                    }),
                  );
                  J.create({
                    trigger: t.current,
                    start: "top bottom",
                    end: "bottom top",
                    onToggle: (x) =>
                      y.forEach((S) => (x.isActive ? S.play() : S.pause())),
                    onRefresh: (x) =>
                      y.forEach((S) => (x.isActive ? S.play() : S.pause())),
                  });
                }
              }, t);
              return () => f.revert();
            },
          ),
          () => d.revert()
        );
      }, []),
      w.jsxs("section", {
        id: "top",
        ref: t,
        className:
          "relative flex min-h-[100svh] flex-col items-center justify-center overflow-hidden px-6 py-28",
        children: [
          w.jsx("div", {
            className:
              "pointer-events-none absolute inset-x-0 top-1/2 -translate-y-1/2 overflow-hidden",
            children: w.jsx("div", {
              ref: e,
              children: w.jsxs("div", {
                ref: r,
                "aria-hidden": !0,
                className:
                  "wordmark-huge select-none whitespace-nowrap text-center text-[26vw] text-ink/[0.08] sm:text-[20vw]",
                children: [ce.wordmark, " ", ce.wordmark],
              }),
            }),
          }),
          wv.map((d, f) =>
            w.jsx(
              "div",
              {
                "aria-hidden": "true",
                className: `hero-shape hero-shape-${f} pointer-events-none absolute ${d.pos} z-10`,
                children: w.jsx("div", {
                  ref: (m) => (c.current[f] = m),
                  children: w.jsx("div", {
                    className: "hero-shape-arrival",
                    children: w.jsx(ea, {
                      ref: (m) => (h.current[f] = m),
                      kind: d.kind,
                      color: d.color,
                      size: d.size,
                      className: "hero-shape-art",
                    }),
                  }),
                }),
              },
              d.kind + f,
            ),
          ),
          w.jsx("div", {
            ref: n,
            className: "relative z-20",
            children: w.jsx("div", {
              ref: i,
              className: "hero-image",
              children: w.jsx(Portrait, {}),
            }),
          }),
          w.jsxs("div", {
            ref: s,
            className:
              "hero-content relative z-20 -mt-2 flex flex-col items-center text-center sm:-mt-4",
            children: [
              w.jsx("h1", {
                ref: o,
                className:
                  "font-display text-[11vw] font-800 leading-[0.95] text-ink sm:text-[64px]",
                children: [ce.tagline, ce.name].map((text, index) =>
                  w.jsx(
                    "span",
                    {
                      className: "title-part",
                      children: w.jsx("span", {
                        className: "hero-title-word inline-block",
                        children: text,
                      }),
                    },
                    index,
                  ),
                ),
              }),
              w.jsx("div", {
                ref: a,
                className: "role-line",

                children: ce.roles.map((d, f) =>
                  w.jsxs(
                    "span",
                    {
                      className: "flex items-center gap-2",
                      children: [
                        f > 0 &&
                          w.jsx("span", {
                            className: "h-1 w-1 rounded-full bg-accent/60",
                            "aria-hidden": !0,
                          }),
                        d,
                      ],
                    },
                    f,
                  ),
                ),
              }),
              w.jsx("p", {
                className:
                  "mx-auto mt-6 max-w-md text-[15px] text-mist sm:text-[16px]",
                ref: l,
                children: ce.heroSub,
              }),
              w.jsx("div", {
                ref: u,
                className: "hero-actions",
                children: [
                  w.jsxs("a", {
                    href: "#contact",
                    onClick: sectionLink("#contact"),
                    className: "solid-button",
                    children: [
                      ce.ui.contact,
                      w.jsx("span", { "aria-hidden": true, children: "↗" }),
                    ],
                  }),
                  w.jsx(ResumeLink, {}),
                ],
              }),
            ],
          }),
        ],
      })
    );
  }
  function Ph({ children: t }) {
    const e = T.useRef(null);
    return (
      T.useLayoutEffect(() => {
        const r = W.matchMedia();
        return (
          r.add("(prefers-reduced-motion: no-preference)", () => {
            const n = W.context(() => {
              W.fromTo(
                e.current,
                { backgroundPosition: "100% center" },
                {
                  backgroundPosition: "0% center",
                  duration: 1.8,
                  ease: "none",
                  scrollTrigger: {
                    trigger: e.current,
                    start: "top 92%",
                    toggleActions: "play none none reverse",
                  },
                },
              );
            }, e);
            return () => n.revert();
          }),
          () => r.revert()
        );
      }, []),
      w.jsx("span", { ref: e, className: "text-shimmer", children: t })
    );
  }
  function mO() {
    const ce = T.useContext(SiteLocale);
    const t = T.useRef(null),
      e = T.useRef(null),
      r = T.useRef(null),
      n = T.useRef([]),
      i = T.useRef(null),
      s = T.useRef(null),
      o = T.useRef(null),
      a = T.useRef(null);
    return (
      T.useLayoutEffect(() => {
        const l = W.context(() => {
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
            return;
          const u = W.timeline({
            scrollTrigger: { trigger: t.current, start: "top 75%" },
          });
          n.current.filter(Boolean),
            u
              .fromTo(
                e.current,
                { autoAlpha: 0, y: 16 },
                { autoAlpha: 1, y: 0, duration: 0.6 },
              )
              .fromTo(
                [o.current, a.current],
                { autoAlpha: 0, scale: 0.7, rotate: -16 },
                {
                  autoAlpha: 1,
                  scale: 1,
                  rotate: 0,
                  duration: 0.9,
                  stagger: 0.12,
                },
                "-=0.6",
              ),
            W.to(i.current, {
              y: -60,
              rotate: -18,
              ease: "none",
              scrollTrigger: {
                trigger: t.current,
                start: "top bottom",
                end: "bottom top",
                scrub: !0,
              },
            }),
            W.to(s.current, {
              y: 60,
              rotate: 18,
              ease: "none",
              scrollTrigger: {
                trigger: t.current,
                start: "top bottom",
                end: "bottom top",
                scrub: !0,
              },
            });
        }, t);
        return () => l.revert();
      }, []),
      w.jsxs("section", {
        id: "about",
        ref: t,
        className: "relative overflow-hidden px-6 py-32 sm:py-40",
        children: [
          w.jsx("div", {
            "aria-hidden": "true",
            className:
              "about-shape about-shape-left absolute left-[6%] top-1/2 -translate-y-1/2",
            children: w.jsx("div", {
              ref: i,
              children: w.jsx(ea, {
                ref: o,
                kind: "cube",
                color: "violet",
                size: 120,
              }),
            }),
          }),
          w.jsx("div", {
            "aria-hidden": "true",
            className:
              "about-shape about-shape-right absolute right-[6%] top-1/2 -translate-y-1/2",
            children: w.jsx("div", {
              ref: s,
              children: w.jsx(ea, {
                ref: a,
                kind: "gem",
                color: "sky",
                size: 120,
              }),
            }),
          }),
          w.jsxs("div", {
            className: "relative z-10 mx-auto max-w-2xl text-center",
            children: [
              w.jsxs("div", {
                ref: e,
                className:
                  "mb-6 flex items-center justify-center gap-2 text-[13px] font-semibold text-mist",
                children: [
                  w.jsx("span", {
                    className: "contact-spark h-1.5 w-1.5 rounded-sm bg-ink",
                  }),
                  w.jsx(Ph, { children: ce.about.label }),
                ],
              }),
              w.jsx("h2", {
                ref: r,
                className:
                  "font-display text-[9vw] font-800 leading-[1.05] text-ink sm:text-[42px]",
                children: w.jsx(zs, {
                  per: "char",
                  children: ce.about.heading,
                }),
              }),
              w.jsx("div", {
                className:
                  "mt-8 space-y-5 text-[16px] leading-relaxed text-mist",
                children: ce.about.paragraphs.map((l, u) =>
                  w.jsx(
                    "p",
                    {
                      ref: (c) => (n.current[u] = c),
                      children: w.jsx(zs, { preset: "scroll", children: l }),
                    },
                    l,
                  ),
                ),
              }),
            ],
          }),
        ],
      })
    );
  }
  function gO({ children: t, reverse: e = !1, paused: r = !1 }) {
    const n = T.useRef(null);
    return (
      T.useEffect(() => {
        const i = n.current;
        if (!i) return;
        const s = new IntersectionObserver(([o]) => {
          i.dataset.visible = String(o.isIntersecting);
        });
        return s.observe(i), () => s.disconnect();
      }, []),
      w.jsx("div", {
        ref: n,
        className: "infinite-slider",
        "data-paused": r,
        "data-reverse": e,
        children: w.jsxs("div", {
          className: "infinite-slider-track",
          children: [
            w.jsx("div", { className: "infinite-slider-group", children: t }),
            w.jsx("div", {
              "aria-hidden": "true",
              className: "infinite-slider-group infinite-slider-copy",
              children: t,
            }),
          ],
        }),
      })
    );
  }
  function vO() {
    const ce = T.useContext(SiteLocale);
    const [t, e] = T.useState(!1),
      r = [ce.stack.slice(0, 6), ce.stack.slice(6)];
    return w.jsxs("section", {
      id: "stack",
      className: "toolkit-section relative py-24 sm:py-32",
      children: [
        w.jsxs("div", {
          className: "mx-auto mb-12 max-w-lg px-6 text-center",
          children: [
            w.jsx("p", {
              className:
                "mb-4 text-sm font-semibold uppercase tracking-[.16em] text-mist",
              children: w.jsx(Ph, { children: ce.ui.tools }),
            }),
            w.jsx("h2", {
              className:
                "font-display text-[8vw] font-800 leading-tight text-ink sm:text-[42px]",
              children: w.jsx(zs, {
                per: "char",
                children: ce.ui.toolsHeading,
              }),
            }),
          ],
        }),
        w.jsx("div", {
          className: "toolkit-rows",
          children: r.map((n, i) =>
            w.jsx(
              gO,
              {
                reverse: i === 1,
                paused: t,
                children: n.map((s, o) =>
                  w.jsxs(
                    "div",
                    {
                      className: `toolkit-tile toolkit-tone-${(o + i) % 3}`,
                      children: [
                        w.jsx("span", {
                          "aria-hidden": "true",
                          className: "toolkit-symbol",
                          children: s.slice(0, 2),
                        }),
                        w.jsx("span", {
                          className: "toolkit-name",
                          children: s,
                        }),
                        w.jsx("span", {
                          "aria-hidden": "true",
                          className: "toolkit-arrow",
                          children: "↗",
                        }),
                      ],
                    },
                    s,
                  ),
                ),
              },
              i,
            ),
          ),
        }),
        w.jsx("div", {
          className: "mt-7 text-center",
          children: w.jsx("button", {
            type: "button",
            onClick: () => e((n) => !n),
            "aria-pressed": t,
            className:
              "toolkit-pause min-h-11 rounded-full border border-line px-5 py-2 text-sm text-mist",
            children: t ? ce.ui.play : ce.ui.pause,
          }),
        }),
      ],
    });
  }
  const yO = [
    "sphere",
    "cylinder",
    "gem",
    "star",
    "cube",
    "pyramid",
    "gem",
    "cube",
  ];
  function _O() {
    const ce = T.useContext(SiteLocale);
    const t = T.useRef(null);
    return (
      T.useLayoutEffect(() => {
        const e = W.matchMedia();
        return (
          e.add(
            "(max-width: 639px) and (prefers-reduced-motion: no-preference)",
            () => {
              const r = W.context(() => {
                const n = W.utils.toArray(".mobile-service-card");
                n.forEach((i, s) => {
                  const o = i.querySelector(".mobile-service-content"),
                    a = i.querySelector(".mobile-service-shape");
                  W.fromTo(
                    o,
                    { y: 30, opacity: 0.35 },
                    {
                      y: 0,
                      opacity: 1,
                      ease: "none",
                      scrollTrigger: {
                        trigger: i,
                        start: "top 92%",
                        end: "top 52%",
                        scrub: 0.45,
                      },
                    },
                  ),
                    W.fromTo(
                      a,
                      { y: 20, rotation: -30, scale: 0.8 },
                      {
                        y: -12,
                        rotation: 35,
                        scale: 1.08,
                        ease: "none",
                        scrollTrigger: {
                          trigger: i,
                          start: "top bottom",
                          end: "bottom top",
                          scrub: 0.65,
                        },
                      },
                    ),
                    s < n.length - 1 &&
                      W.to(i, {
                        scale: 0.94,
                        opacity: 0.65,
                        ease: "none",
                        scrollTrigger: {
                          trigger: n[s + 1],
                          start: "top 65%",
                          end: "top 110px",
                          scrub: 0.5,
                        },
                      });
                });
              }, t);
              return () => r.revert();
            },
          ),
          () => e.revert()
        );
      }, []),
      w.jsxs("section", {
        ref: t,
        className: "mobile-services sm:hidden",
        "aria-label": ce.ui.experience,
        children: [
          w.jsxs("div", {
            className: "mobile-services-heading",
            children: [
              w.jsx("h2", { children: ce.ui.experience }),
              w.jsx("span", { children: ce.ui.explore }),
            ],
          }),
          w.jsx("div", {
            className: "mobile-service-deck",
            children: ce.experience.map((e, r) =>
              w.jsxs(
                "article",
                {
                  className: "mobile-service-card",
                  children: [
                    w.jsxs("div", {
                      className: "mobile-service-top",
                      children: [
                        w.jsx("span", { children: e.period }),
                        w.jsx("div", {
                          className: "mobile-service-shape",
                          "aria-hidden": "true",
                          children: w.jsx(ea, {
                            kind: yO[r],
                            color: r % 2 ? "teal" : "violet",
                            size: 78,
                          }),
                        }),
                      ],
                    }),
                    w.jsxs("div", {
                      className: "mobile-service-content",
                      children: [
                        w.jsx("h3", { children: e.title }),
                        w.jsx("strong", {
                          className: "org",
                          children: e.organization,
                        }),
                        w.jsx("p", { children: e.body }),
                        w.jsxs("a", {
                          href: "#contact",
                          onClick: sectionLink("#contact"),
                          children: [
                            ce.ui.contact,
                            w.jsx("span", {
                              "aria-hidden": "true",
                              children: "↗",
                            }),
                          ],
                        }),
                      ],
                    }),
                  ],
                },
                r,
              ),
            ),
          }),
        ],
      })
    );
  }
  const wO = [
    { kind: "sphere", color: "coral" },
    { kind: "cylinder", color: "lime" },
    { kind: "gem", color: "sky" },
    { kind: "star", color: "coral" },
    { kind: "cube", color: "violet" },
    { kind: "pyramid", color: "teal" },
    { kind: "gem", color: "violet" },
    { kind: "cube", color: "lime" },
  ];
  function xO() {
    const ce = T.useContext(SiteLocale);
    const experiences = ce.experience;
    const t = T.useRef(null),
      e = T.useRef(null),
      r = T.useRef([]),
      n = T.useRef([]),
      i = T.useRef([]);
    return (
      T.useLayoutEffect(() => {
        const s = W.matchMedia();
        return (
          s.add(
            "(min-width: 640px) and (prefers-reduced-motion: no-preference)",
            () => {
              const o = W.context(() => {
                const a = ce.experience,
                  l = window.matchMedia(
                    "(prefers-reduced-motion: reduce)",
                  ).matches,
                  u = window.matchMedia("(max-width: 639px)").matches,
                  c = l ? 200 : window.innerHeight * (u ? 0.55 : 0.85);
                W.set(r.current.slice(1), { autoAlpha: 0, y: 40, scale: 0.96 }),
                  W.set(r.current[0], { autoAlpha: 1, y: 0, scale: 1 }),
                  W.set(n.current.slice(1), {
                    autoAlpha: 0,
                    scale: 0.5,
                    y: 50,
                    rotate: -30,
                  }),
                  W.set(n.current[0], {
                    autoAlpha: 1,
                    scale: 1,
                    y: 0,
                    rotate: 0,
                  });
                const h = (f) => {
                  i.current.forEach((m, g) => {
                    m &&
                      W.to(m, {
                        scale: g === f ? 1.6 : 1,
                        backgroundColor: g === f ? "#7c6cf2" : "#e7e7ea",
                        duration: 0.3,
                      });
                  });
                };
                h(0);
                const d = W.timeline({
                  scrollTrigger: {
                    trigger: t.current,
                    start: "top top",
                    end: () => `+=${a.length * c}`,
                    scrub: 0.8,
                    pin: e.current,
                    anticipatePin: 1,
                    onUpdate: (f) => h(Math.round(f.progress * (a.length - 1))),
                  },
                });
                a.forEach((f, m) => {
                  if (m === 0) return;
                  const g = m - 0.35;
                  d.to(
                    r.current[m - 1],
                    {
                      autoAlpha: 0,
                      y: -50,
                      scale: 0.96,
                      duration: 0.35,
                      ease: "power2.in",
                    },
                    g,
                  )
                    .to(
                      n.current[m - 1],
                      {
                        autoAlpha: 0,
                        y: -60,
                        scale: 0.6,
                        rotate: 30,
                        duration: 0.35,
                        ease: "power2.in",
                      },
                      g,
                    )
                    .to(
                      r.current[m],
                      {
                        autoAlpha: 1,
                        y: 0,
                        scale: 1,
                        duration: 0.4,
                        ease: "power2.out",
                      },
                      g + 0.1,
                    )
                    .to(
                      n.current[m],
                      {
                        autoAlpha: 1,
                        y: 0,
                        scale: 1,
                        rotate: 0,
                        duration: 0.45,
                        ease: "back.out(1.5)",
                      },
                      g + 0.1,
                    );
                });
              }, t);
              return () => o.revert();
            },
          ),
          () => s.revert()
        );
      }, []),
      w.jsxs("section", {
        id: "experience",
        ref: t,
        className: "relative",
        children: [
          w.jsx(_O, {}),
          w.jsxs("div", {
            ref: e,
            className:
              "service-motion-stage relative hidden min-h-[100svh] items-center overflow-hidden px-6 sm:flex",
            children: [
              w.jsx("div", {
                className:
                  "absolute right-4 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-center gap-2.5 sm:flex lg:right-8",
                children: ce.experience.map((s, o) =>
                  w.jsx(
                    "span",
                    {
                      ref: (a) => (i.current[o] = a),
                      className: "h-1.5 w-1.5 rounded-full bg-line",
                    },
                    o,
                  ),
                ),
              }),
              w.jsxs("div", {
                className:
                  "mx-auto grid w-full max-w-5xl grid-cols-1 items-center gap-8 sm:grid-cols-2",
                children: [
                  w.jsx("div", {
                    className:
                      "relative order-2 flex h-[220px] items-center justify-center sm:order-1 sm:h-[320px]",
                    children: wO.slice(0, experiences.length).map((s, o) =>
                      w.jsx(
                        "div",
                        {
                          className: "absolute",
                          ref: (a) => (n.current[o] = a),
                          children: w.jsx(ea, {
                            kind: s.kind,
                            color: s.color,
                            size: 140,
                          }),
                        },
                        o,
                      ),
                    ),
                  }),
                  w.jsx("div", {
                    className:
                      "relative order-1 h-[220px] sm:order-2 sm:h-[280px]",
                    children: ce.experience.map((s, o) =>
                      w.jsxs(
                        "div",
                        {
                          ref: (a) => (r.current[o] = a),
                          className:
                            "absolute inset-0 flex flex-col justify-center",
                          children: [
                            w.jsx("span", {
                              className:
                                "mb-4 select-none font-display text-[64px] font-800 leading-none text-ink/10 sm:text-[88px]",
                              children: String(o + 1).padStart(2, "0"),
                            }),
                            w.jsx("h3", {
                              className:
                                "font-display text-[7vw] font-800 leading-tight text-ink sm:text-[30px]",
                              children: s.title,
                            }),
                            w.jsxs("strong", {
                              className: "org",
                              children: [
                                s.organization,
                                " · ",
                                w.jsx("bdi", { children: s.period }),
                              ],
                            }),
                            w.jsx("p", {
                              className:
                                "mt-3 max-w-sm text-[15px] leading-relaxed text-mist",
                              children: s.body,
                            }),
                          ],
                        },
                        o,
                      ),
                    ),
                  }),
                ],
              }),
            ],
          }),
        ],
      })
    );
  }

  function EO() {
    const ce = T.useContext(SiteLocale);
    const t = T.useRef(null),
      e = T.useRef(null),
      r = ce.projects;
    return (
      T.useLayoutEffect(() => {
        const o = W.context(() => {
          if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
            return;
          (e.current ? Array.from(e.current.children) : []).forEach((l, u) => {
            W.fromTo(
              l,
              {
                autoAlpha: 0,
                y: u % 2 === 0 ? 70 : 90,
                scale: 0.96,
                rotation: u % 2 ? 2 : -2,
              },
              {
                autoAlpha: 1,
                y: 0,
                scale: 1,
                rotation: 0,
                duration: 0.9,
                ease: "power3.out",
                scrollTrigger: { trigger: l, start: "top 88%" },
              },
            );
            const c = l.querySelector("[data-project-image-layer]");
            c &&
              W.fromTo(
                c,
                { yPercent: -3 },
                {
                  yPercent: 3,
                  ease: "none",
                  scrollTrigger: {
                    trigger: l,
                    start: "top bottom",
                    end: "bottom top",
                    scrub: 0.6,
                  },
                },
              );
          });
        }, t);
        return () => o.revert();
      }, [r.length]),
      w.jsxs("section", {
        id: "projects",
        ref: t,
        className: "px-6 py-28 sm:py-36",
        children: [
          w.jsx(Heading, { label: ce.ui.work, title: ce.ui.projects }),

          w.jsx("div", {
            ref: e,
            className:
              "mx-auto grid max-w-5xl grid-cols-1 gap-x-6 gap-y-14 sm:grid-cols-2",
            children: r.map((o, a) => {
              const c = w.jsxs("div", {
                className:
                  "project-motion-frame group relative aspect-[4/3] w-full overflow-hidden rounded-3xl bg-line",
                style: { marginTop: a % 2 === 1 ? "2.5rem" : 0 },
                children: [
                  o.cover_image &&
                    w.jsx("div", {
                      "data-project-image-layer": !0,
                      className: "h-full w-full",
                      children: w.jsx("img", {
                        src: o.cover_image,
                        alt: o.title,
                        loading: "lazy",
                        className: "h-full w-full object-cover",
                      }),
                    }),
                  w.jsx("span", {
                    className: "project-sheen",
                    "aria-hidden": "true",
                  }),
                  w.jsx("div", {
                    className:
                      "project-motion-caption absolute inset-0 flex items-end bg-gradient-to-t from-black/55 via-black/0 to-black/0 p-6 opacity-0 transition-opacity duration-500 group-hover:opacity-100",
                    children: w.jsxs("span", {
                      className:
                        "inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-[13px] font-semibold text-ink",
                      children: [
                        ce.ui.view,
                        w.jsx("span", {
                          className:
                            "inline-block transition-transform duration-500 group-hover:translate-x-1 group-hover:-translate-y-1",
                          children: "↗",
                        }),
                      ],
                    }),
                  }),
                ],
              });
              return w.jsxs(
                "div",
                {
                  className: "group/card",
                  children: [
                    w.jsx(bl, { to: "/projects/" + o.slug, children: c }),

                    w.jsxs("div", {
                      className: "mt-4 flex items-center justify-between",

                      children: [
                        w.jsx("h3", {
                          className:
                            "text-[16px] font-semibold text-ink transition-transform duration-500 group-hover/card:translate-x-1.5",
                          children: w.jsx("bdi", { children: o.title }),
                        }),
                        o.category &&
                          w.jsx("span", {
                            className:
                              "text-[13px] text-mist transition-opacity duration-500 group-hover/card:opacity-50",
                            children: o.category,
                          }),
                      ],
                    }),
                  ],
                },
                o.id,
              );
            }),
          }),
        ],
      })
    );
  }

  function RepoSymbol({ category }) {
    const h = T.createElement;
    const lines = {
      data: "M4 20V12M10 20V5M16 20V9M22 20V2",
      automation: "M13 2 4 14H11L10 22 20 9H13Z",
      ai: "M10 3Q10 12 2 12Q10 12 10 21Q10 12 18 12Q10 12 10 3M19 2V8M16 5H22",
      systems: "M9 5H3V17H21V5H15M8 21H16M12 17V21M6 11H9L11 8 13 14 15 11H18",
      web: "M8 6 2 12 8 18M16 6 22 12 16 18M14 3 10 21",
      python:
        "M4 5H20Q22 5 22 7V18Q22 20 20 20H4Q2 20 2 18V7Q2 5 4 5M6 10 9 13 6 16M13 16H17",
    };
    return h(
      "span",
      { className: "repo-mark mark-" + category, "aria-hidden": true },
      h(
        "svg",
        {
          width: 24,
          height: 24,
          viewBox: "0 0 24 24",
          stroke: "currentColor",
          fill: "none",
          strokeWidth: 1.9,
          strokeLinecap: "round",
          strokeLinejoin: "round",
        },
        h("path", { d: lines[category] || lines.web }),
      ),
    );
  }
  function GithubCollection() {
    const ce = T.useContext(SiteLocale),
      h = T.createElement,
      copy = ce.library;
    const [query, setQuery] = T.useState(""),
      [kind, setKind] = T.useState("all"),
      [expanded, setExpanded] = T.useState(false);
    const [preview, setPreview] = T.useState(null),
      dialog = T.useRef(null);
    const normalize = (value) =>
      value
        .toLowerCase()
        .normalize("NFKD")
        .replace(/[\u064B-\u065F\u0670\u0640]/g, "")
        .replace(/[أإآ]/g, "ا");
    const terms = normalize(query).trim().split(/\s+/);
    const matches = ce.repositories.filter((item) => {
      if (kind !== "all" && item.category !== kind) return false;
      const search = normalize(
        [
          item.title,
          item.repo,
          item.tech,
          item.en,
          item.ar,
          window.siteContent.ar.library.categories[item.category],
          window.siteContent.en.library.categories[item.category],
        ].join(" "),
      );
      return terms.every((t) => search.includes(t));
    });
    const items = expanded ? matches : matches.slice(0, 6);
    T.useLayoutEffect(() => {
      const frame = requestAnimationFrame(() => {
        J.refresh();
        Fr?.resize();
      });
      return () => cancelAnimationFrame(frame);
    }, [items.length, query, kind, ce]);
    T.useEffect(() => {
      if (preview && !dialog.current.open) dialog.current.showModal();
    }, [preview]);
    function choose(category) {
      setKind(category);
      setExpanded(false);
    }
    function showMore() {
      if (expanded) scrollToSection("#github", true);
      setExpanded(!expanded);
    }
    return h(
      "section",
      {
        id: "github",
        className: "repository-section",
        "data-no-magnetic": true,
        "aria-labelledby": "repo-title",
      },
      h(
        "div",
        { className: "repository-wrap" },
        h(
          "div",
          { className: "repository-head" },
          h(
            "h2",
            { className: "font-display", id: "repo-title" },
            copy.heading,
            h("sup", null, ce.repositories.length),
          ),
          h(
            "a",
            {
              href: ce.social.github,
              target: "_blank",
              rel: "noopener noreferrer",
            },
            copy.profile,
            " ↗",
          ),
        ),
        h(
          "div",
          { className: "repo-controls" },
          h(
            "div",
            { className: "repo-filters" },
            Object.entries(copy.categories).map(([key, label]) =>
              h(
                "button",
                {
                  key,
                  type: "button",
                  "aria-pressed": key === kind,
                  onClick: () => choose(key),
                },
                label,
              ),
            ),
          ),
          h(
            "label",
            { className: "repo-search" },
            h(
              "svg",
              {
                viewBox: "0 0 24 24",
                width: 19,
                height: 19,
                fill: "none",
                stroke: "currentColor",
                strokeWidth: 1.8,
                "aria-hidden": true,
              },
              h("circle", { cx: 10, cy: 10, r: 6.8 }),
              h("path", { d: "m15 15 6 6" }),
            ),
            h("input", {
              type: "search",
              "aria-label": copy.search,
              placeholder: copy.search,
              value: query,
              onChange: (e) => {
                setQuery(e.target.value);
                setExpanded(false);
              },
            }),
          ),
        ),
        h(
          "p",
          { className: "repo-count", "aria-live": "polite" },
          copy.results,
          " ",
          h("bdi", { dir: "ltr" }, items.length, " / ", matches.length),
        ),
        items.length === 0 &&
          h(
            "div",
            { className: "nothing-found" },
            h("p", null, copy.empty),
            h(
              "button",
              {
                type: "button",
                onClick: () => {
                  setQuery("");
                  choose("all");
                },
              },
              copy.reset,
            ),
          ),
        h(
          "div",
          { className: "repo-grid" },
          items.map((item) => {
            const link =
              ce.social.github.replace(/\/$/, "") +
              "/" +
              encodeURIComponent(item.repo);
            return h(
              "article",
              { key: item.repo, className: "repo-row" },
              h(
                "div",
                { className: "repo-title" },
                h(RepoSymbol, { category: item.category }),
                h(
                  "div",
                  null,
                  h("h3", { dir: "ltr" }, item.title),
                  h("span", { dir: "ltr" }, item.tech),
                ),
              ),
              h("p", null, item[ce.lang]),
              h(
                "div",
                { className: "repo-actions" },
                h(
                  "a",
                  {
                    href: link,
                    target: "_blank",
                    rel: "noopener noreferrer",
                    "aria-label": copy.see + " · " + item.title,
                  },
                  copy.see,
                  " ↗",
                ),
                item.chart &&
                  h(
                    "button",
                    {
                      type: "button",
                      onClick: () => setPreview(item),
                      "aria-haspopup": "dialog",
                    },
                    h(
                      "svg",
                      {
                        width: 17,
                        height: 17,
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        strokeWidth: 1.7,
                        "aria-hidden": true,
                      },
                      h("path", { d: "M3 3V21H22M7 16 12 9 16 13 21 5" }),
                    ),
                    copy.chart,
                  ),
              ),
            );
          }),
        ),
        matches.length > 6 &&
          h(
            "button",
            {
              type: "button",
              className: "more-repos",
              "aria-expanded": expanded,
              onClick: showMore,
            },
            expanded ? copy.less : copy.more,
            h("span", { "aria-hidden": true }, expanded ? "↑" : "↓"),
          ),
        h(
          "dialog",
          {
            ref: dialog,
            className: "chart-dialog",
            "aria-labelledby": "chart-title",
            "data-lenis-prevent": true,
            onClose: () => setPreview(null),
            onClick: (e) => {
              if (e.target === e.currentTarget) e.currentTarget.close();
            },
          },
          preview &&
            h(
              "div",
              null,
              h(
                "div",
                { className: "chart-heading" },
                h("strong", { id: "chart-title", dir: "ltr" }, preview.title),
                h(
                  "button",
                  {
                    type: "button",
                    "aria-label": copy.close,
                    onClick: () => dialog.current.close(),
                  },
                  "×",
                ),
              ),
              h("img", {
                src: preview.chart,
                alt: preview.title + " · " + preview[ce.lang],
              }),
              h("p", null, preview[ce.lang]),
            ),
        ),
      ),
    );
  }

  function OO() {
    return w.jsxs(w.Fragment, {
      children: [
        w.jsx(pO, {}),
        w.jsx(mO, {}),
        w.jsx(vO, {}),
        w.jsx(xO, {}),

        w.jsx(EO, {}),
        w.jsx(GithubCollection, {}),
        w.jsx(Education, {}),
        w.jsx(Contact, {}),
      ],
    });
  }

  function jO() {
    const ce = T.useContext(SiteLocale);
    return w.jsxs("div", {
      className:
        "flex min-h-[100svh] flex-col items-center justify-center px-6 text-center",
      children: [
        w.jsx("p", {
          className: "font-display text-[80px] font-800 text-ink",
          children: "404",
        }),
        w.jsx("p", {
          className: "mt-2 text-[15px] text-mist",
          children: ce.ui.missing,
        }),
        w.jsx(bl, {
          to: "/",
          className:
            "mt-6 rounded-full bg-ink px-6 py-3 text-[14px] font-semibold text-white",
          children: ce.ui.home,
        }),
      ],
    });
  }
  function UO() {
    const t = Qi(),
      [e, r] = T.useState(
        Boolean(window.previewLocale || t.hash || t.pathname !== "/"),
      );
    T.useLayoutEffect(() => {
      if (t.pathname === "/" && !t.hash && !e) return;
      const frame = requestAnimationFrame(() => {
        J.refresh();
        const target = t.pathname === "/" ? t.hash || "#top" : "#top";
        if (document.getElementById(target.slice(1)))
          scrollToSection(target, true);
        else window.scrollTo(0, 0);
      });
      return () => cancelAnimationFrame(frame);
    }, [t.pathname, t.hash, e]);
    return t.pathname === "/" && !t.hash && !e
      ? w.jsx(lO, { onComplete: () => r(!0) })
      : w.jsxs(w.Fragment, {
          children: [
            w.jsx(TT, {}),
            w.jsx(hO, {}),
            w.jsx(uO, {}),
            w.jsx(cO, {}),
            w.jsx(dO, {}, t.pathname),
            w.jsxs(K_, {
              children: [
                w.jsx(Dr, { path: "/", element: w.jsx(OO, {}) }),
                w.jsx(Dr, {
                  path: "/projects/:slug",
                  element: w.jsx(ProjectPage, {}),
                }),
                w.jsx(Dr, { path: "*", element: w.jsx(jO, {}) }),
              ],
            }),
            w.jsx(Footer, {}, t.pathname),
          ],
        });
  }
  function zO() {
    const e = Qi().pathname.startsWith("/admin");
    return (
      T.useEffect(() => {
        var s, o;
        if (e) return;
        iO();
        const r = requestAnimationFrame(() => J.refresh());
        (o = (s = document.fonts) == null ? void 0 : s.ready) == null ||
          o.then(() => J.refresh());
        const n = Array.from(document.images),
          i = () => J.refresh();
        return (
          n.forEach((a) => {
            a.complete || a.addEventListener("load", i, { once: !0 });
          }),
          () => {
            cancelAnimationFrame(r),
              n.forEach((a) => a.removeEventListener("load", i)),
              sO(),
              J.getAll().forEach((a) => a.kill());
          }
        );
      }, [e]),
      w.jsx(UO, {})
    );
  }
  Td.createRoot(document.getElementById("root")).render(
    w.jsx(jv.StrictMode, {
      children: w.jsx(Ib, { children: w.jsx(Portfolio, {}) }),
    }),
  );
})();
