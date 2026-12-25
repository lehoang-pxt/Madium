const __vite__mapDeps = (i2, m = __vite__mapDeps, d2 = m.f || (m.f = ["../nodes/0.DmKcK5w9.js", "../chunks/BlsyRP_1.js", "../chunks/DG9JgD_c.js", "../chunks/B3k8X7vQ.js", "../chunks/Dluq-_Qw.js", "../assets/legacy.BmBonhBe.css", "../assets/0.c19UQLYS.css", "../nodes/1.Banz9saT.js", "../chunks/CTxbUHX9.js", "../nodes/2.Cx6kz_pJ.js", "../assets/2.BtblrF3r.css"])) => i2.map((i3) => d2[i3]);
var V = (e) => {
  throw TypeError(e);
};
var B = (e, t, r) => t.has(e) || V("Cannot " + r);
var i = (e, t, r) => (B(e, t, "read from private field"), r ? r.call(e) : t.get(e)), k = (e, t, r) => t.has(e) ? V("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, r), w = (e, t, r, n) => (B(e, t, "write to private field"), n ? n.call(e, r) : t.set(e, r), r);
import { B as X, p as A, i as j, b as C, _ as L } from "../chunks/B3k8X7vQ.js";
import { h as F, b as Z, d as p, E as $, e as tt, g as et, i as rt, j as H, H as at, k as st, l as T, L as nt, m as f, n as ot, o as ct, q as it, p as ut, u as dt, v as lt, w as mt, x as ft, f as O, s as _t, a as ht, y as S, c as vt, r as gt, t as yt, z as D } from "../chunks/DG9JgD_c.js";
import { h as bt, m as Et, u as Rt, a as E, c as I, f as Y, t as xt, s as Pt } from "../chunks/BlsyRP_1.js";
function M(e, t, r) {
  var n;
  F && (n = st, Z());
  var o = new X(e);
  p(() => {
    var c = t() ?? null;
    if (F) {
      var a = tt(n), s = a === at, m = c !== null;
      if (s !== m) {
        var R = et();
        rt(R), o.anchor = R, H(false), o.ensure(c, c && ((y) => r(y, c))), H(true);
        return;
      }
    }
    o.ensure(c, c && ((y) => r(y, c)));
  }, $);
}
function Ot(e) {
  return class extends Tt {
    constructor(t) {
      super({ component: e, ...t });
    }
  };
}
var _, d;
class Tt {
  constructor(t) {
    k(this, _);
    k(this, d);
    var c;
    var r = /* @__PURE__ */ new Map(), n = (a, s) => {
      var m = it(s, false, false);
      return r.set(a, m), m;
    };
    const o = new Proxy({ ...t.props || {}, $$events: {} }, { get(a, s) {
      return f(r.get(s) ?? n(s, Reflect.get(a, s)));
    }, has(a, s) {
      return s === nt ? true : (f(r.get(s) ?? n(s, Reflect.get(a, s))), Reflect.has(a, s));
    }, set(a, s, m) {
      return T(r.get(s) ?? n(s, m), m), Reflect.set(a, s, m);
    } });
    w(this, d, (t.hydrate ? bt : Et)(t.component, { target: t.target, anchor: t.anchor, props: o, context: t.context, intro: t.intro ?? false, recover: t.recover, transformError: t.transformError })), (!((c = t == null ? void 0 : t.props) != null && c.$$host) || t.sync === false) && ot(), w(this, _, o.$$events);
    for (const a of Object.keys(i(this, d))) a === "$set" || a === "$destroy" || a === "$on" || ct(this, a, { get() {
      return i(this, d)[a];
    }, set(s) {
      i(this, d)[a] = s;
    }, enumerable: true });
    i(this, d).$set = (a) => {
      Object.assign(o, a);
    }, i(this, d).$destroy = () => {
      Rt(i(this, d));
    };
  }
  $set(t) {
    i(this, d).$set(t);
  }
  $on(t, r) {
    i(this, _)[t] = i(this, _)[t] || [];
    const n = (...o) => r.call(this, ...o);
    return i(this, _)[t].push(n), () => {
      i(this, _)[t] = i(this, _)[t].filter((o) => o !== n);
    };
  }
  $destroy() {
    i(this, d).$destroy();
  }
}
_ = /* @__PURE__ */ new WeakMap(), d = /* @__PURE__ */ new WeakMap();
const Mt = {};
var kt = Y('<div id="svelte-announcer" aria-live="assertive" aria-atomic="true" style="position: absolute; left: 0; top: 0; clip: rect(0 0 0 0); clip-path: inset(50%); overflow: hidden; white-space: nowrap; width: 1px; height: 1px"><!></div>'), wt = Y("<!> <!>", 1);
function At(e, t) {
  ut(t, true);
  let r = A(t, "components", 23, () => []), n = A(t, "data_0", 3, null), o = A(t, "data_1", 3, null);
  dt(() => t.stores.page.set(t.page)), lt(() => {
    t.stores, t.page, t.constructors, r(), t.form, n(), o(), t.stores.page.notify();
  });
  let c = S(false), a = S(false), s = S(null);
  mt(() => {
    const u = t.stores.page.subscribe(() => {
      f(c) && (T(a, true), ft().then(() => {
        T(s, document.title || "untitled page", true);
      }));
    });
    return T(c, true), u;
  });
  const m = D(() => t.constructors[1]);
  var R = wt(), y = O(R);
  {
    var z = (u) => {
      const h = D(() => t.constructors[0]);
      var v = I(), x = O(v);
      M(x, () => f(h), (g, b) => {
        C(b(g, { get data() {
          return n();
        }, get form() {
          return t.form;
        }, get params() {
          return t.page.params;
        }, children: (l, Ct) => {
          var N = I(), Q = O(N);
          M(Q, () => f(m), (U, W) => {
            C(W(U, { get data() {
              return o();
            }, get form() {
              return t.form;
            }, get params() {
              return t.page.params;
            } }), (P) => r()[1] = P, () => {
              var P;
              return (P = r()) == null ? void 0 : P[1];
            });
          }), E(l, N);
        }, $$slots: { default: true } }), (l) => r()[0] = l, () => {
          var l;
          return (l = r()) == null ? void 0 : l[0];
        });
      }), E(u, v);
    }, G = (u) => {
      const h = D(() => t.constructors[0]);
      var v = I(), x = O(v);
      M(x, () => f(h), (g, b) => {
        C(b(g, { get data() {
          return n();
        }, get form() {
          return t.form;
        }, get params() {
          return t.page.params;
        } }), (l) => r()[0] = l, () => {
          var l;
          return (l = r()) == null ? void 0 : l[0];
        });
      }), E(u, v);
    };
    j(y, (u) => {
      t.constructors[1] ? u(z) : u(G, -1);
    });
  }
  var J = _t(y, 2);
  {
    var K = (u) => {
      var h = kt(), v = vt(h);
      {
        var x = (g) => {
          var b = xt();
          yt(() => Pt(b, f(s))), E(g, b);
        };
        j(v, (g) => {
          f(a) && g(x);
        });
      }
      gt(h), E(u, h);
    };
    j(J, (u) => {
      f(c) && u(K);
    });
  }
  E(e, R), ht();
}
const Nt = Ot(At), Vt = [() => L(() => import("../nodes/0.DmKcK5w9.js"), __vite__mapDeps([0, 1, 2, 3, 4, 5, 6]), import.meta.url), () => L(() => import("../nodes/1.Banz9saT.js"), __vite__mapDeps([7, 1, 2, 8]), import.meta.url), () => L(() => import("../nodes/2.Cx6kz_pJ.js"), __vite__mapDeps([9, 1, 2, 3, 4, 5, 10]), import.meta.url)], Bt = [], Ft = { "/": [2] }, q = { handleError: ({ error: e }) => {
  console.error(e);
}, reroute: () => {
}, transport: {} }, jt = Object.fromEntries(Object.entries(q.transport).map(([e, t]) => [e, t.decode])), Ht = Object.fromEntries(Object.entries(q.transport).map(([e, t]) => [e, t.encode])), Yt = false, qt = (e, t) => jt[e](t);
export {
  qt as decode,
  jt as decoders,
  Ft as dictionary,
  Ht as encoders,
  Yt as hash,
  q as hooks,
  Mt as matchers,
  Vt as nodes,
  Nt as root,
  Bt as server_loads
};
