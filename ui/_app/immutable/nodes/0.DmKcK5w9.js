import { a as Y, f as te, d as vt, s as _e, b as Ae, e as Se, c as Me, r as nt } from "../chunks/BlsyRP_1.js";
import { aK as kt, p as ve, w as ot, v as re, c as x, am as Ce, r as f, t as se, a as pe, s as A, m as e, l as o, y as H, z as oe, Z as We, aL as Mt, f as we, S as Ke } from "../chunks/DG9JgD_c.js";
import { p as Re, s as ne, a as ge, i as ie, b as ke } from "../chunks/B3k8X7vQ.js";
import { g as qe, s as ze, L as Je, b as le, d as j, f as Ne, C as zt, I as Ee, r as lt, h as ct, i as et, m as tt, j as at, o as je, S as $t, k as pt, n as Et, p as St, q as Ft, u as ue, v as At, w as De, x as Ue, y as Tt, z as Lt, A as Fe, B as Ge, D as mt, E as Rt, F as Ct, G as Pt, H as It, J as Bt, K as qt, N as Dt, O as Ot, P as Ut, Q as Ht, T as Wt, V as Nt, W as dt, X as Ze, Y as Gt, Z as Yt } from "../chunks/Dluq-_Qw.js";
const Xt = false, Na = Object.freeze(Object.defineProperty({ __proto__: null, ssr: Xt }, Symbol.toStringTag, { value: "Module" }));
let Be = true, He = false, st = "unfocused", Ie = false;
const rt = kt(false), Te = () => Ie;
function Pe() {
  const D = st === "never" ? false : st === "minimized" ? He : He || !Be;
  D !== Ie && (Ie = D, document.documentElement.classList.toggle("backdrop-paused", Ie), rt.set(Ie));
}
function Vt() {
  const D = () => {
    Be = true, Pe();
  }, l = () => {
    Be = false, Pe();
  }, y = () => {
    He = document.visibilityState === "hidden", Pe();
  };
  window.addEventListener("focus", D), window.addEventListener("blur", l), document.addEventListener("visibilitychange", y);
  let R, P = false;
  qe().onFocusChanged(({ payload: s }) => {
    Be = s, Pe();
  }).then((s) => P ? s() : R = s).catch(() => {
  });
  const U = ze.subscribe((s) => {
    const i = s == null ? void 0 : s["performance.pause_backdrop"];
    st = i === "minimized" || i === "never" ? i : "unfocused", Pe();
  });
  return Be = document.hasFocus(), He = document.visibilityState === "hidden", Pe(), () => {
    P = true, R == null || R(), U(), window.removeEventListener("focus", D), window.removeEventListener("blur", l), document.removeEventListener("visibilitychange", y), Ie = false, document.documentElement.classList.remove("backdrop-paused"), rt.set(false);
  };
}
var Kt = te('<div role="status"><div class="mark svelte-1p9h290" aria-hidden="true"><!> <div class="glimmer svelte-1p9h290"></div></div></div>');
function jt(D, l) {
  ve(l, true);
  const y = () => ne(Ne, "$t", R), [R, P] = ge();
  let U = Re(l, "leaving", 3, false), s = Re(l, "enabled", 3, true), i = false;
  function T() {
    var F;
    i || (i = true, (F = l.oncomplete) == null || F.call(l));
  }
  ot(() => {
    const F = window.matchMedia("(prefers-reduced-motion: reduce)").matches, N = setTimeout(T, F ? 420 : 1250);
    return () => clearTimeout(N);
  }), re(() => {
    s() || T();
  });
  var E = Kt(), c = x(E), h = x(c);
  Je(h, { size: 160 }), Ce(2), f(c), f(E), se((F) => {
    le(E, 1, `loading-screen ${U() ? "is-leaving" : ""} ${s() ? "" : "is-disabled"}`, "svelte-1p9h290"), j(E, "aria-label", F);
  }, [() => y()("Starting Madium")]), Y(D, E), pe(), P();
}
var Zt = te('<p id="sign-in-error" role="alert" aria-live="polite" class="mt-3 flex items-start gap-1.5 rounded-md bg-danger/10 px-3 py-2 text-[12px] leading-relaxed text-danger ring-1 ring-inset ring-danger/20"><!> <span> </span></p>'), Qt = te(`<div class="app-overlay-surface absolute inset-0 z-[70] flex flex-col bg-bg-base"><header data-tauri-drag-region="" role="presentation" class="app-titlebar relative flex h-9 shrink-0 items-center bg-bg-base pr-0"><div data-tauri-drag-region="" class="flex w-[60px] shrink-0 items-center justify-center text-text-primary"><!></div> <div data-tauri-drag-region="" class="titlebar-drag-region flex-1 self-stretch"></div> <!></header> <div class="flex min-h-0 flex-1 justify-center overflow-y-auto px-6 py-10"><form class="my-auto flex w-full max-w-[360px] flex-col"><div class="mb-7 flex flex-col items-center text-center"><div class="mb-4 grid size-11 place-items-center"><!></div> <h1 class="whitespace-nowrap text-[23px] font-semibold leading-none tracking-[-0.015em] text-text-primary"> </h1> <p class="mt-2 max-w-none whitespace-nowrap text-[12.5px] leading-relaxed text-text-muted"> </p></div> <label for="account-username" class="mb-2 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.08em] text-text-muted"> </label> <div><!> <input id="account-username" name="username" spellcheck="false" autocapitalize="none" autocomplete="username" class="min-w-0 flex-1 bg-transparent text-[12.5px] text-text-primary
                        placeholder:text-text-muted focus:outline-none disabled:cursor-not-allowed"/></div> <label for="account-password" class="mb-2 mt-4 whitespace-nowrap text-[11px] font-semibold uppercase tracking-[0.08em] text-text-muted"> </label> <div><!> <input id="account-password" name="password" autocomplete="current-password" class="min-w-0 flex-1 bg-transparent text-[12.5px] text-text-primary
                        placeholder:text-text-muted focus:outline-none disabled:cursor-not-allowed"/> <button type="button" class="grid size-8 shrink-0 place-items-center rounded text-text-muted outline-none transition-colors
                        hover:text-text-primary focus-visible:ring-2 focus-visible:ring-input-focus disabled:cursor-not-allowed"><!></button></div> <!> <button type="submit" class="mt-4 flex h-10 w-full items-center justify-center gap-1.5 rounded-md bg-text-primary
                    whitespace-nowrap text-[13px] font-semibold text-bg-base cursor-pointer transition-[filter,opacity]
                    hover:brightness-95 disabled:pointer-events-none disabled:opacity-40"><!> </button> <div class="mt-3 grid grid-cols-2 gap-2"><button type="button" class="flex h-9 items-center justify-center gap-1.5 rounded-md bg-bg-elevated
                        whitespace-nowrap text-[12.5px] font-medium text-text-secondary ring-1 ring-inset ring-line
                        cursor-pointer transition-colors hover:text-text-primary"><!> </button> <button type="button" class="flex h-9 items-center justify-center gap-1.5 rounded-md bg-bg-elevated
                        whitespace-nowrap text-[12.5px] font-medium text-text-secondary ring-1 ring-inset ring-line
                        cursor-pointer transition-colors hover:text-text-primary"><!> </button></div></form></div></div>`);
