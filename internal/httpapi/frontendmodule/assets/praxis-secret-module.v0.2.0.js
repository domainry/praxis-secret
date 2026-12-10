function ib(l, u) {
  for (var i = 0; i < u.length; i++) {
    const o = u[i];
    if (typeof o != "string" && !Array.isArray(o)) {
      for (const s in o)
        if (s !== "default" && !(s in l)) {
          const f = Object.getOwnPropertyDescriptor(o, s);
          f && Object.defineProperty(l, s, f.get ? f : {
            enumerable: !0,
            get: () => o[s]
          });
        }
    }
  }
  return Object.freeze(Object.defineProperty(l, Symbol.toStringTag, { value: "Module" }));
}
function Lh(l) {
  return l && l.__esModule && Object.prototype.hasOwnProperty.call(l, "default") ? l.default : l;
}
var ks = { exports: {} }, ui = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var Pp;
function rb() {
  if (Pp) return ui;
  Pp = 1;
  var l = Symbol.for("react.transitional.element"), u = Symbol.for("react.fragment");
  function i(o, s, f) {
    var g = null;
    if (f !== void 0 && (g = "" + f), s.key !== void 0 && (g = "" + s.key), "key" in s) {
      f = {};
      for (var v in s)
        v !== "key" && (f[v] = s[v]);
    } else f = s;
    return s = f.ref, {
      $$typeof: l,
      type: o,
      key: g,
      ref: s !== void 0 ? s : null,
      props: f
    };
  }
  return ui.Fragment = u, ui.jsx = i, ui.jsxs = i, ui;
}
var Jp;
function ob() {
  return Jp || (Jp = 1, ks.exports = rb()), ks.exports;
}
var b = ob(), Ws = { exports: {} }, ii = {}, ef = { exports: {} }, tf = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var kp;
function cb() {
  return kp || (kp = 1, (function(l) {
    function u(F, ee) {
      var le = F.length;
      F.push(ee);
      e: for (; 0 < le; ) {
        var ze = le - 1 >>> 1, Te = F[ze];
        if (0 < s(Te, ee))
          F[ze] = ee, F[le] = Te, le = ze;
        else break e;
      }
    }
    function i(F) {
      return F.length === 0 ? null : F[0];
    }
    function o(F) {
      if (F.length === 0) return null;
      var ee = F[0], le = F.pop();
      if (le !== ee) {
        F[0] = le;
        e: for (var ze = 0, Te = F.length, Xt = Te >>> 1; ze < Xt; ) {
          var Rn = 2 * (ze + 1) - 1, jl = F[Rn], T = Rn + 1, $ = F[T];
          if (0 > s(jl, le))
            T < Te && 0 > s($, jl) ? (F[ze] = $, F[T] = le, ze = T) : (F[ze] = jl, F[Rn] = le, ze = Rn);
          else if (T < Te && 0 > s($, le))
            F[ze] = $, F[T] = le, ze = T;
          else break e;
        }
      }
      return ee;
    }
    function s(F, ee) {
      var le = F.sortIndex - ee.sortIndex;
      return le !== 0 ? le : F.id - ee.id;
    }
    if (l.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var f = performance;
      l.unstable_now = function() {
        return f.now();
      };
    } else {
      var g = Date, v = g.now();
      l.unstable_now = function() {
        return g.now() - v;
      };
    }
    var y = [], S = [], E = 1, h = null, _ = 3, x = !1, N = !1, O = !1, U = !1, H = typeof setTimeout == "function" ? setTimeout : null, Z = typeof clearTimeout == "function" ? clearTimeout : null, q = typeof setImmediate < "u" ? setImmediate : null;
    function I(F) {
      for (var ee = i(S); ee !== null; ) {
        if (ee.callback === null) o(S);
        else if (ee.startTime <= F)
          o(S), ee.sortIndex = ee.expirationTime, u(y, ee);
        else break;
        ee = i(S);
      }
    }
    function V(F) {
      if (O = !1, I(F), !N)
        if (i(y) !== null)
          N = !0, Y || (Y = !0, ge());
        else {
          var ee = i(S);
          ee !== null && ue(V, ee.startTime - F);
        }
    }
    var Y = !1, G = -1, X = 5, se = -1;
    function Se() {
      return U ? !0 : !(l.unstable_now() - se < X);
    }
    function Me() {
      if (U = !1, Y) {
        var F = l.unstable_now();
        se = F;
        var ee = !0;
        try {
          e: {
            N = !1, O && (O = !1, Z(G), G = -1), x = !0;
            var le = _;
            try {
              t: {
                for (I(F), h = i(y); h !== null && !(h.expirationTime > F && Se()); ) {
                  var ze = h.callback;
                  if (typeof ze == "function") {
                    h.callback = null, _ = h.priorityLevel;
                    var Te = ze(
                      h.expirationTime <= F
                    );
                    if (F = l.unstable_now(), typeof Te == "function") {
                      h.callback = Te, I(F), ee = !0;
                      break t;
                    }
                    h === i(y) && o(y), I(F);
                  } else o(y);
                  h = i(y);
                }
                if (h !== null) ee = !0;
                else {
                  var Xt = i(S);
                  Xt !== null && ue(
                    V,
                    Xt.startTime - F
                  ), ee = !1;
                }
              }
              break e;
            } finally {
              h = null, _ = le, x = !1;
            }
            ee = void 0;
          }
        } finally {
          ee ? ge() : Y = !1;
        }
      }
    }
    var ge;
    if (typeof q == "function")
      ge = function() {
        q(Me);
      };
    else if (typeof MessageChannel < "u") {
      var st = new MessageChannel(), P = st.port2;
      st.port1.onmessage = Me, ge = function() {
        P.postMessage(null);
      };
    } else
      ge = function() {
        H(Me, 0);
      };
    function ue(F, ee) {
      G = H(function() {
        F(l.unstable_now());
      }, ee);
    }
    l.unstable_IdlePriority = 5, l.unstable_ImmediatePriority = 1, l.unstable_LowPriority = 4, l.unstable_NormalPriority = 3, l.unstable_Profiling = null, l.unstable_UserBlockingPriority = 2, l.unstable_cancelCallback = function(F) {
      F.callback = null;
    }, l.unstable_forceFrameRate = function(F) {
      0 > F || 125 < F ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : X = 0 < F ? Math.floor(1e3 / F) : 5;
    }, l.unstable_getCurrentPriorityLevel = function() {
      return _;
    }, l.unstable_next = function(F) {
      switch (_) {
        case 1:
        case 2:
        case 3:
          var ee = 3;
          break;
        default:
          ee = _;
      }
      var le = _;
      _ = ee;
      try {
        return F();
      } finally {
        _ = le;
      }
    }, l.unstable_requestPaint = function() {
      U = !0;
    }, l.unstable_runWithPriority = function(F, ee) {
      switch (F) {
        case 1:
        case 2:
        case 3:
        case 4:
        case 5:
          break;
        default:
          F = 3;
      }
      var le = _;
      _ = F;
      try {
        return ee();
      } finally {
        _ = le;
      }
    }, l.unstable_scheduleCallback = function(F, ee, le) {
      var ze = l.unstable_now();
      switch (typeof le == "object" && le !== null ? (le = le.delay, le = typeof le == "number" && 0 < le ? ze + le : ze) : le = ze, F) {
        case 1:
          var Te = -1;
          break;
        case 2:
          Te = 250;
          break;
        case 5:
          Te = 1073741823;
          break;
        case 4:
          Te = 1e4;
          break;
        default:
          Te = 5e3;
      }
      return Te = le + Te, F = {
        id: E++,
        callback: ee,
        priorityLevel: F,
        startTime: le,
        expirationTime: Te,
        sortIndex: -1
      }, le > ze ? (F.sortIndex = le, u(S, F), i(y) === null && F === i(S) && (O ? (Z(G), G = -1) : O = !0, ue(V, le - ze))) : (F.sortIndex = Te, u(y, F), N || x || (N = !0, Y || (Y = !0, ge()))), F;
    }, l.unstable_shouldYield = Se, l.unstable_wrapCallback = function(F) {
      var ee = _;
      return function() {
        var le = _;
        _ = ee;
        try {
          return F.apply(this, arguments);
        } finally {
          _ = le;
        }
      };
    };
  })(tf)), tf;
}
var Wp;
function sb() {
  return Wp || (Wp = 1, ef.exports = cb()), ef.exports;
}
var nf = { exports: {} }, ce = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var eh;
function fb() {
  if (eh) return ce;
  eh = 1;
  var l = Symbol.for("react.transitional.element"), u = Symbol.for("react.portal"), i = Symbol.for("react.fragment"), o = Symbol.for("react.strict_mode"), s = Symbol.for("react.profiler"), f = Symbol.for("react.consumer"), g = Symbol.for("react.context"), v = Symbol.for("react.forward_ref"), y = Symbol.for("react.suspense"), S = Symbol.for("react.memo"), E = Symbol.for("react.lazy"), h = Symbol.for("react.activity"), _ = Symbol.for("react.view_transition"), x = Symbol.iterator;
  function N(T) {
    return T === null || typeof T != "object" ? null : (T = x && T[x] || T["@@iterator"], typeof T == "function" ? T : null);
  }
  var O = {
    isMounted: function() {
      return !1;
    },
    enqueueForceUpdate: function() {
    },
    enqueueReplaceState: function() {
    },
    enqueueSetState: function() {
    }
  }, U = Object.assign, H = {};
  function Z(T, $, te) {
    this.props = T, this.context = $, this.refs = H, this.updater = te || O;
  }
  Z.prototype.isReactComponent = {}, Z.prototype.setState = function(T, $) {
    if (typeof T != "object" && typeof T != "function" && T != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, T, $, "setState");
  }, Z.prototype.forceUpdate = function(T) {
    this.updater.enqueueForceUpdate(this, T, "forceUpdate");
  };
  function q() {
  }
  q.prototype = Z.prototype;
  function I(T, $, te) {
    this.props = T, this.context = $, this.refs = H, this.updater = te || O;
  }
  var V = I.prototype = new q();
  V.constructor = I, U(V, Z.prototype), V.isPureReactComponent = !0;
  var Y = Array.isArray;
  function G() {
  }
  var X = { H: null, A: null, T: null, S: null }, se = Object.prototype.hasOwnProperty;
  function Se(T, $, te) {
    var ne = te.ref;
    return {
      $$typeof: l,
      type: T,
      key: $,
      ref: ne !== void 0 ? ne : null,
      props: te
    };
  }
  function Me(T, $) {
    return Se(T.type, $, T.props);
  }
  function ge(T) {
    return typeof T == "object" && T !== null && T.$$typeof === l;
  }
  function st(T) {
    var $ = { "=": "=0", ":": "=2" };
    return "$" + T.replace(/[=:]/g, function(te) {
      return $[te];
    });
  }
  var P = /\/+/g;
  function ue(T, $) {
    return typeof T == "object" && T !== null && T.key != null ? st("" + T.key) : $.toString(36);
  }
  function F(T) {
    switch (T.status) {
      case "fulfilled":
        return T.value;
      case "rejected":
        throw T.reason;
      default:
        switch (typeof T.status == "string" ? T.then(G, G) : (T.status = "pending", T.then(
          function($) {
            T.status === "pending" && (T.status = "fulfilled", T.value = $);
          },
          function($) {
            T.status === "pending" && (T.status = "rejected", T.reason = $);
          }
        )), T.status) {
          case "fulfilled":
            return T.value;
          case "rejected":
            throw T.reason;
        }
    }
    throw T;
  }
  function ee(T, $, te, ne, be) {
    var _e = typeof T;
    (_e === "undefined" || _e === "boolean") && (T = null);
    var xe = !1;
    if (T === null) xe = !0;
    else
      switch (_e) {
        case "bigint":
        case "string":
        case "number":
          xe = !0;
          break;
        case "object":
          switch (T.$$typeof) {
            case l:
            case u:
              xe = !0;
              break;
            case E:
              return xe = T._init, ee(
                xe(T._payload),
                $,
                te,
                ne,
                be
              );
          }
      }
    if (xe)
      return be = be(T), xe = ne === "" ? "." + ue(T, 0) : ne, Y(be) ? (te = "", xe != null && (te = xe.replace(P, "$&/") + "/"), ee(be, $, te, "", function(Tn) {
        return Tn;
      })) : be != null && (ge(be) && (be = Me(
        be,
        te + (be.key == null || T && T.key === be.key ? "" : ("" + be.key).replace(
          P,
          "$&/"
        ) + "/") + xe
      )), $.push(be)), 1;
    xe = 0;
    var k = ne === "" ? "." : ne + ":";
    if (Y(T))
      for (var oe = 0; oe < T.length; oe++)
        ne = T[oe], _e = k + ue(ne, oe), xe += ee(
          ne,
          $,
          te,
          _e,
          be
        );
    else if (oe = N(T), typeof oe == "function")
      for (T = oe.call(T), oe = 0; !(ne = T.next()).done; )
        ne = ne.value, _e = k + ue(ne, oe++), xe += ee(
          ne,
          $,
          te,
          _e,
          be
        );
    else if (_e === "object") {
      if (typeof T.then == "function")
        return ee(
          F(T),
          $,
          te,
          ne,
          be
        );
      throw $ = String(T), Error(
        "Objects are not valid as a React child (found: " + ($ === "[object Object]" ? "object with keys {" + Object.keys(T).join(", ") + "}" : $) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return xe;
  }
  function le(T, $, te) {
    if (T == null) return T;
    var ne = [], be = 0;
    return ee(T, ne, "", "", function(_e) {
      return $.call(te, _e, be++);
    }), ne;
  }
  function ze(T) {
    if (T._status === -1) {
      var $ = T._result, te = $();
      te.then(
        function(ne) {
          (T._status === 0 || T._status === -1) && (T._status = 1, T._result = ne, te.status === void 0 && (te.status = "fulfilled", te.value = ne));
        },
        function(ne) {
          (T._status === 0 || T._status === -1) && (T._status = 2, T._result = ne, te.status === void 0 && (te.status = "rejected", te.reason = ne));
        }
      ), T._status === -1 && (T._status = 0, T._result = te);
    }
    if (T._status === 1) return T._result.default;
    throw T._result;
  }
  var Te = typeof reportError == "function" ? reportError : function(T) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var $ = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof T == "object" && T !== null && typeof T.message == "string" ? String(T.message) : String(T),
        error: T
      });
      if (!window.dispatchEvent($)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", T);
      return;
    }
    console.error(T);
  };
  function Xt(T) {
    var $ = X.T, te = {};
    te.types = $ !== null ? $.types : null, X.T = te;
    try {
      var ne = T(), be = X.S;
      be !== null && be(te, ne), typeof ne == "object" && ne !== null && typeof ne.then == "function" && ne.then(G, Te);
    } catch (_e) {
      Te(_e);
    } finally {
      $ !== null && te.types !== null && ($.types = te.types), X.T = $;
    }
  }
  function Rn(T) {
    var $ = X.T;
    if ($ !== null) {
      var te = $.types;
      te === null ? $.types = [T] : te.indexOf(T) === -1 && te.push(T);
    } else Xt(Rn.bind(null, T));
  }
  var jl = {
    map: le,
    forEach: function(T, $, te) {
      le(
        T,
        function() {
          $.apply(this, arguments);
        },
        te
      );
    },
    count: function(T) {
      var $ = 0;
      return le(T, function() {
        $++;
      }), $;
    },
    toArray: function(T) {
      return le(T, function($) {
        return $;
      }) || [];
    },
    only: function(T) {
      if (!ge(T))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return T;
    }
  };
  return ce.Activity = h, ce.Children = jl, ce.Component = Z, ce.Fragment = i, ce.Profiler = s, ce.PureComponent = I, ce.StrictMode = o, ce.Suspense = y, ce.ViewTransition = _, ce.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = X, ce.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(T) {
      return X.H.useMemoCache(T);
    }
  }, ce.addTransitionType = Rn, ce.cache = function(T) {
    return function() {
      return T.apply(null, arguments);
    };
  }, ce.cacheSignal = function() {
    return null;
  }, ce.cloneElement = function(T, $, te) {
    if (T == null)
      throw Error(
        "The argument must be a React element, but you passed " + T + "."
      );
    var ne = U({}, T.props), be = T.key;
    if ($ != null)
      for (_e in $.key !== void 0 && (be = "" + $.key), $)
        !se.call($, _e) || _e === "key" || _e === "__self" || _e === "__source" || _e === "ref" && $.ref === void 0 || (ne[_e] = $[_e]);
    var _e = arguments.length - 2;
    if (_e === 1) ne.children = te;
    else if (1 < _e) {
      for (var xe = Array(_e), k = 0; k < _e; k++)
        xe[k] = arguments[k + 2];
      ne.children = xe;
    }
    return Se(T.type, be, ne);
  }, ce.createContext = function(T) {
    return T = {
      $$typeof: g,
      _currentValue: T,
      _currentValue2: T,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, T.Provider = T, T.Consumer = {
      $$typeof: f,
      _context: T
    }, T;
  }, ce.createElement = function(T, $, te) {
    var ne, be = {}, _e = null;
    if ($ != null)
      for (ne in $.key !== void 0 && (_e = "" + $.key), $)
        se.call($, ne) && ne !== "key" && ne !== "__self" && ne !== "__source" && (be[ne] = $[ne]);
    var xe = arguments.length - 2;
    if (xe === 1) be.children = te;
    else if (1 < xe) {
      for (var k = Array(xe), oe = 0; oe < xe; oe++)
        k[oe] = arguments[oe + 2];
      be.children = k;
    }
    if (T && T.defaultProps)
      for (ne in xe = T.defaultProps, xe)
        be[ne] === void 0 && (be[ne] = xe[ne]);
    return Se(T, _e, be);
  }, ce.createRef = function() {
    return { current: null };
  }, ce.forwardRef = function(T) {
    return { $$typeof: v, render: T };
  }, ce.isValidElement = ge, ce.lazy = function(T) {
    return {
      $$typeof: E,
      _payload: { _status: -1, _result: T },
      _init: ze
    };
  }, ce.memo = function(T, $) {
    return {
      $$typeof: S,
      type: T,
      compare: $ === void 0 ? null : $
    };
  }, ce.startTransition = Xt, ce.unstable_useCacheRefresh = function() {
    return X.H.useCacheRefresh();
  }, ce.use = function(T) {
    return X.H.use(T);
  }, ce.useActionState = function(T, $, te) {
    return X.H.useActionState(T, $, te);
  }, ce.useCallback = function(T, $) {
    return X.H.useCallback(T, $);
  }, ce.useContext = function(T) {
    return X.H.useContext(T);
  }, ce.useDebugValue = function() {
  }, ce.useDeferredValue = function(T, $) {
    return X.H.useDeferredValue(T, $);
  }, ce.useEffect = function(T, $) {
    return X.H.useEffect(T, $);
  }, ce.useEffectEvent = function(T) {
    return X.H.useEffectEvent(T);
  }, ce.useId = function() {
    return X.H.useId();
  }, ce.useImperativeHandle = function(T, $, te) {
    return X.H.useImperativeHandle(T, $, te);
  }, ce.useInsertionEffect = function(T, $) {
    return X.H.useInsertionEffect(T, $);
  }, ce.useLayoutEffect = function(T, $) {
    return X.H.useLayoutEffect(T, $);
  }, ce.useMemo = function(T, $) {
    return X.H.useMemo(T, $);
  }, ce.useOptimistic = function(T, $) {
    return X.H.useOptimistic(T, $);
  }, ce.useReducer = function(T, $, te) {
    return X.H.useReducer(T, $, te);
  }, ce.useRef = function(T) {
    return X.H.useRef(T);
  }, ce.useState = function(T) {
    return X.H.useState(T);
  }, ce.useSyncExternalStore = function(T, $, te) {
    return X.H.useSyncExternalStore(
      T,
      $,
      te
    );
  }, ce.useTransition = function() {
    return X.H.useTransition();
  }, ce.version = "19.3.1", ce;
}
var th;
function Jf() {
  return th || (th = 1, nf.exports = fb()), nf.exports;
}
var lf = { exports: {} }, rt = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var nh;
function db() {
  if (nh) return rt;
  nh = 1;
  var l = Jf();
  function u(E) {
    var h = "https://react.dev/errors/" + E;
    if (1 < arguments.length) {
      h += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var _ = 2; _ < arguments.length; _++)
        h += "&args[]=" + encodeURIComponent(arguments[_]);
    }
    return "Minified React error #" + E + "; visit " + h + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function i() {
  }
  var o = {
    d: {
      f: i,
      r: function() {
        throw Error(u(522));
      },
      D: i,
      C: i,
      L: i,
      m: i,
      X: i,
      S: i,
      M: i
    },
    p: 0,
    findDOMNode: null
  }, s = Symbol.for("react.portal"), f = Symbol.for("react.recoverable"), g = Symbol.for("react.optimistic_key");
  function v(E, h, _) {
    var x = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: s,
      key: x == null ? null : x === g ? g : "" + x,
      children: E,
      containerInfo: h,
      implementation: _
    };
  }
  var y = l.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function S(E, h) {
    if (E === "font") return "";
    if (typeof h == "string")
      return h === "use-credentials" ? h : "";
  }
  return rt.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = o, rt.browser = function(E) {
    return { $$typeof: f, _reason: E };
  }, rt.createPortal = function(E, h) {
    var _ = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!h || h.nodeType !== 1 && h.nodeType !== 9 && h.nodeType !== 11)
      throw Error(u(299));
    return v(E, h, null, _);
  }, rt.flushSync = function(E) {
    var h = y.T, _ = o.p;
    try {
      if (y.T = null, o.p = 2, E) return E();
    } finally {
      y.T = h, o.p = _, o.d.f();
    }
  }, rt.preconnect = function(E, h) {
    typeof E == "string" && (h ? (h = h.crossOrigin, h = typeof h == "string" ? h === "use-credentials" ? h : "" : void 0) : h = null, o.d.C(E, h));
  }, rt.prefetchDNS = function(E) {
    typeof E == "string" && o.d.D(E);
  }, rt.preinit = function(E, h) {
    if (typeof E == "string" && h && typeof h.as == "string") {
      var _ = h.as, x = S(_, h.crossOrigin), N = typeof h.integrity == "string" ? h.integrity : void 0, O = typeof h.fetchPriority == "string" ? h.fetchPriority : void 0;
      _ === "style" ? o.d.S(
        E,
        typeof h.precedence == "string" ? h.precedence : void 0,
        {
          crossOrigin: x,
          integrity: N,
          fetchPriority: O
        }
      ) : _ === "script" && o.d.X(E, {
        crossOrigin: x,
        integrity: N,
        fetchPriority: O,
        nonce: typeof h.nonce == "string" ? h.nonce : void 0
      });
    }
  }, rt.preinitModule = function(E, h) {
    if (typeof E == "string")
      if (typeof h == "object" && h !== null) {
        if (h.as == null || h.as === "script") {
          var _ = S(
            h.as,
            h.crossOrigin
          );
          o.d.M(E, {
            crossOrigin: _,
            integrity: typeof h.integrity == "string" ? h.integrity : void 0,
            nonce: typeof h.nonce == "string" ? h.nonce : void 0,
            fetchPriority: typeof h.fetchPriority == "string" ? h.fetchPriority : void 0
          });
        }
      } else h == null && o.d.M(E);
  }, rt.preload = function(E, h) {
    if (typeof E == "string" && typeof h == "object" && h !== null && typeof h.as == "string") {
      var _ = h.as, x = S(_, h.crossOrigin);
      o.d.L(E, _, {
        crossOrigin: x,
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
  }, rt.preloadModule = function(E, h) {
    if (typeof E == "string")
      if (h) {
        var _ = S(h.as, h.crossOrigin);
        o.d.m(E, {
          as: typeof h.as == "string" && h.as !== "script" ? h.as : void 0,
          crossOrigin: _,
          integrity: typeof h.integrity == "string" ? h.integrity : void 0,
          nonce: typeof h.nonce == "string" ? h.nonce : void 0,
          fetchPriority: typeof h.fetchPriority == "string" ? h.fetchPriority : void 0
        });
      } else o.d.m(E);
  }, rt.requestFormReset = function(E) {
    o.d.r(E);
  }, rt.unstable_batchedUpdates = function(E, h) {
    return E(h);
  }, rt.useFormState = function(E, h, _) {
    return y.H.useFormState(E, h, _);
  }, rt.useFormStatus = function() {
    return y.H.useHostTransitionStatus();
  }, rt.version = "19.3.1", rt;
}
var lh;
function Bh() {
  if (lh) return lf.exports;
  lh = 1;
  function l() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l);
      } catch (u) {
        console.error(u);
      }
  }
  return l(), lf.exports = db(), lf.exports;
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
var ah;
function gb() {
  if (ah) return ii;
  ah = 1;
  var l = sb(), u = Jf(), i = Bh();
  function o(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var n = 2; n < arguments.length; n++)
        t += "&args[]=" + encodeURIComponent(arguments[n]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function s(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function f(e) {
    for (var t = e, n = t; n && !n.alternate; )
      t = n, (t.flags & 4098) !== 0 && (e = t.return), n = t.return;
    for (; t.return; ) t = t.return;
    return t.tag === 3 ? e : null;
  }
  function g(e) {
    if (e.tag === 13) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function v(e) {
    if (e.tag === 31) {
      var t = e.memoizedState;
      if (t === null && (e = e.alternate, e !== null && (t = e.memoizedState)), t !== null) return t.dehydrated;
    }
    return null;
  }
  function y(e) {
    if (f(e) !== e)
      throw Error(o(188));
  }
  function S(e) {
    var t = e.alternate;
    if (!t) {
      if (t = f(e), t === null) throw Error(o(188));
      return t !== e ? null : e;
    }
    for (var n = e, a = t; ; ) {
      var r = n.return;
      if (r === null) break;
      var c = r.alternate;
      if (c === null) {
        if (a = r.return, a !== null) {
          n = a;
          continue;
        }
        break;
      }
      if (r.child === c.child) {
        for (c = r.child; c; ) {
          if (c === n) return y(r), e;
          if (c === a) return y(r), t;
          c = c.sibling;
        }
        throw Error(o(188));
      }
      if (n.return !== a.return) n = r, a = c;
      else {
        for (var d = !1, m = r.child; m; ) {
          if (m === n) {
            d = !0, n = r, a = c;
            break;
          }
          if (m === a) {
            d = !0, a = r, n = c;
            break;
          }
          m = m.sibling;
        }
        if (!d) {
          for (m = c.child; m; ) {
            if (m === n) {
              d = !0, n = c, a = r;
              break;
            }
            if (m === a) {
              d = !0, a = c, n = r;
              break;
            }
            m = m.sibling;
          }
          if (!d) throw Error(o(189));
        }
      }
      if (n.alternate !== a) throw Error(o(190));
    }
    if (n.tag !== 3) throw Error(o(188));
    return n.stateNode.current === n ? e : t;
  }
  function E(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = E(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function h(e, t, n, a, r, c) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && n(e, a, r, c) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && h(
        e.child,
        t,
        n,
        a,
        r,
        c
      ))
        return !0;
      e = e.sibling;
    }
    return !1;
  }
  function _(e) {
    for (e = e.return; e !== null; ) {
      if (e.tag === 3 || e.tag === 5 || e.tag === 27) return e;
      e = e.return;
    }
    return null;
  }
  function x(e) {
    var t = !1;
    for (e = e.return; e !== null && (e.tag === 4 && (t = !0), !(e.tag === 3 || e.tag === 5 || e.tag === 27)); )
      e = e.return;
    return t;
  }
  function N(e) {
    var t = [null, null], n = _(e);
    return n === null || O(
      t,
      e,
      n.child,
      { foundSelf: !1 }
    ), t;
  }
  function O(e, t, n, a) {
    for (; n !== null; ) {
      if (n === t) a.foundSelf = !0;
      else if (n.tag === 5 || n.tag === 27 || n.tag === 6) {
        if (a.foundSelf) return e[1] = n, !0;
        e[0] = n;
      } else if ((n.tag !== 22 || n.memoizedState === null) && O(
        e,
        t,
        n.child,
        a
      ))
        return !0;
      n = n.sibling;
    }
    return !1;
  }
  function U(e) {
    switch (e.tag) {
      case 5:
      case 27:
      case 6:
        return e.stateNode;
      case 3:
        return e.stateNode.containerInfo;
      default:
        throw Error(o(559));
    }
  }
  var H = null, Z = null;
  function q(e, t, n) {
    return e === n ? !0 : e === t ? (H = e, !0) : !1;
  }
  function I(e, t, n) {
    return e === n ? (Z = e, !1) : e === t ? (Z !== null && (H = e), !0) : !1;
  }
  function V(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function Y(e, t, n) {
    for (var a = 0, r = e; r; r = n(r)) a++;
    r = 0;
    for (var c = t; c; c = n(c)) r++;
    for (; 0 < a - r; ) e = n(e), a--;
    for (; 0 < r - a; ) t = n(t), r--;
    for (; a--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = n(e), t = n(t);
    }
    return null;
  }
  var G = Object.assign, X = Symbol.for("react.element"), se = Symbol.for("react.transitional.element"), Se = Symbol.for("react.portal"), Me = Symbol.for("react.fragment"), ge = Symbol.for("react.strict_mode"), st = Symbol.for("react.profiler"), P = Symbol.for("react.consumer"), ue = Symbol.for("react.context"), F = Symbol.for("react.forward_ref"), ee = Symbol.for("react.suspense"), le = Symbol.for("react.suspense_list"), ze = Symbol.for("react.memo"), Te = Symbol.for("react.lazy"), Xt = Symbol.for("react.activity"), Rn = Symbol.for("react.legacy_hidden"), jl = Symbol.for("react.memo_cache_sentinel"), T = Symbol.for("react.view_transition"), $ = Symbol.for("react.recoverable"), te = Symbol.iterator;
  function ne(e) {
    return e === null || typeof e != "object" ? null : (e = te && e[te] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var be = Symbol.for("react.client.reference");
  function _e(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === be ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case Me:
        return "Fragment";
      case st:
        return "Profiler";
      case ge:
        return "StrictMode";
      case ee:
        return "Suspense";
      case le:
        return "SuspenseList";
      case Xt:
        return "Activity";
      case T:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case Se:
          return "Portal";
        case ue:
          return e.displayName || "Context";
        case P:
          return (e._context.displayName || "Context") + ".Consumer";
        case F:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case ze:
          return t = e.displayName || null, t !== null ? t : _e(e.type) || "Memo";
        case Te:
          t = e._payload, e = e._init;
          try {
            return _e(e(t));
          } catch {
          }
      }
    return null;
  }
  var xe = Array.isArray, k = u.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, oe = i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, Tn = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, ho = [], ca = -1;
  function ln(e) {
    return { current: e };
  }
  function et(e) {
    0 > ca || (e.current = ho[ca], ho[ca] = null, ca--);
  }
  function Ue(e, t) {
    ca++, ho[ca] = e.current, e.current = t;
  }
  var an = ln(null), fu = ln(null), kn = ln(null), gi = ln(null);
  function vi(e, t) {
    switch (Ue(kn, t), Ue(fu, e), Ue(an, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? up(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = up(t), e = ip(t, e);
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
    et(an), Ue(an, e);
  }
  function sa() {
    et(an), et(fu), et(kn);
  }
  function yo(e) {
    var t = e.memoizedState;
    t !== null && (Ja._currentValue = t.memoizedState, Ue(gi, e)), t = an.current;
    var n = ip(t, e.type);
    t !== n && (Ue(fu, e), Ue(an, n));
  }
  function mi(e) {
    fu.current === e && (et(an), et(fu)), gi.current === e && (et(gi), Ja._currentValue = Tn);
  }
  var So, Td;
  function Wn(e) {
    if (So === void 0)
      try {
        throw Error();
      } catch (n) {
        var t = n.stack.trim().match(/\n( *(at )?)/);
        So = t && t[1] || "", Td = -1 < n.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < n.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + So + e + Td;
  }
  var Eo = !1;
  function bo(e, t) {
    if (!e || Eo) return "";
    Eo = !0;
    var n = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var B = function() {
                throw Error();
              };
              if (Object.defineProperty(B.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(B, []);
                } catch (Q) {
                  var D = Q;
                }
                Reflect.construct(e, [], B);
              } else {
                try {
                  B.call();
                } catch (Q) {
                  D = Q;
                }
                B = !1;
                try {
                  var z = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), B = !0, new e();
                } finally {
                  B && (z !== void 0 ? Object.defineProperty(e.prototype, "props", z) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (Q) {
                D = Q;
              }
              (B = e()) && typeof B.catch == "function" && B.catch(function() {
              });
            }
          } catch (Q) {
            if (Q && D && typeof Q.stack == "string")
              return [Q.stack, D.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var r = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      r && r.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var c = a.DetermineComponentFrameRoot(), d = c[0], m = c[1];
      if (d && m) {
        var C = d.split(`
`), w = m.split(`
`);
        for (r = a = 0; a < C.length && !C[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; r < w.length && !w[r].includes(
          "DetermineComponentFrameRoot"
        ); )
          r++;
        if (a === C.length || r === w.length)
          for (a = C.length - 1, r = w.length - 1; 1 <= a && 0 <= r && C[a] !== w[r]; )
            r--;
        for (; 1 <= a && 0 <= r; a--, r--)
          if (C[a] !== w[r]) {
            if (a !== 1 || r !== 1)
              do
                if (a--, r--, 0 > r || C[a] !== w[r]) {
                  var j = `
` + C[a].replace(" at new ", " at ");
                  return e.displayName && j.includes("<anonymous>") && (j = j.replace("<anonymous>", e.displayName)), j;
                }
              while (1 <= a && 0 <= r);
            break;
          }
      }
    } finally {
      Eo = !1, Error.prepareStackTrace = n;
    }
    return (n = e ? e.displayName || e.name : "") ? Wn(n) : "";
  }
  function sS(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return Wn(e.type);
      case 16:
        return Wn("Lazy");
      case 13:
        return e.child !== t && t !== null ? Wn("Suspense Fallback") : Wn("Suspense");
      case 19:
        return Wn("SuspenseList");
      case 0:
      case 15:
        return bo(e.type, !1);
      case 11:
        return bo(e.type.render, !1);
      case 1:
        return bo(e.type, !0);
      case 31:
        return Wn("Activity");
      case 30:
        return Wn("ViewTransition");
      default:
        return "";
    }
  }
  function Dd(e) {
    try {
      var t = "", n = null;
      do
        t += sS(e, n), n = e, e = e.return;
      while (e);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var _o = Object.prototype.hasOwnProperty, Co = l.unstable_scheduleCallback, xo = l.unstable_cancelCallback, fS = l.unstable_shouldYield, dS = l.unstable_requestPaint, Ct = l.unstable_now, gS = l.unstable_getCurrentPriorityLevel, Od = l.unstable_ImmediatePriority, Ad = l.unstable_UserBlockingPriority, pi = l.unstable_NormalPriority, vS = l.unstable_LowPriority, wd = l.unstable_IdlePriority, mS = l.log, pS = l.unstable_setDisableYieldValue, du = null, xt = null;
  function el(e) {
    if (typeof mS == "function" && pS(e), xt && typeof xt.setStrictMode == "function")
      try {
        xt.setStrictMode(du, e);
      } catch {
      }
  }
  var Rt = Math.clz32 ? Math.clz32 : SS, hS = Math.log, yS = Math.LN2;
  function SS(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (hS(e) / yS | 0) | 0;
  }
  var hi = 256, yi = 262144, Si = 4194304;
  function Ul(e) {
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
  function Ei(e, t, n) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var r = 0, c = e.suspendedLanes, d = e.pingedLanes;
    e = e.warmLanes;
    var m = a & 134217727;
    return m !== 0 ? (a = m & ~c, a !== 0 ? r = Ul(a) : (d &= m, d !== 0 ? r = Ul(d) : n || (n = m & ~e, n !== 0 && (r = Ul(n))))) : (m = a & ~c, m !== 0 ? r = Ul(m) : d !== 0 ? r = Ul(d) : n || (n = a & ~e, n !== 0 && (r = Ul(n)))), r === 0 ? 0 : t !== 0 && t !== r && (t & c) === 0 && (c = r & -r, n = t & -t, c >= n || c === 32 && (n & 4194048) !== 0) ? t : r;
  }
  function gu(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function Nd(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var n = e.entangledLanes;
    if (n !== 0)
      for (e = e.entanglements, n &= t; 0 < n; ) {
        var a = 31 - Rt(n), r = 1 << a;
        t |= e[a], n &= ~r;
      }
    return t;
  }
  function ES(e, t) {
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
  function Md() {
    var e = Si;
    return Si <<= 1, (Si & 62914560) === 0 && (Si = 4194304), e;
  }
  function Ro(e) {
    for (var t = [], n = 0; 31 > n; n++) t.push(e);
    return t;
  }
  function vu(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function bS(e, t, n, a, r, c) {
    var d = e.pendingLanes;
    e.pendingLanes = n, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= n, e.entangledLanes &= n, e.errorRecoveryDisabledLanes &= n, e.shellSuspendCounter = 0;
    var m = e.entanglements, C = e.expirationTimes, w = e.hiddenUpdates;
    for (n = d & ~n; 0 < n; ) {
      var j = 31 - Rt(n), B = 1 << j;
      m[j] = 0, C[j] = -1;
      var D = w[j];
      if (D !== null)
        for (w[j] = null, j = 0; j < D.length; j++) {
          var z = D[j];
          z !== null && (z.lane &= -536870913);
        }
      n &= ~B;
    }
    a !== 0 && zd(e, a, 0), c !== 0 && r === 0 && e.tag !== 0 && (e.suspendedLanes |= c & ~(d & ~t));
  }
  function zd(e, t, n) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var a = 31 - Rt(t);
    e.entangledLanes |= t, e.entanglements[a] = e.entanglements[a] | 1073741824 | n & 261930;
  }
  function jd(e, t) {
    var n = e.entangledLanes |= t;
    for (e = e.entanglements; n; ) {
      var a = 31 - Rt(n), r = 1 << a;
      r & t | e[a] & t && (e[a] |= t), n &= ~r;
    }
  }
  function Ud(e, t) {
    var n = t & -t;
    return n = (n & 42) !== 0 ? 1 : To(n), (n & (e.suspendedLanes | t)) !== 0 ? 0 : n;
  }
  function To(e) {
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
  function Do(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function Hd() {
    var e = oe.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : Yp(e.type));
  }
  function Vd(e, t) {
    var n = oe.p;
    try {
      return oe.p = e, t();
    } finally {
      oe.p = n;
    }
  }
  var Dn = Math.random().toString(36).slice(2), tt = "__reactFiber$" + Dn, pt = "__reactProps$" + Dn, fa = "__reactContainer$" + Dn, Ld = "__reactEvents$" + Dn, _S = "__reactListeners$" + Dn, CS = "__reactHandles$" + Dn, Bd = "__reactResources$" + Dn, mu = "__reactMarker$" + Dn, bi = "__reactLoad$" + Dn;
  function _i(e) {
    delete e[tt], delete e[pt], delete e[_S], delete e[CS];
  }
  function Hl(e) {
    var t;
    if (t = e[tt]) return t;
    for (var n = e.parentNode; n; ) {
      if (t = n[fa] || n[tt]) {
        if (n = t.alternate, t.child !== null || n !== null && n.child !== null)
          for (e = Cp(e); e !== null; ) {
            if (n = e[tt]) return n;
            e = Cp(e);
          }
        return t;
      }
      e = n, n = e.parentNode;
    }
    return null;
  }
  function da(e) {
    if (e = e[tt] || e[fa]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function pu(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(o(33));
  }
  function ga(e) {
    var t = e[Bd];
    return t || (t = e[Bd] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function Pe(e) {
    e[mu] = !0;
  }
  function Gd(e) {
    e[bi] = void 0;
  }
  var $d = /* @__PURE__ */ new Set(), qd = {};
  function Vl(e, t) {
    va(e, t), va(e + "Capture", t);
  }
  function va(e, t) {
    for (qd[e] = t, e = 0; e < t.length; e++)
      $d.add(t[e]);
  }
  var xS = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), Yd = {}, Fd = {};
  function RS(e) {
    return _o.call(Fd, e) ? !0 : _o.call(Yd, e) ? !1 : xS.test(e) ? Fd[e] = !0 : (Yd[e] = !0, !1);
  }
  var Ce = !1;
  function Xd() {
    var e = Ce;
    return Ce = !1, e;
  }
  function Ci(e, t, n) {
    if (RS(t))
      if (n === null) e.removeAttribute(t);
      else {
        switch (typeof n) {
          case "undefined":
          case "function":
          case "symbol":
            e.removeAttribute(t);
            return;
          case "boolean":
            var a = t.toLowerCase().slice(0, 5);
            if (a !== "data-" && a !== "aria-") {
              e.removeAttribute(t);
              return;
            }
        }
        e.setAttribute(t, n);
      }
  }
  function xi(e, t, n) {
    if (n === null) e.removeAttribute(t);
    else {
      switch (typeof n) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, n);
    }
  }
  function On(e, t, n, a) {
    if (a === null) e.removeAttribute(n);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(n);
          return;
      }
      e.setAttributeNS(t, n, a);
    }
  }
  function Tt(e) {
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
  function Qd(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function TS(e, t, n) {
    var a = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var r = a.get, c = a.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return r.call(this);
        },
        set: function(d) {
          n = "" + d, c.call(this, d);
        }
      }), Object.defineProperty(e, t, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return n;
        },
        setValue: function(d) {
          n = "" + d;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function Oo(e) {
    if (!e._valueTracker) {
      var t = Qd(e) ? "checked" : "value";
      e._valueTracker = TS(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Zd(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var n = t.getValue(), a = "";
    return e && (a = Qd(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== n ? (t.setValue(e), !0) : !1;
  }
  var DS = /[\n"\\]/g;
  function Ut(e) {
    return e.replace(
      DS,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function Ao(e, t, n, a, r, c, d, m) {
    e.name = "", d != null && typeof d != "function" && typeof d != "symbol" && typeof d != "boolean" ? e.type = d : e.removeAttribute("type"), t != null ? d === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + Tt(t)) : e.value !== "" + Tt(t) && (e.value = "" + Tt(t)) : d !== "submit" && d !== "reset" || e.removeAttribute("value"), t != null ? d === "number" && e.value == t ? wo(e, Tt(e.value)) : wo(e, Tt(t)) : n != null ? wo(e, Tt(n)) : a != null && e.removeAttribute("value"), r == null && c != null && (e.defaultChecked = !!c), r != null && (e.checked = r && typeof r != "function" && typeof r != "symbol"), m != null && typeof m != "function" && typeof m != "symbol" && typeof m != "boolean" ? e.name = "" + Tt(m) : e.removeAttribute("name");
  }
  function Kd(e, t, n, a, r, c, d, m) {
    if (c != null && typeof c != "function" && typeof c != "symbol" && typeof c != "boolean" && (e.type = c), t != null || n != null) {
      if (!(c !== "submit" && c !== "reset" || t != null)) {
        Oo(e);
        return;
      }
      n = n != null ? "" + Tt(n) : "", t = t != null ? "" + Tt(t) : n, m || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = a ?? r, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = m ? e.checked : !!a, e.defaultChecked = !!a, d != null && typeof d != "function" && typeof d != "symbol" && typeof d != "boolean" && (e.name = d), Oo(e);
  }
  function wo(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function ma(e, t, n, a) {
    if (e = e.options, t) {
      t = {};
      for (var r = 0; r < n.length; r++)
        t["$" + n[r]] = !0;
      for (n = 0; n < e.length; n++)
        r = t.hasOwnProperty("$" + e[n].value), e[n].selected !== r && (e[n].selected = r), r && a && (e[n].defaultSelected = !0);
    } else {
      for (n = "" + Tt(n), t = null, r = 0; r < e.length; r++) {
        if (e[r].value === n) {
          e[r].selected = !0, a && (e[r].defaultSelected = !0);
          return;
        }
        t !== null || e[r].disabled || (t = e[r]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Id(e, t, n) {
    if (t != null && (t = "" + Tt(t), t !== e.value && (e.value = t), n == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = n != null ? "" + Tt(n) : "";
  }
  function Pd(e, t, n, a) {
    if (t == null) {
      if (a != null) {
        if (n != null) throw Error(o(92));
        if (xe(a)) {
          if (1 < a.length) throw Error(o(93));
          a = a[0];
        }
        n = a;
      }
      n == null && (n = ""), t = n;
    }
    n = Tt(t), e.defaultValue = n, a = e.textContent, a === n && a !== "" && a !== null && (e.value = a), Oo(e);
  }
  function pa(e, t) {
    if (t) {
      var n = e.firstChild;
      if (n && n === e.lastChild && n.nodeType === 3) {
        n.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var OS = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Jd(e, t, n) {
    var a = t.indexOf("--") === 0;
    n == null || typeof n == "boolean" || n === "" ? a ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : a ? e.setProperty(t, n) : typeof n != "number" || n === 0 || OS.has(t) ? t === "float" ? e.cssFloat = n : e[t] = ("" + n).trim() : e[t] = n + "px";
  }
  function kd(e, t, n) {
    if (t != null && typeof t != "object")
      throw Error(o(62));
    if (e = e.style, n != null) {
      for (var a in n)
        !n.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "", Ce = !0);
      for (var r in t)
        a = t[r], t.hasOwnProperty(r) && n[r] !== a && (Jd(e, r, a), Ce = !0);
    } else
      for (var c in t)
        t.hasOwnProperty(c) && Jd(e, c, t[c]);
  }
  function No(e) {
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
  var AS = /* @__PURE__ */ new Map([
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
  ]), wS = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Ri(e) {
    return wS.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function un() {
  }
  var Mo = null;
  function zo(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var ha = null, ya = null;
  function Wd(e) {
    var t = da(e);
    if (t && (e = t.stateNode)) {
      var n = e[pt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (Ao(
            e,
            n.value,
            n.defaultValue,
            n.defaultValue,
            n.checked,
            n.defaultChecked,
            n.type,
            n.name
          ), t = n.name, n.type === "radio" && t != null) {
            for (n = e; n.parentNode; ) n = n.parentNode;
            for (n = n.querySelectorAll(
              'input[name="' + Ut(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < n.length; t++) {
              var a = n[t];
              if (a !== e && a.form === e.form) {
                var r = a[pt] || null;
                if (!r) throw Error(o(90));
                Ao(
                  a,
                  r.value,
                  r.defaultValue,
                  r.defaultValue,
                  r.checked,
                  r.defaultChecked,
                  r.type,
                  r.name
                );
              }
            }
            for (t = 0; t < n.length; t++)
              a = n[t], a.form === e.form && Zd(a);
          }
          break e;
        case "textarea":
          Id(e, n.value, n.defaultValue);
          break e;
        case "select":
          t = n.value, t != null && ma(e, !!n.multiple, t, !1);
      }
    }
  }
  var jo = !1;
  function eg(e, t, n) {
    if (jo) return e(t, n);
    jo = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (jo = !1, (ha !== null || ya !== null) && (Rr(), ha && (t = ha, e = ya, ya = ha = null, Wd(t), e)))
        for (t = 0; t < e.length; t++) Wd(e[t]);
    }
  }
  function hu(e, t) {
    var n = e.stateNode;
    if (n === null) return null;
    var a = n[pt] || null;
    if (a === null) return null;
    n = a[t];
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
        (a = !a.disabled) || (e = e.type, a = !(e === "button" || e === "input" || e === "select" || e === "textarea")), e = !a;
        break e;
      default:
        e = !1;
    }
    if (e) return null;
    if (n && typeof n != "function")
      throw Error(
        o(231, t, typeof n)
      );
    return n;
  }
  var An = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Uo = !1;
  if (An)
    try {
      var yu = {};
      Object.defineProperty(yu, "passive", {
        get: function() {
          Uo = !0;
        }
      }), window.addEventListener("test", yu, yu), window.removeEventListener("test", yu, yu);
    } catch {
      Uo = !1;
    }
  var tl = null, Ho = null, Ti = null;
  function tg() {
    if (Ti) return Ti;
    var e, t = Ho, n = t.length, a, r = "value" in tl ? tl.value : tl.textContent, c = r.length;
    for (e = 0; e < n && t[e] === r[e]; e++) ;
    var d = n - e;
    for (a = 1; a <= d && t[n - a] === r[c - a]; a++) ;
    return Ti = r.slice(e, 1 < a ? 1 - a : void 0);
  }
  function Di(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Oi() {
    return !0;
  }
  function ng() {
    return !1;
  }
  function ft(e) {
    function t(n, a, r, c, d) {
      this._reactName = n, this._targetInst = r, this.type = a, this.nativeEvent = c, this.target = d, this.currentTarget = null;
      for (var m in e)
        e.hasOwnProperty(m) && (n = e[m], this[m] = n ? n(c) : c[m]);
      return this.isDefaultPrevented = (c.defaultPrevented != null ? c.defaultPrevented : c.returnValue === !1) ? Oi : ng, this.isPropagationStopped = ng, this;
    }
    return G(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var n = this.nativeEvent;
        n && (n.preventDefault ? n.preventDefault() : typeof n.returnValue != "unknown" && (n.returnValue = !1), this.isDefaultPrevented = Oi);
      },
      stopPropagation: function() {
        var n = this.nativeEvent;
        n && (n.stopPropagation ? n.stopPropagation() : typeof n.cancelBubble != "unknown" && (n.cancelBubble = !0), this.isPropagationStopped = Oi);
      },
      persist: function() {
      },
      isPersistent: Oi
    }), t;
  }
  var nl = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Ai = ft(nl), Su = G({}, nl, { view: 0, detail: 0 }), NS = ft(Su), Vo, Lo, Eu, wi = G({}, Su, {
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
    getModifierState: Go,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== Eu && (Eu && e.type === "mousemove" ? (Vo = e.screenX - Eu.screenX, Lo = e.screenY - Eu.screenY) : Lo = Vo = 0, Eu = e), Vo);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Lo;
    }
  }), lg = ft(wi), MS = G({}, wi, { dataTransfer: 0 }), zS = ft(MS), jS = G({}, Su, { relatedTarget: 0 }), Bo = ft(jS), US = G({}, nl, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), HS = ft(US), VS = G({}, nl, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), LS = ft(VS), BS = G({}, nl, { data: 0 }), ag = ft(BS), GS = {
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
  }, $S = {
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
  }, qS = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function YS(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = qS[e]) ? !!t[e] : !1;
  }
  function Go() {
    return YS;
  }
  var FS = G({}, Su, {
    key: function(e) {
      if (e.key) {
        var t = GS[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = Di(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? $S[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: Go,
    charCode: function(e) {
      return e.type === "keypress" ? Di(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Di(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), XS = ft(FS), QS = G({}, wi, {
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
  }), ug = ft(QS), ZS = G({}, nl, { submitter: 0 }), KS = ft(ZS), IS = G({}, Su, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: Go
  }), PS = ft(IS), JS = G({}, nl, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), kS = ft(JS), WS = G({}, wi, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), e1 = ft(WS), t1 = G({}, nl, {
    newState: 0,
    oldState: 0,
    source: 0
  }), n1 = ft(t1), l1 = [9, 13, 27, 32], $o = An && "CompositionEvent" in window, bu = null;
  An && "documentMode" in document && (bu = document.documentMode);
  var a1 = An && "TextEvent" in window && !bu, ig = An && (!$o || bu && 8 < bu && 11 >= bu), rg = " ", og = !1;
  function cg(e, t) {
    switch (e) {
      case "keyup":
        return l1.indexOf(t.keyCode) !== -1;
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
  function sg(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var Sa = !1;
  function u1(e, t) {
    switch (e) {
      case "compositionend":
        return sg(t);
      case "keypress":
        return t.which !== 32 ? null : (og = !0, rg);
      case "textInput":
        return e = t.data, e === rg && og ? null : e;
      default:
        return null;
    }
  }
  function i1(e, t) {
    if (Sa)
      return e === "compositionend" || !$o && cg(e, t) ? (e = tg(), Ti = Ho = tl = null, Sa = !1, e) : null;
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
        return ig && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var r1 = {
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
  function fg(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!r1[e.type] : t === "textarea";
  }
  function dg(e, t, n, a) {
    ha ? ya ? ya.push(a) : ya = [a] : ha = a, t = Nr(t, "onChange"), 0 < t.length && (n = new Ai(
      "onChange",
      "change",
      null,
      n,
      a
    ), e.push({ event: n, listeners: t }));
  }
  var _u = null, Cu = null;
  function o1(e) {
    Wm(e, 0);
  }
  function Ni(e) {
    var t = pu(e);
    if (Zd(t)) return e;
  }
  function gg(e, t) {
    if (e === "change") return t;
  }
  var vg = !1;
  if (An) {
    var qo;
    if (An) {
      var Yo = "oninput" in document;
      if (!Yo) {
        var mg = document.createElement("div");
        mg.setAttribute("oninput", "return;"), Yo = typeof mg.oninput == "function";
      }
      qo = Yo;
    } else qo = !1;
    vg = qo && (!document.documentMode || 9 < document.documentMode);
  }
  function pg() {
    _u && (_u.detachEvent("onpropertychange", hg), Cu = _u = null);
  }
  function hg(e) {
    if (e.propertyName === "value" && Ni(Cu)) {
      var t = [];
      dg(
        t,
        Cu,
        e,
        zo(e)
      ), eg(o1, t);
    }
  }
  function c1(e, t, n) {
    e === "focusin" ? (pg(), _u = t, Cu = n, _u.attachEvent("onpropertychange", hg)) : e === "focusout" && pg();
  }
  function s1(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Ni(Cu);
  }
  function f1(e, t) {
    if (e === "click") return Ni(t);
  }
  function d1(e, t) {
    if (e === "input" || e === "change")
      return Ni(t);
  }
  function g1(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Dt = typeof Object.is == "function" ? Object.is : g1;
  function xu(e, t) {
    if (Dt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var n = Object.keys(e), a = Object.keys(t);
    if (n.length !== a.length) return !1;
    for (a = 0; a < n.length; a++) {
      var r = n[a];
      if (!_o.call(t, r) || !Dt(e[r], t[r]))
        return !1;
    }
    return !0;
  }
  function Fo(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function yg(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function Sg(e, t) {
    var n = yg(e);
    e = 0;
    for (var a; n; ) {
      if (n.nodeType === 3) {
        if (a = e + n.textContent.length, e <= t && a >= t)
          return { node: n, offset: t - e };
        e = a;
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
      n = yg(n);
    }
  }
  function Eg(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? Eg(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function bg(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Fo(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var n = typeof t.contentWindow.location.href == "string";
      } catch {
        n = !1;
      }
      if (n) e = t.contentWindow;
      else break;
      t = Fo(e.document);
    }
    return t;
  }
  function Xo(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var v1 = An && "documentMode" in document && 11 >= document.documentMode, Ea = null, Qo = null, Ru = null, Zo = !1;
  function _g(e, t, n) {
    var a = n.window === n ? n.document : n.nodeType === 9 ? n : n.ownerDocument;
    Zo || Ea == null || Ea !== Fo(a) || (a = Ea, "selectionStart" in a && Xo(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Ru && xu(Ru, a) || (Ru = a, a = Nr(Qo, "onSelect"), 0 < a.length && (t = new Ai(
      "onSelect",
      "select",
      null,
      t,
      n
    ), e.push({ event: t, listeners: a }), t.target = Ea)));
  }
  function Ll(e, t) {
    var n = {};
    return n[e.toLowerCase()] = t.toLowerCase(), n["Webkit" + e] = "webkit" + t, n["Moz" + e] = "moz" + t, n;
  }
  var ba = {
    animationend: Ll("Animation", "AnimationEnd"),
    animationiteration: Ll("Animation", "AnimationIteration"),
    animationstart: Ll("Animation", "AnimationStart"),
    transitionrun: Ll("Transition", "TransitionRun"),
    transitionstart: Ll("Transition", "TransitionStart"),
    transitioncancel: Ll("Transition", "TransitionCancel"),
    transitionend: Ll("Transition", "TransitionEnd")
  }, Ko = {}, Cg = {};
  An && (Cg = document.createElement("div").style, "AnimationEvent" in window || (delete ba.animationend.animation, delete ba.animationiteration.animation, delete ba.animationstart.animation), "TransitionEvent" in window || delete ba.transitionend.transition);
  function Bl(e) {
    if (Ko[e]) return Ko[e];
    if (!ba[e]) return e;
    var t = ba[e], n;
    for (n in t)
      if (t.hasOwnProperty(n) && n in Cg)
        return Ko[e] = t[n];
    return e;
  }
  var xg = Bl("animationend"), Rg = Bl("animationiteration"), Tg = Bl("animationstart"), m1 = Bl("transitionrun"), p1 = Bl("transitionstart"), h1 = Bl("transitioncancel"), Dg = Bl("transitionend"), Og = /* @__PURE__ */ new Map(), Io = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  Io.push("scrollEnd");
  function Qt(e, t) {
    Og.set(e, t), Vl(t, [e]);
  }
  var y1 = 0;
  function wn(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = Pt.identifierPrefix;
    var n = y1++;
    return e = "_" + e + "t_" + n.toString(32) + "_", t.autoName = e;
  }
  function Ag(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, n = $a;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var r = e[n[a]];
        if (r != null) {
          if (r === "none") return "none";
          t = t == null ? r : t + (" " + r);
        }
      }
    return t ?? e.default;
  }
  function Nn(e, t) {
    return e = Ag(e), t = Ag(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var Mi = typeof reportError == "function" ? reportError : function(e) {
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
  }, Ht = [], _a = 0, Po = 0;
  function zi() {
    for (var e = _a, t = Po = _a = 0; t < e; ) {
      var n = Ht[t];
      Ht[t++] = null;
      var a = Ht[t];
      Ht[t++] = null;
      var r = Ht[t];
      Ht[t++] = null;
      var c = Ht[t];
      if (Ht[t++] = null, a !== null && r !== null) {
        var d = a.pending;
        d === null ? r.next = r : (r.next = d.next, d.next = r), a.pending = r;
      }
      c !== 0 && wg(n, r, c);
    }
  }
  function ji(e, t, n, a) {
    Ht[_a++] = e, Ht[_a++] = t, Ht[_a++] = n, Ht[_a++] = a, Po |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function Jo(e, t, n, a) {
    return ji(e, t, n, a), Ui(e);
  }
  function Gl(e, t) {
    return ji(e, null, null, t), Ui(e);
  }
  function wg(e, t, n) {
    e.lanes |= n;
    var a = e.alternate;
    a !== null && (a.lanes |= n);
    for (var r = !1, c = e.return; c !== null; )
      c.childLanes |= n, a = c.alternate, a !== null && (a.childLanes |= n), c.tag === 22 && (e = c.stateNode, e === null || e._visibility & 1 || (r = !0)), e = c, c = c.return;
    return e.tag === 3 ? (c = e.stateNode, r && t !== null && (r = 31 - Rt(n), e = c.hiddenUpdates, a = e[r], a === null ? e[r] = [t] : a.push(t), t.lane = n | 536870912), c) : null;
  }
  function Ui(e) {
    if (50 < Zu)
      throw Zu = 0, xr = null, Error(o(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var Ca = {};
  function S1(e, t, n, a) {
    this.tag = e, this.key = n, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function ht(e, t, n, a) {
    return new S1(e, t, n, a);
  }
  function ko(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function Mn(e, t) {
    var n = e.alternate;
    return n === null ? (n = ht(
      e.tag,
      t,
      e.key,
      e.mode
    ), n.elementType = e.elementType, n.type = e.type, n.stateNode = e.stateNode, n.alternate = e, e.alternate = n) : (n.pendingProps = t, n.type = e.type, n.flags = 0, n.subtreeFlags = 0, n.deletions = null), n.flags = e.flags & 1206910976, n.childLanes = e.childLanes, n.lanes = e.lanes, n.child = e.child, n.memoizedProps = e.memoizedProps, n.memoizedState = e.memoizedState, n.updateQueue = e.updateQueue, t = e.dependencies, n.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, n.sibling = e.sibling, n.index = e.index, n.ref = e.ref, n.refCleanup = e.refCleanup, n;
  }
  function Ng(e, t) {
    e.flags &= 1206910978;
    var n = e.alternate;
    return n === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = n.childLanes, e.lanes = n.lanes, e.child = n.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = n.memoizedProps, e.memoizedState = n.memoizedState, e.updateQueue = n.updateQueue, e.type = n.type, t = n.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function Hi(e, t, n, a, r, c) {
    var d = 0;
    if (a = e, typeof a == "function") ko(a) && (d = 1);
    else if (typeof a == "string")
      d = ZE(
        e,
        n,
        an.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (a) {
        case Xt:
          return e = ht(31, n, t, r), e.elementType = Xt, e.lanes = c, e;
        case Me:
          return $l(n.children, r, c, t);
        case ge:
          d = 8, r |= 24;
          break;
        case st:
          return e = ht(12, n, t, r | 2), e.elementType = st, e.lanes = c, e;
        case ee:
          return e = ht(13, n, t, r), e.elementType = ee, e.lanes = c, e;
        case le:
          return e = ht(19, n, t, r), e.elementType = le, e.lanes = c, e;
        case Rn:
        case T:
          return e = r | 32, e = ht(30, n, t, e), e.elementType = T, e.lanes = c, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case ue:
                d = 10;
                break e;
              case P:
                d = 9;
                break e;
              case F:
                d = 11;
                break e;
              case ze:
                d = 14;
                break e;
              case Te:
                d = 16, a = null;
                break e;
            }
          d = 29, n = Error(
            o(130, e === null ? "null" : typeof e, "")
          ), a = null;
      }
    return t = ht(d, n, t, r), t.elementType = e, t.type = a, t.lanes = c, t;
  }
  function $l(e, t, n, a) {
    return e = ht(7, e, a, t), e.lanes = n, e;
  }
  function Wo(e, t, n) {
    return e = ht(6, e, null, t), e.lanes = n, e;
  }
  function Mg(e) {
    var t = ht(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function ec(e, t, n) {
    return t = ht(
      4,
      e.children !== null ? e.children : [],
      e.key,
      t
    ), t.lanes = n, t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, t;
  }
  var zg = /* @__PURE__ */ new WeakMap();
  function Vt(e, t) {
    if (typeof e == "object" && e !== null) {
      var n = zg.get(e);
      return n !== void 0 ? n : (t = {
        value: e,
        source: t,
        stack: Dd(t)
      }, zg.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: Dd(t)
    };
  }
  var xa = [], Ra = 0, Vi = null, Tu = 0, Lt = [], Bt = 0, ll = null, rn = 1, on = "";
  function zn(e, t) {
    xa[Ra++] = Tu, xa[Ra++] = Vi, Vi = e, Tu = t;
  }
  function jg(e, t, n) {
    Lt[Bt++] = rn, Lt[Bt++] = on, Lt[Bt++] = ll, ll = e;
    var a = rn;
    e = on;
    var r = 32 - Rt(a) - 1;
    a &= ~(1 << r), n += 1;
    var c = 32 - Rt(t) + r;
    if (30 < c) {
      var d = r - r % 5;
      c = (a & (1 << d) - 1).toString(32), a >>= d, r -= d, rn = 1 << 32 - Rt(t) + r | n << r | a, on = c + e;
    } else
      rn = 1 << c | n << r | a, on = e;
  }
  function Li(e) {
    e.return !== null && (zn(e, 1), jg(e, 1, 0));
  }
  function tc(e) {
    for (; e === Vi; )
      Vi = xa[--Ra], xa[Ra] = null, Tu = xa[--Ra], xa[Ra] = null;
    for (; e === ll; )
      ll = Lt[--Bt], Lt[Bt] = null, on = Lt[--Bt], Lt[Bt] = null, rn = Lt[--Bt], Lt[Bt] = null;
  }
  function Ug(e, t) {
    Lt[Bt++] = rn, Lt[Bt++] = on, Lt[Bt++] = ll, rn = t.id, on = t.overflow, ll = e;
  }
  var Je = null, He = null, ve = !1, al = null, Gt = !1, nc = Error(o(519));
  function ul(e) {
    var t = Error(
      o(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Du(Vt(t, e)), nc;
  }
  function Hg(e) {
    var t = e.stateNode, n = e.type, a = e.memoizedProps;
    switch (t[tt] = e, t[pt] = a, n) {
      case "dialog":
        pe("cancel", t), pe("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        pe("load", t);
        break;
      case "video":
      case "audio":
        for (n = 0; n < Iu.length; n++)
          pe(Iu[n], t);
        break;
      case "source":
        pe("error", t);
        break;
      case "img":
      case "image":
      case "link":
        pe("error", t), pe("load", t);
        break;
      case "details":
        pe("toggle", t);
        break;
      case "input":
        pe("invalid", t), Kd(
          t,
          a.value,
          a.defaultValue,
          a.checked,
          a.defaultChecked,
          a.type,
          a.name,
          !0
        );
        break;
      case "select":
        pe("invalid", t);
        break;
      case "textarea":
        pe("invalid", t), Pd(t, a.value, a.defaultValue, a.children);
    }
    n = a.children, typeof n != "string" && typeof n != "number" && typeof n != "bigint" || t.textContent === "" + n || a.suppressHydrationWarning === !0 || lp(t.textContent, n) ? (a.popover != null && (pe("beforetoggle", t), pe("toggle", t)), a.onScroll != null && pe("scroll", t), a.onScrollEnd != null && pe("scrollend", t), a.onClick != null && (t.onclick = un), t = !0) : t = !1, t || ul(e, !0);
  }
  function Bi(e) {
    for (Je = e.return; Je; )
      switch (Je.tag) {
        case 5:
        case 31:
        case 13:
          Gt = !1;
          return;
        case 27:
        case 3:
          Gt = !0;
          return;
        default:
          Je = Je.return;
      }
  }
  function Ta(e) {
    if (e !== Je) return !1;
    if (!ve) return Bi(e), ve = !0, !1;
    var t = e.tag, n;
    if ((n = t !== 3 && t !== 27) && ((n = t === 5) && (n = e.type, n = !(n !== "form" && n !== "button") || Ms(e.type, e.memoizedProps)), n = !n), n && He && ul(e), Bi(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      He = _p(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(317));
      He = _p(e);
    } else
      t === 27 ? (t = He, bl(e.type) ? (e = $s, $s = null, He = e) : He = t) : He = Je ? qt(e.stateNode.nextSibling) : null;
    return !0;
  }
  function ql() {
    He = Je = null, ve = !1;
  }
  function lc() {
    var e = al;
    return e !== null && (Et === null ? Et = e : Et.push.apply(
      Et,
      e
    ), al = null), e;
  }
  function Du(e) {
    al === null ? al = [e] : al.push(e);
  }
  var ac = ln(null), Yl = null, jn = null;
  function il(e, t, n) {
    Ue(ac, t._currentValue), t._currentValue = n;
  }
  function Un(e) {
    e._currentValue = ac.current, et(ac);
  }
  function Gi(e, t, n) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), e === n) break;
      e = e.return;
    }
  }
  function uc(e, t, n, a) {
    var r = e.child;
    for (r !== null && (r.return = e); r !== null; ) {
      var c = r.dependencies;
      if (c !== null) {
        var d = r.child;
        c = c.firstContext;
        e: for (; c !== null; ) {
          var m = c;
          c = r;
          for (var C = 0; C < t.length; C++)
            if (m.context === t[C]) {
              c.lanes |= n, m = c.alternate, m !== null && (m.lanes |= n), Gi(
                c.return,
                n,
                e
              ), a || (d = null);
              break e;
            }
          c = m.next;
        }
      } else if (r.tag === 18) {
        if (d = r.return, d === null) throw Error(o(341));
        d.lanes |= n, c = d.alternate, c !== null && (c.lanes |= n), Gi(d, n, e), d = null;
      } else
        r.tag === 13 && r.memoizedState !== null && r.memoizedState.dehydrated === null ? (r.lanes |= n, d = r.alternate, d !== null && (d.lanes |= n), Gi(
          r.return,
          n,
          e
        ), d = r.child, d = d !== null ? d.sibling : null) : d = r.child;
      if (d !== null) d.return = r;
      else
        for (d = r; d !== null; ) {
          if (d === e) {
            d = null;
            break;
          }
          if (r = d.sibling, r !== null) {
            r.return = d.return, d = r;
            break;
          }
          d = d.return;
        }
      r = d;
    }
  }
  function Fl(e, t, n, a) {
    e = null;
    for (var r = t, c = !1; r !== null; ) {
      if (!c) {
        if ((r.flags & 524288) !== 0) c = !0;
        else if ((r.flags & 262144) !== 0) break;
      }
      if (r.tag === 10) {
        var d = r.alternate;
        if (d === null) throw Error(o(387));
        if (d = d.memoizedProps, d !== null) {
          var m = r.type;
          Dt(r.pendingProps.value, d.value) || (e !== null ? e.push(m) : e = [m]);
        }
      } else if (r === gi.current) {
        if (d = r.alternate, d === null) throw Error(o(387));
        d.memoizedState.memoizedState !== r.memoizedState.memoizedState && (e !== null ? e.push(Ja) : e = [Ja]);
      }
      r = r.return;
    }
    return e !== null && uc(
      t,
      e,
      n,
      a
    ), t.flags |= 262144, e !== null;
  }
  function $i(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Dt(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function Xl(e) {
    Yl = e, jn = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function nt(e) {
    return Vg(Yl, e);
  }
  function qi(e, t) {
    return Yl === null && Xl(e), Vg(e, t);
  }
  function Vg(e, t) {
    var n = t._currentValue;
    if (t = { context: t, memoizedValue: n, next: null }, jn === null) {
      if (e === null) throw Error(o(308));
      jn = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else jn = jn.next = t;
    return n;
  }
  var E1 = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(n, a) {
        e.push(a);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(n) {
        return n();
      });
    };
  }, b1 = l.unstable_scheduleCallback, _1 = l.unstable_NormalPriority, Ye = {
    $$typeof: ue,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function ic() {
    return {
      controller: new E1(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function Ou(e) {
    e.refCount--, e.refCount === 0 && b1(_1, function() {
      e.controller.abort();
    });
  }
  function Lg(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var n = e.transitionTypes;
      for (n === null && (n = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var a = t[e];
        n.indexOf(a) === -1 && n.push(a);
      }
    }
  }
  var Au = null;
  function C1(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var wu = null, rc = 0, Ql = 0, Da = null;
  function x1(e, t) {
    if (wu === null) {
      var n = wu = [];
      rc = 0, Ql = Cs(), Da = {
        status: "pending",
        value: void 0,
        then: function(a) {
          n.push(a);
        }
      };
    }
    return rc++, t.then(Bg, Bg), t;
  }
  function Bg() {
    if (--rc === 0 && (Au = null, wu !== null)) {
      Da !== null && (Da.status = "fulfilled");
      var e = wu;
      wu = null, Ql = 0, Da = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function R1(e, t) {
    var n = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(r) {
        n.push(r);
      }
    };
    return e.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var r = 0; r < n.length; r++) (0, n[r])(t);
      },
      function(r) {
        for (a.status = "rejected", a.reason = r, r = 0; r < n.length; r++)
          (0, n[r])(void 0);
      }
    ), a;
  }
  var Gg = k.S;
  k.S = function(e, t) {
    if (Mm = Ct(), typeof t == "object" && t !== null && typeof t.then == "function" && x1(e, t), Au !== null)
      for (var n = Xa; n !== null; )
        Lg(n, Au), n = n.next;
    if (n = e.types, n !== null) {
      for (var a = Xa; a !== null; )
        Lg(a, n), a = a.next;
      if (Ql !== 0) {
        a = Au, a === null && (a = Au = []);
        for (var r = 0; r < n.length; r++) {
          var c = n[r];
          a.indexOf(c) === -1 && a.push(c);
        }
      }
    }
    Gg !== null && Gg(e, t);
  };
  var Zl = ln(null);
  function oc() {
    var e = Zl.current;
    return e !== null ? e : je.pooledCache;
  }
  function Yi(e, t) {
    t === null ? Ue(Zl, Zl.current) : Ue(Zl, t.pool);
  }
  function $g() {
    var e = oc();
    return e === null ? null : { parent: Ye._currentValue, pool: e };
  }
  var Oa = Error(o(460)), cc = Error(o(474)), Fi = Error(o(542)), Xi = { then: function() {
  } };
  function qg(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function Yg(e, t, n) {
    switch (n = e[n], n === void 0 ? e.push(t) : n !== t && (t.then(un, un), t = n), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Xg(e), e === void 0 && !("reason" in t) ? Error(o(600)) : e;
      default:
        if (typeof t.status == "string") t.then(un, un);
        else {
          if (e = je, e !== null && 100 < e.shellSuspendCounter)
            throw Error(o(482));
          e = t, e.status = "pending", e.then(
            function(a) {
              if (t.status === "pending") {
                var r = t;
                r.status = "fulfilled", r.value = a;
              }
            },
            function(a) {
              if (t.status === "pending") {
                var r = t;
                r.status = "rejected", r.reason = a;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, Xg(e), e;
        }
        throw Il = t, Oa;
    }
  }
  function Kl(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (n) {
      throw n !== null && typeof n == "object" && typeof n.then == "function" ? (Il = n, Oa) : n;
    }
  }
  var Il = null;
  function Fg() {
    if (Il === null) throw Error(o(459));
    var e = Il;
    return Il = null, e;
  }
  function Xg(e) {
    if (e === Oa || e === Fi)
      throw Error(o(483));
  }
  var Aa = null, Nu = 0;
  function Qi(e) {
    var t = Nu;
    return Nu += 1, Aa === null && (Aa = []), Yg(Aa, e, t);
  }
  function rl(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function Zi(e, t) {
    throw t.$$typeof === X ? Error(o(525)) : (e = Object.prototype.toString.call(t), Error(
      o(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Qg(e) {
    function t(A, R) {
      if (e) {
        var M = A.deletions;
        M === null ? (A.deletions = [R], A.flags |= 16) : M.push(R);
      }
    }
    function n(A, R) {
      if (!e) return null;
      for (; R !== null; )
        t(A, R), R = R.sibling;
      return null;
    }
    function a(A) {
      for (var R = /* @__PURE__ */ new Map(); A !== null; )
        A.key === null ? R.set(A.index, A) : R.set(A.key, A), A = A.sibling;
      return R;
    }
    function r(A, R) {
      return A = Mn(A, R), A.index = 0, A.sibling = null, A;
    }
    function c(A, R, M) {
      return A.index = M, e ? (M = A.alternate, M !== null ? (M = M.index, M < R ? (A.flags |= 2, R) : M) : (A.flags |= 134217730, R)) : (A.flags |= 1048576, R);
    }
    function d(A) {
      return e && A.alternate === null && (A.flags |= 134217730), A;
    }
    function m(A, R, M, L) {
      return R === null || R.tag !== 6 ? (R = Wo(M, A.mode, L), R.return = A, R) : (R = r(R, M), R.return = A, R);
    }
    function C(A, R, M, L) {
      var K = M.type;
      return K === Me ? (A = j(
        A,
        R,
        M.props.children,
        L,
        M.key
      ), rl(A, M), A) : R !== null && (R.elementType === K || typeof K == "object" && K !== null && K.$$typeof === Te && Kl(K) === R.type) ? (R = r(R, M.props), rl(R, M), R.return = A, R) : (R = Hi(
        M.type,
        M.key,
        M.props,
        null,
        A.mode,
        L
      ), rl(R, M), R.return = A, R);
    }
    function w(A, R, M, L) {
      return R === null || R.tag !== 4 || R.stateNode.containerInfo !== M.containerInfo || R.stateNode.implementation !== M.implementation ? (R = ec(M, A.mode, L), R.return = A, R) : (R = r(R, M.children || []), R.return = A, R);
    }
    function j(A, R, M, L, K) {
      return R === null || R.tag !== 7 ? (R = $l(
        M,
        A.mode,
        L,
        K
      ), R.return = A, R) : (R = r(R, M), R.return = A, R);
    }
    function B(A, R, M) {
      if (typeof R == "string" && R !== "" || typeof R == "number" || typeof R == "bigint")
        return R = Wo(
          "" + R,
          A.mode,
          M
        ), R.return = A, R;
      if (typeof R == "object" && R !== null) {
        switch (R.$$typeof) {
          case se:
            return M = Hi(
              R.type,
              R.key,
              R.props,
              null,
              A.mode,
              M
            ), rl(M, R), M.return = A, M;
          case Se:
            return R = ec(
              R,
              A.mode,
              M
            ), R.return = A, R;
          case Te:
            return R = Kl(R), B(A, R, M);
        }
        if (xe(R) || ne(R))
          return R = $l(
            R,
            A.mode,
            M,
            null
          ), R.return = A, R;
        if (typeof R.then == "function")
          return B(A, Qi(R), M);
        if (R.$$typeof === ue)
          return B(
            A,
            qi(A, R),
            M
          );
        Zi(A, R);
      }
      return null;
    }
    function D(A, R, M, L) {
      var K = R !== null ? R.key : null;
      if (typeof M == "string" && M !== "" || typeof M == "number" || typeof M == "bigint")
        return K !== null ? null : m(A, R, "" + M, L);
      if (typeof M == "object" && M !== null) {
        switch (M.$$typeof) {
          case se:
            return M.key === K ? C(A, R, M, L) : null;
          case Se:
            return M.key === K ? w(A, R, M, L) : null;
          case Te:
            return M = Kl(M), D(A, R, M, L);
        }
        if (xe(M) || ne(M))
          return K !== null ? null : j(A, R, M, L, null);
        if (typeof M.then == "function")
          return D(
            A,
            R,
            Qi(M),
            L
          );
        if (M.$$typeof === ue)
          return D(
            A,
            R,
            qi(A, M),
            L
          );
        Zi(A, M);
      }
      return null;
    }
    function z(A, R, M, L, K) {
      if (typeof L == "string" && L !== "" || typeof L == "number" || typeof L == "bigint")
        return A = A.get(M) || null, m(R, A, "" + L, K);
      if (typeof L == "object" && L !== null) {
        switch (L.$$typeof) {
          case se:
            return A = A.get(
              L.key === null ? M : L.key
            ) || null, C(R, A, L, K);
          case Se:
            return A = A.get(
              L.key === null ? M : L.key
            ) || null, w(R, A, L, K);
          case Te:
            return L = Kl(L), z(
              A,
              R,
              M,
              L,
              K
            );
        }
        if (xe(L) || ne(L))
          return A = A.get(M) || null, j(R, A, L, K, null);
        if (typeof L.then == "function")
          return z(
            A,
            R,
            M,
            Qi(L),
            K
          );
        if (L.$$typeof === ue)
          return z(
            A,
            R,
            M,
            qi(R, L),
            K
          );
        Zi(R, L);
      }
      return null;
    }
    function Q(A, R, M, L) {
      for (var K = null, ye = null, W = R, ae = R = 0, Qe = null; W !== null && ae < M.length; ae++) {
        W.index > ae ? (Qe = W, W = null) : Qe = W.sibling;
        var Ee = D(
          A,
          W,
          M[ae],
          L
        );
        if (Ee === null) {
          W === null && (W = Qe);
          break;
        }
        e && W && Ee.alternate === null && t(A, W), R = c(Ee, R, ae), ye === null ? K = Ee : ye.sibling = Ee, ye = Ee, W = Qe;
      }
      if (ae === M.length)
        return n(A, W), ve && zn(A, ae), K;
      if (W === null) {
        for (; ae < M.length; ae++)
          W = B(A, M[ae], L), W !== null && (R = c(
            W,
            R,
            ae
          ), ye === null ? K = W : ye.sibling = W, ye = W);
        return ve && zn(A, ae), K;
      }
      for (W = a(W); ae < M.length; ae++)
        Qe = z(
          W,
          A,
          ae,
          M[ae],
          L
        ), Qe !== null && (e && (Ee = Qe.alternate, Ee !== null && W.delete(Ee.key === null ? ae : Ee.key)), R = c(
          Qe,
          R,
          ae
        ), ye === null ? K = Qe : ye.sibling = Qe, ye = Qe);
      return e && W.forEach(function(Tl) {
        return t(A, Tl);
      }), ve && zn(A, ae), K;
    }
    function J(A, R, M, L) {
      if (M == null) throw Error(o(151));
      for (var K = null, ye = null, W = R, ae = R = 0, Qe = null, Ee = M.next(); W !== null && !Ee.done; ae++, Ee = M.next()) {
        W.index > ae ? (Qe = W, W = null) : Qe = W.sibling;
        var Tl = D(A, W, Ee.value, L);
        if (Tl === null) {
          W === null && (W = Qe);
          break;
        }
        e && W && Tl.alternate === null && t(A, W), R = c(Tl, R, ae), ye === null ? K = Tl : ye.sibling = Tl, ye = Tl, W = Qe;
      }
      if (Ee.done)
        return n(A, W), ve && zn(A, ae), K;
      if (W === null) {
        for (; !Ee.done; ae++, Ee = M.next())
          Ee = B(A, Ee.value, L), Ee !== null && (R = c(Ee, R, ae), ye === null ? K = Ee : ye.sibling = Ee, ye = Ee);
        return ve && zn(A, ae), K;
      }
      for (W = a(W); !Ee.done; ae++, Ee = M.next())
        Ee = z(W, A, ae, Ee.value, L), Ee !== null && (e && (Qe = Ee.alternate, Qe !== null && W.delete(
          Qe.key === null ? ae : Qe.key
        )), R = c(Ee, R, ae), ye === null ? K = Ee : ye.sibling = Ee, ye = Ee);
      return e && W.forEach(function(ub) {
        return t(A, ub);
      }), ve && zn(A, ae), K;
    }
    function de(A, R, M, L) {
      if (typeof M == "object" && M !== null && M.type === Me && M.key === null && M.props.ref === void 0 && (M = M.props.children), typeof M == "object" && M !== null) {
        switch (M.$$typeof) {
          case se:
            e: {
              for (var K = M.key; R !== null; ) {
                if (R.key === K) {
                  if (K = M.type, K === Me) {
                    if (R.tag === 7) {
                      n(
                        A,
                        R.sibling
                      ), L = r(
                        R,
                        M.props.children
                      ), rl(L, M), L.return = A, A = L;
                      break e;
                    }
                  } else if (R.elementType === K || typeof K == "object" && K !== null && K.$$typeof === Te && Kl(K) === R.type) {
                    n(
                      A,
                      R.sibling
                    ), L = r(R, M.props), rl(L, M), L.return = A, A = L;
                    break e;
                  }
                  n(A, R);
                  break;
                } else t(A, R);
                R = R.sibling;
              }
              M.type === Me ? (L = $l(
                M.props.children,
                A.mode,
                L,
                M.key
              ), rl(L, M), L.return = A, A = L) : (L = Hi(
                M.type,
                M.key,
                M.props,
                null,
                A.mode,
                L
              ), rl(L, M), L.return = A, A = L);
            }
            return d(A);
          case Se:
            e: {
              for (K = M.key; R !== null; ) {
                if (R.key === K)
                  if (R.tag === 4 && R.stateNode.containerInfo === M.containerInfo && R.stateNode.implementation === M.implementation) {
                    n(
                      A,
                      R.sibling
                    ), L = r(R, M.children || []), L.return = A, A = L;
                    break e;
                  } else {
                    n(A, R);
                    break;
                  }
                else t(A, R);
                R = R.sibling;
              }
              L = ec(M, A.mode, L), L.return = A, A = L;
            }
            return d(A);
          case Te:
            return M = Kl(M), de(
              A,
              R,
              M,
              L
            );
        }
        if (xe(M))
          return Q(
            A,
            R,
            M,
            L
          );
        if (ne(M)) {
          if (K = ne(M), typeof K != "function") throw Error(o(150));
          return M = K.call(M), J(
            A,
            R,
            M,
            L
          );
        }
        if (typeof M.then == "function")
          return de(
            A,
            R,
            Qi(M),
            L
          );
        if (M.$$typeof === ue)
          return de(
            A,
            R,
            qi(A, M),
            L
          );
        Zi(A, M);
      }
      return typeof M == "string" && M !== "" || typeof M == "number" || typeof M == "bigint" ? (M = "" + M, R !== null && R.tag === 6 ? (n(A, R.sibling), L = r(R, M), L.return = A, A = L) : (n(A, R), L = Wo(M, A.mode, L), L.return = A, A = L), d(A)) : n(A, R);
    }
    return function(A, R, M, L) {
      try {
        Nu = 0;
        var K = de(
          A,
          R,
          M,
          L
        );
        return Aa = null, K;
      } catch (W) {
        if (W === Oa || W === Fi) throw W;
        var ye = ht(29, W, null, A.mode);
        return ye.lanes = L, ye.return = A, ye;
      } finally {
      }
    };
  }
  var Pl = Qg(!0), Zg = Qg(!1), ol = !1;
  function sc(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function fc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function cl(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function sl(e, t, n) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (Re & 2) !== 0) {
      var r = a.pending;
      return r === null ? t.next = t : (t.next = r.next, r.next = t), a.pending = t, t = Ui(e), wg(e, null, n), t;
    }
    return ji(e, a, t, n), Ui(e);
  }
  function Mu(e, t, n) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (n & 4194048) !== 0)) {
      var a = t.lanes;
      a &= e.pendingLanes, n |= a, t.lanes = n, jd(e, n);
    }
  }
  function dc(e, t) {
    var n = e.updateQueue, a = e.alternate;
    if (a !== null && (a = a.updateQueue, n === a)) {
      var r = null, c = null;
      if (n = n.firstBaseUpdate, n !== null) {
        do {
          var d = {
            lane: n.lane,
            tag: n.tag,
            payload: n.payload,
            callback: null,
            next: null
          };
          c === null ? r = c = d : c = c.next = d, n = n.next;
        } while (n !== null);
        c === null ? r = c = t : c = c.next = t;
      } else r = c = t;
      n = {
        baseState: a.baseState,
        firstBaseUpdate: r,
        lastBaseUpdate: c,
        shared: a.shared,
        callbacks: a.callbacks
      }, e.updateQueue = n;
      return;
    }
    e = n.lastBaseUpdate, e === null ? n.firstBaseUpdate = t : e.next = t, n.lastBaseUpdate = t;
  }
  var gc = !1;
  function zu() {
    if (gc) {
      var e = Da;
      if (e !== null) throw e;
    }
  }
  function ju(e, t, n, a) {
    gc = !1;
    var r = e.updateQueue;
    ol = !1;
    var c = r.firstBaseUpdate, d = r.lastBaseUpdate, m = r.shared.pending;
    if (m !== null) {
      r.shared.pending = null;
      var C = m, w = C.next;
      C.next = null, d === null ? c = w : d.next = w, d = C;
      var j = e.alternate;
      j !== null && (j = j.updateQueue, m = j.lastBaseUpdate, m !== d && (m === null ? j.firstBaseUpdate = w : m.next = w, j.lastBaseUpdate = C));
    }
    if (c !== null) {
      var B = r.baseState;
      d = 0, j = w = C = null, m = c;
      do {
        var D = m.lane & -536870913, z = D !== m.lane;
        if (z ? (he & D) === D : (a & D) === D) {
          D !== 0 && D === Ql && (gc = !0), j !== null && (j = j.next = {
            lane: 0,
            tag: m.tag,
            payload: m.payload,
            callback: null,
            next: null
          });
          e: {
            var Q = e, J = m;
            D = t;
            var de = n;
            switch (J.tag) {
              case 1:
                if (Q = J.payload, typeof Q == "function") {
                  B = Q.call(de, B, D);
                  break e;
                }
                B = Q;
                break e;
              case 3:
                Q.flags = Q.flags & -65537 | 128;
              case 0:
                if (Q = J.payload, D = typeof Q == "function" ? Q.call(de, B, D) : Q, D == null) break e;
                B = G({}, B, D);
                break e;
              case 2:
                ol = !0;
            }
          }
          D = m.callback, D !== null && (e.flags |= 64, z && (e.flags |= 8192), z = r.callbacks, z === null ? r.callbacks = [D] : z.push(D));
        } else
          z = {
            lane: D,
            tag: m.tag,
            payload: m.payload,
            callback: m.callback,
            next: null
          }, j === null ? (w = j = z, C = B) : j = j.next = z, d |= D;
        if (m = m.next, m === null) {
          if (m = r.shared.pending, m === null)
            break;
          z = m, m = z.next, z.next = null, r.lastBaseUpdate = z, r.shared.pending = null;
        }
      } while (!0);
      j === null && (C = B), r.baseState = C, r.firstBaseUpdate = w, r.lastBaseUpdate = j, c === null && (r.shared.lanes = 0), hl |= d, e.lanes = d, e.memoizedState = B;
    }
  }
  function Kg(e, t) {
    if (typeof e != "function")
      throw Error(o(191, e));
    e.call(t);
  }
  function Ig(e, t) {
    var n = e.callbacks;
    if (n !== null)
      for (e.callbacks = null, e = 0; e < n.length; e++)
        Kg(n[e], t);
  }
  var fl = ln(null), Ki = ln(0);
  function Pg(e, t) {
    e = Gn, Ue(Ki, e), Ue(fl, t), Gn = e | t.baseLanes;
  }
  function vc() {
    Ue(Ki, Gn), Ue(fl, fl.current);
  }
  function mc() {
    Gn = Ki.current, et(fl), et(Ki);
  }
  var lt = ln(null), ot = null;
  function dl(e) {
    var t = e.alternate;
    Ue(at, at.current & 1), Ue(lt, e), ot === null && (t === null || fl.current !== null || t.memoizedState !== null) && (ot = e);
  }
  function pc(e) {
    Ue(at, at.current), Ue(lt, e), ot === null && (ot = e);
  }
  function Jg(e) {
    e.tag === 22 ? (Ue(at, at.current), Ue(lt, e), ot === null && (ot = e)) : gl();
  }
  function gl() {
    Ue(at, at.current), Ue(lt, lt.current);
  }
  function Ot(e) {
    et(lt), ot === e && (ot = null), et(at);
  }
  var at = ln(0);
  function Uu(e, t) {
    Ue(lt, lt.current), Ue(at, t);
  }
  function hc(e) {
    et(at), et(lt), ot === e && (ot = null);
  }
  function Ii(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var n = t.memoizedState;
        if (n !== null && (n = n.dehydrated, n === null || Bs(n) || Gs(n)))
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
  var Hn = 0, fe = null, Ne = null, Fe = null, Pi = !1, wa = !1, Jl = !1, Ji = 0, Hu = 0, Na = null, T1 = 0;
  function Ge() {
    throw Error(o(321));
  }
  function yc(e, t) {
    if (t === null) return !1;
    for (var n = 0; n < t.length && n < e.length; n++)
      if (!Dt(e[n], t[n])) return !1;
    return !0;
  }
  function Sc(e, t, n, a, r, c) {
    return Hn = c, fe = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, k.H = e === null || e.memoizedState === null ? jv : Uv, Jl = !1, c = n(a, r), Jl = !1, wa && (c = Wg(
      t,
      n,
      a,
      r
    )), kg(e), c;
  }
  function kg(e) {
    k.H = ar;
    var t = Ne !== null && Ne.next !== null;
    if (Hn = 0, Fe = Ne = fe = null, Pi = !1, Hu = 0, Na = null, t) throw Error(o(300));
    e === null || Xe || (e = e.dependencies, e !== null && $i(e) && (Xe = !0));
  }
  function Wg(e, t, n, a) {
    fe = e;
    var r = 0;
    do {
      if (wa && (Na = null), Hu = 0, wa = !1, 25 <= r) throw Error(o(301));
      if (r += 1, Fe = Ne = null, e.updateQueue != null) {
        var c = e.updateQueue;
        c.lastEffect = null, c.events = null, c.stores = null, c.memoCache != null && (c.memoCache.index = 0);
      }
      k.H = j1, c = t(n, a);
    } while (wa);
    return c;
  }
  function D1() {
    var e = k.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Vu(t) : t, e = e.useState()[0], (Ne !== null ? Ne.memoizedState : null) !== e && (fe.flags |= 1024), t;
  }
  function Ec() {
    var e = Ji !== 0;
    return Ji = 0, e;
  }
  function bc(e, t, n) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~n;
  }
  function _c(e) {
    if (Pi) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      Pi = !1;
    }
    Hn = 0, Fe = Ne = fe = null, wa = !1, Hu = Ji = 0, Na = null;
  }
  function dt() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return Fe === null ? fe.memoizedState = Fe = e : Fe = Fe.next = e, Fe;
  }
  function qe() {
    if (Ne === null) {
      var e = fe.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Ne.next;
    var t = Fe === null ? fe.memoizedState : Fe.next;
    if (t !== null)
      Fe = t, Ne = e;
    else {
      if (e === null)
        throw fe.alternate === null ? Error(o(467)) : Error(o(310));
      Ne = e, e = {
        memoizedState: Ne.memoizedState,
        baseState: Ne.baseState,
        baseQueue: Ne.baseQueue,
        queue: Ne.queue,
        next: null
      }, Fe === null ? fe.memoizedState = Fe = e : Fe = Fe.next = e;
    }
    return Fe;
  }
  function ki() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Vu(e) {
    var t = Hu;
    return Hu += 1, Na === null && (Na = []), e = Yg(Na, e, t), t = fe, (Fe === null ? t.memoizedState : Fe.next) === null && (t = t.alternate, k.H = t === null || t.memoizedState === null ? jv : Uv), e;
  }
  function Wi(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Vu(e);
      if (e.$$typeof === $) return;
      if (e.$$typeof === ue) return nt(e);
    }
    throw Error(o(438, String(e)));
  }
  function Cc(e) {
    var t = null, n = fe.updateQueue;
    if (n !== null && (t = n.memoCache), t == null) {
      var a = fe.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(r) {
          return r.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), n === null && (n = ki(), fe.updateQueue = n), n.memoCache = t, n = t.data[t.index], n === void 0)
      for (n = t.data[t.index] = Array(e), a = 0; a < e; a++)
        n[a] = jl;
    return t.index++, n;
  }
  function Vn(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function er(e) {
    var t = qe();
    return xc(t, Ne, e);
  }
  function xc(e, t, n) {
    var a = e.queue;
    if (a === null) throw Error(o(311));
    a.lastRenderedReducer = n;
    var r = e.baseQueue, c = a.pending;
    if (c !== null) {
      if (r !== null) {
        var d = r.next;
        r.next = c.next, c.next = d;
      }
      t.baseQueue = r = c, a.pending = null;
    }
    if (c = e.baseState, r === null) e.memoizedState = c;
    else {
      t = r.next;
      var m = d = null, C = null, w = t, j = !1;
      do {
        var B = w.lane & -536870913;
        if (B !== w.lane ? (he & B) === B : (Hn & B) === B) {
          var D = w.revertLane;
          if (D === 0)
            C !== null && (C = C.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: w.action,
              hasEagerState: w.hasEagerState,
              eagerState: w.eagerState,
              next: null
            }), B === Ql && (j = !0);
          else if ((Hn & D) === D) {
            w = w.next, D === Ql && (j = !0);
            continue;
          } else
            B = {
              lane: 0,
              revertLane: w.revertLane,
              gesture: null,
              action: w.action,
              hasEagerState: w.hasEagerState,
              eagerState: w.eagerState,
              next: null
            }, C === null ? (m = C = B, d = c) : C = C.next = B, fe.lanes |= D, hl |= D;
          B = w.action, Jl && n(c, B), c = w.hasEagerState ? w.eagerState : n(c, B);
        } else
          D = {
            lane: B,
            revertLane: w.revertLane,
            gesture: w.gesture,
            action: w.action,
            hasEagerState: w.hasEagerState,
            eagerState: w.eagerState,
            next: null
          }, C === null ? (m = C = D, d = c) : C = C.next = D, fe.lanes |= B, hl |= B;
        w = w.next;
      } while (w !== null && w !== t);
      if (C === null ? d = c : C.next = m, !Dt(c, e.memoizedState) && (Xe = !0, j && (n = Da, n !== null)))
        throw n;
      e.memoizedState = c, e.baseState = d, e.baseQueue = C, a.lastRenderedState = c;
    }
    return r === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function Rc(e) {
    var t = qe(), n = t.queue;
    if (n === null) throw Error(o(311));
    n.lastRenderedReducer = e;
    var a = n.dispatch, r = n.pending, c = t.memoizedState;
    if (r !== null) {
      n.pending = null;
      var d = r = r.next;
      do
        c = e(c, d.action), d = d.next;
      while (d !== r);
      Dt(c, t.memoizedState) || (Xe = !0), t.memoizedState = c, t.baseQueue === null && (t.baseState = c), n.lastRenderedState = c;
    }
    return [c, a];
  }
  function ev(e, t, n) {
    var a = fe, r = qe(), c = ve;
    if (c) {
      if (n === void 0) throw Error(o(407));
      n = n();
    } else n = t();
    var d = !Dt(
      (Ne || r).memoizedState,
      n
    );
    if (d && (r.memoizedState = n, Xe = !0), r = r.queue, Oc(lv.bind(null, a, r, e), [
      e
    ]), e = r.getSnapshot !== t || d || Fe !== null && (Fe.memoizedState.tag & 1) !== 0, Ma(
      e ? 9 : 8,
      { destroy: void 0 },
      nv.bind(null, a, r, n, t),
      null
    ), e) {
      if (a.flags |= 2048, je === null) throw Error(o(349));
      c || (Hn & 127) !== 0 || tv(a, t, n);
    }
    return n;
  }
  function tv(e, t, n) {
    e.flags |= 16384, e = { getSnapshot: t, value: n }, t = fe.updateQueue, t === null ? (t = ki(), fe.updateQueue = t, t.stores = [e]) : (n = t.stores, n === null ? t.stores = [e] : n.push(e));
  }
  function nv(e, t, n, a) {
    t.value = n, t.getSnapshot = a, av(t) && uv(e);
  }
  function lv(e, t, n) {
    return n(function() {
      av(t) && uv(e);
    });
  }
  function av(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var n = t();
      return !Dt(e, n);
    } catch {
      return !0;
    }
  }
  function uv(e) {
    var t = Gl(e, 2);
    t !== null && bt(t, e, 2);
  }
  function Tc(e) {
    var t = dt();
    if (typeof e == "function") {
      var n = e;
      if (e = n(), Jl) {
        el(!0);
        try {
          n();
        } finally {
          el(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Vn,
      lastRenderedState: e
    }, t;
  }
  function iv(e, t, n, a) {
    return e.baseState = n, xc(
      e,
      Ne,
      typeof a == "function" ? a : Vn
    );
  }
  function O1(e, t, n, a, r) {
    if (lr(e)) throw Error(o(485));
    if (e = t.action, e !== null) {
      var c = {
        payload: r,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(d) {
          c.listeners.push(d);
        }
      };
      k.T !== null ? n(!0) : c.isTransition = !1, a(c), n = t.pending, n === null ? (c.next = t.pending = c, rv(t, c)) : (c.next = n.next, t.pending = n.next = c);
    }
  }
  function rv(e, t) {
    var n = t.action, a = t.payload, r = e.state;
    if (t.isTransition) {
      var c = k.T, d = {};
      d.types = c !== null ? c.types : null, k.T = d;
      try {
        var m = n(r, a), C = k.S;
        C !== null && C(d, m), ov(e, t, m);
      } catch (w) {
        Dc(e, t, w);
      } finally {
        c !== null && d.types !== null && (c.types = d.types), k.T = c;
      }
    } else
      try {
        c = n(r, a), ov(e, t, c);
      } catch (w) {
        Dc(e, t, w);
      }
  }
  function ov(e, t, n) {
    n !== null && typeof n == "object" && typeof n.then == "function" ? n.then(
      function(a) {
        cv(e, t, a);
      },
      function(a) {
        return Dc(e, t, a);
      }
    ) : cv(e, t, n);
  }
  function cv(e, t, n) {
    t.status = "fulfilled", t.value = n, sv(t), e.state = n, t = e.pending, t !== null && (n = t.next, n === t ? e.pending = null : (n = n.next, t.next = n, rv(e, n)));
  }
  function Dc(e, t, n) {
    var a = e.pending;
    if (e.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = n, sv(t), t = t.next;
      while (t !== a);
    }
    e.action = null;
  }
  function sv(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function fv(e, t) {
    return t;
  }
  function dv(e, t) {
    if (ve) {
      var n = je.formState;
      if (n !== null) {
        e: {
          var a = fe;
          if (ve) {
            if (He) {
              t: {
                for (var r = He, c = Gt; r.nodeType !== 8; ) {
                  if (!c) {
                    r = null;
                    break t;
                  }
                  if (r = qt(
                    r.nextSibling
                  ), r === null) {
                    r = null;
                    break t;
                  }
                }
                c = r.data, r = c === "F!" || c === "F" ? r : null;
              }
              if (r) {
                He = qt(
                  r.nextSibling
                ), a = r.data === "F!";
                break e;
              }
            }
            ul(a);
          }
          a = !1;
        }
        a && (t = n[0]);
      }
    }
    return n = dt(), n.memoizedState = n.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: fv,
      lastRenderedState: t
    }, n.queue = a, n = Nv.bind(
      null,
      fe,
      a
    ), a.dispatch = n, a = Tc(!1), c = zc.bind(
      null,
      fe,
      !1,
      a.queue
    ), a = dt(), r = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = r, n = O1.bind(
      null,
      fe,
      r,
      c,
      n
    ), r.dispatch = n, a.memoizedState = e, [t, n, !1];
  }
  function gv(e) {
    var t = qe();
    return vv(t, Ne, e);
  }
  function vv(e, t, n) {
    if (t = xc(
      e,
      t,
      fv
    )[0], e = er(Vn)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = Vu(t);
      } catch (d) {
        throw d === Oa ? Fi : d;
      }
    else a = t;
    t = qe();
    var r = t.queue, c = r.dispatch;
    return n !== t.memoizedState && (fe.flags |= 2048, Ma(
      9,
      { destroy: void 0 },
      A1.bind(null, r, n),
      null
    )), [a, c, e];
  }
  function A1(e, t) {
    e.action = t;
  }
  function mv(e) {
    var t = qe(), n = Ne;
    if (n !== null)
      return vv(t, n, e);
    qe(), t = t.memoizedState, n = qe();
    var a = n.queue.dispatch;
    return n.memoizedState = e, [t, a, !1];
  }
  function Ma(e, t, n, a) {
    return e = { tag: e, create: n, deps: a, inst: t, next: null }, t = fe.updateQueue, t === null && (t = ki(), fe.updateQueue = t), n = t.lastEffect, n === null ? t.lastEffect = e.next = e : (a = n.next, n.next = e, e.next = a, t.lastEffect = e), e;
  }
  function pv() {
    return qe().memoizedState;
  }
  function tr(e, t, n, a) {
    var r = dt();
    fe.flags |= e, r.memoizedState = Ma(
      1 | t,
      { destroy: void 0 },
      n,
      a === void 0 ? null : a
    );
  }
  function nr(e, t, n, a) {
    var r = qe();
    a = a === void 0 ? null : a;
    var c = r.memoizedState.inst;
    Ne !== null && a !== null && yc(a, Ne.memoizedState.deps) ? r.memoizedState = Ma(t, c, n, a) : (fe.flags |= e, r.memoizedState = Ma(
      1 | t,
      c,
      n,
      a
    ));
  }
  function hv(e, t) {
    tr(8390656, 8, e, t);
  }
  function Oc(e, t) {
    nr(2048, 8, e, t);
  }
  function w1(e) {
    fe.flags |= 4;
    var t = fe.updateQueue;
    if (t === null)
      t = ki(), fe.updateQueue = t, t.events = [e];
    else {
      var n = t.events;
      n === null ? t.events = [e] : n.push(e);
    }
  }
  function yv(e) {
    var t = qe().memoizedState;
    return w1({ ref: t, nextImpl: e }), function() {
      if ((Re & 2) !== 0) throw Error(o(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function Sv(e, t) {
    return nr(4, 2, e, t);
  }
  function Ev(e, t) {
    return nr(4, 4, e, t);
  }
  function bv(e, t) {
    if (typeof t == "function") {
      e = e();
      var n = t(e);
      return function() {
        typeof n == "function" ? n() : t(null);
      };
    }
    if (t != null)
      return e = e(), t.current = e, function() {
        t.current = null;
      };
  }
  function _v(e, t, n) {
    n = n != null ? n.concat([e]) : null, nr(4, 4, bv.bind(null, t, e), n);
  }
  function Ac() {
  }
  function Cv(e, t) {
    var n = qe();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    return t !== null && yc(t, a[1]) ? a[0] : (n.memoizedState = [e, t], e);
  }
  function xv(e, t) {
    var n = qe();
    t = t === void 0 ? null : t;
    var a = n.memoizedState;
    if (t !== null && yc(t, a[1]))
      return a[0];
    if (a = e(), Jl) {
      el(!0);
      try {
        e();
      } finally {
        el(!1);
      }
    }
    return n.memoizedState = [a, t], a;
  }
  function wc(e, t, n) {
    return n === void 0 || (Hn & 1073741824) !== 0 && (he & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = n, e = jm(), fe.lanes |= e, hl |= e, n);
  }
  function Rv(e, t, n, a) {
    return Dt(n, t) ? n : fl.current !== null ? (e = wc(e, n, a), Dt(e, t) || (Xe = !0), e) : (Hn & 106) === 0 || (Hn & 1073741824) !== 0 && (he & 261930) === 0 ? (Xe = !0, e.memoizedState = n) : (e = jm(), fe.lanes |= e, hl |= e, t);
  }
  function Tv(e, t, n, a, r) {
    var c = oe.p;
    oe.p = c !== 0 && 8 > c ? c : 8;
    var d = k.T, m = {};
    m.types = d !== null ? d.types : null, k.T = m, zc(e, !1, t, n);
    try {
      var C = r(), w = k.S;
      if (w !== null && w(m, C), C !== null && typeof C == "object" && typeof C.then == "function") {
        var j = R1(
          C,
          a
        );
        Lu(
          e,
          t,
          j,
          Mt(e)
        );
      } else
        Lu(
          e,
          t,
          a,
          Mt(e)
        );
    } catch (B) {
      Lu(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: B },
        Mt()
      );
    } finally {
      oe.p = c, d !== null && m.types !== null && (d.types = m.types), k.T = d;
    }
  }
  function N1() {
  }
  function Nc(e, t, n, a) {
    if (e.tag !== 5) throw Error(o(476));
    var r = Dv(e).queue;
    Tv(
      e,
      r,
      t,
      Tn,
      n === null ? N1 : function() {
        return Ov(e), n(a);
      }
    );
  }
  function Dv(e) {
    var t = e.memoizedState;
    if (t !== null) return t;
    t = {
      memoizedState: Tn,
      baseState: Tn,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Vn,
        lastRenderedState: Tn
      },
      next: null
    };
    var n = {};
    return t.next = {
      memoizedState: n,
      baseState: n,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Vn,
        lastRenderedState: n
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function Ov(e) {
    var t = Dv(e);
    t.next === null && (t = e.alternate.memoizedState), Lu(
      e,
      t.next.queue,
      {},
      Mt()
    );
  }
  function Mc() {
    return nt(Ja);
  }
  function Av() {
    return qe().memoizedState;
  }
  function wv() {
    return qe().memoizedState;
  }
  function M1(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var n = Mt();
          e = cl(n);
          var a = sl(t, e, n);
          a !== null && (bt(a, t, n), Mu(a, t, n)), t = { cache: ic() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function z1(e, t, n) {
    var a = Mt();
    n = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, lr(e) ? Mv(t, n) : (n = Jo(e, t, n, a), n !== null && (bt(n, e, a), zv(n, t, a)));
  }
  function Nv(e, t, n) {
    var a = Mt();
    Lu(e, t, n, a);
  }
  function Lu(e, t, n, a) {
    var r = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: n,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (lr(e)) Mv(t, r);
    else {
      var c = e.alternate;
      if (e.lanes === 0 && (c === null || c.lanes === 0) && (c = t.lastRenderedReducer, c !== null))
        try {
          var d = t.lastRenderedState, m = c(d, n);
          if (r.hasEagerState = !0, r.eagerState = m, Dt(m, d))
            return ji(e, t, r, 0), je === null && zi(), !1;
        } catch {
        } finally {
        }
      if (n = Jo(e, t, r, a), n !== null)
        return bt(n, e, a), zv(n, t, a), !0;
    }
    return !1;
  }
  function zc(e, t, n, a) {
    if (a = {
      lane: 2,
      revertLane: Cs(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, lr(e)) {
      if (t) throw Error(o(479));
    } else
      t = Jo(
        e,
        n,
        a,
        2
      ), t !== null && bt(t, e, 2);
  }
  function lr(e) {
    var t = e.alternate;
    return e === fe || t !== null && t === fe;
  }
  function Mv(e, t) {
    wa = Pi = !0;
    var n = e.pending;
    n === null ? t.next = t : (t.next = n.next, n.next = t), e.pending = t;
  }
  function zv(e, t, n) {
    if ((n & 4194048) !== 0) {
      var a = t.lanes;
      a &= e.pendingLanes, n |= a, t.lanes = n, jd(e, n);
    }
  }
  var ar = {
    readContext: nt,
    use: Wi,
    useCallback: Ge,
    useContext: Ge,
    useEffect: Ge,
    useImperativeHandle: Ge,
    useLayoutEffect: Ge,
    useInsertionEffect: Ge,
    useMemo: Ge,
    useReducer: Ge,
    useRef: Ge,
    useState: Ge,
    useDebugValue: Ge,
    useDeferredValue: Ge,
    useTransition: Ge,
    useSyncExternalStore: Ge,
    useId: Ge,
    useHostTransitionStatus: Ge,
    useFormState: Ge,
    useActionState: Ge,
    useOptimistic: Ge,
    useMemoCache: Ge,
    useCacheRefresh: Ge,
    useEffectEvent: Ge
  }, jv = {
    readContext: nt,
    use: Wi,
    useCallback: function(e, t) {
      return dt().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: nt,
    useEffect: hv,
    useImperativeHandle: function(e, t, n) {
      n = n != null ? n.concat([e]) : null, tr(
        4194308,
        4,
        bv.bind(null, t, e),
        n
      );
    },
    useLayoutEffect: function(e, t) {
      return tr(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      tr(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var n = dt();
      t = t === void 0 ? null : t;
      var a = e();
      if (Jl) {
        el(!0);
        try {
          e();
        } finally {
          el(!1);
        }
      }
      return n.memoizedState = [a, t], a;
    },
    useReducer: function(e, t, n) {
      var a = dt();
      if (n !== void 0) {
        var r = n(t);
        if (Jl) {
          el(!0);
          try {
            n(t);
          } finally {
            el(!1);
          }
        }
      } else r = t;
      return a.memoizedState = a.baseState = r, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: r
      }, a.queue = e, e = e.dispatch = z1.bind(
        null,
        fe,
        e
      ), [a.memoizedState, e];
    },
    useRef: function(e) {
      var t = dt();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = Tc(e);
      var t = e.queue, n = Nv.bind(null, fe, t);
      return t.dispatch = n, [e.memoizedState, n];
    },
    useDebugValue: Ac,
    useDeferredValue: function(e, t) {
      var n = dt();
      return wc(n, e, t);
    },
    useTransition: function() {
      var e = Tc(!1);
      return e = Tv.bind(
        null,
        fe,
        e.queue,
        !0,
        !1
      ), dt().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, n) {
      var a = fe, r = dt();
      if (ve) {
        if (n === void 0)
          throw Error(o(407));
        n = n();
      } else {
        if (n = t(), je === null)
          throw Error(o(349));
        (he & 127) !== 0 || tv(a, t, n);
      }
      r.memoizedState = n;
      var c = { value: n, getSnapshot: t };
      return r.queue = c, hv(lv.bind(null, a, c, e), [
        e
      ]), a.flags |= 2048, Ma(
        9,
        { destroy: void 0 },
        nv.bind(
          null,
          a,
          c,
          n,
          t
        ),
        null
      ), n;
    },
    useId: function() {
      var e = dt(), t = je.identifierPrefix;
      if (ve) {
        var n = on, a = rn;
        n = (a & ~(1 << 32 - Rt(a) - 1)).toString(32) + n, t = "_" + t + "R_" + n, n = Ji++, 0 < n && (t += "H" + n.toString(32)), t += "_";
      } else
        n = T1++, t = "_" + t + "r_" + n.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: Mc,
    useFormState: dv,
    useActionState: dv,
    useOptimistic: function(e) {
      var t = dt();
      t.memoizedState = t.baseState = e;
      var n = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = n, t = zc.bind(
        null,
        fe,
        !0,
        n
      ), n.dispatch = t, [e, t];
    },
    useMemoCache: Cc,
    useCacheRefresh: function() {
      return dt().memoizedState = M1.bind(
        null,
        fe
      );
    },
    useEffectEvent: function(e) {
      var t = dt(), n = { impl: e };
      return t.memoizedState = n, function() {
        if ((Re & 2) !== 0)
          throw Error(o(440));
        return n.impl.apply(void 0, arguments);
      };
    }
  }, Uv = {
    readContext: nt,
    use: Wi,
    useCallback: Cv,
    useContext: nt,
    useEffect: Oc,
    useImperativeHandle: _v,
    useInsertionEffect: Sv,
    useLayoutEffect: Ev,
    useMemo: xv,
    useReducer: er,
    useRef: pv,
    useState: function() {
      return er(Vn);
    },
    useDebugValue: Ac,
    useDeferredValue: function(e, t) {
      var n = qe();
      return Rv(
        n,
        Ne.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = er(Vn)[0], t = qe().memoizedState;
      return [
        typeof e == "boolean" ? e : Vu(e),
        t
      ];
    },
    useSyncExternalStore: ev,
    useId: Av,
    useHostTransitionStatus: Mc,
    useFormState: gv,
    useActionState: gv,
    useOptimistic: function(e, t) {
      var n = qe();
      return iv(n, Ne, e, t);
    },
    useMemoCache: Cc,
    useCacheRefresh: wv,
    useEffectEvent: yv
  }, j1 = {
    readContext: nt,
    use: Wi,
    useCallback: Cv,
    useContext: nt,
    useEffect: Oc,
    useImperativeHandle: _v,
    useInsertionEffect: Sv,
    useLayoutEffect: Ev,
    useMemo: xv,
    useReducer: Rc,
    useRef: pv,
    useState: function() {
      return Rc(Vn);
    },
    useDebugValue: Ac,
    useDeferredValue: function(e, t) {
      var n = qe();
      return Ne === null ? wc(n, e, t) : Rv(
        n,
        Ne.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = Rc(Vn)[0], t = qe().memoizedState;
      return [
        typeof e == "boolean" ? e : Vu(e),
        t
      ];
    },
    useSyncExternalStore: ev,
    useId: Av,
    useHostTransitionStatus: Mc,
    useFormState: mv,
    useActionState: mv,
    useOptimistic: function(e, t) {
      var n = qe();
      return Ne !== null ? iv(n, Ne, e, t) : (n.baseState = e, [e, n.queue.dispatch]);
    },
    useMemoCache: Cc,
    useCacheRefresh: wv,
    useEffectEvent: yv
  };
  function jc(e, t, n, a) {
    t = e.memoizedState, n = n(a, t), n = n == null ? t : G({}, t, n), e.memoizedState = n, e.lanes === 0 && (e.updateQueue.baseState = n);
  }
  var Uc = {
    enqueueSetState: function(e, t, n) {
      e = e._reactInternals;
      var a = Mt(), r = cl(a);
      r.payload = t, n != null && (r.callback = n), t = sl(e, r, a), t !== null && (bt(t, e, a), Mu(t, e, a));
    },
    enqueueReplaceState: function(e, t, n) {
      e = e._reactInternals;
      var a = Mt(), r = cl(a);
      r.tag = 1, r.payload = t, n != null && (r.callback = n), t = sl(e, r, a), t !== null && (bt(t, e, a), Mu(t, e, a));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var n = Mt(), a = cl(n);
      a.tag = 2, t != null && (a.callback = t), t = sl(e, a, n), t !== null && (bt(t, e, n), Mu(t, e, n));
    }
  };
  function Hv(e, t, n, a, r, c, d) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, c, d) : t.prototype && t.prototype.isPureReactComponent ? !xu(n, a) || !xu(r, c) : !0;
  }
  function Vv(e, t, n, a) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(n, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(n, a), t.state !== e && Uc.enqueueReplaceState(t, t.state, null);
  }
  function kl(e, t) {
    var n = t;
    if ("ref" in t) {
      n = {};
      for (var a in t)
        a !== "ref" && (n[a] = t[a]);
    }
    if (e = e.defaultProps) {
      n === t && (n = G({}, n));
      for (var r in e)
        n[r] === void 0 && (n[r] = e[r]);
    }
    return n;
  }
  function Lv(e) {
    Mi(e);
  }
  function Bv(e) {
    console.error(e);
  }
  function Gv(e) {
    Mi(e);
  }
  function ur(e, t) {
    try {
      var n = e.onUncaughtError;
      n(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function $v(e, t, n) {
    try {
      var a = e.onCaughtError;
      a(n.value, {
        componentStack: n.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (r) {
      setTimeout(function() {
        throw r;
      });
    }
  }
  function Hc(e, t, n) {
    return n = cl(n), n.tag = 3, n.payload = { element: null }, n.callback = function() {
      ur(e, t);
    }, n;
  }
  function qv(e) {
    return e = cl(e), e.tag = 3, e;
  }
  function Yv(e, t, n, a) {
    var r = n.type.getDerivedStateFromError;
    if (typeof r == "function") {
      var c = a.value;
      e.payload = function() {
        return r(c);
      }, e.callback = function() {
        $v(t, n, a);
      };
    }
    var d = n.stateNode;
    d !== null && typeof d.componentDidCatch == "function" && (e.callback = function() {
      $v(t, n, a), typeof r != "function" && (yl === null ? yl = /* @__PURE__ */ new Set([this]) : yl.add(this));
      var m = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: m !== null ? m : ""
      });
    });
  }
  function U1(e, t, n, a, r) {
    if (n.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = n.alternate, t !== null && Fl(
        t,
        n,
        r,
        !0
      ), n = lt.current, n !== null) {
        switch (n.tag) {
          case 31:
          case 13:
          case 19:
            return ot === null ? Tr() : n.alternate === null && $e === 0 && ($e = 3), n.flags &= -257, n.flags |= 65536, n.lanes = r, a === Xi ? n.flags |= 16384 : (t = n.updateQueue, t === null ? n.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), Es(e, a, r)), !1;
          case 22:
            return n.flags |= 65536, a === Xi ? n.flags |= 16384 : (t = n.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, n.updateQueue = t) : (n = t.retryQueue, n === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : n.add(a)), Es(e, a, r)), !1;
        }
        throw Error(o(435, n.tag));
      }
      return Es(e, a, r), Tr(), !1;
    }
    if (ve)
      return t = lt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = r, a !== nc && (e = Error(o(422), { cause: a }), Du(Vt(e, n)))) : (a !== nc && (t = Error(o(423), {
        cause: a
      }), Du(
        Vt(t, n)
      )), e = e.current.alternate, e.flags |= 65536, r &= -r, e.lanes |= r, a = Vt(a, n), r = Hc(
        e.stateNode,
        a,
        r
      ), dc(e, r), $e !== 4 && ($e = 2)), !1;
    var c = Error(o(520), { cause: a });
    if (c = Vt(c, n), Qu === null ? Qu = [c] : Qu.push(c), $e !== 4 && ($e = 2), t === null) return !0;
    a = Vt(a, n), n = t;
    do {
      switch (n.tag) {
        case 3:
          return n.flags |= 65536, e = r & -r, n.lanes |= e, e = Hc(n.stateNode, a, e), dc(n, e), !1;
        case 1:
          if (t = n.type, c = n.stateNode, (n.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || c !== null && typeof c.componentDidCatch == "function" && (yl === null || !yl.has(c))))
            return n.flags |= 65536, r &= -r, n.lanes |= r, r = qv(r), Yv(
              r,
              e,
              n,
              a
            ), dc(n, r), !1;
          break;
        case 22:
          if (n.memoizedState !== null)
            return n.flags |= 65536, !1;
      }
      n = n.return;
    } while (n !== null);
    return !1;
  }
  var Vc = Error(o(461)), Xe = !1;
  function Ke(e, t, n, a) {
    t.child = e === null ? Zg(t, null, n, a) : Pl(
      t,
      e.child,
      n,
      a
    );
  }
  function Fv(e, t, n, a, r) {
    n = n.render;
    var c = t.ref;
    if ("ref" in a) {
      var d = {};
      for (var m in a)
        m !== "ref" && (d[m] = a[m]);
    } else d = a;
    return Xl(t), a = Sc(
      e,
      t,
      n,
      d,
      c,
      r
    ), m = Ec(), e !== null && !Xe ? (bc(e, t, r), Ln(e, t, r)) : (ve && m && Li(t), t.flags |= 1, Ke(e, t, a, r), t.child);
  }
  function Xv(e, t, n, a, r) {
    if (e === null) {
      var c = n.type;
      return typeof c == "function" && !ko(c) && c.defaultProps === void 0 && n.compare === null ? (t.tag = 15, t.type = c, Qv(
        e,
        t,
        c,
        a,
        r
      )) : (e = Hi(
        n.type,
        null,
        a,
        t,
        t.mode,
        r
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (c = e.child, !Xc(e, r)) {
      var d = c.memoizedProps;
      if (n = n.compare, n = n !== null ? n : xu, n(d, a) && e.ref === t.ref)
        return Ln(e, t, r);
    }
    return t.flags |= 1, e = Mn(c, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Qv(e, t, n, a, r) {
    if (e !== null) {
      var c = e.memoizedProps;
      if (xu(c, a) && e.ref === t.ref)
        if (Xe = !1, t.pendingProps = a = c, Xc(e, r))
          (e.flags & 131072) !== 0 && (Xe = !0);
        else
          return t.lanes = e.lanes, Ln(e, t, r);
    }
    return Lc(
      e,
      t,
      n,
      a,
      r
    );
  }
  function Zv(e, t, n, a) {
    var r = a.children, c = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (c = c !== null ? c.baseLanes | n : n, e !== null) {
          for (a = t.child = e.child, r = 0; a !== null; )
            r = r | a.lanes | a.childLanes, a = a.sibling;
          a = r & ~c;
        } else a = 0, t.child = null;
        return Kv(
          e,
          t,
          c,
          n,
          a
        );
      }
      if ((n & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && Yi(
          t,
          c !== null ? c.cachePool : null
        ), c !== null ? Pg(t, c) : vc(), Jg(t);
      else
        return a = t.lanes = 536870912, Kv(
          e,
          t,
          c !== null ? c.baseLanes | n : n,
          n,
          a
        );
    } else
      c !== null ? (Yi(t, c.cachePool), Pg(t, c), gl(), t.memoizedState = null) : (e !== null && Yi(t, null), vc(), gl());
    return Ke(e, t, r, n), t.child;
  }
  function Bu(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Kv(e, t, n, a, r) {
    var c = oc();
    return c = c === null ? null : { parent: Ye._currentValue, pool: c }, t.memoizedState = {
      baseLanes: n,
      cachePool: c
    }, e !== null && Yi(t, null), vc(), Jg(t), e !== null && Fl(e, t, a, !0), t.childLanes = r, null;
  }
  function ir(e, t) {
    return t = rr(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Iv(e, t, n) {
    return Pl(t, e.child, null, n), e = ir(t, t.pendingProps), e.flags |= 2, Ot(t), t.memoizedState = null, e;
  }
  function H1(e, t, n) {
    var a = t.pendingProps, r = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (ve) {
        if (a.mode === "hidden")
          return e = ir(t, a), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, Bu(null, e);
        if (pc(t), (e = He) ? (e = bp(
          e,
          Gt
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: ll !== null ? { id: rn, overflow: on } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = Mg(e), n.return = t, t.child = n, Je = t, He = null)) : e = null, e === null) throw ul(t);
        return t.lanes = 536870912, null;
      }
      return ir(t, a);
    }
    var c = e.memoizedState;
    if (c !== null) {
      var d = c.dehydrated;
      if (pc(t), r)
        if (t.flags & 256)
          t.flags &= -257, t = Iv(
            e,
            t,
            n
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(o(558));
      else if (Xe || Fl(e, t, n, !1), r = (n & e.childLanes) !== 0, Xe || r) {
        if (fl.current === null) {
          if (a = je, a !== null && (d = Ud(a, n), d !== 0 && d !== c.retryLane))
            throw c.retryLane = d, Gl(e, d), bt(a, e, d), Vc;
          Tr();
        }
        t = Iv(
          e,
          t,
          n
        );
      } else
        e = c.treeContext, He = qt(d.nextSibling), Je = t, ve = !0, al = null, Gt = !1, e !== null && Ug(t, e), t = ir(t, a), t.flags |= 134221824;
      return t;
    }
    return e = Mn(e.child, {
      mode: a.mode,
      children: a.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function za(e, t) {
    var n = t.ref;
    if (n === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof n != "function" && typeof n != "object")
        throw Error(o(284));
      (e === null || e.ref !== n) && (t.flags |= 4194816);
    }
  }
  function Lc(e, t, n, a, r) {
    return Xl(t), n = Sc(
      e,
      t,
      n,
      a,
      void 0,
      r
    ), a = Ec(), e !== null && !Xe ? (bc(e, t, r), Ln(e, t, r)) : (ve && a && Li(t), t.flags |= 1, Ke(e, t, n, r), t.child);
  }
  function Pv(e, t, n, a, r, c) {
    return Xl(t), t.updateQueue = null, n = Wg(
      t,
      a,
      n,
      r
    ), kg(e), a = Ec(), e !== null && !Xe ? (bc(e, t, c), Ln(e, t, c)) : (ve && a && Li(t), t.flags |= 1, Ke(e, t, n, c), t.child);
  }
  function Jv(e, t, n, a, r) {
    if (Xl(t), t.stateNode === null) {
      var c = Ca, d = n.contextType;
      typeof d == "object" && d !== null && (c = nt(d)), c = new n(a, c), t.memoizedState = c.state !== null && c.state !== void 0 ? c.state : null, c.updater = Uc, t.stateNode = c, c._reactInternals = t, c = t.stateNode, c.props = a, c.state = t.memoizedState, c.refs = {}, sc(t), d = n.contextType, c.context = typeof d == "object" && d !== null ? nt(d) : Ca, c.state = t.memoizedState, d = n.getDerivedStateFromProps, typeof d == "function" && (jc(
        t,
        n,
        d,
        a
      ), c.state = t.memoizedState), typeof n.getDerivedStateFromProps == "function" || typeof c.getSnapshotBeforeUpdate == "function" || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (d = c.state, typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount(), d !== c.state && Uc.enqueueReplaceState(c, c.state, null), ju(t, a, c, r), zu(), c.state = t.memoizedState), typeof c.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (e === null) {
      c = t.stateNode;
      var m = t.memoizedProps, C = kl(n, m);
      c.props = C;
      var w = c.context, j = n.contextType;
      d = Ca, typeof j == "object" && j !== null && (d = nt(j));
      var B = n.getDerivedStateFromProps;
      j = typeof B == "function" || typeof c.getSnapshotBeforeUpdate == "function", m = t.pendingProps !== m, j || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (m || w !== d) && Vv(
        t,
        c,
        a,
        d
      ), ol = !1;
      var D = t.memoizedState;
      c.state = D, ju(t, a, c, r), zu(), w = t.memoizedState, m || D !== w || ol ? (typeof B == "function" && (jc(
        t,
        n,
        B,
        a
      ), w = t.memoizedState), (C = ol || Hv(
        t,
        n,
        C,
        a,
        D,
        w,
        d
      )) ? (j || typeof c.UNSAFE_componentWillMount != "function" && typeof c.componentWillMount != "function" || (typeof c.componentWillMount == "function" && c.componentWillMount(), typeof c.UNSAFE_componentWillMount == "function" && c.UNSAFE_componentWillMount()), typeof c.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof c.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = w), c.props = a, c.state = w, c.context = d, a = C) : (typeof c.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      c = t.stateNode, fc(e, t), d = t.memoizedProps, j = kl(n, d), c.props = j, B = t.pendingProps, D = c.context, w = n.contextType, C = Ca, typeof w == "object" && w !== null && (C = nt(w)), m = n.getDerivedStateFromProps, (w = typeof m == "function" || typeof c.getSnapshotBeforeUpdate == "function") || typeof c.UNSAFE_componentWillReceiveProps != "function" && typeof c.componentWillReceiveProps != "function" || (d !== B || D !== C) && Vv(
        t,
        c,
        a,
        C
      ), ol = !1, D = t.memoizedState, c.state = D, ju(t, a, c, r), zu();
      var z = t.memoizedState;
      d !== B || D !== z || ol || e !== null && e.dependencies !== null && $i(e.dependencies) ? (typeof m == "function" && (jc(
        t,
        n,
        m,
        a
      ), z = t.memoizedState), (j = ol || Hv(
        t,
        n,
        j,
        a,
        D,
        z,
        C
      ) || e !== null && e.dependencies !== null && $i(e.dependencies)) ? (w || typeof c.UNSAFE_componentWillUpdate != "function" && typeof c.componentWillUpdate != "function" || (typeof c.componentWillUpdate == "function" && c.componentWillUpdate(a, z, C), typeof c.UNSAFE_componentWillUpdate == "function" && c.UNSAFE_componentWillUpdate(
        a,
        z,
        C
      )), typeof c.componentDidUpdate == "function" && (t.flags |= 4), typeof c.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof c.componentDidUpdate != "function" || d === e.memoizedProps && D === e.memoizedState || (t.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || d === e.memoizedProps && D === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = z), c.props = a, c.state = z, c.context = C, a = j) : (typeof c.componentDidUpdate != "function" || d === e.memoizedProps && D === e.memoizedState || (t.flags |= 4), typeof c.getSnapshotBeforeUpdate != "function" || d === e.memoizedProps && D === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return c = a, za(e, t), a = (t.flags & 128) !== 0, c || a ? (c = t.stateNode, n = a && typeof n.getDerivedStateFromError != "function" ? null : c.render(), t.flags |= 1, e !== null && a ? (t.child = Pl(
      t,
      e.child,
      null,
      r
    ), t.child = Pl(
      t,
      null,
      n,
      r
    )) : Ke(e, t, n, r), t.memoizedState = c.state, e = t.child) : e = Ln(
      e,
      t,
      r
    ), e;
  }
  function kv(e, t, n, a) {
    return ql(), t.flags |= 256, Ke(e, t, n, a), t.child;
  }
  var Bc = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function Gc(e) {
    return { baseLanes: e, cachePool: $g() };
  }
  function $c(e, t, n) {
    return e = e !== null ? e.childLanes & ~n : 0, t && (e |= Nt), e;
  }
  function Wv(e, t, n) {
    var a = t.pendingProps, r = !1, c = (t.flags & 128) !== 0, d;
    if ((d = c) || (d = e !== null && e.memoizedState === null ? !1 : (at.current & 2) !== 0), d && (r = !0, t.flags &= -129), d = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (ve) {
        if (r ? dl(t) : gl(), (e = He) ? (e = bp(
          e,
          Gt
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: ll !== null ? { id: rn, overflow: on } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, n = Mg(e), n.return = t, t.child = n, Je = t, He = null)) : e = null, e === null) throw ul(t);
        return Gs(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return c = a.children, a = a.fallback, r ? (gl(), r = t.mode, c = rr(
        { mode: "hidden", children: c },
        r
      ), a = $l(
        a,
        r,
        n,
        null
      ), c.return = t, a.return = t, c.sibling = a, t.child = c, a = t.child, a.memoizedState = Gc(n), a.childLanes = $c(
        e,
        d,
        n
      ), t.memoizedState = Bc, Bu(null, a)) : (dl(t), qc(t, c));
    }
    var m = e.memoizedState;
    if (m !== null) {
      var C = m.dehydrated;
      if (C !== null)
        return V1(
          e,
          t,
          c,
          d,
          a,
          C,
          m,
          n
        );
    }
    return r ? (gl(), r = a.fallback, c = t.mode, m = e.child, C = m.sibling, a = Mn(m, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = m.subtreeFlags & 1206910976, C !== null ? r = Mn(C, r) : (r = $l(
      r,
      c,
      n,
      null
    ), r.flags |= 2), r.return = t, a.return = t, a.sibling = r, t.child = a, Bu(null, a), a = t.child, r = e.child.memoizedState, r === null ? r = Gc(n) : (c = r.cachePool, c !== null ? (m = Ye._currentValue, c = c.parent !== m ? { parent: m, pool: m } : c) : c = $g(), r = {
      baseLanes: r.baseLanes | n,
      cachePool: c
    }), a.memoizedState = r, a.childLanes = $c(
      e,
      d,
      n
    ), t.memoizedState = Bc, Bu(e.child, a)) : (dl(t), n = e.child, e = n.sibling, n = Mn(n, {
      mode: "visible",
      children: a.children
    }), n.return = t, n.sibling = null, e !== null && (d = t.deletions, d === null ? (t.deletions = [e], t.flags |= 16) : d.push(e)), t.child = n, t.memoizedState = null, n);
  }
  function qc(e, t) {
    return t = rr(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function rr(e, t) {
    return e = ht(22, e, null, t), e.lanes = 0, e;
  }
  function or(e, t, n) {
    return Pl(t, e.child, null, n), e = qc(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function V1(e, t, n, a, r, c, d, m) {
    if (n)
      return t.flags & 256 ? (dl(t), t.flags &= -257, or(
        e,
        t,
        m
      )) : t.memoizedState !== null ? (gl(), t.child = e.child, t.flags |= 128, null) : (gl(), c = r.fallback, d = t.mode, r = rr(
        { mode: "visible", children: r.children },
        d
      ), c = $l(
        c,
        d,
        m,
        null
      ), c.flags |= 2, r.return = t, c.return = t, r.sibling = c, t.child = r, Pl(t, e.child, null, m), r = t.child, r.memoizedState = Gc(m), r.childLanes = $c(
        e,
        a,
        m
      ), t.memoizedState = Bc, Bu(null, r));
    if (dl(t), Gs(c)) {
      if (a = c.nextSibling && c.nextSibling.dataset, a) var C = a.dgst;
      return a = C, a !== "" && (r = Error(o(419)), r.stack = "", r.digest = a, Du({ value: r, source: null, stack: null })), or(
        e,
        t,
        m
      );
    }
    if (Xe || Fl(e, t, m, !1), a = (m & e.childLanes) !== 0, Xe || a) {
      if (fl.current !== null)
        return or(
          e,
          t,
          m
        );
      if (a = je, a !== null && (r = Ud(
        a,
        m
      ), r !== 0 && r !== d.retryLane))
        throw d.retryLane = r, Gl(e, r), bt(a, e, r), Vc;
      return Bs(c) || Tr(), or(
        e,
        t,
        m
      );
    }
    return Bs(c) ? (t.flags |= 192, t.child = e.child, null) : (e = d.treeContext, He = qt(c.nextSibling), Je = t, ve = !0, al = null, Gt = !1, e !== null && Ug(t, e), t = qc(
      t,
      r.children
    ), t.flags |= 134221824, t);
  }
  function em(e, t, n) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), Gi(e.return, t, n);
  }
  function tm(e) {
    for (var t = null; e !== null; ) {
      var n = e.alternate;
      n !== null && Ii(n) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function cr(e, t, n, a, r, c) {
    var d = e.memoizedState;
    d === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: n,
      tailMode: r,
      treeForkCount: c
    } : (d.isBackwards = t, d.rendering = null, d.renderingStartTime = 0, d.last = a, d.tail = n, d.tailMode = r, d.treeForkCount = c);
  }
  function Yc(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var n = t.sibling;
      t.sibling = e.child, e.child = t, t = n;
    }
  }
  function Fc(e, t, n) {
    var a = t.pendingProps, r = a.revealOrder, c = a.tail;
    a = a.children;
    var d = at.current;
    if (t.flags & 128)
      return Uu(t, d), null;
    var m = (d & 2) !== 0;
    if (m ? (d = d & 1 | 2, t.flags |= 128) : d &= 1, Uu(t, d), r === "backwards" && e !== null ? (Yc(e), Ke(e, t, a, n), Yc(e)) : Ke(e, t, a, n), a = ve ? Tu : 0, !m && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && em(e, n, t);
        else if (e.tag === 19)
          em(e, n, t);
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
    switch (r) {
      case "backwards":
        n = tm(t.child), n === null ? (r = t.child, t.child = null) : (r = n.sibling, n.sibling = null, Yc(t)), cr(
          t,
          !0,
          r,
          null,
          c,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (n = null, r = t.child, t.child = null; r !== null; ) {
          if (e = r.alternate, e !== null && Ii(e) === null) {
            t.child = r;
            break;
          }
          e = r.sibling, r.sibling = n, n = r, r = e;
        }
        cr(
          t,
          !0,
          n,
          null,
          c,
          a
        );
        break;
      case "together":
        cr(
          t,
          !1,
          null,
          null,
          void 0,
          a
        );
        break;
      case "independent":
        t.memoizedState = null;
        break;
      default:
        n = tm(t.child), n === null ? (r = t.child, t.child = null) : (r = n.sibling, n.sibling = null), cr(
          t,
          !1,
          r,
          n,
          c,
          a
        );
    }
    return t.child;
  }
  function nm(e, t, n) {
    var a = t.pendingProps;
    return il(t, t.type, a.value), Ke(e, t, a.children, n), t.child;
  }
  function Ln(e, t, n) {
    if (e !== null && (t.dependencies = e.dependencies), hl |= t.lanes, (n & t.childLanes) === 0)
      if (e !== null) {
        if (Fl(
          e,
          t,
          n,
          !1
        ), (n & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(o(153));
    if (t.child !== null) {
      for (e = t.child, n = Mn(e, e.pendingProps), t.child = n, n.return = t; e.sibling !== null; )
        e = e.sibling, n = n.sibling = Mn(e, e.pendingProps), n.return = t;
      n.sibling = null;
    }
    return t.child;
  }
  function Xc(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && $i(e)));
  }
  function L1(e, t, n) {
    switch (t.tag) {
      case 3:
        vi(t, t.stateNode.containerInfo), il(t, Ye, e.memoizedState.cache), ql();
        break;
      case 27:
      case 5:
        yo(t);
        break;
      case 4:
        vi(t, t.stateNode.containerInfo);
        break;
      case 10:
        il(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, pc(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return dl(t), t.flags |= 128, null;
          a = Fl(
            e,
            t,
            n,
            !1
          );
          var r = t.child.childLanes;
          return a || (n & r) !== 0 ? Wv(e, t, n) : (dl(t), e = Ln(
            e,
            t,
            n
          ), e !== null ? e.sibling : null);
        }
        dl(t);
        break;
      case 19:
        if (t.flags & 128)
          return Fc(
            e,
            t,
            n
          );
        if (r = (e.flags & 128) !== 0, a = (n & t.childLanes) !== 0, a || (Fl(
          e,
          t,
          n,
          !1
        ), a = (n & t.childLanes) !== 0), r) {
          if (a)
            return Fc(
              e,
              t,
              n
            );
          t.flags |= 128;
        }
        if (r = t.memoizedState, r !== null && (r.rendering = null, r.tail = null, r.lastEffect = null), Uu(t, at.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, Zv(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        il(t, Ye, e.memoizedState.cache);
    }
    return Ln(e, t, n);
  }
  function lm(e, t, n) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        Xe = !0;
      else {
        if (!Xc(e, n) && (t.flags & 128) === 0)
          return Xe = !1, L1(
            e,
            t,
            n
          );
        Xe = (e.flags & 131072) !== 0;
      }
    else
      Xe = !1, ve && (t.flags & 1048576) !== 0 && jg(t, Tu, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (e = Kl(t.elementType), t.type = e, typeof e == "function")
            ko(e) ? (a = kl(e, a), t.tag = 1, t = Jv(
              null,
              t,
              e,
              a,
              n
            )) : (t.tag = 0, t = Lc(
              null,
              t,
              e,
              a,
              n
            ));
          else {
            if (e != null) {
              var r = e.$$typeof;
              if (r === F) {
                t.tag = 11, t = Fv(
                  null,
                  t,
                  e,
                  a,
                  n
                );
                break e;
              } else if (r === ze) {
                t.tag = 14, t = Xv(
                  null,
                  t,
                  e,
                  a,
                  n
                );
                break e;
              } else if (r === ue) {
                t.tag = 10, t.type = e, t = nm(
                  null,
                  t,
                  n
                );
                break e;
              }
            }
            throw t = _e(e) || e, Error(o(306, t, ""));
          }
        }
        return t;
      case 0:
        return Lc(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 1:
        return a = t.type, r = kl(
          a,
          t.pendingProps
        ), Jv(
          e,
          t,
          a,
          r,
          n
        );
      case 3:
        e: {
          if (vi(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(o(387));
          a = t.pendingProps;
          var c = t.memoizedState;
          r = c.element, fc(e, t), ju(t, a, null, n);
          var d = t.memoizedState;
          if (a = d.cache, il(t, Ye, a), a !== c.cache && uc(
            t,
            [Ye],
            n,
            !0
          ), zu(), a = d.element, c.isDehydrated)
            if (c = {
              element: a,
              isDehydrated: !1,
              cache: d.cache
            }, t.updateQueue.baseState = c, t.memoizedState = c, t.flags & 256) {
              t = kv(
                e,
                t,
                a,
                n
              );
              break e;
            } else if (a !== r) {
              r = Vt(
                Error(o(424)),
                t
              ), Du(r), t = kv(
                e,
                t,
                a,
                n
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
              for (He = qt(e.firstChild), Je = t, ve = !0, al = null, Gt = !0, n = Zg(
                t,
                null,
                a,
                n
              ), t.child = n; n; )
                n.flags = n.flags & -3 | 134221824, n = n.sibling;
            }
          else {
            if (ql(), a === r) {
              t = Ln(
                e,
                t,
                n
              );
              break e;
            }
            Ke(e, t, a, n);
          }
          t = t.child;
        }
        return t;
      case 26:
        return za(e, t), e === null ? (n = Op(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = n : ve || (t.stateNode = rp(
          t.type,
          t.pendingProps,
          kn.current,
          t
        )) : t.memoizedState = Op(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return yo(t), e === null && ve && (a = t.stateNode = xp(
          t.type,
          t.pendingProps,
          kn.current
        ), Je = t, Gt = !0, r = He, bl(t.type) ? ($s = r, He = qt(a.firstChild)) : He = r), Ke(
          e,
          t,
          t.pendingProps.children,
          n
        ), za(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && ve && ((r = a = He) && (a = ME(
          a,
          t.type,
          t.pendingProps,
          Gt
        ), a !== null ? (t.stateNode = a, Je = t, He = qt(a.firstChild), Gt = !1, r = !0) : r = !1), r || ul(t)), yo(t), r = t.type, c = t.pendingProps, d = e !== null ? e.memoizedProps : null, a = c.children, Ms(r, c) ? a = null : d !== null && Ms(r, d) && (t.flags |= 32), t.memoizedState !== null && (r = Sc(
          e,
          t,
          D1,
          null,
          null,
          n
        ), Ja._currentValue = r), za(e, t), Ke(e, t, a, n), t.child;
      case 6:
        return e === null && ve && ((e = n = He) && (n = zE(
          n,
          t.pendingProps,
          Gt
        ), n !== null ? (t.stateNode = n, Je = t, He = null, e = !0) : e = !1), e || ul(t)), null;
      case 13:
        return Wv(e, t, n);
      case 4:
        return vi(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, e === null ? t.child = Pl(
          t,
          null,
          a,
          n
        ) : Ke(e, t, a, n), t.child;
      case 11:
        return Fv(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 7:
        return a = t.pendingProps, za(e, t), Ke(e, t, a, n), t.child;
      case 8:
        return Ke(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 12:
        return Ke(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 10:
        return nm(e, t, n);
      case 9:
        return r = t.type._context, a = t.pendingProps.children, Xl(t), r = nt(r), a = a(r), t.flags |= 1, Ke(e, t, a, n), t.child;
      case 14:
        return Xv(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 15:
        return Qv(
          e,
          t,
          t.type,
          t.pendingProps,
          n
        );
      case 19:
        return Fc(e, t, n);
      case 31:
        return H1(e, t, n);
      case 22:
        return Zv(
          e,
          t,
          n,
          t.pendingProps
        );
      case 24:
        return Xl(t), a = nt(Ye), e === null ? (r = oc(), r === null && (r = je, c = ic(), r.pooledCache = c, c.refCount++, c !== null && (r.pooledCacheLanes |= n), r = c), t.memoizedState = { parent: a, cache: r }, sc(t), il(t, Ye, r)) : ((e.lanes & n) !== 0 && (fc(e, t), ju(t, null, null, n), zu()), r = e.memoizedState, c = t.memoizedState, r.parent !== a ? (r = { parent: a, cache: a }, t.memoizedState = r, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = r), il(t, Ye, a)) : (a = c.cache, il(t, Ye, a), a !== r.cache && uc(
          t,
          [Ye],
          n,
          !0
        ))), Ke(
          e,
          t,
          t.pendingProps.children,
          n
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : ve && Li(t), e !== null && e.memoizedProps.name !== a.name ? t.flags |= 4194816 : za(e, t), Ke(e, t, a.children, n), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(o(156, t.tag));
  }
  function Bn(e) {
    e.flags |= 4;
  }
  function Qc(e, t, n, a, r) {
    var c;
    if ((c = (e.mode & 32) !== 0) && (c = n === null ? Mp(t, a) : Mp(t, a) && (a.src !== n.src || a.srcSet !== n.srcSet)), c) {
      if (e.flags |= 16777216, (r & 335544128) === r)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Lm()) e.flags |= 8192;
        else
          throw Il = Xi, cc;
    } else e.flags &= -16777217;
  }
  function am(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !zp(t))
      if (Lm()) e.flags |= 8192;
      else
        throw Il = Xi, cc;
  }
  function sr(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? Md() : 536870912, e.lanes |= t, La |= t);
  }
  function Gu(e, t) {
    if (!ve)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var n = e.tail, a = null; n !== null; )
            n.alternate !== null && (a = n), n = n.sibling;
          a === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (t = e.tail, n = null; t !== null; )
            t.alternate !== null && (n = t), t = t.sibling;
          n === null ? e.tail = null : n.sibling = null;
      }
  }
  function Ve(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, n = 0, a = 0;
    if (t)
      for (var r = e.child; r !== null; )
        n |= r.lanes | r.childLanes, a |= r.subtreeFlags & 1206910976, a |= r.flags & 1206910976, r.return = e, r = r.sibling;
    else
      for (r = e.child; r !== null; )
        n |= r.lanes | r.childLanes, a |= r.subtreeFlags, a |= r.flags, r.return = e, r = r.sibling;
    return e.subtreeFlags |= a, e.childLanes = n, t;
  }
  function B1(e, t, n) {
    var a = t.pendingProps;
    switch (tc(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return Ve(t), null;
      case 1:
        return Ve(t), null;
      case 3:
        return n = t.stateNode, a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), Un(Ye), sa(), n.pendingContext && (n.context = n.pendingContext, n.pendingContext = null), (e === null || e.child === null) && (Ta(t) ? Bn(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, lc())), Ve(t), null;
      case 26:
        var r = t.type, c = t.memoizedState;
        return e === null ? (Bn(t), c !== null ? (Ve(t), am(t, c)) : (Ve(t), Qc(
          t,
          r,
          null,
          a,
          n
        ))) : c ? c !== e.memoizedState ? (Bn(t), Ve(t), am(t, c)) : (Ve(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== a && Bn(t), Ve(t), Qc(
          t,
          r,
          e,
          a,
          n
        )), null;
      case 27:
        if (mi(t), n = kn.current, r = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Bn(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(o(166));
            return Ve(t), t.subtreeFlags &= -33554433, null;
          }
          e = an.current, Ta(t) ? Hg(t) : (e = xp(r, a, n), t.stateNode = e, Bn(t));
        }
        return Ve(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (mi(t), r = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && Bn(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(o(166));
            return Ve(t), t.subtreeFlags &= -33554433, null;
          }
          if (c = an.current, Ta(t))
            Hg(t);
          else {
            var d = Ju(
              kn.current
            );
            switch (c) {
              case 1:
                c = d.createElementNS(
                  "http://www.w3.org/2000/svg",
                  r
                );
                break;
              case 2:
                c = d.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  r
                );
                break;
              default:
                switch (r) {
                  case "svg":
                    c = d.createElementNS(
                      "http://www.w3.org/2000/svg",
                      r
                    );
                    break;
                  case "math":
                    c = d.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      r
                    );
                    break;
                  case "script":
                    c = d.createElement("div"), c.innerHTML = "<script><\/script>", c = c.removeChild(
                      c.firstChild
                    );
                    break;
                  case "select":
                    c = typeof a.is == "string" ? d.createElement("select", {
                      is: a.is
                    }) : d.createElement("select"), a.multiple ? c.multiple = !0 : a.size && (c.size = a.size);
                    break;
                  default:
                    c = typeof a.is == "string" ? d.createElement(r, { is: a.is }) : d.createElement(r);
                }
            }
            c[tt] = t, c[pt] = a;
            e: for (d = t.child; d !== null; ) {
              if (d.tag === 5 || d.tag === 6)
                c.appendChild(d.stateNode);
              else if (d.tag !== 4 && d.tag !== 27 && d.child !== null) {
                d.child.return = d, d = d.child;
                continue;
              }
              if (d === t) break e;
              for (; d.sibling === null; ) {
                if (d.return === null || d.return === t)
                  break e;
                d = d.return;
              }
              d.sibling.return = d.return, d = d.sibling;
            }
            t.stateNode = c;
            e: switch (it(c, r, a), r) {
              case "button":
              case "input":
              case "select":
              case "textarea":
                a = !!a.autoFocus;
                break e;
              case "img":
                a = !0;
                break e;
              default:
                a = !1;
            }
            a && Bn(t);
          }
        }
        return Ve(t), t.subtreeFlags &= -33554433, Qc(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          n
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== a && Bn(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(o(166));
          if (e = kn.current, Ta(t)) {
            if (e = t.stateNode, n = t.memoizedProps, a = null, r = Je, r !== null)
              switch (r.tag) {
                case 27:
                case 5:
                  a = r.memoizedProps;
              }
            e[tt] = t, e = !!(e.nodeValue === n || a !== null && a.suppressHydrationWarning === !0 || lp(e.nodeValue, n)), e || ul(t, !0);
          } else
            e = Ju(e).createTextNode(
              a
            ), e[tt] = t, t.stateNode = e;
        }
        return Ve(t), null;
      case 31:
        if (n = t.memoizedState, e === null || e.memoizedState !== null) {
          if (a = Ta(t), n !== null) {
            if (e === null) {
              if (!a) throw Error(o(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(o(557));
              e[tt] = t;
            } else
              ql(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ve(t), e = !1;
          } else
            n = lc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = n), e = !0;
          if (!e)
            return t.flags & 256 ? (Ot(t), t) : (Ot(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(o(558));
        }
        return Ve(t), null;
      case 13:
        if (a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (r = Ta(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!r) throw Error(o(318));
              if (r = t.memoizedState, r = r !== null ? r.dehydrated : null, !r) throw Error(o(317));
              r[tt] = t;
            } else
              ql(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            Ve(t), r = !1;
          } else
            r = lc(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = r), r = !0;
          if (!r)
            return t.flags & 256 ? (Ot(t), t) : (Ot(t), null);
        }
        return Ot(t), (t.flags & 128) !== 0 ? (t.lanes = n, t) : (n = a !== null, e = e !== null && e.memoizedState !== null, n && (a = t.child, r = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (r = a.alternate.memoizedState.cachePool.pool), c = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (c = a.memoizedState.cachePool.pool), c !== r && (a.flags |= 2048)), n !== e && n && (t.child.flags |= 8192), sr(t, t.updateQueue), Ve(t), null);
      case 4:
        return sa(), e === null && Ds(t.stateNode.containerInfo), t.flags |= 67108864, Ve(t), null;
      case 10:
        return Un(t.type), Ve(t), null;
      case 19:
        if (hc(t), a = t.memoizedState, a === null) return Ve(t), null;
        if (r = (t.flags & 128) !== 0, c = a.rendering, c === null)
          if (r) Gu(a, !1);
          else {
            if ($e !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (c = Ii(e), c !== null) {
                  for (t.flags |= 128, Gu(a, !1), e = c.updateQueue, t.updateQueue = e, sr(t, e), t.subtreeFlags = 0, e = n, n = t.child; n !== null; )
                    Ng(n, e), n = n.sibling;
                  return Uu(
                    t,
                    at.current & 1 | 2
                  ), ve && zn(t, a.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            a.tail !== null && Ct() > _r && (t.flags |= 128, r = !0, Gu(a, !1), t.lanes = 4194304);
          }
        else {
          if (!r)
            if (e = Ii(c), e !== null) {
              if (t.flags |= 128, r = !0, e = e.updateQueue, t.updateQueue = e, sr(t, e), Gu(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !c.alternate && !ve)
                return Ve(t), null;
            } else
              2 * Ct() - a.renderingStartTime > _r && n !== 536870912 && (t.flags |= 128, r = !0, Gu(a, !1), t.lanes = 4194304);
          a.isBackwards ? (c.sibling = t.child, t.child = c) : (e = a.last, e !== null ? e.sibling = c : t.child = c, a.last = c);
        }
        if (a.tail !== null) {
          e = a.tail;
          e: {
            for (n = e; n !== null; ) {
              if (n.alternate !== null) {
                n = !1;
                break e;
              }
              n = n.sibling;
            }
            n = !0;
          }
          return a.rendering = e, a.tail = e.sibling, a.renderingStartTime = Ct(), e.sibling = null, c = at.current, c = r ? c & 1 | 2 : c & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !n || ve ? Uu(t, c) : (n = c, Ue(lt, t), Ue(at, n), ot === null && (ot = t)), ve && zn(t, a.treeForkCount), e;
        }
        return Ve(t), null;
      case 22:
      case 23:
        return Ot(t), mc(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (n & 536870912) !== 0 && (t.flags & 128) === 0 && (Ve(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : Ve(t), n = t.updateQueue, n !== null && sr(t, n.retryQueue), n = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== n && (t.flags |= 2048), e !== null && et(Zl), null;
      case 24:
        return n = null, e !== null && (n = e.memoizedState.cache), t.memoizedState.cache !== n && (t.flags |= 2048), Un(Ye), Ve(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, Ve(t), null;
    }
    throw Error(o(156, t.tag));
  }
  function G1(e, t) {
    switch (tc(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return Un(Ye), sa(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return mi(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (Ot(t), t.alternate === null)
            throw Error(o(340));
          ql();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (Ot(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(o(340));
          ql();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return hc(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return sa(), null;
      case 10:
        return Un(t.type), null;
      case 22:
      case 23:
        return Ot(t), mc(), e !== null && et(Zl), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return Un(Ye), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function um(e, t) {
    switch (tc(t), t.tag) {
      case 3:
        Un(Ye), sa();
        break;
      case 26:
      case 27:
      case 5:
        mi(t);
        break;
      case 4:
        sa();
        break;
      case 31:
        t.memoizedState !== null && Ot(t);
        break;
      case 13:
        Ot(t);
        break;
      case 19:
        hc(t);
        break;
      case 10:
        Un(t.type);
        break;
      case 22:
      case 23:
        Ot(t), mc(), e !== null && et(Zl);
        break;
      case 24:
        Un(Ye);
    }
  }
  function $u(e, t) {
    try {
      var n = t.updateQueue, a = n !== null ? n.lastEffect : null;
      if (a !== null) {
        var r = a.next;
        n = r;
        do {
          if ((n.tag & e) === e) {
            a = void 0;
            var c = n.create, d = n.inst;
            a = c(), d.destroy = a;
          }
          n = n.next;
        } while (n !== r);
      }
    } catch (m) {
      Ae(t, t.return, m);
    }
  }
  function vl(e, t, n) {
    try {
      var a = t.updateQueue, r = a !== null ? a.lastEffect : null;
      if (r !== null) {
        var c = r.next;
        a = c;
        do {
          if ((a.tag & e) === e) {
            var d = a.inst, m = d.destroy;
            if (m !== void 0) {
              d.destroy = void 0, r = t;
              var C = n, w = m;
              try {
                w();
              } catch (j) {
                Ae(
                  r,
                  C,
                  j
                );
              }
            }
          }
          a = a.next;
        } while (a !== c);
      }
    } catch (j) {
      Ae(t, t.return, j);
    }
  }
  function im(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var n = e.stateNode;
      try {
        Ig(t, n);
      } catch (a) {
        Ae(e, e.return, a);
      }
    }
  }
  function rm(e, t, n) {
    n.props = kl(
      e.type,
      e.memoizedProps
    ), n.state = e.memoizedState;
    try {
      n.componentWillUnmount();
    } catch (a) {
      Ae(e, t, a);
    }
  }
  function cn(e, t) {
    try {
      var n = e.ref;
      if (n !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var a = e.stateNode;
            break;
          case 30:
            var r = e.stateNode, c = wn(e.memoizedProps, r);
            (r.ref === null || r.ref.name !== c) && (r.ref = vp(c)), a = r.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var d = new zt(e);
              h(
                e.child,
                !1,
                wE,
                d,
                void 0,
                void 0
              ), e.stateNode = d;
            }
            a = e.stateNode;
            break;
          default:
            a = e.stateNode;
        }
        typeof n == "function" ? e.refCleanup = n(a) : n.current = a;
      }
    } catch (m) {
      Ae(e, t, m);
    }
  }
  function ut(e, t) {
    var n = e.ref, a = e.refCleanup;
    if (n !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (r) {
          Ae(e, t, r);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof n == "function")
        try {
          n(null);
        } catch (r) {
          Ae(e, t, r);
        }
      else n.current = null;
  }
  function fr(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var n = 0; n < t.length; n++)
        Ep(
          e.stateNode,
          t[n]
        );
  }
  function om(e) {
    for (var t = e.return; t !== null && (Kc(t) && Ep(e.stateNode, t.stateNode), !Zc(t)); )
      t = t.return;
  }
  function qu(e) {
    for (var t = e.return; t !== null && (Kc(t) && NE(e.stateNode, t.stateNode), !Zc(t)); )
      t = t.return;
  }
  function Zc(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function Kc(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function Ic(e) {
    var t = e.type, n = e.memoizedProps, a = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          n.autoFocus && a.focus();
          break e;
        case "img":
          n.src ? a.src = n.src : n.srcSet && (a.srcset = n.srcSet);
      }
    } catch (r) {
      Ae(e, e.return, r);
    }
  }
  function Pc(e, t, n) {
    try {
      var a = e.stateNode;
      dE(a, e.type, n, t), a[pt] = t;
    } catch (r) {
      Ae(e, e.return, r);
    }
  }
  function cm(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && bl(e.type) || e.tag === 4;
  }
  function Jc(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || cm(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && bl(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function kc(e, t, n, a) {
    var r = e.tag;
    if (r === 5 || r === 6)
      r = e.stateNode, t ? (n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n).insertBefore(r, t) : (t = n.nodeType === 9 ? n.body : n.nodeName === "HTML" ? n.ownerDocument.body : n, t.appendChild(r), n = n._reactRootContainer, n != null || t.onclick !== null || (t.onclick = un)), fr(e, a), Ce = !0;
    else if (r !== 4 && (r === 27 && (fr(e, a), a = null, bl(e.type) && (n = e.stateNode, t = null)), e = e.child, e !== null))
      for (kc(
        e,
        t,
        n,
        a
      ), e = e.sibling; e !== null; )
        kc(
          e,
          t,
          n,
          a
        ), e = e.sibling;
  }
  function dr(e, t, n, a) {
    var r = e.tag;
    if (r === 5 || r === 6)
      r = e.stateNode, t ? n.insertBefore(r, t) : n.appendChild(r), fr(e, a), Ce = !0;
    else if (r !== 4 && (r === 27 && (fr(e, a), a = null, bl(e.type) && (n = e.stateNode)), e = e.child, e !== null))
      for (dr(
        e,
        t,
        n,
        a
      ), e = e.sibling; e !== null; )
        dr(
          e,
          t,
          n,
          a
        ), e = e.sibling;
  }
  function sm(e) {
    var t = e.stateNode, n = e.memoizedProps;
    try {
      for (var a = e.type, r = t.attributes; r.length; )
        t.removeAttributeNode(r[0]);
      it(t, a, n), t[tt] = e, t[pt] = n;
    } catch (c) {
      Ae(e, e.return, c);
    }
  }
  var gr = !1, At = null;
  function fm(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (gr = !0);
  }
  var sn = null;
  function dm() {
    var e = sn;
    return sn = null, e;
  }
  var yt = 0;
  function ja(e, t, n, a, r) {
    return yt = 0, gm(
      e.child,
      t,
      n,
      a,
      r
    );
  }
  function gm(e, t, n, a, r) {
    for (var c = !1; e !== null; ) {
      if (e.tag === 5) {
        var d = e.stateNode;
        if (a !== null) {
          var m = Us(d);
          a.push(m), m.view && (c = !0);
        } else
          c || Us(d).view && (c = !0);
        gr = !0, dp(
          d,
          yt === 0 ? t : t + "_" + yt,
          n
        ), yt++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && r || gm(
        e.child,
        t,
        n,
        a,
        r
      ) && (c = !0));
      e = e.sibling;
    }
    return c;
  }
  function fn(e, t) {
    for (; e !== null; )
      e.tag === 5 ? gp(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || fn(
        e.child,
        t
      )), e = e.sibling;
  }
  function vr(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (vr(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(o(544));
          var n = t.name;
          t = Nn(t.default, t.share), t !== "none" && (ja(
            e,
            n,
            t,
            null,
            !1
          ) || fn(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function Wc(e, t) {
    if (e.tag === 30) {
      var n = e.stateNode, a = e.memoizedProps, r = wn(a, n), c = Nn(
        a.default,
        n.paired ? a.share : a.enter
      );
      c !== "none" ? ja(e, r, c, null, !1) ? (vr(e), n.paired || t || qa(e, a.onEnter)) : fn(e.child, !1) : vr(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Wc(e, t), e = e.sibling;
    else vr(e);
  }
  function es(e) {
    if (At !== null && At.size !== 0) {
      var t = At;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var n = e.memoizedProps, a = n.name;
              if (a != null && a !== "auto") {
                var r = t.get(a);
                if (r !== void 0) {
                  var c = Nn(
                    n.default,
                    n.share
                  );
                  if (c !== "none" && (ja(
                    e,
                    a,
                    c,
                    null,
                    !1
                  ) ? (c = e.stateNode, r.paired = c, c.paired = r, qa(e, n.onShare)) : fn(e.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            es(e);
          }
          e = e.sibling;
        }
    }
  }
  function ts(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, n = wn(t, e.stateNode), a = At !== null ? At.get(n) : void 0, r = Nn(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      r !== "none" && (ja(e, n, r, null, !1) ? a !== void 0 ? (r = e.stateNode, a.paired = r, r.paired = a, At.delete(n), qa(e, t.onShare)) : qa(e, t.onExit) : fn(e.child, !1)), At !== null && es(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        ts(e), e = e.sibling;
    else
      At !== null && es(e);
  }
  function vm(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, n = wn(t, e.stateNode);
        t = Nn(t.default, t.update), e.flags &= -5, t !== "none" && ja(
          e,
          n,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && vm(e);
      e = e.sibling;
    }
  }
  function ns(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, fn(e.child, !1));
          }
          ns(e);
        }
        e = e.sibling;
      }
  }
  function mr(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, fn(e.child, !1), ns(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        mr(e), e = e.sibling;
    else ns(e);
  }
  function mm(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? fn(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && mm(e), e = e.sibling;
  }
  function ls(e, t, n, a, r, c, d) {
    for (var m = !1; t !== null; ) {
      if (t.tag === 5) {
        var C = t.stateNode;
        if (c !== null && yt < c.length) {
          var w = c[yt], j = Us(C);
          (w.view || j.view) && (m = !0);
          var B;
          if (B = (e.flags & 4) === 0)
            if (j.clip) B = !0;
            else {
              B = w.rect;
              var D = j.rect;
              B = B.y !== D.y || B.x !== D.x || B.height !== D.height || B.width !== D.width;
            }
          B && (e.flags |= 4), j.abs ? j = !w.abs : (w = w.rect, j = j.rect, j = w.height !== j.height || w.width !== j.width), j && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && dp(
          C,
          yt === 0 ? n : n + "_" + yt,
          r
        ), m && (e.flags & 4) !== 0 || (sn === null && (sn = []), sn.push(
          C,
          yt === 0 ? a : a + "_" + yt,
          t.memoizedProps
        )), yt++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && d ? e.flags |= t.flags & 32 : ls(
        e,
        t.child,
        n,
        a,
        r,
        c,
        d
      ) && (m = !0));
      t = t.sibling;
    }
    return m;
  }
  function pm(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var n = e.memoizedProps, a = e.stateNode, r = wn(n, a), c = Nn(n.default, n.update), d;
        d = e.memoizedState, e.memoizedState = null, a = e;
        var m = e.child;
        yt = 0, r = ls(
          a,
          m,
          r,
          r,
          c,
          d,
          !1
        ), (e.flags & 4) !== 0 && r && qa(e, n.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && pm(e);
      e = e.sibling;
    }
  }
  var ke = !1, De = !1, dn = !1, as = !1, hm = typeof WeakSet == "function" ? WeakSet : Set, We = null, gn = !1, Yu = !1, pr = !1, us = !1;
  function $1(e, t, n) {
    if (e = e.containerInfo, ws = ka, e = bg(e), Xo(e)) {
      if ("selectionStart" in e)
        var a = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          a = (a = e.ownerDocument) && a.defaultView || window;
          var r = a.getSelection && a.getSelection();
          if (r && r.rangeCount !== 0) {
            a = r.anchorNode;
            var c = r.anchorOffset, d = r.focusNode;
            r = r.focusOffset;
            try {
              a.nodeType, d.nodeType;
            } catch {
              a = null;
              break e;
            }
            var m = 0, C = -1, w = -1, j = 0, B = 0, D = e, z = null;
            t: for (; ; ) {
              for (var Q; D !== a || c !== 0 && D.nodeType !== 3 || (C = m + c), D !== d || r !== 0 && D.nodeType !== 3 || (w = m + r), D.nodeType === 3 && (m += D.nodeValue.length), (Q = D.firstChild) !== null; )
                z = D, D = Q;
              for (; ; ) {
                if (D === e) break t;
                if (z === a && ++j === c && (C = m), z === d && ++B === r && (w = m), (Q = D.nextSibling) !== null) break;
                D = z, z = D.parentNode;
              }
              D = Q;
            }
            a = C === -1 || w === -1 ? null : { start: C, end: w };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (Ns = { focusedElem: e, selectionRange: a }, ka = !1, n = (n & 335544064) === n, We = t, t = n ? 9270 : 1024; We !== null; ) {
      if (e = We, n && (a = e.deletions, a !== null))
        for (c = 0; c < a.length; c++)
          n && ts(a[c]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        n && fm(e), hr(n);
      else {
        if (e.tag === 22) {
          if (a = e.alternate, e.memoizedState !== null) {
            a !== null && a.memoizedState === null && n && ts(a), hr(n);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            n && fm(e), hr(n);
            continue;
          }
        }
        a = e.child, (e.subtreeFlags & t) !== 0 && a !== null ? (a.return = e, We = a) : (n && vm(e), hr(n));
      }
    }
    At = null;
  }
  function hr(e) {
    for (; We !== null; ) {
      var t = We, n = e, a = t.alternate, r = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((r & 1024) !== 0 && a !== null) {
            n = void 0, r = a.memoizedProps, a = a.memoizedState;
            var c = t.stateNode;
            try {
              var d = kl(
                t.type,
                r
              );
              n = c.getSnapshotBeforeUpdate(
                d,
                a
              ), c.__reactInternalSnapshotBeforeUpdate = n;
            } catch (m) {
              Ae(t, t.return, m);
            }
          }
          break;
        case 3:
          if ((r & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, n = a.nodeType, n === 9)
              Ls(a);
            else if (n === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Ls(a);
                  break;
                default:
                  a.textContent = "";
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
          n && a !== null && (n = wn(
            a.memoizedProps,
            a.stateNode
          ), r = t.memoizedProps, r = Nn(r.default, r.update), r !== "none" && ja(
            a,
            n,
            r,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((r & 1024) !== 0) throw Error(o(163));
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, We = a;
        break;
      }
      We = t.return;
    }
  }
  function ym(e, t, n) {
    var a = n.flags;
    switch (n.tag) {
      case 0:
      case 11:
      case 15:
        vn(e, n), a & 4 && $u(5, n);
        break;
      case 1:
        if (vn(e, n), a & 4)
          if (e = n.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (d) {
              Ae(n, n.return, d);
            }
          else {
            var r = kl(
              n.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                r,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (d) {
              Ae(
                n,
                n.return,
                d
              );
            }
          }
        a & 64 && im(n), a & 512 && cn(n, n.return);
        break;
      case 3:
        if (vn(e, n), a & 64 && (e = n.updateQueue, e !== null)) {
          if (t = null, n.child !== null)
            switch (n.child.tag) {
              case 27:
              case 5:
                t = n.child.stateNode;
                break;
              case 1:
                t = n.child.stateNode;
            }
          try {
            Ig(e, t);
          } catch (d) {
            Ae(n, n.return, d);
          }
        }
        break;
      case 27:
        t === null && a & 4 && sm(n);
      case 26:
      case 5:
        vn(e, n), t === null && a & 4 && Ic(n), a & 512 && cn(n, n.return);
        break;
      case 12:
        vn(e, n);
        break;
      case 31:
        vn(e, n), a & 4 && _m(e, n);
        break;
      case 13:
        vn(e, n), a & 4 && Cm(e, n), a & 64 && (e = n.memoizedState, e !== null && (e = e.dehydrated, e !== null && (n = W1.bind(
          null,
          n
        ), jE(e, n))));
        break;
      case 22:
        if (a = n.memoizedState !== null || ke, !a) {
          var c = t !== null && t.memoizedState !== null || De;
          t = ke, r = De, ke = a, (De = c) && !r ? (a = 2, (n.subtreeFlags & 8772) !== 0 && (a |= 1), It(
            e,
            n,
            a
          )) : vn(e, n), ke = t, De = r;
        }
        break;
      case 30:
        vn(e, n), a & 512 && cn(n, n.return);
        break;
      case 7:
        a & 512 && cn(n, n.return);
      default:
        vn(e, n);
    }
  }
  function is(e, t) {
    for (e = e.child; e !== null; )
      Sm(e, t), e = e.sibling;
  }
  function Sm(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var n = e.stateNode;
          if (t) {
            var a = n.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var r = e.stateNode, c = e.memoizedProps.style, d = c != null && c.hasOwnProperty("display") ? c.display : null;
            r.style.display = d == null || typeof d == "boolean" ? "" : ("" + d).trim();
          }
        } catch (C) {
          Ae(e, e.return, C);
        }
        rs(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, Ce = !0;
        } catch (C) {
          Ae(e, e.return, C);
        }
        break;
      case 18:
        try {
          var m = e.stateNode;
          t ? fp(m, !0) : fp(e.stateNode, !1);
        } catch (C) {
          Ae(e, e.return, C);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && is(e, t);
        break;
      default:
        is(e, t);
    }
  }
  function rs(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var n = e, a = t;
          switch (n.tag) {
            case 4:
              Sm(n, a);
              break e;
            case 22:
              n.memoizedState === null && rs(n, a);
              break e;
            default:
              rs(n, a);
          }
        }
        e = e.sibling;
      }
  }
  function Em(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, Em(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && _i(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Le = null, St = !1;
  function Zt(e, t, n) {
    for (n = n.child; n !== null; )
      bm(e, t, n), n = n.sibling;
  }
  function bm(e, t, n) {
    if (xt && typeof xt.onCommitFiberUnmount == "function")
      try {
        xt.onCommitFiberUnmount(du, n);
      } catch {
      }
    switch (n.tag) {
      case 26:
        De || ut(n, t), Zt(
          e,
          t,
          n
        ), n.memoizedState ? n.memoizedState.count-- : n.stateNode && !De && (n = n.stateNode, n.parentNode.removeChild(n));
        break;
      case 27:
        De || ut(n, t), qu(n);
        var a = Le, r = St;
        bl(n.type) && (Le = n.stateNode, St = !1), Zt(
          e,
          t,
          n
        ), Rp(
          n.stateNode,
          n.type,
          n.memoizedProps
        ), Le = a, St = r;
        break;
      case 5:
        De || ut(n, t), qu(n);
      case 6:
        if (n.tag === 6 && qu(n), a = Le, r = St, Le = null, Zt(
          e,
          t,
          n
        ), Le = a, St = r, Le !== null)
          if (St)
            try {
              (Le.nodeType === 9 ? Le.body : Le.nodeName === "HTML" ? Le.ownerDocument.body : Le).removeChild(n.stateNode), Ce = !0;
            } catch (c) {
              Ae(
                n,
                t,
                c
              );
            }
          else
            try {
              Le.removeChild(n.stateNode), Ce = !0;
            } catch (c) {
              Ae(
                n,
                t,
                c
              );
            }
        break;
      case 18:
        Le !== null && (St ? (e = Le, sp(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          n.stateNode
        ), Wa(e)) : sp(Le, n.stateNode));
        break;
      case 4:
        a = Le, r = St, Le = n.stateNode.containerInfo, St = !0, Zt(
          e,
          t,
          n
        ), Le = a, St = r;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        vl(2, n, t), De || vl(4, n, t), Zt(
          e,
          t,
          n
        );
        break;
      case 1:
        De || (ut(n, t), a = n.stateNode, typeof a.componentWillUnmount == "function" && rm(
          n,
          t,
          a
        )), Zt(
          e,
          t,
          n
        );
        break;
      case 21:
        Zt(
          e,
          t,
          n
        );
        break;
      case 22:
        De = (a = De) || n.memoizedState !== null, Zt(
          e,
          t,
          n
        ), De = a;
        break;
      case 30:
        ut(n, t), Zt(
          e,
          t,
          n
        );
        break;
      case 7:
        De || ut(n, t), Zt(
          e,
          t,
          n
        );
        break;
      default:
        Zt(
          e,
          t,
          n
        );
    }
  }
  function _m(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Wa(e);
      } catch (n) {
        Ae(t, t.return, n);
      }
    }
  }
  function Cm(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Wa(e);
      } catch (n) {
        Ae(t, t.return, n);
      }
  }
  function q1(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new hm()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new hm()), t;
      default:
        throw Error(o(435, e.tag));
    }
  }
  function yr(e, t) {
    var n = q1(e);
    t.forEach(function(a) {
      if (!n.has(a)) {
        n.add(a);
        var r = eE.bind(null, e, a);
        a.then(r, r);
      }
    });
  }
  function gt(e, t, n) {
    var a = t.deletions;
    if (a !== null)
      for (var r = 0; r < a.length; r++) {
        var c = a[r], d = e, m = t, C = m;
        e: for (; C !== null; ) {
          switch (C.tag) {
            case 27:
              if (bl(C.type)) {
                Le = C.stateNode, St = !1;
                break e;
              }
              break;
            case 5:
              Le = C.stateNode, St = !1;
              break e;
            case 3:
            case 4:
              Le = C.stateNode.containerInfo, St = !0;
              break e;
          }
          C = C.return;
        }
        if (Le === null) throw Error(o(160));
        bm(d, m, c), Le = null, St = !1, d = c.alternate, d !== null && (d.return = null), c.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        xm(t, e, n), t = t.sibling;
  }
  var Kt = null;
  function xm(e, t, n) {
    var a = e.alternate, r = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (r & 4 && (a = e.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var c = 0; c < a.length; c++) {
            var d = a[c];
            d.ref.impl = d.nextImpl;
          }
        gt(t, e, n), vt(e), r & 4 && (vl(3, e, e.return), $u(3, e), vl(5, e, e.return));
        break;
      case 1:
        gt(t, e, n), vt(e), r & 512 && (De || a === null || ut(a, a.return)), r & 64 && ke && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (n = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = n === null ? t : n.concat(t))));
        break;
      case 26:
        if (c = Kt, gt(t, e, n), vt(e), r & 512 && (De || a === null || ut(a, a.return)), r & 4)
          if (r = a !== null ? a.memoizedState : null, n = e.memoizedState, a === null)
            if (n === null)
              if (e.stateNode === null)
                if (ke)
                  e.stateNode = rp(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, n = e.memoizedProps, r = c.ownerDocument || c;
                    t: switch (t) {
                      case "title":
                        a = r.getElementsByTagName("title")[0], (!a || a[mu] || a[tt] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = r.createElement(t), r.head.insertBefore(
                          a,
                          r.querySelector("head > title")
                        )), it(a, t, n), a[tt] = e, Pe(a), t = a;
                        break e;
                      case "link":
                        if (c = Np(
                          "link",
                          "href",
                          r
                        ).get(t + (n.href || ""))) {
                          for (d = 0; d < c.length; d++)
                            if (a = c[d], a.getAttribute("href") === (n.href == null || n.href === "" ? null : n.href) && a.getAttribute("rel") === (n.rel == null ? null : n.rel) && a.getAttribute("title") === (n.title == null ? null : n.title) && a.getAttribute("crossorigin") === (n.crossOrigin == null ? null : n.crossOrigin)) {
                              c.splice(d, 1);
                              break t;
                            }
                        }
                        a = r.createElement(t), it(a, t, n), r.head.appendChild(a);
                        break;
                      case "meta":
                        if (c = Np(
                          "meta",
                          "content",
                          r
                        ).get(t + (n.content || ""))) {
                          for (d = 0; d < c.length; d++)
                            if (a = c[d], a.getAttribute("content") === (n.content == null ? null : "" + n.content) && a.getAttribute("name") === (n.name == null ? null : n.name) && a.getAttribute("property") === (n.property == null ? null : n.property) && a.getAttribute("http-equiv") === (n.httpEquiv == null ? null : n.httpEquiv) && a.getAttribute("charset") === (n.charSet == null ? null : n.charSet)) {
                              c.splice(d, 1);
                              break t;
                            }
                        }
                        a = r.createElement(t), it(a, t, n), r.head.appendChild(a);
                        break;
                      default:
                        throw Error(o(468, t));
                    }
                    a[tt] = e, Pe(a), t = a;
                  }
                  e.stateNode = t;
                }
              else
                ke || Xs(c, e.type, e.stateNode);
            else
              e.stateNode = wp(
                c,
                n,
                e.memoizedProps
              );
          else
            r !== n ? (r === null ? (t = a.stateNode, t === null || De || t.parentNode.removeChild(t)) : r.count--, n === null ? ke || Xs(c, e.type, e.stateNode) : wp(c, n, e.memoizedProps)) : n === null && e.stateNode !== null && Pc(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        gt(t, e, n), vt(e), r & 512 && (De || a === null || ut(a, a.return)), a !== null && r & 4 && Pc(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (c = dn, dn = !1, gt(t, e, n), dn = c, vt(e), r & 512 && (De || a === null || ut(a, a.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            pa(t, ""), Ce = !0;
          } catch (j) {
            Ae(e, e.return, j);
          }
        }
        r & 4 && e.stateNode != null && (t = e.memoizedProps, Pc(
          e,
          t,
          a !== null ? a.memoizedProps : t
        )), r & 1024 && (as = !0);
        break;
      case 6:
        if (gt(t, e, n), vt(e), r & 4) {
          if (e.stateNode === null)
            throw Error(o(162));
          t = e.memoizedProps, n = e.stateNode;
          try {
            n.nodeValue = t, Ce = !0;
          } catch (j) {
            Ae(e, e.return, j);
          }
        }
        break;
      case 3:
        if (Ce = !1, zr = null, c = Kt, Kt = ku(t.containerInfo), gt(t, e, n), Kt = c, vt(e), r & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            Wa(t.containerInfo);
          } catch (j) {
            Ae(e, e.return, j);
          }
        as && (as = !1, Rm(e)), Ce = !1;
        break;
      case 4:
        r = dn, dn = ke, a = Xd(), c = Kt, Kt = ku(
          e.stateNode.containerInfo
        ), gt(t, e, n), vt(e), Kt = c, Ce && Yu && (pr = !0), Ce = a, dn = r;
        break;
      case 12:
        gt(t, e, n), vt(e);
        break;
      case 31:
        gt(t, e, n), vt(e), r & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, yr(e, t)));
        break;
      case 13:
        gt(t, e, n), vt(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (br = Ct()), r & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, yr(e, t)));
        break;
      case 22:
        c = e.memoizedState !== null, d = a !== null && a.memoizedState !== null;
        var m = ke, C = De, w = dn;
        ke = m || c, dn = w || c, De = C || d, gt(t, e, n), De = C, dn = w, ke = m, vt(e), r & 8192 && (t = e.stateNode, t._visibility = c ? t._visibility & -2 : t._visibility | 1, !c || a === null || d || ke || De || (t = d || De, n = ke, a = De, ke = c || ke, De = t, ml(e, 2), ke = n, De = a), !c && dn || is(e, c)), r & 4 && (t = e.updateQueue, t !== null && (n = t.retryQueue, n !== null && (t.retryQueue = null, yr(e, n))));
        break;
      case 19:
        gt(t, e, n), vt(e), r & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, yr(e, t)));
        break;
      case 30:
        r & 512 && (De || a === null || ut(a, a.return)), r = Xd(), c = Yu, d = (n & 335544064) === n, m = e.memoizedProps, Yu = d && Nn(
          m.default,
          m.update
        ) !== "none", gt(t, e, n), vt(e), d && a !== null && Ce && (e.flags |= 4), Yu = c, Ce = r;
        break;
      case 21:
        break;
      case 7:
        r & 512 && (De || a === null || ut(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = e);
      default:
        gt(t, e, n), vt(e);
    }
  }
  function vt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var n, a = e.return; a !== null; ) {
          if (cm(a)) {
            n = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var r = e.return; r !== null; ) {
          if (Kc(r)) {
            var c = r.stateNode;
            a === null ? a = [c] : a.push(c);
          }
          if (Zc(r)) break;
          r = r.return;
        }
        var d = a;
        if (n == null) throw Error(o(160));
        switch (n.tag) {
          case 27:
            var m = n.stateNode, C = Jc(e);
            dr(
              e,
              C,
              m,
              d
            );
            break;
          case 5:
            var w = n.stateNode;
            n.flags & 32 && (pa(w, ""), n.flags &= -33);
            var j = Jc(e);
            dr(
              e,
              j,
              w,
              d
            );
            break;
          case 3:
          case 4:
            var B = n.stateNode.containerInfo, D = Jc(e);
            kc(
              e,
              D,
              B,
              d
            );
            break;
          default:
            throw Error(o(161));
        }
      } catch (z) {
        Ae(e, e.return, z);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function Rm(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        Rm(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, ka = !0, t.reset(), ka = !1), e = e.sibling;
      }
  }
  function Ua(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        Tm(t, e), t = t.sibling;
    else pm(t);
  }
  function Tm(e, t) {
    var n = e.alternate;
    if (n === null) Wc(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (us = gn = !1, dm(), Ua(t, e), !gn && !pr) {
            if (e = sn, e !== null)
              for (var a = 0; a < e.length; a += 3) {
                n = e[a];
                var r = e[a + 1];
                gp(n, e[a + 2]), n = n.ownerDocument.documentElement, n !== null && n.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + r + ")"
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
            )), us = !0;
          }
          sn = null;
          break;
        case 5:
          Ua(t, e);
          break;
        case 4:
          a = gn, gn = !1, Ua(t, e), gn && (pr = !0), gn = a;
          break;
        case 22:
          e.memoizedState === null && (n.memoizedState !== null ? Wc(e, !1) : Ua(t, e));
          break;
        case 30:
          a = gn, r = dm(), gn = !1, Ua(t, e), gn && (e.flags |= 4);
          var c = e.memoizedProps, d = e.stateNode;
          t = wn(c, d), d = wn(n.memoizedProps, d);
          var m = Nn(c.default, c.update);
          m === "none" ? t = !1 : (c = n.memoizedState, n.memoizedState = null, n = e.child, yt = 0, t = ls(
            e,
            n,
            t,
            d,
            m,
            c,
            !0
          ), yt !== (c === null ? 0 : c.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (qa(
            e,
            e.memoizedProps.onUpdate
          ), sn = r) : r !== null && (r.push.apply(r, sn), sn = r), gn = (e.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          Ua(t, e);
      }
  }
  function vn(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        ym(e, t.alternate, t), t = t.sibling;
  }
  function ml(e, t) {
    for (e = e.child; e !== null; ) {
      var n = e, a = t;
      switch (n.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          vl(4, n, n.return), ml(
            n,
            a
          );
          break;
        case 1:
          ut(n, n.return);
          var r = n.stateNode;
          typeof r.componentWillUnmount == "function" && rm(
            n,
            n.return,
            r
          ), ml(
            n,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && Rp(
            n.stateNode,
            n.type,
            n.memoizedProps
          );
        case 5:
          ut(n, n.return), n.tag !== 5 && n.tag !== 27 || qu(n), ml(
            n,
            a
          );
          break;
        case 6:
          qu(n);
          break;
        case 26:
          ut(n, n.return), r = n.stateNode, n.memoizedState !== null || r === null || De || r.parentNode.removeChild(r), ml(
            n,
            a
          );
          break;
        case 22:
          n.memoizedState === null && ml(
            n,
            a
          );
          break;
        case 30:
          ut(n, n.return), ml(
            n,
            a
          );
          break;
        case 7:
          ut(n, n.return);
        default:
          ml(
            n,
            a
          );
      }
      e = e.sibling;
    }
  }
  function It(e, t, n) {
    for (n = (t.subtreeFlags & 8772) !== 0 ? n : n & -2, t = t.child; t !== null; ) {
      var a = t.alternate, r = e, c = t, d = c.flags, m = (n & 1) !== 0;
      switch (c.tag) {
        case 0:
        case 11:
        case 15:
          It(
            r,
            c,
            n
          ), $u(4, c);
          break;
        case 1:
          if (It(
            r,
            c,
            n
          ), a = c, r = a.stateNode, typeof r.componentDidMount == "function")
            try {
              r.componentDidMount();
            } catch (j) {
              Ae(a, a.return, j);
            }
          if (a = c, r = a.updateQueue, r !== null) {
            var C = a.stateNode;
            try {
              var w = r.shared.hiddenCallbacks;
              if (w !== null)
                for (r.shared.hiddenCallbacks = null, r = 0; r < w.length; r++)
                  Kg(w[r], C);
            } catch (j) {
              Ae(a, a.return, j);
            }
          }
          m && d & 64 && im(c), cn(c, c.return);
          break;
        case 27:
          (n & 2) !== 0 && sm(c);
        case 5:
          c.tag !== 5 && c.tag !== 27 || om(c), It(
            r,
            c,
            n
          ), m && a === null && d & 4 && Ic(c), cn(c, c.return);
          break;
        case 6:
          om(c);
          break;
        case 26:
          C = c.stateNode, c.memoizedState !== null || C === null || ke || Xs(
            ku(C.ownerDocument),
            c.type,
            C
          ), It(
            r,
            c,
            n
          ), m && a === null && d & 4 && Ic(c), cn(c, c.return);
          break;
        case 12:
          It(
            r,
            c,
            n
          );
          break;
        case 31:
          It(
            r,
            c,
            n
          ), m && d & 4 && _m(r, c);
          break;
        case 13:
          It(
            r,
            c,
            n
          ), m && d & 4 && Cm(r, c);
          break;
        case 22:
          c.memoizedState === null && It(
            r,
            c,
            n
          ), cn(c, c.return);
          break;
        case 30:
          It(
            r,
            c,
            n
          ), cn(c, c.return);
          break;
        case 7:
          cn(c, c.return);
        default:
          It(
            r,
            c,
            n
          );
      }
      t = t.sibling;
    }
  }
  function os(e, t) {
    var n = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (n = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== n && (e != null && e.refCount++, n != null && Ou(n));
  }
  function cs(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && Ou(e));
  }
  function $t(e, t, n, a) {
    var r = (n & 335544064) === n;
    if (t.subtreeFlags & (r ? 10262 : 10256))
      for (t = t.child; t !== null; )
        Dm(
          e,
          t,
          n,
          a
        ), t = t.sibling;
    else r && mm(t);
  }
  function Dm(e, t, n, a) {
    var r = (n & 335544064) === n;
    r && t.alternate === null && t.return !== null && t.return.alternate !== null && mr(t);
    var c = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        $t(
          e,
          t,
          n,
          a
        ), c & 2048 && $u(9, t);
        break;
      case 1:
        $t(
          e,
          t,
          n,
          a
        );
        break;
      case 3:
        $t(
          e,
          t,
          n,
          a
        ), r && us && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), c & 2048 && (c = null, t.alternate !== null && (c = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== c && (t.refCount++, c != null && Ou(c)));
        break;
      case 12:
        if (c & 2048) {
          $t(
            e,
            t,
            n,
            a
          ), c = t.stateNode;
          try {
            var d = t.memoizedProps, m = d.id, C = d.onPostCommit;
            typeof C == "function" && C(
              m,
              t.alternate === null ? "mount" : "update",
              c.passiveEffectDuration,
              -0
            );
          } catch (w) {
            Ae(t, t.return, w);
          }
        } else
          $t(
            e,
            t,
            n,
            a
          );
        break;
      case 31:
        $t(
          e,
          t,
          n,
          a
        );
        break;
      case 13:
        $t(
          e,
          t,
          n,
          a
        );
        break;
      case 23:
        break;
      case 22:
        d = t.stateNode, m = t.alternate, t.memoizedState !== null ? (r && m !== null && m.memoizedState === null && mr(m), d._visibility & 2 ? $t(
          e,
          t,
          n,
          a
        ) : Fu(
          e,
          t
        )) : (r && m !== null && m.memoizedState !== null && mr(t), d._visibility & 2 ? $t(
          e,
          t,
          n,
          a
        ) : (d._visibility |= 2, Ha(
          e,
          t,
          n,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), c & 2048 && os(m, t);
        break;
      case 24:
        $t(
          e,
          t,
          n,
          a
        ), c & 2048 && cs(t.alternate, t);
        break;
      case 30:
        r && (c = t.alternate, c !== null && (fn(c.child, !0), fn(t.child, !0))), $t(
          e,
          t,
          n,
          a
        );
        break;
      default:
        $t(
          e,
          t,
          n,
          a
        );
    }
  }
  function Ha(e, t, n, a, r) {
    for (r = r && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var c = e, d = t, m = n, C = a, w = d.flags;
      switch (d.tag) {
        case 0:
        case 11:
        case 15:
          Ha(
            c,
            d,
            m,
            C,
            r
          ), $u(8, d);
          break;
        case 23:
          break;
        case 22:
          var j = d.stateNode;
          d.memoizedState !== null ? j._visibility & 2 ? Ha(
            c,
            d,
            m,
            C,
            r
          ) : Fu(
            c,
            d
          ) : (j._visibility |= 2, Ha(
            c,
            d,
            m,
            C,
            r
          )), r && w & 2048 && os(
            d.alternate,
            d
          );
          break;
        case 24:
          Ha(
            c,
            d,
            m,
            C,
            r
          ), r && w & 2048 && cs(d.alternate, d);
          break;
        default:
          Ha(
            c,
            d,
            m,
            C,
            r
          );
      }
      t = t.sibling;
    }
  }
  function Fu(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var n = e, a = t, r = a.flags;
        switch (a.tag) {
          case 22:
            Fu(n, a), r & 2048 && os(
              a.alternate,
              a
            );
            break;
          case 24:
            Fu(n, a), r & 2048 && cs(a.alternate, a);
            break;
          default:
            Fu(n, a);
        }
        t = t.sibling;
      }
  }
  var Wl = 8192;
  function ea(e, t, n) {
    if (e.subtreeFlags & Wl)
      for (e = e.child; e !== null; )
        Om(
          e,
          t,
          n
        ), e = e.sibling;
  }
  function Om(e, t, n) {
    switch (e.tag) {
      case 26:
        ea(
          e,
          t,
          n
        ), e.flags & Wl && (e.memoizedState !== null ? KE(
          n,
          Kt,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && Up(n, e)));
        break;
      case 5:
        ea(
          e,
          t,
          n
        ), e.flags & Wl && (e = e.stateNode, (t & 335544128) === t && Up(n, e));
        break;
      case 3:
      case 4:
        var a = Kt;
        Kt = ku(e.stateNode.containerInfo), ea(
          e,
          t,
          n
        ), Kt = a;
        break;
      case 22:
        e.memoizedState === null && (a = e.alternate, a !== null && a.memoizedState !== null ? (a = Wl, Wl = 16777216, ea(
          e,
          t,
          n
        ), Wl = a) : ea(
          e,
          t,
          n
        ));
        break;
      case 30:
        if ((e.flags & Wl) !== 0 && (a = e.memoizedProps.name, a != null && a !== "auto")) {
          var r = e.stateNode;
          r.paired = null, At === null && (At = /* @__PURE__ */ new Map()), At.set(a, r);
        }
        ea(
          e,
          t,
          n
        );
        break;
      default:
        ea(
          e,
          t,
          n
        );
    }
  }
  function Am(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function Xu(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var a = t[n];
          We = a, Nm(
            a,
            e
          );
        }
      Am(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        wm(e), e = e.sibling;
  }
  function wm(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Xu(e), e.flags & 2048 && vl(9, e, e.return);
        break;
      case 3:
        Xu(e);
        break;
      case 12:
        Xu(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, Sr(e)) : Xu(e);
        break;
      default:
        Xu(e);
    }
  }
  function Sr(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var n = 0; n < t.length; n++) {
          var a = t[n];
          We = a, Nm(
            a,
            e
          );
        }
      Am(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          vl(8, t, t.return), Sr(t);
          break;
        case 22:
          n = t.stateNode, n._visibility & 2 && (n._visibility &= -3, Sr(t));
          break;
        default:
          Sr(t);
      }
      e = e.sibling;
    }
  }
  function Nm(e, t) {
    for (; We !== null; ) {
      var n = We;
      switch (n.tag) {
        case 0:
        case 11:
        case 15:
          vl(8, n, t);
          break;
        case 23:
        case 22:
          if (n.memoizedState !== null && n.memoizedState.cachePool !== null) {
            var a = n.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          Ou(n.memoizedState.cache);
      }
      if (a = n.child, a !== null) a.return = n, We = a;
      else
        e: for (n = e; We !== null; ) {
          a = We;
          var r = a.sibling, c = a.return;
          if (Em(a), a === n) {
            We = null;
            break e;
          }
          if (r !== null) {
            r.return = c, We = r;
            break e;
          }
          We = c;
        }
    }
  }
  var Y1 = {
    getCacheForType: function(e) {
      var t = nt(Ye), n = t.data.get(e);
      return n === void 0 && (n = e(), t.data.set(e, n)), n;
    },
    cacheSignal: function() {
      return nt(Ye).controller.signal;
    }
  }, F1 = typeof WeakMap == "function" ? WeakMap : Map, Re = 0, je = null, me = null, he = 0, Oe = 0, wt = null, pl = !1, Va = !1, ss = !1, Gn = 0, $e = 0, hl = 0, ta = 0, Er = 0, Nt = 0, La = 0, Qu = null, Et = null, fs = !1, br = 0, Mm = 0, _r = 1 / 0, Cr = null, yl = null, Be = 0, Pt = null, na = null, mn = 0, ds = 0, gs = null, zm = null, Ba = null, Ga = null, $a = null, Zu = 0, xr = null;
  function Mt() {
    return (Re & 2) !== 0 && he !== 0 ? he & -he : k.T !== null ? Cs() : Hd();
  }
  function jm() {
    if (Nt === 0)
      if ((he & 536870912) === 0 || ve) {
        var e = yi;
        yi <<= 1, (yi & 3932160) === 0 && (yi = 262144), Nt = e;
      } else Nt = 536870912;
    return e = lt.current, e !== null && (e.flags |= 32), Nt;
  }
  function qa(e, t) {
    if (t != null) {
      var n = e.stateNode, a = n.ref;
      a === null && (a = n.ref = vp(
        wn(e.memoizedProps, n)
      )), Ga === null && (Ga = []), Ga.push(t.bind(null, a));
    }
  }
  function bt(e, t, n) {
    (e === je && (Oe === 2 || Oe === 9) || e.cancelPendingCommit !== null) && (Ya(e, 0), Sl(
      e,
      he,
      Nt,
      !1
    )), vu(e, n), ((Re & 2) === 0 || e !== je) && (e === je && ((Re & 2) === 0 && (ta |= n), $e === 4 && Sl(
      e,
      he,
      Nt,
      !1
    )), pn(e));
  }
  function Um(e, t, n) {
    if ((Re & 6) !== 0) throw Error(o(327));
    var a = !n && (t & 127) === 0 && (t & e.expiredLanes) === 0 || gu(e, t), r = a ? Z1(e, t) : ms(e, t, !0), c = a;
    do {
      if (r === 0) {
        Va && !a && Sl(e, t, 0, !1);
        break;
      } else {
        if (n = e.current.alternate, c && !X1(n)) {
          r = ms(e, t, !1), c = !1;
          continue;
        }
        if (r === 2) {
          if (c = t, e.errorRecoveryDisabledLanes & c)
            var d = 0;
          else
            d = e.pendingLanes & -536870913, d = d !== 0 ? d : d & 536870912 ? 536870912 : 0;
          if (d !== 0) {
            t = d;
            e: {
              var m = e;
              r = Qu;
              var C = m.current.memoizedState.isDehydrated;
              if (C && (Ya(m, d).flags |= 256), d = ms(
                m,
                d,
                !1
              ), d !== 2 && d !== 6) {
                if (ss && !C) {
                  m.errorRecoveryDisabledLanes |= c, ta |= c, r = 4;
                  break e;
                }
                c = Et, Et = r, c !== null && (Et === null ? Et = c : Et.push.apply(
                  Et,
                  c
                ));
              }
              r = d;
            }
            if (c = !1, r !== 2) continue;
          }
        }
        if (r === 1) {
          Ya(e, 0), Sl(e, t, 0, !0);
          break;
        }
        e: {
          switch (a = e, c = r, c) {
            case 0:
            case 1:
              throw Error(o(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              Sl(
                a,
                t,
                Nt,
                !pl
              );
              break e;
            case 2:
              Et = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(o(329));
          }
          if ((t & 62914560) === t && (r = br + 300 - Ct(), 10 < r)) {
            if (Sl(
              a,
              t,
              Nt,
              !pl
            ), Ei(a, 0, !0) !== 0) break e;
            mn = t, a.timeoutHandle = js(
              Hm.bind(
                null,
                a,
                n,
                Et,
                Cr,
                fs,
                t,
                Nt,
                ta,
                La,
                pl,
                c,
                "Throttled",
                -0,
                0
              ),
              r
            );
            break e;
          }
          Hm(
            a,
            n,
            Et,
            Cr,
            fs,
            t,
            Nt,
            ta,
            La,
            pl,
            c,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    pn(e);
  }
  function Hm(e, t, n, a, r, c, d, m, C, w, j, B, D, z) {
    e.timeoutHandle = -1;
    var Q = t.subtreeFlags, J = (c & 335544064) === c;
    if (B = null, (J || Q & 8192 || (Q & 16785408) === 16785408) && (B = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: un
    }, At = null, Om(
      t,
      c,
      B
    ), J && (Q = B, J = e.containerInfo, J = (J.nodeType === 9 ? J : J.ownerDocument).__reactViewTransition, J != null && (Q.count++, Q.waitingForViewTransition = !0, Q = ti.bind(Q), J.finished.then(Q, Q))), Q = (c & 62914560) === c ? br - Ct() : (c & 4194048) === c ? Mm - Ct() : 0, Q = IE(
      B,
      Q
    ), Q !== null)) {
      mn = c, e.cancelPendingCommit = Q(
        Fm.bind(
          null,
          e,
          t,
          c,
          n,
          a,
          r,
          d,
          m,
          C,
          w,
          j,
          B,
          null,
          D,
          z
        )
      ), Sl(e, c, d, !w);
      return;
    }
    Fm(
      e,
      t,
      c,
      n,
      a,
      r,
      d,
      m,
      C,
      w,
      j,
      B
    );
  }
  function X1(e) {
    for (var t = e; ; ) {
      var n = t.tag;
      if ((n === 0 || n === 11 || n === 15) && t.flags & 16384 && (n = t.updateQueue, n !== null && (n = n.stores, n !== null)))
        for (var a = 0; a < n.length; a++) {
          var r = n[a], c = r.getSnapshot;
          r = r.value;
          try {
            if (!Dt(c(), r)) return !1;
          } catch {
            return !1;
          }
        }
      if (n = t.child, t.subtreeFlags & 16384 && n !== null)
        n.return = t, t = n;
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
  function Sl(e, t, n, a) {
    t = Nd(e, t), t &= ~Er, t &= ~ta, e.suspendedLanes |= t, e.pingedLanes &= ~t, a && (e.warmLanes |= t), a = e.expirationTimes;
    for (var r = t; 0 < r; ) {
      var c = 31 - Rt(r), d = 1 << c;
      a[c] = -1, r &= ~d;
    }
    n !== 0 && zd(e, n, t);
  }
  function Rr() {
    return (Re & 6) === 0 ? (Ku(0), !1) : !0;
  }
  function vs() {
    if (me !== null) {
      if (Oe === 0)
        var e = me.return;
      else
        e = me, jn = Yl = null, _c(e), Aa = null, Nu = 0, e = me;
      for (; e !== null; )
        um(e.alternate, e), e = e.return;
      me = null;
    }
  }
  function Ya(e, t) {
    var n = e.timeoutHandle;
    return n !== -1 && (e.timeoutHandle = -1, mE(n)), n = e.cancelPendingCommit, n !== null && (e.cancelPendingCommit = null, n()), mn = 0, vs(), je = e, me = n = Mn(e.current, null), he = t, Oe = 0, wt = null, pl = !1, Va = gu(e, t), ss = !1, La = Nt = Er = ta = hl = $e = 0, Et = Qu = null, fs = !1, Gn = Nd(e, t), zi(), n;
  }
  function Vm(e, t) {
    fe = null, k.H = ar, t === Oa || t === Fi ? (t = Fg(), Oe = 3) : t === cc ? (t = Fg(), Oe = 4) : Oe = t === Vc ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, wt = t, me === null && ($e = 1, ur(
      e,
      Vt(t, e.current)
    ));
  }
  function Lm() {
    var e = lt.current;
    return e === null ? !0 : (he & 4194048) === he ? ot === null : (he & 62914560) === he || (he & 536870912) !== 0 ? e === ot : !1;
  }
  function Bm() {
    var e = k.H;
    return k.H = ar, e === null ? ar : e;
  }
  function Gm() {
    var e = k.A;
    return k.A = Y1, e;
  }
  function Tr() {
    $e = 4, pl || (he & 4194048) !== he && lt.current !== null || (Va = !0), (hl & 134217727) === 0 && (ta & 134217727) === 0 || je === null || Sl(
      je,
      he,
      Nt,
      !1
    );
  }
  function ms(e, t, n) {
    var a = Re;
    Re |= 2;
    var r = Bm(), c = Gm();
    (je !== e || he !== t) && (Cr = null, Ya(e, t)), t = !1;
    var d = $e;
    e: do
      try {
        if (Oe !== 0 && me !== null) {
          var m = me, C = wt;
          switch (Oe) {
            case 8:
              vs(), d = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              lt.current === null && (t = !0);
              var w = Oe;
              if (Oe = 0, wt = null, Fa(e, m, C, w), n && Va) {
                d = 0;
                break e;
              }
              break;
            default:
              w = Oe, Oe = 0, wt = null, Fa(e, m, C, w);
          }
        }
        Q1(), d = $e;
        break;
      } catch (j) {
        Vm(e, j);
      }
    while (!0);
    return t && e.shellSuspendCounter++, jn = Yl = null, Re = a, k.H = r, k.A = c, me === null && (je = null, he = 0, zi()), d;
  }
  function Q1() {
    for (; me !== null; ) $m(me);
  }
  function Z1(e, t) {
    var n = Re;
    Re |= 2;
    var a = Bm(), r = Gm();
    je !== e || he !== t ? (Cr = null, _r = Ct() + 500, Ya(e, t)) : Va = gu(
      e,
      t
    );
    e: do
      try {
        if (Oe !== 0 && me !== null) {
          t = me;
          var c = wt;
          t: switch (Oe) {
            case 1:
              Oe = 0, wt = null, Fa(e, t, c, 1);
              break;
            case 2:
            case 9:
              if (qg(c)) {
                Oe = 0, wt = null, qm(t);
                break;
              }
              t = function() {
                Oe !== 2 && Oe !== 9 || je !== e || (Oe = 7), pn(e);
              }, c.then(t, t);
              break e;
            case 3:
              Oe = 7;
              break e;
            case 4:
              Oe = 5;
              break e;
            case 7:
              qg(c) ? (Oe = 0, wt = null, qm(t)) : (Oe = 0, wt = null, Fa(e, t, c, 7));
              break;
            case 5:
              var d = null;
              switch (me.tag) {
                case 26:
                  d = me.memoizedState;
                case 5:
                case 27:
                  var m = me;
                  if (d ? zp(d) : m.stateNode.complete) {
                    Oe = 0, wt = null;
                    var C = m.sibling;
                    if (C !== null) me = C;
                    else {
                      var w = m.return;
                      w !== null ? (me = w, Dr(w)) : me = null;
                    }
                    break t;
                  }
              }
              Oe = 0, wt = null, Fa(e, t, c, 5);
              break;
            case 6:
              Oe = 0, wt = null, Fa(e, t, c, 6);
              break;
            case 8:
              vs(), $e = 6;
              break e;
            default:
              throw Error(o(462));
          }
        }
        K1();
        break;
      } catch (j) {
        Vm(e, j);
      }
    while (!0);
    return jn = Yl = null, k.H = a, k.A = r, Re = n, me !== null ? 0 : (je = null, he = 0, zi(), $e);
  }
  function K1() {
    for (; me !== null && !fS(); )
      $m(me);
  }
  function $m(e) {
    var t = lm(e.alternate, e, Gn);
    e.memoizedProps = e.pendingProps, t === null ? Dr(e) : me = t;
  }
  function qm(e) {
    var t = e, n = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Pv(
          n,
          t,
          t.pendingProps,
          t.type,
          void 0,
          he
        );
        break;
      case 11:
        t = Pv(
          n,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          he
        );
        break;
      case 5:
        _c(t);
        var a = t;
        a === Je && (ve ? (Bi(a), a.tag === 5 && a.stateNode != null && (He = a.stateNode)) : (Bi(a), ve = !0));
      default:
        um(n, t), t = me = Ng(t, Gn), t = lm(n, t, Gn);
    }
    e.memoizedProps = e.pendingProps, t === null ? Dr(e) : me = t;
  }
  function Fa(e, t, n, a) {
    jn = Yl = null, _c(t), Aa = null, Nu = 0;
    var r = t.return;
    try {
      if (U1(
        e,
        r,
        t,
        n,
        he
      )) {
        $e = 1, ur(
          e,
          Vt(n, e.current)
        ), me = null;
        return;
      }
    } catch (c) {
      if (r !== null) throw me = r, c;
      $e = 1, ur(
        e,
        Vt(n, e.current)
      ), me = null;
      return;
    }
    t.flags & 32768 ? (ve || a === 1 ? e = !0 : Va || (he & 536870912) !== 0 ? e = !1 : (pl = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = lt.current, a !== null && a.tag === 13 && (a.flags |= 16384))), Ym(t, e)) : Dr(t);
  }
  function Dr(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        Ym(
          t,
          pl
        );
        return;
      }
      e = t.return;
      var n = B1(
        t.alternate,
        t,
        Gn
      );
      if (n !== null) {
        me = n;
        return;
      }
      if (t = t.sibling, t !== null) {
        me = t;
        return;
      }
      me = t = e;
    } while (t !== null);
    $e === 0 && ($e = 5);
  }
  function Ym(e, t) {
    do {
      var n = G1(e.alternate, e);
      if (n !== null) {
        n.flags &= 32767, me = n;
        return;
      }
      if (n = e.return, n !== null && (n.flags |= 32768, n.subtreeFlags = 0, n.deletions = null), !t && (e = e.sibling, e !== null)) {
        me = e;
        return;
      }
      me = e = n;
    } while (e !== null);
    $e = 6, me = null;
  }
  function Fm(e, t, n, a, r, c, d, m, C, w, j, B) {
    e.cancelPendingCommit = null;
    do
      Or();
    while (Be !== 0);
    if ((Re & 6) !== 0) throw Error(o(327));
    if (t !== null) {
      if (t === e.current) throw Error(o(177));
      e === je && (me = je = null, he = 0), na = t, Pt = e, mn = n, gs = r, zm = a, I1(
        e,
        t,
        n,
        d,
        m,
        C,
        B
      );
    }
  }
  function I1(e, t, n, a, r, c, d) {
    var m = t.lanes | t.childLanes;
    if (ds = m, m |= Po, bS(
      e,
      n,
      m,
      a,
      r,
      c
    ), Ga = null, (n & 335544064) === n ? ($a = C1(e), a = 10262) : ($a = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, tE(pi, function() {
      return Ss(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), gr = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = k.T, k.T = null, r = oe.p, oe.p = 2, c = Re, Re |= 4;
      try {
        $1(e, t, n);
      } finally {
        Re = c, oe.p = r, k.T = a;
      }
    }
    Be = 1, gr ? Ba = bE(
      d,
      e.containerInfo,
      $a,
      ps,
      hs,
      J1,
      ys,
      Ss,
      P1
    ) : (ps(), hs(), ys());
  }
  function P1(e) {
    if (Be !== 0) {
      var t = Pt.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function J1() {
    Be === 3 && (Be = 0, Tm(na, Pt), Be = 4);
  }
  function ps() {
    if (Be === 1) {
      Be = 0;
      var e = Pt, t = na, n = mn, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = k.T, k.T = null;
        var r = oe.p;
        oe.p = 2;
        var c = Re;
        Re |= 4;
        try {
          Yu = pr = !1, xm(t, e, n), n = Ns;
          var d = bg(e.containerInfo), m = n.focusedElem, C = n.selectionRange;
          if (d !== m && m && m.ownerDocument && Eg(
            m.ownerDocument.documentElement,
            m
          )) {
            if (C !== null && Xo(m)) {
              var w = C.start, j = C.end;
              if (j === void 0 && (j = w), "selectionStart" in m)
                m.selectionStart = w, m.selectionEnd = Math.min(
                  j,
                  m.value.length
                );
              else {
                var B = m.ownerDocument || document, D = B && B.defaultView || window;
                if (D.getSelection) {
                  var z = D.getSelection(), Q = m.textContent.length, J = Math.min(C.start, Q), de = C.end === void 0 ? J : Math.min(C.end, Q);
                  !z.extend && J > de && (d = de, de = J, J = d);
                  var A = Sg(
                    m,
                    J
                  ), R = Sg(
                    m,
                    de
                  );
                  if (A && R && (z.rangeCount !== 1 || z.anchorNode !== A.node || z.anchorOffset !== A.offset || z.focusNode !== R.node || z.focusOffset !== R.offset)) {
                    var M = B.createRange();
                    M.setStart(A.node, A.offset), z.removeAllRanges(), J > de ? (z.addRange(M), z.extend(R.node, R.offset)) : (M.setEnd(R.node, R.offset), z.addRange(M));
                  }
                }
              }
            }
            for (B = [], z = m; z = z.parentNode; )
              z.nodeType === 1 && B.push({
                element: z,
                left: z.scrollLeft,
                top: z.scrollTop
              });
            for (typeof m.focus == "function" && m.focus(), m = 0; m < B.length; m++) {
              var L = B[m];
              L.element.scrollLeft = L.left, L.element.scrollTop = L.top;
            }
          }
          ka = !!ws, Ns = ws = null;
        } finally {
          Re = c, oe.p = r, k.T = a;
        }
      }
      e.current = t, Be = 2;
    }
  }
  function hs() {
    if (Be === 2) {
      Be = 0;
      var e = Pt, t = na, n = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || n) {
        n = k.T, k.T = null;
        var a = oe.p;
        oe.p = 2;
        var r = Re;
        Re |= 4;
        try {
          ym(e, t.alternate, t);
        } finally {
          Re = r, oe.p = a, k.T = n;
        }
      }
      Be = 3;
    }
  }
  function ys() {
    if (Be === 4 || Be === 3) {
      Be = 0;
      var e = Ba;
      Ba = null, dS();
      var t = Pt, n = na, a = mn, r = zm, c = (a & 335544064) === a ? 10262 : 10256;
      if ((n.subtreeFlags & c) !== 0 || (n.flags & c) !== 0 ? Be = 5 : (Be = 0, na = Pt = null, Xm(t, t.pendingLanes)), c = t.pendingLanes, c === 0 && (yl = null), Do(a), n = n.stateNode, xt && typeof xt.onCommitFiberRoot == "function")
        try {
          xt.onCommitFiberRoot(
            du,
            n,
            void 0,
            (n.current.flags & 128) === 128
          );
        } catch {
        }
      if (r !== null) {
        n = k.T, c = oe.p, oe.p = 2, k.T = null;
        try {
          for (var d = t.onRecoverableError, m = 0; m < r.length; m++) {
            var C = r[m];
            d(C.value, {
              componentStack: C.stack
            });
          }
        } finally {
          k.T = n, oe.p = c;
        }
      }
      if (r = Ga, d = $a, $a = null, r !== null && (Ga = null, d === null && (d = []), e !== null))
        for (C = 0; C < r.length; C++)
          n = (0, r[C])(
            d
          ), n !== void 0 && e.finished.finally(n);
      (mn & 3) !== 0 && Or(), pn(t), c = t.pendingLanes, (a & 261930) !== 0 && (c & 42) !== 0 ? t === xr ? Zu++ : (Zu = 0, xr = t) : (Zu = 0, xr = null), Ku(0);
    }
  }
  function Xm(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, Ou(t)));
  }
  function Or() {
    return Ba !== null && (Ba.skipTransition(), Ba = null), ps(), hs(), ys(), Ss();
  }
  function Ss() {
    if (Be !== 5) return !1;
    var e = Pt, t = ds;
    ds = 0;
    var n = Do(mn), a = k.T, r = oe.p;
    try {
      oe.p = 32 > n ? 32 : n, k.T = null, n = gs, gs = null;
      var c = Pt, d = mn;
      if (Be = 0, na = Pt = null, mn = 0, (Re & 6) !== 0) throw Error(o(331));
      var m = Re;
      if (Re |= 4, wm(c.current), Dm(
        c,
        c.current,
        d,
        n
      ), Re = m, Ku(0, !1), xt && typeof xt.onPostCommitFiberRoot == "function")
        try {
          xt.onPostCommitFiberRoot(du, c);
        } catch {
        }
      return !0;
    } finally {
      oe.p = r, k.T = a, Xm(e, t);
    }
  }
  function Qm(e, t, n) {
    t = Vt(n, t), t = Hc(e.stateNode, t, 2), e = sl(e, t, 2), e !== null && (vu(e, 2), pn(e));
  }
  function Ae(e, t, n) {
    if (e.tag === 3)
      Qm(e, e, n);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Qm(
            t,
            e,
            n
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (yl === null || !yl.has(a))) {
            e = Vt(n, e), n = qv(2), a = sl(t, n, 2), a !== null && (Yv(
              n,
              a,
              t,
              e
            ), vu(a, 2), pn(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function Es(e, t, n) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new F1();
      var r = /* @__PURE__ */ new Set();
      a.set(t, r);
    } else
      r = a.get(t), r === void 0 && (r = /* @__PURE__ */ new Set(), a.set(t, r));
    r.has(n) || (ss = !0, r.add(n), e = k1.bind(null, e, t, n), t.then(e, e));
  }
  function k1(e, t, n) {
    var a = e.pingCache;
    a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & n, e.warmLanes &= ~n, je === e && (he & n) === n && (($e === 4 || $e === 3 && (he & 62914560) === he && 300 > Ct() - br) && (Re & 2) === 0 ? Ya(e, 0) : Er |= n, La === he && (La = 0)), pn(e);
  }
  function Zm(e, t) {
    t === 0 && (t = Md()), e = Gl(e, t), e !== null && (vu(e, t), pn(e));
  }
  function W1(e) {
    var t = e.memoizedState, n = 0;
    t !== null && (n = t.retryLane), Zm(e, n);
  }
  function eE(e, t) {
    var n = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var a = e.stateNode, r = e.memoizedState;
        r !== null && (n = r.retryLane);
        break;
      case 19:
        a = e.stateNode;
        break;
      case 22:
        a = e.stateNode._retryCache;
        break;
      default:
        throw Error(o(314));
    }
    a !== null && a.delete(t), Zm(e, n);
  }
  function tE(e, t) {
    return Co(e, t);
  }
  var Xa = null, Qa = null, bs = !1, Ar = !1, _s = !1, El = 0;
  function pn(e) {
    e !== Qa && e.next === null && (Qa === null ? Xa = Qa = e : Qa = Qa.next = e), Ar = !0, bs || (bs = !0, lE());
  }
  function Ku(e, t) {
    if (!_s && Ar) {
      _s = !0;
      do
        for (var n = !1, a = Xa; a !== null; ) {
          if (e !== 0) {
            var r = a.pendingLanes;
            if (r === 0) var c = 0;
            else {
              var d = a.suspendedLanes, m = a.pingedLanes;
              c = (1 << 31 - Rt(42 | e) + 1) - 1, c &= r & ~(d & ~m), c = c & 201326741 ? c & 201326741 | 1 : c ? c | 2 : 0;
            }
            c !== 0 && (n = !0, Jm(a, c));
          } else
            c = he, c = Ei(
              a,
              a === je ? c : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (c & 3) === 0 || gu(a, c) || (n = !0, Jm(a, c));
          a = a.next;
        }
      while (n);
      _s = !1;
    }
  }
  function nE() {
    Km();
  }
  function Km() {
    Ar = bs = !1;
    var e = 0;
    El !== 0 && vE() && (e = El);
    for (var t = Ct(), n = null, a = Xa; a !== null; ) {
      var r = a.next, c = Im(a, t);
      c === 0 ? (a.next = null, n === null ? Xa = r : n.next = r, r === null && (Qa = n)) : (n = a, (e !== 0 || (c & 3) !== 0) && (Ar = !0)), a = r;
    }
    Be !== 0 && Be !== 5 || Ku(e), El !== 0 && (El = 0);
  }
  function Im(e, t) {
    for (var n = e.suspendedLanes, a = e.pingedLanes, r = e.expirationTimes, c = e.pendingLanes & -62914561; 0 < c; ) {
      var d = 31 - Rt(c), m = 1 << d, C = r[d];
      C === -1 ? ((m & n) === 0 || (m & a) !== 0) && (r[d] = ES(m, t)) : C <= t && (e.expiredLanes |= m), c &= ~m;
    }
    if (t = je, n = he, n = Ei(
      e,
      e === t ? n : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, n === 0 || e === t && (Oe === 2 || Oe === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && xo(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((n & 3) === 0 || gu(e, n)) {
      if (t = n & -n, t === e.callbackPriority) return t;
      switch (a !== null && xo(a), Do(n)) {
        case 2:
        case 8:
          n = Ad;
          break;
        case 32:
          n = pi;
          break;
        case 268435456:
          n = wd;
          break;
        default:
          n = pi;
      }
      return a = Pm.bind(null, e), n = Co(n, a), e.callbackPriority = t, e.callbackNode = n, t;
    }
    return a !== null && a !== null && xo(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function Pm(e, t) {
    if (Be !== 0 && Be !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var n = e.callbackNode;
    if (Or() && e.callbackNode !== n)
      return null;
    var a = he;
    return a = Ei(
      e,
      e === je ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (Um(e, a, t), Im(e, Ct()), e.callbackNode != null && e.callbackNode === n ? Pm.bind(null, e) : null);
  }
  function Jm(e, t) {
    if (Or()) return null;
    Um(e, t, !0);
  }
  function lE() {
    pE(function() {
      (Re & 6) !== 0 ? Co(
        Od,
        nE
      ) : Km();
    });
  }
  function Cs() {
    if (El === 0) {
      var e = Ql;
      e === 0 && (e = hi, hi <<= 1, (hi & 261888) === 0 && (hi = 256)), El = e;
    }
    return El;
  }
  function km(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Ri(e);
  }
  function aE(e, t, n, a, r) {
    if (t === "submit" && n && n.stateNode === r) {
      var c = km(
        (r[pt] || null).action
      ), d = a.submitter;
      d && (t = (t = d[pt] || null) ? km(t.formAction) : d.getAttribute("formAction"), t !== null && (c = t, d = null));
      var m = new Ai(
        "action",
        "action",
        null,
        a,
        r
      );
      e.push({
        event: m,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (El !== 0) {
                  var C = new FormData(r, d);
                  Nc(
                    n,
                    {
                      pending: !0,
                      data: C,
                      method: r.method,
                      action: c
                    },
                    null,
                    C
                  );
                }
              } else
                typeof c == "function" && (m.preventDefault(), C = new FormData(r, d), Nc(
                  n,
                  {
                    pending: !0,
                    data: C,
                    method: r.method,
                    action: c
                  },
                  c,
                  C
                ));
            },
            currentTarget: r
          }
        ]
      });
    }
  }
  for (var xs = 0; xs < Io.length; xs++) {
    var Rs = Io[xs], uE = Rs.toLowerCase(), iE = Rs[0].toUpperCase() + Rs.slice(1);
    Qt(
      uE,
      "on" + iE
    );
  }
  Qt(xg, "onAnimationEnd"), Qt(Rg, "onAnimationIteration"), Qt(Tg, "onAnimationStart"), Qt("dblclick", "onDoubleClick"), Qt("focusin", "onFocus"), Qt("focusout", "onBlur"), Qt(m1, "onTransitionRun"), Qt(p1, "onTransitionStart"), Qt(h1, "onTransitionCancel"), Qt(Dg, "onTransitionEnd"), va("onMouseEnter", ["mouseout", "mouseover"]), va("onMouseLeave", ["mouseout", "mouseover"]), va("onPointerEnter", ["pointerout", "pointerover"]), va("onPointerLeave", ["pointerout", "pointerover"]), Vl(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Vl(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Vl("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Vl(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Vl(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Vl(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var Iu = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), rE = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(Iu)
  );
  function Wm(e, t) {
    t = (t & 4) !== 0;
    for (var n = 0; n < e.length; n++) {
      var a = e[n], r = a.event;
      a = a.listeners;
      e: {
        var c = void 0;
        if (t)
          for (var d = a.length - 1; 0 <= d; d--) {
            var m = a[d], C = m.instance, w = m.currentTarget;
            if (m = m.listener, C !== c && r.isPropagationStopped())
              break e;
            c = m, r.currentTarget = w;
            try {
              c(r);
            } catch (j) {
              Mi(j);
            }
            r.currentTarget = null, c = C;
          }
        else
          for (d = 0; d < a.length; d++) {
            if (m = a[d], C = m.instance, w = m.currentTarget, m = m.listener, C !== c && r.isPropagationStopped())
              break e;
            c = m, r.currentTarget = w;
            try {
              c(r);
            } catch (j) {
              Mi(j);
            }
            r.currentTarget = null, c = C;
          }
      }
    }
  }
  function pe(e, t) {
    var n = t[Ld];
    n === void 0 && (n = t[Ld] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    n.has(a) || (ep(t, e, 2, !1), n.add(a));
  }
  function Ts(e, t, n) {
    var a = 0;
    t && (a |= 4), ep(
      n,
      e,
      a,
      t
    );
  }
  var wr = "_reactListening" + Math.random().toString(36).slice(2);
  function Ds(e) {
    if (!e[wr]) {
      e[wr] = !0, $d.forEach(function(n) {
        n !== "selectionchange" && (rE.has(n) || Ts(n, !1, e), Ts(n, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[wr] || (t[wr] = !0, Ts("selectionchange", !1, t));
    }
  }
  function ep(e, t, n, a) {
    switch (Yp(t)) {
      case 2:
        var r = WE;
        break;
      case 8:
        r = eb;
        break;
      default:
        r = Zs;
    }
    n = r.bind(
      null,
      t,
      n,
      e
    ), r = void 0, !Uo || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (r = !0), a ? r !== void 0 ? e.addEventListener(t, n, {
      capture: !0,
      passive: r
    }) : e.addEventListener(t, n, !0) : r !== void 0 ? e.addEventListener(t, n, {
      passive: r
    }) : e.addEventListener(t, n, !1);
  }
  function Os(e, t, n, a, r) {
    var c = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      e: for (; ; ) {
        if (a === null) return;
        var d = a.tag;
        if (d === 3 || d === 4) {
          var m = a.stateNode.containerInfo;
          if (m === r) break;
          if (d === 4)
            for (d = a.return; d !== null; ) {
              var C = d.tag;
              if ((C === 3 || C === 4) && d.stateNode.containerInfo === r)
                return;
              d = d.return;
            }
          for (; m !== null; ) {
            if (d = Hl(m), d === null) return;
            if (C = d.tag, C === 5 || C === 6 || C === 26 || C === 27) {
              a = c = d;
              continue e;
            }
            m = m.parentNode;
          }
        }
        a = a.return;
      }
    eg(function() {
      var w = c, j = zo(n), B = [];
      e: {
        var D = Og.get(e);
        if (D !== void 0) {
          var z = Ai, Q = e;
          switch (e) {
            case "keypress":
              if (Di(n) === 0) break e;
            case "keydown":
            case "keyup":
              z = XS;
              break;
            case "focusin":
              Q = "focus", z = Bo;
              break;
            case "focusout":
              Q = "blur", z = Bo;
              break;
            case "beforeblur":
            case "afterblur":
              z = Bo;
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
              z = lg;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              z = zS;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              z = PS;
              break;
            case xg:
            case Rg:
            case Tg:
              z = HS;
              break;
            case Dg:
              z = kS;
              break;
            case "scroll":
            case "scrollend":
              z = NS;
              break;
            case "wheel":
              z = e1;
              break;
            case "copy":
            case "cut":
            case "paste":
              z = LS;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              z = ug;
              break;
            case "submit":
              z = KS;
              break;
            case "toggle":
            case "beforetoggle":
              z = n1;
          }
          var J = (t & 4) !== 0, de = !J && (e === "scroll" || e === "scrollend"), A = J ? D !== null ? D + "Capture" : null : D;
          J = [];
          for (var R = w, M; R !== null; ) {
            var L = R;
            if (M = L.stateNode, L = L.tag, L !== 5 && L !== 26 && L !== 27 || M === null || A === null || (L = hu(R, A), L != null && J.push(
              Pu(R, L, M)
            )), de) break;
            R = R.return;
          }
          0 < J.length && (D = new z(
            D,
            Q,
            null,
            n,
            j
          ), B.push({ event: D, listeners: J }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (z = e === "mouseover" || e === "pointerover", D = e === "mouseout" || e === "pointerout", z && n !== Mo && (Q = n.relatedTarget || n.fromElement) && (Hl(Q) || Q[fa]))
            break e;
          (D || z) && (Q = j.window === j ? j : (z = j.ownerDocument) ? z.defaultView || z.parentWindow : window, D ? (z = n.relatedTarget || n.toElement, D = w, z = z ? Hl(z) : null, z !== null && (de = f(z), J = z.tag, z !== de || J !== 5 && J !== 27 && J !== 6) && (z = null)) : (D = null, z = w), D !== z && (J = lg, L = "onMouseLeave", A = "onMouseEnter", R = "mouse", (e === "pointerout" || e === "pointerover") && (J = ug, L = "onPointerLeave", A = "onPointerEnter", R = "pointer"), de = D == null ? Q : pu(D), M = z == null ? Q : pu(z), Q = new J(
            L,
            R + "leave",
            D,
            n,
            j
          ), Q.target = de, Q.relatedTarget = M, L = null, Hl(j) === w && (J = new J(
            A,
            R + "enter",
            z,
            n,
            j
          ), J.target = M, J.relatedTarget = de, L = J), de = L, J = D && z ? Y(
            D,
            z,
            oE
          ) : null, D !== null && tp(
            B,
            Q,
            D,
            J,
            !1
          ), z !== null && de !== null && tp(
            B,
            de,
            z,
            J,
            !0
          )));
        }
        e: {
          if (D = w ? pu(w) : window, z = D.nodeName && D.nodeName.toLowerCase(), z === "select" || z === "input" && D.type === "file")
            var K = gg;
          else if (fg(D))
            if (vg)
              K = d1;
            else {
              K = s1;
              var ye = c1;
            }
          else
            z = D.nodeName, !z || z.toLowerCase() !== "input" || D.type !== "checkbox" && D.type !== "radio" ? w && No(w.elementType) && (K = gg) : K = f1;
          if (K && (K = K(e, w))) {
            dg(
              B,
              K,
              n,
              j
            );
            break e;
          }
          ye && ye(e, D, w);
        }
        switch (ye = w ? pu(w) : window, e) {
          case "focusin":
            (fg(ye) || ye.contentEditable === "true") && (Ea = ye, Qo = w, Ru = null);
            break;
          case "focusout":
            Ru = Qo = Ea = null;
            break;
          case "mousedown":
            Zo = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Zo = !1, _g(B, n, j);
            break;
          case "selectionchange":
            if (v1) break;
          case "keydown":
          case "keyup":
            _g(B, n, j);
        }
        var W;
        if ($o)
          e: {
            switch (e) {
              case "compositionstart":
                var ae = "onCompositionStart";
                break e;
              case "compositionend":
                ae = "onCompositionEnd";
                break e;
              case "compositionupdate":
                ae = "onCompositionUpdate";
                break e;
            }
            ae = void 0;
          }
        else
          Sa ? cg(e, n) && (ae = "onCompositionEnd") : e === "keydown" && n.keyCode === 229 && (ae = "onCompositionStart");
        ae && (ig && n.locale !== "ko" && (Sa || ae !== "onCompositionStart" ? ae === "onCompositionEnd" && Sa && (W = tg()) : (tl = j, Ho = "value" in tl ? tl.value : tl.textContent, Sa = !0)), ye = Nr(w, ae), 0 < ye.length && (ae = new ag(
          ae,
          e,
          null,
          n,
          j
        ), B.push({ event: ae, listeners: ye }), W ? ae.data = W : (W = sg(n), W !== null && (ae.data = W)))), (W = a1 ? u1(e, n) : i1(e, n)) && (ae = Nr(w, "onBeforeInput"), 0 < ae.length && (ye = new ag(
          "onBeforeInput",
          "beforeinput",
          null,
          n,
          j
        ), B.push({
          event: ye,
          listeners: ae
        }), ye.data = W)), aE(
          B,
          e,
          w,
          n,
          j
        );
      }
      Wm(B, t);
    });
  }
  function Pu(e, t, n) {
    return {
      instance: e,
      listener: t,
      currentTarget: n
    };
  }
  function Nr(e, t) {
    for (var n = t + "Capture", a = []; e !== null; ) {
      var r = e, c = r.stateNode;
      if (r = r.tag, r !== 5 && r !== 26 && r !== 27 || c === null || (r = hu(e, n), r != null && a.unshift(
        Pu(e, r, c)
      ), r = hu(e, t), r != null && a.push(
        Pu(e, r, c)
      )), e.tag === 3) return a;
      e = e.return;
    }
    return [];
  }
  function oE(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function tp(e, t, n, a, r) {
    for (var c = t._reactName, d = []; n !== null && n !== a; ) {
      var m = n, C = m.alternate, w = m.stateNode;
      if (m = m.tag, C !== null && C === a) break;
      m !== 5 && m !== 26 && m !== 27 || w === null || (C = w, r ? (w = hu(n, c), w != null && d.unshift(
        Pu(n, w, C)
      )) : r || (w = hu(n, c), w != null && d.push(
        Pu(n, w, C)
      ))), n = n.return;
    }
    d.length !== 0 && e.push({ event: t, listeners: d });
  }
  var cE = /\r\n?/g, sE = /\u0000|\uFFFD/g;
  function np(e) {
    return (typeof e == "string" ? e : "" + e).replace(cE, `
`).replace(sE, "");
  }
  function lp(e, t) {
    return t = np(t), np(e) === t;
  }
  function we(e, t, n, a, r, c) {
    switch (n) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || pa(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && pa(e, "" + a);
        else return;
        break;
      case "className":
        xi(e, "class", a);
        break;
      case "tabIndex":
        xi(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        xi(e, n, a);
        break;
      case "style":
        kd(e, a, c);
        return;
      case "data":
        if (t !== "object") {
          xi(e, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || n !== "href")) {
          e.removeAttribute(n);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(n);
          break;
        }
        a = Ri(a), e.setAttribute(n, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          e.setAttribute(
            n,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof c == "function" && (n === "formAction" ? (t !== "input" && we(e, t, "name", r.name, r, null), we(
            e,
            t,
            "formEncType",
            r.formEncType,
            r,
            null
          ), we(
            e,
            t,
            "formMethod",
            r.formMethod,
            r,
            null
          ), we(
            e,
            t,
            "formTarget",
            r.formTarget,
            r,
            null
          )) : (we(e, t, "encType", r.encType, r, null), we(e, t, "method", r.method, r, null), we(e, t, "target", r.target, r, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(n);
          break;
        }
        a = Ri(a), e.setAttribute(n, a);
        break;
      case "onClick":
        a != null && (e.onclick = un);
        return;
      case "onScroll":
        a != null && pe("scroll", e);
        return;
      case "onScrollEnd":
        a != null && pe("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(o(61));
          if (n = a.__html, n != null) {
            if (r.children != null) throw Error(o(60));
            (c != null ? c.__html : void 0) !== n && (e.innerHTML = n);
          }
        }
        break;
      case "multiple":
        e.multiple = a && typeof a != "function" && typeof a != "symbol";
        break;
      case "muted":
        e.muted = a && typeof a != "function" && typeof a != "symbol";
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
        if (a == null || typeof a == "function" || typeof a == "boolean" || typeof a == "symbol") {
          e.removeAttribute("xlink:href");
          break;
        }
        n = Ri(a), e.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          n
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
        a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(n, a) : e.removeAttribute(n);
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
        a && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(n, "") : e.removeAttribute(n);
        break;
      case "capture":
      case "download":
        a === !0 ? e.setAttribute(n, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(n, a) : e.removeAttribute(n);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? e.setAttribute(n, a) : e.removeAttribute(n);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? e.removeAttribute(n) : e.setAttribute(n, a);
        break;
      case "popover":
        pe("beforetoggle", e), pe("toggle", e), Ci(e, "popover", a);
        break;
      case "xlinkActuate":
        On(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        On(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        On(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        On(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        On(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        On(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        On(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        On(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        On(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        Ci(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < n.length) || n[0] !== "o" && n[0] !== "O" || n[1] !== "n" && n[1] !== "N")
          n = AS.get(n) || n, Ci(e, n, a);
        else return;
    }
    Ce = !0;
  }
  function As(e, t, n, a, r, c) {
    switch (n) {
      case "style":
        kd(e, a, c);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(o(61));
          if (n = a.__html, n != null) {
            if (r.children != null) throw Error(o(60));
            (c != null ? c.__html : void 0) !== n && (e.innerHTML = n);
          }
        }
        break;
      case "children":
        if (typeof a == "string") pa(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          pa(e, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && pe("scroll", e);
        return;
      case "onScrollEnd":
        a != null && pe("scrollend", e);
        return;
      case "onClick":
        a != null && (e.onclick = un);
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
        if (!qd.hasOwnProperty(n))
          e: {
            if (n[0] === "o" && n[1] === "n" && (r = n.endsWith("Capture"), c = n.slice(2, r ? n.length - 7 : void 0), t = e[pt] || null, t = t != null ? t[n] : null, typeof t == "function" && e.removeEventListener(c, t, r), typeof a == "function")) {
              typeof t != "function" && t !== null && (n in e ? e[n] = null : e.hasAttribute(n) && e.removeAttribute(n)), e.addEventListener(c, a, r);
              break e;
            }
            Ce = !0, n in e ? e[n] = a : a === !0 ? e.setAttribute(n, "") : Ci(e, n, a);
          }
        return;
    }
    Ce = !0;
  }
  function it(e, t, n) {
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
        pe("error", e), pe("load", e);
        var a = !1, r = !1, c;
        for (c in n)
          if (n.hasOwnProperty(c)) {
            var d = n[c];
            if (d != null)
              switch (c) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  r = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(o(137, t));
                default:
                  we(e, t, c, d, n, null);
              }
          }
        r && we(e, t, "srcSet", n.srcSet, n, null), a && we(e, t, "src", n.src, n, null);
        return;
      case "input":
        pe("invalid", e);
        var m = c = d = r = null, C = null, w = null;
        for (a in n)
          if (n.hasOwnProperty(a)) {
            var j = n[a];
            if (j != null)
              switch (a) {
                case "name":
                  r = j;
                  break;
                case "type":
                  d = j;
                  break;
                case "checked":
                  C = j;
                  break;
                case "defaultChecked":
                  w = j;
                  break;
                case "value":
                  c = j;
                  break;
                case "defaultValue":
                  m = j;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (j != null)
                    throw Error(o(137, t));
                  break;
                default:
                  we(e, t, a, j, n, null);
              }
          }
        Kd(
          e,
          c,
          m,
          C,
          w,
          d,
          r,
          !1
        );
        return;
      case "select":
        pe("invalid", e), a = d = c = null;
        for (r in n)
          if (n.hasOwnProperty(r) && (m = n[r], m != null))
            switch (r) {
              case "value":
                c = m;
                break;
              case "defaultValue":
                d = m;
                break;
              case "multiple":
                a = m;
              default:
                we(e, t, r, m, n, null);
            }
        t = c, n = d, e.multiple = !!a, t != null ? ma(e, !!a, t, !1) : n != null && ma(e, !!a, n, !0);
        return;
      case "textarea":
        pe("invalid", e), c = r = a = null;
        for (d in n)
          if (n.hasOwnProperty(d) && (m = n[d], m != null))
            switch (d) {
              case "value":
                a = m;
                break;
              case "defaultValue":
                r = m;
                break;
              case "children":
                c = m;
                break;
              case "dangerouslySetInnerHTML":
                if (m != null) throw Error(o(91));
                break;
              default:
                we(e, t, d, m, n, null);
            }
        Pd(e, a, r, c);
        return;
      case "option":
        for (C in n)
          if (n.hasOwnProperty(C) && (a = n[C], a != null))
            switch (C) {
              case "selected":
                e.selected = a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                we(e, t, C, a, n, null);
            }
        return;
      case "dialog":
        pe("beforetoggle", e), pe("toggle", e), pe("cancel", e), pe("close", e);
        break;
      case "iframe":
      case "object":
        pe("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < Iu.length; a++)
          pe(Iu[a], e);
        break;
      case "image":
        pe("error", e), pe("load", e);
        break;
      case "details":
        pe("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        pe("error", e), pe("load", e);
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
        for (w in n)
          if (n.hasOwnProperty(w) && (a = n[w], a != null))
            switch (w) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(o(137, t));
              default:
                we(e, t, w, a, n, null);
            }
        return;
      default:
        if (No(t)) {
          for (j in n)
            n.hasOwnProperty(j) && (a = n[j], a !== void 0 && As(
              e,
              t,
              j,
              a,
              n,
              void 0
            ));
          return;
        }
    }
    for (m in n)
      n.hasOwnProperty(m) && (a = n[m], a != null && we(e, t, m, a, n, null));
  }
  var fE = {};
  function dE(e, t, n, a) {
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
        var r = null, c = null, d = null, m = null, C = null, w = null, j = null;
        for (z in n) {
          var B = n[z];
          if (n.hasOwnProperty(z) && B != null)
            switch (z) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                C = B;
              default:
                a.hasOwnProperty(z) || we(e, t, z, null, a, B);
            }
        }
        for (var D in a) {
          var z = a[D];
          if (B = n[D], a.hasOwnProperty(D) && (z != null || B != null))
            switch (D) {
              case "type":
                z !== B && (Ce = !0), c = z;
                break;
              case "name":
                z !== B && (Ce = !0), r = z;
                break;
              case "checked":
                z !== B && (Ce = !0), w = z;
                break;
              case "defaultChecked":
                z !== B && (Ce = !0), j = z;
                break;
              case "value":
                z !== B && (Ce = !0), d = z;
                break;
              case "defaultValue":
                z !== B && (Ce = !0), m = z;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (z != null)
                  throw Error(o(137, t));
                break;
              default:
                z !== B && we(
                  e,
                  t,
                  D,
                  z,
                  a,
                  B
                );
            }
        }
        Ao(
          e,
          d,
          m,
          C,
          w,
          j,
          c,
          r
        );
        return;
      case "select":
        z = d = m = D = null;
        for (c in n)
          if (C = n[c], n.hasOwnProperty(c) && C != null)
            switch (c) {
              case "value":
                break;
              case "multiple":
                z = C;
              default:
                a.hasOwnProperty(c) || we(
                  e,
                  t,
                  c,
                  null,
                  a,
                  C
                );
            }
        for (r in a)
          if (c = a[r], C = n[r], a.hasOwnProperty(r) && (c != null || C != null))
            switch (r) {
              case "value":
                c !== C && (Ce = !0), D = c;
                break;
              case "defaultValue":
                c !== C && (Ce = !0), m = c;
                break;
              case "multiple":
                c !== C && (Ce = !0), d = c;
              default:
                c !== C && we(
                  e,
                  t,
                  r,
                  c,
                  a,
                  C
                );
            }
        t = m, n = d, a = z, D != null ? ma(e, !!n, D, !1) : !!a != !!n && (t != null ? ma(e, !!n, t, !0) : ma(e, !!n, n ? [] : "", !1));
        return;
      case "textarea":
        z = D = null;
        for (m in n)
          if (r = n[m], n.hasOwnProperty(m) && r != null && !a.hasOwnProperty(m))
            switch (m) {
              case "value":
                break;
              case "children":
                break;
              default:
                we(e, t, m, null, a, r);
            }
        for (d in a)
          if (r = a[d], c = n[d], a.hasOwnProperty(d) && (r != null || c != null))
            switch (d) {
              case "value":
                r !== c && (Ce = !0), D = r;
                break;
              case "defaultValue":
                r !== c && (Ce = !0), z = r;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (r != null) throw Error(o(91));
                break;
              default:
                r !== c && we(e, t, d, r, a, c);
            }
        Id(e, D, z);
        return;
      case "option":
        for (var Q in n)
          if (D = n[Q], n.hasOwnProperty(Q) && D != null && !a.hasOwnProperty(Q))
            switch (Q) {
              case "selected":
                e.selected = !1;
                break;
              default:
                we(
                  e,
                  t,
                  Q,
                  null,
                  a,
                  D
                );
            }
        for (C in a)
          if (D = a[C], z = n[C], a.hasOwnProperty(C) && D !== z && (D != null || z != null))
            switch (C) {
              case "selected":
                D !== z && (Ce = !0), e.selected = D && typeof D != "function" && typeof D != "symbol";
                break;
              default:
                we(
                  e,
                  t,
                  C,
                  D,
                  a,
                  z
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
        for (var J in n)
          D = n[J], n.hasOwnProperty(J) && D != null && !a.hasOwnProperty(J) && we(e, t, J, null, a, D);
        for (w in a)
          if (D = a[w], z = n[w], a.hasOwnProperty(w) && D !== z && (D != null || z != null))
            switch (w) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (D != null)
                  throw Error(o(137, t));
                break;
              default:
                we(
                  e,
                  t,
                  w,
                  D,
                  a,
                  z
                );
            }
        return;
      default:
        if (No(t)) {
          for (var de in n)
            D = n[de], n.hasOwnProperty(de) && D !== void 0 && !a.hasOwnProperty(de) && As(
              e,
              t,
              de,
              void 0,
              a,
              D
            );
          for (j in a)
            D = a[j], z = n[j], !a.hasOwnProperty(j) || D === z || D === void 0 && z === void 0 || As(
              e,
              t,
              j,
              D,
              a,
              z
            );
          return;
        }
    }
    for (var A in n)
      D = n[A], n.hasOwnProperty(A) && D != null && !a.hasOwnProperty(A) && we(e, t, A, null, a, D);
    for (B in a)
      D = a[B], z = n[B], !a.hasOwnProperty(B) || D === z || D == null && z == null || we(e, t, B, D, a, z);
  }
  function ap(e) {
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
  function gE() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, n = performance.getEntriesByType("resource"), a = 0; a < n.length; a++) {
        var r = n[a], c = r.transferSize, d = r.initiatorType, m = r.duration;
        if (c && m && ap(d)) {
          for (d = 0, m = r.responseEnd, a += 1; a < n.length; a++) {
            var C = n[a], w = C.startTime;
            if (w > m) break;
            var j = C.transferSize, B = C.initiatorType;
            j && ap(B) && (C = C.responseEnd, d += j * (C < m ? 1 : (m - w) / (C - w)));
          }
          if (--a, t += 8 * (c + d) / (r.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var ws = null, Ns = null;
  function Ju(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function up(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function ip(e, t) {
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
  function rp(e, t, n, a) {
    return n = Ju(
      n
    ).createElement(e), n[tt] = a, n[pt] = t, it(n, e, t), Pe(n), n;
  }
  function Ms(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var zs = null;
  function vE() {
    var e = window.event;
    return e && e.type === "popstate" ? e === zs ? !1 : (zs = e, !0) : (zs = null, !1);
  }
  var js = typeof setTimeout == "function" ? setTimeout : void 0, mE = typeof clearTimeout == "function" ? clearTimeout : void 0, op = typeof Promise == "function" ? Promise : void 0, cp = typeof requestAnimationFrame == "function" ? requestAnimationFrame : js, pE = typeof queueMicrotask == "function" ? queueMicrotask : typeof op < "u" ? function(e) {
    return op.resolve(null).then(e).catch(hE);
  } : js;
  function hE(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function bl(e) {
    return e === "head";
  }
  function sp(e, t) {
    var n = t, a = 0;
    do {
      var r = n.nextSibling;
      if (e.removeChild(n), r && r.nodeType === 8)
        if (n = r.data, n === "/$" || n === "/&") {
          if (a === 0) {
            e.removeChild(r), Wa(t);
            return;
          }
          a--;
        } else if (n === "$" || n === "$?" || n === "$~" || n === "$!" || n === "&")
          a++;
        else if (n === "html")
          qs(
            e.ownerDocument.documentElement
          );
        else if (n === "head") {
          n = e.ownerDocument.head, qs(n);
          for (var c = n.firstChild; c; ) {
            var d = c.nextSibling, m = c.nodeName;
            c[mu] || m === "SCRIPT" || m === "STYLE" || m === "LINK" && c.rel.toLowerCase() === "stylesheet" || n.removeChild(c), c = d;
          }
        } else
          n === "body" && qs(e.ownerDocument.body);
      n = r;
    } while (n);
    Wa(t);
  }
  function fp(e, t) {
    var n = e;
    e = 0;
    do {
      var a = n.nextSibling;
      if (n.nodeType === 1 ? t ? (n._stashedDisplay = n.style.display, n.style.display = "none") : (n.style.display = n._stashedDisplay || "", n.getAttribute("style") === "" && n.removeAttribute("style")) : n.nodeType === 3 && (t ? (n._stashedText = n.nodeValue, n.nodeValue = "") : n.nodeValue = n._stashedText || ""), a && a.nodeType === 8)
        if (n = a.data, n === "/$") {
          if (e === 0) break;
          e--;
        } else
          n !== "$" && n !== "$?" && n !== "$~" && n !== "$!" || e++;
      n = a;
    } while (n);
  }
  function dp(e, t, n) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, n != null && (e.style.viewTransitionClass = n), n = getComputedStyle(e), n.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var a = 1;
      else
        for (var r = a = 0; r < t.length; r++) {
          var c = t[r];
          0 < c.width && 0 < c.height && a++;
        }
      a === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + n.paddingTop, e.marginBottom = "-" + n.paddingBottom);
    }
  }
  function gp(e, t) {
    e = e.style, t = t.style;
    var n = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), n = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = n == null || typeof n == "boolean" ? "" : ("" + n).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (n = t.display, e.display = n == null || typeof n == "boolean" ? "" : n, n = t.margin, n != null ? e.margin = n : (n = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = n == null || typeof n == "boolean" ? "" : n, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function yE(e, t, n) {
    return n = n.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= n.innerHeight && e.left <= n.innerWidth
    };
  }
  function Us(e) {
    var t = e.getBoundingClientRect(), n = getComputedStyle(e);
    return yE(t, n, e);
  }
  function SE(e) {
    return e.documentElement.clientHeight;
  }
  function EE(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function bE(e, t, n, a, r, c, d, m, C) {
    var w = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var j = w.startViewTransition({
        update: function() {
          var D = w.defaultView, z = D.navigation && D.navigation.transition, Q = w.fonts.status;
          a();
          var J = [];
          if (Q === "loaded" && (SE(w), w.fonts.status === "loading" && J.push(w.fonts.ready)), Q = J.length, e !== null)
            for (var de = e.suspenseyImages, A = 0, R = 0; R < de.length; R++) {
              var M = de[R];
              if (!M.complete) {
                var L = M.getBoundingClientRect();
                if (0 < L.bottom && 0 < L.right && L.top < D.innerHeight && L.left < D.innerWidth) {
                  if (A += jp(M), A > jr) {
                    J.length = Q;
                    break;
                  }
                  M = new Promise(
                    EE.bind(M)
                  ), J.push(M);
                }
              }
            }
          if (0 < J.length)
            return D = Promise.race([
              Promise.all(J),
              new Promise(function(K) {
                return setTimeout(K, 500);
              })
            ]).then(r, r), (z ? Promise.allSettled([z.finished, D]) : D).then(c, c);
          if (r(), z)
            return z.finished.then(
              c,
              c
            );
          c();
        },
        types: n
      });
      w.__reactViewTransition = j;
      var B = [];
      return j.ready.then(
        function() {
          for (var D = w.documentElement.getAnimations({
            subtree: !0
          }), z = 0; z < D.length; z++) {
            var Q = D[z], J = Q.effect, de = J.pseudoElement;
            if (de != null && de.startsWith("::view-transition")) {
              B.push(Q), Q = J.getKeyframes();
              for (var A = de = void 0, R = !0, M = 0; M < Q.length; M++) {
                var L = Q[M], K = L.width;
                if (de === void 0) de = K;
                else if (de !== K) {
                  R = !1;
                  break;
                }
                if (K = L.height, A === void 0) A = K;
                else if (A !== K) {
                  R = !1;
                  break;
                }
                delete L.width, delete L.height, L.transform === "none" && delete L.transform;
              }
              R && de !== void 0 && A !== void 0 && (J.setKeyframes(Q), R = getComputedStyle(
                J.target,
                J.pseudoElement
              ), R.width !== de || R.height !== A) && (R = Q[0], R.width = de, R.height = A, R = Q[Q.length - 1], R.width = de, R.height = A, J.setKeyframes(Q));
            }
          }
          d();
        },
        function(D) {
          w.__reactViewTransition === j && (w.__reactViewTransition = null);
          try {
            if (typeof D == "object" && D !== null)
              switch (D.name) {
                case "InvalidStateError":
                  (D.message === "View transition was skipped because document visibility state is hidden." || D.message === "Skipping view transition because document visibility state has become hidden." || D.message === "Skipping view transition because viewport size changed." || D.message === "Transition was aborted because of invalid state") && (D = null);
              }
            D !== null && C(D);
          } finally {
            a(), r(), d();
          }
        }
      ), j.finished.finally(function() {
        for (var D = 0; D < B.length; D++)
          B[D].cancel();
        w.__reactViewTransition === j && (w.__reactViewTransition = null), m();
      }), j;
    } catch {
      return a(), r(), d(), null;
    }
  }
  function la(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  la.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : G({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, la.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, n = e.getAnimations({ subtree: !0 }), a = [], r = 0; r < n.length; r++) {
      var c = n[r].effect;
      c !== null && c.target === e && c.pseudoElement === t && a.push(n[r]);
    }
    return a;
  }, la.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function vp(e) {
    return {
      name: e,
      group: new la("group", e),
      imagePair: new la("image-pair", e),
      old: new la("old", e),
      new: new la("new", e)
    };
  }
  function zt(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  zt.prototype.addEventListener = function(e, t, n) {
    var a = null, r = null;
    if (!(n != null && typeof n != "boolean" && (a = n.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var c = this._eventListeners;
      if (pp(c, e, t, n) === -1) {
        var d = this, m = t;
        n != null && typeof n != "boolean" && n.once === !0 && (m = function(C) {
          d.removeEventListener(
            e,
            t,
            n
          ), typeof t == "function" ? t.call(this, C) : t.handleEvent(C);
        }), a !== null && (r = d.removeEventListener.bind(
          d,
          e,
          t,
          n
        ), a.addEventListener("abort", r, { once: !0 }), r = a.removeEventListener.bind(a, "abort", r)), a = Za(n), c.push({
          type: e,
          listener: t,
          optionsOrUseCapture: n,
          attachedListener: m,
          cleanup: r
        }), h(
          this._fragmentFiber.child,
          !1,
          _E,
          e,
          m,
          a
        );
      }
      this._eventListeners = c;
    }
  };
  function _E(e, t, n, a) {
    return U(e).addEventListener(
      t,
      n,
      a
    ), !1;
  }
  zt.prototype.removeEventListener = function(e, t, n) {
    var a = this._eventListeners;
    if (a !== null && (t = pp(
      a,
      e,
      t,
      n
    ), t !== -1)) {
      var r = a[t];
      n = r.attachedListener;
      var c = r.cleanup;
      r = Za(r.optionsOrUseCapture), h(
        this._fragmentFiber.child,
        !1,
        CE,
        e,
        n,
        r
      ), a.splice(t, 1), c !== null && c();
    }
  };
  function CE(e, t, n, a) {
    return U(e).removeEventListener(
      t,
      n,
      a
    ), !1;
  }
  function Za(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function mp(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function pp(e, t, n, a) {
    if (e.length === 0) return -1;
    a = mp(a);
    for (var r = 0; r < e.length; r++) {
      var c = e[r];
      if (c.type === t && c.listener === n && mp(c.optionsOrUseCapture) === a)
        return r;
    }
    return -1;
  }
  zt.prototype.dispatchEvent = function(e) {
    var t = _(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = U(t);
    var n = this._eventListeners;
    if (n !== null && 0 < n.length || !e.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (n)
        for (var r = 0; r < n.length; r++) {
          var c = n[r];
          a.addEventListener(
            c.type,
            c.attachedListener,
            Za(c.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), e = a.dispatchEvent(e), n)
        for (r = 0; r < n.length; r++)
          c = n[r], a.removeEventListener(
            c.type,
            c.attachedListener,
            Za(c.optionsOrUseCapture)
          );
      return t.removeChild(a), e;
    }
    return t.dispatchEvent(e);
  }, zt.prototype.focus = function(e) {
    h(
      this._fragmentFiber.child,
      !0,
      hp,
      e,
      void 0,
      void 0
    );
  };
  function hp(e, t) {
    return e.tag === 6 ? !1 : (e = U(e), UE(e, t));
  }
  zt.prototype.focusLast = function(e) {
    var t = [];
    h(
      this._fragmentFiber.child,
      !0,
      Hs,
      t,
      void 0,
      void 0
    );
    for (var n = t.length - 1; 0 <= n && !hp(t[n], e); n--) ;
  };
  function Hs(e, t) {
    return t.push(e), !1;
  }
  zt.prototype.blur = function() {
    var e = _(
      this._fragmentFiber
    );
    e !== null && (e = U(e), e = Ju(e).activeElement, e !== null && h(
      this._fragmentFiber.child,
      !1,
      xE,
      e,
      void 0,
      void 0
    ));
  };
  function xE(e, t) {
    return e.tag === 6 ? !1 : (e = U(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  zt.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), h(
      this._fragmentFiber.child,
      !1,
      RE,
      e,
      void 0,
      void 0
    );
  };
  function RE(e, t) {
    return e.tag === 6 || (e = U(e), t.observe(e)), !1;
  }
  zt.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), h(
        this._fragmentFiber.child,
        !1,
        TE,
        e,
        void 0,
        void 0
      );
      for (var n = t = 0; n < Jt.length; n++) {
        var a = Jt[n];
        a.fragmentInstance === this && a.observer === e ? e.unobserve(a.instance) : Jt[t++] = a;
      }
      Jt.length = t;
    }
  };
  function TE(e, t) {
    return e.tag === 6 || (e = U(e), t.unobserve(e)), !1;
  }
  var Jt = [], Vs = !1;
  function DE(e, t, n) {
    Jt.push({
      fragmentInstance: e,
      observer: t,
      instance: n
    }), Vs || (Vs = !0, HE(function() {
      Vs = !1;
      var a = Jt;
      Jt = [];
      for (var r = 0; r < a.length; r++) {
        var c = a[r];
        c.observer.unobserve(c.instance);
      }
    }));
  }
  zt.prototype.getClientRects = function() {
    var e = [];
    return h(
      this._fragmentFiber.child,
      !1,
      OE,
      e,
      void 0,
      void 0
    ), e;
  };
  function OE(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var n = e.ownerDocument.createRange();
      n.selectNodeContents(e), t.push.apply(t, n.getClientRects());
    } else
      e = U(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  zt.prototype.getRootNode = function(e) {
    var t = _(
      this._fragmentFiber
    );
    return t === null ? this : U(t).getRootNode(e);
  }, zt.prototype.compareDocumentPosition = function(e) {
    var t = _(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var n = [];
    h(
      this._fragmentFiber.child,
      !1,
      Hs,
      n,
      void 0,
      void 0
    );
    var a = U(t);
    if (n.length === 0) {
      if (n = a, x(this._fragmentFiber)) {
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
        t != null && (n = t);
      }
      t = this._fragmentFiber;
      var r = a = n.compareDocumentPosition(e);
      return n === e ? r = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (n = N(t)[1], n === null ? r = Node.DOCUMENT_POSITION_PRECEDING : (e = U(n).compareDocumentPosition(
        e
      ), r = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), r |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = U(n[0]), r = U(n[n.length - 1]);
    var c = x(this._fragmentFiber) ? t.parentElement : a;
    if (c == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = c.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, c = c.compareDocumentPosition(r) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var d = t.compareDocumentPosition(e), m = r.compareDocumentPosition(e), C = d & Node.DOCUMENT_POSITION_CONTAINED_BY || m & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return m = a && c && d & Node.DOCUMENT_POSITION_FOLLOWING && m & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === e || c && r === e || C || m ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === e || !c && r === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : d, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || AE(
      t,
      this._fragmentFiber,
      n[0],
      n[n.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function AE(e, t, n, a, r) {
    var c = Hl(r);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (n = !!c)
        e: {
          for (; c !== null; ) {
            if (c.tag === 7 && (c === t || c.alternate === t)) {
              n = !0;
              break e;
            }
            c = c.return;
          }
          n = !1;
        }
      return n;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (c === null)
        return c = r.ownerDocument, r === c || r === c.documentElement || r === c.body;
      e: {
        for (c = t, t = _(t); c !== null; ) {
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
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!c) && !(t = c === n) && (t = Y(
      n,
      c,
      V
    ), t === null ? t = !1 : (h(
      t,
      !0,
      q,
      c,
      n
    ), c = H, H = null, t = c !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!c) && !(t = c === a) && (t = Y(
      a,
      c,
      V
    ), t === null ? t = !1 : (h(
      t,
      !0,
      I,
      c,
      a
    ), c = H, Z = H = null, t = c !== null)), t) : !1;
  }
  function yp(e, t) {
    var n = e.ownerDocument.createRange();
    n.selectNodeContents(e), e = n.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  zt.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(o(566));
    var t = [];
    h(
      this._fragmentFiber.child,
      !1,
      Hs,
      t,
      void 0,
      void 0
    );
    var n = e !== !1;
    if (t.length === 0) {
      var a = N(
        this._fragmentFiber
      );
      if (a = n ? a[1] || a[0] || _(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        e = U(a), yp(e, n);
        return;
      }
      if (a = U(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          n = "host" in a ? a.host : null, n !== null && n.scrollIntoView(e);
          return;
        }
        a.scrollIntoView(e);
      }
    }
    for (a = n ? t.length - 1 : 0; a !== (n ? -1 : t.length); ) {
      var r = t[a];
      r.tag === 6 ? (r = U(r), yp(r, n)) : U(r).scrollIntoView(e), a += n ? -1 : 1;
    }
  };
  function wE(e, t) {
    return e = U(e), Sp(e, t), !1;
  }
  function Sp(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function Ep(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var r = n[a];
        e.addEventListener(
          r.type,
          r.attachedListener,
          Za(r.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(c) {
      for (var d = 0, m = 0; m < Jt.length; m++) {
        var C = Jt[m];
        (C.fragmentInstance !== t || C.observer !== c || C.instance !== e) && (Jt[d++] = C);
      }
      Jt.length = d, c.observe(e);
    }), Sp(e, t));
  }
  function NE(e, t) {
    var n = t._eventListeners;
    if (n !== null)
      for (var a = 0; a < n.length; a++) {
        var r = n[a];
        e.removeEventListener(
          r.type,
          r.attachedListener,
          Za(r.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (n = t._observers, n !== null && n.forEach(function(c) {
      typeof c.rootMargin == "string" ? DE(
        t,
        c,
        e
      ) : c.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function Ls(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var n = t;
      switch (t = t.nextSibling, n.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Ls(n), _i(n);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (n.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(n);
    }
  }
  function ME(e, t, n, a) {
    for (; e.nodeType === 1; ) {
      var r = n;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (a) {
        if (!e[mu])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (c = e.getAttribute("rel"), c === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (c !== r.rel || e.getAttribute("href") !== (r.href == null || r.href === "" ? null : r.href) || e.getAttribute("crossorigin") !== (r.crossOrigin == null ? null : r.crossOrigin) || e.getAttribute("title") !== (r.title == null ? null : r.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (c = e.getAttribute("src"), (c !== (r.src == null ? null : r.src) || e.getAttribute("type") !== (r.type == null ? null : r.type) || e.getAttribute("crossorigin") !== (r.crossOrigin == null ? null : r.crossOrigin)) && c && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var c = r.name == null ? null : "" + r.name;
        if (r.type === "hidden" && e.getAttribute("name") === c)
          return e;
      } else return e;
      if (e = qt(e.nextSibling), e === null) break;
    }
    return null;
  }
  function zE(e, t, n) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !n || (e = qt(e.nextSibling), e === null)) return null;
    return e;
  }
  function bp(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = qt(e.nextSibling), e === null)) return null;
    return e;
  }
  function Bs(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function Gs(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function jE(e, t) {
    var n = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || n.readyState !== "loading")
      t();
    else {
      var a = function() {
        t(), n.removeEventListener("DOMContentLoaded", a);
      };
      n.addEventListener("DOMContentLoaded", a), e._reactRetry = a;
    }
  }
  function qt(e) {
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
  var $s = null;
  function _p(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "/$" || n === "/&") {
          if (t === 0)
            return qt(e.nextSibling);
          t--;
        } else
          n !== "$" && n !== "$!" && n !== "$?" && n !== "$~" && n !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function Cp(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var n = e.data;
        if (n === "$" || n === "$!" || n === "$?" || n === "$~" || n === "&") {
          if (t === 0) return e;
          t--;
        } else n !== "/$" && n !== "/&" || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function UE(e, t) {
    function n() {
      a = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var a = !1;
    try {
      e.ownerDocument.addEventListener("focus", n, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
    } finally {
      e.ownerDocument.removeEventListener("focus", n, !0);
    }
    return a;
  }
  function HE(e) {
    cp(function() {
      cp(function(t) {
        return e(t);
      });
    });
  }
  function xp(e, t, n) {
    switch (t = Ju(n), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(o(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(o(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(o(454));
        return e;
      default:
        throw Error(o(451));
    }
  }
  function Rp(e, t, n) {
    for (var a in n) {
      var r = n[a];
      n.hasOwnProperty(a) && r != null && we(e, t, a, null, fE, r);
    }
    n.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === un && (e.onclick = null), _i(e);
  }
  function qs(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    _i(e);
  }
  var Yt = /* @__PURE__ */ new Map(), Tp = /* @__PURE__ */ new Set();
  function ku(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var $n = oe.d;
  oe.d = {
    f: VE,
    r: LE,
    D: BE,
    C: GE,
    L: $E,
    m: qE,
    X: FE,
    S: YE,
    M: XE
  };
  function VE() {
    var e = $n.f(), t = Rr();
    return e || t;
  }
  function LE(e) {
    var t = da(e);
    t !== null && t.tag === 5 && t.type === "form" ? Ov(t) : $n.r(e);
  }
  var Ka = typeof document > "u" ? null : document;
  function Dp(e, t, n) {
    var a = Ka;
    if (a && typeof t == "string" && t) {
      var r = Ut(t);
      r = 'link[rel="' + e + '"][href="' + r + '"]', typeof n == "string" && (r += '[crossorigin="' + n + '"]'), Tp.has(r) || (Tp.add(r), e = { rel: e, crossOrigin: n, href: t }, a.querySelector(r) === null && (t = a.createElement("link"), it(t, "link", e), Pe(t), a.head.appendChild(t)));
    }
  }
  function BE(e) {
    $n.D(e), Dp("dns-prefetch", e, null);
  }
  function GE(e, t) {
    $n.C(e, t), Dp("preconnect", e, t);
  }
  function $E(e, t, n) {
    $n.L(e, t, n);
    var a = Ka;
    if (a && e && t) {
      var r = 'link[rel="preload"][as="' + Ut(t) + '"]';
      t === "image" && n && n.imageSrcSet ? (r += '[imagesrcset="' + Ut(
        n.imageSrcSet
      ) + '"]', typeof n.imageSizes == "string" && (r += '[imagesizes="' + Ut(
        n.imageSizes
      ) + '"]')) : r += '[href="' + Ut(e) + '"]';
      var c = r;
      switch (t) {
        case "style":
          c = Ia(e);
          break;
        case "script":
          c = Pa(e);
      }
      if (!(Yt.has(c) || (e = G(
        {
          rel: "preload",
          href: t === "image" && n && n.imageSrcSet ? void 0 : e,
          as: t
        },
        n
      ), Yt.set(c, e), a.querySelector(r) !== null || t === "style" && a.querySelector(Wu(c)) || t === "script" && a.querySelector(ei(c))))) {
        var d = a.createElement("link");
        it(d, "link", e), t === "style" && (d[bi] = !0, d.onload = d.onerror = function() {
          Gd(d);
        }), Pe(d), a.head.appendChild(d);
      }
    }
  }
  function qE(e, t) {
    $n.m(e, t);
    var n = Ka;
    if (n && e) {
      var a = t && typeof t.as == "string" ? t.as : "script", r = 'link[rel="modulepreload"][as="' + Ut(a) + '"][href="' + Ut(e) + '"]', c = r;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          c = Pa(e);
      }
      if (!Yt.has(c) && (e = G({ rel: "modulepreload", href: e }, t), Yt.set(c, e), n.querySelector(r) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (n.querySelector(ei(c)))
              return;
        }
        a = n.createElement("link"), it(a, "link", e), Pe(a), n.head.appendChild(a);
      }
    }
  }
  function YE(e, t, n) {
    $n.S(e, t, n);
    var a = Ka;
    if (a && e) {
      var r = ga(a).hoistableStyles, c = Ia(e);
      t = t || "default";
      var d = r.get(c);
      if (!d) {
        var m = { loading: 0, preload: null };
        if (d = a.querySelector(
          Wu(c)
        ))
          m.loading = 5;
        else {
          e = G(
            { rel: "stylesheet", href: e, "data-precedence": t },
            n
          ), (n = Yt.get(c)) && Ys(e, n);
          var C = d = a.createElement("link");
          Pe(C), it(C, "link", e), C._p = new Promise(function(w, j) {
            C.onload = w, C.onerror = j;
          }), C.addEventListener("load", function() {
            m.loading |= 1;
          }), C.addEventListener("error", function() {
            m.loading |= 2;
          }), m.loading |= 4, Mr(d, t, a);
        }
        d = {
          type: "stylesheet",
          instance: d,
          count: 1,
          state: m
        }, r.set(c, d);
      }
    }
  }
  function FE(e, t) {
    $n.X(e, t);
    var n = Ka;
    if (n && e) {
      var a = ga(n).hoistableScripts, r = Pa(e), c = a.get(r);
      c || (c = n.querySelector(ei(r)), c || (e = G({ src: e, async: !0 }, t), (t = Yt.get(r)) && Fs(e, t), c = n.createElement("script"), Pe(c), it(c, "link", e), n.head.appendChild(c)), c = {
        type: "script",
        instance: c,
        count: 1,
        state: null
      }, a.set(r, c));
    }
  }
  function XE(e, t) {
    $n.M(e, t);
    var n = Ka;
    if (n && e) {
      var a = ga(n).hoistableScripts, r = Pa(e), c = a.get(r);
      c || (c = n.querySelector(ei(r)), c || (e = G({ src: e, async: !0, type: "module" }, t), (t = Yt.get(r)) && Fs(e, t), c = n.createElement("script"), Pe(c), it(c, "link", e), n.head.appendChild(c)), c = {
        type: "script",
        instance: c,
        count: 1,
        state: null
      }, a.set(r, c));
    }
  }
  function Op(e, t, n, a) {
    var r = (r = kn.current) ? ku(r) : null;
    if (!r) throw Error(o(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof n.precedence == "string" && typeof n.href == "string" ? (n = Ia(n.href), t = ga(
          r
        ).hoistableStyles, a = t.get(n), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(n, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (n.rel === "stylesheet" && typeof n.href == "string" && typeof n.precedence == "string") {
          e = Ia(n.href);
          var c = ga(
            r
          ).hoistableStyles, d = c.get(e);
          if (d || (r = r.ownerDocument || r, d = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, c.set(e, d), (c = r.querySelector(
            Wu(e)
          )) ? c._p || (d.instance = c, d.state.loading = 5) : (c = Yt.get(e), c || (c = {
            rel: "preload",
            as: "style",
            href: n.href,
            crossOrigin: n.crossOrigin,
            integrity: n.integrity,
            media: n.media,
            hrefLang: n.hrefLang,
            referrerPolicy: n.referrerPolicy
          }, Yt.set(e, c)), QE(
            r,
            e,
            c,
            d.state
          ))), t && a === null)
            throw Error(o(528, ""));
          return d;
        }
        if (t && a !== null)
          throw Error(o(529, ""));
        return null;
      case "script":
        return t = n.async, n = n.src, typeof n == "string" && t && typeof t != "function" && typeof t != "symbol" ? (n = Pa(n), t = ga(
          r
        ).hoistableScripts, a = t.get(n), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(n, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(o(444, e));
    }
  }
  function Ia(e) {
    return 'href="' + Ut(e) + '"';
  }
  function Wu(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function Ap(e) {
    return G({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function QE(e, t, n, a) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[bi] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[bi] = !0, t.onload = t.onerror = Gd.bind(null, t), it(t, "link", n), Pe(t), e.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function Pa(e) {
    return '[src="' + Ut(e) + '"]';
  }
  function ei(e) {
    return "script[async]" + e;
  }
  function wp(e, t, n) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = e.querySelector(
            'style[data-href~="' + Ut(n.href) + '"]'
          );
          if (a)
            return t.instance = a, Pe(a), a;
          var r = G({}, n, {
            "data-href": n.href,
            "data-precedence": n.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement(
            "style"
          ), Pe(a), it(a, "style", r), Mr(a, n.precedence, e), t.instance = a;
        case "stylesheet":
          r = Ia(n.href);
          var c = e.querySelector(
            Wu(r)
          );
          if (c)
            return t.state.loading |= 4, t.instance = c, Pe(c), c;
          a = Ap(n), (r = Yt.get(r)) && Ys(a, r), c = (e.ownerDocument || e).createElement("link"), Pe(c);
          var d = c;
          return d._p = new Promise(function(m, C) {
            d.onload = m, d.onerror = C;
          }), it(c, "link", a), t.state.loading |= 4, Mr(c, n.precedence, e), t.instance = c;
        case "script":
          return c = Pa(n.src), (r = e.querySelector(
            ei(c)
          )) ? (t.instance = r, Pe(r), r) : (a = n, (r = Yt.get(c)) && (a = G({}, n), Fs(a, r)), e = e.ownerDocument || e, r = e.createElement("script"), Pe(r), it(r, "link", a), e.head.appendChild(r), t.instance = r);
        case "void":
          return null;
        default:
          throw Error(o(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, Mr(a, n.precedence, e));
    return t.instance;
  }
  function Mr(e, t, n) {
    for (var a = n.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), r = a.length ? a[a.length - 1] : null, c = r, d = 0; d < a.length; d++) {
      var m = a[d];
      if (m.dataset.precedence === t) c = m;
      else if (c !== r) break;
    }
    c ? c.parentNode.insertBefore(e, c.nextSibling) : (t = n.nodeType === 9 ? n.head : n, t.insertBefore(e, t.firstChild));
  }
  function Ys(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function Fs(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var zr = null;
  function Np(e, t, n) {
    if (zr === null) {
      var a = /* @__PURE__ */ new Map(), r = zr = /* @__PURE__ */ new Map();
      r.set(n, a);
    } else
      r = zr, a = r.get(n), a || (a = /* @__PURE__ */ new Map(), r.set(n, a));
    if (a.has(e)) return a;
    for (a.set(e, null), n = n.getElementsByTagName(e), r = 0; r < n.length; r++) {
      var c = n[r];
      if (!(c[mu] || c[tt] || e === "link" && c.getAttribute("rel") === "stylesheet") && c.namespaceURI !== "http://www.w3.org/2000/svg") {
        var d = c.getAttribute(t) || "";
        d = e + d;
        var m = a.get(d);
        m ? m.push(c) : a.set(d, [c]);
      }
    }
    return a;
  }
  function Xs(e, t, n) {
    e = e.ownerDocument || e, e.head.insertBefore(
      n,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function ZE(e, t, n) {
    if (n === 1 || t.itemProp != null) return !1;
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
  function Mp(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function zp(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function jp(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function Up(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += jp(t), e.suspenseyImages.push(t)), e = PE.bind(e), t.decode().then(e, e));
  }
  function KE(e, t, n, a) {
    if (n.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (n.state.loading & 4) === 0) {
      if (n.instance === null) {
        var r = Ia(a.href), c = t.querySelector(
          Wu(r)
        );
        if (c) {
          t = c._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = ti.bind(e), t.then(e, e)), n.state.loading |= 4, n.instance = c, Pe(c);
          return;
        }
        c = t.ownerDocument || t, a = Ap(a), (r = Yt.get(r)) && Ys(a, r), c = c.createElement("link"), Pe(c);
        var d = c;
        d._p = new Promise(function(m, C) {
          d.onload = m, d.onerror = C;
        }), it(c, "link", a), n.instance = c;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(n, t), (t = n.state.preload) && (n.state.loading & 3) === 0 && (e.count++, n = ti.bind(e), t.addEventListener("load", n), t.addEventListener("error", n));
    }
  }
  var jr = 0;
  function IE(e, t) {
    return e.stylesheets && e.count === 0 && Hr(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(n) {
      var a = setTimeout(function() {
        if (e.stylesheets && Hr(e, e.stylesheets), e.unsuspend) {
          var c = e.unsuspend;
          e.unsuspend = null, c();
        }
      }, 6e4 + t);
      0 < e.imgBytes && jr === 0 && (jr = 62500 * gE());
      var r = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Hr(e, e.stylesheets), e.unsuspend)) {
            var c = e.unsuspend;
            e.unsuspend = null, c();
          }
        },
        (e.imgBytes > jr ? 50 : 800) + t
      );
      return e.unsuspend = n, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(r);
      };
    } : null;
  }
  function Hp(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) Hr(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function ti() {
    this.count--, Hp(this);
  }
  function PE() {
    this.imgCount--, Hp(this);
  }
  var Ur = null;
  function Hr(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Ur = /* @__PURE__ */ new Map(), t.forEach(JE, e), Ur = null, ti.call(e));
  }
  function JE(e, t) {
    if (!(t.state.loading & 4)) {
      var n = Ur.get(e);
      if (n) var a = n.get(null);
      else {
        n = /* @__PURE__ */ new Map(), Ur.set(e, n);
        for (var r = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), c = 0; c < r.length; c++) {
          var d = r[c];
          (d.nodeName === "LINK" || d.getAttribute("media") !== "not all") && (n.set(d.dataset.precedence, d), a = d);
        }
        a && n.set(null, a);
      }
      r = t.instance, d = r.getAttribute("data-precedence"), c = n.get(d) || a, c === a && n.set(null, r), n.set(d, r), this.count++, a = ti.bind(this), r.addEventListener("load", a), r.addEventListener("error", a), c ? c.parentNode.insertBefore(r, c.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(r, e.firstChild)), t.state.loading |= 4;
    }
  }
  var Ja = {
    $$typeof: ue,
    Provider: null,
    Consumer: null,
    _currentValue: Tn,
    _currentValue2: Tn,
    _threadCount: 0
  };
  function kE(e, t, n, a, r, c, d, m, C) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = Ro(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = Ro(0), this.hiddenUpdates = Ro(null), this.identifierPrefix = a, this.onUncaughtError = r, this.onCaughtError = c, this.onRecoverableError = d, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = C, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function Vp(e, t, n, a, r, c, d, m, C, w, j, B) {
    return e = new kE(
      e,
      t,
      n,
      d,
      C,
      w,
      j,
      B,
      m
    ), t = 1, c === !0 && (t |= 24), c = ht(3, null, null, t), e.current = c, c.stateNode = e, t = ic(), t.refCount++, e.pooledCache = t, t.refCount++, c.memoizedState = {
      element: a,
      isDehydrated: n,
      cache: t
    }, sc(c), e;
  }
  function Lp(e) {
    return e ? (e = Ca, e) : Ca;
  }
  function Bp(e, t, n, a, r, c) {
    r = Lp(r), a.context === null ? a.context = r : a.pendingContext = r, a = cl(t), a.payload = { element: n }, c = c === void 0 ? null : c, c !== null && (a.callback = c), n = sl(e, a, t), n !== null && (bt(n, e, t), Mu(n, e, t));
  }
  function Gp(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var n = e.retryLane;
      e.retryLane = n !== 0 && n < t ? n : t;
    }
  }
  function Qs(e, t) {
    Gp(e, t), (e = e.alternate) && Gp(e, t);
  }
  function $p(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Gl(e, 67108864);
      t !== null && bt(t, e, 67108864), Qs(e, 67108864);
    }
  }
  function qp(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Mt();
      t = To(t);
      var n = Gl(e, t);
      n !== null && bt(n, e, t), Qs(e, t);
    }
  }
  var ka = !0;
  function WE(e, t, n, a) {
    var r = k.T;
    k.T = null;
    var c = oe.p;
    try {
      oe.p = 2, Zs(e, t, n, a);
    } finally {
      oe.p = c, k.T = r;
    }
  }
  function eb(e, t, n, a) {
    var r = k.T;
    k.T = null;
    var c = oe.p;
    try {
      oe.p = 8, Zs(e, t, n, a);
    } finally {
      oe.p = c, k.T = r;
    }
  }
  function Zs(e, t, n, a) {
    if (ka) {
      var r = Ks(a);
      if (r === null)
        Os(
          e,
          t,
          a,
          Vr,
          n
        ), Fp(e, a);
      else if (nb(
        r,
        e,
        t,
        n,
        a
      ))
        a.stopPropagation();
      else if (Fp(e, a), t & 4 && -1 < tb.indexOf(e)) {
        for (; r !== null; ) {
          var c = da(r);
          if (c !== null)
            switch (c.tag) {
              case 3:
                if (c = c.stateNode, c.current.memoizedState.isDehydrated) {
                  var d = Ul(c.pendingLanes);
                  if (d !== 0) {
                    var m = c;
                    for (m.pendingLanes |= 2, m.entangledLanes |= 2; d; ) {
                      var C = 1 << 31 - Rt(d);
                      m.entanglements[1] |= C, d &= ~C;
                    }
                    pn(c), (Re & 6) === 0 && (_r = Ct() + 500, Ku(0));
                  }
                }
                break;
              case 31:
              case 13:
                m = Gl(c, 2), m !== null && bt(m, c, 2), Rr(), Qs(c, 2);
            }
          if (c = Ks(a), c === null && Os(
            e,
            t,
            a,
            Vr,
            n
          ), c === r) break;
          r = c;
        }
        r !== null && a.stopPropagation();
      } else
        Os(
          e,
          t,
          a,
          null,
          n
        );
    }
  }
  function Ks(e) {
    return e = zo(e), Is(e);
  }
  var Vr = null;
  function Is(e) {
    if (Vr = null, e = Hl(e), e !== null) {
      var t = f(e);
      if (t === null) e = null;
      else {
        var n = t.tag;
        if (n === 13) {
          if (e = g(t), e !== null) return e;
          e = null;
        } else if (n === 31) {
          if (e = v(t), e !== null) return e;
          e = null;
        } else if (n === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return Vr = e, null;
  }
  function Yp(e) {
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
        switch (gS()) {
          case Od:
            return 2;
          case Ad:
            return 8;
          case pi:
          case vS:
            return 32;
          case wd:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var Ps = !1, _l = null, Cl = null, xl = null, ni = /* @__PURE__ */ new Map(), li = /* @__PURE__ */ new Map(), Rl = [], tb = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function Fp(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        _l = null;
        break;
      case "dragenter":
      case "dragleave":
        Cl = null;
        break;
      case "mouseover":
      case "mouseout":
        xl = null;
        break;
      case "pointerover":
      case "pointerout":
        ni.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        li.delete(t.pointerId);
    }
  }
  function ai(e, t, n, a, r, c) {
    return e === null || e.nativeEvent !== c ? (e = {
      blockedOn: t,
      domEventName: n,
      eventSystemFlags: a,
      nativeEvent: c,
      targetContainers: [r]
    }, t !== null && (t = da(t), t !== null && $p(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, r !== null && t.indexOf(r) === -1 && t.push(r), e);
  }
  function nb(e, t, n, a, r) {
    switch (t) {
      case "focusin":
        return _l = ai(
          _l,
          e,
          t,
          n,
          a,
          r
        ), !0;
      case "dragenter":
        return Cl = ai(
          Cl,
          e,
          t,
          n,
          a,
          r
        ), !0;
      case "mouseover":
        return xl = ai(
          xl,
          e,
          t,
          n,
          a,
          r
        ), !0;
      case "pointerover":
        var c = r.pointerId;
        return ni.set(
          c,
          ai(
            ni.get(c) || null,
            e,
            t,
            n,
            a,
            r
          )
        ), !0;
      case "gotpointercapture":
        return c = r.pointerId, li.set(
          c,
          ai(
            li.get(c) || null,
            e,
            t,
            n,
            a,
            r
          )
        ), !0;
    }
    return !1;
  }
  function Xp(e) {
    var t = Hl(e.target);
    if (t !== null) {
      var n = f(t);
      if (n !== null) {
        if (t = n.tag, t === 13) {
          if (t = g(n), t !== null) {
            e.blockedOn = t, Vd(e.priority, function() {
              qp(n);
            });
            return;
          }
        } else if (t === 31) {
          if (t = v(n), t !== null) {
            e.blockedOn = t, Vd(e.priority, function() {
              qp(n);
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
  function Lr(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var n = Ks(e.nativeEvent);
      if (n === null) {
        n = e.nativeEvent;
        var a = new n.constructor(
          n.type,
          n
        );
        Mo = a, n.target.dispatchEvent(a), Mo = null;
      } else
        return t = da(n), t !== null && $p(t), e.blockedOn = n, !1;
      t.shift();
    }
    return !0;
  }
  function Qp(e, t, n) {
    Lr(e) && n.delete(t);
  }
  function lb() {
    Ps = !1, _l !== null && Lr(_l) && (_l = null), Cl !== null && Lr(Cl) && (Cl = null), xl !== null && Lr(xl) && (xl = null), ni.forEach(Qp), li.forEach(Qp);
  }
  function Br(e, t) {
    e.blockedOn === t && (e.blockedOn = null, Ps || (Ps = !0, l.unstable_scheduleCallback(
      l.unstable_NormalPriority,
      lb
    )));
  }
  var Gr = null;
  function Zp(e) {
    Gr !== e && (Gr = e, l.unstable_scheduleCallback(
      l.unstable_NormalPriority,
      function() {
        Gr === e && (Gr = null);
        for (var t = 0; t < e.length; t += 3) {
          var n = e[t], a = e[t + 1], r = e[t + 2];
          if (typeof a != "function") {
            if (Is(a || n) === null)
              continue;
            break;
          }
          var c = da(n);
          c !== null && (e.splice(t, 3), t -= 3, Nc(
            c,
            {
              pending: !0,
              data: r,
              method: n.method,
              action: a
            },
            a,
            r
          ));
        }
      }
    ));
  }
  function Wa(e) {
    function t(C) {
      return Br(C, e);
    }
    _l !== null && Br(_l, e), Cl !== null && Br(Cl, e), xl !== null && Br(xl, e), ni.forEach(t), li.forEach(t);
    for (var n = 0; n < Rl.length; n++) {
      var a = Rl[n];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < Rl.length && (n = Rl[0], n.blockedOn === null); )
      Xp(n), n.blockedOn === null && Rl.shift();
    if (n = (e.ownerDocument || e).$$reactFormReplay, n != null)
      for (a = 0; a < n.length; a += 3) {
        var r = n[a], c = n[a + 1], d = r[pt] || null;
        if (typeof c == "function")
          d || Zp(n);
        else if (d) {
          var m = null;
          if (c && c.hasAttribute("formAction")) {
            if (r = c, d = c[pt] || null)
              m = d.formAction;
            else if (Is(r) !== null) continue;
          } else m = d.action;
          typeof m == "function" ? n[a + 1] = m : (n.splice(a, 3), a -= 3), Zp(n);
        }
      }
  }
  function Kp() {
    function e(c) {
      c.canIntercept && c.info === "react-transition" && c.intercept({
        handler: function() {
          return new Promise(function(d) {
            return r = d;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      r !== null && (r(), r = null), a || setTimeout(n, 20);
    }
    function n() {
      if (!a && !navigation.transition) {
        var c = navigation.currentEntry;
        c && c.url != null && navigation.navigate(c.url, {
          state: c.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, r = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(n, 100), function() {
        a = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), r !== null && (r(), r = null);
      };
    }
  }
  function Js(e) {
    this._internalRoot = e;
  }
  $r.prototype.render = Js.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(o(409));
    var n = t.current, a = Mt();
    Bp(n, a, e, t, null, null);
  }, $r.prototype.unmount = Js.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      Bp(e.current, 2, null, e, null, null), Rr(), t[fa] = null;
    }
  };
  function $r(e) {
    this._internalRoot = e;
  }
  $r.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = Hd();
      e = { blockedOn: null, target: e, priority: t };
      for (var n = 0; n < Rl.length && t !== 0 && t < Rl[n].priority; n++) ;
      Rl.splice(n, 0, e), n === 0 && Xp(e);
    }
  };
  var Ip = u.version;
  if (Ip !== "19.3.1")
    throw Error(
      o(
        527,
        Ip,
        "19.3.1"
      )
    );
  oe.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(o(188)) : (e = Object.keys(e).join(","), Error(o(268, e)));
    return e = S(t), e = e !== null ? E(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var ab = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: k,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var qr = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!qr.isDisabled && qr.supportsFiber)
      try {
        du = qr.inject(
          ab
        ), xt = qr;
      } catch {
      }
  }
  return ii.createRoot = function(e, t) {
    if (!s(e)) throw Error(o(299));
    var n = !1, a = "", r = Lv, c = Bv, d = Gv;
    return t != null && (t.unstable_strictMode === !0 && (n = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (r = t.onUncaughtError), t.onCaughtError !== void 0 && (c = t.onCaughtError), t.onRecoverableError !== void 0 && (d = t.onRecoverableError)), t = Vp(
      e,
      1,
      !1,
      null,
      null,
      n,
      a,
      null,
      r,
      c,
      d,
      Kp
    ), e[fa] = t.current, Ds(e), new Js(t);
  }, ii.hydrateRoot = function(e, t, n) {
    if (!s(e)) throw Error(o(299));
    var a = !1, r = "", c = Lv, d = Bv, m = Gv, C = null;
    return n != null && (n.unstable_strictMode === !0 && (a = !0), n.identifierPrefix !== void 0 && (r = n.identifierPrefix), n.onUncaughtError !== void 0 && (c = n.onUncaughtError), n.onCaughtError !== void 0 && (d = n.onCaughtError), n.onRecoverableError !== void 0 && (m = n.onRecoverableError), n.formState !== void 0 && (C = n.formState)), t = Vp(
      e,
      1,
      !0,
      t,
      n ?? null,
      a,
      r,
      C,
      c,
      d,
      m,
      Kp
    ), t.context = Lp(null), n = t.current, a = Mt(), a = To(a), r = cl(a), r.callback = null, sl(n, r, a), n = a, t.current.lanes = n, vu(t, n), pn(t), e[fa] = t.current, Ds(e), new $r(t);
  }, ii.version = "19.3.1", ii;
}
var uh;
function vb() {
  if (uh) return Ws.exports;
  uh = 1;
  function l() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(l);
      } catch (u) {
        console.error(u);
      }
  }
  return l(), Ws.exports = gb(), Ws.exports;
}
var mb = vb();
const pb = "praxis-secret", hb = {
  own: "secret.own.manage",
  tenant: "secret.tenant.manage"
};
function yb(l) {
  if (!l || typeof l.locale != "string" || typeof l.hasCapability != "function" || typeof l.request != "function")
    throw new TypeError("Praxis Secret host contract is invalid");
}
var p = Jf();
const Gh = /* @__PURE__ */ Lh(p), tn = /* @__PURE__ */ ib({
  __proto__: null,
  default: Gh
}, [p]);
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
function Ol(l, u) {
  return typeof l == "function" ? l(u) : l;
}
function jt(l, u) {
  return (i) => {
    u.setState((o) => ({
      ...o,
      [l]: Ol(i, o[l])
    }));
  };
}
function io(l) {
  return l instanceof Function;
}
function Sb(l) {
  return Array.isArray(l) && l.every((u) => typeof u == "number");
}
function Eb(l, u) {
  const i = [], o = (s) => {
    s.forEach((f) => {
      i.push(f);
      const g = u(f);
      g != null && g.length && o(g);
    });
  };
  return o(l), i;
}
function ie(l, u, i) {
  let o = [], s;
  return (f) => {
    let g;
    i.key && i.debug && (g = Date.now());
    const v = l(f);
    if (!(v.length !== o.length || v.some((E, h) => o[h] !== E)))
      return s;
    o = v;
    let S;
    if (i.key && i.debug && (S = Date.now()), s = u(...v), i == null || i.onChange == null || i.onChange(s), i.key && i.debug && i != null && i.debug()) {
      const E = Math.round((Date.now() - g) * 100) / 100, h = Math.round((Date.now() - S) * 100) / 100, _ = h / 16, x = (N, O) => {
        for (N = String(N); N.length < O; )
          N = " " + N;
        return N;
      };
      console.info(`%c⏱ ${x(h, 5)} /${x(E, 5)} ms`, `
            font-size: .6rem;
            font-weight: bold;
            color: hsl(${Math.max(0, Math.min(120 - 120 * _, 120))}deg 100% 31%);`, i == null ? void 0 : i.key);
    }
    return s;
  };
}
function re(l, u, i, o) {
  return {
    debug: () => {
      var s;
      return (s = l == null ? void 0 : l.debugAll) != null ? s : l[u];
    },
    key: !1,
    onChange: o
  };
}
function bb(l, u, i, o) {
  const s = () => {
    var g;
    return (g = f.getValue()) != null ? g : l.options.renderFallbackValue;
  }, f = {
    id: `${u.id}_${i.id}`,
    row: u,
    column: i,
    getValue: () => u.getValue(o),
    renderValue: s,
    getContext: ie(() => [l, i, u, f], (g, v, y, S) => ({
      table: g,
      column: v,
      row: y,
      cell: S,
      getValue: S.getValue,
      renderValue: S.renderValue
    }), re(l.options, "debugCells"))
  };
  return l._features.forEach((g) => {
    g.createCell == null || g.createCell(f, i, u, l);
  }, {}), f;
}
function _b(l, u, i, o) {
  var s, f;
  const v = {
    ...l._getDefaultColumnDef(),
    ...u
  }, y = v.accessorKey;
  let S = (s = (f = v.id) != null ? f : y ? typeof String.prototype.replaceAll == "function" ? y.replaceAll(".", "_") : y.replace(/\./g, "_") : void 0) != null ? s : typeof v.header == "string" ? v.header : void 0, E;
  if (v.accessorFn ? E = v.accessorFn : y && (y.includes(".") ? E = (_) => {
    let x = _;
    for (const O of y.split(".")) {
      var N;
      x = (N = x) == null ? void 0 : N[O];
    }
    return x;
  } : E = (_) => _[v.accessorKey]), !S)
    throw new Error();
  let h = {
    id: `${String(S)}`,
    accessorFn: E,
    parent: o,
    depth: i,
    columnDef: v,
    columns: [],
    getFlatColumns: ie(() => [!0], () => {
      var _;
      return [h, ...(_ = h.columns) == null ? void 0 : _.flatMap((x) => x.getFlatColumns())];
    }, re(l.options, "debugColumns")),
    getLeafColumns: ie(() => [l._getOrderColumnsFn()], (_) => {
      var x;
      if ((x = h.columns) != null && x.length) {
        let N = h.columns.flatMap((O) => O.getLeafColumns());
        return _(N);
      }
      return [h];
    }, re(l.options, "debugColumns"))
  };
  for (const _ of l._features)
    _.createColumn == null || _.createColumn(h, l);
  return h;
}
const ct = "debugHeaders";
function ih(l, u, i) {
  var o;
  let f = {
    id: (o = i.id) != null ? o : u.id,
    column: u,
    index: i.index,
    isPlaceholder: !!i.isPlaceholder,
    placeholderId: i.placeholderId,
    depth: i.depth,
    subHeaders: [],
    colSpan: 0,
    rowSpan: 0,
    headerGroup: null,
    getLeafHeaders: () => {
      const g = [], v = (y) => {
        y.subHeaders && y.subHeaders.length && y.subHeaders.map(v), g.push(y);
      };
      return v(f), g;
    },
    getContext: () => ({
      table: l,
      header: f,
      column: u
    })
  };
  return l._features.forEach((g) => {
    g.createHeader == null || g.createHeader(f, l);
  }), f;
}
const Cb = {
  createTable: (l) => {
    l.getHeaderGroups = ie(() => [l.getAllColumns(), l.getVisibleLeafColumns(), l.getState().columnPinning.left, l.getState().columnPinning.right], (u, i, o, s) => {
      var f, g;
      const v = (f = o == null ? void 0 : o.map((h) => i.find((_) => _.id === h)).filter(Boolean)) != null ? f : [], y = (g = s == null ? void 0 : s.map((h) => i.find((_) => _.id === h)).filter(Boolean)) != null ? g : [], S = i.filter((h) => !(o != null && o.includes(h.id)) && !(s != null && s.includes(h.id)));
      return Yr(u, [...v, ...S, ...y], l);
    }, re(l.options, ct)), l.getCenterHeaderGroups = ie(() => [l.getAllColumns(), l.getVisibleLeafColumns(), l.getState().columnPinning.left, l.getState().columnPinning.right], (u, i, o, s) => (i = i.filter((f) => !(o != null && o.includes(f.id)) && !(s != null && s.includes(f.id))), Yr(u, i, l, "center")), re(l.options, ct)), l.getLeftHeaderGroups = ie(() => [l.getAllColumns(), l.getVisibleLeafColumns(), l.getState().columnPinning.left], (u, i, o) => {
      var s;
      const f = (s = o == null ? void 0 : o.map((g) => i.find((v) => v.id === g)).filter(Boolean)) != null ? s : [];
      return Yr(u, f, l, "left");
    }, re(l.options, ct)), l.getRightHeaderGroups = ie(() => [l.getAllColumns(), l.getVisibleLeafColumns(), l.getState().columnPinning.right], (u, i, o) => {
      var s;
      const f = (s = o == null ? void 0 : o.map((g) => i.find((v) => v.id === g)).filter(Boolean)) != null ? s : [];
      return Yr(u, f, l, "right");
    }, re(l.options, ct)), l.getFooterGroups = ie(() => [l.getHeaderGroups()], (u) => [...u].reverse(), re(l.options, ct)), l.getLeftFooterGroups = ie(() => [l.getLeftHeaderGroups()], (u) => [...u].reverse(), re(l.options, ct)), l.getCenterFooterGroups = ie(() => [l.getCenterHeaderGroups()], (u) => [...u].reverse(), re(l.options, ct)), l.getRightFooterGroups = ie(() => [l.getRightHeaderGroups()], (u) => [...u].reverse(), re(l.options, ct)), l.getFlatHeaders = ie(() => [l.getHeaderGroups()], (u) => u.map((i) => i.headers).flat(), re(l.options, ct)), l.getLeftFlatHeaders = ie(() => [l.getLeftHeaderGroups()], (u) => u.map((i) => i.headers).flat(), re(l.options, ct)), l.getCenterFlatHeaders = ie(() => [l.getCenterHeaderGroups()], (u) => u.map((i) => i.headers).flat(), re(l.options, ct)), l.getRightFlatHeaders = ie(() => [l.getRightHeaderGroups()], (u) => u.map((i) => i.headers).flat(), re(l.options, ct)), l.getCenterLeafHeaders = ie(() => [l.getCenterFlatHeaders()], (u) => u.filter((i) => {
      var o;
      return !((o = i.subHeaders) != null && o.length);
    }), re(l.options, ct)), l.getLeftLeafHeaders = ie(() => [l.getLeftFlatHeaders()], (u) => u.filter((i) => {
      var o;
      return !((o = i.subHeaders) != null && o.length);
    }), re(l.options, ct)), l.getRightLeafHeaders = ie(() => [l.getRightFlatHeaders()], (u) => u.filter((i) => {
      var o;
      return !((o = i.subHeaders) != null && o.length);
    }), re(l.options, ct)), l.getLeafHeaders = ie(() => [l.getLeftHeaderGroups(), l.getCenterHeaderGroups(), l.getRightHeaderGroups()], (u, i, o) => {
      var s, f, g, v, y, S;
      return [...(s = (f = u[0]) == null ? void 0 : f.headers) != null ? s : [], ...(g = (v = i[0]) == null ? void 0 : v.headers) != null ? g : [], ...(y = (S = o[0]) == null ? void 0 : S.headers) != null ? y : []].map((E) => E.getLeafHeaders()).flat();
    }, re(l.options, ct));
  }
};
function Yr(l, u, i, o) {
  var s, f;
  let g = 0;
  const v = function(_, x) {
    x === void 0 && (x = 1), g = Math.max(g, x), _.filter((N) => N.getIsVisible()).forEach((N) => {
      var O;
      (O = N.columns) != null && O.length && v(N.columns, x + 1);
    }, 0);
  };
  v(l);
  let y = [];
  const S = (_, x) => {
    const N = {
      depth: x,
      id: [o, `${x}`].filter(Boolean).join("_"),
      headers: []
    }, O = [];
    _.forEach((U) => {
      const H = [...O].reverse()[0], Z = U.column.depth === N.depth;
      let q, I = !1;
      if (Z && U.column.parent ? q = U.column.parent : (q = U.column, I = !0), H && (H == null ? void 0 : H.column) === q)
        H.subHeaders.push(U);
      else {
        const V = ih(i, q, {
          id: [o, x, q.id, U == null ? void 0 : U.id].filter(Boolean).join("_"),
          isPlaceholder: I,
          placeholderId: I ? `${O.filter((Y) => Y.column === q).length}` : void 0,
          depth: x,
          index: O.length
        });
        V.subHeaders.push(U), O.push(V);
      }
      N.headers.push(U), U.headerGroup = N;
    }), y.push(N), x > 0 && S(O, x - 1);
  }, E = u.map((_, x) => ih(i, _, {
    depth: g,
    index: x
  }));
  S(E, g - 1), y.reverse();
  const h = (_) => _.filter((N) => N.column.getIsVisible()).map((N) => {
    let O = 0, U = 0, H = [0];
    N.subHeaders && N.subHeaders.length ? (H = [], h(N.subHeaders).forEach((q) => {
      let {
        colSpan: I,
        rowSpan: V
      } = q;
      O += I, H.push(V);
    })) : O = 1;
    const Z = Math.min(...H);
    return U = U + Z, N.colSpan = O, N.rowSpan = U, {
      colSpan: O,
      rowSpan: U
    };
  });
  return h((s = (f = y[0]) == null ? void 0 : f.headers) != null ? s : []), y;
}
const xb = (l, u, i, o, s, f, g) => {
  let v = {
    id: u,
    index: o,
    original: i,
    depth: s,
    parentId: g,
    _valuesCache: {},
    _uniqueValuesCache: {},
    getValue: (y) => {
      if (v._valuesCache.hasOwnProperty(y))
        return v._valuesCache[y];
      const S = l.getColumn(y);
      if (S != null && S.accessorFn)
        return v._valuesCache[y] = S.accessorFn(v.original, o), v._valuesCache[y];
    },
    getUniqueValues: (y) => {
      if (v._uniqueValuesCache.hasOwnProperty(y))
        return v._uniqueValuesCache[y];
      const S = l.getColumn(y);
      if (S != null && S.accessorFn)
        return S.columnDef.getUniqueValues ? (v._uniqueValuesCache[y] = S.columnDef.getUniqueValues(v.original, o), v._uniqueValuesCache[y]) : (v._uniqueValuesCache[y] = [v.getValue(y)], v._uniqueValuesCache[y]);
    },
    renderValue: (y) => {
      var S;
      return (S = v.getValue(y)) != null ? S : l.options.renderFallbackValue;
    },
    subRows: [],
    getLeafRows: () => Eb(v.subRows, (y) => y.subRows),
    getParentRow: () => v.parentId ? l.getRow(v.parentId, !0) : void 0,
    getParentRows: () => {
      let y = [], S = v;
      for (; ; ) {
        const E = S.getParentRow();
        if (!E) break;
        y.push(E), S = E;
      }
      return y.reverse();
    },
    getAllCells: ie(() => [l.getAllLeafColumns()], (y) => y.map((S) => bb(l, v, S, S.id)), re(l.options, "debugRows")),
    _getAllCellsByColumnId: ie(() => [v.getAllCells()], (y) => y.reduce((S, E) => (S[E.column.id] = E, S), {}), re(l.options, "debugRows"))
  };
  for (let y = 0; y < l._features.length; y++) {
    const S = l._features[y];
    S == null || S.createRow == null || S.createRow(v, l);
  }
  return v;
}, Rb = {
  createColumn: (l, u) => {
    l._getFacetedRowModel = u.options.getFacetedRowModel && u.options.getFacetedRowModel(u, l.id), l.getFacetedRowModel = () => l._getFacetedRowModel ? l._getFacetedRowModel() : u.getPreFilteredRowModel(), l._getFacetedUniqueValues = u.options.getFacetedUniqueValues && u.options.getFacetedUniqueValues(u, l.id), l.getFacetedUniqueValues = () => l._getFacetedUniqueValues ? l._getFacetedUniqueValues() : /* @__PURE__ */ new Map(), l._getFacetedMinMaxValues = u.options.getFacetedMinMaxValues && u.options.getFacetedMinMaxValues(u, l.id), l.getFacetedMinMaxValues = () => {
      if (l._getFacetedMinMaxValues)
        return l._getFacetedMinMaxValues();
    };
  }
}, $h = (l, u, i) => {
  var o, s;
  const f = i == null || (o = i.toString()) == null ? void 0 : o.toLowerCase();
  return !!(!((s = l.getValue(u)) == null || (s = s.toString()) == null || (s = s.toLowerCase()) == null) && s.includes(f));
};
$h.autoRemove = (l) => kt(l);
const qh = (l, u, i) => {
  var o;
  return !!(!((o = l.getValue(u)) == null || (o = o.toString()) == null) && o.includes(i));
};
qh.autoRemove = (l) => kt(l);
const Yh = (l, u, i) => {
  var o;
  return ((o = l.getValue(u)) == null || (o = o.toString()) == null ? void 0 : o.toLowerCase()) === (i == null ? void 0 : i.toLowerCase());
};
Yh.autoRemove = (l) => kt(l);
const Fh = (l, u, i) => {
  var o;
  return (o = l.getValue(u)) == null ? void 0 : o.includes(i);
};
Fh.autoRemove = (l) => kt(l);
const Xh = (l, u, i) => !i.some((o) => {
  var s;
  return !((s = l.getValue(u)) != null && s.includes(o));
});
Xh.autoRemove = (l) => kt(l) || !(l != null && l.length);
const Qh = (l, u, i) => i.some((o) => {
  var s;
  return (s = l.getValue(u)) == null ? void 0 : s.includes(o);
});
Qh.autoRemove = (l) => kt(l) || !(l != null && l.length);
const Zh = (l, u, i) => l.getValue(u) === i;
Zh.autoRemove = (l) => kt(l);
const Kh = (l, u, i) => l.getValue(u) == i;
Kh.autoRemove = (l) => kt(l);
const kf = (l, u, i) => {
  let [o, s] = i;
  const f = l.getValue(u);
  return f >= o && f <= s;
};
kf.resolveFilterValue = (l) => {
  let [u, i] = l, o = typeof u != "number" ? parseFloat(u) : u, s = typeof i != "number" ? parseFloat(i) : i, f = u === null || Number.isNaN(o) ? -1 / 0 : o, g = i === null || Number.isNaN(s) ? 1 / 0 : s;
  if (f > g) {
    const v = f;
    f = g, g = v;
  }
  return [f, g];
};
kf.autoRemove = (l) => kt(l) || kt(l[0]) && kt(l[1]);
const qn = {
  includesString: $h,
  includesStringSensitive: qh,
  equalsString: Yh,
  arrIncludes: Fh,
  arrIncludesAll: Xh,
  arrIncludesSome: Qh,
  equals: Zh,
  weakEquals: Kh,
  inNumberRange: kf
};
function kt(l) {
  return l == null || l === "";
}
const Tb = {
  getDefaultColumnDef: () => ({
    filterFn: "auto"
  }),
  getInitialState: (l) => ({
    columnFilters: [],
    ...l
  }),
  getDefaultOptions: (l) => ({
    onColumnFiltersChange: jt("columnFilters", l),
    filterFromLeafRows: !1,
    maxLeafRowFilterDepth: 100
  }),
  createColumn: (l, u) => {
    l.getAutoFilterFn = () => {
      const i = u.getCoreRowModel().flatRows[0], o = i == null ? void 0 : i.getValue(l.id);
      return typeof o == "string" ? qn.includesString : typeof o == "number" ? qn.inNumberRange : typeof o == "boolean" || o !== null && typeof o == "object" ? qn.equals : Array.isArray(o) ? qn.arrIncludes : qn.weakEquals;
    }, l.getFilterFn = () => {
      var i, o;
      return io(l.columnDef.filterFn) ? l.columnDef.filterFn : l.columnDef.filterFn === "auto" ? l.getAutoFilterFn() : (
        // @ts-ignore
        (i = (o = u.options.filterFns) == null ? void 0 : o[l.columnDef.filterFn]) != null ? i : qn[l.columnDef.filterFn]
      );
    }, l.getCanFilter = () => {
      var i, o, s;
      return ((i = l.columnDef.enableColumnFilter) != null ? i : !0) && ((o = u.options.enableColumnFilters) != null ? o : !0) && ((s = u.options.enableFilters) != null ? s : !0) && !!l.accessorFn;
    }, l.getIsFiltered = () => l.getFilterIndex() > -1, l.getFilterValue = () => {
      var i;
      return (i = u.getState().columnFilters) == null || (i = i.find((o) => o.id === l.id)) == null ? void 0 : i.value;
    }, l.getFilterIndex = () => {
      var i, o;
      return (i = (o = u.getState().columnFilters) == null ? void 0 : o.findIndex((s) => s.id === l.id)) != null ? i : -1;
    }, l.setFilterValue = (i) => {
      u.setColumnFilters((o) => {
        const s = l.getFilterFn(), f = o == null ? void 0 : o.find((E) => E.id === l.id), g = Ol(i, f ? f.value : void 0);
        if (rh(s, g, l)) {
          var v;
          return (v = o == null ? void 0 : o.filter((E) => E.id !== l.id)) != null ? v : [];
        }
        const y = {
          id: l.id,
          value: g
        };
        if (f) {
          var S;
          return (S = o == null ? void 0 : o.map((E) => E.id === l.id ? y : E)) != null ? S : [];
        }
        return o != null && o.length ? [...o, y] : [y];
      });
    };
  },
  createRow: (l, u) => {
    l.columnFilters = {}, l.columnFiltersMeta = {};
  },
  createTable: (l) => {
    l.setColumnFilters = (u) => {
      const i = l.getAllLeafColumns(), o = (s) => {
        var f;
        return (f = Ol(u, s)) == null ? void 0 : f.filter((g) => {
          const v = i.find((y) => y.id === g.id);
          if (v) {
            const y = v.getFilterFn();
            if (rh(y, g.value, v))
              return !1;
          }
          return !0;
        });
      };
      l.options.onColumnFiltersChange == null || l.options.onColumnFiltersChange(o);
    }, l.resetColumnFilters = (u) => {
      var i, o;
      l.setColumnFilters(u ? [] : (i = (o = l.initialState) == null ? void 0 : o.columnFilters) != null ? i : []);
    }, l.getPreFilteredRowModel = () => l.getCoreRowModel(), l.getFilteredRowModel = () => (!l._getFilteredRowModel && l.options.getFilteredRowModel && (l._getFilteredRowModel = l.options.getFilteredRowModel(l)), l.options.manualFiltering || !l._getFilteredRowModel ? l.getPreFilteredRowModel() : l._getFilteredRowModel());
  }
};
function rh(l, u, i) {
  return (l && l.autoRemove ? l.autoRemove(u, i) : !1) || typeof u > "u" || typeof u == "string" && !u;
}
const Db = (l, u, i) => i.reduce((o, s) => {
  const f = s.getValue(l);
  return o + (typeof f == "number" ? f : 0);
}, 0), Ob = (l, u, i) => {
  let o;
  return i.forEach((s) => {
    const f = s.getValue(l);
    f != null && (o > f || o === void 0 && f >= f) && (o = f);
  }), o;
}, Ab = (l, u, i) => {
  let o;
  return i.forEach((s) => {
    const f = s.getValue(l);
    f != null && (o < f || o === void 0 && f >= f) && (o = f);
  }), o;
}, wb = (l, u, i) => {
  let o, s;
  return i.forEach((f) => {
    const g = f.getValue(l);
    g != null && (o === void 0 ? g >= g && (o = s = g) : (o > g && (o = g), s < g && (s = g)));
  }), [o, s];
}, Nb = (l, u) => {
  let i = 0, o = 0;
  if (u.forEach((s) => {
    let f = s.getValue(l);
    f != null && (f = +f) >= f && (++i, o += f);
  }), i) return o / i;
}, Mb = (l, u) => {
  if (!u.length)
    return;
  const i = u.map((f) => f.getValue(l));
  if (!Sb(i))
    return;
  if (i.length === 1)
    return i[0];
  const o = Math.floor(i.length / 2), s = i.sort((f, g) => f - g);
  return i.length % 2 !== 0 ? s[o] : (s[o - 1] + s[o]) / 2;
}, zb = (l, u) => Array.from(new Set(u.map((i) => i.getValue(l))).values()), jb = (l, u) => new Set(u.map((i) => i.getValue(l))).size, Ub = (l, u) => u.length, af = {
  sum: Db,
  min: Ob,
  max: Ab,
  extent: wb,
  mean: Nb,
  median: Mb,
  unique: zb,
  uniqueCount: jb,
  count: Ub
}, Hb = {
  getDefaultColumnDef: () => ({
    aggregatedCell: (l) => {
      var u, i;
      return (u = (i = l.getValue()) == null || i.toString == null ? void 0 : i.toString()) != null ? u : null;
    },
    aggregationFn: "auto"
  }),
  getInitialState: (l) => ({
    grouping: [],
    ...l
  }),
  getDefaultOptions: (l) => ({
    onGroupingChange: jt("grouping", l),
    groupedColumnMode: "reorder"
  }),
  createColumn: (l, u) => {
    l.toggleGrouping = () => {
      u.setGrouping((i) => i != null && i.includes(l.id) ? i.filter((o) => o !== l.id) : [...i ?? [], l.id]);
    }, l.getCanGroup = () => {
      var i, o;
      return ((i = l.columnDef.enableGrouping) != null ? i : !0) && ((o = u.options.enableGrouping) != null ? o : !0) && (!!l.accessorFn || !!l.columnDef.getGroupingValue);
    }, l.getIsGrouped = () => {
      var i;
      return (i = u.getState().grouping) == null ? void 0 : i.includes(l.id);
    }, l.getGroupedIndex = () => {
      var i;
      return (i = u.getState().grouping) == null ? void 0 : i.indexOf(l.id);
    }, l.getToggleGroupingHandler = () => {
      const i = l.getCanGroup();
      return () => {
        i && l.toggleGrouping();
      };
    }, l.getAutoAggregationFn = () => {
      const i = u.getCoreRowModel().flatRows[0], o = i == null ? void 0 : i.getValue(l.id);
      if (typeof o == "number")
        return af.sum;
      if (Object.prototype.toString.call(o) === "[object Date]")
        return af.extent;
    }, l.getAggregationFn = () => {
      var i, o;
      if (!l)
        throw new Error();
      return io(l.columnDef.aggregationFn) ? l.columnDef.aggregationFn : l.columnDef.aggregationFn === "auto" ? l.getAutoAggregationFn() : (i = (o = u.options.aggregationFns) == null ? void 0 : o[l.columnDef.aggregationFn]) != null ? i : af[l.columnDef.aggregationFn];
    };
  },
  createTable: (l) => {
    l.setGrouping = (u) => l.options.onGroupingChange == null ? void 0 : l.options.onGroupingChange(u), l.resetGrouping = (u) => {
      var i, o;
      l.setGrouping(u ? [] : (i = (o = l.initialState) == null ? void 0 : o.grouping) != null ? i : []);
    }, l.getPreGroupedRowModel = () => l.getFilteredRowModel(), l.getGroupedRowModel = () => (!l._getGroupedRowModel && l.options.getGroupedRowModel && (l._getGroupedRowModel = l.options.getGroupedRowModel(l)), l.options.manualGrouping || !l._getGroupedRowModel ? l.getPreGroupedRowModel() : l._getGroupedRowModel());
  },
  createRow: (l, u) => {
    l.getIsGrouped = () => !!l.groupingColumnId, l.getGroupingValue = (i) => {
      if (l._groupingValuesCache.hasOwnProperty(i))
        return l._groupingValuesCache[i];
      const o = u.getColumn(i);
      return o != null && o.columnDef.getGroupingValue ? (l._groupingValuesCache[i] = o.columnDef.getGroupingValue(l.original), l._groupingValuesCache[i]) : l.getValue(i);
    }, l._groupingValuesCache = {};
  },
  createCell: (l, u, i, o) => {
    l.getIsGrouped = () => u.getIsGrouped() && u.id === i.groupingColumnId, l.getIsPlaceholder = () => !l.getIsGrouped() && u.getIsGrouped(), l.getIsAggregated = () => {
      var s;
      return !l.getIsGrouped() && !l.getIsPlaceholder() && !!((s = i.subRows) != null && s.length);
    };
  }
};
function Vb(l, u, i) {
  if (!(u != null && u.length) || !i)
    return l;
  const o = l.filter((f) => !u.includes(f.id));
  return i === "remove" ? o : [...u.map((f) => l.find((g) => g.id === f)).filter(Boolean), ...o];
}
const Lb = {
  getInitialState: (l) => ({
    columnOrder: [],
    ...l
  }),
  getDefaultOptions: (l) => ({
    onColumnOrderChange: jt("columnOrder", l)
  }),
  createColumn: (l, u) => {
    l.getIndex = ie((i) => [ci(u, i)], (i) => i.findIndex((o) => o.id === l.id), re(u.options, "debugColumns")), l.getIsFirstColumn = (i) => {
      var o;
      return ((o = ci(u, i)[0]) == null ? void 0 : o.id) === l.id;
    }, l.getIsLastColumn = (i) => {
      var o;
      const s = ci(u, i);
      return ((o = s[s.length - 1]) == null ? void 0 : o.id) === l.id;
    };
  },
  createTable: (l) => {
    l.setColumnOrder = (u) => l.options.onColumnOrderChange == null ? void 0 : l.options.onColumnOrderChange(u), l.resetColumnOrder = (u) => {
      var i;
      l.setColumnOrder(u ? [] : (i = l.initialState.columnOrder) != null ? i : []);
    }, l._getOrderColumnsFn = ie(() => [l.getState().columnOrder, l.getState().grouping, l.options.groupedColumnMode], (u, i, o) => (s) => {
      let f = [];
      if (!(u != null && u.length))
        f = s;
      else {
        const g = [...u], v = [...s];
        for (; v.length && g.length; ) {
          const y = g.shift(), S = v.findIndex((E) => E.id === y);
          S > -1 && f.push(v.splice(S, 1)[0]);
        }
        f = [...f, ...v];
      }
      return Vb(f, i, o);
    }, re(l.options, "debugTable"));
  }
}, uf = () => ({
  left: [],
  right: []
}), Bb = {
  getInitialState: (l) => ({
    columnPinning: uf(),
    ...l
  }),
  getDefaultOptions: (l) => ({
    onColumnPinningChange: jt("columnPinning", l)
  }),
  createColumn: (l, u) => {
    l.pin = (i) => {
      const o = l.getLeafColumns().map((s) => s.id).filter(Boolean);
      u.setColumnPinning((s) => {
        var f, g;
        if (i === "right") {
          var v, y;
          return {
            left: ((v = s == null ? void 0 : s.left) != null ? v : []).filter((h) => !(o != null && o.includes(h))),
            right: [...((y = s == null ? void 0 : s.right) != null ? y : []).filter((h) => !(o != null && o.includes(h))), ...o]
          };
        }
        if (i === "left") {
          var S, E;
          return {
            left: [...((S = s == null ? void 0 : s.left) != null ? S : []).filter((h) => !(o != null && o.includes(h))), ...o],
            right: ((E = s == null ? void 0 : s.right) != null ? E : []).filter((h) => !(o != null && o.includes(h)))
          };
        }
        return {
          left: ((f = s == null ? void 0 : s.left) != null ? f : []).filter((h) => !(o != null && o.includes(h))),
          right: ((g = s == null ? void 0 : s.right) != null ? g : []).filter((h) => !(o != null && o.includes(h)))
        };
      });
    }, l.getCanPin = () => l.getLeafColumns().some((o) => {
      var s, f, g;
      return ((s = o.columnDef.enablePinning) != null ? s : !0) && ((f = (g = u.options.enableColumnPinning) != null ? g : u.options.enablePinning) != null ? f : !0);
    }), l.getIsPinned = () => {
      const i = l.getLeafColumns().map((v) => v.id), {
        left: o,
        right: s
      } = u.getState().columnPinning, f = i.some((v) => o == null ? void 0 : o.includes(v)), g = i.some((v) => s == null ? void 0 : s.includes(v));
      return f ? "left" : g ? "right" : !1;
    }, l.getPinnedIndex = () => {
      var i, o;
      const s = l.getIsPinned();
      return s ? (i = (o = u.getState().columnPinning) == null || (o = o[s]) == null ? void 0 : o.indexOf(l.id)) != null ? i : -1 : 0;
    };
  },
  createRow: (l, u) => {
    l.getCenterVisibleCells = ie(() => [l._getAllVisibleCells(), u.getState().columnPinning.left, u.getState().columnPinning.right], (i, o, s) => {
      const f = [...o ?? [], ...s ?? []];
      return i.filter((g) => !f.includes(g.column.id));
    }, re(u.options, "debugRows")), l.getLeftVisibleCells = ie(() => [l._getAllVisibleCells(), u.getState().columnPinning.left], (i, o) => (o ?? []).map((f) => i.find((g) => g.column.id === f)).filter(Boolean).map((f) => ({
      ...f,
      position: "left"
    })), re(u.options, "debugRows")), l.getRightVisibleCells = ie(() => [l._getAllVisibleCells(), u.getState().columnPinning.right], (i, o) => (o ?? []).map((f) => i.find((g) => g.column.id === f)).filter(Boolean).map((f) => ({
      ...f,
      position: "right"
    })), re(u.options, "debugRows"));
  },
  createTable: (l) => {
    l.setColumnPinning = (u) => l.options.onColumnPinningChange == null ? void 0 : l.options.onColumnPinningChange(u), l.resetColumnPinning = (u) => {
      var i, o;
      return l.setColumnPinning(u ? uf() : (i = (o = l.initialState) == null ? void 0 : o.columnPinning) != null ? i : uf());
    }, l.getIsSomeColumnsPinned = (u) => {
      var i;
      const o = l.getState().columnPinning;
      if (!u) {
        var s, f;
        return !!((s = o.left) != null && s.length || (f = o.right) != null && f.length);
      }
      return !!((i = o[u]) != null && i.length);
    }, l.getLeftLeafColumns = ie(() => [l.getAllLeafColumns(), l.getState().columnPinning.left], (u, i) => (i ?? []).map((o) => u.find((s) => s.id === o)).filter(Boolean), re(l.options, "debugColumns")), l.getRightLeafColumns = ie(() => [l.getAllLeafColumns(), l.getState().columnPinning.right], (u, i) => (i ?? []).map((o) => u.find((s) => s.id === o)).filter(Boolean), re(l.options, "debugColumns")), l.getCenterLeafColumns = ie(() => [l.getAllLeafColumns(), l.getState().columnPinning.left, l.getState().columnPinning.right], (u, i, o) => {
      const s = [...i ?? [], ...o ?? []];
      return u.filter((f) => !s.includes(f.id));
    }, re(l.options, "debugColumns"));
  }
};
function Gb(l) {
  return l || (typeof document < "u" ? document : null);
}
const Fr = {
  size: 150,
  minSize: 20,
  maxSize: Number.MAX_SAFE_INTEGER
}, rf = () => ({
  startOffset: null,
  startSize: null,
  deltaOffset: null,
  deltaPercentage: null,
  isResizingColumn: !1,
  columnSizingStart: []
}), $b = {
  getDefaultColumnDef: () => Fr,
  getInitialState: (l) => ({
    columnSizing: {},
    columnSizingInfo: rf(),
    ...l
  }),
  getDefaultOptions: (l) => ({
    columnResizeMode: "onEnd",
    columnResizeDirection: "ltr",
    onColumnSizingChange: jt("columnSizing", l),
    onColumnSizingInfoChange: jt("columnSizingInfo", l)
  }),
  createColumn: (l, u) => {
    l.getSize = () => {
      var i, o, s;
      const f = u.getState().columnSizing[l.id];
      return Math.min(Math.max((i = l.columnDef.minSize) != null ? i : Fr.minSize, (o = f ?? l.columnDef.size) != null ? o : Fr.size), (s = l.columnDef.maxSize) != null ? s : Fr.maxSize);
    }, l.getStart = ie((i) => [i, ci(u, i), u.getState().columnSizing], (i, o) => o.slice(0, l.getIndex(i)).reduce((s, f) => s + f.getSize(), 0), re(u.options, "debugColumns")), l.getAfter = ie((i) => [i, ci(u, i), u.getState().columnSizing], (i, o) => o.slice(l.getIndex(i) + 1).reduce((s, f) => s + f.getSize(), 0), re(u.options, "debugColumns")), l.resetSize = () => {
      u.setColumnSizing((i) => {
        let {
          [l.id]: o,
          ...s
        } = i;
        return s;
      });
    }, l.getCanResize = () => {
      var i, o;
      return ((i = l.columnDef.enableResizing) != null ? i : !0) && ((o = u.options.enableColumnResizing) != null ? o : !0);
    }, l.getIsResizing = () => u.getState().columnSizingInfo.isResizingColumn === l.id;
  },
  createHeader: (l, u) => {
    l.getSize = () => {
      let i = 0;
      const o = (s) => {
        if (s.subHeaders.length)
          s.subHeaders.forEach(o);
        else {
          var f;
          i += (f = s.column.getSize()) != null ? f : 0;
        }
      };
      return o(l), i;
    }, l.getStart = () => {
      if (l.index > 0) {
        const i = l.headerGroup.headers[l.index - 1];
        return i.getStart() + i.getSize();
      }
      return 0;
    }, l.getResizeHandler = (i) => {
      const o = u.getColumn(l.column.id), s = o == null ? void 0 : o.getCanResize();
      return (f) => {
        if (!o || !s || (f.persist == null || f.persist(), of(f) && f.touches && f.touches.length > 1))
          return;
        const g = l.getSize(), v = l ? l.getLeafHeaders().map((H) => [H.column.id, H.column.getSize()]) : [[o.id, o.getSize()]], y = of(f) ? Math.round(f.touches[0].clientX) : f.clientX, S = {}, E = (H, Z) => {
          typeof Z == "number" && (u.setColumnSizingInfo((q) => {
            var I, V;
            const Y = u.options.columnResizeDirection === "rtl" ? -1 : 1, G = (Z - ((I = q == null ? void 0 : q.startOffset) != null ? I : 0)) * Y, X = Math.max(G / ((V = q == null ? void 0 : q.startSize) != null ? V : 0), -0.999999);
            return q.columnSizingStart.forEach((se) => {
              let [Se, Me] = se;
              S[Se] = Math.round(Math.max(Me + Me * X, 0) * 100) / 100;
            }), {
              ...q,
              deltaOffset: G,
              deltaPercentage: X
            };
          }), (u.options.columnResizeMode === "onChange" || H === "end") && u.setColumnSizing((q) => ({
            ...q,
            ...S
          })));
        }, h = (H) => E("move", H), _ = (H) => {
          E("end", H), u.setColumnSizingInfo((Z) => ({
            ...Z,
            isResizingColumn: !1,
            startOffset: null,
            startSize: null,
            deltaOffset: null,
            deltaPercentage: null,
            columnSizingStart: []
          }));
        }, x = Gb(i), N = {
          moveHandler: (H) => h(H.clientX),
          upHandler: (H) => {
            x == null || x.removeEventListener("mousemove", N.moveHandler), x == null || x.removeEventListener("mouseup", N.upHandler), _(H.clientX);
          }
        }, O = {
          moveHandler: (H) => (H.cancelable && (H.preventDefault(), H.stopPropagation()), h(H.touches[0].clientX), !1),
          upHandler: (H) => {
            var Z;
            x == null || x.removeEventListener("touchmove", O.moveHandler), x == null || x.removeEventListener("touchend", O.upHandler), H.cancelable && (H.preventDefault(), H.stopPropagation()), _((Z = H.touches[0]) == null ? void 0 : Z.clientX);
          }
        }, U = qb() ? {
          passive: !1
        } : !1;
        of(f) ? (x == null || x.addEventListener("touchmove", O.moveHandler, U), x == null || x.addEventListener("touchend", O.upHandler, U)) : (x == null || x.addEventListener("mousemove", N.moveHandler, U), x == null || x.addEventListener("mouseup", N.upHandler, U)), u.setColumnSizingInfo((H) => ({
          ...H,
          startOffset: y,
          startSize: g,
          deltaOffset: 0,
          deltaPercentage: 0,
          columnSizingStart: v,
          isResizingColumn: o.id
        }));
      };
    };
  },
  createTable: (l) => {
    l.setColumnSizing = (u) => l.options.onColumnSizingChange == null ? void 0 : l.options.onColumnSizingChange(u), l.setColumnSizingInfo = (u) => l.options.onColumnSizingInfoChange == null ? void 0 : l.options.onColumnSizingInfoChange(u), l.resetColumnSizing = (u) => {
      var i;
      l.setColumnSizing(u ? {} : (i = l.initialState.columnSizing) != null ? i : {});
    }, l.resetHeaderSizeInfo = (u) => {
      var i;
      l.setColumnSizingInfo(u ? rf() : (i = l.initialState.columnSizingInfo) != null ? i : rf());
    }, l.getTotalSize = () => {
      var u, i;
      return (u = (i = l.getHeaderGroups()[0]) == null ? void 0 : i.headers.reduce((o, s) => o + s.getSize(), 0)) != null ? u : 0;
    }, l.getLeftTotalSize = () => {
      var u, i;
      return (u = (i = l.getLeftHeaderGroups()[0]) == null ? void 0 : i.headers.reduce((o, s) => o + s.getSize(), 0)) != null ? u : 0;
    }, l.getCenterTotalSize = () => {
      var u, i;
      return (u = (i = l.getCenterHeaderGroups()[0]) == null ? void 0 : i.headers.reduce((o, s) => o + s.getSize(), 0)) != null ? u : 0;
    }, l.getRightTotalSize = () => {
      var u, i;
      return (u = (i = l.getRightHeaderGroups()[0]) == null ? void 0 : i.headers.reduce((o, s) => o + s.getSize(), 0)) != null ? u : 0;
    };
  }
};
let Xr = null;
function qb() {
  if (typeof Xr == "boolean") return Xr;
  let l = !1;
  try {
    const u = {
      get passive() {
        return l = !0, !1;
      }
    }, i = () => {
    };
    window.addEventListener("test", i, u), window.removeEventListener("test", i);
  } catch {
    l = !1;
  }
  return Xr = l, Xr;
}
function of(l) {
  return l.type === "touchstart";
}
const Yb = {
  getInitialState: (l) => ({
    columnVisibility: {},
    ...l
  }),
  getDefaultOptions: (l) => ({
    onColumnVisibilityChange: jt("columnVisibility", l)
  }),
  createColumn: (l, u) => {
    l.toggleVisibility = (i) => {
      l.getCanHide() && u.setColumnVisibility((o) => ({
        ...o,
        [l.id]: i ?? !l.getIsVisible()
      }));
    }, l.getIsVisible = () => {
      var i, o;
      const s = l.columns;
      return (i = s.length ? s.some((f) => f.getIsVisible()) : (o = u.getState().columnVisibility) == null ? void 0 : o[l.id]) != null ? i : !0;
    }, l.getCanHide = () => {
      var i, o;
      return ((i = l.columnDef.enableHiding) != null ? i : !0) && ((o = u.options.enableHiding) != null ? o : !0);
    }, l.getToggleVisibilityHandler = () => (i) => {
      l.toggleVisibility == null || l.toggleVisibility(i.target.checked);
    };
  },
  createRow: (l, u) => {
    l._getAllVisibleCells = ie(() => [l.getAllCells(), u.getState().columnVisibility], (i) => i.filter((o) => o.column.getIsVisible()), re(u.options, "debugRows")), l.getVisibleCells = ie(() => [l.getLeftVisibleCells(), l.getCenterVisibleCells(), l.getRightVisibleCells()], (i, o, s) => [...i, ...o, ...s], re(u.options, "debugRows"));
  },
  createTable: (l) => {
    const u = (i, o) => ie(() => [o(), o().filter((s) => s.getIsVisible()).map((s) => s.id).join("_")], (s) => s.filter((f) => f.getIsVisible == null ? void 0 : f.getIsVisible()), re(l.options, "debugColumns"));
    l.getVisibleFlatColumns = u("getVisibleFlatColumns", () => l.getAllFlatColumns()), l.getVisibleLeafColumns = u("getVisibleLeafColumns", () => l.getAllLeafColumns()), l.getLeftVisibleLeafColumns = u("getLeftVisibleLeafColumns", () => l.getLeftLeafColumns()), l.getRightVisibleLeafColumns = u("getRightVisibleLeafColumns", () => l.getRightLeafColumns()), l.getCenterVisibleLeafColumns = u("getCenterVisibleLeafColumns", () => l.getCenterLeafColumns()), l.setColumnVisibility = (i) => l.options.onColumnVisibilityChange == null ? void 0 : l.options.onColumnVisibilityChange(i), l.resetColumnVisibility = (i) => {
      var o;
      l.setColumnVisibility(i ? {} : (o = l.initialState.columnVisibility) != null ? o : {});
    }, l.toggleAllColumnsVisible = (i) => {
      var o;
      i = (o = i) != null ? o : !l.getIsAllColumnsVisible(), l.setColumnVisibility(l.getAllLeafColumns().reduce((s, f) => ({
        ...s,
        [f.id]: i || !(f.getCanHide != null && f.getCanHide())
      }), {}));
    }, l.getIsAllColumnsVisible = () => !l.getAllLeafColumns().some((i) => !(i.getIsVisible != null && i.getIsVisible())), l.getIsSomeColumnsVisible = () => l.getAllLeafColumns().some((i) => i.getIsVisible == null ? void 0 : i.getIsVisible()), l.getToggleAllColumnsVisibilityHandler = () => (i) => {
      var o;
      l.toggleAllColumnsVisible((o = i.target) == null ? void 0 : o.checked);
    };
  }
};
function ci(l, u) {
  return u ? u === "center" ? l.getCenterVisibleLeafColumns() : u === "left" ? l.getLeftVisibleLeafColumns() : l.getRightVisibleLeafColumns() : l.getVisibleLeafColumns();
}
const Fb = {
  createTable: (l) => {
    l._getGlobalFacetedRowModel = l.options.getFacetedRowModel && l.options.getFacetedRowModel(l, "__global__"), l.getGlobalFacetedRowModel = () => l.options.manualFiltering || !l._getGlobalFacetedRowModel ? l.getPreFilteredRowModel() : l._getGlobalFacetedRowModel(), l._getGlobalFacetedUniqueValues = l.options.getFacetedUniqueValues && l.options.getFacetedUniqueValues(l, "__global__"), l.getGlobalFacetedUniqueValues = () => l._getGlobalFacetedUniqueValues ? l._getGlobalFacetedUniqueValues() : /* @__PURE__ */ new Map(), l._getGlobalFacetedMinMaxValues = l.options.getFacetedMinMaxValues && l.options.getFacetedMinMaxValues(l, "__global__"), l.getGlobalFacetedMinMaxValues = () => {
      if (l._getGlobalFacetedMinMaxValues)
        return l._getGlobalFacetedMinMaxValues();
    };
  }
}, Xb = {
  getInitialState: (l) => ({
    globalFilter: void 0,
    ...l
  }),
  getDefaultOptions: (l) => ({
    onGlobalFilterChange: jt("globalFilter", l),
    globalFilterFn: "auto",
    getColumnCanGlobalFilter: (u) => {
      var i;
      const o = (i = l.getCoreRowModel().flatRows[0]) == null || (i = i._getAllCellsByColumnId()[u.id]) == null ? void 0 : i.getValue();
      return typeof o == "string" || typeof o == "number";
    }
  }),
  createColumn: (l, u) => {
    l.getCanGlobalFilter = () => {
      var i, o, s, f;
      return ((i = l.columnDef.enableGlobalFilter) != null ? i : !0) && ((o = u.options.enableGlobalFilter) != null ? o : !0) && ((s = u.options.enableFilters) != null ? s : !0) && ((f = u.options.getColumnCanGlobalFilter == null ? void 0 : u.options.getColumnCanGlobalFilter(l)) != null ? f : !0) && !!l.accessorFn;
    };
  },
  createTable: (l) => {
    l.getGlobalAutoFilterFn = () => qn.includesString, l.getGlobalFilterFn = () => {
      var u, i;
      const {
        globalFilterFn: o
      } = l.options;
      return io(o) ? o : o === "auto" ? l.getGlobalAutoFilterFn() : (u = (i = l.options.filterFns) == null ? void 0 : i[o]) != null ? u : qn[o];
    }, l.setGlobalFilter = (u) => {
      l.options.onGlobalFilterChange == null || l.options.onGlobalFilterChange(u);
    }, l.resetGlobalFilter = (u) => {
      l.setGlobalFilter(u ? void 0 : l.initialState.globalFilter);
    };
  }
}, Qb = {
  getInitialState: (l) => ({
    expanded: {},
    ...l
  }),
  getDefaultOptions: (l) => ({
    onExpandedChange: jt("expanded", l),
    paginateExpandedRows: !0
  }),
  createTable: (l) => {
    let u = !1, i = !1;
    l._autoResetExpanded = () => {
      var o, s;
      if (!u) {
        l._queue(() => {
          u = !0;
        });
        return;
      }
      if ((o = (s = l.options.autoResetAll) != null ? s : l.options.autoResetExpanded) != null ? o : !l.options.manualExpanding) {
        if (i) return;
        i = !0, l._queue(() => {
          l.resetExpanded(), i = !1;
        });
      }
    }, l.setExpanded = (o) => l.options.onExpandedChange == null ? void 0 : l.options.onExpandedChange(o), l.toggleAllRowsExpanded = (o) => {
      o ?? !l.getIsAllRowsExpanded() ? l.setExpanded(!0) : l.setExpanded({});
    }, l.resetExpanded = (o) => {
      var s, f;
      l.setExpanded(o ? {} : (s = (f = l.initialState) == null ? void 0 : f.expanded) != null ? s : {});
    }, l.getCanSomeRowsExpand = () => l.getPrePaginationRowModel().flatRows.some((o) => o.getCanExpand()), l.getToggleAllRowsExpandedHandler = () => (o) => {
      o.persist == null || o.persist(), l.toggleAllRowsExpanded();
    }, l.getIsSomeRowsExpanded = () => {
      const o = l.getState().expanded;
      return o === !0 || Object.values(o).some(Boolean);
    }, l.getIsAllRowsExpanded = () => {
      const o = l.getState().expanded;
      return typeof o == "boolean" ? o === !0 : !(!Object.keys(o).length || l.getRowModel().flatRows.some((s) => !s.getIsExpanded()));
    }, l.getExpandedDepth = () => {
      let o = 0;
      return (l.getState().expanded === !0 ? Object.keys(l.getRowModel().rowsById) : Object.keys(l.getState().expanded)).forEach((f) => {
        const g = f.split(".");
        o = Math.max(o, g.length);
      }), o;
    }, l.getPreExpandedRowModel = () => l.getSortedRowModel(), l.getExpandedRowModel = () => (!l._getExpandedRowModel && l.options.getExpandedRowModel && (l._getExpandedRowModel = l.options.getExpandedRowModel(l)), l.options.manualExpanding || !l._getExpandedRowModel ? l.getPreExpandedRowModel() : l._getExpandedRowModel());
  },
  createRow: (l, u) => {
    l.toggleExpanded = (i) => {
      u.setExpanded((o) => {
        var s;
        const f = o === !0 ? !0 : !!(o != null && o[l.id]);
        let g = {};
        if (o === !0 ? Object.keys(u.getRowModel().rowsById).forEach((v) => {
          g[v] = !0;
        }) : g = o, i = (s = i) != null ? s : !f, !f && i)
          return {
            ...g,
            [l.id]: !0
          };
        if (f && !i) {
          const {
            [l.id]: v,
            ...y
          } = g;
          return y;
        }
        return o;
      });
    }, l.getIsExpanded = () => {
      var i;
      const o = u.getState().expanded;
      return !!((i = u.options.getIsRowExpanded == null ? void 0 : u.options.getIsRowExpanded(l)) != null ? i : o === !0 || o != null && o[l.id]);
    }, l.getCanExpand = () => {
      var i, o, s;
      return (i = u.options.getRowCanExpand == null ? void 0 : u.options.getRowCanExpand(l)) != null ? i : ((o = u.options.enableExpanding) != null ? o : !0) && !!((s = l.subRows) != null && s.length);
    }, l.getIsAllParentsExpanded = () => {
      let i = !0, o = l;
      for (; i && o.parentId; )
        o = u.getRow(o.parentId, !0), i = o.getIsExpanded();
      return i;
    }, l.getToggleExpandedHandler = () => {
      const i = l.getCanExpand();
      return () => {
        i && l.toggleExpanded();
      };
    };
  }
}, Of = 0, Af = 10, cf = () => ({
  pageIndex: Of,
  pageSize: Af
}), Zb = {
  getInitialState: (l) => ({
    ...l,
    pagination: {
      ...cf(),
      ...l == null ? void 0 : l.pagination
    }
  }),
  getDefaultOptions: (l) => ({
    onPaginationChange: jt("pagination", l)
  }),
  createTable: (l) => {
    let u = !1, i = !1;
    l._autoResetPageIndex = () => {
      var o, s;
      if (!u) {
        l._queue(() => {
          u = !0;
        });
        return;
      }
      if ((o = (s = l.options.autoResetAll) != null ? s : l.options.autoResetPageIndex) != null ? o : !l.options.manualPagination) {
        if (i) return;
        i = !0, l._queue(() => {
          l.resetPageIndex(), i = !1;
        });
      }
    }, l.setPagination = (o) => {
      const s = (f) => Ol(o, f);
      return l.options.onPaginationChange == null ? void 0 : l.options.onPaginationChange(s);
    }, l.resetPagination = (o) => {
      var s;
      l.setPagination(o ? cf() : (s = l.initialState.pagination) != null ? s : cf());
    }, l.setPageIndex = (o) => {
      l.setPagination((s) => {
        let f = Ol(o, s.pageIndex);
        const g = typeof l.options.pageCount > "u" || l.options.pageCount === -1 ? Number.MAX_SAFE_INTEGER : l.options.pageCount - 1;
        return f = Math.max(0, Math.min(f, g)), {
          ...s,
          pageIndex: f
        };
      });
    }, l.resetPageIndex = (o) => {
      var s, f;
      l.setPageIndex(o ? Of : (s = (f = l.initialState) == null || (f = f.pagination) == null ? void 0 : f.pageIndex) != null ? s : Of);
    }, l.resetPageSize = (o) => {
      var s, f;
      l.setPageSize(o ? Af : (s = (f = l.initialState) == null || (f = f.pagination) == null ? void 0 : f.pageSize) != null ? s : Af);
    }, l.setPageSize = (o) => {
      l.setPagination((s) => {
        const f = Math.max(1, Ol(o, s.pageSize)), g = s.pageSize * s.pageIndex, v = Math.floor(g / f);
        return {
          ...s,
          pageIndex: v,
          pageSize: f
        };
      });
    }, l.setPageCount = (o) => l.setPagination((s) => {
      var f;
      let g = Ol(o, (f = l.options.pageCount) != null ? f : -1);
      return typeof g == "number" && (g = Math.max(-1, g)), {
        ...s,
        pageCount: g
      };
    }), l.getPageOptions = ie(() => [l.getPageCount()], (o) => {
      let s = [];
      return o && o > 0 && (s = [...new Array(o)].fill(null).map((f, g) => g)), s;
    }, re(l.options, "debugTable")), l.getCanPreviousPage = () => l.getState().pagination.pageIndex > 0, l.getCanNextPage = () => {
      const {
        pageIndex: o
      } = l.getState().pagination, s = l.getPageCount();
      return s === -1 ? !0 : s === 0 ? !1 : o < s - 1;
    }, l.previousPage = () => l.setPageIndex((o) => o - 1), l.nextPage = () => l.setPageIndex((o) => o + 1), l.firstPage = () => l.setPageIndex(0), l.lastPage = () => l.setPageIndex(l.getPageCount() - 1), l.getPrePaginationRowModel = () => l.getExpandedRowModel(), l.getPaginationRowModel = () => (!l._getPaginationRowModel && l.options.getPaginationRowModel && (l._getPaginationRowModel = l.options.getPaginationRowModel(l)), l.options.manualPagination || !l._getPaginationRowModel ? l.getPrePaginationRowModel() : l._getPaginationRowModel()), l.getPageCount = () => {
      var o;
      return (o = l.options.pageCount) != null ? o : Math.ceil(l.getRowCount() / l.getState().pagination.pageSize);
    }, l.getRowCount = () => {
      var o;
      return (o = l.options.rowCount) != null ? o : l.getPrePaginationRowModel().rows.length;
    };
  }
}, sf = () => ({
  top: [],
  bottom: []
}), Kb = {
  getInitialState: (l) => ({
    rowPinning: sf(),
    ...l
  }),
  getDefaultOptions: (l) => ({
    onRowPinningChange: jt("rowPinning", l)
  }),
  createRow: (l, u) => {
    l.pin = (i, o, s) => {
      const f = o ? l.getLeafRows().map((y) => {
        let {
          id: S
        } = y;
        return S;
      }) : [], g = s ? l.getParentRows().map((y) => {
        let {
          id: S
        } = y;
        return S;
      }) : [], v = /* @__PURE__ */ new Set([...g, l.id, ...f]);
      u.setRowPinning((y) => {
        var S, E;
        if (i === "bottom") {
          var h, _;
          return {
            top: ((h = y == null ? void 0 : y.top) != null ? h : []).filter((O) => !(v != null && v.has(O))),
            bottom: [...((_ = y == null ? void 0 : y.bottom) != null ? _ : []).filter((O) => !(v != null && v.has(O))), ...Array.from(v)]
          };
        }
        if (i === "top") {
          var x, N;
          return {
            top: [...((x = y == null ? void 0 : y.top) != null ? x : []).filter((O) => !(v != null && v.has(O))), ...Array.from(v)],
            bottom: ((N = y == null ? void 0 : y.bottom) != null ? N : []).filter((O) => !(v != null && v.has(O)))
          };
        }
        return {
          top: ((S = y == null ? void 0 : y.top) != null ? S : []).filter((O) => !(v != null && v.has(O))),
          bottom: ((E = y == null ? void 0 : y.bottom) != null ? E : []).filter((O) => !(v != null && v.has(O)))
        };
      });
    }, l.getCanPin = () => {
      var i;
      const {
        enableRowPinning: o,
        enablePinning: s
      } = u.options;
      return typeof o == "function" ? o(l) : (i = o ?? s) != null ? i : !0;
    }, l.getIsPinned = () => {
      const i = [l.id], {
        top: o,
        bottom: s
      } = u.getState().rowPinning, f = i.some((v) => o == null ? void 0 : o.includes(v)), g = i.some((v) => s == null ? void 0 : s.includes(v));
      return f ? "top" : g ? "bottom" : !1;
    }, l.getPinnedIndex = () => {
      var i, o;
      const s = l.getIsPinned();
      if (!s) return -1;
      const f = (i = s === "top" ? u.getTopRows() : u.getBottomRows()) == null ? void 0 : i.map((g) => {
        let {
          id: v
        } = g;
        return v;
      });
      return (o = f == null ? void 0 : f.indexOf(l.id)) != null ? o : -1;
    };
  },
  createTable: (l) => {
    l.setRowPinning = (u) => l.options.onRowPinningChange == null ? void 0 : l.options.onRowPinningChange(u), l.resetRowPinning = (u) => {
      var i, o;
      return l.setRowPinning(u ? sf() : (i = (o = l.initialState) == null ? void 0 : o.rowPinning) != null ? i : sf());
    }, l.getIsSomeRowsPinned = (u) => {
      var i;
      const o = l.getState().rowPinning;
      if (!u) {
        var s, f;
        return !!((s = o.top) != null && s.length || (f = o.bottom) != null && f.length);
      }
      return !!((i = o[u]) != null && i.length);
    }, l._getPinnedRows = (u, i, o) => {
      var s;
      return ((s = l.options.keepPinnedRows) == null || s ? (
        //get all rows that are pinned even if they would not be otherwise visible
        //account for expanded parent rows, but not pagination or filtering
        (i ?? []).map((g) => {
          const v = l.getRow(g, !0);
          return v.getIsAllParentsExpanded() ? v : null;
        })
      ) : (
        //else get only visible rows that are pinned
        (i ?? []).map((g) => u.find((v) => v.id === g))
      )).filter(Boolean).map((g) => ({
        ...g,
        position: o
      }));
    }, l.getTopRows = ie(() => [l.getRowModel().rows, l.getState().rowPinning.top], (u, i) => l._getPinnedRows(u, i, "top"), re(l.options, "debugRows")), l.getBottomRows = ie(() => [l.getRowModel().rows, l.getState().rowPinning.bottom], (u, i) => l._getPinnedRows(u, i, "bottom"), re(l.options, "debugRows")), l.getCenterRows = ie(() => [l.getRowModel().rows, l.getState().rowPinning.top, l.getState().rowPinning.bottom], (u, i, o) => {
      const s = /* @__PURE__ */ new Set([...i ?? [], ...o ?? []]);
      return u.filter((f) => !s.has(f.id));
    }, re(l.options, "debugRows"));
  }
}, Ib = {
  getInitialState: (l) => ({
    rowSelection: {},
    ...l
  }),
  getDefaultOptions: (l) => ({
    onRowSelectionChange: jt("rowSelection", l),
    enableRowSelection: !0,
    enableMultiRowSelection: !0,
    enableSubRowSelection: !0
    // enableGroupingRowSelection: false,
    // isAdditiveSelectEvent: (e: unknown) => !!e.metaKey,
    // isInclusiveSelectEvent: (e: unknown) => !!e.shiftKey,
  }),
  createTable: (l) => {
    l.setRowSelection = (u) => l.options.onRowSelectionChange == null ? void 0 : l.options.onRowSelectionChange(u), l.resetRowSelection = (u) => {
      var i;
      return l.setRowSelection(u ? {} : (i = l.initialState.rowSelection) != null ? i : {});
    }, l.toggleAllRowsSelected = (u) => {
      l.setRowSelection((i) => {
        u = typeof u < "u" ? u : !l.getIsAllRowsSelected();
        const o = {
          ...i
        }, s = l.getPreGroupedRowModel().flatRows;
        return u ? s.forEach((f) => {
          f.getCanSelect() && (o[f.id] = !0);
        }) : s.forEach((f) => {
          delete o[f.id];
        }), o;
      });
    }, l.toggleAllPageRowsSelected = (u) => l.setRowSelection((i) => {
      const o = typeof u < "u" ? u : !l.getIsAllPageRowsSelected(), s = {
        ...i
      };
      return l.getRowModel().rows.forEach((f) => {
        wf(s, f.id, o, !0, l);
      }), s;
    }), l.getPreSelectedRowModel = () => l.getCoreRowModel(), l.getSelectedRowModel = ie(() => [l.getState().rowSelection, l.getCoreRowModel()], (u, i) => Object.keys(u).length ? ff(l, i) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, re(l.options, "debugTable")), l.getFilteredSelectedRowModel = ie(() => [l.getState().rowSelection, l.getFilteredRowModel()], (u, i) => Object.keys(u).length ? ff(l, i) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, re(l.options, "debugTable")), l.getGroupedSelectedRowModel = ie(() => [l.getState().rowSelection, l.getSortedRowModel()], (u, i) => Object.keys(u).length ? ff(l, i) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, re(l.options, "debugTable")), l.getIsAllRowsSelected = () => {
      const u = l.getFilteredRowModel().flatRows, {
        rowSelection: i
      } = l.getState();
      let o = !!(u.length && Object.keys(i).length);
      return o && u.some((s) => s.getCanSelect() && !i[s.id]) && (o = !1), o;
    }, l.getIsAllPageRowsSelected = () => {
      const u = l.getPaginationRowModel().flatRows.filter((s) => s.getCanSelect()), {
        rowSelection: i
      } = l.getState();
      let o = !!u.length;
      return o && u.some((s) => !i[s.id]) && (o = !1), o;
    }, l.getIsSomeRowsSelected = () => {
      var u;
      const i = Object.keys((u = l.getState().rowSelection) != null ? u : {}).length;
      return i > 0 && i < l.getFilteredRowModel().flatRows.length;
    }, l.getIsSomePageRowsSelected = () => {
      const u = l.getPaginationRowModel().flatRows;
      return l.getIsAllPageRowsSelected() ? !1 : u.filter((i) => i.getCanSelect()).some((i) => i.getIsSelected() || i.getIsSomeSelected());
    }, l.getToggleAllRowsSelectedHandler = () => (u) => {
      l.toggleAllRowsSelected(u.target.checked);
    }, l.getToggleAllPageRowsSelectedHandler = () => (u) => {
      l.toggleAllPageRowsSelected(u.target.checked);
    };
  },
  createRow: (l, u) => {
    l.toggleSelected = (i, o) => {
      const s = l.getIsSelected();
      u.setRowSelection((f) => {
        var g;
        if (i = typeof i < "u" ? i : !s, l.getCanSelect() && s === i)
          return f;
        const v = {
          ...f
        };
        return wf(v, l.id, i, (g = o == null ? void 0 : o.selectChildren) != null ? g : !0, u), v;
      });
    }, l.getIsSelected = () => {
      const {
        rowSelection: i
      } = u.getState();
      return Wf(l, i);
    }, l.getIsSomeSelected = () => {
      const {
        rowSelection: i
      } = u.getState();
      return Nf(l, i) === "some";
    }, l.getIsAllSubRowsSelected = () => {
      const {
        rowSelection: i
      } = u.getState();
      return Nf(l, i) === "all";
    }, l.getCanSelect = () => {
      var i;
      return typeof u.options.enableRowSelection == "function" ? u.options.enableRowSelection(l) : (i = u.options.enableRowSelection) != null ? i : !0;
    }, l.getCanSelectSubRows = () => {
      var i;
      return typeof u.options.enableSubRowSelection == "function" ? u.options.enableSubRowSelection(l) : (i = u.options.enableSubRowSelection) != null ? i : !0;
    }, l.getCanMultiSelect = () => {
      var i;
      return typeof u.options.enableMultiRowSelection == "function" ? u.options.enableMultiRowSelection(l) : (i = u.options.enableMultiRowSelection) != null ? i : !0;
    }, l.getToggleSelectedHandler = () => {
      const i = l.getCanSelect();
      return (o) => {
        var s;
        i && l.toggleSelected((s = o.target) == null ? void 0 : s.checked);
      };
    };
  }
}, wf = (l, u, i, o, s) => {
  var f;
  const g = s.getRow(u, !0);
  i ? (g.getCanMultiSelect() || Object.keys(l).forEach((v) => delete l[v]), g.getCanSelect() && (l[u] = !0)) : delete l[u], o && (f = g.subRows) != null && f.length && g.getCanSelectSubRows() && g.subRows.forEach((v) => wf(l, v.id, i, o, s));
};
function ff(l, u) {
  const i = l.getState().rowSelection, o = [], s = {}, f = function(g, v) {
    return g.map((y) => {
      var S;
      const E = Wf(y, i);
      if (E && (o.push(y), s[y.id] = y), (S = y.subRows) != null && S.length && (y = {
        ...y,
        subRows: f(y.subRows)
      }), E)
        return y;
    }).filter(Boolean);
  };
  return {
    rows: f(u.rows),
    flatRows: o,
    rowsById: s
  };
}
function Wf(l, u) {
  var i;
  return (i = u[l.id]) != null ? i : !1;
}
function Nf(l, u, i) {
  var o;
  if (!((o = l.subRows) != null && o.length)) return !1;
  let s = !0, f = !1;
  return l.subRows.forEach((g) => {
    if (!(f && !s) && (g.getCanSelect() && (Wf(g, u) ? f = !0 : s = !1), g.subRows && g.subRows.length)) {
      const v = Nf(g, u);
      v === "all" ? f = !0 : (v === "some" && (f = !0), s = !1);
    }
  }), s ? "all" : f ? "some" : !1;
}
const Mf = /([0-9]+)/gm, Pb = (l, u, i) => Ih(Ml(l.getValue(i)).toLowerCase(), Ml(u.getValue(i)).toLowerCase()), Jb = (l, u, i) => Ih(Ml(l.getValue(i)), Ml(u.getValue(i))), kb = (l, u, i) => ed(Ml(l.getValue(i)).toLowerCase(), Ml(u.getValue(i)).toLowerCase()), Wb = (l, u, i) => ed(Ml(l.getValue(i)), Ml(u.getValue(i))), e_ = (l, u, i) => {
  const o = l.getValue(i), s = u.getValue(i);
  return o > s ? 1 : o < s ? -1 : 0;
}, t_ = (l, u, i) => ed(l.getValue(i), u.getValue(i));
function ed(l, u) {
  return l === u ? 0 : l > u ? 1 : -1;
}
function Ml(l) {
  return typeof l == "number" ? isNaN(l) || l === 1 / 0 || l === -1 / 0 ? "" : String(l) : typeof l == "string" ? l : "";
}
function Ih(l, u) {
  const i = l.split(Mf).filter(Boolean), o = u.split(Mf).filter(Boolean);
  for (; i.length && o.length; ) {
    const s = i.shift(), f = o.shift(), g = parseInt(s, 10), v = parseInt(f, 10), y = [g, v].sort();
    if (isNaN(y[0])) {
      if (s > f)
        return 1;
      if (f > s)
        return -1;
      continue;
    }
    if (isNaN(y[1]))
      return isNaN(g) ? -1 : 1;
    if (g > v)
      return 1;
    if (v > g)
      return -1;
  }
  return i.length - o.length;
}
const ri = {
  alphanumeric: Pb,
  alphanumericCaseSensitive: Jb,
  text: kb,
  textCaseSensitive: Wb,
  datetime: e_,
  basic: t_
}, n_ = {
  getInitialState: (l) => ({
    sorting: [],
    ...l
  }),
  getDefaultColumnDef: () => ({
    sortingFn: "auto",
    sortUndefined: 1
  }),
  getDefaultOptions: (l) => ({
    onSortingChange: jt("sorting", l),
    isMultiSortEvent: (u) => u.shiftKey
  }),
  createColumn: (l, u) => {
    l.getAutoSortingFn = () => {
      const i = u.getFilteredRowModel().flatRows.slice(10);
      let o = !1;
      for (const s of i) {
        const f = s == null ? void 0 : s.getValue(l.id);
        if (Object.prototype.toString.call(f) === "[object Date]")
          return ri.datetime;
        if (typeof f == "string" && (o = !0, f.split(Mf).length > 1))
          return ri.alphanumeric;
      }
      return o ? ri.text : ri.basic;
    }, l.getAutoSortDir = () => {
      const i = u.getFilteredRowModel().flatRows[0];
      return typeof (i == null ? void 0 : i.getValue(l.id)) == "string" ? "asc" : "desc";
    }, l.getSortingFn = () => {
      var i, o;
      if (!l)
        throw new Error();
      return io(l.columnDef.sortingFn) ? l.columnDef.sortingFn : l.columnDef.sortingFn === "auto" ? l.getAutoSortingFn() : (i = (o = u.options.sortingFns) == null ? void 0 : o[l.columnDef.sortingFn]) != null ? i : ri[l.columnDef.sortingFn];
    }, l.toggleSorting = (i, o) => {
      const s = l.getNextSortingOrder(), f = typeof i < "u" && i !== null;
      u.setSorting((g) => {
        const v = g == null ? void 0 : g.find((x) => x.id === l.id), y = g == null ? void 0 : g.findIndex((x) => x.id === l.id);
        let S = [], E, h = f ? i : s === "desc";
        if (g != null && g.length && l.getCanMultiSort() && o ? v ? E = "toggle" : E = "add" : g != null && g.length && y !== g.length - 1 ? E = "replace" : v ? E = "toggle" : E = "replace", E === "toggle" && (f || s || (E = "remove")), E === "add") {
          var _;
          S = [...g, {
            id: l.id,
            desc: h
          }], S.splice(0, S.length - ((_ = u.options.maxMultiSortColCount) != null ? _ : Number.MAX_SAFE_INTEGER));
        } else E === "toggle" ? S = g.map((x) => x.id === l.id ? {
          ...x,
          desc: h
        } : x) : E === "remove" ? S = g.filter((x) => x.id !== l.id) : S = [{
          id: l.id,
          desc: h
        }];
        return S;
      });
    }, l.getFirstSortDir = () => {
      var i, o;
      return ((i = (o = l.columnDef.sortDescFirst) != null ? o : u.options.sortDescFirst) != null ? i : l.getAutoSortDir() === "desc") ? "desc" : "asc";
    }, l.getNextSortingOrder = (i) => {
      var o, s;
      const f = l.getFirstSortDir(), g = l.getIsSorted();
      return g ? g !== f && ((o = u.options.enableSortingRemoval) == null || o) && // If enableSortRemove, enable in general
      (!(i && (s = u.options.enableMultiRemove) != null) || s) ? !1 : g === "desc" ? "asc" : "desc" : f;
    }, l.getCanSort = () => {
      var i, o;
      return ((i = l.columnDef.enableSorting) != null ? i : !0) && ((o = u.options.enableSorting) != null ? o : !0) && !!l.accessorFn;
    }, l.getCanMultiSort = () => {
      var i, o;
      return (i = (o = l.columnDef.enableMultiSort) != null ? o : u.options.enableMultiSort) != null ? i : !!l.accessorFn;
    }, l.getIsSorted = () => {
      var i;
      const o = (i = u.getState().sorting) == null ? void 0 : i.find((s) => s.id === l.id);
      return o ? o.desc ? "desc" : "asc" : !1;
    }, l.getSortIndex = () => {
      var i, o;
      return (i = (o = u.getState().sorting) == null ? void 0 : o.findIndex((s) => s.id === l.id)) != null ? i : -1;
    }, l.clearSorting = () => {
      u.setSorting((i) => i != null && i.length ? i.filter((o) => o.id !== l.id) : []);
    }, l.getToggleSortingHandler = () => {
      const i = l.getCanSort();
      return (o) => {
        i && (o.persist == null || o.persist(), l.toggleSorting == null || l.toggleSorting(void 0, l.getCanMultiSort() ? u.options.isMultiSortEvent == null ? void 0 : u.options.isMultiSortEvent(o) : !1));
      };
    };
  },
  createTable: (l) => {
    l.setSorting = (u) => l.options.onSortingChange == null ? void 0 : l.options.onSortingChange(u), l.resetSorting = (u) => {
      var i, o;
      l.setSorting(u ? [] : (i = (o = l.initialState) == null ? void 0 : o.sorting) != null ? i : []);
    }, l.getPreSortedRowModel = () => l.getGroupedRowModel(), l.getSortedRowModel = () => (!l._getSortedRowModel && l.options.getSortedRowModel && (l._getSortedRowModel = l.options.getSortedRowModel(l)), l.options.manualSorting || !l._getSortedRowModel ? l.getPreSortedRowModel() : l._getSortedRowModel());
  }
}, l_ = [
  Cb,
  Yb,
  Lb,
  Bb,
  Rb,
  Tb,
  Fb,
  //depends on ColumnFaceting
  Xb,
  //depends on ColumnFiltering
  n_,
  Hb,
  //depends on RowSorting
  Qb,
  Zb,
  Kb,
  Ib,
  $b
];
function a_(l) {
  var u, i;
  const o = [...l_, ...(u = l._features) != null ? u : []];
  let s = {
    _features: o
  };
  const f = s._features.reduce((_, x) => Object.assign(_, x.getDefaultOptions == null ? void 0 : x.getDefaultOptions(s)), {}), g = (_) => s.options.mergeOptions ? s.options.mergeOptions(f, _) : {
    ...f,
    ..._
  };
  let y = {
    ...{},
    ...(i = l.initialState) != null ? i : {}
  };
  s._features.forEach((_) => {
    var x;
    y = (x = _.getInitialState == null ? void 0 : _.getInitialState(y)) != null ? x : y;
  });
  const S = [];
  let E = !1;
  const h = {
    _features: o,
    options: {
      ...f,
      ...l
    },
    initialState: y,
    _queue: (_) => {
      S.push(_), E || (E = !0, Promise.resolve().then(() => {
        for (; S.length; )
          S.shift()();
        E = !1;
      }).catch((x) => setTimeout(() => {
        throw x;
      })));
    },
    reset: () => {
      s.setState(s.initialState);
    },
    setOptions: (_) => {
      const x = Ol(_, s.options);
      s.options = g(x);
    },
    getState: () => s.options.state,
    setState: (_) => {
      s.options.onStateChange == null || s.options.onStateChange(_);
    },
    _getRowId: (_, x, N) => {
      var O;
      return (O = s.options.getRowId == null ? void 0 : s.options.getRowId(_, x, N)) != null ? O : `${N ? [N.id, x].join(".") : x}`;
    },
    getCoreRowModel: () => (s._getCoreRowModel || (s._getCoreRowModel = s.options.getCoreRowModel(s)), s._getCoreRowModel()),
    // The final calls start at the bottom of the model,
    // expanded rows, which then work their way up
    getRowModel: () => s.getPaginationRowModel(),
    //in next version, we should just pass in the row model as the optional 2nd arg
    getRow: (_, x) => {
      let N = (x ? s.getPrePaginationRowModel() : s.getRowModel()).rowsById[_];
      if (!N && (N = s.getCoreRowModel().rowsById[_], !N))
        throw new Error();
      return N;
    },
    _getDefaultColumnDef: ie(() => [s.options.defaultColumn], (_) => {
      var x;
      return _ = (x = _) != null ? x : {}, {
        header: (N) => {
          const O = N.header.column.columnDef;
          return O.accessorKey ? O.accessorKey : O.accessorFn ? O.id : null;
        },
        // footer: props => props.header.column.id,
        cell: (N) => {
          var O, U;
          return (O = (U = N.renderValue()) == null || U.toString == null ? void 0 : U.toString()) != null ? O : null;
        },
        ...s._features.reduce((N, O) => Object.assign(N, O.getDefaultColumnDef == null ? void 0 : O.getDefaultColumnDef()), {}),
        ..._
      };
    }, re(l, "debugColumns")),
    _getColumnDefs: () => s.options.columns,
    getAllColumns: ie(() => [s._getColumnDefs()], (_) => {
      const x = function(N, O, U) {
        return U === void 0 && (U = 0), N.map((H) => {
          const Z = _b(s, H, U, O), q = H;
          return Z.columns = q.columns ? x(q.columns, Z, U + 1) : [], Z;
        });
      };
      return x(_);
    }, re(l, "debugColumns")),
    getAllFlatColumns: ie(() => [s.getAllColumns()], (_) => _.flatMap((x) => x.getFlatColumns()), re(l, "debugColumns")),
    _getAllFlatColumnsById: ie(() => [s.getAllFlatColumns()], (_) => _.reduce((x, N) => (x[N.id] = N, x), {}), re(l, "debugColumns")),
    getAllLeafColumns: ie(() => [s.getAllColumns(), s._getOrderColumnsFn()], (_, x) => {
      let N = _.flatMap((O) => O.getLeafColumns());
      return x(N);
    }, re(l, "debugColumns")),
    getColumn: (_) => s._getAllFlatColumnsById()[_]
  };
  Object.assign(s, h);
  for (let _ = 0; _ < s._features.length; _++) {
    const x = s._features[_];
    x == null || x.createTable == null || x.createTable(s);
  }
  return s;
}
function u_() {
  return (l) => ie(() => [l.options.data], (u) => {
    const i = {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, o = function(s, f, g) {
      f === void 0 && (f = 0);
      const v = [];
      for (let S = 0; S < s.length; S++) {
        const E = xb(l, l._getRowId(s[S], S, g), s[S], S, f, void 0, g == null ? void 0 : g.id);
        if (i.flatRows.push(E), i.rowsById[E.id] = E, v.push(E), l.options.getSubRows) {
          var y;
          E.originalSubRows = l.options.getSubRows(s[S], S), (y = E.originalSubRows) != null && y.length && (E.subRows = o(E.originalSubRows, f + 1, E));
        }
      }
      return v;
    };
    return i.rows = o(u), i;
  }, re(l.options, "debugTable", "getRowModel", () => l._autoResetPageIndex()));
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
function oh(l, u) {
  return l ? i_(l) ? /* @__PURE__ */ p.createElement(l, u) : l : null;
}
function i_(l) {
  return r_(l) || typeof l == "function" || o_(l);
}
function r_(l) {
  return typeof l == "function" && (() => {
    const u = Object.getPrototypeOf(l);
    return u.prototype && u.prototype.isReactComponent;
  })();
}
function o_(l) {
  return typeof l == "object" && typeof l.$$typeof == "symbol" && ["react.memo", "react.forward_ref"].includes(l.$$typeof.description);
}
function c_(l) {
  const u = {
    state: {},
    // Dummy state
    onStateChange: () => {
    },
    // noop
    renderFallbackValue: null,
    ...l
  }, [i] = p.useState(() => ({
    current: a_(u)
  })), [o, s] = p.useState(() => i.current.initialState);
  return i.current.setOptions((f) => ({
    ...f,
    ...l,
    state: {
      ...o,
      ...l.state
    },
    // Similarly, we'll maintain both our internal state and any user-provided
    // state.
    onStateChange: (g) => {
      s(g), l.onStateChange == null || l.onStateChange(g);
    }
  })), i.current;
}
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const s_ = (l) => l.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), Ph = (...l) => l.filter((u, i, o) => !!u && u.trim() !== "" && o.indexOf(u) === i).join(" ").trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var f_ = {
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
const d_ = p.forwardRef(
  ({
    color: l = "currentColor",
    size: u = 24,
    strokeWidth: i = 2,
    absoluteStrokeWidth: o,
    className: s = "",
    children: f,
    iconNode: g,
    ...v
  }, y) => p.createElement(
    "svg",
    {
      ref: y,
      ...f_,
      width: u,
      height: u,
      stroke: l,
      strokeWidth: o ? Number(i) * 24 / Number(u) : i,
      className: Ph("lucide", s),
      ...v
    },
    [
      ...g.map(([S, E]) => p.createElement(S, E)),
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
const Zn = (l, u) => {
  const i = p.forwardRef(
    ({ className: o, ...s }, f) => p.createElement(d_, {
      ref: f,
      iconNode: u,
      className: Ph(`lucide-${s_(l)}`, o),
      ...s
    })
  );
  return i.displayName = `${l}`, i;
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const g_ = Zn("ChevronRight", [
  ["path", { d: "m9 18 6-6-6-6", key: "mthhwq" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const v_ = Zn("KeyRound", [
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
const m_ = Zn("LockKeyhole", [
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
const Jh = Zn("Plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const p_ = Zn("RotateCw", [
  ["path", { d: "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8", key: "1p45f6" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const h_ = Zn("Search", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const y_ = Zn("ShieldCheck", [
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
const S_ = Zn("Trash2", [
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
const E_ = Zn("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]);
class Sn extends Error {
  constructor(u, i) {
    super(i), this.status = u, this.code = i, this.name = "ApiFailure";
  }
}
const ch = "/api/secret-management/v1", b_ = /^[A-Za-z0-9][A-Za-z0-9_.:-]{0,190}$/, no = /^[A-Za-z0-9_-]{1,1024}$/;
class __ {
  constructor(u, i) {
    this.host = u, this.scope = i;
  }
  async list(u, i) {
    const o = new URLSearchParams({ limit: "50" });
    if (u !== void 0) {
      if (!no.test(u)) throw new Sn(400, "invalid_request");
      o.set("cursor", u);
    }
    const s = await this.request(`${this.collection()}?${o.toString()}`, { method: "GET", signal: i });
    return C_(await df(s), this.scope);
  }
  async create(u, i) {
    const o = await this.write(this.collection(), {
      name: u.name,
      kind: u.kind,
      secret_value: sh(u.secretValue)
    }, i), s = Wr(o.value, this.scope);
    return s.version !== o.revision && mt(), s;
  }
  async rotate(u, i) {
    eu(u.secretId);
    const o = await this.write(`${this.collection()}/${encodeURIComponent(u.secretId)}/rotate`, {
      secret_value: sh(u.secretValue)
    }, i, u.expectedVersion), s = Wr(o.value, this.scope);
    return s.version !== o.revision && mt(), s;
  }
  async revoke(u, i) {
    eu(u.secretId);
    const o = await this.write(`${this.collection()}/${encodeURIComponent(u.secretId)}/revoke`, {
      reason: u.reason
    }, i, u.expectedVersion), s = Wr(o.value, this.scope);
    return s.version !== o.revision && mt(), s;
  }
  async grants(u, i, o) {
    eu(u);
    const s = new URLSearchParams({ limit: "50" });
    if (i !== void 0) {
      if (!no.test(i)) throw new Sn(400, "invalid_request");
      s.set("cursor", i);
    }
    const f = await this.request(`${this.collection()}/${encodeURIComponent(u)}/use-grants?${s.toString()}`, { method: "GET", signal: o });
    return x_(await df(f), u);
  }
  async issueGrant(u, i) {
    eu(u.secretId);
    const o = await this.write(`${this.collection()}/${encodeURIComponent(u.secretId)}/use-grants`, {
      route_key: u.routeKey,
      route_revision: u.routeRevision,
      connection_key: u.connectionKey,
      connection_revision: u.connectionRevision,
      purpose: "native_model_provider",
      expires_in_seconds: u.expiresInSeconds
    }, i);
    T_(o.value, u.secretId) !== o.revision && mt();
  }
  async revokeGrant(u, i) {
    eu(u.secretId), eu(u.grantId);
    const o = await this.write(`${this.collection()}/${encodeURIComponent(u.secretId)}/use-grants/${encodeURIComponent(u.grantId)}/revoke`, {
      reason: u.reason
    }, i, u.expectedRevision), s = o.value;
    (!ra(s) || !zl(s, ["grant_id", "secret_id", "revision", "status", "revoked_at"]) || s.grant_id !== u.grantId || s.secret_id !== u.secretId || !ua(s.revision) || s.revision !== o.revision || s.status !== "revoked" || !wl(s.revoked_at)) && mt();
  }
  collection() {
    return this.scope === "own" ? `${ch}/user-secrets` : `${ch}/tenant-secrets`;
  }
  async write(u, i, o, s) {
    if (s !== void 0 && !ua(s)) throw new Sn(400, "invalid_request");
    const f = await this.request(u, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Idempotency-Key": crypto.randomUUID(),
        ...s === void 0 ? {} : { "If-Match": `"${s}"` }
      },
      body: JSON.stringify(i),
      signal: o
    });
    return { value: await df(f), revision: D_(f) };
  }
  request(u, i) {
    return this.host.request({
      audience: pb,
      path: u,
      init: { ...i, headers: { Accept: "application/json", ...i.headers ?? {} } }
    });
  }
}
function C_(l, u) {
  return (!ra(l) || !(zl(l, ["items"]) || zl(l, ["items", "next_cursor"])) || !Array.isArray(l.items) || l.items.length > 50 || "next_cursor" in l && (typeof l.next_cursor != "string" || !no.test(l.next_cursor))) && mt(), {
    items: l.items.map((i) => Wr(i, u)),
    ...typeof l.next_cursor == "string" ? { nextCursor: l.next_cursor } : {}
  };
}
function Wr(l, u) {
  const i = u === "own" ? "user" : "tenant";
  return (!ra(l) || !zl(l, ["secret_id", "owner_type", "name", "kind", "status", "version", "created_at", "updated_at", "last_rotated_at"]) || !aa(l.secret_id) || l.owner_type !== i || !zf(l.name, 160) || !aa(l.kind) || l.status !== "active" && l.status !== "revoked" || !ua(l.version) || !wl(l.created_at) || !wl(l.updated_at) || !wl(l.last_rotated_at)) && mt(), {
    secretId: l.secret_id,
    ownerType: i,
    name: l.name,
    kind: l.kind,
    status: l.status,
    version: l.version,
    createdAt: l.created_at,
    updatedAt: l.updated_at,
    lastRotatedAt: l.last_rotated_at
  };
}
function x_(l, u) {
  return (!ra(l) || !(zl(l, ["items"]) || zl(l, ["items", "next_cursor"])) || !Array.isArray(l.items) || l.items.length > 50 || "next_cursor" in l && (typeof l.next_cursor != "string" || !no.test(l.next_cursor))) && mt(), {
    items: l.items.map((i) => R_(i, u)),
    ...typeof l.next_cursor == "string" ? { nextCursor: l.next_cursor } : {}
  };
}
function R_(l, u) {
  ra(l) || mt();
  const i = ["grant_id", "revision", "secret_id", "secret_version", "route_key", "route_revision", "connection_key", "connection_revision", "purpose", "status", "issued_at", "expires_at", ...l.status === "revoked" ? ["revoked_at"] : []];
  return (!zl(l, i) || !aa(l.grant_id) || !ua(l.revision) || l.secret_id !== u || !ua(l.secret_version) || ![l.route_key, l.route_revision, l.connection_key, l.connection_revision, l.purpose].every(aa) || !["pending_activation", "active", "expired", "revoked"].includes(String(l.status)) || !wl(l.issued_at) || !wl(l.expires_at) || l.status === "revoked" && !wl(l.revoked_at)) && mt(), {
    grantId: l.grant_id,
    revision: l.revision,
    secretId: u,
    secretVersion: l.secret_version,
    routeKey: l.route_key,
    routeRevision: l.route_revision,
    connectionKey: l.connection_key,
    connectionRevision: l.connection_revision,
    purpose: l.purpose,
    status: l.status,
    issuedAt: l.issued_at,
    expiresAt: l.expires_at,
    ...typeof l.revoked_at == "string" ? { revokedAt: l.revoked_at } : {}
  };
}
function T_(l, u) {
  return (!ra(l) || !zl(l, ["grant_id", "revision", "secret_id", "route_key", "route_revision", "connection_key", "connection_revision", "purpose", "status", "expires_at"]) || !aa(l.grant_id) || !ua(l.revision) || l.secret_id !== u || ![l.route_key, l.route_revision, l.connection_key, l.connection_revision, l.purpose].every(aa) || l.status !== "pending_activation" || !wl(l.expires_at)) && mt(), l.revision;
}
function D_(l) {
  const u = l.headers.get("ETag");
  (u === null || !/^"[1-9][0-9]*"$/.test(u)) && mt();
  const i = u.slice(1, -1), o = Number(i);
  return (!ua(o) || String(o) !== i) && mt(), o;
}
async function df(l) {
  var o, s;
  if (!l.ok) throw await O_(l);
  ((s = (o = l.headers.get("Content-Type")) == null ? void 0 : o.split(";", 1)[0]) == null ? void 0 : s.trim().toLowerCase()) !== "application/json" && mt();
  const i = await kh(l, 128 * 1024);
  try {
    return JSON.parse(i);
  } catch {
    mt();
  }
}
async function O_(l) {
  let u = "request_failed";
  try {
    const i = await kh(l, 8192), o = JSON.parse(i);
    ra(o) && (zf(o.error, 128) || zf(o.code, 128)) && (u = String(o.error ?? o.code));
  } catch {
  }
  return new Sn(l.status, u);
}
async function kh(l, u) {
  const i = Number(l.headers.get("Content-Length"));
  if (Number.isFinite(i) && i > u) throw new Sn(502, "response_too_large");
  if (!l.body) return "";
  const o = l.body.getReader(), s = new TextDecoder();
  let f = 0, g = "";
  for (; ; ) {
    const { done: v, value: y } = await o.read();
    if (v) break;
    if (f += y.byteLength, f > u)
      throw await o.cancel(), new Sn(502, "response_too_large");
    g += s.decode(y, { stream: !0 });
  }
  return g + s.decode();
}
function sh(l) {
  const u = new TextEncoder().encode(l);
  let i = "";
  for (let o = 0; o < u.length; o += 32768)
    i += String.fromCharCode(...u.subarray(o, o + 32768));
  return btoa(i);
}
function eu(l) {
  if (!aa(l)) throw new Sn(400, "invalid_request");
}
function aa(l) {
  return typeof l == "string" && b_.test(l);
}
function zf(l, u) {
  return typeof l == "string" && l.length > 0 && l.length <= u && !/[\u0000\r\n<>]/.test(l);
}
function wl(l) {
  return typeof l == "string" && Number.isFinite(Date.parse(l));
}
function ua(l) {
  return typeof l == "number" && Number.isSafeInteger(l) && l > 0;
}
function ra(l) {
  return typeof l == "object" && l !== null && !Array.isArray(l);
}
function zl(l, u) {
  const i = Object.keys(l).sort();
  return i.length === u.length && i.every((o, s) => o === [...u].sort()[s]);
}
function mt() {
  throw new Sn(502, "invalid_response");
}
function A_(l, u) {
  const i = p.createContext(u), o = (f) => {
    const { children: g, ...v } = f, y = p.useMemo(() => v, Object.values(v));
    return /* @__PURE__ */ b.jsx(i.Provider, { value: y, children: g });
  };
  o.displayName = l + "Provider";
  function s(f) {
    const g = p.useContext(i);
    if (g) return g;
    if (u !== void 0) return u;
    throw new Error(`\`${f}\` must be used within \`${l}\``);
  }
  return [o, s];
}
function Wh(l, u = []) {
  let i = [];
  function o(f, g) {
    const v = p.createContext(g), y = i.length;
    i = [...i, g];
    const S = (h) => {
      var H;
      const { scope: _, children: x, ...N } = h, O = ((H = _ == null ? void 0 : _[l]) == null ? void 0 : H[y]) || v, U = p.useMemo(() => N, Object.values(N));
      return /* @__PURE__ */ b.jsx(O.Provider, { value: U, children: x });
    };
    S.displayName = f + "Provider";
    function E(h, _) {
      var O;
      const x = ((O = _ == null ? void 0 : _[l]) == null ? void 0 : O[y]) || v, N = p.useContext(x);
      if (N) return N;
      if (g !== void 0) return g;
      throw new Error(`\`${h}\` must be used within \`${f}\``);
    }
    return [S, E];
  }
  const s = () => {
    const f = i.map((g) => p.createContext(g));
    return function(v) {
      const y = (v == null ? void 0 : v[l]) || f;
      return p.useMemo(
        () => ({ [`__scope${l}`]: { ...v, [l]: y } }),
        [v, y]
      );
    };
  };
  return s.scopeName = l, [o, w_(s, ...u)];
}
function w_(...l) {
  const u = l[0];
  if (l.length === 1) return u;
  const i = () => {
    const o = l.map((s) => ({
      useScope: s(),
      scopeName: s.scopeName
    }));
    return function(f) {
      const g = o.reduce((v, { useScope: y, scopeName: S }) => {
        const h = y(f)[`__scope${S}`];
        return { ...v, ...h };
      }, {});
      return p.useMemo(() => ({ [`__scope${u.scopeName}`]: g }), [g]);
    };
  };
  return i.scopeName = u.scopeName, i;
}
function fh(l, u) {
  if (typeof l == "function")
    return l(u);
  l != null && (l.current = u);
}
function ey(...l) {
  return (u) => {
    let i = !1;
    const o = l.map((s) => {
      const f = fh(s, u);
      return !i && typeof f == "function" && (i = !0), f;
    });
    if (i)
      return () => {
        for (let s = 0; s < o.length; s++) {
          const f = o[s];
          typeof f == "function" ? f() : fh(l[s], null);
        }
      };
  };
}
function Kn(...l) {
  return p.useCallback(ey(...l), l);
}
function Xn(l, u, { checkForDefaultPrevented: i = !0 } = {}) {
  return function(s) {
    if (l == null || l(s), i === !1 || !s.defaultPrevented)
      return u == null ? void 0 : u(s);
  };
}
var lo = globalThis != null && globalThis.document ? p.useLayoutEffect : () => {
}, N_ = tn[" useId ".trim().toString()] || (() => {
}), M_ = 0;
function gf(l) {
  const [u, i] = p.useState(N_());
  return lo(() => {
    i((o) => o ?? String(M_++));
  }, [l]), l || (u ? `radix-${u}` : "");
}
function ru(l) {
  const u = p.useRef(l);
  return p.useEffect(() => {
    u.current = l;
  }), p.useMemo(() => (...i) => {
    var o;
    return (o = u.current) == null ? void 0 : o.call(u, ...i);
  }, []);
}
function z_({
  prop: l,
  defaultProp: u,
  onChange: i = () => {
  }
}) {
  const [o, s] = j_({ defaultProp: u, onChange: i }), f = l !== void 0, g = f ? l : o, v = ru(i), y = p.useCallback(
    (S) => {
      if (f) {
        const h = typeof S == "function" ? S(l) : S;
        h !== l && v(h);
      } else
        s(S);
    },
    [f, l, s, v]
  );
  return [g, y];
}
function j_({
  defaultProp: l,
  onChange: u
}) {
  const i = p.useState(l), [o] = i, s = p.useRef(o), f = ru(u);
  return p.useEffect(() => {
    s.current !== o && (f(o), s.current = o);
  }, [o, s, f]), i;
}
var oa = Bh();
const U_ = /* @__PURE__ */ Lh(oa);
// @__NO_SIDE_EFFECTS__
function ty(l) {
  const u = /* @__PURE__ */ H_(l), i = p.forwardRef((o, s) => {
    const { children: f, ...g } = o, v = p.Children.toArray(f), y = v.find(L_);
    if (y) {
      const S = y.props.children, E = v.map((h) => h === y ? p.Children.count(S) > 1 ? p.Children.only(null) : p.isValidElement(S) ? S.props.children : null : h);
      return /* @__PURE__ */ b.jsx(u, { ...g, ref: s, children: p.isValidElement(S) ? p.cloneElement(S, void 0, E) : null });
    }
    return /* @__PURE__ */ b.jsx(u, { ...g, ref: s, children: f });
  });
  return i.displayName = `${l}.Slot`, i;
}
// @__NO_SIDE_EFFECTS__
function H_(l) {
  const u = p.forwardRef((i, o) => {
    const { children: s, ...f } = i;
    if (p.isValidElement(s)) {
      const g = G_(s), v = B_(f, s.props);
      return s.type !== p.Fragment && (v.ref = o ? ey(o, g) : g), p.cloneElement(s, v);
    }
    return p.Children.count(s) > 1 ? p.Children.only(null) : null;
  });
  return u.displayName = `${l}.SlotClone`, u;
}
var ny = Symbol("radix.slottable");
// @__NO_SIDE_EFFECTS__
function V_(l) {
  const u = ({ children: i }) => /* @__PURE__ */ b.jsx(b.Fragment, { children: i });
  return u.displayName = `${l}.Slottable`, u.__radixId = ny, u;
}
function L_(l) {
  return p.isValidElement(l) && typeof l.type == "function" && "__radixId" in l.type && l.type.__radixId === ny;
}
function B_(l, u) {
  const i = { ...u };
  for (const o in u) {
    const s = l[o], f = u[o];
    /^on[A-Z]/.test(o) ? s && f ? i[o] = (...v) => {
      f(...v), s(...v);
    } : s && (i[o] = s) : o === "style" ? i[o] = { ...s, ...f } : o === "className" && (i[o] = [s, f].filter(Boolean).join(" "));
  }
  return { ...l, ...i };
}
function G_(l) {
  var o, s;
  let u = (o = Object.getOwnPropertyDescriptor(l.props, "ref")) == null ? void 0 : o.get, i = u && "isReactWarning" in u && u.isReactWarning;
  return i ? l.ref : (u = (s = Object.getOwnPropertyDescriptor(l, "ref")) == null ? void 0 : s.get, i = u && "isReactWarning" in u && u.isReactWarning, i ? l.props.ref : l.props.ref || l.ref);
}
var $_ = [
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
], In = $_.reduce((l, u) => {
  const i = /* @__PURE__ */ ty(`Primitive.${u}`), o = p.forwardRef((s, f) => {
    const { asChild: g, ...v } = s, y = g ? i : u;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ b.jsx(y, { ...v, ref: f });
  });
  return o.displayName = `Primitive.${u}`, { ...l, [u]: o };
}, {});
function q_(l, u) {
  l && oa.flushSync(() => l.dispatchEvent(u));
}
function Y_(l) {
  const u = p.useRef(l);
  return p.useEffect(() => {
    u.current = l;
  }), p.useMemo(() => (...i) => {
    var o;
    return (o = u.current) == null ? void 0 : o.call(u, ...i);
  }, []);
}
function F_(l, u = globalThis == null ? void 0 : globalThis.document) {
  const i = Y_(l);
  p.useEffect(() => {
    const o = (s) => {
      s.key === "Escape" && i(s);
    };
    return u.addEventListener("keydown", o, { capture: !0 }), () => u.removeEventListener("keydown", o, { capture: !0 });
  }, [i, u]);
}
var X_ = "DismissableLayer", jf = "dismissableLayer.update", Q_ = "dismissableLayer.pointerDownOutside", Z_ = "dismissableLayer.focusOutside", dh, ly = p.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set()
}), ay = p.forwardRef(
  (l, u) => {
    const {
      disableOutsidePointerEvents: i = !1,
      onEscapeKeyDown: o,
      onPointerDownOutside: s,
      onFocusOutside: f,
      onInteractOutside: g,
      onDismiss: v,
      ...y
    } = l, S = p.useContext(ly), [E, h] = p.useState(null), _ = (E == null ? void 0 : E.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, x] = p.useState({}), N = Kn(u, (G) => h(G)), O = Array.from(S.layers), [U] = [...S.layersWithOutsidePointerEventsDisabled].slice(-1), H = O.indexOf(U), Z = E ? O.indexOf(E) : -1, q = S.layersWithOutsidePointerEventsDisabled.size > 0, I = Z >= H, V = P_((G) => {
      const X = G.target, se = [...S.branches].some((Se) => Se.contains(X));
      !I || se || (s == null || s(G), g == null || g(G), G.defaultPrevented || v == null || v());
    }, _), Y = J_((G) => {
      const X = G.target;
      [...S.branches].some((Se) => Se.contains(X)) || (f == null || f(G), g == null || g(G), G.defaultPrevented || v == null || v());
    }, _);
    return F_((G) => {
      Z === S.layers.size - 1 && (o == null || o(G), !G.defaultPrevented && v && (G.preventDefault(), v()));
    }, _), p.useEffect(() => {
      if (E)
        return i && (S.layersWithOutsidePointerEventsDisabled.size === 0 && (dh = _.body.style.pointerEvents, _.body.style.pointerEvents = "none"), S.layersWithOutsidePointerEventsDisabled.add(E)), S.layers.add(E), gh(), () => {
          i && S.layersWithOutsidePointerEventsDisabled.size === 1 && (_.body.style.pointerEvents = dh);
        };
    }, [E, _, i, S]), p.useEffect(() => () => {
      E && (S.layers.delete(E), S.layersWithOutsidePointerEventsDisabled.delete(E), gh());
    }, [E, S]), p.useEffect(() => {
      const G = () => x({});
      return document.addEventListener(jf, G), () => document.removeEventListener(jf, G);
    }, []), /* @__PURE__ */ b.jsx(
      In.div,
      {
        ...y,
        ref: N,
        style: {
          pointerEvents: q ? I ? "auto" : "none" : void 0,
          ...l.style
        },
        onFocusCapture: Xn(l.onFocusCapture, Y.onFocusCapture),
        onBlurCapture: Xn(l.onBlurCapture, Y.onBlurCapture),
        onPointerDownCapture: Xn(
          l.onPointerDownCapture,
          V.onPointerDownCapture
        )
      }
    );
  }
);
ay.displayName = X_;
var K_ = "DismissableLayerBranch", I_ = p.forwardRef((l, u) => {
  const i = p.useContext(ly), o = p.useRef(null), s = Kn(u, o);
  return p.useEffect(() => {
    const f = o.current;
    if (f)
      return i.branches.add(f), () => {
        i.branches.delete(f);
      };
  }, [i.branches]), /* @__PURE__ */ b.jsx(In.div, { ...l, ref: s });
});
I_.displayName = K_;
function P_(l, u = globalThis == null ? void 0 : globalThis.document) {
  const i = ru(l), o = p.useRef(!1), s = p.useRef(() => {
  });
  return p.useEffect(() => {
    const f = (v) => {
      if (v.target && !o.current) {
        let y = function() {
          uy(
            Q_,
            i,
            S,
            { discrete: !0 }
          );
        };
        const S = { originalEvent: v };
        v.pointerType === "touch" ? (u.removeEventListener("click", s.current), s.current = y, u.addEventListener("click", s.current, { once: !0 })) : y();
      } else
        u.removeEventListener("click", s.current);
      o.current = !1;
    }, g = window.setTimeout(() => {
      u.addEventListener("pointerdown", f);
    }, 0);
    return () => {
      window.clearTimeout(g), u.removeEventListener("pointerdown", f), u.removeEventListener("click", s.current);
    };
  }, [u, i]), {
    // ensures we check React component tree (not just DOM tree)
    onPointerDownCapture: () => o.current = !0
  };
}
function J_(l, u = globalThis == null ? void 0 : globalThis.document) {
  const i = ru(l), o = p.useRef(!1);
  return p.useEffect(() => {
    const s = (f) => {
      f.target && !o.current && uy(Z_, i, { originalEvent: f }, {
        discrete: !1
      });
    };
    return u.addEventListener("focusin", s), () => u.removeEventListener("focusin", s);
  }, [u, i]), {
    onFocusCapture: () => o.current = !0,
    onBlurCapture: () => o.current = !1
  };
}
function gh() {
  const l = new CustomEvent(jf);
  document.dispatchEvent(l);
}
function uy(l, u, i, { discrete: o }) {
  const s = i.originalEvent.target, f = new CustomEvent(l, { bubbles: !1, cancelable: !0, detail: i });
  u && s.addEventListener(l, u, { once: !0 }), o ? q_(s, f) : s.dispatchEvent(f);
}
var vf = "focusScope.autoFocusOnMount", mf = "focusScope.autoFocusOnUnmount", vh = { bubbles: !1, cancelable: !0 }, k_ = "FocusScope", iy = p.forwardRef((l, u) => {
  const {
    loop: i = !1,
    trapped: o = !1,
    onMountAutoFocus: s,
    onUnmountAutoFocus: f,
    ...g
  } = l, [v, y] = p.useState(null), S = ru(s), E = ru(f), h = p.useRef(null), _ = Kn(u, (O) => y(O)), x = p.useRef({
    paused: !1,
    pause() {
      this.paused = !0;
    },
    resume() {
      this.paused = !1;
    }
  }).current;
  p.useEffect(() => {
    if (o) {
      let O = function(q) {
        if (x.paused || !v) return;
        const I = q.target;
        v.contains(I) ? h.current = I : Dl(h.current, { select: !0 });
      }, U = function(q) {
        if (x.paused || !v) return;
        const I = q.relatedTarget;
        I !== null && (v.contains(I) || Dl(h.current, { select: !0 }));
      }, H = function(q) {
        if (document.activeElement === document.body)
          for (const V of q)
            V.removedNodes.length > 0 && Dl(v);
      };
      document.addEventListener("focusin", O), document.addEventListener("focusout", U);
      const Z = new MutationObserver(H);
      return v && Z.observe(v, { childList: !0, subtree: !0 }), () => {
        document.removeEventListener("focusin", O), document.removeEventListener("focusout", U), Z.disconnect();
      };
    }
  }, [o, v, x.paused]), p.useEffect(() => {
    if (v) {
      ph.add(x);
      const O = document.activeElement;
      if (!v.contains(O)) {
        const H = new CustomEvent(vf, vh);
        v.addEventListener(vf, S), v.dispatchEvent(H), H.defaultPrevented || (W_(aC(ry(v)), { select: !0 }), document.activeElement === O && Dl(v));
      }
      return () => {
        v.removeEventListener(vf, S), setTimeout(() => {
          const H = new CustomEvent(mf, vh);
          v.addEventListener(mf, E), v.dispatchEvent(H), H.defaultPrevented || Dl(O ?? document.body, { select: !0 }), v.removeEventListener(mf, E), ph.remove(x);
        }, 0);
      };
    }
  }, [v, S, E, x]);
  const N = p.useCallback(
    (O) => {
      if (!i && !o || x.paused) return;
      const U = O.key === "Tab" && !O.altKey && !O.ctrlKey && !O.metaKey, H = document.activeElement;
      if (U && H) {
        const Z = O.currentTarget, [q, I] = eC(Z);
        q && I ? !O.shiftKey && H === I ? (O.preventDefault(), i && Dl(q, { select: !0 })) : O.shiftKey && H === q && (O.preventDefault(), i && Dl(I, { select: !0 })) : H === Z && O.preventDefault();
      }
    },
    [i, o, x.paused]
  );
  return /* @__PURE__ */ b.jsx(In.div, { tabIndex: -1, ...g, ref: _, onKeyDown: N });
});
iy.displayName = k_;
function W_(l, { select: u = !1 } = {}) {
  const i = document.activeElement;
  for (const o of l)
    if (Dl(o, { select: u }), document.activeElement !== i) return;
}
function eC(l) {
  const u = ry(l), i = mh(u, l), o = mh(u.reverse(), l);
  return [i, o];
}
function ry(l) {
  const u = [], i = document.createTreeWalker(l, NodeFilter.SHOW_ELEMENT, {
    acceptNode: (o) => {
      const s = o.tagName === "INPUT" && o.type === "hidden";
      return o.disabled || o.hidden || s ? NodeFilter.FILTER_SKIP : o.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }
  });
  for (; i.nextNode(); ) u.push(i.currentNode);
  return u;
}
function mh(l, u) {
  for (const i of l)
    if (!tC(i, { upTo: u })) return i;
}
function tC(l, { upTo: u }) {
  if (getComputedStyle(l).visibility === "hidden") return !0;
  for (; l; ) {
    if (u !== void 0 && l === u) return !1;
    if (getComputedStyle(l).display === "none") return !0;
    l = l.parentElement;
  }
  return !1;
}
function nC(l) {
  return l instanceof HTMLInputElement && "select" in l;
}
function Dl(l, { select: u = !1 } = {}) {
  if (l && l.focus) {
    const i = document.activeElement;
    l.focus({ preventScroll: !0 }), l !== i && nC(l) && u && l.select();
  }
}
var ph = lC();
function lC() {
  let l = [];
  return {
    add(u) {
      const i = l[0];
      u !== i && (i == null || i.pause()), l = hh(l, u), l.unshift(u);
    },
    remove(u) {
      var i;
      l = hh(l, u), (i = l[0]) == null || i.resume();
    }
  };
}
function hh(l, u) {
  const i = [...l], o = i.indexOf(u);
  return o !== -1 && i.splice(o, 1), i;
}
function aC(l) {
  return l.filter((u) => u.tagName !== "A");
}
var uC = "Portal", oy = p.forwardRef((l, u) => {
  var v;
  const { container: i, ...o } = l, [s, f] = p.useState(!1);
  lo(() => f(!0), []);
  const g = i || s && ((v = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : v.body);
  return g ? U_.createPortal(/* @__PURE__ */ b.jsx(In.div, { ...o, ref: u }), g) : null;
});
oy.displayName = uC;
function iC(l, u) {
  return p.useReducer((i, o) => u[i][o] ?? i, l);
}
var ro = (l) => {
  const { present: u, children: i } = l, o = rC(u), s = typeof i == "function" ? i({ present: o.isPresent }) : p.Children.only(i), f = Kn(o.ref, oC(s));
  return typeof i == "function" || o.isPresent ? p.cloneElement(s, { ref: f }) : null;
};
ro.displayName = "Presence";
function rC(l) {
  const [u, i] = p.useState(), o = p.useRef({}), s = p.useRef(l), f = p.useRef("none"), g = l ? "mounted" : "unmounted", [v, y] = iC(g, {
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
  return p.useEffect(() => {
    const S = Qr(o.current);
    f.current = v === "mounted" ? S : "none";
  }, [v]), lo(() => {
    const S = o.current, E = s.current;
    if (E !== l) {
      const _ = f.current, x = Qr(S);
      l ? y("MOUNT") : x === "none" || (S == null ? void 0 : S.display) === "none" ? y("UNMOUNT") : y(E && _ !== x ? "ANIMATION_OUT" : "UNMOUNT"), s.current = l;
    }
  }, [l, y]), lo(() => {
    if (u) {
      let S;
      const E = u.ownerDocument.defaultView ?? window, h = (x) => {
        const O = Qr(o.current).includes(x.animationName);
        if (x.target === u && O && (y("ANIMATION_END"), !s.current)) {
          const U = u.style.animationFillMode;
          u.style.animationFillMode = "forwards", S = E.setTimeout(() => {
            u.style.animationFillMode === "forwards" && (u.style.animationFillMode = U);
          });
        }
      }, _ = (x) => {
        x.target === u && (f.current = Qr(o.current));
      };
      return u.addEventListener("animationstart", _), u.addEventListener("animationcancel", h), u.addEventListener("animationend", h), () => {
        E.clearTimeout(S), u.removeEventListener("animationstart", _), u.removeEventListener("animationcancel", h), u.removeEventListener("animationend", h);
      };
    } else
      y("ANIMATION_END");
  }, [u, y]), {
    isPresent: ["mounted", "unmountSuspended"].includes(v),
    ref: p.useCallback((S) => {
      S && (o.current = getComputedStyle(S)), i(S);
    }, [])
  };
}
function Qr(l) {
  return (l == null ? void 0 : l.animationName) || "none";
}
function oC(l) {
  var o, s;
  let u = (o = Object.getOwnPropertyDescriptor(l.props, "ref")) == null ? void 0 : o.get, i = u && "isReactWarning" in u && u.isReactWarning;
  return i ? l.ref : (u = (s = Object.getOwnPropertyDescriptor(l, "ref")) == null ? void 0 : s.get, i = u && "isReactWarning" in u && u.isReactWarning, i ? l.props.ref : l.props.ref || l.ref);
}
var pf = 0;
function cC() {
  p.useEffect(() => {
    const l = document.querySelectorAll("[data-radix-focus-guard]");
    return document.body.insertAdjacentElement("afterbegin", l[0] ?? yh()), document.body.insertAdjacentElement("beforeend", l[1] ?? yh()), pf++, () => {
      pf === 1 && document.querySelectorAll("[data-radix-focus-guard]").forEach((u) => u.remove()), pf--;
    };
  }, []);
}
function yh() {
  const l = document.createElement("span");
  return l.setAttribute("data-radix-focus-guard", ""), l.tabIndex = 0, l.style.outline = "none", l.style.opacity = "0", l.style.position = "fixed", l.style.pointerEvents = "none", l;
}
var yn = function() {
  return yn = Object.assign || function(u) {
    for (var i, o = 1, s = arguments.length; o < s; o++) {
      i = arguments[o];
      for (var f in i) Object.prototype.hasOwnProperty.call(i, f) && (u[f] = i[f]);
    }
    return u;
  }, yn.apply(this, arguments);
};
function cy(l, u) {
  var i = {};
  for (var o in l) Object.prototype.hasOwnProperty.call(l, o) && u.indexOf(o) < 0 && (i[o] = l[o]);
  if (l != null && typeof Object.getOwnPropertySymbols == "function")
    for (var s = 0, o = Object.getOwnPropertySymbols(l); s < o.length; s++)
      u.indexOf(o[s]) < 0 && Object.prototype.propertyIsEnumerable.call(l, o[s]) && (i[o[s]] = l[o[s]]);
  return i;
}
function sC(l, u, i) {
  if (i || arguments.length === 2) for (var o = 0, s = u.length, f; o < s; o++)
    (f || !(o in u)) && (f || (f = Array.prototype.slice.call(u, 0, o)), f[o] = u[o]);
  return l.concat(f || Array.prototype.slice.call(u));
}
var eo = "right-scroll-bar-position", to = "width-before-scroll-bar", fC = "with-scroll-bars-hidden", dC = "--removed-body-scroll-bar-size";
function hf(l, u) {
  return typeof l == "function" ? l(u) : l && (l.current = u), l;
}
function gC(l, u) {
  var i = p.useState(function() {
    return {
      // value
      value: l,
      // last callback
      callback: u,
      // "memoized" public interface
      facade: {
        get current() {
          return i.value;
        },
        set current(o) {
          var s = i.value;
          s !== o && (i.value = o, i.callback(o, s));
        }
      }
    };
  })[0];
  return i.callback = u, i.facade;
}
var vC = typeof window < "u" ? p.useLayoutEffect : p.useEffect, Sh = /* @__PURE__ */ new WeakMap();
function mC(l, u) {
  var i = gC(null, function(o) {
    return l.forEach(function(s) {
      return hf(s, o);
    });
  });
  return vC(function() {
    var o = Sh.get(i);
    if (o) {
      var s = new Set(o), f = new Set(l), g = i.current;
      s.forEach(function(v) {
        f.has(v) || hf(v, null);
      }), f.forEach(function(v) {
        s.has(v) || hf(v, g);
      });
    }
    Sh.set(i, l);
  }, [l]), i;
}
function pC(l) {
  return l;
}
function hC(l, u) {
  u === void 0 && (u = pC);
  var i = [], o = !1, s = {
    read: function() {
      if (o)
        throw new Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
      return i.length ? i[i.length - 1] : l;
    },
    useMedium: function(f) {
      var g = u(f, o);
      return i.push(g), function() {
        i = i.filter(function(v) {
          return v !== g;
        });
      };
    },
    assignSyncMedium: function(f) {
      for (o = !0; i.length; ) {
        var g = i;
        i = [], g.forEach(f);
      }
      i = {
        push: function(v) {
          return f(v);
        },
        filter: function() {
          return i;
        }
      };
    },
    assignMedium: function(f) {
      o = !0;
      var g = [];
      if (i.length) {
        var v = i;
        i = [], v.forEach(f), g = i;
      }
      var y = function() {
        var E = g;
        g = [], E.forEach(f);
      }, S = function() {
        return Promise.resolve().then(y);
      };
      S(), i = {
        push: function(E) {
          g.push(E), S();
        },
        filter: function(E) {
          return g = g.filter(E), i;
        }
      };
    }
  };
  return s;
}
function yC(l) {
  l === void 0 && (l = {});
  var u = hC(null);
  return u.options = yn({ async: !0, ssr: !1 }, l), u;
}
var sy = function(l) {
  var u = l.sideCar, i = cy(l, ["sideCar"]);
  if (!u)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var o = u.read();
  if (!o)
    throw new Error("Sidecar medium not found");
  return p.createElement(o, yn({}, i));
};
sy.isSideCarExport = !0;
function SC(l, u) {
  return l.useMedium(u), sy;
}
var fy = yC(), yf = function() {
}, oo = p.forwardRef(function(l, u) {
  var i = p.useRef(null), o = p.useState({
    onScrollCapture: yf,
    onWheelCapture: yf,
    onTouchMoveCapture: yf
  }), s = o[0], f = o[1], g = l.forwardProps, v = l.children, y = l.className, S = l.removeScrollBar, E = l.enabled, h = l.shards, _ = l.sideCar, x = l.noRelative, N = l.noIsolation, O = l.inert, U = l.allowPinchZoom, H = l.as, Z = H === void 0 ? "div" : H, q = l.gapMode, I = cy(l, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), V = _, Y = mC([i, u]), G = yn(yn({}, I), s);
  return p.createElement(
    p.Fragment,
    null,
    E && p.createElement(V, { sideCar: fy, removeScrollBar: S, shards: h, noRelative: x, noIsolation: N, inert: O, setCallbacks: f, allowPinchZoom: !!U, lockRef: i, gapMode: q }),
    g ? p.cloneElement(p.Children.only(v), yn(yn({}, G), { ref: Y })) : p.createElement(Z, yn({}, G, { className: y, ref: Y }), v)
  );
});
oo.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
oo.classNames = {
  fullWidth: to,
  zeroRight: eo
};
var EC = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function bC() {
  if (!document)
    return null;
  var l = document.createElement("style");
  l.type = "text/css";
  var u = EC();
  return u && l.setAttribute("nonce", u), l;
}
function _C(l, u) {
  l.styleSheet ? l.styleSheet.cssText = u : l.appendChild(document.createTextNode(u));
}
function CC(l) {
  var u = document.head || document.getElementsByTagName("head")[0];
  u.appendChild(l);
}
var xC = function() {
  var l = 0, u = null;
  return {
    add: function(i) {
      l == 0 && (u = bC()) && (_C(u, i), CC(u)), l++;
    },
    remove: function() {
      l--, !l && u && (u.parentNode && u.parentNode.removeChild(u), u = null);
    }
  };
}, RC = function() {
  var l = xC();
  return function(u, i) {
    p.useEffect(function() {
      return l.add(u), function() {
        l.remove();
      };
    }, [u && i]);
  };
}, dy = function() {
  var l = RC(), u = function(i) {
    var o = i.styles, s = i.dynamic;
    return l(o, s), null;
  };
  return u;
}, TC = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, Sf = function(l) {
  return parseInt(l || "", 10) || 0;
}, DC = function(l) {
  var u = window.getComputedStyle(document.body), i = u[l === "padding" ? "paddingLeft" : "marginLeft"], o = u[l === "padding" ? "paddingTop" : "marginTop"], s = u[l === "padding" ? "paddingRight" : "marginRight"];
  return [Sf(i), Sf(o), Sf(s)];
}, OC = function(l) {
  if (l === void 0 && (l = "margin"), typeof window > "u")
    return TC;
  var u = DC(l), i = document.documentElement.clientWidth, o = window.innerWidth;
  return {
    left: u[0],
    top: u[1],
    right: u[2],
    gap: Math.max(0, o - i + u[2] - u[0])
  };
}, AC = dy(), uu = "data-scroll-locked", wC = function(l, u, i, o) {
  var s = l.left, f = l.top, g = l.right, v = l.gap;
  return i === void 0 && (i = "margin"), `
  .`.concat(fC, ` {
   overflow: hidden `).concat(o, `;
   padding-right: `).concat(v, "px ").concat(o, `;
  }
  body[`).concat(uu, `] {
    overflow: hidden `).concat(o, `;
    overscroll-behavior: contain;
    `).concat([
    u && "position: relative ".concat(o, ";"),
    i === "margin" && `
    padding-left: `.concat(s, `px;
    padding-top: `).concat(f, `px;
    padding-right: `).concat(g, `px;
    margin-left:0;
    margin-top:0;
    margin-right: `).concat(v, "px ").concat(o, `;
    `),
    i === "padding" && "padding-right: ".concat(v, "px ").concat(o, ";")
  ].filter(Boolean).join(""), `
  }
  
  .`).concat(eo, ` {
    right: `).concat(v, "px ").concat(o, `;
  }
  
  .`).concat(to, ` {
    margin-right: `).concat(v, "px ").concat(o, `;
  }
  
  .`).concat(eo, " .").concat(eo, ` {
    right: 0 `).concat(o, `;
  }
  
  .`).concat(to, " .").concat(to, ` {
    margin-right: 0 `).concat(o, `;
  }
  
  body[`).concat(uu, `] {
    `).concat(dC, ": ").concat(v, `px;
  }
`);
}, Eh = function() {
  var l = parseInt(document.body.getAttribute(uu) || "0", 10);
  return isFinite(l) ? l : 0;
}, NC = function() {
  p.useEffect(function() {
    return document.body.setAttribute(uu, (Eh() + 1).toString()), function() {
      var l = Eh() - 1;
      l <= 0 ? document.body.removeAttribute(uu) : document.body.setAttribute(uu, l.toString());
    };
  }, []);
}, MC = function(l) {
  var u = l.noRelative, i = l.noImportant, o = l.gapMode, s = o === void 0 ? "margin" : o;
  NC();
  var f = p.useMemo(function() {
    return OC(s);
  }, [s]);
  return p.createElement(AC, { styles: wC(f, !u, s, i ? "" : "!important") });
}, Uf = !1;
if (typeof window < "u")
  try {
    var Zr = Object.defineProperty({}, "passive", {
      get: function() {
        return Uf = !0, !0;
      }
    });
    window.addEventListener("test", Zr, Zr), window.removeEventListener("test", Zr, Zr);
  } catch {
    Uf = !1;
  }
var tu = Uf ? { passive: !1 } : !1, zC = function(l) {
  return l.tagName === "TEXTAREA";
}, gy = function(l, u) {
  if (!(l instanceof Element))
    return !1;
  var i = window.getComputedStyle(l);
  return (
    // not-not-scrollable
    i[u] !== "hidden" && // contains scroll inside self
    !(i.overflowY === i.overflowX && !zC(l) && i[u] === "visible")
  );
}, jC = function(l) {
  return gy(l, "overflowY");
}, UC = function(l) {
  return gy(l, "overflowX");
}, bh = function(l, u) {
  var i = u.ownerDocument, o = u;
  do {
    typeof ShadowRoot < "u" && o instanceof ShadowRoot && (o = o.host);
    var s = vy(l, o);
    if (s) {
      var f = my(l, o), g = f[1], v = f[2];
      if (g > v)
        return !0;
    }
    o = o.parentNode;
  } while (o && o !== i.body);
  return !1;
}, HC = function(l) {
  var u = l.scrollTop, i = l.scrollHeight, o = l.clientHeight;
  return [
    u,
    i,
    o
  ];
}, VC = function(l) {
  var u = l.scrollLeft, i = l.scrollWidth, o = l.clientWidth;
  return [
    u,
    i,
    o
  ];
}, vy = function(l, u) {
  return l === "v" ? jC(u) : UC(u);
}, my = function(l, u) {
  return l === "v" ? HC(u) : VC(u);
}, LC = function(l, u) {
  return l === "h" && u === "rtl" ? -1 : 1;
}, BC = function(l, u, i, o, s) {
  var f = LC(l, window.getComputedStyle(u).direction), g = f * o, v = i.target, y = u.contains(v), S = !1, E = g > 0, h = 0, _ = 0;
  do {
    if (!v)
      break;
    var x = my(l, v), N = x[0], O = x[1], U = x[2], H = O - U - f * N;
    (N || H) && vy(l, v) && (h += H, _ += N);
    var Z = v.parentNode;
    v = Z && Z.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? Z.host : Z;
  } while (
    // portaled content
    !y && v !== document.body || // self content
    y && (u.contains(v) || u === v)
  );
  return (E && Math.abs(h) < 1 || !E && Math.abs(_) < 1) && (S = !0), S;
}, Kr = function(l) {
  return "changedTouches" in l ? [l.changedTouches[0].clientX, l.changedTouches[0].clientY] : [0, 0];
}, _h = function(l) {
  return [l.deltaX, l.deltaY];
}, Ch = function(l) {
  return l && "current" in l ? l.current : l;
}, GC = function(l, u) {
  return l[0] === u[0] && l[1] === u[1];
}, $C = function(l) {
  return `
  .block-interactivity-`.concat(l, ` {pointer-events: none;}
  .allow-interactivity-`).concat(l, ` {pointer-events: all;}
`);
}, qC = 0, nu = [];
function YC(l) {
  var u = p.useRef([]), i = p.useRef([0, 0]), o = p.useRef(), s = p.useState(qC++)[0], f = p.useState(dy)[0], g = p.useRef(l);
  p.useEffect(function() {
    g.current = l;
  }, [l]), p.useEffect(function() {
    if (l.inert) {
      document.body.classList.add("block-interactivity-".concat(s));
      var O = sC([l.lockRef.current], (l.shards || []).map(Ch), !0).filter(Boolean);
      return O.forEach(function(U) {
        return U.classList.add("allow-interactivity-".concat(s));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(s)), O.forEach(function(U) {
          return U.classList.remove("allow-interactivity-".concat(s));
        });
      };
    }
  }, [l.inert, l.lockRef.current, l.shards]);
  var v = p.useCallback(function(O, U) {
    if ("touches" in O && O.touches.length === 2 || O.type === "wheel" && O.ctrlKey)
      return !g.current.allowPinchZoom;
    var H = Kr(O), Z = i.current, q = "deltaX" in O ? O.deltaX : Z[0] - H[0], I = "deltaY" in O ? O.deltaY : Z[1] - H[1], V, Y = O.target, G = Math.abs(q) > Math.abs(I) ? "h" : "v";
    if ("touches" in O && G === "h" && Y.type === "range")
      return !1;
    var X = window.getSelection(), se = X && X.anchorNode, Se = se ? se === Y || se.contains(Y) : !1;
    if (Se)
      return !1;
    var Me = bh(G, Y);
    if (!Me)
      return !0;
    if (Me ? V = G : (V = G === "v" ? "h" : "v", Me = bh(G, Y)), !Me)
      return !1;
    if (!o.current && "changedTouches" in O && (q || I) && (o.current = V), !V)
      return !0;
    var ge = o.current || V;
    return BC(ge, U, O, ge === "h" ? q : I);
  }, []), y = p.useCallback(function(O) {
    var U = O;
    if (!(!nu.length || nu[nu.length - 1] !== f)) {
      var H = "deltaY" in U ? _h(U) : Kr(U), Z = u.current.filter(function(V) {
        return V.name === U.type && (V.target === U.target || U.target === V.shadowParent) && GC(V.delta, H);
      })[0];
      if (Z && Z.should) {
        U.cancelable && U.preventDefault();
        return;
      }
      if (!Z) {
        var q = (g.current.shards || []).map(Ch).filter(Boolean).filter(function(V) {
          return V.contains(U.target);
        }), I = q.length > 0 ? v(U, q[0]) : !g.current.noIsolation;
        I && U.cancelable && U.preventDefault();
      }
    }
  }, []), S = p.useCallback(function(O, U, H, Z) {
    var q = { name: O, delta: U, target: H, should: Z, shadowParent: FC(H) };
    u.current.push(q), setTimeout(function() {
      u.current = u.current.filter(function(I) {
        return I !== q;
      });
    }, 1);
  }, []), E = p.useCallback(function(O) {
    i.current = Kr(O), o.current = void 0;
  }, []), h = p.useCallback(function(O) {
    S(O.type, _h(O), O.target, v(O, l.lockRef.current));
  }, []), _ = p.useCallback(function(O) {
    S(O.type, Kr(O), O.target, v(O, l.lockRef.current));
  }, []);
  p.useEffect(function() {
    return nu.push(f), l.setCallbacks({
      onScrollCapture: h,
      onWheelCapture: h,
      onTouchMoveCapture: _
    }), document.addEventListener("wheel", y, tu), document.addEventListener("touchmove", y, tu), document.addEventListener("touchstart", E, tu), function() {
      nu = nu.filter(function(O) {
        return O !== f;
      }), document.removeEventListener("wheel", y, tu), document.removeEventListener("touchmove", y, tu), document.removeEventListener("touchstart", E, tu);
    };
  }, []);
  var x = l.removeScrollBar, N = l.inert;
  return p.createElement(
    p.Fragment,
    null,
    N ? p.createElement(f, { styles: $C(s) }) : null,
    x ? p.createElement(MC, { noRelative: l.noRelative, gapMode: l.gapMode }) : null
  );
}
function FC(l) {
  for (var u = null; l !== null; )
    l instanceof ShadowRoot && (u = l.host, l = l.host), l = l.parentNode;
  return u;
}
const XC = SC(fy, YC);
var td = p.forwardRef(function(l, u) {
  return p.createElement(oo, yn({}, l, { ref: u, sideCar: XC }));
});
td.classNames = oo.classNames;
var QC = function(l) {
  if (typeof document > "u")
    return null;
  var u = Array.isArray(l) ? l[0] : l;
  return u.ownerDocument.body;
}, lu = /* @__PURE__ */ new WeakMap(), Ir = /* @__PURE__ */ new WeakMap(), Pr = {}, Ef = 0, py = function(l) {
  return l && (l.host || py(l.parentNode));
}, ZC = function(l, u) {
  return u.map(function(i) {
    if (l.contains(i))
      return i;
    var o = py(i);
    return o && l.contains(o) ? o : (console.error("aria-hidden", i, "in not contained inside", l, ". Doing nothing"), null);
  }).filter(function(i) {
    return !!i;
  });
}, KC = function(l, u, i, o) {
  var s = ZC(u, Array.isArray(l) ? l : [l]);
  Pr[i] || (Pr[i] = /* @__PURE__ */ new WeakMap());
  var f = Pr[i], g = [], v = /* @__PURE__ */ new Set(), y = new Set(s), S = function(h) {
    !h || v.has(h) || (v.add(h), S(h.parentNode));
  };
  s.forEach(S);
  var E = function(h) {
    !h || y.has(h) || Array.prototype.forEach.call(h.children, function(_) {
      if (v.has(_))
        E(_);
      else
        try {
          var x = _.getAttribute(o), N = x !== null && x !== "false", O = (lu.get(_) || 0) + 1, U = (f.get(_) || 0) + 1;
          lu.set(_, O), f.set(_, U), g.push(_), O === 1 && N && Ir.set(_, !0), U === 1 && _.setAttribute(i, "true"), N || _.setAttribute(o, "true");
        } catch (H) {
          console.error("aria-hidden: cannot operate on ", _, H);
        }
    });
  };
  return E(u), v.clear(), Ef++, function() {
    g.forEach(function(h) {
      var _ = lu.get(h) - 1, x = f.get(h) - 1;
      lu.set(h, _), f.set(h, x), _ || (Ir.has(h) || h.removeAttribute(o), Ir.delete(h)), x || h.removeAttribute(i);
    }), Ef--, Ef || (lu = /* @__PURE__ */ new WeakMap(), lu = /* @__PURE__ */ new WeakMap(), Ir = /* @__PURE__ */ new WeakMap(), Pr = {});
  };
}, IC = function(l, u, i) {
  i === void 0 && (i = "data-aria-hidden");
  var o = Array.from(Array.isArray(l) ? l : [l]), s = QC(l);
  return s ? (o.push.apply(o, Array.from(s.querySelectorAll("[aria-live], script"))), KC(o, s, i, "aria-hidden")) : function() {
    return null;
  };
}, nd = "Dialog", [hy, yy] = Wh(nd), [PC, nn] = hy(nd), Sy = (l) => {
  const {
    __scopeDialog: u,
    children: i,
    open: o,
    defaultOpen: s,
    onOpenChange: f,
    modal: g = !0
  } = l, v = p.useRef(null), y = p.useRef(null), [S = !1, E] = z_({
    prop: o,
    defaultProp: s,
    onChange: f
  });
  return /* @__PURE__ */ b.jsx(
    PC,
    {
      scope: u,
      triggerRef: v,
      contentRef: y,
      contentId: gf(),
      titleId: gf(),
      descriptionId: gf(),
      open: S,
      onOpenChange: E,
      onOpenToggle: p.useCallback(() => E((h) => !h), [E]),
      modal: g,
      children: i
    }
  );
};
Sy.displayName = nd;
var Ey = "DialogTrigger", by = p.forwardRef(
  (l, u) => {
    const { __scopeDialog: i, ...o } = l, s = nn(Ey, i), f = Kn(u, s.triggerRef);
    return /* @__PURE__ */ b.jsx(
      In.button,
      {
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": s.open,
        "aria-controls": s.contentId,
        "data-state": ud(s.open),
        ...o,
        ref: f,
        onClick: Xn(l.onClick, s.onOpenToggle)
      }
    );
  }
);
by.displayName = Ey;
var ld = "DialogPortal", [JC, _y] = hy(ld, {
  forceMount: void 0
}), Cy = (l) => {
  const { __scopeDialog: u, forceMount: i, children: o, container: s } = l, f = nn(ld, u);
  return /* @__PURE__ */ b.jsx(JC, { scope: u, forceMount: i, children: p.Children.map(o, (g) => /* @__PURE__ */ b.jsx(ro, { present: i || f.open, children: /* @__PURE__ */ b.jsx(oy, { asChild: !0, container: s, children: g }) })) });
};
Cy.displayName = ld;
var ao = "DialogOverlay", xy = p.forwardRef(
  (l, u) => {
    const i = _y(ao, l.__scopeDialog), { forceMount: o = i.forceMount, ...s } = l, f = nn(ao, l.__scopeDialog);
    return f.modal ? /* @__PURE__ */ b.jsx(ro, { present: o || f.open, children: /* @__PURE__ */ b.jsx(WC, { ...s, ref: u }) }) : null;
  }
);
xy.displayName = ao;
var kC = /* @__PURE__ */ ty("DialogOverlay.RemoveScroll"), WC = p.forwardRef(
  (l, u) => {
    const { __scopeDialog: i, ...o } = l, s = nn(ao, i);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside `RemoveScroll`
      // ie. when `Overlay` and `Content` are siblings
      /* @__PURE__ */ b.jsx(td, { as: kC, allowPinchZoom: !0, shards: [s.contentRef], children: /* @__PURE__ */ b.jsx(
        In.div,
        {
          "data-state": ud(s.open),
          ...o,
          ref: u,
          style: { pointerEvents: "auto", ...o.style }
        }
      ) })
    );
  }
), ia = "DialogContent", Ry = p.forwardRef(
  (l, u) => {
    const i = _y(ia, l.__scopeDialog), { forceMount: o = i.forceMount, ...s } = l, f = nn(ia, l.__scopeDialog);
    return /* @__PURE__ */ b.jsx(ro, { present: o || f.open, children: f.modal ? /* @__PURE__ */ b.jsx(ex, { ...s, ref: u }) : /* @__PURE__ */ b.jsx(tx, { ...s, ref: u }) });
  }
);
Ry.displayName = ia;
var ex = p.forwardRef(
  (l, u) => {
    const i = nn(ia, l.__scopeDialog), o = p.useRef(null), s = Kn(u, i.contentRef, o);
    return p.useEffect(() => {
      const f = o.current;
      if (f) return IC(f);
    }, []), /* @__PURE__ */ b.jsx(
      Ty,
      {
        ...l,
        ref: s,
        trapFocus: i.open,
        disableOutsidePointerEvents: !0,
        onCloseAutoFocus: Xn(l.onCloseAutoFocus, (f) => {
          var g;
          f.preventDefault(), (g = i.triggerRef.current) == null || g.focus();
        }),
        onPointerDownOutside: Xn(l.onPointerDownOutside, (f) => {
          const g = f.detail.originalEvent, v = g.button === 0 && g.ctrlKey === !0;
          (g.button === 2 || v) && f.preventDefault();
        }),
        onFocusOutside: Xn(
          l.onFocusOutside,
          (f) => f.preventDefault()
        )
      }
    );
  }
), tx = p.forwardRef(
  (l, u) => {
    const i = nn(ia, l.__scopeDialog), o = p.useRef(!1), s = p.useRef(!1);
    return /* @__PURE__ */ b.jsx(
      Ty,
      {
        ...l,
        ref: u,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (f) => {
          var g, v;
          (g = l.onCloseAutoFocus) == null || g.call(l, f), f.defaultPrevented || (o.current || (v = i.triggerRef.current) == null || v.focus(), f.preventDefault()), o.current = !1, s.current = !1;
        },
        onInteractOutside: (f) => {
          var y, S;
          (y = l.onInteractOutside) == null || y.call(l, f), f.defaultPrevented || (o.current = !0, f.detail.originalEvent.type === "pointerdown" && (s.current = !0));
          const g = f.target;
          ((S = i.triggerRef.current) == null ? void 0 : S.contains(g)) && f.preventDefault(), f.detail.originalEvent.type === "focusin" && s.current && f.preventDefault();
        }
      }
    );
  }
), Ty = p.forwardRef(
  (l, u) => {
    const { __scopeDialog: i, trapFocus: o, onOpenAutoFocus: s, onCloseAutoFocus: f, ...g } = l, v = nn(ia, i), y = p.useRef(null), S = Kn(u, y);
    return cC(), /* @__PURE__ */ b.jsxs(b.Fragment, { children: [
      /* @__PURE__ */ b.jsx(
        iy,
        {
          asChild: !0,
          loop: !0,
          trapped: o,
          onMountAutoFocus: s,
          onUnmountAutoFocus: f,
          children: /* @__PURE__ */ b.jsx(
            ay,
            {
              role: "dialog",
              id: v.contentId,
              "aria-describedby": v.descriptionId,
              "aria-labelledby": v.titleId,
              "data-state": ud(v.open),
              ...g,
              ref: S,
              onDismiss: () => v.onOpenChange(!1)
            }
          )
        }
      ),
      /* @__PURE__ */ b.jsxs(b.Fragment, { children: [
        /* @__PURE__ */ b.jsx(lx, { titleId: v.titleId }),
        /* @__PURE__ */ b.jsx(ux, { contentRef: y, descriptionId: v.descriptionId })
      ] })
    ] });
  }
), ad = "DialogTitle", Dy = p.forwardRef(
  (l, u) => {
    const { __scopeDialog: i, ...o } = l, s = nn(ad, i);
    return /* @__PURE__ */ b.jsx(In.h2, { id: s.titleId, ...o, ref: u });
  }
);
Dy.displayName = ad;
var Oy = "DialogDescription", Ay = p.forwardRef(
  (l, u) => {
    const { __scopeDialog: i, ...o } = l, s = nn(Oy, i);
    return /* @__PURE__ */ b.jsx(In.p, { id: s.descriptionId, ...o, ref: u });
  }
);
Ay.displayName = Oy;
var wy = "DialogClose", Ny = p.forwardRef(
  (l, u) => {
    const { __scopeDialog: i, ...o } = l, s = nn(wy, i);
    return /* @__PURE__ */ b.jsx(
      In.button,
      {
        type: "button",
        ...o,
        ref: u,
        onClick: Xn(l.onClick, () => s.onOpenChange(!1))
      }
    );
  }
);
Ny.displayName = wy;
function ud(l) {
  return l ? "open" : "closed";
}
var My = "DialogTitleWarning", [nx, zy] = A_(My, {
  contentName: ia,
  titleName: ad,
  docsSlug: "dialog"
}), lx = ({ titleId: l }) => {
  const u = zy(My), i = `\`${u.contentName}\` requires a \`${u.titleName}\` for the component to be accessible for screen reader users.

If you want to hide the \`${u.titleName}\`, you can wrap it with our VisuallyHidden component.

For more information, see https://radix-ui.com/primitives/docs/components/${u.docsSlug}`;
  return p.useEffect(() => {
    l && (document.getElementById(l) || console.error(i));
  }, [i, l]), null;
}, ax = "DialogDescriptionWarning", ux = ({ contentRef: l, descriptionId: u }) => {
  const o = `Warning: Missing \`Description\` or \`aria-describedby={undefined}\` for {${zy(ax).contentName}}.`;
  return p.useEffect(() => {
    var f;
    const s = (f = l.current) == null ? void 0 : f.getAttribute("aria-describedby");
    u && s && (document.getElementById(u) || console.warn(o));
  }, [o, l, u]), null;
}, ix = Sy, rx = by, ox = Cy, cx = xy, sx = Ry, fx = Dy, dx = Ay, jy = Ny, Uy = "AlertDialog", [gx] = Wh(Uy, [
  yy
]), Pn = yy(), Hy = (l) => {
  const { __scopeAlertDialog: u, ...i } = l, o = Pn(u);
  return /* @__PURE__ */ b.jsx(ix, { ...o, ...i, modal: !0 });
};
Hy.displayName = Uy;
var vx = "AlertDialogTrigger", mx = p.forwardRef(
  (l, u) => {
    const { __scopeAlertDialog: i, ...o } = l, s = Pn(i);
    return /* @__PURE__ */ b.jsx(rx, { ...s, ...o, ref: u });
  }
);
mx.displayName = vx;
var px = "AlertDialogPortal", Vy = (l) => {
  const { __scopeAlertDialog: u, ...i } = l, o = Pn(u);
  return /* @__PURE__ */ b.jsx(ox, { ...o, ...i });
};
Vy.displayName = px;
var hx = "AlertDialogOverlay", Ly = p.forwardRef(
  (l, u) => {
    const { __scopeAlertDialog: i, ...o } = l, s = Pn(i);
    return /* @__PURE__ */ b.jsx(cx, { ...s, ...o, ref: u });
  }
);
Ly.displayName = hx;
var iu = "AlertDialogContent", [yx, Sx] = gx(iu), Ex = /* @__PURE__ */ V_("AlertDialogContent"), By = p.forwardRef(
  (l, u) => {
    const { __scopeAlertDialog: i, children: o, ...s } = l, f = Pn(i), g = p.useRef(null), v = Kn(u, g), y = p.useRef(null);
    return /* @__PURE__ */ b.jsx(
      nx,
      {
        contentName: iu,
        titleName: Gy,
        docsSlug: "alert-dialog",
        children: /* @__PURE__ */ b.jsx(yx, { scope: i, cancelRef: y, children: /* @__PURE__ */ b.jsxs(
          sx,
          {
            role: "alertdialog",
            ...f,
            ...s,
            ref: v,
            onOpenAutoFocus: Xn(s.onOpenAutoFocus, (S) => {
              var E;
              S.preventDefault(), (E = y.current) == null || E.focus({ preventScroll: !0 });
            }),
            onPointerDownOutside: (S) => S.preventDefault(),
            onInteractOutside: (S) => S.preventDefault(),
            children: [
              /* @__PURE__ */ b.jsx(Ex, { children: o }),
              /* @__PURE__ */ b.jsx(Cx, { contentRef: g })
            ]
          }
        ) })
      }
    );
  }
);
By.displayName = iu;
var Gy = "AlertDialogTitle", $y = p.forwardRef(
  (l, u) => {
    const { __scopeAlertDialog: i, ...o } = l, s = Pn(i);
    return /* @__PURE__ */ b.jsx(fx, { ...s, ...o, ref: u });
  }
);
$y.displayName = Gy;
var qy = "AlertDialogDescription", Yy = p.forwardRef((l, u) => {
  const { __scopeAlertDialog: i, ...o } = l, s = Pn(i);
  return /* @__PURE__ */ b.jsx(dx, { ...s, ...o, ref: u });
});
Yy.displayName = qy;
var bx = "AlertDialogAction", _x = p.forwardRef(
  (l, u) => {
    const { __scopeAlertDialog: i, ...o } = l, s = Pn(i);
    return /* @__PURE__ */ b.jsx(jy, { ...s, ...o, ref: u });
  }
);
_x.displayName = bx;
var Fy = "AlertDialogCancel", Xy = p.forwardRef(
  (l, u) => {
    const { __scopeAlertDialog: i, ...o } = l, { cancelRef: s } = Sx(Fy, i), f = Pn(i), g = Kn(u, s);
    return /* @__PURE__ */ b.jsx(jy, { ...f, ...o, ref: g });
  }
);
Xy.displayName = Fy;
var Cx = ({ contentRef: l }) => {
  const u = `\`${iu}\` requires a description for the component to be accessible for screen reader users.

You can add a description to the \`${iu}\` by passing a \`${qy}\` component as a child, which also benefits sighted users by adding visible context to the dialog.

Alternatively, you can use your own component as a description by assigning it an \`id\` and passing the same value to the \`aria-describedby\` prop in \`${iu}\`. If the description is confusing or duplicative for sighted users, you can use the \`@radix-ui/react-visually-hidden\` primitive as a wrapper around your description component.

For more information, see https://radix-ui.com/primitives/docs/components/alert-dialog`;
  return p.useEffect(() => {
    var o;
    document.getElementById(
      (o = l.current) == null ? void 0 : o.getAttribute("aria-describedby")
    ) || console.warn(u);
  }, [u, l]), null;
}, xx = Hy, Rx = Vy, Tx = Ly, Dx = By, Ox = Xy, Ax = $y, wx = Yy, Qy = !!(typeof window < "u" && window.document && window.document.createElement), Nx = Object.defineProperty, cu = (l, u) => Nx(l, "name", { value: u, configurable: !0 });
function Nl(l, u, { checkForDefaultPrevented: i = !0 } = {}) {
  return /* @__PURE__ */ cu(function(s) {
    if (l == null || l(s), i === !1 || !s || !s.defaultPrevented)
      return u == null ? void 0 : u(s);
  }, "handleEvent");
}
cu(Nl, "composeEventHandlers");
function Mx(l) {
  var u;
  if (!Qy)
    throw new Error("Cannot access window outside of the DOM");
  return ((u = l == null ? void 0 : l.ownerDocument) == null ? void 0 : u.defaultView) ?? window;
}
cu(Mx, "getOwnerWindow");
function Hf(l) {
  if (!Qy)
    throw new Error("Cannot access document outside of the DOM");
  return (l == null ? void 0 : l.ownerDocument) ?? document;
}
cu(Hf, "getOwnerDocument");
function Zy(l, u = !1) {
  const { activeElement: i } = Hf(l);
  if (!(i != null && i.nodeName))
    return null;
  if (Ky(i) && i.contentDocument)
    return Zy(i.contentDocument.body, u);
  if (u) {
    const o = i.getAttribute("aria-activedescendant");
    if (o) {
      const s = Hf(i).getElementById(o);
      if (s)
        return s;
    }
  }
  return i;
}
cu(Zy, "getActiveElement");
function Ky(l) {
  return l.tagName === "IFRAME";
}
cu(Ky, "isFrame");
var zx = Object.defineProperty, id = (l, u) => zx(l, "name", { value: u, configurable: !0 });
function Vf(l, u) {
  if (typeof l == "function")
    return l(u);
  l != null && (l.current = u);
}
id(Vf, "setRef");
function Iy(...l) {
  return (u) => {
    let i = !1;
    const o = l.map((s) => {
      const f = Vf(s, u);
      return !i && typeof f == "function" && (i = !0), f;
    });
    if (i)
      return () => {
        for (let s = 0; s < o.length; s++) {
          const f = o[s];
          typeof f == "function" ? f() : Vf(l[s], null);
        }
      };
  };
}
id(Iy, "composeRefs");
function co(...l) {
  return p.useCallback(Iy(...l), l);
}
id(co, "useComposedRefs");
var jx = Object.defineProperty, Ft = (l, u) => jx(l, "name", { value: u, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function Ux(l, u) {
  const i = p.createContext(u);
  i.displayName = l + "Context";
  const o = /* @__PURE__ */ Ft((f) => {
    const { children: g, ...v } = f, y = p.useMemo(() => v, Object.values(v));
    return /* @__PURE__ */ b.jsx(i.Provider, { value: y, children: g });
  }, "Provider");
  o.displayName = l + "Provider";
  function s(f, g = {}) {
    const { optional: v = !1 } = g, y = p.useContext(i);
    if (y) return y;
    if (u !== void 0) return u;
    if (!v)
      throw new Error(`\`${f}\` must be used within \`${l}\``);
  }
  return Ft(s, "useContext"), [o, s];
}
Ft(Ux, "createContext");
// @__NO_SIDE_EFFECTS__
function Py(l, u = []) {
  let i = [];
  function o(f, g) {
    const v = p.createContext(g);
    v.displayName = f + "Context";
    const y = i.length;
    i = [...i, g];
    const S = /* @__PURE__ */ Ft((h) => {
      var H;
      const { scope: _, children: x, ...N } = h, O = ((H = _ == null ? void 0 : _[l]) == null ? void 0 : H[y]) || v, U = p.useMemo(() => N, Object.values(N));
      return /* @__PURE__ */ b.jsx(O.Provider, { value: U, children: x });
    }, "Provider");
    S.displayName = f + "Provider";
    function E(h, _, x = {}) {
      var H;
      const { optional: N = !1 } = x, O = ((H = _ == null ? void 0 : _[l]) == null ? void 0 : H[y]) || v, U = p.useContext(O);
      if (U) return U;
      if (g !== void 0) return g;
      if (!N)
        throw new Error(`\`${h}\` must be used within \`${f}\``);
    }
    return Ft(E, "useContext"), [S, E];
  }
  Ft(o, "createContext");
  const s = /* @__PURE__ */ Ft(() => {
    const f = i.map((g) => p.createContext(g));
    return /* @__PURE__ */ Ft(function(v) {
      const y = (v == null ? void 0 : v[l]) || f;
      return p.useMemo(
        () => ({ [`__scope${l}`]: { ...v, [l]: y } }),
        [v, y]
      );
    }, "useScope");
  }, "createScope");
  return s.scopeName = l, [o, Jy(s, ...u)];
}
Ft(Py, "createContextScope");
function Jy(...l) {
  const u = l[0];
  if (l.length === 1) return u;
  const i = /* @__PURE__ */ Ft(() => {
    const o = l.map((s) => ({
      useScope: s(),
      scopeName: s.scopeName
    }));
    return /* @__PURE__ */ Ft(function(f) {
      const g = o.reduce((v, { useScope: y, scopeName: S }) => {
        const h = y(f)[`__scope${S}`];
        return { ...v, ...h };
      }, {});
      return p.useMemo(() => ({ [`__scope${u.scopeName}`]: g }), [g]);
    }, "useComposedScopes");
  }, "createScope");
  return i.scopeName = u.scopeName, i;
}
Ft(Jy, "composeContextScopes");
var en = globalThis != null && globalThis.document ? p.useLayoutEffect : () => {
}, Hx = Object.defineProperty, Vx = (l, u) => Hx(l, "name", { value: u, configurable: !0 }), Lx = tn[" useId ".trim().toString()] || (() => {
}), Bx = 0;
function uo(l) {
  const [u, i] = p.useState(Lx());
  return en(() => {
    l || i((o) => o ?? String(Bx++));
  }, [l]), l || (u ? `radix-${u}` : "");
}
Vx(uo, "useId");
var Gx = Object.defineProperty, $x = (l, u) => Gx(l, "name", { value: u, configurable: !0 }), xh = tn[" useEffectEvent ".trim().toString()], Rh = tn[" useInsertionEffect ".trim().toString()];
function ky(l) {
  if (typeof xh == "function")
    return xh(l);
  const u = p.useRef(() => {
    throw new Error("Cannot call an event handler while rendering.");
  });
  return typeof Rh == "function" ? Rh(() => {
    u.current = l;
  }) : en(() => {
    u.current = l;
  }), p.useMemo(() => ((...i) => {
    var o;
    return (o = u.current) == null ? void 0 : o.call(u, ...i);
  }), []);
}
$x(ky, "useEffectEvent");
var qx = Object.defineProperty, fi = (l, u) => qx(l, "name", { value: u, configurable: !0 }), Yx = tn[" useInsertionEffect ".trim().toString()] || en;
function Wy({
  prop: l,
  defaultProp: u,
  onChange: i = /* @__PURE__ */ fi(() => {
  }, "onChange"),
  caller: o
}) {
  const [s, f, g] = e0({
    defaultProp: u,
    onChange: i
  }), v = l !== void 0, y = v ? l : s, S = p.useCallback(
    (E) => {
      var h;
      if (v) {
        const _ = t0(E) ? E(l) : E;
        _ !== l && ((h = g.current) == null || h.call(g, _));
      } else
        f(E);
    },
    [v, l, f, g]
  );
  return [y, S];
}
fi(Wy, "useControllableState");
function e0({
  defaultProp: l,
  onChange: u
}) {
  const [i, o] = p.useState(l), s = p.useRef(i), f = p.useRef(u);
  return Yx(() => {
    f.current = u;
  }, [u]), p.useEffect(() => {
    var g;
    s.current !== i && ((g = f.current) == null || g.call(f, i), s.current = i);
  }, [i, s]), [i, o, f];
}
fi(e0, "useUncontrolledState");
function t0(l) {
  return typeof l == "function";
}
fi(t0, "isFunction");
var Th = Symbol("RADIX:SYNC_STATE");
function Fx(l, u, i, o) {
  const { prop: s, defaultProp: f, onChange: g, caller: v } = u, y = s !== void 0, S = ky(g), E = [{ ...i, state: f }];
  o && E.push(o);
  const [h, _] = p.useReducer(
    (U, H) => {
      if (H.type === Th)
        return { ...U, state: H.state };
      const Z = l(U, H);
      return y && !Object.is(Z.state, U.state) && S(Z.state), Z;
    },
    ...E
  ), x = h.state, N = p.useRef(x);
  p.useEffect(() => {
    N.current !== x && (N.current = x, y || S(x));
  }, [x, N, y]);
  const O = p.useMemo(() => s !== void 0 ? { ...h, state: s } : h, [h, s]);
  return p.useEffect(() => {
    y && !Object.is(s, h.state) && _({ type: Th, state: s });
  }, [s, h.state, y]), [O, _];
}
fi(Fx, "useControllableStateReducer");
var Xx = Object.defineProperty, rd = (l, u) => Xx(l, "name", { value: u, configurable: !0 });
function Lf(l, u) {
  if (typeof l == "function")
    return l(u);
  l != null && (l.current = u);
}
rd(Lf, "setRef");
function n0(...l) {
  return (u) => {
    let i = !1;
    const o = l.map((s) => {
      const f = Lf(s, u);
      return !i && typeof f == "function" && (i = !0), f;
    });
    if (i)
      return () => {
        for (let s = 0; s < o.length; s++) {
          const f = o[s];
          typeof f == "function" ? f() : Lf(l[s], null);
        }
      };
  };
}
rd(n0, "composeRefs");
function od(...l) {
  return p.useCallback(n0(...l), l);
}
rd(od, "useComposedRefs");
var Qx = Object.defineProperty, l0 = (l, u) => Qx(l, "name", { value: u, configurable: !0 });
function Zx(l) {
  return !(!l || {}.toString.call(l) !== "[object Function]");
}
l0(Zx, "isFunction");
function a0(l) {
  return typeof l == "object" && l !== null && "then" in l;
}
l0(a0, "isPromiseLike");
var Kx = Object.defineProperty, u0 = (l, u) => Kx(l, "name", { value: u, configurable: !0 }), Dh = tn[" use ".trim().toString()], Ix = Symbol.for("react.lazy");
function su(l) {
  return l != null && typeof l == "object" && "$$typeof" in l && l.$$typeof === Ix && "_payload" in l && a0(l._payload);
}
u0(su, "isLazyComponent");
function di(l) {
  let u = l;
  for (; su(u) && typeof Dh == "function"; )
    u = Dh(u._payload);
  return u;
}
u0(di, "useUnwrappedLazy");
var Px = Object.defineProperty, En = (l, u) => Px(l, "name", { value: u, configurable: !0 }), Oh = tn[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function i0(l) {
  const u = p.forwardRef((i, o) => {
    let { children: s, ...f } = i, g = null, v = !1;
    const y = [];
    s = di(s), p.Children.forEach(s, (_) => {
      var x;
      if (s0(_)) {
        v = !0;
        const N = _;
        let O = "child" in N.props ? N.props.child : N.props.children;
        for (; su(O) && typeof Oh == "function"; )
          O = Oh(O._payload);
        g = kx(N, O), y.push((x = g == null ? void 0 : g.props) == null ? void 0 : x.children);
      } else
        y.push(_);
    }), g ? g = p.cloneElement(g, void 0, y) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !v && p.Children.count(s) === 1 && p.isValidElement(s) && (g = s)
    );
    const S = g ? c0(g) : void 0, E = od(o, S);
    if (!g) {
      if (s || s === 0)
        throw new Error(
          v ? eR(l) : Wx(l)
        );
      return s;
    }
    const h = o0(f, g.props ?? {});
    return g.type !== p.Fragment && (h.ref = o ? E : S), p.cloneElement(g, h);
  });
  return u.displayName = `${l}.Slot`, u;
}
En(i0, "createSlot");
var r0 = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function Jx(l) {
  const u = /* @__PURE__ */ En((i) => "child" in i ? i.children(i.child) : i.children, "Slottable");
  return u.displayName = `${l}.Slottable`, u.__radixId = r0, u;
}
En(Jx, "createSlottable");
var kx = /* @__PURE__ */ En((l, u) => "child" in l.props ? p.isValidElement(u) ? p.cloneElement(u, void 0, l.props.children(u.props.children)) : null : p.isValidElement(u) ? u : null, "getSlottableElementFromSlottable");
function o0(l, u) {
  const i = { ...u };
  for (const o in u) {
    const s = l[o], f = u[o];
    /^on[A-Z]/.test(o) ? s && f ? i[o] = (...v) => {
      const y = f(...v);
      return s(...v), y;
    } : s && (i[o] = s) : o === "style" ? i[o] = { ...s, ...f } : o === "className" ? i[o] = [s, f].filter(Boolean).join(" ") : o === "aria-describedby" && (i[o] = f0(f, s));
  }
  return { ...l, ...i };
}
En(o0, "mergeProps");
function c0(l) {
  var o, s;
  let u = (o = Object.getOwnPropertyDescriptor(l.props, "ref")) == null ? void 0 : o.get, i = u && "isReactWarning" in u && u.isReactWarning;
  return i ? l.ref : (u = (s = Object.getOwnPropertyDescriptor(l, "ref")) == null ? void 0 : s.get, i = u && "isReactWarning" in u && u.isReactWarning, i ? l.props.ref : l.props.ref || l.ref);
}
En(c0, "getElementRef");
function s0(l) {
  return p.isValidElement(l) && typeof l.type == "function" && "__radixId" in l.type && l.type.__radixId === r0;
}
En(s0, "isSlottable");
function f0(...l) {
  const u = /* @__PURE__ */ new Set();
  for (const i of l)
    if (typeof i == "string")
      for (const o of String(i).trim().split(/\s+/))
        o && u.add(o);
  return u.size > 0 ? Array.from(u).join(" ") : void 0;
}
En(f0, "concatAriaDescribedby");
var Wx = /* @__PURE__ */ En((l) => `${l} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), eR = /* @__PURE__ */ En((l) => `${l} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), tR = Object.defineProperty, nR = (l, u) => tR(l, "name", { value: u, configurable: !0 }), lR = [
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
], aR = lR.reduce((l, u) => {
  const i = /* @__PURE__ */ i0(`Primitive.${u}`), o = p.forwardRef((s, f) => {
    const { asChild: g, ...v } = s, y = g ? i : u;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ b.jsx(y, { ...v, ref: f });
  });
  return o.displayName = `Primitive.${u}`, { ...l, [u]: o };
}, {});
function d0(l, u) {
  l && oa.flushSync(() => l.dispatchEvent(u));
}
nR(d0, "dispatchDiscreteCustomEvent");
var uR = Object.defineProperty, iR = (l, u) => uR(l, "name", { value: u, configurable: !0 }), Ah = tn[" useInsertionEffect ".trim().toString()];
function ou(l) {
  const u = p.useRef(l);
  return typeof Ah == "function" ? Ah(() => {
    u.current = l;
  }) : en(() => {
    u.current = l;
  }), p.useMemo(() => ((...i) => {
    var o;
    return (o = u.current) == null ? void 0 : o.call(u, ...i);
  }), []);
}
iR(ou, "useCallbackRef");
var rR = Object.defineProperty, Ie = (l, u) => rR(l, "name", { value: u, configurable: !0 }), Bf = "dismissableLayer.update", oR = "dismissableLayer.pointerDownOutside", cR = "dismissableLayer.focusOutside", wh, g0 = p.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set(),
  // Outside elements that belong to a layer's own dismiss affordance (eg, a
  // dialog overlay). Pressing them should dismiss the layer regardless of
  // whether or not they stop propagation.
  //
  // See https://github.com/radix-ui/primitives/issues/3346
  dismissableSurfaces: /* @__PURE__ */ new Set()
}), sR = /* @__PURE__ */ p.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ie(function(u, i) {
    const {
      disableOutsidePointerEvents: o = !1,
      deferPointerDownOutside: s = !1,
      onEscapeKeyDown: f,
      onPointerDownOutside: g,
      onFocusOutside: v,
      onInteractOutside: y,
      onDismiss: S,
      ...E
    } = u, h = p.useContext(g0), [_, x] = p.useState(null), N = (_ == null ? void 0 : _.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, O] = p.useState({}), U = od(i, x), H = Array.from(h.layers), [Z] = [
      ...h.layersWithOutsidePointerEventsDisabled
    ].slice(-1), q = Z ? H.indexOf(Z) : -1, I = _ ? H.indexOf(_) : -1, V = h.layersWithOutsidePointerEventsDisabled.size > 0 || o, Y = I >= q, G = p.useRef(!1), X = m0(
      (ge) => {
        g == null || g(ge), y == null || y(ge), ge.defaultPrevented || S == null || S();
      },
      {
        ownerDocument: N,
        deferPointerDownOutside: s,
        isDeferredPointerDownOutsideRef: G,
        dismissableSurfaces: h.dismissableSurfaces,
        shouldHandlePointerDownOutside: p.useCallback(
          (ge) => {
            if (!(ge instanceof Node))
              return !1;
            const st = [...h.branches].some(
              (P) => P.contains(ge)
            );
            return Y && !st;
          },
          [h.branches, Y]
        )
      }
    ), se = p0((ge) => {
      if (s && G.current)
        return;
      const st = ge.target;
      [...h.branches].some((ue) => ue.contains(st)) || (v == null || v(ge), y == null || y(ge), ge.defaultPrevented || S == null || S());
    }, N), Se = _ ? I === H.length - 1 : !1, Me = ou((ge) => {
      ge.key === "Escape" && (ge.isComposing || ge.keyCode === 229 || (f == null || f(ge), !ge.defaultPrevented && S && (ge.preventDefault(), S())));
    });
    return p.useEffect(() => {
      if (Se)
        return N.addEventListener("keydown", Me, { capture: !0 }), () => N.removeEventListener("keydown", Me, { capture: !0 });
    }, [N, Se, Me]), p.useEffect(() => {
      if (_)
        return o && (h.layersWithOutsidePointerEventsDisabled.size === 0 && (wh = N.body.style.pointerEvents, N.body.style.pointerEvents = "none"), h.layersWithOutsidePointerEventsDisabled.add(_)), h.layers.add(_), Gf(), () => {
          o && (h.layersWithOutsidePointerEventsDisabled.delete(_), h.layersWithOutsidePointerEventsDisabled.size === 0 && (N.body.style.pointerEvents = wh));
        };
    }, [_, N, o, h]), p.useEffect(() => () => {
      _ && (h.layers.delete(_), h.layersWithOutsidePointerEventsDisabled.delete(_), Gf());
    }, [_, h]), p.useEffect(() => {
      const ge = /* @__PURE__ */ Ie(() => O({}), "handleUpdate");
      return document.addEventListener(Bf, ge), () => document.removeEventListener(Bf, ge);
    }, []), /* @__PURE__ */ b.jsx(
      aR.div,
      {
        ...E,
        ref: U,
        style: {
          pointerEvents: V ? Y ? "auto" : "none" : void 0,
          ...u.style
        },
        onFocusCapture: Nl(u.onFocusCapture, se.onFocusCapture),
        onBlurCapture: Nl(u.onBlurCapture, se.onBlurCapture),
        onPointerDownCapture: Nl(
          u.onPointerDownCapture,
          X.onPointerDownCapture
        )
      }
    );
  }, "DismissableLayer")
), Nh = /* @__PURE__ */ Ie(() => {
}, "NOOP_CLICK_LISTENER_FOR_IOS_SAFARI_TAPS");
function v0() {
  const l = p.useContext(g0), [u, i] = p.useState(null);
  return p.useEffect(() => {
    if (u)
      return l.dismissableSurfaces.add(u), u.addEventListener("click", Nh), () => {
        l.dismissableSurfaces.delete(u), u.removeEventListener("click", Nh);
      };
  }, [u, l.dismissableSurfaces]), i;
}
Ie(v0, "useDismissableLayerSurface");
var fR = /* @__PURE__ */ Ie(() => !0, "IS_TRUE");
function m0(l, u) {
  const {
    ownerDocument: i = globalThis == null ? void 0 : globalThis.document,
    deferPointerDownOutside: o = !1,
    isDeferredPointerDownOutsideRef: s,
    dismissableSurfaces: f,
    shouldHandlePointerDownOutside: g = fR
  } = u, v = ou(l), y = p.useRef(!1), S = p.useRef(!1), E = p.useRef(/* @__PURE__ */ new Map()), h = p.useRef((_) => {
  });
  return p.useEffect(() => {
    let _ = !0;
    const x = /* @__PURE__ */ new Set();
    function N() {
      S.current = !1, s.current = !1, E.current.clear();
    }
    Ie(N, "resetOutsideInteraction");
    function O() {
      return Array.from(E.current.values()).some(Boolean);
    }
    Ie(O, "isOutsideInteractionIntercepted");
    function U(V) {
      if (!S.current)
        return;
      const Y = V.target;
      if (Y instanceof Node && [...f].some((X) => X.contains(Y)) || E.current.set(V.type, !0), V.type === "click") {
        const X = window.setTimeout(() => {
          x.delete(X), S.current && h.current(V);
        }, 0);
        x.add(X);
      }
    }
    Ie(U, "handleInteractionCapture");
    function H(V) {
      S.current && E.current.set(V.type, !1);
    }
    Ie(H, "handleInteractionBubble");
    const Z = /* @__PURE__ */ Ie((V) => {
      if (V.target && !y.current) {
        let Y = function() {
          i.removeEventListener("click", h.current);
          const X = O();
          N(), X || cd(
            oR,
            v,
            G,
            { discrete: !0 }
          );
        };
        if (Ie(Y, "handleAndDispatchPointerDownOutsideEvent"), !g(V.target)) {
          i.removeEventListener("click", h.current), N(), y.current = !1;
          return;
        }
        const G = { originalEvent: V };
        S.current = !0, s.current = o && V.button === 0, E.current.clear(), !o || V.button !== 0 ? Y() : (i.removeEventListener("click", h.current), h.current = (X) => {
          if (X.isTrusted) {
            Y();
            return;
          }
          queueMicrotask(() => {
            _ && S.current && Y();
          });
        }, i.addEventListener("click", h.current, { once: !0 }));
      } else
        i.removeEventListener("click", h.current), N();
      y.current = !1;
    }, "handlePointerDown"), q = [
      "pointerup",
      "mousedown",
      "mouseup",
      "touchstart",
      "touchend",
      "click"
    ];
    for (const V of q)
      i.addEventListener(V, U, !0), i.addEventListener(V, H);
    const I = window.setTimeout(() => {
      x.delete(I), i.addEventListener("pointerdown", Z);
    }, 0);
    return x.add(I), () => {
      _ = !1, N();
      for (const V of x)
        window.clearTimeout(V);
      i.removeEventListener("pointerdown", Z), i.removeEventListener("click", h.current);
      for (const V of q)
        i.removeEventListener(V, U, !0), i.removeEventListener(V, H);
    };
  }, [
    i,
    v,
    o,
    s,
    f,
    g
  ]), {
    // ensures we check React component tree (not just DOM tree)
    onPointerDownCapture: /* @__PURE__ */ Ie(() => y.current = !0, "onPointerDownCapture")
  };
}
Ie(m0, "usePointerDownOutside");
function p0(l, u = globalThis == null ? void 0 : globalThis.document) {
  const i = ou(l), o = p.useRef(!1);
  return p.useEffect(() => {
    const s = /* @__PURE__ */ Ie((f) => {
      f.target && !o.current && cd(cR, i, { originalEvent: f }, {
        discrete: !1
      });
    }, "handleFocus");
    return u.addEventListener("focusin", s), () => u.removeEventListener("focusin", s);
  }, [u, i]), {
    onFocusCapture: /* @__PURE__ */ Ie(() => o.current = !0, "onFocusCapture"),
    onBlurCapture: /* @__PURE__ */ Ie(() => o.current = !1, "onBlurCapture")
  };
}
Ie(p0, "useFocusOutside");
function Gf() {
  const l = new CustomEvent(Bf);
  document.dispatchEvent(l);
}
Ie(Gf, "dispatchUpdate");
function cd(l, u, i, { discrete: o }) {
  const s = i.originalEvent.target, f = new CustomEvent(l, { bubbles: !1, cancelable: !0, detail: i });
  u && s.addEventListener(l, u, { once: !0 }), o ? d0(s, f) : s.dispatchEvent(f);
}
Ie(cd, "handleAndDispatchCustomEvent");
var dR = Object.defineProperty, sd = (l, u) => dR(l, "name", { value: u, configurable: !0 });
function $f(l, u) {
  if (typeof l == "function")
    return l(u);
  l != null && (l.current = u);
}
sd($f, "setRef");
function h0(...l) {
  return (u) => {
    let i = !1;
    const o = l.map((s) => {
      const f = $f(s, u);
      return !i && typeof f == "function" && (i = !0), f;
    });
    if (i)
      return () => {
        for (let s = 0; s < o.length; s++) {
          const f = o[s];
          typeof f == "function" ? f() : $f(l[s], null);
        }
      };
  };
}
sd(h0, "composeRefs");
function fd(...l) {
  return p.useCallback(h0(...l), l);
}
sd(fd, "useComposedRefs");
var gR = Object.defineProperty, bn = (l, u) => gR(l, "name", { value: u, configurable: !0 }), Mh = tn[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function y0(l) {
  const u = p.forwardRef((i, o) => {
    let { children: s, ...f } = i, g = null, v = !1;
    const y = [];
    s = di(s), p.Children.forEach(s, (_) => {
      var x;
      if (_0(_)) {
        v = !0;
        const N = _;
        let O = "child" in N.props ? N.props.child : N.props.children;
        for (; su(O) && typeof Mh == "function"; )
          O = Mh(O._payload);
        g = mR(N, O), y.push((x = g == null ? void 0 : g.props) == null ? void 0 : x.children);
      } else
        y.push(_);
    }), g ? g = p.cloneElement(g, void 0, y) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !v && p.Children.count(s) === 1 && p.isValidElement(s) && (g = s)
    );
    const S = g ? b0(g) : void 0, E = fd(o, S);
    if (!g) {
      if (s || s === 0)
        throw new Error(
          v ? hR(l) : pR(l)
        );
      return s;
    }
    const h = E0(f, g.props ?? {});
    return g.type !== p.Fragment && (h.ref = o ? E : S), p.cloneElement(g, h);
  });
  return u.displayName = `${l}.Slot`, u;
}
bn(y0, "createSlot");
var S0 = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function vR(l) {
  const u = /* @__PURE__ */ bn((i) => "child" in i ? i.children(i.child) : i.children, "Slottable");
  return u.displayName = `${l}.Slottable`, u.__radixId = S0, u;
}
bn(vR, "createSlottable");
var mR = /* @__PURE__ */ bn((l, u) => "child" in l.props ? p.isValidElement(u) ? p.cloneElement(u, void 0, l.props.children(u.props.children)) : null : p.isValidElement(u) ? u : null, "getSlottableElementFromSlottable");
function E0(l, u) {
  const i = { ...u };
  for (const o in u) {
    const s = l[o], f = u[o];
    /^on[A-Z]/.test(o) ? s && f ? i[o] = (...v) => {
      const y = f(...v);
      return s(...v), y;
    } : s && (i[o] = s) : o === "style" ? i[o] = { ...s, ...f } : o === "className" ? i[o] = [s, f].filter(Boolean).join(" ") : o === "aria-describedby" && (i[o] = C0(f, s));
  }
  return { ...l, ...i };
}
bn(E0, "mergeProps");
function b0(l) {
  var o, s;
  let u = (o = Object.getOwnPropertyDescriptor(l.props, "ref")) == null ? void 0 : o.get, i = u && "isReactWarning" in u && u.isReactWarning;
  return i ? l.ref : (u = (s = Object.getOwnPropertyDescriptor(l, "ref")) == null ? void 0 : s.get, i = u && "isReactWarning" in u && u.isReactWarning, i ? l.props.ref : l.props.ref || l.ref);
}
bn(b0, "getElementRef");
function _0(l) {
  return p.isValidElement(l) && typeof l.type == "function" && "__radixId" in l.type && l.type.__radixId === S0;
}
bn(_0, "isSlottable");
function C0(...l) {
  const u = /* @__PURE__ */ new Set();
  for (const i of l)
    if (typeof i == "string")
      for (const o of String(i).trim().split(/\s+/))
        o && u.add(o);
  return u.size > 0 ? Array.from(u).join(" ") : void 0;
}
bn(C0, "concatAriaDescribedby");
var pR = /* @__PURE__ */ bn((l) => `${l} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), hR = /* @__PURE__ */ bn((l) => `${l} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), yR = Object.defineProperty, SR = (l, u) => yR(l, "name", { value: u, configurable: !0 }), ER = [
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
], bR = ER.reduce((l, u) => {
  const i = /* @__PURE__ */ y0(`Primitive.${u}`), o = p.forwardRef((s, f) => {
    const { asChild: g, ...v } = s, y = g ? i : u;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ b.jsx(y, { ...v, ref: f });
  });
  return o.displayName = `Primitive.${u}`, { ...l, [u]: o };
}, {});
function _R(l, u) {
  l && oa.flushSync(() => l.dispatchEvent(u));
}
SR(_R, "dispatchDiscreteCustomEvent");
var CR = Object.defineProperty, Ze = (l, u) => CR(l, "name", { value: u, configurable: !0 }), bf = "focusScope.autoFocusOnMount", _f = "focusScope.autoFocusOnUnmount", zh = { bubbles: !1, cancelable: !0 }, xR = /* @__PURE__ */ p.forwardRef(
  /* @__PURE__ */ Ze(function(u, i) {
    const {
      loop: o = !1,
      trapped: s = !1,
      branches: f,
      onMountAutoFocus: g,
      onUnmountAutoFocus: v,
      ...y
    } = u, [S, E] = p.useState(null), h = ou(g), _ = ou(v), x = p.useRef(null), N = fd(i, E), O = p.useRef(f);
    p.useEffect(() => {
      O.current = f;
    });
    const U = p.useCallback(
      (q) => {
        if (!q)
          return !1;
        if (S != null && S.contains(q))
          return !0;
        const I = O.current;
        return I ? I.some((V) => V.contains(q)) : !1;
      },
      [S]
    ), H = p.useRef({
      paused: !1,
      pause() {
        this.paused = !0;
      },
      resume() {
        this.paused = !1;
      }
    }).current;
    p.useEffect(() => {
      if (!s)
        return;
      function q(G) {
        if (H.paused || !S)
          return;
        const X = G.target;
        U(X) ? x.current = X : Yn(x.current, { select: !0 });
      }
      Ze(q, "handleFocusIn");
      function I(G) {
        if (H.paused || !S)
          return;
        const X = G.relatedTarget;
        X !== null && (U(X) || Yn(x.current, { select: !0 }));
      }
      Ze(I, "handleFocusOut");
      function V(G) {
        if (document.activeElement === document.body && !U(x.current)) {
          for (const se of G)
            if (se.removedNodes.length > 0) {
              Yn(S);
              return;
            }
        }
      }
      Ze(V, "handleMutations"), document.addEventListener("focusin", q), document.addEventListener("focusout", I);
      const Y = new MutationObserver(V);
      return S && Y.observe(S, { childList: !0, subtree: !0 }), () => {
        document.removeEventListener("focusin", q), document.removeEventListener("focusout", I), Y.disconnect();
      };
    }, [s, S, H.paused, U]), p.useEffect(() => {
      if (S) {
        jh.add(H);
        const q = document.activeElement;
        if (!S.contains(q)) {
          const V = new CustomEvent(bf, zh);
          S.addEventListener(bf, h), S.dispatchEvent(V), V.defaultPrevented || (D0(M0(dd(S)), { select: !0 }), document.activeElement === q && Yn(S));
        }
        return () => {
          S.removeEventListener(bf, h);
          const V = S.ownerDocument, Y = CustomEvent;
          setTimeout(() => {
            const G = new Y(_f, zh);
            S.addEventListener(_f, _), S.dispatchEvent(G), G.defaultPrevented || Yn(q ?? V.body, { select: !0 }), S.removeEventListener(_f, _), jh.remove(H);
          }, 0);
        };
      }
    }, [S, h, _, H]);
    const Z = p.useCallback(
      (q) => {
        if (!o && !s || H.paused || q.nativeEvent.isComposing || q.keyCode === 229)
          return;
        const I = q.key === "Tab" && !q.altKey && !q.ctrlKey && !q.metaKey, V = document.activeElement;
        if (I && V) {
          const Y = q.currentTarget, [G, X] = O0(Y);
          G && X ? !q.shiftKey && V === X ? (q.preventDefault(), o && Yn(G, { select: !0 })) : q.shiftKey && V === G && (q.preventDefault(), o && Yn(X, { select: !0 })) : V === Y && q.preventDefault();
        }
      },
      [o, s, H.paused]
    );
    return /* @__PURE__ */ b.jsx(bR.div, { tabIndex: -1, ...y, ref: N, onKeyDown: Z });
  }, "FocusScope")
), x0 = p.createContext(null);
function R0({ registry: l, children: u }) {
  return l ? /* @__PURE__ */ b.jsx(x0.Provider, { value: l, children: u }) : u;
}
Ze(R0, "FocusScopeBranchProvider");
function T0() {
  const [l, u] = p.useState([]), i = p.useMemo(
    () => ({
      add: /* @__PURE__ */ Ze((o) => u((s) => s.includes(o) ? s : [...s, o]), "add"),
      remove: /* @__PURE__ */ Ze((o) => u((s) => s.filter((f) => f !== o)), "remove")
    }),
    []
  );
  return { nodes: l, registry: i };
}
Ze(T0, "useFocusScopeBranchRegistry");
function RR(l) {
  const u = p.useContext(x0);
  p.useEffect(() => {
    if (!(!l || !u))
      return u.add(l), () => u.remove(l);
  }, [l, u]);
}
Ze(RR, "useFocusScopeBranch");
function D0(l, { select: u = !1 } = {}) {
  const i = document.activeElement;
  for (const o of l)
    if (Yn(o, { select: u }), document.activeElement !== i) return;
}
Ze(D0, "focusFirst");
function O0(l) {
  const u = dd(l), i = qf(u, l), o = qf(u.reverse(), l);
  return [i, o];
}
Ze(O0, "getTabbableEdges");
function dd(l) {
  const u = [], o = l.ownerDocument.createTreeWalker(l, NodeFilter.SHOW_ELEMENT, {
    acceptNode: /* @__PURE__ */ Ze((s) => {
      const f = s.tagName === "INPUT" && s.type === "hidden";
      return s.disabled || s.hidden || f ? NodeFilter.FILTER_SKIP : s.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }, "acceptNode")
  });
  for (; o.nextNode(); )
    u.push(o.currentNode);
  return u;
}
Ze(dd, "getTabbableCandidates");
function qf(l, u) {
  const i = typeof u.checkVisibility == "function" && u.checkVisibility({ checkVisibilityCSS: !0 });
  for (const o of l)
    if (!(i ? !o.checkVisibility({ checkVisibilityCSS: !0 }) : A0(o, { upTo: u })))
      return o;
}
Ze(qf, "findVisible");
function A0(l, { upTo: u }) {
  if (getComputedStyle(l).visibility === "hidden") return !0;
  for (; l; ) {
    if (u !== void 0 && l === u) return !1;
    if (getComputedStyle(l).display === "none") return !0;
    l = l.parentElement;
  }
  return !1;
}
Ze(A0, "isHidden");
function w0(l) {
  return l.tagName === "INPUT" && typeof l.select == "function";
}
Ze(w0, "isSelectableInput");
function Yn(l, { select: u = !1 } = {}) {
  if (l && l.focus) {
    const o = (l.ownerDocument ?? document).activeElement;
    l.focus({ preventScroll: !0 }), l !== o && w0(l) && u && l.select();
  }
}
Ze(Yn, "focus");
var jh = N0();
function N0() {
  let l = [];
  return {
    add(u) {
      const i = l[0];
      u !== i && (i == null || i.pause()), l = Yf(l, u), l.unshift(u);
    },
    remove(u) {
      var i;
      l = Yf(l, u), (i = l[0]) == null || i.resume();
    }
  };
}
Ze(N0, "createFocusScopesStack");
function Yf(l, u) {
  const i = [...l], o = i.indexOf(u);
  return o !== -1 && i.splice(o, 1), i;
}
Ze(Yf, "arrayRemove");
function M0(l) {
  return l.filter((u) => u.tagName !== "A");
}
Ze(M0, "removeLinks");
var TR = Object.defineProperty, gd = (l, u) => TR(l, "name", { value: u, configurable: !0 });
function Ff(l, u) {
  if (typeof l == "function")
    return l(u);
  l != null && (l.current = u);
}
gd(Ff, "setRef");
function z0(...l) {
  return (u) => {
    let i = !1;
    const o = l.map((s) => {
      const f = Ff(s, u);
      return !i && typeof f == "function" && (i = !0), f;
    });
    if (i)
      return () => {
        for (let s = 0; s < o.length; s++) {
          const f = o[s];
          typeof f == "function" ? f() : Ff(l[s], null);
        }
      };
  };
}
gd(z0, "composeRefs");
function j0(...l) {
  return p.useCallback(z0(...l), l);
}
gd(j0, "useComposedRefs");
var DR = Object.defineProperty, _n = (l, u) => DR(l, "name", { value: u, configurable: !0 }), Uh = tn[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function U0(l) {
  const u = p.forwardRef((i, o) => {
    let { children: s, ...f } = i, g = null, v = !1;
    const y = [];
    s = di(s), p.Children.forEach(s, (_) => {
      var x;
      if (B0(_)) {
        v = !0;
        const N = _;
        let O = "child" in N.props ? N.props.child : N.props.children;
        for (; su(O) && typeof Uh == "function"; )
          O = Uh(O._payload);
        g = AR(N, O), y.push((x = g == null ? void 0 : g.props) == null ? void 0 : x.children);
      } else
        y.push(_);
    }), g ? g = p.cloneElement(g, void 0, y) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !v && p.Children.count(s) === 1 && p.isValidElement(s) && (g = s)
    );
    const S = g ? L0(g) : void 0, E = j0(o, S);
    if (!g) {
      if (s || s === 0)
        throw new Error(
          v ? NR(l) : wR(l)
        );
      return s;
    }
    const h = V0(f, g.props ?? {});
    return g.type !== p.Fragment && (h.ref = o ? E : S), p.cloneElement(g, h);
  });
  return u.displayName = `${l}.Slot`, u;
}
_n(U0, "createSlot");
var H0 = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function OR(l) {
  const u = /* @__PURE__ */ _n((i) => "child" in i ? i.children(i.child) : i.children, "Slottable");
  return u.displayName = `${l}.Slottable`, u.__radixId = H0, u;
}
_n(OR, "createSlottable");
var AR = /* @__PURE__ */ _n((l, u) => "child" in l.props ? p.isValidElement(u) ? p.cloneElement(u, void 0, l.props.children(u.props.children)) : null : p.isValidElement(u) ? u : null, "getSlottableElementFromSlottable");
function V0(l, u) {
  const i = { ...u };
  for (const o in u) {
    const s = l[o], f = u[o];
    /^on[A-Z]/.test(o) ? s && f ? i[o] = (...v) => {
      const y = f(...v);
      return s(...v), y;
    } : s && (i[o] = s) : o === "style" ? i[o] = { ...s, ...f } : o === "className" ? i[o] = [s, f].filter(Boolean).join(" ") : o === "aria-describedby" && (i[o] = G0(f, s));
  }
  return { ...l, ...i };
}
_n(V0, "mergeProps");
function L0(l) {
  var o, s;
  let u = (o = Object.getOwnPropertyDescriptor(l.props, "ref")) == null ? void 0 : o.get, i = u && "isReactWarning" in u && u.isReactWarning;
  return i ? l.ref : (u = (s = Object.getOwnPropertyDescriptor(l, "ref")) == null ? void 0 : s.get, i = u && "isReactWarning" in u && u.isReactWarning, i ? l.props.ref : l.props.ref || l.ref);
}
_n(L0, "getElementRef");
function B0(l) {
  return p.isValidElement(l) && typeof l.type == "function" && "__radixId" in l.type && l.type.__radixId === H0;
}
_n(B0, "isSlottable");
function G0(...l) {
  const u = /* @__PURE__ */ new Set();
  for (const i of l)
    if (typeof i == "string")
      for (const o of String(i).trim().split(/\s+/))
        o && u.add(o);
  return u.size > 0 ? Array.from(u).join(" ") : void 0;
}
_n(G0, "concatAriaDescribedby");
var wR = /* @__PURE__ */ _n((l) => `${l} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), NR = /* @__PURE__ */ _n((l) => `${l} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), MR = Object.defineProperty, zR = (l, u) => MR(l, "name", { value: u, configurable: !0 }), jR = [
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
], UR = jR.reduce((l, u) => {
  const i = /* @__PURE__ */ U0(`Primitive.${u}`), o = p.forwardRef((s, f) => {
    const { asChild: g, ...v } = s, y = g ? i : u;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ b.jsx(y, { ...v, ref: f });
  });
  return o.displayName = `Primitive.${u}`, { ...l, [u]: o };
}, {});
function HR(l, u) {
  l && oa.flushSync(() => l.dispatchEvent(u));
}
zR(HR, "dispatchDiscreteCustomEvent");
var VR = Object.defineProperty, LR = (l, u) => VR(l, "name", { value: u, configurable: !0 }), BR = /* @__PURE__ */ p.forwardRef(
  /* @__PURE__ */ LR(function(u, i) {
    var y;
    const { container: o, ...s } = u, [f, g] = p.useState(!1);
    en(() => g(!0), []);
    const v = o || f && ((y = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : y.body);
    return v ? oa.createPortal(/* @__PURE__ */ b.jsx(UR.div, { ...s, ref: i }), v) : null;
  }, "Portal")
), GR = Object.defineProperty, Qn = (l, u) => GR(l, "name", { value: u, configurable: !0 });
function $0(l, u) {
  return p.useReducer((i, o) => u[i][o] ?? i, l);
}
Qn($0, "useStateMachine");
var vd = /* @__PURE__ */ Qn((l) => {
  const { present: u, children: i } = l, o = q0(u), s = typeof i == "function" ? i({ present: o.isPresent }) : p.Children.only(i), f = Y0(o.ref, F0(s));
  return typeof i == "function" || o.isPresent ? p.cloneElement(s, { ref: f }) : null;
}, "Presence");
function q0(l) {
  const [u, i] = p.useState(), o = p.useRef(null), s = p.useRef(l), f = p.useRef("none"), g = p.useRef(void 0), v = l ? "mounted" : "unmounted", [y, S] = $0(v, {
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
  return p.useEffect(() => {
    y === "mounted" ? (f.current = g.current ?? au(o.current), g.current = void 0) : f.current = "none";
  }, [y]), en(() => {
    const E = o.current, h = s.current;
    if (h !== l) {
      const x = f.current, N = au(E);
      l ? (g.current = N, S("MOUNT")) : N === "none" || (E == null ? void 0 : E.display) === "none" ? S("UNMOUNT") : S(h && x !== N ? "ANIMATION_OUT" : "UNMOUNT"), s.current = l;
    }
  }, [l, S]), en(() => {
    if (u) {
      let E;
      const h = u.ownerDocument.defaultView ?? window, _ = /* @__PURE__ */ Qn((N) => {
        const U = au(o.current).includes(CSS.escape(N.animationName));
        if (N.target === u && U && (S("ANIMATION_END"), !s.current)) {
          const H = u.style.animationFillMode;
          u.style.animationFillMode = "forwards", E = h.setTimeout(() => {
            u.style.animationFillMode === "forwards" && (u.style.animationFillMode = H);
          });
        }
      }, "handleAnimationEnd"), x = /* @__PURE__ */ Qn((N) => {
        N.target === u && (f.current = au(o.current));
      }, "handleAnimationStart");
      return u.addEventListener("animationstart", x), u.addEventListener("animationcancel", _), u.addEventListener("animationend", _), () => {
        h.clearTimeout(E), u.removeEventListener("animationstart", x), u.removeEventListener("animationcancel", _), u.removeEventListener("animationend", _);
      };
    } else
      S("ANIMATION_END");
  }, [u, S]), {
    isPresent: ["mounted", "unmountSuspended"].includes(y),
    ref: p.useCallback((E) => {
      if (E) {
        const h = getComputedStyle(E);
        o.current = h, g.current = au(h);
      } else
        o.current = null;
      i(E);
    }, [])
  };
}
Qn(q0, "usePresence");
function Xf(l, u) {
  if (typeof l == "function")
    return l(u);
  l != null && (l.current = u);
}
Qn(Xf, "setRef");
function Y0(...l) {
  const u = p.useRef(l);
  return u.current = l, p.useCallback((i) => {
    const o = u.current;
    let s = !1;
    const f = o.map((g) => {
      const v = Xf(g, i);
      return !s && typeof v == "function" && (s = !0), v;
    });
    if (s)
      return () => {
        for (let g = 0; g < f.length; g++) {
          const v = f[g];
          typeof v == "function" ? v() : Xf(o[g], null);
        }
      };
  }, []);
}
Qn(Y0, "useStableComposedRefs");
function au(l) {
  return (l == null ? void 0 : l.animationName) || "none";
}
Qn(au, "getAnimationName");
function F0(l) {
  var o, s;
  let u = (o = Object.getOwnPropertyDescriptor(l.props, "ref")) == null ? void 0 : o.get, i = u && "isReactWarning" in u && u.isReactWarning;
  return i ? l.ref : (u = (s = Object.getOwnPropertyDescriptor(l, "ref")) == null ? void 0 : s.get, i = u && "isReactWarning" in u && u.isReactWarning, i ? l.props.ref : l.props.ref || l.ref);
}
Qn(F0, "getElementRef");
var $R = Object.defineProperty, Cn = (l, u) => $R(l, "name", { value: u, configurable: !0 }), Hh = tn[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function md(l) {
  const u = p.forwardRef((i, o) => {
    let { children: s, ...f } = i, g = null, v = !1;
    const y = [];
    s = di(s), p.Children.forEach(s, (_) => {
      var x;
      if (K0(_)) {
        v = !0;
        const N = _;
        let O = "child" in N.props ? N.props.child : N.props.children;
        for (; su(O) && typeof Hh == "function"; )
          O = Hh(O._payload);
        g = YR(N, O), y.push((x = g == null ? void 0 : g.props) == null ? void 0 : x.children);
      } else
        y.push(_);
    }), g ? g = p.cloneElement(g, void 0, y) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !v && p.Children.count(s) === 1 && p.isValidElement(s) && (g = s)
    );
    const S = g ? Z0(g) : void 0, E = co(o, S);
    if (!g) {
      if (s || s === 0)
        throw new Error(
          v ? XR(l) : FR(l)
        );
      return s;
    }
    const h = Q0(f, g.props ?? {});
    return g.type !== p.Fragment && (h.ref = o ? E : S), p.cloneElement(g, h);
  });
  return u.displayName = `${l}.Slot`, u;
}
Cn(md, "createSlot");
var X0 = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function qR(l) {
  const u = /* @__PURE__ */ Cn((i) => "child" in i ? i.children(i.child) : i.children, "Slottable");
  return u.displayName = `${l}.Slottable`, u.__radixId = X0, u;
}
Cn(qR, "createSlottable");
var YR = /* @__PURE__ */ Cn((l, u) => "child" in l.props ? p.isValidElement(u) ? p.cloneElement(u, void 0, l.props.children(u.props.children)) : null : p.isValidElement(u) ? u : null, "getSlottableElementFromSlottable");
function Q0(l, u) {
  const i = { ...u };
  for (const o in u) {
    const s = l[o], f = u[o];
    /^on[A-Z]/.test(o) ? s && f ? i[o] = (...v) => {
      const y = f(...v);
      return s(...v), y;
    } : s && (i[o] = s) : o === "style" ? i[o] = { ...s, ...f } : o === "className" ? i[o] = [s, f].filter(Boolean).join(" ") : o === "aria-describedby" && (i[o] = I0(f, s));
  }
  return { ...l, ...i };
}
Cn(Q0, "mergeProps");
function Z0(l) {
  var o, s;
  let u = (o = Object.getOwnPropertyDescriptor(l.props, "ref")) == null ? void 0 : o.get, i = u && "isReactWarning" in u && u.isReactWarning;
  return i ? l.ref : (u = (s = Object.getOwnPropertyDescriptor(l, "ref")) == null ? void 0 : s.get, i = u && "isReactWarning" in u && u.isReactWarning, i ? l.props.ref : l.props.ref || l.ref);
}
Cn(Z0, "getElementRef");
function K0(l) {
  return p.isValidElement(l) && typeof l.type == "function" && "__radixId" in l.type && l.type.__radixId === X0;
}
Cn(K0, "isSlottable");
function I0(...l) {
  const u = /* @__PURE__ */ new Set();
  for (const i of l)
    if (typeof i == "string")
      for (const o of String(i).trim().split(/\s+/))
        o && u.add(o);
  return u.size > 0 ? Array.from(u).join(" ") : void 0;
}
Cn(I0, "concatAriaDescribedby");
var FR = /* @__PURE__ */ Cn((l) => `${l} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), XR = /* @__PURE__ */ Cn((l) => `${l} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), QR = Object.defineProperty, ZR = (l, u) => QR(l, "name", { value: u, configurable: !0 }), KR = [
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
], so = KR.reduce((l, u) => {
  const i = /* @__PURE__ */ md(`Primitive.${u}`), o = p.forwardRef((s, f) => {
    const { asChild: g, ...v } = s, y = g ? i : u;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ b.jsx(y, { ...v, ref: f });
  });
  return o.displayName = `Primitive.${u}`, { ...l, [u]: o };
}, {});
function IR(l, u) {
  l && oa.flushSync(() => l.dispatchEvent(u));
}
ZR(IR, "dispatchDiscreteCustomEvent");
var PR = Object.defineProperty, pd = (l, u) => PR(l, "name", { value: u, configurable: !0 }), Jr = 0, hn = null;
function JR(l) {
  return hd(), l.children;
}
pd(JR, "FocusGuards");
function hd() {
  p.useEffect(() => {
    hn || (hn = { start: Qf(), end: Qf() });
    const { start: l, end: u } = hn;
    return document.body.firstElementChild !== l && document.body.insertAdjacentElement("afterbegin", l), document.body.lastElementChild !== u && document.body.insertAdjacentElement("beforeend", u), Jr++, () => {
      Jr === 1 && (hn == null || hn.start.remove(), hn == null || hn.end.remove(), hn = null), Jr = Math.max(0, Jr - 1);
    };
  }, []);
}
pd(hd, "useFocusGuards");
function Qf() {
  const l = document.createElement("span");
  return l.setAttribute("data-radix-focus-guard", ""), l.tabIndex = 0, l.style.outline = "none", l.style.opacity = "0", l.style.position = "fixed", l.style.pointerEvents = "none", l;
}
pd(Qf, "createFocusGuard");
var kR = Object.defineProperty, Jn = (l, u) => kR(l, "name", { value: u, configurable: !0 }), oi = /* @__PURE__ */ new WeakMap(), kr = /* @__PURE__ */ new WeakMap(), Cf = 0, xf = /* @__PURE__ */ new Map(), WR = /* @__PURE__ */ new Set([
  //
  "link",
  "meta",
  "noscript",
  "script",
  "style",
  "template"
]), eT = "[aria-live], [data-radix-aria-hidden-exclude]", Zf = "radix-aria-hidden-exclude-mount", Kf = "radix-aria-hidden-exclude-unmount";
function tT(l) {
  l.dispatchEvent(new Event(Zf, { bubbles: !0, composed: !0 }));
}
Jn(tT, "notifyExcludedElementMounted");
function nT(l) {
  l.dispatchEvent(
    new Event(Kf, { bubbles: !0, composed: !0 })
  );
}
Jn(nT, "notifyExcludedElementUnmounting");
function yd(l) {
  return l && (l.host || yd(l.parentNode));
}
Jn(yd, "unwrapHost");
function P0(l, u) {
  const i = /* @__PURE__ */ new Set();
  for (const o of u)
    if (l.contains(o))
      i.add(o);
    else {
      const s = yd(o);
      s && l.contains(s) && i.add(s);
    }
  return i;
}
Jn(P0, "correctTargets");
function Sd(l, u, i, o) {
  const s = P0(u, l), f = xf.get(i) ?? /* @__PURE__ */ new WeakMap();
  xf.set(i, f);
  const g = /* @__PURE__ */ new Set(), v = /* @__PURE__ */ new WeakSet(), y = new Set(s);
  for (const V of u.querySelectorAll(eT))
    y.add(V);
  let S = /* @__PURE__ */ new Set(), E = /* @__PURE__ */ new Set(), h = !1;
  return _(u, y), Cf++, u.addEventListener(Zf, H), u.addEventListener(Kf, Z), () => {
    h = !0, u.removeEventListener(Zf, H), u.removeEventListener(Kf, Z);
    for (const V of g)
      N(V);
    Cf--, Cf || (oi = /* @__PURE__ */ new WeakMap(), kr = /* @__PURE__ */ new WeakMap(), xf.clear());
  };
  function _(V, Y) {
    S = /* @__PURE__ */ new Set(), E = new Set(y);
    for (const G of Y)
      q(G);
    I(V), S.clear(), E.clear();
  }
  function x(V) {
    const Y = V.getAttribute(o), G = o === "inert" ? Y !== null : Y !== null && Y !== "false", X = (oi.get(V) || 0) + 1, se = (f.get(V) || 0) + 1;
    oi.set(V, X), f.set(V, se), g.add(V), X === 1 && G && kr.set(V, !0), se === 1 && V.setAttribute(i, "true"), G || V.setAttribute(o, "true");
  }
  function N(V) {
    const Y = oi.get(V) - 1, G = f.get(V) - 1;
    oi.set(V, Y), f.set(V, G), g.delete(V), Y || (kr.has(V) || V.removeAttribute(o), kr.delete(V)), G || V.removeAttribute(i);
  }
  function O(V) {
    for (const Y of y)
      if (V.contains(Y))
        return !0;
    return !1;
  }
  function U(V) {
    for (const Y of y)
      if (Y.contains(V))
        return !0;
    return !1;
  }
  function H(V) {
    const Y = V.target;
    let G = null, X = !1, se = Y;
    for (; se && se !== u; ) {
      if (g.has(se)) {
        G = se;
        break;
      }
      v.has(se) && (X = !0), se = se.parentElement;
    }
    G ? (y.add(Y), N(G), _(G, [Y])) : X && y.add(Y);
  }
  function Z(V) {
    const Y = V.target;
    if (!y.has(Y))
      return;
    const G = [];
    let X = Y.parentElement;
    for (; X && X !== u; )
      G.push(X), X = X.parentElement;
    queueMicrotask(() => {
      if (h || Y.isConnected)
        return;
      y.delete(Y);
      let se = null;
      for (const Se of G)
        if (Se.isConnected) {
          if (O(Se) || U(Se))
            break;
          v.has(Se) && (se = Se);
        }
      if (se) {
        for (const Se of g)
          se.contains(Se) && N(Se);
        x(se);
      }
    });
  }
  function q(V) {
    !V || S.has(V) || (S.add(V), q(V.parentNode));
  }
  function I(V) {
    if (!(!V || E.has(V))) {
      v.add(V);
      for (const Y of V.children)
        if (!WR.has(Y.localName))
          if (S.has(Y))
            I(Y);
          else
            try {
              x(Y);
            } catch {
            }
    }
  }
}
Jn(Sd, "applyAttributeToOthers");
function Ed(l, u, i = "data-aria-hidden") {
  return Sd(l, u, i, "aria-hidden");
}
Jn(Ed, "hideOthers");
function J0(l, u, i = "data-inert-ed") {
  return Sd(l, u, i, "inert");
}
Jn(J0, "inertOthers");
function k0() {
  return typeof HTMLElement < "u" && HTMLElement.prototype.hasOwnProperty("inert");
}
Jn(k0, "supportsInert");
function lT(l, u, i = "data-suppressed") {
  return (k0() ? J0 : Ed)(l, u, i);
}
Jn(lT, "suppressOthers");
var aT = Object.defineProperty, _t = (l, u) => aT(l, "name", { value: u, configurable: !0 }), bd = "Dialog", [W0, XT] = /* @__PURE__ */ Py(bd), [uT, xn] = W0(bd), iT = /* @__PURE__ */ _t((l) => {
  const {
    __scopeDialog: u,
    children: i,
    open: o,
    defaultOpen: s,
    onOpenChange: f,
    modal: g = !0
  } = l, v = p.useRef(null), y = p.useRef(null), { nodes: S, registry: E } = T0(), [h, _] = Wy({
    prop: o,
    defaultProp: s ?? !1,
    onChange: f,
    caller: bd
  }), x = uo(), N = uo(), [O, U] = p.useState(x), [H, Z] = p.useState(N), [q, I] = p.useState(() => /* @__PURE__ */ new Set()), [V, Y] = p.useState(0);
  return /* @__PURE__ */ b.jsx(
    uT,
    {
      scope: u,
      triggerRef: v,
      contentRef: y,
      contentId: H || N,
      setContentId: Z,
      titleId: O || x,
      setTitleId: U,
      descriptionIds: q,
      setDescriptionIds: I,
      titlePresent: V > 0,
      descriptionPresent: q.size > 0,
      setTitleCount: Y,
      open: h,
      onOpenChange: _,
      onOpenToggle: p.useCallback(() => _((G) => !G), [_]),
      modal: g,
      branchNodes: S,
      branchRegistry: E,
      children: i
    }
  );
}, "Dialog"), eS = "DialogPortal", [rT, tS] = W0(eS, {
  forceMount: void 0
}), oT = /* @__PURE__ */ _t((l) => {
  const { __scopeDialog: u, forceMount: i, children: o, container: s } = l, f = xn(eS, u);
  return /* @__PURE__ */ b.jsx(rT, { scope: u, forceMount: i, children: p.Children.map(o, (g) => /* @__PURE__ */ b.jsx(vd, { present: i || f.open, children: /* @__PURE__ */ b.jsx(BR, { asChild: !0, container: s, children: g }) })) });
}, "DialogPortal"), If = "DialogOverlay", cT = /* @__PURE__ */ p.forwardRef(
  /* @__PURE__ */ _t(function(u, i) {
    const o = tS(If, u.__scopeDialog), { forceMount: s = o.forceMount, ...f } = u, g = xn(If, u.__scopeDialog);
    return g.modal ? /* @__PURE__ */ b.jsx(vd, { present: s || g.open, children: /* @__PURE__ */ b.jsx(fT, { ...f, ref: i }) }) : null;
  }, "DialogOverlay")
), sT = /* @__PURE__ */ md("DialogOverlay.RemoveScroll"), fT = /* @__PURE__ */ p.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ _t(function(u, i) {
    const { __scopeDialog: o, ...s } = u, f = xn(If, o), g = v0(), v = co(i, g);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside
      // `RemoveScroll` (eg. when `Overlay` and `Content` are siblings). Nested
      // layers are registered as branches and added as shards so they remain
      // scrollable too. See https://github.com/radix-ui/primitives/issues/3423
      /* @__PURE__ */ b.jsx(
        td,
        {
          as: sT,
          allowPinchZoom: !0,
          shards: p.useMemo(
            () => [f.contentRef, ...f.branchNodes.map((y) => ({ current: y }))],
            [f.contentRef, f.branchNodes]
          ),
          children: /* @__PURE__ */ b.jsx(
            so.div,
            {
              "data-state": _d(f.open),
              ...s,
              ref: v,
              style: { pointerEvents: "auto", ...s.style }
            }
          )
        }
      )
    );
  }, "DialogOverlayImpl")
), si = "DialogContent", dT = /* @__PURE__ */ p.forwardRef(
  /* @__PURE__ */ _t(function(u, i) {
    const o = tS(si, u.__scopeDialog), { forceMount: s = o.forceMount, ...f } = u, g = xn(si, u.__scopeDialog);
    return /* @__PURE__ */ b.jsx(vd, { present: s || g.open, children: g.modal ? /* @__PURE__ */ b.jsx(gT, { ...f, ref: i }) : /* @__PURE__ */ b.jsx(vT, { ...f, ref: i }) });
  }, "DialogContent")
), gT = /* @__PURE__ */ p.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ _t(function(u, i) {
    const o = xn(si, u.__scopeDialog), s = p.useRef(null), f = co(i, o.contentRef, s);
    return p.useEffect(() => {
      const g = s.current;
      if (g) {
        const v = g.ownerDocument;
        return Ed(/* @__PURE__ */ new Set([g]), v.body);
      }
    }, []), /* @__PURE__ */ b.jsx(
      nS,
      {
        ...u,
        ref: f,
        trapFocus: o.open,
        disableOutsidePointerEvents: o.open,
        onCloseAutoFocus: Nl(u.onCloseAutoFocus, (g) => {
          var v;
          g.preventDefault(), (v = o.triggerRef.current) == null || v.focus();
        }),
        onPointerDownOutside: Nl(u.onPointerDownOutside, (g) => {
          const v = g.detail.originalEvent, y = v.button === 0 && v.ctrlKey === !0;
          (v.button === 2 || y) && g.preventDefault();
        }),
        onFocusOutside: Nl(
          u.onFocusOutside,
          (g) => g.preventDefault()
        )
      }
    );
  }, "DialogContentModal")
), vT = /* @__PURE__ */ p.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ _t(function(u, i) {
    const o = xn(si, u.__scopeDialog), s = p.useRef(!1), f = p.useRef(!1);
    return /* @__PURE__ */ b.jsx(
      nS,
      {
        ...u,
        ref: i,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (g) => {
          var v, y;
          (v = u.onCloseAutoFocus) == null || v.call(u, g), g.defaultPrevented || (s.current || (y = o.triggerRef.current) == null || y.focus(), g.preventDefault()), s.current = !1, f.current = !1;
        },
        onInteractOutside: (g) => {
          var S, E;
          (S = u.onInteractOutside) == null || S.call(u, g), g.defaultPrevented || (s.current = !0, g.detail.originalEvent.type === "pointerdown" && (f.current = !0));
          const v = g.target;
          ((E = o.triggerRef.current) == null ? void 0 : E.contains(v)) && g.preventDefault(), g.detail.originalEvent.type === "focusin" && f.current && g.preventDefault();
        }
      }
    );
  }, "DialogContentNonModal")
), nS = /* @__PURE__ */ p.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ _t(function(u, i) {
    const {
      __scopeDialog: o,
      trapFocus: s,
      onOpenAutoFocus: f,
      onCloseAutoFocus: g,
      "aria-describedby": v,
      children: y,
      id: S,
      ...E
    } = u, h = xn(si, o);
    hd();
    const { setContentId: _ } = h;
    return en(() => (_(fo(S) || void 0), () => _(void 0)), [S, _]), /* @__PURE__ */ b.jsx(R0, { registry: h.branchRegistry, children: /* @__PURE__ */ b.jsx(
      xR,
      {
        asChild: !0,
        loop: !0,
        trapped: s,
        branches: h.branchNodes,
        onMountAutoFocus: f,
        onUnmountAutoFocus: g,
        children: /* @__PURE__ */ b.jsx(
          sR,
          {
            role: "dialog",
            id: h.contentId,
            "aria-labelledby": h.titlePresent ? h.titleId : void 0,
            "aria-describedby": h.descriptionPresent ? lS(v, ...h.descriptionIds) : v,
            "data-state": _d(h.open),
            ...E,
            ref: i,
            deferPointerDownOutside: !0,
            onDismiss: () => h.onOpenChange(!1),
            children: y
          }
        )
      }
    ) });
  }, "DialogContentImpl")
), mT = /* @__PURE__ */ p.forwardRef(
  /* @__PURE__ */ _t(function(u, i) {
    const { __scopeDialog: o, id: s, ...f } = u, g = xn("DialogTitle", o), { setTitleCount: v, setTitleId: y } = g;
    return en(() => (v((S) => S + 1), () => v((S) => S - 1)), [v]), en(() => (y(fo(s) || void 0), () => y(void 0)), [s, y]), /* @__PURE__ */ b.jsx(so.h2, { id: g.titleId, ...f, ref: i });
  }, "DialogTitle")
), pT = /* @__PURE__ */ p.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ _t(function(u, i) {
    const { __scopeDialog: o, id: s, ...f } = u, g = xn("DialogDescription", o), { setDescriptionIds: v } = g, y = uo(), S = fo(s) || y;
    return en(() => (v((E) => {
      if (E.has(S))
        return E;
      const h = new Set(E);
      return h.add(S), h;
    }), () => {
      v((E) => {
        const h = new Set(E);
        return h.delete(S), h.size === E.size ? E : h;
      });
    }), [v, S]), /* @__PURE__ */ b.jsx(so.p, { id: S, ...f, ref: i });
  }, "DialogDescription")
), hT = "DialogClose", yT = /* @__PURE__ */ p.forwardRef(
  /* @__PURE__ */ _t(function(u, i) {
    const { __scopeDialog: o, ...s } = u, f = xn(hT, o);
    return /* @__PURE__ */ b.jsx(
      so.button,
      {
        type: "button",
        ...s,
        ref: i,
        onClick: Nl(u.onClick, () => f.onOpenChange(!1))
      }
    );
  }, "DialogClose")
);
function lS(...l) {
  const u = /* @__PURE__ */ new Set();
  for (const i of l)
    if (typeof i == "string")
      for (const o of i.trim().split(/\s+/))
        o && u.add(o);
  return u.size > 0 ? Array.from(u).join(" ") : void 0;
}
_t(lS, "concatAriaDescribedby");
function _d(l) {
  return l ? "open" : "closed";
}
_t(_d, "getState");
function fo(l) {
  return typeof l == "number" ? String(l) : l;
}
_t(fo, "toValidId");
const Wt = Gh.forwardRef(
  function({ className: u = "", variant: i = "secondary", ...o }, s) {
    return /* @__PURE__ */ b.jsx("button", { ref: s, className: `ps-button ps-button--${i} ${u}`, ...o });
  }
);
function Al({ className: l = "", ...u }) {
  return /* @__PURE__ */ b.jsx("input", { className: `ps-input ${l}`, ...u });
}
function Cd({ className: l = "", ...u }) {
  return /* @__PURE__ */ b.jsx("select", { className: `ps-input ${l}`, ...u });
}
function aS({ tone: l, children: u }) {
  return /* @__PURE__ */ b.jsx("span", { className: `ps-badge ps-badge--${l}`, children: u });
}
const go = iT, ST = xx, ET = Ox;
function vo({ title: l, description: u, closeLabel: i, kind: o = "modal", children: s }) {
  return /* @__PURE__ */ b.jsxs(oT, { children: [
    /* @__PURE__ */ b.jsx(cT, { className: "ps-overlay" }),
    /* @__PURE__ */ b.jsxs(dT, { className: o === "drawer" ? "ps-drawer" : "ps-modal", children: [
      /* @__PURE__ */ b.jsxs("div", { className: "ps-dialog-heading", children: [
        /* @__PURE__ */ b.jsxs("div", { children: [
          /* @__PURE__ */ b.jsx(mT, { children: l }),
          /* @__PURE__ */ b.jsx(pT, { children: u })
        ] }),
        /* @__PURE__ */ b.jsx(yT, { className: "ps-icon-button", "aria-label": i, children: /* @__PURE__ */ b.jsx(E_, { "aria-hidden": "true", size: 18 }) })
      ] }),
      /* @__PURE__ */ b.jsx("div", { className: "ps-dialog-body", children: s })
    ] })
  ] });
}
function bT({ title: l, description: u, children: i }) {
  return /* @__PURE__ */ b.jsxs(Rx, { children: [
    /* @__PURE__ */ b.jsx(Tx, { className: "ps-overlay" }),
    /* @__PURE__ */ b.jsxs(Dx, { className: "ps-alert", children: [
      /* @__PURE__ */ b.jsx(Ax, { children: l }),
      /* @__PURE__ */ b.jsx(wx, { children: u }),
      i
    ] })
  ] });
}
const _T = {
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
}, CT = {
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
}, xT = {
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
}, RT = { "en-US": _T, "zh-CN": xT, "ja-JP": CT };
function TT(l) {
  const u = l.trim().toLowerCase();
  return u === "zh" || u.startsWith("zh-") ? "zh-CN" : u === "ja" || u.startsWith("ja-") ? "ja-JP" : "en-US";
}
function DT(l) {
  const u = TT(l), i = RT[u], o = new Intl.DateTimeFormat(u, { dateStyle: "medium", timeStyle: "short" });
  return {
    locale: u,
    text(s, f = {}) {
      return Object.entries(f).reduce((g, [v, y]) => g.replaceAll(`{${v}}`, String(y)), i[s]);
    },
    dateTime(s) {
      return o.format(new Date(s));
    }
  };
}
function OT({ host: l, scope: u }) {
  var Me, ge, st;
  const i = p.useMemo(() => DT(l.locale), [l.locale]), o = p.useMemo(() => new __(l, u), [l, u]), [s, f] = p.useState({ index: 0, cursors: [void 0] }), [g, v] = p.useState({ loading: !0 }), [y, S] = p.useState(0), [E, h] = p.useState(""), [_, x] = p.useState("all"), [N, O] = p.useState(), [U, H] = p.useState(), [Z, q] = p.useState();
  p.useEffect(() => {
    const P = new AbortController();
    return v((ue) => ({ ...ue, loading: !0, error: void 0 })), o.list(s.cursors[s.index], P.signal).then(
      (ue) => v({ loading: !1, value: ue }),
      (ue) => {
        P.signal.aborted || v((F) => ({ ...F, loading: !1, error: Rd(ue) }));
      }
    ), () => P.abort();
  }, [o, s.index, s.cursors, y]);
  const I = p.useMemo(() => {
    var ue;
    const P = E.trim().toLocaleLowerCase(i.locale);
    return (((ue = g.value) == null ? void 0 : ue.items) ?? []).filter((F) => (_ === "all" || F.status === _) && (P === "" || F.name.toLocaleLowerCase(i.locale).includes(P) || F.kind.toLocaleLowerCase(i.locale).includes(P)));
  }, [E, (Me = g.value) == null ? void 0 : Me.items, _, i.locale]), V = p.useMemo(() => {
    var P, ue, F;
    return {
      total: ((P = g.value) == null ? void 0 : P.items.length) ?? 0,
      active: ((ue = g.value) == null ? void 0 : ue.items.filter((ee) => ee.status === "active").length) ?? 0,
      revoked: ((F = g.value) == null ? void 0 : F.items.filter((ee) => ee.status === "revoked").length) ?? 0
    };
  }, [(ge = g.value) == null ? void 0 : ge.items]), Y = p.useMemo(() => [
    { id: "name", header: i.text("name"), cell: ({ row: P }) => /* @__PURE__ */ b.jsxs("span", { className: "ps-primary-cell", children: [
      /* @__PURE__ */ b.jsx("strong", { children: P.original.name }),
      /* @__PURE__ */ b.jsx("small", { children: P.original.secretId })
    ] }) },
    { id: "kind", header: i.text("kind"), cell: ({ row: P }) => /* @__PURE__ */ b.jsx("code", { children: P.original.kind }) },
    { id: "status", header: i.text("status"), cell: ({ row: P }) => /* @__PURE__ */ b.jsx(VT, { status: P.original.status, t: i }) },
    { id: "version", header: i.text("version"), cell: ({ row: P }) => `v${P.original.version}` },
    { id: "rotated", header: i.text("rotated"), cell: ({ row: P }) => /* @__PURE__ */ b.jsx("time", { dateTime: P.original.lastRotatedAt, children: i.dateTime(P.original.lastRotatedAt) }) },
    { id: "open", header: "", cell: () => /* @__PURE__ */ b.jsx(g_, { "aria-hidden": "true", size: 17 }) }
  ], [i]), G = c_({ data: I, columns: Y, getCoreRowModel: u_() });
  function X() {
    S((P) => P + 1);
  }
  function se(P) {
    P && (N == null ? void 0 : N.secretId) === P.secretId && O(P), H(void 0), X();
  }
  function Se() {
    var ue;
    const P = (ue = g.value) == null ? void 0 : ue.nextCursor;
    P && f((F) => {
      const ee = F.index + 1, le = F.cursors.slice(0, ee);
      return le[ee] = P, { index: ee, cursors: le };
    });
  }
  return /* @__PURE__ */ b.jsxs("main", { className: "ps-page", children: [
    /* @__PURE__ */ b.jsxs("header", { className: "ps-page-header", children: [
      /* @__PURE__ */ b.jsxs("div", { children: [
        /* @__PURE__ */ b.jsx("p", { className: "ps-eyebrow", children: i.text("eyebrow") }),
        /* @__PURE__ */ b.jsx("h1", { children: i.text(u === "own" ? "ownTitle" : "tenantTitle") }),
        /* @__PURE__ */ b.jsx("p", { children: i.text(u === "own" ? "ownDescription" : "tenantDescription") })
      ] }),
      /* @__PURE__ */ b.jsxs(Wt, { variant: "primary", onClick: () => H("create"), children: [
        /* @__PURE__ */ b.jsx(Jh, { "aria-hidden": "true", size: 16 }),
        i.text("addSecret")
      ] })
    ] }),
    /* @__PURE__ */ b.jsxs("section", { className: "ps-boundary", children: [
      /* @__PURE__ */ b.jsx(y_, { "aria-hidden": "true", size: 20 }),
      /* @__PURE__ */ b.jsxs("div", { children: [
        /* @__PURE__ */ b.jsx("strong", { children: i.text(u === "own" ? "ownBoundaryTitle" : "tenantBoundaryTitle") }),
        /* @__PURE__ */ b.jsx("span", { children: i.text(u === "own" ? "ownBoundaryDescription" : "tenantBoundaryDescription") })
      ] })
    ] }),
    /* @__PURE__ */ b.jsxs("section", { className: "ps-summary", "aria-label": i.text("status"), children: [
      /* @__PURE__ */ b.jsx(Rf, { label: i.text("totalSecrets"), value: V.total, icon: /* @__PURE__ */ b.jsx(v_, { "aria-hidden": "true", size: 18 }) }),
      /* @__PURE__ */ b.jsx(Rf, { label: i.text("activeSecrets"), value: V.active, tone: "success" }),
      /* @__PURE__ */ b.jsx(Rf, { label: i.text("revokedSecrets"), value: V.revoked, tone: "danger" })
    ] }),
    /* @__PURE__ */ b.jsxs("section", { className: "ps-workspace", children: [
      /* @__PURE__ */ b.jsxs("div", { className: "ps-toolbar", children: [
        /* @__PURE__ */ b.jsxs("label", { className: "ps-search", children: [
          /* @__PURE__ */ b.jsx("span", { className: "ps-sr-only", children: i.text("search") }),
          /* @__PURE__ */ b.jsx(h_, { "aria-hidden": "true", size: 16 }),
          /* @__PURE__ */ b.jsx(Al, { value: E, onChange: (P) => h(P.target.value), placeholder: i.text("searchPlaceholder") })
        ] }),
        /* @__PURE__ */ b.jsxs(Cd, { "aria-label": i.text("status"), value: _, onChange: (P) => x(P.target.value), children: [
          /* @__PURE__ */ b.jsx("option", { value: "all", children: i.text("allStatuses") }),
          /* @__PURE__ */ b.jsx("option", { value: "active", children: i.text("active") }),
          /* @__PURE__ */ b.jsx("option", { value: "revoked", children: i.text("revoked") })
        ] })
      ] }),
      /* @__PURE__ */ b.jsx("div", { className: "ps-table-boundary", "aria-busy": g.loading, children: /* @__PURE__ */ b.jsxs("table", { className: "ps-table", children: [
        /* @__PURE__ */ b.jsx("thead", { children: G.getHeaderGroups().map((P) => /* @__PURE__ */ b.jsx("tr", { children: P.headers.map((ue) => /* @__PURE__ */ b.jsx("th", { children: oh(ue.column.columnDef.header, ue.getContext()) }, ue.id)) }, P.id)) }),
        /* @__PURE__ */ b.jsxs("tbody", { children: [
          g.loading && !g.value ? /* @__PURE__ */ b.jsx(Tf, { columns: Y.length, text: i.text("loading") }) : null,
          !g.loading && g.error && !g.value ? /* @__PURE__ */ b.jsx(Tf, { columns: Y.length, text: i.text("loadFailed"), action: i.text("retry"), onAction: X }) : null,
          !g.loading && !g.error && I.length === 0 ? /* @__PURE__ */ b.jsx(Tf, { columns: Y.length, text: i.text("empty") }) : null,
          G.getRowModel().rows.map((P) => /* @__PURE__ */ b.jsx("tr", { tabIndex: 0, onClick: () => O(P.original), onKeyDown: (ue) => {
            (ue.key === "Enter" || ue.key === " ") && (ue.preventDefault(), O(P.original));
          }, children: P.getVisibleCells().map((ue) => /* @__PURE__ */ b.jsx("td", { children: oh(ue.column.columnDef.cell, ue.getContext()) }, ue.id)) }, P.id))
        ] })
      ] }) }),
      /* @__PURE__ */ b.jsxs("div", { className: "ps-pagination", children: [
        /* @__PURE__ */ b.jsx("span", { children: i.text("page", { page: s.index + 1 }) }),
        /* @__PURE__ */ b.jsxs("div", { children: [
          /* @__PURE__ */ b.jsx(Wt, { disabled: s.index === 0 || g.loading, onClick: () => f((P) => ({ ...P, index: P.index - 1 })), children: i.text("previous") }),
          /* @__PURE__ */ b.jsx(Wt, { disabled: !((st = g.value) != null && st.nextCursor) || g.loading, onClick: Se, children: i.text("next") })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ b.jsx(AT, { value: N, client: o, t: i, onClose: () => O(void 0), onRotate: () => H("rotate"), onGrant: () => H("grant"), onRevoke: () => N && q(N) }),
    /* @__PURE__ */ b.jsx(NT, { open: U === "create", client: o, t: i, onOpenChange: (P) => {
      P || H(void 0);
    }, onComplete: se }),
    /* @__PURE__ */ b.jsx(MT, { target: U === "rotate" ? N : void 0, client: o, t: i, onOpenChange: (P) => {
      P || H(void 0);
    }, onComplete: se }),
    /* @__PURE__ */ b.jsx(zT, { target: U === "grant" ? N : void 0, client: o, t: i, onOpenChange: (P) => {
      P || H(void 0);
    }, onComplete: () => {
      H(void 0), X();
    } }),
    /* @__PURE__ */ b.jsx(jT, { target: Z, client: o, t: i, onOpenChange: (P) => {
      P || q(void 0);
    }, onComplete: (P) => {
      q(void 0), O(P), X();
    } })
  ] });
}
function AT({ value: l, client: u, t: i, onClose: o, onRotate: s, onGrant: f, onRevoke: g }) {
  return /* @__PURE__ */ b.jsx(go, { open: !!l, onOpenChange: (v) => {
    v || o();
  }, children: l ? /* @__PURE__ */ b.jsxs(vo, { kind: "drawer", title: l.name, description: i.text("detailsDescription"), closeLabel: i.text("close"), children: [
    /* @__PURE__ */ b.jsxs("div", { className: "ps-detail-actions", children: [
      /* @__PURE__ */ b.jsxs(Wt, { onClick: s, disabled: l.status !== "active", children: [
        /* @__PURE__ */ b.jsx(p_, { "aria-hidden": "true", size: 15 }),
        i.text("rotate")
      ] }),
      /* @__PURE__ */ b.jsxs(Wt, { variant: "danger", onClick: g, disabled: l.status !== "active", children: [
        /* @__PURE__ */ b.jsx(S_, { "aria-hidden": "true", size: 15 }),
        i.text("revokeSecret")
      ] })
    ] }),
    /* @__PURE__ */ b.jsxs("div", { className: "ps-security-note", children: [
      /* @__PURE__ */ b.jsx(m_, { "aria-hidden": "true", size: 17 }),
      /* @__PURE__ */ b.jsx("span", { children: i.text("securityNote") })
    ] }),
    /* @__PURE__ */ b.jsx(HT, { values: [[i.text("secretId"), l.secretId], [i.text("kind"), l.kind], [i.text("status"), i.text(l.status)], [i.text("version"), `v${l.version}`], [i.text("created"), i.dateTime(l.createdAt)], [i.text("updated"), i.dateTime(l.updatedAt)], [i.text("rotated"), i.dateTime(l.lastRotatedAt)]] }),
    /* @__PURE__ */ b.jsx(wT, { secret: l, client: u, t: i, onIssue: f })
  ] }) : null });
}
function wT({ secret: l, client: u, t: i, onIssue: o }) {
  var E, h, _;
  const [s, f] = p.useState({ loading: !0 }), [g, v] = p.useState(0), [y, S] = p.useState();
  return p.useEffect(() => {
    const x = new AbortController();
    return f((N) => ({ ...N, loading: !0, error: void 0 })), u.grants(l.secretId, void 0, x.signal).then((N) => f({ loading: !1, value: N }), (N) => {
      x.signal.aborted || f({ loading: !1, error: Rd(N) });
    }), () => x.abort();
  }, [u, l.secretId, g]), /* @__PURE__ */ b.jsxs("section", { className: "ps-grants", children: [
    /* @__PURE__ */ b.jsxs("div", { className: "ps-section-heading", children: [
      /* @__PURE__ */ b.jsxs("div", { children: [
        /* @__PURE__ */ b.jsx("h2", { children: i.text("grants") }),
        /* @__PURE__ */ b.jsx("span", { children: ((E = s.value) == null ? void 0 : E.items.length) ?? 0 })
      ] }),
      /* @__PURE__ */ b.jsxs(Wt, { variant: "primary", onClick: o, disabled: l.status !== "active", children: [
        /* @__PURE__ */ b.jsx(Jh, { "aria-hidden": "true", size: 15 }),
        i.text("issueGrant")
      ] })
    ] }),
    s.loading && !s.value ? /* @__PURE__ */ b.jsx("p", { className: "ps-state", children: i.text("loading") }) : null,
    s.error && !s.value ? /* @__PURE__ */ b.jsxs("p", { className: "ps-state", children: [
      i.text("grantLoadFailed"),
      " ",
      /* @__PURE__ */ b.jsx("button", { onClick: () => v((x) => x + 1), children: i.text("retry") })
    ] }) : null,
    !s.loading && ((h = s.value) == null ? void 0 : h.items.length) === 0 ? /* @__PURE__ */ b.jsx("p", { className: "ps-state", children: i.text("noGrants") }) : null,
    /* @__PURE__ */ b.jsx("div", { className: "ps-grant-list", children: (_ = s.value) == null ? void 0 : _.items.map((x) => /* @__PURE__ */ b.jsxs("article", { className: "ps-grant-card", children: [
      /* @__PURE__ */ b.jsxs("div", { children: [
        /* @__PURE__ */ b.jsx("strong", { children: x.routeKey }),
        /* @__PURE__ */ b.jsx(aS, { tone: LT(x.status), children: i.text(x.status) })
      ] }),
      /* @__PURE__ */ b.jsxs("dl", { children: [
        /* @__PURE__ */ b.jsx("dt", { children: i.text("connection") }),
        /* @__PURE__ */ b.jsx("dd", { children: x.connectionKey }),
        /* @__PURE__ */ b.jsx("dt", { children: i.text("expires") }),
        /* @__PURE__ */ b.jsx("dd", { children: i.dateTime(x.expiresAt) })
      ] }),
      /* @__PURE__ */ b.jsx(Wt, { variant: "ghost", disabled: x.status === "revoked" || x.status === "expired", onClick: () => S(x), children: i.text("revokeGrant") })
    ] }, x.grantId)) }),
    /* @__PURE__ */ b.jsx(UT, { target: y, client: u, t: i, onOpenChange: (x) => {
      x || S(void 0);
    }, onComplete: () => {
      S(void 0), v((x) => x + 1);
    } })
  ] });
}
function NT({ open: l, client: u, t: i, onOpenChange: o, onComplete: s }) {
  const [f, g] = p.useState(""), [v, y] = p.useState("provider_api_key"), [S, E] = p.useState(""), h = mo();
  p.useEffect(() => {
    l || (g(""), y("provider_api_key"), E(""), h.reset());
  }, [l]);
  async function _(x) {
    if (x.preventDefault(), !rS(f) || !oS(S)) {
      h.markInvalid();
      return;
    }
    await h.run(() => u.create({ name: f, kind: v, secretValue: S }), s), E("");
  }
  return /* @__PURE__ */ b.jsx(go, { open: l, onOpenChange: (x) => {
    h.loading || o(x);
  }, children: /* @__PURE__ */ b.jsx(vo, { title: i.text("createTitle"), description: i.text("createDescription"), closeLabel: i.text("close"), children: /* @__PURE__ */ b.jsxs("form", { className: "ps-form", onSubmit: _, children: [
    /* @__PURE__ */ b.jsx(Fn, { label: i.text("name"), children: /* @__PURE__ */ b.jsx(Al, { value: f, onChange: (x) => g(x.target.value), maxLength: 160, required: !0, autoFocus: !0 }) }),
    /* @__PURE__ */ b.jsx(Fn, { label: i.text("kind"), children: /* @__PURE__ */ b.jsxs(Cd, { value: v, onChange: (x) => y(x.target.value), children: [
      /* @__PURE__ */ b.jsx("option", { value: "provider_api_key", children: "provider_api_key" }),
      /* @__PURE__ */ b.jsx("option", { value: "bearer_token", children: "bearer_token" }),
      /* @__PURE__ */ b.jsx("option", { value: "generic_credential", children: "generic_credential" })
    ] }) }),
    /* @__PURE__ */ b.jsx(iS, { value: S, setValue: E, t: i }),
    " ",
    /* @__PURE__ */ b.jsx(po, { mutation: h, t: i }),
    /* @__PURE__ */ b.jsx(xd, { mutation: h, t: i, submit: i.text("save"), onCancel: () => o(!1) })
  ] }) }) });
}
function MT({ target: l, client: u, t: i, onOpenChange: o, onComplete: s }) {
  const [f, g] = p.useState(""), v = mo();
  p.useEffect(() => {
    l || (g(""), v.reset());
  }, [l]);
  async function y(S) {
    if (S.preventDefault(), !l || !oS(f)) {
      v.markInvalid();
      return;
    }
    await v.run(() => u.rotate({ secretId: l.secretId, expectedVersion: l.version, secretValue: f }), s), g("");
  }
  return /* @__PURE__ */ b.jsx(go, { open: !!l, onOpenChange: (S) => {
    v.loading || o(S);
  }, children: l ? /* @__PURE__ */ b.jsx(vo, { title: i.text("rotateTitle"), description: i.text("rotateDescription"), closeLabel: i.text("close"), children: /* @__PURE__ */ b.jsxs("form", { className: "ps-form", onSubmit: y, children: [
    /* @__PURE__ */ b.jsx(iS, { value: f, setValue: g, t: i, autoFocus: !0 }),
    /* @__PURE__ */ b.jsx(po, { mutation: v, t: i }),
    /* @__PURE__ */ b.jsx(xd, { mutation: v, t: i, submit: i.text("confirmRotate"), onCancel: () => o(!1) })
  ] }) }) : null });
}
function zT({ target: l, client: u, t: i, onOpenChange: o, onComplete: s }) {
  const [f, g] = p.useState({ routeKey: "", routeRevision: "", connectionKey: "", connectionRevision: "", expiresInSeconds: 3600 }), v = mo();
  p.useEffect(() => {
    l || (g({ routeKey: "", routeRevision: "", connectionKey: "", connectionRevision: "", expiresInSeconds: 3600 }), v.reset());
  }, [l]);
  function y(E, h) {
    g((_) => ({ ..._, [E]: h }));
  }
  async function S(E) {
    if (E.preventDefault(), !l || ![f.routeKey, f.routeRevision, f.connectionKey, f.connectionRevision].every(BT)) {
      v.markInvalid();
      return;
    }
    await v.run(() => u.issueGrant({ secretId: l.secretId, ...f }), s);
  }
  return /* @__PURE__ */ b.jsx(go, { open: !!l, onOpenChange: (E) => {
    v.loading || o(E);
  }, children: l ? /* @__PURE__ */ b.jsx(vo, { title: i.text("grantTitle"), description: i.text("grantDescription"), closeLabel: i.text("close"), children: /* @__PURE__ */ b.jsxs("form", { className: "ps-form ps-form-grid", onSubmit: S, children: [
    /* @__PURE__ */ b.jsx(Fn, { label: i.text("routeKey"), children: /* @__PURE__ */ b.jsx(Al, { value: f.routeKey, onChange: (E) => y("routeKey", E.target.value), required: !0, autoFocus: !0 }) }),
    /* @__PURE__ */ b.jsx(Fn, { label: i.text("routeRevision"), children: /* @__PURE__ */ b.jsx(Al, { value: f.routeRevision, onChange: (E) => y("routeRevision", E.target.value), required: !0 }) }),
    /* @__PURE__ */ b.jsx(Fn, { label: i.text("connectionKey"), children: /* @__PURE__ */ b.jsx(Al, { value: f.connectionKey, onChange: (E) => y("connectionKey", E.target.value), required: !0 }) }),
    /* @__PURE__ */ b.jsx(Fn, { label: i.text("connectionRevision"), children: /* @__PURE__ */ b.jsx(Al, { value: f.connectionRevision, onChange: (E) => y("connectionRevision", E.target.value), required: !0 }) }),
    /* @__PURE__ */ b.jsx(Fn, { label: i.text("ttl"), children: /* @__PURE__ */ b.jsxs(Cd, { value: f.expiresInSeconds, onChange: (E) => y("expiresInSeconds", Number(E.target.value)), children: [
      /* @__PURE__ */ b.jsx("option", { value: 3600, children: i.text("oneHour") }),
      /* @__PURE__ */ b.jsx("option", { value: 21600, children: i.text("sixHours") }),
      /* @__PURE__ */ b.jsx("option", { value: 86400, children: i.text("oneDay") }),
      /* @__PURE__ */ b.jsx("option", { value: 604800, children: i.text("sevenDays") })
    ] }) }),
    /* @__PURE__ */ b.jsx(po, { mutation: v, t: i }),
    /* @__PURE__ */ b.jsx(xd, { mutation: v, t: i, submit: i.text("confirmGrant"), onCancel: () => o(!1) })
  ] }) }) : null });
}
function jT({ target: l, client: u, t: i, onOpenChange: o, onComplete: s }) {
  return /* @__PURE__ */ b.jsx(uS, { open: !!l, title: i.text("revokeSecretTitle"), description: i.text("revokeSecretDescription"), clientAction: (f) => l ? u.revoke({ secretId: l.secretId, expectedVersion: l.version, reason: f }) : Promise.reject(), t: i, onOpenChange: o, onComplete: s });
}
function UT({ target: l, client: u, t: i, onOpenChange: o, onComplete: s }) {
  return /* @__PURE__ */ b.jsx(uS, { open: !!l, title: i.text("revokeGrantTitle"), description: i.text("revokeGrantDescription"), clientAction: (f) => l ? u.revokeGrant({ secretId: l.secretId, grantId: l.grantId, expectedRevision: l.revision, reason: f }) : Promise.reject(), t: i, onOpenChange: o, onComplete: s });
}
function uS({ open: l, title: u, description: i, clientAction: o, t: s, onOpenChange: f, onComplete: g }) {
  const [v, y] = p.useState(""), S = mo();
  p.useEffect(() => {
    l || (y(""), S.reset());
  }, [l]);
  async function E(h) {
    if (h.preventDefault(), !rS(v)) {
      S.markInvalid();
      return;
    }
    await S.run(() => o(v), g);
  }
  return /* @__PURE__ */ b.jsx(ST, { open: l, onOpenChange: (h) => {
    S.loading || f(h);
  }, children: /* @__PURE__ */ b.jsx(bT, { title: u, description: i, children: /* @__PURE__ */ b.jsxs("form", { className: "ps-form", onSubmit: E, children: [
    /* @__PURE__ */ b.jsx(Fn, { label: s.text("reason"), children: /* @__PURE__ */ b.jsx(Al, { value: v, onChange: (h) => y(h.target.value), placeholder: s.text("reasonPlaceholder"), maxLength: 256, required: !0, autoFocus: !0 }) }),
    /* @__PURE__ */ b.jsx(po, { mutation: S, t: s }),
    /* @__PURE__ */ b.jsxs("div", { className: "ps-form-actions", children: [
      /* @__PURE__ */ b.jsx(ET, { asChild: !0, children: /* @__PURE__ */ b.jsx(Wt, { type: "button", disabled: S.loading, children: s.text("cancel") }) }),
      /* @__PURE__ */ b.jsx(Wt, { variant: "danger", disabled: S.loading, children: S.loading ? s.text("working") : s.text("confirmRevoke") })
    ] })
  ] }) }) });
}
function mo() {
  const [l, u] = p.useState({ loading: !1 }), i = p.useRef(!0);
  return p.useEffect(() => () => {
    i.current = !1;
  }, []), {
    ...l,
    async run(o, s) {
      u({ loading: !0 });
      try {
        const f = await o();
        i.current && (u({ loading: !1 }), s(f));
      } catch (f) {
        i.current && u({ loading: !1, error: Rd(f) });
      }
    },
    markInvalid() {
      u({ loading: !1, invalidInput: !0 });
    },
    reset() {
      u({ loading: !1 });
    }
  };
}
function po({ mutation: l, t: u }) {
  return l.invalidInput ? /* @__PURE__ */ b.jsx("p", { className: "ps-form-error", role: "alert", children: u.text("invalidForm") }) : l.error ? /* @__PURE__ */ b.jsx("p", { className: "ps-form-error", role: "alert", children: GT(l.error, u) }) : null;
}
function xd({ mutation: l, t: u, submit: i, onCancel: o }) {
  return /* @__PURE__ */ b.jsxs("div", { className: "ps-form-actions", children: [
    /* @__PURE__ */ b.jsx(Wt, { type: "button", onClick: o, disabled: l.loading, children: u.text("cancel") }),
    /* @__PURE__ */ b.jsx(Wt, { variant: "primary", disabled: l.loading, children: l.loading ? u.text("working") : i })
  ] });
}
function Fn({ label: l, children: u }) {
  return /* @__PURE__ */ b.jsxs("label", { className: "ps-field", children: [
    /* @__PURE__ */ b.jsx("span", { children: l }),
    u
  ] });
}
function iS({ value: l, setValue: u, t: i, autoFocus: o = !1 }) {
  return /* @__PURE__ */ b.jsxs(Fn, { label: i.text("secretValue"), children: [
    /* @__PURE__ */ b.jsx(Al, { type: "password", value: l, onChange: (s) => u(s.target.value), minLength: 1, maxLength: 49152, required: !0, autoFocus: o, autoComplete: "new-password" }),
    /* @__PURE__ */ b.jsx("small", { children: i.text("secretValueHint") })
  ] });
}
function Rf({ label: l, value: u, tone: i, icon: o }) {
  return /* @__PURE__ */ b.jsxs("div", { className: `ps-summary-item ${i ? `ps-summary-item--${i}` : ""}`, children: [
    /* @__PURE__ */ b.jsxs("span", { children: [
      o,
      l
    ] }),
    /* @__PURE__ */ b.jsx("strong", { children: u })
  ] });
}
function Tf({ columns: l, text: u, action: i, onAction: o }) {
  return /* @__PURE__ */ b.jsx("tr", { children: /* @__PURE__ */ b.jsx("td", { colSpan: l, children: /* @__PURE__ */ b.jsxs("div", { className: "ps-state", children: [
    u,
    i && o ? /* @__PURE__ */ b.jsx("button", { onClick: o, children: i }) : null
  ] }) }) });
}
function HT({ values: l }) {
  return /* @__PURE__ */ b.jsx("dl", { className: "ps-detail-grid", children: l.map(([u, i]) => /* @__PURE__ */ b.jsxs("div", { children: [
    /* @__PURE__ */ b.jsx("dt", { children: u }),
    /* @__PURE__ */ b.jsx("dd", { children: i })
  ] }, u)) });
}
function VT({ status: l, t: u }) {
  return /* @__PURE__ */ b.jsx(aS, { tone: l === "active" ? "success" : "danger", children: u.text(l) });
}
function LT(l) {
  return l === "active" ? "success" : l === "pending_activation" ? "warning" : l === "revoked" ? "danger" : "neutral";
}
function BT(l) {
  return /^[A-Za-z0-9][A-Za-z0-9_.:-]{0,190}$/.test(l);
}
function rS(l) {
  return l === l.trim() && l.length > 0 && l.length <= 256 && !/[<>\u0000-\u001f\u007f]/.test(l);
}
function oS(l) {
  return l.length > 0 && new TextEncoder().encode(l).length <= 49152;
}
function Rd(l) {
  return l instanceof Sn ? l : new Sn(503, "request_failed");
}
function GT(l, u) {
  return l.status === 403 ? u.text("forbidden") : l.status === 409 ? u.text("conflict") : l.status === 429 ? u.text("rateLimited") : u.text("mutationFailed");
}
const $T = "/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */@layer utilities;:where(.ps-page,.ps-drawer,.ps-modal,.ps-alert),:where(.ps-page,.ps-drawer,.ps-modal,.ps-alert) *{box-sizing:border-box}:where(.ps-page,.ps-drawer,.ps-modal,.ps-alert){--ps-canvas:#f6f7f8;--ps-surface:#fff;--ps-subtle:#fafafa;--ps-muted:#f1f3f5;--ps-text:#18191b;--ps-secondary:#656970;--ps-tertiary:#8c9198;--ps-border:#e1e3e6;--ps-border-strong:#cbd0d6;--ps-action:#315fb5;--ps-action-hover:#264d96;--ps-focus:#78a0ea;--ps-success:#17734a;--ps-success-bg:#eaf7f0;--ps-warning:#985b0c;--ps-warning-bg:#fff4e2;--ps-danger:#ad342d;--ps-danger-bg:#fff0ef;color:var(--ps-text);font:14px/1.5 Inter,-apple-system,BlinkMacSystemFont,SF Pro Text,PingFang SC,Hiragino Sans,Yu Gothic UI,Microsoft YaHei,sans-serif}.ps-page{background:var(--ps-canvas);width:min(100%,1520px);min-height:100%;margin:0 auto;padding:28px}.ps-page-header{justify-content:space-between;align-items:flex-start;gap:28px;margin-bottom:18px;display:flex}.ps-page-header h1{letter-spacing:-.025em;margin:0;font-size:28px;font-weight:680;line-height:1.25}.ps-page-header p:not(.ps-eyebrow){max-width:720px;color:var(--ps-secondary);margin:5px 0 0}.ps-eyebrow{color:var(--ps-action);letter-spacing:.1em;text-transform:uppercase;margin:0 0 2px;font-size:11px;font-weight:700}.ps-boundary{color:#2e5188;background:#f5f8fe;border:1px solid #dbe4f4;border-radius:9px;grid-template-columns:auto minmax(0,1fr);align-items:center;gap:11px;min-height:62px;margin-bottom:14px;padding:11px 14px;display:grid}.ps-boundary div{gap:1px;display:grid}.ps-boundary strong{font-size:13px}.ps-boundary span{color:#597097;font-size:12px}.ps-summary{border:1px solid var(--ps-border);background:var(--ps-surface);border-radius:9px;grid-template-columns:repeat(3,minmax(0,1fr));margin-bottom:14px;display:grid;overflow:hidden}.ps-summary-item{border-right:1px solid var(--ps-border);align-content:center;gap:4px;min-height:90px;padding:14px 18px;display:grid}.ps-summary-item:last-child{border-right:0}.ps-summary-item span{color:var(--ps-secondary);align-items:center;gap:7px;font-size:12px;display:flex}.ps-summary-item strong{font-size:27px;font-weight:680;line-height:1.1}.ps-summary-item--success strong{color:var(--ps-success)}.ps-summary-item--danger strong{color:var(--ps-danger)}.ps-workspace{border:1px solid var(--ps-border);background:var(--ps-surface);border-radius:10px;overflow:hidden}.ps-toolbar{border-bottom:1px solid var(--ps-border);justify-content:space-between;align-items:center;gap:12px;min-height:58px;padding:9px 14px;display:flex}.ps-toolbar>.ps-input{width:170px}.ps-search{width:min(420px,60%);display:block;position:relative}.ps-search>svg{z-index:1;color:var(--ps-tertiary);position:absolute;top:11px;left:11px}.ps-search .ps-input{width:100%;padding-left:34px}.ps-input{border:1px solid var(--ps-border-strong);min-height:38px;color:var(--ps-text);background:var(--ps-surface);font:inherit;border-radius:7px;outline:none;padding:7px 10px}.ps-input:focus-visible,.ps-button:focus-visible,.ps-icon-button:focus-visible,.ps-table tbody tr:focus-visible{outline:3px solid var(--ps-focus)}@supports (color:color-mix(in lab,red,red)){.ps-input:focus-visible,.ps-button:focus-visible,.ps-icon-button:focus-visible,.ps-table tbody tr:focus-visible{outline:3px solid color-mix(in srgb,var(--ps-focus) 45%,transparent)}}.ps-input:focus-visible,.ps-button:focus-visible,.ps-icon-button:focus-visible,.ps-table tbody tr:focus-visible{outline-offset:1px}.ps-button{border:1px solid var(--ps-border-strong);min-height:36px;color:var(--ps-text);background:var(--ps-surface);font:inherit;cursor:pointer;border-radius:7px;justify-content:center;align-items:center;gap:7px;padding:0 12px;font-size:12px;font-weight:650;display:inline-flex}.ps-button:hover:not(:disabled){background:var(--ps-muted)}.ps-button:disabled{opacity:.5;cursor:not-allowed}.ps-button--primary{border-color:var(--ps-action);color:#fff;background:var(--ps-action)}.ps-button--primary:hover:not(:disabled){background:var(--ps-action-hover)}.ps-button--danger{color:var(--ps-danger);background:var(--ps-danger-bg);border-color:#e7b9b6}.ps-button--ghost{min-height:30px;color:var(--ps-danger);background:0 0;border-color:#0000;padding:0 7px}.ps-table-boundary{min-height:330px;overflow-x:auto}.ps-table{border-collapse:collapse;width:100%;min-width:820px}.ps-table th{border-bottom:1px solid var(--ps-border);height:38px;color:var(--ps-secondary);background:var(--ps-subtle);text-align:left;white-space:nowrap;padding:0 12px;font-size:11px;font-weight:650}.ps-table td{border-bottom:1px solid var(--ps-border);color:#383b40;height:56px;padding:8px 12px}.ps-table tbody tr{cursor:pointer;outline:none}.ps-table tbody tr:hover{background:#f8fafc}.ps-table code,.ps-detail-grid dd,.ps-grant-card dd{overflow-wrap:anywhere;font-family:SFMono-Regular,Consolas,monospace;font-size:11px}.ps-primary-cell{gap:2px;display:grid}.ps-primary-cell strong{color:var(--ps-text);font-weight:650}.ps-primary-cell small{max-width:390px;color:var(--ps-tertiary);text-overflow:ellipsis;white-space:nowrap;font-family:SFMono-Regular,Consolas,monospace;font-size:10px;overflow:hidden}.ps-pagination{min-height:54px;color:var(--ps-tertiary);justify-content:space-between;align-items:center;padding:8px 14px;font-size:11px;display:flex}.ps-pagination div{gap:8px;display:flex}.ps-badge{border-radius:999px;align-items:center;min-height:23px;padding:0 8px;font-size:11px;font-weight:650;display:inline-flex}.ps-badge--success{color:var(--ps-success);background:var(--ps-success-bg)}.ps-badge--warning{color:var(--ps-warning);background:var(--ps-warning-bg)}.ps-badge--danger{color:var(--ps-danger);background:var(--ps-danger-bg)}.ps-badge--neutral{color:var(--ps-secondary);background:var(--ps-muted)}.ps-state{min-height:190px;color:var(--ps-secondary);text-align:center;justify-content:center;align-items:center;gap:8px;display:flex}.ps-state button{color:var(--ps-action);font:inherit;cursor:pointer;background:0 0;border:0;padding:0;font-weight:650;text-decoration:underline}.ps-overlay{z-index:90;background:#13181f61;animation:.12s ease-out ps-fade-in;position:fixed;top:0;right:0;bottom:0;left:0}.ps-modal,.ps-alert{z-index:100;border:1px solid var(--ps-border);background:var(--ps-surface);border-radius:11px;width:min(92vw,560px);max-height:min(86vh,760px);position:fixed;top:50%;left:50%;overflow-y:auto;transform:translate(-50%,-50%);box-shadow:0 20px 70px #1118273d}.ps-alert{width:min(92vw,480px);padding:22px}.ps-alert>h2{margin:0;font-size:18px}.ps-alert>p{color:var(--ps-secondary);margin:7px 0 18px}.ps-drawer{z-index:100;border-left:1px solid var(--ps-border);background:var(--ps-surface);width:min(94vw,600px);height:100vh;position:fixed;top:0;right:0;overflow-y:auto;box-shadow:-16px 0 48px #11182729}.ps-dialog-heading{border-bottom:1px solid var(--ps-border);justify-content:space-between;align-items:flex-start;gap:18px;padding:20px 22px 16px;display:flex}.ps-dialog-heading h2{margin:0;font-size:19px;line-height:1.3}.ps-dialog-heading p{color:var(--ps-secondary);margin:5px 0 0;font-size:12px}.ps-icon-button{width:34px;height:34px;color:var(--ps-secondary);cursor:pointer;background:0 0;border:1px solid #0000;border-radius:7px;flex:none;justify-content:center;align-items:center;display:inline-flex}.ps-icon-button:hover{background:var(--ps-muted)}.ps-dialog-body{padding:20px 22px 24px}.ps-detail-actions{justify-content:flex-end;gap:8px;margin-bottom:14px;display:flex}.ps-security-note{color:#365c92;background:#f5f8fe;border:1px solid #dbe4f4;border-radius:8px;grid-template-columns:auto 1fr;gap:9px;margin-bottom:16px;padding:10px 12px;font-size:12px;display:grid}.ps-detail-grid{border:1px solid var(--ps-border);border-radius:8px;grid-template-columns:1fr 1fr;margin:0 0 24px;display:grid}.ps-detail-grid div{border-right:1px solid var(--ps-border);border-bottom:1px solid var(--ps-border);min-width:0;padding:10px 12px}.ps-detail-grid div:nth-child(2n){border-right:0}.ps-detail-grid dt{color:var(--ps-tertiary);text-transform:uppercase;margin-bottom:3px;font-size:10px}.ps-detail-grid dd{color:var(--ps-text);margin:0}.ps-section-heading{border-top:1px solid var(--ps-border);justify-content:space-between;align-items:center;gap:12px;padding-top:18px;display:flex}.ps-section-heading>div{align-items:center;gap:8px;display:flex}.ps-section-heading h2{margin:0;font-size:15px}.ps-section-heading span{min-width:23px;min-height:23px;color:var(--ps-secondary);background:var(--ps-muted);border-radius:99px;justify-content:center;align-items:center;font-size:10px;display:inline-flex}.ps-grants .ps-state{min-height:120px}.ps-grant-list{gap:8px;margin-top:12px;display:grid}.ps-grant-card{border:1px solid var(--ps-border);background:var(--ps-subtle);border-radius:8px;grid-template-columns:1fr auto;gap:8px 12px;padding:12px;display:grid}.ps-grant-card>div{align-items:center;gap:8px;display:flex}.ps-grant-card dl{grid-column:1;grid-template-columns:auto 1fr;gap:2px 8px;margin:0;display:grid}.ps-grant-card dt{color:var(--ps-tertiary);font-size:10px}.ps-grant-card dd{margin:0}.ps-grant-card>.ps-button{grid-area:1/2/3;align-self:center}.ps-form{gap:15px;display:grid}.ps-form-grid{grid-template-columns:1fr 1fr}.ps-field{color:var(--ps-secondary);gap:5px;font-size:12px;display:grid}.ps-field>span{color:var(--ps-text);font-weight:620}.ps-field small{color:var(--ps-tertiary);font-size:10px}.ps-form-grid .ps-form-error,.ps-form-grid .ps-form-actions{grid-column:1/-1}.ps-form-actions{justify-content:flex-end;gap:8px;padding-top:5px;display:flex}.ps-form-error{color:var(--ps-danger);background:var(--ps-danger-bg);border-radius:6px;margin:0;padding:8px 10px;font-size:12px}.ps-sr-only{clip:rect(0,0,0,0);white-space:nowrap;width:1px;height:1px;position:absolute;overflow:hidden}@keyframes ps-fade-in{0%{opacity:0}to{opacity:1}}@media(max-width:760px){.ps-page{padding:18px}.ps-page-header{flex-direction:column;align-items:stretch}.ps-summary{grid-template-columns:1fr}.ps-summary-item{border-right:0;border-bottom:1px solid var(--ps-border);min-height:68px}.ps-toolbar{flex-direction:column;align-items:stretch}.ps-search,.ps-toolbar>.ps-input{width:100%}.ps-detail-grid,.ps-form-grid{grid-template-columns:1fr}.ps-detail-grid div{border-right:0}.ps-drawer{width:100vw}.ps-grant-card{grid-template-columns:1fr}.ps-grant-card>.ps-button{grid-area:auto;justify-self:start}}@media(prefers-reduced-motion:reduce){.ps-overlay{animation:none}}", Pf = "praxis-secret-module-v0.2.0";
let Df = 0;
function cS(l, u, i) {
  if (!(l instanceof HTMLElement)) throw new TypeError("Praxis Secret mount container is invalid");
  if (yb(u), !u.hasCapability(hb[i])) throw new TypeError("Praxis Secret capability is missing");
  FT(), Df += 1;
  const o = mb.createRoot(l);
  o.render(/* @__PURE__ */ b.jsx(OT, { host: u, scope: i }));
  let s = !0;
  return { unmount() {
    var f;
    s && (s = !1, o.unmount(), Df -= 1, Df === 0 && ((f = document.querySelector(`style[data-praxis-module="${Pf}"]`)) == null || f.remove()));
  } };
}
function qT(l, u) {
  return cS(l, u, "own");
}
function YT(l, u) {
  return cS(l, u, "tenant");
}
function FT() {
  if (document.querySelector(`style[data-praxis-module="${Pf}"]`)) return;
  const l = document.createElement("style");
  l.dataset.praxisModule = Pf, l.textContent = $T, document.head.append(l);
}
var Vh;
(Vh = window.__PRAXIS_CONSOLE_SOURCE_MODULE_REGISTRY_V1__) == null || Vh.register({ moduleKey: "praxis-secret", ownerService: "praxis-secret", version: "0.2.0", exports: { mountPraxisSecretOwnModule: qT, mountPraxisSecretTenantModule: YT } });
export {
  qT as mountPraxisSecretOwnModule,
  YT as mountPraxisSecretTenantModule
};
