var Ly = (n) => {
  throw TypeError(n);
};
var Vy = (n, i, r) => i.has(n) || Ly("Cannot " + r);
var xt = (n, i, r) => (Vy(n, i, "read from private field"), r ? r.call(n) : i.get(n)), Uy = (n, i, r) => i.has(n) ? Ly("Cannot add the same private member more than once") : i instanceof WeakSet ? i.add(n) : i.set(n, r), gd = (n, i, r, a) => (Vy(n, i, "write to private field"), a ? a.call(n, r) : i.set(n, r), r);
function S_(n, i) {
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
function F0(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n;
}
var pd = { exports: {} }, Qr = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var $y;
function x_() {
  if ($y) return Qr;
  $y = 1;
  var n = Symbol.for("react.transitional.element"), i = Symbol.for("react.fragment");
  function r(a, s, f) {
    var d = null;
    if (f !== void 0 && (d = "" + f), s.key !== void 0 && (d = "" + s.key), "key" in s) {
      f = {};
      for (var g in s)
        g !== "key" && (f[g] = s[g]);
    } else f = s;
    return s = f.ref, {
      $$typeof: n,
      type: a,
      key: d,
      ref: s !== void 0 ? s : null,
      props: f
    };
  }
  return Qr.Fragment = i, Qr.jsx = r, Qr.jsxs = r, Qr;
}
var By;
function b_() {
  return By || (By = 1, pd.exports = x_()), pd.exports;
}
var E = b_(), md = { exports: {} }, Kr = {}, vd = { exports: {} }, hd = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Py;
function C_() {
  return Py || (Py = 1, (function(n) {
    function i(Y, te) {
      var Q = Y.length;
      Y.push(te);
      e: for (; 0 < Q; ) {
        var ce = Q - 1 >>> 1, ne = Y[ce];
        if (0 < s(ne, te))
          Y[ce] = te, Y[Q] = ne, Q = ce;
        else break e;
      }
    }
    function r(Y) {
      return Y.length === 0 ? null : Y[0];
    }
    function a(Y) {
      if (Y.length === 0) return null;
      var te = Y[0], Q = Y.pop();
      if (Q !== te) {
        Y[0] = Q;
        e: for (var ce = 0, ne = Y.length, Se = ne >>> 1; ce < Se; ) {
          var He = 2 * (ce + 1) - 1, Fe = Y[He], D = He + 1, X = Y[D];
          if (0 > s(Fe, Q))
            D < ne && 0 > s(X, Fe) ? (Y[ce] = X, Y[D] = Q, ce = D) : (Y[ce] = Fe, Y[He] = Q, ce = He);
          else if (D < ne && 0 > s(X, Q))
            Y[ce] = X, Y[D] = Q, ce = D;
          else break e;
        }
      }
      return te;
    }
    function s(Y, te) {
      var Q = Y.sortIndex - te.sortIndex;
      return Q !== 0 ? Q : Y.id - te.id;
    }
    if (n.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var f = performance;
      n.unstable_now = function() {
        return f.now();
      };
    } else {
      var d = Date, g = d.now();
      n.unstable_now = function() {
        return d.now() - g;
      };
    }
    var m = [], y = [], x = 1, h = null, S = 3, C = !1, _ = !1, R = !1, w = !1, O = typeof setTimeout == "function" ? setTimeout : null, B = typeof clearTimeout == "function" ? clearTimeout : null, L = typeof setImmediate < "u" ? setImmediate : null;
    function M(Y) {
      for (var te = r(y); te !== null; ) {
        if (te.callback === null) a(y);
        else if (te.startTime <= Y)
          a(y), te.sortIndex = te.expirationTime, i(m, te);
        else break;
        te = r(y);
      }
    }
    function z(Y) {
      if (R = !1, M(Y), !_)
        if (r(m) !== null)
          _ = !0, $ || ($ = !0, oe());
        else {
          var te = r(y);
          te !== null && de(z, te.startTime - Y);
        }
    }
    var $ = !1, V = -1, F = 5, K = -1;
    function W() {
      return w ? !0 : !(n.unstable_now() - K < F);
    }
    function se() {
      if (w = !1, $) {
        var Y = n.unstable_now();
        K = Y;
        var te = !0;
        try {
          e: {
            _ = !1, R && (R = !1, B(V), V = -1), C = !0;
            var Q = S;
            try {
              t: {
                for (M(Y), h = r(m); h !== null && !(h.expirationTime > Y && W()); ) {
                  var ce = h.callback;
                  if (typeof ce == "function") {
                    h.callback = null, S = h.priorityLevel;
                    var ne = ce(
                      h.expirationTime <= Y
                    );
                    if (Y = n.unstable_now(), typeof ne == "function") {
                      h.callback = ne, M(Y), te = !0;
                      break t;
                    }
                    h === r(m) && a(m), M(Y);
                  } else a(m);
                  h = r(m);
                }
                if (h !== null) te = !0;
                else {
                  var Se = r(y);
                  Se !== null && de(
                    z,
                    Se.startTime - Y
                  ), te = !1;
                }
              }
              break e;
            } finally {
              h = null, S = Q, C = !1;
            }
            te = void 0;
          }
        } finally {
          te ? oe() : $ = !1;
        }
      }
    }
    var oe;
    if (typeof L == "function")
      oe = function() {
        L(se);
      };
    else if (typeof MessageChannel < "u") {
      var Z = new MessageChannel(), le = Z.port2;
      Z.port1.onmessage = se, oe = function() {
        le.postMessage(null);
      };
    } else
      oe = function() {
        O(se, 0);
      };
    function de(Y, te) {
      V = O(function() {
        Y(n.unstable_now());
      }, te);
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
          var te = 3;
          break;
        default:
          te = S;
      }
      var Q = S;
      S = te;
      try {
        return Y();
      } finally {
        S = Q;
      }
    }, n.unstable_requestPaint = function() {
      w = !0;
    }, n.unstable_runWithPriority = function(Y, te) {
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
      var Q = S;
      S = Y;
      try {
        return te();
      } finally {
        S = Q;
      }
    }, n.unstable_scheduleCallback = function(Y, te, Q) {
      var ce = n.unstable_now();
      switch (typeof Q == "object" && Q !== null ? (Q = Q.delay, Q = typeof Q == "number" && 0 < Q ? ce + Q : ce) : Q = ce, Y) {
        case 1:
          var ne = -1;
          break;
        case 2:
          ne = 250;
          break;
        case 5:
          ne = 1073741823;
          break;
        case 4:
          ne = 1e4;
          break;
        default:
          ne = 5e3;
      }
      return ne = Q + ne, Y = {
        id: x++,
        callback: te,
        priorityLevel: Y,
        startTime: Q,
        expirationTime: ne,
        sortIndex: -1
      }, Q > ce ? (Y.sortIndex = Q, i(y, Y), r(m) === null && Y === r(y) && (R ? (B(V), V = -1) : R = !0, de(z, Q - ce))) : (Y.sortIndex = ne, i(m, Y), _ || C || (_ = !0, $ || ($ = !0, oe()))), Y;
    }, n.unstable_shouldYield = W, n.unstable_wrapCallback = function(Y) {
      var te = S;
      return function() {
        var Q = S;
        S = te;
        try {
          return Y.apply(this, arguments);
        } finally {
          S = Q;
        }
      };
    };
  })(hd)), hd;
}
var Gy;
function E_() {
  return Gy || (Gy = 1, vd.exports = C_()), vd.exports;
}
var yd = { exports: {} }, he = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Iy;
function __() {
  if (Iy) return he;
  Iy = 1;
  var n = Symbol.for("react.transitional.element"), i = Symbol.for("react.portal"), r = Symbol.for("react.fragment"), a = Symbol.for("react.strict_mode"), s = Symbol.for("react.profiler"), f = Symbol.for("react.consumer"), d = Symbol.for("react.context"), g = Symbol.for("react.forward_ref"), m = Symbol.for("react.suspense"), y = Symbol.for("react.memo"), x = Symbol.for("react.lazy"), h = Symbol.for("react.activity"), S = Symbol.for("react.view_transition"), C = Symbol.iterator;
  function _(D) {
    return D === null || typeof D != "object" ? null : (D = C && D[C] || D["@@iterator"], typeof D == "function" ? D : null);
  }
  var R = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, w = Object.assign, O = {};
  function B(D, X, ie) {
    this.props = D, this.context = X, this.refs = O, this.updater = ie || R;
  }
  B.prototype.isReactComponent = {}, B.prototype.setState = function(D, X) {
    if (typeof D != "object" && typeof D != "function" && D != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, D, X, "setState");
  }, B.prototype.forceUpdate = function(D) {
    this.updater.enqueueForceUpdate(this, D, "forceUpdate");
  };
  function L() {
  }
  L.prototype = B.prototype;
  function M(D, X, ie) {
    this.props = D, this.context = X, this.refs = O, this.updater = ie || R;
  }
  var z = M.prototype = new L();
  z.constructor = M, w(z, B.prototype), z.isPureReactComponent = !0;
  var $ = Array.isArray;
  function V() {
  }
  var F = { H: null, A: null, T: null, S: null }, K = Object.prototype.hasOwnProperty;
  function W(D, X, ie) {
    var re = ie.ref;
    return {
      $$typeof: n,
      type: D,
      key: X,
      ref: re !== void 0 ? re : null,
      props: ie
    };
  }
  function se(D, X) {
    return W(D.type, X, D.props);
  }
  function oe(D) {
    return typeof D == "object" && D !== null && D.$$typeof === n;
  }
  function Z(D) {
    var X = { "=": "=0", ":": "=2" };
    return "$" + D.replace(/[=:]/g, function(ie) {
      return X[ie];
    });
  }
  var le = /\/+/g;
  function de(D, X) {
    return typeof D == "object" && D !== null && D.key != null ? Z("" + D.key) : X.toString(36);
  }
  function Y(D) {
    switch (D.status) {
      case "fulfilled":
        return D.value;
      case "rejected":
        throw D.reason;
      default:
        switch (typeof D.status == "string" ? D.then(V, V) : (D.status = "pending", D.then(
          function(X) {
            D.status === "pending" && (D.status = "fulfilled", D.value = X);
          },
          function(X) {
            D.status === "pending" && (D.status = "rejected", D.reason = X);
          }
        )), D.status) {
          case "fulfilled":
            return D.value;
          case "rejected":
            throw D.reason;
        }
    }
    throw D;
  }
  function te(D, X, ie, re, xe) {
    var be = typeof D;
    (be === "undefined" || be === "boolean") && (D = null);
    var ee = !1;
    if (D === null) ee = !0;
    else
      switch (be) {
        case "bigint":
        case "string":
        case "number":
          ee = !0;
          break;
        case "object":
          switch (D.$$typeof) {
            case n:
            case i:
              ee = !0;
              break;
            case x:
              return ee = D._init, te(
                ee(D._payload),
                X,
                ie,
                re,
                xe
              );
          }
      }
    if (ee)
      return xe = xe(D), ee = re === "" ? "." + de(D, 0) : re, $(xe) ? (ie = "", ee != null && (ie = ee.replace(le, "$&/") + "/"), te(xe, X, ie, "", function(ye) {
        return ye;
      })) : xe != null && (oe(xe) && (xe = se(
        xe,
        ie + (xe.key == null || D && D.key === xe.key ? "" : ("" + xe.key).replace(
          le,
          "$&/"
        ) + "/") + ee
      )), X.push(xe)), 1;
    ee = 0;
    var k = re === "" ? "." : re + ":";
    if ($(D))
      for (var ae = 0; ae < D.length; ae++)
        re = D[ae], be = k + de(re, ae), ee += te(
          re,
          X,
          ie,
          be,
          xe
        );
    else if (ae = _(D), typeof ae == "function")
      for (D = ae.call(D), ae = 0; !(re = D.next()).done; )
        re = re.value, be = k + de(re, ae++), ee += te(
          re,
          X,
          ie,
          be,
          xe
        );
    else if (be === "object") {
      if (typeof D.then == "function")
        return te(
          Y(D),
          X,
          ie,
          re,
          xe
        );
      throw X = String(D), Error(
        "Objects are not valid as a React child (found: " + (X === "[object Object]" ? "object with keys {" + Object.keys(D).join(", ") + "}" : X) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return ee;
  }
  function Q(D, X, ie) {
    if (D == null) return D;
    var re = [], xe = 0;
    return te(D, re, "", "", function(be) {
      return X.call(ie, be, xe++);
    }), re;
  }
  function ce(D) {
    if (D._status === -1) {
      var X = D._result, ie = X();
      ie.then(
        function(re) {
          (D._status === 0 || D._status === -1) && (D._status = 1, D._result = re, ie.status === void 0 && (ie.status = "fulfilled", ie.value = re));
        },
        function(re) {
          (D._status === 0 || D._status === -1) && (D._status = 2, D._result = re, ie.status === void 0 && (ie.status = "rejected", ie.reason = re));
        }
      ), D._status === -1 && (D._status = 0, D._result = ie);
    }
    if (D._status === 1) return D._result.default;
    throw D._result;
  }
  var ne = typeof reportError == "function" ? reportError : function(D) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var X = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof D == "object" && D !== null && typeof D.message == "string" ? String(D.message) : String(D),
        error: D
      });
      if (!window.dispatchEvent(X)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", D);
      return;
    }
    console.error(D);
  };
  function Se(D) {
    var X = F.T, ie = {};
    ie.types = X !== null ? X.types : null, F.T = ie;
    try {
      var re = D(), xe = F.S;
      xe !== null && xe(ie, re), typeof re == "object" && re !== null && typeof re.then == "function" && re.then(V, ne);
    } catch (be) {
      ne(be);
    } finally {
      X !== null && ie.types !== null && (X.types = ie.types), F.T = X;
    }
  }
  function He(D) {
    var X = F.T;
    if (X !== null) {
      var ie = X.types;
      ie === null ? X.types = [D] : ie.indexOf(D) === -1 && ie.push(D);
    } else Se(He.bind(null, D));
  }
  var Fe = {
    map: Q,
    forEach: function(D, X, ie) {
      Q(
        D,
        function() {
          X.apply(this, arguments);
        },
        ie
      );
    },
    count: function(D) {
      var X = 0;
      return Q(D, function() {
        X++;
      }), X;
    },
    toArray: function(D) {
      return Q(D, function(X) {
        return X;
      }) || [];
    },
    only: function(D) {
      if (!oe(D))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return D;
    }
  };
  return he.Activity = h, he.Children = Fe, he.Component = B, he.Fragment = r, he.Profiler = s, he.PureComponent = M, he.StrictMode = a, he.Suspense = m, he.ViewTransition = S, he.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = F, he.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(D) {
      return F.H.useMemoCache(D);
    }
  }, he.addTransitionType = He, he.cache = function(D) {
    return function() {
      return D.apply(null, arguments);
    };
  }, he.cacheSignal = function() {
    return null;
  }, he.cloneElement = function(D, X, ie) {
    if (D == null)
      throw Error(
        "The argument must be a React element, but you passed " + D + "."
      );
    var re = w({}, D.props), xe = D.key;
    if (X != null)
      for (be in X.key !== void 0 && (xe = "" + X.key), X)
        !K.call(X, be) || be === "key" || be === "__self" || be === "__source" || be === "ref" && X.ref === void 0 || (re[be] = X[be]);
    var be = arguments.length - 2;
    if (be === 1) re.children = ie;
    else if (1 < be) {
      for (var ee = Array(be), k = 0; k < be; k++)
        ee[k] = arguments[k + 2];
      re.children = ee;
    }
    return W(D.type, xe, re);
  }, he.createContext = function(D) {
    return D = {
      $$typeof: d,
      _currentValue: D,
      _currentValue2: D,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, D.Provider = D, D.Consumer = {
      $$typeof: f,
      _context: D
    }, D;
  }, he.createElement = function(D, X, ie) {
    var re, xe = {}, be = null;
    if (X != null)
      for (re in X.key !== void 0 && (be = "" + X.key), X)
        K.call(X, re) && re !== "key" && re !== "__self" && re !== "__source" && (xe[re] = X[re]);
    var ee = arguments.length - 2;
    if (ee === 1) xe.children = ie;
    else if (1 < ee) {
      for (var k = Array(ee), ae = 0; ae < ee; ae++)
        k[ae] = arguments[ae + 2];
      xe.children = k;
    }
    if (D && D.defaultProps)
      for (re in ee = D.defaultProps, ee)
        xe[re] === void 0 && (xe[re] = ee[re]);
    return W(D, be, xe);
  }, he.createRef = function() {
    return { current: null };
  }, he.forwardRef = function(D) {
    return { $$typeof: g, render: D };
  }, he.isValidElement = oe, he.lazy = function(D) {
    return {
      $$typeof: x,
      _payload: { _status: -1, _result: D },
      _init: ce
    };
  }, he.memo = function(D, X) {
    return {
      $$typeof: y,
      type: D,
      compare: X === void 0 ? null : X
    };
  }, he.startTransition = Se, he.unstable_useCacheRefresh = function() {
    return F.H.useCacheRefresh();
  }, he.use = function(D) {
    return F.H.use(D);
  }, he.useActionState = function(D, X, ie) {
    return F.H.useActionState(D, X, ie);
  }, he.useCallback = function(D, X) {
    return F.H.useCallback(D, X);
  }, he.useContext = function(D) {
    return F.H.useContext(D);
  }, he.useDebugValue = function() {
  }, he.useDeferredValue = function(D, X) {
    return F.H.useDeferredValue(D, X);
  }, he.useEffect = function(D, X) {
    return F.H.useEffect(D, X);
  }, he.useEffectEvent = function(D) {
    return F.H.useEffectEvent(D);
  }, he.useId = function() {
    return F.H.useId();
  }, he.useImperativeHandle = function(D, X, ie) {
    return F.H.useImperativeHandle(D, X, ie);
  }, he.useInsertionEffect = function(D, X) {
    return F.H.useInsertionEffect(D, X);
  }, he.useLayoutEffect = function(D, X) {
    return F.H.useLayoutEffect(D, X);
  }, he.useMemo = function(D, X) {
    return F.H.useMemo(D, X);
  }, he.useOptimistic = function(D, X) {
    return F.H.useOptimistic(D, X);
  }, he.useReducer = function(D, X, ie) {
    return F.H.useReducer(D, X, ie);
  }, he.useRef = function(D) {
    return F.H.useRef(D);
  }, he.useState = function(D) {
    return F.H.useState(D);
  }, he.useSyncExternalStore = function(D, X, ie) {
    return F.H.useSyncExternalStore(
      D,
      X,
      ie
    );
  }, he.useTransition = function() {
    return F.H.useTransition();
  }, he.version = "19.3.1", he;
}
var qy;
function Cg() {
  return qy || (qy = 1, yd.exports = __()), yd.exports;
}
var Sd = { exports: {} }, bt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Fy;
function R_() {
  if (Fy) return bt;
  Fy = 1;
  var n = Cg();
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
  function g(x, h, S) {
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
    return g(x, h, null, S);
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
      var S = h.as, C = y(S, h.crossOrigin), _ = typeof h.integrity == "string" ? h.integrity : void 0, R = typeof h.fetchPriority == "string" ? h.fetchPriority : void 0;
      S === "style" ? a.d.S(
        x,
        typeof h.precedence == "string" ? h.precedence : void 0,
        {
          crossOrigin: C,
          integrity: _,
          fetchPriority: R
        }
      ) : S === "script" && a.d.X(x, {
        crossOrigin: C,
        integrity: _,
        fetchPriority: R,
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
var Yy;
function Y0() {
  if (Yy) return Sd.exports;
  Yy = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (i) {
        console.error(i);
      }
  }
  return n(), Sd.exports = R_(), Sd.exports;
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
var Xy;
function w_() {
  if (Xy) return Kr;
  Xy = 1;
  var n = E_(), i = Cg(), r = Y0();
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
  function g(e) {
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
        for (var p = !1, b = u.child; b; ) {
          if (b === l) {
            p = !0, l = u, o = c;
            break;
          }
          if (b === o) {
            p = !0, o = u, l = c;
            break;
          }
          b = b.sibling;
        }
        if (!p) {
          for (b = c.child; b; ) {
            if (b === l) {
              p = !0, l = c, o = u;
              break;
            }
            if (b === o) {
              p = !0, o = c, l = u;
              break;
            }
            b = b.sibling;
          }
          if (!p) throw Error(a(189));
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
  function _(e) {
    var t = [null, null], l = S(e);
    return l === null || R(
      t,
      e,
      l.child,
      { foundSelf: !1 }
    ), t;
  }
  function R(e, t, l, o) {
    for (; l !== null; ) {
      if (l === t) o.foundSelf = !0;
      else if (l.tag === 5 || l.tag === 27 || l.tag === 6) {
        if (o.foundSelf) return e[1] = l, !0;
        e[0] = l;
      } else if ((l.tag !== 22 || l.memoizedState === null) && R(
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
  function w(e) {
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
  var O = null, B = null;
  function L(e, t, l) {
    return e === l ? !0 : e === t ? (O = e, !0) : !1;
  }
  function M(e, t, l) {
    return e === l ? (B = e, !1) : e === t ? (B !== null && (O = e), !0) : !1;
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
  var V = Object.assign, F = Symbol.for("react.element"), K = Symbol.for("react.transitional.element"), W = Symbol.for("react.portal"), se = Symbol.for("react.fragment"), oe = Symbol.for("react.strict_mode"), Z = Symbol.for("react.profiler"), le = Symbol.for("react.consumer"), de = Symbol.for("react.context"), Y = Symbol.for("react.forward_ref"), te = Symbol.for("react.suspense"), Q = Symbol.for("react.suspense_list"), ce = Symbol.for("react.memo"), ne = Symbol.for("react.lazy"), Se = Symbol.for("react.activity"), He = Symbol.for("react.legacy_hidden"), Fe = Symbol.for("react.memo_cache_sentinel"), D = Symbol.for("react.view_transition"), X = Symbol.for("react.recoverable"), ie = Symbol.iterator;
  function re(e) {
    return e === null || typeof e != "object" ? null : (e = ie && e[ie] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var xe = Symbol.for("react.client.reference");
  function be(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === xe ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case se:
        return "Fragment";
      case Z:
        return "Profiler";
      case oe:
        return "StrictMode";
      case te:
        return "Suspense";
      case Q:
        return "SuspenseList";
      case Se:
        return "Activity";
      case D:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case W:
          return "Portal";
        case de:
          return e.displayName || "Context";
        case le:
          return (e._context.displayName || "Context") + ".Consumer";
        case Y:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case ce:
          return t = e.displayName || null, t !== null ? t : be(e.type) || "Memo";
        case ne:
          t = e._payload, e = e._init;
          try {
            return be(e(t));
          } catch {
          }
      }
    return null;
  }
  var ee = Array.isArray, k = i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ae = r.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ye = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Re = [], Oe = -1;
  function st(e) {
    return { current: e };
  }
  function Ye(e) {
    0 > Oe || (e.current = Re[Oe], Re[Oe] = null, Oe--);
  }
  function Me(e, t) {
    Oe++, Re[Oe] = e.current, e.current = t;
  }
  var Jt = st(null), vi = st(null), Rn = st(null), Jn = st(null);
  function aa(e, t) {
    switch (Me(Rn, t), Me(vi, e), Me(Jt, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Fh(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = Fh(t), e = Yh(t, e);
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
    Ye(Jt), Me(Jt, e);
  }
  function ki() {
    Ye(Jt), Ye(vi), Ye(Rn);
  }
  function Ms(e) {
    var t = e.memoizedState;
    t !== null && ($o._currentValue = t.memoizedState, Me(Jn, e)), t = Jt.current;
    var l = Yh(t, e.type);
    t !== l && (Me(vi, e), Me(Jt, l));
  }
  function ua(e) {
    vi.current === e && (Ye(Jt), Ye(vi)), Jn.current === e && (Ye(Jn), $o._currentValue = ye);
  }
  var zs, dp;
  function Dl(e) {
    if (zs === void 0)
      try {
        throw Error();
      } catch (l) {
        var t = l.stack.trim().match(/\n( *(at )?)/);
        zs = t && t[1] || "", dp = -1 < l.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < l.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + zs + e + dp;
  }
  var js = !1;
  function Hs(e, t) {
    if (!e || js) return "";
    js = !0;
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
                } catch (J) {
                  var N = J;
                }
                Reflect.construct(e, [], q);
              } else {
                try {
                  q.call();
                } catch (J) {
                  N = J;
                }
                q = !1;
                try {
                  var P = Object.getOwnPropertyDescriptor(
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
                  q && (P !== void 0 ? Object.defineProperty(e.prototype, "props", P) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (J) {
                N = J;
              }
              (q = e()) && typeof q.catch == "function" && q.catch(function() {
              });
            }
          } catch (J) {
            if (J && N && typeof J.stack == "string")
              return [J.stack, N.stack];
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
      var c = o.DetermineComponentFrameRoot(), p = c[0], b = c[1];
      if (p && b) {
        var T = p.split(`
`), H = b.split(`
`);
        for (u = o = 0; o < T.length && !T[o].includes("DetermineComponentFrameRoot"); )
          o++;
        for (; u < H.length && !H[u].includes(
          "DetermineComponentFrameRoot"
        ); )
          u++;
        if (o === T.length || u === H.length)
          for (o = T.length - 1, u = H.length - 1; 1 <= o && 0 <= u && T[o] !== H[u]; )
            u--;
        for (; 1 <= o && 0 <= u; o--, u--)
          if (T[o] !== H[u]) {
            if (o !== 1 || u !== 1)
              do
                if (o--, u--, 0 > u || T[o] !== H[u]) {
                  var G = `
` + T[o].replace(" at new ", " at ");
                  return e.displayName && G.includes("<anonymous>") && (G = G.replace("<anonymous>", e.displayName)), G;
                }
              while (1 <= o && 0 <= u);
            break;
          }
      }
    } finally {
      js = !1, Error.prepareStackTrace = l;
    }
    return (l = e ? e.displayName || e.name : "") ? Dl(l) : "";
  }
  function E1(e, t) {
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
  function gp(e) {
    try {
      var t = "", l = null;
      do
        t += E1(e, l), l = e, e = e.return;
      while (e);
      return t;
    } catch (o) {
      return `
Error generating stack: ` + o.message + `
` + o.stack;
    }
  }
  var Ls = Object.prototype.hasOwnProperty, Vs = n.unstable_scheduleCallback, Us = n.unstable_cancelCallback, _1 = n.unstable_shouldYield, R1 = n.unstable_requestPaint, Ut = n.unstable_now, w1 = n.unstable_getCurrentPriorityLevel, pp = n.unstable_ImmediatePriority, mp = n.unstable_UserBlockingPriority, sa = n.unstable_NormalPriority, T1 = n.unstable_LowPriority, vp = n.unstable_IdlePriority, O1 = n.log, A1 = n.unstable_setDisableYieldValue, nr = null, $t = null;
  function Nl(e) {
    if (typeof O1 == "function" && A1(e), $t && typeof $t.setStrictMode == "function")
      try {
        $t.setStrictMode(nr, e);
      } catch {
      }
  }
  var Bt = Math.clz32 ? Math.clz32 : M1, D1 = Math.log, N1 = Math.LN2;
  function M1(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (D1(e) / N1 | 0) | 0;
  }
  var ca = 256, fa = 262144, da = 4194304;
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
    var u = 0, c = e.suspendedLanes, p = e.pingedLanes;
    e = e.warmLanes;
    var b = o & 134217727;
    return b !== 0 ? (o = b & ~c, o !== 0 ? u = hi(o) : (p &= b, p !== 0 ? u = hi(p) : l || (l = b & ~e, l !== 0 && (u = hi(l))))) : (b = o & ~c, b !== 0 ? u = hi(b) : p !== 0 ? u = hi(p) : l || (l = o & ~e, l !== 0 && (u = hi(l)))), u === 0 ? 0 : t !== 0 && t !== u && (t & c) === 0 && (c = u & -u, l = t & -t, c >= l || c === 32 && (l & 4194048) !== 0) ? t : u;
  }
  function lr(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function hp(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var l = e.entangledLanes;
    if (l !== 0)
      for (e = e.entanglements, l &= t; 0 < l; ) {
        var o = 31 - Bt(l), u = 1 << o;
        t |= e[o], l &= ~u;
      }
    return t;
  }
  function z1(e, t) {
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
  function yp() {
    var e = da;
    return da <<= 1, (da & 62914560) === 0 && (da = 4194304), e;
  }
  function $s(e) {
    for (var t = [], l = 0; 31 > l; l++) t.push(e);
    return t;
  }
  function ir(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function j1(e, t, l, o, u, c) {
    var p = e.pendingLanes;
    e.pendingLanes = l, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= l, e.entangledLanes &= l, e.errorRecoveryDisabledLanes &= l, e.shellSuspendCounter = 0;
    var b = e.entanglements, T = e.expirationTimes, H = e.hiddenUpdates;
    for (l = p & ~l; 0 < l; ) {
      var G = 31 - Bt(l), q = 1 << G;
      b[G] = 0, T[G] = -1;
      var N = H[G];
      if (N !== null)
        for (H[G] = null, G = 0; G < N.length; G++) {
          var P = N[G];
          P !== null && (P.lane &= -536870913);
        }
      l &= ~q;
    }
    o !== 0 && Sp(e, o, 0), c !== 0 && u === 0 && e.tag !== 0 && (e.suspendedLanes |= c & ~(p & ~t));
  }
  function Sp(e, t, l) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var o = 31 - Bt(t);
    e.entangledLanes |= t, e.entanglements[o] = e.entanglements[o] | 1073741824 | l & 261930;
  }
  function xp(e, t) {
    var l = e.entangledLanes |= t;
    for (e = e.entanglements; l; ) {
      var o = 31 - Bt(l), u = 1 << o;
      u & t | e[o] & t && (e[o] |= t), l &= ~u;
    }
  }
  function bp(e, t) {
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
  function Ps(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Cp() {
    var e = ae.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Ay(e.type));
  }
  function Ep(e, t) {
    var l = ae.p;
    try {
      return ae.p = e, t();
    } finally {
      ae.p = l;
    }
  }
  var Wn = Math.random().toString(36).slice(2), pt = "__reactFiber$" + Wn, At = "__reactProps$" + Wn, Ji = "__reactContainer$" + Wn, _p = "__reactEvents$" + Wn, H1 = "__reactListeners$" + Wn, L1 = "__reactHandles$" + Wn, Rp = "__reactResources$" + Wn, or = "__reactMarker$" + Wn, pa = "__reactLoad$" + Wn;
  function ma(e) {
    delete e[pt], delete e[At], delete e[H1], delete e[L1];
  }
  function yi(e) {
    var t;
    if (t = e[pt]) return t;
    for (var l = e.parentNode; l; ) {
      if (t = l[Ji] || l[pt]) {
        if (l = t.alternate, t.child !== null || l !== null && l.child !== null)
          for (e = sy(e); e !== null; ) {
            if (l = e[pt]) return l;
            e = sy(e);
          }
        return t;
      }
      e = l, l = e.parentNode;
    }
    return null;
  }
  function Wi(e) {
    if (e = e[pt] || e[Ji]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function rr(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(a(33));
  }
  function eo(e) {
    var t = e[Rp];
    return t || (t = e[Rp] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function ct(e) {
    e[or] = !0;
  }
  function wp(e) {
    e[pa] = void 0;
  }
  var Tp = /* @__PURE__ */ new Set(), Op = {};
  function Si(e, t) {
    to(e, t), to(e + "Capture", t);
  }
  function to(e, t) {
    for (Op[e] = t, e = 0; e < t.length; e++)
      Tp.add(t[e]);
  }
  var V1 = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Ap = {}, Dp = {};
  function U1(e) {
    return Ls.call(Dp, e) ? !0 : Ls.call(Ap, e) ? !1 : V1.test(e) ? Dp[e] = !0 : (Ap[e] = !0, !1);
  }
  var ze = !1;
  function Np() {
    var e = ze;
    return ze = !1, e;
  }
  function va(e, t, l) {
    if (U1(t))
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
  function ha(e, t, l) {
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
  function el(e, t, l, o) {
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
  function Pt(e) {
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
  function Mp(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function $1(e, t, l) {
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
        set: function(p) {
          l = "" + p, c.call(this, p);
        }
      }), Object.defineProperty(e, t, {
        enumerable: o.enumerable
      }), {
        getValue: function() {
          return l;
        },
        setValue: function(p) {
          l = "" + p;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function Gs(e) {
    if (!e._valueTracker) {
      var t = Mp(e) ? "checked" : "value";
      e._valueTracker = $1(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function zp(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var l = t.getValue(), o = "";
    return e && (o = Mp(e) ? e.checked ? "true" : "false" : e.value), e = o, e !== l ? (t.setValue(e), !0) : !1;
  }
  var B1 = /[\n"\\]/g;
  function Wt(e) {
    return e.replace(
      B1,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Is(e, t, l, o, u, c, p, b) {
    e.name = "", p != null && typeof p != "function" && typeof p != "symbol" && typeof p != "boolean" ? e.type = p : e.removeAttribute("type"), t != null ? p === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Pt(t)) : e.value !== "" + Pt(t) && (e.value = "" + Pt(t)) : p !== "submit" && p !== "reset" || e.removeAttribute("value"), t != null ? p === "number" && e.value == t ? qs(e, Pt(e.value)) : qs(e, Pt(t)) : l != null ? qs(e, Pt(l)) : o != null && e.removeAttribute("value"), u == null && c != null && (e.defaultChecked = !!c), u != null && (e.checked = u && typeof u != "function" && typeof u != "symbol"), b != null && typeof b != "function" && typeof b != "symbol" && typeof b != "boolean" ? e.name = "" + Pt(b) : e.removeAttribute("name");
  }
  function jp(e, t, l, o, u, c, p, b) {
    if (c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (e.type = c), t != null || l != null) {
      if (!(c !== "submit" && c !== "reset" || t != null)) {
        Gs(e);
        return;
      }
      l = l != null ? "" + Pt(l) : "", t = t != null ? "" + Pt(t) : l, b || t === e.value || (e.value = t), e.defaultValue = t;
    }
    o = o ?? u, o = typeof o != "function" && typeof o != "symbol" && !!o, e.checked = b ? e.checked : !!o, e.defaultChecked = !!o, p != null && typeof p != "function" && typeof p != "symbol" && typeof p != "boolean" && (e.name = p), Gs(e);
  }
  function qs(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function no(e, t, l, o) {
    if (e = e.options, t) {
      t = {};
      for (var u = 0; u < l.length; u++)
        t["$" + l[u]] = !0;
      for (l = 0; l < e.length; l++)
        u = t.hasOwnProperty("$" + e[l].value), e[l].selected !== u && (e[l].selected = u), u && o && (e[l].defaultSelected = !0);
    } else {
      for (l = "" + Pt(l), t = null, u = 0; u < e.length; u++) {
        if (e[u].value === l) {
          e[u].selected = !0, o && (e[u].defaultSelected = !0);
          return;
        }
        t !== null || e[u].disabled || (t = e[u]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Hp(e, t, l) {
    if (t != null && (t = "" + Pt(t), t !== e.value && (e.value = t), l == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = l != null ? "" + Pt(l) : "";
  }
  function Lp(e, t, l, o) {
    if (t == null) {
      if (o != null) {
        if (l != null) throw Error(a(92));
        if (ee(o)) {
          if (1 < o.length) throw Error(a(93));
          o = o[0];
        }
        l = o;
      }
      l == null && (l = ""), t = l;
    }
    l = Pt(t), e.defaultValue = l, o = e.textContent, o === l && o !== "" && o !== null && (e.value = o), Gs(e);
  }
  function lo(e, t) {
    if (t) {
      var l = e.firstChild;
      if (l && l === e.lastChild && l.nodeType === 3) {
        l.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var P1 = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Vp(e, t, l) {
    var o = t.indexOf("--") === 0;
    l == null || typeof l == "boolean" || l === "" ? o ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : o ? e.setProperty(t, l) : typeof l != "number" || l === 0 || P1.has(t) ? t === "float" ? e.cssFloat = l : e[t] = ("" + l).trim() : e[t] = l + "px";
  }
  function Up(e, t, l) {
    if (t != null && typeof t != "object")
      throw Error(a(62));
    if (e = e.style, l != null) {
      for (var o in l)
        !l.hasOwnProperty(o) || t != null && t.hasOwnProperty(o) || (o.indexOf("--") === 0 ? e.setProperty(o, "") : o === "float" ? e.cssFloat = "" : e[o] = "", ze = !0);
      for (var u in t)
        o = t[u], t.hasOwnProperty(u) && l[u] !== o && (Vp(e, u, o), ze = !0);
    } else
      for (var c in t)
        t.hasOwnProperty(c) && Vp(e, c, t[c]);
  }
  function Fs(e) {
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
  var G1 = /* @__PURE__ */ new Map([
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
  ]), I1 = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function ya(e) {
    return I1.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function wn() {
  }
  var Ys = null;
  function Xs(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var io = null, oo = null;
  function $p(e) {
    var t = Wi(e);
    if (t && (e = t.stateNode)) {
      var l = e[At] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (Is(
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
              'input[name="' + Wt(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < l.length; t++) {
              var o = l[t];
              if (o !== e && o.form === e.form) {
                var u = o[At] || null;
                if (!u) throw Error(a(90));
                Is(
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
              o = l[t], o.form === e.form && zp(o);
          }
          break e;
        case "textarea":
          Hp(e, l.value, l.defaultValue);
          break e;
        case "select":
          t = l.value, t != null && no(e, !!l.multiple, t, !1);
      }
    }
  }
  var Zs = !1;
  function Bp(e, t, l) {
    if (Zs) return e(t, l);
    Zs = !0;
    try {
      var o = e(t);
      return o;
    } finally {
      if (Zs = !1, (io !== null || oo !== null) && (yu(), io && (t = io, e = oo, oo = io = null, $p(t), e)))
        for (t = 0; t < e.length; t++) $p(e[t]);
    }
  }
  function ar(e, t) {
    var l = e.stateNode;
    if (l === null) return null;
    var o = l[At] || null;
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
  var tl = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Qs = !1;
  if (tl)
    try {
      var ur = {};
      Object.defineProperty(ur, "passive", {
        get: function() {
          Qs = !0;
        }
      }), window.addEventListener("test", ur, ur), window.removeEventListener("test", ur, ur);
    } catch {
      Qs = !1;
    }
  var Ml = null, Ks = null, Sa = null;
  function Pp() {
    if (Sa) return Sa;
    var e, t = Ks, l = t.length, o, u = "value" in Ml ? Ml.value : Ml.textContent, c = u.length;
    for (e = 0; e < l && t[e] === u[e]; e++) ;
    var p = l - e;
    for (o = 1; o <= p && t[l - o] === u[c - o]; o++) ;
    return Sa = u.slice(e, 1 < o ? 1 - o : void 0);
  }
  function xa(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function ba() {
    return !0;
  }
  function Gp() {
    return !1;
  }
  function _t(e) {
    function t(l, o, u, c, p) {
      this._reactName = l, this._targetInst = u, this.type = o, this.nativeEvent = c, this.target = p, this.currentTarget = null;
      for (var b in e)
        e.hasOwnProperty(b) && (l = e[b], this[b] = l ? l(c) : c[b]);
      return this.isDefaultPrevented = (c.defaultPrevented != null ? c.defaultPrevented : c.returnValue === !1) ? ba : Gp, this.isPropagationStopped = Gp, this;
    }
    return V(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var l = this.nativeEvent;
        l && (l.preventDefault ? l.preventDefault() : typeof l.returnValue != "unknown" && (l.returnValue = !1), this.isDefaultPrevented = ba);
      },
      stopPropagation: function() {
        var l = this.nativeEvent;
        l && (l.stopPropagation ? l.stopPropagation() : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0), this.isPropagationStopped = ba);
      },
      persist: function() {
      },
      isPersistent: ba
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
  }, Ca = _t(zl), sr = V({}, zl, { view: 0, detail: 0 }), q1 = _t(sr), ks, Js, cr, Ea = V({}, sr, {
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
    getModifierState: ec,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== cr && (cr && e.type === "mousemove" ? (ks = e.screenX - cr.screenX, Js = e.screenY - cr.screenY) : Js = ks = 0, cr = e), ks);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Js;
    }
  }), Ip = _t(Ea), F1 = V({}, Ea, { dataTransfer: 0 }), Y1 = _t(F1), X1 = V({}, sr, { relatedTarget: 0 }), Ws = _t(X1), Z1 = V({}, zl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Q1 = _t(Z1), K1 = V({}, zl, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), k1 = _t(K1), J1 = V({}, zl, { data: 0 }), qp = _t(J1), W1 = {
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
  }, eC = {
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
  }, tC = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function nC(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = tC[e]) ? !!t[e] : !1;
  }
  function ec() {
    return nC;
  }
  var lC = V({}, sr, {
    key: function(e) {
      if (e.key) {
        var t = W1[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = xa(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? eC[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: ec,
    charCode: function(e) {
      return e.type === "keypress" ? xa(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? xa(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), iC = _t(lC), oC = V({}, Ea, {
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
  }), Fp = _t(oC), rC = V({}, zl, { submitter: 0 }), aC = _t(rC), uC = V({}, sr, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: ec
  }), sC = _t(uC), cC = V({}, zl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), fC = _t(cC), dC = V({}, Ea, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), gC = _t(dC), pC = V({}, zl, {
    newState: 0,
    oldState: 0,
    source: 0
  }), mC = _t(pC), vC = [9, 13, 27, 32], tc = tl && "CompositionEvent" in window, fr = null;
  tl && "documentMode" in document && (fr = document.documentMode);
  var hC = tl && "TextEvent" in window && !fr, Yp = tl && (!tc || fr && 8 < fr && 11 >= fr), Xp = " ", Zp = !1;
  function Qp(e, t) {
    switch (e) {
      case "keyup":
        return vC.indexOf(t.keyCode) !== -1;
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
  function Kp(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var ro = !1;
  function yC(e, t) {
    switch (e) {
      case "compositionend":
        return Kp(t);
      case "keypress":
        return t.which !== 32 ? null : (Zp = !0, Xp);
      case "textInput":
        return e = t.data, e === Xp && Zp ? null : e;
      default:
        return null;
    }
  }
  function SC(e, t) {
    if (ro)
      return e === "compositionend" || !tc && Qp(e, t) ? (e = Pp(), Sa = Ks = Ml = null, ro = !1, e) : null;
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
        return Yp && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var xC = {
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
  function kp(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!xC[e.type] : t === "textarea";
  }
  function Jp(e, t, l, o) {
    io ? oo ? oo.push(o) : oo = [o] : io = o, t = _u(t, "onChange"), 0 < t.length && (l = new Ca(
      "onChange",
      "change",
      null,
      l,
      o
    ), e.push({ event: l, listeners: t }));
  }
  var dr = null, gr = null;
  function bC(e) {
    $h(e, 0);
  }
  function _a(e) {
    var t = rr(e);
    if (zp(t)) return e;
  }
  function Wp(e, t) {
    if (e === "change") return t;
  }
  var em = !1;
  if (tl) {
    var nc;
    if (tl) {
      var lc = "oninput" in document;
      if (!lc) {
        var tm = document.createElement("div");
        tm.setAttribute("oninput", "return;"), lc = typeof tm.oninput == "function";
      }
      nc = lc;
    } else nc = !1;
    em = nc && (!document.documentMode || 9 < document.documentMode);
  }
  function nm() {
    dr && (dr.detachEvent("onpropertychange", lm), gr = dr = null);
  }
  function lm(e) {
    if (e.propertyName === "value" && _a(gr)) {
      var t = [];
      Jp(
        t,
        gr,
        e,
        Xs(e)
      ), Bp(bC, t);
    }
  }
  function CC(e, t, l) {
    e === "focusin" ? (nm(), dr = t, gr = l, dr.attachEvent("onpropertychange", lm)) : e === "focusout" && nm();
  }
  function EC(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return _a(gr);
  }
  function _C(e, t) {
    if (e === "click") return _a(t);
  }
  function RC(e, t) {
    if (e === "input" || e === "change")
      return _a(t);
  }
  function wC(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Gt = typeof Object.is == "function" ? Object.is : wC;
  function pr(e, t) {
    if (Gt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var l = Object.keys(e), o = Object.keys(t);
    if (l.length !== o.length) return !1;
    for (o = 0; o < l.length; o++) {
      var u = l[o];
      if (!Ls.call(t, u) || !Gt(e[u], t[u]))
        return !1;
    }
    return !0;
  }
  function ic(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function im(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function om(e, t) {
    var l = im(e);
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
      l = im(l);
    }
  }
  function rm(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? rm(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function am(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = ic(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var l = typeof t.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) e = t.contentWindow;
      else break;
      t = ic(e.document);
    }
    return t;
  }
  function oc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var TC = tl && "documentMode" in document && 11 >= document.documentMode, ao = null, rc = null, mr = null, ac = !1;
  function um(e, t, l) {
    var o = l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    ac || ao == null || ao !== ic(o) || (o = ao, "selectionStart" in o && oc(o) ? o = { start: o.selectionStart, end: o.selectionEnd } : (o = (o.ownerDocument && o.ownerDocument.defaultView || window).getSelection(), o = {
      anchorNode: o.anchorNode,
      anchorOffset: o.anchorOffset,
      focusNode: o.focusNode,
      focusOffset: o.focusOffset
    }), mr && pr(mr, o) || (mr = o, o = _u(rc, "onSelect"), 0 < o.length && (t = new Ca(
      "onSelect",
      "select",
      null,
      t,
      l
    ), e.push({ event: t, listeners: o }), t.target = ao)));
  }
  function xi(e, t) {
    var l = {};
    return l[e.toLowerCase()] = t.toLowerCase(), l["Webkit" + e] = "webkit" + t, l["Moz" + e] = "moz" + t, l;
  }
  var uo = {
    animationend: xi("Animation", "AnimationEnd"),
    animationiteration: xi("Animation", "AnimationIteration"),
    animationstart: xi("Animation", "AnimationStart"),
    transitionrun: xi("Transition", "TransitionRun"),
    transitionstart: xi("Transition", "TransitionStart"),
    transitioncancel: xi("Transition", "TransitionCancel"),
    transitionend: xi("Transition", "TransitionEnd")
  }, uc = {}, sm = {};
  tl && (sm = document.createElement("div").style, "AnimationEvent" in window || (delete uo.animationend.animation, delete uo.animationiteration.animation, delete uo.animationstart.animation), "TransitionEvent" in window || delete uo.transitionend.transition);
  function bi(e) {
    if (uc[e]) return uc[e];
    if (!uo[e]) return e;
    var t = uo[e], l;
    for (l in t)
      if (t.hasOwnProperty(l) && l in sm)
        return uc[e] = t[l];
    return e;
  }
  var cm = bi("animationend"), fm = bi("animationiteration"), dm = bi("animationstart"), OC = bi("transitionrun"), AC = bi("transitionstart"), DC = bi("transitioncancel"), gm = bi("transitionend"), pm = /* @__PURE__ */ new Map(), sc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  sc.push("scrollEnd");
  function pn(e, t) {
    pm.set(e, t), Si(t, [e]);
  }
  var NC = 0;
  function nl(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = yn.identifierPrefix;
    var l = NC++;
    return e = "_" + e + "t_" + l.toString(32) + "_", t.autoName = e;
  }
  function mm(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, l = Ao;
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
  function ll(e, t) {
    return e = mm(e), t = mm(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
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
  }, en = [], so = 0, cc = 0;
  function wa() {
    for (var e = so, t = cc = so = 0; t < e; ) {
      var l = en[t];
      en[t++] = null;
      var o = en[t];
      en[t++] = null;
      var u = en[t];
      en[t++] = null;
      var c = en[t];
      if (en[t++] = null, o !== null && u !== null) {
        var p = o.pending;
        p === null ? u.next = u : (u.next = p.next, p.next = u), o.pending = u;
      }
      c !== 0 && vm(l, u, c);
    }
  }
  function Ta(e, t, l, o) {
    en[so++] = e, en[so++] = t, en[so++] = l, en[so++] = o, cc |= o, e.lanes |= o, e = e.alternate, e !== null && (e.lanes |= o);
  }
  function fc(e, t, l, o) {
    return Ta(e, t, l, o), Oa(e);
  }
  function Ci(e, t) {
    return Ta(e, null, null, t), Oa(e);
  }
  function vm(e, t, l) {
    e.lanes |= l;
    var o = e.alternate;
    o !== null && (o.lanes |= l);
    for (var u = !1, c = e.return; c !== null; )
      c.childLanes |= l, o = c.alternate, o !== null && (o.childLanes |= l), c.tag === 22 && (e = c.stateNode, e === null || e._visibility & 1 || (u = !0)), e = c, c = c.return;
    return e.tag === 3 ? (c = e.stateNode, u && t !== null && (u = 31 - Bt(l), e = c.hiddenUpdates, o = e[u], o === null ? e[u] = [t] : o.push(t), t.lane = l | 536870912), c) : null;
  }
  function Oa(e) {
    if (50 < Vr)
      throw Vr = 0, hu = null, Error(a(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var co = {};
  function MC(e, t, l, o) {
    this.tag = e, this.key = l, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = o, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function Dt(e, t, l, o) {
    return new MC(e, t, l, o);
  }
  function dc(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function il(e, t) {
    var l = e.alternate;
    return l === null ? (l = Dt(
      e.tag,
      t,
      e.key,
      e.mode
    ), l.elementType = e.elementType, l.type = e.type, l.stateNode = e.stateNode, l.alternate = e, e.alternate = l) : (l.pendingProps = t, l.type = e.type, l.flags = 0, l.subtreeFlags = 0, l.deletions = null), l.flags = e.flags & 1206910976, l.childLanes = e.childLanes, l.lanes = e.lanes, l.child = e.child, l.memoizedProps = e.memoizedProps, l.memoizedState = e.memoizedState, l.updateQueue = e.updateQueue, t = e.dependencies, l.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, l.sibling = e.sibling, l.index = e.index, l.ref = e.ref, l.refCleanup = e.refCleanup, l;
  }
  function hm(e, t) {
    e.flags &= 1206910978;
    var l = e.alternate;
    return l === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = l.childLanes, e.lanes = l.lanes, e.child = l.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = l.memoizedProps, e.memoizedState = l.memoizedState, e.updateQueue = l.updateQueue, e.type = l.type, t = l.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function Aa(e, t, l, o, u, c) {
    var p = 0;
    if (o = e, typeof o == "function") dc(o) && (p = 1);
    else if (typeof o == "string")
      p = r_(
        e,
        l,
        Jt.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (o) {
        case Se:
          return e = Dt(31, l, t, u), e.elementType = Se, e.lanes = c, e;
        case se:
          return Ei(l.children, u, c, t);
        case oe:
          p = 8, u |= 24;
          break;
        case Z:
          return e = Dt(12, l, t, u | 2), e.elementType = Z, e.lanes = c, e;
        case te:
          return e = Dt(13, l, t, u), e.elementType = te, e.lanes = c, e;
        case Q:
          return e = Dt(19, l, t, u), e.elementType = Q, e.lanes = c, e;
        case He:
        case D:
          return e = u | 32, e = Dt(30, l, t, e), e.elementType = D, e.lanes = c, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof o == "object" && o !== null)
            switch (o.$$typeof) {
              case de:
                p = 10;
                break e;
              case le:
                p = 9;
                break e;
              case Y:
                p = 11;
                break e;
              case ce:
                p = 14;
                break e;
              case ne:
                p = 16, o = null;
                break e;
            }
          p = 29, l = Error(
            a(130, e === null ? "null" : typeof e, "")
          ), o = null;
      }
    return t = Dt(p, l, t, u), t.elementType = e, t.type = o, t.lanes = c, t;
  }
  function Ei(e, t, l, o) {
    return e = Dt(7, e, o, t), e.lanes = l, e;
  }
  function gc(e, t, l) {
    return e = Dt(6, e, null, t), e.lanes = l, e;
  }
  function ym(e) {
    var t = Dt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function pc(e, t, l) {
    return t = Dt(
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
  var Sm = /* @__PURE__ */ new WeakMap();
  function tn(e, t) {
    if (typeof e == "object" && e !== null) {
      var l = Sm.get(e);
      return l !== void 0 ? l : (t = {
        value: e,
        source: t,
        stack: gp(t)
      }, Sm.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: gp(t)
    };
  }
  var fo = [], go = 0, Da = null, vr = 0, nn = [], ln = 0, jl = null, Tn = 1, On = "";
  function ol(e, t) {
    fo[go++] = vr, fo[go++] = Da, Da = e, vr = t;
  }
  function xm(e, t, l) {
    nn[ln++] = Tn, nn[ln++] = On, nn[ln++] = jl, jl = e;
    var o = Tn;
    e = On;
    var u = 32 - Bt(o) - 1;
    o &= ~(1 << u), l += 1;
    var c = 32 - Bt(t) + u;
    if (30 < c) {
      var p = u - u % 5;
      c = (o & (1 << p) - 1).toString(32), o >>= p, u -= p, Tn = 1 << 32 - Bt(t) + u | l << u | o, On = c + e;
    } else
      Tn = 1 << c | l << u | o, On = e;
  }
  function Na(e) {
    e.return !== null && (ol(e, 1), xm(e, 1, 0));
  }
  function mc(e) {
    for (; e === Da; )
      Da = fo[--go], fo[go] = null, vr = fo[--go], fo[go] = null;
    for (; e === jl; )
      jl = nn[--ln], nn[ln] = null, On = nn[--ln], nn[ln] = null, Tn = nn[--ln], nn[ln] = null;
  }
  function bm(e, t) {
    nn[ln++] = Tn, nn[ln++] = On, nn[ln++] = jl, Tn = t.id, On = t.overflow, jl = e;
  }
  var ft = null, Ie = null, _e = !1, Hl = null, on = !1, vc = Error(a(519));
  function Ll(e) {
    var t = Error(
      a(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw hr(tn(t, e)), vc;
  }
  function Cm(e) {
    var t = e.stateNode, l = e.type, o = e.memoizedProps;
    switch (t[pt] = e, t[At] = o, l) {
      case "dialog":
        Te("cancel", t), Te("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        Te("load", t);
        break;
      case "video":
      case "audio":
        for (l = 0; l < $r.length; l++)
          Te($r[l], t);
        break;
      case "source":
        Te("error", t);
        break;
      case "img":
      case "image":
      case "link":
        Te("error", t), Te("load", t);
        break;
      case "details":
        Te("toggle", t);
        break;
      case "input":
        Te("invalid", t), jp(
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
        Te("invalid", t);
        break;
      case "textarea":
        Te("invalid", t), Lp(t, o.value, o.defaultValue, o.children);
    }
    l = o.children, typeof l != "string" && typeof l != "number" && typeof l != "bigint" || t.textContent === "" + l || o.suppressHydrationWarning === !0 || Ih(t.textContent, l) ? (o.popover != null && (Te("beforetoggle", t), Te("toggle", t)), o.onScroll != null && Te("scroll", t), o.onScrollEnd != null && Te("scrollend", t), o.onClick != null && (t.onclick = wn), t = !0) : t = !1, t || Ll(e, !0);
  }
  function Ma(e) {
    for (ft = e.return; ft; )
      switch (ft.tag) {
        case 5:
        case 31:
        case 13:
          on = !1;
          return;
        case 27:
        case 3:
          on = !0;
          return;
        default:
          ft = ft.return;
      }
  }
  function po(e) {
    if (e !== ft) return !1;
    if (!_e) return Ma(e), _e = !0, !1;
    var t = e.tag, l;
    if ((l = t !== 3 && t !== 27) && ((l = t === 5) && (l = e.type, l = !(l !== "form" && l !== "button") || Xf(e.type, e.memoizedProps)), l = !l), l && Ie && Ll(e), Ma(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(a(317));
      Ie = uy(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(a(317));
      Ie = uy(e);
    } else
      t === 27 ? (t = Ie, Jl(e.type) ? (e = nd, nd = null, Ie = e) : Ie = t) : Ie = ft ? an(e.stateNode.nextSibling) : null;
    return !0;
  }
  function _i() {
    Ie = ft = null, _e = !1;
  }
  function hc() {
    var e = Hl;
    return e !== null && (zt === null ? zt = e : zt.push.apply(
      zt,
      e
    ), Hl = null), e;
  }
  function hr(e) {
    Hl === null ? Hl = [e] : Hl.push(e);
  }
  var yc = st(null), Ri = null, rl = null;
  function Vl(e, t, l) {
    Me(yc, t._currentValue), t._currentValue = l;
  }
  function al(e) {
    e._currentValue = yc.current, Ye(yc);
  }
  function za(e, t, l) {
    for (; e !== null; ) {
      var o = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, o !== null && (o.childLanes |= t)) : o !== null && (o.childLanes & t) !== t && (o.childLanes |= t), e === l) break;
      e = e.return;
    }
  }
  function Sc(e, t, l, o) {
    var u = e.child;
    for (u !== null && (u.return = e); u !== null; ) {
      var c = u.dependencies;
      if (c !== null) {
        var p = u.child;
        c = c.firstContext;
        e: for (; c !== null; ) {
          var b = c;
          c = u;
          for (var T = 0; T < t.length; T++)
            if (b.context === t[T]) {
              c.lanes |= l, b = c.alternate, b !== null && (b.lanes |= l), za(
                c.return,
                l,
                e
              ), o || (p = null);
              break e;
            }
          c = b.next;
        }
      } else if (u.tag === 18) {
        if (p = u.return, p === null) throw Error(a(341));
        p.lanes |= l, c = p.alternate, c !== null && (c.lanes |= l), za(p, l, e), p = null;
      } else
        u.tag === 13 && u.memoizedState !== null && u.memoizedState.dehydrated === null ? (u.lanes |= l, p = u.alternate, p !== null && (p.lanes |= l), za(
          u.return,
          l,
          e
        ), p = u.child, p = p !== null ? p.sibling : null) : p = u.child;
      if (p !== null) p.return = u;
      else
        for (p = u; p !== null; ) {
          if (p === e) {
            p = null;
            break;
          }
          if (u = p.sibling, u !== null) {
            u.return = p.return, p = u;
            break;
          }
          p = p.return;
        }
      u = p;
    }
  }
  function wi(e, t, l, o) {
    e = null;
    for (var u = t, c = !1; u !== null; ) {
      if (!c) {
        if ((u.flags & 524288) !== 0) c = !0;
        else if ((u.flags & 262144) !== 0) break;
      }
      if (u.tag === 10) {
        var p = u.alternate;
        if (p === null) throw Error(a(387));
        if (p = p.memoizedProps, p !== null) {
          var b = u.type;
          Gt(u.pendingProps.value, p.value) || (e !== null ? e.push(b) : e = [b]);
        }
      } else if (u === Jn.current) {
        if (p = u.alternate, p === null) throw Error(a(387));
        p.memoizedState.memoizedState !== u.memoizedState.memoizedState && (e !== null ? e.push($o) : e = [$o]);
      }
      u = u.return;
    }
    return e !== null && Sc(
      t,
      e,
      l,
      o
    ), t.flags |= 262144, e !== null;
  }
  function ja(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Gt(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function Ti(e) {
    Ri = e, rl = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function mt(e) {
    return Em(Ri, e);
  }
  function Ha(e, t) {
    return Ri === null && Ti(e), Em(e, t);
  }
  function Em(e, t) {
    var l = t._currentValue;
    if (t = { context: t, memoizedValue: l, next: null }, rl === null) {
      if (e === null) throw Error(a(308));
      rl = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else rl = rl.next = t;
    return l;
  }
  var zC = typeof AbortController < "u" ? AbortController : function() {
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
  }, jC = n.unstable_scheduleCallback, HC = n.unstable_NormalPriority, tt = {
    $$typeof: de,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function xc() {
    return {
      controller: new zC(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function yr(e) {
    e.refCount--, e.refCount === 0 && jC(HC, function() {
      e.controller.abort();
    });
  }
  function _m(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var l = e.transitionTypes;
      for (l === null && (l = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var o = t[e];
        l.indexOf(o) === -1 && l.push(o);
      }
    }
  }
  var Sr = null;
  function LC(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var xr = null, bc = 0, Oi = 0, mo = null;
  function VC(e, t) {
    if (xr === null) {
      var l = xr = [];
      bc = 0, Oi = Uf(), mo = {
        status: "pending",
        value: void 0,
        then: function(o) {
          l.push(o);
        }
      };
    }
    return bc++, t.then(Rm, Rm), t;
  }
  function Rm() {
    if (--bc === 0 && (Sr = null, xr !== null)) {
      mo !== null && (mo.status = "fulfilled");
      var e = xr;
      xr = null, Oi = 0, mo = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function UC(e, t) {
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
  var wm = k.S;
  k.S = function(e, t) {
    if (yh = Ut(), typeof t == "object" && t !== null && typeof t.then == "function" && VC(e, t), Sr !== null)
      for (var l = zo; l !== null; )
        _m(l, Sr), l = l.next;
    if (l = e.types, l !== null) {
      for (var o = zo; o !== null; )
        _m(o, l), o = o.next;
      if (Oi !== 0) {
        o = Sr, o === null && (o = Sr = []);
        for (var u = 0; u < l.length; u++) {
          var c = l[u];
          o.indexOf(c) === -1 && o.push(c);
        }
      }
    }
    wm !== null && wm(e, t);
  };
  var Ai = st(null);
  function Cc() {
    var e = Ai.current;
    return e !== null ? e : Ge.pooledCache;
  }
  function La(e, t) {
    t === null ? Me(Ai, Ai.current) : Me(Ai, t.pool);
  }
  function Tm() {
    var e = Cc();
    return e === null ? null : { parent: tt._currentValue, pool: e };
  }
  var vo = Error(a(460)), Ec = Error(a(474)), Va = Error(a(542)), Ua = { then: function() {
  } };
  function Om(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Am(e, t, l) {
    switch (l = e[l], l === void 0 ? e.push(t) : l !== t && (t.then(wn, wn), t = l), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Nm(e), e === void 0 && !("reason" in t) ? Error(a(600)) : e;
      default:
        if (typeof t.status == "string") t.then(wn, wn);
        else {
          if (e = Ge, e !== null && 100 < e.shellSuspendCounter)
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
            throw e = t.reason, Nm(e), e;
        }
        throw Ni = t, vo;
    }
  }
  function Di(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (l) {
      throw l !== null && typeof l == "object" && typeof l.then == "function" ? (Ni = l, vo) : l;
    }
  }
  var Ni = null;
  function Dm() {
    if (Ni === null) throw Error(a(459));
    var e = Ni;
    return Ni = null, e;
  }
  function Nm(e) {
    if (e === vo || e === Va)
      throw Error(a(483));
  }
  var ho = null, br = 0;
  function $a(e) {
    var t = br;
    return br += 1, ho === null && (ho = []), Am(ho, e, t);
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
  function Mm(e) {
    function t(j, A) {
      if (e) {
        var U = j.deletions;
        U === null ? (j.deletions = [A], j.flags |= 16) : U.push(A);
      }
    }
    function l(j, A) {
      if (!e) return null;
      for (; A !== null; )
        t(j, A), A = A.sibling;
      return null;
    }
    function o(j) {
      for (var A = /* @__PURE__ */ new Map(); j !== null; )
        j.key === null ? A.set(j.index, j) : A.set(j.key, j), j = j.sibling;
      return A;
    }
    function u(j, A) {
      return j = il(j, A), j.index = 0, j.sibling = null, j;
    }
    function c(j, A, U) {
      return j.index = U, e ? (U = j.alternate, U !== null ? (U = U.index, U < A ? (j.flags |= 2, A) : U) : (j.flags |= 134217730, A)) : (j.flags |= 1048576, A);
    }
    function p(j) {
      return e && j.alternate === null && (j.flags |= 134217730), j;
    }
    function b(j, A, U, I) {
      return A === null || A.tag !== 6 ? (A = gc(U, j.mode, I), A.return = j, A) : (A = u(A, U), A.return = j, A);
    }
    function T(j, A, U, I) {
      var ue = U.type;
      return ue === se ? (j = G(
        j,
        A,
        U.props.children,
        I,
        U.key
      ), Ul(j, U), j) : A !== null && (A.elementType === ue || typeof ue == "object" && ue !== null && ue.$$typeof === ne && Di(ue) === A.type) ? (A = u(A, U.props), Ul(A, U), A.return = j, A) : (A = Aa(
        U.type,
        U.key,
        U.props,
        null,
        j.mode,
        I
      ), Ul(A, U), A.return = j, A);
    }
    function H(j, A, U, I) {
      return A === null || A.tag !== 4 || A.stateNode.containerInfo !== U.containerInfo || A.stateNode.implementation !== U.implementation ? (A = pc(U, j.mode, I), A.return = j, A) : (A = u(A, U.children || []), A.return = j, A);
    }
    function G(j, A, U, I, ue) {
      return A === null || A.tag !== 7 ? (A = Ei(
        U,
        j.mode,
        I,
        ue
      ), A.return = j, A) : (A = u(A, U), A.return = j, A);
    }
    function q(j, A, U) {
      if (typeof A == "string" && A !== "" || typeof A == "number" || typeof A == "bigint")
        return A = gc(
          "" + A,
          j.mode,
          U
        ), A.return = j, A;
      if (typeof A == "object" && A !== null) {
        switch (A.$$typeof) {
          case K:
            return U = Aa(
              A.type,
              A.key,
              A.props,
              null,
              j.mode,
              U
            ), Ul(U, A), U.return = j, U;
          case W:
            return A = pc(
              A,
              j.mode,
              U
            ), A.return = j, A;
          case ne:
            return A = Di(A), q(j, A, U);
        }
        if (ee(A) || re(A))
          return A = Ei(
            A,
            j.mode,
            U,
            null
          ), A.return = j, A;
        if (typeof A.then == "function")
          return q(j, $a(A), U);
        if (A.$$typeof === de)
          return q(
            j,
            Ha(j, A),
            U
          );
        Ba(j, A);
      }
      return null;
    }
    function N(j, A, U, I) {
      var ue = A !== null ? A.key : null;
      if (typeof U == "string" && U !== "" || typeof U == "number" || typeof U == "bigint")
        return ue !== null ? null : b(j, A, "" + U, I);
      if (typeof U == "object" && U !== null) {
        switch (U.$$typeof) {
          case K:
            return U.key === ue ? T(j, A, U, I) : null;
          case W:
            return U.key === ue ? H(j, A, U, I) : null;
          case ne:
            return U = Di(U), N(j, A, U, I);
        }
        if (ee(U) || re(U))
          return ue !== null ? null : G(j, A, U, I, null);
        if (typeof U.then == "function")
          return N(
            j,
            A,
            $a(U),
            I
          );
        if (U.$$typeof === de)
          return N(
            j,
            A,
            Ha(j, U),
            I
          );
        Ba(j, U);
      }
      return null;
    }
    function P(j, A, U, I, ue) {
      if (typeof I == "string" && I !== "" || typeof I == "number" || typeof I == "bigint")
        return j = j.get(U) || null, b(A, j, "" + I, ue);
      if (typeof I == "object" && I !== null) {
        switch (I.$$typeof) {
          case K:
            return j = j.get(
              I.key === null ? U : I.key
            ) || null, T(A, j, I, ue);
          case W:
            return j = j.get(
              I.key === null ? U : I.key
            ) || null, H(A, j, I, ue);
          case ne:
            return I = Di(I), P(
              j,
              A,
              U,
              I,
              ue
            );
        }
        if (ee(I) || re(I))
          return j = j.get(U) || null, G(A, j, I, ue, null);
        if (typeof I.then == "function")
          return P(
            j,
            A,
            U,
            $a(I),
            ue
          );
        if (I.$$typeof === de)
          return P(
            j,
            A,
            U,
            Ha(A, I),
            ue
          );
        Ba(A, I);
      }
      return null;
    }
    function J(j, A, U, I) {
      for (var ue = null, De = null, ge = A, pe = A = 0, it = null; ge !== null && pe < U.length; pe++) {
        ge.index > pe ? (it = ge, ge = null) : it = ge.sibling;
        var Ne = N(
          j,
          ge,
          U[pe],
          I
        );
        if (Ne === null) {
          ge === null && (ge = it);
          break;
        }
        e && ge && Ne.alternate === null && t(j, ge), A = c(Ne, A, pe), De === null ? ue = Ne : De.sibling = Ne, De = Ne, ge = it;
      }
      if (pe === U.length)
        return l(j, ge), _e && ol(j, pe), ue;
      if (ge === null) {
        for (; pe < U.length; pe++)
          ge = q(j, U[pe], I), ge !== null && (A = c(
            ge,
            A,
            pe
          ), De === null ? ue = ge : De.sibling = ge, De = ge);
        return _e && ol(j, pe), ue;
      }
      for (ge = o(ge); pe < U.length; pe++)
        it = P(
          ge,
          j,
          pe,
          U[pe],
          I
        ), it !== null && (e && (Ne = it.alternate, Ne !== null && ge.delete(Ne.key === null ? pe : Ne.key)), A = c(
          it,
          A,
          pe
        ), De === null ? ue = it : De.sibling = it, De = it);
      return e && ge.forEach(function(li) {
        return t(j, li);
      }), _e && ol(j, pe), ue;
    }
    function fe(j, A, U, I) {
      if (U == null) throw Error(a(151));
      for (var ue = null, De = null, ge = A, pe = A = 0, it = null, Ne = U.next(); ge !== null && !Ne.done; pe++, Ne = U.next()) {
        ge.index > pe ? (it = ge, ge = null) : it = ge.sibling;
        var li = N(j, ge, Ne.value, I);
        if (li === null) {
          ge === null && (ge = it);
          break;
        }
        e && ge && li.alternate === null && t(j, ge), A = c(li, A, pe), De === null ? ue = li : De.sibling = li, De = li, ge = it;
      }
      if (Ne.done)
        return l(j, ge), _e && ol(j, pe), ue;
      if (ge === null) {
        for (; !Ne.done; pe++, Ne = U.next())
          Ne = q(j, Ne.value, I), Ne !== null && (A = c(Ne, A, pe), De === null ? ue = Ne : De.sibling = Ne, De = Ne);
        return _e && ol(j, pe), ue;
      }
      for (ge = o(ge); !Ne.done; pe++, Ne = U.next())
        Ne = P(ge, j, pe, Ne.value, I), Ne !== null && (e && (it = Ne.alternate, it !== null && ge.delete(
          it.key === null ? pe : it.key
        )), A = c(Ne, A, pe), De === null ? ue = Ne : De.sibling = Ne, De = Ne);
      return e && ge.forEach(function(y_) {
        return t(j, y_);
      }), _e && ol(j, pe), ue;
    }
    function Ee(j, A, U, I) {
      if (typeof U == "object" && U !== null && U.type === se && U.key === null && U.props.ref === void 0 && (U = U.props.children), typeof U == "object" && U !== null) {
        switch (U.$$typeof) {
          case K:
            e: {
              for (var ue = U.key; A !== null; ) {
                if (A.key === ue) {
                  if (ue = U.type, ue === se) {
                    if (A.tag === 7) {
                      l(
                        j,
                        A.sibling
                      ), I = u(
                        A,
                        U.props.children
                      ), Ul(I, U), I.return = j, j = I;
                      break e;
                    }
                  } else if (A.elementType === ue || typeof ue == "object" && ue !== null && ue.$$typeof === ne && Di(ue) === A.type) {
                    l(
                      j,
                      A.sibling
                    ), I = u(A, U.props), Ul(I, U), I.return = j, j = I;
                    break e;
                  }
                  l(j, A);
                  break;
                } else t(j, A);
                A = A.sibling;
              }
              U.type === se ? (I = Ei(
                U.props.children,
                j.mode,
                I,
                U.key
              ), Ul(I, U), I.return = j, j = I) : (I = Aa(
                U.type,
                U.key,
                U.props,
                null,
                j.mode,
                I
              ), Ul(I, U), I.return = j, j = I);
            }
            return p(j);
          case W:
            e: {
              for (ue = U.key; A !== null; ) {
                if (A.key === ue)
                  if (A.tag === 4 && A.stateNode.containerInfo === U.containerInfo && A.stateNode.implementation === U.implementation) {
                    l(
                      j,
                      A.sibling
                    ), I = u(A, U.children || []), I.return = j, j = I;
                    break e;
                  } else {
                    l(j, A);
                    break;
                  }
                else t(j, A);
                A = A.sibling;
              }
              I = pc(U, j.mode, I), I.return = j, j = I;
            }
            return p(j);
          case ne:
            return U = Di(U), Ee(
              j,
              A,
              U,
              I
            );
        }
        if (ee(U))
          return J(
            j,
            A,
            U,
            I
          );
        if (re(U)) {
          if (ue = re(U), typeof ue != "function") throw Error(a(150));
          return U = ue.call(U), fe(
            j,
            A,
            U,
            I
          );
        }
        if (typeof U.then == "function")
          return Ee(
            j,
            A,
            $a(U),
            I
          );
        if (U.$$typeof === de)
          return Ee(
            j,
            A,
            Ha(j, U),
            I
          );
        Ba(j, U);
      }
      return typeof U == "string" && U !== "" || typeof U == "number" || typeof U == "bigint" ? (U = "" + U, A !== null && A.tag === 6 ? (l(j, A.sibling), I = u(A, U), I.return = j, j = I) : (l(j, A), I = gc(U, j.mode, I), I.return = j, j = I), p(j)) : l(j, A);
    }
    return function(j, A, U, I) {
      try {
        br = 0;
        var ue = Ee(
          j,
          A,
          U,
          I
        );
        return ho = null, ue;
      } catch (ge) {
        if (ge === vo || ge === Va) throw ge;
        var De = Dt(29, ge, null, j.mode);
        return De.lanes = I, De.return = j, De;
      } finally {
      }
    };
  }
  var Mi = Mm(!0), zm = Mm(!1), $l = !1;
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
  function Bl(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function Pl(e, t, l) {
    var o = e.updateQueue;
    if (o === null) return null;
    if (o = o.shared, (je & 2) !== 0) {
      var u = o.pending;
      return u === null ? t.next = t : (t.next = u.next, u.next = t), o.pending = t, t = Oa(e), vm(e, null, l), t;
    }
    return Ta(e, o, t, l), Oa(e);
  }
  function Cr(e, t, l) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (l & 4194048) !== 0)) {
      var o = t.lanes;
      o &= e.pendingLanes, l |= o, t.lanes = l, xp(e, l);
    }
  }
  function wc(e, t) {
    var l = e.updateQueue, o = e.alternate;
    if (o !== null && (o = o.updateQueue, l === o)) {
      var u = null, c = null;
      if (l = l.firstBaseUpdate, l !== null) {
        do {
          var p = {
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: null,
            next: null
          };
          c === null ? u = c = p : c = c.next = p, l = l.next;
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
  var Tc = !1;
  function Er() {
    if (Tc) {
      var e = mo;
      if (e !== null) throw e;
    }
  }
  function _r(e, t, l, o) {
    Tc = !1;
    var u = e.updateQueue;
    $l = !1;
    var c = u.firstBaseUpdate, p = u.lastBaseUpdate, b = u.shared.pending;
    if (b !== null) {
      u.shared.pending = null;
      var T = b, H = T.next;
      T.next = null, p === null ? c = H : p.next = H, p = T;
      var G = e.alternate;
      G !== null && (G = G.updateQueue, b = G.lastBaseUpdate, b !== p && (b === null ? G.firstBaseUpdate = H : b.next = H, G.lastBaseUpdate = T));
    }
    if (c !== null) {
      var q = u.baseState;
      p = 0, G = H = T = null, b = c;
      do {
        var N = b.lane & -536870913, P = N !== b.lane;
        if (P ? (Ae & N) === N : (o & N) === N) {
          N !== 0 && N === Oi && (Tc = !0), G !== null && (G = G.next = {
            lane: 0,
            tag: b.tag,
            payload: b.payload,
            callback: null,
            next: null
          });
          e: {
            var J = e, fe = b;
            N = t;
            var Ee = l;
            switch (fe.tag) {
              case 1:
                if (J = fe.payload, typeof J == "function") {
                  q = J.call(Ee, q, N);
                  break e;
                }
                q = J;
                break e;
              case 3:
                J.flags = J.flags & -65537 | 128;
              case 0:
                if (J = fe.payload, N = typeof J == "function" ? J.call(Ee, q, N) : J, N == null) break e;
                q = V({}, q, N);
                break e;
              case 2:
                $l = !0;
            }
          }
          N = b.callback, N !== null && (e.flags |= 64, P && (e.flags |= 8192), P = u.callbacks, P === null ? u.callbacks = [N] : P.push(N));
        } else
          P = {
            lane: N,
            tag: b.tag,
            payload: b.payload,
            callback: b.callback,
            next: null
          }, G === null ? (H = G = P, T = q) : G = G.next = P, p |= N;
        if (b = b.next, b === null) {
          if (b = u.shared.pending, b === null)
            break;
          P = b, b = P.next, P.next = null, u.lastBaseUpdate = P, u.shared.pending = null;
        }
      } while (!0);
      G === null && (T = q), u.baseState = T, u.firstBaseUpdate = H, u.lastBaseUpdate = G, c === null && (u.shared.lanes = 0), Zl |= p, e.lanes = p, e.memoizedState = q;
    }
  }
  function jm(e, t) {
    if (typeof e != "function")
      throw Error(a(191, e));
    e.call(t);
  }
  function Hm(e, t) {
    var l = e.callbacks;
    if (l !== null)
      for (e.callbacks = null, e = 0; e < l.length; e++)
        jm(l[e], t);
  }
  var Gl = st(null), Pa = st(0);
  function Lm(e, t) {
    e = dl, Me(Pa, e), Me(Gl, t), dl = e | t.baseLanes;
  }
  function Oc() {
    Me(Pa, dl), Me(Gl, Gl.current);
  }
  function Ac() {
    dl = Pa.current, Ye(Gl), Ye(Pa);
  }
  var vt = st(null), Ct = null;
  function Il(e) {
    var t = e.alternate;
    Me(ht, ht.current & 1), Me(vt, e), Ct === null && (t === null || Gl.current !== null || t.memoizedState !== null) && (Ct = e);
  }
  function Dc(e) {
    Me(ht, ht.current), Me(vt, e), Ct === null && (Ct = e);
  }
  function Vm(e) {
    e.tag === 22 ? (Me(ht, ht.current), Me(vt, e), Ct === null && (Ct = e)) : ql();
  }
  function ql() {
    Me(ht, ht.current), Me(vt, vt.current);
  }
  function It(e) {
    Ye(vt), Ct === e && (Ct = null), Ye(ht);
  }
  var ht = st(0);
  function Rr(e, t) {
    Me(vt, vt.current), Me(ht, t);
  }
  function Nc(e) {
    Ye(ht), Ye(vt), Ct === e && (Ct = null);
  }
  function Ga(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var l = t.memoizedState;
        if (l !== null && (l = l.dehydrated, l === null || ed(l) || td(l)))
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
  var ul = 0, Ce = null, Pe = null, nt = null, Ia = !1, yo = !1, zi = !1, qa = 0, wr = 0, So = null, $C = 0;
  function Qe() {
    throw Error(a(321));
  }
  function Mc(e, t) {
    if (t === null) return !1;
    for (var l = 0; l < t.length && l < e.length; l++)
      if (!Gt(e[l], t[l])) return !1;
    return !0;
  }
  function zc(e, t, l, o, u, c) {
    return ul = c, Ce = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, k.H = e === null || e.memoizedState === null ? xv : bv, zi = !1, c = l(o, u), zi = !1, yo && (c = $m(
      t,
      l,
      o,
      u
    )), Um(e), c;
  }
  function Um(e) {
    k.H = ka;
    var t = Pe !== null && Pe.next !== null;
    if (ul = 0, nt = Pe = Ce = null, Ia = !1, wr = 0, So = null, t) throw Error(a(300));
    e === null || lt || (e = e.dependencies, e !== null && ja(e) && (lt = !0));
  }
  function $m(e, t, l, o) {
    Ce = e;
    var u = 0;
    do {
      if (yo && (So = null), wr = 0, yo = !1, 25 <= u) throw Error(a(301));
      if (u += 1, nt = Pe = null, e.updateQueue != null) {
        var c = e.updateQueue;
        c.lastEffect = null, c.events = null, c.stores = null, c.memoCache != null && (c.memoCache.index = 0);
      }
      k.H = XC, c = t(l, o);
    } while (yo);
    return c;
  }
  function BC() {
    var e = k.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Tr(t) : t, e = e.useState()[0], (Pe !== null ? Pe.memoizedState : null) !== e && (Ce.flags |= 1024), t;
  }
  function jc() {
    var e = qa !== 0;
    return qa = 0, e;
  }
  function Hc(e, t, l) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~l;
  }
  function Lc(e) {
    if (Ia) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Ia = !1;
    }
    ul = 0, nt = Pe = Ce = null, yo = !1, wr = qa = 0, So = null;
  }
  function Rt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return nt === null ? Ce.memoizedState = nt = e : nt = nt.next = e, nt;
  }
  function Je() {
    if (Pe === null) {
      var e = Ce.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Pe.next;
    var t = nt === null ? Ce.memoizedState : nt.next;
    if (t !== null)
      nt = t, Pe = e;
    else {
      if (e === null)
        throw Ce.alternate === null ? Error(a(467)) : Error(a(310));
      Pe = e, e = {
        memoizedState: Pe.memoizedState,
        baseState: Pe.baseState,
        baseQueue: Pe.baseQueue,
        queue: Pe.queue,
        next: null
      }, nt === null ? Ce.memoizedState = nt = e : nt = nt.next = e;
    }
    return nt;
  }
  function Fa() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Tr(e) {
    var t = wr;
    return wr += 1, So === null && (So = []), e = Am(So, e, t), t = Ce, (nt === null ? t.memoizedState : nt.next) === null && (t = t.alternate, k.H = t === null || t.memoizedState === null ? xv : bv), e;
  }
  function Ya(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Tr(e);
      if (e.$$typeof === X) return;
      if (e.$$typeof === de) return mt(e);
    }
    throw Error(a(438, String(e)));
  }
  function Vc(e) {
    var t = null, l = Ce.updateQueue;
    if (l !== null && (t = l.memoCache), t == null) {
      var o = Ce.alternate;
      o !== null && (o = o.updateQueue, o !== null && (o = o.memoCache, o != null && (t = {
        data: o.data.map(function(u) {
          return u.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), l === null && (l = Fa(), Ce.updateQueue = l), l.memoCache = t, l = t.data[t.index], l === void 0)
      for (l = t.data[t.index] = Array(e), o = 0; o < e; o++)
        l[o] = Fe;
    return t.index++, l;
  }
  function sl(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function Xa(e) {
    var t = Je();
    return Uc(t, Pe, e);
  }
  function Uc(e, t, l) {
    var o = e.queue;
    if (o === null) throw Error(a(311));
    o.lastRenderedReducer = l;
    var u = e.baseQueue, c = o.pending;
    if (c !== null) {
      if (u !== null) {
        var p = u.next;
        u.next = c.next, c.next = p;
      }
      t.baseQueue = u = c, o.pending = null;
    }
    if (c = e.baseState, u === null) e.memoizedState = c;
    else {
      t = u.next;
      var b = p = null, T = null, H = t, G = !1;
      do {
        var q = H.lane & -536870913;
        if (q !== H.lane ? (Ae & q) === q : (ul & q) === q) {
          var N = H.revertLane;
          if (N === 0)
            T !== null && (T = T.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: H.action,
              hasEagerState: H.hasEagerState,
              eagerState: H.eagerState,
              next: null
            }), q === Oi && (G = !0);
          else if ((ul & N) === N) {
            H = H.next, N === Oi && (G = !0);
            continue;
          } else
            q = {
              lane: 0,
              revertLane: H.revertLane,
              gesture: null,
              action: H.action,
              hasEagerState: H.hasEagerState,
              eagerState: H.eagerState,
              next: null
            }, T === null ? (b = T = q, p = c) : T = T.next = q, Ce.lanes |= N, Zl |= N;
          q = H.action, zi && l(c, q), c = H.hasEagerState ? H.eagerState : l(c, q);
        } else
          N = {
            lane: q,
            revertLane: H.revertLane,
            gesture: H.gesture,
            action: H.action,
            hasEagerState: H.hasEagerState,
            eagerState: H.eagerState,
            next: null
          }, T === null ? (b = T = N, p = c) : T = T.next = N, Ce.lanes |= q, Zl |= q;
        H = H.next;
      } while (H !== null && H !== t);
      if (T === null ? p = c : T.next = b, !Gt(c, e.memoizedState) && (lt = !0, G && (l = mo, l !== null)))
        throw l;
      e.memoizedState = c, e.baseState = p, e.baseQueue = T, o.lastRenderedState = c;
    }
    return u === null && (o.lanes = 0), [e.memoizedState, o.dispatch];
  }
  function $c(e) {
    var t = Je(), l = t.queue;
    if (l === null) throw Error(a(311));
    l.lastRenderedReducer = e;
    var o = l.dispatch, u = l.pending, c = t.memoizedState;
    if (u !== null) {
      l.pending = null;
      var p = u = u.next;
      do
        c = e(c, p.action), p = p.next;
      while (p !== u);
      Gt(c, t.memoizedState) || (lt = !0), t.memoizedState = c, t.baseQueue === null && (t.baseState = c), l.lastRenderedState = c;
    }
    return [c, o];
  }
  function Bm(e, t, l) {
    var o = Ce, u = Je(), c = _e;
    if (c) {
      if (l === void 0) throw Error(a(407));
      l = l();
    } else l = t();
    var p = !Gt(
      (Pe || u).memoizedState,
      l
    );
    if (p && (u.memoizedState = l, lt = !0), u = u.queue, Gc(Im.bind(null, o, u, e), [
      e
    ]), e = u.getSnapshot !== t || p || nt !== null && (nt.memoizedState.tag & 1) !== 0, xo(
      e ? 9 : 8,
      { destroy: void 0 },
      Gm.bind(null, o, u, l, t),
      null
    ), e) {
      if (o.flags |= 2048, Ge === null) throw Error(a(349));
      c || (ul & 127) !== 0 || Pm(o, t, l);
    }
    return l;
  }
  function Pm(e, t, l) {
    e.flags |= 16384, e = { getSnapshot: t, value: l }, t = Ce.updateQueue, t === null ? (t = Fa(), Ce.updateQueue = t, t.stores = [e]) : (l = t.stores, l === null ? t.stores = [e] : l.push(e));
  }
  function Gm(e, t, l, o) {
    t.value = l, t.getSnapshot = o, qm(t) && Fm(e);
  }
  function Im(e, t, l) {
    return l(function() {
      qm(t) && Fm(e);
    });
  }
  function qm(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var l = t();
      return !Gt(e, l);
    } catch {
      return !0;
    }
  }
  function Fm(e) {
    var t = Ci(e, 2);
    t !== null && jt(t, e, 2);
  }
  function Bc(e) {
    var t = Rt();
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
      lastRenderedReducer: sl,
      lastRenderedState: e
    }, t;
  }
  function Ym(e, t, l, o) {
    return e.baseState = l, Uc(
      e,
      Pe,
      typeof o == "function" ? o : sl
    );
  }
  function PC(e, t, l, o, u) {
    if (Ka(e)) throw Error(a(485));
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
        then: function(p) {
          c.listeners.push(p);
        }
      };
      k.T !== null ? l(!0) : c.isTransition = !1, o(c), l = t.pending, l === null ? (c.next = t.pending = c, Xm(t, c)) : (c.next = l.next, t.pending = l.next = c);
    }
  }
  function Xm(e, t) {
    var l = t.action, o = t.payload, u = e.state;
    if (t.isTransition) {
      var c = k.T, p = {};
      p.types = c !== null ? c.types : null, k.T = p;
      try {
        var b = l(u, o), T = k.S;
        T !== null && T(p, b), Zm(e, t, b);
      } catch (H) {
        Pc(e, t, H);
      } finally {
        c !== null && p.types !== null && (c.types = p.types), k.T = c;
      }
    } else
      try {
        c = l(u, o), Zm(e, t, c);
      } catch (H) {
        Pc(e, t, H);
      }
  }
  function Zm(e, t, l) {
    l !== null && typeof l == "object" && typeof l.then == "function" ? l.then(
      function(o) {
        Qm(e, t, o);
      },
      function(o) {
        return Pc(e, t, o);
      }
    ) : Qm(e, t, l);
  }
  function Qm(e, t, l) {
    t.status = "fulfilled", t.value = l, Km(t), e.state = l, t = e.pending, t !== null && (l = t.next, l === t ? e.pending = null : (l = l.next, t.next = l, Xm(e, l)));
  }
  function Pc(e, t, l) {
    var o = e.pending;
    if (e.pending = null, o !== null) {
      o = o.next;
      do
        t.status = "rejected", t.reason = l, Km(t), t = t.next;
      while (t !== o);
    }
    e.action = null;
  }
  function Km(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function km(e, t) {
    return t;
  }
  function Jm(e, t) {
    if (_e) {
      var l = Ge.formState;
      if (l !== null) {
        e: {
          var o = Ce;
          if (_e) {
            if (Ie) {
              t: {
                for (var u = Ie, c = on; u.nodeType !== 8; ) {
                  if (!c) {
                    u = null;
                    break t;
                  }
                  if (u = an(
                    u.nextSibling
                  ), u === null) {
                    u = null;
                    break t;
                  }
                }
                c = u.data, u = c === "F!" || c === "F" ? u : null;
              }
              if (u) {
                Ie = an(
                  u.nextSibling
                ), o = u.data === "F!";
                break e;
              }
            }
            Ll(o);
          }
          o = !1;
        }
        o && (t = l[0]);
      }
    }
    return l = Rt(), l.memoizedState = l.baseState = t, o = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: km,
      lastRenderedState: t
    }, l.queue = o, l = hv.bind(
      null,
      Ce,
      o
    ), o.dispatch = l, o = Bc(!1), c = Xc.bind(
      null,
      Ce,
      !1,
      o.queue
    ), o = Rt(), u = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, o.queue = u, l = PC.bind(
      null,
      Ce,
      u,
      c,
      l
    ), u.dispatch = l, o.memoizedState = e, [t, l, !1];
  }
  function Wm(e) {
    var t = Je();
    return ev(t, Pe, e);
  }
  function ev(e, t, l) {
    if (t = Uc(
      e,
      t,
      km
    )[0], e = Xa(sl)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var o = Tr(t);
      } catch (p) {
        throw p === vo ? Va : p;
      }
    else o = t;
    t = Je();
    var u = t.queue, c = u.dispatch;
    return l !== t.memoizedState && (Ce.flags |= 2048, xo(
      9,
      { destroy: void 0 },
      GC.bind(null, u, l),
      null
    )), [o, c, e];
  }
  function GC(e, t) {
    e.action = t;
  }
  function tv(e) {
    var t = Je(), l = Pe;
    if (l !== null)
      return ev(t, l, e);
    Je(), t = t.memoizedState, l = Je();
    var o = l.queue.dispatch;
    return l.memoizedState = e, [t, o, !1];
  }
  function xo(e, t, l, o) {
    return e = { tag: e, create: l, deps: o, inst: t, next: null }, t = Ce.updateQueue, t === null && (t = Fa(), Ce.updateQueue = t), l = t.lastEffect, l === null ? t.lastEffect = e.next = e : (o = l.next, l.next = e, e.next = o, t.lastEffect = e), e;
  }
  function nv() {
    return Je().memoizedState;
  }
  function Za(e, t, l, o) {
    var u = Rt();
    Ce.flags |= e, u.memoizedState = xo(
      1 | t,
      { destroy: void 0 },
      l,
      o === void 0 ? null : o
    );
  }
  function Qa(e, t, l, o) {
    var u = Je();
    o = o === void 0 ? null : o;
    var c = u.memoizedState.inst;
    Pe !== null && o !== null && Mc(o, Pe.memoizedState.deps) ? u.memoizedState = xo(t, c, l, o) : (Ce.flags |= e, u.memoizedState = xo(
      1 | t,
      c,
      l,
      o
    ));
  }
  function lv(e, t) {
    Za(8390656, 8, e, t);
  }
  function Gc(e, t) {
    Qa(2048, 8, e, t);
  }
  function IC(e) {
    Ce.flags |= 4;
    var t = Ce.updateQueue;
    if (t === null)
      t = Fa(), Ce.updateQueue = t, t.events = [e];
    else {
      var l = t.events;
      l === null ? t.events = [e] : l.push(e);
    }
  }
  function iv(e) {
    var t = Je().memoizedState;
    return IC({ ref: t, nextImpl: e }), function() {
      if ((je & 2) !== 0) throw Error(a(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function ov(e, t) {
    return Qa(4, 2, e, t);
  }
  function rv(e, t) {
    return Qa(4, 4, e, t);
  }
  function av(e, t) {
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
  function uv(e, t, l) {
    l = l != null ? l.concat([e]) : null, Qa(4, 4, av.bind(null, t, e), l);
  }
  function Ic() {
  }
  function sv(e, t) {
    var l = Je();
    t = t === void 0 ? null : t;
    var o = l.memoizedState;
    return t !== null && Mc(t, o[1]) ? o[0] : (l.memoizedState = [e, t], e);
  }
  function cv(e, t) {
    var l = Je();
    t = t === void 0 ? null : t;
    var o = l.memoizedState;
    if (t !== null && Mc(t, o[1]))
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
  function qc(e, t, l) {
    return l === void 0 || (ul & 1073741824) !== 0 && (Ae & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = l, e = xh(), Ce.lanes |= e, Zl |= e, l);
  }
  function fv(e, t, l, o) {
    return Gt(l, t) ? l : Gl.current !== null ? (e = qc(e, l, o), Gt(e, t) || (lt = !0), e) : (ul & 106) === 0 || (ul & 1073741824) !== 0 && (Ae & 261930) === 0 ? (lt = !0, e.memoizedState = l) : (e = xh(), Ce.lanes |= e, Zl |= e, t);
  }
  function dv(e, t, l, o, u) {
    var c = ae.p;
    ae.p = c !== 0 && 8 > c ? c : 8;
    var p = k.T, b = {};
    b.types = p !== null ? p.types : null, k.T = b, Xc(e, !1, t, l);
    try {
      var T = u(), H = k.S;
      if (H !== null && H(b, T), T !== null && typeof T == "object" && typeof T.then == "function") {
        var G = UC(
          T,
          o
        );
        Or(
          e,
          t,
          G,
          Xt(e)
        );
      } else
        Or(
          e,
          t,
          o,
          Xt(e)
        );
    } catch (q) {
      Or(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: q },
        Xt()
      );
    } finally {
      ae.p = c, p !== null && b.types !== null && (p.types = b.types), k.T = p;
    }
  }
  function qC() {
  }
  function Fc(e, t, l, o) {
    if (e.tag !== 5) throw Error(a(476));
    var u = gv(e).queue;
    dv(
      e,
      u,
      t,
      ye,
      l === null ? qC : function() {
        return pv(e), l(o);
      }
    );
  }
  function gv(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: ye,
      baseState: ye,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: sl,
        lastRenderedState: ye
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
        lastRenderedReducer: sl,
        lastRenderedState: l
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function pv(e) {
    var t = gv(e);
    t.next === null && (t = e.alternate.memoizedState), Or(
      e,
      t.next.queue,
      {},
      Xt()
    );
  }
  function Yc() {
    return mt($o);
  }
  function mv() {
    return Je().memoizedState;
  }
  function vv() {
    return Je().memoizedState;
  }
  function FC(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var l = Xt();
          e = Bl(l);
          var o = Pl(t, e, l);
          o !== null && (jt(o, t, l), Cr(o, t, l)), t = { cache: xc() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function YC(e, t, l) {
    var o = Xt();
    l = {
      lane: o,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Ka(e) ? yv(t, l) : (l = fc(e, t, l, o), l !== null && (jt(l, e, o), Sv(l, t, o)));
  }
  function hv(e, t, l) {
    var o = Xt();
    Or(e, t, l, o);
  }
  function Or(e, t, l, o) {
    var u = {
      lane: o,
      revertLane: 0,
      gesture: null,
      action: l,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (Ka(e)) yv(t, u);
    else {
      var c = e.alternate;
      if (e.lanes === 0 && (c === null || c.lanes === 0) && (c = t.lastRenderedReducer, c !== null))
        try {
          var p = t.lastRenderedState, b = c(p, l);
          if (u.hasEagerState = !0, u.eagerState = b, Gt(b, p))
            return Ta(e, t, u, 0), Ge === null && wa(), !1;
        } catch {
        } finally {
        }
      if (l = fc(e, t, u, o), l !== null)
        return jt(l, e, o), Sv(l, t, o), !0;
    }
    return !1;
  }
  function Xc(e, t, l, o) {
    if (o = {
      lane: 2,
      revertLane: Uf(),
      gesture: null,
      action: o,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, Ka(e)) {
      if (t) throw Error(a(479));
    } else
      t = fc(
        e,
        l,
        o,
        2
      ), t !== null && jt(t, e, 2);
  }
  function Ka(e) {
    var t = e.alternate;
    return e === Ce || t !== null && t === Ce;
  }
  function yv(e, t) {
    yo = Ia = !0;
    var l = e.pending;
    l === null ? t.next = t : (t.next = l.next, l.next = t), e.pending = t;
  }
  function Sv(e, t, l) {
    if ((l & 4194048) !== 0) {
      var o = t.lanes;
      o &= e.pendingLanes, l |= o, t.lanes = l, xp(e, l);
    }
  }
  var ka = {
    readContext: mt,
    use: Ya,
    useCallback: Qe,
    useContext: Qe,
    useEffect: Qe,
    useImperativeHandle: Qe,
    useLayoutEffect: Qe,
    useInsertionEffect: Qe,
    useMemo: Qe,
    useReducer: Qe,
    useRef: Qe,
    useState: Qe,
    useDebugValue: Qe,
    useDeferredValue: Qe,
    useTransition: Qe,
    useSyncExternalStore: Qe,
    useId: Qe,
    useHostTransitionStatus: Qe,
    useFormState: Qe,
    useActionState: Qe,
    useOptimistic: Qe,
    useMemoCache: Qe,
    useCacheRefresh: Qe,
    useEffectEvent: Qe
  }, xv = {
    readContext: mt,
    use: Ya,
    useCallback: function(e, t) {
      return Rt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: mt,
    useEffect: lv,
    useImperativeHandle: function(e, t, l) {
      l = l != null ? l.concat([e]) : null, Za(
        4194308,
        4,
        av.bind(null, t, e),
        l
      );
    },
    useLayoutEffect: function(e, t) {
      return Za(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      Za(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var l = Rt();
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
      var o = Rt();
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
      }, o.queue = e, e = e.dispatch = YC.bind(
        null,
        Ce,
        e
      ), [o.memoizedState, e];
    },
    useRef: function(e) {
      var t = Rt();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = Bc(e);
      var t = e.queue, l = hv.bind(null, Ce, t);
      return t.dispatch = l, [e.memoizedState, l];
    },
    useDebugValue: Ic,
    useDeferredValue: function(e, t) {
      var l = Rt();
      return qc(l, e, t);
    },
    useTransition: function() {
      var e = Bc(!1);
      return e = dv.bind(
        null,
        Ce,
        e.queue,
        !0,
        !1
      ), Rt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, l) {
      var o = Ce, u = Rt();
      if (_e) {
        if (l === void 0)
          throw Error(a(407));
        l = l();
      } else {
        if (l = t(), Ge === null)
          throw Error(a(349));
        (Ae & 127) !== 0 || Pm(o, t, l);
      }
      u.memoizedState = l;
      var c = { value: l, getSnapshot: t };
      return u.queue = c, lv(Im.bind(null, o, c, e), [
        e
      ]), o.flags |= 2048, xo(
        9,
        { destroy: void 0 },
        Gm.bind(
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
      var e = Rt(), t = Ge.identifierPrefix;
      if (_e) {
        var l = On, o = Tn;
        l = (o & ~(1 << 32 - Bt(o) - 1)).toString(32) + l, t = "_" + t + "R_" + l, l = qa++, 0 < l && (t += "H" + l.toString(32)), t += "_";
      } else
        l = $C++, t = "_" + t + "r_" + l.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: Yc,
    useFormState: Jm,
    useActionState: Jm,
    useOptimistic: function(e) {
      var t = Rt();
      t.memoizedState = t.baseState = e;
      var l = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = l, t = Xc.bind(
        null,
        Ce,
        !0,
        l
      ), l.dispatch = t, [e, t];
    },
    useMemoCache: Vc,
    useCacheRefresh: function() {
      return Rt().memoizedState = FC.bind(
        null,
        Ce
      );
    },
    useEffectEvent: function(e) {
      var t = Rt(), l = { impl: e };
      return t.memoizedState = l, function() {
        if ((je & 2) !== 0)
          throw Error(a(440));
        return l.impl.apply(void 0, arguments);
      };
    }
  }, bv = {
    readContext: mt,
    use: Ya,
    useCallback: sv,
    useContext: mt,
    useEffect: Gc,
    useImperativeHandle: uv,
    useInsertionEffect: ov,
    useLayoutEffect: rv,
    useMemo: cv,
    useReducer: Xa,
    useRef: nv,
    useState: function() {
      return Xa(sl);
    },
    useDebugValue: Ic,
    useDeferredValue: function(e, t) {
      var l = Je();
      return fv(
        l,
        Pe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Xa(sl)[0], t = Je().memoizedState;
      return [
        typeof e == "boolean" ? e : Tr(e),
        t
      ];
    },
    useSyncExternalStore: Bm,
    useId: mv,
    useHostTransitionStatus: Yc,
    useFormState: Wm,
    useActionState: Wm,
    useOptimistic: function(e, t) {
      var l = Je();
      return Ym(l, Pe, e, t);
    },
    useMemoCache: Vc,
    useCacheRefresh: vv,
    useEffectEvent: iv
  }, XC = {
    readContext: mt,
    use: Ya,
    useCallback: sv,
    useContext: mt,
    useEffect: Gc,
    useImperativeHandle: uv,
    useInsertionEffect: ov,
    useLayoutEffect: rv,
    useMemo: cv,
    useReducer: $c,
    useRef: nv,
    useState: function() {
      return $c(sl);
    },
    useDebugValue: Ic,
    useDeferredValue: function(e, t) {
      var l = Je();
      return Pe === null ? qc(l, e, t) : fv(
        l,
        Pe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = $c(sl)[0], t = Je().memoizedState;
      return [
        typeof e == "boolean" ? e : Tr(e),
        t
      ];
    },
    useSyncExternalStore: Bm,
    useId: mv,
    useHostTransitionStatus: Yc,
    useFormState: tv,
    useActionState: tv,
    useOptimistic: function(e, t) {
      var l = Je();
      return Pe !== null ? Ym(l, Pe, e, t) : (l.baseState = e, [e, l.queue.dispatch]);
    },
    useMemoCache: Vc,
    useCacheRefresh: vv,
    useEffectEvent: iv
  };
  function Zc(e, t, l, o) {
    t = e.memoizedState, l = l(o, t), l = l == null ? t : V({}, t, l), e.memoizedState = l, e.lanes === 0 && (e.updateQueue.baseState = l);
  }
  var Qc = {
    enqueueSetState: function(e, t, l) {
      e = e._reactInternals;
      var o = Xt(), u = Bl(o);
      u.payload = t, l != null && (u.callback = l), t = Pl(e, u, o), t !== null && (jt(t, e, o), Cr(t, e, o));
    },
    enqueueReplaceState: function(e, t, l) {
      e = e._reactInternals;
      var o = Xt(), u = Bl(o);
      u.tag = 1, u.payload = t, l != null && (u.callback = l), t = Pl(e, u, o), t !== null && (jt(t, e, o), Cr(t, e, o));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var l = Xt(), o = Bl(l);
      o.tag = 2, t != null && (o.callback = t), t = Pl(e, o, l), t !== null && (jt(t, e, l), Cr(t, e, l));
    }
  };
  function Cv(e, t, l, o, u, c, p) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(o, c, p) : t.prototype && t.prototype.isPureReactComponent ? !pr(l, o) || !pr(u, c) : !0;
  }
  function Ev(e, t, l, o) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(l, o), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(l, o), t.state !== e && Qc.enqueueReplaceState(t, t.state, null);
  }
  function ji(e, t) {
    var l = t;
    if ("ref" in t) {
      l = {};
      for (var o in t)
        o !== "ref" && (l[o] = t[o]);
    }
    if (e = e.defaultProps) {
      l === t && (l = V({}, l));
      for (var u in e)
        l[u] === void 0 && (l[u] = e[u]);
    }
    return l;
  }
  function _v(e) {
    Ra(e);
  }
  function Rv(e) {
    console.error(e);
  }
  function wv(e) {
    Ra(e);
  }
  function Ja(e, t) {
    try {
      var l = e.onUncaughtError;
      l(t.value, { componentStack: t.stack });
    } catch (o) {
      setTimeout(function() {
        throw o;
      });
    }
  }
  function Tv(e, t, l) {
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
  function Kc(e, t, l) {
    return l = Bl(l), l.tag = 3, l.payload = { element: null }, l.callback = function() {
      Ja(e, t);
    }, l;
  }
  function Ov(e) {
    return e = Bl(e), e.tag = 3, e;
  }
  function Av(e, t, l, o) {
    var u = l.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var c = o.value;
      e.payload = function() {
        return u(c);
      }, e.callback = function() {
        Tv(t, l, o);
      };
    }
    var p = l.stateNode;
    p !== null && typeof p.componentDidCatch == "function" && (e.callback = function() {
      Tv(t, l, o), typeof u != "function" && (Ql === null ? Ql = /* @__PURE__ */ new Set([this]) : Ql.add(this));
      var b = o.stack;
      this.componentDidCatch(o.value, {
        componentStack: b !== null ? b : ""
      });
    });
  }
  function ZC(e, t, l, o, u) {
    if (l.flags |= 32768, o !== null && typeof o == "object" && typeof o.then == "function") {
      if (t = l.alternate, t !== null && wi(
        t,
        l,
        u,
        !0
      ), l = vt.current, l !== null) {
        switch (l.tag) {
          case 31:
          case 13:
          case 19:
            return Ct === null ? Su() : l.alternate === null && Ke === 0 && (Ke = 3), l.flags &= -257, l.flags |= 65536, l.lanes = u, o === Ua ? l.flags |= 16384 : (t = l.updateQueue, t === null ? l.updateQueue = /* @__PURE__ */ new Set([o]) : t.add(o), Hf(e, o, u)), !1;
          case 22:
            return l.flags |= 65536, o === Ua ? l.flags |= 16384 : (t = l.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([o])
            }, l.updateQueue = t) : (l = t.retryQueue, l === null ? t.retryQueue = /* @__PURE__ */ new Set([o]) : l.add(o)), Hf(e, o, u)), !1;
        }
        throw Error(a(435, l.tag));
      }
      return Hf(e, o, u), Su(), !1;
    }
    if (_e)
      return t = vt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = u, o !== vc && (e = Error(a(422), { cause: o }), hr(tn(e, l)))) : (o !== vc && (t = Error(a(423), {
        cause: o
      }), hr(
        tn(t, l)
      )), e = e.current.alternate, e.flags |= 65536, u &= -u, e.lanes |= u, o = tn(o, l), u = Kc(
        e.stateNode,
        o,
        u
      ), wc(e, u), Ke !== 4 && (Ke = 2)), !1;
    var c = Error(a(520), { cause: o });
    if (c = tn(c, l), Lr === null ? Lr = [c] : Lr.push(c), Ke !== 4 && (Ke = 2), t === null) return !0;
    o = tn(o, l), l = t;
    do {
      switch (l.tag) {
        case 3:
          return l.flags |= 65536, e = u & -u, l.lanes |= e, e = Kc(l.stateNode, o, e), wc(l, e), !1;
        case 1:
          if (t = l.type, c = l.stateNode, (l.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || c !== null && typeof c.componentDidCatch == "function" && (Ql === null || !Ql.has(c))))
            return l.flags |= 65536, u &= -u, l.lanes |= u, u = Ov(u), Av(
              u,
              e,
              l,
              o
            ), wc(l, u), !1;
          break;
        case 22:
          if (l.memoizedState !== null)
            return l.flags |= 65536, !1;
      }
      l = l.return;
    } while (l !== null);
    return !1;
  }
  var kc = Error(a(461)), lt = !1;
  function rt(e, t, l, o) {
    t.child = e === null ? zm(t, null, l, o) : Mi(
      t,
      e.child,
      l,
      o
    );
  }
  function Dv(e, t, l, o, u) {
    l = l.render;
    var c = t.ref;
    if ("ref" in o) {
      var p = {};
      for (var b in o)
        b !== "ref" && (p[b] = o[b]);
    } else p = o;
    return Ti(t), o = zc(
      e,
      t,
      l,
      p,
      c,
      u
    ), b = jc(), e !== null && !lt ? (Hc(e, t, u), cl(e, t, u)) : (_e && b && Na(t), t.flags |= 1, rt(e, t, o, u), t.child);
  }
  function Nv(e, t, l, o, u) {
    if (e === null) {
      var c = l.type;
      return typeof c == "function" && !dc(c) && c.defaultProps === void 0 && l.compare === null ? (t.tag = 15, t.type = c, Mv(
        e,
        t,
        c,
        o,
        u
      )) : (e = Aa(
        l.type,
        null,
        o,
        t,
        t.mode,
        u
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (c = e.child, !rf(e, u)) {
      var p = c.memoizedProps;
      if (l = l.compare, l = l !== null ? l : pr, l(p, o) && e.ref === t.ref)
        return cl(e, t, u);
    }
    return t.flags |= 1, e = il(c, o), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Mv(e, t, l, o, u) {
    if (e !== null) {
      var c = e.memoizedProps;
      if (pr(c, o) && e.ref === t.ref)
        if (lt = !1, t.pendingProps = o = c, rf(e, u))
          (e.flags & 131072) !== 0 && (lt = !0);
        else
          return t.lanes = e.lanes, cl(e, t, u);
    }
    return Jc(
      e,
      t,
      l,
      o,
      u
    );
  }
  function zv(e, t, l, o) {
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
        return jv(
          e,
          t,
          c,
          l,
          o
        );
      }
      if ((l & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && La(
          t,
          c !== null ? c.cachePool : null
        ), c !== null ? Lm(t, c) : Oc(), Vm(t);
      else
        return o = t.lanes = 536870912, jv(
          e,
          t,
          c !== null ? c.baseLanes | l : l,
          l,
          o
        );
    } else
      c !== null ? (La(t, c.cachePool), Lm(t, c), ql(), t.memoizedState = null) : (e !== null && La(t, null), Oc(), ql());
    return rt(e, t, u, l), t.child;
  }
  function Ar(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function jv(e, t, l, o, u) {
    var c = Cc();
    return c = c === null ? null : { parent: tt._currentValue, pool: c }, t.memoizedState = {
      baseLanes: l,
      cachePool: c
    }, e !== null && La(t, null), Oc(), Vm(t), e !== null && wi(e, t, o, !0), t.childLanes = u, null;
  }
  function Wa(e, t) {
    return t = eu(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Hv(e, t, l) {
    return Mi(t, e.child, null, l), e = Wa(t, t.pendingProps), e.flags |= 2, It(t), t.memoizedState = null, e;
  }
  function QC(e, t, l) {
    var o = t.pendingProps, u = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (_e) {
        if (o.mode === "hidden")
          return e = Wa(t, o), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, Ar(null, e);
        if (Dc(t), (e = Ie) ? (e = ay(
          e,
          on
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: jl !== null ? { id: Tn, overflow: On } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = ym(e), l.return = t, t.child = l, ft = t, Ie = null)) : e = null, e === null) throw Ll(t);
        return t.lanes = 536870912, null;
      }
      return Wa(t, o);
    }
    var c = e.memoizedState;
    if (c !== null) {
      var p = c.dehydrated;
      if (Dc(t), u)
        if (t.flags & 256)
          t.flags &= -257, t = Hv(
            e,
            t,
            l
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(a(558));
      else if (lt || wi(e, t, l, !1), u = (l & e.childLanes) !== 0, lt || u) {
        if (Gl.current === null) {
          if (o = Ge, o !== null && (p = bp(o, l), p !== 0 && p !== c.retryLane))
            throw c.retryLane = p, Ci(e, p), jt(o, e, p), kc;
          Su();
        }
        t = Hv(
          e,
          t,
          l
        );
      } else
        e = c.treeContext, Ie = an(p.nextSibling), ft = t, _e = !0, Hl = null, on = !1, e !== null && bm(t, e), t = Wa(t, o), t.flags |= 134221824;
      return t;
    }
    return e = il(e.child, {
      mode: o.mode,
      children: o.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function bo(e, t) {
    var l = t.ref;
    if (l === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof l != "function" && typeof l != "object")
        throw Error(a(284));
      (e === null || e.ref !== l) && (t.flags |= 4194816);
    }
  }
  function Jc(e, t, l, o, u) {
    return Ti(t), l = zc(
      e,
      t,
      l,
      o,
      void 0,
      u
    ), o = jc(), e !== null && !lt ? (Hc(e, t, u), cl(e, t, u)) : (_e && o && Na(t), t.flags |= 1, rt(e, t, l, u), t.child);
  }
  function Lv(e, t, l, o, u, c) {
    return Ti(t), t.updateQueue = null, l = $m(
      t,
      o,
      l,
      u
    ), Um(e), o = jc(), e !== null && !lt ? (Hc(e, t, c), cl(e, t, c)) : (_e && o && Na(t), t.flags |= 1, rt(e, t, l, c), t.child);
  }
  function Vv(e, t, l, o, u) {
    if (Ti(t), t.stateNode === null) {
      var c = co, p = l.contextType;
      typeof p == "object" && p !== null && (c = mt(p)), c = new l(o, c), t.memoizedState = c.state !== null && c.state !== void 0 ? c.state : null, c.updater = Qc, t.stateNode = c, c._reactInternals = t, c = t.stateNode, c.props = o, c.state = t.memoizedState, c.refs = {}, _c(t), p = l.contextType, c.context = typeof p == "object" && p !== null ? mt(p) : co, c.state = t.memoizedState, p = l.getDerivedStateFromProps, typeof p == "function" && (Zc(
        t,
        l,
        p,
        o
      ), c.state = t.memoizedState), typeof l.getDerivedStateFromProps == "function" || typeof c.getSnapshotBeforeUpdate == "function" || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (p = c.state, typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount(), p !== c.state && Qc.enqueueReplaceState(c, c.state, null), _r(t, o, c, u), Er(), c.state = t.memoizedState), typeof c.componentDidMount == "function" && (t.flags |= 4194308), o = !0;
    } else if (e === null) {
      c = t.stateNode;
      var b = t.memoizedProps, T = ji(l, b);
      c.props = T;
      var H = c.context, G = l.contextType;
      p = co, typeof G == "object" && G !== null && (p = mt(G));
      var q = l.getDerivedStateFromProps;
      G = typeof q == "function" || typeof c.getSnapshotBeforeUpdate == "function", b = t.pendingProps !== b, G || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (b || H !== p) && Ev(
        t,
        c,
        o,
        p
      ), $l = !1;
      var N = t.memoizedState;
      c.state = N, _r(t, o, c, u), Er(), H = t.memoizedState, b || N !== H || $l ? (typeof q == "function" && (Zc(
        t,
        l,
        q,
        o
      ), H = t.memoizedState), (T = $l || Cv(
        t,
        l,
        T,
        o,
        N,
        H,
        p
      )) ? (G || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount()), typeof c.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof c.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = o, t.memoizedState = H), c.props = o, c.state = H, c.context = p, o = T) : (typeof c.componentDidMount == "function" && (t.flags |= 4194308), o = !1);
    } else {
      c = t.stateNode, Rc(e, t), p = t.memoizedProps, G = ji(l, p), c.props = G, q = t.pendingProps, N = c.context, H = l.contextType, T = co, typeof H == "object" && H !== null && (T = mt(H)), b = l.getDerivedStateFromProps, (H = typeof b == "function" || typeof c.getSnapshotBeforeUpdate == "function") || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (p !== q || N !== T) && Ev(
        t,
        c,
        o,
        T
      ), $l = !1, N = t.memoizedState, c.state = N, _r(t, o, c, u), Er();
      var P = t.memoizedState;
      p !== q || N !== P || $l || e !== null && e.dependencies !== null && ja(e.dependencies) ? (typeof b == "function" && (Zc(
        t,
        l,
        b,
        o
      ), P = t.memoizedState), (G = $l || Cv(
        t,
        l,
        G,
        o,
        N,
        P,
        T
      ) || e !== null && e.dependencies !== null && ja(e.dependencies)) ? (H || typeof c.UNSAFE_componentWillUpdate != "function" && typeof c.componentWillUpdate != "function" || (typeof c.componentWillUpdate == "function" && c.componentWillUpdate(o, P, T), typeof c.UNSAFE_componentWillUpdate == "function" && c.UNSAFE_componentWillUpdate(
        o,
        P,
        T
      )), typeof c.componentDidUpdate == "function" && (t.flags |= 4), typeof c.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof c.componentDidUpdate != "function" || p === e.memoizedProps && N === e.memoizedState || (t.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || p === e.memoizedProps && N === e.memoizedState || (t.flags |= 1024), t.memoizedProps = o, t.memoizedState = P), c.props = o, c.state = P, c.context = T, o = G) : (typeof c.componentDidUpdate != "function" || p === e.memoizedProps && N === e.memoizedState || (t.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || p === e.memoizedProps && N === e.memoizedState || (t.flags |= 1024), o = !1);
    }
    return c = o, bo(e, t), o = (t.flags & 128) !== 0, c || o ? (c = t.stateNode, l = o && typeof l.getDerivedStateFromError != "function" ? null : c.render(), t.flags |= 1, e !== null && o ? (t.child = Mi(
      t,
      e.child,
      null,
      u
    ), t.child = Mi(
      t,
      null,
      l,
      u
    )) : rt(e, t, l, u), t.memoizedState = c.state, e = t.child) : e = cl(
      e,
      t,
      u
    ), e;
  }
  function Uv(e, t, l, o) {
    return _i(), t.flags |= 256, rt(e, t, l, o), t.child;
  }
  var Wc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function ef(e) {
    return { baseLanes: e, cachePool: Tm() };
  }
  function tf(e, t, l) {
    return e = e !== null ? e.childLanes & ~l : 0, t && (e |= Yt), e;
  }
  function $v(e, t, l) {
    var o = t.pendingProps, u = !1, c = (t.flags & 128) !== 0, p;
    if ((p = c) || (p = e !== null && e.memoizedState === null ? !1 : (ht.current & 2) !== 0), p && (u = !0, t.flags &= -129), p = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (_e) {
        if (u ? Il(t) : ql(), (e = Ie) ? (e = ay(
          e,
          on
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: jl !== null ? { id: Tn, overflow: On } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, l = ym(e), l.return = t, t.child = l, ft = t, Ie = null)) : e = null, e === null) throw Ll(t);
        return td(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return c = o.children, o = o.fallback, u ? (ql(), u = t.mode, c = eu(
        { mode: "hidden", children: c },
        u
      ), o = Ei(
        o,
        u,
        l,
        null
      ), c.return = t, o.return = t, c.sibling = o, t.child = c, o = t.child, o.memoizedState = ef(l), o.childLanes = tf(
        e,
        p,
        l
      ), t.memoizedState = Wc, Ar(null, o)) : (Il(t), nf(t, c));
    }
    var b = e.memoizedState;
    if (b !== null) {
      var T = b.dehydrated;
      if (T !== null)
        return KC(
          e,
          t,
          c,
          p,
          o,
          T,
          b,
          l
        );
    }
    return u ? (ql(), u = o.fallback, c = t.mode, b = e.child, T = b.sibling, o = il(b, {
      mode: "hidden",
      children: o.children
    }), o.subtreeFlags = b.subtreeFlags & 1206910976, T !== null ? u = il(T, u) : (u = Ei(
      u,
      c,
      l,
      null
    ), u.flags |= 2), u.return = t, o.return = t, o.sibling = u, t.child = o, Ar(null, o), o = t.child, u = e.child.memoizedState, u === null ? u = ef(l) : (c = u.cachePool, c !== null ? (b = tt._currentValue, c = c.parent !== b ? { parent: b, pool: b } : c) : c = Tm(), u = {
      baseLanes: u.baseLanes | l,
      cachePool: c
    }), o.memoizedState = u, o.childLanes = tf(
      e,
      p,
      l
    ), t.memoizedState = Wc, Ar(e.child, o)) : (Il(t), l = e.child, e = l.sibling, l = il(l, {
      mode: "visible",
      children: o.children
    }), l.return = t, l.sibling = null, e !== null && (p = t.deletions, p === null ? (t.deletions = [e], t.flags |= 16) : p.push(e)), t.child = l, t.memoizedState = null, l);
  }
  function nf(e, t) {
    return t = eu(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function eu(e, t) {
    return e = Dt(22, e, null, t), e.lanes = 0, e;
  }
  function tu(e, t, l) {
    return Mi(t, e.child, null, l), e = nf(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function KC(e, t, l, o, u, c, p, b) {
    if (l)
      return t.flags & 256 ? (Il(t), t.flags &= -257, tu(
        e,
        t,
        b
      )) : t.memoizedState !== null ? (ql(), t.child = e.child, t.flags |= 128, null) : (ql(), c = u.fallback, p = t.mode, u = eu(
        { mode: "visible", children: u.children },
        p
      ), c = Ei(
        c,
        p,
        b,
        null
      ), c.flags |= 2, u.return = t, c.return = t, u.sibling = c, t.child = u, Mi(t, e.child, null, b), u = t.child, u.memoizedState = ef(b), u.childLanes = tf(
        e,
        o,
        b
      ), t.memoizedState = Wc, Ar(null, u));
    if (Il(t), td(c)) {
      if (o = c.nextSibling && c.nextSibling.dataset, o) var T = o.dgst;
      return o = T, o !== "" && (u = Error(a(419)), u.stack = "", u.digest = o, hr({ value: u, source: null, stack: null })), tu(
        e,
        t,
        b
      );
    }
    if (lt || wi(e, t, b, !1), o = (b & e.childLanes) !== 0, lt || o) {
      if (Gl.current !== null)
        return tu(
          e,
          t,
          b
        );
      if (o = Ge, o !== null && (u = bp(
        o,
        b
      ), u !== 0 && u !== p.retryLane))
        throw p.retryLane = u, Ci(e, u), jt(o, e, u), kc;
      return ed(c) || Su(), tu(
        e,
        t,
        b
      );
    }
    return ed(c) ? (t.flags |= 192, t.child = e.child, null) : (e = p.treeContext, Ie = an(c.nextSibling), ft = t, _e = !0, Hl = null, on = !1, e !== null && bm(t, e), t = nf(
      t,
      u.children
    ), t.flags |= 134221824, t);
  }
  function Bv(e, t, l) {
    e.lanes |= t;
    var o = e.alternate;
    o !== null && (o.lanes |= t), za(e.return, t, l);
  }
  function Pv(e) {
    for (var t = null; e !== null; ) {
      var l = e.alternate;
      l !== null && Ga(l) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function nu(e, t, l, o, u, c) {
    var p = e.memoizedState;
    p === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: o,
      tail: l,
      tailMode: u,
      treeForkCount: c
    } : (p.isBackwards = t, p.rendering = null, p.renderingStartTime = 0, p.last = o, p.tail = l, p.tailMode = u, p.treeForkCount = c);
  }
  function lf(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var l = t.sibling;
      t.sibling = e.child, e.child = t, t = l;
    }
  }
  function of(e, t, l) {
    var o = t.pendingProps, u = o.revealOrder, c = o.tail;
    o = o.children;
    var p = ht.current;
    if (t.flags & 128)
      return Rr(t, p), null;
    var b = (p & 2) !== 0;
    if (b ? (p = p & 1 | 2, t.flags |= 128) : p &= 1, Rr(t, p), u === "backwards" && e !== null ? (lf(e), rt(e, t, o, l), lf(e)) : rt(e, t, o, l), o = _e ? vr : 0, !b && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && Bv(e, l, t);
        else if (e.tag === 19)
          Bv(e, l, t);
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
        l = Pv(t.child), l === null ? (u = t.child, t.child = null) : (u = l.sibling, l.sibling = null, lf(t)), nu(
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
          if (e = u.alternate, e !== null && Ga(e) === null) {
            t.child = u;
            break;
          }
          e = u.sibling, u.sibling = l, l = u, u = e;
        }
        nu(
          t,
          !0,
          l,
          null,
          c,
          o
        );
        break;
      case "together":
        nu(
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
        l = Pv(t.child), l === null ? (u = t.child, t.child = null) : (u = l.sibling, l.sibling = null), nu(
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
  function Gv(e, t, l) {
    var o = t.pendingProps;
    return Vl(t, t.type, o.value), rt(e, t, o.children, l), t.child;
  }
  function cl(e, t, l) {
    if (e !== null && (t.dependencies = e.dependencies), Zl |= t.lanes, (l & t.childLanes) === 0)
      if (e !== null) {
        if (wi(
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
      for (e = t.child, l = il(e, e.pendingProps), t.child = l, l.return = t; e.sibling !== null; )
        e = e.sibling, l = l.sibling = il(e, e.pendingProps), l.return = t;
      l.sibling = null;
    }
    return t.child;
  }
  function rf(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && ja(e)));
  }
  function kC(e, t, l) {
    switch (t.tag) {
      case 3:
        aa(t, t.stateNode.containerInfo), Vl(t, tt, e.memoizedState.cache), _i();
        break;
      case 27:
      case 5:
        Ms(t);
        break;
      case 4:
        aa(t, t.stateNode.containerInfo);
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
          return t.flags |= 128, Dc(t), null;
        break;
      case 13:
        var o = t.memoizedState;
        if (o !== null) {
          if (o.dehydrated !== null)
            return Il(t), t.flags |= 128, null;
          o = wi(
            e,
            t,
            l,
            !1
          );
          var u = t.child.childLanes;
          return o || (l & u) !== 0 ? $v(e, t, l) : (Il(t), e = cl(
            e,
            t,
            l
          ), e !== null ? e.sibling : null);
        }
        Il(t);
        break;
      case 19:
        if (t.flags & 128)
          return of(
            e,
            t,
            l
          );
        if (u = (e.flags & 128) !== 0, o = (l & t.childLanes) !== 0, o || (wi(
          e,
          t,
          l,
          !1
        ), o = (l & t.childLanes) !== 0), u) {
          if (o)
            return of(
              e,
              t,
              l
            );
          t.flags |= 128;
        }
        if (u = t.memoizedState, u !== null && (u.rendering = null, u.tail = null, u.lastEffect = null), Rr(t, ht.current), o) break;
        return null;
      case 22:
        return t.lanes = 0, zv(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        Vl(t, tt, e.memoizedState.cache);
    }
    return cl(e, t, l);
  }
  function Iv(e, t, l) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        lt = !0;
      else {
        if (!rf(e, l) && (t.flags & 128) === 0)
          return lt = !1, kC(
            e,
            t,
            l
          );
        lt = (e.flags & 131072) !== 0;
      }
    else
      lt = !1, _e && (t.flags & 1048576) !== 0 && xm(t, vr, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var o = t.pendingProps;
          if (e = Di(t.elementType), t.type = e, typeof e == "function")
            dc(e) ? (o = ji(e, o), t.tag = 1, t = Vv(
              null,
              t,
              e,
              o,
              l
            )) : (t.tag = 0, t = Jc(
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
                t.tag = 11, t = Dv(
                  null,
                  t,
                  e,
                  o,
                  l
                );
                break e;
              } else if (u === ce) {
                t.tag = 14, t = Nv(
                  null,
                  t,
                  e,
                  o,
                  l
                );
                break e;
              } else if (u === de) {
                t.tag = 10, t.type = e, t = Gv(
                  null,
                  t,
                  l
                );
                break e;
              }
            }
            throw t = be(e) || e, Error(a(306, t, ""));
          }
        }
        return t;
      case 0:
        return Jc(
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
        ), Vv(
          e,
          t,
          o,
          u,
          l
        );
      case 3:
        e: {
          if (aa(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(a(387));
          o = t.pendingProps;
          var c = t.memoizedState;
          u = c.element, Rc(e, t), _r(t, o, null, l);
          var p = t.memoizedState;
          if (o = p.cache, Vl(t, tt, o), o !== c.cache && Sc(
            t,
            [tt],
            l,
            !0
          ), Er(), o = p.element, c.isDehydrated)
            if (c = {
              element: o,
              isDehydrated: !1,
              cache: p.cache
            }, t.updateQueue.baseState = c, t.memoizedState = c, t.flags & 256) {
              t = Uv(
                e,
                t,
                o,
                l
              );
              break e;
            } else if (o !== u) {
              u = tn(
                Error(a(424)),
                t
              ), hr(u), t = Uv(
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
              for (Ie = an(e.firstChild), ft = t, _e = !0, Hl = null, on = !0, l = zm(
                t,
                null,
                o,
                l
              ), t.child = l; l; )
                l.flags = l.flags & -3 | 134221824, l = l.sibling;
            }
          else {
            if (_i(), o === u) {
              t = cl(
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
        return bo(e, t), e === null ? (l = py(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = l : _e || (t.stateNode = Xh(
          t.type,
          t.pendingProps,
          Rn.current,
          t
        )) : t.memoizedState = py(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return Ms(t), e === null && _e && (o = t.stateNode = cy(
          t.type,
          t.pendingProps,
          Rn.current
        ), ft = t, on = !0, u = Ie, Jl(t.type) ? (nd = u, Ie = an(o.firstChild)) : Ie = u), rt(
          e,
          t,
          t.pendingProps.children,
          l
        ), bo(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && _e && ((u = o = Ie) && (o = FE(
          o,
          t.type,
          t.pendingProps,
          on
        ), o !== null ? (t.stateNode = o, ft = t, Ie = an(o.firstChild), on = !1, u = !0) : u = !1), u || Ll(t)), Ms(t), u = t.type, c = t.pendingProps, p = e !== null ? e.memoizedProps : null, o = c.children, Xf(u, c) ? o = null : p !== null && Xf(u, p) && (t.flags |= 32), t.memoizedState !== null && (u = zc(
          e,
          t,
          BC,
          null,
          null,
          l
        ), $o._currentValue = u), bo(e, t), rt(e, t, o, l), t.child;
      case 6:
        return e === null && _e && ((e = l = Ie) && (l = YE(
          l,
          t.pendingProps,
          on
        ), l !== null ? (t.stateNode = l, ft = t, Ie = null, e = !0) : e = !1), e || Ll(t)), null;
      case 13:
        return $v(e, t, l);
      case 4:
        return aa(
          t,
          t.stateNode.containerInfo
        ), o = t.pendingProps, e === null ? t.child = Mi(
          t,
          null,
          o,
          l
        ) : rt(e, t, o, l), t.child;
      case 11:
        return Dv(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 7:
        return o = t.pendingProps, bo(e, t), rt(e, t, o, l), t.child;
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
        return Gv(e, t, l);
      case 9:
        return u = t.type._context, o = t.pendingProps.children, Ti(t), u = mt(u), o = o(u), t.flags |= 1, rt(e, t, o, l), t.child;
      case 14:
        return Nv(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 15:
        return Mv(
          e,
          t,
          t.type,
          t.pendingProps,
          l
        );
      case 19:
        return of(e, t, l);
      case 31:
        return QC(e, t, l);
      case 22:
        return zv(
          e,
          t,
          l,
          t.pendingProps
        );
      case 24:
        return Ti(t), o = mt(tt), e === null ? (u = Cc(), u === null && (u = Ge, c = xc(), u.pooledCache = c, c.refCount++, c !== null && (u.pooledCacheLanes |= l), u = c), t.memoizedState = { parent: o, cache: u }, _c(t), Vl(t, tt, u)) : ((e.lanes & l) !== 0 && (Rc(e, t), _r(t, null, null, l), Er()), u = e.memoizedState, c = t.memoizedState, u.parent !== o ? (u = { parent: o, cache: o }, t.memoizedState = u, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = u), Vl(t, tt, o)) : (o = c.cache, Vl(t, tt, o), o !== u.cache && Sc(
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
        }), o = t.pendingProps, o.name != null && o.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : _e && Na(t), e !== null && e.memoizedProps.name !== o.name ? t.flags |= 4194816 : bo(e, t), rt(e, t, o.children, l), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(a(156, t.tag));
  }
  function fl(e) {
    e.flags |= 4;
  }
  function af(e, t, l, o, u) {
    var c;
    if ((c = (e.mode & 32) !== 0) && (c = l === null ? yy(t, o) : yy(t, o) && (o.src !== l.src || o.srcSet !== l.srcSet)), c) {
      if (e.flags |= 16777216, (u & 335544128) === u)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (_h()) e.flags |= 8192;
        else
          throw Ni = Ua, Ec;
    } else e.flags &= -16777217;
  }
  function qv(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !Sy(t))
      if (_h()) e.flags |= 8192;
      else
        throw Ni = Ua, Ec;
  }
  function lu(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? yp() : 536870912, e.lanes |= t, wo |= t);
  }
  function Dr(e, t) {
    if (!_e)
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
  function qe(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, l = 0, o = 0;
    if (t)
      for (var u = e.child; u !== null; )
        l |= u.lanes | u.childLanes, o |= u.subtreeFlags & 1206910976, o |= u.flags & 1206910976, u.return = e, u = u.sibling;
    else
      for (u = e.child; u !== null; )
        l |= u.lanes | u.childLanes, o |= u.subtreeFlags, o |= u.flags, u.return = e, u = u.sibling;
    return e.subtreeFlags |= o, e.childLanes = l, t;
  }
  function JC(e, t, l) {
    var o = t.pendingProps;
    switch (mc(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return qe(t), null;
      case 1:
        return qe(t), null;
      case 3:
        return l = t.stateNode, o = null, e !== null && (o = e.memoizedState.cache), t.memoizedState.cache !== o && (t.flags |= 2048), al(tt), ki(), l.pendingContext && (l.context = l.pendingContext, l.pendingContext = null), (e === null || e.child === null) && (po(t) ? fl(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, hc())), qe(t), null;
      case 26:
        var u = t.type, c = t.memoizedState;
        return e === null ? (fl(t), c !== null ? (qe(t), qv(t, c)) : (qe(t), af(
          t,
          u,
          null,
          o,
          l
        ))) : c ? c !== e.memoizedState ? (fl(t), qe(t), qv(t, c)) : (qe(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== o && fl(t), qe(t), af(
          t,
          u,
          e,
          o,
          l
        )), null;
      case 27:
        if (ua(t), l = Rn.current, u = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== o && fl(t);
        else {
          if (!o) {
            if (t.stateNode === null)
              throw Error(a(166));
            return qe(t), t.subtreeFlags &= -33554433, null;
          }
          e = Jt.current, po(t) ? Cm(t) : (e = cy(u, o, l), t.stateNode = e, fl(t));
        }
        return qe(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (ua(t), u = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== o && fl(t);
        else {
          if (!o) {
            if (t.stateNode === null)
              throw Error(a(166));
            return qe(t), t.subtreeFlags &= -33554433, null;
          }
          if (c = Jt.current, po(t))
            Cm(t);
          else {
            var p = Pr(
              Rn.current
            );
            switch (c) {
              case 1:
                c = p.createElementNS(
                  "http://www.w3.org/2000/svg",
                  u
                );
                break;
              case 2:
                c = p.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  u
                );
                break;
              default:
                switch (u) {
                  case "svg":
                    c = p.createElementNS(
                      "http://www.w3.org/2000/svg",
                      u
                    );
                    break;
                  case "math":
                    c = p.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      u
                    );
                    break;
                  case "script":
                    c = p.createElement("div"), c.innerHTML = "<script><\/script>", c = c.removeChild(
                      c.firstChild
                    );
                    break;
                  case "select":
                    c = typeof o.is == "string" ? p.createElement("select", {
                      is: o.is
                    }) : p.createElement("select"), o.multiple ? c.multiple = !0 : o.size && (c.size = o.size);
                    break;
                  default:
                    c = typeof o.is == "string" ? p.createElement(u, { is: o.is }) : p.createElement(u);
                }
            }
            c[pt] = t, c[At] = o;
            e: for (p = t.child; p !== null; ) {
              if (p.tag === 5 || p.tag === 6)
                c.appendChild(p.stateNode);
              else if (p.tag !== 4 && p.tag !== 27 && p.child !== null) {
                p.child.return = p, p = p.child;
                continue;
              }
              if (p === t) break e;
              for (; p.sibling === null; ) {
                if (p.return === null || p.return === t)
                  break e;
                p = p.return;
              }
              p.sibling.return = p.return, p = p.sibling;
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
            o && fl(t);
          }
        }
        return qe(t), t.subtreeFlags &= -33554433, af(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          l
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== o && fl(t);
        else {
          if (typeof o != "string" && t.stateNode === null)
            throw Error(a(166));
          if (e = Rn.current, po(t)) {
            if (e = t.stateNode, l = t.memoizedProps, o = null, u = ft, u !== null)
              switch (u.tag) {
                case 27:
                case 5:
                  o = u.memoizedProps;
              }
            e[pt] = t, e = !!(e.nodeValue === l || o !== null && o.suppressHydrationWarning === !0 || Ih(e.nodeValue, l)), e || Ll(t, !0);
          } else
            e = Pr(e).createTextNode(
              o
            ), e[pt] = t, t.stateNode = e;
        }
        return qe(t), null;
      case 31:
        if (l = t.memoizedState, e === null || e.memoizedState !== null) {
          if (o = po(t), l !== null) {
            if (e === null) {
              if (!o) throw Error(a(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(a(557));
              e[pt] = t;
            } else
              _i(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            qe(t), e = !1;
          } else
            l = hc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = l), e = !0;
          if (!e)
            return t.flags & 256 ? (It(t), t) : (It(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(a(558));
        }
        return qe(t), null;
      case 13:
        if (o = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (u = po(t), o !== null && o.dehydrated !== null) {
            if (e === null) {
              if (!u) throw Error(a(318));
              if (u = t.memoizedState, u = u !== null ? u.dehydrated : null, !u) throw Error(a(317));
              u[pt] = t;
            } else
              _i(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            qe(t), u = !1;
          } else
            u = hc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = u), u = !0;
          if (!u)
            return t.flags & 256 ? (It(t), t) : (It(t), null);
        }
        return It(t), (t.flags & 128) !== 0 ? (t.lanes = l, t) : (l = o !== null, e = e !== null && e.memoizedState !== null, l && (o = t.child, u = null, o.alternate !== null && o.alternate.memoizedState !== null && o.alternate.memoizedState.cachePool !== null && (u = o.alternate.memoizedState.cachePool.pool), c = null, o.memoizedState !== null && o.memoizedState.cachePool !== null && (c = o.memoizedState.cachePool.pool), c !== u && (o.flags |= 2048)), l !== e && l && (t.child.flags |= 8192), lu(t, t.updateQueue), qe(t), null);
      case 4:
        return ki(), e === null && Gf(t.stateNode.containerInfo), t.flags |= 67108864, qe(t), null;
      case 10:
        return al(t.type), qe(t), null;
      case 19:
        if (Nc(t), o = t.memoizedState, o === null) return qe(t), null;
        if (u = (t.flags & 128) !== 0, c = o.rendering, c === null)
          if (u) Dr(o, !1);
          else {
            if (Ke !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (c = Ga(e), c !== null) {
                  for (t.flags |= 128, Dr(o, !1), e = c.updateQueue, t.updateQueue = e, lu(t, e), t.subtreeFlags = 0, e = l, l = t.child; l !== null; )
                    hm(l, e), l = l.sibling;
                  return Rr(
                    t,
                    ht.current & 1 | 2
                  ), _e && ol(t, o.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            o.tail !== null && Ut() > mu && (t.flags |= 128, u = !0, Dr(o, !1), t.lanes = 4194304);
          }
        else {
          if (!u)
            if (e = Ga(c), e !== null) {
              if (t.flags |= 128, u = !0, e = e.updateQueue, t.updateQueue = e, lu(t, e), Dr(o, !0), o.tail === null && o.tailMode !== "collapsed" && o.tailMode !== "visible" && !c.alternate && !_e)
                return qe(t), null;
            } else
              2 * Ut() - o.renderingStartTime > mu && l !== 536870912 && (t.flags |= 128, u = !0, Dr(o, !1), t.lanes = 4194304);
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
          return o.rendering = e, o.tail = e.sibling, o.renderingStartTime = Ut(), e.sibling = null, c = ht.current, c = u ? c & 1 | 2 : c & 1, o.tailMode === "visible" || o.tailMode === "collapsed" || !l || _e ? Rr(t, c) : (l = c, Me(vt, t), Me(ht, l), Ct === null && (Ct = t)), _e && ol(t, o.treeForkCount), e;
        }
        return qe(t), null;
      case 22:
      case 23:
        return It(t), Ac(), o = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== o && (t.flags |= 8192) : o && (t.flags |= 8192), o ? (l & 536870912) !== 0 && (t.flags & 128) === 0 && (qe(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : qe(t), l = t.updateQueue, l !== null && lu(t, l.retryQueue), l = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), o = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (o = t.memoizedState.cachePool.pool), o !== l && (t.flags |= 2048), e !== null && Ye(Ai), null;
      case 24:
        return l = null, e !== null && (l = e.memoizedState.cache), t.memoizedState.cache !== l && (t.flags |= 2048), al(tt), qe(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, qe(t), null;
    }
    throw Error(a(156, t.tag));
  }
  function WC(e, t) {
    switch (mc(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return al(tt), ki(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return ua(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (It(t), t.alternate === null)
            throw Error(a(340));
          _i();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (It(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(a(340));
          _i();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return Nc(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return ki(), null;
      case 10:
        return al(t.type), null;
      case 22:
      case 23:
        return It(t), Ac(), e !== null && Ye(Ai), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return al(tt), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Fv(e, t) {
    switch (mc(t), t.tag) {
      case 3:
        al(tt), ki();
        break;
      case 26:
      case 27:
      case 5:
        ua(t);
        break;
      case 4:
        ki();
        break;
      case 31:
        t.memoizedState !== null && It(t);
        break;
      case 13:
        It(t);
        break;
      case 19:
        Nc(t);
        break;
      case 10:
        al(t.type);
        break;
      case 22:
      case 23:
        It(t), Ac(), e !== null && Ye(Ai);
        break;
      case 24:
        al(tt);
    }
  }
  function Nr(e, t) {
    try {
      var l = t.updateQueue, o = l !== null ? l.lastEffect : null;
      if (o !== null) {
        var u = o.next;
        l = u;
        do {
          if ((l.tag & e) === e) {
            o = void 0;
            var c = l.create, p = l.inst;
            o = c(), p.destroy = o;
          }
          l = l.next;
        } while (l !== u);
      }
    } catch (b) {
      Ue(t, t.return, b);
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
            var p = o.inst, b = p.destroy;
            if (b !== void 0) {
              p.destroy = void 0, u = t;
              var T = l, H = b;
              try {
                H();
              } catch (G) {
                Ue(
                  u,
                  T,
                  G
                );
              }
            }
          }
          o = o.next;
        } while (o !== c);
      }
    } catch (G) {
      Ue(t, t.return, G);
    }
  }
  function Yv(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var l = e.stateNode;
      try {
        Hm(t, l);
      } catch (o) {
        Ue(e, e.return, o);
      }
    }
  }
  function Xv(e, t, l) {
    l.props = ji(
      e.type,
      e.memoizedProps
    ), l.state = e.memoizedState;
    try {
      l.componentWillUnmount();
    } catch (o) {
      Ue(e, t, o);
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
            var u = e.stateNode, c = nl(e.memoizedProps, u);
            (u.ref === null || u.ref.name !== c) && (u.ref = ey(c)), o = u.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var p = new Zt(e);
              h(
                e.child,
                !1,
                IE,
                p,
                void 0,
                void 0
              ), e.stateNode = p;
            }
            o = e.stateNode;
            break;
          default:
            o = e.stateNode;
        }
        typeof l == "function" ? e.refCleanup = l(o) : l.current = o;
      }
    } catch (b) {
      Ue(e, t, b);
    }
  }
  function yt(e, t) {
    var l = e.ref, o = e.refCleanup;
    if (l !== null)
      if (typeof o == "function")
        try {
          o();
        } catch (u) {
          Ue(e, t, u);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof l == "function")
        try {
          l(null);
        } catch (u) {
          Ue(e, t, u);
        }
      else l.current = null;
  }
  function iu(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var l = 0; l < t.length; l++)
        ry(
          e.stateNode,
          t[l]
        );
  }
  function Zv(e) {
    for (var t = e.return; t !== null && (sf(t) && ry(e.stateNode, t.stateNode), !uf(t)); )
      t = t.return;
  }
  function Mr(e) {
    for (var t = e.return; t !== null && (sf(t) && qE(e.stateNode, t.stateNode), !uf(t)); )
      t = t.return;
  }
  function uf(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function sf(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function cf(e) {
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
      Ue(e, e.return, u);
    }
  }
  function ff(e, t, l) {
    try {
      var o = e.stateNode;
      RE(o, e.type, l, t), o[At] = t;
    } catch (u) {
      Ue(e, e.return, u);
    }
  }
  function Qv(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && Jl(e.type) || e.tag === 4;
  }
  function df(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Qv(e.return)) return null;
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
      u = e.stateNode, t ? (l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l).insertBefore(u, t) : (t = l.nodeType === 9 ? l.body : l.nodeName === "HTML" ? l.ownerDocument.body : l, t.appendChild(u), l = l._reactRootContainer, l != null || t.onclick !== null || (t.onclick = wn)), iu(e, o), ze = !0;
    else if (u !== 4 && (u === 27 && (iu(e, o), o = null, Jl(e.type) && (l = e.stateNode, t = null)), e = e.child, e !== null))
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
  function ou(e, t, l, o) {
    var u = e.tag;
    if (u === 5 || u === 6)
      u = e.stateNode, t ? l.insertBefore(u, t) : l.appendChild(u), iu(e, o), ze = !0;
    else if (u !== 4 && (u === 27 && (iu(e, o), o = null, Jl(e.type) && (l = e.stateNode)), e = e.child, e !== null))
      for (ou(
        e,
        t,
        l,
        o
      ), e = e.sibling; e !== null; )
        ou(
          e,
          t,
          l,
          o
        ), e = e.sibling;
  }
  function Kv(e) {
    var t = e.stateNode, l = e.memoizedProps;
    try {
      for (var o = e.type, u = t.attributes; u.length; )
        t.removeAttributeNode(u[0]);
      St(t, o, l), t[pt] = e, t[At] = l;
    } catch (c) {
      Ue(e, e.return, c);
    }
  }
  var ru = !1, qt = null;
  function kv(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (ru = !0);
  }
  var Dn = null;
  function Jv() {
    var e = Dn;
    return Dn = null, e;
  }
  var Nt = 0;
  function Co(e, t, l, o, u) {
    return Nt = 0, Wv(
      e.child,
      t,
      l,
      o,
      u
    );
  }
  function Wv(e, t, l, o, u) {
    for (var c = !1; e !== null; ) {
      if (e.tag === 5) {
        var p = e.stateNode;
        if (o !== null) {
          var b = Kf(p);
          o.push(b), b.view && (c = !0);
        } else
          c || Kf(p).view && (c = !0);
        ru = !0, Jh(
          p,
          Nt === 0 ? t : t + "_" + Nt,
          l
        ), Nt++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && u || Wv(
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
      e.tag === 5 ? Wh(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || Nn(
        e.child,
        t
      )), e = e.sibling;
  }
  function au(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (au(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(a(544));
          var l = t.name;
          t = ll(t.default, t.share), t !== "none" && (Co(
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
  function pf(e, t) {
    if (e.tag === 30) {
      var l = e.stateNode, o = e.memoizedProps, u = nl(o, l), c = ll(
        o.default,
        l.paired ? o.share : o.enter
      );
      c !== "none" ? Co(e, u, c, null, !1) ? (au(e), l.paired || t || Do(e, o.onEnter)) : Nn(e.child, !1) : au(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        pf(e, t), e = e.sibling;
    else au(e);
  }
  function mf(e) {
    if (qt !== null && qt.size !== 0) {
      var t = qt;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var l = e.memoizedProps, o = l.name;
              if (o != null && o !== "auto") {
                var u = t.get(o);
                if (u !== void 0) {
                  var c = ll(
                    l.default,
                    l.share
                  );
                  if (c !== "none" && (Co(
                    e,
                    o,
                    c,
                    null,
                    !1
                  ) ? (c = e.stateNode, u.paired = c, c.paired = u, Do(e, l.onShare)) : Nn(e.child, !1)), t.delete(o), t.size === 0) break;
                }
              }
            }
            mf(e);
          }
          e = e.sibling;
        }
    }
  }
  function vf(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, l = nl(t, e.stateNode), o = qt !== null ? qt.get(l) : void 0, u = ll(
        t.default,
        o !== void 0 ? t.share : t.exit
      );
      u !== "none" && (Co(e, l, u, null, !1) ? o !== void 0 ? (u = e.stateNode, o.paired = u, u.paired = o, qt.delete(l), Do(e, t.onShare)) : Do(e, t.onExit) : Nn(e.child, !1)), qt !== null && mf(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        vf(e), e = e.sibling;
    else
      qt !== null && mf(e);
  }
  function eh(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, l = nl(t, e.stateNode);
        t = ll(t.default, t.update), e.flags &= -5, t !== "none" && Co(
          e,
          l,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && eh(e);
      e = e.sibling;
    }
  }
  function hf(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, Nn(e.child, !1));
          }
          hf(e);
        }
        e = e.sibling;
      }
  }
  function uu(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, Nn(e.child, !1), hf(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        uu(e), e = e.sibling;
    else hf(e);
  }
  function th(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? Nn(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && th(e), e = e.sibling;
  }
  function yf(e, t, l, o, u, c, p) {
    for (var b = !1; t !== null; ) {
      if (t.tag === 5) {
        var T = t.stateNode;
        if (c !== null && Nt < c.length) {
          var H = c[Nt], G = Kf(T);
          (H.view || G.view) && (b = !0);
          var q;
          if (q = (e.flags & 4) === 0)
            if (G.clip) q = !0;
            else {
              q = H.rect;
              var N = G.rect;
              q = q.y !== N.y || q.x !== N.x || q.height !== N.height || q.width !== N.width;
            }
          q && (e.flags |= 4), G.abs ? G = !H.abs : (H = H.rect, G = G.rect, G = H.height !== G.height || H.width !== G.width), G && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && Jh(
          T,
          Nt === 0 ? l : l + "_" + Nt,
          u
        ), b && (e.flags & 4) !== 0 || (Dn === null && (Dn = []), Dn.push(
          T,
          Nt === 0 ? o : o + "_" + Nt,
          t.memoizedProps
        )), Nt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && p ? e.flags |= t.flags & 32 : yf(
        e,
        t.child,
        l,
        o,
        u,
        c,
        p
      ) && (b = !0));
      t = t.sibling;
    }
    return b;
  }
  function nh(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var l = e.memoizedProps, o = e.stateNode, u = nl(l, o), c = ll(l.default, l.update), p;
        p = e.memoizedState, e.memoizedState = null, o = e;
        var b = e.child;
        Nt = 0, u = yf(
          o,
          b,
          u,
          u,
          c,
          p,
          !1
        ), (e.flags & 4) !== 0 && u && Do(e, l.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && nh(e);
      e = e.sibling;
    }
  }
  var dt = !1, Le = !1, Mn = !1, Sf = !1, lh = typeof WeakSet == "function" ? WeakSet : Set, gt = null, zn = !1, zr = !1, su = !1, xf = !1;
  function eE(e, t, l) {
    if (e = e.containerInfo, Ff = Bo, e = am(e), oc(e)) {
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
            var c = u.anchorOffset, p = u.focusNode;
            u = u.focusOffset;
            try {
              o.nodeType, p.nodeType;
            } catch {
              o = null;
              break e;
            }
            var b = 0, T = -1, H = -1, G = 0, q = 0, N = e, P = null;
            t: for (; ; ) {
              for (var J; N !== o || c !== 0 && N.nodeType !== 3 || (T = b + c), N !== p || u !== 0 && N.nodeType !== 3 || (H = b + u), N.nodeType === 3 && (b += N.nodeValue.length), (J = N.firstChild) !== null; )
                P = N, N = J;
              for (; ; ) {
                if (N === e) break t;
                if (P === o && ++G === c && (T = b), P === p && ++q === u && (H = b), (J = N.nextSibling) !== null) break;
                N = P, P = N.parentNode;
              }
              N = J;
            }
            o = T === -1 || H === -1 ? null : { start: T, end: H };
          } else o = null;
        }
      o = o || { start: 0, end: 0 };
    } else o = null;
    for (Yf = { focusedElem: e, selectionRange: o }, Bo = !1, l = (l & 335544064) === l, gt = t, t = l ? 9270 : 1024; gt !== null; ) {
      if (e = gt, l && (o = e.deletions, o !== null))
        for (c = 0; c < o.length; c++)
          l && vf(o[c]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        l && kv(e), cu(l);
      else {
        if (e.tag === 22) {
          if (o = e.alternate, e.memoizedState !== null) {
            o !== null && o.memoizedState === null && l && vf(o), cu(l);
            continue;
          } else if (o !== null && o.memoizedState !== null) {
            l && kv(e), cu(l);
            continue;
          }
        }
        o = e.child, (e.subtreeFlags & t) !== 0 && o !== null ? (o.return = e, gt = o) : (l && eh(e), cu(l));
      }
    }
    qt = null;
  }
  function cu(e) {
    for (; gt !== null; ) {
      var t = gt, l = e, o = t.alternate, u = t.flags;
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
              var p = ji(
                t.type,
                u
              );
              l = c.getSnapshotBeforeUpdate(
                p,
                o
              ), c.__reactInternalSnapshotBeforeUpdate = l;
            } catch (b) {
              Ue(t, t.return, b);
            }
          }
          break;
        case 3:
          if ((u & 1024) !== 0) {
            if (o = t.stateNode.containerInfo, l = o.nodeType, l === 9)
              Wf(o);
            else if (l === 1)
              switch (o.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Wf(o);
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
          l && o !== null && (l = nl(
            o.memoizedProps,
            o.stateNode
          ), u = t.memoizedProps, u = ll(u.default, u.update), u !== "none" && Co(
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
        o.return = t.return, gt = o;
        break;
      }
      gt = t.return;
    }
  }
  function ih(e, t, l) {
    var o = l.flags;
    switch (l.tag) {
      case 0:
      case 11:
      case 15:
        jn(e, l), o & 4 && Nr(5, l);
        break;
      case 1:
        if (jn(e, l), o & 4)
          if (e = l.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (p) {
              Ue(l, l.return, p);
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
            } catch (p) {
              Ue(
                l,
                l.return,
                p
              );
            }
          }
        o & 64 && Yv(l), o & 512 && An(l, l.return);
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
            Hm(e, t);
          } catch (p) {
            Ue(l, l.return, p);
          }
        }
        break;
      case 27:
        t === null && o & 4 && Kv(l);
      case 26:
      case 5:
        jn(e, l), t === null && o & 4 && cf(l), o & 512 && An(l, l.return);
        break;
      case 12:
        jn(e, l);
        break;
      case 31:
        jn(e, l), o & 4 && uh(e, l);
        break;
      case 13:
        jn(e, l), o & 4 && sh(e, l), o & 64 && (e = l.memoizedState, e !== null && (e = e.dehydrated, e !== null && (l = dE.bind(
          null,
          l
        ), XE(e, l))));
        break;
      case 22:
        if (o = l.memoizedState !== null || dt, !o) {
          var c = t !== null && t.memoizedState !== null || Le;
          t = dt, u = Le, dt = o, (Le = c) && !u ? (o = 2, (l.subtreeFlags & 8772) !== 0 && (o |= 1), hn(
            e,
            l,
            o
          )) : jn(e, l), dt = t, Le = u;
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
  function bf(e, t) {
    for (e = e.child; e !== null; )
      oh(e, t), e = e.sibling;
  }
  function oh(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var l = e.stateNode;
          if (t) {
            var o = l.style;
            typeof o.setProperty == "function" ? o.setProperty("display", "none", "important") : o.display = "none";
          } else {
            var u = e.stateNode, c = e.memoizedProps.style, p = c != null && c.hasOwnProperty("display") ? c.display : null;
            u.style.display = p == null || typeof p == "boolean" ? "" : ("" + p).trim();
          }
        } catch (T) {
          Ue(e, e.return, T);
        }
        Cf(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, ze = !0;
        } catch (T) {
          Ue(e, e.return, T);
        }
        break;
      case 18:
        try {
          var b = e.stateNode;
          t ? kh(b, !0) : kh(e.stateNode, !1);
        } catch (T) {
          Ue(e, e.return, T);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && bf(e, t);
        break;
      default:
        bf(e, t);
    }
  }
  function Cf(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var l = e, o = t;
          switch (l.tag) {
            case 4:
              oh(l, o);
              break e;
            case 22:
              l.memoizedState === null && Cf(l, o);
              break e;
            default:
              Cf(l, o);
          }
        }
        e = e.sibling;
      }
  }
  function rh(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, rh(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && ma(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Xe = null, Mt = !1;
  function mn(e, t, l) {
    for (l = l.child; l !== null; )
      ah(e, t, l), l = l.sibling;
  }
  function ah(e, t, l) {
    if ($t && typeof $t.onCommitFiberUnmount == "function")
      try {
        $t.onCommitFiberUnmount(nr, l);
      } catch {
      }
    switch (l.tag) {
      case 26:
        Le || yt(l, t), mn(
          e,
          t,
          l
        ), l.memoizedState ? l.memoizedState.count-- : l.stateNode && !Le && (l = l.stateNode, l.parentNode.removeChild(l));
        break;
      case 27:
        Le || yt(l, t), Mr(l);
        var o = Xe, u = Mt;
        Jl(l.type) && (Xe = l.stateNode, Mt = !1), mn(
          e,
          t,
          l
        ), fy(
          l.stateNode,
          l.type,
          l.memoizedProps
        ), Xe = o, Mt = u;
        break;
      case 5:
        Le || yt(l, t), Mr(l);
      case 6:
        if (l.tag === 6 && Mr(l), o = Xe, u = Mt, Xe = null, mn(
          e,
          t,
          l
        ), Xe = o, Mt = u, Xe !== null)
          if (Mt)
            try {
              (Xe.nodeType === 9 ? Xe.body : Xe.nodeName === "HTML" ? Xe.ownerDocument.body : Xe).removeChild(l.stateNode), ze = !0;
            } catch (c) {
              Ue(
                l,
                t,
                c
              );
            }
          else
            try {
              Xe.removeChild(l.stateNode), ze = !0;
            } catch (c) {
              Ue(
                l,
                t,
                c
              );
            }
        break;
      case 18:
        Xe !== null && (Mt ? (e = Xe, Kh(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          l.stateNode
        ), Po(e)) : Kh(Xe, l.stateNode));
        break;
      case 4:
        o = Xe, u = Mt, Xe = l.stateNode.containerInfo, Mt = !0, mn(
          e,
          t,
          l
        ), Xe = o, Mt = u;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        Fl(2, l, t), Le || Fl(4, l, t), mn(
          e,
          t,
          l
        );
        break;
      case 1:
        Le || (yt(l, t), o = l.stateNode, typeof o.componentWillUnmount == "function" && Xv(
          l,
          t,
          o
        )), mn(
          e,
          t,
          l
        );
        break;
      case 21:
        mn(
          e,
          t,
          l
        );
        break;
      case 22:
        Le = (o = Le) || l.memoizedState !== null, mn(
          e,
          t,
          l
        ), Le = o;
        break;
      case 30:
        yt(l, t), mn(
          e,
          t,
          l
        );
        break;
      case 7:
        Le || yt(l, t), mn(
          e,
          t,
          l
        );
        break;
      default:
        mn(
          e,
          t,
          l
        );
    }
  }
  function uh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Po(e);
      } catch (l) {
        Ue(t, t.return, l);
      }
    }
  }
  function sh(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Po(e);
      } catch (l) {
        Ue(t, t.return, l);
      }
  }
  function tE(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new lh()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new lh()), t;
      default:
        throw Error(a(435, e.tag));
    }
  }
  function fu(e, t) {
    var l = tE(e);
    t.forEach(function(o) {
      if (!l.has(o)) {
        l.add(o);
        var u = gE.bind(null, e, o);
        o.then(u, u);
      }
    });
  }
  function wt(e, t, l) {
    var o = t.deletions;
    if (o !== null)
      for (var u = 0; u < o.length; u++) {
        var c = o[u], p = e, b = t, T = b;
        e: for (; T !== null; ) {
          switch (T.tag) {
            case 27:
              if (Jl(T.type)) {
                Xe = T.stateNode, Mt = !1;
                break e;
              }
              break;
            case 5:
              Xe = T.stateNode, Mt = !1;
              break e;
            case 3:
            case 4:
              Xe = T.stateNode.containerInfo, Mt = !0;
              break e;
          }
          T = T.return;
        }
        if (Xe === null) throw Error(a(160));
        ah(p, b, c), Xe = null, Mt = !1, p = c.alternate, p !== null && (p.return = null), c.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        ch(t, e, l), t = t.sibling;
  }
  var vn = null;
  function ch(e, t, l) {
    var o = e.alternate, u = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (u & 4 && (o = e.updateQueue, o = o !== null ? o.events : null, o !== null))
          for (var c = 0; c < o.length; c++) {
            var p = o[c];
            p.ref.impl = p.nextImpl;
          }
        wt(t, e, l), Tt(e), u & 4 && (Fl(3, e, e.return), Nr(3, e), Fl(5, e, e.return));
        break;
      case 1:
        wt(t, e, l), Tt(e), u & 512 && (Le || o === null || yt(o, o.return)), u & 64 && dt && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (l = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = l === null ? t : l.concat(t))));
        break;
      case 26:
        if (c = vn, wt(t, e, l), Tt(e), u & 512 && (Le || o === null || yt(o, o.return)), u & 4)
          if (u = o !== null ? o.memoizedState : null, l = e.memoizedState, o === null)
            if (l === null)
              if (e.stateNode === null)
                if (dt)
                  e.stateNode = Xh(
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
                        o = u.getElementsByTagName("title")[0], (!o || o[or] || o[pt] || o.namespaceURI === "http://www.w3.org/2000/svg" || o.hasAttribute("itemprop")) && (o = u.createElement(t), u.head.insertBefore(
                          o,
                          u.querySelector("head > title")
                        )), St(o, t, l), o[pt] = e, ct(o), t = o;
                        break e;
                      case "link":
                        if (c = hy(
                          "link",
                          "href",
                          u
                        ).get(t + (l.href || ""))) {
                          for (p = 0; p < c.length; p++)
                            if (o = c[p], o.getAttribute("href") === (l.href == null || l.href === "" ? null : l.href) && o.getAttribute("rel") === (l.rel == null ? null : l.rel) && o.getAttribute("title") === (l.title == null ? null : l.title) && o.getAttribute("crossorigin") === (l.crossOrigin == null ? null : l.crossOrigin)) {
                              c.splice(p, 1);
                              break t;
                            }
                        }
                        o = u.createElement(t), St(o, t, l), u.head.appendChild(o);
                        break;
                      case "meta":
                        if (c = hy(
                          "meta",
                          "content",
                          u
                        ).get(t + (l.content || ""))) {
                          for (p = 0; p < c.length; p++)
                            if (o = c[p], o.getAttribute("content") === (l.content == null ? null : "" + l.content) && o.getAttribute("name") === (l.name == null ? null : l.name) && o.getAttribute("property") === (l.property == null ? null : l.property) && o.getAttribute("http-equiv") === (l.httpEquiv == null ? null : l.httpEquiv) && o.getAttribute("charset") === (l.charSet == null ? null : l.charSet)) {
                              c.splice(p, 1);
                              break t;
                            }
                        }
                        o = u.createElement(t), St(o, t, l), u.head.appendChild(o);
                        break;
                      default:
                        throw Error(a(468, t));
                    }
                    o[pt] = e, ct(o), t = o;
                  }
                  e.stateNode = t;
                }
              else
                dt || rd(c, e.type, e.stateNode);
            else
              e.stateNode = vy(
                c,
                l,
                e.memoizedProps
              );
          else
            u !== l ? (u === null ? (t = o.stateNode, t === null || Le || t.parentNode.removeChild(t)) : u.count--, l === null ? dt || rd(c, e.type, e.stateNode) : vy(c, l, e.memoizedProps)) : l === null && e.stateNode !== null && ff(
              e,
              e.memoizedProps,
              o.memoizedProps
            );
        break;
      case 27:
        wt(t, e, l), Tt(e), u & 512 && (Le || o === null || yt(o, o.return)), o !== null && u & 4 && ff(
          e,
          e.memoizedProps,
          o.memoizedProps
        );
        break;
      case 5:
        if (c = Mn, Mn = !1, wt(t, e, l), Mn = c, Tt(e), u & 512 && (Le || o === null || yt(o, o.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            lo(t, ""), ze = !0;
          } catch (G) {
            Ue(e, e.return, G);
          }
        }
        u & 4 && e.stateNode != null && (t = e.memoizedProps, ff(
          e,
          t,
          o !== null ? o.memoizedProps : t
        )), u & 1024 && (Sf = !0);
        break;
      case 6:
        if (wt(t, e, l), Tt(e), u & 4) {
          if (e.stateNode === null)
            throw Error(a(162));
          t = e.memoizedProps, l = e.stateNode;
          try {
            l.nodeValue = t, ze = !0;
          } catch (G) {
            Ue(e, e.return, G);
          }
        }
        break;
      case 3:
        if (ze = !1, wu = null, c = vn, vn = Gr(t.containerInfo), wt(t, e, l), vn = c, Tt(e), u & 4 && o !== null && o.memoizedState.isDehydrated)
          try {
            Po(t.containerInfo);
          } catch (G) {
            Ue(e, e.return, G);
          }
        Sf && (Sf = !1, fh(e)), ze = !1;
        break;
      case 4:
        u = Mn, Mn = dt, o = Np(), c = vn, vn = Gr(
          e.stateNode.containerInfo
        ), wt(t, e, l), Tt(e), vn = c, ze && zr && (su = !0), ze = o, Mn = u;
        break;
      case 12:
        wt(t, e, l), Tt(e);
        break;
      case 31:
        wt(t, e, l), Tt(e), u & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, fu(e, t)));
        break;
      case 13:
        wt(t, e, l), Tt(e), e.child.flags & 8192 && e.memoizedState !== null != (o !== null && o.memoizedState !== null) && (pu = Ut()), u & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, fu(e, t)));
        break;
      case 22:
        c = e.memoizedState !== null, p = o !== null && o.memoizedState !== null;
        var b = dt, T = Le, H = Mn;
        dt = b || c, Mn = H || c, Le = T || p, wt(t, e, l), Le = T, Mn = H, dt = b, Tt(e), u & 8192 && (t = e.stateNode, t._visibility = c ? t._visibility & -2 : t._visibility | 1, !c || o === null || p || dt || Le || (t = p || Le, l = dt, o = Le, dt = c || dt, Le = t, Yl(e, 2), dt = l, Le = o), !c && Mn || bf(e, c)), u & 4 && (t = e.updateQueue, t !== null && (l = t.retryQueue, l !== null && (t.retryQueue = null, fu(e, l))));
        break;
      case 19:
        wt(t, e, l), Tt(e), u & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, fu(e, t)));
        break;
      case 30:
        u & 512 && (Le || o === null || yt(o, o.return)), u = Np(), c = zr, p = (l & 335544064) === l, b = e.memoizedProps, zr = p && ll(
          b.default,
          b.update
        ) !== "none", wt(t, e, l), Tt(e), p && o !== null && ze && (e.flags |= 4), zr = c, ze = u;
        break;
      case 21:
        break;
      case 7:
        u & 512 && (Le || o === null || yt(o, o.return)), o && o.stateNode !== null && (o.stateNode._fragmentFiber = e);
      default:
        wt(t, e, l), Tt(e);
    }
  }
  function Tt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var l, o = e.return; o !== null; ) {
          if (Qv(o)) {
            l = o;
            break;
          }
          o = o.return;
        }
        o = null;
        for (var u = e.return; u !== null; ) {
          if (sf(u)) {
            var c = u.stateNode;
            o === null ? o = [c] : o.push(c);
          }
          if (uf(u)) break;
          u = u.return;
        }
        var p = o;
        if (l == null) throw Error(a(160));
        switch (l.tag) {
          case 27:
            var b = l.stateNode, T = df(e);
            ou(
              e,
              T,
              b,
              p
            );
            break;
          case 5:
            var H = l.stateNode;
            l.flags & 32 && (lo(H, ""), l.flags &= -33);
            var G = df(e);
            ou(
              e,
              G,
              H,
              p
            );
            break;
          case 3:
          case 4:
            var q = l.stateNode.containerInfo, N = df(e);
            gf(
              e,
              N,
              q,
              p
            );
            break;
          default:
            throw Error(a(161));
        }
      } catch (P) {
        Ue(e, e.return, P);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function fh(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        fh(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, Bo = !0, t.reset(), Bo = !1), e = e.sibling;
      }
  }
  function Eo(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        dh(t, e), t = t.sibling;
    else nh(t);
  }
  function dh(e, t) {
    var l = e.alternate;
    if (l === null) pf(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (xf = zn = !1, Jv(), Eo(t, e), !zn && !su) {
            if (e = Dn, e !== null)
              for (var o = 0; o < e.length; o += 3) {
                l = e[o];
                var u = e[o + 1];
                Wh(l, e[o + 2]), l = l.ownerDocument.documentElement, l !== null && l.animate(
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
            )), xf = !0;
          }
          Dn = null;
          break;
        case 5:
          Eo(t, e);
          break;
        case 4:
          o = zn, zn = !1, Eo(t, e), zn && (su = !0), zn = o;
          break;
        case 22:
          e.memoizedState === null && (l.memoizedState !== null ? pf(e, !1) : Eo(t, e));
          break;
        case 30:
          o = zn, u = Jv(), zn = !1, Eo(t, e), zn && (e.flags |= 4);
          var c = e.memoizedProps, p = e.stateNode;
          t = nl(c, p), p = nl(l.memoizedProps, p);
          var b = ll(c.default, c.update);
          b === "none" ? t = !1 : (c = l.memoizedState, l.memoizedState = null, l = e.child, Nt = 0, t = yf(
            e,
            l,
            t,
            p,
            b,
            c,
            !0
          ), Nt !== (c === null ? 0 : c.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (Do(
            e,
            e.memoizedProps.onUpdate
          ), Dn = u) : u !== null && (u.push.apply(u, Dn), Dn = u), zn = (e.flags & 32) !== 0 ? !0 : o;
          break;
        default:
          Eo(t, e);
      }
  }
  function jn(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        ih(e, t.alternate, t), t = t.sibling;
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
          typeof u.componentWillUnmount == "function" && Xv(
            l,
            l.return,
            u
          ), Yl(
            l,
            o
          );
          break;
        case 27:
          (o & 2) !== 0 && fy(
            l.stateNode,
            l.type,
            l.memoizedProps
          );
        case 5:
          yt(l, l.return), l.tag !== 5 && l.tag !== 27 || Mr(l), Yl(
            l,
            o
          );
          break;
        case 6:
          Mr(l);
          break;
        case 26:
          yt(l, l.return), u = l.stateNode, l.memoizedState !== null || u === null || Le || u.parentNode.removeChild(u), Yl(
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
  function hn(e, t, l) {
    for (l = (t.subtreeFlags & 8772) !== 0 ? l : l & -2, t = t.child; t !== null; ) {
      var o = t.alternate, u = e, c = t, p = c.flags, b = (l & 1) !== 0;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          hn(
            u,
            c,
            l
          ), Nr(4, c);
          break;
        case 1:
          if (hn(
            u,
            c,
            l
          ), o = c, u = o.stateNode, typeof u.componentDidMount == "function")
            try {
              u.componentDidMount();
            } catch (G) {
              Ue(o, o.return, G);
            }
          if (o = c, u = o.updateQueue, u !== null) {
            var T = o.stateNode;
            try {
              var H = u.shared.hiddenCallbacks;
              if (H !== null)
                for (u.shared.hiddenCallbacks = null, u = 0; u < H.length; u++)
                  jm(H[u], T);
            } catch (G) {
              Ue(o, o.return, G);
            }
          }
          b && p & 64 && Yv(c), An(c, c.return);
          break;
        case 27:
          (l & 2) !== 0 && Kv(c);
        case 5:
          c.tag !== 5 && c.tag !== 27 || Zv(c), hn(
            u,
            c,
            l
          ), b && o === null && p & 4 && cf(c), An(c, c.return);
          break;
        case 6:
          Zv(c);
          break;
        case 26:
          T = c.stateNode, c.memoizedState !== null || T === null || dt || rd(
            Gr(T.ownerDocument),
            c.type,
            T
          ), hn(
            u,
            c,
            l
          ), b && o === null && p & 4 && cf(c), An(c, c.return);
          break;
        case 12:
          hn(
            u,
            c,
            l
          );
          break;
        case 31:
          hn(
            u,
            c,
            l
          ), b && p & 4 && uh(u, c);
          break;
        case 13:
          hn(
            u,
            c,
            l
          ), b && p & 4 && sh(u, c);
          break;
        case 22:
          c.memoizedState === null && hn(
            u,
            c,
            l
          ), An(c, c.return);
          break;
        case 30:
          hn(
            u,
            c,
            l
          ), An(c, c.return);
          break;
        case 7:
          An(c, c.return);
        default:
          hn(
            u,
            c,
            l
          );
      }
      t = t.sibling;
    }
  }
  function Ef(e, t) {
    var l = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (l = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== l && (e != null && e.refCount++, l != null && yr(l));
  }
  function _f(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && yr(e));
  }
  function rn(e, t, l, o) {
    var u = (l & 335544064) === l;
    if (t.subtreeFlags & (u ? 10262 : 10256))
      for (t = t.child; t !== null; )
        gh(
          e,
          t,
          l,
          o
        ), t = t.sibling;
    else u && th(t);
  }
  function gh(e, t, l, o) {
    var u = (l & 335544064) === l;
    u && t.alternate === null && t.return !== null && t.return.alternate !== null && uu(t);
    var c = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        rn(
          e,
          t,
          l,
          o
        ), c & 2048 && Nr(9, t);
        break;
      case 1:
        rn(
          e,
          t,
          l,
          o
        );
        break;
      case 3:
        rn(
          e,
          t,
          l,
          o
        ), u && xf && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), c & 2048 && (c = null, t.alternate !== null && (c = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== c && (t.refCount++, c != null && yr(c)));
        break;
      case 12:
        if (c & 2048) {
          rn(
            e,
            t,
            l,
            o
          ), c = t.stateNode;
          try {
            var p = t.memoizedProps, b = p.id, T = p.onPostCommit;
            typeof T == "function" && T(
              b,
              t.alternate === null ? "mount" : "update",
              c.passiveEffectDuration,
              -0
            );
          } catch (H) {
            Ue(t, t.return, H);
          }
        } else
          rn(
            e,
            t,
            l,
            o
          );
        break;
      case 31:
        rn(
          e,
          t,
          l,
          o
        );
        break;
      case 13:
        rn(
          e,
          t,
          l,
          o
        );
        break;
      case 23:
        break;
      case 22:
        p = t.stateNode, b = t.alternate, t.memoizedState !== null ? (u && b !== null && b.memoizedState === null && uu(b), p._visibility & 2 ? rn(
          e,
          t,
          l,
          o
        ) : jr(
          e,
          t
        )) : (u && b !== null && b.memoizedState !== null && uu(t), p._visibility & 2 ? rn(
          e,
          t,
          l,
          o
        ) : (p._visibility |= 2, _o(
          e,
          t,
          l,
          o,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), c & 2048 && Ef(b, t);
        break;
      case 24:
        rn(
          e,
          t,
          l,
          o
        ), c & 2048 && _f(t.alternate, t);
        break;
      case 30:
        u && (c = t.alternate, c !== null && (Nn(c.child, !0), Nn(t.child, !0))), rn(
          e,
          t,
          l,
          o
        );
        break;
      default:
        rn(
          e,
          t,
          l,
          o
        );
    }
  }
  function _o(e, t, l, o, u) {
    for (u = u && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var c = e, p = t, b = l, T = o, H = p.flags;
      switch (p.tag) {
        case 0:
        case 11:
        case 15:
          _o(
            c,
            p,
            b,
            T,
            u
          ), Nr(8, p);
          break;
        case 23:
          break;
        case 22:
          var G = p.stateNode;
          p.memoizedState !== null ? G._visibility & 2 ? _o(
            c,
            p,
            b,
            T,
            u
          ) : jr(
            c,
            p
          ) : (G._visibility |= 2, _o(
            c,
            p,
            b,
            T,
            u
          )), u && H & 2048 && Ef(
            p.alternate,
            p
          );
          break;
        case 24:
          _o(
            c,
            p,
            b,
            T,
            u
          ), u && H & 2048 && _f(p.alternate, p);
          break;
        default:
          _o(
            c,
            p,
            b,
            T,
            u
          );
      }
      t = t.sibling;
    }
  }
  function jr(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var l = e, o = t, u = o.flags;
        switch (o.tag) {
          case 22:
            jr(l, o), u & 2048 && Ef(
              o.alternate,
              o
            );
            break;
          case 24:
            jr(l, o), u & 2048 && _f(o.alternate, o);
            break;
          default:
            jr(l, o);
        }
        t = t.sibling;
      }
  }
  var Hi = 8192;
  function Li(e, t, l) {
    if (e.subtreeFlags & Hi)
      for (e = e.child; e !== null; )
        ph(
          e,
          t,
          l
        ), e = e.sibling;
  }
  function ph(e, t, l) {
    switch (e.tag) {
      case 26:
        Li(
          e,
          t,
          l
        ), e.flags & Hi && (e.memoizedState !== null ? a_(
          l,
          vn,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && by(l, e)));
        break;
      case 5:
        Li(
          e,
          t,
          l
        ), e.flags & Hi && (e = e.stateNode, (t & 335544128) === t && by(l, e));
        break;
      case 3:
      case 4:
        var o = vn;
        vn = Gr(e.stateNode.containerInfo), Li(
          e,
          t,
          l
        ), vn = o;
        break;
      case 22:
        e.memoizedState === null && (o = e.alternate, o !== null && o.memoizedState !== null ? (o = Hi, Hi = 16777216, Li(
          e,
          t,
          l
        ), Hi = o) : Li(
          e,
          t,
          l
        ));
        break;
      case 30:
        if ((e.flags & Hi) !== 0 && (o = e.memoizedProps.name, o != null && o !== "auto")) {
          var u = e.stateNode;
          u.paired = null, qt === null && (qt = /* @__PURE__ */ new Map()), qt.set(o, u);
        }
        Li(
          e,
          t,
          l
        );
        break;
      default:
        Li(
          e,
          t,
          l
        );
    }
  }
  function mh(e) {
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
          gt = o, hh(
            o,
            e
          );
        }
      mh(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        vh(e), e = e.sibling;
  }
  function vh(e) {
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
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, du(e)) : Hr(e);
        break;
      default:
        Hr(e);
    }
  }
  function du(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var l = 0; l < t.length; l++) {
          var o = t[l];
          gt = o, hh(
            o,
            e
          );
        }
      mh(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          Fl(8, t, t.return), du(t);
          break;
        case 22:
          l = t.stateNode, l._visibility & 2 && (l._visibility &= -3, du(t));
          break;
        default:
          du(t);
      }
      e = e.sibling;
    }
  }
  function hh(e, t) {
    for (; gt !== null; ) {
      var l = gt;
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
          yr(l.memoizedState.cache);
      }
      if (o = l.child, o !== null) o.return = l, gt = o;
      else
        e: for (l = e; gt !== null; ) {
          o = gt;
          var u = o.sibling, c = o.return;
          if (rh(o), o === l) {
            gt = null;
            break e;
          }
          if (u !== null) {
            u.return = c, gt = u;
            break e;
          }
          gt = c;
        }
    }
  }
  var nE = {
    getCacheForType: function(e) {
      var t = mt(tt), l = t.data.get(e);
      return l === void 0 && (l = e(), t.data.set(e, l)), l;
    },
    cacheSignal: function() {
      return mt(tt).controller.signal;
    }
  }, lE = typeof WeakMap == "function" ? WeakMap : Map, je = 0, Ge = null, we = null, Ae = 0, Ve = 0, Ft = null, Xl = !1, Ro = !1, Rf = !1, dl = 0, Ke = 0, Zl = 0, Vi = 0, gu = 0, Yt = 0, wo = 0, Lr = null, zt = null, wf = !1, pu = 0, yh = 0, mu = 1 / 0, vu = null, Ql = null, Ze = 0, yn = null, Ui = null, Hn = 0, Tf = 0, Of = null, Sh = null, To = null, Oo = null, Ao = null, Vr = 0, hu = null;
  function Xt() {
    return (je & 2) !== 0 && Ae !== 0 ? Ae & -Ae : k.T !== null ? Uf() : Cp();
  }
  function xh() {
    if (Yt === 0)
      if ((Ae & 536870912) === 0 || _e) {
        var e = fa;
        fa <<= 1, (fa & 3932160) === 0 && (fa = 262144), Yt = e;
      } else Yt = 536870912;
    return e = vt.current, e !== null && (e.flags |= 32), Yt;
  }
  function Do(e, t) {
    if (t != null) {
      var l = e.stateNode, o = l.ref;
      o === null && (o = l.ref = ey(
        nl(e.memoizedProps, l)
      )), Oo === null && (Oo = []), Oo.push(t.bind(null, o));
    }
  }
  function jt(e, t, l) {
    (e === Ge && (Ve === 2 || Ve === 9) || e.cancelPendingCommit !== null) && (No(e, 0), Kl(
      e,
      Ae,
      Yt,
      !1
    )), ir(e, l), ((je & 2) === 0 || e !== Ge) && (e === Ge && ((je & 2) === 0 && (Vi |= l), Ke === 4 && Kl(
      e,
      Ae,
      Yt,
      !1
    )), Ln(e));
  }
  function bh(e, t, l) {
    if ((je & 6) !== 0) throw Error(a(327));
    var o = !l && (t & 127) === 0 && (t & e.expiredLanes) === 0 || lr(e, t), u = o ? rE(e, t) : Df(e, t, !0), c = o;
    do {
      if (u === 0) {
        Ro && !o && Kl(e, t, 0, !1);
        break;
      } else {
        if (l = e.current.alternate, c && !iE(l)) {
          u = Df(e, t, !1), c = !1;
          continue;
        }
        if (u === 2) {
          if (c = t, e.errorRecoveryDisabledLanes & c)
            var p = 0;
          else
            p = e.pendingLanes & -536870913, p = p !== 0 ? p : p & 536870912 ? 536870912 : 0;
          if (p !== 0) {
            t = p;
            e: {
              var b = e;
              u = Lr;
              var T = b.current.memoizedState.isDehydrated;
              if (T && (No(b, p).flags |= 256), p = Df(
                b,
                p,
                !1
              ), p !== 2 && p !== 6) {
                if (Rf && !T) {
                  b.errorRecoveryDisabledLanes |= c, Vi |= c, u = 4;
                  break e;
                }
                c = zt, zt = u, c !== null && (zt === null ? zt = c : zt.push.apply(
                  zt,
                  c
                ));
              }
              u = p;
            }
            if (c = !1, u !== 2) continue;
          }
        }
        if (u === 1) {
          No(e, 0), Kl(e, t, 0, !0);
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
              Kl(
                o,
                t,
                Yt,
                !Xl
              );
              break e;
            case 2:
              zt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(a(329));
          }
          if ((t & 62914560) === t && (u = pu + 300 - Ut(), 10 < u)) {
            if (Kl(
              o,
              t,
              Yt,
              !Xl
            ), ga(o, 0, !0) !== 0) break e;
            Hn = t, o.timeoutHandle = Qf(
              Ch.bind(
                null,
                o,
                l,
                zt,
                vu,
                wf,
                t,
                Yt,
                Vi,
                wo,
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
          Ch(
            o,
            l,
            zt,
            vu,
            wf,
            t,
            Yt,
            Vi,
            wo,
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
    Ln(e);
  }
  function Ch(e, t, l, o, u, c, p, b, T, H, G, q, N, P) {
    e.timeoutHandle = -1;
    var J = t.subtreeFlags, fe = (c & 335544064) === c;
    if (q = null, (fe || J & 8192 || (J & 16785408) === 16785408) && (q = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: wn
    }, qt = null, ph(
      t,
      c,
      q
    ), fe && (J = q, fe = e.containerInfo, fe = (fe.nodeType === 9 ? fe : fe.ownerDocument).__reactViewTransition, fe != null && (J.count++, J.waitingForViewTransition = !0, J = Fr.bind(J), fe.finished.then(J, J))), J = (c & 62914560) === c ? pu - Ut() : (c & 4194048) === c ? yh - Ut() : 0, J = u_(
      q,
      J
    ), J !== null)) {
      Hn = c, e.cancelPendingCommit = J(
        Dh.bind(
          null,
          e,
          t,
          c,
          l,
          o,
          u,
          p,
          b,
          T,
          H,
          G,
          q,
          null,
          N,
          P
        )
      ), Kl(e, c, p, !H);
      return;
    }
    Dh(
      e,
      t,
      c,
      l,
      o,
      u,
      p,
      b,
      T,
      H,
      G,
      q
    );
  }
  function iE(e) {
    for (var t = e; ; ) {
      var l = t.tag;
      if ((l === 0 || l === 11 || l === 15) && t.flags & 16384 && (l = t.updateQueue, l !== null && (l = l.stores, l !== null)))
        for (var o = 0; o < l.length; o++) {
          var u = l[o], c = u.getSnapshot;
          u = u.value;
          try {
            if (!Gt(c(), u)) return !1;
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
  function Kl(e, t, l, o) {
    t = hp(e, t), t &= ~gu, t &= ~Vi, e.suspendedLanes |= t, e.pingedLanes &= ~t, o && (e.warmLanes |= t), o = e.expirationTimes;
    for (var u = t; 0 < u; ) {
      var c = 31 - Bt(u), p = 1 << c;
      o[c] = -1, u &= ~p;
    }
    l !== 0 && Sp(e, l, t);
  }
  function yu() {
    return (je & 6) === 0 ? (Ur(0), !1) : !0;
  }
  function Af() {
    if (we !== null) {
      if (Ve === 0)
        var e = we.return;
      else
        e = we, rl = Ri = null, Lc(e), ho = null, br = 0, e = we;
      for (; e !== null; )
        Fv(e.alternate, e), e = e.return;
      we = null;
    }
  }
  function No(e, t) {
    var l = e.timeoutHandle;
    return l !== -1 && (e.timeoutHandle = -1, OE(l)), l = e.cancelPendingCommit, l !== null && (e.cancelPendingCommit = null, l()), Hn = 0, Af(), Ge = e, we = l = il(e.current, null), Ae = t, Ve = 0, Ft = null, Xl = !1, Ro = lr(e, t), Rf = !1, wo = Yt = gu = Vi = Zl = Ke = 0, zt = Lr = null, wf = !1, dl = hp(e, t), wa(), l;
  }
  function Eh(e, t) {
    Ce = null, k.H = ka, t === vo || t === Va ? (t = Dm(), Ve = 3) : t === Ec ? (t = Dm(), Ve = 4) : Ve = t === kc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Ft = t, we === null && (Ke = 1, Ja(
      e,
      tn(t, e.current)
    ));
  }
  function _h() {
    var e = vt.current;
    return e === null ? !0 : (Ae & 4194048) === Ae ? Ct === null : (Ae & 62914560) === Ae || (Ae & 536870912) !== 0 ? e === Ct : !1;
  }
  function Rh() {
    var e = k.H;
    return k.H = ka, e === null ? ka : e;
  }
  function wh() {
    var e = k.A;
    return k.A = nE, e;
  }
  function Su() {
    Ke = 4, Xl || (Ae & 4194048) !== Ae && vt.current !== null || (Ro = !0), (Zl & 134217727) === 0 && (Vi & 134217727) === 0 || Ge === null || Kl(
      Ge,
      Ae,
      Yt,
      !1
    );
  }
  function Df(e, t, l) {
    var o = je;
    je |= 2;
    var u = Rh(), c = wh();
    (Ge !== e || Ae !== t) && (vu = null, No(e, t)), t = !1;
    var p = Ke;
    e: do
      try {
        if (Ve !== 0 && we !== null) {
          var b = we, T = Ft;
          switch (Ve) {
            case 8:
              Af(), p = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              vt.current === null && (t = !0);
              var H = Ve;
              if (Ve = 0, Ft = null, Mo(e, b, T, H), l && Ro) {
                p = 0;
                break e;
              }
              break;
            default:
              H = Ve, Ve = 0, Ft = null, Mo(e, b, T, H);
          }
        }
        oE(), p = Ke;
        break;
      } catch (G) {
        Eh(e, G);
      }
    while (!0);
    return t && e.shellSuspendCounter++, rl = Ri = null, je = o, k.H = u, k.A = c, we === null && (Ge = null, Ae = 0, wa()), p;
  }
  function oE() {
    for (; we !== null; ) Th(we);
  }
  function rE(e, t) {
    var l = je;
    je |= 2;
    var o = Rh(), u = wh();
    Ge !== e || Ae !== t ? (vu = null, mu = Ut() + 500, No(e, t)) : Ro = lr(
      e,
      t
    );
    e: do
      try {
        if (Ve !== 0 && we !== null) {
          t = we;
          var c = Ft;
          t: switch (Ve) {
            case 1:
              Ve = 0, Ft = null, Mo(e, t, c, 1);
              break;
            case 2:
            case 9:
              if (Om(c)) {
                Ve = 0, Ft = null, Oh(t);
                break;
              }
              t = function() {
                Ve !== 2 && Ve !== 9 || Ge !== e || (Ve = 7), Ln(e);
              }, c.then(t, t);
              break e;
            case 3:
              Ve = 7;
              break e;
            case 4:
              Ve = 5;
              break e;
            case 7:
              Om(c) ? (Ve = 0, Ft = null, Oh(t)) : (Ve = 0, Ft = null, Mo(e, t, c, 7));
              break;
            case 5:
              var p = null;
              switch (we.tag) {
                case 26:
                  p = we.memoizedState;
                case 5:
                case 27:
                  var b = we;
                  if (p ? Sy(p) : b.stateNode.complete) {
                    Ve = 0, Ft = null;
                    var T = b.sibling;
                    if (T !== null) we = T;
                    else {
                      var H = b.return;
                      H !== null ? (we = H, xu(H)) : we = null;
                    }
                    break t;
                  }
              }
              Ve = 0, Ft = null, Mo(e, t, c, 5);
              break;
            case 6:
              Ve = 0, Ft = null, Mo(e, t, c, 6);
              break;
            case 8:
              Af(), Ke = 6;
              break e;
            default:
              throw Error(a(462));
          }
        }
        aE();
        break;
      } catch (G) {
        Eh(e, G);
      }
    while (!0);
    return rl = Ri = null, k.H = o, k.A = u, je = l, we !== null ? 0 : (Ge = null, Ae = 0, wa(), Ke);
  }
  function aE() {
    for (; we !== null && !_1(); )
      Th(we);
  }
  function Th(e) {
    var t = Iv(e.alternate, e, dl);
    e.memoizedProps = e.pendingProps, t === null ? xu(e) : we = t;
  }
  function Oh(e) {
    var t = e, l = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Lv(
          l,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Ae
        );
        break;
      case 11:
        t = Lv(
          l,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Ae
        );
        break;
      case 5:
        Lc(t);
        var o = t;
        o === ft && (_e ? (Ma(o), o.tag === 5 && o.stateNode != null && (Ie = o.stateNode)) : (Ma(o), _e = !0));
      default:
        Fv(l, t), t = we = hm(t, dl), t = Iv(l, t, dl);
    }
    e.memoizedProps = e.pendingProps, t === null ? xu(e) : we = t;
  }
  function Mo(e, t, l, o) {
    rl = Ri = null, Lc(t), ho = null, br = 0;
    var u = t.return;
    try {
      if (ZC(
        e,
        u,
        t,
        l,
        Ae
      )) {
        Ke = 1, Ja(
          e,
          tn(l, e.current)
        ), we = null;
        return;
      }
    } catch (c) {
      if (u !== null) throw we = u, c;
      Ke = 1, Ja(
        e,
        tn(l, e.current)
      ), we = null;
      return;
    }
    t.flags & 32768 ? (_e || o === 1 ? e = !0 : Ro || (Ae & 536870912) !== 0 ? e = !1 : (Xl = e = !0, (o === 2 || o === 9 || o === 3 || o === 6) && (o = vt.current, o !== null && o.tag === 13 && (o.flags |= 16384))), Ah(t, e)) : xu(t);
  }
  function xu(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Ah(
          t,
          Xl
        );
        return;
      }
      e = t.return;
      var l = JC(
        t.alternate,
        t,
        dl
      );
      if (l !== null) {
        we = l;
        return;
      }
      if (t = t.sibling, t !== null) {
        we = t;
        return;
      }
      we = t = e;
    } while (t !== null);
    Ke === 0 && (Ke = 5);
  }
  function Ah(e, t) {
    do {
      var l = WC(e.alternate, e);
      if (l !== null) {
        l.flags &= 32767, we = l;
        return;
      }
      if (l = e.return, l !== null && (l.flags |= 32768, l.subtreeFlags = 0, l.deletions = null), !t && (e = e.sibling, e !== null)) {
        we = e;
        return;
      }
      we = e = l;
    } while (e !== null);
    Ke = 6, we = null;
  }
  function Dh(e, t, l, o, u, c, p, b, T, H, G, q) {
    e.cancelPendingCommit = null;
    do
      bu();
    while (Ze !== 0);
    if ((je & 6) !== 0) throw Error(a(327));
    if (t !== null) {
      if (t === e.current) throw Error(a(177));
      e === Ge && (we = Ge = null, Ae = 0), Ui = t, yn = e, Hn = l, Of = u, Sh = o, uE(
        e,
        t,
        l,
        p,
        b,
        T,
        q
      );
    }
  }
  function uE(e, t, l, o, u, c, p) {
    var b = t.lanes | t.childLanes;
    if (Tf = b, b |= cc, j1(
      e,
      l,
      b,
      o,
      u,
      c
    ), Oo = null, (l & 335544064) === l ? (Ao = LC(e), o = 10262) : (Ao = null, o = 10256), (t.subtreeFlags & o) !== 0 || (t.flags & o) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, pE(sa, function() {
      return jf(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), ru = !1, o = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || o) {
      o = k.T, k.T = null, u = ae.p, ae.p = 2, c = je, je |= 4;
      try {
        eE(e, t, l);
      } finally {
        je = c, ae.p = u, k.T = o;
      }
    }
    Ze = 1, ru ? To = jE(
      p,
      e.containerInfo,
      Ao,
      Nf,
      Mf,
      cE,
      zf,
      jf,
      sE
    ) : (Nf(), Mf(), zf());
  }
  function sE(e) {
    if (Ze !== 0) {
      var t = yn.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function cE() {
    Ze === 3 && (Ze = 0, dh(Ui, yn), Ze = 4);
  }
  function Nf() {
    if (Ze === 1) {
      Ze = 0;
      var e = yn, t = Ui, l = Hn, o = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || o) {
        o = k.T, k.T = null;
        var u = ae.p;
        ae.p = 2;
        var c = je;
        je |= 4;
        try {
          zr = su = !1, ch(t, e, l), l = Yf;
          var p = am(e.containerInfo), b = l.focusedElem, T = l.selectionRange;
          if (p !== b && b && b.ownerDocument && rm(
            b.ownerDocument.documentElement,
            b
          )) {
            if (T !== null && oc(b)) {
              var H = T.start, G = T.end;
              if (G === void 0 && (G = H), "selectionStart" in b)
                b.selectionStart = H, b.selectionEnd = Math.min(
                  G,
                  b.value.length
                );
              else {
                var q = b.ownerDocument || document, N = q && q.defaultView || window;
                if (N.getSelection) {
                  var P = N.getSelection(), J = b.textContent.length, fe = Math.min(T.start, J), Ee = T.end === void 0 ? fe : Math.min(T.end, J);
                  !P.extend && fe > Ee && (p = Ee, Ee = fe, fe = p);
                  var j = om(
                    b,
                    fe
                  ), A = om(
                    b,
                    Ee
                  );
                  if (j && A && (P.rangeCount !== 1 || P.anchorNode !== j.node || P.anchorOffset !== j.offset || P.focusNode !== A.node || P.focusOffset !== A.offset)) {
                    var U = q.createRange();
                    U.setStart(j.node, j.offset), P.removeAllRanges(), fe > Ee ? (P.addRange(U), P.extend(A.node, A.offset)) : (U.setEnd(A.node, A.offset), P.addRange(U));
                  }
                }
              }
            }
            for (q = [], P = b; P = P.parentNode; )
              P.nodeType === 1 && q.push({
                element: P,
                left: P.scrollLeft,
                top: P.scrollTop
              });
            for (typeof b.focus == "function" && b.focus(), b = 0; b < q.length; b++) {
              var I = q[b];
              I.element.scrollLeft = I.left, I.element.scrollTop = I.top;
            }
          }
          Bo = !!Ff, Yf = Ff = null;
        } finally {
          je = c, ae.p = u, k.T = o;
        }
      }
      e.current = t, Ze = 2;
    }
  }
  function Mf() {
    if (Ze === 2) {
      Ze = 0;
      var e = yn, t = Ui, l = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || l) {
        l = k.T, k.T = null;
        var o = ae.p;
        ae.p = 2;
        var u = je;
        je |= 4;
        try {
          ih(e, t.alternate, t);
        } finally {
          je = u, ae.p = o, k.T = l;
        }
      }
      Ze = 3;
    }
  }
  function zf() {
    if (Ze === 4 || Ze === 3) {
      Ze = 0;
      var e = To;
      To = null, R1();
      var t = yn, l = Ui, o = Hn, u = Sh, c = (o & 335544064) === o ? 10262 : 10256;
      if ((l.subtreeFlags & c) !== 0 || (l.flags & c) !== 0 ? Ze = 5 : (Ze = 0, Ui = yn = null, Nh(t, t.pendingLanes)), c = t.pendingLanes, c === 0 && (Ql = null), Ps(o), l = l.stateNode, $t && typeof $t.onCommitFiberRoot == "function")
        try {
          $t.onCommitFiberRoot(
            nr,
            l,
            void 0,
            (l.current.flags & 128) === 128
          );
        } catch {
        }
      if (u !== null) {
        l = k.T, c = ae.p, ae.p = 2, k.T = null;
        try {
          for (var p = t.onRecoverableError, b = 0; b < u.length; b++) {
            var T = u[b];
            p(T.value, {
              componentStack: T.stack
            });
          }
        } finally {
          k.T = l, ae.p = c;
        }
      }
      if (u = Oo, p = Ao, Ao = null, u !== null && (Oo = null, p === null && (p = []), e !== null))
        for (T = 0; T < u.length; T++)
          l = (0, u[T])(
            p
          ), l !== void 0 && e.finished.finally(l);
      (Hn & 3) !== 0 && bu(), Ln(t), c = t.pendingLanes, (o & 261930) !== 0 && (c & 42) !== 0 ? t === hu ? Vr++ : (Vr = 0, hu = t) : (Vr = 0, hu = null), Ur(0);
    }
  }
  function Nh(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, yr(t)));
  }
  function bu() {
    return To !== null && (To.skipTransition(), To = null), Nf(), Mf(), zf(), jf();
  }
  function jf() {
    if (Ze !== 5) return !1;
    var e = yn, t = Tf;
    Tf = 0;
    var l = Ps(Hn), o = k.T, u = ae.p;
    try {
      ae.p = 32 > l ? 32 : l, k.T = null, l = Of, Of = null;
      var c = yn, p = Hn;
      if (Ze = 0, Ui = yn = null, Hn = 0, (je & 6) !== 0) throw Error(a(331));
      var b = je;
      if (je |= 4, vh(c.current), gh(
        c,
        c.current,
        p,
        l
      ), je = b, Ur(0, !1), $t && typeof $t.onPostCommitFiberRoot == "function")
        try {
          $t.onPostCommitFiberRoot(nr, c);
        } catch {
        }
      return !0;
    } finally {
      ae.p = u, k.T = o, Nh(e, t);
    }
  }
  function Mh(e, t, l) {
    t = tn(l, t), t = Kc(e.stateNode, t, 2), e = Pl(e, t, 2), e !== null && (ir(e, 2), Ln(e));
  }
  function Ue(e, t, l) {
    if (e.tag === 3)
      Mh(e, e, l);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Mh(
            t,
            e,
            l
          );
          break;
        } else if (t.tag === 1) {
          var o = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof o.componentDidCatch == "function" && (Ql === null || !Ql.has(o))) {
            e = tn(l, e), l = Ov(2), o = Pl(t, l, 2), o !== null && (Av(
              l,
              o,
              t,
              e
            ), ir(o, 2), Ln(o));
            break;
          }
        }
        t = t.return;
      }
  }
  function Hf(e, t, l) {
    var o = e.pingCache;
    if (o === null) {
      o = e.pingCache = new lE();
      var u = /* @__PURE__ */ new Set();
      o.set(t, u);
    } else
      u = o.get(t), u === void 0 && (u = /* @__PURE__ */ new Set(), o.set(t, u));
    u.has(l) || (Rf = !0, u.add(l), e = fE.bind(null, e, t, l), t.then(e, e));
  }
  function fE(e, t, l) {
    var o = e.pingCache;
    o !== null && o.delete(t), e.pingedLanes |= e.suspendedLanes & l, e.warmLanes &= ~l, Ge === e && (Ae & l) === l && ((Ke === 4 || Ke === 3 && (Ae & 62914560) === Ae && 300 > Ut() - pu) && (je & 2) === 0 ? No(e, 0) : gu |= l, wo === Ae && (wo = 0)), Ln(e);
  }
  function zh(e, t) {
    t === 0 && (t = yp()), e = Ci(e, t), e !== null && (ir(e, t), Ln(e));
  }
  function dE(e) {
    var t = e.memoizedState, l = 0;
    t !== null && (l = t.retryLane), zh(e, l);
  }
  function gE(e, t) {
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
    o !== null && o.delete(t), zh(e, l);
  }
  function pE(e, t) {
    return Vs(e, t);
  }
  var zo = null, jo = null, Lf = !1, Cu = !1, Vf = !1, kl = 0;
  function Ln(e) {
    e !== jo && e.next === null && (jo === null ? zo = jo = e : jo = jo.next = e), Cu = !0, Lf || (Lf = !0, vE());
  }
  function Ur(e, t) {
    if (!Vf && Cu) {
      Vf = !0;
      do
        for (var l = !1, o = zo; o !== null; ) {
          if (e !== 0) {
            var u = o.pendingLanes;
            if (u === 0) var c = 0;
            else {
              var p = o.suspendedLanes, b = o.pingedLanes;
              c = (1 << 31 - Bt(42 | e) + 1) - 1, c &= u & ~(p & ~b), c = c & 201326741 ? c & 201326741 | 1 : c ? c | 2 : 0;
            }
            c !== 0 && (l = !0, Vh(o, c));
          } else
            c = Ae, c = ga(
              o,
              o === Ge ? c : 0,
              o.cancelPendingCommit !== null || o.timeoutHandle !== -1
            ), (c & 3) === 0 || lr(o, c) || (l = !0, Vh(o, c));
          o = o.next;
        }
      while (l);
      Vf = !1;
    }
  }
  function mE() {
    jh();
  }
  function jh() {
    Cu = Lf = !1;
    var e = 0;
    kl !== 0 && TE() && (e = kl);
    for (var t = Ut(), l = null, o = zo; o !== null; ) {
      var u = o.next, c = Hh(o, t);
      c === 0 ? (o.next = null, l === null ? zo = u : l.next = u, u === null && (jo = l)) : (l = o, (e !== 0 || (c & 3) !== 0) && (Cu = !0)), o = u;
    }
    Ze !== 0 && Ze !== 5 || Ur(e), kl !== 0 && (kl = 0);
  }
  function Hh(e, t) {
    for (var l = e.suspendedLanes, o = e.pingedLanes, u = e.expirationTimes, c = e.pendingLanes & -62914561; 0 < c; ) {
      var p = 31 - Bt(c), b = 1 << p, T = u[p];
      T === -1 ? ((b & l) === 0 || (b & o) !== 0) && (u[p] = z1(b, t)) : T <= t && (e.expiredLanes |= b), c &= ~b;
    }
    if (t = Ge, l = Ae, l = ga(
      e,
      e === t ? l : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), o = e.callbackNode, l === 0 || e === t && (Ve === 2 || Ve === 9) || e.cancelPendingCommit !== null)
      return o !== null && o !== null && Us(o), e.callbackNode = null, e.callbackPriority = 0;
    if ((l & 3) === 0 || lr(e, l)) {
      if (t = l & -l, t === e.callbackPriority) return t;
      switch (o !== null && Us(o), Ps(l)) {
        case 2:
        case 8:
          l = mp;
          break;
        case 32:
          l = sa;
          break;
        case 268435456:
          l = vp;
          break;
        default:
          l = sa;
      }
      return o = Lh.bind(null, e), l = Vs(l, o), e.callbackPriority = t, e.callbackNode = l, t;
    }
    return o !== null && o !== null && Us(o), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Lh(e, t) {
    if (Ze !== 0 && Ze !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var l = e.callbackNode;
    if (bu() && e.callbackNode !== l)
      return null;
    var o = Ae;
    return o = ga(
      e,
      e === Ge ? o : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), o === 0 ? null : (bh(e, o, t), Hh(e, Ut()), e.callbackNode != null && e.callbackNode === l ? Lh.bind(null, e) : null);
  }
  function Vh(e, t) {
    if (bu()) return null;
    bh(e, t, !0);
  }
  function vE() {
    AE(function() {
      (je & 6) !== 0 ? Vs(
        pp,
        mE
      ) : jh();
    });
  }
  function Uf() {
    if (kl === 0) {
      var e = Oi;
      e === 0 && (e = ca, ca <<= 1, (ca & 261888) === 0 && (ca = 256)), kl = e;
    }
    return kl;
  }
  function Uh(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : ya(e);
  }
  function hE(e, t, l, o, u) {
    if (t === "submit" && l && l.stateNode === u) {
      var c = Uh(
        (u[At] || null).action
      ), p = o.submitter;
      p && (t = (t = p[At] || null) ? Uh(t.formAction) : p.getAttribute("formAction"), t !== null && (c = t, p = null));
      var b = new Ca(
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
                if (kl !== 0) {
                  var T = new FormData(u, p);
                  Fc(
                    l,
                    {
                      pending: !0,
                      data: T,
                      method: u.method,
                      action: c
                    },
                    null,
                    T
                  );
                }
              } else
                typeof c == "function" && (b.preventDefault(), T = new FormData(u, p), Fc(
                  l,
                  {
                    pending: !0,
                    data: T,
                    method: u.method,
                    action: c
                  },
                  c,
                  T
                ));
            },
            currentTarget: u
          }
        ]
      });
    }
  }
  for (var $f = 0; $f < sc.length; $f++) {
    var Bf = sc[$f], yE = Bf.toLowerCase(), SE = Bf[0].toUpperCase() + Bf.slice(1);
    pn(
      yE,
      "on" + SE
    );
  }
  pn(cm, "onAnimationEnd"), pn(fm, "onAnimationIteration"), pn(dm, "onAnimationStart"), pn("dblclick", "onDoubleClick"), pn("focusin", "onFocus"), pn("focusout", "onBlur"), pn(OC, "onTransitionRun"), pn(AC, "onTransitionStart"), pn(DC, "onTransitionCancel"), pn(gm, "onTransitionEnd"), to("onMouseEnter", ["mouseout", "mouseover"]), to("onMouseLeave", ["mouseout", "mouseover"]), to("onPointerEnter", ["pointerout", "pointerover"]), to("onPointerLeave", ["pointerout", "pointerover"]), Si(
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
  var $r = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), xE = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat($r)
  );
  function $h(e, t) {
    t = (t & 4) !== 0;
    for (var l = 0; l < e.length; l++) {
      var o = e[l], u = o.event;
      o = o.listeners;
      e: {
        var c = void 0;
        if (t)
          for (var p = o.length - 1; 0 <= p; p--) {
            var b = o[p], T = b.instance, H = b.currentTarget;
            if (b = b.listener, T !== c && u.isPropagationStopped())
              break e;
            c = b, u.currentTarget = H;
            try {
              c(u);
            } catch (G) {
              Ra(G);
            }
            u.currentTarget = null, c = T;
          }
        else
          for (p = 0; p < o.length; p++) {
            if (b = o[p], T = b.instance, H = b.currentTarget, b = b.listener, T !== c && u.isPropagationStopped())
              break e;
            c = b, u.currentTarget = H;
            try {
              c(u);
            } catch (G) {
              Ra(G);
            }
            u.currentTarget = null, c = T;
          }
      }
    }
  }
  function Te(e, t) {
    var l = t[_p];
    l === void 0 && (l = t[_p] = /* @__PURE__ */ new Set());
    var o = e + "__bubble";
    l.has(o) || (Bh(t, e, 2, !1), l.add(o));
  }
  function Pf(e, t, l) {
    var o = 0;
    t && (o |= 4), Bh(
      l,
      e,
      o,
      t
    );
  }
  var Eu = "_reactListening" + Math.random().toString(36).slice(2);
  function Gf(e) {
    if (!e[Eu]) {
      e[Eu] = !0, Tp.forEach(function(l) {
        l !== "selectionchange" && (xE.has(l) || Pf(l, !1, e), Pf(l, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[Eu] || (t[Eu] = !0, Pf("selectionchange", !1, t));
    }
  }
  function Bh(e, t, l, o) {
    switch (Ay(t)) {
      case 2:
        var u = d_;
        break;
      case 8:
        u = g_;
        break;
      default:
        u = ud;
    }
    l = u.bind(
      null,
      t,
      l,
      e
    ), u = void 0, !Qs || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (u = !0), o ? u !== void 0 ? e.addEventListener(t, l, {
      capture: !0,
      passive: u
    }) : e.addEventListener(t, l, !0) : u !== void 0 ? e.addEventListener(t, l, {
      passive: u
    }) : e.addEventListener(t, l, !1);
  }
  function If(e, t, l, o, u) {
    var c = o;
    if ((t & 1) === 0 && (t & 2) === 0 && o !== null)
      e: for (; ; ) {
        if (o === null) return;
        var p = o.tag;
        if (p === 3 || p === 4) {
          var b = o.stateNode.containerInfo;
          if (b === u) break;
          if (p === 4)
            for (p = o.return; p !== null; ) {
              var T = p.tag;
              if ((T === 3 || T === 4) && p.stateNode.containerInfo === u)
                return;
              p = p.return;
            }
          for (; b !== null; ) {
            if (p = yi(b), p === null) return;
            if (T = p.tag, T === 5 || T === 6 || T === 26 || T === 27) {
              o = c = p;
              continue e;
            }
            b = b.parentNode;
          }
        }
        o = o.return;
      }
    Bp(function() {
      var H = c, G = Xs(l), q = [];
      e: {
        var N = pm.get(e);
        if (N !== void 0) {
          var P = Ca, J = e;
          switch (e) {
            case "keypress":
              if (xa(l) === 0) break e;
            case "keydown":
            case "keyup":
              P = iC;
              break;
            case "focusin":
              J = "focus", P = Ws;
              break;
            case "focusout":
              J = "blur", P = Ws;
              break;
            case "beforeblur":
            case "afterblur":
              P = Ws;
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
              P = Ip;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              P = Y1;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              P = sC;
              break;
            case cm:
            case fm:
            case dm:
              P = Q1;
              break;
            case gm:
              P = fC;
              break;
            case "scroll":
            case "scrollend":
              P = q1;
              break;
            case "wheel":
              P = gC;
              break;
            case "copy":
            case "cut":
            case "paste":
              P = k1;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              P = Fp;
              break;
            case "submit":
              P = aC;
              break;
            case "toggle":
            case "beforetoggle":
              P = mC;
          }
          var fe = (t & 4) !== 0, Ee = !fe && (e === "scroll" || e === "scrollend"), j = fe ? N !== null ? N + "Capture" : null : N;
          fe = [];
          for (var A = H, U; A !== null; ) {
            var I = A;
            if (U = I.stateNode, I = I.tag, I !== 5 && I !== 26 && I !== 27 || U === null || j === null || (I = ar(A, j), I != null && fe.push(
              Br(A, I, U)
            )), Ee) break;
            A = A.return;
          }
          0 < fe.length && (N = new P(
            N,
            J,
            null,
            l,
            G
          ), q.push({ event: N, listeners: fe }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (P = e === "mouseover" || e === "pointerover", N = e === "mouseout" || e === "pointerout", P && l !== Ys && (J = l.relatedTarget || l.fromElement) && (yi(J) || J[Ji]))
            break e;
          (N || P) && (J = G.window === G ? G : (P = G.ownerDocument) ? P.defaultView || P.parentWindow : window, N ? (P = l.relatedTarget || l.toElement, N = H, P = P ? yi(P) : null, P !== null && (Ee = f(P), fe = P.tag, P !== Ee || fe !== 5 && fe !== 27 && fe !== 6) && (P = null)) : (N = null, P = H), N !== P && (fe = Ip, I = "onMouseLeave", j = "onMouseEnter", A = "mouse", (e === "pointerout" || e === "pointerover") && (fe = Fp, I = "onPointerLeave", j = "onPointerEnter", A = "pointer"), Ee = N == null ? J : rr(N), U = P == null ? J : rr(P), J = new fe(
            I,
            A + "leave",
            N,
            l,
            G
          ), J.target = Ee, J.relatedTarget = U, I = null, yi(G) === H && (fe = new fe(
            j,
            A + "enter",
            P,
            l,
            G
          ), fe.target = U, fe.relatedTarget = Ee, I = fe), Ee = I, fe = N && P ? $(
            N,
            P,
            bE
          ) : null, N !== null && Ph(
            q,
            J,
            N,
            fe,
            !1
          ), P !== null && Ee !== null && Ph(
            q,
            Ee,
            P,
            fe,
            !0
          )));
        }
        e: {
          if (N = H ? rr(H) : window, P = N.nodeName && N.nodeName.toLowerCase(), P === "select" || P === "input" && N.type === "file")
            var ue = Wp;
          else if (kp(N))
            if (em)
              ue = RC;
            else {
              ue = EC;
              var De = CC;
            }
          else
            P = N.nodeName, !P || P.toLowerCase() !== "input" || N.type !== "checkbox" && N.type !== "radio" ? H && Fs(H.elementType) && (ue = Wp) : ue = _C;
          if (ue && (ue = ue(e, H))) {
            Jp(
              q,
              ue,
              l,
              G
            );
            break e;
          }
          De && De(e, N, H);
        }
        switch (De = H ? rr(H) : window, e) {
          case "focusin":
            (kp(De) || De.contentEditable === "true") && (ao = De, rc = H, mr = null);
            break;
          case "focusout":
            mr = rc = ao = null;
            break;
          case "mousedown":
            ac = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            ac = !1, um(q, l, G);
            break;
          case "selectionchange":
            if (TC) break;
          case "keydown":
          case "keyup":
            um(q, l, G);
        }
        var ge;
        if (tc)
          e: {
            switch (e) {
              case "compositionstart":
                var pe = "onCompositionStart";
                break e;
              case "compositionend":
                pe = "onCompositionEnd";
                break e;
              case "compositionupdate":
                pe = "onCompositionUpdate";
                break e;
            }
            pe = void 0;
          }
        else
          ro ? Qp(e, l) && (pe = "onCompositionEnd") : e === "keydown" && l.keyCode === 229 && (pe = "onCompositionStart");
        pe && (Yp && l.locale !== "ko" && (ro || pe !== "onCompositionStart" ? pe === "onCompositionEnd" && ro && (ge = Pp()) : (Ml = G, Ks = "value" in Ml ? Ml.value : Ml.textContent, ro = !0)), De = _u(H, pe), 0 < De.length && (pe = new qp(
          pe,
          e,
          null,
          l,
          G
        ), q.push({ event: pe, listeners: De }), ge ? pe.data = ge : (ge = Kp(l), ge !== null && (pe.data = ge)))), (ge = hC ? yC(e, l) : SC(e, l)) && (pe = _u(H, "onBeforeInput"), 0 < pe.length && (De = new qp(
          "onBeforeInput",
          "beforeinput",
          null,
          l,
          G
        ), q.push({
          event: De,
          listeners: pe
        }), De.data = ge)), hE(
          q,
          e,
          H,
          l,
          G
        );
      }
      $h(q, t);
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
      if (u = u.tag, u !== 5 && u !== 26 && u !== 27 || c === null || (u = ar(e, l), u != null && o.unshift(
        Br(e, u, c)
      ), u = ar(e, t), u != null && o.push(
        Br(e, u, c)
      )), e.tag === 3) return o;
      e = e.return;
    }
    return [];
  }
  function bE(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Ph(e, t, l, o, u) {
    for (var c = t._reactName, p = []; l !== null && l !== o; ) {
      var b = l, T = b.alternate, H = b.stateNode;
      if (b = b.tag, T !== null && T === o) break;
      b !== 5 && b !== 26 && b !== 27 || H === null || (T = H, u ? (H = ar(l, c), H != null && p.unshift(
        Br(l, H, T)
      )) : u || (H = ar(l, c), H != null && p.push(
        Br(l, H, T)
      ))), l = l.return;
    }
    p.length !== 0 && e.push({ event: t, listeners: p });
  }
  var CE = /\r\n?/g, EE = /\u0000|\uFFFD/g;
  function Gh(e) {
    return (typeof e == "string" ? e : "" + e).replace(CE, `
`).replace(EE, "");
  }
  function Ih(e, t) {
    return t = Gh(t), Gh(e) === t;
  }
  function $e(e, t, l, o, u, c) {
    switch (l) {
      case "children":
        if (typeof o == "string")
          t === "body" || t === "textarea" && o === "" || lo(e, o);
        else if (typeof o == "number" || typeof o == "bigint")
          t !== "body" && lo(e, "" + o);
        else return;
        break;
      case "className":
        ha(e, "class", o);
        break;
      case "tabIndex":
        ha(e, "tabindex", o);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        ha(e, l, o);
        break;
      case "style":
        Up(e, o, c);
        return;
      case "data":
        if (t !== "object") {
          ha(e, "data", o);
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
        o = ya(o), e.setAttribute(l, o);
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
          typeof c == "function" && (l === "formAction" ? (t !== "input" && $e(e, t, "name", u.name, u, null), $e(
            e,
            t,
            "formEncType",
            u.formEncType,
            u,
            null
          ), $e(
            e,
            t,
            "formMethod",
            u.formMethod,
            u,
            null
          ), $e(
            e,
            t,
            "formTarget",
            u.formTarget,
            u,
            null
          )) : ($e(e, t, "encType", u.encType, u, null), $e(e, t, "method", u.method, u, null), $e(e, t, "target", u.target, u, null)));
        if (o == null || typeof o == "symbol" || typeof o == "boolean") {
          e.removeAttribute(l);
          break;
        }
        o = ya(o), e.setAttribute(l, o);
        break;
      case "onClick":
        o != null && (e.onclick = wn);
        return;
      case "onScroll":
        o != null && Te("scroll", e);
        return;
      case "onScrollEnd":
        o != null && Te("scrollend", e);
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
        l = ya(o), e.setAttributeNS(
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
        Te("beforetoggle", e), Te("toggle", e), va(e, "popover", o);
        break;
      case "xlinkActuate":
        el(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          o
        );
        break;
      case "xlinkArcrole":
        el(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          o
        );
        break;
      case "xlinkRole":
        el(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          o
        );
        break;
      case "xlinkShow":
        el(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          o
        );
        break;
      case "xlinkTitle":
        el(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          o
        );
        break;
      case "xlinkType":
        el(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          o
        );
        break;
      case "xmlBase":
        el(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          o
        );
        break;
      case "xmlLang":
        el(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          o
        );
        break;
      case "xmlSpace":
        el(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          o
        );
        break;
      case "is":
        va(e, "is", o);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < l.length) || l[0] !== "o" && l[0] !== "O" || l[1] !== "n" && l[1] !== "N")
          l = G1.get(l) || l, va(e, l, o);
        else return;
    }
    ze = !0;
  }
  function qf(e, t, l, o, u, c) {
    switch (l) {
      case "style":
        Up(e, o, c);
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
        if (typeof o == "string") lo(e, o);
        else if (typeof o == "number" || typeof o == "bigint")
          lo(e, "" + o);
        else return;
        break;
      case "onScroll":
        o != null && Te("scroll", e);
        return;
      case "onScrollEnd":
        o != null && Te("scrollend", e);
        return;
      case "onClick":
        o != null && (e.onclick = wn);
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
        if (!Op.hasOwnProperty(l))
          e: {
            if (l[0] === "o" && l[1] === "n" && (u = l.endsWith("Capture"), c = l.slice(2, u ? l.length - 7 : void 0), t = e[At] || null, t = t != null ? t[l] : null, typeof t == "function" && e.removeEventListener(c, t, u), typeof o == "function")) {
              typeof t != "function" && t !== null && (l in e ? e[l] = null : e.hasAttribute(l) && e.removeAttribute(l)), e.addEventListener(c, o, u);
              break e;
            }
            ze = !0, l in e ? e[l] = o : o === !0 ? e.setAttribute(l, "") : va(e, l, o);
          }
        return;
    }
    ze = !0;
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
        Te("error", e), Te("load", e);
        var o = !1, u = !1, c;
        for (c in l)
          if (l.hasOwnProperty(c)) {
            var p = l[c];
            if (p != null)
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
                  $e(e, t, c, p, l, null);
              }
          }
        u && $e(e, t, "srcSet", l.srcSet, l, null), o && $e(e, t, "src", l.src, l, null);
        return;
      case "input":
        Te("invalid", e);
        var b = c = p = u = null, T = null, H = null;
        for (o in l)
          if (l.hasOwnProperty(o)) {
            var G = l[o];
            if (G != null)
              switch (o) {
                case "name":
                  u = G;
                  break;
                case "type":
                  p = G;
                  break;
                case "checked":
                  T = G;
                  break;
                case "defaultChecked":
                  H = G;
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
                  $e(e, t, o, G, l, null);
              }
          }
        jp(
          e,
          c,
          b,
          T,
          H,
          p,
          u,
          !1
        );
        return;
      case "select":
        Te("invalid", e), o = p = c = null;
        for (u in l)
          if (l.hasOwnProperty(u) && (b = l[u], b != null))
            switch (u) {
              case "value":
                c = b;
                break;
              case "defaultValue":
                p = b;
                break;
              case "multiple":
                o = b;
              default:
                $e(e, t, u, b, l, null);
            }
        t = c, l = p, e.multiple = !!o, t != null ? no(e, !!o, t, !1) : l != null && no(e, !!o, l, !0);
        return;
      case "textarea":
        Te("invalid", e), c = u = o = null;
        for (p in l)
          if (l.hasOwnProperty(p) && (b = l[p], b != null))
            switch (p) {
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
                $e(e, t, p, b, l, null);
            }
        Lp(e, o, u, c);
        return;
      case "option":
        for (T in l)
          if (l.hasOwnProperty(T) && (o = l[T], o != null))
            switch (T) {
              case "selected":
                e.selected = o && typeof o != "function" && typeof o != "symbol";
                break;
              default:
                $e(e, t, T, o, l, null);
            }
        return;
      case "dialog":
        Te("beforetoggle", e), Te("toggle", e), Te("cancel", e), Te("close", e);
        break;
      case "iframe":
      case "object":
        Te("load", e);
        break;
      case "video":
      case "audio":
        for (o = 0; o < $r.length; o++)
          Te($r[o], e);
        break;
      case "image":
        Te("error", e), Te("load", e);
        break;
      case "details":
        Te("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        Te("error", e), Te("load", e);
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
        for (H in l)
          if (l.hasOwnProperty(H) && (o = l[H], o != null))
            switch (H) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(a(137, t));
              default:
                $e(e, t, H, o, l, null);
            }
        return;
      default:
        if (Fs(t)) {
          for (G in l)
            l.hasOwnProperty(G) && (o = l[G], o !== void 0 && qf(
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
      l.hasOwnProperty(b) && (o = l[b], o != null && $e(e, t, b, o, l, null));
  }
  var _E = {};
  function RE(e, t, l, o) {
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
        var u = null, c = null, p = null, b = null, T = null, H = null, G = null;
        for (P in l) {
          var q = l[P];
          if (l.hasOwnProperty(P) && q != null)
            switch (P) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                T = q;
              default:
                o.hasOwnProperty(P) || $e(e, t, P, null, o, q);
            }
        }
        for (var N in o) {
          var P = o[N];
          if (q = l[N], o.hasOwnProperty(N) && (P != null || q != null))
            switch (N) {
              case "type":
                P !== q && (ze = !0), c = P;
                break;
              case "name":
                P !== q && (ze = !0), u = P;
                break;
              case "checked":
                P !== q && (ze = !0), H = P;
                break;
              case "defaultChecked":
                P !== q && (ze = !0), G = P;
                break;
              case "value":
                P !== q && (ze = !0), p = P;
                break;
              case "defaultValue":
                P !== q && (ze = !0), b = P;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (P != null)
                  throw Error(a(137, t));
                break;
              default:
                P !== q && $e(
                  e,
                  t,
                  N,
                  P,
                  o,
                  q
                );
            }
        }
        Is(
          e,
          p,
          b,
          T,
          H,
          G,
          c,
          u
        );
        return;
      case "select":
        P = p = b = N = null;
        for (c in l)
          if (T = l[c], l.hasOwnProperty(c) && T != null)
            switch (c) {
              case "value":
                break;
              case "multiple":
                P = T;
              default:
                o.hasOwnProperty(c) || $e(
                  e,
                  t,
                  c,
                  null,
                  o,
                  T
                );
            }
        for (u in o)
          if (c = o[u], T = l[u], o.hasOwnProperty(u) && (c != null || T != null))
            switch (u) {
              case "value":
                c !== T && (ze = !0), N = c;
                break;
              case "defaultValue":
                c !== T && (ze = !0), b = c;
                break;
              case "multiple":
                c !== T && (ze = !0), p = c;
              default:
                c !== T && $e(
                  e,
                  t,
                  u,
                  c,
                  o,
                  T
                );
            }
        t = b, l = p, o = P, N != null ? no(e, !!l, N, !1) : !!o != !!l && (t != null ? no(e, !!l, t, !0) : no(e, !!l, l ? [] : "", !1));
        return;
      case "textarea":
        P = N = null;
        for (b in l)
          if (u = l[b], l.hasOwnProperty(b) && u != null && !o.hasOwnProperty(b))
            switch (b) {
              case "value":
                break;
              case "children":
                break;
              default:
                $e(e, t, b, null, o, u);
            }
        for (p in o)
          if (u = o[p], c = l[p], o.hasOwnProperty(p) && (u != null || c != null))
            switch (p) {
              case "value":
                u !== c && (ze = !0), N = u;
                break;
              case "defaultValue":
                u !== c && (ze = !0), P = u;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (u != null) throw Error(a(91));
                break;
              default:
                u !== c && $e(e, t, p, u, o, c);
            }
        Hp(e, N, P);
        return;
      case "option":
        for (var J in l)
          if (N = l[J], l.hasOwnProperty(J) && N != null && !o.hasOwnProperty(J))
            switch (J) {
              case "selected":
                e.selected = !1;
                break;
              default:
                $e(
                  e,
                  t,
                  J,
                  null,
                  o,
                  N
                );
            }
        for (T in o)
          if (N = o[T], P = l[T], o.hasOwnProperty(T) && N !== P && (N != null || P != null))
            switch (T) {
              case "selected":
                N !== P && (ze = !0), e.selected = N && typeof N != "function" && typeof N != "symbol";
                break;
              default:
                $e(
                  e,
                  t,
                  T,
                  N,
                  o,
                  P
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
          N = l[fe], l.hasOwnProperty(fe) && N != null && !o.hasOwnProperty(fe) && $e(e, t, fe, null, o, N);
        for (H in o)
          if (N = o[H], P = l[H], o.hasOwnProperty(H) && N !== P && (N != null || P != null))
            switch (H) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (N != null)
                  throw Error(a(137, t));
                break;
              default:
                $e(
                  e,
                  t,
                  H,
                  N,
                  o,
                  P
                );
            }
        return;
      default:
        if (Fs(t)) {
          for (var Ee in l)
            N = l[Ee], l.hasOwnProperty(Ee) && N !== void 0 && !o.hasOwnProperty(Ee) && qf(
              e,
              t,
              Ee,
              void 0,
              o,
              N
            );
          for (G in o)
            N = o[G], P = l[G], !o.hasOwnProperty(G) || N === P || N === void 0 && P === void 0 || qf(
              e,
              t,
              G,
              N,
              o,
              P
            );
          return;
        }
    }
    for (var j in l)
      N = l[j], l.hasOwnProperty(j) && N != null && !o.hasOwnProperty(j) && $e(e, t, j, null, o, N);
    for (q in o)
      N = o[q], P = l[q], !o.hasOwnProperty(q) || N === P || N == null && P == null || $e(e, t, q, N, o, P);
  }
  function qh(e) {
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
  function wE() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, l = performance.getEntriesByType("resource"), o = 0; o < l.length; o++) {
        var u = l[o], c = u.transferSize, p = u.initiatorType, b = u.duration;
        if (c && b && qh(p)) {
          for (p = 0, b = u.responseEnd, o += 1; o < l.length; o++) {
            var T = l[o], H = T.startTime;
            if (H > b) break;
            var G = T.transferSize, q = T.initiatorType;
            G && qh(q) && (T = T.responseEnd, p += G * (T < b ? 1 : (b - H) / (T - H)));
          }
          if (--o, t += 8 * (c + p) / (u.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var Ff = null, Yf = null;
  function Pr(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Fh(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Yh(e, t) {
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
  function Xh(e, t, l, o) {
    return l = Pr(
      l
    ).createElement(e), l[pt] = o, l[At] = t, St(l, e, t), ct(l), l;
  }
  function Xf(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var Zf = null;
  function TE() {
    var e = window.event;
    return e && e.type === "popstate" ? e === Zf ? !1 : (Zf = e, !0) : (Zf = null, !1);
  }
  var Qf = typeof setTimeout == "function" ? setTimeout : void 0, OE = typeof clearTimeout == "function" ? clearTimeout : void 0, Zh = typeof Promise == "function" ? Promise : void 0, Qh = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Qf, AE = typeof queueMicrotask == "function" ? queueMicrotask : typeof Zh < "u" ? function(e) {
    return Zh.resolve(null).then(e).catch(DE);
  } : Qf;
  function DE(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function Jl(e) {
    return e === "head";
  }
  function Kh(e, t) {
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
          ld(
            e.ownerDocument.documentElement
          );
        else if (l === "head") {
          l = e.ownerDocument.head, ld(l);
          for (var c = l.firstChild; c; ) {
            var p = c.nextSibling, b = c.nodeName;
            c[or] || b === "SCRIPT" || b === "STYLE" || b === "LINK" && c.rel.toLowerCase() === "stylesheet" || l.removeChild(c), c = p;
          }
        } else
          l === "body" && ld(e.ownerDocument.body);
      l = u;
    } while (l);
    Po(t);
  }
  function kh(e, t) {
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
  function Jh(e, t, l) {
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
  function Wh(e, t) {
    e = e.style, t = t.style;
    var l = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), l = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = l == null || typeof l == "boolean" ? "" : ("" + l).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (l = t.display, e.display = l == null || typeof l == "boolean" ? "" : l, l = t.margin, l != null ? e.margin = l : (l = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = l == null || typeof l == "boolean" ? "" : l, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function NE(e, t, l) {
    return l = l.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= l.innerHeight && e.left <= l.innerWidth
    };
  }
  function Kf(e) {
    var t = e.getBoundingClientRect(), l = getComputedStyle(e);
    return NE(t, l, e);
  }
  function ME(e) {
    return e.documentElement.clientHeight;
  }
  function zE(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function jE(e, t, l, o, u, c, p, b, T) {
    var H = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var G = H.startViewTransition({
        update: function() {
          var N = H.defaultView, P = N.navigation && N.navigation.transition, J = H.fonts.status;
          o();
          var fe = [];
          if (J === "loaded" && (ME(H), H.fonts.status === "loading" && fe.push(H.fonts.ready)), J = fe.length, e !== null)
            for (var Ee = e.suspenseyImages, j = 0, A = 0; A < Ee.length; A++) {
              var U = Ee[A];
              if (!U.complete) {
                var I = U.getBoundingClientRect();
                if (0 < I.bottom && 0 < I.right && I.top < N.innerHeight && I.left < N.innerWidth) {
                  if (j += xy(U), j > Tu) {
                    fe.length = J;
                    break;
                  }
                  U = new Promise(
                    zE.bind(U)
                  ), fe.push(U);
                }
              }
            }
          if (0 < fe.length)
            return N = Promise.race([
              Promise.all(fe),
              new Promise(function(ue) {
                return setTimeout(ue, 500);
              })
            ]).then(u, u), (P ? Promise.allSettled([P.finished, N]) : N).then(c, c);
          if (u(), P)
            return P.finished.then(
              c,
              c
            );
          c();
        },
        types: l
      });
      H.__reactViewTransition = G;
      var q = [];
      return G.ready.then(
        function() {
          for (var N = H.documentElement.getAnimations({
            subtree: !0
          }), P = 0; P < N.length; P++) {
            var J = N[P], fe = J.effect, Ee = fe.pseudoElement;
            if (Ee != null && Ee.startsWith("::view-transition")) {
              q.push(J), J = fe.getKeyframes();
              for (var j = Ee = void 0, A = !0, U = 0; U < J.length; U++) {
                var I = J[U], ue = I.width;
                if (Ee === void 0) Ee = ue;
                else if (Ee !== ue) {
                  A = !1;
                  break;
                }
                if (ue = I.height, j === void 0) j = ue;
                else if (j !== ue) {
                  A = !1;
                  break;
                }
                delete I.width, delete I.height, I.transform === "none" && delete I.transform;
              }
              A && Ee !== void 0 && j !== void 0 && (fe.setKeyframes(J), A = getComputedStyle(
                fe.target,
                fe.pseudoElement
              ), A.width !== Ee || A.height !== j) && (A = J[0], A.width = Ee, A.height = j, A = J[J.length - 1], A.width = Ee, A.height = j, fe.setKeyframes(J));
            }
          }
          p();
        },
        function(N) {
          H.__reactViewTransition === G && (H.__reactViewTransition = null);
          try {
            if (typeof N == "object" && N !== null)
              switch (N.name) {
                case "InvalidStateError":
                  (N.message === "View transition was skipped because document visibility state is hidden." || N.message === "Skipping view transition because document visibility state has become hidden." || N.message === "Skipping view transition because viewport size changed." || N.message === "Transition was aborted because of invalid state") && (N = null);
              }
            N !== null && T(N);
          } finally {
            o(), u(), p();
          }
        }
      ), G.finished.finally(function() {
        for (var N = 0; N < q.length; N++)
          q[N].cancel();
        H.__reactViewTransition === G && (H.__reactViewTransition = null), b();
      }), G;
    } catch {
      return o(), u(), p(), null;
    }
  }
  function $i(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  $i.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : V({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, $i.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, l = e.getAnimations({ subtree: !0 }), o = [], u = 0; u < l.length; u++) {
      var c = l[u].effect;
      c !== null && c.target === e && c.pseudoElement === t && o.push(l[u]);
    }
    return o;
  }, $i.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function ey(e) {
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
      if (ny(c, e, t, l) === -1) {
        var p = this, b = t;
        l != null && typeof l != "boolean" && l.once === !0 && (b = function(T) {
          p.removeEventListener(
            e,
            t,
            l
          ), typeof t == "function" ? t.call(this, T) : t.handleEvent(T);
        }), o !== null && (u = p.removeEventListener.bind(
          p,
          e,
          t,
          l
        ), o.addEventListener("abort", u, { once: !0 }), u = o.removeEventListener.bind(o, "abort", u)), o = Ho(l), c.push({
          type: e,
          listener: t,
          optionsOrUseCapture: l,
          attachedListener: b,
          cleanup: u
        }), h(
          this._fragmentFiber.child,
          !1,
          HE,
          e,
          b,
          o
        );
      }
      this._eventListeners = c;
    }
  };
  function HE(e, t, l, o) {
    return w(e).addEventListener(
      t,
      l,
      o
    ), !1;
  }
  Zt.prototype.removeEventListener = function(e, t, l) {
    var o = this._eventListeners;
    if (o !== null && (t = ny(
      o,
      e,
      t,
      l
    ), t !== -1)) {
      var u = o[t];
      l = u.attachedListener;
      var c = u.cleanup;
      u = Ho(u.optionsOrUseCapture), h(
        this._fragmentFiber.child,
        !1,
        LE,
        e,
        l,
        u
      ), o.splice(t, 1), c !== null && c();
    }
  };
  function LE(e, t, l, o) {
    return w(e).removeEventListener(
      t,
      l,
      o
    ), !1;
  }
  function Ho(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function ty(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function ny(e, t, l, o) {
    if (e.length === 0) return -1;
    o = ty(o);
    for (var u = 0; u < e.length; u++) {
      var c = e[u];
      if (c.type === t && c.listener === l && ty(c.optionsOrUseCapture) === o)
        return u;
    }
    return -1;
  }
  Zt.prototype.dispatchEvent = function(e) {
    var t = S(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = w(t);
    var l = this._eventListeners;
    if (l !== null && 0 < l.length || !e.bubbles) {
      var o = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (l)
        for (var u = 0; u < l.length; u++) {
          var c = l[u];
          o.addEventListener(
            c.type,
            c.attachedListener,
            Ho(c.optionsOrUseCapture)
          );
        }
      if (t.appendChild(o), e = o.dispatchEvent(e), l)
        for (u = 0; u < l.length; u++)
          c = l[u], o.removeEventListener(
            c.type,
            c.attachedListener,
            Ho(c.optionsOrUseCapture)
          );
      return t.removeChild(o), e;
    }
    return t.dispatchEvent(e);
  }, Zt.prototype.focus = function(e) {
    h(
      this._fragmentFiber.child,
      !0,
      ly,
      e,
      void 0,
      void 0
    );
  };
  function ly(e, t) {
    return e.tag === 6 ? !1 : (e = w(e), ZE(e, t));
  }
  Zt.prototype.focusLast = function(e) {
    var t = [];
    h(
      this._fragmentFiber.child,
      !0,
      kf,
      t,
      void 0,
      void 0
    );
    for (var l = t.length - 1; 0 <= l && !ly(t[l], e); l--) ;
  };
  function kf(e, t) {
    return t.push(e), !1;
  }
  Zt.prototype.blur = function() {
    var e = S(
      this._fragmentFiber
    );
    e !== null && (e = w(e), e = Pr(e).activeElement, e !== null && h(
      this._fragmentFiber.child,
      !1,
      VE,
      e,
      void 0,
      void 0
    ));
  };
  function VE(e, t) {
    return e.tag === 6 ? !1 : (e = w(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  Zt.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), h(
      this._fragmentFiber.child,
      !1,
      UE,
      e,
      void 0,
      void 0
    );
  };
  function UE(e, t) {
    return e.tag === 6 || (e = w(e), t.observe(e)), !1;
  }
  Zt.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), h(
        this._fragmentFiber.child,
        !1,
        $E,
        e,
        void 0,
        void 0
      );
      for (var l = t = 0; l < Sn.length; l++) {
        var o = Sn[l];
        o.fragmentInstance === this && o.observer === e ? e.unobserve(o.instance) : Sn[t++] = o;
      }
      Sn.length = t;
    }
  };
  function $E(e, t) {
    return e.tag === 6 || (e = w(e), t.unobserve(e)), !1;
  }
  var Sn = [], Jf = !1;
  function BE(e, t, l) {
    Sn.push({
      fragmentInstance: e,
      observer: t,
      instance: l
    }), Jf || (Jf = !0, QE(function() {
      Jf = !1;
      var o = Sn;
      Sn = [];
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
      PE,
      e,
      void 0,
      void 0
    ), e;
  };
  function PE(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var l = e.ownerDocument.createRange();
      l.selectNodeContents(e), t.push.apply(t, l.getClientRects());
    } else
      e = w(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  Zt.prototype.getRootNode = function(e) {
    var t = S(
      this._fragmentFiber
    );
    return t === null ? this : w(t).getRootNode(e);
  }, Zt.prototype.compareDocumentPosition = function(e) {
    var t = S(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var l = [];
    h(
      this._fragmentFiber.child,
      !1,
      kf,
      l,
      void 0,
      void 0
    );
    var o = w(t);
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
      return l === e ? u = Node.DOCUMENT_POSITION_CONTAINS : o & Node.DOCUMENT_POSITION_CONTAINED_BY && (l = _(t)[1], l === null ? u = Node.DOCUMENT_POSITION_PRECEDING : (e = w(l).compareDocumentPosition(
        e
      ), u = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), u |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = w(l[0]), u = w(l[l.length - 1]);
    var c = C(this._fragmentFiber) ? t.parentElement : o;
    if (c == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    o = c.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, c = c.compareDocumentPosition(u) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var p = t.compareDocumentPosition(e), b = u.compareDocumentPosition(e), T = p & Node.DOCUMENT_POSITION_CONTAINED_BY || b & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return b = o && c && p & Node.DOCUMENT_POSITION_FOLLOWING && b & Node.DOCUMENT_POSITION_PRECEDING, t = o && t === e || c && u === e || T || b ? Node.DOCUMENT_POSITION_CONTAINED_BY : !o && t === e || !c && u === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : p, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || GE(
      t,
      this._fragmentFiber,
      l[0],
      l[l.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function GE(e, t, l, o, u) {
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
      L,
      c,
      l
    ), c = O, O = null, t = c !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!c) && !(t = c === o) && (t = $(
      o,
      c,
      z
    ), t === null ? t = !1 : (h(
      t,
      !0,
      M,
      c,
      o
    ), c = O, B = O = null, t = c !== null)), t) : !1;
  }
  function iy(e, t) {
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
      kf,
      t,
      void 0,
      void 0
    );
    var l = e !== !1;
    if (t.length === 0) {
      var o = _(
        this._fragmentFiber
      );
      if (o = l ? o[1] || o[0] || S(this._fragmentFiber) : o[0] || o[1], o === null) return;
      if (o.tag === 6) {
        e = w(o), iy(e, l);
        return;
      }
      if (o = w(o), o.nodeType !== 9) {
        if (o.nodeType === 11) {
          l = "host" in o ? o.host : null, l !== null && l.scrollIntoView(e);
          return;
        }
        o.scrollIntoView(e);
      }
    }
    for (o = l ? t.length - 1 : 0; o !== (l ? -1 : t.length); ) {
      var u = t[o];
      u.tag === 6 ? (u = w(u), iy(u, l)) : w(u).scrollIntoView(e), o += l ? -1 : 1;
    }
  };
  function IE(e, t) {
    return e = w(e), oy(e, t), !1;
  }
  function oy(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function ry(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var o = 0; o < l.length; o++) {
        var u = l[o];
        e.addEventListener(
          u.type,
          u.attachedListener,
          Ho(u.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (l = t._observers, l !== null && l.forEach(function(c) {
      for (var p = 0, b = 0; b < Sn.length; b++) {
        var T = Sn[b];
        (T.fragmentInstance !== t || T.observer !== c || T.instance !== e) && (Sn[p++] = T);
      }
      Sn.length = p, c.observe(e);
    }), oy(e, t));
  }
  function qE(e, t) {
    var l = t._eventListeners;
    if (l !== null)
      for (var o = 0; o < l.length; o++) {
        var u = l[o];
        e.removeEventListener(
          u.type,
          u.attachedListener,
          Ho(u.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (l = t._observers, l !== null && l.forEach(function(c) {
      typeof c.rootMargin == "string" ? BE(
        t,
        c,
        e
      ) : c.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function Wf(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var l = t;
      switch (t = t.nextSibling, l.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Wf(l), ma(l);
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
  function FE(e, t, l, o) {
    for (; e.nodeType === 1; ) {
      var u = l;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!o && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (o) {
        if (!e[or])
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
      if (e = an(e.nextSibling), e === null) break;
    }
    return null;
  }
  function YE(e, t, l) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !l || (e = an(e.nextSibling), e === null)) return null;
    return e;
  }
  function ay(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = an(e.nextSibling), e === null)) return null;
    return e;
  }
  function ed(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function td(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function XE(e, t) {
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
  function an(e) {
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
  var nd = null;
  function uy(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var l = e.data;
        if (l === "/$" || l === "/&") {
          if (t === 0)
            return an(e.nextSibling);
          t--;
        } else
          l !== "$" && l !== "$!" && l !== "$?" && l !== "$~" && l !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function sy(e) {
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
    Qh(function() {
      Qh(function(t) {
        return e(t);
      });
    });
  }
  function cy(e, t, l) {
    switch (t = Pr(l), e) {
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
  function fy(e, t, l) {
    for (var o in l) {
      var u = l[o];
      l.hasOwnProperty(o) && u != null && $e(e, t, o, null, _E, u);
    }
    l.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === wn && (e.onclick = null), ma(e);
  }
  function ld(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    ma(e);
  }
  var un = /* @__PURE__ */ new Map(), dy = /* @__PURE__ */ new Set();
  function Gr(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var gl = ae.d;
  ae.d = {
    f: KE,
    r: kE,
    D: JE,
    C: WE,
    L: e_,
    m: t_,
    X: l_,
    S: n_,
    M: i_
  };
  function KE() {
    var e = gl.f(), t = yu();
    return e || t;
  }
  function kE(e) {
    var t = Wi(e);
    t !== null && t.tag === 5 && t.type === "form" ? pv(t) : gl.r(e);
  }
  var Lo = typeof document > "u" ? null : document;
  function gy(e, t, l) {
    var o = Lo;
    if (o && typeof t == "string" && t) {
      var u = Wt(t);
      u = 'link[rel="' + e + '"][href="' + u + '"]', typeof l == "string" && (u += '[crossorigin="' + l + '"]'), dy.has(u) || (dy.add(u), e = { rel: e, crossOrigin: l, href: t }, o.querySelector(u) === null && (t = o.createElement("link"), St(t, "link", e), ct(t), o.head.appendChild(t)));
    }
  }
  function JE(e) {
    gl.D(e), gy("dns-prefetch", e, null);
  }
  function WE(e, t) {
    gl.C(e, t), gy("preconnect", e, t);
  }
  function e_(e, t, l) {
    gl.L(e, t, l);
    var o = Lo;
    if (o && e && t) {
      var u = 'link[rel="preload"][as="' + Wt(t) + '"]';
      t === "image" && l && l.imageSrcSet ? (u += '[imagesrcset="' + Wt(
        l.imageSrcSet
      ) + '"]', typeof l.imageSizes == "string" && (u += '[imagesizes="' + Wt(
        l.imageSizes
      ) + '"]')) : u += '[href="' + Wt(e) + '"]';
      var c = u;
      switch (t) {
        case "style":
          c = Vo(e);
          break;
        case "script":
          c = Uo(e);
      }
      if (!(un.has(c) || (e = V(
        {
          rel: "preload",
          href: t === "image" && l && l.imageSrcSet ? void 0 : e,
          as: t
        },
        l
      ), un.set(c, e), o.querySelector(u) !== null || t === "style" && o.querySelector(Ir(c)) || t === "script" && o.querySelector(qr(c))))) {
        var p = o.createElement("link");
        St(p, "link", e), t === "style" && (p[pa] = !0, p.onload = p.onerror = function() {
          wp(p);
        }), ct(p), o.head.appendChild(p);
      }
    }
  }
  function t_(e, t) {
    gl.m(e, t);
    var l = Lo;
    if (l && e) {
      var o = t && typeof t.as == "string" ? t.as : "script", u = 'link[rel="modulepreload"][as="' + Wt(o) + '"][href="' + Wt(e) + '"]', c = u;
      switch (o) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          c = Uo(e);
      }
      if (!un.has(c) && (e = V({ rel: "modulepreload", href: e }, t), un.set(c, e), l.querySelector(u) === null)) {
        switch (o) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (l.querySelector(qr(c)))
              return;
        }
        o = l.createElement("link"), St(o, "link", e), ct(o), l.head.appendChild(o);
      }
    }
  }
  function n_(e, t, l) {
    gl.S(e, t, l);
    var o = Lo;
    if (o && e) {
      var u = eo(o).hoistableStyles, c = Vo(e);
      t = t || "default";
      var p = u.get(c);
      if (!p) {
        var b = { loading: 0, preload: null };
        if (p = o.querySelector(
          Ir(c)
        ))
          b.loading = 5;
        else {
          e = V(
            { rel: "stylesheet", href: e, "data-precedence": t },
            l
          ), (l = un.get(c)) && id(e, l);
          var T = p = o.createElement("link");
          ct(T), St(T, "link", e), T._p = new Promise(function(H, G) {
            T.onload = H, T.onerror = G;
          }), T.addEventListener("load", function() {
            b.loading |= 1;
          }), T.addEventListener("error", function() {
            b.loading |= 2;
          }), b.loading |= 4, Ru(p, t, o);
        }
        p = {
          type: "stylesheet",
          instance: p,
          count: 1,
          state: b
        }, u.set(c, p);
      }
    }
  }
  function l_(e, t) {
    gl.X(e, t);
    var l = Lo;
    if (l && e) {
      var o = eo(l).hoistableScripts, u = Uo(e), c = o.get(u);
      c || (c = l.querySelector(qr(u)), c || (e = V({ src: e, async: !0 }, t), (t = un.get(u)) && od(e, t), c = l.createElement("script"), ct(c), St(c, "link", e), l.head.appendChild(c)), c = {
        type: "script",
        instance: c,
        count: 1,
        state: null
      }, o.set(u, c));
    }
  }
  function i_(e, t) {
    gl.M(e, t);
    var l = Lo;
    if (l && e) {
      var o = eo(l).hoistableScripts, u = Uo(e), c = o.get(u);
      c || (c = l.querySelector(qr(u)), c || (e = V({ src: e, async: !0, type: "module" }, t), (t = un.get(u)) && od(e, t), c = l.createElement("script"), ct(c), St(c, "link", e), l.head.appendChild(c)), c = {
        type: "script",
        instance: c,
        count: 1,
        state: null
      }, o.set(u, c));
    }
  }
  function py(e, t, l, o) {
    var u = (u = Rn.current) ? Gr(u) : null;
    if (!u) throw Error(a(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof l.precedence == "string" && typeof l.href == "string" ? (l = Vo(l.href), t = eo(
          u
        ).hoistableStyles, o = t.get(l), o || (o = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(l, o)), o) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (l.rel === "stylesheet" && typeof l.href == "string" && typeof l.precedence == "string") {
          e = Vo(l.href);
          var c = eo(
            u
          ).hoistableStyles, p = c.get(e);
          if (p || (u = u.ownerDocument || u, p = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, c.set(e, p), (c = u.querySelector(
            Ir(e)
          )) ? c._p || (p.instance = c, p.state.loading = 5) : (c = un.get(e), c || (c = {
            rel: "preload",
            as: "style",
            href: l.href,
            crossOrigin: l.crossOrigin,
            integrity: l.integrity,
            media: l.media,
            hrefLang: l.hrefLang,
            referrerPolicy: l.referrerPolicy
          }, un.set(e, c)), o_(
            u,
            e,
            c,
            p.state
          ))), t && o === null)
            throw Error(a(528, ""));
          return p;
        }
        if (t && o !== null)
          throw Error(a(529, ""));
        return null;
      case "script":
        return t = l.async, l = l.src, typeof l == "string" && t && typeof t != "function" && typeof t != "symbol" ? (l = Uo(l), t = eo(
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
  function Vo(e) {
    return 'href="' + Wt(e) + '"';
  }
  function Ir(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function my(e) {
    return V({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function o_(e, t, l, o) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[pa] !== !0) {
        o.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[pa] = !0, t.onload = t.onerror = wp.bind(null, t), St(t, "link", l), ct(t), e.head.appendChild(t);
    o.preload = t, t.addEventListener("load", function() {
      return o.loading |= 1;
    }), t.addEventListener("error", function() {
      return o.loading |= 2;
    });
  }
  function Uo(e) {
    return '[src="' + Wt(e) + '"]';
  }
  function qr(e) {
    return "script[async]" + e;
  }
  function vy(e, t, l) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var o = e.querySelector(
            'style[data-href~="' + Wt(l.href) + '"]'
          );
          if (o)
            return t.instance = o, ct(o), o;
          var u = V({}, l, {
            "data-href": l.href,
            "data-precedence": l.precedence,
            href: null,
            precedence: null
          });
          return o = (e.ownerDocument || e).createElement(
            "style"
          ), ct(o), St(o, "style", u), Ru(o, l.precedence, e), t.instance = o;
        case "stylesheet":
          u = Vo(l.href);
          var c = e.querySelector(
            Ir(u)
          );
          if (c)
            return t.state.loading |= 4, t.instance = c, ct(c), c;
          o = my(l), (u = un.get(u)) && id(o, u), c = (e.ownerDocument || e).createElement("link"), ct(c);
          var p = c;
          return p._p = new Promise(function(b, T) {
            p.onload = b, p.onerror = T;
          }), St(c, "link", o), t.state.loading |= 4, Ru(c, l.precedence, e), t.instance = c;
        case "script":
          return c = Uo(l.src), (u = e.querySelector(
            qr(c)
          )) ? (t.instance = u, ct(u), u) : (o = l, (u = un.get(c)) && (o = V({}, l), od(o, u)), e = e.ownerDocument || e, u = e.createElement("script"), ct(u), St(u, "link", o), e.head.appendChild(u), t.instance = u);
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
    ), u = o.length ? o[o.length - 1] : null, c = u, p = 0; p < o.length; p++) {
      var b = o[p];
      if (b.dataset.precedence === t) c = b;
      else if (c !== u) break;
    }
    c ? c.parentNode.insertBefore(e, c.nextSibling) : (t = l.nodeType === 9 ? l.head : l, t.insertBefore(e, t.firstChild));
  }
  function id(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function od(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var wu = null;
  function hy(e, t, l) {
    if (wu === null) {
      var o = /* @__PURE__ */ new Map(), u = wu = /* @__PURE__ */ new Map();
      u.set(l, o);
    } else
      u = wu, o = u.get(l), o || (o = /* @__PURE__ */ new Map(), u.set(l, o));
    if (o.has(e)) return o;
    for (o.set(e, null), l = l.getElementsByTagName(e), u = 0; u < l.length; u++) {
      var c = l[u];
      if (!(c[or] || c[pt] || e === "link" && c.getAttribute("rel") === "stylesheet") && c.namespaceURI !== "http://www.w3.org/2000/svg") {
        var p = c.getAttribute(t) || "";
        p = e + p;
        var b = o.get(p);
        b ? b.push(c) : o.set(p, [c]);
      }
    }
    return o;
  }
  function rd(e, t, l) {
    e = e.ownerDocument || e, e.head.insertBefore(
      l,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function r_(e, t, l) {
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
  function yy(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function Sy(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function xy(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function by(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += xy(t), e.suspenseyImages.push(t)), e = s_.bind(e), t.decode().then(e, e));
  }
  function a_(e, t, l, o) {
    if (l.type === "stylesheet" && (typeof o.media != "string" || matchMedia(o.media).matches !== !1) && (l.state.loading & 4) === 0) {
      if (l.instance === null) {
        var u = Vo(o.href), c = t.querySelector(
          Ir(u)
        );
        if (c) {
          t = c._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = Fr.bind(e), t.then(e, e)), l.state.loading |= 4, l.instance = c, ct(c);
          return;
        }
        c = t.ownerDocument || t, o = my(o), (u = un.get(u)) && id(o, u), c = c.createElement("link"), ct(c);
        var p = c;
        p._p = new Promise(function(b, T) {
          p.onload = b, p.onerror = T;
        }), St(c, "link", o), l.instance = c;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(l, t), (t = l.state.preload) && (l.state.loading & 3) === 0 && (e.count++, l = Fr.bind(e), t.addEventListener("load", l), t.addEventListener("error", l));
    }
  }
  var Tu = 0;
  function u_(e, t) {
    return e.stylesheets && e.count === 0 && Au(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(l) {
      var o = setTimeout(function() {
        if (e.stylesheets && Au(e, e.stylesheets), e.unsuspend) {
          var c = e.unsuspend;
          e.unsuspend = null, c();
        }
      }, 6e4 + t);
      0 < e.imgBytes && Tu === 0 && (Tu = 62500 * wE());
      var u = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Au(e, e.stylesheets), e.unsuspend)) {
            var c = e.unsuspend;
            e.unsuspend = null, c();
          }
        },
        (e.imgBytes > Tu ? 50 : 800) + t
      );
      return e.unsuspend = l, function() {
        e.unsuspend = null, clearTimeout(o), clearTimeout(u);
      };
    } : null;
  }
  function Cy(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) Au(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function Fr() {
    this.count--, Cy(this);
  }
  function s_() {
    this.imgCount--, Cy(this);
  }
  var Ou = null;
  function Au(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Ou = /* @__PURE__ */ new Map(), t.forEach(c_, e), Ou = null, Fr.call(e));
  }
  function c_(e, t) {
    if (!(t.state.loading & 4)) {
      var l = Ou.get(e);
      if (l) var o = l.get(null);
      else {
        l = /* @__PURE__ */ new Map(), Ou.set(e, l);
        for (var u = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), c = 0; c < u.length; c++) {
          var p = u[c];
          (p.nodeName === "LINK" || p.getAttribute("media") !== "not all") && (l.set(p.dataset.precedence, p), o = p);
        }
        o && l.set(null, o);
      }
      u = t.instance, p = u.getAttribute("data-precedence"), c = l.get(p) || o, c === o && l.set(null, u), l.set(p, u), this.count++, o = Fr.bind(this), u.addEventListener("load", o), u.addEventListener("error", o), c ? c.parentNode.insertBefore(u, c.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(u, e.firstChild)), t.state.loading |= 4;
    }
  }
  var $o = {
    $$typeof: de,
    Provider: null,
    Consumer: null,
    _currentValue: ye,
    _currentValue2: ye,
    _threadCount: 0
  };
  function f_(e, t, l, o, u, c, p, b, T) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = $s(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = $s(0), this.hiddenUpdates = $s(null), this.identifierPrefix = o, this.onUncaughtError = u, this.onCaughtError = c, this.onRecoverableError = p, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = T, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Ey(e, t, l, o, u, c, p, b, T, H, G, q) {
    return e = new f_(
      e,
      t,
      l,
      p,
      T,
      H,
      G,
      q,
      b
    ), t = 1, c === !0 && (t |= 24), c = Dt(3, null, null, t), e.current = c, c.stateNode = e, t = xc(), t.refCount++, e.pooledCache = t, t.refCount++, c.memoizedState = {
      element: o,
      isDehydrated: l,
      cache: t
    }, _c(c), e;
  }
  function _y(e) {
    return e ? (e = co, e) : co;
  }
  function Ry(e, t, l, o, u, c) {
    u = _y(u), o.context === null ? o.context = u : o.pendingContext = u, o = Bl(t), o.payload = { element: l }, c = c === void 0 ? null : c, c !== null && (o.callback = c), l = Pl(e, o, t), l !== null && (jt(l, e, t), Cr(l, e, t));
  }
  function wy(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var l = e.retryLane;
      e.retryLane = l !== 0 && l < t ? l : t;
    }
  }
  function ad(e, t) {
    wy(e, t), (e = e.alternate) && wy(e, t);
  }
  function Ty(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Ci(e, 67108864);
      t !== null && jt(t, e, 67108864), ad(e, 67108864);
    }
  }
  function Oy(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Xt();
      t = Bs(t);
      var l = Ci(e, t);
      l !== null && jt(l, e, t), ad(e, t);
    }
  }
  var Bo = !0;
  function d_(e, t, l, o) {
    var u = k.T;
    k.T = null;
    var c = ae.p;
    try {
      ae.p = 2, ud(e, t, l, o);
    } finally {
      ae.p = c, k.T = u;
    }
  }
  function g_(e, t, l, o) {
    var u = k.T;
    k.T = null;
    var c = ae.p;
    try {
      ae.p = 8, ud(e, t, l, o);
    } finally {
      ae.p = c, k.T = u;
    }
  }
  function ud(e, t, l, o) {
    if (Bo) {
      var u = sd(o);
      if (u === null)
        If(
          e,
          t,
          o,
          Du,
          l
        ), Dy(e, o);
      else if (m_(
        u,
        e,
        t,
        l,
        o
      ))
        o.stopPropagation();
      else if (Dy(e, o), t & 4 && -1 < p_.indexOf(e)) {
        for (; u !== null; ) {
          var c = Wi(u);
          if (c !== null)
            switch (c.tag) {
              case 3:
                if (c = c.stateNode, c.current.memoizedState.isDehydrated) {
                  var p = hi(c.pendingLanes);
                  if (p !== 0) {
                    var b = c;
                    for (b.pendingLanes |= 2, b.entangledLanes |= 2; p; ) {
                      var T = 1 << 31 - Bt(p);
                      b.entanglements[1] |= T, p &= ~T;
                    }
                    Ln(c), (je & 6) === 0 && (mu = Ut() + 500, Ur(0));
                  }
                }
                break;
              case 31:
              case 13:
                b = Ci(c, 2), b !== null && jt(b, c, 2), yu(), ad(c, 2);
            }
          if (c = sd(o), c === null && If(
            e,
            t,
            o,
            Du,
            l
          ), c === u) break;
          u = c;
        }
        u !== null && o.stopPropagation();
      } else
        If(
          e,
          t,
          o,
          null,
          l
        );
    }
  }
  function sd(e) {
    return e = Xs(e), cd(e);
  }
  var Du = null;
  function cd(e) {
    if (Du = null, e = yi(e), e !== null) {
      var t = f(e);
      if (t === null) e = null;
      else {
        var l = t.tag;
        if (l === 13) {
          if (e = d(t), e !== null) return e;
          e = null;
        } else if (l === 31) {
          if (e = g(t), e !== null) return e;
          e = null;
        } else if (l === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return Du = e, null;
  }
  function Ay(e) {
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
        switch (w1()) {
          case pp:
            return 2;
          case mp:
            return 8;
          case sa:
          case T1:
            return 32;
          case vp:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var fd = !1, Wl = null, ei = null, ti = null, Yr = /* @__PURE__ */ new Map(), Xr = /* @__PURE__ */ new Map(), ni = [], p_ = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Dy(e, t) {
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
        Yr.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        Xr.delete(t.pointerId);
    }
  }
  function Zr(e, t, l, o, u, c) {
    return e === null || e.nativeEvent !== c ? (e = {
      blockedOn: t,
      domEventName: l,
      eventSystemFlags: o,
      nativeEvent: c,
      targetContainers: [u]
    }, t !== null && (t = Wi(t), t !== null && Ty(t)), e) : (e.eventSystemFlags |= o, t = e.targetContainers, u !== null && t.indexOf(u) === -1 && t.push(u), e);
  }
  function m_(e, t, l, o, u) {
    switch (t) {
      case "focusin":
        return Wl = Zr(
          Wl,
          e,
          t,
          l,
          o,
          u
        ), !0;
      case "dragenter":
        return ei = Zr(
          ei,
          e,
          t,
          l,
          o,
          u
        ), !0;
      case "mouseover":
        return ti = Zr(
          ti,
          e,
          t,
          l,
          o,
          u
        ), !0;
      case "pointerover":
        var c = u.pointerId;
        return Yr.set(
          c,
          Zr(
            Yr.get(c) || null,
            e,
            t,
            l,
            o,
            u
          )
        ), !0;
      case "gotpointercapture":
        return c = u.pointerId, Xr.set(
          c,
          Zr(
            Xr.get(c) || null,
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
  function Ny(e) {
    var t = yi(e.target);
    if (t !== null) {
      var l = f(t);
      if (l !== null) {
        if (t = l.tag, t === 13) {
          if (t = d(l), t !== null) {
            e.blockedOn = t, Ep(e.priority, function() {
              Oy(l);
            });
            return;
          }
        } else if (t === 31) {
          if (t = g(l), t !== null) {
            e.blockedOn = t, Ep(e.priority, function() {
              Oy(l);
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
  function Nu(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var l = sd(e.nativeEvent);
      if (l === null) {
        l = e.nativeEvent;
        var o = new l.constructor(
          l.type,
          l
        );
        Ys = o, l.target.dispatchEvent(o), Ys = null;
      } else
        return t = Wi(l), t !== null && Ty(t), e.blockedOn = l, !1;
      t.shift();
    }
    return !0;
  }
  function My(e, t, l) {
    Nu(e) && l.delete(t);
  }
  function v_() {
    fd = !1, Wl !== null && Nu(Wl) && (Wl = null), ei !== null && Nu(ei) && (ei = null), ti !== null && Nu(ti) && (ti = null), Yr.forEach(My), Xr.forEach(My);
  }
  function Mu(e, t) {
    e.blockedOn === t && (e.blockedOn = null, fd || (fd = !0, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      v_
    )));
  }
  var zu = null;
  function zy(e) {
    zu !== e && (zu = e, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      function() {
        zu === e && (zu = null);
        for (var t = 0; t < e.length; t += 3) {
          var l = e[t], o = e[t + 1], u = e[t + 2];
          if (typeof o != "function") {
            if (cd(o || l) === null)
              continue;
            break;
          }
          var c = Wi(l);
          c !== null && (e.splice(t, 3), t -= 3, Fc(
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
    function t(T) {
      return Mu(T, e);
    }
    Wl !== null && Mu(Wl, e), ei !== null && Mu(ei, e), ti !== null && Mu(ti, e), Yr.forEach(t), Xr.forEach(t);
    for (var l = 0; l < ni.length; l++) {
      var o = ni[l];
      o.blockedOn === e && (o.blockedOn = null);
    }
    for (; 0 < ni.length && (l = ni[0], l.blockedOn === null); )
      Ny(l), l.blockedOn === null && ni.shift();
    if (l = (e.ownerDocument || e).$$reactFormReplay, l != null)
      for (o = 0; o < l.length; o += 3) {
        var u = l[o], c = l[o + 1], p = u[At] || null;
        if (typeof c == "function")
          p || zy(l);
        else if (p) {
          var b = null;
          if (c && c.hasAttribute("formAction")) {
            if (u = c, p = c[At] || null)
              b = p.formAction;
            else if (cd(u) !== null) continue;
          } else b = p.action;
          typeof b == "function" ? l[o + 1] = b : (l.splice(o, 3), o -= 3), zy(l);
        }
      }
  }
  function jy() {
    function e(c) {
      c.canIntercept && c.info === "react-transition" && c.intercept({
        handler: function() {
          return new Promise(function(p) {
            return u = p;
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
  function dd(e) {
    this._internalRoot = e;
  }
  ju.prototype.render = dd.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(a(409));
    var l = t.current, o = Xt();
    Ry(l, o, e, t, null, null);
  }, ju.prototype.unmount = dd.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Ry(e.current, 2, null, e, null, null), yu(), t[Ji] = null;
    }
  };
  function ju(e) {
    this._internalRoot = e;
  }
  ju.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Cp();
      e = { blockedOn: null, target: e, priority: t };
      for (var l = 0; l < ni.length && t !== 0 && t < ni[l].priority; l++) ;
      ni.splice(l, 0, e), l === 0 && Ny(e);
    }
  };
  var Hy = i.version;
  if (Hy !== "19.3.1")
    throw Error(
      a(
        527,
        Hy,
        "19.3.1"
      )
    );
  ae.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(a(188)) : (e = Object.keys(e).join(","), Error(a(268, e)));
    return e = y(t), e = e !== null ? x(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var h_ = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: k,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var Hu = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!Hu.isDisabled && Hu.supportsFiber)
      try {
        nr = Hu.inject(
          h_
        ), $t = Hu;
      } catch {
      }
  }
  return Kr.createRoot = function(e, t) {
    if (!s(e)) throw Error(a(299));
    var l = !1, o = "", u = _v, c = Rv, p = wv;
    return t != null && (t.unstable_strictMode === !0 && (l = !0), t.identifierPrefix !== void 0 && (o = t.identifierPrefix), t.onUncaughtError !== void 0 && (u = t.onUncaughtError), t.onCaughtError !== void 0 && (c = t.onCaughtError), t.onRecoverableError !== void 0 && (p = t.onRecoverableError)), t = Ey(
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
      p,
      jy
    ), e[Ji] = t.current, Gf(e), new dd(t);
  }, Kr.hydrateRoot = function(e, t, l) {
    if (!s(e)) throw Error(a(299));
    var o = !1, u = "", c = _v, p = Rv, b = wv, T = null;
    return l != null && (l.unstable_strictMode === !0 && (o = !0), l.identifierPrefix !== void 0 && (u = l.identifierPrefix), l.onUncaughtError !== void 0 && (c = l.onUncaughtError), l.onCaughtError !== void 0 && (p = l.onCaughtError), l.onRecoverableError !== void 0 && (b = l.onRecoverableError), l.formState !== void 0 && (T = l.formState)), t = Ey(
      e,
      1,
      !0,
      t,
      l ?? null,
      o,
      u,
      T,
      c,
      p,
      b,
      jy
    ), t.context = _y(null), l = t.current, o = Xt(), o = Bs(o), u = Bl(o), u.callback = null, Pl(l, u, o), l = o, t.current.lanes = l, ir(t, l), Ln(t), e[Ji] = t.current, Gf(e), new ju(t);
  }, Kr.version = "19.3.1", Kr;
}
var Zy;
function T_() {
  if (Zy) return md.exports;
  Zy = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (i) {
        console.error(i);
      }
  }
  return n(), md.exports = w_(), md.exports;
}
var O_ = T_();
const A_ = "praxis-secret", D_ = {
  own: "secret.own.manage",
  tenant: "secret.tenant.manage"
};
function N_(n) {
  if (!n || typeof n.locale != "string" || typeof n.hasCapability != "function" || typeof n.request != "function")
    throw new TypeError("Praxis Secret host contract is invalid");
}
var v = Cg();
const es = /* @__PURE__ */ F0(v), Lt = /* @__PURE__ */ S_({
  __proto__: null,
  default: es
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
function kt(n, i) {
  return (r) => {
    i.setState((a) => ({
      ...a,
      [n]: oi(r, a[n])
    }));
  };
}
function us(n) {
  return n instanceof Function;
}
function M_(n) {
  return Array.isArray(n) && n.every((i) => typeof i == "number");
}
function z_(n, i) {
  const r = [], a = (s) => {
    s.forEach((f) => {
      r.push(f);
      const d = i(f);
      d != null && d.length && a(d);
    });
  };
  return a(n), r;
}
function me(n, i, r) {
  let a = [], s;
  return (f) => {
    let d;
    r.key && r.debug && (d = Date.now());
    const g = n(f);
    if (!(g.length !== a.length || g.some((x, h) => a[h] !== x)))
      return s;
    a = g;
    let y;
    if (r.key && r.debug && (y = Date.now()), s = i(...g), r == null || r.onChange == null || r.onChange(s), r.key && r.debug && r != null && r.debug()) {
      const x = Math.round((Date.now() - d) * 100) / 100, h = Math.round((Date.now() - y) * 100) / 100, S = h / 16, C = (_, R) => {
        for (_ = String(_); _.length < R; )
          _ = " " + _;
        return _;
      };
      console.info(`%c⏱ ${C(h, 5)} /${C(x, 5)} ms`, `
            font-size: .6rem;
            font-weight: bold;
            color: hsl(${Math.max(0, Math.min(120 - 120 * S, 120))}deg 100% 31%);`, r == null ? void 0 : r.key);
    }
    return s;
  };
}
function ve(n, i, r, a) {
  return {
    debug: () => {
      var s;
      return (s = n == null ? void 0 : n.debugAll) != null ? s : n[i];
    },
    key: !1,
    onChange: a
  };
}
function j_(n, i, r, a) {
  const s = () => {
    var d;
    return (d = f.getValue()) != null ? d : n.options.renderFallbackValue;
  }, f = {
    id: `${i.id}_${r.id}`,
    row: i,
    column: r,
    getValue: () => i.getValue(a),
    renderValue: s,
    getContext: me(() => [n, r, i, f], (d, g, m, y) => ({
      table: d,
      column: g,
      row: m,
      cell: y,
      getValue: y.getValue,
      renderValue: y.renderValue
    }), ve(n.options, "debugCells"))
  };
  return n._features.forEach((d) => {
    d.createCell == null || d.createCell(f, r, i, n);
  }, {}), f;
}
function H_(n, i, r, a) {
  var s, f;
  const g = {
    ...n._getDefaultColumnDef(),
    ...i
  }, m = g.accessorKey;
  let y = (s = (f = g.id) != null ? f : m ? typeof String.prototype.replaceAll == "function" ? m.replaceAll(".", "_") : m.replace(/\./g, "_") : void 0) != null ? s : typeof g.header == "string" ? g.header : void 0, x;
  if (g.accessorFn ? x = g.accessorFn : m && (m.includes(".") ? x = (S) => {
    let C = S;
    for (const R of m.split(".")) {
      var _;
      C = (_ = C) == null ? void 0 : _[R];
    }
    return C;
  } : x = (S) => S[g.accessorKey]), !y)
    throw new Error();
  let h = {
    id: `${String(y)}`,
    accessorFn: x,
    parent: a,
    depth: r,
    columnDef: g,
    columns: [],
    getFlatColumns: me(() => [!0], () => {
      var S;
      return [h, ...(S = h.columns) == null ? void 0 : S.flatMap((C) => C.getFlatColumns())];
    }, ve(n.options, "debugColumns")),
    getLeafColumns: me(() => [n._getOrderColumnsFn()], (S) => {
      var C;
      if ((C = h.columns) != null && C.length) {
        let _ = h.columns.flatMap((R) => R.getLeafColumns());
        return S(_);
      }
      return [h];
    }, ve(n.options, "debugColumns"))
  };
  for (const S of n._features)
    S.createColumn == null || S.createColumn(h, n);
  return h;
}
const Et = "debugHeaders";
function Qy(n, i, r) {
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
      const d = [], g = (m) => {
        m.subHeaders && m.subHeaders.length && m.subHeaders.map(g), d.push(m);
      };
      return g(f), d;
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
const L_ = {
  createTable: (n) => {
    n.getHeaderGroups = me(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.left, n.getState().columnPinning.right], (i, r, a, s) => {
      var f, d;
      const g = (f = a == null ? void 0 : a.map((h) => r.find((S) => S.id === h)).filter(Boolean)) != null ? f : [], m = (d = s == null ? void 0 : s.map((h) => r.find((S) => S.id === h)).filter(Boolean)) != null ? d : [], y = r.filter((h) => !(a != null && a.includes(h.id)) && !(s != null && s.includes(h.id)));
      return Lu(i, [...g, ...y, ...m], n);
    }, ve(n.options, Et)), n.getCenterHeaderGroups = me(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.left, n.getState().columnPinning.right], (i, r, a, s) => (r = r.filter((f) => !(a != null && a.includes(f.id)) && !(s != null && s.includes(f.id))), Lu(i, r, n, "center")), ve(n.options, Et)), n.getLeftHeaderGroups = me(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.left], (i, r, a) => {
      var s;
      const f = (s = a == null ? void 0 : a.map((d) => r.find((g) => g.id === d)).filter(Boolean)) != null ? s : [];
      return Lu(i, f, n, "left");
    }, ve(n.options, Et)), n.getRightHeaderGroups = me(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.right], (i, r, a) => {
      var s;
      const f = (s = a == null ? void 0 : a.map((d) => r.find((g) => g.id === d)).filter(Boolean)) != null ? s : [];
      return Lu(i, f, n, "right");
    }, ve(n.options, Et)), n.getFooterGroups = me(() => [n.getHeaderGroups()], (i) => [...i].reverse(), ve(n.options, Et)), n.getLeftFooterGroups = me(() => [n.getLeftHeaderGroups()], (i) => [...i].reverse(), ve(n.options, Et)), n.getCenterFooterGroups = me(() => [n.getCenterHeaderGroups()], (i) => [...i].reverse(), ve(n.options, Et)), n.getRightFooterGroups = me(() => [n.getRightHeaderGroups()], (i) => [...i].reverse(), ve(n.options, Et)), n.getFlatHeaders = me(() => [n.getHeaderGroups()], (i) => i.map((r) => r.headers).flat(), ve(n.options, Et)), n.getLeftFlatHeaders = me(() => [n.getLeftHeaderGroups()], (i) => i.map((r) => r.headers).flat(), ve(n.options, Et)), n.getCenterFlatHeaders = me(() => [n.getCenterHeaderGroups()], (i) => i.map((r) => r.headers).flat(), ve(n.options, Et)), n.getRightFlatHeaders = me(() => [n.getRightHeaderGroups()], (i) => i.map((r) => r.headers).flat(), ve(n.options, Et)), n.getCenterLeafHeaders = me(() => [n.getCenterFlatHeaders()], (i) => i.filter((r) => {
      var a;
      return !((a = r.subHeaders) != null && a.length);
    }), ve(n.options, Et)), n.getLeftLeafHeaders = me(() => [n.getLeftFlatHeaders()], (i) => i.filter((r) => {
      var a;
      return !((a = r.subHeaders) != null && a.length);
    }), ve(n.options, Et)), n.getRightLeafHeaders = me(() => [n.getRightFlatHeaders()], (i) => i.filter((r) => {
      var a;
      return !((a = r.subHeaders) != null && a.length);
    }), ve(n.options, Et)), n.getLeafHeaders = me(() => [n.getLeftHeaderGroups(), n.getCenterHeaderGroups(), n.getRightHeaderGroups()], (i, r, a) => {
      var s, f, d, g, m, y;
      return [...(s = (f = i[0]) == null ? void 0 : f.headers) != null ? s : [], ...(d = (g = r[0]) == null ? void 0 : g.headers) != null ? d : [], ...(m = (y = a[0]) == null ? void 0 : y.headers) != null ? m : []].map((x) => x.getLeafHeaders()).flat();
    }, ve(n.options, Et));
  }
};
function Lu(n, i, r, a) {
  var s, f;
  let d = 0;
  const g = function(S, C) {
    C === void 0 && (C = 1), d = Math.max(d, C), S.filter((_) => _.getIsVisible()).forEach((_) => {
      var R;
      (R = _.columns) != null && R.length && g(_.columns, C + 1);
    }, 0);
  };
  g(n);
  let m = [];
  const y = (S, C) => {
    const _ = {
      depth: C,
      id: [a, `${C}`].filter(Boolean).join("_"),
      headers: []
    }, R = [];
    S.forEach((w) => {
      const O = [...R].reverse()[0], B = w.column.depth === _.depth;
      let L, M = !1;
      if (B && w.column.parent ? L = w.column.parent : (L = w.column, M = !0), O && (O == null ? void 0 : O.column) === L)
        O.subHeaders.push(w);
      else {
        const z = Qy(r, L, {
          id: [a, C, L.id, w == null ? void 0 : w.id].filter(Boolean).join("_"),
          isPlaceholder: M,
          placeholderId: M ? `${R.filter(($) => $.column === L).length}` : void 0,
          depth: C,
          index: R.length
        });
        z.subHeaders.push(w), R.push(z);
      }
      _.headers.push(w), w.headerGroup = _;
    }), m.push(_), C > 0 && y(R, C - 1);
  }, x = i.map((S, C) => Qy(r, S, {
    depth: d,
    index: C
  }));
  y(x, d - 1), m.reverse();
  const h = (S) => S.filter((_) => _.column.getIsVisible()).map((_) => {
    let R = 0, w = 0, O = [0];
    _.subHeaders && _.subHeaders.length ? (O = [], h(_.subHeaders).forEach((L) => {
      let {
        colSpan: M,
        rowSpan: z
      } = L;
      R += M, O.push(z);
    })) : R = 1;
    const B = Math.min(...O);
    return w = w + B, _.colSpan = R, _.rowSpan = w, {
      colSpan: R,
      rowSpan: w
    };
  });
  return h((s = (f = m[0]) == null ? void 0 : f.headers) != null ? s : []), m;
}
const V_ = (n, i, r, a, s, f, d) => {
  let g = {
    id: i,
    index: a,
    original: r,
    depth: s,
    parentId: d,
    _valuesCache: {},
    _uniqueValuesCache: {},
    getValue: (m) => {
      if (g._valuesCache.hasOwnProperty(m))
        return g._valuesCache[m];
      const y = n.getColumn(m);
      if (y != null && y.accessorFn)
        return g._valuesCache[m] = y.accessorFn(g.original, a), g._valuesCache[m];
    },
    getUniqueValues: (m) => {
      if (g._uniqueValuesCache.hasOwnProperty(m))
        return g._uniqueValuesCache[m];
      const y = n.getColumn(m);
      if (y != null && y.accessorFn)
        return y.columnDef.getUniqueValues ? (g._uniqueValuesCache[m] = y.columnDef.getUniqueValues(g.original, a), g._uniqueValuesCache[m]) : (g._uniqueValuesCache[m] = [g.getValue(m)], g._uniqueValuesCache[m]);
    },
    renderValue: (m) => {
      var y;
      return (y = g.getValue(m)) != null ? y : n.options.renderFallbackValue;
    },
    subRows: [],
    getLeafRows: () => z_(g.subRows, (m) => m.subRows),
    getParentRow: () => g.parentId ? n.getRow(g.parentId, !0) : void 0,
    getParentRows: () => {
      let m = [], y = g;
      for (; ; ) {
        const x = y.getParentRow();
        if (!x) break;
        m.push(x), y = x;
      }
      return m.reverse();
    },
    getAllCells: me(() => [n.getAllLeafColumns()], (m) => m.map((y) => j_(n, g, y, y.id)), ve(n.options, "debugRows")),
    _getAllCellsByColumnId: me(() => [g.getAllCells()], (m) => m.reduce((y, x) => (y[x.column.id] = x, y), {}), ve(n.options, "debugRows"))
  };
  for (let m = 0; m < n._features.length; m++) {
    const y = n._features[m];
    y == null || y.createRow == null || y.createRow(g, n);
  }
  return g;
}, U_ = {
  createColumn: (n, i) => {
    n._getFacetedRowModel = i.options.getFacetedRowModel && i.options.getFacetedRowModel(i, n.id), n.getFacetedRowModel = () => n._getFacetedRowModel ? n._getFacetedRowModel() : i.getPreFilteredRowModel(), n._getFacetedUniqueValues = i.options.getFacetedUniqueValues && i.options.getFacetedUniqueValues(i, n.id), n.getFacetedUniqueValues = () => n._getFacetedUniqueValues ? n._getFacetedUniqueValues() : /* @__PURE__ */ new Map(), n._getFacetedMinMaxValues = i.options.getFacetedMinMaxValues && i.options.getFacetedMinMaxValues(i, n.id), n.getFacetedMinMaxValues = () => {
      if (n._getFacetedMinMaxValues)
        return n._getFacetedMinMaxValues();
    };
  }
}, X0 = (n, i, r) => {
  var a, s;
  const f = r == null || (a = r.toString()) == null ? void 0 : a.toLowerCase();
  return !!(!((s = n.getValue(i)) == null || (s = s.toString()) == null || (s = s.toLowerCase()) == null) && s.includes(f));
};
X0.autoRemove = (n) => Cn(n);
const Z0 = (n, i, r) => {
  var a;
  return !!(!((a = n.getValue(i)) == null || (a = a.toString()) == null) && a.includes(r));
};
Z0.autoRemove = (n) => Cn(n);
const Q0 = (n, i, r) => {
  var a;
  return ((a = n.getValue(i)) == null || (a = a.toString()) == null ? void 0 : a.toLowerCase()) === (r == null ? void 0 : r.toLowerCase());
};
Q0.autoRemove = (n) => Cn(n);
const K0 = (n, i, r) => {
  var a;
  return (a = n.getValue(i)) == null ? void 0 : a.includes(r);
};
K0.autoRemove = (n) => Cn(n);
const k0 = (n, i, r) => !r.some((a) => {
  var s;
  return !((s = n.getValue(i)) != null && s.includes(a));
});
k0.autoRemove = (n) => Cn(n) || !(n != null && n.length);
const J0 = (n, i, r) => r.some((a) => {
  var s;
  return (s = n.getValue(i)) == null ? void 0 : s.includes(a);
});
J0.autoRemove = (n) => Cn(n) || !(n != null && n.length);
const W0 = (n, i, r) => n.getValue(i) === r;
W0.autoRemove = (n) => Cn(n);
const eS = (n, i, r) => n.getValue(i) == r;
eS.autoRemove = (n) => Cn(n);
const Eg = (n, i, r) => {
  let [a, s] = r;
  const f = n.getValue(i);
  return f >= a && f <= s;
};
Eg.resolveFilterValue = (n) => {
  let [i, r] = n, a = typeof i != "number" ? parseFloat(i) : i, s = typeof r != "number" ? parseFloat(r) : r, f = i === null || Number.isNaN(a) ? -1 / 0 : a, d = r === null || Number.isNaN(s) ? 1 / 0 : s;
  if (f > d) {
    const g = f;
    f = d, d = g;
  }
  return [f, d];
};
Eg.autoRemove = (n) => Cn(n) || Cn(n[0]) && Cn(n[1]);
const pl = {
  includesString: X0,
  includesStringSensitive: Z0,
  equalsString: Q0,
  arrIncludes: K0,
  arrIncludesAll: k0,
  arrIncludesSome: J0,
  equals: W0,
  weakEquals: eS,
  inNumberRange: Eg
};
function Cn(n) {
  return n == null || n === "";
}
const $_ = {
  getDefaultColumnDef: () => ({
    filterFn: "auto"
  }),
  getInitialState: (n) => ({
    columnFilters: [],
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnFiltersChange: kt("columnFilters", n),
    filterFromLeafRows: !1,
    maxLeafRowFilterDepth: 100
  }),
  createColumn: (n, i) => {
    n.getAutoFilterFn = () => {
      const r = i.getCoreRowModel().flatRows[0], a = r == null ? void 0 : r.getValue(n.id);
      return typeof a == "string" ? pl.includesString : typeof a == "number" ? pl.inNumberRange : typeof a == "boolean" || a !== null && typeof a == "object" ? pl.equals : Array.isArray(a) ? pl.arrIncludes : pl.weakEquals;
    }, n.getFilterFn = () => {
      var r, a;
      return us(n.columnDef.filterFn) ? n.columnDef.filterFn : n.columnDef.filterFn === "auto" ? n.getAutoFilterFn() : (
        // @ts-ignore
        (r = (a = i.options.filterFns) == null ? void 0 : a[n.columnDef.filterFn]) != null ? r : pl[n.columnDef.filterFn]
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
        if (Ky(s, d, n)) {
          var g;
          return (g = a == null ? void 0 : a.filter((x) => x.id !== n.id)) != null ? g : [];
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
          const g = r.find((m) => m.id === d.id);
          if (g) {
            const m = g.getFilterFn();
            if (Ky(m, d.value, g))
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
function Ky(n, i, r) {
  return (n && n.autoRemove ? n.autoRemove(i, r) : !1) || typeof i > "u" || typeof i == "string" && !i;
}
const B_ = (n, i, r) => r.reduce((a, s) => {
  const f = s.getValue(n);
  return a + (typeof f == "number" ? f : 0);
}, 0), P_ = (n, i, r) => {
  let a;
  return r.forEach((s) => {
    const f = s.getValue(n);
    f != null && (a > f || a === void 0 && f >= f) && (a = f);
  }), a;
}, G_ = (n, i, r) => {
  let a;
  return r.forEach((s) => {
    const f = s.getValue(n);
    f != null && (a < f || a === void 0 && f >= f) && (a = f);
  }), a;
}, I_ = (n, i, r) => {
  let a, s;
  return r.forEach((f) => {
    const d = f.getValue(n);
    d != null && (a === void 0 ? d >= d && (a = s = d) : (a > d && (a = d), s < d && (s = d)));
  }), [a, s];
}, q_ = (n, i) => {
  let r = 0, a = 0;
  if (i.forEach((s) => {
    let f = s.getValue(n);
    f != null && (f = +f) >= f && (++r, a += f);
  }), r) return a / r;
}, F_ = (n, i) => {
  if (!i.length)
    return;
  const r = i.map((f) => f.getValue(n));
  if (!M_(r))
    return;
  if (r.length === 1)
    return r[0];
  const a = Math.floor(r.length / 2), s = r.sort((f, d) => f - d);
  return r.length % 2 !== 0 ? s[a] : (s[a - 1] + s[a]) / 2;
}, Y_ = (n, i) => Array.from(new Set(i.map((r) => r.getValue(n))).values()), X_ = (n, i) => new Set(i.map((r) => r.getValue(n))).size, Z_ = (n, i) => i.length, xd = {
  sum: B_,
  min: P_,
  max: G_,
  extent: I_,
  mean: q_,
  median: F_,
  unique: Y_,
  uniqueCount: X_,
  count: Z_
}, Q_ = {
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
    onGroupingChange: kt("grouping", n),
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
        return xd.sum;
      if (Object.prototype.toString.call(a) === "[object Date]")
        return xd.extent;
    }, n.getAggregationFn = () => {
      var r, a;
      if (!n)
        throw new Error();
      return us(n.columnDef.aggregationFn) ? n.columnDef.aggregationFn : n.columnDef.aggregationFn === "auto" ? n.getAutoAggregationFn() : (r = (a = i.options.aggregationFns) == null ? void 0 : a[n.columnDef.aggregationFn]) != null ? r : xd[n.columnDef.aggregationFn];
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
function K_(n, i, r) {
  if (!(i != null && i.length) || !r)
    return n;
  const a = n.filter((f) => !i.includes(f.id));
  return r === "remove" ? a : [...i.map((f) => n.find((d) => d.id === f)).filter(Boolean), ...a];
}
const k_ = {
  getInitialState: (n) => ({
    columnOrder: [],
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnOrderChange: kt("columnOrder", n)
  }),
  createColumn: (n, i) => {
    n.getIndex = me((r) => [Wr(i, r)], (r) => r.findIndex((a) => a.id === n.id), ve(i.options, "debugColumns")), n.getIsFirstColumn = (r) => {
      var a;
      return ((a = Wr(i, r)[0]) == null ? void 0 : a.id) === n.id;
    }, n.getIsLastColumn = (r) => {
      var a;
      const s = Wr(i, r);
      return ((a = s[s.length - 1]) == null ? void 0 : a.id) === n.id;
    };
  },
  createTable: (n) => {
    n.setColumnOrder = (i) => n.options.onColumnOrderChange == null ? void 0 : n.options.onColumnOrderChange(i), n.resetColumnOrder = (i) => {
      var r;
      n.setColumnOrder(i ? [] : (r = n.initialState.columnOrder) != null ? r : []);
    }, n._getOrderColumnsFn = me(() => [n.getState().columnOrder, n.getState().grouping, n.options.groupedColumnMode], (i, r, a) => (s) => {
      let f = [];
      if (!(i != null && i.length))
        f = s;
      else {
        const d = [...i], g = [...s];
        for (; g.length && d.length; ) {
          const m = d.shift(), y = g.findIndex((x) => x.id === m);
          y > -1 && f.push(g.splice(y, 1)[0]);
        }
        f = [...f, ...g];
      }
      return K_(f, r, a);
    }, ve(n.options, "debugTable"));
  }
}, bd = () => ({
  left: [],
  right: []
}), J_ = {
  getInitialState: (n) => ({
    columnPinning: bd(),
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnPinningChange: kt("columnPinning", n)
  }),
  createColumn: (n, i) => {
    n.pin = (r) => {
      const a = n.getLeafColumns().map((s) => s.id).filter(Boolean);
      i.setColumnPinning((s) => {
        var f, d;
        if (r === "right") {
          var g, m;
          return {
            left: ((g = s == null ? void 0 : s.left) != null ? g : []).filter((h) => !(a != null && a.includes(h))),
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
      const r = n.getLeafColumns().map((g) => g.id), {
        left: a,
        right: s
      } = i.getState().columnPinning, f = r.some((g) => a == null ? void 0 : a.includes(g)), d = r.some((g) => s == null ? void 0 : s.includes(g));
      return f ? "left" : d ? "right" : !1;
    }, n.getPinnedIndex = () => {
      var r, a;
      const s = n.getIsPinned();
      return s ? (r = (a = i.getState().columnPinning) == null || (a = a[s]) == null ? void 0 : a.indexOf(n.id)) != null ? r : -1 : 0;
    };
  },
  createRow: (n, i) => {
    n.getCenterVisibleCells = me(() => [n._getAllVisibleCells(), i.getState().columnPinning.left, i.getState().columnPinning.right], (r, a, s) => {
      const f = [...a ?? [], ...s ?? []];
      return r.filter((d) => !f.includes(d.column.id));
    }, ve(i.options, "debugRows")), n.getLeftVisibleCells = me(() => [n._getAllVisibleCells(), i.getState().columnPinning.left], (r, a) => (a ?? []).map((f) => r.find((d) => d.column.id === f)).filter(Boolean).map((f) => ({
      ...f,
      position: "left"
    })), ve(i.options, "debugRows")), n.getRightVisibleCells = me(() => [n._getAllVisibleCells(), i.getState().columnPinning.right], (r, a) => (a ?? []).map((f) => r.find((d) => d.column.id === f)).filter(Boolean).map((f) => ({
      ...f,
      position: "right"
    })), ve(i.options, "debugRows"));
  },
  createTable: (n) => {
    n.setColumnPinning = (i) => n.options.onColumnPinningChange == null ? void 0 : n.options.onColumnPinningChange(i), n.resetColumnPinning = (i) => {
      var r, a;
      return n.setColumnPinning(i ? bd() : (r = (a = n.initialState) == null ? void 0 : a.columnPinning) != null ? r : bd());
    }, n.getIsSomeColumnsPinned = (i) => {
      var r;
      const a = n.getState().columnPinning;
      if (!i) {
        var s, f;
        return !!((s = a.left) != null && s.length || (f = a.right) != null && f.length);
      }
      return !!((r = a[i]) != null && r.length);
    }, n.getLeftLeafColumns = me(() => [n.getAllLeafColumns(), n.getState().columnPinning.left], (i, r) => (r ?? []).map((a) => i.find((s) => s.id === a)).filter(Boolean), ve(n.options, "debugColumns")), n.getRightLeafColumns = me(() => [n.getAllLeafColumns(), n.getState().columnPinning.right], (i, r) => (r ?? []).map((a) => i.find((s) => s.id === a)).filter(Boolean), ve(n.options, "debugColumns")), n.getCenterLeafColumns = me(() => [n.getAllLeafColumns(), n.getState().columnPinning.left, n.getState().columnPinning.right], (i, r, a) => {
      const s = [...r ?? [], ...a ?? []];
      return i.filter((f) => !s.includes(f.id));
    }, ve(n.options, "debugColumns"));
  }
};
function W_(n) {
  return n || (typeof document < "u" ? document : null);
}
const Vu = {
  size: 150,
  minSize: 20,
  maxSize: Number.MAX_SAFE_INTEGER
}, Cd = () => ({
  startOffset: null,
  startSize: null,
  deltaOffset: null,
  deltaPercentage: null,
  isResizingColumn: !1,
  columnSizingStart: []
}), eR = {
  getDefaultColumnDef: () => Vu,
  getInitialState: (n) => ({
    columnSizing: {},
    columnSizingInfo: Cd(),
    ...n
  }),
  getDefaultOptions: (n) => ({
    columnResizeMode: "onEnd",
    columnResizeDirection: "ltr",
    onColumnSizingChange: kt("columnSizing", n),
    onColumnSizingInfoChange: kt("columnSizingInfo", n)
  }),
  createColumn: (n, i) => {
    n.getSize = () => {
      var r, a, s;
      const f = i.getState().columnSizing[n.id];
      return Math.min(Math.max((r = n.columnDef.minSize) != null ? r : Vu.minSize, (a = f ?? n.columnDef.size) != null ? a : Vu.size), (s = n.columnDef.maxSize) != null ? s : Vu.maxSize);
    }, n.getStart = me((r) => [r, Wr(i, r), i.getState().columnSizing], (r, a) => a.slice(0, n.getIndex(r)).reduce((s, f) => s + f.getSize(), 0), ve(i.options, "debugColumns")), n.getAfter = me((r) => [r, Wr(i, r), i.getState().columnSizing], (r, a) => a.slice(n.getIndex(r) + 1).reduce((s, f) => s + f.getSize(), 0), ve(i.options, "debugColumns")), n.resetSize = () => {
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
        if (!a || !s || (f.persist == null || f.persist(), Ed(f) && f.touches && f.touches.length > 1))
          return;
        const d = n.getSize(), g = n ? n.getLeafHeaders().map((O) => [O.column.id, O.column.getSize()]) : [[a.id, a.getSize()]], m = Ed(f) ? Math.round(f.touches[0].clientX) : f.clientX, y = {}, x = (O, B) => {
          typeof B == "number" && (i.setColumnSizingInfo((L) => {
            var M, z;
            const $ = i.options.columnResizeDirection === "rtl" ? -1 : 1, V = (B - ((M = L == null ? void 0 : L.startOffset) != null ? M : 0)) * $, F = Math.max(V / ((z = L == null ? void 0 : L.startSize) != null ? z : 0), -0.999999);
            return L.columnSizingStart.forEach((K) => {
              let [W, se] = K;
              y[W] = Math.round(Math.max(se + se * F, 0) * 100) / 100;
            }), {
              ...L,
              deltaOffset: V,
              deltaPercentage: F
            };
          }), (i.options.columnResizeMode === "onChange" || O === "end") && i.setColumnSizing((L) => ({
            ...L,
            ...y
          })));
        }, h = (O) => x("move", O), S = (O) => {
          x("end", O), i.setColumnSizingInfo((B) => ({
            ...B,
            isResizingColumn: !1,
            startOffset: null,
            startSize: null,
            deltaOffset: null,
            deltaPercentage: null,
            columnSizingStart: []
          }));
        }, C = W_(r), _ = {
          moveHandler: (O) => h(O.clientX),
          upHandler: (O) => {
            C == null || C.removeEventListener("mousemove", _.moveHandler), C == null || C.removeEventListener("mouseup", _.upHandler), S(O.clientX);
          }
        }, R = {
          moveHandler: (O) => (O.cancelable && (O.preventDefault(), O.stopPropagation()), h(O.touches[0].clientX), !1),
          upHandler: (O) => {
            var B;
            C == null || C.removeEventListener("touchmove", R.moveHandler), C == null || C.removeEventListener("touchend", R.upHandler), O.cancelable && (O.preventDefault(), O.stopPropagation()), S((B = O.touches[0]) == null ? void 0 : B.clientX);
          }
        }, w = tR() ? {
          passive: !1
        } : !1;
        Ed(f) ? (C == null || C.addEventListener("touchmove", R.moveHandler, w), C == null || C.addEventListener("touchend", R.upHandler, w)) : (C == null || C.addEventListener("mousemove", _.moveHandler, w), C == null || C.addEventListener("mouseup", _.upHandler, w)), i.setColumnSizingInfo((O) => ({
          ...O,
          startOffset: m,
          startSize: d,
          deltaOffset: 0,
          deltaPercentage: 0,
          columnSizingStart: g,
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
      n.setColumnSizingInfo(i ? Cd() : (r = n.initialState.columnSizingInfo) != null ? r : Cd());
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
let Uu = null;
function tR() {
  if (typeof Uu == "boolean") return Uu;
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
  return Uu = n, Uu;
}
function Ed(n) {
  return n.type === "touchstart";
}
const nR = {
  getInitialState: (n) => ({
    columnVisibility: {},
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnVisibilityChange: kt("columnVisibility", n)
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
    n._getAllVisibleCells = me(() => [n.getAllCells(), i.getState().columnVisibility], (r) => r.filter((a) => a.column.getIsVisible()), ve(i.options, "debugRows")), n.getVisibleCells = me(() => [n.getLeftVisibleCells(), n.getCenterVisibleCells(), n.getRightVisibleCells()], (r, a, s) => [...r, ...a, ...s], ve(i.options, "debugRows"));
  },
  createTable: (n) => {
    const i = (r, a) => me(() => [a(), a().filter((s) => s.getIsVisible()).map((s) => s.id).join("_")], (s) => s.filter((f) => f.getIsVisible == null ? void 0 : f.getIsVisible()), ve(n.options, "debugColumns"));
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
function Wr(n, i) {
  return i ? i === "center" ? n.getCenterVisibleLeafColumns() : i === "left" ? n.getLeftVisibleLeafColumns() : n.getRightVisibleLeafColumns() : n.getVisibleLeafColumns();
}
const lR = {
  createTable: (n) => {
    n._getGlobalFacetedRowModel = n.options.getFacetedRowModel && n.options.getFacetedRowModel(n, "__global__"), n.getGlobalFacetedRowModel = () => n.options.manualFiltering || !n._getGlobalFacetedRowModel ? n.getPreFilteredRowModel() : n._getGlobalFacetedRowModel(), n._getGlobalFacetedUniqueValues = n.options.getFacetedUniqueValues && n.options.getFacetedUniqueValues(n, "__global__"), n.getGlobalFacetedUniqueValues = () => n._getGlobalFacetedUniqueValues ? n._getGlobalFacetedUniqueValues() : /* @__PURE__ */ new Map(), n._getGlobalFacetedMinMaxValues = n.options.getFacetedMinMaxValues && n.options.getFacetedMinMaxValues(n, "__global__"), n.getGlobalFacetedMinMaxValues = () => {
      if (n._getGlobalFacetedMinMaxValues)
        return n._getGlobalFacetedMinMaxValues();
    };
  }
}, iR = {
  getInitialState: (n) => ({
    globalFilter: void 0,
    ...n
  }),
  getDefaultOptions: (n) => ({
    onGlobalFilterChange: kt("globalFilter", n),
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
    n.getGlobalAutoFilterFn = () => pl.includesString, n.getGlobalFilterFn = () => {
      var i, r;
      const {
        globalFilterFn: a
      } = n.options;
      return us(a) ? a : a === "auto" ? n.getGlobalAutoFilterFn() : (i = (r = n.options.filterFns) == null ? void 0 : r[a]) != null ? i : pl[a];
    }, n.setGlobalFilter = (i) => {
      n.options.onGlobalFilterChange == null || n.options.onGlobalFilterChange(i);
    }, n.resetGlobalFilter = (i) => {
      n.setGlobalFilter(i ? void 0 : n.initialState.globalFilter);
    };
  }
}, oR = {
  getInitialState: (n) => ({
    expanded: {},
    ...n
  }),
  getDefaultOptions: (n) => ({
    onExpandedChange: kt("expanded", n),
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
        if (a === !0 ? Object.keys(i.getRowModel().rowsById).forEach((g) => {
          d[g] = !0;
        }) : d = a, r = (s = r) != null ? s : !f, !f && r)
          return {
            ...d,
            [n.id]: !0
          };
        if (f && !r) {
          const {
            [n.id]: g,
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
}, Yd = 0, Xd = 10, _d = () => ({
  pageIndex: Yd,
  pageSize: Xd
}), rR = {
  getInitialState: (n) => ({
    ...n,
    pagination: {
      ..._d(),
      ...n == null ? void 0 : n.pagination
    }
  }),
  getDefaultOptions: (n) => ({
    onPaginationChange: kt("pagination", n)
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
      n.setPageIndex(a ? Yd : (s = (f = n.initialState) == null || (f = f.pagination) == null ? void 0 : f.pageIndex) != null ? s : Yd);
    }, n.resetPageSize = (a) => {
      var s, f;
      n.setPageSize(a ? Xd : (s = (f = n.initialState) == null || (f = f.pagination) == null ? void 0 : f.pageSize) != null ? s : Xd);
    }, n.setPageSize = (a) => {
      n.setPagination((s) => {
        const f = Math.max(1, oi(a, s.pageSize)), d = s.pageSize * s.pageIndex, g = Math.floor(d / f);
        return {
          ...s,
          pageIndex: g,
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
    }), n.getPageOptions = me(() => [n.getPageCount()], (a) => {
      let s = [];
      return a && a > 0 && (s = [...new Array(a)].fill(null).map((f, d) => d)), s;
    }, ve(n.options, "debugTable")), n.getCanPreviousPage = () => n.getState().pagination.pageIndex > 0, n.getCanNextPage = () => {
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
}), aR = {
  getInitialState: (n) => ({
    rowPinning: Rd(),
    ...n
  }),
  getDefaultOptions: (n) => ({
    onRowPinningChange: kt("rowPinning", n)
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
      }) : [], g = /* @__PURE__ */ new Set([...d, n.id, ...f]);
      i.setRowPinning((m) => {
        var y, x;
        if (r === "bottom") {
          var h, S;
          return {
            top: ((h = m == null ? void 0 : m.top) != null ? h : []).filter((R) => !(g != null && g.has(R))),
            bottom: [...((S = m == null ? void 0 : m.bottom) != null ? S : []).filter((R) => !(g != null && g.has(R))), ...Array.from(g)]
          };
        }
        if (r === "top") {
          var C, _;
          return {
            top: [...((C = m == null ? void 0 : m.top) != null ? C : []).filter((R) => !(g != null && g.has(R))), ...Array.from(g)],
            bottom: ((_ = m == null ? void 0 : m.bottom) != null ? _ : []).filter((R) => !(g != null && g.has(R)))
          };
        }
        return {
          top: ((y = m == null ? void 0 : m.top) != null ? y : []).filter((R) => !(g != null && g.has(R))),
          bottom: ((x = m == null ? void 0 : m.bottom) != null ? x : []).filter((R) => !(g != null && g.has(R)))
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
      } = i.getState().rowPinning, f = r.some((g) => a == null ? void 0 : a.includes(g)), d = r.some((g) => s == null ? void 0 : s.includes(g));
      return f ? "top" : d ? "bottom" : !1;
    }, n.getPinnedIndex = () => {
      var r, a;
      const s = n.getIsPinned();
      if (!s) return -1;
      const f = (r = s === "top" ? i.getTopRows() : i.getBottomRows()) == null ? void 0 : r.map((d) => {
        let {
          id: g
        } = d;
        return g;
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
          const g = n.getRow(d, !0);
          return g.getIsAllParentsExpanded() ? g : null;
        })
      ) : (
        //else get only visible rows that are pinned
        (r ?? []).map((d) => i.find((g) => g.id === d))
      )).filter(Boolean).map((d) => ({
        ...d,
        position: a
      }));
    }, n.getTopRows = me(() => [n.getRowModel().rows, n.getState().rowPinning.top], (i, r) => n._getPinnedRows(i, r, "top"), ve(n.options, "debugRows")), n.getBottomRows = me(() => [n.getRowModel().rows, n.getState().rowPinning.bottom], (i, r) => n._getPinnedRows(i, r, "bottom"), ve(n.options, "debugRows")), n.getCenterRows = me(() => [n.getRowModel().rows, n.getState().rowPinning.top, n.getState().rowPinning.bottom], (i, r, a) => {
      const s = /* @__PURE__ */ new Set([...r ?? [], ...a ?? []]);
      return i.filter((f) => !s.has(f.id));
    }, ve(n.options, "debugRows"));
  }
}, uR = {
  getInitialState: (n) => ({
    rowSelection: {},
    ...n
  }),
  getDefaultOptions: (n) => ({
    onRowSelectionChange: kt("rowSelection", n),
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
        Zd(s, f.id, a, !0, n);
      }), s;
    }), n.getPreSelectedRowModel = () => n.getCoreRowModel(), n.getSelectedRowModel = me(() => [n.getState().rowSelection, n.getCoreRowModel()], (i, r) => Object.keys(i).length ? wd(n, r) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, ve(n.options, "debugTable")), n.getFilteredSelectedRowModel = me(() => [n.getState().rowSelection, n.getFilteredRowModel()], (i, r) => Object.keys(i).length ? wd(n, r) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, ve(n.options, "debugTable")), n.getGroupedSelectedRowModel = me(() => [n.getState().rowSelection, n.getSortedRowModel()], (i, r) => Object.keys(i).length ? wd(n, r) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, ve(n.options, "debugTable")), n.getIsAllRowsSelected = () => {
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
        const g = {
          ...f
        };
        return Zd(g, n.id, r, (d = a == null ? void 0 : a.selectChildren) != null ? d : !0, i), g;
      });
    }, n.getIsSelected = () => {
      const {
        rowSelection: r
      } = i.getState();
      return _g(n, r);
    }, n.getIsSomeSelected = () => {
      const {
        rowSelection: r
      } = i.getState();
      return Qd(n, r) === "some";
    }, n.getIsAllSubRowsSelected = () => {
      const {
        rowSelection: r
      } = i.getState();
      return Qd(n, r) === "all";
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
}, Zd = (n, i, r, a, s) => {
  var f;
  const d = s.getRow(i, !0);
  r ? (d.getCanMultiSelect() || Object.keys(n).forEach((g) => delete n[g]), d.getCanSelect() && (n[i] = !0)) : delete n[i], a && (f = d.subRows) != null && f.length && d.getCanSelectSubRows() && d.subRows.forEach((g) => Zd(n, g.id, r, a, s));
};
function wd(n, i) {
  const r = n.getState().rowSelection, a = [], s = {}, f = function(d, g) {
    return d.map((m) => {
      var y;
      const x = _g(m, r);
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
function _g(n, i) {
  var r;
  return (r = i[n.id]) != null ? r : !1;
}
function Qd(n, i, r) {
  var a;
  if (!((a = n.subRows) != null && a.length)) return !1;
  let s = !0, f = !1;
  return n.subRows.forEach((d) => {
    if (!(f && !s) && (d.getCanSelect() && (_g(d, i) ? f = !0 : s = !1), d.subRows && d.subRows.length)) {
      const g = Qd(d, i);
      g === "all" ? f = !0 : (g === "some" && (f = !0), s = !1);
    }
  }), s ? "all" : f ? "some" : !1;
}
const Kd = /([0-9]+)/gm, sR = (n, i, r) => tS(si(n.getValue(r)).toLowerCase(), si(i.getValue(r)).toLowerCase()), cR = (n, i, r) => tS(si(n.getValue(r)), si(i.getValue(r))), fR = (n, i, r) => Rg(si(n.getValue(r)).toLowerCase(), si(i.getValue(r)).toLowerCase()), dR = (n, i, r) => Rg(si(n.getValue(r)), si(i.getValue(r))), gR = (n, i, r) => {
  const a = n.getValue(r), s = i.getValue(r);
  return a > s ? 1 : a < s ? -1 : 0;
}, pR = (n, i, r) => Rg(n.getValue(r), i.getValue(r));
function Rg(n, i) {
  return n === i ? 0 : n > i ? 1 : -1;
}
function si(n) {
  return typeof n == "number" ? isNaN(n) || n === 1 / 0 || n === -1 / 0 ? "" : String(n) : typeof n == "string" ? n : "";
}
function tS(n, i) {
  const r = n.split(Kd).filter(Boolean), a = i.split(Kd).filter(Boolean);
  for (; r.length && a.length; ) {
    const s = r.shift(), f = a.shift(), d = parseInt(s, 10), g = parseInt(f, 10), m = [d, g].sort();
    if (isNaN(m[0])) {
      if (s > f)
        return 1;
      if (f > s)
        return -1;
      continue;
    }
    if (isNaN(m[1]))
      return isNaN(d) ? -1 : 1;
    if (d > g)
      return 1;
    if (g > d)
      return -1;
  }
  return r.length - a.length;
}
const kr = {
  alphanumeric: sR,
  alphanumericCaseSensitive: cR,
  text: fR,
  textCaseSensitive: dR,
  datetime: gR,
  basic: pR
}, mR = {
  getInitialState: (n) => ({
    sorting: [],
    ...n
  }),
  getDefaultColumnDef: () => ({
    sortingFn: "auto",
    sortUndefined: 1
  }),
  getDefaultOptions: (n) => ({
    onSortingChange: kt("sorting", n),
    isMultiSortEvent: (i) => i.shiftKey
  }),
  createColumn: (n, i) => {
    n.getAutoSortingFn = () => {
      const r = i.getFilteredRowModel().flatRows.slice(10);
      let a = !1;
      for (const s of r) {
        const f = s == null ? void 0 : s.getValue(n.id);
        if (Object.prototype.toString.call(f) === "[object Date]")
          return kr.datetime;
        if (typeof f == "string" && (a = !0, f.split(Kd).length > 1))
          return kr.alphanumeric;
      }
      return a ? kr.text : kr.basic;
    }, n.getAutoSortDir = () => {
      const r = i.getFilteredRowModel().flatRows[0];
      return typeof (r == null ? void 0 : r.getValue(n.id)) == "string" ? "asc" : "desc";
    }, n.getSortingFn = () => {
      var r, a;
      if (!n)
        throw new Error();
      return us(n.columnDef.sortingFn) ? n.columnDef.sortingFn : n.columnDef.sortingFn === "auto" ? n.getAutoSortingFn() : (r = (a = i.options.sortingFns) == null ? void 0 : a[n.columnDef.sortingFn]) != null ? r : kr[n.columnDef.sortingFn];
    }, n.toggleSorting = (r, a) => {
      const s = n.getNextSortingOrder(), f = typeof r < "u" && r !== null;
      i.setSorting((d) => {
        const g = d == null ? void 0 : d.find((C) => C.id === n.id), m = d == null ? void 0 : d.findIndex((C) => C.id === n.id);
        let y = [], x, h = f ? r : s === "desc";
        if (d != null && d.length && n.getCanMultiSort() && a ? g ? x = "toggle" : x = "add" : d != null && d.length && m !== d.length - 1 ? x = "replace" : g ? x = "toggle" : x = "replace", x === "toggle" && (f || s || (x = "remove")), x === "add") {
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
}, vR = [
  L_,
  nR,
  k_,
  J_,
  U_,
  $_,
  lR,
  //depends on ColumnFaceting
  iR,
  //depends on ColumnFiltering
  mR,
  Q_,
  //depends on RowSorting
  oR,
  rR,
  aR,
  uR,
  eR
];
function hR(n) {
  var i, r;
  const a = [...vR, ...(i = n._features) != null ? i : []];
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
    _getRowId: (S, C, _) => {
      var R;
      return (R = s.options.getRowId == null ? void 0 : s.options.getRowId(S, C, _)) != null ? R : `${_ ? [_.id, C].join(".") : C}`;
    },
    getCoreRowModel: () => (s._getCoreRowModel || (s._getCoreRowModel = s.options.getCoreRowModel(s)), s._getCoreRowModel()),
    // The final calls start at the bottom of the model,
    // expanded rows, which then work their way up
    getRowModel: () => s.getPaginationRowModel(),
    //in next version, we should just pass in the row model as the optional 2nd arg
    getRow: (S, C) => {
      let _ = (C ? s.getPrePaginationRowModel() : s.getRowModel()).rowsById[S];
      if (!_ && (_ = s.getCoreRowModel().rowsById[S], !_))
        throw new Error();
      return _;
    },
    _getDefaultColumnDef: me(() => [s.options.defaultColumn], (S) => {
      var C;
      return S = (C = S) != null ? C : {}, {
        header: (_) => {
          const R = _.header.column.columnDef;
          return R.accessorKey ? R.accessorKey : R.accessorFn ? R.id : null;
        },
        // footer: props => props.header.column.id,
        cell: (_) => {
          var R, w;
          return (R = (w = _.renderValue()) == null || w.toString == null ? void 0 : w.toString()) != null ? R : null;
        },
        ...s._features.reduce((_, R) => Object.assign(_, R.getDefaultColumnDef == null ? void 0 : R.getDefaultColumnDef()), {}),
        ...S
      };
    }, ve(n, "debugColumns")),
    _getColumnDefs: () => s.options.columns,
    getAllColumns: me(() => [s._getColumnDefs()], (S) => {
      const C = function(_, R, w) {
        return w === void 0 && (w = 0), _.map((O) => {
          const B = H_(s, O, w, R), L = O;
          return B.columns = L.columns ? C(L.columns, B, w + 1) : [], B;
        });
      };
      return C(S);
    }, ve(n, "debugColumns")),
    getAllFlatColumns: me(() => [s.getAllColumns()], (S) => S.flatMap((C) => C.getFlatColumns()), ve(n, "debugColumns")),
    _getAllFlatColumnsById: me(() => [s.getAllFlatColumns()], (S) => S.reduce((C, _) => (C[_.id] = _, C), {}), ve(n, "debugColumns")),
    getAllLeafColumns: me(() => [s.getAllColumns(), s._getOrderColumnsFn()], (S, C) => {
      let _ = S.flatMap((R) => R.getLeafColumns());
      return C(_);
    }, ve(n, "debugColumns")),
    getColumn: (S) => s._getAllFlatColumnsById()[S]
  };
  Object.assign(s, h);
  for (let S = 0; S < s._features.length; S++) {
    const C = s._features[S];
    C == null || C.createTable == null || C.createTable(s);
  }
  return s;
}
function yR() {
  return (n) => me(() => [n.options.data], (i) => {
    const r = {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, a = function(s, f, d) {
      f === void 0 && (f = 0);
      const g = [];
      for (let y = 0; y < s.length; y++) {
        const x = V_(n, n._getRowId(s[y], y, d), s[y], y, f, void 0, d == null ? void 0 : d.id);
        if (r.flatRows.push(x), r.rowsById[x.id] = x, g.push(x), n.options.getSubRows) {
          var m;
          x.originalSubRows = n.options.getSubRows(s[y], y), (m = x.originalSubRows) != null && m.length && (x.subRows = a(x.originalSubRows, f + 1, x));
        }
      }
      return g;
    };
    return r.rows = a(i), r;
  }, ve(n.options, "debugTable", "getRowModel", () => n._autoResetPageIndex()));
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
function ky(n, i) {
  return n ? SR(n) ? /* @__PURE__ */ v.createElement(n, i) : n : null;
}
function SR(n) {
  return xR(n) || typeof n == "function" || bR(n);
}
function xR(n) {
  return typeof n == "function" && (() => {
    const i = Object.getPrototypeOf(n);
    return i.prototype && i.prototype.isReactComponent;
  })();
}
function bR(n) {
  return typeof n == "object" && typeof n.$$typeof == "symbol" && ["react.memo", "react.forward_ref"].includes(n.$$typeof.description);
}
function CR(n) {
  const i = {
    state: {},
    // Dummy state
    onStateChange: () => {
    },
    // noop
    renderFallbackValue: null,
    ...n
  }, [r] = v.useState(() => ({
    current: hR(i)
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
const ER = (n) => n.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), nS = (...n) => n.filter((i, r, a) => !!i && i.trim() !== "" && a.indexOf(i) === r).join(" ").trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var _R = {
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
const RR = v.forwardRef(
  ({
    color: n = "currentColor",
    size: i = 24,
    strokeWidth: r = 2,
    absoluteStrokeWidth: a,
    className: s = "",
    children: f,
    iconNode: d,
    ...g
  }, m) => v.createElement(
    "svg",
    {
      ref: m,
      ..._R,
      width: i,
      height: i,
      stroke: n,
      strokeWidth: a ? Number(r) * 24 / Number(i) : r,
      className: nS("lucide", s),
      ...g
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
    ({ className: a, ...s }, f) => v.createElement(RR, {
      ref: f,
      iconNode: i,
      className: nS(`lucide-${ER(n)}`, a),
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
const wR = En("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const TR = En("ChevronDown", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const OR = En("ChevronRight", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const AR = En("KeyRound", [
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
const DR = En("LockKeyhole", [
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
const lS = En("Plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const NR = En("RotateCw", [
  ["path", { d: "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8", key: "1p45f6" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const MR = En("Search", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const zR = En("ShieldCheck", [
  [
    "path",
    {
      d: "M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",
      key: "oel41y"
    }
  ],
  ["path", { d: "m9 12 2 2 4-4", key: "dzmm74" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const jR = En("Trash2", [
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
const HR = En("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]);
class xl extends Error {
  constructor(i, r) {
    super(r), this.status = i, this.code = r, this.name = "ApiFailure";
  }
}
const Jy = "/api/secret-management/v1", LR = /^[A-Za-z0-9][A-Za-z0-9_.:-]{0,190}$/, wg = /^[A-Za-z0-9_-]{1,1024}$/;
async function VR(n, i, r, a) {
  const s = new URLSearchParams({ limit: "50" });
  if (r !== void 0) {
    if (!wg.test(r)) throw new xl(400, "invalid_request");
    s.set("cursor", r);
  }
  const f = await Tg(n, `${Zi(i)}?${s.toString()}`, { method: "GET", signal: a });
  return qR(await Og(f), i);
}
async function UR(n, i, r, a) {
  const s = await ia(n, Zi(i), {
    name: r.name,
    kind: r.kind,
    secret_value: oS(r.secretValue)
  }, a), f = ss(s.value, i);
  return f.version !== s.revision && Ot(), f;
}
async function $R(n, i, r, a) {
  Qo(r.secretId);
  const s = await ia(n, `${Zi(i)}/${encodeURIComponent(r.secretId)}/rotate`, {
    secret_value: oS(r.secretValue)
  }, a, r.expectedVersion), f = ss(s.value, i);
  return f.version !== s.revision && Ot(), f;
}
async function BR(n, i, r, a) {
  Qo(r.secretId);
  const s = await ia(n, `${Zi(i)}/${encodeURIComponent(r.secretId)}/revoke`, {
    reason: r.reason
  }, a, r.expectedVersion), f = ss(s.value, i);
  return f.version !== s.revision && Ot(), f;
}
async function PR(n, i, r, a, s) {
  Qo(r);
  const f = new URLSearchParams({ limit: "50" }), d = await Tg(n, `${Zi(i)}/${encodeURIComponent(r)}/use-grants?${f.toString()}`, { method: "GET", signal: s });
  return FR(await Og(d), r);
}
async function GR(n, i, r, a) {
  Qo(r.secretId);
  const s = await ia(n, `${Zi(i)}/${encodeURIComponent(r.secretId)}/use-grants`, {
    route_key: r.routeKey,
    route_revision: r.routeRevision,
    connection_key: r.connectionKey,
    connection_revision: r.connectionRevision,
    purpose: "native_model_provider",
    expires_in_seconds: r.expiresInSeconds
  }, a);
  XR(s.value, r.secretId) !== s.revision && Ot();
}
async function IR(n, i, r, a) {
  Qo(r.secretId), Qo(r.grantId);
  const s = await ia(n, `${Zi(i)}/${encodeURIComponent(r.secretId)}/use-grants/${encodeURIComponent(r.grantId)}/revoke`, {
    reason: r.reason
  }, a, r.expectedRevision), f = s.value;
  (!Qi(f) || !ci(f, ["grant_id", "secret_id", "revision", "status", "revoked_at"]) || f.grant_id !== r.grantId || f.secret_id !== r.secretId || !Ii(f.revision) || f.revision !== s.revision || f.status !== "revoked" || !ai(f.revoked_at)) && Ot();
}
function Zi(n) {
  return n === "own" ? `${Jy}/user-secrets` : `${Jy}/tenant-secrets`;
}
async function ia(n, i, r, a, s) {
  if (s !== void 0 && !Ii(s)) throw new xl(400, "invalid_request");
  const f = await Tg(n, i, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Idempotency-Key": crypto.randomUUID(),
      ...s === void 0 ? {} : { "If-Match": `"${s}"` }
    },
    body: JSON.stringify(r),
    signal: a
  });
  return { value: await Og(f), revision: ZR(f) };
}
function Tg(n, i, r) {
  return n.request({
    audience: A_,
    path: i,
    init: { ...r, headers: { Accept: "application/json", ...r.headers ?? {} } }
  });
}
function qR(n, i) {
  return (!Qi(n) || !(ci(n, ["items"]) || ci(n, ["items", "next_cursor"])) || !Array.isArray(n.items) || n.items.length > 50 || "next_cursor" in n && (typeof n.next_cursor != "string" || !wg.test(n.next_cursor))) && Ot(), {
    items: n.items.map((r) => ss(r, i)),
    ...typeof n.next_cursor == "string" ? { nextCursor: n.next_cursor } : {}
  };
}
function ss(n, i) {
  const r = i === "own" ? "user" : "tenant";
  return (!Qi(n) || !ci(n, ["secret_id", "owner_type", "name", "kind", "status", "version", "created_at", "updated_at", "last_rotated_at"]) || !Gi(n.secret_id) || n.owner_type !== r || !kd(n.name, 160) || !Gi(n.kind) || n.status !== "active" && n.status !== "revoked" || !Ii(n.version) || !ai(n.created_at) || !ai(n.updated_at) || !ai(n.last_rotated_at)) && Ot(), {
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
function FR(n, i) {
  return (!Qi(n) || !(ci(n, ["items"]) || ci(n, ["items", "next_cursor"])) || !Array.isArray(n.items) || n.items.length > 50 || "next_cursor" in n && (typeof n.next_cursor != "string" || !wg.test(n.next_cursor))) && Ot(), {
    items: n.items.map((r) => YR(r, i)),
    ...typeof n.next_cursor == "string" ? { nextCursor: n.next_cursor } : {}
  };
}
function YR(n, i) {
  Qi(n) || Ot();
  const r = ["grant_id", "revision", "secret_id", "secret_version", "route_key", "route_revision", "connection_key", "connection_revision", "purpose", "status", "issued_at", "expires_at", ...n.status === "revoked" ? ["revoked_at"] : []];
  return (!ci(n, r) || !Gi(n.grant_id) || !Ii(n.revision) || n.secret_id !== i || !Ii(n.secret_version) || ![n.route_key, n.route_revision, n.connection_key, n.connection_revision, n.purpose].every(Gi) || !["pending_activation", "active", "expired", "revoked"].includes(String(n.status)) || !ai(n.issued_at) || !ai(n.expires_at) || n.status === "revoked" && !ai(n.revoked_at)) && Ot(), {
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
function XR(n, i) {
  return (!Qi(n) || !ci(n, ["grant_id", "revision", "secret_id", "route_key", "route_revision", "connection_key", "connection_revision", "purpose", "status", "expires_at"]) || !Gi(n.grant_id) || !Ii(n.revision) || n.secret_id !== i || ![n.route_key, n.route_revision, n.connection_key, n.connection_revision, n.purpose].every(Gi) || n.status !== "pending_activation" || !ai(n.expires_at)) && Ot(), n.revision;
}
function ZR(n) {
  const i = n.headers.get("ETag");
  (i === null || !/^"[1-9][0-9]*"$/.test(i)) && Ot();
  const r = i.slice(1, -1), a = Number(r);
  return (!Ii(a) || String(a) !== r) && Ot(), a;
}
async function Og(n) {
  var a, s;
  if (!n.ok) throw await QR(n);
  ((s = (a = n.headers.get("Content-Type")) == null ? void 0 : a.split(";", 1)[0]) == null ? void 0 : s.trim().toLowerCase()) !== "application/json" && Ot();
  const r = await iS(n, 128 * 1024);
  try {
    return JSON.parse(r);
  } catch {
    Ot();
  }
}
async function QR(n) {
  let i = "request_failed";
  try {
    const r = await iS(n, 8192), a = JSON.parse(r);
    Qi(a) && (kd(a.error, 128) || kd(a.code, 128)) && (i = String(a.error ?? a.code));
  } catch {
  }
  return new xl(n.status, i);
}
async function iS(n, i) {
  const r = Number(n.headers.get("Content-Length"));
  if (Number.isFinite(r) && r > i) throw new xl(502, "response_too_large");
  if (!n.body) return "";
  const a = n.body.getReader(), s = new TextDecoder();
  let f = 0, d = "";
  for (; ; ) {
    const { done: g, value: m } = await a.read();
    if (g) break;
    if (f += m.byteLength, f > i)
      throw await a.cancel(), new xl(502, "response_too_large");
    d += s.decode(m, { stream: !0 });
  }
  return d + s.decode();
}
function oS(n) {
  const i = new TextEncoder().encode(n);
  let r = "";
  for (let a = 0; a < i.length; a += 32768)
    r += String.fromCharCode(...i.subarray(a, a + 32768));
  return btoa(r);
}
function Qo(n) {
  if (!Gi(n)) throw new xl(400, "invalid_request");
}
function Gi(n) {
  return typeof n == "string" && LR.test(n);
}
function kd(n, i) {
  return typeof n == "string" && n.length > 0 && n.length <= i && !/[\u0000\r\n<>]/.test(n);
}
function ai(n) {
  return typeof n == "string" && Number.isFinite(Date.parse(n));
}
function Ii(n) {
  return typeof n == "number" && Number.isSafeInteger(n) && n > 0;
}
function Qi(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function ci(n, i) {
  const r = Object.keys(n).sort();
  return r.length === i.length && r.every((a, s) => a === [...i].sort()[s]);
}
function Ot() {
  throw new xl(502, "invalid_response");
}
function KR(n, i) {
  const r = v.createContext(i), a = (f) => {
    const { children: d, ...g } = f, m = v.useMemo(() => g, Object.values(g));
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
function rS(n, i = []) {
  let r = [];
  function a(f, d) {
    const g = v.createContext(d), m = r.length;
    r = [...r, d];
    const y = (h) => {
      var O;
      const { scope: S, children: C, ..._ } = h, R = ((O = S == null ? void 0 : S[n]) == null ? void 0 : O[m]) || g, w = v.useMemo(() => _, Object.values(_));
      return /* @__PURE__ */ E.jsx(R.Provider, { value: w, children: C });
    };
    y.displayName = f + "Provider";
    function x(h, S) {
      var R;
      const C = ((R = S == null ? void 0 : S[n]) == null ? void 0 : R[m]) || g, _ = v.useContext(C);
      if (_) return _;
      if (d !== void 0) return d;
      throw new Error(`\`${h}\` must be used within \`${f}\``);
    }
    return [y, x];
  }
  const s = () => {
    const f = r.map((d) => v.createContext(d));
    return function(g) {
      const m = (g == null ? void 0 : g[n]) || f;
      return v.useMemo(
        () => ({ [`__scope${n}`]: { ...g, [n]: m } }),
        [g, m]
      );
    };
  };
  return s.scopeName = n, [a, kR(s, ...i)];
}
function kR(...n) {
  const i = n[0];
  if (n.length === 1) return i;
  const r = () => {
    const a = n.map((s) => ({
      useScope: s(),
      scopeName: s.scopeName
    }));
    return function(f) {
      const d = a.reduce((g, { useScope: m, scopeName: y }) => {
        const h = m(f)[`__scope${y}`];
        return { ...g, ...h };
      }, {});
      return v.useMemo(() => ({ [`__scope${i.scopeName}`]: d }), [d]);
    };
  };
  return r.scopeName = i.scopeName, r;
}
function Wy(n, i) {
  if (typeof n == "function")
    return n(i);
  n != null && (n.current = i);
}
function aS(...n) {
  return (i) => {
    let r = !1;
    const a = n.map((s) => {
      const f = Wy(s, i);
      return !r && typeof f == "function" && (r = !0), f;
    });
    if (r)
      return () => {
        for (let s = 0; s < a.length; s++) {
          const f = a[s];
          typeof f == "function" ? f() : Wy(n[s], null);
        }
      };
  };
}
function El(...n) {
  return v.useCallback(aS(...n), n);
}
function hl(n, i, { checkForDefaultPrevented: r = !0 } = {}) {
  return function(s) {
    if (n == null || n(s), r === !1 || !s.defaultPrevented)
      return i == null ? void 0 : i(s);
  };
}
var ts = globalThis != null && globalThis.document ? v.useLayoutEffect : () => {
}, JR = Lt[" useId ".trim().toString()] || (() => {
}), WR = 0;
function Td(n) {
  const [i, r] = v.useState(JR());
  return ts(() => {
    r((a) => a ?? String(WR++));
  }, [n]), n || (i ? `radix-${i}` : "");
}
function Ko(n) {
  const i = v.useRef(n);
  return v.useEffect(() => {
    i.current = n;
  }), v.useMemo(() => (...r) => {
    var a;
    return (a = i.current) == null ? void 0 : a.call(i, ...r);
  }, []);
}
function ew({
  prop: n,
  defaultProp: i,
  onChange: r = () => {
  }
}) {
  const [a, s] = tw({ defaultProp: i, onChange: r }), f = n !== void 0, d = f ? n : a, g = Ko(r), m = v.useCallback(
    (y) => {
      if (f) {
        const h = typeof y == "function" ? y(n) : y;
        h !== n && g(h);
      } else
        s(y);
    },
    [f, n, s, g]
  );
  return [d, m];
}
function tw({
  defaultProp: n,
  onChange: i
}) {
  const r = v.useState(n), [a] = r, s = v.useRef(a), f = Ko(i);
  return v.useEffect(() => {
    s.current !== a && (f(a), s.current = a);
  }, [a, s, f]), r;
}
var gn = Y0();
const nw = /* @__PURE__ */ F0(gn);
// @__NO_SIDE_EFFECTS__
function uS(n) {
  const i = /* @__PURE__ */ lw(n), r = v.forwardRef((a, s) => {
    const { children: f, ...d } = a, g = v.Children.toArray(f), m = g.find(ow);
    if (m) {
      const y = m.props.children, x = g.map((h) => h === m ? v.Children.count(y) > 1 ? v.Children.only(null) : v.isValidElement(y) ? y.props.children : null : h);
      return /* @__PURE__ */ E.jsx(i, { ...d, ref: s, children: v.isValidElement(y) ? v.cloneElement(y, void 0, x) : null });
    }
    return /* @__PURE__ */ E.jsx(i, { ...d, ref: s, children: f });
  });
  return r.displayName = `${n}.Slot`, r;
}
// @__NO_SIDE_EFFECTS__
function lw(n) {
  const i = v.forwardRef((r, a) => {
    const { children: s, ...f } = r;
    if (v.isValidElement(s)) {
      const d = aw(s), g = rw(f, s.props);
      return s.type !== v.Fragment && (g.ref = a ? aS(a, d) : d), v.cloneElement(s, g);
    }
    return v.Children.count(s) > 1 ? v.Children.only(null) : null;
  });
  return i.displayName = `${n}.SlotClone`, i;
}
var sS = Symbol("radix.slottable");
// @__NO_SIDE_EFFECTS__
function iw(n) {
  const i = ({ children: r }) => /* @__PURE__ */ E.jsx(E.Fragment, { children: r });
  return i.displayName = `${n}.Slottable`, i.__radixId = sS, i;
}
function ow(n) {
  return v.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === sS;
}
function rw(n, i) {
  const r = { ...i };
  for (const a in i) {
    const s = n[a], f = i[a];
    /^on[A-Z]/.test(a) ? s && f ? r[a] = (...g) => {
      f(...g), s(...g);
    } : s && (r[a] = s) : a === "style" ? r[a] = { ...s, ...f } : a === "className" && (r[a] = [s, f].filter(Boolean).join(" "));
  }
  return { ...n, ...r };
}
function aw(n) {
  var a, s;
  let i = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? n.ref : (i = (s = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
var uw = [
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
], _l = uw.reduce((n, i) => {
  const r = /* @__PURE__ */ uS(`Primitive.${i}`), a = v.forwardRef((s, f) => {
    const { asChild: d, ...g } = s, m = d ? r : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ E.jsx(m, { ...g, ref: f });
  });
  return a.displayName = `Primitive.${i}`, { ...n, [i]: a };
}, {});
function sw(n, i) {
  n && gn.flushSync(() => n.dispatchEvent(i));
}
function cw(n) {
  const i = v.useRef(n);
  return v.useEffect(() => {
    i.current = n;
  }), v.useMemo(() => (...r) => {
    var a;
    return (a = i.current) == null ? void 0 : a.call(i, ...r);
  }, []);
}
function fw(n, i = globalThis == null ? void 0 : globalThis.document) {
  const r = cw(n);
  v.useEffect(() => {
    const a = (s) => {
      s.key === "Escape" && r(s);
    };
    return i.addEventListener("keydown", a, { capture: !0 }), () => i.removeEventListener("keydown", a, { capture: !0 });
  }, [r, i]);
}
var dw = "DismissableLayer", Jd = "dismissableLayer.update", gw = "dismissableLayer.pointerDownOutside", pw = "dismissableLayer.focusOutside", e0, cS = v.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set()
}), fS = v.forwardRef(
  (n, i) => {
    const {
      disableOutsidePointerEvents: r = !1,
      onEscapeKeyDown: a,
      onPointerDownOutside: s,
      onFocusOutside: f,
      onInteractOutside: d,
      onDismiss: g,
      ...m
    } = n, y = v.useContext(cS), [x, h] = v.useState(null), S = (x == null ? void 0 : x.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, C] = v.useState({}), _ = El(i, (V) => h(V)), R = Array.from(y.layers), [w] = [...y.layersWithOutsidePointerEventsDisabled].slice(-1), O = R.indexOf(w), B = x ? R.indexOf(x) : -1, L = y.layersWithOutsidePointerEventsDisabled.size > 0, M = B >= O, z = hw((V) => {
      const F = V.target, K = [...y.branches].some((W) => W.contains(F));
      !M || K || (s == null || s(V), d == null || d(V), V.defaultPrevented || g == null || g());
    }, S), $ = yw((V) => {
      const F = V.target;
      [...y.branches].some((W) => W.contains(F)) || (f == null || f(V), d == null || d(V), V.defaultPrevented || g == null || g());
    }, S);
    return fw((V) => {
      B === y.layers.size - 1 && (a == null || a(V), !V.defaultPrevented && g && (V.preventDefault(), g()));
    }, S), v.useEffect(() => {
      if (x)
        return r && (y.layersWithOutsidePointerEventsDisabled.size === 0 && (e0 = S.body.style.pointerEvents, S.body.style.pointerEvents = "none"), y.layersWithOutsidePointerEventsDisabled.add(x)), y.layers.add(x), t0(), () => {
          r && y.layersWithOutsidePointerEventsDisabled.size === 1 && (S.body.style.pointerEvents = e0);
        };
    }, [x, S, r, y]), v.useEffect(() => () => {
      x && (y.layers.delete(x), y.layersWithOutsidePointerEventsDisabled.delete(x), t0());
    }, [x, y]), v.useEffect(() => {
      const V = () => C({});
      return document.addEventListener(Jd, V), () => document.removeEventListener(Jd, V);
    }, []), /* @__PURE__ */ E.jsx(
      _l.div,
      {
        ...m,
        ref: _,
        style: {
          pointerEvents: L ? M ? "auto" : "none" : void 0,
          ...n.style
        },
        onFocusCapture: hl(n.onFocusCapture, $.onFocusCapture),
        onBlurCapture: hl(n.onBlurCapture, $.onBlurCapture),
        onPointerDownCapture: hl(
          n.onPointerDownCapture,
          z.onPointerDownCapture
        )
      }
    );
  }
);
fS.displayName = dw;
var mw = "DismissableLayerBranch", vw = v.forwardRef((n, i) => {
  const r = v.useContext(cS), a = v.useRef(null), s = El(i, a);
  return v.useEffect(() => {
    const f = a.current;
    if (f)
      return r.branches.add(f), () => {
        r.branches.delete(f);
      };
  }, [r.branches]), /* @__PURE__ */ E.jsx(_l.div, { ...n, ref: s });
});
vw.displayName = mw;
function hw(n, i = globalThis == null ? void 0 : globalThis.document) {
  const r = Ko(n), a = v.useRef(!1), s = v.useRef(() => {
  });
  return v.useEffect(() => {
    const f = (g) => {
      if (g.target && !a.current) {
        let m = function() {
          dS(
            gw,
            r,
            y,
            { discrete: !0 }
          );
        };
        const y = { originalEvent: g };
        g.pointerType === "touch" ? (i.removeEventListener("click", s.current), s.current = m, i.addEventListener("click", s.current, { once: !0 })) : m();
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
function yw(n, i = globalThis == null ? void 0 : globalThis.document) {
  const r = Ko(n), a = v.useRef(!1);
  return v.useEffect(() => {
    const s = (f) => {
      f.target && !a.current && dS(pw, r, { originalEvent: f }, {
        discrete: !1
      });
    };
    return i.addEventListener("focusin", s), () => i.removeEventListener("focusin", s);
  }, [i, r]), {
    onFocusCapture: () => a.current = !0,
    onBlurCapture: () => a.current = !1
  };
}
function t0() {
  const n = new CustomEvent(Jd);
  document.dispatchEvent(n);
}
function dS(n, i, r, { discrete: a }) {
  const s = r.originalEvent.target, f = new CustomEvent(n, { bubbles: !1, cancelable: !0, detail: r });
  i && s.addEventListener(n, i, { once: !0 }), a ? sw(s, f) : s.dispatchEvent(f);
}
var Od = "focusScope.autoFocusOnMount", Ad = "focusScope.autoFocusOnUnmount", n0 = { bubbles: !1, cancelable: !0 }, Sw = "FocusScope", gS = v.forwardRef((n, i) => {
  const {
    loop: r = !1,
    trapped: a = !1,
    onMountAutoFocus: s,
    onUnmountAutoFocus: f,
    ...d
  } = n, [g, m] = v.useState(null), y = Ko(s), x = Ko(f), h = v.useRef(null), S = El(i, (R) => m(R)), C = v.useRef({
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
      let R = function(L) {
        if (C.paused || !g) return;
        const M = L.target;
        g.contains(M) ? h.current = M : ii(h.current, { select: !0 });
      }, w = function(L) {
        if (C.paused || !g) return;
        const M = L.relatedTarget;
        M !== null && (g.contains(M) || ii(h.current, { select: !0 }));
      }, O = function(L) {
        if (document.activeElement === document.body)
          for (const z of L)
            z.removedNodes.length > 0 && ii(g);
      };
      document.addEventListener("focusin", R), document.addEventListener("focusout", w);
      const B = new MutationObserver(O);
      return g && B.observe(g, { childList: !0, subtree: !0 }), () => {
        document.removeEventListener("focusin", R), document.removeEventListener("focusout", w), B.disconnect();
      };
    }
  }, [a, g, C.paused]), v.useEffect(() => {
    if (g) {
      i0.add(C);
      const R = document.activeElement;
      if (!g.contains(R)) {
        const O = new CustomEvent(Od, n0);
        g.addEventListener(Od, y), g.dispatchEvent(O), O.defaultPrevented || (xw(Rw(pS(g)), { select: !0 }), document.activeElement === R && ii(g));
      }
      return () => {
        g.removeEventListener(Od, y), setTimeout(() => {
          const O = new CustomEvent(Ad, n0);
          g.addEventListener(Ad, x), g.dispatchEvent(O), O.defaultPrevented || ii(R ?? document.body, { select: !0 }), g.removeEventListener(Ad, x), i0.remove(C);
        }, 0);
      };
    }
  }, [g, y, x, C]);
  const _ = v.useCallback(
    (R) => {
      if (!r && !a || C.paused) return;
      const w = R.key === "Tab" && !R.altKey && !R.ctrlKey && !R.metaKey, O = document.activeElement;
      if (w && O) {
        const B = R.currentTarget, [L, M] = bw(B);
        L && M ? !R.shiftKey && O === M ? (R.preventDefault(), r && ii(L, { select: !0 })) : R.shiftKey && O === L && (R.preventDefault(), r && ii(M, { select: !0 })) : O === B && R.preventDefault();
      }
    },
    [r, a, C.paused]
  );
  return /* @__PURE__ */ E.jsx(_l.div, { tabIndex: -1, ...d, ref: S, onKeyDown: _ });
});
gS.displayName = Sw;
function xw(n, { select: i = !1 } = {}) {
  const r = document.activeElement;
  for (const a of n)
    if (ii(a, { select: i }), document.activeElement !== r) return;
}
function bw(n) {
  const i = pS(n), r = l0(i, n), a = l0(i.reverse(), n);
  return [r, a];
}
function pS(n) {
  const i = [], r = document.createTreeWalker(n, NodeFilter.SHOW_ELEMENT, {
    acceptNode: (a) => {
      const s = a.tagName === "INPUT" && a.type === "hidden";
      return a.disabled || a.hidden || s ? NodeFilter.FILTER_SKIP : a.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }
  });
  for (; r.nextNode(); ) i.push(r.currentNode);
  return i;
}
function l0(n, i) {
  for (const r of n)
    if (!Cw(r, { upTo: i })) return r;
}
function Cw(n, { upTo: i }) {
  if (getComputedStyle(n).visibility === "hidden") return !0;
  for (; n; ) {
    if (i !== void 0 && n === i) return !1;
    if (getComputedStyle(n).display === "none") return !0;
    n = n.parentElement;
  }
  return !1;
}
function Ew(n) {
  return n instanceof HTMLInputElement && "select" in n;
}
function ii(n, { select: i = !1 } = {}) {
  if (n && n.focus) {
    const r = document.activeElement;
    n.focus({ preventScroll: !0 }), n !== r && Ew(n) && i && n.select();
  }
}
var i0 = _w();
function _w() {
  let n = [];
  return {
    add(i) {
      const r = n[0];
      i !== r && (r == null || r.pause()), n = o0(n, i), n.unshift(i);
    },
    remove(i) {
      var r;
      n = o0(n, i), (r = n[0]) == null || r.resume();
    }
  };
}
function o0(n, i) {
  const r = [...n], a = r.indexOf(i);
  return a !== -1 && r.splice(a, 1), r;
}
function Rw(n) {
  return n.filter((i) => i.tagName !== "A");
}
var ww = "Portal", mS = v.forwardRef((n, i) => {
  var g;
  const { container: r, ...a } = n, [s, f] = v.useState(!1);
  ts(() => f(!0), []);
  const d = r || s && ((g = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : g.body);
  return d ? nw.createPortal(/* @__PURE__ */ E.jsx(_l.div, { ...a, ref: i }), d) : null;
});
mS.displayName = ww;
function Tw(n, i) {
  return v.useReducer((r, a) => i[r][a] ?? r, n);
}
var cs = (n) => {
  const { present: i, children: r } = n, a = Ow(i), s = typeof r == "function" ? r({ present: a.isPresent }) : v.Children.only(r), f = El(a.ref, Aw(s));
  return typeof r == "function" || a.isPresent ? v.cloneElement(s, { ref: f }) : null;
};
cs.displayName = "Presence";
function Ow(n) {
  const [i, r] = v.useState(), a = v.useRef({}), s = v.useRef(n), f = v.useRef("none"), d = n ? "mounted" : "unmounted", [g, m] = Tw(d, {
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
    const y = $u(a.current);
    f.current = g === "mounted" ? y : "none";
  }, [g]), ts(() => {
    const y = a.current, x = s.current;
    if (x !== n) {
      const S = f.current, C = $u(y);
      n ? m("MOUNT") : C === "none" || (y == null ? void 0 : y.display) === "none" ? m("UNMOUNT") : m(x && S !== C ? "ANIMATION_OUT" : "UNMOUNT"), s.current = n;
    }
  }, [n, m]), ts(() => {
    if (i) {
      let y;
      const x = i.ownerDocument.defaultView ?? window, h = (C) => {
        const R = $u(a.current).includes(C.animationName);
        if (C.target === i && R && (m("ANIMATION_END"), !s.current)) {
          const w = i.style.animationFillMode;
          i.style.animationFillMode = "forwards", y = x.setTimeout(() => {
            i.style.animationFillMode === "forwards" && (i.style.animationFillMode = w);
          });
        }
      }, S = (C) => {
        C.target === i && (f.current = $u(a.current));
      };
      return i.addEventListener("animationstart", S), i.addEventListener("animationcancel", h), i.addEventListener("animationend", h), () => {
        x.clearTimeout(y), i.removeEventListener("animationstart", S), i.removeEventListener("animationcancel", h), i.removeEventListener("animationend", h);
      };
    } else
      m("ANIMATION_END");
  }, [i, m]), {
    isPresent: ["mounted", "unmountSuspended"].includes(g),
    ref: v.useCallback((y) => {
      y && (a.current = getComputedStyle(y)), r(y);
    }, [])
  };
}
function $u(n) {
  return (n == null ? void 0 : n.animationName) || "none";
}
function Aw(n) {
  var a, s;
  let i = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? n.ref : (i = (s = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
var Dd = 0;
function Dw() {
  v.useEffect(() => {
    const n = document.querySelectorAll("[data-radix-focus-guard]");
    return document.body.insertAdjacentElement("afterbegin", n[0] ?? r0()), document.body.insertAdjacentElement("beforeend", n[1] ?? r0()), Dd++, () => {
      Dd === 1 && document.querySelectorAll("[data-radix-focus-guard]").forEach((i) => i.remove()), Dd--;
    };
  }, []);
}
function r0() {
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
function vS(n, i) {
  var r = {};
  for (var a in n) Object.prototype.hasOwnProperty.call(n, a) && i.indexOf(a) < 0 && (r[a] = n[a]);
  if (n != null && typeof Object.getOwnPropertySymbols == "function")
    for (var s = 0, a = Object.getOwnPropertySymbols(n); s < a.length; s++)
      i.indexOf(a[s]) < 0 && Object.prototype.propertyIsEnumerable.call(n, a[s]) && (r[a[s]] = n[a[s]]);
  return r;
}
function Nw(n, i, r) {
  if (r || arguments.length === 2) for (var a = 0, s = i.length, f; a < s; a++)
    (f || !(a in i)) && (f || (f = Array.prototype.slice.call(i, 0, a)), f[a] = i[a]);
  return n.concat(f || Array.prototype.slice.call(i));
}
var Qu = "right-scroll-bar-position", Ku = "width-before-scroll-bar", Mw = "with-scroll-bars-hidden", zw = "--removed-body-scroll-bar-size";
function Nd(n, i) {
  return typeof n == "function" ? n(i) : n && (n.current = i), n;
}
function jw(n, i) {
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
var Hw = typeof window < "u" ? v.useLayoutEffect : v.useEffect, a0 = /* @__PURE__ */ new WeakMap();
function Lw(n, i) {
  var r = jw(null, function(a) {
    return n.forEach(function(s) {
      return Nd(s, a);
    });
  });
  return Hw(function() {
    var a = a0.get(r);
    if (a) {
      var s = new Set(a), f = new Set(n), d = r.current;
      s.forEach(function(g) {
        f.has(g) || Nd(g, null);
      }), f.forEach(function(g) {
        s.has(g) || Nd(g, d);
      });
    }
    a0.set(r, n);
  }, [n]), r;
}
function Vw(n) {
  return n;
}
function Uw(n, i) {
  i === void 0 && (i = Vw);
  var r = [], a = !1, s = {
    read: function() {
      if (a)
        throw new Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
      return r.length ? r[r.length - 1] : n;
    },
    useMedium: function(f) {
      var d = i(f, a);
      return r.push(d), function() {
        r = r.filter(function(g) {
          return g !== d;
        });
      };
    },
    assignSyncMedium: function(f) {
      for (a = !0; r.length; ) {
        var d = r;
        r = [], d.forEach(f);
      }
      r = {
        push: function(g) {
          return f(g);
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
        var g = r;
        r = [], g.forEach(f), d = r;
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
function $w(n) {
  n === void 0 && (n = {});
  var i = Uw(null);
  return i.options = Un({ async: !0, ssr: !1 }, n), i;
}
var hS = function(n) {
  var i = n.sideCar, r = vS(n, ["sideCar"]);
  if (!i)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var a = i.read();
  if (!a)
    throw new Error("Sidecar medium not found");
  return v.createElement(a, Un({}, r));
};
hS.isSideCarExport = !0;
function Bw(n, i) {
  return n.useMedium(i), hS;
}
var yS = $w(), Md = function() {
}, fs = v.forwardRef(function(n, i) {
  var r = v.useRef(null), a = v.useState({
    onScrollCapture: Md,
    onWheelCapture: Md,
    onTouchMoveCapture: Md
  }), s = a[0], f = a[1], d = n.forwardProps, g = n.children, m = n.className, y = n.removeScrollBar, x = n.enabled, h = n.shards, S = n.sideCar, C = n.noRelative, _ = n.noIsolation, R = n.inert, w = n.allowPinchZoom, O = n.as, B = O === void 0 ? "div" : O, L = n.gapMode, M = vS(n, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), z = S, $ = Lw([r, i]), V = Un(Un({}, M), s);
  return v.createElement(
    v.Fragment,
    null,
    x && v.createElement(z, { sideCar: yS, removeScrollBar: y, shards: h, noRelative: C, noIsolation: _, inert: R, setCallbacks: f, allowPinchZoom: !!w, lockRef: r, gapMode: L }),
    d ? v.cloneElement(v.Children.only(g), Un(Un({}, V), { ref: $ })) : v.createElement(B, Un({}, V, { className: m, ref: $ }), g)
  );
});
fs.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
fs.classNames = {
  fullWidth: Ku,
  zeroRight: Qu
};
var Pw = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function Gw() {
  if (!document)
    return null;
  var n = document.createElement("style");
  n.type = "text/css";
  var i = Pw();
  return i && n.setAttribute("nonce", i), n;
}
function Iw(n, i) {
  n.styleSheet ? n.styleSheet.cssText = i : n.appendChild(document.createTextNode(i));
}
function qw(n) {
  var i = document.head || document.getElementsByTagName("head")[0];
  i.appendChild(n);
}
var Fw = function() {
  var n = 0, i = null;
  return {
    add: function(r) {
      n == 0 && (i = Gw()) && (Iw(i, r), qw(i)), n++;
    },
    remove: function() {
      n--, !n && i && (i.parentNode && i.parentNode.removeChild(i), i = null);
    }
  };
}, Yw = function() {
  var n = Fw();
  return function(i, r) {
    v.useEffect(function() {
      return n.add(i), function() {
        n.remove();
      };
    }, [i && r]);
  };
}, SS = function() {
  var n = Yw(), i = function(r) {
    var a = r.styles, s = r.dynamic;
    return n(a, s), null;
  };
  return i;
}, Xw = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, zd = function(n) {
  return parseInt(n || "", 10) || 0;
}, Zw = function(n) {
  var i = window.getComputedStyle(document.body), r = i[n === "padding" ? "paddingLeft" : "marginLeft"], a = i[n === "padding" ? "paddingTop" : "marginTop"], s = i[n === "padding" ? "paddingRight" : "marginRight"];
  return [zd(r), zd(a), zd(s)];
}, Qw = function(n) {
  if (n === void 0 && (n = "margin"), typeof window > "u")
    return Xw;
  var i = Zw(n), r = document.documentElement.clientWidth, a = window.innerWidth;
  return {
    left: i[0],
    top: i[1],
    right: i[2],
    gap: Math.max(0, a - r + i[2] - i[0])
  };
}, Kw = SS(), Yo = "data-scroll-locked", kw = function(n, i, r, a) {
  var s = n.left, f = n.top, d = n.right, g = n.gap;
  return r === void 0 && (r = "margin"), `
  .`.concat(Mw, ` {
   overflow: hidden `).concat(a, `;
   padding-right: `).concat(g, "px ").concat(a, `;
  }
  body[`).concat(Yo, `] {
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
    margin-right: `).concat(g, "px ").concat(a, `;
    `),
    r === "padding" && "padding-right: ".concat(g, "px ").concat(a, ";")
  ].filter(Boolean).join(""), `
  }
  
  .`).concat(Qu, ` {
    right: `).concat(g, "px ").concat(a, `;
  }
  
  .`).concat(Ku, ` {
    margin-right: `).concat(g, "px ").concat(a, `;
  }
  
  .`).concat(Qu, " .").concat(Qu, ` {
    right: 0 `).concat(a, `;
  }
  
  .`).concat(Ku, " .").concat(Ku, ` {
    margin-right: 0 `).concat(a, `;
  }
  
  body[`).concat(Yo, `] {
    `).concat(zw, ": ").concat(g, `px;
  }
`);
}, u0 = function() {
  var n = parseInt(document.body.getAttribute(Yo) || "0", 10);
  return isFinite(n) ? n : 0;
}, Jw = function() {
  v.useEffect(function() {
    return document.body.setAttribute(Yo, (u0() + 1).toString()), function() {
      var n = u0() - 1;
      n <= 0 ? document.body.removeAttribute(Yo) : document.body.setAttribute(Yo, n.toString());
    };
  }, []);
}, Ww = function(n) {
  var i = n.noRelative, r = n.noImportant, a = n.gapMode, s = a === void 0 ? "margin" : a;
  Jw();
  var f = v.useMemo(function() {
    return Qw(s);
  }, [s]);
  return v.createElement(Kw, { styles: kw(f, !i, s, r ? "" : "!important") });
}, Wd = !1;
if (typeof window < "u")
  try {
    var Bu = Object.defineProperty({}, "passive", {
      get: function() {
        return Wd = !0, !0;
      }
    });
    window.addEventListener("test", Bu, Bu), window.removeEventListener("test", Bu, Bu);
  } catch {
    Wd = !1;
  }
var Go = Wd ? { passive: !1 } : !1, eT = function(n) {
  return n.tagName === "TEXTAREA";
}, xS = function(n, i) {
  if (!(n instanceof Element))
    return !1;
  var r = window.getComputedStyle(n);
  return (
    // not-not-scrollable
    r[i] !== "hidden" && // contains scroll inside self
    !(r.overflowY === r.overflowX && !eT(n) && r[i] === "visible")
  );
}, tT = function(n) {
  return xS(n, "overflowY");
}, nT = function(n) {
  return xS(n, "overflowX");
}, s0 = function(n, i) {
  var r = i.ownerDocument, a = i;
  do {
    typeof ShadowRoot < "u" && a instanceof ShadowRoot && (a = a.host);
    var s = bS(n, a);
    if (s) {
      var f = CS(n, a), d = f[1], g = f[2];
      if (d > g)
        return !0;
    }
    a = a.parentNode;
  } while (a && a !== r.body);
  return !1;
}, lT = function(n) {
  var i = n.scrollTop, r = n.scrollHeight, a = n.clientHeight;
  return [
    i,
    r,
    a
  ];
}, iT = function(n) {
  var i = n.scrollLeft, r = n.scrollWidth, a = n.clientWidth;
  return [
    i,
    r,
    a
  ];
}, bS = function(n, i) {
  return n === "v" ? tT(i) : nT(i);
}, CS = function(n, i) {
  return n === "v" ? lT(i) : iT(i);
}, oT = function(n, i) {
  return n === "h" && i === "rtl" ? -1 : 1;
}, rT = function(n, i, r, a, s) {
  var f = oT(n, window.getComputedStyle(i).direction), d = f * a, g = r.target, m = i.contains(g), y = !1, x = d > 0, h = 0, S = 0;
  do {
    if (!g)
      break;
    var C = CS(n, g), _ = C[0], R = C[1], w = C[2], O = R - w - f * _;
    (_ || O) && bS(n, g) && (h += O, S += _);
    var B = g.parentNode;
    g = B && B.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? B.host : B;
  } while (
    // portaled content
    !m && g !== document.body || // self content
    m && (i.contains(g) || i === g)
  );
  return (x && Math.abs(h) < 1 || !x && Math.abs(S) < 1) && (y = !0), y;
}, Pu = function(n) {
  return "changedTouches" in n ? [n.changedTouches[0].clientX, n.changedTouches[0].clientY] : [0, 0];
}, c0 = function(n) {
  return [n.deltaX, n.deltaY];
}, f0 = function(n) {
  return n && "current" in n ? n.current : n;
}, aT = function(n, i) {
  return n[0] === i[0] && n[1] === i[1];
}, uT = function(n) {
  return `
  .block-interactivity-`.concat(n, ` {pointer-events: none;}
  .allow-interactivity-`).concat(n, ` {pointer-events: all;}
`);
}, sT = 0, Io = [];
function cT(n) {
  var i = v.useRef([]), r = v.useRef([0, 0]), a = v.useRef(), s = v.useState(sT++)[0], f = v.useState(SS)[0], d = v.useRef(n);
  v.useEffect(function() {
    d.current = n;
  }, [n]), v.useEffect(function() {
    if (n.inert) {
      document.body.classList.add("block-interactivity-".concat(s));
      var R = Nw([n.lockRef.current], (n.shards || []).map(f0), !0).filter(Boolean);
      return R.forEach(function(w) {
        return w.classList.add("allow-interactivity-".concat(s));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(s)), R.forEach(function(w) {
          return w.classList.remove("allow-interactivity-".concat(s));
        });
      };
    }
  }, [n.inert, n.lockRef.current, n.shards]);
  var g = v.useCallback(function(R, w) {
    if ("touches" in R && R.touches.length === 2 || R.type === "wheel" && R.ctrlKey)
      return !d.current.allowPinchZoom;
    var O = Pu(R), B = r.current, L = "deltaX" in R ? R.deltaX : B[0] - O[0], M = "deltaY" in R ? R.deltaY : B[1] - O[1], z, $ = R.target, V = Math.abs(L) > Math.abs(M) ? "h" : "v";
    if ("touches" in R && V === "h" && $.type === "range")
      return !1;
    var F = window.getSelection(), K = F && F.anchorNode, W = K ? K === $ || K.contains($) : !1;
    if (W)
      return !1;
    var se = s0(V, $);
    if (!se)
      return !0;
    if (se ? z = V : (z = V === "v" ? "h" : "v", se = s0(V, $)), !se)
      return !1;
    if (!a.current && "changedTouches" in R && (L || M) && (a.current = z), !z)
      return !0;
    var oe = a.current || z;
    return rT(oe, w, R, oe === "h" ? L : M);
  }, []), m = v.useCallback(function(R) {
    var w = R;
    if (!(!Io.length || Io[Io.length - 1] !== f)) {
      var O = "deltaY" in w ? c0(w) : Pu(w), B = i.current.filter(function(z) {
        return z.name === w.type && (z.target === w.target || w.target === z.shadowParent) && aT(z.delta, O);
      })[0];
      if (B && B.should) {
        w.cancelable && w.preventDefault();
        return;
      }
      if (!B) {
        var L = (d.current.shards || []).map(f0).filter(Boolean).filter(function(z) {
          return z.contains(w.target);
        }), M = L.length > 0 ? g(w, L[0]) : !d.current.noIsolation;
        M && w.cancelable && w.preventDefault();
      }
    }
  }, []), y = v.useCallback(function(R, w, O, B) {
    var L = { name: R, delta: w, target: O, should: B, shadowParent: fT(O) };
    i.current.push(L), setTimeout(function() {
      i.current = i.current.filter(function(M) {
        return M !== L;
      });
    }, 1);
  }, []), x = v.useCallback(function(R) {
    r.current = Pu(R), a.current = void 0;
  }, []), h = v.useCallback(function(R) {
    y(R.type, c0(R), R.target, g(R, n.lockRef.current));
  }, []), S = v.useCallback(function(R) {
    y(R.type, Pu(R), R.target, g(R, n.lockRef.current));
  }, []);
  v.useEffect(function() {
    return Io.push(f), n.setCallbacks({
      onScrollCapture: h,
      onWheelCapture: h,
      onTouchMoveCapture: S
    }), document.addEventListener("wheel", m, Go), document.addEventListener("touchmove", m, Go), document.addEventListener("touchstart", x, Go), function() {
      Io = Io.filter(function(R) {
        return R !== f;
      }), document.removeEventListener("wheel", m, Go), document.removeEventListener("touchmove", m, Go), document.removeEventListener("touchstart", x, Go);
    };
  }, []);
  var C = n.removeScrollBar, _ = n.inert;
  return v.createElement(
    v.Fragment,
    null,
    _ ? v.createElement(f, { styles: uT(s) }) : null,
    C ? v.createElement(Ww, { noRelative: n.noRelative, gapMode: n.gapMode }) : null
  );
}
function fT(n) {
  for (var i = null; n !== null; )
    n instanceof ShadowRoot && (i = n.host, n = n.host), n = n.parentNode;
  return i;
}
const dT = Bw(yS, cT);
var ds = v.forwardRef(function(n, i) {
  return v.createElement(fs, Un({}, n, { ref: i, sideCar: dT }));
});
ds.classNames = fs.classNames;
var gT = function(n) {
  if (typeof document > "u")
    return null;
  var i = Array.isArray(n) ? n[0] : n;
  return i.ownerDocument.body;
}, qo = /* @__PURE__ */ new WeakMap(), Gu = /* @__PURE__ */ new WeakMap(), Iu = {}, jd = 0, ES = function(n) {
  return n && (n.host || ES(n.parentNode));
}, pT = function(n, i) {
  return i.map(function(r) {
    if (n.contains(r))
      return r;
    var a = ES(r);
    return a && n.contains(a) ? a : (console.error("aria-hidden", r, "in not contained inside", n, ". Doing nothing"), null);
  }).filter(function(r) {
    return !!r;
  });
}, mT = function(n, i, r, a) {
  var s = pT(i, Array.isArray(n) ? n : [n]);
  Iu[r] || (Iu[r] = /* @__PURE__ */ new WeakMap());
  var f = Iu[r], d = [], g = /* @__PURE__ */ new Set(), m = new Set(s), y = function(h) {
    !h || g.has(h) || (g.add(h), y(h.parentNode));
  };
  s.forEach(y);
  var x = function(h) {
    !h || m.has(h) || Array.prototype.forEach.call(h.children, function(S) {
      if (g.has(S))
        x(S);
      else
        try {
          var C = S.getAttribute(a), _ = C !== null && C !== "false", R = (qo.get(S) || 0) + 1, w = (f.get(S) || 0) + 1;
          qo.set(S, R), f.set(S, w), d.push(S), R === 1 && _ && Gu.set(S, !0), w === 1 && S.setAttribute(r, "true"), _ || S.setAttribute(a, "true");
        } catch (O) {
          console.error("aria-hidden: cannot operate on ", S, O);
        }
    });
  };
  return x(i), g.clear(), jd++, function() {
    d.forEach(function(h) {
      var S = qo.get(h) - 1, C = f.get(h) - 1;
      qo.set(h, S), f.set(h, C), S || (Gu.has(h) || h.removeAttribute(a), Gu.delete(h)), C || h.removeAttribute(r);
    }), jd--, jd || (qo = /* @__PURE__ */ new WeakMap(), qo = /* @__PURE__ */ new WeakMap(), Gu = /* @__PURE__ */ new WeakMap(), Iu = {});
  };
}, vT = function(n, i, r) {
  r === void 0 && (r = "data-aria-hidden");
  var a = Array.from(Array.isArray(n) ? n : [n]), s = gT(n);
  return s ? (a.push.apply(a, Array.from(s.querySelectorAll("[aria-live], script"))), mT(a, s, r, "aria-hidden")) : function() {
    return null;
  };
}, Ag = "Dialog", [_S, RS] = rS(Ag), [hT, _n] = _S(Ag), wS = (n) => {
  const {
    __scopeDialog: i,
    children: r,
    open: a,
    defaultOpen: s,
    onOpenChange: f,
    modal: d = !0
  } = n, g = v.useRef(null), m = v.useRef(null), [y = !1, x] = ew({
    prop: a,
    defaultProp: s,
    onChange: f
  });
  return /* @__PURE__ */ E.jsx(
    hT,
    {
      scope: i,
      triggerRef: g,
      contentRef: m,
      contentId: Td(),
      titleId: Td(),
      descriptionId: Td(),
      open: y,
      onOpenChange: x,
      onOpenToggle: v.useCallback(() => x((h) => !h), [x]),
      modal: d,
      children: r
    }
  );
};
wS.displayName = Ag;
var TS = "DialogTrigger", OS = v.forwardRef(
  (n, i) => {
    const { __scopeDialog: r, ...a } = n, s = _n(TS, r), f = El(i, s.triggerRef);
    return /* @__PURE__ */ E.jsx(
      _l.button,
      {
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": s.open,
        "aria-controls": s.contentId,
        "data-state": Mg(s.open),
        ...a,
        ref: f,
        onClick: hl(n.onClick, s.onOpenToggle)
      }
    );
  }
);
OS.displayName = TS;
var Dg = "DialogPortal", [yT, AS] = _S(Dg, {
  forceMount: void 0
}), DS = (n) => {
  const { __scopeDialog: i, forceMount: r, children: a, container: s } = n, f = _n(Dg, i);
  return /* @__PURE__ */ E.jsx(yT, { scope: i, forceMount: r, children: v.Children.map(a, (d) => /* @__PURE__ */ E.jsx(cs, { present: r || f.open, children: /* @__PURE__ */ E.jsx(mS, { asChild: !0, container: s, children: d }) })) });
};
DS.displayName = Dg;
var ns = "DialogOverlay", NS = v.forwardRef(
  (n, i) => {
    const r = AS(ns, n.__scopeDialog), { forceMount: a = r.forceMount, ...s } = n, f = _n(ns, n.__scopeDialog);
    return f.modal ? /* @__PURE__ */ E.jsx(cs, { present: a || f.open, children: /* @__PURE__ */ E.jsx(xT, { ...s, ref: i }) }) : null;
  }
);
NS.displayName = ns;
var ST = /* @__PURE__ */ uS("DialogOverlay.RemoveScroll"), xT = v.forwardRef(
  (n, i) => {
    const { __scopeDialog: r, ...a } = n, s = _n(ns, r);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside `RemoveScroll`
      // ie. when `Overlay` and `Content` are siblings
      /* @__PURE__ */ E.jsx(ds, { as: ST, allowPinchZoom: !0, shards: [s.contentRef], children: /* @__PURE__ */ E.jsx(
        _l.div,
        {
          "data-state": Mg(s.open),
          ...a,
          ref: i,
          style: { pointerEvents: "auto", ...a.style }
        }
      ) })
    );
  }
), qi = "DialogContent", MS = v.forwardRef(
  (n, i) => {
    const r = AS(qi, n.__scopeDialog), { forceMount: a = r.forceMount, ...s } = n, f = _n(qi, n.__scopeDialog);
    return /* @__PURE__ */ E.jsx(cs, { present: a || f.open, children: f.modal ? /* @__PURE__ */ E.jsx(bT, { ...s, ref: i }) : /* @__PURE__ */ E.jsx(CT, { ...s, ref: i }) });
  }
);
MS.displayName = qi;
var bT = v.forwardRef(
  (n, i) => {
    const r = _n(qi, n.__scopeDialog), a = v.useRef(null), s = El(i, r.contentRef, a);
    return v.useEffect(() => {
      const f = a.current;
      if (f) return vT(f);
    }, []), /* @__PURE__ */ E.jsx(
      zS,
      {
        ...n,
        ref: s,
        trapFocus: r.open,
        disableOutsidePointerEvents: !0,
        onCloseAutoFocus: hl(n.onCloseAutoFocus, (f) => {
          var d;
          f.preventDefault(), (d = r.triggerRef.current) == null || d.focus();
        }),
        onPointerDownOutside: hl(n.onPointerDownOutside, (f) => {
          const d = f.detail.originalEvent, g = d.button === 0 && d.ctrlKey === !0;
          (d.button === 2 || g) && f.preventDefault();
        }),
        onFocusOutside: hl(
          n.onFocusOutside,
          (f) => f.preventDefault()
        )
      }
    );
  }
), CT = v.forwardRef(
  (n, i) => {
    const r = _n(qi, n.__scopeDialog), a = v.useRef(!1), s = v.useRef(!1);
    return /* @__PURE__ */ E.jsx(
      zS,
      {
        ...n,
        ref: i,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (f) => {
          var d, g;
          (d = n.onCloseAutoFocus) == null || d.call(n, f), f.defaultPrevented || (a.current || (g = r.triggerRef.current) == null || g.focus(), f.preventDefault()), a.current = !1, s.current = !1;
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
), zS = v.forwardRef(
  (n, i) => {
    const { __scopeDialog: r, trapFocus: a, onOpenAutoFocus: s, onCloseAutoFocus: f, ...d } = n, g = _n(qi, r), m = v.useRef(null), y = El(i, m);
    return Dw(), /* @__PURE__ */ E.jsxs(E.Fragment, { children: [
      /* @__PURE__ */ E.jsx(
        gS,
        {
          asChild: !0,
          loop: !0,
          trapped: a,
          onMountAutoFocus: s,
          onUnmountAutoFocus: f,
          children: /* @__PURE__ */ E.jsx(
            fS,
            {
              role: "dialog",
              id: g.contentId,
              "aria-describedby": g.descriptionId,
              "aria-labelledby": g.titleId,
              "data-state": Mg(g.open),
              ...d,
              ref: y,
              onDismiss: () => g.onOpenChange(!1)
            }
          )
        }
      ),
      /* @__PURE__ */ E.jsxs(E.Fragment, { children: [
        /* @__PURE__ */ E.jsx(_T, { titleId: g.titleId }),
        /* @__PURE__ */ E.jsx(wT, { contentRef: m, descriptionId: g.descriptionId })
      ] })
    ] });
  }
), Ng = "DialogTitle", jS = v.forwardRef(
  (n, i) => {
    const { __scopeDialog: r, ...a } = n, s = _n(Ng, r);
    return /* @__PURE__ */ E.jsx(_l.h2, { id: s.titleId, ...a, ref: i });
  }
);
jS.displayName = Ng;
var HS = "DialogDescription", LS = v.forwardRef(
  (n, i) => {
    const { __scopeDialog: r, ...a } = n, s = _n(HS, r);
    return /* @__PURE__ */ E.jsx(_l.p, { id: s.descriptionId, ...a, ref: i });
  }
);
LS.displayName = HS;
var VS = "DialogClose", US = v.forwardRef(
  (n, i) => {
    const { __scopeDialog: r, ...a } = n, s = _n(VS, r);
    return /* @__PURE__ */ E.jsx(
      _l.button,
      {
        type: "button",
        ...a,
        ref: i,
        onClick: hl(n.onClick, () => s.onOpenChange(!1))
      }
    );
  }
);
US.displayName = VS;
function Mg(n) {
  return n ? "open" : "closed";
}
var $S = "DialogTitleWarning", [ET, BS] = KR($S, {
  contentName: qi,
  titleName: Ng,
  docsSlug: "dialog"
}), _T = ({ titleId: n }) => {
  const i = BS($S), r = `\`${i.contentName}\` requires a \`${i.titleName}\` for the component to be accessible for screen reader users.

If you want to hide the \`${i.titleName}\`, you can wrap it with our VisuallyHidden component.

For more information, see https://radix-ui.com/primitives/docs/components/${i.docsSlug}`;
  return v.useEffect(() => {
    n && (document.getElementById(n) || console.error(r));
  }, [r, n]), null;
}, RT = "DialogDescriptionWarning", wT = ({ contentRef: n, descriptionId: i }) => {
  const a = `Warning: Missing \`Description\` or \`aria-describedby={undefined}\` for {${BS(RT).contentName}}.`;
  return v.useEffect(() => {
    var f;
    const s = (f = n.current) == null ? void 0 : f.getAttribute("aria-describedby");
    i && s && (document.getElementById(i) || console.warn(a));
  }, [a, n, i]), null;
}, TT = wS, OT = OS, AT = DS, DT = NS, NT = MS, MT = jS, zT = LS, PS = US, GS = "AlertDialog", [jT] = rS(GS, [
  RS
]), Rl = RS(), IS = (n) => {
  const { __scopeAlertDialog: i, ...r } = n, a = Rl(i);
  return /* @__PURE__ */ E.jsx(TT, { ...a, ...r, modal: !0 });
};
IS.displayName = GS;
var HT = "AlertDialogTrigger", LT = v.forwardRef(
  (n, i) => {
    const { __scopeAlertDialog: r, ...a } = n, s = Rl(r);
    return /* @__PURE__ */ E.jsx(OT, { ...s, ...a, ref: i });
  }
);
LT.displayName = HT;
var VT = "AlertDialogPortal", qS = (n) => {
  const { __scopeAlertDialog: i, ...r } = n, a = Rl(i);
  return /* @__PURE__ */ E.jsx(AT, { ...a, ...r });
};
qS.displayName = VT;
var UT = "AlertDialogOverlay", FS = v.forwardRef(
  (n, i) => {
    const { __scopeAlertDialog: r, ...a } = n, s = Rl(r);
    return /* @__PURE__ */ E.jsx(DT, { ...s, ...a, ref: i });
  }
);
FS.displayName = UT;
var Xo = "AlertDialogContent", [$T, BT] = jT(Xo), PT = /* @__PURE__ */ iw("AlertDialogContent"), YS = v.forwardRef(
  (n, i) => {
    const { __scopeAlertDialog: r, children: a, ...s } = n, f = Rl(r), d = v.useRef(null), g = El(i, d), m = v.useRef(null);
    return /* @__PURE__ */ E.jsx(
      ET,
      {
        contentName: Xo,
        titleName: XS,
        docsSlug: "alert-dialog",
        children: /* @__PURE__ */ E.jsx($T, { scope: r, cancelRef: m, children: /* @__PURE__ */ E.jsxs(
          NT,
          {
            role: "alertdialog",
            ...f,
            ...s,
            ref: g,
            onOpenAutoFocus: hl(s.onOpenAutoFocus, (y) => {
              var x;
              y.preventDefault(), (x = m.current) == null || x.focus({ preventScroll: !0 });
            }),
            onPointerDownOutside: (y) => y.preventDefault(),
            onInteractOutside: (y) => y.preventDefault(),
            children: [
              /* @__PURE__ */ E.jsx(PT, { children: a }),
              /* @__PURE__ */ E.jsx(qT, { contentRef: d })
            ]
          }
        ) })
      }
    );
  }
);
YS.displayName = Xo;
var XS = "AlertDialogTitle", ZS = v.forwardRef(
  (n, i) => {
    const { __scopeAlertDialog: r, ...a } = n, s = Rl(r);
    return /* @__PURE__ */ E.jsx(MT, { ...s, ...a, ref: i });
  }
);
ZS.displayName = XS;
var QS = "AlertDialogDescription", KS = v.forwardRef((n, i) => {
  const { __scopeAlertDialog: r, ...a } = n, s = Rl(r);
  return /* @__PURE__ */ E.jsx(zT, { ...s, ...a, ref: i });
});
KS.displayName = QS;
var GT = "AlertDialogAction", IT = v.forwardRef(
  (n, i) => {
    const { __scopeAlertDialog: r, ...a } = n, s = Rl(r);
    return /* @__PURE__ */ E.jsx(PS, { ...s, ...a, ref: i });
  }
);
IT.displayName = GT;
var kS = "AlertDialogCancel", JS = v.forwardRef(
  (n, i) => {
    const { __scopeAlertDialog: r, ...a } = n, { cancelRef: s } = BT(kS, r), f = Rl(r), d = El(i, s);
    return /* @__PURE__ */ E.jsx(PS, { ...f, ...a, ref: d });
  }
);
JS.displayName = kS;
var qT = ({ contentRef: n }) => {
  const i = `\`${Xo}\` requires a description for the component to be accessible for screen reader users.

You can add a description to the \`${Xo}\` by passing a \`${QS}\` component as a child, which also benefits sighted users by adding visible context to the dialog.

Alternatively, you can use your own component as a description by assigning it an \`id\` and passing the same value to the \`aria-describedby\` prop in \`${Xo}\`. If the description is confusing or duplicative for sighted users, you can use the \`@radix-ui/react-visually-hidden\` primitive as a wrapper around your description component.

For more information, see https://radix-ui.com/primitives/docs/components/alert-dialog`;
  return v.useEffect(() => {
    var a;
    document.getElementById(
      (a = n.current) == null ? void 0 : a.getAttribute("aria-describedby")
    ) || console.warn(i);
  }, [i, n]), null;
}, FT = IS, YT = qS, XT = FS, ZT = YS, QT = JS, KT = ZS, kT = KS, WS = !!(typeof window < "u" && window.document && window.document.createElement), JT = Object.defineProperty, Wo = (n, i) => JT(n, "name", { value: i, configurable: !0 });
function ke(n, i, { checkForDefaultPrevented: r = !0 } = {}) {
  return /* @__PURE__ */ Wo(function(s) {
    if (n == null || n(s), r === !1 || !s || !s.defaultPrevented)
      return i == null ? void 0 : i(s);
  }, "handleEvent");
}
Wo(ke, "composeEventHandlers");
function WT(n) {
  var i;
  if (!WS)
    throw new Error("Cannot access window outside of the DOM");
  return ((i = n == null ? void 0 : n.ownerDocument) == null ? void 0 : i.defaultView) ?? window;
}
Wo(WT, "getOwnerWindow");
function eg(n) {
  if (!WS)
    throw new Error("Cannot access document outside of the DOM");
  return (n == null ? void 0 : n.ownerDocument) ?? document;
}
Wo(eg, "getOwnerDocument");
function ex(n, i = !1) {
  const { activeElement: r } = eg(n);
  if (!(r != null && r.nodeName))
    return null;
  if (tx(r) && r.contentDocument)
    return ex(r.contentDocument.body, i);
  if (i) {
    const a = r.getAttribute("aria-activedescendant");
    if (a) {
      const s = eg(r).getElementById(a);
      if (s)
        return s;
    }
  }
  return r;
}
Wo(ex, "getActiveElement");
function tx(n) {
  return n.tagName === "IFRAME";
}
Wo(tx, "isFrame");
var eO = Object.defineProperty, zg = (n, i) => eO(n, "name", { value: i, configurable: !0 });
function tg(n, i) {
  if (typeof n == "function")
    return n(i);
  n != null && (n.current = i);
}
zg(tg, "setRef");
function nx(...n) {
  return (i) => {
    let r = !1;
    const a = n.map((s) => {
      const f = tg(s, i);
      return !r && typeof f == "function" && (r = !0), f;
    });
    if (r)
      return () => {
        for (let s = 0; s < a.length; s++) {
          const f = a[s];
          typeof f == "function" ? f() : tg(n[s], null);
        }
      };
  };
}
zg(nx, "composeRefs");
function gs(...n) {
  return v.useCallback(nx(...n), n);
}
zg(gs, "useComposedRefs");
var tO = Object.defineProperty, sn = (n, i) => tO(n, "name", { value: i, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function nO(n, i) {
  const r = v.createContext(i);
  r.displayName = n + "Context";
  const a = /* @__PURE__ */ sn((f) => {
    const { children: d, ...g } = f, m = v.useMemo(() => g, Object.values(g));
    return /* @__PURE__ */ E.jsx(r.Provider, { value: m, children: d });
  }, "Provider");
  a.displayName = n + "Provider";
  function s(f, d = {}) {
    const { optional: g = !1 } = d, m = v.useContext(r);
    if (m) return m;
    if (i !== void 0) return i;
    if (!g)
      throw new Error(`\`${f}\` must be used within \`${n}\``);
  }
  return sn(s, "useContext"), [a, s];
}
sn(nO, "createContext");
// @__NO_SIDE_EFFECTS__
function lx(n, i = []) {
  let r = [];
  function a(f, d) {
    const g = v.createContext(d);
    g.displayName = f + "Context";
    const m = r.length;
    r = [...r, d];
    const y = /* @__PURE__ */ sn((h) => {
      var O;
      const { scope: S, children: C, ..._ } = h, R = ((O = S == null ? void 0 : S[n]) == null ? void 0 : O[m]) || g, w = v.useMemo(() => _, Object.values(_));
      return /* @__PURE__ */ E.jsx(R.Provider, { value: w, children: C });
    }, "Provider");
    y.displayName = f + "Provider";
    function x(h, S, C = {}) {
      var O;
      const { optional: _ = !1 } = C, R = ((O = S == null ? void 0 : S[n]) == null ? void 0 : O[m]) || g, w = v.useContext(R);
      if (w) return w;
      if (d !== void 0) return d;
      if (!_)
        throw new Error(`\`${h}\` must be used within \`${f}\``);
    }
    return sn(x, "useContext"), [y, x];
  }
  sn(a, "createContext");
  const s = /* @__PURE__ */ sn(() => {
    const f = r.map((d) => v.createContext(d));
    return /* @__PURE__ */ sn(function(g) {
      const m = (g == null ? void 0 : g[n]) || f;
      return v.useMemo(
        () => ({ [`__scope${n}`]: { ...g, [n]: m } }),
        [g, m]
      );
    }, "useScope");
  }, "createScope");
  return s.scopeName = n, [a, ix(s, ...i)];
}
sn(lx, "createContextScope");
function ix(...n) {
  const i = n[0];
  if (n.length === 1) return i;
  const r = /* @__PURE__ */ sn(() => {
    const a = n.map((s) => ({
      useScope: s(),
      scopeName: s.scopeName
    }));
    return /* @__PURE__ */ sn(function(f) {
      const d = a.reduce((g, { useScope: m, scopeName: y }) => {
        const h = m(f)[`__scope${y}`];
        return { ...g, ...h };
      }, {});
      return v.useMemo(() => ({ [`__scope${i.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = i.scopeName, r;
}
sn(ix, "composeContextScopes");
var et = globalThis != null && globalThis.document ? v.useLayoutEffect : () => {
}, lO = Object.defineProperty, iO = (n, i) => lO(n, "name", { value: i, configurable: !0 }), oO = Lt[" useId ".trim().toString()] || (() => {
}), rO = 0;
function ko(n) {
  const [i, r] = v.useState(oO());
  return et(() => {
    n || r((a) => a ?? String(rO++));
  }, [n]), n || (i ? `radix-${i}` : "");
}
iO(ko, "useId");
var aO = Object.defineProperty, uO = (n, i) => aO(n, "name", { value: i, configurable: !0 }), d0 = Lt[" useEffectEvent ".trim().toString()], g0 = Lt[" useInsertionEffect ".trim().toString()];
function ox(n) {
  if (typeof d0 == "function")
    return d0(n);
  const i = v.useRef(() => {
    throw new Error("Cannot call an event handler while rendering.");
  });
  return typeof g0 == "function" ? g0(() => {
    i.current = n;
  }) : et(() => {
    i.current = n;
  }), v.useMemo(() => ((...r) => {
    var a;
    return (a = i.current) == null ? void 0 : a.call(i, ...r);
  }), []);
}
uO(ox, "useEffectEvent");
var sO = Object.defineProperty, oa = (n, i) => sO(n, "name", { value: i, configurable: !0 }), cO = Lt[" useInsertionEffect ".trim().toString()] || et;
function ls({
  prop: n,
  defaultProp: i,
  onChange: r = /* @__PURE__ */ oa(() => {
  }, "onChange"),
  caller: a
}) {
  const [s, f, d] = rx({
    defaultProp: i,
    onChange: r
  }), g = n !== void 0, m = g ? n : s, y = v.useCallback(
    (x) => {
      var h;
      if (g) {
        const S = ax(x) ? x(n) : x;
        S !== n && ((h = d.current) == null || h.call(d, S));
      } else
        f(x);
    },
    [g, n, f, d]
  );
  return [m, y];
}
oa(ls, "useControllableState");
function rx({
  defaultProp: n,
  onChange: i
}) {
  const [r, a] = v.useState(n), s = v.useRef(r), f = v.useRef(i);
  return cO(() => {
    f.current = i;
  }, [i]), v.useEffect(() => {
    var d;
    s.current !== r && ((d = f.current) == null || d.call(f, r), s.current = r);
  }, [r, s]), [r, a, f];
}
oa(rx, "useUncontrolledState");
function ax(n) {
  return typeof n == "function";
}
oa(ax, "isFunction");
var p0 = Symbol("RADIX:SYNC_STATE");
function fO(n, i, r, a) {
  const { prop: s, defaultProp: f, onChange: d, caller: g } = i, m = s !== void 0, y = ox(d), x = [{ ...r, state: f }];
  a && x.push(a);
  const [h, S] = v.useReducer(
    (w, O) => {
      if (O.type === p0)
        return { ...w, state: O.state };
      const B = n(w, O);
      return m && !Object.is(B.state, w.state) && y(B.state), B;
    },
    ...x
  ), C = h.state, _ = v.useRef(C);
  v.useEffect(() => {
    _.current !== C && (_.current = C, m || y(C));
  }, [C, _, m]);
  const R = v.useMemo(() => s !== void 0 ? { ...h, state: s } : h, [h, s]);
  return v.useEffect(() => {
    m && !Object.is(s, h.state) && S({ type: p0, state: s });
  }, [s, h.state, m]), [R, S];
}
oa(fO, "useControllableStateReducer");
var dO = Object.defineProperty, jg = (n, i) => dO(n, "name", { value: i, configurable: !0 });
function ng(n, i) {
  if (typeof n == "function")
    return n(i);
  n != null && (n.current = i);
}
jg(ng, "setRef");
function ux(...n) {
  return (i) => {
    let r = !1;
    const a = n.map((s) => {
      const f = ng(s, i);
      return !r && typeof f == "function" && (r = !0), f;
    });
    if (r)
      return () => {
        for (let s = 0; s < a.length; s++) {
          const f = a[s];
          typeof f == "function" ? f() : ng(n[s], null);
        }
      };
  };
}
jg(ux, "composeRefs");
function Hg(...n) {
  return v.useCallback(ux(...n), n);
}
jg(Hg, "useComposedRefs");
var gO = Object.defineProperty, sx = (n, i) => gO(n, "name", { value: i, configurable: !0 });
function pO(n) {
  return !(!n || {}.toString.call(n) !== "[object Function]");
}
sx(pO, "isFunction");
function cx(n) {
  return typeof n == "object" && n !== null && "then" in n;
}
sx(cx, "isPromiseLike");
var mO = Object.defineProperty, fx = (n, i) => mO(n, "name", { value: i, configurable: !0 }), m0 = Lt[" use ".trim().toString()], vO = Symbol.for("react.lazy");
function wl(n) {
  return n != null && typeof n == "object" && "$$typeof" in n && n.$$typeof === vO && "_payload" in n && cx(n._payload);
}
fx(wl, "isLazyComponent");
function gi(n) {
  let i = n;
  for (; wl(i) && typeof m0 == "function"; )
    i = m0(i._payload);
  return i;
}
fx(gi, "useUnwrappedLazy");
var hO = Object.defineProperty, In = (n, i) => hO(n, "name", { value: i, configurable: !0 }), v0 = Lt[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function dx(n) {
  const i = v.forwardRef((r, a) => {
    let { children: s, ...f } = r, d = null, g = !1;
    const m = [];
    s = gi(s), v.Children.forEach(s, (S) => {
      var C;
      if (vx(S)) {
        g = !0;
        const _ = S;
        let R = "child" in _.props ? _.props.child : _.props.children;
        for (; wl(R) && typeof v0 == "function"; )
          R = v0(R._payload);
        d = SO(_, R), m.push((C = d == null ? void 0 : d.props) == null ? void 0 : C.children);
      } else
        m.push(S);
    }), d ? d = v.cloneElement(d, void 0, m) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !g && v.Children.count(s) === 1 && v.isValidElement(s) && (d = s)
    );
    const y = d ? mx(d) : void 0, x = Hg(a, y);
    if (!d) {
      if (s || s === 0)
        throw new Error(
          g ? bO(n) : xO(n)
        );
      return s;
    }
    const h = px(f, d.props ?? {});
    return d.type !== v.Fragment && (h.ref = a ? x : y), v.cloneElement(d, h);
  });
  return i.displayName = `${n}.Slot`, i;
}
In(dx, "createSlot");
var gx = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function yO(n) {
  const i = /* @__PURE__ */ In((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return i.displayName = `${n}.Slottable`, i.__radixId = gx, i;
}
In(yO, "createSlottable");
var SO = /* @__PURE__ */ In((n, i) => "child" in n.props ? v.isValidElement(i) ? v.cloneElement(i, void 0, n.props.children(i.props.children)) : null : v.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function px(n, i) {
  const r = { ...i };
  for (const a in i) {
    const s = n[a], f = i[a];
    /^on[A-Z]/.test(a) ? s && f ? r[a] = (...g) => {
      const m = f(...g);
      return s(...g), m;
    } : s && (r[a] = s) : a === "style" ? r[a] = { ...s, ...f } : a === "className" ? r[a] = [s, f].filter(Boolean).join(" ") : a === "aria-describedby" && (r[a] = hx(f, s));
  }
  return { ...n, ...r };
}
In(px, "mergeProps");
function mx(n) {
  var a, s;
  let i = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? n.ref : (i = (s = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
In(mx, "getElementRef");
function vx(n) {
  return v.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === gx;
}
In(vx, "isSlottable");
function hx(...n) {
  const i = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of String(r).trim().split(/\s+/))
        a && i.add(a);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
In(hx, "concatAriaDescribedby");
var xO = /* @__PURE__ */ In((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), bO = /* @__PURE__ */ In((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), CO = Object.defineProperty, EO = (n, i) => CO(n, "name", { value: i, configurable: !0 }), _O = [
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
], RO = _O.reduce((n, i) => {
  const r = /* @__PURE__ */ dx(`Primitive.${i}`), a = v.forwardRef((s, f) => {
    const { asChild: d, ...g } = s, m = d ? r : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ E.jsx(m, { ...g, ref: f });
  });
  return a.displayName = `Primitive.${i}`, { ...n, [i]: a };
}, {});
function yx(n, i) {
  n && gn.flushSync(() => n.dispatchEvent(i));
}
EO(yx, "dispatchDiscreteCustomEvent");
var wO = Object.defineProperty, TO = (n, i) => wO(n, "name", { value: i, configurable: !0 }), h0 = Lt[" useInsertionEffect ".trim().toString()];
function Bn(n) {
  const i = v.useRef(n);
  return typeof h0 == "function" ? h0(() => {
    i.current = n;
  }) : et(() => {
    i.current = n;
  }), v.useMemo(() => ((...r) => {
    var a;
    return (a = i.current) == null ? void 0 : a.call(i, ...r);
  }), []);
}
TO(Bn, "useCallbackRef");
var OO = Object.defineProperty, at = (n, i) => OO(n, "name", { value: i, configurable: !0 }), lg = "dismissableLayer.update", AO = "dismissableLayer.pointerDownOutside", DO = "dismissableLayer.focusOutside", y0, Sx = v.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set(),
  // Outside elements that belong to a layer's own dismiss affordance (eg, a
  // dialog overlay). Pressing them should dismiss the layer regardless of
  // whether or not they stop propagation.
  //
  // See https://github.com/radix-ui/primitives/issues/3346
  dismissableSurfaces: /* @__PURE__ */ new Set()
}), xx = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ at(function(i, r) {
    const {
      disableOutsidePointerEvents: a = !1,
      deferPointerDownOutside: s = !1,
      onEscapeKeyDown: f,
      onPointerDownOutside: d,
      onFocusOutside: g,
      onInteractOutside: m,
      onDismiss: y,
      ...x
    } = i, h = v.useContext(Sx), [S, C] = v.useState(null), _ = (S == null ? void 0 : S.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, R] = v.useState({}), w = Hg(r, C), O = Array.from(h.layers), [B] = [
      ...h.layersWithOutsidePointerEventsDisabled
    ].slice(-1), L = B ? O.indexOf(B) : -1, M = S ? O.indexOf(S) : -1, z = h.layersWithOutsidePointerEventsDisabled.size > 0 || a, $ = M >= L, V = v.useRef(!1), F = Cx(
      (oe) => {
        d == null || d(oe), m == null || m(oe), oe.defaultPrevented || y == null || y();
      },
      {
        ownerDocument: _,
        deferPointerDownOutside: s,
        isDeferredPointerDownOutsideRef: V,
        dismissableSurfaces: h.dismissableSurfaces,
        shouldHandlePointerDownOutside: v.useCallback(
          (oe) => {
            if (!(oe instanceof Node))
              return !1;
            const Z = [...h.branches].some(
              (le) => le.contains(oe)
            );
            return $ && !Z;
          },
          [h.branches, $]
        )
      }
    ), K = Ex((oe) => {
      if (s && V.current)
        return;
      const Z = oe.target;
      [...h.branches].some((de) => de.contains(Z)) || (g == null || g(oe), m == null || m(oe), oe.defaultPrevented || y == null || y());
    }, _), W = S ? M === O.length - 1 : !1, se = Bn((oe) => {
      oe.key === "Escape" && (oe.isComposing || oe.keyCode === 229 || (f == null || f(oe), !oe.defaultPrevented && y && (oe.preventDefault(), y())));
    });
    return v.useEffect(() => {
      if (W)
        return _.addEventListener("keydown", se, { capture: !0 }), () => _.removeEventListener("keydown", se, { capture: !0 });
    }, [_, W, se]), v.useEffect(() => {
      if (S)
        return a && (h.layersWithOutsidePointerEventsDisabled.size === 0 && (y0 = _.body.style.pointerEvents, _.body.style.pointerEvents = "none"), h.layersWithOutsidePointerEventsDisabled.add(S)), h.layers.add(S), ig(), () => {
          a && (h.layersWithOutsidePointerEventsDisabled.delete(S), h.layersWithOutsidePointerEventsDisabled.size === 0 && (_.body.style.pointerEvents = y0));
        };
    }, [S, _, a, h]), v.useEffect(() => () => {
      S && (h.layers.delete(S), h.layersWithOutsidePointerEventsDisabled.delete(S), ig());
    }, [S, h]), v.useEffect(() => {
      const oe = /* @__PURE__ */ at(() => R({}), "handleUpdate");
      return document.addEventListener(lg, oe), () => document.removeEventListener(lg, oe);
    }, []), /* @__PURE__ */ E.jsx(
      RO.div,
      {
        ...x,
        ref: w,
        style: {
          pointerEvents: z ? $ ? "auto" : "none" : void 0,
          ...i.style
        },
        onFocusCapture: ke(i.onFocusCapture, K.onFocusCapture),
        onBlurCapture: ke(i.onBlurCapture, K.onBlurCapture),
        onPointerDownCapture: ke(
          i.onPointerDownCapture,
          F.onPointerDownCapture
        )
      }
    );
  }, "DismissableLayer")
), S0 = /* @__PURE__ */ at(() => {
}, "NOOP_CLICK_LISTENER_FOR_IOS_SAFARI_TAPS");
function bx() {
  const n = v.useContext(Sx), [i, r] = v.useState(null);
  return v.useEffect(() => {
    if (i)
      return n.dismissableSurfaces.add(i), i.addEventListener("click", S0), () => {
        n.dismissableSurfaces.delete(i), i.removeEventListener("click", S0);
      };
  }, [i, n.dismissableSurfaces]), r;
}
at(bx, "useDismissableLayerSurface");
var NO = /* @__PURE__ */ at(() => !0, "IS_TRUE");
function Cx(n, i) {
  const {
    ownerDocument: r = globalThis == null ? void 0 : globalThis.document,
    deferPointerDownOutside: a = !1,
    isDeferredPointerDownOutsideRef: s,
    dismissableSurfaces: f,
    shouldHandlePointerDownOutside: d = NO
  } = i, g = Bn(n), m = v.useRef(!1), y = v.useRef(!1), x = v.useRef(/* @__PURE__ */ new Map()), h = v.useRef((S) => {
  });
  return v.useEffect(() => {
    let S = !0;
    const C = /* @__PURE__ */ new Set();
    function _() {
      y.current = !1, s.current = !1, x.current.clear();
    }
    at(_, "resetOutsideInteraction");
    function R() {
      return Array.from(x.current.values()).some(Boolean);
    }
    at(R, "isOutsideInteractionIntercepted");
    function w(z) {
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
    at(w, "handleInteractionCapture");
    function O(z) {
      y.current && x.current.set(z.type, !1);
    }
    at(O, "handleInteractionBubble");
    const B = /* @__PURE__ */ at((z) => {
      if (z.target && !m.current) {
        let $ = function() {
          r.removeEventListener("click", h.current);
          const F = R();
          _(), F || Lg(
            AO,
            g,
            V,
            { discrete: !0 }
          );
        };
        if (at($, "handleAndDispatchPointerDownOutsideEvent"), !d(z.target)) {
          r.removeEventListener("click", h.current), _(), m.current = !1;
          return;
        }
        const V = { originalEvent: z };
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
        r.removeEventListener("click", h.current), _();
      m.current = !1;
    }, "handlePointerDown"), L = [
      "pointerup",
      "mousedown",
      "mouseup",
      "touchstart",
      "touchend",
      "click"
    ];
    for (const z of L)
      r.addEventListener(z, w, !0), r.addEventListener(z, O);
    const M = window.setTimeout(() => {
      C.delete(M), r.addEventListener("pointerdown", B);
    }, 0);
    return C.add(M), () => {
      S = !1, _();
      for (const z of C)
        window.clearTimeout(z);
      r.removeEventListener("pointerdown", B), r.removeEventListener("click", h.current);
      for (const z of L)
        r.removeEventListener(z, w, !0), r.removeEventListener(z, O);
    };
  }, [
    r,
    g,
    a,
    s,
    f,
    d
  ]), {
    // ensures we check React component tree (not just DOM tree)
    onPointerDownCapture: /* @__PURE__ */ at(() => m.current = !0, "onPointerDownCapture")
  };
}
at(Cx, "usePointerDownOutside");
function Ex(n, i = globalThis == null ? void 0 : globalThis.document) {
  const r = Bn(n), a = v.useRef(!1);
  return v.useEffect(() => {
    const s = /* @__PURE__ */ at((f) => {
      f.target && !a.current && Lg(DO, r, { originalEvent: f }, {
        discrete: !1
      });
    }, "handleFocus");
    return i.addEventListener("focusin", s), () => i.removeEventListener("focusin", s);
  }, [i, r]), {
    onFocusCapture: /* @__PURE__ */ at(() => a.current = !0, "onFocusCapture"),
    onBlurCapture: /* @__PURE__ */ at(() => a.current = !1, "onBlurCapture")
  };
}
at(Ex, "useFocusOutside");
function ig() {
  const n = new CustomEvent(lg);
  document.dispatchEvent(n);
}
at(ig, "dispatchUpdate");
function Lg(n, i, r, { discrete: a }) {
  const s = r.originalEvent.target, f = new CustomEvent(n, { bubbles: !1, cancelable: !0, detail: r });
  i && s.addEventListener(n, i, { once: !0 }), a ? yx(s, f) : s.dispatchEvent(f);
}
at(Lg, "handleAndDispatchCustomEvent");
var MO = Object.defineProperty, Vg = (n, i) => MO(n, "name", { value: i, configurable: !0 });
function og(n, i) {
  if (typeof n == "function")
    return n(i);
  n != null && (n.current = i);
}
Vg(og, "setRef");
function _x(...n) {
  return (i) => {
    let r = !1;
    const a = n.map((s) => {
      const f = og(s, i);
      return !r && typeof f == "function" && (r = !0), f;
    });
    if (r)
      return () => {
        for (let s = 0; s < a.length; s++) {
          const f = a[s];
          typeof f == "function" ? f() : og(n[s], null);
        }
      };
  };
}
Vg(_x, "composeRefs");
function Ug(...n) {
  return v.useCallback(_x(...n), n);
}
Vg(Ug, "useComposedRefs");
var zO = Object.defineProperty, qn = (n, i) => zO(n, "name", { value: i, configurable: !0 }), x0 = Lt[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function Rx(n) {
  const i = v.forwardRef((r, a) => {
    let { children: s, ...f } = r, d = null, g = !1;
    const m = [];
    s = gi(s), v.Children.forEach(s, (S) => {
      var C;
      if (Ax(S)) {
        g = !0;
        const _ = S;
        let R = "child" in _.props ? _.props.child : _.props.children;
        for (; wl(R) && typeof x0 == "function"; )
          R = x0(R._payload);
        d = HO(_, R), m.push((C = d == null ? void 0 : d.props) == null ? void 0 : C.children);
      } else
        m.push(S);
    }), d ? d = v.cloneElement(d, void 0, m) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !g && v.Children.count(s) === 1 && v.isValidElement(s) && (d = s)
    );
    const y = d ? Ox(d) : void 0, x = Ug(a, y);
    if (!d) {
      if (s || s === 0)
        throw new Error(
          g ? VO(n) : LO(n)
        );
      return s;
    }
    const h = Tx(f, d.props ?? {});
    return d.type !== v.Fragment && (h.ref = a ? x : y), v.cloneElement(d, h);
  });
  return i.displayName = `${n}.Slot`, i;
}
qn(Rx, "createSlot");
var wx = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function jO(n) {
  const i = /* @__PURE__ */ qn((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return i.displayName = `${n}.Slottable`, i.__radixId = wx, i;
}
qn(jO, "createSlottable");
var HO = /* @__PURE__ */ qn((n, i) => "child" in n.props ? v.isValidElement(i) ? v.cloneElement(i, void 0, n.props.children(i.props.children)) : null : v.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function Tx(n, i) {
  const r = { ...i };
  for (const a in i) {
    const s = n[a], f = i[a];
    /^on[A-Z]/.test(a) ? s && f ? r[a] = (...g) => {
      const m = f(...g);
      return s(...g), m;
    } : s && (r[a] = s) : a === "style" ? r[a] = { ...s, ...f } : a === "className" ? r[a] = [s, f].filter(Boolean).join(" ") : a === "aria-describedby" && (r[a] = Dx(f, s));
  }
  return { ...n, ...r };
}
qn(Tx, "mergeProps");
function Ox(n) {
  var a, s;
  let i = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? n.ref : (i = (s = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
qn(Ox, "getElementRef");
function Ax(n) {
  return v.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === wx;
}
qn(Ax, "isSlottable");
function Dx(...n) {
  const i = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of String(r).trim().split(/\s+/))
        a && i.add(a);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
qn(Dx, "concatAriaDescribedby");
var LO = /* @__PURE__ */ qn((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), VO = /* @__PURE__ */ qn((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), UO = Object.defineProperty, $O = (n, i) => UO(n, "name", { value: i, configurable: !0 }), BO = [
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
], PO = BO.reduce((n, i) => {
  const r = /* @__PURE__ */ Rx(`Primitive.${i}`), a = v.forwardRef((s, f) => {
    const { asChild: d, ...g } = s, m = d ? r : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ E.jsx(m, { ...g, ref: f });
  });
  return a.displayName = `Primitive.${i}`, { ...n, [i]: a };
}, {});
function GO(n, i) {
  n && gn.flushSync(() => n.dispatchEvent(i));
}
$O(GO, "dispatchDiscreteCustomEvent");
var IO = Object.defineProperty, ot = (n, i) => IO(n, "name", { value: i, configurable: !0 }), Hd = "focusScope.autoFocusOnMount", Ld = "focusScope.autoFocusOnUnmount", b0 = { bubbles: !1, cancelable: !0 }, Nx = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ ot(function(i, r) {
    const {
      loop: a = !1,
      trapped: s = !1,
      branches: f,
      onMountAutoFocus: d,
      onUnmountAutoFocus: g,
      ...m
    } = i, [y, x] = v.useState(null), h = Bn(d), S = Bn(g), C = v.useRef(null), _ = Ug(r, x), R = v.useRef(f);
    v.useEffect(() => {
      R.current = f;
    });
    const w = v.useCallback(
      (L) => {
        if (!L)
          return !1;
        if (y != null && y.contains(L))
          return !0;
        const M = R.current;
        return M ? M.some((z) => z.contains(L)) : !1;
      },
      [y]
    ), O = v.useRef({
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
      function L(V) {
        if (O.paused || !y)
          return;
        const F = V.target;
        w(F) ? C.current = F : ml(C.current, { select: !0 });
      }
      ot(L, "handleFocusIn");
      function M(V) {
        if (O.paused || !y)
          return;
        const F = V.relatedTarget;
        F !== null && (w(F) || ml(C.current, { select: !0 }));
      }
      ot(M, "handleFocusOut");
      function z(V) {
        if (document.activeElement === document.body && !w(C.current)) {
          for (const K of V)
            if (K.removedNodes.length > 0) {
              ml(y);
              return;
            }
        }
      }
      ot(z, "handleMutations"), document.addEventListener("focusin", L), document.addEventListener("focusout", M);
      const $ = new MutationObserver(z);
      return y && $.observe(y, { childList: !0, subtree: !0 }), () => {
        document.removeEventListener("focusin", L), document.removeEventListener("focusout", M), $.disconnect();
      };
    }, [s, y, O.paused, w]), v.useEffect(() => {
      if (y) {
        C0.add(O);
        const L = document.activeElement;
        if (!y.contains(L)) {
          const z = new CustomEvent(Hd, b0);
          y.addEventListener(Hd, h), y.dispatchEvent(z), z.defaultPrevented || (Hx(Bx($g(y)), { select: !0 }), document.activeElement === L && ml(y));
        }
        return () => {
          y.removeEventListener(Hd, h);
          const z = y.ownerDocument, $ = CustomEvent;
          setTimeout(() => {
            const V = new $(Ld, b0);
            y.addEventListener(Ld, S), y.dispatchEvent(V), V.defaultPrevented || ml(L ?? z.body, { select: !0 }), y.removeEventListener(Ld, S), C0.remove(O);
          }, 0);
        };
      }
    }, [y, h, S, O]);
    const B = v.useCallback(
      (L) => {
        if (!a && !s || O.paused || L.nativeEvent.isComposing || L.keyCode === 229)
          return;
        const M = L.key === "Tab" && !L.altKey && !L.ctrlKey && !L.metaKey, z = document.activeElement;
        if (M && z) {
          const $ = L.currentTarget, [V, F] = Lx($);
          V && F ? !L.shiftKey && z === F ? (L.preventDefault(), a && ml(V, { select: !0 })) : L.shiftKey && z === V && (L.preventDefault(), a && ml(F, { select: !0 })) : z === $ && L.preventDefault();
        }
      },
      [a, s, O.paused]
    );
    return /* @__PURE__ */ E.jsx(PO.div, { tabIndex: -1, ...m, ref: _, onKeyDown: B });
  }, "FocusScope")
), Mx = v.createContext(null);
function zx({ registry: n, children: i }) {
  return n ? /* @__PURE__ */ E.jsx(Mx.Provider, { value: n, children: i }) : i;
}
ot(zx, "FocusScopeBranchProvider");
function jx() {
  const [n, i] = v.useState([]), r = v.useMemo(
    () => ({
      add: /* @__PURE__ */ ot((a) => i((s) => s.includes(a) ? s : [...s, a]), "add"),
      remove: /* @__PURE__ */ ot((a) => i((s) => s.filter((f) => f !== a)), "remove")
    }),
    []
  );
  return { nodes: n, registry: r };
}
ot(jx, "useFocusScopeBranchRegistry");
function qO(n) {
  const i = v.useContext(Mx);
  v.useEffect(() => {
    if (!(!n || !i))
      return i.add(n), () => i.remove(n);
  }, [n, i]);
}
ot(qO, "useFocusScopeBranch");
function Hx(n, { select: i = !1 } = {}) {
  const r = document.activeElement;
  for (const a of n)
    if (ml(a, { select: i }), document.activeElement !== r) return;
}
ot(Hx, "focusFirst");
function Lx(n) {
  const i = $g(n), r = rg(i, n), a = rg(i.reverse(), n);
  return [r, a];
}
ot(Lx, "getTabbableEdges");
function $g(n) {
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
ot($g, "getTabbableCandidates");
function rg(n, i) {
  const r = typeof i.checkVisibility == "function" && i.checkVisibility({ checkVisibilityCSS: !0 });
  for (const a of n)
    if (!(r ? !a.checkVisibility({ checkVisibilityCSS: !0 }) : Vx(a, { upTo: i })))
      return a;
}
ot(rg, "findVisible");
function Vx(n, { upTo: i }) {
  if (getComputedStyle(n).visibility === "hidden") return !0;
  for (; n; ) {
    if (i !== void 0 && n === i) return !1;
    if (getComputedStyle(n).display === "none") return !0;
    n = n.parentElement;
  }
  return !1;
}
ot(Vx, "isHidden");
function Ux(n) {
  return n.tagName === "INPUT" && typeof n.select == "function";
}
ot(Ux, "isSelectableInput");
function ml(n, { select: i = !1 } = {}) {
  if (n && n.focus) {
    const a = (n.ownerDocument ?? document).activeElement;
    n.focus({ preventScroll: !0 }), n !== a && Ux(n) && i && n.select();
  }
}
ot(ml, "focus");
var C0 = $x();
function $x() {
  let n = [];
  return {
    add(i) {
      const r = n[0];
      i !== r && (r == null || r.pause()), n = ag(n, i), n.unshift(i);
    },
    remove(i) {
      var r;
      n = ag(n, i), (r = n[0]) == null || r.resume();
    }
  };
}
ot($x, "createFocusScopesStack");
function ag(n, i) {
  const r = [...n], a = r.indexOf(i);
  return a !== -1 && r.splice(a, 1), r;
}
ot(ag, "arrayRemove");
function Bx(n) {
  return n.filter((i) => i.tagName !== "A");
}
ot(Bx, "removeLinks");
var FO = Object.defineProperty, Bg = (n, i) => FO(n, "name", { value: i, configurable: !0 });
function ug(n, i) {
  if (typeof n == "function")
    return n(i);
  n != null && (n.current = i);
}
Bg(ug, "setRef");
function Px(...n) {
  return (i) => {
    let r = !1;
    const a = n.map((s) => {
      const f = ug(s, i);
      return !r && typeof f == "function" && (r = !0), f;
    });
    if (r)
      return () => {
        for (let s = 0; s < a.length; s++) {
          const f = a[s];
          typeof f == "function" ? f() : ug(n[s], null);
        }
      };
  };
}
Bg(Px, "composeRefs");
function Gx(...n) {
  return v.useCallback(Px(...n), n);
}
Bg(Gx, "useComposedRefs");
var YO = Object.defineProperty, Fn = (n, i) => YO(n, "name", { value: i, configurable: !0 }), E0 = Lt[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function Ix(n) {
  const i = v.forwardRef((r, a) => {
    let { children: s, ...f } = r, d = null, g = !1;
    const m = [];
    s = gi(s), v.Children.forEach(s, (S) => {
      var C;
      if (Xx(S)) {
        g = !0;
        const _ = S;
        let R = "child" in _.props ? _.props.child : _.props.children;
        for (; wl(R) && typeof E0 == "function"; )
          R = E0(R._payload);
        d = ZO(_, R), m.push((C = d == null ? void 0 : d.props) == null ? void 0 : C.children);
      } else
        m.push(S);
    }), d ? d = v.cloneElement(d, void 0, m) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !g && v.Children.count(s) === 1 && v.isValidElement(s) && (d = s)
    );
    const y = d ? Yx(d) : void 0, x = Gx(a, y);
    if (!d) {
      if (s || s === 0)
        throw new Error(
          g ? KO(n) : QO(n)
        );
      return s;
    }
    const h = Fx(f, d.props ?? {});
    return d.type !== v.Fragment && (h.ref = a ? x : y), v.cloneElement(d, h);
  });
  return i.displayName = `${n}.Slot`, i;
}
Fn(Ix, "createSlot");
var qx = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function XO(n) {
  const i = /* @__PURE__ */ Fn((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return i.displayName = `${n}.Slottable`, i.__radixId = qx, i;
}
Fn(XO, "createSlottable");
var ZO = /* @__PURE__ */ Fn((n, i) => "child" in n.props ? v.isValidElement(i) ? v.cloneElement(i, void 0, n.props.children(i.props.children)) : null : v.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function Fx(n, i) {
  const r = { ...i };
  for (const a in i) {
    const s = n[a], f = i[a];
    /^on[A-Z]/.test(a) ? s && f ? r[a] = (...g) => {
      const m = f(...g);
      return s(...g), m;
    } : s && (r[a] = s) : a === "style" ? r[a] = { ...s, ...f } : a === "className" ? r[a] = [s, f].filter(Boolean).join(" ") : a === "aria-describedby" && (r[a] = Zx(f, s));
  }
  return { ...n, ...r };
}
Fn(Fx, "mergeProps");
function Yx(n) {
  var a, s;
  let i = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? n.ref : (i = (s = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
Fn(Yx, "getElementRef");
function Xx(n) {
  return v.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === qx;
}
Fn(Xx, "isSlottable");
function Zx(...n) {
  const i = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of String(r).trim().split(/\s+/))
        a && i.add(a);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
Fn(Zx, "concatAriaDescribedby");
var QO = /* @__PURE__ */ Fn((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), KO = /* @__PURE__ */ Fn((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), kO = Object.defineProperty, JO = (n, i) => kO(n, "name", { value: i, configurable: !0 }), WO = [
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
], eA = WO.reduce((n, i) => {
  const r = /* @__PURE__ */ Ix(`Primitive.${i}`), a = v.forwardRef((s, f) => {
    const { asChild: d, ...g } = s, m = d ? r : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ E.jsx(m, { ...g, ref: f });
  });
  return a.displayName = `Primitive.${i}`, { ...n, [i]: a };
}, {});
function tA(n, i) {
  n && gn.flushSync(() => n.dispatchEvent(i));
}
JO(tA, "dispatchDiscreteCustomEvent");
var nA = Object.defineProperty, lA = (n, i) => nA(n, "name", { value: i, configurable: !0 }), Qx = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ lA(function(i, r) {
    var m;
    const { container: a, ...s } = i, [f, d] = v.useState(!1);
    et(() => d(!0), []);
    const g = a || f && ((m = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : m.body);
    return g ? gn.createPortal(/* @__PURE__ */ E.jsx(eA.div, { ...s, ref: r }), g) : null;
  }, "Portal")
), iA = Object.defineProperty, bl = (n, i) => iA(n, "name", { value: i, configurable: !0 });
function Kx(n, i) {
  return v.useReducer((r, a) => i[r][a] ?? r, n);
}
bl(Kx, "useStateMachine");
var ps = /* @__PURE__ */ bl((n) => {
  const { present: i, children: r } = n, a = kx(i), s = typeof r == "function" ? r({ present: a.isPresent }) : v.Children.only(r), f = Jx(a.ref, Wx(s));
  return typeof r == "function" || a.isPresent ? v.cloneElement(s, { ref: f }) : null;
}, "Presence");
function kx(n) {
  const [i, r] = v.useState(), a = v.useRef(null), s = v.useRef(n), f = v.useRef("none"), d = v.useRef(void 0), g = n ? "mounted" : "unmounted", [m, y] = Kx(g, {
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
    m === "mounted" ? (f.current = d.current ?? Fo(a.current), d.current = void 0) : f.current = "none";
  }, [m]), et(() => {
    const x = a.current, h = s.current;
    if (h !== n) {
      const C = f.current, _ = Fo(x);
      n ? (d.current = _, y("MOUNT")) : _ === "none" || (x == null ? void 0 : x.display) === "none" ? y("UNMOUNT") : y(h && C !== _ ? "ANIMATION_OUT" : "UNMOUNT"), s.current = n;
    }
  }, [n, y]), et(() => {
    if (i) {
      let x;
      const h = i.ownerDocument.defaultView ?? window, S = /* @__PURE__ */ bl((_) => {
        const w = Fo(a.current).includes(CSS.escape(_.animationName));
        if (_.target === i && w && (y("ANIMATION_END"), !s.current)) {
          const O = i.style.animationFillMode;
          i.style.animationFillMode = "forwards", x = h.setTimeout(() => {
            i.style.animationFillMode === "forwards" && (i.style.animationFillMode = O);
          });
        }
      }, "handleAnimationEnd"), C = /* @__PURE__ */ bl((_) => {
        _.target === i && (f.current = Fo(a.current));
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
        a.current = h, d.current = Fo(h);
      } else
        a.current = null;
      r(x);
    }, [])
  };
}
bl(kx, "usePresence");
function sg(n, i) {
  if (typeof n == "function")
    return n(i);
  n != null && (n.current = i);
}
bl(sg, "setRef");
function Jx(...n) {
  const i = v.useRef(n);
  return i.current = n, v.useCallback((r) => {
    const a = i.current;
    let s = !1;
    const f = a.map((d) => {
      const g = sg(d, r);
      return !s && typeof g == "function" && (s = !0), g;
    });
    if (s)
      return () => {
        for (let d = 0; d < f.length; d++) {
          const g = f[d];
          typeof g == "function" ? g() : sg(a[d], null);
        }
      };
  }, []);
}
bl(Jx, "useStableComposedRefs");
function Fo(n) {
  return (n == null ? void 0 : n.animationName) || "none";
}
bl(Fo, "getAnimationName");
function Wx(n) {
  var a, s;
  let i = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? n.ref : (i = (s = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
bl(Wx, "getElementRef");
var oA = Object.defineProperty, Yn = (n, i) => oA(n, "name", { value: i, configurable: !0 }), _0 = Lt[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function Pg(n) {
  const i = v.forwardRef((r, a) => {
    let { children: s, ...f } = r, d = null, g = !1;
    const m = [];
    s = gi(s), v.Children.forEach(s, (S) => {
      var C;
      if (lb(S)) {
        g = !0;
        const _ = S;
        let R = "child" in _.props ? _.props.child : _.props.children;
        for (; wl(R) && typeof _0 == "function"; )
          R = _0(R._payload);
        d = aA(_, R), m.push((C = d == null ? void 0 : d.props) == null ? void 0 : C.children);
      } else
        m.push(S);
    }), d ? d = v.cloneElement(d, void 0, m) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !g && v.Children.count(s) === 1 && v.isValidElement(s) && (d = s)
    );
    const y = d ? nb(d) : void 0, x = gs(a, y);
    if (!d) {
      if (s || s === 0)
        throw new Error(
          g ? sA(n) : uA(n)
        );
      return s;
    }
    const h = tb(f, d.props ?? {});
    return d.type !== v.Fragment && (h.ref = a ? x : y), v.cloneElement(d, h);
  });
  return i.displayName = `${n}.Slot`, i;
}
Yn(Pg, "createSlot");
var eb = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function rA(n) {
  const i = /* @__PURE__ */ Yn((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return i.displayName = `${n}.Slottable`, i.__radixId = eb, i;
}
Yn(rA, "createSlottable");
var aA = /* @__PURE__ */ Yn((n, i) => "child" in n.props ? v.isValidElement(i) ? v.cloneElement(i, void 0, n.props.children(i.props.children)) : null : v.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function tb(n, i) {
  const r = { ...i };
  for (const a in i) {
    const s = n[a], f = i[a];
    /^on[A-Z]/.test(a) ? s && f ? r[a] = (...g) => {
      const m = f(...g);
      return s(...g), m;
    } : s && (r[a] = s) : a === "style" ? r[a] = { ...s, ...f } : a === "className" ? r[a] = [s, f].filter(Boolean).join(" ") : a === "aria-describedby" && (r[a] = ib(f, s));
  }
  return { ...n, ...r };
}
Yn(tb, "mergeProps");
function nb(n) {
  var a, s;
  let i = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? n.ref : (i = (s = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
Yn(nb, "getElementRef");
function lb(n) {
  return v.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === eb;
}
Yn(lb, "isSlottable");
function ib(...n) {
  const i = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of String(r).trim().split(/\s+/))
        a && i.add(a);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
Yn(ib, "concatAriaDescribedby");
var uA = /* @__PURE__ */ Yn((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), sA = /* @__PURE__ */ Yn((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), cA = Object.defineProperty, fA = (n, i) => cA(n, "name", { value: i, configurable: !0 }), dA = [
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
], ms = dA.reduce((n, i) => {
  const r = /* @__PURE__ */ Pg(`Primitive.${i}`), a = v.forwardRef((s, f) => {
    const { asChild: d, ...g } = s, m = d ? r : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ E.jsx(m, { ...g, ref: f });
  });
  return a.displayName = `Primitive.${i}`, { ...n, [i]: a };
}, {});
function gA(n, i) {
  n && gn.flushSync(() => n.dispatchEvent(i));
}
fA(gA, "dispatchDiscreteCustomEvent");
var pA = Object.defineProperty, Gg = (n, i) => pA(n, "name", { value: i, configurable: !0 }), qu = 0, Vn = null;
function mA(n) {
  return vs(), n.children;
}
Gg(mA, "FocusGuards");
function vs() {
  v.useEffect(() => {
    Vn || (Vn = { start: cg(), end: cg() });
    const { start: n, end: i } = Vn;
    return document.body.firstElementChild !== n && document.body.insertAdjacentElement("afterbegin", n), document.body.lastElementChild !== i && document.body.insertAdjacentElement("beforeend", i), qu++, () => {
      qu === 1 && (Vn == null || Vn.start.remove(), Vn == null || Vn.end.remove(), Vn = null), qu = Math.max(0, qu - 1);
    };
  }, []);
}
Gg(vs, "useFocusGuards");
function cg() {
  const n = document.createElement("span");
  return n.setAttribute("data-radix-focus-guard", ""), n.tabIndex = 0, n.style.outline = "none", n.style.opacity = "0", n.style.position = "fixed", n.style.pointerEvents = "none", n;
}
Gg(cg, "createFocusGuard");
var vA = Object.defineProperty, Tl = (n, i) => vA(n, "name", { value: i, configurable: !0 }), Jr = /* @__PURE__ */ new WeakMap(), Fu = /* @__PURE__ */ new WeakMap(), Vd = 0, Ud = /* @__PURE__ */ new Map(), hA = /* @__PURE__ */ new Set([
  //
  "link",
  "meta",
  "noscript",
  "script",
  "style",
  "template"
]), yA = "[aria-live], [data-radix-aria-hidden-exclude]", fg = "radix-aria-hidden-exclude-mount", dg = "radix-aria-hidden-exclude-unmount";
function SA(n) {
  n.dispatchEvent(new Event(fg, { bubbles: !0, composed: !0 }));
}
Tl(SA, "notifyExcludedElementMounted");
function xA(n) {
  n.dispatchEvent(
    new Event(dg, { bubbles: !0, composed: !0 })
  );
}
Tl(xA, "notifyExcludedElementUnmounting");
function Ig(n) {
  return n && (n.host || Ig(n.parentNode));
}
Tl(Ig, "unwrapHost");
function ob(n, i) {
  const r = /* @__PURE__ */ new Set();
  for (const a of i)
    if (n.contains(a))
      r.add(a);
    else {
      const s = Ig(a);
      s && n.contains(s) && r.add(s);
    }
  return r;
}
Tl(ob, "correctTargets");
function qg(n, i, r, a) {
  const s = ob(i, n), f = Ud.get(r) ?? /* @__PURE__ */ new WeakMap();
  Ud.set(r, f);
  const d = /* @__PURE__ */ new Set(), g = /* @__PURE__ */ new WeakSet(), m = new Set(s);
  for (const z of i.querySelectorAll(yA))
    m.add(z);
  let y = /* @__PURE__ */ new Set(), x = /* @__PURE__ */ new Set(), h = !1;
  return S(i, m), Vd++, i.addEventListener(fg, O), i.addEventListener(dg, B), () => {
    h = !0, i.removeEventListener(fg, O), i.removeEventListener(dg, B);
    for (const z of d)
      _(z);
    Vd--, Vd || (Jr = /* @__PURE__ */ new WeakMap(), Fu = /* @__PURE__ */ new WeakMap(), Ud.clear());
  };
  function S(z, $) {
    y = /* @__PURE__ */ new Set(), x = new Set(m);
    for (const V of $)
      L(V);
    M(z), y.clear(), x.clear();
  }
  function C(z) {
    const $ = z.getAttribute(a), V = a === "inert" ? $ !== null : $ !== null && $ !== "false", F = (Jr.get(z) || 0) + 1, K = (f.get(z) || 0) + 1;
    Jr.set(z, F), f.set(z, K), d.add(z), F === 1 && V && Fu.set(z, !0), K === 1 && z.setAttribute(r, "true"), V || z.setAttribute(a, "true");
  }
  function _(z) {
    const $ = Jr.get(z) - 1, V = f.get(z) - 1;
    Jr.set(z, $), f.set(z, V), d.delete(z), $ || (Fu.has(z) || z.removeAttribute(a), Fu.delete(z)), V || z.removeAttribute(r);
  }
  function R(z) {
    for (const $ of m)
      if (z.contains($))
        return !0;
    return !1;
  }
  function w(z) {
    for (const $ of m)
      if ($.contains(z))
        return !0;
    return !1;
  }
  function O(z) {
    const $ = z.target;
    let V = null, F = !1, K = $;
    for (; K && K !== i; ) {
      if (d.has(K)) {
        V = K;
        break;
      }
      g.has(K) && (F = !0), K = K.parentElement;
    }
    V ? (m.add($), _(V), S(V, [$])) : F && m.add($);
  }
  function B(z) {
    const $ = z.target;
    if (!m.has($))
      return;
    const V = [];
    let F = $.parentElement;
    for (; F && F !== i; )
      V.push(F), F = F.parentElement;
    queueMicrotask(() => {
      if (h || $.isConnected)
        return;
      m.delete($);
      let K = null;
      for (const W of V)
        if (W.isConnected) {
          if (R(W) || w(W))
            break;
          g.has(W) && (K = W);
        }
      if (K) {
        for (const W of d)
          K.contains(W) && _(W);
        C(K);
      }
    });
  }
  function L(z) {
    !z || y.has(z) || (y.add(z), L(z.parentNode));
  }
  function M(z) {
    if (!(!z || x.has(z))) {
      g.add(z);
      for (const $ of z.children)
        if (!hA.has($.localName))
          if (y.has($))
            M($);
          else
            try {
              C($);
            } catch {
            }
    }
  }
}
Tl(qg, "applyAttributeToOthers");
function hs(n, i, r = "data-aria-hidden") {
  return qg(n, i, r, "aria-hidden");
}
Tl(hs, "hideOthers");
function rb(n, i, r = "data-inert-ed") {
  return qg(n, i, r, "inert");
}
Tl(rb, "inertOthers");
function ab() {
  return typeof HTMLElement < "u" && HTMLElement.prototype.hasOwnProperty("inert");
}
Tl(ab, "supportsInert");
function bA(n, i, r = "data-suppressed") {
  return (ab() ? rb : hs)(n, i, r);
}
Tl(bA, "suppressOthers");
var CA = Object.defineProperty, Vt = (n, i) => CA(n, "name", { value: i, configurable: !0 }), Fg = "Dialog", [ub, XN] = /* @__PURE__ */ lx(Fg), [EA, Xn] = ub(Fg), _A = /* @__PURE__ */ Vt((n) => {
  const {
    __scopeDialog: i,
    children: r,
    open: a,
    defaultOpen: s,
    onOpenChange: f,
    modal: d = !0
  } = n, g = v.useRef(null), m = v.useRef(null), { nodes: y, registry: x } = jx(), [h, S] = ls({
    prop: a,
    defaultProp: s ?? !1,
    onChange: f,
    caller: Fg
  }), C = ko(), _ = ko(), [R, w] = v.useState(C), [O, B] = v.useState(_), [L, M] = v.useState(() => /* @__PURE__ */ new Set()), [z, $] = v.useState(0);
  return /* @__PURE__ */ E.jsx(
    EA,
    {
      scope: i,
      triggerRef: g,
      contentRef: m,
      contentId: O || _,
      setContentId: B,
      titleId: R || C,
      setTitleId: w,
      descriptionIds: L,
      setDescriptionIds: M,
      titlePresent: z > 0,
      descriptionPresent: L.size > 0,
      setTitleCount: $,
      open: h,
      onOpenChange: S,
      onOpenToggle: v.useCallback(() => S((V) => !V), [S]),
      modal: d,
      branchNodes: y,
      branchRegistry: x,
      children: r
    }
  );
}, "Dialog"), sb = "DialogPortal", [RA, cb] = ub(sb, {
  forceMount: void 0
}), wA = /* @__PURE__ */ Vt((n) => {
  const { __scopeDialog: i, forceMount: r, children: a, container: s } = n, f = Xn(sb, i);
  return /* @__PURE__ */ E.jsx(RA, { scope: i, forceMount: r, children: v.Children.map(a, (d) => /* @__PURE__ */ E.jsx(ps, { present: r || f.open, children: /* @__PURE__ */ E.jsx(Qx, { asChild: !0, container: s, children: d }) })) });
}, "DialogPortal"), gg = "DialogOverlay", TA = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Vt(function(i, r) {
    const a = cb(gg, i.__scopeDialog), { forceMount: s = a.forceMount, ...f } = i, d = Xn(gg, i.__scopeDialog);
    return d.modal ? /* @__PURE__ */ E.jsx(ps, { present: s || d.open, children: /* @__PURE__ */ E.jsx(AA, { ...f, ref: r }) }) : null;
  }, "DialogOverlay")
), OA = /* @__PURE__ */ Pg("DialogOverlay.RemoveScroll"), AA = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Vt(function(i, r) {
    const { __scopeDialog: a, ...s } = i, f = Xn(gg, a), d = bx(), g = gs(r, d);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside
      // `RemoveScroll` (eg. when `Overlay` and `Content` are siblings). Nested
      // layers are registered as branches and added as shards so they remain
      // scrollable too. See https://github.com/radix-ui/primitives/issues/3423
      /* @__PURE__ */ E.jsx(
        ds,
        {
          as: OA,
          allowPinchZoom: !0,
          shards: v.useMemo(
            () => [f.contentRef, ...f.branchNodes.map((m) => ({ current: m }))],
            [f.contentRef, f.branchNodes]
          ),
          children: /* @__PURE__ */ E.jsx(
            ms.div,
            {
              "data-state": Yg(f.open),
              ...s,
              ref: g,
              style: { pointerEvents: "auto", ...s.style }
            }
          )
        }
      )
    );
  }, "DialogOverlayImpl")
), ea = "DialogContent", DA = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Vt(function(i, r) {
    const a = cb(ea, i.__scopeDialog), { forceMount: s = a.forceMount, ...f } = i, d = Xn(ea, i.__scopeDialog);
    return /* @__PURE__ */ E.jsx(ps, { present: s || d.open, children: d.modal ? /* @__PURE__ */ E.jsx(NA, { ...f, ref: r }) : /* @__PURE__ */ E.jsx(MA, { ...f, ref: r }) });
  }, "DialogContent")
), NA = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Vt(function(i, r) {
    const a = Xn(ea, i.__scopeDialog), s = v.useRef(null), f = gs(r, a.contentRef, s);
    return v.useEffect(() => {
      const d = s.current;
      if (d) {
        const g = d.ownerDocument;
        return hs(/* @__PURE__ */ new Set([d]), g.body);
      }
    }, []), /* @__PURE__ */ E.jsx(
      fb,
      {
        ...i,
        ref: f,
        trapFocus: a.open,
        disableOutsidePointerEvents: a.open,
        onCloseAutoFocus: ke(i.onCloseAutoFocus, (d) => {
          var g;
          d.preventDefault(), (g = a.triggerRef.current) == null || g.focus();
        }),
        onPointerDownOutside: ke(i.onPointerDownOutside, (d) => {
          const g = d.detail.originalEvent, m = g.button === 0 && g.ctrlKey === !0;
          (g.button === 2 || m) && d.preventDefault();
        }),
        onFocusOutside: ke(
          i.onFocusOutside,
          (d) => d.preventDefault()
        )
      }
    );
  }, "DialogContentModal")
), MA = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Vt(function(i, r) {
    const a = Xn(ea, i.__scopeDialog), s = v.useRef(!1), f = v.useRef(!1);
    return /* @__PURE__ */ E.jsx(
      fb,
      {
        ...i,
        ref: r,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (d) => {
          var g, m;
          (g = i.onCloseAutoFocus) == null || g.call(i, d), d.defaultPrevented || (s.current || (m = a.triggerRef.current) == null || m.focus(), d.preventDefault()), s.current = !1, f.current = !1;
        },
        onInteractOutside: (d) => {
          var y, x;
          (y = i.onInteractOutside) == null || y.call(i, d), d.defaultPrevented || (s.current = !0, d.detail.originalEvent.type === "pointerdown" && (f.current = !0));
          const g = d.target;
          ((x = a.triggerRef.current) == null ? void 0 : x.contains(g)) && d.preventDefault(), d.detail.originalEvent.type === "focusin" && f.current && d.preventDefault();
        }
      }
    );
  }, "DialogContentNonModal")
), fb = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Vt(function(i, r) {
    const {
      __scopeDialog: a,
      trapFocus: s,
      onOpenAutoFocus: f,
      onCloseAutoFocus: d,
      "aria-describedby": g,
      children: m,
      id: y,
      ...x
    } = i, h = Xn(ea, a);
    vs();
    const { setContentId: S } = h;
    return et(() => (S(ys(y) || void 0), () => S(void 0)), [y, S]), /* @__PURE__ */ E.jsx(zx, { registry: h.branchRegistry, children: /* @__PURE__ */ E.jsx(
      Nx,
      {
        asChild: !0,
        loop: !0,
        trapped: s,
        branches: h.branchNodes,
        onMountAutoFocus: f,
        onUnmountAutoFocus: d,
        children: /* @__PURE__ */ E.jsx(
          xx,
          {
            role: "dialog",
            id: h.contentId,
            "aria-labelledby": h.titlePresent ? h.titleId : void 0,
            "aria-describedby": h.descriptionPresent ? db(g, ...h.descriptionIds) : g,
            "data-state": Yg(h.open),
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
), zA = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Vt(function(i, r) {
    const { __scopeDialog: a, id: s, ...f } = i, d = Xn("DialogTitle", a), { setTitleCount: g, setTitleId: m } = d;
    return et(() => (g((y) => y + 1), () => g((y) => y - 1)), [g]), et(() => (m(ys(s) || void 0), () => m(void 0)), [s, m]), /* @__PURE__ */ E.jsx(ms.h2, { id: d.titleId, ...f, ref: r });
  }, "DialogTitle")
), jA = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Vt(function(i, r) {
    const { __scopeDialog: a, id: s, ...f } = i, d = Xn("DialogDescription", a), { setDescriptionIds: g } = d, m = ko(), y = ys(s) || m;
    return et(() => (g((x) => {
      if (x.has(y))
        return x;
      const h = new Set(x);
      return h.add(y), h;
    }), () => {
      g((x) => {
        const h = new Set(x);
        return h.delete(y), h.size === x.size ? x : h;
      });
    }), [g, y]), /* @__PURE__ */ E.jsx(ms.p, { id: y, ...f, ref: r });
  }, "DialogDescription")
), HA = "DialogClose", LA = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Vt(function(i, r) {
    const { __scopeDialog: a, ...s } = i, f = Xn(HA, a);
    return /* @__PURE__ */ E.jsx(
      ms.button,
      {
        type: "button",
        ...s,
        ref: r,
        onClick: ke(i.onClick, () => f.onOpenChange(!1))
      }
    );
  }, "DialogClose")
);
function db(...n) {
  const i = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of r.trim().split(/\s+/))
        a && i.add(a);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
Vt(db, "concatAriaDescribedby");
function Yg(n) {
  return n ? "open" : "closed";
}
Vt(Yg, "getState");
function ys(n) {
  return typeof n == "number" ? String(n) : n;
}
Vt(ys, "toValidId");
var VA = Object.defineProperty, cn = (n, i) => VA(n, "name", { value: i, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function UA(n, i) {
  const r = v.createContext(i);
  r.displayName = n + "Context";
  const a = /* @__PURE__ */ cn((f) => {
    const { children: d, ...g } = f, m = v.useMemo(() => g, Object.values(g));
    return /* @__PURE__ */ E.jsx(r.Provider, { value: m, children: d });
  }, "Provider");
  a.displayName = n + "Provider";
  function s(f, d = {}) {
    const { optional: g = !1 } = d, m = v.useContext(r);
    if (m) return m;
    if (i !== void 0) return i;
    if (!g)
      throw new Error(`\`${f}\` must be used within \`${n}\``);
  }
  return cn(s, "useContext"), [a, s];
}
cn(UA, "createContext");
// @__NO_SIDE_EFFECTS__
function Xg(n, i = []) {
  let r = [];
  function a(f, d) {
    const g = v.createContext(d);
    g.displayName = f + "Context";
    const m = r.length;
    r = [...r, d];
    const y = /* @__PURE__ */ cn((h) => {
      var O;
      const { scope: S, children: C, ..._ } = h, R = ((O = S == null ? void 0 : S[n]) == null ? void 0 : O[m]) || g, w = v.useMemo(() => _, Object.values(_));
      return /* @__PURE__ */ E.jsx(R.Provider, { value: w, children: C });
    }, "Provider");
    y.displayName = f + "Provider";
    function x(h, S, C = {}) {
      var O;
      const { optional: _ = !1 } = C, R = ((O = S == null ? void 0 : S[n]) == null ? void 0 : O[m]) || g, w = v.useContext(R);
      if (w) return w;
      if (d !== void 0) return d;
      if (!_)
        throw new Error(`\`${h}\` must be used within \`${f}\``);
    }
    return cn(x, "useContext"), [y, x];
  }
  cn(a, "createContext");
  const s = /* @__PURE__ */ cn(() => {
    const f = r.map((d) => v.createContext(d));
    return /* @__PURE__ */ cn(function(g) {
      const m = (g == null ? void 0 : g[n]) || f;
      return v.useMemo(
        () => ({ [`__scope${n}`]: { ...g, [n]: m } }),
        [g, m]
      );
    }, "useScope");
  }, "createScope");
  return s.scopeName = n, [a, gb(s, ...i)];
}
cn(Xg, "createContextScope");
function gb(...n) {
  const i = n[0];
  if (n.length === 1) return i;
  const r = /* @__PURE__ */ cn(() => {
    const a = n.map((s) => ({
      useScope: s(),
      scopeName: s.scopeName
    }));
    return /* @__PURE__ */ cn(function(f) {
      const d = a.reduce((g, { useScope: m, scopeName: y }) => {
        const h = m(f)[`__scope${y}`];
        return { ...g, ...h };
      }, {});
      return v.useMemo(() => ({ [`__scope${i.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = i.scopeName, r;
}
cn(gb, "composeContextScopes");
var $A = Object.defineProperty, Zg = (n, i) => $A(n, "name", { value: i, configurable: !0 });
function pg(n, i) {
  if (typeof n == "function")
    return n(i);
  n != null && (n.current = i);
}
Zg(pg, "setRef");
function pb(...n) {
  return (i) => {
    let r = !1;
    const a = n.map((s) => {
      const f = pg(s, i);
      return !r && typeof f == "function" && (r = !0), f;
    });
    if (r)
      return () => {
        for (let s = 0; s < a.length; s++) {
          const f = a[s];
          typeof f == "function" ? f() : pg(n[s], null);
        }
      };
  };
}
Zg(pb, "composeRefs");
function Pi(...n) {
  return v.useCallback(pb(...n), n);
}
Zg(Pi, "useComposedRefs");
var BA = Object.defineProperty, Zn = (n, i) => BA(n, "name", { value: i, configurable: !0 }), R0 = Lt[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function ta(n) {
  const i = v.forwardRef((r, a) => {
    let { children: s, ...f } = r, d = null, g = !1;
    const m = [];
    s = gi(s), v.Children.forEach(s, (S) => {
      var C;
      if (yb(S)) {
        g = !0;
        const _ = S;
        let R = "child" in _.props ? _.props.child : _.props.children;
        for (; wl(R) && typeof R0 == "function"; )
          R = R0(R._payload);
        d = GA(_, R), m.push((C = d == null ? void 0 : d.props) == null ? void 0 : C.children);
      } else
        m.push(S);
    }), d ? d = v.cloneElement(d, void 0, m) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !g && v.Children.count(s) === 1 && v.isValidElement(s) && (d = s)
    );
    const y = d ? hb(d) : void 0, x = Pi(a, y);
    if (!d) {
      if (s || s === 0)
        throw new Error(
          g ? qA(n) : IA(n)
        );
      return s;
    }
    const h = vb(f, d.props ?? {});
    return d.type !== v.Fragment && (h.ref = a ? x : y), v.cloneElement(d, h);
  });
  return i.displayName = `${n}.Slot`, i;
}
Zn(ta, "createSlot");
var mb = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function PA(n) {
  const i = /* @__PURE__ */ Zn((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return i.displayName = `${n}.Slottable`, i.__radixId = mb, i;
}
Zn(PA, "createSlottable");
var GA = /* @__PURE__ */ Zn((n, i) => "child" in n.props ? v.isValidElement(i) ? v.cloneElement(i, void 0, n.props.children(i.props.children)) : null : v.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function vb(n, i) {
  const r = { ...i };
  for (const a in i) {
    const s = n[a], f = i[a];
    /^on[A-Z]/.test(a) ? s && f ? r[a] = (...g) => {
      const m = f(...g);
      return s(...g), m;
    } : s && (r[a] = s) : a === "style" ? r[a] = { ...s, ...f } : a === "className" ? r[a] = [s, f].filter(Boolean).join(" ") : a === "aria-describedby" && (r[a] = Sb(f, s));
  }
  return { ...n, ...r };
}
Zn(vb, "mergeProps");
function hb(n) {
  var a, s;
  let i = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? n.ref : (i = (s = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
Zn(hb, "getElementRef");
function yb(n) {
  return v.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === mb;
}
Zn(yb, "isSlottable");
function Sb(...n) {
  const i = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of String(r).trim().split(/\s+/))
        a && i.add(a);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
Zn(Sb, "concatAriaDescribedby");
var IA = /* @__PURE__ */ Zn((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), qA = /* @__PURE__ */ Zn((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), FA = Object.defineProperty, ut = (n, i) => FA(n, "name", { value: i, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function xb(n) {
  const i = n + "CollectionProvider", [r, a] = /* @__PURE__ */ Xg(i), [s, f] = r(
    i,
    { collectionRef: { current: null }, itemMap: /* @__PURE__ */ new Map() }
  ), d = /* @__PURE__ */ ut((R) => {
    const { scope: w, children: O } = R, B = v.useRef(null), L = v.useRef(/* @__PURE__ */ new Map()).current;
    return /* @__PURE__ */ E.jsx(s, { scope: w, itemMap: L, collectionRef: B, children: O });
  }, "CollectionProvider");
  d.displayName = i;
  const g = n + "CollectionSlot", m = /* @__PURE__ */ ta(g), y = v.forwardRef(
    (R, w) => {
      const { scope: O, children: B } = R, L = f(g, O), M = Pi(w, L.collectionRef);
      return /* @__PURE__ */ E.jsx(m, { ref: M, children: B });
    }
  );
  y.displayName = g;
  const x = n + "CollectionItemSlot", h = "data-radix-collection-item", S = /* @__PURE__ */ ta(x), C = v.forwardRef(
    (R, w) => {
      const { scope: O, children: B, ...L } = R, M = v.useRef(null), z = Pi(w, M), $ = f(x, O);
      return v.useEffect(() => ($.itemMap.set(M, { ref: M, ...L }), () => void $.itemMap.delete(M))), /* @__PURE__ */ E.jsx(S, { [h]: "", ref: z, children: B });
    }
  );
  C.displayName = x;
  function _(R) {
    const w = f(n + "CollectionConsumer", R);
    return v.useCallback(() => {
      const B = w.collectionRef.current;
      if (!B) return [];
      const L = Array.from(B.querySelectorAll(`[${h}]`));
      return Array.from(w.itemMap.values()).sort(
        ($, V) => L.indexOf($.ref.current) - L.indexOf(V.ref.current)
      );
    }, [w.collectionRef, w.itemMap]);
  }
  return ut(_, "useCollection"), [
    { Provider: d, Slot: y, ItemSlot: C },
    _,
    a
  ];
}
ut(xb, "createCollection");
var w0 = /* @__PURE__ */ new WeakMap(), We, Qt, Yu = (Qt = class extends Map {
  constructor(r) {
    super(r);
    Uy(this, We);
    gd(this, We, [...super.keys()]), w0.set(this, !0);
  }
  set(r, a) {
    return w0.get(this) && !this.has(r) && xt(this, We).push(r), super.set(r, a), this;
  }
  /**
   * Sets a key-value pair so that it ends up at the given index.
   * - Existing keys are moved
   * - Negative indices count from the end of the resulting dictionary, so
   *   inserting at -1 makes the item the last one, -2 the second to last, etc.
   * - Out-of-range indices are clamped
   */
  insert(r, a, s) {
    const f = this.has(a), d = f ? this.size : this.size + 1, g = Qg(r), m = g >= 0 ? Math.min(g, d - 1) : Math.max(d + g, 0);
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
    const d = xt(this, We).indexOf(a), g = d !== -1 && d < f ? f - 1 : f;
    return this.insert(g, a, s);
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
    const d = xt(this, We).indexOf(a), g = d !== -1 && d <= f ? f : f + 1;
    return this.insert(g, a, s);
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
    const a = ku(xt(this, We), r);
    if (a !== void 0)
      return this.get(a);
  }
  entryAt(r) {
    const a = ku(xt(this, We), r);
    if (a !== void 0)
      return [a, this.get(a)];
  }
  indexOf(r) {
    return xt(this, We).indexOf(r);
  }
  keyAt(r) {
    return ku(xt(this, We), r);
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
    let d = 0, g = s;
    for (const m of this)
      d === 0 && !f ? g = m : g = Reflect.apply(a, this, [g, m, d, this]), d++;
    return g;
  }
  reduceRight(...r) {
    const [a, s] = r, f = r.length > 1;
    if (!f && this.size === 0)
      throw new TypeError("Reduce of empty OrderedDict with no initial value");
    let d = s;
    for (let g = this.size - 1; g >= 0; g--) {
      const m = this.entryAt(g);
      g === this.size - 1 && !f ? d = m : d = Reflect.apply(a, this, [d, m, g, this]);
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
function ku(n, i) {
  if ("at" in Array.prototype)
    return Array.prototype.at.call(n, i);
  const r = bb(n, i);
  return r === -1 ? void 0 : n[r];
}
ut(ku, "at");
function bb(n, i) {
  const r = n.length, a = Qg(i), s = a >= 0 ? a : r + a;
  return s < 0 || s >= r ? -1 : s;
}
ut(bb, "toSafeIndex");
function Qg(n) {
  return n !== n || n === 0 ? 0 : Math.trunc(n);
}
ut(Qg, "toSafeInteger");
// @__NO_SIDE_EFFECTS__
function YA(n) {
  const i = n + "CollectionProvider", [r, a] = /* @__PURE__ */ Xg(i), [s, f] = r(i);
  s.displayName = n + "CollectionStableContextProvider";
  const [d, g] = r(i);
  d.displayName = n + "CollectionStatefulContextProvider";
  const m = /* @__PURE__ */ ut(({ state: $, ...V }) => $ ? /* @__PURE__ */ E.jsx(x, { ...V, state: $ }) : /* @__PURE__ */ E.jsx(y, { ...V }), "CollectionProvider");
  m.displayName = i;
  const y = /* @__PURE__ */ ut(($) => {
    const V = B();
    return /* @__PURE__ */ E.jsx(x, { ...$, state: V });
  }, "CollectionInit");
  y.displayName = n + "CollectionInit";
  const x = /* @__PURE__ */ ut(($) => {
    const { scope: V, children: F, state: K } = $, W = v.useRef(null), [se, oe] = v.useState(
      null
    ), Z = Pi(W, oe), [le, de] = K, Y = v.useRef(
      new Yu()
    ), te = v.useCallback(() => {
      const Q = Y.current;
      return _b(Q) || Q.sort(Ju), Q;
    }, []);
    return v.useEffect(() => {
      if (!se)
        return;
      const Q = Rb(() => {
        de((ce) => {
          const ne = ce.toSorted(Ju);
          return ne.some(([He], Fe) => ce.keyAt(Fe) !== He) ? ne : ce;
        });
      });
      return Q.observe(se, {
        childList: !0,
        subtree: !0
      }), () => {
        Q.disconnect();
      };
    }, [se, de]), /* @__PURE__ */ E.jsx(
      s,
      {
        scope: V,
        collectionElementRef: Z,
        collectionElementRefObject: W,
        getCollection: te,
        setCollection: de,
        registryRef: Y,
        children: /* @__PURE__ */ E.jsx(
          d,
          {
            scope: V,
            collectionElement: se,
            collection: le,
            children: F
          }
        )
      }
    );
  }, "CollectionProviderImpl");
  x.displayName = n + "CollectionProviderImpl";
  const h = n + "CollectionSlot", S = /* @__PURE__ */ ta(h), C = v.forwardRef(
    ($, V) => {
      const { scope: F, children: K } = $, W = f(h, F), se = Pi(V, W.collectionElementRef);
      return /* @__PURE__ */ E.jsx(S, { ref: se, children: K });
    }
  );
  C.displayName = h;
  const _ = n + "CollectionItemSlot", R = "data-radix-collection-item", w = /* @__PURE__ */ ta(_), O = v.forwardRef(
    ($, V) => {
      const { scope: F, children: K, ...W } = $, se = v.useRef(null), oe = f(_, F), { setCollection: Z, registryRef: le } = oe, de = v.useRef(W);
      Cb(de.current, W) || (de.current = W);
      const Y = de.current, te = v.useCallback(
        (ne) => {
          const Se = le.current;
          ne ? Se.set(ne, {
            ...de.current,
            element: ne
          }) : se.current && Se.delete(se.current);
        },
        [le]
      ), Q = Pi(V, te, se);
      et(() => {
        const ne = se.current, Se = le.current;
        ne && Se.has(ne) && Se.set(ne, { ...Y, element: ne });
      }, [Y, le]);
      const ce = v.useRef(null);
      return v.useEffect(() => {
        const ne = se.current, Se = ce.current;
        ((Se == null ? void 0 : Se.element) ?? null) === ne && (!ne || (Se == null ? void 0 : Se.itemData) === Y) || (ce.current = ne ? { element: ne, itemData: Y } : null, Z((He) => {
          const Fe = new Yu(He);
          return Se && Se.element !== ne && Fe.delete(Se.element), ne && Fe.set(ne, { ...Y, element: ne }), Fe.sort(Ju);
        }));
      }), v.useEffect(() => () => {
        const ne = ce.current;
        ce.current = null, ne && Z((Se) => {
          if (!Se.has(ne.element))
            return Se;
          const He = new Yu(Se);
          return He.delete(ne.element), He;
        });
      }, [Z]), /* @__PURE__ */ E.jsx(w, { [R]: "", ref: Q, children: K });
    }
  );
  O.displayName = _;
  function B() {
    return v.useState(new Yu());
  }
  ut(B, "useInitCollection");
  function L($) {
    const { collection: V } = g(n + "CollectionConsumer", $);
    return V;
  }
  ut(L, "useCollection");
  function M($) {
    const { getCollection: V } = f(n + "CollectionConsumer", $);
    return V;
  }
  return ut(M, "useGetCollection"), [
    { Provider: m, Slot: C, ItemSlot: O },
    {
      createCollectionScope: a,
      useCollection: L,
      useGetCollection: M,
      useInitCollection: B
    }
  ];
}
ut(YA, "createCollection");
function Cb(n, i) {
  if (n === i) return !0;
  if (typeof n != "object" || typeof i != "object" || n == null || i == null) return !1;
  const r = Object.keys(n), a = Object.keys(i);
  if (r.length !== a.length) return !1;
  for (const s of r)
    if (!Object.prototype.hasOwnProperty.call(i, s) || n[s] !== i[s]) return !1;
  return !0;
}
ut(Cb, "shallowEqual");
function Eb(n, i) {
  return !!(i.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_PRECEDING);
}
ut(Eb, "isElementPreceding");
function _b(n) {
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
ut(_b, "isInDocumentOrder");
function Ju(n, i) {
  return !n[1].element || !i[1].element ? 0 : Eb(n[1].element, i[1].element) ? -1 : 1;
}
ut(Ju, "sortByDocumentPosition");
function Rb(n) {
  return new MutationObserver((r) => {
    for (const a of r)
      if (a.type === "childList") {
        n();
        return;
      }
  });
}
ut(Rb, "getChildListObserver");
var XA = Object.defineProperty, Kg = (n, i) => XA(n, "name", { value: i, configurable: !0 });
function mg(n, i) {
  if (typeof n == "function")
    return n(i);
  n != null && (n.current = i);
}
Kg(mg, "setRef");
function wb(...n) {
  return (i) => {
    let r = !1;
    const a = n.map((s) => {
      const f = mg(s, i);
      return !r && typeof f == "function" && (r = !0), f;
    });
    if (r)
      return () => {
        for (let s = 0; s < a.length; s++) {
          const f = a[s];
          typeof f == "function" ? f() : mg(n[s], null);
        }
      };
  };
}
Kg(wb, "composeRefs");
function Qn(...n) {
  return v.useCallback(wb(...n), n);
}
Kg(Qn, "useComposedRefs");
var ZA = Object.defineProperty, fn = (n, i) => ZA(n, "name", { value: i, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function QA(n, i) {
  const r = v.createContext(i);
  r.displayName = n + "Context";
  const a = /* @__PURE__ */ fn((f) => {
    const { children: d, ...g } = f, m = v.useMemo(() => g, Object.values(g));
    return /* @__PURE__ */ E.jsx(r.Provider, { value: m, children: d });
  }, "Provider");
  a.displayName = n + "Provider";
  function s(f, d = {}) {
    const { optional: g = !1 } = d, m = v.useContext(r);
    if (m) return m;
    if (i !== void 0) return i;
    if (!g)
      throw new Error(`\`${f}\` must be used within \`${n}\``);
  }
  return fn(s, "useContext"), [a, s];
}
fn(QA, "createContext");
// @__NO_SIDE_EFFECTS__
function Tb(n, i = []) {
  let r = [];
  function a(f, d) {
    const g = v.createContext(d);
    g.displayName = f + "Context";
    const m = r.length;
    r = [...r, d];
    const y = /* @__PURE__ */ fn((h) => {
      var O;
      const { scope: S, children: C, ..._ } = h, R = ((O = S == null ? void 0 : S[n]) == null ? void 0 : O[m]) || g, w = v.useMemo(() => _, Object.values(_));
      return /* @__PURE__ */ E.jsx(R.Provider, { value: w, children: C });
    }, "Provider");
    y.displayName = f + "Provider";
    function x(h, S, C = {}) {
      var O;
      const { optional: _ = !1 } = C, R = ((O = S == null ? void 0 : S[n]) == null ? void 0 : O[m]) || g, w = v.useContext(R);
      if (w) return w;
      if (d !== void 0) return d;
      if (!_)
        throw new Error(`\`${h}\` must be used within \`${f}\``);
    }
    return fn(x, "useContext"), [y, x];
  }
  fn(a, "createContext");
  const s = /* @__PURE__ */ fn(() => {
    const f = r.map((d) => v.createContext(d));
    return /* @__PURE__ */ fn(function(g) {
      const m = (g == null ? void 0 : g[n]) || f;
      return v.useMemo(
        () => ({ [`__scope${n}`]: { ...g, [n]: m } }),
        [g, m]
      );
    }, "useScope");
  }, "createScope");
  return s.scopeName = n, [a, Ob(s, ...i)];
}
fn(Tb, "createContextScope");
function Ob(...n) {
  const i = n[0];
  if (n.length === 1) return i;
  const r = /* @__PURE__ */ fn(() => {
    const a = n.map((s) => ({
      useScope: s(),
      scopeName: s.scopeName
    }));
    return /* @__PURE__ */ fn(function(f) {
      const d = a.reduce((g, { useScope: m, scopeName: y }) => {
        const h = m(f)[`__scope${y}`];
        return { ...g, ...h };
      }, {});
      return v.useMemo(() => ({ [`__scope${i.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = i.scopeName, r;
}
fn(Ob, "composeContextScopes");
var KA = Object.defineProperty, kA = (n, i) => KA(n, "name", { value: i, configurable: !0 }), JA = {
  LTR: "ltr"
}, WA = v.createContext(void 0);
function Ab(n) {
  const i = v.useContext(WA);
  return n || i || JA.LTR;
}
kA(Ab, "useDirection");
const eD = ["top", "right", "bottom", "left"], fi = Math.min, yl = Math.max, is = Math.round, Xu = Math.floor, Sl = (n) => ({
  x: n,
  y: n
}), tD = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function Db(n, i, r) {
  return yl(n, fi(i, r));
}
function Cl(n, i) {
  return typeof n == "function" ? n(i) : n;
}
function di(n) {
  return n.split("-")[0];
}
function er(n) {
  return n.split("-")[1];
}
function kg(n) {
  return n === "x" ? "y" : "x";
}
function Jg(n) {
  return n === "y" ? "height" : "width";
}
function $n(n) {
  const i = n[0];
  return i === "t" || i === "b" ? "y" : "x";
}
function Wg(n) {
  return kg($n(n));
}
function nD(n, i, r) {
  r === void 0 && (r = !1);
  const a = er(n), s = Wg(n), f = Jg(s);
  let d = s === "x" ? a === (r ? "end" : "start") ? "right" : "left" : a === "start" ? "bottom" : "top";
  return i.reference[f] > i.floating[f] && (d = os(d)), [d, os(d)];
}
function lD(n) {
  const i = os(n);
  return [vg(n), i, vg(i)];
}
function vg(n) {
  return n.includes("start") ? n.replace("start", "end") : n.replace("end", "start");
}
const T0 = ["left", "right"], O0 = ["right", "left"], iD = ["top", "bottom"], oD = ["bottom", "top"];
function rD(n, i, r) {
  switch (n) {
    case "top":
    case "bottom":
      return r ? i ? O0 : T0 : i ? T0 : O0;
    case "left":
    case "right":
      return i ? iD : oD;
    default:
      return [];
  }
}
function aD(n, i, r, a) {
  const s = er(n);
  let f = rD(di(n), r === "start", a);
  return s && (f = f.map((d) => d + "-" + s), i && (f = f.concat(f.map(vg)))), f;
}
function os(n) {
  const i = di(n);
  return tD[i] + n.slice(i.length);
}
function uD(n) {
  var i, r, a, s;
  return {
    top: (i = n.top) != null ? i : 0,
    right: (r = n.right) != null ? r : 0,
    bottom: (a = n.bottom) != null ? a : 0,
    left: (s = n.left) != null ? s : 0
  };
}
function Nb(n) {
  return typeof n != "number" ? uD(n) : {
    top: n,
    right: n,
    bottom: n,
    left: n
  };
}
function rs(n) {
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
function A0(n, i, r) {
  let {
    reference: a,
    floating: s
  } = n;
  const f = $n(i), d = Wg(i), g = Jg(d), m = di(i), y = f === "y", x = a.x + a.width / 2 - s.width / 2, h = a.y + a.height / 2 - s.height / 2, S = a[g] / 2 - s[g] / 2;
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
  const _ = er(i);
  return _ && (C[d] += S * (_ === "end" ? 1 : -1) * (r && y ? -1 : 1)), C;
}
async function sD(n, i) {
  var r;
  i === void 0 && (i = {});
  const {
    x: a,
    y: s,
    platform: f,
    rects: d,
    elements: g,
    strategy: m
  } = n, {
    boundary: y = "clippingAncestors",
    rootBoundary: x = "viewport",
    elementContext: h = "floating",
    altBoundary: S = !1,
    padding: C = 0
  } = Cl(i, n), _ = Nb(C), w = g[S ? h === "floating" ? "reference" : "floating" : h], O = rs(await f.getClippingRect({
    element: (r = await (f.isElement == null ? void 0 : f.isElement(w))) == null || r ? w : w.contextElement || await (f.getDocumentElement == null ? void 0 : f.getDocumentElement(g.floating)),
    boundary: y,
    rootBoundary: x,
    strategy: m
  })), B = h === "floating" ? {
    x: a,
    y: s,
    width: d.floating.width,
    height: d.floating.height
  } : d.reference, L = await (f.getOffsetParent == null ? void 0 : f.getOffsetParent(g.floating)), M = await (f.isElement == null ? void 0 : f.isElement(L)) && await (f.getScale == null ? void 0 : f.getScale(L)) || {
    x: 1,
    y: 1
  }, z = rs(f.convertOffsetParentRelativeRectToViewportRelativeRect ? await f.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: g,
    rect: B,
    offsetParent: L,
    strategy: m
  }) : B);
  return {
    top: (O.top - z.top + _.top) / M.y,
    bottom: (z.bottom - O.bottom + _.bottom) / M.y,
    left: (O.left - z.left + _.left) / M.x,
    right: (z.right - O.right + _.right) / M.x
  };
}
const cD = 50, fD = async (n, i, r) => {
  const {
    placement: a = "bottom",
    strategy: s = "absolute",
    middleware: f = [],
    platform: d
  } = r, g = d.detectOverflow ? d : {
    ...d,
    detectOverflow: sD
  }, m = await (d.isRTL == null ? void 0 : d.isRTL(i));
  let y = await d.getElementRects({
    reference: n,
    floating: i,
    strategy: s
  }), {
    x,
    y: h
  } = A0(y, a, m), S = a, C = 0;
  const _ = {};
  for (let R = 0; R < f.length; R++) {
    const w = f[R];
    if (!w)
      continue;
    const {
      name: O,
      fn: B
    } = w, {
      x: L,
      y: M,
      data: z,
      reset: $
    } = await B({
      x,
      y: h,
      initialPlacement: a,
      placement: S,
      strategy: s,
      middlewareData: _,
      rects: y,
      platform: g,
      elements: {
        reference: n,
        floating: i
      }
    });
    x = L ?? x, h = M ?? h, _[O] = {
      ..._[O],
      ...z
    }, $ && C < cD && (C++, typeof $ == "object" && ($.placement && (S = $.placement), $.rects && (y = $.rects === !0 ? await d.getElementRects({
      reference: n,
      floating: i,
      strategy: s
    }) : $.rects), {
      x,
      y: h
    } = A0(y, S, m)), R = -1);
  }
  return {
    x,
    y: h,
    placement: S,
    strategy: s,
    middlewareData: _
  };
}, dD = (n) => ({
  name: "arrow",
  options: n,
  async fn(i) {
    const {
      x: r,
      y: a,
      placement: s,
      rects: f,
      platform: d,
      elements: g,
      middlewareData: m
    } = i, {
      element: y,
      padding: x = 0
    } = Cl(n, i) || {};
    if (y == null)
      return {};
    const h = Nb(x), S = {
      x: r,
      y: a
    }, C = Wg(s), _ = Jg(C), R = await d.getDimensions(y), w = C === "y", O = w ? "top" : "left", B = w ? "bottom" : "right", L = w ? "clientHeight" : "clientWidth", M = f.reference[_] + f.reference[C] - S[C] - f.floating[_], z = S[C] - f.reference[C], $ = await (d.getOffsetParent == null ? void 0 : d.getOffsetParent(y));
    let V = $ ? $[L] : 0;
    (!V || !await (d.isElement == null ? void 0 : d.isElement($))) && (V = g.floating[L] || f.floating[_]);
    const F = M / 2 - z / 2, K = V / 2 - R[_] / 2 - 1, W = fi(h[O], K), se = fi(h[B], K), oe = V - R[_] - se, Z = V / 2 - R[_] / 2 + F, le = Db(W, Z, oe), de = !m.arrow && er(s) != null && Z !== le && f.reference[_] / 2 - (Z < W ? W : se) - R[_] / 2 < 0, Y = de ? Z < W ? Z - W : Z - oe : 0;
    return {
      [C]: S[C] + Y,
      data: {
        [C]: le,
        centerOffset: Z - le - Y,
        ...de && {
          alignmentOffset: Y
        }
      },
      reset: de
    };
  }
}), gD = function(n) {
  return n === void 0 && (n = {}), {
    name: "flip",
    options: n,
    async fn(i) {
      var r, a;
      const {
        placement: s,
        middlewareData: f,
        rects: d,
        initialPlacement: g,
        platform: m,
        elements: y
      } = i, {
        mainAxis: x = !0,
        crossAxis: h = !0,
        fallbackPlacements: S,
        fallbackStrategy: C = "bestFit",
        fallbackAxisSideDirection: _ = "none",
        flipAlignment: R = !0,
        ...w
      } = Cl(n, i);
      if ((r = f.arrow) != null && r.alignmentOffset)
        return {};
      const O = di(s), B = $n(g), L = di(g) === g, M = await (m.isRTL == null ? void 0 : m.isRTL(y.floating)), z = S || (L || !R ? [os(g)] : lD(g)), $ = _ !== "none";
      !S && $ && z.push(...aD(g, R, _, M));
      const V = [g, ...z], F = await m.detectOverflow(i, w), K = [];
      let W = ((a = f.flip) == null ? void 0 : a.overflows) || [];
      if (x && K.push(F[O]), h) {
        const le = nD(s, d, M);
        K.push(F[le[0]], F[le[1]]);
      }
      if (W = [...W, {
        placement: s,
        overflows: K
      }], !K.every((le) => le <= 0)) {
        var se, oe;
        const le = (((se = f.flip) == null ? void 0 : se.index) || 0) + 1, de = V[le];
        if (de && (!(h === "alignment" ? B !== $n(de) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        W.every((Q) => $n(Q.placement) === B ? Q.overflows[0] > 0 : !0)))
          return {
            data: {
              index: le,
              overflows: W
            },
            reset: {
              placement: de
            }
          };
        let Y = (oe = W.filter((te) => te.overflows[0] <= 0).sort((te, Q) => te.overflows[1] - Q.overflows[1])[0]) == null ? void 0 : oe.placement;
        if (!Y)
          switch (C) {
            case "bestFit": {
              var Z;
              const te = (Z = W.filter((Q) => {
                if ($) {
                  const ce = $n(Q.placement);
                  return ce === B || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  ce === "y";
                }
                return !0;
              }).map((Q) => [Q.placement, Q.overflows.filter((ce) => ce > 0).reduce((ce, ne) => ce + ne, 0)]).sort((Q, ce) => Q[1] - ce[1])[0]) == null ? void 0 : Z[0];
              te && (Y = te);
              break;
            }
            case "initialPlacement":
              Y = g;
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
function D0(n, i) {
  return {
    top: n.top - i.height,
    right: n.right - i.width,
    bottom: n.bottom - i.height,
    left: n.left - i.width
  };
}
function N0(n) {
  return eD.some((i) => n[i] >= 0);
}
const pD = function(n) {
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
          }), g = D0(d, r.reference);
          return {
            data: {
              referenceHiddenOffsets: g,
              referenceHidden: N0(g)
            }
          };
        }
        case "escaped": {
          const d = await a.detectOverflow(i, {
            ...f,
            altBoundary: !0
          }), g = D0(d, r.floating);
          return {
            data: {
              escapedOffsets: g,
              escaped: N0(g)
            }
          };
        }
        default:
          return {};
      }
    }
  };
}, Mb = /* @__PURE__ */ new Set(["left", "top"]);
async function mD(n, i) {
  const {
    placement: r,
    platform: a,
    elements: s
  } = n, f = await (a.isRTL == null ? void 0 : a.isRTL(s.floating)), d = di(r), g = er(r), m = $n(r) === "y", y = Mb.has(d) ? -1 : 1, x = f && m ? -1 : 1, h = Cl(i, n);
  let {
    mainAxis: S,
    crossAxis: C,
    alignmentAxis: _
  } = typeof h == "number" ? {
    mainAxis: h,
    crossAxis: 0,
    alignmentAxis: null
  } : {
    mainAxis: h.mainAxis || 0,
    crossAxis: h.crossAxis || 0,
    alignmentAxis: h.alignmentAxis
  };
  return g && typeof _ == "number" && (C = g === "end" ? _ * -1 : _), m ? {
    x: C * x,
    y: S * y
  } : {
    x: S * y,
    y: C * x
  };
}
const vD = function(n) {
  return n === void 0 && (n = 0), {
    name: "offset",
    options: n,
    async fn(i) {
      var r, a;
      const {
        x: s,
        y: f,
        placement: d,
        middlewareData: g
      } = i, m = await mD(i, n);
      return d === ((r = g.offset) == null ? void 0 : r.placement) && (a = g.arrow) != null && a.alignmentOffset ? {} : {
        x: s + m.x,
        y: f + m.y,
        data: {
          ...m,
          placement: d
        }
      };
    }
  };
}, hD = function(n) {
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
        crossAxis: g = !1,
        limiter: m = {
          fn: (B) => {
            let {
              x: L,
              y: M
            } = B;
            return {
              x: L,
              y: M
            };
          }
        },
        ...y
      } = Cl(n, i), x = {
        x: r,
        y: a
      }, h = await f.detectOverflow(i, y), S = $n(s), C = kg(S);
      let _ = x[C], R = x[S];
      const w = (B, L) => Db(L + h[B === "y" ? "top" : "left"], L, L - h[B === "y" ? "bottom" : "right"]);
      d && (_ = w(C, _)), g && (R = w(S, R));
      const O = m.fn({
        ...i,
        [C]: _,
        [S]: R
      });
      return {
        ...O,
        data: {
          x: O.x - r,
          y: O.y - a,
          enabled: {
            [C]: d,
            [S]: g
          }
        }
      };
    }
  };
}, yD = function(n) {
  return n === void 0 && (n = {}), {
    options: n,
    fn(i) {
      var r, a;
      const {
        x: s,
        y: f,
        placement: d,
        rects: g,
        middlewareData: m
      } = i, {
        offset: y = 0,
        mainAxis: x = !0,
        crossAxis: h = !0
      } = Cl(n, i), S = {
        x: s,
        y: f
      }, C = $n(d), _ = kg(C);
      let R = S[_], w = S[C];
      const O = Cl(y, i), B = typeof O == "number" ? {
        mainAxis: O,
        crossAxis: 0
      } : {
        mainAxis: (r = O.mainAxis) != null ? r : 0,
        crossAxis: (a = O.crossAxis) != null ? a : 0
      };
      if (x) {
        const z = _ === "y" ? "height" : "width", $ = g.reference[_] - g.floating[z] + B.mainAxis, V = g.reference[_] + g.reference[z] - B.mainAxis;
        R < $ ? R = $ : R > V && (R = V);
      }
      if (h) {
        var L, M;
        const z = _ === "y" ? "width" : "height", $ = Mb.has(di(d)), V = g.reference[C] - g.floating[z] + ($ && ((L = m.offset) == null ? void 0 : L[C]) || 0) + ($ ? 0 : B.crossAxis), F = g.reference[C] + g.reference[z] + ($ ? 0 : ((M = m.offset) == null ? void 0 : M[C]) || 0) - ($ ? B.crossAxis : 0);
        w < V ? w = V : w > F && (w = F);
      }
      return {
        [_]: R,
        [C]: w
      };
    }
  };
}, SD = function(n) {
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
        ...g
      } = Cl(n, i), m = await s.detectOverflow(i, g), y = di(r), x = er(r), h = $n(r) === "y", {
        width: S,
        height: C
      } = a.floating;
      let _, R;
      y === "top" || y === "bottom" ? (_ = y, R = x === (await (s.isRTL == null ? void 0 : s.isRTL(f.floating)) ? "start" : "end") ? "left" : "right") : (R = y, _ = x === "end" ? "top" : "bottom");
      const w = C - m.top - m.bottom, O = S - m.left - m.right, B = fi(C - m[_], w), L = fi(S - m[R], O), M = i.middlewareData.shift, z = !M;
      let $ = B, V = L;
      M != null && M.enabled.x && (V = O), M != null && M.enabled.y && ($ = w), z && !x && (h ? V = S - 2 * yl(m.left, m.right) : $ = C - 2 * yl(m.top, m.bottom)), await d({
        ...i,
        availableWidth: V,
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
function Ss() {
  return typeof window < "u";
}
function tr(n) {
  return zb(n) ? (n.nodeName || "").toLowerCase() : "#document";
}
function Ht(n) {
  var i;
  return (n == null || (i = n.ownerDocument) == null ? void 0 : i.defaultView) || window;
}
function Ol(n) {
  var i;
  return (i = (zb(n) ? n.ownerDocument : n.document) || window.document) == null ? void 0 : i.documentElement;
}
function zb(n) {
  return Ss() ? n instanceof Node || n instanceof Ht(n).Node : !1;
}
function Pn(n) {
  return Ss() ? n instanceof Element || n instanceof Ht(n).Element : !1;
}
function pi(n) {
  return Ss() ? n instanceof HTMLElement || n instanceof Ht(n).HTMLElement : !1;
}
function M0(n) {
  return !Ss() || typeof ShadowRoot > "u" ? !1 : n instanceof ShadowRoot || n instanceof Ht(n).ShadowRoot;
}
function xs(n) {
  const {
    overflow: i,
    overflowX: r,
    overflowY: a,
    display: s
  } = Gn(n);
  return /auto|scroll|overlay|hidden|clip/.test(i + a + r) && s !== "inline" && s !== "contents";
}
function xD(n) {
  return /^(table|td|th)$/.test(tr(n));
}
function bs(n) {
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
const bD = /transform|translate|scale|rotate|perspective|filter/, CD = /paint|layout|strict|content/, Bi = (n) => !!n && n !== "none";
let $d;
function ep(n) {
  const i = Pn(n) ? Gn(n) : n;
  return Bi(i.transform) || Bi(i.translate) || Bi(i.scale) || Bi(i.rotate) || Bi(i.perspective) || !tp() && (Bi(i.backdropFilter) || Bi(i.filter)) || bD.test(i.willChange || "") || CD.test(i.contain || "");
}
function ED(n) {
  let i = Fi(n);
  for (; pi(i) && !na(i); ) {
    if (ep(i))
      return i;
    if (bs(i))
      return null;
    i = Fi(i);
  }
  return null;
}
function tp() {
  return $d == null && ($d = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), $d;
}
function na(n) {
  return /^(html|body|#document)$/.test(tr(n));
}
function Gn(n) {
  return Ht(n).getComputedStyle(n);
}
function Cs(n) {
  return Pn(n) ? {
    scrollLeft: n.scrollLeft,
    scrollTop: n.scrollTop
  } : {
    scrollLeft: n.scrollX,
    scrollTop: n.scrollY
  };
}
function Fi(n) {
  if (tr(n) === "html")
    return n;
  const i = (
    // Step into the shadow DOM of the parent of a slotted node.
    n.assignedSlot || // DOM Element detected.
    n.parentNode || // ShadowRoot detected.
    M0(n) && n.host || // Fallback.
    Ol(n)
  );
  return M0(i) ? i.host : i;
}
function jb(n) {
  const i = Fi(n);
  return na(i) ? (n.ownerDocument || n).body : pi(i) && xs(i) ? i : jb(i);
}
function la(n, i, r) {
  var a;
  i === void 0 && (i = []), r === void 0 && (r = !0);
  const s = jb(n), f = s === ((a = n.ownerDocument) == null ? void 0 : a.body), d = Ht(s);
  if (f) {
    const g = hg(d);
    return i.concat(d, d.visualViewport || [], xs(s) ? s : [], g && r ? la(g) : []);
  } else
    return i.concat(s, la(s, [], r));
}
function hg(n) {
  return n.parent && Object.getPrototypeOf(n.parent) ? n.frameElement : null;
}
function Hb(n) {
  const i = Gn(n);
  let r = parseFloat(i.width) || 0, a = parseFloat(i.height) || 0;
  const s = pi(n), f = s ? n.offsetWidth : r, d = s ? n.offsetHeight : a, g = is(r) !== f || is(a) !== d;
  return g && (r = f, a = d), {
    width: r,
    height: a,
    $: g
  };
}
function np(n) {
  return Pn(n) ? n : n.contextElement;
}
function Zo(n) {
  const i = np(n);
  if (!pi(i))
    return Sl(1);
  const r = i.getBoundingClientRect(), {
    width: a,
    height: s,
    $: f
  } = Hb(i);
  let d = (f ? is(r.width) : r.width) / a, g = (f ? is(r.height) : r.height) / s;
  return (!d || !Number.isFinite(d)) && (d = 1), (!g || !Number.isFinite(g)) && (g = 1), {
    x: d,
    y: g
  };
}
const _D = /* @__PURE__ */ Sl(0);
function Lb(n) {
  const i = Ht(n);
  return !tp() || !i.visualViewport ? _D : {
    x: i.visualViewport.offsetLeft,
    y: i.visualViewport.offsetTop
  };
}
function RD(n, i, r) {
  return i === void 0 && (i = !1), !!r && i && r === Ht(n);
}
function Yi(n, i, r, a) {
  i === void 0 && (i = !1), r === void 0 && (r = !1);
  const s = n.getBoundingClientRect(), f = np(n);
  let d = Sl(1);
  i && (a ? Pn(a) && (d = Zo(a)) : d = Zo(n));
  const g = RD(f, r, a) ? Lb(f) : Sl(0);
  let m = (s.left + g.x) / d.x, y = (s.top + g.y) / d.y, x = s.width / d.x, h = s.height / d.y;
  if (f && a) {
    const S = Ht(f), C = Pn(a) ? Ht(a) : a;
    let _ = S, R = hg(_);
    for (; R && C !== _; ) {
      const w = Zo(R), O = R.getBoundingClientRect(), B = Gn(R), L = O.left + (R.clientLeft + parseFloat(B.paddingLeft)) * w.x, M = O.top + (R.clientTop + parseFloat(B.paddingTop)) * w.y;
      m *= w.x, y *= w.y, x *= w.x, h *= w.y, m += L, y += M, _ = Ht(R), R = hg(_);
    }
  }
  return rs({
    width: x,
    height: h,
    x: m,
    y
  });
}
function Es(n, i) {
  const r = Cs(n).scrollLeft;
  return i ? i.left + r : Yi(Ol(n)).left + r;
}
function Vb(n, i) {
  const r = n.getBoundingClientRect(), a = r.left + i.scrollLeft - Es(n, r), s = r.top + i.scrollTop;
  return {
    x: a,
    y: s
  };
}
function wD(n) {
  let {
    elements: i,
    rect: r,
    offsetParent: a,
    strategy: s
  } = n;
  const f = s === "fixed", d = Ol(a), g = i ? bs(i.floating) : !1;
  if (a === d || g && f)
    return r;
  let m = {
    scrollLeft: 0,
    scrollTop: 0
  }, y = Sl(1);
  const x = Sl(0), h = pi(a);
  if ((h || !f) && ((tr(a) !== "body" || xs(d)) && (m = Cs(a)), h)) {
    const C = Yi(a);
    y = Zo(a), x.x = C.x + a.clientLeft, x.y = C.y + a.clientTop;
  }
  const S = d && !h && !f ? Vb(d, m) : Sl(0);
  return {
    width: r.width * y.x,
    height: r.height * y.y,
    x: r.x * y.x - m.scrollLeft * y.x + x.x + S.x,
    y: r.y * y.y - m.scrollTop * y.y + x.y + S.y
  };
}
function TD(n) {
  return n.getClientRects ? Array.from(n.getClientRects()) : [];
}
function OD(n) {
  const i = Cs(n), r = n.ownerDocument.body, a = yl(n.scrollWidth, n.clientWidth, r.scrollWidth, r.clientWidth), s = yl(n.scrollHeight, n.clientHeight, r.scrollHeight, r.clientHeight);
  let f = -i.scrollLeft + Es(n);
  const d = -i.scrollTop;
  return Gn(r).direction === "rtl" && (f += yl(n.clientWidth, r.clientWidth) - a), {
    width: a,
    height: s,
    x: f,
    y: d
  };
}
const AD = 25;
function DD(n, i, r) {
  r === void 0 && (r = "viewport");
  const a = r === "layoutViewport", s = Ht(n), f = Ol(n), d = s.visualViewport;
  let g = f.clientWidth, m = f.clientHeight, y = 0, x = 0;
  if (d) {
    const S = !tp() || i === "fixed";
    a ? S || (y = -d.offsetLeft, x = -d.offsetTop) : (g = d.width, m = d.height, S && (y = d.offsetLeft, x = d.offsetTop));
  }
  if (Es(f) <= 0) {
    const S = f.ownerDocument, C = S.body, _ = getComputedStyle(C), R = S.compatMode === "CSS1Compat" && parseFloat(_.marginLeft) + parseFloat(_.marginRight) || 0, w = Math.abs(f.clientWidth - C.clientWidth - R), O = getComputedStyle(f).scrollbarGutter === "stable both-edges" ? w / 2 : w;
    O <= AD && (g -= O);
  }
  return {
    width: g,
    height: m,
    x: y,
    y: x
  };
}
function ND(n, i) {
  const r = Yi(n, !0, i === "fixed"), a = r.top + n.clientTop, s = r.left + n.clientLeft, f = Zo(n), d = n.clientWidth * f.x, g = n.clientHeight * f.y, m = s * f.x, y = a * f.y;
  return {
    width: d,
    height: g,
    x: m,
    y
  };
}
function z0(n, i, r) {
  let a;
  if (i === "viewport" || i === "layoutViewport")
    a = DD(n, r, i);
  else if (i === "document")
    a = OD(Ol(n));
  else if (Pn(i))
    a = ND(i, r);
  else {
    const s = Lb(n);
    a = {
      x: i.x - s.x,
      y: i.y - s.y,
      width: i.width,
      height: i.height
    };
  }
  return rs(a);
}
function MD(n, i) {
  const r = i.get(n);
  if (r)
    return r;
  let a = la(n, [], !1).filter((g) => Pn(g) && tr(g) !== "body"), s = null;
  const f = Gn(n).position === "fixed";
  let d = f ? Fi(n) : n;
  for (; Pn(d) && !na(d); ) {
    const g = Gn(d), m = ep(d), y = s ? s.position : f ? "fixed" : "";
    !m && (y === "fixed" || y === "absolute" && g.position === "static") ? a = a.filter((h) => h !== d) : s = g, d = Fi(d);
  }
  return i.set(n, a), a;
}
function zD(n) {
  let {
    element: i,
    boundary: r,
    rootBoundary: a,
    strategy: s
  } = n;
  const d = [...r === "clippingAncestors" ? bs(i) ? [] : MD(i, this._c) : [].concat(r), a], g = z0(i, d[0], s);
  let m = g.top, y = g.right, x = g.bottom, h = g.left;
  for (let S = 1; S < d.length; S++) {
    const C = z0(i, d[S], s);
    m = yl(C.top, m), y = fi(C.right, y), x = fi(C.bottom, x), h = yl(C.left, h);
  }
  return {
    width: y - h,
    height: x - m,
    x: h,
    y: m
  };
}
function jD(n) {
  const {
    width: i,
    height: r
  } = Hb(n);
  return {
    width: i,
    height: r
  };
}
function HD(n, i, r) {
  const a = pi(i), s = Ol(i), f = r === "fixed", d = Yi(n, !0, f, i);
  let g = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const m = Sl(0);
  if ((a || !f) && ((tr(i) !== "body" || xs(s)) && (g = Cs(i)), a)) {
    const S = Yi(i, !0, f, i);
    m.x = S.x + i.clientLeft, m.y = S.y + i.clientTop;
  }
  !a && s && (m.x = Es(s));
  const y = s && !a && !f ? Vb(s, g) : Sl(0), x = d.left + g.scrollLeft - m.x - y.x, h = d.top + g.scrollTop - m.y - y.y;
  return {
    x,
    y: h,
    width: d.width,
    height: d.height
  };
}
function Bd(n) {
  return Gn(n).position === "static";
}
function j0(n, i) {
  if (!pi(n) || Gn(n).position === "fixed")
    return null;
  if (i)
    return i(n);
  let r = n.offsetParent;
  return Ol(n) === r && (r = r.ownerDocument.body), r;
}
function Ub(n, i) {
  const r = Ht(n);
  if (bs(n))
    return r;
  if (!pi(n)) {
    let s = Fi(n);
    for (; s && !na(s); ) {
      if (Pn(s) && !Bd(s))
        return s;
      s = Fi(s);
    }
    return r;
  }
  let a = j0(n, i);
  for (; a && xD(a) && Bd(a); )
    a = j0(a, i);
  return a && na(a) && Bd(a) && !ep(a) ? r : a || ED(n) || r;
}
const LD = async function(n) {
  const i = this.getOffsetParent || Ub, r = this.getDimensions, a = await r(n.floating);
  return {
    reference: HD(n.reference, await i(n.floating), n.strategy),
    floating: {
      x: 0,
      y: 0,
      width: a.width,
      height: a.height
    }
  };
};
function VD(n) {
  return Gn(n).direction === "rtl";
}
const UD = {
  convertOffsetParentRelativeRectToViewportRelativeRect: wD,
  getDocumentElement: Ol,
  getClippingRect: zD,
  getOffsetParent: Ub,
  getElementRects: LD,
  getClientRects: TD,
  getDimensions: jD,
  getScale: Zo,
  isElement: Pn,
  isRTL: VD
};
function $b(n, i) {
  return n.x === i.x && n.y === i.y && n.width === i.width && n.height === i.height;
}
function $D(n, i, r) {
  let a = null, s;
  const f = Ol(n);
  function d() {
    var x;
    clearTimeout(s), (x = a) == null || x.disconnect(), a = null;
  }
  function g(x, h) {
    x === void 0 && (x = !1), h === void 0 && (h = 1), d();
    const S = n.getBoundingClientRect(), {
      left: C,
      top: _,
      width: R,
      height: w
    } = S;
    if (x || i(), !R || !w)
      return;
    const O = Xu(_), B = Xu(f.clientWidth - (C + R)), L = Xu(f.clientHeight - (_ + w)), M = Xu(C), $ = {
      rootMargin: -O + "px " + -B + "px " + -L + "px " + -M + "px",
      threshold: yl(0, fi(1, h)) || 1
    };
    let V = !0;
    function F(K) {
      const W = K[0].intersectionRatio;
      if (!$b(S, n.getBoundingClientRect()))
        return g();
      if (W !== h) {
        if (!V)
          return g();
        W ? g(!1, W) : s = setTimeout(() => {
          g(!1, 1e-7);
        }, 1e3);
      }
      V = !1;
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
  const m = Ht(n), y = () => g(r);
  return m.addEventListener("resize", y), g(!0), () => {
    m.removeEventListener("resize", y), d();
  };
}
function BD(n, i, r, a) {
  a === void 0 && (a = {});
  const {
    ancestorScroll: s = !0,
    ancestorResize: f = !0,
    elementResize: d = typeof ResizeObserver == "function",
    layoutShift: g = typeof IntersectionObserver == "function",
    animationFrame: m = !1
  } = a, y = np(n), x = s || f ? [...y ? la(y) : [], ...i ? la(i) : []] : [];
  x.forEach((O) => {
    s && O.addEventListener("scroll", r), f && O.addEventListener("resize", r);
  });
  const h = y && g ? $D(y, r, f) : null;
  let S = -1, C = null;
  d && (C = new ResizeObserver((O) => {
    let [B] = O;
    B && B.target === y && C && i && (C.unobserve(i), cancelAnimationFrame(S), S = requestAnimationFrame(() => {
      var L;
      (L = C) == null || L.observe(i);
    })), r();
  }), y && !m && C.observe(y), i && C.observe(i));
  let _, R = m ? Yi(n) : null;
  m && w();
  function w() {
    const O = Yi(n);
    R && !$b(R, O) && r(), R = O, _ = requestAnimationFrame(w);
  }
  return r(), () => {
    var O;
    x.forEach((B) => {
      s && B.removeEventListener("scroll", r), f && B.removeEventListener("resize", r);
    }), h == null || h(), (O = C) == null || O.disconnect(), C = null, m && cancelAnimationFrame(_);
  };
}
const PD = vD, GD = hD, ID = gD, qD = SD, FD = pD, H0 = dD, YD = yD, XD = (n, i, r) => {
  const a = /* @__PURE__ */ new Map(), s = r ?? {}, f = {
    ...UD,
    ...s.platform,
    _c: a
  };
  return fD(n, i, {
    ...s,
    platform: f
  });
};
var ZD = typeof document < "u", QD = function() {
}, Wu = ZD ? v.useLayoutEffect : QD;
function as(n, i) {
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
        if (!as(n[a], i[a]))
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
      if (!(f === "_owner" && n.$$typeof) && !as(n[f], i[f]))
        return !1;
    }
    return !0;
  }
  return n !== n && i !== i;
}
function Bb(n) {
  return typeof window > "u" ? 1 : (n.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function L0(n, i) {
  const r = Bb(n);
  return Math.round(i * r) / r;
}
function Pd(n) {
  const i = v.useRef(n);
  return Wu(() => {
    i.current = n;
  }), i;
}
function KD(n) {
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
    transform: g = !0,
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
  as(S, a) || C(a);
  const [_, R] = v.useState(null), [w, O] = v.useState(null), B = v.useCallback((Q) => {
    Q !== $.current && ($.current = Q, R(Q));
  }, []), L = v.useCallback((Q) => {
    Q !== V.current && (V.current = Q, O(Q));
  }, []), M = f || _, z = d || w, $ = v.useRef(null), V = v.useRef(null), F = v.useRef(x), K = m != null, W = Pd(m), se = Pd(s), oe = Pd(y), Z = v.useCallback(() => {
    if (!$.current || !V.current)
      return;
    const Q = {
      placement: i,
      strategy: r,
      middleware: S
    };
    se.current && (Q.platform = se.current), XD($.current, V.current, Q).then((ce) => {
      const ne = {
        ...ce,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: oe.current !== !1
      };
      le.current && !as(F.current, ne) && (F.current = ne, gn.flushSync(() => {
        h(ne);
      }));
    });
  }, [S, i, r, se, oe]);
  Wu(() => {
    y === !1 && F.current.isPositioned && (F.current.isPositioned = !1, h((Q) => ({
      ...Q,
      isPositioned: !1
    })));
  }, [y]);
  const le = v.useRef(!1);
  Wu(() => (le.current = !0, () => {
    le.current = !1;
  }), []), Wu(() => {
    if (M && ($.current = M), z && (V.current = z), M && z) {
      if (W.current)
        return W.current(M, z, Z);
      Z();
    }
  }, [M, z, Z, W, K]);
  const de = v.useMemo(() => ({
    reference: $,
    floating: V,
    setReference: B,
    setFloating: L
  }), [B, L]), Y = v.useMemo(() => ({
    reference: M,
    floating: z
  }), [M, z]), te = v.useMemo(() => {
    const Q = {
      position: r,
      left: 0,
      top: 0
    };
    if (!Y.floating)
      return Q;
    const ce = L0(Y.floating, x.x), ne = L0(Y.floating, x.y);
    return g ? {
      ...Q,
      transform: "translate(" + ce + "px, " + ne + "px)",
      ...Bb(Y.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: r,
      left: ce,
      top: ne
    };
  }, [r, g, Y.floating, x.x, x.y]);
  return v.useMemo(() => ({
    ...x,
    update: Z,
    refs: de,
    elements: Y,
    floatingStyles: te
  }), [x, Z, de, Y, te]);
}
const kD = (n) => {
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
      return a && i(a) ? a.current != null ? H0({
        element: a.current,
        padding: s
      }).fn(r) : {} : a ? H0({
        element: a,
        padding: s
      }).fn(r) : {};
    }
  };
}, JD = (n, i) => {
  const r = PD(n);
  return {
    name: r.name,
    fn: r.fn,
    options: [n, i]
  };
}, WD = (n, i) => {
  const r = GD(n);
  return {
    name: r.name,
    fn: r.fn,
    options: [n, i]
  };
}, e2 = (n, i) => ({
  fn: YD(n).fn,
  options: [n, i]
}), t2 = (n, i) => {
  const r = ID(n);
  return {
    name: r.name,
    fn: r.fn,
    options: [n, i]
  };
}, n2 = (n, i) => {
  const r = qD(n);
  return {
    name: r.name,
    fn: r.fn,
    options: [n, i]
  };
}, l2 = (n, i) => {
  const r = FD(n);
  return {
    name: r.name,
    fn: r.fn,
    options: [n, i]
  };
}, i2 = (n, i) => {
  const r = kD(n);
  return {
    name: r.name,
    fn: r.fn,
    options: [n, i]
  };
};
var o2 = Object.defineProperty, lp = (n, i) => o2(n, "name", { value: i, configurable: !0 });
function yg(n, i) {
  if (typeof n == "function")
    return n(i);
  n != null && (n.current = i);
}
lp(yg, "setRef");
function Pb(...n) {
  return (i) => {
    let r = !1;
    const a = n.map((s) => {
      const f = yg(s, i);
      return !r && typeof f == "function" && (r = !0), f;
    });
    if (r)
      return () => {
        for (let s = 0; s < a.length; s++) {
          const f = a[s];
          typeof f == "function" ? f() : yg(n[s], null);
        }
      };
  };
}
lp(Pb, "composeRefs");
function _s(...n) {
  return v.useCallback(Pb(...n), n);
}
lp(_s, "useComposedRefs");
var r2 = Object.defineProperty, dn = (n, i) => r2(n, "name", { value: i, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function a2(n, i) {
  const r = v.createContext(i);
  r.displayName = n + "Context";
  const a = /* @__PURE__ */ dn((f) => {
    const { children: d, ...g } = f, m = v.useMemo(() => g, Object.values(g));
    return /* @__PURE__ */ E.jsx(r.Provider, { value: m, children: d });
  }, "Provider");
  a.displayName = n + "Provider";
  function s(f, d = {}) {
    const { optional: g = !1 } = d, m = v.useContext(r);
    if (m) return m;
    if (i !== void 0) return i;
    if (!g)
      throw new Error(`\`${f}\` must be used within \`${n}\``);
  }
  return dn(s, "useContext"), [a, s];
}
dn(a2, "createContext");
// @__NO_SIDE_EFFECTS__
function Gb(n, i = []) {
  let r = [];
  function a(f, d) {
    const g = v.createContext(d);
    g.displayName = f + "Context";
    const m = r.length;
    r = [...r, d];
    const y = /* @__PURE__ */ dn((h) => {
      var O;
      const { scope: S, children: C, ..._ } = h, R = ((O = S == null ? void 0 : S[n]) == null ? void 0 : O[m]) || g, w = v.useMemo(() => _, Object.values(_));
      return /* @__PURE__ */ E.jsx(R.Provider, { value: w, children: C });
    }, "Provider");
    y.displayName = f + "Provider";
    function x(h, S, C = {}) {
      var O;
      const { optional: _ = !1 } = C, R = ((O = S == null ? void 0 : S[n]) == null ? void 0 : O[m]) || g, w = v.useContext(R);
      if (w) return w;
      if (d !== void 0) return d;
      if (!_)
        throw new Error(`\`${h}\` must be used within \`${f}\``);
    }
    return dn(x, "useContext"), [y, x];
  }
  dn(a, "createContext");
  const s = /* @__PURE__ */ dn(() => {
    const f = r.map((d) => v.createContext(d));
    return /* @__PURE__ */ dn(function(g) {
      const m = (g == null ? void 0 : g[n]) || f;
      return v.useMemo(
        () => ({ [`__scope${n}`]: { ...g, [n]: m } }),
        [g, m]
      );
    }, "useScope");
  }, "createScope");
  return s.scopeName = n, [a, Ib(s, ...i)];
}
dn(Gb, "createContextScope");
function Ib(...n) {
  const i = n[0];
  if (n.length === 1) return i;
  const r = /* @__PURE__ */ dn(() => {
    const a = n.map((s) => ({
      useScope: s(),
      scopeName: s.scopeName
    }));
    return /* @__PURE__ */ dn(function(f) {
      const d = a.reduce((g, { useScope: m, scopeName: y }) => {
        const h = m(f)[`__scope${y}`];
        return { ...g, ...h };
      }, {});
      return v.useMemo(() => ({ [`__scope${i.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return r.scopeName = i.scopeName, r;
}
dn(Ib, "composeContextScopes");
var u2 = Object.defineProperty, Kn = (n, i) => u2(n, "name", { value: i, configurable: !0 }), V0 = Lt[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function qb(n) {
  const i = v.forwardRef((r, a) => {
    let { children: s, ...f } = r, d = null, g = !1;
    const m = [];
    s = gi(s), v.Children.forEach(s, (S) => {
      var C;
      if (Zb(S)) {
        g = !0;
        const _ = S;
        let R = "child" in _.props ? _.props.child : _.props.children;
        for (; wl(R) && typeof V0 == "function"; )
          R = V0(R._payload);
        d = c2(_, R), m.push((C = d == null ? void 0 : d.props) == null ? void 0 : C.children);
      } else
        m.push(S);
    }), d ? d = v.cloneElement(d, void 0, m) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !g && v.Children.count(s) === 1 && v.isValidElement(s) && (d = s)
    );
    const y = d ? Xb(d) : void 0, x = _s(a, y);
    if (!d) {
      if (s || s === 0)
        throw new Error(
          g ? d2(n) : f2(n)
        );
      return s;
    }
    const h = Yb(f, d.props ?? {});
    return d.type !== v.Fragment && (h.ref = a ? x : y), v.cloneElement(d, h);
  });
  return i.displayName = `${n}.Slot`, i;
}
Kn(qb, "createSlot");
var Fb = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function s2(n) {
  const i = /* @__PURE__ */ Kn((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return i.displayName = `${n}.Slottable`, i.__radixId = Fb, i;
}
Kn(s2, "createSlottable");
var c2 = /* @__PURE__ */ Kn((n, i) => "child" in n.props ? v.isValidElement(i) ? v.cloneElement(i, void 0, n.props.children(i.props.children)) : null : v.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function Yb(n, i) {
  const r = { ...i };
  for (const a in i) {
    const s = n[a], f = i[a];
    /^on[A-Z]/.test(a) ? s && f ? r[a] = (...g) => {
      const m = f(...g);
      return s(...g), m;
    } : s && (r[a] = s) : a === "style" ? r[a] = { ...s, ...f } : a === "className" ? r[a] = [s, f].filter(Boolean).join(" ") : a === "aria-describedby" && (r[a] = Qb(f, s));
  }
  return { ...n, ...r };
}
Kn(Yb, "mergeProps");
function Xb(n) {
  var a, s;
  let i = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? n.ref : (i = (s = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
Kn(Xb, "getElementRef");
function Zb(n) {
  return v.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === Fb;
}
Kn(Zb, "isSlottable");
function Qb(...n) {
  const i = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of String(r).trim().split(/\s+/))
        a && i.add(a);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
Kn(Qb, "concatAriaDescribedby");
var f2 = /* @__PURE__ */ Kn((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), d2 = /* @__PURE__ */ Kn((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), g2 = Object.defineProperty, p2 = (n, i) => g2(n, "name", { value: i, configurable: !0 }), m2 = [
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
], Kb = m2.reduce((n, i) => {
  const r = /* @__PURE__ */ qb(`Primitive.${i}`), a = v.forwardRef((s, f) => {
    const { asChild: d, ...g } = s, m = d ? r : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ E.jsx(m, { ...g, ref: f });
  });
  return a.displayName = `Primitive.${i}`, { ...n, [i]: a };
}, {});
function v2(n, i) {
  n && gn.flushSync(() => n.dispatchEvent(i));
}
p2(v2, "dispatchDiscreteCustomEvent");
var h2 = Object.defineProperty, y2 = (n, i) => h2(n, "name", { value: i, configurable: !0 });
function kb(n) {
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
          let g, m;
          if ("borderBoxSize" in d) {
            const y = d.borderBoxSize, x = Array.isArray(y) ? y[0] : y;
            g = x.inlineSize, m = x.blockSize;
          } else
            g = n.offsetWidth, m = n.offsetHeight;
          r({ width: g, height: m });
        });
      });
      return s.observe(n, { box: "border-box" }), () => {
        window.cancelAnimationFrame(a), s.unobserve(n);
      };
    } else
      r(void 0);
  }, [n]), i;
}
y2(kb, "useSize");
var S2 = Object.defineProperty, ui = (n, i) => S2(n, "name", { value: i, configurable: !0 }), U0 = {
  Partial: "partial"
}, $0 = {
  Optimized: "optimized",
  Always: "always"
}, Jb = "Popper", [Wb, e1] = /* @__PURE__ */ Gb(Jb), [x2, t1] = Wb(Jb), b2 = /* @__PURE__ */ ui((n) => {
  const { __scopePopper: i, children: r } = n, [a, s] = v.useState(null), [f, d] = v.useState(void 0);
  return /* @__PURE__ */ E.jsx(
    x2,
    {
      scope: i,
      anchor: a,
      onAnchorChange: s,
      placementState: f,
      setPlacementState: d,
      children: r
    }
  );
}, "Popper"), C2 = "PopperAnchor", E2 = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ ui(function(i, r) {
    const { __scopePopper: a, virtualRef: s, ...f } = i, d = t1(C2, a), g = v.useRef(null), m = d.onAnchorChange, y = v.useCallback(
      (R) => {
        g.current = R, R && m(R);
      },
      [m]
    ), x = _s(r, y), h = v.useRef(null);
    v.useEffect(() => {
      if (!s)
        return;
      const R = h.current;
      h.current = s.current, R !== h.current && m(h.current);
    });
    const S = d.placementState && Rs(d.placementState), C = S == null ? void 0 : S[0], _ = S == null ? void 0 : S[1];
    return s ? null : /* @__PURE__ */ E.jsx(
      Kb.div,
      {
        "data-radix-popper-side": C,
        "data-radix-popper-align": _,
        ...f,
        ref: x
      }
    );
  }, "PopperAnchor")
), n1 = "PopperContent", [_2, ZN] = Wb(n1), R2 = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ ui(function(i, r) {
    var be, ee, k, ae, ye, Re, Oe;
    const {
      __scopePopper: a,
      side: s = "bottom",
      sideOffset: f = 0,
      align: d = "center",
      alignOffset: g = 0,
      arrowPadding: m = 0,
      avoidCollisions: y = !0,
      collisionBoundary: x = [],
      collisionPadding: h = 0,
      sticky: S = U0.Partial,
      hideWhenDetached: C = !1,
      updatePositionStrategy: _ = $0.Optimized,
      onPlaced: R,
      ...w
    } = i, O = t1(n1, a), [B, L] = v.useState(null), M = _s(r, L), [z, $] = v.useState(null), V = kb(z), F = (V == null ? void 0 : V.width) ?? 0, K = (V == null ? void 0 : V.height) ?? 0, W = s + (d !== "center" ? "-" + d : ""), se = typeof h == "number" ? h : { top: 0, right: 0, bottom: 0, left: 0, ...h }, oe = Array.isArray(x) ? x : [x], Z = oe.length > 0, le = {
      padding: se,
      boundary: oe.filter(l1),
      // with `strategy: 'fixed'`, this is the only way to get it to respect boundaries
      altBoundary: Z
    }, { refs: de, floatingStyles: Y, placement: te, isPositioned: Q, middlewareData: ce } = KD({
      // default to `fixed` strategy so users don't have to pick and we also avoid focus scroll issues
      strategy: "fixed",
      placement: W,
      whileElementsMounted: /* @__PURE__ */ ui((...st) => BD(...st, {
        animationFrame: _ === $0.Always
      }), "whileElementsMounted"),
      elements: {
        reference: O.anchor
      },
      middleware: [
        JD({ mainAxis: f + K, alignmentAxis: g }),
        y && WD({
          mainAxis: !0,
          crossAxis: !1,
          // Spread rather than passing `limiter: undefined`, which
          // `exactOptionalPropertyTypes` rejects for Floating UI's optional option.
          ...S === U0.Partial ? { limiter: e2() } : {},
          ...le
        }),
        y && t2({ ...le }),
        n2({
          ...le,
          apply: /* @__PURE__ */ ui(({ elements: st, rects: Ye, availableWidth: Me, availableHeight: Jt }) => {
            const { width: vi, height: Rn } = Ye.reference, Jn = st.floating.style;
            Jn.setProperty("--radix-popper-available-width", `${Me}px`), Jn.setProperty("--radix-popper-available-height", `${Jt}px`), Jn.setProperty("--radix-popper-anchor-width", `${vi}px`), Jn.setProperty("--radix-popper-anchor-height", `${Rn}px`);
          }, "apply")
        }),
        z && i2({ element: z, padding: m }),
        w2({ arrowWidth: F, arrowHeight: K }),
        C && // `hide` detects whether the anchor (reference) is clipped, so when
        // no explicit `collisionBoundary` is set we omit `boundary` entirely
        // and fall back to Floating UI's default clipping ancestors (e.g. a
        // scrollable menu). This lets an occluded submenu hide once its anchor
        // scrolls out of view (#3237). The collision/size middlewares
        // deliberately keep the viewport-based default to avoid clamping
        // content rendered inside transformed or overflow-clipping portal
        // containers. The key is omitted rather than set to `undefined`
        // because `exactOptionalPropertyTypes` rejects the explicit value.
        l2(
          Z ? { strategy: "referenceHidden", ...le } : {
            strategy: "referenceHidden",
            padding: le.padding,
            altBoundary: le.altBoundary
          }
        )
      ]
    }), ne = O.setPlacementState;
    et(() => (ne(te), () => {
      ne(void 0);
    }), [te, ne]);
    const [Se, He] = Rs(te), Fe = Bn(R);
    et(() => {
      Q && (Fe == null || Fe());
    }, [Q, Fe]);
    const D = (be = ce.arrow) == null ? void 0 : be.x, X = (ee = ce.arrow) == null ? void 0 : ee.y, ie = ((k = ce.arrow) == null ? void 0 : k.centerOffset) !== 0, [re, xe] = v.useState();
    return et(() => {
      B && xe(window.getComputedStyle(B).zIndex);
    }, [B]), /* @__PURE__ */ E.jsx(
      "div",
      {
        ref: de.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...Y,
          transform: Q ? Y.transform : "translate(0, -200%)",
          // keep off the page when measuring
          minWidth: "max-content",
          zIndex: re,
          "--radix-popper-transform-origin": [
            (ae = ce.transformOrigin) == null ? void 0 : ae.x,
            (ye = ce.transformOrigin) == null ? void 0 : ye.y
          ].join(" "),
          // hide the content if using the hide middleware and should be hidden
          // set visibility to hidden and disable pointer events so the UI behaves
          // as if the PopperContent isn't there at all
          ...((Re = ce.hide) == null ? void 0 : Re.referenceHidden) && {
            visibility: "hidden",
            pointerEvents: "none"
          }
        },
        dir: i.dir,
        children: /* @__PURE__ */ E.jsx(
          _2,
          {
            scope: a,
            placedSide: Se,
            placedAlign: He,
            onArrowChange: $,
            arrowX: D,
            arrowY: X,
            shouldHideArrow: ie,
            children: /* @__PURE__ */ E.jsx(
              Kb.div,
              {
                "data-side": Se,
                "data-align": He,
                ...w,
                ref: M,
                style: {
                  ...w.style,
                  // if the PopperContent hasn't been placed yet (not all
                  // measurements done) we prevent animations so that users'
                  // animations don't kick in too early from the wrong sides.
                  animation: Q ? (Oe = w.style) == null ? void 0 : Oe.animation : "none"
                }
              }
            )
          }
        )
      }
    );
  }, "PopperContent")
);
function l1(n) {
  return n !== null;
}
ui(l1, "isNotNull");
var w2 = /* @__PURE__ */ ui((n) => ({
  name: "transformOrigin",
  options: n,
  fn(i) {
    var w, O, B;
    const { placement: r, rects: a, middlewareData: s } = i, d = ((w = s.arrow) == null ? void 0 : w.centerOffset) !== 0, g = d ? 0 : n.arrowWidth, m = d ? 0 : n.arrowHeight, [y, x] = Rs(r), h = { start: "0%", center: "50%", end: "100%" }[x], S = (((O = s.arrow) == null ? void 0 : O.x) ?? 0) + g / 2, C = (((B = s.arrow) == null ? void 0 : B.y) ?? 0) + m / 2;
    let _ = "", R = "";
    return y === "bottom" ? (_ = d ? h : `${S}px`, R = `${-m}px`) : y === "top" ? (_ = d ? h : `${S}px`, R = `${a.floating.height + m}px`) : y === "right" ? (_ = `${-m}px`, R = d ? h : `${C}px`) : y === "left" && (_ = `${a.floating.width + m}px`, R = d ? h : `${C}px`), { data: { x: _, y: R } };
  }
}), "transformOrigin");
function Rs(n) {
  const [i, r = "center"] = n.split("-");
  return [i, r];
}
ui(Rs, "getSideAndAlignFromPlacement");
var T2 = Object.defineProperty, kn = (n, i) => T2(n, "name", { value: i, configurable: !0 }), B0 = Lt[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function ip(n) {
  const i = v.forwardRef((r, a) => {
    let { children: s, ...f } = r, d = null, g = !1;
    const m = [];
    s = gi(s), v.Children.forEach(s, (S) => {
      var C;
      if (a1(S)) {
        g = !0;
        const _ = S;
        let R = "child" in _.props ? _.props.child : _.props.children;
        for (; wl(R) && typeof B0 == "function"; )
          R = B0(R._payload);
        d = A2(_, R), m.push((C = d == null ? void 0 : d.props) == null ? void 0 : C.children);
      } else
        m.push(S);
    }), d ? d = v.cloneElement(d, void 0, m) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !g && v.Children.count(s) === 1 && v.isValidElement(s) && (d = s)
    );
    const y = d ? r1(d) : void 0, x = Qn(a, y);
    if (!d) {
      if (s || s === 0)
        throw new Error(
          g ? N2(n) : D2(n)
        );
      return s;
    }
    const h = o1(f, d.props ?? {});
    return d.type !== v.Fragment && (h.ref = a ? x : y), v.cloneElement(d, h);
  });
  return i.displayName = `${n}.Slot`, i;
}
kn(ip, "createSlot");
var i1 = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function O2(n) {
  const i = /* @__PURE__ */ kn((r) => "child" in r ? r.children(r.child) : r.children, "Slottable");
  return i.displayName = `${n}.Slottable`, i.__radixId = i1, i;
}
kn(O2, "createSlottable");
var A2 = /* @__PURE__ */ kn((n, i) => "child" in n.props ? v.isValidElement(i) ? v.cloneElement(i, void 0, n.props.children(i.props.children)) : null : v.isValidElement(i) ? i : null, "getSlottableElementFromSlottable");
function o1(n, i) {
  const r = { ...i };
  for (const a in i) {
    const s = n[a], f = i[a];
    /^on[A-Z]/.test(a) ? s && f ? r[a] = (...g) => {
      const m = f(...g);
      return s(...g), m;
    } : s && (r[a] = s) : a === "style" ? r[a] = { ...s, ...f } : a === "className" ? r[a] = [s, f].filter(Boolean).join(" ") : a === "aria-describedby" && (r[a] = u1(f, s));
  }
  return { ...n, ...r };
}
kn(o1, "mergeProps");
function r1(n) {
  var a, s;
  let i = (a = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : a.get, r = i && "isReactWarning" in i && i.isReactWarning;
  return r ? n.ref : (i = (s = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : s.get, r = i && "isReactWarning" in i && i.isReactWarning, r ? n.props.ref : n.props.ref || n.ref);
}
kn(r1, "getElementRef");
function a1(n) {
  return v.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === i1;
}
kn(a1, "isSlottable");
function u1(...n) {
  const i = /* @__PURE__ */ new Set();
  for (const r of n)
    if (typeof r == "string")
      for (const a of String(r).trim().split(/\s+/))
        a && i.add(a);
  return i.size > 0 ? Array.from(i).join(" ") : void 0;
}
kn(u1, "concatAriaDescribedby");
var D2 = /* @__PURE__ */ kn((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), N2 = /* @__PURE__ */ kn((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), M2 = Object.defineProperty, z2 = (n, i) => M2(n, "name", { value: i, configurable: !0 }), j2 = [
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
], Al = j2.reduce((n, i) => {
  const r = /* @__PURE__ */ ip(`Primitive.${i}`), a = v.forwardRef((s, f) => {
    const { asChild: d, ...g } = s, m = d ? r : i;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ E.jsx(m, { ...g, ref: f });
  });
  return a.displayName = `Primitive.${i}`, { ...n, [i]: a };
}, {});
function H2(n, i) {
  n && gn.flushSync(() => n.dispatchEvent(i));
}
z2(H2, "dispatchDiscreteCustomEvent");
var L2 = Object.freeze({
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
}), V2 = Object.defineProperty, s1 = (n, i) => V2(n, "name", { value: i, configurable: !0 });
function U2(n, i) {
  return n.width === i.width && n.height === i.height && n.top === i.top && n.right === i.right && n.bottom === i.bottom && n.left === i.left;
}
s1(U2, "rectEquals");
function Sg(n, [i, r]) {
  return Math.min(r, Math.max(i, n));
}
s1(Sg, "clamp");
var $2 = Object.defineProperty, Be = (n, i) => $2(n, "name", { value: i, configurable: !0 }), P0 = {
  ItemAligned: "item-aligned",
  Popper: "popper"
}, B2 = {
  RTL: "rtl"
}, P2 = [" ", "Enter", "ArrowUp", "ArrowDown"], G2 = [" ", "Enter"], Jo = "Select", [ws, op, I2] = /* @__PURE__ */ xb(Jo), [Ki, QN] = /* @__PURE__ */ Tb(Jo, [
  I2,
  e1
]), rp = e1(), [q2, mi] = Ki(Jo), [F2, Y2] = Ki(Jo);
function c1(n) {
  const {
    __scopeSelect: i,
    children: r,
    open: a,
    defaultOpen: s,
    onOpenChange: f,
    value: d,
    defaultValue: g,
    onValueChange: m,
    dir: y,
    name: x,
    autoComplete: h,
    disabled: S,
    required: C,
    form: _,
    // @ts-expect-error internal render prop used by `Select` to compose its default parts
    internal_do_not_use_render: R
  } = n, w = rp(i), [O, B] = v.useState(null), [L, M] = v.useState(null), [z, $] = v.useState(!1), V = Ab(y), [F, K] = ls({
    prop: a,
    defaultProp: s ?? !1,
    onChange: f,
    caller: Jo
  }), [W, se] = ls({
    prop: d,
    defaultProp: g,
    onChange: m,
    caller: Jo
  }), oe = v.useRef(null), Z = v.useRef(!1), [le, de] = v.useState(null), Y = /* @__PURE__ */ Be((ie) => {
    de({
      value: ie,
      hasConsumerStoppedPropagation: Z.current
    }), se(ie);
  }, "handleUserSelect"), te = v.useRef(W);
  v.useEffect(() => {
    const ie = _ ? O == null ? void 0 : O.ownerDocument.getElementById(_) : O == null ? void 0 : O.form;
    if (ie instanceof HTMLFormElement) {
      const re = /* @__PURE__ */ Be(() => se(te.current), "reset");
      return ie.addEventListener("reset", re), () => ie.removeEventListener("reset", re);
    }
  }, [_, O, se]);
  const Q = O ? !!_ || !!O.closest("form") : !0, [ce, ne] = v.useState(/* @__PURE__ */ new Set()), Se = ko(), He = Array.from(ce).map((ie) => ie.props.value).join(";"), Fe = v.useCallback((ie) => {
    ne((re) => new Set(re).add(ie));
  }, []), D = v.useCallback((ie) => {
    ne((re) => {
      const xe = new Set(re);
      return xe.delete(ie), xe;
    });
  }, []), X = {
    required: C,
    trigger: O,
    onTriggerChange: B,
    valueNode: L,
    onValueNodeChange: M,
    valueNodeHasChildren: z,
    onValueNodeHasChildrenChange: $,
    contentId: Se,
    value: W,
    onValueChange: se,
    hasConsumerStoppedPropagationRef: Z,
    userSelection: le,
    onUserSelect: Y,
    open: F,
    onOpenChange: K,
    dir: V,
    triggerPointerDownPosRef: oe,
    disabled: S,
    name: x,
    autoComplete: h,
    form: _,
    nativeOptions: ce,
    nativeSelectKey: He,
    isFormControl: Q
  };
  return /* @__PURE__ */ E.jsx(b2, { ...w, children: /* @__PURE__ */ E.jsx(q2, { scope: i, ...X, children: /* @__PURE__ */ E.jsx(ws.Provider, { scope: i, children: /* @__PURE__ */ E.jsx(
    F2,
    {
      scope: i,
      onNativeOptionAdd: Fe,
      onNativeOptionRemove: D,
      children: g1(R) ? R(X) : r
    }
  ) }) }) });
}
Be(c1, "SelectProvider");
var X2 = /* @__PURE__ */ Be((n) => {
  const { __scopeSelect: i, children: r, ...a } = n;
  return /* @__PURE__ */ E.jsx(
    c1,
    {
      __scopeSelect: i,
      ...a,
      internal_do_not_use_render: ({ isFormControl: s }) => /* @__PURE__ */ E.jsxs(E.Fragment, { children: [
        r,
        s ? /* @__PURE__ */ E.jsx(
          yN,
          {
            __scopeSelect: i
          }
        ) : null
      ] })
    }
  );
}, "Select"), Z2 = "SelectTrigger", Q2 = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Be(function(i, r) {
    const { __scopeSelect: a, disabled: s = !1, ...f } = i, d = rp(a), g = mi(Z2, a), m = g.disabled || s, y = Qn(r, g.onTriggerChange), x = op(a), h = v.useRef("touch"), [S, C, _] = ap((w) => {
      const O = x().filter((M) => !M.disabled), B = O.find((M) => M.value === g.value), L = up(O, w, B);
      L !== void 0 && g.onUserSelect(L.value);
    }), R = /* @__PURE__ */ Be((w) => {
      m || (g.onOpenChange(!0), _()), w && (g.triggerPointerDownPosRef.current = {
        x: Math.round(w.pageX),
        y: Math.round(w.pageY)
      });
    }, "handleOpen");
    return /* @__PURE__ */ E.jsx(E2, { asChild: !0, ...d, children: /* @__PURE__ */ E.jsx(
      Al.button,
      {
        type: "button",
        role: "combobox",
        "aria-controls": g.open ? g.contentId : void 0,
        "aria-expanded": g.open,
        "aria-required": g.required,
        "aria-autocomplete": "none",
        dir: g.dir,
        "data-state": g.open ? "open" : "closed",
        disabled: m,
        "data-disabled": m ? "" : void 0,
        "data-placeholder": ra(g.value) ? "" : void 0,
        ...f,
        ref: y,
        onClick: ke(f.onClick, (w) => {
          w.currentTarget.focus(), h.current !== "mouse" && R(w);
        }),
        onPointerDown: ke(f.onPointerDown, (w) => {
          h.current = w.pointerType;
          const O = w.target;
          O.hasPointerCapture(w.pointerId) && O.releasePointerCapture(w.pointerId), w.button === 0 && w.ctrlKey === !1 && w.pointerType === "mouse" && (R(w), w.preventDefault());
        }),
        onKeyDown: ke(f.onKeyDown, (w) => {
          const O = S.current !== "";
          !(w.ctrlKey || w.altKey || w.metaKey) && w.key.length === 1 && (g.hasConsumerStoppedPropagationRef.current = w.isPropagationStopped(), C(w.key)), !(O && w.key === " ") && P2.includes(w.key) && (R(), w.preventDefault());
        })
      }
    ) });
  }, "SelectTrigger")
), K2 = "SelectValue", k2 = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Be(function(i, r) {
    const { __scopeSelect: a, className: s, style: f, children: d, placeholder: g = "", ...m } = i, y = mi(K2, a), { onValueNodeHasChildrenChange: x } = y, h = d !== void 0, S = Qn(r, y.onValueNodeChange);
    et(() => {
      x(h);
    }, [x, h]);
    const C = ra(y.value);
    return /* @__PURE__ */ E.jsx(
      Al.span,
      {
        ...m,
        asChild: C ? !1 : m.asChild,
        ref: S,
        style: { pointerEvents: "none" },
        children: /* @__PURE__ */ E.jsx(v.Fragment, { children: C ? g : d }, C ? "placeholder" : "value")
      }
    );
  }, "SelectValue")
), J2 = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Be(function(i, r) {
    const { __scopeSelect: a, children: s, ...f } = i;
    return /* @__PURE__ */ E.jsx(Al.span, { "aria-hidden": !0, ...f, ref: r, children: s || "▼" });
  }, "SelectIcon")
), W2 = "SelectPortal", [eN, tN] = Ki(W2, {
  forceMount: void 0
}), nN = /* @__PURE__ */ Be((n) => {
  const { __scopeSelect: i, forceMount: r, ...a } = n;
  return /* @__PURE__ */ E.jsx(eN, { scope: n.__scopeSelect, forceMount: r, children: /* @__PURE__ */ E.jsx(Qx, { asChild: !0, ...a }) });
}, "SelectPortal"), Xi = "SelectContent", lN = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Be(function(i, r) {
    const a = tN(Xi, i.__scopeSelect), { forceMount: s = a.forceMount, ...f } = i, d = mi(Xi, i.__scopeSelect), [g, m] = v.useState();
    return et(() => {
      m(new DocumentFragment());
    }, []), /* @__PURE__ */ E.jsx(ps, { present: s || d.open, children: ({ present: y }) => y ? /* @__PURE__ */ E.jsx(rN, { ...f, ref: r }) : /* @__PURE__ */ E.jsx(iN, { ...f, fragment: g }) });
  }, "SelectContent")
), iN = /* @__PURE__ */ v.forwardRef(/* @__PURE__ */ Be(function(i, r) {
  const { __scopeSelect: a, children: s, fragment: f } = i;
  return f ? gn.createPortal(
    /* @__PURE__ */ E.jsx(f1, { scope: a, children: /* @__PURE__ */ E.jsx(ws.Slot, { scope: a, children: /* @__PURE__ */ E.jsx("div", { ref: r, children: s }) }) }),
    f
  ) : null;
}, "SelectContentFragment")), xn = 10, [f1, Ts] = Ki(Xi), oN = /* @__PURE__ */ ip("SelectContent.RemoveScroll"), rN = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Be(function(i, r) {
    const { __scopeSelect: a } = i, {
      position: s = P0.ItemAligned,
      onCloseAutoFocus: f,
      onEscapeKeyDown: d,
      onPointerDownOutside: g,
      //
      // PopperContent props
      side: m,
      sideOffset: y,
      align: x,
      alignOffset: h,
      arrowPadding: S,
      collisionBoundary: C,
      collisionPadding: _,
      sticky: R,
      hideWhenDetached: w,
      avoidCollisions: O,
      //
      ...B
    } = i, L = mi(Xi, a), [M, z] = v.useState(null), [$, V] = v.useState(null), F = Qn(r, z), [K, W] = v.useState(null), [se, oe] = v.useState(
      null
    ), Z = op(a), [le, de] = v.useState(!1), Y = v.useRef(!1), te = v.useRef(!1), Q = v.useRef(!1);
    v.useEffect(() => {
      if (M) {
        const ee = M.ownerDocument;
        return hs(/* @__PURE__ */ new Set([M]), ee.body);
      }
    }, [M]), vs();
    const ce = v.useCallback(
      (ee) => {
        const [k, ...ae] = Z().map((Oe) => Oe.ref.current), [ye] = ae.slice(-1), Re = document.activeElement;
        for (const Oe of ee)
          if (Oe === Re || (Oe == null || Oe.scrollIntoView({ block: "nearest" }), Oe === k && $ && ($.scrollTop = 0), Oe === ye && $ && ($.scrollTop = $.scrollHeight), Oe == null || Oe.focus(), document.activeElement !== Re)) return;
      },
      [Z, $]
    ), ne = v.useCallback(
      () => ce([K, M]),
      [ce, K, M]
    );
    v.useEffect(() => {
      le && ne();
    }, [le, ne]);
    const { onOpenChange: Se, triggerPointerDownPosRef: He } = L;
    v.useEffect(() => {
      if (M) {
        let ee = { x: 0, y: 0 };
        const k = /* @__PURE__ */ Be((ye) => {
          var Re, Oe;
          ee = {
            x: Math.abs(Math.round(ye.pageX) - (((Re = He.current) == null ? void 0 : Re.x) ?? 0)),
            y: Math.abs(Math.round(ye.pageY) - (((Oe = He.current) == null ? void 0 : Oe.y) ?? 0))
          };
        }, "handlePointerMove"), ae = /* @__PURE__ */ Be((ye) => {
          ee.x <= 10 && ee.y <= 10 ? ye.preventDefault() : ye.composedPath().includes(M) || Se(!1), document.removeEventListener("pointermove", k), He.current = null;
        }, "handlePointerUp");
        return He.current !== null && (document.addEventListener("pointermove", k), document.addEventListener("pointerup", ae, { capture: !0, once: !0 })), () => {
          document.removeEventListener("pointermove", k), document.removeEventListener("pointerup", ae, { capture: !0 });
        };
      }
    }, [M, Se, He]), v.useEffect(() => {
      const ee = /* @__PURE__ */ Be(() => Se(!1), "close");
      return window.addEventListener("blur", ee), window.addEventListener("resize", ee), () => {
        window.removeEventListener("blur", ee), window.removeEventListener("resize", ee);
      };
    }, [Se]);
    const [Fe, D] = ap((ee) => {
      const k = Z().filter((Re) => !Re.disabled), ae = k.find((Re) => Re.ref.current === document.activeElement), ye = up(k, ee, ae);
      ye && setTimeout(() => {
        var Re;
        return (Re = ye.ref.current) == null ? void 0 : Re.focus();
      });
    }), X = v.useCallback(
      (ee, k, ae) => {
        const ye = !te.current;
        ye && (te.current = !0);
        const Re = !Y.current && !ae;
        L.value !== void 0 && L.value === k || Re ? (W(ee), Re && (Y.current = !0)) : ye && W(ee);
      },
      [L.value]
    ), ie = v.useCallback(() => M == null ? void 0 : M.focus(), [M]), re = v.useCallback(
      (ee, k, ae) => {
        if (!ee) return;
        const ye = !Q.current;
        ye && (Q.current = !0);
        const Re = !Y.current && !ae;
        (L.value !== void 0 && L.value === k || Re || ye) && oe(ee);
      },
      [L.value]
    ), xe = s === P0.Popper ? G0 : aN, be = xe === G0 ? {
      side: m,
      sideOffset: y,
      align: x,
      alignOffset: h,
      arrowPadding: S,
      collisionBoundary: C,
      collisionPadding: _,
      sticky: R,
      hideWhenDetached: w,
      avoidCollisions: O
    } : {};
    return /* @__PURE__ */ E.jsx(
      f1,
      {
        scope: a,
        content: M,
        viewport: $,
        onViewportChange: V,
        itemRefCallback: X,
        selectedItem: K,
        onItemLeave: ie,
        itemTextRefCallback: re,
        focusSelectedItem: ne,
        selectedItemText: se,
        position: s,
        isPositioned: le,
        searchRef: Fe,
        children: /* @__PURE__ */ E.jsx(ds, { as: oN, allowPinchZoom: !0, children: /* @__PURE__ */ E.jsx(
          Nx,
          {
            asChild: !0,
            trapped: L.open,
            onMountAutoFocus: (ee) => {
              ee.preventDefault();
            },
            onUnmountAutoFocus: ke(f, (ee) => {
              var k;
              (k = L.trigger) == null || k.focus({ preventScroll: !0 }), ee.preventDefault();
            }),
            children: /* @__PURE__ */ E.jsx(
              xx,
              {
                asChild: !0,
                disableOutsidePointerEvents: !0,
                onEscapeKeyDown: d,
                onPointerDownOutside: g,
                onFocusOutside: (ee) => ee.preventDefault(),
                onDismiss: () => L.onOpenChange(!1),
                children: /* @__PURE__ */ E.jsx(
                  xe,
                  {
                    role: "listbox",
                    id: L.contentId,
                    "data-state": L.open ? "open" : "closed",
                    dir: L.dir,
                    onContextMenu: (ee) => ee.preventDefault(),
                    ...B,
                    ...be,
                    onPlaced: () => de(!0),
                    ref: F,
                    style: {
                      // flex layout so we can place the scroll buttons properly
                      display: "flex",
                      flexDirection: "column",
                      // reset the outline by default as the content MAY get focused
                      outline: "none",
                      ...B.style
                    },
                    onKeyDown: ke(B.onKeyDown, (ee) => {
                      const k = ee.ctrlKey || ee.altKey || ee.metaKey;
                      if (ee.key === "Tab" && ee.preventDefault(), !k && ee.key.length === 1 && D(ee.key), ["ArrowUp", "ArrowDown", "Home", "End"].includes(ee.key)) {
                        let ye = Z().filter((Re) => !Re.disabled).map((Re) => Re.ref.current);
                        if (["ArrowUp", "End"].includes(ee.key) && (ye = ye.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(ee.key)) {
                          const Re = ee.target, Oe = ye.indexOf(Re);
                          ye = ye.slice(Oe + 1);
                        }
                        setTimeout(() => ce(ye)), ee.preventDefault();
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
), aN = /* @__PURE__ */ v.forwardRef(/* @__PURE__ */ Be(function(i, r) {
  const { __scopeSelect: a, onPlaced: s, ...f } = i, d = mi(Xi, a), g = Ts(Xi, a), [m, y] = v.useState(null), [x, h] = v.useState(null), S = Qn(r, h), C = op(a), _ = v.useRef(!1), R = v.useRef(!0), { viewport: w, selectedItem: O, selectedItemText: B, focusSelectedItem: L } = g, M = v.useCallback(() => {
    if (d.trigger && d.valueNode && m && x && w && O && B) {
      const F = d.trigger.getBoundingClientRect(), K = x.getBoundingClientRect(), W = d.valueNode.getBoundingClientRect(), se = B.getBoundingClientRect();
      if (d.dir !== B2.RTL) {
        const ae = se.left - K.left, ye = W.left - ae, Re = F.left - ye, Oe = F.width + Re, st = Math.max(Oe, K.width), Ye = window.innerWidth - xn, Me = Sg(ye, [
          xn,
          // Prevents the content from going off the starting edge of the
          // viewport. It may still go off the ending edge, but this can be
          // controlled by the user since they may want to manage overflow in a
          // specific way.
          // https://github.com/radix-ui/primitives/issues/2049
          Math.max(xn, Ye - st)
        ]);
        m.style.minWidth = Oe + "px", m.style.left = Me + "px";
      } else {
        const ae = K.right - se.right, ye = window.innerWidth - W.right - ae, Re = window.innerWidth - F.right - ye, Oe = F.width + Re, st = Math.max(Oe, K.width), Ye = window.innerWidth - xn, Me = Sg(ye, [
          xn,
          Math.max(xn, Ye - st)
        ]);
        m.style.minWidth = Oe + "px", m.style.right = Me + "px";
      }
      const oe = C(), Z = window.innerHeight - xn * 2, le = w.scrollHeight, de = window.getComputedStyle(x), Y = parseInt(de.borderTopWidth, 10), te = parseInt(de.paddingTop, 10), Q = parseInt(de.borderBottomWidth, 10), ce = parseInt(de.paddingBottom, 10), ne = Y + te + le + ce + Q, Se = Math.min(O.offsetHeight * 5, ne), He = window.getComputedStyle(w), Fe = parseInt(He.paddingTop, 10), D = parseInt(He.paddingBottom, 10), X = F.top + F.height / 2 - xn, ie = Z - X, re = O.offsetHeight / 2, xe = O.offsetTop + re, be = Y + te + xe, ee = ne - be;
      if (be <= X) {
        const ae = oe.length > 0 && O === oe[oe.length - 1].ref.current;
        m.style.bottom = "0px";
        const ye = x.clientHeight - w.offsetTop - w.offsetHeight, Re = Math.max(
          ie,
          re + // viewport might have padding bottom, include it to avoid a scrollable viewport
          (ae ? D : 0) + ye + Q
        ), Oe = be + Re;
        m.style.height = Oe + "px";
      } else {
        const ae = oe.length > 0 && O === oe[0].ref.current;
        m.style.top = "0px";
        const Re = Math.max(
          X,
          Y + w.offsetTop + // viewport might have padding top, include it to avoid a scrollable viewport
          (ae ? Fe : 0) + re
        ) + ee;
        m.style.height = Re + "px", w.scrollTop = be - X + w.offsetTop;
      }
      m.style.margin = `${xn}px 0`, m.style.minHeight = Se + "px", m.style.maxHeight = Z + "px", s == null || s(), requestAnimationFrame(() => _.current = !0);
    }
  }, [
    C,
    d.trigger,
    d.valueNode,
    m,
    x,
    w,
    O,
    B,
    d.dir,
    s
  ]);
  et(() => M(), [M]);
  const [z, $] = v.useState();
  et(() => {
    x && $(window.getComputedStyle(x).zIndex);
  }, [x]);
  const V = v.useCallback(
    (F) => {
      F && R.current === !0 && (M(), L == null || L(), R.current = !1);
    },
    [M, L]
  );
  return /* @__PURE__ */ E.jsx(
    uN,
    {
      scope: a,
      contentWrapper: m,
      shouldExpandOnScrollRef: _,
      onScrollButtonChange: V,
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
}, "SelectItemAlignedPosition")), G0 = /* @__PURE__ */ v.forwardRef(/* @__PURE__ */ Be(function(i, r) {
  const {
    __scopeSelect: a,
    align: s = "start",
    collisionPadding: f = xn,
    ...d
  } = i, g = rp(a);
  return /* @__PURE__ */ E.jsx(
    R2,
    {
      ...g,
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
}, "SelectPopperPosition")), [uN, sN] = Ki(Xi, {}), I0 = "SelectViewport", cN = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Be(function(i, r) {
    const { __scopeSelect: a, nonce: s, ...f } = i, d = Ts(I0, a), g = sN(I0, a), m = Qn(r, d.onViewportChange), y = v.useRef(0);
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
      /* @__PURE__ */ E.jsx(ws.Slot, { scope: a, children: /* @__PURE__ */ E.jsx(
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
          onScroll: ke(f.onScroll, (x) => {
            const h = x.currentTarget, { contentWrapper: S, shouldExpandOnScrollRef: C } = g;
            if (C != null && C.current && S) {
              const _ = Math.abs(y.current - h.scrollTop);
              if (_ > 0) {
                const R = window.innerHeight - xn * 2, w = parseFloat(S.style.minHeight), O = parseFloat(S.style.height), B = Math.max(w, O);
                if (B < R) {
                  const L = B + _, M = Math.min(R, L), z = L - M;
                  S.style.height = M + "px", S.style.bottom === "0px" && (h.scrollTop = z > 0 ? z : 0, S.style.justifyContent = "flex-end");
                }
              }
            }
            y.current = h.scrollTop;
          })
        }
      ) })
    ] });
  }, "SelectViewport")
), fN = "SelectGroup", [KN, kN] = Ki(fN), xg = "SelectItem", [dN, d1] = Ki(xg), gN = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Be(function(i, r) {
    const {
      __scopeSelect: a,
      value: s,
      disabled: f = !1,
      textValue: d,
      ...g
    } = i, m = mi(xg, a), y = Ts(xg, a), x = m.value === s, [h, S] = v.useState(d ?? ""), [C, _] = v.useState(!1), R = Bn(
      (M) => {
        var z;
        return (z = y.itemRefCallback) == null ? void 0 : z.call(y, M, s, f);
      }
    ), w = Qn(r, R), O = ko(), B = v.useRef("touch");
    function L(M) {
      m.hasConsumerStoppedPropagationRef.current = M.isPropagationStopped(), m.onUserSelect(s), m.onOpenChange(!1);
    }
    return Be(L, "handleSelect"), /* @__PURE__ */ E.jsx(
      dN,
      {
        scope: a,
        value: s,
        disabled: f,
        textId: O,
        isSelected: x,
        onItemTextChange: v.useCallback((M) => {
          S((z) => z || ((M == null ? void 0 : M.textContent) ?? "").trim());
        }, []),
        children: /* @__PURE__ */ E.jsx(
          ws.ItemSlot,
          {
            scope: a,
            value: s,
            disabled: f,
            textValue: h,
            children: /* @__PURE__ */ E.jsx(
              Al.div,
              {
                role: "option",
                "aria-labelledby": O,
                "data-highlighted": C ? "" : void 0,
                "aria-selected": x && C,
                "data-state": x ? "checked" : "unchecked",
                "aria-disabled": f || void 0,
                "data-disabled": f ? "" : void 0,
                tabIndex: f ? void 0 : -1,
                ...g,
                ref: w,
                onFocus: ke(g.onFocus, () => _(!0)),
                onBlur: ke(g.onBlur, () => _(!1)),
                onClick: ke(g.onClick, (M) => {
                  f || B.current !== "mouse" && L(M);
                }),
                onPointerUp: ke(g.onPointerUp, (M) => {
                  f || B.current === "mouse" && L(M);
                }),
                onPointerDown: ke(g.onPointerDown, (M) => {
                  B.current = M.pointerType;
                }),
                onPointerMove: ke(g.onPointerMove, (M) => {
                  var z;
                  B.current = M.pointerType, f ? (z = y.onItemLeave) == null || z.call(y) : B.current === "mouse" && M.currentTarget.focus({ preventScroll: !0 });
                }),
                onPointerLeave: ke(g.onPointerLeave, (M) => {
                  var z;
                  M.currentTarget === document.activeElement && ((z = y.onItemLeave) == null || z.call(y));
                }),
                onKeyDown: ke(g.onKeyDown, (M) => {
                  var $;
                  f || M.target !== M.currentTarget || (($ = y.searchRef) == null ? void 0 : $.current) !== "" && M.key === " " || (G2.includes(M.key) && L(M), M.key === " " && M.preventDefault());
                })
              }
            )
          }
        )
      }
    );
  }, "SelectItem")
), Zu = "SelectItemText", pN = /* @__PURE__ */ v.forwardRef(
  /* @__PURE__ */ Be(function(i, r) {
    const { __scopeSelect: a, className: s, style: f, ...d } = i, g = mi(Zu, a), m = Ts(Zu, a), y = d1(Zu, a), x = Y2(Zu, a), [h, S] = v.useState(null), C = Bn(
      (L) => {
        var M;
        return (M = m.itemTextRefCallback) == null ? void 0 : M.call(m, L, y.value, y.disabled);
      }
    ), _ = Qn(
      r,
      S,
      y.onItemTextChange,
      C
    ), R = h == null ? void 0 : h.textContent, w = v.useMemo(
      () => /* @__PURE__ */ E.jsx("option", { value: y.value, disabled: y.disabled, children: R }, y.value),
      [y.disabled, y.value, R]
    ), { onNativeOptionAdd: O, onNativeOptionRemove: B } = x;
    return et(() => (O(w), () => B(w)), [O, B, w]), /* @__PURE__ */ E.jsxs(E.Fragment, { children: [
      /* @__PURE__ */ E.jsx(Al.span, { id: y.textId, ...d, ref: _ }),
      y.isSelected && g.valueNode && !g.valueNodeHasChildren && !ra(g.value) ? gn.createPortal(d.children, g.valueNode) : null
    ] });
  }, "SelectItemText")
), mN = "SelectItemIndicator", vN = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Be(function(i, r) {
    const { __scopeSelect: a, ...s } = i;
    return d1(mN, a).isSelected ? /* @__PURE__ */ E.jsx(Al.span, { "aria-hidden": !0, ...s, ref: r }) : null;
  }, "SelectItemIndicator")
), hN = "SelectBubbleInput", yN = /* @__PURE__ */ v.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Be(function({ __scopeSelect: i, ...r }, a) {
    const s = mi(hN, i), { value: f, onValueChange: d, required: g, disabled: m, name: y, autoComplete: x, form: h, userSelection: S } = s, { nativeOptions: C, nativeSelectKey: _ } = s, R = v.useRef(null), w = Qn(a, R), O = f ?? "", B = v.useRef(O), L = v.useRef(S), M = v.useRef(!1), z = Array.from(C).some(
      ($) => ($.props.value ?? "") === ""
    );
    return v.useEffect(() => {
      const $ = R.current;
      if (!$) return;
      const V = window.HTMLSelectElement.prototype, K = Object.getOwnPropertyDescriptor(
        V,
        "value"
      ).set, W = S !== null && S !== L.current;
      L.current = S;
      const se = B.current !== O;
      B.current = O;
      const oe = W && se;
      if (W && !se && S.value !== O && !S.hasConsumerStoppedPropagation && K) {
        M.current = !0;
        try {
          K.call($, S.value), $.dispatchEvent(new Event("change", { bubbles: !0 }));
        } finally {
          M.current = !1, K.call($, O);
        }
        return;
      }
      const Z = oe && !S.hasConsumerStoppedPropagation;
      if (se && K) {
        const le = new Event("change", { bubbles: Z });
        K.call($, O), $.dispatchEvent(le);
      }
    }, [O, S]), /* @__PURE__ */ E.jsxs(
      Al.select,
      {
        "aria-hidden": !0,
        required: g,
        tabIndex: -1,
        name: y,
        autoComplete: x,
        disabled: m,
        form: h,
        onChange: ($) => {
          M.current || d($.target.value);
        },
        ...r,
        style: { ...L2, ...r.style },
        ref: w,
        defaultValue: O,
        children: [
          ra(f) && !z ? /* @__PURE__ */ E.jsx("option", { value: "" }) : null,
          Array.from(C)
        ]
      },
      _
    );
  }, "SelectBubbleInput")
);
function g1(n) {
  return typeof n == "function";
}
Be(g1, "isFunction");
function ra(n) {
  return n === "" || n === void 0;
}
Be(ra, "shouldShowPlaceholder");
function ap(n) {
  const i = Bn(n), r = v.useRef(""), a = v.useRef(0), s = v.useCallback(
    (d) => {
      const g = r.current + d;
      i(g);
      function m(y) {
        r.current = y, window.clearTimeout(a.current), y !== "" && (a.current = window.setTimeout(() => m(""), 1e3));
      }
      Be(m, "updateSearch"), m(g);
    },
    [i]
  ), f = v.useCallback(() => {
    r.current = "", window.clearTimeout(a.current);
  }, []);
  return v.useEffect(() => () => window.clearTimeout(a.current), []), [r, s, f];
}
Be(ap, "useTypeaheadSearch");
function up(n, i, r) {
  const s = i.length > 1 && Array.from(i).every((y) => y === i[0]) ? i[0] : i, f = r ? n.indexOf(r) : -1;
  let d = p1(n, Math.max(f, 0));
  s.length === 1 && (d = d.filter((y) => y !== r));
  const m = d.find(
    (y) => y.textValue.toLowerCase().startsWith(s.toLowerCase())
  );
  return m !== r ? m : void 0;
}
Be(up, "findNextItem");
function p1(n, i) {
  return n.map((r, a) => n[(i + a) % n.length]);
}
Be(p1, "wrapArray");
const m1 = "__praxis_empty__", Gd = (n) => n === "" ? m1 : n, SN = (n) => n === m1 ? "" : n;
function bn(n) {
  return null;
}
function v1(n) {
  const i = [];
  return es.Children.forEach(n, (r) => {
    if (v.isValidElement(r)) {
      if (r.type === es.Fragment) {
        i.push(...v1(r.props.children));
        return;
      }
      if (r.type === bn || r.type === "option") {
        const a = r.props, s = a.value === void 0 ? "" : String(a.value);
        i.push({ value: s, label: a.children ?? s, disabled: a.disabled });
      }
    }
  }), i;
}
const Kt = es.forwardRef(
  function({ className: i = "", variant: r = "secondary", ...a }, s) {
    return /* @__PURE__ */ E.jsx("button", { ref: s, className: `ps-button ps-button--${r} ${i}`, ...a });
  }
);
function ri({ className: n = "", ...i }) {
  return /* @__PURE__ */ E.jsx("input", { className: `ps-input ${n}`, ...i });
}
function sp({
  id: n,
  name: i,
  value: r,
  defaultValue: a,
  placeholder: s,
  disabled: f,
  required: d,
  className: g = "",
  "aria-label": m,
  "aria-labelledby": y,
  "aria-describedby": x,
  "aria-invalid": h,
  onValueChange: S,
  onChange: C,
  children: _
}) {
  const R = v1(_), w = r === void 0 ? void 0 : Gd(String(r)), O = a === void 0 ? void 0 : Gd(String(a));
  function B(L) {
    const M = SN(L);
    S == null || S(M), C == null || C({ target: { value: M }, currentTarget: { value: M } });
  }
  return /* @__PURE__ */ E.jsxs(X2, { name: i, value: w, defaultValue: O, disabled: f, required: d, onValueChange: B, children: [
    /* @__PURE__ */ E.jsxs(
      Q2,
      {
        id: n,
        className: `ps-input ps-select-trigger ${g}`.trim(),
        "aria-label": m,
        "aria-labelledby": y,
        "aria-describedby": x,
        "aria-invalid": h,
        children: [
          /* @__PURE__ */ E.jsx(k2, { placeholder: s }),
          /* @__PURE__ */ E.jsx(J2, { className: "ps-select-icon", children: /* @__PURE__ */ E.jsx(TR, { "aria-hidden": "true", size: 15 }) })
        ]
      }
    ),
    /* @__PURE__ */ E.jsx(nN, { children: /* @__PURE__ */ E.jsx(lN, { className: "ps-select-content", position: "popper", sideOffset: 4, children: /* @__PURE__ */ E.jsx(cN, { className: "ps-select-viewport", children: R.map((L) => {
      const M = Gd(L.value);
      return /* @__PURE__ */ E.jsxs(gN, { value: M, disabled: L.disabled, className: "ps-select-item", children: [
        /* @__PURE__ */ E.jsx(pN, { children: L.label }),
        /* @__PURE__ */ E.jsx(vN, { className: "ps-select-item-indicator", children: /* @__PURE__ */ E.jsx(wR, { "aria-hidden": "true", size: 14 }) })
      ] }, M);
    }) }) }) })
  ] });
}
function h1({ tone: n, children: i }) {
  return /* @__PURE__ */ E.jsx("span", { className: `ps-badge ps-badge--${n}`, children: i });
}
const Os = _A, xN = FT, bN = QT;
function As({ title: n, description: i, closeLabel: r, kind: a = "modal", children: s }) {
  return /* @__PURE__ */ E.jsxs(wA, { children: [
    /* @__PURE__ */ E.jsx(TA, { className: "ps-overlay" }),
    /* @__PURE__ */ E.jsxs(DA, { className: a === "drawer" ? "ps-drawer" : "ps-modal", children: [
      /* @__PURE__ */ E.jsxs("div", { className: "ps-dialog-heading", children: [
        /* @__PURE__ */ E.jsxs("div", { children: [
          /* @__PURE__ */ E.jsx(zA, { children: n }),
          /* @__PURE__ */ E.jsx(jA, { children: i })
        ] }),
        /* @__PURE__ */ E.jsx(LA, { className: "ps-icon-button", "aria-label": r, children: /* @__PURE__ */ E.jsx(HR, { "aria-hidden": "true", size: 18 }) })
      ] }),
      /* @__PURE__ */ E.jsx("div", { className: "ps-dialog-body", children: s })
    ] })
  ] });
}
function CN({ title: n, description: i, children: r }) {
  return /* @__PURE__ */ E.jsxs(YT, { children: [
    /* @__PURE__ */ E.jsx(XT, { className: "ps-overlay" }),
    /* @__PURE__ */ E.jsxs(ZT, { className: "ps-alert", children: [
      /* @__PURE__ */ E.jsx(KT, { children: n }),
      /* @__PURE__ */ E.jsx(kT, { children: i }),
      r
    ] })
  ] });
}
const EN = {
  eyebrow: "Secret authority",
  ownTitle: "My secrets",
  tenantTitle: "Organization secrets",
  ownDescription: "Credentials available only to your authorized model connections.",
  tenantDescription: "Credentials governed for authorized connections in this organization.",
  ownBoundaryTitle: "Private to your user identity",
  tenantBoundaryTitle: "Bound to this organization",
  ownBoundaryDescription: "Other users and tenant administrators cannot enumerate your private secrets.",
  tenantBoundaryDescription: "This service never reads, shares, or grants a secret across tenants.",
  addSecret: "Add secret",
  totalSecrets: "Total",
  activeSecrets: "Active",
  revokedSecrets: "Revoked",
  search: "Search secrets",
  searchPlaceholder: "Search name or kind",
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
  empty: "No secrets match this view.",
  loading: "Loading secrets…",
  loadFailed: "Secrets could not be loaded.",
  retry: "Retry",
  previous: "Previous",
  next: "Next",
  page: "Page {page}",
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
  invalidForm: "Review the highlighted fields.",
  mutationFailed: "The operation failed. Refresh and try again.",
  forbidden: "You no longer have permission for this operation.",
  conflict: "The secret changed. Refresh before trying again.",
  rateLimited: "Too many requests. Wait briefly and try again."
}, _N = {
  eyebrow: "Secret の権限境界",
  ownTitle: "自分の Secret",
  tenantTitle: "組織の Secret",
  ownDescription: "現在のユーザーに許可されたモデル接続だけが利用できます。",
  tenantDescription: "現在の組織が管理し、許可済み接続で利用します。",
  ownBoundaryTitle: "現在のユーザー ID のみ",
  tenantBoundaryTitle: "現在の組織のみ",
  ownBoundaryDescription: "他のユーザーやテナント管理者は個人用 Secret を列挙できません。",
  tenantBoundaryDescription: "テナントをまたぐ Secret の参照、共有、許可は行いません。",
  addSecret: "Secret を追加",
  totalSecrets: "合計",
  activeSecrets: "有効",
  revokedSecrets: "失効済み",
  search: "Secret を検索",
  searchPlaceholder: "名前または種類で検索",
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
  empty: "条件に一致する Secret はありません。",
  loading: "Secret を読み込んでいます…",
  loadFailed: "Secret を読み込めませんでした。",
  retry: "再試行",
  previous: "前へ",
  next: "次へ",
  page: "{page} ページ",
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
  invalidForm: "入力内容を確認してください。",
  mutationFailed: "操作に失敗しました。更新して再試行してください。",
  forbidden: "この操作を行う権限がありません。",
  conflict: "Secret が変更されました。更新して再試行してください。",
  rateLimited: "リクエストが多すぎます。しばらく待って再試行してください。"
}, RN = {
  eyebrow: "Secret 权限边界",
  ownTitle: "我的 Secret",
  tenantTitle: "组织 Secret",
  ownDescription: "仅供当前用户已授权的模型连接使用。",
  tenantDescription: "由当前组织治理并供已授权连接使用。",
  ownBoundaryTitle: "仅绑定当前用户身份",
  tenantBoundaryTitle: "仅绑定当前组织",
  ownBoundaryDescription: "其他用户和租户管理员都不能枚举你的私有 Secret。",
  tenantBoundaryDescription: "本服务不会跨租户读取、共享或授权任何 Secret。",
  addSecret: "新增 Secret",
  totalSecrets: "总数",
  activeSecrets: "可用",
  revokedSecrets: "已撤销",
  search: "搜索 Secret",
  searchPlaceholder: "按名称或类型搜索",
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
  empty: "当前视图没有匹配的 Secret。",
  loading: "正在加载 Secret…",
  loadFailed: "无法加载 Secret。",
  retry: "重试",
  previous: "上一页",
  next: "下一页",
  page: "第 {page} 页",
  details: "Secret 详情",
  detailsDescription: "查看元数据和精确授权。保存后的值永不展示。",
  secretId: "Secret ID",
  created: "创建时间",
  updated: "更新时间",
  securityNote: "保存后的值不能查看或复制；如需替换，请执行轮换。",
  rotate: "轮换",
  revokeSecret: "撤销 Secret",
  grants: "使用授权",
  issueGrant: "发放授权",
  noGrants: "该 Secret 尚未发放使用授权。",
  grantLoadFailed: "无法加载使用授权。",
  route: "路由",
  connection: "连接",
  expires: "到期时间",
  issued: "发放时间",
  revokeGrant: "撤销授权",
  createTitle: "新增 Secret",
  createDescription: "值只提交一次，保存后不会再次展示。",
  rotateTitle: "轮换 Secret",
  rotateDescription: "替换保存值，并使绑定旧版本的授权失效。",
  grantTitle: "发放使用授权",
  grantDescription: "在有限时间内，仅授权一个明确的模型路由和连接版本。",
  revokeSecretTitle: "确定撤销这个 Secret？",
  revokeSecretDescription: "这会立即禁用 Secret 及其所有有效授权，且无法撤销。",
  revokeGrantTitle: "确定撤销这个使用授权？",
  revokeGrantDescription: "对应路由将不能再使用这个 Secret。",
  secretValue: "Secret 值",
  secretValueHint: "输入新值；提交后不会再次展示。",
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
  save: "保存 Secret",
  confirmRotate: "确认轮换",
  confirmGrant: "确认授权",
  confirmRevoke: "确认撤销",
  working: "处理中…",
  close: "关闭",
  invalidForm: "请检查标记的字段。",
  mutationFailed: "操作失败，请刷新后重试。",
  forbidden: "你已无权执行此操作。",
  conflict: "Secret 已发生变化，请刷新后重试。",
  rateLimited: "请求过于频繁，请稍后重试。"
}, wN = { "en-US": EN, "zh-CN": RN, "ja-JP": _N };
function TN(n) {
  const i = n.trim().toLowerCase();
  return i === "zh" || i.startsWith("zh-") ? "zh-CN" : i === "ja" || i.startsWith("ja-") ? "ja-JP" : "en-US";
}
function ON(n) {
  const i = TN(n), r = wN[i], a = new Intl.DateTimeFormat(i, { dateStyle: "medium", timeStyle: "short" });
  return {
    locale: i,
    text(s, f = {}) {
      return Object.entries(f).reduce((d, [g, m]) => d.replaceAll(`{${g}}`, String(m)), r[s]);
    },
    dateTime(s) {
      return a.format(new Date(s));
    }
  };
}
function AN({ host: n, scope: i }) {
  var W, se, oe;
  const r = v.useMemo(() => ON(n.locale), [n.locale]), [a, s] = v.useState({ index: 0, cursors: [void 0] }), [f, d] = v.useState({ loading: !0 }), [g, m] = v.useState(0), [y, x] = v.useState(""), [h, S] = v.useState("all"), [C, _] = v.useState(), [R, w] = v.useState(), [O, B] = v.useState();
  v.useEffect(() => {
    const Z = new AbortController();
    return d((le) => ({ ...le, loading: !0, error: void 0 })), VR(n, i, a.cursors[a.index], Z.signal).then(
      (le) => d({ loading: !1, value: le }),
      (le) => {
        Z.signal.aborted || d((de) => ({ ...de, loading: !1, error: fp(le) }));
      }
    ), () => Z.abort();
  }, [n, i, a.index, a.cursors, g]);
  const L = v.useMemo(() => {
    var le;
    const Z = y.trim().toLocaleLowerCase(r.locale);
    return (((le = f.value) == null ? void 0 : le.items) ?? []).filter((de) => (h === "all" || de.status === h) && (Z === "" || de.name.toLocaleLowerCase(r.locale).includes(Z) || de.kind.toLocaleLowerCase(r.locale).includes(Z)));
  }, [y, (W = f.value) == null ? void 0 : W.items, h, r.locale]), M = v.useMemo(() => {
    var Z, le, de;
    return {
      total: ((Z = f.value) == null ? void 0 : Z.items.length) ?? 0,
      active: ((le = f.value) == null ? void 0 : le.items.filter((Y) => Y.status === "active").length) ?? 0,
      revoked: ((de = f.value) == null ? void 0 : de.items.filter((Y) => Y.status === "revoked").length) ?? 0
    };
  }, [(se = f.value) == null ? void 0 : se.items]), z = v.useMemo(() => [
    { id: "name", header: r.text("name"), cell: ({ row: Z }) => /* @__PURE__ */ E.jsxs("span", { className: "ps-primary-cell", children: [
      /* @__PURE__ */ E.jsx("strong", { children: Z.original.name }),
      /* @__PURE__ */ E.jsx("small", { children: Z.original.secretId })
    ] }) },
    { id: "kind", header: r.text("kind"), cell: ({ row: Z }) => /* @__PURE__ */ E.jsx("code", { children: Z.original.kind }) },
    { id: "status", header: r.text("status"), cell: ({ row: Z }) => /* @__PURE__ */ E.jsx(UN, { status: Z.original.status, t: r }) },
    { id: "version", header: r.text("version"), cell: ({ row: Z }) => `v${Z.original.version}` },
    { id: "rotated", header: r.text("rotated"), cell: ({ row: Z }) => /* @__PURE__ */ E.jsx("time", { dateTime: Z.original.lastRotatedAt, children: r.dateTime(Z.original.lastRotatedAt) }) },
    { id: "open", header: "", cell: () => /* @__PURE__ */ E.jsx(OR, { "aria-hidden": "true", size: 17 }) }
  ], [r]), $ = CR({ data: L, columns: z, getCoreRowModel: yR() });
  function V() {
    m((Z) => Z + 1);
  }
  function F(Z) {
    Z && (C == null ? void 0 : C.secretId) === Z.secretId && _(Z), w(void 0), V();
  }
  function K() {
    var le;
    const Z = (le = f.value) == null ? void 0 : le.nextCursor;
    Z && s((de) => {
      const Y = de.index + 1, te = de.cursors.slice(0, Y);
      return te[Y] = Z, { index: Y, cursors: te };
    });
  }
  return /* @__PURE__ */ E.jsxs("main", { className: "ps-page", children: [
    /* @__PURE__ */ E.jsxs("header", { className: "ps-page-header", children: [
      /* @__PURE__ */ E.jsxs("div", { children: [
        /* @__PURE__ */ E.jsx("p", { className: "ps-eyebrow", children: r.text("eyebrow") }),
        /* @__PURE__ */ E.jsx("h1", { children: r.text(i === "own" ? "ownTitle" : "tenantTitle") }),
        /* @__PURE__ */ E.jsx("p", { children: r.text(i === "own" ? "ownDescription" : "tenantDescription") })
      ] }),
      /* @__PURE__ */ E.jsxs(Kt, { variant: "primary", onClick: () => w("create"), children: [
        /* @__PURE__ */ E.jsx(lS, { "aria-hidden": "true", size: 16 }),
        r.text("addSecret")
      ] })
    ] }),
    /* @__PURE__ */ E.jsxs("section", { className: "ps-boundary", children: [
      /* @__PURE__ */ E.jsx(zR, { "aria-hidden": "true", size: 20 }),
      /* @__PURE__ */ E.jsxs("div", { children: [
        /* @__PURE__ */ E.jsx("strong", { children: r.text(i === "own" ? "ownBoundaryTitle" : "tenantBoundaryTitle") }),
        /* @__PURE__ */ E.jsx("span", { children: r.text(i === "own" ? "ownBoundaryDescription" : "tenantBoundaryDescription") })
      ] })
    ] }),
    /* @__PURE__ */ E.jsxs("section", { className: "ps-summary", "aria-label": r.text("status"), children: [
      /* @__PURE__ */ E.jsx(Id, { label: r.text("totalSecrets"), value: M.total, icon: /* @__PURE__ */ E.jsx(AR, { "aria-hidden": "true", size: 18 }) }),
      /* @__PURE__ */ E.jsx(Id, { label: r.text("activeSecrets"), value: M.active, tone: "success" }),
      /* @__PURE__ */ E.jsx(Id, { label: r.text("revokedSecrets"), value: M.revoked, tone: "danger" })
    ] }),
    /* @__PURE__ */ E.jsxs("section", { className: "ps-workspace", children: [
      /* @__PURE__ */ E.jsxs("div", { className: "ps-toolbar", children: [
        /* @__PURE__ */ E.jsxs("label", { className: "ps-search", children: [
          /* @__PURE__ */ E.jsx("span", { className: "ps-sr-only", children: r.text("search") }),
          /* @__PURE__ */ E.jsx(MR, { "aria-hidden": "true", size: 16 }),
          /* @__PURE__ */ E.jsx(ri, { value: y, onChange: (Z) => x(Z.target.value), placeholder: r.text("searchPlaceholder") })
        ] }),
        /* @__PURE__ */ E.jsxs(sp, { "aria-label": r.text("status"), value: h, onChange: (Z) => S(Z.target.value), children: [
          /* @__PURE__ */ E.jsx(bn, { value: "all", children: r.text("allStatuses") }),
          /* @__PURE__ */ E.jsx(bn, { value: "active", children: r.text("active") }),
          /* @__PURE__ */ E.jsx(bn, { value: "revoked", children: r.text("revoked") })
        ] })
      ] }),
      /* @__PURE__ */ E.jsx("div", { className: "ps-table-boundary", "aria-busy": f.loading, children: /* @__PURE__ */ E.jsxs("table", { className: "ps-table", children: [
        /* @__PURE__ */ E.jsx("thead", { children: $.getHeaderGroups().map((Z) => /* @__PURE__ */ E.jsx("tr", { children: Z.headers.map((le) => /* @__PURE__ */ E.jsx("th", { children: ky(le.column.columnDef.header, le.getContext()) }, le.id)) }, Z.id)) }),
        /* @__PURE__ */ E.jsxs("tbody", { children: [
          f.loading && !f.value ? /* @__PURE__ */ E.jsx(qd, { columns: z.length, text: r.text("loading") }) : null,
          !f.loading && f.error && !f.value ? /* @__PURE__ */ E.jsx(qd, { columns: z.length, text: r.text("loadFailed"), action: r.text("retry"), onAction: V }) : null,
          !f.loading && !f.error && L.length === 0 ? /* @__PURE__ */ E.jsx(qd, { columns: z.length, text: r.text("empty") }) : null,
          $.getRowModel().rows.map((Z) => /* @__PURE__ */ E.jsx("tr", { tabIndex: 0, onClick: () => _(Z.original), onKeyDown: (le) => {
            (le.key === "Enter" || le.key === " ") && (le.preventDefault(), _(Z.original));
          }, children: Z.getVisibleCells().map((le) => /* @__PURE__ */ E.jsx("td", { children: ky(le.column.columnDef.cell, le.getContext()) }, le.id)) }, Z.id))
        ] })
      ] }) }),
      /* @__PURE__ */ E.jsxs("div", { className: "ps-pagination", children: [
        /* @__PURE__ */ E.jsx("span", { children: r.text("page", { page: a.index + 1 }) }),
        /* @__PURE__ */ E.jsxs("div", { children: [
          /* @__PURE__ */ E.jsx(Kt, { disabled: a.index === 0 || f.loading, onClick: () => s((Z) => ({ ...Z, index: Z.index - 1 })), children: r.text("previous") }),
          /* @__PURE__ */ E.jsx(Kt, { disabled: !((oe = f.value) != null && oe.nextCursor) || f.loading, onClick: K, children: r.text("next") })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ E.jsx(DN, { value: C, host: n, scope: i, t: r, onClose: () => _(void 0), onRotate: () => w("rotate"), onGrant: () => w("grant"), onRevoke: () => C && B(C) }),
    /* @__PURE__ */ E.jsx(MN, { open: R === "create", host: n, scope: i, t: r, onOpenChange: (Z) => {
      Z || w(void 0);
    }, onComplete: F }),
    /* @__PURE__ */ E.jsx(zN, { target: R === "rotate" ? C : void 0, host: n, scope: i, t: r, onOpenChange: (Z) => {
      Z || w(void 0);
    }, onComplete: F }),
    /* @__PURE__ */ E.jsx(jN, { target: R === "grant" ? C : void 0, host: n, scope: i, t: r, onOpenChange: (Z) => {
      Z || w(void 0);
    }, onComplete: () => {
      w(void 0), V();
    } }),
    /* @__PURE__ */ E.jsx(HN, { target: O, host: n, scope: i, t: r, onOpenChange: (Z) => {
      Z || B(void 0);
    }, onComplete: (Z) => {
      B(void 0), _(Z), V();
    } })
  ] });
}
function DN({ value: n, host: i, scope: r, t: a, onClose: s, onRotate: f, onGrant: d, onRevoke: g }) {
  return /* @__PURE__ */ E.jsx(Os, { open: !!n, onOpenChange: (m) => {
    m || s();
  }, children: n ? /* @__PURE__ */ E.jsxs(As, { kind: "drawer", title: n.name, description: a.text("detailsDescription"), closeLabel: a.text("close"), children: [
    /* @__PURE__ */ E.jsxs("div", { className: "ps-detail-actions", children: [
      /* @__PURE__ */ E.jsxs(Kt, { onClick: f, disabled: n.status !== "active", children: [
        /* @__PURE__ */ E.jsx(NR, { "aria-hidden": "true", size: 15 }),
        a.text("rotate")
      ] }),
      /* @__PURE__ */ E.jsxs(Kt, { variant: "danger", onClick: g, disabled: n.status !== "active", children: [
        /* @__PURE__ */ E.jsx(jR, { "aria-hidden": "true", size: 15 }),
        a.text("revokeSecret")
      ] })
    ] }),
    /* @__PURE__ */ E.jsxs("div", { className: "ps-security-note", children: [
      /* @__PURE__ */ E.jsx(DR, { "aria-hidden": "true", size: 17 }),
      /* @__PURE__ */ E.jsx("span", { children: a.text("securityNote") })
    ] }),
    /* @__PURE__ */ E.jsx(VN, { values: [[a.text("secretId"), n.secretId], [a.text("kind"), n.kind], [a.text("status"), a.text(n.status)], [a.text("version"), `v${n.version}`], [a.text("created"), a.dateTime(n.createdAt)], [a.text("updated"), a.dateTime(n.updatedAt)], [a.text("rotated"), a.dateTime(n.lastRotatedAt)]] }),
    /* @__PURE__ */ E.jsx(NN, { secret: n, host: i, scope: r, t: a, onIssue: d })
  ] }) : null });
}
function NN({ secret: n, host: i, scope: r, t: a, onIssue: s }) {
  var h, S, C;
  const [f, d] = v.useState({ loading: !0 }), [g, m] = v.useState(0), [y, x] = v.useState();
  return v.useEffect(() => {
    const _ = new AbortController();
    return d((R) => ({ ...R, loading: !0, error: void 0 })), PR(i, r, n.secretId, void 0, _.signal).then((R) => d({ loading: !1, value: R }), (R) => {
      _.signal.aborted || d({ loading: !1, error: fp(R) });
    }), () => _.abort();
  }, [i, r, n.secretId, g]), /* @__PURE__ */ E.jsxs("section", { className: "ps-grants", children: [
    /* @__PURE__ */ E.jsxs("div", { className: "ps-section-heading", children: [
      /* @__PURE__ */ E.jsxs("div", { children: [
        /* @__PURE__ */ E.jsx("h2", { children: a.text("grants") }),
        /* @__PURE__ */ E.jsx("span", { children: ((h = f.value) == null ? void 0 : h.items.length) ?? 0 })
      ] }),
      /* @__PURE__ */ E.jsxs(Kt, { variant: "primary", onClick: s, disabled: n.status !== "active", children: [
        /* @__PURE__ */ E.jsx(lS, { "aria-hidden": "true", size: 15 }),
        a.text("issueGrant")
      ] })
    ] }),
    f.loading && !f.value ? /* @__PURE__ */ E.jsx("p", { className: "ps-state", children: a.text("loading") }) : null,
    f.error && !f.value ? /* @__PURE__ */ E.jsxs("p", { className: "ps-state", children: [
      a.text("grantLoadFailed"),
      " ",
      /* @__PURE__ */ E.jsx(Kt, { variant: "ghost", onClick: () => m((_) => _ + 1), children: a.text("retry") })
    ] }) : null,
    !f.loading && ((S = f.value) == null ? void 0 : S.items.length) === 0 ? /* @__PURE__ */ E.jsx("p", { className: "ps-state", children: a.text("noGrants") }) : null,
    /* @__PURE__ */ E.jsx("div", { className: "ps-grant-list", children: (C = f.value) == null ? void 0 : C.items.map((_) => /* @__PURE__ */ E.jsxs("article", { className: "ps-grant-card", children: [
      /* @__PURE__ */ E.jsxs("div", { children: [
        /* @__PURE__ */ E.jsx("strong", { children: _.routeKey }),
        /* @__PURE__ */ E.jsx(h1, { tone: $N(_.status), children: a.text(_.status) })
      ] }),
      /* @__PURE__ */ E.jsxs("dl", { children: [
        /* @__PURE__ */ E.jsx("dt", { children: a.text("connection") }),
        /* @__PURE__ */ E.jsx("dd", { children: _.connectionKey }),
        /* @__PURE__ */ E.jsx("dt", { children: a.text("expires") }),
        /* @__PURE__ */ E.jsx("dd", { children: a.dateTime(_.expiresAt) })
      ] }),
      /* @__PURE__ */ E.jsx(Kt, { variant: "ghost", disabled: _.status === "revoked" || _.status === "expired", onClick: () => x(_), children: a.text("revokeGrant") })
    ] }, _.grantId)) }),
    /* @__PURE__ */ E.jsx(LN, { target: y, host: i, scope: r, t: a, onOpenChange: (_) => {
      _ || x(void 0);
    }, onComplete: () => {
      x(void 0), m((_) => _ + 1);
    } })
  ] });
}
function MN({ open: n, host: i, scope: r, t: a, onOpenChange: s, onComplete: f }) {
  const [d, g] = v.useState(""), [m, y] = v.useState("provider_api_key"), [x, h] = v.useState(""), S = Ds();
  v.useEffect(() => {
    n || (g(""), y("provider_api_key"), h(""), S.reset());
  }, [n]);
  async function C(_) {
    if (_.preventDefault(), !x1(d) || !b1(x)) {
      S.markInvalid();
      return;
    }
    await S.run(() => UR(i, r, { name: d, kind: m, secretValue: x }), f), h("");
  }
  return /* @__PURE__ */ E.jsx(Os, { open: n, onOpenChange: (_) => {
    S.loading || s(_);
  }, children: /* @__PURE__ */ E.jsx(As, { title: a.text("createTitle"), description: a.text("createDescription"), closeLabel: a.text("close"), children: /* @__PURE__ */ E.jsxs("form", { className: "ps-form", onSubmit: C, children: [
    /* @__PURE__ */ E.jsx(vl, { label: a.text("name"), children: /* @__PURE__ */ E.jsx(ri, { value: d, onChange: (_) => g(_.target.value), maxLength: 160, required: !0, autoFocus: !0 }) }),
    /* @__PURE__ */ E.jsx(vl, { label: a.text("kind"), children: /* @__PURE__ */ E.jsxs(sp, { value: m, onChange: (_) => y(_.target.value), children: [
      /* @__PURE__ */ E.jsx(bn, { value: "provider_api_key", children: "provider_api_key" }),
      /* @__PURE__ */ E.jsx(bn, { value: "bearer_token", children: "bearer_token" }),
      /* @__PURE__ */ E.jsx(bn, { value: "generic_credential", children: "generic_credential" })
    ] }) }),
    /* @__PURE__ */ E.jsx(S1, { value: x, setValue: h, t: a }),
    " ",
    /* @__PURE__ */ E.jsx(Ns, { mutation: S, t: a }),
    /* @__PURE__ */ E.jsx(cp, { mutation: S, t: a, submit: a.text("save"), onCancel: () => s(!1) })
  ] }) }) });
}
function zN({ target: n, host: i, scope: r, t: a, onOpenChange: s, onComplete: f }) {
  const [d, g] = v.useState(""), m = Ds();
  v.useEffect(() => {
    n || (g(""), m.reset());
  }, [n]);
  async function y(x) {
    if (x.preventDefault(), !n || !b1(d)) {
      m.markInvalid();
      return;
    }
    await m.run(() => $R(i, r, { secretId: n.secretId, expectedVersion: n.version, secretValue: d }), f), g("");
  }
  return /* @__PURE__ */ E.jsx(Os, { open: !!n, onOpenChange: (x) => {
    m.loading || s(x);
  }, children: n ? /* @__PURE__ */ E.jsx(As, { title: a.text("rotateTitle"), description: a.text("rotateDescription"), closeLabel: a.text("close"), children: /* @__PURE__ */ E.jsxs("form", { className: "ps-form", onSubmit: y, children: [
    /* @__PURE__ */ E.jsx(S1, { value: d, setValue: g, t: a, autoFocus: !0 }),
    /* @__PURE__ */ E.jsx(Ns, { mutation: m, t: a }),
    /* @__PURE__ */ E.jsx(cp, { mutation: m, t: a, submit: a.text("confirmRotate"), onCancel: () => s(!1) })
  ] }) }) : null });
}
function jN({ target: n, host: i, scope: r, t: a, onOpenChange: s, onComplete: f }) {
  const [d, g] = v.useState({ routeKey: "", routeRevision: "", connectionKey: "", connectionRevision: "", expiresInSeconds: 3600 }), m = Ds();
  v.useEffect(() => {
    n || (g({ routeKey: "", routeRevision: "", connectionKey: "", connectionRevision: "", expiresInSeconds: 3600 }), m.reset());
  }, [n]);
  function y(h, S) {
    g((C) => ({ ...C, [h]: S }));
  }
  async function x(h) {
    if (h.preventDefault(), !n || ![d.routeKey, d.routeRevision, d.connectionKey, d.connectionRevision].every(BN)) {
      m.markInvalid();
      return;
    }
    await m.run(() => GR(i, r, { secretId: n.secretId, ...d }), f);
  }
  return /* @__PURE__ */ E.jsx(Os, { open: !!n, onOpenChange: (h) => {
    m.loading || s(h);
  }, children: n ? /* @__PURE__ */ E.jsx(As, { title: a.text("grantTitle"), description: a.text("grantDescription"), closeLabel: a.text("close"), children: /* @__PURE__ */ E.jsxs("form", { className: "ps-form ps-form-grid", onSubmit: x, children: [
    /* @__PURE__ */ E.jsx(vl, { label: a.text("routeKey"), children: /* @__PURE__ */ E.jsx(ri, { value: d.routeKey, onChange: (h) => y("routeKey", h.target.value), required: !0, autoFocus: !0 }) }),
    /* @__PURE__ */ E.jsx(vl, { label: a.text("routeRevision"), children: /* @__PURE__ */ E.jsx(ri, { value: d.routeRevision, onChange: (h) => y("routeRevision", h.target.value), required: !0 }) }),
    /* @__PURE__ */ E.jsx(vl, { label: a.text("connectionKey"), children: /* @__PURE__ */ E.jsx(ri, { value: d.connectionKey, onChange: (h) => y("connectionKey", h.target.value), required: !0 }) }),
    /* @__PURE__ */ E.jsx(vl, { label: a.text("connectionRevision"), children: /* @__PURE__ */ E.jsx(ri, { value: d.connectionRevision, onChange: (h) => y("connectionRevision", h.target.value), required: !0 }) }),
    /* @__PURE__ */ E.jsx(vl, { label: a.text("ttl"), children: /* @__PURE__ */ E.jsxs(sp, { value: d.expiresInSeconds, onChange: (h) => y("expiresInSeconds", Number(h.target.value)), children: [
      /* @__PURE__ */ E.jsx(bn, { value: 3600, children: a.text("oneHour") }),
      /* @__PURE__ */ E.jsx(bn, { value: 21600, children: a.text("sixHours") }),
      /* @__PURE__ */ E.jsx(bn, { value: 86400, children: a.text("oneDay") }),
      /* @__PURE__ */ E.jsx(bn, { value: 604800, children: a.text("sevenDays") })
    ] }) }),
    /* @__PURE__ */ E.jsx(Ns, { mutation: m, t: a }),
    /* @__PURE__ */ E.jsx(cp, { mutation: m, t: a, submit: a.text("confirmGrant"), onCancel: () => s(!1) })
  ] }) }) : null });
}
function HN({ target: n, host: i, scope: r, t: a, onOpenChange: s, onComplete: f }) {
  return /* @__PURE__ */ E.jsx(y1, { open: !!n, title: a.text("revokeSecretTitle"), description: a.text("revokeSecretDescription"), clientAction: (d) => n ? BR(i, r, { secretId: n.secretId, expectedVersion: n.version, reason: d }) : Promise.reject(), t: a, onOpenChange: s, onComplete: f });
}
function LN({ target: n, host: i, scope: r, t: a, onOpenChange: s, onComplete: f }) {
  return /* @__PURE__ */ E.jsx(y1, { open: !!n, title: a.text("revokeGrantTitle"), description: a.text("revokeGrantDescription"), clientAction: (d) => n ? IR(i, r, { secretId: n.secretId, grantId: n.grantId, expectedRevision: n.revision, reason: d }) : Promise.reject(), t: a, onOpenChange: s, onComplete: f });
}
function y1({ open: n, title: i, description: r, clientAction: a, t: s, onOpenChange: f, onComplete: d }) {
  const [g, m] = v.useState(""), y = Ds();
  v.useEffect(() => {
    n || (m(""), y.reset());
  }, [n]);
  async function x(h) {
    if (h.preventDefault(), !x1(g)) {
      y.markInvalid();
      return;
    }
    await y.run(() => a(g), d);
  }
  return /* @__PURE__ */ E.jsx(xN, { open: n, onOpenChange: (h) => {
    y.loading || f(h);
  }, children: /* @__PURE__ */ E.jsx(CN, { title: i, description: r, children: /* @__PURE__ */ E.jsxs("form", { className: "ps-form", onSubmit: x, children: [
    /* @__PURE__ */ E.jsx(vl, { label: s.text("reason"), children: /* @__PURE__ */ E.jsx(ri, { value: g, onChange: (h) => m(h.target.value), placeholder: s.text("reasonPlaceholder"), maxLength: 256, required: !0, autoFocus: !0 }) }),
    /* @__PURE__ */ E.jsx(Ns, { mutation: y, t: s }),
    /* @__PURE__ */ E.jsxs("div", { className: "ps-form-actions", children: [
      /* @__PURE__ */ E.jsx(bN, { asChild: !0, children: /* @__PURE__ */ E.jsx(Kt, { type: "button", disabled: y.loading, children: s.text("cancel") }) }),
      /* @__PURE__ */ E.jsx(Kt, { variant: "danger", disabled: y.loading, children: y.loading ? s.text("working") : s.text("confirmRevoke") })
    ] })
  ] }) }) });
}
function Ds() {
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
        r.current && i({ loading: !1, error: fp(f) });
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
function Ns({ mutation: n, t: i }) {
  return n.invalidInput ? /* @__PURE__ */ E.jsx("p", { className: "ps-form-error", role: "alert", children: i.text("invalidForm") }) : n.error ? /* @__PURE__ */ E.jsx("p", { className: "ps-form-error", role: "alert", children: PN(n.error, i) }) : null;
}
function cp({ mutation: n, t: i, submit: r, onCancel: a }) {
  return /* @__PURE__ */ E.jsxs("div", { className: "ps-form-actions", children: [
    /* @__PURE__ */ E.jsx(Kt, { type: "button", onClick: a, disabled: n.loading, children: i.text("cancel") }),
    /* @__PURE__ */ E.jsx(Kt, { variant: "primary", disabled: n.loading, children: n.loading ? i.text("working") : r })
  ] });
}
function vl({ label: n, children: i }) {
  return /* @__PURE__ */ E.jsxs("label", { className: "ps-field", children: [
    /* @__PURE__ */ E.jsx("span", { children: n }),
    i
  ] });
}
function S1({ value: n, setValue: i, t: r, autoFocus: a = !1 }) {
  return /* @__PURE__ */ E.jsxs(vl, { label: r.text("secretValue"), children: [
    /* @__PURE__ */ E.jsx(ri, { type: "password", value: n, onChange: (s) => i(s.target.value), minLength: 1, maxLength: 49152, required: !0, autoFocus: a, autoComplete: "new-password" }),
    /* @__PURE__ */ E.jsx("small", { children: r.text("secretValueHint") })
  ] });
}
function Id({ label: n, value: i, tone: r, icon: a }) {
  return /* @__PURE__ */ E.jsxs("div", { className: `ps-summary-item ${r ? `ps-summary-item--${r}` : ""}`, children: [
    /* @__PURE__ */ E.jsxs("span", { children: [
      a,
      n
    ] }),
    /* @__PURE__ */ E.jsx("strong", { children: i })
  ] });
}
function qd({ columns: n, text: i, action: r, onAction: a }) {
  return /* @__PURE__ */ E.jsx("tr", { children: /* @__PURE__ */ E.jsx("td", { colSpan: n, children: /* @__PURE__ */ E.jsxs("div", { className: "ps-state", children: [
    i,
    r && a ? /* @__PURE__ */ E.jsx(Kt, { variant: "ghost", onClick: a, children: r }) : null
  ] }) }) });
}
function VN({ values: n }) {
  return /* @__PURE__ */ E.jsx("dl", { className: "ps-detail-grid", children: n.map(([i, r]) => /* @__PURE__ */ E.jsxs("div", { children: [
    /* @__PURE__ */ E.jsx("dt", { children: i }),
    /* @__PURE__ */ E.jsx("dd", { children: r })
  ] }, i)) });
}
function UN({ status: n, t: i }) {
  return /* @__PURE__ */ E.jsx(h1, { tone: n === "active" ? "success" : "danger", children: i.text(n) });
}
function $N(n) {
  return n === "active" ? "success" : n === "pending_activation" ? "warning" : n === "revoked" ? "danger" : "neutral";
}
function BN(n) {
  return /^[A-Za-z0-9][A-Za-z0-9_.:-]{0,190}$/.test(n);
}
function x1(n) {
  return n === n.trim() && n.length > 0 && n.length <= 256 && !/[<>\u0000-\u001f\u007f]/.test(n);
}
function b1(n) {
  return n.length > 0 && new TextEncoder().encode(n).length <= 49152;
}
function fp(n) {
  return n instanceof xl ? n : new xl(503, "request_failed");
}
function PN(n, i) {
  return n.status === 403 ? i.text("forbidden") : n.status === 409 ? i.text("conflict") : n.status === 429 ? i.text("rateLimited") : i.text("mutationFailed");
}
const GN = '/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */@layer utilities;:where(.ps-page,.ps-drawer,.ps-modal,.ps-alert,.ps-select-content),:where(.ps-page,.ps-drawer,.ps-modal,.ps-alert,.ps-select-content) *{box-sizing:border-box}:where(.ps-page,.ps-drawer,.ps-modal,.ps-alert,.ps-select-content){--ps-canvas:#f5f6f8;--ps-surface:#fff;--ps-subtle:#f8f9fb;--ps-muted:#f1f3f7;--ps-text:#17191c;--ps-secondary:#60656f;--ps-tertiary:#8a9099;--ps-border:#e2e5e9;--ps-border-strong:#cbd0d7;--ps-action:#2457d6;--ps-action-hover:#1e49b5;--ps-selection:#eaf0ff;--ps-focus:#7ea2ff;--ps-success:#137a50;--ps-success-bg:#137a5014;--ps-warning:#a15c08;--ps-warning-bg:#f59e0b1a;--ps-danger:#b6362e;--ps-danger-bg:#b6362e14;color:var(--ps-text);font-feature-settings:"kern" 1,"tnum" 1;font:14px/1.55 Avenir Next,Inter,SF Pro Text,PingFang SC,Hiragino Sans,Yu Gothic UI,Microsoft YaHei,system-ui,sans-serif}.ps-page{background:var(--ps-canvas);width:min(100%,1440px);min-height:100%;margin:0 auto;padding:28px 32px}.ps-page-header{justify-content:space-between;align-items:flex-start;gap:28px;margin-bottom:20px;display:flex}.ps-page-header h1{letter-spacing:-.025em;margin:0;font-size:24px;font-weight:600;line-height:1.25}.ps-page-header p:not(.ps-eyebrow){max-width:720px;color:var(--ps-secondary);margin:5px 0 0}.ps-eyebrow{color:var(--ps-action);letter-spacing:.16em;text-transform:uppercase;margin:0 0 4px;font-size:12px;font-weight:700}.ps-boundary{color:#2457d6;background:#eaf0ff;border:1px solid #2457d62e;border-radius:12px;grid-template-columns:auto minmax(0,1fr);align-items:center;gap:11px;min-height:62px;margin-bottom:16px;padding:12px 16px;display:grid}.ps-boundary div{gap:1px;display:grid}.ps-boundary strong{font-size:13px;font-weight:600}.ps-boundary span{color:var(--ps-secondary);font-size:12px}.ps-summary{border:1px solid var(--ps-border);background:var(--ps-surface);border-radius:16px;grid-template-columns:repeat(3,minmax(0,1fr));margin-bottom:16px;display:grid;overflow:hidden;box-shadow:0 1px 2px #17191c09}.ps-summary-item{border-right:1px solid var(--ps-border);align-content:center;gap:4px;min-height:92px;padding:16px 20px;display:grid}.ps-summary-item:last-child{border-right:0}.ps-summary-item span{color:var(--ps-secondary);align-items:center;gap:7px;font-size:12px;font-weight:600;display:flex}.ps-summary-item strong{font-variant-numeric:tabular-nums;font-size:28px;font-weight:600;line-height:1.1}.ps-summary-item--success strong{color:var(--ps-success)}.ps-summary-item--danger strong{color:var(--ps-danger)}.ps-workspace{background:var(--ps-surface);border:1px solid #17191c1f;border-radius:16px;overflow:hidden;box-shadow:0 10px 30px #17191c0e}.ps-toolbar{border-bottom:1px solid var(--ps-border);background:var(--ps-subtle);justify-content:space-between;align-items:center;gap:12px;min-height:58px;padding:10px 14px;display:flex}.ps-toolbar>.ps-input{width:170px}.ps-search{width:min(420px,60%);display:block;position:relative}.ps-search>svg{z-index:1;color:var(--ps-tertiary);position:absolute;top:12px;left:12px}.ps-search .ps-input{width:100%;padding-left:36px}.ps-input{border:1px solid var(--ps-border-strong);min-height:40px;color:var(--ps-text);background:var(--ps-surface);font:inherit;border-radius:10px;outline:none;padding:8px 14px;transition:border-color .15s,box-shadow .15s;box-shadow:0 1px 2px #17191c0a}.ps-select-trigger{text-align:left;cursor:pointer;justify-content:space-between;align-items:center;gap:6px;display:inline-flex}.ps-select-trigger:disabled{opacity:.55;cursor:not-allowed}.ps-select-trigger>span:first-child{text-overflow:ellipsis;white-space:nowrap;min-width:0;overflow:hidden}.ps-select-icon{color:var(--ps-secondary);flex:none;align-items:center;display:inline-flex}.ps-select-content{z-index:140;min-width:var(--radix-select-trigger-width);max-height:min(320px,var(--radix-select-content-available-height,320px));background:var(--ps-surface);border:1px solid #17191c1f;border-radius:12px;position:relative;overflow:hidden;box-shadow:0 14px 36px #17191c29}.ps-select-viewport{padding:4px}.ps-select-item{min-height:34px;color:var(--ps-text);cursor:pointer;-webkit-user-select:none;-moz-user-select:none;user-select:none;border-radius:8px;outline:none;align-items:center;padding:6px 28px 6px 10px;font-size:13px;line-height:1.35;display:flex;position:relative}.ps-select-item[data-highlighted]{background:var(--ps-selection);color:var(--ps-action)}.ps-select-item[data-state=checked]{color:var(--ps-action);font-weight:600}.ps-select-item[data-disabled]{opacity:.5;pointer-events:none}.ps-select-item-indicator{color:var(--ps-action);justify-content:center;align-items:center;display:inline-flex;position:absolute;right:8px}.ps-input:focus-visible,.ps-button:focus-visible,.ps-icon-button:focus-visible,.ps-table tbody tr:focus-visible{outline:2px solid var(--ps-focus);outline-offset:2px}.ps-button{border:1px solid var(--ps-border);min-height:40px;color:var(--ps-text);background:var(--ps-surface);font:inherit;cursor:pointer;border-radius:10px;justify-content:center;align-items:center;gap:7px;padding:0 16px;font-size:13px;font-weight:600;transition:background-color .15s,border-color .15s,color .15s,box-shadow .15s;display:inline-flex;box-shadow:0 1px 2px #17191c0d}.ps-button:hover:not(:disabled){color:var(--ps-action);background:#fff;border-color:#2457d659}.ps-button:disabled{opacity:.45;cursor:not-allowed}.ps-button--primary{border-color:var(--ps-action);color:#fff;background:var(--ps-action);box-shadow:0 1px 1px #1c3d9126,0 6px 18px #2457d624}.ps-button--primary:hover:not(:disabled){border-color:var(--ps-action-hover);background:var(--ps-action-hover);color:#fff}.ps-button--danger{color:var(--ps-danger);background:var(--ps-danger-bg);box-shadow:none;border-color:#b6362e3d}.ps-button--ghost{min-height:32px;color:var(--ps-danger);box-shadow:none;background:0 0;border-color:#0000;padding:0 10px}.ps-table-boundary{min-height:330px;overflow-x:auto}.ps-table{border-collapse:collapse;width:100%;min-width:820px}.ps-table th{border-bottom:1px solid var(--ps-border);height:40px;color:var(--ps-secondary);background:var(--ps-subtle);text-align:left;white-space:nowrap;padding:0 14px;font-size:12px;font-weight:600}.ps-table td{border-bottom:1px solid var(--ps-border);color:#383b40;height:56px;padding:8px 14px}.ps-table tbody tr{cursor:pointer;outline:none}.ps-table tbody tr:hover{background:#f8f9fb}.ps-table code,.ps-detail-grid dd,.ps-grant-card dd{overflow-wrap:anywhere;font-family:SFMono-Regular,Consolas,monospace;font-size:12px}.ps-primary-cell{gap:2px;display:grid}.ps-primary-cell strong{color:var(--ps-text);font-weight:600}.ps-primary-cell small{max-width:390px;color:var(--ps-tertiary);text-overflow:ellipsis;white-space:nowrap;font-family:SFMono-Regular,Consolas,monospace;font-size:12px;overflow:hidden}.ps-pagination{min-height:54px;color:var(--ps-tertiary);justify-content:space-between;align-items:center;padding:8px 14px;font-size:12px;display:flex}.ps-pagination div{gap:8px;display:flex}.ps-badge{border:1px solid #17191c1a;border-radius:9999px;align-items:center;gap:6px;min-height:24px;padding:2px 10px;font-size:12px;font-weight:600;display:inline-flex}.ps-badge:before{content:"";opacity:.7;background:currentColor;border-radius:9999px;width:6px;height:6px}.ps-badge--success{color:var(--ps-success);background:var(--ps-success-bg);border-color:#137a5033}.ps-badge--warning{color:var(--ps-warning);background:var(--ps-warning-bg);border-color:#a15c0838}.ps-badge--danger{color:var(--ps-danger);background:var(--ps-danger-bg);border-color:#b6362e38}.ps-badge--neutral{color:var(--ps-secondary);background:var(--ps-subtle);border-color:#17191c1a}.ps-state{min-height:190px;color:var(--ps-secondary);text-align:center;justify-content:center;align-items:center;gap:8px;display:flex}.ps-state button{color:var(--ps-action);font:inherit;cursor:pointer;background:0 0;border:0;padding:0;font-weight:600;text-decoration:underline}.ps-overlay{z-index:90;-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);background:#17191c73;animation:.15s ease-out ps-fade-in;position:fixed;top:0;right:0;bottom:0;left:0}.ps-modal,.ps-alert{z-index:100;background:var(--ps-surface);border:1px solid #17191c1f;border-radius:18px;width:min(92vw,560px);max-height:min(86vh,760px);position:fixed;top:50%;left:50%;overflow-y:auto;transform:translate(-50%,-50%);box-shadow:0 28px 90px #17191c3d}.ps-alert{width:min(92vw,480px);padding:24px}.ps-alert>h2{margin:0;font-size:19px;font-weight:600}.ps-alert>p{color:var(--ps-secondary);margin:7px 0 18px}.ps-drawer{z-index:100;border-left:1px solid var(--ps-border);background:var(--ps-surface);width:min(94vw,600px);height:100vh;position:fixed;top:0;right:0;overflow-y:auto;box-shadow:-18px 0 48px #17191c2e}.ps-dialog-heading{border-bottom:1px solid var(--ps-border);background:#f8f9fb99;justify-content:space-between;align-items:flex-start;gap:18px;padding:20px 24px 16px;display:flex}.ps-dialog-heading h2{letter-spacing:-.03em;margin:0;font-size:20px;font-weight:600;line-height:1.3}.ps-dialog-heading p{color:var(--ps-secondary);margin:5px 0 0;font-size:13px}.ps-icon-button{width:36px;height:36px;color:var(--ps-secondary);cursor:pointer;background:0 0;border:1px solid #0000;border-radius:10px;flex:none;justify-content:center;align-items:center;display:inline-flex}.ps-icon-button:hover{border-color:var(--ps-border);background:var(--ps-subtle);color:var(--ps-text)}.ps-dialog-body{padding:20px 24px 24px}.ps-detail-actions{justify-content:flex-end;gap:8px;margin-bottom:14px;display:flex}.ps-security-note{color:#365c92;background:#f5f8fe;border:1px solid #dbe4f4;border-radius:8px;grid-template-columns:auto 1fr;gap:9px;margin-bottom:16px;padding:10px 12px;font-size:12px;display:grid}.ps-detail-grid{border:1px solid var(--ps-border);border-radius:8px;grid-template-columns:1fr 1fr;margin:0 0 24px;display:grid}.ps-detail-grid div{border-right:1px solid var(--ps-border);border-bottom:1px solid var(--ps-border);min-width:0;padding:10px 12px}.ps-detail-grid div:nth-child(2n){border-right:0}.ps-detail-grid dt{color:var(--ps-tertiary);text-transform:uppercase;margin-bottom:3px;font-size:12px}.ps-detail-grid dd{color:var(--ps-text);margin:0}.ps-section-heading{border-top:1px solid var(--ps-border);justify-content:space-between;align-items:center;gap:12px;padding-top:18px;display:flex}.ps-section-heading>div{align-items:center;gap:8px;display:flex}.ps-section-heading h2{margin:0;font-size:15px}.ps-section-heading span{min-width:23px;min-height:23px;color:var(--ps-secondary);background:var(--ps-muted);border-radius:99px;justify-content:center;align-items:center;font-size:12px;display:inline-flex}.ps-grants .ps-state{min-height:120px}.ps-grant-list{gap:8px;margin-top:12px;display:grid}.ps-grant-card{border:1px solid var(--ps-border);background:var(--ps-subtle);border-radius:8px;grid-template-columns:1fr auto;gap:8px 12px;padding:12px;display:grid}.ps-grant-card>div{align-items:center;gap:8px;display:flex}.ps-grant-card dl{grid-column:1;grid-template-columns:auto 1fr;gap:2px 8px;margin:0;display:grid}.ps-grant-card dt{color:var(--ps-tertiary);font-size:12px}.ps-grant-card dd{margin:0}.ps-grant-card>.ps-button{grid-area:1/2/3;align-self:center}.ps-form{gap:15px;display:grid}.ps-form-grid{grid-template-columns:1fr 1fr}.ps-field{color:var(--ps-secondary);gap:5px;font-size:12px;display:grid}.ps-field>span{color:var(--ps-text);font-weight:620}.ps-field small{color:var(--ps-tertiary);font-size:12px}.ps-form-grid .ps-form-error,.ps-form-grid .ps-form-actions{grid-column:1/-1}.ps-form-actions{justify-content:flex-end;gap:8px;padding-top:5px;display:flex}.ps-form-error{color:var(--ps-danger);background:var(--ps-danger-bg);border-radius:6px;margin:0;padding:8px 10px;font-size:12px}.ps-sr-only{clip:rect(0,0,0,0);white-space:nowrap;width:1px;height:1px;position:absolute;overflow:hidden}@keyframes ps-fade-in{0%{opacity:0}to{opacity:1}}@media(max-width:760px){.ps-page{padding:18px}.ps-page-header{flex-direction:column;align-items:stretch}.ps-summary{grid-template-columns:1fr}.ps-summary-item{border-right:0;border-bottom:1px solid var(--ps-border);min-height:68px}.ps-toolbar{flex-direction:column;align-items:stretch}.ps-search,.ps-toolbar>.ps-input{width:100%}.ps-detail-grid,.ps-form-grid{grid-template-columns:1fr}.ps-detail-grid div{border-right:0}.ps-drawer{width:100vw}.ps-grant-card{grid-template-columns:1fr}.ps-grant-card>.ps-button{grid-area:auto;justify-self:start}}@media(prefers-reduced-motion:reduce){.ps-overlay{animation:none}}', bg = "praxis-secret-module-v0.2.0";
let Fd = 0;
function C1(n, i, r) {
  if (!(n instanceof HTMLElement)) throw new TypeError("Praxis Secret mount container is invalid");
  if (N_(i), !i.hasCapability(D_[r])) throw new TypeError("Praxis Secret capability is missing");
  FN(), Fd += 1;
  const a = O_.createRoot(n);
  a.render(/* @__PURE__ */ E.jsx(AN, { host: i, scope: r }));
  let s = !0;
  return { unmount() {
    var f;
    s && (s = !1, a.unmount(), Fd -= 1, Fd === 0 && ((f = document.querySelector(`style[data-praxis-module="${bg}"]`)) == null || f.remove()));
  } };
}
function IN(n, i) {
  return C1(n, i, "own");
}
function qN(n, i) {
  return C1(n, i, "tenant");
}
function FN() {
  if (document.querySelector(`style[data-praxis-module="${bg}"]`)) return;
  const n = document.createElement("style");
  n.dataset.praxisModule = bg, n.textContent = GN, document.head.append(n);
}
var q0;
(q0 = window.__PRAXIS_CONSOLE_SOURCE_MODULE_REGISTRY_V1__) == null || q0.register({ moduleKey: "praxis-secret", ownerService: "praxis-secret", version: "0.2.0", exports: { mountPraxisSecretOwnModule: IN, mountPraxisSecretTenantModule: qN } });
export {
  IN as mountPraxisSecretOwnModule,
  qN as mountPraxisSecretTenantModule
};
