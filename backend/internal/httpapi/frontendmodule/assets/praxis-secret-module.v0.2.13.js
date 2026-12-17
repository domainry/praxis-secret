var MS = (n) => {
  throw TypeError(n);
};
var NS = (n, r, l) => r.has(n) || MS("Cannot " + l);
var wt = (n, r, l) => (NS(n, r, "read from private field"), l ? l.call(n) : r.get(n)), jS = (n, r, l) => r.has(n) ? MS("Cannot add the same private member more than once") : r instanceof WeakSet ? r.add(n) : r.set(n, l), Ld = (n, r, l, i) => (NS(n, r, "write to private field"), i ? i.call(n, l) : r.set(n, l), l);
function vR(n, r) {
  for (var l = 0; l < r.length; l++) {
    const i = r[l];
    if (typeof i != "string" && !Array.isArray(i)) {
      for (const u in i)
        if (u !== "default" && !(u in n)) {
          const c = Object.getOwnPropertyDescriptor(i, u);
          c && Object.defineProperty(n, u, c.get ? c : {
            enumerable: !0,
            get: () => i[u]
          });
        }
    }
  }
  return Object.freeze(Object.defineProperty(n, Symbol.toStringTag, { value: "Module" }));
}
function k0(n) {
  return n && n.__esModule && Object.prototype.hasOwnProperty.call(n, "default") ? n.default : n;
}
var Vd = { exports: {} }, ca = {};
/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var zS;
function hR() {
  if (zS) return ca;
  zS = 1;
  var n = Symbol.for("react.transitional.element"), r = Symbol.for("react.fragment");
  function l(i, u, c) {
    var d = null;
    if (c !== void 0 && (d = "" + c), u.key !== void 0 && (d = "" + u.key), "key" in u) {
      c = {};
      for (var p in u)
        p !== "key" && (c[p] = u[p]);
    } else c = u;
    return u = c.ref, {
      $$typeof: n,
      type: i,
      key: d,
      ref: u !== void 0 ? u : null,
      props: c
    };
  }
  return ca.Fragment = r, ca.jsx = l, ca.jsxs = l, ca;
}
var $S;
function yR() {
  return $S || ($S = 1, Vd.exports = hR()), Vd.exports;
}
var x = yR();
const SR = "praxis-secret", xR = {
  own: "secret.own.manage",
  tenant: "secret.tenant.manage"
};
function bR(n) {
  if (!n || typeof n.locale != "string" || typeof n.hasCapability != "function" || typeof n.request != "function")
    throw new TypeError("Praxis Secret host contract is invalid");
}
class Dn extends Error {
  constructor(r, l) {
    super(l), this.status = r, this.code = l, this.name = "ApiFailure";
  }
}
const PS = "/api/secret-management/v1", CR = /^[A-Za-z0-9][A-Za-z0-9_.:-]{0,190}$/, js = /^[A-Za-z0-9_-]{1,1024}$/;
async function K0(n, r, l, i, u = 20) {
  if (!$o(u) || u > 100) throw new Dn(400, "invalid_request");
  const c = new URLSearchParams({ limit: String(u) });
  if (l !== void 0) {
    if (!js.test(l)) throw new Dn(400, "invalid_request");
    c.set("cursor", l);
  }
  const d = await tg(n, `${rl(r)}?${c.toString()}`, { method: "GET", signal: i });
  return OR(await ng(d), r);
}
async function ER(n, r, l, i) {
  const u = await xa(n, rl(r), {
    name: l.name,
    kind: l.kind,
    secret_value: Q0(l.secretValue)
  }, i), c = ma(u.value, r);
  return c.version !== u.revision && vt(), c;
}
async function wR(n, r, l, i) {
  var d;
  ii(l.secretId);
  const u = await xa(n, `${rl(r)}/${encodeURIComponent(l.secretId)}/rotate`, {
    secret_value: Q0(l.secretValue),
    ...(d = l.renewManaged) != null && d.length ? { renew_managed: l.renewManaged } : {}
  }, i, l.expectedVersion), c = ma(u.value, r);
  return c.version !== u.revision && vt(), c;
}
async function _R(n, r, l, i) {
  ii(l.secretId);
  const u = await xa(n, `${rl(r)}/${encodeURIComponent(l.secretId)}/revoke`, {
    reason: l.reason
  }, i, l.expectedVersion), c = ma(u.value, r);
  return c.version !== u.revision && vt(), c;
}
async function X0(n, r, l, i, u) {
  ii(l);
  const c = new URLSearchParams({ limit: "50" });
  if (i !== void 0) {
    if (!js.test(i)) throw new Dn(400, "invalid_request");
    c.set("cursor", i);
  }
  const d = await tg(n, `${rl(r)}/${encodeURIComponent(l)}/use-grants?${c.toString()}`, { method: "GET", signal: u });
  return DR(await ng(d), l);
}
async function RR(n, r, l, i) {
  ii(l.secretId);
  const u = await xa(n, `${rl(r)}/${encodeURIComponent(l.secretId)}/use-grants`, {
    route_key: l.routeKey,
    route_revision: l.routeRevision,
    connection_key: l.connectionKey,
    connection_revision: l.connectionRevision,
    purpose: "native_model_provider",
    expires_in_seconds: l.expiresInSeconds
  }, i);
  MR(u.value, l.secretId) !== u.revision && vt();
}
async function TR(n, r, l, i) {
  ii(l.secretId), ii(l.grantId);
  const u = await xa(n, `${rl(r)}/${encodeURIComponent(l.secretId)}/use-grants/${encodeURIComponent(l.grantId)}/revoke`, {
    reason: l.reason
  }, i, l.expectedRevision), c = u.value;
  (!kn(c) || !Kn(c, ["grant_id", "secret_id", "revision", "status", "revoked_at"]) || c.grant_id !== l.grantId || c.secret_id !== l.secretId || !$o(c.revision) || c.revision !== u.revision || c.status !== "revoked" || !Mo(c.revoked_at)) && vt();
}
function rl(n) {
  return n === "own" ? `${PS}/user-secrets` : `${PS}/tenant-secrets`;
}
async function xa(n, r, l, i, u) {
  if (u !== void 0 && !$o(u)) throw new Dn(400, "invalid_request");
  const c = await tg(n, r, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "Idempotency-Key": crypto.randomUUID(),
      ...u === void 0 ? {} : { "If-Match": `"${u}"` }
    },
    body: JSON.stringify(l),
    signal: i
  });
  return { value: await ng(c), revision: NR(c) };
}
function tg(n, r, l) {
  return n.request({
    audience: SR,
    path: r,
    init: { ...l, headers: { Accept: "application/json", ...l.headers ?? {} } }
  });
}
function OR(n, r) {
  return (!kn(n) || !(Kn(n, ["items"]) || Kn(n, ["items", "next_cursor"])) || !Array.isArray(n.items) || n.items.length > 100 || "next_cursor" in n && (typeof n.next_cursor != "string" || !js.test(n.next_cursor))) && vt(), {
    items: n.items.map((l) => {
      if (!kn(l) || !("impact" in l)) return ma(l, r);
      const { impact: i, ...u } = l;
      (!kn(i) || !Kn(i, ["count", "expiring", "failed", "stale", "examples", ..."next_expiry" in i ? ["next_expiry"] : []]) || !$o(i.count) || ![i.expiring, i.failed, i.stale].every((d) => typeof d == "number" && Number.isSafeInteger(d) && d >= 0 && d <= Number(i.count)) || "next_expiry" in i && !Mo(i.next_expiry) || !Array.isArray(i.examples) || i.examples.length > 3) && vt();
      const c = i.examples.map((d) => ((!kn(d) || !Kn(d, ["purpose", "connection", "route"]) || !Zn(d.purpose) || !Zn(d.connection) || !Zn(d.route)) && vt(), { purpose: d.purpose, connection: d.connection, route: d.route }));
      return { ...ma(u, r), impact: { count: i.count, expiring: Number(i.expiring), failed: Number(i.failed), stale: Number(i.stale), nextExpiry: i.next_expiry, examples: c } };
    }),
    ...typeof n.next_cursor == "string" ? { nextCursor: n.next_cursor } : {}
  };
}
function ma(n, r) {
  const l = r === "own" ? "user" : "tenant";
  return (!kn(n) || !Kn(n, ["secret_id", "owner_type", "name", "kind", "status", "version", "created_at", "updated_at", "last_rotated_at"]) || !Zn(n.secret_id) || n.owner_type !== l || !yp(n.name, 160) || !Zn(n.kind) || n.status !== "active" && n.status !== "revoked" || !$o(n.version) || !Mo(n.created_at) || !Mo(n.updated_at) || !Mo(n.last_rotated_at)) && vt(), {
    secretId: n.secret_id,
    ownerType: l,
    name: n.name,
    kind: n.kind,
    status: n.status,
    version: n.version,
    createdAt: n.created_at,
    updatedAt: n.updated_at,
    lastRotatedAt: n.last_rotated_at
  };
}
function DR(n, r) {
  return (!kn(n) || !(Kn(n, ["items"]) || Kn(n, ["items", "next_cursor"])) || !Array.isArray(n.items) || n.items.length > 50 || "next_cursor" in n && (typeof n.next_cursor != "string" || !js.test(n.next_cursor))) && vt(), {
    items: n.items.map((l) => AR(l, r)),
    ...typeof n.next_cursor == "string" ? { nextCursor: n.next_cursor } : {}
  };
}
function AR(n, r) {
  kn(n) || vt();
  const l = [..."renewal_failed" in n ? ["renewal_failed"] : [], ..."auto_renew" in n ? ["auto_renew"] : [], "grant_id", "revision", "secret_id", "secret_version", "route_key", "route_revision", "connection_key", "connection_revision", "purpose", "status", "issued_at", "expires_at", ...n.status === "revoked" ? ["revoked_at"] : []];
  return ("renewal_failed" in n && typeof n.renewal_failed != "boolean" || "auto_renew" in n && typeof n.auto_renew != "boolean" || !Kn(n, l) || !Zn(n.grant_id) || !$o(n.revision) || n.secret_id !== r || !$o(n.secret_version) || ![n.route_key, n.route_revision, n.connection_key, n.connection_revision, n.purpose].every(Zn) || !["pending_activation", "active", "expired", "revoked"].includes(String(n.status)) || !Mo(n.issued_at) || !Mo(n.expires_at) || n.status === "revoked" && !Mo(n.revoked_at)) && vt(), {
    autoRenew: n.auto_renew === !0,
    renewalFailed: n.renewal_failed === !0,
    grantId: n.grant_id,
    revision: n.revision,
    secretId: r,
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
function MR(n, r) {
  return (!kn(n) || !Kn(n, ["grant_id", "revision", "secret_id", "route_key", "route_revision", "connection_key", "connection_revision", "purpose", "status", "expires_at"]) || !Zn(n.grant_id) || !$o(n.revision) || n.secret_id !== r || ![n.route_key, n.route_revision, n.connection_key, n.connection_revision, n.purpose].every(Zn) || n.status !== "pending_activation" || !Mo(n.expires_at)) && vt(), n.revision;
}
function NR(n) {
  const r = n.headers.get("ETag");
  (r === null || !/^"[1-9][0-9]*"$/.test(r)) && vt();
  const l = r.slice(1, -1), i = Number(l);
  return (!$o(i) || String(i) !== l) && vt(), i;
}
async function ng(n) {
  var i, u;
  if (!n.ok) throw await jR(n);
  ((u = (i = n.headers.get("Content-Type")) == null ? void 0 : i.split(";", 1)[0]) == null ? void 0 : u.trim().toLowerCase()) !== "application/json" && vt();
  const l = await Z0(n, 512 * 1024);
  try {
    return JSON.parse(l);
  } catch {
    vt();
  }
}
async function jR(n) {
  let r = "request_failed";
  try {
    const l = await Z0(n, 8192), i = JSON.parse(l);
    kn(i) && (yp(i.error, 128) || yp(i.code, 128)) && (r = String(i.error ?? i.code));
  } catch {
  }
  return new Dn(n.status, r);
}
async function Z0(n, r) {
  const l = Number(n.headers.get("Content-Length"));
  if (Number.isFinite(l) && l > r) throw new Dn(502, "response_too_large");
  if (!n.body) return "";
  const i = n.body.getReader(), u = new TextDecoder();
  let c = 0, d = "";
  for (; ; ) {
    const { done: p, value: m } = await i.read();
    if (p) break;
    if (c += m.byteLength, c > r)
      throw await i.cancel(), new Dn(502, "response_too_large");
    d += u.decode(m, { stream: !0 });
  }
  return d + u.decode();
}
function Q0(n) {
  const r = new TextEncoder().encode(n);
  let l = "";
  for (let i = 0; i < r.length; i += 32768)
    l += String.fromCharCode(...r.subarray(i, i + 32768));
  return btoa(l);
}
function ii(n) {
  if (!Zn(n)) throw new Dn(400, "invalid_request");
}
function Zn(n) {
  return typeof n == "string" && CR.test(n);
}
function yp(n, r) {
  return typeof n == "string" && n.length > 0 && n.length <= r && !/[\u0000\r\n<>]/.test(n);
}
function Mo(n) {
  return typeof n == "string" && Number.isFinite(Date.parse(n));
}
function $o(n) {
  return typeof n == "number" && Number.isSafeInteger(n) && n > 0;
}
function kn(n) {
  return typeof n == "object" && n !== null && !Array.isArray(n);
}
function Kn(n, r) {
  const l = Object.keys(n).sort();
  return l.length === r.length && l.every((i, u) => i === [...r].sort()[u]);
}
function vt() {
  throw new Dn(502, "invalid_response");
}
async function Sp(n, r, l, i) {
  const u = [], c = /* @__PURE__ */ new Set();
  let d;
  do {
    i.throwIfAborted();
    const p = await X0(n, r, l, d, i);
    u.push(...p.items), d = p.nextCursor, d && c.has(d) && vt(), d && c.add(d);
  } while (d);
  return { items: u };
}
async function LS(n, r) {
  const l = [], i = /* @__PURE__ */ new Set();
  let u;
  do {
    r.throwIfAborted();
    const c = await n(u);
    if (l.push(...c.items), u = c.nextCursor, u && i.has(u)) throw new Error("invalid_cursor");
    u && i.add(u);
  } while (u);
  return l;
}
async function zR(n, r, l, i) {
  if (r === "modelSecrets" || r === "gitSecrets")
    return (await LS((c) => K0(n, "tenant", c, l), l)).filter((c) => c.status === "active").map((c) => ({ value: c.secretId, label: c.name, detail: new Date(c.lastRotatedAt).toLocaleString(n.locale) }));
  if ((r === "modelGrants" || r === "gitGrants") && i) {
    const u = r === "modelGrants" ? "native_model_provider" : "git_discovery";
    return (await LS((d) => X0(n, "tenant", i, d, l), l)).filter((d) => d.purpose === u && (d.status === "active" || d.status === "pending_activation" || d.status === "expired" && d.autoRenew) && (d.autoRenew || Date.parse(d.expiresAt) > Date.now())).map((d) => ({
      value: d.grantId,
      label: d.connectionKey,
      detail: d.routeKey + " · " + new Date(d.expiresAt).toLocaleString(n.locale),
      meta: { connectionKey: d.connectionKey, connectionRevision: d.connectionRevision }
    }));
  }
  return [];
}
var Hd = { exports: {} }, fa = {}, Ud = { exports: {} }, Id = {};
/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var VS;
function $R() {
  return VS || (VS = 1, (function(n) {
    function r(F, Q) {
      var Z = F.length;
      F.push(Q);
      e: for (; 0 < Z; ) {
        var ue = Z - 1 >>> 1, ee = F[ue];
        if (0 < u(ee, Q))
          F[ue] = Q, F[Z] = ee, Z = ue;
        else break e;
      }
    }
    function l(F) {
      return F.length === 0 ? null : F[0];
    }
    function i(F) {
      if (F.length === 0) return null;
      var Q = F[0], Z = F.pop();
      if (Z !== Q) {
        F[0] = Z;
        e: for (var ue = 0, ee = F.length, xe = ee >>> 1; ue < xe; ) {
          var J = 2 * (ue + 1) - 1, pe = F[J], D = J + 1, q = F[D];
          if (0 > u(pe, Z))
            D < ee && 0 > u(q, pe) ? (F[ue] = q, F[D] = Z, ue = D) : (F[ue] = pe, F[J] = Z, ue = J);
          else if (D < ee && 0 > u(q, Z))
            F[ue] = q, F[D] = Z, ue = D;
          else break e;
        }
      }
      return Q;
    }
    function u(F, Q) {
      var Z = F.sortIndex - Q.sortIndex;
      return Z !== 0 ? Z : F.id - Q.id;
    }
    if (n.unstable_now = void 0, typeof performance == "object" && typeof performance.now == "function") {
      var c = performance;
      n.unstable_now = function() {
        return c.now();
      };
    } else {
      var d = Date, p = d.now();
      n.unstable_now = function() {
        return d.now() - p;
      };
    }
    var m = [], y = [], b = 1, h = null, S = 3, C = !1, w = !1, E = !1, R = !1, T = typeof setTimeout == "function" ? setTimeout : null, A = typeof clearTimeout == "function" ? clearTimeout : null, j = typeof setImmediate < "u" ? setImmediate : null;
    function N(F) {
      for (var Q = l(y); Q !== null; ) {
        if (Q.callback === null) i(y);
        else if (Q.startTime <= F)
          i(y), Q.sortIndex = Q.expirationTime, r(m, Q);
        else break;
        Q = l(y);
      }
    }
    function z(F) {
      if (E = !1, N(F), !w)
        if (l(m) !== null)
          w = !0, $ || ($ = !0, ae());
        else {
          var Q = l(y);
          Q !== null && de(z, Q.startTime - F);
        }
    }
    var $ = !1, H = -1, G = 5, X = -1;
    function te() {
      return R ? !0 : !(n.unstable_now() - X < G);
    }
    function ie() {
      if (R = !1, $) {
        var F = n.unstable_now();
        X = F;
        var Q = !0;
        try {
          e: {
            w = !1, E && (E = !1, A(H), H = -1), C = !0;
            var Z = S;
            try {
              t: {
                for (N(F), h = l(m); h !== null && !(h.expirationTime > F && te()); ) {
                  var ue = h.callback;
                  if (typeof ue == "function") {
                    h.callback = null, S = h.priorityLevel;
                    var ee = ue(
                      h.expirationTime <= F
                    );
                    if (F = n.unstable_now(), typeof ee == "function") {
                      h.callback = ee, N(F), Q = !0;
                      break t;
                    }
                    h === l(m) && i(m), N(F);
                  } else i(m);
                  h = l(m);
                }
                if (h !== null) Q = !0;
                else {
                  var xe = l(y);
                  xe !== null && de(
                    z,
                    xe.startTime - F
                  ), Q = !1;
                }
              }
              break e;
            } finally {
              h = null, S = Z, C = !1;
            }
            Q = void 0;
          }
        } finally {
          Q ? ae() : $ = !1;
        }
      }
    }
    var ae;
    if (typeof j == "function")
      ae = function() {
        j(ie);
      };
    else if (typeof MessageChannel < "u") {
      var W = new MessageChannel(), se = W.port2;
      W.port1.onmessage = ie, ae = function() {
        se.postMessage(null);
      };
    } else
      ae = function() {
        T(ie, 0);
      };
    function de(F, Q) {
      H = T(function() {
        F(n.unstable_now());
      }, Q);
    }
    n.unstable_IdlePriority = 5, n.unstable_ImmediatePriority = 1, n.unstable_LowPriority = 4, n.unstable_NormalPriority = 3, n.unstable_Profiling = null, n.unstable_UserBlockingPriority = 2, n.unstable_cancelCallback = function(F) {
      F.callback = null;
    }, n.unstable_forceFrameRate = function(F) {
      0 > F || 125 < F ? console.error(
        "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
      ) : G = 0 < F ? Math.floor(1e3 / F) : 5;
    }, n.unstable_getCurrentPriorityLevel = function() {
      return S;
    }, n.unstable_next = function(F) {
      switch (S) {
        case 1:
        case 2:
        case 3:
          var Q = 3;
          break;
        default:
          Q = S;
      }
      var Z = S;
      S = Q;
      try {
        return F();
      } finally {
        S = Z;
      }
    }, n.unstable_requestPaint = function() {
      R = !0;
    }, n.unstable_runWithPriority = function(F, Q) {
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
      var Z = S;
      S = F;
      try {
        return Q();
      } finally {
        S = Z;
      }
    }, n.unstable_scheduleCallback = function(F, Q, Z) {
      var ue = n.unstable_now();
      switch (typeof Z == "object" && Z !== null ? (Z = Z.delay, Z = typeof Z == "number" && 0 < Z ? ue + Z : ue) : Z = ue, F) {
        case 1:
          var ee = -1;
          break;
        case 2:
          ee = 250;
          break;
        case 5:
          ee = 1073741823;
          break;
        case 4:
          ee = 1e4;
          break;
        default:
          ee = 5e3;
      }
      return ee = Z + ee, F = {
        id: b++,
        callback: Q,
        priorityLevel: F,
        startTime: Z,
        expirationTime: ee,
        sortIndex: -1
      }, Z > ue ? (F.sortIndex = Z, r(y, F), l(m) === null && F === l(y) && (E ? (A(H), H = -1) : E = !0, de(z, Z - ue))) : (F.sortIndex = ee, r(m, F), w || C || (w = !0, $ || ($ = !0, ae()))), F;
    }, n.unstable_shouldYield = te, n.unstable_wrapCallback = function(F) {
      var Q = S;
      return function() {
        var Z = S;
        S = Q;
        try {
          return F.apply(this, arguments);
        } finally {
          S = Z;
        }
      };
    };
  })(Id)), Id;
}
var HS;
function PR() {
  return HS || (HS = 1, Ud.exports = $R()), Ud.exports;
}
var Bd = { exports: {} }, we = {};
/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var US;
function LR() {
  if (US) return we;
  US = 1;
  var n = Symbol.for("react.transitional.element"), r = Symbol.for("react.portal"), l = Symbol.for("react.fragment"), i = Symbol.for("react.strict_mode"), u = Symbol.for("react.profiler"), c = Symbol.for("react.consumer"), d = Symbol.for("react.context"), p = Symbol.for("react.forward_ref"), m = Symbol.for("react.suspense"), y = Symbol.for("react.memo"), b = Symbol.for("react.lazy"), h = Symbol.for("react.activity"), S = Symbol.for("react.view_transition"), C = Symbol.iterator;
  function w(D) {
    return D === null || typeof D != "object" ? null : (D = C && D[C] || D["@@iterator"], typeof D == "function" ? D : null);
  }
  var E = {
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
  function A(D, q, k) {
    this.props = D, this.context = q, this.refs = T, this.updater = k || E;
  }
  A.prototype.isReactComponent = {}, A.prototype.setState = function(D, q) {
    if (typeof D != "object" && typeof D != "function" && D != null)
      throw Error(
        "takes an object of state variables to update or a function which returns an object of state variables."
      );
    this.updater.enqueueSetState(this, D, q, "setState");
  }, A.prototype.forceUpdate = function(D) {
    this.updater.enqueueForceUpdate(this, D, "forceUpdate");
  };
  function j() {
  }
  j.prototype = A.prototype;
  function N(D, q, k) {
    this.props = D, this.context = q, this.refs = T, this.updater = k || E;
  }
  var z = N.prototype = new j();
  z.constructor = N, R(z, A.prototype), z.isPureReactComponent = !0;
  var $ = Array.isArray;
  function H() {
  }
  var G = { H: null, A: null, T: null, S: null }, X = Object.prototype.hasOwnProperty;
  function te(D, q, k) {
    var oe = k.ref;
    return {
      $$typeof: n,
      type: D,
      key: q,
      ref: oe !== void 0 ? oe : null,
      props: k
    };
  }
  function ie(D, q) {
    return te(D.type, q, D.props);
  }
  function ae(D) {
    return typeof D == "object" && D !== null && D.$$typeof === n;
  }
  function W(D) {
    var q = { "=": "=0", ":": "=2" };
    return "$" + D.replace(/[=:]/g, function(k) {
      return q[k];
    });
  }
  var se = /\/+/g;
  function de(D, q) {
    return typeof D == "object" && D !== null && D.key != null ? W("" + D.key) : q.toString(36);
  }
  function F(D) {
    switch (D.status) {
      case "fulfilled":
        return D.value;
      case "rejected":
        throw D.reason;
      default:
        switch (typeof D.status == "string" ? D.then(H, H) : (D.status = "pending", D.then(
          function(q) {
            D.status === "pending" && (D.status = "fulfilled", D.value = q);
          },
          function(q) {
            D.status === "pending" && (D.status = "rejected", D.reason = q);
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
  function Q(D, q, k, oe, ve) {
    var he = typeof D;
    (he === "undefined" || he === "boolean") && (D = null);
    var ne = !1;
    if (D === null) ne = !0;
    else
      switch (he) {
        case "bigint":
        case "string":
        case "number":
          ne = !0;
          break;
        case "object":
          switch (D.$$typeof) {
            case n:
            case r:
              ne = !0;
              break;
            case b:
              return ne = D._init, Q(
                ne(D._payload),
                q,
                k,
                oe,
                ve
              );
          }
      }
    if (ne)
      return ve = ve(D), ne = oe === "" ? "." + de(D, 0) : oe, $(ve) ? (k = "", ne != null && (k = ne.replace(se, "$&/") + "/"), Q(ve, q, k, "", function(ye) {
        return ye;
      })) : ve != null && (ae(ve) && (ve = ie(
        ve,
        k + (ve.key == null || D && D.key === ve.key ? "" : ("" + ve.key).replace(
          se,
          "$&/"
        ) + "/") + ne
      )), q.push(ve)), 1;
    ne = 0;
    var re = oe === "" ? "." : oe + ":";
    if ($(D))
      for (var ce = 0; ce < D.length; ce++)
        oe = D[ce], he = re + de(oe, ce), ne += Q(
          oe,
          q,
          k,
          he,
          ve
        );
    else if (ce = w(D), typeof ce == "function")
      for (D = ce.call(D), ce = 0; !(oe = D.next()).done; )
        oe = oe.value, he = re + de(oe, ce++), ne += Q(
          oe,
          q,
          k,
          he,
          ve
        );
    else if (he === "object") {
      if (typeof D.then == "function")
        return Q(
          F(D),
          q,
          k,
          oe,
          ve
        );
      throw q = String(D), Error(
        "Objects are not valid as a React child (found: " + (q === "[object Object]" ? "object with keys {" + Object.keys(D).join(", ") + "}" : q) + "). If you meant to render a collection of children, use an array instead."
      );
    }
    return ne;
  }
  function Z(D, q, k) {
    if (D == null) return D;
    var oe = [], ve = 0;
    return Q(D, oe, "", "", function(he) {
      return q.call(k, he, ve++);
    }), oe;
  }
  function ue(D) {
    if (D._status === -1) {
      var q = D._result, k = q();
      k.then(
        function(oe) {
          (D._status === 0 || D._status === -1) && (D._status = 1, D._result = oe, k.status === void 0 && (k.status = "fulfilled", k.value = oe));
        },
        function(oe) {
          (D._status === 0 || D._status === -1) && (D._status = 2, D._result = oe, k.status === void 0 && (k.status = "rejected", k.reason = oe));
        }
      ), D._status === -1 && (D._status = 0, D._result = k);
    }
    if (D._status === 1) return D._result.default;
    throw D._result;
  }
  var ee = typeof reportError == "function" ? reportError : function(D) {
    if (typeof window == "object" && typeof window.ErrorEvent == "function") {
      var q = new window.ErrorEvent("error", {
        bubbles: !0,
        cancelable: !0,
        message: typeof D == "object" && D !== null && typeof D.message == "string" ? String(D.message) : String(D),
        error: D
      });
      if (!window.dispatchEvent(q)) return;
    } else if (typeof process == "object" && typeof process.emit == "function") {
      process.emit("uncaughtException", D);
      return;
    }
    console.error(D);
  };
  function xe(D) {
    var q = G.T, k = {};
    k.types = q !== null ? q.types : null, G.T = k;
    try {
      var oe = D(), ve = G.S;
      ve !== null && ve(k, oe), typeof oe == "object" && oe !== null && typeof oe.then == "function" && oe.then(H, ee);
    } catch (he) {
      ee(he);
    } finally {
      q !== null && k.types !== null && (q.types = k.types), G.T = q;
    }
  }
  function J(D) {
    var q = G.T;
    if (q !== null) {
      var k = q.types;
      k === null ? q.types = [D] : k.indexOf(D) === -1 && k.push(D);
    } else xe(J.bind(null, D));
  }
  var pe = {
    map: Z,
    forEach: function(D, q, k) {
      Z(
        D,
        function() {
          q.apply(this, arguments);
        },
        k
      );
    },
    count: function(D) {
      var q = 0;
      return Z(D, function() {
        q++;
      }), q;
    },
    toArray: function(D) {
      return Z(D, function(q) {
        return q;
      }) || [];
    },
    only: function(D) {
      if (!ae(D))
        throw Error(
          "React.Children.only expected to receive a single React element child."
        );
      return D;
    }
  };
  return we.Activity = h, we.Children = pe, we.Component = A, we.Fragment = l, we.Profiler = u, we.PureComponent = N, we.StrictMode = i, we.Suspense = m, we.ViewTransition = S, we.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = G, we.__COMPILER_RUNTIME = {
    __proto__: null,
    c: function(D) {
      return G.H.useMemoCache(D);
    }
  }, we.addTransitionType = J, we.cache = function(D) {
    return function() {
      return D.apply(null, arguments);
    };
  }, we.cacheSignal = function() {
    return null;
  }, we.cloneElement = function(D, q, k) {
    if (D == null)
      throw Error(
        "The argument must be a React element, but you passed " + D + "."
      );
    var oe = R({}, D.props), ve = D.key;
    if (q != null)
      for (he in q.key !== void 0 && (ve = "" + q.key), q)
        !X.call(q, he) || he === "key" || he === "__self" || he === "__source" || he === "ref" && q.ref === void 0 || (oe[he] = q[he]);
    var he = arguments.length - 2;
    if (he === 1) oe.children = k;
    else if (1 < he) {
      for (var ne = Array(he), re = 0; re < he; re++)
        ne[re] = arguments[re + 2];
      oe.children = ne;
    }
    return te(D.type, ve, oe);
  }, we.createContext = function(D) {
    return D = {
      $$typeof: d,
      _currentValue: D,
      _currentValue2: D,
      _threadCount: 0,
      Provider: null,
      Consumer: null
    }, D.Provider = D, D.Consumer = {
      $$typeof: c,
      _context: D
    }, D;
  }, we.createElement = function(D, q, k) {
    var oe, ve = {}, he = null;
    if (q != null)
      for (oe in q.key !== void 0 && (he = "" + q.key), q)
        X.call(q, oe) && oe !== "key" && oe !== "__self" && oe !== "__source" && (ve[oe] = q[oe]);
    var ne = arguments.length - 2;
    if (ne === 1) ve.children = k;
    else if (1 < ne) {
      for (var re = Array(ne), ce = 0; ce < ne; ce++)
        re[ce] = arguments[ce + 2];
      ve.children = re;
    }
    if (D && D.defaultProps)
      for (oe in ne = D.defaultProps, ne)
        ve[oe] === void 0 && (ve[oe] = ne[oe]);
    return te(D, he, ve);
  }, we.createRef = function() {
    return { current: null };
  }, we.forwardRef = function(D) {
    return { $$typeof: p, render: D };
  }, we.isValidElement = ae, we.lazy = function(D) {
    return {
      $$typeof: b,
      _payload: { _status: -1, _result: D },
      _init: ue
    };
  }, we.memo = function(D, q) {
    return {
      $$typeof: y,
      type: D,
      compare: q === void 0 ? null : q
    };
  }, we.startTransition = xe, we.unstable_useCacheRefresh = function() {
    return G.H.useCacheRefresh();
  }, we.use = function(D) {
    return G.H.use(D);
  }, we.useActionState = function(D, q, k) {
    return G.H.useActionState(D, q, k);
  }, we.useCallback = function(D, q) {
    return G.H.useCallback(D, q);
  }, we.useContext = function(D) {
    return G.H.useContext(D);
  }, we.useDebugValue = function() {
  }, we.useDeferredValue = function(D, q) {
    return G.H.useDeferredValue(D, q);
  }, we.useEffect = function(D, q) {
    return G.H.useEffect(D, q);
  }, we.useEffectEvent = function(D) {
    return G.H.useEffectEvent(D);
  }, we.useId = function() {
    return G.H.useId();
  }, we.useImperativeHandle = function(D, q, k) {
    return G.H.useImperativeHandle(D, q, k);
  }, we.useInsertionEffect = function(D, q) {
    return G.H.useInsertionEffect(D, q);
  }, we.useLayoutEffect = function(D, q) {
    return G.H.useLayoutEffect(D, q);
  }, we.useMemo = function(D, q) {
    return G.H.useMemo(D, q);
  }, we.useOptimistic = function(D, q) {
    return G.H.useOptimistic(D, q);
  }, we.useReducer = function(D, q, k) {
    return G.H.useReducer(D, q, k);
  }, we.useRef = function(D) {
    return G.H.useRef(D);
  }, we.useState = function(D) {
    return G.H.useState(D);
  }, we.useSyncExternalStore = function(D, q, k) {
    return G.H.useSyncExternalStore(
      D,
      q,
      k
    );
  }, we.useTransition = function() {
    return G.H.useTransition();
  }, we.version = "19.3.1", we;
}
var IS;
function og() {
  return IS || (IS = 1, Bd.exports = LR()), Bd.exports;
}
var Gd = { exports: {} }, _t = {};
/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */
var BS;
function VR() {
  if (BS) return _t;
  BS = 1;
  var n = og();
  function r(b) {
    var h = "https://react.dev/errors/" + b;
    if (1 < arguments.length) {
      h += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var S = 2; S < arguments.length; S++)
        h += "&args[]=" + encodeURIComponent(arguments[S]);
    }
    return "Minified React error #" + b + "; visit " + h + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function l() {
  }
  var i = {
    d: {
      f: l,
      r: function() {
        throw Error(r(522));
      },
      D: l,
      C: l,
      L: l,
      m: l,
      X: l,
      S: l,
      M: l
    },
    p: 0,
    findDOMNode: null
  }, u = Symbol.for("react.portal"), c = Symbol.for("react.recoverable"), d = Symbol.for("react.optimistic_key");
  function p(b, h, S) {
    var C = 3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: u,
      key: C == null ? null : C === d ? d : "" + C,
      children: b,
      containerInfo: h,
      implementation: S
    };
  }
  var m = n.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;
  function y(b, h) {
    if (b === "font") return "";
    if (typeof h == "string")
      return h === "use-credentials" ? h : "";
  }
  return _t.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE = i, _t.browser = function(b) {
    return { $$typeof: c, _reason: b };
  }, _t.createPortal = function(b, h) {
    var S = 2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
    if (!h || h.nodeType !== 1 && h.nodeType !== 9 && h.nodeType !== 11)
      throw Error(r(299));
    return p(b, h, null, S);
  }, _t.flushSync = function(b) {
    var h = m.T, S = i.p;
    try {
      if (m.T = null, i.p = 2, b) return b();
    } finally {
      m.T = h, i.p = S, i.d.f();
    }
  }, _t.preconnect = function(b, h) {
    typeof b == "string" && (h ? (h = h.crossOrigin, h = typeof h == "string" ? h === "use-credentials" ? h : "" : void 0) : h = null, i.d.C(b, h));
  }, _t.prefetchDNS = function(b) {
    typeof b == "string" && i.d.D(b);
  }, _t.preinit = function(b, h) {
    if (typeof b == "string" && h && typeof h.as == "string") {
      var S = h.as, C = y(S, h.crossOrigin), w = typeof h.integrity == "string" ? h.integrity : void 0, E = typeof h.fetchPriority == "string" ? h.fetchPriority : void 0;
      S === "style" ? i.d.S(
        b,
        typeof h.precedence == "string" ? h.precedence : void 0,
        {
          crossOrigin: C,
          integrity: w,
          fetchPriority: E
        }
      ) : S === "script" && i.d.X(b, {
        crossOrigin: C,
        integrity: w,
        fetchPriority: E,
        nonce: typeof h.nonce == "string" ? h.nonce : void 0
      });
    }
  }, _t.preinitModule = function(b, h) {
    if (typeof b == "string")
      if (typeof h == "object" && h !== null) {
        if (h.as == null || h.as === "script") {
          var S = y(
            h.as,
            h.crossOrigin
          );
          i.d.M(b, {
            crossOrigin: S,
            integrity: typeof h.integrity == "string" ? h.integrity : void 0,
            nonce: typeof h.nonce == "string" ? h.nonce : void 0,
            fetchPriority: typeof h.fetchPriority == "string" ? h.fetchPriority : void 0
          });
        }
      } else h == null && i.d.M(b);
  }, _t.preload = function(b, h) {
    if (typeof b == "string" && typeof h == "object" && h !== null && typeof h.as == "string") {
      var S = h.as, C = y(S, h.crossOrigin);
      i.d.L(b, S, {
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
  }, _t.preloadModule = function(b, h) {
    if (typeof b == "string")
      if (h) {
        var S = y(h.as, h.crossOrigin);
        i.d.m(b, {
          as: typeof h.as == "string" && h.as !== "script" ? h.as : void 0,
          crossOrigin: S,
          integrity: typeof h.integrity == "string" ? h.integrity : void 0,
          nonce: typeof h.nonce == "string" ? h.nonce : void 0,
          fetchPriority: typeof h.fetchPriority == "string" ? h.fetchPriority : void 0
        });
      } else i.d.m(b);
  }, _t.requestFormReset = function(b) {
    i.d.r(b);
  }, _t.unstable_batchedUpdates = function(b, h) {
    return b(h);
  }, _t.useFormState = function(b, h, S) {
    return m.H.useFormState(b, h, S);
  }, _t.useFormStatus = function() {
    return m.H.useHostTransitionStatus();
  }, _t.version = "19.3.1", _t;
}
var GS;
function J0() {
  if (GS) return Gd.exports;
  GS = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (r) {
        console.error(r);
      }
  }
  return n(), Gd.exports = VR(), Gd.exports;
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
var FS;
function HR() {
  if (FS) return fa;
  FS = 1;
  var n = PR(), r = og(), l = J0();
  function i(e) {
    var t = "https://react.dev/errors/" + e;
    if (1 < arguments.length) {
      t += "?args[]=" + encodeURIComponent(arguments[1]);
      for (var o = 2; o < arguments.length; o++)
        t += "&args[]=" + encodeURIComponent(arguments[o]);
    }
    return "Minified React error #" + e + "; visit " + t + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
  }
  function u(e) {
    return !(!e || e.nodeType !== 1 && e.nodeType !== 9 && e.nodeType !== 11);
  }
  function c(e) {
    for (var t = e, o = t; o && !o.alternate; )
      t = o, (t.flags & 4098) !== 0 && (e = t.return), o = t.return;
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
    if (c(e) !== e)
      throw Error(i(188));
  }
  function y(e) {
    var t = e.alternate;
    if (!t) {
      if (t = c(e), t === null) throw Error(i(188));
      return t !== e ? null : e;
    }
    for (var o = e, a = t; ; ) {
      var s = o.return;
      if (s === null) break;
      var f = s.alternate;
      if (f === null) {
        if (a = s.return, a !== null) {
          o = a;
          continue;
        }
        break;
      }
      if (s.child === f.child) {
        for (f = s.child; f; ) {
          if (f === o) return m(s), e;
          if (f === a) return m(s), t;
          f = f.sibling;
        }
        throw Error(i(188));
      }
      if (o.return !== a.return) o = s, a = f;
      else {
        for (var v = !1, _ = s.child; _; ) {
          if (_ === o) {
            v = !0, o = s, a = f;
            break;
          }
          if (_ === a) {
            v = !0, a = s, o = f;
            break;
          }
          _ = _.sibling;
        }
        if (!v) {
          for (_ = f.child; _; ) {
            if (_ === o) {
              v = !0, o = f, a = s;
              break;
            }
            if (_ === a) {
              v = !0, a = f, o = s;
              break;
            }
            _ = _.sibling;
          }
          if (!v) throw Error(i(189));
        }
      }
      if (o.alternate !== a) throw Error(i(190));
    }
    if (o.tag !== 3) throw Error(i(188));
    return o.stateNode.current === o ? e : t;
  }
  function b(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e;
    for (e = e.child; e !== null; ) {
      if (t = b(e), t !== null) return t;
      e = e.sibling;
    }
    return null;
  }
  function h(e, t, o, a, s, f) {
    for (; e !== null; ) {
      if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && o(e, a, s, f) || (e.tag !== 22 || e.memoizedState === null) && (t || e.tag !== 5 && e.tag !== 27) && h(
        e.child,
        t,
        o,
        a,
        s,
        f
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
    var t = [null, null], o = S(e);
    return o === null || E(
      t,
      e,
      o.child,
      { foundSelf: !1 }
    ), t;
  }
  function E(e, t, o, a) {
    for (; o !== null; ) {
      if (o === t) a.foundSelf = !0;
      else if (o.tag === 5 || o.tag === 27 || o.tag === 6) {
        if (a.foundSelf) return e[1] = o, !0;
        e[0] = o;
      } else if ((o.tag !== 22 || o.memoizedState === null) && E(
        e,
        t,
        o.child,
        a
      ))
        return !0;
      o = o.sibling;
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
        throw Error(i(559));
    }
  }
  var T = null, A = null;
  function j(e, t, o) {
    return e === o ? !0 : e === t ? (T = e, !0) : !1;
  }
  function N(e, t, o) {
    return e === o ? (A = e, !1) : e === t ? (A !== null && (T = e), !0) : !1;
  }
  function z(e) {
    if (e === null) return null;
    do
      e = e === null ? null : e.return;
    while (e && e.tag !== 5 && e.tag !== 27 && e.tag !== 3);
    return e || null;
  }
  function $(e, t, o) {
    for (var a = 0, s = e; s; s = o(s)) a++;
    s = 0;
    for (var f = t; f; f = o(f)) s++;
    for (; 0 < a - s; ) e = o(e), a--;
    for (; 0 < s - a; ) t = o(t), s--;
    for (; a--; ) {
      if (e === t || t !== null && e === t.alternate)
        return e;
      e = o(e), t = o(t);
    }
    return null;
  }
  var H = Object.assign, G = Symbol.for("react.element"), X = Symbol.for("react.transitional.element"), te = Symbol.for("react.portal"), ie = Symbol.for("react.fragment"), ae = Symbol.for("react.strict_mode"), W = Symbol.for("react.profiler"), se = Symbol.for("react.consumer"), de = Symbol.for("react.context"), F = Symbol.for("react.forward_ref"), Q = Symbol.for("react.suspense"), Z = Symbol.for("react.suspense_list"), ue = Symbol.for("react.memo"), ee = Symbol.for("react.lazy"), xe = Symbol.for("react.activity"), J = Symbol.for("react.legacy_hidden"), pe = Symbol.for("react.memo_cache_sentinel"), D = Symbol.for("react.view_transition"), q = Symbol.for("react.recoverable"), k = Symbol.iterator;
  function oe(e) {
    return e === null || typeof e != "object" ? null : (e = k && e[k] || e["@@iterator"], typeof e == "function" ? e : null);
  }
  var ve = Symbol.for("react.client.reference");
  function he(e) {
    if (e == null) return null;
    if (typeof e == "function")
      return e.$$typeof === ve ? null : e.displayName || e.name || null;
    if (typeof e == "string") return e;
    switch (e) {
      case ie:
        return "Fragment";
      case W:
        return "Profiler";
      case ae:
        return "StrictMode";
      case Q:
        return "Suspense";
      case Z:
        return "SuspenseList";
      case xe:
        return "Activity";
      case D:
        return "ViewTransition";
    }
    if (typeof e == "object")
      switch (e.$$typeof) {
        case te:
          return "Portal";
        case de:
          return e.displayName || "Context";
        case se:
          return (e._context.displayName || "Context") + ".Consumer";
        case F:
          var t = e.render;
          return e = e.displayName, e || (e = t.displayName || t.name || "", e = e !== "" ? "ForwardRef(" + e + ")" : "ForwardRef"), e;
        case ue:
          return t = e.displayName || null, t !== null ? t : he(e.type) || "Memo";
        case ee:
          t = e._payload, e = e._init;
          try {
            return he(e(t));
          } catch {
          }
      }
    return null;
  }
  var ne = Array.isArray, re = r.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ce = l.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE, ye = {
    pending: !1,
    data: null,
    method: null,
    action: null
  }, Ee = [], Oe = -1;
  function et(e) {
    return { current: e };
  }
  function ze(e) {
    0 > Oe || (e.current = Ee[Oe], Ee[Oe] = null, Oe--);
  }
  function Pe(e, t) {
    Oe++, Ee[Oe] = e.current, e.current = t;
  }
  var tn = et(null), Or = et(null), jn = et(null), fo = et(null);
  function Da(e, t) {
    switch (Pe(jn, t), Pe(Or, e), Pe(tn, null), t.nodeType) {
      case 9:
      case 11:
        e = (e = t.documentElement) && (e = e.namespaceURI) ? Uy(e) : 0;
        break;
      default:
        if (e = t.tagName, t = t.namespaceURI)
          t = Uy(t), e = Iy(t, e);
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
    ze(tn), Pe(tn, e);
  }
  function ul() {
    ze(tn), ze(Or), ze(jn);
  }
  function nc(e) {
    var t = e.memoizedState;
    t !== null && (Xl._currentValue = t.memoizedState, Pe(fo, e)), t = tn.current;
    var o = Iy(t, e.type);
    t !== o && (Pe(Or, e), Pe(tn, o));
  }
  function Aa(e) {
    Or.current === e && (ze(tn), ze(Or)), fo.current === e && (ze(fo), Xl._currentValue = ye);
  }
  var oc, am;
  function qo(e) {
    if (oc === void 0)
      try {
        throw Error();
      } catch (o) {
        var t = o.stack.trim().match(/\n( *(at )?)/);
        oc = t && t[1] || "", am = -1 < o.stack.indexOf(`
    at`) ? " (<anonymous>)" : -1 < o.stack.indexOf("@") ? "@unknown:0:0" : "";
      }
    return `
` + oc + e + am;
  }
  var rc = !1;
  function lc(e, t) {
    if (!e || rc) return "";
    rc = !0;
    var o = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      var a = {
        DetermineComponentFrameRoot: function() {
          try {
            if (t) {
              var K = function() {
                throw Error();
              };
              if (Object.defineProperty(K.prototype, "props", {
                set: function() {
                  throw Error();
                }
              }), typeof Reflect == "object" && Reflect.construct) {
                try {
                  Reflect.construct(K, []);
                } catch (le) {
                  var P = le;
                }
                Reflect.construct(e, [], K);
              } else {
                try {
                  K.call();
                } catch (le) {
                  P = le;
                }
                K = !1;
                try {
                  var I = Object.getOwnPropertyDescriptor(
                    e.prototype,
                    "props"
                  );
                  Object.defineProperty(e.prototype, "props", {
                    configurable: !0,
                    set: function() {
                      throw Error();
                    }
                  }), K = !0, new e();
                } finally {
                  K && (I !== void 0 ? Object.defineProperty(e.prototype, "props", I) : delete e.prototype.props);
                }
              }
            } else {
              try {
                throw Error();
              } catch (le) {
                P = le;
              }
              (K = e()) && typeof K.catch == "function" && K.catch(function() {
              });
            }
          } catch (le) {
            if (le && P && typeof le.stack == "string")
              return [le.stack, P.stack];
          }
          return [null, null];
        }
      };
      a.DetermineComponentFrameRoot.displayName = "DetermineComponentFrameRoot";
      var s = Object.getOwnPropertyDescriptor(
        a.DetermineComponentFrameRoot,
        "name"
      );
      s && s.configurable && Object.defineProperty(
        a.DetermineComponentFrameRoot,
        "name",
        { value: "DetermineComponentFrameRoot" }
      );
      var f = a.DetermineComponentFrameRoot(), v = f[0], _ = f[1];
      if (v && _) {
        var O = v.split(`
`), V = _.split(`
`);
        for (s = a = 0; a < O.length && !O[a].includes("DetermineComponentFrameRoot"); )
          a++;
        for (; s < V.length && !V[s].includes(
          "DetermineComponentFrameRoot"
        ); )
          s++;
        if (a === O.length || s === V.length)
          for (a = O.length - 1, s = V.length - 1; 1 <= a && 0 <= s && O[a] !== V[s]; )
            s--;
        for (; 1 <= a && 0 <= s; a--, s--)
          if (O[a] !== V[s]) {
            if (a !== 1 || s !== 1)
              do
                if (a--, s--, 0 > s || O[a] !== V[s]) {
                  var B = `
` + O[a].replace(" at new ", " at ");
                  return e.displayName && B.includes("<anonymous>") && (B = B.replace("<anonymous>", e.displayName)), B;
                }
              while (1 <= a && 0 <= s);
            break;
          }
      }
    } finally {
      rc = !1, Error.prepareStackTrace = o;
    }
    return (o = e ? e.displayName || e.name : "") ? qo(o) : "";
  }
  function xw(e, t) {
    switch (e.tag) {
      case 26:
      case 27:
      case 5:
        return qo(e.type);
      case 16:
        return qo("Lazy");
      case 13:
        return e.child !== t && t !== null ? qo("Suspense Fallback") : qo("Suspense");
      case 19:
        return qo("SuspenseList");
      case 0:
      case 15:
        return lc(e.type, !1);
      case 11:
        return lc(e.type.render, !1);
      case 1:
        return lc(e.type, !0);
      case 31:
        return qo("Activity");
      case 30:
        return qo("ViewTransition");
      default:
        return "";
    }
  }
  function um(e) {
    try {
      var t = "", o = null;
      do
        t += xw(e, o), o = e, e = e.return;
      while (e);
      return t;
    } catch (a) {
      return `
Error generating stack: ` + a.message + `
` + a.stack;
    }
  }
  var ic = Object.prototype.hasOwnProperty, ac = n.unstable_scheduleCallback, uc = n.unstable_cancelCallback, bw = n.unstable_shouldYield, Cw = n.unstable_requestPaint, Bt = n.unstable_now, Ew = n.unstable_getCurrentPriorityLevel, sm = n.unstable_ImmediatePriority, cm = n.unstable_UserBlockingPriority, Ma = n.unstable_NormalPriority, ww = n.unstable_LowPriority, fm = n.unstable_IdlePriority, _w = n.log, Rw = n.unstable_setDisableYieldValue, hi = null, Gt = null;
  function Yo(e) {
    if (typeof _w == "function" && Rw(e), Gt && typeof Gt.setStrictMode == "function")
      try {
        Gt.setStrictMode(hi, e);
      } catch {
      }
  }
  var Ft = Math.clz32 ? Math.clz32 : Dw, Tw = Math.log, Ow = Math.LN2;
  function Dw(e) {
    return e >>>= 0, e === 0 ? 32 : 31 - (Tw(e) / Ow | 0) | 0;
  }
  var Na = 256, ja = 262144, za = 4194304;
  function Dr(e) {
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
  function $a(e, t, o) {
    var a = e.pendingLanes;
    if (a === 0) return 0;
    var s = 0, f = e.suspendedLanes, v = e.pingedLanes;
    e = e.warmLanes;
    var _ = a & 134217727;
    return _ !== 0 ? (a = _ & ~f, a !== 0 ? s = Dr(a) : (v &= _, v !== 0 ? s = Dr(v) : o || (o = _ & ~e, o !== 0 && (s = Dr(o))))) : (_ = a & ~f, _ !== 0 ? s = Dr(_) : v !== 0 ? s = Dr(v) : o || (o = a & ~e, o !== 0 && (s = Dr(o)))), s === 0 ? 0 : t !== 0 && t !== s && (t & f) === 0 && (f = s & -s, o = t & -t, f >= o || f === 32 && (o & 4194048) !== 0) ? t : s;
  }
  function yi(e, t) {
    return (e.pendingLanes & ~(e.suspendedLanes & ~e.pingedLanes) & t) === 0;
  }
  function dm(e, t) {
    (t & 8) !== 0 && (t |= t & 32);
    var o = e.entangledLanes;
    if (o !== 0)
      for (e = e.entanglements, o &= t; 0 < o; ) {
        var a = 31 - Ft(o), s = 1 << a;
        t |= e[a], o &= ~s;
      }
    return t;
  }
  function Aw(e, t) {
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
  function pm() {
    var e = za;
    return za <<= 1, (za & 62914560) === 0 && (za = 4194304), e;
  }
  function sc(e) {
    for (var t = [], o = 0; 31 > o; o++) t.push(e);
    return t;
  }
  function Si(e, t) {
    e.pendingLanes |= t, t !== 268435456 && (e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0);
  }
  function Mw(e, t, o, a, s, f) {
    var v = e.pendingLanes;
    e.pendingLanes = o, e.suspendedLanes = 0, e.pingedLanes = 0, e.warmLanes = 0, e.expiredLanes &= o, e.entangledLanes &= o, e.errorRecoveryDisabledLanes &= o, e.shellSuspendCounter = 0;
    var _ = e.entanglements, O = e.expirationTimes, V = e.hiddenUpdates;
    for (o = v & ~o; 0 < o; ) {
      var B = 31 - Ft(o), K = 1 << B;
      _[B] = 0, O[B] = -1;
      var P = V[B];
      if (P !== null)
        for (V[B] = null, B = 0; B < P.length; B++) {
          var I = P[B];
          I !== null && (I.lane &= -536870913);
        }
      o &= ~K;
    }
    a !== 0 && gm(e, a, 0), f !== 0 && s === 0 && e.tag !== 0 && (e.suspendedLanes |= f & ~(v & ~t));
  }
  function gm(e, t, o) {
    e.pendingLanes |= t, e.suspendedLanes &= ~t;
    var a = 31 - Ft(t);
    e.entangledLanes |= t, e.entanglements[a] = e.entanglements[a] | 1073741824 | o & 261930;
  }
  function mm(e, t) {
    var o = e.entangledLanes |= t;
    for (e = e.entanglements; o; ) {
      var a = 31 - Ft(o), s = 1 << a;
      s & t | e[a] & t && (e[a] |= t), o &= ~s;
    }
  }
  function vm(e, t) {
    var o = t & -t;
    return o = (o & 42) !== 0 ? 1 : cc(o), (o & (e.suspendedLanes | t)) !== 0 ? 0 : o;
  }
  function cc(e) {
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
  function fc(e) {
    return e &= -e, 2 < e ? 8 < e ? (e & 134217727) !== 0 ? 32 : 268435456 : 8 : 2;
  }
  function hm() {
    var e = ce.p;
    return e !== 0 ? e : (e = window.event, e === void 0 ? 32 : wS(e.type));
  }
  function ym(e, t) {
    var o = ce.p;
    try {
      return ce.p = e, t();
    } finally {
      ce.p = o;
    }
  }
  var po = Math.random().toString(36).slice(2), yt = "__reactFiber$" + po, jt = "__reactProps$" + po, sl = "__reactContainer$" + po, Sm = "__reactEvents$" + po, Nw = "__reactListeners$" + po, jw = "__reactHandles$" + po, xm = "__reactResources$" + po, xi = "__reactMarker$" + po, Pa = "__reactLoad$" + po;
  function La(e) {
    delete e[yt], delete e[jt], delete e[Nw], delete e[jw];
  }
  function Ar(e) {
    var t;
    if (t = e[yt]) return t;
    for (var o = e.parentNode; o; ) {
      if (t = o[sl] || o[yt]) {
        if (o = t.alternate, t.child !== null || o !== null && o.child !== null)
          for (e = rS(e); e !== null; ) {
            if (o = e[yt]) return o;
            e = rS(e);
          }
        return t;
      }
      e = o, o = e.parentNode;
    }
    return null;
  }
  function cl(e) {
    if (e = e[yt] || e[sl]) {
      var t = e.tag;
      if (t === 5 || t === 6 || t === 13 || t === 31 || t === 26 || t === 27 || t === 3)
        return e;
    }
    return null;
  }
  function bi(e) {
    var t = e.tag;
    if (t === 5 || t === 26 || t === 27 || t === 6) return e.stateNode;
    throw Error(i(33));
  }
  function fl(e) {
    var t = e[xm];
    return t || (t = e[xm] = { hoistableStyles: /* @__PURE__ */ new Map(), hoistableScripts: /* @__PURE__ */ new Map() }), t;
  }
  function dt(e) {
    e[xi] = !0;
  }
  function bm(e) {
    e[Pa] = void 0;
  }
  var Cm = /* @__PURE__ */ new Set(), Em = {};
  function Mr(e, t) {
    dl(e, t), dl(e + "Capture", t);
  }
  function dl(e, t) {
    for (Em[e] = t, e = 0; e < t.length; e++)
      Cm.add(t[e]);
  }
  var zw = RegExp(
    "^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"
  ), wm = {}, _m = {};
  function $w(e) {
    return ic.call(_m, e) ? !0 : ic.call(wm, e) ? !1 : zw.test(e) ? _m[e] = !0 : (wm[e] = !0, !1);
  }
  var Le = !1;
  function Rm() {
    var e = Le;
    return Le = !1, e;
  }
  function Va(e, t, o) {
    if ($w(t))
      if (o === null) e.removeAttribute(t);
      else {
        switch (typeof o) {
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
        e.setAttribute(t, o);
      }
  }
  function Ha(e, t, o) {
    if (o === null) e.removeAttribute(t);
    else {
      switch (typeof o) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(t);
          return;
      }
      e.setAttribute(t, o);
    }
  }
  function go(e, t, o, a) {
    if (a === null) e.removeAttribute(o);
    else {
      switch (typeof a) {
        case "undefined":
        case "function":
        case "symbol":
        case "boolean":
          e.removeAttribute(o);
          return;
      }
      e.setAttributeNS(t, o, a);
    }
  }
  function qt(e) {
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
  function Tm(e) {
    var t = e.type;
    return (e = e.nodeName) && e.toLowerCase() === "input" && (t === "checkbox" || t === "radio");
  }
  function Pw(e, t, o) {
    var a = Object.getOwnPropertyDescriptor(
      e.constructor.prototype,
      t
    );
    if (!e.hasOwnProperty(t) && typeof a < "u" && typeof a.get == "function" && typeof a.set == "function") {
      var s = a.get, f = a.set;
      return Object.defineProperty(e, t, {
        configurable: !0,
        get: function() {
          return s.call(this);
        },
        set: function(v) {
          o = "" + v, f.call(this, v);
        }
      }), Object.defineProperty(e, t, {
        enumerable: a.enumerable
      }), {
        getValue: function() {
          return o;
        },
        setValue: function(v) {
          o = "" + v;
        },
        stopTracking: function() {
          e._valueTracker = null, delete e[t];
        }
      };
    }
  }
  function dc(e) {
    if (!e._valueTracker) {
      var t = Tm(e) ? "checked" : "value";
      e._valueTracker = Pw(
        e,
        t,
        "" + e[t]
      );
    }
  }
  function Om(e) {
    if (!e) return !1;
    var t = e._valueTracker;
    if (!t) return !0;
    var o = t.getValue(), a = "";
    return e && (a = Tm(e) ? e.checked ? "true" : "false" : e.value), e = a, e !== o ? (t.setValue(e), !0) : !1;
  }
  var Lw = /[\n"\\]/g;
  function nn(e) {
    return e.replace(
      Lw,
      function(t) {
        return "\\" + t.charCodeAt(0).toString(16) + " ";
      }
    );
  }
  function pc(e, t, o, a, s, f, v, _) {
    e.name = "", v != null && typeof v != "function" && typeof v != "symbol" && typeof v != "boolean" ? e.type = v : e.removeAttribute("type"), t != null ? v === "number" ? (t === 0 && e.value === "" || e.value != t) && (e.value = "" + qt(t)) : e.value !== "" + qt(t) && (e.value = "" + qt(t)) : v !== "submit" && v !== "reset" || e.removeAttribute("value"), t != null ? v === "number" && e.value == t ? gc(e, qt(e.value)) : gc(e, qt(t)) : o != null ? gc(e, qt(o)) : a != null && e.removeAttribute("value"), s == null && f != null && (e.defaultChecked = !!f), s != null && (e.checked = s && typeof s != "function" && typeof s != "symbol"), _ != null && typeof _ != "function" && typeof _ != "symbol" && typeof _ != "boolean" ? e.name = "" + qt(_) : e.removeAttribute("name");
  }
  function Dm(e, t, o, a, s, f, v, _) {
    if (f != null && typeof f != "function" && typeof f != "symbol" && typeof f != "boolean" && (e.type = f), t != null || o != null) {
      if (!(f !== "submit" && f !== "reset" || t != null)) {
        dc(e);
        return;
      }
      o = o != null ? "" + qt(o) : "", t = t != null ? "" + qt(t) : o, _ || t === e.value || (e.value = t), e.defaultValue = t;
    }
    a = a ?? s, a = typeof a != "function" && typeof a != "symbol" && !!a, e.checked = _ ? e.checked : !!a, e.defaultChecked = !!a, v != null && typeof v != "function" && typeof v != "symbol" && typeof v != "boolean" && (e.name = v), dc(e);
  }
  function gc(e, t) {
    e.defaultValue !== "" + t && (e.defaultValue = "" + t);
  }
  function pl(e, t, o, a) {
    if (e = e.options, t) {
      t = {};
      for (var s = 0; s < o.length; s++)
        t["$" + o[s]] = !0;
      for (o = 0; o < e.length; o++)
        s = t.hasOwnProperty("$" + e[o].value), e[o].selected !== s && (e[o].selected = s), s && a && (e[o].defaultSelected = !0);
    } else {
      for (o = "" + qt(o), t = null, s = 0; s < e.length; s++) {
        if (e[s].value === o) {
          e[s].selected = !0, a && (e[s].defaultSelected = !0);
          return;
        }
        t !== null || e[s].disabled || (t = e[s]);
      }
      t !== null && (t.selected = !0);
    }
  }
  function Am(e, t, o) {
    if (t != null && (t = "" + qt(t), t !== e.value && (e.value = t), o == null)) {
      e.defaultValue !== t && (e.defaultValue = t);
      return;
    }
    e.defaultValue = o != null ? "" + qt(o) : "";
  }
  function Mm(e, t, o, a) {
    if (t == null) {
      if (a != null) {
        if (o != null) throw Error(i(92));
        if (ne(a)) {
          if (1 < a.length) throw Error(i(93));
          a = a[0];
        }
        o = a;
      }
      o == null && (o = ""), t = o;
    }
    o = qt(t), e.defaultValue = o, a = e.textContent, a === o && a !== "" && a !== null && (e.value = a), dc(e);
  }
  function gl(e, t) {
    if (t) {
      var o = e.firstChild;
      if (o && o === e.lastChild && o.nodeType === 3) {
        o.nodeValue = t;
        return;
      }
    }
    e.textContent = t;
  }
  var Vw = new Set(
    "animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(
      " "
    )
  );
  function Nm(e, t, o) {
    var a = t.indexOf("--") === 0;
    o == null || typeof o == "boolean" || o === "" ? a ? e.setProperty(t, "") : t === "float" ? e.cssFloat = "" : e[t] = "" : a ? e.setProperty(t, o) : typeof o != "number" || o === 0 || Vw.has(t) ? t === "float" ? e.cssFloat = o : e[t] = ("" + o).trim() : e[t] = o + "px";
  }
  function jm(e, t, o) {
    if (t != null && typeof t != "object")
      throw Error(i(62));
    if (e = e.style, o != null) {
      for (var a in o)
        !o.hasOwnProperty(a) || t != null && t.hasOwnProperty(a) || (a.indexOf("--") === 0 ? e.setProperty(a, "") : a === "float" ? e.cssFloat = "" : e[a] = "", Le = !0);
      for (var s in t)
        a = t[s], t.hasOwnProperty(s) && o[s] !== a && (Nm(e, s, a), Le = !0);
    } else
      for (var f in t)
        t.hasOwnProperty(f) && Nm(e, f, t[f]);
  }
  function mc(e) {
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
  var Hw = /* @__PURE__ */ new Map([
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
  ]), Uw = /^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;
  function Ua(e) {
    return Uw.test("" + e) ? "javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')" : e;
  }
  function zn() {
  }
  var vc = null;
  function hc(e) {
    return e = e.target || e.srcElement || window, e.correspondingUseElement && (e = e.correspondingUseElement), e.nodeType === 3 ? e.parentNode : e;
  }
  var ml = null, vl = null;
  function zm(e) {
    var t = cl(e);
    if (t && (e = t.stateNode)) {
      var o = e[jt] || null;
      e: switch (e = t.stateNode, t.type) {
        case "input":
          if (pc(
            e,
            o.value,
            o.defaultValue,
            o.defaultValue,
            o.checked,
            o.defaultChecked,
            o.type,
            o.name
          ), t = o.name, o.type === "radio" && t != null) {
            for (o = e; o.parentNode; ) o = o.parentNode;
            for (o = o.querySelectorAll(
              'input[name="' + nn(
                "" + t
              ) + '"][type="radio"]'
            ), t = 0; t < o.length; t++) {
              var a = o[t];
              if (a !== e && a.form === e.form) {
                var s = a[jt] || null;
                if (!s) throw Error(i(90));
                pc(
                  a,
                  s.value,
                  s.defaultValue,
                  s.defaultValue,
                  s.checked,
                  s.defaultChecked,
                  s.type,
                  s.name
                );
              }
            }
            for (t = 0; t < o.length; t++)
              a = o[t], a.form === e.form && Om(a);
          }
          break e;
        case "textarea":
          Am(e, o.value, o.defaultValue);
          break e;
        case "select":
          t = o.value, t != null && pl(e, !!o.multiple, t, !1);
      }
    }
  }
  var yc = !1;
  function $m(e, t, o) {
    if (yc) return e(t, o);
    yc = !0;
    try {
      var a = e(t);
      return a;
    } finally {
      if (yc = !1, (ml !== null || vl !== null) && (Uu(), ml && (t = ml, e = vl, vl = ml = null, zm(t), e)))
        for (t = 0; t < e.length; t++) zm(e[t]);
    }
  }
  function Ci(e, t) {
    var o = e.stateNode;
    if (o === null) return null;
    var a = o[jt] || null;
    if (a === null) return null;
    o = a[t];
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
    if (o && typeof o != "function")
      throw Error(
        i(231, t, typeof o)
      );
    return o;
  }
  var mo = !(typeof window > "u" || typeof window.document > "u" || typeof window.document.createElement > "u"), Sc = !1;
  if (mo)
    try {
      var Ei = {};
      Object.defineProperty(Ei, "passive", {
        get: function() {
          Sc = !0;
        }
      }), window.addEventListener("test", Ei, Ei), window.removeEventListener("test", Ei, Ei);
    } catch {
      Sc = !1;
    }
  var ko = null, xc = null, Ia = null;
  function Pm() {
    if (Ia) return Ia;
    var e, t = xc, o = t.length, a, s = "value" in ko ? ko.value : ko.textContent, f = s.length;
    for (e = 0; e < o && t[e] === s[e]; e++) ;
    var v = o - e;
    for (a = 1; a <= v && t[o - a] === s[f - a]; a++) ;
    return Ia = s.slice(e, 1 < a ? 1 - a : void 0);
  }
  function Ba(e) {
    var t = e.keyCode;
    return "charCode" in e ? (e = e.charCode, e === 0 && t === 13 && (e = 13)) : e = t, e === 10 && (e = 13), 32 <= e || e === 13 ? e : 0;
  }
  function Ga() {
    return !0;
  }
  function Lm() {
    return !1;
  }
  function Dt(e) {
    function t(o, a, s, f, v) {
      this._reactName = o, this._targetInst = s, this.type = a, this.nativeEvent = f, this.target = v, this.currentTarget = null;
      for (var _ in e)
        e.hasOwnProperty(_) && (o = e[_], this[_] = o ? o(f) : f[_]);
      return this.isDefaultPrevented = (f.defaultPrevented != null ? f.defaultPrevented : f.returnValue === !1) ? Ga : Lm, this.isPropagationStopped = Lm, this;
    }
    return H(t.prototype, {
      preventDefault: function() {
        this.defaultPrevented = !0;
        var o = this.nativeEvent;
        o && (o.preventDefault ? o.preventDefault() : typeof o.returnValue != "unknown" && (o.returnValue = !1), this.isDefaultPrevented = Ga);
      },
      stopPropagation: function() {
        var o = this.nativeEvent;
        o && (o.stopPropagation ? o.stopPropagation() : typeof o.cancelBubble != "unknown" && (o.cancelBubble = !0), this.isPropagationStopped = Ga);
      },
      persist: function() {
      },
      isPersistent: Ga
    }), t;
  }
  var Ko = {
    eventPhase: 0,
    bubbles: 0,
    cancelable: 0,
    timeStamp: function(e) {
      return e.timeStamp || Date.now();
    },
    defaultPrevented: 0,
    isTrusted: 0
  }, Fa = Dt(Ko), wi = H({}, Ko, { view: 0, detail: 0 }), Iw = Dt(wi), bc, Cc, _i, qa = H({}, wi, {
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
    getModifierState: wc,
    button: 0,
    buttons: 0,
    relatedTarget: function(e) {
      return e.relatedTarget === void 0 ? e.fromElement === e.srcElement ? e.toElement : e.fromElement : e.relatedTarget;
    },
    movementX: function(e) {
      return "movementX" in e ? e.movementX : (e !== _i && (_i && e.type === "mousemove" ? (bc = e.screenX - _i.screenX, Cc = e.screenY - _i.screenY) : Cc = bc = 0, _i = e), bc);
    },
    movementY: function(e) {
      return "movementY" in e ? e.movementY : Cc;
    }
  }), Vm = Dt(qa), Bw = H({}, qa, { dataTransfer: 0 }), Gw = Dt(Bw), Fw = H({}, wi, { relatedTarget: 0 }), Ec = Dt(Fw), qw = H({}, Ko, {
    animationName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), Yw = Dt(qw), kw = H({}, Ko, {
    clipboardData: function(e) {
      return "clipboardData" in e ? e.clipboardData : window.clipboardData;
    }
  }), Kw = Dt(kw), Xw = H({}, Ko, { data: 0 }), Hm = Dt(Xw), Zw = {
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
  }, Qw = {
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
  }, Jw = {
    Alt: "altKey",
    Control: "ctrlKey",
    Meta: "metaKey",
    Shift: "shiftKey"
  };
  function Ww(e) {
    var t = this.nativeEvent;
    return t.getModifierState ? t.getModifierState(e) : (e = Jw[e]) ? !!t[e] : !1;
  }
  function wc() {
    return Ww;
  }
  var e1 = H({}, wi, {
    key: function(e) {
      if (e.key) {
        var t = Zw[e.key] || e.key;
        if (t !== "Unidentified") return t;
      }
      return e.type === "keypress" ? (e = Ba(e), e === 13 ? "Enter" : String.fromCharCode(e)) : e.type === "keydown" || e.type === "keyup" ? Qw[e.keyCode] || "Unidentified" : "";
    },
    code: 0,
    location: 0,
    ctrlKey: 0,
    shiftKey: 0,
    altKey: 0,
    metaKey: 0,
    repeat: 0,
    locale: 0,
    getModifierState: wc,
    charCode: function(e) {
      return e.type === "keypress" ? Ba(e) : 0;
    },
    keyCode: function(e) {
      return e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    },
    which: function(e) {
      return e.type === "keypress" ? Ba(e) : e.type === "keydown" || e.type === "keyup" ? e.keyCode : 0;
    }
  }), t1 = Dt(e1), n1 = H({}, qa, {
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
  }), Um = Dt(n1), o1 = H({}, Ko, { submitter: 0 }), r1 = Dt(o1), l1 = H({}, wi, {
    touches: 0,
    targetTouches: 0,
    changedTouches: 0,
    altKey: 0,
    metaKey: 0,
    ctrlKey: 0,
    shiftKey: 0,
    getModifierState: wc
  }), i1 = Dt(l1), a1 = H({}, Ko, {
    propertyName: 0,
    elapsedTime: 0,
    pseudoElement: 0
  }), u1 = Dt(a1), s1 = H({}, qa, {
    deltaX: function(e) {
      return "deltaX" in e ? e.deltaX : "wheelDeltaX" in e ? -e.wheelDeltaX : 0;
    },
    deltaY: function(e) {
      return "deltaY" in e ? e.deltaY : "wheelDeltaY" in e ? -e.wheelDeltaY : "wheelDelta" in e ? -e.wheelDelta : 0;
    },
    deltaZ: 0,
    deltaMode: 0
  }), c1 = Dt(s1), f1 = H({}, Ko, {
    newState: 0,
    oldState: 0,
    source: 0
  }), d1 = Dt(f1), p1 = [9, 13, 27, 32], _c = mo && "CompositionEvent" in window, Ri = null;
  mo && "documentMode" in document && (Ri = document.documentMode);
  var g1 = mo && "TextEvent" in window && !Ri, Im = mo && (!_c || Ri && 8 < Ri && 11 >= Ri), Bm = " ", Gm = !1;
  function Fm(e, t) {
    switch (e) {
      case "keyup":
        return p1.indexOf(t.keyCode) !== -1;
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
  function qm(e) {
    return e = e.detail, typeof e == "object" && "data" in e ? e.data : null;
  }
  var hl = !1;
  function m1(e, t) {
    switch (e) {
      case "compositionend":
        return qm(t);
      case "keypress":
        return t.which !== 32 ? null : (Gm = !0, Bm);
      case "textInput":
        return e = t.data, e === Bm && Gm ? null : e;
      default:
        return null;
    }
  }
  function v1(e, t) {
    if (hl)
      return e === "compositionend" || !_c && Fm(e, t) ? (e = Pm(), Ia = xc = ko = null, hl = !1, e) : null;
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
        return Im && t.locale !== "ko" ? null : t.data;
      default:
        return null;
    }
  }
  var h1 = {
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
  function Ym(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t === "input" ? !!h1[e.type] : t === "textarea";
  }
  function km(e, t, o, a) {
    ml ? vl ? vl.push(a) : vl = [a] : ml = a, t = Yu(t, "onChange"), 0 < t.length && (o = new Fa(
      "onChange",
      "change",
      null,
      o,
      a
    ), e.push({ event: o, listeners: t }));
  }
  var Ti = null, Oi = null;
  function y1(e) {
    zy(e, 0);
  }
  function Ya(e) {
    var t = bi(e);
    if (Om(t)) return e;
  }
  function Km(e, t) {
    if (e === "change") return t;
  }
  var Xm = !1;
  if (mo) {
    var Rc;
    if (mo) {
      var Tc = "oninput" in document;
      if (!Tc) {
        var Zm = document.createElement("div");
        Zm.setAttribute("oninput", "return;"), Tc = typeof Zm.oninput == "function";
      }
      Rc = Tc;
    } else Rc = !1;
    Xm = Rc && (!document.documentMode || 9 < document.documentMode);
  }
  function Qm() {
    Ti && (Ti.detachEvent("onpropertychange", Jm), Oi = Ti = null);
  }
  function Jm(e) {
    if (e.propertyName === "value" && Ya(Oi)) {
      var t = [];
      km(
        t,
        Oi,
        e,
        hc(e)
      ), $m(y1, t);
    }
  }
  function S1(e, t, o) {
    e === "focusin" ? (Qm(), Ti = t, Oi = o, Ti.attachEvent("onpropertychange", Jm)) : e === "focusout" && Qm();
  }
  function x1(e) {
    if (e === "selectionchange" || e === "keyup" || e === "keydown")
      return Ya(Oi);
  }
  function b1(e, t) {
    if (e === "click") return Ya(t);
  }
  function C1(e, t) {
    if (e === "input" || e === "change")
      return Ya(t);
  }
  function E1(e, t) {
    return e === t && (e !== 0 || 1 / e === 1 / t) || e !== e && t !== t;
  }
  var Yt = typeof Object.is == "function" ? Object.is : E1;
  function Di(e, t) {
    if (Yt(e, t)) return !0;
    if (typeof e != "object" || e === null || typeof t != "object" || t === null)
      return !1;
    var o = Object.keys(e), a = Object.keys(t);
    if (o.length !== a.length) return !1;
    for (a = 0; a < o.length; a++) {
      var s = o[a];
      if (!ic.call(t, s) || !Yt(e[s], t[s]))
        return !1;
    }
    return !0;
  }
  function Oc(e) {
    if (e = e || (typeof document < "u" ? document : void 0), typeof e > "u") return null;
    try {
      return e.activeElement || e.body;
    } catch {
      return e.body;
    }
  }
  function Wm(e) {
    for (; e && e.firstChild; ) e = e.firstChild;
    return e;
  }
  function ev(e, t) {
    var o = Wm(e);
    e = 0;
    for (var a; o; ) {
      if (o.nodeType === 3) {
        if (a = e + o.textContent.length, e <= t && a >= t)
          return { node: o, offset: t - e };
        e = a;
      }
      e: {
        for (; o; ) {
          if (o.nextSibling) {
            o = o.nextSibling;
            break e;
          }
          o = o.parentNode;
        }
        o = void 0;
      }
      o = Wm(o);
    }
  }
  function tv(e, t) {
    return e && t ? e === t ? !0 : e && e.nodeType === 3 ? !1 : t && t.nodeType === 3 ? tv(e, t.parentNode) : "contains" in e ? e.contains(t) : e.compareDocumentPosition ? !!(e.compareDocumentPosition(t) & 16) : !1 : !1;
  }
  function nv(e) {
    e = e != null && e.ownerDocument != null && e.ownerDocument.defaultView != null ? e.ownerDocument.defaultView : window;
    for (var t = Oc(e.document); t instanceof e.HTMLIFrameElement; ) {
      try {
        var o = typeof t.contentWindow.location.href == "string";
      } catch {
        o = !1;
      }
      if (o) e = t.contentWindow;
      else break;
      t = Oc(e.document);
    }
    return t;
  }
  function Dc(e) {
    var t = e && e.nodeName && e.nodeName.toLowerCase();
    return t && (t === "input" && (e.type === "text" || e.type === "search" || e.type === "tel" || e.type === "url" || e.type === "password") || t === "textarea" || e.contentEditable === "true");
  }
  var w1 = mo && "documentMode" in document && 11 >= document.documentMode, yl = null, Ac = null, Ai = null, Mc = !1;
  function ov(e, t, o) {
    var a = o.window === o ? o.document : o.nodeType === 9 ? o : o.ownerDocument;
    Mc || yl == null || yl !== Oc(a) || (a = yl, "selectionStart" in a && Dc(a) ? a = { start: a.selectionStart, end: a.selectionEnd } : (a = (a.ownerDocument && a.ownerDocument.defaultView || window).getSelection(), a = {
      anchorNode: a.anchorNode,
      anchorOffset: a.anchorOffset,
      focusNode: a.focusNode,
      focusOffset: a.focusOffset
    }), Ai && Di(Ai, a) || (Ai = a, a = Yu(Ac, "onSelect"), 0 < a.length && (t = new Fa(
      "onSelect",
      "select",
      null,
      t,
      o
    ), e.push({ event: t, listeners: a }), t.target = yl)));
  }
  function Nr(e, t) {
    var o = {};
    return o[e.toLowerCase()] = t.toLowerCase(), o["Webkit" + e] = "webkit" + t, o["Moz" + e] = "moz" + t, o;
  }
  var Sl = {
    animationend: Nr("Animation", "AnimationEnd"),
    animationiteration: Nr("Animation", "AnimationIteration"),
    animationstart: Nr("Animation", "AnimationStart"),
    transitionrun: Nr("Transition", "TransitionRun"),
    transitionstart: Nr("Transition", "TransitionStart"),
    transitioncancel: Nr("Transition", "TransitionCancel"),
    transitionend: Nr("Transition", "TransitionEnd")
  }, Nc = {}, rv = {};
  mo && (rv = document.createElement("div").style, "AnimationEvent" in window || (delete Sl.animationend.animation, delete Sl.animationiteration.animation, delete Sl.animationstart.animation), "TransitionEvent" in window || delete Sl.transitionend.transition);
  function jr(e) {
    if (Nc[e]) return Nc[e];
    if (!Sl[e]) return e;
    var t = Sl[e], o;
    for (o in t)
      if (t.hasOwnProperty(o) && o in rv)
        return Nc[e] = t[o];
    return e;
  }
  var lv = jr("animationend"), iv = jr("animationiteration"), av = jr("animationstart"), _1 = jr("transitionrun"), R1 = jr("transitionstart"), T1 = jr("transitioncancel"), uv = jr("transitionend"), sv = /* @__PURE__ */ new Map(), jc = "abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
    " "
  );
  jc.push("scrollEnd");
  function bn(e, t) {
    sv.set(e, t), Mr(t, [e]);
  }
  var O1 = 0;
  function vo(e, t) {
    if (e.name != null && e.name !== "auto") return e.name;
    if (t.autoName !== null) return t.autoName;
    e = _n.identifierPrefix;
    var o = O1++;
    return e = "_" + e + "t_" + o.toString(32) + "_", t.autoName = e;
  }
  function cv(e) {
    if (e == null || typeof e == "string")
      return e;
    var t = null, o = Hl;
    if (o !== null)
      for (var a = 0; a < o.length; a++) {
        var s = e[o[a]];
        if (s != null) {
          if (s === "none") return "none";
          t = t == null ? s : t + (" " + s);
        }
      }
    return t ?? e.default;
  }
  function ho(e, t) {
    return e = cv(e), t = cv(t), t == null ? e === "auto" ? null : e : t === "auto" ? null : t;
  }
  var ka = typeof reportError == "function" ? reportError : function(e) {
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
  }, on = [], xl = 0, zc = 0;
  function Ka() {
    for (var e = xl, t = zc = xl = 0; t < e; ) {
      var o = on[t];
      on[t++] = null;
      var a = on[t];
      on[t++] = null;
      var s = on[t];
      on[t++] = null;
      var f = on[t];
      if (on[t++] = null, a !== null && s !== null) {
        var v = a.pending;
        v === null ? s.next = s : (s.next = v.next, v.next = s), a.pending = s;
      }
      f !== 0 && fv(o, s, f);
    }
  }
  function Xa(e, t, o, a) {
    on[xl++] = e, on[xl++] = t, on[xl++] = o, on[xl++] = a, zc |= a, e.lanes |= a, e = e.alternate, e !== null && (e.lanes |= a);
  }
  function $c(e, t, o, a) {
    return Xa(e, t, o, a), Za(e);
  }
  function zr(e, t) {
    return Xa(e, null, null, t), Za(e);
  }
  function fv(e, t, o) {
    e.lanes |= o;
    var a = e.alternate;
    a !== null && (a.lanes |= o);
    for (var s = !1, f = e.return; f !== null; )
      f.childLanes |= o, a = f.alternate, a !== null && (a.childLanes |= o), f.tag === 22 && (e = f.stateNode, e === null || e._visibility & 1 || (s = !0)), e = f, f = f.return;
    return e.tag === 3 ? (f = e.stateNode, s && t !== null && (s = 31 - Ft(o), e = f.hiddenUpdates, a = e[s], a === null ? e[s] = [t] : a.push(t), t.lane = o | 536870912), f) : null;
  }
  function Za(e) {
    if (50 < Ji)
      throw Ji = 0, Hu = null, Error(i(185));
    for (var t = e.return; t !== null; )
      e = t, t = e.return;
    return e.tag === 3 ? e.stateNode : null;
  }
  var bl = {};
  function D1(e, t, o, a) {
    this.tag = e, this.key = o, this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null, this.index = 0, this.refCleanup = this.ref = null, this.pendingProps = t, this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null, this.mode = a, this.subtreeFlags = this.flags = 0, this.deletions = null, this.childLanes = this.lanes = 0, this.alternate = null;
  }
  function zt(e, t, o, a) {
    return new D1(e, t, o, a);
  }
  function Pc(e) {
    return e = e.prototype, !(!e || !e.isReactComponent);
  }
  function yo(e, t) {
    var o = e.alternate;
    return o === null ? (o = zt(
      e.tag,
      t,
      e.key,
      e.mode
    ), o.elementType = e.elementType, o.type = e.type, o.stateNode = e.stateNode, o.alternate = e, e.alternate = o) : (o.pendingProps = t, o.type = e.type, o.flags = 0, o.subtreeFlags = 0, o.deletions = null), o.flags = e.flags & 1206910976, o.childLanes = e.childLanes, o.lanes = e.lanes, o.child = e.child, o.memoizedProps = e.memoizedProps, o.memoizedState = e.memoizedState, o.updateQueue = e.updateQueue, t = e.dependencies, o.dependencies = t === null ? null : { lanes: t.lanes, firstContext: t.firstContext }, o.sibling = e.sibling, o.index = e.index, o.ref = e.ref, o.refCleanup = e.refCleanup, o;
  }
  function dv(e, t) {
    e.flags &= 1206910978;
    var o = e.alternate;
    return o === null ? (e.childLanes = 0, e.lanes = t, e.child = null, e.subtreeFlags = 0, e.memoizedProps = null, e.memoizedState = null, e.updateQueue = null, e.dependencies = null, e.stateNode = null) : (e.childLanes = o.childLanes, e.lanes = o.lanes, e.child = o.child, e.subtreeFlags = 0, e.deletions = null, e.memoizedProps = o.memoizedProps, e.memoizedState = o.memoizedState, e.updateQueue = o.updateQueue, e.type = o.type, t = o.dependencies, e.dependencies = t === null ? null : {
      lanes: t.lanes,
      firstContext: t.firstContext
    }), e;
  }
  function Qa(e, t, o, a, s, f) {
    var v = 0;
    if (a = e, typeof a == "function") Pc(a) && (v = 1);
    else if (typeof a == "string")
      v = oR(
        e,
        o,
        tn.current
      ) ? 26 : e === "html" || e === "head" || e === "body" ? 27 : 5;
    else
      e: switch (a) {
        case xe:
          return e = zt(31, o, t, s), e.elementType = xe, e.lanes = f, e;
        case ie:
          return $r(o.children, s, f, t);
        case ae:
          v = 8, s |= 24;
          break;
        case W:
          return e = zt(12, o, t, s | 2), e.elementType = W, e.lanes = f, e;
        case Q:
          return e = zt(13, o, t, s), e.elementType = Q, e.lanes = f, e;
        case Z:
          return e = zt(19, o, t, s), e.elementType = Z, e.lanes = f, e;
        case J:
        case D:
          return e = s | 32, e = zt(30, o, t, e), e.elementType = D, e.lanes = f, e.stateNode = {
            autoName: null,
            paired: null,
            clones: null,
            ref: null
          }, e;
        default:
          if (typeof a == "object" && a !== null)
            switch (a.$$typeof) {
              case de:
                v = 10;
                break e;
              case se:
                v = 9;
                break e;
              case F:
                v = 11;
                break e;
              case ue:
                v = 14;
                break e;
              case ee:
                v = 16, a = null;
                break e;
            }
          v = 29, o = Error(
            i(130, e === null ? "null" : typeof e, "")
          ), a = null;
      }
    return t = zt(v, o, t, s), t.elementType = e, t.type = a, t.lanes = f, t;
  }
  function $r(e, t, o, a) {
    return e = zt(7, e, a, t), e.lanes = o, e;
  }
  function Lc(e, t, o) {
    return e = zt(6, e, null, t), e.lanes = o, e;
  }
  function pv(e) {
    var t = zt(18, null, null, 0);
    return t.stateNode = e, t;
  }
  function Vc(e, t, o) {
    return t = zt(
      4,
      e.children !== null ? e.children : [],
      e.key,
      t
    ), t.lanes = o, t.stateNode = {
      containerInfo: e.containerInfo,
      pendingChildren: null,
      implementation: e.implementation
    }, t;
  }
  var gv = /* @__PURE__ */ new WeakMap();
  function rn(e, t) {
    if (typeof e == "object" && e !== null) {
      var o = gv.get(e);
      return o !== void 0 ? o : (t = {
        value: e,
        source: t,
        stack: um(t)
      }, gv.set(e, t), t);
    }
    return {
      value: e,
      source: t,
      stack: um(t)
    };
  }
  var Cl = [], El = 0, Ja = null, Mi = 0, ln = [], an = 0, Xo = null, $n = 1, Pn = "";
  function So(e, t) {
    Cl[El++] = Mi, Cl[El++] = Ja, Ja = e, Mi = t;
  }
  function mv(e, t, o) {
    ln[an++] = $n, ln[an++] = Pn, ln[an++] = Xo, Xo = e;
    var a = $n;
    e = Pn;
    var s = 32 - Ft(a) - 1;
    a &= ~(1 << s), o += 1;
    var f = 32 - Ft(t) + s;
    if (30 < f) {
      var v = s - s % 5;
      f = (a & (1 << v) - 1).toString(32), a >>= v, s -= v, $n = 1 << 32 - Ft(t) + s | o << s | a, Pn = f + e;
    } else
      $n = 1 << f | o << s | a, Pn = e;
  }
  function Wa(e) {
    e.return !== null && (So(e, 1), mv(e, 1, 0));
  }
  function Hc(e) {
    for (; e === Ja; )
      Ja = Cl[--El], Cl[El] = null, Mi = Cl[--El], Cl[El] = null;
    for (; e === Xo; )
      Xo = ln[--an], ln[an] = null, Pn = ln[--an], ln[an] = null, $n = ln[--an], ln[an] = null;
  }
  function vv(e, t) {
    ln[an++] = $n, ln[an++] = Pn, ln[an++] = Xo, $n = t.id, Pn = t.overflow, Xo = e;
  }
  var pt = null, Ye = null, De = !1, Zo = null, un = !1, Uc = Error(i(519));
  function Qo(e) {
    var t = Error(
      i(
        418,
        1 < arguments.length && arguments[1] !== void 0 && arguments[1] ? "text" : "HTML",
        ""
      )
    );
    throw Ni(rn(t, e)), Uc;
  }
  function hv(e) {
    var t = e.stateNode, o = e.type, a = e.memoizedProps;
    switch (t[yt] = e, t[jt] = a, o) {
      case "dialog":
        Me("cancel", t), Me("close", t);
        break;
      case "iframe":
      case "object":
      case "embed":
        Me("load", t);
        break;
      case "video":
      case "audio":
        for (o = 0; o < ea.length; o++)
          Me(ea[o], t);
        break;
      case "source":
        Me("error", t);
        break;
      case "img":
      case "image":
      case "link":
        Me("error", t), Me("load", t);
        break;
      case "details":
        Me("toggle", t);
        break;
      case "input":
        Me("invalid", t), Dm(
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
        Me("invalid", t);
        break;
      case "textarea":
        Me("invalid", t), Mm(t, a.value, a.defaultValue, a.children);
    }
    o = a.children, typeof o != "string" && typeof o != "number" && typeof o != "bigint" || t.textContent === "" + o || a.suppressHydrationWarning === !0 || Vy(t.textContent, o) ? (a.popover != null && (Me("beforetoggle", t), Me("toggle", t)), a.onScroll != null && Me("scroll", t), a.onScrollEnd != null && Me("scrollend", t), a.onClick != null && (t.onclick = zn), t = !0) : t = !1, t || Qo(e, !0);
  }
  function eu(e) {
    for (pt = e.return; pt; )
      switch (pt.tag) {
        case 5:
        case 31:
        case 13:
          un = !1;
          return;
        case 27:
        case 3:
          un = !0;
          return;
        default:
          pt = pt.return;
      }
  }
  function wl(e) {
    if (e !== pt) return !1;
    if (!De) return eu(e), De = !0, !1;
    var t = e.tag, o;
    if ((o = t !== 3 && t !== 27) && ((o = t === 5) && (o = e.type, o = !(o !== "form" && o !== "button") || hd(e.type, e.memoizedProps)), o = !o), o && Ye && Qo(e), eu(e), t === 13) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(i(317));
      Ye = oS(e);
    } else if (t === 31) {
      if (e = e.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(i(317));
      Ye = oS(e);
    } else
      t === 27 ? (t = Ye, pr(e.type) ? (e = Rd, Rd = null, Ye = e) : Ye = t) : Ye = pt ? cn(e.stateNode.nextSibling) : null;
    return !0;
  }
  function Pr() {
    Ye = pt = null, De = !1;
  }
  function Ic() {
    var e = Zo;
    return e !== null && (Lt === null ? Lt = e : Lt.push.apply(
      Lt,
      e
    ), Zo = null), e;
  }
  function Ni(e) {
    Zo === null ? Zo = [e] : Zo.push(e);
  }
  var Bc = et(null), Lr = null, xo = null;
  function Jo(e, t, o) {
    Pe(Bc, t._currentValue), t._currentValue = o;
  }
  function bo(e) {
    e._currentValue = Bc.current, ze(Bc);
  }
  function tu(e, t, o) {
    for (; e !== null; ) {
      var a = e.alternate;
      if ((e.childLanes & t) !== t ? (e.childLanes |= t, a !== null && (a.childLanes |= t)) : a !== null && (a.childLanes & t) !== t && (a.childLanes |= t), e === o) break;
      e = e.return;
    }
  }
  function Gc(e, t, o, a) {
    var s = e.child;
    for (s !== null && (s.return = e); s !== null; ) {
      var f = s.dependencies;
      if (f !== null) {
        var v = s.child;
        f = f.firstContext;
        e: for (; f !== null; ) {
          var _ = f;
          f = s;
          for (var O = 0; O < t.length; O++)
            if (_.context === t[O]) {
              f.lanes |= o, _ = f.alternate, _ !== null && (_.lanes |= o), tu(
                f.return,
                o,
                e
              ), a || (v = null);
              break e;
            }
          f = _.next;
        }
      } else if (s.tag === 18) {
        if (v = s.return, v === null) throw Error(i(341));
        v.lanes |= o, f = v.alternate, f !== null && (f.lanes |= o), tu(v, o, e), v = null;
      } else
        s.tag === 13 && s.memoizedState !== null && s.memoizedState.dehydrated === null ? (s.lanes |= o, v = s.alternate, v !== null && (v.lanes |= o), tu(
          s.return,
          o,
          e
        ), v = s.child, v = v !== null ? v.sibling : null) : v = s.child;
      if (v !== null) v.return = s;
      else
        for (v = s; v !== null; ) {
          if (v === e) {
            v = null;
            break;
          }
          if (s = v.sibling, s !== null) {
            s.return = v.return, v = s;
            break;
          }
          v = v.return;
        }
      s = v;
    }
  }
  function Vr(e, t, o, a) {
    e = null;
    for (var s = t, f = !1; s !== null; ) {
      if (!f) {
        if ((s.flags & 524288) !== 0) f = !0;
        else if ((s.flags & 262144) !== 0) break;
      }
      if (s.tag === 10) {
        var v = s.alternate;
        if (v === null) throw Error(i(387));
        if (v = v.memoizedProps, v !== null) {
          var _ = s.type;
          Yt(s.pendingProps.value, v.value) || (e !== null ? e.push(_) : e = [_]);
        }
      } else if (s === fo.current) {
        if (v = s.alternate, v === null) throw Error(i(387));
        v.memoizedState.memoizedState !== s.memoizedState.memoizedState && (e !== null ? e.push(Xl) : e = [Xl]);
      }
      s = s.return;
    }
    return e !== null && Gc(
      t,
      e,
      o,
      a
    ), t.flags |= 262144, e !== null;
  }
  function nu(e) {
    for (e = e.firstContext; e !== null; ) {
      if (!Yt(
        e.context._currentValue,
        e.memoizedValue
      ))
        return !0;
      e = e.next;
    }
    return !1;
  }
  function Hr(e) {
    Lr = e, xo = null, e = e.dependencies, e !== null && (e.firstContext = null);
  }
  function St(e) {
    return yv(Lr, e);
  }
  function ou(e, t) {
    return Lr === null && Hr(e), yv(e, t);
  }
  function yv(e, t) {
    var o = t._currentValue;
    if (t = { context: t, memoizedValue: o, next: null }, xo === null) {
      if (e === null) throw Error(i(308));
      xo = t, e.dependencies = { lanes: 0, firstContext: t }, e.flags |= 524288;
    } else xo = xo.next = t;
    return o;
  }
  var A1 = typeof AbortController < "u" ? AbortController : function() {
    var e = [], t = this.signal = {
      aborted: !1,
      addEventListener: function(o, a) {
        e.push(a);
      }
    };
    this.abort = function() {
      t.aborted = !0, e.forEach(function(o) {
        return o();
      });
    };
  }, M1 = n.unstable_scheduleCallback, N1 = n.unstable_NormalPriority, ot = {
    $$typeof: de,
    Consumer: null,
    Provider: null,
    _currentValue: null,
    _currentValue2: null,
    _threadCount: 0
  };
  function Fc() {
    return {
      controller: new A1(),
      data: /* @__PURE__ */ new Map(),
      refCount: 0
    };
  }
  function ji(e) {
    e.refCount--, e.refCount === 0 && M1(N1, function() {
      e.controller.abort();
    });
  }
  function Sv(e, t) {
    if ((e.pendingLanes & 4194048) !== 0) {
      var o = e.transitionTypes;
      for (o === null && (o = e.transitionTypes = []), e = 0; e < t.length; e++) {
        var a = t[e];
        o.indexOf(a) === -1 && o.push(a);
      }
    }
  }
  var zi = null;
  function j1(e) {
    var t = e.transitionTypes;
    return e.transitionTypes = null, t;
  }
  var $i = null, qc = 0, Ur = 0, _l = null;
  function z1(e, t) {
    if ($i === null) {
      var o = $i = [];
      qc = 0, Ur = ud(), _l = {
        status: "pending",
        value: void 0,
        then: function(a) {
          o.push(a);
        }
      };
    }
    return qc++, t.then(xv, xv), t;
  }
  function xv() {
    if (--qc === 0 && (zi = null, $i !== null)) {
      _l !== null && (_l.status = "fulfilled");
      var e = $i;
      $i = null, Ur = 0, _l = null;
      for (var t = 0; t < e.length; t++) (0, e[t])();
    }
  }
  function $1(e, t) {
    var o = [], a = {
      status: "pending",
      value: null,
      reason: null,
      then: function(s) {
        o.push(s);
      }
    };
    return e.then(
      function() {
        a.status = "fulfilled", a.value = t;
        for (var s = 0; s < o.length; s++) (0, o[s])(t);
      },
      function(s) {
        for (a.status = "rejected", a.reason = s, s = 0; s < o.length; s++)
          (0, o[s])(void 0);
      }
    ), a;
  }
  var bv = re.S;
  re.S = function(e, t) {
    if (py = Bt(), typeof t == "object" && t !== null && typeof t.then == "function" && z1(e, t), zi !== null)
      for (var o = Gl; o !== null; )
        Sv(o, zi), o = o.next;
    if (o = e.types, o !== null) {
      for (var a = Gl; a !== null; )
        Sv(a, o), a = a.next;
      if (Ur !== 0) {
        a = zi, a === null && (a = zi = []);
        for (var s = 0; s < o.length; s++) {
          var f = o[s];
          a.indexOf(f) === -1 && a.push(f);
        }
      }
    }
    bv !== null && bv(e, t);
  };
  var Ir = et(null);
  function Yc() {
    var e = Ir.current;
    return e !== null ? e : qe.pooledCache;
  }
  function ru(e, t) {
    t === null ? Pe(Ir, Ir.current) : Pe(Ir, t.pool);
  }
  function Cv() {
    var e = Yc();
    return e === null ? null : { parent: ot._currentValue, pool: e };
  }
  var Rl = Error(i(460)), kc = Error(i(474)), lu = Error(i(542)), iu = { then: function() {
  } };
  function Ev(e) {
    return e = e.status, e === "fulfilled" || e === "rejected";
  }
  function wv(e, t, o) {
    switch (o = e[o], o === void 0 ? e.push(t) : o !== t && (t.then(zn, zn), t = o), t.status) {
      case "fulfilled":
        return t.value;
      case "rejected":
        throw e = t.reason, Rv(e), e === void 0 && !("reason" in t) ? Error(i(600)) : e;
      default:
        if (typeof t.status == "string") t.then(zn, zn);
        else {
          if (e = qe, e !== null && 100 < e.shellSuspendCounter)
            throw Error(i(482));
          e = t, e.status = "pending", e.then(
            function(a) {
              if (t.status === "pending") {
                var s = t;
                s.status = "fulfilled", s.value = a;
              }
            },
            function(a) {
              if (t.status === "pending") {
                var s = t;
                s.status = "rejected", s.reason = a;
              }
            }
          );
        }
        switch (t.status) {
          case "fulfilled":
            return t.value;
          case "rejected":
            throw e = t.reason, Rv(e), e;
        }
        throw Gr = t, Rl;
    }
  }
  function Br(e) {
    try {
      var t = e._init;
      return t(e._payload);
    } catch (o) {
      throw o !== null && typeof o == "object" && typeof o.then == "function" ? (Gr = o, Rl) : o;
    }
  }
  var Gr = null;
  function _v() {
    if (Gr === null) throw Error(i(459));
    var e = Gr;
    return Gr = null, e;
  }
  function Rv(e) {
    if (e === Rl || e === lu)
      throw Error(i(483));
  }
  var Tl = null, Pi = 0;
  function au(e) {
    var t = Pi;
    return Pi += 1, Tl === null && (Tl = []), wv(Tl, e, t);
  }
  function Wo(e, t) {
    t = t.props.ref, e.ref = t !== void 0 ? t : null;
  }
  function uu(e, t) {
    throw t.$$typeof === G ? Error(i(525)) : (e = Object.prototype.toString.call(t), Error(
      i(
        31,
        e === "[object Object]" ? "object with keys {" + Object.keys(t).join(", ") + "}" : e
      )
    ));
  }
  function Tv(e) {
    function t(L, M) {
      if (e) {
        var U = L.deletions;
        U === null ? (L.deletions = [M], L.flags |= 16) : U.push(M);
      }
    }
    function o(L, M) {
      if (!e) return null;
      for (; M !== null; )
        t(L, M), M = M.sibling;
      return null;
    }
    function a(L) {
      for (var M = /* @__PURE__ */ new Map(); L !== null; )
        L.key === null ? M.set(L.index, L) : M.set(L.key, L), L = L.sibling;
      return M;
    }
    function s(L, M) {
      return L = yo(L, M), L.index = 0, L.sibling = null, L;
    }
    function f(L, M, U) {
      return L.index = U, e ? (U = L.alternate, U !== null ? (U = U.index, U < M ? (L.flags |= 2, M) : U) : (L.flags |= 134217730, M)) : (L.flags |= 1048576, M);
    }
    function v(L) {
      return e && L.alternate === null && (L.flags |= 134217730), L;
    }
    function _(L, M, U, Y) {
      return M === null || M.tag !== 6 ? (M = Lc(U, L.mode, Y), M.return = L, M) : (M = s(M, U), M.return = L, M);
    }
    function O(L, M, U, Y) {
      var fe = U.type;
      return fe === ie ? (L = B(
        L,
        M,
        U.props.children,
        Y,
        U.key
      ), Wo(L, U), L) : M !== null && (M.elementType === fe || typeof fe == "object" && fe !== null && fe.$$typeof === ee && Br(fe) === M.type) ? (M = s(M, U.props), Wo(M, U), M.return = L, M) : (M = Qa(
        U.type,
        U.key,
        U.props,
        null,
        L.mode,
        Y
      ), Wo(M, U), M.return = L, M);
    }
    function V(L, M, U, Y) {
      return M === null || M.tag !== 4 || M.stateNode.containerInfo !== U.containerInfo || M.stateNode.implementation !== U.implementation ? (M = Vc(U, L.mode, Y), M.return = L, M) : (M = s(M, U.children || []), M.return = L, M);
    }
    function B(L, M, U, Y, fe) {
      return M === null || M.tag !== 7 ? (M = $r(
        U,
        L.mode,
        Y,
        fe
      ), M.return = L, M) : (M = s(M, U), M.return = L, M);
    }
    function K(L, M, U) {
      if (typeof M == "string" && M !== "" || typeof M == "number" || typeof M == "bigint")
        return M = Lc(
          "" + M,
          L.mode,
          U
        ), M.return = L, M;
      if (typeof M == "object" && M !== null) {
        switch (M.$$typeof) {
          case X:
            return U = Qa(
              M.type,
              M.key,
              M.props,
              null,
              L.mode,
              U
            ), Wo(U, M), U.return = L, U;
          case te:
            return M = Vc(
              M,
              L.mode,
              U
            ), M.return = L, M;
          case ee:
            return M = Br(M), K(L, M, U);
        }
        if (ne(M) || oe(M))
          return M = $r(
            M,
            L.mode,
            U,
            null
          ), M.return = L, M;
        if (typeof M.then == "function")
          return K(L, au(M), U);
        if (M.$$typeof === de)
          return K(
            L,
            ou(L, M),
            U
          );
        uu(L, M);
      }
      return null;
    }
    function P(L, M, U, Y) {
      var fe = M !== null ? M.key : null;
      if (typeof U == "string" && U !== "" || typeof U == "number" || typeof U == "bigint")
        return fe !== null ? null : _(L, M, "" + U, Y);
      if (typeof U == "object" && U !== null) {
        switch (U.$$typeof) {
          case X:
            return U.key === fe ? O(L, M, U, Y) : null;
          case te:
            return U.key === fe ? V(L, M, U, Y) : null;
          case ee:
            return U = Br(U), P(L, M, U, Y);
        }
        if (ne(U) || oe(U))
          return fe !== null ? null : B(L, M, U, Y, null);
        if (typeof U.then == "function")
          return P(
            L,
            M,
            au(U),
            Y
          );
        if (U.$$typeof === de)
          return P(
            L,
            M,
            ou(L, U),
            Y
          );
        uu(L, U);
      }
      return null;
    }
    function I(L, M, U, Y, fe) {
      if (typeof Y == "string" && Y !== "" || typeof Y == "number" || typeof Y == "bigint")
        return L = L.get(U) || null, _(M, L, "" + Y, fe);
      if (typeof Y == "object" && Y !== null) {
        switch (Y.$$typeof) {
          case X:
            return L = L.get(
              Y.key === null ? U : Y.key
            ) || null, O(M, L, Y, fe);
          case te:
            return L = L.get(
              Y.key === null ? U : Y.key
            ) || null, V(M, L, Y, fe);
          case ee:
            return Y = Br(Y), I(
              L,
              M,
              U,
              Y,
              fe
            );
        }
        if (ne(Y) || oe(Y))
          return L = L.get(U) || null, B(M, L, Y, fe, null);
        if (typeof Y.then == "function")
          return I(
            L,
            M,
            U,
            au(Y),
            fe
          );
        if (Y.$$typeof === de)
          return I(
            L,
            M,
            U,
            ou(M, Y),
            fe
          );
        uu(M, Y);
      }
      return null;
    }
    function le(L, M, U, Y) {
      for (var fe = null, je = null, me = M, Se = M = 0, it = null; me !== null && Se < U.length; Se++) {
        me.index > Se ? (it = me, me = null) : it = me.sibling;
        var $e = P(
          L,
          me,
          U[Se],
          Y
        );
        if ($e === null) {
          me === null && (me = it);
          break;
        }
        e && me && $e.alternate === null && t(L, me), M = f($e, M, Se), je === null ? fe = $e : je.sibling = $e, je = $e, me = it;
      }
      if (Se === U.length)
        return o(L, me), De && So(L, Se), fe;
      if (me === null) {
        for (; Se < U.length; Se++)
          me = K(L, U[Se], Y), me !== null && (M = f(
            me,
            M,
            Se
          ), je === null ? fe = me : je.sibling = me, je = me);
        return De && So(L, Se), fe;
      }
      for (me = a(me); Se < U.length; Se++)
        it = I(
          me,
          L,
          Se,
          U[Se],
          Y
        ), it !== null && (e && ($e = it.alternate, $e !== null && me.delete($e.key === null ? Se : $e.key)), M = f(
          it,
          M,
          Se
        ), je === null ? fe = it : je.sibling = it, je = it);
      return e && me.forEach(function(yr) {
        return t(L, yr);
      }), De && So(L, Se), fe;
    }
    function ge(L, M, U, Y) {
      if (U == null) throw Error(i(151));
      for (var fe = null, je = null, me = M, Se = M = 0, it = null, $e = U.next(); me !== null && !$e.done; Se++, $e = U.next()) {
        me.index > Se ? (it = me, me = null) : it = me.sibling;
        var yr = P(L, me, $e.value, Y);
        if (yr === null) {
          me === null && (me = it);
          break;
        }
        e && me && yr.alternate === null && t(L, me), M = f(yr, M, Se), je === null ? fe = yr : je.sibling = yr, je = yr, me = it;
      }
      if ($e.done)
        return o(L, me), De && So(L, Se), fe;
      if (me === null) {
        for (; !$e.done; Se++, $e = U.next())
          $e = K(L, $e.value, Y), $e !== null && (M = f($e, M, Se), je === null ? fe = $e : je.sibling = $e, je = $e);
        return De && So(L, Se), fe;
      }
      for (me = a(me); !$e.done; Se++, $e = U.next())
        $e = I(me, L, Se, $e.value, Y), $e !== null && (e && (it = $e.alternate, it !== null && me.delete(
          it.key === null ? Se : it.key
        )), M = f($e, M, Se), je === null ? fe = $e : je.sibling = $e, je = $e);
      return e && me.forEach(function(mR) {
        return t(L, mR);
      }), De && So(L, Se), fe;
    }
    function Te(L, M, U, Y) {
      if (typeof U == "object" && U !== null && U.type === ie && U.key === null && U.props.ref === void 0 && (U = U.props.children), typeof U == "object" && U !== null) {
        switch (U.$$typeof) {
          case X:
            e: {
              for (var fe = U.key; M !== null; ) {
                if (M.key === fe) {
                  if (fe = U.type, fe === ie) {
                    if (M.tag === 7) {
                      o(
                        L,
                        M.sibling
                      ), Y = s(
                        M,
                        U.props.children
                      ), Wo(Y, U), Y.return = L, L = Y;
                      break e;
                    }
                  } else if (M.elementType === fe || typeof fe == "object" && fe !== null && fe.$$typeof === ee && Br(fe) === M.type) {
                    o(
                      L,
                      M.sibling
                    ), Y = s(M, U.props), Wo(Y, U), Y.return = L, L = Y;
                    break e;
                  }
                  o(L, M);
                  break;
                } else t(L, M);
                M = M.sibling;
              }
              U.type === ie ? (Y = $r(
                U.props.children,
                L.mode,
                Y,
                U.key
              ), Wo(Y, U), Y.return = L, L = Y) : (Y = Qa(
                U.type,
                U.key,
                U.props,
                null,
                L.mode,
                Y
              ), Wo(Y, U), Y.return = L, L = Y);
            }
            return v(L);
          case te:
            e: {
              for (fe = U.key; M !== null; ) {
                if (M.key === fe)
                  if (M.tag === 4 && M.stateNode.containerInfo === U.containerInfo && M.stateNode.implementation === U.implementation) {
                    o(
                      L,
                      M.sibling
                    ), Y = s(M, U.children || []), Y.return = L, L = Y;
                    break e;
                  } else {
                    o(L, M);
                    break;
                  }
                else t(L, M);
                M = M.sibling;
              }
              Y = Vc(U, L.mode, Y), Y.return = L, L = Y;
            }
            return v(L);
          case ee:
            return U = Br(U), Te(
              L,
              M,
              U,
              Y
            );
        }
        if (ne(U))
          return le(
            L,
            M,
            U,
            Y
          );
        if (oe(U)) {
          if (fe = oe(U), typeof fe != "function") throw Error(i(150));
          return U = fe.call(U), ge(
            L,
            M,
            U,
            Y
          );
        }
        if (typeof U.then == "function")
          return Te(
            L,
            M,
            au(U),
            Y
          );
        if (U.$$typeof === de)
          return Te(
            L,
            M,
            ou(L, U),
            Y
          );
        uu(L, U);
      }
      return typeof U == "string" && U !== "" || typeof U == "number" || typeof U == "bigint" ? (U = "" + U, M !== null && M.tag === 6 ? (o(L, M.sibling), Y = s(M, U), Y.return = L, L = Y) : (o(L, M), Y = Lc(U, L.mode, Y), Y.return = L, L = Y), v(L)) : o(L, M);
    }
    return function(L, M, U, Y) {
      try {
        Pi = 0;
        var fe = Te(
          L,
          M,
          U,
          Y
        );
        return Tl = null, fe;
      } catch (me) {
        if (me === Rl || me === lu) throw me;
        var je = zt(29, me, null, L.mode);
        return je.lanes = Y, je.return = L, je;
      } finally {
      }
    };
  }
  var Fr = Tv(!0), Ov = Tv(!1), er = !1;
  function Kc(e) {
    e.updateQueue = {
      baseState: e.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, lanes: 0, hiddenCallbacks: null },
      callbacks: null
    };
  }
  function Xc(e, t) {
    e = e.updateQueue, t.updateQueue === e && (t.updateQueue = {
      baseState: e.baseState,
      firstBaseUpdate: e.firstBaseUpdate,
      lastBaseUpdate: e.lastBaseUpdate,
      shared: e.shared,
      callbacks: null
    });
  }
  function tr(e) {
    return { lane: e, tag: 0, payload: null, callback: null, next: null };
  }
  function nr(e, t, o) {
    var a = e.updateQueue;
    if (a === null) return null;
    if (a = a.shared, (Ve & 2) !== 0) {
      var s = a.pending;
      return s === null ? t.next = t : (t.next = s.next, s.next = t), a.pending = t, t = Za(e), fv(e, null, o), t;
    }
    return Xa(e, a, t, o), Za(e);
  }
  function Li(e, t, o) {
    if (t = t.updateQueue, t !== null && (t = t.shared, (o & 4194048) !== 0)) {
      var a = t.lanes;
      a &= e.pendingLanes, o |= a, t.lanes = o, mm(e, o);
    }
  }
  function Zc(e, t) {
    var o = e.updateQueue, a = e.alternate;
    if (a !== null && (a = a.updateQueue, o === a)) {
      var s = null, f = null;
      if (o = o.firstBaseUpdate, o !== null) {
        do {
          var v = {
            lane: o.lane,
            tag: o.tag,
            payload: o.payload,
            callback: null,
            next: null
          };
          f === null ? s = f = v : f = f.next = v, o = o.next;
        } while (o !== null);
        f === null ? s = f = t : f = f.next = t;
      } else s = f = t;
      o = {
        baseState: a.baseState,
        firstBaseUpdate: s,
        lastBaseUpdate: f,
        shared: a.shared,
        callbacks: a.callbacks
      }, e.updateQueue = o;
      return;
    }
    e = o.lastBaseUpdate, e === null ? o.firstBaseUpdate = t : e.next = t, o.lastBaseUpdate = t;
  }
  var Qc = !1;
  function Vi() {
    if (Qc) {
      var e = _l;
      if (e !== null) throw e;
    }
  }
  function Hi(e, t, o, a) {
    Qc = !1;
    var s = e.updateQueue;
    er = !1;
    var f = s.firstBaseUpdate, v = s.lastBaseUpdate, _ = s.shared.pending;
    if (_ !== null) {
      s.shared.pending = null;
      var O = _, V = O.next;
      O.next = null, v === null ? f = V : v.next = V, v = O;
      var B = e.alternate;
      B !== null && (B = B.updateQueue, _ = B.lastBaseUpdate, _ !== v && (_ === null ? B.firstBaseUpdate = V : _.next = V, B.lastBaseUpdate = O));
    }
    if (f !== null) {
      var K = s.baseState;
      v = 0, B = V = O = null, _ = f;
      do {
        var P = _.lane & -536870913, I = P !== _.lane;
        if (I ? (Ne & P) === P : (a & P) === P) {
          P !== 0 && P === Ur && (Qc = !0), B !== null && (B = B.next = {
            lane: 0,
            tag: _.tag,
            payload: _.payload,
            callback: null,
            next: null
          });
          e: {
            var le = e, ge = _;
            P = t;
            var Te = o;
            switch (ge.tag) {
              case 1:
                if (le = ge.payload, typeof le == "function") {
                  K = le.call(Te, K, P);
                  break e;
                }
                K = le;
                break e;
              case 3:
                le.flags = le.flags & -65537 | 128;
              case 0:
                if (le = ge.payload, P = typeof le == "function" ? le.call(Te, K, P) : le, P == null) break e;
                K = H({}, K, P);
                break e;
              case 2:
                er = !0;
            }
          }
          P = _.callback, P !== null && (e.flags |= 64, I && (e.flags |= 8192), I = s.callbacks, I === null ? s.callbacks = [P] : I.push(P));
        } else
          I = {
            lane: P,
            tag: _.tag,
            payload: _.payload,
            callback: _.callback,
            next: null
          }, B === null ? (V = B = I, O = K) : B = B.next = I, v |= P;
        if (_ = _.next, _ === null) {
          if (_ = s.shared.pending, _ === null)
            break;
          I = _, _ = I.next, I.next = null, s.lastBaseUpdate = I, s.shared.pending = null;
        }
      } while (!0);
      B === null && (O = K), s.baseState = O, s.firstBaseUpdate = V, s.lastBaseUpdate = B, f === null && (s.shared.lanes = 0), sr |= v, e.lanes = v, e.memoizedState = K;
    }
  }
  function Dv(e, t) {
    if (typeof e != "function")
      throw Error(i(191, e));
    e.call(t);
  }
  function Av(e, t) {
    var o = e.callbacks;
    if (o !== null)
      for (e.callbacks = null, e = 0; e < o.length; e++)
        Dv(o[e], t);
  }
  var or = et(null), su = et(0);
  function Mv(e, t) {
    e = Ro, Pe(su, e), Pe(or, t), Ro = e | t.baseLanes;
  }
  function Jc() {
    Pe(su, Ro), Pe(or, or.current);
  }
  function Wc() {
    Ro = su.current, ze(or), ze(su);
  }
  var xt = et(null), Rt = null;
  function rr(e) {
    var t = e.alternate;
    Pe(bt, bt.current & 1), Pe(xt, e), Rt === null && (t === null || or.current !== null || t.memoizedState !== null) && (Rt = e);
  }
  function ef(e) {
    Pe(bt, bt.current), Pe(xt, e), Rt === null && (Rt = e);
  }
  function Nv(e) {
    e.tag === 22 ? (Pe(bt, bt.current), Pe(xt, e), Rt === null && (Rt = e)) : lr();
  }
  function lr() {
    Pe(bt, bt.current), Pe(xt, xt.current);
  }
  function kt(e) {
    ze(xt), Rt === e && (Rt = null), ze(bt);
  }
  var bt = et(0);
  function Ui(e, t) {
    Pe(xt, xt.current), Pe(bt, t);
  }
  function tf(e) {
    ze(bt), ze(xt), Rt === e && (Rt = null);
  }
  function cu(e) {
    for (var t = e; t !== null; ) {
      if (t.tag === 13) {
        var o = t.memoizedState;
        if (o !== null && (o = o.dehydrated, o === null || wd(o) || _d(o)))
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
  var Co = 0, Re = null, Fe = null, rt = null, fu = !1, Ol = !1, qr = !1, du = 0, Ii = 0, Dl = null, P1 = 0;
  function Qe() {
    throw Error(i(321));
  }
  function nf(e, t) {
    if (t === null) return !1;
    for (var o = 0; o < t.length && o < e.length; o++)
      if (!Yt(e[o], t[o])) return !1;
    return !0;
  }
  function of(e, t, o, a, s, f) {
    return Co = f, Re = t, t.memoizedState = null, t.updateQueue = null, t.lanes = 0, re.H = e === null || e.memoizedState === null ? mh : vh, qr = !1, f = o(a, s), qr = !1, Ol && (f = zv(
      t,
      o,
      a,
      s
    )), jv(e), f;
  }
  function jv(e) {
    re.H = Su;
    var t = Fe !== null && Fe.next !== null;
    if (Co = 0, rt = Fe = Re = null, fu = !1, Ii = 0, Dl = null, t) throw Error(i(300));
    e === null || lt || (e = e.dependencies, e !== null && nu(e) && (lt = !0));
  }
  function zv(e, t, o, a) {
    Re = e;
    var s = 0;
    do {
      if (Ol && (Dl = null), Ii = 0, Ol = !1, 25 <= s) throw Error(i(301));
      if (s += 1, rt = Fe = null, e.updateQueue != null) {
        var f = e.updateQueue;
        f.lastEffect = null, f.events = null, f.stores = null, f.memoCache != null && (f.memoCache.index = 0);
      }
      re.H = F1, f = t(o, a);
    } while (Ol);
    return f;
  }
  function L1() {
    var e = re.H, t = e.useState()[0];
    return t = typeof t.then == "function" ? Bi(t) : t, e = e.useState()[0], (Fe !== null ? Fe.memoizedState : null) !== e && (Re.flags |= 1024), t;
  }
  function rf() {
    var e = du !== 0;
    return du = 0, e;
  }
  function lf(e, t, o) {
    t.updateQueue = e.updateQueue, t.flags &= -2053, e.lanes &= ~o;
  }
  function af(e) {
    if (fu) {
      for (e = e.memoizedState; e !== null; ) {
        var t = e.queue;
        t !== null && (t.pending = null), e = e.next;
      }
      fu = !1;
    }
    Co = 0, rt = Fe = Re = null, Ol = !1, Ii = du = 0, Dl = null;
  }
  function At() {
    var e = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null
    };
    return rt === null ? Re.memoizedState = rt = e : rt = rt.next = e, rt;
  }
  function tt() {
    if (Fe === null) {
      var e = Re.alternate;
      e = e !== null ? e.memoizedState : null;
    } else e = Fe.next;
    var t = rt === null ? Re.memoizedState : rt.next;
    if (t !== null)
      rt = t, Fe = e;
    else {
      if (e === null)
        throw Re.alternate === null ? Error(i(467)) : Error(i(310));
      Fe = e, e = {
        memoizedState: Fe.memoizedState,
        baseState: Fe.baseState,
        baseQueue: Fe.baseQueue,
        queue: Fe.queue,
        next: null
      }, rt === null ? Re.memoizedState = rt = e : rt = rt.next = e;
    }
    return rt;
  }
  function pu() {
    return { lastEffect: null, events: null, stores: null, memoCache: null };
  }
  function Bi(e) {
    var t = Ii;
    return Ii += 1, Dl === null && (Dl = []), e = wv(Dl, e, t), t = Re, (rt === null ? t.memoizedState : rt.next) === null && (t = t.alternate, re.H = t === null || t.memoizedState === null ? mh : vh), e;
  }
  function gu(e) {
    if (e !== null && typeof e == "object") {
      if (typeof e.then == "function") return Bi(e);
      if (e.$$typeof === q) return;
      if (e.$$typeof === de) return St(e);
    }
    throw Error(i(438, String(e)));
  }
  function uf(e) {
    var t = null, o = Re.updateQueue;
    if (o !== null && (t = o.memoCache), t == null) {
      var a = Re.alternate;
      a !== null && (a = a.updateQueue, a !== null && (a = a.memoCache, a != null && (t = {
        data: a.data.map(function(s) {
          return s.slice();
        }),
        index: 0
      })));
    }
    if (t == null && (t = { data: [], index: 0 }), o === null && (o = pu(), Re.updateQueue = o), o.memoCache = t, o = t.data[t.index], o === void 0)
      for (o = t.data[t.index] = Array(e), a = 0; a < e; a++)
        o[a] = pe;
    return t.index++, o;
  }
  function Eo(e, t) {
    return typeof t == "function" ? t(e) : t;
  }
  function mu(e) {
    var t = tt();
    return sf(t, Fe, e);
  }
  function sf(e, t, o) {
    var a = e.queue;
    if (a === null) throw Error(i(311));
    a.lastRenderedReducer = o;
    var s = e.baseQueue, f = a.pending;
    if (f !== null) {
      if (s !== null) {
        var v = s.next;
        s.next = f.next, f.next = v;
      }
      t.baseQueue = s = f, a.pending = null;
    }
    if (f = e.baseState, s === null) e.memoizedState = f;
    else {
      t = s.next;
      var _ = v = null, O = null, V = t, B = !1;
      do {
        var K = V.lane & -536870913;
        if (K !== V.lane ? (Ne & K) === K : (Co & K) === K) {
          var P = V.revertLane;
          if (P === 0)
            O !== null && (O = O.next = {
              lane: 0,
              revertLane: 0,
              gesture: null,
              action: V.action,
              hasEagerState: V.hasEagerState,
              eagerState: V.eagerState,
              next: null
            }), K === Ur && (B = !0);
          else if ((Co & P) === P) {
            V = V.next, P === Ur && (B = !0);
            continue;
          } else
            K = {
              lane: 0,
              revertLane: V.revertLane,
              gesture: null,
              action: V.action,
              hasEagerState: V.hasEagerState,
              eagerState: V.eagerState,
              next: null
            }, O === null ? (_ = O = K, v = f) : O = O.next = K, Re.lanes |= P, sr |= P;
          K = V.action, qr && o(f, K), f = V.hasEagerState ? V.eagerState : o(f, K);
        } else
          P = {
            lane: K,
            revertLane: V.revertLane,
            gesture: V.gesture,
            action: V.action,
            hasEagerState: V.hasEagerState,
            eagerState: V.eagerState,
            next: null
          }, O === null ? (_ = O = P, v = f) : O = O.next = P, Re.lanes |= K, sr |= K;
        V = V.next;
      } while (V !== null && V !== t);
      if (O === null ? v = f : O.next = _, !Yt(f, e.memoizedState) && (lt = !0, B && (o = _l, o !== null)))
        throw o;
      e.memoizedState = f, e.baseState = v, e.baseQueue = O, a.lastRenderedState = f;
    }
    return s === null && (a.lanes = 0), [e.memoizedState, a.dispatch];
  }
  function cf(e) {
    var t = tt(), o = t.queue;
    if (o === null) throw Error(i(311));
    o.lastRenderedReducer = e;
    var a = o.dispatch, s = o.pending, f = t.memoizedState;
    if (s !== null) {
      o.pending = null;
      var v = s = s.next;
      do
        f = e(f, v.action), v = v.next;
      while (v !== s);
      Yt(f, t.memoizedState) || (lt = !0), t.memoizedState = f, t.baseQueue === null && (t.baseState = f), o.lastRenderedState = f;
    }
    return [f, a];
  }
  function $v(e, t, o) {
    var a = Re, s = tt(), f = De;
    if (f) {
      if (o === void 0) throw Error(i(407));
      o = o();
    } else o = t();
    var v = !Yt(
      (Fe || s).memoizedState,
      o
    );
    if (v && (s.memoizedState = o, lt = !0), s = s.queue, pf(Vv.bind(null, a, s, e), [
      e
    ]), e = s.getSnapshot !== t || v || rt !== null && (rt.memoizedState.tag & 1) !== 0, Al(
      e ? 9 : 8,
      { destroy: void 0 },
      Lv.bind(null, a, s, o, t),
      null
    ), e) {
      if (a.flags |= 2048, qe === null) throw Error(i(349));
      f || (Co & 127) !== 0 || Pv(a, t, o);
    }
    return o;
  }
  function Pv(e, t, o) {
    e.flags |= 16384, e = { getSnapshot: t, value: o }, t = Re.updateQueue, t === null ? (t = pu(), Re.updateQueue = t, t.stores = [e]) : (o = t.stores, o === null ? t.stores = [e] : o.push(e));
  }
  function Lv(e, t, o, a) {
    t.value = o, t.getSnapshot = a, Hv(t) && Uv(e);
  }
  function Vv(e, t, o) {
    return o(function() {
      Hv(t) && Uv(e);
    });
  }
  function Hv(e) {
    var t = e.getSnapshot;
    e = e.value;
    try {
      var o = t();
      return !Yt(e, o);
    } catch {
      return !0;
    }
  }
  function Uv(e) {
    var t = zr(e, 2);
    t !== null && Vt(t, e, 2);
  }
  function ff(e) {
    var t = At();
    if (typeof e == "function") {
      var o = e;
      if (e = o(), qr) {
        Yo(!0);
        try {
          o();
        } finally {
          Yo(!1);
        }
      }
    }
    return t.memoizedState = t.baseState = e, t.queue = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Eo,
      lastRenderedState: e
    }, t;
  }
  function Iv(e, t, o, a) {
    return e.baseState = o, sf(
      e,
      Fe,
      typeof a == "function" ? a : Eo
    );
  }
  function V1(e, t, o, a, s) {
    if (yu(e)) throw Error(i(485));
    if (e = t.action, e !== null) {
      var f = {
        payload: s,
        action: e,
        next: null,
        isTransition: !0,
        status: "pending",
        value: null,
        reason: null,
        listeners: [],
        then: function(v) {
          f.listeners.push(v);
        }
      };
      re.T !== null ? o(!0) : f.isTransition = !1, a(f), o = t.pending, o === null ? (f.next = t.pending = f, Bv(t, f)) : (f.next = o.next, t.pending = o.next = f);
    }
  }
  function Bv(e, t) {
    var o = t.action, a = t.payload, s = e.state;
    if (t.isTransition) {
      var f = re.T, v = {};
      v.types = f !== null ? f.types : null, re.T = v;
      try {
        var _ = o(s, a), O = re.S;
        O !== null && O(v, _), Gv(e, t, _);
      } catch (V) {
        df(e, t, V);
      } finally {
        f !== null && v.types !== null && (f.types = v.types), re.T = f;
      }
    } else
      try {
        f = o(s, a), Gv(e, t, f);
      } catch (V) {
        df(e, t, V);
      }
  }
  function Gv(e, t, o) {
    o !== null && typeof o == "object" && typeof o.then == "function" ? o.then(
      function(a) {
        Fv(e, t, a);
      },
      function(a) {
        return df(e, t, a);
      }
    ) : Fv(e, t, o);
  }
  function Fv(e, t, o) {
    t.status = "fulfilled", t.value = o, qv(t), e.state = o, t = e.pending, t !== null && (o = t.next, o === t ? e.pending = null : (o = o.next, t.next = o, Bv(e, o)));
  }
  function df(e, t, o) {
    var a = e.pending;
    if (e.pending = null, a !== null) {
      a = a.next;
      do
        t.status = "rejected", t.reason = o, qv(t), t = t.next;
      while (t !== a);
    }
    e.action = null;
  }
  function qv(e) {
    e = e.listeners;
    for (var t = 0; t < e.length; t++) (0, e[t])();
  }
  function Yv(e, t) {
    return t;
  }
  function kv(e, t) {
    if (De) {
      var o = qe.formState;
      if (o !== null) {
        e: {
          var a = Re;
          if (De) {
            if (Ye) {
              t: {
                for (var s = Ye, f = un; s.nodeType !== 8; ) {
                  if (!f) {
                    s = null;
                    break t;
                  }
                  if (s = cn(
                    s.nextSibling
                  ), s === null) {
                    s = null;
                    break t;
                  }
                }
                f = s.data, s = f === "F!" || f === "F" ? s : null;
              }
              if (s) {
                Ye = cn(
                  s.nextSibling
                ), a = s.data === "F!";
                break e;
              }
            }
            Qo(a);
          }
          a = !1;
        }
        a && (t = o[0]);
      }
    }
    return o = At(), o.memoizedState = o.baseState = t, a = {
      pending: null,
      lanes: 0,
      dispatch: null,
      lastRenderedReducer: Yv,
      lastRenderedState: t
    }, o.queue = a, o = dh.bind(
      null,
      Re,
      a
    ), a.dispatch = o, a = ff(!1), f = yf.bind(
      null,
      Re,
      !1,
      a.queue
    ), a = At(), s = {
      state: t,
      dispatch: null,
      action: e,
      pending: null
    }, a.queue = s, o = V1.bind(
      null,
      Re,
      s,
      f,
      o
    ), s.dispatch = o, a.memoizedState = e, [t, o, !1];
  }
  function Kv(e) {
    var t = tt();
    return Xv(t, Fe, e);
  }
  function Xv(e, t, o) {
    if (t = sf(
      e,
      t,
      Yv
    )[0], e = mu(Eo)[0], typeof t == "object" && t !== null && typeof t.then == "function")
      try {
        var a = Bi(t);
      } catch (v) {
        throw v === Rl ? lu : v;
      }
    else a = t;
    t = tt();
    var s = t.queue, f = s.dispatch;
    return o !== t.memoizedState && (Re.flags |= 2048, Al(
      9,
      { destroy: void 0 },
      H1.bind(null, s, o),
      null
    )), [a, f, e];
  }
  function H1(e, t) {
    e.action = t;
  }
  function Zv(e) {
    var t = tt(), o = Fe;
    if (o !== null)
      return Xv(t, o, e);
    tt(), t = t.memoizedState, o = tt();
    var a = o.queue.dispatch;
    return o.memoizedState = e, [t, a, !1];
  }
  function Al(e, t, o, a) {
    return e = { tag: e, create: o, deps: a, inst: t, next: null }, t = Re.updateQueue, t === null && (t = pu(), Re.updateQueue = t), o = t.lastEffect, o === null ? t.lastEffect = e.next = e : (a = o.next, o.next = e, e.next = a, t.lastEffect = e), e;
  }
  function Qv() {
    return tt().memoizedState;
  }
  function vu(e, t, o, a) {
    var s = At();
    Re.flags |= e, s.memoizedState = Al(
      1 | t,
      { destroy: void 0 },
      o,
      a === void 0 ? null : a
    );
  }
  function hu(e, t, o, a) {
    var s = tt();
    a = a === void 0 ? null : a;
    var f = s.memoizedState.inst;
    Fe !== null && a !== null && nf(a, Fe.memoizedState.deps) ? s.memoizedState = Al(t, f, o, a) : (Re.flags |= e, s.memoizedState = Al(
      1 | t,
      f,
      o,
      a
    ));
  }
  function Jv(e, t) {
    vu(8390656, 8, e, t);
  }
  function pf(e, t) {
    hu(2048, 8, e, t);
  }
  function U1(e) {
    Re.flags |= 4;
    var t = Re.updateQueue;
    if (t === null)
      t = pu(), Re.updateQueue = t, t.events = [e];
    else {
      var o = t.events;
      o === null ? t.events = [e] : o.push(e);
    }
  }
  function Wv(e) {
    var t = tt().memoizedState;
    return U1({ ref: t, nextImpl: e }), function() {
      if ((Ve & 2) !== 0) throw Error(i(440));
      return t.impl.apply(void 0, arguments);
    };
  }
  function eh(e, t) {
    return hu(4, 2, e, t);
  }
  function th(e, t) {
    return hu(4, 4, e, t);
  }
  function nh(e, t) {
    if (typeof t == "function") {
      e = e();
      var o = t(e);
      return function() {
        typeof o == "function" ? o() : t(null);
      };
    }
    if (t != null)
      return e = e(), t.current = e, function() {
        t.current = null;
      };
  }
  function oh(e, t, o) {
    o = o != null ? o.concat([e]) : null, hu(4, 4, nh.bind(null, t, e), o);
  }
  function gf() {
  }
  function rh(e, t) {
    var o = tt();
    t = t === void 0 ? null : t;
    var a = o.memoizedState;
    return t !== null && nf(t, a[1]) ? a[0] : (o.memoizedState = [e, t], e);
  }
  function lh(e, t) {
    var o = tt();
    t = t === void 0 ? null : t;
    var a = o.memoizedState;
    if (t !== null && nf(t, a[1]))
      return a[0];
    if (a = e(), qr) {
      Yo(!0);
      try {
        e();
      } finally {
        Yo(!1);
      }
    }
    return o.memoizedState = [a, t], a;
  }
  function mf(e, t, o) {
    return o === void 0 || (Co & 1073741824) !== 0 && (Ne & 261930) === 0 ? e.memoizedState = t : (e.memoizedState = o, e = my(), Re.lanes |= e, sr |= e, o);
  }
  function ih(e, t, o, a) {
    return Yt(o, t) ? o : or.current !== null ? (e = mf(e, o, a), Yt(e, t) || (lt = !0), e) : (Co & 106) === 0 || (Co & 1073741824) !== 0 && (Ne & 261930) === 0 ? (lt = !0, e.memoizedState = o) : (e = my(), Re.lanes |= e, sr |= e, t);
  }
  function ah(e, t, o, a, s) {
    var f = ce.p;
    ce.p = f !== 0 && 8 > f ? f : 8;
    var v = re.T, _ = {};
    _.types = v !== null ? v.types : null, re.T = _, yf(e, !1, t, o);
    try {
      var O = s(), V = re.S;
      if (V !== null && V(_, O), O !== null && typeof O == "object" && typeof O.then == "function") {
        var B = $1(
          O,
          a
        );
        Gi(
          e,
          t,
          B,
          Qt(e)
        );
      } else
        Gi(
          e,
          t,
          a,
          Qt(e)
        );
    } catch (K) {
      Gi(
        e,
        t,
        { then: function() {
        }, status: "rejected", reason: K },
        Qt()
      );
    } finally {
      ce.p = f, v !== null && _.types !== null && (v.types = _.types), re.T = v;
    }
  }
  function I1() {
  }
  function vf(e, t, o, a) {
    if (e.tag !== 5) throw Error(i(476));
    var s = uh(e).queue;
    ah(
      e,
      s,
      t,
      ye,
      o === null ? I1 : function() {
        return sh(e), o(a);
      }
    );
  }
  function uh(e) {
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
        lastRenderedReducer: Eo,
        lastRenderedState: ye
      },
      next: null
    };
    var o = {};
    return t.next = {
      memoizedState: o,
      baseState: o,
      baseQueue: null,
      queue: {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: Eo,
        lastRenderedState: o
      },
      next: null
    }, e.memoizedState = t, e = e.alternate, e !== null && (e.memoizedState = t), t;
  }
  function sh(e) {
    var t = uh(e);
    t.next === null && (t = e.alternate.memoizedState), Gi(
      e,
      t.next.queue,
      {},
      Qt()
    );
  }
  function hf() {
    return St(Xl);
  }
  function ch() {
    return tt().memoizedState;
  }
  function fh() {
    return tt().memoizedState;
  }
  function B1(e) {
    for (var t = e.return; t !== null; ) {
      switch (t.tag) {
        case 24:
        case 3:
          var o = Qt();
          e = tr(o);
          var a = nr(t, e, o);
          a !== null && (Vt(a, t, o), Li(a, t, o)), t = { cache: Fc() }, e.payload = t;
          return;
      }
      t = t.return;
    }
  }
  function G1(e, t, o) {
    var a = Qt();
    o = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: o,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, yu(e) ? ph(t, o) : (o = $c(e, t, o, a), o !== null && (Vt(o, e, a), gh(o, t, a)));
  }
  function dh(e, t, o) {
    var a = Qt();
    Gi(e, t, o, a);
  }
  function Gi(e, t, o, a) {
    var s = {
      lane: a,
      revertLane: 0,
      gesture: null,
      action: o,
      hasEagerState: !1,
      eagerState: null,
      next: null
    };
    if (yu(e)) ph(t, s);
    else {
      var f = e.alternate;
      if (e.lanes === 0 && (f === null || f.lanes === 0) && (f = t.lastRenderedReducer, f !== null))
        try {
          var v = t.lastRenderedState, _ = f(v, o);
          if (s.hasEagerState = !0, s.eagerState = _, Yt(_, v))
            return Xa(e, t, s, 0), qe === null && Ka(), !1;
        } catch {
        } finally {
        }
      if (o = $c(e, t, s, a), o !== null)
        return Vt(o, e, a), gh(o, t, a), !0;
    }
    return !1;
  }
  function yf(e, t, o, a) {
    if (a = {
      lane: 2,
      revertLane: ud(),
      gesture: null,
      action: a,
      hasEagerState: !1,
      eagerState: null,
      next: null
    }, yu(e)) {
      if (t) throw Error(i(479));
    } else
      t = $c(
        e,
        o,
        a,
        2
      ), t !== null && Vt(t, e, 2);
  }
  function yu(e) {
    var t = e.alternate;
    return e === Re || t !== null && t === Re;
  }
  function ph(e, t) {
    Ol = fu = !0;
    var o = e.pending;
    o === null ? t.next = t : (t.next = o.next, o.next = t), e.pending = t;
  }
  function gh(e, t, o) {
    if ((o & 4194048) !== 0) {
      var a = t.lanes;
      a &= e.pendingLanes, o |= a, t.lanes = o, mm(e, o);
    }
  }
  var Su = {
    readContext: St,
    use: gu,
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
  }, mh = {
    readContext: St,
    use: gu,
    useCallback: function(e, t) {
      return At().memoizedState = [
        e,
        t === void 0 ? null : t
      ], e;
    },
    useContext: St,
    useEffect: Jv,
    useImperativeHandle: function(e, t, o) {
      o = o != null ? o.concat([e]) : null, vu(
        4194308,
        4,
        nh.bind(null, t, e),
        o
      );
    },
    useLayoutEffect: function(e, t) {
      return vu(4194308, 4, e, t);
    },
    useInsertionEffect: function(e, t) {
      vu(4, 2, e, t);
    },
    useMemo: function(e, t) {
      var o = At();
      t = t === void 0 ? null : t;
      var a = e();
      if (qr) {
        Yo(!0);
        try {
          e();
        } finally {
          Yo(!1);
        }
      }
      return o.memoizedState = [a, t], a;
    },
    useReducer: function(e, t, o) {
      var a = At();
      if (o !== void 0) {
        var s = o(t);
        if (qr) {
          Yo(!0);
          try {
            o(t);
          } finally {
            Yo(!1);
          }
        }
      } else s = t;
      return a.memoizedState = a.baseState = s, e = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: e,
        lastRenderedState: s
      }, a.queue = e, e = e.dispatch = G1.bind(
        null,
        Re,
        e
      ), [a.memoizedState, e];
    },
    useRef: function(e) {
      var t = At();
      return e = { current: e }, t.memoizedState = e;
    },
    useState: function(e) {
      e = ff(e);
      var t = e.queue, o = dh.bind(null, Re, t);
      return t.dispatch = o, [e.memoizedState, o];
    },
    useDebugValue: gf,
    useDeferredValue: function(e, t) {
      var o = At();
      return mf(o, e, t);
    },
    useTransition: function() {
      var e = ff(!1);
      return e = ah.bind(
        null,
        Re,
        e.queue,
        !0,
        !1
      ), At().memoizedState = e, [!1, e];
    },
    useSyncExternalStore: function(e, t, o) {
      var a = Re, s = At();
      if (De) {
        if (o === void 0)
          throw Error(i(407));
        o = o();
      } else {
        if (o = t(), qe === null)
          throw Error(i(349));
        (Ne & 127) !== 0 || Pv(a, t, o);
      }
      s.memoizedState = o;
      var f = { value: o, getSnapshot: t };
      return s.queue = f, Jv(Vv.bind(null, a, f, e), [
        e
      ]), a.flags |= 2048, Al(
        9,
        { destroy: void 0 },
        Lv.bind(
          null,
          a,
          f,
          o,
          t
        ),
        null
      ), o;
    },
    useId: function() {
      var e = At(), t = qe.identifierPrefix;
      if (De) {
        var o = Pn, a = $n;
        o = (a & ~(1 << 32 - Ft(a) - 1)).toString(32) + o, t = "_" + t + "R_" + o, o = du++, 0 < o && (t += "H" + o.toString(32)), t += "_";
      } else
        o = P1++, t = "_" + t + "r_" + o.toString(32) + "_";
      return e.memoizedState = t;
    },
    useHostTransitionStatus: hf,
    useFormState: kv,
    useActionState: kv,
    useOptimistic: function(e) {
      var t = At();
      t.memoizedState = t.baseState = e;
      var o = {
        pending: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: null,
        lastRenderedState: null
      };
      return t.queue = o, t = yf.bind(
        null,
        Re,
        !0,
        o
      ), o.dispatch = t, [e, t];
    },
    useMemoCache: uf,
    useCacheRefresh: function() {
      return At().memoizedState = B1.bind(
        null,
        Re
      );
    },
    useEffectEvent: function(e) {
      var t = At(), o = { impl: e };
      return t.memoizedState = o, function() {
        if ((Ve & 2) !== 0)
          throw Error(i(440));
        return o.impl.apply(void 0, arguments);
      };
    }
  }, vh = {
    readContext: St,
    use: gu,
    useCallback: rh,
    useContext: St,
    useEffect: pf,
    useImperativeHandle: oh,
    useInsertionEffect: eh,
    useLayoutEffect: th,
    useMemo: lh,
    useReducer: mu,
    useRef: Qv,
    useState: function() {
      return mu(Eo);
    },
    useDebugValue: gf,
    useDeferredValue: function(e, t) {
      var o = tt();
      return ih(
        o,
        Fe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = mu(Eo)[0], t = tt().memoizedState;
      return [
        typeof e == "boolean" ? e : Bi(e),
        t
      ];
    },
    useSyncExternalStore: $v,
    useId: ch,
    useHostTransitionStatus: hf,
    useFormState: Kv,
    useActionState: Kv,
    useOptimistic: function(e, t) {
      var o = tt();
      return Iv(o, Fe, e, t);
    },
    useMemoCache: uf,
    useCacheRefresh: fh,
    useEffectEvent: Wv
  }, F1 = {
    readContext: St,
    use: gu,
    useCallback: rh,
    useContext: St,
    useEffect: pf,
    useImperativeHandle: oh,
    useInsertionEffect: eh,
    useLayoutEffect: th,
    useMemo: lh,
    useReducer: cf,
    useRef: Qv,
    useState: function() {
      return cf(Eo);
    },
    useDebugValue: gf,
    useDeferredValue: function(e, t) {
      var o = tt();
      return Fe === null ? mf(o, e, t) : ih(
        o,
        Fe.memoizedState,
        e,
        t
      );
    },
    useTransition: function() {
      var e = cf(Eo)[0], t = tt().memoizedState;
      return [
        typeof e == "boolean" ? e : Bi(e),
        t
      ];
    },
    useSyncExternalStore: $v,
    useId: ch,
    useHostTransitionStatus: hf,
    useFormState: Zv,
    useActionState: Zv,
    useOptimistic: function(e, t) {
      var o = tt();
      return Fe !== null ? Iv(o, Fe, e, t) : (o.baseState = e, [e, o.queue.dispatch]);
    },
    useMemoCache: uf,
    useCacheRefresh: fh,
    useEffectEvent: Wv
  };
  function Sf(e, t, o, a) {
    t = e.memoizedState, o = o(a, t), o = o == null ? t : H({}, t, o), e.memoizedState = o, e.lanes === 0 && (e.updateQueue.baseState = o);
  }
  var xf = {
    enqueueSetState: function(e, t, o) {
      e = e._reactInternals;
      var a = Qt(), s = tr(a);
      s.payload = t, o != null && (s.callback = o), t = nr(e, s, a), t !== null && (Vt(t, e, a), Li(t, e, a));
    },
    enqueueReplaceState: function(e, t, o) {
      e = e._reactInternals;
      var a = Qt(), s = tr(a);
      s.tag = 1, s.payload = t, o != null && (s.callback = o), t = nr(e, s, a), t !== null && (Vt(t, e, a), Li(t, e, a));
    },
    enqueueForceUpdate: function(e, t) {
      e = e._reactInternals;
      var o = Qt(), a = tr(o);
      a.tag = 2, t != null && (a.callback = t), t = nr(e, a, o), t !== null && (Vt(t, e, o), Li(t, e, o));
    }
  };
  function hh(e, t, o, a, s, f, v) {
    return e = e.stateNode, typeof e.shouldComponentUpdate == "function" ? e.shouldComponentUpdate(a, f, v) : t.prototype && t.prototype.isPureReactComponent ? !Di(o, a) || !Di(s, f) : !0;
  }
  function yh(e, t, o, a) {
    e = t.state, typeof t.componentWillReceiveProps == "function" && t.componentWillReceiveProps(o, a), typeof t.UNSAFE_componentWillReceiveProps == "function" && t.UNSAFE_componentWillReceiveProps(o, a), t.state !== e && xf.enqueueReplaceState(t, t.state, null);
  }
  function Yr(e, t) {
    var o = t;
    if ("ref" in t) {
      o = {};
      for (var a in t)
        a !== "ref" && (o[a] = t[a]);
    }
    if (e = e.defaultProps) {
      o === t && (o = H({}, o));
      for (var s in e)
        o[s] === void 0 && (o[s] = e[s]);
    }
    return o;
  }
  function Sh(e) {
    ka(e);
  }
  function xh(e) {
    console.error(e);
  }
  function bh(e) {
    ka(e);
  }
  function xu(e, t) {
    try {
      var o = e.onUncaughtError;
      o(t.value, { componentStack: t.stack });
    } catch (a) {
      setTimeout(function() {
        throw a;
      });
    }
  }
  function Ch(e, t, o) {
    try {
      var a = e.onCaughtError;
      a(o.value, {
        componentStack: o.stack,
        errorBoundary: t.tag === 1 ? t.stateNode : null
      });
    } catch (s) {
      setTimeout(function() {
        throw s;
      });
    }
  }
  function bf(e, t, o) {
    return o = tr(o), o.tag = 3, o.payload = { element: null }, o.callback = function() {
      xu(e, t);
    }, o;
  }
  function Eh(e) {
    return e = tr(e), e.tag = 3, e;
  }
  function wh(e, t, o, a) {
    var s = o.type.getDerivedStateFromError;
    if (typeof s == "function") {
      var f = a.value;
      e.payload = function() {
        return s(f);
      }, e.callback = function() {
        Ch(t, o, a);
      };
    }
    var v = o.stateNode;
    v !== null && typeof v.componentDidCatch == "function" && (e.callback = function() {
      Ch(t, o, a), typeof s != "function" && (cr === null ? cr = /* @__PURE__ */ new Set([this]) : cr.add(this));
      var _ = a.stack;
      this.componentDidCatch(a.value, {
        componentStack: _ !== null ? _ : ""
      });
    });
  }
  function q1(e, t, o, a, s) {
    if (o.flags |= 32768, a !== null && typeof a == "object" && typeof a.then == "function") {
      if (t = o.alternate, t !== null && Vr(
        t,
        o,
        s,
        !0
      ), o = xt.current, o !== null) {
        switch (o.tag) {
          case 31:
          case 13:
          case 19:
            return Rt === null ? Iu() : o.alternate === null && Je === 0 && (Je = 3), o.flags &= -257, o.flags |= 65536, o.lanes = s, a === iu ? o.flags |= 16384 : (t = o.updateQueue, t === null ? o.updateQueue = /* @__PURE__ */ new Set([a]) : t.add(a), ld(e, a, s)), !1;
          case 22:
            return o.flags |= 65536, a === iu ? o.flags |= 16384 : (t = o.updateQueue, t === null ? (t = {
              transitions: null,
              markerInstances: null,
              retryQueue: /* @__PURE__ */ new Set([a])
            }, o.updateQueue = t) : (o = t.retryQueue, o === null ? t.retryQueue = /* @__PURE__ */ new Set([a]) : o.add(a)), ld(e, a, s)), !1;
        }
        throw Error(i(435, o.tag));
      }
      return ld(e, a, s), Iu(), !1;
    }
    if (De)
      return t = xt.current, t !== null ? ((t.flags & 65536) === 0 && (t.flags |= 256), t.flags |= 65536, t.lanes = s, a !== Uc && (e = Error(i(422), { cause: a }), Ni(rn(e, o)))) : (a !== Uc && (t = Error(i(423), {
        cause: a
      }), Ni(
        rn(t, o)
      )), e = e.current.alternate, e.flags |= 65536, s &= -s, e.lanes |= s, a = rn(a, o), s = bf(
        e.stateNode,
        a,
        s
      ), Zc(e, s), Je !== 4 && (Je = 2)), !1;
    var f = Error(i(520), { cause: a });
    if (f = rn(f, o), Qi === null ? Qi = [f] : Qi.push(f), Je !== 4 && (Je = 2), t === null) return !0;
    a = rn(a, o), o = t;
    do {
      switch (o.tag) {
        case 3:
          return o.flags |= 65536, e = s & -s, o.lanes |= e, e = bf(o.stateNode, a, e), Zc(o, e), !1;
        case 1:
          if (t = o.type, f = o.stateNode, (o.flags & 128) === 0 && (typeof t.getDerivedStateFromError == "function" || f !== null && typeof f.componentDidCatch == "function" && (cr === null || !cr.has(f))))
            return o.flags |= 65536, s &= -s, o.lanes |= s, s = Eh(s), wh(
              s,
              e,
              o,
              a
            ), Zc(o, s), !1;
          break;
        case 22:
          if (o.memoizedState !== null)
            return o.flags |= 65536, !1;
      }
      o = o.return;
    } while (o !== null);
    return !1;
  }
  var Cf = Error(i(461)), lt = !1;
  function st(e, t, o, a) {
    t.child = e === null ? Ov(t, null, o, a) : Fr(
      t,
      e.child,
      o,
      a
    );
  }
  function _h(e, t, o, a, s) {
    o = o.render;
    var f = t.ref;
    if ("ref" in a) {
      var v = {};
      for (var _ in a)
        _ !== "ref" && (v[_] = a[_]);
    } else v = a;
    return Hr(t), a = of(
      e,
      t,
      o,
      v,
      f,
      s
    ), _ = rf(), e !== null && !lt ? (lf(e, t, s), wo(e, t, s)) : (De && _ && Wa(t), t.flags |= 1, st(e, t, a, s), t.child);
  }
  function Rh(e, t, o, a, s) {
    if (e === null) {
      var f = o.type;
      return typeof f == "function" && !Pc(f) && f.defaultProps === void 0 && o.compare === null ? (t.tag = 15, t.type = f, Th(
        e,
        t,
        f,
        a,
        s
      )) : (e = Qa(
        o.type,
        null,
        a,
        t,
        t.mode,
        s
      ), e.ref = t.ref, e.return = t, t.child = e);
    }
    if (f = e.child, !Af(e, s)) {
      var v = f.memoizedProps;
      if (o = o.compare, o = o !== null ? o : Di, o(v, a) && e.ref === t.ref)
        return wo(e, t, s);
    }
    return t.flags |= 1, e = yo(f, a), e.ref = t.ref, e.return = t, t.child = e;
  }
  function Th(e, t, o, a, s) {
    if (e !== null) {
      var f = e.memoizedProps;
      if (Di(f, a) && e.ref === t.ref)
        if (lt = !1, t.pendingProps = a = f, Af(e, s))
          (e.flags & 131072) !== 0 && (lt = !0);
        else
          return t.lanes = e.lanes, wo(e, t, s);
    }
    return Ef(
      e,
      t,
      o,
      a,
      s
    );
  }
  function Oh(e, t, o, a) {
    var s = a.children, f = e !== null ? e.memoizedState : null;
    if (e === null && t.stateNode === null && (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), a.mode === "hidden") {
      if ((t.flags & 128) !== 0) {
        if (f = f !== null ? f.baseLanes | o : o, e !== null) {
          for (a = t.child = e.child, s = 0; a !== null; )
            s = s | a.lanes | a.childLanes, a = a.sibling;
          a = s & ~f;
        } else a = 0, t.child = null;
        return Dh(
          e,
          t,
          f,
          o,
          a
        );
      }
      if ((o & 536870912) !== 0)
        t.memoizedState = { baseLanes: 0, cachePool: null }, e !== null && ru(
          t,
          f !== null ? f.cachePool : null
        ), f !== null ? Mv(t, f) : Jc(), Nv(t);
      else
        return a = t.lanes = 536870912, Dh(
          e,
          t,
          f !== null ? f.baseLanes | o : o,
          o,
          a
        );
    } else
      f !== null ? (ru(t, f.cachePool), Mv(t, f), lr(), t.memoizedState = null) : (e !== null && ru(t, null), Jc(), lr());
    return st(e, t, s, o), t.child;
  }
  function Fi(e, t) {
    return e !== null && e.tag === 22 || t.stateNode !== null || (t.stateNode = {
      _visibility: 1,
      _pendingMarkers: null,
      _retryCache: null,
      _transitions: null
    }), t.sibling;
  }
  function Dh(e, t, o, a, s) {
    var f = Yc();
    return f = f === null ? null : { parent: ot._currentValue, pool: f }, t.memoizedState = {
      baseLanes: o,
      cachePool: f
    }, e !== null && ru(t, null), Jc(), Nv(t), e !== null && Vr(e, t, a, !0), t.childLanes = s, null;
  }
  function bu(e, t) {
    return t = Cu(
      { mode: t.mode, children: t.children },
      e.mode
    ), t.ref = e.ref, e.child = t, t.return = e, t;
  }
  function Ah(e, t, o) {
    return Fr(t, e.child, null, o), e = bu(t, t.pendingProps), e.flags |= 2, kt(t), t.memoizedState = null, e;
  }
  function Y1(e, t, o) {
    var a = t.pendingProps, s = (t.flags & 128) !== 0;
    if (t.flags &= -129, e === null) {
      if (De) {
        if (a.mode === "hidden")
          return e = bu(t, a), t.lanes = 536870912, e.memoizedState = { baseLanes: 0, cachePool: null }, Fi(null, e);
        if (ef(t), (e = Ye) ? (e = nS(
          e,
          un
        ), e = e !== null && e.data === "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Xo !== null ? { id: $n, overflow: Pn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, o = pv(e), o.return = t, t.child = o, pt = t, Ye = null)) : e = null, e === null) throw Qo(t);
        return t.lanes = 536870912, null;
      }
      return bu(t, a);
    }
    var f = e.memoizedState;
    if (f !== null) {
      var v = f.dehydrated;
      if (ef(t), s)
        if (t.flags & 256)
          t.flags &= -257, t = Ah(
            e,
            t,
            o
          );
        else if (t.memoizedState !== null)
          t.child = e.child, t.flags |= 128, t = null;
        else throw Error(i(558));
      else if (lt || Vr(e, t, o, !1), s = (o & e.childLanes) !== 0, lt || s) {
        if (or.current === null) {
          if (a = qe, a !== null && (v = vm(a, o), v !== 0 && v !== f.retryLane))
            throw f.retryLane = v, zr(e, v), Vt(a, e, v), Cf;
          Iu();
        }
        t = Ah(
          e,
          t,
          o
        );
      } else
        e = f.treeContext, Ye = cn(v.nextSibling), pt = t, De = !0, Zo = null, un = !1, e !== null && vv(t, e), t = bu(t, a), t.flags |= 134221824;
      return t;
    }
    return e = yo(e.child, {
      mode: a.mode,
      children: a.children
    }), e.ref = t.ref, t.child = e, e.return = t, e;
  }
  function Ml(e, t) {
    var o = t.ref;
    if (o === null)
      e !== null && e.ref !== null && (t.flags |= 4194816);
    else {
      if (typeof o != "function" && typeof o != "object")
        throw Error(i(284));
      (e === null || e.ref !== o) && (t.flags |= 4194816);
    }
  }
  function Ef(e, t, o, a, s) {
    return Hr(t), o = of(
      e,
      t,
      o,
      a,
      void 0,
      s
    ), a = rf(), e !== null && !lt ? (lf(e, t, s), wo(e, t, s)) : (De && a && Wa(t), t.flags |= 1, st(e, t, o, s), t.child);
  }
  function Mh(e, t, o, a, s, f) {
    return Hr(t), t.updateQueue = null, o = zv(
      t,
      a,
      o,
      s
    ), jv(e), a = rf(), e !== null && !lt ? (lf(e, t, f), wo(e, t, f)) : (De && a && Wa(t), t.flags |= 1, st(e, t, o, f), t.child);
  }
  function Nh(e, t, o, a, s) {
    if (Hr(t), t.stateNode === null) {
      var f = bl, v = o.contextType;
      typeof v == "object" && v !== null && (f = St(v)), f = new o(a, f), t.memoizedState = f.state !== null && f.state !== void 0 ? f.state : null, f.updater = xf, t.stateNode = f, f._reactInternals = t, f = t.stateNode, f.props = a, f.state = t.memoizedState, f.refs = {}, Kc(t), v = o.contextType, f.context = typeof v == "object" && v !== null ? St(v) : bl, f.state = t.memoizedState, v = o.getDerivedStateFromProps, typeof v == "function" && (Sf(
        t,
        o,
        v,
        a
      ), f.state = t.memoizedState), typeof o.getDerivedStateFromProps == "function" || typeof f.getSnapshotBeforeUpdate == "function" || typeof f.UNSAFE_componentWillMount != "function" && typeof f.componentWillMount != "function" || (v = f.state, typeof f.componentWillMount == "function" && f.componentWillMount(), typeof f.UNSAFE_componentWillMount == "function" && f.UNSAFE_componentWillMount(), v !== f.state && xf.enqueueReplaceState(f, f.state, null), Hi(t, a, f, s), Vi(), f.state = t.memoizedState), typeof f.componentDidMount == "function" && (t.flags |= 4194308), a = !0;
    } else if (e === null) {
      f = t.stateNode;
      var _ = t.memoizedProps, O = Yr(o, _);
      f.props = O;
      var V = f.context, B = o.contextType;
      v = bl, typeof B == "object" && B !== null && (v = St(B));
      var K = o.getDerivedStateFromProps;
      B = typeof K == "function" || typeof f.getSnapshotBeforeUpdate == "function", _ = t.pendingProps !== _, B || typeof f.UNSAFE_componentWillReceiveProps != "function" && typeof f.componentWillReceiveProps != "function" || (_ || V !== v) && yh(
        t,
        f,
        a,
        v
      ), er = !1;
      var P = t.memoizedState;
      f.state = P, Hi(t, a, f, s), Vi(), V = t.memoizedState, _ || P !== V || er ? (typeof K == "function" && (Sf(
        t,
        o,
        K,
        a
      ), V = t.memoizedState), (O = er || hh(
        t,
        o,
        O,
        a,
        P,
        V,
        v
      )) ? (B || typeof f.UNSAFE_componentWillMount != "function" && typeof f.componentWillMount != "function" || (typeof f.componentWillMount == "function" && f.componentWillMount(), typeof f.UNSAFE_componentWillMount == "function" && f.UNSAFE_componentWillMount()), typeof f.componentDidMount == "function" && (t.flags |= 4194308)) : (typeof f.componentDidMount == "function" && (t.flags |= 4194308), t.memoizedProps = a, t.memoizedState = V), f.props = a, f.state = V, f.context = v, a = O) : (typeof f.componentDidMount == "function" && (t.flags |= 4194308), a = !1);
    } else {
      f = t.stateNode, Xc(e, t), v = t.memoizedProps, B = Yr(o, v), f.props = B, K = t.pendingProps, P = f.context, V = o.contextType, O = bl, typeof V == "object" && V !== null && (O = St(V)), _ = o.getDerivedStateFromProps, (V = typeof _ == "function" || typeof f.getSnapshotBeforeUpdate == "function") || typeof f.UNSAFE_componentWillReceiveProps != "function" && typeof f.componentWillReceiveProps != "function" || (v !== K || P !== O) && yh(
        t,
        f,
        a,
        O
      ), er = !1, P = t.memoizedState, f.state = P, Hi(t, a, f, s), Vi();
      var I = t.memoizedState;
      v !== K || P !== I || er || e !== null && e.dependencies !== null && nu(e.dependencies) ? (typeof _ == "function" && (Sf(
        t,
        o,
        _,
        a
      ), I = t.memoizedState), (B = er || hh(
        t,
        o,
        B,
        a,
        P,
        I,
        O
      ) || e !== null && e.dependencies !== null && nu(e.dependencies)) ? (V || typeof f.UNSAFE_componentWillUpdate != "function" && typeof f.componentWillUpdate != "function" || (typeof f.componentWillUpdate == "function" && f.componentWillUpdate(a, I, O), typeof f.UNSAFE_componentWillUpdate == "function" && f.UNSAFE_componentWillUpdate(
        a,
        I,
        O
      )), typeof f.componentDidUpdate == "function" && (t.flags |= 4), typeof f.getSnapshotBeforeUpdate == "function" && (t.flags |= 1024)) : (typeof f.componentDidUpdate != "function" || v === e.memoizedProps && P === e.memoizedState || (t.flags |= 4), typeof f.getSnapshotBeforeUpdate != "function" || v === e.memoizedProps && P === e.memoizedState || (t.flags |= 1024), t.memoizedProps = a, t.memoizedState = I), f.props = a, f.state = I, f.context = O, a = B) : (typeof f.componentDidUpdate != "function" || v === e.memoizedProps && P === e.memoizedState || (t.flags |= 4), typeof f.getSnapshotBeforeUpdate != "function" || v === e.memoizedProps && P === e.memoizedState || (t.flags |= 1024), a = !1);
    }
    return f = a, Ml(e, t), a = (t.flags & 128) !== 0, f || a ? (f = t.stateNode, o = a && typeof o.getDerivedStateFromError != "function" ? null : f.render(), t.flags |= 1, e !== null && a ? (t.child = Fr(
      t,
      e.child,
      null,
      s
    ), t.child = Fr(
      t,
      null,
      o,
      s
    )) : st(e, t, o, s), t.memoizedState = f.state, e = t.child) : e = wo(
      e,
      t,
      s
    ), e;
  }
  function jh(e, t, o, a) {
    return Pr(), t.flags |= 256, st(e, t, o, a), t.child;
  }
  var wf = {
    dehydrated: null,
    treeContext: null,
    retryLane: 0,
    hydrationErrors: null
  };
  function _f(e) {
    return { baseLanes: e, cachePool: Cv() };
  }
  function Rf(e, t, o) {
    return e = e !== null ? e.childLanes & ~o : 0, t && (e |= Zt), e;
  }
  function zh(e, t, o) {
    var a = t.pendingProps, s = !1, f = (t.flags & 128) !== 0, v;
    if ((v = f) || (v = e !== null && e.memoizedState === null ? !1 : (bt.current & 2) !== 0), v && (s = !0, t.flags &= -129), v = (t.flags & 32) !== 0, t.flags &= -33, e === null) {
      if (De) {
        if (s ? rr(t) : lr(), (e = Ye) ? (e = nS(
          e,
          un
        ), e = e !== null && e.data !== "&" ? e : null, e !== null && (t.memoizedState = {
          dehydrated: e,
          treeContext: Xo !== null ? { id: $n, overflow: Pn } : null,
          retryLane: 536870912,
          hydrationErrors: null
        }, o = pv(e), o.return = t, t.child = o, pt = t, Ye = null)) : e = null, e === null) throw Qo(t);
        return _d(e) ? t.lanes = 32 : t.lanes = 536870912, null;
      }
      return f = a.children, a = a.fallback, s ? (lr(), s = t.mode, f = Cu(
        { mode: "hidden", children: f },
        s
      ), a = $r(
        a,
        s,
        o,
        null
      ), f.return = t, a.return = t, f.sibling = a, t.child = f, a = t.child, a.memoizedState = _f(o), a.childLanes = Rf(
        e,
        v,
        o
      ), t.memoizedState = wf, Fi(null, a)) : (rr(t), Tf(t, f));
    }
    var _ = e.memoizedState;
    if (_ !== null) {
      var O = _.dehydrated;
      if (O !== null)
        return k1(
          e,
          t,
          f,
          v,
          a,
          O,
          _,
          o
        );
    }
    return s ? (lr(), s = a.fallback, f = t.mode, _ = e.child, O = _.sibling, a = yo(_, {
      mode: "hidden",
      children: a.children
    }), a.subtreeFlags = _.subtreeFlags & 1206910976, O !== null ? s = yo(O, s) : (s = $r(
      s,
      f,
      o,
      null
    ), s.flags |= 2), s.return = t, a.return = t, a.sibling = s, t.child = a, Fi(null, a), a = t.child, s = e.child.memoizedState, s === null ? s = _f(o) : (f = s.cachePool, f !== null ? (_ = ot._currentValue, f = f.parent !== _ ? { parent: _, pool: _ } : f) : f = Cv(), s = {
      baseLanes: s.baseLanes | o,
      cachePool: f
    }), a.memoizedState = s, a.childLanes = Rf(
      e,
      v,
      o
    ), t.memoizedState = wf, Fi(e.child, a)) : (rr(t), o = e.child, e = o.sibling, o = yo(o, {
      mode: "visible",
      children: a.children
    }), o.return = t, o.sibling = null, e !== null && (v = t.deletions, v === null ? (t.deletions = [e], t.flags |= 16) : v.push(e)), t.child = o, t.memoizedState = null, o);
  }
  function Tf(e, t) {
    return t = Cu(
      { mode: "visible", children: t },
      e.mode
    ), t.return = e, e.child = t;
  }
  function Cu(e, t) {
    return e = zt(22, e, null, t), e.lanes = 0, e;
  }
  function Eu(e, t, o) {
    return Fr(t, e.child, null, o), e = Tf(
      t,
      t.pendingProps.children
    ), e.flags |= 2, t.memoizedState = null, e;
  }
  function k1(e, t, o, a, s, f, v, _) {
    if (o)
      return t.flags & 256 ? (rr(t), t.flags &= -257, Eu(
        e,
        t,
        _
      )) : t.memoizedState !== null ? (lr(), t.child = e.child, t.flags |= 128, null) : (lr(), f = s.fallback, v = t.mode, s = Cu(
        { mode: "visible", children: s.children },
        v
      ), f = $r(
        f,
        v,
        _,
        null
      ), f.flags |= 2, s.return = t, f.return = t, s.sibling = f, t.child = s, Fr(t, e.child, null, _), s = t.child, s.memoizedState = _f(_), s.childLanes = Rf(
        e,
        a,
        _
      ), t.memoizedState = wf, Fi(null, s));
    if (rr(t), _d(f)) {
      if (a = f.nextSibling && f.nextSibling.dataset, a) var O = a.dgst;
      return a = O, a !== "" && (s = Error(i(419)), s.stack = "", s.digest = a, Ni({ value: s, source: null, stack: null })), Eu(
        e,
        t,
        _
      );
    }
    if (lt || Vr(e, t, _, !1), a = (_ & e.childLanes) !== 0, lt || a) {
      if (or.current !== null)
        return Eu(
          e,
          t,
          _
        );
      if (a = qe, a !== null && (s = vm(
        a,
        _
      ), s !== 0 && s !== v.retryLane))
        throw v.retryLane = s, zr(e, s), Vt(a, e, s), Cf;
      return wd(f) || Iu(), Eu(
        e,
        t,
        _
      );
    }
    return wd(f) ? (t.flags |= 192, t.child = e.child, null) : (e = v.treeContext, Ye = cn(f.nextSibling), pt = t, De = !0, Zo = null, un = !1, e !== null && vv(t, e), t = Tf(
      t,
      s.children
    ), t.flags |= 134221824, t);
  }
  function $h(e, t, o) {
    e.lanes |= t;
    var a = e.alternate;
    a !== null && (a.lanes |= t), tu(e.return, t, o);
  }
  function Ph(e) {
    for (var t = null; e !== null; ) {
      var o = e.alternate;
      o !== null && cu(o) === null && (t = e), e = e.sibling;
    }
    return t;
  }
  function wu(e, t, o, a, s, f) {
    var v = e.memoizedState;
    v === null ? e.memoizedState = {
      isBackwards: t,
      rendering: null,
      renderingStartTime: 0,
      last: a,
      tail: o,
      tailMode: s,
      treeForkCount: f
    } : (v.isBackwards = t, v.rendering = null, v.renderingStartTime = 0, v.last = a, v.tail = o, v.tailMode = s, v.treeForkCount = f);
  }
  function Of(e) {
    var t = e.child;
    for (e.child = null; t !== null; ) {
      var o = t.sibling;
      t.sibling = e.child, e.child = t, t = o;
    }
  }
  function Df(e, t, o) {
    var a = t.pendingProps, s = a.revealOrder, f = a.tail;
    a = a.children;
    var v = bt.current;
    if (t.flags & 128)
      return Ui(t, v), null;
    var _ = (v & 2) !== 0;
    if (_ ? (v = v & 1 | 2, t.flags |= 128) : v &= 1, Ui(t, v), s === "backwards" && e !== null ? (Of(e), st(e, t, a, o), Of(e)) : st(e, t, a, o), a = De ? Mi : 0, !_ && e !== null && (e.flags & 128) !== 0)
      e: for (e = t.child; e !== null; ) {
        if (e.tag === 13)
          e.memoizedState !== null && $h(e, o, t);
        else if (e.tag === 19)
          $h(e, o, t);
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
    switch (s) {
      case "backwards":
        o = Ph(t.child), o === null ? (s = t.child, t.child = null) : (s = o.sibling, o.sibling = null, Of(t)), wu(
          t,
          !0,
          s,
          null,
          f,
          a
        );
        break;
      case "unstable_legacy-backwards":
        for (o = null, s = t.child, t.child = null; s !== null; ) {
          if (e = s.alternate, e !== null && cu(e) === null) {
            t.child = s;
            break;
          }
          e = s.sibling, s.sibling = o, o = s, s = e;
        }
        wu(
          t,
          !0,
          o,
          null,
          f,
          a
        );
        break;
      case "together":
        wu(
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
        o = Ph(t.child), o === null ? (s = t.child, t.child = null) : (s = o.sibling, o.sibling = null), wu(
          t,
          !1,
          s,
          o,
          f,
          a
        );
    }
    return t.child;
  }
  function Lh(e, t, o) {
    var a = t.pendingProps;
    return Jo(t, t.type, a.value), st(e, t, a.children, o), t.child;
  }
  function wo(e, t, o) {
    if (e !== null && (t.dependencies = e.dependencies), sr |= t.lanes, (o & t.childLanes) === 0)
      if (e !== null) {
        if (Vr(
          e,
          t,
          o,
          !1
        ), (o & t.childLanes) === 0)
          return null;
      } else return null;
    if (e !== null && t.child !== e.child)
      throw Error(i(153));
    if (t.child !== null) {
      for (e = t.child, o = yo(e, e.pendingProps), t.child = o, o.return = t; e.sibling !== null; )
        e = e.sibling, o = o.sibling = yo(e, e.pendingProps), o.return = t;
      o.sibling = null;
    }
    return t.child;
  }
  function Af(e, t) {
    return (e.lanes & t) !== 0 ? !0 : (e = e.dependencies, !!(e !== null && nu(e)));
  }
  function K1(e, t, o) {
    switch (t.tag) {
      case 3:
        Da(t, t.stateNode.containerInfo), Jo(t, ot, e.memoizedState.cache), Pr();
        break;
      case 27:
      case 5:
        nc(t);
        break;
      case 4:
        Da(t, t.stateNode.containerInfo);
        break;
      case 10:
        Jo(
          t,
          t.type,
          t.memoizedProps.value
        );
        break;
      case 31:
        if (t.memoizedState !== null)
          return t.flags |= 128, ef(t), null;
        break;
      case 13:
        var a = t.memoizedState;
        if (a !== null) {
          if (a.dehydrated !== null)
            return rr(t), t.flags |= 128, null;
          a = Vr(
            e,
            t,
            o,
            !1
          );
          var s = t.child.childLanes;
          return a || (o & s) !== 0 ? zh(e, t, o) : (rr(t), e = wo(
            e,
            t,
            o
          ), e !== null ? e.sibling : null);
        }
        rr(t);
        break;
      case 19:
        if (t.flags & 128)
          return Df(
            e,
            t,
            o
          );
        if (s = (e.flags & 128) !== 0, a = (o & t.childLanes) !== 0, a || (Vr(
          e,
          t,
          o,
          !1
        ), a = (o & t.childLanes) !== 0), s) {
          if (a)
            return Df(
              e,
              t,
              o
            );
          t.flags |= 128;
        }
        if (s = t.memoizedState, s !== null && (s.rendering = null, s.tail = null, s.lastEffect = null), Ui(t, bt.current), a) break;
        return null;
      case 22:
        return t.lanes = 0, Oh(
          e,
          t,
          o,
          t.pendingProps
        );
      case 24:
        Jo(t, ot, e.memoizedState.cache);
    }
    return wo(e, t, o);
  }
  function Vh(e, t, o) {
    if (e !== null)
      if (e.memoizedProps !== t.pendingProps)
        lt = !0;
      else {
        if (!Af(e, o) && (t.flags & 128) === 0)
          return lt = !1, K1(
            e,
            t,
            o
          );
        lt = (e.flags & 131072) !== 0;
      }
    else
      lt = !1, De && (t.flags & 1048576) !== 0 && mv(t, Mi, t.index);
    switch (t.lanes = 0, t.tag) {
      case 16:
        e: {
          var a = t.pendingProps;
          if (e = Br(t.elementType), t.type = e, typeof e == "function")
            Pc(e) ? (a = Yr(e, a), t.tag = 1, t = Nh(
              null,
              t,
              e,
              a,
              o
            )) : (t.tag = 0, t = Ef(
              null,
              t,
              e,
              a,
              o
            ));
          else {
            if (e != null) {
              var s = e.$$typeof;
              if (s === F) {
                t.tag = 11, t = _h(
                  null,
                  t,
                  e,
                  a,
                  o
                );
                break e;
              } else if (s === ue) {
                t.tag = 14, t = Rh(
                  null,
                  t,
                  e,
                  a,
                  o
                );
                break e;
              } else if (s === de) {
                t.tag = 10, t.type = e, t = Lh(
                  null,
                  t,
                  o
                );
                break e;
              }
            }
            throw t = he(e) || e, Error(i(306, t, ""));
          }
        }
        return t;
      case 0:
        return Ef(
          e,
          t,
          t.type,
          t.pendingProps,
          o
        );
      case 1:
        return a = t.type, s = Yr(
          a,
          t.pendingProps
        ), Nh(
          e,
          t,
          a,
          s,
          o
        );
      case 3:
        e: {
          if (Da(
            t,
            t.stateNode.containerInfo
          ), e === null) throw Error(i(387));
          a = t.pendingProps;
          var f = t.memoizedState;
          s = f.element, Xc(e, t), Hi(t, a, null, o);
          var v = t.memoizedState;
          if (a = v.cache, Jo(t, ot, a), a !== f.cache && Gc(
            t,
            [ot],
            o,
            !0
          ), Vi(), a = v.element, f.isDehydrated)
            if (f = {
              element: a,
              isDehydrated: !1,
              cache: v.cache
            }, t.updateQueue.baseState = f, t.memoizedState = f, t.flags & 256) {
              t = jh(
                e,
                t,
                a,
                o
              );
              break e;
            } else if (a !== s) {
              s = rn(
                Error(i(424)),
                t
              ), Ni(s), t = jh(
                e,
                t,
                a,
                o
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
              for (Ye = cn(e.firstChild), pt = t, De = !0, Zo = null, un = !0, o = Ov(
                t,
                null,
                a,
                o
              ), t.child = o; o; )
                o.flags = o.flags & -3 | 134221824, o = o.sibling;
            }
          else {
            if (Pr(), a === s) {
              t = wo(
                e,
                t,
                o
              );
              break e;
            }
            st(e, t, a, o);
          }
          t = t.child;
        }
        return t;
      case 26:
        return Ml(e, t), e === null ? (o = sS(
          t.type,
          null,
          t.pendingProps,
          null
        )) ? t.memoizedState = o : De || (t.stateNode = By(
          t.type,
          t.pendingProps,
          jn.current,
          t
        )) : t.memoizedState = sS(
          t.type,
          e.memoizedProps,
          t.pendingProps,
          e.memoizedState
        ), null;
      case 27:
        return nc(t), e === null && De && (a = t.stateNode = lS(
          t.type,
          t.pendingProps,
          jn.current
        ), pt = t, un = !0, s = Ye, pr(t.type) ? (Rd = s, Ye = cn(a.firstChild)) : Ye = s), st(
          e,
          t,
          t.pendingProps.children,
          o
        ), Ml(e, t), e === null && (t.flags |= 4194304), t.child;
      case 5:
        return e === null && De && ((s = a = Ye) && (a = B_(
          a,
          t.type,
          t.pendingProps,
          un
        ), a !== null ? (t.stateNode = a, pt = t, Ye = cn(a.firstChild), un = !1, s = !0) : s = !1), s || Qo(t)), nc(t), s = t.type, f = t.pendingProps, v = e !== null ? e.memoizedProps : null, a = f.children, hd(s, f) ? a = null : v !== null && hd(s, v) && (t.flags |= 32), t.memoizedState !== null && (s = of(
          e,
          t,
          L1,
          null,
          null,
          o
        ), Xl._currentValue = s), Ml(e, t), st(e, t, a, o), t.child;
      case 6:
        return e === null && De && ((e = o = Ye) && (o = G_(
          o,
          t.pendingProps,
          un
        ), o !== null ? (t.stateNode = o, pt = t, Ye = null, e = !0) : e = !1), e || Qo(t)), null;
      case 13:
        return zh(e, t, o);
      case 4:
        return Da(
          t,
          t.stateNode.containerInfo
        ), a = t.pendingProps, e === null ? t.child = Fr(
          t,
          null,
          a,
          o
        ) : st(e, t, a, o), t.child;
      case 11:
        return _h(
          e,
          t,
          t.type,
          t.pendingProps,
          o
        );
      case 7:
        return a = t.pendingProps, Ml(e, t), st(e, t, a, o), t.child;
      case 8:
        return st(
          e,
          t,
          t.pendingProps.children,
          o
        ), t.child;
      case 12:
        return st(
          e,
          t,
          t.pendingProps.children,
          o
        ), t.child;
      case 10:
        return Lh(e, t, o);
      case 9:
        return s = t.type._context, a = t.pendingProps.children, Hr(t), s = St(s), a = a(s), t.flags |= 1, st(e, t, a, o), t.child;
      case 14:
        return Rh(
          e,
          t,
          t.type,
          t.pendingProps,
          o
        );
      case 15:
        return Th(
          e,
          t,
          t.type,
          t.pendingProps,
          o
        );
      case 19:
        return Df(e, t, o);
      case 31:
        return Y1(e, t, o);
      case 22:
        return Oh(
          e,
          t,
          o,
          t.pendingProps
        );
      case 24:
        return Hr(t), a = St(ot), e === null ? (s = Yc(), s === null && (s = qe, f = Fc(), s.pooledCache = f, f.refCount++, f !== null && (s.pooledCacheLanes |= o), s = f), t.memoizedState = { parent: a, cache: s }, Kc(t), Jo(t, ot, s)) : ((e.lanes & o) !== 0 && (Xc(e, t), Hi(t, null, null, o), Vi()), s = e.memoizedState, f = t.memoizedState, s.parent !== a ? (s = { parent: a, cache: a }, t.memoizedState = s, t.lanes === 0 && (t.memoizedState = t.updateQueue.baseState = s), Jo(t, ot, a)) : (a = f.cache, Jo(t, ot, a), a !== s.cache && Gc(
          t,
          [ot],
          o,
          !0
        ))), st(
          e,
          t,
          t.pendingProps.children,
          o
        ), t.child;
      case 30:
        return t.stateNode === null && (t.stateNode = {
          autoName: null,
          paired: null,
          clones: null,
          ref: null
        }), a = t.pendingProps, a.name != null && a.name !== "auto" ? t.flags |= e === null ? 18882560 : 18874368 : De && Wa(t), e !== null && e.memoizedProps.name !== a.name ? t.flags |= 4194816 : Ml(e, t), st(e, t, a.children, o), t.child;
      case 29:
        throw t.pendingProps;
    }
    throw Error(i(156, t.tag));
  }
  function _o(e) {
    e.flags |= 4;
  }
  function Mf(e, t, o, a, s) {
    var f;
    if ((f = (e.mode & 32) !== 0) && (f = o === null ? pS(t, a) : pS(t, a) && (a.src !== o.src || a.srcSet !== o.srcSet)), f) {
      if (e.flags |= 16777216, (s & 335544128) === s)
        if (e.stateNode.complete) e.flags |= 8192;
        else if (Sy()) e.flags |= 8192;
        else
          throw Gr = iu, kc;
    } else e.flags &= -16777217;
  }
  function Hh(e, t) {
    if (t.type !== "stylesheet" || (t.state.loading & 4) !== 0)
      e.flags &= -16777217;
    else if (e.flags |= 16777216, !gS(t))
      if (Sy()) e.flags |= 8192;
      else
        throw Gr = iu, kc;
  }
  function _u(e, t) {
    t !== null && (e.flags |= 4), e.flags & 16384 && (t = e.tag !== 22 ? pm() : 536870912, e.lanes |= t, Pl |= t);
  }
  function qi(e, t) {
    if (!De)
      switch (e.tailMode) {
        case "visible":
          break;
        case "collapsed":
          for (var o = e.tail, a = null; o !== null; )
            o.alternate !== null && (a = o), o = o.sibling;
          a === null ? t || e.tail === null ? e.tail = null : e.tail.sibling = null : a.sibling = null;
          break;
        default:
          for (t = e.tail, o = null; t !== null; )
            t.alternate !== null && (o = t), t = t.sibling;
          o === null ? e.tail = null : o.sibling = null;
      }
  }
  function ke(e) {
    var t = e.alternate !== null && e.alternate.child === e.child, o = 0, a = 0;
    if (t)
      for (var s = e.child; s !== null; )
        o |= s.lanes | s.childLanes, a |= s.subtreeFlags & 1206910976, a |= s.flags & 1206910976, s.return = e, s = s.sibling;
    else
      for (s = e.child; s !== null; )
        o |= s.lanes | s.childLanes, a |= s.subtreeFlags, a |= s.flags, s.return = e, s = s.sibling;
    return e.subtreeFlags |= a, e.childLanes = o, t;
  }
  function X1(e, t, o) {
    var a = t.pendingProps;
    switch (Hc(t), t.tag) {
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return ke(t), null;
      case 1:
        return ke(t), null;
      case 3:
        return o = t.stateNode, a = null, e !== null && (a = e.memoizedState.cache), t.memoizedState.cache !== a && (t.flags |= 2048), bo(ot), ul(), o.pendingContext && (o.context = o.pendingContext, o.pendingContext = null), (e === null || e.child === null) && (wl(t) ? _o(t) : e === null || e.memoizedState.isDehydrated && (t.flags & 256) === 0 || (t.flags |= 1024, Ic())), ke(t), null;
      case 26:
        var s = t.type, f = t.memoizedState;
        return e === null ? (_o(t), f !== null ? (ke(t), Hh(t, f)) : (ke(t), Mf(
          t,
          s,
          null,
          a,
          o
        ))) : f ? f !== e.memoizedState ? (_o(t), ke(t), Hh(t, f)) : (ke(t), t.flags &= -16777217) : (e = e.memoizedProps, e !== a && _o(t), ke(t), Mf(
          t,
          s,
          e,
          a,
          o
        )), null;
      case 27:
        if (Aa(t), o = jn.current, s = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && _o(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(i(166));
            return ke(t), t.subtreeFlags &= -33554433, null;
          }
          e = tn.current, wl(t) ? hv(t) : (e = lS(s, a, o), t.stateNode = e, _o(t));
        }
        return ke(t), t.subtreeFlags &= -33554433, null;
      case 5:
        if (Aa(t), s = t.type, e !== null && t.stateNode != null)
          e.memoizedProps !== a && _o(t);
        else {
          if (!a) {
            if (t.stateNode === null)
              throw Error(i(166));
            return ke(t), t.subtreeFlags &= -33554433, null;
          }
          if (f = tn.current, wl(t))
            hv(t);
          else {
            var v = na(
              jn.current
            );
            switch (f) {
              case 1:
                f = v.createElementNS(
                  "http://www.w3.org/2000/svg",
                  s
                );
                break;
              case 2:
                f = v.createElementNS(
                  "http://www.w3.org/1998/Math/MathML",
                  s
                );
                break;
              default:
                switch (s) {
                  case "svg":
                    f = v.createElementNS(
                      "http://www.w3.org/2000/svg",
                      s
                    );
                    break;
                  case "math":
                    f = v.createElementNS(
                      "http://www.w3.org/1998/Math/MathML",
                      s
                    );
                    break;
                  case "script":
                    f = v.createElement("div"), f.innerHTML = "<script><\/script>", f = f.removeChild(
                      f.firstChild
                    );
                    break;
                  case "select":
                    f = typeof a.is == "string" ? v.createElement("select", {
                      is: a.is
                    }) : v.createElement("select"), a.multiple ? f.multiple = !0 : a.size && (f.size = a.size);
                    break;
                  default:
                    f = typeof a.is == "string" ? v.createElement(s, { is: a.is }) : v.createElement(s);
                }
            }
            f[yt] = t, f[jt] = a;
            e: for (v = t.child; v !== null; ) {
              if (v.tag === 5 || v.tag === 6)
                f.appendChild(v.stateNode);
              else if (v.tag !== 4 && v.tag !== 27 && v.child !== null) {
                v.child.return = v, v = v.child;
                continue;
              }
              if (v === t) break e;
              for (; v.sibling === null; ) {
                if (v.return === null || v.return === t)
                  break e;
                v = v.return;
              }
              v.sibling.return = v.return, v = v.sibling;
            }
            t.stateNode = f;
            e: switch (Et(f, s, a), s) {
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
            a && _o(t);
          }
        }
        return ke(t), t.subtreeFlags &= -33554433, Mf(
          t,
          t.type,
          e === null ? null : e.memoizedProps,
          t.pendingProps,
          o
        ), null;
      case 6:
        if (e && t.stateNode != null)
          e.memoizedProps !== a && _o(t);
        else {
          if (typeof a != "string" && t.stateNode === null)
            throw Error(i(166));
          if (e = jn.current, wl(t)) {
            if (e = t.stateNode, o = t.memoizedProps, a = null, s = pt, s !== null)
              switch (s.tag) {
                case 27:
                case 5:
                  a = s.memoizedProps;
              }
            e[yt] = t, e = !!(e.nodeValue === o || a !== null && a.suppressHydrationWarning === !0 || Vy(e.nodeValue, o)), e || Qo(t, !0);
          } else
            e = na(e).createTextNode(
              a
            ), e[yt] = t, t.stateNode = e;
        }
        return ke(t), null;
      case 31:
        if (o = t.memoizedState, e === null || e.memoizedState !== null) {
          if (a = wl(t), o !== null) {
            if (e === null) {
              if (!a) throw Error(i(318));
              if (e = t.memoizedState, e = e !== null ? e.dehydrated : null, !e) throw Error(i(557));
              e[yt] = t;
            } else
              Pr(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            ke(t), e = !1;
          } else
            o = Ic(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = o), e = !0;
          if (!e)
            return t.flags & 256 ? (kt(t), t) : (kt(t), null);
          if ((t.flags & 128) !== 0)
            throw Error(i(558));
        }
        return ke(t), null;
      case 13:
        if (a = t.memoizedState, e === null || e.memoizedState !== null && e.memoizedState.dehydrated !== null) {
          if (s = wl(t), a !== null && a.dehydrated !== null) {
            if (e === null) {
              if (!s) throw Error(i(318));
              if (s = t.memoizedState, s = s !== null ? s.dehydrated : null, !s) throw Error(i(317));
              s[yt] = t;
            } else
              Pr(), (t.flags & 128) === 0 && (t.memoizedState = null), t.flags |= 4;
            ke(t), s = !1;
          } else
            s = Ic(), e !== null && e.memoizedState !== null && (e.memoizedState.hydrationErrors = s), s = !0;
          if (!s)
            return t.flags & 256 ? (kt(t), t) : (kt(t), null);
        }
        return kt(t), (t.flags & 128) !== 0 ? (t.lanes = o, t) : (o = a !== null, e = e !== null && e.memoizedState !== null, o && (a = t.child, s = null, a.alternate !== null && a.alternate.memoizedState !== null && a.alternate.memoizedState.cachePool !== null && (s = a.alternate.memoizedState.cachePool.pool), f = null, a.memoizedState !== null && a.memoizedState.cachePool !== null && (f = a.memoizedState.cachePool.pool), f !== s && (a.flags |= 2048)), o !== e && o && (t.child.flags |= 8192), _u(t, t.updateQueue), ke(t), null);
      case 4:
        return ul(), e === null && dd(t.stateNode.containerInfo), t.flags |= 67108864, ke(t), null;
      case 10:
        return bo(t.type), ke(t), null;
      case 19:
        if (tf(t), a = t.memoizedState, a === null) return ke(t), null;
        if (s = (t.flags & 128) !== 0, f = a.rendering, f === null)
          if (s) qi(a, !1);
          else {
            if (Je !== 0 || e !== null && (e.flags & 128) !== 0)
              for (e = t.child; e !== null; ) {
                if (f = cu(e), f !== null) {
                  for (t.flags |= 128, qi(a, !1), e = f.updateQueue, t.updateQueue = e, _u(t, e), t.subtreeFlags = 0, e = o, o = t.child; o !== null; )
                    dv(o, e), o = o.sibling;
                  return Ui(
                    t,
                    bt.current & 1 | 2
                  ), De && So(t, a.treeForkCount), t.child;
                }
                e = e.sibling;
              }
            a.tail !== null && Bt() > Lu && (t.flags |= 128, s = !0, qi(a, !1), t.lanes = 4194304);
          }
        else {
          if (!s)
            if (e = cu(f), e !== null) {
              if (t.flags |= 128, s = !0, e = e.updateQueue, t.updateQueue = e, _u(t, e), qi(a, !0), a.tail === null && a.tailMode !== "collapsed" && a.tailMode !== "visible" && !f.alternate && !De)
                return ke(t), null;
            } else
              2 * Bt() - a.renderingStartTime > Lu && o !== 536870912 && (t.flags |= 128, s = !0, qi(a, !1), t.lanes = 4194304);
          a.isBackwards ? (f.sibling = t.child, t.child = f) : (e = a.last, e !== null ? e.sibling = f : t.child = f, a.last = f);
        }
        if (a.tail !== null) {
          e = a.tail;
          e: {
            for (o = e; o !== null; ) {
              if (o.alternate !== null) {
                o = !1;
                break e;
              }
              o = o.sibling;
            }
            o = !0;
          }
          return a.rendering = e, a.tail = e.sibling, a.renderingStartTime = Bt(), e.sibling = null, f = bt.current, f = s ? f & 1 | 2 : f & 1, a.tailMode === "visible" || a.tailMode === "collapsed" || !o || De ? Ui(t, f) : (o = f, Pe(xt, t), Pe(bt, o), Rt === null && (Rt = t)), De && So(t, a.treeForkCount), e;
        }
        return ke(t), null;
      case 22:
      case 23:
        return kt(t), Wc(), a = t.memoizedState !== null, e !== null ? e.memoizedState !== null !== a && (t.flags |= 8192) : a && (t.flags |= 8192), a ? (o & 536870912) !== 0 && (t.flags & 128) === 0 && (ke(t), t.subtreeFlags & 6 && (t.flags |= 8192)) : ke(t), o = t.updateQueue, o !== null && _u(t, o.retryQueue), o = null, e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (o = e.memoizedState.cachePool.pool), a = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (a = t.memoizedState.cachePool.pool), a !== o && (t.flags |= 2048), e !== null && ze(Ir), null;
      case 24:
        return o = null, e !== null && (o = e.memoizedState.cache), t.memoizedState.cache !== o && (t.flags |= 2048), bo(ot), ke(t), null;
      case 25:
        return null;
      case 30:
        return t.flags |= 33554432, ke(t), null;
    }
    throw Error(i(156, t.tag));
  }
  function Z1(e, t) {
    switch (Hc(t), t.tag) {
      case 1:
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 3:
        return bo(ot), ul(), e = t.flags, (e & 65536) !== 0 && (e & 128) === 0 ? (t.flags = e & -65537 | 128, t) : null;
      case 26:
      case 27:
      case 5:
        return Aa(t), null;
      case 31:
        if (t.memoizedState !== null) {
          if (kt(t), t.alternate === null)
            throw Error(i(340));
          Pr();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 13:
        if (kt(t), e = t.memoizedState, e !== null && e.dehydrated !== null) {
          if (t.alternate === null)
            throw Error(i(340));
          Pr();
        }
        return e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 19:
        return tf(t), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, e = t.memoizedState, e !== null && (e.rendering = null, e.tail = null), t.flags |= 4, t) : null;
      case 4:
        return ul(), null;
      case 10:
        return bo(t.type), null;
      case 22:
      case 23:
        return kt(t), Wc(), e !== null && ze(Ir), e = t.flags, e & 65536 ? (t.flags = e & -65537 | 128, t) : null;
      case 24:
        return bo(ot), null;
      case 25:
        return null;
      default:
        return null;
    }
  }
  function Uh(e, t) {
    switch (Hc(t), t.tag) {
      case 3:
        bo(ot), ul();
        break;
      case 26:
      case 27:
      case 5:
        Aa(t);
        break;
      case 4:
        ul();
        break;
      case 31:
        t.memoizedState !== null && kt(t);
        break;
      case 13:
        kt(t);
        break;
      case 19:
        tf(t);
        break;
      case 10:
        bo(t.type);
        break;
      case 22:
      case 23:
        kt(t), Wc(), e !== null && ze(Ir);
        break;
      case 24:
        bo(ot);
    }
  }
  function Yi(e, t) {
    try {
      var o = t.updateQueue, a = o !== null ? o.lastEffect : null;
      if (a !== null) {
        var s = a.next;
        o = s;
        do {
          if ((o.tag & e) === e) {
            a = void 0;
            var f = o.create, v = o.inst;
            a = f(), v.destroy = a;
          }
          o = o.next;
        } while (o !== s);
      }
    } catch (_) {
      Ie(t, t.return, _);
    }
  }
  function ir(e, t, o) {
    try {
      var a = t.updateQueue, s = a !== null ? a.lastEffect : null;
      if (s !== null) {
        var f = s.next;
        a = f;
        do {
          if ((a.tag & e) === e) {
            var v = a.inst, _ = v.destroy;
            if (_ !== void 0) {
              v.destroy = void 0, s = t;
              var O = o, V = _;
              try {
                V();
              } catch (B) {
                Ie(
                  s,
                  O,
                  B
                );
              }
            }
          }
          a = a.next;
        } while (a !== f);
      }
    } catch (B) {
      Ie(t, t.return, B);
    }
  }
  function Ih(e) {
    var t = e.updateQueue;
    if (t !== null) {
      var o = e.stateNode;
      try {
        Av(t, o);
      } catch (a) {
        Ie(e, e.return, a);
      }
    }
  }
  function Bh(e, t, o) {
    o.props = Yr(
      e.type,
      e.memoizedProps
    ), o.state = e.memoizedState;
    try {
      o.componentWillUnmount();
    } catch (a) {
      Ie(e, t, a);
    }
  }
  function Ln(e, t) {
    try {
      var o = e.ref;
      if (o !== null) {
        switch (e.tag) {
          case 26:
          case 27:
          case 5:
            var a = e.stateNode;
            break;
          case 30:
            var s = e.stateNode, f = vo(e.memoizedProps, s);
            (s.ref === null || s.ref.name !== f) && (s.ref = Xy(f)), a = s.ref;
            break;
          case 7:
            if (e.stateNode === null) {
              var v = new Jt(e);
              h(
                e.child,
                !1,
                U_,
                v,
                void 0,
                void 0
              ), e.stateNode = v;
            }
            a = e.stateNode;
            break;
          default:
            a = e.stateNode;
        }
        typeof o == "function" ? e.refCleanup = o(a) : o.current = a;
      }
    } catch (_) {
      Ie(e, t, _);
    }
  }
  function Ct(e, t) {
    var o = e.ref, a = e.refCleanup;
    if (o !== null)
      if (typeof a == "function")
        try {
          a();
        } catch (s) {
          Ie(e, t, s);
        } finally {
          e.refCleanup = null, e = e.alternate, e != null && (e.refCleanup = null);
        }
      else if (typeof o == "function")
        try {
          o(null);
        } catch (s) {
          Ie(e, t, s);
        }
      else o.current = null;
  }
  function Ru(e, t) {
    if ((e.tag === 5 || e.tag === 27 || e.tag === 6) && e.alternate === null && t !== null)
      for (var o = 0; o < t.length; o++)
        tS(
          e.stateNode,
          t[o]
        );
  }
  function Gh(e) {
    for (var t = e.return; t !== null && (jf(t) && tS(e.stateNode, t.stateNode), !Nf(t)); )
      t = t.return;
  }
  function ki(e) {
    for (var t = e.return; t !== null && (jf(t) && I_(e.stateNode, t.stateNode), !Nf(t)); )
      t = t.return;
  }
  function Nf(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 27;
  }
  function jf(e) {
    return e && e.tag === 7 && e.stateNode !== null;
  }
  function zf(e) {
    var t = e.type, o = e.memoizedProps, a = e.stateNode;
    try {
      e: switch (t) {
        case "button":
        case "input":
        case "select":
        case "textarea":
          o.autoFocus && a.focus();
          break e;
        case "img":
          o.src ? a.src = o.src : o.srcSet && (a.srcset = o.srcSet);
      }
    } catch (s) {
      Ie(e, e.return, s);
    }
  }
  function $f(e, t, o) {
    try {
      var a = e.stateNode;
      C_(a, e.type, o, t), a[jt] = t;
    } catch (s) {
      Ie(e, e.return, s);
    }
  }
  function Fh(e) {
    return e.tag === 5 || e.tag === 3 || e.tag === 26 || e.tag === 27 && pr(e.type) || e.tag === 4;
  }
  function Pf(e) {
    e: for (; ; ) {
      for (; e.sibling === null; ) {
        if (e.return === null || Fh(e.return)) return null;
        e = e.return;
      }
      for (e.sibling.return = e.return, e = e.sibling; e.tag !== 5 && e.tag !== 6 && e.tag !== 18; ) {
        if (e.tag === 27 && pr(e.type) || e.flags & 2 || e.child === null || e.tag === 4) continue e;
        e.child.return = e, e = e.child;
      }
      if (!(e.flags & 2)) return e.stateNode;
    }
  }
  function Lf(e, t, o, a) {
    var s = e.tag;
    if (s === 5 || s === 6)
      s = e.stateNode, t ? (o.nodeType === 9 ? o.body : o.nodeName === "HTML" ? o.ownerDocument.body : o).insertBefore(s, t) : (t = o.nodeType === 9 ? o.body : o.nodeName === "HTML" ? o.ownerDocument.body : o, t.appendChild(s), o = o._reactRootContainer, o != null || t.onclick !== null || (t.onclick = zn)), Ru(e, a), Le = !0;
    else if (s !== 4 && (s === 27 && (Ru(e, a), a = null, pr(e.type) && (o = e.stateNode, t = null)), e = e.child, e !== null))
      for (Lf(
        e,
        t,
        o,
        a
      ), e = e.sibling; e !== null; )
        Lf(
          e,
          t,
          o,
          a
        ), e = e.sibling;
  }
  function Tu(e, t, o, a) {
    var s = e.tag;
    if (s === 5 || s === 6)
      s = e.stateNode, t ? o.insertBefore(s, t) : o.appendChild(s), Ru(e, a), Le = !0;
    else if (s !== 4 && (s === 27 && (Ru(e, a), a = null, pr(e.type) && (o = e.stateNode)), e = e.child, e !== null))
      for (Tu(
        e,
        t,
        o,
        a
      ), e = e.sibling; e !== null; )
        Tu(
          e,
          t,
          o,
          a
        ), e = e.sibling;
  }
  function qh(e) {
    var t = e.stateNode, o = e.memoizedProps;
    try {
      for (var a = e.type, s = t.attributes; s.length; )
        t.removeAttributeNode(s[0]);
      Et(t, a, o), t[yt] = e, t[jt] = o;
    } catch (f) {
      Ie(e, e.return, f);
    }
  }
  var Ou = !1, Kt = null;
  function Yh(e) {
    (e.tag === 30 || (e.subtreeFlags & 33554432) !== 0) && (Ou = !0);
  }
  var Vn = null;
  function kh() {
    var e = Vn;
    return Vn = null, e;
  }
  var $t = 0;
  function Nl(e, t, o, a, s) {
    return $t = 0, Kh(
      e.child,
      t,
      o,
      a,
      s
    );
  }
  function Kh(e, t, o, a, s) {
    for (var f = !1; e !== null; ) {
      if (e.tag === 5) {
        var v = e.stateNode;
        if (a !== null) {
          var _ = xd(v);
          a.push(_), _.view && (f = !0);
        } else
          f || xd(v).view && (f = !0);
        Ou = !0, ky(
          v,
          $t === 0 ? t : t + "_" + $t,
          o
        ), $t++;
      } else (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && s || Kh(
        e.child,
        t,
        o,
        a,
        s
      ) && (f = !0));
      e = e.sibling;
    }
    return f;
  }
  function Hn(e, t) {
    for (; e !== null; )
      e.tag === 5 ? Ky(e.stateNode, e.memoizedProps) : (e.tag !== 22 || e.memoizedState === null) && (e.tag === 30 && t || Hn(
        e.child,
        t
      )), e = e.sibling;
  }
  function Du(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if ((e.tag !== 22 || e.memoizedState === null) && (Du(e), e.tag === 30 && (e.flags & 18874368) !== 0 && e.stateNode.paired)) {
          var t = e.memoizedProps;
          if (t.name == null || t.name === "auto")
            throw Error(i(544));
          var o = t.name;
          t = ho(t.default, t.share), t !== "none" && (Nl(
            e,
            o,
            t,
            null,
            !1
          ) || Hn(e.child, !1));
        }
        e = e.sibling;
      }
  }
  function Vf(e, t) {
    if (e.tag === 30) {
      var o = e.stateNode, a = e.memoizedProps, s = vo(a, o), f = ho(
        a.default,
        o.paired ? a.share : a.enter
      );
      f !== "none" ? Nl(e, s, f, null, !1) ? (Du(e), o.paired || t || Ul(e, a.onEnter)) : Hn(e.child, !1) : Du(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Vf(e, t), e = e.sibling;
    else Du(e);
  }
  function Hf(e) {
    if (Kt !== null && Kt.size !== 0) {
      var t = Kt;
      if ((e.subtreeFlags & 18874368) !== 0)
        for (e = e.child; e !== null; ) {
          if (e.tag !== 22 || e.memoizedState === null) {
            if (e.tag === 30 && (e.flags & 18874368) !== 0) {
              var o = e.memoizedProps, a = o.name;
              if (a != null && a !== "auto") {
                var s = t.get(a);
                if (s !== void 0) {
                  var f = ho(
                    o.default,
                    o.share
                  );
                  if (f !== "none" && (Nl(
                    e,
                    a,
                    f,
                    null,
                    !1
                  ) ? (f = e.stateNode, s.paired = f, f.paired = s, Ul(e, o.onShare)) : Hn(e.child, !1)), t.delete(a), t.size === 0) break;
                }
              }
            }
            Hf(e);
          }
          e = e.sibling;
        }
    }
  }
  function Uf(e) {
    if (e.tag === 30) {
      var t = e.memoizedProps, o = vo(t, e.stateNode), a = Kt !== null ? Kt.get(o) : void 0, s = ho(
        t.default,
        a !== void 0 ? t.share : t.exit
      );
      s !== "none" && (Nl(e, o, s, null, !1) ? a !== void 0 ? (s = e.stateNode, a.paired = s, s.paired = a, Kt.delete(o), Ul(e, t.onShare)) : Ul(e, t.onExit) : Hn(e.child, !1)), Kt !== null && Hf(e);
    } else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Uf(e), e = e.sibling;
    else
      Kt !== null && Hf(e);
  }
  function Xh(e) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var t = e.memoizedProps, o = vo(t, e.stateNode);
        t = ho(t.default, t.update), e.flags &= -5, t !== "none" && Nl(
          e,
          o,
          t,
          e.memoizedState = [],
          !1
        );
      } else
        (e.subtreeFlags & 33554432) !== 0 && Xh(e);
      e = e.sibling;
    }
  }
  function If(e) {
    if ((e.subtreeFlags & 18874368) !== 0)
      for (e = e.child; e !== null; ) {
        if (e.tag !== 22 || e.memoizedState === null) {
          if (e.tag === 30 && (e.flags & 18874368) !== 0) {
            var t = e.stateNode;
            t.paired !== null && (t.paired = null, Hn(e.child, !1));
          }
          If(e);
        }
        e = e.sibling;
      }
  }
  function Au(e) {
    if (e.tag === 30)
      e.stateNode.paired = null, Hn(e.child, !1), If(e);
    else if ((e.subtreeFlags & 33554432) !== 0)
      for (e = e.child; e !== null; )
        Au(e), e = e.sibling;
    else If(e);
  }
  function Zh(e) {
    for (e = e.child; e !== null; )
      e.tag === 30 ? Hn(e.child, !1) : (e.subtreeFlags & 33554432) !== 0 && Zh(e), e = e.sibling;
  }
  function Bf(e, t, o, a, s, f, v) {
    for (var _ = !1; t !== null; ) {
      if (t.tag === 5) {
        var O = t.stateNode;
        if (f !== null && $t < f.length) {
          var V = f[$t], B = xd(O);
          (V.view || B.view) && (_ = !0);
          var K;
          if (K = (e.flags & 4) === 0)
            if (B.clip) K = !0;
            else {
              K = V.rect;
              var P = B.rect;
              K = K.y !== P.y || K.x !== P.x || K.height !== P.height || K.width !== P.width;
            }
          K && (e.flags |= 4), B.abs ? B = !V.abs : (V = V.rect, B = B.rect, B = V.height !== B.height || V.width !== B.width), B && (e.flags |= 32);
        } else e.flags |= 32;
        (e.flags & 4) !== 0 && ky(
          O,
          $t === 0 ? o : o + "_" + $t,
          s
        ), _ && (e.flags & 4) !== 0 || (Vn === null && (Vn = []), Vn.push(
          O,
          $t === 0 ? a : a + "_" + $t,
          t.memoizedProps
        )), $t++;
      } else (t.tag !== 22 || t.memoizedState === null) && (t.tag === 30 && v ? e.flags |= t.flags & 32 : Bf(
        e,
        t.child,
        o,
        a,
        s,
        f,
        v
      ) && (_ = !0));
      t = t.sibling;
    }
    return _;
  }
  function Qh(e, t) {
    for (e = e.child; e !== null; ) {
      if (e.tag === 30) {
        var o = e.memoizedProps, a = e.stateNode, s = vo(o, a), f = ho(o.default, o.update), v;
        v = e.memoizedState, e.memoizedState = null, a = e;
        var _ = e.child;
        $t = 0, s = Bf(
          a,
          _,
          s,
          s,
          f,
          v,
          !1
        ), (e.flags & 4) !== 0 && s && Ul(e, o.onUpdate);
      } else
        (e.subtreeFlags & 33554432) !== 0 && Qh(e);
      e = e.sibling;
    }
  }
  var gt = !1, He = !1, Un = !1, Gf = !1, Jh = typeof WeakSet == "function" ? WeakSet : Set, mt = null, In = !1, Ki = !1, Mu = !1, Ff = !1;
  function Q1(e, t, o) {
    if (e = e.containerInfo, md = Zl, e = nv(e), Dc(e)) {
      if ("selectionStart" in e)
        var a = {
          start: e.selectionStart,
          end: e.selectionEnd
        };
      else
        e: {
          a = (a = e.ownerDocument) && a.defaultView || window;
          var s = a.getSelection && a.getSelection();
          if (s && s.rangeCount !== 0) {
            a = s.anchorNode;
            var f = s.anchorOffset, v = s.focusNode;
            s = s.focusOffset;
            try {
              a.nodeType, v.nodeType;
            } catch {
              a = null;
              break e;
            }
            var _ = 0, O = -1, V = -1, B = 0, K = 0, P = e, I = null;
            t: for (; ; ) {
              for (var le; P !== a || f !== 0 && P.nodeType !== 3 || (O = _ + f), P !== v || s !== 0 && P.nodeType !== 3 || (V = _ + s), P.nodeType === 3 && (_ += P.nodeValue.length), (le = P.firstChild) !== null; )
                I = P, P = le;
              for (; ; ) {
                if (P === e) break t;
                if (I === a && ++B === f && (O = _), I === v && ++K === s && (V = _), (le = P.nextSibling) !== null) break;
                P = I, I = P.parentNode;
              }
              P = le;
            }
            a = O === -1 || V === -1 ? null : { start: O, end: V };
          } else a = null;
        }
      a = a || { start: 0, end: 0 };
    } else a = null;
    for (vd = { focusedElem: e, selectionRange: a }, Zl = !1, o = (o & 335544064) === o, mt = t, t = o ? 9270 : 1024; mt !== null; ) {
      if (e = mt, o && (a = e.deletions, a !== null))
        for (f = 0; f < a.length; f++)
          o && Uf(a[f]);
      if (e.alternate === null && (e.flags & 2) !== 0)
        o && Yh(e), Nu(o);
      else {
        if (e.tag === 22) {
          if (a = e.alternate, e.memoizedState !== null) {
            a !== null && a.memoizedState === null && o && Uf(a), Nu(o);
            continue;
          } else if (a !== null && a.memoizedState !== null) {
            o && Yh(e), Nu(o);
            continue;
          }
        }
        a = e.child, (e.subtreeFlags & t) !== 0 && a !== null ? (a.return = e, mt = a) : (o && Xh(e), Nu(o));
      }
    }
    Kt = null;
  }
  function Nu(e) {
    for (; mt !== null; ) {
      var t = mt, o = e, a = t.alternate, s = t.flags;
      switch (t.tag) {
        case 0:
        case 11:
        case 15:
          break;
        case 1:
          if ((s & 1024) !== 0 && a !== null) {
            o = void 0, s = a.memoizedProps, a = a.memoizedState;
            var f = t.stateNode;
            try {
              var v = Yr(
                t.type,
                s
              );
              o = f.getSnapshotBeforeUpdate(
                v,
                a
              ), f.__reactInternalSnapshotBeforeUpdate = o;
            } catch (_) {
              Ie(t, t.return, _);
            }
          }
          break;
        case 3:
          if ((s & 1024) !== 0) {
            if (a = t.stateNode.containerInfo, o = a.nodeType, o === 9)
              Ed(a);
            else if (o === 1)
              switch (a.nodeName) {
                case "HEAD":
                case "HTML":
                case "BODY":
                  Ed(a);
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
          o && a !== null && (o = vo(
            a.memoizedProps,
            a.stateNode
          ), s = t.memoizedProps, s = ho(s.default, s.update), s !== "none" && Nl(
            a,
            o,
            s,
            a.memoizedState = [],
            !0
          ));
          break;
        default:
          if ((s & 1024) !== 0) throw Error(i(163));
      }
      if (a = t.sibling, a !== null) {
        a.return = t.return, mt = a;
        break;
      }
      mt = t.return;
    }
  }
  function Wh(e, t, o) {
    var a = o.flags;
    switch (o.tag) {
      case 0:
      case 11:
      case 15:
        Bn(e, o), a & 4 && Yi(5, o);
        break;
      case 1:
        if (Bn(e, o), a & 4)
          if (e = o.stateNode, t === null)
            try {
              e.componentDidMount();
            } catch (v) {
              Ie(o, o.return, v);
            }
          else {
            var s = Yr(
              o.type,
              t.memoizedProps
            );
            t = t.memoizedState;
            try {
              e.componentDidUpdate(
                s,
                t,
                e.__reactInternalSnapshotBeforeUpdate
              );
            } catch (v) {
              Ie(
                o,
                o.return,
                v
              );
            }
          }
        a & 64 && Ih(o), a & 512 && Ln(o, o.return);
        break;
      case 3:
        if (Bn(e, o), a & 64 && (e = o.updateQueue, e !== null)) {
          if (t = null, o.child !== null)
            switch (o.child.tag) {
              case 27:
              case 5:
                t = o.child.stateNode;
                break;
              case 1:
                t = o.child.stateNode;
            }
          try {
            Av(e, t);
          } catch (v) {
            Ie(o, o.return, v);
          }
        }
        break;
      case 27:
        t === null && a & 4 && qh(o);
      case 26:
      case 5:
        Bn(e, o), t === null && a & 4 && zf(o), a & 512 && Ln(o, o.return);
        break;
      case 12:
        Bn(e, o);
        break;
      case 31:
        Bn(e, o), a & 4 && oy(e, o);
        break;
      case 13:
        Bn(e, o), a & 4 && ry(e, o), a & 64 && (e = o.memoizedState, e !== null && (e = e.dehydrated, e !== null && (o = s_.bind(
          null,
          o
        ), F_(e, o))));
        break;
      case 22:
        if (a = o.memoizedState !== null || gt, !a) {
          var f = t !== null && t.memoizedState !== null || He;
          t = gt, s = He, gt = a, (He = f) && !s ? (a = 2, (o.subtreeFlags & 8772) !== 0 && (a |= 1), wn(
            e,
            o,
            a
          )) : Bn(e, o), gt = t, He = s;
        }
        break;
      case 30:
        Bn(e, o), a & 512 && Ln(o, o.return);
        break;
      case 7:
        a & 512 && Ln(o, o.return);
      default:
        Bn(e, o);
    }
  }
  function qf(e, t) {
    for (e = e.child; e !== null; )
      ey(e, t), e = e.sibling;
  }
  function ey(e, t) {
    switch (e.tag) {
      case 5:
      case 26:
        try {
          var o = e.stateNode;
          if (t) {
            var a = o.style;
            typeof a.setProperty == "function" ? a.setProperty("display", "none", "important") : a.display = "none";
          } else {
            var s = e.stateNode, f = e.memoizedProps.style, v = f != null && f.hasOwnProperty("display") ? f.display : null;
            s.style.display = v == null || typeof v == "boolean" ? "" : ("" + v).trim();
          }
        } catch (O) {
          Ie(e, e.return, O);
        }
        Yf(e, t);
        break;
      case 6:
        try {
          e.stateNode.nodeValue = t ? "" : e.memoizedProps, Le = !0;
        } catch (O) {
          Ie(e, e.return, O);
        }
        break;
      case 18:
        try {
          var _ = e.stateNode;
          t ? Yy(_, !0) : Yy(e.stateNode, !1);
        } catch (O) {
          Ie(e, e.return, O);
        }
        break;
      case 22:
      case 23:
        e.memoizedState === null && qf(e, t);
        break;
      default:
        qf(e, t);
    }
  }
  function Yf(e, t) {
    if (e.subtreeFlags & 67108864)
      for (e = e.child; e !== null; ) {
        e: {
          var o = e, a = t;
          switch (o.tag) {
            case 4:
              ey(o, a);
              break e;
            case 22:
              o.memoizedState === null && Yf(o, a);
              break e;
            default:
              Yf(o, a);
          }
        }
        e = e.sibling;
      }
  }
  function ty(e) {
    var t = e.alternate;
    t !== null && (e.alternate = null, ty(t)), e.child = null, e.deletions = null, e.sibling = null, e.tag === 5 && (t = e.stateNode, t !== null && La(t)), e.stateNode = null, e.return = null, e.dependencies = null, e.memoizedProps = null, e.memoizedState = null, e.pendingProps = null, e.stateNode = null, e.updateQueue = null;
  }
  var Xe = null, Pt = !1;
  function Cn(e, t, o) {
    for (o = o.child; o !== null; )
      ny(e, t, o), o = o.sibling;
  }
  function ny(e, t, o) {
    if (Gt && typeof Gt.onCommitFiberUnmount == "function")
      try {
        Gt.onCommitFiberUnmount(hi, o);
      } catch {
      }
    switch (o.tag) {
      case 26:
        He || Ct(o, t), Cn(
          e,
          t,
          o
        ), o.memoizedState ? o.memoizedState.count-- : o.stateNode && !He && (o = o.stateNode, o.parentNode.removeChild(o));
        break;
      case 27:
        He || Ct(o, t), ki(o);
        var a = Xe, s = Pt;
        pr(o.type) && (Xe = o.stateNode, Pt = !1), Cn(
          e,
          t,
          o
        ), iS(
          o.stateNode,
          o.type,
          o.memoizedProps
        ), Xe = a, Pt = s;
        break;
      case 5:
        He || Ct(o, t), ki(o);
      case 6:
        if (o.tag === 6 && ki(o), a = Xe, s = Pt, Xe = null, Cn(
          e,
          t,
          o
        ), Xe = a, Pt = s, Xe !== null)
          if (Pt)
            try {
              (Xe.nodeType === 9 ? Xe.body : Xe.nodeName === "HTML" ? Xe.ownerDocument.body : Xe).removeChild(o.stateNode), Le = !0;
            } catch (f) {
              Ie(
                o,
                t,
                f
              );
            }
          else
            try {
              Xe.removeChild(o.stateNode), Le = !0;
            } catch (f) {
              Ie(
                o,
                t,
                f
              );
            }
        break;
      case 18:
        Xe !== null && (Pt ? (e = Xe, qy(
          e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e,
          o.stateNode
        ), Ql(e)) : qy(Xe, o.stateNode));
        break;
      case 4:
        a = Xe, s = Pt, Xe = o.stateNode.containerInfo, Pt = !0, Cn(
          e,
          t,
          o
        ), Xe = a, Pt = s;
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        ir(2, o, t), He || ir(4, o, t), Cn(
          e,
          t,
          o
        );
        break;
      case 1:
        He || (Ct(o, t), a = o.stateNode, typeof a.componentWillUnmount == "function" && Bh(
          o,
          t,
          a
        )), Cn(
          e,
          t,
          o
        );
        break;
      case 21:
        Cn(
          e,
          t,
          o
        );
        break;
      case 22:
        He = (a = He) || o.memoizedState !== null, Cn(
          e,
          t,
          o
        ), He = a;
        break;
      case 30:
        Ct(o, t), Cn(
          e,
          t,
          o
        );
        break;
      case 7:
        He || Ct(o, t), Cn(
          e,
          t,
          o
        );
        break;
      default:
        Cn(
          e,
          t,
          o
        );
    }
  }
  function oy(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null))) {
      e = e.dehydrated;
      try {
        Ql(e);
      } catch (o) {
        Ie(t, t.return, o);
      }
    }
  }
  function ry(e, t) {
    if (t.memoizedState === null && (e = t.alternate, e !== null && (e = e.memoizedState, e !== null && (e = e.dehydrated, e !== null))))
      try {
        Ql(e);
      } catch (o) {
        Ie(t, t.return, o);
      }
  }
  function J1(e) {
    switch (e.tag) {
      case 31:
      case 13:
      case 19:
        var t = e.stateNode;
        return t === null && (t = e.stateNode = new Jh()), t;
      case 22:
        return e = e.stateNode, t = e._retryCache, t === null && (t = e._retryCache = new Jh()), t;
      default:
        throw Error(i(435, e.tag));
    }
  }
  function ju(e, t) {
    var o = J1(e);
    t.forEach(function(a) {
      if (!o.has(a)) {
        o.add(a);
        var s = c_.bind(null, e, a);
        a.then(s, s);
      }
    });
  }
  function Mt(e, t, o) {
    var a = t.deletions;
    if (a !== null)
      for (var s = 0; s < a.length; s++) {
        var f = a[s], v = e, _ = t, O = _;
        e: for (; O !== null; ) {
          switch (O.tag) {
            case 27:
              if (pr(O.type)) {
                Xe = O.stateNode, Pt = !1;
                break e;
              }
              break;
            case 5:
              Xe = O.stateNode, Pt = !1;
              break e;
            case 3:
            case 4:
              Xe = O.stateNode.containerInfo, Pt = !0;
              break e;
          }
          O = O.return;
        }
        if (Xe === null) throw Error(i(160));
        ny(v, _, f), Xe = null, Pt = !1, v = f.alternate, v !== null && (v.return = null), f.return = null;
      }
    if (t.subtreeFlags & 13886)
      for (t = t.child; t !== null; )
        ly(t, e, o), t = t.sibling;
  }
  var En = null;
  function ly(e, t, o) {
    var a = e.alternate, s = e.flags;
    switch (e.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if (s & 4 && (a = e.updateQueue, a = a !== null ? a.events : null, a !== null))
          for (var f = 0; f < a.length; f++) {
            var v = a[f];
            v.ref.impl = v.nextImpl;
          }
        Mt(t, e, o), Nt(e), s & 4 && (ir(3, e, e.return), Yi(3, e), ir(5, e, e.return));
        break;
      case 1:
        Mt(t, e, o), Nt(e), s & 512 && (He || a === null || Ct(a, a.return)), s & 64 && gt && (e = e.updateQueue, e !== null && (t = e.callbacks, t !== null && (o = e.shared.hiddenCallbacks, e.shared.hiddenCallbacks = o === null ? t : o.concat(t))));
        break;
      case 26:
        if (f = En, Mt(t, e, o), Nt(e), s & 512 && (He || a === null || Ct(a, a.return)), s & 4)
          if (s = a !== null ? a.memoizedState : null, o = e.memoizedState, a === null)
            if (o === null)
              if (e.stateNode === null)
                if (gt)
                  e.stateNode = By(
                    e.type,
                    e.memoizedProps,
                    t.containerInfo,
                    e
                  );
                else {
                  e: {
                    t = e.type, o = e.memoizedProps, s = f.ownerDocument || f;
                    t: switch (t) {
                      case "title":
                        a = s.getElementsByTagName("title")[0], (!a || a[xi] || a[yt] || a.namespaceURI === "http://www.w3.org/2000/svg" || a.hasAttribute("itemprop")) && (a = s.createElement(t), s.head.insertBefore(
                          a,
                          s.querySelector("head > title")
                        )), Et(a, t, o), a[yt] = e, dt(a), t = a;
                        break e;
                      case "link":
                        if (f = dS(
                          "link",
                          "href",
                          s
                        ).get(t + (o.href || ""))) {
                          for (v = 0; v < f.length; v++)
                            if (a = f[v], a.getAttribute("href") === (o.href == null || o.href === "" ? null : o.href) && a.getAttribute("rel") === (o.rel == null ? null : o.rel) && a.getAttribute("title") === (o.title == null ? null : o.title) && a.getAttribute("crossorigin") === (o.crossOrigin == null ? null : o.crossOrigin)) {
                              f.splice(v, 1);
                              break t;
                            }
                        }
                        a = s.createElement(t), Et(a, t, o), s.head.appendChild(a);
                        break;
                      case "meta":
                        if (f = dS(
                          "meta",
                          "content",
                          s
                        ).get(t + (o.content || ""))) {
                          for (v = 0; v < f.length; v++)
                            if (a = f[v], a.getAttribute("content") === (o.content == null ? null : "" + o.content) && a.getAttribute("name") === (o.name == null ? null : o.name) && a.getAttribute("property") === (o.property == null ? null : o.property) && a.getAttribute("http-equiv") === (o.httpEquiv == null ? null : o.httpEquiv) && a.getAttribute("charset") === (o.charSet == null ? null : o.charSet)) {
                              f.splice(v, 1);
                              break t;
                            }
                        }
                        a = s.createElement(t), Et(a, t, o), s.head.appendChild(a);
                        break;
                      default:
                        throw Error(i(468, t));
                    }
                    a[yt] = e, dt(a), t = a;
                  }
                  e.stateNode = t;
                }
              else
                gt || Ad(f, e.type, e.stateNode);
            else
              e.stateNode = fS(
                f,
                o,
                e.memoizedProps
              );
          else
            s !== o ? (s === null ? (t = a.stateNode, t === null || He || t.parentNode.removeChild(t)) : s.count--, o === null ? gt || Ad(f, e.type, e.stateNode) : fS(f, o, e.memoizedProps)) : o === null && e.stateNode !== null && $f(
              e,
              e.memoizedProps,
              a.memoizedProps
            );
        break;
      case 27:
        Mt(t, e, o), Nt(e), s & 512 && (He || a === null || Ct(a, a.return)), a !== null && s & 4 && $f(
          e,
          e.memoizedProps,
          a.memoizedProps
        );
        break;
      case 5:
        if (f = Un, Un = !1, Mt(t, e, o), Un = f, Nt(e), s & 512 && (He || a === null || Ct(a, a.return)), e.flags & 32) {
          t = e.stateNode;
          try {
            gl(t, ""), Le = !0;
          } catch (B) {
            Ie(e, e.return, B);
          }
        }
        s & 4 && e.stateNode != null && (t = e.memoizedProps, $f(
          e,
          t,
          a !== null ? a.memoizedProps : t
        )), s & 1024 && (Gf = !0);
        break;
      case 6:
        if (Mt(t, e, o), Nt(e), s & 4) {
          if (e.stateNode === null)
            throw Error(i(162));
          t = e.memoizedProps, o = e.stateNode;
          try {
            o.nodeValue = t, Le = !0;
          } catch (B) {
            Ie(e, e.return, B);
          }
        }
        break;
      case 3:
        if (Le = !1, Ku = null, f = En, En = oa(t.containerInfo), Mt(t, e, o), En = f, Nt(e), s & 4 && a !== null && a.memoizedState.isDehydrated)
          try {
            Ql(t.containerInfo);
          } catch (B) {
            Ie(e, e.return, B);
          }
        Gf && (Gf = !1, iy(e)), Le = !1;
        break;
      case 4:
        s = Un, Un = gt, a = Rm(), f = En, En = oa(
          e.stateNode.containerInfo
        ), Mt(t, e, o), Nt(e), En = f, Le && Ki && (Mu = !0), Le = a, Un = s;
        break;
      case 12:
        Mt(t, e, o), Nt(e);
        break;
      case 31:
        Mt(t, e, o), Nt(e), s & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, ju(e, t)));
        break;
      case 13:
        Mt(t, e, o), Nt(e), e.child.flags & 8192 && e.memoizedState !== null != (a !== null && a.memoizedState !== null) && (Pu = Bt()), s & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, ju(e, t)));
        break;
      case 22:
        f = e.memoizedState !== null, v = a !== null && a.memoizedState !== null;
        var _ = gt, O = He, V = Un;
        gt = _ || f, Un = V || f, He = O || v, Mt(t, e, o), He = O, Un = V, gt = _, Nt(e), s & 8192 && (t = e.stateNode, t._visibility = f ? t._visibility & -2 : t._visibility | 1, !f || a === null || v || gt || He || (t = v || He, o = gt, a = He, gt = f || gt, He = t, ar(e, 2), gt = o, He = a), !f && Un || qf(e, f)), s & 4 && (t = e.updateQueue, t !== null && (o = t.retryQueue, o !== null && (t.retryQueue = null, ju(e, o))));
        break;
      case 19:
        Mt(t, e, o), Nt(e), s & 4 && (t = e.updateQueue, t !== null && (e.updateQueue = null, ju(e, t)));
        break;
      case 30:
        s & 512 && (He || a === null || Ct(a, a.return)), s = Rm(), f = Ki, v = (o & 335544064) === o, _ = e.memoizedProps, Ki = v && ho(
          _.default,
          _.update
        ) !== "none", Mt(t, e, o), Nt(e), v && a !== null && Le && (e.flags |= 4), Ki = f, Le = s;
        break;
      case 21:
        break;
      case 7:
        s & 512 && (He || a === null || Ct(a, a.return)), a && a.stateNode !== null && (a.stateNode._fragmentFiber = e);
      default:
        Mt(t, e, o), Nt(e);
    }
  }
  function Nt(e) {
    var t = e.flags;
    if (t & 2) {
      try {
        for (var o, a = e.return; a !== null; ) {
          if (Fh(a)) {
            o = a;
            break;
          }
          a = a.return;
        }
        a = null;
        for (var s = e.return; s !== null; ) {
          if (jf(s)) {
            var f = s.stateNode;
            a === null ? a = [f] : a.push(f);
          }
          if (Nf(s)) break;
          s = s.return;
        }
        var v = a;
        if (o == null) throw Error(i(160));
        switch (o.tag) {
          case 27:
            var _ = o.stateNode, O = Pf(e);
            Tu(
              e,
              O,
              _,
              v
            );
            break;
          case 5:
            var V = o.stateNode;
            o.flags & 32 && (gl(V, ""), o.flags &= -33);
            var B = Pf(e);
            Tu(
              e,
              B,
              V,
              v
            );
            break;
          case 3:
          case 4:
            var K = o.stateNode.containerInfo, P = Pf(e);
            Lf(
              e,
              P,
              K,
              v
            );
            break;
          default:
            throw Error(i(161));
        }
      } catch (I) {
        Ie(e, e.return, I);
      }
      e.flags &= -3;
    }
    t & 4096 && (e.flags &= -4097);
  }
  function iy(e) {
    if (e.subtreeFlags & 1024)
      for (e = e.child; e !== null; ) {
        var t = e;
        iy(t), t.tag === 5 && t.flags & 1024 && (t = t.stateNode, Zl = !0, t.reset(), Zl = !1), e = e.sibling;
      }
  }
  function jl(e, t) {
    if (t.subtreeFlags & 9270)
      for (t = t.child; t !== null; )
        ay(t, e), t = t.sibling;
    else Qh(t);
  }
  function ay(e, t) {
    var o = e.alternate;
    if (o === null) Vf(e, !1);
    else
      switch (e.tag) {
        case 3:
          if (Ff = In = !1, kh(), jl(t, e), !In && !Mu) {
            if (e = Vn, e !== null)
              for (var a = 0; a < e.length; a += 3) {
                o = e[a];
                var s = e[a + 1];
                Ky(o, e[a + 2]), o = o.ownerDocument.documentElement, o !== null && o.animate(
                  { opacity: [0, 0], pointerEvents: ["none", "none"] },
                  {
                    duration: 0,
                    fill: "forwards",
                    pseudoElement: "::view-transition-group(" + s + ")"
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
            )), Ff = !0;
          }
          Vn = null;
          break;
        case 5:
          jl(t, e);
          break;
        case 4:
          a = In, In = !1, jl(t, e), In && (Mu = !0), In = a;
          break;
        case 22:
          e.memoizedState === null && (o.memoizedState !== null ? Vf(e, !1) : jl(t, e));
          break;
        case 30:
          a = In, s = kh(), In = !1, jl(t, e), In && (e.flags |= 4);
          var f = e.memoizedProps, v = e.stateNode;
          t = vo(f, v), v = vo(o.memoizedProps, v);
          var _ = ho(f.default, f.update);
          _ === "none" ? t = !1 : (f = o.memoizedState, o.memoizedState = null, o = e.child, $t = 0, t = Bf(
            e,
            o,
            t,
            v,
            _,
            f,
            !0
          ), $t !== (f === null ? 0 : f.length) && (e.flags |= 32)), (e.flags & 4) !== 0 && t ? (Ul(
            e,
            e.memoizedProps.onUpdate
          ), Vn = s) : s !== null && (s.push.apply(s, Vn), Vn = s), In = (e.flags & 32) !== 0 ? !0 : a;
          break;
        default:
          jl(t, e);
      }
  }
  function Bn(e, t) {
    if (t.subtreeFlags & 8772)
      for (t = t.child; t !== null; )
        Wh(e, t.alternate, t), t = t.sibling;
  }
  function ar(e, t) {
    for (e = e.child; e !== null; ) {
      var o = e, a = t;
      switch (o.tag) {
        case 0:
        case 11:
        case 14:
        case 15:
          ir(4, o, o.return), ar(
            o,
            a
          );
          break;
        case 1:
          Ct(o, o.return);
          var s = o.stateNode;
          typeof s.componentWillUnmount == "function" && Bh(
            o,
            o.return,
            s
          ), ar(
            o,
            a
          );
          break;
        case 27:
          (a & 2) !== 0 && iS(
            o.stateNode,
            o.type,
            o.memoizedProps
          );
        case 5:
          Ct(o, o.return), o.tag !== 5 && o.tag !== 27 || ki(o), ar(
            o,
            a
          );
          break;
        case 6:
          ki(o);
          break;
        case 26:
          Ct(o, o.return), s = o.stateNode, o.memoizedState !== null || s === null || He || s.parentNode.removeChild(s), ar(
            o,
            a
          );
          break;
        case 22:
          o.memoizedState === null && ar(
            o,
            a
          );
          break;
        case 30:
          Ct(o, o.return), ar(
            o,
            a
          );
          break;
        case 7:
          Ct(o, o.return);
        default:
          ar(
            o,
            a
          );
      }
      e = e.sibling;
    }
  }
  function wn(e, t, o) {
    for (o = (t.subtreeFlags & 8772) !== 0 ? o : o & -2, t = t.child; t !== null; ) {
      var a = t.alternate, s = e, f = t, v = f.flags, _ = (o & 1) !== 0;
      switch (f.tag) {
        case 0:
        case 11:
        case 15:
          wn(
            s,
            f,
            o
          ), Yi(4, f);
          break;
        case 1:
          if (wn(
            s,
            f,
            o
          ), a = f, s = a.stateNode, typeof s.componentDidMount == "function")
            try {
              s.componentDidMount();
            } catch (B) {
              Ie(a, a.return, B);
            }
          if (a = f, s = a.updateQueue, s !== null) {
            var O = a.stateNode;
            try {
              var V = s.shared.hiddenCallbacks;
              if (V !== null)
                for (s.shared.hiddenCallbacks = null, s = 0; s < V.length; s++)
                  Dv(V[s], O);
            } catch (B) {
              Ie(a, a.return, B);
            }
          }
          _ && v & 64 && Ih(f), Ln(f, f.return);
          break;
        case 27:
          (o & 2) !== 0 && qh(f);
        case 5:
          f.tag !== 5 && f.tag !== 27 || Gh(f), wn(
            s,
            f,
            o
          ), _ && a === null && v & 4 && zf(f), Ln(f, f.return);
          break;
        case 6:
          Gh(f);
          break;
        case 26:
          O = f.stateNode, f.memoizedState !== null || O === null || gt || Ad(
            oa(O.ownerDocument),
            f.type,
            O
          ), wn(
            s,
            f,
            o
          ), _ && a === null && v & 4 && zf(f), Ln(f, f.return);
          break;
        case 12:
          wn(
            s,
            f,
            o
          );
          break;
        case 31:
          wn(
            s,
            f,
            o
          ), _ && v & 4 && oy(s, f);
          break;
        case 13:
          wn(
            s,
            f,
            o
          ), _ && v & 4 && ry(s, f);
          break;
        case 22:
          f.memoizedState === null && wn(
            s,
            f,
            o
          ), Ln(f, f.return);
          break;
        case 30:
          wn(
            s,
            f,
            o
          ), Ln(f, f.return);
          break;
        case 7:
          Ln(f, f.return);
        default:
          wn(
            s,
            f,
            o
          );
      }
      t = t.sibling;
    }
  }
  function kf(e, t) {
    var o = null;
    e !== null && e.memoizedState !== null && e.memoizedState.cachePool !== null && (o = e.memoizedState.cachePool.pool), e = null, t.memoizedState !== null && t.memoizedState.cachePool !== null && (e = t.memoizedState.cachePool.pool), e !== o && (e != null && e.refCount++, o != null && ji(o));
  }
  function Kf(e, t) {
    e = null, t.alternate !== null && (e = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== e && (t.refCount++, e != null && ji(e));
  }
  function sn(e, t, o, a) {
    var s = (o & 335544064) === o;
    if (t.subtreeFlags & (s ? 10262 : 10256))
      for (t = t.child; t !== null; )
        uy(
          e,
          t,
          o,
          a
        ), t = t.sibling;
    else s && Zh(t);
  }
  function uy(e, t, o, a) {
    var s = (o & 335544064) === o;
    s && t.alternate === null && t.return !== null && t.return.alternate !== null && Au(t);
    var f = t.flags;
    switch (t.tag) {
      case 0:
      case 11:
      case 15:
        sn(
          e,
          t,
          o,
          a
        ), f & 2048 && Yi(9, t);
        break;
      case 1:
        sn(
          e,
          t,
          o,
          a
        );
        break;
      case 3:
        sn(
          e,
          t,
          o,
          a
        ), s && Ff && (e = e.containerInfo, e = e.nodeType === 9 ? e.body : e.nodeName === "HTML" ? e.ownerDocument.body : e, e.style.viewTransitionName === "root" && (e.style.viewTransitionName = ""), e = e.ownerDocument.documentElement, e !== null && e.style.viewTransitionName === "none" && (e.style.viewTransitionName = "")), f & 2048 && (f = null, t.alternate !== null && (f = t.alternate.memoizedState.cache), t = t.memoizedState.cache, t !== f && (t.refCount++, f != null && ji(f)));
        break;
      case 12:
        if (f & 2048) {
          sn(
            e,
            t,
            o,
            a
          ), f = t.stateNode;
          try {
            var v = t.memoizedProps, _ = v.id, O = v.onPostCommit;
            typeof O == "function" && O(
              _,
              t.alternate === null ? "mount" : "update",
              f.passiveEffectDuration,
              -0
            );
          } catch (V) {
            Ie(t, t.return, V);
          }
        } else
          sn(
            e,
            t,
            o,
            a
          );
        break;
      case 31:
        sn(
          e,
          t,
          o,
          a
        );
        break;
      case 13:
        sn(
          e,
          t,
          o,
          a
        );
        break;
      case 23:
        break;
      case 22:
        v = t.stateNode, _ = t.alternate, t.memoizedState !== null ? (s && _ !== null && _.memoizedState === null && Au(_), v._visibility & 2 ? sn(
          e,
          t,
          o,
          a
        ) : Xi(
          e,
          t
        )) : (s && _ !== null && _.memoizedState !== null && Au(t), v._visibility & 2 ? sn(
          e,
          t,
          o,
          a
        ) : (v._visibility |= 2, zl(
          e,
          t,
          o,
          a,
          (t.subtreeFlags & 10256) !== 0 || !1
        ))), f & 2048 && kf(_, t);
        break;
      case 24:
        sn(
          e,
          t,
          o,
          a
        ), f & 2048 && Kf(t.alternate, t);
        break;
      case 30:
        s && (f = t.alternate, f !== null && (Hn(f.child, !0), Hn(t.child, !0))), sn(
          e,
          t,
          o,
          a
        );
        break;
      default:
        sn(
          e,
          t,
          o,
          a
        );
    }
  }
  function zl(e, t, o, a, s) {
    for (s = s && ((t.subtreeFlags & 10256) !== 0 || !1), t = t.child; t !== null; ) {
      var f = e, v = t, _ = o, O = a, V = v.flags;
      switch (v.tag) {
        case 0:
        case 11:
        case 15:
          zl(
            f,
            v,
            _,
            O,
            s
          ), Yi(8, v);
          break;
        case 23:
          break;
        case 22:
          var B = v.stateNode;
          v.memoizedState !== null ? B._visibility & 2 ? zl(
            f,
            v,
            _,
            O,
            s
          ) : Xi(
            f,
            v
          ) : (B._visibility |= 2, zl(
            f,
            v,
            _,
            O,
            s
          )), s && V & 2048 && kf(
            v.alternate,
            v
          );
          break;
        case 24:
          zl(
            f,
            v,
            _,
            O,
            s
          ), s && V & 2048 && Kf(v.alternate, v);
          break;
        default:
          zl(
            f,
            v,
            _,
            O,
            s
          );
      }
      t = t.sibling;
    }
  }
  function Xi(e, t) {
    if (t.subtreeFlags & 10256)
      for (t = t.child; t !== null; ) {
        var o = e, a = t, s = a.flags;
        switch (a.tag) {
          case 22:
            Xi(o, a), s & 2048 && kf(
              a.alternate,
              a
            );
            break;
          case 24:
            Xi(o, a), s & 2048 && Kf(a.alternate, a);
            break;
          default:
            Xi(o, a);
        }
        t = t.sibling;
      }
  }
  var kr = 8192;
  function Kr(e, t, o) {
    if (e.subtreeFlags & kr)
      for (e = e.child; e !== null; )
        sy(
          e,
          t,
          o
        ), e = e.sibling;
  }
  function sy(e, t, o) {
    switch (e.tag) {
      case 26:
        Kr(
          e,
          t,
          o
        ), e.flags & kr && (e.memoizedState !== null ? rR(
          o,
          En,
          e.memoizedState,
          e.memoizedProps
        ) : (e = e.stateNode, (t & 335544128) === t && vS(o, e)));
        break;
      case 5:
        Kr(
          e,
          t,
          o
        ), e.flags & kr && (e = e.stateNode, (t & 335544128) === t && vS(o, e));
        break;
      case 3:
      case 4:
        var a = En;
        En = oa(e.stateNode.containerInfo), Kr(
          e,
          t,
          o
        ), En = a;
        break;
      case 22:
        e.memoizedState === null && (a = e.alternate, a !== null && a.memoizedState !== null ? (a = kr, kr = 16777216, Kr(
          e,
          t,
          o
        ), kr = a) : Kr(
          e,
          t,
          o
        ));
        break;
      case 30:
        if ((e.flags & kr) !== 0 && (a = e.memoizedProps.name, a != null && a !== "auto")) {
          var s = e.stateNode;
          s.paired = null, Kt === null && (Kt = /* @__PURE__ */ new Map()), Kt.set(a, s);
        }
        Kr(
          e,
          t,
          o
        );
        break;
      default:
        Kr(
          e,
          t,
          o
        );
    }
  }
  function cy(e) {
    var t = e.alternate;
    if (t !== null && (e = t.child, e !== null)) {
      t.child = null;
      do
        t = e.sibling, e.sibling = null, e = t;
      while (e !== null);
    }
  }
  function Zi(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var o = 0; o < t.length; o++) {
          var a = t[o];
          mt = a, dy(
            a,
            e
          );
        }
      cy(e);
    }
    if (e.subtreeFlags & 10256)
      for (e = e.child; e !== null; )
        fy(e), e = e.sibling;
  }
  function fy(e) {
    switch (e.tag) {
      case 0:
      case 11:
      case 15:
        Zi(e), e.flags & 2048 && ir(9, e, e.return);
        break;
      case 3:
        Zi(e);
        break;
      case 12:
        Zi(e);
        break;
      case 22:
        var t = e.stateNode;
        e.memoizedState !== null && t._visibility & 2 && (e.return === null || e.return.tag !== 13) ? (t._visibility &= -3, zu(e)) : Zi(e);
        break;
      default:
        Zi(e);
    }
  }
  function zu(e) {
    var t = e.deletions;
    if ((e.flags & 16) !== 0) {
      if (t !== null)
        for (var o = 0; o < t.length; o++) {
          var a = t[o];
          mt = a, dy(
            a,
            e
          );
        }
      cy(e);
    }
    for (e = e.child; e !== null; ) {
      switch (t = e, t.tag) {
        case 0:
        case 11:
        case 15:
          ir(8, t, t.return), zu(t);
          break;
        case 22:
          o = t.stateNode, o._visibility & 2 && (o._visibility &= -3, zu(t));
          break;
        default:
          zu(t);
      }
      e = e.sibling;
    }
  }
  function dy(e, t) {
    for (; mt !== null; ) {
      var o = mt;
      switch (o.tag) {
        case 0:
        case 11:
        case 15:
          ir(8, o, t);
          break;
        case 23:
        case 22:
          if (o.memoizedState !== null && o.memoizedState.cachePool !== null) {
            var a = o.memoizedState.cachePool.pool;
            a != null && a.refCount++;
          }
          break;
        case 24:
          ji(o.memoizedState.cache);
      }
      if (a = o.child, a !== null) a.return = o, mt = a;
      else
        e: for (o = e; mt !== null; ) {
          a = mt;
          var s = a.sibling, f = a.return;
          if (ty(a), a === o) {
            mt = null;
            break e;
          }
          if (s !== null) {
            s.return = f, mt = s;
            break e;
          }
          mt = f;
        }
    }
  }
  var W1 = {
    getCacheForType: function(e) {
      var t = St(ot), o = t.data.get(e);
      return o === void 0 && (o = e(), t.data.set(e, o)), o;
    },
    cacheSignal: function() {
      return St(ot).controller.signal;
    }
  }, e_ = typeof WeakMap == "function" ? WeakMap : Map, Ve = 0, qe = null, Ae = null, Ne = 0, Ue = 0, Xt = null, ur = !1, $l = !1, Xf = !1, Ro = 0, Je = 0, sr = 0, Xr = 0, $u = 0, Zt = 0, Pl = 0, Qi = null, Lt = null, Zf = !1, Pu = 0, py = 0, Lu = 1 / 0, Vu = null, cr = null, Ze = 0, _n = null, Zr = null, Gn = 0, Qf = 0, Jf = null, gy = null, Ll = null, Vl = null, Hl = null, Ji = 0, Hu = null;
  function Qt() {
    return (Ve & 2) !== 0 && Ne !== 0 ? Ne & -Ne : re.T !== null ? ud() : hm();
  }
  function my() {
    if (Zt === 0)
      if ((Ne & 536870912) === 0 || De) {
        var e = ja;
        ja <<= 1, (ja & 3932160) === 0 && (ja = 262144), Zt = e;
      } else Zt = 536870912;
    return e = xt.current, e !== null && (e.flags |= 32), Zt;
  }
  function Ul(e, t) {
    if (t != null) {
      var o = e.stateNode, a = o.ref;
      a === null && (a = o.ref = Xy(
        vo(e.memoizedProps, o)
      )), Vl === null && (Vl = []), Vl.push(t.bind(null, a));
    }
  }
  function Vt(e, t, o) {
    (e === qe && (Ue === 2 || Ue === 9) || e.cancelPendingCommit !== null) && (Il(e, 0), fr(
      e,
      Ne,
      Zt,
      !1
    )), Si(e, o), ((Ve & 2) === 0 || e !== qe) && (e === qe && ((Ve & 2) === 0 && (Xr |= o), Je === 4 && fr(
      e,
      Ne,
      Zt,
      !1
    )), Fn(e));
  }
  function vy(e, t, o) {
    if ((Ve & 6) !== 0) throw Error(i(327));
    var a = !o && (t & 127) === 0 && (t & e.expiredLanes) === 0 || yi(e, t), s = a ? o_(e, t) : ed(e, t, !0), f = a;
    do {
      if (s === 0) {
        $l && !a && fr(e, t, 0, !1);
        break;
      } else {
        if (o = e.current.alternate, f && !t_(o)) {
          s = ed(e, t, !1), f = !1;
          continue;
        }
        if (s === 2) {
          if (f = t, e.errorRecoveryDisabledLanes & f)
            var v = 0;
          else
            v = e.pendingLanes & -536870913, v = v !== 0 ? v : v & 536870912 ? 536870912 : 0;
          if (v !== 0) {
            t = v;
            e: {
              var _ = e;
              s = Qi;
              var O = _.current.memoizedState.isDehydrated;
              if (O && (Il(_, v).flags |= 256), v = ed(
                _,
                v,
                !1
              ), v !== 2 && v !== 6) {
                if (Xf && !O) {
                  _.errorRecoveryDisabledLanes |= f, Xr |= f, s = 4;
                  break e;
                }
                f = Lt, Lt = s, f !== null && (Lt === null ? Lt = f : Lt.push.apply(
                  Lt,
                  f
                ));
              }
              s = v;
            }
            if (f = !1, s !== 2) continue;
          }
        }
        if (s === 1) {
          Il(e, 0), fr(e, t, 0, !0);
          break;
        }
        e: {
          switch (a = e, f = s, f) {
            case 0:
            case 1:
              throw Error(i(345));
            case 4:
              if ((t & 4194048) !== t && (t & 62914560) !== t)
                break;
            case 6:
              fr(
                a,
                t,
                Zt,
                !ur
              );
              break e;
            case 2:
              Lt = null;
              break;
            case 3:
            case 5:
              break;
            default:
              throw Error(i(329));
          }
          if ((t & 62914560) === t && (s = Pu + 300 - Bt(), 10 < s)) {
            if (fr(
              a,
              t,
              Zt,
              !ur
            ), $a(a, 0, !0) !== 0) break e;
            Gn = t, a.timeoutHandle = Sd(
              hy.bind(
                null,
                a,
                o,
                Lt,
                Vu,
                Zf,
                t,
                Zt,
                Xr,
                Pl,
                ur,
                f,
                "Throttled",
                -0,
                0
              ),
              s
            );
            break e;
          }
          hy(
            a,
            o,
            Lt,
            Vu,
            Zf,
            t,
            Zt,
            Xr,
            Pl,
            ur,
            f,
            null,
            -0,
            0
          );
        }
      }
      break;
    } while (!0);
    Fn(e);
  }
  function hy(e, t, o, a, s, f, v, _, O, V, B, K, P, I) {
    e.timeoutHandle = -1;
    var le = t.subtreeFlags, ge = (f & 335544064) === f;
    if (K = null, (ge || le & 8192 || (le & 16785408) === 16785408) && (K = {
      stylesheets: null,
      count: 0,
      imgCount: 0,
      imgBytes: 0,
      suspenseyImages: [],
      waitingForImages: !0,
      waitingForViewTransition: !1,
      unsuspend: zn
    }, Kt = null, sy(
      t,
      f,
      K
    ), ge && (le = K, ge = e.containerInfo, ge = (ge.nodeType === 9 ? ge : ge.ownerDocument).__reactViewTransition, ge != null && (le.count++, le.waitingForViewTransition = !0, le = ia.bind(le), ge.finished.then(le, le))), le = (f & 62914560) === f ? Pu - Bt() : (f & 4194048) === f ? py - Bt() : 0, le = lR(
      K,
      le
    ), le !== null)) {
      Gn = f, e.cancelPendingCommit = le(
        _y.bind(
          null,
          e,
          t,
          f,
          o,
          a,
          s,
          v,
          _,
          O,
          V,
          B,
          K,
          null,
          P,
          I
        )
      ), fr(e, f, v, !V);
      return;
    }
    _y(
      e,
      t,
      f,
      o,
      a,
      s,
      v,
      _,
      O,
      V,
      B,
      K
    );
  }
  function t_(e) {
    for (var t = e; ; ) {
      var o = t.tag;
      if ((o === 0 || o === 11 || o === 15) && t.flags & 16384 && (o = t.updateQueue, o !== null && (o = o.stores, o !== null)))
        for (var a = 0; a < o.length; a++) {
          var s = o[a], f = s.getSnapshot;
          s = s.value;
          try {
            if (!Yt(f(), s)) return !1;
          } catch {
            return !1;
          }
        }
      if (o = t.child, t.subtreeFlags & 16384 && o !== null)
        o.return = t, t = o;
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
  function fr(e, t, o, a) {
    t = dm(e, t), t &= ~$u, t &= ~Xr, e.suspendedLanes |= t, e.pingedLanes &= ~t, a && (e.warmLanes |= t), a = e.expirationTimes;
    for (var s = t; 0 < s; ) {
      var f = 31 - Ft(s), v = 1 << f;
      a[f] = -1, s &= ~v;
    }
    o !== 0 && gm(e, o, t);
  }
  function Uu() {
    return (Ve & 6) === 0 ? (Wi(0), !1) : !0;
  }
  function Wf() {
    if (Ae !== null) {
      if (Ue === 0)
        var e = Ae.return;
      else
        e = Ae, xo = Lr = null, af(e), Tl = null, Pi = 0, e = Ae;
      for (; e !== null; )
        Uh(e.alternate, e), e = e.return;
      Ae = null;
    }
  }
  function Il(e, t) {
    var o = e.timeoutHandle;
    return o !== -1 && (e.timeoutHandle = -1, __(o)), o = e.cancelPendingCommit, o !== null && (e.cancelPendingCommit = null, o()), Gn = 0, Wf(), qe = e, Ae = o = yo(e.current, null), Ne = t, Ue = 0, Xt = null, ur = !1, $l = yi(e, t), Xf = !1, Pl = Zt = $u = Xr = sr = Je = 0, Lt = Qi = null, Zf = !1, Ro = dm(e, t), Ka(), o;
  }
  function yy(e, t) {
    Re = null, re.H = Su, t === Rl || t === lu ? (t = _v(), Ue = 3) : t === kc ? (t = _v(), Ue = 4) : Ue = t === Cf ? 8 : t !== null && typeof t == "object" && typeof t.then == "function" ? 6 : 1, Xt = t, Ae === null && (Je = 1, xu(
      e,
      rn(t, e.current)
    ));
  }
  function Sy() {
    var e = xt.current;
    return e === null ? !0 : (Ne & 4194048) === Ne ? Rt === null : (Ne & 62914560) === Ne || (Ne & 536870912) !== 0 ? e === Rt : !1;
  }
  function xy() {
    var e = re.H;
    return re.H = Su, e === null ? Su : e;
  }
  function by() {
    var e = re.A;
    return re.A = W1, e;
  }
  function Iu() {
    Je = 4, ur || (Ne & 4194048) !== Ne && xt.current !== null || ($l = !0), (sr & 134217727) === 0 && (Xr & 134217727) === 0 || qe === null || fr(
      qe,
      Ne,
      Zt,
      !1
    );
  }
  function ed(e, t, o) {
    var a = Ve;
    Ve |= 2;
    var s = xy(), f = by();
    (qe !== e || Ne !== t) && (Vu = null, Il(e, t)), t = !1;
    var v = Je;
    e: do
      try {
        if (Ue !== 0 && Ae !== null) {
          var _ = Ae, O = Xt;
          switch (Ue) {
            case 8:
              Wf(), v = 6;
              break e;
            case 3:
            case 2:
            case 9:
            case 6:
              xt.current === null && (t = !0);
              var V = Ue;
              if (Ue = 0, Xt = null, Bl(e, _, O, V), o && $l) {
                v = 0;
                break e;
              }
              break;
            default:
              V = Ue, Ue = 0, Xt = null, Bl(e, _, O, V);
          }
        }
        n_(), v = Je;
        break;
      } catch (B) {
        yy(e, B);
      }
    while (!0);
    return t && e.shellSuspendCounter++, xo = Lr = null, Ve = a, re.H = s, re.A = f, Ae === null && (qe = null, Ne = 0, Ka()), v;
  }
  function n_() {
    for (; Ae !== null; ) Cy(Ae);
  }
  function o_(e, t) {
    var o = Ve;
    Ve |= 2;
    var a = xy(), s = by();
    qe !== e || Ne !== t ? (Vu = null, Lu = Bt() + 500, Il(e, t)) : $l = yi(
      e,
      t
    );
    e: do
      try {
        if (Ue !== 0 && Ae !== null) {
          t = Ae;
          var f = Xt;
          t: switch (Ue) {
            case 1:
              Ue = 0, Xt = null, Bl(e, t, f, 1);
              break;
            case 2:
            case 9:
              if (Ev(f)) {
                Ue = 0, Xt = null, Ey(t);
                break;
              }
              t = function() {
                Ue !== 2 && Ue !== 9 || qe !== e || (Ue = 7), Fn(e);
              }, f.then(t, t);
              break e;
            case 3:
              Ue = 7;
              break e;
            case 4:
              Ue = 5;
              break e;
            case 7:
              Ev(f) ? (Ue = 0, Xt = null, Ey(t)) : (Ue = 0, Xt = null, Bl(e, t, f, 7));
              break;
            case 5:
              var v = null;
              switch (Ae.tag) {
                case 26:
                  v = Ae.memoizedState;
                case 5:
                case 27:
                  var _ = Ae;
                  if (v ? gS(v) : _.stateNode.complete) {
                    Ue = 0, Xt = null;
                    var O = _.sibling;
                    if (O !== null) Ae = O;
                    else {
                      var V = _.return;
                      V !== null ? (Ae = V, Bu(V)) : Ae = null;
                    }
                    break t;
                  }
              }
              Ue = 0, Xt = null, Bl(e, t, f, 5);
              break;
            case 6:
              Ue = 0, Xt = null, Bl(e, t, f, 6);
              break;
            case 8:
              Wf(), Je = 6;
              break e;
            default:
              throw Error(i(462));
          }
        }
        r_();
        break;
      } catch (B) {
        yy(e, B);
      }
    while (!0);
    return xo = Lr = null, re.H = a, re.A = s, Ve = o, Ae !== null ? 0 : (qe = null, Ne = 0, Ka(), Je);
  }
  function r_() {
    for (; Ae !== null && !bw(); )
      Cy(Ae);
  }
  function Cy(e) {
    var t = Vh(e.alternate, e, Ro);
    e.memoizedProps = e.pendingProps, t === null ? Bu(e) : Ae = t;
  }
  function Ey(e) {
    var t = e, o = t.alternate;
    switch (t.tag) {
      case 15:
      case 0:
        t = Mh(
          o,
          t,
          t.pendingProps,
          t.type,
          void 0,
          Ne
        );
        break;
      case 11:
        t = Mh(
          o,
          t,
          t.pendingProps,
          t.type.render,
          t.ref,
          Ne
        );
        break;
      case 5:
        af(t);
        var a = t;
        a === pt && (De ? (eu(a), a.tag === 5 && a.stateNode != null && (Ye = a.stateNode)) : (eu(a), De = !0));
      default:
        Uh(o, t), t = Ae = dv(t, Ro), t = Vh(o, t, Ro);
    }
    e.memoizedProps = e.pendingProps, t === null ? Bu(e) : Ae = t;
  }
  function Bl(e, t, o, a) {
    xo = Lr = null, af(t), Tl = null, Pi = 0;
    var s = t.return;
    try {
      if (q1(
        e,
        s,
        t,
        o,
        Ne
      )) {
        Je = 1, xu(
          e,
          rn(o, e.current)
        ), Ae = null;
        return;
      }
    } catch (f) {
      if (s !== null) throw Ae = s, f;
      Je = 1, xu(
        e,
        rn(o, e.current)
      ), Ae = null;
      return;
    }
    t.flags & 32768 ? (De || a === 1 ? e = !0 : $l || (Ne & 536870912) !== 0 ? e = !1 : (ur = e = !0, (a === 2 || a === 9 || a === 3 || a === 6) && (a = xt.current, a !== null && a.tag === 13 && (a.flags |= 16384))), wy(t, e)) : Bu(t);
  }
  function Bu(e) {
    var t = e;
    do {
      if ((t.flags & 32768) !== 0) {
        wy(
          t,
          ur
        );
        return;
      }
      e = t.return;
      var o = X1(
        t.alternate,
        t,
        Ro
      );
      if (o !== null) {
        Ae = o;
        return;
      }
      if (t = t.sibling, t !== null) {
        Ae = t;
        return;
      }
      Ae = t = e;
    } while (t !== null);
    Je === 0 && (Je = 5);
  }
  function wy(e, t) {
    do {
      var o = Z1(e.alternate, e);
      if (o !== null) {
        o.flags &= 32767, Ae = o;
        return;
      }
      if (o = e.return, o !== null && (o.flags |= 32768, o.subtreeFlags = 0, o.deletions = null), !t && (e = e.sibling, e !== null)) {
        Ae = e;
        return;
      }
      Ae = e = o;
    } while (e !== null);
    Je = 6, Ae = null;
  }
  function _y(e, t, o, a, s, f, v, _, O, V, B, K) {
    e.cancelPendingCommit = null;
    do
      Gu();
    while (Ze !== 0);
    if ((Ve & 6) !== 0) throw Error(i(327));
    if (t !== null) {
      if (t === e.current) throw Error(i(177));
      e === qe && (Ae = qe = null, Ne = 0), Zr = t, _n = e, Gn = o, Jf = s, gy = a, l_(
        e,
        t,
        o,
        v,
        _,
        O,
        K
      );
    }
  }
  function l_(e, t, o, a, s, f, v) {
    var _ = t.lanes | t.childLanes;
    if (Qf = _, _ |= zc, Mw(
      e,
      o,
      _,
      a,
      s,
      f
    ), Vl = null, (o & 335544064) === o ? (Hl = j1(e), a = 10262) : (Hl = null, a = 10256), (t.subtreeFlags & a) !== 0 || (t.flags & a) !== 0 ? (e.callbackNode = null, e.callbackPriority = 0, f_(Ma, function() {
      return rd(), null;
    })) : (e.callbackNode = null, e.callbackPriority = 0), Ou = !1, a = (t.flags & 13878) !== 0, (t.subtreeFlags & 13878) !== 0 || a) {
      a = re.T, re.T = null, s = ce.p, ce.p = 2, f = Ve, Ve |= 4;
      try {
        Q1(e, t, o);
      } finally {
        Ve = f, ce.p = s, re.T = a;
      }
    }
    Ze = 1, Ou ? Ll = M_(
      v,
      e.containerInfo,
      Hl,
      td,
      nd,
      a_,
      od,
      rd,
      i_
    ) : (td(), nd(), od());
  }
  function i_(e) {
    if (Ze !== 0) {
      var t = _n.onRecoverableError;
      t(e, { componentStack: null });
    }
  }
  function a_() {
    Ze === 3 && (Ze = 0, ay(Zr, _n), Ze = 4);
  }
  function td() {
    if (Ze === 1) {
      Ze = 0;
      var e = _n, t = Zr, o = Gn, a = (t.flags & 13878) !== 0;
      if ((t.subtreeFlags & 13878) !== 0 || a) {
        a = re.T, re.T = null;
        var s = ce.p;
        ce.p = 2;
        var f = Ve;
        Ve |= 4;
        try {
          Ki = Mu = !1, ly(t, e, o), o = vd;
          var v = nv(e.containerInfo), _ = o.focusedElem, O = o.selectionRange;
          if (v !== _ && _ && _.ownerDocument && tv(
            _.ownerDocument.documentElement,
            _
          )) {
            if (O !== null && Dc(_)) {
              var V = O.start, B = O.end;
              if (B === void 0 && (B = V), "selectionStart" in _)
                _.selectionStart = V, _.selectionEnd = Math.min(
                  B,
                  _.value.length
                );
              else {
                var K = _.ownerDocument || document, P = K && K.defaultView || window;
                if (P.getSelection) {
                  var I = P.getSelection(), le = _.textContent.length, ge = Math.min(O.start, le), Te = O.end === void 0 ? ge : Math.min(O.end, le);
                  !I.extend && ge > Te && (v = Te, Te = ge, ge = v);
                  var L = ev(
                    _,
                    ge
                  ), M = ev(
                    _,
                    Te
                  );
                  if (L && M && (I.rangeCount !== 1 || I.anchorNode !== L.node || I.anchorOffset !== L.offset || I.focusNode !== M.node || I.focusOffset !== M.offset)) {
                    var U = K.createRange();
                    U.setStart(L.node, L.offset), I.removeAllRanges(), ge > Te ? (I.addRange(U), I.extend(M.node, M.offset)) : (U.setEnd(M.node, M.offset), I.addRange(U));
                  }
                }
              }
            }
            for (K = [], I = _; I = I.parentNode; )
              I.nodeType === 1 && K.push({
                element: I,
                left: I.scrollLeft,
                top: I.scrollTop
              });
            for (typeof _.focus == "function" && _.focus(), _ = 0; _ < K.length; _++) {
              var Y = K[_];
              Y.element.scrollLeft = Y.left, Y.element.scrollTop = Y.top;
            }
          }
          Zl = !!md, vd = md = null;
        } finally {
          Ve = f, ce.p = s, re.T = a;
        }
      }
      e.current = t, Ze = 2;
    }
  }
  function nd() {
    if (Ze === 2) {
      Ze = 0;
      var e = _n, t = Zr, o = (t.flags & 8772) !== 0;
      if ((t.subtreeFlags & 8772) !== 0 || o) {
        o = re.T, re.T = null;
        var a = ce.p;
        ce.p = 2;
        var s = Ve;
        Ve |= 4;
        try {
          Wh(e, t.alternate, t);
        } finally {
          Ve = s, ce.p = a, re.T = o;
        }
      }
      Ze = 3;
    }
  }
  function od() {
    if (Ze === 4 || Ze === 3) {
      Ze = 0;
      var e = Ll;
      Ll = null, Cw();
      var t = _n, o = Zr, a = Gn, s = gy, f = (a & 335544064) === a ? 10262 : 10256;
      if ((o.subtreeFlags & f) !== 0 || (o.flags & f) !== 0 ? Ze = 5 : (Ze = 0, Zr = _n = null, Ry(t, t.pendingLanes)), f = t.pendingLanes, f === 0 && (cr = null), fc(a), o = o.stateNode, Gt && typeof Gt.onCommitFiberRoot == "function")
        try {
          Gt.onCommitFiberRoot(
            hi,
            o,
            void 0,
            (o.current.flags & 128) === 128
          );
        } catch {
        }
      if (s !== null) {
        o = re.T, f = ce.p, ce.p = 2, re.T = null;
        try {
          for (var v = t.onRecoverableError, _ = 0; _ < s.length; _++) {
            var O = s[_];
            v(O.value, {
              componentStack: O.stack
            });
          }
        } finally {
          re.T = o, ce.p = f;
        }
      }
      if (s = Vl, v = Hl, Hl = null, s !== null && (Vl = null, v === null && (v = []), e !== null))
        for (O = 0; O < s.length; O++)
          o = (0, s[O])(
            v
          ), o !== void 0 && e.finished.finally(o);
      (Gn & 3) !== 0 && Gu(), Fn(t), f = t.pendingLanes, (a & 261930) !== 0 && (f & 42) !== 0 ? t === Hu ? Ji++ : (Ji = 0, Hu = t) : (Ji = 0, Hu = null), Wi(0);
    }
  }
  function Ry(e, t) {
    (e.pooledCacheLanes &= t) === 0 && (t = e.pooledCache, t != null && (e.pooledCache = null, ji(t)));
  }
  function Gu() {
    return Ll !== null && (Ll.skipTransition(), Ll = null), td(), nd(), od(), rd();
  }
  function rd() {
    if (Ze !== 5) return !1;
    var e = _n, t = Qf;
    Qf = 0;
    var o = fc(Gn), a = re.T, s = ce.p;
    try {
      ce.p = 32 > o ? 32 : o, re.T = null, o = Jf, Jf = null;
      var f = _n, v = Gn;
      if (Ze = 0, Zr = _n = null, Gn = 0, (Ve & 6) !== 0) throw Error(i(331));
      var _ = Ve;
      if (Ve |= 4, fy(f.current), uy(
        f,
        f.current,
        v,
        o
      ), Ve = _, Wi(0, !1), Gt && typeof Gt.onPostCommitFiberRoot == "function")
        try {
          Gt.onPostCommitFiberRoot(hi, f);
        } catch {
        }
      return !0;
    } finally {
      ce.p = s, re.T = a, Ry(e, t);
    }
  }
  function Ty(e, t, o) {
    t = rn(o, t), t = bf(e.stateNode, t, 2), e = nr(e, t, 2), e !== null && (Si(e, 2), Fn(e));
  }
  function Ie(e, t, o) {
    if (e.tag === 3)
      Ty(e, e, o);
    else
      for (; t !== null; ) {
        if (t.tag === 3) {
          Ty(
            t,
            e,
            o
          );
          break;
        } else if (t.tag === 1) {
          var a = t.stateNode;
          if (typeof t.type.getDerivedStateFromError == "function" || typeof a.componentDidCatch == "function" && (cr === null || !cr.has(a))) {
            e = rn(o, e), o = Eh(2), a = nr(t, o, 2), a !== null && (wh(
              o,
              a,
              t,
              e
            ), Si(a, 2), Fn(a));
            break;
          }
        }
        t = t.return;
      }
  }
  function ld(e, t, o) {
    var a = e.pingCache;
    if (a === null) {
      a = e.pingCache = new e_();
      var s = /* @__PURE__ */ new Set();
      a.set(t, s);
    } else
      s = a.get(t), s === void 0 && (s = /* @__PURE__ */ new Set(), a.set(t, s));
    s.has(o) || (Xf = !0, s.add(o), e = u_.bind(null, e, t, o), t.then(e, e));
  }
  function u_(e, t, o) {
    var a = e.pingCache;
    a !== null && a.delete(t), e.pingedLanes |= e.suspendedLanes & o, e.warmLanes &= ~o, qe === e && (Ne & o) === o && ((Je === 4 || Je === 3 && (Ne & 62914560) === Ne && 300 > Bt() - Pu) && (Ve & 2) === 0 ? Il(e, 0) : $u |= o, Pl === Ne && (Pl = 0)), Fn(e);
  }
  function Oy(e, t) {
    t === 0 && (t = pm()), e = zr(e, t), e !== null && (Si(e, t), Fn(e));
  }
  function s_(e) {
    var t = e.memoizedState, o = 0;
    t !== null && (o = t.retryLane), Oy(e, o);
  }
  function c_(e, t) {
    var o = 0;
    switch (e.tag) {
      case 31:
      case 13:
        var a = e.stateNode, s = e.memoizedState;
        s !== null && (o = s.retryLane);
        break;
      case 19:
        a = e.stateNode;
        break;
      case 22:
        a = e.stateNode._retryCache;
        break;
      default:
        throw Error(i(314));
    }
    a !== null && a.delete(t), Oy(e, o);
  }
  function f_(e, t) {
    return ac(e, t);
  }
  var Gl = null, Fl = null, id = !1, Fu = !1, ad = !1, dr = 0;
  function Fn(e) {
    e !== Fl && e.next === null && (Fl === null ? Gl = Fl = e : Fl = Fl.next = e), Fu = !0, id || (id = !0, p_());
  }
  function Wi(e, t) {
    if (!ad && Fu) {
      ad = !0;
      do
        for (var o = !1, a = Gl; a !== null; ) {
          if (e !== 0) {
            var s = a.pendingLanes;
            if (s === 0) var f = 0;
            else {
              var v = a.suspendedLanes, _ = a.pingedLanes;
              f = (1 << 31 - Ft(42 | e) + 1) - 1, f &= s & ~(v & ~_), f = f & 201326741 ? f & 201326741 | 1 : f ? f | 2 : 0;
            }
            f !== 0 && (o = !0, Ny(a, f));
          } else
            f = Ne, f = $a(
              a,
              a === qe ? f : 0,
              a.cancelPendingCommit !== null || a.timeoutHandle !== -1
            ), (f & 3) === 0 || yi(a, f) || (o = !0, Ny(a, f));
          a = a.next;
        }
      while (o);
      ad = !1;
    }
  }
  function d_() {
    Dy();
  }
  function Dy() {
    Fu = id = !1;
    var e = 0;
    dr !== 0 && w_() && (e = dr);
    for (var t = Bt(), o = null, a = Gl; a !== null; ) {
      var s = a.next, f = Ay(a, t);
      f === 0 ? (a.next = null, o === null ? Gl = s : o.next = s, s === null && (Fl = o)) : (o = a, (e !== 0 || (f & 3) !== 0) && (Fu = !0)), a = s;
    }
    Ze !== 0 && Ze !== 5 || Wi(e), dr !== 0 && (dr = 0);
  }
  function Ay(e, t) {
    for (var o = e.suspendedLanes, a = e.pingedLanes, s = e.expirationTimes, f = e.pendingLanes & -62914561; 0 < f; ) {
      var v = 31 - Ft(f), _ = 1 << v, O = s[v];
      O === -1 ? ((_ & o) === 0 || (_ & a) !== 0) && (s[v] = Aw(_, t)) : O <= t && (e.expiredLanes |= _), f &= ~_;
    }
    if (t = qe, o = Ne, o = $a(
      e,
      e === t ? o : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a = e.callbackNode, o === 0 || e === t && (Ue === 2 || Ue === 9) || e.cancelPendingCommit !== null)
      return a !== null && a !== null && uc(a), e.callbackNode = null, e.callbackPriority = 0;
    if ((o & 3) === 0 || yi(e, o)) {
      if (t = o & -o, t === e.callbackPriority) return t;
      switch (a !== null && uc(a), fc(o)) {
        case 2:
        case 8:
          o = cm;
          break;
        case 32:
          o = Ma;
          break;
        case 268435456:
          o = fm;
          break;
        default:
          o = Ma;
      }
      return a = My.bind(null, e), o = ac(o, a), e.callbackPriority = t, e.callbackNode = o, t;
    }
    return a !== null && a !== null && uc(a), e.callbackPriority = 2, e.callbackNode = null, 2;
  }
  function My(e, t) {
    if (Ze !== 0 && Ze !== 5)
      return e.callbackNode = null, e.callbackPriority = 0, null;
    var o = e.callbackNode;
    if (Gu() && e.callbackNode !== o)
      return null;
    var a = Ne;
    return a = $a(
      e,
      e === qe ? a : 0,
      e.cancelPendingCommit !== null || e.timeoutHandle !== -1
    ), a === 0 ? null : (vy(e, a, t), Ay(e, Bt()), e.callbackNode != null && e.callbackNode === o ? My.bind(null, e) : null);
  }
  function Ny(e, t) {
    if (Gu()) return null;
    vy(e, t, !0);
  }
  function p_() {
    R_(function() {
      (Ve & 6) !== 0 ? ac(
        sm,
        d_
      ) : Dy();
    });
  }
  function ud() {
    if (dr === 0) {
      var e = Ur;
      e === 0 && (e = Na, Na <<= 1, (Na & 261888) === 0 && (Na = 256)), dr = e;
    }
    return dr;
  }
  function jy(e) {
    return e == null || typeof e == "symbol" || typeof e == "boolean" ? null : typeof e == "function" ? e : Ua(e);
  }
  function g_(e, t, o, a, s) {
    if (t === "submit" && o && o.stateNode === s) {
      var f = jy(
        (s[jt] || null).action
      ), v = a.submitter;
      v && (t = (t = v[jt] || null) ? jy(t.formAction) : v.getAttribute("formAction"), t !== null && (f = t, v = null));
      var _ = new Fa(
        "action",
        "action",
        null,
        a,
        s
      );
      e.push({
        event: _,
        listeners: [
          {
            instance: null,
            listener: function() {
              if (a.defaultPrevented) {
                if (dr !== 0) {
                  var O = new FormData(s, v);
                  vf(
                    o,
                    {
                      pending: !0,
                      data: O,
                      method: s.method,
                      action: f
                    },
                    null,
                    O
                  );
                }
              } else
                typeof f == "function" && (_.preventDefault(), O = new FormData(s, v), vf(
                  o,
                  {
                    pending: !0,
                    data: O,
                    method: s.method,
                    action: f
                  },
                  f,
                  O
                ));
            },
            currentTarget: s
          }
        ]
      });
    }
  }
  for (var sd = 0; sd < jc.length; sd++) {
    var cd = jc[sd], m_ = cd.toLowerCase(), v_ = cd[0].toUpperCase() + cd.slice(1);
    bn(
      m_,
      "on" + v_
    );
  }
  bn(lv, "onAnimationEnd"), bn(iv, "onAnimationIteration"), bn(av, "onAnimationStart"), bn("dblclick", "onDoubleClick"), bn("focusin", "onFocus"), bn("focusout", "onBlur"), bn(_1, "onTransitionRun"), bn(R1, "onTransitionStart"), bn(T1, "onTransitionCancel"), bn(uv, "onTransitionEnd"), dl("onMouseEnter", ["mouseout", "mouseover"]), dl("onMouseLeave", ["mouseout", "mouseover"]), dl("onPointerEnter", ["pointerout", "pointerover"]), dl("onPointerLeave", ["pointerout", "pointerover"]), Mr(
    "onChange",
    "change click focusin focusout input keydown keyup selectionchange".split(" ")
  ), Mr(
    "onSelect",
    "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
      " "
    )
  ), Mr("onBeforeInput", [
    "compositionend",
    "keypress",
    "textInput",
    "paste"
  ]), Mr(
    "onCompositionEnd",
    "compositionend focusout keydown keypress keyup mousedown".split(" ")
  ), Mr(
    "onCompositionStart",
    "compositionstart focusout keydown keypress keyup mousedown".split(" ")
  ), Mr(
    "onCompositionUpdate",
    "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
  );
  var ea = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
    " "
  ), h_ = new Set(
    "beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ea)
  );
  function zy(e, t) {
    t = (t & 4) !== 0;
    for (var o = 0; o < e.length; o++) {
      var a = e[o], s = a.event;
      a = a.listeners;
      e: {
        var f = void 0;
        if (t)
          for (var v = a.length - 1; 0 <= v; v--) {
            var _ = a[v], O = _.instance, V = _.currentTarget;
            if (_ = _.listener, O !== f && s.isPropagationStopped())
              break e;
            f = _, s.currentTarget = V;
            try {
              f(s);
            } catch (B) {
              ka(B);
            }
            s.currentTarget = null, f = O;
          }
        else
          for (v = 0; v < a.length; v++) {
            if (_ = a[v], O = _.instance, V = _.currentTarget, _ = _.listener, O !== f && s.isPropagationStopped())
              break e;
            f = _, s.currentTarget = V;
            try {
              f(s);
            } catch (B) {
              ka(B);
            }
            s.currentTarget = null, f = O;
          }
      }
    }
  }
  function Me(e, t) {
    var o = t[Sm];
    o === void 0 && (o = t[Sm] = /* @__PURE__ */ new Set());
    var a = e + "__bubble";
    o.has(a) || ($y(t, e, 2, !1), o.add(a));
  }
  function fd(e, t, o) {
    var a = 0;
    t && (a |= 4), $y(
      o,
      e,
      a,
      t
    );
  }
  var qu = "_reactListening" + Math.random().toString(36).slice(2);
  function dd(e) {
    if (!e[qu]) {
      e[qu] = !0, Cm.forEach(function(o) {
        o !== "selectionchange" && (h_.has(o) || fd(o, !1, e), fd(o, !0, e));
      });
      var t = e.nodeType === 9 ? e : e.ownerDocument;
      t === null || t[qu] || (t[qu] = !0, fd("selectionchange", !1, t));
    }
  }
  function $y(e, t, o, a) {
    switch (wS(t)) {
      case 2:
        var s = sR;
        break;
      case 8:
        s = cR;
        break;
      default:
        s = Nd;
    }
    o = s.bind(
      null,
      t,
      o,
      e
    ), s = void 0, !Sc || t !== "touchstart" && t !== "touchmove" && t !== "wheel" || (s = !0), a ? s !== void 0 ? e.addEventListener(t, o, {
      capture: !0,
      passive: s
    }) : e.addEventListener(t, o, !0) : s !== void 0 ? e.addEventListener(t, o, {
      passive: s
    }) : e.addEventListener(t, o, !1);
  }
  function pd(e, t, o, a, s) {
    var f = a;
    if ((t & 1) === 0 && (t & 2) === 0 && a !== null)
      e: for (; ; ) {
        if (a === null) return;
        var v = a.tag;
        if (v === 3 || v === 4) {
          var _ = a.stateNode.containerInfo;
          if (_ === s) break;
          if (v === 4)
            for (v = a.return; v !== null; ) {
              var O = v.tag;
              if ((O === 3 || O === 4) && v.stateNode.containerInfo === s)
                return;
              v = v.return;
            }
          for (; _ !== null; ) {
            if (v = Ar(_), v === null) return;
            if (O = v.tag, O === 5 || O === 6 || O === 26 || O === 27) {
              a = f = v;
              continue e;
            }
            _ = _.parentNode;
          }
        }
        a = a.return;
      }
    $m(function() {
      var V = f, B = hc(o), K = [];
      e: {
        var P = sv.get(e);
        if (P !== void 0) {
          var I = Fa, le = e;
          switch (e) {
            case "keypress":
              if (Ba(o) === 0) break e;
            case "keydown":
            case "keyup":
              I = t1;
              break;
            case "focusin":
              le = "focus", I = Ec;
              break;
            case "focusout":
              le = "blur", I = Ec;
              break;
            case "beforeblur":
            case "afterblur":
              I = Ec;
              break;
            case "click":
              if (o.button === 2) break e;
            case "auxclick":
            case "dblclick":
            case "mousedown":
            case "mousemove":
            case "mouseup":
            case "mouseout":
            case "mouseover":
            case "contextmenu":
              I = Vm;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              I = Gw;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              I = i1;
              break;
            case lv:
            case iv:
            case av:
              I = Yw;
              break;
            case uv:
              I = u1;
              break;
            case "scroll":
            case "scrollend":
              I = Iw;
              break;
            case "wheel":
              I = c1;
              break;
            case "copy":
            case "cut":
            case "paste":
              I = Kw;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              I = Um;
              break;
            case "submit":
              I = r1;
              break;
            case "toggle":
            case "beforetoggle":
              I = d1;
          }
          var ge = (t & 4) !== 0, Te = !ge && (e === "scroll" || e === "scrollend"), L = ge ? P !== null ? P + "Capture" : null : P;
          ge = [];
          for (var M = V, U; M !== null; ) {
            var Y = M;
            if (U = Y.stateNode, Y = Y.tag, Y !== 5 && Y !== 26 && Y !== 27 || U === null || L === null || (Y = Ci(M, L), Y != null && ge.push(
              ta(M, Y, U)
            )), Te) break;
            M = M.return;
          }
          0 < ge.length && (P = new I(
            P,
            le,
            null,
            o,
            B
          ), K.push({ event: P, listeners: ge }));
        }
      }
      if ((t & 7) === 0) {
        e: {
          if (I = e === "mouseover" || e === "pointerover", P = e === "mouseout" || e === "pointerout", I && o !== vc && (le = o.relatedTarget || o.fromElement) && (Ar(le) || le[sl]))
            break e;
          (P || I) && (le = B.window === B ? B : (I = B.ownerDocument) ? I.defaultView || I.parentWindow : window, P ? (I = o.relatedTarget || o.toElement, P = V, I = I ? Ar(I) : null, I !== null && (Te = c(I), ge = I.tag, I !== Te || ge !== 5 && ge !== 27 && ge !== 6) && (I = null)) : (P = null, I = V), P !== I && (ge = Vm, Y = "onMouseLeave", L = "onMouseEnter", M = "mouse", (e === "pointerout" || e === "pointerover") && (ge = Um, Y = "onPointerLeave", L = "onPointerEnter", M = "pointer"), Te = P == null ? le : bi(P), U = I == null ? le : bi(I), le = new ge(
            Y,
            M + "leave",
            P,
            o,
            B
          ), le.target = Te, le.relatedTarget = U, Y = null, Ar(B) === V && (ge = new ge(
            L,
            M + "enter",
            I,
            o,
            B
          ), ge.target = U, ge.relatedTarget = Te, Y = ge), Te = Y, ge = P && I ? $(
            P,
            I,
            y_
          ) : null, P !== null && Py(
            K,
            le,
            P,
            ge,
            !1
          ), I !== null && Te !== null && Py(
            K,
            Te,
            I,
            ge,
            !0
          )));
        }
        e: {
          if (P = V ? bi(V) : window, I = P.nodeName && P.nodeName.toLowerCase(), I === "select" || I === "input" && P.type === "file")
            var fe = Km;
          else if (Ym(P))
            if (Xm)
              fe = C1;
            else {
              fe = x1;
              var je = S1;
            }
          else
            I = P.nodeName, !I || I.toLowerCase() !== "input" || P.type !== "checkbox" && P.type !== "radio" ? V && mc(V.elementType) && (fe = Km) : fe = b1;
          if (fe && (fe = fe(e, V))) {
            km(
              K,
              fe,
              o,
              B
            );
            break e;
          }
          je && je(e, P, V);
        }
        switch (je = V ? bi(V) : window, e) {
          case "focusin":
            (Ym(je) || je.contentEditable === "true") && (yl = je, Ac = V, Ai = null);
            break;
          case "focusout":
            Ai = Ac = yl = null;
            break;
          case "mousedown":
            Mc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            Mc = !1, ov(K, o, B);
            break;
          case "selectionchange":
            if (w1) break;
          case "keydown":
          case "keyup":
            ov(K, o, B);
        }
        var me;
        if (_c)
          e: {
            switch (e) {
              case "compositionstart":
                var Se = "onCompositionStart";
                break e;
              case "compositionend":
                Se = "onCompositionEnd";
                break e;
              case "compositionupdate":
                Se = "onCompositionUpdate";
                break e;
            }
            Se = void 0;
          }
        else
          hl ? Fm(e, o) && (Se = "onCompositionEnd") : e === "keydown" && o.keyCode === 229 && (Se = "onCompositionStart");
        Se && (Im && o.locale !== "ko" && (hl || Se !== "onCompositionStart" ? Se === "onCompositionEnd" && hl && (me = Pm()) : (ko = B, xc = "value" in ko ? ko.value : ko.textContent, hl = !0)), je = Yu(V, Se), 0 < je.length && (Se = new Hm(
          Se,
          e,
          null,
          o,
          B
        ), K.push({ event: Se, listeners: je }), me ? Se.data = me : (me = qm(o), me !== null && (Se.data = me)))), (me = g1 ? m1(e, o) : v1(e, o)) && (Se = Yu(V, "onBeforeInput"), 0 < Se.length && (je = new Hm(
          "onBeforeInput",
          "beforeinput",
          null,
          o,
          B
        ), K.push({
          event: je,
          listeners: Se
        }), je.data = me)), g_(
          K,
          e,
          V,
          o,
          B
        );
      }
      zy(K, t);
    });
  }
  function ta(e, t, o) {
    return {
      instance: e,
      listener: t,
      currentTarget: o
    };
  }
  function Yu(e, t) {
    for (var o = t + "Capture", a = []; e !== null; ) {
      var s = e, f = s.stateNode;
      if (s = s.tag, s !== 5 && s !== 26 && s !== 27 || f === null || (s = Ci(e, o), s != null && a.unshift(
        ta(e, s, f)
      ), s = Ci(e, t), s != null && a.push(
        ta(e, s, f)
      )), e.tag === 3) return a;
      e = e.return;
    }
    return [];
  }
  function y_(e) {
    if (e === null) return null;
    do
      e = e.return;
    while (e && e.tag !== 5 && e.tag !== 27);
    return e || null;
  }
  function Py(e, t, o, a, s) {
    for (var f = t._reactName, v = []; o !== null && o !== a; ) {
      var _ = o, O = _.alternate, V = _.stateNode;
      if (_ = _.tag, O !== null && O === a) break;
      _ !== 5 && _ !== 26 && _ !== 27 || V === null || (O = V, s ? (V = Ci(o, f), V != null && v.unshift(
        ta(o, V, O)
      )) : s || (V = Ci(o, f), V != null && v.push(
        ta(o, V, O)
      ))), o = o.return;
    }
    v.length !== 0 && e.push({ event: t, listeners: v });
  }
  var S_ = /\r\n?/g, x_ = /\u0000|\uFFFD/g;
  function Ly(e) {
    return (typeof e == "string" ? e : "" + e).replace(S_, `
`).replace(x_, "");
  }
  function Vy(e, t) {
    return t = Ly(t), Ly(e) === t;
  }
  function Be(e, t, o, a, s, f) {
    switch (o) {
      case "children":
        if (typeof a == "string")
          t === "body" || t === "textarea" && a === "" || gl(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          t !== "body" && gl(e, "" + a);
        else return;
        break;
      case "className":
        Ha(e, "class", a);
        break;
      case "tabIndex":
        Ha(e, "tabindex", a);
        break;
      case "dir":
      case "role":
      case "viewBox":
      case "width":
      case "height":
        Ha(e, o, a);
        break;
      case "style":
        jm(e, a, f);
        return;
      case "data":
        if (t !== "object") {
          Ha(e, "data", a);
          break;
        }
      case "src":
      case "href":
        if (a === "" && (t !== "a" || o !== "href")) {
          e.removeAttribute(o);
          break;
        }
        if (a == null || typeof a == "function" || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(o);
          break;
        }
        a = Ua(a), e.setAttribute(o, a);
        break;
      case "action":
      case "formAction":
        if (typeof a == "function") {
          e.setAttribute(
            o,
            "javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')"
          );
          break;
        } else
          typeof f == "function" && (o === "formAction" ? (t !== "input" && Be(e, t, "name", s.name, s, null), Be(
            e,
            t,
            "formEncType",
            s.formEncType,
            s,
            null
          ), Be(
            e,
            t,
            "formMethod",
            s.formMethod,
            s,
            null
          ), Be(
            e,
            t,
            "formTarget",
            s.formTarget,
            s,
            null
          )) : (Be(e, t, "encType", s.encType, s, null), Be(e, t, "method", s.method, s, null), Be(e, t, "target", s.target, s, null)));
        if (a == null || typeof a == "symbol" || typeof a == "boolean") {
          e.removeAttribute(o);
          break;
        }
        a = Ua(a), e.setAttribute(o, a);
        break;
      case "onClick":
        a != null && (e.onclick = zn);
        return;
      case "onScroll":
        a != null && Me("scroll", e);
        return;
      case "onScrollEnd":
        a != null && Me("scrollend", e);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(i(61));
          if (o = a.__html, o != null) {
            if (s.children != null) throw Error(i(60));
            (f != null ? f.__html : void 0) !== o && (e.innerHTML = o);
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
        o = Ua(a), e.setAttributeNS(
          "http://www.w3.org/1999/xlink",
          "xlink:href",
          o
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
        a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(o, a) : e.removeAttribute(o);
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
        a && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(o, "") : e.removeAttribute(o);
        break;
      case "capture":
      case "download":
        a === !0 ? e.setAttribute(o, "") : a !== !1 && a != null && typeof a != "function" && typeof a != "symbol" ? e.setAttribute(o, a) : e.removeAttribute(o);
        break;
      case "cols":
      case "rows":
      case "size":
      case "span":
        a != null && typeof a != "function" && typeof a != "symbol" && !isNaN(a) && 1 <= a ? e.setAttribute(o, a) : e.removeAttribute(o);
        break;
      case "rowSpan":
      case "start":
        a == null || typeof a == "function" || typeof a == "symbol" || isNaN(a) ? e.removeAttribute(o) : e.setAttribute(o, a);
        break;
      case "popover":
        Me("beforetoggle", e), Me("toggle", e), Va(e, "popover", a);
        break;
      case "xlinkActuate":
        go(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:actuate",
          a
        );
        break;
      case "xlinkArcrole":
        go(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:arcrole",
          a
        );
        break;
      case "xlinkRole":
        go(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:role",
          a
        );
        break;
      case "xlinkShow":
        go(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:show",
          a
        );
        break;
      case "xlinkTitle":
        go(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:title",
          a
        );
        break;
      case "xlinkType":
        go(
          e,
          "http://www.w3.org/1999/xlink",
          "xlink:type",
          a
        );
        break;
      case "xmlBase":
        go(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:base",
          a
        );
        break;
      case "xmlLang":
        go(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:lang",
          a
        );
        break;
      case "xmlSpace":
        go(
          e,
          "http://www.w3.org/XML/1998/namespace",
          "xml:space",
          a
        );
        break;
      case "is":
        Va(e, "is", a);
        break;
      case "innerText":
      case "textContent":
        return;
      default:
        if (!(2 < o.length) || o[0] !== "o" && o[0] !== "O" || o[1] !== "n" && o[1] !== "N")
          o = Hw.get(o) || o, Va(e, o, a);
        else return;
    }
    Le = !0;
  }
  function gd(e, t, o, a, s, f) {
    switch (o) {
      case "style":
        jm(e, a, f);
        return;
      case "dangerouslySetInnerHTML":
        if (a != null) {
          if (typeof a != "object" || !("__html" in a))
            throw Error(i(61));
          if (o = a.__html, o != null) {
            if (s.children != null) throw Error(i(60));
            (f != null ? f.__html : void 0) !== o && (e.innerHTML = o);
          }
        }
        break;
      case "children":
        if (typeof a == "string") gl(e, a);
        else if (typeof a == "number" || typeof a == "bigint")
          gl(e, "" + a);
        else return;
        break;
      case "onScroll":
        a != null && Me("scroll", e);
        return;
      case "onScrollEnd":
        a != null && Me("scrollend", e);
        return;
      case "onClick":
        a != null && (e.onclick = zn);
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
        if (!Em.hasOwnProperty(o))
          e: {
            if (o[0] === "o" && o[1] === "n" && (s = o.endsWith("Capture"), f = o.slice(2, s ? o.length - 7 : void 0), t = e[jt] || null, t = t != null ? t[o] : null, typeof t == "function" && e.removeEventListener(f, t, s), typeof a == "function")) {
              typeof t != "function" && t !== null && (o in e ? e[o] = null : e.hasAttribute(o) && e.removeAttribute(o)), e.addEventListener(f, a, s);
              break e;
            }
            Le = !0, o in e ? e[o] = a : a === !0 ? e.setAttribute(o, "") : Va(e, o, a);
          }
        return;
    }
    Le = !0;
  }
  function Et(e, t, o) {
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
        Me("error", e), Me("load", e);
        var a = !1, s = !1, f;
        for (f in o)
          if (o.hasOwnProperty(f)) {
            var v = o[f];
            if (v != null)
              switch (f) {
                case "src":
                  a = !0;
                  break;
                case "srcSet":
                  s = !0;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  throw Error(i(137, t));
                default:
                  Be(e, t, f, v, o, null);
              }
          }
        s && Be(e, t, "srcSet", o.srcSet, o, null), a && Be(e, t, "src", o.src, o, null);
        return;
      case "input":
        Me("invalid", e);
        var _ = f = v = s = null, O = null, V = null;
        for (a in o)
          if (o.hasOwnProperty(a)) {
            var B = o[a];
            if (B != null)
              switch (a) {
                case "name":
                  s = B;
                  break;
                case "type":
                  v = B;
                  break;
                case "checked":
                  O = B;
                  break;
                case "defaultChecked":
                  V = B;
                  break;
                case "value":
                  f = B;
                  break;
                case "defaultValue":
                  _ = B;
                  break;
                case "children":
                case "dangerouslySetInnerHTML":
                  if (B != null)
                    throw Error(i(137, t));
                  break;
                default:
                  Be(e, t, a, B, o, null);
              }
          }
        Dm(
          e,
          f,
          _,
          O,
          V,
          v,
          s,
          !1
        );
        return;
      case "select":
        Me("invalid", e), a = v = f = null;
        for (s in o)
          if (o.hasOwnProperty(s) && (_ = o[s], _ != null))
            switch (s) {
              case "value":
                f = _;
                break;
              case "defaultValue":
                v = _;
                break;
              case "multiple":
                a = _;
              default:
                Be(e, t, s, _, o, null);
            }
        t = f, o = v, e.multiple = !!a, t != null ? pl(e, !!a, t, !1) : o != null && pl(e, !!a, o, !0);
        return;
      case "textarea":
        Me("invalid", e), f = s = a = null;
        for (v in o)
          if (o.hasOwnProperty(v) && (_ = o[v], _ != null))
            switch (v) {
              case "value":
                a = _;
                break;
              case "defaultValue":
                s = _;
                break;
              case "children":
                f = _;
                break;
              case "dangerouslySetInnerHTML":
                if (_ != null) throw Error(i(91));
                break;
              default:
                Be(e, t, v, _, o, null);
            }
        Mm(e, a, s, f);
        return;
      case "option":
        for (O in o)
          if (o.hasOwnProperty(O) && (a = o[O], a != null))
            switch (O) {
              case "selected":
                e.selected = a && typeof a != "function" && typeof a != "symbol";
                break;
              default:
                Be(e, t, O, a, o, null);
            }
        return;
      case "dialog":
        Me("beforetoggle", e), Me("toggle", e), Me("cancel", e), Me("close", e);
        break;
      case "iframe":
      case "object":
        Me("load", e);
        break;
      case "video":
      case "audio":
        for (a = 0; a < ea.length; a++)
          Me(ea[a], e);
        break;
      case "image":
        Me("error", e), Me("load", e);
        break;
      case "details":
        Me("toggle", e);
        break;
      case "embed":
      case "source":
      case "link":
        Me("error", e), Me("load", e);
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
        for (V in o)
          if (o.hasOwnProperty(V) && (a = o[V], a != null))
            switch (V) {
              case "children":
              case "dangerouslySetInnerHTML":
                throw Error(i(137, t));
              default:
                Be(e, t, V, a, o, null);
            }
        return;
      default:
        if (mc(t)) {
          for (B in o)
            o.hasOwnProperty(B) && (a = o[B], a !== void 0 && gd(
              e,
              t,
              B,
              a,
              o,
              void 0
            ));
          return;
        }
    }
    for (_ in o)
      o.hasOwnProperty(_) && (a = o[_], a != null && Be(e, t, _, a, o, null));
  }
  var b_ = {};
  function C_(e, t, o, a) {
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
        var s = null, f = null, v = null, _ = null, O = null, V = null, B = null;
        for (I in o) {
          var K = o[I];
          if (o.hasOwnProperty(I) && K != null)
            switch (I) {
              case "checked":
                break;
              case "value":
                break;
              case "defaultValue":
                O = K;
              default:
                a.hasOwnProperty(I) || Be(e, t, I, null, a, K);
            }
        }
        for (var P in a) {
          var I = a[P];
          if (K = o[P], a.hasOwnProperty(P) && (I != null || K != null))
            switch (P) {
              case "type":
                I !== K && (Le = !0), f = I;
                break;
              case "name":
                I !== K && (Le = !0), s = I;
                break;
              case "checked":
                I !== K && (Le = !0), V = I;
                break;
              case "defaultChecked":
                I !== K && (Le = !0), B = I;
                break;
              case "value":
                I !== K && (Le = !0), v = I;
                break;
              case "defaultValue":
                I !== K && (Le = !0), _ = I;
                break;
              case "children":
              case "dangerouslySetInnerHTML":
                if (I != null)
                  throw Error(i(137, t));
                break;
              default:
                I !== K && Be(
                  e,
                  t,
                  P,
                  I,
                  a,
                  K
                );
            }
        }
        pc(
          e,
          v,
          _,
          O,
          V,
          B,
          f,
          s
        );
        return;
      case "select":
        I = v = _ = P = null;
        for (f in o)
          if (O = o[f], o.hasOwnProperty(f) && O != null)
            switch (f) {
              case "value":
                break;
              case "multiple":
                I = O;
              default:
                a.hasOwnProperty(f) || Be(
                  e,
                  t,
                  f,
                  null,
                  a,
                  O
                );
            }
        for (s in a)
          if (f = a[s], O = o[s], a.hasOwnProperty(s) && (f != null || O != null))
            switch (s) {
              case "value":
                f !== O && (Le = !0), P = f;
                break;
              case "defaultValue":
                f !== O && (Le = !0), _ = f;
                break;
              case "multiple":
                f !== O && (Le = !0), v = f;
              default:
                f !== O && Be(
                  e,
                  t,
                  s,
                  f,
                  a,
                  O
                );
            }
        t = _, o = v, a = I, P != null ? pl(e, !!o, P, !1) : !!a != !!o && (t != null ? pl(e, !!o, t, !0) : pl(e, !!o, o ? [] : "", !1));
        return;
      case "textarea":
        I = P = null;
        for (_ in o)
          if (s = o[_], o.hasOwnProperty(_) && s != null && !a.hasOwnProperty(_))
            switch (_) {
              case "value":
                break;
              case "children":
                break;
              default:
                Be(e, t, _, null, a, s);
            }
        for (v in a)
          if (s = a[v], f = o[v], a.hasOwnProperty(v) && (s != null || f != null))
            switch (v) {
              case "value":
                s !== f && (Le = !0), P = s;
                break;
              case "defaultValue":
                s !== f && (Le = !0), I = s;
                break;
              case "children":
                break;
              case "dangerouslySetInnerHTML":
                if (s != null) throw Error(i(91));
                break;
              default:
                s !== f && Be(e, t, v, s, a, f);
            }
        Am(e, P, I);
        return;
      case "option":
        for (var le in o)
          if (P = o[le], o.hasOwnProperty(le) && P != null && !a.hasOwnProperty(le))
            switch (le) {
              case "selected":
                e.selected = !1;
                break;
              default:
                Be(
                  e,
                  t,
                  le,
                  null,
                  a,
                  P
                );
            }
        for (O in a)
          if (P = a[O], I = o[O], a.hasOwnProperty(O) && P !== I && (P != null || I != null))
            switch (O) {
              case "selected":
                P !== I && (Le = !0), e.selected = P && typeof P != "function" && typeof P != "symbol";
                break;
              default:
                Be(
                  e,
                  t,
                  O,
                  P,
                  a,
                  I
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
        for (var ge in o)
          P = o[ge], o.hasOwnProperty(ge) && P != null && !a.hasOwnProperty(ge) && Be(e, t, ge, null, a, P);
        for (V in a)
          if (P = a[V], I = o[V], a.hasOwnProperty(V) && P !== I && (P != null || I != null))
            switch (V) {
              case "children":
              case "dangerouslySetInnerHTML":
                if (P != null)
                  throw Error(i(137, t));
                break;
              default:
                Be(
                  e,
                  t,
                  V,
                  P,
                  a,
                  I
                );
            }
        return;
      default:
        if (mc(t)) {
          for (var Te in o)
            P = o[Te], o.hasOwnProperty(Te) && P !== void 0 && !a.hasOwnProperty(Te) && gd(
              e,
              t,
              Te,
              void 0,
              a,
              P
            );
          for (B in a)
            P = a[B], I = o[B], !a.hasOwnProperty(B) || P === I || P === void 0 && I === void 0 || gd(
              e,
              t,
              B,
              P,
              a,
              I
            );
          return;
        }
    }
    for (var L in o)
      P = o[L], o.hasOwnProperty(L) && P != null && !a.hasOwnProperty(L) && Be(e, t, L, null, a, P);
    for (K in a)
      P = a[K], I = o[K], !a.hasOwnProperty(K) || P === I || P == null && I == null || Be(e, t, K, P, a, I);
  }
  function Hy(e) {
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
  function E_() {
    if (typeof performance.getEntriesByType == "function") {
      for (var e = 0, t = 0, o = performance.getEntriesByType("resource"), a = 0; a < o.length; a++) {
        var s = o[a], f = s.transferSize, v = s.initiatorType, _ = s.duration;
        if (f && _ && Hy(v)) {
          for (v = 0, _ = s.responseEnd, a += 1; a < o.length; a++) {
            var O = o[a], V = O.startTime;
            if (V > _) break;
            var B = O.transferSize, K = O.initiatorType;
            B && Hy(K) && (O = O.responseEnd, v += B * (O < _ ? 1 : (_ - V) / (O - V)));
          }
          if (--a, t += 8 * (f + v) / (s.duration / 1e3), e++, 10 < e) break;
        }
      }
      if (0 < e) return t / e / 1e6;
    }
    return navigator.connection && (e = navigator.connection.downlink, typeof e == "number") ? e : 5;
  }
  var md = null, vd = null;
  function na(e) {
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  function Uy(e) {
    switch (e) {
      case "http://www.w3.org/2000/svg":
        return 1;
      case "http://www.w3.org/1998/Math/MathML":
        return 2;
      default:
        return 0;
    }
  }
  function Iy(e, t) {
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
  function By(e, t, o, a) {
    return o = na(
      o
    ).createElement(e), o[yt] = a, o[jt] = t, Et(o, e, t), dt(o), o;
  }
  function hd(e, t) {
    return e === "textarea" || e === "noscript" || typeof t.children == "string" || typeof t.children == "number" || typeof t.children == "bigint" || typeof t.dangerouslySetInnerHTML == "object" && t.dangerouslySetInnerHTML !== null && t.dangerouslySetInnerHTML.__html != null;
  }
  var yd = null;
  function w_() {
    var e = window.event;
    return e && e.type === "popstate" ? e === yd ? !1 : (yd = e, !0) : (yd = null, !1);
  }
  var Sd = typeof setTimeout == "function" ? setTimeout : void 0, __ = typeof clearTimeout == "function" ? clearTimeout : void 0, Gy = typeof Promise == "function" ? Promise : void 0, Fy = typeof requestAnimationFrame == "function" ? requestAnimationFrame : Sd, R_ = typeof queueMicrotask == "function" ? queueMicrotask : typeof Gy < "u" ? function(e) {
    return Gy.resolve(null).then(e).catch(T_);
  } : Sd;
  function T_(e) {
    setTimeout(function() {
      throw e;
    });
  }
  function pr(e) {
    return e === "head";
  }
  function qy(e, t) {
    var o = t, a = 0;
    do {
      var s = o.nextSibling;
      if (e.removeChild(o), s && s.nodeType === 8)
        if (o = s.data, o === "/$" || o === "/&") {
          if (a === 0) {
            e.removeChild(s), Ql(t);
            return;
          }
          a--;
        } else if (o === "$" || o === "$?" || o === "$~" || o === "$!" || o === "&")
          a++;
        else if (o === "html")
          Td(
            e.ownerDocument.documentElement
          );
        else if (o === "head") {
          o = e.ownerDocument.head, Td(o);
          for (var f = o.firstChild; f; ) {
            var v = f.nextSibling, _ = f.nodeName;
            f[xi] || _ === "SCRIPT" || _ === "STYLE" || _ === "LINK" && f.rel.toLowerCase() === "stylesheet" || o.removeChild(f), f = v;
          }
        } else
          o === "body" && Td(e.ownerDocument.body);
      o = s;
    } while (o);
    Ql(t);
  }
  function Yy(e, t) {
    var o = e;
    e = 0;
    do {
      var a = o.nextSibling;
      if (o.nodeType === 1 ? t ? (o._stashedDisplay = o.style.display, o.style.display = "none") : (o.style.display = o._stashedDisplay || "", o.getAttribute("style") === "" && o.removeAttribute("style")) : o.nodeType === 3 && (t ? (o._stashedText = o.nodeValue, o.nodeValue = "") : o.nodeValue = o._stashedText || ""), a && a.nodeType === 8)
        if (o = a.data, o === "/$") {
          if (e === 0) break;
          e--;
        } else
          o !== "$" && o !== "$?" && o !== "$~" && o !== "$!" || e++;
      o = a;
    } while (o);
  }
  function ky(e, t, o) {
    if (t = CSS.escape(t) !== t ? "r-" + btoa(t).replace(/=/g, "") : t, e.style.viewTransitionName = t, o != null && (e.style.viewTransitionClass = o), o = getComputedStyle(e), o.display === "inline") {
      if (t = e.getClientRects(), t.length === 1) var a = 1;
      else
        for (var s = a = 0; s < t.length; s++) {
          var f = t[s];
          0 < f.width && 0 < f.height && a++;
        }
      a === 1 && (e = e.style, e.display = t.length === 1 ? "inline-block" : "block", e.marginTop = "-" + o.paddingTop, e.marginBottom = "-" + o.paddingBottom);
    }
  }
  function Ky(e, t) {
    e = e.style, t = t.style;
    var o = t != null ? t.hasOwnProperty("viewTransitionName") ? t.viewTransitionName : t.hasOwnProperty("view-transition-name") ? t["view-transition-name"] : null : null;
    e.viewTransitionName = o == null || typeof o == "boolean" ? "" : ("" + o).trim(), o = t != null ? t.hasOwnProperty("viewTransitionClass") ? t.viewTransitionClass : t.hasOwnProperty("view-transition-class") ? t["view-transition-class"] : null : null, e.viewTransitionClass = o == null || typeof o == "boolean" ? "" : ("" + o).trim(), e.display === "inline-block" && (t == null ? e.display = e.margin = "" : (o = t.display, e.display = o == null || typeof o == "boolean" ? "" : o, o = t.margin, o != null ? e.margin = o : (o = t.hasOwnProperty("marginTop") ? t.marginTop : t["margin-top"], e.marginTop = o == null || typeof o == "boolean" ? "" : o, t = t.hasOwnProperty("marginBottom") ? t.marginBottom : t["margin-bottom"], e.marginBottom = t == null || typeof t == "boolean" ? "" : t)));
  }
  function O_(e, t, o) {
    return o = o.ownerDocument.defaultView, {
      rect: e,
      abs: t.position === "absolute" || t.position === "fixed",
      clip: t.clipPath !== "none" || t.overflow !== "visible" || t.filter !== "none" || t.mask !== "none" || t.mask !== "none" || t.borderRadius !== "0px",
      view: 0 <= e.bottom && 0 <= e.right && e.top <= o.innerHeight && e.left <= o.innerWidth
    };
  }
  function xd(e) {
    var t = e.getBoundingClientRect(), o = getComputedStyle(e);
    return O_(t, o, e);
  }
  function D_(e) {
    return e.documentElement.clientHeight;
  }
  function A_(e) {
    this.addEventListener("load", e), this.addEventListener("error", e);
  }
  function M_(e, t, o, a, s, f, v, _, O) {
    var V = t.nodeType === 9 ? t : t.ownerDocument;
    try {
      var B = V.startViewTransition({
        update: function() {
          var P = V.defaultView, I = P.navigation && P.navigation.transition, le = V.fonts.status;
          a();
          var ge = [];
          if (le === "loaded" && (D_(V), V.fonts.status === "loading" && ge.push(V.fonts.ready)), le = ge.length, e !== null)
            for (var Te = e.suspenseyImages, L = 0, M = 0; M < Te.length; M++) {
              var U = Te[M];
              if (!U.complete) {
                var Y = U.getBoundingClientRect();
                if (0 < Y.bottom && 0 < Y.right && Y.top < P.innerHeight && Y.left < P.innerWidth) {
                  if (L += mS(U), L > Xu) {
                    ge.length = le;
                    break;
                  }
                  U = new Promise(
                    A_.bind(U)
                  ), ge.push(U);
                }
              }
            }
          if (0 < ge.length)
            return P = Promise.race([
              Promise.all(ge),
              new Promise(function(fe) {
                return setTimeout(fe, 500);
              })
            ]).then(s, s), (I ? Promise.allSettled([I.finished, P]) : P).then(f, f);
          if (s(), I)
            return I.finished.then(
              f,
              f
            );
          f();
        },
        types: o
      });
      V.__reactViewTransition = B;
      var K = [];
      return B.ready.then(
        function() {
          for (var P = V.documentElement.getAnimations({
            subtree: !0
          }), I = 0; I < P.length; I++) {
            var le = P[I], ge = le.effect, Te = ge.pseudoElement;
            if (Te != null && Te.startsWith("::view-transition")) {
              K.push(le), le = ge.getKeyframes();
              for (var L = Te = void 0, M = !0, U = 0; U < le.length; U++) {
                var Y = le[U], fe = Y.width;
                if (Te === void 0) Te = fe;
                else if (Te !== fe) {
                  M = !1;
                  break;
                }
                if (fe = Y.height, L === void 0) L = fe;
                else if (L !== fe) {
                  M = !1;
                  break;
                }
                delete Y.width, delete Y.height, Y.transform === "none" && delete Y.transform;
              }
              M && Te !== void 0 && L !== void 0 && (ge.setKeyframes(le), M = getComputedStyle(
                ge.target,
                ge.pseudoElement
              ), M.width !== Te || M.height !== L) && (M = le[0], M.width = Te, M.height = L, M = le[le.length - 1], M.width = Te, M.height = L, ge.setKeyframes(le));
            }
          }
          v();
        },
        function(P) {
          V.__reactViewTransition === B && (V.__reactViewTransition = null);
          try {
            if (typeof P == "object" && P !== null)
              switch (P.name) {
                case "InvalidStateError":
                  (P.message === "View transition was skipped because document visibility state is hidden." || P.message === "Skipping view transition because document visibility state has become hidden." || P.message === "Skipping view transition because viewport size changed." || P.message === "Transition was aborted because of invalid state") && (P = null);
              }
            P !== null && O(P);
          } finally {
            a(), s(), v();
          }
        }
      ), B.finished.finally(function() {
        for (var P = 0; P < K.length; P++)
          K[P].cancel();
        V.__reactViewTransition === B && (V.__reactViewTransition = null), _();
      }), B;
    } catch {
      return a(), s(), v(), null;
    }
  }
  function Qr(e, t) {
    this._scope = document.documentElement, this._selector = "::view-transition-" + e + "(" + t + ")";
  }
  Qr.prototype.animate = function(e, t) {
    return t = typeof t == "number" ? { duration: t } : H({}, t), t.pseudoElement = this._selector, this._scope.animate(e, t);
  }, Qr.prototype.getAnimations = function() {
    for (var e = this._scope, t = this._selector, o = e.getAnimations({ subtree: !0 }), a = [], s = 0; s < o.length; s++) {
      var f = o[s].effect;
      f !== null && f.target === e && f.pseudoElement === t && a.push(o[s]);
    }
    return a;
  }, Qr.prototype.getComputedStyle = function() {
    return getComputedStyle(this._scope, this._selector);
  };
  function Xy(e) {
    return {
      name: e,
      group: new Qr("group", e),
      imagePair: new Qr("image-pair", e),
      old: new Qr("old", e),
      new: new Qr("new", e)
    };
  }
  function Jt(e) {
    this._fragmentFiber = e, this._observers = this._eventListeners = null;
  }
  Jt.prototype.addEventListener = function(e, t, o) {
    var a = null, s = null;
    if (!(o != null && typeof o != "boolean" && (a = o.signal || null, a !== null && a.aborted))) {
      this._eventListeners === null && (this._eventListeners = []);
      var f = this._eventListeners;
      if (Qy(f, e, t, o) === -1) {
        var v = this, _ = t;
        o != null && typeof o != "boolean" && o.once === !0 && (_ = function(O) {
          v.removeEventListener(
            e,
            t,
            o
          ), typeof t == "function" ? t.call(this, O) : t.handleEvent(O);
        }), a !== null && (s = v.removeEventListener.bind(
          v,
          e,
          t,
          o
        ), a.addEventListener("abort", s, { once: !0 }), s = a.removeEventListener.bind(a, "abort", s)), a = ql(o), f.push({
          type: e,
          listener: t,
          optionsOrUseCapture: o,
          attachedListener: _,
          cleanup: s
        }), h(
          this._fragmentFiber.child,
          !1,
          N_,
          e,
          _,
          a
        );
      }
      this._eventListeners = f;
    }
  };
  function N_(e, t, o, a) {
    return R(e).addEventListener(
      t,
      o,
      a
    ), !1;
  }
  Jt.prototype.removeEventListener = function(e, t, o) {
    var a = this._eventListeners;
    if (a !== null && (t = Qy(
      a,
      e,
      t,
      o
    ), t !== -1)) {
      var s = a[t];
      o = s.attachedListener;
      var f = s.cleanup;
      s = ql(s.optionsOrUseCapture), h(
        this._fragmentFiber.child,
        !1,
        j_,
        e,
        o,
        s
      ), a.splice(t, 1), f !== null && f();
    }
  };
  function j_(e, t, o, a) {
    return R(e).removeEventListener(
      t,
      o,
      a
    ), !1;
  }
  function ql(e) {
    return e != null && typeof e != "boolean" && (e.once === !0 || e.signal instanceof AbortSignal) ? { capture: e.capture, passive: e.passive } : e;
  }
  function Zy(e) {
    return e == null ? "c=0" : typeof e == "boolean" ? "c=" + (e ? "1" : "0") : "c=" + (e.capture ? "1" : "0");
  }
  function Qy(e, t, o, a) {
    if (e.length === 0) return -1;
    a = Zy(a);
    for (var s = 0; s < e.length; s++) {
      var f = e[s];
      if (f.type === t && f.listener === o && Zy(f.optionsOrUseCapture) === a)
        return s;
    }
    return -1;
  }
  Jt.prototype.dispatchEvent = function(e) {
    var t = S(
      this._fragmentFiber
    );
    if (t === null) return !0;
    t = R(t);
    var o = this._eventListeners;
    if (o !== null && 0 < o.length || !e.bubbles) {
      var a = t.nodeType === 9 ? t.createComment("") : document.createTextNode("");
      if (o)
        for (var s = 0; s < o.length; s++) {
          var f = o[s];
          a.addEventListener(
            f.type,
            f.attachedListener,
            ql(f.optionsOrUseCapture)
          );
        }
      if (t.appendChild(a), e = a.dispatchEvent(e), o)
        for (s = 0; s < o.length; s++)
          f = o[s], a.removeEventListener(
            f.type,
            f.attachedListener,
            ql(f.optionsOrUseCapture)
          );
      return t.removeChild(a), e;
    }
    return t.dispatchEvent(e);
  }, Jt.prototype.focus = function(e) {
    h(
      this._fragmentFiber.child,
      !0,
      Jy,
      e,
      void 0,
      void 0
    );
  };
  function Jy(e, t) {
    return e.tag === 6 ? !1 : (e = R(e), q_(e, t));
  }
  Jt.prototype.focusLast = function(e) {
    var t = [];
    h(
      this._fragmentFiber.child,
      !0,
      bd,
      t,
      void 0,
      void 0
    );
    for (var o = t.length - 1; 0 <= o && !Jy(t[o], e); o--) ;
  };
  function bd(e, t) {
    return t.push(e), !1;
  }
  Jt.prototype.blur = function() {
    var e = S(
      this._fragmentFiber
    );
    e !== null && (e = R(e), e = na(e).activeElement, e !== null && h(
      this._fragmentFiber.child,
      !1,
      z_,
      e,
      void 0,
      void 0
    ));
  };
  function z_(e, t) {
    return e.tag === 6 ? !1 : (e = R(e), e === t || e.contains(t) ? (t.blur(), !0) : !1);
  }
  Jt.prototype.observeUsing = function(e) {
    this._observers === null && (this._observers = /* @__PURE__ */ new Set()), this._observers.add(e), h(
      this._fragmentFiber.child,
      !1,
      $_,
      e,
      void 0,
      void 0
    );
  };
  function $_(e, t) {
    return e.tag === 6 || (e = R(e), t.observe(e)), !1;
  }
  Jt.prototype.unobserveUsing = function(e) {
    var t = this._observers;
    if (t !== null && t.has(e)) {
      t.delete(e), h(
        this._fragmentFiber.child,
        !1,
        P_,
        e,
        void 0,
        void 0
      );
      for (var o = t = 0; o < Rn.length; o++) {
        var a = Rn[o];
        a.fragmentInstance === this && a.observer === e ? e.unobserve(a.instance) : Rn[t++] = a;
      }
      Rn.length = t;
    }
  };
  function P_(e, t) {
    return e.tag === 6 || (e = R(e), t.unobserve(e)), !1;
  }
  var Rn = [], Cd = !1;
  function L_(e, t, o) {
    Rn.push({
      fragmentInstance: e,
      observer: t,
      instance: o
    }), Cd || (Cd = !0, Y_(function() {
      Cd = !1;
      var a = Rn;
      Rn = [];
      for (var s = 0; s < a.length; s++) {
        var f = a[s];
        f.observer.unobserve(f.instance);
      }
    }));
  }
  Jt.prototype.getClientRects = function() {
    var e = [];
    return h(
      this._fragmentFiber.child,
      !1,
      V_,
      e,
      void 0,
      void 0
    ), e;
  };
  function V_(e, t) {
    if (e.tag === 6) {
      e = e.stateNode;
      var o = e.ownerDocument.createRange();
      o.selectNodeContents(e), t.push.apply(t, o.getClientRects());
    } else
      e = R(e), t.push.apply(t, e.getClientRects());
    return !1;
  }
  Jt.prototype.getRootNode = function(e) {
    var t = S(
      this._fragmentFiber
    );
    return t === null ? this : R(t).getRootNode(e);
  }, Jt.prototype.compareDocumentPosition = function(e) {
    var t = S(
      this._fragmentFiber
    );
    if (t === null) return Node.DOCUMENT_POSITION_DISCONNECTED;
    var o = [];
    h(
      this._fragmentFiber.child,
      !1,
      bd,
      o,
      void 0,
      void 0
    );
    var a = R(t);
    if (o.length === 0) {
      if (o = a, C(this._fragmentFiber)) {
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
        t != null && (o = t);
      }
      t = this._fragmentFiber;
      var s = a = o.compareDocumentPosition(e);
      return o === e ? s = Node.DOCUMENT_POSITION_CONTAINS : a & Node.DOCUMENT_POSITION_CONTAINED_BY && (o = w(t)[1], o === null ? s = Node.DOCUMENT_POSITION_PRECEDING : (e = R(o).compareDocumentPosition(
        e
      ), s = e === 0 || e & Node.DOCUMENT_POSITION_FOLLOWING ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING)), s |= Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
    }
    t = R(o[0]), s = R(o[o.length - 1]);
    var f = C(this._fragmentFiber) ? t.parentElement : a;
    if (f == null)
      return Node.DOCUMENT_POSITION_DISCONNECTED;
    a = f.compareDocumentPosition(t) & Node.DOCUMENT_POSITION_CONTAINED_BY, f = f.compareDocumentPosition(s) & Node.DOCUMENT_POSITION_CONTAINED_BY;
    var v = t.compareDocumentPosition(e), _ = s.compareDocumentPosition(e), O = v & Node.DOCUMENT_POSITION_CONTAINED_BY || _ & Node.DOCUMENT_POSITION_CONTAINED_BY;
    return _ = a && f && v & Node.DOCUMENT_POSITION_FOLLOWING && _ & Node.DOCUMENT_POSITION_PRECEDING, t = a && t === e || f && s === e || O || _ ? Node.DOCUMENT_POSITION_CONTAINED_BY : !a && t === e || !f && s === e ? Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC : v, t & Node.DOCUMENT_POSITION_DISCONNECTED || t & Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC || H_(
      t,
      this._fragmentFiber,
      o[0],
      o[o.length - 1],
      e
    ) ? t : Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC;
  };
  function H_(e, t, o, a, s) {
    var f = Ar(s);
    if (e & Node.DOCUMENT_POSITION_CONTAINED_BY) {
      if (o = !!f)
        e: {
          for (; f !== null; ) {
            if (f.tag === 7 && (f === t || f.alternate === t)) {
              o = !0;
              break e;
            }
            f = f.return;
          }
          o = !1;
        }
      return o;
    }
    if (e & Node.DOCUMENT_POSITION_CONTAINS) {
      if (f === null)
        return f = s.ownerDocument, s === f || s === f.documentElement || s === f.body;
      e: {
        for (f = t, t = S(t); f !== null; ) {
          if (!(f.tag !== 5 && f.tag !== 3 && f.tag !== 27 || f !== t && f.alternate !== t)) {
            f = !0;
            break e;
          }
          f = f.return;
        }
        f = !1;
      }
      return f;
    }
    return e & Node.DOCUMENT_POSITION_PRECEDING ? ((t = !!f) && !(t = f === o) && (t = $(
      o,
      f,
      z
    ), t === null ? t = !1 : (h(
      t,
      !0,
      j,
      f,
      o
    ), f = T, T = null, t = f !== null)), t) : e & Node.DOCUMENT_POSITION_FOLLOWING ? ((t = !!f) && !(t = f === a) && (t = $(
      a,
      f,
      z
    ), t === null ? t = !1 : (h(
      t,
      !0,
      N,
      f,
      a
    ), f = T, A = T = null, t = f !== null)), t) : !1;
  }
  function Wy(e, t) {
    var o = e.ownerDocument.createRange();
    o.selectNodeContents(e), e = o.getBoundingClientRect(), window.scrollTo(
      window.scrollX + e.left,
      t ? window.scrollY + e.top : window.scrollY + e.bottom - window.innerHeight
    );
  }
  Jt.prototype.scrollIntoView = function(e) {
    if (typeof e == "object") throw Error(i(566));
    var t = [];
    h(
      this._fragmentFiber.child,
      !1,
      bd,
      t,
      void 0,
      void 0
    );
    var o = e !== !1;
    if (t.length === 0) {
      var a = w(
        this._fragmentFiber
      );
      if (a = o ? a[1] || a[0] || S(this._fragmentFiber) : a[0] || a[1], a === null) return;
      if (a.tag === 6) {
        e = R(a), Wy(e, o);
        return;
      }
      if (a = R(a), a.nodeType !== 9) {
        if (a.nodeType === 11) {
          o = "host" in a ? a.host : null, o !== null && o.scrollIntoView(e);
          return;
        }
        a.scrollIntoView(e);
      }
    }
    for (a = o ? t.length - 1 : 0; a !== (o ? -1 : t.length); ) {
      var s = t[a];
      s.tag === 6 ? (s = R(s), Wy(s, o)) : R(s).scrollIntoView(e), a += o ? -1 : 1;
    }
  };
  function U_(e, t) {
    return e = R(e), eS(e, t), !1;
  }
  function eS(e, t) {
    e.reactFragments == null && (e.reactFragments = /* @__PURE__ */ new Set()), e.reactFragments.add(t);
  }
  function tS(e, t) {
    var o = t._eventListeners;
    if (o !== null)
      for (var a = 0; a < o.length; a++) {
        var s = o[a];
        e.addEventListener(
          s.type,
          s.attachedListener,
          ql(s.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (o = t._observers, o !== null && o.forEach(function(f) {
      for (var v = 0, _ = 0; _ < Rn.length; _++) {
        var O = Rn[_];
        (O.fragmentInstance !== t || O.observer !== f || O.instance !== e) && (Rn[v++] = O);
      }
      Rn.length = v, f.observe(e);
    }), eS(e, t));
  }
  function I_(e, t) {
    var o = t._eventListeners;
    if (o !== null)
      for (var a = 0; a < o.length; a++) {
        var s = o[a];
        e.removeEventListener(
          s.type,
          s.attachedListener,
          ql(s.optionsOrUseCapture)
        );
      }
    e.nodeType !== 3 && (o = t._observers, o !== null && o.forEach(function(f) {
      typeof f.rootMargin == "string" ? L_(
        t,
        f,
        e
      ) : f.unobserve(e);
    }), e.reactFragments != null && e.reactFragments.delete(t));
  }
  function Ed(e) {
    var t = e.firstChild;
    for (t && t.nodeType === 10 && (t = t.nextSibling); t; ) {
      var o = t;
      switch (t = t.nextSibling, o.nodeName) {
        case "HTML":
        case "HEAD":
        case "BODY":
          Ed(o), La(o);
          continue;
        case "SCRIPT":
        case "STYLE":
          continue;
        case "LINK":
          if (o.rel.toLowerCase() === "stylesheet") continue;
      }
      e.removeChild(o);
    }
  }
  function B_(e, t, o, a) {
    for (; e.nodeType === 1; ) {
      var s = o;
      if (e.nodeName.toLowerCase() !== t.toLowerCase()) {
        if (!a && (e.nodeName !== "INPUT" || e.type !== "hidden"))
          break;
      } else if (a) {
        if (!e[xi])
          switch (t) {
            case "meta":
              if (!e.hasAttribute("itemprop")) break;
              return e;
            case "link":
              if (f = e.getAttribute("rel"), f === "stylesheet" && e.hasAttribute("data-precedence"))
                break;
              if (f !== s.rel || e.getAttribute("href") !== (s.href == null || s.href === "" ? null : s.href) || e.getAttribute("crossorigin") !== (s.crossOrigin == null ? null : s.crossOrigin) || e.getAttribute("title") !== (s.title == null ? null : s.title))
                break;
              return e;
            case "style":
              if (e.hasAttribute("data-precedence")) break;
              return e;
            case "script":
              if (f = e.getAttribute("src"), (f !== (s.src == null ? null : s.src) || e.getAttribute("type") !== (s.type == null ? null : s.type) || e.getAttribute("crossorigin") !== (s.crossOrigin == null ? null : s.crossOrigin)) && f && e.hasAttribute("async") && !e.hasAttribute("itemprop"))
                break;
              return e;
            default:
              return e;
          }
      } else if (t === "input" && e.type === "hidden") {
        var f = s.name == null ? null : "" + s.name;
        if (s.type === "hidden" && e.getAttribute("name") === f)
          return e;
      } else return e;
      if (e = cn(e.nextSibling), e === null) break;
    }
    return null;
  }
  function G_(e, t, o) {
    if (t === "") return null;
    for (; e.nodeType !== 3; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !o || (e = cn(e.nextSibling), e === null)) return null;
    return e;
  }
  function nS(e, t) {
    for (; e.nodeType !== 8; )
      if ((e.nodeType !== 1 || e.nodeName !== "INPUT" || e.type !== "hidden") && !t || (e = cn(e.nextSibling), e === null)) return null;
    return e;
  }
  function wd(e) {
    return e.data === "$?" || e.data === "$~";
  }
  function _d(e) {
    return e.data === "$!" || e.data === "$?" && e.ownerDocument.readyState !== "loading";
  }
  function F_(e, t) {
    var o = e.ownerDocument;
    if (e.data === "$~") e._reactRetry = t;
    else if (e.data !== "$?" || o.readyState !== "loading")
      t();
    else {
      var a = function() {
        t(), o.removeEventListener("DOMContentLoaded", a);
      };
      o.addEventListener("DOMContentLoaded", a), e._reactRetry = a;
    }
  }
  function cn(e) {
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
  var Rd = null;
  function oS(e) {
    e = e.nextSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var o = e.data;
        if (o === "/$" || o === "/&") {
          if (t === 0)
            return cn(e.nextSibling);
          t--;
        } else
          o !== "$" && o !== "$!" && o !== "$?" && o !== "$~" && o !== "&" || t++;
      }
      e = e.nextSibling;
    }
    return null;
  }
  function rS(e) {
    e = e.previousSibling;
    for (var t = 0; e; ) {
      if (e.nodeType === 8) {
        var o = e.data;
        if (o === "$" || o === "$!" || o === "$?" || o === "$~" || o === "&") {
          if (t === 0) return e;
          t--;
        } else o !== "/$" && o !== "/&" || t++;
      }
      e = e.previousSibling;
    }
    return null;
  }
  function q_(e, t) {
    function o() {
      a = !0;
    }
    if (e.ownerDocument.activeElement === e) return !0;
    var a = !1;
    try {
      e.ownerDocument.addEventListener("focus", o, !0), (e.focus || HTMLElement.prototype.focus).call(e, t);
    } finally {
      e.ownerDocument.removeEventListener("focus", o, !0);
    }
    return a;
  }
  function Y_(e) {
    Fy(function() {
      Fy(function(t) {
        return e(t);
      });
    });
  }
  function lS(e, t, o) {
    switch (t = na(o), e) {
      case "html":
        if (e = t.documentElement, !e) throw Error(i(452));
        return e;
      case "head":
        if (e = t.head, !e) throw Error(i(453));
        return e;
      case "body":
        if (e = t.body, !e) throw Error(i(454));
        return e;
      default:
        throw Error(i(451));
    }
  }
  function iS(e, t, o) {
    for (var a in o) {
      var s = o[a];
      o.hasOwnProperty(a) && s != null && Be(e, t, a, null, b_, s);
    }
    o.dangerouslySetInnerHTML != null && (e.textContent = ""), e.onclick === zn && (e.onclick = null), La(e);
  }
  function Td(e) {
    for (var t = e.attributes; t.length; )
      e.removeAttributeNode(t[0]);
    La(e);
  }
  var fn = /* @__PURE__ */ new Map(), aS = /* @__PURE__ */ new Set();
  function oa(e) {
    if (typeof e.getRootNode == "function") {
      var t = e.getRootNode();
      if (t.nodeType === 9 || t.nodeType === 11) return t;
    }
    return e.nodeType === 9 ? e : e.ownerDocument;
  }
  var To = ce.d;
  ce.d = {
    f: k_,
    r: K_,
    D: X_,
    C: Z_,
    L: Q_,
    m: J_,
    X: eR,
    S: W_,
    M: tR
  };
  function k_() {
    var e = To.f(), t = Uu();
    return e || t;
  }
  function K_(e) {
    var t = cl(e);
    t !== null && t.tag === 5 && t.type === "form" ? sh(t) : To.r(e);
  }
  var Yl = typeof document > "u" ? null : document;
  function uS(e, t, o) {
    var a = Yl;
    if (a && typeof t == "string" && t) {
      var s = nn(t);
      s = 'link[rel="' + e + '"][href="' + s + '"]', typeof o == "string" && (s += '[crossorigin="' + o + '"]'), aS.has(s) || (aS.add(s), e = { rel: e, crossOrigin: o, href: t }, a.querySelector(s) === null && (t = a.createElement("link"), Et(t, "link", e), dt(t), a.head.appendChild(t)));
    }
  }
  function X_(e) {
    To.D(e), uS("dns-prefetch", e, null);
  }
  function Z_(e, t) {
    To.C(e, t), uS("preconnect", e, t);
  }
  function Q_(e, t, o) {
    To.L(e, t, o);
    var a = Yl;
    if (a && e && t) {
      var s = 'link[rel="preload"][as="' + nn(t) + '"]';
      t === "image" && o && o.imageSrcSet ? (s += '[imagesrcset="' + nn(
        o.imageSrcSet
      ) + '"]', typeof o.imageSizes == "string" && (s += '[imagesizes="' + nn(
        o.imageSizes
      ) + '"]')) : s += '[href="' + nn(e) + '"]';
      var f = s;
      switch (t) {
        case "style":
          f = kl(e);
          break;
        case "script":
          f = Kl(e);
      }
      if (!(fn.has(f) || (e = H(
        {
          rel: "preload",
          href: t === "image" && o && o.imageSrcSet ? void 0 : e,
          as: t
        },
        o
      ), fn.set(f, e), a.querySelector(s) !== null || t === "style" && a.querySelector(ra(f)) || t === "script" && a.querySelector(la(f))))) {
        var v = a.createElement("link");
        Et(v, "link", e), t === "style" && (v[Pa] = !0, v.onload = v.onerror = function() {
          bm(v);
        }), dt(v), a.head.appendChild(v);
      }
    }
  }
  function J_(e, t) {
    To.m(e, t);
    var o = Yl;
    if (o && e) {
      var a = t && typeof t.as == "string" ? t.as : "script", s = 'link[rel="modulepreload"][as="' + nn(a) + '"][href="' + nn(e) + '"]', f = s;
      switch (a) {
        case "audioworklet":
        case "paintworklet":
        case "serviceworker":
        case "sharedworker":
        case "worker":
        case "script":
          f = Kl(e);
      }
      if (!fn.has(f) && (e = H({ rel: "modulepreload", href: e }, t), fn.set(f, e), o.querySelector(s) === null)) {
        switch (a) {
          case "audioworklet":
          case "paintworklet":
          case "serviceworker":
          case "sharedworker":
          case "worker":
          case "script":
            if (o.querySelector(la(f)))
              return;
        }
        a = o.createElement("link"), Et(a, "link", e), dt(a), o.head.appendChild(a);
      }
    }
  }
  function W_(e, t, o) {
    To.S(e, t, o);
    var a = Yl;
    if (a && e) {
      var s = fl(a).hoistableStyles, f = kl(e);
      t = t || "default";
      var v = s.get(f);
      if (!v) {
        var _ = { loading: 0, preload: null };
        if (v = a.querySelector(
          ra(f)
        ))
          _.loading = 5;
        else {
          e = H(
            { rel: "stylesheet", href: e, "data-precedence": t },
            o
          ), (o = fn.get(f)) && Od(e, o);
          var O = v = a.createElement("link");
          dt(O), Et(O, "link", e), O._p = new Promise(function(V, B) {
            O.onload = V, O.onerror = B;
          }), O.addEventListener("load", function() {
            _.loading |= 1;
          }), O.addEventListener("error", function() {
            _.loading |= 2;
          }), _.loading |= 4, ku(v, t, a);
        }
        v = {
          type: "stylesheet",
          instance: v,
          count: 1,
          state: _
        }, s.set(f, v);
      }
    }
  }
  function eR(e, t) {
    To.X(e, t);
    var o = Yl;
    if (o && e) {
      var a = fl(o).hoistableScripts, s = Kl(e), f = a.get(s);
      f || (f = o.querySelector(la(s)), f || (e = H({ src: e, async: !0 }, t), (t = fn.get(s)) && Dd(e, t), f = o.createElement("script"), dt(f), Et(f, "link", e), o.head.appendChild(f)), f = {
        type: "script",
        instance: f,
        count: 1,
        state: null
      }, a.set(s, f));
    }
  }
  function tR(e, t) {
    To.M(e, t);
    var o = Yl;
    if (o && e) {
      var a = fl(o).hoistableScripts, s = Kl(e), f = a.get(s);
      f || (f = o.querySelector(la(s)), f || (e = H({ src: e, async: !0, type: "module" }, t), (t = fn.get(s)) && Dd(e, t), f = o.createElement("script"), dt(f), Et(f, "link", e), o.head.appendChild(f)), f = {
        type: "script",
        instance: f,
        count: 1,
        state: null
      }, a.set(s, f));
    }
  }
  function sS(e, t, o, a) {
    var s = (s = jn.current) ? oa(s) : null;
    if (!s) throw Error(i(446));
    switch (e) {
      case "meta":
      case "title":
        return null;
      case "style":
        return typeof o.precedence == "string" && typeof o.href == "string" ? (o = kl(o.href), t = fl(
          s
        ).hoistableStyles, a = t.get(o), a || (a = {
          type: "style",
          instance: null,
          count: 0,
          state: null
        }, t.set(o, a)), a) : { type: "void", instance: null, count: 0, state: null };
      case "link":
        if (o.rel === "stylesheet" && typeof o.href == "string" && typeof o.precedence == "string") {
          e = kl(o.href);
          var f = fl(
            s
          ).hoistableStyles, v = f.get(e);
          if (v || (s = s.ownerDocument || s, v = {
            type: "stylesheet",
            instance: null,
            count: 0,
            state: { loading: 0, preload: null }
          }, f.set(e, v), (f = s.querySelector(
            ra(e)
          )) ? f._p || (v.instance = f, v.state.loading = 5) : (f = fn.get(e), f || (f = {
            rel: "preload",
            as: "style",
            href: o.href,
            crossOrigin: o.crossOrigin,
            integrity: o.integrity,
            media: o.media,
            hrefLang: o.hrefLang,
            referrerPolicy: o.referrerPolicy
          }, fn.set(e, f)), nR(
            s,
            e,
            f,
            v.state
          ))), t && a === null)
            throw Error(i(528, ""));
          return v;
        }
        if (t && a !== null)
          throw Error(i(529, ""));
        return null;
      case "script":
        return t = o.async, o = o.src, typeof o == "string" && t && typeof t != "function" && typeof t != "symbol" ? (o = Kl(o), t = fl(
          s
        ).hoistableScripts, a = t.get(o), a || (a = {
          type: "script",
          instance: null,
          count: 0,
          state: null
        }, t.set(o, a)), a) : { type: "void", instance: null, count: 0, state: null };
      default:
        throw Error(i(444, e));
    }
  }
  function kl(e) {
    return 'href="' + nn(e) + '"';
  }
  function ra(e) {
    return 'link[rel="stylesheet"][' + e + "]";
  }
  function cS(e) {
    return H({}, e, {
      "data-precedence": e.precedence,
      precedence: null
    });
  }
  function nR(e, t, o, a) {
    if (t = e.querySelector(
      'link[rel="preload"][as="style"][' + t + "]"
    )) {
      if (t[Pa] !== !0) {
        a.loading = 1;
        return;
      }
    } else
      t = e.createElement("link"), t[Pa] = !0, t.onload = t.onerror = bm.bind(null, t), Et(t, "link", o), dt(t), e.head.appendChild(t);
    a.preload = t, t.addEventListener("load", function() {
      return a.loading |= 1;
    }), t.addEventListener("error", function() {
      return a.loading |= 2;
    });
  }
  function Kl(e) {
    return '[src="' + nn(e) + '"]';
  }
  function la(e) {
    return "script[async]" + e;
  }
  function fS(e, t, o) {
    if (t.count++, t.instance === null)
      switch (t.type) {
        case "style":
          var a = e.querySelector(
            'style[data-href~="' + nn(o.href) + '"]'
          );
          if (a)
            return t.instance = a, dt(a), a;
          var s = H({}, o, {
            "data-href": o.href,
            "data-precedence": o.precedence,
            href: null,
            precedence: null
          });
          return a = (e.ownerDocument || e).createElement(
            "style"
          ), dt(a), Et(a, "style", s), ku(a, o.precedence, e), t.instance = a;
        case "stylesheet":
          s = kl(o.href);
          var f = e.querySelector(
            ra(s)
          );
          if (f)
            return t.state.loading |= 4, t.instance = f, dt(f), f;
          a = cS(o), (s = fn.get(s)) && Od(a, s), f = (e.ownerDocument || e).createElement("link"), dt(f);
          var v = f;
          return v._p = new Promise(function(_, O) {
            v.onload = _, v.onerror = O;
          }), Et(f, "link", a), t.state.loading |= 4, ku(f, o.precedence, e), t.instance = f;
        case "script":
          return f = Kl(o.src), (s = e.querySelector(
            la(f)
          )) ? (t.instance = s, dt(s), s) : (a = o, (s = fn.get(f)) && (a = H({}, o), Dd(a, s)), e = e.ownerDocument || e, s = e.createElement("script"), dt(s), Et(s, "link", a), e.head.appendChild(s), t.instance = s);
        case "void":
          return null;
        default:
          throw Error(i(443, t.type));
      }
    else
      t.type === "stylesheet" && (t.state.loading & 4) === 0 && (a = t.instance, t.state.loading |= 4, ku(a, o.precedence, e));
    return t.instance;
  }
  function ku(e, t, o) {
    for (var a = o.querySelectorAll(
      'link[rel="stylesheet"][data-precedence],style[data-precedence]'
    ), s = a.length ? a[a.length - 1] : null, f = s, v = 0; v < a.length; v++) {
      var _ = a[v];
      if (_.dataset.precedence === t) f = _;
      else if (f !== s) break;
    }
    f ? f.parentNode.insertBefore(e, f.nextSibling) : (t = o.nodeType === 9 ? o.head : o, t.insertBefore(e, t.firstChild));
  }
  function Od(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.title == null && (e.title = t.title);
  }
  function Dd(e, t) {
    e.crossOrigin == null && (e.crossOrigin = t.crossOrigin), e.referrerPolicy == null && (e.referrerPolicy = t.referrerPolicy), e.integrity == null && (e.integrity = t.integrity);
  }
  var Ku = null;
  function dS(e, t, o) {
    if (Ku === null) {
      var a = /* @__PURE__ */ new Map(), s = Ku = /* @__PURE__ */ new Map();
      s.set(o, a);
    } else
      s = Ku, a = s.get(o), a || (a = /* @__PURE__ */ new Map(), s.set(o, a));
    if (a.has(e)) return a;
    for (a.set(e, null), o = o.getElementsByTagName(e), s = 0; s < o.length; s++) {
      var f = o[s];
      if (!(f[xi] || f[yt] || e === "link" && f.getAttribute("rel") === "stylesheet") && f.namespaceURI !== "http://www.w3.org/2000/svg") {
        var v = f.getAttribute(t) || "";
        v = e + v;
        var _ = a.get(v);
        _ ? _.push(f) : a.set(v, [f]);
      }
    }
    return a;
  }
  function Ad(e, t, o) {
    e = e.ownerDocument || e, e.head.insertBefore(
      o,
      t === "title" ? e.querySelector("head > title") : null
    );
  }
  function oR(e, t, o) {
    if (o === 1 || t.itemProp != null) return !1;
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
  function pS(e, t) {
    return e === "img" && t.src != null && t.src !== "" && t.onLoad == null && t.loading !== "lazy";
  }
  function gS(e) {
    return !(e.type === "stylesheet" && (e.state.loading & 3) === 0);
  }
  function mS(e) {
    return (e.width || 100) * (e.height || 100) * (typeof devicePixelRatio == "number" ? devicePixelRatio : 1) * 0.25;
  }
  function vS(e, t) {
    typeof t.decode == "function" && (e.imgCount++, t.complete || (e.imgBytes += mS(t), e.suspenseyImages.push(t)), e = iR.bind(e), t.decode().then(e, e));
  }
  function rR(e, t, o, a) {
    if (o.type === "stylesheet" && (typeof a.media != "string" || matchMedia(a.media).matches !== !1) && (o.state.loading & 4) === 0) {
      if (o.instance === null) {
        var s = kl(a.href), f = t.querySelector(
          ra(s)
        );
        if (f) {
          t = f._p, t !== null && typeof t == "object" && typeof t.then == "function" && (e.count++, e = ia.bind(e), t.then(e, e)), o.state.loading |= 4, o.instance = f, dt(f);
          return;
        }
        f = t.ownerDocument || t, a = cS(a), (s = fn.get(s)) && Od(a, s), f = f.createElement("link"), dt(f);
        var v = f;
        v._p = new Promise(function(_, O) {
          v.onload = _, v.onerror = O;
        }), Et(f, "link", a), o.instance = f;
      }
      e.stylesheets === null && (e.stylesheets = /* @__PURE__ */ new Map()), e.stylesheets.set(o, t), (t = o.state.preload) && (o.state.loading & 3) === 0 && (e.count++, o = ia.bind(e), t.addEventListener("load", o), t.addEventListener("error", o));
    }
  }
  var Xu = 0;
  function lR(e, t) {
    return e.stylesheets && e.count === 0 && Qu(e, e.stylesheets), 0 < e.count || 0 < e.imgCount ? function(o) {
      var a = setTimeout(function() {
        if (e.stylesheets && Qu(e, e.stylesheets), e.unsuspend) {
          var f = e.unsuspend;
          e.unsuspend = null, f();
        }
      }, 6e4 + t);
      0 < e.imgBytes && Xu === 0 && (Xu = 62500 * E_());
      var s = setTimeout(
        function() {
          if (e.waitingForImages = !1, e.count === 0 && (e.stylesheets && Qu(e, e.stylesheets), e.unsuspend)) {
            var f = e.unsuspend;
            e.unsuspend = null, f();
          }
        },
        (e.imgBytes > Xu ? 50 : 800) + t
      );
      return e.unsuspend = o, function() {
        e.unsuspend = null, clearTimeout(a), clearTimeout(s);
      };
    } : null;
  }
  function hS(e) {
    if (e.count === 0 && (e.imgCount === 0 || !e.waitingForImages)) {
      if (e.stylesheets) Qu(e, e.stylesheets);
      else if (e.unsuspend) {
        var t = e.unsuspend;
        e.unsuspend = null, t();
      }
    }
  }
  function ia() {
    this.count--, hS(this);
  }
  function iR() {
    this.imgCount--, hS(this);
  }
  var Zu = null;
  function Qu(e, t) {
    e.stylesheets = null, e.unsuspend !== null && (e.count++, Zu = /* @__PURE__ */ new Map(), t.forEach(aR, e), Zu = null, ia.call(e));
  }
  function aR(e, t) {
    if (!(t.state.loading & 4)) {
      var o = Zu.get(e);
      if (o) var a = o.get(null);
      else {
        o = /* @__PURE__ */ new Map(), Zu.set(e, o);
        for (var s = e.querySelectorAll(
          "link[data-precedence],style[data-precedence]"
        ), f = 0; f < s.length; f++) {
          var v = s[f];
          (v.nodeName === "LINK" || v.getAttribute("media") !== "not all") && (o.set(v.dataset.precedence, v), a = v);
        }
        a && o.set(null, a);
      }
      s = t.instance, v = s.getAttribute("data-precedence"), f = o.get(v) || a, f === a && o.set(null, s), o.set(v, s), this.count++, a = ia.bind(this), s.addEventListener("load", a), s.addEventListener("error", a), f ? f.parentNode.insertBefore(s, f.nextSibling) : (e = e.nodeType === 9 ? e.head : e, e.insertBefore(s, e.firstChild)), t.state.loading |= 4;
    }
  }
  var Xl = {
    $$typeof: de,
    Provider: null,
    Consumer: null,
    _currentValue: ye,
    _currentValue2: ye,
    _threadCount: 0
  };
  function uR(e, t, o, a, s, f, v, _, O) {
    this.tag = 1, this.containerInfo = e, this.pingCache = this.current = this.pendingChildren = null, this.timeoutHandle = -1, this.callbackNode = this.next = this.pendingContext = this.context = this.cancelPendingCommit = null, this.callbackPriority = 0, this.expirationTimes = sc(-1), this.entangledLanes = this.shellSuspendCounter = this.errorRecoveryDisabledLanes = this.expiredLanes = this.warmLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0, this.entanglements = sc(0), this.hiddenUpdates = sc(null), this.identifierPrefix = a, this.onUncaughtError = s, this.onCaughtError = f, this.onRecoverableError = v, this.pooledCache = null, this.pooledCacheLanes = 0, this.formState = O, this.transitionTypes = null, this.incompleteTransitions = /* @__PURE__ */ new Map();
  }
  function yS(e, t, o, a, s, f, v, _, O, V, B, K) {
    return e = new uR(
      e,
      t,
      o,
      v,
      O,
      V,
      B,
      K,
      _
    ), t = 1, f === !0 && (t |= 24), f = zt(3, null, null, t), e.current = f, f.stateNode = e, t = Fc(), t.refCount++, e.pooledCache = t, t.refCount++, f.memoizedState = {
      element: a,
      isDehydrated: o,
      cache: t
    }, Kc(f), e;
  }
  function SS(e) {
    return e ? (e = bl, e) : bl;
  }
  function xS(e, t, o, a, s, f) {
    s = SS(s), a.context === null ? a.context = s : a.pendingContext = s, a = tr(t), a.payload = { element: o }, f = f === void 0 ? null : f, f !== null && (a.callback = f), o = nr(e, a, t), o !== null && (Vt(o, e, t), Li(o, e, t));
  }
  function bS(e, t) {
    if (e = e.memoizedState, e !== null && e.dehydrated !== null) {
      var o = e.retryLane;
      e.retryLane = o !== 0 && o < t ? o : t;
    }
  }
  function Md(e, t) {
    bS(e, t), (e = e.alternate) && bS(e, t);
  }
  function CS(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = zr(e, 67108864);
      t !== null && Vt(t, e, 67108864), Md(e, 67108864);
    }
  }
  function ES(e) {
    if (e.tag === 13 || e.tag === 31) {
      var t = Qt();
      t = cc(t);
      var o = zr(e, t);
      o !== null && Vt(o, e, t), Md(e, t);
    }
  }
  var Zl = !0;
  function sR(e, t, o, a) {
    var s = re.T;
    re.T = null;
    var f = ce.p;
    try {
      ce.p = 2, Nd(e, t, o, a);
    } finally {
      ce.p = f, re.T = s;
    }
  }
  function cR(e, t, o, a) {
    var s = re.T;
    re.T = null;
    var f = ce.p;
    try {
      ce.p = 8, Nd(e, t, o, a);
    } finally {
      ce.p = f, re.T = s;
    }
  }
  function Nd(e, t, o, a) {
    if (Zl) {
      var s = jd(a);
      if (s === null)
        pd(
          e,
          t,
          a,
          Ju,
          o
        ), _S(e, a);
      else if (dR(
        s,
        e,
        t,
        o,
        a
      ))
        a.stopPropagation();
      else if (_S(e, a), t & 4 && -1 < fR.indexOf(e)) {
        for (; s !== null; ) {
          var f = cl(s);
          if (f !== null)
            switch (f.tag) {
              case 3:
                if (f = f.stateNode, f.current.memoizedState.isDehydrated) {
                  var v = Dr(f.pendingLanes);
                  if (v !== 0) {
                    var _ = f;
                    for (_.pendingLanes |= 2, _.entangledLanes |= 2; v; ) {
                      var O = 1 << 31 - Ft(v);
                      _.entanglements[1] |= O, v &= ~O;
                    }
                    Fn(f), (Ve & 6) === 0 && (Lu = Bt() + 500, Wi(0));
                  }
                }
                break;
              case 31:
              case 13:
                _ = zr(f, 2), _ !== null && Vt(_, f, 2), Uu(), Md(f, 2);
            }
          if (f = jd(a), f === null && pd(
            e,
            t,
            a,
            Ju,
            o
          ), f === s) break;
          s = f;
        }
        s !== null && a.stopPropagation();
      } else
        pd(
          e,
          t,
          a,
          null,
          o
        );
    }
  }
  function jd(e) {
    return e = hc(e), zd(e);
  }
  var Ju = null;
  function zd(e) {
    if (Ju = null, e = Ar(e), e !== null) {
      var t = c(e);
      if (t === null) e = null;
      else {
        var o = t.tag;
        if (o === 13) {
          if (e = d(t), e !== null) return e;
          e = null;
        } else if (o === 31) {
          if (e = p(t), e !== null) return e;
          e = null;
        } else if (o === 3) {
          if (t.stateNode.current.memoizedState.isDehydrated)
            return t.tag === 3 ? t.stateNode.containerInfo : null;
          e = null;
        } else t !== e && (e = null);
      }
    }
    return Ju = e, null;
  }
  function wS(e) {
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
        switch (Ew()) {
          case sm:
            return 2;
          case cm:
            return 8;
          case Ma:
          case ww:
            return 32;
          case fm:
            return 268435456;
          default:
            return 32;
        }
      default:
        return 32;
    }
  }
  var $d = !1, gr = null, mr = null, vr = null, aa = /* @__PURE__ */ new Map(), ua = /* @__PURE__ */ new Map(), hr = [], fR = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(
    " "
  );
  function _S(e, t) {
    switch (e) {
      case "focusin":
      case "focusout":
        gr = null;
        break;
      case "dragenter":
      case "dragleave":
        mr = null;
        break;
      case "mouseover":
      case "mouseout":
        vr = null;
        break;
      case "pointerover":
      case "pointerout":
        aa.delete(t.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        ua.delete(t.pointerId);
    }
  }
  function sa(e, t, o, a, s, f) {
    return e === null || e.nativeEvent !== f ? (e = {
      blockedOn: t,
      domEventName: o,
      eventSystemFlags: a,
      nativeEvent: f,
      targetContainers: [s]
    }, t !== null && (t = cl(t), t !== null && CS(t)), e) : (e.eventSystemFlags |= a, t = e.targetContainers, s !== null && t.indexOf(s) === -1 && t.push(s), e);
  }
  function dR(e, t, o, a, s) {
    switch (t) {
      case "focusin":
        return gr = sa(
          gr,
          e,
          t,
          o,
          a,
          s
        ), !0;
      case "dragenter":
        return mr = sa(
          mr,
          e,
          t,
          o,
          a,
          s
        ), !0;
      case "mouseover":
        return vr = sa(
          vr,
          e,
          t,
          o,
          a,
          s
        ), !0;
      case "pointerover":
        var f = s.pointerId;
        return aa.set(
          f,
          sa(
            aa.get(f) || null,
            e,
            t,
            o,
            a,
            s
          )
        ), !0;
      case "gotpointercapture":
        return f = s.pointerId, ua.set(
          f,
          sa(
            ua.get(f) || null,
            e,
            t,
            o,
            a,
            s
          )
        ), !0;
    }
    return !1;
  }
  function RS(e) {
    var t = Ar(e.target);
    if (t !== null) {
      var o = c(t);
      if (o !== null) {
        if (t = o.tag, t === 13) {
          if (t = d(o), t !== null) {
            e.blockedOn = t, ym(e.priority, function() {
              ES(o);
            });
            return;
          }
        } else if (t === 31) {
          if (t = p(o), t !== null) {
            e.blockedOn = t, ym(e.priority, function() {
              ES(o);
            });
            return;
          }
        } else if (t === 3 && o.stateNode.current.memoizedState.isDehydrated) {
          e.blockedOn = o.tag === 3 ? o.stateNode.containerInfo : null;
          return;
        }
      }
    }
    e.blockedOn = null;
  }
  function Wu(e) {
    if (e.blockedOn !== null) return !1;
    for (var t = e.targetContainers; 0 < t.length; ) {
      var o = jd(e.nativeEvent);
      if (o === null) {
        o = e.nativeEvent;
        var a = new o.constructor(
          o.type,
          o
        );
        vc = a, o.target.dispatchEvent(a), vc = null;
      } else
        return t = cl(o), t !== null && CS(t), e.blockedOn = o, !1;
      t.shift();
    }
    return !0;
  }
  function TS(e, t, o) {
    Wu(e) && o.delete(t);
  }
  function pR() {
    $d = !1, gr !== null && Wu(gr) && (gr = null), mr !== null && Wu(mr) && (mr = null), vr !== null && Wu(vr) && (vr = null), aa.forEach(TS), ua.forEach(TS);
  }
  function es(e, t) {
    e.blockedOn === t && (e.blockedOn = null, $d || ($d = !0, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      pR
    )));
  }
  var ts = null;
  function OS(e) {
    ts !== e && (ts = e, n.unstable_scheduleCallback(
      n.unstable_NormalPriority,
      function() {
        ts === e && (ts = null);
        for (var t = 0; t < e.length; t += 3) {
          var o = e[t], a = e[t + 1], s = e[t + 2];
          if (typeof a != "function") {
            if (zd(a || o) === null)
              continue;
            break;
          }
          var f = cl(o);
          f !== null && (e.splice(t, 3), t -= 3, vf(
            f,
            {
              pending: !0,
              data: s,
              method: o.method,
              action: a
            },
            a,
            s
          ));
        }
      }
    ));
  }
  function Ql(e) {
    function t(O) {
      return es(O, e);
    }
    gr !== null && es(gr, e), mr !== null && es(mr, e), vr !== null && es(vr, e), aa.forEach(t), ua.forEach(t);
    for (var o = 0; o < hr.length; o++) {
      var a = hr[o];
      a.blockedOn === e && (a.blockedOn = null);
    }
    for (; 0 < hr.length && (o = hr[0], o.blockedOn === null); )
      RS(o), o.blockedOn === null && hr.shift();
    if (o = (e.ownerDocument || e).$$reactFormReplay, o != null)
      for (a = 0; a < o.length; a += 3) {
        var s = o[a], f = o[a + 1], v = s[jt] || null;
        if (typeof f == "function")
          v || OS(o);
        else if (v) {
          var _ = null;
          if (f && f.hasAttribute("formAction")) {
            if (s = f, v = f[jt] || null)
              _ = v.formAction;
            else if (zd(s) !== null) continue;
          } else _ = v.action;
          typeof _ == "function" ? o[a + 1] = _ : (o.splice(a, 3), a -= 3), OS(o);
        }
      }
  }
  function DS() {
    function e(f) {
      f.canIntercept && f.info === "react-transition" && f.intercept({
        handler: function() {
          return new Promise(function(v) {
            return s = v;
          });
        },
        focusReset: "manual",
        scroll: "manual"
      });
    }
    function t() {
      s !== null && (s(), s = null), a || setTimeout(o, 20);
    }
    function o() {
      if (!a && !navigation.transition) {
        var f = navigation.currentEntry;
        f && f.url != null && navigation.navigate(f.url, {
          state: f.getState(),
          info: "react-transition",
          history: "replace"
        });
      }
    }
    if (typeof navigation == "object") {
      var a = !1, s = null;
      return navigation.addEventListener("navigate", e), navigation.addEventListener("navigatesuccess", t), navigation.addEventListener("navigateerror", t), setTimeout(o, 100), function() {
        a = !0, navigation.removeEventListener("navigate", e), navigation.removeEventListener("navigatesuccess", t), navigation.removeEventListener("navigateerror", t), s !== null && (s(), s = null);
      };
    }
  }
  function Pd(e) {
    this._internalRoot = e;
  }
  ns.prototype.render = Pd.prototype.render = function(e) {
    var t = this._internalRoot;
    if (t === null) throw Error(i(409));
    var o = t.current, a = Qt();
    xS(o, a, e, t, null, null);
  }, ns.prototype.unmount = Pd.prototype.unmount = function() {
    var e = this._internalRoot;
    if (e !== null) {
      this._internalRoot = null;
      var t = e.containerInfo;
      xS(e.current, 2, null, e, null, null), Uu(), t[sl] = null;
    }
  };
  function ns(e) {
    this._internalRoot = e;
  }
  ns.prototype.unstable_scheduleHydration = function(e) {
    if (e) {
      var t = hm();
      e = { blockedOn: null, target: e, priority: t };
      for (var o = 0; o < hr.length && t !== 0 && t < hr[o].priority; o++) ;
      hr.splice(o, 0, e), o === 0 && RS(e);
    }
  };
  var AS = r.version;
  if (AS !== "19.3.1")
    throw Error(
      i(
        527,
        AS,
        "19.3.1"
      )
    );
  ce.findDOMNode = function(e) {
    var t = e._reactInternals;
    if (t === void 0)
      throw typeof e.render == "function" ? Error(i(188)) : (e = Object.keys(e).join(","), Error(i(268, e)));
    return e = y(t), e = e !== null ? b(e) : null, e = e === null ? null : e.stateNode, e;
  };
  var gR = {
    bundleType: 0,
    version: "19.3.1",
    rendererPackageName: "react-dom",
    currentDispatcherRef: re,
    reconcilerVersion: "19.3.1"
  };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var os = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!os.isDisabled && os.supportsFiber)
      try {
        hi = os.inject(
          gR
        ), Gt = os;
      } catch {
      }
  }
  return fa.createRoot = function(e, t) {
    if (!u(e)) throw Error(i(299));
    var o = !1, a = "", s = Sh, f = xh, v = bh;
    return t != null && (t.unstable_strictMode === !0 && (o = !0), t.identifierPrefix !== void 0 && (a = t.identifierPrefix), t.onUncaughtError !== void 0 && (s = t.onUncaughtError), t.onCaughtError !== void 0 && (f = t.onCaughtError), t.onRecoverableError !== void 0 && (v = t.onRecoverableError)), t = yS(
      e,
      1,
      !1,
      null,
      null,
      o,
      a,
      null,
      s,
      f,
      v,
      DS
    ), e[sl] = t.current, dd(e), new Pd(t);
  }, fa.hydrateRoot = function(e, t, o) {
    if (!u(e)) throw Error(i(299));
    var a = !1, s = "", f = Sh, v = xh, _ = bh, O = null;
    return o != null && (o.unstable_strictMode === !0 && (a = !0), o.identifierPrefix !== void 0 && (s = o.identifierPrefix), o.onUncaughtError !== void 0 && (f = o.onUncaughtError), o.onCaughtError !== void 0 && (v = o.onCaughtError), o.onRecoverableError !== void 0 && (_ = o.onRecoverableError), o.formState !== void 0 && (O = o.formState)), t = yS(
      e,
      1,
      !0,
      t,
      o ?? null,
      a,
      s,
      O,
      f,
      v,
      _,
      DS
    ), t.context = SS(null), o = t.current, a = Qt(), a = cc(a), s = tr(a), s.callback = null, nr(o, s, a), o = a, t.current.lanes = o, Si(t, o), Fn(t), e[sl] = t.current, dd(e), new ns(t);
  }, fa.version = "19.3.1", fa;
}
var qS;
function UR() {
  if (qS) return Hd.exports;
  qS = 1;
  function n() {
    if (!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"))
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(n);
      } catch (r) {
        console.error(r);
      }
  }
  return n(), Hd.exports = HR(), Hd.exports;
}
var IR = UR(), g = og();
const ai = /* @__PURE__ */ k0(g), ht = /* @__PURE__ */ vR({
  __proto__: null,
  default: ai
}, [g]);
var W0 = !!(typeof window < "u" && window.document && window.document.createElement), BR = Object.defineProperty, di = (n, r) => BR(n, "name", { value: r, configurable: !0 });
function _e(n, r, { checkForDefaultPrevented: l = !0 } = {}) {
  return /* @__PURE__ */ di(function(u) {
    if (n == null || n(u), l === !1 || !u || !u.defaultPrevented)
      return r == null ? void 0 : r(u);
  }, "handleEvent");
}
di(_e, "composeEventHandlers");
function GR(n) {
  var r;
  if (!W0)
    throw new Error("Cannot access window outside of the DOM");
  return ((r = n == null ? void 0 : n.ownerDocument) == null ? void 0 : r.defaultView) ?? window;
}
di(GR, "getOwnerWindow");
function xp(n) {
  if (!W0)
    throw new Error("Cannot access document outside of the DOM");
  return (n == null ? void 0 : n.ownerDocument) ?? document;
}
di(xp, "getOwnerDocument");
function ex(n, r = !1) {
  const { activeElement: l } = xp(n);
  if (!(l != null && l.nodeName))
    return null;
  if (tx(l) && l.contentDocument)
    return ex(l.contentDocument.body, r);
  if (r) {
    const i = l.getAttribute("aria-activedescendant");
    if (i) {
      const u = xp(l).getElementById(i);
      if (u)
        return u;
    }
  }
  return l;
}
di(ex, "getActiveElement");
function tx(n) {
  return n.tagName === "IFRAME";
}
di(tx, "isFrame");
var FR = Object.defineProperty, rg = (n, r) => FR(n, "name", { value: r, configurable: !0 });
function bp(n, r) {
  if (typeof n == "function")
    return n(r);
  n != null && (n.current = r);
}
rg(bp, "setRef");
function nx(...n) {
  return (r) => {
    let l = !1;
    const i = n.map((u) => {
      const c = bp(u, r);
      return !l && typeof c == "function" && (l = !0), c;
    });
    if (l)
      return () => {
        for (let u = 0; u < i.length; u++) {
          const c = i[u];
          typeof c == "function" ? c() : bp(n[u], null);
        }
      };
  };
}
rg(nx, "composeRefs");
function lg(...n) {
  return g.useCallback(nx(...n), n);
}
rg(lg, "useComposedRefs");
var qR = Object.defineProperty, dn = (n, r) => qR(n, "name", { value: r, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function YR(n, r) {
  const l = g.createContext(r);
  l.displayName = n + "Context";
  const i = /* @__PURE__ */ dn((c) => {
    const { children: d, ...p } = c, m = g.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ x.jsx(l.Provider, { value: m, children: d });
  }, "Provider");
  i.displayName = n + "Provider";
  function u(c, d = {}) {
    const { optional: p = !1 } = d, m = g.useContext(l);
    if (m) return m;
    if (r !== void 0) return r;
    if (!p)
      throw new Error(`\`${c}\` must be used within \`${n}\``);
  }
  return dn(u, "useContext"), [i, u];
}
dn(YR, "createContext");
// @__NO_SIDE_EFFECTS__
function ox(n, r = []) {
  let l = [];
  function i(c, d) {
    const p = g.createContext(d);
    p.displayName = c + "Context";
    const m = l.length;
    l = [...l, d];
    const y = /* @__PURE__ */ dn((h) => {
      var T;
      const { scope: S, children: C, ...w } = h, E = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[m]) || p, R = g.useMemo(() => w, Object.values(w));
      return /* @__PURE__ */ x.jsx(E.Provider, { value: R, children: C });
    }, "Provider");
    y.displayName = c + "Provider";
    function b(h, S, C = {}) {
      var T;
      const { optional: w = !1 } = C, E = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[m]) || p, R = g.useContext(E);
      if (R) return R;
      if (d !== void 0) return d;
      if (!w)
        throw new Error(`\`${h}\` must be used within \`${c}\``);
    }
    return dn(b, "useContext"), [y, b];
  }
  dn(i, "createContext");
  const u = /* @__PURE__ */ dn(() => {
    const c = l.map((d) => g.createContext(d));
    return /* @__PURE__ */ dn(function(p) {
      const m = (p == null ? void 0 : p[n]) || c;
      return g.useMemo(
        () => ({ [`__scope${n}`]: { ...p, [n]: m } }),
        [p, m]
      );
    }, "useScope");
  }, "createScope");
  return u.scopeName = n, [i, rx(u, ...r)];
}
dn(ox, "createContextScope");
function rx(...n) {
  const r = n[0];
  if (n.length === 1) return r;
  const l = /* @__PURE__ */ dn(() => {
    const i = n.map((u) => ({
      useScope: u(),
      scopeName: u.scopeName
    }));
    return /* @__PURE__ */ dn(function(c) {
      const d = i.reduce((p, { useScope: m, scopeName: y }) => {
        const h = m(c)[`__scope${y}`];
        return { ...p, ...h };
      }, {});
      return g.useMemo(() => ({ [`__scope${r.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return l.scopeName = r.scopeName, l;
}
dn(rx, "composeContextScopes");
var We = globalThis != null && globalThis.document ? g.useLayoutEffect : () => {
}, kR = Object.defineProperty, KR = (n, r) => kR(n, "name", { value: r, configurable: !0 }), YS = ht[" useEffectEvent ".trim().toString()], kS = ht[" useInsertionEffect ".trim().toString()];
function lx(n) {
  if (typeof YS == "function")
    return YS(n);
  const r = g.useRef(() => {
    throw new Error("Cannot call an event handler while rendering.");
  });
  return typeof kS == "function" ? kS(() => {
    r.current = n;
  }) : We(() => {
    r.current = n;
  }), g.useMemo(() => ((...l) => {
    var i;
    return (i = r.current) == null ? void 0 : i.call(r, ...l);
  }), []);
}
KR(lx, "useEffectEvent");
var XR = Object.defineProperty, ba = (n, r) => XR(n, "name", { value: r, configurable: !0 }), ZR = ht[" useInsertionEffect ".trim().toString()] || We;
function ui({
  prop: n,
  defaultProp: r,
  onChange: l = /* @__PURE__ */ ba(() => {
  }, "onChange"),
  caller: i
}) {
  const [u, c, d] = ix({
    defaultProp: r,
    onChange: l
  }), p = n !== void 0, m = p ? n : u, y = g.useCallback(
    (b) => {
      var h;
      if (p) {
        const S = ax(b) ? b(n) : b;
        S !== n && ((h = d.current) == null || h.call(d, S));
      } else
        c(b);
    },
    [p, n, c, d]
  );
  return [m, y];
}
ba(ui, "useControllableState");
function ix({
  defaultProp: n,
  onChange: r
}) {
  const [l, i] = g.useState(n), u = g.useRef(l), c = g.useRef(r);
  return ZR(() => {
    c.current = r;
  }, [r]), g.useEffect(() => {
    var d;
    u.current !== l && ((d = c.current) == null || d.call(c, l), u.current = l);
  }, [l, u]), [l, i, c];
}
ba(ix, "useUncontrolledState");
function ax(n) {
  return typeof n == "function";
}
ba(ax, "isFunction");
var KS = Symbol("RADIX:SYNC_STATE");
function QR(n, r, l, i) {
  const { prop: u, defaultProp: c, onChange: d, caller: p } = r, m = u !== void 0, y = lx(d), b = [{ ...l, state: c }];
  i && b.push(i);
  const [h, S] = g.useReducer(
    (R, T) => {
      if (T.type === KS)
        return { ...R, state: T.state };
      const A = n(R, T);
      return m && !Object.is(A.state, R.state) && y(A.state), A;
    },
    ...b
  ), C = h.state, w = g.useRef(C);
  g.useEffect(() => {
    w.current !== C && (w.current = C, m || y(C));
  }, [C, w, m]);
  const E = g.useMemo(() => u !== void 0 ? { ...h, state: u } : h, [h, u]);
  return g.useEffect(() => {
    m && !Object.is(u, h.state) && S({ type: KS, state: u });
  }, [u, h.state, m]), [E, S];
}
ba(QR, "useControllableStateReducer");
var Ot = J0();
const JR = /* @__PURE__ */ k0(Ot);
var WR = Object.defineProperty, ux = (n, r) => WR(n, "name", { value: r, configurable: !0 });
function eT(n) {
  return !(!n || {}.toString.call(n) !== "[object Function]");
}
ux(eT, "isFunction");
function sx(n) {
  return typeof n == "object" && n !== null && "then" in n;
}
ux(sx, "isPromiseLike");
var tT = Object.defineProperty, cx = (n, r) => tT(n, "name", { value: r, configurable: !0 }), XS = ht[" use ".trim().toString()], nT = Symbol.for("react.lazy");
function xn(n) {
  return n != null && typeof n == "object" && "$$typeof" in n && n.$$typeof === nT && "_payload" in n && sx(n._payload);
}
cx(xn, "isLazyComponent");
function An(n) {
  let r = n;
  for (; xn(r) && typeof XS == "function"; )
    r = XS(r._payload);
  return r;
}
cx(An, "useUnwrappedLazy");
var oT = Object.defineProperty, Wn = (n, r) => oT(n, "name", { value: r, configurable: !0 }), ZS = ht[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function fx(n) {
  const r = g.forwardRef((l, i) => {
    let { children: u, ...c } = l, d = null, p = !1;
    const m = [];
    u = An(u), g.Children.forEach(u, (S) => {
      var C;
      if (mx(S)) {
        p = !0;
        const w = S;
        let E = "child" in w.props ? w.props.child : w.props.children;
        for (; xn(E) && typeof ZS == "function"; )
          E = ZS(E._payload);
        d = lT(w, E), m.push((C = d == null ? void 0 : d.props) == null ? void 0 : C.children);
      } else
        m.push(S);
    }), d ? d = g.cloneElement(d, void 0, m) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && g.Children.count(u) === 1 && g.isValidElement(u) && (d = u)
    );
    const y = d ? gx(d) : void 0, b = lg(i, y);
    if (!d) {
      if (u || u === 0)
        throw new Error(
          p ? aT(n) : iT(n)
        );
      return u;
    }
    const h = px(c, d.props ?? {});
    return d.type !== g.Fragment && (h.ref = i ? b : y), g.cloneElement(d, h);
  });
  return r.displayName = `${n}.Slot`, r;
}
Wn(fx, "createSlot");
var dx = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function rT(n) {
  const r = /* @__PURE__ */ Wn((l) => "child" in l ? l.children(l.child) : l.children, "Slottable");
  return r.displayName = `${n}.Slottable`, r.__radixId = dx, r;
}
Wn(rT, "createSlottable");
var lT = /* @__PURE__ */ Wn((n, r) => "child" in n.props ? g.isValidElement(r) ? g.cloneElement(r, void 0, n.props.children(r.props.children)) : null : g.isValidElement(r) ? r : null, "getSlottableElementFromSlottable");
function px(n, r) {
  const l = { ...r };
  for (const i in r) {
    const u = n[i], c = r[i];
    /^on[A-Z]/.test(i) ? u && c ? l[i] = (...p) => {
      const m = c(...p);
      return u(...p), m;
    } : u && (l[i] = u) : i === "style" ? l[i] = { ...u, ...c } : i === "className" ? l[i] = [u, c].filter(Boolean).join(" ") : i === "aria-describedby" && (l[i] = vx(c, u));
  }
  return { ...n, ...l };
}
Wn(px, "mergeProps");
function gx(n) {
  var i, u;
  let r = (i = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : i.get, l = r && "isReactWarning" in r && r.isReactWarning;
  return l ? n.ref : (r = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, l = r && "isReactWarning" in r && r.isReactWarning, l ? n.props.ref : n.props.ref || n.ref);
}
Wn(gx, "getElementRef");
function mx(n) {
  return g.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === dx;
}
Wn(mx, "isSlottable");
function vx(...n) {
  const r = /* @__PURE__ */ new Set();
  for (const l of n)
    if (typeof l == "string")
      for (const i of String(l).trim().split(/\s+/))
        i && r.add(i);
  return r.size > 0 ? Array.from(r).join(" ") : void 0;
}
Wn(vx, "concatAriaDescribedby");
var iT = /* @__PURE__ */ Wn((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), aT = /* @__PURE__ */ Wn((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), uT = Object.defineProperty, sT = (n, r) => uT(n, "name", { value: r, configurable: !0 }), cT = [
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
], fT = cT.reduce((n, r) => {
  const l = /* @__PURE__ */ fx(`Primitive.${r}`), i = g.forwardRef((u, c) => {
    const { asChild: d, ...p } = u, m = d ? l : r;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ x.jsx(m, { ...p, ref: c });
  });
  return i.displayName = `Primitive.${r}`, { ...n, [r]: i };
}, {});
function dT(n, r) {
  n && Ot.flushSync(() => n.dispatchEvent(r));
}
sT(dT, "dispatchDiscreteCustomEvent");
var pT = Object.defineProperty, pn = (n, r) => pT(n, "name", { value: r, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function gT(n, r) {
  const l = g.createContext(r);
  l.displayName = n + "Context";
  const i = /* @__PURE__ */ pn((c) => {
    const { children: d, ...p } = c, m = g.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ x.jsx(l.Provider, { value: m, children: d });
  }, "Provider");
  i.displayName = n + "Provider";
  function u(c, d = {}) {
    const { optional: p = !1 } = d, m = g.useContext(l);
    if (m) return m;
    if (r !== void 0) return r;
    if (!p)
      throw new Error(`\`${c}\` must be used within \`${n}\``);
  }
  return pn(u, "useContext"), [i, u];
}
pn(gT, "createContext");
// @__NO_SIDE_EFFECTS__
function ig(n, r = []) {
  let l = [];
  function i(c, d) {
    const p = g.createContext(d);
    p.displayName = c + "Context";
    const m = l.length;
    l = [...l, d];
    const y = /* @__PURE__ */ pn((h) => {
      var T;
      const { scope: S, children: C, ...w } = h, E = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[m]) || p, R = g.useMemo(() => w, Object.values(w));
      return /* @__PURE__ */ x.jsx(E.Provider, { value: R, children: C });
    }, "Provider");
    y.displayName = c + "Provider";
    function b(h, S, C = {}) {
      var T;
      const { optional: w = !1 } = C, E = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[m]) || p, R = g.useContext(E);
      if (R) return R;
      if (d !== void 0) return d;
      if (!w)
        throw new Error(`\`${h}\` must be used within \`${c}\``);
    }
    return pn(b, "useContext"), [y, b];
  }
  pn(i, "createContext");
  const u = /* @__PURE__ */ pn(() => {
    const c = l.map((d) => g.createContext(d));
    return /* @__PURE__ */ pn(function(p) {
      const m = (p == null ? void 0 : p[n]) || c;
      return g.useMemo(
        () => ({ [`__scope${n}`]: { ...p, [n]: m } }),
        [p, m]
      );
    }, "useScope");
  }, "createScope");
  return u.scopeName = n, [i, hx(u, ...r)];
}
pn(ig, "createContextScope");
function hx(...n) {
  const r = n[0];
  if (n.length === 1) return r;
  const l = /* @__PURE__ */ pn(() => {
    const i = n.map((u) => ({
      useScope: u(),
      scopeName: u.scopeName
    }));
    return /* @__PURE__ */ pn(function(c) {
      const d = i.reduce((p, { useScope: m, scopeName: y }) => {
        const h = m(c)[`__scope${y}`];
        return { ...p, ...h };
      }, {});
      return g.useMemo(() => ({ [`__scope${r.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return l.scopeName = r.scopeName, l;
}
pn(hx, "composeContextScopes");
var mT = Object.defineProperty, ag = (n, r) => mT(n, "name", { value: r, configurable: !0 });
function Cp(n, r) {
  if (typeof n == "function")
    return n(r);
  n != null && (n.current = r);
}
ag(Cp, "setRef");
function yx(...n) {
  return (r) => {
    let l = !1;
    const i = n.map((u) => {
      const c = Cp(u, r);
      return !l && typeof c == "function" && (l = !0), c;
    });
    if (l)
      return () => {
        for (let u = 0; u < i.length; u++) {
          const c = i[u];
          typeof c == "function" ? c() : Cp(n[u], null);
        }
      };
  };
}
ag(yx, "composeRefs");
function Wr(...n) {
  return g.useCallback(yx(...n), n);
}
ag(Wr, "useComposedRefs");
var vT = Object.defineProperty, eo = (n, r) => vT(n, "name", { value: r, configurable: !0 }), QS = ht[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function va(n) {
  const r = g.forwardRef((l, i) => {
    let { children: u, ...c } = l, d = null, p = !1;
    const m = [];
    u = An(u), g.Children.forEach(u, (S) => {
      var C;
      if (Cx(S)) {
        p = !0;
        const w = S;
        let E = "child" in w.props ? w.props.child : w.props.children;
        for (; xn(E) && typeof QS == "function"; )
          E = QS(E._payload);
        d = yT(w, E), m.push((C = d == null ? void 0 : d.props) == null ? void 0 : C.children);
      } else
        m.push(S);
    }), d ? d = g.cloneElement(d, void 0, m) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && g.Children.count(u) === 1 && g.isValidElement(u) && (d = u)
    );
    const y = d ? bx(d) : void 0, b = Wr(i, y);
    if (!d) {
      if (u || u === 0)
        throw new Error(
          p ? xT(n) : ST(n)
        );
      return u;
    }
    const h = xx(c, d.props ?? {});
    return d.type !== g.Fragment && (h.ref = i ? b : y), g.cloneElement(d, h);
  });
  return r.displayName = `${n}.Slot`, r;
}
eo(va, "createSlot");
var Sx = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function hT(n) {
  const r = /* @__PURE__ */ eo((l) => "child" in l ? l.children(l.child) : l.children, "Slottable");
  return r.displayName = `${n}.Slottable`, r.__radixId = Sx, r;
}
eo(hT, "createSlottable");
var yT = /* @__PURE__ */ eo((n, r) => "child" in n.props ? g.isValidElement(r) ? g.cloneElement(r, void 0, n.props.children(r.props.children)) : null : g.isValidElement(r) ? r : null, "getSlottableElementFromSlottable");
function xx(n, r) {
  const l = { ...r };
  for (const i in r) {
    const u = n[i], c = r[i];
    /^on[A-Z]/.test(i) ? u && c ? l[i] = (...p) => {
      const m = c(...p);
      return u(...p), m;
    } : u && (l[i] = u) : i === "style" ? l[i] = { ...u, ...c } : i === "className" ? l[i] = [u, c].filter(Boolean).join(" ") : i === "aria-describedby" && (l[i] = Ex(c, u));
  }
  return { ...n, ...l };
}
eo(xx, "mergeProps");
function bx(n) {
  var i, u;
  let r = (i = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : i.get, l = r && "isReactWarning" in r && r.isReactWarning;
  return l ? n.ref : (r = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, l = r && "isReactWarning" in r && r.isReactWarning, l ? n.props.ref : n.props.ref || n.ref);
}
eo(bx, "getElementRef");
function Cx(n) {
  return g.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === Sx;
}
eo(Cx, "isSlottable");
function Ex(...n) {
  const r = /* @__PURE__ */ new Set();
  for (const l of n)
    if (typeof l == "string")
      for (const i of String(l).trim().split(/\s+/))
        i && r.add(i);
  return r.size > 0 ? Array.from(r).join(" ") : void 0;
}
eo(Ex, "concatAriaDescribedby");
var ST = /* @__PURE__ */ eo((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), xT = /* @__PURE__ */ eo((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), bT = Object.defineProperty, ft = (n, r) => bT(n, "name", { value: r, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function zs(n) {
  const r = n + "CollectionProvider", [l, i] = /* @__PURE__ */ ig(r), [u, c] = l(
    r,
    { collectionRef: { current: null }, itemMap: /* @__PURE__ */ new Map() }
  ), d = /* @__PURE__ */ ft((E) => {
    const { scope: R, children: T } = E, A = g.useRef(null), j = g.useRef(/* @__PURE__ */ new Map()).current;
    return /* @__PURE__ */ x.jsx(u, { scope: R, itemMap: j, collectionRef: A, children: T });
  }, "CollectionProvider");
  d.displayName = r;
  const p = n + "CollectionSlot", m = /* @__PURE__ */ va(p), y = g.forwardRef(
    (E, R) => {
      const { scope: T, children: A } = E, j = c(p, T), N = Wr(R, j.collectionRef);
      return /* @__PURE__ */ x.jsx(m, { ref: N, children: A });
    }
  );
  y.displayName = p;
  const b = n + "CollectionItemSlot", h = "data-radix-collection-item", S = /* @__PURE__ */ va(b), C = g.forwardRef(
    (E, R) => {
      const { scope: T, children: A, ...j } = E, N = g.useRef(null), z = Wr(R, N), $ = c(b, T);
      return g.useEffect(() => ($.itemMap.set(N, { ref: N, ...j }), () => void $.itemMap.delete(N))), /* @__PURE__ */ x.jsx(S, { [h]: "", ref: z, children: A });
    }
  );
  C.displayName = b;
  function w(E) {
    const R = c(n + "CollectionConsumer", E);
    return g.useCallback(() => {
      const A = R.collectionRef.current;
      if (!A) return [];
      const j = Array.from(A.querySelectorAll(`[${h}]`));
      return Array.from(R.itemMap.values()).sort(
        ($, H) => j.indexOf($.ref.current) - j.indexOf(H.ref.current)
      );
    }, [R.collectionRef, R.itemMap]);
  }
  return ft(w, "useCollection"), [
    { Provider: d, Slot: y, ItemSlot: C },
    w,
    i
  ];
}
ft(zs, "createCollection");
var JS = /* @__PURE__ */ new WeakMap(), nt, Wt, rs = (Wt = class extends Map {
  constructor(l) {
    super(l);
    jS(this, nt);
    Ld(this, nt, [...super.keys()]), JS.set(this, !0);
  }
  set(l, i) {
    return JS.get(this) && !this.has(l) && wt(this, nt).push(l), super.set(l, i), this;
  }
  /**
   * Sets a key-value pair so that it ends up at the given index.
   * - Existing keys are moved
   * - Negative indices count from the end of the resulting dictionary, so
   *   inserting at -1 makes the item the last one, -2 the second to last, etc.
   * - Out-of-range indices are clamped
   */
  insert(l, i, u) {
    const c = this.has(i), d = c ? this.size : this.size + 1, p = ug(l), m = p >= 0 ? Math.min(p, d - 1) : Math.max(d + p, 0);
    if (c ? wt(this, nt).indexOf(i) === m : m === this.size)
      return this.set(i, u), this;
    const y = wt(this, nt).filter((h) => h !== i);
    y.splice(m, 0, i);
    const b = y.map((h) => [
      h,
      h === i ? u : this.get(h)
    ]);
    this.clear();
    for (const [h, S] of b)
      this.set(h, S);
    return this;
  }
  with(l, i, u) {
    const c = new Wt(this);
    return c.insert(l, i, u), c;
  }
  before(l) {
    const i = wt(this, nt).indexOf(l) - 1;
    if (!(i < 0))
      return this.entryAt(i);
  }
  /**
   * Sets a new key-value pair at the position before the given key.
   */
  setBefore(l, i, u) {
    const c = wt(this, nt).indexOf(l);
    if (c === -1)
      return this;
    const d = wt(this, nt).indexOf(i), p = d !== -1 && d < c ? c - 1 : c;
    return this.insert(p, i, u);
  }
  after(l) {
    let i = wt(this, nt).indexOf(l);
    if (i = i === -1 || i === this.size - 1 ? -1 : i + 1, i !== -1)
      return this.entryAt(i);
  }
  /**
   * Sets a new key-value pair at the position after the given key.
   */
  setAfter(l, i, u) {
    const c = wt(this, nt).indexOf(l);
    if (c === -1)
      return this;
    const d = wt(this, nt).indexOf(i), p = d !== -1 && d <= c ? c : c + 1;
    return this.insert(p, i, u);
  }
  first() {
    return this.entryAt(0);
  }
  last() {
    return this.entryAt(-1);
  }
  clear() {
    return Ld(this, nt, []), super.clear();
  }
  delete(l) {
    const i = super.delete(l);
    return i && wt(this, nt).splice(wt(this, nt).indexOf(l), 1), i;
  }
  deleteAt(l) {
    const i = this.keyAt(l);
    return i !== void 0 ? this.delete(i) : !1;
  }
  at(l) {
    const i = Ss(wt(this, nt), l);
    if (i !== void 0)
      return this.get(i);
  }
  entryAt(l) {
    const i = Ss(wt(this, nt), l);
    if (i !== void 0)
      return [i, this.get(i)];
  }
  indexOf(l) {
    return wt(this, nt).indexOf(l);
  }
  keyAt(l) {
    return Ss(wt(this, nt), l);
  }
  from(l, i) {
    const u = this.indexOf(l);
    if (u === -1)
      return;
    let c = u + i;
    return c < 0 && (c = 0), c >= this.size && (c = this.size - 1), this.at(c);
  }
  keyFrom(l, i) {
    const u = this.indexOf(l);
    if (u === -1)
      return;
    let c = u + i;
    return c < 0 && (c = 0), c >= this.size && (c = this.size - 1), this.keyAt(c);
  }
  find(l, i) {
    let u = 0;
    for (const c of this) {
      if (Reflect.apply(l, i, [c, u, this]))
        return c;
      u++;
    }
  }
  findIndex(l, i) {
    let u = 0;
    for (const c of this) {
      if (Reflect.apply(l, i, [c, u, this]))
        return u;
      u++;
    }
    return -1;
  }
  filter(l, i) {
    const u = [];
    let c = 0;
    for (const d of this)
      Reflect.apply(l, i, [d, c, this]) && u.push(d), c++;
    return new Wt(u);
  }
  map(l, i) {
    const u = [];
    let c = 0;
    for (const d of this)
      u.push([d[0], Reflect.apply(l, i, [d, c, this])]), c++;
    return new Wt(u);
  }
  reduce(...l) {
    const [i, u] = l, c = l.length > 1;
    if (!c && this.size === 0)
      throw new TypeError("Reduce of empty OrderedDict with no initial value");
    let d = 0, p = u;
    for (const m of this)
      d === 0 && !c ? p = m : p = Reflect.apply(i, this, [p, m, d, this]), d++;
    return p;
  }
  reduceRight(...l) {
    const [i, u] = l, c = l.length > 1;
    if (!c && this.size === 0)
      throw new TypeError("Reduce of empty OrderedDict with no initial value");
    let d = u;
    for (let p = this.size - 1; p >= 0; p--) {
      const m = this.entryAt(p);
      p === this.size - 1 && !c ? d = m : d = Reflect.apply(i, this, [d, m, p, this]);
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
  sort(l) {
    if (typeof l != "function")
      throw new TypeError("OrderedDict.sort requires a compare function");
    const i = [...this.entries()].sort(l);
    this.clear();
    for (const [u, c] of i)
      this.set(u, c);
    return this;
  }
  /**
   * Returns a copy of the dictionary with its elements sorted.
   *
   * @param compareFn Function used to determine the order of the elements. It
   * is expected to return a negative value if the first argument is less than
   * the second argument, zero if they're equal, and a positive value otherwise.
   */
  toSorted(l) {
    if (typeof l != "function")
      throw new TypeError("OrderedDict.toSorted requires a compare function");
    const i = [...this.entries()].sort(l);
    return new Wt(i);
  }
  toReversed() {
    const l = new Wt();
    for (let i = this.size - 1; i >= 0; i--) {
      const u = this.keyAt(i), c = this.get(u);
      l.set(u, c);
    }
    return l;
  }
  toSpliced(...l) {
    const i = [...this.entries()];
    return i.splice(...l), new Wt(i);
  }
  slice(l, i) {
    const u = new Wt();
    for (const c of wt(this, nt).slice(l, i))
      u.set(c, this.get(c));
    return u;
  }
  every(l, i) {
    let u = 0;
    for (const c of this) {
      if (!Reflect.apply(l, i, [c, u, this]))
        return !1;
      u++;
    }
    return !0;
  }
  some(l, i) {
    let u = 0;
    for (const c of this) {
      if (Reflect.apply(l, i, [c, u, this]))
        return !0;
      u++;
    }
    return !1;
  }
}, nt = new WeakMap(), ft(Wt, "OrderedDict"), Wt);
function Ss(n, r) {
  if ("at" in Array.prototype)
    return Array.prototype.at.call(n, r);
  const l = wx(n, r);
  return l === -1 ? void 0 : n[l];
}
ft(Ss, "at");
function wx(n, r) {
  const l = n.length, i = ug(r), u = i >= 0 ? i : l + i;
  return u < 0 || u >= l ? -1 : u;
}
ft(wx, "toSafeIndex");
function ug(n) {
  return n !== n || n === 0 ? 0 : Math.trunc(n);
}
ft(ug, "toSafeInteger");
// @__NO_SIDE_EFFECTS__
function CT(n) {
  const r = n + "CollectionProvider", [l, i] = /* @__PURE__ */ ig(r), [u, c] = l(r);
  u.displayName = n + "CollectionStableContextProvider";
  const [d, p] = l(r);
  d.displayName = n + "CollectionStatefulContextProvider";
  const m = /* @__PURE__ */ ft(({ state: $, ...H }) => $ ? /* @__PURE__ */ x.jsx(b, { ...H, state: $ }) : /* @__PURE__ */ x.jsx(y, { ...H }), "CollectionProvider");
  m.displayName = r;
  const y = /* @__PURE__ */ ft(($) => {
    const H = A();
    return /* @__PURE__ */ x.jsx(b, { ...$, state: H });
  }, "CollectionInit");
  y.displayName = n + "CollectionInit";
  const b = /* @__PURE__ */ ft(($) => {
    const { scope: H, children: G, state: X } = $, te = g.useRef(null), [ie, ae] = g.useState(
      null
    ), W = Wr(te, ae), [se, de] = X, F = g.useRef(
      new rs()
    ), Q = g.useCallback(() => {
      const Z = F.current;
      return Tx(Z) || Z.sort(xs), Z;
    }, []);
    return g.useEffect(() => {
      if (!ie)
        return;
      const Z = Ox(() => {
        de((ue) => {
          const ee = ue.toSorted(xs);
          return ee.some(([J], pe) => ue.keyAt(pe) !== J) ? ee : ue;
        });
      });
      return Z.observe(ie, {
        childList: !0,
        subtree: !0
      }), () => {
        Z.disconnect();
      };
    }, [ie, de]), /* @__PURE__ */ x.jsx(
      u,
      {
        scope: H,
        collectionElementRef: W,
        collectionElementRefObject: te,
        getCollection: Q,
        setCollection: de,
        registryRef: F,
        children: /* @__PURE__ */ x.jsx(
          d,
          {
            scope: H,
            collectionElement: ie,
            collection: se,
            children: G
          }
        )
      }
    );
  }, "CollectionProviderImpl");
  b.displayName = n + "CollectionProviderImpl";
  const h = n + "CollectionSlot", S = /* @__PURE__ */ va(h), C = g.forwardRef(
    ($, H) => {
      const { scope: G, children: X } = $, te = c(h, G), ie = Wr(H, te.collectionElementRef);
      return /* @__PURE__ */ x.jsx(S, { ref: ie, children: X });
    }
  );
  C.displayName = h;
  const w = n + "CollectionItemSlot", E = "data-radix-collection-item", R = /* @__PURE__ */ va(w), T = g.forwardRef(
    ($, H) => {
      const { scope: G, children: X, ...te } = $, ie = g.useRef(null), ae = c(w, G), { setCollection: W, registryRef: se } = ae, de = g.useRef(te);
      _x(de.current, te) || (de.current = te);
      const F = de.current, Q = g.useCallback(
        (ee) => {
          const xe = se.current;
          ee ? xe.set(ee, {
            ...de.current,
            element: ee
          }) : ie.current && xe.delete(ie.current);
        },
        [se]
      ), Z = Wr(H, Q, ie);
      We(() => {
        const ee = ie.current, xe = se.current;
        ee && xe.has(ee) && xe.set(ee, { ...F, element: ee });
      }, [F, se]);
      const ue = g.useRef(null);
      return g.useEffect(() => {
        const ee = ie.current, xe = ue.current;
        ((xe == null ? void 0 : xe.element) ?? null) === ee && (!ee || (xe == null ? void 0 : xe.itemData) === F) || (ue.current = ee ? { element: ee, itemData: F } : null, W((J) => {
          const pe = new rs(J);
          return xe && xe.element !== ee && pe.delete(xe.element), ee && pe.set(ee, { ...F, element: ee }), pe.sort(xs);
        }));
      }), g.useEffect(() => () => {
        const ee = ue.current;
        ue.current = null, ee && W((xe) => {
          if (!xe.has(ee.element))
            return xe;
          const J = new rs(xe);
          return J.delete(ee.element), J;
        });
      }, [W]), /* @__PURE__ */ x.jsx(R, { [E]: "", ref: Z, children: X });
    }
  );
  T.displayName = w;
  function A() {
    return g.useState(new rs());
  }
  ft(A, "useInitCollection");
  function j($) {
    const { collection: H } = p(n + "CollectionConsumer", $);
    return H;
  }
  ft(j, "useCollection");
  function N($) {
    const { getCollection: H } = c(n + "CollectionConsumer", $);
    return H;
  }
  return ft(N, "useGetCollection"), [
    { Provider: m, Slot: C, ItemSlot: T },
    {
      createCollectionScope: i,
      useCollection: j,
      useGetCollection: N,
      useInitCollection: A
    }
  ];
}
ft(CT, "createCollection");
function _x(n, r) {
  if (n === r) return !0;
  if (typeof n != "object" || typeof r != "object" || n == null || r == null) return !1;
  const l = Object.keys(n), i = Object.keys(r);
  if (l.length !== i.length) return !1;
  for (const u of l)
    if (!Object.prototype.hasOwnProperty.call(r, u) || n[u] !== r[u]) return !1;
  return !0;
}
ft(_x, "shallowEqual");
function Rx(n, r) {
  return !!(r.compareDocumentPosition(n) & Node.DOCUMENT_POSITION_PRECEDING);
}
ft(Rx, "isElementPreceding");
function Tx(n) {
  let r;
  for (const l of n.keys()) {
    if (r) {
      const i = r.compareDocumentPosition(l);
      if (!(i & Node.DOCUMENT_POSITION_DISCONNECTED) && i & Node.DOCUMENT_POSITION_PRECEDING)
        return !1;
    }
    r = l;
  }
  return !0;
}
ft(Tx, "isInDocumentOrder");
function xs(n, r) {
  return !n[1].element || !r[1].element ? 0 : Rx(n[1].element, r[1].element) ? -1 : 1;
}
ft(xs, "sortByDocumentPosition");
function Ox(n) {
  return new MutationObserver((l) => {
    for (const i of l)
      if (i.type === "childList") {
        n();
        return;
      }
  });
}
ft(Ox, "getChildListObserver");
var ET = Object.defineProperty, sg = (n, r) => ET(n, "name", { value: r, configurable: !0 });
function Ep(n, r) {
  if (typeof n == "function")
    return n(r);
  n != null && (n.current = r);
}
sg(Ep, "setRef");
function Dx(...n) {
  return (r) => {
    let l = !1;
    const i = n.map((u) => {
      const c = Ep(u, r);
      return !l && typeof c == "function" && (l = !0), c;
    });
    if (l)
      return () => {
        for (let u = 0; u < i.length; u++) {
          const c = i[u];
          typeof c == "function" ? c() : Ep(n[u], null);
        }
      };
  };
}
sg(Dx, "composeRefs");
function pi(...n) {
  return g.useCallback(Dx(...n), n);
}
sg(pi, "useComposedRefs");
var wT = Object.defineProperty, gn = (n, r) => wT(n, "name", { value: r, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function _T(n, r) {
  const l = g.createContext(r);
  l.displayName = n + "Context";
  const i = /* @__PURE__ */ gn((c) => {
    const { children: d, ...p } = c, m = g.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ x.jsx(l.Provider, { value: m, children: d });
  }, "Provider");
  i.displayName = n + "Provider";
  function u(c, d = {}) {
    const { optional: p = !1 } = d, m = g.useContext(l);
    if (m) return m;
    if (r !== void 0) return r;
    if (!p)
      throw new Error(`\`${c}\` must be used within \`${n}\``);
  }
  return gn(u, "useContext"), [i, u];
}
gn(_T, "createContext");
// @__NO_SIDE_EFFECTS__
function Ax(n, r = []) {
  let l = [];
  function i(c, d) {
    const p = g.createContext(d);
    p.displayName = c + "Context";
    const m = l.length;
    l = [...l, d];
    const y = /* @__PURE__ */ gn((h) => {
      var T;
      const { scope: S, children: C, ...w } = h, E = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[m]) || p, R = g.useMemo(() => w, Object.values(w));
      return /* @__PURE__ */ x.jsx(E.Provider, { value: R, children: C });
    }, "Provider");
    y.displayName = c + "Provider";
    function b(h, S, C = {}) {
      var T;
      const { optional: w = !1 } = C, E = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[m]) || p, R = g.useContext(E);
      if (R) return R;
      if (d !== void 0) return d;
      if (!w)
        throw new Error(`\`${h}\` must be used within \`${c}\``);
    }
    return gn(b, "useContext"), [y, b];
  }
  gn(i, "createContext");
  const u = /* @__PURE__ */ gn(() => {
    const c = l.map((d) => g.createContext(d));
    return /* @__PURE__ */ gn(function(p) {
      const m = (p == null ? void 0 : p[n]) || c;
      return g.useMemo(
        () => ({ [`__scope${n}`]: { ...p, [n]: m } }),
        [p, m]
      );
    }, "useScope");
  }, "createScope");
  return u.scopeName = n, [i, Mx(u, ...r)];
}
gn(Ax, "createContextScope");
function Mx(...n) {
  const r = n[0];
  if (n.length === 1) return r;
  const l = /* @__PURE__ */ gn(() => {
    const i = n.map((u) => ({
      useScope: u(),
      scopeName: u.scopeName
    }));
    return /* @__PURE__ */ gn(function(c) {
      const d = i.reduce((p, { useScope: m, scopeName: y }) => {
        const h = m(c)[`__scope${y}`];
        return { ...p, ...h };
      }, {});
      return g.useMemo(() => ({ [`__scope${r.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return l.scopeName = r.scopeName, l;
}
gn(Mx, "composeContextScopes");
var RT = Object.defineProperty, TT = (n, r) => RT(n, "name", { value: r, configurable: !0 }), OT = {
  LTR: "ltr"
}, DT = g.createContext(void 0);
function $s(n) {
  const r = g.useContext(DT);
  return n || r || OT.LTR;
}
TT($s, "useDirection");
var AT = Object.defineProperty, cg = (n, r) => AT(n, "name", { value: r, configurable: !0 });
function wp(n, r) {
  if (typeof n == "function")
    return n(r);
  n != null && (n.current = r);
}
cg(wp, "setRef");
function Nx(...n) {
  return (r) => {
    let l = !1;
    const i = n.map((u) => {
      const c = wp(u, r);
      return !l && typeof c == "function" && (l = !0), c;
    });
    if (l)
      return () => {
        for (let u = 0; u < i.length; u++) {
          const c = i[u];
          typeof c == "function" ? c() : wp(n[u], null);
        }
      };
  };
}
cg(Nx, "composeRefs");
function fg(...n) {
  return g.useCallback(Nx(...n), n);
}
cg(fg, "useComposedRefs");
var MT = Object.defineProperty, to = (n, r) => MT(n, "name", { value: r, configurable: !0 }), WS = ht[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function jx(n) {
  const r = g.forwardRef((l, i) => {
    let { children: u, ...c } = l, d = null, p = !1;
    const m = [];
    u = An(u), g.Children.forEach(u, (S) => {
      var C;
      if (Lx(S)) {
        p = !0;
        const w = S;
        let E = "child" in w.props ? w.props.child : w.props.children;
        for (; xn(E) && typeof WS == "function"; )
          E = WS(E._payload);
        d = jT(w, E), m.push((C = d == null ? void 0 : d.props) == null ? void 0 : C.children);
      } else
        m.push(S);
    }), d ? d = g.cloneElement(d, void 0, m) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && g.Children.count(u) === 1 && g.isValidElement(u) && (d = u)
    );
    const y = d ? Px(d) : void 0, b = fg(i, y);
    if (!d) {
      if (u || u === 0)
        throw new Error(
          p ? $T(n) : zT(n)
        );
      return u;
    }
    const h = $x(c, d.props ?? {});
    return d.type !== g.Fragment && (h.ref = i ? b : y), g.cloneElement(d, h);
  });
  return r.displayName = `${n}.Slot`, r;
}
to(jx, "createSlot");
var zx = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function NT(n) {
  const r = /* @__PURE__ */ to((l) => "child" in l ? l.children(l.child) : l.children, "Slottable");
  return r.displayName = `${n}.Slottable`, r.__radixId = zx, r;
}
to(NT, "createSlottable");
var jT = /* @__PURE__ */ to((n, r) => "child" in n.props ? g.isValidElement(r) ? g.cloneElement(r, void 0, n.props.children(r.props.children)) : null : g.isValidElement(r) ? r : null, "getSlottableElementFromSlottable");
function $x(n, r) {
  const l = { ...r };
  for (const i in r) {
    const u = n[i], c = r[i];
    /^on[A-Z]/.test(i) ? u && c ? l[i] = (...p) => {
      const m = c(...p);
      return u(...p), m;
    } : u && (l[i] = u) : i === "style" ? l[i] = { ...u, ...c } : i === "className" ? l[i] = [u, c].filter(Boolean).join(" ") : i === "aria-describedby" && (l[i] = Vx(c, u));
  }
  return { ...n, ...l };
}
to($x, "mergeProps");
function Px(n) {
  var i, u;
  let r = (i = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : i.get, l = r && "isReactWarning" in r && r.isReactWarning;
  return l ? n.ref : (r = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, l = r && "isReactWarning" in r && r.isReactWarning, l ? n.props.ref : n.props.ref || n.ref);
}
to(Px, "getElementRef");
function Lx(n) {
  return g.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === zx;
}
to(Lx, "isSlottable");
function Vx(...n) {
  const r = /* @__PURE__ */ new Set();
  for (const l of n)
    if (typeof l == "string")
      for (const i of String(l).trim().split(/\s+/))
        i && r.add(i);
  return r.size > 0 ? Array.from(r).join(" ") : void 0;
}
to(Vx, "concatAriaDescribedby");
var zT = /* @__PURE__ */ to((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), $T = /* @__PURE__ */ to((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), PT = Object.defineProperty, LT = (n, r) => PT(n, "name", { value: r, configurable: !0 }), VT = [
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
], HT = VT.reduce((n, r) => {
  const l = /* @__PURE__ */ jx(`Primitive.${r}`), i = g.forwardRef((u, c) => {
    const { asChild: d, ...p } = u, m = d ? l : r;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ x.jsx(m, { ...p, ref: c });
  });
  return i.displayName = `Primitive.${r}`, { ...n, [r]: i };
}, {});
function Hx(n, r) {
  n && Ot.flushSync(() => n.dispatchEvent(r));
}
LT(Hx, "dispatchDiscreteCustomEvent");
var UT = Object.defineProperty, IT = (n, r) => UT(n, "name", { value: r, configurable: !0 }), e0 = ht[" useInsertionEffect ".trim().toString()];
function Sn(n) {
  const r = g.useRef(n);
  return typeof e0 == "function" ? e0(() => {
    r.current = n;
  }) : We(() => {
    r.current = n;
  }), g.useMemo(() => ((...l) => {
    var i;
    return (i = r.current) == null ? void 0 : i.call(r, ...l);
  }), []);
}
IT(Sn, "useCallbackRef");
var BT = Object.defineProperty, ct = (n, r) => BT(n, "name", { value: r, configurable: !0 }), _p = "dismissableLayer.update", GT = "dismissableLayer.pointerDownOutside", FT = "dismissableLayer.focusOutside", t0, Ux = g.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set(),
  // Outside elements that belong to a layer's own dismiss affordance (eg, a
  // dialog overlay). Pressing them should dismiss the layer regardless of
  // whether or not they stop propagation.
  //
  // See https://github.com/radix-ui/primitives/issues/3346
  dismissableSurfaces: /* @__PURE__ */ new Set()
}), dg = /* @__PURE__ */ g.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ct(function(r, l) {
    const {
      disableOutsidePointerEvents: i = !1,
      deferPointerDownOutside: u = !1,
      onEscapeKeyDown: c,
      onPointerDownOutside: d,
      onFocusOutside: p,
      onInteractOutside: m,
      onDismiss: y,
      ...b
    } = r, h = g.useContext(Ux), [S, C] = g.useState(null), w = (S == null ? void 0 : S.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, E] = g.useState({}), R = fg(l, C), T = Array.from(h.layers), [A] = [
      ...h.layersWithOutsidePointerEventsDisabled
    ].slice(-1), j = A ? T.indexOf(A) : -1, N = S ? T.indexOf(S) : -1, z = h.layersWithOutsidePointerEventsDisabled.size > 0 || i, $ = N >= j, H = g.useRef(!1), G = Bx(
      (ae) => {
        d == null || d(ae), m == null || m(ae), ae.defaultPrevented || y == null || y();
      },
      {
        ownerDocument: w,
        deferPointerDownOutside: u,
        isDeferredPointerDownOutsideRef: H,
        dismissableSurfaces: h.dismissableSurfaces,
        shouldHandlePointerDownOutside: g.useCallback(
          (ae) => {
            if (!(ae instanceof Node))
              return !1;
            const W = [...h.branches].some(
              (se) => se.contains(ae)
            );
            return $ && !W;
          },
          [h.branches, $]
        )
      }
    ), X = Gx((ae) => {
      if (u && H.current)
        return;
      const W = ae.target;
      [...h.branches].some((de) => de.contains(W)) || (p == null || p(ae), m == null || m(ae), ae.defaultPrevented || y == null || y());
    }, w), te = S ? N === T.length - 1 : !1, ie = Sn((ae) => {
      ae.key === "Escape" && (ae.isComposing || ae.keyCode === 229 || (c == null || c(ae), !ae.defaultPrevented && y && (ae.preventDefault(), y())));
    });
    return g.useEffect(() => {
      if (te)
        return w.addEventListener("keydown", ie, { capture: !0 }), () => w.removeEventListener("keydown", ie, { capture: !0 });
    }, [w, te, ie]), g.useEffect(() => {
      if (S)
        return i && (h.layersWithOutsidePointerEventsDisabled.size === 0 && (t0 = w.body.style.pointerEvents, w.body.style.pointerEvents = "none"), h.layersWithOutsidePointerEventsDisabled.add(S)), h.layers.add(S), Rp(), () => {
          i && (h.layersWithOutsidePointerEventsDisabled.delete(S), h.layersWithOutsidePointerEventsDisabled.size === 0 && (w.body.style.pointerEvents = t0));
        };
    }, [S, w, i, h]), g.useEffect(() => () => {
      S && (h.layers.delete(S), h.layersWithOutsidePointerEventsDisabled.delete(S), Rp());
    }, [S, h]), g.useEffect(() => {
      const ae = /* @__PURE__ */ ct(() => E({}), "handleUpdate");
      return document.addEventListener(_p, ae), () => document.removeEventListener(_p, ae);
    }, []), /* @__PURE__ */ x.jsx(
      HT.div,
      {
        ...b,
        ref: R,
        style: {
          pointerEvents: z ? $ ? "auto" : "none" : void 0,
          ...r.style
        },
        onFocusCapture: _e(r.onFocusCapture, X.onFocusCapture),
        onBlurCapture: _e(r.onBlurCapture, X.onBlurCapture),
        onPointerDownCapture: _e(
          r.onPointerDownCapture,
          G.onPointerDownCapture
        )
      }
    );
  }, "DismissableLayer")
), n0 = /* @__PURE__ */ ct(() => {
}, "NOOP_CLICK_LISTENER_FOR_IOS_SAFARI_TAPS");
function Ix() {
  const n = g.useContext(Ux), [r, l] = g.useState(null);
  return g.useEffect(() => {
    if (r)
      return n.dismissableSurfaces.add(r), r.addEventListener("click", n0), () => {
        n.dismissableSurfaces.delete(r), r.removeEventListener("click", n0);
      };
  }, [r, n.dismissableSurfaces]), l;
}
ct(Ix, "useDismissableLayerSurface");
var qT = /* @__PURE__ */ ct(() => !0, "IS_TRUE");
function Bx(n, r) {
  const {
    ownerDocument: l = globalThis == null ? void 0 : globalThis.document,
    deferPointerDownOutside: i = !1,
    isDeferredPointerDownOutsideRef: u,
    dismissableSurfaces: c,
    shouldHandlePointerDownOutside: d = qT
  } = r, p = Sn(n), m = g.useRef(!1), y = g.useRef(!1), b = g.useRef(/* @__PURE__ */ new Map()), h = g.useRef((S) => {
  });
  return g.useEffect(() => {
    let S = !0;
    const C = /* @__PURE__ */ new Set();
    function w() {
      y.current = !1, u.current = !1, b.current.clear();
    }
    ct(w, "resetOutsideInteraction");
    function E() {
      return Array.from(b.current.values()).some(Boolean);
    }
    ct(E, "isOutsideInteractionIntercepted");
    function R(z) {
      if (!y.current)
        return;
      const $ = z.target;
      if ($ instanceof Node && [...c].some((G) => G.contains($)) || b.current.set(z.type, !0), z.type === "click") {
        const G = window.setTimeout(() => {
          C.delete(G), y.current && h.current(z);
        }, 0);
        C.add(G);
      }
    }
    ct(R, "handleInteractionCapture");
    function T(z) {
      y.current && b.current.set(z.type, !1);
    }
    ct(T, "handleInteractionBubble");
    const A = /* @__PURE__ */ ct((z) => {
      if (z.target && !m.current) {
        let $ = function() {
          l.removeEventListener("click", h.current);
          const G = E();
          w(), G || pg(
            GT,
            p,
            H,
            { discrete: !0 }
          );
        };
        if (ct($, "handleAndDispatchPointerDownOutsideEvent"), !d(z.target)) {
          l.removeEventListener("click", h.current), w(), m.current = !1;
          return;
        }
        const H = { originalEvent: z };
        y.current = !0, u.current = i && z.button === 0, b.current.clear(), !i || z.button !== 0 ? $() : (l.removeEventListener("click", h.current), h.current = (G) => {
          if (G.isTrusted) {
            $();
            return;
          }
          queueMicrotask(() => {
            S && y.current && $();
          });
        }, l.addEventListener("click", h.current, { once: !0 }));
      } else
        l.removeEventListener("click", h.current), w();
      m.current = !1;
    }, "handlePointerDown"), j = [
      "pointerup",
      "mousedown",
      "mouseup",
      "touchstart",
      "touchend",
      "click"
    ];
    for (const z of j)
      l.addEventListener(z, R, !0), l.addEventListener(z, T);
    const N = window.setTimeout(() => {
      C.delete(N), l.addEventListener("pointerdown", A);
    }, 0);
    return C.add(N), () => {
      S = !1, w();
      for (const z of C)
        window.clearTimeout(z);
      l.removeEventListener("pointerdown", A), l.removeEventListener("click", h.current);
      for (const z of j)
        l.removeEventListener(z, R, !0), l.removeEventListener(z, T);
    };
  }, [
    l,
    p,
    i,
    u,
    c,
    d
  ]), {
    // ensures we check React component tree (not just DOM tree)
    onPointerDownCapture: /* @__PURE__ */ ct(() => m.current = !0, "onPointerDownCapture")
  };
}
ct(Bx, "usePointerDownOutside");
function Gx(n, r = globalThis == null ? void 0 : globalThis.document) {
  const l = Sn(n), i = g.useRef(!1);
  return g.useEffect(() => {
    const u = /* @__PURE__ */ ct((c) => {
      c.target && !i.current && pg(FT, l, { originalEvent: c }, {
        discrete: !1
      });
    }, "handleFocus");
    return r.addEventListener("focusin", u), () => r.removeEventListener("focusin", u);
  }, [r, l]), {
    onFocusCapture: /* @__PURE__ */ ct(() => i.current = !0, "onFocusCapture"),
    onBlurCapture: /* @__PURE__ */ ct(() => i.current = !1, "onBlurCapture")
  };
}
ct(Gx, "useFocusOutside");
function Rp() {
  const n = new CustomEvent(_p);
  document.dispatchEvent(n);
}
ct(Rp, "dispatchUpdate");
function pg(n, r, l, { discrete: i }) {
  const u = l.originalEvent.target, c = new CustomEvent(n, { bubbles: !1, cancelable: !0, detail: l });
  r && u.addEventListener(n, r, { once: !0 }), i ? Hx(u, c) : u.dispatchEvent(c);
}
ct(pg, "handleAndDispatchCustomEvent");
var YT = Object.defineProperty, gg = (n, r) => YT(n, "name", { value: r, configurable: !0 }), ls = 0, qn = null;
function kT(n) {
  return Ca(), n.children;
}
gg(kT, "FocusGuards");
function Ca() {
  g.useEffect(() => {
    qn || (qn = { start: Tp(), end: Tp() });
    const { start: n, end: r } = qn;
    return document.body.firstElementChild !== n && document.body.insertAdjacentElement("afterbegin", n), document.body.lastElementChild !== r && document.body.insertAdjacentElement("beforeend", r), ls++, () => {
      ls === 1 && (qn == null || qn.start.remove(), qn == null || qn.end.remove(), qn = null), ls = Math.max(0, ls - 1);
    };
  }, []);
}
gg(Ca, "useFocusGuards");
function Tp() {
  const n = document.createElement("span");
  return n.setAttribute("data-radix-focus-guard", ""), n.tabIndex = 0, n.style.outline = "none", n.style.opacity = "0", n.style.position = "fixed", n.style.pointerEvents = "none", n;
}
gg(Tp, "createFocusGuard");
var KT = Object.defineProperty, mg = (n, r) => KT(n, "name", { value: r, configurable: !0 });
function Op(n, r) {
  if (typeof n == "function")
    return n(r);
  n != null && (n.current = r);
}
mg(Op, "setRef");
function Fx(...n) {
  return (r) => {
    let l = !1;
    const i = n.map((u) => {
      const c = Op(u, r);
      return !l && typeof c == "function" && (l = !0), c;
    });
    if (l)
      return () => {
        for (let u = 0; u < i.length; u++) {
          const c = i[u];
          typeof c == "function" ? c() : Op(n[u], null);
        }
      };
  };
}
mg(Fx, "composeRefs");
function vg(...n) {
  return g.useCallback(Fx(...n), n);
}
mg(vg, "useComposedRefs");
var XT = Object.defineProperty, no = (n, r) => XT(n, "name", { value: r, configurable: !0 }), o0 = ht[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function qx(n) {
  const r = g.forwardRef((l, i) => {
    let { children: u, ...c } = l, d = null, p = !1;
    const m = [];
    u = An(u), g.Children.forEach(u, (S) => {
      var C;
      if (Xx(S)) {
        p = !0;
        const w = S;
        let E = "child" in w.props ? w.props.child : w.props.children;
        for (; xn(E) && typeof o0 == "function"; )
          E = o0(E._payload);
        d = QT(w, E), m.push((C = d == null ? void 0 : d.props) == null ? void 0 : C.children);
      } else
        m.push(S);
    }), d ? d = g.cloneElement(d, void 0, m) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && g.Children.count(u) === 1 && g.isValidElement(u) && (d = u)
    );
    const y = d ? Kx(d) : void 0, b = vg(i, y);
    if (!d) {
      if (u || u === 0)
        throw new Error(
          p ? WT(n) : JT(n)
        );
      return u;
    }
    const h = kx(c, d.props ?? {});
    return d.type !== g.Fragment && (h.ref = i ? b : y), g.cloneElement(d, h);
  });
  return r.displayName = `${n}.Slot`, r;
}
no(qx, "createSlot");
var Yx = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function ZT(n) {
  const r = /* @__PURE__ */ no((l) => "child" in l ? l.children(l.child) : l.children, "Slottable");
  return r.displayName = `${n}.Slottable`, r.__radixId = Yx, r;
}
no(ZT, "createSlottable");
var QT = /* @__PURE__ */ no((n, r) => "child" in n.props ? g.isValidElement(r) ? g.cloneElement(r, void 0, n.props.children(r.props.children)) : null : g.isValidElement(r) ? r : null, "getSlottableElementFromSlottable");
function kx(n, r) {
  const l = { ...r };
  for (const i in r) {
    const u = n[i], c = r[i];
    /^on[A-Z]/.test(i) ? u && c ? l[i] = (...p) => {
      const m = c(...p);
      return u(...p), m;
    } : u && (l[i] = u) : i === "style" ? l[i] = { ...u, ...c } : i === "className" ? l[i] = [u, c].filter(Boolean).join(" ") : i === "aria-describedby" && (l[i] = Zx(c, u));
  }
  return { ...n, ...l };
}
no(kx, "mergeProps");
function Kx(n) {
  var i, u;
  let r = (i = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : i.get, l = r && "isReactWarning" in r && r.isReactWarning;
  return l ? n.ref : (r = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, l = r && "isReactWarning" in r && r.isReactWarning, l ? n.props.ref : n.props.ref || n.ref);
}
no(Kx, "getElementRef");
function Xx(n) {
  return g.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === Yx;
}
no(Xx, "isSlottable");
function Zx(...n) {
  const r = /* @__PURE__ */ new Set();
  for (const l of n)
    if (typeof l == "string")
      for (const i of String(l).trim().split(/\s+/))
        i && r.add(i);
  return r.size > 0 ? Array.from(r).join(" ") : void 0;
}
no(Zx, "concatAriaDescribedby");
var JT = /* @__PURE__ */ no((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), WT = /* @__PURE__ */ no((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), eO = Object.defineProperty, tO = (n, r) => eO(n, "name", { value: r, configurable: !0 }), nO = [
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
], oO = nO.reduce((n, r) => {
  const l = /* @__PURE__ */ qx(`Primitive.${r}`), i = g.forwardRef((u, c) => {
    const { asChild: d, ...p } = u, m = d ? l : r;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ x.jsx(m, { ...p, ref: c });
  });
  return i.displayName = `Primitive.${r}`, { ...n, [r]: i };
}, {});
function rO(n, r) {
  n && Ot.flushSync(() => n.dispatchEvent(r));
}
tO(rO, "dispatchDiscreteCustomEvent");
var lO = Object.defineProperty, ut = (n, r) => lO(n, "name", { value: r, configurable: !0 }), Fd = "focusScope.autoFocusOnMount", qd = "focusScope.autoFocusOnUnmount", r0 = { bubbles: !1, cancelable: !0 }, hg = /* @__PURE__ */ g.forwardRef(
  /* @__PURE__ */ ut(function(r, l) {
    const {
      loop: i = !1,
      trapped: u = !1,
      branches: c,
      onMountAutoFocus: d,
      onUnmountAutoFocus: p,
      ...m
    } = r, [y, b] = g.useState(null), h = Sn(d), S = Sn(p), C = g.useRef(null), w = vg(l, b), E = g.useRef(c);
    g.useEffect(() => {
      E.current = c;
    });
    const R = g.useCallback(
      (j) => {
        if (!j)
          return !1;
        if (y != null && y.contains(j))
          return !0;
        const N = E.current;
        return N ? N.some((z) => z.contains(j)) : !1;
      },
      [y]
    ), T = g.useRef({
      paused: !1,
      pause() {
        this.paused = !0;
      },
      resume() {
        this.paused = !1;
      }
    }).current;
    g.useEffect(() => {
      if (!u)
        return;
      function j(H) {
        if (T.paused || !y)
          return;
        const G = H.target;
        R(G) ? C.current = G : Oo(C.current, { select: !0 });
      }
      ut(j, "handleFocusIn");
      function N(H) {
        if (T.paused || !y)
          return;
        const G = H.relatedTarget;
        G !== null && (R(G) || Oo(C.current, { select: !0 }));
      }
      ut(N, "handleFocusOut");
      function z(H) {
        if (document.activeElement === document.body && !R(C.current)) {
          for (const X of H)
            if (X.removedNodes.length > 0) {
              Oo(y);
              return;
            }
        }
      }
      ut(z, "handleMutations"), document.addEventListener("focusin", j), document.addEventListener("focusout", N);
      const $ = new MutationObserver(z);
      return y && $.observe(y, { childList: !0, subtree: !0 }), () => {
        document.removeEventListener("focusin", j), document.removeEventListener("focusout", N), $.disconnect();
      };
    }, [u, y, T.paused, R]), g.useEffect(() => {
      if (y) {
        l0.add(T);
        const j = document.activeElement;
        if (!y.contains(j)) {
          const z = new CustomEvent(Fd, r0);
          y.addEventListener(Fd, h), y.dispatchEvent(z), z.defaultPrevented || (Wx(rb(xg(y)), { select: !0 }), document.activeElement === j && Oo(y));
        }
        return () => {
          y.removeEventListener(Fd, h);
          const z = y.ownerDocument, $ = CustomEvent;
          setTimeout(() => {
            const H = new $(qd, r0);
            y.addEventListener(qd, S), y.dispatchEvent(H), H.defaultPrevented || Oo(j ?? z.body, { select: !0 }), y.removeEventListener(qd, S), l0.remove(T);
          }, 0);
        };
      }
    }, [y, h, S, T]);
    const A = g.useCallback(
      (j) => {
        if (!i && !u || T.paused || j.nativeEvent.isComposing || j.keyCode === 229)
          return;
        const N = j.key === "Tab" && !j.altKey && !j.ctrlKey && !j.metaKey, z = document.activeElement;
        if (N && z) {
          const $ = j.currentTarget, [H, G] = eb($);
          H && G ? !j.shiftKey && z === G ? (j.preventDefault(), i && Oo(H, { select: !0 })) : j.shiftKey && z === H && (j.preventDefault(), i && Oo(G, { select: !0 })) : z === $ && j.preventDefault();
        }
      },
      [i, u, T.paused]
    );
    return /* @__PURE__ */ x.jsx(oO.div, { tabIndex: -1, ...m, ref: w, onKeyDown: A });
  }, "FocusScope")
), Qx = g.createContext(null);
function yg({ registry: n, children: r }) {
  return n ? /* @__PURE__ */ x.jsx(Qx.Provider, { value: n, children: r }) : r;
}
ut(yg, "FocusScopeBranchProvider");
function Sg() {
  const [n, r] = g.useState([]), l = g.useMemo(
    () => ({
      add: /* @__PURE__ */ ut((i) => r((u) => u.includes(i) ? u : [...u, i]), "add"),
      remove: /* @__PURE__ */ ut((i) => r((u) => u.filter((c) => c !== i)), "remove")
    }),
    []
  );
  return { nodes: n, registry: l };
}
ut(Sg, "useFocusScopeBranchRegistry");
function Jx(n) {
  const r = g.useContext(Qx);
  g.useEffect(() => {
    if (!(!n || !r))
      return r.add(n), () => r.remove(n);
  }, [n, r]);
}
ut(Jx, "useFocusScopeBranch");
function Wx(n, { select: r = !1 } = {}) {
  const l = document.activeElement;
  for (const i of n)
    if (Oo(i, { select: r }), document.activeElement !== l) return;
}
ut(Wx, "focusFirst");
function eb(n) {
  const r = xg(n), l = Dp(r, n), i = Dp(r.reverse(), n);
  return [l, i];
}
ut(eb, "getTabbableEdges");
function xg(n) {
  const r = [], i = n.ownerDocument.createTreeWalker(n, NodeFilter.SHOW_ELEMENT, {
    acceptNode: /* @__PURE__ */ ut((u) => {
      const c = u.tagName === "INPUT" && u.type === "hidden";
      return u.disabled || u.hidden || c ? NodeFilter.FILTER_SKIP : u.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }, "acceptNode")
  });
  for (; i.nextNode(); )
    r.push(i.currentNode);
  return r;
}
ut(xg, "getTabbableCandidates");
function Dp(n, r) {
  const l = typeof r.checkVisibility == "function" && r.checkVisibility({ checkVisibilityCSS: !0 });
  for (const i of n)
    if (!(l ? !i.checkVisibility({ checkVisibilityCSS: !0 }) : tb(i, { upTo: r })))
      return i;
}
ut(Dp, "findVisible");
function tb(n, { upTo: r }) {
  if (getComputedStyle(n).visibility === "hidden") return !0;
  for (; n; ) {
    if (r !== void 0 && n === r) return !1;
    if (getComputedStyle(n).display === "none") return !0;
    n = n.parentElement;
  }
  return !1;
}
ut(tb, "isHidden");
function nb(n) {
  return n.tagName === "INPUT" && typeof n.select == "function";
}
ut(nb, "isSelectableInput");
function Oo(n, { select: r = !1 } = {}) {
  if (n && n.focus) {
    const i = (n.ownerDocument ?? document).activeElement;
    n.focus({ preventScroll: !0 }), n !== i && nb(n) && r && n.select();
  }
}
ut(Oo, "focus");
var l0 = ob();
function ob() {
  let n = [];
  return {
    add(r) {
      const l = n[0];
      r !== l && (l == null || l.pause()), n = Ap(n, r), n.unshift(r);
    },
    remove(r) {
      var l;
      n = Ap(n, r), (l = n[0]) == null || l.resume();
    }
  };
}
ut(ob, "createFocusScopesStack");
function Ap(n, r) {
  const l = [...n], i = l.indexOf(r);
  return i !== -1 && l.splice(i, 1), l;
}
ut(Ap, "arrayRemove");
function rb(n) {
  return n.filter((r) => r.tagName !== "A");
}
ut(rb, "removeLinks");
var iO = Object.defineProperty, aO = (n, r) => iO(n, "name", { value: r, configurable: !0 }), uO = ht[" useId ".trim().toString()] || (() => {
}), sO = 0;
function Po(n) {
  const [r, l] = g.useState(uO());
  return We(() => {
    n || l((i) => i ?? String(sO++));
  }, [n]), n || (r ? `radix-${r}` : "");
}
aO(Po, "useId");
const cO = ["top", "right", "bottom", "left"], Er = Math.min, No = Math.max, _s = Math.round, is = Math.floor, jo = (n) => ({
  x: n,
  y: n
}), fO = {
  left: "right",
  right: "left",
  bottom: "top",
  top: "bottom"
};
function lb(n, r, l) {
  return No(n, Er(r, l));
}
function Lo(n, r) {
  return typeof n == "function" ? n(r) : n;
}
function wr(n) {
  return n.split("-")[0];
}
function gi(n) {
  return n.split("-")[1];
}
function bg(n) {
  return n === "x" ? "y" : "x";
}
function Cg(n) {
  return n === "y" ? "height" : "width";
}
function Xn(n) {
  const r = n[0];
  return r === "t" || r === "b" ? "y" : "x";
}
function Eg(n) {
  return bg(Xn(n));
}
function dO(n, r, l) {
  l === void 0 && (l = !1);
  const i = gi(n), u = Eg(n), c = Cg(u);
  let d = u === "x" ? i === (l ? "end" : "start") ? "right" : "left" : i === "start" ? "bottom" : "top";
  return r.reference[c] > r.floating[c] && (d = Rs(d)), [d, Rs(d)];
}
function pO(n) {
  const r = Rs(n);
  return [Mp(n), r, Mp(r)];
}
function Mp(n) {
  return n.includes("start") ? n.replace("start", "end") : n.replace("end", "start");
}
const i0 = ["left", "right"], a0 = ["right", "left"], gO = ["top", "bottom"], mO = ["bottom", "top"];
function vO(n, r, l) {
  switch (n) {
    case "top":
    case "bottom":
      return l ? r ? a0 : i0 : r ? i0 : a0;
    case "left":
    case "right":
      return r ? gO : mO;
    default:
      return [];
  }
}
function hO(n, r, l, i) {
  const u = gi(n);
  let c = vO(wr(n), l === "start", i);
  return u && (c = c.map((d) => d + "-" + u), r && (c = c.concat(c.map(Mp)))), c;
}
function Rs(n) {
  const r = wr(n);
  return fO[r] + n.slice(r.length);
}
function yO(n) {
  var r, l, i, u;
  return {
    top: (r = n.top) != null ? r : 0,
    right: (l = n.right) != null ? l : 0,
    bottom: (i = n.bottom) != null ? i : 0,
    left: (u = n.left) != null ? u : 0
  };
}
function ib(n) {
  return typeof n != "number" ? yO(n) : {
    top: n,
    right: n,
    bottom: n,
    left: n
  };
}
function Ts(n) {
  const {
    x: r,
    y: l,
    width: i,
    height: u
  } = n;
  return {
    width: i,
    height: u,
    top: l,
    left: r,
    right: r + i,
    bottom: l + u,
    x: r,
    y: l
  };
}
function u0(n, r, l) {
  let {
    reference: i,
    floating: u
  } = n;
  const c = Xn(r), d = Eg(r), p = Cg(d), m = wr(r), y = c === "y", b = i.x + i.width / 2 - u.width / 2, h = i.y + i.height / 2 - u.height / 2, S = i[p] / 2 - u[p] / 2;
  let C;
  switch (m) {
    case "top":
      C = {
        x: b,
        y: i.y - u.height
      };
      break;
    case "bottom":
      C = {
        x: b,
        y: i.y + i.height
      };
      break;
    case "right":
      C = {
        x: i.x + i.width,
        y: h
      };
      break;
    case "left":
      C = {
        x: i.x - u.width,
        y: h
      };
      break;
    default:
      C = {
        x: i.x,
        y: i.y
      };
  }
  const w = gi(r);
  return w && (C[d] += S * (w === "end" ? 1 : -1) * (l && y ? -1 : 1)), C;
}
async function SO(n, r) {
  var l;
  r === void 0 && (r = {});
  const {
    x: i,
    y: u,
    platform: c,
    rects: d,
    elements: p,
    strategy: m
  } = n, {
    boundary: y = "clippingAncestors",
    rootBoundary: b = "viewport",
    elementContext: h = "floating",
    altBoundary: S = !1,
    padding: C = 0
  } = Lo(r, n), w = ib(C), R = p[S ? h === "floating" ? "reference" : "floating" : h], T = Ts(await c.getClippingRect({
    element: (l = await (c.isElement == null ? void 0 : c.isElement(R))) == null || l ? R : R.contextElement || await (c.getDocumentElement == null ? void 0 : c.getDocumentElement(p.floating)),
    boundary: y,
    rootBoundary: b,
    strategy: m
  })), A = h === "floating" ? {
    x: i,
    y: u,
    width: d.floating.width,
    height: d.floating.height
  } : d.reference, j = await (c.getOffsetParent == null ? void 0 : c.getOffsetParent(p.floating)), N = await (c.isElement == null ? void 0 : c.isElement(j)) && await (c.getScale == null ? void 0 : c.getScale(j)) || {
    x: 1,
    y: 1
  }, z = Ts(c.convertOffsetParentRelativeRectToViewportRelativeRect ? await c.convertOffsetParentRelativeRectToViewportRelativeRect({
    elements: p,
    rect: A,
    offsetParent: j,
    strategy: m
  }) : A);
  return {
    top: (T.top - z.top + w.top) / N.y,
    bottom: (z.bottom - T.bottom + w.bottom) / N.y,
    left: (T.left - z.left + w.left) / N.x,
    right: (z.right - T.right + w.right) / N.x
  };
}
const xO = 50, bO = async (n, r, l) => {
  const {
    placement: i = "bottom",
    strategy: u = "absolute",
    middleware: c = [],
    platform: d
  } = l, p = d.detectOverflow ? d : {
    ...d,
    detectOverflow: SO
  }, m = await (d.isRTL == null ? void 0 : d.isRTL(r));
  let y = await d.getElementRects({
    reference: n,
    floating: r,
    strategy: u
  }), {
    x: b,
    y: h
  } = u0(y, i, m), S = i, C = 0;
  const w = {};
  for (let E = 0; E < c.length; E++) {
    const R = c[E];
    if (!R)
      continue;
    const {
      name: T,
      fn: A
    } = R, {
      x: j,
      y: N,
      data: z,
      reset: $
    } = await A({
      x: b,
      y: h,
      initialPlacement: i,
      placement: S,
      strategy: u,
      middlewareData: w,
      rects: y,
      platform: p,
      elements: {
        reference: n,
        floating: r
      }
    });
    b = j ?? b, h = N ?? h, w[T] = {
      ...w[T],
      ...z
    }, $ && C < xO && (C++, typeof $ == "object" && ($.placement && (S = $.placement), $.rects && (y = $.rects === !0 ? await d.getElementRects({
      reference: n,
      floating: r,
      strategy: u
    }) : $.rects), {
      x: b,
      y: h
    } = u0(y, S, m)), E = -1);
  }
  return {
    x: b,
    y: h,
    placement: S,
    strategy: u,
    middlewareData: w
  };
}, CO = (n) => ({
  name: "arrow",
  options: n,
  async fn(r) {
    const {
      x: l,
      y: i,
      placement: u,
      rects: c,
      platform: d,
      elements: p,
      middlewareData: m
    } = r, {
      element: y,
      padding: b = 0
    } = Lo(n, r) || {};
    if (y == null)
      return {};
    const h = ib(b), S = {
      x: l,
      y: i
    }, C = Eg(u), w = Cg(C), E = await d.getDimensions(y), R = C === "y", T = R ? "top" : "left", A = R ? "bottom" : "right", j = R ? "clientHeight" : "clientWidth", N = c.reference[w] + c.reference[C] - S[C] - c.floating[w], z = S[C] - c.reference[C], $ = await (d.getOffsetParent == null ? void 0 : d.getOffsetParent(y));
    let H = $ ? $[j] : 0;
    (!H || !await (d.isElement == null ? void 0 : d.isElement($))) && (H = p.floating[j] || c.floating[w]);
    const G = N / 2 - z / 2, X = H / 2 - E[w] / 2 - 1, te = Er(h[T], X), ie = Er(h[A], X), ae = H - E[w] - ie, W = H / 2 - E[w] / 2 + G, se = lb(te, W, ae), de = !m.arrow && gi(u) != null && W !== se && c.reference[w] / 2 - (W < te ? te : ie) - E[w] / 2 < 0, F = de ? W < te ? W - te : W - ae : 0;
    return {
      [C]: S[C] + F,
      data: {
        [C]: se,
        centerOffset: W - se - F,
        ...de && {
          alignmentOffset: F
        }
      },
      reset: de
    };
  }
}), EO = function(n) {
  return n === void 0 && (n = {}), {
    name: "flip",
    options: n,
    async fn(r) {
      var l, i;
      const {
        placement: u,
        middlewareData: c,
        rects: d,
        initialPlacement: p,
        platform: m,
        elements: y
      } = r, {
        mainAxis: b = !0,
        crossAxis: h = !0,
        fallbackPlacements: S,
        fallbackStrategy: C = "bestFit",
        fallbackAxisSideDirection: w = "none",
        flipAlignment: E = !0,
        ...R
      } = Lo(n, r);
      if ((l = c.arrow) != null && l.alignmentOffset)
        return {};
      const T = wr(u), A = Xn(p), j = wr(p) === p, N = await (m.isRTL == null ? void 0 : m.isRTL(y.floating)), z = S || (j || !E ? [Rs(p)] : pO(p)), $ = w !== "none";
      !S && $ && z.push(...hO(p, E, w, N));
      const H = [p, ...z], G = await m.detectOverflow(r, R), X = [];
      let te = ((i = c.flip) == null ? void 0 : i.overflows) || [];
      if (b && X.push(G[T]), h) {
        const se = dO(u, d, N);
        X.push(G[se[0]], G[se[1]]);
      }
      if (te = [...te, {
        placement: u,
        overflows: X
      }], !X.every((se) => se <= 0)) {
        var ie, ae;
        const se = (((ie = c.flip) == null ? void 0 : ie.index) || 0) + 1, de = H[se];
        if (de && (!(h === "alignment" ? A !== Xn(de) : !1) || // We leave the current main axis only if every placement on that axis
        // overflows the main axis.
        te.every((Z) => Xn(Z.placement) === A ? Z.overflows[0] > 0 : !0)))
          return {
            data: {
              index: se,
              overflows: te
            },
            reset: {
              placement: de
            }
          };
        let F = (ae = te.filter((Q) => Q.overflows[0] <= 0).sort((Q, Z) => Q.overflows[1] - Z.overflows[1])[0]) == null ? void 0 : ae.placement;
        if (!F)
          switch (C) {
            case "bestFit": {
              var W;
              const Q = (W = te.filter((Z) => {
                if ($) {
                  const ue = Xn(Z.placement);
                  return ue === A || // Create a bias to the `y` side axis due to horizontal
                  // reading directions favoring greater width.
                  ue === "y";
                }
                return !0;
              }).map((Z) => [Z.placement, Z.overflows.filter((ue) => ue > 0).reduce((ue, ee) => ue + ee, 0)]).sort((Z, ue) => Z[1] - ue[1])[0]) == null ? void 0 : W[0];
              Q && (F = Q);
              break;
            }
            case "initialPlacement":
              F = p;
              break;
          }
        if (u !== F)
          return {
            reset: {
              placement: F
            }
          };
      }
      return {};
    }
  };
};
function s0(n, r) {
  return {
    top: n.top - r.height,
    right: n.right - r.width,
    bottom: n.bottom - r.height,
    left: n.left - r.width
  };
}
function c0(n) {
  return cO.some((r) => n[r] >= 0);
}
const wO = function(n) {
  return n === void 0 && (n = {}), {
    name: "hide",
    options: n,
    async fn(r) {
      const {
        rects: l,
        platform: i
      } = r, {
        strategy: u = "referenceHidden",
        ...c
      } = Lo(n, r);
      switch (u) {
        case "referenceHidden": {
          const d = await i.detectOverflow(r, {
            ...c,
            elementContext: "reference"
          }), p = s0(d, l.reference);
          return {
            data: {
              referenceHiddenOffsets: p,
              referenceHidden: c0(p)
            }
          };
        }
        case "escaped": {
          const d = await i.detectOverflow(r, {
            ...c,
            altBoundary: !0
          }), p = s0(d, l.floating);
          return {
            data: {
              escapedOffsets: p,
              escaped: c0(p)
            }
          };
        }
        default:
          return {};
      }
    }
  };
}, ab = /* @__PURE__ */ new Set(["left", "top"]);
async function _O(n, r) {
  const {
    placement: l,
    platform: i,
    elements: u
  } = n, c = await (i.isRTL == null ? void 0 : i.isRTL(u.floating)), d = wr(l), p = gi(l), m = Xn(l) === "y", y = ab.has(d) ? -1 : 1, b = c && m ? -1 : 1, h = Lo(r, n);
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
    x: C * b,
    y: S * y
  } : {
    x: S * y,
    y: C * b
  };
}
const RO = function(n) {
  return n === void 0 && (n = 0), {
    name: "offset",
    options: n,
    async fn(r) {
      var l, i;
      const {
        x: u,
        y: c,
        placement: d,
        middlewareData: p
      } = r, m = await _O(r, n);
      return d === ((l = p.offset) == null ? void 0 : l.placement) && (i = p.arrow) != null && i.alignmentOffset ? {} : {
        x: u + m.x,
        y: c + m.y,
        data: {
          ...m,
          placement: d
        }
      };
    }
  };
}, TO = function(n) {
  return n === void 0 && (n = {}), {
    name: "shift",
    options: n,
    async fn(r) {
      const {
        x: l,
        y: i,
        placement: u,
        platform: c
      } = r, {
        mainAxis: d = !0,
        crossAxis: p = !1,
        limiter: m = {
          fn: (A) => {
            let {
              x: j,
              y: N
            } = A;
            return {
              x: j,
              y: N
            };
          }
        },
        ...y
      } = Lo(n, r), b = {
        x: l,
        y: i
      }, h = await c.detectOverflow(r, y), S = Xn(u), C = bg(S);
      let w = b[C], E = b[S];
      const R = (A, j) => lb(j + h[A === "y" ? "top" : "left"], j, j - h[A === "y" ? "bottom" : "right"]);
      d && (w = R(C, w)), p && (E = R(S, E));
      const T = m.fn({
        ...r,
        [C]: w,
        [S]: E
      });
      return {
        ...T,
        data: {
          x: T.x - l,
          y: T.y - i,
          enabled: {
            [C]: d,
            [S]: p
          }
        }
      };
    }
  };
}, OO = function(n) {
  return n === void 0 && (n = {}), {
    options: n,
    fn(r) {
      var l, i;
      const {
        x: u,
        y: c,
        placement: d,
        rects: p,
        middlewareData: m
      } = r, {
        offset: y = 0,
        mainAxis: b = !0,
        crossAxis: h = !0
      } = Lo(n, r), S = {
        x: u,
        y: c
      }, C = Xn(d), w = bg(C);
      let E = S[w], R = S[C];
      const T = Lo(y, r), A = typeof T == "number" ? {
        mainAxis: T,
        crossAxis: 0
      } : {
        mainAxis: (l = T.mainAxis) != null ? l : 0,
        crossAxis: (i = T.crossAxis) != null ? i : 0
      };
      if (b) {
        const z = w === "y" ? "height" : "width", $ = p.reference[w] - p.floating[z] + A.mainAxis, H = p.reference[w] + p.reference[z] - A.mainAxis;
        E < $ ? E = $ : E > H && (E = H);
      }
      if (h) {
        var j, N;
        const z = w === "y" ? "width" : "height", $ = ab.has(wr(d)), H = p.reference[C] - p.floating[z] + ($ && ((j = m.offset) == null ? void 0 : j[C]) || 0) + ($ ? 0 : A.crossAxis), G = p.reference[C] + p.reference[z] + ($ ? 0 : ((N = m.offset) == null ? void 0 : N[C]) || 0) - ($ ? A.crossAxis : 0);
        R < H ? R = H : R > G && (R = G);
      }
      return {
        [w]: E,
        [C]: R
      };
    }
  };
}, DO = function(n) {
  return n === void 0 && (n = {}), {
    name: "size",
    options: n,
    async fn(r) {
      const {
        placement: l,
        rects: i,
        platform: u,
        elements: c
      } = r, {
        apply: d = () => {
        },
        ...p
      } = Lo(n, r), m = await u.detectOverflow(r, p), y = wr(l), b = gi(l), h = Xn(l) === "y", {
        width: S,
        height: C
      } = i.floating;
      let w, E;
      y === "top" || y === "bottom" ? (w = y, E = b === (await (u.isRTL == null ? void 0 : u.isRTL(c.floating)) ? "start" : "end") ? "left" : "right") : (E = y, w = b === "end" ? "top" : "bottom");
      const R = C - m.top - m.bottom, T = S - m.left - m.right, A = Er(C - m[w], R), j = Er(S - m[E], T), N = r.middlewareData.shift, z = !N;
      let $ = A, H = j;
      N != null && N.enabled.x && (H = T), N != null && N.enabled.y && ($ = R), z && !b && (h ? H = S - 2 * No(m.left, m.right) : $ = C - 2 * No(m.top, m.bottom)), await d({
        ...r,
        availableWidth: H,
        availableHeight: $
      });
      const G = await u.getDimensions(c.floating);
      return S !== G.width || C !== G.height ? {
        reset: {
          rects: !0
        }
      } : {};
    }
  };
};
function Ps() {
  return typeof window < "u";
}
function mi(n) {
  return ub(n) ? (n.nodeName || "").toLowerCase() : "#document";
}
function Ut(n) {
  var r;
  return (n == null || (r = n.ownerDocument) == null ? void 0 : r.defaultView) || window;
}
function Ho(n) {
  var r;
  return (r = (ub(n) ? n.ownerDocument : n.document) || window.document) == null ? void 0 : r.documentElement;
}
function ub(n) {
  return Ps() ? n instanceof Node || n instanceof Ut(n).Node : !1;
}
function Qn(n) {
  return Ps() ? n instanceof Element || n instanceof Ut(n).Element : !1;
}
function Rr(n) {
  return Ps() ? n instanceof HTMLElement || n instanceof Ut(n).HTMLElement : !1;
}
function f0(n) {
  return !Ps() || typeof ShadowRoot > "u" ? !1 : n instanceof ShadowRoot || n instanceof Ut(n).ShadowRoot;
}
function Ls(n) {
  const {
    overflow: r,
    overflowX: l,
    overflowY: i,
    display: u
  } = Jn(n);
  return /auto|scroll|overlay|hidden|clip/.test(r + i + l) && u !== "inline" && u !== "contents";
}
function AO(n) {
  return /^(table|td|th)$/.test(mi(n));
}
function Vs(n) {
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
const MO = /transform|translate|scale|rotate|perspective|filter/, NO = /paint|layout|strict|content/, Jr = (n) => !!n && n !== "none";
let Yd;
function wg(n) {
  const r = Qn(n) ? Jn(n) : n;
  return Jr(r.transform) || Jr(r.translate) || Jr(r.scale) || Jr(r.rotate) || Jr(r.perspective) || !_g() && (Jr(r.backdropFilter) || Jr(r.filter)) || MO.test(r.willChange || "") || NO.test(r.contain || "");
}
function jO(n) {
  let r = el(n);
  for (; Rr(r) && !ha(r); ) {
    if (wg(r))
      return r;
    if (Vs(r))
      return null;
    r = el(r);
  }
  return null;
}
function _g() {
  return Yd == null && (Yd = typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none")), Yd;
}
function ha(n) {
  return /^(html|body|#document)$/.test(mi(n));
}
function Jn(n) {
  return Ut(n).getComputedStyle(n);
}
function Hs(n) {
  return Qn(n) ? {
    scrollLeft: n.scrollLeft,
    scrollTop: n.scrollTop
  } : {
    scrollLeft: n.scrollX,
    scrollTop: n.scrollY
  };
}
function el(n) {
  if (mi(n) === "html")
    return n;
  const r = (
    // Step into the shadow DOM of the parent of a slotted node.
    n.assignedSlot || // DOM Element detected.
    n.parentNode || // ShadowRoot detected.
    f0(n) && n.host || // Fallback.
    Ho(n)
  );
  return f0(r) ? r.host : r;
}
function sb(n) {
  const r = el(n);
  return ha(r) ? (n.ownerDocument || n).body : Rr(r) && Ls(r) ? r : sb(r);
}
function ya(n, r, l) {
  var i;
  r === void 0 && (r = []), l === void 0 && (l = !0);
  const u = sb(n), c = u === ((i = n.ownerDocument) == null ? void 0 : i.body), d = Ut(u);
  if (c) {
    const p = Np(d);
    return r.concat(d, d.visualViewport || [], Ls(u) ? u : [], p && l ? ya(p) : []);
  } else
    return r.concat(u, ya(u, [], l));
}
function Np(n) {
  return n.parent && Object.getPrototypeOf(n.parent) ? n.frameElement : null;
}
function cb(n) {
  const r = Jn(n);
  let l = parseFloat(r.width) || 0, i = parseFloat(r.height) || 0;
  const u = Rr(n), c = u ? n.offsetWidth : l, d = u ? n.offsetHeight : i, p = _s(l) !== c || _s(i) !== d;
  return p && (l = c, i = d), {
    width: l,
    height: i,
    $: p
  };
}
function Rg(n) {
  return Qn(n) ? n : n.contextElement;
}
function ni(n) {
  const r = Rg(n);
  if (!Rr(r))
    return jo(1);
  const l = r.getBoundingClientRect(), {
    width: i,
    height: u,
    $: c
  } = cb(r);
  let d = (c ? _s(l.width) : l.width) / i, p = (c ? _s(l.height) : l.height) / u;
  return (!d || !Number.isFinite(d)) && (d = 1), (!p || !Number.isFinite(p)) && (p = 1), {
    x: d,
    y: p
  };
}
const zO = /* @__PURE__ */ jo(0);
function fb(n) {
  const r = Ut(n);
  return !_g() || !r.visualViewport ? zO : {
    x: r.visualViewport.offsetLeft,
    y: r.visualViewport.offsetTop
  };
}
function $O(n, r, l) {
  return r === void 0 && (r = !1), !!l && r && l === Ut(n);
}
function tl(n, r, l, i) {
  r === void 0 && (r = !1), l === void 0 && (l = !1);
  const u = n.getBoundingClientRect(), c = Rg(n);
  let d = jo(1);
  r && (i ? Qn(i) && (d = ni(i)) : d = ni(n));
  const p = $O(c, l, i) ? fb(c) : jo(0);
  let m = (u.left + p.x) / d.x, y = (u.top + p.y) / d.y, b = u.width / d.x, h = u.height / d.y;
  if (c && i) {
    const S = Ut(c), C = Qn(i) ? Ut(i) : i;
    let w = S, E = Np(w);
    for (; E && C !== w; ) {
      const R = ni(E), T = E.getBoundingClientRect(), A = Jn(E), j = T.left + (E.clientLeft + parseFloat(A.paddingLeft)) * R.x, N = T.top + (E.clientTop + parseFloat(A.paddingTop)) * R.y;
      m *= R.x, y *= R.y, b *= R.x, h *= R.y, m += j, y += N, w = Ut(E), E = Np(w);
    }
  }
  return Ts({
    width: b,
    height: h,
    x: m,
    y
  });
}
function Us(n, r) {
  const l = Hs(n).scrollLeft;
  return r ? r.left + l : tl(Ho(n)).left + l;
}
function db(n, r) {
  const l = n.getBoundingClientRect(), i = l.left + r.scrollLeft - Us(n, l), u = l.top + r.scrollTop;
  return {
    x: i,
    y: u
  };
}
function PO(n) {
  let {
    elements: r,
    rect: l,
    offsetParent: i,
    strategy: u
  } = n;
  const c = u === "fixed", d = Ho(i), p = r ? Vs(r.floating) : !1;
  if (i === d || p && c)
    return l;
  let m = {
    scrollLeft: 0,
    scrollTop: 0
  }, y = jo(1);
  const b = jo(0), h = Rr(i);
  if ((h || !c) && ((mi(i) !== "body" || Ls(d)) && (m = Hs(i)), h)) {
    const C = tl(i);
    y = ni(i), b.x = C.x + i.clientLeft, b.y = C.y + i.clientTop;
  }
  const S = d && !h && !c ? db(d, m) : jo(0);
  return {
    width: l.width * y.x,
    height: l.height * y.y,
    x: l.x * y.x - m.scrollLeft * y.x + b.x + S.x,
    y: l.y * y.y - m.scrollTop * y.y + b.y + S.y
  };
}
function LO(n) {
  return n.getClientRects ? Array.from(n.getClientRects()) : [];
}
function VO(n) {
  const r = Hs(n), l = n.ownerDocument.body, i = No(n.scrollWidth, n.clientWidth, l.scrollWidth, l.clientWidth), u = No(n.scrollHeight, n.clientHeight, l.scrollHeight, l.clientHeight);
  let c = -r.scrollLeft + Us(n);
  const d = -r.scrollTop;
  return Jn(l).direction === "rtl" && (c += No(n.clientWidth, l.clientWidth) - i), {
    width: i,
    height: u,
    x: c,
    y: d
  };
}
const HO = 25;
function UO(n, r, l) {
  l === void 0 && (l = "viewport");
  const i = l === "layoutViewport", u = Ut(n), c = Ho(n), d = u.visualViewport;
  let p = c.clientWidth, m = c.clientHeight, y = 0, b = 0;
  if (d) {
    const S = !_g() || r === "fixed";
    i ? S || (y = -d.offsetLeft, b = -d.offsetTop) : (p = d.width, m = d.height, S && (y = d.offsetLeft, b = d.offsetTop));
  }
  if (Us(c) <= 0) {
    const S = c.ownerDocument, C = S.body, w = getComputedStyle(C), E = S.compatMode === "CSS1Compat" && parseFloat(w.marginLeft) + parseFloat(w.marginRight) || 0, R = Math.abs(c.clientWidth - C.clientWidth - E), T = getComputedStyle(c).scrollbarGutter === "stable both-edges" ? R / 2 : R;
    T <= HO && (p -= T);
  }
  return {
    width: p,
    height: m,
    x: y,
    y: b
  };
}
function IO(n, r) {
  const l = tl(n, !0, r === "fixed"), i = l.top + n.clientTop, u = l.left + n.clientLeft, c = ni(n), d = n.clientWidth * c.x, p = n.clientHeight * c.y, m = u * c.x, y = i * c.y;
  return {
    width: d,
    height: p,
    x: m,
    y
  };
}
function d0(n, r, l) {
  let i;
  if (r === "viewport" || r === "layoutViewport")
    i = UO(n, l, r);
  else if (r === "document")
    i = VO(Ho(n));
  else if (Qn(r))
    i = IO(r, l);
  else {
    const u = fb(n);
    i = {
      x: r.x - u.x,
      y: r.y - u.y,
      width: r.width,
      height: r.height
    };
  }
  return Ts(i);
}
function BO(n, r) {
  const l = r.get(n);
  if (l)
    return l;
  let i = ya(n, [], !1).filter((p) => Qn(p) && mi(p) !== "body"), u = null;
  const c = Jn(n).position === "fixed";
  let d = c ? el(n) : n;
  for (; Qn(d) && !ha(d); ) {
    const p = Jn(d), m = wg(d), y = u ? u.position : c ? "fixed" : "";
    !m && (y === "fixed" || y === "absolute" && p.position === "static") ? i = i.filter((h) => h !== d) : u = p, d = el(d);
  }
  return r.set(n, i), i;
}
function GO(n) {
  let {
    element: r,
    boundary: l,
    rootBoundary: i,
    strategy: u
  } = n;
  const d = [...l === "clippingAncestors" ? Vs(r) ? [] : BO(r, this._c) : [].concat(l), i], p = d0(r, d[0], u);
  let m = p.top, y = p.right, b = p.bottom, h = p.left;
  for (let S = 1; S < d.length; S++) {
    const C = d0(r, d[S], u);
    m = No(C.top, m), y = Er(C.right, y), b = Er(C.bottom, b), h = No(C.left, h);
  }
  return {
    width: y - h,
    height: b - m,
    x: h,
    y: m
  };
}
function FO(n) {
  const {
    width: r,
    height: l
  } = cb(n);
  return {
    width: r,
    height: l
  };
}
function qO(n, r, l) {
  const i = Rr(r), u = Ho(r), c = l === "fixed", d = tl(n, !0, c, r);
  let p = {
    scrollLeft: 0,
    scrollTop: 0
  };
  const m = jo(0);
  if ((i || !c) && ((mi(r) !== "body" || Ls(u)) && (p = Hs(r)), i)) {
    const S = tl(r, !0, c, r);
    m.x = S.x + r.clientLeft, m.y = S.y + r.clientTop;
  }
  !i && u && (m.x = Us(u));
  const y = u && !i && !c ? db(u, p) : jo(0), b = d.left + p.scrollLeft - m.x - y.x, h = d.top + p.scrollTop - m.y - y.y;
  return {
    x: b,
    y: h,
    width: d.width,
    height: d.height
  };
}
function kd(n) {
  return Jn(n).position === "static";
}
function p0(n, r) {
  if (!Rr(n) || Jn(n).position === "fixed")
    return null;
  if (r)
    return r(n);
  let l = n.offsetParent;
  return Ho(n) === l && (l = l.ownerDocument.body), l;
}
function pb(n, r) {
  const l = Ut(n);
  if (Vs(n))
    return l;
  if (!Rr(n)) {
    let u = el(n);
    for (; u && !ha(u); ) {
      if (Qn(u) && !kd(u))
        return u;
      u = el(u);
    }
    return l;
  }
  let i = p0(n, r);
  for (; i && AO(i) && kd(i); )
    i = p0(i, r);
  return i && ha(i) && kd(i) && !wg(i) ? l : i || jO(n) || l;
}
const YO = async function(n) {
  const r = this.getOffsetParent || pb, l = this.getDimensions, i = await l(n.floating);
  return {
    reference: qO(n.reference, await r(n.floating), n.strategy),
    floating: {
      x: 0,
      y: 0,
      width: i.width,
      height: i.height
    }
  };
};
function kO(n) {
  return Jn(n).direction === "rtl";
}
const KO = {
  convertOffsetParentRelativeRectToViewportRelativeRect: PO,
  getDocumentElement: Ho,
  getClippingRect: GO,
  getOffsetParent: pb,
  getElementRects: YO,
  getClientRects: LO,
  getDimensions: FO,
  getScale: ni,
  isElement: Qn,
  isRTL: kO
};
function gb(n, r) {
  return n.x === r.x && n.y === r.y && n.width === r.width && n.height === r.height;
}
function XO(n, r, l) {
  let i = null, u;
  const c = Ho(n);
  function d() {
    var b;
    clearTimeout(u), (b = i) == null || b.disconnect(), i = null;
  }
  function p(b, h) {
    b === void 0 && (b = !1), h === void 0 && (h = 1), d();
    const S = n.getBoundingClientRect(), {
      left: C,
      top: w,
      width: E,
      height: R
    } = S;
    if (b || r(), !E || !R)
      return;
    const T = is(w), A = is(c.clientWidth - (C + E)), j = is(c.clientHeight - (w + R)), N = is(C), $ = {
      rootMargin: -T + "px " + -A + "px " + -j + "px " + -N + "px",
      threshold: No(0, Er(1, h)) || 1
    };
    let H = !0;
    function G(X) {
      const te = X[0].intersectionRatio;
      if (!gb(S, n.getBoundingClientRect()))
        return p();
      if (te !== h) {
        if (!H)
          return p();
        te ? p(!1, te) : u = setTimeout(() => {
          p(!1, 1e-7);
        }, 1e3);
      }
      H = !1;
    }
    try {
      i = new IntersectionObserver(G, {
        ...$,
        // Handle <iframe>s
        root: c.ownerDocument
      });
    } catch {
      i = new IntersectionObserver(G, $);
    }
    i.observe(n);
  }
  const m = Ut(n), y = () => p(l);
  return m.addEventListener("resize", y), p(!0), () => {
    m.removeEventListener("resize", y), d();
  };
}
function ZO(n, r, l, i) {
  i === void 0 && (i = {});
  const {
    ancestorScroll: u = !0,
    ancestorResize: c = !0,
    elementResize: d = typeof ResizeObserver == "function",
    layoutShift: p = typeof IntersectionObserver == "function",
    animationFrame: m = !1
  } = i, y = Rg(n), b = u || c ? [...y ? ya(y) : [], ...r ? ya(r) : []] : [];
  b.forEach((T) => {
    u && T.addEventListener("scroll", l), c && T.addEventListener("resize", l);
  });
  const h = y && p ? XO(y, l, c) : null;
  let S = -1, C = null;
  d && (C = new ResizeObserver((T) => {
    let [A] = T;
    A && A.target === y && C && r && (C.unobserve(r), cancelAnimationFrame(S), S = requestAnimationFrame(() => {
      var j;
      (j = C) == null || j.observe(r);
    })), l();
  }), y && !m && C.observe(y), r && C.observe(r));
  let w, E = m ? tl(n) : null;
  m && R();
  function R() {
    const T = tl(n);
    E && !gb(E, T) && l(), E = T, w = requestAnimationFrame(R);
  }
  return l(), () => {
    var T;
    b.forEach((A) => {
      u && A.removeEventListener("scroll", l), c && A.removeEventListener("resize", l);
    }), h == null || h(), (T = C) == null || T.disconnect(), C = null, m && cancelAnimationFrame(w);
  };
}
const QO = RO, JO = TO, WO = EO, eD = DO, tD = wO, g0 = CO, nD = OO, oD = (n, r, l) => {
  const i = /* @__PURE__ */ new Map(), u = l ?? {}, c = {
    ...KO,
    ...u.platform,
    _c: i
  };
  return bO(n, r, {
    ...u,
    platform: c
  });
};
var rD = typeof document < "u", lD = function() {
}, bs = rD ? g.useLayoutEffect : lD;
function Os(n, r) {
  if (n === r)
    return !0;
  if (typeof n != typeof r)
    return !1;
  if (typeof n == "function" && n.toString() === r.toString())
    return !0;
  let l, i, u;
  if (n && r && typeof n == "object") {
    if (Array.isArray(n)) {
      if (l = n.length, l !== r.length) return !1;
      for (i = l; i-- !== 0; )
        if (!Os(n[i], r[i]))
          return !1;
      return !0;
    }
    if (u = Object.keys(n), l = u.length, l !== Object.keys(r).length)
      return !1;
    for (i = l; i-- !== 0; )
      if (!{}.hasOwnProperty.call(r, u[i]))
        return !1;
    for (i = l; i-- !== 0; ) {
      const c = u[i];
      if (!(c === "_owner" && n.$$typeof) && !Os(n[c], r[c]))
        return !1;
    }
    return !0;
  }
  return n !== n && r !== r;
}
function mb(n) {
  return typeof window > "u" ? 1 : (n.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function m0(n, r) {
  const l = mb(n);
  return Math.round(r * l) / l;
}
function Kd(n) {
  const r = g.useRef(n);
  return bs(() => {
    r.current = n;
  }), r;
}
function iD(n) {
  n === void 0 && (n = {});
  const {
    placement: r = "bottom",
    strategy: l = "absolute",
    middleware: i = [],
    platform: u,
    elements: {
      reference: c,
      floating: d
    } = {},
    transform: p = !0,
    whileElementsMounted: m,
    open: y
  } = n, [b, h] = g.useState({
    x: 0,
    y: 0,
    strategy: l,
    placement: r,
    middlewareData: {},
    isPositioned: !1
  }), [S, C] = g.useState(i);
  Os(S, i) || C(i);
  const [w, E] = g.useState(null), [R, T] = g.useState(null), A = g.useCallback((Z) => {
    Z !== $.current && ($.current = Z, E(Z));
  }, []), j = g.useCallback((Z) => {
    Z !== H.current && (H.current = Z, T(Z));
  }, []), N = c || w, z = d || R, $ = g.useRef(null), H = g.useRef(null), G = g.useRef(b), X = m != null, te = Kd(m), ie = Kd(u), ae = Kd(y), W = g.useCallback(() => {
    if (!$.current || !H.current)
      return;
    const Z = {
      placement: r,
      strategy: l,
      middleware: S
    };
    ie.current && (Z.platform = ie.current), oD($.current, H.current, Z).then((ue) => {
      const ee = {
        ...ue,
        // The floating element's position may be recomputed while it's closed
        // but still mounted (such as when transitioning out). To ensure
        // `isPositioned` will be `false` initially on the next open, avoid
        // setting it to `true` when `open === false` (must be specified).
        isPositioned: ae.current !== !1
      };
      se.current && !Os(G.current, ee) && (G.current = ee, Ot.flushSync(() => {
        h(ee);
      }));
    });
  }, [S, r, l, ie, ae]);
  bs(() => {
    y === !1 && G.current.isPositioned && (G.current.isPositioned = !1, h((Z) => ({
      ...Z,
      isPositioned: !1
    })));
  }, [y]);
  const se = g.useRef(!1);
  bs(() => (se.current = !0, () => {
    se.current = !1;
  }), []), bs(() => {
    if (N && ($.current = N), z && (H.current = z), N && z) {
      if (te.current)
        return te.current(N, z, W);
      W();
    }
  }, [N, z, W, te, X]);
  const de = g.useMemo(() => ({
    reference: $,
    floating: H,
    setReference: A,
    setFloating: j
  }), [A, j]), F = g.useMemo(() => ({
    reference: N,
    floating: z
  }), [N, z]), Q = g.useMemo(() => {
    const Z = {
      position: l,
      left: 0,
      top: 0
    };
    if (!F.floating)
      return Z;
    const ue = m0(F.floating, b.x), ee = m0(F.floating, b.y);
    return p ? {
      ...Z,
      transform: "translate(" + ue + "px, " + ee + "px)",
      ...mb(F.floating) >= 1.5 && {
        willChange: "transform"
      }
    } : {
      position: l,
      left: ue,
      top: ee
    };
  }, [l, p, F.floating, b.x, b.y]);
  return g.useMemo(() => ({
    ...b,
    update: W,
    refs: de,
    elements: F,
    floatingStyles: Q
  }), [b, W, de, F, Q]);
}
const aD = (n) => {
  function r(l) {
    return {}.hasOwnProperty.call(l, "current");
  }
  return {
    name: "arrow",
    options: n,
    fn(l) {
      const {
        element: i,
        padding: u
      } = typeof n == "function" ? n(l) : n;
      return i && r(i) ? i.current != null ? g0({
        element: i.current,
        padding: u
      }).fn(l) : {} : i ? g0({
        element: i,
        padding: u
      }).fn(l) : {};
    }
  };
}, uD = (n, r) => {
  const l = QO(n);
  return {
    name: l.name,
    fn: l.fn,
    options: [n, r]
  };
}, sD = (n, r) => {
  const l = JO(n);
  return {
    name: l.name,
    fn: l.fn,
    options: [n, r]
  };
}, cD = (n, r) => ({
  fn: nD(n).fn,
  options: [n, r]
}), fD = (n, r) => {
  const l = WO(n);
  return {
    name: l.name,
    fn: l.fn,
    options: [n, r]
  };
}, dD = (n, r) => {
  const l = eD(n);
  return {
    name: l.name,
    fn: l.fn,
    options: [n, r]
  };
}, pD = (n, r) => {
  const l = tD(n);
  return {
    name: l.name,
    fn: l.fn,
    options: [n, r]
  };
}, gD = (n, r) => {
  const l = aD(n);
  return {
    name: l.name,
    fn: l.fn,
    options: [n, r]
  };
};
var mD = Object.defineProperty, Tg = (n, r) => mD(n, "name", { value: r, configurable: !0 });
function jp(n, r) {
  if (typeof n == "function")
    return n(r);
  n != null && (n.current = r);
}
Tg(jp, "setRef");
function vb(...n) {
  return (r) => {
    let l = !1;
    const i = n.map((u) => {
      const c = jp(u, r);
      return !l && typeof c == "function" && (l = !0), c;
    });
    if (l)
      return () => {
        for (let u = 0; u < i.length; u++) {
          const c = i[u];
          typeof c == "function" ? c() : jp(n[u], null);
        }
      };
  };
}
Tg(vb, "composeRefs");
function Is(...n) {
  return g.useCallback(vb(...n), n);
}
Tg(Is, "useComposedRefs");
var vD = Object.defineProperty, mn = (n, r) => vD(n, "name", { value: r, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function hD(n, r) {
  const l = g.createContext(r);
  l.displayName = n + "Context";
  const i = /* @__PURE__ */ mn((c) => {
    const { children: d, ...p } = c, m = g.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ x.jsx(l.Provider, { value: m, children: d });
  }, "Provider");
  i.displayName = n + "Provider";
  function u(c, d = {}) {
    const { optional: p = !1 } = d, m = g.useContext(l);
    if (m) return m;
    if (r !== void 0) return r;
    if (!p)
      throw new Error(`\`${c}\` must be used within \`${n}\``);
  }
  return mn(u, "useContext"), [i, u];
}
mn(hD, "createContext");
// @__NO_SIDE_EFFECTS__
function hb(n, r = []) {
  let l = [];
  function i(c, d) {
    const p = g.createContext(d);
    p.displayName = c + "Context";
    const m = l.length;
    l = [...l, d];
    const y = /* @__PURE__ */ mn((h) => {
      var T;
      const { scope: S, children: C, ...w } = h, E = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[m]) || p, R = g.useMemo(() => w, Object.values(w));
      return /* @__PURE__ */ x.jsx(E.Provider, { value: R, children: C });
    }, "Provider");
    y.displayName = c + "Provider";
    function b(h, S, C = {}) {
      var T;
      const { optional: w = !1 } = C, E = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[m]) || p, R = g.useContext(E);
      if (R) return R;
      if (d !== void 0) return d;
      if (!w)
        throw new Error(`\`${h}\` must be used within \`${c}\``);
    }
    return mn(b, "useContext"), [y, b];
  }
  mn(i, "createContext");
  const u = /* @__PURE__ */ mn(() => {
    const c = l.map((d) => g.createContext(d));
    return /* @__PURE__ */ mn(function(p) {
      const m = (p == null ? void 0 : p[n]) || c;
      return g.useMemo(
        () => ({ [`__scope${n}`]: { ...p, [n]: m } }),
        [p, m]
      );
    }, "useScope");
  }, "createScope");
  return u.scopeName = n, [i, yb(u, ...r)];
}
mn(hb, "createContextScope");
function yb(...n) {
  const r = n[0];
  if (n.length === 1) return r;
  const l = /* @__PURE__ */ mn(() => {
    const i = n.map((u) => ({
      useScope: u(),
      scopeName: u.scopeName
    }));
    return /* @__PURE__ */ mn(function(c) {
      const d = i.reduce((p, { useScope: m, scopeName: y }) => {
        const h = m(c)[`__scope${y}`];
        return { ...p, ...h };
      }, {});
      return g.useMemo(() => ({ [`__scope${r.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return l.scopeName = r.scopeName, l;
}
mn(yb, "composeContextScopes");
var yD = Object.defineProperty, oo = (n, r) => yD(n, "name", { value: r, configurable: !0 }), v0 = ht[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function Sb(n) {
  const r = g.forwardRef((l, i) => {
    let { children: u, ...c } = l, d = null, p = !1;
    const m = [];
    u = An(u), g.Children.forEach(u, (S) => {
      var C;
      if (Eb(S)) {
        p = !0;
        const w = S;
        let E = "child" in w.props ? w.props.child : w.props.children;
        for (; xn(E) && typeof v0 == "function"; )
          E = v0(E._payload);
        d = xD(w, E), m.push((C = d == null ? void 0 : d.props) == null ? void 0 : C.children);
      } else
        m.push(S);
    }), d ? d = g.cloneElement(d, void 0, m) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && g.Children.count(u) === 1 && g.isValidElement(u) && (d = u)
    );
    const y = d ? Cb(d) : void 0, b = Is(i, y);
    if (!d) {
      if (u || u === 0)
        throw new Error(
          p ? CD(n) : bD(n)
        );
      return u;
    }
    const h = bb(c, d.props ?? {});
    return d.type !== g.Fragment && (h.ref = i ? b : y), g.cloneElement(d, h);
  });
  return r.displayName = `${n}.Slot`, r;
}
oo(Sb, "createSlot");
var xb = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function SD(n) {
  const r = /* @__PURE__ */ oo((l) => "child" in l ? l.children(l.child) : l.children, "Slottable");
  return r.displayName = `${n}.Slottable`, r.__radixId = xb, r;
}
oo(SD, "createSlottable");
var xD = /* @__PURE__ */ oo((n, r) => "child" in n.props ? g.isValidElement(r) ? g.cloneElement(r, void 0, n.props.children(r.props.children)) : null : g.isValidElement(r) ? r : null, "getSlottableElementFromSlottable");
function bb(n, r) {
  const l = { ...r };
  for (const i in r) {
    const u = n[i], c = r[i];
    /^on[A-Z]/.test(i) ? u && c ? l[i] = (...p) => {
      const m = c(...p);
      return u(...p), m;
    } : u && (l[i] = u) : i === "style" ? l[i] = { ...u, ...c } : i === "className" ? l[i] = [u, c].filter(Boolean).join(" ") : i === "aria-describedby" && (l[i] = wb(c, u));
  }
  return { ...n, ...l };
}
oo(bb, "mergeProps");
function Cb(n) {
  var i, u;
  let r = (i = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : i.get, l = r && "isReactWarning" in r && r.isReactWarning;
  return l ? n.ref : (r = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, l = r && "isReactWarning" in r && r.isReactWarning, l ? n.props.ref : n.props.ref || n.ref);
}
oo(Cb, "getElementRef");
function Eb(n) {
  return g.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === xb;
}
oo(Eb, "isSlottable");
function wb(...n) {
  const r = /* @__PURE__ */ new Set();
  for (const l of n)
    if (typeof l == "string")
      for (const i of String(l).trim().split(/\s+/))
        i && r.add(i);
  return r.size > 0 ? Array.from(r).join(" ") : void 0;
}
oo(wb, "concatAriaDescribedby");
var bD = /* @__PURE__ */ oo((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), CD = /* @__PURE__ */ oo((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), ED = Object.defineProperty, wD = (n, r) => ED(n, "name", { value: r, configurable: !0 }), _D = [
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
], _b = _D.reduce((n, r) => {
  const l = /* @__PURE__ */ Sb(`Primitive.${r}`), i = g.forwardRef((u, c) => {
    const { asChild: d, ...p } = u, m = d ? l : r;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ x.jsx(m, { ...p, ref: c });
  });
  return i.displayName = `Primitive.${r}`, { ...n, [r]: i };
}, {});
function RD(n, r) {
  n && Ot.flushSync(() => n.dispatchEvent(r));
}
wD(RD, "dispatchDiscreteCustomEvent");
var TD = Object.defineProperty, OD = (n, r) => TD(n, "name", { value: r, configurable: !0 });
function Rb(n) {
  const [r, l] = g.useState(void 0);
  return We(() => {
    if (n) {
      l({ width: n.offsetWidth, height: n.offsetHeight });
      let i = 0;
      const u = new ResizeObserver((c) => {
        if (!Array.isArray(c) || !c.length)
          return;
        const d = c[0];
        window.cancelAnimationFrame(i), i = window.requestAnimationFrame(() => {
          let p, m;
          if ("borderBoxSize" in d) {
            const y = d.borderBoxSize, b = Array.isArray(y) ? y[0] : y;
            p = b.inlineSize, m = b.blockSize;
          } else
            p = n.offsetWidth, m = n.offsetHeight;
          l({ width: p, height: m });
        });
      });
      return u.observe(n, { box: "border-box" }), () => {
        window.cancelAnimationFrame(i), u.unobserve(n);
      };
    } else
      l(void 0);
  }, [n]), r;
}
OD(Rb, "useSize");
var DD = Object.defineProperty, br = (n, r) => DD(n, "name", { value: r, configurable: !0 }), h0 = {
  Partial: "partial"
}, y0 = {
  Optimized: "optimized",
  Always: "always"
}, Tb = "Popper", [Ob, Bs] = /* @__PURE__ */ hb(Tb), [AD, Db] = Ob(Tb), Ab = /* @__PURE__ */ br((n) => {
  const { __scopePopper: r, children: l } = n, [i, u] = g.useState(null), [c, d] = g.useState(void 0);
  return /* @__PURE__ */ x.jsx(
    AD,
    {
      scope: r,
      anchor: i,
      onAnchorChange: u,
      placementState: c,
      setPlacementState: d,
      children: l
    }
  );
}, "Popper"), MD = "PopperAnchor", Mb = /* @__PURE__ */ g.forwardRef(
  /* @__PURE__ */ br(function(r, l) {
    const { __scopePopper: i, virtualRef: u, ...c } = r, d = Db(MD, i), p = g.useRef(null), m = d.onAnchorChange, y = g.useCallback(
      (E) => {
        p.current = E, E && m(E);
      },
      [m]
    ), b = Is(l, y), h = g.useRef(null);
    g.useEffect(() => {
      if (!u)
        return;
      const E = h.current;
      h.current = u.current, E !== h.current && m(h.current);
    });
    const S = d.placementState && Gs(d.placementState), C = S == null ? void 0 : S[0], w = S == null ? void 0 : S[1];
    return u ? null : /* @__PURE__ */ x.jsx(
      _b.div,
      {
        "data-radix-popper-side": C,
        "data-radix-popper-align": w,
        ...c,
        ref: b
      }
    );
  }, "PopperAnchor")
), Nb = "PopperContent", [ND, Sz] = Ob(Nb), jb = /* @__PURE__ */ g.forwardRef(
  /* @__PURE__ */ br(function(r, l) {
    var he, ne, re, ce, ye, Ee, Oe;
    const {
      __scopePopper: i,
      side: u = "bottom",
      sideOffset: c = 0,
      align: d = "center",
      alignOffset: p = 0,
      arrowPadding: m = 0,
      avoidCollisions: y = !0,
      collisionBoundary: b = [],
      collisionPadding: h = 0,
      sticky: S = h0.Partial,
      hideWhenDetached: C = !1,
      updatePositionStrategy: w = y0.Optimized,
      onPlaced: E,
      ...R
    } = r, T = Db(Nb, i), [A, j] = g.useState(null), N = Is(l, j), [z, $] = g.useState(null), H = Rb(z), G = (H == null ? void 0 : H.width) ?? 0, X = (H == null ? void 0 : H.height) ?? 0, te = u + (d !== "center" ? "-" + d : ""), ie = typeof h == "number" ? h : { top: 0, right: 0, bottom: 0, left: 0, ...h }, ae = Array.isArray(b) ? b : [b], W = ae.length > 0, se = {
      padding: ie,
      boundary: ae.filter(zb),
      // with `strategy: 'fixed'`, this is the only way to get it to respect boundaries
      altBoundary: W
    }, { refs: de, floatingStyles: F, placement: Q, isPositioned: Z, middlewareData: ue } = iD({
      // default to `fixed` strategy so users don't have to pick and we also avoid focus scroll issues
      strategy: "fixed",
      placement: te,
      whileElementsMounted: /* @__PURE__ */ br((...et) => ZO(...et, {
        animationFrame: w === y0.Always
      }), "whileElementsMounted"),
      elements: {
        reference: T.anchor
      },
      middleware: [
        uD({ mainAxis: c + X, alignmentAxis: p }),
        y && sD({
          mainAxis: !0,
          crossAxis: !1,
          // Spread rather than passing `limiter: undefined`, which
          // `exactOptionalPropertyTypes` rejects for Floating UI's optional option.
          ...S === h0.Partial ? { limiter: cD() } : {},
          ...se
        }),
        y && fD({ ...se }),
        dD({
          ...se,
          apply: /* @__PURE__ */ br(({ elements: et, rects: ze, availableWidth: Pe, availableHeight: tn }) => {
            const { width: Or, height: jn } = ze.reference, fo = et.floating.style;
            fo.setProperty("--radix-popper-available-width", `${Pe}px`), fo.setProperty("--radix-popper-available-height", `${tn}px`), fo.setProperty("--radix-popper-anchor-width", `${Or}px`), fo.setProperty("--radix-popper-anchor-height", `${jn}px`);
          }, "apply")
        }),
        z && gD({ element: z, padding: m }),
        jD({ arrowWidth: G, arrowHeight: X }),
        C && // `hide` detects whether the anchor (reference) is clipped, so when
        // no explicit `collisionBoundary` is set we omit `boundary` entirely
        // and fall back to Floating UI's default clipping ancestors (e.g. a
        // scrollable menu). This lets an occluded submenu hide once its anchor
        // scrolls out of view (#3237). The collision/size middlewares
        // deliberately keep the viewport-based default to avoid clamping
        // content rendered inside transformed or overflow-clipping portal
        // containers. The key is omitted rather than set to `undefined`
        // because `exactOptionalPropertyTypes` rejects the explicit value.
        pD(
          W ? { strategy: "referenceHidden", ...se } : {
            strategy: "referenceHidden",
            padding: se.padding,
            altBoundary: se.altBoundary
          }
        )
      ]
    }), ee = T.setPlacementState;
    We(() => (ee(Q), () => {
      ee(void 0);
    }), [Q, ee]);
    const [xe, J] = Gs(Q), pe = Sn(E);
    We(() => {
      Z && (pe == null || pe());
    }, [Z, pe]);
    const D = (he = ue.arrow) == null ? void 0 : he.x, q = (ne = ue.arrow) == null ? void 0 : ne.y, k = ((re = ue.arrow) == null ? void 0 : re.centerOffset) !== 0, [oe, ve] = g.useState();
    return We(() => {
      A && ve(window.getComputedStyle(A).zIndex);
    }, [A]), /* @__PURE__ */ x.jsx(
      "div",
      {
        ref: de.setFloating,
        "data-radix-popper-content-wrapper": "",
        style: {
          ...F,
          transform: Z ? F.transform : "translate(0, -200%)",
          // keep off the page when measuring
          minWidth: "max-content",
          zIndex: oe,
          "--radix-popper-transform-origin": [
            (ce = ue.transformOrigin) == null ? void 0 : ce.x,
            (ye = ue.transformOrigin) == null ? void 0 : ye.y
          ].join(" "),
          // hide the content if using the hide middleware and should be hidden
          // set visibility to hidden and disable pointer events so the UI behaves
          // as if the PopperContent isn't there at all
          ...((Ee = ue.hide) == null ? void 0 : Ee.referenceHidden) && {
            visibility: "hidden",
            pointerEvents: "none"
          }
        },
        dir: r.dir,
        children: /* @__PURE__ */ x.jsx(
          ND,
          {
            scope: i,
            placedSide: xe,
            placedAlign: J,
            onArrowChange: $,
            arrowX: D,
            arrowY: q,
            shouldHideArrow: k,
            children: /* @__PURE__ */ x.jsx(
              _b.div,
              {
                "data-side": xe,
                "data-align": J,
                ...R,
                ref: N,
                style: {
                  ...R.style,
                  // if the PopperContent hasn't been placed yet (not all
                  // measurements done) we prevent animations so that users'
                  // animations don't kick in too early from the wrong sides.
                  animation: Z ? (Oe = R.style) == null ? void 0 : Oe.animation : "none"
                }
              }
            )
          }
        )
      }
    );
  }, "PopperContent")
);
function zb(n) {
  return n !== null;
}
br(zb, "isNotNull");
var jD = /* @__PURE__ */ br((n) => ({
  name: "transformOrigin",
  options: n,
  fn(r) {
    var R, T, A;
    const { placement: l, rects: i, middlewareData: u } = r, d = ((R = u.arrow) == null ? void 0 : R.centerOffset) !== 0, p = d ? 0 : n.arrowWidth, m = d ? 0 : n.arrowHeight, [y, b] = Gs(l), h = { start: "0%", center: "50%", end: "100%" }[b], S = (((T = u.arrow) == null ? void 0 : T.x) ?? 0) + p / 2, C = (((A = u.arrow) == null ? void 0 : A.y) ?? 0) + m / 2;
    let w = "", E = "";
    return y === "bottom" ? (w = d ? h : `${S}px`, E = `${-m}px`) : y === "top" ? (w = d ? h : `${S}px`, E = `${i.floating.height + m}px`) : y === "right" ? (w = `${-m}px`, E = d ? h : `${C}px`) : y === "left" && (w = `${i.floating.width + m}px`, E = d ? h : `${C}px`), { data: { x: w, y: E } };
  }
}), "transformOrigin");
function Gs(n) {
  const [r, l = "center"] = n.split("-");
  return [r, l];
}
br(Gs, "getSideAndAlignFromPlacement");
var zD = Object.defineProperty, Og = (n, r) => zD(n, "name", { value: r, configurable: !0 });
function zp(n, r) {
  if (typeof n == "function")
    return n(r);
  n != null && (n.current = r);
}
Og(zp, "setRef");
function $b(...n) {
  return (r) => {
    let l = !1;
    const i = n.map((u) => {
      const c = zp(u, r);
      return !l && typeof c == "function" && (l = !0), c;
    });
    if (l)
      return () => {
        for (let u = 0; u < i.length; u++) {
          const c = i[u];
          typeof c == "function" ? c() : zp(n[u], null);
        }
      };
  };
}
Og($b, "composeRefs");
function Pb(...n) {
  return g.useCallback($b(...n), n);
}
Og(Pb, "useComposedRefs");
var $D = Object.defineProperty, ro = (n, r) => $D(n, "name", { value: r, configurable: !0 }), S0 = ht[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function Lb(n) {
  const r = g.forwardRef((l, i) => {
    let { children: u, ...c } = l, d = null, p = !1;
    const m = [];
    u = An(u), g.Children.forEach(u, (S) => {
      var C;
      if (Ib(S)) {
        p = !0;
        const w = S;
        let E = "child" in w.props ? w.props.child : w.props.children;
        for (; xn(E) && typeof S0 == "function"; )
          E = S0(E._payload);
        d = LD(w, E), m.push((C = d == null ? void 0 : d.props) == null ? void 0 : C.children);
      } else
        m.push(S);
    }), d ? d = g.cloneElement(d, void 0, m) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && g.Children.count(u) === 1 && g.isValidElement(u) && (d = u)
    );
    const y = d ? Ub(d) : void 0, b = Pb(i, y);
    if (!d) {
      if (u || u === 0)
        throw new Error(
          p ? HD(n) : VD(n)
        );
      return u;
    }
    const h = Hb(c, d.props ?? {});
    return d.type !== g.Fragment && (h.ref = i ? b : y), g.cloneElement(d, h);
  });
  return r.displayName = `${n}.Slot`, r;
}
ro(Lb, "createSlot");
var Vb = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function PD(n) {
  const r = /* @__PURE__ */ ro((l) => "child" in l ? l.children(l.child) : l.children, "Slottable");
  return r.displayName = `${n}.Slottable`, r.__radixId = Vb, r;
}
ro(PD, "createSlottable");
var LD = /* @__PURE__ */ ro((n, r) => "child" in n.props ? g.isValidElement(r) ? g.cloneElement(r, void 0, n.props.children(r.props.children)) : null : g.isValidElement(r) ? r : null, "getSlottableElementFromSlottable");
function Hb(n, r) {
  const l = { ...r };
  for (const i in r) {
    const u = n[i], c = r[i];
    /^on[A-Z]/.test(i) ? u && c ? l[i] = (...p) => {
      const m = c(...p);
      return u(...p), m;
    } : u && (l[i] = u) : i === "style" ? l[i] = { ...u, ...c } : i === "className" ? l[i] = [u, c].filter(Boolean).join(" ") : i === "aria-describedby" && (l[i] = Bb(c, u));
  }
  return { ...n, ...l };
}
ro(Hb, "mergeProps");
function Ub(n) {
  var i, u;
  let r = (i = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : i.get, l = r && "isReactWarning" in r && r.isReactWarning;
  return l ? n.ref : (r = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, l = r && "isReactWarning" in r && r.isReactWarning, l ? n.props.ref : n.props.ref || n.ref);
}
ro(Ub, "getElementRef");
function Ib(n) {
  return g.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === Vb;
}
ro(Ib, "isSlottable");
function Bb(...n) {
  const r = /* @__PURE__ */ new Set();
  for (const l of n)
    if (typeof l == "string")
      for (const i of String(l).trim().split(/\s+/))
        i && r.add(i);
  return r.size > 0 ? Array.from(r).join(" ") : void 0;
}
ro(Bb, "concatAriaDescribedby");
var VD = /* @__PURE__ */ ro((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), HD = /* @__PURE__ */ ro((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), UD = Object.defineProperty, ID = (n, r) => UD(n, "name", { value: r, configurable: !0 }), BD = [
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
], GD = BD.reduce((n, r) => {
  const l = /* @__PURE__ */ Lb(`Primitive.${r}`), i = g.forwardRef((u, c) => {
    const { asChild: d, ...p } = u, m = d ? l : r;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ x.jsx(m, { ...p, ref: c });
  });
  return i.displayName = `Primitive.${r}`, { ...n, [r]: i };
}, {});
function FD(n, r) {
  n && Ot.flushSync(() => n.dispatchEvent(r));
}
ID(FD, "dispatchDiscreteCustomEvent");
var qD = Object.defineProperty, YD = (n, r) => qD(n, "name", { value: r, configurable: !0 }), Dg = /* @__PURE__ */ g.forwardRef(
  /* @__PURE__ */ YD(function(r, l) {
    var m;
    const { container: i, ...u } = r, [c, d] = g.useState(!1);
    We(() => d(!0), []);
    const p = i || c && ((m = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : m.body);
    return p ? Ot.createPortal(/* @__PURE__ */ x.jsx(GD.div, { ...u, ref: l }), p) : null;
  }, "Portal")
), kD = Object.defineProperty, Vo = (n, r) => kD(n, "name", { value: r, configurable: !0 });
function Gb(n, r) {
  return g.useReducer((l, i) => r[l][i] ?? l, n);
}
Vo(Gb, "useStateMachine");
var vi = /* @__PURE__ */ Vo((n) => {
  const { present: r, children: l } = n, i = Fb(r), u = typeof l == "function" ? l({ present: i.isPresent }) : g.Children.only(l), c = qb(i.ref, Yb(u));
  return typeof l == "function" || i.isPresent ? g.cloneElement(u, { ref: c }) : null;
}, "Presence");
function Fb(n) {
  const [r, l] = g.useState(), i = g.useRef(null), u = g.useRef(n), c = g.useRef("none"), d = g.useRef(void 0), p = n ? "mounted" : "unmounted", [m, y] = Gb(p, {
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
  return g.useEffect(() => {
    m === "mounted" ? (c.current = d.current ?? ti(i.current), d.current = void 0) : c.current = "none";
  }, [m]), We(() => {
    const b = i.current, h = u.current;
    if (h !== n) {
      const C = c.current, w = ti(b);
      n ? (d.current = w, y("MOUNT")) : w === "none" || (b == null ? void 0 : b.display) === "none" ? y("UNMOUNT") : y(h && C !== w ? "ANIMATION_OUT" : "UNMOUNT"), u.current = n;
    }
  }, [n, y]), We(() => {
    if (r) {
      let b;
      const h = r.ownerDocument.defaultView ?? window, S = /* @__PURE__ */ Vo((w) => {
        const R = ti(i.current).includes(CSS.escape(w.animationName));
        if (w.target === r && R && (y("ANIMATION_END"), !u.current)) {
          const T = r.style.animationFillMode;
          r.style.animationFillMode = "forwards", b = h.setTimeout(() => {
            r.style.animationFillMode === "forwards" && (r.style.animationFillMode = T);
          });
        }
      }, "handleAnimationEnd"), C = /* @__PURE__ */ Vo((w) => {
        w.target === r && (c.current = ti(i.current));
      }, "handleAnimationStart");
      return r.addEventListener("animationstart", C), r.addEventListener("animationcancel", S), r.addEventListener("animationend", S), () => {
        h.clearTimeout(b), r.removeEventListener("animationstart", C), r.removeEventListener("animationcancel", S), r.removeEventListener("animationend", S);
      };
    } else
      y("ANIMATION_END");
  }, [r, y]), {
    isPresent: ["mounted", "unmountSuspended"].includes(m),
    ref: g.useCallback((b) => {
      if (b) {
        const h = getComputedStyle(b);
        i.current = h, d.current = ti(h);
      } else
        i.current = null;
      l(b);
    }, [])
  };
}
Vo(Fb, "usePresence");
function $p(n, r) {
  if (typeof n == "function")
    return n(r);
  n != null && (n.current = r);
}
Vo($p, "setRef");
function qb(...n) {
  const r = g.useRef(n);
  return r.current = n, g.useCallback((l) => {
    const i = r.current;
    let u = !1;
    const c = i.map((d) => {
      const p = $p(d, l);
      return !u && typeof p == "function" && (u = !0), p;
    });
    if (u)
      return () => {
        for (let d = 0; d < c.length; d++) {
          const p = c[d];
          typeof p == "function" ? p() : $p(i[d], null);
        }
      };
  }, []);
}
Vo(qb, "useStableComposedRefs");
function ti(n) {
  return (n == null ? void 0 : n.animationName) || "none";
}
Vo(ti, "getAnimationName");
function Yb(n) {
  var i, u;
  let r = (i = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : i.get, l = r && "isReactWarning" in r && r.isReactWarning;
  return l ? n.ref : (r = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, l = r && "isReactWarning" in r && r.isReactWarning, l ? n.props.ref : n.props.ref || n.ref);
}
Vo(Yb, "getElementRef");
var KD = Object.defineProperty, lo = (n, r) => KD(n, "name", { value: r, configurable: !0 }), x0 = ht[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function Ag(n) {
  const r = g.forwardRef((l, i) => {
    let { children: u, ...c } = l, d = null, p = !1;
    const m = [];
    u = An(u), g.Children.forEach(u, (S) => {
      var C;
      if (Zb(S)) {
        p = !0;
        const w = S;
        let E = "child" in w.props ? w.props.child : w.props.children;
        for (; xn(E) && typeof x0 == "function"; )
          E = x0(E._payload);
        d = ZD(w, E), m.push((C = d == null ? void 0 : d.props) == null ? void 0 : C.children);
      } else
        m.push(S);
    }), d ? d = g.cloneElement(d, void 0, m) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && g.Children.count(u) === 1 && g.isValidElement(u) && (d = u)
    );
    const y = d ? Xb(d) : void 0, b = pi(i, y);
    if (!d) {
      if (u || u === 0)
        throw new Error(
          p ? JD(n) : QD(n)
        );
      return u;
    }
    const h = Kb(c, d.props ?? {});
    return d.type !== g.Fragment && (h.ref = i ? b : y), g.cloneElement(d, h);
  });
  return r.displayName = `${n}.Slot`, r;
}
lo(Ag, "createSlot");
var kb = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function XD(n) {
  const r = /* @__PURE__ */ lo((l) => "child" in l ? l.children(l.child) : l.children, "Slottable");
  return r.displayName = `${n}.Slottable`, r.__radixId = kb, r;
}
lo(XD, "createSlottable");
var ZD = /* @__PURE__ */ lo((n, r) => "child" in n.props ? g.isValidElement(r) ? g.cloneElement(r, void 0, n.props.children(r.props.children)) : null : g.isValidElement(r) ? r : null, "getSlottableElementFromSlottable");
function Kb(n, r) {
  const l = { ...r };
  for (const i in r) {
    const u = n[i], c = r[i];
    /^on[A-Z]/.test(i) ? u && c ? l[i] = (...p) => {
      const m = c(...p);
      return u(...p), m;
    } : u && (l[i] = u) : i === "style" ? l[i] = { ...u, ...c } : i === "className" ? l[i] = [u, c].filter(Boolean).join(" ") : i === "aria-describedby" && (l[i] = Qb(c, u));
  }
  return { ...n, ...l };
}
lo(Kb, "mergeProps");
function Xb(n) {
  var i, u;
  let r = (i = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : i.get, l = r && "isReactWarning" in r && r.isReactWarning;
  return l ? n.ref : (r = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, l = r && "isReactWarning" in r && r.isReactWarning, l ? n.props.ref : n.props.ref || n.ref);
}
lo(Xb, "getElementRef");
function Zb(n) {
  return g.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === kb;
}
lo(Zb, "isSlottable");
function Qb(...n) {
  const r = /* @__PURE__ */ new Set();
  for (const l of n)
    if (typeof l == "string")
      for (const i of String(l).trim().split(/\s+/))
        i && r.add(i);
  return r.size > 0 ? Array.from(r).join(" ") : void 0;
}
lo(Qb, "concatAriaDescribedby");
var QD = /* @__PURE__ */ lo((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), JD = /* @__PURE__ */ lo((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), WD = Object.defineProperty, eA = (n, r) => WD(n, "name", { value: r, configurable: !0 }), tA = [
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
], nA = tA.reduce((n, r) => {
  const l = /* @__PURE__ */ Ag(`Primitive.${r}`), i = g.forwardRef((u, c) => {
    const { asChild: d, ...p } = u, m = d ? l : r;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ x.jsx(m, { ...p, ref: c });
  });
  return i.displayName = `Primitive.${r}`, { ...n, [r]: i };
}, {});
function Jb(n, r) {
  n && Ot.flushSync(() => n.dispatchEvent(r));
}
eA(Jb, "dispatchDiscreteCustomEvent");
var oA = Object.defineProperty, Mg = (n, r) => oA(n, "name", { value: r, configurable: !0 });
function Pp(n, r) {
  if (typeof n == "function")
    return n(r);
  n != null && (n.current = r);
}
Mg(Pp, "setRef");
function Wb(...n) {
  return (r) => {
    let l = !1;
    const i = n.map((u) => {
      const c = Pp(u, r);
      return !l && typeof c == "function" && (l = !0), c;
    });
    if (l)
      return () => {
        for (let u = 0; u < i.length; u++) {
          const c = i[u];
          typeof c == "function" ? c() : Pp(n[u], null);
        }
      };
  };
}
Mg(Wb, "composeRefs");
function Ng(...n) {
  return g.useCallback(Wb(...n), n);
}
Mg(Ng, "useComposedRefs");
var rA = Object.defineProperty, vn = (n, r) => rA(n, "name", { value: r, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function lA(n, r) {
  const l = g.createContext(r);
  l.displayName = n + "Context";
  const i = /* @__PURE__ */ vn((c) => {
    const { children: d, ...p } = c, m = g.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ x.jsx(l.Provider, { value: m, children: d });
  }, "Provider");
  i.displayName = n + "Provider";
  function u(c, d = {}) {
    const { optional: p = !1 } = d, m = g.useContext(l);
    if (m) return m;
    if (r !== void 0) return r;
    if (!p)
      throw new Error(`\`${c}\` must be used within \`${n}\``);
  }
  return vn(u, "useContext"), [i, u];
}
vn(lA, "createContext");
// @__NO_SIDE_EFFECTS__
function eC(n, r = []) {
  let l = [];
  function i(c, d) {
    const p = g.createContext(d);
    p.displayName = c + "Context";
    const m = l.length;
    l = [...l, d];
    const y = /* @__PURE__ */ vn((h) => {
      var T;
      const { scope: S, children: C, ...w } = h, E = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[m]) || p, R = g.useMemo(() => w, Object.values(w));
      return /* @__PURE__ */ x.jsx(E.Provider, { value: R, children: C });
    }, "Provider");
    y.displayName = c + "Provider";
    function b(h, S, C = {}) {
      var T;
      const { optional: w = !1 } = C, E = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[m]) || p, R = g.useContext(E);
      if (R) return R;
      if (d !== void 0) return d;
      if (!w)
        throw new Error(`\`${h}\` must be used within \`${c}\``);
    }
    return vn(b, "useContext"), [y, b];
  }
  vn(i, "createContext");
  const u = /* @__PURE__ */ vn(() => {
    const c = l.map((d) => g.createContext(d));
    return /* @__PURE__ */ vn(function(p) {
      const m = (p == null ? void 0 : p[n]) || c;
      return g.useMemo(
        () => ({ [`__scope${n}`]: { ...p, [n]: m } }),
        [p, m]
      );
    }, "useScope");
  }, "createScope");
  return u.scopeName = n, [i, tC(u, ...r)];
}
vn(eC, "createContextScope");
function tC(...n) {
  const r = n[0];
  if (n.length === 1) return r;
  const l = /* @__PURE__ */ vn(() => {
    const i = n.map((u) => ({
      useScope: u(),
      scopeName: u.scopeName
    }));
    return /* @__PURE__ */ vn(function(c) {
      const d = i.reduce((p, { useScope: m, scopeName: y }) => {
        const h = m(c)[`__scope${y}`];
        return { ...p, ...h };
      }, {});
      return g.useMemo(() => ({ [`__scope${r.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return l.scopeName = r.scopeName, l;
}
vn(tC, "composeContextScopes");
var iA = Object.defineProperty, io = (n, r) => iA(n, "name", { value: r, configurable: !0 }), b0 = ht[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function nC(n) {
  const r = g.forwardRef((l, i) => {
    let { children: u, ...c } = l, d = null, p = !1;
    const m = [];
    u = An(u), g.Children.forEach(u, (S) => {
      var C;
      if (iC(S)) {
        p = !0;
        const w = S;
        let E = "child" in w.props ? w.props.child : w.props.children;
        for (; xn(E) && typeof b0 == "function"; )
          E = b0(E._payload);
        d = uA(w, E), m.push((C = d == null ? void 0 : d.props) == null ? void 0 : C.children);
      } else
        m.push(S);
    }), d ? d = g.cloneElement(d, void 0, m) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && g.Children.count(u) === 1 && g.isValidElement(u) && (d = u)
    );
    const y = d ? lC(d) : void 0, b = Ng(i, y);
    if (!d) {
      if (u || u === 0)
        throw new Error(
          p ? cA(n) : sA(n)
        );
      return u;
    }
    const h = rC(c, d.props ?? {});
    return d.type !== g.Fragment && (h.ref = i ? b : y), g.cloneElement(d, h);
  });
  return r.displayName = `${n}.Slot`, r;
}
io(nC, "createSlot");
var oC = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function aA(n) {
  const r = /* @__PURE__ */ io((l) => "child" in l ? l.children(l.child) : l.children, "Slottable");
  return r.displayName = `${n}.Slottable`, r.__radixId = oC, r;
}
io(aA, "createSlottable");
var uA = /* @__PURE__ */ io((n, r) => "child" in n.props ? g.isValidElement(r) ? g.cloneElement(r, void 0, n.props.children(r.props.children)) : null : g.isValidElement(r) ? r : null, "getSlottableElementFromSlottable");
function rC(n, r) {
  const l = { ...r };
  for (const i in r) {
    const u = n[i], c = r[i];
    /^on[A-Z]/.test(i) ? u && c ? l[i] = (...p) => {
      const m = c(...p);
      return u(...p), m;
    } : u && (l[i] = u) : i === "style" ? l[i] = { ...u, ...c } : i === "className" ? l[i] = [u, c].filter(Boolean).join(" ") : i === "aria-describedby" && (l[i] = aC(c, u));
  }
  return { ...n, ...l };
}
io(rC, "mergeProps");
function lC(n) {
  var i, u;
  let r = (i = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : i.get, l = r && "isReactWarning" in r && r.isReactWarning;
  return l ? n.ref : (r = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, l = r && "isReactWarning" in r && r.isReactWarning, l ? n.props.ref : n.props.ref || n.ref);
}
io(lC, "getElementRef");
function iC(n) {
  return g.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === oC;
}
io(iC, "isSlottable");
function aC(...n) {
  const r = /* @__PURE__ */ new Set();
  for (const l of n)
    if (typeof l == "string")
      for (const i of String(l).trim().split(/\s+/))
        i && r.add(i);
  return r.size > 0 ? Array.from(r).join(" ") : void 0;
}
io(aC, "concatAriaDescribedby");
var sA = /* @__PURE__ */ io((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), cA = /* @__PURE__ */ io((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), fA = Object.defineProperty, dA = (n, r) => fA(n, "name", { value: r, configurable: !0 }), pA = [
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
], uC = pA.reduce((n, r) => {
  const l = /* @__PURE__ */ nC(`Primitive.${r}`), i = g.forwardRef((u, c) => {
    const { asChild: d, ...p } = u, m = d ? l : r;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ x.jsx(m, { ...p, ref: c });
  });
  return i.displayName = `Primitive.${r}`, { ...n, [r]: i };
}, {});
function gA(n, r) {
  n && Ot.flushSync(() => n.dispatchEvent(r));
}
dA(gA, "dispatchDiscreteCustomEvent");
var mA = Object.defineProperty, jg = (n, r) => mA(n, "name", { value: r, configurable: !0 }), Xd = !1;
function sC() {
  const [n, r] = g.useState(Xd);
  return g.useEffect(() => {
    Xd || (Xd = !0, r(!0));
  }, []), n;
}
jg(sC, "useIsHydrated");
var cC = ht[" useSyncExternalStore ".trim().toString()];
function fC() {
  return () => {
  };
}
jg(fC, "subscribe");
function dC() {
  return cC(
    fC,
    () => !0,
    () => !1
  );
}
jg(dC, "useIsHydratedModern");
var vA = typeof cC == "function" ? dC : sC, hA = Object.defineProperty, ll = (n, r) => hA(n, "name", { value: r, configurable: !0 }), Zd = "rovingFocusGroup.onEntryFocus", yA = { bubbles: !1, cancelable: !0 }, Fs = "RovingFocusGroup", [Lp, pC, SA] = /* @__PURE__ */ zs(Fs), [xA, gC] = /* @__PURE__ */ eC(
  Fs,
  [SA]
), C0 = {
  Vertical: "vertical",
  Horizontal: "horizontal"
}, bA = {
  RTL: "rtl"
}, [CA, EA] = xA(Fs), wA = /* @__PURE__ */ g.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ll(function(r, l) {
    return /* @__PURE__ */ x.jsx(Lp.Provider, { scope: r.__scopeRovingFocusGroup, children: /* @__PURE__ */ x.jsx(Lp.Slot, { scope: r.__scopeRovingFocusGroup, children: /* @__PURE__ */ x.jsx(_A, { ...r, ref: l }) }) });
  }, "RovingFocusGroup")
), _A = /* @__PURE__ */ g.forwardRef(/* @__PURE__ */ ll(function(r, l) {
  const {
    __scopeRovingFocusGroup: i,
    orientation: u,
    loop: c = !1,
    dir: d,
    currentTabStopId: p,
    defaultCurrentTabStopId: m,
    onCurrentTabStopIdChange: y,
    onEntryFocus: b,
    preventScrollOnEntryFocus: h = !1,
    ...S
  } = r, C = g.useRef(null), w = Ng(l, C), E = $s(d), [R, T] = ui({
    prop: p,
    defaultProp: m ?? null,
    onChange: y,
    caller: Fs
  }), [A, j] = g.useState(!1), N = Sn(b), z = pC(i), $ = g.useRef(!1), [H, G] = g.useState(0);
  return g.useEffect(() => {
    const X = C.current;
    if (X)
      return X.addEventListener(Zd, N), () => X.removeEventListener(Zd, N);
  }, [N]), /* @__PURE__ */ x.jsx(
    CA,
    {
      scope: i,
      orientation: u,
      dir: E,
      loop: c,
      currentTabStopId: R,
      onItemFocus: g.useCallback(
        (X) => T(X),
        [T]
      ),
      onItemShiftTab: g.useCallback(() => j(!0), []),
      onFocusableItemAdd: g.useCallback(
        () => G((X) => X + 1),
        []
      ),
      onFocusableItemRemove: g.useCallback(
        () => G((X) => X - 1),
        []
      ),
      children: /* @__PURE__ */ x.jsx(
        uC.div,
        {
          tabIndex: A || H === 0 ? -1 : 0,
          "data-orientation": u,
          ...S,
          ref: w,
          style: { outline: "none", ...r.style },
          onMouseDown: _e(r.onMouseDown, () => {
            $.current = !0;
          }),
          onFocus: _e(r.onFocus, (X) => {
            const te = !$.current;
            if (X.target === X.currentTarget && te && !A) {
              const ie = new CustomEvent(Zd, yA);
              if (X.currentTarget.dispatchEvent(ie), !ie.defaultPrevented) {
                const ae = z().filter((Q) => Q.focusable), W = ae.find((Q) => Q.active), se = ae.find((Q) => Q.id === R), F = [W, se, ...ae].filter(
                  Boolean
                ).map((Q) => Q.ref.current);
                zg(F, h);
              }
            }
            $.current = !1;
          }),
          onBlur: _e(r.onBlur, () => j(!1))
        }
      )
    }
  );
}, "RovingFocusGroupImpl")), RA = "RovingFocusGroupItem", TA = /* @__PURE__ */ g.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ ll(function(r, l) {
    const {
      __scopeRovingFocusGroup: i,
      focusable: u = !0,
      active: c = !1,
      tabStopId: d,
      children: p,
      ...m
    } = r, y = Po(), b = d || y, h = EA(RA, i), S = h.currentTabStopId === b, C = pC(i), { onFocusableItemAdd: w, onFocusableItemRemove: E, currentTabStopId: R } = h, T = vA();
    return We(() => {
      if (!(!T || !u))
        return w(), () => E();
    }, [T, u, w, E]), g.useEffect(() => {
      if (!(T || !u))
        return w(), () => E();
    }, [T, u, w, E]), /* @__PURE__ */ x.jsx(
      Lp.ItemSlot,
      {
        scope: i,
        id: b,
        focusable: u,
        active: c,
        children: /* @__PURE__ */ x.jsx(
          uC.span,
          {
            tabIndex: S ? 0 : -1,
            "data-orientation": h.orientation,
            ...m,
            ref: l,
            onMouseDown: _e(r.onMouseDown, (A) => {
              u ? h.onItemFocus(b) : A.preventDefault();
            }),
            onFocus: _e(r.onFocus, () => h.onItemFocus(b)),
            onKeyDown: _e(r.onKeyDown, (A) => {
              if (A.key === "Tab" && A.shiftKey) {
                h.onItemShiftTab();
                return;
              }
              if (A.target !== A.currentTarget) return;
              const j = vC(A, h.orientation, h.dir);
              if (j !== void 0) {
                if (A.metaKey || A.ctrlKey || A.altKey || A.shiftKey) return;
                A.preventDefault();
                let z = C().filter(($) => $.focusable).map(($) => $.ref.current);
                if (j === "last") z.reverse();
                else if (j === "prev" || j === "next") {
                  j === "prev" && z.reverse();
                  const $ = z.indexOf(A.currentTarget);
                  z = h.loop ? hC(z, $ + 1) : z.slice($ + 1);
                }
                setTimeout(() => zg(z));
              }
            }),
            children: typeof p == "function" ? p({ isCurrentTabStop: S, hasTabStop: R != null }) : p
          }
        )
      }
    );
  }, "RovingFocusGroupItem")
), OA = {
  ArrowLeft: "prev",
  ArrowUp: "prev",
  ArrowRight: "next",
  ArrowDown: "next",
  PageUp: "first",
  Home: "first",
  PageDown: "last",
  End: "last"
};
function mC(n, r) {
  return r !== bA.RTL ? n : n === "ArrowLeft" ? "ArrowRight" : n === "ArrowRight" ? "ArrowLeft" : n;
}
ll(mC, "getDirectionAwareKey");
function vC(n, r, l) {
  const i = mC(n.key, l);
  if (!(r === C0.Vertical && ["ArrowLeft", "ArrowRight"].includes(i)) && !(r === C0.Horizontal && ["ArrowUp", "ArrowDown"].includes(i)))
    return OA[i];
}
ll(vC, "getFocusIntent");
function zg(n, r = !1) {
  const l = document.activeElement;
  for (const i of n)
    if (i === l || (i.focus({ preventScroll: r }), document.activeElement !== l)) return;
}
ll(zg, "focusFirst");
function hC(n, r) {
  return n.map((l, i) => n[(r + i) % n.length]);
}
ll(hC, "wrapArray");
var DA = Object.defineProperty, Uo = (n, r) => DA(n, "name", { value: r, configurable: !0 }), da = /* @__PURE__ */ new WeakMap(), as = /* @__PURE__ */ new WeakMap(), Qd = 0, Jd = /* @__PURE__ */ new Map(), AA = /* @__PURE__ */ new Set([
  //
  "link",
  "meta",
  "noscript",
  "script",
  "style",
  "template"
]), MA = "[aria-live], [data-radix-aria-hidden-exclude]", Vp = "radix-aria-hidden-exclude-mount", Hp = "radix-aria-hidden-exclude-unmount";
function NA(n) {
  n.dispatchEvent(new Event(Vp, { bubbles: !0, composed: !0 }));
}
Uo(NA, "notifyExcludedElementMounted");
function jA(n) {
  n.dispatchEvent(
    new Event(Hp, { bubbles: !0, composed: !0 })
  );
}
Uo(jA, "notifyExcludedElementUnmounting");
function $g(n) {
  return n && (n.host || $g(n.parentNode));
}
Uo($g, "unwrapHost");
function yC(n, r) {
  const l = /* @__PURE__ */ new Set();
  for (const i of r)
    if (n.contains(i))
      l.add(i);
    else {
      const u = $g(i);
      u && n.contains(u) && l.add(u);
    }
  return l;
}
Uo(yC, "correctTargets");
function Pg(n, r, l, i) {
  const u = yC(r, n), c = Jd.get(l) ?? /* @__PURE__ */ new WeakMap();
  Jd.set(l, c);
  const d = /* @__PURE__ */ new Set(), p = /* @__PURE__ */ new WeakSet(), m = new Set(u);
  for (const z of r.querySelectorAll(MA))
    m.add(z);
  let y = /* @__PURE__ */ new Set(), b = /* @__PURE__ */ new Set(), h = !1;
  return S(r, m), Qd++, r.addEventListener(Vp, T), r.addEventListener(Hp, A), () => {
    h = !0, r.removeEventListener(Vp, T), r.removeEventListener(Hp, A);
    for (const z of d)
      w(z);
    Qd--, Qd || (da = /* @__PURE__ */ new WeakMap(), as = /* @__PURE__ */ new WeakMap(), Jd.clear());
  };
  function S(z, $) {
    y = /* @__PURE__ */ new Set(), b = new Set(m);
    for (const H of $)
      j(H);
    N(z), y.clear(), b.clear();
  }
  function C(z) {
    const $ = z.getAttribute(i), H = i === "inert" ? $ !== null : $ !== null && $ !== "false", G = (da.get(z) || 0) + 1, X = (c.get(z) || 0) + 1;
    da.set(z, G), c.set(z, X), d.add(z), G === 1 && H && as.set(z, !0), X === 1 && z.setAttribute(l, "true"), H || z.setAttribute(i, "true");
  }
  function w(z) {
    const $ = da.get(z) - 1, H = c.get(z) - 1;
    da.set(z, $), c.set(z, H), d.delete(z), $ || (as.has(z) || z.removeAttribute(i), as.delete(z)), H || z.removeAttribute(l);
  }
  function E(z) {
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
    let H = null, G = !1, X = $;
    for (; X && X !== r; ) {
      if (d.has(X)) {
        H = X;
        break;
      }
      p.has(X) && (G = !0), X = X.parentElement;
    }
    H ? (m.add($), w(H), S(H, [$])) : G && m.add($);
  }
  function A(z) {
    const $ = z.target;
    if (!m.has($))
      return;
    const H = [];
    let G = $.parentElement;
    for (; G && G !== r; )
      H.push(G), G = G.parentElement;
    queueMicrotask(() => {
      if (h || $.isConnected)
        return;
      m.delete($);
      let X = null;
      for (const te of H)
        if (te.isConnected) {
          if (E(te) || R(te))
            break;
          p.has(te) && (X = te);
        }
      if (X) {
        for (const te of d)
          X.contains(te) && w(te);
        C(X);
      }
    });
  }
  function j(z) {
    !z || y.has(z) || (y.add(z), j(z.parentNode));
  }
  function N(z) {
    if (!(!z || b.has(z))) {
      p.add(z);
      for (const $ of z.children)
        if (!AA.has($.localName))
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
Uo(Pg, "applyAttributeToOthers");
function Ea(n, r, l = "data-aria-hidden") {
  return Pg(n, r, l, "aria-hidden");
}
Uo(Ea, "hideOthers");
function SC(n, r, l = "data-inert-ed") {
  return Pg(n, r, l, "inert");
}
Uo(SC, "inertOthers");
function xC() {
  return typeof HTMLElement < "u" && HTMLElement.prototype.hasOwnProperty("inert");
}
Uo(xC, "supportsInert");
function zA(n, r, l = "data-suppressed") {
  return (xC() ? SC : Ea)(n, r, l);
}
Uo(zA, "suppressOthers");
var Yn = function() {
  return Yn = Object.assign || function(r) {
    for (var l, i = 1, u = arguments.length; i < u; i++) {
      l = arguments[i];
      for (var c in l) Object.prototype.hasOwnProperty.call(l, c) && (r[c] = l[c]);
    }
    return r;
  }, Yn.apply(this, arguments);
};
function bC(n, r) {
  var l = {};
  for (var i in n) Object.prototype.hasOwnProperty.call(n, i) && r.indexOf(i) < 0 && (l[i] = n[i]);
  if (n != null && typeof Object.getOwnPropertySymbols == "function")
    for (var u = 0, i = Object.getOwnPropertySymbols(n); u < i.length; u++)
      r.indexOf(i[u]) < 0 && Object.prototype.propertyIsEnumerable.call(n, i[u]) && (l[i[u]] = n[i[u]]);
  return l;
}
function $A(n, r, l) {
  if (l || arguments.length === 2) for (var i = 0, u = r.length, c; i < u; i++)
    (c || !(i in r)) && (c || (c = Array.prototype.slice.call(r, 0, i)), c[i] = r[i]);
  return n.concat(c || Array.prototype.slice.call(r));
}
var Cs = "right-scroll-bar-position", Es = "width-before-scroll-bar", PA = "with-scroll-bars-hidden", LA = "--removed-body-scroll-bar-size";
function Wd(n, r) {
  return typeof n == "function" ? n(r) : n && (n.current = r), n;
}
function VA(n, r) {
  var l = g.useState(function() {
    return {
      // value
      value: n,
      // last callback
      callback: r,
      // "memoized" public interface
      facade: {
        get current() {
          return l.value;
        },
        set current(i) {
          var u = l.value;
          u !== i && (l.value = i, l.callback(i, u));
        }
      }
    };
  })[0];
  return l.callback = r, l.facade;
}
var HA = typeof window < "u" ? g.useLayoutEffect : g.useEffect, E0 = /* @__PURE__ */ new WeakMap();
function UA(n, r) {
  var l = VA(null, function(i) {
    return n.forEach(function(u) {
      return Wd(u, i);
    });
  });
  return HA(function() {
    var i = E0.get(l);
    if (i) {
      var u = new Set(i), c = new Set(n), d = l.current;
      u.forEach(function(p) {
        c.has(p) || Wd(p, null);
      }), c.forEach(function(p) {
        u.has(p) || Wd(p, d);
      });
    }
    E0.set(l, n);
  }, [n]), l;
}
function IA(n) {
  return n;
}
function BA(n, r) {
  r === void 0 && (r = IA);
  var l = [], i = !1, u = {
    read: function() {
      if (i)
        throw new Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
      return l.length ? l[l.length - 1] : n;
    },
    useMedium: function(c) {
      var d = r(c, i);
      return l.push(d), function() {
        l = l.filter(function(p) {
          return p !== d;
        });
      };
    },
    assignSyncMedium: function(c) {
      for (i = !0; l.length; ) {
        var d = l;
        l = [], d.forEach(c);
      }
      l = {
        push: function(p) {
          return c(p);
        },
        filter: function() {
          return l;
        }
      };
    },
    assignMedium: function(c) {
      i = !0;
      var d = [];
      if (l.length) {
        var p = l;
        l = [], p.forEach(c), d = l;
      }
      var m = function() {
        var b = d;
        d = [], b.forEach(c);
      }, y = function() {
        return Promise.resolve().then(m);
      };
      y(), l = {
        push: function(b) {
          d.push(b), y();
        },
        filter: function(b) {
          return d = d.filter(b), l;
        }
      };
    }
  };
  return u;
}
function GA(n) {
  n === void 0 && (n = {});
  var r = BA(null);
  return r.options = Yn({ async: !0, ssr: !1 }, n), r;
}
var CC = function(n) {
  var r = n.sideCar, l = bC(n, ["sideCar"]);
  if (!r)
    throw new Error("Sidecar: please provide `sideCar` property to import the right car");
  var i = r.read();
  if (!i)
    throw new Error("Sidecar medium not found");
  return g.createElement(i, Yn({}, l));
};
CC.isSideCarExport = !0;
function FA(n, r) {
  return n.useMedium(r), CC;
}
var EC = GA(), ep = function() {
}, qs = g.forwardRef(function(n, r) {
  var l = g.useRef(null), i = g.useState({
    onScrollCapture: ep,
    onWheelCapture: ep,
    onTouchMoveCapture: ep
  }), u = i[0], c = i[1], d = n.forwardProps, p = n.children, m = n.className, y = n.removeScrollBar, b = n.enabled, h = n.shards, S = n.sideCar, C = n.noRelative, w = n.noIsolation, E = n.inert, R = n.allowPinchZoom, T = n.as, A = T === void 0 ? "div" : T, j = n.gapMode, N = bC(n, ["forwardProps", "children", "className", "removeScrollBar", "enabled", "shards", "sideCar", "noRelative", "noIsolation", "inert", "allowPinchZoom", "as", "gapMode"]), z = S, $ = UA([l, r]), H = Yn(Yn({}, N), u);
  return g.createElement(
    g.Fragment,
    null,
    b && g.createElement(z, { sideCar: EC, removeScrollBar: y, shards: h, noRelative: C, noIsolation: w, inert: E, setCallbacks: c, allowPinchZoom: !!R, lockRef: l, gapMode: j }),
    d ? g.cloneElement(g.Children.only(p), Yn(Yn({}, H), { ref: $ })) : g.createElement(A, Yn({}, H, { className: m, ref: $ }), p)
  );
});
qs.defaultProps = {
  enabled: !0,
  removeScrollBar: !0,
  inert: !1
};
qs.classNames = {
  fullWidth: Es,
  zeroRight: Cs
};
var qA = function() {
  if (typeof __webpack_nonce__ < "u")
    return __webpack_nonce__;
};
function YA() {
  if (!document)
    return null;
  var n = document.createElement("style");
  n.type = "text/css";
  var r = qA();
  return r && n.setAttribute("nonce", r), n;
}
function kA(n, r) {
  n.styleSheet ? n.styleSheet.cssText = r : n.appendChild(document.createTextNode(r));
}
function KA(n) {
  var r = document.head || document.getElementsByTagName("head")[0];
  r.appendChild(n);
}
var XA = function() {
  var n = 0, r = null;
  return {
    add: function(l) {
      n == 0 && (r = YA()) && (kA(r, l), KA(r)), n++;
    },
    remove: function() {
      n--, !n && r && (r.parentNode && r.parentNode.removeChild(r), r = null);
    }
  };
}, ZA = function() {
  var n = XA();
  return function(r, l) {
    g.useEffect(function() {
      return n.add(r), function() {
        n.remove();
      };
    }, [r && l]);
  };
}, wC = function() {
  var n = ZA(), r = function(l) {
    var i = l.styles, u = l.dynamic;
    return n(i, u), null;
  };
  return r;
}, QA = {
  left: 0,
  top: 0,
  right: 0,
  gap: 0
}, tp = function(n) {
  return parseInt(n || "", 10) || 0;
}, JA = function(n) {
  var r = window.getComputedStyle(document.body), l = r[n === "padding" ? "paddingLeft" : "marginLeft"], i = r[n === "padding" ? "paddingTop" : "marginTop"], u = r[n === "padding" ? "paddingRight" : "marginRight"];
  return [tp(l), tp(i), tp(u)];
}, WA = function(n) {
  if (n === void 0 && (n = "margin"), typeof window > "u")
    return QA;
  var r = JA(n), l = document.documentElement.clientWidth, i = window.innerWidth;
  return {
    left: r[0],
    top: r[1],
    right: r[2],
    gap: Math.max(0, i - l + r[2] - r[0])
  };
}, e2 = wC(), oi = "data-scroll-locked", t2 = function(n, r, l, i) {
  var u = n.left, c = n.top, d = n.right, p = n.gap;
  return l === void 0 && (l = "margin"), `
  .`.concat(PA, ` {
   overflow: hidden `).concat(i, `;
   padding-right: `).concat(p, "px ").concat(i, `;
  }
  body[`).concat(oi, `] {
    overflow: hidden `).concat(i, `;
    overscroll-behavior: contain;
    `).concat([
    r && "position: relative ".concat(i, ";"),
    l === "margin" && `
    padding-left: `.concat(u, `px;
    padding-top: `).concat(c, `px;
    padding-right: `).concat(d, `px;
    margin-left:0;
    margin-top:0;
    margin-right: `).concat(p, "px ").concat(i, `;
    `),
    l === "padding" && "padding-right: ".concat(p, "px ").concat(i, ";")
  ].filter(Boolean).join(""), `
  }
  
  .`).concat(Cs, ` {
    right: `).concat(p, "px ").concat(i, `;
  }
  
  .`).concat(Es, ` {
    margin-right: `).concat(p, "px ").concat(i, `;
  }
  
  .`).concat(Cs, " .").concat(Cs, ` {
    right: 0 `).concat(i, `;
  }
  
  .`).concat(Es, " .").concat(Es, ` {
    margin-right: 0 `).concat(i, `;
  }
  
  body[`).concat(oi, `] {
    `).concat(LA, ": ").concat(p, `px;
  }
`);
}, w0 = function() {
  var n = parseInt(document.body.getAttribute(oi) || "0", 10);
  return isFinite(n) ? n : 0;
}, n2 = function() {
  g.useEffect(function() {
    return document.body.setAttribute(oi, (w0() + 1).toString()), function() {
      var n = w0() - 1;
      n <= 0 ? document.body.removeAttribute(oi) : document.body.setAttribute(oi, n.toString());
    };
  }, []);
}, o2 = function(n) {
  var r = n.noRelative, l = n.noImportant, i = n.gapMode, u = i === void 0 ? "margin" : i;
  n2();
  var c = g.useMemo(function() {
    return WA(u);
  }, [u]);
  return g.createElement(e2, { styles: t2(c, !r, u, l ? "" : "!important") });
}, Up = !1;
if (typeof window < "u")
  try {
    var us = Object.defineProperty({}, "passive", {
      get: function() {
        return Up = !0, !0;
      }
    });
    window.addEventListener("test", us, us), window.removeEventListener("test", us, us);
  } catch {
    Up = !1;
  }
var Jl = Up ? { passive: !1 } : !1, r2 = function(n) {
  return n.tagName === "TEXTAREA";
}, _C = function(n, r) {
  if (!(n instanceof Element))
    return !1;
  var l = window.getComputedStyle(n);
  return (
    // not-not-scrollable
    l[r] !== "hidden" && // contains scroll inside self
    !(l.overflowY === l.overflowX && !r2(n) && l[r] === "visible")
  );
}, l2 = function(n) {
  return _C(n, "overflowY");
}, i2 = function(n) {
  return _C(n, "overflowX");
}, _0 = function(n, r) {
  var l = r.ownerDocument, i = r;
  do {
    typeof ShadowRoot < "u" && i instanceof ShadowRoot && (i = i.host);
    var u = RC(n, i);
    if (u) {
      var c = TC(n, i), d = c[1], p = c[2];
      if (d > p)
        return !0;
    }
    i = i.parentNode;
  } while (i && i !== l.body);
  return !1;
}, a2 = function(n) {
  var r = n.scrollTop, l = n.scrollHeight, i = n.clientHeight;
  return [
    r,
    l,
    i
  ];
}, u2 = function(n) {
  var r = n.scrollLeft, l = n.scrollWidth, i = n.clientWidth;
  return [
    r,
    l,
    i
  ];
}, RC = function(n, r) {
  return n === "v" ? l2(r) : i2(r);
}, TC = function(n, r) {
  return n === "v" ? a2(r) : u2(r);
}, s2 = function(n, r) {
  return n === "h" && r === "rtl" ? -1 : 1;
}, c2 = function(n, r, l, i, u) {
  var c = s2(n, window.getComputedStyle(r).direction), d = c * i, p = l.target, m = r.contains(p), y = !1, b = d > 0, h = 0, S = 0;
  do {
    if (!p)
      break;
    var C = TC(n, p), w = C[0], E = C[1], R = C[2], T = E - R - c * w;
    (w || T) && RC(n, p) && (h += T, S += w);
    var A = p.parentNode;
    p = A && A.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? A.host : A;
  } while (
    // portaled content
    !m && p !== document.body || // self content
    m && (r.contains(p) || r === p)
  );
  return (b && Math.abs(h) < 1 || !b && Math.abs(S) < 1) && (y = !0), y;
}, ss = function(n) {
  return "changedTouches" in n ? [n.changedTouches[0].clientX, n.changedTouches[0].clientY] : [0, 0];
}, R0 = function(n) {
  return [n.deltaX, n.deltaY];
}, T0 = function(n) {
  return n && "current" in n ? n.current : n;
}, f2 = function(n, r) {
  return n[0] === r[0] && n[1] === r[1];
}, d2 = function(n) {
  return `
  .block-interactivity-`.concat(n, ` {pointer-events: none;}
  .allow-interactivity-`).concat(n, ` {pointer-events: all;}
`);
}, p2 = 0, Wl = [];
function g2(n) {
  var r = g.useRef([]), l = g.useRef([0, 0]), i = g.useRef(), u = g.useState(p2++)[0], c = g.useState(wC)[0], d = g.useRef(n);
  g.useEffect(function() {
    d.current = n;
  }, [n]), g.useEffect(function() {
    if (n.inert) {
      document.body.classList.add("block-interactivity-".concat(u));
      var E = $A([n.lockRef.current], (n.shards || []).map(T0), !0).filter(Boolean);
      return E.forEach(function(R) {
        return R.classList.add("allow-interactivity-".concat(u));
      }), function() {
        document.body.classList.remove("block-interactivity-".concat(u)), E.forEach(function(R) {
          return R.classList.remove("allow-interactivity-".concat(u));
        });
      };
    }
  }, [n.inert, n.lockRef.current, n.shards]);
  var p = g.useCallback(function(E, R) {
    if ("touches" in E && E.touches.length === 2 || E.type === "wheel" && E.ctrlKey)
      return !d.current.allowPinchZoom;
    var T = ss(E), A = l.current, j = "deltaX" in E ? E.deltaX : A[0] - T[0], N = "deltaY" in E ? E.deltaY : A[1] - T[1], z, $ = E.target, H = Math.abs(j) > Math.abs(N) ? "h" : "v";
    if ("touches" in E && H === "h" && $.type === "range")
      return !1;
    var G = window.getSelection(), X = G && G.anchorNode, te = X ? X === $ || X.contains($) : !1;
    if (te)
      return !1;
    var ie = _0(H, $);
    if (!ie)
      return !0;
    if (ie ? z = H : (z = H === "v" ? "h" : "v", ie = _0(H, $)), !ie)
      return !1;
    if (!i.current && "changedTouches" in E && (j || N) && (i.current = z), !z)
      return !0;
    var ae = i.current || z;
    return c2(ae, R, E, ae === "h" ? j : N);
  }, []), m = g.useCallback(function(E) {
    var R = E;
    if (!(!Wl.length || Wl[Wl.length - 1] !== c)) {
      var T = "deltaY" in R ? R0(R) : ss(R), A = r.current.filter(function(z) {
        return z.name === R.type && (z.target === R.target || R.target === z.shadowParent) && f2(z.delta, T);
      })[0];
      if (A && A.should) {
        R.cancelable && R.preventDefault();
        return;
      }
      if (!A) {
        var j = (d.current.shards || []).map(T0).filter(Boolean).filter(function(z) {
          return z.contains(R.target);
        }), N = j.length > 0 ? p(R, j[0]) : !d.current.noIsolation;
        N && R.cancelable && R.preventDefault();
      }
    }
  }, []), y = g.useCallback(function(E, R, T, A) {
    var j = { name: E, delta: R, target: T, should: A, shadowParent: m2(T) };
    r.current.push(j), setTimeout(function() {
      r.current = r.current.filter(function(N) {
        return N !== j;
      });
    }, 1);
  }, []), b = g.useCallback(function(E) {
    l.current = ss(E), i.current = void 0;
  }, []), h = g.useCallback(function(E) {
    y(E.type, R0(E), E.target, p(E, n.lockRef.current));
  }, []), S = g.useCallback(function(E) {
    y(E.type, ss(E), E.target, p(E, n.lockRef.current));
  }, []);
  g.useEffect(function() {
    return Wl.push(c), n.setCallbacks({
      onScrollCapture: h,
      onWheelCapture: h,
      onTouchMoveCapture: S
    }), document.addEventListener("wheel", m, Jl), document.addEventListener("touchmove", m, Jl), document.addEventListener("touchstart", b, Jl), function() {
      Wl = Wl.filter(function(E) {
        return E !== c;
      }), document.removeEventListener("wheel", m, Jl), document.removeEventListener("touchmove", m, Jl), document.removeEventListener("touchstart", b, Jl);
    };
  }, []);
  var C = n.removeScrollBar, w = n.inert;
  return g.createElement(
    g.Fragment,
    null,
    w ? g.createElement(c, { styles: d2(u) }) : null,
    C ? g.createElement(o2, { noRelative: n.noRelative, gapMode: n.gapMode }) : null
  );
}
function m2(n) {
  for (var r = null; n !== null; )
    n instanceof ShadowRoot && (r = n.host, n = n.host), n = n.parentNode;
  return r;
}
const v2 = FA(EC, g2);
var wa = g.forwardRef(function(n, r) {
  return g.createElement(qs, Yn({}, n, { ref: r, sideCar: v2 }));
});
wa.classNames = qs.classNames;
var h2 = Object.defineProperty, Ke = (n, r) => h2(n, "name", { value: r, configurable: !0 }), y2 = ["Enter", " "], S2 = ["ArrowDown", "PageUp", "Home"], OC = ["ArrowUp", "PageDown", "End"], x2 = [...S2, ...OC], Ys = "Menu", [Ip, b2, C2] = /* @__PURE__ */ zs(Ys), [il, DC] = /* @__PURE__ */ Ax(Ys, [
  C2,
  Bs,
  gC
]), Lg = Bs(), AC = gC(), [E2, _a] = il(Ys), [w2, Vg] = il(Ys), _2 = /* @__PURE__ */ Ke((n) => {
  const { __scopeMenu: r, open: l = !1, children: i, dir: u, onOpenChange: c, modal: d = !0 } = n, p = Lg(r), [m, y] = g.useState(null), b = g.useRef(!1), h = Sn(c), S = $s(u);
  return g.useEffect(() => {
    const C = /* @__PURE__ */ Ke(() => {
      b.current = !0, document.addEventListener("pointerdown", w, { capture: !0, once: !0 }), document.addEventListener("pointermove", w, { capture: !0, once: !0 });
    }, "handleKeyDown"), w = /* @__PURE__ */ Ke(() => b.current = !1, "handlePointer");
    return document.addEventListener("keydown", C, { capture: !0 }), () => {
      document.removeEventListener("keydown", C, { capture: !0 }), document.removeEventListener("pointerdown", w, { capture: !0 }), document.removeEventListener("pointermove", w, { capture: !0 });
    };
  }, []), g.useEffect(() => {
    if (!l)
      return;
    const C = /* @__PURE__ */ Ke(() => h(!1), "handleBlur");
    return window.addEventListener("blur", C), () => window.removeEventListener("blur", C);
  }, [l, h]), /* @__PURE__ */ x.jsx(Ab, { ...p, children: /* @__PURE__ */ x.jsx(
    E2,
    {
      scope: r,
      open: l,
      onOpenChange: h,
      content: m,
      onContentChange: y,
      children: /* @__PURE__ */ x.jsx(
        w2,
        {
          scope: r,
          onClose: g.useCallback(() => h(!1), [h]),
          isUsingKeyboardRef: b,
          dir: S,
          modal: d,
          children: i
        }
      )
    }
  ) });
}, "Menu"), R2 = /* @__PURE__ */ g.forwardRef(
  /* @__PURE__ */ Ke(function(r, l) {
    const { __scopeMenu: i, ...u } = r, c = Lg(i);
    return /* @__PURE__ */ x.jsx(Mb, { ...c, ...u, ref: l });
  }, "MenuAnchor")
), MC = "MenuPortal", [T2, O2] = il(MC, {
  forceMount: void 0
}), D2 = /* @__PURE__ */ Ke((n) => {
  const { __scopeMenu: r, forceMount: l, children: i, container: u } = n, c = _a(MC, r);
  return /* @__PURE__ */ x.jsx(T2, { scope: r, forceMount: l, children: /* @__PURE__ */ x.jsx(vi, { present: l || c.open, children: /* @__PURE__ */ x.jsx(Dg, { asChild: !0, container: u, children: i }) }) });
}, "MenuPortal"), Cr = "MenuContent", [A2, NC] = il(Cr), M2 = /* @__PURE__ */ g.forwardRef(
  /* @__PURE__ */ Ke(function(r, l) {
    const i = O2(Cr, r.__scopeMenu), { forceMount: u = i.forceMount, ...c } = r, d = _a(Cr, r.__scopeMenu), p = Vg(Cr, r.__scopeMenu);
    return /* @__PURE__ */ x.jsx(Ip.Provider, { scope: r.__scopeMenu, children: /* @__PURE__ */ x.jsx(vi, { present: u || d.open, children: /* @__PURE__ */ x.jsx(Ip.Slot, { scope: r.__scopeMenu, children: p.modal ? /* @__PURE__ */ x.jsx(N2, { ...c, ref: l }) : /* @__PURE__ */ x.jsx(j2, { ...c, ref: l }) }) }) });
  }, "MenuContent")
), N2 = /* @__PURE__ */ g.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ke(function(r, l) {
    const i = _a(Cr, r.__scopeMenu), u = g.useRef(null), c = pi(l, u);
    return g.useEffect(() => {
      const d = u.current;
      if (d) {
        const p = d.ownerDocument;
        return Ea(/* @__PURE__ */ new Set([d]), p.body);
      }
    }, []), /* @__PURE__ */ x.jsx(
      jC,
      {
        ...r,
        ref: c,
        trapFocus: i.open,
        disableOutsidePointerEvents: i.open,
        disableOutsideScroll: !0,
        onFocusOutside: _e(
          r.onFocusOutside,
          (d) => d.preventDefault(),
          { checkForDefaultPrevented: !1 }
        ),
        onDismiss: () => i.onOpenChange(!1)
      }
    );
  }, "MenuRootContentModal")
), j2 = /* @__PURE__ */ g.forwardRef(/* @__PURE__ */ Ke(function(r, l) {
  const i = _a(Cr, r.__scopeMenu);
  return /* @__PURE__ */ x.jsx(
    jC,
    {
      ...r,
      ref: l,
      trapFocus: !1,
      disableOutsidePointerEvents: !1,
      disableOutsideScroll: !1,
      onDismiss: () => i.onOpenChange(!1)
    }
  );
}, "MenuRootContentNonModal")), z2 = /* @__PURE__ */ Ag("MenuContent.ScrollLock"), jC = /* @__PURE__ */ g.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ke(function(r, l) {
    const {
      __scopeMenu: i,
      loop: u = !1,
      trapFocus: c,
      onOpenAutoFocus: d,
      onCloseAutoFocus: p,
      disableOutsidePointerEvents: m,
      onEntryFocus: y,
      onEscapeKeyDown: b,
      onPointerDownOutside: h,
      onFocusOutside: S,
      onInteractOutside: C,
      onDismiss: w,
      disableOutsideScroll: E,
      ...R
    } = r, T = _a(Cr, i), A = Vg(Cr, i), j = Lg(i), N = AC(i), z = b2(i), [$, H] = g.useState(null), G = g.useRef(null), [X, te] = g.useState(null);
    Jx(X);
    const { nodes: ie, registry: ae } = Sg(), W = !!(c || E), se = pi(
      l,
      G,
      T.onContentChange,
      te
    ), de = g.useRef(0), F = g.useRef(""), Q = g.useRef(0), Z = g.useRef(null), ue = g.useRef("right"), ee = g.useRef(0), xe = g.useMemo(
      () => E ? [G, ...ie.map((k) => ({ current: k }))] : [],
      [G, ie, E]
    ), J = E ? wa : g.Fragment, pe = E ? {
      as: z2,
      allowPinchZoom: !0,
      shards: xe
    } : void 0, D = /* @__PURE__ */ Ke((k) => {
      var Oe, et;
      const oe = F.current + k, ve = z().filter((ze) => !ze.disabled), he = document.activeElement, ne = (Oe = ve.find((ze) => ze.ref.current === he)) == null ? void 0 : Oe.textValue, re = ve.map((ze) => ze.textValue), ce = VC(re, oe, ne), ye = (et = ve.find((ze) => ze.textValue === ce)) == null ? void 0 : et.ref.current;
      function Ee(ze) {
        F.current = ze, window.clearTimeout(de.current), ze !== "" && (de.current = window.setTimeout(() => Ee(""), 1e3));
      }
      Ke(Ee, "updateSearch"), Ee(oe), ye && setTimeout(() => ye.focus());
    }, "handleTypeaheadSearch");
    g.useEffect(() => () => window.clearTimeout(de.current), []), Ca();
    const q = g.useCallback((k) => {
      var he, ne;
      let oe = ue.current;
      return k.type === "pointerleave" && k.clientX !== ee.current && (oe = k.clientX > ee.current ? "right" : "left"), oe === ((he = Z.current) == null ? void 0 : he.side) && UC(k, (ne = Z.current) == null ? void 0 : ne.area);
    }, []);
    return /* @__PURE__ */ x.jsx(
      A2,
      {
        scope: i,
        searchRef: F,
        onItemEnter: g.useCallback(
          (k) => {
            (!T.open || q(k)) && k.preventDefault();
          },
          [T.open, q]
        ),
        onItemLeave: g.useCallback(
          (k) => {
            var oe;
            !T.open || q(k) || ((oe = G.current) == null || oe.focus(), H(null));
          },
          [T.open, q]
        ),
        onTriggerLeave: g.useCallback(
          (k) => {
            q(k) && k.preventDefault();
          },
          [q]
        ),
        pointerGraceTimerRef: Q,
        onPointerGraceIntentChange: g.useCallback((k) => {
          Z.current = k;
        }, []),
        children: /* @__PURE__ */ x.jsx(yg, { registry: W ? ae : null, children: /* @__PURE__ */ x.jsx(J, { ...pe, children: /* @__PURE__ */ x.jsx(
          hg,
          {
            asChild: !0,
            trapped: c,
            branches: ie,
            onMountAutoFocus: _e(d, (k) => {
              var oe;
              k.preventDefault(), (oe = G.current) == null || oe.focus({ preventScroll: !0 });
            }),
            onUnmountAutoFocus: p,
            children: /* @__PURE__ */ x.jsx(
              dg,
              {
                asChild: !0,
                disableOutsidePointerEvents: m,
                onEscapeKeyDown: b,
                onPointerDownOutside: h,
                onFocusOutside: S,
                onInteractOutside: C,
                onDismiss: w,
                children: /* @__PURE__ */ x.jsx(
                  wA,
                  {
                    asChild: !0,
                    ...N,
                    dir: A.dir,
                    orientation: "vertical",
                    loop: u,
                    currentTabStopId: $,
                    onCurrentTabStopIdChange: H,
                    onEntryFocus: _e(y, (k) => {
                      A.isUsingKeyboardRef.current || k.preventDefault();
                    }),
                    preventScrollOnEntryFocus: !0,
                    children: /* @__PURE__ */ x.jsx(
                      jb,
                      {
                        role: "menu",
                        "aria-orientation": "vertical",
                        "data-state": zC(T.open),
                        "data-radix-menu-content": "",
                        dir: A.dir,
                        ...j,
                        ...R,
                        ref: se,
                        style: { outline: "none", ...R.style },
                        onKeyDown: _e(R.onKeyDown, (k) => {
                          const ve = k.target.closest("[data-radix-menu-content]") === k.currentTarget, he = k.ctrlKey || k.altKey || k.metaKey, ne = k.key.length === 1;
                          ve && (k.key === "Tab" && k.preventDefault(), !he && ne && D(k.key));
                          const re = G.current;
                          if (k.target !== re || !x2.includes(k.key)) return;
                          k.preventDefault();
                          const ye = z().filter((Ee) => !Ee.disabled).map((Ee) => Ee.ref.current);
                          OC.includes(k.key) && ye.reverse(), PC(ye);
                        }),
                        onBlur: _e(r.onBlur, (k) => {
                          k.currentTarget.contains(k.target) || (window.clearTimeout(de.current), F.current = "");
                        }),
                        onPointerMove: _e(
                          r.onPointerMove,
                          Ds((k) => {
                            const oe = k.target, ve = ee.current !== k.clientX;
                            if (k.currentTarget.contains(oe) && ve) {
                              const he = k.clientX > ee.current ? "right" : "left";
                              ue.current = he, ee.current = k.clientX;
                            }
                          })
                        )
                      }
                    )
                  }
                )
              }
            )
          }
        ) }) })
      }
    );
  }, "MenuContentImpl")
), Bp = "MenuItem", O0 = "menu.itemSelect", $2 = /* @__PURE__ */ g.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ke(function(r, l) {
    const { disabled: i = !1, onSelect: u, ...c } = r, d = g.useRef(null), p = Vg(Bp, r.__scopeMenu), m = NC(Bp, r.__scopeMenu), y = pi(l, d), b = g.useRef(!1), h = /* @__PURE__ */ Ke(() => {
      const S = d.current;
      if (!i && S) {
        const C = new CustomEvent(O0, { bubbles: !0, cancelable: !0 });
        S.addEventListener(O0, (w) => u == null ? void 0 : u(w), { once: !0 }), Jb(S, C), C.defaultPrevented ? b.current = !1 : p.onClose();
      }
    }, "handleSelect");
    return /* @__PURE__ */ x.jsx(
      P2,
      {
        ...c,
        ref: y,
        disabled: i,
        onClick: _e(r.onClick, h),
        onPointerDown: (S) => {
          var C;
          (C = r.onPointerDown) == null || C.call(r, S), b.current = !0;
        },
        onPointerUp: _e(r.onPointerUp, (S) => {
          var C;
          b.current || (C = S.currentTarget) == null || C.click();
        }),
        onKeyDown: _e(r.onKeyDown, (S) => {
          i || S.target !== S.currentTarget || m.searchRef.current !== "" && S.key === " " || y2.includes(S.key) && (S.currentTarget.click(), S.preventDefault());
        })
      }
    );
  }, "MenuItem")
), P2 = /* @__PURE__ */ g.forwardRef(
  /* @__PURE__ */ Ke(function(r, l) {
    const { __scopeMenu: i, disabled: u = !1, textValue: c, ...d } = r, p = NC(Bp, i), m = AC(i), y = g.useRef(null), b = pi(l, y), [h, S] = g.useState(!1), [C, w] = g.useState("");
    return g.useEffect(() => {
      const E = y.current;
      E && w((E.textContent ?? "").trim());
    }, [d.children]), /* @__PURE__ */ x.jsx(
      Ip.ItemSlot,
      {
        scope: i,
        disabled: u,
        textValue: c ?? C,
        children: /* @__PURE__ */ x.jsx(TA, { asChild: !0, ...m, focusable: !u, children: /* @__PURE__ */ x.jsx(
          nA.div,
          {
            role: "menuitem",
            "data-highlighted": h ? "" : void 0,
            "aria-disabled": u || void 0,
            "data-disabled": u ? "" : void 0,
            ...d,
            ref: b,
            onPointerMove: _e(
              r.onPointerMove,
              Ds((E) => {
                u ? p.onItemLeave(E) : (p.onItemEnter(E), E.defaultPrevented || E.currentTarget.focus({ preventScroll: !0 }));
              })
            ),
            onPointerLeave: _e(
              r.onPointerLeave,
              Ds((E) => p.onItemLeave(E))
            ),
            onFocus: _e(r.onFocus, () => S(!0)),
            onBlur: _e(r.onBlur, () => S(!1))
          }
        ) })
      }
    );
  }, "MenuItemImpl")
), L2 = "MenuRadioGroup", [xz, bz] = il(
  L2,
  { value: void 0, onValueChange: /* @__PURE__ */ Ke(() => {
  }, "onValueChange") }
), V2 = "MenuItemIndicator", [Cz, Ez] = il(
  V2,
  { checked: !1 }
), H2 = "MenuSub", [wz, _z] = il(H2);
function zC(n) {
  return n ? "open" : "closed";
}
Ke(zC, "getOpenState");
function $C(n) {
  return n === "indeterminate";
}
Ke($C, "isIndeterminate");
function U2(n) {
  return $C(n) ? "indeterminate" : n ? "checked" : "unchecked";
}
Ke(U2, "getCheckedState");
function PC(n) {
  const r = document.activeElement;
  for (const l of n)
    if (l === r || (l.focus(), document.activeElement !== r)) return;
}
Ke(PC, "focusFirst");
function LC(n, r) {
  return n.map((l, i) => n[(r + i) % n.length]);
}
Ke(LC, "wrapArray");
function VC(n, r, l) {
  const u = r.length > 1 && Array.from(r).every((y) => y === r[0]) ? r[0] : r, c = l ? n.indexOf(l) : -1;
  let d = LC(n, Math.max(c, 0));
  u.length === 1 && (d = d.filter((y) => y !== l));
  const m = d.find(
    (y) => y.toLowerCase().startsWith(u.toLowerCase())
  );
  return m !== l ? m : void 0;
}
Ke(VC, "getNextMatch");
function HC(n, r) {
  const { x: l, y: i } = n;
  let u = !1;
  for (let c = 0, d = r.length - 1; c < r.length; d = c++) {
    const p = r[c], m = r[d], y = p.x, b = p.y, h = m.x, S = m.y;
    b > i != S > i && l < (h - y) * (i - b) / (S - b) + y && (u = !u);
  }
  return u;
}
Ke(HC, "isPointInPolygon");
function UC(n, r) {
  if (!r) return !1;
  const l = { x: n.clientX, y: n.clientY };
  return HC(l, r);
}
Ke(UC, "isPointerInGraceArea");
function Ds(n) {
  return (r) => r.pointerType === "mouse" ? n(r) : void 0;
}
Ke(Ds, "whenMouse");
var I2 = Object.defineProperty, Ra = (n, r) => I2(n, "name", { value: r, configurable: !0 }), Hg = "DropdownMenu", [B2, Rz] = /* @__PURE__ */ ox(
  Hg,
  [DC]
), Ta = DC(), [G2, IC] = B2(Hg), F2 = /* @__PURE__ */ Ra((n) => {
  const {
    __scopeDropdownMenu: r,
    children: l,
    dir: i,
    open: u,
    defaultOpen: c,
    onOpenChange: d,
    modal: p = !0
  } = n, m = Ta(r), y = g.useRef(null), [b, h] = ui({
    prop: u,
    defaultProp: c ?? !1,
    onChange: d,
    caller: Hg
  });
  return /* @__PURE__ */ x.jsx(
    G2,
    {
      scope: r,
      triggerId: Po(),
      triggerRef: y,
      contentId: Po(),
      open: b,
      onOpenChange: h,
      onOpenToggle: g.useCallback(() => h((S) => !S), [h]),
      modal: p,
      children: /* @__PURE__ */ x.jsx(_2, { ...m, open: b, onOpenChange: h, dir: i, modal: p, children: l })
    }
  );
}, "DropdownMenu"), q2 = "DropdownMenuTrigger", Y2 = /* @__PURE__ */ g.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ra(function(r, l) {
    const { __scopeDropdownMenu: i, disabled: u = !1, ...c } = r, d = IC(q2, i), p = Ta(i), m = lg(l, d.triggerRef);
    return /* @__PURE__ */ x.jsx(R2, { asChild: !0, ...p, children: /* @__PURE__ */ x.jsx(
      fT.button,
      {
        type: "button",
        id: d.triggerId,
        "aria-haspopup": "menu",
        "aria-expanded": d.open,
        "aria-controls": d.open ? d.contentId : void 0,
        "data-state": d.open ? "open" : "closed",
        "data-disabled": u ? "" : void 0,
        disabled: u,
        ...c,
        ref: m,
        onPointerDown: _e(r.onPointerDown, (y) => {
          !u && y.button === 0 && y.ctrlKey === !1 && (d.onOpenToggle(), d.open || y.preventDefault());
        }),
        onKeyDown: _e(r.onKeyDown, (y) => {
          u || (["Enter", " "].includes(y.key) && d.onOpenToggle(), y.key === "ArrowDown" && d.onOpenChange(!0), ["Enter", " ", "ArrowDown"].includes(y.key) && y.preventDefault());
        })
      }
    ) });
  }, "DropdownMenuTrigger")
), k2 = /* @__PURE__ */ Ra((n) => {
  const { __scopeDropdownMenu: r, ...l } = n, i = Ta(r);
  return /* @__PURE__ */ x.jsx(D2, { ...i, ...l });
}, "DropdownMenuPortal"), K2 = "DropdownMenuContent", X2 = /* @__PURE__ */ g.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ra(function(r, l) {
    const { __scopeDropdownMenu: i, ...u } = r, c = IC(K2, i), d = Ta(i), p = g.useRef(!1);
    return /* @__PURE__ */ x.jsx(
      M2,
      {
        id: c.contentId,
        "aria-labelledby": c.triggerId,
        ...d,
        ...u,
        ref: l,
        onCloseAutoFocus: _e(r.onCloseAutoFocus, (m) => {
          var y;
          p.current || (y = c.triggerRef.current) == null || y.focus(), p.current = !1, m.preventDefault();
        }),
        onInteractOutside: _e(r.onInteractOutside, (m) => {
          const y = m.detail.originalEvent, b = y.button === 0 && y.ctrlKey === !0, h = y.button === 2 || b;
          (!c.modal || h) && (p.current = !0);
        }),
        style: {
          ...r.style,
          "--radix-dropdown-menu-content-transform-origin": "var(--radix-popper-transform-origin)",
          "--radix-dropdown-menu-content-available-width": "var(--radix-popper-available-width)",
          "--radix-dropdown-menu-content-available-height": "var(--radix-popper-available-height)",
          "--radix-dropdown-menu-trigger-width": "var(--radix-popper-anchor-width)",
          "--radix-dropdown-menu-trigger-height": "var(--radix-popper-anchor-height)"
        }
      }
    );
  }, "DropdownMenuContent")
), Z2 = /* @__PURE__ */ g.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ra(function(r, l) {
    const { __scopeDropdownMenu: i, ...u } = r, c = Ta(i);
    return /* @__PURE__ */ x.jsx($2, { ...c, ...u, ref: l });
  }, "DropdownMenuItem")
);
function Q2(n, r) {
  const l = g.createContext(r), i = (c) => {
    const { children: d, ...p } = c, m = g.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ x.jsx(l.Provider, { value: m, children: d });
  };
  i.displayName = n + "Provider";
  function u(c) {
    const d = g.useContext(l);
    if (d) return d;
    if (r !== void 0) return r;
    throw new Error(`\`${c}\` must be used within \`${n}\``);
  }
  return [i, u];
}
function BC(n, r = []) {
  let l = [];
  function i(c, d) {
    const p = g.createContext(d), m = l.length;
    l = [...l, d];
    const y = (h) => {
      var T;
      const { scope: S, children: C, ...w } = h, E = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[m]) || p, R = g.useMemo(() => w, Object.values(w));
      return /* @__PURE__ */ x.jsx(E.Provider, { value: R, children: C });
    };
    y.displayName = c + "Provider";
    function b(h, S) {
      var E;
      const C = ((E = S == null ? void 0 : S[n]) == null ? void 0 : E[m]) || p, w = g.useContext(C);
      if (w) return w;
      if (d !== void 0) return d;
      throw new Error(`\`${h}\` must be used within \`${c}\``);
    }
    return [y, b];
  }
  const u = () => {
    const c = l.map((d) => g.createContext(d));
    return function(p) {
      const m = (p == null ? void 0 : p[n]) || c;
      return g.useMemo(
        () => ({ [`__scope${n}`]: { ...p, [n]: m } }),
        [p, m]
      );
    };
  };
  return u.scopeName = n, [i, J2(u, ...r)];
}
function J2(...n) {
  const r = n[0];
  if (n.length === 1) return r;
  const l = () => {
    const i = n.map((u) => ({
      useScope: u(),
      scopeName: u.scopeName
    }));
    return function(c) {
      const d = i.reduce((p, { useScope: m, scopeName: y }) => {
        const h = m(c)[`__scope${y}`];
        return { ...p, ...h };
      }, {});
      return g.useMemo(() => ({ [`__scope${r.scopeName}`]: d }), [d]);
    };
  };
  return l.scopeName = r.scopeName, l;
}
function D0(n, r) {
  if (typeof n == "function")
    return n(r);
  n != null && (n.current = r);
}
function GC(...n) {
  return (r) => {
    let l = !1;
    const i = n.map((u) => {
      const c = D0(u, r);
      return !l && typeof c == "function" && (l = !0), c;
    });
    if (l)
      return () => {
        for (let u = 0; u < i.length; u++) {
          const c = i[u];
          typeof c == "function" ? c() : D0(n[u], null);
        }
      };
  };
}
function Io(...n) {
  return g.useCallback(GC(...n), n);
}
function zo(n, r, { checkForDefaultPrevented: l = !0 } = {}) {
  return function(u) {
    if (n == null || n(u), l === !1 || !u.defaultPrevented)
      return r == null ? void 0 : r(u);
  };
}
var As = globalThis != null && globalThis.document ? g.useLayoutEffect : () => {
}, W2 = ht[" useId ".trim().toString()] || (() => {
}), eM = 0;
function np(n) {
  const [r, l] = g.useState(W2());
  return As(() => {
    l((i) => i ?? String(eM++));
  }, [n]), n || (r ? `radix-${r}` : "");
}
function si(n) {
  const r = g.useRef(n);
  return g.useEffect(() => {
    r.current = n;
  }), g.useMemo(() => (...l) => {
    var i;
    return (i = r.current) == null ? void 0 : i.call(r, ...l);
  }, []);
}
function tM({
  prop: n,
  defaultProp: r,
  onChange: l = () => {
  }
}) {
  const [i, u] = nM({ defaultProp: r, onChange: l }), c = n !== void 0, d = c ? n : i, p = si(l), m = g.useCallback(
    (y) => {
      if (c) {
        const h = typeof y == "function" ? y(n) : y;
        h !== n && p(h);
      } else
        u(y);
    },
    [c, n, u, p]
  );
  return [d, m];
}
function nM({
  defaultProp: n,
  onChange: r
}) {
  const l = g.useState(n), [i] = l, u = g.useRef(i), c = si(r);
  return g.useEffect(() => {
    u.current !== i && (c(i), u.current = i);
  }, [i, u, c]), l;
}
// @__NO_SIDE_EFFECTS__
function FC(n) {
  const r = /* @__PURE__ */ oM(n), l = g.forwardRef((i, u) => {
    const { children: c, ...d } = i, p = g.Children.toArray(c), m = p.find(lM);
    if (m) {
      const y = m.props.children, b = p.map((h) => h === m ? g.Children.count(y) > 1 ? g.Children.only(null) : g.isValidElement(y) ? y.props.children : null : h);
      return /* @__PURE__ */ x.jsx(r, { ...d, ref: u, children: g.isValidElement(y) ? g.cloneElement(y, void 0, b) : null });
    }
    return /* @__PURE__ */ x.jsx(r, { ...d, ref: u, children: c });
  });
  return l.displayName = `${n}.Slot`, l;
}
// @__NO_SIDE_EFFECTS__
function oM(n) {
  const r = g.forwardRef((l, i) => {
    const { children: u, ...c } = l;
    if (g.isValidElement(u)) {
      const d = aM(u), p = iM(c, u.props);
      return u.type !== g.Fragment && (p.ref = i ? GC(i, d) : d), g.cloneElement(u, p);
    }
    return g.Children.count(u) > 1 ? g.Children.only(null) : null;
  });
  return r.displayName = `${n}.SlotClone`, r;
}
var qC = Symbol("radix.slottable");
// @__NO_SIDE_EFFECTS__
function rM(n) {
  const r = ({ children: l }) => /* @__PURE__ */ x.jsx(x.Fragment, { children: l });
  return r.displayName = `${n}.Slottable`, r.__radixId = qC, r;
}
function lM(n) {
  return g.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === qC;
}
function iM(n, r) {
  const l = { ...r };
  for (const i in r) {
    const u = n[i], c = r[i];
    /^on[A-Z]/.test(i) ? u && c ? l[i] = (...p) => {
      c(...p), u(...p);
    } : u && (l[i] = u) : i === "style" ? l[i] = { ...u, ...c } : i === "className" && (l[i] = [u, c].filter(Boolean).join(" "));
  }
  return { ...n, ...l };
}
function aM(n) {
  var i, u;
  let r = (i = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : i.get, l = r && "isReactWarning" in r && r.isReactWarning;
  return l ? n.ref : (r = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, l = r && "isReactWarning" in r && r.isReactWarning, l ? n.props.ref : n.props.ref || n.ref);
}
var uM = [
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
], Bo = uM.reduce((n, r) => {
  const l = /* @__PURE__ */ FC(`Primitive.${r}`), i = g.forwardRef((u, c) => {
    const { asChild: d, ...p } = u, m = d ? l : r;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ x.jsx(m, { ...p, ref: c });
  });
  return i.displayName = `Primitive.${r}`, { ...n, [r]: i };
}, {});
function sM(n, r) {
  n && Ot.flushSync(() => n.dispatchEvent(r));
}
function cM(n) {
  const r = g.useRef(n);
  return g.useEffect(() => {
    r.current = n;
  }), g.useMemo(() => (...l) => {
    var i;
    return (i = r.current) == null ? void 0 : i.call(r, ...l);
  }, []);
}
function fM(n, r = globalThis == null ? void 0 : globalThis.document) {
  const l = cM(n);
  g.useEffect(() => {
    const i = (u) => {
      u.key === "Escape" && l(u);
    };
    return r.addEventListener("keydown", i, { capture: !0 }), () => r.removeEventListener("keydown", i, { capture: !0 });
  }, [l, r]);
}
var dM = "DismissableLayer", Gp = "dismissableLayer.update", pM = "dismissableLayer.pointerDownOutside", gM = "dismissableLayer.focusOutside", A0, YC = g.createContext({
  layers: /* @__PURE__ */ new Set(),
  layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
  branches: /* @__PURE__ */ new Set()
}), kC = g.forwardRef(
  (n, r) => {
    const {
      disableOutsidePointerEvents: l = !1,
      onEscapeKeyDown: i,
      onPointerDownOutside: u,
      onFocusOutside: c,
      onInteractOutside: d,
      onDismiss: p,
      ...m
    } = n, y = g.useContext(YC), [b, h] = g.useState(null), S = (b == null ? void 0 : b.ownerDocument) ?? (globalThis == null ? void 0 : globalThis.document), [, C] = g.useState({}), w = Io(r, (H) => h(H)), E = Array.from(y.layers), [R] = [...y.layersWithOutsidePointerEventsDisabled].slice(-1), T = E.indexOf(R), A = b ? E.indexOf(b) : -1, j = y.layersWithOutsidePointerEventsDisabled.size > 0, N = A >= T, z = hM((H) => {
      const G = H.target, X = [...y.branches].some((te) => te.contains(G));
      !N || X || (u == null || u(H), d == null || d(H), H.defaultPrevented || p == null || p());
    }, S), $ = yM((H) => {
      const G = H.target;
      [...y.branches].some((te) => te.contains(G)) || (c == null || c(H), d == null || d(H), H.defaultPrevented || p == null || p());
    }, S);
    return fM((H) => {
      A === y.layers.size - 1 && (i == null || i(H), !H.defaultPrevented && p && (H.preventDefault(), p()));
    }, S), g.useEffect(() => {
      if (b)
        return l && (y.layersWithOutsidePointerEventsDisabled.size === 0 && (A0 = S.body.style.pointerEvents, S.body.style.pointerEvents = "none"), y.layersWithOutsidePointerEventsDisabled.add(b)), y.layers.add(b), M0(), () => {
          l && y.layersWithOutsidePointerEventsDisabled.size === 1 && (S.body.style.pointerEvents = A0);
        };
    }, [b, S, l, y]), g.useEffect(() => () => {
      b && (y.layers.delete(b), y.layersWithOutsidePointerEventsDisabled.delete(b), M0());
    }, [b, y]), g.useEffect(() => {
      const H = () => C({});
      return document.addEventListener(Gp, H), () => document.removeEventListener(Gp, H);
    }, []), /* @__PURE__ */ x.jsx(
      Bo.div,
      {
        ...m,
        ref: w,
        style: {
          pointerEvents: j ? N ? "auto" : "none" : void 0,
          ...n.style
        },
        onFocusCapture: zo(n.onFocusCapture, $.onFocusCapture),
        onBlurCapture: zo(n.onBlurCapture, $.onBlurCapture),
        onPointerDownCapture: zo(
          n.onPointerDownCapture,
          z.onPointerDownCapture
        )
      }
    );
  }
);
kC.displayName = dM;
var mM = "DismissableLayerBranch", vM = g.forwardRef((n, r) => {
  const l = g.useContext(YC), i = g.useRef(null), u = Io(r, i);
  return g.useEffect(() => {
    const c = i.current;
    if (c)
      return l.branches.add(c), () => {
        l.branches.delete(c);
      };
  }, [l.branches]), /* @__PURE__ */ x.jsx(Bo.div, { ...n, ref: u });
});
vM.displayName = mM;
function hM(n, r = globalThis == null ? void 0 : globalThis.document) {
  const l = si(n), i = g.useRef(!1), u = g.useRef(() => {
  });
  return g.useEffect(() => {
    const c = (p) => {
      if (p.target && !i.current) {
        let m = function() {
          KC(
            pM,
            l,
            y,
            { discrete: !0 }
          );
        };
        const y = { originalEvent: p };
        p.pointerType === "touch" ? (r.removeEventListener("click", u.current), u.current = m, r.addEventListener("click", u.current, { once: !0 })) : m();
      } else
        r.removeEventListener("click", u.current);
      i.current = !1;
    }, d = window.setTimeout(() => {
      r.addEventListener("pointerdown", c);
    }, 0);
    return () => {
      window.clearTimeout(d), r.removeEventListener("pointerdown", c), r.removeEventListener("click", u.current);
    };
  }, [r, l]), {
    // ensures we check React component tree (not just DOM tree)
    onPointerDownCapture: () => i.current = !0
  };
}
function yM(n, r = globalThis == null ? void 0 : globalThis.document) {
  const l = si(n), i = g.useRef(!1);
  return g.useEffect(() => {
    const u = (c) => {
      c.target && !i.current && KC(gM, l, { originalEvent: c }, {
        discrete: !1
      });
    };
    return r.addEventListener("focusin", u), () => r.removeEventListener("focusin", u);
  }, [r, l]), {
    onFocusCapture: () => i.current = !0,
    onBlurCapture: () => i.current = !1
  };
}
function M0() {
  const n = new CustomEvent(Gp);
  document.dispatchEvent(n);
}
function KC(n, r, l, { discrete: i }) {
  const u = l.originalEvent.target, c = new CustomEvent(n, { bubbles: !1, cancelable: !0, detail: l });
  r && u.addEventListener(n, r, { once: !0 }), i ? sM(u, c) : u.dispatchEvent(c);
}
var op = "focusScope.autoFocusOnMount", rp = "focusScope.autoFocusOnUnmount", N0 = { bubbles: !1, cancelable: !0 }, SM = "FocusScope", XC = g.forwardRef((n, r) => {
  const {
    loop: l = !1,
    trapped: i = !1,
    onMountAutoFocus: u,
    onUnmountAutoFocus: c,
    ...d
  } = n, [p, m] = g.useState(null), y = si(u), b = si(c), h = g.useRef(null), S = Io(r, (E) => m(E)), C = g.useRef({
    paused: !1,
    pause() {
      this.paused = !0;
    },
    resume() {
      this.paused = !1;
    }
  }).current;
  g.useEffect(() => {
    if (i) {
      let E = function(j) {
        if (C.paused || !p) return;
        const N = j.target;
        p.contains(N) ? h.current = N : Sr(h.current, { select: !0 });
      }, R = function(j) {
        if (C.paused || !p) return;
        const N = j.relatedTarget;
        N !== null && (p.contains(N) || Sr(h.current, { select: !0 }));
      }, T = function(j) {
        if (document.activeElement === document.body)
          for (const z of j)
            z.removedNodes.length > 0 && Sr(p);
      };
      document.addEventListener("focusin", E), document.addEventListener("focusout", R);
      const A = new MutationObserver(T);
      return p && A.observe(p, { childList: !0, subtree: !0 }), () => {
        document.removeEventListener("focusin", E), document.removeEventListener("focusout", R), A.disconnect();
      };
    }
  }, [i, p, C.paused]), g.useEffect(() => {
    if (p) {
      z0.add(C);
      const E = document.activeElement;
      if (!p.contains(E)) {
        const T = new CustomEvent(op, N0);
        p.addEventListener(op, y), p.dispatchEvent(T), T.defaultPrevented || (xM(_M(ZC(p)), { select: !0 }), document.activeElement === E && Sr(p));
      }
      return () => {
        p.removeEventListener(op, y), setTimeout(() => {
          const T = new CustomEvent(rp, N0);
          p.addEventListener(rp, b), p.dispatchEvent(T), T.defaultPrevented || Sr(E ?? document.body, { select: !0 }), p.removeEventListener(rp, b), z0.remove(C);
        }, 0);
      };
    }
  }, [p, y, b, C]);
  const w = g.useCallback(
    (E) => {
      if (!l && !i || C.paused) return;
      const R = E.key === "Tab" && !E.altKey && !E.ctrlKey && !E.metaKey, T = document.activeElement;
      if (R && T) {
        const A = E.currentTarget, [j, N] = bM(A);
        j && N ? !E.shiftKey && T === N ? (E.preventDefault(), l && Sr(j, { select: !0 })) : E.shiftKey && T === j && (E.preventDefault(), l && Sr(N, { select: !0 })) : T === A && E.preventDefault();
      }
    },
    [l, i, C.paused]
  );
  return /* @__PURE__ */ x.jsx(Bo.div, { tabIndex: -1, ...d, ref: S, onKeyDown: w });
});
XC.displayName = SM;
function xM(n, { select: r = !1 } = {}) {
  const l = document.activeElement;
  for (const i of n)
    if (Sr(i, { select: r }), document.activeElement !== l) return;
}
function bM(n) {
  const r = ZC(n), l = j0(r, n), i = j0(r.reverse(), n);
  return [l, i];
}
function ZC(n) {
  const r = [], l = document.createTreeWalker(n, NodeFilter.SHOW_ELEMENT, {
    acceptNode: (i) => {
      const u = i.tagName === "INPUT" && i.type === "hidden";
      return i.disabled || i.hidden || u ? NodeFilter.FILTER_SKIP : i.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
    }
  });
  for (; l.nextNode(); ) r.push(l.currentNode);
  return r;
}
function j0(n, r) {
  for (const l of n)
    if (!CM(l, { upTo: r })) return l;
}
function CM(n, { upTo: r }) {
  if (getComputedStyle(n).visibility === "hidden") return !0;
  for (; n; ) {
    if (r !== void 0 && n === r) return !1;
    if (getComputedStyle(n).display === "none") return !0;
    n = n.parentElement;
  }
  return !1;
}
function EM(n) {
  return n instanceof HTMLInputElement && "select" in n;
}
function Sr(n, { select: r = !1 } = {}) {
  if (n && n.focus) {
    const l = document.activeElement;
    n.focus({ preventScroll: !0 }), n !== l && EM(n) && r && n.select();
  }
}
var z0 = wM();
function wM() {
  let n = [];
  return {
    add(r) {
      const l = n[0];
      r !== l && (l == null || l.pause()), n = $0(n, r), n.unshift(r);
    },
    remove(r) {
      var l;
      n = $0(n, r), (l = n[0]) == null || l.resume();
    }
  };
}
function $0(n, r) {
  const l = [...n], i = l.indexOf(r);
  return i !== -1 && l.splice(i, 1), l;
}
function _M(n) {
  return n.filter((r) => r.tagName !== "A");
}
var RM = "Portal", QC = g.forwardRef((n, r) => {
  var p;
  const { container: l, ...i } = n, [u, c] = g.useState(!1);
  As(() => c(!0), []);
  const d = l || u && ((p = globalThis == null ? void 0 : globalThis.document) == null ? void 0 : p.body);
  return d ? JR.createPortal(/* @__PURE__ */ x.jsx(Bo.div, { ...i, ref: r }), d) : null;
});
QC.displayName = RM;
function TM(n, r) {
  return g.useReducer((l, i) => r[l][i] ?? l, n);
}
var ks = (n) => {
  const { present: r, children: l } = n, i = OM(r), u = typeof l == "function" ? l({ present: i.isPresent }) : g.Children.only(l), c = Io(i.ref, DM(u));
  return typeof l == "function" || i.isPresent ? g.cloneElement(u, { ref: c }) : null;
};
ks.displayName = "Presence";
function OM(n) {
  const [r, l] = g.useState(), i = g.useRef({}), u = g.useRef(n), c = g.useRef("none"), d = n ? "mounted" : "unmounted", [p, m] = TM(d, {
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
  return g.useEffect(() => {
    const y = cs(i.current);
    c.current = p === "mounted" ? y : "none";
  }, [p]), As(() => {
    const y = i.current, b = u.current;
    if (b !== n) {
      const S = c.current, C = cs(y);
      n ? m("MOUNT") : C === "none" || (y == null ? void 0 : y.display) === "none" ? m("UNMOUNT") : m(b && S !== C ? "ANIMATION_OUT" : "UNMOUNT"), u.current = n;
    }
  }, [n, m]), As(() => {
    if (r) {
      let y;
      const b = r.ownerDocument.defaultView ?? window, h = (C) => {
        const E = cs(i.current).includes(C.animationName);
        if (C.target === r && E && (m("ANIMATION_END"), !u.current)) {
          const R = r.style.animationFillMode;
          r.style.animationFillMode = "forwards", y = b.setTimeout(() => {
            r.style.animationFillMode === "forwards" && (r.style.animationFillMode = R);
          });
        }
      }, S = (C) => {
        C.target === r && (c.current = cs(i.current));
      };
      return r.addEventListener("animationstart", S), r.addEventListener("animationcancel", h), r.addEventListener("animationend", h), () => {
        b.clearTimeout(y), r.removeEventListener("animationstart", S), r.removeEventListener("animationcancel", h), r.removeEventListener("animationend", h);
      };
    } else
      m("ANIMATION_END");
  }, [r, m]), {
    isPresent: ["mounted", "unmountSuspended"].includes(p),
    ref: g.useCallback((y) => {
      y && (i.current = getComputedStyle(y)), l(y);
    }, [])
  };
}
function cs(n) {
  return (n == null ? void 0 : n.animationName) || "none";
}
function DM(n) {
  var i, u;
  let r = (i = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : i.get, l = r && "isReactWarning" in r && r.isReactWarning;
  return l ? n.ref : (r = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, l = r && "isReactWarning" in r && r.isReactWarning, l ? n.props.ref : n.props.ref || n.ref);
}
var lp = 0;
function AM() {
  g.useEffect(() => {
    const n = document.querySelectorAll("[data-radix-focus-guard]");
    return document.body.insertAdjacentElement("afterbegin", n[0] ?? P0()), document.body.insertAdjacentElement("beforeend", n[1] ?? P0()), lp++, () => {
      lp === 1 && document.querySelectorAll("[data-radix-focus-guard]").forEach((r) => r.remove()), lp--;
    };
  }, []);
}
function P0() {
  const n = document.createElement("span");
  return n.setAttribute("data-radix-focus-guard", ""), n.tabIndex = 0, n.style.outline = "none", n.style.opacity = "0", n.style.position = "fixed", n.style.pointerEvents = "none", n;
}
var MM = function(n) {
  if (typeof document > "u")
    return null;
  var r = Array.isArray(n) ? n[0] : n;
  return r.ownerDocument.body;
}, ei = /* @__PURE__ */ new WeakMap(), fs = /* @__PURE__ */ new WeakMap(), ds = {}, ip = 0, JC = function(n) {
  return n && (n.host || JC(n.parentNode));
}, NM = function(n, r) {
  return r.map(function(l) {
    if (n.contains(l))
      return l;
    var i = JC(l);
    return i && n.contains(i) ? i : (console.error("aria-hidden", l, "in not contained inside", n, ". Doing nothing"), null);
  }).filter(function(l) {
    return !!l;
  });
}, jM = function(n, r, l, i) {
  var u = NM(r, Array.isArray(n) ? n : [n]);
  ds[l] || (ds[l] = /* @__PURE__ */ new WeakMap());
  var c = ds[l], d = [], p = /* @__PURE__ */ new Set(), m = new Set(u), y = function(h) {
    !h || p.has(h) || (p.add(h), y(h.parentNode));
  };
  u.forEach(y);
  var b = function(h) {
    !h || m.has(h) || Array.prototype.forEach.call(h.children, function(S) {
      if (p.has(S))
        b(S);
      else
        try {
          var C = S.getAttribute(i), w = C !== null && C !== "false", E = (ei.get(S) || 0) + 1, R = (c.get(S) || 0) + 1;
          ei.set(S, E), c.set(S, R), d.push(S), E === 1 && w && fs.set(S, !0), R === 1 && S.setAttribute(l, "true"), w || S.setAttribute(i, "true");
        } catch (T) {
          console.error("aria-hidden: cannot operate on ", S, T);
        }
    });
  };
  return b(r), p.clear(), ip++, function() {
    d.forEach(function(h) {
      var S = ei.get(h) - 1, C = c.get(h) - 1;
      ei.set(h, S), c.set(h, C), S || (fs.has(h) || h.removeAttribute(i), fs.delete(h)), C || h.removeAttribute(l);
    }), ip--, ip || (ei = /* @__PURE__ */ new WeakMap(), ei = /* @__PURE__ */ new WeakMap(), fs = /* @__PURE__ */ new WeakMap(), ds = {});
  };
}, zM = function(n, r, l) {
  l === void 0 && (l = "data-aria-hidden");
  var i = Array.from(Array.isArray(n) ? n : [n]), u = MM(n);
  return u ? (i.push.apply(i, Array.from(u.querySelectorAll("[aria-live], script"))), jM(i, u, l, "aria-hidden")) : function() {
    return null;
  };
}, Ug = "Dialog", [WC, eE] = BC(Ug), [$M, Mn] = WC(Ug), tE = (n) => {
  const {
    __scopeDialog: r,
    children: l,
    open: i,
    defaultOpen: u,
    onOpenChange: c,
    modal: d = !0
  } = n, p = g.useRef(null), m = g.useRef(null), [y = !1, b] = tM({
    prop: i,
    defaultProp: u,
    onChange: c
  });
  return /* @__PURE__ */ x.jsx(
    $M,
    {
      scope: r,
      triggerRef: p,
      contentRef: m,
      contentId: np(),
      titleId: np(),
      descriptionId: np(),
      open: y,
      onOpenChange: b,
      onOpenToggle: g.useCallback(() => b((h) => !h), [b]),
      modal: d,
      children: l
    }
  );
};
tE.displayName = Ug;
var nE = "DialogTrigger", oE = g.forwardRef(
  (n, r) => {
    const { __scopeDialog: l, ...i } = n, u = Mn(nE, l), c = Io(r, u.triggerRef);
    return /* @__PURE__ */ x.jsx(
      Bo.button,
      {
        type: "button",
        "aria-haspopup": "dialog",
        "aria-expanded": u.open,
        "aria-controls": u.contentId,
        "data-state": Gg(u.open),
        ...i,
        ref: c,
        onClick: zo(n.onClick, u.onOpenToggle)
      }
    );
  }
);
oE.displayName = nE;
var Ig = "DialogPortal", [PM, rE] = WC(Ig, {
  forceMount: void 0
}), lE = (n) => {
  const { __scopeDialog: r, forceMount: l, children: i, container: u } = n, c = Mn(Ig, r);
  return /* @__PURE__ */ x.jsx(PM, { scope: r, forceMount: l, children: g.Children.map(i, (d) => /* @__PURE__ */ x.jsx(ks, { present: l || c.open, children: /* @__PURE__ */ x.jsx(QC, { asChild: !0, container: u, children: d }) })) });
};
lE.displayName = Ig;
var Ms = "DialogOverlay", iE = g.forwardRef(
  (n, r) => {
    const l = rE(Ms, n.__scopeDialog), { forceMount: i = l.forceMount, ...u } = n, c = Mn(Ms, n.__scopeDialog);
    return c.modal ? /* @__PURE__ */ x.jsx(ks, { present: i || c.open, children: /* @__PURE__ */ x.jsx(VM, { ...u, ref: r }) }) : null;
  }
);
iE.displayName = Ms;
var LM = /* @__PURE__ */ FC("DialogOverlay.RemoveScroll"), VM = g.forwardRef(
  (n, r) => {
    const { __scopeDialog: l, ...i } = n, u = Mn(Ms, l);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside `RemoveScroll`
      // ie. when `Overlay` and `Content` are siblings
      /* @__PURE__ */ x.jsx(wa, { as: LM, allowPinchZoom: !0, shards: [u.contentRef], children: /* @__PURE__ */ x.jsx(
        Bo.div,
        {
          "data-state": Gg(u.open),
          ...i,
          ref: r,
          style: { pointerEvents: "auto", ...i.style }
        }
      ) })
    );
  }
), nl = "DialogContent", aE = g.forwardRef(
  (n, r) => {
    const l = rE(nl, n.__scopeDialog), { forceMount: i = l.forceMount, ...u } = n, c = Mn(nl, n.__scopeDialog);
    return /* @__PURE__ */ x.jsx(ks, { present: i || c.open, children: c.modal ? /* @__PURE__ */ x.jsx(HM, { ...u, ref: r }) : /* @__PURE__ */ x.jsx(UM, { ...u, ref: r }) });
  }
);
aE.displayName = nl;
var HM = g.forwardRef(
  (n, r) => {
    const l = Mn(nl, n.__scopeDialog), i = g.useRef(null), u = Io(r, l.contentRef, i);
    return g.useEffect(() => {
      const c = i.current;
      if (c) return zM(c);
    }, []), /* @__PURE__ */ x.jsx(
      uE,
      {
        ...n,
        ref: u,
        trapFocus: l.open,
        disableOutsidePointerEvents: !0,
        onCloseAutoFocus: zo(n.onCloseAutoFocus, (c) => {
          var d;
          c.preventDefault(), (d = l.triggerRef.current) == null || d.focus();
        }),
        onPointerDownOutside: zo(n.onPointerDownOutside, (c) => {
          const d = c.detail.originalEvent, p = d.button === 0 && d.ctrlKey === !0;
          (d.button === 2 || p) && c.preventDefault();
        }),
        onFocusOutside: zo(
          n.onFocusOutside,
          (c) => c.preventDefault()
        )
      }
    );
  }
), UM = g.forwardRef(
  (n, r) => {
    const l = Mn(nl, n.__scopeDialog), i = g.useRef(!1), u = g.useRef(!1);
    return /* @__PURE__ */ x.jsx(
      uE,
      {
        ...n,
        ref: r,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (c) => {
          var d, p;
          (d = n.onCloseAutoFocus) == null || d.call(n, c), c.defaultPrevented || (i.current || (p = l.triggerRef.current) == null || p.focus(), c.preventDefault()), i.current = !1, u.current = !1;
        },
        onInteractOutside: (c) => {
          var m, y;
          (m = n.onInteractOutside) == null || m.call(n, c), c.defaultPrevented || (i.current = !0, c.detail.originalEvent.type === "pointerdown" && (u.current = !0));
          const d = c.target;
          ((y = l.triggerRef.current) == null ? void 0 : y.contains(d)) && c.preventDefault(), c.detail.originalEvent.type === "focusin" && u.current && c.preventDefault();
        }
      }
    );
  }
), uE = g.forwardRef(
  (n, r) => {
    const { __scopeDialog: l, trapFocus: i, onOpenAutoFocus: u, onCloseAutoFocus: c, ...d } = n, p = Mn(nl, l), m = g.useRef(null), y = Io(r, m);
    return AM(), /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
      /* @__PURE__ */ x.jsx(
        XC,
        {
          asChild: !0,
          loop: !0,
          trapped: i,
          onMountAutoFocus: u,
          onUnmountAutoFocus: c,
          children: /* @__PURE__ */ x.jsx(
            kC,
            {
              role: "dialog",
              id: p.contentId,
              "aria-describedby": p.descriptionId,
              "aria-labelledby": p.titleId,
              "data-state": Gg(p.open),
              ...d,
              ref: y,
              onDismiss: () => p.onOpenChange(!1)
            }
          )
        }
      ),
      /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
        /* @__PURE__ */ x.jsx(BM, { titleId: p.titleId }),
        /* @__PURE__ */ x.jsx(FM, { contentRef: m, descriptionId: p.descriptionId })
      ] })
    ] });
  }
), Bg = "DialogTitle", sE = g.forwardRef(
  (n, r) => {
    const { __scopeDialog: l, ...i } = n, u = Mn(Bg, l);
    return /* @__PURE__ */ x.jsx(Bo.h2, { id: u.titleId, ...i, ref: r });
  }
);
sE.displayName = Bg;
var cE = "DialogDescription", fE = g.forwardRef(
  (n, r) => {
    const { __scopeDialog: l, ...i } = n, u = Mn(cE, l);
    return /* @__PURE__ */ x.jsx(Bo.p, { id: u.descriptionId, ...i, ref: r });
  }
);
fE.displayName = cE;
var dE = "DialogClose", pE = g.forwardRef(
  (n, r) => {
    const { __scopeDialog: l, ...i } = n, u = Mn(dE, l);
    return /* @__PURE__ */ x.jsx(
      Bo.button,
      {
        type: "button",
        ...i,
        ref: r,
        onClick: zo(n.onClick, () => u.onOpenChange(!1))
      }
    );
  }
);
pE.displayName = dE;
function Gg(n) {
  return n ? "open" : "closed";
}
var gE = "DialogTitleWarning", [IM, mE] = Q2(gE, {
  contentName: nl,
  titleName: Bg,
  docsSlug: "dialog"
}), BM = ({ titleId: n }) => {
  const r = mE(gE), l = `\`${r.contentName}\` requires a \`${r.titleName}\` for the component to be accessible for screen reader users.

If you want to hide the \`${r.titleName}\`, you can wrap it with our VisuallyHidden component.

For more information, see https://radix-ui.com/primitives/docs/components/${r.docsSlug}`;
  return g.useEffect(() => {
    n && (document.getElementById(n) || console.error(l));
  }, [l, n]), null;
}, GM = "DialogDescriptionWarning", FM = ({ contentRef: n, descriptionId: r }) => {
  const i = `Warning: Missing \`Description\` or \`aria-describedby={undefined}\` for {${mE(GM).contentName}}.`;
  return g.useEffect(() => {
    var c;
    const u = (c = n.current) == null ? void 0 : c.getAttribute("aria-describedby");
    r && u && (document.getElementById(r) || console.warn(i));
  }, [i, n, r]), null;
}, qM = tE, YM = oE, kM = lE, KM = iE, XM = aE, ZM = sE, QM = fE, vE = pE, hE = "AlertDialog", [JM] = BC(hE, [
  eE
]), Go = eE(), yE = (n) => {
  const { __scopeAlertDialog: r, ...l } = n, i = Go(r);
  return /* @__PURE__ */ x.jsx(qM, { ...i, ...l, modal: !0 });
};
yE.displayName = hE;
var WM = "AlertDialogTrigger", eN = g.forwardRef(
  (n, r) => {
    const { __scopeAlertDialog: l, ...i } = n, u = Go(l);
    return /* @__PURE__ */ x.jsx(YM, { ...u, ...i, ref: r });
  }
);
eN.displayName = WM;
var tN = "AlertDialogPortal", SE = (n) => {
  const { __scopeAlertDialog: r, ...l } = n, i = Go(r);
  return /* @__PURE__ */ x.jsx(kM, { ...i, ...l });
};
SE.displayName = tN;
var nN = "AlertDialogOverlay", xE = g.forwardRef(
  (n, r) => {
    const { __scopeAlertDialog: l, ...i } = n, u = Go(l);
    return /* @__PURE__ */ x.jsx(KM, { ...u, ...i, ref: r });
  }
);
xE.displayName = nN;
var ri = "AlertDialogContent", [oN, rN] = JM(ri), lN = /* @__PURE__ */ rM("AlertDialogContent"), bE = g.forwardRef(
  (n, r) => {
    const { __scopeAlertDialog: l, children: i, ...u } = n, c = Go(l), d = g.useRef(null), p = Io(r, d), m = g.useRef(null);
    return /* @__PURE__ */ x.jsx(
      IM,
      {
        contentName: ri,
        titleName: CE,
        docsSlug: "alert-dialog",
        children: /* @__PURE__ */ x.jsx(oN, { scope: l, cancelRef: m, children: /* @__PURE__ */ x.jsxs(
          XM,
          {
            role: "alertdialog",
            ...c,
            ...u,
            ref: p,
            onOpenAutoFocus: zo(u.onOpenAutoFocus, (y) => {
              var b;
              y.preventDefault(), (b = m.current) == null || b.focus({ preventScroll: !0 });
            }),
            onPointerDownOutside: (y) => y.preventDefault(),
            onInteractOutside: (y) => y.preventDefault(),
            children: [
              /* @__PURE__ */ x.jsx(lN, { children: i }),
              /* @__PURE__ */ x.jsx(uN, { contentRef: d })
            ]
          }
        ) })
      }
    );
  }
);
bE.displayName = ri;
var CE = "AlertDialogTitle", EE = g.forwardRef(
  (n, r) => {
    const { __scopeAlertDialog: l, ...i } = n, u = Go(l);
    return /* @__PURE__ */ x.jsx(ZM, { ...u, ...i, ref: r });
  }
);
EE.displayName = CE;
var wE = "AlertDialogDescription", _E = g.forwardRef((n, r) => {
  const { __scopeAlertDialog: l, ...i } = n, u = Go(l);
  return /* @__PURE__ */ x.jsx(QM, { ...u, ...i, ref: r });
});
_E.displayName = wE;
var iN = "AlertDialogAction", aN = g.forwardRef(
  (n, r) => {
    const { __scopeAlertDialog: l, ...i } = n, u = Go(l);
    return /* @__PURE__ */ x.jsx(vE, { ...u, ...i, ref: r });
  }
);
aN.displayName = iN;
var RE = "AlertDialogCancel", TE = g.forwardRef(
  (n, r) => {
    const { __scopeAlertDialog: l, ...i } = n, { cancelRef: u } = rN(RE, l), c = Go(l), d = Io(r, u);
    return /* @__PURE__ */ x.jsx(vE, { ...c, ...i, ref: d });
  }
);
TE.displayName = RE;
var uN = ({ contentRef: n }) => {
  const r = `\`${ri}\` requires a description for the component to be accessible for screen reader users.

You can add a description to the \`${ri}\` by passing a \`${wE}\` component as a child, which also benefits sighted users by adding visible context to the dialog.

Alternatively, you can use your own component as a description by assigning it an \`id\` and passing the same value to the \`aria-describedby\` prop in \`${ri}\`. If the description is confusing or duplicative for sighted users, you can use the \`@radix-ui/react-visually-hidden\` primitive as a wrapper around your description component.

For more information, see https://radix-ui.com/primitives/docs/components/alert-dialog`;
  return g.useEffect(() => {
    var i;
    document.getElementById(
      (i = n.current) == null ? void 0 : i.getAttribute("aria-describedby")
    ) || console.warn(r);
  }, [r, n]), null;
}, sN = yE, cN = SE, fN = xE, dN = bE, pN = TE, gN = EE, mN = _E, vN = Object.defineProperty, Fg = (n, r) => vN(n, "name", { value: r, configurable: !0 });
function Fp(n, r) {
  if (typeof n == "function")
    return n(r);
  n != null && (n.current = r);
}
Fg(Fp, "setRef");
function OE(...n) {
  return (r) => {
    let l = !1;
    const i = n.map((u) => {
      const c = Fp(u, r);
      return !l && typeof c == "function" && (l = !0), c;
    });
    if (l)
      return () => {
        for (let u = 0; u < i.length; u++) {
          const c = i[u];
          typeof c == "function" ? c() : Fp(n[u], null);
        }
      };
  };
}
Fg(OE, "composeRefs");
function Ks(...n) {
  return g.useCallback(OE(...n), n);
}
Fg(Ks, "useComposedRefs");
var hN = Object.defineProperty, hn = (n, r) => hN(n, "name", { value: r, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function yN(n, r) {
  const l = g.createContext(r);
  l.displayName = n + "Context";
  const i = /* @__PURE__ */ hn((c) => {
    const { children: d, ...p } = c, m = g.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ x.jsx(l.Provider, { value: m, children: d });
  }, "Provider");
  i.displayName = n + "Provider";
  function u(c, d = {}) {
    const { optional: p = !1 } = d, m = g.useContext(l);
    if (m) return m;
    if (r !== void 0) return r;
    if (!p)
      throw new Error(`\`${c}\` must be used within \`${n}\``);
  }
  return hn(u, "useContext"), [i, u];
}
hn(yN, "createContext");
// @__NO_SIDE_EFFECTS__
function DE(n, r = []) {
  let l = [];
  function i(c, d) {
    const p = g.createContext(d);
    p.displayName = c + "Context";
    const m = l.length;
    l = [...l, d];
    const y = /* @__PURE__ */ hn((h) => {
      var T;
      const { scope: S, children: C, ...w } = h, E = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[m]) || p, R = g.useMemo(() => w, Object.values(w));
      return /* @__PURE__ */ x.jsx(E.Provider, { value: R, children: C });
    }, "Provider");
    y.displayName = c + "Provider";
    function b(h, S, C = {}) {
      var T;
      const { optional: w = !1 } = C, E = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[m]) || p, R = g.useContext(E);
      if (R) return R;
      if (d !== void 0) return d;
      if (!w)
        throw new Error(`\`${h}\` must be used within \`${c}\``);
    }
    return hn(b, "useContext"), [y, b];
  }
  hn(i, "createContext");
  const u = /* @__PURE__ */ hn(() => {
    const c = l.map((d) => g.createContext(d));
    return /* @__PURE__ */ hn(function(p) {
      const m = (p == null ? void 0 : p[n]) || c;
      return g.useMemo(
        () => ({ [`__scope${n}`]: { ...p, [n]: m } }),
        [p, m]
      );
    }, "useScope");
  }, "createScope");
  return u.scopeName = n, [i, AE(u, ...r)];
}
hn(DE, "createContextScope");
function AE(...n) {
  const r = n[0];
  if (n.length === 1) return r;
  const l = /* @__PURE__ */ hn(() => {
    const i = n.map((u) => ({
      useScope: u(),
      scopeName: u.scopeName
    }));
    return /* @__PURE__ */ hn(function(c) {
      const d = i.reduce((p, { useScope: m, scopeName: y }) => {
        const h = m(c)[`__scope${y}`];
        return { ...p, ...h };
      }, {});
      return g.useMemo(() => ({ [`__scope${r.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return l.scopeName = r.scopeName, l;
}
hn(AE, "composeContextScopes");
var SN = Object.defineProperty, ao = (n, r) => SN(n, "name", { value: r, configurable: !0 }), L0 = ht[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function qg(n) {
  const r = g.forwardRef((l, i) => {
    let { children: u, ...c } = l, d = null, p = !1;
    const m = [];
    u = An(u), g.Children.forEach(u, (S) => {
      var C;
      if (zE(S)) {
        p = !0;
        const w = S;
        let E = "child" in w.props ? w.props.child : w.props.children;
        for (; xn(E) && typeof L0 == "function"; )
          E = L0(E._payload);
        d = bN(w, E), m.push((C = d == null ? void 0 : d.props) == null ? void 0 : C.children);
      } else
        m.push(S);
    }), d ? d = g.cloneElement(d, void 0, m) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && g.Children.count(u) === 1 && g.isValidElement(u) && (d = u)
    );
    const y = d ? jE(d) : void 0, b = Ks(i, y);
    if (!d) {
      if (u || u === 0)
        throw new Error(
          p ? EN(n) : CN(n)
        );
      return u;
    }
    const h = NE(c, d.props ?? {});
    return d.type !== g.Fragment && (h.ref = i ? b : y), g.cloneElement(d, h);
  });
  return r.displayName = `${n}.Slot`, r;
}
ao(qg, "createSlot");
var ME = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function xN(n) {
  const r = /* @__PURE__ */ ao((l) => "child" in l ? l.children(l.child) : l.children, "Slottable");
  return r.displayName = `${n}.Slottable`, r.__radixId = ME, r;
}
ao(xN, "createSlottable");
var bN = /* @__PURE__ */ ao((n, r) => "child" in n.props ? g.isValidElement(r) ? g.cloneElement(r, void 0, n.props.children(r.props.children)) : null : g.isValidElement(r) ? r : null, "getSlottableElementFromSlottable");
function NE(n, r) {
  const l = { ...r };
  for (const i in r) {
    const u = n[i], c = r[i];
    /^on[A-Z]/.test(i) ? u && c ? l[i] = (...p) => {
      const m = c(...p);
      return u(...p), m;
    } : u && (l[i] = u) : i === "style" ? l[i] = { ...u, ...c } : i === "className" ? l[i] = [u, c].filter(Boolean).join(" ") : i === "aria-describedby" && (l[i] = $E(c, u));
  }
  return { ...n, ...l };
}
ao(NE, "mergeProps");
function jE(n) {
  var i, u;
  let r = (i = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : i.get, l = r && "isReactWarning" in r && r.isReactWarning;
  return l ? n.ref : (r = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, l = r && "isReactWarning" in r && r.isReactWarning, l ? n.props.ref : n.props.ref || n.ref);
}
ao(jE, "getElementRef");
function zE(n) {
  return g.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === ME;
}
ao(zE, "isSlottable");
function $E(...n) {
  const r = /* @__PURE__ */ new Set();
  for (const l of n)
    if (typeof l == "string")
      for (const i of String(l).trim().split(/\s+/))
        i && r.add(i);
  return r.size > 0 ? Array.from(r).join(" ") : void 0;
}
ao($E, "concatAriaDescribedby");
var CN = /* @__PURE__ */ ao((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), EN = /* @__PURE__ */ ao((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), wN = Object.defineProperty, _N = (n, r) => wN(n, "name", { value: r, configurable: !0 }), RN = [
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
], Xs = RN.reduce((n, r) => {
  const l = /* @__PURE__ */ qg(`Primitive.${r}`), i = g.forwardRef((u, c) => {
    const { asChild: d, ...p } = u, m = d ? l : r;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ x.jsx(m, { ...p, ref: c });
  });
  return i.displayName = `Primitive.${r}`, { ...n, [r]: i };
}, {});
function TN(n, r) {
  n && Ot.flushSync(() => n.dispatchEvent(r));
}
_N(TN, "dispatchDiscreteCustomEvent");
var ON = Object.defineProperty, It = (n, r) => ON(n, "name", { value: r, configurable: !0 }), Yg = "Dialog", [PE, Tz] = /* @__PURE__ */ DE(Yg), [DN, uo] = PE(Yg), AN = /* @__PURE__ */ It((n) => {
  const {
    __scopeDialog: r,
    children: l,
    open: i,
    defaultOpen: u,
    onOpenChange: c,
    modal: d = !0
  } = n, p = g.useRef(null), m = g.useRef(null), { nodes: y, registry: b } = Sg(), [h, S] = ui({
    prop: i,
    defaultProp: u ?? !1,
    onChange: c,
    caller: Yg
  }), C = Po(), w = Po(), [E, R] = g.useState(C), [T, A] = g.useState(w), [j, N] = g.useState(() => /* @__PURE__ */ new Set()), [z, $] = g.useState(0);
  return /* @__PURE__ */ x.jsx(
    DN,
    {
      scope: r,
      triggerRef: p,
      contentRef: m,
      contentId: T || w,
      setContentId: A,
      titleId: E || C,
      setTitleId: R,
      descriptionIds: j,
      setDescriptionIds: N,
      titlePresent: z > 0,
      descriptionPresent: j.size > 0,
      setTitleCount: $,
      open: h,
      onOpenChange: S,
      onOpenToggle: g.useCallback(() => S((H) => !H), [S]),
      modal: d,
      branchNodes: y,
      branchRegistry: b,
      children: l
    }
  );
}, "Dialog"), LE = "DialogPortal", [MN, VE] = PE(LE, {
  forceMount: void 0
}), NN = /* @__PURE__ */ It((n) => {
  const { __scopeDialog: r, forceMount: l, children: i, container: u } = n, c = uo(LE, r);
  return /* @__PURE__ */ x.jsx(MN, { scope: r, forceMount: l, children: g.Children.map(i, (d) => /* @__PURE__ */ x.jsx(vi, { present: l || c.open, children: /* @__PURE__ */ x.jsx(Dg, { asChild: !0, container: u, children: d }) })) });
}, "DialogPortal"), qp = "DialogOverlay", jN = /* @__PURE__ */ g.forwardRef(
  /* @__PURE__ */ It(function(r, l) {
    const i = VE(qp, r.__scopeDialog), { forceMount: u = i.forceMount, ...c } = r, d = uo(qp, r.__scopeDialog);
    return d.modal ? /* @__PURE__ */ x.jsx(vi, { present: u || d.open, children: /* @__PURE__ */ x.jsx($N, { ...c, ref: l }) }) : null;
  }, "DialogOverlay")
), zN = /* @__PURE__ */ qg("DialogOverlay.RemoveScroll"), $N = /* @__PURE__ */ g.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ It(function(r, l) {
    const { __scopeDialog: i, ...u } = r, c = uo(qp, i), d = Ix(), p = Ks(l, d);
    return (
      // Make sure `Content` is scrollable even when it doesn't live inside
      // `RemoveScroll` (eg. when `Overlay` and `Content` are siblings). Nested
      // layers are registered as branches and added as shards so they remain
      // scrollable too. See https://github.com/radix-ui/primitives/issues/3423
      /* @__PURE__ */ x.jsx(
        wa,
        {
          as: zN,
          allowPinchZoom: !0,
          shards: g.useMemo(
            () => [c.contentRef, ...c.branchNodes.map((m) => ({ current: m }))],
            [c.contentRef, c.branchNodes]
          ),
          children: /* @__PURE__ */ x.jsx(
            Xs.div,
            {
              "data-state": kg(c.open),
              ...u,
              ref: p,
              style: { pointerEvents: "auto", ...u.style }
            }
          )
        }
      )
    );
  }, "DialogOverlayImpl")
), Sa = "DialogContent", PN = /* @__PURE__ */ g.forwardRef(
  /* @__PURE__ */ It(function(r, l) {
    const i = VE(Sa, r.__scopeDialog), { forceMount: u = i.forceMount, ...c } = r, d = uo(Sa, r.__scopeDialog);
    return /* @__PURE__ */ x.jsx(vi, { present: u || d.open, children: d.modal ? /* @__PURE__ */ x.jsx(LN, { ...c, ref: l }) : /* @__PURE__ */ x.jsx(VN, { ...c, ref: l }) });
  }, "DialogContent")
), LN = /* @__PURE__ */ g.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ It(function(r, l) {
    const i = uo(Sa, r.__scopeDialog), u = g.useRef(null), c = Ks(l, i.contentRef, u);
    return g.useEffect(() => {
      const d = u.current;
      if (d) {
        const p = d.ownerDocument;
        return Ea(/* @__PURE__ */ new Set([d]), p.body);
      }
    }, []), /* @__PURE__ */ x.jsx(
      HE,
      {
        ...r,
        ref: c,
        trapFocus: i.open,
        disableOutsidePointerEvents: i.open,
        onCloseAutoFocus: _e(r.onCloseAutoFocus, (d) => {
          var p;
          d.preventDefault(), (p = i.triggerRef.current) == null || p.focus();
        }),
        onPointerDownOutside: _e(r.onPointerDownOutside, (d) => {
          const p = d.detail.originalEvent, m = p.button === 0 && p.ctrlKey === !0;
          (p.button === 2 || m) && d.preventDefault();
        }),
        onFocusOutside: _e(
          r.onFocusOutside,
          (d) => d.preventDefault()
        )
      }
    );
  }, "DialogContentModal")
), VN = /* @__PURE__ */ g.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ It(function(r, l) {
    const i = uo(Sa, r.__scopeDialog), u = g.useRef(!1), c = g.useRef(!1);
    return /* @__PURE__ */ x.jsx(
      HE,
      {
        ...r,
        ref: l,
        trapFocus: !1,
        disableOutsidePointerEvents: !1,
        onCloseAutoFocus: (d) => {
          var p, m;
          (p = r.onCloseAutoFocus) == null || p.call(r, d), d.defaultPrevented || (u.current || (m = i.triggerRef.current) == null || m.focus(), d.preventDefault()), u.current = !1, c.current = !1;
        },
        onInteractOutside: (d) => {
          var y, b;
          (y = r.onInteractOutside) == null || y.call(r, d), d.defaultPrevented || (u.current = !0, d.detail.originalEvent.type === "pointerdown" && (c.current = !0));
          const p = d.target;
          ((b = i.triggerRef.current) == null ? void 0 : b.contains(p)) && d.preventDefault(), d.detail.originalEvent.type === "focusin" && c.current && d.preventDefault();
        }
      }
    );
  }, "DialogContentNonModal")
), HE = /* @__PURE__ */ g.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ It(function(r, l) {
    const {
      __scopeDialog: i,
      trapFocus: u,
      onOpenAutoFocus: c,
      onCloseAutoFocus: d,
      "aria-describedby": p,
      children: m,
      id: y,
      ...b
    } = r, h = uo(Sa, i);
    Ca();
    const { setContentId: S } = h;
    return We(() => (S(Zs(y) || void 0), () => S(void 0)), [y, S]), /* @__PURE__ */ x.jsx(yg, { registry: h.branchRegistry, children: /* @__PURE__ */ x.jsx(
      hg,
      {
        asChild: !0,
        loop: !0,
        trapped: u,
        branches: h.branchNodes,
        onMountAutoFocus: c,
        onUnmountAutoFocus: d,
        children: /* @__PURE__ */ x.jsx(
          dg,
          {
            role: "dialog",
            id: h.contentId,
            "aria-labelledby": h.titlePresent ? h.titleId : void 0,
            "aria-describedby": h.descriptionPresent ? UE(p, ...h.descriptionIds) : p,
            "data-state": kg(h.open),
            ...b,
            ref: l,
            deferPointerDownOutside: !0,
            onDismiss: () => h.onOpenChange(!1),
            children: m
          }
        )
      }
    ) });
  }, "DialogContentImpl")
), HN = /* @__PURE__ */ g.forwardRef(
  /* @__PURE__ */ It(function(r, l) {
    const { __scopeDialog: i, id: u, ...c } = r, d = uo("DialogTitle", i), { setTitleCount: p, setTitleId: m } = d;
    return We(() => (p((y) => y + 1), () => p((y) => y - 1)), [p]), We(() => (m(Zs(u) || void 0), () => m(void 0)), [u, m]), /* @__PURE__ */ x.jsx(Xs.h2, { id: d.titleId, ...c, ref: l });
  }, "DialogTitle")
), UN = /* @__PURE__ */ g.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ It(function(r, l) {
    const { __scopeDialog: i, id: u, ...c } = r, d = uo("DialogDescription", i), { setDescriptionIds: p } = d, m = Po(), y = Zs(u) || m;
    return We(() => (p((b) => {
      if (b.has(y))
        return b;
      const h = new Set(b);
      return h.add(y), h;
    }), () => {
      p((b) => {
        const h = new Set(b);
        return h.delete(y), h.size === b.size ? b : h;
      });
    }), [p, y]), /* @__PURE__ */ x.jsx(Xs.p, { id: y, ...c, ref: l });
  }, "DialogDescription")
), IN = "DialogClose", BN = /* @__PURE__ */ g.forwardRef(
  /* @__PURE__ */ It(function(r, l) {
    const { __scopeDialog: i, ...u } = r, c = uo(IN, i);
    return /* @__PURE__ */ x.jsx(
      Xs.button,
      {
        type: "button",
        ...u,
        ref: l,
        onClick: _e(r.onClick, () => c.onOpenChange(!1))
      }
    );
  }, "DialogClose")
);
function UE(...n) {
  const r = /* @__PURE__ */ new Set();
  for (const l of n)
    if (typeof l == "string")
      for (const i of l.trim().split(/\s+/))
        i && r.add(i);
  return r.size > 0 ? Array.from(r).join(" ") : void 0;
}
It(UE, "concatAriaDescribedby");
function kg(n) {
  return n ? "open" : "closed";
}
It(kg, "getState");
function Zs(n) {
  return typeof n == "number" ? String(n) : n;
}
It(Zs, "toValidId");
var GN = Object.defineProperty, Kg = (n, r) => GN(n, "name", { value: r, configurable: !0 });
function Yp(n, r) {
  if (typeof n == "function")
    return n(r);
  n != null && (n.current = r);
}
Kg(Yp, "setRef");
function IE(...n) {
  return (r) => {
    let l = !1;
    const i = n.map((u) => {
      const c = Yp(u, r);
      return !l && typeof c == "function" && (l = !0), c;
    });
    if (l)
      return () => {
        for (let u = 0; u < i.length; u++) {
          const c = i[u];
          typeof c == "function" ? c() : Yp(n[u], null);
        }
      };
  };
}
Kg(IE, "composeRefs");
function so(...n) {
  return g.useCallback(IE(...n), n);
}
Kg(so, "useComposedRefs");
var FN = Object.defineProperty, yn = (n, r) => FN(n, "name", { value: r, configurable: !0 });
// @__NO_SIDE_EFFECTS__
function qN(n, r) {
  const l = g.createContext(r);
  l.displayName = n + "Context";
  const i = /* @__PURE__ */ yn((c) => {
    const { children: d, ...p } = c, m = g.useMemo(() => p, Object.values(p));
    return /* @__PURE__ */ x.jsx(l.Provider, { value: m, children: d });
  }, "Provider");
  i.displayName = n + "Provider";
  function u(c, d = {}) {
    const { optional: p = !1 } = d, m = g.useContext(l);
    if (m) return m;
    if (r !== void 0) return r;
    if (!p)
      throw new Error(`\`${c}\` must be used within \`${n}\``);
  }
  return yn(u, "useContext"), [i, u];
}
yn(qN, "createContext");
// @__NO_SIDE_EFFECTS__
function BE(n, r = []) {
  let l = [];
  function i(c, d) {
    const p = g.createContext(d);
    p.displayName = c + "Context";
    const m = l.length;
    l = [...l, d];
    const y = /* @__PURE__ */ yn((h) => {
      var T;
      const { scope: S, children: C, ...w } = h, E = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[m]) || p, R = g.useMemo(() => w, Object.values(w));
      return /* @__PURE__ */ x.jsx(E.Provider, { value: R, children: C });
    }, "Provider");
    y.displayName = c + "Provider";
    function b(h, S, C = {}) {
      var T;
      const { optional: w = !1 } = C, E = ((T = S == null ? void 0 : S[n]) == null ? void 0 : T[m]) || p, R = g.useContext(E);
      if (R) return R;
      if (d !== void 0) return d;
      if (!w)
        throw new Error(`\`${h}\` must be used within \`${c}\``);
    }
    return yn(b, "useContext"), [y, b];
  }
  yn(i, "createContext");
  const u = /* @__PURE__ */ yn(() => {
    const c = l.map((d) => g.createContext(d));
    return /* @__PURE__ */ yn(function(p) {
      const m = (p == null ? void 0 : p[n]) || c;
      return g.useMemo(
        () => ({ [`__scope${n}`]: { ...p, [n]: m } }),
        [p, m]
      );
    }, "useScope");
  }, "createScope");
  return u.scopeName = n, [i, GE(u, ...r)];
}
yn(BE, "createContextScope");
function GE(...n) {
  const r = n[0];
  if (n.length === 1) return r;
  const l = /* @__PURE__ */ yn(() => {
    const i = n.map((u) => ({
      useScope: u(),
      scopeName: u.scopeName
    }));
    return /* @__PURE__ */ yn(function(c) {
      const d = i.reduce((p, { useScope: m, scopeName: y }) => {
        const h = m(c)[`__scope${y}`];
        return { ...p, ...h };
      }, {});
      return g.useMemo(() => ({ [`__scope${r.scopeName}`]: d }), [d]);
    }, "useComposedScopes");
  }, "createScope");
  return l.scopeName = r.scopeName, l;
}
yn(GE, "composeContextScopes");
var YN = Object.defineProperty, co = (n, r) => YN(n, "name", { value: r, configurable: !0 }), V0 = ht[" use ".trim().toString()];
// @__NO_SIDE_EFFECTS__
function Xg(n) {
  const r = g.forwardRef((l, i) => {
    let { children: u, ...c } = l, d = null, p = !1;
    const m = [];
    u = An(u), g.Children.forEach(u, (S) => {
      var C;
      if (kE(S)) {
        p = !0;
        const w = S;
        let E = "child" in w.props ? w.props.child : w.props.children;
        for (; xn(E) && typeof V0 == "function"; )
          E = V0(E._payload);
        d = KN(w, E), m.push((C = d == null ? void 0 : d.props) == null ? void 0 : C.children);
      } else
        m.push(S);
    }), d ? d = g.cloneElement(d, void 0, m) : (
      // A `Slottable` was found but it didn't resolve to a single element (e.g.
      // it wrapped multiple elements, text, or a render-prop `child` that
      // wasn't an element). Don't fall back to treating the `Slottable` wrapper
      // itself as the slot target — throw a descriptive error below instead.
      !p && g.Children.count(u) === 1 && g.isValidElement(u) && (d = u)
    );
    const y = d ? YE(d) : void 0, b = so(i, y);
    if (!d) {
      if (u || u === 0)
        throw new Error(
          p ? ZN(n) : XN(n)
        );
      return u;
    }
    const h = qE(c, d.props ?? {});
    return d.type !== g.Fragment && (h.ref = i ? b : y), g.cloneElement(d, h);
  });
  return r.displayName = `${n}.Slot`, r;
}
co(Xg, "createSlot");
var FE = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function kN(n) {
  const r = /* @__PURE__ */ co((l) => "child" in l ? l.children(l.child) : l.children, "Slottable");
  return r.displayName = `${n}.Slottable`, r.__radixId = FE, r;
}
co(kN, "createSlottable");
var KN = /* @__PURE__ */ co((n, r) => "child" in n.props ? g.isValidElement(r) ? g.cloneElement(r, void 0, n.props.children(r.props.children)) : null : g.isValidElement(r) ? r : null, "getSlottableElementFromSlottable");
function qE(n, r) {
  const l = { ...r };
  for (const i in r) {
    const u = n[i], c = r[i];
    /^on[A-Z]/.test(i) ? u && c ? l[i] = (...p) => {
      const m = c(...p);
      return u(...p), m;
    } : u && (l[i] = u) : i === "style" ? l[i] = { ...u, ...c } : i === "className" ? l[i] = [u, c].filter(Boolean).join(" ") : i === "aria-describedby" && (l[i] = KE(c, u));
  }
  return { ...n, ...l };
}
co(qE, "mergeProps");
function YE(n) {
  var i, u;
  let r = (i = Object.getOwnPropertyDescriptor(n.props, "ref")) == null ? void 0 : i.get, l = r && "isReactWarning" in r && r.isReactWarning;
  return l ? n.ref : (r = (u = Object.getOwnPropertyDescriptor(n, "ref")) == null ? void 0 : u.get, l = r && "isReactWarning" in r && r.isReactWarning, l ? n.props.ref : n.props.ref || n.ref);
}
co(YE, "getElementRef");
function kE(n) {
  return g.isValidElement(n) && typeof n.type == "function" && "__radixId" in n.type && n.type.__radixId === FE;
}
co(kE, "isSlottable");
function KE(...n) {
  const r = /* @__PURE__ */ new Set();
  for (const l of n)
    if (typeof l == "string")
      for (const i of String(l).trim().split(/\s+/))
        i && r.add(i);
  return r.size > 0 ? Array.from(r).join(" ") : void 0;
}
co(KE, "concatAriaDescribedby");
var XN = /* @__PURE__ */ co((n) => `${n} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), ZN = /* @__PURE__ */ co((n) => `${n} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), QN = Object.defineProperty, JN = (n, r) => QN(n, "name", { value: r, configurable: !0 }), WN = [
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
], Fo = WN.reduce((n, r) => {
  const l = /* @__PURE__ */ Xg(`Primitive.${r}`), i = g.forwardRef((u, c) => {
    const { asChild: d, ...p } = u, m = d ? l : r;
    return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ x.jsx(m, { ...p, ref: c });
  });
  return i.displayName = `Primitive.${r}`, { ...n, [r]: i };
}, {});
function ej(n, r) {
  n && Ot.flushSync(() => n.dispatchEvent(r));
}
JN(ej, "dispatchDiscreteCustomEvent");
var tj = Object.freeze({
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
}), nj = Object.defineProperty, XE = (n, r) => nj(n, "name", { value: r, configurable: !0 });
function oj(n, r) {
  return n.width === r.width && n.height === r.height && n.top === r.top && n.right === r.right && n.bottom === r.bottom && n.left === r.left;
}
XE(oj, "rectEquals");
function kp(n, [r, l]) {
  return Math.min(l, Math.max(r, n));
}
XE(kp, "clamp");
var rj = Object.defineProperty, Ge = (n, r) => rj(n, "name", { value: r, configurable: !0 }), H0 = {
  ItemAligned: "item-aligned",
  Popper: "popper"
}, lj = {
  RTL: "rtl"
}, ij = [" ", "Enter", "ArrowUp", "ArrowDown"], aj = [" ", "Enter"], ci = "Select", [Qs, Zg, uj] = /* @__PURE__ */ zs(ci), [al, Oz] = /* @__PURE__ */ BE(ci, [
  uj,
  Bs
]), Qg = Bs(), [sj, Tr] = al(ci), [cj, fj] = al(ci);
function ZE(n) {
  const {
    __scopeSelect: r,
    children: l,
    open: i,
    defaultOpen: u,
    onOpenChange: c,
    value: d,
    defaultValue: p,
    onValueChange: m,
    dir: y,
    name: b,
    autoComplete: h,
    disabled: S,
    required: C,
    form: w,
    // @ts-expect-error internal render prop used by `Select` to compose its default parts
    internal_do_not_use_render: E
  } = n, R = Qg(r), [T, A] = g.useState(null), [j, N] = g.useState(null), [z, $] = g.useState(!1), H = $s(y), [G, X] = ui({
    prop: i,
    defaultProp: u ?? !1,
    onChange: c,
    caller: ci
  }), [te, ie] = ui({
    prop: d,
    defaultProp: p,
    onChange: m,
    caller: ci
  }), ae = g.useRef(null), W = g.useRef(!1), [se, de] = g.useState(null), F = /* @__PURE__ */ Ge((k) => {
    de({
      value: k,
      hasConsumerStoppedPropagation: W.current
    }), ie(k);
  }, "handleUserSelect"), Q = g.useRef(te);
  g.useEffect(() => {
    const k = w ? T == null ? void 0 : T.ownerDocument.getElementById(w) : T == null ? void 0 : T.form;
    if (k instanceof HTMLFormElement) {
      const oe = /* @__PURE__ */ Ge(() => ie(Q.current), "reset");
      return k.addEventListener("reset", oe), () => k.removeEventListener("reset", oe);
    }
  }, [w, T, ie]);
  const Z = T ? !!w || !!T.closest("form") : !0, [ue, ee] = g.useState(/* @__PURE__ */ new Set()), xe = Po(), J = Array.from(ue).map((k) => k.props.value).join(";"), pe = g.useCallback((k) => {
    ee((oe) => new Set(oe).add(k));
  }, []), D = g.useCallback((k) => {
    ee((oe) => {
      const ve = new Set(oe);
      return ve.delete(k), ve;
    });
  }, []), q = {
    required: C,
    trigger: T,
    onTriggerChange: A,
    valueNode: j,
    onValueNodeChange: N,
    valueNodeHasChildren: z,
    onValueNodeHasChildrenChange: $,
    contentId: xe,
    value: te,
    onValueChange: ie,
    hasConsumerStoppedPropagationRef: W,
    userSelection: se,
    onUserSelect: F,
    open: G,
    onOpenChange: X,
    dir: H,
    triggerPointerDownPosRef: ae,
    disabled: S,
    name: b,
    autoComplete: h,
    form: w,
    nativeOptions: ue,
    nativeSelectKey: J,
    isFormControl: Z
  };
  return /* @__PURE__ */ x.jsx(Ab, { ...R, children: /* @__PURE__ */ x.jsx(sj, { scope: r, ...q, children: /* @__PURE__ */ x.jsx(Qs.Provider, { scope: r, children: /* @__PURE__ */ x.jsx(
    cj,
    {
      scope: r,
      onNativeOptionAdd: pe,
      onNativeOptionRemove: D,
      children: WE(E) ? E(q) : l
    }
  ) }) }) });
}
Ge(ZE, "SelectProvider");
var dj = /* @__PURE__ */ Ge((n) => {
  const { __scopeSelect: r, children: l, ...i } = n;
  return /* @__PURE__ */ x.jsx(
    ZE,
    {
      __scopeSelect: r,
      ...i,
      internal_do_not_use_render: ({ isFormControl: u }) => /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
        l,
        u ? /* @__PURE__ */ x.jsx(
          Lj,
          {
            __scopeSelect: r
          }
        ) : null
      ] })
    }
  );
}, "Select"), pj = "SelectTrigger", gj = /* @__PURE__ */ g.forwardRef(
  /* @__PURE__ */ Ge(function(r, l) {
    const { __scopeSelect: i, disabled: u = !1, ...c } = r, d = Qg(i), p = Tr(pj, i), m = p.disabled || u, y = so(l, p.onTriggerChange), b = Zg(i), h = g.useRef("touch"), [S, C, w] = Jg((R) => {
      const T = b().filter((N) => !N.disabled), A = T.find((N) => N.value === p.value), j = Wg(T, R, A);
      j !== void 0 && p.onUserSelect(j.value);
    }), E = /* @__PURE__ */ Ge((R) => {
      m || (p.onOpenChange(!0), w()), R && (p.triggerPointerDownPosRef.current = {
        x: Math.round(R.pageX),
        y: Math.round(R.pageY)
      });
    }, "handleOpen");
    return /* @__PURE__ */ x.jsx(Mb, { asChild: !0, ...d, children: /* @__PURE__ */ x.jsx(
      Fo.button,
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
        "data-placeholder": Oa(p.value) ? "" : void 0,
        ...c,
        ref: y,
        onClick: _e(c.onClick, (R) => {
          R.currentTarget.focus(), h.current !== "mouse" && E(R);
        }),
        onPointerDown: _e(c.onPointerDown, (R) => {
          h.current = R.pointerType;
          const T = R.target;
          T.hasPointerCapture(R.pointerId) && T.releasePointerCapture(R.pointerId), R.button === 0 && R.ctrlKey === !1 && R.pointerType === "mouse" && (E(R), R.preventDefault());
        }),
        onKeyDown: _e(c.onKeyDown, (R) => {
          const T = S.current !== "";
          !(R.ctrlKey || R.altKey || R.metaKey) && R.key.length === 1 && (p.hasConsumerStoppedPropagationRef.current = R.isPropagationStopped(), C(R.key)), !(T && R.key === " ") && ij.includes(R.key) && (E(), R.preventDefault());
        })
      }
    ) });
  }, "SelectTrigger")
), mj = "SelectValue", vj = /* @__PURE__ */ g.forwardRef(
  /* @__PURE__ */ Ge(function(r, l) {
    const { __scopeSelect: i, className: u, style: c, children: d, placeholder: p = "", ...m } = r, y = Tr(mj, i), { onValueNodeHasChildrenChange: b } = y, h = d !== void 0, S = so(l, y.onValueNodeChange);
    We(() => {
      b(h);
    }, [b, h]);
    const C = Oa(y.value);
    return /* @__PURE__ */ x.jsx(
      Fo.span,
      {
        ...m,
        asChild: C ? !1 : m.asChild,
        ref: S,
        style: { pointerEvents: "none" },
        children: /* @__PURE__ */ x.jsx(g.Fragment, { children: C ? p : d }, C ? "placeholder" : "value")
      }
    );
  }, "SelectValue")
), hj = /* @__PURE__ */ g.forwardRef(
  /* @__PURE__ */ Ge(function(r, l) {
    const { __scopeSelect: i, children: u, ...c } = r;
    return /* @__PURE__ */ x.jsx(Fo.span, { "aria-hidden": !0, ...c, ref: l, children: u || "▼" });
  }, "SelectIcon")
), yj = "SelectPortal", [Sj, xj] = al(yj, {
  forceMount: void 0
}), bj = /* @__PURE__ */ Ge((n) => {
  const { __scopeSelect: r, forceMount: l, ...i } = n;
  return /* @__PURE__ */ x.jsx(Sj, { scope: n.__scopeSelect, forceMount: l, children: /* @__PURE__ */ x.jsx(Dg, { asChild: !0, ...i }) });
}, "SelectPortal"), ol = "SelectContent", Cj = /* @__PURE__ */ g.forwardRef(
  /* @__PURE__ */ Ge(function(r, l) {
    const i = xj(ol, r.__scopeSelect), { forceMount: u = i.forceMount, ...c } = r, d = Tr(ol, r.__scopeSelect), [p, m] = g.useState();
    return We(() => {
      m(new DocumentFragment());
    }, []), /* @__PURE__ */ x.jsx(vi, { present: u || d.open, children: ({ present: y }) => y ? /* @__PURE__ */ x.jsx(_j, { ...c, ref: l }) : /* @__PURE__ */ x.jsx(Ej, { ...c, fragment: p }) });
  }, "SelectContent")
), Ej = /* @__PURE__ */ g.forwardRef(/* @__PURE__ */ Ge(function(r, l) {
  const { __scopeSelect: i, children: u, fragment: c } = r;
  return c ? Ot.createPortal(
    /* @__PURE__ */ x.jsx(QE, { scope: i, children: /* @__PURE__ */ x.jsx(Qs.Slot, { scope: i, children: /* @__PURE__ */ x.jsx("div", { ref: l, children: u }) }) }),
    c
  ) : null;
}, "SelectContentFragment")), Tn = 10, [QE, Js] = al(ol), wj = /* @__PURE__ */ Xg("SelectContent.RemoveScroll"), _j = /* @__PURE__ */ g.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ge(function(r, l) {
    const { __scopeSelect: i } = r, {
      position: u = H0.ItemAligned,
      onCloseAutoFocus: c,
      onEscapeKeyDown: d,
      onPointerDownOutside: p,
      //
      // PopperContent props
      side: m,
      sideOffset: y,
      align: b,
      alignOffset: h,
      arrowPadding: S,
      collisionBoundary: C,
      collisionPadding: w,
      sticky: E,
      hideWhenDetached: R,
      avoidCollisions: T,
      //
      ...A
    } = r, j = Tr(ol, i), [N, z] = g.useState(null), [$, H] = g.useState(null), G = so(l, z), [X, te] = g.useState(null), [ie, ae] = g.useState(
      null
    ), W = Zg(i), [se, de] = g.useState(!1), F = g.useRef(!1), Q = g.useRef(!1), Z = g.useRef(!1);
    g.useEffect(() => {
      if (N) {
        const ne = N.ownerDocument;
        return Ea(/* @__PURE__ */ new Set([N]), ne.body);
      }
    }, [N]), Ca();
    const ue = g.useCallback(
      (ne) => {
        const [re, ...ce] = W().map((Oe) => Oe.ref.current), [ye] = ce.slice(-1), Ee = document.activeElement;
        for (const Oe of ne)
          if (Oe === Ee || (Oe == null || Oe.scrollIntoView({ block: "nearest" }), Oe === re && $ && ($.scrollTop = 0), Oe === ye && $ && ($.scrollTop = $.scrollHeight), Oe == null || Oe.focus(), document.activeElement !== Ee)) return;
      },
      [W, $]
    ), ee = g.useCallback(
      () => ue([X, N]),
      [ue, X, N]
    );
    g.useEffect(() => {
      se && ee();
    }, [se, ee]);
    const { onOpenChange: xe, triggerPointerDownPosRef: J } = j;
    g.useEffect(() => {
      if (N) {
        let ne = { x: 0, y: 0 };
        const re = /* @__PURE__ */ Ge((ye) => {
          var Ee, Oe;
          ne = {
            x: Math.abs(Math.round(ye.pageX) - (((Ee = J.current) == null ? void 0 : Ee.x) ?? 0)),
            y: Math.abs(Math.round(ye.pageY) - (((Oe = J.current) == null ? void 0 : Oe.y) ?? 0))
          };
        }, "handlePointerMove"), ce = /* @__PURE__ */ Ge((ye) => {
          ne.x <= 10 && ne.y <= 10 ? ye.preventDefault() : ye.composedPath().includes(N) || xe(!1), document.removeEventListener("pointermove", re), J.current = null;
        }, "handlePointerUp");
        return J.current !== null && (document.addEventListener("pointermove", re), document.addEventListener("pointerup", ce, { capture: !0, once: !0 })), () => {
          document.removeEventListener("pointermove", re), document.removeEventListener("pointerup", ce, { capture: !0 });
        };
      }
    }, [N, xe, J]), g.useEffect(() => {
      const ne = /* @__PURE__ */ Ge(() => xe(!1), "close");
      return window.addEventListener("blur", ne), window.addEventListener("resize", ne), () => {
        window.removeEventListener("blur", ne), window.removeEventListener("resize", ne);
      };
    }, [xe]);
    const [pe, D] = Jg((ne) => {
      const re = W().filter((Ee) => !Ee.disabled), ce = re.find((Ee) => Ee.ref.current === document.activeElement), ye = Wg(re, ne, ce);
      ye && setTimeout(() => {
        var Ee;
        return (Ee = ye.ref.current) == null ? void 0 : Ee.focus();
      });
    }), q = g.useCallback(
      (ne, re, ce) => {
        const ye = !Q.current;
        ye && (Q.current = !0);
        const Ee = !F.current && !ce;
        j.value !== void 0 && j.value === re || Ee ? (te(ne), Ee && (F.current = !0)) : ye && te(ne);
      },
      [j.value]
    ), k = g.useCallback(() => N == null ? void 0 : N.focus(), [N]), oe = g.useCallback(
      (ne, re, ce) => {
        if (!ne) return;
        const ye = !Z.current;
        ye && (Z.current = !0);
        const Ee = !F.current && !ce;
        (j.value !== void 0 && j.value === re || Ee || ye) && ae(ne);
      },
      [j.value]
    ), ve = u === H0.Popper ? U0 : Rj, he = ve === U0 ? {
      side: m,
      sideOffset: y,
      align: b,
      alignOffset: h,
      arrowPadding: S,
      collisionBoundary: C,
      collisionPadding: w,
      sticky: E,
      hideWhenDetached: R,
      avoidCollisions: T
    } : {};
    return /* @__PURE__ */ x.jsx(
      QE,
      {
        scope: i,
        content: N,
        viewport: $,
        onViewportChange: H,
        itemRefCallback: q,
        selectedItem: X,
        onItemLeave: k,
        itemTextRefCallback: oe,
        focusSelectedItem: ee,
        selectedItemText: ie,
        position: u,
        isPositioned: se,
        searchRef: pe,
        children: /* @__PURE__ */ x.jsx(wa, { as: wj, allowPinchZoom: !0, children: /* @__PURE__ */ x.jsx(
          hg,
          {
            asChild: !0,
            trapped: j.open,
            onMountAutoFocus: (ne) => {
              ne.preventDefault();
            },
            onUnmountAutoFocus: _e(c, (ne) => {
              var re;
              (re = j.trigger) == null || re.focus({ preventScroll: !0 }), ne.preventDefault();
            }),
            children: /* @__PURE__ */ x.jsx(
              dg,
              {
                asChild: !0,
                disableOutsidePointerEvents: !0,
                onEscapeKeyDown: d,
                onPointerDownOutside: p,
                onFocusOutside: (ne) => ne.preventDefault(),
                onDismiss: () => j.onOpenChange(!1),
                children: /* @__PURE__ */ x.jsx(
                  ve,
                  {
                    role: "listbox",
                    id: j.contentId,
                    "data-state": j.open ? "open" : "closed",
                    dir: j.dir,
                    onContextMenu: (ne) => ne.preventDefault(),
                    ...A,
                    ...he,
                    onPlaced: () => de(!0),
                    ref: G,
                    style: {
                      // flex layout so we can place the scroll buttons properly
                      display: "flex",
                      flexDirection: "column",
                      // reset the outline by default as the content MAY get focused
                      outline: "none",
                      ...A.style
                    },
                    onKeyDown: _e(A.onKeyDown, (ne) => {
                      const re = ne.ctrlKey || ne.altKey || ne.metaKey;
                      if (ne.key === "Tab" && ne.preventDefault(), !re && ne.key.length === 1 && D(ne.key), ["ArrowUp", "ArrowDown", "Home", "End"].includes(ne.key)) {
                        let ye = W().filter((Ee) => !Ee.disabled).map((Ee) => Ee.ref.current);
                        if (["ArrowUp", "End"].includes(ne.key) && (ye = ye.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(ne.key)) {
                          const Ee = ne.target, Oe = ye.indexOf(Ee);
                          ye = ye.slice(Oe + 1);
                        }
                        setTimeout(() => ue(ye)), ne.preventDefault();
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
), Rj = /* @__PURE__ */ g.forwardRef(/* @__PURE__ */ Ge(function(r, l) {
  const { __scopeSelect: i, onPlaced: u, ...c } = r, d = Tr(ol, i), p = Js(ol, i), [m, y] = g.useState(null), [b, h] = g.useState(null), S = so(l, h), C = Zg(i), w = g.useRef(!1), E = g.useRef(!0), { viewport: R, selectedItem: T, selectedItemText: A, focusSelectedItem: j } = p, N = g.useCallback(() => {
    if (d.trigger && d.valueNode && m && b && R && T && A) {
      const G = d.trigger.getBoundingClientRect(), X = b.getBoundingClientRect(), te = d.valueNode.getBoundingClientRect(), ie = A.getBoundingClientRect();
      if (d.dir !== lj.RTL) {
        const ce = ie.left - X.left, ye = te.left - ce, Ee = G.left - ye, Oe = G.width + Ee, et = Math.max(Oe, X.width), ze = window.innerWidth - Tn, Pe = kp(ye, [
          Tn,
          // Prevents the content from going off the starting edge of the
          // viewport. It may still go off the ending edge, but this can be
          // controlled by the user since they may want to manage overflow in a
          // specific way.
          // https://github.com/radix-ui/primitives/issues/2049
          Math.max(Tn, ze - et)
        ]);
        m.style.minWidth = Oe + "px", m.style.left = Pe + "px";
      } else {
        const ce = X.right - ie.right, ye = window.innerWidth - te.right - ce, Ee = window.innerWidth - G.right - ye, Oe = G.width + Ee, et = Math.max(Oe, X.width), ze = window.innerWidth - Tn, Pe = kp(ye, [
          Tn,
          Math.max(Tn, ze - et)
        ]);
        m.style.minWidth = Oe + "px", m.style.right = Pe + "px";
      }
      const ae = C(), W = window.innerHeight - Tn * 2, se = R.scrollHeight, de = window.getComputedStyle(b), F = parseInt(de.borderTopWidth, 10), Q = parseInt(de.paddingTop, 10), Z = parseInt(de.borderBottomWidth, 10), ue = parseInt(de.paddingBottom, 10), ee = F + Q + se + ue + Z, xe = Math.min(T.offsetHeight * 5, ee), J = window.getComputedStyle(R), pe = parseInt(J.paddingTop, 10), D = parseInt(J.paddingBottom, 10), q = G.top + G.height / 2 - Tn, k = W - q, oe = T.offsetHeight / 2, ve = T.offsetTop + oe, he = F + Q + ve, ne = ee - he;
      if (he <= q) {
        const ce = ae.length > 0 && T === ae[ae.length - 1].ref.current;
        m.style.bottom = "0px";
        const ye = b.clientHeight - R.offsetTop - R.offsetHeight, Ee = Math.max(
          k,
          oe + // viewport might have padding bottom, include it to avoid a scrollable viewport
          (ce ? D : 0) + ye + Z
        ), Oe = he + Ee;
        m.style.height = Oe + "px";
      } else {
        const ce = ae.length > 0 && T === ae[0].ref.current;
        m.style.top = "0px";
        const Ee = Math.max(
          q,
          F + R.offsetTop + // viewport might have padding top, include it to avoid a scrollable viewport
          (ce ? pe : 0) + oe
        ) + ne;
        m.style.height = Ee + "px", R.scrollTop = he - q + R.offsetTop;
      }
      m.style.margin = `${Tn}px 0`, m.style.minHeight = xe + "px", m.style.maxHeight = W + "px", u == null || u(), requestAnimationFrame(() => w.current = !0);
    }
  }, [
    C,
    d.trigger,
    d.valueNode,
    m,
    b,
    R,
    T,
    A,
    d.dir,
    u
  ]);
  We(() => N(), [N]);
  const [z, $] = g.useState();
  We(() => {
    b && $(window.getComputedStyle(b).zIndex);
  }, [b]);
  const H = g.useCallback(
    (G) => {
      G && E.current === !0 && (N(), j == null || j(), E.current = !1);
    },
    [N, j]
  );
  return /* @__PURE__ */ x.jsx(
    Tj,
    {
      scope: i,
      contentWrapper: m,
      shouldExpandOnScrollRef: w,
      onScrollButtonChange: H,
      children: /* @__PURE__ */ x.jsx(
        "div",
        {
          ref: y,
          style: {
            display: "flex",
            flexDirection: "column",
            position: "fixed",
            zIndex: z
          },
          children: /* @__PURE__ */ x.jsx(
            Fo.div,
            {
              ...c,
              ref: S,
              style: {
                // When we get the height of the content, it includes borders. If we were to set
                // the height without having `boxSizing: 'border-box'` it would be too big.
                boxSizing: "border-box",
                // We need to ensure the content doesn't get taller than the wrapper
                maxHeight: "100%",
                ...c.style
              }
            }
          )
        }
      )
    }
  );
}, "SelectItemAlignedPosition")), U0 = /* @__PURE__ */ g.forwardRef(/* @__PURE__ */ Ge(function(r, l) {
  const {
    __scopeSelect: i,
    align: u = "start",
    collisionPadding: c = Tn,
    ...d
  } = r, p = Qg(i);
  return /* @__PURE__ */ x.jsx(
    jb,
    {
      ...p,
      ...d,
      ref: l,
      align: u,
      collisionPadding: c,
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
}, "SelectPopperPosition")), [Tj, Oj] = al(ol, {}), I0 = "SelectViewport", Dj = /* @__PURE__ */ g.forwardRef(
  /* @__PURE__ */ Ge(function(r, l) {
    const { __scopeSelect: i, nonce: u, ...c } = r, d = Js(I0, i), p = Oj(I0, i), m = so(l, d.onViewportChange), y = g.useRef(0);
    return /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
      /* @__PURE__ */ x.jsx(
        "style",
        {
          dangerouslySetInnerHTML: {
            __html: "[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}"
          },
          nonce: u
        }
      ),
      /* @__PURE__ */ x.jsx(Qs.Slot, { scope: i, children: /* @__PURE__ */ x.jsx(
        Fo.div,
        {
          "data-radix-select-viewport": "",
          role: "presentation",
          ...c,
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
            ...c.style
          },
          onScroll: _e(c.onScroll, (b) => {
            const h = b.currentTarget, { contentWrapper: S, shouldExpandOnScrollRef: C } = p;
            if (C != null && C.current && S) {
              const w = Math.abs(y.current - h.scrollTop);
              if (w > 0) {
                const E = window.innerHeight - Tn * 2, R = parseFloat(S.style.minHeight), T = parseFloat(S.style.height), A = Math.max(R, T);
                if (A < E) {
                  const j = A + w, N = Math.min(E, j), z = j - N;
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
), Aj = "SelectGroup", [Dz, Az] = al(Aj), Kp = "SelectItem", [Mj, JE] = al(Kp), Nj = /* @__PURE__ */ g.forwardRef(
  /* @__PURE__ */ Ge(function(r, l) {
    const {
      __scopeSelect: i,
      value: u,
      disabled: c = !1,
      textValue: d,
      ...p
    } = r, m = Tr(Kp, i), y = Js(Kp, i), b = m.value === u, [h, S] = g.useState(d ?? ""), [C, w] = g.useState(!1), E = Sn(
      (N) => {
        var z;
        return (z = y.itemRefCallback) == null ? void 0 : z.call(y, N, u, c);
      }
    ), R = so(l, E), T = Po(), A = g.useRef("touch");
    function j(N) {
      m.hasConsumerStoppedPropagationRef.current = N.isPropagationStopped(), m.onUserSelect(u), m.onOpenChange(!1);
    }
    return Ge(j, "handleSelect"), /* @__PURE__ */ x.jsx(
      Mj,
      {
        scope: i,
        value: u,
        disabled: c,
        textId: T,
        isSelected: b,
        onItemTextChange: g.useCallback((N) => {
          S((z) => z || ((N == null ? void 0 : N.textContent) ?? "").trim());
        }, []),
        children: /* @__PURE__ */ x.jsx(
          Qs.ItemSlot,
          {
            scope: i,
            value: u,
            disabled: c,
            textValue: h,
            children: /* @__PURE__ */ x.jsx(
              Fo.div,
              {
                role: "option",
                "aria-labelledby": T,
                "data-highlighted": C ? "" : void 0,
                "aria-selected": b && C,
                "data-state": b ? "checked" : "unchecked",
                "aria-disabled": c || void 0,
                "data-disabled": c ? "" : void 0,
                tabIndex: c ? void 0 : -1,
                ...p,
                ref: R,
                onFocus: _e(p.onFocus, () => w(!0)),
                onBlur: _e(p.onBlur, () => w(!1)),
                onClick: _e(p.onClick, (N) => {
                  c || A.current !== "mouse" && j(N);
                }),
                onPointerUp: _e(p.onPointerUp, (N) => {
                  c || A.current === "mouse" && j(N);
                }),
                onPointerDown: _e(p.onPointerDown, (N) => {
                  A.current = N.pointerType;
                }),
                onPointerMove: _e(p.onPointerMove, (N) => {
                  var z;
                  A.current = N.pointerType, c ? (z = y.onItemLeave) == null || z.call(y) : A.current === "mouse" && N.currentTarget.focus({ preventScroll: !0 });
                }),
                onPointerLeave: _e(p.onPointerLeave, (N) => {
                  var z;
                  N.currentTarget === document.activeElement && ((z = y.onItemLeave) == null || z.call(y));
                }),
                onKeyDown: _e(p.onKeyDown, (N) => {
                  var $;
                  c || N.target !== N.currentTarget || (($ = y.searchRef) == null ? void 0 : $.current) !== "" && N.key === " " || (aj.includes(N.key) && j(N), N.key === " " && N.preventDefault());
                })
              }
            )
          }
        )
      }
    );
  }, "SelectItem")
), ps = "SelectItemText", jj = /* @__PURE__ */ g.forwardRef(
  /* @__PURE__ */ Ge(function(r, l) {
    const { __scopeSelect: i, className: u, style: c, ...d } = r, p = Tr(ps, i), m = Js(ps, i), y = JE(ps, i), b = fj(ps, i), [h, S] = g.useState(null), C = Sn(
      (j) => {
        var N;
        return (N = m.itemTextRefCallback) == null ? void 0 : N.call(m, j, y.value, y.disabled);
      }
    ), w = so(
      l,
      S,
      y.onItemTextChange,
      C
    ), E = h == null ? void 0 : h.textContent, R = g.useMemo(
      () => /* @__PURE__ */ x.jsx("option", { value: y.value, disabled: y.disabled, children: E }, y.value),
      [y.disabled, y.value, E]
    ), { onNativeOptionAdd: T, onNativeOptionRemove: A } = b;
    return We(() => (T(R), () => A(R)), [T, A, R]), /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
      /* @__PURE__ */ x.jsx(Fo.span, { id: y.textId, ...d, ref: w }),
      y.isSelected && p.valueNode && !p.valueNodeHasChildren && !Oa(p.value) ? Ot.createPortal(d.children, p.valueNode) : null
    ] });
  }, "SelectItemText")
), zj = "SelectItemIndicator", $j = /* @__PURE__ */ g.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ge(function(r, l) {
    const { __scopeSelect: i, ...u } = r;
    return JE(zj, i).isSelected ? /* @__PURE__ */ x.jsx(Fo.span, { "aria-hidden": !0, ...u, ref: l }) : null;
  }, "SelectItemIndicator")
), Pj = "SelectBubbleInput", Lj = /* @__PURE__ */ g.forwardRef(
  // blank line to reduce diff noise
  /* @__PURE__ */ Ge(function({ __scopeSelect: r, ...l }, i) {
    const u = Tr(Pj, r), { value: c, onValueChange: d, required: p, disabled: m, name: y, autoComplete: b, form: h, userSelection: S } = u, { nativeOptions: C, nativeSelectKey: w } = u, E = g.useRef(null), R = so(i, E), T = c ?? "", A = g.useRef(T), j = g.useRef(S), N = g.useRef(!1), z = Array.from(C).some(
      ($) => ($.props.value ?? "") === ""
    );
    return g.useEffect(() => {
      const $ = E.current;
      if (!$) return;
      const H = window.HTMLSelectElement.prototype, X = Object.getOwnPropertyDescriptor(
        H,
        "value"
      ).set, te = S !== null && S !== j.current;
      j.current = S;
      const ie = A.current !== T;
      A.current = T;
      const ae = te && ie;
      if (te && !ie && S.value !== T && !S.hasConsumerStoppedPropagation && X) {
        N.current = !0;
        try {
          X.call($, S.value), $.dispatchEvent(new Event("change", { bubbles: !0 }));
        } finally {
          N.current = !1, X.call($, T);
        }
        return;
      }
      const W = ae && !S.hasConsumerStoppedPropagation;
      if (ie && X) {
        const se = new Event("change", { bubbles: W });
        X.call($, T), $.dispatchEvent(se);
      }
    }, [T, S]), /* @__PURE__ */ x.jsxs(
      Fo.select,
      {
        "aria-hidden": !0,
        required: p,
        tabIndex: -1,
        name: y,
        autoComplete: b,
        disabled: m,
        form: h,
        onChange: ($) => {
          N.current || d($.target.value);
        },
        ...l,
        style: { ...tj, ...l.style },
        ref: R,
        defaultValue: T,
        children: [
          Oa(c) && !z ? /* @__PURE__ */ x.jsx("option", { value: "" }) : null,
          Array.from(C)
        ]
      },
      w
    );
  }, "SelectBubbleInput")
);
function WE(n) {
  return typeof n == "function";
}
Ge(WE, "isFunction");
function Oa(n) {
  return n === "" || n === void 0;
}
Ge(Oa, "shouldShowPlaceholder");
function Jg(n) {
  const r = Sn(n), l = g.useRef(""), i = g.useRef(0), u = g.useCallback(
    (d) => {
      const p = l.current + d;
      r(p);
      function m(y) {
        l.current = y, window.clearTimeout(i.current), y !== "" && (i.current = window.setTimeout(() => m(""), 1e3));
      }
      Ge(m, "updateSearch"), m(p);
    },
    [r]
  ), c = g.useCallback(() => {
    l.current = "", window.clearTimeout(i.current);
  }, []);
  return g.useEffect(() => () => window.clearTimeout(i.current), []), [l, u, c];
}
Ge(Jg, "useTypeaheadSearch");
function Wg(n, r, l) {
  const u = r.length > 1 && Array.from(r).every((y) => y === r[0]) ? r[0] : r, c = l ? n.indexOf(l) : -1;
  let d = ew(n, Math.max(c, 0));
  u.length === 1 && (d = d.filter((y) => y !== l));
  const m = d.find(
    (y) => y.textValue.toLowerCase().startsWith(u.toLowerCase())
  );
  return m !== l ? m : void 0;
}
Ge(Wg, "findNextItem");
function ew(n, r) {
  return n.map((l, i) => n[(r + i) % n.length]);
}
Ge(ew, "wrapArray");
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Vj = (n) => n.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), tw = (...n) => n.filter((r, l, i) => !!r && r.trim() !== "" && i.indexOf(r) === l).join(" ").trim();
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
var Hj = {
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
const Uj = g.forwardRef(
  ({
    color: n = "currentColor",
    size: r = 24,
    strokeWidth: l = 2,
    absoluteStrokeWidth: i,
    className: u = "",
    children: c,
    iconNode: d,
    ...p
  }, m) => g.createElement(
    "svg",
    {
      ref: m,
      ...Hj,
      width: r,
      height: r,
      stroke: n,
      strokeWidth: i ? Number(l) * 24 / Number(r) : l,
      className: tw("lucide", u),
      ...p
    },
    [
      ...d.map(([y, b]) => g.createElement(y, b)),
      ...Array.isArray(c) ? c : [c]
    ]
  )
);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Nn = (n, r) => {
  const l = g.forwardRef(
    ({ className: i, ...u }, c) => g.createElement(Uj, {
      ref: c,
      iconNode: r,
      className: tw(`lucide-${Vj(n)}`, i),
      ...u
    })
  );
  return l.displayName = `${n}`, l;
};
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Ij = Nn("Check", [["path", { d: "M20 6 9 17l-5-5", key: "1gmf2c" }]]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Bj = Nn("ChevronDown", [
  ["path", { d: "m6 9 6 6 6-6", key: "qrunsl" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Gj = Nn("Ellipsis", [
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
const Fj = Nn("KeyRound", [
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
const qj = Nn("LockKeyhole", [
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
const Yj = Nn("PanelRightClose", [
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
const nw = Nn("Plus", [
  ["path", { d: "M5 12h14", key: "1ays0h" }],
  ["path", { d: "M12 5v14", key: "s699le" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const kj = Nn("RotateCw", [
  ["path", { d: "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8", key: "1p45f6" }],
  ["path", { d: "M21 3v5h-5", key: "1q7to0" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Kj = Nn("Search", [
  ["circle", { cx: "11", cy: "11", r: "8", key: "4ej97u" }],
  ["path", { d: "m21 21-4.3-4.3", key: "1qie3q" }]
]);
/**
 * @license lucide-react v0.468.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */
const Xj = Nn("Trash2", [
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
const Zj = Nn("X", [
  ["path", { d: "M18 6 6 18", key: "1bl5f8" }],
  ["path", { d: "m6 6 12 12", key: "d8bk6v" }]
]), ow = "__praxis_empty__", ap = (n) => n === "" ? ow : n, Qj = (n) => n === ow ? "" : n;
function Ht(n) {
  return null;
}
function rw(n) {
  const r = [];
  return ai.Children.forEach(n, (l) => {
    if (g.isValidElement(l)) {
      if (l.type === ai.Fragment) {
        r.push(...rw(l.props.children));
        return;
      }
      if (l.type === Ht || l.type === "option") {
        const i = l.props, u = i.value === void 0 ? "" : String(i.value);
        r.push({ value: u, label: i.children ?? u, disabled: i.disabled });
      }
    }
  }), r;
}
const at = ai.forwardRef(
  function({ className: r = "", variant: l = "secondary", ...i }, u) {
    return /* @__PURE__ */ x.jsx("button", { ref: u, className: `ps-button ps-button--${l} ${r}`, ...i });
  }
);
function fi({ className: n = "", ...r }) {
  return /* @__PURE__ */ x.jsx("input", { className: `ps-input ${n}`, ...r });
}
function Ns({
  id: n,
  name: r,
  value: l,
  defaultValue: i,
  placeholder: u,
  disabled: c,
  required: d,
  className: p = "",
  "aria-label": m,
  "aria-labelledby": y,
  "aria-describedby": b,
  "aria-invalid": h,
  onValueChange: S,
  onChange: C,
  children: w
}) {
  const E = rw(w), R = l === void 0 ? void 0 : ap(String(l)), T = i === void 0 ? void 0 : ap(String(i));
  function A(j) {
    const N = Qj(j);
    S == null || S(N), C == null || C({ target: { value: N }, currentTarget: { value: N } });
  }
  return /* @__PURE__ */ x.jsxs(dj, { name: r, value: R, defaultValue: T, disabled: c, required: d, onValueChange: A, children: [
    /* @__PURE__ */ x.jsxs(
      gj,
      {
        id: n,
        className: `ps-input ps-select-trigger ${p}`.trim(),
        "aria-label": m,
        "aria-labelledby": y,
        "aria-describedby": b,
        "aria-invalid": h,
        children: [
          /* @__PURE__ */ x.jsx(vj, { placeholder: u }),
          /* @__PURE__ */ x.jsx(hj, { className: "ps-select-icon", children: /* @__PURE__ */ x.jsx(Bj, { "aria-hidden": "true", size: 15 }) })
        ]
      }
    ),
    /* @__PURE__ */ x.jsx(bj, { children: /* @__PURE__ */ x.jsx(Cj, { className: "ps-select-content", position: "popper", sideOffset: 4, children: /* @__PURE__ */ x.jsx(Dj, { className: "ps-select-viewport", children: E.map((j) => {
      const N = ap(j.value);
      return /* @__PURE__ */ x.jsxs(Nj, { value: N, disabled: j.disabled, className: "ps-select-item", children: [
        /* @__PURE__ */ x.jsx(jj, { children: j.label }),
        /* @__PURE__ */ x.jsx($j, { className: "ps-select-item-indicator", children: /* @__PURE__ */ x.jsx(Ij, { "aria-hidden": "true", size: 14 }) })
      ] }, N);
    }) }) }) })
  ] });
}
function ws({ tone: n, children: r }) {
  return /* @__PURE__ */ x.jsx("span", { className: `ps-badge ps-badge--${n}`, children: r });
}
const em = AN, Jj = sN, Wj = pN;
function tm({ title: n, description: r, closeLabel: l, kind: i = "modal", children: u }) {
  return /* @__PURE__ */ x.jsxs(NN, { children: [
    /* @__PURE__ */ x.jsx(jN, { className: "ps-overlay" }),
    /* @__PURE__ */ x.jsxs(PN, { className: i === "drawer" ? "ps-drawer" : "ps-modal", children: [
      /* @__PURE__ */ x.jsxs("div", { className: "ps-dialog-heading", children: [
        /* @__PURE__ */ x.jsxs("div", { children: [
          /* @__PURE__ */ x.jsx(HN, { children: n }),
          /* @__PURE__ */ x.jsx(UN, { children: r })
        ] }),
        /* @__PURE__ */ x.jsx(BN, { className: "ps-icon-button", "aria-label": l, children: /* @__PURE__ */ x.jsx(Zj, { "aria-hidden": "true", size: 18 }) })
      ] }),
      /* @__PURE__ */ x.jsx("div", { className: "ps-dialog-body", children: u })
    ] })
  ] });
}
function e3({ title: n, description: r, children: l }) {
  return /* @__PURE__ */ x.jsxs(cN, { children: [
    /* @__PURE__ */ x.jsx(fN, { className: "ps-overlay" }),
    /* @__PURE__ */ x.jsxs(dN, { className: "ps-alert", children: [
      /* @__PURE__ */ x.jsx(gN, { children: n }),
      /* @__PURE__ */ x.jsx(mN, { children: r }),
      l
    ] })
  ] });
}
let gs = 0;
function t3({ open: n, title: r, description: l, collapseLabel: i, onClose: u, children: c }) {
  const d = g.useRef(null), [p, m] = g.useState(!1);
  g.useEffect(() => {
    if (!n) return;
    gs += 1, document.documentElement.dataset.praxisInspectorOpen = "true";
    function h(S) {
      S.key === "Escape" && (document.querySelector('[role="dialog"], [role="alertdialog"]') || u());
    }
    return window.addEventListener("keydown", h), () => {
      window.removeEventListener("keydown", h), gs = Math.max(0, gs - 1), gs === 0 && delete document.documentElement.dataset.praxisInspectorOpen;
    };
  }, [n, u]);
  function y(h) {
    var R;
    h.preventDefault();
    const S = h.clientX, C = ((R = d.current) == null ? void 0 : R.getBoundingClientRect().width) || 460;
    m(!0);
    function w(T) {
      const A = Math.min(720, Math.max(340, Math.round(C + (S - T.clientX))));
      document.documentElement.style.setProperty("--praxis-inspector-width", `${A}px`);
    }
    function E() {
      m(!1), window.removeEventListener("mousemove", w), window.removeEventListener("mouseup", E);
    }
    window.addEventListener("mousemove", w), window.addEventListener("mouseup", E);
  }
  function b() {
    document.documentElement.style.setProperty("--praxis-inspector-width", "460px");
  }
  return !n || typeof document > "u" ? null : Ot.createPortal(
    /* @__PURE__ */ x.jsxs("aside", { ref: d, className: "praxis-inspector-pane ps-inspector", role: "complementary", "aria-label": r, children: [
      /* @__PURE__ */ x.jsx(
        "div",
        {
          className: "praxis-inspector-resizer",
          role: "separator",
          "aria-orientation": "vertical",
          "data-resizing": p ? "true" : void 0,
          onMouseDown: y,
          onDoubleClick: b
        }
      ),
      /* @__PURE__ */ x.jsxs("div", { className: "ps-dialog-heading", children: [
        /* @__PURE__ */ x.jsxs("div", { children: [
          /* @__PURE__ */ x.jsx("h2", { children: r }),
          l ? /* @__PURE__ */ x.jsx("p", { children: l }) : null
        ] }),
        /* @__PURE__ */ x.jsxs("button", { type: "button", className: "ps-collapse-btn", onClick: u, "aria-label": i, children: [
          /* @__PURE__ */ x.jsx(Yj, { "aria-hidden": "true", size: 16 }),
          /* @__PURE__ */ x.jsx("span", { children: i })
        ] })
      ] }),
      /* @__PURE__ */ x.jsx("div", { className: "ps-dialog-body", children: c })
    ] }),
    document.body
  );
}
function n3({ actions: n, moreLabel: r, maxInline: l = 3 }) {
  const [i, u] = g.useState(!1), c = n.slice(0, l), d = n.slice(l);
  return g.useEffect(() => {
    if (!i) return;
    function p(m) {
      m.target instanceof Element && m.target.closest(".ps-row-actions-menu") || u(!1);
    }
    return window.addEventListener("scroll", p, !0), () => window.removeEventListener("scroll", p, !0);
  }, [i]), /* @__PURE__ */ x.jsxs(
    "div",
    {
      className: "ps-row-actions",
      onClick: (p) => p.stopPropagation(),
      onKeyDown: (p) => {
        (p.key === "Enter" || p.key === " ") && p.stopPropagation();
      },
      children: [
        c.map((p) => /* @__PURE__ */ x.jsx(
          "button",
          {
            type: "button",
            disabled: p.disabled,
            className: `ps-row-action-btn${p.variant && p.variant !== "default" ? ` ps-row-action-btn--${p.variant}` : ""}`,
            onClick: (m) => {
              m.stopPropagation(), p.onClick();
            },
            children: p.label
          },
          p.key
        )),
        d.length > 0 && /* @__PURE__ */ x.jsxs(F2, { modal: !1, open: i, onOpenChange: u, children: [
          /* @__PURE__ */ x.jsx(Y2, { asChild: !0, children: /* @__PURE__ */ x.jsx("button", { type: "button", className: "ps-row-action-btn ps-row-action-btn--icon", "aria-label": r, children: /* @__PURE__ */ x.jsx(Gj, { "aria-hidden": "true", size: 15 }) }) }),
          /* @__PURE__ */ x.jsx(k2, { children: /* @__PURE__ */ x.jsx(X2, { className: "ps-row-actions-menu", align: "end", sideOffset: 4, collisionPadding: 8, children: d.map((p) => /* @__PURE__ */ x.jsx(
            Z2,
            {
              disabled: p.disabled,
              className: `ps-row-actions-item${p.variant === "danger" ? " ps-row-actions-item--danger" : ""}`,
              onSelect: () => p.onClick(),
              children: p.label
            },
            p.key
          )) }) })
        ] })
      ]
    }
  );
}
function o3({ className: n = "", ...r }) {
  return /* @__PURE__ */ x.jsx("input", { ...r, type: "checkbox", className: `praxis-check ${n}`.trim() });
}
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
function xr(n, r) {
  return typeof n == "function" ? n(r) : n;
}
function en(n, r) {
  return (l) => {
    r.setState((i) => ({
      ...i,
      [n]: xr(l, i[n])
    }));
  };
}
function Ws(n) {
  return n instanceof Function;
}
function r3(n) {
  return Array.isArray(n) && n.every((r) => typeof r == "number");
}
function l3(n, r) {
  const l = [], i = (u) => {
    u.forEach((c) => {
      l.push(c);
      const d = r(c);
      d != null && d.length && i(d);
    });
  };
  return i(n), l;
}
function be(n, r, l) {
  let i = [], u;
  return (c) => {
    let d;
    l.key && l.debug && (d = Date.now());
    const p = n(c);
    if (!(p.length !== i.length || p.some((b, h) => i[h] !== b)))
      return u;
    i = p;
    let y;
    if (l.key && l.debug && (y = Date.now()), u = r(...p), l == null || l.onChange == null || l.onChange(u), l.key && l.debug && l != null && l.debug()) {
      const b = Math.round((Date.now() - d) * 100) / 100, h = Math.round((Date.now() - y) * 100) / 100, S = h / 16, C = (w, E) => {
        for (w = String(w); w.length < E; )
          w = " " + w;
        return w;
      };
      console.info(`%c⏱ ${C(h, 5)} /${C(b, 5)} ms`, `
            font-size: .6rem;
            font-weight: bold;
            color: hsl(${Math.max(0, Math.min(120 - 120 * S, 120))}deg 100% 31%);`, l == null ? void 0 : l.key);
    }
    return u;
  };
}
function Ce(n, r, l, i) {
  return {
    debug: () => {
      var u;
      return (u = n == null ? void 0 : n.debugAll) != null ? u : n[r];
    },
    key: !1,
    onChange: i
  };
}
function i3(n, r, l, i) {
  const u = () => {
    var d;
    return (d = c.getValue()) != null ? d : n.options.renderFallbackValue;
  }, c = {
    id: `${r.id}_${l.id}`,
    row: r,
    column: l,
    getValue: () => r.getValue(i),
    renderValue: u,
    getContext: be(() => [n, l, r, c], (d, p, m, y) => ({
      table: d,
      column: p,
      row: m,
      cell: y,
      getValue: y.getValue,
      renderValue: y.renderValue
    }), Ce(n.options, "debugCells"))
  };
  return n._features.forEach((d) => {
    d.createCell == null || d.createCell(c, l, r, n);
  }, {}), c;
}
function a3(n, r, l, i) {
  var u, c;
  const p = {
    ...n._getDefaultColumnDef(),
    ...r
  }, m = p.accessorKey;
  let y = (u = (c = p.id) != null ? c : m ? typeof String.prototype.replaceAll == "function" ? m.replaceAll(".", "_") : m.replace(/\./g, "_") : void 0) != null ? u : typeof p.header == "string" ? p.header : void 0, b;
  if (p.accessorFn ? b = p.accessorFn : m && (m.includes(".") ? b = (S) => {
    let C = S;
    for (const E of m.split(".")) {
      var w;
      C = (w = C) == null ? void 0 : w[E];
    }
    return C;
  } : b = (S) => S[p.accessorKey]), !y)
    throw new Error();
  let h = {
    id: `${String(y)}`,
    accessorFn: b,
    parent: i,
    depth: l,
    columnDef: p,
    columns: [],
    getFlatColumns: be(() => [!0], () => {
      var S;
      return [h, ...(S = h.columns) == null ? void 0 : S.flatMap((C) => C.getFlatColumns())];
    }, Ce(n.options, "debugColumns")),
    getLeafColumns: be(() => [n._getOrderColumnsFn()], (S) => {
      var C;
      if ((C = h.columns) != null && C.length) {
        let w = h.columns.flatMap((E) => E.getLeafColumns());
        return S(w);
      }
      return [h];
    }, Ce(n.options, "debugColumns"))
  };
  for (const S of n._features)
    S.createColumn == null || S.createColumn(h, n);
  return h;
}
const Tt = "debugHeaders";
function B0(n, r, l) {
  var i;
  let c = {
    id: (i = l.id) != null ? i : r.id,
    column: r,
    index: l.index,
    isPlaceholder: !!l.isPlaceholder,
    placeholderId: l.placeholderId,
    depth: l.depth,
    subHeaders: [],
    colSpan: 0,
    rowSpan: 0,
    headerGroup: null,
    getLeafHeaders: () => {
      const d = [], p = (m) => {
        m.subHeaders && m.subHeaders.length && m.subHeaders.map(p), d.push(m);
      };
      return p(c), d;
    },
    getContext: () => ({
      table: n,
      header: c,
      column: r
    })
  };
  return n._features.forEach((d) => {
    d.createHeader == null || d.createHeader(c, n);
  }), c;
}
const u3 = {
  createTable: (n) => {
    n.getHeaderGroups = be(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.left, n.getState().columnPinning.right], (r, l, i, u) => {
      var c, d;
      const p = (c = i == null ? void 0 : i.map((h) => l.find((S) => S.id === h)).filter(Boolean)) != null ? c : [], m = (d = u == null ? void 0 : u.map((h) => l.find((S) => S.id === h)).filter(Boolean)) != null ? d : [], y = l.filter((h) => !(i != null && i.includes(h.id)) && !(u != null && u.includes(h.id)));
      return ms(r, [...p, ...y, ...m], n);
    }, Ce(n.options, Tt)), n.getCenterHeaderGroups = be(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.left, n.getState().columnPinning.right], (r, l, i, u) => (l = l.filter((c) => !(i != null && i.includes(c.id)) && !(u != null && u.includes(c.id))), ms(r, l, n, "center")), Ce(n.options, Tt)), n.getLeftHeaderGroups = be(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.left], (r, l, i) => {
      var u;
      const c = (u = i == null ? void 0 : i.map((d) => l.find((p) => p.id === d)).filter(Boolean)) != null ? u : [];
      return ms(r, c, n, "left");
    }, Ce(n.options, Tt)), n.getRightHeaderGroups = be(() => [n.getAllColumns(), n.getVisibleLeafColumns(), n.getState().columnPinning.right], (r, l, i) => {
      var u;
      const c = (u = i == null ? void 0 : i.map((d) => l.find((p) => p.id === d)).filter(Boolean)) != null ? u : [];
      return ms(r, c, n, "right");
    }, Ce(n.options, Tt)), n.getFooterGroups = be(() => [n.getHeaderGroups()], (r) => [...r].reverse(), Ce(n.options, Tt)), n.getLeftFooterGroups = be(() => [n.getLeftHeaderGroups()], (r) => [...r].reverse(), Ce(n.options, Tt)), n.getCenterFooterGroups = be(() => [n.getCenterHeaderGroups()], (r) => [...r].reverse(), Ce(n.options, Tt)), n.getRightFooterGroups = be(() => [n.getRightHeaderGroups()], (r) => [...r].reverse(), Ce(n.options, Tt)), n.getFlatHeaders = be(() => [n.getHeaderGroups()], (r) => r.map((l) => l.headers).flat(), Ce(n.options, Tt)), n.getLeftFlatHeaders = be(() => [n.getLeftHeaderGroups()], (r) => r.map((l) => l.headers).flat(), Ce(n.options, Tt)), n.getCenterFlatHeaders = be(() => [n.getCenterHeaderGroups()], (r) => r.map((l) => l.headers).flat(), Ce(n.options, Tt)), n.getRightFlatHeaders = be(() => [n.getRightHeaderGroups()], (r) => r.map((l) => l.headers).flat(), Ce(n.options, Tt)), n.getCenterLeafHeaders = be(() => [n.getCenterFlatHeaders()], (r) => r.filter((l) => {
      var i;
      return !((i = l.subHeaders) != null && i.length);
    }), Ce(n.options, Tt)), n.getLeftLeafHeaders = be(() => [n.getLeftFlatHeaders()], (r) => r.filter((l) => {
      var i;
      return !((i = l.subHeaders) != null && i.length);
    }), Ce(n.options, Tt)), n.getRightLeafHeaders = be(() => [n.getRightFlatHeaders()], (r) => r.filter((l) => {
      var i;
      return !((i = l.subHeaders) != null && i.length);
    }), Ce(n.options, Tt)), n.getLeafHeaders = be(() => [n.getLeftHeaderGroups(), n.getCenterHeaderGroups(), n.getRightHeaderGroups()], (r, l, i) => {
      var u, c, d, p, m, y;
      return [...(u = (c = r[0]) == null ? void 0 : c.headers) != null ? u : [], ...(d = (p = l[0]) == null ? void 0 : p.headers) != null ? d : [], ...(m = (y = i[0]) == null ? void 0 : y.headers) != null ? m : []].map((b) => b.getLeafHeaders()).flat();
    }, Ce(n.options, Tt));
  }
};
function ms(n, r, l, i) {
  var u, c;
  let d = 0;
  const p = function(S, C) {
    C === void 0 && (C = 1), d = Math.max(d, C), S.filter((w) => w.getIsVisible()).forEach((w) => {
      var E;
      (E = w.columns) != null && E.length && p(w.columns, C + 1);
    }, 0);
  };
  p(n);
  let m = [];
  const y = (S, C) => {
    const w = {
      depth: C,
      id: [i, `${C}`].filter(Boolean).join("_"),
      headers: []
    }, E = [];
    S.forEach((R) => {
      const T = [...E].reverse()[0], A = R.column.depth === w.depth;
      let j, N = !1;
      if (A && R.column.parent ? j = R.column.parent : (j = R.column, N = !0), T && (T == null ? void 0 : T.column) === j)
        T.subHeaders.push(R);
      else {
        const z = B0(l, j, {
          id: [i, C, j.id, R == null ? void 0 : R.id].filter(Boolean).join("_"),
          isPlaceholder: N,
          placeholderId: N ? `${E.filter(($) => $.column === j).length}` : void 0,
          depth: C,
          index: E.length
        });
        z.subHeaders.push(R), E.push(z);
      }
      w.headers.push(R), R.headerGroup = w;
    }), m.push(w), C > 0 && y(E, C - 1);
  }, b = r.map((S, C) => B0(l, S, {
    depth: d,
    index: C
  }));
  y(b, d - 1), m.reverse();
  const h = (S) => S.filter((w) => w.column.getIsVisible()).map((w) => {
    let E = 0, R = 0, T = [0];
    w.subHeaders && w.subHeaders.length ? (T = [], h(w.subHeaders).forEach((j) => {
      let {
        colSpan: N,
        rowSpan: z
      } = j;
      E += N, T.push(z);
    })) : E = 1;
    const A = Math.min(...T);
    return R = R + A, w.colSpan = E, w.rowSpan = R, {
      colSpan: E,
      rowSpan: R
    };
  });
  return h((u = (c = m[0]) == null ? void 0 : c.headers) != null ? u : []), m;
}
const s3 = (n, r, l, i, u, c, d) => {
  let p = {
    id: r,
    index: i,
    original: l,
    depth: u,
    parentId: d,
    _valuesCache: {},
    _uniqueValuesCache: {},
    getValue: (m) => {
      if (p._valuesCache.hasOwnProperty(m))
        return p._valuesCache[m];
      const y = n.getColumn(m);
      if (y != null && y.accessorFn)
        return p._valuesCache[m] = y.accessorFn(p.original, i), p._valuesCache[m];
    },
    getUniqueValues: (m) => {
      if (p._uniqueValuesCache.hasOwnProperty(m))
        return p._uniqueValuesCache[m];
      const y = n.getColumn(m);
      if (y != null && y.accessorFn)
        return y.columnDef.getUniqueValues ? (p._uniqueValuesCache[m] = y.columnDef.getUniqueValues(p.original, i), p._uniqueValuesCache[m]) : (p._uniqueValuesCache[m] = [p.getValue(m)], p._uniqueValuesCache[m]);
    },
    renderValue: (m) => {
      var y;
      return (y = p.getValue(m)) != null ? y : n.options.renderFallbackValue;
    },
    subRows: [],
    getLeafRows: () => l3(p.subRows, (m) => m.subRows),
    getParentRow: () => p.parentId ? n.getRow(p.parentId, !0) : void 0,
    getParentRows: () => {
      let m = [], y = p;
      for (; ; ) {
        const b = y.getParentRow();
        if (!b) break;
        m.push(b), y = b;
      }
      return m.reverse();
    },
    getAllCells: be(() => [n.getAllLeafColumns()], (m) => m.map((y) => i3(n, p, y, y.id)), Ce(n.options, "debugRows")),
    _getAllCellsByColumnId: be(() => [p.getAllCells()], (m) => m.reduce((y, b) => (y[b.column.id] = b, y), {}), Ce(n.options, "debugRows"))
  };
  for (let m = 0; m < n._features.length; m++) {
    const y = n._features[m];
    y == null || y.createRow == null || y.createRow(p, n);
  }
  return p;
}, c3 = {
  createColumn: (n, r) => {
    n._getFacetedRowModel = r.options.getFacetedRowModel && r.options.getFacetedRowModel(r, n.id), n.getFacetedRowModel = () => n._getFacetedRowModel ? n._getFacetedRowModel() : r.getPreFilteredRowModel(), n._getFacetedUniqueValues = r.options.getFacetedUniqueValues && r.options.getFacetedUniqueValues(r, n.id), n.getFacetedUniqueValues = () => n._getFacetedUniqueValues ? n._getFacetedUniqueValues() : /* @__PURE__ */ new Map(), n._getFacetedMinMaxValues = r.options.getFacetedMinMaxValues && r.options.getFacetedMinMaxValues(r, n.id), n.getFacetedMinMaxValues = () => {
      if (n._getFacetedMinMaxValues)
        return n._getFacetedMinMaxValues();
    };
  }
}, lw = (n, r, l) => {
  var i, u;
  const c = l == null || (i = l.toString()) == null ? void 0 : i.toLowerCase();
  return !!(!((u = n.getValue(r)) == null || (u = u.toString()) == null || (u = u.toLowerCase()) == null) && u.includes(c));
};
lw.autoRemove = (n) => On(n);
const iw = (n, r, l) => {
  var i;
  return !!(!((i = n.getValue(r)) == null || (i = i.toString()) == null) && i.includes(l));
};
iw.autoRemove = (n) => On(n);
const aw = (n, r, l) => {
  var i;
  return ((i = n.getValue(r)) == null || (i = i.toString()) == null ? void 0 : i.toLowerCase()) === (l == null ? void 0 : l.toLowerCase());
};
aw.autoRemove = (n) => On(n);
const uw = (n, r, l) => {
  var i;
  return (i = n.getValue(r)) == null ? void 0 : i.includes(l);
};
uw.autoRemove = (n) => On(n);
const sw = (n, r, l) => !l.some((i) => {
  var u;
  return !((u = n.getValue(r)) != null && u.includes(i));
});
sw.autoRemove = (n) => On(n) || !(n != null && n.length);
const cw = (n, r, l) => l.some((i) => {
  var u;
  return (u = n.getValue(r)) == null ? void 0 : u.includes(i);
});
cw.autoRemove = (n) => On(n) || !(n != null && n.length);
const fw = (n, r, l) => n.getValue(r) === l;
fw.autoRemove = (n) => On(n);
const dw = (n, r, l) => n.getValue(r) == l;
dw.autoRemove = (n) => On(n);
const nm = (n, r, l) => {
  let [i, u] = l;
  const c = n.getValue(r);
  return c >= i && c <= u;
};
nm.resolveFilterValue = (n) => {
  let [r, l] = n, i = typeof r != "number" ? parseFloat(r) : r, u = typeof l != "number" ? parseFloat(l) : l, c = r === null || Number.isNaN(i) ? -1 / 0 : i, d = l === null || Number.isNaN(u) ? 1 / 0 : u;
  if (c > d) {
    const p = c;
    c = d, d = p;
  }
  return [c, d];
};
nm.autoRemove = (n) => On(n) || On(n[0]) && On(n[1]);
const Do = {
  includesString: lw,
  includesStringSensitive: iw,
  equalsString: aw,
  arrIncludes: uw,
  arrIncludesAll: sw,
  arrIncludesSome: cw,
  equals: fw,
  weakEquals: dw,
  inNumberRange: nm
};
function On(n) {
  return n == null || n === "";
}
const f3 = {
  getDefaultColumnDef: () => ({
    filterFn: "auto"
  }),
  getInitialState: (n) => ({
    columnFilters: [],
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnFiltersChange: en("columnFilters", n),
    filterFromLeafRows: !1,
    maxLeafRowFilterDepth: 100
  }),
  createColumn: (n, r) => {
    n.getAutoFilterFn = () => {
      const l = r.getCoreRowModel().flatRows[0], i = l == null ? void 0 : l.getValue(n.id);
      return typeof i == "string" ? Do.includesString : typeof i == "number" ? Do.inNumberRange : typeof i == "boolean" || i !== null && typeof i == "object" ? Do.equals : Array.isArray(i) ? Do.arrIncludes : Do.weakEquals;
    }, n.getFilterFn = () => {
      var l, i;
      return Ws(n.columnDef.filterFn) ? n.columnDef.filterFn : n.columnDef.filterFn === "auto" ? n.getAutoFilterFn() : (
        // @ts-ignore
        (l = (i = r.options.filterFns) == null ? void 0 : i[n.columnDef.filterFn]) != null ? l : Do[n.columnDef.filterFn]
      );
    }, n.getCanFilter = () => {
      var l, i, u;
      return ((l = n.columnDef.enableColumnFilter) != null ? l : !0) && ((i = r.options.enableColumnFilters) != null ? i : !0) && ((u = r.options.enableFilters) != null ? u : !0) && !!n.accessorFn;
    }, n.getIsFiltered = () => n.getFilterIndex() > -1, n.getFilterValue = () => {
      var l;
      return (l = r.getState().columnFilters) == null || (l = l.find((i) => i.id === n.id)) == null ? void 0 : l.value;
    }, n.getFilterIndex = () => {
      var l, i;
      return (l = (i = r.getState().columnFilters) == null ? void 0 : i.findIndex((u) => u.id === n.id)) != null ? l : -1;
    }, n.setFilterValue = (l) => {
      r.setColumnFilters((i) => {
        const u = n.getFilterFn(), c = i == null ? void 0 : i.find((b) => b.id === n.id), d = xr(l, c ? c.value : void 0);
        if (G0(u, d, n)) {
          var p;
          return (p = i == null ? void 0 : i.filter((b) => b.id !== n.id)) != null ? p : [];
        }
        const m = {
          id: n.id,
          value: d
        };
        if (c) {
          var y;
          return (y = i == null ? void 0 : i.map((b) => b.id === n.id ? m : b)) != null ? y : [];
        }
        return i != null && i.length ? [...i, m] : [m];
      });
    };
  },
  createRow: (n, r) => {
    n.columnFilters = {}, n.columnFiltersMeta = {};
  },
  createTable: (n) => {
    n.setColumnFilters = (r) => {
      const l = n.getAllLeafColumns(), i = (u) => {
        var c;
        return (c = xr(r, u)) == null ? void 0 : c.filter((d) => {
          const p = l.find((m) => m.id === d.id);
          if (p) {
            const m = p.getFilterFn();
            if (G0(m, d.value, p))
              return !1;
          }
          return !0;
        });
      };
      n.options.onColumnFiltersChange == null || n.options.onColumnFiltersChange(i);
    }, n.resetColumnFilters = (r) => {
      var l, i;
      n.setColumnFilters(r ? [] : (l = (i = n.initialState) == null ? void 0 : i.columnFilters) != null ? l : []);
    }, n.getPreFilteredRowModel = () => n.getCoreRowModel(), n.getFilteredRowModel = () => (!n._getFilteredRowModel && n.options.getFilteredRowModel && (n._getFilteredRowModel = n.options.getFilteredRowModel(n)), n.options.manualFiltering || !n._getFilteredRowModel ? n.getPreFilteredRowModel() : n._getFilteredRowModel());
  }
};
function G0(n, r, l) {
  return (n && n.autoRemove ? n.autoRemove(r, l) : !1) || typeof r > "u" || typeof r == "string" && !r;
}
const d3 = (n, r, l) => l.reduce((i, u) => {
  const c = u.getValue(n);
  return i + (typeof c == "number" ? c : 0);
}, 0), p3 = (n, r, l) => {
  let i;
  return l.forEach((u) => {
    const c = u.getValue(n);
    c != null && (i > c || i === void 0 && c >= c) && (i = c);
  }), i;
}, g3 = (n, r, l) => {
  let i;
  return l.forEach((u) => {
    const c = u.getValue(n);
    c != null && (i < c || i === void 0 && c >= c) && (i = c);
  }), i;
}, m3 = (n, r, l) => {
  let i, u;
  return l.forEach((c) => {
    const d = c.getValue(n);
    d != null && (i === void 0 ? d >= d && (i = u = d) : (i > d && (i = d), u < d && (u = d)));
  }), [i, u];
}, v3 = (n, r) => {
  let l = 0, i = 0;
  if (r.forEach((u) => {
    let c = u.getValue(n);
    c != null && (c = +c) >= c && (++l, i += c);
  }), l) return i / l;
}, h3 = (n, r) => {
  if (!r.length)
    return;
  const l = r.map((c) => c.getValue(n));
  if (!r3(l))
    return;
  if (l.length === 1)
    return l[0];
  const i = Math.floor(l.length / 2), u = l.sort((c, d) => c - d);
  return l.length % 2 !== 0 ? u[i] : (u[i - 1] + u[i]) / 2;
}, y3 = (n, r) => Array.from(new Set(r.map((l) => l.getValue(n))).values()), S3 = (n, r) => new Set(r.map((l) => l.getValue(n))).size, x3 = (n, r) => r.length, up = {
  sum: d3,
  min: p3,
  max: g3,
  extent: m3,
  mean: v3,
  median: h3,
  unique: y3,
  uniqueCount: S3,
  count: x3
}, b3 = {
  getDefaultColumnDef: () => ({
    aggregatedCell: (n) => {
      var r, l;
      return (r = (l = n.getValue()) == null || l.toString == null ? void 0 : l.toString()) != null ? r : null;
    },
    aggregationFn: "auto"
  }),
  getInitialState: (n) => ({
    grouping: [],
    ...n
  }),
  getDefaultOptions: (n) => ({
    onGroupingChange: en("grouping", n),
    groupedColumnMode: "reorder"
  }),
  createColumn: (n, r) => {
    n.toggleGrouping = () => {
      r.setGrouping((l) => l != null && l.includes(n.id) ? l.filter((i) => i !== n.id) : [...l ?? [], n.id]);
    }, n.getCanGroup = () => {
      var l, i;
      return ((l = n.columnDef.enableGrouping) != null ? l : !0) && ((i = r.options.enableGrouping) != null ? i : !0) && (!!n.accessorFn || !!n.columnDef.getGroupingValue);
    }, n.getIsGrouped = () => {
      var l;
      return (l = r.getState().grouping) == null ? void 0 : l.includes(n.id);
    }, n.getGroupedIndex = () => {
      var l;
      return (l = r.getState().grouping) == null ? void 0 : l.indexOf(n.id);
    }, n.getToggleGroupingHandler = () => {
      const l = n.getCanGroup();
      return () => {
        l && n.toggleGrouping();
      };
    }, n.getAutoAggregationFn = () => {
      const l = r.getCoreRowModel().flatRows[0], i = l == null ? void 0 : l.getValue(n.id);
      if (typeof i == "number")
        return up.sum;
      if (Object.prototype.toString.call(i) === "[object Date]")
        return up.extent;
    }, n.getAggregationFn = () => {
      var l, i;
      if (!n)
        throw new Error();
      return Ws(n.columnDef.aggregationFn) ? n.columnDef.aggregationFn : n.columnDef.aggregationFn === "auto" ? n.getAutoAggregationFn() : (l = (i = r.options.aggregationFns) == null ? void 0 : i[n.columnDef.aggregationFn]) != null ? l : up[n.columnDef.aggregationFn];
    };
  },
  createTable: (n) => {
    n.setGrouping = (r) => n.options.onGroupingChange == null ? void 0 : n.options.onGroupingChange(r), n.resetGrouping = (r) => {
      var l, i;
      n.setGrouping(r ? [] : (l = (i = n.initialState) == null ? void 0 : i.grouping) != null ? l : []);
    }, n.getPreGroupedRowModel = () => n.getFilteredRowModel(), n.getGroupedRowModel = () => (!n._getGroupedRowModel && n.options.getGroupedRowModel && (n._getGroupedRowModel = n.options.getGroupedRowModel(n)), n.options.manualGrouping || !n._getGroupedRowModel ? n.getPreGroupedRowModel() : n._getGroupedRowModel());
  },
  createRow: (n, r) => {
    n.getIsGrouped = () => !!n.groupingColumnId, n.getGroupingValue = (l) => {
      if (n._groupingValuesCache.hasOwnProperty(l))
        return n._groupingValuesCache[l];
      const i = r.getColumn(l);
      return i != null && i.columnDef.getGroupingValue ? (n._groupingValuesCache[l] = i.columnDef.getGroupingValue(n.original), n._groupingValuesCache[l]) : n.getValue(l);
    }, n._groupingValuesCache = {};
  },
  createCell: (n, r, l, i) => {
    n.getIsGrouped = () => r.getIsGrouped() && r.id === l.groupingColumnId, n.getIsPlaceholder = () => !n.getIsGrouped() && r.getIsGrouped(), n.getIsAggregated = () => {
      var u;
      return !n.getIsGrouped() && !n.getIsPlaceholder() && !!((u = l.subRows) != null && u.length);
    };
  }
};
function C3(n, r, l) {
  if (!(r != null && r.length) || !l)
    return n;
  const i = n.filter((c) => !r.includes(c.id));
  return l === "remove" ? i : [...r.map((c) => n.find((d) => d.id === c)).filter(Boolean), ...i];
}
const E3 = {
  getInitialState: (n) => ({
    columnOrder: [],
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnOrderChange: en("columnOrder", n)
  }),
  createColumn: (n, r) => {
    n.getIndex = be((l) => [ga(r, l)], (l) => l.findIndex((i) => i.id === n.id), Ce(r.options, "debugColumns")), n.getIsFirstColumn = (l) => {
      var i;
      return ((i = ga(r, l)[0]) == null ? void 0 : i.id) === n.id;
    }, n.getIsLastColumn = (l) => {
      var i;
      const u = ga(r, l);
      return ((i = u[u.length - 1]) == null ? void 0 : i.id) === n.id;
    };
  },
  createTable: (n) => {
    n.setColumnOrder = (r) => n.options.onColumnOrderChange == null ? void 0 : n.options.onColumnOrderChange(r), n.resetColumnOrder = (r) => {
      var l;
      n.setColumnOrder(r ? [] : (l = n.initialState.columnOrder) != null ? l : []);
    }, n._getOrderColumnsFn = be(() => [n.getState().columnOrder, n.getState().grouping, n.options.groupedColumnMode], (r, l, i) => (u) => {
      let c = [];
      if (!(r != null && r.length))
        c = u;
      else {
        const d = [...r], p = [...u];
        for (; p.length && d.length; ) {
          const m = d.shift(), y = p.findIndex((b) => b.id === m);
          y > -1 && c.push(p.splice(y, 1)[0]);
        }
        c = [...c, ...p];
      }
      return C3(c, l, i);
    }, Ce(n.options, "debugTable"));
  }
}, sp = () => ({
  left: [],
  right: []
}), w3 = {
  getInitialState: (n) => ({
    columnPinning: sp(),
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnPinningChange: en("columnPinning", n)
  }),
  createColumn: (n, r) => {
    n.pin = (l) => {
      const i = n.getLeafColumns().map((u) => u.id).filter(Boolean);
      r.setColumnPinning((u) => {
        var c, d;
        if (l === "right") {
          var p, m;
          return {
            left: ((p = u == null ? void 0 : u.left) != null ? p : []).filter((h) => !(i != null && i.includes(h))),
            right: [...((m = u == null ? void 0 : u.right) != null ? m : []).filter((h) => !(i != null && i.includes(h))), ...i]
          };
        }
        if (l === "left") {
          var y, b;
          return {
            left: [...((y = u == null ? void 0 : u.left) != null ? y : []).filter((h) => !(i != null && i.includes(h))), ...i],
            right: ((b = u == null ? void 0 : u.right) != null ? b : []).filter((h) => !(i != null && i.includes(h)))
          };
        }
        return {
          left: ((c = u == null ? void 0 : u.left) != null ? c : []).filter((h) => !(i != null && i.includes(h))),
          right: ((d = u == null ? void 0 : u.right) != null ? d : []).filter((h) => !(i != null && i.includes(h)))
        };
      });
    }, n.getCanPin = () => n.getLeafColumns().some((i) => {
      var u, c, d;
      return ((u = i.columnDef.enablePinning) != null ? u : !0) && ((c = (d = r.options.enableColumnPinning) != null ? d : r.options.enablePinning) != null ? c : !0);
    }), n.getIsPinned = () => {
      const l = n.getLeafColumns().map((p) => p.id), {
        left: i,
        right: u
      } = r.getState().columnPinning, c = l.some((p) => i == null ? void 0 : i.includes(p)), d = l.some((p) => u == null ? void 0 : u.includes(p));
      return c ? "left" : d ? "right" : !1;
    }, n.getPinnedIndex = () => {
      var l, i;
      const u = n.getIsPinned();
      return u ? (l = (i = r.getState().columnPinning) == null || (i = i[u]) == null ? void 0 : i.indexOf(n.id)) != null ? l : -1 : 0;
    };
  },
  createRow: (n, r) => {
    n.getCenterVisibleCells = be(() => [n._getAllVisibleCells(), r.getState().columnPinning.left, r.getState().columnPinning.right], (l, i, u) => {
      const c = [...i ?? [], ...u ?? []];
      return l.filter((d) => !c.includes(d.column.id));
    }, Ce(r.options, "debugRows")), n.getLeftVisibleCells = be(() => [n._getAllVisibleCells(), r.getState().columnPinning.left], (l, i) => (i ?? []).map((c) => l.find((d) => d.column.id === c)).filter(Boolean).map((c) => ({
      ...c,
      position: "left"
    })), Ce(r.options, "debugRows")), n.getRightVisibleCells = be(() => [n._getAllVisibleCells(), r.getState().columnPinning.right], (l, i) => (i ?? []).map((c) => l.find((d) => d.column.id === c)).filter(Boolean).map((c) => ({
      ...c,
      position: "right"
    })), Ce(r.options, "debugRows"));
  },
  createTable: (n) => {
    n.setColumnPinning = (r) => n.options.onColumnPinningChange == null ? void 0 : n.options.onColumnPinningChange(r), n.resetColumnPinning = (r) => {
      var l, i;
      return n.setColumnPinning(r ? sp() : (l = (i = n.initialState) == null ? void 0 : i.columnPinning) != null ? l : sp());
    }, n.getIsSomeColumnsPinned = (r) => {
      var l;
      const i = n.getState().columnPinning;
      if (!r) {
        var u, c;
        return !!((u = i.left) != null && u.length || (c = i.right) != null && c.length);
      }
      return !!((l = i[r]) != null && l.length);
    }, n.getLeftLeafColumns = be(() => [n.getAllLeafColumns(), n.getState().columnPinning.left], (r, l) => (l ?? []).map((i) => r.find((u) => u.id === i)).filter(Boolean), Ce(n.options, "debugColumns")), n.getRightLeafColumns = be(() => [n.getAllLeafColumns(), n.getState().columnPinning.right], (r, l) => (l ?? []).map((i) => r.find((u) => u.id === i)).filter(Boolean), Ce(n.options, "debugColumns")), n.getCenterLeafColumns = be(() => [n.getAllLeafColumns(), n.getState().columnPinning.left, n.getState().columnPinning.right], (r, l, i) => {
      const u = [...l ?? [], ...i ?? []];
      return r.filter((c) => !u.includes(c.id));
    }, Ce(n.options, "debugColumns"));
  }
};
function _3(n) {
  return n || (typeof document < "u" ? document : null);
}
const vs = {
  size: 150,
  minSize: 20,
  maxSize: Number.MAX_SAFE_INTEGER
}, cp = () => ({
  startOffset: null,
  startSize: null,
  deltaOffset: null,
  deltaPercentage: null,
  isResizingColumn: !1,
  columnSizingStart: []
}), R3 = {
  getDefaultColumnDef: () => vs,
  getInitialState: (n) => ({
    columnSizing: {},
    columnSizingInfo: cp(),
    ...n
  }),
  getDefaultOptions: (n) => ({
    columnResizeMode: "onEnd",
    columnResizeDirection: "ltr",
    onColumnSizingChange: en("columnSizing", n),
    onColumnSizingInfoChange: en("columnSizingInfo", n)
  }),
  createColumn: (n, r) => {
    n.getSize = () => {
      var l, i, u;
      const c = r.getState().columnSizing[n.id];
      return Math.min(Math.max((l = n.columnDef.minSize) != null ? l : vs.minSize, (i = c ?? n.columnDef.size) != null ? i : vs.size), (u = n.columnDef.maxSize) != null ? u : vs.maxSize);
    }, n.getStart = be((l) => [l, ga(r, l), r.getState().columnSizing], (l, i) => i.slice(0, n.getIndex(l)).reduce((u, c) => u + c.getSize(), 0), Ce(r.options, "debugColumns")), n.getAfter = be((l) => [l, ga(r, l), r.getState().columnSizing], (l, i) => i.slice(n.getIndex(l) + 1).reduce((u, c) => u + c.getSize(), 0), Ce(r.options, "debugColumns")), n.resetSize = () => {
      r.setColumnSizing((l) => {
        let {
          [n.id]: i,
          ...u
        } = l;
        return u;
      });
    }, n.getCanResize = () => {
      var l, i;
      return ((l = n.columnDef.enableResizing) != null ? l : !0) && ((i = r.options.enableColumnResizing) != null ? i : !0);
    }, n.getIsResizing = () => r.getState().columnSizingInfo.isResizingColumn === n.id;
  },
  createHeader: (n, r) => {
    n.getSize = () => {
      let l = 0;
      const i = (u) => {
        if (u.subHeaders.length)
          u.subHeaders.forEach(i);
        else {
          var c;
          l += (c = u.column.getSize()) != null ? c : 0;
        }
      };
      return i(n), l;
    }, n.getStart = () => {
      if (n.index > 0) {
        const l = n.headerGroup.headers[n.index - 1];
        return l.getStart() + l.getSize();
      }
      return 0;
    }, n.getResizeHandler = (l) => {
      const i = r.getColumn(n.column.id), u = i == null ? void 0 : i.getCanResize();
      return (c) => {
        if (!i || !u || (c.persist == null || c.persist(), fp(c) && c.touches && c.touches.length > 1))
          return;
        const d = n.getSize(), p = n ? n.getLeafHeaders().map((T) => [T.column.id, T.column.getSize()]) : [[i.id, i.getSize()]], m = fp(c) ? Math.round(c.touches[0].clientX) : c.clientX, y = {}, b = (T, A) => {
          typeof A == "number" && (r.setColumnSizingInfo((j) => {
            var N, z;
            const $ = r.options.columnResizeDirection === "rtl" ? -1 : 1, H = (A - ((N = j == null ? void 0 : j.startOffset) != null ? N : 0)) * $, G = Math.max(H / ((z = j == null ? void 0 : j.startSize) != null ? z : 0), -0.999999);
            return j.columnSizingStart.forEach((X) => {
              let [te, ie] = X;
              y[te] = Math.round(Math.max(ie + ie * G, 0) * 100) / 100;
            }), {
              ...j,
              deltaOffset: H,
              deltaPercentage: G
            };
          }), (r.options.columnResizeMode === "onChange" || T === "end") && r.setColumnSizing((j) => ({
            ...j,
            ...y
          })));
        }, h = (T) => b("move", T), S = (T) => {
          b("end", T), r.setColumnSizingInfo((A) => ({
            ...A,
            isResizingColumn: !1,
            startOffset: null,
            startSize: null,
            deltaOffset: null,
            deltaPercentage: null,
            columnSizingStart: []
          }));
        }, C = _3(l), w = {
          moveHandler: (T) => h(T.clientX),
          upHandler: (T) => {
            C == null || C.removeEventListener("mousemove", w.moveHandler), C == null || C.removeEventListener("mouseup", w.upHandler), S(T.clientX);
          }
        }, E = {
          moveHandler: (T) => (T.cancelable && (T.preventDefault(), T.stopPropagation()), h(T.touches[0].clientX), !1),
          upHandler: (T) => {
            var A;
            C == null || C.removeEventListener("touchmove", E.moveHandler), C == null || C.removeEventListener("touchend", E.upHandler), T.cancelable && (T.preventDefault(), T.stopPropagation()), S((A = T.touches[0]) == null ? void 0 : A.clientX);
          }
        }, R = T3() ? {
          passive: !1
        } : !1;
        fp(c) ? (C == null || C.addEventListener("touchmove", E.moveHandler, R), C == null || C.addEventListener("touchend", E.upHandler, R)) : (C == null || C.addEventListener("mousemove", w.moveHandler, R), C == null || C.addEventListener("mouseup", w.upHandler, R)), r.setColumnSizingInfo((T) => ({
          ...T,
          startOffset: m,
          startSize: d,
          deltaOffset: 0,
          deltaPercentage: 0,
          columnSizingStart: p,
          isResizingColumn: i.id
        }));
      };
    };
  },
  createTable: (n) => {
    n.setColumnSizing = (r) => n.options.onColumnSizingChange == null ? void 0 : n.options.onColumnSizingChange(r), n.setColumnSizingInfo = (r) => n.options.onColumnSizingInfoChange == null ? void 0 : n.options.onColumnSizingInfoChange(r), n.resetColumnSizing = (r) => {
      var l;
      n.setColumnSizing(r ? {} : (l = n.initialState.columnSizing) != null ? l : {});
    }, n.resetHeaderSizeInfo = (r) => {
      var l;
      n.setColumnSizingInfo(r ? cp() : (l = n.initialState.columnSizingInfo) != null ? l : cp());
    }, n.getTotalSize = () => {
      var r, l;
      return (r = (l = n.getHeaderGroups()[0]) == null ? void 0 : l.headers.reduce((i, u) => i + u.getSize(), 0)) != null ? r : 0;
    }, n.getLeftTotalSize = () => {
      var r, l;
      return (r = (l = n.getLeftHeaderGroups()[0]) == null ? void 0 : l.headers.reduce((i, u) => i + u.getSize(), 0)) != null ? r : 0;
    }, n.getCenterTotalSize = () => {
      var r, l;
      return (r = (l = n.getCenterHeaderGroups()[0]) == null ? void 0 : l.headers.reduce((i, u) => i + u.getSize(), 0)) != null ? r : 0;
    }, n.getRightTotalSize = () => {
      var r, l;
      return (r = (l = n.getRightHeaderGroups()[0]) == null ? void 0 : l.headers.reduce((i, u) => i + u.getSize(), 0)) != null ? r : 0;
    };
  }
};
let hs = null;
function T3() {
  if (typeof hs == "boolean") return hs;
  let n = !1;
  try {
    const r = {
      get passive() {
        return n = !0, !1;
      }
    }, l = () => {
    };
    window.addEventListener("test", l, r), window.removeEventListener("test", l);
  } catch {
    n = !1;
  }
  return hs = n, hs;
}
function fp(n) {
  return n.type === "touchstart";
}
const O3 = {
  getInitialState: (n) => ({
    columnVisibility: {},
    ...n
  }),
  getDefaultOptions: (n) => ({
    onColumnVisibilityChange: en("columnVisibility", n)
  }),
  createColumn: (n, r) => {
    n.toggleVisibility = (l) => {
      n.getCanHide() && r.setColumnVisibility((i) => ({
        ...i,
        [n.id]: l ?? !n.getIsVisible()
      }));
    }, n.getIsVisible = () => {
      var l, i;
      const u = n.columns;
      return (l = u.length ? u.some((c) => c.getIsVisible()) : (i = r.getState().columnVisibility) == null ? void 0 : i[n.id]) != null ? l : !0;
    }, n.getCanHide = () => {
      var l, i;
      return ((l = n.columnDef.enableHiding) != null ? l : !0) && ((i = r.options.enableHiding) != null ? i : !0);
    }, n.getToggleVisibilityHandler = () => (l) => {
      n.toggleVisibility == null || n.toggleVisibility(l.target.checked);
    };
  },
  createRow: (n, r) => {
    n._getAllVisibleCells = be(() => [n.getAllCells(), r.getState().columnVisibility], (l) => l.filter((i) => i.column.getIsVisible()), Ce(r.options, "debugRows")), n.getVisibleCells = be(() => [n.getLeftVisibleCells(), n.getCenterVisibleCells(), n.getRightVisibleCells()], (l, i, u) => [...l, ...i, ...u], Ce(r.options, "debugRows"));
  },
  createTable: (n) => {
    const r = (l, i) => be(() => [i(), i().filter((u) => u.getIsVisible()).map((u) => u.id).join("_")], (u) => u.filter((c) => c.getIsVisible == null ? void 0 : c.getIsVisible()), Ce(n.options, "debugColumns"));
    n.getVisibleFlatColumns = r("getVisibleFlatColumns", () => n.getAllFlatColumns()), n.getVisibleLeafColumns = r("getVisibleLeafColumns", () => n.getAllLeafColumns()), n.getLeftVisibleLeafColumns = r("getLeftVisibleLeafColumns", () => n.getLeftLeafColumns()), n.getRightVisibleLeafColumns = r("getRightVisibleLeafColumns", () => n.getRightLeafColumns()), n.getCenterVisibleLeafColumns = r("getCenterVisibleLeafColumns", () => n.getCenterLeafColumns()), n.setColumnVisibility = (l) => n.options.onColumnVisibilityChange == null ? void 0 : n.options.onColumnVisibilityChange(l), n.resetColumnVisibility = (l) => {
      var i;
      n.setColumnVisibility(l ? {} : (i = n.initialState.columnVisibility) != null ? i : {});
    }, n.toggleAllColumnsVisible = (l) => {
      var i;
      l = (i = l) != null ? i : !n.getIsAllColumnsVisible(), n.setColumnVisibility(n.getAllLeafColumns().reduce((u, c) => ({
        ...u,
        [c.id]: l || !(c.getCanHide != null && c.getCanHide())
      }), {}));
    }, n.getIsAllColumnsVisible = () => !n.getAllLeafColumns().some((l) => !(l.getIsVisible != null && l.getIsVisible())), n.getIsSomeColumnsVisible = () => n.getAllLeafColumns().some((l) => l.getIsVisible == null ? void 0 : l.getIsVisible()), n.getToggleAllColumnsVisibilityHandler = () => (l) => {
      var i;
      n.toggleAllColumnsVisible((i = l.target) == null ? void 0 : i.checked);
    };
  }
};
function ga(n, r) {
  return r ? r === "center" ? n.getCenterVisibleLeafColumns() : r === "left" ? n.getLeftVisibleLeafColumns() : n.getRightVisibleLeafColumns() : n.getVisibleLeafColumns();
}
const D3 = {
  createTable: (n) => {
    n._getGlobalFacetedRowModel = n.options.getFacetedRowModel && n.options.getFacetedRowModel(n, "__global__"), n.getGlobalFacetedRowModel = () => n.options.manualFiltering || !n._getGlobalFacetedRowModel ? n.getPreFilteredRowModel() : n._getGlobalFacetedRowModel(), n._getGlobalFacetedUniqueValues = n.options.getFacetedUniqueValues && n.options.getFacetedUniqueValues(n, "__global__"), n.getGlobalFacetedUniqueValues = () => n._getGlobalFacetedUniqueValues ? n._getGlobalFacetedUniqueValues() : /* @__PURE__ */ new Map(), n._getGlobalFacetedMinMaxValues = n.options.getFacetedMinMaxValues && n.options.getFacetedMinMaxValues(n, "__global__"), n.getGlobalFacetedMinMaxValues = () => {
      if (n._getGlobalFacetedMinMaxValues)
        return n._getGlobalFacetedMinMaxValues();
    };
  }
}, A3 = {
  getInitialState: (n) => ({
    globalFilter: void 0,
    ...n
  }),
  getDefaultOptions: (n) => ({
    onGlobalFilterChange: en("globalFilter", n),
    globalFilterFn: "auto",
    getColumnCanGlobalFilter: (r) => {
      var l;
      const i = (l = n.getCoreRowModel().flatRows[0]) == null || (l = l._getAllCellsByColumnId()[r.id]) == null ? void 0 : l.getValue();
      return typeof i == "string" || typeof i == "number";
    }
  }),
  createColumn: (n, r) => {
    n.getCanGlobalFilter = () => {
      var l, i, u, c;
      return ((l = n.columnDef.enableGlobalFilter) != null ? l : !0) && ((i = r.options.enableGlobalFilter) != null ? i : !0) && ((u = r.options.enableFilters) != null ? u : !0) && ((c = r.options.getColumnCanGlobalFilter == null ? void 0 : r.options.getColumnCanGlobalFilter(n)) != null ? c : !0) && !!n.accessorFn;
    };
  },
  createTable: (n) => {
    n.getGlobalAutoFilterFn = () => Do.includesString, n.getGlobalFilterFn = () => {
      var r, l;
      const {
        globalFilterFn: i
      } = n.options;
      return Ws(i) ? i : i === "auto" ? n.getGlobalAutoFilterFn() : (r = (l = n.options.filterFns) == null ? void 0 : l[i]) != null ? r : Do[i];
    }, n.setGlobalFilter = (r) => {
      n.options.onGlobalFilterChange == null || n.options.onGlobalFilterChange(r);
    }, n.resetGlobalFilter = (r) => {
      n.setGlobalFilter(r ? void 0 : n.initialState.globalFilter);
    };
  }
}, M3 = {
  getInitialState: (n) => ({
    expanded: {},
    ...n
  }),
  getDefaultOptions: (n) => ({
    onExpandedChange: en("expanded", n),
    paginateExpandedRows: !0
  }),
  createTable: (n) => {
    let r = !1, l = !1;
    n._autoResetExpanded = () => {
      var i, u;
      if (!r) {
        n._queue(() => {
          r = !0;
        });
        return;
      }
      if ((i = (u = n.options.autoResetAll) != null ? u : n.options.autoResetExpanded) != null ? i : !n.options.manualExpanding) {
        if (l) return;
        l = !0, n._queue(() => {
          n.resetExpanded(), l = !1;
        });
      }
    }, n.setExpanded = (i) => n.options.onExpandedChange == null ? void 0 : n.options.onExpandedChange(i), n.toggleAllRowsExpanded = (i) => {
      i ?? !n.getIsAllRowsExpanded() ? n.setExpanded(!0) : n.setExpanded({});
    }, n.resetExpanded = (i) => {
      var u, c;
      n.setExpanded(i ? {} : (u = (c = n.initialState) == null ? void 0 : c.expanded) != null ? u : {});
    }, n.getCanSomeRowsExpand = () => n.getPrePaginationRowModel().flatRows.some((i) => i.getCanExpand()), n.getToggleAllRowsExpandedHandler = () => (i) => {
      i.persist == null || i.persist(), n.toggleAllRowsExpanded();
    }, n.getIsSomeRowsExpanded = () => {
      const i = n.getState().expanded;
      return i === !0 || Object.values(i).some(Boolean);
    }, n.getIsAllRowsExpanded = () => {
      const i = n.getState().expanded;
      return typeof i == "boolean" ? i === !0 : !(!Object.keys(i).length || n.getRowModel().flatRows.some((u) => !u.getIsExpanded()));
    }, n.getExpandedDepth = () => {
      let i = 0;
      return (n.getState().expanded === !0 ? Object.keys(n.getRowModel().rowsById) : Object.keys(n.getState().expanded)).forEach((c) => {
        const d = c.split(".");
        i = Math.max(i, d.length);
      }), i;
    }, n.getPreExpandedRowModel = () => n.getSortedRowModel(), n.getExpandedRowModel = () => (!n._getExpandedRowModel && n.options.getExpandedRowModel && (n._getExpandedRowModel = n.options.getExpandedRowModel(n)), n.options.manualExpanding || !n._getExpandedRowModel ? n.getPreExpandedRowModel() : n._getExpandedRowModel());
  },
  createRow: (n, r) => {
    n.toggleExpanded = (l) => {
      r.setExpanded((i) => {
        var u;
        const c = i === !0 ? !0 : !!(i != null && i[n.id]);
        let d = {};
        if (i === !0 ? Object.keys(r.getRowModel().rowsById).forEach((p) => {
          d[p] = !0;
        }) : d = i, l = (u = l) != null ? u : !c, !c && l)
          return {
            ...d,
            [n.id]: !0
          };
        if (c && !l) {
          const {
            [n.id]: p,
            ...m
          } = d;
          return m;
        }
        return i;
      });
    }, n.getIsExpanded = () => {
      var l;
      const i = r.getState().expanded;
      return !!((l = r.options.getIsRowExpanded == null ? void 0 : r.options.getIsRowExpanded(n)) != null ? l : i === !0 || i != null && i[n.id]);
    }, n.getCanExpand = () => {
      var l, i, u;
      return (l = r.options.getRowCanExpand == null ? void 0 : r.options.getRowCanExpand(n)) != null ? l : ((i = r.options.enableExpanding) != null ? i : !0) && !!((u = n.subRows) != null && u.length);
    }, n.getIsAllParentsExpanded = () => {
      let l = !0, i = n;
      for (; l && i.parentId; )
        i = r.getRow(i.parentId, !0), l = i.getIsExpanded();
      return l;
    }, n.getToggleExpandedHandler = () => {
      const l = n.getCanExpand();
      return () => {
        l && n.toggleExpanded();
      };
    };
  }
}, Xp = 0, Zp = 10, dp = () => ({
  pageIndex: Xp,
  pageSize: Zp
}), N3 = {
  getInitialState: (n) => ({
    ...n,
    pagination: {
      ...dp(),
      ...n == null ? void 0 : n.pagination
    }
  }),
  getDefaultOptions: (n) => ({
    onPaginationChange: en("pagination", n)
  }),
  createTable: (n) => {
    let r = !1, l = !1;
    n._autoResetPageIndex = () => {
      var i, u;
      if (!r) {
        n._queue(() => {
          r = !0;
        });
        return;
      }
      if ((i = (u = n.options.autoResetAll) != null ? u : n.options.autoResetPageIndex) != null ? i : !n.options.manualPagination) {
        if (l) return;
        l = !0, n._queue(() => {
          n.resetPageIndex(), l = !1;
        });
      }
    }, n.setPagination = (i) => {
      const u = (c) => xr(i, c);
      return n.options.onPaginationChange == null ? void 0 : n.options.onPaginationChange(u);
    }, n.resetPagination = (i) => {
      var u;
      n.setPagination(i ? dp() : (u = n.initialState.pagination) != null ? u : dp());
    }, n.setPageIndex = (i) => {
      n.setPagination((u) => {
        let c = xr(i, u.pageIndex);
        const d = typeof n.options.pageCount > "u" || n.options.pageCount === -1 ? Number.MAX_SAFE_INTEGER : n.options.pageCount - 1;
        return c = Math.max(0, Math.min(c, d)), {
          ...u,
          pageIndex: c
        };
      });
    }, n.resetPageIndex = (i) => {
      var u, c;
      n.setPageIndex(i ? Xp : (u = (c = n.initialState) == null || (c = c.pagination) == null ? void 0 : c.pageIndex) != null ? u : Xp);
    }, n.resetPageSize = (i) => {
      var u, c;
      n.setPageSize(i ? Zp : (u = (c = n.initialState) == null || (c = c.pagination) == null ? void 0 : c.pageSize) != null ? u : Zp);
    }, n.setPageSize = (i) => {
      n.setPagination((u) => {
        const c = Math.max(1, xr(i, u.pageSize)), d = u.pageSize * u.pageIndex, p = Math.floor(d / c);
        return {
          ...u,
          pageIndex: p,
          pageSize: c
        };
      });
    }, n.setPageCount = (i) => n.setPagination((u) => {
      var c;
      let d = xr(i, (c = n.options.pageCount) != null ? c : -1);
      return typeof d == "number" && (d = Math.max(-1, d)), {
        ...u,
        pageCount: d
      };
    }), n.getPageOptions = be(() => [n.getPageCount()], (i) => {
      let u = [];
      return i && i > 0 && (u = [...new Array(i)].fill(null).map((c, d) => d)), u;
    }, Ce(n.options, "debugTable")), n.getCanPreviousPage = () => n.getState().pagination.pageIndex > 0, n.getCanNextPage = () => {
      const {
        pageIndex: i
      } = n.getState().pagination, u = n.getPageCount();
      return u === -1 ? !0 : u === 0 ? !1 : i < u - 1;
    }, n.previousPage = () => n.setPageIndex((i) => i - 1), n.nextPage = () => n.setPageIndex((i) => i + 1), n.firstPage = () => n.setPageIndex(0), n.lastPage = () => n.setPageIndex(n.getPageCount() - 1), n.getPrePaginationRowModel = () => n.getExpandedRowModel(), n.getPaginationRowModel = () => (!n._getPaginationRowModel && n.options.getPaginationRowModel && (n._getPaginationRowModel = n.options.getPaginationRowModel(n)), n.options.manualPagination || !n._getPaginationRowModel ? n.getPrePaginationRowModel() : n._getPaginationRowModel()), n.getPageCount = () => {
      var i;
      return (i = n.options.pageCount) != null ? i : Math.ceil(n.getRowCount() / n.getState().pagination.pageSize);
    }, n.getRowCount = () => {
      var i;
      return (i = n.options.rowCount) != null ? i : n.getPrePaginationRowModel().rows.length;
    };
  }
}, pp = () => ({
  top: [],
  bottom: []
}), j3 = {
  getInitialState: (n) => ({
    rowPinning: pp(),
    ...n
  }),
  getDefaultOptions: (n) => ({
    onRowPinningChange: en("rowPinning", n)
  }),
  createRow: (n, r) => {
    n.pin = (l, i, u) => {
      const c = i ? n.getLeafRows().map((m) => {
        let {
          id: y
        } = m;
        return y;
      }) : [], d = u ? n.getParentRows().map((m) => {
        let {
          id: y
        } = m;
        return y;
      }) : [], p = /* @__PURE__ */ new Set([...d, n.id, ...c]);
      r.setRowPinning((m) => {
        var y, b;
        if (l === "bottom") {
          var h, S;
          return {
            top: ((h = m == null ? void 0 : m.top) != null ? h : []).filter((E) => !(p != null && p.has(E))),
            bottom: [...((S = m == null ? void 0 : m.bottom) != null ? S : []).filter((E) => !(p != null && p.has(E))), ...Array.from(p)]
          };
        }
        if (l === "top") {
          var C, w;
          return {
            top: [...((C = m == null ? void 0 : m.top) != null ? C : []).filter((E) => !(p != null && p.has(E))), ...Array.from(p)],
            bottom: ((w = m == null ? void 0 : m.bottom) != null ? w : []).filter((E) => !(p != null && p.has(E)))
          };
        }
        return {
          top: ((y = m == null ? void 0 : m.top) != null ? y : []).filter((E) => !(p != null && p.has(E))),
          bottom: ((b = m == null ? void 0 : m.bottom) != null ? b : []).filter((E) => !(p != null && p.has(E)))
        };
      });
    }, n.getCanPin = () => {
      var l;
      const {
        enableRowPinning: i,
        enablePinning: u
      } = r.options;
      return typeof i == "function" ? i(n) : (l = i ?? u) != null ? l : !0;
    }, n.getIsPinned = () => {
      const l = [n.id], {
        top: i,
        bottom: u
      } = r.getState().rowPinning, c = l.some((p) => i == null ? void 0 : i.includes(p)), d = l.some((p) => u == null ? void 0 : u.includes(p));
      return c ? "top" : d ? "bottom" : !1;
    }, n.getPinnedIndex = () => {
      var l, i;
      const u = n.getIsPinned();
      if (!u) return -1;
      const c = (l = u === "top" ? r.getTopRows() : r.getBottomRows()) == null ? void 0 : l.map((d) => {
        let {
          id: p
        } = d;
        return p;
      });
      return (i = c == null ? void 0 : c.indexOf(n.id)) != null ? i : -1;
    };
  },
  createTable: (n) => {
    n.setRowPinning = (r) => n.options.onRowPinningChange == null ? void 0 : n.options.onRowPinningChange(r), n.resetRowPinning = (r) => {
      var l, i;
      return n.setRowPinning(r ? pp() : (l = (i = n.initialState) == null ? void 0 : i.rowPinning) != null ? l : pp());
    }, n.getIsSomeRowsPinned = (r) => {
      var l;
      const i = n.getState().rowPinning;
      if (!r) {
        var u, c;
        return !!((u = i.top) != null && u.length || (c = i.bottom) != null && c.length);
      }
      return !!((l = i[r]) != null && l.length);
    }, n._getPinnedRows = (r, l, i) => {
      var u;
      return ((u = n.options.keepPinnedRows) == null || u ? (
        //get all rows that are pinned even if they would not be otherwise visible
        //account for expanded parent rows, but not pagination or filtering
        (l ?? []).map((d) => {
          const p = n.getRow(d, !0);
          return p.getIsAllParentsExpanded() ? p : null;
        })
      ) : (
        //else get only visible rows that are pinned
        (l ?? []).map((d) => r.find((p) => p.id === d))
      )).filter(Boolean).map((d) => ({
        ...d,
        position: i
      }));
    }, n.getTopRows = be(() => [n.getRowModel().rows, n.getState().rowPinning.top], (r, l) => n._getPinnedRows(r, l, "top"), Ce(n.options, "debugRows")), n.getBottomRows = be(() => [n.getRowModel().rows, n.getState().rowPinning.bottom], (r, l) => n._getPinnedRows(r, l, "bottom"), Ce(n.options, "debugRows")), n.getCenterRows = be(() => [n.getRowModel().rows, n.getState().rowPinning.top, n.getState().rowPinning.bottom], (r, l, i) => {
      const u = /* @__PURE__ */ new Set([...l ?? [], ...i ?? []]);
      return r.filter((c) => !u.has(c.id));
    }, Ce(n.options, "debugRows"));
  }
}, z3 = {
  getInitialState: (n) => ({
    rowSelection: {},
    ...n
  }),
  getDefaultOptions: (n) => ({
    onRowSelectionChange: en("rowSelection", n),
    enableRowSelection: !0,
    enableMultiRowSelection: !0,
    enableSubRowSelection: !0
    // enableGroupingRowSelection: false,
    // isAdditiveSelectEvent: (e: unknown) => !!e.metaKey,
    // isInclusiveSelectEvent: (e: unknown) => !!e.shiftKey,
  }),
  createTable: (n) => {
    n.setRowSelection = (r) => n.options.onRowSelectionChange == null ? void 0 : n.options.onRowSelectionChange(r), n.resetRowSelection = (r) => {
      var l;
      return n.setRowSelection(r ? {} : (l = n.initialState.rowSelection) != null ? l : {});
    }, n.toggleAllRowsSelected = (r) => {
      n.setRowSelection((l) => {
        r = typeof r < "u" ? r : !n.getIsAllRowsSelected();
        const i = {
          ...l
        }, u = n.getPreGroupedRowModel().flatRows;
        return r ? u.forEach((c) => {
          c.getCanSelect() && (i[c.id] = !0);
        }) : u.forEach((c) => {
          delete i[c.id];
        }), i;
      });
    }, n.toggleAllPageRowsSelected = (r) => n.setRowSelection((l) => {
      const i = typeof r < "u" ? r : !n.getIsAllPageRowsSelected(), u = {
        ...l
      };
      return n.getRowModel().rows.forEach((c) => {
        Qp(u, c.id, i, !0, n);
      }), u;
    }), n.getPreSelectedRowModel = () => n.getCoreRowModel(), n.getSelectedRowModel = be(() => [n.getState().rowSelection, n.getCoreRowModel()], (r, l) => Object.keys(r).length ? gp(n, l) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, Ce(n.options, "debugTable")), n.getFilteredSelectedRowModel = be(() => [n.getState().rowSelection, n.getFilteredRowModel()], (r, l) => Object.keys(r).length ? gp(n, l) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, Ce(n.options, "debugTable")), n.getGroupedSelectedRowModel = be(() => [n.getState().rowSelection, n.getSortedRowModel()], (r, l) => Object.keys(r).length ? gp(n, l) : {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, Ce(n.options, "debugTable")), n.getIsAllRowsSelected = () => {
      const r = n.getFilteredRowModel().flatRows, {
        rowSelection: l
      } = n.getState();
      let i = !!(r.length && Object.keys(l).length);
      return i && r.some((u) => u.getCanSelect() && !l[u.id]) && (i = !1), i;
    }, n.getIsAllPageRowsSelected = () => {
      const r = n.getPaginationRowModel().flatRows.filter((u) => u.getCanSelect()), {
        rowSelection: l
      } = n.getState();
      let i = !!r.length;
      return i && r.some((u) => !l[u.id]) && (i = !1), i;
    }, n.getIsSomeRowsSelected = () => {
      var r;
      const l = Object.keys((r = n.getState().rowSelection) != null ? r : {}).length;
      return l > 0 && l < n.getFilteredRowModel().flatRows.length;
    }, n.getIsSomePageRowsSelected = () => {
      const r = n.getPaginationRowModel().flatRows;
      return n.getIsAllPageRowsSelected() ? !1 : r.filter((l) => l.getCanSelect()).some((l) => l.getIsSelected() || l.getIsSomeSelected());
    }, n.getToggleAllRowsSelectedHandler = () => (r) => {
      n.toggleAllRowsSelected(r.target.checked);
    }, n.getToggleAllPageRowsSelectedHandler = () => (r) => {
      n.toggleAllPageRowsSelected(r.target.checked);
    };
  },
  createRow: (n, r) => {
    n.toggleSelected = (l, i) => {
      const u = n.getIsSelected();
      r.setRowSelection((c) => {
        var d;
        if (l = typeof l < "u" ? l : !u, n.getCanSelect() && u === l)
          return c;
        const p = {
          ...c
        };
        return Qp(p, n.id, l, (d = i == null ? void 0 : i.selectChildren) != null ? d : !0, r), p;
      });
    }, n.getIsSelected = () => {
      const {
        rowSelection: l
      } = r.getState();
      return om(n, l);
    }, n.getIsSomeSelected = () => {
      const {
        rowSelection: l
      } = r.getState();
      return Jp(n, l) === "some";
    }, n.getIsAllSubRowsSelected = () => {
      const {
        rowSelection: l
      } = r.getState();
      return Jp(n, l) === "all";
    }, n.getCanSelect = () => {
      var l;
      return typeof r.options.enableRowSelection == "function" ? r.options.enableRowSelection(n) : (l = r.options.enableRowSelection) != null ? l : !0;
    }, n.getCanSelectSubRows = () => {
      var l;
      return typeof r.options.enableSubRowSelection == "function" ? r.options.enableSubRowSelection(n) : (l = r.options.enableSubRowSelection) != null ? l : !0;
    }, n.getCanMultiSelect = () => {
      var l;
      return typeof r.options.enableMultiRowSelection == "function" ? r.options.enableMultiRowSelection(n) : (l = r.options.enableMultiRowSelection) != null ? l : !0;
    }, n.getToggleSelectedHandler = () => {
      const l = n.getCanSelect();
      return (i) => {
        var u;
        l && n.toggleSelected((u = i.target) == null ? void 0 : u.checked);
      };
    };
  }
}, Qp = (n, r, l, i, u) => {
  var c;
  const d = u.getRow(r, !0);
  l ? (d.getCanMultiSelect() || Object.keys(n).forEach((p) => delete n[p]), d.getCanSelect() && (n[r] = !0)) : delete n[r], i && (c = d.subRows) != null && c.length && d.getCanSelectSubRows() && d.subRows.forEach((p) => Qp(n, p.id, l, i, u));
};
function gp(n, r) {
  const l = n.getState().rowSelection, i = [], u = {}, c = function(d, p) {
    return d.map((m) => {
      var y;
      const b = om(m, l);
      if (b && (i.push(m), u[m.id] = m), (y = m.subRows) != null && y.length && (m = {
        ...m,
        subRows: c(m.subRows)
      }), b)
        return m;
    }).filter(Boolean);
  };
  return {
    rows: c(r.rows),
    flatRows: i,
    rowsById: u
  };
}
function om(n, r) {
  var l;
  return (l = r[n.id]) != null ? l : !1;
}
function Jp(n, r, l) {
  var i;
  if (!((i = n.subRows) != null && i.length)) return !1;
  let u = !0, c = !1;
  return n.subRows.forEach((d) => {
    if (!(c && !u) && (d.getCanSelect() && (om(d, r) ? c = !0 : u = !1), d.subRows && d.subRows.length)) {
      const p = Jp(d, r);
      p === "all" ? c = !0 : (p === "some" && (c = !0), u = !1);
    }
  }), u ? "all" : c ? "some" : !1;
}
const Wp = /([0-9]+)/gm, $3 = (n, r, l) => pw(_r(n.getValue(l)).toLowerCase(), _r(r.getValue(l)).toLowerCase()), P3 = (n, r, l) => pw(_r(n.getValue(l)), _r(r.getValue(l))), L3 = (n, r, l) => rm(_r(n.getValue(l)).toLowerCase(), _r(r.getValue(l)).toLowerCase()), V3 = (n, r, l) => rm(_r(n.getValue(l)), _r(r.getValue(l))), H3 = (n, r, l) => {
  const i = n.getValue(l), u = r.getValue(l);
  return i > u ? 1 : i < u ? -1 : 0;
}, U3 = (n, r, l) => rm(n.getValue(l), r.getValue(l));
function rm(n, r) {
  return n === r ? 0 : n > r ? 1 : -1;
}
function _r(n) {
  return typeof n == "number" ? isNaN(n) || n === 1 / 0 || n === -1 / 0 ? "" : String(n) : typeof n == "string" ? n : "";
}
function pw(n, r) {
  const l = n.split(Wp).filter(Boolean), i = r.split(Wp).filter(Boolean);
  for (; l.length && i.length; ) {
    const u = l.shift(), c = i.shift(), d = parseInt(u, 10), p = parseInt(c, 10), m = [d, p].sort();
    if (isNaN(m[0])) {
      if (u > c)
        return 1;
      if (c > u)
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
  return l.length - i.length;
}
const pa = {
  alphanumeric: $3,
  alphanumericCaseSensitive: P3,
  text: L3,
  textCaseSensitive: V3,
  datetime: H3,
  basic: U3
}, I3 = {
  getInitialState: (n) => ({
    sorting: [],
    ...n
  }),
  getDefaultColumnDef: () => ({
    sortingFn: "auto",
    sortUndefined: 1
  }),
  getDefaultOptions: (n) => ({
    onSortingChange: en("sorting", n),
    isMultiSortEvent: (r) => r.shiftKey
  }),
  createColumn: (n, r) => {
    n.getAutoSortingFn = () => {
      const l = r.getFilteredRowModel().flatRows.slice(10);
      let i = !1;
      for (const u of l) {
        const c = u == null ? void 0 : u.getValue(n.id);
        if (Object.prototype.toString.call(c) === "[object Date]")
          return pa.datetime;
        if (typeof c == "string" && (i = !0, c.split(Wp).length > 1))
          return pa.alphanumeric;
      }
      return i ? pa.text : pa.basic;
    }, n.getAutoSortDir = () => {
      const l = r.getFilteredRowModel().flatRows[0];
      return typeof (l == null ? void 0 : l.getValue(n.id)) == "string" ? "asc" : "desc";
    }, n.getSortingFn = () => {
      var l, i;
      if (!n)
        throw new Error();
      return Ws(n.columnDef.sortingFn) ? n.columnDef.sortingFn : n.columnDef.sortingFn === "auto" ? n.getAutoSortingFn() : (l = (i = r.options.sortingFns) == null ? void 0 : i[n.columnDef.sortingFn]) != null ? l : pa[n.columnDef.sortingFn];
    }, n.toggleSorting = (l, i) => {
      const u = n.getNextSortingOrder(), c = typeof l < "u" && l !== null;
      r.setSorting((d) => {
        const p = d == null ? void 0 : d.find((C) => C.id === n.id), m = d == null ? void 0 : d.findIndex((C) => C.id === n.id);
        let y = [], b, h = c ? l : u === "desc";
        if (d != null && d.length && n.getCanMultiSort() && i ? p ? b = "toggle" : b = "add" : d != null && d.length && m !== d.length - 1 ? b = "replace" : p ? b = "toggle" : b = "replace", b === "toggle" && (c || u || (b = "remove")), b === "add") {
          var S;
          y = [...d, {
            id: n.id,
            desc: h
          }], y.splice(0, y.length - ((S = r.options.maxMultiSortColCount) != null ? S : Number.MAX_SAFE_INTEGER));
        } else b === "toggle" ? y = d.map((C) => C.id === n.id ? {
          ...C,
          desc: h
        } : C) : b === "remove" ? y = d.filter((C) => C.id !== n.id) : y = [{
          id: n.id,
          desc: h
        }];
        return y;
      });
    }, n.getFirstSortDir = () => {
      var l, i;
      return ((l = (i = n.columnDef.sortDescFirst) != null ? i : r.options.sortDescFirst) != null ? l : n.getAutoSortDir() === "desc") ? "desc" : "asc";
    }, n.getNextSortingOrder = (l) => {
      var i, u;
      const c = n.getFirstSortDir(), d = n.getIsSorted();
      return d ? d !== c && ((i = r.options.enableSortingRemoval) == null || i) && // If enableSortRemove, enable in general
      (!(l && (u = r.options.enableMultiRemove) != null) || u) ? !1 : d === "desc" ? "asc" : "desc" : c;
    }, n.getCanSort = () => {
      var l, i;
      return ((l = n.columnDef.enableSorting) != null ? l : !0) && ((i = r.options.enableSorting) != null ? i : !0) && !!n.accessorFn;
    }, n.getCanMultiSort = () => {
      var l, i;
      return (l = (i = n.columnDef.enableMultiSort) != null ? i : r.options.enableMultiSort) != null ? l : !!n.accessorFn;
    }, n.getIsSorted = () => {
      var l;
      const i = (l = r.getState().sorting) == null ? void 0 : l.find((u) => u.id === n.id);
      return i ? i.desc ? "desc" : "asc" : !1;
    }, n.getSortIndex = () => {
      var l, i;
      return (l = (i = r.getState().sorting) == null ? void 0 : i.findIndex((u) => u.id === n.id)) != null ? l : -1;
    }, n.clearSorting = () => {
      r.setSorting((l) => l != null && l.length ? l.filter((i) => i.id !== n.id) : []);
    }, n.getToggleSortingHandler = () => {
      const l = n.getCanSort();
      return (i) => {
        l && (i.persist == null || i.persist(), n.toggleSorting == null || n.toggleSorting(void 0, n.getCanMultiSort() ? r.options.isMultiSortEvent == null ? void 0 : r.options.isMultiSortEvent(i) : !1));
      };
    };
  },
  createTable: (n) => {
    n.setSorting = (r) => n.options.onSortingChange == null ? void 0 : n.options.onSortingChange(r), n.resetSorting = (r) => {
      var l, i;
      n.setSorting(r ? [] : (l = (i = n.initialState) == null ? void 0 : i.sorting) != null ? l : []);
    }, n.getPreSortedRowModel = () => n.getGroupedRowModel(), n.getSortedRowModel = () => (!n._getSortedRowModel && n.options.getSortedRowModel && (n._getSortedRowModel = n.options.getSortedRowModel(n)), n.options.manualSorting || !n._getSortedRowModel ? n.getPreSortedRowModel() : n._getSortedRowModel());
  }
}, B3 = [
  u3,
  O3,
  E3,
  w3,
  c3,
  f3,
  D3,
  //depends on ColumnFaceting
  A3,
  //depends on ColumnFiltering
  I3,
  b3,
  //depends on RowSorting
  M3,
  N3,
  j3,
  z3,
  R3
];
function G3(n) {
  var r, l;
  const i = [...B3, ...(r = n._features) != null ? r : []];
  let u = {
    _features: i
  };
  const c = u._features.reduce((S, C) => Object.assign(S, C.getDefaultOptions == null ? void 0 : C.getDefaultOptions(u)), {}), d = (S) => u.options.mergeOptions ? u.options.mergeOptions(c, S) : {
    ...c,
    ...S
  };
  let m = {
    ...{},
    ...(l = n.initialState) != null ? l : {}
  };
  u._features.forEach((S) => {
    var C;
    m = (C = S.getInitialState == null ? void 0 : S.getInitialState(m)) != null ? C : m;
  });
  const y = [];
  let b = !1;
  const h = {
    _features: i,
    options: {
      ...c,
      ...n
    },
    initialState: m,
    _queue: (S) => {
      y.push(S), b || (b = !0, Promise.resolve().then(() => {
        for (; y.length; )
          y.shift()();
        b = !1;
      }).catch((C) => setTimeout(() => {
        throw C;
      })));
    },
    reset: () => {
      u.setState(u.initialState);
    },
    setOptions: (S) => {
      const C = xr(S, u.options);
      u.options = d(C);
    },
    getState: () => u.options.state,
    setState: (S) => {
      u.options.onStateChange == null || u.options.onStateChange(S);
    },
    _getRowId: (S, C, w) => {
      var E;
      return (E = u.options.getRowId == null ? void 0 : u.options.getRowId(S, C, w)) != null ? E : `${w ? [w.id, C].join(".") : C}`;
    },
    getCoreRowModel: () => (u._getCoreRowModel || (u._getCoreRowModel = u.options.getCoreRowModel(u)), u._getCoreRowModel()),
    // The final calls start at the bottom of the model,
    // expanded rows, which then work their way up
    getRowModel: () => u.getPaginationRowModel(),
    //in next version, we should just pass in the row model as the optional 2nd arg
    getRow: (S, C) => {
      let w = (C ? u.getPrePaginationRowModel() : u.getRowModel()).rowsById[S];
      if (!w && (w = u.getCoreRowModel().rowsById[S], !w))
        throw new Error();
      return w;
    },
    _getDefaultColumnDef: be(() => [u.options.defaultColumn], (S) => {
      var C;
      return S = (C = S) != null ? C : {}, {
        header: (w) => {
          const E = w.header.column.columnDef;
          return E.accessorKey ? E.accessorKey : E.accessorFn ? E.id : null;
        },
        // footer: props => props.header.column.id,
        cell: (w) => {
          var E, R;
          return (E = (R = w.renderValue()) == null || R.toString == null ? void 0 : R.toString()) != null ? E : null;
        },
        ...u._features.reduce((w, E) => Object.assign(w, E.getDefaultColumnDef == null ? void 0 : E.getDefaultColumnDef()), {}),
        ...S
      };
    }, Ce(n, "debugColumns")),
    _getColumnDefs: () => u.options.columns,
    getAllColumns: be(() => [u._getColumnDefs()], (S) => {
      const C = function(w, E, R) {
        return R === void 0 && (R = 0), w.map((T) => {
          const A = a3(u, T, R, E), j = T;
          return A.columns = j.columns ? C(j.columns, A, R + 1) : [], A;
        });
      };
      return C(S);
    }, Ce(n, "debugColumns")),
    getAllFlatColumns: be(() => [u.getAllColumns()], (S) => S.flatMap((C) => C.getFlatColumns()), Ce(n, "debugColumns")),
    _getAllFlatColumnsById: be(() => [u.getAllFlatColumns()], (S) => S.reduce((C, w) => (C[w.id] = w, C), {}), Ce(n, "debugColumns")),
    getAllLeafColumns: be(() => [u.getAllColumns(), u._getOrderColumnsFn()], (S, C) => {
      let w = S.flatMap((E) => E.getLeafColumns());
      return C(w);
    }, Ce(n, "debugColumns")),
    getColumn: (S) => u._getAllFlatColumnsById()[S]
  };
  Object.assign(u, h);
  for (let S = 0; S < u._features.length; S++) {
    const C = u._features[S];
    C == null || C.createTable == null || C.createTable(u);
  }
  return u;
}
function F3() {
  return (n) => be(() => [n.options.data], (r) => {
    const l = {
      rows: [],
      flatRows: [],
      rowsById: {}
    }, i = function(u, c, d) {
      c === void 0 && (c = 0);
      const p = [];
      for (let y = 0; y < u.length; y++) {
        const b = s3(n, n._getRowId(u[y], y, d), u[y], y, c, void 0, d == null ? void 0 : d.id);
        if (l.flatRows.push(b), l.rowsById[b.id] = b, p.push(b), n.options.getSubRows) {
          var m;
          b.originalSubRows = n.options.getSubRows(u[y], y), (m = b.originalSubRows) != null && m.length && (b.subRows = i(b.originalSubRows, c + 1, b));
        }
      }
      return p;
    };
    return l.rows = i(r), l;
  }, Ce(n.options, "debugTable", "getRowModel", () => n._autoResetPageIndex()));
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
function F0(n, r) {
  return n ? q3(n) ? /* @__PURE__ */ g.createElement(n, r) : n : null;
}
function q3(n) {
  return Y3(n) || typeof n == "function" || k3(n);
}
function Y3(n) {
  return typeof n == "function" && (() => {
    const r = Object.getPrototypeOf(n);
    return r.prototype && r.prototype.isReactComponent;
  })();
}
function k3(n) {
  return typeof n == "object" && typeof n.$$typeof == "symbol" && ["react.memo", "react.forward_ref"].includes(n.$$typeof.description);
}
function K3(n) {
  const r = {
    state: {},
    // Dummy state
    onStateChange: () => {
    },
    // noop
    renderFallbackValue: null,
    ...n
  }, [l] = g.useState(() => ({
    current: G3(r)
  })), [i, u] = g.useState(() => l.current.initialState);
  return l.current.setOptions((c) => ({
    ...c,
    ...n,
    state: {
      ...i,
      ...n.state
    },
    // Similarly, we'll maintain both our internal state and any user-provided
    // state.
    onStateChange: (d) => {
      u(d), n.onStateChange == null || n.onStateChange(d);
    }
  })), l.current;
}
const X3 = {
  renewalFailed: "Grant renewal failed. Check the connection revision, workspace permissions and linked secret.",
  expiresSoon: "Expiring soon",
  managedRenewal: "Renew on use",
  awaitingRenewal: "Awaiting authorized use",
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
  rotateDescription: "Review affected grants. Managed grants can follow the new version. Reissue manual grants.",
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
  invalidSecretName: "Enter a name without leading or trailing spaces, markup characters, or control characters.",
  invalidSecretValue: "Enter a secret value (up to 48 KB).",
  invalidForm: "Review the highlighted fields.",
  mutationFailed: "The operation failed. Refresh and try again.",
  forbidden: "You no longer have permission for this operation.",
  conflict: "The secret changed. Refresh before trying again.",
  rateLimited: "Too many requests. Wait briefly and try again."
}, Z3 = {
  renewalFailed: "認可の更新に失敗しました。接続バージョン、ワークスペースの権限、シークレットを確認してください。",
  expiresSoon: "まもなく期限切れ",
  managedRenewal: "利用時に自動更新",
  awaitingRenewal: "次の認可済み利用を待機中",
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
  rotateDescription: "関連する許可を確認してください。管理対象の許可は引き継げます。手動の許可は再発行してください。",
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
  invalidSecretName: "名前を入力してください。前後の空白、< >、制御文字は使用できません。",
  invalidSecretValue: "シークレット値を入力してください（48 KB 以内）。",
  invalidForm: "入力内容を確認してください。",
  mutationFailed: "操作に失敗しました。更新して再試行してください。",
  forbidden: "この操作を行う権限がありません。",
  conflict: "Secret が変更されました。更新して再試行してください。",
  rateLimited: "リクエストが多すぎます。しばらく待って再試行してください。"
}, Q3 = {
  renewalFailed: "授权续期失败，请检查连接版本、工作区权限和关联密钥。",
  expiresSoon: "即将到期",
  managedRenewal: "按需自动续期",
  awaitingRenewal: "等待下次授权使用",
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
  actions: "操作",
  moreActions: "更多操作",
  viewDetails: "详情",
  empty: "暂无密钥。添加密钥后，可选择哪些模型连接能够使用它。",
  loading: "正在加载密钥…",
  loadFailed: "无法加载密钥。",
  retry: "重试",
  previous: "上一页",
  next: "下一页",
  page: "第 {page} 页",
  rowsPerPage: "每页行数",
  details: "密钥详情",
  detailsDescription: "查看哪些连接可以使用此密钥。如需替换，请选择轮换密钥。",
  secretId: "密钥 ID",
  created: "创建时间",
  updated: "更新时间",
  securityNote: "保存后的值不能查看或复制。如需替换，请执行轮换。",
  rotate: "轮换",
  revokeSecret: "撤销密钥",
  grants: "使用范围",
  issueGrant: "允许连接使用",
  noGrants: "还没有连接可以使用此密钥。",
  grantLoadFailed: "无法加载使用授权。",
  route: "路由",
  connection: "连接",
  expires: "到期时间",
  issued: "发放时间",
  revokeGrant: "撤销授权",
  createTitle: "新增密钥",
  createDescription: "请先妥善保管原始密钥，保存后无法再次查看或复制。",
  rotateTitle: "轮换密钥",
  rotateDescription: "请确认关联授权。轮换时可延续托管授权，手动授权需重新签发。",
  grantTitle: "允许连接使用密钥",
  grantDescription: "选择要使用密钥的模型和供应商连接，再设置使用期限。",
  revokeSecretTitle: "确定撤销这个密钥？",
  revokeSecretDescription: "这会立即禁用密钥及其所有有效授权，且无法撤销。",
  revokeGrantTitle: "确定撤销这个使用授权？",
  revokeGrantDescription: "对应的模型路由将不能再使用这把密钥。",
  secretValue: "密钥值",
  secretValueHint: "输入密钥原值。保存后无法再次查看。",
  reason: "原因",
  reasonPlaceholder: "为什么要撤销？",
  routeKey: "模型调用名称",
  routeRevision: "路由版本",
  connectionKey: "供应商连接",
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
  invalidSecretName: "名称不能为空，首尾不能有空格，且不能包含 < > 或控制字符。",
  invalidSecretValue: "请输入密钥值（不超过 48 KB）。",
  invalidForm: "请检查标记的字段。",
  mutationFailed: "操作失败，请刷新后重试。",
  forbidden: "你已无权执行此操作。",
  conflict: "密钥已发生变化，请刷新后重试。",
  rateLimited: "请求过于频繁，请稍后重试。"
}, J3 = { "en-US": X3, "zh-CN": Q3, "ja-JP": Z3 };
function W3(n) {
  const r = n.trim().toLowerCase();
  return r === "zh" || r.startsWith("zh-") ? "zh-CN" : r === "ja" || r.startsWith("ja-") ? "ja-JP" : "en-US";
}
function ez(n) {
  const r = W3(n), l = J3[r], i = new Intl.DateTimeFormat(r, { dateStyle: "medium", timeStyle: "short" });
  return {
    locale: r,
    text(u, c = {}) {
      return Object.entries(c).reduce((d, [p, m]) => d.replaceAll(`{${p}}`, String(m)), l[u]);
    },
    dateTime(u) {
      return i.format(new Date(u));
    }
  };
}
function tz({ host: n, scope: r }) {
  var Q, Z, ue, ee, xe;
  const l = g.useMemo(() => ez(n.locale), [n.locale]), [i, u] = g.useState({ index: 0, cursors: [void 0] }), [c, d] = g.useState(20), [p, m] = g.useState({ loading: !0 }), [y, b] = g.useState(0), [h, S] = g.useState(""), [C, w] = g.useState("all"), [E, R] = g.useState(), [T, A] = g.useState(), [j, N] = g.useState(), [z, $] = g.useState();
  g.useEffect(() => {
    const J = new AbortController();
    return m((pe) => ({ ...pe, loading: !0, error: void 0 })), K0(n, r, i.cursors[i.index], J.signal, c).then(
      (pe) => m({ loading: !1, value: pe }),
      (pe) => {
        J.signal.aborted || m((D) => ({ ...D, loading: !1, error: lm(pe) }));
      }
    ), () => J.abort();
  }, [n, r, i.index, i.cursors, c, y]);
  const H = h.trim() !== "" || C !== "all";
  function G() {
    S(""), w("all");
  }
  const X = g.useMemo(() => {
    var pe;
    const J = h.trim().toLocaleLowerCase(l.locale);
    return (((pe = p.value) == null ? void 0 : pe.items) ?? []).filter((D) => (C === "all" || D.status === C) && (J === "" || D.name.toLocaleLowerCase(l.locale).includes(J) || [D.kind, D.secretId, li(D.kind, l)].some((q) => q.toLocaleLowerCase(l.locale).includes(J))));
  }, [h, (Q = p.value) == null ? void 0 : Q.items, C, l.locale]), te = g.useMemo(() => {
    var J, pe, D;
    return {
      total: ((J = p.value) == null ? void 0 : J.items.length) ?? 0,
      active: ((pe = p.value) == null ? void 0 : pe.items.filter((q) => q.status === "active").length) ?? 0,
      revoked: ((D = p.value) == null ? void 0 : D.items.filter((q) => q.status === "revoked").length) ?? 0
    };
  }, [(Z = p.value) == null ? void 0 : Z.items]), ie = g.useMemo(() => [
    { id: "name", header: l.text("name"), cell: ({ row: J }) => /* @__PURE__ */ x.jsx("span", { className: "ps-primary-cell", children: /* @__PURE__ */ x.jsx("strong", { children: J.original.name }) }) },
    { id: "impact", header: l.locale === "zh-CN" ? "使用位置" : "Consumers and grants", cell: ({ row: J }) => /* @__PURE__ */ x.jsx(pz, { item: J.original, t: l }) },
    { id: "kind", header: l.text("kind"), cell: ({ row: J }) => li(J.original.kind, l) },
    { id: "status", header: l.text("status"), cell: ({ row: J }) => /* @__PURE__ */ x.jsx(cz, { status: J.original.status, t: l }) },
    { id: "rotated", header: l.text("rotated"), cell: ({ row: J }) => /* @__PURE__ */ x.jsx("time", { dateTime: J.original.lastRotatedAt, children: l.dateTime(J.original.lastRotatedAt) }) },
    {
      id: "actions",
      header: l.text("actions"),
      cell: ({ row: J }) => {
        const pe = J.original, D = pe.status !== "active";
        return /* @__PURE__ */ x.jsx(
          n3,
          {
            moreLabel: l.text("moreActions"),
            actions: [
              { key: "rotate", label: l.text("rotate"), disabled: D, onClick: () => {
                N(pe), A("rotate");
              } },
              { key: "grant", label: l.text("issueGrant"), disabled: D, onClick: () => {
                N(pe), A("grant");
              } },
              { key: "revoke", label: l.text("revokeSecret"), variant: "danger", disabled: D, onClick: () => $(pe) }
            ]
          }
        );
      }
    }
  ], [l]), ae = K3({ data: X, columns: ie, getCoreRowModel: F3() });
  function W() {
    b((J) => J + 1);
  }
  function se(J) {
    J && (E == null ? void 0 : E.secretId) === J.secretId && R(J), A(void 0), N(void 0), W();
  }
  function de(J) {
    d(J), u({ index: 0, cursors: [void 0] });
  }
  function F() {
    var pe;
    const J = (pe = p.value) == null ? void 0 : pe.nextCursor;
    J && u((D) => {
      const q = D.index + 1, k = D.cursors.slice(0, q);
      return k[q] = J, { index: q, cursors: k };
    });
  }
  return /* @__PURE__ */ x.jsxs("main", { className: "ps-page", children: [
    /* @__PURE__ */ x.jsxs("header", { className: "ps-page-header", children: [
      /* @__PURE__ */ x.jsxs("div", { className: "praxis-title", children: [
        /* @__PURE__ */ x.jsx("h1", { children: r === "own" ? l.text("ownTitle") : ((ue = n.keyManagement) == null ? void 0 : ue.title) ?? l.text("tenantTitle") }),
        /* @__PURE__ */ x.jsx(
          "praxis-tip",
          {
            label: l.text(r === "own" ? "ownTitle" : "tenantTitle"),
            text: [l.text(r === "own" ? "ownBoundaryTitle" : "tenantBoundaryTitle"), l.text(r === "own" ? "ownDescription" : "tenantDescription")].filter(Boolean).join("：")
          }
        )
      ] }),
      /* @__PURE__ */ x.jsxs(at, { variant: "primary", onClick: () => A("create"), children: [
        /* @__PURE__ */ x.jsx(nw, { "aria-hidden": "true", size: 16 }),
        l.text("addSecret")
      ] })
    ] }),
    r === "tenant" && n.keyManagement && /* @__PURE__ */ x.jsx("div", { ref: n.keyManagement.tabs }),
    p.value && /* @__PURE__ */ x.jsxs("section", { className: "ps-summary", "aria-label": l.text("status"), children: [
      /* @__PURE__ */ x.jsx(mp, { label: l.text("totalSecrets"), value: te.total, icon: /* @__PURE__ */ x.jsx(Fj, { "aria-hidden": "true", size: 18 }) }),
      /* @__PURE__ */ x.jsx(mp, { label: l.text("activeSecrets"), value: te.active, tone: "success" }),
      /* @__PURE__ */ x.jsx(mp, { label: l.text("revokedSecrets"), value: te.revoked, tone: "danger" })
    ] }),
    /* @__PURE__ */ x.jsxs("section", { className: "ps-workspace", children: [
      p.error && p.value && /* @__PURE__ */ x.jsxs("div", { className: "ps-error", role: "alert", children: [
        l.text("loadFailed"),
        " ",
        /* @__PURE__ */ x.jsx(at, { onClick: W, children: l.text("retry") })
      ] }),
      /* @__PURE__ */ x.jsxs("div", { className: "ps-toolbar", children: [
        /* @__PURE__ */ x.jsxs("label", { className: "ps-search", children: [
          /* @__PURE__ */ x.jsx("span", { className: "ps-sr-only", children: l.text("search") }),
          /* @__PURE__ */ x.jsx(Kj, { "aria-hidden": "true", size: 16 }),
          /* @__PURE__ */ x.jsx(fi, { type: "search", value: h, onChange: (J) => S(J.target.value), placeholder: l.text("searchPlaceholder") })
        ] }),
        /* @__PURE__ */ x.jsxs(Ns, { "aria-label": l.text("status"), value: C, onChange: (J) => w(J.target.value), children: [
          /* @__PURE__ */ x.jsx(Ht, { value: "all", children: l.text("allStatuses") }),
          /* @__PURE__ */ x.jsx(Ht, { value: "active", children: l.text("active") }),
          /* @__PURE__ */ x.jsx(Ht, { value: "revoked", children: l.text("revoked") })
        ] }),
        H && X.length > 0 && /* @__PURE__ */ x.jsx(at, { variant: "ghost", onClick: G, children: l.text("filterReset") })
      ] }),
      /* @__PURE__ */ x.jsx("div", { className: "ps-table-boundary", "data-praxis-records": !0, "aria-busy": p.loading, children: /* @__PURE__ */ x.jsxs("table", { className: "ps-table", children: [
        /* @__PURE__ */ x.jsx("thead", { children: ae.getHeaderGroups().map((J) => /* @__PURE__ */ x.jsx("tr", { children: J.headers.map((pe) => /* @__PURE__ */ x.jsx("th", { children: F0(pe.column.columnDef.header, pe.getContext()) }, pe.id)) }, J.id)) }),
        /* @__PURE__ */ x.jsxs("tbody", { children: [
          p.loading && !p.value ? /* @__PURE__ */ x.jsx(vp, { columns: ie.length, text: l.text("loading") }) : null,
          !p.loading && p.error && !p.value ? /* @__PURE__ */ x.jsx(vp, { columns: ie.length, text: l.text("loadFailed"), action: l.text("retry"), onAction: W }) : null,
          !p.loading && !p.error && X.length === 0 ? /* @__PURE__ */ x.jsx(vp, { columns: ie.length, text: l.text(H ? "noMatch" : "empty"), action: H ? l.text("filterReset") : void 0, onAction: H ? G : void 0 }) : null,
          ae.getRowModel().rows.map((J) => /* @__PURE__ */ x.jsx("tr", { tabIndex: 0, onClick: () => R((pe) => (pe == null ? void 0 : pe.secretId) === J.original.secretId ? void 0 : J.original), onKeyDown: (pe) => {
            (pe.key === "Enter" || pe.key === " ") && (pe.preventDefault(), R((D) => (D == null ? void 0 : D.secretId) === J.original.secretId ? void 0 : J.original));
          }, children: J.getVisibleCells().map((pe) => /* @__PURE__ */ x.jsx("td", { "data-label": typeof pe.column.columnDef.header == "string" ? pe.column.columnDef.header : void 0, children: F0(pe.column.columnDef.cell, pe.getContext()) }, pe.id)) }, J.id))
        ] })
      ] }) }),
      ((((ee = p.value) == null ? void 0 : ee.items.length) ?? 0) > 0 || i.index > 0) && /* @__PURE__ */ x.jsxs("footer", { className: "ps-pagination", children: [
        /* @__PURE__ */ x.jsx("span", { children: l.text("page", { page: i.index + 1 }) }),
        /* @__PURE__ */ x.jsxs("div", { className: "ps-pagination__controls", children: [
          /* @__PURE__ */ x.jsxs("label", { children: [
            /* @__PURE__ */ x.jsx("span", { children: l.text("rowsPerPage") }),
            /* @__PURE__ */ x.jsxs(Ns, { "aria-label": l.text("rowsPerPage"), value: String(c), onChange: (J) => de(Number(J.target.value)), children: [
              /* @__PURE__ */ x.jsx(Ht, { value: "10", children: "10" }),
              /* @__PURE__ */ x.jsx(Ht, { value: "20", children: "20" }),
              /* @__PURE__ */ x.jsx(Ht, { value: "50", children: "50" }),
              /* @__PURE__ */ x.jsx(Ht, { value: "100", children: "100" })
            ] })
          ] }),
          /* @__PURE__ */ x.jsx(at, { disabled: i.index === 0 || p.loading, onClick: () => u((J) => ({ ...J, index: J.index - 1 })), children: l.text("previous") }),
          /* @__PURE__ */ x.jsx(at, { disabled: !((xe = p.value) != null && xe.nextCursor) || p.loading, onClick: F, children: l.text("next") })
        ] })
      ] })
    ] }),
    /* @__PURE__ */ x.jsx(nz, { value: E, host: n, scope: r, t: l, onClose: () => R(void 0), onRotate: () => {
      N(E), A("rotate");
    }, onGrant: () => {
      N(E), A("grant");
    }, onRevoke: () => E && $(E) }),
    /* @__PURE__ */ x.jsx(rz, { open: T === "create", host: n, scope: r, t: l, onOpenChange: (J) => {
      J || A(void 0);
    }, onComplete: se }),
    /* @__PURE__ */ x.jsx(lz, { target: T === "rotate" ? j ?? E : void 0, host: n, scope: r, t: l, onOpenChange: (J) => {
      J || (A(void 0), N(void 0));
    }, onComplete: se }),
    /* @__PURE__ */ x.jsx(az, { target: T === "grant" ? j ?? E : void 0, host: n, scope: r, t: l, onOpenChange: (J) => {
      J || (A(void 0), N(void 0));
    }, onComplete: () => {
      A(void 0), N(void 0), W();
    } }),
    /* @__PURE__ */ x.jsx(uz, { target: z, host: n, scope: r, t: l, onOpenChange: (J) => {
      J || $(void 0);
    }, onComplete: (J) => {
      $(void 0), (E == null ? void 0 : E.secretId) === J.secretId && R(J), W();
    } })
  ] });
}
function nz({ value: n, host: r, scope: l, t: i, onClose: u, onRotate: c, onGrant: d, onRevoke: p }) {
  return /* @__PURE__ */ x.jsx(t3, { open: !!n, title: (n == null ? void 0 : n.name) ?? "", description: i.text("detailsDescription"), collapseLabel: i.text("collapse"), onClose: u, children: n ? /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
    /* @__PURE__ */ x.jsxs("div", { className: "ps-detail-actions", children: [
      /* @__PURE__ */ x.jsxs(at, { onClick: c, disabled: n.status !== "active", children: [
        /* @__PURE__ */ x.jsx(kj, { "aria-hidden": "true", size: 15 }),
        i.text("rotate")
      ] }),
      /* @__PURE__ */ x.jsxs(at, { variant: "danger", onClick: p, disabled: n.status !== "active", children: [
        /* @__PURE__ */ x.jsx(Xj, { "aria-hidden": "true", size: 15 }),
        i.text("revokeSecret")
      ] })
    ] }),
    /* @__PURE__ */ x.jsxs("div", { className: "ps-security-note", children: [
      /* @__PURE__ */ x.jsx(qj, { "aria-hidden": "true", size: 17 }),
      /* @__PURE__ */ x.jsx("span", { children: i.text("securityNote") })
    ] }),
    /* @__PURE__ */ x.jsx(q0, { values: [[i.text("kind"), li(n.kind, i)], [i.text("status"), i.text(n.status)], [i.text("created"), i.dateTime(n.createdAt)], [i.text("updated"), i.dateTime(n.updatedAt)], [i.text("rotated"), i.dateTime(n.lastRotatedAt)]] }),
    /* @__PURE__ */ x.jsxs("details", { children: [
      /* @__PURE__ */ x.jsx("summary", { style: { cursor: "pointer" }, children: i.locale === "zh-CN" ? "技术详情" : i.locale === "ja-JP" ? "技術情報" : "Technical details" }),
      /* @__PURE__ */ x.jsx(q0, { values: [[i.text("secretId"), n.secretId], [i.text("version"), "v" + n.version]] })
    ] }),
    /* @__PURE__ */ x.jsx(oz, { secret: n, host: r, scope: l, t: i, onIssue: d })
  ] }) : null });
}
function oz({ secret: n, host: r, scope: l, t: i, onIssue: u }) {
  var h, S, C;
  const [c, d] = g.useState({ loading: !0 }), [p, m] = g.useState(0), [y, b] = g.useState();
  return g.useEffect(() => {
    const w = new AbortController();
    return d((E) => ({ ...E, loading: !0, error: void 0 })), Sp(r, l, n.secretId, w.signal).then((E) => d({ loading: !1, value: E }), (E) => {
      w.signal.aborted || d({ loading: !1, error: lm(E) });
    }), () => w.abort();
  }, [r, l, n.secretId, p]), /* @__PURE__ */ x.jsxs("section", { className: "ps-grants", children: [
    /* @__PURE__ */ x.jsxs("div", { className: "ps-section-heading", children: [
      /* @__PURE__ */ x.jsxs("div", { children: [
        /* @__PURE__ */ x.jsx("h2", { children: i.text("grants") }),
        /* @__PURE__ */ x.jsx("span", { children: ((h = c.value) == null ? void 0 : h.items.length) ?? 0 })
      ] }),
      /* @__PURE__ */ x.jsxs(at, { variant: "primary", onClick: u, disabled: n.status !== "active", children: [
        /* @__PURE__ */ x.jsx(nw, { "aria-hidden": "true", size: 15 }),
        i.text("issueGrant")
      ] })
    ] }),
    c.loading && !c.value ? /* @__PURE__ */ x.jsx("p", { className: "ps-state", children: i.text("loading") }) : null,
    c.error && !c.value ? /* @__PURE__ */ x.jsxs("p", { className: "ps-state", children: [
      i.text("grantLoadFailed"),
      " ",
      /* @__PURE__ */ x.jsx(at, { variant: "ghost", onClick: () => m((w) => w + 1), children: i.text("retry") })
    ] }) : null,
    !c.loading && ((S = c.value) == null ? void 0 : S.items.length) === 0 ? /* @__PURE__ */ x.jsx("p", { className: "ps-state", children: i.text("noGrants") }) : null,
    /* @__PURE__ */ x.jsx("div", { className: "ps-grant-list", children: (C = c.value) == null ? void 0 : C.items.map((w) => {
      const E = Date.parse(w.expiresAt) - Date.now(), R = w.autoRenew && w.status !== "revoked", T = !R && w.status !== "revoked" && Number.isFinite(E) && E > 0 && E <= 6 * 3600 * 1e3;
      return /* @__PURE__ */ x.jsxs("article", { className: "ps-grant-card", children: [
        /* @__PURE__ */ x.jsxs("div", { children: [
          /* @__PURE__ */ x.jsx("strong", { children: w.routeKey }),
          " ",
          /* @__PURE__ */ x.jsx(im, { purpose: w.purpose, connection: w.connectionKey }),
          R && w.renewalFailed ? /* @__PURE__ */ x.jsx("p", { role: "alert", children: i.text("renewalFailed") }) : null,
          /* @__PURE__ */ x.jsxs("div", { style: { display: "flex", gap: "6px", alignItems: "center" }, children: [
            T ? /* @__PURE__ */ x.jsx(ws, { tone: "warning", children: i.text("expiresSoon") }) : null,
            R && /* @__PURE__ */ x.jsx(ws, { tone: "neutral", children: i.text("managedRenewal") }),
            /* @__PURE__ */ x.jsx(ws, { tone: fz(w.status), children: R && !w.renewalFailed && w.status === "expired" ? i.text("awaitingRenewal") : i.text(w.status) })
          ] })
        ] }),
        /* @__PURE__ */ x.jsxs("dl", { children: [
          /* @__PURE__ */ x.jsx("dt", { children: i.text("connection") }),
          /* @__PURE__ */ x.jsx("dd", { children: w.connectionKey }),
          /* @__PURE__ */ x.jsx("dt", { children: i.text("expires") }),
          /* @__PURE__ */ x.jsx("dd", { children: i.dateTime(w.expiresAt) })
        ] }),
        /* @__PURE__ */ x.jsx(at, { variant: "ghost", disabled: w.status === "revoked" || !R && w.status === "expired", onClick: () => b(w), children: i.text("revokeGrant") })
      ] }, w.grantId);
    }) }),
    /* @__PURE__ */ x.jsx(sz, { target: y, host: r, scope: l, t: i, onOpenChange: (w) => {
      w || b(void 0);
    }, onComplete: () => {
      b(void 0), m((w) => w + 1);
    } })
  ] });
}
function rz({ open: n, host: r, scope: l, t: i, onOpenChange: u, onComplete: c }) {
  const [d, p] = g.useState(""), [m, y] = g.useState("provider_api_key"), [b, h] = g.useState(""), S = ec(), [C, w] = g.useState({});
  g.useEffect(() => {
    n || (p(""), y("provider_api_key"), h(""), w({}), S.reset());
  }, [n]);
  async function E(R) {
    R.preventDefault();
    const T = {};
    if (hw(d) || (T.name = i.text("invalidSecretName")), yw(b) || (T.value = i.text("invalidSecretValue")), w(T), T.name || T.value) {
      S.markInvalid();
      return;
    }
    await S.run(() => ER(r, l, { name: d, kind: m, secretValue: b }), c), h("");
  }
  return /* @__PURE__ */ x.jsx(em, { open: n, onOpenChange: (R) => {
    S.loading || u(R);
  }, children: /* @__PURE__ */ x.jsx(tm, { title: i.text("createTitle"), description: i.text("createDescription"), closeLabel: i.text("close"), children: /* @__PURE__ */ x.jsxs("form", { className: "ps-form", noValidate: !0, onSubmit: E, children: [
    /* @__PURE__ */ x.jsx(Ao, { label: i.text("name"), error: C.name, children: /* @__PURE__ */ x.jsx(fi, { value: d, onChange: (R) => p(R.target.value), maxLength: 160, autoFocus: !0 }) }),
    /* @__PURE__ */ x.jsx(Ao, { label: i.text("kind"), children: /* @__PURE__ */ x.jsxs(Ns, { value: m, onChange: (R) => y(R.target.value), children: [
      /* @__PURE__ */ x.jsx(Ht, { value: "provider_api_key", children: li("provider_api_key", i) }),
      /* @__PURE__ */ x.jsx(Ht, { value: "bearer_token", children: li("bearer_token", i) }),
      /* @__PURE__ */ x.jsx(Ht, { value: "generic_credential", children: li("generic_credential", i) })
    ] }) }),
    /* @__PURE__ */ x.jsx(vw, { value: b, setValue: h, t: i, error: C.value }),
    " ",
    /* @__PURE__ */ x.jsx(tc, { mutation: S, t: i }),
    /* @__PURE__ */ x.jsx(mw, { mutation: S, t: i, submit: i.text("save"), onCancel: () => u(!1) })
  ] }) }) });
}
function lz({ target: n, host: r, scope: l, t: i, onOpenChange: u, onComplete: c }) {
  return n ? /* @__PURE__ */ x.jsx(iz, { target: n, host: r, scope: l, t: i, cancel: () => u(!1), complete: c }, n.secretId) : null;
}
function iz({ target: n, host: r, scope: l, t: i, cancel: u, complete: c }) {
  const [d, p] = g.useState(""), [m, y] = g.useState(), [b, h] = g.useState(!1), [S, C] = g.useState(0), [w, E] = g.useState(!1), [R, T] = g.useState(), [A, j] = g.useState([]), [N, z] = g.useState(!1), $ = ec(), H = g.useRef(void 0);
  g.useEffect(() => {
    const W = new AbortController();
    return H.current = W, h(!1), Sp(r, l, n.secretId, W.signal).then((se) => {
      W.signal.aborted || y(se.items.filter((de) => de.status !== "revoked" && de.secretVersion === n.version && (de.autoRenew || de.status !== "expired")));
    }).catch(() => {
      W.signal.aborted || h(!0);
    }), () => W.abort();
  }, [r, l, n, S]);
  const G = (m == null ? void 0 : m.filter((W) => W.autoRenew)) ?? [], X = i.locale === "zh-CN";
  async function te(W) {
    const se = H.current.signal;
    z(!0), j([]);
    try {
      const de = (await Sp(r, l, W.secretId, se)).items, F = [];
      for (const Q of G) {
        se.throwIfAborted();
        const Z = de.find((ue) => ue.grantId === Q.grantId);
        if (!Z || Z.secretVersion !== W.version || Z.status === "revoked") {
          F.push(Q.connectionKey + (X ? " · 授权已变化，请重新检查绑定。" : " · Grant changed. Check the binding."));
          continue;
        }
        if (!["git_discovery", "model_discovery"].includes(Q.purpose)) {
          F.push(Q.routeKey + " · " + Q.routeRevision + (X ? " · 已核对授权版本，未执行工作区或推理请求。" : " · Grant version checked. No workspace or inference request sent."));
          continue;
        }
        try {
          if (!r.verifyRotation) throw Error("permission");
          await r.verifyRotation(Q.purpose === "git_discovery" ? "git" : "model", Q.connectionKey, W.secretId, Q.grantId, se), F.push(Q.connectionKey + (X ? " · 已通过上游连接验证" : " · Upstream verified"));
        } catch (ue) {
          const ee = ue instanceof Error ? ue.message : "";
          F.push(Q.connectionKey + " · " + (X ? ee === "permission" ? "缺少连接管理权限，请联系管理员验证。" : ee === "changed" ? "连接已停用或绑定变化，请检查关联。" : "验证失败。检查上游访问权限，用有效凭据再次轮换后重新验证。" : "Verification failed. Check binding and permissions, then rotate with a valid credential and retry."));
        }
        j([...F]);
      }
      j(F);
    } catch {
      se.aborted || j([X ? "授权回读失败，请重新检查。" : "Grant lookup failed. Retry verification."]);
    } finally {
      se.aborted || z(!1);
    }
  }
  function ie() {
    $.loading || (R ? c(R) : u());
  }
  async function ae(W) {
    if (W.preventDefault(), !m || $.loading || R || G.length > 512 || m.length && !w || !yw(d)) {
      $.markInvalid();
      return;
    }
    await $.run(() => wR(r, l, { secretId: n.secretId, secretValue: d, expectedVersion: n.version, renewManaged: G.map((se) => se.grantId).sort() }), (se) => {
      T(se), G.length && te(se);
    }), p("");
  }
  return /* @__PURE__ */ x.jsx(em, { open: !0, onOpenChange: (W) => {
    W || ie();
  }, children: /* @__PURE__ */ x.jsx(tm, { title: i.text("rotateTitle"), description: i.text("rotateDescription"), closeLabel: i.text("close"), children: m ? /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
    /* @__PURE__ */ x.jsxs("strong", { children: [
      n.name,
      " · ",
      m.length,
      " ",
      X ? "项授权受影响" : "affected grants"
    ] }),
    /* @__PURE__ */ x.jsx("div", { style: { maxHeight: "25vh", overflow: "auto", overflowWrap: "anywhere" }, children: m.map((W) => /* @__PURE__ */ x.jsxs("p", { children: [
      /* @__PURE__ */ x.jsx(im, { purpose: W.purpose, connection: W.connectionKey }),
      " · ",
      W.routeKey,
      " · ",
      W.routeRevision,
      " · ",
      W.autoRenew ? X ? "托管" : "Managed" : X ? "手动，需重新签发" : "Manual, reissue required"
    ] }, W.grantId)) }),
    R ? /* @__PURE__ */ x.jsxs(x.Fragment, { children: [
      /* @__PURE__ */ x.jsxs("p", { role: "status", children: [
        X ? "已更新密钥版本" : "Secret updated",
        " ",
        R.version,
        " ",
        N && i.text("loading")
      ] }),
      /* @__PURE__ */ x.jsx("div", { style: { maxHeight: "24vh", overflow: "auto" }, children: A.map((W, se) => /* @__PURE__ */ x.jsx("p", { children: W }, se)) }),
      /* @__PURE__ */ x.jsxs("div", { className: "ps-form-actions", children: [
        /* @__PURE__ */ x.jsx(at, { type: "button", onClick: ie, children: i.text("close") }),
        G.length > 0 && /* @__PURE__ */ x.jsx(at, { type: "button", variant: "primary", disabled: N, onClick: () => void te(R), children: X ? "重新验证" : "Verify again" })
      ] })
    ] }) : /* @__PURE__ */ x.jsxs("form", { className: "ps-form", onSubmit: ae, children: [
      m.length > 0 && /* @__PURE__ */ x.jsxs("label", { children: [
        /* @__PURE__ */ x.jsx(o3, { checked: w, onChange: (W) => E(W.target.checked) }),
        X ? "确认影响范围，延续以上托管授权。手动授权将失效，需重新签发并更新绑定。" : "Confirm scope and carry managed grants forward. Reissue and rebind manual grants."
      ] }),
      G.length > 512 && /* @__PURE__ */ x.jsx("p", { role: "alert", children: X ? "托管授权超过 512 项，请先清理不再使用的授权。" : "Remove unused grants before rotating more than 512." }),
      /* @__PURE__ */ x.jsx(vw, { value: d, setValue: p, t: i, autoFocus: !0 }),
      /* @__PURE__ */ x.jsx(tc, { mutation: $, t: i }),
      /* @__PURE__ */ x.jsxs("div", { className: "ps-form-actions", children: [
        /* @__PURE__ */ x.jsx(at, { type: "button", disabled: $.loading, onClick: ie, children: i.text("cancel") }),
        /* @__PURE__ */ x.jsx(at, { variant: "primary", type: "submit", disabled: $.loading || G.length > 512 || !!m.length && !w, children: i.text("confirmRotate") })
      ] })
    ] })
  ] }) : b ? /* @__PURE__ */ x.jsxs("p", { role: "alert", children: [
    i.text("grantLoadFailed"),
    " ",
    /* @__PURE__ */ x.jsx(at, { onClick: () => C((W) => W + 1), children: i.text("retry") })
  ] }) : /* @__PURE__ */ x.jsx("p", { children: i.text("loading") }) }) });
}
function az({ target: n, host: r, scope: l, t: i, onOpenChange: u, onComplete: c }) {
  var w, E;
  const [d, p] = g.useState({ routeKey: "", routeRevision: "", connectionKey: "", connectionRevision: "", expiresInSeconds: 86400 }), [m, y] = g.useState({}), b = ec();
  g.useEffect(() => {
    n || (p({ routeKey: "", routeRevision: "", connectionKey: "", connectionRevision: "", expiresInSeconds: 86400 }), y({}), b.reset());
  }, [n]);
  function h(R, T) {
    y((A) => ({ ...A, [R]: void 0 })), p((A) => ({ ...A, [R]: T }));
  }
  async function S(R) {
    R.preventDefault();
    const T = i.locale === "zh-CN", A = {};
    if (ys(d.routeKey) || (A.routeKey = T ? "请选择或输入有效的模型调用名称。" : "Select or enter a valid route key."), ys(d.connectionKey) || (A.connectionKey = T ? "请选择或输入有效的供应商连接。" : "Select or enter a valid connection key."), ys(d.routeRevision) || (A.routeRevision = T ? "请填写有效的路由版本。" : "Enter a valid route revision."), ys(d.connectionRevision) || (A.connectionRevision = T ? "请填写有效的连接版本。" : "Enter a valid connection revision."), y(A), !n || Object.keys(A).length > 0) {
      b.markInvalid();
      return;
    }
    await b.run(() => RR(r, l, { secretId: n.secretId, ...d }), c);
  }
  const C = !!(d.routeKey && !d.routeRevision || d.connectionKey && !d.connectionRevision || m.routeRevision || m.connectionRevision);
  return /* @__PURE__ */ x.jsx(em, { open: !!n, onOpenChange: (R) => {
    b.loading || u(R);
  }, children: n ? /* @__PURE__ */ x.jsx(tm, { title: i.text("grantTitle"), description: i.text("grantDescription"), closeLabel: i.text("close"), children: /* @__PURE__ */ x.jsxs("form", { className: "ps-form ps-form-grid", noValidate: !0, onSubmit: S, children: [
    /* @__PURE__ */ x.jsx(Ao, { label: i.text("routeKey"), error: m.routeKey, children: /* @__PURE__ */ x.jsx("praxis-choice", { "aria-invalid": m.routeKey ? "true" : void 0, config: {
      label: i.text("routeKey"),
      value: d.routeKey,
      custom: !0,
      required: !0,
      load: (w = r.choices) == null ? void 0 : w.routes,
      onPick: (R, T) => {
        y((A) => ({ ...A, routeKey: void 0, routeRevision: void 0 })), p((A) => {
          var j, N, z;
          return {
            ...A,
            routeKey: R,
            routeRevision: ((j = T == null ? void 0 : T.meta) == null ? void 0 : j.routeRevision) ?? "",
            connectionKey: ((N = T == null ? void 0 : T.meta) == null ? void 0 : N.connectionKey) ?? "",
            connectionRevision: ((z = T == null ? void 0 : T.meta) == null ? void 0 : z.connectionRevision) ?? ""
          };
        });
      }
    } }) }),
    /* @__PURE__ */ x.jsx(Ao, { label: i.text("connectionKey"), error: m.connectionKey, children: /* @__PURE__ */ x.jsx("praxis-choice", { "aria-invalid": m.connectionKey ? "true" : void 0, config: {
      label: i.text("connectionKey"),
      value: d.connectionKey,
      custom: !0,
      required: !0,
      load: (E = r.choices) == null ? void 0 : E.connections,
      onPick: (R, T) => {
        y((A) => ({ ...A, connectionKey: void 0, connectionRevision: void 0 })), p((A) => {
          var j, N;
          return { ...A, connectionKey: ((j = T == null ? void 0 : T.meta) == null ? void 0 : j.connectionKey) ?? R, connectionRevision: ((N = T == null ? void 0 : T.meta) == null ? void 0 : N.connectionRevision) ?? "" };
        });
      }
    } }) }),
    /* @__PURE__ */ x.jsxs("details", { style: { gridColumn: "1 / -1" }, open: C, children: [
      /* @__PURE__ */ x.jsx("summary", { style: { cursor: "pointer" }, children: i.locale === "zh-CN" ? "高级设置" : i.locale === "ja-JP" ? "詳細設定" : "Advanced settings" }),
      /* @__PURE__ */ x.jsx(Ao, { label: i.text("routeRevision"), error: m.routeRevision, children: /* @__PURE__ */ x.jsx(fi, { value: d.routeRevision, onChange: (R) => h("routeRevision", R.target.value), required: !0 }) }),
      /* @__PURE__ */ x.jsx(Ao, { label: i.text("connectionRevision"), error: m.connectionRevision, children: /* @__PURE__ */ x.jsx(fi, { value: d.connectionRevision, onChange: (R) => h("connectionRevision", R.target.value), required: !0 }) })
    ] }),
    /* @__PURE__ */ x.jsx(Ao, { label: i.text("ttl"), children: /* @__PURE__ */ x.jsxs(Ns, { value: d.expiresInSeconds, onChange: (R) => h("expiresInSeconds", Number(R.target.value)), children: [
      /* @__PURE__ */ x.jsx(Ht, { value: 3600, children: i.text("oneHour") }),
      /* @__PURE__ */ x.jsx(Ht, { value: 21600, children: i.text("sixHours") }),
      /* @__PURE__ */ x.jsx(Ht, { value: 86400, children: i.text("oneDay") })
    ] }) }),
    /* @__PURE__ */ x.jsx(tc, { mutation: b, t: i }),
    /* @__PURE__ */ x.jsx(mw, { mutation: b, t: i, submit: i.text("confirmGrant"), onCancel: () => u(!1) })
  ] }) }) : null });
}
function uz({ target: n, host: r, scope: l, t: i, onOpenChange: u, onComplete: c }) {
  return /* @__PURE__ */ x.jsx(gw, { open: !!n, title: i.text("revokeSecretTitle"), description: i.text("revokeSecretDescription"), clientAction: (d) => n ? _R(r, l, { secretId: n.secretId, expectedVersion: n.version, reason: d }) : Promise.reject(), t: i, onOpenChange: u, onComplete: c });
}
function sz({ target: n, host: r, scope: l, t: i, onOpenChange: u, onComplete: c }) {
  return /* @__PURE__ */ x.jsx(gw, { open: !!n, title: i.text("revokeGrantTitle"), description: [n && n.routeKey + " · " + n.routeRevision, i.text("revokeGrantDescription")].filter(Boolean).join(" — "), clientAction: (d) => n ? TR(r, l, { secretId: n.secretId, grantId: n.grantId, expectedRevision: n.revision, reason: d }) : Promise.reject(), t: i, onOpenChange: u, onComplete: c });
}
function gw({ open: n, title: r, description: l, clientAction: i, t: u, onOpenChange: c, onComplete: d }) {
  const [p, m] = g.useState(""), y = ec();
  g.useEffect(() => {
    n || (m(""), y.reset());
  }, [n]);
  async function b(h) {
    if (h.preventDefault(), !hw(p)) {
      y.markInvalid();
      return;
    }
    await y.run(() => i(p), d);
  }
  return /* @__PURE__ */ x.jsx(Jj, { open: n, onOpenChange: (h) => {
    y.loading || c(h);
  }, children: /* @__PURE__ */ x.jsx(e3, { title: r, description: l, children: /* @__PURE__ */ x.jsxs("form", { className: "ps-form", noValidate: !0, onSubmit: b, children: [
    /* @__PURE__ */ x.jsx(Ao, { label: u.text("reason"), error: y.invalidInput ? u.text("invalidSecretName") : void 0, children: /* @__PURE__ */ x.jsx(fi, { value: p, onChange: (h) => m(h.target.value), placeholder: u.text("reasonPlaceholder"), maxLength: 256, required: !0, autoFocus: !0 }) }),
    /* @__PURE__ */ x.jsx(tc, { mutation: y, t: u }),
    /* @__PURE__ */ x.jsxs("div", { className: "ps-form-actions", children: [
      /* @__PURE__ */ x.jsx(Wj, { asChild: !0, children: /* @__PURE__ */ x.jsx(at, { type: "button", disabled: y.loading, children: u.text("cancel") }) }),
      /* @__PURE__ */ x.jsx(at, { variant: "danger", disabled: y.loading, children: y.loading ? u.text("working") : u.text("confirmRevoke") })
    ] })
  ] }) }) });
}
function ec() {
  const [n, r] = g.useState({ loading: !1 }), l = g.useRef(!0);
  return g.useEffect(() => (l.current = !0, () => {
    l.current = !1;
  }), []), {
    ...n,
    async run(i, u) {
      r({ loading: !0 });
      try {
        const c = await i();
        l.current && (r({ loading: !1 }), u(c));
      } catch (c) {
        l.current && r({ loading: !1, error: lm(c) });
      }
    },
    markInvalid() {
      r({ loading: !1, invalidInput: !0 });
    },
    reset() {
      r({ loading: !1 });
    }
  };
}
function tc({ mutation: n, t: r }) {
  return n.invalidInput ? /* @__PURE__ */ x.jsx("p", { className: "ps-form-error", role: "alert", children: r.text("invalidForm") }) : n.error ? /* @__PURE__ */ x.jsx("p", { className: "ps-form-error", role: "alert", children: dz(n.error, r) }) : null;
}
function mw({ mutation: n, t: r, submit: l, onCancel: i }) {
  return /* @__PURE__ */ x.jsxs("div", { className: "ps-form-actions", children: [
    /* @__PURE__ */ x.jsx(at, { type: "button", onClick: i, disabled: n.loading, children: r.text("cancel") }),
    /* @__PURE__ */ x.jsx(at, { variant: "primary", disabled: n.loading, children: n.loading ? r.text("working") : l })
  ] });
}
function Ao({ label: n, hint: r, error: l, children: i }) {
  const u = l && ai.isValidElement(i) ? ai.cloneElement(i, { "aria-invalid": !0 }) : i;
  return /* @__PURE__ */ x.jsxs("label", { className: "ps-field", children: [
    /* @__PURE__ */ x.jsxs("span", { className: r ? "praxis-title" : void 0, children: [
      n,
      r ? /* @__PURE__ */ x.jsx("praxis-tip", { label: n, text: r }) : null
    ] }),
    u,
    l ? /* @__PURE__ */ x.jsx("small", { className: "ps-field-error", role: "alert", children: l }) : null
  ] });
}
function vw({ value: n, setValue: r, t: l, autoFocus: i = !1, error: u }) {
  return /* @__PURE__ */ x.jsx(Ao, { label: l.text("secretValue"), hint: l.text("secretValueHint"), error: u, children: /* @__PURE__ */ x.jsx(fi, { type: "password", value: n, onChange: (c) => r(c.target.value), minLength: 1, maxLength: 49152, autoFocus: i, autoComplete: "new-password" }) });
}
function li(n, r) {
  return n === "provider_api_key" ? r.text("kindProvider") : n === "api_key" ? r.text("kindApi") : n === "bearer_token" ? r.text("kindBearer") : n === "generic_credential" ? r.text("kindGeneric") : n;
}
function mp({ label: n, value: r, tone: l, icon: i }) {
  return /* @__PURE__ */ x.jsxs("div", { className: `ps-summary-item ${l ? `ps-summary-item--${l}` : ""}`, children: [
    /* @__PURE__ */ x.jsxs("span", { children: [
      i,
      n
    ] }),
    /* @__PURE__ */ x.jsx("strong", { children: r })
  ] });
}
function vp({ columns: n, text: r, action: l, onAction: i }) {
  return /* @__PURE__ */ x.jsx("tr", { children: /* @__PURE__ */ x.jsx("td", { colSpan: n, children: /* @__PURE__ */ x.jsxs("div", { className: "ps-state", children: [
    r,
    l && i ? /* @__PURE__ */ x.jsx(at, { variant: "ghost", onClick: i, children: l }) : null
  ] }) }) });
}
function q0({ values: n }) {
  return /* @__PURE__ */ x.jsx("dl", { className: "ps-detail-grid", children: n.map(([r, l]) => /* @__PURE__ */ x.jsxs("div", { children: [
    /* @__PURE__ */ x.jsx("dt", { children: r }),
    /* @__PURE__ */ x.jsx("dd", { children: l })
  ] }, r)) });
}
function cz({ status: n, t: r }) {
  return /* @__PURE__ */ x.jsx(ws, { tone: n === "active" ? "success" : "danger", children: r.text(n) });
}
function fz(n) {
  return n === "active" ? "success" : n === "pending_activation" ? "warning" : n === "revoked" ? "danger" : "neutral";
}
function ys(n) {
  return /^[A-Za-z0-9][A-Za-z0-9_.:-]{0,190}$/.test(n);
}
function hw(n) {
  return n === n.trim() && n.length > 0 && n.length <= 256 && !/[<>\u0000-\u001f\u007f]/.test(n);
}
function yw(n) {
  return n.length > 0 && new TextEncoder().encode(n).length <= 49152;
}
function lm(n) {
  return n instanceof Dn ? n : new Dn(503, "request_failed");
}
function dz(n, r) {
  return n.status === 403 ? r.text("forbidden") : n.status === 409 ? r.text("conflict") : n.status === 429 ? r.text("rateLimited") : r.text("mutationFailed");
}
function im({ purpose: n, connection: r }) {
  const l = n === "git_repository" || n === "git_discovery";
  return /* @__PURE__ */ x.jsxs("a", { href: l ? "#code/repositories" : "#models/connections", onClick: (i) => i.stopPropagation(), onKeyDown: (i) => i.stopPropagation(), children: [
    l ? "Git" : "API",
    " · ",
    r
  ] });
}
function pz({ item: n, t: r }) {
  const l = n.impact;
  if (!l) return /* @__PURE__ */ x.jsx(x.Fragment, { children: "—" });
  const i = r.locale === "zh-CN";
  return /* @__PURE__ */ x.jsxs("div", { className: "ps-impact", children: [
    /* @__PURE__ */ x.jsxs("strong", { children: [
      l.count,
      " ",
      i ? "处使用" : "grants"
    ] }),
    l.examples.map((u, c) => /* @__PURE__ */ x.jsxs("div", { children: [
      /* @__PURE__ */ x.jsx(im, { ...u }),
      " ",
      u.purpose === "native_model_provider" && /* @__PURE__ */ x.jsx("a", { href: "#models/routes", onClick: (d) => d.stopPropagation(), children: u.route })
    ] }, c)),
    l.expiring > 0 && /* @__PURE__ */ x.jsxs("span", { children: [
      l.expiring,
      " · ",
      r.text("expiresSoon"),
      " ",
      l.nextExpiry && r.dateTime(l.nextExpiry)
    ] }),
    l.failed > 0 && /* @__PURE__ */ x.jsxs("span", { children: [
      l.failed,
      " · ",
      r.text("renewalFailed")
    ] }),
    l.stale > 0 && /* @__PURE__ */ x.jsxs("span", { children: [
      l.stale,
      " · ",
      i ? "处需更新密钥" : "Older version"
    ] })
  ] });
}
const gz = '/*! tailwindcss v4.3.5 | MIT License | https://tailwindcss.com */@layer utilities;:where(.ps-page,.ps-drawer,.ps-inspector,.ps-modal,.ps-alert,.ps-select-content,.ps-row-actions-menu),:where(.ps-page,.ps-drawer,.ps-inspector,.ps-modal,.ps-alert,.ps-select-content,.ps-row-actions-menu) *{box-sizing:border-box}:where(.ps-page,.ps-drawer,.ps-inspector,.ps-modal,.ps-alert,.ps-select-content,.ps-row-actions-menu){--ps-canvas:var(--praxis-canvas,#f4f6fa);--ps-surface:#fff;--ps-subtle:var(--praxis-subtle,#f7f9fc);--ps-muted:#f1f3f7;--ps-text:var(--praxis-ink,#17243b);--ps-secondary:var(--praxis-secondary,#50617a);--ps-tertiary:var(--praxis-meta,#607089);--ps-border:var(--praxis-line,#dce3ed);--ps-border-strong:var(--praxis-input,#b9c5d6);--ps-action:var(--praxis-action,#2554ce);--ps-action-hover:var(--praxis-hover,#1b40a6);--ps-selection:var(--praxis-selection,#e9efff);--ps-focus:var(--praxis-focus,#3565df);--ps-success:var(--praxis-success,#087451);--ps-success-bg:#137a5014;--ps-warning:var(--praxis-warning,#935407);--ps-warning-bg:#f59e0b1a;--ps-danger:var(--praxis-danger,#b52c36);--ps-danger-bg:#b6362e14;color:var(--ps-text);font:14px/1.55 var(--praxis-font,-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Hiragino Sans", "Microsoft YaHei", system-ui, sans-serif);font-feature-settings:"kern" 1,"tnum" 1}.ps-page{background:var(--ps-canvas);width:min(100%,1440px);min-height:100%;margin:0 auto;padding:28px 32px}.ps-page-header{justify-content:space-between;align-items:flex-start;gap:28px;margin-bottom:20px;display:flex}.ps-page-header h1{letter-spacing:-.012em;margin:0 0 4px;font-size:24px;font-weight:650;line-height:32px}.ps-page-header p{max-width:720px;color:var(--ps-secondary);margin:5px 0 0;font-size:14px;line-height:22px}.ps-context{flex-wrap:wrap;align-items:center;gap:4px 12px;display:flex}.ps-context strong{color:var(--ps-text);align-items:center;gap:5px;font-size:13px;font-weight:550;display:inline-flex}.ps-context svg{color:var(--ps-action)}.ps-summary{border:1px solid var(--praxis-line,#dce3ed);border-radius:var(--praxis-panel-radius,12px);background:var(--ps-surface);box-shadow:var(--praxis-panel-shadow,0 2px 4px #17243b08);grid-template-columns:repeat(3,minmax(0,1fr));margin-bottom:16px;display:grid;overflow:hidden}.ps-summary-item{border-right:1px solid var(--ps-border);align-content:center;gap:4px;min-width:0;min-height:92px;padding:16px 20px;display:grid}.ps-summary-item:last-child{border-right:0}.ps-summary-item span{color:var(--ps-secondary);align-items:center;gap:7px;font-size:12px;font-weight:600;display:flex}.ps-summary-item strong{font-variant-numeric:tabular-nums;font-size:28px;font-weight:600;line-height:1.1}.ps-summary-item--success strong{color:var(--ps-success)}.ps-summary-item--danger strong{color:var(--ps-danger)}.ps-workspace{border:1px solid var(--praxis-line,#dce3ed);border-radius:var(--praxis-panel-radius,12px);background:var(--ps-surface);box-shadow:var(--praxis-panel-shadow,0 2px 4px #17243b08);overflow:hidden}.ps-toolbar{border-bottom:1px solid var(--ps-border);background:#fff;justify-content:space-between;align-items:center;gap:12px;min-height:58px;padding:10px 14px;display:flex}.ps-toolbar>.ps-input{width:170px}.ps-search{width:min(420px,60%);display:block;position:relative}.ps-search>svg{z-index:1;color:var(--ps-tertiary);position:absolute;top:12px;left:12px}.ps-search .ps-input{width:100%;padding-left:36px}.ps-input{border:1px solid var(--ps-border-strong);border-radius:var(--praxis-control-radius,8px);min-height:40px;color:var(--ps-text);background:var(--ps-surface);font:inherit;outline:none;padding:8px 14px;transition:border-color .15s,box-shadow .15s;box-shadow:0 1px 2px #17191c0a}.ps-select-trigger{text-align:left;cursor:pointer;justify-content:space-between;align-items:center;gap:6px;display:inline-flex}.ps-select-trigger:disabled{opacity:.55;cursor:not-allowed}.ps-select-trigger>span:first-child{text-overflow:ellipsis;white-space:nowrap;min-width:0;overflow:hidden}.ps-select-icon{color:var(--ps-secondary);flex:none;align-items:center;display:inline-flex}.ps-select-content{z-index:140;min-width:var(--radix-select-trigger-width);max-height:min(320px,var(--radix-select-content-available-height,320px));background:var(--ps-surface);border:1px solid #17191c1f;border-radius:12px;position:relative;overflow:hidden;box-shadow:0 14px 36px #17191c29}.ps-select-viewport{padding:4px}.ps-select-item{min-height:34px;color:var(--ps-text);cursor:pointer;-webkit-user-select:none;-moz-user-select:none;user-select:none;border-radius:8px;outline:none;align-items:center;padding:6px 28px 6px 10px;font-size:13px;line-height:1.35;display:flex;position:relative}.ps-select-item[data-highlighted]{background:var(--ps-selection);color:var(--ps-action)}.ps-select-item[data-state=checked]{color:var(--ps-action);font-weight:600}.ps-select-item[data-disabled]{opacity:.5;pointer-events:none}.ps-select-item-indicator{color:var(--ps-action);justify-content:center;align-items:center;display:inline-flex;position:absolute;right:8px}.ps-input:focus-visible,.ps-button:focus-visible,.ps-icon-button:focus-visible,.ps-table tbody tr:focus-visible{outline:2px solid var(--ps-focus);outline-offset:2px}.ps-button{border:1px solid var(--ps-border);border-radius:var(--praxis-control-radius,8px);min-height:40px;color:var(--ps-text);background:var(--ps-surface);font:inherit;cursor:pointer;justify-content:center;align-items:center;gap:7px;padding:0 16px;font-size:14px;font-weight:600;transition:background-color .15s,border-color .15s,color .15s,box-shadow .15s;display:inline-flex;box-shadow:0 1px 2px #17191c0d}.ps-button:hover:not(:disabled){color:var(--ps-action);background:#fff;border-color:#2457d659}.ps-button:disabled{opacity:.45;cursor:not-allowed}.ps-button--primary{border-color:var(--ps-action);color:#fff;background:var(--ps-action);box-shadow:0 1px 1px #1c3d9126,0 2px 4px #2554ce24}.ps-button--primary:hover:not(:disabled){border-color:var(--ps-action-hover);background:var(--ps-action-hover);color:#fff}.ps-button--danger{color:var(--ps-danger);background:var(--ps-danger-bg);box-shadow:none;border-color:#b6362e3d}.ps-button--ghost{min-height:32px;color:var(--ps-danger);box-shadow:none;background:0 0;border-color:#0000;padding:0 10px}.ps-table-boundary{overflow-x:auto}.ps-table{border-collapse:collapse;width:100%}.ps-table th{border-bottom:1px solid var(--ps-border);height:40px;color:var(--ps-secondary);background:var(--praxis-subtle,#f7f9fc);text-align:left;white-space:nowrap;letter-spacing:normal;padding:0 14px;font-size:13px;font-weight:600}.ps-table td{border-bottom:1px solid var(--ps-border);height:56px;color:var(--praxis-ink,#17243b);padding:8px 14px;font-size:13px;line-height:20px}.ps-table tbody tr{cursor:pointer;outline:none}.ps-table tbody tr:hover{background:#f7f9fc}.ps-table code,.ps-detail-grid dd,.ps-grant-card dd{overflow-wrap:anywhere;font-family:SFMono-Regular,Consolas,monospace;font-size:12px}.ps-primary-cell{grid-template-columns:minmax(0,1fr);gap:2px;min-width:0;display:grid}.ps-primary-cell strong{color:var(--ps-text);font-weight:600}.ps-primary-cell small{max-width:min(28vw,320px);color:var(--ps-tertiary);text-overflow:ellipsis;white-space:nowrap;font-family:SFMono-Regular,Consolas,monospace;font-size:12px;overflow:hidden}.ps-pagination{border-top:1px solid var(--ps-border);min-height:55px;color:var(--ps-tertiary);flex-wrap:wrap;justify-content:space-between;align-items:center;gap:16px;padding:8px 14px;font-size:12px;display:flex}.ps-pagination__controls{flex-wrap:wrap;align-items:center;gap:8px;display:flex}.ps-pagination label{align-items:center;gap:7px;display:flex}.ps-pagination .ps-input{width:74px;min-height:34px}.ps-badge{white-space:nowrap;border:1px solid #17191c1a;border-radius:9999px;align-items:center;gap:6px;min-height:24px;padding:2px 10px;font-size:12px;font-weight:600;display:inline-flex}.ps-badge:before{content:"";opacity:.7;background:currentColor;border-radius:9999px;width:6px;height:6px}.ps-badge--success{color:var(--ps-success);background:var(--ps-success-bg);border-color:#137a5033}.ps-badge--warning{color:var(--ps-warning);background:var(--ps-warning-bg);border-color:#a15c0838}.ps-badge--danger{color:var(--ps-danger);background:var(--ps-danger-bg);border-color:#b6362e38}.ps-badge--neutral{color:var(--ps-secondary);background:var(--ps-subtle);border-color:#17191c1a}.ps-state{min-height:166px;color:var(--ps-secondary);text-align:center;flex-wrap:wrap;justify-content:center;align-items:center;gap:8px;display:flex}.ps-state button{color:var(--ps-action);font:inherit;cursor:pointer;background:0 0;border:0;padding:0;font-weight:600;text-decoration:underline}.ps-overlay{z-index:90;-webkit-backdrop-filter:blur(3px);backdrop-filter:blur(3px);background:#17191c73;animation:.15s ease-out ps-fade-in;position:fixed;top:0;right:0;bottom:0;left:0}.ps-modal,.ps-alert{z-index:100;background:var(--ps-surface);border:1px solid #17191c1f;border-radius:18px;flex-direction:column;width:min(92vw,560px);max-height:min(90dvh,760px);display:flex;position:fixed;top:50%;left:50%;overflow:hidden;transform:translate(-50%,-50%);box-shadow:0 28px 90px #17191c3d}.ps-alert{width:min(92vw,480px);padding:24px;overflow-y:auto}.ps-alert>h2{margin:0;font-size:19px;font-weight:600}.ps-alert>p{color:var(--ps-secondary);margin:7px 0 18px}.ps-drawer{z-index:100;overflow-wrap:anywhere;border-left:1px solid var(--ps-border);background:var(--ps-surface);flex-direction:column;width:min(94vw,600px);height:100dvh;display:flex;position:fixed;top:0;right:0;overflow:hidden;box-shadow:-18px 0 48px #17191c2e}.ps-dialog-heading{border-bottom:1px solid var(--ps-border);background:#f8f9fbb8;flex:none;justify-content:space-between;align-items:flex-start;gap:18px;padding:20px 24px 16px;display:flex}.ps-dialog-heading h2{letter-spacing:-.03em;margin:0;font-size:20px;font-weight:600;line-height:1.3}.ps-dialog-heading p{color:var(--ps-secondary);margin:5px 0 0;font-size:13px}.ps-icon-button{border-radius:var(--praxis-control-radius,8px);width:36px;height:36px;color:var(--ps-secondary);cursor:pointer;background:0 0;border:1px solid #0000;flex:none;justify-content:center;align-items:center;display:inline-flex}.ps-icon-button:hover{border-color:var(--ps-border);background:var(--ps-subtle);color:var(--ps-text)}.ps-dialog-body{overscroll-behavior:contain;flex:auto;min-height:0;padding:20px 24px 24px;scroll-padding-bottom:84px;overflow-y:auto}.ps-modal .ps-dialog-body{padding-bottom:0}.ps-detail-actions{justify-content:flex-end;gap:8px;margin-bottom:14px;display:flex}.ps-security-note{color:#365c92;background:#f5f8fe;border:1px solid #dbe4f4;border-radius:8px;grid-template-columns:auto 1fr;gap:9px;margin-bottom:16px;padding:10px 12px;font-size:12px;display:grid}.ps-detail-grid{border:1px solid var(--ps-border);border-radius:8px;grid-template-columns:1fr 1fr;margin:0 0 24px;display:grid}.ps-detail-grid div{border-right:1px solid var(--ps-border);border-bottom:1px solid var(--ps-border);min-width:0;padding:10px 12px}.ps-detail-grid div:nth-child(2n){border-right:0}.ps-detail-grid dt{color:var(--ps-tertiary);text-transform:uppercase;margin-bottom:3px;font-size:12px}.ps-detail-grid dd{color:var(--ps-text);margin:0}.ps-section-heading{border-top:1px solid var(--ps-border);justify-content:space-between;align-items:center;gap:12px;padding-top:18px;display:flex}.ps-section-heading>div{align-items:center;gap:8px;display:flex}.ps-section-heading h2{margin:0;font-size:15px}.ps-section-heading span{min-width:23px;min-height:23px;color:var(--ps-secondary);background:var(--ps-muted);border-radius:99px;justify-content:center;align-items:center;font-size:12px;display:inline-flex}.ps-grants .ps-state{min-height:120px}.ps-grant-list{gap:8px;margin-top:12px;display:grid}.ps-grant-card{border:1px solid var(--ps-border);background:var(--ps-subtle);border-radius:8px;grid-template-columns:minmax(0,1fr) auto;gap:8px 12px;padding:12px;display:grid}.ps-grant-card>div{flex-wrap:wrap;align-items:center;gap:8px;display:flex}.ps-grant-card dl{grid-column:1;grid-template-columns:auto 1fr;gap:2px 8px;margin:0;display:grid}.ps-grant-card dt{color:var(--ps-tertiary);font-size:12px}.ps-grant-card dd{margin:0}.ps-grant-card>.ps-button{grid-area:1/2/3;align-self:center}.ps-form{gap:15px;display:grid}.ps-form-grid{grid-template-columns:1fr 1fr}.ps-field{color:var(--ps-secondary);gap:5px;font-size:12px;display:grid}.ps-field>span{color:var(--ps-text);font-weight:620}.ps-field small{color:var(--ps-tertiary);font-size:12px}.ps-form-grid .ps-form-error,.ps-form-grid .ps-form-actions{grid-column:1/-1}.ps-form-actions{z-index:2;border-top:1px solid var(--ps-border);background:var(--ps-surface);flex-wrap:wrap;justify-content:flex-end;gap:8px;margin:16px -24px 0;padding:14px 24px;display:flex;position:sticky;bottom:0}.ps-alert .ps-form-actions{margin:16px 0 0;padding:14px 0 0;position:static}.ps-form-error{color:var(--ps-danger);background:var(--ps-danger-bg);border-radius:6px;margin:0;padding:8px 10px;font-size:12px}.ps-sr-only{clip:rect(0,0,0,0);white-space:nowrap;width:1px;height:1px;position:absolute;overflow:hidden}@keyframes ps-fade-in{0%{opacity:0}to{opacity:1}}@container (min-width:640px) and (not (min-width:900px)){.ps-primary-cell small{max-width:190px}}@container not (min-width:640px){.ps-primary-cell small{display:none}}@media(max-width:899px){.ps-page{padding:18px 14px}.ps-page-header{flex-wrap:wrap;gap:12px;margin-bottom:16px}.ps-page-header h1{letter-spacing:-.012em;margin:0 0 4px;font-size:22px;font-weight:650;line-height:32px}.ps-page-header>div{flex:232px;font-size:13px}.ps-summary-item{overflow-wrap:anywhere;min-height:68px;padding:10px}.ps-summary-item strong{font-size:20px}.ps-summary-item svg{display:none}.ps-input,.ps-button{min-height:44px}.ps-dialog-heading,.ps-dialog-body{padding:16px}.ps-form,.ps-dialog-body{overflow-wrap:anywhere;min-width:0}.ps-toolbar{flex-direction:column;align-items:stretch}.ps-search,.ps-toolbar>.ps-input{width:100%}.ps-detail-grid,.ps-form-grid{grid-template-columns:1fr}.ps-detail-grid div{border-right:0}.ps-drawer{width:100vw}.ps-grant-card{grid-template-columns:1fr}.ps-grant-card>.ps-button{grid-area:auto;justify-self:start}}@media(prefers-reduced-motion:reduce){.ps-overlay{animation:none}}.ps-context strong{color:var(--ps-action)}.ps-summary-item span{font-size:13px;font-weight:500}.ps-summary-item strong{font-size:25px;line-height:1.25}.ps-primary-cell strong{font-size:14px}.ps-primary-cell small{color:var(--ps-secondary);font-size:12px}.ps-toolbar{flex-wrap:wrap;justify-content:flex-start}.ps-toolbar .ps-search{flex:245px;width:min(410px,100%);min-width:0;max-width:410px}.ps-table tbody tr:focus-visible{outline-offset:-2px}.ps-table th:last-child,.ps-table td:last-child{text-align:right;white-space:nowrap}.ps-row-actions{white-space:nowrap;justify-content:flex-end;align-items:center;gap:6px;display:inline-flex;position:relative}.ps-row-action-btn{border:1px solid var(--ps-border);min-width:0;min-height:28px;color:var(--ps-text);background:var(--ps-surface);font:inherit;white-space:nowrap;cursor:pointer;border-radius:6px;justify-content:center;align-items:center;gap:4px;padding:0 9px;font-size:12px;font-weight:500;line-height:1;transition:background-color .15s,border-color .15s,color .15s;display:inline-flex}.ps-row-action-btn:hover:not(:disabled){background:var(--ps-subtle);color:var(--ps-action);border-color:#2457d659}.ps-row-action-btn:focus-visible{outline:2px solid var(--ps-focus);outline-offset:2px}.ps-row-action-btn:disabled{opacity:.45;cursor:not-allowed}.ps-row-action-btn--primary{color:var(--ps-action);background:var(--ps-selection);border-color:#2554ce4d}.ps-row-action-btn--danger{color:var(--ps-danger);background:var(--ps-danger-bg);border-color:#b6362e3d}.ps-row-action-btn--danger:hover:not(:disabled){color:var(--ps-danger);background:#b6362e24;border-color:#b6362e73}.ps-row-action-btn--icon{min-width:28px;padding:0 6px}.ps-row-actions-menu{max-height:var(--radix-dropdown-menu-content-available-height);z-index:160;background:var(--ps-surface);border:1px solid #17191c1f;border-radius:8px;gap:2px;min-width:132px;padding:4px;display:grid;overflow-y:auto;box-shadow:0 10px 28px #17191c24}.ps-row-actions-item{width:100%;min-width:0;min-height:30px;color:var(--ps-text);font:inherit;text-align:left;white-space:nowrap;cursor:pointer;background:0 0;border:0;border-radius:6px;align-items:center;padding:0 10px;font-size:12px;font-weight:500;display:flex}.ps-row-actions-item[data-highlighted]{background:var(--ps-subtle);color:var(--ps-action);outline:none}.ps-row-actions-item[data-disabled]{opacity:.45;cursor:not-allowed}.ps-row-actions-item--danger{color:var(--ps-danger)}.ps-row-actions-item--danger[data-highlighted]{background:var(--ps-danger-bg);color:var(--ps-danger)}.praxis-inspector-pane.ps-inspector{top:var(--praxis-topbar-height,0px);z-index:65;width:clamp(340px,var(--praxis-inspector-width,460px),min(720px,94vw));overflow-wrap:anywhere;border-left:1px solid var(--ps-border);background:var(--ps-surface);flex-direction:column;display:flex;position:fixed;bottom:0;right:0;overflow:hidden;box-shadow:-8px 0 28px #17191c1a}.praxis-inspector-pane.ps-inspector .praxis-inspector-resizer{z-index:2;cursor:col-resize;background:0 0;width:6px;transition:background-color .15s;position:absolute;top:0;bottom:0;left:0}.praxis-inspector-pane.ps-inspector .praxis-inspector-resizer:hover,.praxis-inspector-pane.ps-inspector .praxis-inspector-resizer[data-resizing=true]{background:#2554ce40}.ps-collapse-btn{border:1px solid var(--ps-border);min-height:30px;color:var(--ps-secondary);background:var(--ps-surface);font:inherit;white-space:nowrap;cursor:pointer;border-radius:6px;flex:none;align-items:center;gap:5px;padding:0 10px;font-size:12px;font-weight:500;transition:background-color .15s,border-color .15s,color .15s;display:inline-flex}.ps-collapse-btn:hover{background:var(--ps-subtle);color:var(--ps-action);border-color:#2457d659}.ps-collapse-btn:focus-visible{outline:2px solid var(--ps-focus);outline-offset:2px}.ps-impact{overflow-wrap:anywhere;gap:3px;min-width:150px;max-width:300px;display:grid}.ps-impact a,.ps-grant-card a{color:var(--ps-focus);text-decoration:underline}.ps-impact span{color:#985315;font-weight:600}.ps-field small.ps-field-error{color:var(--ps-danger);font-weight:560}.ps-field [aria-invalid=true]{box-shadow:0 0 0 1px var(--ps-danger);border-color:var(--ps-danger)!important}', eg = "praxis-secret-module-v0.2.13";
let hp = 0;
function Sw(n, r, l) {
  if (!(n instanceof HTMLElement)) throw new TypeError("Praxis Secret mount container is invalid");
  if (bR(r), !r.hasCapability(xR[l])) throw new TypeError("Praxis Secret capability is missing");
  hz(), hp += 1;
  const i = IR.createRoot(n);
  i.render(/* @__PURE__ */ x.jsx(tz, { host: r, scope: l }));
  let u = !0;
  return { unmount() {
    var c;
    u && (u = !1, i.unmount(), hp -= 1, hp === 0 && ((c = document.querySelector(`style[data-praxis-module="${eg}"]`)) == null || c.remove()));
  } };
}
function mz(n, r) {
  return Sw(n, r, "own");
}
function vz(n, r) {
  return Sw(n, r, "tenant");
}
function hz() {
  if (document.querySelector(`style[data-praxis-module="${eg}"]`)) return;
  const n = document.createElement("style");
  n.dataset.praxisModule = eg, n.textContent = gz, document.head.append(n);
}
var Y0;
(Y0 = window.__PRAXIS_CONSOLE_SOURCE_MODULE_REGISTRY_V1__) == null || Y0.register({ provideChoices: zR, moduleKey: "praxis-secret", ownerService: "praxis-secret", version: "0.2.13", exports: { mountPraxisSecretOwnModule: mz, mountPraxisSecretTenantModule: vz } });
export {
  mz as mountPraxisSecretOwnModule,
  vz as mountPraxisSecretTenantModule
};
