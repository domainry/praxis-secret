var $y = (n) => {
  throw TypeError(n);
};
var Py = (n, i, r) => i.has(n) || $y("Cannot " + r);
var xt = (n, i, r) => (Py(n, i, "read from private field"), r ? r.call(n) : i.get(n)), By = (n, i, r) => i.has(n) ? $y("Cannot add the same private member more than once") : i instanceof WeakSet ? i.add(n) : i.set(n, r), gd = (n, i, r, a) => (Py(n, i, "write to private field"), a ? a.call(n, r) : i.set(n, r), r);
function bw(n, i) {
  for (var r = 0; r < i.length; r++) {
    const a = i[r];
    if (typeof a != "string" && !Array.isArray(a)) {
      for (const s in a)
        if (s !== "default" && !(s in n)) {
          const f = Object.getOwnPropertyDescriptor(a, s);
          f && Object.defineProperty(n, s, f.get ? f : {
            enumerable: !0,
            get: () => a[s]
          });
        }
    }
  }
  return Object.freeze(Object.defineProperty(n, Symbol.toStringTag, { value: "Module" }));
}
function k0(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n;
}
var md = { exports: {} }, Zr = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Gy;
function Cw() {
  if (Gy) return Zr;
  Gy = 1;
  var n = Symbol.for("react.transitional.element"), i = Symbol.for("react.fragment");
  function r(a, s, f) {
    var d = null;
    if (f !== void 0 && (d = "" + f), s.key !== void 0 && (d = "" + s.key), "key" in s) {
      f = {};
      for (var p in s)
        p !== "key" && (f[p] = s[p]);
    } else f = s;
    return s = f.ref, {
      $$typeof: n,
      type: a,
      key: d,
      ref: s !== void 0 ? s : null,
      props: f
    };
  }
  return Zr.Fragment = i, Zr.jsx = r, Zr.jsxs = r, Zr;
}
var Iy;
function Ew() {
  return Iy || (Iy = 1, md.exports = Cw()), md.exports;
}
var E = Ew(), vd = { exports: {} }, Qr = {}, hd = { exports: {} }, yd = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var qy;
function ww() {
  return qy || (qy = 1, (function(n) {
    function i(Y, ne) {
      var K = Y.length;
      Y.push(ne);
      e: for (; 0 < K; ) {
        var re = K - 1 >>> 1, Q = Y[re];
        if (0 < s(Q, ne))
          Y[re] = ne, Y[K] = Q, K = re;
        else break e;
      }
    }
    function r(Y) {
      return Y.length === 0 ? null : Y[0];
    }
    function a(Y) {
      if (Y.length === 0) return null;
      var ne = Y[0], K = Y.pop();
      if (K !== ne) {
        Y[0] = K;
        e: for (var re = 0, Q = Y.length, k = Q >>> 1; re < k; ) {
          var se = 2 * (re + 1) - 1, Se = Y[se], A = se + 1, X = Y[A];
          if (0 > s(Se, K))
            A < Q && 0 > s(X, Se) ? (Y[re] = X, Y[A] = K, re = A) : (Y[re] = Se, Y[se] = K, re = se);
          else if (A < Q && 0 > s(X, K))
            Y[re] = X, Y[A] = K, re = A;
          else break e;
        }
      }
      return ne;
    }
    function s(Y, ne) {
      var K = Y.sortIndex - ne.sortIndex;
      return K !== 0 ? K : Y.id - ne.id;
    }
    if (n.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var f = performance;
      n.unstable_now = function() {
        return f.now();
      };
    } else {
      var d = Date, p = d.now();
      n.unstable_now = function() {
        return d.now() - p;
      };
    }
    var m = [], y = [], x = 1, h = null, S = 3, C = !1, w = !1, _ = !1, R = !1, T = typeof setTimeout == "function" ? setTimeout : null, V = typeof clearTimeout == "function" ? clearTimeout : null, H = typeof setImmediate < "u" ? setImmediate : null;
    function N(Y) {
      for (var ne = r(y); ne !== null; ) {
        if (ne.callback === null) a(y);
        else if (ne.startTime <= Y)
          a(y), ne.sortIndex = ne.expirationTime, i(m, ne);
        else break;
        ne = r(y);
      }
    }
    function z(Y) {
      if (_ = !1, N(Y), !w)
        if (r(m) !== null)
          w = !0, $ || ($ = !0, ie());
        else {
          var ne = r(y);
          ne !== null && me(z, ne.startTime - Y);
        }
    }
    var $ = !1, U = -1, F = 5, Z = -1;
    function W() {
      return R ? !0 : !(n.unstable_now() - Z < F);
    }
    function ue() {
      if (R = !1, $) {
        var Y = n.unstable_now();
        Z = Y;
        var ne = !0;
        try {
          e: {
            w = !1, _ && (_ = !1, V(U), U = -1), C = !0;
            var K = S;
            try {
              t: {
                for (N(Y), h = r(m); h !== null && !(h.expirationTime > Y && W()); ) {
                  var re = h.callback;
                  if (typeof re == "function") {
                    h.callback = null, S = h.priorityLevel;
                    var Q = re(
                      h.expirationTime <= Y
                    );
                    if (Y = n.unstable_now(), typeof Q == "function") {
                      h.callback = Q, N(Y), ne = !0;
                      break t;
                    }
                    h === r(m) && a(m), N(Y);
                  } else a(m);
                  h = r(m);
                }
                if (h !== null) ne = !0;
                else {
                  var k = r(y);
                  k !== null && me(
                    z,
                    k.startTime - Y
                  ), ne = !1;
                }
              }
              break e;
            } finally {
              h = null, S = K, C = !1;
            }
            ne = void 0;
          }
        } finally {
          ne ? ie() : $ = !1;
        }
      }
    }
    var ie;
    if (typeof H == "function")
      ie = function() {
        H(ue);
      };
    else if (typeof MessageChannel < "u") {
      var de = new MessageChannel(), ge = de.port2;
      de.port1.onmessage = ue, ie = function() {
        ge.postMessage(null);
      };
    } else
      ie = function() {
        T(ue, 0);
      };
    function me(Y, ne) {
      U = T(function() {
        Y(n.unstable_now());
      }, ne);
    }
    n.unstable_IdlePriority = 5, n.unstable_ImmediatePriority = 1, n.unstable_LowPriority = 4, n.unstable_NormalPriority = 3, n.unstable_Profiling = null, n.unstable_UserBlockingPriority = 2, n.unstable_cancelCallback = function(Y) {
      Y.callback = null;
    }, n.unstable_forceFrameRate = function(Y) {
      0 > Y || 125 < Y ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : F = 0 < Y ? Math.floor(1e3 / Y) : 5;
    }, n.unstable_getCurrentPriorityLevel = function() {
      return S;
    }, n.unstable_next = function(Y) {
      switch (S) {
        case 1:
        case 2:
        case 3:
          var ne = 3;
          break;
        default:
          ne = S;
      }
      var K = S;
      S = ne;
      try {
        return Y();
      } finally {
        S = K;
      }
    }, n.unstable_requestPaint = function() {
      R = !0;
    }, n.unstable_runWithPriority = function(Y, ne) {
      switch (Y) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          Y = 3;
      }
      var K = S;
      S = Y;
      try {
        return ne();
      } finally {
        S = K;
      }
    }, n.unstable_scheduleCallback = function(Y, ne, K) {
      var re = n.unstable_now();
      switch (typeof K == "object" && K !== null ? (K = K.delay, K = typeof K == "number" && 0 < K ? re + K : re) : K = re, Y) {
        case 1:
          var Q = -1;
          break;
        case 2:
          Q = 250;
          break;
        case 5:
          Q = 1073741823;
          break;
        case 4:
          Q = 1e4;
          break;
        default:
          Q = 5e3;
      }
      return Q = K + Q, Y = {
        id: x++,
        callback: ne,
        priorityLevel: Y,
        startTime: K,
        expirationTime: Q,
        sortIndex: -1
      }, K > re ? (Y.sortIndex = K, i(y, Y), r(m) === null && Y === r(y) && (_ ? (V(U), U = -1) : _ = !0, me(z, K - re))) : (Y.sortIndex = Q, i(m, Y), w || C || (w = !0, $ || ($ = !0, ie()))), Y;
    }, n.unstable_shouldYield = W, n.unstable_wrapCallback = function(Y) {
      var ne = S;
      return function() {
        var K = S;
        S = ne;
        try {
          return Y.apply(this, arguments);
        } finally {
          S = K;
        }
      };
    };
  })(yd)), yd;
}
var Fy;
function _w() {
  return Fy || (Fy = 1, hd.exports = ww()), hd.exports;
}
var Sd = { exports: {} }, xe = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Yy;
function Rw() {
  if (Yy) return xe;
  Yy = 1;
  var n = Symbol.for("react.transitional.element"), i = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), a = Symbol.for("react.strict_mode"), s = Symbol.for("react.profiler"), f = Symbol.for("react.consumer"), d = Symbol.for("react.context"), p = Symbol.for("react.forward_ref"), m = Symbol.for("react.suspense"), y = Symbol.for("react.memo"), x = Symbol.for("react.lazy"), h = Symbol.for("react.activity"), S = Symbol.for("react.view_transition"), C = Symbol.iterator;
  function w(A) {
    return A === null || typeof A != "object" ? null : (A = C && A[C] || A["@@iterator"], typeof A == "function" ? A : null);
  }
  var _ = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, R = Object.assign, T = {};
  function V(A, X, le) {
    this.props = A, this.context = X, this.refs = T, this.updater = le || _;
  }
  V.prototype.isReactComponent = {}, V.prototype.setState = function(A, X) {
    if (typeof A != "object" && typeof A != "function" && A != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, A, X, "setState");
  }, V.prototype.forceUpdate = function(A) {
    this.updater.enqueueForceUpdate(this, A, "forceUpdate");
  };
  function H() {
  }
  H.prototype = V.prototype;
  function N(A, X, le) {
    this.props = A, this.context = X, this.refs = T, this.updater = le || _;
  }
  var z = N.prototype = new H();
  z.constructor = N, R(z, V.prototype), z.isPureReactComponent = !0;
  var $ = Array.isArray;
  function U() {
  }
  var F = { H: null, A: null, T: null, S: null }, Z = Object.prototype.hasOwnProperty;
  function W(A, X, le) {
    var oe = le.ref;
    return {
      $$typeof: n,
      type: A,
      key: X,
      ref: oe !== void 0 ? oe : null,
      props: le
    };
  }
  function ue(A, X) {
    return W(A.type, X, A.props);
  }
  function ie(A) {
    return typeof A == "object" && A !== null && A.$$typeof === n;
  }
  function de(A) {
    var X = { "=": "=0", ":": "=2" };
    return "$" + A.replace(/[=:]/g, function(le) {
      return X[le];
    });
  }
  var ge = /\/+/g;
  function me(A, X) {
    return typeof A == "object" && A !== null && A.key != null ? de("" + A.key) : X.toString(36);
  }
  function Y(A) {
    switch (A.status) {
      case "fulfilled":
        return A.value;
      case "rejected":
        throw A.reason;
      default:
        switch (typeof A.status == "string" ? A.then(U, U) : (A.status = "pending", A.then(
          function(X) {
            A.status === "pending" && (A.status = "fulfilled", A.value = X);
          },
          function(X) {
            A.status === "pending" && (A.status = "rejected", A.reason = X);
          }
        )), A.status) {
          case "fulfilled":
            return A.value;
          case "rejected":
            throw A.reason;
        }
    }
    throw A;
  }
  function ne(A, X, le, oe, Ce) {
    var Ee = typeof A;
    (Ee === "undefined" || Ee === "boolean") && (A = null);
    var te = !1;
    if (A === null) te = !0;
    else
      switch (Ee) {
        case "bigint":
        case "string":
        case "number":
          te = !0;
          break;
        case "object":
          switch (A.$$typeof) {
            case n:
            case i:
              te = !0;
              break;
            case x:
              return te = A._init, ne(
                te(A._payload),
                X,
                le,
                oe,
                Ce
              );
          }
      }
    if (te)
      return Ce = Ce(A), te = oe === "" ? "." + me(A, 0) : oe, $(Ce) ? (le = "", te != null && (le = te.replace(ge, "$&/") + "/"), ne(Ce, X, le, "", function(be) {
        return be;
      })) : Ce != null && (ie(Ce) && (Ce = ue(
        Ce,
        le + (Ce.key == null || A && A.key === Ce.key ? "" : ("" + Ce.key).replace(
          ge,
          "$&/"
        ) + "/") + te
      )), X.push(Ce)), 1;
    te = 0;
    var J = oe === "" ? "." : oe + ":";
    if ($(A))
      for (var ae = 0; ae < A.length; ae++)
        oe = A[ae], Ee = J + me(oe, ae), te += ne(
          oe,
          X,
          le,
          Ee,
          Ce
        );
    else if (ae = w(A), typeof ae == "function")
      for (A = ae.call(A), ae = 0; !(oe = A.next()).done; )
        oe = oe.value, Ee = J + me(oe, ae++), te += ne(
          oe,
          X,
          le,
          Ee,
          Ce
        );
    else if (Ee === "object") {
      if (typeof A.then == "function")
        return ne(
          Y(A),
          X,
          le,
          oe,
          Ce
        );
      throw X = String(A), Error(
        "Objects are not valid as a React child (found: " + (X === "[object Object]" ? "object with keys {" + Object.keys(A).join(", ") + "}" : X) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return te;
  }
  function K(A, X, le) {
    if (A == null) return A;
    var oe = [], Ce = 0;
    return ne(A, oe, "", "", function(Ee) {
      return X.call(le, Ee, Ce++);
    }), oe;
  }
  function re(A) {
    if (A._status === -1) {
      var X = A._result, le = X();
      le.then(
        function(oe) {
          (A._status === 0 || A._status === -1) && (A._status = 1, A._result = oe, le.status === void 0 && (le.status = "fulfilled", le.value = oe));
        },
        function(oe) {
          (A._status === 0 || A._status === -1) && (A._status = 2, A._result = oe, le.status === void 0 && (le.status = "rejected", le.reason = oe));
        }
      ), A._status === -1 && (A._status = 0, A._result = le);
    }
    if (A._status === 1) return A._result.default;
    throw A._result;
  }
  var Q = typeof reportError == "function" ? reportError : function(A) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var X = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof A == "object" && A !== null && typeof A.message == "string" ? String(A.message) : String(A),
        error: A
      });
      if (!window.dispatchEvent(X)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", A);
      return;
    }
    console.error(A);
  };
  function k(A) {
    var X = F.T, le = {};
    le.types = X !== null ? X.types : null, F.T = le;
    try {
      var oe = A(), Ce = F.S;
      Ce !== null && Ce(le, oe), typeof oe == "object" && oe !== null && typeof oe.then == "function" && oe.then(U, Q);
    } catch (Ee) {
      Q(Ee);
    } finally {
      X !== null && le.types !== null && (X.types = le.types), F.T = X;
    }
  }
  function se(A) {
    var X = F.T;
    if (X !== null) {
      var le = X.types;
      le === null ? X.types = [A] : le.indexOf(A) === -1 && le.push(A);
    } else k(se.bind(null, A));
  }
  var Se = {
    map: K,
    forEach: function(A, X, le) {
      K(
        A,
        function() {
          X.apply(this, arguments);
        },
        le
      );
    },
    count: function(A) {
      var X = 0;
      return K(A, function() {
        X++;
      }), X;
    },
    toArray: function(A) {
      return K(A, function(X) {
        return X;
      }) || [];
    },
    only: function(A) {
      if (!ie(A))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return A;
    }
  };
  return xe.Activity = h, xe.Children = Se, xe.Component = V, xe.Fragment = r, xe.Profiler = s, xe.PureComponent = N, xe.StrictMode = a, xe.Suspense = m, xe.ViewTransition = S, xe.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = F, xe.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(A) {
      return F.H.useMemoCache(A);
    }
  }, xe.addTransitionType = se, xe.cache = function(A) {
    return function() {
      return A.apply(null, arguments);
    };
  }, xe.cacheSignal = function() {
    return null;
  }, xe.cloneElement = function(A, X, le) {
    if (A == null)
      throw Error(
        "The argument must be a React element, but you passed " + A + "."
      );
    var oe = R({}, A.props), Ce = A.key;
    if (X != null)
      for (Ee in X.key !== void 0 && (Ce = "" + X.key), X)
        !Z.call(X, Ee) || Ee === "key" || Ee === "__self" || Ee === "__source" || Ee === "ref" && X.ref === void 0 || (oe[Ee] = X[Ee]);
    var Ee = arguments.length - 2;
    if (Ee === 1) oe.children = le;
    else if (1 < Ee) {
      for (var te = Array(Ee), J = 0; J < Ee; J++)
        te[J] = arguments[J + 2];
      oe.children = te;
    }
    return W(A.type, Ce, oe);
  }, xe.createContext = function(A) {
    return A = {
      $$typeof: d,
      _currentValue: A,
      _currentValue2: A,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, A.Provider = A, A.Consumer = {
      $$typeof: f,
      _context: A
    }, A;
  }, xe.createElement = function(A, X, le) {
    var oe, Ce = {}, Ee = null;
    if (X != null)
      for (oe in X.key !== void 0 && (Ee = "" + X.key), X)
        Z.call(X, oe) && oe !== "key" && oe !== "__self" && oe !== "__source" && (Ce[oe] = X[oe]);
    var te = arguments.length - 2;
    if (te === 1) Ce.children = le;
    else if (1 < te) {
      for (var J = Array(te), ae = 0; ae < te; ae++)
        J[ae] = arguments[ae + 2];
      Ce.children = J;
    }
    if (A && A.defaultProps)
      for (oe in te = A.defaultProps, te)
        Ce[oe] === void 0 && (Ce[oe] = te[oe]);
    return W(A, Ee, Ce);
  }, xe.createRef = function() {
    return { current: null };
  }, xe.forwardRef = function(A) {
    return { $$typeof: p, render: A };
  }, xe.isValidElement = ie, xe.lazy = function(A) {
    return {
      $$typeof: x,
      _payload: { _status: -1, _result: A },
      _init: re
    };
  }, xe.memo = function(A, X) {
    return {
      $$typeof: y,
      type: A,
      compare: X === void 0 ? null : X
    };
  }, xe.startTransition = k, xe.unstable_useCacheRefresh = function() {
    return F.H.useCacheRefresh();
  }, xe.use = function(A) {
    return F.H.use(A);
  }, xe.useActionState = function(A, X, le) {
    return F.H.useActionState(A, X, le);
  }, xe.useCallback = function(A, X) {
    return F.H.useCallback(A, X);
  }, xe.useContext = function(A) {
    return F.H.useContext(A);
  }, xe.useDebugValue = function() {
  }, xe.useDeferredValue = function(A, X) {
    return F.H.useDeferredValue(A, X);
  }, xe.useEffect = function(A, X) {
    return F.H.useEffect(A, X);
  }, xe.useEffectEvent = function(A) {
    return F.H.useEffectEvent(A);
  }, xe.useId = function() {
    return F.H.useId();
  }, xe.useImperativeHandle = function(A, X, le) {
    return F.H.useImperativeHandle(A, X, le);
  }, xe.useInsertionEffect = function(A, X) {
    return F.H.useInsertionEffect(A, X);
  }, xe.useLayoutEffect = function(A, X) {
    return F.H.useLayoutEffect(A, X);
  }, xe.useMemo = function(A, X) {
    return F.H.useMemo(A, X);
  }, xe.useOptimistic = function(A, X) {
    return F.H.useOptimistic(A, X);
  }, xe.useReducer = function(A, X, le) {
    return F.H.useReducer(A, X, le);
  }, xe.useRef = function(A) {
    return F.H.useRef(A);
  }, xe.useState = function(A) {
    return F.H.useState(A);
  }, xe.useSyncExternalStore = function(A, X, le) {
    return F.H.useSyncExternalStore(
      A,
      X,
      le
    );
  }, xe.useTransition = function() {
    return F.H.useTransition();
  }, xe.version = "19.3.1", xe;
}
var Xy;
function wp() {
  return Xy || (Xy = 1, Sd.exports = Rw()), Sd.exports;
}
var xd = { exports: {} }, bt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var ky;
function Tw() {
  if (ky) return bt;
  ky = 1;
  var n = wp();
  function i(x) {
    var h = "https://react.dev/errors/" + x;
    if (1 < arguments.length) {
      h += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var S = 2; S < arguments.length; S++)
        h += "&args[]=" + encodeURIComponent(arguments[S]);
    }
    return "Minified React error #" + x + "; visit " + h + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function r() {
  }
  var a = {
    d: {
      f: r,
      r: function() {
        throw Error(i(522));
      },
      D: r,
      C: r,
      L: r,
      m: r,
      X: r,
      S: r,
      M: r
    },
    p: 0,
    findDOMNode: null
  }, s = Symbol.for("react.portal"), f = Symbol.for("react.recoverable"), d = Symbol.for("react.optimistic_key");
  function p(x, h, S) {
    var C = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: s,
      key: C == null ? null : C === d ? d : "" + C,
      children: x,
      containerInfo: h,
      implementation: S
    };
  }
  var m = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function y(x, h) {
    if (x === "font") return "";
    if (typeof h == "string")
      return h === "use-credentials" ? h : "";
  }
  return bt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = a, bt.browser = function(x) {
    return { $$typeof: f, _reason: x };
  }, bt.createPortal = function(x, h) {
    var S = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!h || h.nodeType !== 1 && h.nodeType !== 9 && h.nodeType !== 11)
      throw Error(i(299));
    return p(x, h, null, S);
  }, bt.flushSync = function(x) {
    var h = m.T, S = a.p;
    try {
      if (m.T = null, a.p = 2, x) return x();
    } finally {
      m.T = h, a.p = S, a.d.f();
    }
  }, bt.preconnect = function(x, h) {
    typeof x == "string" && (h ? (h = h.crossOrigin, h = typeof h == "string" ? h === "use-credentials" ? h : "" : void 0) : h = null, a.d.C(x, h));
  }, bt.prefetchDNS = function(x) {
    typeof x == "string" && a.d.D(x);
  }, bt.preinit = function(x, h) {
    if (typeof x == "string" && h && typeof h.as == "string") {
      var S = h.as, C = y(S, h.crossOrigin), w = typeof h.integrity == "string" ? h.integrity : void 0, _ = typeof h.fetchPriority == "string" ? h.fetchPriority : void 0;
      S === "style" ? a.d.S(
        x,
        typeof h.precedence == "string" ? h.precedence : void 0,
        {
          crossOrigin: C,
          integrity: w,
          fetchPriority: _
        }
      ) : S === "script" && a.d.X(x, {
        crossOrigin: C,
        integrity: w,
        fetchPriority: _,
        nonce: typeof h.nonce == "string" ? h.nonce : void 0
      });
    }
  }, bt.preinitModule = function(x, h) {
    if (typeof x == "string")
      if (typeof h == "object" && h !== null) {
        if (h.as == null || h.as === "script") {
          var S = y(
            h.as,
            h.crossOrigin
          );
          a.d.M(x, {
            crossOrigin: S,
            integrity: typeof h.integrity == "string" ? h.integrity : void 0,
            nonce: typeof h.nonce == "string" ? h.nonce : void 0,
            fetchPriority: typeof h.fetchPriority == "string" ? h.fetchPriority : void 0
          });
        }
      } else h == null && a.d.M(x);
  }, bt.preload = function(x, h) {
    if (typeof x == "string" && typeof h == "object" && h !== null && typeof h.as == "string") {
      var S = h.as, C = y(S, h.crossOrigin);
      a.d.L(x, S, {
        crossOrigin: C,
        integrity: typeof h.integrity == "string" ? h.integrity : void 0,
        nonce: typeof h.nonce == "string" ? h.nonce : void 0,
        type: typeof h.type == "string" ? h.type : void 0,
        fetchPriority: typeof h.fetchPriority == "string" ? h.fetchPriority : void 0,
        referrerPolicy: typeof h.referrerPolicy == "string" ? h.referrerPolicy : void 0,
        imageSrcSet: typeof h.imageSrcSet == "string" ? h.imageSrcSet : void 0,
        imageSizes: typeof h.imageSizes == "string" ? h.imageSizes : void 0,
        media: typeof h.media == "string" ? h.media : void 0
      });
    }
  }, bt.preloadModule = function(x, h) {
    if (typeof x == "string")
      if (h) {
        var S = y(h.as, h.crossOrigin);
        a.d.m(x, {
          as: typeof h.as == "string" && h.as !== "script" ? h.as : void 0,
          crossOrigin: S,
          integrity: typeof h.integrity == "string" ? h.integrity : void 0,
          nonce: typeof h.nonce == "string" ? h.nonce : void 0,
          fetchPriority: typeof h.fetchPriority == "string" ? h.fetchPriority : void 0
        });
      } else a.d.m(x);
  }, bt.requestFormReset = function(x) {
    a.d.r(x);
  }, bt.unstable_batchedUpdates = function(x, h) {
    return x(h);
  }, bt.useFormState = function(x, h, S) {
    return m.H.useFormState(x, h, S);
  }, bt.useFormStatus = function() {
    return m.H.useHostTransitionStatus();
  }, bt.version = "19.3.1", bt;
}
var Ky;
function K0() {
  if (Ky) return xd.exports;
  Ky = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (i) {
        console.error(i);
      }
  }
  return n(), xd.exports = Tw(), xd.exports;
}
/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Zy;
function Ow() {
  if (Zy) return Qr;
  Zy = 1;
  var n = _w(), i = wp(), r = K0();
  function a(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var l = 2; l < arguments.length; l++)
        t += "&args[]=" + encodeURIComponent(arguments[l]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function s(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function f(e) {
    for (var t = e, l = t; l && !l.alternate; )
      t = l, (t.flags & 4098) !== 0 && (e = t.return), l = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? e : null;
  }
  function d(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function p(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function m(e) {
    if (f(e) !== e)
      throw Error(a(188));
  }
  function y(e) {
    var t = e.alternate;
    if (!t) {
      if (t = f(e), t === null) throw Error(a(188));
      return t !== e ? null : e;
    }
    for (var l = e, o = t; ; ) {
      var u = l.return;
      if (u === null) break;
      var c = u.alternate;
      if (c === null) {
        if (o = u.return, o !== null) {
          l = o;
          continue;
        }
        break;
      }
      if (u.child === c.child) {
        for (c = u.child; c; ) {
          if (c === l) return m(u), e;
          if (c === o) return m(u), t;
          c = c.sibling;
        }
        throw Error(a(188));
      }
      if (l.return !== o.return) l = u, o = c;
      else {
        for (var g = !1, b = u.child; b; ) {
          if (b === l) {
            g = !0, l = u, o = c;
            break;
          }
          if (b === o) {
            g = !0, o = u, l = c;
            break;
          }
          b = b.sibling;
        }
        if (!g) {
          for (b = c.child; b; ) {
            if (b === l) {
              g = !0, l = c, o = u;
              break;
            }
            if (b === o) {
              g = !0, o = c, l = u;
              break;
            }
            b = b.sibling;
          }
          if (!g) throw Error(a(189));
        }
      }
      if (l.alternate !== o) throw Error(a(190));
    }
    if (l.tag !== 3) throw Error(a(188));
    return l.stateNode.current === l ? e : t;
  }
  function x(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = x(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function h(e, t, l, o, u, c) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && l(e, o, u, c) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && h(
        e.child,
        t,
        l,
        o,
        u,
        c
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function S(e) {
    for (e = e.return; e !== null; ) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function C(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function w(e) {
    var t = [null, null], l = S(e);
    return l === null || _(
      t,
      e,
      l.child,
      { foundSelf: !1 }
    ), t;
  }
  function _(e, t, l, o) {
    for (; l !== null; ) {
      if (l === t) o.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (o.foundSelf) return e[1] = l, !0;
        e[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && _(
        e,
        t,
        l.child,
        o
      ))
        return !0;
      l = l.sibling;
    }
    return !1;
  }
  function R(e) {
    switch (e.tag) {
      case 5:
      case 27:
      case 6:
        return e.stateNode;
      case 3:
        return e.stateNode.containerInfo;
      default:
        throw Error(a(559));
    }
  }
  var T = null, V = null;
  function H(e, t, l) {
    return e === l ? !0 : e === t ? (T = e, !0) : !1;
  }
  function N(e, t, l) {
    return e === l ? (V = e, !1) : e === t ? (V !== null && (T = e), !0) : !1;
  }
  function z(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function $(e, t, l) {
    for (var o = 0, u = e; u; u = l(u)) o++;
    u = 0;
    for (var c = t; c; c = l(c)) u++;
    for (; 0 < o - u; ) e = l(e), o--;
    for (; 0 < u - o; ) t = l(t), u--;
    for (; o--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = l(e), t = l(t);
    }
    return null;
  }
  var U = Object.assign, F = Symbol.for("react.element"), Z = Symbol.for("react.transitional.element"), W = Symbol.for("react.portal"), ue = Symbol.for("react.fragment"), ie = Symbol.for("react.strict_mode"), de = Symbol.for("react.profiler"), ge = Symbol.for("react.consumer"), me = Symbol.for("react.context"), Y = Symbol.for("react.forward_ref"), ne = Symbol.for("react.suspense"), K = Symbol.for("react.suspense_list"), re = Symbol.for("react.memo"), Q = Symbol.for("react.lazy"), k = Symbol.for("react.activity"), se = Symbol.for("react.legacy_hidden"), Se = Symbol.for("react.memo_cache_sentinel"), A = Symbol.for("react.view_transition"), X = Symbol.for("react.recoverable"), le = Symbol.iterator;
  function oe(e) {
    return e === null || typeof e != "object" ? null : (e = le && e[le] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var Ce = Symbol.for("react.client.reference");
  function Ee(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === Ce ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case ue:
        return "Fragment";
      case de:
        return "Profiler";
      case ie:
        return "StrictMode";
      case ne:
        return "Suspense";
      case K:
        return "SuspenseList";
      case k:
        return "Activity";
      case A:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case W:
          return "Portal";
        case me:
          return e.displayName || "Context";
        case ge:
          return (e._context.displayName || "Context") + ".Consumer";
        case Y:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case re:
          return t = e.displayName || null, t !== null ? t : Ee(e.type) || "Memo";
        case Q:
          t = e._payload, e = e._init;
          try {
            return Ee(e(t));
          } catch {
          }
      }
    return null;
  }
  var te = Array.isArray, J = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ae = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, be = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Te = [], De = -1;
  function st(e) {
    return { current: e };
  }
  function Ye(e) {
    0 > De || (e.current = Te[De], Te[De] = null, De--);
  }
  function je(e, t) {
    De++, Te[De] = e.current, e.current = t;
  }
  var en = st(null), vi = st(null), _n = st(null), Wn = st(null);
  function ua(e, t) {
    switch (je(_n, t), je(vi, e), je(en, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? kh(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = kh(t), e = Kh(t, e);
        else
          switch (e) {
            case "svg":
              e = 1;
              break;
            case "math":
              e = 2;
              break;
            default:
              e = 0;
          }
    }
    Ye(en), je(en, e);
  }
  function Zi() {
    Ye(en), Ye(vi), Ye(_n);
  }
  function zs(e) {
    var t = e.memoizedState;
    t !== null && (Uo._currentValue = t.memoizedState, je(Wn, e)), t = en.current;
    var l = Kh(t, e.type);
    t !== l && (je(vi, e), je(en, l));
  }
  function sa(e) {
    vi.current === e && (Ye(en), Ye(vi)), Wn.current === e && (Ye(Wn), Uo._currentValue = be);
  }
  var js, mg;
  function Dl(e) {
    if (js === void 0)
      try {
        throw Error();
      } catch (l) {
        var t = l.stack.trim().match(/\n( *(at )?)/);
        js = t && t[1] || "", mg = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + js + e + mg;
  }
  var Ls = !1;
  function Hs(e, t) {
    if (!e || Ls) return "";
    Ls = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var o = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var q = function() {
                throw Error();
              };
              if (Object.defineProperty(q.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(q, []);
                } catch (ee) {
                  var M = ee;
                }
                Reflect.construct(e, [], q);
              } else {
                try {
                  q.call();
                } catch (ee) {
                  M = ee;
                }
                q = !1;
                try {
                  var B = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), q = !0, new e();
                } finally {
                  q && (B !== void 0 ? Object.defineProperty(e.prototype, "props", B) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (ee) {
                M = ee;
              }
              (q = e()) && typeof q.catch == "function" && q.catch(function() {
              });
            }
          } catch (ee) {
            if (ee && M && typeof ee.stack == "string")
              return [ee.stack, M.stack];
          }
          return [null, null];
        }
      };
      o.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var u = Object.getOwnPropertyDescriptor(
        o.DetermineComponentFrameRoot,
        "name"
      );
      u && u.configurable && Object.defineProperty(
        o.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var c = o.DetermineComponentFrameRoot(), g = c[0], b = c[1];
      if (g && b) {
        var O = g.split(`
`), L = b.split(`
`);
        for (u = o = 0; o < O.length && !O[o].includes("DetermineComponentFrameRoot"); )
          o++;
        for (; u < L.length && !L[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (o === O.length || u === L.length)
          for (o = O.length - 1, u = L.length - 1; 1 <= o && 0 <= u && O[o] !== L[u]; )
            u--;
        for (; 1 <= o && 0 <= u; o--, u--)
          if (O[o] !== L[u]) {
            if (o !== 1 || u !== 1)
              do
                if (o--, u--, 0 > u || O[o] !== L[u]) {
                  var G = `
` + O[o].replace(" at new ", " at ");
                  return e.displayName && G.includes("<anonymous>") && (G = G.replace("<anonymous>", e.displayName)), G;
                }
              while (1 <= o && 0 <= u);
            break;
          }
      }
    } finally {
      Ls = !1, Error.prepareStackTrace = l;
    }
    return (l = e ? e.displayName || e.name : "") ? Dl(l) : "";
  }
  function _1(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Dl(e.type);
      case 16:
        return Dl("Lazy");
      case 13:
        return e.child !== t && t !== null ? Dl("Suspense Fallback") : Dl("Suspense");
      case 19:
        return Dl("SuspenseList");
      case 0:
      case 15:
        return Hs(e.type, !1);
      case 11:
        return Hs(e.type.render, !1);
      case 1:
        return Hs(e.type, !0);
      case 31:
        return Dl("Activity");
      case 30:
        return Dl("ViewTransition");
      default:
        return "";
    }
  }
  function vg(e) {
    try {
      var t = "", l = null;
      do
        t += _1(e, l), l = e, e = e.return;
      while (e);
      return t;
    } catch (o) {
      return `
Error generating stack: ` + o.message + `
` + o.stack;
    }
  }
  var Vs = Object.prototype.hasOwnProperty, Us = n.unstable_scheduleCallback, $s = n.unstable_cancelCallback, R1 = n.unstable_shouldYield, T1 = n.unstable_requestPaint, Pt = n.unstable_now, O1 = n.unstable_getCurrentPriorityLevel, hg = n.unstable_ImmediatePriority, yg = n.unstable_UserBlockingPriority, ca = n.unstable_NormalPriority, A1 = n.unstable_LowPriority, Sg = n.unstable_IdlePriority, D1 = n.log, N1 = n.unstable_setDisableYieldValue, lr = null, Bt = null;
  function Nl(e) {
    if (typeof D1 == "function" && N1(e), Bt && typeof Bt.setStrictMode == "function")
      try {
        Bt.setStrictMode(lr, e);
      } catch {
      }
  }
  var Gt = Math.clz32 ? Math.clz32 : j1, M1 = Math.log, z1 = Math.LN2;
  function j1(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (M1(e) / z1 | 0) | 0;
  }
  var fa = 256, da = 262144, pa = 4194304;
  function hi(e) {
    var t = e & 42;
    if (t !== 0) return t;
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
        return 64;
      case 128:
        return 128;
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
        return e & -e;
      case 262144:
      case 524288:
      case 1048576:
      case 2097152:
        return e & 3932160;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
        return e & 62914560;
      case 67108864:
        return 67108864;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 0;
      default:
        return e;
    }
  }
  function ga(e, t, l) {
    var o = e.pendingLanes;
    if (o === 0) return 0;
    var u = 0, c = e.suspendedLanes, g = e.pingedLanes;
    e = e.warmLanes;
    var b = o & 134217727;
    return b !== 0 ? (o = b & ~c, o !== 0 ? u = hi(o) : (g &= b, g !== 0 ? u = hi(g) : l || (l = b & ~e, l !== 0 && (u = hi(l))))) : (b = o & ~c, b !== 0 ? u = hi(b) : g !== 0 ? u = hi(g) : l || (l = o & ~e, l !== 0 && (u = hi(l)))), u === 0 ? 0 : t !== 0 && t !== u && (t & c) === 0 && (c = u & -u, l = t & -t, c >= l || c === 32 && (l & 4194048) !== 0) ? t : u;
  }
  function ir(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function xg(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var l = e.entangledLanes;
    if (l !== 0)
      for (e = e.entanglements, l &= t; 0 < l; ) {
        var o = 31 - Gt(l), u = 1 << o;
        t |= e[o], l &= ~u;
      }
    return t;
  }
  function L1(e, t) {
    switch (e) {
      case 1:
      case 2:
      case 4:
      case 8:
      case 64:
        return t + 250;
      case 16:
      case 32:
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
        return -1;
      case 67108864:
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function bg() {
    var e = pa;
    return pa <<= 1, (pa & 62914560) === 0 && (pa = 4194304), e;
  }
  function Ps(e) {
    for (var t = [], l = 0; 31 > l; l++) t.push(e);
    return t;
  }
  function or(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function H1(e, t, l, o, u, c) {
    var g = e.pendingLanes;
    e.pendingLanes = l, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= l, e.entangledLanes &= l, e.errorRecoveryDisabledLanes &= l, e.shellSuspendCounter = 0;
    var b = e.entanglements, O = e.expirationTimes, L = e.hiddenUpdates;
    for (l = g & ~l; 0 < l; ) {
      var G = 31 - Gt(l), q = 1 << G;
      b[G] = 0, O[G] = -1;
      var M = L[G];
      if (M !== null)
        for (L[G] = null, G = 0; G < M.length; G++) {
          var B = M[G];
          B !== null && (B.lane &= -536870913);
        }
      l &= ~q;
    }
    o !== 0 && Cg(e, o, 0), c !== 0 && u === 0 && e.tag !== 0 && (e.suspendedLanes |= c & ~(g & ~t));
  }
  function Cg(e, t, l) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var o = 31 - Gt(t);
    e.entangledLanes |= t, e.entanglements[o] = e.entanglements[o] | 1073741824 | l & 261930;
  }
  function Eg(e, t) {
    var l = e.entangledLanes |= t;
    for (e = e.entanglements; l; ) {
      var o = 31 - Gt(l), u = 1 << o;
      u & t | e[o] & t && (e[o] |= t), l &= ~u;
    }
  }
  function wg(e, t) {
    var l = t & -t;
    return l = (l & 42) !== 0 ? 1 : Bs(l), (l & (e.suspendedLanes | t)) !== 0 ? 0 : l;
  }
  function Bs(e) {
    switch (e) {
      case 2:
        e = 1;
        break;
      case 8:
        e = 4;
        break;
      case 32:
        e = 16;
        break;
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
        e = 128;
        break;
      case 268435456:
        e = 134217728;
        break;
      default:
        e = 0;
    }
    return e;
  }
  function Gs(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function _g() {
    var e = ae.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : My(e.type));
  }
  function Rg(e, t) {
    var l = ae.p;
    try {
      return ae.p = e, t();
    } finally {
      ae.p = l;
    }
  }
  var el = Math.random().toString(36).slice(2), gt = "__reactFiber$" + el, Dt = "__reactProps$" + el, Qi = "__reactContainer$" + el, Tg = "__reactEvents$" + el, V1 = "__reactListeners$" + el, U1 = "__reactHandles$" + el, Og = "__reactResources$" + el, rr = "__reactMarker$" + el, ma = "__reactLoad$" + el;
  function va(e) {
    delete e[gt], delete e[Dt], delete e[V1], delete e[U1];
  }
  function yi(e) {
    var t;
    if (t = e[gt]) return t;
    for (var l = e.parentNode; l; ) {
      if (t = l[Qi] || l[gt]) {
        if (l = t.alternate, t.child !== null || l !== null && l.child !== null)
          for (e = dy(e); e !== null; ) {
            if (l = e[gt]) return l;
            e = dy(e);
          }
        return t;
      }
      e = l, l = e.parentNode;
    }
    return null;
  }
  function Ji(e) {
    if (e = e[gt] || e[Qi]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function ar(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(a(33));
  }
  function Wi(e) {
    var t = e[Og];
    return t || (t = e[Og] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function ct(e) {
    e[rr] = !0;
  }
  function Ag(e) {
    e[ma] = void 0;
  }
  var Dg = /* @__PURE__ */ new Set(), Ng = {};
  function Si(e, t) {
    eo(e, t), eo(e + "Capture", t);
  }
  function eo(e, t) {
    for (Ng[e] = t, e = 0; e < t.length; e++)
      Dg.add(t[e]);
  }
  var $1 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Mg = {}, zg = {};
  function P1(e) {
    return Vs.call(zg, e) ? !0 : Vs.call(Mg, e) ? !1 : $1.test(e) ? zg[e] = !0 : (Mg[e] = !0, !1);
  }
  var Le = !1;
  function jg() {
    var e = Le;
    return Le = !1, e;
  }
  function ha(e, t, l) {
    if (P1(t))
      if (l === null) e.removeAttribute(t);
      else {
        switch (typeof l) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var o = t.toLowerCase().slice(0, 5);
            if (o !== "data-" && o !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, l);
      }
  }
  function ya(e, t, l) {
    if (l === null) e.removeAttribute(t);
    else {
      switch (typeof l) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, l);
    }
  }
  function tl(e, t, l, o) {
    if (o === null) e.removeAttribute(l);
    else {
      switch (typeof o) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(l);
          return;
      }
      e.setAttributeNS(t, l, o);
    }
  }
  function It(e) {
    switch (typeof e) {
      case "bigint":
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
  function Lg(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function B1(e, t, l) {
    var o = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof o < "u" && typeof o.get == "function" && typeof o.set == "function") {
      var u = o.get, c = o.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return u.call(this);
        },
        set: function(g) {
          l = "" + g, c.call(this, g);
        }
      }), Object.defineProperty(e, t, {
        enumerable: o.enumerable
      }), {
        getValue: function() {
          return l;
        },
        setValue: function(g) {
          l = "" + g;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function Is(e) {
    if (!e._valueTracker) {
      var t = Lg(e) ? "checked" : "value";
      e._valueTracker = B1(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Hg(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var l = t.getValue(), o = "";
    return e && (o = Lg(e) ? e.checked ? "true" : "false" : e.value), e = o, e !== l ? (t.setValue(e), !0) : !1;
  }
  var G1 = /[\n"\\]/g;
  function tn(e) {
    return e.replace(
      G1,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function qs(e, t, l, o, u, c, g, b) {
    e.name = "", g != null && typeof g != "function" && typeof g != "symbol" && typeof g != "boolean" ? e.type = g : e.removeAttribute("type"), t != null ? g === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + It(t)) : e.value !== "" + It(t) && (e.value = "" + It(t)) : g !== "submit" && g !== "reset" || e.removeAttribute("value"), t != null ? g === "number" && e.value == t ? Fs(e, It(e.value)) : Fs(e, It(t)) : l != null ? Fs(e, It(l)) : o != null && e.removeAttribute("value"), u == null && c != null && (e.defaultChecked = !!c), u != null && (e.checked = u && typeof u != "function" && typeof u != "symbol"), b != null && typeof b != "function" && typeof b != "symbol" && typeof b != "boolean" ? e.name = "" + It(b) : e.removeAttribute("name");
  }
  function Vg(e, t, l, o, u, c, g, b) {
    if (c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (e.type = c), t != null || l != null) {
      if (!(c !== "submit" && c !== "reset" || t != null)) {
        Is(e);
        return;
      }
      l = l != null ? "" + It(l) : "", t = t != null ? "" + It(t) : l, b || t === e.value || (e.value = t), e.defaultValue = t;
    }
    o = o ?? u, o = typeof o != "function" && typeof o != "symbol" && !!o, e.checked = b ? e.checked : !!o, e.defaultChecked = !!o, g != null && typeof g != "function" && typeof g != "symbol" && typeof g != "boolean" && (e.name = g), Is(e);
  }
  function Fs(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function to(e, t, l, o) {
    if (e = e.options, t) {
      t = {};
      for (var u = 0; u < l.length; u++)
        t["$" + l[u]] = !0;
      for (l = 0; l < e.length; l++)
        u = t.hasOwnProperty("$" + e[l].value), e[l].selected !== u && (e[l].selected = u), u && o && (e[l].defaultSelected = !0);
    } else {
      for (l = "" + It(l), t = null, u = 0; u < e.length; u++) {
        if (e[u].value === l) {
          e[u].selected = !0, o && (e[u].defaultSelected = !0);
          return;
        }
        t !== null || e[u].disabled || (t = e[u]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Ug(e, t, l) {
    if (t != null && (t = "" + It(t), t !== e.value && (e.value = t), l == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = l != null ? "" + It(l) : "";
  }
  function $g(e, t, l, o) {
    if (t == null) {
      if (o != null) {
        if (l != null) throw Error(a(92));
        if (te(o)) {
          if (1 < o.length) throw Error(a(93));
          o = o[0];
        }
        l = o;
      }
      l == null && (l = ""), t = l;
    }
    l = It(t), e.defaultValue = l, o = e.textContent, o === l && o !== "" && o !== null && (e.value = o), Is(e);
  }
  function no(e, t) {
    if (t) {
      var l = e.firstChild;
      if (l && l === e.lastChild && l.nodeType === 3) {
        l.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var I1 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Pg(e, t, l) {
    var o = t.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? o ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : o ? e.setProperty(t, l) : typeof l != "number" || l === 0 || I1.has(t) ? t === "float" ? e.cssFloat = l : e[t] = ("" + l).trim() : e[t] = l + "px";
  }
  function Bg(e, t, l) {
    if (t != null && typeof t != "object")
      throw Error(a(62));
    if (e = e.style, l != null) {
      for (var o in l)
        !l.hasOwnProperty(o) || t != null && t.hasOwnProperty(o) || (o.indexOf("--") === 0 ? e.setProperty(o, "") : o === "float" ? e.cssFloat = "" : e[o] = "", Le = !0);
      for (var u in t)
        o = t[u], t.hasOwnProperty(u) && l[u] !== o && (Pg(e, u, o), Le = !0);
    } else
      for (var c in t)
        t.hasOwnProperty(c) && Pg(e, c, t[c]);
  }
  function Ys(e) {
    if (e.indexOf("-") === -1) return !1;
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
  var q1 = /* @__PURE__ */ new Map([
    ["acceptCharset", "accept-charset"],
    ["htmlFor", "for"],
    ["httpEquiv", "http-equiv"],
    ["crossOrigin", "crossorigin"],
    ["accentHeight", "accent-height"],
    ["alignmentBaseline", "alignment-baseline"],
    ["arabicForm", "arabic-form"],
    ["baselineShift", "baseline-shift"],
    ["capHeight", "cap-height"],
    ["clipPath", "clip-path"],
    ["clipRule", "clip-rule"],
    ["colorInterpolation", "color-interpolation"],
    ["colorInterpolationFilters", "color-interpolation-filters"],
    ["colorProfile", "color-profile"],
    ["colorRendering", "color-rendering"],
    ["dominantBaseline", "dominant-baseline"],
    ["enableBackground", "enable-background"],
    ["fillOpacity", "fill-opacity"],
    ["fillRule", "fill-rule"],
    ["floodColor", "flood-color"],
    ["floodOpacity", "flood-opacity"],
    ["fontFamily", "font-family"],
    ["fontSize", "font-size"],
    ["fontSizeAdjust", "font-size-adjust"],
    ["fontStretch", "font-stretch"],
    ["fontStyle", "font-style"],
    ["fontVariant", "font-variant"],
    ["fontWeight", "font-weight"],
    ["glyphName", "glyph-name"],
    ["glyphOrientationHorizontal", "glyph-orientation-horizontal"],
    ["glyphOrientationVertical", "glyph-orientation-vertical"],
    ["horizAdvX", "horiz-adv-x"],
    ["horizOriginX", "horiz-origin-x"],
    ["imageRendering", "image-rendering"],
    ["letterSpacing", "letter-spacing"],
    ["lightingColor", "lighting-color"],
    ["markerEnd", "marker-end"],
    ["markerMid", "marker-mid"],
    ["markerStart", "marker-start"],
    ["maskType", "mask-type"],
    ["overlinePosition", "overline-position"],
    ["overlineThickness", "overline-thickness"],
    ["paintOrder", "paint-order"],
    ["panose-1", "panose-1"],
    ["pointerEvents", "pointer-events"],
    ["renderingIntent", "rendering-intent"],
    ["shapeRendering", "shape-rendering"],
    ["stopColor", "stop-color"],
    ["stopOpacity", "stop-opacity"],
    ["strikethroughPosition", "strikethrough-position"],
    ["strikethroughThickness", "strikethrough-thickness"],
    ["strokeDasharray", "stroke-dasharray"],
    ["strokeDashoffset", "stroke-dashoffset"],
    ["strokeLinecap", "stroke-linecap"],
    ["strokeLinejoin", "stroke-linejoin"],
    ["strokeMiterlimit", "stroke-miterlimit"],
    ["strokeOpacity", "stroke-opacity"],
    ["strokeWidth", "stroke-width"],
    ["textAnchor", "text-anchor"],
    ["textDecoration", "text-decoration"],
    ["textRendering", "text-rendering"],
    ["transformOrigin", "transform-origin"],
    ["underlinePosition", "underline-position"],
    ["underlineThickness", "underline-thickness"],
    ["unicodeBidi", "unicode-bidi"],
    ["unicodeRange", "unicode-range"],
    ["unitsPerEm", "units-per-em"],
    ["vAlphabetic", "v-alphabetic"],
    ["vHanging", "v-hanging"],
    ["vIdeographic", "v-ideographic"],
    ["vMathematical", "v-mathematical"],
    ["vectorEffect", "vector-effect"],
    ["vertAdvY", "vert-adv-y"],
    ["vertOriginX", "vert-origin-x"],
    ["vertOriginY", "vert-origin-y"],
    ["wordSpacing", "word-spacing"],
    ["writingMode", "writing-mode"],
    ["xmlnsXlink", "xmlns:xlink"],
    ["xHeight", "x-height"]
  ]), F1 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Sa(e) {
    return F1.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function Rn() {
  }
  var Xs = null;
  function ks(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var lo = null, io = null;
  function Gg(e) {
    var t = Ji(e);
    if (t && (e = t.stateNode)) {
      var l = e[Dt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (qs(
            e,
            l.value,
            l.defaultValue,
            l.defaultValue,
            l.checked,
            l.defaultChecked,
            l.type,
            l.name
          ), t = l.name, l.type === "radio" && t != null) {
            for (l = e; l.parentNode; ) l = l.parentNode;
            for (l = l.querySelectorAll(
              'input[name="' + tn(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < l.length; t++) {
              var o = l[t];
              if (o !== e && o.form === e.form) {
                var u = o[Dt] || null;
                if (!u) throw Error(a(90));
                qs(
                  o,
                  u.value,
                  u.defaultValue,
                  u.defaultValue,
                  u.checked,
                  u.defaultChecked,
                  u.type,
                  u.name
                );
              }
            }
            for (t = 0; t < l.length; t++)
              o = l[t], o.form === e.form && Hg(o);
          }
          break e;
        case "textarea":
          Ug(e, l.value, l.defaultValue);
          break e;
        case "select":
          t = l.value, t != null && to(e, !!l.multiple, t, !1);
      }
    }
  }
  var Ks = !1;
  function Ig(e, t, l) {
    if (Ks) return e(t, l);
    Ks = !0;
    try {
      var o = e(t);
      return o;
    } finally {
      if (Ks = !1, (lo !== null || io !== null) && (Su(), lo && (t = lo, e = io, io = lo = null, Gg(t), e)))
        for (t = 0; t < e.length; t++) Gg(e[t]);
    }
  }
  function ur(e, t) {
    var l = e.stateNode;
    if (l === null) return null;
    var o = l[Dt] || null;
    if (o === null) return null;
    l = o[t];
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
        (o = !o.disabled) || (e = e.type, o = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !o;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (l && typeof l != "function")
      throw Error(
        a(231, t, typeof l)
      );
    return l;
  }
  var nl = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Zs = !1;
  if (nl)
    try {
      var sr = {};
      Object.defineProperty(sr, "passive", {
        get: function() {
          Zs = !0;
        }
      }), window.addEventListener("test", sr, sr), window.removeEventListener("test", sr, sr);
    } catch {
      Zs = !1;
    }
  var Ml = null, Qs = null, xa = null;
  function qg() {
    if (xa) return xa;
    var e, t = Qs, l = t.length, o, u = "value" in Ml ? Ml.value : Ml.textContent, c = u.length;
    for (e = 0; e < l && t[e] === u[e]; e++) ;
    var g = l - e;
    for (o = 1; o <= g && t[l - o] === u[c - o]; o++) ;
    return xa = u.slice(e, 1 < o ? 1 - o : void 0);
  }
  function ba(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Ca() {
    return !0;
  }
  function Fg() {
    return !1;
  }
  function wt(e) {
    function t(l, o, u, c, g) {
      this._reactName = l, this._targetInst = u, this.type = o, this.nativeEvent = c, this.target = g, this.currentTarget = null;
      for (var b in e)
        e.hasOwnProperty(b) && (l = e[b], this[b] = l ? l(c) : c[b]);
      return this.isDefaultPrevented = (c.defaultPrevented != null ? c.defaultPrevented : c.returnValue === !1) ? Ca : Fg, this.isPropagationStopped = Fg, this;
    }
    return U(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = Ca);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = Ca);
      },
      persist: function() {
      },
      isPersistent: Ca
    }), t;
  }
  var zl = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Ea = wt(zl), cr = U({}, zl, { view: 0, detail: 0 }), Y1 = wt(cr), Js, Ws, fr, wa = U({}, cr, {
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
    getModifierState: tc,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== fr && (fr && e.type === "mousemove" ? (Js = e.screenX - fr.screenX, Ws = e.screenY - fr.screenY) : Ws = Js = 0, fr = e), Js);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Ws;
    }
  }), Yg = wt(wa), X1 = U({}, wa, { dataTransfer: 0 }), k1 = wt(X1), K1 = U({}, cr, { relatedTarget: 0 }), ec = wt(K1), Z1 = U({}, zl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Q1 = wt(Z1), J1 = U({}, zl, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), W1 = wt(J1), eC = U({}, zl, { data: 0 }), Xg = wt(eC), tC = {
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
  }, nC = {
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
  }, lC = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function iC(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = lC[e]) ? !!t[e] : !1;
  }
  function tc() {
    return iC;
  }
  var oC = U({}, cr, {
    key: function(e) {
      if (e.key) {
        var t = tC[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = ba(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? nC[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: tc,
    charCode: function(e) {
      return e.type === "keypress" ? ba(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? ba(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), rC = wt(oC), aC = U({}, wa, {
    pointerId: 0,
    width: 0,
    height: 0,
    pressure: 0,
    tangentialPressure: 0,
    tiltX: 0,
    tiltY: 0,
    twist: 0,
    pointerType: 0,
    isPrimary: 0
  }), kg = wt(aC), uC = U({}, zl, { submitter: 0 }), sC = wt(uC), cC = U({}, cr, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: tc
  }), fC = wt(cC), dC = U({}, zl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), pC = wt(dC), gC = U({}, wa, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), mC = wt(gC), vC = U({}, zl, {
    newState: 0,
    oldState: 0,
    source: 0
  }), hC = wt(vC), yC = [9, 13, 27, 32], nc = nl && "CompositionEvent" in window, dr = null;
  nl && "documentMode" in document && (dr = document.documentMode);
  var SC = nl && "TextEvent" in window && !dr, Kg = nl && (!nc || dr && 8 < dr && 11 >= dr), Zg = " ", Qg = !1;
  function Jg(e, t) {
    switch (e) {
      case "keyup":
        return yC.indexOf(t.keyCode) !== -1;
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
  function Wg(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var oo = !1;
  function xC(e, t) {
    switch (e) {
      case "compositionend":
        return Wg(t);
      case "keypress":
        return t.which !== 32 ? null : (Qg = !0, Zg);
      case "textInput":
        return e = t.data, e === Zg && Qg ? null : e;
      default:
        return null;
    }
  }
  function bC(e, t) {
    if (oo)
      return e === "compositionend" || !nc && Jg(e, t) ? (e = qg(), xa = Qs = Ml = null, oo = !1, e) : null;
    switch (e) {
      case "paste":
        return null;
      case "keypress":
        if (!(t.ctrlKey || t.altKey || t.metaKey) || t.ctrlKey && t.altKey) {
          if (t.char && 1 < t.char.length)
            return t.char;
          if (t.which) return String.fromCharCode(t.which);
        }
        return null;
      case "compositionend":
        return Kg && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var CC = {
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
    week: !0
  };
  function em(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!CC[e.type] : t === "textarea";
  }
  function tm(e, t, l, o) {
    lo ? io ? io.push(o) : io = [o] : lo = o, t = _u(t, "onChange"), 0 < t.length && (l = new Ea(
      "onChange",
      "change",
      null,
      l,
      o
    ), e.push({ event: l, listeners: t }));
  }
  var pr = null, gr = null;
  function EC(e) {
    Gh(e, 0);
  }
  function _a(e) {
    var t = ar(e);
    if (Hg(t)) return e;
  }
  function nm(e, t) {
    if (e === "change") return t;
  }
  var lm = !1;
  if (nl) {
    var lc;
    if (nl) {
      var ic = "oninput" in document;
      if (!ic) {
        var im = document.createElement("div");
        im.setAttribute("oninput", "return;"), ic = typeof im.oninput == "function";
      }
      lc = ic;
    } else lc = !1;
    lm = lc && (!document.documentMode || 9 < document.documentMode);
  }
  function om() {
    pr && (pr.detachEvent("onpropertychange", rm), gr = pr = null);
  }
  function rm(e) {
    if (e.propertyName === "value" && _a(gr)) {
      var t = [];
      tm(
        t,
        gr,
        e,
        ks(e)
      ), Ig(EC, t);
    }
  }
  function wC(e, t, l) {
    e === "focusin" ? (om(), pr = t, gr = l, pr.attachEvent("onpropertychange", rm)) : e === "focusout" && om();
  }
  function _C(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return _a(gr);
  }
  function RC(e, t) {
    if (e === "click") return _a(t);
  }
  function TC(e, t) {
    if (e === "input" || e === "change")
      return _a(t);
  }
  function OC(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var qt = typeof Object.is == "function" ? Object.is : OC;
  function mr(e, t) {
    if (qt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var l = Object.keys(e), o = Object.keys(t);
    if (l.length !== o.length) return !1;
    for (o = 0; o < l.length; o++) {
      var u = l[o];
      if (!Vs.call(t, u) || !qt(e[u], t[u]))
        return !1;
    }
    return !0;
  }
  function oc(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function am(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function um(e, t) {
    var l = am(e);
    e = 0;
    for (var o; l; ) {
      if (l.nodeType === 3) {
        if (o = e + l.textContent.length, e <= t && o >= t)
          return { node: l, offset: t - e };
        e = o;
      }
      e: {
        for (; l; ) {
          if (l.nextSibling) {
            l = l.nextSibling;
            break e;
          }
          l = l.parentNode;
        }
        l = void 0;
      }
      l = am(l);
    }
  }
  function sm(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? sm(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function cm(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = oc(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var l = typeof t.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) e = t.contentWindow;
      else break;
      t = oc(e.document);
    }
    return t;
  }
  function rc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var AC = nl && "documentMode" in document && 11 >= document.documentMode, ro = null, ac = null, vr = null, uc = !1;
  function fm(e, t, l) {
    var o = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    uc || ro == null || ro !== oc(o) || (o = ro, "selectionStart" in o && rc(o) ? o = { start: o.selectionStart, end: o.selectionEnd } : (o = (o.ownerDocument && o.ownerDocument.defaultView || window).getSelection(), o = {
      anchorNode: o.anchorNode,
      anchorOffset: o.anchorOffset,
      focusNode: o.focusNode,
      focusOffset: o.focusOffset
    }), vr && mr(vr, o) || (vr = o, o = _u(ac, "onSelect"), 0 < o.length && (t = new Ea(
      "onSelect",
      "select",
      null,
      t,
      l
    ), e.push({ event: t, listeners: o }), t.target = ro)));
  }
  function xi(e, t) {
    var l = {};
    return l[e.toLowerCase()] = t.toLowerCase(), l["Webkit" + e] = "webkit" + t, l["Moz" + e] = "moz" + t, l;
  }
  var ao = {
    animationend: xi("Animation", "AnimationEnd"),
    animationiteration: xi("Animation", "AnimationIteration"),
    animationstart: xi("Animation", "AnimationStart"),
    transitionrun: xi("Transition", "TransitionRun"),
    transitionstart: xi("Transition", "TransitionStart"),
    transitioncancel: xi("Transition", "TransitionCancel"),
    transitionend: xi("Transition", "TransitionEnd")
  }, sc = {}, dm = {};
  nl && (dm = document.createElement("div").style, "AnimationEvent" in window || (delete ao.animationend.animation, delete ao.animationiteration.animation, delete ao.animationstart.animation), "TransitionEvent" in window || delete ao.transitionend.transition);
  function bi(e) {
    if (sc[e]) return sc[e];
    if (!ao[e]) return e;
    var t = ao[e], l;
    for (l in t)
      if (t.hasOwnProperty(l) && l in dm)
        return sc[e] = t[l];
    return e;
  }
  var pm = bi("animationend"), gm = bi("animationiteration"), mm = bi("animationstart"), DC = bi("transitionrun"), NC = bi("transitionstart"), MC = bi("transitioncancel"), vm = bi("transitionend"), hm = /* @__PURE__ */ new Map(), cc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  cc.push("scrollEnd");
  function mn(e, t) {
    hm.set(e, t), Si(t, [e]);
  }
  var zC = 0;
  function ll(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = Sn.identifierPrefix;
    var l = zC++;
    return e = "_" + e + "t_" + l.toString(32) + "_", t.autoName = e;
  }
  function ym(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, l = Oo;
    if (l !== null)
      for (var o = 0; o < l.length; o++) {
        var u = e[l[o]];
        if (u != null) {
          if (u === "none") return "none";
          t = t == null ? u : t + (" " + u);
        }
      }
    return t ?? e.default;
  }
  function il(e, t) {
    return e = ym(e), t = ym(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var Ra = typeof reportError == "function" ? reportError : function(e) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var t = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof e == "object" && e !== null && typeof e.message == "string" ? String(e.message) : String(e),
        error: e
      });
      if (!window.dispatchEvent(t)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", e);
      return;
    }
    console.error(e);
  }, nn = [], uo = 0, fc = 0;
  function Ta() {
    for (var e = uo, t = fc = uo = 0; t < e; ) {
      var l = nn[t];
      nn[t++] = null;
      var o = nn[t];
      nn[t++] = null;
      var u = nn[t];
      nn[t++] = null;
      var c = nn[t];
      if (nn[t++] = null, o !== null && u !== null) {
        var g = o.pending;
        g === null ? u.next = u : (u.next = g.next, g.next = u), o.pending = u;
      }
      c !== 0 && Sm(l, u, c);
    }
  }
  function Oa(e, t, l, o) {
    nn[uo++] = e, nn[uo++] = t, nn[uo++] = l, nn[uo++] = o, fc |= o, e.lanes |= o, e = e.alternate, e !== null && (e.lanes |= o);
  }
  function dc(e, t, l, o) {
    return Oa(e, t, l, o), Aa(e);
  }
  function Ci(e, t) {
    return Oa(e, null, null, t), Aa(e);
  }
  function Sm(e, t, l) {
    e.lanes |= l;
    var o = e.alternate;
    o !== null && (o.lanes |= l);
    for (var u = !1, c = e.return; c !== null; )
      c.childLanes |= l, o = c.alternate, o !== null && (o.childLanes |= l), c.tag === 22 && (e = c.stateNode, e === null || e._visibility & 1 || (u = !0)), e = c, c = c.return;
    return e.tag === 3 ? (c = e.stateNode, u && t !== null && (u = 31 - Gt(l), e = c.hiddenUpdates, o = e[u], o === null ? e[u] = [t] : o.push(t), t.lane = l | 536870912), c) : null;
  }
  function Aa(e) {
    if (50 < Ur)
      throw Ur = 0, yu = null, Error(a(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var so = {};
  function jC(e, t, l, o) {
    this.tag = e, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = o, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Nt(e, t, l, o) {
    return new jC(e, t, l, o);
  }
  function pc(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function ol(e, t) {
    var l = e.alternate;
    return l === null ? (l = Nt(
      e.tag,
      t,
      e.key,
      e.mode
    ), l.elementType = e.elementType, l.type = e.type, l.stateNode = e.stateNode, l.alternate = e, e.alternate = l) : (l.pendingProps = t, l.type = e.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = e.flags & 1206910976, l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, t = e.dependencies, l.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, l.sibling = e.sibling, l.index = e.index, l.ref = e.ref, l.refCleanup = e.refCleanup, l;
  }
  function xm(e, t) {
    e.flags &= 1206910978;
    var l = e.alternate;
    return l === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, e.type = l.type, t = l.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function Da(e, t, l, o, u, c) {
    var g = 0;
    if (o = e, typeof o == "function") pc(o) && (g = 1);
    else if (typeof o == "string")
      g = uw(
        e,
        l,
        en.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (o) {
        case k:
          return e = Nt(31, l, t, u), e.elementType = k, e.lanes = c, e;
        case ue:
          return Ei(l.children, u, c, t);
        case ie:
          g = 8, u |= 24;
          break;
        case de:
          return e = Nt(12, l, t, u | 2), e.elementType = de, e.lanes = c, e;
        case ne:
          return e = Nt(13, l, t, u), e.elementType = ne, e.lanes = c, e;
        case K:
          return e = Nt(19, l, t, u), e.elementType = K, e.lanes = c, e;
        case se:
        case A:
          return e = u | 32, e = Nt(30, l, t, e), e.elementType = A, e.lanes = c, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof o == "object" && o !== null)
            switch (o.$$typeof) {
              case me:
                g = 10;
                break e;
              case ge:
                g = 9;
                break e;
              case Y:
                g = 11;
                break e;
              case re:
                g = 14;
                break e;
              case Q:
                g = 16, o = null;
                break e;
            }
          g = 29, l = Error(
            a(130, e === null ? "null" : typeof e, "")
          ), o = null;
      }
    return t = Nt(g, l, t, u), t.elementType = e, t.type = o, t.lanes = c, t;
  }
  function Ei(e, t, l, o) {
    return e = Nt(7, e, o, t), e.lanes = l, e;
  }
  function gc(e, t, l) {
    return e = Nt(6, e, null, t), e.lanes = l, e;
  }
  function bm(e) {
    var t = Nt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function mc(e, t, l) {
    return t = Nt(
      4,
      e.children !== null ? e.children : [],
      e.key,
      t
    ), t.lanes = l, t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, t;
  }
  var Cm = /* @__PURE__ */ new WeakMap();
  function ln(e, t) {
    if (typeof e == "object" && e !== null) {
      var l = Cm.get(e);
      return l !== void 0 ? l : (t = {
        value: e,
        source: t,
        stack: vg(t)
      }, Cm.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: vg(t)
    };
  }
  var co = [], fo = 0, Na = null, hr = 0, on = [], rn = 0, jl = null, Tn = 1, On = "";
  function rl(e, t) {
    co[fo++] = hr, co[fo++] = Na, Na = e, hr = t;
  }
  function Em(e, t, l) {
    on[rn++] = Tn, on[rn++] = On, on[rn++] = jl, jl = e;
    var o = Tn;
    e = On;
    var u = 32 - Gt(o) - 1;
    o &= ~(1 << u), l += 1;
    var c = 32 - Gt(t) + u;
    if (30 < c) {
      var g = u - u % 5;
      c = (o & (1 << g) - 1).toString(32), o >>= g, u -= g, Tn = 1 << 32 - Gt(t) + u | l << u | o, On = c + e;
    } else
      Tn = 1 << c | l << u | o, On = e;
  }
  function Ma(e) {
    e.return !== null && (rl(e, 1), Em(e, 1, 0));
  }
  function vc(e) {
    for (; e === Na; )
      Na = co[--fo], co[fo] = null, hr = co[--fo], co[fo] = null;
    for (; e === jl; )
      jl = on[--rn], on[rn] = null, On = on[--rn], on[rn] = null, Tn = on[--rn], on[rn] = null;
  }
  function wm(e, t) {
    on[rn++] = Tn, on[rn++] = On, on[rn++] = jl, Tn = t.id, On = t.overflow, jl = e;
  }
  var ft = null, qe = null, Re = !1, Ll = null, an = !1, hc = Error(a(519));
  function Hl(e) {
    var t = Error(
      a(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw yr(ln(t, e)), hc;
  }
  function _m(e) {
    var t = e.stateNode, l = e.type, o = e.memoizedProps;
    switch (t[gt] = e, t[Dt] = o, l) {
      case "dialog":
        Ae("cancel", t), Ae("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        Ae("load", t);
        break;
      case "video":
      case "audio":
        for (l = 0; l < Pr.length; l++)
          Ae(Pr[l], t);
        break;
      case "source":
        Ae("error", t);
        break;
      case "img":
      case "image":
      case "link":
        Ae("error", t), Ae("load", t);
        break;
      case "details":
        Ae("toggle", t);
        break;
      case "input":
        Ae("invalid", t), Vg(
          t,
          o.value,
          o.defaultValue,
          o.checked,
          o.defaultChecked,
          o.type,
          o.name,
          !0
        );
        break;
      case "select":
        Ae("invalid", t);
        break;
      case "textarea":
        Ae("invalid", t), $g(t, o.value, o.defaultValue, o.children);
    }
    l = o.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || t.textContent === "" + l || o.suppressHydrationWarning === !0 || Yh(t.textContent, l) ? (o.popover != null && (Ae("beforetoggle", t), Ae("toggle", t)), o.onScroll != null && Ae("scroll", t), o.onScrollEnd != null && Ae("scrollend", t), o.onClick != null && (t.onclick = Rn), t = !0) : t = !1, t || Hl(e, !0);
  }
  function za(e) {
    for (ft = e.return; ft; )
      switch (ft.tag) {
        case 5:
        case 31:
        case 13:
          an = !1;
          return;
        case 27:
        case 3:
          an = !0;
          return;
        default:
          ft = ft.return;
      }
  }
  function po(e) {
    if (e !== ft) return !1;
    if (!Re) return za(e), Re = !0, !1;
    var t = e.tag, l;
    if ((l = t !== 3 && t !== 27) && ((l = t === 5) && (l = e.type, l = !(l !== "form" && l !== "button") || kf(e.type, e.memoizedProps)), l = !l), l && qe && Hl(e), za(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(a(317));
      qe = fy(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(a(317));
      qe = fy(e);
    } else
      t === 27 ? (t = qe, Jl(e.type) ? (e = ld, ld = null, qe = e) : qe = t) : qe = ft ? sn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function wi() {
    qe = ft = null, Re = !1;
  }
  function yc() {
    var e = Ll;
    return e !== null && (jt === null ? jt = e : jt.push.apply(
      jt,
      e
    ), Ll = null), e;
  }
  function yr(e) {
    Ll === null ? Ll = [e] : Ll.push(e);
  }
  var Sc = st(null), _i = null, al = null;
  function Vl(e, t, l) {
    je(Sc, t._currentValue), t._currentValue = l;
  }
  function ul(e) {
    e._currentValue = Sc.current, Ye(Sc);
  }
  function ja(e, t, l) {
    for (; e !== null; ) {
      var o = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, o !== null && (o.childLanes |= t)) : o !== null && (o.childLanes & t) !== t && (o.childLanes |= t), e === l) break;
      e = e.return;
    }
  }
  function xc(e, t, l, o) {
    var u = e.child;
    for (u !== null && (u.return = e); u !== null; ) {
      var c = u.dependencies;
      if (c !== null) {
        var g = u.child;
        c = c.firstContext;
        e: for (; c !== null; ) {
          var b = c;
          c = u;
          for (var O = 0; O < t.length; O++)
            if (b.context === t[O]) {
              c.lanes |= l, b = c.alternate, b !== null && (b.lanes |= l), ja(
                c.return,
                l,
                e
              ), o || (g = null);
              break e;
            }
          c = b.next;
        }
      } else if (u.tag === 18) {
        if (g = u.return, g === null) throw Error(a(341));
        g.lanes |= l, c = g.alternate, c !== null && (c.lanes |= l), ja(g, l, e), g = null;
      } else
        u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= l, g = u.alternate, g !== null && (g.lanes |= l), ja(
          u.return,
          l,
          e
        ), g = u.child, g = g !== null ? g.sibling : null) : g = u.child;
      if (g !== null) g.return = u;
      else
        for (g = u; g !== null; ) {
          if (g === e) {
            g = null;
            break;
          }
          if (u = g.sibling, u !== null) {
            u.return = g.return, g = u;
            break;
          }
          g = g.return;
        }
      u = g;
    }
  }
  function Ri(e, t, l, o) {
    e = null;
    for (var u = t, c = !1; u !== null; ) {
      if (!c) {
        if ((u.flags & 524288) !== 0) c = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var g = u.alternate;
        if (g === null) throw Error(a(387));
        if (g = g.memoizedProps, g !== null) {
          var b = u.type;
          qt(u.pendingProps.value, g.value) || (e !== null ? e.push(b) : e = [b]);
        }
      } else if (u === Wn.current) {
        if (g = u.alternate, g === null) throw Error(a(387));
        g.memoizedState.memoizedState !== u.memoizedState.memoizedState && (e !== null ? e.push(Uo) : e = [Uo]);
      }
      u = u.return;
    }
    return e !== null && xc(
      t,
      e,
      l,
      o
    ), t.flags |= 262144, e !== null;
  }
  function La(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!qt(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function Ti(e) {
    _i = e, al = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function mt(e) {
    return Rm(_i, e);
  }
  function Ha(e, t) {
    return _i === null && Ti(e), Rm(e, t);
  }
  function Rm(e, t) {
    var l = t._currentValue;
    if (t = { context: t, memoizedValue: l, next: null }, al === null) {
      if (e === null) throw Error(a(308));
      al = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else al = al.next = t;
    return l;
  }
  var LC = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(l, o) {
        e.push(o);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(l) {
        return l();
      });
    };
  }, HC = n.unstable_scheduleCallback, VC = n.unstable_NormalPriority, tt = {
    $$typeof: me,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function bc() {
    return {
      controller: new LC(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Sr(e) {
    e.refCount--, e.refCount === 0 && HC(VC, function() {
      e.controller.abort();
    });
  }
  function Tm(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var l = e.transitionTypes;
      for (l === null && (l = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var o = t[e];
        l.indexOf(o) === -1 && l.push(o);
      }
    }
  }
  var xr = null;
  function UC(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var br = null, Cc = 0, Oi = 0, go = null;
  function $C(e, t) {
    if (br === null) {
      var l = br = [];
      Cc = 0, Oi = $f(), go = {
        status: "pending",
        value: void 0,
        then: function(o) {
          l.push(o);
        }
      };
    }
    return Cc++, t.then(Om, Om), t;
  }
  function Om() {
    if (--Cc === 0 && (xr = null, br !== null)) {
      go !== null && (go.status = "fulfilled");
      var e = br;
      br = null, Oi = 0, go = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function PC(e, t) {
    var l = [], o = {
      status: "pending",
      value: null,
      reason: null,
      then: function(u) {
        l.push(u);
      }
    };
    return e.then(
      function() {
        o.status = "fulfilled", o.value = t;
        for (var u = 0; u < l.length; u++) (0, l[u])(t);
      },
      function(u) {
        for (o.status = "rejected", o.reason = u, u = 0; u < l.length; u++)
          (0, l[u])(void 0);
      }
    ), o;
  }
  var Am = J.S;
  J.S = function(e, t) {
    if (bh = Pt(), typeof t == "object" && t !== null && typeof t.then == "function" && $C(e, t), xr !== null)
      for (var l = Mo; l !== null; )
        Tm(l, xr), l = l.next;
    if (l = e.types, l !== null) {
      for (var o = Mo; o !== null; )
        Tm(o, l), o = o.next;
      if (Oi !== 0) {
        o = xr, o === null && (o = xr = []);
        for (var u = 0; u < l.length; u++) {
          var c = l[u];
          o.indexOf(c) === -1 && o.push(c);
        }
      }
    }
    Am !== null && Am(e, t);
  };
  var Ai = st(null);
  function Ec() {
    var e = Ai.current;
    return e !== null ? e : Ie.pooledCache;
  }
  function Va(e, t) {
    t === null ? je(Ai, Ai.current) : je(Ai, t.pool);
  }
  function Dm() {
    var e = Ec();
    return e === null ? null : { parent: tt._currentValue, pool: e };
  }
  var mo = Error(a(460)), wc = Error(a(474)), Ua = Error(a(542)), $a = { then: function() {
  } };
  function Nm(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Mm(e, t, l) {
    switch (l = e[l], l === void 0 ? e.push(t) : l !== t && (t.then(Rn, Rn), t = l), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, jm(e), e === void 0 && !("reason" in t) ? Error(a(600)) : e;
      default:
        if (typeof t.status == "string") t.then(Rn, Rn);
        else {
          if (e = Ie, e !== null && 100 < e.shellSuspendCounter)
            throw Error(a(482));
          e = t, e.status = "pending", e.then(
            function(o) {
              if (t.status === "pending") {
                var u = t;
                u.status = "fulfilled", u.value = o;
              }
            },
            function(o) {
              if (t.status === "pending") {
                var u = t;
                u.status = "rejected", u.reason = o;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, jm(e), e;
        }
        throw Ni = t, mo;
    }
  }
  function Di(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (Ni = l, mo) : l;
    }
  }
  var Ni = null;
  function zm() {
    if (Ni === null) throw Error(a(459));
    var e = Ni;
    return Ni = null, e;
  }
  function jm(e) {
    if (e === mo || e === Ua)
      throw Error(a(483));
  }
  var vo = null, Cr = 0;
  function Pa(e) {
    var t = Cr;
    return Cr += 1, vo === null && (vo = []), Mm(vo, e, t);
  }
  function Ul(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function Ba(e, t) {
    throw t.$$typeof === F ? Error(a(525)) : (e = Object.prototype.toString.call(t), Error(
      a(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Lm(e) {
    function t(j, D) {
      if (e) {
        var P = j.deletions;
        P === null ? (j.deletions = [D], j.flags |= 16) : P.push(D);
      }
    }
    function l(j, D) {
      if (!e) return null;
      for (; D !== null; )
        t(j, D), D = D.sibling;
      return null;
    }
    function o(j) {
      for (var D = /* @__PURE__ */ new Map(); j !== null; )
        j.key === null ? D.set(j.index, j) : D.set(j.key, j), j = j.sibling;
      return D;
    }
    function u(j, D) {
      return j = ol(j, D), j.index = 0, j.sibling = null, j;
    }
    function c(j, D, P) {
      return j.index = P, e ? (P = j.alternate, P !== null ? (P = P.index, P < D ? (j.flags |= 2, D) : P) : (j.flags |= 134217730, D)) : (j.flags |= 1048576, D);
    }
    function g(j) {
      return e && j.alternate === null && (j.flags |= 134217730), j;
    }
    function b(j, D, P, I) {
      return D === null || D.tag !== 6 ? (D = gc(P, j.mode, I), D.return = j, D) : (D = u(D, P), D.return = j, D);
    }
    function O(j, D, P, I) {
      var ce = P.type;
      return ce === ue ? (j = G(
        j,
        D,
        P.props.children,
        I,
        P.key
      ), Ul(j, P), j) : D !== null && (D.elementType === ce || typeof ce == "object" && ce !== null && ce.$$typeof === Q && Di(ce) === D.type) ? (D = u(D, P.props), Ul(D, P), D.return = j, D) : (D = Da(
        P.type,
        P.key,
        P.props,
        null,
        j.mode,
        I
      ), Ul(D, P), D.return = j, D);
    }
    function L(j, D, P, I) {
      return D === null || D.tag !== 4 || D.stateNode.containerInfo !== P.containerInfo || D.stateNode.implementation !== P.implementation ? (D = mc(P, j.mode, I), D.return = j, D) : (D = u(D, P.children || []), D.return = j, D);
    }
    function G(j, D, P, I, ce) {
      return D === null || D.tag !== 7 ? (D = Ei(
        P,
        j.mode,
        I,
        ce
      ), D.return = j, D) : (D = u(D, P), D.return = j, D);
    }
    function q(j, D, P) {
      if (typeof D == "string" && D !== "" || typeof D == "number" || typeof D == "bigint")
        return D = gc(
          "" + D,
          j.mode,
          P
        ), D.return = j, D;
      if (typeof D == "object" && D !== null) {
        switch (D.$$typeof) {
          case Z:
            return P = Da(
              D.type,
              D.key,
              D.props,
              null,
              j.mode,
              P
            ), Ul(P, D), P.return = j, P;
          case W:
            return D = mc(
              D,
              j.mode,
              P
            ), D.return = j, D;
          case Q:
            return D = Di(D), q(j, D, P);
        }
        if (te(D) || oe(D))
          return D = Ei(
            D,
            j.mode,
            P,
            null
          ), D.return = j, D;
        if (typeof D.then == "function")
          return q(j, Pa(D), P);
        if (D.$$typeof === me)
          return q(
            j,
            Ha(j, D),
            P
          );
        Ba(j, D);
      }
      return null;
    }
    function M(j, D, P, I) {
      var ce = D !== null ? D.key : null;
      if (typeof P == "string" && P !== "" || typeof P == "number" || typeof P == "bigint")
        return ce !== null ? null : b(j, D, "" + P, I);
      if (typeof P == "object" && P !== null) {
        switch (P.$$typeof) {
          case Z:
            return P.key === ce ? O(j, D, P, I) : null;
          case W:
            return P.key === ce ? L(j, D, P, I) : null;
          case Q:
            return P = Di(P), M(j, D, P, I);
        }
        if (te(P) || oe(P))
          return ce !== null ? null : G(j, D, P, I, null);
        if (typeof P.then == "function")
          return M(
            j,
            D,
            Pa(P),
            I
          );
        if (P.$$typeof === me)
          return M(
            j,
            D,
            Ha(j, P),
            I
          );
        Ba(j, P);
      }
      return null;
    }
    function B(j, D, P, I, ce) {
      if (typeof I == "string" && I !== "" || typeof I == "number" || typeof I == "bigint")
        return j = j.get(P) || null, b(D, j, "" + I, ce);
      if (typeof I == "object" && I !== null) {
        switch (I.$$typeof) {
          case Z:
            return j = j.get(
              I.key === null ? P : I.key
            ) || null, O(D, j, I, ce);
          case W:
            return j = j.get(
              I.key === null ? P : I.key
            ) || null, L(D, j, I, ce);
          case Q:
            return I = Di(I), B(
              j,
              D,
              P,
              I,
              ce
            );
        }
        if (te(I) || oe(I))
          return j = j.get(P) || null, G(D, j, I, ce, null);
        if (typeof I.then == "function")
          return B(
            j,
            D,
            P,
            Pa(I),
            ce
          );
        if (I.$$typeof === me)
          return B(
            j,
            D,
            P,
            Ha(D, I),
            ce
          );
        Ba(D, I);
      }
      return null;
    }
    function ee(j, D, P, I) {
      for (var ce = null, Me = null, pe = D, ve = D = 0, it = null; pe !== null && ve < P.length; ve++) {
        pe.index > ve ? (it = pe, pe = null) : it = pe.sibling;
        var ze = M(
          j,
          pe,
          P[ve],
          I
        );
        if (ze === null) {
          pe === null && (pe = it);
          break;
        }
        e && pe && ze.alternate === null && t(j, pe), D = c(ze, D, ve), Me === null ? ce = ze : Me.sibling = ze, Me = ze, pe = it;
      }
      if (ve === P.length)
        return l(j, pe), Re && rl(j, ve), ce;
      if (pe === null) {
        for (; ve < P.length; ve++)
          pe = q(j, P[ve], I), pe !== null && (D = c(
            pe,
            D,
            ve
          ), Me === null ? ce = pe : Me.sibling = pe, Me = pe);
        return Re && rl(j, ve), ce;
      }
      for (pe = o(pe); ve < P.length; ve++)
        it = B(
          pe,
          j,
          ve,
          P[ve],
          I
        ), it !== null && (e && (ze = it.alternate, ze !== null && pe.delete(ze.key === null ? ve : ze.key)), D = c(
          it,
          D,
          ve
        ), Me === null ? ce = it : Me.sibling = it, Me = it);
      return e && pe.forEach(function(li) {
        return t(j, li);
      }), Re && rl(j, ve), ce;
    }
    function fe(j, D, P, I) {
      if (P == null) throw Error(a(151));
      for (var ce = null, Me = null, pe = D, ve = D = 0, it = null, ze = P.next(); pe !== null && !ze.done; ve++, ze = P.next()) {
        pe.index > ve ? (it = pe, pe = null) : it = pe.sibling;
        var li = M(j, pe, ze.value, I);
        if (li === null) {
          pe === null && (pe = it);
          break;
        }
        e && pe && li.alternate === null && t(j, pe), D = c(li, D, ve), Me === null ? ce = li : Me.sibling = li, Me = li, pe = it;
      }
      if (ze.done)
        return l(j, pe), Re && rl(j, ve), ce;
      if (pe === null) {
        for (; !ze.done; ve++, ze = P.next())
          ze = q(j, ze.value, I), ze !== null && (D = c(ze, D, ve), Me === null ? ce = ze : Me.sibling = ze, Me = ze);
        return Re && rl(j, ve), ce;
      }
      for (pe = o(pe); !ze.done; ve++, ze = P.next())
        ze = B(pe, j, ve, ze.value, I), ze !== null && (e && (it = ze.alternate, it !== null && pe.delete(
          it.key === null ? ve : it.key
        )), D = c(ze, D, ve), Me === null ? ce = ze : Me.sibling = ze, Me = ze);
      return e && pe.forEach(function(xw) {
        return t(j, xw);
      }), Re && rl(j, ve), ce;
    }
    function _e(j, D, P, I) {
      if (typeof P == "object" && P !== null && P.type === ue && P.key === null && P.props.ref === void 0 && (P = P.props.children), typeof P == "object" && P !== null) {
        switch (P.$$typeof) {
          case Z:
            e: {
              for (var ce = P.key; D !== null; ) {
                if (D.key === ce) {
                  if (ce = P.type, ce === ue) {
                    if (D.tag === 7) {
                      l(
                        j,
                        D.sibling
                      ), I = u(
                        D,
                        P.props.children
                      ), Ul(I, P), I.return = j, j = I;
                      break e;
                    }
                  } else if (D.elementType === ce || typeof ce == "object" && ce !== null && ce.$$typeof === Q && Di(ce) === D.type) {
                    l(
                      j,
                      D.sibling
                    ), I = u(D, P.props), Ul(I, P), I.return = j, j = I;
                    break e;
                  }
                  l(j, D);
                  break;
                } else t(j, D);
                D = D.sibling;
              }
              P.type === ue ? (I = Ei(
                P.props.children,
                j.mode,
                I,
                P.key
              ), Ul(I, P), I.return = j, j = I) : (I = Da(
                P.type,
                P.key,
                P.props,
                null,
                j.mode,
                I
              ), Ul(I, P), I.return = j, j = I);
            }
            return g(j);
          case W:
            e: {
              for (ce = P.key; D !== null; ) {
                if (D.key === ce)
                  if (D.tag === 4 && D.stateNode.containerInfo === P.containerInfo && D.stateNode.implementation === P.implementation) {
                    l(
                      j,
                      D.sibling
                    ), I = u(D, P.children || []), I.return = j, j = I;
                    break e;
                  } else {
                    l(j, D);
                    break;
                  }
                else t(j, D);
                D = D.sibling;
              }
              I = mc(P, j.mode, I), I.return = j, j = I;
            }
            return g(j);
          case Q:
            return P = Di(P), _e(
              j,
              D,
              P,
              I
            );
        }
        if (te(P))
          return ee(
            j,
            D,
            P,
            I
          );
        if (oe(P)) {
          if (ce = oe(P), typeof ce != "function") throw Error(a(150));
          return P = ce.call(P), fe(
            j,
            D,
            P,
            I
          );
        }
        if (typeof P.then == "function")
          return _e(
            j,
            D,
            Pa(P),
            I
          );
        if (P.$$typeof === me)
          return _e(
            j,
            D,
            Ha(j, P),
            I
          );
        Ba(j, P);
      }
      return typeof P == "string" && P !== "" || typeof P == "number" || typeof P == "bigint" ? (P = "" + P, D !== null && D.tag === 6 ? (l(j, D.sibling), I = u(D, P), I.return = j, j = I) : (l(j, D), I = gc(P, j.mode, I), I.return = j, j = I), g(j)) : l(j, D);
    }
    return function(j, D, P, I) {
      try {
        Cr = 0;
        var ce = _e(
          j,
          D,
          P,
          I
        );
        return vo = null, ce;
      } catch (pe) {
        if (pe === mo || pe === Ua) throw pe;
        var Me = Nt(29, pe, null, j.mode);
        return Me.lanes = I, Me.return = j, Me;
      } finally {
      }
    };
  }
  var Mi = Lm(!0), Hm = Lm(!1), $l = !1;
  function _c(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Rc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function Pl(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Bl(e, t, l) {
    var o = e.updateQueue;
    if (o === null) return null;
    if (o = o.shared, (He & 2) !== 0) {
      var u = o.pending;
      return u === null ? t.next = t : (t.next = u.next, u.next = t), o.pending = t, t = Aa(e), Sm(e, null, l), t;
    }
    return Oa(e, o, t, l), Aa(e);
  }
  function Er(e, t, l) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (l & 4194048) !== 0)) {
      var o = t.lanes;
      o &= e.pendingLanes, l |= o, t.lanes = l, Eg(e, l);
    }
  }
  function Tc(e, t) {
    var l = e.updateQueue, o = e.alternate;
    if (o !== null && (o = o.updateQueue, l === o)) {
      var u = null, c = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var g = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          c === null ? u = c = g : c = c.next = g, l = l.next;
        } while (l !== null);
        c === null ? u = c = t : c = c.next = t;
      } else u = c = t;
      l = {
        baseState: o.baseState,
        firstBaseUpdate: u,
        lastBaseUpdate: c,
        shared: o.shared,
        callbacks: o.callbacks
      }, e.updateQueue = l;
      return;
    }
    e = l.lastBaseUpdate, e === null ? l.firstBaseUpdate = t : e.next = t, l.lastBaseUpdate = t;
  }
  var Oc = !1;
  function wr() {
    if (Oc) {
      var e = go;
      if (e !== null) throw e;
    }
  }
  function _r(e, t, l, o) {
    Oc = !1;
    var u = e.updateQueue;
    $l = !1;
    var c = u.firstBaseUpdate, g = u.lastBaseUpdate, b = u.shared.pending;
    if (b !== null) {
      u.shared.pending = null;
      var O = b, L = O.next;
      O.next = null, g === null ? c = L : g.next = L, g = O;
      var G = e.alternate;
      G !== null && (G = G.updateQueue, b = G.lastBaseUpdate, b !== g && (b === null ? G.firstBaseUpdate = L : b.next = L, G.lastBaseUpdate = O));
    }
    if (c !== null) {
      var q = u.baseState;
      g = 0, G = L = O = null, b = c;
      do {
        var M = b.lane & -536870913, B = M !== b.lane;
        if (B ? (Ne & M) === M : (o & M) === M) {
          M !== 0 && M === Oi && (Oc = !0), G !== null && (G = G.next = {
            lane: 0,
            tag: b.tag,
            payload: b.payload,
            callback: null,
            next: null
          });
          e: {
            var ee = e, fe = b;
            M = t;
            var _e = l;
            switch (fe.tag) {
              case 1:
                if (ee = fe.payload, typeof ee == "function") {
                  q = ee.call(_e, q, M);
                  break e;
                }
                q = ee;
                break e;
              case 3:
                ee.flags = ee.flags & -65537 | 128;
              case 0:
                if (ee = fe.payload, M = typeof ee == "function" ? ee.call(_e, q, M) : ee, M == null) break e;
                q = U({}, q, M);
                break e;
              case 2:
                $l = !0;
            }
          }
          M = b.callback, M !== null && (e.flags |= 64, B && (e.flags |= 8192), B = u.callbacks, B === null ? u.callbacks = [M] : B.push(M));
        } else
          B = {
            lane: M,
            tag: b.tag,
            payload: b.payload,
            callback: b.callback,
            next: null
          }, G === null ? (L = G = B, O = q) : G = G.next = B, g |= M;
        if (b = b.next, b === null) {
          if (b = u.shared.pending, b === null)
            break;
          B = b, b = B.next, B.next = null, u.lastBaseUpdate = B, u.shared.pending = null;
        }
      } while (!0);
      G === null && (O = q), u.baseState = O, u.firstBaseUpdate = L, u.lastBaseUpdate = G, c === null && (u.shared.lanes = 0), kl |= g, e.lanes = g, e.memoizedState = q;
    }
  }
  function Vm(e, t) {
    if (typeof e != "function")
      throw Error(a(191, e));
    e.call(t);
  }
  function Um(e, t) {
    var l = e.callbacks;
    if (l !== null)
      for (e.callbacks = null, e = 0; e < l.length; e++)
        Vm(l[e], t);
  }
  var Gl = st(null), Ga = st(0);
  function $m(e, t) {
    e = pl, je(Ga, e), je(Gl, t), pl = e | t.baseLanes;
  }
  function Ac() {
    je(Ga, pl), je(Gl, Gl.current);
  }
  function Dc() {
    pl = Ga.current, Ye(Gl), Ye(Ga);
  }
  var vt = st(null), Ct = null;
  function Il(e) {
    var t = e.alternate;
    je(ht, ht.current & 1), je(vt, e), Ct === null && (t === null || Gl.current !== null || t.memoizedState !== null) && (Ct = e);
  }
  function Nc(e) {
    je(ht, ht.current), je(vt, e), Ct === null && (Ct = e);
  }
  function Pm(e) {
    e.tag === 22 ? (je(ht, ht.current), je(vt, e), Ct === null && (Ct = e)) : ql();
  }
  function ql() {
    je(ht, ht.current), je(vt, vt.current);
  }
  function Ft(e) {
    Ye(vt), Ct === e && (Ct = null), Ye(ht);
  }
  var ht = st(0);
  function Rr(e, t) {
    je(vt, vt.current), je(ht, t);
  }
  function Mc(e) {
    Ye(ht), Ye(vt), Ct === e && (Ct = null);
  }
  function Ia(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var l = t.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || td(l) || nd(l)))
          return t;
      } else if (t.tag === 19 && t.memoizedProps.revealOrder !== "independent") {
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
  var sl = 0, we = null, Ge = null, nt = null, qa = !1, ho = !1, zi = !1, Fa = 0, Tr = 0, yo = null, BC = 0;
  function Ke() {
    throw Error(a(321));
  }
  function zc(e, t) {
    if (t === null) return !1;
    for (var l = 0; l < t.length && l < e.length; l++)
      if (!qt(e[l], t[l])) return !1;
    return !0;
  }
  function jc(e, t, l, o, u, c) {
    return sl = c, we = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, J.H = e === null || e.memoizedState === null ? Ev : wv, zi = !1, c = l(o, u), zi = !1, ho && (c = Gm(
      t,
      l,
      o,
      u
    )), Bm(e), c;
  }
  function Bm(e) {
    J.H = Ja;
    var t = Ge !== null && Ge.next !== null;
    if (sl = 0, nt = Ge = we = null, qa = !1, Tr = 0, yo = null, t) throw Error(a(300));
    e === null || lt || (e = e.dependencies, e !== null && La(e) && (lt = !0));
  }
  function Gm(e, t, l, o) {
    we = e;
    var u = 0;
    do {
      if (ho && (yo = null), Tr = 0, ho = !1, 25 <= u) throw Error(a(301));
      if (u += 1, nt = Ge = null, e.updateQueue != null) {
        var c = e.updateQueue;
        c.lastEffect = null, c.events = null, c.stores = null, c.memoCache != null && (c.memoCache.index = 0);
      }
      J.H = KC, c = t(l, o);
    } while (ho);
    return c;
  }
  function GC() {
    var e = J.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Or(t) : t, e = e.useState()[0], (Ge !== null ? Ge.memoizedState : null) !== e && (we.flags |= 1024), t;
  }
  function Lc() {
    var e = Fa !== 0;
    return Fa = 0, e;
  }
  function Hc(e, t, l) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l;
  }
  function Vc(e) {
    if (qa) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      qa = !1;
    }
    sl = 0, nt = Ge = we = null, ho = !1, Tr = Fa = 0, yo = null;
  }
  function _t() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return nt === null ? we.memoizedState = nt = e : nt = nt.next = e, nt;
  }
  function Je() {
    if (Ge === null) {
      var e = we.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ge.next;
    var t = nt === null ? we.memoizedState : nt.next;
    if (t !== null)
      nt = t, Ge = e;
    else {
      if (e === null)
        throw we.alternate === null ? Error(a(467)) : Error(a(310));
      Ge = e, e = {
        memoizedState: Ge.memoizedState,
        baseState: Ge.baseState,
        baseQueue: Ge.baseQueue,
        queue: Ge.queue,
        next: null
      }, nt === null ? we.memoizedState = nt = e : nt = nt.next = e;
    }
    return nt;
  }
  function Ya() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Or(e) {
    var t = Tr;
    return Tr += 1, yo === null && (yo = []), e = Mm(yo, e, t), t = we, (nt === null ? t.memoizedState : nt.next) === null && (t = t.alternate, J.H = t === null || t.memoizedState === null ? Ev : wv), e;
  }
  function Xa(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Or(e);
      if (e.$$typeof === X) return;
      if (e.$$typeof === me) return mt(e);
    }
    throw Error(a(438, String(e)));
  }
  function Uc(e) {
    var t = null, l = we.updateQueue;
    if (l !== null && (t = l.memoCache), t == null) {
      var o = we.alternate;
      o !== null && (o = o.updateQueue, o !== null && (o = o.memoCache, o != null && (t = {
        data: o.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), l === null && (l = Ya(), we.updateQueue = l), l.memoCache = t, l = t.data[t.index], l === void 0)
      for (l = t.data[t.index] = Array(e), o = 0; o < e; o++)
        l[o] = Se;
    return t.index++, l;
  }
  function cl(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function ka(e) {
    var t = Je();
    return $c(t, Ge, e);
  }
  function $c(e, t, l) {
    var o = e.queue;
    if (o === null) throw Error(a(311));
    o.lastRenderedReducer = l;
    var u = e.baseQueue, c = o.pending;
    if (c !== null) {
      if (u !== null) {
        var g = u.next;
        u.next = c.next, c.next = g;
      }
      t.baseQueue = u = c, o.pending = null;
    }
    if (c = e.baseState, u === null) e.memoizedState = c;
    else {
      t = u.next;
      var b = g = null, O = null, L = t, G = !1;
      do {
        var q = L.lane & -536870913;
        if (q !== L.lane ? (Ne & q) === q : (sl & q) === q) {
          var M = L.revertLane;
          if (M === 0)
            O !== null && (O = O.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: L.action,
              hasEagerState: L.hasEagerState,
              eagerState: L.eagerState,
              next: null
            }), q === Oi && (G = !0);
          else if ((sl & M) === M) {
            L = L.next, M === Oi && (G = !0);
            continue;
          } else
            q = {
              lane: 0,
              revertLane: L.revertLane,
              gesture: null,
              action: L.action,
              hasEagerState: L.hasEagerState,
              eagerState: L.eagerState,
              next: null
            }, O === null ? (b = O = q, g = c) : O = O.next = q, we.lanes |= M, kl |= M;
          q = L.action, zi && l(c, q), c = L.hasEagerState ? L.eagerState : l(c, q);
        } else
          M = {
            lane: q,
            revertLane: L.revertLane,
            gesture: L.gesture,
            action: L.action,
            hasEagerState: L.hasEagerState,
            eagerState: L.eagerState,
            next: null
          }, O === null ? (b = O = M, g = c) : O = O.next = M, we.lanes |= q, kl |= q;
        L = L.next;
      } while (L !== null && L !== t);
      if (O === null ? g = c : O.next = b, !qt(c, e.memoizedState) && (lt = !0, G && (l = go, l !== null)))
        throw l;
      e.memoizedState = c, e.baseState = g, e.baseQueue = O, o.lastRenderedState = c;
    }
    return u === null && (o.lanes = 0), [e.memoizedState, o.dispatch];
  }
  function Pc(e) {
    var t = Je(), l = t.queue;
    if (l === null) throw Error(a(311));
    l.lastRenderedReducer = e;
    var o = l.dispatch, u = l.pending, c = t.memoizedState;
    if (u !== null) {
      l.pending = null;
      var g = u = u.next;
      do
        c = e(c, g.action), g = g.next;
      while (g !== u);
      qt(c, t.memoizedState) || (lt = !0), t.memoizedState = c, t.baseQueue === null && (t.baseState = c), l.lastRenderedState = c;
    }
    return [c, o];
  }
  function Im(e, t, l) {
    var o = we, u = Je(), c = Re;
    if (c) {
      if (l === void 0) throw Error(a(407));
      l = l();
    } else l = t();
    var g = !qt(
      (Ge || u).memoizedState,
      l
    );
    if (g && (u.memoizedState = l, lt = !0), u = u.queue, Ic(Ym.bind(null, o, u, e), [
      e
    ]), e = u.getSnapshot !== t || g || nt !== null && (nt.memoizedState.tag & 1) !== 0, So(
      e ? 9 : 8,
      { destroy: void 0 },
      Fm.bind(null, o, u, l, t),
      null
    ), e) {
      if (o.flags |= 2048, Ie === null) throw Error(a(349));
      c || (sl & 127) !== 0 || qm(o, t, l);
    }
    return l;
  }
  function qm(e, t, l) {
    e.flags |= 16384, e = { getSnapshot: t, value: l }, t = we.updateQueue, t === null ? (t = Ya(), we.updateQueue = t, t.stores = [e]) : (l = t.stores, l === null ? t.stores = [e] : l.push(e));
  }
  function Fm(e, t, l, o) {
    t.value = l, t.getSnapshot = o, Xm(t) && km(e);
  }
  function Ym(e, t, l) {
    return l(function() {
      Xm(t) && km(e);
    });
  }
  function Xm(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var l = t();
      return !qt(e, l);
    } catch {
      return !0;
    }
  }
  function km(e) {
    var t = Ci(e, 2);
    t !== null && Lt(t, e, 2);
  }
  function Bc(e) {
    var t = _t();
    if (typeof e == "function") {
      var l = e;
      if (e = l(), zi) {
        Nl(!0);
        try {
          l();
        } finally {
          Nl(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: cl,
      lastRenderedState: e
    }, t;
  }
  function Km(e, t, l, o) {
    return e.baseState = l, $c(
      e,
      Ge,
      typeof o == "function" ? o : cl
    );
  }
  function IC(e, t, l, o, u) {
    if (Qa(e)) throw Error(a(485));
    if (e = t.action, e !== null) {
      var c = {
        payload: u,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(g) {
          c.listeners.push(g);
        }
      };
      J.T !== null ? l(!0) : c.isTransition = !1, o(c), l = t.pending, l === null ? (c.next = t.pending = c, Zm(t, c)) : (c.next = l.next, t.pending = l.next = c);
    }
  }
  function Zm(e, t) {
    var l = t.action, o = t.payload, u = e.state;
    if (t.isTransition) {
      var c = J.T, g = {};
      g.types = c !== null ? c.types : null, J.T = g;
      try {
        var b = l(u, o), O = J.S;
        O !== null && O(g, b), Qm(e, t, b);
      } catch (L) {
        Gc(e, t, L);
      } finally {
        c !== null && g.types !== null && (c.types = g.types), J.T = c;
      }
    } else
      try {
        c = l(u, o), Qm(e, t, c);
      } catch (L) {
        Gc(e, t, L);
      }
  }
  function Qm(e, t, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(o) {
        Jm(e, t, o);
      },
      function(o) {
        return Gc(e, t, o);
      }
    ) : Jm(e, t, l);
  }
  function Jm(e, t, l) {
    t.status = "fulfilled", t.value = l, Wm(t), e.state = l, t = e.pending, t !== null && (l = t.next, l === t ? e.pending = null : (l = l.next, t.next = l, Zm(e, l)));
  }
  function Gc(e, t, l) {
    var o = e.pending;
    if (e.pending = null, o !== null) {
      o = o.next;
      do
        t.status = "rejected", t.reason = l, Wm(t), t = t.next;
      while (t !== o);
    }
    e.action = null;
  }
  function Wm(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function ev(e, t) {
    return t;
  }
  function tv(e, t) {
    if (Re) {
      var l = Ie.formState;
      if (l !== null) {
        e: {
          var o = we;
          if (Re) {
            if (qe) {
              t: {
                for (var u = qe, c = an; u.nodeType !== 8; ) {
                  if (!c) {
                    u = null;
                    break t;
                  }
                  if (u = sn(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break t;
                  }
                }
                c = u.data, u = c === "F!" || c === "F" ? u : null;
              }
              if (u) {
                qe = sn(
                  u.nextSibling
                ), o = u.data === "F!";
                break e;
              }
            }
            Hl(o);
          }
          o = !1;
        }
        o && (t = l[0]);
      }
    }
    return l = _t(), l.memoizedState = l.baseState = t, o = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: ev,
      lastRenderedState: t
    }, l.queue = o, l = xv.bind(
      null,
      we,
      o
    ), o.dispatch = l, o = Bc(!1), c = kc.bind(
      null,
      we,
      !1,
      o.queue
    ), o = _t(), u = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, o.queue = u, l = IC.bind(
      null,
      we,
      u,
      c,
      l
    ), u.dispatch = l, o.memoizedState = e, [t, l, !1];
  }
  function nv(e) {
    var t = Je();
    return lv(t, Ge, e);
  }
  function lv(e, t, l) {
    if (t = $c(
      e,
      t,
      ev
    )[0], e = ka(cl)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var o = Or(t);
      } catch (g) {
        throw g === mo ? Ua : g;
      }
    else o = t;
    t = Je();
    var u = t.queue, c = u.dispatch;
    return l !== t.memoizedState && (we.flags |= 2048, So(
      9,
      { destroy: void 0 },
      qC.bind(null, u, l),
      null
    )), [o, c, e];
  }
  function qC(e, t) {
    e.action = t;
  }
  function iv(e) {
    var t = Je(), l = Ge;
    if (l !== null)
      return lv(t, l, e);
    Je(), t = t.memoizedState, l = Je();
    var o = l.queue.dispatch;
    return l.memoizedState = e, [t, o, !1];
  }
  function So(e, t, l, o) {
    return e = { tag: e, create: l, deps: o, inst: t, next: null }, t = we.updateQueue, t === null && (t = Ya(), we.updateQueue = t), l = t.lastEffect, l === null ? t.lastEffect = e.next = e : (o = l.next, l.next = e, e.next = o, t.lastEffect = e), e;
  }
  function ov() {
    return Je().memoizedState;
  }
  function Ka(e, t, l, o) {
    var u = _t();
    we.flags |= e, u.memoizedState = So(
      1 | t,
      { destroy: void 0 },
      l,
      o === void 0 ? null : o
    );
  }
  function Za(e, t, l, o) {
    var u = Je();
    o = o === void 0 ? null : o;
    var c = u.memoizedState.inst;
    Ge !== null && o !== null && zc(o, Ge.memoizedState.deps) ? u.memoizedState = So(t, c, l, o) : (we.flags |= e, u.memoizedState = So(
      1 | t,
      c,
      l,
      o
    ));
  }
  function rv(e, t) {
    Ka(8390656, 8, e, t);
  }
  function Ic(e, t) {
    Za(2048, 8, e, t);
  }
  function FC(e) {
    we.flags |= 4;
    var t = we.updateQueue;
    if (t === null)
      t = Ya(), we.updateQueue = t, t.events = [e];
    else {
      var l = t.events;
      l === null ? t.events = [e] : l.push(e);
    }
  }
  function av(e) {
    var t = Je().memoizedState;
    return FC({ ref: t, nextImpl: e }), function() {
      if ((He & 2) !== 0) throw Error(a(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function uv(e, t) {
    return Za(4, 2, e, t);
  }
  function sv(e, t) {
    return Za(4, 4, e, t);
  }
  function cv(e, t) {
    if (typeof t == "function") {
      e = e();
      var l = t(e);
      return function() {
        typeof l == "function" ? l() : t(null);
      };
    }
    if (t != null)
      return e = e(), t.current = e, function() {
        t.current = null;
      };
  }
  function fv(e, t, l) {
    l = l != null ? l.concat([e]) : null, Za(4, 4, cv.bind(null, t, e), l);
  }
  function qc() {
  }
  function dv(e, t) {
    var l = Je();
    t = t === void 0 ? null : t;
    var o = l.memoizedState;
    return t !== null && zc(t, o[1]) ? o[0] : (l.memoizedState = [e, t], e);
  }
  function pv(e, t) {
    var l = Je();
    t = t === void 0 ? null : t;
    var o = l.memoizedState;
    if (t !== null && zc(t, o[1]))
      return o[0];
    if (o = e(), zi) {
      Nl(!0);
      try {
        e();
      } finally {
        Nl(!1);
      }
    }
    return l.memoizedState = [o, t], o;
  }
  function Fc(e, t, l) {
    return l === void 0 || (sl & 1073741824) !== 0 && (Ne & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = l, e = Eh(), we.lanes |= e, kl |= e, l);
  }
  function gv(e, t, l, o) {
    return qt(l, t) ? l : Gl.current !== null ? (e = Fc(e, l, o), qt(e, t) || (lt = !0), e) : (sl & 106) === 0 || (sl & 1073741824) !== 0 && (Ne & 261930) === 0 ? (lt = !0, e.memoizedState = l) : (e = Eh(), we.lanes |= e, kl |= e, t);
  }
  function mv(e, t, l, o, u) {
    var c = ae.p;
    ae.p = c !== 0 && 8 > c ? c : 8;
    var g = J.T, b = {};
    b.types = g !== null ? g.types : null, J.T = b, kc(e, !1, t, l);
    try {
      var O = u(), L = J.S;
      if (L !== null && L(b, O), O !== null && typeof O == "object" && typeof O.then == "function") {
        var G = PC(
          O,
          o
        );
        Ar(
          e,
          t,
          G,
          Kt(e)
        );
      } else
        Ar(
          e,
          t,
          o,
          Kt(e)
        );
    } catch (q) {
      Ar(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: q },
        Kt()
      );
    } finally {
      ae.p = c, g !== null && b.types !== null && (g.types = b.types), J.T = g;
    }
  }
  function YC() {
  }
  function Yc(e, t, l, o) {
    if (e.tag !== 5) throw Error(a(476));
    var u = vv(e).queue;
    mv(
      e,
      u,
      t,
      be,
      l === null ? YC : function() {
        return hv(e), l(o);
      }
    );
  }
  function vv(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: be,
      baseState: be,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: cl,
        lastRenderedState: be
      },
      next: null
    };
    var l = {};
    return t.next = {
      memoizedState: l,
      baseState: l,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: cl,
        lastRenderedState: l
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function hv(e) {
    var t = vv(e);
    t.next === null && (t = e.alternate.memoizedState), Ar(
      e,
      t.next.queue,
      {},
      Kt()
    );
  }
  function Xc() {
    return mt(Uo);
  }
  function yv() {
    return Je().memoizedState;
  }
  function Sv() {
    return Je().memoizedState;
  }
  function XC(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var l = Kt();
          e = Pl(l);
          var o = Bl(t, e, l);
          o !== null && (Lt(o, t, l), Er(o, t, l)), t = { cache: bc() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function kC(e, t, l) {
    var o = Kt();
    l = {
      lane: o,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Qa(e) ? bv(t, l) : (l = dc(e, t, l, o), l !== null && (Lt(l, e, o), Cv(l, t, o)));
  }
  function xv(e, t, l) {
    var o = Kt();
    Ar(e, t, l, o);
  }
  function Ar(e, t, l, o) {
    var u = {
      lane: o,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Qa(e)) bv(t, u);
    else {
      var c = e.alternate;
      if (e.lanes === 0 && (c === null || c.lanes === 0) && (c = t.lastRenderedReducer, c !== null))
        try {
          var g = t.lastRenderedState, b = c(g, l);
          if (u.hasEagerState = !0, u.eagerState = b, qt(b, g))
            return Oa(e, t, u, 0), Ie === null && Ta(), !1;
        } catch {
        } finally {
        }
      if (l = dc(e, t, u, o), l !== null)
        return Lt(l, e, o), Cv(l, t, o), !0;
    }
    return !1;
  }
  function kc(e, t, l, o) {
    if (o = {
      lane: 2,
      revertLane: $f(),
      gesture: null,
      action: o,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Qa(e)) {
      if (t) throw Error(a(479));
    } else
      t = dc(
        e,
        l,
        o,
        2
      ), t !== null && Lt(t, e, 2);
  }
  function Qa(e) {
    var t = e.alternate;
    return e === we || t !== null && t === we;
  }
  function bv(e, t) {
    ho = qa = !0;
    var l = e.pending;
    l === null ? t.next = t : (t.next = l.next, l.next = t), e.pending = t;
  }
  function Cv(e, t, l) {
    if ((l & 4194048) !== 0) {
      var o = t.lanes;
      o &= e.pendingLanes, l |= o, t.lanes = l, Eg(e, l);
    }
  }
  var Ja = {
    readContext: mt,
    use: Xa,
    useCallback: Ke,
    useContext: Ke,
    useEffect: Ke,
    useImperativeHandle: Ke,
    useLayoutEffect: Ke,
    useInsertionEffect: Ke,
    useMemo: Ke,
    useReducer: Ke,
    useRef: Ke,
    useState: Ke,
    useDebugValue: Ke,
    useDeferredValue: Ke,
    useTransition: Ke,
    useSyncExternalStore: Ke,
    useId: Ke,
    useHostTransitionStatus: Ke,
    useFormState: Ke,
    useActionState: Ke,
    useOptimistic: Ke,
    useMemoCache: Ke,
    useCacheRefresh: Ke,
    useEffectEvent: Ke
  }, Ev = {
    readContext: mt,
    use: Xa,
    useCallback: function(e, t) {
      return _t().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: mt,
    useEffect: rv,
    useImperativeHandle: function(e, t, l) {
      l = l != null ? l.concat([e]) : null, Ka(
        4194308,
        4,
        cv.bind(null, t, e),
        l
      );
    },
    useLayoutEffect: function(e, t) {
      return Ka(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      Ka(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var l = _t();
      t = t === void 0 ? null : t;
      var o = e();
      if (zi) {
        Nl(!0);
        try {
          e();
        } finally {
          Nl(!1);
        }
      }
      return l.memoizedState = [o, t], o;
    },
    useReducer: function(e, t, l) {
      var o = _t();
      if (l !== void 0) {
        var u = l(t);
        if (zi) {
          Nl(!0);
          try {
            l(t);
          } finally {
            Nl(!1);
          }
        }
      } else u = t;
      return o.memoizedState = o.baseState = u, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: u
      }, o.queue = e, e = e.dispatch = kC.bind(
        null,
        we,
        e
      ), [o.memoizedState, e];
    },
    useRef: function(e) {
      var t = _t();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = Bc(e);
      var t = e.queue, l = xv.bind(null, we, t);
      return t.dispatch = l, [e.memoizedState, l];
    },
    useDebugValue: qc,
    useDeferredValue: function(e, t) {
      var l = _t();
      return Fc(l, e, t);
    },
    useTransition: function() {
      var e = Bc(!1);
      return e = mv.bind(
        null,
        we,
        e.queue,
        !0,
        !1
      ), _t().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, l) {
      var o = we, u = _t();
      if (Re) {
        if (l === void 0)
          throw Error(a(407));
        l = l();
      } else {
        if (l = t(), Ie === null)
          throw Error(a(349));
        (Ne & 127) !== 0 || qm(o, t, l);
      }
      u.memoizedState = l;
      var c = { value: l, getSnapshot: t };
      return u.queue = c, rv(Ym.bind(null, o, c, e), [
        e
      ]), o.flags |= 2048, So(
        9,
        { destroy: void 0 },
        Fm.bind(
          null,
          o,
          c,
          l,
          t
        ),
        null
      ), l;
    },
    useId: function() {
      var e = _t(), t = Ie.identifierPrefix;
      if (Re) {
        var l = On, o = Tn;
        l = (o & ~(1 << 32 - Gt(o) - 1)).toString(32) + l, t = "_" + t + "R_" + l, l = Fa++, 0 < l && (t += "H" + l.toString(32)), t += "_";
      } else
        l = BC++, t = "_" + t + "r_" + l.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: Xc,
    useFormState: tv,
    useActionState: tv,
    useOptimistic: function(e) {
      var t = _t();
      t.memoizedState = t.baseState = e;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = l, t = kc.bind(
        null,
        we,
        !0,
        l
      ), l.dispatch = t, [e, t];
    },
    useMemoCache: Uc,
    useCacheRefresh: function() {
      return _t().memoizedState = XC.bind(
        null,
        we
      );
    },
    useEffectEvent: function(e) {
      var t = _t(), l = { impl: e };
      return t.memoizedState = l, function() {
        if ((He & 2) !== 0)
          throw Error(a(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, wv = {
    readContext: mt,
    use: Xa,
    useCallback: dv,
    useContext: mt,
    useEffect: Ic,
    useImperativeHandle: fv,
    useInsertionEffect: uv,
    useLayoutEffect: sv,
    useMemo: pv,
    useReducer: ka,
    useRef: ov,
    useState: function() {
      return ka(cl);
    },
    useDebugValue: qc,
    useDeferredValue: function(e, t) {
      var l = Je();
      return gv(
        l,
        Ge.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = ka(cl)[0], t = Je().memoizedState;
      return [
        typeof e == "boolean" ? e : Or(e),
        t
      ];
    },
    useSyncExternalStore: Im,
    useId: yv,
    useHostTransitionStatus: Xc,
    useFormState: nv,
    useActionState: nv,
    useOptimistic: function(e, t) {
      var l = Je();
      return Km(l, Ge, e, t);
    },
    useMemoCache: Uc,
    useCacheRefresh: Sv,
    useEffectEvent: av
  }, KC = {
    readContext: mt,
    use: Xa,
    useCallback: dv,
    useContext: mt,
    useEffect: Ic,
    useImperativeHandle: fv,
    useInsertionEffect: uv,
    useLayoutEffect: sv,
    useMemo: pv,
    useReducer: Pc,
    useRef: ov,
    useState: function() {
      return Pc(cl);
    },
    useDebugValue: qc,
    useDeferredValue: function(e, t) {
      var l = Je();
      return Ge === null ? Fc(l, e, t) : gv(
        l,
        Ge.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Pc(cl)[0], t = Je().memoizedState;
      return [
        typeof e == "boolean" ? e : Or(e),
        t
      ];
    },
    useSyncExternalStore: Im,
    useId: yv,
    useHostTransitionStatus: Xc,
    useFormState: iv,
    useActionState: iv,
    useOptimistic: function(e, t) {
      var l = Je();
      return Ge !== null ? Km(l, Ge, e, t) : (l.baseState = e, [e, l.queue.dispatch]);
    },
    useMemoCache: Uc,
    useCacheRefresh: Sv,
    useEffectEvent: av
  };
  function Kc(e, t, l, o) {
    t = e.memoizedState, l = l(o, t), l = l == null ? t : U({}, t, l), e.memoizedState = l, e.lanes === 0 && (e.updateQueue.baseState = l);
  }
  var Zc = {
    enqueueSetState: function(e, t, l) {
      e = e._reactInternals;
      var o = Kt(), u = Pl(o);
      u.payload = t, l != null && (u.callback = l), t = Bl(e, u, o), t !== null && (Lt(t, e, o), Er(t, e, o));
    },
    enqueueReplaceState: function(e, t, l) {
      e = e._reactInternals;
      var o = Kt(), u = Pl(o);
      u.tag = 1, u.payload = t, l != null && (u.callback = l), t = Bl(e, u, o), t !== null && (Lt(t, e, o), Er(t, e, o));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var l = Kt(), o = Pl(l);
      o.tag = 2, t != null && (o.callback = t), t = Bl(e, o, l), t !== null && (Lt(t, e, l), Er(t, e, l));
    }
  };
  function _v(e, t, l, o, u, c, g) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(o, c, g) : t.prototype && t.prototype.isPureReactComponent ? !mr(l, o) || !mr(u, c) : !0;
  }
  function Rv(e, t, l, o) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(l, o), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(l, o), t.state !== e && Zc.enqueueReplaceState(t, t.state, null);
  }
  function ji(e, t) {
    var l = t;
    if ("ref" in t) {
      l = {};
      for (var o in t)
        o !== "ref" && (l[o] = t[o]);
    }
    if (e = e.defaultProps) {
      l === t && (l = U({}, l));
      for (var u in e)
        l[u] === void 0 && (l[u] = e[u]);
    }
    return l;
  }
  function Tv(e) {
    Ra(e);
  }
  function Ov(e) {
    console.error(e);
  }
  function Av(e) {
    Ra(e);
  }
  function Wa(e, t) {
    try {
      var l = e.onUncaughtError;
      l(t.value, { componentStack: t.stack });
    } catch (o) {
      setTimeout(function() {
        throw o;
      });
    }
  }
  function Dv(e, t, l) {
    try {
      var o = e.onCaughtError;
      o(l.value, {
        componentStack: l.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (u) {
      setTimeout(function() {
        throw u;
      });
    }
  }
  function Qc(e, t, l) {
    return l = Pl(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      Wa(e, t);
    }, l;
  }
  function Nv(e) {
    return e = Pl(e), e.tag = 3, e;
  }
  function Mv(e, t, l, o) {
    var u = l.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var c = o.value;
      e.payload = function() {
        return u(c);
      }, e.callback = function() {
        Dv(t, l, o);
      };
    }
    var g = l.stateNode;
    g !== null && typeof g.componentDidCatch == "function" && (e.callback = function() {
      Dv(t, l, o), typeof u != "function" && (Kl === null ? Kl = /* @__PURE__ */ new Set([this]) : Kl.add(this));
      var b = o.stack;
      this.componentDidCatch(o.value, {
        componentStack: b !== null ? b : ""
      });
    });
  }
  function ZC(e, t, l, o, u) {
    if (l.flags |= 32768, o !== null && typeof o == "object" && typeof o.then == "function") {
      if (t = l.alternate, t !== null && Ri(
        t,
        l,
        u,
        !0
      ), l = vt.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return Ct === null ? xu() : l.alternate === null && Ze === 0 && (Ze = 3), l.flags &= -257, l.flags |= 65536, l.lanes = u, o === $a ? l.flags |= 16384 : (t = l.updateQueue, t === null ? l.updateQueue = /* @__PURE__ */ new Set([o]) : t.add(o), Hf(e, o, u)), !1;
          case 22:
            return l.flags |= 65536, o === $a ? l.flags |= 16384 : (t = l.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([o])
            }, l.updateQueue = t) : (l = t.retryQueue, l === null ? t.retryQueue = /* @__PURE__ */ new Set([o]) : l.add(o)), Hf(e, o, u)), !1;
        }
        throw Error(a(435, l.tag));
      }
      return Hf(e, o, u), xu(), !1;
    }
    if (Re)
      return t = vt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = u, o !== hc && (e = Error(a(422), { cause: o }), yr(ln(e, l)))) : (o !== hc && (t = Error(a(423), {
        cause: o
      }), yr(
        ln(t, l)
      )), e = e.current.alternate, e.flags |= 65536, u &= -u, e.lanes |= u, o = ln(o, l), u = Qc(
        e.stateNode,
        o,
        u
      ), Tc(e, u), Ze !== 4 && (Ze = 2)), !1;
    var c = Error(a(520), { cause: o });
    if (c = ln(c, l), Vr === null ? Vr = [c] : Vr.push(c), Ze !== 4 && (Ze = 2), t === null) return !0;
    o = ln(o, l), l = t;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, e = u & -u, l.lanes |= e, e = Qc(l.stateNode, o, e), Tc(l, e), !1;
        case 1:
          if (t = l.type, c = l.stateNode, (l.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || c !== null && typeof c.componentDidCatch == "function" && (Kl === null || !Kl.has(c))))
            return l.flags |= 65536, u &= -u, l.lanes |= u, u = Nv(u), Mv(
              u,
              e,
              l,
              o
            ), Tc(l, u), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var Jc = Error(a(461)), lt = !1;
  function rt(e, t, l, o) {
    t.child = e === null ? Hm(t, null, l, o) : Mi(
      t,
      e.child,
      l,
      o
    );
  }
  function zv(e, t, l, o, u) {
    l = l.render;
    var c = t.ref;
    if ("ref" in o) {
      var g = {};
      for (var b in o)
        b !== "ref" && (g[b] = o[b]);
    } else g = o;
    return Ti(t), o = jc(
      e,
      t,
      l,
      g,
      c,
      u
    ), b = Lc(), e !== null && !lt ? (Hc(e, t, u), fl(e, t, u)) : (Re && b && Ma(t), t.flags |= 1, rt(e, t, o, u), t.child);
  }
  function jv(e, t, l, o, u) {
    if (e === null) {
      var c = l.type;
      return typeof c == "function" && !pc(c) && c.defaultProps === void 0 && l.compare === null ? (t.tag = 15, t.type = c, Lv(
        e,
        t,
        c,
        o,
        u
      )) : (e = Da(
        l.type,
        null,
        o,
        t,
        t.mode,
        u
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (c = e.child, !af(e, u)) {
      var g = c.memoizedProps;
      if (l = l.compare, l = l !== null ? l : mr, l(g, o) && e.ref === t.ref)
        return fl(e, t, u);
    }
    return t.flags |= 1, e = ol(c, o), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Lv(e, t, l, o, u) {
    if (e !== null) {
      var c = e.memoizedProps;
      if (mr(c, o) && e.ref === t.ref)
        if (lt = !1, t.pendingProps = o = c, af(e, u))
          (e.flags & 131072) !== 0 && (lt = !0);
        else
          return t.lanes = e.lanes, fl(e, t, u);
    }
    return Wc(
      e,
      t,
      l,
      o,
      u
    );
  }
  function Hv(e, t, l, o) {
    var u = o.children, c = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), o.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (c = c !== null ? c.baseLanes | l : l, e !== null) {
          for (o = t.child = e.child, u = 0; o !== null; )
            u = u | o.lanes | o.childLanes, o = o.sibling;
          o = u & ~c;
        } else o = 0, t.child = null;
        return Vv(
          e,
          t,
          c,
          l,
          o
        );
      }
      if ((l & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Va(
          t,
          c !== null ? c.cachePool : null
        ), c !== null ? $m(t, c) : Ac(), Pm(t);
      else
        return o = t.lanes = 536870912, Vv(
          e,
          t,
          c !== null ? c.baseLanes | l : l,
          l,
          o
        );
    } else
      c !== null ? (Va(t, c.cachePool), $m(t, c), ql(), t.memoizedState = null) : (e !== null && Va(t, null), Ac(), ql());
    return rt(e, t, u, l), t.child;
  }
  function Dr(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Vv(e, t, l, o, u) {
    var c = Ec();
    return c = c === null ? null : { parent: tt._currentValue, pool: c }, t.memoizedState = {
      baseLanes: l,
      cachePool: c
    }, e !== null && Va(t, null), Ac(), Pm(t), e !== null && Ri(e, t, o, !0), t.childLanes = u, null;
  }
  function eu(e, t) {
    return t = tu(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Uv(e, t, l) {
    return Mi(t, e.child, null, l), e = eu(t, t.pendingProps), e.flags |= 2, Ft(t), t.memoizedState = null, e;
  }
  function QC(e, t, l) {
    var o = t.pendingProps, u = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (Re) {
        if (o.mode === "hidden")
          return e = eu(t, o), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, Dr(null, e);
        if (Nc(t), (e = qe) ? (e = cy(
          e,
          an
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: jl !== null ? { id: Tn, overflow: On } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = bm(e), l.return = t, t.child = l, ft = t, qe = null)) : e = null, e === null) throw Hl(t);
        return t.lanes = 536870912, null;
      }
      return eu(t, o);
    }
    var c = e.memoizedState;
    if (c !== null) {
      var g = c.dehydrated;
      if (Nc(t), u)
        if (t.flags & 256)
          t.flags &= -257, t = Uv(
            e,
            t,
            l
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(a(558));
      else if (lt || Ri(e, t, l, !1), u = (l & e.childLanes) !== 0, lt || u) {
        if (Gl.current === null) {
          if (o = Ie, o !== null && (g = wg(o, l), g !== 0 && g !== c.retryLane))
            throw c.retryLane = g, Ci(e, g), Lt(o, e, g), Jc;
          xu();
        }
        t = Uv(
          e,
          t,
          l
        );
      } else
        e = c.treeContext, qe = sn(g.nextSibling), ft = t, Re = !0, Ll = null, an = !1, e !== null && wm(t, e), t = eu(t, o), t.flags |= 134221824;
      return t;
    }
    return e = ol(e.child, {
      mode: o.mode,
      children: o.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function xo(e, t) {
    var l = t.ref;
    if (l === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(a(284));
      (e === null || e.ref !== l) && (t.flags |= 4194816);
    }
  }
  function Wc(e, t, l, o, u) {
    return Ti(t), l = jc(
      e,
      t,
      l,
      o,
      void 0,
      u
    ), o = Lc(), e !== null && !lt ? (Hc(e, t, u), fl(e, t, u)) : (Re && o && Ma(t), t.flags |= 1, rt(e, t, l, u), t.child);
  }
  function $v(e, t, l, o, u, c) {
    return Ti(t), t.updateQueue = null, l = Gm(
      t,
      o,
      l,
      u
    ), Bm(e), o = Lc(), e !== null && !lt ? (Hc(e, t, c), fl(e, t, c)) : (Re && o && Ma(t), t.flags |= 1, rt(e, t, l, c), t.child);
  }
  function Pv(e, t, l, o, u) {
    if (Ti(t), t.stateNode === null) {
      var c = so, g = l.contextType;
      typeof g == "object" && g !== null && (c = mt(g)), c = new l(o, c), t.memoizedState = c.state !== null && c.state !== void 0 ? c.state : null, c.updater = Zc, t.stateNode = c, c._reactInternals = t, c = t.stateNode, c.props = o, c.state = t.memoizedState, c.refs = {}, _c(t), g = l.contextType, c.context = typeof g == "object" && g !== null ? mt(g) : so, c.state = t.memoizedState, g = l.getDerivedStateFromProps, typeof g == "function" && (Kc(
        t,
        l,
        g,
        o
      ), c.state = t.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof c.getSnapshotBeforeUpdate == "function" || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (g = c.state, typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount(), g !== c.state && Zc.enqueueReplaceState(c, c.state, null), _r(t, o, c, u), wr(), c.state = t.memoizedState), typeof c.componentDidMount == "function" && (t.flags |= 4194308), o = !0;
    } else if (e === null) {
      c = t.stateNode;
      var b = t.memoizedProps, O = ji(l, b);
      c.props = O;
      var L = c.context, G = l.contextType;
      g = so, typeof G == "object" && G !== null && (g = mt(G));
      var q = l.getDerivedStateFromProps;
      G = typeof q == "function" || typeof c.getSnapshotBeforeUpdate == "function", b = t.pendingProps !== b, G || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (b || L !== g) && Rv(
        t,
        c,
        o,
        g
      ), $l = !1;
      var M = t.memoizedState;
      c.state = M, _r(t, o, c, u), wr(), L = t.memoizedState, b || M !== L || $l ? (typeof q == "function" && (Kc(
        t,
        l,
        q,
        o
      ), L = t.memoizedState), (O = $l || _v(
        t,
        l,
        O,
        o,
        M,
        L,
        g
      )) ? (G || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount()), typeof c.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof c.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = o, t.memoizedState = L), c.props = o, c.state = L, c.context = g, o = O) : (typeof c.componentDidMount == "function" && (t.flags |= 4194308), o = !1);
    } else {
      c = t.stateNode, Rc(e, t), g = t.memoizedProps, G = ji(l, g), c.props = G, q = t.pendingProps, M = c.context, L = l.contextType, O = so, typeof L == "object" && L !== null && (O = mt(L)), b = l.getDerivedStateFromProps, (L = typeof b == "function" || typeof c.getSnapshotBeforeUpdate == "function") || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (g !== q || M !== O) && Rv(
        t,
        c,
        o,
        O
      ), $l = !1, M = t.memoizedState, c.state = M, _r(t, o, c, u), wr();
      var B = t.memoizedState;
      g !== q || M !== B || $l || e !== null && e.dependencies !== null && La(e.dependencies) ? (typeof b == "function" && (Kc(
        t,
        l,
        b,
        o
      ), B = t.memoizedState), (G = $l || _v(
        t,
        l,
        G,
        o,
        M,
        B,
        O
      ) || e !== null && e.dependencies !== null && La(e.dependencies)) ? (L || typeof c.UNSAFE_componentWillUpdate != "function" && typeof c.componentWillUpdate != "function" || (typeof c.componentWillUpdate == "function" && c.componentWillUpdate(o, B, O), typeof c.UNSAFE_componentWillUpdate == "function" && c.UNSAFE_componentWillUpdate(
        o,
        B,
        O
      )), typeof c.componentDidUpdate == "function" && (t.flags |= 4), typeof c.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof c.componentDidUpdate != "function" || g === e.memoizedProps && M === e.memoizedState || (t.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || g === e.memoizedProps && M === e.memoizedState || (t.flags |= 1024), t.memoizedProps = o, t.memoizedState = B), c.props = o, c.state = B, c.context = O, o = G) : (typeof c.componentDidUpdate != "function" || g === e.memoizedProps && M === e.memoizedState || (t.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || g === e.memoizedProps && M === e.memoizedState || (t.flags |= 1024), o = !1);
    }
    return c = o, xo(e, t), o = (t.flags & 128) !== 0, c || o ? (c = t.stateNode, l = o && typeof l.getDerivedStateFromError != "function" ? null : c.render(), t.flags |= 1, e !== null && o ? (t.child = Mi(
      t,
      e.child,
      null,
      u
    ), t.child = Mi(
      t,
      null,
      l,
      u
    )) : rt(e, t, l, u), t.memoizedState = c.state, e = t.child) : e = fl(
      e,
      t,
      u
    ), e;
  }
  function Bv(e, t, l, o) {
    return wi(), t.flags |= 256, rt(e, t, l, o), t.child;
  }
  var ef = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function tf(e) {
    return { baseLanes: e, cachePool: Dm() };
  }
  function nf(e, t, l) {
    return e = e !== null ? e.childLanes & ~l : 0, t && (e |= kt), e;
  }
  function Gv(e, t, l) {
    var o = t.pendingProps, u = !1, c = (t.flags & 128) !== 0, g;
    if ((g = c) || (g = e !== null && e.memoizedState === null ? !1 : (ht.current & 2) !== 0), g && (u = !0, t.flags &= -129), g = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (Re) {
        if (u ? Il(t) : ql(), (e = qe) ? (e = cy(
          e,
          an
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: jl !== null ? { id: Tn, overflow: On } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = bm(e), l.return = t, t.child = l, ft = t, qe = null)) : e = null, e === null) throw Hl(t);
        return nd(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return c = o.children, o = o.fallback, u ? (ql(), u = t.mode, c = tu(
        { mode: "hidden", children: c },
        u
      ), o = Ei(
        o,
        u,
        l,
        null
      ), c.return = t, o.return = t, c.sibling = o, t.child = c, o = t.child, o.memoizedState = tf(l), o.childLanes = nf(
        e,
        g,
        l
      ), t.memoizedState = ef, Dr(null, o)) : (Il(t), lf(t, c));
    }
    var b = e.memoizedState;
    if (b !== null) {
      var O = b.dehydrated;
      if (O !== null)
        return JC(
          e,
          t,
          c,
          g,
          o,
          O,
          b,
          l
        );
    }
    return u ? (ql(), u = o.fallback, c = t.mode, b = e.child, O = b.sibling, o = ol(b, {
      mode: "hidden",
      children: o.children
    }), o.subtreeFlags = b.subtreeFlags & 1206910976, O !== null ? u = ol(O, u) : (u = Ei(
      u,
      c,
      l,
      null
    ), u.flags |= 2), u.return = t, o.return = t, o.sibling = u, t.child = o, Dr(null, o), o = t.child, u = e.child.memoizedState, u === null ? u = tf(l) : (c = u.cachePool, c !== null ? (b = tt._currentValue, c = c.parent !== b ? { parent: b, pool: b } : c) : c = Dm(), u = {
      baseLanes: u.baseLanes | l,
      cachePool: c
    }), o.memoizedState = u, o.childLanes = nf(
      e,
      g,
      l
    ), t.memoizedState = ef, Dr(e.child, o)) : (Il(t), l = e.child, e = l.sibling, l = ol(l, {
      mode: "visible",
      children: o.children
    }), l.return = t, l.sibling = null, e !== null && (g = t.deletions, g === null ? (t.deletions = [e], t.flags |= 16) : g.push(e)), t.child = l, t.memoizedState = null, l);
  }
  function lf(e, t) {
    return t = tu(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function tu(e, t) {
    return e = Nt(22, e, null, t), e.lanes = 0, e;
  }
  function nu(e, t, l) {
    return Mi(t, e.child, null, l), e = lf(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function JC(e, t, l, o, u, c, g, b) {
    if (l)
      return t.flags & 256 ? (Il(t), t.flags &= -257, nu(
        e,
        t,
        b
      )) : t.memoizedState !== null ? (ql(), t.child = e.child, t.flags |= 128, null) : (ql(), c = u.fallback, g = t.mode, u = tu(
        { mode: "visible", children: u.children },
        g
      ), c = Ei(
        c,
        g,
        b,
        null
      ), c.flags |= 2, u.return = t, c.return = t, u.sibling = c, t.child = u, Mi(t, e.child, null, b), u = t.child, u.memoizedState = tf(b), u.childLanes = nf(
        e,
        o,
        b
      ), t.memoizedState = ef, Dr(null, u));
    if (Il(t), nd(c)) {
      if (o = c.nextSibling && c.nextSibling.dataset, o) var O = o.dgst;
      return o = O, o !== "" && (u = Error(a(419)), u.stack = "", u.digest = o, yr({ value: u, source: null, stack: null })), nu(
        e,
        t,
        b
      );
    }
    if (lt || Ri(e, t, b, !1), o = (b & e.childLanes) !== 0, lt || o) {
      if (Gl.current !== null)
        return nu(
          e,
          t,
          b
        );
      if (o = Ie, o !== null && (u = wg(
        o,
        b
      ), u !== 0 && u !== g.retryLane))
        throw g.retryLane = u, Ci(e, u), Lt(o, e, u), Jc;
      return td(c) || xu(), nu(
        e,
        t,
        b
      );
    }
    return td(c) ? (t.flags |= 192, t.child = e.child, null) : (e = g.treeContext, qe = sn(c.nextSibling), ft = t, Re = !0, Ll = null, an = !1, e !== null && wm(t, e), t = lf(
      t,
      u.children
    ), t.flags |= 134221824, t);
  }
  function Iv(e, t, l) {
    e.lanes |= t;
    var o = e.alternate;
    o !== null && (o.lanes |= t), ja(e.return, t, l);
  }
  function qv(e) {
    for (var t = null; e !== null; ) {
      var l = e.alternate;
      l !== null && Ia(l) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function lu(e, t, l, o, u, c) {
    var g = e.memoizedState;
    g === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: o,
      tail: l,
      tailMode: u,
      treeForkCount: c
    } : (g.isBackwards = t, g.rendering = null, g.renderingStartTime = 0, g.last = o, g.tail = l, g.tailMode = u, g.treeForkCount = c);
  }
  function of(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var l = t.sibling;
      t.sibling = e.child, e.child = t, t = l;
    }
  }
  function rf(e, t, l) {
    var o = t.pendingProps, u = o.revealOrder, c = o.tail;
    o = o.children;
    var g = ht.current;
    if (t.flags & 128)
      return Rr(t, g), null;
    var b = (g & 2) !== 0;
    if (b ? (g = g & 1 | 2, t.flags |= 128) : g &= 1, Rr(t, g), u === "backwards" && e !== null ? (of(e), rt(e, t, o, l), of(e)) : rt(e, t, o, l), o = Re ? hr : 0, !b && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && Iv(e, l, t);
        else if (e.tag === 19)
          Iv(e, l, t);
        else if (e.child !== null) {
          e.child.return = e, e = e.child;
          continue;
        }
        if (e === t) break e;
        for (; e.sibling === null; ) {
          if (e.return === null || e.return === t)
            break e;
          e = e.return;
        }
        e.sibling.return = e.return, e = e.sibling;
      }
    switch (u) {
      case "backwards":
        l = qv(t.child), l === null ? (u = t.child, t.child = null) : (u = l.sibling, l.sibling = null, of(t)), lu(
          t,
          !0,
          u,
          null,
          c,
          o
        );
        break;
      case "unstable_legacy-backwards":
        for (l = null, u = t.child, t.child = null; u !== null; ) {
          if (e = u.alternate, e !== null && Ia(e) === null) {
            t.child = u;
            break;
          }
          e = u.sibling, u.sibling = l, l = u, u = e;
        }
        lu(
          t,
          !0,
          l,
          null,
          c,
          o
        );
        break;
      case "together":
        lu(
          t,
          !1,
          null,
          null,
          void 0,
          o
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        l = qv(t.child), l === null ? (u = t.child, t.child = null) : (u = l.sibling, l.sibling = null), lu(
          t,
          !1,
          u,
          l,
          c,
          o
        );
    }
    return t.child;
  }
  function Fv(e, t, l) {
    var o = t.pendingProps;
    return Vl(t, t.type, o.value), rt(e, t, o.children, l), t.child;
  }
  function fl(e, t, l) {
    if (e !== null && (t.dependencies = e.dependencies), kl |= t.lanes, (l & t.childLanes) === 0)
      if (e !== null) {
        if (Ri(
          e,
          t,
          l,
          !1
        ), (l & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(a(153));
    if (t.child !== null) {
      for (e = t.child, l = ol(e, e.pendingProps), t.child = l, l.return = t; e.sibling !== null; )
        e = e.sibling, l = l.sibling = ol(e, e.pendingProps), l.return = t;
      l.sibling = null;
    }
    return t.child;
  }
  function af(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && La(e)));
  }
  function WC(e, t, l) {
    switch (t.tag) {
      case 3:
        ua(t, t.stateNode.containerInfo), Vl(t, tt, e.memoizedState.cache), wi();
        break;
      case 27:
      case 5:
        zs(t);
        break;
      case 4:
        ua(t, t.stateNode.containerInfo);
        break;
      case 10:
        Vl(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, Nc(t), null;
        break;
      case 13:
        var o = t.memoizedState;
        if (o !== null) {
          if (o.dehydrated !== null)
            return Il(t), t.flags |= 128, null;
          o = Ri(
            e,
            t,
            l,
            !1
          );
          var u = t.child.childLanes;
          return o || (l & u) !== 0 ? Gv(e, t, l) : (Il(t), e = fl(
            e,
            t,
            l
          ), e !== null ? e.sibling : null);
        }
        Il(t);
        break;
      case 19:
        if (t.flags & 128)
          return rf(
            e,
            t,
            l
          );
        if (u = (e.flags & 128) !== 0, o = (l & t.childLanes) !== 0, o || (Ri(
          e,
          t,
          l,
          !1
        ), o = (l & t.childLanes) !== 0), u) {
          if (o)
            return rf(
              e,
              t,
              l
            );
          t.flags |= 128;
        }
        if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), Rr(t, ht.current), o) break;
        return null;
      case 22:
        return t.lanes = 0, Hv(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        Vl(t, tt, e.memoizedState.cache);
    }
    return fl(e, t, l);
  }
  function Yv(e, t, l) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        lt = !0;
      else {
        if (!af(e, l) && (t.flags & 128) === 0)
          return lt = !1, WC(
            e,
            t,
            l
          );
        lt = (e.flags & 131072) !== 0;
      }
    else
      lt = !1, Re && (t.flags & 1048576) !== 0 && Em(t, hr, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var o = t.pendingProps;
          if (e = Di(t.elementType), t.type = e, typeof e == "function")
            pc(e) ? (o = ji(e, o), t.tag = 1, t = Pv(
              null,
              t,
              e,
              o,
              l
            )) : (t.tag = 0, t = Wc(
              null,
              t,
              e,
              o,
              l
            ));
          else {
            if (e != null) {
              var u = e.$$typeof;
              if (u === Y) {
                t.tag = 11, t = zv(
                  null,
                  t,
                  e,
                  o,
                  l
                );
                break e;
              } else if (u === re) {
                t.tag = 14, t = jv(
                  null,
                  t,
                  e,
                  o,
                  l
                );
                break e;
              } else if (u === me) {
                t.tag = 10, t.type = e, t = Fv(
                  null,
                  t,
                  l
                );
                break e;
              }
            }
            throw t = Ee(e) || e, Error(a(306, t, ""));
          }
        }
        return t;
      case 0:
        return Wc(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 1:
        return o = t.type, u = ji(
          o,
          t.pendingProps
        ), Pv(
          e,
          t,
          o,
          u,
          l
        );
      case 3:
        e: {
          if (ua(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(a(387));
          o = t.pendingProps;
          var c = t.memoizedState;
          u = c.element, Rc(e, t), _r(t, o, null, l);
          var g = t.memoizedState;
          if (o = g.cache, Vl(t, tt, o), o !== c.cache && xc(
            t,
            [tt],
            l,
            !0
          ), wr(), o = g.element, c.isDehydrated)
            if (c = {
              element: o,
              isDehydrated: !1,
              cache: g.cache
            }, t.updateQueue.baseState = c, t.memoizedState = c, t.flags & 256) {
              t = Bv(
                e,
                t,
                o,
                l
              );
              break e;
            } else if (o !== u) {
              u = ln(
                Error(a(424)),
                t
              ), yr(u), t = Bv(
                e,
                t,
                o,
                l
              );
              break e;
            } else {
              switch (e = t.stateNode.containerInfo, e.nodeType) {
                case 9:
                  e = e.body;
                  break;
                default:
                  e = e.nodeName === "HTML" ? e.ownerDocument.body : e;
              }
              for (qe = sn(e.firstChild), ft = t, Re = !0, Ll = null, an = !0, l = Hm(
                t,
                null,
                o,
                l
              ), t.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
            }
          else {
            if (wi(), o === u) {
              t = fl(
                e,
                t,
                l
              );
              break e;
            }
            rt(e, t, o, l);
          }
          t = t.child;
        }
        return t;
      case 26:
        return xo(e, t), e === null ? (l = hy(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = l : Re || (t.stateNode = Zh(
          t.type,
          t.pendingProps,
          _n.current,
          t
        )) : t.memoizedState = hy(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return zs(t), e === null && Re && (o = t.stateNode = py(
          t.type,
          t.pendingProps,
          _n.current
        ), ft = t, an = !0, u = qe, Jl(t.type) ? (ld = u, qe = sn(o.firstChild)) : qe = u), rt(
          e,
          t,
          t.pendingProps.children,
          l
        ), xo(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && Re && ((u = o = qe) && (o = XE(
          o,
          t.type,
          t.pendingProps,
          an
        ), o !== null ? (t.stateNode = o, ft = t, qe = sn(o.firstChild), an = !1, u = !0) : u = !1), u || Hl(t)), zs(t), u = t.type, c = t.pendingProps, g = e !== null ? e.memoizedProps : null, o = c.children, kf(u, c) ? o = null : g !== null && kf(u, g) && (t.flags |= 32), t.memoizedState !== null && (u = jc(
          e,
          t,
          GC,
          null,
          null,
          l
        ), Uo._currentValue = u), xo(e, t), rt(e, t, o, l), t.child;
      case 6:
        return e === null && Re && ((e = l = qe) && (l = kE(
          l,
          t.pendingProps,
          an
        ), l !== null ? (t.stateNode = l, ft = t, qe = null, e = !0) : e = !1), e || Hl(t)), null;
      case 13:
        return Gv(e, t, l);
      case 4:
        return ua(
          t,
          t.stateNode.containerInfo
        ), o = t.pendingProps, e === null ? t.child = Mi(
          t,
          null,
          o,
          l
        ) : rt(e, t, o, l), t.child;
      case 11:
        return zv(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 7:
        return o = t.pendingProps, xo(e, t), rt(e, t, o, l), t.child;
      case 8:
        return rt(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 12:
        return rt(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 10:
        return Fv(e, t, l);
      case 9:
        return u = t.type._context, o = t.pendingProps.children, Ti(t), u = mt(u), o = o(u), t.flags |= 1, rt(e, t, o, l), t.child;
      case 14:
        return jv(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 15:
        return Lv(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 19:
        return rf(e, t, l);
      case 31:
        return QC(e, t, l);
      case 22:
        return Hv(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        return Ti(t), o = mt(tt), e === null ? (u = Ec(), u === null && (u = Ie, c = bc(), u.pooledCache = c, c.refCount++, c !== null && (u.pooledCacheLanes |= l), u = c), t.memoizedState = { parent: o, cache: u }, _c(t), Vl(t, tt, u)) : ((e.lanes & l) !== 0 && (Rc(e, t), _r(t, null, null, l), wr()), u = e.memoizedState, c = t.memoizedState, u.parent !== o ? (u = { parent: o, cache: o }, t.memoizedState = u, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = u), Vl(t, tt, o)) : (o = c.cache, Vl(t, tt, o), o !== u.cache && xc(
          t,
          [tt],
          l,
          !0
        ))), rt(
          e,
          t,
          t.pendingProps.children,
          l
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), o = t.pendingProps, o.name != null && o.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : Re && Ma(t), e !== null && e.memoizedProps.name !== o.name ? t.flags |= 4194816 : xo(e, t), rt(e, t, o.children, l), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(a(156, t.tag));
  }
  function dl(e) {
    e.flags |= 4;
  }
  function uf(e, t, l, o, u) {
    var c;
    if ((c = (e.mode & 32) !== 0) && (c = l === null ? by(t, o) : by(t, o) && (o.src !== l.src || o.srcSet !== l.srcSet)), c) {
      if (e.flags |= 16777216, (u & 335544128) === u)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Th()) e.flags |= 8192;
        else
          throw Ni = $a, wc;
    } else e.flags &= -16777217;
  }
  function Xv(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !Cy(t))
      if (Th()) e.flags |= 8192;
      else
        throw Ni = $a, wc;
  }
  function iu(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? bg() : 536870912, e.lanes |= t, _o |= t);
  }
  function Nr(e, t) {
    if (!Re)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var l = e.tail, o = null; l !== null; )
            l.alternate !== null && (o = l), l = l.sibling;
          o === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : o.sibling = null;
          break;
        default:
          for (t = e.tail, l = null; t !== null; )
            t.alternate !== null && (l = t), t = t.sibling;
          l === null ? e.tail = null : l.sibling = null;
      }
  }
  function Fe(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, l = 0, o = 0;
    if (t)
      for (var u = e.child; u !== null; )
        l |= u.lanes | u.childLanes, o |= u.subtreeFlags & 1206910976, o |= u.flags & 1206910976, u.return = e, u = u.sibling;
    else
      for (u = e.child; u !== null; )
        l |= u.lanes | u.childLanes, o |= u.subtreeFlags, o |= u.flags, u.return = e, u = u.sibling;
    return e.subtreeFlags |= o, e.childLanes = l, t;
  }
  function eE(e, t, l) {
    var o = t.pendingProps;
    switch (vc(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Fe(t), null;
      case 1:
        return Fe(t), null;
      case 3:
        return l = t.stateNode, o = null, e !== null && (o = e.memoizedState.cache), t.memoizedState.cache !== o && (t.flags |= 2048), ul(tt), Zi(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (e === null || e.child === null) && (po(t) ? dl(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, yc())), Fe(t), null;
      case 26:
        var u = t.type, c = t.memoizedState;
        return e === null ? (dl(t), c !== null ? (Fe(t), Xv(t, c)) : (Fe(t), uf(
          t,
          u,
          null,
          o,
          l
        ))) : c ? c !== e.memoizedState ? (dl(t), Fe(t), Xv(t, c)) : (Fe(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== o && dl(t), Fe(t), uf(
          t,
          u,
          e,
          o,
          l
        )), null;
      case 27:
        if (sa(t), l = _n.current, u = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== o && dl(t);
        else {
          if (!o) {
            if (t.stateNode === null)
              throw Error(a(166));
            return Fe(t), t.subtreeFlags &= -33554433, null;
          }
          e = en.current, po(t) ? _m(t) : (e = py(u, o, l), t.stateNode = e, dl(t));
        }
        return Fe(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (sa(t), u = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== o && dl(t);
        else {
          if (!o) {
            if (t.stateNode === null)
              throw Error(a(166));
            return Fe(t), t.subtreeFlags &= -33554433, null;
          }
          if (c = en.current, po(t))
            _m(t);
          else {
            var g = Gr(
              _n.current
            );
            switch (c) {
              case 1:
                c = g.createElementNS(
                  "http://www.w3.org/2000/svg",
                  u
                );
                break;
              case 2:
                c = g.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  u
                );
                break;
              default:
                switch (u) {
                  case "svg":
                    c = g.createElementNS(
                      "http://www.w3.org/2000/svg",
                      u
                    );
                    break;
                  case "math":
                    c = g.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      u
                    );
                    break;
                  case "script":
                    c = g.createElement("div"), c.innerHTML = "<script><\/script>", c = c.removeChild(
                      c.firstChild
                    );
                    break;
                  case "select":
                    c = typeof o.is == "string" ? g.createElement("select", {
                      is: o.is
                    }) : g.createElement("select"), o.multiple ? c.multiple = !0 : o.size && (c.size = o.size);
                    break;
                  default:
                    c = typeof o.is == "string" ? g.createElement(u, { is: o.is }) : g.createElement(u);
                }
            }
            c[gt] = t, c[Dt] = o;
            e: for (g = t.child; g !== null; ) {
              if (g.tag === 5 || g.tag === 6)
                c.appendChild(g.stateNode);
              else if (g.tag !== 4 && g.tag !== 27 && g.child !== null) {
                g.child.return = g, g = g.child;
                continue;
              }
              if (g === t) break e;
              for (; g.sibling === null; ) {
                if (g.return === null || g.return === t)
                  break e;
                g = g.return;
              }
              g.sibling.return = g.return, g = g.sibling;
            }
            t.stateNode = c;
            e: switch (St(c, u, o), u) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                o = !!o.autoFocus;
                break e;
              case "img":
                o = !0;
                break e;
              default:
                o = !1;
            }
            o && dl(t);
          }
        }
        return Fe(t), t.subtreeFlags &= -33554433, uf(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          l
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== o && dl(t);
        else {
          if (typeof o != "string" && t.stateNode === null)
            throw Error(a(166));
          if (e = _n.current, po(t)) {
            if (e = t.stateNode, l = t.memoizedProps, o = null, u = ft, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  o = u.memoizedProps;
              }
            e[gt] = t, e = !!(e.nodeValue === l || o !== null && o.suppressHydrationWarning === !0 || Yh(e.nodeValue, l)), e || Hl(t, !0);
          } else
            e = Gr(e).createTextNode(
              o
            ), e[gt] = t, t.stateNode = e;
        }
        return Fe(t), null;
      case 31:
        if (l = t.memoizedState, e === null || e.memoizedState !== null) {
          if (o = po(t), l !== null) {
            if (e === null) {
              if (!o) throw Error(a(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(a(557));
              e[gt] = t;
            } else
              wi(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Fe(t), e = !1;
          } else
            l = yc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = l), e = !0;
          if (!e)
            return t.flags & 256 ? (Ft(t), t) : (Ft(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(a(558));
        }
        return Fe(t), null;
      case 13:
        if (o = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (u = po(t), o !== null && o.dehydrated !== null) {
            if (e === null) {
              if (!u) throw Error(a(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(a(317));
              u[gt] = t;
            } else
              wi(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Fe(t), u = !1;
          } else
            u = yc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return t.flags & 256 ? (Ft(t), t) : (Ft(t), null);
        }
        return Ft(t), (t.flags & 128) !== 0 ? (t.lanes = l, t) : (l = o !== null, e = e !== null && e.memoizedState !== null, l && (o = t.child, u = null, o.alternate !== null && o.alternate.memoizedState !== null && o.alternate.memoizedState.cachePool !== null && (u = o.alternate.memoizedState.cachePool.pool), c = null, o.memoizedState !== null && o.memoizedState.cachePool !== null && (c = o.memoizedState.cachePool.pool), c !== u && (o.flags |= 2048)), l !== e && l && (t.child.flags |= 8192), iu(t, t.updateQueue), Fe(t), null);
      case 4:
        return Zi(), e === null && If(t.stateNode.containerInfo), t.flags |= 67108864, Fe(t), null;
      case 10:
        return ul(t.type), Fe(t), null;
      case 19:
        if (Mc(t), o = t.memoizedState, o === null) return Fe(t), null;
        if (u = (t.flags & 128) !== 0, c = o.rendering, c === null)
          if (u) Nr(o, !1);
          else {
            if (Ze !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (c = Ia(e), c !== null) {
                  for (t.flags |= 128, Nr(o, !1), e = c.updateQueue, t.updateQueue = e, iu(t, e), t.subtreeFlags = 0, e = l, l = t.child; l !== null; )
                    xm(l, e), l = l.sibling;
                  return Rr(
                    t,
                    ht.current & 1 | 2
                  ), Re && rl(t, o.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            o.tail !== null && Pt() > vu && (t.flags |= 128, u = !0, Nr(o, !1), t.lanes = 4194304);
          }
        else {
          if (!u)
            if (e = Ia(c), e !== null) {
              if (t.flags |= 128, u = !0, e = e.updateQueue, t.updateQueue = e, iu(t, e), Nr(o, !0), o.tail === null && o.tailMode !== "collapsed" && o.tailMode !== "visible" && !c.alternate && !Re)
                return Fe(t), null;
            } else
              2 * Pt() - o.renderingStartTime > vu && l !== 536870912 && (t.flags |= 128, u = !0, Nr(o, !1), t.lanes = 4194304);
          o.isBackwards ? (c.sibling = t.child, t.child = c) : (e = o.last, e !== null ? e.sibling = c : t.child = c, o.last = c);
        }
        if (o.tail !== null) {
          e = o.tail;
          e: {
            for (l = e; l !== null; ) {
              if (l.alternate !== null) {
                l = !1;
                break e;
              }
              l = l.sibling;
            }
            l = !0;
          }
          return o.rendering = e, o.tail = e.sibling, o.renderingStartTime = Pt(), e.sibling = null, c = ht.current, c = u ? c & 1 | 2 : c & 1, o.tailMode === "visible" || o.tailMode === "collapsed" || !l || Re ? Rr(t, c) : (l = c, je(vt, t), je(ht, l), Ct === null && (Ct = t)), Re && rl(t, o.treeForkCount), e;
        }
        return Fe(t), null;
      case 22:
      case 23:
        return Ft(t), Dc(), o = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== o && (t.flags |= 8192) : o && (t.flags |= 8192), o ? (l & 536870912) !== 0 && (t.flags & 128) === 0 && (Fe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Fe(t), l = t.updateQueue, l !== null && iu(t, l.retryQueue), l = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), o = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (o = t.memoizedState.cachePool.pool), o !== l && (t.flags |= 2048), e !== null && Ye(Ai), null;
      case 24:
        return l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), ul(tt), Fe(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Fe(t), null;
    }
    throw Error(a(156, t.tag));
  }
  function tE(e, t) {
    switch (vc(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return ul(tt), Zi(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return sa(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Ft(t), t.alternate === null)
            throw Error(a(340));
          wi();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Ft(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(a(340));
          wi();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Mc(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return Zi(), null;
      case 10:
        return ul(t.type), null;
      case 22:
      case 23:
        return Ft(t), Dc(), e !== null && Ye(Ai), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return ul(tt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function kv(e, t) {
    switch (vc(t), t.tag) {
      case 3:
        ul(tt), Zi();
        break;
      case 26:
      case 27:
      case 5:
        sa(t);
        break;
      case 4:
        Zi();
        break;
      case 31:
        t.memoizedState !== null && Ft(t);
        break;
      case 13:
        Ft(t);
        break;
      case 19:
        Mc(t);
        break;
      case 10:
        ul(t.type);
        break;
      case 22:
      case 23:
        Ft(t), Dc(), e !== null && Ye(Ai);
        break;
      case 24:
        ul(tt);
    }
  }
  function Mr(e, t) {
    try {
      var l = t.updateQueue, o = l !== null ? l.lastEffect : null;
      if (o !== null) {
        var u = o.next;
        l = u;
        do {
          if ((l.tag & e) === e) {
            o = void 0;
            var c = l.create, g = l.inst;
            o = c(), g.destroy = o;
          }
          l = l.next;
        } while (l !== u);
      }
    } catch (b) {
      $e(t, t.return, b);
    }
  }
  function Fl(e, t, l) {
    try {
      var o = t.updateQueue, u = o !== null ? o.lastEffect : null;
      if (u !== null) {
        var c = u.next;
        o = c;
        do {
          if ((o.tag & e) === e) {
            var g = o.inst, b = g.destroy;
            if (b !== void 0) {
              g.destroy = void 0, u = t;
              var O = l, L = b;
              try {
                L();
              } catch (G) {
                $e(
                  u,
                  O,
                  G
                );
              }
            }
          }
          o = o.next;
        } while (o !== c);
      }
    } catch (G) {
      $e(t, t.return, G);
    }
  }
  function Kv(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var l = e.stateNode;
      try {
        Um(t, l);
      } catch (o) {
        $e(e, e.return, o);
      }
    }
  }
  function Zv(e, t, l) {
    l.props = ji(
      e.type,
      e.memoizedProps
    ), l.state = e.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (o) {
      $e(e, t, o);
    }
  }
  function An(e, t) {
    try {
      var l = e.ref;
      if (l !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var o = e.stateNode;
            break;
          case 30:
            var u = e.stateNode, c = ll(e.memoizedProps, u);
            (u.ref === null || u.ref.name !== c) && (u.ref = ly(c)), o = u.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var g = new Zt(e);
              h(
                e.child,
                !1,
                FE,
                g,
                void 0,
                void 0
              ), e.stateNode = g;
            }
            o = e.stateNode;
            break;
          default:
            o = e.stateNode;
        }
        typeof l == "function" ? e.refCleanup = l(o) : l.current = o;
      }
    } catch (b) {
      $e(e, t, b);
    }
  }
  function yt(e, t) {
    var l = e.ref, o = e.refCleanup;
    if (l !== null)
      if (typeof o == "function")
        try {
          o();
        } catch (u) {
          $e(e, t, u);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (u) {
          $e(e, t, u);
        }
      else l.current = null;
  }
  function ou(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var l = 0; l < t.length; l++)
        sy(
          e.stateNode,
          t[l]
        );
  }
  function Qv(e) {
    for (var t = e.return; t !== null && (cf(t) && sy(e.stateNode, t.stateNode), !sf(t)); )
      t = t.return;
  }
  function zr(e) {
    for (var t = e.return; t !== null && (cf(t) && YE(e.stateNode, t.stateNode), !sf(t)); )
      t = t.return;
  }
  function sf(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function cf(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function ff(e) {
    var t = e.type, l = e.memoizedProps, o = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          l.autoFocus && o.focus();
          break e;
        case "img":
          l.src ? o.src = l.src : l.srcSet && (o.srcset = l.srcSet);
      }
    } catch (u) {
      $e(e, e.return, u);
    }
  }
  function df(e, t, l) {
    try {
      var o = e.stateNode;
      TE(o, e.type, l, t), o[Dt] = t;
    } catch (u) {
      $e(e, e.return, u);
    }
  }
  function Jv(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Jl(e.type) || e.tag === 4;
  }
  function pf(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Jv(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && Jl(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function gf(e, t, l, o) {
    var u = e.tag;
    if (u === 5 || u === 6)
      u = e.stateNode, t ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(u, t) : (t = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, t.appendChild(u), l = l._reactRootContainer, l != null || t.onclick !== null || (t.onclick = Rn)), ou(e, o), Le = !0;
    else if (u !== 4 && (u === 27 && (ou(e, o), o = null, Jl(e.type) && (l = e.stateNode, t = null)), e = e.child, e !== null))
      for (gf(
        e,
        t,
        l,
        o
      ), e = e.sibling; e !== null; )
        gf(
          e,
          t,
          l,
          o
        ), e = e.sibling;
  }
  function ru(e, t, l, o) {
    var u = e.tag;
    if (u === 5 || u === 6)
      u = e.stateNode, t ? l.insertBefore(u, t) : l.appendChild(u), ou(e, o), Le = !0;
    else if (u !== 4 && (u === 27 && (ou(e, o), o = null, Jl(e.type) && (l = e.stateNode)), e = e.child, e !== null))
      for (ru(
        e,
        t,
        l,
        o
      ), e = e.sibling; e !== null; )
        ru(
          e,
          t,
          l,
          o
        ), e = e.sibling;
  }
  function Wv(e) {
    var t = e.stateNode, l = e.memoizedProps;
    try {
      for (var o = e.type, u = t.attributes; u.length; )
        t.removeAttributeNode(u[0]);
      St(t, o, l), t[gt] = e, t[Dt] = l;
    } catch (c) {
      $e(e, e.return, c);
    }
  }
  var au = !1, Yt = null;
  function eh(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (au = !0);
  }
  var Dn = null;
  function th() {
    var e = Dn;
    return Dn = null, e;
  }
  var Mt = 0;
  function bo(e, t, l, o, u) {
    return Mt = 0, nh(
      e.child,
      t,
      l,
      o,
      u
    );
  }
  function nh(e, t, l, o, u) {
    for (var c = !1; e !== null; ) {
      if (e.tag === 5) {
        var g = e.stateNode;
        if (o !== null) {
          var b = Qf(g);
          o.push(b), b.view && (c = !0);
        } else
          c || Qf(g).view && (c = !0);
        au = !0, ty(
          g,
          Mt === 0 ? t : t + "_" + Mt,
          l
        ), Mt++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && u || nh(
        e.child,
        t,
        l,
        o,
        u
      ) && (c = !0));
      e = e.sibling;
    }
    return c;
  }
  function Nn(e, t) {
    for (; e !== null; )
      e.tag === 5 ? ny(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || Nn(
        e.child,
        t
      )), e = e.sibling;
  }
  function uu(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (uu(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(a(544));
          var l = t.name;
          t = il(t.default, t.share), t !== "none" && (bo(
            e,
            l,
            t,
            null,
            !1
          ) || Nn(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function mf(e, t) {
    if (e.tag === 30) {
      var l = e.stateNode, o = e.memoizedProps, u = ll(o, l), c = il(
        o.default,
        l.paired ? o.share : o.enter
      );
      c !== "none" ? bo(e, u, c, null, !1) ? (uu(e), l.paired || t || Ao(e, o.onEnter)) : Nn(e.child, !1) : uu(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        mf(e, t), e = e.sibling;
    else uu(e);
  }
  function vf(e) {
    if (Yt !== null && Yt.size !== 0) {
      var t = Yt;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var l = e.memoizedProps, o = l.name;
              if (o != null && o !== "auto") {
                var u = t.get(o);
                if (u !== void 0) {
                  var c = il(
                    l.default,
                    l.share
                  );
                  if (c !== "none" && (bo(
                    e,
                    o,
                    c,
                    null,
                    !1
                  ) ? (c = e.stateNode, u.paired = c, c.paired = u, Ao(e, l.onShare)) : Nn(e.child, !1)), t.delete(o), t.size === 0) break;
                }
              }
            }
            vf(e);
          }
          e = e.sibling;
        }
    }
  }
  function hf(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, l = ll(t, e.stateNode), o = Yt !== null ? Yt.get(l) : void 0, u = il(
        t.default,
        o !== void 0 ? t.share : t.exit
      );
      u !== "none" && (bo(e, l, u, null, !1) ? o !== void 0 ? (u = e.stateNode, o.paired = u, u.paired = o, Yt.delete(l), Ao(e, t.onShare)) : Ao(e, t.onExit) : Nn(e.child, !1)), Yt !== null && vf(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        hf(e), e = e.sibling;
    else
      Yt !== null && vf(e);
  }
  function lh(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, l = ll(t, e.stateNode);
        t = il(t.default, t.update), e.flags &= -5, t !== "none" && bo(
          e,
          l,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && lh(e);
      e = e.sibling;
    }
  }
  function yf(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, Nn(e.child, !1));
          }
          yf(e);
        }
        e = e.sibling;
      }
  }
  function su(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, Nn(e.child, !1), yf(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        su(e), e = e.sibling;
    else yf(e);
  }
  function ih(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? Nn(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && ih(e), e = e.sibling;
  }
  function Sf(e, t, l, o, u, c, g) {
    for (var b = !1; t !== null; ) {
      if (t.tag === 5) {
        var O = t.stateNode;
        if (c !== null && Mt < c.length) {
          var L = c[Mt], G = Qf(O);
          (L.view || G.view) && (b = !0);
          var q;
          if (q = (e.flags & 4) === 0)
            if (G.clip) q = !0;
            else {
              q = L.rect;
              var M = G.rect;
              q = q.y !== M.y || q.x !== M.x || q.height !== M.height || q.width !== M.width;
            }
          q && (e.flags |= 4), G.abs ? G = !L.abs : (L = L.rect, G = G.rect, G = L.height !== G.height || L.width !== G.width), G && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && ty(
          O,
          Mt === 0 ? l : l + "_" + Mt,
          u
        ), b && (e.flags & 4) !== 0 || (Dn === null && (Dn = []), Dn.push(
          O,
          Mt === 0 ? o : o + "_" + Mt,
          t.memoizedProps
        )), Mt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && g ? e.flags |= t.flags & 32 : Sf(
        e,
        t.child,
        l,
        o,
        u,
        c,
        g
      ) && (b = !0));
      t = t.sibling;
    }
    return b;
  }
  function oh(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var l = e.memoizedProps, o = e.stateNode, u = ll(l, o), c = il(l.default, l.update), g;
        g = e.memoizedState, e.memoizedState = null, o = e;
        var b = e.child;
        Mt = 0, u = Sf(
          o,
          b,
          u,
          u,
          c,
          g,
          !1
        ), (e.flags & 4) !== 0 && u && Ao(e, l.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && oh(e);
      e = e.sibling;
    }
  }
  var dt = !1, Ve = !1, Mn = !1, xf = !1, rh = typeof WeakSet == "function" ? WeakSet : Set, pt = null, zn = !1, jr = !1, cu = !1, bf = !1;
  function nE(e, t, l) {
    if (e = e.containerInfo, Yf = $o, e = cm(e), rc(e)) {
      if ("selectionStart" in e)
        var o = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          o = (o = e.ownerDocument) && o.defaultView || window;
          var u = o.getSelection && o.getSelection();
          if (u && u.rangeCount !== 0) {
            o = u.anchorNode;
            var c = u.anchorOffset, g = u.focusNode;
            u = u.focusOffset;
            try {
              o.nodeType, g.nodeType;
            } catch {
              o = null;
              break e;
            }
            var b = 0, O = -1, L = -1, G = 0, q = 0, M = e, B = null;
            t: for (; ; ) {
              for (var ee; M !== o || c !== 0 && M.nodeType !== 3 || (O = b + c), M !== g || u !== 0 && M.nodeType !== 3 || (L = b + u), M.nodeType === 3 && (b += M.nodeValue.length), (ee = M.firstChild) !== null; )
                B = M, M = ee;
              for (; ; ) {
                if (M === e) break t;
                if (B === o && ++G === c && (O = b), B === g && ++q === u && (L = b), (ee = M.nextSibling) !== null) break;
                M = B, B = M.parentNode;
              }
              M = ee;
            }
            o = O === -1 || L === -1 ? null : { start: O, end: L };
          } else o = null;
        }
      o = o || { start: 0, end: 0 };
    } else o = null;
    for (Xf = { focusedElem: e, selectionRange: o }, $o = !1, l = (l & 335544064) === l, pt = t, t = l ? 9270 : 1024; pt !== null; ) {
      if (e = pt, l && (o = e.deletions, o !== null))
        for (c = 0; c < o.length; c++)
          l && hf(o[c]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        l && eh(e), fu(l);
      else {
        if (e.tag === 22) {
          if (o = e.alternate, e.memoizedState !== null) {
            o !== null && o.memoizedState === null && l && hf(o), fu(l);
            continue;
          } else if (o !== null && o.memoizedState !== null) {
            l && eh(e), fu(l);
            continue;
          }
        }
        o = e.child, (e.subtreeFlags & t) !== 0 && o !== null ? (o.return = e, pt = o) : (l && lh(e), fu(l));
      }
    }
    Yt = null;
  }
  function fu(e) {
    for (; pt !== null; ) {
      var t = pt, l = e, o = t.alternate, u = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((u & 1024) !== 0 && o !== null) {
            l = void 0, u = o.memoizedProps, o = o.memoizedState;
            var c = t.stateNode;
            try {
              var g = ji(
                t.type,
                u
              );
              l = c.getSnapshotBeforeUpdate(
                g,
                o
              ), c.__reactInternalSnapshotBeforeUpdate = l;
            } catch (b) {
              $e(t, t.return, b);
            }
          }
          break;
        case 3:
          if ((u & 1024) !== 0) {
            if (o = t.stateNode.containerInfo, l = o.nodeType, l === 9)
              ed(o);
            else if (l === 1)
              switch (o.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  ed(o);
                  break;
                default:
                  o.textContent = "";
              }
          }
          break;
        case 5:
        case 26:
        case 27:
        case 6:
        case 4:
        case 17:
          break;
        case 30:
          l && o !== null && (l = ll(
            o.memoizedProps,
            o.stateNode
          ), u = t.memoizedProps, u = il(u.default, u.update), u !== "none" && bo(
            o,
            l,
            u,
            o.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((u & 1024) !== 0) throw Error(a(163));
      }
      if (o = t.sibling, o !== null) {
        o.return = t.return, pt = o;
        break;
      }
      pt = t.return;
    }
  }
  function ah(e, t, l) {
    var o = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        jn(e, l), o & 4 && Mr(5, l);
        break;
      case 1:
        if (jn(e, l), o & 4)
          if (e = l.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (g) {
              $e(l, l.return, g);
            }
          else {
            var u = ji(
              l.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                u,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (g) {
              $e(
                l,
                l.return,
                g
              );
            }
          }
        o & 64 && Kv(l), o & 512 && An(l, l.return);
        break;
      case 3:
        if (jn(e, l), o & 64 && (e = l.updateQueue, e !== null)) {
          if (t = null, l.child !== null)
            switch (l.child.tag) {
              case 27:
              case 5:
                t = l.child.stateNode;
                break;
              case 1:
                t = l.child.stateNode;
            }
          try {
            Um(e, t);
          } catch (g) {
            $e(l, l.return, g);
          }
        }
        break;
      case 27:
        t === null && o & 4 && Wv(l);
      case 26:
      case 5:
        jn(e, l), t === null && o & 4 && ff(l), o & 512 && An(l, l.return);
        break;
      case 12:
        jn(e, l);
        break;
      case 31:
        jn(e, l), o & 4 && fh(e, l);
        break;
      case 13:
        jn(e, l), o & 4 && dh(e, l), o & 64 && (e = l.memoizedState, e !== null && (e = e.dehydrated, e !== null && (l = gE.bind(
          null,
          l
        ), KE(e, l))));
        break;
      case 22:
        if (o = l.memoizedState !== null || dt, !o) {
          var c = t !== null && t.memoizedState !== null || Ve;
          t = dt, u = Ve, dt = o, (Ve = c) && !u ? (o = 2, (l.subtreeFlags & 8772) !== 0 && (o |= 1), yn(
            e,
            l,
            o
          )) : jn(e, l), dt = t, Ve = u;
        }
        break;
      case 30:
        jn(e, l), o & 512 && An(l, l.return);
        break;
      case 7:
        o & 512 && An(l, l.return);
      default:
        jn(e, l);
    }
  }
  function Cf(e, t) {
    for (e = e.child; e !== null; )
      uh(e, t), e = e.sibling;
  }
  function uh(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var l = e.stateNode;
          if (t) {
            var o = l.style;
            typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none";
          } else {
            var u = e.stateNode, c = e.memoizedProps.style, g = c != null && c.hasOwnProperty("display") ? c.display : null;
            u.style.display = g == null || typeof g == "boolean" ? "" : ("" + g).trim();
          }
        } catch (O) {
          $e(e, e.return, O);
        }
        Ef(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, Le = !0;
        } catch (O) {
          $e(e, e.return, O);
        }
        break;
      case 18:
        try {
          var b = e.stateNode;
          t ? ey(b, !0) : ey(e.stateNode, !1);
        } catch (O) {
          $e(e, e.return, O);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && Cf(e, t);
        break;
      default:
        Cf(e, t);
    }
  }
  function Ef(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var l = e, o = t;
          switch (l.tag) {
            case 4:
              uh(l, o);
              break e;
            case 22:
              l.memoizedState === null && Ef(l, o);
              break e;
            default:
              Ef(l, o);
          }
        }
        e = e.sibling;
      }
  }
  function sh(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, sh(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && va(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Xe = null, zt = !1;
  function vn(e, t, l) {
    for (l = l.child; l !== null; )
      ch(e, t, l), l = l.sibling;
  }
  function ch(e, t, l) {
    if (Bt && typeof Bt.onCommitFiberUnmount == "function")
      try {
        Bt.onCommitFiberUnmount(lr, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        Ve || yt(l, t), vn(
          e,
          t,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !Ve && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        Ve || yt(l, t), zr(l);
        var o = Xe, u = zt;
        Jl(l.type) && (Xe = l.stateNode, zt = !1), vn(
          e,
          t,
          l
        ), gy(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), Xe = o, zt = u;
        break;
      case 5:
        Ve || yt(l, t), zr(l);
      case 6:
        if (l.tag === 6 && zr(l), o = Xe, u = zt, Xe = null, vn(
          e,
          t,
          l
        ), Xe = o, zt = u, Xe !== null)
          if (zt)
            try {
              (Xe.nodeType === 9 ? Xe.body : Xe.nodeName === "HTML" ? Xe.ownerDocument.body : Xe).removeChild(l.stateNode), Le = !0;
            } catch (c) {
              $e(
                l,
                t,
                c
              );
            }
          else
            try {
              Xe.removeChild(l.stateNode), Le = !0;
            } catch (c) {
              $e(
                l,
                t,
                c
              );
            }
        break;
      case 18:
        Xe !== null && (zt ? (e = Xe, Wh(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          l.stateNode
        ), Po(e)) : Wh(Xe, l.stateNode));
        break;
      case 4:
        o = Xe, u = zt, Xe = l.stateNode.containerInfo, zt = !0, vn(
          e,
          t,
          l
        ), Xe = o, zt = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Fl(2, l, t), Ve || Fl(4, l, t), vn(
          e,
          t,
          l
        );
        break;
      case 1:
        Ve || (yt(l, t), o = l.stateNode, typeof o.componentWillUnmount == "function" && Zv(
          l,
          t,
          o
        )), vn(
          e,
          t,
          l
        );
        break;
      case 21:
        vn(
          e,
          t,
          l
        );
        break;
      case 22:
        Ve = (o = Ve) || l.memoizedState !== null, vn(
          e,
          t,
          l
        ), Ve = o;
        break;
      case 30:
        yt(l, t), vn(
          e,
          t,
          l
        );
        break;
      case 7:
        Ve || yt(l, t), vn(
          e,
          t,
          l
        );
        break;
      default:
        vn(
          e,
          t,
          l
        );
    }
  }
  function fh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Po(e);
      } catch (l) {
        $e(t, t.return, l);
      }
    }
  }
  function dh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Po(e);
      } catch (l) {
        $e(t, t.return, l);
      }
  }
  function lE(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new rh()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new rh()), t;
      default:
        throw Error(a(435, e.tag));
    }
  }
  function du(e, t) {
    var l = lE(e);
    t.forEach(function(o) {
      if (!l.has(o)) {
        l.add(o);
        var u = mE.bind(null, e, o);
        o.then(u, u);
      }
    });
  }
  function Rt(e, t, l) {
    var o = t.deletions;
    if (o !== null)
      for (var u = 0; u < o.length; u++) {
        var c = o[u], g = e, b = t, O = b;
        e: for (; O !== null; ) {
          switch (O.tag) {
            case 27:
              if (Jl(O.type)) {
                Xe = O.stateNode, zt = !1;
                break e;
              }
              break;
            case 5:
              Xe = O.stateNode, zt = !1;
              break e;
            case 3:
            case 4:
              Xe = O.stateNode.containerInfo, zt = !0;
              break e;
          }
          O = O.return;
        }
        if (Xe === null) throw Error(a(160));
        ch(g, b, c), Xe = null, zt = !1, g = c.alternate, g !== null && (g.return = null), c.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        ph(t, e, l), t = t.sibling;
  }
  var hn = null;
  function ph(e, t, l) {
    var o = e.alternate, u = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (u & 4 && (o = e.updateQueue, o = o !== null ? o.events : null, o !== null))
          for (var c = 0; c < o.length; c++) {
            var g = o[c];
            g.ref.impl = g.nextImpl;
          }
        Rt(t, e, l), Tt(e), u & 4 && (Fl(3, e, e.return), Mr(3, e), Fl(5, e, e.return));
        break;
      case 1:
        Rt(t, e, l), Tt(e), u & 512 && (Ve || o === null || yt(o, o.return)), u & 64 && dt && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (l = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = l === null ? t : l.concat(t))));
        break;
      case 26:
        if (c = hn, Rt(t, e, l), Tt(e), u & 512 && (Ve || o === null || yt(o, o.return)), u & 4)
          if (u = o !== null ? o.memoizedState : null, l = e.memoizedState, o === null)
            if (l === null)
              if (e.stateNode === null)
                if (dt)
                  e.stateNode = Zh(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, l = e.memoizedProps, u = c.ownerDocument || c;
                    t: switch (t) {
                      case "title":
                        o = u.getElementsByTagName("title")[0], (!o || o[rr] || o[gt] || o.namespaceURI === "http://www.w3.org/2000/svg" || o.hasAttribute("itemprop")) && (o = u.createElement(t), u.head.insertBefore(
                          o,
                          u.querySelector("head > title")
                        )), St(o, t, l), o[gt] = e, ct(o), t = o;
                        break e;
                      case "link":
                        if (c = xy(
                          "link",
                          "href",
                          u
                        ).get(t + (l.href || ""))) {
                          for (g = 0; g < c.length; g++)
                            if (o = c[g], o.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && o.getAttribute("rel") === (l.rel == null ? null : l.rel) && o.getAttribute("title") === (l.title == null ? null : l.title) && o.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                              c.splice(g, 1);
                              break t;
                            }
                        }
                        o = u.createElement(t), St(o, t, l), u.head.appendChild(o);
                        break;
                      case "meta":
                        if (c = xy(
                          "meta",
                          "content",
                          u
                        ).get(t + (l.content || ""))) {
                          for (g = 0; g < c.length; g++)
                            if (o = c[g], o.getAttribute("content") === (l.content == null ? null : "" + l.content) && o.getAttribute("name") === (l.name == null ? null : l.name) && o.getAttribute("property") === (l.property == null ? null : l.property) && o.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && o.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                              c.splice(g, 1);
                              break t;
                            }
                        }
                        o = u.createElement(t), St(o, t, l), u.head.appendChild(o);
                        break;
                      default:
                        throw Error(a(468, t));
                    }
                    o[gt] = e, ct(o), t = o;
                  }
                  e.stateNode = t;
                }
              else
                dt || ad(c, e.type, e.stateNode);
            else
              e.stateNode = Sy(
                c,
                l,
                e.memoizedProps
              );
          else
            u !== l ? (u === null ? (t = o.stateNode, t === null || Ve || t.parentNode.removeChild(t)) : u.count--, l === null ? dt || ad(c, e.type, e.stateNode) : Sy(c, l, e.memoizedProps)) : l === null && e.stateNode !== null && df(
              e,
              e.memoizedProps,
              o.memoizedProps
            );
        break;
      case 27:
        Rt(t, e, l), Tt(e), u & 512 && (Ve || o === null || yt(o, o.return)), o !== null && u & 4 && df(
          e,
          e.memoizedProps,
          o.memoizedProps
        );
        break;
      case 5:
        if (c = Mn, Mn = !1, Rt(t, e, l), Mn = c, Tt(e), u & 512 && (Ve || o === null || yt(o, o.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            no(t, ""), Le = !0;
          } catch (G) {
            $e(e, e.return, G);
          }
        }
        u & 4 && e.stateNode != null && (t = e.memoizedProps, df(
          e,
          t,
          o !== null ? o.memoizedProps : t
        )), u & 1024 && (xf = !0);
        break;
      case 6:
        if (Rt(t, e, l), Tt(e), u & 4) {
          if (e.stateNode === null)
            throw Error(a(162));
          t = e.memoizedProps, l = e.stateNode;
          try {
            l.nodeValue = t, Le = !0;
          } catch (G) {
            $e(e, e.return, G);
          }
        }
        break;
      case 3:
        if (Le = !1, Tu = null, c = hn, hn = Ir(t.containerInfo), Rt(t, e, l), hn = c, Tt(e), u & 4 && o !== null && o.memoizedState.isDehydrated)
          try {
            Po(t.containerInfo);
          } catch (G) {
            $e(e, e.return, G);
          }
        xf && (xf = !1, gh(e)), Le = !1;
        break;
      case 4:
        u = Mn, Mn = dt, o = jg(), c = hn, hn = Ir(
          e.stateNode.containerInfo
        ), Rt(t, e, l), Tt(e), hn = c, Le && jr && (cu = !0), Le = o, Mn = u;
        break;
      case 12:
        Rt(t, e, l), Tt(e);
        break;
      case 31:
        Rt(t, e, l), Tt(e), u & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, du(e, t)));
        break;
      case 13:
        Rt(t, e, l), Tt(e), e.child.flags & 8192 && e.memoizedState !== null != (o !== null && o.memoizedState !== null) && (mu = Pt()), u & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, du(e, t)));
        break;
      case 22:
        c = e.memoizedState !== null, g = o !== null && o.memoizedState !== null;
        var b = dt, O = Ve, L = Mn;
        dt = b || c, Mn = L || c, Ve = O || g, Rt(t, e, l), Ve = O, Mn = L, dt = b, Tt(e), u & 8192 && (t = e.stateNode, t._visibility = c ? t._visibility & -2 : t._visibility | 1, !c || o === null || g || dt || Ve || (t = g || Ve, l = dt, o = Ve, dt = c || dt, Ve = t, Yl(e, 2), dt = l, Ve = o), !c && Mn || Cf(e, c)), u & 4 && (t = e.updateQueue, t !== null && (l = t.retryQueue, l !== null && (t.retryQueue = null, du(e, l))));
        break;
      case 19:
        Rt(t, e, l), Tt(e), u & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, du(e, t)));
        break;
      case 30:
        u & 512 && (Ve || o === null || yt(o, o.return)), u = jg(), c = jr, g = (l & 335544064) === l, b = e.memoizedProps, jr = g && il(
          b.default,
          b.update
        ) !== "none", Rt(t, e, l), Tt(e), g && o !== null && Le && (e.flags |= 4), jr = c, Le = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (Ve || o === null || yt(o, o.return)), o && o.stateNode !== null && (o.stateNode._fragmentFiber = e);
      default:
        Rt(t, e, l), Tt(e);
    }
  }
  function Tt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var l, o = e.return; o !== null; ) {
          if (Jv(o)) {
            l = o;
            break;
          }
          o = o.return;
        }
        o = null;
        for (var u = e.return; u !== null; ) {
          if (cf(u)) {
            var c = u.stateNode;
            o === null ? o = [c] : o.push(c);
          }
          if (sf(u)) break;
          u = u.return;
        }
        var g = o;
        if (l == null) throw Error(a(160));
        switch (l.tag) {
          case 27:
            var b = l.stateNode, O = pf(e);
            ru(
              e,
              O,
              b,
              g
            );
            break;
          case 5:
            var L = l.stateNode;
            l.flags & 32 && (no(L, ""), l.flags &= -33);
            var G = pf(e);
            ru(
              e,
              G,
              L,
              g
            );
            break;
          case 3:
          case 4:
            var q = l.stateNode.containerInfo, M = pf(e);
            gf(
              e,
              M,
              q,
              g
            );
            break;
          default:
            throw Error(a(161));
        }
      } catch (B) {
        $e(e, e.return, B);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function gh(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        gh(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, $o = !0, t.reset(), $o = !1), e = e.sibling;
      }
  }
  function Co(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        mh(t, e), t = t.sibling;
    else oh(t);
  }
  function mh(e, t) {
    var l = e.alternate;
    if (l === null) mf(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (bf = zn = !1, th(), Co(t, e), !zn && !cu) {
            if (e = Dn, e !== null)
              for (var o = 0; o < e.length; o += 3) {
                l = e[o];
                var u = e[o + 1];
                ny(l, e[o + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + u + ")"
                  }
                );
              }
            e = t.containerInfo, e = e.nodeType === 9 ? e.documentElement : e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "" && (e.style.viewTransitionName = "none", e.animate(
              { opacity: [0, 0], pointerEvents: ["none", "none"] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition-group(root)"
              }
            ), e.animate(
              { width: [0, 0], height: [0, 0] },
              {
                duration: 0,
                fill: "forwards",
                pseudoElement: "::view-transition"
              }
            )), bf = !0;
          }
          Dn = null;
          break;
        case 5:
          Co(t, e);
          break;
        case 4:
          o = zn, zn = !1, Co(t, e), zn && (cu = !0), zn = o;
          break;
        case 22:
          e.memoizedState === null && (l.memoizedState !== null ? mf(e, !1) : Co(t, e));
          break;
        case 30:
          o = zn, u = th(), zn = !1, Co(t, e), zn && (e.flags |= 4);
          var c = e.memoizedProps, g = e.stateNode;
          t = ll(c, g), g = ll(l.memoizedProps, g);
          var b = il(c.default, c.update);
          b === "none" ? t = !1 : (c = l.memoizedState, l.memoizedState = null, l = e.child, Mt = 0, t = Sf(
            e,
            l,
            t,
            g,
            b,
            c,
            !0
          ), Mt !== (c === null ? 0 : c.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (Ao(
            e,
            e.memoizedProps.onUpdate
          ), Dn = u) : u !== null && (u.push.apply(u, Dn), Dn = u), zn = (e.flags & 32) !== 0 ? !0 : o;
          break;
        default:
          Co(t, e);
      }
  }
  function jn(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        ah(e, t.alternate, t), t = t.sibling;
  }
  function Yl(e, t) {
    for (e = e.child; e !== null; ) {
      var l = e, o = t;
      switch (l.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          Fl(4, l, l.return), Yl(
            l,
            o
          );
          break;
        case 1:
          yt(l, l.return);
          var u = l.stateNode;
          typeof u.componentWillUnmount == "function" && Zv(
            l,
            l.return,
            u
          ), Yl(
            l,
            o
          );
          break;
        case 27:
          (o & 2) !== 0 && gy(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          yt(l, l.return), l.tag !== 5 && l.tag !== 27 || zr(l), Yl(
            l,
            o
          );
          break;
        case 6:
          zr(l);
          break;
        case 26:
          yt(l, l.return), u = l.stateNode, l.memoizedState !== null || u === null || Ve || u.parentNode.removeChild(u), Yl(
            l,
            o
          );
          break;
        case 22:
          l.memoizedState === null && Yl(
            l,
            o
          );
          break;
        case 30:
          yt(l, l.return), Yl(
            l,
            o
          );
          break;
        case 7:
          yt(l, l.return);
        default:
          Yl(
            l,
            o
          );
      }
      e = e.sibling;
    }
  }
  function yn(e, t, l) {
    for (l = (t.subtreeFlags & 8772) !== 0 ? l : l & -2, t = t.child; t !== null; ) {
      var o = t.alternate, u = e, c = t, g = c.flags, b = (l & 1) !== 0;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          yn(
            u,
            c,
            l
          ), Mr(4, c);
          break;
        case 1:
          if (yn(
            u,
            c,
            l
          ), o = c, u = o.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (G) {
              $e(o, o.return, G);
            }
          if (o = c, u = o.updateQueue, u !== null) {
            var O = o.stateNode;
            try {
              var L = u.shared.hiddenCallbacks;
              if (L !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < L.length; u++)
                  Vm(L[u], O);
            } catch (G) {
              $e(o, o.return, G);
            }
          }
          b && g & 64 && Kv(c), An(c, c.return);
          break;
        case 27:
          (l & 2) !== 0 && Wv(c);
        case 5:
          c.tag !== 5 && c.tag !== 27 || Qv(c), yn(
            u,
            c,
            l
          ), b && o === null && g & 4 && ff(c), An(c, c.return);
          break;
        case 6:
          Qv(c);
          break;
        case 26:
          O = c.stateNode, c.memoizedState !== null || O === null || dt || ad(
            Ir(O.ownerDocument),
            c.type,
            O
          ), yn(
            u,
            c,
            l
          ), b && o === null && g & 4 && ff(c), An(c, c.return);
          break;
        case 12:
          yn(
            u,
            c,
            l
          );
          break;
        case 31:
          yn(
            u,
            c,
            l
          ), b && g & 4 && fh(u, c);
          break;
        case 13:
          yn(
            u,
            c,
            l
          ), b && g & 4 && dh(u, c);
          break;
        case 22:
          c.memoizedState === null && yn(
            u,
            c,
            l
          ), An(c, c.return);
          break;
        case 30:
          yn(
            u,
            c,
            l
          ), An(c, c.return);
          break;
        case 7:
          An(c, c.return);
        default:
          yn(
            u,
            c,
            l
          );
      }
      t = t.sibling;
    }
  }
  function wf(e, t) {
    var l = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== l && (e != null && e.refCount++, l != null && Sr(l));
  }
  function _f(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Sr(e));
  }
  function un(e, t, l, o) {
    var u = (l & 335544064) === l;
    if (t.subtreeFlags & (u ? 10262 : 10256))
      for (t = t.child; t !== null; )
        vh(
          e,
          t,
          l,
          o
        ), t = t.sibling;
    else u && ih(t);
  }
  function vh(e, t, l, o) {
    var u = (l & 335544064) === l;
    u && t.alternate === null && t.return !== null && t.return.alternate !== null && su(t);
    var c = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        un(
          e,
          t,
          l,
          o
        ), c & 2048 && Mr(9, t);
        break;
      case 1:
        un(
          e,
          t,
          l,
          o
        );
        break;
      case 3:
        un(
          e,
          t,
          l,
          o
        ), u && bf && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), c & 2048 && (c = null, t.alternate !== null && (c = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== c && (t.refCount++, c != null && Sr(c)));
        break;
      case 12:
        if (c & 2048) {
          un(
            e,
            t,
            l,
            o
          ), c = t.stateNode;
          try {
            var g = t.memoizedProps, b = g.id, O = g.onPostCommit;
            typeof O == "function" && O(
              b,
              t.alternate === null ? "mount" : "update",
              c.passiveEffectDuration,
              -0
            );
          } catch (L) {
            $e(t, t.return, L);
          }
        } else
          un(
            e,
            t,
            l,
            o
          );
        break;
      case 31:
        un(
          e,
          t,
          l,
          o
        );
        break;
      case 13:
        un(
          e,
          t,
          l,
          o
        );
        break;
      case 23:
        break;
      case 22:
        g = t.stateNode, b = t.alternate, t.memoizedState !== null ? (u && b !== null && b.memoizedState === null && su(b), g._visibility & 2 ? un(
          e,
          t,
          l,
          o
        ) : Lr(
          e,
          t
        )) : (u && b !== null && b.memoizedState !== null && su(t), g._visibility & 2 ? un(
          e,
          t,
          l,
          o
        ) : (g._visibility |= 2, Eo(
          e,
          t,
          l,
          o,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), c & 2048 && wf(b, t);
        break;
      case 24:
        un(
          e,
          t,
          l,
          o
        ), c & 2048 && _f(t.alternate, t);
        break;
      case 30:
        u && (c = t.alternate, c !== null && (Nn(c.child, !0), Nn(t.child, !0))), un(
          e,
          t,
          l,
          o
        );
        break;
      default:
        un(
          e,
          t,
          l,
          o
        );
    }
  }
  function Eo(e, t, l, o, u) {
    for (u = u && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var c = e, g = t, b = l, O = o, L = g.flags;
      switch (g.tag) {
        case 0:
        case 11:
        case 15:
          Eo(
            c,
            g,
            b,
            O,
            u
          ), Mr(8, g);
          break;
        case 23:
          break;
        case 22:
          var G = g.stateNode;
          g.memoizedState !== null ? G._visibility & 2 ? Eo(
            c,
            g,
            b,
            O,
            u
          ) : Lr(
            c,
            g
          ) : (G._visibility |= 2, Eo(
            c,
            g,
            b,
            O,
            u
          )), u && L & 2048 && wf(
            g.alternate,
            g
          );
          break;
        case 24:
          Eo(
            c,
            g,
            b,
            O,
            u
          ), u && L & 2048 && _f(g.alternate, g);
          break;
        default:
          Eo(
            c,
            g,
            b,
            O,
            u
          );
      }
      t = t.sibling;
    }
  }
  function Lr(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var l = e, o = t, u = o.flags;
        switch (o.tag) {
          case 22:
            Lr(l, o), u & 2048 && wf(
              o.alternate,
              o
            );
            break;
          case 24:
            Lr(l, o), u & 2048 && _f(o.alternate, o);
            break;
          default:
            Lr(l, o);
        }
        t = t.sibling;
      }
  }
  var Li = 8192;
  function Hi(e, t, l) {
    if (e.subtreeFlags & Li)
      for (e = e.child; e !== null; )
        hh(
          e,
          t,
          l
        ), e = e.sibling;
  }
  function hh(e, t, l) {
    switch (e.tag) {
      case 26:
        Hi(
          e,
          t,
          l
        ), e.flags & Li && (e.memoizedState !== null ? sw(
          l,
          hn,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && wy(l, e)));
        break;
      case 5:
        Hi(
          e,
          t,
          l
        ), e.flags & Li && (e = e.stateNode, (t & 335544128) === t && wy(l, e));
        break;
      case 3:
      case 4:
        var o = hn;
        hn = Ir(e.stateNode.containerInfo), Hi(
          e,
          t,
          l
        ), hn = o;
        break;
      case 22:
        e.memoizedState === null && (o = e.alternate, o !== null && o.memoizedState !== null ? (o = Li, Li = 16777216, Hi(
          e,
          t,
          l
        ), Li = o) : Hi(
          e,
          t,
          l
        ));
        break;
      case 30:
        if ((e.flags & Li) !== 0 && (o = e.memoizedProps.name, o != null && o !== "auto")) {
          var u = e.stateNode;
          u.paired = null, Yt === null && (Yt = /* @__PURE__ */ new Map()), Yt.set(o, u);
        }
        Hi(
          e,
          t,
          l
        );
        break;
      default:
        Hi(
          e,
          t,
          l
        );
    }
  }
  function yh(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function Hr(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var o = t[l];
          pt = o, xh(
            o,
            e
          );
        }
      yh(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        Sh(e), e = e.sibling;
  }
  function Sh(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Hr(e), e.flags & 2048 && Fl(9, e, e.return);
        break;
      case 3:
        Hr(e);
        break;
      case 12:
        Hr(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, pu(e)) : Hr(e);
        break;
      default:
        Hr(e);
    }
  }
  function pu(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var o = t[l];
          pt = o, xh(
            o,
            e
          );
        }
      yh(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          Fl(8, t, t.return), pu(t);
          break;
        case 22:
          l = t.stateNode, l._visibility & 2 && (l._visibility &= -3, pu(t));
          break;
        default:
          pu(t);
      }
      e = e.sibling;
    }
  }
  function xh(e, t) {
    for (; pt !== null; ) {
      var l = pt;
      switch (l.tag) {
        case 0:
        case 11:
        case 15:
          Fl(8, l, t);
          break;
        case 23:
        case 22:
          if (l.memoizedState !== null && l.memoizedState.cachePool !== null) {
            var o = l.memoizedState.cachePool.pool;
            o != null && o.refCount++;
          }
          break;
        case 24:
          Sr(l.memoizedState.cache);
      }
      if (o = l.child, o !== null) o.return = l, pt = o;
      else
        e: for (l = e; pt !== null; ) {
          o = pt;
          var u = o.sibling, c = o.return;
          if (sh(o), o === l) {
            pt = null;
            break e;
          }
          if (u !== null) {
            u.return = c, pt = u;
            break e;
          }
          pt = c;
        }
    }
  }
  var iE = {
    getCacheForType: function(e) {
      var t = mt(tt), l = t.data.get(e);
      return l === void 0 && (l = e(), t.data.set(e, l)), l;
    },
    cacheSignal: function() {
      return mt(tt).controller.signal;
    }
  }, oE = typeof WeakMap == "function" ? WeakMap : Map, He = 0, Ie = null, Oe = null, Ne = 0, Ue = 0, Xt = null, Xl = !1, wo = !1, Rf = !1, pl = 0, Ze = 0, kl = 0, Vi = 0, gu = 0, kt = 0, _o = 0, Vr = null, jt = null, Tf = !1, mu = 0, bh = 0, vu = 1 / 0, hu = null, Kl = null, ke = 0, Sn = null, Ui = null, Ln = 0, Of = 0, Af = null, Ch = null, Ro = null, To = null, Oo = null, Ur = 0, yu = null;
  function Kt() {
    return (He & 2) !== 0 && Ne !== 0 ? Ne & -Ne : J.T !== null ? $f() : _g();
  }
  function Eh() {
    if (kt === 0)
      if ((Ne & 536870912) === 0 || Re) {
        var e = da;
        da <<= 1, (da & 3932160) === 0 && (da = 262144), kt = e;
      } else kt = 536870912;
    return e = vt.current, e !== null && (e.flags |= 32), kt;
  }
  function Ao(e, t) {
    if (t != null) {
      var l = e.stateNode, o = l.ref;
      o === null && (o = l.ref = ly(
        ll(e.memoizedProps, l)
      )), To === null && (To = []), To.push(t.bind(null, o));
    }
  }
  function Lt(e, t, l) {
    (e === Ie && (Ue === 2 || Ue === 9) || e.cancelPendingCommit !== null) && (Do(e, 0), Zl(
      e,
      Ne,
      kt,
      !1
    )), or(e, l), ((He & 2) === 0 || e !== Ie) && (e === Ie && ((He & 2) === 0 && (Vi |= l), Ze === 4 && Zl(
      e,
      Ne,
      kt,
      !1
    )), Hn(e));
  }
  function wh(e, t, l) {
    if ((He & 6) !== 0) throw Error(a(327));
    var o = !l && (t & 127) === 0 && (t & e.expiredLanes) === 0 || ir(e, t), u = o ? uE(e, t) : Nf(e, t, !0), c = o;
    do {
      if (u === 0) {
        wo && !o && Zl(e, t, 0, !1);
        break;
      } else {
        if (l = e.current.alternate, c && !rE(l)) {
          u = Nf(e, t, !1), c = !1;
          continue;
        }
        if (u === 2) {
          if (c = t, e.errorRecoveryDisabledLanes & c)
            var g = 0;
          else
            g = e.pendingLanes & -536870913, g = g !== 0 ? g : g & 536870912 ? 536870912 : 0;
          if (g !== 0) {
            t = g;
            e: {
              var b = e;
              u = Vr;
              var O = b.current.memoizedState.isDehydrated;
              if (O && (Do(b, g).flags |= 256), g = Nf(
                b,
                g,
                !1
              ), g !== 2 && g !== 6) {
                if (Rf && !O) {
                  b.errorRecoveryDisabledLanes |= c, Vi |= c, u = 4;
                  break e;
                }
                c = jt, jt = u, c !== null && (jt === null ? jt = c : jt.push.apply(
                  jt,
                  c
                ));
              }
              u = g;
            }
            if (c = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          Do(e, 0), Zl(e, t, 0, !0);
          break;
        }
        e: {
          switch (o = e, c = u, c) {
            case 0:
            case 1:
              throw Error(a(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Zl(
                o,
                t,
                kt,
                !Xl
              );
              break e;
            case 2:
              jt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(a(329));
          }
          if ((t & 62914560) === t && (u = mu + 300 - Pt(), 10 < u)) {
            if (Zl(
              o,
              t,
              kt,
              !Xl
            ), ga(o, 0, !0) !== 0) break e;
            Ln = t, o.timeoutHandle = Zf(
              _h.bind(
                null,
                o,
                l,
                jt,
                hu,
                Tf,
                t,
                kt,
                Vi,
                _o,
                Xl,
                c,
                "Throttled",
                -0,
                0
              ),
              u
            );
            break e;
          }
          _h(
            o,
            l,
            jt,
            hu,
            Tf,
            t,
            kt,
            Vi,
            _o,
            Xl,
            c,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Hn(e);
  }
  function _h(e, t, l, o, u, c, g, b, O, L, G, q, M, B) {
    e.timeoutHandle = -1;
    var ee = t.subtreeFlags, fe = (c & 335544064) === c;
    if (q = null, (fe || ee & 8192 || (ee & 16785408) === 16785408) && (q = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: Rn
    }, Yt = null, hh(
      t,
      c,
      q
    ), fe && (ee = q, fe = e.containerInfo, fe = (fe.nodeType === 9 ? fe : fe.ownerDocument).__reactViewTransition, fe != null && (ee.count++, ee.waitingForViewTransition = !0, ee = Yr.bind(ee), fe.finished.then(ee, ee))), ee = (c & 62914560) === c ? mu - Pt() : (c & 4194048) === c ? bh - Pt() : 0, ee = cw(
      q,
      ee
    ), ee !== null)) {
      Ln = c, e.cancelPendingCommit = ee(
        zh.bind(
          null,
          e,
          t,
          c,
          l,
          o,
          u,
          g,
          b,
          O,
          L,
          G,
          q,
          null,
          M,
          B
        )
      ), Zl(e, c, g, !L);
      return;
    }
    zh(
      e,
      t,
      c,
      l,
      o,
      u,
      g,
      b,
      O,
      L,
      G,
      q
    );
  }
  function rE(e) {
    for (var t = e; ; ) {
      var l = t.tag;
      if ((l === 0 || l === 11 || l === 15) && t.flags & 16384 && (l = t.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var o = 0; o < l.length; o++) {
          var u = l[o], c = u.getSnapshot;
          u = u.value;
          try {
            if (!qt(c(), u)) return !1;
          } catch {
            return !1;
          }
        }
      if (l = t.child, t.subtreeFlags & 16384 && l !== null)
        l.return = t, t = l;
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
  function Zl(e, t, l, o) {
    t = xg(e, t), t &= ~gu, t &= ~Vi, e.suspendedLanes |= t, e.pingedLanes &= ~t, o && (e.warmLanes |= t), o = e.expirationTimes;
    for (var u = t; 0 < u; ) {
      var c = 31 - Gt(u), g = 1 << c;
      o[c] = -1, u &= ~g;
    }
    l !== 0 && Cg(e, l, t);
  }
  function Su() {
    return (He & 6) === 0 ? ($r(0), !1) : !0;
  }
  function Df() {
    if (Oe !== null) {
      if (Ue === 0)
        var e = Oe.return;
      else
        e = Oe, al = _i = null, Vc(e), vo = null, Cr = 0, e = Oe;
      for (; e !== null; )
        kv(e.alternate, e), e = e.return;
      Oe = null;
    }
  }
  function Do(e, t) {
    var l = e.timeoutHandle;
    return l !== -1 && (e.timeoutHandle = -1, DE(l)), l = e.cancelPendingCommit, l !== null && (e.cancelPendingCommit = null, l()), Ln = 0, Df(), Ie = e, Oe = l = ol(e.current, null), Ne = t, Ue = 0, Xt = null, Xl = !1, wo = ir(e, t), Rf = !1, _o = kt = gu = Vi = kl = Ze = 0, jt = Vr = null, Tf = !1, pl = xg(e, t), Ta(), l;
  }
  function Rh(e, t) {
    we = null, J.H = Ja, t === mo || t === Ua ? (t = zm(), Ue = 3) : t === wc ? (t = zm(), Ue = 4) : Ue = t === Jc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Xt = t, Oe === null && (Ze = 1, Wa(
      e,
      ln(t, e.current)
    ));
  }
  function Th() {
    var e = vt.current;
    return e === null ? !0 : (Ne & 4194048) === Ne ? Ct === null : (Ne & 62914560) === Ne || (Ne & 536870912) !== 0 ? e === Ct : !1;
  }
  function Oh() {
    var e = J.H;
    return J.H = Ja, e === null ? Ja : e;
  }
  function Ah() {
    var e = J.A;
    return J.A = iE, e;
  }
  function xu() {
    Ze = 4, Xl || (Ne & 4194048) !== Ne && vt.current !== null || (wo = !0), (kl & 134217727) === 0 && (Vi & 134217727) === 0 || Ie === null || Zl(
      Ie,
      Ne,
      kt,
      !1
    );
  }
  function Nf(e, t, l) {
    var o = He;
    He |= 2;
    var u = Oh(), c = Ah();
    (Ie !== e || Ne !== t) && (hu = null, Do(e, t)), t = !1;
    var g = Ze;
    e: do
      try {
        if (Ue !== 0 && Oe !== null) {
          var b = Oe, O = Xt;
          switch (Ue) {
            case 8:
              Df(), g = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              vt.current === null && (t = !0);
              var L = Ue;
              if (Ue = 0, Xt = null, No(e, b, O, L), l && wo) {
                g = 0;
                break e;
              }
              break;
            default:
              L = Ue, Ue = 0, Xt = null, No(e, b, O, L);
          }
        }
        aE(), g = Ze;
        break;
      } catch (G) {
        Rh(e, G);
      }
    while (!0);
    return t && e.shellSuspendCounter++, al = _i = null, He = o, J.H = u, J.A = c, Oe === null && (Ie = null, Ne = 0, Ta()), g;
  }
  function aE() {
    for (; Oe !== null; ) Dh(Oe);
  }
  function uE(e, t) {
    var l = He;
    He |= 2;
    var o = Oh(), u = Ah();
    Ie !== e || Ne !== t ? (hu = null, vu = Pt() + 500, Do(e, t)) : wo = ir(
      e,
      t
    );
    e: do
      try {
        if (Ue !== 0 && Oe !== null) {
          t = Oe;
          var c = Xt;
          t: switch (Ue) {
            case 1:
              Ue = 0, Xt = null, No(e, t, c, 1);
              break;
            case 2:
            case 9:
              if (Nm(c)) {
                Ue = 0, Xt = null, Nh(t);
                break;
              }
              t = function() {
                Ue !== 2 && Ue !== 9 || Ie !== e || (Ue = 7), Hn(e);
              }, c.then(t, t);
              break e;
            case 3:
              Ue = 7;
              break e;
            case 4:
              Ue = 5;
              break e;
            case 7:
              Nm(c) ? (Ue = 0, Xt = null, Nh(t)) : (Ue = 0, Xt = null, No(e, t, c, 7));
              break;
            case 5:
              var g = null;
              switch (Oe.tag) {
                case 26:
                  g = Oe.memoizedState;
                case 5:
                case 27:
                  var b = Oe;
                  if (g ? Cy(g) : b.stateNode.complete) {
                    Ue = 0, Xt = null;
                    var O = b.sibling;
                    if (O !== null) Oe = O;
                    else {
                      var L = b.return;
                      L !== null ? (Oe = L, bu(L)) : Oe = null;
                    }
                    break t;
                  }
              }
              Ue = 0, Xt = null, No(e, t, c, 5);
              break;
            case 6:
              Ue = 0, Xt = null, No(e, t, c, 6);
              break;
            case 8:
              Df(), Ze = 6;
              break e;
            default:
              throw Error(a(462));
          }
        }
        sE();
        break;
      } catch (G) {
        Rh(e, G);
      }
    while (!0);
    return al = _i = null, J.H = o, J.A = u, He = l, Oe !== null ? 0 : (Ie = null, Ne = 0, Ta(), Ze);
  }
  function sE() {
    for (; Oe !== null && !R1(); )
      Dh(Oe);
  }
  function Dh(e) {
    var t = Yv(e.alternate, e, pl);
    e.memoizedProps = e.pendingProps, t === null ? bu(e) : Oe = t;
  }
  function Nh(e) {
    var t = e, l = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = $v(
          l,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Ne
        );
        break;
      case 11:
        t = $v(
          l,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Ne
        );
        break;
      case 5:
        Vc(t);
        var o = t;
        o === ft && (Re ? (za(o), o.tag === 5 && o.stateNode != null && (qe = o.stateNode)) : (za(o), Re = !0));
      default:
        kv(l, t), t = Oe = xm(t, pl), t = Yv(l, t, pl);
    }
    e.memoizedProps = e.pendingProps, t === null ? bu(e) : Oe = t;
  }
  function No(e, t, l, o) {
    al = _i = null, Vc(t), vo = null, Cr = 0;
    var u = t.return;
    try {
      if (ZC(
        e,
        u,
        t,
        l,
        Ne
      )) {
        Ze = 1, Wa(
          e,
          ln(l, e.current)
        ), Oe = null;
        return;
      }
    } catch (c) {
      if (u !== null) throw Oe = u, c;
      Ze = 1, Wa(
        e,
        ln(l, e.current)
      ), Oe = null;
      return;
    }
    t.flags & 32768 ? (Re || o === 1 ? e = !0 : wo || (Ne & 536870912) !== 0 ? e = !1 : (Xl = e = !0, (o === 2 || o === 9 || o === 3 || o === 6) && (o = vt.current, o !== null && o.tag === 13 && (o.flags |= 16384))), Mh(t, e)) : bu(t);
  }
  function bu(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Mh(
          t,
          Xl
        );
        return;
      }
      e = t.return;
      var l = eE(
        t.alternate,
        t,
        pl
      );
      if (l !== null) {
        Oe = l;
        return;
      }
      if (t = t.sibling, t !== null) {
        Oe = t;
        return;
      }
      Oe = t = e;
    } while (t !== null);
    Ze === 0 && (Ze = 5);
  }
  function Mh(e, t) {
    do {
      var l = tE(e.alternate, e);
      if (l !== null) {
        l.flags &= 32767, Oe = l;
        return;
      }
      if (l = e.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !t && (e = e.sibling, e !== null)) {
        Oe = e;
        return;
      }
      Oe = e = l;
    } while (e !== null);
    Ze = 6, Oe = null;
  }
  function zh(e, t, l, o, u, c, g, b, O, L, G, q) {
    e.cancelPendingCommit = null;
    do
      Cu();
    while (ke !== 0);
    if ((He & 6) !== 0) throw Error(a(327));
    if (t !== null) {
      if (t === e.current) throw Error(a(177));
      e === Ie && (Oe = Ie = null, Ne = 0), Ui = t, Sn = e, Ln = l, Af = u, Ch = o, cE(
        e,
        t,
        l,
        g,
        b,
        O,
        q
      );
    }
  }
  function cE(e, t, l, o, u, c, g) {
    var b = t.lanes | t.childLanes;
    if (Of = b, b |= fc, H1(
      e,
      l,
      b,
      o,
      u,
      c
    ), To = null, (l & 335544064) === l ? (Oo = UC(e), o = 10262) : (Oo = null, o = 10256), (t.subtreeFlags & o) !== 0 || (t.flags & o) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, vE(ca, function() {
      return Lf(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), au = !1, o = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || o) {
      o = J.T, J.T = null, u = ae.p, ae.p = 2, c = He, He |= 4;
      try {
        nE(e, t, l);
      } finally {
        He = c, ae.p = u, J.T = o;
      }
    }
    ke = 1, au ? Ro = HE(
      g,
      e.containerInfo,
      Oo,
      Mf,
      zf,
      dE,
      jf,
      Lf,
      fE
    ) : (Mf(), zf(), jf());
  }
  function fE(e) {
    if (ke !== 0) {
      var t = Sn.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function dE() {
    ke === 3 && (ke = 0, mh(Ui, Sn), ke = 4);
  }
  function Mf() {
    if (ke === 1) {
      ke = 0;
      var e = Sn, t = Ui, l = Ln, o = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || o) {
        o = J.T, J.T = null;
        var u = ae.p;
        ae.p = 2;
        var c = He;
        He |= 4;
        try {
          jr = cu = !1, ph(t, e, l), l = Xf;
          var g = cm(e.containerInfo), b = l.focusedElem, O = l.selectionRange;
          if (g !== b && b && b.ownerDocument && sm(
            b.ownerDocument.documentElement,
            b
          )) {
            if (O !== null && rc(b)) {
              var L = O.start, G = O.end;
              if (G === void 0 && (G = L), "selectionStart" in b)
                b.selectionStart = L, b.selectionEnd = Math.min(
                  G,
                  b.value.length
                );
              else {
                var q = b.ownerDocument || document, M = q && q.defaultView || window;
                if (M.getSelection) {
                  var B = M.getSelection(), ee = b.textContent.length, fe = Math.min(O.start, ee), _e = O.end === void 0 ? fe : Math.min(O.end, ee);
                  !B.extend && fe > _e && (g = _e, _e = fe, fe = g);
                  var j = um(
                    b,
                    fe
                  ), D = um(
                    b,
                    _e
                  );
                  if (j && D && (B.rangeCount !== 1 || B.anchorNode !== j.node || B.anchorOffset !== j.offset || B.focusNode !== D.node || B.focusOffset !== D.offset)) {
                    var P = q.createRange();
                    P.setStart(j.node, j.offset), B.removeAllRanges(), fe > _e ? (B.addRange(P), B.extend(D.node, D.offset)) : (P.setEnd(D.node, D.offset), B.addRange(P));
                  }
                }
              }
            }
            for (q = [], B = b; B = B.parentNode; )
              B.nodeType === 1 && q.push({
                element: B,
                left: B.scrollLeft,
                top: B.scrollTop
              });
            for (typeof b.focus == "function" && b.focus(), b = 0; b < q.length; b++) {
              var I = q[b];
              I.element.scrollLeft = I.left, I.element.scrollTop = I.top;
            }
          }
          $o = !!Yf, Xf = Yf = null;
        } finally {
          He = c, ae.p = u, J.T = o;
        }
      }
      e.current = t, ke = 2;
    }
  }
  function zf() {
    if (ke === 2) {
      ke = 0;
      var e = Sn, t = Ui, l = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || l) {
        l = J.T, J.T = null;
        var o = ae.p;
        ae.p = 2;
        var u = He;
        He |= 4;
        try {
          ah(e, t.alternate, t);
        } finally {
          He = u, ae.p = o, J.T = l;
        }
      }
      ke = 3;
    }
  }
  function jf() {
    if (ke === 4 || ke === 3) {
      ke = 0;
      var e = Ro;
      Ro = null, T1();
      var t = Sn, l = Ui, o = Ln, u = Ch, c = (o & 335544064) === o ? 10262 : 10256;
      if ((l.subtreeFlags & c) !== 0 || (l.flags & c) !== 0 ? ke = 5 : (ke = 0, Ui = Sn = null, jh(t, t.pendingLanes)), c = t.pendingLanes, c === 0 && (Kl = null), Gs(o), l = l.stateNode, Bt && typeof Bt.onCommitFiberRoot == "function")
        try {
          Bt.onCommitFiberRoot(
            lr,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        l = J.T, c = ae.p, ae.p = 2, J.T = null;
        try {
          for (var g = t.onRecoverableError, b = 0; b < u.length; b++) {
            var O = u[b];
            g(O.value, {
              componentStack: O.stack
            });
          }
        } finally {
          J.T = l, ae.p = c;
        }
      }
      if (u = To, g = Oo, Oo = null, u !== null && (To = null, g === null && (g = []), e !== null))
        for (O = 0; O < u.length; O++)
          l = (0, u[O])(
            g
          ), l !== void 0 && e.finished.finally(l);
      (Ln & 3) !== 0 && Cu(), Hn(t), c = t.pendingLanes, (o & 261930) !== 0 && (c & 42) !== 0 ? t === yu ? Ur++ : (Ur = 0, yu = t) : (Ur = 0, yu = null), $r(0);
    }
  }
  function jh(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Sr(t)));
  }
  function Cu() {
    return Ro !== null && (Ro.skipTransition(), Ro = null), Mf(), zf(), jf(), Lf();
  }
  function Lf() {
    if (ke !== 5) return !1;
    var e = Sn, t = Of;
    Of = 0;
    var l = Gs(Ln), o = J.T, u = ae.p;
    try {
      ae.p = 32 > l ? 32 : l, J.T = null, l = Af, Af = null;
      var c = Sn, g = Ln;
      if (ke = 0, Ui = Sn = null, Ln = 0, (He & 6) !== 0) throw Error(a(331));
      var b = He;
      if (He |= 4, Sh(c.current), vh(
        c,
        c.current,
        g,
        l
      ), He = b, $r(0, !1), Bt && typeof Bt.onPostCommitFiberRoot == "function")
        try {
          Bt.onPostCommitFiberRoot(lr, c);
        } catch {
        }
      return !0;
    } finally {
      ae.p = u, J.T = o, jh(e, t);
    }
  }
  function Lh(e, t, l) {
    t = ln(l, t), t = Qc(e.stateNode, t, 2), e = Bl(e, t, 2), e !== null && (or(e, 2), Hn(e));
  }
  function $e(e, t, l) {
    if (e.tag === 3)
      Lh(e, e, l);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Lh(
            t,
            e,
            l
          );
          break;
        } else if (t.tag === 1) {
          var o = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof o.componentDidCatch == "function" && (Kl === null || !Kl.has(o))) {
            e = ln(l, e), l = Nv(2), o = Bl(t, l, 2), o !== null && (Mv(
              l,
              o,
              t,
              e
            ), or(o, 2), Hn(o));
            break;
          }
        }
        t = t.return;
      }
  }
  function Hf(e, t, l) {
    var o = e.pingCache;
    if (o === null) {
      o = e.pingCache = new oE();
      var u = /* @__PURE__ */ new Set();
      o.set(t, u);
    } else
      u = o.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), o.set(t, u));
    u.has(l) || (Rf = !0, u.add(l), e = pE.bind(null, e, t, l), t.then(e, e));
  }
  function pE(e, t, l) {
    var o = e.pingCache;
    o !== null && o.delete(t), e.pingedLanes |= e.suspendedLanes & l, e.warmLanes &= ~l, Ie === e && (Ne & l) === l && ((Ze === 4 || Ze === 3 && (Ne & 62914560) === Ne && 300 > Pt() - mu) && (He & 2) === 0 ? Do(e, 0) : gu |= l, _o === Ne && (_o = 0)), Hn(e);
  }
  function Hh(e, t) {
    t === 0 && (t = bg()), e = Ci(e, t), e !== null && (or(e, t), Hn(e));
  }
  function gE(e) {
    var t = e.memoizedState, l = 0;
    t !== null && (l = t.retryLane), Hh(e, l);
  }
  function mE(e, t) {
    var l = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var o = e.stateNode, u = e.memoizedState;
        u !== null && (l = u.retryLane);
        break;
      case 19:
        o = e.stateNode;
        break;
      case 22:
        o = e.stateNode._retryCache;
        break;
      default:
        throw Error(a(314));
    }
    o !== null && o.delete(t), Hh(e, l);
  }
  function vE(e, t) {
    return Us(e, t);
  }
  var Mo = null, zo = null, Vf = !1, Eu = !1, Uf = !1, Ql = 0;
  function Hn(e) {
    e !== zo && e.next === null && (zo === null ? Mo = zo = e : zo = zo.next = e), Eu = !0, Vf || (Vf = !0, yE());
  }
  function $r(e, t) {
    if (!Uf && Eu) {
      Uf = !0;
      do
        for (var l = !1, o = Mo; o !== null; ) {
          if (e !== 0) {
            var u = o.pendingLanes;
            if (u === 0) var c = 0;
            else {
              var g = o.suspendedLanes, b = o.pingedLanes;
              c = (1 << 31 - Gt(42 | e) + 1) - 1, c &= u & ~(g & ~b), c = c & 201326741 ? c & 201326741 | 1 : c ? c | 2 : 0;
            }
            c !== 0 && (l = !0, Ph(o, c));
          } else
            c = Ne, c = ga(
              o,
              o === Ie ? c : 0,
              o.cancelPendingCommit !== null || o.timeoutHandle !== -1
            ), (c & 3) === 0 || ir(o, c) || (l = !0, Ph(o, c));
          o = o.next;
        }
      while (l);
      Uf = !1;
    }
  }
  function hE() {
    Vh();
  }
  function Vh() {
    Eu = Vf = !1;
    var e = 0;
    Ql !== 0 && AE() && (e = Ql);
    for (var t = Pt(), l = null, o = Mo; o !== null; ) {
      var u = o.next, c = Uh(o, t);
      c === 0 ? (o.next = null, l === null ? Mo = u : l.next = u, u === null && (zo = l)) : (l = o, (e !== 0 || (c & 3) !== 0) && (Eu = !0)), o = u;
    }
    ke !== 0 && ke !== 5 || $r(e), Ql !== 0 && (Ql = 0);
  }
  function Uh(e, t) {
    for (var l = e.suspendedLanes, o = e.pingedLanes, u = e.expirationTimes, c = e.pendingLanes & -62914561; 0 < c; ) {
      var g = 31 - Gt(c), b = 1 << g, O = u[g];
      O === -1 ? ((b & l) === 0 || (b & o) !== 0) && (u[g] = L1(b, t)) : O <= t && (e.expiredLanes |= b), c &= ~b;
    }
    if (t = Ie, l = Ne, l = ga(
      e,
      e === t ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), o = e.callbackNode, l === 0 || e === t && (Ue === 2 || Ue === 9) || e.cancelPendingCommit !== null)
      return o !== null && o !== null && $s(o), e.callbackNode = null, e.callbackPriority = 0;
    if ((l & 3) === 0 || ir(e, l)) {
      if (t = l & -l, t === e.callbackPriority) return t;
      switch (o !== null && $s(o), Gs(l)) {
        case 2:
        case 8:
          l = yg;
          break;
        case 32:
          l = ca;
          break;
        case 268435456:
          l = Sg;
          break;
        default:
          l = ca;
      }
      return o = $h.bind(null, e), l = Us(l, o), e.callbackPriority = t, e.callbackNode = l, t;
    }
    return o !== null && o !== null && $s(o), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function $h(e, t) {
    if (ke !== 0 && ke !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var l = e.callbackNode;
    if (Cu() && e.callbackNode !== l)
      return null;
    var o = Ne;
    return o = ga(
      e,
      e === Ie ? o : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), o === 0 ? null : (wh(e, o, t), Uh(e, Pt()), e.callbackNode != null && e.callbackNode === l ? $h.bind(null, e) : null);
  }
  function Ph(e, t) {
    if (Cu()) return null;
    wh(e, t, !0);
  }
  function yE() {
    NE(function() {
      (He & 6) !== 0 ? Us(
        hg,
        hE
      ) : Vh();
    });
  }
  function $f() {
    if (Ql === 0) {
      var e = Oi;
      e === 0 && (e = fa, fa <<= 1, (fa & 261888) === 0 && (fa = 256)), Ql = e;
    }
    return Ql;
  }
  function Bh(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Sa(e);
  }
  function SE(e, t, l, o, u) {
    if (t === "submit" && l && l.stateNode === u) {
      var c = Bh(
        (u[Dt] || null).action
      ), g = o.submitter;
      g && (t = (t = g[Dt] || null) ? Bh(t.formAction) : g.getAttribute("formAction"), t !== null && (c = t, g = null));
      var b = new Ea(
        "action",
        "action",
        null,
        o,
        u
      );
      e.push({
        event: b,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (o.defaultPrevented) {
                if (Ql !== 0) {
                  var O = new FormData(u, g);
                  Yc(
                    l,
                    {
                      pending: !0,
                      data: O,
                      method: u.method,
                      action: c
                    },
                    null,
                    O
                  );
                }
              } else
                typeof c == "function" && (b.preventDefault(), O = new FormData(u, g), Yc(
                  l,
                  {
                    pending: !0,
                    data: O,
                    method: u.method,
                    action: c
                  },
                  c,
                  O
                ));
            },
            currentTarget: u
          }
        ]
      });
    }
  }
  for (var Pf = 0; Pf < cc.length; Pf++) {
    var Bf = cc[Pf], xE = Bf.toLowerCase(), bE = Bf[0].toUpperCase() + Bf.slice(1);
    mn(
      xE,
      "on" + bE
    );
  }
  mn(pm, "onAnimationEnd"), mn(gm, "onAnimationIteration"), mn(mm, "onAnimationStart"), mn("dblclick", "onDoubleClick"), mn("focusin", "onFocus"), mn("focusout", "onBlur"), mn(DC, "onTransitionRun"), mn(NC, "onTransitionStart"), mn(MC, "onTransitionCancel"), mn(vm, "onTransitionEnd"), eo("onMouseEnter", ["mouseout", "mouseover"]), eo("onMouseLeave", ["mouseout", "mouseover"]), eo("onPointerEnter", ["pointerout", "pointerover"]), eo("onPointerLeave", ["pointerout", "pointerover"]), Si(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Si(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Si("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Si(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Si(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Si(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Pr = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), CE = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Pr)
  );
  function Gh(e, t) {
    t = (t & 4) !== 0;
    for (var l = 0; l < e.length; l++) {
      var o = e[l], u = o.event;
      o = o.listeners;
      e: {
        var c = void 0;
        if (t)
          for (var g = o.length - 1; 0 <= g; g--) {
            var b = o[g], O = b.instance, L = b.currentTarget;
            if (b = b.listener, O !== c && u.isPropagationStopped())
              break e;
            c = b, u.currentTarget = L;
            try {
              c(u);
            } catch (G) {
              Ra(G);
            }
            u.currentTarget = null, c = O;
          }
        else
          for (g = 0; g < o.length; g++) {
            if (b = o[g], O = b.instance, L = b.currentTarget, b = b.listener, O !== c && u.isPropagationStopped())
              break e;
            c = b, u.currentTarget = L;
            try {
              c(u);
            } catch (G) {
              Ra(G);
            }
            u.currentTarget = null, c = O;
          }
      }
    }
  }
  function Ae(e, t) {
    var l = t[Tg];
    l === void 0 && (l = t[Tg] = /* @__PURE__ */ new Set());
    var o = e + "__bubble";
    l.has(o) || (Ih(t, e, 2, !1), l.add(o));
  }
  function Gf(e, t, l) {
    var o = 0;
    t && (o |= 4), Ih(
      l,
      e,
      o,
      t
    );
  }
  var wu = "_reactListening" + Math.random().toString(36).slice(2);
  function If(e) {
    if (!e[wu]) {
      e[wu] = !0, Dg.forEach(function(l) {
        l !== "selectionchange" && (CE.has(l) || Gf(l, !1, e), Gf(l, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[wu] || (t[wu] = !0, Gf("selectionchange", !1, t));
    }
  }
  function Ih(e, t, l, o) {
    switch (My(t)) {
      case 2:
        var u = gw;
        break;
      case 8:
        u = mw;
        break;
      default:
        u = sd;
    }
    l = u.bind(
      null,
      t,
      l,
      e
    ), u = void 0, !Zs || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = !0), o ? u !== void 0 ? e.addEventListener(t, l, {
      capture: !0,
      passive: u
    }) : e.addEventListener(t, l, !0) : u !== void 0 ? e.addEventListener(t, l, {
      passive: u
    }) : e.addEventListener(t, l, !1);
  }
  function qf(e, t, l, o, u) {
    var c = o;
    if ((t & 1) === 0 && (t & 2) === 0 && o !== null)
      e: for (; ; ) {
        if (o === null) return;
        var g = o.tag;
        if (g === 3 || g === 4) {
          var b = o.stateNode.containerInfo;
          if (b === u) break;
          if (g === 4)
            for (g = o.return; g !== null; ) {
              var O = g.tag;
              if ((O === 3 || O === 4) && g.stateNode.containerInfo === u)
                return;
              g = g.return;
            }
          for (; b !== null; ) {
            if (g = yi(b), g === null) return;
            if (O = g.tag, O === 5 || O === 6 || O === 26 || O === 27) {
              o = c = g;
              continue e;
            }
            b = b.parentNode;
          }
        }
        o = o.return;
      }
    Ig(function() {
      var L = c, G = ks(l), q = [];
      e: {
        var M = hm.get(e);
        if (M !== void 0) {
          var B = Ea, ee = e;
          switch (e) {
            case "keypress":
              if (ba(l) === 0) break e;
            case "keydown":
            case "keyup":
              B = rC;
              break;
            case "focusin":
              ee = "focus", B = ec;
              break;
            case "focusout":
              ee = "blur", B = ec;
              break;
            case "beforeblur":
            case "afterblur":
              B = ec;
              break;
            case "click":
              if (l.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              B = Yg;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              B = k1;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              B = fC;
              break;
            case pm:
            case gm:
            case mm:
              B = Q1;
              break;
            case vm:
              B = pC;
              break;
            case "scroll":
            case "scrollend":
              B = Y1;
              break;
            case "wheel":
              B = mC;
              break;
            case "copy":
            case "cut":
            case "paste":
              B = W1;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              B = kg;
              break;
            case "submit":
              B = sC;
              break;
            case "toggle":
            case "beforetoggle":
              B = hC;
          }
          var fe = (t & 4) !== 0, _e = !fe && (e === "scroll" || e === "scrollend"), j = fe ? M !== null ? M + "Capture" : null : M;
          fe = [];
          for (var D = L, P; D !== null; ) {
            var I = D;
            if (P = I.stateNode, I = I.tag, I !== 5 && I !== 26 && I !== 27 || P === null || j === null || (I = ur(D, j), I != null && fe.push(
              Br(D, I, P)
            )), _e) break;
            D = D.return;
          }
          0 < fe.length && (M = new B(
            M,
            ee,
            null,
            l,
            G
          ), q.push({ event: M, listeners: fe }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (B = e === "mouseover" || e === "pointerover", M = e === "mouseout" || e === "pointerout", B && l !== Xs && (ee = l.relatedTarget || l.fromElement) && (yi(ee) || ee[Qi]))
            break e;
          (M || B) && (ee = G.window === G ? G : (B = G.ownerDocument) ? B.defaultView || B.parentWindow : window, M ? (B = l.relatedTarget || l.toElement, M = L, B = B ? yi(B) : null, B !== null && (_e = f(B), fe = B.tag, B !== _e || fe !== 5 && fe !== 27 && fe !== 6) && (B = null)) : (M = null, B = L), M !== B && (fe = Yg, I = "onMouseLeave", j = "onMouseEnter", D = "mouse", (e === "pointerout" || e === "pointerover") && (fe = kg, I = "onPointerLeave", j = "onPointerEnter", D = "pointer"), _e = M == null ? ee : ar(M), P = B == null ? ee : ar(B), ee = new fe(
            I,
            D + "leave",
            M,
            l,
            G
          ), ee.target = _e, ee.relatedTarget = P, I = null, yi(G) === L && (fe = new fe(
            j,
            D + "enter",
            B,
            l,
            G
          ), fe.target = P, fe.relatedTarget = _e, I = fe), _e = I, fe = M && B ? $(
            M,
            B,
            EE
          ) : null, M !== null && qh(
            q,
            ee,
            M,
            fe,
            !1
          ), B !== null && _e !== null && qh(
            q,
            _e,
            B,
            fe,
            !0
          )));
        }
        e: {
          if (M = L ? ar(L) : window, B = M.nodeName && M.nodeName.toLowerCase(), B === "select" || B === "input" && M.type === "file")
            var ce = nm;
          else if (em(M))
            if (lm)
              ce = TC;
            else {
              ce = _C;
              var Me = wC;
            }
          else
            B = M.nodeName, !B || B.toLowerCase() !== "input" || M.type !== "checkbox" && M.type !== "radio" ? L && Ys(L.elementType) && (ce = nm) : ce = RC;
          if (ce && (ce = ce(e, L))) {
            tm(
              q,
              ce,
              l,
              G
            );
            break e;
          }
          Me && Me(e, M, L);
        }
        switch (Me = L ? ar(L) : window, e) {
          case "focusin":
            (em(Me) || Me.contentEditable === "true") && (ro = Me, ac = L, vr = null);
            break;
          case "focusout":
            vr = ac = ro = null;
            break;
          case "mousedown":
            uc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            uc = !1, fm(q, l, G);
            break;
          case "selectionchange":
            if (AC) break;
          case "keydown":
          case "keyup":
            fm(q, l, G);
        }
        var pe;
        if (nc)
          e: {
            switch (e) {
              case "compositionstart":
                var ve = "onCompositionStart";
                break e;
              case "compositionend":
                ve = "onCompositionEnd";
                break e;
              case "compositionupdate":
                ve = "onCompositionUpdate";
                break e;
            }
            ve = void 0;
          }
        else
          oo ? Jg(e, l) && (ve = "onCompositionEnd") : e === "keydown" && l.keyCode === 229 && (ve = "onCompositionStart");
        ve && (Kg && l.locale !== "ko" && (oo || ve !== "onCompositionStart" ? ve === "onCompositionEnd" && oo && (pe = qg()) : (Ml = G, Qs = "value" in Ml ? Ml.value : Ml.textContent, oo = !0)), Me = _u(L, ve), 0 < Me.length && (ve = new Xg(
          ve,
          e,
          null,
          l,
          G
        ), q.push({ event: ve, listeners: Me }), pe ? ve.data = pe : (pe = Wg(l), pe !== null && (ve.data = pe)))), (pe = SC ? xC(e, l) : bC(e, l)) && (ve = _u(L, "onBeforeInput"), 0 < ve.length && (Me = new Xg(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          G
        ), q.push({
          event: Me,
          listeners: ve
        }), Me.data = pe)), SE(
          q,
          e,
          L,
          l,
          G
        );
      }
      Gh(q, t);
    });
  }
  function Br(e, t, l) {
    return {
      instance: e,
      listener: t,
      currentTarget: l
    };
  }
  function _u(e, t) {
    for (var l = t + "Capture", o = []; e !== null; ) {
      var u = e, c = u.stateNode;
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || c === null || (u = ur(e, l), u != null && o.unshift(
        Br(e, u, c)
      ), u = ur(e, t), u != null && o.push(
        Br(e, u, c)
      )), e.tag === 3) return o;
      e = e.return;
    }
    return [];
  }
  function EE(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function qh(e, t, l, o, u) {
    for (var c = t._reactName, g = []; l !== null && l !== o; ) {
      var b = l, O = b.alternate, L = b.stateNode;
      if (b = b.tag, O !== null && O === o) break;
      b !== 5 && b !== 26 && b !== 27 || L === null || (O = L, u ? (L = ur(l, c), L != null && g.unshift(
        Br(l, L, O)
      )) : u || (L = ur(l, c), L != null && g.push(
        Br(l, L, O)
      ))), l = l.return;
    }
    g.length !== 0 && e.push({ event: t, listeners: g });
  }
  var wE = /\r\n?/g, _E = /\u0000|\uFFFD/g;
  function Fh(e) {
    return (typeof e == "string" ? e : "" + e).replace(wE, `
`).replace(_E, "");
  }
  function Yh(e, t) {
    return t = Fh(t), Fh(e) === t;
  }
  function Pe(e, t, l, o, u, c) {
    switch (l) {
      case "children":
        if (typeof o == "string")
          t === "body" || t === "textarea" && o === "" || no(e, o);
        else if (typeof o == "number" || typeof o == "bigint")
          t !== "body" && no(e, "" + o);
        else return;
        break;
      case "className":
        ya(e, "class", o);
        break;
      case "tabIndex":
        ya(e, "tabindex", o);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        ya(e, l, o);
        break;
      case "style":
        Bg(e, o, c);
        return;
      case "data":
        if (t !== "object") {
          ya(e, "data", o);
          break;
        }
      case "src":
      case "href":
        if (o === "" && (t !== "a" || l !== "href")) {
          e.removeAttribute(l);
          break;
        }
        if (o == null || typeof o == "function" || typeof o == "symbol" || typeof o == "boolean") {
          e.removeAttribute(l);
          break;
        }
        o = Sa(o), e.setAttribute(l, o);
        break;
      case "action":
      case "formAction":
        if (typeof o == "function") {
          e.setAttribute(
            l,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof c == "function" && (l === "formAction" ? (t !== "input" && Pe(e, t, "name", u.name, u, null), Pe(
            e,
            t,
            "formEncType",
            u.formEncType,
            u,
            null
          ), Pe(
            e,
            t,
            "formMethod",
            u.formMethod,
            u,
            null
          ), Pe(
            e,
            t,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : (Pe(e, t, "encType", u.encType, u, null), Pe(e, t, "method", u.method, u, null), Pe(e, t, "target", u.target, u, null)));
        if (o == null || typeof o == "symbol" || typeof o == "boolean") {
          e.removeAttribute(l);
          break;
        }
        o = Sa(o), e.setAttribute(l, o);
        break;
      case "onClick":
        o != null && (e.onclick = Rn);
        return;
      case "onScroll":
        o != null && Ae("scroll", e);
        return;
      case "onScrollEnd":
        o != null && Ae("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (o != null) {
          if (typeof o != "object" || !("__html" in o))
            throw Error(a(61));
          if (l = o.__html, l != null) {
            if (u.children != null) throw Error(a(60));
            (c != null ? c.__html : void 0) !== l && (e.innerHTML = l);
          }
        }
        break;
      case "multiple":
        e.multiple = o && typeof o != "function" && typeof o != "symbol";
        break;
      case "muted":
        e.muted = o && typeof o != "function" && typeof o != "symbol";
        break;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "defaultValue":
      case "defaultChecked":
      case "innerHTML":
      case "ref":
        break;
      case "autoFocus":
        break;
      case "xlinkHref":
        if (o == null || typeof o == "function" || typeof o == "boolean" || typeof o == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        l = Sa(o), e.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          l
        );
        break;
      case "contentEditable":
      case "spellCheck":
      case "draggable":
      case "value":
      case "autoReverse":
      case "externalResourcesRequired":
      case "focusable":
      case "preserveAlpha":
        o != null && typeof o != "function" && typeof o != "symbol" ? e.setAttribute(l, o) : e.removeAttribute(l);
        break;
      case "inert":
      case "allowFullScreen":
      case "async":
      case "autoPlay":
      case "controls":
      case "credentialless":
      case "default":
      case "defer":
      case "disabled":
      case "disablePictureInPicture":
      case "disableRemotePlayback":
      case "formNoValidate":
      case "hidden":
      case "loop":
      case "noModule":
      case "noValidate":
      case "open":
      case "playsInline":
      case "readOnly":
      case "required":
      case "reversed":
      case "scoped":
      case "seamless":
      case "itemScope":
        o && typeof o != "function" && typeof o != "symbol" ? e.setAttribute(l, "") : e.removeAttribute(l);
        break;
      case "capture":
      case "download":
        o === !0 ? e.setAttribute(l, "") : o !== !1 && o != null && typeof o != "function" && typeof o != "symbol" ? e.setAttribute(l, o) : e.removeAttribute(l);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        o != null && typeof o != "function" && typeof o != "symbol" && !isNaN(o) && 1 <= o ? e.setAttribute(l, o) : e.removeAttribute(l);
        break;
      case "rowSpan":
      case "start":
        o == null || typeof o == "function" || typeof o == "symbol" || isNaN(o) ? e.removeAttribute(l) : e.setAttribute(l, o);
        break;
      case "popover":
        Ae("beforetoggle", e), Ae("toggle", e), ha(e, "popover", o);
        break;
      case "xlinkActuate":
        tl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          o
        );
        break;
      case "xlinkArcrole":
        tl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          o
        );
        break;
      case "xlinkRole":
        tl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          o
        );
        break;
      case "xlinkShow":
        tl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          o
        );
        break;
      case "xlinkTitle":
        tl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          o
        );
        break;
      case "xlinkType":
        tl(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          o
        );
        break;
      case "xmlBase":
        tl(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          o
        );
        break;
      case "xmlLang":
        tl(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          o
        );
        break;
      case "xmlSpace":
        tl(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          o
        );
        break;
      case "is":
        ha(e, "is", o);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = q1.get(l) || l, ha(e, l, o);
        else return;
    }
    Le = !0;
  }
  function Ff(e, t, l, o, u, c) {
    switch (l) {
      case "style":
        Bg(e, o, c);
        return;
      case "dangerouslySetInnerHTML":
        if (o != null) {
          if (typeof o != "object" || !("__html" in o))
            throw Error(a(61));
          if (l = o.__html, l != null) {
            if (u.children != null) throw Error(a(60));
            (c != null ? c.__html : void 0) !== l && (e.innerHTML = l);
          }
        }
        break;
      case "children":
        if (typeof o == "string") no(e, o);
        else if (typeof o == "number" || typeof o == "bigint")
          no(e, "" + o);
        else return;
        break;
      case "onScroll":
        o != null && Ae("scroll", e);
        return;
      case "onScrollEnd":
        o != null && Ae("scrollend", e);
        return;
      case "onClick":
        o != null && (e.onclick = Rn);
        return;
      case "suppressContentEditableWarning":
      case "suppressHydrationWarning":
      case "innerHTML":
      case "ref":
        return;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!Ng.hasOwnProperty(l))
          e: {
            if (l[0] === "o" && l[1] === "n" && (u = l.endsWith("Capture"), c = l.slice(2, u ? l.length - 7 : void 0), t = e[Dt] || null, t = t != null ? t[l] : null, typeof t == "function" && e.removeEventListener(c, t, u), typeof o == "function")) {
              typeof t != "function" && t !== null && (l in e ? e[l] = null : e.hasAttribute(l) && e.removeAttribute(l)), e.addEventListener(c, o, u);
              break e;
            }
            Le = !0, l in e ? e[l] = o : o === !0 ? e.setAttribute(l, "") : ha(e, l, o);
          }
        return;
    }
    Le = !0;
  }
  function St(e, t, l) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "img":
        Ae("error", e), Ae("load", e);
        var o = !1, u = !1, c;
        for (c in l)
          if (l.hasOwnProperty(c)) {
            var g = l[c];
            if (g != null)
              switch (c) {
                case "src":
                  o = !0;
                  break;
                case "srcSet":
                  u = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(a(137, t));
                default:
                  Pe(e, t, c, g, l, null);
              }
          }
        u && Pe(e, t, "srcSet", l.srcSet, l, null), o && Pe(e, t, "src", l.src, l, null);
        return;
      case "input":
        Ae("invalid", e);
        var b = c = g = u = null, O = null, L = null;
        for (o in l)
          if (l.hasOwnProperty(o)) {
            var G = l[o];
            if (G != null)
              switch (o) {
                case "name":
                  u = G;
                  break;
                case "type":
                  g = G;
                  break;
                case "checked":
                  O = G;
                  break;
                case "defaultChecked":
                  L = G;
                  break;
                case "value":
                  c = G;
                  break;
                case "defaultValue":
                  b = G;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (G != null)
                    throw Error(a(137, t));
                  break;
                default:
                  Pe(e, t, o, G, l, null);
              }
          }
        Vg(
          e,
          c,
          b,
          O,
          L,
          g,
          u,
          !1
        );
        return;
      case "select":
        Ae("invalid", e), o = g = c = null;
        for (u in l)
          if (l.hasOwnProperty(u) && (b = l[u], b != null))
            switch (u) {
              case "value":
                c = b;
                break;
              case "defaultValue":
                g = b;
                break;
              case "multiple":
                o = b;
              default:
                Pe(e, t, u, b, l, null);
            }
        t = c, l = g, e.multiple = !!o, t != null ? to(e, !!o, t, !1) : l != null && to(e, !!o, l, !0);
        return;
      case "textarea":
        Ae("invalid", e), c = u = o = null;
        for (g in l)
          if (l.hasOwnProperty(g) && (b = l[g], b != null))
            switch (g) {
              case "value":
                o = b;
                break;
              case "defaultValue":
                u = b;
                break;
              case "children":
                c = b;
                break;
              case "dangerouslySetInnerHTML":
                if (b != null) throw Error(a(91));
                break;
              default:
                Pe(e, t, g, b, l, null);
            }
        $g(e, o, u, c);
        return;
      case "option":
        for (O in l)
          if (l.hasOwnProperty(O) && (o = l[O], o != null))
            switch (O) {
              case "selected":
                e.selected = o && typeof o != "function" && typeof o != "symbol";
                break;
              default:
                Pe(e, t, O, o, l, null);
            }
        return;
      case "dialog":
        Ae("beforetoggle", e), Ae("toggle", e), Ae("cancel", e), Ae("close", e);
        break;
      case "iframe":
      case "object":
        Ae("load", e);
        break;
      case "video":
      case "audio":
        for (o = 0; o < Pr.length; o++)
          Ae(Pr[o], e);
        break;
      case "image":
        Ae("error", e), Ae("load", e);
        break;
      case "details":
        Ae("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        Ae("error", e), Ae("load", e);
      case "area":
      case "base":
      case "br":
      case "col":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "track":
      case "wbr":
      case "menuitem":
        for (L in l)
          if (l.hasOwnProperty(L) && (o = l[L], o != null))
            switch (L) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(a(137, t));
              default:
                Pe(e, t, L, o, l, null);
            }
        return;
      default:
        if (Ys(t)) {
          for (G in l)
            l.hasOwnProperty(G) && (o = l[G], o !== void 0 && Ff(
              e,
              t,
              G,
              o,
              l,
              void 0
            ));
          return;
        }
    }
    for (b in l)
      l.hasOwnProperty(b) && (o = l[b], o != null && Pe(e, t, b, o, l, null));
  }
  var RE = {};
  function TE(e, t, l, o) {
    switch (t) {
      case "div":
      case "span":
      case "svg":
      case "path":
      case "a":
      case "g":
      case "p":
      case "li":
        break;
      case "input":
        var u = null, c = null, g = null, b = null, O = null, L = null, G = null;
        for (B in l) {
          var q = l[B];
          if (l.hasOwnProperty(B) && q != null)
            switch (B) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                O = q;
              default:
                o.hasOwnProperty(B) || Pe(e, t, B, null, o, q);
            }
        }
        for (var M in o) {
          var B = o[M];
          if (q = l[M], o.hasOwnProperty(M) && (B != null || q != null))
            switch (M) {
              case "type":
                B !== q && (Le = !0), c = B;
                break;
              case "name":
                B !== q && (Le = !0), u = B;
                break;
              case "checked":
                B !== q && (Le = !0), L = B;
                break;
              case "defaultChecked":
                B !== q && (Le = !0), G = B;
                break;
              case "value":
                B !== q && (Le = !0), g = B;
                break;
              case "defaultValue":
                B !== q && (Le = !0), b = B;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (B != null)
                  throw Error(a(137, t));
                break;
              default:
                B !== q && Pe(
                  e,
                  t,
                  M,
                  B,
                  o,
                  q
                );
            }
        }
        qs(
          e,
          g,
          b,
          O,
          L,
          G,
          c,
          u
        );
        return;
      case "select":
        B = g = b = M = null;
        for (c in l)
          if (O = l[c], l.hasOwnProperty(c) && O != null)
            switch (c) {
              case "value":
                break;
              case "multiple":
                B = O;
              default:
                o.hasOwnProperty(c) || Pe(
                  e,
                  t,
                  c,
                  null,
                  o,
                  O
                );
            }
        for (u in o)
          if (c = o[u], O = l[u], o.hasOwnProperty(u) && (c != null || O != null))
            switch (u) {
              case "value":
                c !== O && (Le = !0), M = c;
                break;
              case "defaultValue":
                c !== O && (Le = !0), b = c;
                break;
              case "multiple":
                c !== O && (Le = !0), g = c;
              default:
                c !== O && Pe(
                  e,
                  t,
                  u,
                  c,
                  o,
                  O
                );
            }
        t = b, l = g, o = B, M != null ? to(e, !!l, M, !1) : !!o != !!l && (t != null ? to(e, !!l, t, !0) : to(e, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        B = M = null;
        for (b in l)
          if (u = l[b], l.hasOwnProperty(b) && u != null && !o.hasOwnProperty(b))
            switch (b) {
              case "value":
                break;
              case "children":
                break;
              default:
                Pe(e, t, b, null, o, u);
            }
        for (g in o)
          if (u = o[g], c = l[g], o.hasOwnProperty(g) && (u != null || c != null))
            switch (g) {
              case "value":
                u !== c && (Le = !0), M = u;
                break;
              case "defaultValue":
                u !== c && (Le = !0), B = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(a(91));
                break;
              default:
                u !== c && Pe(e, t, g, u, o, c);
            }
        Ug(e, M, B);
        return;
      case "option":
        for (var ee in l)
          if (M = l[ee], l.hasOwnProperty(ee) && M != null && !o.hasOwnProperty(ee))
            switch (ee) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Pe(
                  e,
                  t,
                  ee,
                  null,
                  o,
                  M
                );
            }
        for (O in o)
          if (M = o[O], B = l[O], o.hasOwnProperty(O) && M !== B && (M != null || B != null))
            switch (O) {
              case "selected":
                M !== B && (Le = !0), e.selected = M && typeof M != "function" && typeof M != "symbol";
                break;
              default:
                Pe(
                  e,
                  t,
                  O,
                  M,
                  o,
                  B
                );
            }
        return;
      case "img":
      case "link":
      case "area":
      case "base":
      case "br":
      case "col":
      case "embed":
      case "hr":
      case "keygen":
      case "meta":
      case "param":
      case "source":
      case "track":
      case "wbr":
      case "menuitem":
        for (var fe in l)
          M = l[fe], l.hasOwnProperty(fe) && M != null && !o.hasOwnProperty(fe) && Pe(e, t, fe, null, o, M);
        for (L in o)
          if (M = o[L], B = l[L], o.hasOwnProperty(L) && M !== B && (M != null || B != null))
            switch (L) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (M != null)
                  throw Error(a(137, t));
                break;
              default:
                Pe(
                  e,
                  t,
                  L,
                  M,
                  o,
                  B
                );
            }
        return;
      default:
        if (Ys(t)) {
          for (var _e in l)
            M = l[_e], l.hasOwnProperty(_e) && M !== void 0 && !o.hasOwnProperty(_e) && Ff(
              e,
              t,
              _e,
              void 0,
              o,
              M
            );
          for (G in o)
            M = o[G], B = l[G], !o.hasOwnProperty(G) || M === B || M === void 0 && B === void 0 || Ff(
              e,
              t,
              G,
              M,
              o,
              B
            );
          return;
        }
    }
    for (var j in l)
      M = l[j], l.hasOwnProperty(j) && M != null && !o.hasOwnProperty(j) && Pe(e, t, j, null, o, M);
    for (q in o)
      M = o[q], B = l[q], !o.hasOwnProperty(q) || M === B || M == null && B == null || Pe(e, t, q, M, o, B);
  }
  function Xh(e) {
    switch (e) {
      case "css":
      case "script":
      case "font":
      case "img":
      case "image":
      case "input":
      case "link":
        return !0;
      default:
        return !1;
    }
  }
  function OE() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, l = performance.getEntriesByType("resource"), o = 0; o < l.length; o++) {
        var u = l[o], c = u.transferSize, g = u.initiatorType, b = u.duration;
        if (c && b && Xh(g)) {
          for (g = 0, b = u.responseEnd, o += 1; o < l.length; o++) {
            var O = l[o], L = O.startTime;
            if (L > b) break;
            var G = O.transferSize, q = O.initiatorType;
            G && Xh(q) && (O = O.responseEnd, g += G * (O < b ? 1 : (b - L) / (O - L)));
          }
          if (--o, t += 8 * (c + g) / (u.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Yf = null, Xf = null;
  function Gr(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function kh(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Kh(e, t) {
    if (e === 0)
      switch (t) {
        case "svg":
          return 1;
        case "math":
          return 2;
        default:
          return 0;
      }
    return e === 1 && t === "foreignObject" ? 0 : e;
  }
  function Zh(e, t, l, o) {
    return l = Gr(
      l
    ).createElement(e), l[gt] = o, l[Dt] = t, St(l, e, t), ct(l), l;
  }
  function kf(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Kf = null;
  function AE() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Kf ? !1 : (Kf = e, !0) : (Kf = null, !1);
  }
  var Zf = typeof setTimeout == "function" ? setTimeout : void 0, DE = typeof clearTimeout == "function" ? clearTimeout : void 0, Qh = typeof Promise == "function" ? Promise : void 0, Jh = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Zf, NE = typeof queueMicrotask == "function" ? queueMicrotask : typeof Qh < "u" ? function(e) {
    return Qh.resolve(null).then(e).catch(ME);
  } : Zf;
  function ME(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Jl(e) {
    return e === "head";
  }
  function Wh(e, t) {
    var l = t, o = 0;
    do {
      var u = l.nextSibling;
      if (e.removeChild(l), u && u.nodeType === 8)
        if (l = u.data, l === "/$" || l === "/&") {
          if (o === 0) {
            e.removeChild(u), Po(t);
            return;
          }
          o--;
        } else if (l === "$" || l === "$?" || l === "$~" || l === "$!" || l === "&")
          o++;
        else if (l === "html")
          id(
            e.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = e.ownerDocument.head, id(l);
          for (var c = l.firstChild; c; ) {
            var g = c.nextSibling, b = c.nodeName;
            c[rr] || b === "SCRIPT" || b === "STYLE" || b === "LINK" && c.rel.toLowerCase() === "stylesheet" || l.removeChild(c), c = g;
          }
        } else
          l === "body" && id(e.ownerDocument.body);
      l = u;
    } while (l);
    Po(t);
  }
  function ey(e, t) {
    var l = e;
    e = 0;
    do {
      var o = l.nextSibling;
      if (l.nodeType === 1 ? t ? (l._stashedDisplay = l.style.display, l.style.display = "none") : (l.style.display = l._stashedDisplay || "", l.getAttribute("style") === "" && l.removeAttribute("style")) : l.nodeType === 3 && (t ? (l._stashedText = l.nodeValue, l.nodeValue = "") : l.nodeValue = l._stashedText || ""), o && o.nodeType === 8)
        if (l = o.data, l === "/$") {
          if (e === 0) break;
          e--;
        } else
          l !== "$" && l !== "$?" && l !== "$~" && l !== "$!" || e++;
      l = o;
    } while (l);
  }
  function ty(e, t, l) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, l != null && (e.style.viewTransitionClass = l), l = getComputedStyle(e), l.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var o = 1;
      else
        for (var u = o = 0; u < t.length; u++) {
          var c = t[u];
          0 < c.width && 0 < c.height && o++;
        }
      o === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + l.paddingTop, e.marginBottom = "-" + l.paddingBottom);
    }
  }
  function ny(e, t) {
    e = e.style, t = t.style;
    var l = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (l = t.display, e.display = l == null || typeof l == "boolean" ? "" : l, l = t.margin, l != null ? e.margin = l : (l = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = l == null || typeof l == "boolean" ? "" : l, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function zE(e, t, l) {
    return l = l.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= l.innerHeight && e.left <= l.innerWidth
    };
  }
  function Qf(e) {
    var t = e.getBoundingClientRect(), l = getComputedStyle(e);
    return zE(t, l, e);
  }
  function jE(e) {
    return e.documentElement.clientHeight;
  }
  function LE(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function HE(e, t, l, o, u, c, g, b, O) {
    var L = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var G = L.startViewTransition({
        update: function() {
          var M = L.defaultView, B = M.navigation && M.navigation.transition, ee = L.fonts.status;
          o();
          var fe = [];
          if (ee === "loaded" && (jE(L), L.fonts.status === "loading" && fe.push(L.fonts.ready)), ee = fe.length, e !== null)
            for (var _e = e.suspenseyImages, j = 0, D = 0; D < _e.length; D++) {
              var P = _e[D];
              if (!P.complete) {
                var I = P.getBoundingClientRect();
                if (0 < I.bottom && 0 < I.right && I.top < M.innerHeight && I.left < M.innerWidth) {
                  if (j += Ey(P), j > Ou) {
                    fe.length = ee;
                    break;
                  }
                  P = new Promise(
                    LE.bind(P)
                  ), fe.push(P);
                }
              }
            }
          if (0 < fe.length)
            return M = Promise.race([
              Promise.all(fe),
              new Promise(function(ce) {
                return setTimeout(ce, 500);
              })
            ]).then(u, u), (B ? Promise.allSettled([B.finished, M]) : M).then(c, c);
          if (u(), B)
            return B.finished.then(
              c,
              c
            );
          c();
        },
        types: l
      });
      L.__reactViewTransition = G;
      var q = [];
      return G.ready.then(
        function() {
          for (var M = L.documentElement.getAnimations({
            subtree: !0
          }), B = 0; B < M.length; B++) {
            var ee = M[B], fe = ee.effect, _e = fe.pseudoElement;
            if (_e != null && _e.startsWith("::view-transition")) {
              q.push(ee), ee = fe.getKeyframes();
              for (var j = _e = void 0, D = !0, P = 0; P < ee.length; P++) {
                var I = ee[P], ce = I.width;
                if (_e === void 0) _e = ce;
                else if (_e !== ce) {
                  D = !1;
                  break;
                }
                if (ce = I.height, j === void 0) j = ce;
                else if (j !== ce) {
                  D = !1;
                  break;
                }
                delete I.width, delete I.height, I.transform === "none" && delete I.transform;
              }
              D && _e !== void 0 && j !== void 0 && (fe.setKeyframes(ee), D = getComputedStyle(
                fe.target,
                fe.pseudoElement
              ), D.width !== _e || D.height !== j) && (D = ee[0], D.width = _e, D.height = j, D = ee[ee.length - 1], D.width = _e, D.height = j, fe.setKeyframes(ee));
            }
          }
          g();
        },
        function(M) {
          L.__reactViewTransition === G && (L.__reactViewTransition = null);
          try {
            if (typeof M == "object" && M !== null)
              switch (M.name) {
                case "InvalidStateError":
                  (M.message === "View transition was skipped because document visibility state is hidden." || M.message === "Skipping view transition because document visibility state has become hidden." || M.message === "Skipping view transition because viewport size changed." || M.message === "Transition was aborted because of invalid state") && (M = null);
              }
            M !== null && O(M);
          } finally {
            o(), u(), g();
          }
        }
      ), G.finished.finally(function() {
        for (var M = 0; M < q.length; M++)
          q[M].cancel();
        L.__reactViewTransition === G && (L.__reactViewTransition = null), b();
      }), G;
    } catch {
      return o(), u(), g(), null;
    }
  }
  function $i(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  $i.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : U({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, $i.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, l = e.getAnimations({ subtree: !0 }), o = [], u = 0; u < l.length; u++) {
      var c = l[u].effect;
      c !== null && c.target === e && c.pseudoElement === t && o.push(l[u]);
    }
    return o;
  }, $i.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function ly(e) {
    return {
      name: e,
      group: new $i("group", e),
      imagePair: new $i("image-pair", e),
      old: new $i("old", e),
      new: new $i("new", e)
    };
  }
  function Zt(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  Zt.prototype.addEventListener = function(e, t, l) {
    var o = null, u = null;
    if (!(l != null && typeof l != "boolean" && (o = l.signal || null, o !== null && o.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var c = this._eventListeners;
      if (oy(c, e, t, l) === -1) {
        var g = this, b = t;
        l != null && typeof l != "boolean" && l.once === !0 && (b = function(O) {
          g.removeEventListener(
            e,
            t,
            l
          ), typeof t == "function" ? t.call(this, O) : t.handleEvent(O);
        }), o !== null && (u = g.removeEventListener.bind(
          g,
          e,
          t,
          l
        ), o.addEventListener("abort", u, { once: !0 }), u = o.removeEventListener.bind(o, "abort", u)), o = jo(l), c.push({
          type: e,
          listener: t,
          optionsOrUseCapture: l,
          attachedListener: b,
          cleanup: u
        }), h(
          this._fragmentFiber.child,
          !1,
          VE,
          e,
          b,
          o
        );
      }
      this._eventListeners = c;
    }
  };
  function VE(e, t, l, o) {
    return R(e).addEventListener(
      t,
      l,
      o
    ), !1;
  }
  Zt.prototype.removeEventListener = function(e, t, l) {
    var o = this._eventListeners;
    if (o !== null && (t = oy(
      o,
      e,
      t,
      l
    ), t !== -1)) {
      var u = o[t];
      l = u.attachedListener;
      var c = u.cleanup;
      u = jo(u.optionsOrUseCapture), h(
        this._fragmentFiber.child,
        !1,
        UE,
        e,
        l,
        u
      ), o.splice(t, 1), c !== null && c();
    }
  };
  function UE(e, t, l, o) {
    return R(e).removeEventListener(
      t,
      l,
      o
    ), !1;
  }
  function jo(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function iy(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function oy(e, t, l, o) {
    if (e.length === 0) return -1;
    o = iy(o);
    for (var u = 0; u < e.length; u++) {
      var c = e[u];
      if (c.type === t && c.listener === l && iy(c.optionsOrUseCapture) === o)
        return u;
    }
    return -1;
  }
  Zt.prototype.dispatchEvent = function(e) {
    var t = S(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = R(t);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !e.bubbles) {
      var o = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (l)
        for (var u = 0; u < l.length; u++) {
          var c = l[u];
          o.addEventListener(
            c.type,
            c.attachedListener,
            jo(c.optionsOrUseCapture)
          );
        }
      if (t.appendChild(o), e = o.dispatchEvent(e), l)
        for (u = 0; u < l.length; u++)
          c = l[u], o.removeEventListener(
            c.type,
            c.attachedListener,
            jo(c.optionsOrUseCapture)
          );
      return t.removeChild(o), e;
    }
    return t.dispatchEvent(e);
  }, Zt.prototype.focus = function(e) {
    h(
      this._fragmentFiber.child,
      !0,
      ry,
      e,
      void 0,
      void 0
    );
  };
  function ry(e, t) {
    return e.tag === 6 ? !1 : (e = R(e), ZE(e, t));
  }
  Zt.prototype.focusLast = function(e) {
    var t = [];
    h(
      this._fragmentFiber.child,
      !0,
      Jf,
      t,
      void 0,
      void 0
    );
    for (var l = t.length - 1; 0 <= l && !ry(t[l], e); l--) ;
  };
  function Jf(e, t) {
    return t.push(e), !1;
  }
  Zt.prototype.blur = function() {
    var e = S(
      this._fragmentFiber
    );
    e !== null && (e = R(e), e = Gr(e).activeElement, e !== null && h(
      this._fragmentFiber.child,
      !1,
      $E,
      e,
      void 0,
      void 0
    ));
  };
  function $E(e, t) {
    return e.tag === 6 ? !1 : (e = R(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  Zt.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), h(
      this._fragmentFiber.child,
      !1,
      PE,
      e,
      void 0,
      void 0
    );
  };
  function PE(e, t) {
    return e.tag === 6 || (e = R(e), t.observe(e)), !1;
  }
  Zt.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), h(
        this._fragmentFiber.child,
        !1,
        BE,
        e,
        void 0,
        void 0
      );
      for (var l = t = 0; l < xn.length; l++) {
        var o = xn[l];
        o.fragmentInstance === this && o.observer === e ? e.unobserve(o.instance) : xn[t++] = o;
      }
      xn.length = t;
    }
  };
  function BE(e, t) {
    return e.tag === 6 || (e = R(e), t.unobserve(e)), !1;
  }
  var xn = [], Wf = !1;
  function GE(e, t, l) {
    xn.push({
      fragmentInstance: e,
      observer: t,
      instance: l
    }), Wf || (Wf = !0, QE(function() {
      Wf = !1;
      var o = xn;
      xn = [];
      for (var u = 0; u < o.length; u++) {
        var c = o[u];
        c.observer.unobserve(c.instance);
      }
    }));
  }
  Zt.prototype.getClientRects = function() {
    var e = [];
    return h(
      this._fragmentFiber.child,
      !1,
      IE,
      e,
      void 0,
      void 0
    ), e;
  };
  function IE(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var l = e.ownerDocument.createRange();
      l.selectNodeContents(e), t.push.apply(t, l.getClientRects());
    } else
      e = R(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  Zt.prototype.getRootNode = function(e) {
    var t = S(
      this._fragmentFiber
    );
    return t === null ? this : R(t).getRootNode(e);
  }, Zt.prototype.compareDocumentPosition = function(e) {
    var t = S(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    h(
      this._fragmentFiber.child,
      !1,
      Jf,
      l,
      void 0,
      void 0
    );
    var o = R(t);
    if (l.length === 0) {
      if (l = o, C(this._fragmentFiber)) {
        e: {
          for (t = this._fragmentFiber.return; t !== null; ) {
            if (t.tag === 4) {
              t = t.stateNode.containerInfo;
              break e;
            }
            if (t.tag === 3 || t.tag === 5 || t.tag === 27)
              break;
            t = t.return;
          }
          t = null;
        }
        t != null && (l = t);
      }
      t = this._fragmentFiber;
      var u = o = l.compareDocumentPosition(e);
      return l === e ? u = Node.DOCUMENT_POSITION_CONTAINS : o & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = w(t)[1], l === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (e = R(l).compareDocumentPosition(
        e
      ), u = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = R(l[0]), u = R(l[l.length - 1]);
    var c = C(this._fragmentFiber) ? t.parentElement : o;
    if (c == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    o = c.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, c = c.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var g = t.compareDocumentPosition(e), b = u.compareDocumentPosition(e), O = g & Node.DOCUMENT_POSITION_CONTAINED_BY || b & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return b = o && c && g & Node.DOCUMENT_POSITION_FOLLOWING && b & Node.DOCUMENT_POSITION_PRECEDING, t = o && t === e || c && u === e || O || b ? Node.DOCUMENT_POSITION_CONTAINED_BY : !o && t === e || !c && u === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : g, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || qE(
      t,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function qE(e, t, l, o, u) {
    var c = yi(u);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (l = !!c)
        e: {
          for (; c !== null; ) {
            if (c.tag === 7 && (c === t || c.alternate === t)) {
              l = !0;
              break e;
            }
            c = c.return;
          }
          l = !1;
        }
      return l;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (c === null)
        return c = u.ownerDocument, u === c || u === c.documentElement || u === c.body;
      e: {
        for (c = t, t = S(t); c !== null; ) {
          if (!(c.tag !== 5 && c.tag !== 3 && c.tag !== 27 || c !== t && c.alternate !== t)) {
            c = !0;
            break e;
          }
          c = c.return;
        }
        c = !1;
      }
      return c;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!c) && !(t = c === l) && (t = $(
      l,
      c,
      z
    ), t === null ? t = !1 : (h(
      t,
      !0,
      H,
      c,
      l
    ), c = T, T = null, t = c !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!c) && !(t = c === o) && (t = $(
      o,
      c,
      z
    ), t === null ? t = !1 : (h(
      t,
      !0,
      N,
      c,
      o
    ), c = T, V = T = null, t = c !== null)), t) : !1;
  }
  function ay(e, t) {
    var l = e.ownerDocument.createRange();
    l.selectNodeContents(e), e = l.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  Zt.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(a(566));
    var t = [];
    h(
      this._fragmentFiber.child,
      !1,
      Jf,
      t,
      void 0,
      void 0
    );
    var l = e !== !1;
    if (t.length === 0) {
      var o = w(
        this._fragmentFiber
      );
      if (o = l ? o[1] || o[0] || S(this._fragmentFiber) : o[0] || o[1], o === null) return;
      if (o.tag === 6) {
        e = R(o), ay(e, l);
        return;
      }
      if (o = R(o), o.nodeType !== 9) {
        if (o.nodeType === 11) {
          l = "host" in o ? o.host : null, l !== null && l.scrollIntoView(e);
          return;
        }
        o.scrollIntoView(e);
      }
    }
    for (o = l ? t.length - 1 : 0; o !== (l ? -1 : t.length); ) {
      var u = t[o];
      u.tag === 6 ? (u = R(u), ay(u, l)) : R(u).scrollIntoView(e), o += l ? -1 : 1;
    }
  };
  function FE(e, t) {
    return e = R(e), uy(e, t), !1;
  }
  function uy(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function sy(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var o = 0; o < l.length; o++) {
        var u = l[o];
        e.addEventListener(
          u.type,
          u.attachedListener,
          jo(u.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (l = t._observers, l !== null && l.forEach(function(c) {
      for (var g = 0, b = 0; b < xn.length; b++) {
        var O = xn[b];
        (O.fragmentInstance !== t || O.observer !== c || O.instance !== e) && (xn[g++] = O);
      }
      xn.length = g, c.observe(e);
    }), uy(e, t));
  }
  function YE(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var o = 0; o < l.length; o++) {
        var u = l[o];
        e.removeEventListener(
          u.type,
          u.attachedListener,
          jo(u.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (l = t._observers, l !== null && l.forEach(function(c) {
      typeof c.rootMargin == "string" ? GE(
        t,
        c,
        e
      ) : c.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function ed(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var l = t;
      switch (t = t.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          ed(l), va(l);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (l.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(l);
    }
  }
  function XE(e, t, l, o) {
    for (; e.nodeType === 1; ) {
      var u = l;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!o && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (o) {
        if (!e[rr])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (c = e.getAttribute("rel"), c === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (c !== u.rel || e.getAttribute("href") !== (u.href == null || u.href === "" ? null : u.href) || e.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin) || e.getAttribute("title") !== (u.title == null ? null : u.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (c = e.getAttribute("src"), (c !== (u.src == null ? null : u.src) || e.getAttribute("type") !== (u.type == null ? null : u.type) || e.getAttribute("crossorigin") !== (u.crossOrigin == null ? null : u.crossOrigin)) && c && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var c = u.name == null ? null : "" + u.name;
        if (u.type === "hidden" && e.getAttribute("name") === c)
          return e;
      } else return e;
      if (e = sn(e.nextSibling), e === null) break;
    }
    return null;
  }
  function kE(e, t, l) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !l || (e = sn(e.nextSibling), e === null)) return null;
    return e;
  }
  function cy(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = sn(e.nextSibling), e === null)) return null;
    return e;
  }
  function td(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function nd(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function KE(e, t) {
    var l = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || l.readyState !== "loading")
      t();
    else {
      var o = function() {
        t(), l.removeEventListener("DOMContentLoaded", o);
      };
      l.addEventListener("DOMContentLoaded", o), e._reactRetry = o;
    }
  }
  function sn(e) {
    for (; e != null; e = e.nextSibling) {
      var t = e.nodeType;
      if (t === 1 || t === 3) break;
      if (t === 8) {
        if (t = e.data, t === "$" || t === "$!" || t === "$?" || t === "$~" || t === "&" || t === "F!" || t === "F")
          break;
        if (t === "/$" || t === "/&") return null;
      }
    }
    return e;
  }
  var ld = null;
  function fy(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "/$" || l === "/&") {
          if (t === 0)
            return sn(e.nextSibling);
          t--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function dy(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "$" || l === "$!" || l === "$?" || l === "$~" || l === "&") {
          if (t === 0) return e;
          t--;
        } else l !== "/$" && l !== "/&" || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function ZE(e, t) {
    function l() {
      o = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var o = !1;
    try {
      e.ownerDocument.addEventListener("focus", l, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
    } finally {
      e.ownerDocument.removeEventListener("focus", l, !0);
    }
    return o;
  }
  function QE(e) {
    Jh(function() {
      Jh(function(t) {
        return e(t);
      });
    });
  }
  function py(e, t, l) {
    switch (t = Gr(l), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(a(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(a(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(a(454));
        return e;
      default:
        throw Error(a(451));
    }
  }
  function gy(e, t, l) {
    for (var o in l) {
      var u = l[o];
      l.hasOwnProperty(o) && u != null && Pe(e, t, o, null, RE, u);
    }
    l.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === Rn && (e.onclick = null), va(e);
  }
  function id(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    va(e);
  }
  var cn = /* @__PURE__ */ new Map(), my = /* @__PURE__ */ new Set();
  function Ir(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var gl = ae.d;
  ae.d = {
    f: JE,
    r: WE,
    D: ew,
    C: tw,
    L: nw,
    m: lw,
    X: ow,
    S: iw,
    M: rw
  };
  function JE() {
    var e = gl.f(), t = Su();
    return e || t;
  }
  function WE(e) {
    var t = Ji(e);
    t !== null && t.tag === 5 && t.type === "form" ? hv(t) : gl.r(e);
  }
  var Lo = typeof document > "u" ? null : document;
  function vy(e, t, l) {
    var o = Lo;
    if (o && typeof t == "string" && t) {
      var u = tn(t);
      u = 'link[rel="' + e + '"][href="' + u + '"]', typeof l == "string" && (u += '[crossorigin="' + l + '"]'), my.has(u) || (my.add(u), e = { rel: e, crossOrigin: l, href: t }, o.querySelector(u) === null && (t = o.createElement("link"), St(t, "link", e), ct(t), o.head.appendChild(t)));
    }
  }
  function ew(e) {
    gl.D(e), vy("dns-prefetch", e, null);
  }
  function tw(e, t) {
    gl.C(e, t), vy("preconnect", e, t);
  }
  function nw(e, t, l) {
    gl.L(e, t, l);
    var o = Lo;
    if (o && e && t) {
      var u = 'link[rel="preload"][as="' + tn(t) + '"]';
      t === "image" && l && l.imageSrcSet ? (u += '[imagesrcset="' + tn(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (u += '[imagesizes="' + tn(
        l.imageSizes
      ) + '"]')) : u += '[href="' + tn(e) + '"]';
      var c = u;
      switch (t) {
        case "style":
          c = Ho(e);
          break;
        case "script":
          c = Vo(e);
      }
      if (!(cn.has(c) || (e = U(
        {
          rel: "preload",
          href: t === "image" && l && l.imageSrcSet ? void 0 : e,
          as: t
        },
        l
      ), cn.set(c, e), o.querySelector(u) !== null || t === "style" && o.querySelector(qr(c)) || t === "script" && o.querySelector(Fr(c))))) {
        var g = o.createElement("link");
        St(g, "link", e), t === "style" && (g[ma] = !0, g.onload = g.onerror = function() {
          Ag(g);
        }), ct(g), o.head.appendChild(g);
      }
    }
  }
  function lw(e, t) {
    gl.m(e, t);
    var l = Lo;
    if (l && e) {
      var o = t && typeof t.as == "string" ? t.as : "script", u = 'link[rel="modulepreload"][as="' + tn(o) + '"][href="' + tn(e) + '"]', c = u;
      switch (o) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          c = Vo(e);
      }
      if (!cn.has(c) && (e = U({ rel: "modulepreload", href: e }, t), cn.set(c, e), l.querySelector(u) === null)) {
        switch (o) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(Fr(c)))
              return;
        }
        o = l.createElement("link"), St(o, "link", e), ct(o), l.head.appendChild(o);
      }
    }
  }
  function iw(e, t, l) {
    gl.S(e, t, l);
    var o = Lo;
    if (o && e) {
      var u = Wi(o).hoistableStyles, c = Ho(e);
      t = t || "default";
      var g = u.get(c);
      if (!g) {
        var b = { loading: 0, preload: null };
        if (g = o.querySelector(
          qr(c)
        ))
          b.loading = 5;
        else {
          e = U(
            { rel: "stylesheet", href: e, "data-precedence": t },
            l
          ), (l = cn.get(c)) && od(e, l);
          var O = g = o.createElement("link");
          ct(O), St(O, "link", e), O._p = new Promise(function(L, G) {
            O.onload = L, O.onerror = G;
          }), O.addEventListener("load", function() {
            b.loading |= 1;
          }), O.addEventListener("error", function() {
            b.loading |= 2;
          }), b.loading |= 4, Ru(g, t, o);
        }
        g = {
          type: "stylesheet",
          instance: g,
          count: 1,
          state: b
        }, u.set(c, g);
      }
    }
  }
  function ow(e, t) {
    gl.X(e, t);
    var l = Lo;
    if (l && e) {
      var o = Wi(l).hoistableScripts, u = Vo(e), c = o.get(u);
      c || (c = l.querySelector(Fr(u)), c || (e = U({ src: e, async: !0 }, t), (t = cn.get(u)) && rd(e, t), c = l.createElement("script"), ct(c), St(c, "link", e), l.head.appendChild(c)), c = {
        type: "script",
        instance: c,
        count: 1,
        state: null
      }, o.set(u, c));
    }
  }
  function rw(e, t) {
    gl.M(e, t);
    var l = Lo;
    if (l && e) {
      var o = Wi(l).hoistableScripts, u = Vo(e), c = o.get(u);
      c || (c = l.querySelector(Fr(u)), c || (e = U({ src: e, async: !0, type: "module" }, t), (t = cn.get(u)) && rd(e, t), c = l.createElement("script"), ct(c), St(c, "link", e), l.head.appendChild(c)), c = {
        type: "script",
        instance: c,
        count: 1,
        state: null
      }, o.set(u, c));
    }
  }
  function hy(e, t, l, o) {
    var u = (u = _n.current) ? Ir(u) : null;
    if (!u) throw Error(a(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = Ho(l.href), t = Wi(
          u
        ).hoistableStyles, o = t.get(l), o || (o = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(l, o)), o) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          e = Ho(l.href);
          var c = Wi(
            u
          ).hoistableStyles, g = c.get(e);
          if (g || (u = u.ownerDocument || u, g = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, c.set(e, g), (c = u.querySelector(
            qr(e)
          )) ? c._p || (g.instance = c, g.state.loading = 5) : (c = cn.get(e), c || (c = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, cn.set(e, c)), aw(
            u,
            e,
            c,
            g.state
          ))), t && o === null)
            throw Error(a(528, ""));
          return g;
        }
        if (t && o !== null)
          throw Error(a(529, ""));
        return null;
      case "script":
        return t = l.async, l = l.src, typeof l == "string" && t && typeof t != "function" && typeof t != "symbol" ? (l = Vo(l), t = Wi(
          u
        ).hoistableScripts, o = t.get(l), o || (o = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(l, o)), o) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(a(444, e));
    }
  }
  function Ho(e) {
    return 'href="' + tn(e) + '"';
  }
  function qr(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function yy(e) {
    return U({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function aw(e, t, l, o) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[ma] !== !0) {
        o.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[ma] = !0, t.onload = t.onerror = Ag.bind(null, t), St(t, "link", l), ct(t), e.head.appendChild(t);
    o.preload = t, t.addEventListener("load", function() {
      return o.loading |= 1;
    }), t.addEventListener("error", function() {
      return o.loading |= 2;
    });
  }
  function Vo(e) {
    return '[src="' + tn(e) + '"]';
  }
  function Fr(e) {
    return "script[async]" + e;
  }
  function Sy(e, t, l) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var o = e.querySelector(
            'style[data-href~="' + tn(l.href) + '"]'
          );
          if (o)
            return t.instance = o, ct(o), o;
          var u = U({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return o = (e.ownerDocument || e).createElement(
            "style"
          ), ct(o), St(o, "style", u), Ru(o, l.precedence, e), t.instance = o;
        case "stylesheet":
          u = Ho(l.href);
          var c = e.querySelector(
            qr(u)
          );
          if (c)
            return t.state.loading |= 4, t.instance = c, ct(c), c;
          o = yy(l), (u = cn.get(u)) && od(o, u), c = (e.ownerDocument || e).createElement("link"), ct(c);
          var g = c;
          return g._p = new Promise(function(b, O) {
            g.onload = b, g.onerror = O;
          }), St(c, "link", o), t.state.loading |= 4, Ru(c, l.precedence, e), t.instance = c;
        case "script":
          return c = Vo(l.src), (u = e.querySelector(
            Fr(c)
          )) ? (t.instance = u, ct(u), u) : (o = l, (u = cn.get(c)) && (o = U({}, l), rd(o, u)), e = e.ownerDocument || e, u = e.createElement("script"), ct(u), St(u, "link", o), e.head.appendChild(u), t.instance = u);
        case "void":
          return null;
        default:
          throw Error(a(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (o = t.instance, t.state.loading |= 4, Ru(o, l.precedence, e));
    return t.instance;
  }
  function Ru(e, t, l) {
    for (var o = l.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), u = o.length ? o[o.length - 1] : null, c = u, g = 0; g < o.length; g++) {
      var b = o[g];
      if (b.dataset.precedence === t) c = b;
      else if (c !== u) break;
    }
    c ? c.parentNode.insertBefore(e, c.nextSibling) : (t = l.nodeType === 9 ? l.head : l, t.insertBefore(e, t.firstChild));
  }
  function od(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function rd(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Tu = null;
  function xy(e, t, l) {
    if (Tu === null) {
      var o = /* @__PURE__ */ new Map(), u = Tu = /* @__PURE__ */ new Map();
      u.set(l, o);
    } else
      u = Tu, o = u.get(l), o || (o = /* @__PURE__ */ new Map(), u.set(l, o));
    if (o.has(e)) return o;
    for (o.set(e, null), l = l.getElementsByTagName(e), u = 0; u < l.length; u++) {
      var c = l[u];
      if (!(c[rr] || c[gt] || e === "link" && c.getAttribute("rel") === "stylesheet") && c.namespaceURI !== "http://www.w3.org/2000/svg") {
        var g = c.getAttribute(t) || "";
        g = e + g;
        var b = o.get(g);
        b ? b.push(c) : o.set(g, [c]);
      }
    }
    return o;
  }
  function ad(e, t, l) {
    e = e.ownerDocument || e, e.head.insertBefore(
      l,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function uw(e, t, l) {
    if (l === 1 || t.itemProp != null) return !1;
    switch (e) {
      case "meta":
      case "title":
        return !0;
      case "style":
        if (typeof t.precedence != "string" || typeof t.href != "string" || t.href === "")
          break;
        return !0;
      case "link":
        if (typeof t.rel != "string" || typeof t.href != "string" || t.href === "" || t.onLoad || t.onError)
          break;
        switch (t.rel) {
          case "stylesheet":
            return e = t.disabled, typeof t.precedence == "string" && e == null;
          default:
            return !0;
        }
      case "script":
        if (t.async && typeof t.async != "function" && typeof t.async != "symbol" && !t.onLoad && !t.onError && t.src && typeof t.src == "string")
          return !0;
    }
    return !1;
  }
  function by(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Cy(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function Ey(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function wy(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += Ey(t), e.suspenseyImages.push(t)), e = fw.bind(e), t.decode().then(e, e));
  }
  function sw(e, t, l, o) {
    if (l.type === "stylesheet" && (typeof o.media != "string" || matchMedia(o.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var u = Ho(o.href), c = t.querySelector(
          qr(u)
        );
        if (c) {
          t = c._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Yr.bind(e), t.then(e, e)), l.state.loading |= 4, l.instance = c, ct(c);
          return;
        }
        c = t.ownerDocument || t, o = yy(o), (u = cn.get(u)) && od(o, u), c = c.createElement("link"), ct(c);
        var g = c;
        g._p = new Promise(function(b, O) {
          g.onload = b, g.onerror = O;
        }), St(c, "link", o), l.instance = c;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(l, t), (t = l.state.preload) && (l.state.loading & 3) === 0 && (e.count++, l = Yr.bind(e), t.addEventListener("load", l), t.addEventListener("error", l));
    }
  }
  var Ou = 0;
  function cw(e, t) {
    return e.stylesheets && e.count === 0 && Du(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(l) {
      var o = setTimeout(function() {
        if (e.stylesheets && Du(e, e.stylesheets), e.unsuspend) {
          var c = e.unsuspend;
          e.unsuspend = null, c();
        }
      }, 6e4 + t);
      0 < e.imgBytes && Ou === 0 && (Ou = 62500 * OE());
      var u = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Du(e, e.stylesheets), e.unsuspend)) {
            var c = e.unsuspend;
            e.unsuspend = null, c();
          }
        },
        (e.imgBytes > Ou ? 50 : 800) + t
      );
      return e.unsuspend = l, function() {
        e.unsuspend = null, clearTimeout(o), clearTimeout(u);
      };
    } : null;
  }
  function _y(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) Du(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function Yr() {
    this.count--, _y(this);
  }
  function fw() {
    this.imgCount--, _y(this);
  }
  var Au = null;
  function Du(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Au = /* @__PURE__ */ new Map(), t.forEach(dw, e), Au = null, Yr.call(e));
  }
  function dw(e, t) {
    if (!(t.state.loading & 4)) {
      var l = Au.get(e);
      if (l) var o = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), Au.set(e, l);
        for (var u = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), c = 0; c < u.length; c++) {
          var g = u[c];
          (g.nodeName === "LINK" || g.getAttribute("media") !== "not all") && (l.set(g.dataset.precedence, g), o = g);
        }
        o && l.set(null, o);
      }
      u = t.instance, g = u.getAttribute("data-precedence"), c = l.get(g) || o, c === o && l.set(null, u), l.set(g, u), this.count++, o = Yr.bind(this), u.addEventListener("load", o), u.addEventListener("error", o), c ? c.parentNode.insertBefore(u, c.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(u, e.firstChild)), t.state.loading |= 4;
    }
  }
  var Uo = {
    $$typeof: me,
    Provider: null,
    Consumer: null,
    _currentValue: be,
    _currentValue2: be,
    _threadCount: 0
  };
  function pw(e, t, l, o, u, c, g, b, O) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ps(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ps(0), this.hiddenUpdates = Ps(null), this.identifierPrefix = o, this.onUncaughtError = u, this.onCaughtError = c, this.onRecoverableError = g, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = O, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Ry(e, t, l, o, u, c, g, b, O, L, G, q) {
    return e = new pw(
      e,
      t,
      l,
      g,
      O,
      L,
      G,
      q,
      b
    ), t = 1, c === !0 && (t |= 24), c = Nt(3, null, null, t), e.current = c, c.stateNode = e, t = bc(), t.refCount++, e.pooledCache = t, t.refCount++, c.memoizedState = {
      element: o,
      isDehydrated: l,
      cache: t
    }, _c(c), e;
  }
  function Ty(e) {
    return e ? (e = so, e) : so;
  }
  function Oy(e, t, l, o, u, c) {
    u = Ty(u), o.context === null ? o.context = u : o.pendingContext = u, o = Pl(t), o.payload = { element: l }, c = c === void 0 ? null : c, c !== null && (o.callback = c), l = Bl(e, o, t), l !== null && (Lt(l, e, t), Er(l, e, t));
  }
  function Ay(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var l = e.retryLane;
      e.retryLane = l !== 0 && l < t ? l : t;
    }
  }
  function ud(e, t) {
    Ay(e, t), (e = e.alternate) && Ay(e, t);
  }
  function Dy(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Ci(e, 67108864);
      t !== null && Lt(t, e, 67108864), ud(e, 67108864);
    }
  }
  function Ny(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Kt();
      t = Bs(t);
      var l = Ci(e, t);
      l !== null && Lt(l, e, t), ud(e, t);
    }
  }
  var $o = !0;
  function gw(e, t, l, o) {
    var u = J.T;
    J.T = null;
    var c = ae.p;
    try {
      ae.p = 2, sd(e, t, l, o);
    } finally {
      ae.p = c, J.T = u;
    }
  }
  function mw(e, t, l, o) {
    var u = J.T;
    J.T = null;
    var c = ae.p;
    try {
      ae.p = 8, sd(e, t, l, o);
    } finally {
      ae.p = c, J.T = u;
    }
  }
  function sd(e, t, l, o) {
    if ($o) {
      var u = cd(o);
      if (u === null)
        qf(
          e,
          t,
          o,
          Nu,
          l
        ), zy(e, o);
      else if (hw(
        u,
        e,
        t,
        l,
        o
      ))
        o.stopPropagation();
      else if (zy(e, o), t & 4 && -1 < vw.indexOf(e)) {
        for (; u !== null; ) {
          var c = Ji(u);
          if (c !== null)
            switch (c.tag) {
              case 3:
                if (c = c.stateNode, c.current.memoizedState.isDehydrated) {
                  var g = hi(c.pendingLanes);
                  if (g !== 0) {
                    var b = c;
                    for (b.pendingLanes |= 2, b.entangledLanes |= 2; g; ) {
                      var O = 1 << 31 - Gt(g);
                      b.entanglements[1] |= O, g &= ~O;
                    }
                    Hn(c), (He & 6) === 0 && (vu = Pt() + 500, $r(0));
                  }
                }
                break;
              case 31:
              case 13:
                b = Ci(c, 2), b !== null && Lt(b, c, 2), Su(), ud(c, 2);
            }
          if (c = cd(o), c === null && qf(
            e,
            t,
            o,
            Nu,
            l
          ), c === u) break;
          u = c;
        }
        u !== null && o.stopPropagation();
      } else
        qf(
          e,
          t,
          o,
          null,
          l
        );
    }
  }
  function cd(e) {
    return e = ks(e), fd(e);
  }
  var Nu = null;
  function fd(e) {
    if (Nu = null, e = yi(e), e !== null) {
      var t = f(e);
      if (t === null) e = null;
      else {
        var l = t.tag;
        if (l === 13) {
          if (e = d(t), e !== null) return e;
          e = null;
        } else if (l === 31) {
          if (e = p(t), e !== null) return e;
          e = null;
        } else if (l === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return Nu = e, null;
  }
  function My(e) {
    switch (e) {
      case "beforetoggle":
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
      case "seeked":
      case "submit":
      case "toggle":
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
      case "fullscreenerror":
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 2;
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
      case "resize":
      case "scroll":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 8;
      case "message":
        switch (O1()) {
          case hg:
            return 2;
          case yg:
            return 8;
          case ca:
          case A1:
            return 32;
          case Sg:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var dd = !1, Wl = null, ei = null, ti = null, Xr = /* @__PURE__ */ new Map(), kr = /* @__PURE__ */ new Map(), ni = [], vw = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function zy(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        Wl = null;
        break;
      case "dragenter":
      case "dragleave":
        ei = null;
        break;
      case "mouseover":
      case "mouseout":
        ti = null;
        break;
      case "pointerover":
      case "pointerout":
        Xr.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        kr.delete(t.pointerId);
    }
  }
  function Kr(e, t, l, o, u, c) {
    return e === null || e.nativeEvent !== c ? (e = {
      blockedOn: t,
      domEventName: l,
      eventSystemFlags: o,
      nativeEvent: c,
      targetContainers: [u]
    }, t !== null && (t = Ji(t), t !== null && Dy(t)), e) : (e.eventSystemFlags |= o, t = e.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), e);
  }
  function hw(e, t, l, o, u) {
    switch (t) {
      case "focusin":
        return Wl = Kr(
          Wl,
          e,
          t,
          l,
          o,
          u
        ), !0;
      case "dragenter":
        return ei = Kr(
          ei,
          e,
          t,
          l,
          o,
          u
        ), !0;
      case "mouseover":
        return ti = Kr(
          ti,
          e,
          t,
          l,
          o,
          u
        ), !0;
      case "pointerover":
        var c = u.pointerId;
        return Xr.set(
          c,
          Kr(
            Xr.get(c) || null,
            e,
            t,
            l,
            o,
            u
          )
        ), !0;
      case "gotpointercapture":
        return c = u.pointerId, kr.set(
          c,
          Kr(
            kr.get(c) || null,
            e,
            t,
            l,
            o,
            u
          )
        ), !0;
    }
    return !1;
  }
  function jy(e) {
    var t = yi(e.target);
    if (t !== null) {
      var l = f(t);
      if (l !== null) {
        if (t = l.tag, t === 13) {
          if (t = d(l), t !== null) {
            e.blockedOn = t, Rg(e.priority, function() {
              Ny(l);
            });
            return;
          }
        } else if (t === 31) {
          if (t = p(l), t !== null) {
            e.blockedOn = t, Rg(e.priority, function() {
              Ny(l);
            });
            return;
          }
        } else if (t === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Mu(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var l = cd(e.nativeEvent);
      if (l === null) {
        l = e.nativeEvent;
        var o = new l.constructor(
          l.type,
          l
        );
        Xs = o, l.target.dispatchEvent(o), Xs = null;
      } else
        return t = Ji(l), t !== null && Dy(t), e.blockedOn = l, !1;
      t.shift();
    }
    return !0;
  }
  function Ly(e, t, l) {
    Mu(e) && l.delete(t);
  }
  function yw() {
    dd = !1, Wl !== null && Mu(Wl) && (Wl = null), ei !== null && Mu(ei) && (ei = null), ti !== null && Mu(ti) && (ti = null), Xr.forEach(Ly), kr.forEach(Ly);
  }
  function zu(e, t) {
    e.blockedOn === t && (e.blockedOn = null, dd || (dd = !0, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      yw
    )));
  }
  var ju = null;
  function Hy(e) {
    ju !== e && (ju = e, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      function() {
        ju === e && (ju = null);
        for (var t = 0; t < e.length; t += 3) {
          var l = e[t], o = e[t + 1], u = e[t + 2];
          if (typeof o != "function") {
            if (fd(o || l) === null)
              continue;
            break;
          }
          var c = Ji(l);
          c !== null && (e.splice(t, 3), t -= 3, Yc(
            c,
            {
              pending: !0,
              data: u,
              method: l.method,
              action: o
            },
            o,
            u
          ));
        }
      }
    ));
  }
  function Po(e) {
    function t(O) {
      return zu(O, e);
    }
    Wl !== null && zu(Wl, e), ei !== null && zu(ei, e), ti !== null && zu(ti, e), Xr.forEach(t), kr.forEach(t);
    for (var l = 0; l < ni.length; l++) {
      var o = ni[l];
      o.blockedOn === e && (o.blockedOn = null);
    }
    for (; 0 < ni.length && (l = ni[0], l.blockedOn === null); )
      jy(l), l.blockedOn === null && ni.shift();
    if (l = (e.ownerDocument || e).$$reactFormReplay, l != null)
      for (o = 0; o < l.length; o += 3) {
        var u = l[o], c = l[o + 1], g = u[Dt] || null;
        if (typeof c == "function")
          g || Hy(l);
        else if (g) {
          var b = null;
          if (c && c.hasAttribute("formAction")) {
            if (u = c, g = c[Dt] || null)
              b = g.formAction;
            else if (fd(u) !== null) continue;
          } else b = g.action;
          typeof b == "function" ? l[o + 1] = b : (l.splice(o, 3), o -= 3), Hy(l);
        }
      }
  }
  function Vy() {
    function e(c) {
      c.canIntercept && c.info === "react-transition" && c.intercept({
        handler: function() {
          return new Promise(function(g) {
            return u = g;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      u !== null && (u(), u = null), o || setTimeout(l, 20);
    }
    function l() {
      if (!o && !navigation.transition) {
        var c = navigation.currentEntry;
        c && c.url != null && navigation.navigate(c.url, {
          state: c.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var o = !1, u = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(l, 100), function() {
        o = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), u !== null && (u(), u = null);
      };
    }
  }
  function pd(e) {
    this._internalRoot = e;
  }
  Lu.prototype.render = pd.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(a(409));
    var l = t.current, o = Kt();
    Oy(l, o, e, t, null, null);
  }, Lu.prototype.unmount = pd.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Oy(e.current, 2, null, e, null, null), Su(), t[Qi] = null;
    }
  };
  function Lu(e) {
    this._internalRoot = e;
  }
  Lu.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = _g();
      e = { blockedOn: null, target: e, priority: t };
      for (var l = 0; l < ni.length && t !== 0 && t < ni[l].priority; l++) ;
      ni.splice(l, 0, e), l === 0 && jy(e);
    }
  };
  var Uy = i.version;
  if (Uy !== "19.3.1")
    throw Error(
      a(
        527,
        Uy,
        "19.3.1"
      )
    );
  ae.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(a(188)) : (e = Object.keys(e).join(","), Error(a(268, e)));
    return e = y(t), e = e !== null ? x(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var Sw = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: J,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Hu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Hu.isDisabled && Hu.supportsFiber)
      try {
        lr = Hu.inject(
          Sw
        ), Bt = Hu;
      } catch {
      }
  }
  return Qr.createRoot = function(e, t) {
    if (!s(e)) throw Error(a(299));
    var l = !1, o = "", u = Tv, c = Ov, g = Av;
    return t != null && (t.unstable_strictMode === !0 && (l = !0), t.identifierPrefix !== void 0 && (o = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (c = t.onCaughtError), t.onRecoverableError !== void 0 && (g = t.onRecoverableError)), t = Ry(
      e,
      1,
      !1,
      null,
      null,
      l,
      o,
      null,
      u,
      c,
      g,
      Vy
    ), e[Qi] = t.current, If(e), new pd(t);
  }, Qr.hydrateRoot = function(e, t, l) {
    if (!s(e)) throw Error(a(299));
    var o = !1, u = "", c = Tv, g = Ov, b = Av, O = null;
    return l != null && (l.unstable_strictMode === !0 && (o = !0), l.identifierPrefix !== void 0 && (u = l.identifierPrefix), l.onUncaughtError !== void 0 && (c = l.onUncaughtError), l.onCaughtError !== void 0 && (g = l.onCaughtError), l.onRecoverableError !== void 0 && (b = l.onRecoverableError), l.formState !== void 0 && (O = l.formState)), t = Ry(
      e,
      1,
      !0,
      t,
      l ?? null,
      o,
      u,
      O,
      c,
      g,
      b,
      Vy
    ), t.context = Ty(null), l = t.current, o = Kt(), o = Bs(o), u = Pl(o), u.callback = null, Bl(l, u, o), l = o, t.current.lanes = l, or(t, l), Hn(t), e[Qi] = t.current, If(e), new Lu(t);
  }, Qr.version = "19.3.1", Qr;
}
var Qy;
function Aw() {
  if (Qy) return vd.exports;
  Qy = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (i) {
        console.error(i);
      }
  }
  return n(), vd.exports = Ow(), vd.exports;
}
var Dw = Aw();
const Nw = "praxis-secret", Mw = {
  own: "secret.own.manage",
  tenant: "secret.tenant.manage"
};
function zw(n) {
  if (!n || typeof n.locale != "string" || typeof n.hasCapability != "function" || typeof n.request != "function")
    throw new TypeError("Praxis Secret host contract is invalid");
}
var v = wp();
const ns = /* @__PURE__ */ k0(v), Ut = /* @__PURE__ */ bw({
  __proto__: null,
  default: ns
}, [v]);
/**
   * table-core
   *
   * Copyright (c) TanStack
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   */
function oi(n, i) {
  return typeof n == "function" ? n(i) : n;
}
function Jt(n, i) {
  return (r) => {
    i.setState((a) => ({
      ...a,
      [n]: oi(r, a[n])
    }));
  };
}
function fs(n) {
  return n instanceof Function;
}
function jw(n) {
  return Array.isArray(n) && n.every((i) => typeof i == "number");
}
function Lw(n, i) {
  const r = [], a = (s) => {
    s.forEach((f) => {
      r.push(f);
      const d = i(f);
      d != null && d.length && a(d);
    });
  };
  return a(n), r;
}
function he(n, i, r) {
  let a = [], s;
  return (f) => {
    let d;
    r.key && r.debug && (d = Date.now());
    const p = n(f);
    if (!(p.length !== a.length || p.some((x, h) => a[h] !== x)))
      return s;
    a = p;
    let y;
    if (r.key && r.debug && (y = Date.now()), s = i(...p), r == null || r.onChange == null || r.onChange(s), r.key && r.debug && r != null && r.debug()) {
      const x = Math.round((Date.now() - d) * 100) / 100, h = Math.round((Date.now() - y) * 100) / 100, S = h / 16, C = (w, _) => {
        for (w = String(w); w.length < _; )
          w = " " + w;
        return w;
      };
      console.info(`%c⏱ ${C(h, 5)} /${C(x, 5)} ms`, `
            font-size: .6rem;
            font-weight: bold;
            color: hsl(${Math.max(0, Math.min(120 - 120 * S, 120))}deg 100% 31%);`, r == null ? void 0 : r.key);
    }
    return s;
  };
}
function ye(n, i, r, a) {
  return {
    debug: () => {
      var s;
      return (s = n == null ? void 0 : n.debugAll) != null ? s : n[i];
    },
    key: !1,
    onChange: a
  };
}
function Hw(n, i, r, a) {
  const s = () => {
    var d;
    return (d = f.getValue()) != null ? d : n.options.renderFallbackValue;
  }, f = {
    id: `${i.id}_${r.id}`,
    row: i,
    column: r,
    getValue: () => i.getValue(a),
    renderValue: s,
    getContext: he(() => [n, r, i, f], (d, p, m, y) => ({
      table: d,
      column: p,
      row: m,
      cell: y,
      getValue: y.getValue,
      renderValue: y.renderValue
    }), ye(n.options, "debugCells"))
  };
  return n._features.forEach((d) => {
    d.createCell == null || d.createCell(f, r, i, n);
  }, {}), f;
}
function Vw(n, i, r, a) {
  var s, f;
  const p = {
    ...n._getDefaultColumnDef(),
    ...i
  }, m = p.accessorKey;
  let y = (s = (f = p.id) != null ? f : m ? typeof String.prototype.replaceAll == "function" ? m.replaceAll(".", "_") : m.replace(/\./g, "_") : void 0) != null ? s : typeof p.header == "string" ? p.header : void 0, x;
  if (p.accessorFn ? x = p.accessorFn : m && (m.includes(".") ? x = (S) => {
    let C = S;
    for (const _ of m.split(".")) {
      var w;
      C = (w = C) == null ? void 0 : w[_];
    }
    return C;
  } : x = (S) => S[p.accessorKey]), !y)
    throw new Error();
  let h = {
    id: `${String(y)}`,
    accessorFn: x,
    parent: a,
    depth: r,
    columnDef: p,
    columns: [],
    getFlatColumns: he(() => [!0], () => {
      var S;
      return [h, ...(S = h.columns) == null ? void 0 : S.flatMap((C) => C.getFlatColumns())];
    }, ye(n.options, "debugColumns")),
    getLeafColumns: he(() => [n._getOrderColumnsFn()], (S) => {
      var C;
      if ((C = h.columns) != null && C.length) {
        let w = h.columns.flatMap((_) => _.getLeafColumns());
        return S(w);
      }
      return [h];
    }, ye(n.options, "debugColumns"))
  };
  for (const S of n._features)
    S.createColumn == null || S.createColumn(h, n);
  return h;
}
const Et = "debugHeaders";
function Jy(n, i, r) {
  var a;
  let f = {
    id: (a = r.id) != null ? a : i.id,
    column: i,
    index: r.index,
    isPlaceholder: !!r.isPlaceholder,
    placeholderId: r.placeholderId,
    depth: r.depth,
    subHeaders: [],
    colSpan: 0,
    rowSpan: 0,
    headerGroup: null,
    getLeafHeaders: () => {
      const d = [], p = (m) => {
        m.subHeaders && m.subHeaders.length && m.subHeaders.map(p), d.push(m);
      };
      return p(f), d;
    },
    getContext: () => ({
      table: n,
      header: f,
      column: i
    })
  };
  return n._features.forEach((d) => {
    d.createHeader == null || d.createHeader(f, n);
  }), f;
}
const Uw = {
  createTable: (n) => {
    n.getHeaderGroups = he(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.left, n.getState().columnPinning.right], (i, r, a, s) => {
      var f, d;
      const p = (f = a == null ? void 0 : a.map((h) => r.find((S) => S.id === h)).filter(Boolean)) != null ? f : [], m = (d = s == null ? void 0 : s.map((h) => r.find((S) => S.id === h)).filter(Boolean)) != null ? d : [], y = r.filter((h) => !(a != null && a.includes(h.id)) && !(s != null && s.includes(h.id)));
      return Vu(i, [...p, ...y, ...m], n);
    }, ye(n.options, Et)), n.getCenterHeaderGroups = he(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.left, n.getState().columnPinning.right], (i, r, a, s) => (r = r.filter((f) => !(a != null && a.includes(f.id)) && !(s != null && s.includes(f.id))), Vu(i, r, n, "center")), ye(n.options, Et)), n.getLeftHeaderGroups = he(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.left], (i, r, a) => {
      var s;
      const f = (s = a == null ? void 0 : a.map((d) => r.find((p) => p.id === d)).filter(Boolean)) != null ? s : [];
      return Vu(i, f, n, "left");
    }, ye(n.options, Et)), n.getRightHeaderGroups = he(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.right], (i, r, a) => {
      var s;
      const f = (s = a == null ? void 0 : a.map((d) => r.find((p) => p.id === d)).filter(Boolean)) != null ? s : [];
      return Vu(i, f, n, "right");
    }, ye(n.options, Et)), n.getFooterGroups = he(() => [n.getHeaderGroups()], (i) => [...i].reverse(), ye(n.options, Et)), n.getLeftFooterGroups = he(() => [n.getLeftHeaderGroups()], (i) => [...i].reverse(), ye(n.options, Et)), n.getCenterFooterGroups = he(() => [n.getCenterHeaderGroups()], (i) => [...i].reverse(), ye(n.options, Et)), n.getRightFooterGroups = he(() => [n.getRightHeaderGroups()], (i) => [...i].reverse(), ye(n.options, Et)), n.getFlatHeaders = he(() => [n.getHeaderGroups()], (i) => i.map((r) => r.headers).flat(), ye(n.options, Et)), n.getLeftFlatHeaders = he(() => [n.getLeftHeaderGroups()], (i) => i.map((r) => r.headers).flat(), ye(n.options, Et)), n.getCenterFlatHeaders = he(() => [n.getCenterHeaderGroups()], (i) => i.map((r) => r.headers).flat(), ye(n.options, Et)), n.getRightFlatHeaders = he(() => [n.getRightHeaderGroups()], (i) => i.map((r) => r.headers).flat(), ye(n.options, Et)), n.getCenterLeafHeaders = he(() => [n.getCenterFlatHeaders()], (i) => i.filter((r) => {
      var a;
      return !((a = r.subHeaders) != null && a.length);
    }), ye(n.options, Et)), n.getLeftLeafHeaders = he(() => [n.getLeftFlatHeaders()], (i) => i.filter((r) => {
      var a;
      return !((a = r.subHeaders) != null && a.length);
    }), ye(n.options, Et)), n.getRightLeafHeaders = he(() => [n.getRightFlatHeaders()], (i) => i.filter((r) => {
      var a;
      return !((a = r.subHeaders) != null && a.length);
    }), ye(n.options, Et)), n.getLeafHeaders = he(() => [n.getLeftHeaderGroups(), n.getCenterHeaderGroups(), n.getRightHeaderGroups()], (i, r, a) => {
      var s, f, d, p, m, y;
      return [...(s = (f = i[0]) == null ? void 0 : f.headers) != null ? s : [], ...(d = (p = r[0]) == null ? void 0 : p.headers) != null ? d : [], ...(m = (y = a[0]) == null ? void 0 : y.headers) != null ? m : []].map((x) => x.getLeafHeaders()).flat();
    }, ye(n.options, Et));
  }
};
function Vu(n, i, r, a) {
  var s, f;
  let d = 0;
  const p = function(S, C) {
    C === void 0 && (C = 1), d = Math.max(d, C), S.filter((w) => w.getIsVisible()).forEach((w) => {
      var _;
      (_ = w.columns) != null && _.length && p(w.columns, C + 1);
    }, 0);
  };
  p(n);
  let m = [];
  const y = (S, C) => {
    const w = {
      depth: C,
      id: [a, `${C}`].filter(Boolean).join("_"),
      headers: []
    }, _ = [];
    S.forEach((R) => {
      const T = [..._].reverse()[0], V = R.column.depth === w.depth;
      let H, N = !1;
      if (V && R.column.parent ? H = R.column.parent : (H = R.column, N = !0), T && (T == null ? void 0 : T.column) === H)
        T.subHeaders.push(R);
      else {
        const z = Jy(r, H, {
          id: [a, C, H.id, R == null ? void 0 : R.id].filter(Boolean).join("_"),
          isPlaceholder: N,
          placeholderId: N ? `${_.filter(($) => $.column === H).length}` : void 0,
          depth: C,
          index: _.length
        });
        z.subHeaders.push(R), _.push(z);
      }
      w.headers.push(R), R.headerGroup = w;
    }), m.push(w), C > 0 && y(_, C - 1);
  }, x = i.map((S, C) => Jy(r, S, {
    depth: d,
    index: C
  }));
  y(x, d - 1), m.reverse();
  const h = (S) => S.filter((w) => w.column.getIsVisible()).map((w) => {
    let _ = 0, R = 0, T = [0];
    w.subHeaders && w.subHeaders.length ? (T = [], h(w.subHeaders).forEach((H) => {
      let {
        colSpan: N,
        rowSpan: z
      } = H;
      _ += N, T.push(z);
    })) : _ = 1;
    const V = Math.min(...T);
    return R = R + V, w.colSpan = _, w.rowSpan = R, {
      colSpan: _,
      rowSpan: R
    };
  });
  return h((s = (f = m[0]) == null ? void 0 : f.headers) != null ? s : []), m;
}
const $w = (n, i, r, a, s, f, d) => {
  let p = {
    id: i,
    index: a,
    original: r,
    depth: s,
    parentId: d,
    _valuesCache: {},
    _uniqueValuesCache: {},
    getValue: (m) => {
      if (p._valuesCache.hasOwnProperty(m))
        return p._valuesCache[m];
      const y = n.getColumn(m);
      if (y != null && y.accessorFn)
        return p._valuesCache[m] = y.accessorFn(p.original, a), p._valuesCache[m];
    },
    getUniqueValues: (m) => {
      if (p._uniqueValuesCache.hasOwnProperty(m))
        return p._uniqueValuesCache[m];
      const y = n.getColumn(m);
      if (y != null && y.accessorFn)
        return y.columnDef.getUniqueValues ? (p._uniqueValuesCache[m] = y.columnDef.getUniqueValues(p.original, a), p._uniqueValuesCache[m]) : (p._uniqueValuesCache[m] = [p.getValue(m)], p._uniqueValuesCache[m]);
    },
    renderValue: (m) => {
      var y;
      return (y = p.getValue(m)) != null ? y : n.options.renderFallbackValue;
    },
    subRows: [],
    getLeafRows: () => Lw(p.subRows, (m) => m.subRows),
    getParentRow: () => p.parentId ? n.getRow(p.parentId, !0) : void 0,
    getParentRows: () => {
      let m = [], y = p;
      for (; ; ) {
        const x = y.getParentRow();
        if (!x) break;
        m.push(x), y = x;
      }
      return m.reverse();
    },
    getAllCells: he(() => [n.getAllLeafColumns()], (m) => m.map((y) => Hw(n, p, y, y.id)), ye(n.options, "debugRows")),
    _getAllCellsByColumnId: he(() => [p.getAllCells()], (m) => m.reduce((y, x) => (y[x.column.id] = x, y), {}), ye(n.options, "debugRows"))
  };
  for (let m = 0; m < n._features.length; m++) {
    const y = n._features[m];
    y == null || y.createRow == null || y.createRow(p, n);
  }
  return p;
}, Pw = {
  createColumn: (n, i) => {
    n._getFacetedRowModel = i.options.getFacetedRowModel && i.options.getFacetedRowModel(i, n.id), n.getFacetedRowModel = () => n._getFacetedRowModel ? n._getFacetedRowModel() : i.getPreFilteredRowModel(), n._getFacetedUniqueValues = i.options.getFacetedUniqueValues && i.options.getFacetedUniqueValues(i, n.id), n.getFacetedUniqueValues = () => n._getFacetedUniqueValues ? n._getFacetedUniqueValues() : /* @__PURE__ */ new Map(), n._getFacetedMinMaxValues = i.options.getFacetedMinMaxValues && i.options.getFacetedMinMaxValues(i, n.id), n.getFacetedMinMaxValues = () => {
      if (n._getFacetedMinMaxValues)
        return n._getFacetedMinMaxValues();
    };
  }
}, Z0 = (n, i, r) => {
  var a, s;
  const f = r == null || (a = r.toString()) == null ? void 0 : a.toLowerCase();
  return !!(!((s = n.getValue(i)) == null || (s = s.toString()) == null || (s = s.toLowerCase()) == null) && s.includes(f));
};
Z0.autoRemove = (n) => Cn(n);
const Q0 = (n, i, r) => {
  var a;
  return !!(!((a = n.getValue(i)) == null || (a = a.toString()) == null) && a.includes(r));
};
Q0.autoRemove = (n) => Cn(n);
const J0 = (n, i, r) => {
  var a;
  return ((a = n.getValue(i)) == null || (a = a.toString()) == null ? void 0 : a.toLowerCase()) === (r == null ? void 0 : r.toLowerCase());
};
J0.autoRemove = (n) => Cn(n);
const W0 = (n, i, r) => {
  var a;
  return (a = n.getValue(i)) == null ? void 0 : a.includes(r);
};
W0.autoRemove = (n) => Cn(n);
const eS = (n, i, r) => !r.some((a) => {
  var s;
  return !((s = n.getValue(i)) != null && s.includes(a));
});
eS.autoRemove = (n) => Cn(n) || !(n != null && n.length);
const tS = (n, i, r) => r.some((a) => {
  var s;
  return (s = n.getValue(i)) == null ? void 0 : s.includes(a);
});
tS.autoRemove = (n) => Cn(n) || !(n != null && n.length);
const nS = (n, i, r) => n.getValue(i) === r;
nS.autoRemove = (n) => Cn(n);
const lS = (n, i, r) => n.getValue(i) == r;
lS.autoRemove = (n) => Cn(n);
const _p = (n, i, r) => {
  let [a, s] = r;
  const f = n.getValue(i);
  return f >= a && f <= s;
};
_p.resolveFilterValue = (n) => {
  let [i, r] = n, a = typeof i != "number" ? parseFloat(i) : i, s = typeof r != "number" ? parseFloat(r) : r, f = i === null || Number.isNaN(a) ? -1 / 0 : a, d = r === null || Number.isNaN(s) ? 1 / 0 : s;
  if (f > d) {
    const p = f;
    f = d, d = p;
  }
  return [f, d];
};
_p.autoRemove = (n) => Cn(n) || Cn(n[0]) && Cn(n[1]);
const ml = {
  includesString: Z0,
  includesStringSensitive: Q0,
  equalsString: J0,
  arrIncludes: W0,
  arrIncludesAll: eS,
  arrIncludesSome: tS,
  equals: nS,
  weakEquals: lS,
  inNumberRange: _p
};
function Cn(n) {
  return n == null || n === "";
}
const Bw = {
  getDefaultColumnDef: () => ({
    filterFn: "auto"
  }),
  getInitialState: (n) => ({
    columnFilters: [],
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnFiltersChange: Jt("columnFilters", n),
    filterFromLeafRows: !1,
    maxLeafRowFilterDepth: 100
  }),
  createColumn: (n, i) => {
    n.getAutoFilterFn = () => {
      const r = i.getCoreRowModel().flatRows[0], a = r == null ? void 0 : r.getValue(n.id);
      return typeof a == "string" ? ml.includesString : typeof a == "number" ? ml.inNumberRange : typeof a == "boolean" || a !== null && typeof a == "object" ? ml.equals : Array.isArray(a) ? ml.arrIncludes : ml.weakEquals;
    }, n.getFilterFn = () => {
      var r, a;
      return fs(n.columnDef.filterFn) ? n.columnDef.filterFn : n.columnDef.filterFn === "auto" ? n.getAutoFilterFn() : (
        // @ts-ignore
        (r = (a = i.options.filterFns) == null ? void 0 : a[n.columnDef.filterFn]) != null ? r : ml[n.columnDef.filterFn]
      );
    }, n.getCanFilter = () => {
      var r, a, s;
      return ((r = n.columnDef.enableColumnFilter) != null ? r : !0) && ((a = i.options.enableColumnFilters) != null ? a : !0) && ((s = i.options.enableFilters) != null ? s : !0) && !!n.accessorFn;
    }, n.getIsFiltered = () => n.getFilterIndex() > -1, n.getFilterValue = () => {
      var r;
      return (r = i.getState().columnFilters) == null || (r = r.find((a) => a.id === n.id)) == null ? void 0 : r.value;
    }, n.getFilterIndex = () => {
      var r, a;
      return (r = (a = i.getState().columnFilters) == null ? void 0 : a.findIndex((s) => s.id === n.id)) != null ? r : -1;
    }, n.setFilterValue = (r) => {
      i.setColumnFilters((a) => {
        const s = n.getFilterFn(), f = a == null ? void 0 : a.find((x) => x.id === n.id), d = oi(r, f ? f.value : void 0);
        if (Wy(s, d, n)) {
          var p;
          return (p = a == null ? void 0 : a.filter((x) => x.id !== n.id)) != null ? p : [];
        }
        const m = {
          id: n.id,
          value: d
        };
        if (f) {
          var y;
          return (y = a == null ? void 0 : a.map((x) => x.id === n.id ? m : x)) != null ? y : [];
        }
        return a != null && a.length ? [...a, m] : [m];
      });
    };
  },
  createRow: (n, i) => {
    n.columnFilters = {}, n.columnFiltersMeta = {};
  },
  createTable: (n) => {
    n.setColumnFilters = (i) => {
      const r = n.getAllLeafColumns(), a = (s) => {
        var f;
        return (f = oi(i, s)) == null ? void 0 : f.filter((d) => {
          const p = r.find((m) => m.id === d.id);
          if (p) {
            const m = p.getFilterFn();
            if (Wy(m, d.value, p))
              return !1;
          }
          return !0;
        });
      };
      n.options.onColumnFiltersChange == null || n.options.onColumnFiltersChange(a);
    }, n.resetColumnFilters = (i) => {
      var r, a;
      n.setColumnFilters(i ? [] : (r = (a = n.initialState) == null ? void 0 : a.columnFilters) != null ? r : []);
    }, n.getPreFilteredRowModel = () => n.getCoreRowModel(), n.getFilteredRowModel = () => (!n._getFilteredRowModel && n.options.getFilteredRowModel && (n._getFilteredRowModel = n.options.getFilteredRowModel(n)), n.options.manualFiltering || !n._getFilteredRowModel ? n.getPreFilteredRowModel() : n._getFilteredRowModel());
  }
};
function Wy(n, i, r) {
  return (n && n.autoRemove ? n.autoRemove(i, r) : !1) || typeof i > "u" || typeof i == "string" && !i;
}
const Gw = (n, i, r) => r.reduce((a, s) => {
  const f = s.getValue(n);
  return a + (typeof f == "number" ? f : 0);
}, 0), Iw = (n, i, r) => {
  let a;
  return r.forEach((s) => {
    const f = s.getValue(n);
    f != null && (a > f || a === void 0 && f >= f) && (a = f);
  }), a;
}, qw = (n, i, r) => {
  let a;
  return r.forEach((s) => {
    const f = s.getValue(n);
    f != null && (a < f || a === void 0 && f >= f) && (a = f);
  }), a;
}, Fw = (n, i, r) => {
  let a, s;
  return r.forEach((f) => {
    const d = f.getValue(n);
    d != null && (a === void 0 ? d >= d && (a = s = d) : (a > d && (a = d), s < d && (s = d)));
  }), [a, s];
}, Yw = (n, i) => {
  let r = 0, a = 0;
  if (i.forEach((s) => {
    let f = s.getValue(n);
    f != null && (f = +f) >= f && (++r, a += f);
  }), r) return a / r;
}, Xw = (n, i) => {
  if (!i.length)
    return;
  const r = i.map((f) => f.getValue(n));
  if (!jw(r))
    return;
  if (r.length === 1)
    return r[0];
  const a = Math.floor(r.length / 2), s = r.sort((f, d) => f - d);
  return r.length % 2 !== 0 ? s[a] : (s[a - 1] + s[a]) / 2;
}, kw = (n, i) => Array.from(new Set(i.map((r) => r.getValue(n))).values()), Kw = (n, i) => new Set(i.map((r) => r.getValue(n))).size, Zw = (n, i) => i.length, bd = {
  sum: Gw,
  min: Iw,
  max: qw,
  extent: Fw,
  mean: Yw,
  median: Xw,
  unique: kw,
  uniqueCount: Kw,
  count: Zw
}, Qw = {
  getDefaultColumnDef: () => ({
    aggregatedCell: (n) => {
      var i, r;
      return (i = (r = n.getValue()) == null || r.toString == null ? void 0 : r.toString()) != null ? i : null;
    },
    aggregationFn: "auto"
  }),
  getInitialState: (n) => ({
    grouping: [],
    ...n
  }),
  getDefaultOptions: (n) => ({
    onGroupingChange: Jt("grouping", n),
    groupedColumnMode: "reorder"
  }),
  createColumn: (n, i) => {
    n.toggleGrouping = () => {
      i.setGrouping((r) => r != null && r.includes(n.id) ? r.filter((a) => a !== n.id) : [...r ?? [], n.id]);
    }, n.getCanGroup = () => {
      var r, a;
      return ((r = n.columnDef.enableGrouping) != null ? r : !0) && ((a = i.options.enableGrouping) != null ? a : !0) && (!!n.accessorFn || !!n.columnDef.getGroupingValue);
    }, n.getIsGrouped = () => {
      var r;
      return (r = i.getState().grouping) == null ? void 0 : r.includes(n.id);
    }, n.getGroupedIndex = () => {
      var r;
      return (r = i.getState().grouping) == null ? void 0 : r.indexOf(n.id);
    }, n.getToggleGroupingHandler = () => {
      const r = n.getCanGroup();
      return () => {
        r && n.toggleGrouping();
      };
    }, n.getAutoAggregationFn = () => {
      const r = i.getCoreRowModel().flatRows[0], a = r == null ? void 0 : r.getValue(n.id);
      if (typeof a == "number")
        return bd.sum;
      if (Object.prototype.toString.call(a) === "[object Date]")
        return bd.extent;
    }, n.getAggregationFn = () => {
      var r, a;
      if (!n)
        throw new Error();
      return fs(n.columnDef.aggregationFn) ? n.columnDef.aggregationFn : n.columnDef.aggregationFn === "auto" ? n.getAutoAggregationFn() : (r = (a = i.options.aggregationFns) == null ? void 0 : a[n.columnDef.aggregationFn]) != null ? r : bd[n.columnDef.aggregationFn];
    };
  },
  createTable: (n) => {
    n.setGrouping = (i) => n.options.onGroupingChange == null ? void 0 : n.options.onGroupingChange(i), n.resetGrouping = (i) => {
      var r, a;
      n.setGrouping(i ? [] : (r = (a = n.initialState) == null ? void 0 : a.grouping) != null ? r : []);
    }, n.getPreGroupedRowModel = () => n.getFilteredRowModel(), n.getGroupedRowModel = () => (!n._getGroupedRowModel && n.options.getGroupedRowModel && (n._getGroupedRowModel = n.options.getGroupedRowModel(n)), n.options.manualGrouping || !n._getGroupedRowModel ? n.getPreGroupedRowModel() : n._getGroupedRowModel());
  },
  createRow: (n, i) => {
    n.getIsGrouped = () => !!n.groupingColumnId, n.getGroupingValue = (r) => {
      if (n._groupingValuesCache.hasOwnProperty(r))
        return n._groupingValuesCache[r];
      const a = i.getColumn(r);
      return a != null && a.columnDef.getGroupingValue ? (n._groupingValuesCache[r] = a.columnDef.getGroupingValue(n.original), n._groupingValuesCache[r]) : n.getValue(r);
    }, n._groupingValuesCache = {};
  },
  createCell: (n, i, r, a) => {
    n.getIsGrouped = () => i.getIsGrouped() && i.id === r.groupingColumnId, n.getIsPlaceholder = () => !n.getIsGrouped() && i.getIsGrouped(), n.getIsAggregated = () => {
      var s;
      return !n.getIsGrouped() && !n.getIsPlaceholder() && !!((s = r.subRows) != null && s.length);
    };
  }
};
function Jw(n, i, r) {
  if (!(i != null && i.length) || !r)
    return n;
  const a = n.filter((f) => !i.includes(f.id));
  return r === "remove" ? a : [...i.map((f) => n.find((d) => d.id === f)).filter(Boolean), ...a];
}
const Ww = {
  getInitialState: (n) => ({
    columnOrder: [],
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnOrderChange: Jt("columnOrder", n)
  }),
  createColumn: (n, i) => {
    n.getIndex = he((r) => [ea(i, r)], (r) => r.findIndex((a) => a.id === n.id), ye(i.options, "debugColumns")), n.getIsFirstColumn = (r) => {
      var a;
      return ((a = ea(i, r)[0]) == null ? void 0 : a.id) === n.id;
    }, n.getIsLastColumn = (r) => {
      var a;
      const s = ea(i, r);
      return ((a = s[s.length - 1]) == null ? void 0 : a.id) === n.id;
    };
  },
  createTable: (n) => {
    n.setColumnOrder = (i) => n.options.onColumnOrderChange == null ? void 0 : n.options.onColumnOrderChange(i), n.resetColumnOrder = (i) => {
      var r;
      n.setColumnOrder(i ? [] : (r = n.initialState.columnOrder) != null ? r : []);
    }, n._getOrderColumnsFn = he(() => [n.getState().columnOrder, n.getState().grouping, n.options.groupedColumnMode], (i, r, a) => (s) => {
      let f = [];
      if (!(i != null && i.length))
        f = s;
      else {
        const d = [...i], p = [...s];
        for (; p.length && d.length; ) {
          const m = d.shift(), y = p.findIndex((x) => x.id === m);
          y > -1 && f.push(p.splice(y, 1)[0]);
        }
        f = [...f, ...p];
      }
      return Jw(f, r, a);
    }, ye(n.options, "debugTable"));
  }
}, Cd = () => ({
  left: [],
  right: []
}), e_ = {
  getInitialState: (n) => ({
    columnPinning: Cd(),
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnPinningChange: Jt("columnPinning", n)
  }),
  createColumn: (n, i) => {
    n.pin = (r) => {
      const a = n.getLeafColumns().map((s) => s.id).filter(Boolean);
      i.setColumnPinning((s) => {
        var f, d;
        if (r === "right") {
          var p, m;
          return {
            left: ((p = s == null ? void 0 : s.left) != null ? p : []).filter((h) => !(a != null && a.includes(h))),
            right: [...((m = s == null ? void 0 : s.right) != null ? m : []).filter((h) => !(a != null && a.includes(h))), ...a]
          };
        }
        if (r === "left") {
          var y, x;
          return {
            left: [...((y = s == null ? void 0 : s.left) != null ? y : []).filter((h) => !(a != null && a.includes(h))), ...a],
            right: ((x = s == null ? void 0 : s.right) != null ? x : []).filter((h) => !(a != null && a.includes(h)))
          };
        }
        return {
          left: ((f = s == null ? void 0 : s.left) != null ? f : []).filter((h) => !(a != null && a.includes(h))),
          right: ((d = s == null ? void 0 : s.right) != null ? d : []).filter((h) => !(a != null && a.includes(h)))
        };
      });
    }, n.getCanPin = () => n.getLeafColumns().some((a) => {
      var s, f, d;
      return ((s = a.columnDef.enablePinning) != null ? s : !0) && ((f = (d = i.options.enableColumnPinning) != null ? d : i.options.enablePinning) != null ? f : !0);
    }), n.getIsPinned = () => {
      const r = n.getLeafColumns().map((p) => p.id), {
        left: a,
        right: s
      } = i.getState().columnPinning, f = r.some((p) => a == null ? void 0 : a.includes(p)), d = r.some((p) => s == null ? void 0 : s.includes(p));
      return f ? "left" : d ? "right" : !1;
    }, n.getPinnedIndex = () => {
      var r, a;
      const s = n.getIsPinned();
      return s ? (r = (a = i.getState().columnPinning) == null || (a = a[s]) == null ? void 0 : a.indexOf(n.id)) != null ? r : -1 : 0;
    };
  },
  createRow: (n, i) => {
    n.getCenterVisibleCells = he(() => [n._getAllVisibleCells(), i.getState().columnPinning.left, i.getState().columnPinning.right], (r, a, s) => {
      const f = [...a ?? [], ...s ?? []];
      return r.filter((d) => !f.includes(d.column.id));
    }, ye(i.options, "debugRows")), n.getLeftVisibleCells = he(() => [n._getAllVisibleCells(), i.getState().columnPinning.left], (r, a) => (a ?? []).map((f) => r.find((d) => d.column.id === f)).filter(Boolean).map((f) => ({
      ...f,
      position: "left"
    })), ye(i.options, "debugRows")), n.getRightVisibleCells = he(() => [n._getAllVisibleCells(), i.getState().columnPinning.right], (r, a) => (a ?? []).map((f) => r.find((d) => d.column.id === f)).filter(Boolean).map((f) => ({
      ...f,
      position: "right"
    })), ye(i.options, "debugRows"));
  },
  createTable: (n) => {
    n.setColumnPinning = (i) => n.options.onColumnPinningChange == null ? void 0 : n.options.onColumnPinningChange(i), n.resetColumnPinning = (i) => {
      var r, a;
      return n.setColumnPinning(i ? Cd() : (r = (a = n.initialState) == null ? void 0 : a.columnPinning) != null ? r : Cd());
    }, n.getIsSomeColumnsPinned = (i) => {
      var r;
      const a = n.getState().columnPinning;
      if (!i) {
        var s, f;
        return !!((s = a.left) != null && s.length || (f = a.right) != null && f.length);
      }
      return !!((r = a[i]) != null && r.length);
    }, n.getLeftLeafColumns = he(() => [n.getAllLeafColumns(), n.getState().columnPinning.left], (i, r) => (r ?? []).map((a) => i.find((s) => s.id === a)).filter(Boolean), ye(n.options, "debugColumns")), n.getRightLeafColumns = he(() => [n.getAllLeafColumns(), n.getState().columnPinning.right], (i, r) => (r ?? []).map((a) => i.find((s) => s.id === a)).filter(Boolean), ye(n.options, "debugColumns")), n.getCenterLeafColumns = he(() => [n.getAllLeafColumns(), n.getState().columnPinning.left, n.getState().columnPinning.right], (i, r, a) => {
      const s = [...r ?? [], ...a ?? []];
      return i.filter((f) => !s.includes(f.id));
    }, ye(n.options, "debugColumns"));
  }
};
function t_(n) {
  return n || (typeof document < "u" ? document : null);
}
const Uu = {
  size: 150,
  minSize: 20,
  maxSize: Number.MAX_SAFE_INTEGER
}, Ed = () => ({
  startOffset: null,
  startSize: null,
  deltaOffset: null,
  deltaPercentage: null,
  isResizingColumn: !1,
  columnSizingStart: []
}), n_ = {
  getDefaultColumnDef: () => Uu,
  getInitialState: (n) => ({
    columnSizing: {},
    columnSizingInfo: Ed(),
    ...n
  }),
  getDefaultOptions: (n) => ({
    columnResizeMode: "onEnd",
    columnResizeDirection: "ltr",
    onColumnSizingChange: Jt("columnSizing", n),
    onColumnSizingInfoChange: Jt("columnSizingInfo", n)
  }),
  createColumn: (n, i) => {
    n.getSize = () => {
      var r, a, s;
      const f = i.getState().columnSizing[n.id];
      return Math.min(Math.max((r = n.columnDef.minSize) != null ? r : Uu.minSize, (a = f ?? n.columnDef.size) != null ? a : Uu.size), (s = n.columnDef.maxSize) != null ? s : Uu.maxSize);
    }, n.getStart = he((r) => [r, ea(i, r), i.getState().columnSizing], (r, a) => a.slice(0, n.getIndex(r)).reduce((s, f) => s + f.getSize(), 0), ye(i.options, "debugColumns")), n.getAfter = he((r) => [r, ea(i, r), i.getState().columnSizing], (r, a) => a.slice(n.getIndex(r) + 1).reduce((s, f) => s + f.getSize(), 0), ye(i.options, "debugColumns")), n.resetSize = () => {
      i.setColumnSizing((r) => {
        let {
          [n.id]: a,
          ...s
        } = r;
        return s;
      });
    }, n.getCanResize = () => {
      var r, a;
      return ((r = n.columnDef.enableResizing) != null ? r : !0) && ((a = i.options.enableColumnResizing) != null ? a : !0);
    }, n.getIsResizing = () => i.getState().columnSizingInfo.isResizingColumn === n.id;
  },
  createHeader: (n, i) => {
    n.getSize = () => {
      let r = 0;
      const a = (s) => {
        if (s.subHeaders.length)
          s.subHeaders.forEach(a);
        else {
          var f;
          r += (f = s.column.getSize()) != null ? f : 0;
        }
      };
      return a(n), r;
    }, n.getStart = () => {
      if (n.index > 0) {
        const r = n.headerGroup.headers[n.index - 1];
        return r.getStart() + r.getSize();
      }
      return 0;
    }, n.getResizeHandler = (r) => {
      const a = i.getColumn(n.column.id), s = a == null ? void 0 : a.getCanResize();
      return (f) => {
        if (!a || !s || (f.persist == null || f.persist(), wd(f) && f.touches && f.touches.length > 1))
          return;
        const d = n.getSize(), p = n ? n.getLeafHeaders().map((T) => [T.column.id, T.column.getSize()]) : [[a.id, a.getSize()]], m = wd(f) ? Math.round(f.touches[0].clientX) : f.clientX, y = {}, x = (T, V) => {
          typeof V == "number" && (i.setColumnSizingInfo((H) => {
            var N, z;
            const $ = i.options.columnResizeDirection === "rtl" ? -1 : 1, U = (V - ((N = H == null ? void 0 : H.startOffset) != null ? N : 0)) * $, F = Math.max(U / ((z = H == null ? void 0 : H.startSize) != null ? z : 0), -0.999999);
            return H.columnSizingStart.forEach((Z) => {
              let [W, ue] = Z;
              y[W] = Math.round(Math.max(ue + ue * F, 0) * 100) / 100;
            }), {
              ...H,
              deltaOffset: U,
              deltaPercentage: F
            };
          }), (i.options.columnResizeMode === "onChange" || T === "end") && i.setColumnSizing((H) => ({
            ...H,
            ...y
          })));
        }, h = (T) => x("move", T), S = (T) => {
          x("end", T), i.setColumnSizingInfo((V) => ({
            ...V,
            isResizingColumn: !1,
            startOffset: null,
            startSize: null,
            deltaOffset: null,
            deltaPercentage: null,
            columnSizingStart: []
          }));
        }, C = t_(r), w = {
          moveHandler: (T) => h(T.clientX),
          upHandler: (T) => {
            C == null || C.removeEventListener("mousemove", w.moveHandler), C == null || C.removeEventListener("mouseup", w.upHandler), S(T.clientX);
          }
        }, _ = {
          moveHandler: (T) => (T.cancelable && (T.preventDefault(), T.stopPropagation()), h(T.touches[0].clientX), !1),
          upHandler: (T) => {
            var V;
            C == null || C.removeEventListener("touchmove", _.moveHandler), C == null || C.removeEventListener("touchend", _.upHandler), T.cancelable && (T.preventDefault(), T.stopPropagation()), S((V = T.touches[0]) == null ? void 0 : V.clientX);
          }
        }, R = l_() ? {
          passive: !1
        } : !1;
        wd(f) ? (C == null || C.addEventListener("touchmove", _.moveHandler, R), C == null || C.addEventListener("touchend", _.upHandler, R)) : (C == null || C.addEventListener("mousemove", w.moveHandler, R), C == null || C.addEventListener("mouseup", w.upHandler, R)), i.setColumnSizingInfo((T) => ({
          ...T,
          startOffset: m,
          startSize: d,
          deltaOffset: 0,
          deltaPercentage: 0,
          columnSizingStart: p,
          isResizingColumn: a.id
        }));
      };
    };
  },
  createTable: (n) => {
    n.setColumnSizing = (i) => n.options.onColumnSizingChange == null ? void 0 : n.options.onColumnSizingChange(i), n.setColumnSizingInfo = (i) => n.options.onColumnSizingInfoChange == null ? void 0 : n.options.onColumnSizingInfoChange(i), n.resetColumnSizing = (i) => {
      var r;
      n.setColumnSizing(i ? {} : (r = n.initialState.columnSizing) != null ? r : {});
    }, n.resetHeaderSizeInfo = (i) => {
      var r;
      n.setColumnSizingInfo(i ? Ed() : (r = n.initialState.columnSizingInfo) != null ? r : Ed());
    }, n.getTotalSize = () => {
      var i, r;
      return (i = (r = n.getHeaderGroups()[0]) == null ? void 0 : r.headers.reduce((a, s) => a + s.getSize(), 0)) != null ? i : 0;
    }, n.getLeftTotalSize = () => {
      var i, r;
      return (i = (r = n.getLeftHeaderGroups()[0]) == null ? void 0 : r.headers.reduce((a, s) => a + s.getSize(), 0)) != null ? i : 0;
    }, n.getCenterTotalSize = () => {
      var i, r;
      return (i = (r = n.getCenterHeaderGroups()[0]) == null ? void 0 : r.headers.reduce((a, s) => a + s.getSize(), 0)) != null ? i : 0;
    }, n.getRightTotalSize = () => {
      var i, r;
      return (i = (r = n.getRightHeaderGroups()[0]) == null ? void 0 : r.headers.reduce((a, s) => a + s.getSize(), 0)) != null ? i : 0;
    };
  }
};
let $u = null;
function l_() {
  if (typeof $u == "boolean") return $u;
  let n = !1;
  try {
    const i = {
      get passive() {
        return n = !0, !1;
      }
    }, r = () => {
    };
    window.addEventListener("test", r, i), window.removeEventListener("test", r);
  } catch {
    n = !1;
  }
  return $u = n, $u;
}
function wd(n) {
  return n.type === "touchstart";
}
const i_ = {
  getInitialState: (n) => ({
    columnVisibility: {},
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnVisibilityChange: Jt("columnVisibility", n)
  }),
  createColumn: (n, i) => {
    n.toggleVisibility = (r) => {
      n.getCanHide() && i.setColumnVisibility((a) => ({
        ...a,
        [n.id]: r ?? !n.getIsVisible()
      }));
    }, n.getIsVisible = () => {
      var r, a;
      const s = n.columns;
      return (r = s.length ? s.some((f) => f.getIsVisible()) : (a = i.getState().columnVisibility) == null ? void 0 : a[n.id]) != null ? r : !0;
    }, n.getCanHide = () => {
      var r, a;
      return ((r = n.columnDef.enableHiding) != null ? r : !0) && ((a = i.options.enableHiding) != null ? a : !0);
    }, n.getToggleVisibilityHandler = () => (r) => {
      n.toggleVisibility == null || n.toggleVisibility(r.target.checked);
    };
  },
  createRow: (n, i) => {
    n._getAllVisibleCells = he(() => [n.getAllCells(), i.getState().columnVisibility], (r) => r.filter((a) => a.column.getIsVisible()), ye(i.options, "debugRows")), n.getVisibleCells = he(() => [n.getLeftVisibleCells(), n.getCenterVisibleCells(), n.getRightVisibleCells()], (r, a, s) => [...r, ...a, ...s], ye(i.options, "debugRows"));
  },
  createTable: (n) => {
    const i = (r, a) => he(() => [a(), a().filter((s) => s.getIsVisible()).map((s) => s.id).join("_")], (s) => s.filter((f) => f.getIsVisible == null ? void 0 : f.getIsVisible()), ye(n.options, "debugColumns"));
    n.getVisibleFlatColumns = i("getVisibleFlatColumns", () => n.getAllFlatColumns()), n.getVisibleLeafColumns = i("getVisibleLeafColumns", () => n.getAllLeafColumns()), n.getLeftVisibleLeafColumns = i("getLeftVisibleLeafColumns", () => n.getLeftLeafColumns()), n.getRightVisibleLeafColumns = i("getRightVisibleLeafColumns", () => n.getRightLeafColumns()), n.getCenterVisibleLeafColumns = i("getCenterVisibleLeafColumns", () => n.getCenterLeafColumns()), n.setColumnVisibility = (r) => n.options.onColumnVisibilityChange == null ? void 0 : n.options.onColumnVisibilityChange(r), n.resetColumnVisibility = (r) => {
      var a;
      n.setColumnVisibility(r ? {} : (a = n.initialState.columnVisibility) != null ? a : {});
    }, n.toggleAllColumnsVisible = (r) => {
      var a;
      r = (a = r) != null ? a : !n.getIsAllColumnsVisible(), n.setColumnVisibility(n.getAllLeafColumns().reduce((s, f) => ({
        ...s,
        [f.id]: r || !(f.getCanHide != null && f.getCanHide())
      }), {}));
    }, n.getIsAllColumnsVisible = () => !n.getAllLeafColumns().some((r) => !(r.getIsVisible != null && r.getIsVisible())), n.getIsSomeColumnsVisible = () => n.getAllLeafColumns().some((r) => r.getIsVisible == null ? void 0 : r.getIsVisible()), n.getToggleAllColumnsVisibilityHandler = () => (r) => {
      var a;
      n.toggleAllColumnsVisible((a = r.target) == null ? void 0 : a.checked);
    };
  }
};
function ea(n, i) {
  return i ? i === "center" ? n.getCenterVisibleLeafColumns() : i === "left" ? n.getLeftVisibleLeafColumns() : n.getRightVisibleLeafColumns() : n.getVisibleLeafColumns();
}
const o_ = {
  createTable: (n) => {
    n._getGlobalFacetedRowModel = n.options.getFacetedRowModel && n.options.getFacetedRowModel(n, "__global__"), n.getGlobalFacetedRowModel = () => n.options.manualFiltering || !n._getGlobalFacetedRowModel ? n.getPreFilteredRowModel() : n._getGlobalFacetedRowModel(), n._getGlobalFacetedUniqueValues = n.options.getFacetedUniqueValues && n.options.getFacetedUniqueValues(n, "__global__"), n.getGlobalFacetedUniqueValues = () => n._getGlobalFacetedUniqueValues ? n._getGlobalFacetedUniqueValues() : /* @__PURE__ */ new Map(), n._getGlobalFacetedMinMaxValues = n.options.getFacetedMinMaxValues && n.options.getFacetedMinMaxValues(n, "__global__"), n.getGlobalFacetedMinMaxValues = () => {
      if (n._getGlobalFacetedMinMaxValues)
        return n._getGlobalFacetedMinMaxValues();
    };
  }
}, r_ = {
  getInitialState: (n) => ({
    globalFilter: void 0,
    ...n
  }),
  getDefaultOptions: (n) => ({
    onGlobalFilterChange: Jt("globalFilter", n),
    globalFilterFn: "auto",
    getColumnCanGlobalFilter: (i) => {
      var r;
      const a = (r = n.getCoreRowModel().flatRows[0]) == null || (r = r._getAllCellsByColumnId()[i.id]) == null ? void 0 : r.getValue();
      return typeof a == "string" || typeof a == "number";
    }
  }),
  createColumn: (n, i) => {
    n.getCanGlobalFilter = () => {
      var r, a, s, f;
      return ((r = n.columnDef.enableGlobalFilter) != null ? r : !0) && ((a = i.options.enableGlobalFilter) != null ? a : !0) && ((s = i.options.enableFilters) != null ? s : !0) && ((f = i.options.getColumnCanGlobalFilter == null ? void 0 : i.options.getColumnCanGlobalFilter(n)) != null ? f : !0) && !!n.accessorFn;
    };
  },
  createTable: (n) => {
    n.getGlobalAutoFilterFn = () => ml.includesString, n.getGlobalFilterFn = () => {
      var i, r;
      const {
        globalFilterFn: a
      } = n.options;
      return fs(a) ? a : a === "auto" ? n.getGlobalAutoFilterFn() : (i = (r = n.options.filterFns) == null ? void 0 : r[a]) != null ? i : ml[a];
    }, n.setGlobalFilter = (i) => {
      n.options.onGlobalFilterChange == null || n.options.onGlobalFilterChange(i);
    }, n.resetGlobalFilter = (i) => {
      n.setGlobalFilter(i ? void 0 : n.initialState.globalFilter);
    };
  }
}, a_ = {
  getInitialState: (n) => ({
    expanded: {},
    ...n
  }),
  getDefaultOptions: (n) => ({
    onExpandedChange: Jt("expanded", n),
    paginateExpandedRows: !0
  }),
  createTable: (n) => {
    let i = !1, r = !1;
    n._autoResetExpanded = () => {
      var a, s;
      if (!i) {
        n._queue(() => {
          i = !0;
        });
        return;
      }
      if ((a = (s = n.options.autoResetAll) != null ? s : n.options.autoResetExpanded) != null ? a : !n.options.manualExpanding) {
        if (r) return;
        r = !0, n._queue(() => {
          n.resetExpanded(), r = !1;
        });
      }
    }, n.setExpanded = (a) => n.options.onExpandedChange == null ? void 0 : n.options.onExpandedChange(a), n.toggleAllRowsExpanded = (a) => {
      a ?? !n.getIsAllRowsExpanded() ? n.setExpanded(!0) : n.setExpanded({});
    }, n.resetExpanded = (a) => {
      var s, f;
      n.setExpanded(a ? {} : (s = (f = n.initialState) == null ? void 0 : f.expanded) != null ? s : {});
    }, n.getCanSomeRowsExpand = () => n.getPrePaginationRowModel().flatRows.some((a) => a.getCanExpand()), n.getToggleAllRowsExpandedHandler = () => (a) => {
      a.persist == null || a.persist(), n.toggleAllRowsExpanded();
    }, n.getIsSomeRowsExpanded = () => {
      const a = n.getState().expanded;
      return a === !0 || Object.values(a).some(Boolean);
    }, n.getIsAllRowsExpanded = () => {
      const a = n.getState().expanded;
      return typeof a == "boolean" ? a === !0 : !(!Object.keys(a).length || n.getRowModel().flatRows.some((s) => !s.getIsExpanded()));
    }, n.getExpandedDepth = () => {
      let a = 0;
      return (n.getState().expanded === !0 ? Object.keys(n.getRowModel().rowsById) : Object.keys(n.getState().expanded)).forEach((f) => {
        const d = f.split(".");
        a = Math.max(a, d.length);
      }), a;
    }, n.getPreExpandedRowModel = () => n.getSortedRowModel(), n.getExpandedRowModel = () => (!n._getExpandedRowModel && n.options.getExpandedRowModel && (n._getExpandedRowModel = n.options.getExpandedRowModel(n)), n.options.manualExpanding || !n._getExpandedRowModel ? n.getPreExpandedRowModel() : n._getExpandedRowModel());
  },
  createRow: (n, i) => {
    n.toggleExpanded = (r) => {
      i.setExpanded((a) => {
        var s;
        const f = a === !0 ? !0 : !!(a != null && a[n.id]);
        let d = {};
        if (a === !0 ? Object.keys(i.getRowModel().rowsById).forEach((p) => {
          d[p] = !0;
        }) : d = a, r = (s = r) != null ? s : !f, !f && r)
          return {
            ...d,
            [n.id]: !0
          };
        if (f && !r) {
          const {
            [n.id]: p,
            ...m
          } = d;
          return m;
        }
        return a;
      });
    }, n.getIsExpanded = () => {
      var r;
      const a = i.getState().expanded;
      return !!((r = i.options.getIsRowExpanded == null ? void 0 : i.options.getIsRowExpanded(n)) != null ? r : a === !0 || a != null && a[n.id]);
    }, n.getCanExpand = () => {
      var r, a, s;
      return (r = i.options.getRowCanExpand == null ? void 0 : i.options.getRowCanExpand(n)) != null ? r : ((a = i.options.enableExpanding) != null ? a : !0) && !!((s = n.subRows) != null && s.length);
    }, n.getIsAllParentsExpanded = () => {
      let r = !0, a = n;
      for (; r && a.parentId; )
        a = i.getRow(a.parentId, !0), r = a.getIsExpanded();
      return r;
    }, n.getToggleExpandedHandler = () => {
      const r = n.getCanExpand();
      return () => {
        r && n.toggleExpanded();
      };
    };
  }
}, Xd = 0, kd = 10, _d = () => ({
  pageIndex: Xd,
  pageSize: kd
}), u_ = {
  getInitialState: (n) => ({
    ...n,
    pagination: {
      ..._d(),
      ...n == null ? void 0 : n.pagination
    }
  }),
  getDefaultOptions: (n) => ({
    onPaginationChange: Jt("pagination", n)
  }),
  createTable: (n) => {
    let i = !1, r = !1;
    n._autoResetPageIndex = () => {
      var a, s;
      if (!i) {
        n._queue(() => {
          i = !0;
        });
        return;
      }
      if ((a = (s = n.options.autoResetAll) != null ? s : n.options.autoResetPageIndex) != null ? a : !n.options.manualPagination) {
        if (r) return;
        r = !0, n._queue(() => {
          n.resetPageIndex(), r = !1;
        });
      }
    }, n.setPagination = (a) => {
      const s = (f) => oi(a, f);
      return n.options.onPaginationChange == null ? void 0 : n.options.onPaginationChange(s);
    }, n.resetPagination = (a) => {
      var s;
      n.setPagination(a ? _d() : (s = n.initialState.pagination) != null ? s : _d());
    }, n.setPageIndex = (a) => {
      n.setPagination((s) => {
        let f = oi(a, s.pageIndex);
        const d = typeof n.options.pageCount > "u" || n.options.pageCount === -1 ? Number.MAX_SAFE_INTEGER : n.options.pageCount - 1;
        return f = Math.max(0, Math.min(f, d)), {
          ...s,
          pageIndex: f
        };
      });
    }, n.resetPageIndex = (a) => {
      var s, f;
      n.setPageIndex(a ? Xd : (s = (f = n.initialState) == null || (f = f.pagination) == null ? void 0 : f.pageIndex) != null ? s : Xd);
    }, n.resetPageSize = (a) => {
      var s, f;
      n.setPageSize(a ? kd : (s = (f = n.initialState) == null || (f = f.pagination) == null ? void 0 : f.pageSize) != null ? s : kd);
    }, n.setPageSize = (a) => {
      n.setPagination((s) => {
        const f = Math.max(1, oi(a, s.pageSize)), d = s.pageSize * s.pageIndex, p = Math.floor(d / f);
        return {
          ...s,
          pageIndex: p,
          pageSize: f
        };
      });
    }, n.setPageCount = (a) => n.setPagination((s) => {
      var f;
      let d = oi(a, (f = n.options.pageCount) != null ? f : -1);
      return typeof d == "number" && (d = Math.max(-1, d)), {
        ...s,
        pageCount: d
      };
    }), n.getPageOptions = he(() => [n.getPageCount()], (a) => {
      let s = [];
      return a && a > 0 && (s = [...new Array(a)].fill(null).map((f, d) => d)), s;
    }, ye(n.options, "debugTable")), n.getCanPreviousPage = () => n.getState().pagination.pageIndex > 0, n.getCanNextPage = () => {
      const {
        pageIndex: a
      } = n.getState().pagination, s = n.getPageCount();
      return s === -1 ? !0 : s === 0 ? !1 : a < s - 1;
    }, n.previousPage = () => n.setPageIndex((a) => a - 1), n.nextPage = () => n.setPageIndex((a) => a + 1), n.firstPage = () => n.setPageIndex(0), n.lastPage = () => n.setPageIndex(n.getPageCount() - 1), n.getPrePaginationRowModel = () => n.getExpandedRowModel(), n.getPaginationRowModel = () => (!n._getPaginationRowModel && n.options.getPaginationRowModel && (n._getPaginationRowModel = n.options.getPaginationRowModel(n)), n.options.manualPagination || !n._getPaginationRowModel ? n.getPrePaginationRowModel() : n._getPaginationRowModel()), n.getPageCount = () => {
      var a;
      return (a = n.options.pageCount) != null ? a : Math.ceil(n.getRowCount() / n.getState().pagination.pageSize);
    }, n.getRowCount = () => {
      var a;
      return (a = n.options.rowCount) != null ? a : n.getPrePaginationRowModel().rows.length;
    };
  }
}, Rd = () => ({
  top: [],
  bottom: []
}), s_ = {
  getInitialState: (n) => ({
    rowPinning: Rd(),
    ...n
  }),
  getDefaultOptions: (n) => ({
    onRowPinningChange: Jt("rowPinning", n)
  }),
  createRow: (n, i) => {
    n.pin = (r, a, s) => {
      const f = a ? n.getLeafRows().map((m) => {
        let {
          id: y
        } = m;
        return y;
      }) : [], d = s ? n.getParentRows().map((m) => {
        let {
          id: y
        } = m;
        return y;
      }) : [], p = /* @__PURE__ */ new Set([...d, n.id, ...f]);
      i.setRowPinning((m) => {
        var y, x;
        if (r === "bottom") {
          var h, S;
          return {
            top: ((h = m == null ? void 0 : m.top) != null ? h : []).filter((_) => !(p != null && p.has(_))),
            bottom: [...((S = m == null ? void 0 : m.bottom) != null ? S : []).filter((_) => !(p != null && p.has(_))), ...Array.from(p)]
          };
        }
        if (r === "top") {
          var C, w;
          return {
            top: [...((C = m == null ? void 0 : m.top) != null ? C : []).filter((_) => !(p != null && p.has(_))), ...Array.from(p)],
            bottom: ((w = m == null ? void 0 : m.bottom) != null ? w : []).filter((_) => !(p != null && p.has(_)))
          };
        }
        return {
          top: ((y = m == null ? void 0 : m.top) != null ? y : []).filter((_) => !(p != null && p.has(_))),
          bottom: ((x = m == null ? void 0 : m.bottom) != null ? x : []).filter((_) => !(p != null && p.has(_)))
        };
      });
    }, n.getCanPin = () => {
      var r;
      const {
        enableRowPinning: a,
        enablePinning: s
      } = i.options;
      return typeof a == "function" ? a(n) : (r = a ?? s) != null ? r : !0;
    }, n.getIsPinned = () => {
      const r = [n.id], {
        top: a,
        bottom: s
      } = i.getState().rowPinning, f = r.some((p) => a == null ? void 0 : a.includes(p)), d = r.some((p) => s == null ? void 0 : s.includes(p));
      return f ? "top" : d ? "bottom" : !1;
    }, n.getPinnedIndex = () => {
      var r, a;
      const s = n.getIsPinned();
      if (!s) return -1;
      const f = (r = s === "top" ? i.getTopRows() : i.getBottomRows()) == null ? void 0 : r.map((d) => {
        let {
          id: p
        } = d;
        return p;
      });
      return (a = f == null ? void 0 : f.indexOf(n.id)) != null ? a : -1;
    };
  },
  createTable: (n) => {
    n.setRowPinning = (i) => n.options.onRowPinningChange == null ? void 0 : n.options.onRowPinningChange(i), n.resetRowPinning = (i) => {
      var r, a;
      return n.setRowPinning(i ? Rd() : (r = (a = n.initialState) == null ? void 0 : a.rowPinning) != null ? r : Rd());
    }, n.getIsSomeRowsPinned = (i) => {
      var r;
      const a = n.getState().rowPinning;
      if (!i) {
        var s, f;
        return !!((s = a.top) != null && s.length || (f = a.bottom) != null && f.length);
      }
      return !!((r = a[i]) != null && r.length);
    }, n._getPinnedRows = (i, r, a) => {
      var s;
      return ((s = n.options.keepPinnedRows) == null || s ? (
        //get all rows that are pinned even if they would not be otherwise visible
        //account for expanded parent rows, but not pagination or filtering
        (r ?? []).map((d) => {
          const p = n.getRow(d, !0);
          return p.getIsAllParentsExpanded() ? p : null;
        })
      ) : (
        //else get only visible rows that are pinned
        (r ?? []).map((d) => i.find((p) => p.id === d))
      )).filter(Boolean).map((d) => ({
        ...d,
        position: a
      }));
    }, n.getTopRows = he(() => [n.getRowModel().rows, n.getState().rowPinning.top], (i, r) => n._getPinnedRows(i, r, "top"), ye(n.options, "debugRows")), n.getBottomRows = he(() => [n.getRowModel().rows, n.getState().rowPinning.bottom], (i, r) => n._getPinnedRows(i, r, "bottom"), ye(n.options, "debugRows")), n.getCenterRows = he(() => [n.getRowModel().rows, n.getState().rowPinning.top, n.getState().rowPinning.bottom], (i, r, a) => {
      const s = /* @__PURE__ */ new Set([...r ?? [], ...a ?? []]);
      return i.filter((f) => !s.has(f.id));
    }, ye(n.options, "debugRows"));
  }
}, c_ = {
  getInitialState: (n) => ({
    rowSelection: {},
    ...n
  }),
  getDefaultOptions: (n) => ({
    onRowSelectionChange: Jt("rowSelection", n),
    enableRowSelection: !0,
    enableMultiRowSelection: !0,
    enableSubRowSelection: !0
    // enableGroupingRowSelection: false,
    // isAdditiveSelectEvent: (e: unknown) => !!e.metaKey,
    // isInclusiveSelectEvent: (e: unknown) => !!e.shiftKey,
  }),
  createTable: (n) => {
    n.setRowSelection = (i) => n.options.onRowSelectionChange == null ? void 0 : n.options.onRowSelectionChange(i), n.resetRowSelection = (i) => {
      var r;
      return n.setRowSelection(i ? {} : (r = n.initialState.rowSelection) != null ? r : {});
    }, n.toggleAllRowsSelected = (i) => {
      n.setRowSelection((r) => {
        i = typeof i < "u" ? i : !n.getIsAllRowsSelected();
        const a = {
          ...r
        }, s = n.getPreGroupedRowModel().flatRows;
        return i ? s.forEach((f) => {
          f.getCanSelect() && (a[f.id] = !0);
        }) : s.forEach((f) => {
          delete a[f.id];
        }), a;
      });
    }, n.toggleAllPageRowsSelected = (i) => n.setRowSelection((r) => {
      const a = typeof i < "u" ? i : !n.getIsAllPageRowsSelected(), s = {
        ...r
      };
      return n.getRowModel().rows.forEach((f) => {
        Kd(s, f.id, a, !0, n);
      }), s;
    }), n.getPreSelectedRowModel = () => n.getCoreRowModel(), n.getSelectedRowModel = he(() => [n.getState().rowSelection, n.getCoreRowModel()], (i, r) => Object.keys(i).length ? Td(n, r) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, ye(n.options, "debugTable")), n.getFilteredSelectedRowModel = he(() => [n.getState().rowSelection, n.getFilteredRowModel()], (i, r) => Object.keys(i).length ? Td(n, r) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, ye(n.options, "debugTable")), n.getGroupedSelectedRowModel = he(() => [n.getState().rowSelection, n.getSortedRowModel()], (i, r) => Object.keys(i).length ? Td(n, r) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, ye(n.options, "debugTable")), n.getIsAllRowsSelected = () => {
      const i = n.getFilteredRowModel().flatRows, {
        rowSelection: r
      } = n.getState();
      let a = !!(i.length && Object.keys(r).length);
      return a && i.some((s) => s.getCanSelect() && !r[s.id]) && (a = !1), a;
    }, n.getIsAllPageRowsSelected = () => {
      const i = n.getPaginationRowModel().flatRows.filter((s) => s.getCanSelect()), {
        rowSelection: r
      } = n.getState();
      let a = !!i.length;
      return a && i.some((s) => !r[s.id]) && (a = !1), a;
    }, n.getIsSomeRowsSelected = () => {
      var i;
      const r = Object.keys((i = n.getState().rowSelection) != null ? i : {}).length;
      return r > 0 && r < n.getFilteredRowModel().flatRows.length;
    }, n.getIsSomePageRowsSelected = () => {
      const i = n.getPaginationRowModel().flatRows;
      return n.getIsAllPageRowsSelected() ? !1 : i.filter((r) => r.getCanSelect()).some((r) => r.getIsSelected() || r.getIsSomeSelected());
    }, n.getToggleAllRowsSelectedHandler = () => (i) => {
      n.toggleAllRowsSelected(i.target.checked);
    }, n.getToggleAllPageRowsSelectedHandler = () => (i) => {
      n.toggleAllPageRowsSelected(i.target.checked);
    };
  },
  createRow: (n, i) => {
    n.toggleSelected = (r, a) => {
      const s = n.getIsSelected();
      i.setRowSelection((f) => {
        var d;
        if (r = typeof r < "u" ? r : !s, n.getCanSelect() && s === r)
          return f;
        const p = {
          ...f
        };
        return Kd(p, n.id, r, (d = a == null ? void 0 : a.selectChildren) != null ? d : !0, i), p;
      });
    }, n.getIsSelected = () => {
      const {
        rowSelection: r
      } = i.getState();
      return Rp(n, r);
    }, n.getIsSomeSelected = () => {
      const {
        rowSelection: r
      } = i.getState();
      return Zd(n, r) === "some";
    }, n.getIsAllSubRowsSelected = () => {
      const {
        rowSelection: r
      } = i.getState();
      return Zd(n, r) === "all";
    }, n.getCanSelect = () => {
      var r;
      return typeof i.options.enableRowSelection == "function" ? i.options.enableRowSelection(n) : (r = i.options.enableRowSelection) != null ? r : !0;
    }, n.getCanSelectSubRows = () => {
      var r;
      return typeof i.options.enableSubRowSelection == "function" ? i.options.enableSubRowSelection(n) : (r = i.options.enableSubRowSelection) != null ? r : !0;
    }, n.getCanMultiSelect = () => {
      var r;
      return typeof i.options.enableMultiRowSelection == "function" ? i.options.enableMultiRowSelection(n) : (r = i.options.enableMultiRowSelection) != null ? r : !0;
    }, n.getToggleSelectedHandler = () => {
      const r = n.getCanSelect();
      return (a) => {
        var s;
        r && n.toggleSelected((s = a.target) == null ? void 0 : s.checked);
      };
    };
  }
}, Kd = (n, i, r, a, s) => {
  var f;
  const d = s.getRow(i, !0);
  r ? (d.getCanMultiSelect() || Object.keys(n).forEach((p) => delete n[p]), d.getCanSelect() && (n[i] = !0)) : delete n[i], a && (f = d.subRows) != null && f.length && d.getCanSelectSubRows() && d.subRows.forEach((p) => Kd(n, p.id, r, a, s));
};
function Td(n, i) {
  const r = n.getState().rowSelection, a = [], s = {}, f = function(d, p) {
    return d.map((m) => {
      var y;
      const x = Rp(m, r);
      if (x && (a.push(m), s[m.id] = m), (y = m.subRows) != null && y.length && (m = {
        ...m,
        subRows: f(m.subRows)
      }), x)
        return m;
    }).filter(Boolean);
  };
  return {
    rows: f(i.rows),
    flatRows: a,
    rowsById: s
  };
}
function Rp(n, i) {
  var r;
  return (r = i[n.id]) != null ? r : !1;
}
function Zd(n, i, r) {
  var a;
  if (!((a = n.subRows) != null && a.length)) return !1;
  let s = !0, f = !1;
  return n.subRows.forEach((d) => {
    if (!(f && !s) && (d.getCanSelect() && (Rp(d, i) ? f = !0 : s = !1), d.subRows && d.subRows.length)) {
      const p = Zd(d, i);
      p === "all" ? f = !0 : (p === "some" && (f = !0), s = !1);
    }
  }), s ? "all" : f ? "some" : !1;
}
const Qd = /([0-9]+)/gm, f_ = (n, i, r) => iS(ui(n.getValue(r)).toLowerCase(), ui(i.getValue(r)).toLowerCase()), d_ = (n, i, r) => iS(ui(n.getValue(r)), ui(i.getValue(r))), p_ = (n, i, r) => Tp(ui(n.getValue(r)).toLowerCase(), ui(i.getValue(r)).toLowerCase()), g_ = (n, i, r) => Tp(ui(n.getValue(r)), ui(i.getValue(r))), m_ = (n, i, r) => {
  const a = n.getValue(r), s = i.getValue(r);
  return a > s ? 1 : a < s ? -1 : 0;
}, v_ = (n, i, r) => Tp(n.getValue(r), i.getValue(r));
function Tp(n, i) {
  return n === i ? 0 : n > i ? 1 : -1;
}
function ui(n) {
  return typeof n == "number" ? isNaN(n) || n === 1 / 0 || n === -1 / 0 ? "" : String(n) : typeof n == "string" ? n : "";
}
function iS(n, i) {
  const r = n.split(Qd).filter(Boolean), a = i.split(Qd).filter(Boolean);
  for (; r.length && a.length; ) {
    const s = r.shift(), f = a.shift(), d = parseInt(s, 10), p = parseInt(f, 10), m = [d, p].sort();
    if (isNaN(m[0])) {
      if (s > f)
        return 1;
      if (f > s)
        return -1;
      continue;
    }
    if (isNaN(m[1]))
      return isNaN(d) ? -1 : 1;
    if (d > p)
      return 1;
    if (p > d)
      return -1;
  }
  return r.length - a.length;
}
const Jr = {
  alphanumeric: f_,
  alphanumericCaseSensitive: d_,
  text: p_,
  textCaseSensitive: g_,
  datetime: m_,
  basic: v_
}, h_ = {
  getInitialState: (n) => ({
    sorting: [],
    ...n
  }),
  getDefaultColumnDef: () => ({
    sortingFn: "auto",
    sortUndefined: 1
  }),
  getDefaultOptions: (n) => ({
    onSortingChange: Jt("sorting", n),
    isMultiSortEvent: (i) => i.shiftKey
  }),
  createColumn: (n, i) => {
    n.getAutoSortingFn = () => {
      const r = i.getFilteredRowModel().flatRows.slice(10);
      let a = !1;
      for (const s of r) {
        const f = s == null ? void 0 : s.getValue(n.id);
        if (Object.prototype.toString.call(f) === "[object Date]")
          return Jr.datetime;
        if (typeof f == "string" && (a = !0, f.split(Qd).length > 1))
          return Jr.alphanumeric;
      }
      return a ? Jr.text : Jr.basic;
    }, n.getAutoSortDir = () => {
      const r = i.getFilteredRowModel().flatRows[0];
      return typeof (r == null ? void 0 : r.getValue(n.id)) == "string" ? "asc" : "desc";
    }, n.getSortingFn = () => {
      var r, a;
      if (!n)
        throw new Error();
      return fs(n.columnDef.sortingFn) ? n.columnDef.sortingFn : n.columnDef.sortingFn === "auto" ? n.getAutoSortingFn() : (r = (a = i.options.sortingFns) == null ? void 0 : a[n.columnDef.sortingFn]) != null ? r : Jr[n.columnDef.sortingFn];
    }, n.toggleSorting = (r, a) => {
      const s = n.getNextSortingOrder(), f = typeof r < "u" && r !== null;
      i.setSorting((d) => {
        const p = d == null ? void 0 : d.find((C) => C.id === n.id), m = d == null ? void 0 : d.findIndex((C) => C.id === n.id);
        let y = [], x, h = f ? r : s === "desc";
        if (d != null && d.length && n.getCanMultiSort() && a ? p ? x = "toggle" : x = "add" : d != null && d.length && m !== d.length - 1 ? x = "replace" : p ? x = "toggle" : x = "replace", x === "toggle" && (f || s || (x = "remove")), x === "add") {
          var S;
          y = [...d, {
            id: n.id,
            desc: h
          }], y.splice(0, y.length - ((S = i.options.maxMultiSortColCount) != null ? S : Number.MAX_SAFE_INTEGER));
        } else x === "toggle" ? y = d.map((C) => C.id === n.id ? {
          ...C,
          desc: h
        } : C) : x === "remove" ? y = d.filter((C) => C.id !== n.id) : y = [{
          id: n.id,
          desc: h
        }];
        return y;
      });
    }, n.getFirstSortDir = () => {
      var r, a;
      return ((r = (a = n.columnDef.sortDescFirst) != null ? a : i.options.sortDescFirst) != null ? r : n.getAutoSortDir() === "desc") ? "desc" : "asc";
    }, n.getNextSortingOrder = (r) => {
      var a, s;
      const f = n.getFirstSortDir(), d = n.getIsSorted();
      return d ? d !== f && ((a = i.options.enableSortingRemoval) == null || a) && // If enableSortRemove, enable in general
      (!(r && (s = i.options.enableMultiRemove) != null) || s) ? !1 : d === "desc" ? "asc" : "desc" : f;
    }, n.getCanSort = () => {
      var r, a;
      return ((r = n.columnDef.enableSorting) != null ? r : !0) && ((a = i.options.enableSorting) != null ? a : !0) && !!n.accessorFn;
    }, n.getCanMultiSort = () => {
      var r, a;
      return (r = (a = n.columnDef.enableMultiSort) != null ? a : i.options.enableMultiSort) != null ? r : !!n.accessorFn;
    }, n.getIsSorted = () => {
      var r;
      const a = (r = i.getState().sorting) == null ? void 0 : r.find((s) => s.id === n.id);
      return a ? a.desc ? "desc" : "asc" : !1;
    }, n.getSortIndex = () => {
      var r, a;
      return (r = (a = i.getState().sorting) == null ? void 0 : a.findIndex((s) => s.id === n.id)) != null ? r : -1;
    }, n.clearSorting = () => {
      i.setSorting((r) => r != null && r.length ? r.filter((a) => a.id !== n.id) : []);
    }, n.getToggleSortingHandler = () => {
      const r = n.getCanSort();
      return (a) => {
        r && (a.persist == null || a.persist(), n.toggleSorting == null || n.toggleSorting(void 0, n.getCanMultiSort() ? i.options.isMultiSortEvent == null ? void 0 : i.options.isMultiSortEvent(a) : !1));
      };
    };
  },
  createTable: (n) => {
    n.setSorting = (i) => n.options.onSortingChange == null ? void 0 : n.options.onSortingChange(i), n.resetSorting = (i) => {
      var r, a;
      n.setSorting(i ? [] : (r = (a = n.initialState) == null ? void 0 : a.sorting) != null ? r : []);
    }, n.getPreSortedRowModel = () => n.getGroupedRowModel(), n.getSortedRowModel = () => (!n._getSortedRowModel && n.options.getSortedRowModel && (n._getSortedRowModel = n.options.getSortedRowModel(n)), n.options.manualSorting || !n._getSortedRowModel ? n.getPreSortedRowModel() : n._getSortedRowModel());
  }
}, y_ = [
  Uw,
  i_,
  Ww,
  e_,
  Pw,
  Bw,
  o_,
  //depends on ColumnFaceting
  r_,
  //depends on ColumnFiltering
  h_,
  Qw,
  //depends on RowSorting
  a_,
  u_,
  s_,
  c_,
  n_
];
function S_(n) {
  var i, r;
  const a = [...y_, ...(i = n._features) != null ? i : []];
  let s = {
    _features: a
  };
  const f = s._features.reduce((S, C) => Object.assign(S, C.getDefaultOptions == null ? void 0 : C.getDefaultOptions(s)), {}), d = (S) => s.options.mergeOptions ? s.options.mergeOptions(f, S) : {
    ...f,
    ...S
  };
  let m = {
    ...{},
    ...(r = n.initialState) != null ? r : {}
  };
  s._features.forEach((S) => {
    var C;
    m = (C = S.getInitialState == null ? void 0 : S.getInitialState(m)) != null ? C : m;
  });
  const y = [];
  let x = !1;
  const h = {
    _features: a,
    options: {
      ...f,
      ...n
    },
    initialState: m,
    _queue: (S) => {
      y.push(S), x || (x = !0, Promise.resolve().then(() => {
        for (; y.length; )
          y.shift()();
        x = !1;
      }).catch((C) => setTimeout(() => {
        throw C;
      })));
    },
    reset: () => {
      s.setState(s.initialState);
    },
    setOptions: (S) => {
      const C = oi(S, s.options);
      s.options = d(C);
    },
    getState: () => s.options.state,
    setState: (S) => {
      s.options.onStateChange == null || s.options.onStateChange(S);
    },
    _getRowId: (S, C, w) => {
      var _;
      return (_ = s.options.getRowId == null ? void 0 : s.options.getRowId(S, C, w)) != null ? _ : `${w ? [w.id, C].join(".") : C}`;
    },
    getCoreRowModel: () => (s._getCoreRowModel || (s._getCoreRowModel = s.options.getCoreRowModel(s)), s._getCoreRowModel()),
    // The final calls start at the bottom of the model,
    // expanded rows, which then work their way up
    getRowModel: () => s.getPaginationRowModel(),
    //in next version, we should just pass in the row model as the optional 2nd arg
    getRow: (S, C) => {
      let w = (C ? s.getPrePaginationRowModel() : s.getRowModel()).rowsById[S];
      if (!w && (w = s.getCoreRowModel().rowsById[S], !w))
        throw new Error();
      return w;
    },
    _getDefaultColumnDef: he(() => [s.options.defaultColumn], (S) => {
      var C;
      return S = (C = S) != null ? C : {}, {
        header: (w) => {
          const _ = w.header.column.columnDef;
          return _.accessorKey ? _.accessorKey : _.accessorFn ? _.id : null;
        },
        // footer: props => props.header.column.id,
        cell: (w) => {
          var _, R;
          return (_ = (R = w.renderValue()) == null || R.toString == null ? void 0 : R.toString()) != null ? _ : null;
        },
        ...s._features.reduce((w, _) => Object.assign(w, _.getDefaultColumnDef == null ? void 0 : _.getDefaultColumnDef()), {}),
        ...S
      };
    }, ye(n, "debugColumns")),
    _getColumnDefs: () => s.options.columns,
    getAllColumns: he(() => [s._getColumnDefs()], (S) => {
      const C = function(w, _, R) {
        return R === void 0 && (R = 0), w.map((T) => {
          const V = Vw(s, T, R, _), H = T;
          return V.columns = H.columns ? C(H.columns, V, R + 1) : [], V;
        });
      };
      return C(S);
    }, ye(n, "debugColumns")),
    getAllFlatColumns: he(() => [s.getAllColumns()], (S) => S.flatMap((C) => C.getFlatColumns()), ye(n, "debugColumns")),
    _getAllFlatColumnsById: he(() => [s.getAllFlatColumns()], (S) => S.reduce((C, w) => (C[w.id] = w, C), {}), ye(n, "debugColumns")),
    getAllLeafColumns: he(() => [s.getAllColumns(), s._getOrderColumnsFn()], (S, C) => {
      let w = S.flatMap((_) => _.getLeafColumns());
      return C(w);
    }, ye(n, "debugColumns")),
    getColumn: (S) => s._getAllFlatColumnsById()[S]
  };
  Object.assign(s, h);
  for (let S = 0; S < s._features.length; S++) {
    const C = s._features[S];
    C == null || C.createTable == null || C.createTable(s);
  }
  return s;
}
function x_() {
  return (n) => he(() => [n.options.data], (i) => {
    const r = {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, a = function(s, f, d) {
      f === void 0 && (f = 0);
      const p = [];
      for (let y = 0; y < s.length; y++) {
        const x = $w(n, n._getRowId(s[y], y, d), s[y], y, f, void 0, d == null ? void 0 : d.id);
        if (r.flatRows.push(x), r.rowsById[x.id] = x, p.push(x), n.options.getSubRows) {
          var m;
          x.originalSubRows = n.options.getSubRows(s[y], y), (m = x.originalSubRows) != null && m.length && (x.subRows = a(x.originalSubRows, f + 1, x));
        }
      }
      return p;
    };
    return r.rows = a(i), r;
  }, ye(n.options, "debugTable", "getRowModel", () => n._autoResetPageIndex()));
}
/**
   * react-table
   *
   * Copyright (c) TanStack
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE.md file in the root directory of this source tree.
   *
   * @license MIT
   */
function e0(n, i) {
  return n ? b_(n) ? /* @__PURE__ */ v.createElement(n, i) : n : null;
}
function b_(n) {
  return C_(n) || typeof n == "function" || E_(n);
}
function C_(n) {
  return typeof n == "function" && (() => {
    const i = Object.getPrototypeOf(n);
    return i.prototype && i.prototype.isReactComponent;
  })();
}
function E_(n) {
  return typeof n == "object" && typeof n.$$typeof == "symbol" && ["react.memo", "react.forward_ref"].includes(n.$$typeof.description);
}
function w_(n) {
  const i = {
    state: {},
    // Dummy state
    onStateChange: () => {
    },
    // noop
    renderFallbackValue: null,
    ...n
  }, [r] = v.useState(() => ({
    current: S_(i)
  })), [a, s] = v.useState(() => r.current.initialState);
  return r.current.setOptions((f) => ({
    ...f,
    ...n,
    state: {
      ...a,
      ...n.state
    },
    // Similarly, we'll maintain both our internal state and any user-provided
    // state.
    onStateChange: (d) => {
      s(d), n.onStateChange == null || n.onStateChange(d);
    }
  })), r.current;
}
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const __ = (n) => n.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), oS = (...n) => n.filter((i, r, a) => !!i && i.trim() !== "" && a.indexOf(i) === r).join(" ").trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var R_ = {
  xmlns: "http://www.w3.org/2000/svg",
  width: 24,
  height: 24,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 2,
  strokeLinecap: "round",
  strokeLinejoin: "round"
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const T_ = v.forwardRef(
  ({
    color: n = "currentColor",
    size: i = 24,
    strokeWidth: r = 2,
    absoluteStrokeWidth: a,
    className: s = "",
    children: f,
    iconNode: d,
    ...p
  }, m) => v.createElement(
    "svg",
    {
      ref: m,
      ...R_,
      width: i,
      height: i,
      stroke: n,
      strokeWidth: a ? Number(r) * 24 / Number(i) : r,
      className: oS("lucide", s),
      ...p
    },
    [
      ...d.map(([y, x]) => v.createElement(y, x)),
      ...Array.isArray(f) ? f : [f]
    ]
  )
);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const En = (n, i) => {
  const r = v.forwardRef(
    ({ className: a, ...s }, f) => v.createElement(T_, {
      ref: f,
      iconNode: i,
      className: oS(`lucide-${__(n)}`, a),
      ...s
    })
  );
  return r.displayName = `${n}`, r;
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const O_ = En("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const A_ = En("ChevronDown", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const D_ = En("Ellipsis", [
  ["circle", { cx: "12", cy: "12", r: "1", key: "41hilf" }],
  ["circle", { cx: "19", cy: "12", r: "1", key: "1wjl8i" }],
  ["circle", { cx: "5", cy: "12", r: "1", key: "1pcz8c" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const N_ = En("KeyRound", [
  [
    "path",
    {
      d: "M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z",
      key: "1s6t7t"
    }
  ],
  ["circle", { cx: "16.5", cy: "7.5", r: ".5", fill: "currentColor", key: "w0ekpg" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const M_ = En("LockKeyhole", [
  ["circle", { cx: "12", cy: "16", r: "1", key: "1au0dj" }],
  ["rect", { x: "3", y: "10", width: "18", height: "12", rx: "2", key: "6s8ecr" }],
  ["path", { d: "M7 10V7a5 5 0 0 1 10 0v3", key: "1pqi11" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const z_ = En("PanelRightClose", [
  ["rect", { width: "18", height: "18", x: "3", y: "3", rx: "2", key: "afitv7" }],
  ["path", { d: "M15 3v18", key: "14nvp0" }],
  ["path", { d: "m8 9 3 3-3 3", key: "12hl5m" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const rS = En("Plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const j_ = En("RotateCw", [
  ["path", { d: "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8", key: "1p45f6" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const L_ = En("Search", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const H_ = En("Trash2", [
  ["path", { d: "M3 6h18", key: "d0wm0j" }],
  ["path", { d: "M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6", key: "4alrt4" }],
  ["path", { d: "M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2", key: "v07s0e" }],
  ["line", { x1: "10", x2: "10", y1: "11", y2: "17", key: "1uufr5" }],
  ["line", { x1: "14", x2: "14", y1: "11", y2: "17", key: "xtxkd" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const V_ = En("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]);
class Pn extends Error {
  constructor(i, r) {
    super(r), this.status = i, this.code = r, this.name = "ApiFailure";
  }
}
const t0 = "/api/secret-management/v1", U_ = /^[A-Za-z0-9][A-Za-z0-9_.:-]{0,190}$/, Op = /^[A-Za-z0-9_-]{1,1024}$/;
async function $_(n, i, r, a, s = 20) {
  if (!si(s) || s > 100) throw new Pn(400, "invalid_request");
  const f = new URLSearchParams({ limit: String(s) });
  if (r !== void 0) {
    if (!Op.test(r)) throw new Pn(400, "invalid_request");
    f.set("cursor", r);
  }
  const d = await Ap(n, `${Xi(i)}?${f.toString()}`, { method: "GET", signal: a });
  return Y_(await Dp(d), i);
}
async function P_(n, i, r, a) {
  const s = await oa(n, Xi(i), {
    name: r.name,
    kind: r.kind,
    secret_value: uS(r.secretValue)
  }, a), f = ds(s.value, i);
  return f.version !== s.revision && At(), f;
}
async function B_(n, i, r, a) {
  Ko(r.secretId);
  const s = await oa(n, `${Xi(i)}/${encodeURIComponent(r.secretId)}/rotate`, {
    secret_value: uS(r.secretValue)
  }, a, r.expectedVersion), f = ds(s.value, i);
  return f.version !== s.revision && At(), f;
}
async function G_(n, i, r, a) {
  Ko(r.secretId);
  const s = await oa(n, `${Xi(i)}/${encodeURIComponent(r.secretId)}/revoke`, {
    reason: r.reason
  }, a, r.expectedVersion), f = ds(s.value, i);
  return f.version !== s.revision && At(), f;
}
async function I_(n, i, r, a, s) {
  Ko(r);
  const f = new URLSearchParams({ limit: "50" }), d = await Ap(n, `${Xi(i)}/${encodeURIComponent(r)}/use-grants?${f.toString()}`, { method: "GET", signal: s });
  return X_(await Dp(d), r);
}
async function q_(n, i, r, a) {
  Ko(r.secretId);
  const s = await oa(n, `${Xi(i)}/${encodeURIComponent(r.secretId)}/use-grants`, {
    route_key: r.routeKey,
    route_revision: r.routeRevision,
    connection_key: r.connectionKey,
    connection_revision: r.connectionRevision,
    purpose: "native_model_provider",
    expires_in_seconds: r.expiresInSeconds
  }, a);
  K_(s.value, r.secretId) !== s.revision && At();
}
async function F_(n, i, r, a) {
  Ko(r.secretId), Ko(r.grantId);
  const s = await oa(n, `${Xi(i)}/${encodeURIComponent(r.secretId)}/use-grants/${encodeURIComponent(r.grantId)}/revoke`, {
    reason: r.reason
  }, a, r.expectedRevision), f = s.value;
  (!ki(f) || !ci(f, ["grant_id", "secret_id", "revision", "status", "revoked_at"]) || f.grant_id !== r.grantId || f.secret_id !== r.secretId || !si(f.revision) || f.revision !== s.revision || f.status !== "revoked" || !ri(f.revoked_at)) && At();
}
function Xi(n) {
  return n === "own" ? `${t0}/user-secrets` : `${t0}/tenant-secrets`;
}
async function oa(n, i, r, a, s) {
  if (s !== void 0 && !si(s)) throw new Pn(400, "invalid_request");
  const f = await Ap(n, i, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Idempotency-Key": crypto.randomUUID(),
      ...s === void 0 ? {} : { "If-Match": `"${s}"` }
    },
    body: JSON.stringify(r),
    signal: a
  });
  return { value: await Dp(f), revision: Z_(f) };
}
function Ap(n, i, r) {
  return n.request({
    audience: Nw,
    path: i,
    init: { ...r, headers: { Accept: "application/json", ...r.headers ?? {} } }
  });
}
function Y_(n, i) {
  return (!ki(n) || !(ci(n, ["items"]) || ci(n, ["items", "next_cursor"])) || !Array.isArray(n.items) || n.items.length > 100 || "next_cursor" in n && (typeof n.next_cursor != "string" || !Op.test(n.next_cursor))) && At(), {
    items: n.items.map((r) => ds(r, i)),
    ...typeof n.next_cursor == "string" ? { nextCursor: n.next_cursor } : {}
  };
}
function ds(n, i) {
  const r = i === "own" ? "user" : "tenant";
  return (!ki(n) || !ci(n, ["secret_id", "owner_type", "name", "kind", "status", "version", "created_at", "updated_at", "last_rotated_at"]) || !Gi(n.secret_id) || n.owner_type !== r || !Jd(n.name, 160) || !Gi(n.kind) || n.status !== "active" && n.status !== "revoked" || !si(n.version) || !ri(n.created_at) || !ri(n.updated_at) || !ri(n.last_rotated_at)) && At(), {
    secretId: n.secret_id,
    ownerType: r,
    name: n.name,
    kind: n.kind,
    status: n.status,
    version: n.version,
    createdAt: n.created_at,
    updatedAt: n.updated_at,
    lastRotatedAt: n.last_rotated_at
  };
}
function X_(n, i) {
  return (!ki(n) || !(ci(n, ["items"]) || ci(n, ["items", "next_cursor"])) || !Array.isArray(n.items) || n.items.length > 50 || "next_cursor" in n && (typeof n.next_cursor != "string" || !Op.test(n.next_cursor))) && At(), {
    items: n.items.map((r) => k_(r, i)),
    ...typeof n.next_cursor == "string" ? { nextCursor: n.next_cursor } : {}
  };
}
function k_(n, i) {
  ki(n) || At();
  const r = ["grant_id", "revision", "secret_id", "secret_version", "route_key", "route_revision", "connection_key", "connection_revision", "purpose", "status", "issued_at", "expires_at", ...n.status === "revoked" ? ["revoked_at"] : []];
  return (!ci(n, r) || !Gi(n.grant_id) || !si(n.revision) || n.secret_id !== i || !si(n.secret_version) || ![n.route_key, n.route_revision, n.connection_key, n.connection_revision, n.purpose].every(Gi) || !["pending_activation", "active", "expired", "revoked"].includes(String(n.status)) || !ri(n.issued_at) || !ri(n.expires_at) || n.status === "revoked" && !ri(n.revoked_at)) && At(), {
    grantId: n.grant_id,
    revision: n.revision,
    secretId: i,
    secretVersion: n.secret_version,
    routeKey: n.route_key,
    routeRevision: n.route_revision,
    connectionKey: n.connection_key,
    connectionRevision: n.connection_revision,
    purpose: n.purpose,
    status: n.status,
    issuedAt: n.issued_at,
    expiresAt: n.expires_at,
    ...typeof n.revoked_at == "string" ? { revokedAt: n.revoked_at } : {}
  };
}
function K_(n, i) {
  return (!ki(n) || !ci(n, ["grant_id", "revision", "secret_id", "route_key", "route_revision", "connection_key", "connection_revision", "purpose", "status", "expires_at"]) || !Gi(n.grant_id) || !si(n.revision) || n.secret_id !== i || ![n.route_key, n.route_revision, n.connection_key, n.connection_revision, n.purpose].every(Gi) || n.status !== "pending_activation" || !ri(n.expires_at)) && At(), n.revision;
}
function Z_(n) {
  const i = n.headers.get("ETag");
  (i === null || !/^"[1-9][0-9]*"$/.test(i)) && At();
  const r = i.slice(1, -1), a = Number(r);
  return (!si(a) || String(a) !== r) && At(), a;
}
async function Dp(n) {
  var a, s;
  if (!n.ok) throw await Q_(n);
  ((s = (a = n.headers.get("Content-Type")) == null ? void 0 : a.split(";", 1)[0]) == null ? void 0 : s.trim().toLowerCase()) !== "application/json" && At();
  const r = await aS(n, 128 * 1024);
  try {
    return JSON.parse(r);
  } catch {
    At();
  }
}
async function Q_(n) {
  let i = "request_failed";
  try {
    const r = await aS(n, 8192), a = JSON.parse(r);
    ki(a) && (Jd(a.error, 128) || Jd(a.code, 128)) && (i = String(a.error ?? a.code));
  } catch {
  }
  return new Pn(n.status, i);
}
async function aS(n, i) {
  const r = Number(n.headers.get("Content-Length"));
  if (Number.isFinite(r) && r > i) throw new Pn(502, "response_too_large");
  if (!n.body) return "";
  const a = n.body.getReader(), s = new TextDecoder();
  let f = 0, d = "";
  for (; ; ) {
    const { done: p, value: m } = await a.read();
    if (p) break;
    if (f += m.byteLength, f > i)
      throw await a.cancel(), new Pn(502, "response_too_large");
    d += s.decode(m, { stream: !0 });
  }
  return d + s.decode();
}
function uS(n) {
  const i = new TextEncoder().encode(n);
  let r = "";
  for (let a = 0; a < i.length; a += 32768)
    r += String.fromCharCode(...i.subarray(a, a + 32768));
  return btoa(r);
}
function Ko(n) {
  if (!Gi(n)) throw new Pn(400, "invalid_request");
}
function Gi(n) {
  return typeof n == "string" && U_.test(n);
}
function Jd(n, i) {
  return typeof n == "string" && n.length > 0 && n.length <= i && !/[\u0000\r\n<>]/.test(n);
}
function ri(n) {
  return typeof n == "string" && Number.isFinite(Date.parse(n));
}
function si(n) {
  return typeof n == "number" && Number.isSafeInteger(n) && n > 0;
}
function ki(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function ci(n, i) {
  const r = Object.keys(n).sort();
  return r.length === i.length && r.every((a, s) => a === [...i].sort()[s]);
}
function At() {
  throw new Pn(502, "invalid_response");
}
function J_(n, i) {
  const r = v.createContext(i), a = (f) => {
    const { children: d, ...p } = f, m = v.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ E.jsx(r.Provider, { value: m, children: d });
  };
  a.displayName = n + "Provider";
  function s(f) {
    const d = v.useContext(r);
    if (d) return d;
    if (i !== void 0) return i;
    throw new Error(`\`${f}\` must be used within \`${n}\``);
  }
  return [a, s];
}
function sS(n, i = []) {
  let r = [];
  function a(f, d) {
    const p = v.createContext(d), m = r.length;
    r = [...r, d];
    const y = (h) => {
      var T;
      const { scope: S, children: C, ...w } = h, _ = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[m]) || p, R = v.useMemo(() => w, Object.values(w));
      return /* @__PURE__ */ E.jsx(_.Provider, { value: R, children: C });
    };
    y.displayName = f + "Provider";
    function x(h, S) {
      var _;
      const C = ((_ = S == null ? void 0 : S[n]) == null ? void 0 : _[m]) || p, w = v.useContext(C);
      if (w) return w;
      if (d !== void 0) return d;
      throw new Error(`\`${h}\` must be used within \`${f}\``);
    }
    return [y, x];
  }
  const s = () => {
    const f = r.map((d) => v.createContext(d));
    return function(p) {
      const m = (p == null ? void 0 : p[n]) || f;
      return v.useMemo(
        () => ({ [`__scope${n}`]: { ...p, [n]: m } }),
        [p, m]
      );
    };
  };
  return s.scopeName = n, [a, W_(s, ...i)];
}
function W_(...n) {
  const i = n[0];
  if (n.length === 1) return i;
  const r = () => {
    const a = n.map((s) => ({
      useScope: s(),
      scopeName: s.scopeName
    }));
    return function(f) {
      const d = a.reduce((p, { useScope: m, scopeName: y }) => {
        const h = m(f)[`__scope${y}`];
        return { ...p, ...h };
      }, {});
      return v.useMemo(() => ({ [`__scope${i.scopeName}`]: d }), [d]);
    };
  };
  return r.scopeName = i.scopeName, r;
}
function n0(n, i) {
  if (typeof n == "function")
    return n(i);
  n != null && (n.current = i);
}
function cS(...n) {
  return (i) => {
    let r = !1;
    const a = n.map((s) => {
      const f = n0(s, i);
      return !r && typeof f == "function" && (r = !0), f;
    });
    if (r)
      return () => {
        for (let s = 0; s < a.length; s++) {
          const f = a[s];
          typeof f == "function" ? f() : n0(n[s], null);
        }
      };
  };
}
function El(...n) {
  return v.useCallback(cS(...n), n);
}
function yl(n, i, { checkForDefaultPrevented: r = !0 } = {}) {
  return function(s) {
    if (n == null || n(s), r === !1 || !s.defaultPrevented)
      return i == null ? void 0 : i(s);
  };
}
var ls = globalThis != null && globalThis.document ? v.useLayoutEffect : () => {
}, eR = Ut[" useId ".trim().toString()] || (() => {
}), tR = 0;
function Od(n) {
  const [i, r] = v.useState(eR());
  return ls(() => {
    r((a) => a ?? String(tR++));
  }, [n]), n || (i ? `radix-${i}` : "");
}
function Zo(n) {
  const i = v.useRef(n);
  return v.useEffect(() => {
    i.current = n;
  }), v.useMemo(() => (...r) => {
    var a;
    return (a = i.current) == null ? void 0 : a.call(i, ...r);
  }, []);
}
function nR({
  prop: n,
  defaultProp: i,
  onChange: r = () => {
  }
}) {
  const [a, s] = lR({ defaultProp: i, onChange: r }), f = n !== void 0, d = f ? n : a, p = Zo(r), m = v.useCallback(
    (y) => {
      if (f) {
        const h = typeof y == "function" ? y(n) : y;
        h !== n && p(h);
      } else
        s(y);
    },
    [f, n, s, p]
  );
  return [d, m];
}
function lR({
  defaultProp: n,
  onChange: i
}) {
  const r = v.useState(n), [a] = r, s = v.useRef(a), f = Zo(i);
  return v.useEffect(() => {
    s.current !== a && (f(a), s.current = a);
  }, [a, s, f]), r;
}
var Wt = K0();
const iR = /* @__PURE__ */ k0(Wt);
// @__NO_SIDE_EFFECTS__
function fS(n) {
  const i = /* @__PURE__ */ oR(n), r = v.forwardRef((a, s) => {
    const { children: f, ...d } = a, p = v.Children.toArray(f), m = p.find(aR);
    if (m) {
      const y = m.props.children, x = p.map((h) => h === m ? v.Children.count(y) > 1 ? v.Children.only(null) : v.isValidElement(y) ? y.props.children : null : h);
      return /* @__PURE__ */ E.jsx(i, { ...d, ref: s, children: v.isValidElement(y) ? v.cloneElement(y, void 0, x) : null });
    }
    return /* @__PURE__ */ E.jsx(i, { ...d, ref: s, children: f });
  });
  return r.displayName = `${n}.Slot`, r;
}
// @__NO_SIDE_EFFECTS__
function oR(n) {
  const i = v.forwardRef((r, a) => {
    const { children: s, ...f } = r;
    if (v.isValidElement(s)) {
      const d = sR(s), p = uR(f, s.props);
      return s.type !== v.Fragment && (p.ref = a ? cS(a, d) : d), v.cloneElement(s, p);
    }
    return v.Children.count(s) > 1 ? v.Children.only(null) : null;
  });
  return i.displayName = `${n}.SlotClone`, i;
}
var dS = Symbol("radix.slottable");
// @__NO_SIDE_EFFECTS__
function rR(n) {
  const i = ({ children: r }) => /* @__PURE__ */ E.jsx(E.Fragment, { children: r });
  return i.displayName = `${n}.Slottable`, i.__radixId = dS, i;
}
function aR(n) {
  return v.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === dS;
}
function uR(n, i) {
  const r = { ...i };
  for (const a in i) {
    const s = n[a], f = i[a];
    /^on[A-Z]/.test(a) ? s && f ? r[a] = (...p) => {
      f(...p), s(...p);
    } : s && (r[a] = s) : a === "style" ? r[a] = { ...s, ...f } : a === "className" && (r[a] = [s, f].filter(Boolean).join(" "));
  }
  return { ...n, ...r };
}
function sR(n) {
  var a, s;
  let i = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? n.ref : (i = (s = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
var cR = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "span",
  "svg",
  "ul"
], wl = cR.reduce((n, i) => {
  const r = /* @__PURE__ */ fS(`Primitive.${i}`), a = v.forwardRef((s, f) => {
    const { asChild: d, ...p } = s, m = d ? r : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ E.jsx(m, { ...p, ref: f });
  });
  return a.displayName = `Primitive.${i}`, { ...n, [i]: a };
}, {});
function fR(n, i) {
  n && Wt.flushSync(() => n.dispatchEvent(i));
}
function dR(n) {
  const i = v.useRef(n);
  return v.useEffect(() => {
    i.current = n;
  }), v.useMemo(() => (...r) => {
    var a;
    return (a = i.current) == null ? void 0 : a.call(i, ...r);
  }, []);
}
function pR(n, i = globalThis == null ? void 0 : globalThis.document) {
  const r = dR(n);
  v.useEffect(() => {
    const a = (s) => {
      s.key === "Escape" && r(s);
    };
    return i.addEventListener("keydown", a, { capture: !0 }), () => i.removeEventListener("keydown", a, { capture: !0 });
  }, [r, i]);
}
var gR = "DismissableLayer", Wd = "dismissableLayer.update", mR = "dismissableLayer.pointerDownOutside", vR = "dismissableLayer.focusOutside", l0, pS = v.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set()
}), gS = v.forwardRef(
  (n, i) => {
    const {
      disableOutsidePointerEvents: r = !1,
      onEscapeKeyDown: a,
      onPointerDownOutside: s,
      onFocusOutside: f,
      onInteractOutside: d,
      onDismiss: p,
      ...m
    } = n, y = v.useContext(pS), [x, h] = v.useState(null), S = (x == null ? void 0 : x.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, C] = v.useState({}), w = El(i, (U) => h(U)), _ = Array.from(y.layers), [R] = [...y.layersWithOutsidePointerEventsDisabled].slice(-1), T = _.indexOf(R), V = x ? _.indexOf(x) : -1, H = y.layersWithOutsidePointerEventsDisabled.size > 0, N = V >= T, z = SR((U) => {
      const F = U.target, Z = [...y.branches].some((W) => W.contains(F));
      !N || Z || (s == null || s(U), d == null || d(U), U.defaultPrevented || p == null || p());
    }, S), $ = xR((U) => {
      const F = U.target;
      [...y.branches].some((W) => W.contains(F)) || (f == null || f(U), d == null || d(U), U.defaultPrevented || p == null || p());
    }, S);
    return pR((U) => {
      V === y.layers.size - 1 && (a == null || a(U), !U.defaultPrevented && p && (U.preventDefault(), p()));
    }, S), v.useEffect(() => {
      if (x)
        return r && (y.layersWithOutsidePointerEventsDisabled.size === 0 && (l0 = S.body.style.pointerEvents, S.body.style.pointerEvents = "none"), y.layersWithOutsidePointerEventsDisabled.add(x)), y.layers.add(x), i0(), () => {
          r && y.layersWithOutsidePointerEventsDisabled.size === 1 && (S.body.style.pointerEvents = l0);
        };
    }, [x, S, r, y]), v.useEffect(() => () => {
      x && (y.layers.delete(x), y.layersWithOutsidePointerEventsDisabled.delete(x), i0());
    }, [x, y]), v.useEffect(() => {
      const U = () => C({});
      return document.addEventListener(Wd, U), () => document.removeEventListener(Wd, U);
    }, []), /* @__PURE__ */ E.jsx(
      wl.div,
      {
        ...m,
        ref: w,
        style: {
          pointerEvents: H ? N ? "auto" : "none" : void 0,
          ...n.style
        },
        onFocusCapture: yl(n.onFocusCapture, $.onFocusCapture),
        onBlurCapture: yl(n.onBlurCapture, $.onBlurCapture),
        onPointerDownCapture: yl(
          n.onPointerDownCapture,
          z.onPointerDownCapture
        )
      }
    );
  }
);
gS.displayName = gR;
var hR = "DismissableLayerBranch", yR = v.forwardRef((n, i) => {
  const r = v.useContext(pS), a = v.useRef(null), s = El(i, a);
  return v.useEffect(() => {
    const f = a.current;
    if (f)
      return r.branches.add(f), () => {
        r.branches.delete(f);
      };
  }, [r.branches]), /* @__PURE__ */ E.jsx(wl.div, { ...n, ref: s });
});
yR.displayName = hR;
function SR(n, i = globalThis == null ? void 0 : globalThis.document) {
  const r = Zo(n), a = v.useRef(!1), s = v.useRef(() => {
  });
  return v.useEffect(() => {
    const f = (p) => {
      if (p.target && !a.current) {
        let m = function() {
          mS(
            mR,
            r,
            y,
            { discrete: !0 }
          );
        };
        const y = { originalEvent: p };
        p.pointerType === "touch" ? (i.removeEventListener("click", s.current), s.current = m, i.addEventListener("click", s.current, { once: !0 })) : m();
      } else
        i.removeEventListener("click", s.current);
      a.current = !1;
    }, d = window.setTimeout(() => {
      i.addEventListener("pointerdown", f);
    }, 0);
    return () => {
      window.clearTimeout(d), i.removeEventListener("pointerdown", f), i.removeEventListener("click", s.current);
    };
  }, [i, r]), {
    // ensures we check React component tree (not just DOM tree)
    onPointerDownCapture: () => a.current = !0
  };
}
function xR(n, i = globalThis == null ? void 0 : globalThis.document) {
  const r = Zo(n), a = v.useRef(!1);
  return v.useEffect(() => {
    const s = (f) => {
      f.target && !a.current && mS(vR, r, { originalEvent: f }, {
        discrete: !1
      });
    };
    return i.addEventListener("focusin", s), () => i.removeEventListener("focusin", s);
  }, [i, r]), {
    onFocusCapture: () => a.current = !0,
    onBlurCapture: () => a.current = !1
  };
}
function i0() {
  const n = new CustomEvent(Wd);
  document.dispatchEvent(n);
}
function mS(n, i, r, { discrete: a }) {
  const s = r.originalEvent.target, f = new CustomEvent(n, { bubbles: !1, cancelable: !0, detail: r });
  i && s.addEventListener(n, i, { once: !0 }), a ? fR(s, f) : s.dispatchEvent(f);
}
var Ad = "focusScope.autoFocusOnMount", Dd = "focusScope.autoFocusOnUnmount", o0 = { bubbles: !1, cancelable: !0 }, bR = "FocusScope", vS = v.forwardRef((n, i) => {
  const {
    loop: r = !1,
    trapped: a = !1,
    onMountAutoFocus: s,
    onUnmountAutoFocus: f,
    ...d
  } = n, [p, m] = v.useState(null), y = Zo(s), x = Zo(f), h = v.useRef(null), S = El(i, (_) => m(_)), C = v.useRef({
    paused: !1,
    pause() {
      this.paused = !0;
    },
    resume() {
      this.paused = !1;
    }
  }).current;
  v.useEffect(() => {
    if (a) {
      let _ = function(H) {
        if (C.paused || !p) return;
        const N = H.target;
        p.contains(N) ? h.current = N : ii(h.current, { select: !0 });
      }, R = function(H) {
        if (C.paused || !p) return;
        const N = H.relatedTarget;
        N !== null && (p.contains(N) || ii(h.current, { select: !0 }));
      }, T = function(H) {
        if (document.activeElement === document.body)
          for (const z of H)
            z.removedNodes.length > 0 && ii(p);
      };
      document.addEventListener("focusin", _), document.addEventListener("focusout", R);
      const V = new MutationObserver(T);
      return p && V.observe(p, { childList: !0, subtree: !0 }), () => {
        document.removeEventListener("focusin", _), document.removeEventListener("focusout", R), V.disconnect();
      };
    }
  }, [a, p, C.paused]), v.useEffect(() => {
    if (p) {
      a0.add(C);
      const _ = document.activeElement;
      if (!p.contains(_)) {
        const T = new CustomEvent(Ad, o0);
        p.addEventListener(Ad, y), p.dispatchEvent(T), T.defaultPrevented || (CR(TR(hS(p)), { select: !0 }), document.activeElement === _ && ii(p));
      }
      return () => {
        p.removeEventListener(Ad, y), setTimeout(() => {
          const T = new CustomEvent(Dd, o0);
          p.addEventListener(Dd, x), p.dispatchEvent(T), T.defaultPrevented || ii(_ ?? document.body, { select: !0 }), p.removeEventListener(Dd, x), a0.remove(C);
        }, 0);
      };
    }
  }, [p, y, x, C]);
  const w = v.useCallback(
    (_) => {
      if (!r && !a || C.paused) return;
      const R = _.key === "Tab" && !_.altKey && !_.ctrlKey && !_.metaKey, T = document.activeElement;
      if (R && T) {
        const V = _.currentTarget, [H, N] = ER(V);
        H && N ? !_.shiftKey && T === N ? (_.preventDefault(), r && ii(H, { select: !0 })) : _.shiftKey && T === H && (_.preventDefault(), r && ii(N, { select: !0 })) : T === V && _.preventDefault();
      }
    },
    [r, a, C.paused]
  );
  return /* @__PURE__ */ E.jsx(wl.div, { tabIndex: -1, ...d, ref: S, onKeyDown: w });
});
vS.displayName = bR;
function CR(n, { select: i = !1 } = {}) {
  const r = document.activeElement;
  for (const a of n)
    if (ii(a, { select: i }), document.activeElement !== r) return;
}
function ER(n) {
  const i = hS(n), r = r0(i, n), a = r0(i.reverse(), n);
  return [r, a];
}
function hS(n) {
  const i = [], r = document.createTreeWalker(n, NodeFilter.SHOW_ELEMENT, {
    acceptNode: (a) => {
      const s = a.tagName === "INPUT" && a.type === "hidden";
      return a.disabled || a.hidden || s ? NodeFilter.FILTER_SKIP : a.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }
  });
  for (; r.nextNode(); ) i.push(r.currentNode);
  return i;
}
function r0(n, i) {
  for (const r of n)
    if (!wR(r, { upTo: i })) return r;
}
function wR(n, { upTo: i }) {
  if (getComputedStyle(n).visibility === "hidden") return !0;
  for (; n; ) {
    if (i !== void 0 && n === i) return !1;
    if (getComputedStyle(n).display === "none") return !0;
    n = n.parentElement;
  }
  return !1;
}
function _R(n) {
  return n instanceof HTMLInputElement && "select" in n;
}
function ii(n, { select: i = !1 } = {}) {
  if (n && n.focus) {
    const r = document.activeElement;
    n.focus({ preventScroll: !0 }), n !== r && _R(n) && i && n.select();
  }
}
var a0 = RR();
function RR() {
  let n = [];
  return {
    add(i) {
      const r = n[0];
      i !== r && (r == null || r.pause()), n = u0(n, i), n.unshift(i);
    },
    remove(i) {
      var r;
      n = u0(n, i), (r = n[0]) == null || r.resume();
    }
  };
}
function u0(n, i) {
  const r = [...n], a = r.indexOf(i);
  return a !== -1 && r.splice(a, 1), r;
}
function TR(n) {
  return n.filter((i) => i.tagName !== "A");
}
var OR = "Portal", yS = v.forwardRef((n, i) => {
  var p;
  const { container: r, ...a } = n, [s, f] = v.useState(!1);
  ls(() => f(!0), []);
  const d = r || s && ((p = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : p.body);
  return d ? iR.createPortal(/* @__PURE__ */ E.jsx(wl.div, { ...a, ref: i }), d) : null;
});
yS.displayName = OR;
function AR(n, i) {
  return v.useReducer((r, a) => i[r][a] ?? r, n);
}
var ps = (n) => {
  const { present: i, children: r } = n, a = DR(i), s = typeof r == "function" ? r({ present: a.isPresent }) : v.Children.only(r), f = El(a.ref, NR(s));
  return typeof r == "function" || a.isPresent ? v.cloneElement(s, { ref: f }) : null;
};
ps.displayName = "Presence";
function DR(n) {
  const [i, r] = v.useState(), a = v.useRef({}), s = v.useRef(n), f = v.useRef("none"), d = n ? "mounted" : "unmounted", [p, m] = AR(d, {
    mounted: {
      UNMOUNT: "unmounted",
      ANIMATION_OUT: "unmountSuspended"
    },
    unmountSuspended: {
      MOUNT: "mounted",
      ANIMATION_END: "unmounted"
    },
    unmounted: {
      MOUNT: "mounted"
    }
  });
  return v.useEffect(() => {
    const y = Pu(a.current);
    f.current = p === "mounted" ? y : "none";
  }, [p]), ls(() => {
    const y = a.current, x = s.current;
    if (x !== n) {
      const S = f.current, C = Pu(y);
      n ? m("MOUNT") : C === "none" || (y == null ? void 0 : y.display) === "none" ? m("UNMOUNT") : m(x && S !== C ? "ANIMATION_OUT" : "UNMOUNT"), s.current = n;
    }
  }, [n, m]), ls(() => {
    if (i) {
      let y;
      const x = i.ownerDocument.defaultView ?? window, h = (C) => {
        const _ = Pu(a.current).includes(C.animationName);
        if (C.target === i && _ && (m("ANIMATION_END"), !s.current)) {
          const R = i.style.animationFillMode;
          i.style.animationFillMode = "forwards", y = x.setTimeout(() => {
            i.style.animationFillMode === "forwards" && (i.style.animationFillMode = R);
          });
        }
      }, S = (C) => {
        C.target === i && (f.current = Pu(a.current));
      };
      return i.addEventListener("animationstart", S), i.addEventListener("animationcancel", h), i.addEventListener("animationend", h), () => {
        x.clearTimeout(y), i.removeEventListener("animationstart", S), i.removeEventListener("animationcancel", h), i.removeEventListener("animationend", h);
      };
    } else
      m("ANIMATION_END");
  }, [i, m]), {
    isPresent: ["mounted", "unmountSuspended"].includes(p),
    ref: v.useCallback((y) => {
      y && (a.current = getComputedStyle(y)), r(y);
    }, [])
  };
}
function Pu(n) {
  return (n == null ? void 0 : n.animationName) || "none";
}
function NR(n) {
  var a, s;
  let i = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? n.ref : (i = (s = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
var Nd = 0;
function MR() {
  v.useEffect(() => {
    const n = document.querySelectorAll("[data-radix-focus-guard]");
    return document.body.insertAdjacentElement("afterbegin", n[0] ?? s0()), document.body.insertAdjacentElement("beforeend", n[1] ?? s0()), Nd++, () => {
      Nd === 1 && document.querySelectorAll("[data-radix-focus-guard]").forEach((i) => i.remove()), Nd--;
    };
  }, []);
}
function s0() {
  const n = document.createElement("span");
  return n.setAttribute("data-radix-focus-guard", ""), n.tabIndex = 0, n.style.outline = "none", n.style.opacity = "0", n.style.position = "fixed", n.style.pointerEvents = "none", n;
}
var Un = function() {
  return Un = Object.assign || function(i) {
    for (var r, a = 1, s = arguments.length; a < s; a++) {
      r = arguments[a];
      for (var f in r) Object.prototype.hasOwnProperty.call(r, f) && (i[f] = r[f]);
    }
    return i;
  }, Un.apply(this, arguments);
};
function SS(n, i) {
  var r = {};
  for (var a in n) Object.prototype.hasOwnProperty.call(n, a) && i.indexOf(a) < 0 && (r[a] = n[a]);
  if (n != null && typeof Object.getOwnPropertySymbols == "function")
    for (var s = 0, a = Object.getOwnPropertySymbols(n); s < a.length; s++)
      i.indexOf(a[s]) < 0 && Object.prototype.propertyIsEnumerable.call(n, a[s]) && (r[a[s]] = n[a[s]]);
  return r;
}
function zR(n, i, r) {
  if (r || arguments.length === 2) for (var a = 0, s = i.length, f; a < s; a++)
    (f || !(a in i)) && (f || (f = Array.prototype.slice.call(i, 0, a)), f[a] = i[a]);
  return n.concat(f || Array.prototype.slice.call(i));
}
var Qu = "right-scroll-bar-position", Ju = "width-before-scroll-bar", jR = "with-scroll-bars-hidden", LR = "--removed-body-scroll-bar-size";
function Md(n, i) {
  return typeof n == "function" ? n(i) : n && (n.current = i), n;
}
function HR(n, i) {
  var r = v.useState(function() {
    return {
      // value
      value: n,
      // last callback
      callback: i,
      // "memoized" public interface
      facade: {
        get current() {
          return r.value;
        },
        set current(a) {
          var s = r.value;
          s !== a && (r.value = a, r.callback(a, s));
        }
      }
    };
  })[0];
  return r.callback = i, r.facade;
}
var VR = typeof window < "u" ? v.useLayoutEffect : v.useEffect, c0 = /* @__PURE__ */ new WeakMap();
function UR(n, i) {
  var r = HR(null, function(a) {
    return n.forEach(function(s) {
      return Md(s, a);
    });
  });
  return VR(function() {
    var a = c0.get(r);
    if (a) {
      var s = new Set(a), f = new Set(n), d = r.current;
      s.forEach(function(p) {
        f.has(p) || Md(p, null);
      }), f.forEach(function(p) {
        s.has(p) || Md(p, d);
      });
    }
    c0.set(r, n);
  }, [n]), r;
}
function $R(n) {
  return n;
}
function PR(n, i) {
  i === void 0 && (i = $R);
  var r = [], a = !1, s = {
    read: function() {
      if (a)
        throw new Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
      return r.length ? r[r.length - 1] : n;
    },
    useMedium: function(f) {
      var d = i(f, a);
      return r.push(d), function() {
        r = r.filter(function(p) {
          return p !== d;
        });
      };
    },
    assignSyncMedium: function(f) {
      for (a = !0; r.length; ) {
        var d = r;
        r = [], d.forEach(f);
      }
      r = {
        push: function(p) {
          return f(p);
        },
        filter: function() {
          return r;
        }
      };
    },
    assignMedium: function(f) {
      a = !0;
      var d = [];
      if (r.length) {
        var p = r;
        r = [], p.forEach(f), d = r;
      }
      var m = function() {
        var x = d;
        d = [], x.forEach(f);
      }, y = function() {
        return Promise.resolve().then(m);
      };
      y(), r = {
        push: function(x) {
          d.push(x), y();
        },
        filter: function(x) {
          return d = d.filter(x), r;
        }
      };
    }
  };
  return s;
}
function BR(n) {
  n === void 0 && (n = {});
  var i = PR(null);
  return i.options = Un({ async: !0, ssr: !1 }, n), i;
}
var xS = function(n) {
  var i = n.sideCar, r = SS(n, ["sideCar"]);
  if (!i)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var a = i.read();
  if (!a)
    throw new Error("Sidecar medium not found");
  return v.createElement(a, Un({}, r));
};
xS.isSideCarExport = !0;
function GR(n, i) {
  return n.useMedium(i), xS;
}
var bS = BR(), zd = function() {
}, gs = v.forwardRef(function(n, i) {
  var r = v.useRef(null), a = v.useState({
    onScrollCapture: zd,
    onWheelCapture: zd,
    onTouchMoveCapture: zd
  }), s = a[0], f = a[1], d = n.forwardProps, p = n.children, m = n.className, y = n.removeScrollBar, x = n.enabled, h = n.shards, S = n.sideCar, C = n.noRelative, w = n.noIsolation, _ = n.inert, R = n.allowPinchZoom, T = n.as, V = T === void 0 ? "div" : T, H = n.gapMode, N = SS(n, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), z = S, $ = UR([r, i]), U = Un(Un({}, N), s);
  return v.createElement(
    v.Fragment,
    null,
    x && v.createElement(z, { sideCar: bS, removeScrollBar: y, shards: h, noRelative: C, noIsolation: w, inert: _, setCallbacks: f, allowPinchZoom: !!R, lockRef: r, gapMode: H }),
    d ? v.cloneElement(v.Children.only(p), Un(Un({}, U), { ref: $ })) : v.createElement(V, Un({}, U, { className: m, ref: $ }), p)
  );
});
gs.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
gs.classNames = {
  fullWidth: Ju,
  zeroRight: Qu
};
var IR = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function qR() {
  if (!document)
    return null;
  var n = document.createElement("style");
  n.type = "text/css";
  var i = IR();
  return i && n.setAttribute("nonce", i), n;
}
function FR(n, i) {
  n.styleSheet ? n.styleSheet.cssText = i : n.appendChild(document.createTextNode(i));
}
function YR(n) {
  var i = document.head || document.getElementsByTagName("head")[0];
  i.appendChild(n);
}
var XR = function() {
  var n = 0, i = null;
  return {
    add: function(r) {
      n == 0 && (i = qR()) && (FR(i, r), YR(i)), n++;
    },
    remove: function() {
      n--, !n && i && (i.parentNode && i.parentNode.removeChild(i), i = null);
    }
  };
}, kR = function() {
  var n = XR();
  return function(i, r) {
    v.useEffect(function() {
      return n.add(i), function() {
        n.remove();
      };
    }, [i && r]);
  };
}, CS = function() {
  var n = kR(), i = function(r) {
    var a = r.styles, s = r.dynamic;
    return n(a, s), null;
  };
  return i;
}, KR = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, jd = function(n) {
  return parseInt(n || "", 10) || 0;
}, ZR = function(n) {
  var i = window.getComputedStyle(document.body), r = i[n === "padding" ? "paddingLeft" : "marginLeft"], a = i[n === "padding" ? "paddingTop" : "marginTop"], s = i[n === "padding" ? "paddingRight" : "marginRight"];
  return [jd(r), jd(a), jd(s)];
}, QR = function(n) {
  if (n === void 0 && (n = "margin"), typeof window > "u")
    return KR;
  var i = ZR(n), r = document.documentElement.clientWidth, a = window.innerWidth;
  return {
    left: i[0],
    top: i[1],
    right: i[2],
    gap: Math.max(0, a - r + i[2] - i[0])
  };
}, JR = CS(), Fo = "data-scroll-locked", WR = function(n, i, r, a) {
  var s = n.left, f = n.top, d = n.right, p = n.gap;
  return r === void 0 && (r = "margin"), `
  .`.concat(jR, ` {
   overflow: hidden `).concat(a, `;
   padding-right: `).concat(p, "px ").concat(a, `;
  }
  body[`).concat(Fo, `] {
    overflow: hidden `).concat(a, `;
    overscroll-behavior: contain;
    `).concat([
    i && "position: relative ".concat(a, ";"),
    r === "margin" && `
    padding-left: `.concat(s, `px;
    padding-top: `).concat(f, `px;
    padding-right: `).concat(d, `px;
    margin-left:0;
    margin-top:0;
    margin-right: `).concat(p, "px ").concat(a, `;
    `),
    r === "padding" && "padding-right: ".concat(p, "px ").concat(a, ";")
  ].filter(Boolean).join(""), `
  }
  
  .`).concat(Qu, ` {
    right: `).concat(p, "px ").concat(a, `;
  }
  
  .`).concat(Ju, ` {
    margin-right: `).concat(p, "px ").concat(a, `;
  }
  
  .`).concat(Qu, " .").concat(Qu, ` {
    right: 0 `).concat(a, `;
  }
  
  .`).concat(Ju, " .").concat(Ju, ` {
    margin-right: 0 `).concat(a, `;
  }
  
  body[`).concat(Fo, `] {
    `).concat(LR, ": ").concat(p, `px;
  }
`);
}, f0 = function() {
  var n = parseInt(document.body.getAttribute(Fo) || "0", 10);
  return isFinite(n) ? n : 0;
}, eT = function() {
  v.useEffect(function() {
    return document.body.setAttribute(Fo, (f0() + 1).toString()), function() {
      var n = f0() - 1;
      n <= 0 ? document.body.removeAttribute(Fo) : document.body.setAttribute(Fo, n.toString());
    };
  }, []);
}, tT = function(n) {
  var i = n.noRelative, r = n.noImportant, a = n.gapMode, s = a === void 0 ? "margin" : a;
  eT();
  var f = v.useMemo(function() {
    return QR(s);
  }, [s]);
  return v.createElement(JR, { styles: WR(f, !i, s, r ? "" : "!important") });
}, ep = !1;
if (typeof window < "u")
  try {
    var Bu = Object.defineProperty({}, "passive", {
      get: function() {
        return ep = !0, !0;
      }
    });
    window.addEventListener("test", Bu, Bu), window.removeEventListener("test", Bu, Bu);
  } catch {
    ep = !1;
  }
var Bo = ep ? { passive: !1 } : !1, nT = function(n) {
  return n.tagName === "TEXTAREA";
}, ES = function(n, i) {
  if (!(n instanceof Element))
    return !1;
  var r = window.getComputedStyle(n);
  return (
    // not-not-scrollable
    r[i] !== "hidden" && // contains scroll inside self
    !(r.overflowY === r.overflowX && !nT(n) && r[i] === "visible")
  );
}, lT = function(n) {
  return ES(n, "overflowY");
}, iT = function(n) {
  return ES(n, "overflowX");
}, d0 = function(n, i) {
  var r = i.ownerDocument, a = i;
  do {
    typeof ShadowRoot < "u" && a instanceof ShadowRoot && (a = a.host);
    var s = wS(n, a);
    if (s) {
      var f = _S(n, a), d = f[1], p = f[2];
      if (d > p)
        return !0;
    }
    a = a.parentNode;
  } while (a && a !== r.body);
  return !1;
}, oT = function(n) {
  var i = n.scrollTop, r = n.scrollHeight, a = n.clientHeight;
  return [
    i,
    r,
    a
  ];
}, rT = function(n) {
  var i = n.scrollLeft, r = n.scrollWidth, a = n.clientWidth;
  return [
    i,
    r,
    a
  ];
}, wS = function(n, i) {
  return n === "v" ? lT(i) : iT(i);
}, _S = function(n, i) {
  return n === "v" ? oT(i) : rT(i);
}, aT = function(n, i) {
  return n === "h" && i === "rtl" ? -1 : 1;
}, uT = function(n, i, r, a, s) {
  var f = aT(n, window.getComputedStyle(i).direction), d = f * a, p = r.target, m = i.contains(p), y = !1, x = d > 0, h = 0, S = 0;
  do {
    if (!p)
      break;
    var C = _S(n, p), w = C[0], _ = C[1], R = C[2], T = _ - R - f * w;
    (w || T) && wS(n, p) && (h += T, S += w);
    var V = p.parentNode;
    p = V && V.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? V.host : V;
  } while (
    // portaled content
    !m && p !== document.body || // self content
    m && (i.contains(p) || i === p)
  );
  return (x && Math.abs(h) < 1 || !x && Math.abs(S) < 1) && (y = !0), y;
}, Gu = function(n) {
  return "changedTouches" in n ? [n.changedTouches[0].clientX, n.changedTouches[0].clientY] : [0, 0];
}, p0 = function(n) {
  return [n.deltaX, n.deltaY];
}, g0 = function(n) {
  return n && "current" in n ? n.current : n;
}, sT = function(n, i) {
  return n[0] === i[0] && n[1] === i[1];
}, cT = function(n) {
  return `
  .block-interactivity-`.concat(n, ` {pointer-events: none;}
  .allow-interactivity-`).concat(n, ` {pointer-events: all;}
`);
}, fT = 0, Go = [];
function dT(n) {
  var i = v.useRef([]), r = v.useRef([0, 0]), a = v.useRef(), s = v.useState(fT++)[0], f = v.useState(CS)[0], d = v.useRef(n);
  v.useEffect(function() {
    d.current = n;
  }, [n]), v.useEffect(function() {
    if (n.inert) {
      document.body.classList.add("block-interactivity-".concat(s));
      var _ = zR([n.lockRef.current], (n.shards || []).map(g0), !0).filter(Boolean);
      return _.forEach(function(R) {
        return R.classList.add("allow-interactivity-".concat(s));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(s)), _.forEach(function(R) {
          return R.classList.remove("allow-interactivity-".concat(s));
        });
      };
    }
  }, [n.inert, n.lockRef.current, n.shards]);
  var p = v.useCallback(function(_, R) {
    if ("touches" in _ && _.touches.length === 2 || _.type === "wheel" && _.ctrlKey)
      return !d.current.allowPinchZoom;
    var T = Gu(_), V = r.current, H = "deltaX" in _ ? _.deltaX : V[0] - T[0], N = "deltaY" in _ ? _.deltaY : V[1] - T[1], z, $ = _.target, U = Math.abs(H) > Math.abs(N) ? "h" : "v";
    if ("touches" in _ && U === "h" && $.type === "range")
      return !1;
    var F = window.getSelection(), Z = F && F.anchorNode, W = Z ? Z === $ || Z.contains($) : !1;
    if (W)
      return !1;
    var ue = d0(U, $);
    if (!ue)
      return !0;
    if (ue ? z = U : (z = U === "v" ? "h" : "v", ue = d0(U, $)), !ue)
      return !1;
    if (!a.current && "changedTouches" in _ && (H || N) && (a.current = z), !z)
      return !0;
    var ie = a.current || z;
    return uT(ie, R, _, ie === "h" ? H : N);
  }, []), m = v.useCallback(function(_) {
    var R = _;
    if (!(!Go.length || Go[Go.length - 1] !== f)) {
      var T = "deltaY" in R ? p0(R) : Gu(R), V = i.current.filter(function(z) {
        return z.name === R.type && (z.target === R.target || R.target === z.shadowParent) && sT(z.delta, T);
      })[0];
      if (V && V.should) {
        R.cancelable && R.preventDefault();
        return;
      }
      if (!V) {
        var H = (d.current.shards || []).map(g0).filter(Boolean).filter(function(z) {
          return z.contains(R.target);
        }), N = H.length > 0 ? p(R, H[0]) : !d.current.noIsolation;
        N && R.cancelable && R.preventDefault();
      }
    }
  }, []), y = v.useCallback(function(_, R, T, V) {
    var H = { name: _, delta: R, target: T, should: V, shadowParent: pT(T) };
    i.current.push(H), setTimeout(function() {
      i.current = i.current.filter(function(N) {
        return N !== H;
      });
    }, 1);
  }, []), x = v.useCallback(function(_) {
    r.current = Gu(_), a.current = void 0;
  }, []), h = v.useCallback(function(_) {
    y(_.type, p0(_), _.target, p(_, n.lockRef.current));
  }, []), S = v.useCallback(function(_) {
    y(_.type, Gu(_), _.target, p(_, n.lockRef.current));
  }, []);
  v.useEffect(function() {
    return Go.push(f), n.setCallbacks({
      onScrollCapture: h,
      onWheelCapture: h,
      onTouchMoveCapture: S
    }), document.addEventListener("wheel", m, Bo), document.addEventListener("touchmove", m, Bo), document.addEventListener("touchstart", x, Bo), function() {
      Go = Go.filter(function(_) {
        return _ !== f;
      }), document.removeEventListener("wheel", m, Bo), document.removeEventListener("touchmove", m, Bo), document.removeEventListener("touchstart", x, Bo);
    };
  }, []);
  var C = n.removeScrollBar, w = n.inert;
  return v.createElement(
    v.Fragment,
    null,
    w ? v.createElement(f, { styles: cT(s) }) : null,
    C ? v.createElement(tT, { noRelative: n.noRelative, gapMode: n.gapMode }) : null
  );
}
function pT(n) {
  for (var i = null; n !== null; )
    n instanceof ShadowRoot && (i = n.host, n = n.host), n = n.parentNode;
  return i;
}
const gT = GR(bS, dT);
var ms = v.forwardRef(function(n, i) {
  return v.createElement(gs, Un({}, n, { ref: i, sideCar: gT }));
});
ms.classNames = gs.classNames;
var mT = function(n) {
  if (typeof document > "u")
    return null;
  var i = Array.isArray(n) ? n[0] : n;
  return i.ownerDocument.body;
}, Io = /* @__PURE__ */ new WeakMap(), Iu = /* @__PURE__ */ new WeakMap(), qu = {}, Ld = 0, RS = function(n) {
  return n && (n.host || RS(n.parentNode));
}, vT = function(n, i) {
  return i.map(function(r) {
    if (n.contains(r))
      return r;
    var a = RS(r);
    return a && n.contains(a) ? a : (console.error("aria-hidden", r, "in not contained inside", n, ". Doing nothing"), null);
  }).filter(function(r) {
    return !!r;
  });
}, hT = function(n, i, r, a) {
  var s = vT(i, Array.isArray(n) ? n : [n]);
  qu[r] || (qu[r] = /* @__PURE__ */ new WeakMap());
  var f = qu[r], d = [], p = /* @__PURE__ */ new Set(), m = new Set(s), y = function(h) {
    !h || p.has(h) || (p.add(h), y(h.parentNode));
  };
  s.forEach(y);
  var x = function(h) {
    !h || m.has(h) || Array.prototype.forEach.call(h.children, function(S) {
      if (p.has(S))
        x(S);
      else
        try {
          var C = S.getAttribute(a), w = C !== null && C !== "false", _ = (Io.get(S) || 0) + 1, R = (f.get(S) || 0) + 1;
          Io.set(S, _), f.set(S, R), d.push(S), _ === 1 && w && Iu.set(S, !0), R === 1 && S.setAttribute(r, "true"), w || S.setAttribute(a, "true");
        } catch (T) {
          console.error("aria-hidden: cannot operate on ", S, T);
        }
    });
  };
  return x(i), p.clear(), Ld++, function() {
    d.forEach(function(h) {
      var S = Io.get(h) - 1, C = f.get(h) - 1;
      Io.set(h, S), f.set(h, C), S || (Iu.has(h) || h.removeAttribute(a), Iu.delete(h)), C || h.removeAttribute(r);
    }), Ld--, Ld || (Io = /* @__PURE__ */ new WeakMap(), Io = /* @__PURE__ */ new WeakMap(), Iu = /* @__PURE__ */ new WeakMap(), qu = {});
  };
}, yT = function(n, i, r) {
  r === void 0 && (r = "data-aria-hidden");
  var a = Array.from(Array.isArray(n) ? n : [n]), s = mT(n);
  return s ? (a.push.apply(a, Array.from(s.querySelectorAll("[aria-live], script"))), hT(a, s, r, "aria-hidden")) : function() {
    return null;
  };
}, Np = "Dialog", [TS, OS] = sS(Np), [ST, wn] = TS(Np), AS = (n) => {
  const {
    __scopeDialog: i,
    children: r,
    open: a,
    defaultOpen: s,
    onOpenChange: f,
    modal: d = !0
  } = n, p = v.useRef(null), m = v.useRef(null), [y = !1, x] = nR({
    prop: a,
    defaultProp: s,
    onChange: f
  });
  return /* @__PURE__ */ E.jsx(
    ST,
    {
      scope: i,
      triggerRef: p,
      contentRef: m,
      contentId: Od(),
      titleId: Od(),
      descriptionId: Od(),
      open: y,
      onOpenChange: x,
      onOpenToggle: v.useCallback(() => x((h) => !h), [x]),
      modal: d,
      children: r
    }
  );
};
AS.displayName = Np;
var DS = "DialogTrigger", NS = v.forwardRef(
  (n, i) => {
    const { __scopeDialog: r, ...a } = n, s = wn(DS, r), f = El(i, s.triggerRef);
    return /* @__PURE__ */ E.jsx(
      wl.button,
      {
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": s.open,
        "aria-controls": s.contentId,
        "data-state": jp(s.open),
        ...a,
        ref: f,
        onClick: yl(n.onClick, s.onOpenToggle)
      }
    );
  }
);
NS.displayName = DS;
var Mp = "DialogPortal", [xT, MS] = TS(Mp, {
  forceMount: void 0
}), zS = (n) => {
  const { __scopeDialog: i, forceMount: r, children: a, container: s } = n, f = wn(Mp, i);
  return /* @__PURE__ */ E.jsx(xT, { scope: i, forceMount: r, children: v.Children.map(a, (d) => /* @__PURE__ */ E.jsx(ps, { present: r || f.open, children: /* @__PURE__ */ E.jsx(yS, { asChild: !0, container: s, children: d }) })) });
};
zS.displayName = Mp;
var is = "DialogOverlay", jS = v.forwardRef(
  (n, i) => {
    const r = MS(is, n.__scopeDialog), { forceMount: a = r.forceMount, ...s } = n, f = wn(is, n.__scopeDialog);
    return f.modal ? /* @__PURE__ */ E.jsx(ps, { present: a || f.open, children: /* @__PURE__ */ E.jsx(CT, { ...s, ref: i }) }) : null;
  }
);
jS.displayName = is;
var bT = /* @__PURE__ */ fS("DialogOverlay.RemoveScroll"), CT = v.forwardRef(
  (n, i) => {
    const { __scopeDialog: r, ...a } = n, s = wn(is, r);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside `RemoveScroll`
      // ie. when `Overlay` and `Content` are siblings
      /* @__PURE__ */ E.jsx(ms, { as: bT, allowPinchZoom: !0, shards: [s.contentRef], children: /* @__PURE__ */ E.jsx(
        wl.div,
        {
          "data-state": jp(s.open),
          ...a,
          ref: i,
          style: { pointerEvents: "auto", ...a.style }
        }
      ) })
    );
  }
), Ii = "DialogContent", LS = v.forwardRef(
  (n, i) => {
    const r = MS(Ii, n.__scopeDialog), { forceMount: a = r.forceMount, ...s } = n, f = wn(Ii, n.__scopeDialog);
    return /* @__PURE__ */ E.jsx(ps, { present: a || f.open, children: f.modal ? /* @__PURE__ */ E.jsx(ET, { ...s, ref: i }) : /* @__PURE__ */ E.jsx(wT, { ...s, ref: i }) });
  }
);
LS.displayName = Ii;
var ET = v.forwardRef(
  (n, i) => {
    const r = wn(Ii, n.__scopeDialog), a = v.useRef(null), s = El(i, r.contentRef, a);
    return v.useEffect(() => {
      const f = a.current;
      if (f) return yT(f);
    }, []), /* @__PURE__ */ E.jsx(
      HS,
      {
        ...n,
        ref: s,
        trapFocus: r.open,
        disableOutsidePointerEvents: !0,
        onCloseAutoFocus: yl(n.onCloseAutoFocus, (f) => {
          var d;
          f.preventDefault(), (d = r.triggerRef.current) == null || d.focus();
        }),
        onPointerDownOutside: yl(n.onPointerDownOutside, (f) => {
          const d = f.detail.originalEvent, p = d.button === 0 && d.ctrlKey === !0;
          (d.button === 2 || p) && f.preventDefault();
        }),
        onFocusOutside: yl(
          n.onFocusOutside,
          (f) => f.preventDefault()
        )
      }
    );
  }
), wT = v.forwardRef(
  (n, i) => {
    const r = wn(Ii, n.__scopeDialog), a = v.useRef(!1), s = v.useRef(!1);
    return /* @__PURE__ */ E.jsx(
      HS,
      {
        ...n,
        ref: i,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (f) => {
          var d, p;
          (d = n.onCloseAutoFocus) == null || d.call(n, f), f.defaultPrevented || (a.current || (p = r.triggerRef.current) == null || p.focus(), f.preventDefault()), a.current = !1, s.current = !1;
        },
        onInteractOutside: (f) => {
          var m, y;
          (m = n.onInteractOutside) == null || m.call(n, f), f.defaultPrevented || (a.current = !0, f.detail.originalEvent.type === "pointerdown" && (s.current = !0));
          const d = f.target;
          ((y = r.triggerRef.current) == null ? void 0 : y.contains(d)) && f.preventDefault(), f.detail.originalEvent.type === "focusin" && s.current && f.preventDefault();
        }
      }
    );
  }
), HS = v.forwardRef(
  (n, i) => {
    const { __scopeDialog: r, trapFocus: a, onOpenAutoFocus: s, onCloseAutoFocus: f, ...d } = n, p = wn(Ii, r), m = v.useRef(null), y = El(i, m);
    return MR(), /* @__PURE__ */ E.jsxs(E.Fragment, { children: [
      /* @__PURE__ */ E.jsx(
        vS,
        {
          asChild: !0,
          loop: !0,
          trapped: a,
          onMountAutoFocus: s,
          onUnmountAutoFocus: f,
          children: /* @__PURE__ */ E.jsx(
            gS,
            {
              role: "dialog",
              id: p.contentId,
              "aria-describedby": p.descriptionId,
              "aria-labelledby": p.titleId,
              "data-state": jp(p.open),
              ...d,
              ref: y,
              onDismiss: () => p.onOpenChange(!1)
            }
          )
        }
      ),
      /* @__PURE__ */ E.jsxs(E.Fragment, { children: [
        /* @__PURE__ */ E.jsx(RT, { titleId: p.titleId }),
        /* @__PURE__ */ E.jsx(OT, { contentRef: m, descriptionId: p.descriptionId })
      ] })
    ] });
  }
), zp = "DialogTitle", VS = v.forwardRef(
  (n, i) => {
    const { __scopeDialog: r, ...a } = n, s = wn(zp, r);
    return /* @__PURE__ */ E.jsx(wl.h2, { id: s.titleId, ...a, ref: i });
  }
);
VS.displayName = zp;
var US = "DialogDescription", $S = v.forwardRef(
  (n, i) => {
    const { __scopeDialog: r, ...a } = n, s = wn(US, r);
    return /* @__PURE__ */ E.jsx(wl.p, { id: s.descriptionId, ...a, ref: i });
  }
);
$S.displayName = US;
var PS = "DialogClose", BS = v.forwardRef(
  (n, i) => {
    const { __scopeDialog: r, ...a } = n, s = wn(PS, r);
    return /* @__PURE__ */ E.jsx(
      wl.button,
      {
        type: "button",
        ...a,
        ref: i,
        onClick: yl(n.onClick, () => s.onOpenChange(!1))
      }
    );
  }
);
BS.displayName = PS;
function jp(n) {
  return n ? "open" : "closed";
}
var GS = "DialogTitleWarning", [_T, IS] = J_(GS, {
  contentName: Ii,
  titleName: zp,
  docsSlug: "dialog"
}), RT = ({ titleId: n }) => {
  const i = IS(GS), r = `\`${i.contentName}\` requires a \`${i.titleName}\` for the component to be accessible for screen reader users.

If you want to hide the \`${i.titleName}\`, you can wrap it with our VisuallyHidden component.

For more information, see https://radix-ui.com/primitives/docs/components/${i.docsSlug}`;
  return v.useEffect(() => {
    n && (document.getElementById(n) || console.error(r));
  }, [r, n]), null;
}, TT = "DialogDescriptionWarning", OT = ({ contentRef: n, descriptionId: i }) => {
  const a = `Warning: Missing \`Description\` or \`aria-describedby={undefined}\` for {${IS(TT).contentName}}.`;
  return v.useEffect(() => {
    var f;
    const s = (f = n.current) == null ? void 0 : f.getAttribute("aria-describedby");
    i && s && (document.getElementById(i) || console.warn(a));
  }, [a, n, i]), null;
}, AT = AS, DT = NS, NT = zS, MT = jS, zT = LS, jT = VS, LT = $S, qS = BS, FS = "AlertDialog", [HT] = sS(FS, [
  OS
]), _l = OS(), YS = (n) => {
  const { __scopeAlertDialog: i, ...r } = n, a = _l(i);
  return /* @__PURE__ */ E.jsx(AT, { ...a, ...r, modal: !0 });
};
YS.displayName = FS;
var VT = "AlertDialogTrigger", UT = v.forwardRef(
  (n, i) => {
    const { __scopeAlertDialog: r, ...a } = n, s = _l(r);
    return /* @__PURE__ */ E.jsx(DT, { ...s, ...a, ref: i });
  }
);
UT.displayName = VT;
var $T = "AlertDialogPortal", XS = (n) => {
  const { __scopeAlertDialog: i, ...r } = n, a = _l(i);
  return /* @__PURE__ */ E.jsx(NT, { ...a, ...r });
};
XS.displayName = $T;
var PT = "AlertDialogOverlay", kS = v.forwardRef(
  (n, i) => {
    const { __scopeAlertDialog: r, ...a } = n, s = _l(r);
    return /* @__PURE__ */ E.jsx(MT, { ...s, ...a, ref: i });
  }
);
kS.displayName = PT;
var Yo = "AlertDialogContent", [BT, GT] = HT(Yo), IT = /* @__PURE__ */ rR("AlertDialogContent"), KS = v.forwardRef(
  (n, i) => {
    const { __scopeAlertDialog: r, children: a, ...s } = n, f = _l(r), d = v.useRef(null), p = El(i, d), m = v.useRef(null);
    return /* @__PURE__ */ E.jsx(
      _T,
      {
        contentName: Yo,
        titleName: ZS,
        docsSlug: "alert-dialog",
        children: /* @__PURE__ */ E.jsx(BT, { scope: r, cancelRef: m, children: /* @__PURE__ */ E.jsxs(
          zT,
          {
            role: "alertdialog",
            ...f,
            ...s,
            ref: p,
            onOpenAutoFocus: yl(s.onOpenAutoFocus, (y) => {
              var x;
              y.preventDefault(), (x = m.current) == null || x.focus({ preventScroll: !0 });
            }),
            onPointerDownOutside: (y) => y.preventDefault(),
            onInteractOutside: (y) => y.preventDefault(),
            children: [
              /* @__PURE__ */ E.jsx(IT, { children: a }),
              /* @__PURE__ */ E.jsx(YT, { contentRef: d })
            ]
          }
        ) })
      }
    );
  }
);
KS.displayName = Yo;
var ZS = "AlertDialogTitle", QS = v.forwardRef(
  (n, i) => {
    const { __scopeAlertDialog: r, ...a } = n, s = _l(r);
    return /* @__PURE__ */ E.jsx(jT, { ...s, ...a, ref: i });
  }
);
QS.displayName = ZS;
var JS = "AlertDialogDescription", WS = v.forwardRef((n, i) => {
  const { __scopeAlertDialog: r, ...a } = n, s = _l(r);
  return /* @__PURE__ */ E.jsx(LT, { ...s, ...a, ref: i });
});
WS.displayName = JS;
var qT = "AlertDialogAction", FT = v.forwardRef(
  (n, i) => {
    const { __scopeAlertDialog: r, ...a } = n, s = _l(r);
    return /* @__PURE__ */ E.jsx(qS, { ...s, ...a, ref: i });
  }
);
FT.displayName = qT;
var ex = "AlertDialogCancel", tx = v.forwardRef(
  (n, i) => {
    const { __scopeAlertDialog: r, ...a } = n, { cancelRef: s } = GT(ex, r), f = _l(r), d = El(i, s);
    return /* @__PURE__ */ E.jsx(qS, { ...f, ...a, ref: d });
  }
);
tx.displayName = ex;
var YT = ({ contentRef: n }) => {
  const i = `\`${Yo}\` requires a description for the component to be accessible for screen reader users.

You can add a description to the \`${Yo}\` by passing a \`${JS}\` component as a child, which also benefits sighted users by adding visible context to the dialog.

Alternatively, you can use your own component as a description by assigning it an \`id\` and passing the same value to the \`aria-describedby\` prop in \`${Yo}\`. If the description is confusing or duplicative for sighted users, you can use the \`@radix-ui/react-visually-hidden\` primitive as a wrapper around your description component.

For more information, see https://radix-ui.com/primitives/docs/components/alert-dialog`;
  return v.useEffect(() => {
    var a;
    document.getElementById(
      (a = n.current) == null ? void 0 : a.getAttribute("aria-describedby")
    ) || console.warn(i);
  }, [i, n]), null;
}, XT = YS, kT = XS, KT = kS, ZT = KS, QT = tx, JT = QS, WT = WS, nx = !!(typeof window < "u" && window.document && window.document.createElement), eO = Object.defineProperty, er = (n, i) => eO(n, "name", { value: i, configurable: !0 });
function Qe(n, i, { checkForDefaultPrevented: r = !0 } = {}) {
  return /* @__PURE__ */ er(function(s) {
    if (n == null || n(s), r === !1 || !s || !s.defaultPrevented)
      return i == null ? void 0 : i(s);
  }, "handleEvent");
}
er(Qe, "composeEventHandlers");
function tO(n) {
  var i;
  if (!nx)
    throw new Error("Cannot access window outside of the DOM");
  return ((i = n == null ? void 0 : n.ownerDocument) == null ? void 0 : i.defaultView) ?? window;
}
er(tO, "getOwnerWindow");
function tp(n) {
  if (!nx)
    throw new Error("Cannot access document outside of the DOM");
  return (n == null ? void 0 : n.ownerDocument) ?? document;
}
er(tp, "getOwnerDocument");
function lx(n, i = !1) {
  const { activeElement: r } = tp(n);
  if (!(r != null && r.nodeName))
    return null;
  if (ix(r) && r.contentDocument)
    return lx(r.contentDocument.body, i);
  if (i) {
    const a = r.getAttribute("aria-activedescendant");
    if (a) {
      const s = tp(r).getElementById(a);
      if (s)
        return s;
    }
  }
  return r;
}
er(lx, "getActiveElement");
function ix(n) {
  return n.tagName === "IFRAME";
}
er(ix, "isFrame");
var nO = Object.defineProperty, Lp = (n, i) => nO(n, "name", { value: i, configurable: !0 });
function np(n, i) {
  if (typeof n == "function")
    return n(i);
  n != null && (n.current = i);
}
Lp(np, "setRef");
function ox(...n) {
  return (i) => {
    let r = !1;
    const a = n.map((s) => {
      const f = np(s, i);
      return !r && typeof f == "function" && (r = !0), f;
    });
    if (r)
      return () => {
        for (let s = 0; s < a.length; s++) {
          const f = a[s];
          typeof f == "function" ? f() : np(n[s], null);
        }
      };
  };
}
Lp(ox, "composeRefs");
function vs(...n) {
  return v.useCallback(ox(...n), n);
}
Lp(vs, "useComposedRefs");
var lO = Object.defineProperty, fn = (n, i) => lO(n, "name", { value: i, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function iO(n, i) {
  const r = v.createContext(i);
  r.displayName = n + "Context";
  const a = /* @__PURE__ */ fn((f) => {
    const { children: d, ...p } = f, m = v.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ E.jsx(r.Provider, { value: m, children: d });
  }, "Provider");
  a.displayName = n + "Provider";
  function s(f, d = {}) {
    const { optional: p = !1 } = d, m = v.useContext(r);
    if (m) return m;
    if (i !== void 0) return i;
    if (!p)
      throw new Error(`\`${f}\` must be used within \`${n}\``);
  }
  return fn(s, "useContext"), [a, s];
}
fn(iO, "createContext");
// @__NO_SIDE_EFFECTS__
function rx(n, i = []) {
  let r = [];
  function a(f, d) {
    const p = v.createContext(d);
    p.displayName = f + "Context";
    const m = r.length;
    r = [...r, d];
    const y = /* @__PURE__ */ fn((h) => {
      var T;
      const { scope: S, children: C, ...w } = h, _ = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[m]) || p, R = v.useMemo(() => w, Object.values(w));
      return /* @__PURE__ */ E.jsx(_.Provider, { value: R, children: C });
    }, "Provider");
    y.displayName = f + "Provider";
    function x(h, S, C = {}) {
      var T;
      const { optional: w = !1 } = C, _ = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[m]) || p, R = v.useContext(_);
      if (R) return R;
      if (d !== void 0) return d;
      if (!w)
        throw new Error(`\`${h}\` must be used within \`${f}\``);
    }
    return fn(x, "useContext"), [y, x];
  }
  fn(a, "createContext");
  const s = /* @__PURE__ */ fn(() => {
    const f = r.map((d) => v.createContext(d));
    return /* @__PURE__ */ fn(function(p) {
      const m = (p == null ? void 0 : p[n]) || f;
      return v.useMemo(
        () => ({ [`__scope${n}`]: { ...p, [n]: m } }),
        [p, m]
      );
    }, "useScope");
  }, "createScope");
  return s.scopeName = n, [a, ax(s, ...i)];
}
fn(rx, "createContextScope");
function ax(...n) {
  const i = n[0];
  if (n.length === 1) return i;
  const r = /* @__PURE__ */ fn(() => {
    const a = n.map((s) => ({
      useScope: s(),
      scopeName: s.scopeName
    }));
    return /* @__PURE__ */ fn(function(f) {
      const d = a.reduce((p, { useScope: m, scopeName: y }) => {
        const h = m(f)[`__scope${y}`];
        return { ...p, ...h };
      }, {});
      return v.useMemo(() => ({ [`__scope${i.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = i.scopeName, r;
}
fn(ax, "composeContextScopes");
var et = globalThis != null && globalThis.document ? v.useLayoutEffect : () => {
}, oO = Object.defineProperty, rO = (n, i) => oO(n, "name", { value: i, configurable: !0 }), aO = Ut[" useId ".trim().toString()] || (() => {
}), uO = 0;
function Qo(n) {
  const [i, r] = v.useState(aO());
  return et(() => {
    n || r((a) => a ?? String(uO++));
  }, [n]), n || (i ? `radix-${i}` : "");
}
rO(Qo, "useId");
var sO = Object.defineProperty, cO = (n, i) => sO(n, "name", { value: i, configurable: !0 }), m0 = Ut[" useEffectEvent ".trim().toString()], v0 = Ut[" useInsertionEffect ".trim().toString()];
function ux(n) {
  if (typeof m0 == "function")
    return m0(n);
  const i = v.useRef(() => {
    throw new Error("Cannot call an event handler while rendering.");
  });
  return typeof v0 == "function" ? v0(() => {
    i.current = n;
  }) : et(() => {
    i.current = n;
  }), v.useMemo(() => ((...r) => {
    var a;
    return (a = i.current) == null ? void 0 : a.call(i, ...r);
  }), []);
}
cO(ux, "useEffectEvent");
var fO = Object.defineProperty, ra = (n, i) => fO(n, "name", { value: i, configurable: !0 }), dO = Ut[" useInsertionEffect ".trim().toString()] || et;
function os({
  prop: n,
  defaultProp: i,
  onChange: r = /* @__PURE__ */ ra(() => {
  }, "onChange"),
  caller: a
}) {
  const [s, f, d] = sx({
    defaultProp: i,
    onChange: r
  }), p = n !== void 0, m = p ? n : s, y = v.useCallback(
    (x) => {
      var h;
      if (p) {
        const S = cx(x) ? x(n) : x;
        S !== n && ((h = d.current) == null || h.call(d, S));
      } else
        f(x);
    },
    [p, n, f, d]
  );
  return [m, y];
}
ra(os, "useControllableState");
function sx({
  defaultProp: n,
  onChange: i
}) {
  const [r, a] = v.useState(n), s = v.useRef(r), f = v.useRef(i);
  return dO(() => {
    f.current = i;
  }, [i]), v.useEffect(() => {
    var d;
    s.current !== r && ((d = f.current) == null || d.call(f, r), s.current = r);
  }, [r, s]), [r, a, f];
}
ra(sx, "useUncontrolledState");
function cx(n) {
  return typeof n == "function";
}
ra(cx, "isFunction");
var h0 = Symbol("RADIX:SYNC_STATE");
function pO(n, i, r, a) {
  const { prop: s, defaultProp: f, onChange: d, caller: p } = i, m = s !== void 0, y = ux(d), x = [{ ...r, state: f }];
  a && x.push(a);
  const [h, S] = v.useReducer(
    (R, T) => {
      if (T.type === h0)
        return { ...R, state: T.state };
      const V = n(R, T);
      return m && !Object.is(V.state, R.state) && y(V.state), V;
    },
    ...x
  ), C = h.state, w = v.useRef(C);
  v.useEffect(() => {
    w.current !== C && (w.current = C, m || y(C));
  }, [C, w, m]);
  const _ = v.useMemo(() => s !== void 0 ? { ...h, state: s } : h, [h, s]);
  return v.useEffect(() => {
    m && !Object.is(s, h.state) && S({ type: h0, state: s });
  }, [s, h.state, m]), [_, S];
}
ra(pO, "useControllableStateReducer");
var gO = Object.defineProperty, Hp = (n, i) => gO(n, "name", { value: i, configurable: !0 });
function lp(n, i) {
  if (typeof n == "function")
    return n(i);
  n != null && (n.current = i);
}
Hp(lp, "setRef");
function fx(...n) {
  return (i) => {
    let r = !1;
    const a = n.map((s) => {
      const f = lp(s, i);
      return !r && typeof f == "function" && (r = !0), f;
    });
    if (r)
      return () => {
        for (let s = 0; s < a.length; s++) {
          const f = a[s];
          typeof f == "function" ? f() : lp(n[s], null);
        }
      };
  };
}
Hp(fx, "composeRefs");
function Vp(...n) {
  return v.useCallback(fx(...n), n);
}
Hp(Vp, "useComposedRefs");
var mO = Object.defineProperty, dx = (n, i) => mO(n, "name", { value: i, configurable: !0 });
function vO(n) {
  return !(!n || {}.toString.call(n) !== "[object Function]");
}
dx(vO, "isFunction");
function px(n) {
  return typeof n == "object" && n !== null && "then" in n;
}
dx(px, "isPromiseLike");
var hO = Object.defineProperty, gx = (n, i) => hO(n, "name", { value: i, configurable: !0 }), y0 = Ut[" use ".trim().toString()], yO = Symbol.for("react.lazy");
function Rl(n) {
  return n != null && typeof n == "object" && "$$typeof" in n && n.$$typeof === yO && "_payload" in n && px(n._payload);
}
gx(Rl, "isLazyComponent");
function pi(n) {
  let i = n;
  for (; Rl(i) && typeof y0 == "function"; )
    i = y0(i._payload);
  return i;
}
gx(pi, "useUnwrappedLazy");
var SO = Object.defineProperty, qn = (n, i) => SO(n, "name", { value: i, configurable: !0 }), S0 = Ut[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function mx(n) {
  const i = v.forwardRef((r, a) => {
    let { children: s, ...f } = r, d = null, p = !1;
    const m = [];
    s = pi(s), v.Children.forEach(s, (S) => {
      var C;
      if (Sx(S)) {
        p = !0;
        const w = S;
        let _ = "child" in w.props ? w.props.child : w.props.children;
        for (; Rl(_) && typeof S0 == "function"; )
          _ = S0(_._payload);
        d = bO(w, _), m.push((C = d == null ? void 0 : d.props) == null ? void 0 : C.children);
      } else
        m.push(S);
    }), d ? d = v.cloneElement(d, void 0, m) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && v.Children.count(s) === 1 && v.isValidElement(s) && (d = s)
    );
    const y = d ? yx(d) : void 0, x = Vp(a, y);
    if (!d) {
      if (s || s === 0)
        throw new Error(
          p ? EO(n) : CO(n)
        );
      return s;
    }
    const h = hx(f, d.props ?? {});
    return d.type !== v.Fragment && (h.ref = a ? x : y), v.cloneElement(d, h);
  });
  return i.displayName = `${n}.Slot`, i;
}
qn(mx, "createSlot");
var vx = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function xO(n) {
  const i = /* @__PURE__ */ qn((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return i.displayName = `${n}.Slottable`, i.__radixId = vx, i;
}
qn(xO, "createSlottable");
var bO = /* @__PURE__ */ qn((n, i) => "child" in n.props ? v.isValidElement(i) ? v.cloneElement(i, void 0, n.props.children(i.props.children)) : null : v.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function hx(n, i) {
  const r = { ...i };
  for (const a in i) {
    const s = n[a], f = i[a];
    /^on[A-Z]/.test(a) ? s && f ? r[a] = (...p) => {
      const m = f(...p);
      return s(...p), m;
    } : s && (r[a] = s) : a === "style" ? r[a] = { ...s, ...f } : a === "className" ? r[a] = [s, f].filter(Boolean).join(" ") : a === "aria-describedby" && (r[a] = xx(f, s));
  }
  return { ...n, ...r };
}
qn(hx, "mergeProps");
function yx(n) {
  var a, s;
  let i = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? n.ref : (i = (s = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
qn(yx, "getElementRef");
function Sx(n) {
  return v.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === vx;
}
qn(Sx, "isSlottable");
function xx(...n) {
  const i = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of String(r).trim().split(/\s+/))
        a && i.add(a);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
qn(xx, "concatAriaDescribedby");
var CO = /* @__PURE__ */ qn((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), EO = /* @__PURE__ */ qn((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), wO = Object.defineProperty, _O = (n, i) => wO(n, "name", { value: i, configurable: !0 }), RO = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], TO = RO.reduce((n, i) => {
  const r = /* @__PURE__ */ mx(`Primitive.${i}`), a = v.forwardRef((s, f) => {
    const { asChild: d, ...p } = s, m = d ? r : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ E.jsx(m, { ...p, ref: f });
  });
  return a.displayName = `Primitive.${i}`, { ...n, [i]: a };
}, {});
function bx(n, i) {
  n && Wt.flushSync(() => n.dispatchEvent(i));
}
_O(bx, "dispatchDiscreteCustomEvent");
var OO = Object.defineProperty, AO = (n, i) => OO(n, "name", { value: i, configurable: !0 }), x0 = Ut[" useInsertionEffect ".trim().toString()];
function Bn(n) {
  const i = v.useRef(n);
  return typeof x0 == "function" ? x0(() => {
    i.current = n;
  }) : et(() => {
    i.current = n;
  }), v.useMemo(() => ((...r) => {
    var a;
    return (a = i.current) == null ? void 0 : a.call(i, ...r);
  }), []);
}
AO(Bn, "useCallbackRef");
var DO = Object.defineProperty, at = (n, i) => DO(n, "name", { value: i, configurable: !0 }), ip = "dismissableLayer.update", NO = "dismissableLayer.pointerDownOutside", MO = "dismissableLayer.focusOutside", b0, Cx = v.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set(),
  // Outside elements that belong to a layer's own dismiss affordance (eg, a
  // dialog overlay). Pressing them should dismiss the layer regardless of
  // whether or not they stop propagation.
  //
  // See https://github.com/radix-ui/primitives/issues/3346
  dismissableSurfaces: /* @__PURE__ */ new Set()
}), Ex = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ at(function(i, r) {
    const {
      disableOutsidePointerEvents: a = !1,
      deferPointerDownOutside: s = !1,
      onEscapeKeyDown: f,
      onPointerDownOutside: d,
      onFocusOutside: p,
      onInteractOutside: m,
      onDismiss: y,
      ...x
    } = i, h = v.useContext(Cx), [S, C] = v.useState(null), w = (S == null ? void 0 : S.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, _] = v.useState({}), R = Vp(r, C), T = Array.from(h.layers), [V] = [
      ...h.layersWithOutsidePointerEventsDisabled
    ].slice(-1), H = V ? T.indexOf(V) : -1, N = S ? T.indexOf(S) : -1, z = h.layersWithOutsidePointerEventsDisabled.size > 0 || a, $ = N >= H, U = v.useRef(!1), F = _x(
      (ie) => {
        d == null || d(ie), m == null || m(ie), ie.defaultPrevented || y == null || y();
      },
      {
        ownerDocument: w,
        deferPointerDownOutside: s,
        isDeferredPointerDownOutsideRef: U,
        dismissableSurfaces: h.dismissableSurfaces,
        shouldHandlePointerDownOutside: v.useCallback(
          (ie) => {
            if (!(ie instanceof Node))
              return !1;
            const de = [...h.branches].some(
              (ge) => ge.contains(ie)
            );
            return $ && !de;
          },
          [h.branches, $]
        )
      }
    ), Z = Rx((ie) => {
      if (s && U.current)
        return;
      const de = ie.target;
      [...h.branches].some((me) => me.contains(de)) || (p == null || p(ie), m == null || m(ie), ie.defaultPrevented || y == null || y());
    }, w), W = S ? N === T.length - 1 : !1, ue = Bn((ie) => {
      ie.key === "Escape" && (ie.isComposing || ie.keyCode === 229 || (f == null || f(ie), !ie.defaultPrevented && y && (ie.preventDefault(), y())));
    });
    return v.useEffect(() => {
      if (W)
        return w.addEventListener("keydown", ue, { capture: !0 }), () => w.removeEventListener("keydown", ue, { capture: !0 });
    }, [w, W, ue]), v.useEffect(() => {
      if (S)
        return a && (h.layersWithOutsidePointerEventsDisabled.size === 0 && (b0 = w.body.style.pointerEvents, w.body.style.pointerEvents = "none"), h.layersWithOutsidePointerEventsDisabled.add(S)), h.layers.add(S), op(), () => {
          a && (h.layersWithOutsidePointerEventsDisabled.delete(S), h.layersWithOutsidePointerEventsDisabled.size === 0 && (w.body.style.pointerEvents = b0));
        };
    }, [S, w, a, h]), v.useEffect(() => () => {
      S && (h.layers.delete(S), h.layersWithOutsidePointerEventsDisabled.delete(S), op());
    }, [S, h]), v.useEffect(() => {
      const ie = /* @__PURE__ */ at(() => _({}), "handleUpdate");
      return document.addEventListener(ip, ie), () => document.removeEventListener(ip, ie);
    }, []), /* @__PURE__ */ E.jsx(
      TO.div,
      {
        ...x,
        ref: R,
        style: {
          pointerEvents: z ? $ ? "auto" : "none" : void 0,
          ...i.style
        },
        onFocusCapture: Qe(i.onFocusCapture, Z.onFocusCapture),
        onBlurCapture: Qe(i.onBlurCapture, Z.onBlurCapture),
        onPointerDownCapture: Qe(
          i.onPointerDownCapture,
          F.onPointerDownCapture
        )
      }
    );
  }, "DismissableLayer")
), C0 = /* @__PURE__ */ at(() => {
}, "NOOP_CLICK_LISTENER_FOR_IOS_SAFARI_TAPS");
function wx() {
  const n = v.useContext(Cx), [i, r] = v.useState(null);
  return v.useEffect(() => {
    if (i)
      return n.dismissableSurfaces.add(i), i.addEventListener("click", C0), () => {
        n.dismissableSurfaces.delete(i), i.removeEventListener("click", C0);
      };
  }, [i, n.dismissableSurfaces]), r;
}
at(wx, "useDismissableLayerSurface");
var zO = /* @__PURE__ */ at(() => !0, "IS_TRUE");
function _x(n, i) {
  const {
    ownerDocument: r = globalThis == null ? void 0 : globalThis.document,
    deferPointerDownOutside: a = !1,
    isDeferredPointerDownOutsideRef: s,
    dismissableSurfaces: f,
    shouldHandlePointerDownOutside: d = zO
  } = i, p = Bn(n), m = v.useRef(!1), y = v.useRef(!1), x = v.useRef(/* @__PURE__ */ new Map()), h = v.useRef((S) => {
  });
  return v.useEffect(() => {
    let S = !0;
    const C = /* @__PURE__ */ new Set();
    function w() {
      y.current = !1, s.current = !1, x.current.clear();
    }
    at(w, "resetOutsideInteraction");
    function _() {
      return Array.from(x.current.values()).some(Boolean);
    }
    at(_, "isOutsideInteractionIntercepted");
    function R(z) {
      if (!y.current)
        return;
      const $ = z.target;
      if ($ instanceof Node && [...f].some((F) => F.contains($)) || x.current.set(z.type, !0), z.type === "click") {
        const F = window.setTimeout(() => {
          C.delete(F), y.current && h.current(z);
        }, 0);
        C.add(F);
      }
    }
    at(R, "handleInteractionCapture");
    function T(z) {
      y.current && x.current.set(z.type, !1);
    }
    at(T, "handleInteractionBubble");
    const V = /* @__PURE__ */ at((z) => {
      if (z.target && !m.current) {
        let $ = function() {
          r.removeEventListener("click", h.current);
          const F = _();
          w(), F || Up(
            NO,
            p,
            U,
            { discrete: !0 }
          );
        };
        if (at($, "handleAndDispatchPointerDownOutsideEvent"), !d(z.target)) {
          r.removeEventListener("click", h.current), w(), m.current = !1;
          return;
        }
        const U = { originalEvent: z };
        y.current = !0, s.current = a && z.button === 0, x.current.clear(), !a || z.button !== 0 ? $() : (r.removeEventListener("click", h.current), h.current = (F) => {
          if (F.isTrusted) {
            $();
            return;
          }
          queueMicrotask(() => {
            S && y.current && $();
          });
        }, r.addEventListener("click", h.current, { once: !0 }));
      } else
        r.removeEventListener("click", h.current), w();
      m.current = !1;
    }, "handlePointerDown"), H = [
      "pointerup",
      "mousedown",
      "mouseup",
      "touchstart",
      "touchend",
      "click"
    ];
    for (const z of H)
      r.addEventListener(z, R, !0), r.addEventListener(z, T);
    const N = window.setTimeout(() => {
      C.delete(N), r.addEventListener("pointerdown", V);
    }, 0);
    return C.add(N), () => {
      S = !1, w();
      for (const z of C)
        window.clearTimeout(z);
      r.removeEventListener("pointerdown", V), r.removeEventListener("click", h.current);
      for (const z of H)
        r.removeEventListener(z, R, !0), r.removeEventListener(z, T);
    };
  }, [
    r,
    p,
    a,
    s,
    f,
    d
  ]), {
    // ensures we check React component tree (not just DOM tree)
    onPointerDownCapture: /* @__PURE__ */ at(() => m.current = !0, "onPointerDownCapture")
  };
}
at(_x, "usePointerDownOutside");
function Rx(n, i = globalThis == null ? void 0 : globalThis.document) {
  const r = Bn(n), a = v.useRef(!1);
  return v.useEffect(() => {
    const s = /* @__PURE__ */ at((f) => {
      f.target && !a.current && Up(MO, r, { originalEvent: f }, {
        discrete: !1
      });
    }, "handleFocus");
    return i.addEventListener("focusin", s), () => i.removeEventListener("focusin", s);
  }, [i, r]), {
    onFocusCapture: /* @__PURE__ */ at(() => a.current = !0, "onFocusCapture"),
    onBlurCapture: /* @__PURE__ */ at(() => a.current = !1, "onBlurCapture")
  };
}
at(Rx, "useFocusOutside");
function op() {
  const n = new CustomEvent(ip);
  document.dispatchEvent(n);
}
at(op, "dispatchUpdate");
function Up(n, i, r, { discrete: a }) {
  const s = r.originalEvent.target, f = new CustomEvent(n, { bubbles: !1, cancelable: !0, detail: r });
  i && s.addEventListener(n, i, { once: !0 }), a ? bx(s, f) : s.dispatchEvent(f);
}
at(Up, "handleAndDispatchCustomEvent");
var jO = Object.defineProperty, $p = (n, i) => jO(n, "name", { value: i, configurable: !0 });
function rp(n, i) {
  if (typeof n == "function")
    return n(i);
  n != null && (n.current = i);
}
$p(rp, "setRef");
function Tx(...n) {
  return (i) => {
    let r = !1;
    const a = n.map((s) => {
      const f = rp(s, i);
      return !r && typeof f == "function" && (r = !0), f;
    });
    if (r)
      return () => {
        for (let s = 0; s < a.length; s++) {
          const f = a[s];
          typeof f == "function" ? f() : rp(n[s], null);
        }
      };
  };
}
$p(Tx, "composeRefs");
function Pp(...n) {
  return v.useCallback(Tx(...n), n);
}
$p(Pp, "useComposedRefs");
var LO = Object.defineProperty, Fn = (n, i) => LO(n, "name", { value: i, configurable: !0 }), E0 = Ut[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function Ox(n) {
  const i = v.forwardRef((r, a) => {
    let { children: s, ...f } = r, d = null, p = !1;
    const m = [];
    s = pi(s), v.Children.forEach(s, (S) => {
      var C;
      if (Mx(S)) {
        p = !0;
        const w = S;
        let _ = "child" in w.props ? w.props.child : w.props.children;
        for (; Rl(_) && typeof E0 == "function"; )
          _ = E0(_._payload);
        d = VO(w, _), m.push((C = d == null ? void 0 : d.props) == null ? void 0 : C.children);
      } else
        m.push(S);
    }), d ? d = v.cloneElement(d, void 0, m) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && v.Children.count(s) === 1 && v.isValidElement(s) && (d = s)
    );
    const y = d ? Nx(d) : void 0, x = Pp(a, y);
    if (!d) {
      if (s || s === 0)
        throw new Error(
          p ? $O(n) : UO(n)
        );
      return s;
    }
    const h = Dx(f, d.props ?? {});
    return d.type !== v.Fragment && (h.ref = a ? x : y), v.cloneElement(d, h);
  });
  return i.displayName = `${n}.Slot`, i;
}
Fn(Ox, "createSlot");
var Ax = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function HO(n) {
  const i = /* @__PURE__ */ Fn((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return i.displayName = `${n}.Slottable`, i.__radixId = Ax, i;
}
Fn(HO, "createSlottable");
var VO = /* @__PURE__ */ Fn((n, i) => "child" in n.props ? v.isValidElement(i) ? v.cloneElement(i, void 0, n.props.children(i.props.children)) : null : v.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function Dx(n, i) {
  const r = { ...i };
  for (const a in i) {
    const s = n[a], f = i[a];
    /^on[A-Z]/.test(a) ? s && f ? r[a] = (...p) => {
      const m = f(...p);
      return s(...p), m;
    } : s && (r[a] = s) : a === "style" ? r[a] = { ...s, ...f } : a === "className" ? r[a] = [s, f].filter(Boolean).join(" ") : a === "aria-describedby" && (r[a] = zx(f, s));
  }
  return { ...n, ...r };
}
Fn(Dx, "mergeProps");
function Nx(n) {
  var a, s;
  let i = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? n.ref : (i = (s = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
Fn(Nx, "getElementRef");
function Mx(n) {
  return v.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === Ax;
}
Fn(Mx, "isSlottable");
function zx(...n) {
  const i = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of String(r).trim().split(/\s+/))
        a && i.add(a);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
Fn(zx, "concatAriaDescribedby");
var UO = /* @__PURE__ */ Fn((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), $O = /* @__PURE__ */ Fn((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), PO = Object.defineProperty, BO = (n, i) => PO(n, "name", { value: i, configurable: !0 }), GO = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], IO = GO.reduce((n, i) => {
  const r = /* @__PURE__ */ Ox(`Primitive.${i}`), a = v.forwardRef((s, f) => {
    const { asChild: d, ...p } = s, m = d ? r : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ E.jsx(m, { ...p, ref: f });
  });
  return a.displayName = `Primitive.${i}`, { ...n, [i]: a };
}, {});
function qO(n, i) {
  n && Wt.flushSync(() => n.dispatchEvent(i));
}
BO(qO, "dispatchDiscreteCustomEvent");
var FO = Object.defineProperty, ot = (n, i) => FO(n, "name", { value: i, configurable: !0 }), Hd = "focusScope.autoFocusOnMount", Vd = "focusScope.autoFocusOnUnmount", w0 = { bubbles: !1, cancelable: !0 }, jx = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ ot(function(i, r) {
    const {
      loop: a = !1,
      trapped: s = !1,
      branches: f,
      onMountAutoFocus: d,
      onUnmountAutoFocus: p,
      ...m
    } = i, [y, x] = v.useState(null), h = Bn(d), S = Bn(p), C = v.useRef(null), w = Pp(r, x), _ = v.useRef(f);
    v.useEffect(() => {
      _.current = f;
    });
    const R = v.useCallback(
      (H) => {
        if (!H)
          return !1;
        if (y != null && y.contains(H))
          return !0;
        const N = _.current;
        return N ? N.some((z) => z.contains(H)) : !1;
      },
      [y]
    ), T = v.useRef({
      paused: !1,
      pause() {
        this.paused = !0;
      },
      resume() {
        this.paused = !1;
      }
    }).current;
    v.useEffect(() => {
      if (!s)
        return;
      function H(U) {
        if (T.paused || !y)
          return;
        const F = U.target;
        R(F) ? C.current = F : vl(C.current, { select: !0 });
      }
      ot(H, "handleFocusIn");
      function N(U) {
        if (T.paused || !y)
          return;
        const F = U.relatedTarget;
        F !== null && (R(F) || vl(C.current, { select: !0 }));
      }
      ot(N, "handleFocusOut");
      function z(U) {
        if (document.activeElement === document.body && !R(C.current)) {
          for (const Z of U)
            if (Z.removedNodes.length > 0) {
              vl(y);
              return;
            }
        }
      }
      ot(z, "handleMutations"), document.addEventListener("focusin", H), document.addEventListener("focusout", N);
      const $ = new MutationObserver(z);
      return y && $.observe(y, { childList: !0, subtree: !0 }), () => {
        document.removeEventListener("focusin", H), document.removeEventListener("focusout", N), $.disconnect();
      };
    }, [s, y, T.paused, R]), v.useEffect(() => {
      if (y) {
        _0.add(T);
        const H = document.activeElement;
        if (!y.contains(H)) {
          const z = new CustomEvent(Hd, w0);
          y.addEventListener(Hd, h), y.dispatchEvent(z), z.defaultPrevented || (Ux(Ix(Bp(y)), { select: !0 }), document.activeElement === H && vl(y));
        }
        return () => {
          y.removeEventListener(Hd, h);
          const z = y.ownerDocument, $ = CustomEvent;
          setTimeout(() => {
            const U = new $(Vd, w0);
            y.addEventListener(Vd, S), y.dispatchEvent(U), U.defaultPrevented || vl(H ?? z.body, { select: !0 }), y.removeEventListener(Vd, S), _0.remove(T);
          }, 0);
        };
      }
    }, [y, h, S, T]);
    const V = v.useCallback(
      (H) => {
        if (!a && !s || T.paused || H.nativeEvent.isComposing || H.keyCode === 229)
          return;
        const N = H.key === "Tab" && !H.altKey && !H.ctrlKey && !H.metaKey, z = document.activeElement;
        if (N && z) {
          const $ = H.currentTarget, [U, F] = $x($);
          U && F ? !H.shiftKey && z === F ? (H.preventDefault(), a && vl(U, { select: !0 })) : H.shiftKey && z === U && (H.preventDefault(), a && vl(F, { select: !0 })) : z === $ && H.preventDefault();
        }
      },
      [a, s, T.paused]
    );
    return /* @__PURE__ */ E.jsx(IO.div, { tabIndex: -1, ...m, ref: w, onKeyDown: V });
  }, "FocusScope")
), Lx = v.createContext(null);
function Hx({ registry: n, children: i }) {
  return n ? /* @__PURE__ */ E.jsx(Lx.Provider, { value: n, children: i }) : i;
}
ot(Hx, "FocusScopeBranchProvider");
function Vx() {
  const [n, i] = v.useState([]), r = v.useMemo(
    () => ({
      add: /* @__PURE__ */ ot((a) => i((s) => s.includes(a) ? s : [...s, a]), "add"),
      remove: /* @__PURE__ */ ot((a) => i((s) => s.filter((f) => f !== a)), "remove")
    }),
    []
  );
  return { nodes: n, registry: r };
}
ot(Vx, "useFocusScopeBranchRegistry");
function YO(n) {
  const i = v.useContext(Lx);
  v.useEffect(() => {
    if (!(!n || !i))
      return i.add(n), () => i.remove(n);
  }, [n, i]);
}
ot(YO, "useFocusScopeBranch");
function Ux(n, { select: i = !1 } = {}) {
  const r = document.activeElement;
  for (const a of n)
    if (vl(a, { select: i }), document.activeElement !== r) return;
}
ot(Ux, "focusFirst");
function $x(n) {
  const i = Bp(n), r = ap(i, n), a = ap(i.reverse(), n);
  return [r, a];
}
ot($x, "getTabbableEdges");
function Bp(n) {
  const i = [], a = n.ownerDocument.createTreeWalker(n, NodeFilter.SHOW_ELEMENT, {
    acceptNode: /* @__PURE__ */ ot((s) => {
      const f = s.tagName === "INPUT" && s.type === "hidden";
      return s.disabled || s.hidden || f ? NodeFilter.FILTER_SKIP : s.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }, "acceptNode")
  });
  for (; a.nextNode(); )
    i.push(a.currentNode);
  return i;
}
ot(Bp, "getTabbableCandidates");
function ap(n, i) {
  const r = typeof i.checkVisibility == "function" && i.checkVisibility({ checkVisibilityCSS: !0 });
  for (const a of n)
    if (!(r ? !a.checkVisibility({ checkVisibilityCSS: !0 }) : Px(a, { upTo: i })))
      return a;
}
ot(ap, "findVisible");
function Px(n, { upTo: i }) {
  if (getComputedStyle(n).visibility === "hidden") return !0;
  for (; n; ) {
    if (i !== void 0 && n === i) return !1;
    if (getComputedStyle(n).display === "none") return !0;
    n = n.parentElement;
  }
  return !1;
}
ot(Px, "isHidden");
function Bx(n) {
  return n.tagName === "INPUT" && typeof n.select == "function";
}
ot(Bx, "isSelectableInput");
function vl(n, { select: i = !1 } = {}) {
  if (n && n.focus) {
    const a = (n.ownerDocument ?? document).activeElement;
    n.focus({ preventScroll: !0 }), n !== a && Bx(n) && i && n.select();
  }
}
ot(vl, "focus");
var _0 = Gx();
function Gx() {
  let n = [];
  return {
    add(i) {
      const r = n[0];
      i !== r && (r == null || r.pause()), n = up(n, i), n.unshift(i);
    },
    remove(i) {
      var r;
      n = up(n, i), (r = n[0]) == null || r.resume();
    }
  };
}
ot(Gx, "createFocusScopesStack");
function up(n, i) {
  const r = [...n], a = r.indexOf(i);
  return a !== -1 && r.splice(a, 1), r;
}
ot(up, "arrayRemove");
function Ix(n) {
  return n.filter((i) => i.tagName !== "A");
}
ot(Ix, "removeLinks");
var XO = Object.defineProperty, Gp = (n, i) => XO(n, "name", { value: i, configurable: !0 });
function sp(n, i) {
  if (typeof n == "function")
    return n(i);
  n != null && (n.current = i);
}
Gp(sp, "setRef");
function qx(...n) {
  return (i) => {
    let r = !1;
    const a = n.map((s) => {
      const f = sp(s, i);
      return !r && typeof f == "function" && (r = !0), f;
    });
    if (r)
      return () => {
        for (let s = 0; s < a.length; s++) {
          const f = a[s];
          typeof f == "function" ? f() : sp(n[s], null);
        }
      };
  };
}
Gp(qx, "composeRefs");
function Fx(...n) {
  return v.useCallback(qx(...n), n);
}
Gp(Fx, "useComposedRefs");
var kO = Object.defineProperty, Yn = (n, i) => kO(n, "name", { value: i, configurable: !0 }), R0 = Ut[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function Yx(n) {
  const i = v.forwardRef((r, a) => {
    let { children: s, ...f } = r, d = null, p = !1;
    const m = [];
    s = pi(s), v.Children.forEach(s, (S) => {
      var C;
      if (Zx(S)) {
        p = !0;
        const w = S;
        let _ = "child" in w.props ? w.props.child : w.props.children;
        for (; Rl(_) && typeof R0 == "function"; )
          _ = R0(_._payload);
        d = ZO(w, _), m.push((C = d == null ? void 0 : d.props) == null ? void 0 : C.children);
      } else
        m.push(S);
    }), d ? d = v.cloneElement(d, void 0, m) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && v.Children.count(s) === 1 && v.isValidElement(s) && (d = s)
    );
    const y = d ? Kx(d) : void 0, x = Fx(a, y);
    if (!d) {
      if (s || s === 0)
        throw new Error(
          p ? JO(n) : QO(n)
        );
      return s;
    }
    const h = kx(f, d.props ?? {});
    return d.type !== v.Fragment && (h.ref = a ? x : y), v.cloneElement(d, h);
  });
  return i.displayName = `${n}.Slot`, i;
}
Yn(Yx, "createSlot");
var Xx = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function KO(n) {
  const i = /* @__PURE__ */ Yn((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return i.displayName = `${n}.Slottable`, i.__radixId = Xx, i;
}
Yn(KO, "createSlottable");
var ZO = /* @__PURE__ */ Yn((n, i) => "child" in n.props ? v.isValidElement(i) ? v.cloneElement(i, void 0, n.props.children(i.props.children)) : null : v.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function kx(n, i) {
  const r = { ...i };
  for (const a in i) {
    const s = n[a], f = i[a];
    /^on[A-Z]/.test(a) ? s && f ? r[a] = (...p) => {
      const m = f(...p);
      return s(...p), m;
    } : s && (r[a] = s) : a === "style" ? r[a] = { ...s, ...f } : a === "className" ? r[a] = [s, f].filter(Boolean).join(" ") : a === "aria-describedby" && (r[a] = Qx(f, s));
  }
  return { ...n, ...r };
}
Yn(kx, "mergeProps");
function Kx(n) {
  var a, s;
  let i = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? n.ref : (i = (s = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
Yn(Kx, "getElementRef");
function Zx(n) {
  return v.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === Xx;
}
Yn(Zx, "isSlottable");
function Qx(...n) {
  const i = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of String(r).trim().split(/\s+/))
        a && i.add(a);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
Yn(Qx, "concatAriaDescribedby");
var QO = /* @__PURE__ */ Yn((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), JO = /* @__PURE__ */ Yn((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), WO = Object.defineProperty, e2 = (n, i) => WO(n, "name", { value: i, configurable: !0 }), t2 = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], n2 = t2.reduce((n, i) => {
  const r = /* @__PURE__ */ Yx(`Primitive.${i}`), a = v.forwardRef((s, f) => {
    const { asChild: d, ...p } = s, m = d ? r : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ E.jsx(m, { ...p, ref: f });
  });
  return a.displayName = `Primitive.${i}`, { ...n, [i]: a };
}, {});
function l2(n, i) {
  n && Wt.flushSync(() => n.dispatchEvent(i));
}
e2(l2, "dispatchDiscreteCustomEvent");
var i2 = Object.defineProperty, o2 = (n, i) => i2(n, "name", { value: i, configurable: !0 }), Jx = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ o2(function(i, r) {
    var m;
    const { container: a, ...s } = i, [f, d] = v.useState(!1);
    et(() => d(!0), []);
    const p = a || f && ((m = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : m.body);
    return p ? Wt.createPortal(/* @__PURE__ */ E.jsx(n2.div, { ...s, ref: r }), p) : null;
  }, "Portal")
), r2 = Object.defineProperty, bl = (n, i) => r2(n, "name", { value: i, configurable: !0 });
function Wx(n, i) {
  return v.useReducer((r, a) => i[r][a] ?? r, n);
}
bl(Wx, "useStateMachine");
var hs = /* @__PURE__ */ bl((n) => {
  const { present: i, children: r } = n, a = eb(i), s = typeof r == "function" ? r({ present: a.isPresent }) : v.Children.only(r), f = tb(a.ref, nb(s));
  return typeof r == "function" || a.isPresent ? v.cloneElement(s, { ref: f }) : null;
}, "Presence");
function eb(n) {
  const [i, r] = v.useState(), a = v.useRef(null), s = v.useRef(n), f = v.useRef("none"), d = v.useRef(void 0), p = n ? "mounted" : "unmounted", [m, y] = Wx(p, {
    mounted: {
      UNMOUNT: "unmounted",
      ANIMATION_OUT: "unmountSuspended"
    },
    unmountSuspended: {
      MOUNT: "mounted",
      ANIMATION_END: "unmounted"
    },
    unmounted: {
      MOUNT: "mounted"
    }
  });
  return v.useEffect(() => {
    m === "mounted" ? (f.current = d.current ?? qo(a.current), d.current = void 0) : f.current = "none";
  }, [m]), et(() => {
    const x = a.current, h = s.current;
    if (h !== n) {
      const C = f.current, w = qo(x);
      n ? (d.current = w, y("MOUNT")) : w === "none" || (x == null ? void 0 : x.display) === "none" ? y("UNMOUNT") : y(h && C !== w ? "ANIMATION_OUT" : "UNMOUNT"), s.current = n;
    }
  }, [n, y]), et(() => {
    if (i) {
      let x;
      const h = i.ownerDocument.defaultView ?? window, S = /* @__PURE__ */ bl((w) => {
        const R = qo(a.current).includes(CSS.escape(w.animationName));
        if (w.target === i && R && (y("ANIMATION_END"), !s.current)) {
          const T = i.style.animationFillMode;
          i.style.animationFillMode = "forwards", x = h.setTimeout(() => {
            i.style.animationFillMode === "forwards" && (i.style.animationFillMode = T);
          });
        }
      }, "handleAnimationEnd"), C = /* @__PURE__ */ bl((w) => {
        w.target === i && (f.current = qo(a.current));
      }, "handleAnimationStart");
      return i.addEventListener("animationstart", C), i.addEventListener("animationcancel", S), i.addEventListener("animationend", S), () => {
        h.clearTimeout(x), i.removeEventListener("animationstart", C), i.removeEventListener("animationcancel", S), i.removeEventListener("animationend", S);
      };
    } else
      y("ANIMATION_END");
  }, [i, y]), {
    isPresent: ["mounted", "unmountSuspended"].includes(m),
    ref: v.useCallback((x) => {
      if (x) {
        const h = getComputedStyle(x);
        a.current = h, d.current = qo(h);
      } else
        a.current = null;
      r(x);
    }, [])
  };
}
bl(eb, "usePresence");
function cp(n, i) {
  if (typeof n == "function")
    return n(i);
  n != null && (n.current = i);
}
bl(cp, "setRef");
function tb(...n) {
  const i = v.useRef(n);
  return i.current = n, v.useCallback((r) => {
    const a = i.current;
    let s = !1;
    const f = a.map((d) => {
      const p = cp(d, r);
      return !s && typeof p == "function" && (s = !0), p;
    });
    if (s)
      return () => {
        for (let d = 0; d < f.length; d++) {
          const p = f[d];
          typeof p == "function" ? p() : cp(a[d], null);
        }
      };
  }, []);
}
bl(tb, "useStableComposedRefs");
function qo(n) {
  return (n == null ? void 0 : n.animationName) || "none";
}
bl(qo, "getAnimationName");
function nb(n) {
  var a, s;
  let i = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? n.ref : (i = (s = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
bl(nb, "getElementRef");
var a2 = Object.defineProperty, Xn = (n, i) => a2(n, "name", { value: i, configurable: !0 }), T0 = Ut[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function Ip(n) {
  const i = v.forwardRef((r, a) => {
    let { children: s, ...f } = r, d = null, p = !1;
    const m = [];
    s = pi(s), v.Children.forEach(s, (S) => {
      var C;
      if (rb(S)) {
        p = !0;
        const w = S;
        let _ = "child" in w.props ? w.props.child : w.props.children;
        for (; Rl(_) && typeof T0 == "function"; )
          _ = T0(_._payload);
        d = s2(w, _), m.push((C = d == null ? void 0 : d.props) == null ? void 0 : C.children);
      } else
        m.push(S);
    }), d ? d = v.cloneElement(d, void 0, m) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && v.Children.count(s) === 1 && v.isValidElement(s) && (d = s)
    );
    const y = d ? ob(d) : void 0, x = vs(a, y);
    if (!d) {
      if (s || s === 0)
        throw new Error(
          p ? f2(n) : c2(n)
        );
      return s;
    }
    const h = ib(f, d.props ?? {});
    return d.type !== v.Fragment && (h.ref = a ? x : y), v.cloneElement(d, h);
  });
  return i.displayName = `${n}.Slot`, i;
}
Xn(Ip, "createSlot");
var lb = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function u2(n) {
  const i = /* @__PURE__ */ Xn((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return i.displayName = `${n}.Slottable`, i.__radixId = lb, i;
}
Xn(u2, "createSlottable");
var s2 = /* @__PURE__ */ Xn((n, i) => "child" in n.props ? v.isValidElement(i) ? v.cloneElement(i, void 0, n.props.children(i.props.children)) : null : v.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function ib(n, i) {
  const r = { ...i };
  for (const a in i) {
    const s = n[a], f = i[a];
    /^on[A-Z]/.test(a) ? s && f ? r[a] = (...p) => {
      const m = f(...p);
      return s(...p), m;
    } : s && (r[a] = s) : a === "style" ? r[a] = { ...s, ...f } : a === "className" ? r[a] = [s, f].filter(Boolean).join(" ") : a === "aria-describedby" && (r[a] = ab(f, s));
  }
  return { ...n, ...r };
}
Xn(ib, "mergeProps");
function ob(n) {
  var a, s;
  let i = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? n.ref : (i = (s = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
Xn(ob, "getElementRef");
function rb(n) {
  return v.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === lb;
}
Xn(rb, "isSlottable");
function ab(...n) {
  const i = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of String(r).trim().split(/\s+/))
        a && i.add(a);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
Xn(ab, "concatAriaDescribedby");
var c2 = /* @__PURE__ */ Xn((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), f2 = /* @__PURE__ */ Xn((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), d2 = Object.defineProperty, p2 = (n, i) => d2(n, "name", { value: i, configurable: !0 }), g2 = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], ys = g2.reduce((n, i) => {
  const r = /* @__PURE__ */ Ip(`Primitive.${i}`), a = v.forwardRef((s, f) => {
    const { asChild: d, ...p } = s, m = d ? r : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ E.jsx(m, { ...p, ref: f });
  });
  return a.displayName = `Primitive.${i}`, { ...n, [i]: a };
}, {});
function m2(n, i) {
  n && Wt.flushSync(() => n.dispatchEvent(i));
}
p2(m2, "dispatchDiscreteCustomEvent");
var v2 = Object.defineProperty, qp = (n, i) => v2(n, "name", { value: i, configurable: !0 }), Fu = 0, Vn = null;
function h2(n) {
  return Ss(), n.children;
}
qp(h2, "FocusGuards");
function Ss() {
  v.useEffect(() => {
    Vn || (Vn = { start: fp(), end: fp() });
    const { start: n, end: i } = Vn;
    return document.body.firstElementChild !== n && document.body.insertAdjacentElement("afterbegin", n), document.body.lastElementChild !== i && document.body.insertAdjacentElement("beforeend", i), Fu++, () => {
      Fu === 1 && (Vn == null || Vn.start.remove(), Vn == null || Vn.end.remove(), Vn = null), Fu = Math.max(0, Fu - 1);
    };
  }, []);
}
qp(Ss, "useFocusGuards");
function fp() {
  const n = document.createElement("span");
  return n.setAttribute("data-radix-focus-guard", ""), n.tabIndex = 0, n.style.outline = "none", n.style.opacity = "0", n.style.position = "fixed", n.style.pointerEvents = "none", n;
}
qp(fp, "createFocusGuard");
var y2 = Object.defineProperty, Tl = (n, i) => y2(n, "name", { value: i, configurable: !0 }), Wr = /* @__PURE__ */ new WeakMap(), Yu = /* @__PURE__ */ new WeakMap(), Ud = 0, $d = /* @__PURE__ */ new Map(), S2 = /* @__PURE__ */ new Set([
  //
  "link",
  "meta",
  "noscript",
  "script",
  "style",
  "template"
]), x2 = "[aria-live], [data-radix-aria-hidden-exclude]", dp = "radix-aria-hidden-exclude-mount", pp = "radix-aria-hidden-exclude-unmount";
function b2(n) {
  n.dispatchEvent(new Event(dp, { bubbles: !0, composed: !0 }));
}
Tl(b2, "notifyExcludedElementMounted");
function C2(n) {
  n.dispatchEvent(
    new Event(pp, { bubbles: !0, composed: !0 })
  );
}
Tl(C2, "notifyExcludedElementUnmounting");
function Fp(n) {
  return n && (n.host || Fp(n.parentNode));
}
Tl(Fp, "unwrapHost");
function ub(n, i) {
  const r = /* @__PURE__ */ new Set();
  for (const a of i)
    if (n.contains(a))
      r.add(a);
    else {
      const s = Fp(a);
      s && n.contains(s) && r.add(s);
    }
  return r;
}
Tl(ub, "correctTargets");
function Yp(n, i, r, a) {
  const s = ub(i, n), f = $d.get(r) ?? /* @__PURE__ */ new WeakMap();
  $d.set(r, f);
  const d = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new WeakSet(), m = new Set(s);
  for (const z of i.querySelectorAll(x2))
    m.add(z);
  let y = /* @__PURE__ */ new Set(), x = /* @__PURE__ */ new Set(), h = !1;
  return S(i, m), Ud++, i.addEventListener(dp, T), i.addEventListener(pp, V), () => {
    h = !0, i.removeEventListener(dp, T), i.removeEventListener(pp, V);
    for (const z of d)
      w(z);
    Ud--, Ud || (Wr = /* @__PURE__ */ new WeakMap(), Yu = /* @__PURE__ */ new WeakMap(), $d.clear());
  };
  function S(z, $) {
    y = /* @__PURE__ */ new Set(), x = new Set(m);
    for (const U of $)
      H(U);
    N(z), y.clear(), x.clear();
  }
  function C(z) {
    const $ = z.getAttribute(a), U = a === "inert" ? $ !== null : $ !== null && $ !== "false", F = (Wr.get(z) || 0) + 1, Z = (f.get(z) || 0) + 1;
    Wr.set(z, F), f.set(z, Z), d.add(z), F === 1 && U && Yu.set(z, !0), Z === 1 && z.setAttribute(r, "true"), U || z.setAttribute(a, "true");
  }
  function w(z) {
    const $ = Wr.get(z) - 1, U = f.get(z) - 1;
    Wr.set(z, $), f.set(z, U), d.delete(z), $ || (Yu.has(z) || z.removeAttribute(a), Yu.delete(z)), U || z.removeAttribute(r);
  }
  function _(z) {
    for (const $ of m)
      if (z.contains($))
        return !0;
    return !1;
  }
  function R(z) {
    for (const $ of m)
      if ($.contains(z))
        return !0;
    return !1;
  }
  function T(z) {
    const $ = z.target;
    let U = null, F = !1, Z = $;
    for (; Z && Z !== i; ) {
      if (d.has(Z)) {
        U = Z;
        break;
      }
      p.has(Z) && (F = !0), Z = Z.parentElement;
    }
    U ? (m.add($), w(U), S(U, [$])) : F && m.add($);
  }
  function V(z) {
    const $ = z.target;
    if (!m.has($))
      return;
    const U = [];
    let F = $.parentElement;
    for (; F && F !== i; )
      U.push(F), F = F.parentElement;
    queueMicrotask(() => {
      if (h || $.isConnected)
        return;
      m.delete($);
      let Z = null;
      for (const W of U)
        if (W.isConnected) {
          if (_(W) || R(W))
            break;
          p.has(W) && (Z = W);
        }
      if (Z) {
        for (const W of d)
          Z.contains(W) && w(W);
        C(Z);
      }
    });
  }
  function H(z) {
    !z || y.has(z) || (y.add(z), H(z.parentNode));
  }
  function N(z) {
    if (!(!z || x.has(z))) {
      p.add(z);
      for (const $ of z.children)
        if (!S2.has($.localName))
          if (y.has($))
            N($);
          else
            try {
              C($);
            } catch {
            }
    }
  }
}
Tl(Yp, "applyAttributeToOthers");
function xs(n, i, r = "data-aria-hidden") {
  return Yp(n, i, r, "aria-hidden");
}
Tl(xs, "hideOthers");
function sb(n, i, r = "data-inert-ed") {
  return Yp(n, i, r, "inert");
}
Tl(sb, "inertOthers");
function cb() {
  return typeof HTMLElement < "u" && HTMLElement.prototype.hasOwnProperty("inert");
}
Tl(cb, "supportsInert");
function E2(n, i, r = "data-suppressed") {
  return (cb() ? sb : xs)(n, i, r);
}
Tl(E2, "suppressOthers");
var w2 = Object.defineProperty, $t = (n, i) => w2(n, "name", { value: i, configurable: !0 }), Xp = "Dialog", [fb, QN] = /* @__PURE__ */ rx(Xp), [_2, kn] = fb(Xp), R2 = /* @__PURE__ */ $t((n) => {
  const {
    __scopeDialog: i,
    children: r,
    open: a,
    defaultOpen: s,
    onOpenChange: f,
    modal: d = !0
  } = n, p = v.useRef(null), m = v.useRef(null), { nodes: y, registry: x } = Vx(), [h, S] = os({
    prop: a,
    defaultProp: s ?? !1,
    onChange: f,
    caller: Xp
  }), C = Qo(), w = Qo(), [_, R] = v.useState(C), [T, V] = v.useState(w), [H, N] = v.useState(() => /* @__PURE__ */ new Set()), [z, $] = v.useState(0);
  return /* @__PURE__ */ E.jsx(
    _2,
    {
      scope: i,
      triggerRef: p,
      contentRef: m,
      contentId: T || w,
      setContentId: V,
      titleId: _ || C,
      setTitleId: R,
      descriptionIds: H,
      setDescriptionIds: N,
      titlePresent: z > 0,
      descriptionPresent: H.size > 0,
      setTitleCount: $,
      open: h,
      onOpenChange: S,
      onOpenToggle: v.useCallback(() => S((U) => !U), [S]),
      modal: d,
      branchNodes: y,
      branchRegistry: x,
      children: r
    }
  );
}, "Dialog"), db = "DialogPortal", [T2, pb] = fb(db, {
  forceMount: void 0
}), O2 = /* @__PURE__ */ $t((n) => {
  const { __scopeDialog: i, forceMount: r, children: a, container: s } = n, f = kn(db, i);
  return /* @__PURE__ */ E.jsx(T2, { scope: i, forceMount: r, children: v.Children.map(a, (d) => /* @__PURE__ */ E.jsx(hs, { present: r || f.open, children: /* @__PURE__ */ E.jsx(Jx, { asChild: !0, container: s, children: d }) })) });
}, "DialogPortal"), gp = "DialogOverlay", A2 = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ $t(function(i, r) {
    const a = pb(gp, i.__scopeDialog), { forceMount: s = a.forceMount, ...f } = i, d = kn(gp, i.__scopeDialog);
    return d.modal ? /* @__PURE__ */ E.jsx(hs, { present: s || d.open, children: /* @__PURE__ */ E.jsx(N2, { ...f, ref: r }) }) : null;
  }, "DialogOverlay")
), D2 = /* @__PURE__ */ Ip("DialogOverlay.RemoveScroll"), N2 = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ $t(function(i, r) {
    const { __scopeDialog: a, ...s } = i, f = kn(gp, a), d = wx(), p = vs(r, d);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside
      // `RemoveScroll` (eg. when `Overlay` and `Content` are siblings). Nested
      // layers are registered as branches and added as shards so they remain
      // scrollable too. See https://github.com/radix-ui/primitives/issues/3423
      /* @__PURE__ */ E.jsx(
        ms,
        {
          as: D2,
          allowPinchZoom: !0,
          shards: v.useMemo(
            () => [f.contentRef, ...f.branchNodes.map((m) => ({ current: m }))],
            [f.contentRef, f.branchNodes]
          ),
          children: /* @__PURE__ */ E.jsx(
            ys.div,
            {
              "data-state": kp(f.open),
              ...s,
              ref: p,
              style: { pointerEvents: "auto", ...s.style }
            }
          )
        }
      )
    );
  }, "DialogOverlayImpl")
), ta = "DialogContent", M2 = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ $t(function(i, r) {
    const a = pb(ta, i.__scopeDialog), { forceMount: s = a.forceMount, ...f } = i, d = kn(ta, i.__scopeDialog);
    return /* @__PURE__ */ E.jsx(hs, { present: s || d.open, children: d.modal ? /* @__PURE__ */ E.jsx(z2, { ...f, ref: r }) : /* @__PURE__ */ E.jsx(j2, { ...f, ref: r }) });
  }, "DialogContent")
), z2 = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ $t(function(i, r) {
    const a = kn(ta, i.__scopeDialog), s = v.useRef(null), f = vs(r, a.contentRef, s);
    return v.useEffect(() => {
      const d = s.current;
      if (d) {
        const p = d.ownerDocument;
        return xs(/* @__PURE__ */ new Set([d]), p.body);
      }
    }, []), /* @__PURE__ */ E.jsx(
      gb,
      {
        ...i,
        ref: f,
        trapFocus: a.open,
        disableOutsidePointerEvents: a.open,
        onCloseAutoFocus: Qe(i.onCloseAutoFocus, (d) => {
          var p;
          d.preventDefault(), (p = a.triggerRef.current) == null || p.focus();
        }),
        onPointerDownOutside: Qe(i.onPointerDownOutside, (d) => {
          const p = d.detail.originalEvent, m = p.button === 0 && p.ctrlKey === !0;
          (p.button === 2 || m) && d.preventDefault();
        }),
        onFocusOutside: Qe(
          i.onFocusOutside,
          (d) => d.preventDefault()
        )
      }
    );
  }, "DialogContentModal")
), j2 = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ $t(function(i, r) {
    const a = kn(ta, i.__scopeDialog), s = v.useRef(!1), f = v.useRef(!1);
    return /* @__PURE__ */ E.jsx(
      gb,
      {
        ...i,
        ref: r,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (d) => {
          var p, m;
          (p = i.onCloseAutoFocus) == null || p.call(i, d), d.defaultPrevented || (s.current || (m = a.triggerRef.current) == null || m.focus(), d.preventDefault()), s.current = !1, f.current = !1;
        },
        onInteractOutside: (d) => {
          var y, x;
          (y = i.onInteractOutside) == null || y.call(i, d), d.defaultPrevented || (s.current = !0, d.detail.originalEvent.type === "pointerdown" && (f.current = !0));
          const p = d.target;
          ((x = a.triggerRef.current) == null ? void 0 : x.contains(p)) && d.preventDefault(), d.detail.originalEvent.type === "focusin" && f.current && d.preventDefault();
        }
      }
    );
  }, "DialogContentNonModal")
), gb = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ $t(function(i, r) {
    const {
      __scopeDialog: a,
      trapFocus: s,
      onOpenAutoFocus: f,
      onCloseAutoFocus: d,
      "aria-describedby": p,
      children: m,
      id: y,
      ...x
    } = i, h = kn(ta, a);
    Ss();
    const { setContentId: S } = h;
    return et(() => (S(bs(y) || void 0), () => S(void 0)), [y, S]), /* @__PURE__ */ E.jsx(Hx, { registry: h.branchRegistry, children: /* @__PURE__ */ E.jsx(
      jx,
      {
        asChild: !0,
        loop: !0,
        trapped: s,
        branches: h.branchNodes,
        onMountAutoFocus: f,
        onUnmountAutoFocus: d,
        children: /* @__PURE__ */ E.jsx(
          Ex,
          {
            role: "dialog",
            id: h.contentId,
            "aria-labelledby": h.titlePresent ? h.titleId : void 0,
            "aria-describedby": h.descriptionPresent ? mb(p, ...h.descriptionIds) : p,
            "data-state": kp(h.open),
            ...x,
            ref: r,
            deferPointerDownOutside: !0,
            onDismiss: () => h.onOpenChange(!1),
            children: m
          }
        )
      }
    ) });
  }, "DialogContentImpl")
), L2 = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ $t(function(i, r) {
    const { __scopeDialog: a, id: s, ...f } = i, d = kn("DialogTitle", a), { setTitleCount: p, setTitleId: m } = d;
    return et(() => (p((y) => y + 1), () => p((y) => y - 1)), [p]), et(() => (m(bs(s) || void 0), () => m(void 0)), [s, m]), /* @__PURE__ */ E.jsx(ys.h2, { id: d.titleId, ...f, ref: r });
  }, "DialogTitle")
), H2 = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ $t(function(i, r) {
    const { __scopeDialog: a, id: s, ...f } = i, d = kn("DialogDescription", a), { setDescriptionIds: p } = d, m = Qo(), y = bs(s) || m;
    return et(() => (p((x) => {
      if (x.has(y))
        return x;
      const h = new Set(x);
      return h.add(y), h;
    }), () => {
      p((x) => {
        const h = new Set(x);
        return h.delete(y), h.size === x.size ? x : h;
      });
    }), [p, y]), /* @__PURE__ */ E.jsx(ys.p, { id: y, ...f, ref: r });
  }, "DialogDescription")
), V2 = "DialogClose", U2 = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ $t(function(i, r) {
    const { __scopeDialog: a, ...s } = i, f = kn(V2, a);
    return /* @__PURE__ */ E.jsx(
      ys.button,
      {
        type: "button",
        ...s,
        ref: r,
        onClick: Qe(i.onClick, () => f.onOpenChange(!1))
      }
    );
  }, "DialogClose")
);
function mb(...n) {
  const i = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of r.trim().split(/\s+/))
        a && i.add(a);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
$t(mb, "concatAriaDescribedby");
function kp(n) {
  return n ? "open" : "closed";
}
$t(kp, "getState");
function bs(n) {
  return typeof n == "number" ? String(n) : n;
}
$t(bs, "toValidId");
var $2 = Object.defineProperty, dn = (n, i) => $2(n, "name", { value: i, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function P2(n, i) {
  const r = v.createContext(i);
  r.displayName = n + "Context";
  const a = /* @__PURE__ */ dn((f) => {
    const { children: d, ...p } = f, m = v.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ E.jsx(r.Provider, { value: m, children: d });
  }, "Provider");
  a.displayName = n + "Provider";
  function s(f, d = {}) {
    const { optional: p = !1 } = d, m = v.useContext(r);
    if (m) return m;
    if (i !== void 0) return i;
    if (!p)
      throw new Error(`\`${f}\` must be used within \`${n}\``);
  }
  return dn(s, "useContext"), [a, s];
}
dn(P2, "createContext");
// @__NO_SIDE_EFFECTS__
function Kp(n, i = []) {
  let r = [];
  function a(f, d) {
    const p = v.createContext(d);
    p.displayName = f + "Context";
    const m = r.length;
    r = [...r, d];
    const y = /* @__PURE__ */ dn((h) => {
      var T;
      const { scope: S, children: C, ...w } = h, _ = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[m]) || p, R = v.useMemo(() => w, Object.values(w));
      return /* @__PURE__ */ E.jsx(_.Provider, { value: R, children: C });
    }, "Provider");
    y.displayName = f + "Provider";
    function x(h, S, C = {}) {
      var T;
      const { optional: w = !1 } = C, _ = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[m]) || p, R = v.useContext(_);
      if (R) return R;
      if (d !== void 0) return d;
      if (!w)
        throw new Error(`\`${h}\` must be used within \`${f}\``);
    }
    return dn(x, "useContext"), [y, x];
  }
  dn(a, "createContext");
  const s = /* @__PURE__ */ dn(() => {
    const f = r.map((d) => v.createContext(d));
    return /* @__PURE__ */ dn(function(p) {
      const m = (p == null ? void 0 : p[n]) || f;
      return v.useMemo(
        () => ({ [`__scope${n}`]: { ...p, [n]: m } }),
        [p, m]
      );
    }, "useScope");
  }, "createScope");
  return s.scopeName = n, [a, vb(s, ...i)];
}
dn(Kp, "createContextScope");
function vb(...n) {
  const i = n[0];
  if (n.length === 1) return i;
  const r = /* @__PURE__ */ dn(() => {
    const a = n.map((s) => ({
      useScope: s(),
      scopeName: s.scopeName
    }));
    return /* @__PURE__ */ dn(function(f) {
      const d = a.reduce((p, { useScope: m, scopeName: y }) => {
        const h = m(f)[`__scope${y}`];
        return { ...p, ...h };
      }, {});
      return v.useMemo(() => ({ [`__scope${i.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = i.scopeName, r;
}
dn(vb, "composeContextScopes");
var B2 = Object.defineProperty, Zp = (n, i) => B2(n, "name", { value: i, configurable: !0 });
function mp(n, i) {
  if (typeof n == "function")
    return n(i);
  n != null && (n.current = i);
}
Zp(mp, "setRef");
function hb(...n) {
  return (i) => {
    let r = !1;
    const a = n.map((s) => {
      const f = mp(s, i);
      return !r && typeof f == "function" && (r = !0), f;
    });
    if (r)
      return () => {
        for (let s = 0; s < a.length; s++) {
          const f = a[s];
          typeof f == "function" ? f() : mp(n[s], null);
        }
      };
  };
}
Zp(hb, "composeRefs");
function Bi(...n) {
  return v.useCallback(hb(...n), n);
}
Zp(Bi, "useComposedRefs");
var G2 = Object.defineProperty, Kn = (n, i) => G2(n, "name", { value: i, configurable: !0 }), O0 = Ut[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function na(n) {
  const i = v.forwardRef((r, a) => {
    let { children: s, ...f } = r, d = null, p = !1;
    const m = [];
    s = pi(s), v.Children.forEach(s, (S) => {
      var C;
      if (bb(S)) {
        p = !0;
        const w = S;
        let _ = "child" in w.props ? w.props.child : w.props.children;
        for (; Rl(_) && typeof O0 == "function"; )
          _ = O0(_._payload);
        d = q2(w, _), m.push((C = d == null ? void 0 : d.props) == null ? void 0 : C.children);
      } else
        m.push(S);
    }), d ? d = v.cloneElement(d, void 0, m) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && v.Children.count(s) === 1 && v.isValidElement(s) && (d = s)
    );
    const y = d ? xb(d) : void 0, x = Bi(a, y);
    if (!d) {
      if (s || s === 0)
        throw new Error(
          p ? Y2(n) : F2(n)
        );
      return s;
    }
    const h = Sb(f, d.props ?? {});
    return d.type !== v.Fragment && (h.ref = a ? x : y), v.cloneElement(d, h);
  });
  return i.displayName = `${n}.Slot`, i;
}
Kn(na, "createSlot");
var yb = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function I2(n) {
  const i = /* @__PURE__ */ Kn((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return i.displayName = `${n}.Slottable`, i.__radixId = yb, i;
}
Kn(I2, "createSlottable");
var q2 = /* @__PURE__ */ Kn((n, i) => "child" in n.props ? v.isValidElement(i) ? v.cloneElement(i, void 0, n.props.children(i.props.children)) : null : v.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function Sb(n, i) {
  const r = { ...i };
  for (const a in i) {
    const s = n[a], f = i[a];
    /^on[A-Z]/.test(a) ? s && f ? r[a] = (...p) => {
      const m = f(...p);
      return s(...p), m;
    } : s && (r[a] = s) : a === "style" ? r[a] = { ...s, ...f } : a === "className" ? r[a] = [s, f].filter(Boolean).join(" ") : a === "aria-describedby" && (r[a] = Cb(f, s));
  }
  return { ...n, ...r };
}
Kn(Sb, "mergeProps");
function xb(n) {
  var a, s;
  let i = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? n.ref : (i = (s = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
Kn(xb, "getElementRef");
function bb(n) {
  return v.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === yb;
}
Kn(bb, "isSlottable");
function Cb(...n) {
  const i = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of String(r).trim().split(/\s+/))
        a && i.add(a);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
Kn(Cb, "concatAriaDescribedby");
var F2 = /* @__PURE__ */ Kn((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), Y2 = /* @__PURE__ */ Kn((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), X2 = Object.defineProperty, ut = (n, i) => X2(n, "name", { value: i, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function Eb(n) {
  const i = n + "CollectionProvider", [r, a] = /* @__PURE__ */ Kp(i), [s, f] = r(
    i,
    { collectionRef: { current: null }, itemMap: /* @__PURE__ */ new Map() }
  ), d = /* @__PURE__ */ ut((_) => {
    const { scope: R, children: T } = _, V = v.useRef(null), H = v.useRef(/* @__PURE__ */ new Map()).current;
    return /* @__PURE__ */ E.jsx(s, { scope: R, itemMap: H, collectionRef: V, children: T });
  }, "CollectionProvider");
  d.displayName = i;
  const p = n + "CollectionSlot", m = /* @__PURE__ */ na(p), y = v.forwardRef(
    (_, R) => {
      const { scope: T, children: V } = _, H = f(p, T), N = Bi(R, H.collectionRef);
      return /* @__PURE__ */ E.jsx(m, { ref: N, children: V });
    }
  );
  y.displayName = p;
  const x = n + "CollectionItemSlot", h = "data-radix-collection-item", S = /* @__PURE__ */ na(x), C = v.forwardRef(
    (_, R) => {
      const { scope: T, children: V, ...H } = _, N = v.useRef(null), z = Bi(R, N), $ = f(x, T);
      return v.useEffect(() => ($.itemMap.set(N, { ref: N, ...H }), () => void $.itemMap.delete(N))), /* @__PURE__ */ E.jsx(S, { [h]: "", ref: z, children: V });
    }
  );
  C.displayName = x;
  function w(_) {
    const R = f(n + "CollectionConsumer", _);
    return v.useCallback(() => {
      const V = R.collectionRef.current;
      if (!V) return [];
      const H = Array.from(V.querySelectorAll(`[${h}]`));
      return Array.from(R.itemMap.values()).sort(
        ($, U) => H.indexOf($.ref.current) - H.indexOf(U.ref.current)
      );
    }, [R.collectionRef, R.itemMap]);
  }
  return ut(w, "useCollection"), [
    { Provider: d, Slot: y, ItemSlot: C },
    w,
    a
  ];
}
ut(Eb, "createCollection");
var A0 = /* @__PURE__ */ new WeakMap(), We, Qt, Xu = (Qt = class extends Map {
  constructor(r) {
    super(r);
    By(this, We);
    gd(this, We, [...super.keys()]), A0.set(this, !0);
  }
  set(r, a) {
    return A0.get(this) && !this.has(r) && xt(this, We).push(r), super.set(r, a), this;
  }
  /**
   * Sets a key-value pair so that it ends up at the given index.
   * - Existing keys are moved
   * - Negative indices count from the end of the resulting dictionary, so
   *   inserting at -1 makes the item the last one, -2 the second to last, etc.
   * - Out-of-range indices are clamped
   */
  insert(r, a, s) {
    const f = this.has(a), d = f ? this.size : this.size + 1, p = Qp(r), m = p >= 0 ? Math.min(p, d - 1) : Math.max(d + p, 0);
    if (f ? xt(this, We).indexOf(a) === m : m === this.size)
      return this.set(a, s), this;
    const y = xt(this, We).filter((h) => h !== a);
    y.splice(m, 0, a);
    const x = y.map((h) => [
      h,
      h === a ? s : this.get(h)
    ]);
    this.clear();
    for (const [h, S] of x)
      this.set(h, S);
    return this;
  }
  with(r, a, s) {
    const f = new Qt(this);
    return f.insert(r, a, s), f;
  }
  before(r) {
    const a = xt(this, We).indexOf(r) - 1;
    if (!(a < 0))
      return this.entryAt(a);
  }
  /**
   * Sets a new key-value pair at the position before the given key.
   */
  setBefore(r, a, s) {
    const f = xt(this, We).indexOf(r);
    if (f === -1)
      return this;
    const d = xt(this, We).indexOf(a), p = d !== -1 && d < f ? f - 1 : f;
    return this.insert(p, a, s);
  }
  after(r) {
    let a = xt(this, We).indexOf(r);
    if (a = a === -1 || a === this.size - 1 ? -1 : a + 1, a !== -1)
      return this.entryAt(a);
  }
  /**
   * Sets a new key-value pair at the position after the given key.
   */
  setAfter(r, a, s) {
    const f = xt(this, We).indexOf(r);
    if (f === -1)
      return this;
    const d = xt(this, We).indexOf(a), p = d !== -1 && d <= f ? f : f + 1;
    return this.insert(p, a, s);
  }
  first() {
    return this.entryAt(0);
  }
  last() {
    return this.entryAt(-1);
  }
  clear() {
    return gd(this, We, []), super.clear();
  }
  delete(r) {
    const a = super.delete(r);
    return a && xt(this, We).splice(xt(this, We).indexOf(r), 1), a;
  }
  deleteAt(r) {
    const a = this.keyAt(r);
    return a !== void 0 ? this.delete(a) : !1;
  }
  at(r) {
    const a = Wu(xt(this, We), r);
    if (a !== void 0)
      return this.get(a);
  }
  entryAt(r) {
    const a = Wu(xt(this, We), r);
    if (a !== void 0)
      return [a, this.get(a)];
  }
  indexOf(r) {
    return xt(this, We).indexOf(r);
  }
  keyAt(r) {
    return Wu(xt(this, We), r);
  }
  from(r, a) {
    const s = this.indexOf(r);
    if (s === -1)
      return;
    let f = s + a;
    return f < 0 && (f = 0), f >= this.size && (f = this.size - 1), this.at(f);
  }
  keyFrom(r, a) {
    const s = this.indexOf(r);
    if (s === -1)
      return;
    let f = s + a;
    return f < 0 && (f = 0), f >= this.size && (f = this.size - 1), this.keyAt(f);
  }
  find(r, a) {
    let s = 0;
    for (const f of this) {
      if (Reflect.apply(r, a, [f, s, this]))
        return f;
      s++;
    }
  }
  findIndex(r, a) {
    let s = 0;
    for (const f of this) {
      if (Reflect.apply(r, a, [f, s, this]))
        return s;
      s++;
    }
    return -1;
  }
  filter(r, a) {
    const s = [];
    let f = 0;
    for (const d of this)
      Reflect.apply(r, a, [d, f, this]) && s.push(d), f++;
    return new Qt(s);
  }
  map(r, a) {
    const s = [];
    let f = 0;
    for (const d of this)
      s.push([d[0], Reflect.apply(r, a, [d, f, this])]), f++;
    return new Qt(s);
  }
  reduce(...r) {
    const [a, s] = r, f = r.length > 1;
    if (!f && this.size === 0)
      throw new TypeError("Reduce of empty OrderedDict with no initial value");
    let d = 0, p = s;
    for (const m of this)
      d === 0 && !f ? p = m : p = Reflect.apply(a, this, [p, m, d, this]), d++;
    return p;
  }
  reduceRight(...r) {
    const [a, s] = r, f = r.length > 1;
    if (!f && this.size === 0)
      throw new TypeError("Reduce of empty OrderedDict with no initial value");
    let d = s;
    for (let p = this.size - 1; p >= 0; p--) {
      const m = this.entryAt(p);
      p === this.size - 1 && !f ? d = m : d = Reflect.apply(a, this, [d, m, p, this]);
    }
    return d;
  }
  /**
   * Sorts the dictionary in place. This method mutates the dictionary and
   * returns a reference to the same object
   *
   * @param compareFn Function used to determine the order of the elements. It
   * is expected to return a negative value if the first argument is less than
   * the second argument, zero if they're equal, and a positive value otherwise.
   */
  sort(r) {
    if (typeof r != "function")
      throw new TypeError("OrderedDict.sort requires a compare function");
    const a = [...this.entries()].sort(r);
    this.clear();
    for (const [s, f] of a)
      this.set(s, f);
    return this;
  }
  /**
   * Returns a copy of the dictionary with its elements sorted.
   *
   * @param compareFn Function used to determine the order of the elements. It
   * is expected to return a negative value if the first argument is less than
   * the second argument, zero if they're equal, and a positive value otherwise.
   */
  toSorted(r) {
    if (typeof r != "function")
      throw new TypeError("OrderedDict.toSorted requires a compare function");
    const a = [...this.entries()].sort(r);
    return new Qt(a);
  }
  toReversed() {
    const r = new Qt();
    for (let a = this.size - 1; a >= 0; a--) {
      const s = this.keyAt(a), f = this.get(s);
      r.set(s, f);
    }
    return r;
  }
  toSpliced(...r) {
    const a = [...this.entries()];
    return a.splice(...r), new Qt(a);
  }
  slice(r, a) {
    const s = new Qt();
    for (const f of xt(this, We).slice(r, a))
      s.set(f, this.get(f));
    return s;
  }
  every(r, a) {
    let s = 0;
    for (const f of this) {
      if (!Reflect.apply(r, a, [f, s, this]))
        return !1;
      s++;
    }
    return !0;
  }
  some(r, a) {
    let s = 0;
    for (const f of this) {
      if (Reflect.apply(r, a, [f, s, this]))
        return !0;
      s++;
    }
    return !1;
  }
}, We = new WeakMap(), ut(Qt, "OrderedDict"), Qt);
function Wu(n, i) {
  if ("at" in Array.prototype)
    return Array.prototype.at.call(n, i);
  const r = wb(n, i);
  return r === -1 ? void 0 : n[r];
}
ut(Wu, "at");
function wb(n, i) {
  const r = n.length, a = Qp(i), s = a >= 0 ? a : r + a;
  return s < 0 || s >= r ? -1 : s;
}
ut(wb, "toSafeIndex");
function Qp(n) {
  return n !== n || n === 0 ? 0 : Math.trunc(n);
}
ut(Qp, "toSafeInteger");
// @__NO_SIDE_EFFECTS__
function k2(n) {
  const i = n + "CollectionProvider", [r, a] = /* @__PURE__ */ Kp(i), [s, f] = r(i);
  s.displayName = n + "CollectionStableContextProvider";
  const [d, p] = r(i);
  d.displayName = n + "CollectionStatefulContextProvider";
  const m = /* @__PURE__ */ ut(({ state: $, ...U }) => $ ? /* @__PURE__ */ E.jsx(x, { ...U, state: $ }) : /* @__PURE__ */ E.jsx(y, { ...U }), "CollectionProvider");
  m.displayName = i;
  const y = /* @__PURE__ */ ut(($) => {
    const U = V();
    return /* @__PURE__ */ E.jsx(x, { ...$, state: U });
  }, "CollectionInit");
  y.displayName = n + "CollectionInit";
  const x = /* @__PURE__ */ ut(($) => {
    const { scope: U, children: F, state: Z } = $, W = v.useRef(null), [ue, ie] = v.useState(
      null
    ), de = Bi(W, ie), [ge, me] = Z, Y = v.useRef(
      new Xu()
    ), ne = v.useCallback(() => {
      const K = Y.current;
      return Tb(K) || K.sort(es), K;
    }, []);
    return v.useEffect(() => {
      if (!ue)
        return;
      const K = Ob(() => {
        me((re) => {
          const Q = re.toSorted(es);
          return Q.some(([se], Se) => re.keyAt(Se) !== se) ? Q : re;
        });
      });
      return K.observe(ue, {
        childList: !0,
        subtree: !0
      }), () => {
        K.disconnect();
      };
    }, [ue, me]), /* @__PURE__ */ E.jsx(
      s,
      {
        scope: U,
        collectionElementRef: de,
        collectionElementRefObject: W,
        getCollection: ne,
        setCollection: me,
        registryRef: Y,
        children: /* @__PURE__ */ E.jsx(
          d,
          {
            scope: U,
            collectionElement: ue,
            collection: ge,
            children: F
          }
        )
      }
    );
  }, "CollectionProviderImpl");
  x.displayName = n + "CollectionProviderImpl";
  const h = n + "CollectionSlot", S = /* @__PURE__ */ na(h), C = v.forwardRef(
    ($, U) => {
      const { scope: F, children: Z } = $, W = f(h, F), ue = Bi(U, W.collectionElementRef);
      return /* @__PURE__ */ E.jsx(S, { ref: ue, children: Z });
    }
  );
  C.displayName = h;
  const w = n + "CollectionItemSlot", _ = "data-radix-collection-item", R = /* @__PURE__ */ na(w), T = v.forwardRef(
    ($, U) => {
      const { scope: F, children: Z, ...W } = $, ue = v.useRef(null), ie = f(w, F), { setCollection: de, registryRef: ge } = ie, me = v.useRef(W);
      _b(me.current, W) || (me.current = W);
      const Y = me.current, ne = v.useCallback(
        (Q) => {
          const k = ge.current;
          Q ? k.set(Q, {
            ...me.current,
            element: Q
          }) : ue.current && k.delete(ue.current);
        },
        [ge]
      ), K = Bi(U, ne, ue);
      et(() => {
        const Q = ue.current, k = ge.current;
        Q && k.has(Q) && k.set(Q, { ...Y, element: Q });
      }, [Y, ge]);
      const re = v.useRef(null);
      return v.useEffect(() => {
        const Q = ue.current, k = re.current;
        ((k == null ? void 0 : k.element) ?? null) === Q && (!Q || (k == null ? void 0 : k.itemData) === Y) || (re.current = Q ? { element: Q, itemData: Y } : null, de((se) => {
          const Se = new Xu(se);
          return k && k.element !== Q && Se.delete(k.element), Q && Se.set(Q, { ...Y, element: Q }), Se.sort(es);
        }));
      }), v.useEffect(() => () => {
        const Q = re.current;
        re.current = null, Q && de((k) => {
          if (!k.has(Q.element))
            return k;
          const se = new Xu(k);
          return se.delete(Q.element), se;
        });
      }, [de]), /* @__PURE__ */ E.jsx(R, { [_]: "", ref: K, children: Z });
    }
  );
  T.displayName = w;
  function V() {
    return v.useState(new Xu());
  }
  ut(V, "useInitCollection");
  function H($) {
    const { collection: U } = p(n + "CollectionConsumer", $);
    return U;
  }
  ut(H, "useCollection");
  function N($) {
    const { getCollection: U } = f(n + "CollectionConsumer", $);
    return U;
  }
  return ut(N, "useGetCollection"), [
    { Provider: m, Slot: C, ItemSlot: T },
    {
      createCollectionScope: a,
      useCollection: H,
      useGetCollection: N,
      useInitCollection: V
    }
  ];
}
ut(k2, "createCollection");
function _b(n, i) {
  if (n === i) return !0;
  if (typeof n != "object" || typeof i != "object" || n == null || i == null) return !1;
  const r = Object.keys(n), a = Object.keys(i);
  if (r.length !== a.length) return !1;
  for (const s of r)
    if (!Object.prototype.hasOwnProperty.call(i, s) || n[s] !== i[s]) return !1;
  return !0;
}
ut(_b, "shallowEqual");
function Rb(n, i) {
  return !!(i.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_PRECEDING);
}
ut(Rb, "isElementPreceding");
function Tb(n) {
  let i;
  for (const r of n.keys()) {
    if (i) {
      const a = i.compareDocumentPosition(r);
      if (!(a & Node.DOCUMENT_POSITION_DISCONNECTED) && a & Node.DOCUMENT_POSITION_PRECEDING)
        return !1;
    }
    i = r;
  }
  return !0;
}
ut(Tb, "isInDocumentOrder");
function es(n, i) {
  return !n[1].element || !i[1].element ? 0 : Rb(n[1].element, i[1].element) ? -1 : 1;
}
ut(es, "sortByDocumentPosition");
function Ob(n) {
  return new MutationObserver((r) => {
    for (const a of r)
      if (a.type === "childList") {
        n();
        return;
      }
  });
}
ut(Ob, "getChildListObserver");
var K2 = Object.defineProperty, Jp = (n, i) => K2(n, "name", { value: i, configurable: !0 });
function vp(n, i) {
  if (typeof n == "function")
    return n(i);
  n != null && (n.current = i);
}
Jp(vp, "setRef");
function Ab(...n) {
  return (i) => {
    let r = !1;
    const a = n.map((s) => {
      const f = vp(s, i);
      return !r && typeof f == "function" && (r = !0), f;
    });
    if (r)
      return () => {
        for (let s = 0; s < a.length; s++) {
          const f = a[s];
          typeof f == "function" ? f() : vp(n[s], null);
        }
      };
  };
}
Jp(Ab, "composeRefs");
function Zn(...n) {
  return v.useCallback(Ab(...n), n);
}
Jp(Zn, "useComposedRefs");
var Z2 = Object.defineProperty, pn = (n, i) => Z2(n, "name", { value: i, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function Q2(n, i) {
  const r = v.createContext(i);
  r.displayName = n + "Context";
  const a = /* @__PURE__ */ pn((f) => {
    const { children: d, ...p } = f, m = v.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ E.jsx(r.Provider, { value: m, children: d });
  }, "Provider");
  a.displayName = n + "Provider";
  function s(f, d = {}) {
    const { optional: p = !1 } = d, m = v.useContext(r);
    if (m) return m;
    if (i !== void 0) return i;
    if (!p)
      throw new Error(`\`${f}\` must be used within \`${n}\``);
  }
  return pn(s, "useContext"), [a, s];
}
pn(Q2, "createContext");
// @__NO_SIDE_EFFECTS__
function Db(n, i = []) {
  let r = [];
  function a(f, d) {
    const p = v.createContext(d);
    p.displayName = f + "Context";
    const m = r.length;
    r = [...r, d];
    const y = /* @__PURE__ */ pn((h) => {
      var T;
      const { scope: S, children: C, ...w } = h, _ = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[m]) || p, R = v.useMemo(() => w, Object.values(w));
      return /* @__PURE__ */ E.jsx(_.Provider, { value: R, children: C });
    }, "Provider");
    y.displayName = f + "Provider";
    function x(h, S, C = {}) {
      var T;
      const { optional: w = !1 } = C, _ = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[m]) || p, R = v.useContext(_);
      if (R) return R;
      if (d !== void 0) return d;
      if (!w)
        throw new Error(`\`${h}\` must be used within \`${f}\``);
    }
    return pn(x, "useContext"), [y, x];
  }
  pn(a, "createContext");
  const s = /* @__PURE__ */ pn(() => {
    const f = r.map((d) => v.createContext(d));
    return /* @__PURE__ */ pn(function(p) {
      const m = (p == null ? void 0 : p[n]) || f;
      return v.useMemo(
        () => ({ [`__scope${n}`]: { ...p, [n]: m } }),
        [p, m]
      );
    }, "useScope");
  }, "createScope");
  return s.scopeName = n, [a, Nb(s, ...i)];
}
pn(Db, "createContextScope");
function Nb(...n) {
  const i = n[0];
  if (n.length === 1) return i;
  const r = /* @__PURE__ */ pn(() => {
    const a = n.map((s) => ({
      useScope: s(),
      scopeName: s.scopeName
    }));
    return /* @__PURE__ */ pn(function(f) {
      const d = a.reduce((p, { useScope: m, scopeName: y }) => {
        const h = m(f)[`__scope${y}`];
        return { ...p, ...h };
      }, {});
      return v.useMemo(() => ({ [`__scope${i.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = i.scopeName, r;
}
pn(Nb, "composeContextScopes");
var J2 = Object.defineProperty, W2 = (n, i) => J2(n, "name", { value: i, configurable: !0 }), eA = {
  LTR: "ltr"
}, tA = v.createContext(void 0);
function Mb(n) {
  const i = v.useContext(tA);
  return n || i || eA.LTR;
}
W2(Mb, "useDirection");
const nA = ["top", "right", "bottom", "left"], fi = Math.min, Sl = Math.max, rs = Math.round, ku = Math.floor, xl = (n) => ({
  x: n,
  y: n
}), lA = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function zb(n, i, r) {
  return Sl(n, fi(i, r));
}
function Cl(n, i) {
  return typeof n == "function" ? n(i) : n;
}
function di(n) {
  return n.split("-")[0];
}
function tr(n) {
  return n.split("-")[1];
}
function Wp(n) {
  return n === "x" ? "y" : "x";
}
function eg(n) {
  return n === "y" ? "height" : "width";
}
function $n(n) {
  const i = n[0];
  return i === "t" || i === "b" ? "y" : "x";
}
function tg(n) {
  return Wp($n(n));
}
function iA(n, i, r) {
  r === void 0 && (r = !1);
  const a = tr(n), s = tg(n), f = eg(s);
  let d = s === "x" ? a === (r ? "end" : "start") ? "right" : "left" : a === "start" ? "bottom" : "top";
  return i.reference[f] > i.floating[f] && (d = as(d)), [d, as(d)];
}
function oA(n) {
  const i = as(n);
  return [hp(n), i, hp(i)];
}
function hp(n) {
  return n.includes("start") ? n.replace("start", "end") : n.replace("end", "start");
}
const D0 = ["left", "right"], N0 = ["right", "left"], rA = ["top", "bottom"], aA = ["bottom", "top"];
function uA(n, i, r) {
  switch (n) {
    case "top":
    case "bottom":
      return r ? i ? N0 : D0 : i ? D0 : N0;
    case "left":
    case "right":
      return i ? rA : aA;
    default:
      return [];
  }
}
function sA(n, i, r, a) {
  const s = tr(n);
  let f = uA(di(n), r === "start", a);
  return s && (f = f.map((d) => d + "-" + s), i && (f = f.concat(f.map(hp)))), f;
}
function as(n) {
  const i = di(n);
  return lA[i] + n.slice(i.length);
}
function cA(n) {
  var i, r, a, s;
  return {
    top: (i = n.top) != null ? i : 0,
    right: (r = n.right) != null ? r : 0,
    bottom: (a = n.bottom) != null ? a : 0,
    left: (s = n.left) != null ? s : 0
  };
}
function jb(n) {
  return typeof n != "number" ? cA(n) : {
    top: n,
    right: n,
    bottom: n,
    left: n
  };
}
function us(n) {
  const {
    x: i,
    y: r,
    width: a,
    height: s
  } = n;
  return {
    width: a,
    height: s,
    top: r,
    left: i,
    right: i + a,
    bottom: r + s,
    x: i,
    y: r
  };
}
function M0(n, i, r) {
  let {
    reference: a,
    floating: s
  } = n;
  const f = $n(i), d = tg(i), p = eg(d), m = di(i), y = f === "y", x = a.x + a.width / 2 - s.width / 2, h = a.y + a.height / 2 - s.height / 2, S = a[p] / 2 - s[p] / 2;
  let C;
  switch (m) {
    case "top":
      C = {
        x,
        y: a.y - s.height
      };
      break;
    case "bottom":
      C = {
        x,
        y: a.y + a.height
      };
      break;
    case "right":
      C = {
        x: a.x + a.width,
        y: h
      };
      break;
    case "left":
      C = {
        x: a.x - s.width,
        y: h
      };
      break;
    default:
      C = {
        x: a.x,
        y: a.y
      };
  }
  const w = tr(i);
  return w && (C[d] += S * (w === "end" ? 1 : -1) * (r && y ? -1 : 1)), C;
}
async function fA(n, i) {
  var r;
  i === void 0 && (i = {});
  const {
    x: a,
    y: s,
    platform: f,
    rects: d,
    elements: p,
    strategy: m
  } = n, {
    boundary: y = "clippingAncestors",
    rootBoundary: x = "viewport",
    elementContext: h = "floating",
    altBoundary: S = !1,
    padding: C = 0
  } = Cl(i, n), w = jb(C), R = p[S ? h === "floating" ? "reference" : "floating" : h], T = us(await f.getClippingRect({
    element: (r = await (f.isElement == null ? void 0 : f.isElement(R))) == null || r ? R : R.contextElement || await (f.getDocumentElement == null ? void 0 : f.getDocumentElement(p.floating)),
    boundary: y,
    rootBoundary: x,
    strategy: m
  })), V = h === "floating" ? {
    x: a,
    y: s,
    width: d.floating.width,
    height: d.floating.height
  } : d.reference, H = await (f.getOffsetParent == null ? void 0 : f.getOffsetParent(p.floating)), N = await (f.isElement == null ? void 0 : f.isElement(H)) && await (f.getScale == null ? void 0 : f.getScale(H)) || {
    x: 1,
    y: 1
  }, z = us(f.convertOffsetParentRelativeRectToViewportRelativeRect ? await f.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: p,
    rect: V,
    offsetParent: H,
    strategy: m
  }) : V);
  return {
    top: (T.top - z.top + w.top) / N.y,
    bottom: (z.bottom - T.bottom + w.bottom) / N.y,
    left: (T.left - z.left + w.left) / N.x,
    right: (z.right - T.right + w.right) / N.x
  };
}
const dA = 50, pA = async (n, i, r) => {
  const {
    placement: a = "bottom",
    strategy: s = "absolute",
    middleware: f = [],
    platform: d
  } = r, p = d.detectOverflow ? d : {
    ...d,
    detectOverflow: fA
  }, m = await (d.isRTL == null ? void 0 : d.isRTL(i));
  let y = await d.getElementRects({
    reference: n,
    floating: i,
    strategy: s
  }), {
    x,
    y: h
  } = M0(y, a, m), S = a, C = 0;
  const w = {};
  for (let _ = 0; _ < f.length; _++) {
    const R = f[_];
    if (!R)
      continue;
    const {
      name: T,
      fn: V
    } = R, {
      x: H,
      y: N,
      data: z,
      reset: $
    } = await V({
      x,
      y: h,
      initialPlacement: a,
      placement: S,
      strategy: s,
      middlewareData: w,
      rects: y,
      platform: p,
      elements: {
        reference: n,
        floating: i
      }
    });
    x = H ?? x, h = N ?? h, w[T] = {
      ...w[T],
      ...z
    }, $ && C < dA && (C++, typeof $ == "object" && ($.placement && (S = $.placement), $.rects && (y = $.rects === !0 ? await d.getElementRects({
      reference: n,
      floating: i,
      strategy: s
    }) : $.rects), {
      x,
      y: h
    } = M0(y, S, m)), _ = -1);
  }
  return {
    x,
    y: h,
    placement: S,
    strategy: s,
    middlewareData: w
  };
}, gA = (n) => ({
  name: "arrow",
  options: n,
  async fn(i) {
    const {
      x: r,
      y: a,
      placement: s,
      rects: f,
      platform: d,
      elements: p,
      middlewareData: m
    } = i, {
      element: y,
      padding: x = 0
    } = Cl(n, i) || {};
    if (y == null)
      return {};
    const h = jb(x), S = {
      x: r,
      y: a
    }, C = tg(s), w = eg(C), _ = await d.getDimensions(y), R = C === "y", T = R ? "top" : "left", V = R ? "bottom" : "right", H = R ? "clientHeight" : "clientWidth", N = f.reference[w] + f.reference[C] - S[C] - f.floating[w], z = S[C] - f.reference[C], $ = await (d.getOffsetParent == null ? void 0 : d.getOffsetParent(y));
    let U = $ ? $[H] : 0;
    (!U || !await (d.isElement == null ? void 0 : d.isElement($))) && (U = p.floating[H] || f.floating[w]);
    const F = N / 2 - z / 2, Z = U / 2 - _[w] / 2 - 1, W = fi(h[T], Z), ue = fi(h[V], Z), ie = U - _[w] - ue, de = U / 2 - _[w] / 2 + F, ge = zb(W, de, ie), me = !m.arrow && tr(s) != null && de !== ge && f.reference[w] / 2 - (de < W ? W : ue) - _[w] / 2 < 0, Y = me ? de < W ? de - W : de - ie : 0;
    return {
      [C]: S[C] + Y,
      data: {
        [C]: ge,
        centerOffset: de - ge - Y,
        ...me && {
          alignmentOffset: Y
        }
      },
      reset: me
    };
  }
}), mA = function(n) {
  return n === void 0 && (n = {}), {
    name: "flip",
    options: n,
    async fn(i) {
      var r, a;
      const {
        placement: s,
        middlewareData: f,
        rects: d,
        initialPlacement: p,
        platform: m,
        elements: y
      } = i, {
        mainAxis: x = !0,
        crossAxis: h = !0,
        fallbackPlacements: S,
        fallbackStrategy: C = "bestFit",
        fallbackAxisSideDirection: w = "none",
        flipAlignment: _ = !0,
        ...R
      } = Cl(n, i);
      if ((r = f.arrow) != null && r.alignmentOffset)
        return {};
      const T = di(s), V = $n(p), H = di(p) === p, N = await (m.isRTL == null ? void 0 : m.isRTL(y.floating)), z = S || (H || !_ ? [as(p)] : oA(p)), $ = w !== "none";
      !S && $ && z.push(...sA(p, _, w, N));
      const U = [p, ...z], F = await m.detectOverflow(i, R), Z = [];
      let W = ((a = f.flip) == null ? void 0 : a.overflows) || [];
      if (x && Z.push(F[T]), h) {
        const ge = iA(s, d, N);
        Z.push(F[ge[0]], F[ge[1]]);
      }
      if (W = [...W, {
        placement: s,
        overflows: Z
      }], !Z.every((ge) => ge <= 0)) {
        var ue, ie;
        const ge = (((ue = f.flip) == null ? void 0 : ue.index) || 0) + 1, me = U[ge];
        if (me && (!(h === "alignment" ? V !== $n(me) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        W.every((K) => $n(K.placement) === V ? K.overflows[0] > 0 : !0)))
          return {
            data: {
              index: ge,
              overflows: W
            },
            reset: {
              placement: me
            }
          };
        let Y = (ie = W.filter((ne) => ne.overflows[0] <= 0).sort((ne, K) => ne.overflows[1] - K.overflows[1])[0]) == null ? void 0 : ie.placement;
        if (!Y)
          switch (C) {
            case "bestFit": {
              var de;
              const ne = (de = W.filter((K) => {
                if ($) {
                  const re = $n(K.placement);
                  return re === V || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  re === "y";
                }
                return !0;
              }).map((K) => [K.placement, K.overflows.filter((re) => re > 0).reduce((re, Q) => re + Q, 0)]).sort((K, re) => K[1] - re[1])[0]) == null ? void 0 : de[0];
              ne && (Y = ne);
              break;
            }
            case "initialPlacement":
              Y = p;
              break;
          }
        if (s !== Y)
          return {
            reset: {
              placement: Y
            }
          };
      }
      return {};
    }
  };
};
function z0(n, i) {
  return {
    top: n.top - i.height,
    right: n.right - i.width,
    bottom: n.bottom - i.height,
    left: n.left - i.width
  };
}
function j0(n) {
  return nA.some((i) => n[i] >= 0);
}
const vA = function(n) {
  return n === void 0 && (n = {}), {
    name: "hide",
    options: n,
    async fn(i) {
      const {
        rects: r,
        platform: a
      } = i, {
        strategy: s = "referenceHidden",
        ...f
      } = Cl(n, i);
      switch (s) {
        case "referenceHidden": {
          const d = await a.detectOverflow(i, {
            ...f,
            elementContext: "reference"
          }), p = z0(d, r.reference);
          return {
            data: {
              referenceHiddenOffsets: p,
              referenceHidden: j0(p)
            }
          };
        }
        case "escaped": {
          const d = await a.detectOverflow(i, {
            ...f,
            altBoundary: !0
          }), p = z0(d, r.floating);
          return {
            data: {
              escapedOffsets: p,
              escaped: j0(p)
            }
          };
        }
        default:
          return {};
      }
    }
  };
}, Lb = /* @__PURE__ */ new Set(["left", "top"]);
async function hA(n, i) {
  const {
    placement: r,
    platform: a,
    elements: s
  } = n, f = await (a.isRTL == null ? void 0 : a.isRTL(s.floating)), d = di(r), p = tr(r), m = $n(r) === "y", y = Lb.has(d) ? -1 : 1, x = f && m ? -1 : 1, h = Cl(i, n);
  let {
    mainAxis: S,
    crossAxis: C,
    alignmentAxis: w
  } = typeof h == "number" ? {
    mainAxis: h,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: h.mainAxis || 0,
    crossAxis: h.crossAxis || 0,
    alignmentAxis: h.alignmentAxis
  };
  return p && typeof w == "number" && (C = p === "end" ? w * -1 : w), m ? {
    x: C * x,
    y: S * y
  } : {
    x: S * y,
    y: C * x
  };
}
const yA = function(n) {
  return n === void 0 && (n = 0), {
    name: "offset",
    options: n,
    async fn(i) {
      var r, a;
      const {
        x: s,
        y: f,
        placement: d,
        middlewareData: p
      } = i, m = await hA(i, n);
      return d === ((r = p.offset) == null ? void 0 : r.placement) && (a = p.arrow) != null && a.alignmentOffset ? {} : {
        x: s + m.x,
        y: f + m.y,
        data: {
          ...m,
          placement: d
        }
      };
    }
  };
}, SA = function(n) {
  return n === void 0 && (n = {}), {
    name: "shift",
    options: n,
    async fn(i) {
      const {
        x: r,
        y: a,
        placement: s,
        platform: f
      } = i, {
        mainAxis: d = !0,
        crossAxis: p = !1,
        limiter: m = {
          fn: (V) => {
            let {
              x: H,
              y: N
            } = V;
            return {
              x: H,
              y: N
            };
          }
        },
        ...y
      } = Cl(n, i), x = {
        x: r,
        y: a
      }, h = await f.detectOverflow(i, y), S = $n(s), C = Wp(S);
      let w = x[C], _ = x[S];
      const R = (V, H) => zb(H + h[V === "y" ? "top" : "left"], H, H - h[V === "y" ? "bottom" : "right"]);
      d && (w = R(C, w)), p && (_ = R(S, _));
      const T = m.fn({
        ...i,
        [C]: w,
        [S]: _
      });
      return {
        ...T,
        data: {
          x: T.x - r,
          y: T.y - a,
          enabled: {
            [C]: d,
            [S]: p
          }
        }
      };
    }
  };
}, xA = function(n) {
  return n === void 0 && (n = {}), {
    options: n,
    fn(i) {
      var r, a;
      const {
        x: s,
        y: f,
        placement: d,
        rects: p,
        middlewareData: m
      } = i, {
        offset: y = 0,
        mainAxis: x = !0,
        crossAxis: h = !0
      } = Cl(n, i), S = {
        x: s,
        y: f
      }, C = $n(d), w = Wp(C);
      let _ = S[w], R = S[C];
      const T = Cl(y, i), V = typeof T == "number" ? {
        mainAxis: T,
        crossAxis: 0
      } : {
        mainAxis: (r = T.mainAxis) != null ? r : 0,
        crossAxis: (a = T.crossAxis) != null ? a : 0
      };
      if (x) {
        const z = w === "y" ? "height" : "width", $ = p.reference[w] - p.floating[z] + V.mainAxis, U = p.reference[w] + p.reference[z] - V.mainAxis;
        _ < $ ? _ = $ : _ > U && (_ = U);
      }
      if (h) {
        var H, N;
        const z = w === "y" ? "width" : "height", $ = Lb.has(di(d)), U = p.reference[C] - p.floating[z] + ($ && ((H = m.offset) == null ? void 0 : H[C]) || 0) + ($ ? 0 : V.crossAxis), F = p.reference[C] + p.reference[z] + ($ ? 0 : ((N = m.offset) == null ? void 0 : N[C]) || 0) - ($ ? V.crossAxis : 0);
        R < U ? R = U : R > F && (R = F);
      }
      return {
        [w]: _,
        [C]: R
      };
    }
  };
}, bA = function(n) {
  return n === void 0 && (n = {}), {
    name: "size",
    options: n,
    async fn(i) {
      const {
        placement: r,
        rects: a,
        platform: s,
        elements: f
      } = i, {
        apply: d = () => {
        },
        ...p
      } = Cl(n, i), m = await s.detectOverflow(i, p), y = di(r), x = tr(r), h = $n(r) === "y", {
        width: S,
        height: C
      } = a.floating;
      let w, _;
      y === "top" || y === "bottom" ? (w = y, _ = x === (await (s.isRTL == null ? void 0 : s.isRTL(f.floating)) ? "start" : "end") ? "left" : "right") : (_ = y, w = x === "end" ? "top" : "bottom");
      const R = C - m.top - m.bottom, T = S - m.left - m.right, V = fi(C - m[w], R), H = fi(S - m[_], T), N = i.middlewareData.shift, z = !N;
      let $ = V, U = H;
      N != null && N.enabled.x && (U = T), N != null && N.enabled.y && ($ = R), z && !x && (h ? U = S - 2 * Sl(m.left, m.right) : $ = C - 2 * Sl(m.top, m.bottom)), await d({
        ...i,
        availableWidth: U,
        availableHeight: $
      });
      const F = await s.getDimensions(f.floating);
      return S !== F.width || C !== F.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function Cs() {
  return typeof window < "u";
}
function nr(n) {
  return Hb(n) ? (n.nodeName || "").toLowerCase() : "#document";
}
function Vt(n) {
  var i;
  return (n == null || (i = n.ownerDocument) == null ? void 0 : i.defaultView) || window;
}
function Ol(n) {
  var i;
  return (i = (Hb(n) ? n.ownerDocument : n.document) || window.document) == null ? void 0 : i.documentElement;
}
function Hb(n) {
  return Cs() ? n instanceof Node || n instanceof Vt(n).Node : !1;
}
function Gn(n) {
  return Cs() ? n instanceof Element || n instanceof Vt(n).Element : !1;
}
function gi(n) {
  return Cs() ? n instanceof HTMLElement || n instanceof Vt(n).HTMLElement : !1;
}
function L0(n) {
  return !Cs() || typeof ShadowRoot > "u" ? !1 : n instanceof ShadowRoot || n instanceof Vt(n).ShadowRoot;
}
function Es(n) {
  const {
    overflow: i,
    overflowX: r,
    overflowY: a,
    display: s
  } = In(n);
  return /auto|scroll|overlay|hidden|clip/.test(i + a + r) && s !== "inline" && s !== "contents";
}
function CA(n) {
  return /^(table|td|th)$/.test(nr(n));
}
function ws(n) {
  try {
    if (n.matches(":popover-open"))
      return !0;
  } catch {
  }
  try {
    return n.matches(":modal");
  } catch {
    return !1;
  }
}
const EA = /transform|translate|scale|rotate|perspective|filter/, wA = /paint|layout|strict|content/, Pi = (n) => !!n && n !== "none";
let Pd;
function ng(n) {
  const i = Gn(n) ? In(n) : n;
  return Pi(i.transform) || Pi(i.translate) || Pi(i.scale) || Pi(i.rotate) || Pi(i.perspective) || !lg() && (Pi(i.backdropFilter) || Pi(i.filter)) || EA.test(i.willChange || "") || wA.test(i.contain || "");
}
function _A(n) {
  let i = qi(n);
  for (; gi(i) && !la(i); ) {
    if (ng(i))
      return i;
    if (ws(i))
      return null;
    i = qi(i);
  }
  return null;
}
function lg() {
  return Pd == null && (Pd = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), Pd;
}
function la(n) {
  return /^(html|body|#document)$/.test(nr(n));
}
function In(n) {
  return Vt(n).getComputedStyle(n);
}
function _s(n) {
  return Gn(n) ? {
    scrollLeft: n.scrollLeft,
    scrollTop: n.scrollTop
  } : {
    scrollLeft: n.scrollX,
    scrollTop: n.scrollY
  };
}
function qi(n) {
  if (nr(n) === "html")
    return n;
  const i = (
    // Step into the shadow DOM of the parent of a slotted node.
    n.assignedSlot || // DOM Element detected.
    n.parentNode || // ShadowRoot detected.
    L0(n) && n.host || // Fallback.
    Ol(n)
  );
  return L0(i) ? i.host : i;
}
function Vb(n) {
  const i = qi(n);
  return la(i) ? (n.ownerDocument || n).body : gi(i) && Es(i) ? i : Vb(i);
}
function ia(n, i, r) {
  var a;
  i === void 0 && (i = []), r === void 0 && (r = !0);
  const s = Vb(n), f = s === ((a = n.ownerDocument) == null ? void 0 : a.body), d = Vt(s);
  if (f) {
    const p = yp(d);
    return i.concat(d, d.visualViewport || [], Es(s) ? s : [], p && r ? ia(p) : []);
  } else
    return i.concat(s, ia(s, [], r));
}
function yp(n) {
  return n.parent && Object.getPrototypeOf(n.parent) ? n.frameElement : null;
}
function Ub(n) {
  const i = In(n);
  let r = parseFloat(i.width) || 0, a = parseFloat(i.height) || 0;
  const s = gi(n), f = s ? n.offsetWidth : r, d = s ? n.offsetHeight : a, p = rs(r) !== f || rs(a) !== d;
  return p && (r = f, a = d), {
    width: r,
    height: a,
    $: p
  };
}
function ig(n) {
  return Gn(n) ? n : n.contextElement;
}
function Xo(n) {
  const i = ig(n);
  if (!gi(i))
    return xl(1);
  const r = i.getBoundingClientRect(), {
    width: a,
    height: s,
    $: f
  } = Ub(i);
  let d = (f ? rs(r.width) : r.width) / a, p = (f ? rs(r.height) : r.height) / s;
  return (!d || !Number.isFinite(d)) && (d = 1), (!p || !Number.isFinite(p)) && (p = 1), {
    x: d,
    y: p
  };
}
const RA = /* @__PURE__ */ xl(0);
function $b(n) {
  const i = Vt(n);
  return !lg() || !i.visualViewport ? RA : {
    x: i.visualViewport.offsetLeft,
    y: i.visualViewport.offsetTop
  };
}
function TA(n, i, r) {
  return i === void 0 && (i = !1), !!r && i && r === Vt(n);
}
function Fi(n, i, r, a) {
  i === void 0 && (i = !1), r === void 0 && (r = !1);
  const s = n.getBoundingClientRect(), f = ig(n);
  let d = xl(1);
  i && (a ? Gn(a) && (d = Xo(a)) : d = Xo(n));
  const p = TA(f, r, a) ? $b(f) : xl(0);
  let m = (s.left + p.x) / d.x, y = (s.top + p.y) / d.y, x = s.width / d.x, h = s.height / d.y;
  if (f && a) {
    const S = Vt(f), C = Gn(a) ? Vt(a) : a;
    let w = S, _ = yp(w);
    for (; _ && C !== w; ) {
      const R = Xo(_), T = _.getBoundingClientRect(), V = In(_), H = T.left + (_.clientLeft + parseFloat(V.paddingLeft)) * R.x, N = T.top + (_.clientTop + parseFloat(V.paddingTop)) * R.y;
      m *= R.x, y *= R.y, x *= R.x, h *= R.y, m += H, y += N, w = Vt(_), _ = yp(w);
    }
  }
  return us({
    width: x,
    height: h,
    x: m,
    y
  });
}
function Rs(n, i) {
  const r = _s(n).scrollLeft;
  return i ? i.left + r : Fi(Ol(n)).left + r;
}
function Pb(n, i) {
  const r = n.getBoundingClientRect(), a = r.left + i.scrollLeft - Rs(n, r), s = r.top + i.scrollTop;
  return {
    x: a,
    y: s
  };
}
function OA(n) {
  let {
    elements: i,
    rect: r,
    offsetParent: a,
    strategy: s
  } = n;
  const f = s === "fixed", d = Ol(a), p = i ? ws(i.floating) : !1;
  if (a === d || p && f)
    return r;
  let m = {
    scrollLeft: 0,
    scrollTop: 0
  }, y = xl(1);
  const x = xl(0), h = gi(a);
  if ((h || !f) && ((nr(a) !== "body" || Es(d)) && (m = _s(a)), h)) {
    const C = Fi(a);
    y = Xo(a), x.x = C.x + a.clientLeft, x.y = C.y + a.clientTop;
  }
  const S = d && !h && !f ? Pb(d, m) : xl(0);
  return {
    width: r.width * y.x,
    height: r.height * y.y,
    x: r.x * y.x - m.scrollLeft * y.x + x.x + S.x,
    y: r.y * y.y - m.scrollTop * y.y + x.y + S.y
  };
}
function AA(n) {
  return n.getClientRects ? Array.from(n.getClientRects()) : [];
}
function DA(n) {
  const i = _s(n), r = n.ownerDocument.body, a = Sl(n.scrollWidth, n.clientWidth, r.scrollWidth, r.clientWidth), s = Sl(n.scrollHeight, n.clientHeight, r.scrollHeight, r.clientHeight);
  let f = -i.scrollLeft + Rs(n);
  const d = -i.scrollTop;
  return In(r).direction === "rtl" && (f += Sl(n.clientWidth, r.clientWidth) - a), {
    width: a,
    height: s,
    x: f,
    y: d
  };
}
const NA = 25;
function MA(n, i, r) {
  r === void 0 && (r = "viewport");
  const a = r === "layoutViewport", s = Vt(n), f = Ol(n), d = s.visualViewport;
  let p = f.clientWidth, m = f.clientHeight, y = 0, x = 0;
  if (d) {
    const S = !lg() || i === "fixed";
    a ? S || (y = -d.offsetLeft, x = -d.offsetTop) : (p = d.width, m = d.height, S && (y = d.offsetLeft, x = d.offsetTop));
  }
  if (Rs(f) <= 0) {
    const S = f.ownerDocument, C = S.body, w = getComputedStyle(C), _ = S.compatMode === "CSS1Compat" && parseFloat(w.marginLeft) + parseFloat(w.marginRight) || 0, R = Math.abs(f.clientWidth - C.clientWidth - _), T = getComputedStyle(f).scrollbarGutter === "stable both-edges" ? R / 2 : R;
    T <= NA && (p -= T);
  }
  return {
    width: p,
    height: m,
    x: y,
    y: x
  };
}
function zA(n, i) {
  const r = Fi(n, !0, i === "fixed"), a = r.top + n.clientTop, s = r.left + n.clientLeft, f = Xo(n), d = n.clientWidth * f.x, p = n.clientHeight * f.y, m = s * f.x, y = a * f.y;
  return {
    width: d,
    height: p,
    x: m,
    y
  };
}
function H0(n, i, r) {
  let a;
  if (i === "viewport" || i === "layoutViewport")
    a = MA(n, r, i);
  else if (i === "document")
    a = DA(Ol(n));
  else if (Gn(i))
    a = zA(i, r);
  else {
    const s = $b(n);
    a = {
      x: i.x - s.x,
      y: i.y - s.y,
      width: i.width,
      height: i.height
    };
  }
  return us(a);
}
function jA(n, i) {
  const r = i.get(n);
  if (r)
    return r;
  let a = ia(n, [], !1).filter((p) => Gn(p) && nr(p) !== "body"), s = null;
  const f = In(n).position === "fixed";
  let d = f ? qi(n) : n;
  for (; Gn(d) && !la(d); ) {
    const p = In(d), m = ng(d), y = s ? s.position : f ? "fixed" : "";
    !m && (y === "fixed" || y === "absolute" && p.position === "static") ? a = a.filter((h) => h !== d) : s = p, d = qi(d);
  }
  return i.set(n, a), a;
}
function LA(n) {
  let {
    element: i,
    boundary: r,
    rootBoundary: a,
    strategy: s
  } = n;
  const d = [...r === "clippingAncestors" ? ws(i) ? [] : jA(i, this._c) : [].concat(r), a], p = H0(i, d[0], s);
  let m = p.top, y = p.right, x = p.bottom, h = p.left;
  for (let S = 1; S < d.length; S++) {
    const C = H0(i, d[S], s);
    m = Sl(C.top, m), y = fi(C.right, y), x = fi(C.bottom, x), h = Sl(C.left, h);
  }
  return {
    width: y - h,
    height: x - m,
    x: h,
    y: m
  };
}
function HA(n) {
  const {
    width: i,
    height: r
  } = Ub(n);
  return {
    width: i,
    height: r
  };
}
function VA(n, i, r) {
  const a = gi(i), s = Ol(i), f = r === "fixed", d = Fi(n, !0, f, i);
  let p = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const m = xl(0);
  if ((a || !f) && ((nr(i) !== "body" || Es(s)) && (p = _s(i)), a)) {
    const S = Fi(i, !0, f, i);
    m.x = S.x + i.clientLeft, m.y = S.y + i.clientTop;
  }
  !a && s && (m.x = Rs(s));
  const y = s && !a && !f ? Pb(s, p) : xl(0), x = d.left + p.scrollLeft - m.x - y.x, h = d.top + p.scrollTop - m.y - y.y;
  return {
    x,
    y: h,
    width: d.width,
    height: d.height
  };
}
function Bd(n) {
  return In(n).position === "static";
}
function V0(n, i) {
  if (!gi(n) || In(n).position === "fixed")
    return null;
  if (i)
    return i(n);
  let r = n.offsetParent;
  return Ol(n) === r && (r = r.ownerDocument.body), r;
}
function Bb(n, i) {
  const r = Vt(n);
  if (ws(n))
    return r;
  if (!gi(n)) {
    let s = qi(n);
    for (; s && !la(s); ) {
      if (Gn(s) && !Bd(s))
        return s;
      s = qi(s);
    }
    return r;
  }
  let a = V0(n, i);
  for (; a && CA(a) && Bd(a); )
    a = V0(a, i);
  return a && la(a) && Bd(a) && !ng(a) ? r : a || _A(n) || r;
}
const UA = async function(n) {
  const i = this.getOffsetParent || Bb, r = this.getDimensions, a = await r(n.floating);
  return {
    reference: VA(n.reference, await i(n.floating), n.strategy),
    floating: {
      x: 0,
      y: 0,
      width: a.width,
      height: a.height
    }
  };
};
function $A(n) {
  return In(n).direction === "rtl";
}
const PA = {
  convertOffsetParentRelativeRectToViewportRelativeRect: OA,
  getDocumentElement: Ol,
  getClippingRect: LA,
  getOffsetParent: Bb,
  getElementRects: UA,
  getClientRects: AA,
  getDimensions: HA,
  getScale: Xo,
  isElement: Gn,
  isRTL: $A
};
function Gb(n, i) {
  return n.x === i.x && n.y === i.y && n.width === i.width && n.height === i.height;
}
function BA(n, i, r) {
  let a = null, s;
  const f = Ol(n);
  function d() {
    var x;
    clearTimeout(s), (x = a) == null || x.disconnect(), a = null;
  }
  function p(x, h) {
    x === void 0 && (x = !1), h === void 0 && (h = 1), d();
    const S = n.getBoundingClientRect(), {
      left: C,
      top: w,
      width: _,
      height: R
    } = S;
    if (x || i(), !_ || !R)
      return;
    const T = ku(w), V = ku(f.clientWidth - (C + _)), H = ku(f.clientHeight - (w + R)), N = ku(C), $ = {
      rootMargin: -T + "px " + -V + "px " + -H + "px " + -N + "px",
      threshold: Sl(0, fi(1, h)) || 1
    };
    let U = !0;
    function F(Z) {
      const W = Z[0].intersectionRatio;
      if (!Gb(S, n.getBoundingClientRect()))
        return p();
      if (W !== h) {
        if (!U)
          return p();
        W ? p(!1, W) : s = setTimeout(() => {
          p(!1, 1e-7);
        }, 1e3);
      }
      U = !1;
    }
    try {
      a = new IntersectionObserver(F, {
        ...$,
        // Handle <iframe>s
        root: f.ownerDocument
      });
    } catch {
      a = new IntersectionObserver(F, $);
    }
    a.observe(n);
  }
  const m = Vt(n), y = () => p(r);
  return m.addEventListener("resize", y), p(!0), () => {
    m.removeEventListener("resize", y), d();
  };
}
function GA(n, i, r, a) {
  a === void 0 && (a = {});
  const {
    ancestorScroll: s = !0,
    ancestorResize: f = !0,
    elementResize: d = typeof ResizeObserver == "function",
    layoutShift: p = typeof IntersectionObserver == "function",
    animationFrame: m = !1
  } = a, y = ig(n), x = s || f ? [...y ? ia(y) : [], ...i ? ia(i) : []] : [];
  x.forEach((T) => {
    s && T.addEventListener("scroll", r), f && T.addEventListener("resize", r);
  });
  const h = y && p ? BA(y, r, f) : null;
  let S = -1, C = null;
  d && (C = new ResizeObserver((T) => {
    let [V] = T;
    V && V.target === y && C && i && (C.unobserve(i), cancelAnimationFrame(S), S = requestAnimationFrame(() => {
      var H;
      (H = C) == null || H.observe(i);
    })), r();
  }), y && !m && C.observe(y), i && C.observe(i));
  let w, _ = m ? Fi(n) : null;
  m && R();
  function R() {
    const T = Fi(n);
    _ && !Gb(_, T) && r(), _ = T, w = requestAnimationFrame(R);
  }
  return r(), () => {
    var T;
    x.forEach((V) => {
      s && V.removeEventListener("scroll", r), f && V.removeEventListener("resize", r);
    }), h == null || h(), (T = C) == null || T.disconnect(), C = null, m && cancelAnimationFrame(w);
  };
}
const IA = yA, qA = SA, FA = mA, YA = bA, XA = vA, U0 = gA, kA = xA, KA = (n, i, r) => {
  const a = /* @__PURE__ */ new Map(), s = r ?? {}, f = {
    ...PA,
    ...s.platform,
    _c: a
  };
  return pA(n, i, {
    ...s,
    platform: f
  });
};
var ZA = typeof document < "u", QA = function() {
}, ts = ZA ? v.useLayoutEffect : QA;
function ss(n, i) {
  if (n === i)
    return !0;
  if (typeof n != typeof i)
    return !1;
  if (typeof n == "function" && n.toString() === i.toString())
    return !0;
  let r, a, s;
  if (n && i && typeof n == "object") {
    if (Array.isArray(n)) {
      if (r = n.length, r !== i.length) return !1;
      for (a = r; a-- !== 0; )
        if (!ss(n[a], i[a]))
          return !1;
      return !0;
    }
    if (s = Object.keys(n), r = s.length, r !== Object.keys(i).length)
      return !1;
    for (a = r; a-- !== 0; )
      if (!{}.hasOwnProperty.call(i, s[a]))
        return !1;
    for (a = r; a-- !== 0; ) {
      const f = s[a];
      if (!(f === "_owner" && n.$$typeof) && !ss(n[f], i[f]))
        return !1;
    }
    return !0;
  }
  return n !== n && i !== i;
}
function Ib(n) {
  return typeof window > "u" ? 1 : (n.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function $0(n, i) {
  const r = Ib(n);
  return Math.round(i * r) / r;
}
function Gd(n) {
  const i = v.useRef(n);
  return ts(() => {
    i.current = n;
  }), i;
}
function JA(n) {
  n === void 0 && (n = {});
  const {
    placement: i = "bottom",
    strategy: r = "absolute",
    middleware: a = [],
    platform: s,
    elements: {
      reference: f,
      floating: d
    } = {},
    transform: p = !0,
    whileElementsMounted: m,
    open: y
  } = n, [x, h] = v.useState({
    x: 0,
    y: 0,
    strategy: r,
    placement: i,
    middlewareData: {},
    isPositioned: !1
  }), [S, C] = v.useState(a);
  ss(S, a) || C(a);
  const [w, _] = v.useState(null), [R, T] = v.useState(null), V = v.useCallback((K) => {
    K !== $.current && ($.current = K, _(K));
  }, []), H = v.useCallback((K) => {
    K !== U.current && (U.current = K, T(K));
  }, []), N = f || w, z = d || R, $ = v.useRef(null), U = v.useRef(null), F = v.useRef(x), Z = m != null, W = Gd(m), ue = Gd(s), ie = Gd(y), de = v.useCallback(() => {
    if (!$.current || !U.current)
      return;
    const K = {
      placement: i,
      strategy: r,
      middleware: S
    };
    ue.current && (K.platform = ue.current), KA($.current, U.current, K).then((re) => {
      const Q = {
        ...re,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: ie.current !== !1
      };
      ge.current && !ss(F.current, Q) && (F.current = Q, Wt.flushSync(() => {
        h(Q);
      }));
    });
  }, [S, i, r, ue, ie]);
  ts(() => {
    y === !1 && F.current.isPositioned && (F.current.isPositioned = !1, h((K) => ({
      ...K,
      isPositioned: !1
    })));
  }, [y]);
  const ge = v.useRef(!1);
  ts(() => (ge.current = !0, () => {
    ge.current = !1;
  }), []), ts(() => {
    if (N && ($.current = N), z && (U.current = z), N && z) {
      if (W.current)
        return W.current(N, z, de);
      de();
    }
  }, [N, z, de, W, Z]);
  const me = v.useMemo(() => ({
    reference: $,
    floating: U,
    setReference: V,
    setFloating: H
  }), [V, H]), Y = v.useMemo(() => ({
    reference: N,
    floating: z
  }), [N, z]), ne = v.useMemo(() => {
    const K = {
      position: r,
      left: 0,
      top: 0
    };
    if (!Y.floating)
      return K;
    const re = $0(Y.floating, x.x), Q = $0(Y.floating, x.y);
    return p ? {
      ...K,
      transform: "translate(" + re + "px, " + Q + "px)",
      ...Ib(Y.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: r,
      left: re,
      top: Q
    };
  }, [r, p, Y.floating, x.x, x.y]);
  return v.useMemo(() => ({
    ...x,
    update: de,
    refs: me,
    elements: Y,
    floatingStyles: ne
  }), [x, de, me, Y, ne]);
}
const WA = (n) => {
  function i(r) {
    return {}.hasOwnProperty.call(r, "current");
  }
  return {
    name: "arrow",
    options: n,
    fn(r) {
      const {
        element: a,
        padding: s
      } = typeof n == "function" ? n(r) : n;
      return a && i(a) ? a.current != null ? U0({
        element: a.current,
        padding: s
      }).fn(r) : {} : a ? U0({
        element: a,
        padding: s
      }).fn(r) : {};
    }
  };
}, eD = (n, i) => {
  const r = IA(n);
  return {
    name: r.name,
    fn: r.fn,
    options: [n, i]
  };
}, tD = (n, i) => {
  const r = qA(n);
  return {
    name: r.name,
    fn: r.fn,
    options: [n, i]
  };
}, nD = (n, i) => ({
  fn: kA(n).fn,
  options: [n, i]
}), lD = (n, i) => {
  const r = FA(n);
  return {
    name: r.name,
    fn: r.fn,
    options: [n, i]
  };
}, iD = (n, i) => {
  const r = YA(n);
  return {
    name: r.name,
    fn: r.fn,
    options: [n, i]
  };
}, oD = (n, i) => {
  const r = XA(n);
  return {
    name: r.name,
    fn: r.fn,
    options: [n, i]
  };
}, rD = (n, i) => {
  const r = WA(n);
  return {
    name: r.name,
    fn: r.fn,
    options: [n, i]
  };
};
var aD = Object.defineProperty, og = (n, i) => aD(n, "name", { value: i, configurable: !0 });
function Sp(n, i) {
  if (typeof n == "function")
    return n(i);
  n != null && (n.current = i);
}
og(Sp, "setRef");
function qb(...n) {
  return (i) => {
    let r = !1;
    const a = n.map((s) => {
      const f = Sp(s, i);
      return !r && typeof f == "function" && (r = !0), f;
    });
    if (r)
      return () => {
        for (let s = 0; s < a.length; s++) {
          const f = a[s];
          typeof f == "function" ? f() : Sp(n[s], null);
        }
      };
  };
}
og(qb, "composeRefs");
function Ts(...n) {
  return v.useCallback(qb(...n), n);
}
og(Ts, "useComposedRefs");
var uD = Object.defineProperty, gn = (n, i) => uD(n, "name", { value: i, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function sD(n, i) {
  const r = v.createContext(i);
  r.displayName = n + "Context";
  const a = /* @__PURE__ */ gn((f) => {
    const { children: d, ...p } = f, m = v.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ E.jsx(r.Provider, { value: m, children: d });
  }, "Provider");
  a.displayName = n + "Provider";
  function s(f, d = {}) {
    const { optional: p = !1 } = d, m = v.useContext(r);
    if (m) return m;
    if (i !== void 0) return i;
    if (!p)
      throw new Error(`\`${f}\` must be used within \`${n}\``);
  }
  return gn(s, "useContext"), [a, s];
}
gn(sD, "createContext");
// @__NO_SIDE_EFFECTS__
function Fb(n, i = []) {
  let r = [];
  function a(f, d) {
    const p = v.createContext(d);
    p.displayName = f + "Context";
    const m = r.length;
    r = [...r, d];
    const y = /* @__PURE__ */ gn((h) => {
      var T;
      const { scope: S, children: C, ...w } = h, _ = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[m]) || p, R = v.useMemo(() => w, Object.values(w));
      return /* @__PURE__ */ E.jsx(_.Provider, { value: R, children: C });
    }, "Provider");
    y.displayName = f + "Provider";
    function x(h, S, C = {}) {
      var T;
      const { optional: w = !1 } = C, _ = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[m]) || p, R = v.useContext(_);
      if (R) return R;
      if (d !== void 0) return d;
      if (!w)
        throw new Error(`\`${h}\` must be used within \`${f}\``);
    }
    return gn(x, "useContext"), [y, x];
  }
  gn(a, "createContext");
  const s = /* @__PURE__ */ gn(() => {
    const f = r.map((d) => v.createContext(d));
    return /* @__PURE__ */ gn(function(p) {
      const m = (p == null ? void 0 : p[n]) || f;
      return v.useMemo(
        () => ({ [`__scope${n}`]: { ...p, [n]: m } }),
        [p, m]
      );
    }, "useScope");
  }, "createScope");
  return s.scopeName = n, [a, Yb(s, ...i)];
}
gn(Fb, "createContextScope");
function Yb(...n) {
  const i = n[0];
  if (n.length === 1) return i;
  const r = /* @__PURE__ */ gn(() => {
    const a = n.map((s) => ({
      useScope: s(),
      scopeName: s.scopeName
    }));
    return /* @__PURE__ */ gn(function(f) {
      const d = a.reduce((p, { useScope: m, scopeName: y }) => {
        const h = m(f)[`__scope${y}`];
        return { ...p, ...h };
      }, {});
      return v.useMemo(() => ({ [`__scope${i.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = i.scopeName, r;
}
gn(Yb, "composeContextScopes");
var cD = Object.defineProperty, Qn = (n, i) => cD(n, "name", { value: i, configurable: !0 }), P0 = Ut[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function Xb(n) {
  const i = v.forwardRef((r, a) => {
    let { children: s, ...f } = r, d = null, p = !1;
    const m = [];
    s = pi(s), v.Children.forEach(s, (S) => {
      var C;
      if (Qb(S)) {
        p = !0;
        const w = S;
        let _ = "child" in w.props ? w.props.child : w.props.children;
        for (; Rl(_) && typeof P0 == "function"; )
          _ = P0(_._payload);
        d = dD(w, _), m.push((C = d == null ? void 0 : d.props) == null ? void 0 : C.children);
      } else
        m.push(S);
    }), d ? d = v.cloneElement(d, void 0, m) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && v.Children.count(s) === 1 && v.isValidElement(s) && (d = s)
    );
    const y = d ? Zb(d) : void 0, x = Ts(a, y);
    if (!d) {
      if (s || s === 0)
        throw new Error(
          p ? gD(n) : pD(n)
        );
      return s;
    }
    const h = Kb(f, d.props ?? {});
    return d.type !== v.Fragment && (h.ref = a ? x : y), v.cloneElement(d, h);
  });
  return i.displayName = `${n}.Slot`, i;
}
Qn(Xb, "createSlot");
var kb = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function fD(n) {
  const i = /* @__PURE__ */ Qn((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return i.displayName = `${n}.Slottable`, i.__radixId = kb, i;
}
Qn(fD, "createSlottable");
var dD = /* @__PURE__ */ Qn((n, i) => "child" in n.props ? v.isValidElement(i) ? v.cloneElement(i, void 0, n.props.children(i.props.children)) : null : v.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function Kb(n, i) {
  const r = { ...i };
  for (const a in i) {
    const s = n[a], f = i[a];
    /^on[A-Z]/.test(a) ? s && f ? r[a] = (...p) => {
      const m = f(...p);
      return s(...p), m;
    } : s && (r[a] = s) : a === "style" ? r[a] = { ...s, ...f } : a === "className" ? r[a] = [s, f].filter(Boolean).join(" ") : a === "aria-describedby" && (r[a] = Jb(f, s));
  }
  return { ...n, ...r };
}
Qn(Kb, "mergeProps");
function Zb(n) {
  var a, s;
  let i = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? n.ref : (i = (s = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
Qn(Zb, "getElementRef");
function Qb(n) {
  return v.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === kb;
}
Qn(Qb, "isSlottable");
function Jb(...n) {
  const i = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of String(r).trim().split(/\s+/))
        a && i.add(a);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
Qn(Jb, "concatAriaDescribedby");
var pD = /* @__PURE__ */ Qn((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), gD = /* @__PURE__ */ Qn((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), mD = Object.defineProperty, vD = (n, i) => mD(n, "name", { value: i, configurable: !0 }), hD = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], Wb = hD.reduce((n, i) => {
  const r = /* @__PURE__ */ Xb(`Primitive.${i}`), a = v.forwardRef((s, f) => {
    const { asChild: d, ...p } = s, m = d ? r : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ E.jsx(m, { ...p, ref: f });
  });
  return a.displayName = `Primitive.${i}`, { ...n, [i]: a };
}, {});
function yD(n, i) {
  n && Wt.flushSync(() => n.dispatchEvent(i));
}
vD(yD, "dispatchDiscreteCustomEvent");
var SD = Object.defineProperty, xD = (n, i) => SD(n, "name", { value: i, configurable: !0 });
function e1(n) {
  const [i, r] = v.useState(void 0);
  return et(() => {
    if (n) {
      r({ width: n.offsetWidth, height: n.offsetHeight });
      let a = 0;
      const s = new ResizeObserver((f) => {
        if (!Array.isArray(f) || !f.length)
          return;
        const d = f[0];
        window.cancelAnimationFrame(a), a = window.requestAnimationFrame(() => {
          let p, m;
          if ("borderBoxSize" in d) {
            const y = d.borderBoxSize, x = Array.isArray(y) ? y[0] : y;
            p = x.inlineSize, m = x.blockSize;
          } else
            p = n.offsetWidth, m = n.offsetHeight;
          r({ width: p, height: m });
        });
      });
      return s.observe(n, { box: "border-box" }), () => {
        window.cancelAnimationFrame(a), s.unobserve(n);
      };
    } else
      r(void 0);
  }, [n]), i;
}
xD(e1, "useSize");
var bD = Object.defineProperty, ai = (n, i) => bD(n, "name", { value: i, configurable: !0 }), B0 = {
  Partial: "partial"
}, G0 = {
  Optimized: "optimized",
  Always: "always"
}, t1 = "Popper", [n1, l1] = /* @__PURE__ */ Fb(t1), [CD, i1] = n1(t1), ED = /* @__PURE__ */ ai((n) => {
  const { __scopePopper: i, children: r } = n, [a, s] = v.useState(null), [f, d] = v.useState(void 0);
  return /* @__PURE__ */ E.jsx(
    CD,
    {
      scope: i,
      anchor: a,
      onAnchorChange: s,
      placementState: f,
      setPlacementState: d,
      children: r
    }
  );
}, "Popper"), wD = "PopperAnchor", _D = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ ai(function(i, r) {
    const { __scopePopper: a, virtualRef: s, ...f } = i, d = i1(wD, a), p = v.useRef(null), m = d.onAnchorChange, y = v.useCallback(
      (_) => {
        p.current = _, _ && m(_);
      },
      [m]
    ), x = Ts(r, y), h = v.useRef(null);
    v.useEffect(() => {
      if (!s)
        return;
      const _ = h.current;
      h.current = s.current, _ !== h.current && m(h.current);
    });
    const S = d.placementState && Os(d.placementState), C = S == null ? void 0 : S[0], w = S == null ? void 0 : S[1];
    return s ? null : /* @__PURE__ */ E.jsx(
      Wb.div,
      {
        "data-radix-popper-side": C,
        "data-radix-popper-align": w,
        ...f,
        ref: x
      }
    );
  }, "PopperAnchor")
), o1 = "PopperContent", [RD, JN] = n1(o1), TD = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ ai(function(i, r) {
    var Ee, te, J, ae, be, Te, De;
    const {
      __scopePopper: a,
      side: s = "bottom",
      sideOffset: f = 0,
      align: d = "center",
      alignOffset: p = 0,
      arrowPadding: m = 0,
      avoidCollisions: y = !0,
      collisionBoundary: x = [],
      collisionPadding: h = 0,
      sticky: S = B0.Partial,
      hideWhenDetached: C = !1,
      updatePositionStrategy: w = G0.Optimized,
      onPlaced: _,
      ...R
    } = i, T = i1(o1, a), [V, H] = v.useState(null), N = Ts(r, H), [z, $] = v.useState(null), U = e1(z), F = (U == null ? void 0 : U.width) ?? 0, Z = (U == null ? void 0 : U.height) ?? 0, W = s + (d !== "center" ? "-" + d : ""), ue = typeof h == "number" ? h : { top: 0, right: 0, bottom: 0, left: 0, ...h }, ie = Array.isArray(x) ? x : [x], de = ie.length > 0, ge = {
      padding: ue,
      boundary: ie.filter(r1),
      // with `strategy: 'fixed'`, this is the only way to get it to respect boundaries
      altBoundary: de
    }, { refs: me, floatingStyles: Y, placement: ne, isPositioned: K, middlewareData: re } = JA({
      // default to `fixed` strategy so users don't have to pick and we also avoid focus scroll issues
      strategy: "fixed",
      placement: W,
      whileElementsMounted: /* @__PURE__ */ ai((...st) => GA(...st, {
        animationFrame: w === G0.Always
      }), "whileElementsMounted"),
      elements: {
        reference: T.anchor
      },
      middleware: [
        eD({ mainAxis: f + Z, alignmentAxis: p }),
        y && tD({
          mainAxis: !0,
          crossAxis: !1,
          // Spread rather than passing `limiter: undefined`, which
          // `exactOptionalPropertyTypes` rejects for Floating UI's optional option.
          ...S === B0.Partial ? { limiter: nD() } : {},
          ...ge
        }),
        y && lD({ ...ge }),
        iD({
          ...ge,
          apply: /* @__PURE__ */ ai(({ elements: st, rects: Ye, availableWidth: je, availableHeight: en }) => {
            const { width: vi, height: _n } = Ye.reference, Wn = st.floating.style;
            Wn.setProperty("--radix-popper-available-width", `${je}px`), Wn.setProperty("--radix-popper-available-height", `${en}px`), Wn.setProperty("--radix-popper-anchor-width", `${vi}px`), Wn.setProperty("--radix-popper-anchor-height", `${_n}px`);
          }, "apply")
        }),
        z && rD({ element: z, padding: m }),
        OD({ arrowWidth: F, arrowHeight: Z }),
        C && // `hide` detects whether the anchor (reference) is clipped, so when
        // no explicit `collisionBoundary` is set we omit `boundary` entirely
        // and fall back to Floating UI's default clipping ancestors (e.g. a
        // scrollable menu). This lets an occluded submenu hide once its anchor
        // scrolls out of view (#3237). The collision/size middlewares
        // deliberately keep the viewport-based default to avoid clamping
        // content rendered inside transformed or overflow-clipping portal
        // containers. The key is omitted rather than set to `undefined`
        // because `exactOptionalPropertyTypes` rejects the explicit value.
        oD(
          de ? { strategy: "referenceHidden", ...ge } : {
            strategy: "referenceHidden",
            padding: ge.padding,
            altBoundary: ge.altBoundary
          }
        )
      ]
    }), Q = T.setPlacementState;
    et(() => (Q(ne), () => {
      Q(void 0);
    }), [ne, Q]);
    const [k, se] = Os(ne), Se = Bn(_);
    et(() => {
      K && (Se == null || Se());
    }, [K, Se]);
    const A = (Ee = re.arrow) == null ? void 0 : Ee.x, X = (te = re.arrow) == null ? void 0 : te.y, le = ((J = re.arrow) == null ? void 0 : J.centerOffset) !== 0, [oe, Ce] = v.useState();
    return et(() => {
      V && Ce(window.getComputedStyle(V).zIndex);
    }, [V]), /* @__PURE__ */ E.jsx(
      "div",
      {
        ref: me.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...Y,
          transform: K ? Y.transform : "translate(0, -200%)",
          // keep off the page when measuring
          minWidth: "max-content",
          zIndex: oe,
          "--radix-popper-transform-origin": [
            (ae = re.transformOrigin) == null ? void 0 : ae.x,
            (be = re.transformOrigin) == null ? void 0 : be.y
          ].join(" "),
          // hide the content if using the hide middleware and should be hidden
          // set visibility to hidden and disable pointer events so the UI behaves
          // as if the PopperContent isn't there at all
          ...((Te = re.hide) == null ? void 0 : Te.referenceHidden) && {
            visibility: "hidden",
            pointerEvents: "none"
          }
        },
        dir: i.dir,
        children: /* @__PURE__ */ E.jsx(
          RD,
          {
            scope: a,
            placedSide: k,
            placedAlign: se,
            onArrowChange: $,
            arrowX: A,
            arrowY: X,
            shouldHideArrow: le,
            children: /* @__PURE__ */ E.jsx(
              Wb.div,
              {
                "data-side": k,
                "data-align": se,
                ...R,
                ref: N,
                style: {
                  ...R.style,
                  // if the PopperContent hasn't been placed yet (not all
                  // measurements done) we prevent animations so that users'
                  // animations don't kick in too early from the wrong sides.
                  animation: K ? (De = R.style) == null ? void 0 : De.animation : "none"
                }
              }
            )
          }
        )
      }
    );
  }, "PopperContent")
);
function r1(n) {
  return n !== null;
}
ai(r1, "isNotNull");
var OD = /* @__PURE__ */ ai((n) => ({
  name: "transformOrigin",
  options: n,
  fn(i) {
    var R, T, V;
    const { placement: r, rects: a, middlewareData: s } = i, d = ((R = s.arrow) == null ? void 0 : R.centerOffset) !== 0, p = d ? 0 : n.arrowWidth, m = d ? 0 : n.arrowHeight, [y, x] = Os(r), h = { start: "0%", center: "50%", end: "100%" }[x], S = (((T = s.arrow) == null ? void 0 : T.x) ?? 0) + p / 2, C = (((V = s.arrow) == null ? void 0 : V.y) ?? 0) + m / 2;
    let w = "", _ = "";
    return y === "bottom" ? (w = d ? h : `${S}px`, _ = `${-m}px`) : y === "top" ? (w = d ? h : `${S}px`, _ = `${a.floating.height + m}px`) : y === "right" ? (w = `${-m}px`, _ = d ? h : `${C}px`) : y === "left" && (w = `${a.floating.width + m}px`, _ = d ? h : `${C}px`), { data: { x: w, y: _ } };
  }
}), "transformOrigin");
function Os(n) {
  const [i, r = "center"] = n.split("-");
  return [i, r];
}
ai(Os, "getSideAndAlignFromPlacement");
var AD = Object.defineProperty, Jn = (n, i) => AD(n, "name", { value: i, configurable: !0 }), I0 = Ut[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function rg(n) {
  const i = v.forwardRef((r, a) => {
    let { children: s, ...f } = r, d = null, p = !1;
    const m = [];
    s = pi(s), v.Children.forEach(s, (S) => {
      var C;
      if (c1(S)) {
        p = !0;
        const w = S;
        let _ = "child" in w.props ? w.props.child : w.props.children;
        for (; Rl(_) && typeof I0 == "function"; )
          _ = I0(_._payload);
        d = ND(w, _), m.push((C = d == null ? void 0 : d.props) == null ? void 0 : C.children);
      } else
        m.push(S);
    }), d ? d = v.cloneElement(d, void 0, m) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && v.Children.count(s) === 1 && v.isValidElement(s) && (d = s)
    );
    const y = d ? s1(d) : void 0, x = Zn(a, y);
    if (!d) {
      if (s || s === 0)
        throw new Error(
          p ? zD(n) : MD(n)
        );
      return s;
    }
    const h = u1(f, d.props ?? {});
    return d.type !== v.Fragment && (h.ref = a ? x : y), v.cloneElement(d, h);
  });
  return i.displayName = `${n}.Slot`, i;
}
Jn(rg, "createSlot");
var a1 = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function DD(n) {
  const i = /* @__PURE__ */ Jn((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return i.displayName = `${n}.Slottable`, i.__radixId = a1, i;
}
Jn(DD, "createSlottable");
var ND = /* @__PURE__ */ Jn((n, i) => "child" in n.props ? v.isValidElement(i) ? v.cloneElement(i, void 0, n.props.children(i.props.children)) : null : v.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function u1(n, i) {
  const r = { ...i };
  for (const a in i) {
    const s = n[a], f = i[a];
    /^on[A-Z]/.test(a) ? s && f ? r[a] = (...p) => {
      const m = f(...p);
      return s(...p), m;
    } : s && (r[a] = s) : a === "style" ? r[a] = { ...s, ...f } : a === "className" ? r[a] = [s, f].filter(Boolean).join(" ") : a === "aria-describedby" && (r[a] = f1(f, s));
  }
  return { ...n, ...r };
}
Jn(u1, "mergeProps");
function s1(n) {
  var a, s;
  let i = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? n.ref : (i = (s = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
Jn(s1, "getElementRef");
function c1(n) {
  return v.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === a1;
}
Jn(c1, "isSlottable");
function f1(...n) {
  const i = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of String(r).trim().split(/\s+/))
        a && i.add(a);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
Jn(f1, "concatAriaDescribedby");
var MD = /* @__PURE__ */ Jn((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), zD = /* @__PURE__ */ Jn((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), jD = Object.defineProperty, LD = (n, i) => jD(n, "name", { value: i, configurable: !0 }), HD = [
  "a",
  "button",
  "div",
  "form",
  "h2",
  "h3",
  "img",
  "input",
  "label",
  "li",
  "nav",
  "ol",
  "p",
  "select",
  "span",
  "svg",
  "ul"
], Al = HD.reduce((n, i) => {
  const r = /* @__PURE__ */ rg(`Primitive.${i}`), a = v.forwardRef((s, f) => {
    const { asChild: d, ...p } = s, m = d ? r : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ E.jsx(m, { ...p, ref: f });
  });
  return a.displayName = `Primitive.${i}`, { ...n, [i]: a };
}, {});
function VD(n, i) {
  n && Wt.flushSync(() => n.dispatchEvent(i));
}
LD(VD, "dispatchDiscreteCustomEvent");
var UD = Object.freeze({
  // See: https://github.com/twbs/bootstrap/blob/main/scss/mixins/_visually-hidden.scss
  position: "absolute",
  border: 0,
  width: 1,
  height: 1,
  padding: 0,
  margin: -1,
  overflow: "hidden",
  clip: "rect(0, 0, 0, 0)",
  whiteSpace: "nowrap",
  wordWrap: "normal"
}), $D = Object.defineProperty, d1 = (n, i) => $D(n, "name", { value: i, configurable: !0 });
function PD(n, i) {
  return n.width === i.width && n.height === i.height && n.top === i.top && n.right === i.right && n.bottom === i.bottom && n.left === i.left;
}
d1(PD, "rectEquals");
function xp(n, [i, r]) {
  return Math.min(r, Math.max(i, n));
}
d1(xp, "clamp");
var BD = Object.defineProperty, Be = (n, i) => BD(n, "name", { value: i, configurable: !0 }), q0 = {
  ItemAligned: "item-aligned",
  Popper: "popper"
}, GD = {
  RTL: "rtl"
}, ID = [" ", "Enter", "ArrowUp", "ArrowDown"], qD = [" ", "Enter"], Jo = "Select", [As, ag, FD] = /* @__PURE__ */ Eb(Jo), [Ki, WN] = /* @__PURE__ */ Db(Jo, [
  FD,
  l1
]), ug = l1(), [YD, mi] = Ki(Jo), [XD, kD] = Ki(Jo);
function p1(n) {
  const {
    __scopeSelect: i,
    children: r,
    open: a,
    defaultOpen: s,
    onOpenChange: f,
    value: d,
    defaultValue: p,
    onValueChange: m,
    dir: y,
    name: x,
    autoComplete: h,
    disabled: S,
    required: C,
    form: w,
    // @ts-expect-error internal render prop used by `Select` to compose its default parts
    internal_do_not_use_render: _
  } = n, R = ug(i), [T, V] = v.useState(null), [H, N] = v.useState(null), [z, $] = v.useState(!1), U = Mb(y), [F, Z] = os({
    prop: a,
    defaultProp: s ?? !1,
    onChange: f,
    caller: Jo
  }), [W, ue] = os({
    prop: d,
    defaultProp: p,
    onChange: m,
    caller: Jo
  }), ie = v.useRef(null), de = v.useRef(!1), [ge, me] = v.useState(null), Y = /* @__PURE__ */ Be((le) => {
    me({
      value: le,
      hasConsumerStoppedPropagation: de.current
    }), ue(le);
  }, "handleUserSelect"), ne = v.useRef(W);
  v.useEffect(() => {
    const le = w ? T == null ? void 0 : T.ownerDocument.getElementById(w) : T == null ? void 0 : T.form;
    if (le instanceof HTMLFormElement) {
      const oe = /* @__PURE__ */ Be(() => ue(ne.current), "reset");
      return le.addEventListener("reset", oe), () => le.removeEventListener("reset", oe);
    }
  }, [w, T, ue]);
  const K = T ? !!w || !!T.closest("form") : !0, [re, Q] = v.useState(/* @__PURE__ */ new Set()), k = Qo(), se = Array.from(re).map((le) => le.props.value).join(";"), Se = v.useCallback((le) => {
    Q((oe) => new Set(oe).add(le));
  }, []), A = v.useCallback((le) => {
    Q((oe) => {
      const Ce = new Set(oe);
      return Ce.delete(le), Ce;
    });
  }, []), X = {
    required: C,
    trigger: T,
    onTriggerChange: V,
    valueNode: H,
    onValueNodeChange: N,
    valueNodeHasChildren: z,
    onValueNodeHasChildrenChange: $,
    contentId: k,
    value: W,
    onValueChange: ue,
    hasConsumerStoppedPropagationRef: de,
    userSelection: ge,
    onUserSelect: Y,
    open: F,
    onOpenChange: Z,
    dir: U,
    triggerPointerDownPosRef: ie,
    disabled: S,
    name: x,
    autoComplete: h,
    form: w,
    nativeOptions: re,
    nativeSelectKey: se,
    isFormControl: K
  };
  return /* @__PURE__ */ E.jsx(ED, { ...R, children: /* @__PURE__ */ E.jsx(YD, { scope: i, ...X, children: /* @__PURE__ */ E.jsx(As.Provider, { scope: i, children: /* @__PURE__ */ E.jsx(
    XD,
    {
      scope: i,
      onNativeOptionAdd: Se,
      onNativeOptionRemove: A,
      children: v1(_) ? _(X) : r
    }
  ) }) }) });
}
Be(p1, "SelectProvider");
var KD = /* @__PURE__ */ Be((n) => {
  const { __scopeSelect: i, children: r, ...a } = n;
  return /* @__PURE__ */ E.jsx(
    p1,
    {
      __scopeSelect: i,
      ...a,
      internal_do_not_use_render: ({ isFormControl: s }) => /* @__PURE__ */ E.jsxs(E.Fragment, { children: [
        r,
        s ? /* @__PURE__ */ E.jsx(
          xN,
          {
            __scopeSelect: i
          }
        ) : null
      ] })
    }
  );
}, "Select"), ZD = "SelectTrigger", QD = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Be(function(i, r) {
    const { __scopeSelect: a, disabled: s = !1, ...f } = i, d = ug(a), p = mi(ZD, a), m = p.disabled || s, y = Zn(r, p.onTriggerChange), x = ag(a), h = v.useRef("touch"), [S, C, w] = sg((R) => {
      const T = x().filter((N) => !N.disabled), V = T.find((N) => N.value === p.value), H = cg(T, R, V);
      H !== void 0 && p.onUserSelect(H.value);
    }), _ = /* @__PURE__ */ Be((R) => {
      m || (p.onOpenChange(!0), w()), R && (p.triggerPointerDownPosRef.current = {
        x: Math.round(R.pageX),
        y: Math.round(R.pageY)
      });
    }, "handleOpen");
    return /* @__PURE__ */ E.jsx(_D, { asChild: !0, ...d, children: /* @__PURE__ */ E.jsx(
      Al.button,
      {
        type: "button",
        role: "combobox",
        "aria-controls": p.open ? p.contentId : void 0,
        "aria-expanded": p.open,
        "aria-required": p.required,
        "aria-autocomplete": "none",
        dir: p.dir,
        "data-state": p.open ? "open" : "closed",
        disabled: m,
        "data-disabled": m ? "" : void 0,
        "data-placeholder": aa(p.value) ? "" : void 0,
        ...f,
        ref: y,
        onClick: Qe(f.onClick, (R) => {
          R.currentTarget.focus(), h.current !== "mouse" && _(R);
        }),
        onPointerDown: Qe(f.onPointerDown, (R) => {
          h.current = R.pointerType;
          const T = R.target;
          T.hasPointerCapture(R.pointerId) && T.releasePointerCapture(R.pointerId), R.button === 0 && R.ctrlKey === !1 && R.pointerType === "mouse" && (_(R), R.preventDefault());
        }),
        onKeyDown: Qe(f.onKeyDown, (R) => {
          const T = S.current !== "";
          !(R.ctrlKey || R.altKey || R.metaKey) && R.key.length === 1 && (p.hasConsumerStoppedPropagationRef.current = R.isPropagationStopped(), C(R.key)), !(T && R.key === " ") && ID.includes(R.key) && (_(), R.preventDefault());
        })
      }
    ) });
  }, "SelectTrigger")
), JD = "SelectValue", WD = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Be(function(i, r) {
    const { __scopeSelect: a, className: s, style: f, children: d, placeholder: p = "", ...m } = i, y = mi(JD, a), { onValueNodeHasChildrenChange: x } = y, h = d !== void 0, S = Zn(r, y.onValueNodeChange);
    et(() => {
      x(h);
    }, [x, h]);
    const C = aa(y.value);
    return /* @__PURE__ */ E.jsx(
      Al.span,
      {
        ...m,
        asChild: C ? !1 : m.asChild,
        ref: S,
        style: { pointerEvents: "none" },
        children: /* @__PURE__ */ E.jsx(v.Fragment, { children: C ? p : d }, C ? "placeholder" : "value")
      }
    );
  }, "SelectValue")
), eN = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Be(function(i, r) {
    const { __scopeSelect: a, children: s, ...f } = i;
    return /* @__PURE__ */ E.jsx(Al.span, { "aria-hidden": !0, ...f, ref: r, children: s || "▼" });
  }, "SelectIcon")
), tN = "SelectPortal", [nN, lN] = Ki(tN, {
  forceMount: void 0
}), iN = /* @__PURE__ */ Be((n) => {
  const { __scopeSelect: i, forceMount: r, ...a } = n;
  return /* @__PURE__ */ E.jsx(nN, { scope: n.__scopeSelect, forceMount: r, children: /* @__PURE__ */ E.jsx(Jx, { asChild: !0, ...a }) });
}, "SelectPortal"), Yi = "SelectContent", oN = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Be(function(i, r) {
    const a = lN(Yi, i.__scopeSelect), { forceMount: s = a.forceMount, ...f } = i, d = mi(Yi, i.__scopeSelect), [p, m] = v.useState();
    return et(() => {
      m(new DocumentFragment());
    }, []), /* @__PURE__ */ E.jsx(hs, { present: s || d.open, children: ({ present: y }) => y ? /* @__PURE__ */ E.jsx(uN, { ...f, ref: r }) : /* @__PURE__ */ E.jsx(rN, { ...f, fragment: p }) });
  }, "SelectContent")
), rN = /* @__PURE__ */ v.forwardRef(/* @__PURE__ */ Be(function(i, r) {
  const { __scopeSelect: a, children: s, fragment: f } = i;
  return f ? Wt.createPortal(
    /* @__PURE__ */ E.jsx(g1, { scope: a, children: /* @__PURE__ */ E.jsx(As.Slot, { scope: a, children: /* @__PURE__ */ E.jsx("div", { ref: r, children: s }) }) }),
    f
  ) : null;
}, "SelectContentFragment")), bn = 10, [g1, Ds] = Ki(Yi), aN = /* @__PURE__ */ rg("SelectContent.RemoveScroll"), uN = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Be(function(i, r) {
    const { __scopeSelect: a } = i, {
      position: s = q0.ItemAligned,
      onCloseAutoFocus: f,
      onEscapeKeyDown: d,
      onPointerDownOutside: p,
      //
      // PopperContent props
      side: m,
      sideOffset: y,
      align: x,
      alignOffset: h,
      arrowPadding: S,
      collisionBoundary: C,
      collisionPadding: w,
      sticky: _,
      hideWhenDetached: R,
      avoidCollisions: T,
      //
      ...V
    } = i, H = mi(Yi, a), [N, z] = v.useState(null), [$, U] = v.useState(null), F = Zn(r, z), [Z, W] = v.useState(null), [ue, ie] = v.useState(
      null
    ), de = ag(a), [ge, me] = v.useState(!1), Y = v.useRef(!1), ne = v.useRef(!1), K = v.useRef(!1);
    v.useEffect(() => {
      if (N) {
        const te = N.ownerDocument;
        return xs(/* @__PURE__ */ new Set([N]), te.body);
      }
    }, [N]), Ss();
    const re = v.useCallback(
      (te) => {
        const [J, ...ae] = de().map((De) => De.ref.current), [be] = ae.slice(-1), Te = document.activeElement;
        for (const De of te)
          if (De === Te || (De == null || De.scrollIntoView({ block: "nearest" }), De === J && $ && ($.scrollTop = 0), De === be && $ && ($.scrollTop = $.scrollHeight), De == null || De.focus(), document.activeElement !== Te)) return;
      },
      [de, $]
    ), Q = v.useCallback(
      () => re([Z, N]),
      [re, Z, N]
    );
    v.useEffect(() => {
      ge && Q();
    }, [ge, Q]);
    const { onOpenChange: k, triggerPointerDownPosRef: se } = H;
    v.useEffect(() => {
      if (N) {
        let te = { x: 0, y: 0 };
        const J = /* @__PURE__ */ Be((be) => {
          var Te, De;
          te = {
            x: Math.abs(Math.round(be.pageX) - (((Te = se.current) == null ? void 0 : Te.x) ?? 0)),
            y: Math.abs(Math.round(be.pageY) - (((De = se.current) == null ? void 0 : De.y) ?? 0))
          };
        }, "handlePointerMove"), ae = /* @__PURE__ */ Be((be) => {
          te.x <= 10 && te.y <= 10 ? be.preventDefault() : be.composedPath().includes(N) || k(!1), document.removeEventListener("pointermove", J), se.current = null;
        }, "handlePointerUp");
        return se.current !== null && (document.addEventListener("pointermove", J), document.addEventListener("pointerup", ae, { capture: !0, once: !0 })), () => {
          document.removeEventListener("pointermove", J), document.removeEventListener("pointerup", ae, { capture: !0 });
        };
      }
    }, [N, k, se]), v.useEffect(() => {
      const te = /* @__PURE__ */ Be(() => k(!1), "close");
      return window.addEventListener("blur", te), window.addEventListener("resize", te), () => {
        window.removeEventListener("blur", te), window.removeEventListener("resize", te);
      };
    }, [k]);
    const [Se, A] = sg((te) => {
      const J = de().filter((Te) => !Te.disabled), ae = J.find((Te) => Te.ref.current === document.activeElement), be = cg(J, te, ae);
      be && setTimeout(() => {
        var Te;
        return (Te = be.ref.current) == null ? void 0 : Te.focus();
      });
    }), X = v.useCallback(
      (te, J, ae) => {
        const be = !ne.current;
        be && (ne.current = !0);
        const Te = !Y.current && !ae;
        H.value !== void 0 && H.value === J || Te ? (W(te), Te && (Y.current = !0)) : be && W(te);
      },
      [H.value]
    ), le = v.useCallback(() => N == null ? void 0 : N.focus(), [N]), oe = v.useCallback(
      (te, J, ae) => {
        if (!te) return;
        const be = !K.current;
        be && (K.current = !0);
        const Te = !Y.current && !ae;
        (H.value !== void 0 && H.value === J || Te || be) && ie(te);
      },
      [H.value]
    ), Ce = s === q0.Popper ? F0 : sN, Ee = Ce === F0 ? {
      side: m,
      sideOffset: y,
      align: x,
      alignOffset: h,
      arrowPadding: S,
      collisionBoundary: C,
      collisionPadding: w,
      sticky: _,
      hideWhenDetached: R,
      avoidCollisions: T
    } : {};
    return /* @__PURE__ */ E.jsx(
      g1,
      {
        scope: a,
        content: N,
        viewport: $,
        onViewportChange: U,
        itemRefCallback: X,
        selectedItem: Z,
        onItemLeave: le,
        itemTextRefCallback: oe,
        focusSelectedItem: Q,
        selectedItemText: ue,
        position: s,
        isPositioned: ge,
        searchRef: Se,
        children: /* @__PURE__ */ E.jsx(ms, { as: aN, allowPinchZoom: !0, children: /* @__PURE__ */ E.jsx(
          jx,
          {
            asChild: !0,
            trapped: H.open,
            onMountAutoFocus: (te) => {
              te.preventDefault();
            },
            onUnmountAutoFocus: Qe(f, (te) => {
              var J;
              (J = H.trigger) == null || J.focus({ preventScroll: !0 }), te.preventDefault();
            }),
            children: /* @__PURE__ */ E.jsx(
              Ex,
              {
                asChild: !0,
                disableOutsidePointerEvents: !0,
                onEscapeKeyDown: d,
                onPointerDownOutside: p,
                onFocusOutside: (te) => te.preventDefault(),
                onDismiss: () => H.onOpenChange(!1),
                children: /* @__PURE__ */ E.jsx(
                  Ce,
                  {
                    role: "listbox",
                    id: H.contentId,
                    "data-state": H.open ? "open" : "closed",
                    dir: H.dir,
                    onContextMenu: (te) => te.preventDefault(),
                    ...V,
                    ...Ee,
                    onPlaced: () => me(!0),
                    ref: F,
                    style: {
                      // flex layout so we can place the scroll buttons properly
                      display: "flex",
                      flexDirection: "column",
                      // reset the outline by default as the content MAY get focused
                      outline: "none",
                      ...V.style
                    },
                    onKeyDown: Qe(V.onKeyDown, (te) => {
                      const J = te.ctrlKey || te.altKey || te.metaKey;
                      if (te.key === "Tab" && te.preventDefault(), !J && te.key.length === 1 && A(te.key), ["ArrowUp", "ArrowDown", "Home", "End"].includes(te.key)) {
                        let be = de().filter((Te) => !Te.disabled).map((Te) => Te.ref.current);
                        if (["ArrowUp", "End"].includes(te.key) && (be = be.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(te.key)) {
                          const Te = te.target, De = be.indexOf(Te);
                          be = be.slice(De + 1);
                        }
                        setTimeout(() => re(be)), te.preventDefault();
                      }
                    })
                  }
                )
              }
            )
          }
        ) })
      }
    );
  }, "SelectContentImpl")
), sN = /* @__PURE__ */ v.forwardRef(/* @__PURE__ */ Be(function(i, r) {
  const { __scopeSelect: a, onPlaced: s, ...f } = i, d = mi(Yi, a), p = Ds(Yi, a), [m, y] = v.useState(null), [x, h] = v.useState(null), S = Zn(r, h), C = ag(a), w = v.useRef(!1), _ = v.useRef(!0), { viewport: R, selectedItem: T, selectedItemText: V, focusSelectedItem: H } = p, N = v.useCallback(() => {
    if (d.trigger && d.valueNode && m && x && R && T && V) {
      const F = d.trigger.getBoundingClientRect(), Z = x.getBoundingClientRect(), W = d.valueNode.getBoundingClientRect(), ue = V.getBoundingClientRect();
      if (d.dir !== GD.RTL) {
        const ae = ue.left - Z.left, be = W.left - ae, Te = F.left - be, De = F.width + Te, st = Math.max(De, Z.width), Ye = window.innerWidth - bn, je = xp(be, [
          bn,
          // Prevents the content from going off the starting edge of the
          // viewport. It may still go off the ending edge, but this can be
          // controlled by the user since they may want to manage overflow in a
          // specific way.
          // https://github.com/radix-ui/primitives/issues/2049
          Math.max(bn, Ye - st)
        ]);
        m.style.minWidth = De + "px", m.style.left = je + "px";
      } else {
        const ae = Z.right - ue.right, be = window.innerWidth - W.right - ae, Te = window.innerWidth - F.right - be, De = F.width + Te, st = Math.max(De, Z.width), Ye = window.innerWidth - bn, je = xp(be, [
          bn,
          Math.max(bn, Ye - st)
        ]);
        m.style.minWidth = De + "px", m.style.right = je + "px";
      }
      const ie = C(), de = window.innerHeight - bn * 2, ge = R.scrollHeight, me = window.getComputedStyle(x), Y = parseInt(me.borderTopWidth, 10), ne = parseInt(me.paddingTop, 10), K = parseInt(me.borderBottomWidth, 10), re = parseInt(me.paddingBottom, 10), Q = Y + ne + ge + re + K, k = Math.min(T.offsetHeight * 5, Q), se = window.getComputedStyle(R), Se = parseInt(se.paddingTop, 10), A = parseInt(se.paddingBottom, 10), X = F.top + F.height / 2 - bn, le = de - X, oe = T.offsetHeight / 2, Ce = T.offsetTop + oe, Ee = Y + ne + Ce, te = Q - Ee;
      if (Ee <= X) {
        const ae = ie.length > 0 && T === ie[ie.length - 1].ref.current;
        m.style.bottom = "0px";
        const be = x.clientHeight - R.offsetTop - R.offsetHeight, Te = Math.max(
          le,
          oe + // viewport might have padding bottom, include it to avoid a scrollable viewport
          (ae ? A : 0) + be + K
        ), De = Ee + Te;
        m.style.height = De + "px";
      } else {
        const ae = ie.length > 0 && T === ie[0].ref.current;
        m.style.top = "0px";
        const Te = Math.max(
          X,
          Y + R.offsetTop + // viewport might have padding top, include it to avoid a scrollable viewport
          (ae ? Se : 0) + oe
        ) + te;
        m.style.height = Te + "px", R.scrollTop = Ee - X + R.offsetTop;
      }
      m.style.margin = `${bn}px 0`, m.style.minHeight = k + "px", m.style.maxHeight = de + "px", s == null || s(), requestAnimationFrame(() => w.current = !0);
    }
  }, [
    C,
    d.trigger,
    d.valueNode,
    m,
    x,
    R,
    T,
    V,
    d.dir,
    s
  ]);
  et(() => N(), [N]);
  const [z, $] = v.useState();
  et(() => {
    x && $(window.getComputedStyle(x).zIndex);
  }, [x]);
  const U = v.useCallback(
    (F) => {
      F && _.current === !0 && (N(), H == null || H(), _.current = !1);
    },
    [N, H]
  );
  return /* @__PURE__ */ E.jsx(
    cN,
    {
      scope: a,
      contentWrapper: m,
      shouldExpandOnScrollRef: w,
      onScrollButtonChange: U,
      children: /* @__PURE__ */ E.jsx(
        "div",
        {
          ref: y,
          style: {
            display: "flex",
            flexDirection: "column",
            position: "fixed",
            zIndex: z
          },
          children: /* @__PURE__ */ E.jsx(
            Al.div,
            {
              ...f,
              ref: S,
              style: {
                // When we get the height of the content, it includes borders. If we were to set
                // the height without having `boxSizing: 'border-box'` it would be too big.
                boxSizing: "border-box",
                // We need to ensure the content doesn't get taller than the wrapper
                maxHeight: "100%",
                ...f.style
              }
            }
          )
        }
      )
    }
  );
}, "SelectItemAlignedPosition")), F0 = /* @__PURE__ */ v.forwardRef(/* @__PURE__ */ Be(function(i, r) {
  const {
    __scopeSelect: a,
    align: s = "start",
    collisionPadding: f = bn,
    ...d
  } = i, p = ug(a);
  return /* @__PURE__ */ E.jsx(
    TD,
    {
      ...p,
      ...d,
      ref: r,
      align: s,
      collisionPadding: f,
      style: {
        // Ensure border-box for floating-ui calculations
        boxSizing: "border-box",
        ...d.style,
        "--radix-select-content-transform-origin": "var(--radix-popper-transform-origin)",
        "--radix-select-content-available-width": "var(--radix-popper-available-width)",
        "--radix-select-content-available-height": "var(--radix-popper-available-height)",
        "--radix-select-trigger-width": "var(--radix-popper-anchor-width)",
        "--radix-select-trigger-height": "var(--radix-popper-anchor-height)"
      }
    }
  );
}, "SelectPopperPosition")), [cN, fN] = Ki(Yi, {}), Y0 = "SelectViewport", dN = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Be(function(i, r) {
    const { __scopeSelect: a, nonce: s, ...f } = i, d = Ds(Y0, a), p = fN(Y0, a), m = Zn(r, d.onViewportChange), y = v.useRef(0);
    return /* @__PURE__ */ E.jsxs(E.Fragment, { children: [
      /* @__PURE__ */ E.jsx(
        "style",
        {
          dangerouslySetInnerHTML: {
            __html: "[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}"
          },
          nonce: s
        }
      ),
      /* @__PURE__ */ E.jsx(As.Slot, { scope: a, children: /* @__PURE__ */ E.jsx(
        Al.div,
        {
          "data-radix-select-viewport": "",
          role: "presentation",
          ...f,
          ref: m,
          style: {
            // we use position: 'relative' here on the `viewport` so that when we call
            // `selectedItem.offsetTop` in calculations, the offset is relative to the viewport
            // (independent of the scrollUpButton).
            position: "relative",
            flex: 1,
            // Viewport should only be scrollable in the vertical direction.
            // This won't work in vertical writing modes, so we'll need to
            // revisit this if/when that is supported
            // https://developer.chrome.com/blog/vertical-form-controls
            overflowX: "hidden",
            overflowY: "auto",
            ...f.style
          },
          onScroll: Qe(f.onScroll, (x) => {
            const h = x.currentTarget, { contentWrapper: S, shouldExpandOnScrollRef: C } = p;
            if (C != null && C.current && S) {
              const w = Math.abs(y.current - h.scrollTop);
              if (w > 0) {
                const _ = window.innerHeight - bn * 2, R = parseFloat(S.style.minHeight), T = parseFloat(S.style.height), V = Math.max(R, T);
                if (V < _) {
                  const H = V + w, N = Math.min(_, H), z = H - N;
                  S.style.height = N + "px", S.style.bottom === "0px" && (h.scrollTop = z > 0 ? z : 0, S.style.justifyContent = "flex-end");
                }
              }
            }
            y.current = h.scrollTop;
          })
        }
      ) })
    ] });
  }, "SelectViewport")
), pN = "SelectGroup", [eM, tM] = Ki(pN), bp = "SelectItem", [gN, m1] = Ki(bp), mN = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Be(function(i, r) {
    const {
      __scopeSelect: a,
      value: s,
      disabled: f = !1,
      textValue: d,
      ...p
    } = i, m = mi(bp, a), y = Ds(bp, a), x = m.value === s, [h, S] = v.useState(d ?? ""), [C, w] = v.useState(!1), _ = Bn(
      (N) => {
        var z;
        return (z = y.itemRefCallback) == null ? void 0 : z.call(y, N, s, f);
      }
    ), R = Zn(r, _), T = Qo(), V = v.useRef("touch");
    function H(N) {
      m.hasConsumerStoppedPropagationRef.current = N.isPropagationStopped(), m.onUserSelect(s), m.onOpenChange(!1);
    }
    return Be(H, "handleSelect"), /* @__PURE__ */ E.jsx(
      gN,
      {
        scope: a,
        value: s,
        disabled: f,
        textId: T,
        isSelected: x,
        onItemTextChange: v.useCallback((N) => {
          S((z) => z || ((N == null ? void 0 : N.textContent) ?? "").trim());
        }, []),
        children: /* @__PURE__ */ E.jsx(
          As.ItemSlot,
          {
            scope: a,
            value: s,
            disabled: f,
            textValue: h,
            children: /* @__PURE__ */ E.jsx(
              Al.div,
              {
                role: "option",
                "aria-labelledby": T,
                "data-highlighted": C ? "" : void 0,
                "aria-selected": x && C,
                "data-state": x ? "checked" : "unchecked",
                "aria-disabled": f || void 0,
                "data-disabled": f ? "" : void 0,
                tabIndex: f ? void 0 : -1,
                ...p,
                ref: R,
                onFocus: Qe(p.onFocus, () => w(!0)),
                onBlur: Qe(p.onBlur, () => w(!1)),
                onClick: Qe(p.onClick, (N) => {
                  f || V.current !== "mouse" && H(N);
                }),
                onPointerUp: Qe(p.onPointerUp, (N) => {
                  f || V.current === "mouse" && H(N);
                }),
                onPointerDown: Qe(p.onPointerDown, (N) => {
                  V.current = N.pointerType;
                }),
                onPointerMove: Qe(p.onPointerMove, (N) => {
                  var z;
                  V.current = N.pointerType, f ? (z = y.onItemLeave) == null || z.call(y) : V.current === "mouse" && N.currentTarget.focus({ preventScroll: !0 });
                }),
                onPointerLeave: Qe(p.onPointerLeave, (N) => {
                  var z;
                  N.currentTarget === document.activeElement && ((z = y.onItemLeave) == null || z.call(y));
                }),
                onKeyDown: Qe(p.onKeyDown, (N) => {
                  var $;
                  f || N.target !== N.currentTarget || (($ = y.searchRef) == null ? void 0 : $.current) !== "" && N.key === " " || (qD.includes(N.key) && H(N), N.key === " " && N.preventDefault());
                })
              }
            )
          }
        )
      }
    );
  }, "SelectItem")
), Ku = "SelectItemText", vN = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Be(function(i, r) {
    const { __scopeSelect: a, className: s, style: f, ...d } = i, p = mi(Ku, a), m = Ds(Ku, a), y = m1(Ku, a), x = kD(Ku, a), [h, S] = v.useState(null), C = Bn(
      (H) => {
        var N;
        return (N = m.itemTextRefCallback) == null ? void 0 : N.call(m, H, y.value, y.disabled);
      }
    ), w = Zn(
      r,
      S,
      y.onItemTextChange,
      C
    ), _ = h == null ? void 0 : h.textContent, R = v.useMemo(
      () => /* @__PURE__ */ E.jsx("option", { value: y.value, disabled: y.disabled, children: _ }, y.value),
      [y.disabled, y.value, _]
    ), { onNativeOptionAdd: T, onNativeOptionRemove: V } = x;
    return et(() => (T(R), () => V(R)), [T, V, R]), /* @__PURE__ */ E.jsxs(E.Fragment, { children: [
      /* @__PURE__ */ E.jsx(Al.span, { id: y.textId, ...d, ref: w }),
      y.isSelected && p.valueNode && !p.valueNodeHasChildren && !aa(p.value) ? Wt.createPortal(d.children, p.valueNode) : null
    ] });
  }, "SelectItemText")
), hN = "SelectItemIndicator", yN = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Be(function(i, r) {
    const { __scopeSelect: a, ...s } = i;
    return m1(hN, a).isSelected ? /* @__PURE__ */ E.jsx(Al.span, { "aria-hidden": !0, ...s, ref: r }) : null;
  }, "SelectItemIndicator")
), SN = "SelectBubbleInput", xN = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Be(function({ __scopeSelect: i, ...r }, a) {
    const s = mi(SN, i), { value: f, onValueChange: d, required: p, disabled: m, name: y, autoComplete: x, form: h, userSelection: S } = s, { nativeOptions: C, nativeSelectKey: w } = s, _ = v.useRef(null), R = Zn(a, _), T = f ?? "", V = v.useRef(T), H = v.useRef(S), N = v.useRef(!1), z = Array.from(C).some(
      ($) => ($.props.value ?? "") === ""
    );
    return v.useEffect(() => {
      const $ = _.current;
      if (!$) return;
      const U = window.HTMLSelectElement.prototype, Z = Object.getOwnPropertyDescriptor(
        U,
        "value"
      ).set, W = S !== null && S !== H.current;
      H.current = S;
      const ue = V.current !== T;
      V.current = T;
      const ie = W && ue;
      if (W && !ue && S.value !== T && !S.hasConsumerStoppedPropagation && Z) {
        N.current = !0;
        try {
          Z.call($, S.value), $.dispatchEvent(new Event("change", { bubbles: !0 }));
        } finally {
          N.current = !1, Z.call($, T);
        }
        return;
      }
      const de = ie && !S.hasConsumerStoppedPropagation;
      if (ue && Z) {
        const ge = new Event("change", { bubbles: de });
        Z.call($, T), $.dispatchEvent(ge);
      }
    }, [T, S]), /* @__PURE__ */ E.jsxs(
      Al.select,
      {
        "aria-hidden": !0,
        required: p,
        tabIndex: -1,
        name: y,
        autoComplete: x,
        disabled: m,
        form: h,
        onChange: ($) => {
          N.current || d($.target.value);
        },
        ...r,
        style: { ...UD, ...r.style },
        ref: R,
        defaultValue: T,
        children: [
          aa(f) && !z ? /* @__PURE__ */ E.jsx("option", { value: "" }) : null,
          Array.from(C)
        ]
      },
      w
    );
  }, "SelectBubbleInput")
);
function v1(n) {
  return typeof n == "function";
}
Be(v1, "isFunction");
function aa(n) {
  return n === "" || n === void 0;
}
Be(aa, "shouldShowPlaceholder");
function sg(n) {
  const i = Bn(n), r = v.useRef(""), a = v.useRef(0), s = v.useCallback(
    (d) => {
      const p = r.current + d;
      i(p);
      function m(y) {
        r.current = y, window.clearTimeout(a.current), y !== "" && (a.current = window.setTimeout(() => m(""), 1e3));
      }
      Be(m, "updateSearch"), m(p);
    },
    [i]
  ), f = v.useCallback(() => {
    r.current = "", window.clearTimeout(a.current);
  }, []);
  return v.useEffect(() => () => window.clearTimeout(a.current), []), [r, s, f];
}
Be(sg, "useTypeaheadSearch");
function cg(n, i, r) {
  const s = i.length > 1 && Array.from(i).every((y) => y === i[0]) ? i[0] : i, f = r ? n.indexOf(r) : -1;
  let d = h1(n, Math.max(f, 0));
  s.length === 1 && (d = d.filter((y) => y !== r));
  const m = d.find(
    (y) => y.textValue.toLowerCase().startsWith(s.toLowerCase())
  );
  return m !== r ? m : void 0;
}
Be(cg, "findNextItem");
function h1(n, i) {
  return n.map((r, a) => n[(i + a) % n.length]);
}
Be(h1, "wrapArray");
const y1 = "__praxis_empty__", Id = (n) => n === "" ? y1 : n, bN = (n) => n === y1 ? "" : n;
function Ht(n) {
  return null;
}
function S1(n) {
  const i = [];
  return ns.Children.forEach(n, (r) => {
    if (v.isValidElement(r)) {
      if (r.type === ns.Fragment) {
        i.push(...S1(r.props.children));
        return;
      }
      if (r.type === Ht || r.type === "option") {
        const a = r.props, s = a.value === void 0 ? "" : String(a.value);
        i.push({ value: s, label: a.children ?? s, disabled: a.disabled });
      }
    }
  }), i;
}
const Ot = ns.forwardRef(
  function({ className: i = "", variant: r = "secondary", ...a }, s) {
    return /* @__PURE__ */ E.jsx("button", { ref: s, className: `ps-button ps-button--${r} ${i}`, ...a });
  }
);
function Wo({ className: n = "", ...i }) {
  return /* @__PURE__ */ E.jsx("input", { className: `ps-input ${n}`, ...i });
}
function cs({
  id: n,
  name: i,
  value: r,
  defaultValue: a,
  placeholder: s,
  disabled: f,
  required: d,
  className: p = "",
  "aria-label": m,
  "aria-labelledby": y,
  "aria-describedby": x,
  "aria-invalid": h,
  onValueChange: S,
  onChange: C,
  children: w
}) {
  const _ = S1(w), R = r === void 0 ? void 0 : Id(String(r)), T = a === void 0 ? void 0 : Id(String(a));
  function V(H) {
    const N = bN(H);
    S == null || S(N), C == null || C({ target: { value: N }, currentTarget: { value: N } });
  }
  return /* @__PURE__ */ E.jsxs(KD, { name: i, value: R, defaultValue: T, disabled: f, required: d, onValueChange: V, children: [
    /* @__PURE__ */ E.jsxs(
      QD,
      {
        id: n,
        className: `ps-input ps-select-trigger ${p}`.trim(),
        "aria-label": m,
        "aria-labelledby": y,
        "aria-describedby": x,
        "aria-invalid": h,
        children: [
          /* @__PURE__ */ E.jsx(WD, { placeholder: s }),
          /* @__PURE__ */ E.jsx(eN, { className: "ps-select-icon", children: /* @__PURE__ */ E.jsx(A_, { "aria-hidden": "true", size: 15 }) })
        ]
      }
    ),
    /* @__PURE__ */ E.jsx(iN, { children: /* @__PURE__ */ E.jsx(oN, { className: "ps-select-content", position: "popper", sideOffset: 4, children: /* @__PURE__ */ E.jsx(dN, { className: "ps-select-viewport", children: _.map((H) => {
      const N = Id(H.value);
      return /* @__PURE__ */ E.jsxs(mN, { value: N, disabled: H.disabled, className: "ps-select-item", children: [
        /* @__PURE__ */ E.jsx(vN, { children: H.label }),
        /* @__PURE__ */ E.jsx(yN, { className: "ps-select-item-indicator", children: /* @__PURE__ */ E.jsx(O_, { "aria-hidden": "true", size: 14 }) })
      ] }, N);
    }) }) }) })
  ] });
}
function Cp({ tone: n, children: i }) {
  return /* @__PURE__ */ E.jsx("span", { className: `ps-badge ps-badge--${n}`, children: i });
}
const fg = R2, CN = XT, EN = QT;
function dg({ title: n, description: i, closeLabel: r, kind: a = "modal", children: s }) {
  return /* @__PURE__ */ E.jsxs(O2, { children: [
    /* @__PURE__ */ E.jsx(A2, { className: "ps-overlay" }),
    /* @__PURE__ */ E.jsxs(M2, { className: a === "drawer" ? "ps-drawer" : "ps-modal", children: [
      /* @__PURE__ */ E.jsxs("div", { className: "ps-dialog-heading", children: [
        /* @__PURE__ */ E.jsxs("div", { children: [
          /* @__PURE__ */ E.jsx(L2, { children: n }),
          /* @__PURE__ */ E.jsx(H2, { children: i })
        ] }),
        /* @__PURE__ */ E.jsx(U2, { className: "ps-icon-button", "aria-label": r, children: /* @__PURE__ */ E.jsx(V_, { "aria-hidden": "true", size: 18 }) })
      ] }),
      /* @__PURE__ */ E.jsx("div", { className: "ps-dialog-body", children: s })
    ] })
  ] });
}
function wN({ title: n, description: i, children: r }) {
  return /* @__PURE__ */ E.jsxs(kT, { children: [
    /* @__PURE__ */ E.jsx(KT, { className: "ps-overlay" }),
    /* @__PURE__ */ E.jsxs(ZT, { className: "ps-alert", children: [
      /* @__PURE__ */ E.jsx(JT, { children: n }),
      /* @__PURE__ */ E.jsx(WT, { children: i }),
      r
    ] })
  ] });
}
let Zu = 0;
function _N({ open: n, title: i, description: r, collapseLabel: a, onClose: s, children: f }) {
  const d = v.useRef(null), [p, m] = v.useState(!1);
  v.useEffect(() => {
    if (!n) return;
    Zu += 1, document.documentElement.dataset.praxisInspectorOpen = "true";
    function h(S) {
      S.key === "Escape" && (document.querySelector('[role="dialog"], [role="alertdialog"]') || s());
    }
    return window.addEventListener("keydown", h), () => {
      window.removeEventListener("keydown", h), Zu = Math.max(0, Zu - 1), Zu === 0 && delete document.documentElement.dataset.praxisInspectorOpen;
    };
  }, [n, s]);
  function y(h) {
    var R;
    h.preventDefault();
    const S = h.clientX, C = ((R = d.current) == null ? void 0 : R.getBoundingClientRect().width) || 460;
    m(!0);
    function w(T) {
      const V = Math.min(720, Math.max(340, Math.round(C + (S - T.clientX))));
      document.documentElement.style.setProperty("--praxis-inspector-width", `${V}px`);
    }
    function _() {
      m(!1), window.removeEventListener("mousemove", w), window.removeEventListener("mouseup", _);
    }
    window.addEventListener("mousemove", w), window.addEventListener("mouseup", _);
  }
  function x() {
    document.documentElement.style.setProperty("--praxis-inspector-width", "460px");
  }
  return !n || typeof document > "u" ? null : Wt.createPortal(
    /* @__PURE__ */ E.jsxs("aside", { ref: d, className: "praxis-inspector-pane ps-inspector", role: "complementary", "aria-label": i, children: [
      /* @__PURE__ */ E.jsx(
        "div",
        {
          className: "praxis-inspector-resizer",
          role: "separator",
          "aria-orientation": "vertical",
          "data-resizing": p ? "true" : void 0,
          onMouseDown: y,
          onDoubleClick: x
        }
      ),
      /* @__PURE__ */ E.jsxs("div", { className: "ps-dialog-heading", children: [
        /* @__PURE__ */ E.jsxs("div", { children: [
          /* @__PURE__ */ E.jsx("h2", { children: i }),
          r ? /* @__PURE__ */ E.jsx("p", { children: r }) : null
        ] }),
        /* @__PURE__ */ E.jsxs("button", { type: "button", className: "ps-collapse-btn", onClick: s, "aria-label": a, children: [
          /* @__PURE__ */ E.jsx(z_, { "aria-hidden": "true", size: 16 }),
          /* @__PURE__ */ E.jsx("span", { children: a })
        ] })
      ] }),
      /* @__PURE__ */ E.jsx("div", { className: "ps-dialog-body", children: f })
    ] }),
    document.body
  );
}
function RN({ actions: n, moreLabel: i, maxInline: r = 3 }) {
  const [a, s] = v.useState(!1), [f, d] = v.useState(), p = v.useRef(null), m = v.useRef(null), y = n.slice(0, r), x = n.slice(r);
  v.useEffect(() => {
    if (!a) return;
    function S(_) {
      p.current && !p.current.contains(_.target) && s(!1);
    }
    function C(_) {
      _.key === "Escape" && s(!1);
    }
    function w() {
      s(!1);
    }
    return document.addEventListener("mousedown", S), document.addEventListener("keydown", C), window.addEventListener("scroll", w, !0), () => {
      document.removeEventListener("mousedown", S), document.removeEventListener("keydown", C), window.removeEventListener("scroll", w, !0);
    };
  }, [a]);
  function h(S) {
    var w;
    if (S.stopPropagation(), a) {
      s(!1);
      return;
    }
    const C = (w = m.current) == null ? void 0 : w.getBoundingClientRect();
    C && (C.width > 0 || C.height > 0) ? d({ position: "fixed", top: C.bottom + 4, right: Math.max(8, window.innerWidth - C.right) }) : d(void 0), s(!0);
  }
  return /* @__PURE__ */ E.jsxs(
    "div",
    {
      ref: p,
      className: "ps-row-actions",
      onClick: (S) => S.stopPropagation(),
      onKeyDown: (S) => {
        (S.key === "Enter" || S.key === " ") && S.stopPropagation();
      },
      children: [
        y.map((S) => /* @__PURE__ */ E.jsx(
          "button",
          {
            type: "button",
            disabled: S.disabled,
            className: `ps-row-action-btn${S.variant && S.variant !== "default" ? ` ps-row-action-btn--${S.variant}` : ""}`,
            onClick: (C) => {
              C.stopPropagation(), S.onClick();
            },
            children: S.label
          },
          S.key
        )),
        x.length > 0 && /* @__PURE__ */ E.jsxs("div", { className: "ps-row-actions-more", children: [
          /* @__PURE__ */ E.jsx(
            "button",
            {
              ref: m,
              type: "button",
              className: "ps-row-action-btn ps-row-action-btn--icon",
              "aria-label": i,
              "aria-haspopup": "menu",
              "aria-expanded": a,
              onClick: h,
              children: /* @__PURE__ */ E.jsx(D_, { "aria-hidden": "true", size: 15 })
            }
          ),
          a && /* @__PURE__ */ E.jsx("div", { className: "ps-row-actions-menu", role: "menu", style: f, children: x.map((S) => /* @__PURE__ */ E.jsx(
            "button",
            {
              type: "button",
              role: "menuitem",
              disabled: S.disabled,
              className: `ps-row-actions-item${S.variant === "danger" ? " ps-row-actions-item--danger" : ""}`,
              onClick: (C) => {
                C.stopPropagation(), s(!1), S.onClick();
              },
              children: S.label
            },
            S.key
          )) })
        ] })
      ]
    }
  );
}
const TN = {
  kindBearer: "Bearer token",
  kindGeneric: "Generic credential",
  filterReset: "Clear filters",
  noMatch: "No matching secrets on this page.",
  kindProvider: "Provider API key",
  kindApi: "API key",
  eyebrow: "Secret authority",
  ownTitle: "My secrets",
  tenantTitle: "Organization secrets",
  ownDescription: "Only connections you authorize can use these secrets. Saved values cannot be displayed.",
  tenantDescription: "Manage credentials and grants for this organization. Saved values cannot be displayed.",
  ownBoundaryTitle: "Private to your user identity",
  tenantBoundaryTitle: "Bound to this organization",
  ownBoundaryDescription: "Other users and tenant administrators cannot enumerate your private secrets.",
  tenantBoundaryDescription: "This service never reads, shares, or grants a secret across tenants.",
  addSecret: "Add secret",
  totalSecrets: "On this page",
  activeSecrets: "Active",
  revokedSecrets: "Revoked",
  search: "Search secrets",
  searchPlaceholder: "Search this page by name, type or ID",
  allStatuses: "All statuses",
  active: "Active",
  revoked: "Revoked",
  expired: "Expired",
  pending_activation: "Pending activation",
  name: "Name",
  kind: "Kind",
  status: "Status",
  version: "Version",
  rotated: "Last rotated",
  actions: "Actions",
  moreActions: "More actions",
  viewDetails: "Details",
  empty: "No secrets match this view.",
  loading: "Loading secrets…",
  loadFailed: "Secrets could not be loaded.",
  retry: "Retry",
  previous: "Previous",
  next: "Next",
  page: "Page {page}",
  rowsPerPage: "Rows per page",
  details: "Secret details",
  detailsDescription: "Metadata and narrowly scoped use grants. Stored values are never revealed.",
  secretId: "Secret ID",
  created: "Created",
  updated: "Updated",
  securityNote: "Saved values cannot be revealed or copied. Rotate the secret to replace it.",
  rotate: "Rotate",
  revokeSecret: "Revoke secret",
  grants: "Use grants",
  issueGrant: "Issue grant",
  noGrants: "No use grants have been issued for this secret.",
  grantLoadFailed: "Use grants could not be loaded.",
  route: "Route",
  connection: "Connection",
  expires: "Expires",
  issued: "Issued",
  revokeGrant: "Revoke grant",
  createTitle: "Add a secret",
  createDescription: "The value is sent once and is not displayed after saving.",
  rotateTitle: "Rotate secret",
  rotateDescription: "Replace the stored value and invalidate grants bound to the older version.",
  grantTitle: "Issue a use grant",
  grantDescription: "Authorize one exact model route and connection revision for a limited time.",
  revokeSecretTitle: "Revoke this secret?",
  revokeSecretDescription: "This immediately disables the secret and all active grants. This action cannot be undone.",
  revokeGrantTitle: "Revoke this use grant?",
  revokeGrantDescription: "The bound route will no longer be able to use this secret.",
  secretValue: "Secret value",
  secretValueHint: "Enter the new value. It will not be shown again.",
  reason: "Reason",
  reasonPlaceholder: "Why is this being revoked?",
  routeKey: "Route key",
  routeRevision: "Route revision",
  connectionKey: "Connection key",
  connectionRevision: "Connection revision",
  ttl: "Grant duration",
  oneHour: "1 hour",
  sixHours: "6 hours",
  oneDay: "24 hours",
  sevenDays: "7 days",
  cancel: "Cancel",
  save: "Save secret",
  confirmRotate: "Rotate secret",
  confirmGrant: "Issue grant",
  confirmRevoke: "Revoke",
  working: "Working…",
  close: "Close",
  collapse: "Collapse",
  invalidForm: "Review the highlighted fields.",
  mutationFailed: "The operation failed. Refresh and try again.",
  forbidden: "You no longer have permission for this operation.",
  conflict: "The secret changed. Refresh before trying again.",
  rateLimited: "Too many requests. Wait briefly and try again."
}, ON = {
  kindBearer: "ベアラートークン",
  kindGeneric: "汎用認証情報",
  filterReset: "絞り込みを解除",
  noMatch: "このページに該当するシークレットはありません。",
  kindProvider: "プロバイダー API キー",
  kindApi: "API キー",
  eyebrow: "Secret の権限境界",
  ownTitle: "自分の Secret",
  tenantTitle: "組織の Secret",
  ownDescription: "許可したモデル接続のみ使用できます。保存した値は再表示できません。",
  tenantDescription: "組織の認証情報と利用許可を管理します。保存した値は再表示できません。",
  ownBoundaryTitle: "現在のユーザー ID のみ",
  tenantBoundaryTitle: "現在の組織のみ",
  ownBoundaryDescription: "他のユーザーやテナント管理者は個人用 Secret を列挙できません。",
  tenantBoundaryDescription: "テナントをまたぐ Secret の参照、共有、許可は行いません。",
  addSecret: "Secret を追加",
  totalSecrets: "このページ",
  activeSecrets: "有効",
  revokedSecrets: "失効済み",
  search: "Secret を検索",
  searchPlaceholder: "名前、種類、ID でページ内検索",
  allStatuses: "すべての状態",
  active: "有効",
  revoked: "失効済み",
  expired: "期限切れ",
  pending_activation: "有効化待ち",
  name: "名前",
  kind: "種類",
  status: "状態",
  version: "バージョン",
  rotated: "最終ローテーション",
  actions: "操作",
  moreActions: "その他の操作",
  viewDetails: "詳細",
  empty: "条件に一致する Secret はありません。",
  loading: "Secret を読み込んでいます…",
  loadFailed: "Secret を読み込めませんでした。",
  retry: "再試行",
  previous: "前へ",
  next: "次へ",
  page: "{page} ページ",
  rowsPerPage: "1 ページの行数",
  details: "Secret の詳細",
  detailsDescription: "メタデータと限定的な利用許可です。保存済みの値は表示されません。",
  secretId: "Secret ID",
  created: "作成日時",
  updated: "更新日時",
  securityNote: "保存済みの値は表示・コピーできません。置換するにはローテーションしてください。",
  rotate: "ローテーション",
  revokeSecret: "Secret を失効",
  grants: "利用許可",
  issueGrant: "許可を発行",
  noGrants: "この Secret の利用許可はありません。",
  grantLoadFailed: "利用許可を読み込めませんでした。",
  route: "ルート",
  connection: "接続",
  expires: "有効期限",
  issued: "発行日時",
  revokeGrant: "許可を失効",
  createTitle: "Secret を追加",
  createDescription: "値は一度だけ送信され、保存後は表示されません。",
  rotateTitle: "Secret をローテーション",
  rotateDescription: "保存値を置換し、以前のバージョンに紐づく許可を無効にします。",
  grantTitle: "利用許可を発行",
  grantDescription: "1 つのモデルルートと接続リビジョンを期限付きで許可します。",
  revokeSecretTitle: "この Secret を失効しますか？",
  revokeSecretDescription: "Secret と有効な許可を直ちに無効にします。元に戻せません。",
  revokeGrantTitle: "この利用許可を失効しますか？",
  revokeGrantDescription: "対象ルートはこの Secret を利用できなくなります。",
  secretValue: "Secret の値",
  secretValueHint: "新しい値を入力してください。再表示されません。",
  reason: "理由",
  reasonPlaceholder: "失効理由を入力",
  routeKey: "ルートキー",
  routeRevision: "ルートリビジョン",
  connectionKey: "接続キー",
  connectionRevision: "接続リビジョン",
  ttl: "許可期間",
  oneHour: "1 時間",
  sixHours: "6 時間",
  oneDay: "24 時間",
  sevenDays: "7 日",
  cancel: "キャンセル",
  save: "Secret を保存",
  confirmRotate: "ローテーション",
  confirmGrant: "許可を発行",
  confirmRevoke: "失効",
  working: "処理中…",
  close: "閉じる",
  collapse: "折りたたむ",
  invalidForm: "入力内容を確認してください。",
  mutationFailed: "操作に失敗しました。更新して再試行してください。",
  forbidden: "この操作を行う権限がありません。",
  conflict: "Secret が変更されました。更新して再試行してください。",
  rateLimited: "リクエストが多すぎます。しばらく待って再試行してください。"
}, AN = {
  kindBearer: "访问令牌",
  kindGeneric: "通用凭据",
  filterReset: "清除筛选",
  noMatch: "本页没有匹配的密钥。",
  kindProvider: "供应商 API 密钥",
  kindApi: "API 密钥",
  eyebrow: "密钥权限边界",
  ownTitle: "个人密钥",
  tenantTitle: "组织密钥",
  ownDescription: "仅限你授权的模型连接使用。保存后无法再次查看密钥。",
  tenantDescription: "管理企业共享的密钥及使用权限。保存后无法再次查看密钥。",
  ownBoundaryTitle: "个人使用",
  tenantBoundaryTitle: "企业共享",
  ownBoundaryDescription: "其他成员和企业管理员都看不到你的个人密钥列表。",
  tenantBoundaryDescription: "密钥只在当前企业内使用，不能跨租户共享或授权。",
  addSecret: "新增密钥",
  totalSecrets: "本页密钥",
  activeSecrets: "可用",
  revokedSecrets: "已撤销",
  search: "搜索密钥",
  searchPlaceholder: "搜索本页名称、类型或 ID",
  allStatuses: "全部状态",
  active: "可用",
  revoked: "已撤销",
  expired: "已过期",
  pending_activation: "待激活",
  name: "名称",
  kind: "类型",
  status: "状态",
  version: "版本",
  rotated: "最近轮换",
  actions: "操作",
  moreActions: "更多操作",
  viewDetails: "详情",
  empty: "暂无密钥。选择“新增密钥”后，可为模型连接授予使用权限。",
  loading: "正在加载密钥…",
  loadFailed: "无法加载密钥。",
  retry: "重试",
  previous: "上一页",
  next: "下一页",
  page: "第 {page} 页",
  rowsPerPage: "每页行数",
  details: "密钥详情",
  detailsDescription: "查看密钥版本和授权范围。如需替换原值，请轮换密钥。",
  secretId: "密钥 ID",
  created: "创建时间",
  updated: "更新时间",
  securityNote: "保存后的值不能查看或复制。如需替换，请执行轮换。",
  rotate: "轮换",
  revokeSecret: "撤销密钥",
  grants: "使用授权",
  issueGrant: "发放授权",
  noGrants: "该密钥尚未发放使用授权。",
  grantLoadFailed: "无法加载使用授权。",
  route: "路由",
  connection: "连接",
  expires: "到期时间",
  issued: "发放时间",
  revokeGrant: "撤销授权",
  createTitle: "新增密钥",
  createDescription: "请先妥善保管原始密钥，保存后无法再次查看或复制。",
  rotateTitle: "轮换密钥",
  rotateDescription: "替换密钥后，绑定旧版本的使用授权将失效。请为新版本重新授权。",
  grantTitle: "发放使用授权",
  grantDescription: "选已有路由会带入路由版本和连接。首次配置也可以填写准备发布的标识和版本。",
  revokeSecretTitle: "确定撤销这个密钥？",
  revokeSecretDescription: "这会立即禁用密钥及其所有有效授权，且无法撤销。",
  revokeGrantTitle: "确定撤销这个使用授权？",
  revokeGrantDescription: "对应的模型路由将不能再使用这把密钥。",
  secretValue: "密钥值",
  secretValueHint: "输入密钥原值。保存后无法再次查看。",
  reason: "原因",
  reasonPlaceholder: "为什么要撤销？",
  routeKey: "路由标识",
  routeRevision: "路由版本",
  connectionKey: "连接标识",
  connectionRevision: "连接版本",
  ttl: "授权时长",
  oneHour: "1 小时",
  sixHours: "6 小时",
  oneDay: "24 小时",
  sevenDays: "7 天",
  cancel: "取消",
  save: "保存密钥",
  confirmRotate: "确认轮换",
  confirmGrant: "确认授权",
  confirmRevoke: "确认撤销",
  working: "处理中…",
  close: "关闭",
  collapse: "收起",
  invalidForm: "请检查标记的字段。",
  mutationFailed: "操作失败，请刷新后重试。",
  forbidden: "你已无权执行此操作。",
  conflict: "密钥已发生变化，请刷新后重试。",
  rateLimited: "请求过于频繁，请稍后重试。"
}, DN = { "en-US": TN, "zh-CN": AN, "ja-JP": ON };
function NN(n) {
  const i = n.trim().toLowerCase();
  return i === "zh" || i.startsWith("zh-") ? "zh-CN" : i === "ja" || i.startsWith("ja-") ? "ja-JP" : "en-US";
}
function MN(n) {
  const i = NN(n), r = DN[i], a = new Intl.DateTimeFormat(i, { dateStyle: "medium", timeStyle: "short" });
  return {
    locale: i,
    text(s, f = {}) {
      return Object.entries(f).reduce((d, [p, m]) => d.replaceAll(`{${p}}`, String(m)), r[s]);
    },
    dateTime(s) {
      return a.format(new Date(s));
    }
  };
}
function zN({ host: n, scope: i }) {
  var ne, K, re, Q;
  const r = v.useMemo(() => MN(n.locale), [n.locale]), [a, s] = v.useState({ index: 0, cursors: [void 0] }), [f, d] = v.useState(20), [p, m] = v.useState({ loading: !0 }), [y, x] = v.useState(0), [h, S] = v.useState(""), [C, w] = v.useState("all"), [_, R] = v.useState(), [T, V] = v.useState(), [H, N] = v.useState(), [z, $] = v.useState();
  v.useEffect(() => {
    const k = new AbortController();
    return m((se) => ({ ...se, loading: !0, error: void 0 })), $_(n, i, a.cursors[a.index], k.signal, f).then(
      (se) => m({ loading: !1, value: se }),
      (se) => {
        k.signal.aborted || m((Se) => ({ ...Se, loading: !1, error: gg(se) }));
      }
    ), () => k.abort();
  }, [n, i, a.index, a.cursors, f, y]);
  const U = h.trim() !== "" || C !== "all";
  function F() {
    S(""), w("all");
  }
  const Z = v.useMemo(() => {
    var se;
    const k = h.trim().toLocaleLowerCase(r.locale);
    return (((se = p.value) == null ? void 0 : se.items) ?? []).filter((Se) => (C === "all" || Se.status === C) && (k === "" || Se.name.toLocaleLowerCase(r.locale).includes(k) || [Se.kind, Se.secretId, ko(Se.kind, r)].some((A) => A.toLocaleLowerCase(r.locale).includes(k))));
  }, [h, (ne = p.value) == null ? void 0 : ne.items, C, r.locale]), W = v.useMemo(() => {
    var k, se, Se;
    return {
      total: ((k = p.value) == null ? void 0 : k.items.length) ?? 0,
      active: ((se = p.value) == null ? void 0 : se.items.filter((A) => A.status === "active").length) ?? 0,
      revoked: ((Se = p.value) == null ? void 0 : Se.items.filter((A) => A.status === "revoked").length) ?? 0
    };
  }, [(K = p.value) == null ? void 0 : K.items]), ue = v.useMemo(() => [
    { id: "name", header: r.text("name"), cell: ({ row: k }) => /* @__PURE__ */ E.jsxs("span", { className: "ps-primary-cell", children: [
      /* @__PURE__ */ E.jsx("strong", { children: k.original.name }),
      /* @__PURE__ */ E.jsx("small", { title: k.original.secretId, children: k.original.secretId })
    ] }) },
    { id: "kind", header: r.text("kind"), cell: ({ row: k }) => ko(k.original.kind, r) },
    { id: "status", header: r.text("status"), cell: ({ row: k }) => /* @__PURE__ */ E.jsx(GN, { status: k.original.status, t: r }) },
    { id: "version", header: r.text("version"), cell: ({ row: k }) => `v${k.original.version}` },
    { id: "rotated", header: r.text("rotated"), cell: ({ row: k }) => /* @__PURE__ */ E.jsx("time", { dateTime: k.original.lastRotatedAt, children: r.dateTime(k.original.lastRotatedAt) }) },
    {
      id: "actions",
      header: r.text("actions"),
      cell: ({ row: k }) => {
        const se = k.original, Se = se.status !== "active";
        return /* @__PURE__ */ E.jsx(
          RN,
          {
            moreLabel: r.text("moreActions"),
            actions: [
              { key: "rotate", label: r.text("rotate"), disabled: Se, onClick: () => {
                N(se), V("rotate");
              } },
              { key: "grant", label: r.text("issueGrant"), disabled: Se, onClick: () => {
                N(se), V("grant");
              } },
              { key: "revoke", label: r.text("revokeSecret"), variant: "danger", disabled: Se, onClick: () => $(se) }
            ]
          }
        );
      }
    }
  ], [r]), ie = w_({ data: Z, columns: ue, getCoreRowModel: x_() });
  function de() {
    x((k) => k + 1);
  }
  function ge(k) {
    k && (_ == null ? void 0 : _.secretId) === k.secretId && R(k), V(void 0), N(void 0), de();
  }
  function me(k) {
    d(k), s({ index: 0, cursors: [void 0] });
  }
  function Y() {
    var se;
    const k = (se = p.value) == null ? void 0 : se.nextCursor;
    k && s((Se) => {
      const A = Se.index + 1, X = Se.cursors.slice(0, A);
      return X[A] = k, { index: A, cursors: X };
    });
  }
  return /* @__PURE__ */ E.jsxs("main", { className: "ps-page", children: [
    /* @__PURE__ */ E.jsxs("header", { className: "ps-page-header", children: [
      /* @__PURE__ */ E.jsxs("div", { className: "praxis-title", children: [
        /* @__PURE__ */ E.jsx("h1", { children: r.text(i === "own" ? "ownTitle" : "tenantTitle") }),
        /* @__PURE__ */ E.jsx(
          "praxis-tip",
          {
            label: r.text(i === "own" ? "ownTitle" : "tenantTitle"),
            text: [r.text(i === "own" ? "ownBoundaryTitle" : "tenantBoundaryTitle"), r.text(i === "own" ? "ownDescription" : "tenantDescription")].filter(Boolean).join("：")
          }
        )
      ] }),
      /* @__PURE__ */ E.jsxs(Ot, { variant: "primary", onClick: () => V("create"), children: [
        /* @__PURE__ */ E.jsx(rS, { "aria-hidden": "true", size: 16 }),
        r.text("addSecret")
      ] })
    ] }),
    p.value && /* @__PURE__ */ E.jsxs("section", { className: "ps-summary", "aria-label": r.text("status"), children: [
      /* @__PURE__ */ E.jsx(qd, { label: r.text("totalSecrets"), value: W.total, icon: /* @__PURE__ */ E.jsx(N_, { "aria-hidden": "true", size: 18 }) }),
      /* @__PURE__ */ E.jsx(qd, { label: r.text("activeSecrets"), value: W.active, tone: "success" }),
      /* @__PURE__ */ E.jsx(qd, { label: r.text("revokedSecrets"), value: W.revoked, tone: "danger" })
    ] }),
    /* @__PURE__ */ E.jsxs("section", { className: "ps-workspace", children: [
      p.error && p.value && /* @__PURE__ */ E.jsxs("div", { className: "ps-error", role: "alert", children: [
        r.text("loadFailed"),
        " ",
        /* @__PURE__ */ E.jsx(Ot, { onClick: de, children: r.text("retry") })
      ] }),
      /* @__PURE__ */ E.jsxs("div", { className: "ps-toolbar", children: [
        /* @__PURE__ */ E.jsxs("label", { className: "ps-search", children: [
          /* @__PURE__ */ E.jsx("span", { className: "ps-sr-only", children: r.text("search") }),
          /* @__PURE__ */ E.jsx(L_, { "aria-hidden": "true", size: 16 }),
          /* @__PURE__ */ E.jsx(Wo, { type: "search", value: h, onChange: (k) => S(k.target.value), placeholder: r.text("searchPlaceholder") })
        ] }),
        /* @__PURE__ */ E.jsxs(cs, { "aria-label": r.text("status"), value: C, onChange: (k) => w(k.target.value), children: [
          /* @__PURE__ */ E.jsx(Ht, { value: "all", children: r.text("allStatuses") }),
          /* @__PURE__ */ E.jsx(Ht, { value: "active", children: r.text("active") }),
          /* @__PURE__ */ E.jsx(Ht, { value: "revoked", children: r.text("revoked") })
        ] }),
        U && Z.length > 0 && /* @__PURE__ */ E.jsx(Ot, { variant: "ghost", onClick: F, children: r.text("filterReset") })
      ] }),
      /* @__PURE__ */ E.jsx("div", { className: "ps-table-boundary", "data-praxis-records": !0, "aria-busy": p.loading, children: /* @__PURE__ */ E.jsxs("table", { className: "ps-table", children: [
        /* @__PURE__ */ E.jsx("thead", { children: ie.getHeaderGroups().map((k) => /* @__PURE__ */ E.jsx("tr", { children: k.headers.map((se) => /* @__PURE__ */ E.jsx("th", { children: e0(se.column.columnDef.header, se.getContext()) }, se.id)) }, k.id)) }),
        /* @__PURE__ */ E.jsxs("tbody", { children: [
          p.loading && !p.value ? /* @__PURE__ */ E.jsx(Fd, { columns: ue.length, text: r.text("loading") }) : null,
          !p.loading && p.error && !p.value ? /* @__PURE__ */ E.jsx(Fd, { columns: ue.length, text: r.text("loadFailed"), action: r.text("retry"), onAction: de }) : null,
          !p.loading && !p.error && Z.length === 0 ? /* @__PURE__ */ E.jsx(Fd, { columns: ue.length, text: r.text(U ? "noMatch" : "empty"), action: U ? r.text("filterReset") : void 0, onAction: U ? F : void 0 }) : null,
          ie.getRowModel().rows.map((k) => /* @__PURE__ */ E.jsx("tr", { tabIndex: 0, onClick: () => R((se) => (se == null ? void 0 : se.secretId) === k.original.secretId ? void 0 : k.original), onKeyDown: (se) => {
            (se.key === "Enter" || se.key === " ") && (se.preventDefault(), R((Se) => (Se == null ? void 0 : Se.secretId) === k.original.secretId ? void 0 : k.original));
          }, children: k.getVisibleCells().map((se) => /* @__PURE__ */ E.jsx("td", { "data-label": typeof se.column.columnDef.header == "string" ? se.column.columnDef.header : void 0, children: e0(se.column.columnDef.cell, se.getContext()) }, se.id)) }, k.id))
        ] })
      ] }) }),
      ((((re = p.value) == null ? void 0 : re.items.length) ?? 0) > 0 || a.index > 0) && /* @__PURE__ */ E.jsxs("footer", { className: "ps-pagination", children: [
        /* @__PURE__ */ E.jsx("span", { children: r.text("page", { page: a.index + 1 }) }),
        /* @__PURE__ */ E.jsxs("div", { className: "ps-pagination__controls", children: [
          /* @__PURE__ */ E.jsxs("label", { children: [
            /* @__PURE__ */ E.jsx("span", { children: r.text("rowsPerPage") }),
            /* @__PURE__ */ E.jsxs(cs, { "aria-label": r.text("rowsPerPage"), value: String(f), onChange: (k) => me(Number(k.target.value)), children: [
              /* @__PURE__ */ E.jsx(Ht, { value: "10", children: "10" }),
              /* @__PURE__ */ E.jsx(Ht, { value: "20", children: "20" }),
              /* @__PURE__ */ E.jsx(Ht, { value: "50", children: "50" }),
              /* @__PURE__ */ E.jsx(Ht, { value: "100", children: "100" })
            ] })
          ] }),
          /* @__PURE__ */ E.jsx(Ot, { disabled: a.index === 0 || p.loading, onClick: () => s((k) => ({ ...k, index: k.index - 1 })), children: r.text("previous") }),
          /* @__PURE__ */ E.jsx(Ot, { disabled: !((Q = p.value) != null && Q.nextCursor) || p.loading, onClick: Y, children: r.text("next") })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ E.jsx(jN, { value: _, host: n, scope: i, t: r, onClose: () => R(void 0), onRotate: () => {
      N(_), V("rotate");
    }, onGrant: () => {
      N(_), V("grant");
    }, onRevoke: () => _ && $(_) }),
    /* @__PURE__ */ E.jsx(HN, { open: T === "create", host: n, scope: i, t: r, onOpenChange: (k) => {
      k || V(void 0);
    }, onComplete: ge }),
    /* @__PURE__ */ E.jsx(VN, { target: T === "rotate" ? H ?? _ : void 0, host: n, scope: i, t: r, onOpenChange: (k) => {
      k || (V(void 0), N(void 0));
    }, onComplete: ge }),
    /* @__PURE__ */ E.jsx(UN, { target: T === "grant" ? H ?? _ : void 0, host: n, scope: i, t: r, onOpenChange: (k) => {
      k || (V(void 0), N(void 0));
    }, onComplete: () => {
      V(void 0), N(void 0), de();
    } }),
    /* @__PURE__ */ E.jsx($N, { target: z, host: n, scope: i, t: r, onOpenChange: (k) => {
      k || $(void 0);
    }, onComplete: (k) => {
      $(void 0), (_ == null ? void 0 : _.secretId) === k.secretId && R(k), de();
    } })
  ] });
}
function jN({ value: n, host: i, scope: r, t: a, onClose: s, onRotate: f, onGrant: d, onRevoke: p }) {
  return /* @__PURE__ */ E.jsx(_N, { open: !!n, title: (n == null ? void 0 : n.name) ?? "", description: a.text("detailsDescription"), collapseLabel: a.text("collapse"), onClose: s, children: n ? /* @__PURE__ */ E.jsxs(E.Fragment, { children: [
    /* @__PURE__ */ E.jsxs("div", { className: "ps-detail-actions", children: [
      /* @__PURE__ */ E.jsxs(Ot, { onClick: f, disabled: n.status !== "active", children: [
        /* @__PURE__ */ E.jsx(j_, { "aria-hidden": "true", size: 15 }),
        a.text("rotate")
      ] }),
      /* @__PURE__ */ E.jsxs(Ot, { variant: "danger", onClick: p, disabled: n.status !== "active", children: [
        /* @__PURE__ */ E.jsx(H_, { "aria-hidden": "true", size: 15 }),
        a.text("revokeSecret")
      ] })
    ] }),
    /* @__PURE__ */ E.jsxs("div", { className: "ps-security-note", children: [
      /* @__PURE__ */ E.jsx(M_, { "aria-hidden": "true", size: 17 }),
      /* @__PURE__ */ E.jsx("span", { children: a.text("securityNote") })
    ] }),
    /* @__PURE__ */ E.jsx(BN, { values: [[a.text("secretId"), n.secretId], [a.text("kind"), ko(n.kind, a)], [a.text("status"), a.text(n.status)], [a.text("version"), `v${n.version}`], [a.text("created"), a.dateTime(n.createdAt)], [a.text("updated"), a.dateTime(n.updatedAt)], [a.text("rotated"), a.dateTime(n.lastRotatedAt)]] }),
    /* @__PURE__ */ E.jsx(LN, { secret: n, host: i, scope: r, t: a, onIssue: d })
  ] }) : null });
}
function LN({ secret: n, host: i, scope: r, t: a, onIssue: s }) {
  var h, S, C;
  const [f, d] = v.useState({ loading: !0 }), [p, m] = v.useState(0), [y, x] = v.useState();
  return v.useEffect(() => {
    const w = new AbortController();
    return d((_) => ({ ..._, loading: !0, error: void 0 })), I_(i, r, n.secretId, void 0, w.signal).then((_) => d({ loading: !1, value: _ }), (_) => {
      w.signal.aborted || d({ loading: !1, error: gg(_) });
    }), () => w.abort();
  }, [i, r, n.secretId, p]), /* @__PURE__ */ E.jsxs("section", { className: "ps-grants", children: [
    /* @__PURE__ */ E.jsxs("div", { className: "ps-section-heading", children: [
      /* @__PURE__ */ E.jsxs("div", { children: [
        /* @__PURE__ */ E.jsx("h2", { children: a.text("grants") }),
        /* @__PURE__ */ E.jsx("span", { children: ((h = f.value) == null ? void 0 : h.items.length) ?? 0 })
      ] }),
      /* @__PURE__ */ E.jsxs(Ot, { variant: "primary", onClick: s, disabled: n.status !== "active", children: [
        /* @__PURE__ */ E.jsx(rS, { "aria-hidden": "true", size: 15 }),
        a.text("issueGrant")
      ] })
    ] }),
    f.loading && !f.value ? /* @__PURE__ */ E.jsx("p", { className: "ps-state", children: a.text("loading") }) : null,
    f.error && !f.value ? /* @__PURE__ */ E.jsxs("p", { className: "ps-state", children: [
      a.text("grantLoadFailed"),
      " ",
      /* @__PURE__ */ E.jsx(Ot, { variant: "ghost", onClick: () => m((w) => w + 1), children: a.text("retry") })
    ] }) : null,
    !f.loading && ((S = f.value) == null ? void 0 : S.items.length) === 0 ? /* @__PURE__ */ E.jsx("p", { className: "ps-state", children: a.text("noGrants") }) : null,
    /* @__PURE__ */ E.jsx("div", { className: "ps-grant-list", children: (C = f.value) == null ? void 0 : C.items.map((w) => {
      const _ = Date.parse(w.expiresAt) - Date.now(), R = w.status === "active" && Number.isFinite(_) && _ > 0 && _ < 6 * 3600 * 1e3;
      return /* @__PURE__ */ E.jsxs("article", { className: "ps-grant-card", children: [
        /* @__PURE__ */ E.jsxs("div", { children: [
          /* @__PURE__ */ E.jsx("strong", { children: w.routeKey }),
          /* @__PURE__ */ E.jsxs("div", { style: { display: "flex", gap: "6px", alignItems: "center" }, children: [
            R ? /* @__PURE__ */ E.jsx(Cp, { tone: "warning", children: "即将到期" }) : null,
            /* @__PURE__ */ E.jsx(Cp, { tone: IN(w.status), children: a.text(w.status) })
          ] })
        ] }),
        /* @__PURE__ */ E.jsxs("dl", { children: [
          /* @__PURE__ */ E.jsx("dt", { children: a.text("connection") }),
          /* @__PURE__ */ E.jsx("dd", { children: w.connectionKey }),
          /* @__PURE__ */ E.jsx("dt", { children: a.text("expires") }),
          /* @__PURE__ */ E.jsx("dd", { children: a.dateTime(w.expiresAt) })
        ] }),
        /* @__PURE__ */ E.jsx(Ot, { variant: "ghost", disabled: w.status === "revoked" || w.status === "expired", onClick: () => x(w), children: a.text("revokeGrant") })
      ] }, w.grantId);
    }) }),
    /* @__PURE__ */ E.jsx(PN, { target: y, host: i, scope: r, t: a, onOpenChange: (w) => {
      w || x(void 0);
    }, onComplete: () => {
      x(void 0), m((w) => w + 1);
    } })
  ] });
}
function HN({ open: n, host: i, scope: r, t: a, onOpenChange: s, onComplete: f }) {
  const [d, p] = v.useState(""), [m, y] = v.useState("provider_api_key"), [x, h] = v.useState(""), S = Ns();
  v.useEffect(() => {
    n || (p(""), y("provider_api_key"), h(""), S.reset());
  }, [n]);
  async function C(w) {
    if (w.preventDefault(), !C1(d) || !E1(x)) {
      S.markInvalid();
      return;
    }
    await S.run(() => P_(i, r, { name: d, kind: m, secretValue: x }), f), h("");
  }
  return /* @__PURE__ */ E.jsx(fg, { open: n, onOpenChange: (w) => {
    S.loading || s(w);
  }, children: /* @__PURE__ */ E.jsx(dg, { title: a.text("createTitle"), description: a.text("createDescription"), closeLabel: a.text("close"), children: /* @__PURE__ */ E.jsxs("form", { className: "ps-form", onSubmit: C, children: [
    /* @__PURE__ */ E.jsx(hl, { label: a.text("name"), children: /* @__PURE__ */ E.jsx(Wo, { value: d, onChange: (w) => p(w.target.value), maxLength: 160, required: !0, autoFocus: !0 }) }),
    /* @__PURE__ */ E.jsx(hl, { label: a.text("kind"), children: /* @__PURE__ */ E.jsxs(cs, { value: m, onChange: (w) => y(w.target.value), children: [
      /* @__PURE__ */ E.jsx(Ht, { value: "provider_api_key", children: ko("provider_api_key", a) }),
      /* @__PURE__ */ E.jsx(Ht, { value: "bearer_token", children: ko("bearer_token", a) }),
      /* @__PURE__ */ E.jsx(Ht, { value: "generic_credential", children: ko("generic_credential", a) })
    ] }) }),
    /* @__PURE__ */ E.jsx(b1, { value: x, setValue: h, t: a }),
    " ",
    /* @__PURE__ */ E.jsx(Ms, { mutation: S, t: a }),
    /* @__PURE__ */ E.jsx(pg, { mutation: S, t: a, submit: a.text("save"), onCancel: () => s(!1) })
  ] }) }) });
}
function VN({ target: n, host: i, scope: r, t: a, onOpenChange: s, onComplete: f }) {
  const [d, p] = v.useState(""), m = Ns();
  v.useEffect(() => {
    n || (p(""), m.reset());
  }, [n]);
  async function y(x) {
    if (x.preventDefault(), !n || !E1(d)) {
      m.markInvalid();
      return;
    }
    await m.run(() => B_(i, r, { secretId: n.secretId, expectedVersion: n.version, secretValue: d }), f), p("");
  }
  return /* @__PURE__ */ E.jsx(fg, { open: !!n, onOpenChange: (x) => {
    m.loading || s(x);
  }, children: n ? /* @__PURE__ */ E.jsx(dg, { title: a.text("rotateTitle"), description: a.text("rotateDescription"), closeLabel: a.text("close"), children: /* @__PURE__ */ E.jsxs("form", { className: "ps-form", onSubmit: y, children: [
    /* @__PURE__ */ E.jsx(b1, { value: d, setValue: p, t: a, autoFocus: !0 }),
    /* @__PURE__ */ E.jsx(Ms, { mutation: m, t: a }),
    /* @__PURE__ */ E.jsx(pg, { mutation: m, t: a, submit: a.text("confirmRotate"), onCancel: () => s(!1) })
  ] }) }) : null });
}
function UN({ target: n, host: i, scope: r, t: a, onOpenChange: s, onComplete: f }) {
  var h, S;
  const [d, p] = v.useState({ routeKey: "", routeRevision: "", connectionKey: "", connectionRevision: "", expiresInSeconds: 86400 }), m = Ns();
  v.useEffect(() => {
    n || (p({ routeKey: "", routeRevision: "", connectionKey: "", connectionRevision: "", expiresInSeconds: 86400 }), m.reset());
  }, [n]);
  function y(C, w) {
    p((_) => ({ ..._, [C]: w }));
  }
  async function x(C) {
    if (C.preventDefault(), !n || ![d.routeKey, d.routeRevision, d.connectionKey, d.connectionRevision].every(qN)) {
      m.markInvalid();
      return;
    }
    await m.run(() => q_(i, r, { secretId: n.secretId, ...d }), f);
  }
  return /* @__PURE__ */ E.jsx(fg, { open: !!n, onOpenChange: (C) => {
    m.loading || s(C);
  }, children: n ? /* @__PURE__ */ E.jsx(dg, { title: a.text("grantTitle"), description: a.text("grantDescription"), closeLabel: a.text("close"), children: /* @__PURE__ */ E.jsxs("form", { className: "ps-form ps-form-grid", onSubmit: x, children: [
    /* @__PURE__ */ E.jsx(hl, { label: a.text("routeKey"), children: /* @__PURE__ */ E.jsx("praxis-choice", { config: {
      label: a.text("routeKey"),
      value: d.routeKey,
      custom: !0,
      required: !0,
      load: (h = i.choices) == null ? void 0 : h.routes,
      onPick: (C, w) => p((_) => {
        var R, T, V;
        return {
          ..._,
          routeKey: C,
          routeRevision: ((R = w == null ? void 0 : w.meta) == null ? void 0 : R.routeRevision) ?? "",
          connectionKey: ((T = w == null ? void 0 : w.meta) == null ? void 0 : T.connectionKey) ?? "",
          connectionRevision: ((V = w == null ? void 0 : w.meta) == null ? void 0 : V.connectionRevision) ?? ""
        };
      })
    } }) }),
    /* @__PURE__ */ E.jsx(hl, { label: a.text("routeRevision"), children: /* @__PURE__ */ E.jsx(Wo, { value: d.routeRevision, onChange: (C) => y("routeRevision", C.target.value), required: !0 }) }),
    /* @__PURE__ */ E.jsx(hl, { label: a.text("connectionKey"), children: /* @__PURE__ */ E.jsx("praxis-choice", { config: {
      label: a.text("connectionKey"),
      value: d.connectionKey,
      custom: !0,
      required: !0,
      load: (S = i.choices) == null ? void 0 : S.connections,
      onPick: (C, w) => p((_) => {
        var R, T;
        return { ..._, connectionKey: ((R = w == null ? void 0 : w.meta) == null ? void 0 : R.connectionKey) ?? C, connectionRevision: ((T = w == null ? void 0 : w.meta) == null ? void 0 : T.connectionRevision) ?? "" };
      })
    } }) }),
    /* @__PURE__ */ E.jsx(hl, { label: a.text("connectionRevision"), children: /* @__PURE__ */ E.jsx(Wo, { value: d.connectionRevision, onChange: (C) => y("connectionRevision", C.target.value), required: !0 }) }),
    /* @__PURE__ */ E.jsx(hl, { label: a.text("ttl"), children: /* @__PURE__ */ E.jsxs(cs, { value: d.expiresInSeconds, onChange: (C) => y("expiresInSeconds", Number(C.target.value)), children: [
      /* @__PURE__ */ E.jsx(Ht, { value: 3600, children: a.text("oneHour") }),
      /* @__PURE__ */ E.jsx(Ht, { value: 21600, children: a.text("sixHours") }),
      /* @__PURE__ */ E.jsx(Ht, { value: 86400, children: a.text("oneDay") })
    ] }) }),
    /* @__PURE__ */ E.jsx(Ms, { mutation: m, t: a }),
    /* @__PURE__ */ E.jsx(pg, { mutation: m, t: a, submit: a.text("confirmGrant"), onCancel: () => s(!1) })
  ] }) }) : null });
}
function $N({ target: n, host: i, scope: r, t: a, onOpenChange: s, onComplete: f }) {
  return /* @__PURE__ */ E.jsx(x1, { open: !!n, title: a.text("revokeSecretTitle"), description: a.text("revokeSecretDescription"), clientAction: (d) => n ? G_(i, r, { secretId: n.secretId, expectedVersion: n.version, reason: d }) : Promise.reject(), t: a, onOpenChange: s, onComplete: f });
}
function PN({ target: n, host: i, scope: r, t: a, onOpenChange: s, onComplete: f }) {
  return /* @__PURE__ */ E.jsx(x1, { open: !!n, title: a.text("revokeGrantTitle"), description: a.text("revokeGrantDescription"), clientAction: (d) => n ? F_(i, r, { secretId: n.secretId, grantId: n.grantId, expectedRevision: n.revision, reason: d }) : Promise.reject(), t: a, onOpenChange: s, onComplete: f });
}
function x1({ open: n, title: i, description: r, clientAction: a, t: s, onOpenChange: f, onComplete: d }) {
  const [p, m] = v.useState(""), y = Ns();
  v.useEffect(() => {
    n || (m(""), y.reset());
  }, [n]);
  async function x(h) {
    if (h.preventDefault(), !C1(p)) {
      y.markInvalid();
      return;
    }
    await y.run(() => a(p), d);
  }
  return /* @__PURE__ */ E.jsx(CN, { open: n, onOpenChange: (h) => {
    y.loading || f(h);
  }, children: /* @__PURE__ */ E.jsx(wN, { title: i, description: r, children: /* @__PURE__ */ E.jsxs("form", { className: "ps-form", onSubmit: x, children: [
    /* @__PURE__ */ E.jsx(hl, { label: s.text("reason"), children: /* @__PURE__ */ E.jsx(Wo, { value: p, onChange: (h) => m(h.target.value), placeholder: s.text("reasonPlaceholder"), maxLength: 256, required: !0, autoFocus: !0 }) }),
    /* @__PURE__ */ E.jsx(Ms, { mutation: y, t: s }),
    /* @__PURE__ */ E.jsxs("div", { className: "ps-form-actions", children: [
      /* @__PURE__ */ E.jsx(EN, { asChild: !0, children: /* @__PURE__ */ E.jsx(Ot, { type: "button", disabled: y.loading, children: s.text("cancel") }) }),
      /* @__PURE__ */ E.jsx(Ot, { variant: "danger", disabled: y.loading, children: y.loading ? s.text("working") : s.text("confirmRevoke") })
    ] })
  ] }) }) });
}
function Ns() {
  const [n, i] = v.useState({ loading: !1 }), r = v.useRef(!0);
  return v.useEffect(() => () => {
    r.current = !1;
  }, []), {
    ...n,
    async run(a, s) {
      i({ loading: !0 });
      try {
        const f = await a();
        r.current && (i({ loading: !1 }), s(f));
      } catch (f) {
        r.current && i({ loading: !1, error: gg(f) });
      }
    },
    markInvalid() {
      i({ loading: !1, invalidInput: !0 });
    },
    reset() {
      i({ loading: !1 });
    }
  };
}
function Ms({ mutation: n, t: i }) {
  return n.invalidInput ? /* @__PURE__ */ E.jsx("p", { className: "ps-form-error", role: "alert", children: i.text("invalidForm") }) : n.error ? /* @__PURE__ */ E.jsx("p", { className: "ps-form-error", role: "alert", children: FN(n.error, i) }) : null;
}
function pg({ mutation: n, t: i, submit: r, onCancel: a }) {
  return /* @__PURE__ */ E.jsxs("div", { className: "ps-form-actions", children: [
    /* @__PURE__ */ E.jsx(Ot, { type: "button", onClick: a, disabled: n.loading, children: i.text("cancel") }),
    /* @__PURE__ */ E.jsx(Ot, { variant: "primary", disabled: n.loading, children: n.loading ? i.text("working") : r })
  ] });
}
function hl({ label: n, hint: i, children: r }) {
  return /* @__PURE__ */ E.jsxs("label", { className: "ps-field", children: [
    /* @__PURE__ */ E.jsxs("span", { className: i ? "praxis-title" : void 0, children: [
      n,
      i ? /* @__PURE__ */ E.jsx("praxis-tip", { label: n, text: i }) : null
    ] }),
    r
  ] });
}
function b1({ value: n, setValue: i, t: r, autoFocus: a = !1 }) {
  return /* @__PURE__ */ E.jsx(hl, { label: r.text("secretValue"), hint: r.text("secretValueHint"), children: /* @__PURE__ */ E.jsx(Wo, { type: "password", value: n, onChange: (s) => i(s.target.value), minLength: 1, maxLength: 49152, required: !0, autoFocus: a, autoComplete: "new-password" }) });
}
function ko(n, i) {
  return n === "provider_api_key" ? i.text("kindProvider") : n === "api_key" ? i.text("kindApi") : n === "bearer_token" ? i.text("kindBearer") : n === "generic_credential" ? i.text("kindGeneric") : n;
}
function qd({ label: n, value: i, tone: r, icon: a }) {
  return /* @__PURE__ */ E.jsxs("div", { className: `ps-summary-item ${r ? `ps-summary-item--${r}` : ""}`, children: [
    /* @__PURE__ */ E.jsxs("span", { children: [
      a,
      n
    ] }),
    /* @__PURE__ */ E.jsx("strong", { children: i })
  ] });
}
function Fd({ columns: n, text: i, action: r, onAction: a }) {
  return /* @__PURE__ */ E.jsx("tr", { children: /* @__PURE__ */ E.jsx("td", { colSpan: n, children: /* @__PURE__ */ E.jsxs("div", { className: "ps-state", children: [
    i,
    r && a ? /* @__PURE__ */ E.jsx(Ot, { variant: "ghost", onClick: a, children: r }) : null
  ] }) }) });
}
function BN({ values: n }) {
  return /* @__PURE__ */ E.jsx("dl", { className: "ps-detail-grid", children: n.map(([i, r]) => /* @__PURE__ */ E.jsxs("div", { children: [
    /* @__PURE__ */ E.jsx("dt", { children: i }),
    /* @__PURE__ */ E.jsx("dd", { children: r })
  ] }, i)) });
}
function GN({ status: n, t: i }) {
  return /* @__PURE__ */ E.jsx(Cp, { tone: n === "active" ? "success" : "danger", children: i.text(n) });
}
function IN(n) {
  return n === "active" ? "success" : n === "pending_activation" ? "warning" : n === "revoked" ? "danger" : "neutral";
}
function qN(n) {
  return /^[A-Za-z0-9][A-Za-z0-9_.:-]{0,190}$/.test(n);
}
function C1(n) {
  return n === n.trim() && n.length > 0 && n.length <= 256 && !/[<>\u0000-\u001f\u007f]/.test(n);
}
function E1(n) {
  return n.length > 0 && new TextEncoder().encode(n).length <= 49152;
}
function gg(n) {
  return n instanceof Pn ? n : new Pn(503, "request_failed");
}
function FN(n, i) {
  return n.status === 403 ? i.text("forbidden") : n.status === 409 ? i.text("conflict") : n.status === 429 ? i.text("rateLimited") : i.text("mutationFailed");
}
const YN = '/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */@layer utilities;:where(.ps-page,.ps-drawer,.ps-inspector,.ps-modal,.ps-alert,.ps-select-content),:where(.ps-page,.ps-drawer,.ps-inspector,.ps-modal,.ps-alert,.ps-select-content) *{box-sizing:border-box}:where(.ps-page,.ps-drawer,.ps-inspector,.ps-modal,.ps-alert,.ps-select-content){--ps-canvas:var(--praxis-canvas,#f4f6fa);--ps-surface:#fff;--ps-subtle:var(--praxis-subtle,#f7f9fc);--ps-muted:#f1f3f7;--ps-text:var(--praxis-ink,#17243b);--ps-secondary:var(--praxis-secondary,#50617a);--ps-tertiary:var(--praxis-meta,#607089);--ps-border:var(--praxis-line,#dce3ed);--ps-border-strong:var(--praxis-input,#b9c5d6);--ps-action:var(--praxis-action,#2554ce);--ps-action-hover:var(--praxis-hover,#1b40a6);--ps-selection:var(--praxis-selection,#e9efff);--ps-focus:var(--praxis-focus,#3565df);--ps-success:var(--praxis-success,#087451);--ps-success-bg:#137a5014;--ps-warning:var(--praxis-warning,#935407);--ps-warning-bg:#f59e0b1a;--ps-danger:var(--praxis-danger,#b52c36);--ps-danger-bg:#b6362e14;color:var(--ps-text);font:14px/1.55 var(--praxis-font,-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans", "Microsoft YaHei", system-ui, sans-serif);font-feature-settings:"kern" 1,"tnum" 1}.ps-page{background:var(--ps-canvas);width:min(100%,1440px);min-height:100%;margin:0 auto;padding:28px 32px}.ps-page-header{justify-content:space-between;align-items:flex-start;gap:28px;margin-bottom:20px;display:flex}.ps-page-header h1{letter-spacing:-.012em;margin:0 0 4px;font-size:24px;font-weight:650;line-height:32px}.ps-page-header p{max-width:720px;color:var(--ps-secondary);margin:5px 0 0;font-size:14px;line-height:22px}.ps-context{flex-wrap:wrap;align-items:center;gap:4px 12px;display:flex}.ps-context strong{color:var(--ps-text);align-items:center;gap:5px;font-size:13px;font-weight:550;display:inline-flex}.ps-context svg{color:var(--ps-action)}.ps-summary{border:1px solid var(--praxis-line,#dce3ed);border-radius:var(--praxis-panel-radius,12px);background:var(--ps-surface);box-shadow:var(--praxis-panel-shadow,0 2px 4px #17243b08);grid-template-columns:repeat(3,minmax(0,1fr));margin-bottom:16px;display:grid;overflow:hidden}.ps-summary-item{border-right:1px solid var(--ps-border);align-content:center;gap:4px;min-width:0;min-height:92px;padding:16px 20px;display:grid}.ps-summary-item:last-child{border-right:0}.ps-summary-item span{color:var(--ps-secondary);align-items:center;gap:7px;font-size:12px;font-weight:600;display:flex}.ps-summary-item strong{font-variant-numeric:tabular-nums;font-size:28px;font-weight:600;line-height:1.1}.ps-summary-item--success strong{color:var(--ps-success)}.ps-summary-item--danger strong{color:var(--ps-danger)}.ps-workspace{border:1px solid var(--praxis-line,#dce3ed);border-radius:var(--praxis-panel-radius,12px);background:var(--ps-surface);box-shadow:var(--praxis-panel-shadow,0 2px 4px #17243b08);overflow:hidden}.ps-toolbar{border-bottom:1px solid var(--ps-border);background:#fff;justify-content:space-between;align-items:center;gap:12px;min-height:58px;padding:10px 14px;display:flex}.ps-toolbar>.ps-input{width:170px}.ps-search{width:min(420px,60%);display:block;position:relative}.ps-search>svg{z-index:1;color:var(--ps-tertiary);position:absolute;top:12px;left:12px}.ps-search .ps-input{width:100%;padding-left:36px}.ps-input{border:1px solid var(--ps-border-strong);border-radius:var(--praxis-control-radius,8px);min-height:40px;color:var(--ps-text);background:var(--ps-surface);font:inherit;outline:none;padding:8px 14px;transition:border-color .15s,box-shadow .15s;box-shadow:0 1px 2px #17191c0a}.ps-select-trigger{text-align:left;cursor:pointer;justify-content:space-between;align-items:center;gap:6px;display:inline-flex}.ps-select-trigger:disabled{opacity:.55;cursor:not-allowed}.ps-select-trigger>span:first-child{text-overflow:ellipsis;white-space:nowrap;min-width:0;overflow:hidden}.ps-select-icon{color:var(--ps-secondary);flex:none;align-items:center;display:inline-flex}.ps-select-content{z-index:140;min-width:var(--radix-select-trigger-width);max-height:min(320px,var(--radix-select-content-available-height,320px));background:var(--ps-surface);border:1px solid #17191c1f;border-radius:12px;position:relative;overflow:hidden;box-shadow:0 14px 36px #17191c29}.ps-select-viewport{padding:4px}.ps-select-item{min-height:34px;color:var(--ps-text);cursor:pointer;-webkit-user-select:none;-moz-user-select:none;user-select:none;border-radius:8px;outline:none;align-items:center;padding:6px 28px 6px 10px;font-size:13px;line-height:1.35;display:flex;position:relative}.ps-select-item[data-highlighted]{background:var(--ps-selection);color:var(--ps-action)}.ps-select-item[data-state=checked]{color:var(--ps-action);font-weight:600}.ps-select-item[data-disabled]{opacity:.5;pointer-events:none}.ps-select-item-indicator{color:var(--ps-action);justify-content:center;align-items:center;display:inline-flex;position:absolute;right:8px}.ps-input:focus-visible,.ps-button:focus-visible,.ps-icon-button:focus-visible,.ps-table tbody tr:focus-visible{outline:2px solid var(--ps-focus);outline-offset:2px}.ps-button{border:1px solid var(--ps-border);border-radius:var(--praxis-control-radius,8px);min-height:40px;color:var(--ps-text);background:var(--ps-surface);font:inherit;cursor:pointer;justify-content:center;align-items:center;gap:7px;padding:0 16px;font-size:14px;font-weight:600;transition:background-color .15s,border-color .15s,color .15s,box-shadow .15s;display:inline-flex;box-shadow:0 1px 2px #17191c0d}.ps-button:hover:not(:disabled){color:var(--ps-action);background:#fff;border-color:#2457d659}.ps-button:disabled{opacity:.45;cursor:not-allowed}.ps-button--primary{border-color:var(--ps-action);color:#fff;background:var(--ps-action);box-shadow:0 1px 1px #1c3d9126,0 2px 4px #2554ce24}.ps-button--primary:hover:not(:disabled){border-color:var(--ps-action-hover);background:var(--ps-action-hover);color:#fff}.ps-button--danger{color:var(--ps-danger);background:var(--ps-danger-bg);box-shadow:none;border-color:#b6362e3d}.ps-button--ghost{min-height:32px;color:var(--ps-danger);box-shadow:none;background:0 0;border-color:#0000;padding:0 10px}.ps-table-boundary{overflow-x:auto}.ps-table{border-collapse:collapse;width:100%}.ps-table th{border-bottom:1px solid var(--ps-border);height:40px;color:var(--ps-secondary);background:var(--praxis-subtle,#f7f9fc);text-align:left;white-space:nowrap;letter-spacing:normal;padding:0 14px;font-size:13px;font-weight:600}.ps-table td{border-bottom:1px solid var(--ps-border);height:56px;color:var(--praxis-ink,#17243b);padding:8px 14px;font-size:13px;line-height:20px}.ps-table tbody tr{cursor:pointer;outline:none}.ps-table tbody tr:hover{background:#f7f9fc}.ps-table code,.ps-detail-grid dd,.ps-grant-card dd{overflow-wrap:anywhere;font-family:SFMono-Regular,Consolas,monospace;font-size:12px}.ps-primary-cell{grid-template-columns:minmax(0,1fr);gap:2px;min-width:0;display:grid}.ps-primary-cell strong{color:var(--ps-text);font-weight:600}.ps-primary-cell small{max-width:min(28vw,320px);color:var(--ps-tertiary);text-overflow:ellipsis;white-space:nowrap;font-family:SFMono-Regular,Consolas,monospace;font-size:12px;overflow:hidden}.ps-pagination{border-top:1px solid var(--ps-border);min-height:55px;color:var(--ps-tertiary);flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px;padding:8px 14px;font-size:12px;display:flex}.ps-pagination__controls{flex-wrap:wrap;align-items:center;gap:8px;display:flex}.ps-pagination label{align-items:center;gap:7px;display:flex}.ps-pagination .ps-input{width:74px;min-height:34px}.ps-badge{white-space:nowrap;border:1px solid #17191c1a;border-radius:9999px;align-items:center;gap:6px;min-height:24px;padding:2px 10px;font-size:12px;font-weight:600;display:inline-flex}.ps-badge:before{content:"";opacity:.7;background:currentColor;border-radius:9999px;width:6px;height:6px}.ps-badge--success{color:var(--ps-success);background:var(--ps-success-bg);border-color:#137a5033}.ps-badge--warning{color:var(--ps-warning);background:var(--ps-warning-bg);border-color:#a15c0838}.ps-badge--danger{color:var(--ps-danger);background:var(--ps-danger-bg);border-color:#b6362e38}.ps-badge--neutral{color:var(--ps-secondary);background:var(--ps-subtle);border-color:#17191c1a}.ps-state{min-height:166px;color:var(--ps-secondary);text-align:center;flex-wrap:wrap;justify-content:center;align-items:center;gap:8px;display:flex}.ps-state button{color:var(--ps-action);font:inherit;cursor:pointer;background:0 0;border:0;padding:0;font-weight:600;text-decoration:underline}.ps-overlay{z-index:90;-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);background:#17191c73;animation:.15s ease-out ps-fade-in;position:fixed;top:0;right:0;bottom:0;left:0}.ps-modal,.ps-alert{z-index:100;background:var(--ps-surface);border:1px solid #17191c1f;border-radius:18px;flex-direction:column;width:min(92vw,560px);max-height:min(90dvh,760px);display:flex;position:fixed;top:50%;left:50%;overflow:hidden;transform:translate(-50%,-50%);box-shadow:0 28px 90px #17191c3d}.ps-alert{width:min(92vw,480px);padding:24px;overflow-y:auto}.ps-alert>h2{margin:0;font-size:19px;font-weight:600}.ps-alert>p{color:var(--ps-secondary);margin:7px 0 18px}.ps-drawer{z-index:100;overflow-wrap:anywhere;border-left:1px solid var(--ps-border);background:var(--ps-surface);flex-direction:column;width:min(94vw,600px);height:100dvh;display:flex;position:fixed;top:0;right:0;overflow:hidden;box-shadow:-18px 0 48px #17191c2e}.ps-dialog-heading{border-bottom:1px solid var(--ps-border);background:#f8f9fbb8;flex:none;justify-content:space-between;align-items:flex-start;gap:18px;padding:20px 24px 16px;display:flex}.ps-dialog-heading h2{letter-spacing:-.03em;margin:0;font-size:20px;font-weight:600;line-height:1.3}.ps-dialog-heading p{color:var(--ps-secondary);margin:5px 0 0;font-size:13px}.ps-icon-button{border-radius:var(--praxis-control-radius,8px);width:36px;height:36px;color:var(--ps-secondary);cursor:pointer;background:0 0;border:1px solid #0000;flex:none;justify-content:center;align-items:center;display:inline-flex}.ps-icon-button:hover{border-color:var(--ps-border);background:var(--ps-subtle);color:var(--ps-text)}.ps-dialog-body{overscroll-behavior:contain;flex:auto;min-height:0;padding:20px 24px 24px;scroll-padding-bottom:84px;overflow-y:auto}.ps-modal .ps-dialog-body{padding-bottom:0}.ps-detail-actions{justify-content:flex-end;gap:8px;margin-bottom:14px;display:flex}.ps-security-note{color:#365c92;background:#f5f8fe;border:1px solid #dbe4f4;border-radius:8px;grid-template-columns:auto 1fr;gap:9px;margin-bottom:16px;padding:10px 12px;font-size:12px;display:grid}.ps-detail-grid{border:1px solid var(--ps-border);border-radius:8px;grid-template-columns:1fr 1fr;margin:0 0 24px;display:grid}.ps-detail-grid div{border-right:1px solid var(--ps-border);border-bottom:1px solid var(--ps-border);min-width:0;padding:10px 12px}.ps-detail-grid div:nth-child(2n){border-right:0}.ps-detail-grid dt{color:var(--ps-tertiary);text-transform:uppercase;margin-bottom:3px;font-size:12px}.ps-detail-grid dd{color:var(--ps-text);margin:0}.ps-section-heading{border-top:1px solid var(--ps-border);justify-content:space-between;align-items:center;gap:12px;padding-top:18px;display:flex}.ps-section-heading>div{align-items:center;gap:8px;display:flex}.ps-section-heading h2{margin:0;font-size:15px}.ps-section-heading span{min-width:23px;min-height:23px;color:var(--ps-secondary);background:var(--ps-muted);border-radius:99px;justify-content:center;align-items:center;font-size:12px;display:inline-flex}.ps-grants .ps-state{min-height:120px}.ps-grant-list{gap:8px;margin-top:12px;display:grid}.ps-grant-card{border:1px solid var(--ps-border);background:var(--ps-subtle);border-radius:8px;grid-template-columns:minmax(0,1fr) auto;gap:8px 12px;padding:12px;display:grid}.ps-grant-card>div{flex-wrap:wrap;align-items:center;gap:8px;display:flex}.ps-grant-card dl{grid-column:1;grid-template-columns:auto 1fr;gap:2px 8px;margin:0;display:grid}.ps-grant-card dt{color:var(--ps-tertiary);font-size:12px}.ps-grant-card dd{margin:0}.ps-grant-card>.ps-button{grid-area:1/2/3;align-self:center}.ps-form{gap:15px;display:grid}.ps-form-grid{grid-template-columns:1fr 1fr}.ps-field{color:var(--ps-secondary);gap:5px;font-size:12px;display:grid}.ps-field>span{color:var(--ps-text);font-weight:620}.ps-field small{color:var(--ps-tertiary);font-size:12px}.ps-form-grid .ps-form-error,.ps-form-grid .ps-form-actions{grid-column:1/-1}.ps-form-actions{z-index:2;border-top:1px solid var(--ps-border);background:var(--ps-surface);flex-wrap:wrap;justify-content:flex-end;gap:8px;margin:16px -24px 0;padding:14px 24px;display:flex;position:sticky;bottom:0}.ps-alert .ps-form-actions{margin:16px 0 0;padding:14px 0 0;position:static}.ps-form-error{color:var(--ps-danger);background:var(--ps-danger-bg);border-radius:6px;margin:0;padding:8px 10px;font-size:12px}.ps-sr-only{clip:rect(0,0,0,0);white-space:nowrap;width:1px;height:1px;position:absolute;overflow:hidden}@keyframes ps-fade-in{0%{opacity:0}to{opacity:1}}@container (min-width:640px) and (not (min-width:900px)){.ps-primary-cell small{max-width:190px}}@container not (min-width:640px){.ps-primary-cell small{display:none}}@media(max-width:899px){.ps-page{padding:18px 14px}.ps-page-header{flex-wrap:wrap;gap:12px;margin-bottom:16px}.ps-page-header h1{letter-spacing:-.012em;margin:0 0 4px;font-size:22px;font-weight:650;line-height:32px}.ps-page-header>div{flex:232px;font-size:13px}.ps-summary-item{overflow-wrap:anywhere;min-height:68px;padding:10px}.ps-summary-item strong{font-size:20px}.ps-summary-item svg{display:none}.ps-input,.ps-button{min-height:44px}.ps-dialog-heading,.ps-dialog-body{padding:16px}.ps-form,.ps-dialog-body{overflow-wrap:anywhere;min-width:0}.ps-toolbar{flex-direction:column;align-items:stretch}.ps-search,.ps-toolbar>.ps-input{width:100%}.ps-detail-grid,.ps-form-grid{grid-template-columns:1fr}.ps-detail-grid div{border-right:0}.ps-drawer{width:100vw}.ps-grant-card{grid-template-columns:1fr}.ps-grant-card>.ps-button{grid-area:auto;justify-self:start}}@media(prefers-reduced-motion:reduce){.ps-overlay{animation:none}}.ps-context strong{color:var(--ps-action)}.ps-summary-item span{font-size:13px;font-weight:500}.ps-summary-item strong{font-size:25px;line-height:1.25}.ps-primary-cell strong{font-size:14px}.ps-primary-cell small{color:var(--ps-secondary);font-size:12px}.ps-toolbar{flex-wrap:wrap;justify-content:flex-start}.ps-toolbar .ps-search{flex:245px;width:min(410px,100%);min-width:0;max-width:410px}.ps-table tbody tr:focus-visible{outline-offset:-2px}.ps-table th:last-child,.ps-table td:last-child{text-align:right;white-space:nowrap}.ps-row-actions{white-space:nowrap;justify-content:flex-end;align-items:center;gap:6px;display:inline-flex;position:relative}.ps-row-action-btn{border:1px solid var(--ps-border);min-width:0;min-height:28px;color:var(--ps-text);background:var(--ps-surface);font:inherit;white-space:nowrap;cursor:pointer;border-radius:6px;justify-content:center;align-items:center;gap:4px;padding:0 9px;font-size:12px;font-weight:500;line-height:1;transition:background-color .15s,border-color .15s,color .15s;display:inline-flex}.ps-row-action-btn:hover:not(:disabled){background:var(--ps-subtle);color:var(--ps-action);border-color:#2457d659}.ps-row-action-btn:focus-visible{outline:2px solid var(--ps-focus);outline-offset:2px}.ps-row-action-btn:disabled{opacity:.45;cursor:not-allowed}.ps-row-action-btn--primary{color:var(--ps-action);background:var(--ps-selection);border-color:#2554ce4d}.ps-row-action-btn--danger{color:var(--ps-danger);background:var(--ps-danger-bg);border-color:#b6362e3d}.ps-row-action-btn--danger:hover:not(:disabled){color:var(--ps-danger);background:#b6362e24;border-color:#b6362e73}.ps-row-action-btn--icon{min-width:28px;padding:0 6px}.ps-row-actions-more{display:inline-flex;position:relative}.ps-row-actions-menu{z-index:160;background:var(--ps-surface);border:1px solid #17191c1f;border-radius:8px;gap:2px;min-width:132px;padding:4px;display:grid;position:absolute;top:calc(100% + 4px);right:0;box-shadow:0 10px 28px #17191c24}.ps-row-actions-item{width:100%;min-width:0;min-height:30px;color:var(--ps-text);font:inherit;text-align:left;white-space:nowrap;cursor:pointer;background:0 0;border:0;border-radius:6px;align-items:center;padding:0 10px;font-size:12px;font-weight:500;display:flex}.ps-row-actions-item:hover:not(:disabled){background:var(--ps-subtle);color:var(--ps-action)}.ps-row-actions-item:disabled{opacity:.45;cursor:not-allowed}.ps-row-actions-item--danger{color:var(--ps-danger)}.ps-row-actions-item--danger:hover:not(:disabled){background:var(--ps-danger-bg);color:var(--ps-danger)}.praxis-inspector-pane.ps-inspector{top:var(--praxis-topbar-height,0px);z-index:65;width:clamp(340px,var(--praxis-inspector-width,460px),min(720px,94vw));overflow-wrap:anywhere;border-left:1px solid var(--ps-border);background:var(--ps-surface);flex-direction:column;display:flex;position:fixed;bottom:0;right:0;overflow:hidden;box-shadow:-8px 0 28px #17191c1a}.praxis-inspector-pane.ps-inspector .praxis-inspector-resizer{z-index:2;cursor:col-resize;background:0 0;width:6px;transition:background-color .15s;position:absolute;top:0;bottom:0;left:0}.praxis-inspector-pane.ps-inspector .praxis-inspector-resizer:hover,.praxis-inspector-pane.ps-inspector .praxis-inspector-resizer[data-resizing=true]{background:#2554ce40}.ps-collapse-btn{border:1px solid var(--ps-border);min-height:30px;color:var(--ps-secondary);background:var(--ps-surface);font:inherit;white-space:nowrap;cursor:pointer;border-radius:6px;flex:none;align-items:center;gap:5px;padding:0 10px;font-size:12px;font-weight:500;transition:background-color .15s,border-color .15s,color .15s;display:inline-flex}.ps-collapse-btn:hover{background:var(--ps-subtle);color:var(--ps-action);border-color:#2457d659}.ps-collapse-btn:focus-visible{outline:2px solid var(--ps-focus);outline-offset:2px}', Ep = "praxis-secret-module-v0.2.8";
let Yd = 0;
function w1(n, i, r) {
  if (!(n instanceof HTMLElement)) throw new TypeError("Praxis Secret mount container is invalid");
  if (zw(i), !i.hasCapability(Mw[r])) throw new TypeError("Praxis Secret capability is missing");
  KN(), Yd += 1;
  const a = Dw.createRoot(n);
  a.render(/* @__PURE__ */ E.jsx(zN, { host: i, scope: r }));
  let s = !0;
  return { unmount() {
    var f;
    s && (s = !1, a.unmount(), Yd -= 1, Yd === 0 && ((f = document.querySelector(`style[data-praxis-module="${Ep}"]`)) == null || f.remove()));
  } };
}
function XN(n, i) {
  return w1(n, i, "own");
}
function kN(n, i) {
  return w1(n, i, "tenant");
}
function KN() {
  if (document.querySelector(`style[data-praxis-module="${Ep}"]`)) return;
  const n = document.createElement("style");
  n.dataset.praxisModule = Ep, n.textContent = YN, document.head.append(n);
}
var X0;
(X0 = window.__PRAXIS_CONSOLE_SOURCE_MODULE_REGISTRY_V1__) == null || X0.register({ moduleKey: "praxis-secret", ownerService: "praxis-secret", version: "0.2.8", exports: { mountPraxisSecretOwnModule: XN, mountPraxisSecretTenantModule: kN } });
export {
  XN as mountPraxisSecretOwnModule,
  kN as mountPraxisSecretTenantModule
};