function Jt(D, l) {
  ve(l, true);
  const y = () => ne(Ne, "$t", R), [R, P] = ge(), U = qe(), s = "https://app.getmadium.xyz/", i = "olemad";
  let T = H(""), E = H(""), c = H(false), h = H(false), F = H(null);
  const N = oe(() => e(T).trim().length > 0 && e(E).length > 0 && !e(h));
  async function X(ae) {
    var ye;
    if (ae == null || ae.preventDefault(), !!e(N)) {
      o(F, null), o(h, true);
      try {
        const be = await at.sign_in(e(T).trim(), e(E));
        if (!be.success) {
          o(F, be.message ?? "Sign-in failed.", true);
          return;
        }
        o(T, ""), o(E, ""), (ye = l.onunlock) == null || ye.call(l);
      } catch (be) {
        o(F, be instanceof Error ? be.message : String(be), true);
      } finally {
        o(h, false);
      }
    }
  }
  async function B() {
    try {
      await je(s);
    } catch (ae) {
      console.error(`[account] couldn't open the account page: ${ae}`);
    }
  }
  async function V() {
    try {
      await je(`discord://-/invite/${i}`);
    } catch {
      await je(`https://discord.gg/${i}`);
    }
  }
  async function z() {
    await U.isMaximized() ? await U.unmaximize() : await U.maximize();
  }
  function C(ae) {
    const ye = ae.target;
    ye instanceof HTMLElement && (ye.closest("button, input, textarea, select, a, [role='tab']") || U.startDragging());
  }
  var _ = Qt(), k = x(_), M = x(k), S = x(M);
  Je(S, { size: 20 }), f(M);
  var O = A(M, 4);
  zt(O, {}), f(k);
  var L = A(k, 2), a = x(L), t = x(a), n = x(t), v = x(n);
  Je(v, { size: 25 }), f(n);
  var q = A(n, 2), b = x(q, true);
  f(q);
  var G = A(q, 2), W = x(G, true);
  f(G), f(t);
  var r = A(t, 2), d = x(r, true);
  f(r);
  var w = A(r, 2), p = x(w);
  Ee(p, { name: "user", size: 14, class: "shrink-0 text-text-muted" });
  var g = A(p, 2);
  lt(g), f(w);
  var u = A(w, 2), $ = x(u, true);
  f(u);
  var m = A(u, 2), K = x(m);
  Ee(K, { name: "lock", size: 14, class: "shrink-0 text-text-muted" });
  var I = A(K, 2);
  lt(I);
  var Q = A(I, 2), me = x(Q);
  {
    let ae = oe(() => e(c) ? "eye-off" : "eye");
    Ee(me, { get name() {
      return e(ae);
    }, size: 14 });
  }
  f(Q), f(m);
  var ce = A(m, 2);
  {
    var J = (ae) => {
      var ye = Zt(), be = x(ye);
      Ee(be, { name: "alert-circle", size: 13, class: "mt-0.5 shrink-0" });
      var Oe = A(be, 2), Xe = x(Oe, true);
      f(Oe), f(ye), se((Ve) => _e(Xe, Ve), [() => y()(e(F))]), Y(ae, ye);
    };
    ie(ce, (ae) => {
      e(F) && ae(J);
    });
  }
  var ee = A(ce, 2), de = x(ee);
  {
    var Z = (ae) => {
      $t(ae, { size: 13 });
    }, fe = (ae) => {
      Ee(ae, { name: "lock", size: 13 });
    };
    ie(de, (ae) => {
      e(h) ? ae(Z) : ae(fe, -1);
    });
  }
  var xe = A(de);
  f(ee);
  var he = A(ee, 2), Le = x(he), $e = x(Le);
  Ee($e, { name: "external-link", size: 12 });
  var ht = A($e);
  f(Le);
  var Ye = A(Le, 2), it = x(Ye);
  Ee(it, { name: "info", size: 12 });
  var gt = A(it);
  f(Ye), f(he), f(a), f(L), f(_), se((ae, ye, be, Oe, Xe, Ve, xt, _t, wt, yt, bt) => {
    j(a, "aria-busy", e(h)), _e(b, ae), _e(W, ye), _e(d, be), le(w, 1, `flex h-10 w-full items-center gap-2 rounded-md bg-bg-elevated px-3 ring-1 ring-inset ring-line/70
                    focus-within:ring-2 focus-within:ring-input-focus transition-[box-shadow]
                    ${e(h) ? "opacity-50" : ""}`), j(g, "placeholder", Oe), g.disabled = e(h), j(g, "aria-invalid", e(F) ? "true" : void 0), j(g, "aria-describedby", e(F) ? "sign-in-error" : void 0), _e($, Xe), le(m, 1, `flex h-10 w-full items-center gap-2 rounded-md bg-bg-elevated pl-3 pr-1 ring-1 ring-inset ring-line/70
                    focus-within:ring-2 focus-within:ring-input-focus transition-[box-shadow]
                    ${e(h) ? "opacity-50" : ""}`), j(I, "type", e(c) ? "text" : "password"), j(I, "placeholder", Ve), I.disabled = e(h), j(I, "aria-invalid", e(F) ? "true" : void 0), j(I, "aria-describedby", e(F) ? "sign-in-error" : void 0), Q.disabled = e(h), j(Q, "aria-label", xt), j(Q, "aria-pressed", e(c)), j(Q, "title", _t), ee.disabled = !e(N), _e(xe, ` ${wt ?? ""}`), _e(ht, ` ${yt ?? ""}`), _e(gt, ` ${bt ?? ""}`);
  }, [() => y()("Sign in to Madium"), () => y()("Enter your username and password to continue."), () => y()("Username"), () => y()("Enter your username"), () => y()("Password"), () => y()("Enter your password"), () => e(c) ? y()("Hide password") : y()("Show password"), () => e(c) ? y()("Hide password") : y()("Show password"), () => e(h) ? y()("Signing in\u2026") : y()("Sign in"), () => y()("Create account"), () => y()("Help")]), Ae("mousedown", k, C), Ae("dblclick", k, z), Se("submit", a, X), Ae("input", g, () => o(F, null)), ct(g, () => e(T), (ae) => o(T, ae)), Ae("input", I, () => o(F, null)), ct(I, () => e(E), (ae) => o(E, ae)), Ae("click", Q, () => o(c, !e(c))), Ae("click", Le, B), Ae("click", Ye, V), et(1, a, () => tt, () => ({ y: 10 })), Y(D, _), pe(), P();
}
vt(["mousedown", "dblclick", "input", "click"]);
var ea = te('<audio loop="" preload="auto"></audio>');
function ta(D, l) {
  ve(l, true);
  let y = H(null), R = H(We({ enabled: false, ext: "", name: "", volume: 0.5, playWhenFocused: true, url: null })), P = H(true);
  const U = pt.subscribe((c) => o(R, c, true));
  let s = null;
  ot(async () => {
    try {
      s = await qe().onFocusChanged(({ payload: c }) => o(P, c, true));
    } catch (c) {
      console.error(`[music] focus listener failed: ${c}`);
    }
  }), Mt(() => {
    U(), s == null || s();
  }), re(() => {
    if (!e(y)) return;
    e(y).volume = e(R).volume, e(R).enabled && !!e(R).url && (e(R).playWhenFocused ? e(P) : true) ? e(y).play().catch(() => {
    }) : e(y).pause();
  });
  var i = Me(), T = we(i);
  {
    var E = (c) => {
      var h = ea();
      ke(h, (F) => o(y, F), () => e(y)), se(() => j(h, "src", e(R).url)), Y(c, h);
    };
    ie(T, (c) => {
      e(R).url && c(E);
    });
  }
  Y(D, i), pe();
}
const ut = "toast-settle", aa = 720, sa = `
[data-fx-settle]{isolation:isolate}
[data-fx-settle]::before{content:"";position:absolute;inset:0;z-index:-1;border-radius:inherit;pointer-events:none;box-shadow:inset 0 0 0 1px var(--fx-tone);background:color-mix(in srgb,var(--fx-tone) 10%,transparent);animation:fx-settle-ring 700ms ease-out both}
[data-fx-settle=success]{--fx-tone:var(--theme-success)}
[data-fx-settle=error]{--fx-tone:var(--theme-danger);animation:fx-settle-shake 280ms ease-in-out 1}
[data-fx-settle=warning]{--fx-tone:var(--theme-warning)}
[data-fx-settle=info]{--fx-tone:var(--theme-info)}
[data-fx-settle]>span:first-child{animation:fx-settle-pop 300ms cubic-bezier(.34,1.56,.64,1) both}
[data-fx-settle=success]>span:first-child{animation:fx-settle-pop 300ms cubic-bezier(.34,1.56,.64,1) both,fx-settle-draw 260ms ease-out both}
@keyframes fx-settle-ring{from{opacity:1}to{opacity:0}}
@keyframes fx-settle-pop{0%{transform:scale(.6);opacity:0}60%{transform:scale(1.1);opacity:1}100%{transform:scale(1)}}
@keyframes fx-settle-draw{from{clip-path:inset(0 100% 0 0)}to{clip-path:inset(0 0 0 0)}}
@keyframes fx-settle-shake{0%,100%{transform:translateX(0)}20%{transform:translateX(-3px)}40%{transform:translateX(3px)}60%{transform:translateX(-2px)}80%{transform:translateX(2px)}}
`;
function na() {
  if (typeof document > "u" || document.head.querySelector(`style[data-fx="${ut}"]`)) return;
  const D = document.createElement("style");
  D.dataset.fx = ut, D.textContent = sa, document.head.prepend(D);
}
function Qe(D, l) {
  let y = l, R = null, P = null;
  const U = () => D.dataset.fxSettle !== void 0, s = () => {
    R !== null && clearTimeout(R), R = null, delete D.dataset.fxSettle, P == null || P(), P = null;
  }, i = () => {
    if (P) return;
    const E = St.subscribe((c) => {
      c || s();
    });
    U() ? P = E : E();
  }, T = (E) => {
    na(), delete D.dataset.fxSettle, D.offsetWidth, D.dataset.fxSettle = E, R !== null && clearTimeout(R), R = setTimeout(s, aa), i();
  };
  return { update(E) {
    if (E === y) return;
    const c = y === "loading";
    y = E, c && E !== "loading" && Et() ? T(E) : U() && s();
  }, destroy() {
    s();
  } };
}
var oa = te('<div class="mt-0.5 line-clamp-2 break-words text-[11px] leading-[15px] text-text-muted"> </div>'), ra = te('<button class="grid size-5 shrink-0 place-items-center rounded text-text-muted transition-colors hover:text-text-primary cursor-pointer"><!></button>'), ia = te('<div class="absolute inset-x-0 bottom-0 h-[2px] bg-line/60"><div class="toast-bar h-full bg-text-primary svelte-8zwdwc"></div></div>'), la = te('<div aria-atomic="true" class="group relative flex min-h-10 min-w-[180px] max-w-[400px] items-center gap-2.5 overflow-hidden rounded-[10px] bg-bg-elevated py-2 pl-3.5 pr-3 shadow-[0_8px_28px_rgba(0,0,0,0.45)] ring-1 ring-inset ring-line/60 svelte-8zwdwc"><span><!></span> <div class="min-w-0 flex-1"><div class="truncate text-[13px] font-medium leading-none text-text-primary"> </div> <!></div> <!> <!></div>');
function ca(D, l) {
  ve(l, true);
  const y = () => ne(Ne, "$t", R), [R, P] = ge(), U = oe(() => l.toast.duration !== null && l.toast.type !== "loading"), s = oe(() => l.toast.type === "error" ? "alert-circle" : l.toast.type === "success" ? "check" : l.toast.type === "warning" ? "alert-circle" : l.toast.type === "loading" ? "refresh" : "info");
  var i = la(), T = x(i), E = x(T);
  Ee(E, { get name() {
    return e(s);
  }, size: 14 }), f(T);
  var c = A(T, 2), h = x(c), F = x(h, true);
  f(h);
  var N = A(h, 2);
  {
    var X = (_) => {
      var k = oa(), M = x(k, true);
      f(k), se((S) => _e(M, S), [() => y()(l.toast.message)]), Y(_, k);
    };
    ie(N, (_) => {
      l.toast.message && _(X);
    });
  }
  f(c);
  var B = A(c, 2);
  {
    var V = (_) => {
      var k = ra(), M = x(k);
      Ee(M, { name: "x", size: 12 }), f(k), se((S) => j(k, "aria-label", S), [() => y()("Dismiss notification")]), Ae("click", k, () => l.ondismiss(l.toast.id)), Y(_, k);
    };
    ie(B, (_) => {
      l.toast.dismissible && _(V);
    });
  }
  var z = A(B, 2);
  {
    var C = (_) => {
      var k = ia(), M = x(k);
      f(k), se(() => ue(M, `animation-duration: ${l.toast.duration ?? ""}ms`)), Y(_, k);
    };
    ie(z, (_) => {
      e(U) && _(C);
    });
  }
  f(i), Ft(i, (_, k) => Qe == null ? void 0 : Qe(_, k), () => l.toast.type), se((_) => {
    j(i, "role", l.toast.type === "error" ? "alert" : "status"), le(T, 1, `grid size-4 shrink-0 place-items-center text-text-primary ${l.toast.type === "loading" ? "animate-spin" : ""}`), _e(F, _);
  }, [() => y()(l.toast.title)]), Se("mouseenter", i, () => l.onpause(l.toast.id)), Se("mouseleave", i, () => l.onresume(l.toast.id)), Y(D, i), pe(), P();
}
vt(["click"]);
var da = te('<div class="pointer-events-auto"><!></div>'), ua = te('<div class="pointer-events-none fixed inset-0 z-[2000] flex flex-col items-end justify-end gap-2 p-4"></div>');
function va(D, l) {
  ve(l, false);
  const y = () => ne(Ue, "$toast", R), [R, P] = ge();
  At();
  var U = ua();
  De(U, 13, y, (s) => s.id, (s, i) => {
    var T = da(), E = x(T);
    ca(E, { get toast() {
      return e(i);
    }, get ondismiss() {
      return Ue.dismiss;
    }, get onpause() {
      return Ue.pause;
    }, get onresume() {
      return Ue.resume;
    } }), f(T), Tt(T, () => Lt, null), et(1, T, () => tt, () => ({ x: 28 })), et(2, T, () => tt, () => ({ x: 28 })), Y(s, T);
  }), f(U), Y(D, U), pe(), P();
}
var pa = te('<div><div class="olemad-body svelte-o314xx"><svg><defs><clipPath id="olemad-eye"><polygon></polygon></clipPath></defs><image href="/themes/olemad.png"></image><g clip-path="url(#olemad-eye)"><g class="iris svelte-o314xx"><ellipse cx="656.5" cy="382.5" rx="59" ry="55.5" fill="#8491C6" stroke="#26305F" stroke-width="7"></ellipse><ellipse cx="655" cy="380.5" rx="21" ry="19" fill="#26305F"></ellipse><ellipse cx="634" cy="361" rx="8" ry="6.5" fill="#FFFFFF" opacity="0.85"></ellipse></g><g class="lid svelte-o314xx"><path d="M 556 240 H 760 V 452 Q 657 478 556 452 Z" fill="#B83F41"></path><path d="M 588 434 Q 657 452 728 434" fill="none" stroke="#7E2A2D" stroke-width="3" opacity="0.6"></path><path d="M 556 452 Q 657 478 760 452" fill="none" stroke="#0B0B0B" stroke-width="9" stroke-linecap="round"></path></g></g></svg></div> <span class="olemad-shadow svelte-o314xx"></span></div>');
function ma(D, l) {
  var O;
  ve(l, true);
  const y = () => ne(Fe, "$theme_store", P), R = () => ne(ze, "$settings_store", P), [P, U] = ge(), s = { x: 285, y: 153, w: 484, h: 776 }, i = { x: 657, y: 378 }, T = "739.5,378 739.3,383.4 738.8,388.8 738.9,394.3 737.7,399.6 736.1,404.8 734.1,409.9 732.8,415.4 729.3,419.8 726.4,424.4 722.5,428.2 718.3,431.7 713.2,434.2 709.4,437.8 704.8,440.3 700.6,443.3 695.8,445.1 691.3,447.5 686.7,449.6 681.9,451.4 677.3,453.8 672.1,454 667.4,456.8 662.2,457.3 657,457.5 651.7,458.3 646.4,458.8 640.9,458.9 635.4,458.7 630.2,457.1 624.7,456.1 619.2,454.7 613.8,452.9 609.5,449.1 604.3,446.6 599.3,443.8 595.8,439.2 591.2,435.7 587.6,431.3 583.4,427.2 580.4,422.2 577.6,417.1 576.2,411.5 574.1,406.1 574.4,400.1 575.1,394.3 575.2,388.8 575.7,383.3 575.5,378 575.7,372.7 576.2,367.4 577.1,362.1 578.3,356.9 579.8,351.8 580.8,346.4 582.1,341.1 584.7,336.2 587.6,331.6 590.8,327.2 593.5,322.3 597.6,318.6 601.9,315.2 606.8,312.5 610.6,308.6 615.8,306.6 621,304.9 625.8,302.7 631.1,301.8 636.2,300.2 641.1,298.1 646.5,298.2 651.7,297.7 657,297.5 662.3,297.7 667.5,298.2 672.7,299 677.8,300.2 682.6,302.7 687,305.5 691.7,307.6 695.8,310.9 700.1,313.6 704.2,316.5 708.8,319 712.5,322.5 716.8,325.6 721.7,328.4 724.8,332.7 728.4,336.8 732.8,340.6 735.1,345.7 738,350.5 739.6,355.9 739.9,361.5 739.8,367.1 739.3,372.6", E = { x: 19, y: 15 }, c = oe(() => y().ambient === "olemad");
  let h = H(null), F = H(We({ x: 0, y: 0 })), N = H(false), X = H(false);
  re(() => {
    e(c) || o(X, false);
  });
  const B = typeof window < "u" && !!((O = window.matchMedia) != null && O.call(window, "(prefers-reduced-motion: reduce)").matches), V = oe(() => {
    var L;
    return B || ((L = R()) == null ? void 0 : L["motion.preset"]) === "none";
  }), z = () => e(V);
  function C(L, a) {
    if (!e(h)) return { x: 0, y: 0 };
    const t = e(h).getBoundingClientRect(), n = t.width / s.w, v = L - (t.left + (i.x - s.x) * n), q = a - (t.top + (i.y - s.y) * n), b = Math.hypot(v, q) || 1, G = Math.min(1, b / 260);
    return { x: v / b * G, y: q / b * G };
  }
  function _() {
    if (Math.random() < 0.2) return { x: 0, y: 0 };
    const a = Math.random() * Math.PI * 2, t = 0.45 + Math.random() * 0.55;
    return { x: Math.cos(a) * t, y: Math.sin(a) * t * 0.9 };
  }
  re(() => {
    if (!e(c)) return;
    let L = null;
    const a = /* @__PURE__ */ new Set(), t = (b, G) => {
      const W = setTimeout(() => {
        a.delete(W), b();
      }, G);
      a.add(W);
    }, n = (b) => L = { x: b.clientX, y: b.clientY, at: performance.now() }, v = () => {
      z() || Te() ? o(F, { x: 0, y: 0 }, true) : L && performance.now() - L.at < 2500 && Math.random() < 0.45 ? o(F, C(L.x, L.y), true) : o(F, _(), true), t(v, 700 + Math.random() * 2600);
    }, q = () => {
      !z() && !Te() && (o(N, true), t(() => o(N, false), 110), Math.random() < 0.18 && (t(() => o(N, true), 300), t(() => o(N, false), 410))), t(q, 2200 + Math.random() * 4300);
    };
    return window.addEventListener("pointermove", n, { passive: true }), t(v, 900), t(q, 1600), () => {
      window.removeEventListener("pointermove", n);
      for (const b of a) clearTimeout(b);
      o(F, { x: 0, y: 0 }, true), o(N, false);
    };
  });
  var k = Me(), M = we(k);
  {
    var S = (L) => {
      var a = pa();
      let t;
      var n = x(a), v = x(n);
      let q;
      var b = x(v), G = x(b), W = x(G);
      j(W, "points", T), f(G), f(b);
      var r = A(b), d = A(r), w = x(d);
      Ce(), f(d), f(v), ke(v, (p) => o(h, p), () => e(h)), f(n), Ce(2), f(a), se(() => {
        t = le(a, 1, "olemad svelte-o314xx", null, t, { still: e(V), loaded: e(X) }), ue(n, `--gaze-x:${e(F).x ?? ""};`), j(v, "viewBox", `${s.x} ${s.y} ${s.w} ${s.h}`), q = le(v, 0, "svelte-o314xx", null, q, { closed: e(N) }), j(r, "x", s.x), j(r, "y", s.y), j(r, "width", s.w), j(r, "height", s.h), ue(w, `transform: translate(${e(F).x * E.x}px, ${e(F).y * E.y}px);`);
      }), Se("load", r, () => o(X, true)), Y(L, a);
    };
    ie(M, (L) => {
      e(c) && L(S);
    });
  }
  Y(D, k), pe(), U();
}
var fa = te('<div><svg class="lxzp-tail svelte-1hb9hsz"><path fill="none" stroke="#EA596E" stroke-width="27" stroke-linecap="round" stroke-linejoin="round"></path></svg> <div class="lxzp-body svelte-1hb9hsz"><svg><image href="/themes/lxzp.png"></image><polygon class="ear svelte-1hb9hsz" fill="#E6AAAA"></polygon><g class="eye svelte-1hb9hsz"><g class="lid svelte-1hb9hsz"><circle fill="#292F33"></circle><circle r="3.2" fill="#FFFFFF" opacity="0.8"></circle></g></g></svg></div></div>');
function ha(D, l) {
  var W;
  ve(l, true);
  const y = () => ne(Fe, "$theme_store", P), R = () => ne(ze, "$settings_store", P), [P, U] = ge(), s = { x: 0, y: 56, w: 512, h: 400 }, i = { x: 116.1, y: 260.3, r: 13.9 }, T = "194.7,168.9 194.5,173.1 194,177.4 192.8,181.7 191.6,186.5 189.6,191.5 186.6,196.6 182.4,201.4 176.9,204.6 170.6,205.8 164.5,203.5 159.9,198.2 157,192.3 155.4,186.9 153.8,182.9 152.8,179.1 151.8,175.7 151.1,172.3 149.8,168.9 148.7,165 147.6,160.5 146.4,154.9 145.5,147.8 147,140.7 152.1,136.8 158.8,136.4 164.9,136.7 170.6,138.2 175.6,140.2 180.2,142.4 184.3,145.1 187.7,148.5 190.6,152.1 192.6,156.2 194.3,160.2 194.6,164.6", E = { x: 4.5, y: 3.5 }, c = "M 440 288 C 475.5 324.7 496.6 336.5 492.3 370.9 C 489.4 409.4 457.6 427.5 428.4 427.5", h = { x: 428.4, y: 427.5 }, F = 340.4, N = 32, X = 427.5;
  function B(r) {
    const d = F / N, w = [[h.x, h.y]];
    let p = h.x, g = h.y;
    for (let I = 0; I < N; I++) {
      const Q = r((I + 0.5) / N);
      p -= Math.cos(Q) * d, g = Math.min(X, g - Math.sin(Q) * d), w.push([p, g]);
    }
    const u = (I) => I.toFixed(1), $ = (I) => `${u((w[I][0] + w[I + 1][0]) / 2)} ${u((w[I][1] + w[I + 1][1]) / 2)}`;
    let m = `${c} L ${$(0)}`;
    for (let I = 1; I < w.length - 1; I++) m += ` Q ${u(w[I][0])} ${u(w[I][1])} ${$(I)}`;
    const K = w[w.length - 1];
    return `${m} L ${u(K[0])} ${u(K[1])}`;
  }
  const V = B((r) => 0.07 * r * r), z = oe(() => y().ambient === "lxzp");
  let C = H(null), _ = H(null), k = H(null), M = H(null), S = H(We({ x: 0, y: 0 })), O = H(false), L = H(false);
  re(() => {
    e(z) || o(L, false);
  });
  const a = typeof window < "u" && !!((W = window.matchMedia) != null && W.call(window, "(prefers-reduced-motion: reduce)").matches), t = oe(() => {
    var r;
    return a || ((r = R()) == null ? void 0 : r["motion.preset"]) === "none";
  });
  function n(r, d) {
    if (!e(C)) return { x: 0, y: 0 };
    const w = e(C).getBoundingClientRect(), p = w.width / s.w, g = r - (w.left + (i.x - s.x) * p), u = d - (w.top + (i.y - s.y) * p), $ = Math.hypot(g, u) || 1, m = Math.min(1, $ / 220);
    return { x: g / $ * m, y: u / $ * m };
  }
  function v() {
    if (Math.random() < 0.2) return { x: 0, y: 0 };
    const r = Math.random() * Math.PI * 2, d = 0.45 + Math.random() * 0.55;
    return { x: Math.cos(r) * d, y: Math.sin(r) * d };
  }
  re(() => {
    if (!e(z) || e(t)) return;
    const r = e(_), d = e(k), w = e(M);
    if (!r || !d || !w) return;
    let p = null, g = 0;
    const u = /* @__PURE__ */ new Set(), $ = (Z, fe) => {
      const xe = setTimeout(() => {
        u.delete(xe), Z();
      }, fe);
      u.add(xe);
    }, m = (Z) => p = { x: Z.clientX, y: Z.clientY, at: performance.now() }, K = () => r.animate([{ translate: "0 0" }, { translate: "-3px 0" }, { translate: "0 0" }, { translate: "-2px 0" }, { translate: "0 0" }, { translate: "-2.5px 0" }, { translate: "0 0" }], { duration: 640, easing: "ease-in-out" }), I = () => {
      p && performance.now() - p.at < 2500 && Math.random() < 0.45 ? (o(S, n(p.x, p.y), true), K(), Math.random() < 0.4 && (g = 1)) : (o(S, v(), true), Math.random() < 0.15 && K()), $(I, 900 + Math.random() * 2500);
    }, Q = () => {
      o(O, true), $(() => o(O, false), 110), Math.random() < 0.15 && ($(() => o(O, true), 290), $(() => o(O, false), 400)), $(Q, 2400 + Math.random() * 4100);
    }, me = () => {
      d.animate([{ rotate: "0deg" }, { rotate: "-10deg", offset: 0.22 }, { rotate: "0deg", offset: 0.48 }, { rotate: "-6deg", offset: 0.68 }, { rotate: "0deg" }], { duration: 460, easing: "ease-out" }), $(me, 3e3 + Math.random() * 6e3);
    }, ce = () => {
      g = 1, $(ce, 3500 + Math.random() * 5500);
    };
    let J = 0, ee = performance.now();
    const de = (Z) => {
      if (Te()) {
        ee = Z, J = requestAnimationFrame(de);
        return;
      }
      const fe = Math.min(0.05, (Z - ee) / 1e3);
      ee = Z;
      const xe = Z / 1e3;
      g *= Math.exp(-fe * 2.4), w.setAttribute("d", B((he) => he * he * (0.06 + 0.04 * Math.sin(xe * 1.9 - he * 5)) + g * 0.75 * he * Math.sin(xe * 13 - he * 7))), J = requestAnimationFrame(de);
    };
    return window.addEventListener("pointermove", m, { passive: true }), J = requestAnimationFrame(de), $(I, 900), $(Q, 1600), $(me, 2600), $(ce, 1800), () => {
      window.removeEventListener("pointermove", m), cancelAnimationFrame(J);
      for (const Z of u) clearTimeout(Z);
      w.setAttribute("d", V), o(S, { x: 0, y: 0 }, true), o(O, false);
    };
  });
  var q = Me(), b = we(q);
  {
    var G = (r) => {
      var d = fa();
      let w;
      var p = x(d), g = x(p);
      ke(g, (ee) => o(M, ee), () => e(M)), f(p);
      var u = A(p, 2), $ = x(u);
      let m;
      var K = x($), I = A(K);
      j(I, "points", T), ke(I, (ee) => o(k, ee), () => e(k));
      var Q = A(I), me = x(Q), ce = x(me), J = A(ce);
      f(me), f(Q), f($), ke($, (ee) => o(C, ee), () => e(C)), f(u), ke(u, (ee) => o(_, ee), () => e(_)), f(d), se(() => {
        w = le(d, 1, "lxzp svelte-1hb9hsz", null, w, { still: e(t), loaded: e(L) }), j(p, "viewBox", `${s.x} ${s.y} ${s.w} ${s.h}`), j(g, "d", V), ue(u, `--gaze-y:${e(S).y ?? ""};`), j($, "viewBox", `${s.x} ${s.y} ${s.w} ${s.h}`), m = le($, 0, "svelte-1hb9hsz", null, m, { closed: e(O) }), j(K, "x", s.x), j(K, "y", s.y), j(K, "width", s.w), j(K, "height", s.h), ue(Q, `transform: translate(${e(S).x * E.x}px, ${e(S).y * E.y}px);`), j(ce, "cx", i.x), j(ce, "cy", i.y), j(ce, "r", i.r), j(J, "cx", i.x - 4.6), j(J, "cy", i.y - 4.8);
      }), Se("load", K, () => o(L, true)), Y(r, d);
    };
    ie(b, (r) => {
      e(z) && r(G);
    });
  }
  Y(D, q), pe(), U();
}
var ga = te('<span class="zd-glow-wrap svelte-1y3eh3n"><span class="zd-glow svelte-1y3eh3n"></span></span>'), xa = te('<div><div class="zd-float svelte-1y3eh3n"><div class="zd-tilt svelte-1y3eh3n"><div><img src="/themes/zerodetections.png" alt="" draggable="false" class="svelte-1y3eh3n"/> <div class="zd-radar svelte-1y3eh3n"><span class="zd-sweep svelte-1y3eh3n"></span> <span class="zd-ping svelte-1y3eh3n"></span></div> <div class="zd-band svelte-1y3eh3n"><span class="zd-shine svelte-1y3eh3n"></span></div> <!></div></div></div></div>');
function _a(D, l) {
  var k;
  ve(l, true);
  const y = () => ne(Fe, "$theme_store", P), R = () => ne(ze, "$settings_store", P), [P, U] = ge(), s = 512, i = { x: 254, y: 277, r: 232.5 }, T = [{ x: 211, y: 286 }, { x: 299, y: 285.5 }], E = 7, c = (M) => `${M / s * 100}%`, h = oe(() => y().ambient === "zerodetections");
  let F = H(null), N = H(false), X = H(false);
  re(() => {
    e(h) || o(X, false);
  });
  const B = typeof window < "u" && !!((k = window.matchMedia) != null && k.call(window, "(prefers-reduced-motion: reduce)").matches), V = oe(() => {
    var M;
    return B || ((M = R()) == null ? void 0 : M["motion.preset"]) === "none";
  });
  re(() => {
    if (!e(h) || e(V)) return;
    const M = e(F);
    if (!M) return;
    const S = /* @__PURE__ */ new Set(), O = (b, G) => {
      const W = setTimeout(() => {
        S.delete(W), b();
      }, G);
      S.add(W);
    }, L = (b, G) => {
      M.style.setProperty("--tilt-x", `${(-G * E).toFixed(2)}deg`), M.style.setProperty("--tilt-y", `${(b * E).toFixed(2)}deg`);
    };
    let a = 0, t = null, n;
    const v = (b) => {
      t = { x: b.clientX, y: b.clientY }, a || (a = requestAnimationFrame(() => {
        if (a = 0, !t) return;
        const G = M.getBoundingClientRect(), W = G.left + G.width / 2, r = G.top + G.height / 2, d = (w) => Math.max(-1, Math.min(1, w));
        L(d((t.x - W) / (window.innerWidth / 2)), d((t.y - r) / (window.innerHeight / 2)));
      })), clearTimeout(n), n = setTimeout(() => L(0, 0), 3500);
    }, q = () => {
      o(N, true), O(() => o(N, false), 650), O(q, 5e3 + Math.random() * 6e3);
    };
    return window.addEventListener("pointermove", v, { passive: true }), O(q, 3200), () => {
      window.removeEventListener("pointermove", v), cancelAnimationFrame(a), clearTimeout(n);
      for (const b of S) clearTimeout(b);
      L(0, 0), o(N, false);
    };
  });
  var z = Me(), C = we(z);
  {
    var _ = (M) => {
      var S = xa();
      let O;
      var L = x(S), a = x(L), t = x(a);
      let n;
      var v = x(t), q = A(v, 2), b = x(q), G = A(b, 2);
      f(q);
      var W = A(q, 4);
      De(W, 17, () => T, Ge, (r, d, w) => {
        var p = ga(), g = x(p);
        ue(g, `animation-delay:${w * -0.35}s;`), f(p), se((u, $, m, K) => ue(p, `left:${u ?? ""};top:${$ ?? ""};width:${m ?? ""};height:${K ?? ""};`), [() => c(e(d).x - 34), () => c(e(d).y - 34), () => c(68), () => c(68)]), Y(r, p);
      }), f(t), f(a), ke(a, (r) => o(F, r), () => e(F)), f(L), f(S), se((r, d, w, p, g, u, $, m) => {
        O = le(S, 1, "zerodetections svelte-1y3eh3n", null, O, { still: e(V), loaded: e(X) }), n = le(t, 1, "zd-art svelte-1y3eh3n", null, n, { flare: e(N) }), ue(b, `left:${r ?? ""};top:${d ?? ""};width:${w ?? ""};height:${p ?? ""};`), ue(G, `left:${g ?? ""};top:${u ?? ""};width:${$ ?? ""};height:${m ?? ""};`);
      }, [() => c(i.x - i.r), () => c(i.y - i.r), () => c(i.r * 2), () => c(i.r * 2), () => c(i.x - i.r), () => c(i.y - i.r), () => c(i.r * 2), () => c(i.r * 2)]), Se("load", v, () => o(X, true)), nt(v), Y(M, S);
    };
    ie(C, (M) => {
      e(h) && M(_);
    });
  }
  Y(D, z), pe(), U();
}
var wa = te('<div class="wo-lane svelte-18ru9pl"><div class="wo-roll svelte-18ru9pl"><div class="wo-swell svelte-18ru9pl"><div class="wo-level svelte-18ru9pl"><span class="wo-red svelte-18ru9pl"></span> <span class="wo-green svelte-18ru9pl"></span></div></div></div></div>'), ya = te('<div><div><div class="wo-flow svelte-18ru9pl" aria-hidden="true"><div class="wo-current wo-cur-red svelte-18ru9pl"><div class="wo-surge svelte-18ru9pl"><div class="wo-bob svelte-18ru9pl"><span class="wo-pool svelte-18ru9pl"></span></div></div></div> <div class="wo-current wo-cur-green svelte-18ru9pl"><div class="wo-surge svelte-18ru9pl"><div class="wo-bob svelte-18ru9pl"><span class="wo-pool svelte-18ru9pl"></span></div></div></div> <span class="wo-crest svelte-18ru9pl"></span></div> <div class="wo-tile svelte-18ru9pl"><span class="wo-disc svelte-18ru9pl"></span> <div class="wo-meter svelte-18ru9pl"><!> <span class="wo-sheen svelte-18ru9pl"></span></div> <span class="wo-bloom svelte-18ru9pl"></span> <div class="wo-spin svelte-18ru9pl"><div class="wo-rewind svelte-18ru9pl"><span class="wo-glow svelte-18ru9pl"></span> <img class="wo-arrow svelte-18ru9pl" src="/themes/weao-arrow.webp" alt="" draggable="false"/></div></div></div></div></div>');
function ba(D, l) {
  var W;
  ve(l, true);
  const y = () => ne(Fe, "$theme_store", P), R = () => ne(ze, "$settings_store", P), [P, U] = ge(), s = 3e3, i = 12e3, T = 8e3, E = 3e3, c = 2800, h = 72.4, F = 12.9, N = 10.5, X = 12.6, B = 45.2, V = 3.6, z = 3.5, C = Array.from({ length: 11 }, (r, d) => +(1.04 + F * (d - 5)).toFixed(2)), _ = (() => {
    const r = h * 2;
    let d = "";
    for (const p of C) {
      const g = (p - N / 2 + h).toFixed(2);
      for (let u = -2; u < 2; u++) {
        const $ = (X + B * u + V / 2 + h).toFixed(2);
        d += `<rect x='${$}' y='${g}' width='${(B - V).toFixed(2)}' height='${N}' rx='${z}'/>`;
      }
    }
    const w = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${r} ${r}'>${d}</svg>`;
    return `url("data:image/svg+xml,${encodeURIComponent(w)}")`;
  })(), k = oe(() => y().ambient === "weao");
  let M = H(false), S = H(false), O = H(false), L = 0, a = null;
  re(() => {
    e(k) || o(M, false);
  });
  const t = typeof window < "u" && !!((W = window.matchMedia) != null && W.call(window, "(prefers-reduced-motion: reduce)").matches), n = oe(() => {
    var r;
    return t || ((r = R()) == null ? void 0 : r["motion.preset"]) === "none";
  });
  re(() => {
    if (!e(k) || e(n) || !e(M)) return;
    const r = /* @__PURE__ */ new Set(), d = (m, K) => {
      const I = setTimeout(() => {
        r.delete(I), m();
      }, K);
      return r.add(I), I;
    }, w = (m) => {
      m !== void 0 && (clearTimeout(m), r.delete(m));
    };
    let p;
    const g = (m) => {
      w(p), p = d(() => {
        if (p = void 0, Te() || document.hidden) return g(4e3);
        o(S, true);
      }, m);
    };
    a = () => g(i + Math.random() * T), g(s);
    let u;
    const $ = (m) => {
      const K = m.ctrlKey || m.metaKey;
      if (K && !m.shiftKey && !m.altKey && !m.repeat && (m.key.toLowerCase() === "z" || !/^[a-z]$/i.test(m.key) && m.code === "KeyZ")) {
        !e(S) && performance.now() - L > E && !Te() && (w(p), o(S, true));
        return;
      }
      K || m.altKey || (m.key.length === 1 || ["Backspace", "Delete", "Enter", "Tab"].includes(m.key)) && (o(O, true), w(u), u = d(() => o(O, false), c));
    };
    return window.addEventListener("keydown", $, { capture: true, passive: true }), () => {
      window.removeEventListener("keydown", $, { capture: true });
      for (const m of r) clearTimeout(m);
      r.clear(), a = null, o(S, false), o(O, false);
    };
  });
  const v = (r) => {
    r.target !== r.currentTarget || !r.animationName.endsWith("wo-rewind") || (o(S, false), L = performance.now(), a == null || a());
  };
  var q = Me(), b = we(q);
  {
    var G = (r) => {
      var d = ya();
      let w;
      var p = x(d);
      let g;
      var u = A(x(p), 2), $ = A(x(u), 2);
      let m;
      var K = x($);
      De(K, 17, () => C, Ge, (ce, J, ee) => {
        var de = wa();
        let Z;
        se(() => Z = ue(de, "", Z, { "--m": e(J), "--i": ee })), Y(ce, de);
      }), Ce(2), f($);
      var I = A($, 4), Q = x(I), me = A(x(Q), 2);
      f(Q), f(I), f(u), f(p), f(d), se(() => {
        w = le(d, 1, "weao svelte-18ru9pl", null, w, { still: e(n), loaded: e(M), play: e(S) }), g = le(p, 1, "wo-dim svelte-18ru9pl", null, g, { typing: e(O) }), m = ue($, "", m, { "--wo-pills": _ });
      }), Se("animationend", Q, v), Se("load", me, () => o(M, true)), nt(me), Y(r, d);
    };
    ie(b, (r) => {
      e(k) && r(G);
    });
  }
  Y(D, q), pe(), U();
}
var ka = te('<canvas class="fluid svelte-1kbgcwu"></canvas>');
function ft(D, l) {
  ve(l, true);
  let y = Re(l, "still", 3, false), R = Re(l, "opacity", 3, 0.48), P = Re(l, "speed", 3, 1), U = Re(l, "scale", 3, 1), s = Re(l, "kind", 3, "marble");
  const i = 12, T = { marble: 0.45, silk: 0.5, nebula: 0.5, lava: 0.55, caustics: 0.5, borealis: 0.5 }, E = 33, c = `
        attribute vec2 a_pos;
        void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
    `, h = `
        precision highp float;
        uniform vec2 u_res;
        uniform float u_time;
        uniform float u_scale;
        uniform vec2 u_shift;
        uniform vec3 u_colors[${i}];
        uniform float u_stops[${i}];
        uniform int u_count;

        float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float noise(vec2 p) {
            vec2 i = floor(p);
            vec2 f = fract(p);
            vec2 u = f * f * (3.0 - 2.0 * f);
            return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
                       mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
        }
        float fbm(vec2 p) {
            float v = 0.0;
            float a = 0.5;
            for (int i = 0; i < 4; i++) {
                v += a * noise(p);
                p = mat2(1.6, 1.2, -1.2, 1.6) * p + vec2(3.1, 1.7);
                a *= 0.5;
            }
            return v;
        }
        vec3 ramp(float v) {
            vec3 c = u_colors[0];
            for (int i = 1; i < ${i}; i++) {
                if (i >= u_count) break;
                c = mix(c, u_colors[i], smoothstep(u_stops[i - 1], u_stops[i], v));
            }
            return c;
        }
    `, F = { marble: `
            void main() {
                vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / u_res.y * 1.3 / u_scale + u_shift;
                float t = u_time * 0.035;
                vec2 q = vec2(fbm(uv + vec2(0.3 * t, t)), fbm(uv + vec2(5.2, 1.3 - t)));
                vec2 r = vec2(fbm(uv + 3.0 * q + vec2(1.7 + 0.7 * t, 9.2)), fbm(uv + 3.0 * q + vec2(8.3 - 0.5 * t, 2.8)));
                float f = fbm(uv + 3.0 * r);
                gl_FragColor = vec4(ramp((f - 0.5) * 2.2 + 0.5 + 0.25 * (r.x - 0.5)), 1.0);
            }
        `, silk: `
            // Folds run along one direction, and a slow sideways bend makes them sway like hanging cloth.
            float silk_h(vec2 p, float t) {
                float bend = 2.2 * sin(p.y * 1.8 + t * 0.5) + 1.1 * sin(p.y * 3.1 - t * 0.37 + 1.7) + 0.6 * sin(p.x * 1.3 + t * 0.2);
                return sin(p.x * 7.0 + bend + t * 0.6) * 0.6
                     + sin(p.x * 11.0 + bend * 1.3 - t * 0.4 + 0.8) * 0.25
                     + sin(p.x * 17.0 + bend * 0.7 + t * 0.9) * 0.08;
            }
            void main() {
                vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / u_res.y / u_scale + u_shift * 0.6;
                float t = u_time * 0.22;
                vec2 p = mat2(0.87, 0.5, -0.5, 0.87) * uv;
                float e = 0.002;
                float h = silk_h(p, t);
                vec2 g = vec2(silk_h(p + vec2(e, 0.0), t) - h, silk_h(p + vec2(0.0, e), t) - h) / e;
                vec3 n = normalize(vec3(-g * 0.12, 1.0));
                vec3 l = normalize(vec3(-0.45, 0.55, 0.7));
                float diff = max(dot(n, l), 0.0);
                float spec = pow(max(dot(n, normalize(l + vec3(0.0, 0.0, 1.0))), 0.0), 40.0);
                // Soft shading across each fold and a narrow sheen along its crest, like satin.
                float v = clamp(0.04 + 0.6 * diff * diff + 0.55 * spec, 0.0, 1.0);
                gl_FragColor = vec4(ramp(v), 1.0);
            }
        `, nebula: `
            void main() {
                vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / u_res.y * 1.1 / u_scale + u_shift * 0.5;
                float t = u_time * 0.02;
                vec2 q = vec2(fbm(uv * 1.3 + vec2(t, -t * 0.6)), fbm(uv * 1.3 + vec2(-t * 0.8, t) + 7.3));
                float d = fbm(uv * 1.6 + 2.2 * q + vec2(t * 0.5, 0.0));
                float mask = smoothstep(0.28, 0.72, fbm(uv * 0.55 + vec2(-t * 0.3, t * 0.2) + 3.1));
                float wisps = fbm(uv * 4.0 + 3.0 * q - t);
                float v = clamp((d - 0.22) * mask * 1.9 + 0.2 * wisps * mask - 0.04, 0.0, 1.0);
                gl_FragColor = vec4(ramp(v), 1.0);
            }
        `, lava: `
            void main() {
                vec2 p = (gl_FragCoord.xy - 0.5 * u_res) / u_res.y;
                float aspect = u_res.x / u_res.y;
                float t = u_time * 0.16;
                const float T = 0.25;
                float f = 0.0;
                vec2 g = vec2(0.0);
                for (int i = 0; i < 8; i++) {
                    float fi = float(i);
                    vec2 c = vec2(
                        (fract(fi * 0.618 + 0.11) - 0.5) * aspect * 0.85 + 0.06 * sin(t * (0.45 + 0.06 * fi) + fi * 1.7),
                        0.42 * sin(t * (0.32 + 0.05 * fi) + fi * 2.39)
                    );
                    float r = (0.06 + 0.05 * fract(fi * 0.37 + 0.2) + 0.01 * sin(t * 1.3 + fi)) * u_scale;
                    float R2 = r * r * 2.72; // influence reaches 1.65 r, so the surface sits at r
                    vec2 d = p - c;
                    float k = max(0.0, 1.0 - dot(d, d) / R2);
                    f += k * k * k;
                    g += -6.0 * k * k * d / R2;
                }
                float inside = smoothstep(T - 0.03, T + 0.03, f);
                float depth = clamp((f - T) / (1.0 - T), 0.0, 1.0);
                vec3 n = normalize(vec3(-g * 0.06, 1.0));
                float light = max(dot(n, normalize(vec3(-0.35, 0.55, 0.75))), 0.0);
                float v_blob = clamp(0.5 + 0.38 * sqrt(depth) + 0.22 * (light - 0.7), 0.42, 1.0);
                float v_bg = 0.03 + 0.2 * smoothstep(0.5, -0.5, p.y);
                float glow = smoothstep(0.0, T, f) * (1.0 - inside);
                vec3 col = ramp(mix(v_bg + 0.3 * glow, v_blob, inside));
                col += vec3(1.0) * pow(light, 30.0) * inside * 0.28;
                gl_FragColor = vec4(col, 1.0);
            }
        `, caustics: `
            void main() {
                vec2 uv = (gl_FragCoord.xy - 0.5 * u_res) / u_res.y / u_scale + u_shift * 0.4;
                float t = u_time * 0.35 + 23.0;
                vec2 p = uv * 5.0 - 250.0;
                vec2 i = p;
                float c = 1.0;
                float inten = 0.005;
                for (int n = 0; n < 5; n++) {
                    float tn = t * (1.0 - (3.5 / float(n + 1)));
                    i = p + vec2(cos(tn - i.x) + sin(tn + i.y), sin(tn - i.y) + cos(tn + i.x));
                    c += 1.0 / length(vec2(p.x / (sin(i.x + tn) / inten), p.y / (cos(i.y + tn) / inten)));
                }
                c /= 5.0;
                c = 1.17 - pow(c, 1.4);
                float caustic = clamp(pow(abs(c), 8.0), 0.0, 1.0);
                float depth = gl_FragCoord.y / u_res.y;
                float v = 0.1 + 0.3 * depth + 0.6 * caustic * (0.55 + 0.45 * depth);
                gl_FragColor = vec4(ramp(clamp(v, 0.0, 1.0)), 1.0);
            }
        `, borealis: `
            void main() {
                vec2 uv = gl_FragCoord.xy / u_res.y / u_scale + vec2(u_shift.x * 0.3, 0.0);
                float aspect = u_res.x / u_res.y;
                float t = u_time * 0.1;
                float glow = 0.0;
                for (int k = 0; k < 2; k++) {
                    float fk = float(k);
                    float x = uv.x * (0.9 + 0.4 * fk) + fk * 3.7;
                    float edge = 0.28 + 0.24 * fk + 0.16 * (uv.x / aspect - 0.5) * (fk * 2.0 - 1.0)
                               + (fbm(vec2(x * 1.1 + t * (0.7 + 0.25 * fk), fk * 5.3 + t * 0.4)) - 0.5) * 0.32;
                    float dy = uv.y - edge;
                    // Fine vertical rays that drift sideways, strongest where two noises line up.
                    float streak = noise(vec2(x * 34.0 + t * 3.0, fk * 3.1)) * noise(vec2(x * 13.0 - t * 1.5, fk + 7.0));
                    float rays = 0.15 + 1.7 * streak * streak;
                    float lit = 0.45 + 0.55 * smoothstep(0.3, 0.65, fbm(vec2(x * 0.7 - t * 0.5, fk * 9.1)));
                    float up = max(dy, 0.0);
                    float core = exp(-up * 14.0) * (0.8 + 0.2 * rays);
                    float curtain = 0.5 * exp(-up * 2.6) * rays;
                    glow += (core + curtain) * exp(min(dy, 0.0) * 22.0) * lit * (fk < 0.5 ? 0.95 : 0.6);
                }
                float v = clamp(0.03 + 0.06 * (1.0 - uv.y) + glow, 0.0, 1.0);
                gl_FragColor = vec4(ramp(v), 1.0);
            }
        ` };
  let N = H(null), X = H(false), B = H(null);
  const V = oe(() => `linear-gradient(135deg, ${l.colors[0]}, ${l.colors[Math.floor(l.colors.length / 2)]} 50%, ${l.colors[0]})`);
  function z(a, t, n) {
    const v = a.createShader(t);
    return v ? (a.shaderSource(v, n), a.compileShader(v), a.getShaderParameter(v, a.COMPILE_STATUS) ? v : (console.error("[effect] shader:", a.getShaderInfoLog(v)), a.deleteShader(v), null)) : null;
  }
  function C(a) {
    const t = parseInt(a.replace("#", ""), 16);
    return [(t >> 16 & 255) / 255, (t >> 8 & 255) / 255, (t & 255) / 255];
  }
  const _ = oe(s), k = () => y() || Te(), M = () => P(), S = () => U();
  re(() => {
    const a = e(N), t = e(_);
    if (!a) return;
    const n = a.getContext("webgl", { alpha: false, antialias: false, depth: false, powerPreference: "low-power" }), v = n && z(n, n.VERTEX_SHADER, c), q = n && z(n, n.FRAGMENT_SHADER, h + F[t]), b = n && v && q ? n.createProgram() : null;
    if (n && b && v && q && (n.attachShader(b, v), n.attachShader(b, q), n.linkProgram(b)), !n || !b || !n.getProgramParameter(b, n.LINK_STATUS)) {
      o(X, true);
      return;
    }
    o(X, false), n.useProgram(b);
    const G = n.createBuffer();
    n.bindBuffer(n.ARRAY_BUFFER, G), n.bufferData(n.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), n.STATIC_DRAW);
    const W = n.getAttribLocation(b, "a_pos");
    n.enableVertexAttribArray(W), n.vertexAttribPointer(W, 2, n.FLOAT, false, 0, 0);
    const r = n.getUniformLocation(b, "u_colors"), d = n.getUniformLocation(b, "u_stops"), w = n.getUniformLocation(b, "u_count"), p = n.getUniformLocation(b, "u_res"), g = n.getUniformLocation(b, "u_time"), u = n.getUniformLocation(b, "u_scale"), $ = n.getUniformLocation(b, "u_shift"), m = { x: 0, y: 0, tx: 0, ty: 0 }, K = (Z) => {
      m.tx = (Z.clientX / window.innerWidth - 0.5) * 0.18, m.ty = (0.5 - Z.clientY / window.innerHeight) * 0.18;
    };
    let I = 40;
    const Q = () => {
      n.viewport(0, 0, a.width, a.height), n.uniform2f(p, a.width, a.height), n.uniform1f(g, I), n.uniform1f(u, S()), n.uniform2f($, m.x, m.y), n.drawArrays(n.TRIANGLES, 0, 3);
    }, me = () => {
      a.width = Math.max(1, Math.round(a.clientWidth * T[t])), a.height = Math.max(1, Math.round(a.clientHeight * T[t]));
    };
    o(B, (Z, fe) => {
      const xe = Math.min(Z.length, fe.length, i), he = new Float32Array(i * 3), Le = new Float32Array(i);
      for (let $e = 0; $e < xe; $e++) he.set(C(Z[$e]), $e * 3), Le[$e] = fe[$e];
      n.uniform3fv(r, he), n.uniform1fv(d, Le), n.uniform1i(w, xe), Q();
    }), me();
    const ce = new ResizeObserver(() => {
      me(), Q();
    });
    ce.observe(a);
    let J = 0, ee = 0;
    const de = (Z) => {
      if (!k() && Z - ee >= E) {
        const fe = Math.min(0.1, (Z - ee) / 1e3);
        ee = Z, I += fe * M(), m.x += (m.tx - m.x) * (1 - Math.exp(-fe * 1.5)), m.y += (m.ty - m.y) * (1 - Math.exp(-fe * 1.5)), Q();
      } else k() && (ee = Z);
      J = requestAnimationFrame(de);
    };
    return window.addEventListener("pointermove", K, { passive: true }), J = requestAnimationFrame(de), () => {
      var Z;
      o(B, null), window.removeEventListener("pointermove", K), cancelAnimationFrame(J), ce.disconnect(), (Z = n.getExtension("WEBGL_lose_context")) == null || Z.loseContext();
    };
  }), re(() => {
    var a;
    (a = e(B)) == null || a(l.colors, l.stops);
  });
  var O = Me(), L = we(O);
  mt(L, () => e(_), (a) => {
    var t = ka();
    ke(t, (n) => o(N, n), () => e(N)), se(() => ue(t, `opacity:${R() ?? ""};${e(X) ? `background:${e(V)};` : ""}`)), Y(a, t);
  }), Y(D, O), pe();
}
var Ma = te('<div><!> <div class="vaehz-mark svelte-1yhdtos"><img class="vaehz-glow svelte-1yhdtos" src="/themes/vaehz-wordmark.png" alt="" draggable="false"/> <span class="vaehz-word svelte-1yhdtos"></span></div></div>');
function za(D, l) {
  var X;
  ve(l, true);
  const y = () => ne(Fe, "$theme_store", P), R = () => ne(ze, "$settings_store", P), [P, U] = ge(), s = Rt.vaehz, i = oe(() => y().ambient === "vaehz");
  let T = H(false);
  re(() => {
    e(i) || o(T, false);
  });
  const E = typeof window < "u" && !!((X = window.matchMedia) != null && X.call(window, "(prefers-reduced-motion: reduce)").matches), c = oe(() => {
    var B;
    return E || ((B = R()) == null ? void 0 : B["motion.preset"]) === "none";
  });
  var h = Me(), F = we(h);
  {
    var N = (B) => {
      var V = Ma();
      let z;
      var C = x(V);
      ft(C, { get colors() {
        return s.colors;
      }, get stops() {
        return s.stops;
      }, get opacity() {
        return s.opacity;
      }, get still() {
        return e(c);
      } });
      var _ = A(C, 2), k = x(_);
      Ce(2), f(_), f(V), se(() => z = le(V, 1, "vaehz svelte-1yhdtos", null, z, { still: e(c), loaded: e(T) })), Se("load", k, () => o(T, true)), nt(k), Y(B, V);
    };
    ie(F, (B) => {
      e(i) && B(N);
    });
  }
  Y(D, h), pe(), U();
}
var $a = te('<div><div class="sm-scene svelte-1wm4pz8"><span class="sm-light pink-light svelte-1wm4pz8"></span> <span class="sm-light green-light svelte-1wm4pz8"></span> <span class="sm-wall svelte-1wm4pz8"></span> <span class="sm-haze haze-a svelte-1wm4pz8"></span> <span class="sm-haze haze-b svelte-1wm4pz8"></span> <span class="sm-vignette svelte-1wm4pz8"></span></div> <div class="sm-sign svelte-1wm4pz8" aria-hidden="true"><span class="layer outline svelte-1wm4pz8"></span> <span class="layer pink unlit svelte-1wm4pz8"></span> <span class="layer pink-core unlit-core svelte-1wm4pz8"></span> <span class="lit meme-lit svelte-1wm4pz8"><span class="glow pink-glow svelte-1wm4pz8"><span class="layer pink svelte-1wm4pz8"></span></span> <span class="layer pink rim svelte-1wm4pz8"></span> <span class="layer pink-core core svelte-1wm4pz8"></span></span> <span class="layer green unlit svelte-1wm4pz8"></span> <span class="layer green-core unlit-core svelte-1wm4pz8"></span> <span class="lit sir-lit svelte-1wm4pz8"><span class="glow green-glow svelte-1wm4pz8"><span class="layer green svelte-1wm4pz8"></span></span> <span class="layer green rim svelte-1wm4pz8"></span> <span class="layer green-core core svelte-1wm4pz8"></span></span></div></div>');
function Ea(D, l) {
  var X;
  ve(l, true);
  const y = () => ne(Fe, "$theme_store", P), R = () => ne(ze, "$settings_store", P), [P, U] = ge(), s = ["outline", "pink", "pink-core", "green", "green-core"].map((B) => `/themes/sirmeme-${B}.png`);
  s.push("/themes/sirmeme-bricks.webp");
  const i = oe(() => y().ambient === "sirmeme");
  let T = H(false);
  re(() => {
    if (!e(i)) return;
    let B = false;
    const V = (z) => new Promise((C) => {
      const _ = new Image();
      _.onload = _.onerror = () => C(), _.src = z;
    });
    return Promise.all(s.map(V)).then(() => {
      B || o(T, true);
    }), () => {
      B = true, o(T, false);
    };
  });
  const E = typeof window < "u" && !!((X = window.matchMedia) != null && X.call(window, "(prefers-reduced-motion: reduce)").matches), c = oe(() => {
    var B;
    return E || ((B = R()) == null ? void 0 : B["motion.preset"]) === "none";
  });
  var h = Me(), F = we(h);
  {
    var N = (B) => {
      var V = $a();
      let z;
      se(() => z = le(V, 1, "sirmeme svelte-1wm4pz8", null, z, { still: e(c), loaded: e(T) })), Y(B, V);
    };
    ie(F, (B) => {
      e(i) && B(N);
    });
  }
  Y(D, h), pe(), U();
}
var Sa = te("<span></span>"), Fa = te('<div class="claude svelte-1q22uwo" aria-hidden="true"><span class="grid svelte-1q22uwo"></span> <!> <span class="glow svelte-1q22uwo"></span> <img class="mascot svelte-1q22uwo" alt="" draggable="false"/> <span class="scanlines svelte-1q22uwo"></span></div>');
function Aa(D, l) {
  var C;
  ve(l, true);
  const y = () => ne(Fe, "$theme_store", U), R = () => ne(ze, "$settings_store", U), P = () => ne(rt, "$backdrop_paused", U), [U, s] = ge(), i = 128, T = Array.from({ length: 38 }, () => ({ left: Math.random() * 100, top: Math.random() * 100, size: 3 + Math.floor(Math.random() * 3) * 2, cream: Math.random() < 0.35, speed: 2.4 + Math.random() * 4, delay: -Math.random() * 6 })), E = oe(() => y().ambient === "claude");
  let c = H(null), h = H(3), F = H(We({ x: 0, y: 0 }));
  const N = typeof window < "u" && !!((C = window.matchMedia) != null && C.call(window, "(prefers-reduced-motion: reduce)").matches), X = oe(() => {
    var _;
    return N || ((_ = R()) == null ? void 0 : _["motion.preset"]) === "none";
  });
  re(() => {
    if (!e(E)) return;
    const _ = e(c);
    if (!_) return;
    const k = () => {
      const S = _.clientWidth, O = _.clientHeight;
      o(h, Math.max(2, Math.min(5, Math.floor(Math.min(S, O) * 0.55 / i))), true), o(F, { x: Math.round((S - i * e(h)) / 2), y: Math.round((O - i * e(h)) / 2) }, true);
    };
    k();
    const M = new ResizeObserver(k);
    return M.observe(_), () => M.disconnect();
  });
  var B = Me(), V = we(B);
  {
    var z = (_) => {
      var k = Fa(), M = A(x(k), 2);
      De(M, 17, () => T, Ge, (O, L) => {
        var a = Sa();
        let t;
        se(() => {
          t = le(a, 1, "star svelte-1q22uwo", null, t, { still: e(X), cream: e(L).cream }), ue(a, `left:${e(L).left ?? ""}%;top:${e(L).top ?? ""}%;width:${e(L).size ?? ""}px;height:${e(L).size ?? ""}px;--speed:${e(L).speed ?? ""}s;--delay:${e(L).delay ?? ""}s;`);
        }), Y(O, a);
      });
      var S = A(M, 4);
      Ce(2), f(k), ke(k, (O) => o(c, O), () => e(c)), se(() => {
        j(S, "src", e(X) || P() ? "/themes/claude-code-still.png" : "/themes/claude-code.gif"), ue(S, `left:${e(F).x ?? ""}px;top:${e(F).y ?? ""}px;width:${i * e(h)}px;height:${i * e(h)}px;`);
      }), Y(_, k);
    };
    ie(V, (_) => {
      e(E) && _(z);
    });
  }
  Y(D, B), pe(), s();
}
var Ta = te("<span> </span>"), La = te('<div class="status svelte-p1e46d"> <span class="dots svelte-p1e46d"><i class="svelte-p1e46d"></i><i class="svelte-p1e46d"></i><i class="svelte-p1e46d"></i></span></div>'), Ra = te('<div aria-hidden="true"><div class="tokens svelte-p1e46d"></div> <div class="stage svelte-p1e46d"><canvas></canvas> <div class="name svelte-p1e46d">ChatGPT</div> <!></div></div>');
function Ca(D, l) {
  var L;
  ve(l, true);
  const y = () => ne(Fe, "$theme_store", U), R = () => ne(ze, "$settings_store", U), P = () => ne(Ne, "$t", U), [U, s] = ge(), i = oe(() => y().ambient === "chatgpt"), T = typeof window < "u" && !!((L = window.matchMedia) != null && L.call(window, "(prefers-reduced-motion: reduce)").matches), E = oe(() => {
    var a;
    return T || ((a = R()) == null ? void 0 : a["motion.preset"]) === "none";
  }), c = ["Thinking", "Reading your script", "Writing Luau", "Checking for errors", "Almost done"];
  let h = H(0);
  re(() => {
    if (!e(i) || e(E)) return;
    const a = setInterval(() => o(h, (e(h) + 1) % c.length), 3400);
    return () => clearInterval(a);
  });
  const F = ["local", "function", "end", "return", "then", "if", "else", "for", "in", "do", "while", "nil", "true", "game", "workspace", "Players", "LocalPlayer", "Character", "Humanoid", "task.wait", "task.spawn", "Instance.new", "Vector3", "CFrame", "pairs", "ipairs", "print", ":GetService", ":Connect", "RunService", "TweenService", "getgenv", "loadstring", "pcall", "self", "{}", "()", "==", "..", "\u25CF"], N = Array.from({ length: 34 }, (a, t) => ({ word: F[(t * 7 + Math.floor(Math.random() * F.length)) % F.length], left: 3 + Math.random() * 94, size: 10 + Math.round(Math.random() * 5), teal: Math.random() < 0.3, duration: 16 + Math.random() * 16, delay: -Math.random() * 32, sway: (Math.random() - 0.5) * 60, peak: 0.08 + Math.random() * 0.12 }));
  let X = H(null), B = H(false);
  const V = `
        attribute vec2 a_pos;
        void main() { gl_Position = vec4(a_pos, 0.0, 1.0); }
    `, z = 1.45, C = `
        precision highp float;
        uniform float u_size;   // canvas size in pixels (square)
        uniform float u_time;   // cloud flow, speeds up while the orb is talking
        uniform float u_pulse;  // 0..1, how loudly it's "talking" right now

        float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
        float noise(vec2 p) {
            vec2 i = floor(p);
            vec2 f = fract(p);
            vec2 u = f * f * (3.0 - 2.0 * f);
            return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
                       mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
        }
        float fbm(vec2 p) {
            float v = 0.0;
            float a = 0.5;
            for (int i = 0; i < 5; i++) {
                v += a * noise(p);
                p = mat2(1.6, 1.2, -1.2, 1.6) * p + vec2(3.1, 1.7);
                a *= 0.5;
            }
            return v;
        }

        void main() {
            vec2 p = (gl_FragCoord.xy / u_size * 2.0 - 1.0) * ${z.toFixed(2)};
            float radius = 1.0 + 0.045 * u_pulse;
            float r = length(p) / radius;
            float px = 2.0 * ${z.toFixed(2)} / u_size / radius;

            // Soft blue halo outside the sphere, brighter while talking.
            float halo = exp(-max(r - 1.0, 0.0) * 6.0) * (0.16 + 0.24 * u_pulse);
            vec3 halo_col = vec3(0.5, 0.74, 1.0);

            if (r > 1.0 + px) {
                gl_FragColor = vec4(halo_col * halo, halo);
                return;
            }

            // Treat the disc as a sphere: bulge the cloud coordinates towards the rim.
            vec2 s = p / radius;
            float z = sqrt(max(1.0 - dot(s, s), 0.0));
            vec2 q = s / (0.45 + 0.55 * z);

            float t = u_time;
            // Big, soft clouds that rise from the bottom and curl as they go.
            vec2 warp = vec2(fbm(q * 0.9 + vec2(0.0, -t * 0.18)), fbm(q * 0.9 + vec2(5.2, 1.3 - t * 0.14)));
            float clouds = fbm(q * 1.05 + 1.4 * warp + vec2(t * 0.05, -t * 0.2));
            float wisps = fbm(q * 2.2 - warp + vec2(-t * 0.12, -t * 0.1));

            // Pastel sky: vivid blue up top, paling to almost white at the bottom.
            vec3 top = vec3(0.16, 0.47, 0.96);
            vec3 mid = vec3(0.45, 0.72, 1.0);
            vec3 low = vec3(0.86, 0.94, 1.0);
            float h = s.y + 0.3 * (warp.y - 0.5);
            vec3 col = mix(low, mid, smoothstep(-0.95, 0.05, h));
            col = mix(col, top, smoothstep(0.0, 0.95, h));

            // White clouds, thickest low down and thinning out towards the top.
            float bank = smoothstep(0.75, -0.6, s.y);
            float cloud = smoothstep(0.38, 0.72, clouds + 0.18 * (wisps - 0.5) + 0.32 * bank - 0.12 + 0.1 * u_pulse);
            col = mix(col, vec3(0.98, 0.99, 1.0), cloud * 0.9);

            // Lighting: a soft glassy rim and a gentle glow from inside, no dark edge.
            col += vec3(0.8, 0.9, 1.0) * pow(1.0 - z, 2.4) * 0.35;
            col += vec3(1.0) * exp(-dot(s - vec2(-0.28, 0.5), s - vec2(-0.28, 0.5)) * 6.0) * 0.12;
            col = mix(col, vec3(1.0), 0.06 + 0.1 * u_pulse);

            float edge = smoothstep(1.0 + px, 1.0 - px, r);
            float a = max(edge, halo);
            gl_FragColor = vec4(mix(halo_col * halo, col, edge), a);
        }
    `;
  function _(a, t, n) {
    const v = a.createShader(t);
    return v ? (a.shaderSource(v, n), a.compileShader(v), a.getShaderParameter(v, a.COMPILE_STATUS) ? v : (console.error("[chatgpt] shader:", a.getShaderInfoLog(v)), a.deleteShader(v), null)) : null;
  }
  const k = () => e(E) || Te();
  re(() => {
    const a = e(X);
    if (!a) return;
    const t = a.getContext("webgl", { alpha: true, premultipliedAlpha: true, antialias: false, depth: false, powerPreference: "low-power" }), n = t && _(t, t.VERTEX_SHADER, V), v = t && _(t, t.FRAGMENT_SHADER, C), q = t && n && v ? t.createProgram() : null;
    if (t && q && n && v && (t.attachShader(q, n), t.attachShader(q, v), t.linkProgram(q)), !t || !q || !t.getProgramParameter(q, t.LINK_STATUS)) {
      o(B, true);
      return;
    }
    o(B, false), t.useProgram(q);
    const b = t.createBuffer();
    t.bindBuffer(t.ARRAY_BUFFER, b), t.bufferData(t.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), t.STATIC_DRAW);
    const G = t.getAttribLocation(q, "a_pos");
    t.enableVertexAttribArray(G), t.vertexAttribPointer(G, 2, t.FLOAT, false, 0, 0);
    const W = t.getUniformLocation(q, "u_size"), r = t.getUniformLocation(q, "u_time"), d = t.getUniformLocation(q, "u_pulse");
    let w = 12, p = 0;
    const g = () => {
      t.viewport(0, 0, a.width, a.height), t.clearColor(0, 0, 0, 0), t.clear(t.COLOR_BUFFER_BIT), t.uniform1f(W, a.width), t.uniform1f(r, w), t.uniform1f(d, p), t.drawArrays(t.TRIANGLES, 0, 3);
    }, u = () => {
      const J = Math.min(window.devicePixelRatio || 1, 1.5), ee = Math.max(1, Math.round(a.clientWidth * J));
      a.width = ee, a.height = ee;
    };
    u(), g();
    const $ = new ResizeObserver(() => {
      u(), g();
    });
    $.observe(a);
    let m = 0;
    const K = (J) => {
      J.repeat || J.key.length > 1 && J.key !== "Enter" && J.key !== "Backspace" || (m = Math.min(1, m + 0.32));
    };
    window.addEventListener("keydown", K, true);
    let I = 0, Q = performance.now();
    const me = Q, ce = (J) => {
      if (!k() && J - Q >= 24) {
        const ee = Math.min(0.1, (J - Q) / 1e3);
        Q = J;
        const de = (J - me) / 1e3, Z = Math.max(0, Math.sin(de * 0.55 - 1.2)), fe = 0.55 + 0.45 * Math.sin(de * 8.3 + 2.2 * Math.sin(de * 2.9)), xe = Z * Z * fe * 0.75;
        m *= Math.exp(-ee * 2.6);
        const he = Math.max(xe, m);
        p += (he - p) * (1 - Math.exp(-ee * 14)), w += ee * (1 + 1.6 * p), g();
      } else k() && (Q = J);
      I = requestAnimationFrame(ce);
    };
    return I = requestAnimationFrame(ce), () => {
      var J;
      window.removeEventListener("keydown", K, true), cancelAnimationFrame(I), $.disconnect(), (J = t.getExtension("WEBGL_lose_context")) == null || J.loseContext();
    };
  });
  var M = Me(), S = we(M);
  {
    var O = (a) => {
      var t = Ra();
      let n;
      var v = x(t);
      De(v, 21, () => N, Ge, (r, d) => {
        var w = Ta();
        let p;
        var g = x(w, true);
        f(w), se(() => {
          p = le(w, 1, "token svelte-p1e46d", null, p, { teal: e(d).teal }), ue(w, `left:${e(d).left ?? ""}%;font-size:${e(d).size ?? ""}px;--duration:${e(d).duration ?? ""}s;--delay:${e(d).delay ?? ""}s;--sway:${e(d).sway ?? ""}px;--peak:${e(d).peak ?? ""};`), _e(g, e(d).word);
        }), Y(r, w);
      }), f(v);
      var q = A(v, 2), b = x(q);
      let G;
      ke(b, (r) => o(X, r), () => e(X));
      var W = A(b, 4);
      mt(W, () => e(h), (r) => {
        var d = La(), w = x(d, true);
        Ce(), f(d), se((p) => _e(w, p), [() => P()(c[e(h)])]), Y(r, d);
      }), f(q), f(t), se(() => {
        n = le(t, 1, "chatgpt svelte-p1e46d", null, n, { still: e(E) }), G = le(b, 1, "orb svelte-p1e46d", null, G, { fallback: e(B) });
      }), Y(a, t);
    };
    ie(S, (a) => {
      e(i) && a(O);
    });
  }
  Y(D, M), pe(), s();
}
var Pa = te('<canvas class="stars svelte-ebgdxh"></canvas>'), Ia = te("<!> <!>", 1);
function Ba(D, l) {
  var V;
  ve(l, true);
  const y = () => ne(Fe, "$theme_store", P), R = () => ne(ze, "$settings_store", P), [P, U] = ge(), s = oe(() => {
    const z = y();
    return z.ambient === "effect" ? z.effect : Ct(z.ambient);
  }), i = typeof window < "u" && !!((V = window.matchMedia) != null && V.call(window, "(prefers-reduced-motion: reduce)").matches), T = oe(() => {
    var z;
    return i || ((z = R()) == null ? void 0 : z["motion.preset"]) === "none";
  });
  let E = H(null);
  const c = () => Ke(() => e(T)) || Te(), h = () => Ke(() => {
    var z;
    return ((z = e(s)) == null ? void 0 : z.speed) ?? 1;
  }), F = () => Ke(() => {
    var z;
    return ((z = e(s)) == null ? void 0 : z.colors[e(s).colors.length - 1]) ?? "#FFFFFF";
  });
  re(() => {
    const z = e(E);
    if (!z) return;
    const C = z.getContext("2d");
    if (!C) return;
    const _ = [{ density: 1 / 5200, size: 0.6, alpha: 0.55, drift: 3, parallax: 4 }, { density: 1 / 11e3, size: 1, alpha: 0.75, drift: 7, parallax: 10 }, { density: 1 / 3e4, size: 1.6, alpha: 0.95, drift: 13, parallax: 20 }];
    let k = [], M = 0, S = 0, O = 1;
    const L = () => {
      k = [], _.forEach((p, g) => {
        const u = Math.round(M * S * p.density);
        for (let $ = 0; $ < u; $++) k.push({ x: Math.random() * M, y: Math.random() * S, layer: g, phase: Math.random() * Math.PI * 2, twinkle: 0.6 + Math.random() * 2.2, tinted: Math.random() < 0.25 });
      });
    }, a = () => {
      O = Math.min(window.devicePixelRatio || 1, 2), M = z.clientWidth, S = z.clientHeight, z.width = Math.max(1, Math.round(M * O)), z.height = Math.max(1, Math.round(S * O)), L();
    };
    let t = null, n = 3 + Math.random() * 5;
    const v = { x: 0, y: 0, tx: 0, ty: 0 }, q = (p) => {
      v.tx = p.clientX / window.innerWidth - 0.5, v.ty = p.clientY / window.innerHeight - 0.5;
    };
    let b = 0;
    const G = () => {
      C.setTransform(O, 0, 0, O, 0, 0), C.clearRect(0, 0, M, S);
      const p = F();
      for (const g of k) {
        const u = _[g.layer], $ = ((g.x - b * u.drift - v.x * u.parallax) % M + M) % M, m = ((g.y + b * u.drift * 0.35 - v.y * u.parallax) % S + S) % S, K = u.alpha * (0.6 + 0.4 * Math.sin(b * g.twinkle + g.phase));
        C.globalAlpha = Math.max(0, K), C.fillStyle = g.tinted ? p : "#FFFFFF", C.beginPath(), C.arc($, m, u.size, 0, Math.PI * 2), C.fill();
      }
      if (t) {
        const g = 1 - t.age / 0.9, u = 140, $ = Math.hypot(t.vx, t.vy), m = t.x - t.vx / $ * u, K = t.y - t.vy / $ * u, I = C.createLinearGradient(t.x, t.y, m, K);
        I.addColorStop(0, "rgba(255,255,255,0.95)"), I.addColorStop(1, "rgba(255,255,255,0)"), C.globalAlpha = Math.max(0, g), C.strokeStyle = I, C.lineWidth = 1.6, C.lineCap = "round", C.beginPath(), C.moveTo(t.x, t.y), C.lineTo(m, K), C.stroke();
      }
      C.globalAlpha = 1;
    };
    a(), G();
    const W = new ResizeObserver(() => {
      a(), G();
    });
    W.observe(z);
    let r = 0, d = performance.now();
    const w = (p) => {
      if (!c() && p - d >= 33) {
        const g = Math.min(0.1, (p - d) / 1e3) * h();
        if (d = p, b += g, v.x += (v.tx - v.x) * (1 - Math.exp(-g * 2)), v.y += (v.ty - v.y) * (1 - Math.exp(-g * 2)), n -= g, !t && n <= 0) {
          const u = Math.PI * (0.78 + Math.random() * 0.14), $ = 700 + Math.random() * 400;
          t = { x: M * (0.35 + Math.random() * 0.65), y: S * Math.random() * 0.4, vx: Math.cos(u) * $, vy: Math.sin(u) * $, age: 0 }, n = 5 + Math.random() * 7;
        }
        t && (t.age += g, t.x += t.vx * g, t.y += t.vy * g, t.age > 0.9 && (t = null)), G();
      } else c() && (d = p);
      r = requestAnimationFrame(w);
    };
    return window.addEventListener("pointermove", q, { passive: true }), r = requestAnimationFrame(w), () => {
      window.removeEventListener("pointermove", q), cancelAnimationFrame(r), W.disconnect();
    };
  });
  var N = Me(), X = we(N);
  {
    var B = (z) => {
      var C = Ia(), _ = we(C);
      ft(_, { get kind() {
        return e(s).style;
      }, get colors() {
        return e(s).colors;
      }, get stops() {
        return e(s).stops;
      }, get opacity() {
        return e(s).opacity;
      }, get speed() {
        return e(s).speed;
      }, get scale() {
        return e(s).scale;
      }, get still() {
        return e(T);
      } });
      var k = A(_, 2);
      {
        var M = (S) => {
          var O = Pa();
          ke(O, (L) => o(E, L), () => e(E)), se((L) => ue(O, `opacity:${L ?? ""}`), [() => Math.min(1, e(s).opacity + 0.25)]), Y(S, O);
        };
        ie(k, (S) => {
          (e(s).style === "nebula" || e(s).style === "borealis") && S(M);
        });
      }
      Y(z, C);
    };
    ie(X, (z) => {
      e(s) && z(B);
    });
  }
  Y(D, N), pe(), U();
}
var qa = te("<div><!></div>"), Da = te('<div class="app-window-frame fixed" style="z-index:10;"><div class="app-ambient" aria-hidden="true"><span class="app-ambient-glow g1"></span> <span class="app-ambient-glow g2"></span> <span class="app-ambient-glow g3"></span> <span class="app-ambient-glow g4"></span> <!> <!> <!> <!> <!> <!> <!> <!> <!></div> <div class="app-bg"></div> <div class="app-texture"></div> <!> <!> <!> <!> <!></div>');
function Ga(D, l) {
  ve(l, true);
  let y = H(false), R = H(false), P = H(false), U = H(true), s = H(true), i = H(false), T = H(false), E = H(false), c = H(false);
  const h = qe();
  async function F() {
    o(T, false);
  }
  window.oncontextmenu = (W) => {
    W.preventDefault();
  }, ot(() => {
    const W = setTimeout(() => o(R, true), 4e3), r = Vt(), d = async () => {
      o(E, await h.isMaximized(), true), o(c, await h.isFullscreen(), true);
    };
    d();
    const w = h.onResized(d), p = async (u) => {
      if (u.key === "F11") {
        u.preventDefault();
        const $ = qe();
        await $.setFullscreen(!await $.isFullscreen()), await d();
      }
    };
    window.addEventListener("keydown", p, true);
    const g = at.status.subscribe((u) => {
      u && o(T, !u.valid);
    });
    return (async () => {
      try {
        const u = await ze.init();
        o(s, u["appearance.startup_animation"] !== false), e(s) || o(R, true), await It.init(), Bt.configure_session(u["workbench.restore_tabs"] !== false, u["workbench.startup_action"] ?? "restore"), qt.init(u["motion.preset"] ?? "smooth", Number(u["motion.speed"] ?? 100)), await Dt.init(), await Ot.init(), await Ut.init(), await pt.init(), await Ht.init(), await Wt.init(), await Nt.init_events(), await dt.init_events(), await Ze.init_events(), await Ze.refresh(), await Gt.init(), o(T, !(await at.check()).valid);
      } finally {
        o(y, true);
      }
    })(), () => {
      clearTimeout(W), r(), window.removeEventListener("keydown", p, true), g(), w.then((u) => u()), dt.dispose(), Ze.dispose();
    };
  }), re(() => {
    e(y) && e(R) && !e(P) && (o(P, true), requestAnimationFrame(() => requestAnimationFrame(() => {
      o(i, true), Pt.set(true);
    })), setTimeout(() => o(U, false), 700));
  }), re(() => {
    document.documentElement.classList.toggle("window-maximized", e(E) || e(c)), document.documentElement.classList.toggle("window-fullscreen", e(c));
  });
  var N = Da(), X = x(N), B = A(x(X), 8);
  ma(B, {});
  var V = A(B, 2);
  ha(V, {});
  var z = A(V, 2);
  _a(z, {});
  var C = A(z, 2);
  ba(C, {});
  var _ = A(C, 2);
  za(_, {});
  var k = A(_, 2);
  Ea(k, {});
  var M = A(k, 2);
  Aa(M, {});
  var S = A(M, 2);
  Ca(S, {});
  var O = A(S, 2);
  Ba(O, {}), f(X);
  var L = A(X, 6);
  {
    var a = (W) => {
      var r = qa();
      let d;
      var w = x(r);
      Yt(w, () => l.children), f(r), se(() => d = le(r, 1, "app-enter svelte-12qhfyh", null, d, { "app-enter-visible": e(i) })), Y(W, r);
    };
    ie(L, (W) => {
      e(y) && W(a);
    });
  }
  var t = A(L, 2);
  {
    var n = (W) => {
      Jt(W, { onunlock: F });
    };
    ie(t, (W) => {
      e(y) && e(T) && W(n);
    });
  }
  var v = A(t, 2);
  {
    var q = (W) => {
      jt(W, { get leaving() {
        return e(P);
      }, get enabled() {
        return e(s);
      }, oncomplete: () => o(R, true) });
    };
    ie(v, (W) => {
      e(U) && W(q);
    });
  }
  var b = A(v, 2);
  va(b, {});
  var G = A(b, 2);
  ta(G, {}), f(N), Y(D, N), pe();
}
export {
  Ga as component,
  Na as universal
};
