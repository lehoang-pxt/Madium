import { d as Jr, b as g, a as c, e as $a, s, f as p, c as ca, t as na, r as Li } from "../chunks/BlsyRP_1.js";
import { aM as Fl, aN as Ol, aO as Dl, p as Pr, l, aL as pn, y as M, Z as Yr, f as St, c as r, m as e, s as a, r as t, t as v, a as Tr, z as S, v as xa, w as Ba, A as Ja, C as dn, a5 as Hn, Q as Mi, aP as oo, am as ga, aQ as Ul, aK as Ln, aR as Es, aS as Bl, S as Pi, aT as Ms, x as so, aU as Wl, u as Yl } from "../chunks/DG9JgD_c.js";
import { i as h, b as Na, p as Pa, a as Rr, s as _t } from "../chunks/B3k8X7vQ.js";
import { J as ft, I as E, _ as Ri, b as Me, i as wa, m as nn, r as la, h as ma, $ as Hl, a0 as Vl, a1 as Ps, a2 as Ts, a3 as Ls, a4 as Rs, a5 as ql, w as Jt, y as Gl, z as Kl, f as Hr, H as Bn, d as Z, u as Xr, a6 as xo, N as ua, s as hr, a7 as Xl, a8 as No, B as hn, p as Wa, n as Rn, a9 as Jl, aa as Ql, O as Ia, x as Wt, ab as Zl, ac as mo, ad as ai, ae as Is, af as Ns, ag as js, ah as Ua, ai as Fs, aj as fo, ak as Os, v as _o, P as gn, al as rn, k as An, am as an, an as jo, ao as ec, ap as Fo, aq as tc, ar as rc, as as Oo, at as ac, q as yr, au as Pn, av as nc, aw as Do, ax as Vi, ay as Uo, az as Bo, aA as ic, aB as Ka, E as Wo, aC as oc, aD as sc, S as vr, aE as lc, aF as Yo, F as cc, K as si, aG as Ho, Q as xi, aH as ea, aI as bn, Y as Wr, j as go, aJ as Ds, aK as Us, aL as lo, aM as Bs, aN as cn, D as Ii, aO as Ws, aP as Er, aQ as aa, aR as dc, aS as yn, aT as uc, aU as Ys, aV as pc, aW as qi, V as mi, X as sr, aX as vc, aY as Yn, W as ni, o as Tn, T as Hs, L as Vs, aZ as fi, a_ as xc, a$ as mc, b0 as fc, b1 as _c, b2 as gc, b3 as qs, b4 as bc, g as hc, C as yc, b5 as Vo, b6 as wc, b7 as kc, b8 as Jn, b9 as Gi, ba as qo } from "../chunks/Dluq-_Qw.js";
const $c = [];
function zc(n, i = false, o = false) {
  return Si(n, /* @__PURE__ */ new Map(), "", $c, null, o);
}
function Si(n, i, o, x, d = null, u = false) {
  if (typeof n == "object" && n !== null) {
    var y = i.get(n);
    if (y !== void 0) return y;
    if (n instanceof Map) return new Map(n);
    if (n instanceof Set) return new Set(n);
    if (Fl(n)) {
      var f = Array(n.length);
      i.set(n, f), d !== null && i.set(d, f);
      for (var $ = 0; $ < n.length; $ += 1) {
        var m = n[$];
        $ in n && (f[$] = Si(m, i, o, x, null, u));
      }
      return f;
    }
    if (Ol(n) === Dl) {
      f = {}, i.set(n, f), d !== null && i.set(d, f);
      for (var C of Object.keys(n)) f[C] = Si(n[C], i, o, x, null, u);
      return f;
    }
    if (n instanceof Date) return structuredClone(n);
    if (typeof n.toJSON == "function" && !u) return Si(n.toJSON(), i, o, x, n);
  }
  if (n instanceof EventTarget) return n;
  try {
    return structuredClone(n);
  } catch {
    return n;
  }
}
var Sc = p('<input class="min-w-0 flex-1 rounded bg-bg-base px-1.5 text-[12px] text-text-primary outline-none ring-1 ring-inset ring-text-primary/25"/>'), Cc = p('<span class="flex-1 truncate"> </span>'), Ac = p("<div><!> <!></div> <!>", 1);
function Ec(n, i) {
  Pr(i, true);
  let o = M(null);
  const x = ft.subscribe((z) => {
    const b = z.files.find((P) => P.id === z.active);
    l(o, b != null && b.path ? b.path.replace(/\\/g, "/").toLowerCase() : null, true);
  });
  pn(() => x());
  const d = S(() => e(o) === `${i.dir}/${i.entry.name ?? ""}`.replace(/\\/g, "/").toLowerCase());
  let u = M(false), y = false, f = M(null), $ = M(""), m = M(false), C = M(0), A = M(0), N = M(Yr([]));
  function X() {
    l($, i.entry.name ?? "", true), l(u, true), setTimeout(() => {
      var b, P;
      (b = e(f)) == null || b.focus();
      const z = e($).lastIndexOf(".");
      (P = e(f)) == null || P.setSelectionRange(0, z > 0 ? z : e($).length);
    }, 0);
  }
  const Y = (z) => {
    z.stopPropagation(), X();
  }, D = async () => {
    var P;
    if (y) return;
    const z = e($).trim();
    if (!z || z === i.entry.name) {
      l(u, false);
      return;
    }
    if (z === "." || z === ".." || /[\\/]/.test(z)) {
      console.error("[scripts] rename failed: invalid file name");
      return;
    }
    const b = `${i.dir}/${i.entry.name ?? ""}`;
    y = true;
    try {
      await ft.rename_path(b, `${i.dir}/${z}`), l(u, false), (P = i.onrenamed) == null || P.call(i);
    } catch (ae) {
      console.error(`[scripts] rename failed: ${ae}`), l(u, true), setTimeout(() => {
        var se;
        return (se = e(f)) == null ? void 0 : se.focus();
      }, 0);
    } finally {
      y = false;
    }
  };
  async function F() {
    var z;
    try {
      await ft.delete_path(`${i.dir}/${i.entry.name ?? ""}`), (z = i.onrenamed) == null || z.call(i);
    } catch (b) {
      console.error(`[scripts] delete failed: ${b}`);
    }
  }
  async function K() {
    try {
      const z = await Hl(i.dir, i.entry.name ?? "");
      try {
        await Vl(z);
      } catch {
        await Ps(i.dir);
      }
    } catch (z) {
      console.error(`[scripts] open path failed: ${z}`);
    }
  }
  function be(z) {
    z.preventDefault(), z.stopPropagation(), l(C, Math.min(z.clientX, window.innerWidth - 210), true), l(A, Math.min(z.clientY, window.innerHeight - 200), true), l(N, [{ label: "Open", icon: "folder-open", action: () => ft.open_app_file(`${i.logicalDir}/${i.entry.name}`) }, { label: "Open path", icon: "dock", action: () => K() }, { label: "Rename\u2026", icon: "pencil", action: () => X() }, { separator: true }, { label: "Delete", icon: "trash", danger: true, action: () => F() }], true), l(m, true);
  }
  const ue = (z) => {
    z.key === "Enter" && (z.preventDefault(), D()), z.key === "Escape" && l(u, false);
  };
  var U = Ac(), Ae = St(U), Ie = r(Ae);
  {
    let z = S(() => e(d) ? "opacity-100" : "opacity-55");
    E(Ie, { name: "lua", size: 12, get class() {
      return `shrink-0 mono-icon ${e(z) ?? ""}`;
    } });
  }
  var pe = a(Ie, 2);
  {
    var R = (z) => {
      var b = Sc();
      la(b), Na(b, (P) => l(f, P), () => e(f)), g("keydown", b, ue), $a("blur", b, D), g("click", b, (P) => P.stopPropagation()), ma(b, () => e($), (P) => l($, P)), c(z, b);
    }, j = (z) => {
      var b = Cc(), P = r(b, true);
      t(b), v(() => s(P, i.entry.name)), g("dblclick", b, Y), c(z, b);
    };
    h(pe, (z) => {
      e(u) ? z(R) : z(j, -1);
    });
  }
  t(Ae);
  var w = a(Ae, 2);
  Ri(w, { get open() {
    return e(m);
  }, get x() {
    return e(C);
  }, get y() {
    return e(A);
  }, get items() {
    return e(N);
  }, onclose: () => l(m, false) }), v(() => Me(Ae, 1, `mx-1.5 flex h-[30px] items-center gap-1.5 rounded-[8px] pl-4 pr-2 text-[12px] font-medium cursor-pointer transition-colors
        ${e(d) ? "bg-bg-active/70 text-text-primary" : "text-text-secondary hover:bg-bg-active/40 hover:text-text-primary"}`)), g("click", Ae, () => {
    e(u) || ft.open_app_file(`${i.logicalDir}/${i.entry.name}`);
  }), g("contextmenu", Ae, be), wa(1, Ae, () => nn, () => ({ x: -100 })), wa(2, Ae, () => nn, () => ({ x: -100 })), c(n, U), Tr();
}
Jr(["click", "contextmenu", "keydown", "dblclick"]);
var Mc = p('<div style="overflow: hidden;"><!></div>'), Pc = p('<div class="px-2 py-4 text-center text-xs text-text-muted"> </div>'), Tc = p('<div class="flex flex-col"><!> <!></div>');
function Lc(n, i) {
  Pr(i, true);
  const o = () => _t(Hr, "$t", x), [x, d] = Rr();
  let u = Pa(i, "filter", 3, ""), y = Pa(i, "refresh", 3, 0), f = M(Yr([]));
  const $ = /* @__PURE__ */ new Set([".lua", ".luau", ".txt"]), m = (F) => F.isDirectory || $.has("." + (F.name ?? "").split(".").pop().toLowerCase()), C = S(() => u().trim() ? e(f).filter((F) => m(F) && (F.name ?? "").toLowerCase().includes(u().toLowerCase())) : e(f).filter(m));
  xa(() => {
    var F;
    (F = i.onresults) == null || F.call(i, e(C).length);
  }), xa(() => {
    y(), A();
  });
  const A = async (F = i.dir) => {
    try {
      await Ts(F) || await Ls(F, { recursive: true });
      const K = await Rs(F), be = new Set(K.map((U) => U.name)), ue = new Set(e(f).map((U) => U.name));
      l(f, [...e(f).filter((U) => be.has(U.name)), ...K.filter((U) => !ue.has(U.name))], true);
    } catch (K) {
      console.error(K);
    }
  };
  xa(() => {
    const F = i.dir, K = ql(F, async () => {
      await A(F);
    }, { recursive: true });
    return () => {
      K.then((be) => be()).catch(() => {
      });
    };
  }), Ba(async () => {
    await A();
  });
  var N = Tc(), X = r(N);
  Jt(X, 25, () => e(C), (F) => F.name, (F, K) => {
    var be = Mc(), ue = r(be);
    Ec(ue, { get entry() {
      return e(K);
    }, get dir() {
      return i.dir;
    }, get logicalDir() {
      return i.logicalDir;
    }, onrenamed: () => A() }), t(be), Gl(be, () => Kl, null), c(F, be);
  });
  var Y = a(X, 2);
  {
    var D = (F) => {
      var K = Pc(), be = r(K, true);
      t(K), v((ue) => s(be, ue), [() => u().trim() ? o()("No matches") : o()("No scripts yet")]), c(F, K);
    };
    h(Y, (F) => {
      e(C).length === 0 && F(D);
    });
  }
  t(N), c(n, N), Tr(), d();
}
var Rc = p('<div class="group/section mt-2 shrink-0 first:mt-1"><div class="mx-1.5 flex h-[30px] w-auto items-center gap-1.5 rounded-[8px] pl-2 pr-1.5"><button class="flex min-w-0 flex-1 items-center gap-1.5 text-left cursor-pointer"><!> <!> <span class="flex-1 truncate text-[12.5px] font-semibold text-text-secondary transition-colors group-hover/section:text-text-primary"> </span></button> <button class="grid size-[22px] shrink-0 place-items-center rounded-[6px] text-text-muted opacity-0 transition-[opacity,color] hover:text-text-primary group-hover/section:opacity-100 cursor-pointer"><!></button></div> <div class="grid transition-[grid-template-rows] duration-(--motion-dur) ease-(--motion-ease)"><div class="overflow-hidden"><div class="pb-1"><!></div></div></div></div> <!>', 1);
function Ki(n, i) {
  Pr(i, true);
  const o = () => _t(Hr, "$t", x), [x, d] = Rr();
  let u = Pa(i, "icon", 3, "folder"), y = Pa(i, "filter", 3, ""), f = M(false), $ = M(0), m = M(0), C = M("");
  const A = Bn.subscribe(() => {
    Bn.resolve(i.dir).then((_e) => {
      l(C, _e, true), l(m, e(m) + 1);
    });
  });
  pn(A);
  const N = S(() => y().trim().length > 0), X = S(() => e(N) ? e($) > 0 : e(f));
  let Y = M(false), D = M(0), F = M(0), K = M(Yr([]));
  async function be() {
    e(C) || l(C, await Bn.resolve(i.dir), true), await Ts(e(C)) || await Ls(e(C), { recursive: true });
  }
  async function ue() {
    let _e = /* @__PURE__ */ new Set();
    try {
      await be(), _e = new Set((await Rs(e(C))).map((re) => re.name));
    } catch {
    }
    let O = "New Script.lua", ee = 2;
    for (; _e.has(O); ) O = `New Script ${ee++}.lua`;
    return O;
  }
  async function U() {
    try {
      await be();
      const _e = await ue(), O = await Bn.resolve(i.dir, _e);
      await xo(O, ""), l(f, true), await ft.open_app_file(`${i.dir}/${_e}`);
    } catch (_e) {
      console.error(`[folder] create file failed: ${_e}`);
    }
  }
  async function Ae() {
    try {
      await be(), await be(), await Ps(e(C));
    } catch (_e) {
      console.error(`[folder] open folder failed: ${_e}`);
    }
  }
  function Ie(_e) {
    _e.preventDefault(), _e.stopPropagation(), l(D, Math.min(_e.clientX, window.innerWidth - 210), true), l(F, Math.min(_e.clientY, window.innerHeight - 200), true), l(K, [{ label: "New file", icon: "file-plus", action: () => U() }, { label: "Open folder", icon: "folder-open", action: () => Ae() }], true), l(Y, true);
  }
  var pe = Rc(), R = St(pe), j = r(R), w = r(j), z = r(w);
  {
    let _e = S(() => e(X) ? "rotate-90" : "");
    E(z, { name: "chevron-right", size: 12, get class() {
      return `shrink-0 text-text-muted transition-transform duration-150 ${e(_e) ?? ""}`;
    } });
  }
  var b = a(z, 2);
  {
    let _e = S(() => u() === "lua" ? "mono-icon opacity-70 group-hover/section:opacity-100" : "text-text-secondary");
    E(b, { get name() {
      return u();
    }, size: 13, get class() {
      return `shrink-0 ${e(_e) ?? ""}`;
    } });
  }
  var P = a(b, 2), ae = r(P, true);
  t(P), t(w);
  var se = a(w, 2), te = r(se);
  E(te, { name: "refresh", size: 11 }), t(se), t(j);
  var je = a(j, 2), fe = r(je), ct = r(fe), Oe = r(ct);
  {
    var Ye = (_e) => {
      Lc(_e, { get dir() {
        return e(C);
      }, get logicalDir() {
        return i.dir;
      }, get filter() {
        return y();
      }, get refresh() {
        return e(m);
      }, onresults: (O) => l($, O, true) });
    };
    h(Oe, (_e) => {
      e(C) && _e(Ye);
    });
  }
  t(ct), t(fe), t(je), t(R);
  var at = a(R, 2);
  Ri(at, { get open() {
    return e(Y);
  }, get x() {
    return e(D);
  }, get y() {
    return e(F);
  }, get items() {
    return e(K);
  }, onclose: () => l(Y, false) }), v((_e, O, ee) => {
    s(ae, _e), Z(se, "title", O), Z(se, "aria-label", ee), Xr(je, `grid-template-rows: ${e(X) ? "1fr" : "0fr"}`);
  }, [() => o()(i.label), () => o()("Refresh"), () => o()("Refresh {name}", { name: o()(i.label) })]), g("click", w, () => l(f, !e(f))), g("contextmenu", w, Ie), g("click", se, () => l(m, e(m) + 1)), c(n, pe), Tr(), d();
}
Jr(["click", "contextmenu"]);
const Go = [{ id: "infinite-yield", name: "Infinite Yield", description: "Popular admin command suite", url: "https://raw.githubusercontent.com/EdgeIY/infiniteyield/master/source" }, { id: "dex", name: "Dex Explorer", description: "Game explorer & property editor", url: "https://raw.githubusercontent.com/infyiff/backup/main/dex.lua" }, { id: "simplespy", name: "SimpleSpy", description: "Remote spy", url: "https://raw.githubusercontent.com/exxtremestuffs/SimpleSpySource/master/SimpleSpy.lua" }, { id: "hydroxide", name: "Hydroxide", description: "Remote spy & explorer", url: "https://raw.githubusercontent.com/Upbolt/Hydroxide/revision/init.lua", content: ['local owner = "Upbolt"', 'local branch = "revision"', "", "local function webImport(file)", `	return loadstring(game:HttpGetAsync(("https://raw.githubusercontent.com/%s/Hydroxide/%s/%s.lua"):format(owner, branch, file)), file .. '.lua')()`, "end", "", 'webImport("init")', 'webImport("ui/main")'].join(`
`) }], Ic = (n) => n.content ?? `loadstring(game:HttpGet("${n.url}"))()`;
var Nc = p('<button class="mx-1.5 flex h-[30px] items-center gap-1.5 rounded-[8px] pl-4 pr-2 text-[12px] font-medium text-text-secondary hover:bg-bg-active/40 hover:text-text-primary cursor-pointer transition-colors"><!> <span class="truncate"> </span></button>'), jc = p('<div class="mx-1.5 rounded-[8px] pl-6 py-2 text-[11px] text-text-muted"> </div>'), Fc = p('<div class="group/section mt-2 shrink-0 first:mt-1"><div class="mx-1.5 flex h-[30px] items-center gap-1.5 rounded-[8px] pl-2 pr-1.5"><button class="flex min-w-0 flex-1 items-center gap-1.5 text-left cursor-pointer"><!> <!> <span class="flex-1 truncate text-[12.5px] font-semibold text-text-secondary transition-colors group-hover/section:text-text-primary"> </span></button></div> <div class="grid transition-[grid-template-rows] duration-(--motion-dur) ease-(--motion-ease)"><div class="overflow-hidden"><div class="flex flex-col pb-1"><!> <!></div></div></div></div>');
function Oc(n, i) {
  Pr(i, true);
  const o = () => _t(Hr, "$t", x), [x, d] = Rr();
  let u = Pa(i, "filter", 3, ""), y = M(false);
  const f = S(() => u().trim() ? Go.filter((R) => R.name.toLowerCase().includes(u().toLowerCase())) : Go), $ = S(() => u().trim().length > 0), m = S(() => e($) ? e(f).length > 0 : e(y));
  async function C(R) {
    await ft.create_file_with_content(R.name, Ic(R)), ua.goto("editor");
  }
  var A = Fc(), N = r(A), X = r(N), Y = r(X);
  {
    let R = S(() => e(m) ? "rotate-90" : "");
    E(Y, { name: "chevron-right", size: 12, get class() {
      return `shrink-0 text-text-muted transition-transform duration-150 ${e(R) ?? ""}`;
    } });
  }
  var D = a(Y, 2);
  E(D, { name: "book-open", size: 13, class: "shrink-0 text-text-secondary" });
  var F = a(D, 2), K = r(F, true);
  t(F), t(X), t(N);
  var be = a(N, 2), ue = r(be), U = r(ue), Ae = r(U);
  Jt(Ae, 17, () => e(f), (R) => R.id, (R, j) => {
    var w = Nc(), z = r(w);
    E(z, { name: "lua", size: 12, class: "shrink-0 mono-icon opacity-55" });
    var b = a(z, 2), P = r(b, true);
    t(b), t(w), v(() => {
      Z(w, "title", e(j).description), s(P, e(j).name);
    }), g("click", w, () => C(e(j))), c(R, w);
  });
  var Ie = a(Ae, 2);
  {
    var pe = (R) => {
      var j = jc(), w = r(j, true);
      t(j), v((z) => s(w, z), [() => o()("No matches")]), c(R, j);
    };
    h(Ie, (R) => {
      e(f).length === 0 && R(pe);
    });
  }
  t(U), t(ue), t(be), t(A), v((R) => {
    s(K, R), Xr(be, `grid-template-rows: ${e(m) ? "1fr" : "0fr"}`);
  }, [() => o()("Library")]), g("click", X, () => l(y, !e(y))), c(n, A), Tr(), d();
}
Jr(["click"]);
var Dc = p('<div class="h-full w-full flex flex-col flex-1 bg-transparent"><div class="relative flex-1 min-h-0 overflow-hidden bg-transparent"><div class="relative z-[1] w-full h-full min-h-0"></div></div></div>');
function Uc(n, i) {
  Pr(i, true);
  let o = M(null);
  xa(() => {
    e(o) && ft.mount(e(o));
  });
  let x = false;
  Ba(() => {
    const f = hr.subscribe(($) => {
      if (!$ || Object.keys($).length === 0) return;
      ft.update_options({ fontSize: $["editor.font_size"], fontFamily: $["editor.font_family"], fontLigatures: $["editor.ligatures"], tabSize: $["editor.tab_size"], smoothScrolling: $["editor.smooth_scrolling"], minimap: { enabled: $["editor.minimap"] }, wordWrap: $["editor.word_wrap"] ? "on" : "off", lineNumbers: $["editor.line_numbers"] === false ? "off" : "on", lineHeight: $["editor.line_height"] ?? 22, cursorStyle: $["editor.cursor_style"] ?? "line", cursorBlinking: $["editor.cursor_blinking"] ?? "blink", stickyScroll: { enabled: $["editor.sticky_scroll"] === true }, scrollBeyondLastLine: $["editor.scroll_beyond_last_line"] !== false, bracketPairColorization: { enabled: $["editor.bracket_colorization"] !== false }, renderWhitespace: $["editor.render_whitespace"] ?? "none" }), ft.set_streamer_mode($["editor.streamer_mode"] === true);
      const m = $["editor.luau_lsp"] !== false;
      m && !x ? (Xl(), x = true) : !m && x && (No(), x = false);
    });
    return () => {
      f(), x && No();
    };
  });
  var d = Dc(), u = r(d), y = r(u);
  Na(y, (f) => l(o, f), () => e(o)), t(u), t(d), c(n, d), Tr();
}
const Ko = (n, i = Ja) => {
  var o = ca(), x = St(o);
  {
    var d = (y) => {
      E(y, { get name() {
        return i().icon;
      }, size: 13, class: "shrink-0 text-text-primary" });
    }, u = (y) => {
      var f = Bc();
      v(() => Z(f, "src", i().iconSrc)), c(y, f);
    };
    h(x, (y) => {
      var f, $;
      (f = i()) != null && f.icon ? y(d) : ($ = i()) != null && $.iconSrc && y(u, 1);
    });
  }
  c(n, o);
};
var Bc = p('<img alt="" class="size-[13px] shrink-0 rounded object-contain"/>'), Wc = p('<li><button type="button"><span class="flex min-w-0 items-center gap-2"><!> <span class="truncate"> </span></span> <!></button></li>'), Yc = p(`<ul class="absolute z-50 right-0 mt-1.5 min-w-full w-max max-w-64
                bg-bg-elevated ring-1 ring-inset ring-line rounded-[10px]
                shadow-[0_10px_36px_rgba(0,0,0,0.5)]
                overflow-hidden p-1 max-h-64 overflow-y-auto
            "></ul>`), Hc = p(`<div class="relative"><button type="button" class="flex items-center justify-between gap-6 w-full min-w-40
            bg-input-bg text-text-primary text-[13px]
            ring-1 ring-inset ring-line
            rounded-md pl-3 pr-2 h-8 cursor-pointer select-none
            hover:ring-text-primary/25
            focus:outline-none focus:ring-2 focus:ring-input-focus
            transition-[background-color,box-shadow] duration-[140ms] ease-out
        "><span class="flex min-w-0 items-center gap-2"><!> <span class="truncate"> </span></span> <!></button> <!></div>`);
function Xo(n, i) {
  Pr(i, true);
  const o = () => _t(Hr, "$t", x), [x, d] = Rr();
  let u = M(false), y = S(() => i.options.find((F) => F.value === i.value));
  var f = Hc(), $ = r(f), m = r($), C = r(m);
  Ko(C, () => e(y));
  var A = a(C, 2), N = r(A, true);
  t(A), t(m);
  var X = a(m, 2);
  {
    let F = S(() => e(u) ? "rotate-180" : "rotate-0");
    E(X, { name: "chevron-down", size: 14, get class() {
      return `text-text-muted shrink-0 transition-transform duration-150 ${e(F) ?? ""}`;
    } });
  }
  t($);
  var Y = a($, 2);
  {
    var D = (F) => {
      var K = Yc();
      Jt(K, 21, () => i.options, hn, (be, ue) => {
        var U = Wc(), Ae = r(U), Ie = r(Ae), pe = r(Ie);
        Ko(pe, () => e(ue));
        var R = a(pe, 2), j = r(R, true);
        t(R), t(Ie);
        var w = a(Ie, 2);
        {
          var z = (b) => {
            E(b, { name: "check", size: 12, class: "text-text-primary ml-3 shrink-0" });
          };
          h(w, (b) => {
            e(ue).value === i.value && b(z);
          });
        }
        t(Ae), t(U), v((b) => {
          Me(Ae, 1, `flex items-center justify-between w-full px-2.5 py-1.5
                           text-[13px] cursor-pointer rounded-md whitespace-nowrap
                           transition-colors duration-100
                           ${e(ue).value === i.value ? "text-text-primary" : "text-text-muted hover:text-text-primary"}`), s(j, b);
        }, [() => o()(e(ue).label)]), g("click", Ae, () => {
          i.onchange(e(ue).value), l(u, false);
        }), c(be, U);
      }), t(K), wa(1, K, () => nn, () => ({ y: -6 })), wa(2, K, () => nn, () => ({ y: -6 })), c(F, K);
    };
    h(Y, (F) => {
      e(u) && F(D);
    });
  }
  t(f), v((F) => s(N, F), [() => {
    var F;
    return o()(((F = e(y)) == null ? void 0 : F.label) ?? "Select...");
  }]), g("click", $, () => l(u, !e(u))), c(n, f), Tr(), d();
}
Jr(["click"]);
const _i = "data-fx-spot", Fn = "data-fx-lit", gi = "data-fx-hot", Vc = ["--fx-x", "--fx-y", "--fx-r", "--fx-spot-inset"], Jo = "madium-fx-spotlight", qc = ["[data-fx-spot]:not([data-fx-spot=rim]){isolation:isolate}", '[data-fx-spot]::before,[data-fx-spot]::after{content:"";position:absolute;inset:var(--fx-spot-inset,0);border-radius:inherit;pointer-events:none;opacity:0;transition:opacity 300ms ease-out}', "[data-fx-spot]::before{z-index:-1;background:radial-gradient(180px circle at var(--fx-x,-999px) var(--fx-y,-999px),color-mix(in srgb,var(--theme-text-primary) 5%,transparent),transparent 70%)}", "html.theme-light [data-fx-spot]::before{background:radial-gradient(180px circle at var(--fx-x,-999px) var(--fx-y,-999px),color-mix(in srgb,var(--theme-accent) 7%,transparent),transparent 70%)}", "[data-fx-spot]::after{padding:1px;background:radial-gradient(var(--fx-r,200px) circle at var(--fx-x,-999px) var(--fx-y,-999px),color-mix(in srgb,var(--theme-text-primary) 36%,transparent),transparent 70%);mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}", "[data-fx-spot=rim]::before{display:none}", "[data-fx-spot][data-fx-lit]::after,[data-fx-spot][data-fx-hot]::before{opacity:1;transition-duration:150ms}"].join(`
`);
function Gc() {
  if (typeof document > "u" || document.getElementById(Jo)) return;
  const n = document.createElement("style");
  n.id = Jo, n.textContent = qc, document.head.prepend(n);
}
function Ma(n, i) {
  let o = i, x = false, d = false, u = true, y = 0, f = 0, $ = 0, m = [], C = [], A = null;
  const N = /* @__PURE__ */ new Map(), X = () => o.radius ?? 200, Y = () => {
    try {
      return Array.from(n.querySelectorAll(o.items));
    } catch {
      return [];
    }
  }, D = (b) => {
    N.has(b) || N.set(b, b.hasAttribute("style")), b.setAttribute(_i, o.fill === false ? "rim" : "fill"), b.style.setProperty("--fx-r", `${X()}px`);
    const P = o.inset ?? 0;
    P ? b.style.setProperty("--fx-spot-inset", `${P}px`) : b.style.removeProperty("--fx-spot-inset");
  }, F = (b) => {
    b.removeAttribute(_i), b.removeAttribute(Fn), b.removeAttribute(gi);
    for (const P of Vc) b.style.removeProperty(P);
    !N.get(b) && b.style.length === 0 && b.removeAttribute("style"), N.delete(b);
  }, K = (b, P) => {
    const ae = new Set(b);
    for (const se of [...N.keys()]) ae.has(se) || F(se);
    for (const se of b) (P || !N.has(se) || !se.hasAttribute(_i)) && D(se);
    m = b;
  }, be = () => {
    if (y = 0, !d) return;
    if (u) {
      const P = Y();
      C = P.map((ae) => ae.getBoundingClientRect()), K(P, false), u = false;
    }
    const b = X();
    for (let P = 0; P < m.length; P++) {
      const ae = m[P], se = C[P];
      if (!se) continue;
      const te = Math.max(se.left - f, 0, f - se.right), je = Math.max(se.top - $, 0, $ - se.bottom);
      te * te + je * je <= b * b ? (!ae.hasAttribute(_i) && n.contains(ae) && D(ae), ae.style.setProperty("--fx-x", `${Math.round(f - se.left)}px`), ae.style.setProperty("--fx-y", `${Math.round($ - se.top)}px`), ae.hasAttribute(Fn) || ae.setAttribute(Fn, "")) : ae.hasAttribute(Fn) && ae.removeAttribute(Fn);
      const fe = te === 0 && je === 0 && se.width > 0 && se.height > 0;
      fe !== ae.hasAttribute(gi) && ae.toggleAttribute(gi, fe);
    }
  }, ue = () => {
    y || (y = requestAnimationFrame(be));
  }, U = () => {
    u = true, ue();
  }, Ae = (b) => {
    f = b.clientX, $ = b.clientY, ue();
  }, Ie = () => {
    d = false, n.removeEventListener("pointermove", Ae), window.removeEventListener("scroll", U, true), window.removeEventListener("resize", U), A == null || A.disconnect(), y && cancelAnimationFrame(y), y = 0;
  }, pe = (b) => {
    b.pointerType !== "touch" && (f = b.clientX, $ = b.clientY, u = true, d || (d = true, n.addEventListener("pointermove", Ae, { passive: true }), window.addEventListener("scroll", U, { passive: true, capture: true }), window.addEventListener("resize", U), A ?? (A = new MutationObserver(U)), A.observe(n, { childList: true, subtree: true })), ue());
  }, R = () => {
    Ie();
    for (const b of N.keys()) b.removeAttribute(Fn), b.removeAttribute(gi);
  }, j = () => {
    x || (x = true, Gc(), K(Y(), false), u = true, n.addEventListener("pointerenter", pe), n.addEventListener("pointerleave", R));
  }, w = () => {
    if (x) {
      x = false, Ie(), n.removeEventListener("pointerenter", pe), n.removeEventListener("pointerleave", R);
      for (const b of [...N.keys()]) F(b);
      m = [], C = [];
    }
  }, z = Wa.subscribe((b) => b ? j() : w());
  return { update(b) {
    const P = b.items !== o.items || b.fill !== o.fill || b.radius !== o.radius || b.inset !== o.inset;
    o = b, !(!P || !x) && (K(Y(), true), u = true, d && ue());
  }, destroy() {
    z(), w();
  } };
}
const Kc = 50, Xc = 25, Jc = 10, Qc = 220, Zc = "cubic-bezier(0.4, 0, 0.2, 1)";
let Qo = -1 / 0, Zo = 0;
const Ci = /* @__PURE__ */ new Set();
let Qn = null;
function ed() {
  for (const n of [...Ci]) n();
}
function es(n) {
  return Qn || (Qn = Wa.subscribe((i) => {
    i || ed();
  })), Ci.add(n), () => {
    if (Ci.delete(n), !Ci.size && Qn) {
      const i = Qn;
      Qn = null, i();
    }
  };
}
function td() {
  const n = performance.now();
  return n - Qo > Kc && (Zo = 0), Qo = n, Math.min(Zo++, Jc) * Xc;
}
function un(n, i = {}) {
  if (!Rn()) return;
  const o = td();
  if (i.css) {
    if (!o) return;
    const f = n.hasAttribute("style"), $ = n.style.animationDelay;
    let m = false;
    const C = (X) => {
      X.target === n && A();
    }, A = () => {
      m || (m = true, n.removeEventListener("animationend", C), n.removeEventListener("animationcancel", C), n.style.animationDelay = $, !f && !n.getAttribute("style") && n.removeAttribute("style"), N());
    };
    n.style.animationDelay = `${o}ms`, n.addEventListener("animationend", C), n.addEventListener("animationcancel", C);
    const N = es(A);
    return { destroy: A };
  }
  if (typeof n.animate != "function") return;
  const x = n.animate([{ opacity: 0, transform: "translateY(6px)" }, { opacity: 1, transform: "none" }], { duration: Qc, delay: o, easing: Zc, fill: "backwards" });
  let d = false;
  const u = es(() => x.cancel()), y = () => {
    d || (d = true, u());
  };
  return x.finished.then(y, y), { destroy() {
    d || x.cancel();
  } };
}
const Gs = (n) => n.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "theme", rd = (n) => {
  const i = Gs(n), o = ai();
  let x = i, d = 2;
  for (; o.has(x); ) x = `${i}-${d++}`;
  return x;
};
async function ad(n) {
  const i = dn(Ia), o = { v: 2, theme: mo({ ...n }), background: { opacity: i.opacity, imageOpacity: i.imageOpacity, blur: i.blur, fit: i.fit } }, x = await Os({ defaultPath: `${Gs(n.name)}.json`, filters: [{ name: "Madium theme", extensions: ["json"] }] });
  if (x) try {
    await xo(x, JSON.stringify(o, null, 2)), Wt.success("Theme exported", { message: n.name });
  } catch (d) {
    console.error(`[share] export failed: ${d}`), Wt.error("Couldn't export theme", { message: String(d) });
  }
}
async function nd() {
  var i;
  const n = await Jl({ multiple: false, filters: [{ name: "Madium theme", extensions: ["json"] }] });
  if (!n || Array.isArray(n)) return null;
  try {
    const o = await Ql(n), x = JSON.parse(o);
    if (!((i = x == null ? void 0 : x.theme) != null && i.tokens)) throw new Error("missing theme tokens");
    const d = x.theme, { id: u } = await Ks({ name: d.name || "Imported", type: d.type === "light" ? "light" : "dark", tokens: d.tokens, ambient: d.ambient, effect: d.effect });
    return x.background && (typeof x.background.opacity == "number" && Ia.set_opacity(x.background.opacity), typeof x.background.imageOpacity == "number" && Ia.set_image_opacity(x.background.imageOpacity), typeof x.background.blur == "number" && Ia.set_blur(x.background.blur), x.background.fit && Ia.set_fit(x.background.fit)), Wt.success("Theme imported", { message: d.name || "Imported" }), u;
  } catch (o) {
    return console.error(`[share] import failed: ${o}`), Wt.error("Couldn't import theme", { message: "The file isn't a valid Madium theme." }), null;
  }
}
async function Ks(n) {
  const { name: i, type: o, tokens: x, ambient: d, effect: u } = mo({ ...n }), y = (C) => !!C && Ni.every((A) => {
    var N, X;
    return ((N = C[A]) == null ? void 0 : N.toLowerCase()) === ((X = x[A]) == null ? void 0 : X.toLowerCase());
  }), f = (C) => JSON.stringify(C ?? null) === JSON.stringify(u ?? null);
  for (const [C, A] of ai()) if (A.name === i && A.type === o && y(A.tokens) && A.ambient === d && f(A.effect)) return await hr.apply_theme(C), { id: C, existed: true };
  const $ = { ...Is(i, o, x), ...d ? { ambient: d } : {}, ...u ? { effect: u } : {} }, m = rd(i);
  return Ns(m, $), await js(m, $), hr.register_user_theme(m, $), await hr.apply_theme(m), { id: m, existed: false };
}
const co = "MADIUM-", ts = 40, Ni = ["bg", "surface", "elevated", "active", "view", "text", "textSecondary", "textMuted", "border", "borderSubtle", "accent", "synKeyword", "synString", "synNumber", "synComment", "synFunction", "synVariable"], Xs = 2, rs = Xs + Ni.length * 3, Js = 0, Qs = 1, Zs = 2;
function el(n) {
  let i = 0, o = 0;
  for (const x of n) i = (i + x) % 255, o = (o + i) % 255;
  return o << 8 | i;
}
function id(n) {
  let i = "";
  for (const o of n) i += String.fromCharCode(o);
  return btoa(i).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}
function od(n) {
  if (!/^[A-Za-z0-9_-]+$/.test(n)) return null;
  try {
    const i = atob(n.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((n.length + 3) % 4));
    return Uint8Array.from(i, (o) => o.charCodeAt(0));
  } catch {
    return null;
  }
}
function sd(n) {
  const i = new TextEncoder();
  let o = i.encode(n.trim() || "Shared theme");
  if (o.length > ts) {
    const x = new TextDecoder().decode(o.slice(0, ts)).replace(/�+$/, "");
    o = i.encode(x);
  }
  return [...o];
}
function tl(n) {
  const i = parseInt(n.replace("#", "").slice(0, 6), 16) || 0;
  return [i >> 16 & 255, i >> 8 & 255, i & 255];
}
const rl = (n, i) => "#" + Array.from(n.subarray(i, i + 3), (o) => o.toString(16).padStart(2, "0")).join("").toUpperCase();
function ld(n, i, o) {
  if (i === "effect" && o) {
    n.push(Zs, fo.indexOf(o.style), o.colors.length);
    for (const x of o.colors) n.push(...tl(x));
    for (const x of o.stops) n.push(Math.round(x * 255));
    n.push(Math.round(o.speed * 50), Math.round(o.scale * 50), Math.round(o.opacity * 255));
  } else i ? n.push(Qs, i.length, ...[...i].map((x) => x.charCodeAt(0) & 127)) : n.push(Js);
}
function cd(n, i, o) {
  if (i >= o) return null;
  const x = n[i++];
  if (x === Js) return { next: i };
  if (x === Qs) {
    const d = n[i++];
    if (!d || i + d > o) return null;
    const u = String.fromCharCode(...n.subarray(i, i + d));
    return { next: i + d, ambient: u };
  }
  if (x === Zs) {
    const d = n[i++], u = n[i++];
    if (u < Ua.colors.min || u > Ua.colors.max || i + u * 4 + 3 > o) return null;
    const y = Array.from({ length: u }, (A, N) => rl(n, i + N * 3));
    i += u * 3;
    const f = Array.from(n.subarray(i, i + u), (A) => A / 255);
    i += u;
    const $ = i + 3, m = fo[d];
    if (!m) return { next: $, ambient: `effect ${d}` };
    const C = Fs({ style: m, colors: y, stops: f, speed: n[i] / 50, scale: n[i + 1] / 50, opacity: n[i + 2] / 255 });
    return C ? { next: $, ambient: "effect", effect: C } : null;
  }
  return null;
}
function dd(n) {
  const { name: i, type: o, tokens: x, ambient: d, effect: u } = mo({ ...n }), y = [2, o === "light" ? 1 : 0];
  for (const $ of Ni) y.push(...tl(x[$] ?? "#000000"));
  ld(y, d, u), y.push(...sd(i));
  const f = el(Uint8Array.from(y));
  return y.push(f >> 8, f & 255), co + id(Uint8Array.from(y));
}
function uo(n) {
  let i = n.replace(/[\s`]/g, "");
  i.toUpperCase().startsWith(co) && (i = i.slice(co.length));
  const o = od(i);
  if (!o || o.length < rs + 2) return null;
  const x = o[0];
  if (x !== 1 && x !== 2) return null;
  const d = o.length - 2, u = o[d] << 8 | o[d + 1];
  if (el(o.subarray(0, d)) !== u) return null;
  const y = Object.fromEntries(Ni.map((N, X) => [N, rl(o, Xs + X * 3)]));
  let f = rs, $, m;
  if (x === 2) {
    const N = cd(o, f, d);
    if (!N) return null;
    ({ ambient: $, effect: m } = N), f = N.next;
  }
  const C = new TextDecoder().decode(o.subarray(f, d)).trim() || "Shared theme", A = o[1] & 1 ? "light" : "dark";
  return $ && !Zl.includes($) ? { name: C, type: A, tokens: y, missing_ambient: $ } : { name: C, type: A, tokens: y, ambient: $, effect: m };
}
async function ud(n) {
  const i = dd(n);
  try {
    await navigator.clipboard.writeText(i);
  } catch {
    const o = document.createElement("textarea");
    o.value = i, o.style.position = "fixed", o.style.opacity = "0", document.body.appendChild(o), o.select();
    const x = document.execCommand("copy");
    if (o.remove(), !x) {
      Wt.error("Couldn't copy to the clipboard");
      return;
    }
  }
  Wt.success("Share code copied", { message: "Anyone can add it with Paste code in Appearance." });
}
async function pd(n) {
  const i = uo(n);
  if (!i) return Wt.error("Couldn't import theme", { message: "That isn't a valid theme code. Make sure you copied all of it." }), null;
  try {
    const { id: o, existed: x } = await Ks(i);
    return x ? Wt.info("You already have this theme", { message: i.name }) : i.missing_ambient ? Wt.warning("Theme added without its animation", { message: "Update Madium to see this theme's animated background." }) : Wt.success("Theme added", { message: i.name }), o;
  } catch (o) {
    return console.error(`[share] code import failed: ${o}`), Wt.error("Couldn't import theme", { message: String(o) }), null;
  }
}
var vd = p("<button> </button>"), xd = p('<div class="flex items-center gap-3"><div class="h-12 w-20 shrink-0 rounded-md border border-border-subtle bg-bg-elevated bg-cover bg-center"></div> <button class="h-8 px-3 rounded-md text-[13px] bg-bg-elevated text-text-primary hover:bg-active cursor-pointer"> </button> <button class="h-8 px-3 rounded-md text-[13px] text-text-secondary hover:bg-active hover:text-text-primary cursor-pointer"> </button></div> <div class="mt-3 flex items-center justify-between gap-4 py-1.5"><span class="text-[13px] text-text-secondary"> </span> <!></div> <div class="flex items-center justify-between gap-4 py-1.5"><span class="text-[13px] text-text-secondary"> </span> <!></div> <div class="flex items-center justify-between gap-4 py-1.5"><span class="text-[13px] text-text-secondary"> </span> <div class="flex flex-wrap justify-end gap-1"></div></div>', 1), md = p('<button class="flex items-center gap-1.5 h-8 px-3 rounded-md text-[13px] font-medium bg-bg-elevated text-text-primary hover:bg-active cursor-pointer"><!> </button> <p class="mt-2 text-xs text-text-muted"> </p>', 1), fd = p('<div class="mt-5 border-t border-border-subtle pt-4"><p class="text-[11px] font-medium uppercase tracking-wide text-text-muted mb-2.5"> </p> <!></div>');
function _d(n, i) {
  Pr(i, false);
  const o = () => _t(Hr, "$t", d), x = () => _t(gn, "$editor_background", d), [d, u] = Rr();
  _o();
  var y = fd(), f = r(y), $ = r(f, true);
  t(f);
  var m = a(f, 2);
  {
    var C = (N) => {
      var X = xd(), Y = St(X), D = r(Y), F = a(D, 2), K = r(F, true);
      t(F);
      var be = a(F, 2), ue = r(be, true);
      t(be), t(Y);
      var U = a(Y, 2), Ae = r(U), Ie = r(Ae, true);
      t(Ae);
      var pe = a(Ae, 2);
      {
        let te = Hn(() => Math.round(x().opacity * 100));
        rn(pe, { get value() {
          return e(te);
        }, min: 5, max: 100, step: 5, unit: "%", oninput: (je) => gn.set_opacity(Number(je.currentTarget.value) / 100), class: "w-44" });
      }
      t(U);
      var R = a(U, 2), j = r(R), w = r(j, true);
      t(j);
      var z = a(j, 2);
      rn(z, { get value() {
        return x().blur;
      }, min: 0, max: 24, step: 1, unit: "px", oninput: (te) => gn.set_blur(Number(te.currentTarget.value)), class: "w-44" }), t(R);
      var b = a(R, 2), P = r(b), ae = r(P, true);
      t(P);
      var se = a(P, 2);
      Jt(se, 5, () => gn.fits, (te) => te, (te, je) => {
        var fe = vd(), ct = r(fe, true);
        t(fe), v(() => {
          Me(fe, 1, `h-7 px-2 rounded-md text-xs capitalize cursor-pointer ${x().fit === e(je) ? "bg-bg-elevated text-text-primary" : "text-text-muted hover:bg-active hover:text-text-primary"}`), s(ct, e(je));
        }), g("click", fe, () => gn.set_fit(e(je))), c(te, fe);
      }), t(se), t(b), v((te, je, fe, ct, Oe) => {
        Xr(D, x().url ? `background-image:url("${x().url}")` : ""), s(K, te), s(ue, je), s(Ie, fe), s(w, ct), s(ae, Oe);
      }, [() => o()("Change"), () => o()("Remove"), () => o()("Opacity"), () => o()("Blur"), () => o()("Fit")]), g("click", F, () => gn.choose()), g("click", be, () => gn.clear()), c(N, X);
    }, A = (N) => {
      var X = md(), Y = St(X), D = r(Y);
      E(D, { name: "palette", size: 15 });
      var F = a(D);
      t(Y);
      var K = a(Y, 2), be = r(K, true);
      t(K), v((ue, U) => {
        s(F, ` ${ue ?? ""}`), s(be, U);
      }, [() => o()("Choose image"), () => o()("Show a background image behind the code editor only.")]), g("click", Y, () => gn.choose()), c(N, X);
    };
    h(m, (N) => {
      x().enabled ? N(C) : N(A, -1);
    });
  }
  t(y), v((N) => s($, N), [() => o()("Editor background")]), c(n, y), Tr(), u();
}
Jr(["click"]);
var gd = p('<div class="flex items-center gap-3"><div class="grid size-10 shrink-0 place-items-center rounded-md bg-bg-elevated"><!></div> <div class="min-w-0 flex-1"><div class="truncate text-[13px] text-text-primary"> </div> <div class="text-[11px] text-text-muted"> </div></div> <button class="grid size-8 place-items-center rounded-md bg-bg-elevated text-text-primary hover:bg-active cursor-pointer"><!></button> <button class="grid size-8 place-items-center rounded-md text-text-muted hover:bg-active hover:text-text-primary cursor-pointer"><!></button></div> <div class="mt-3 flex items-center justify-between gap-4 py-1.5"><span class="text-[13px] text-text-secondary"> </span> <!></div> <div class="flex items-center justify-between gap-4 py-1.5"><div class="flex flex-col gap-0.5 min-w-0"><span class="text-[13px] text-text-secondary"> </span> <span class="text-xs text-text-muted"> </span></div> <!></div> <button class="mt-2 h-8 px-3 rounded-md text-[13px] bg-bg-elevated text-text-primary hover:bg-active cursor-pointer"> </button>', 1), bd = p('<button class="flex items-center gap-1.5 h-8 px-3 rounded-md text-[13px] font-medium bg-bg-elevated text-text-primary hover:bg-active cursor-pointer"><!> </button> <p class="mt-2 text-xs text-text-muted"> </p>', 1), hd = p('<div class="mt-5 border-t border-border-subtle pt-4"><p class="text-[11px] font-medium uppercase tracking-wide text-text-muted mb-2.5"> </p> <!></div>');
function yd(n, i) {
  Pr(i, false);
  const o = () => _t(Hr, "$t", d), x = () => _t(An, "$music", d), [d, u] = Rr();
  _o();
  var y = hd(), f = r(y), $ = r(f, true);
  t(f);
  var m = a(f, 2);
  {
    var C = (N) => {
      var X = gd(), Y = St(X), D = r(Y), F = r(D);
      E(F, { name: "music", size: 18, class: "text-text-secondary" }), t(D);
      var K = a(D, 2), be = r(K), ue = r(be, true);
      t(be);
      var U = a(be, 2), Ae = r(U, true);
      t(U), t(K);
      var Ie = a(K, 2), pe = r(Ie);
      {
        let _e = Hn(() => x().enabled ? "pause" : "play");
        E(pe, { get name() {
          return e(_e);
        }, size: 14 });
      }
      t(Ie);
      var R = a(Ie, 2), j = r(R);
      E(j, { name: "trash", size: 14 }), t(R), t(Y);
      var w = a(Y, 2), z = r(w), b = r(z, true);
      t(z);
      var P = a(z, 2);
      {
        let _e = Hn(() => Math.round(x().volume * 100));
        rn(P, { get value() {
          return e(_e);
        }, min: 0, max: 100, step: 5, unit: "%", oninput: (O) => An.set_volume(Number(O.currentTarget.value) / 100), class: "w-44" });
      }
      t(w);
      var ae = a(w, 2), se = r(ae), te = r(se), je = r(te, true);
      t(te);
      var fe = a(te, 2), ct = r(fe, true);
      t(fe), t(se);
      var Oe = a(se, 2);
      an(Oe, { get checked() {
        return x().playWhenFocused;
      }, onchange: (_e) => An.set_play_when_focused(_e) }), t(ae);
      var Ye = a(ae, 2), at = r(Ye, true);
      t(Ye), v((_e, O, ee, re, Ue, st, dt, Pe) => {
        s(ue, _e), s(Ae, O), Z(Ie, "title", ee), Z(R, "title", re), s(b, Ue), s(je, st), s(ct, dt), s(at, Pe);
      }, [() => x().name || o()("Track"), () => x().enabled ? o()("Active") : o()("Paused"), () => x().enabled ? o()("Pause") : o()("Play"), () => o()("Remove"), () => o()("Volume"), () => o()("Only when focused"), () => o()("Pause the music when the window loses focus."), () => o()("Change track")]), g("click", Ie, () => An.set_enabled(!x().enabled)), g("click", R, () => An.clear()), g("click", Ye, () => An.choose()), c(N, X);
    }, A = (N) => {
      var X = bd(), Y = St(X), D = r(Y);
      E(D, { name: "music", size: 15 });
      var F = a(D);
      t(Y);
      var K = a(Y, 2), be = r(K, true);
      t(K), v((ue, U) => {
        s(F, ` ${ue ?? ""}`), s(be, U);
      }, [() => o()("Choose audio file"), () => o()("Loops while madium is active.")]), g("click", Y, () => An.choose()), c(N, X);
    };
    h(m, (N) => {
      x().url ? N(C) : N(A, -1);
    });
  }
  t(y), v((N) => s($, N), [() => o()("Music")]), c(n, y), Tr(), u();
}
Jr(["click"]);
var wd = p('<span class="size-5 rounded-md border border-white/10"></span>'), kd = p('<span class="shrink-0 rounded-full border border-border px-1.5 py-px text-[10px] font-medium text-text-muted"> </span>'), $d = p('<button class="grid size-6 place-items-center rounded-md bg-bg-surface/80 text-text-muted hover:text-text-primary hover:bg-active cursor-pointer"><!></button> <button class="grid size-6 place-items-center rounded-md bg-bg-surface/80 text-text-muted hover:text-text-primary hover:bg-active cursor-pointer"><!></button> <button class="grid size-6 place-items-center rounded-md bg-bg-surface/80 text-text-muted hover:text-text-primary hover:bg-active cursor-pointer"><!></button>', 1), zd = p('<button class="grid size-6 place-items-center rounded-md bg-bg-surface/80 text-text-muted hover:text-text-primary hover:bg-active cursor-pointer"><!></button> <button class="grid size-6 place-items-center rounded-md bg-bg-surface/80 text-text-muted hover:text-text-primary hover:bg-active cursor-pointer"><!></button>', 1), Sd = p('<div role="button" tabindex="0"><div class="flex gap-1 mb-2.5"></div> <div class="flex items-center justify-between gap-2"><span class="flex min-w-0 items-center gap-1.5"><span class="text-[13px] text-text-primary truncate"> </span> <!></span> <!></div> <div class="theme-card-actions absolute top-2 right-2 flex gap-0.5 opacity-0 transition-opacity group-hover:opacity-100 group-focus-within:opacity-100 svelte-sojts0"><!> <!></div></div>'), Cd = p('<span class="size-5 rounded-md border border-white/10"></span>'), Ad = p('<span class="shrink-0 rounded-full border border-border px-1.5 py-px text-[10px] font-medium text-text-muted"> </span>'), Ed = p('<p class="mt-1.5 text-xs text-text-muted"> </p>'), Md = p('<div class="mt-2.5 flex items-center gap-2.5"><div class="flex gap-1"></div> <span class="min-w-0 truncate text-[13px] text-text-primary"> </span> <span class="shrink-0 text-xs text-text-muted"> </span> <!></div> <!>', 1), Pd = p('<p class="mt-2 text-xs text-danger"> </p>'), Td = p('<div class="mb-4 rounded-lg border border-border-subtle bg-bg-elevated p-3"><p class="text-[13px] font-medium text-text-primary"> </p> <p class="mt-0.5 text-xs text-text-muted"> </p> <div class="mt-2.5 flex items-center gap-2"><input placeholder="MADIUM-\u2026" spellcheck="false" autocomplete="off" class="min-w-0 flex-1 bg-input-bg border border-input-border rounded-md px-2.5 h-8 font-mono text-xs text-text-primary focus:outline-none focus:border-input-focus placeholder:text-text-muted"/> <button class="h-8 px-3 rounded-md text-[13px] text-text-secondary hover:text-text-primary hover:bg-active cursor-pointer shrink-0"> </button> <button class="flex items-center gap-1.5 h-8 px-3.5 rounded-md text-[13px] font-medium bg-accent text-accent-fg hover:bg-accent-hover cursor-pointer shrink-0 disabled:pointer-events-none disabled:opacity-40"><!> </button></div> <!></div>'), Ld = p("<button> <span> </span></button>"), Rd = p('<p class="mb-2 text-[11px] font-medium uppercase tracking-wide text-text-muted"> </p>'), Id = p('<p class="rounded-lg border border-dashed border-border-subtle px-3 py-4 text-[12.5px] text-text-muted"> </p>'), Nd = p('<div class="theme-grid grid grid-cols-2 gap-2.5 svelte-sojts0"></div>'), jd = p('<section class="theme-section svelte-sojts0"><!> <!></section>'), Fd = p("<button> </button>"), Od = p('<div class="flex items-center gap-3"><div class="h-12 w-20 shrink-0 rounded-md border border-border-subtle bg-bg-elevated bg-cover bg-center"></div> <button class="h-8 px-3 rounded-md text-[13px] bg-bg-elevated text-text-primary hover:bg-active cursor-pointer"> </button> <button class="h-8 px-3 rounded-md text-[13px] text-text-secondary hover:bg-active hover:text-text-primary cursor-pointer"> </button></div> <div class="appearance-row mt-3 flex items-center justify-between gap-4 py-1.5 svelte-sojts0"><span class="text-[13px] text-text-secondary"> </span> <!></div> <div class="appearance-row flex items-center justify-between gap-4 py-1.5 svelte-sojts0"><span class="text-[13px] text-text-secondary"> </span> <!></div> <div class="appearance-row flex items-center justify-between gap-4 py-1.5 svelte-sojts0"><span class="text-[13px] text-text-secondary"> </span> <!></div> <div class="appearance-row flex items-center justify-between gap-4 py-1.5 svelte-sojts0"><span class="text-[13px] text-text-secondary"> </span> <div class="flex flex-wrap justify-end gap-1"></div></div>', 1), Dd = p('<button class="flex items-center gap-1.5 h-8 px-3 rounded-md text-[13px] font-medium bg-bg-elevated text-text-primary hover:bg-active cursor-pointer"><!> </button> <p class="mt-2 text-xs text-text-muted"> </p>', 1), Ud = p('<div class="theme-toolbar mb-4 flex flex-wrap items-center justify-between gap-3 svelte-sojts0"><p class="text-[13px] text-text-muted"> </p> <div class="theme-toolbar-actions flex items-center gap-2 svelte-sojts0"><button class="flex items-center gap-1.5 h-8 px-3 rounded-md text-[13px] font-medium bg-bg-elevated text-text-secondary hover:bg-active hover:text-text-primary cursor-pointer disabled:pointer-events-none disabled:opacity-60"><!> </button> <button><!> </button> <button class="flex items-center gap-1.5 h-8 px-3 rounded-md text-[13px] font-medium bg-bg-elevated text-text-primary hover:bg-active cursor-pointer"><!> </button></div></div> <!> <div class="theme-filter mb-3.5 flex flex-wrap gap-1.5" role="group"></div> <!> <div class="mt-5 border-t border-border-subtle pt-4"><p class="text-[11px] font-medium uppercase tracking-wide text-text-muted mb-2.5"> </p> <!></div> <div class="mt-5 border-t border-border-subtle pt-4"><p class="text-[11px] font-medium uppercase tracking-wide text-text-muted mb-2.5"> </p> <div class="appearance-row flex items-center justify-between gap-4 py-1.5 svelte-sojts0"><div class="flex flex-col gap-0.5 min-w-0"><span class="text-[13px] text-text-secondary"> </span> <span class="text-xs text-text-muted"> </span></div> <!></div> <div class="appearance-row flex items-center justify-between gap-4 py-1.5 svelte-sojts0"><div class="flex flex-col gap-0.5 min-w-0"><span class="text-[13px] text-text-secondary"> </span> <span class="text-xs text-text-muted"> </span></div> <!></div> <div class="appearance-row flex items-center justify-between gap-4 py-1.5 svelte-sojts0"><div class="flex flex-col gap-0.5 min-w-0"><span class="text-[13px] text-text-secondary"> </span> <span class="text-xs text-text-muted"> </span></div> <!></div></div> <!> <!>', 1), Bd = p("<button> </button>"), Wd = p('<p class="mt-2.5 text-xs text-text-muted"> </p>'), Yd = p("<button> </button>"), Hd = p('<div class="mt-3 flex flex-wrap gap-1.5"></div> <p class="mt-2 text-xs text-text-muted"> </p>', 1), Vd = p("<button> </button>"), qd = p('<div class="mt-3 flex flex-wrap gap-1.5"></div> <p class="mt-2 text-xs text-text-muted"> </p>', 1), Gd = p('<button class="flex h-7 items-center gap-1.5 rounded-md border border-border-subtle px-2 text-[12px] text-text-secondary hover:border-border hover:text-text-primary cursor-pointer"><span class="h-3 w-5 rounded-sm border border-white/10"></span> </button>'), Kd = p('<button class="absolute -right-1.5 -top-1.5 hidden size-4 place-items-center rounded-full border border-border bg-bg-surface text-text-muted hover:text-text-primary cursor-pointer group-hover/swatch:grid"><!></button>'), Xd = p('<div class="group/swatch relative"><label class="relative block size-7 rounded-md border border-border overflow-hidden cursor-pointer"><input type="color" class="absolute -inset-1 opacity-0 cursor-pointer"/></label> <!></div>'), Jd = p('<button class="grid size-7 place-items-center rounded-md border border-dashed border-border text-text-muted hover:text-text-primary hover:border-text-muted cursor-pointer"><!></button>'), Qd = p('<p class="mt-3 mb-1.5 text-xs text-text-muted"> </p> <div class="flex flex-wrap gap-1.5"></div> <p class="mt-3 mb-1.5 text-xs text-text-muted"> </p> <div class="h-3 rounded-sm border border-white/10"></div> <div class="mt-2 flex flex-wrap items-center gap-1.5"><!> <!></div> <div class="mt-3 flex items-center justify-between gap-4 py-1"><span class="text-[13px] text-text-secondary"> </span> <!></div> <div class="flex items-center justify-between gap-4 py-1"><span class="text-[13px] text-text-secondary"> </span> <!></div> <div class="flex items-center justify-between gap-4 py-1"><span class="text-[13px] text-text-secondary"> </span> <!></div>', 1), Zd = p('<div><span class="text-[13px] text-text-secondary"> </span> <div class="flex items-center gap-2"><input class="font-mono text-xs w-[88px] bg-input-bg border border-input-border rounded-md px-2 h-7 text-text-primary focus:outline-none focus:border-input-focus"/> <label class="relative size-7 rounded-md border border-border overflow-hidden cursor-pointer shrink-0"><input type="color" class="absolute -inset-1 opacity-0 cursor-pointer"/></label></div></div>'), eu = p('<div class="mb-4"><p class="text-[11px] font-medium uppercase tracking-wide text-text-muted mb-1.5"> </p> <div class="rounded-lg border border-border-subtle overflow-hidden"></div></div>'), tu = p('<div class="theme-edit-toolbar mb-5 flex flex-wrap items-center gap-2 svelte-sojts0"><button class="grid size-8 place-items-center rounded-md text-text-muted hover:text-text-primary hover:bg-active cursor-pointer shrink-0"><!></button> <input class="min-w-[160px] flex-1 bg-input-bg border border-input-border rounded-md px-2.5 h-8 text-[13px] text-text-primary focus:outline-none focus:border-input-focus placeholder:text-text-muted"/> <div class="flex rounded-md border border-border-subtle p-0.5 shrink-0"><button> </button> <button> </button></div> <button class="h-8 px-3 rounded-md text-[13px] text-text-secondary hover:text-text-primary hover:bg-active cursor-pointer shrink-0"> </button> <button class="h-8 px-3.5 rounded-md text-[13px] font-medium bg-accent text-accent-fg hover:bg-accent-hover cursor-pointer shrink-0"> </button></div> <div class="mb-4"><p class="text-[11px] font-medium uppercase tracking-wide text-text-muted mb-1.5"> </p> <div class="rounded-lg border border-border-subtle p-3"><div class="flex flex-wrap gap-1.5" role="group"></div> <!></div></div> <!>', 1);
function ru(n, i) {
  Pr(i, true);
  const o = () => _t(Hr, "$t", d), x = () => _t(Ia, "$background", d), [d, u] = Rr(), y = (_, L = Ja) => {
    var Ve = Sd(), He = r(Ve);
    Jt(He, 21, () => st(L()), hn, (ne, et) => {
      var Ke = wd();
      v(() => Xr(Ke, `background:${e(et) ?? ""}`)), c(ne, Ke);
    }), t(He);
    var At = a(He, 2), gt = r(At), Fe = r(gt), ve = r(Fe, true);
    t(Fe);
    var xt = a(Fe, 2);
    {
      var Ot = (ne) => {
        var et = kd(), Ke = r(et, true);
        t(et), v((qt) => s(Ke, qt), [() => o()("Animated")]), c(ne, et);
      };
      h(xt, (ne) => {
        L().animated && ne(Ot);
      });
    }
    t(gt);
    var Mr = a(gt, 2);
    {
      var Qt = (ne) => {
        E(ne, { name: "check", size: 15, class: "text-accent shrink-0" });
      };
      h(Mr, (ne) => {
        L().id === e(j) && ne(Qt);
      });
    }
    t(At);
    var Sr = a(At, 2), ar = r(Sr);
    {
      var Te = (ne) => {
        var et = $d(), Ke = St(et), qt = r(Ke);
        E(qt, { name: "link", size: 13 }), t(Ke), yr(Ke, (me, it) => {
          var Le;
          return (Le = Ka) == null ? void 0 : Le(me, it);
        }, () => o()("Copy share code"));
        var ut = a(Ke, 2), zt = r(ut);
        E(zt, { name: "download", size: 13 }), t(ut);
        var Kt = a(ut, 2), $e = r(Kt);
        E($e, { name: "copy", size: 13 }), t(Kt), v((me, it, Le) => {
          Z(Ke, "aria-label", me), Z(ut, "aria-label", it), Z(Kt, "aria-label", Le);
        }, [() => o()("Copy share code"), () => o()("Export theme"), () => o()("Duplicate theme")]), g("click", Ke, (me) => {
          me.stopPropagation(), ud(f(L()));
        }), g("click", ut, (me) => {
          me.stopPropagation(), ad(f(L()));
        }), g("click", Kt, (me) => {
          me.stopPropagation(), we(L());
        }), c(ne, et);
      };
      h(ar, (ne) => {
        L().tokens && ne(Te);
      });
    }
    var le = a(ar, 2);
    {
      var q = (ne) => {
        var et = zd(), Ke = St(et), qt = r(Ke);
        E(qt, { name: "pencil", size: 13 }), t(Ke);
        var ut = a(Ke, 2), zt = r(ut);
        E(zt, { name: "trash", size: 13 }), t(ut), v((Kt, $e) => {
          Z(Ke, "aria-label", Kt), Z(ut, "aria-label", $e);
        }, [() => o()("Edit theme"), () => o()("Delete theme")]), g("click", Ke, (Kt) => {
          Kt.stopPropagation(), V(L());
        }), g("click", ut, (Kt) => {
          Kt.stopPropagation(), Tt(L());
        }), c(ne, et);
      };
      h(le, (ne) => {
        L().builtin || ne(q);
      });
    }
    t(Sr), t(Ve), yr(Ve, (ne) => un == null ? void 0 : un(ne)), v(() => {
      Z(Ve, "aria-pressed", L().id === e(j)), Me(Ve, 1, `depth-card group relative rounded-lg border p-3 cursor-pointer transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent
            ${L().id === e(j) ? "border-accent bg-bg-elevated" : "border-border-subtle hover:border-border"}`), s(ve, L().name);
    }), g("click", Ve, () => nt(L().id)), g("keydown", Ve, (ne) => {
      ne.target === ne.currentTarget && (ne.key === "Enter" || ne.key === " ") && (ne.preventDefault(), nt(L().id));
    }), c(_, Ve);
  }, f = (_) => ({ name: _.name, type: _.type, tokens: _.tokens, ambient: _.ambient, effect: _.effect }), $ = [{ id: "none", label: "None" }, { id: "glow", label: "Soft glow" }, { id: "marble", label: "Flowing marble" }, { id: "silk", label: "Silk" }, { id: "nebula", label: "Nebula" }, { id: "lava", label: "Lava lamp" }, { id: "caustics", label: "Caustics" }, { id: "borealis", label: "Northern lights" }, { id: "pattern", label: "Pattern" }, { id: "scene", label: "Scene" }], m = (_) => fo.includes(_), C = [{ id: "theme", label: "Theme colours" }, { id: "vaehz", label: "Vaehz" }, { id: "obsidian", label: "Obsidian" }, { id: "pearl", label: "Pearl" }, { id: "aurora", label: "Aurora" }, { id: "ember", label: "Ember" }, { id: "silk", label: "Silk" }, { id: "nebula", label: "Nebula" }, { id: "lava", label: "Lava Lamp" }, { id: "lagoon", label: "Lagoon" }, { id: "borealis", label: "Borealis" }], A = S(() => {
    var L, Ve, He;
    const _ = (L = e(w)) == null ? void 0 : L.ambient;
    return _ ? _ === "glow" || _ === "haze" ? "glow" : _ === "effect" ? ((He = (Ve = e(w)) == null ? void 0 : Ve.effect) == null ? void 0 : He.style) ?? "marble" : Vi.some((At) => At.id === _) ? "pattern" : "scene" : "none";
  }), N = (_) => ({ ..._, colors: [..._.colors], stops: [..._.stops] });
  function X(_) {
    const L = _.ambient, Ve = cc(L);
    return Ve ? { ambient: "effect", effect: N(Ve) } : L === "effect" && _.effect ? { ambient: "effect", effect: N(_.effect) } : L === "haze" ? { ambient: "glow" } : L ? { ambient: L } : {};
  }
  function Y(_) {
    const L = Is(_.name || "Custom", _.type, _.tokens);
    if (!_.ambient) return L;
    if (_.ambient === "effect") {
      const Ve = Fs(zc(_.effect));
      return Ve ? { ...L, ambient: "effect", effect: Ve } : L;
    }
    return { ...L, ambient: _.ambient };
  }
  function D(_) {
    e(w) && (_ === "none" ? e(w).ambient = void 0 : _ === "glow" ? e(w).ambient = "glow" : m(_) ? (e(w).effect ? e(w).effect.style = _ : e(w).effect = _ === "marble" ? Uo(e(w).tokens, e(w).type, _) : N(Wo[oc[_]]), e(w).ambient = "effect") : _ === "pattern" ? e(w).ambient = Vi.some((L) => L.id === e(w).ambient) ? e(w).ambient : "blueprint" : e(w).type === "dark" && (e(w).ambient = Bo.some((L) => L.id === e(w).ambient) ? e(w).ambient : "vaehz"), Pe(e(w)));
  }
  function F(_) {
    e(w) && (e(w).ambient = _, Pe(e(w)));
  }
  function K(_, L) {
    return _ === "theme" ? Uo(e(w).tokens, e(w).type, L) : Wo[_];
  }
  function be(_) {
    var At;
    const L = (At = e(w)) == null ? void 0 : At.effect;
    if (!L) return;
    const { colors: Ve, stops: He } = K(_, L.style);
    L.colors = [...Ve], L.stops = [...He], Pe(e(w));
  }
  function ue(_, L) {
    var He;
    const Ve = yt(L);
    !((He = e(w)) != null && He.effect) || !Ve || (e(w).effect.colors[_] = Ve.toUpperCase(), Pe(e(w)));
  }
  function U() {
    var L;
    const _ = (L = e(w)) == null ? void 0 : L.effect;
    !_ || _.colors.length >= Ua.colors.max || (_.colors.push(_.colors[_.colors.length - 1]), _.stops = Yo(_.colors.length), Pe(e(w)));
  }
  function Ae(_) {
    var Ve;
    const L = (Ve = e(w)) == null ? void 0 : Ve.effect;
    !L || L.colors.length <= Ua.colors.min || (L.colors.splice(_, 1), L.stops = Yo(L.colors.length), Pe(e(w)));
  }
  function Ie(_, L) {
    var Ve;
    (Ve = e(w)) != null && Ve.effect && (e(w).effect[_] = L, Pe(e(w)));
  }
  const pe = (_) => `linear-gradient(90deg, ${_.colors.map((L, Ve) => `${L} ${Math.round(_.stops[Ve] * 100)}%`).join(", ")})`;
  let R = M(Yr([])), j = M("default"), w = M(null), z = M(false);
  const b = "appearance.theme_filter";
  let P = M(Yr(ae()));
  function ae() {
    try {
      const _ = localStorage.getItem(b);
      if (_ === "all" || jo.some((L) => L.id === _)) return _;
    } catch {
    }
    return "all";
  }
  function se(_) {
    l(P, _, true);
    try {
      localStorage.setItem(b, _);
    } catch {
    }
  }
  const te = S(() => jo.map((_) => ({ ..._, entries: e(R).filter((L) => L.category === _.id) }))), je = S(() => [{ id: "all", label: "All", count: e(R).length }, ...e(te).filter((_) => _.entries.length > 0 || _.id === "custom").map((_) => ({ id: _.id, label: _.label, count: _.entries.length }))]), fe = S(() => e(je).some((_) => _.id === e(P)) ? e(P) : "all"), ct = S(() => e(fe) === "all" ? e(te).filter((_) => _.entries.length > 0) : e(te).filter((_) => _.id === e(fe)));
  let Oe = M(true), Ye = M(false), at = M(true);
  const _e = hr.subscribe((_) => {
    l(Oe, _["appearance.panel_depth"] !== false), l(Ye, !!_["appearance.panel_texture"]), l(at, _["appearance.fx"] !== false);
  });
  function O(_) {
    l(at, _, true), hr.set_value("appearance.fx", _);
  }
  function ee(_) {
    l(Oe, _, true), hr.set_value("appearance.panel_depth", _);
  }
  function re(_) {
    l(Ye, _, true), hr.set_value("appearance.panel_texture", _);
  }
  function Ue() {
    return [...ai().entries()].map(([_, L]) => ({ id: _, name: L.name, type: L.type, tokens: L.tokens, builtin: ac.has(_), animated: Oo(L.ambient), category: rc(_), ambient: L.ambient, effect: L.effect }));
  }
  Ba(async () => {
    l(R, Ue(), true), l(j, await ec("default"), true);
  }), pn(() => {
    e(w) && dt(), _e();
  });
  function st(_) {
    const L = _.tokens;
    return L ? [L.bg, L.elevated, L.accent, L.text] : ["#0D0D0D", "#141414", "#FFFFFF", "#F5F5F7"];
  }
  function dt() {
    const _ = ai().get(e(j));
    _ && Fo.set(_), tc(e(j));
  }
  function Pe(_) {
    const L = Y(_);
    Fo.preview(L), ic(L);
  }
  async function nt(_) {
    l(j, _, true), await hr.apply_theme(_);
  }
  async function Pt() {
    if (!e(z)) {
      l(z, true);
      try {
        const _ = await nd();
        if (!_) return;
        l(R, Ue(), true), l(j, _, true), e(fe) !== "all" && se("custom");
      } finally {
        l(z, false);
      }
    }
  }
  let xe = M(false), We = M(""), vt = M(false);
  const rt = S(() => e(We).trim() ? uo(e(We)) : null);
  async function ce() {
    if (l(xe, !e(xe)), !!e(xe)) {
      l(We, "");
      try {
        const _ = await navigator.clipboard.readText();
        _ && uo(_) && l(We, _.trim(), true);
      } catch {
      }
    }
  }
  async function Ut() {
    if (!(!e(rt) || e(vt))) {
      l(vt, true);
      try {
        const _ = await pd(e(We));
        if (!_) return;
        l(R, Ue(), true), l(j, _, true), l(xe, false), l(We, ""), e(fe) !== "all" && se("custom");
      } finally {
        l(vt, false);
      }
    }
  }
  function Rt(_) {
    _.focus();
  }
  function Ge() {
    l(w, { id: null, name: "Custom Theme", type: "dark", tokens: { ...Do } }, true), Pe(e(w));
  }
  function we(_) {
    l(w, { id: null, name: `${_.name} Copy`, type: _.type, tokens: { ..._.tokens ?? Do }, ...X(_) }, true), Pe(e(w));
  }
  function V(_) {
    _.tokens && (l(w, { id: _.id, name: _.name, type: _.type, tokens: { ..._.tokens }, ...X(_) }, true), Pe(e(w)));
  }
  function yt(_) {
    const L = _.trim();
    return /^#[0-9a-fA-F]{6}$/.test(L) ? L : /^#[0-9a-fA-F]{3}$/.test(L) ? `#${L.slice(1).split("").map((Ve) => Ve + Ve).join("")}` : null;
  }
  function It(_, L) {
    if (!e(w)) return;
    const Ve = yt(L);
    Ve && (e(w).tokens[_] = Ve, Pe(e(w)));
  }
  function er(_) {
    e(w) && (e(w).type = _, _ === "light" && e(A) === "scene" && (e(w).ambient = void 0), Pe(e(w)));
  }
  function Ht(_) {
    e(w) && (e(w).name = _, Pe(e(w)));
  }
  function $t() {
    l(w, null), dt();
  }
  function Ct(_) {
    var gt;
    const L = _.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "theme", Ve = ai();
    let He = L, At = 2;
    for (; Ve.has(He) && He !== ((gt = e(w)) == null ? void 0 : gt.id); ) He = `${L}-${At++}`;
    return He;
  }
  async function bt() {
    if (!e(w)) return;
    const _ = e(w).id ?? Ct(e(w).name), L = Y(e(w));
    Ns(_, L), await js(_, L), hr.register_user_theme(_, L), await hr.apply_theme(_), l(j, _, true), l(R, Ue(), true), e(fe) !== "all" && se("custom"), l(w, null);
  }
  async function Tt(_) {
    _.builtin || confirm(o()('Delete theme "{name}"?', { name: _.name })) && (await sc(_.id), hr.unregister_theme(_.id), e(j) === _.id && await nt("default"), l(R, Ue(), true));
  }
  var Vt = ca(), ge = St(Vt);
  {
    var H = (_) => {
      var L = Ud(), Ve = St(L), He = r(Ve), At = r(He, true);
      t(He);
      var gt = a(He, 2), Fe = r(gt), ve = r(Fe);
      {
        var xt = (oe) => {
          vr(oe, { size: 13 });
        }, Ot = (oe) => {
          E(oe, { name: "folder-open", size: 15 });
        };
        h(ve, (oe) => {
          e(z) ? oe(xt) : oe(Ot, -1);
        });
      }
      var Mr = a(ve);
      t(Fe);
      var Qt = a(Fe, 2), Sr = r(Qt);
      E(Sr, { name: "clipboard", size: 15 });
      var ar = a(Sr);
      t(Qt);
      var Te = a(Qt, 2), le = r(Te);
      E(le, { name: "plus", size: 15 });
      var q = a(le);
      t(Te), t(gt), t(Ve);
      var ne = a(Ve, 2);
      {
        var et = (oe) => {
          var Je = Td(), Ce = r(Je), Qe = r(Ce, true);
          t(Ce);
          var de = a(Ce, 2), Se = r(de, true);
          t(de);
          var Be = a(de, 2), lt = r(Be);
          la(lt), yr(lt, (Zt) => Rt == null ? void 0 : Rt(Zt)), Mi(() => ma(lt, () => e(We), (Zt) => l(We, Zt)));
          var pt = a(lt, 2), Lt = r(pt, true);
          t(pt);
          var kt = a(pt, 2), tr = r(kt);
          {
            var Cr = (Zt) => {
              vr(Zt, { size: 13 });
            };
            h(tr, (Zt) => {
              e(vt) && Zt(Cr);
            });
          }
          var Ir = a(tr);
          t(kt), t(Be);
          var Lr = a(Be, 2);
          {
            var cr = (Zt) => {
              var wr = Md(), $r = St(wr), zr = r($r);
              Jt(zr, 21, () => [e(rt).tokens.bg, e(rt).tokens.elevated, e(rt).tokens.accent, e(rt).tokens.text], hn, (Ur, sa) => {
                var ka = Cd();
                v(() => Xr(ka, `background:${e(sa) ?? ""}`)), c(Ur, ka);
              }), t(zr);
              var ia = a(zr, 2), oa = r(ia, true);
              t(ia);
              var Dr = a(ia, 2), Nr = r(Dr, true);
              t(Dr);
              var Zr = a(Dr, 2);
              {
                var fa = (Ur) => {
                  var sa = Ad(), ka = r(sa, true);
                  t(sa), v((Ta) => s(ka, Ta), [() => o()("Animated")]), c(Ur, sa);
                }, za = S(() => Oo(e(rt).ambient));
                h(Zr, (Ur) => {
                  e(za) && Ur(fa);
                });
              }
              t($r);
              var Sa = a($r, 2);
              {
                var gr = (Ur) => {
                  var sa = Ed(), ka = r(sa, true);
                  t(sa), v((Ta) => s(ka, Ta), [() => o()("Its animated background needs a newer version of Madium, so you'll get the colours only.")]), c(Ur, sa);
                };
                h(Sa, (Ur) => {
                  e(rt).missing_ambient && Ur(gr);
                });
              }
              v((Ur) => {
                s(oa, e(rt).name), s(Nr, Ur);
              }, [() => e(rt).type === "light" ? o()("Light") : o()("Dark")]), c(Zt, wr);
            }, Ft = (Zt) => {
              var wr = Pd(), $r = r(wr, true);
              t(wr), v((zr) => s($r, zr), [() => o()("That isn't a valid theme code. Make sure you copied all of it.")]), c(Zt, wr);
            }, dr = S(() => e(We).trim());
            h(Lr, (Zt) => {
              e(rt) ? Zt(cr) : e(dr) && Zt(Ft, 1);
            });
          }
          t(Je), v((Zt, wr, $r, zr) => {
            s(Qe, Zt), s(Se, wr), s(Lt, $r), kt.disabled = !e(rt) || e(vt), s(Ir, ` ${zr ?? ""}`);
          }, [() => o()("Add a theme from a share code"), () => o()("Paste a code someone shared with you."), () => o()("Cancel"), () => o()("Add theme")]), g("keydown", lt, (Zt) => {
            Zt.key === "Enter" && Ut(), Zt.key === "Escape" && l(xe, false);
          }), g("click", pt, () => l(xe, false)), g("click", kt, Ut), c(oe, Je);
        };
        h(ne, (oe) => {
          e(xe) && oe(et);
        });
      }
      var Ke = a(ne, 2);
      Jt(Ke, 21, () => e(je), (oe) => oe.id, (oe, Je) => {
        var Ce = Ld(), Qe = r(Ce), de = a(Qe), Se = r(de, true);
        t(de), t(Ce), v((Be) => {
          Z(Ce, "aria-pressed", e(fe) === e(Je).id), Me(Ce, 1, `flex h-7 items-center gap-1.5 rounded-full border px-3 text-[12px] font-medium transition-colors cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent
                    ${e(fe) === e(Je).id ? "border-accent-border bg-accent-soft text-text-primary" : "border-border-subtle text-text-muted hover:border-border hover:text-text-primary"}`), s(Qe, `${Be ?? ""} `), Me(de, 1, `text-[11px] tabular-nums ${e(fe) === e(Je).id ? "text-text-secondary" : "text-text-muted"}`), s(Se, e(Je).count);
        }, [() => o()(e(Je).label)]), g("click", Ce, () => se(e(Je).id)), c(oe, Ce);
      }), t(Ke);
      var qt = a(Ke, 2);
      Jt(qt, 17, () => e(ct), (oe) => oe.id, (oe, Je) => {
        var Ce = jd(), Qe = r(Ce);
        {
          var de = (pt) => {
            var Lt = Rd(), kt = r(Lt, true);
            t(Lt), v((tr) => s(kt, tr), [() => o()(e(Je).label)]), c(pt, Lt);
          };
          h(Qe, (pt) => {
            e(fe) === "all" && pt(de);
          });
        }
        var Se = a(Qe, 2);
        {
          var Be = (pt) => {
            var Lt = Id(), kt = r(Lt, true);
            t(Lt), v((tr) => s(kt, tr), [() => e(Je).id === "custom" ? o()("Themes you make or import show up here.") : o()("No themes here yet.")]), c(pt, Lt);
          }, lt = (pt) => {
            var Lt = Nd();
            Jt(Lt, 21, () => e(Je).entries, (kt) => kt.id, (kt, tr) => {
              y(kt, () => e(tr));
            }), t(Lt), yr(Lt, (kt, tr) => Ma == null ? void 0 : Ma(kt, tr), () => ({ items: ":scope > [role='button']", inset: -1 })), c(pt, Lt);
          };
          h(Se, (pt) => {
            e(Je).entries.length === 0 ? pt(Be) : pt(lt, -1);
          });
        }
        t(Ce), v((pt) => Z(Ce, "aria-label", pt), [() => o()(e(Je).label)]), c(oe, Ce);
      });
      var ut = a(qt, 2), zt = r(ut), Kt = r(zt, true);
      t(zt);
      var $e = a(zt, 2);
      {
        var me = (oe) => {
          var Je = Od(), Ce = St(Je), Qe = r(Ce), de = a(Qe, 2), Se = r(de, true);
          t(de);
          var Be = a(de, 2), lt = r(Be, true);
          t(Be), t(Ce);
          var pt = a(Ce, 2), Lt = r(pt), kt = r(Lt, true);
          t(Lt);
          var tr = a(Lt, 2);
          {
            let Dr = S(() => Math.round(x().imageOpacity * 100));
            rn(tr, { get value() {
              return e(Dr);
            }, min: 0, max: 100, step: 5, unit: "%", oninput: (Nr) => Ia.set_image_opacity(Number(Nr.currentTarget.value) / 100), class: "w-44" });
          }
          t(pt);
          var Cr = a(pt, 2), Ir = r(Cr), Lr = r(Ir, true);
          t(Ir);
          var cr = a(Ir, 2);
          {
            let Dr = S(() => Math.round(x().opacity * 100));
            rn(cr, { get value() {
              return e(Dr);
            }, min: 30, max: 100, step: 5, unit: "%", oninput: (Nr) => Ia.set_opacity(Number(Nr.currentTarget.value) / 100), class: "w-44" });
          }
          t(Cr);
          var Ft = a(Cr, 2), dr = r(Ft), Zt = r(dr, true);
          t(dr);
          var wr = a(dr, 2);
          rn(wr, { get value() {
            return x().blur;
          }, min: 0, max: 24, step: 1, unit: "px", oninput: (Dr) => Ia.set_blur(Number(Dr.currentTarget.value)), class: "w-44" }), t(Ft);
          var $r = a(Ft, 2), zr = r($r), ia = r(zr, true);
          t(zr);
          var oa = a(zr, 2);
          Jt(oa, 20, () => lc, (Dr) => Dr, (Dr, Nr) => {
            var Zr = Fd(), fa = r(Zr, true);
            t(Zr), v(() => {
              Me(Zr, 1, `h-7 px-2 rounded-md text-xs capitalize cursor-pointer ${x().fit === Nr ? "bg-bg-elevated text-text-primary" : "text-text-muted hover:bg-active hover:text-text-primary"}`), s(fa, Nr);
            }), g("click", Zr, () => Ia.set_fit(Nr)), c(Dr, Zr);
          }), t(oa), t($r), v((Dr, Nr, Zr, fa, za, Sa) => {
            Xr(Qe, x().url ? `background-image:url("${x().url}")` : ""), s(Se, Dr), s(lt, Nr), s(kt, Zr), s(Lr, fa), s(Zt, za), s(ia, Sa);
          }, [() => o()("Change"), () => o()("Remove"), () => o()("Image opacity"), () => o()("Background tint"), () => o()("Blur"), () => o()("Fit")]), g("click", de, () => Ia.choose()), g("click", Be, () => Ia.clear()), c(oe, Je);
        }, it = (oe) => {
          var Je = Dd(), Ce = St(Je), Qe = r(Ce);
          E(Qe, { name: "palette", size: 15 });
          var de = a(Qe);
          t(Ce);
          var Se = a(Ce, 2), Be = r(Se, true);
          t(Se), v((lt, pt) => {
            s(de, ` ${lt ?? ""}`), s(Be, pt);
          }, [() => o()("Choose image / GIF"), () => o()("Use a custom image or GIF as the app background.")]), g("click", Ce, () => Ia.choose()), c(oe, Je);
        };
        h($e, (oe) => {
          x().enabled ? oe(me) : oe(it, -1);
        });
      }
      t(ut);
      var Le = a(ut, 2), De = r(Le), qe = r(De, true);
      t(De);
      var tt = a(De, 2), Et = r(tt), Xe = r(Et), B = r(Xe, true);
      t(Xe);
      var Re = a(Xe, 2), I = r(Re, true);
      t(Re), t(Et);
      var T = a(Et, 2);
      an(T, { get checked() {
        return e(Oe);
      }, onchange: ee }), t(tt);
      var Q = a(tt, 2), ze = r(Q), ot = r(ze), ht = r(ot, true);
      t(ot);
      var mt = a(ot, 2), wt = r(mt, true);
      t(mt), t(ze);
      var Dt = a(ze, 2);
      an(Dt, { get checked() {
        return e(Ye);
      }, onchange: re }), t(Q);
      var Nt = a(Q, 2), Gt = r(Nt), nr = r(Gt), W = r(nr, true);
      t(nr);
      var he = a(nr, 2), ie = r(he, true);
      t(he), t(Gt);
      var G = a(Gt, 2);
      an(G, { get checked() {
        return e(at);
      }, onchange: O }), t(Nt), t(Le);
      var Ee = a(Le, 2);
      _d(Ee, {});
      var ye = a(Ee, 2);
      yd(ye, {}), v((oe, Je, Ce, Qe, de, Se, Be, lt, pt, Lt, kt, tr, Cr) => {
        s(At, oe), Fe.disabled = e(z), s(Mr, ` ${Je ?? ""}`), Z(Qt, "aria-expanded", e(xe)), Me(Qt, 1, `flex items-center gap-1.5 h-8 px-3 rounded-md text-[13px] font-medium cursor-pointer ${e(xe) ? "bg-active text-text-primary" : "bg-bg-elevated text-text-secondary hover:bg-active hover:text-text-primary"}`), s(ar, ` ${Ce ?? ""}`), s(q, ` ${Qe ?? ""}`), Z(Ke, "aria-label", de), s(Kt, Se), s(qe, Be), s(B, lt), s(I, pt), s(ht, Lt), s(wt, kt), s(W, tr), s(ie, Cr);
      }, [() => o()("Pick a theme or build your own."), () => o()("Import"), () => o()("Paste code"), () => o()("New theme"), () => o()("Theme categories"), () => o()("Background"), () => o()("Depth & texture"), () => o()("Panel depth"), () => o()("Subtle shadows and highlights so panels feel less flat."), () => o()("Logo texture"), () => o()("A faint, tiled Madium watermark behind the app."), () => o()("Interface effects"), () => o()("Spotlight cards, click sparks and gliding highlights. Off for the classic look.")]), g("click", Fe, Pt), g("click", Qt, ce), g("click", Te, Ge), c(_, L);
    }, ke = (_) => {
      var L = tu(), Ve = St(L), He = r(Ve), At = r(He);
      E(At, { name: "arrow-left", size: 16 }), t(He);
      var gt = a(He, 2);
      la(gt);
      var Fe = a(gt, 2), ve = r(Fe), xt = r(ve, true);
      t(ve);
      var Ot = a(ve, 2), Mr = r(Ot, true);
      t(Ot), t(Fe);
      var Qt = a(Fe, 2), Sr = r(Qt, true);
      t(Qt);
      var ar = a(Qt, 2), Te = r(ar, true);
      t(ar), t(Ve);
      var le = a(Ve, 2), q = r(le), ne = r(q, true);
      t(q);
      var et = a(q, 2), Ke = r(et);
      Jt(Ke, 21, () => $, (Le) => Le.id, (Le, De) => {
        var qe = Bd(), tt = r(qe, true);
        t(qe), v((Et) => {
          Z(qe, "aria-pressed", e(A) === e(De).id), qe.disabled = e(De).id === "scene" && e(w).type === "light", Me(qe, 1, `flex h-7 items-center rounded-full border px-3 text-[12px] font-medium transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-40
                            ${e(A) === e(De).id ? "border-accent-border bg-accent-soft text-text-primary" : "border-border-subtle text-text-muted hover:border-border hover:text-text-primary"}`), s(tt, Et);
        }, [() => o()(e(De).label)]), g("click", qe, () => D(e(De).id)), c(Le, qe);
      }), t(Ke);
      var qt = a(Ke, 2);
      {
        var ut = (Le) => {
          var De = Wd(), qe = r(De, true);
          t(De), v((tt) => s(qe, tt), [() => o()("Soft glows drifting slowly over your background colour.")]), c(Le, De);
        }, zt = (Le) => {
          var De = Hd(), qe = St(De);
          Jt(qe, 21, () => Bo, (Xe) => Xe.id, (Xe, B) => {
            var Re = Yd(), I = r(Re, true);
            t(Re), v(() => {
              Z(Re, "aria-pressed", e(w).ambient === e(B).id), Me(Re, 1, `h-7 rounded-md px-2.5 text-[12px] cursor-pointer ${e(w).ambient === e(B).id ? "bg-active text-text-primary" : "text-text-muted hover:bg-active hover:text-text-primary"}`), s(I, e(B).label);
            }), g("click", Re, () => F(e(B).id)), c(Xe, Re);
          }), t(qe);
          var tt = a(qe, 2), Et = r(tt, true);
          t(tt), v((Xe) => s(Et, Xe), [() => o()("Scenes are Madium's built-in animations. Your colours are used for everything else.")]), c(Le, De);
        }, Kt = (Le) => {
          var De = qd(), qe = St(De);
          Jt(qe, 21, () => Vi, (Xe) => Xe.id, (Xe, B) => {
            var Re = Vd(), I = r(Re, true);
            t(Re), v((T) => {
              Z(Re, "aria-pressed", e(w).ambient === e(B).id), Me(Re, 1, `h-7 rounded-md px-2.5 text-[12px] cursor-pointer ${e(w).ambient === e(B).id ? "bg-active text-text-primary" : "text-text-muted hover:bg-active hover:text-text-primary"}`), s(I, T);
            }, [() => o()(e(B).label)]), g("click", Re, () => F(e(B).id)), c(Xe, Re);
          }), t(qe);
          var tt = a(qe, 2), Et = r(tt, true);
          t(tt), v((Xe) => s(Et, Xe), [() => o()("Still backgrounds drawn in your theme's own colours.")]), c(Le, De);
        }, $e = (Le) => {
          const De = S(() => e(w).effect);
          var qe = Qd(), tt = St(qe), Et = r(tt, true);
          t(tt);
          var Xe = a(tt, 2);
          Jt(Xe, 21, () => C, (ye) => ye.id, (ye, oe) => {
            const Je = S(() => K(e(oe).id, e(De).style));
            var Ce = Gd(), Qe = r(Ce), de = a(Qe);
            t(Ce), v((Se, Be) => {
              Xr(Qe, `background:${Se ?? ""}`), s(de, ` ${Be ?? ""}`);
            }, [() => pe(e(Je)), () => e(oe).id === "theme" ? o()(e(oe).label) : e(oe).label]), g("click", Ce, () => be(e(oe).id)), c(ye, Ce);
          }), t(Xe);
          var B = a(Xe, 2), Re = r(B, true);
          t(B);
          var I = a(B, 2), T = a(I, 2), Q = r(T);
          Jt(Q, 17, () => e(De).colors, hn, (ye, oe, Je) => {
            var Ce = Xd(), Qe = r(Ce), de = r(Qe);
            la(de), t(Qe);
            var Se = a(Qe, 2);
            {
              var Be = (lt) => {
                var pt = Kd(), Lt = r(pt);
                E(Lt, { name: "x", size: 9 }), t(pt), v((kt) => Z(pt, "aria-label", kt), [() => o()("Remove colour")]), g("click", pt, () => Ae(Je)), c(lt, pt);
              };
              h(Se, (lt) => {
                e(De).colors.length > Ua.colors.min && lt(Be);
              });
            }
            t(Ce), v((lt) => {
              Xr(Qe, `background:${e(oe) ?? ""}`), Pn(de, e(oe)), Z(de, "aria-label", lt);
            }, [() => o()("Colour {n}", { n: Je + 1 })]), g("input", de, (lt) => ue(Je, lt.currentTarget.value)), c(ye, Ce);
          });
          var ze = a(Q, 2);
          {
            var ot = (ye) => {
              var oe = Jd(), Je = r(oe);
              E(Je, { name: "plus", size: 13 }), t(oe), v((Ce) => Z(oe, "aria-label", Ce), [() => o()("Add colour")]), g("click", oe, U), c(ye, oe);
            };
            h(ze, (ye) => {
              e(De).colors.length < Ua.colors.max && ye(ot);
            });
          }
          t(T);
          var ht = a(T, 2), mt = r(ht), wt = r(mt, true);
          t(mt);
          var Dt = a(mt, 2);
          {
            let ye = S(() => Math.round(e(De).speed * 100)), oe = S(() => Math.round(Ua.speed.min * 100)), Je = S(() => Math.round(Ua.speed.max * 100));
            rn(Dt, { get value() {
              return e(ye);
            }, get min() {
              return e(oe);
            }, get max() {
              return e(Je);
            }, step: 10, unit: "%", oninput: (Ce) => Ie("speed", Number(Ce.currentTarget.value) / 100), class: "w-44" });
          }
          t(ht);
          var Nt = a(ht, 2), Gt = r(Nt), nr = r(Gt, true);
          t(Gt);
          var W = a(Gt, 2);
          {
            let ye = S(() => Math.round(e(De).scale * 100)), oe = S(() => Math.round(Ua.scale.min * 100)), Je = S(() => Math.round(Ua.scale.max * 100));
            rn(W, { get value() {
              return e(ye);
            }, get min() {
              return e(oe);
            }, get max() {
              return e(Je);
            }, step: 10, unit: "%", oninput: (Ce) => Ie("scale", Number(Ce.currentTarget.value) / 100), class: "w-44" });
          }
          t(Nt);
          var he = a(Nt, 2), ie = r(he), G = r(ie, true);
          t(ie);
          var Ee = a(ie, 2);
          {
            let ye = S(() => Math.round(e(De).opacity * 100)), oe = S(() => Math.round(Ua.opacity.min * 100)), Je = S(() => Math.round(Ua.opacity.max * 100));
            rn(Ee, { get value() {
              return e(ye);
            }, get min() {
              return e(oe);
            }, get max() {
              return e(Je);
            }, step: 5, unit: "%", oninput: (Ce) => Ie("opacity", Number(Ce.currentTarget.value) / 100), class: "w-44" });
          }
          t(he), v((ye, oe, Je, Ce, Qe, de) => {
            s(Et, ye), s(Re, oe), Xr(I, `background:${Je ?? ""}`), s(wt, Ce), s(nr, Qe), s(G, de);
          }, [() => o()("Start from"), () => o()("Colours"), () => pe(e(De)), () => o()("Speed"), () => e(De).style === "marble" ? o()("Swirl size") : o()("Size"), () => o()("Strength")]), c(Le, qe);
        }, me = S(() => m(e(A)) && e(w).effect);
        h(qt, (Le) => {
          e(A) === "glow" ? Le(ut) : e(A) === "scene" ? Le(zt, 1) : e(A) === "pattern" ? Le(Kt, 2) : e(me) && Le($e, 3);
        });
      }
      t(et), t(le);
      var it = a(le, 2);
      Jt(it, 17, () => nc, (Le) => Le.label, (Le, De) => {
        var qe = eu(), tt = r(qe), Et = r(tt, true);
        t(tt);
        var Xe = a(tt, 2);
        Jt(Xe, 23, () => e(De).tokens, (B) => B.key, (B, Re, I) => {
          var T = Zd(), Q = r(T), ze = r(Q, true);
          t(Q);
          var ot = a(Q, 2), ht = r(ot);
          la(ht);
          var mt = a(ht, 2), wt = r(mt);
          la(wt), t(mt), t(ot), t(T), v((Dt) => {
            Me(T, 1, `flex items-center justify-between px-3 h-11 ${e(I) > 0 ? "border-t border-border-subtle" : ""}`), s(ze, Dt), Pn(ht, e(w).tokens[e(Re).key]), Xr(mt, `background:${e(w).tokens[e(Re).key] ?? ""}`), Pn(wt, e(w).tokens[e(Re).key]);
          }, [() => o()(e(Re).label)]), $a("blur", ht, (Dt) => {
            var nr;
            const Nt = ((nr = e(w)) == null ? void 0 : nr.tokens[e(Re).key]) ?? "", Gt = yt(Dt.currentTarget.value);
            Gt ? (It(e(Re).key, Gt), Dt.currentTarget.value = Gt) : Dt.currentTarget.value = Nt;
          }), g("input", wt, (Dt) => It(e(Re).key, Dt.currentTarget.value)), c(B, T);
        }), t(Xe), t(qe), v((B) => s(Et, B), [() => o()(e(De).label)]), c(Le, qe);
      }), v((Le, De, qe, tt, Et, Xe, B, Re) => {
        Z(He, "aria-label", Le), Pn(gt, e(w).name), Z(gt, "placeholder", De), Me(ve, 1, `px-2.5 h-7 rounded text-xs cursor-pointer ${e(w).type === "dark" ? "bg-bg-elevated text-text-primary" : "text-text-muted hover:text-text-primary"}`), s(xt, qe), Me(Ot, 1, `px-2.5 h-7 rounded text-xs cursor-pointer ${e(w).type === "light" ? "bg-bg-elevated text-text-primary" : "text-text-muted hover:text-text-primary"}`), s(Mr, tt), s(Sr, Et), s(Te, Xe), s(ne, B), Z(Ke, "aria-label", Re);
      }, [() => o()("Back"), () => o()("Theme name"), () => o()("Dark"), () => o()("Light"), () => o()("Cancel"), () => o()("Save"), () => o()("Animated background"), () => o()("Animated background")]), g("click", He, $t), g("input", gt, (Le) => Ht(Le.currentTarget.value)), g("click", ve, () => er("dark")), g("click", Ot, () => er("light")), g("click", Qt, $t), g("click", ar, bt), c(_, L);
    };
    h(ge, (_) => {
      e(w) ? _(ke, -1) : _(H);
    });
  }
  c(n, Vt), Tr(), u();
}
Jr(["click", "keydown", "input"]);
const as = "glide", au = ".fx-glide{position:absolute;pointer-events:none;will-change:transform}", ns = "position:absolute;pointer-events:none;margin:0;padding:0;", is = 2, os = 2, ss = 120, ls = 0.4, ri = 0.5;
function nu() {
  if (typeof document > "u" || document.head.querySelector(`style[data-fx="${as}"]`)) return;
  const n = document.createElement("style");
  n.dataset.fx = as, n.textContent = au, document.head.prepend(n);
}
const tn = (n) => Math.round(n * 100) / 100, bi = (n, i, o) => n + (i - n) * o, hi = (n, i, o) => ({ x: bi(n.x, i.x, o), y: bi(n.y, i.y, o), w: bi(n.w, i.w, o), h: bi(n.h, i.h, o) }), cs = (n, i) => Math.abs(n.x - i.x) <= ri && Math.abs(n.y - i.y) <= ri && Math.abs(n.w - i.w) <= ri && Math.abs(n.h - i.h) <= ri, Xi = (n) => n.getClientRects().length > 0, ds = (n, i) => {
  if (i <= 0 || n <= 0) return 1;
  const o = n / i;
  return Math.abs(o - 1) > 0.01 ? o : 1;
}, al = /^cubic-bezier\(\s*([-+\d.e]+)\s*,\s*([-+\d.e]+)\s*,\s*([-+\d.e]+)\s*,\s*([-+\d.e]+)\s*\)$/i, us = /* @__PURE__ */ new Map();
function iu(n) {
  const i = us.get(n);
  if (i) return i;
  let o = { over: 0, under: 0 };
  const x = al.exec(n.trim());
  if (x) {
    const d = Number(x[2]), u = Number(x[4]);
    let y = 1, f = 0;
    for (let $ = 1; $ < 64; $++) {
      const m = $ / 64, C = 1 - m, A = 3 * C * C * m * d + 3 * C * m * m * u + m * m * m;
      A > y && (y = A), A < f && (f = A);
    }
    o = { over: y - 1 > 1e-3 ? y - 1 : 0, under: -f > 1e-3 ? -f : 0 };
  }
  return us.set(n, o), o;
}
function ou(n) {
  const i = al.exec(n.trim());
  if (!i) return n;
  const o = (x) => Math.min(1, Math.max(0, Number(x)));
  return `cubic-bezier(${i[1]}, ${o(i[2])}, ${i[3]}, ${o(i[4])})`;
}
const su = () => (Ho[si.runtime.id] ?? Ho.smooth).ease;
function ya(n, i) {
  let o = i, x = i.key, d = false, u = null, y = null, f = null, $ = null;
  const m = /* @__PURE__ */ new Set();
  let C = 0, A = 0, N = false, X = "", Y = "", D = false, F = false;
  const K = () => Math.max(1, o.bar ?? 24), be = (O) => {
    const ee = O.kind === "bar" ? "rounded-r-full bg-text-primary" : O.kind === "line" ? "bg-text-primary" : O.cls ?? "";
    return `fx-glide fx-glide-${O.kind} ${ee}`.trim();
  }, ue = () => {
    try {
      return o.find(n);
    } catch {
      return null;
    }
  }, U = (O) => {
    const ee = n.getBoundingClientRect(), re = O.getBoundingClientRect(), Ue = ds(ee.width, n.offsetWidth), st = ds(ee.height, n.offsetHeight);
    return { x: (re.left - ee.left) / Ue - n.clientLeft + n.scrollLeft, y: (re.top - ee.top) / st - n.clientTop + n.scrollTop, w: re.width / Ue, h: re.height / st };
  }, Ae = (O) => {
    if (o.kind === "bar") {
      const ee = K();
      return { x: O.x, y: O.y + O.h / 2 - ee / 2, w: is, h: ee };
    }
    return o.kind === "line" ? { x: O.x, y: 0, w: O.w, h: os } : O;
  }, Ie = (O) => {
    const ee = tn(O.x), re = tn(O.y);
    return o.kind === "bar" ? `width:${is}px;height:${K()}px;left:0;top:0;z-index:1;transform:translate(${ee}px,${re}px)` : o.kind === "line" ? `height:${os}px;width:1px;left:0;bottom:0;z-index:10;transform-origin:0 0;transform:translateX(${ee}px) scaleX(${tn(Math.max(0, O.w))})` : `left:0;top:0;z-index:-1;width:${tn(Math.max(0, O.w))}px;height:${tn(Math.max(0, O.h))}px;transform:translate(${ee}px,${re}px)`;
  }, pe = (O, ee) => {
    const re = tn(O.x), Ue = tn(O.y);
    return o.kind === "bar" ? { transform: `translate(${re}px,${Ue}px) scaleY(${ee})` } : o.kind === "line" ? { transform: `translateX(${re}px) scaleX(${tn(Math.max(0, O.w))})` } : { transform: `translate(${re}px,${Ue}px)`, width: `${tn(Math.max(0, O.w))}px`, height: `${tn(Math.max(0, O.h))}px` };
  }, R = (O, ee = false) => {
    u && (u.style.cssText = ns + Ie(O) + (ee ? ";opacity:0" : ""));
  }, j = () => {
    f == null || f.cancel(), f = null;
  }, w = (O, ee, re) => {
    if (!u || ee <= 0 || typeof u.animate != "function") return;
    const Ue = u.animate(O, { duration: ee, easing: re });
    Ue.onfinish = () => {
      f === Ue && (f = null);
    }, f = Ue;
  }, z = () => {
    if (!u) return 0;
    const O = parseFloat(getComputedStyle(u).opacity);
    return Number.isFinite(O) ? O : 1;
  }, b = (O, ee, re) => {
    const { over: Ue, under: st } = iu(re);
    if (!Ue && !st) return true;
    const dt = O.length - 1, Pe = [];
    Ue && Pe.push([hi(O[dt - 1], O[dt], 1 + Ue / (1 - ee[dt - 1])), O[dt]]), st && Pe.push([hi(O[1], O[0], 1 + st / ee[1]), O[0]]);
    const nt = getComputedStyle(n), Pt = nt.overflowX !== "visible" && nt.overflowX !== "clip", xe = nt.overflowY !== "visible" && nt.overflowY !== "clip";
    return Pe.every(([We, vt]) => We.w >= vt.w / 2 && We.h >= vt.h / 2 && (!Pt || We.x >= -1 && We.x + We.w <= n.scrollWidth + 1) && (!xe || We.y >= -1 && We.y + We.h <= n.scrollHeight + 1));
  }, P = (O) => {
    const ee = z();
    j(), y = O, R(O), ee < 0.99 && w([{ opacity: ee }, { opacity: 1 }], ss, "ease-out");
  }, ae = () => {
    if (!u || !y) return;
    const O = Xi(n) ? Ae(U(u)) : y, ee = z();
    j(), y = null, R(O, true), ee > 0.01 && w([{ opacity: ee }, { opacity: 0 }], ss, "ease-out");
  }, se = (O, ee) => {
    if (!u) return;
    const re = Ae(U(u)), Ue = z(), st = si.runtime, dt = ee ? st.durFast : st.durSlow;
    if (j(), y = O, R(O), cs(re, O) && Ue >= 0.99) return;
    let Pe = [re, O], nt = [0, 1], Pt = false;
    const xe = O.x - re.x;
    if (!ee && o.kind === "bar") Pe = [re, hi(re, O, 0.5), O], nt = [0, 0.5, 1], Pt = true;
    else if (!ee && Math.abs(xe) > ri && Math.abs(xe) > Math.abs(O.y - re.y)) {
      const ce = Math.min(re.x, O.x), Ut = Math.max(re.x + re.w, O.x + O.w), Rt = hi(re, O, ls);
      Pe = [re, { x: ce, y: Rt.y, w: Ut - ce, h: Rt.h }, O], nt = [0, ls, 1];
    }
    const We = su(), vt = !ee && b(Pe, nt, We) ? We : ou(We), rt = Pe.map((ce, Ut) => ({ ...pe(ce, Pt && Ut === 1 ? 1.5 : 1), offset: nt[Ut] }));
    Ue < 0.99 && (rt[0].opacity = Ue, rt[rt.length - 1].opacity = 1), w(rt, dt, vt);
  }, te = (O) => {
    !$ || m.has(O) || ($.observe(O), m.add(O));
  }, je = (O) => {
    if (!$) return;
    const ee = /* @__PURE__ */ new Set([n]);
    for (const re of Array.from(n.children)) re !== u && ee.add(re);
    O && ee.add(O);
    for (const re of m) ee.has(re) || ($.unobserve(re), m.delete(re));
    for (const re of ee) te(re);
  }, fe = (O) => {
    if (!u || !n.isConnected) return;
    u.parentNode !== n && n.prepend(u);
    const ee = ue();
    if (O ? je(ee) : ee && te(ee), !ee || !Xi(n) || !Xi(ee)) {
      ae();
      return;
    }
    const re = Ae(U(ee));
    y ? cs(re, y) || se(re, !O) : P(re);
  }, ct = () => {
    C || !u || fe(false);
  }, Oe = () => {
    C || (C = requestAnimationFrame(() => {
      C = 0, fe(true), A && clearTimeout(A), A = window.setTimeout(() => {
        A = 0, fe(false);
      }, si.runtime.dur + 30);
    }));
  }, Ye = () => {
    u || typeof document > "u" || (nu(), N = n.hasAttribute("style"), X = n.style.position, Y = n.style.isolation, D = getComputedStyle(n).position === "static", D && (n.style.position = "relative"), F = o.kind === "pill", F && (n.style.isolation = "isolate"), u = document.createElement("div"), u.setAttribute("aria-hidden", "true"), u.className = be(o), u.style.cssText = ns + "opacity:0", n.prepend(u), typeof ResizeObserver < "u" && ($ = new ResizeObserver(ct)), fe(true));
  }, at = () => {
    u && (C && cancelAnimationFrame(C), C = 0, A && clearTimeout(A), A = 0, j(), $ == null || $.disconnect(), $ = null, m.clear(), u.remove(), u = null, y = null, D && n.style.position === "relative" && (n.style.position = X), F && n.style.isolation === "isolate" && (n.style.isolation = Y), D = false, F = false, !N && n.getAttribute("style") === "" && n.removeAttribute("style"));
  }, _e = Wa.subscribe((O) => {
    O !== d && (d = O, O ? Ye() : at());
  });
  return { update(O) {
    const ee = o;
    o = O, d && u && (O.kind !== ee.kind || O.kind === "bar" && O.bar !== ee.bar ? (at(), Ye()) : O.cls !== ee.cls && (u.className = be(O))), !Object.is(O.key, x) && (x = O.key, d && u && Oe());
  }, destroy() {
    _e(), at(), d = false;
  } };
}
var lu = p('<div class="flex flex-col gap-3"><div class="flex items-center justify-between gap-4 border-b border-border-subtle pb-3" style="display:flex !important; visibility:visible !important; opacity:1 !important"><div class="flex flex-col gap-0.5 min-w-0"><span class="text-[13px] text-text-primary"> </span> <span class="text-xs text-text-muted"> </span></div> <!></div> <div class="flex items-center justify-between gap-3"><span class="text-xs text-text-muted"> <span class="font-mono text-text-secondary">:root</span> </span> <button style="display:inline-flex !important; visibility:visible !important; opacity:1 !important" class="flex items-center gap-1.5 h-8 px-3 rounded-md text-[13px] text-text-secondary hover:bg-active hover:text-text-primary cursor-pointer shrink-0"><!> </button></div> <textarea spellcheck="false" style="display:block !important; visibility:visible !important; opacity:1 !important" class="h-80 w-full resize-none rounded-lg border border-input-border bg-input-bg p-3 font-mono text-[12px] leading-relaxed text-text-primary placeholder:text-text-muted focus:outline-none focus:border-input-focus"></textarea></div>');
function cu(n, i) {
  Pr(i, true);
  const o = () => _t(Hr, "$t", x), [x, d] = Rr(), u = S(() => o()("Target component classes; theme colours need {selector} selectors.").split("{selector}"));
  let y = M(false), f = M("");
  const $ = xi.subscribe((z) => {
    l(y, z.enabled, true), l(f, z.css, true);
  });
  pn(() => $());
  function m(z) {
    xi.set(z.currentTarget.value);
  }
  function C() {
    xi.clear(), Wt.success("Custom CSS cleared");
  }
  var A = lu(), N = r(A), X = r(N), Y = r(X), D = r(Y, true);
  t(Y);
  var F = a(Y, 2), K = r(F, true);
  t(F), t(X);
  var be = a(X, 2);
  an(be, { get checked() {
    return e(y);
  }, onchange: (z) => xi.set_enabled(z) }), t(N);
  var ue = a(N, 2), U = r(ue), Ae = r(U, true), Ie = a(Ae, 2, true);
  t(U);
  var pe = a(U, 2), R = r(pe);
  E(R, { name: "trash", size: 14 });
  var j = a(R);
  t(pe), t(ue);
  var w = a(ue, 2);
  oo(w), Z(w, "placeholder", `/* example */
.depth-card { border-radius: 0; }
.app-bg::after { background: rgba(0,0,0,.5); }`), t(A), v((z, b, P) => {
    s(D, z), s(K, b), s(Ae, e(u)[0]), s(Ie, e(u)[1] ?? ""), s(j, ` ${P ?? ""}`), Pn(w, e(f));
  }, [() => o()("Enable custom CSS"), () => o()("Inject your own styles to restyle the whole app. Applied on top of the active theme."), () => o()("Reset")]), g("click", pe, C), g("input", w, m), c(n, A), Tr(), d();
}
Jr(["click", "input"]);
function du() {
  return ea("exclude_from_defender");
}
var uu = p('<div class="flex flex-col divide-y divide-line/40"><div class="flex items-start justify-between gap-[clamp(32px,8vw,128px)] py-4"><div class="flex min-w-0 flex-1 flex-col gap-1"><span class="font-semibold text-text-primary text-[13.5px]"> </span> <span class="text-[12.5px] leading-relaxed text-text-muted"> </span></div> <div class="shrink-0 pt-0.5"><button class="flex h-8 min-w-28 items-center justify-center gap-1.5 rounded-md bg-bg-elevated px-3 text-[12.5px] font-medium text-text-secondary ring-1 ring-inset ring-line cursor-pointer transition-colors hover:text-text-primary disabled:pointer-events-none disabled:opacity-50"><!> Exclude Madium</button></div></div></div>');
function pu(n, i) {
  Pr(i, true);
  const o = () => _t(Hr, "$t", x), [x, d] = Rr();
  let u = M(false);
  const y = { added: "Excluded from Defender", already: "Already excluded", cancelled: "Cancelled", error: "Couldn't exclude" }, f = { added: "success", already: "info", cancelled: "warning", error: "error" };
  async function $() {
    if (e(u)) return;
    l(u, true);
    const U = Wt.loading("Requesting Defender exclusion\u2026", { message: "Approve the Windows prompt." });
    try {
      const Ae = await du();
      Wt.update(U, { type: f[Ae.status], title: y[Ae.status], message: Ae.message });
    } catch (Ae) {
      Wt.update(U, { type: "error", title: "Couldn't exclude", message: String(Ae) });
    } finally {
      l(u, false);
    }
  }
  var m = uu(), C = r(m), A = r(C), N = r(A), X = r(N, true);
  t(N);
  var Y = a(N, 2), D = r(Y, true);
  t(Y), t(A);
  var F = a(A, 2), K = r(F), be = r(K);
  {
    var ue = (U) => {
      vr(U, { size: 12 });
    };
    h(be, (U) => {
      e(u) && U(ue);
    });
  }
  ga(), t(K), t(F), t(C), t(m), v((U, Ae) => {
    s(X, U), s(D, Ae), K.disabled = e(u);
  }, [() => o()("Windows Security"), () => o()("Add the Madium folder to the Windows Defender exclusion list so its files aren't scanned or quarantined. Requires administrator approval.")]), g("click", K, $), c(n, m), Tr(), d();
}
Jr(["click"]);
var vu = p('<div class="flex h-44 items-center justify-center gap-2 text-[13px] text-text-muted"><!> </div>'), xu = p('<div class="rounded-xl bg-danger-surface p-4 text-[13px] text-danger ring-1 ring-inset ring-danger/20"> </div>'), mu = p('<button class="flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg bg-text-primary px-4 text-[12px] font-semibold text-bg-base hover:brightness-95 cursor-pointer transition-[filter] disabled:pointer-events-none disabled:opacity-50"><!> </button>'), fu = p('<p class="mt-2 truncate text-[9.5px] text-danger"> </p>'), _u = p('<article><div class="flex items-start justify-between gap-3"><div class="grid size-10 shrink-0 place-items-center rounded-xl bg-bg-active text-text-primary ring-1 ring-inset ring-line/70 transition-transform duration-150 group-hover:scale-[1.03]"><!></div> <span><span></span> </span></div> <div class="mt-3 min-w-0"><div class="flex items-center gap-2"><h4 class="truncate text-[12.5px] font-semibold text-text-primary"> </h4> <span class="rounded bg-bg-active px-1.5 py-0.5 text-[8.5px] font-medium uppercase tracking-[0.06em] text-text-muted"> </span></div> <p class="mt-1 line-clamp-2 text-[10px] leading-relaxed text-text-muted"> </p></div> <div class="mt-auto pt-3"><button><!> </button></div> <!></article>'), gu = p('<div class="flex items-center gap-5 py-3.5"><div class="min-w-0 flex-1"><div class="text-[12.5px] font-semibold text-text-primary"> </div> <div class="mt-0.5 text-[11.5px] leading-relaxed text-text-muted"> </div></div> <div class="flex shrink-0 items-center gap-2"><!> <!></div></div>'), bu = p('<div class="flex items-center gap-3 rounded-lg bg-bg-elevated p-3 ring-1 ring-inset ring-line/70"><div class="min-w-0 flex-1"><div class="text-[12px] font-semibold text-text-primary"> </div> <div class="mt-0.5 text-[10.5px] leading-relaxed text-text-muted"> </div></div> <div class="flex shrink-0 items-center gap-2"><!> <!></div></div>'), hu = p('<section class="overflow-hidden rounded-xl bg-bg-elevated ring-1 ring-inset ring-line/70"><div class="flex flex-wrap items-center gap-4 border-b border-line/60 px-4 py-3.5"><div class="grid size-9 shrink-0 place-items-center rounded-lg bg-bg-active text-text-primary ring-1 ring-inset ring-line/70"><!></div> <div class="min-w-0 flex-1"><h3 class="text-[13px] font-semibold text-text-primary"> </h3> <p class="mt-0.5 text-[11px] text-text-muted"> </p></div> <div class="flex items-center gap-3"><div class="text-right"><div class="text-[11px] font-semibold tabular-nums text-text-secondary"> </div> <div class="mt-0.5 text-[9.5px] text-text-muted"> </div></div> <button class="flex h-9 items-center gap-2 rounded-lg bg-text-primary px-4 text-[11.5px] font-semibold text-bg-base shadow-sm hover:-translate-y-px hover:brightness-95 hover:shadow-md cursor-pointer transition-[transform,filter,box-shadow] disabled:pointer-events-none disabled:translate-y-0 disabled:opacity-40 disabled:shadow-none"><!> Set up detected clients</button></div></div> <div class="h-0.5 bg-bg-base/50"><div class="h-full bg-success transition-[width] duration-300"></div></div> <div class="grid gap-2.5 p-3 sm:grid-cols-2 xl:grid-cols-4"></div></section> <section><div class="mb-2 flex items-center justify-between gap-3"><div><h3 class="text-[13px] font-semibold text-text-primary"> </h3> <p class="mt-1 text-[12px] text-text-muted"> </p></div> <span class="rounded-full bg-bg-elevated px-2 py-0.5 text-[10.5px] font-medium text-text-muted ring-1 ring-inset ring-line"> </span></div> <div class="divide-y divide-line/50 rounded-xl bg-bg-elevated px-4 ring-1 ring-inset ring-line/70"></div></section> <section><div class="mb-3"><h3 class="text-[13px] font-semibold text-text-primary"> </h3> <p class="mt-1 text-[12px] text-text-muted"> </p></div> <div class="grid gap-2 sm:grid-cols-2"></div></section>', 1), yu = p('<div class="flex flex-col gap-7"><section class="relative overflow-hidden rounded-2xl bg-gradient-to-br from-bg-elevated to-bg-base/70 p-5 ring-1 ring-inset ring-line/70"><div class="pointer-events-none absolute -right-12 -top-16 size-40 rounded-full bg-info-soft/35 blur-3xl"></div> <div class="relative flex flex-col gap-4 sm:flex-row sm:items-center"><div class="grid size-12 shrink-0 place-items-center rounded-2xl bg-bg-active text-text-primary ring-1 ring-inset ring-line"><!></div> <div class="min-w-0 flex-1"><div class="flex flex-wrap items-center gap-2"><h3 class="text-[15px] font-semibold text-text-primary"> </h3> <span><span></span> </span></div> <p class="mt-1.5 max-w-2xl text-[12.5px] leading-relaxed text-text-muted"> </p></div> <!></div></section> <!></div>');
function wu(n, i) {
  Pr(i, true);
  const o = () => _t(Hr, "$t", x), [x, d] = Rr(), u = [{ key: "runtime_execute", label: "Run code", description: "Let connected MCP clients run code in your selected game." }, { key: "runtime_inspect", label: "View game", description: "Let MCP clients view objects, scripts, and other game information." }, { key: "runtime_settings", label: "Change settings", description: "Let MCP clients change supported Madium options." }, { key: "runtime_files", label: "Use files", description: "Let MCP clients read and save scripts in Madium's folders." }, { key: "runtime_input", label: "Control the game", description: "Let MCP clients use the keyboard and mouse in Roblox." }, { key: "logs", label: "Read console", description: "Let MCP clients read recent Roblox output." }], y = [{ key: "RedirectOutput", label: "Share output", description: "Show Roblox output in Madium and connected MCP clients." }, { key: "InternalUIEnabled", label: "In-game UI", description: "Keep the Madium interface visible inside Roblox." }, { key: "AntiAfkEnabled", label: "Anti-AFK", description: "Prevent idle disconnects while connected." }, { key: "RakNetEnabled", label: "Extra network support", description: "Enable Madium's optional network mode." }], f = { "claude-desktop": { icon: "app-window", kind: "Desktop" }, "claude-code": { icon: "terminal", kind: "CLI" }, cursor: { icon: "code", kind: "Editor" }, codex: { icon: "sparkles", kind: "Agent" }, vscode: { icon: "code", kind: "Editor" }, gemini: { icon: "sparkles", kind: "CLI" }, windsurf: { icon: "code", kind: "Editor" }, opencode: { icon: "terminal", kind: "Agent" } };
  function $(te) {
    return f[te.id] ?? { icon: "terminal", kind: te.format };
  }
  let m = M(null), C = M(true), A = M(false), N = M(null), X = M(null), Y = M(false), D = M(null);
  Ba(() => {
    F();
  });
  async function F() {
    l(C, true), l(D, null);
    try {
      l(m, await ea("get_mcp_info"), true);
    } catch (te) {
      l(D, String(te), true);
    } finally {
      l(C, false);
    }
  }
  async function K() {
    if (!e(A)) {
      l(A, true);
      try {
        l(m, await ea("download_mcp_server"), true), Wt.success("Madium MCP installed", { message: "Choose an MCP client below and press Set up." });
      } catch (te) {
        Wt.error("MCP download failed", { message: String(te) });
      } finally {
        l(A, false);
      }
    }
  }
  async function be(te, je, fe) {
    if (!e(m) || e(N)) return;
    const ct = e(m);
    l(m, { ...e(m), permissions: te, runtimeSettings: je }, true), l(N, fe, true);
    try {
      l(m, await ea("save_mcp_config", { permissions: te, runtimeSettings: je }), true);
    } catch (Oe) {
      l(m, ct, true), Wt.error("Couldn't save MCP settings", { message: String(Oe) });
    } finally {
      l(N, null);
    }
  }
  async function ue(te) {
    var je;
    if (!(!((je = e(m)) != null && je.available) || e(X) || e(Y))) {
      l(X, te.id, true);
      try {
        const fe = await ea("configure_mcp_client", { clientId: te.id });
        l(m, await ea("get_mcp_info"), true), Wt.success(fe.changed ? o()("{name} configured", { name: fe.name }) : o()("{name} is ready", { name: fe.name }), { message: "Restart the app so it can connect to Madium." });
      } catch (fe) {
        Wt.error(o()("{name} setup failed", { name: te.name }), { message: String(fe) });
      } finally {
        l(X, null);
      }
    }
  }
  async function U(te) {
    if (!(e(X) || e(Y))) {
      l(X, te.id, true);
      try {
        const je = await ea("remove_mcp_client", { clientId: te.id });
        l(m, await ea("get_mcp_info"), true), Wt.success(je.changed ? o()("MCP removed from {name}", { name: je.name }) : o()("{name} was already disconnected", { name: je.name }), { message: "Restart the client to finish disconnecting it from Madium." });
      } catch (je) {
        Wt.error(o()("{name} removal failed", { name: te.name }), { message: String(je) });
      } finally {
        l(X, null);
      }
    }
  }
  async function Ae() {
    var ct;
    if (!((ct = e(m)) != null && ct.available) || e(X) || e(Y)) return;
    const te = e(m).clients.filter((Oe) => Oe.detected && !Oe.configured);
    if (!te.length) {
      Wt.success("Detected clients are ready");
      return;
    }
    l(Y, true);
    let je = 0;
    const fe = [];
    for (const Oe of te) {
      l(X, Oe.id, true);
      try {
        await ea("configure_mcp_client", { clientId: Oe.id }), je += 1;
      } catch {
        fe.push(Oe.name);
      }
    }
    try {
      l(m, await ea("get_mcp_info"), true), je && Wt.success(je === 1 ? o()("1 client configured") : o()("{count} clients configured", { count: je }), { message: "Restart each app so it can connect to Madium." }), fe.length && Wt.error("Some clients need manual setup", { message: fe.join(", ") });
    } finally {
      l(X, null), l(Y, false);
    }
  }
  function Ie(te, je) {
    e(m) && be({ ...e(m).permissions, [te]: je }, e(m).runtimeSettings, te);
  }
  function pe(te, je) {
    e(m) && be(e(m).permissions, { ...e(m).runtimeSettings, [te]: je }, te);
  }
  const R = S(() => e(m) ? Object.values(e(m).permissions).filter(Boolean).length : 0), j = S(() => e(m) ? e(m).clients.filter((te) => te.detected).length : 0), w = S(() => e(m) ? e(m).clients.filter((te) => te.configured).length : 0);
  var z = ca(), b = St(z);
  {
    var P = (te) => {
      var je = vu(), fe = r(je);
      vr(fe, { size: 14 });
      var ct = a(fe);
      t(je), v((Oe) => s(ct, ` ${Oe ?? ""}`), [() => o()("Checking the MCP installation\u2026")]), c(te, je);
    }, ae = (te) => {
      var je = xu(), fe = r(je, true);
      t(je), v(() => s(fe, e(D))), c(te, je);
    }, se = (te) => {
      var je = yu(), fe = r(je), ct = a(r(fe), 2), Oe = r(ct), Ye = r(Oe);
      E(Ye, { name: "plug", size: 21 }), t(Oe);
      var at = a(Oe, 2), _e = r(at), O = r(_e), ee = r(O, true);
      t(O);
      var re = a(O, 2), Ue = r(re), st = a(Ue);
      t(re), t(_e);
      var dt = a(_e, 2), Pe = r(dt, true);
      t(dt), t(at);
      var nt = a(at, 2);
      {
        var Pt = (vt) => {
          var rt = mu(), ce = r(rt);
          {
            var Ut = (we) => {
              vr(we, { size: 12 });
            }, Rt = (we) => {
              E(we, { name: "download", size: 13 });
            };
            h(ce, (we) => {
              e(A) ? we(Ut) : we(Rt, -1);
            });
          }
          var Ge = a(ce);
          t(rt), v((we) => {
            rt.disabled = e(A), s(Ge, ` ${we ?? ""}`);
          }, [() => e(A) ? o()("Downloading\u2026") : o()("Download")]), g("click", rt, K), c(vt, rt);
        };
        h(nt, (vt) => {
          e(m).available || vt(Pt);
        });
      }
      t(ct), t(fe);
      var xe = a(fe, 2);
      {
        var We = (vt) => {
          var rt = hu(), ce = St(rt), Ut = r(ce), Rt = r(Ut), Ge = r(Rt);
          E(Ge, { name: "plug", size: 16 }), t(Rt);
          var we = a(Rt, 2), V = r(we), yt = r(V, true);
          t(V);
          var It = a(V, 2), er = r(It, true);
          t(It), t(we);
          var Ht = a(we, 2), $t = r(Ht), Ct = r($t), bt = r(Ct);
          t(Ct);
          var Tt = a(Ct, 2), Vt = r(Tt);
          t(Tt), t($t);
          var ge = a($t, 2), H = r(ge);
          {
            var ke = (ut) => {
              vr(ut, { size: 11 });
            }, _ = (ut) => {
              E(ut, { name: "sparkles", size: 11 });
            };
            h(H, (ut) => {
              e(Y) ? ut(ke) : ut(_, -1);
            });
          }
          ga(), t(ge), t(Ht), t(Ut);
          var L = a(Ut, 2), Ve = r(L);
          t(L);
          var He = a(L, 2);
          Jt(He, 21, () => e(m).clients, (ut) => ut.id, (ut, zt) => {
            const Kt = S(() => $(e(zt)));
            var $e = _u(), me = r($e), it = r(me), Le = r(it);
            E(Le, { get name() {
              return e(Kt).icon;
            }, size: 18 }), t(it);
            var De = a(it, 2), qe = r(De), tt = a(qe);
            t(De), t(me);
            var Et = a(me, 2), Xe = r(Et), B = r(Xe), Re = r(B, true);
            t(B);
            var I = a(B, 2), T = r(I, true);
            t(I), t(Xe);
            var Q = a(Xe, 2), ze = r(Q, true);
            t(Q), t(Et);
            var ot = a(Et, 2), ht = r(ot), mt = r(ht);
            {
              var wt = (W) => {
                vr(W, { size: 12 });
              }, Dt = (W) => {
                {
                  let he = S(() => e(zt).configured ? "trash" : "plug");
                  E(W, { get name() {
                    return e(he);
                  }, size: 12 });
                }
              };
              h(mt, (W) => {
                e(X) === e(zt).id ? W(wt) : W(Dt, -1);
              });
            }
            var Nt = a(mt);
            t(ht), t(ot);
            var Gt = a(ot, 2);
            {
              var nr = (W) => {
                var he = fu(), ie = r(he, true);
                t(he), v(() => {
                  Z(he, "title", e(zt).configError), s(ie, e(zt).configError);
                }), c(W, he);
              };
              h(Gt, (W) => {
                e(zt).configError && W(nr);
              });
            }
            t($e), v((W, he, ie, G) => {
              Me($e, 1, `group flex min-h-[178px] flex-col rounded-xl bg-bg-base/35 p-3 ring-1 ring-inset transition-[background-color,box-shadow] hover:bg-bg-base/55 ${e(zt).configured ? "ring-success/25" : "ring-line/70"}`), Z(it, "title", W), Me(De, 1, `flex shrink-0 items-center gap-1.5 rounded-full px-2 py-1 text-[9px] font-semibold ${e(zt).configured ? "bg-success-soft text-success" : e(zt).detected ? "bg-info-soft text-info" : "bg-bg-active text-text-muted"}`), Me(qe, 1, `size-1.5 rounded-full ${e(zt).configured ? "bg-success" : e(zt).detected ? "bg-info" : "bg-text-muted/50"}`), s(tt, ` ${he ?? ""}`), s(Re, e(zt).name), s(T, e(Kt).kind), s(ze, ie), ht.disabled = e(Y) || e(X) !== null, Me(ht, 1, `flex h-9 w-full items-center justify-center gap-2 rounded-lg px-3 text-[11px] font-semibold shadow-sm cursor-pointer transition-[transform,filter,box-shadow,color,background-color] disabled:pointer-events-none disabled:translate-y-0 disabled:opacity-40 disabled:shadow-none ${e(zt).configured ? "bg-danger-soft text-danger ring-1 ring-inset ring-danger/20 hover:-translate-y-px hover:bg-danger/15 hover:shadow-md" : "bg-text-primary text-bg-base hover:-translate-y-px hover:brightness-95 hover:shadow-md"}`), s(Nt, ` ${G ?? ""}`);
            }, [() => o()("{name} client", { name: e(zt).name }), () => e(zt).configured ? o()("Ready") : e(zt).detected ? o()("Detected") : o()("Available"), () => o()(e(zt).description), () => e(zt).configured ? o()("Remove MCP") : o()("Set up client")]), g("click", ht, () => e(zt).configured ? U(e(zt)) : ue(e(zt))), c(ut, $e);
          }), t(He), t(ce);
          var At = a(ce, 2), gt = r(At), Fe = r(gt), ve = r(Fe), xt = r(ve, true);
          t(ve);
          var Ot = a(ve, 2), Mr = r(Ot, true);
          t(Ot), t(Fe);
          var Qt = a(Fe, 2), Sr = r(Qt);
          t(Qt), t(gt);
          var ar = a(gt, 2);
          Jt(ar, 21, () => u, (ut) => ut.key, (ut, zt) => {
            var Kt = gu(), $e = r(Kt), me = r($e), it = r(me, true);
            t(me);
            var Le = a(me, 2), De = r(Le, true);
            t(Le), t($e);
            var qe = a($e, 2), tt = r(qe);
            {
              var Et = (B) => {
                vr(B, { size: 11 });
              };
              h(tt, (B) => {
                e(N) === e(zt).key && B(Et);
              });
            }
            var Xe = a(tt, 2);
            {
              let B = S(() => !!e(m).permissions[e(zt).key]), Re = S(() => e(N) !== null);
              an(Xe, { get checked() {
                return e(B);
              }, get disabled() {
                return e(Re);
              }, onchange: (I) => Ie(e(zt).key, I) });
            }
            t(qe), t(Kt), v((B, Re) => {
              s(it, B), s(De, Re);
            }, [() => o()(e(zt).label), () => o()(e(zt).description)]), c(ut, Kt);
          }), t(ar), t(At);
          var Te = a(At, 2), le = r(Te), q = r(le), ne = r(q, true);
          t(q);
          var et = a(q, 2), Ke = r(et, true);
          t(et), t(le);
          var qt = a(le, 2);
          Jt(qt, 21, () => y, (ut) => ut.key, (ut, zt) => {
            var Kt = bu(), $e = r(Kt), me = r($e), it = r(me, true);
            t(me);
            var Le = a(me, 2), De = r(Le, true);
            t(Le), t($e);
            var qe = a($e, 2), tt = r(qe);
            {
              var Et = (B) => {
                vr(B, { size: 11 });
              };
              h(tt, (B) => {
                e(N) === e(zt).key && B(Et);
              });
            }
            var Xe = a(tt, 2);
            {
              let B = S(() => !!e(m).runtimeSettings[e(zt).key]), Re = S(() => e(N) !== null);
              an(Xe, { get checked() {
                return e(B);
              }, get disabled() {
                return e(Re);
              }, onchange: (I) => pe(e(zt).key, I) });
            }
            t(qe), t(Kt), v((B, Re) => {
              s(it, B), s(De, Re);
            }, [() => o()(e(zt).label), () => o()(e(zt).description)]), c(ut, Kt);
          }), t(qt), t(Te), v((ut, zt, Kt, $e, me, it) => {
            s(yt, ut), s(er, zt), s(bt, `${e(w) ?? ""} of ${e(m).clients.length ?? ""} ready`), s(Vt, `${e(j) ?? ""} detected on this PC`), ge.disabled = e(Y) || e(X) !== null || e(j) === 0, Xr(Ve, `width:${e(m).clients.length ? e(w) / e(m).clients.length * 100 : 0}%`), s(xt, Kt), s(Mr, $e), s(Sr, `${e(R) ?? ""}/${u.length ?? ""}`), s(ne, me), s(Ke, it);
          }, [() => o()("Choose your MCP client"), () => o()("Select a client and Madium handles its setup."), () => o()("What MCP clients can do"), () => o()("Turn access on or off whenever you want."), () => o()("Connection options"), () => o()("Choose how Madium behaves while an MCP client is connected.")]), g("click", ge, Ae), c(vt, rt);
        };
        h(xe, (vt) => {
          e(m).available && vt(We);
        });
      }
      t(je), v((vt, rt, ce) => {
        s(ee, vt), Me(re, 1, `flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[10.5px] font-medium ring-1 ring-inset ${e(m).available ? "bg-success-soft text-success ring-success/20" : "bg-warning-soft text-warning ring-warning/20"}`), Me(Ue, 1, `size-1.5 rounded-full ${e(m).available ? "bg-success" : "bg-warning"}`), s(st, ` ${rt ?? ""}`), s(Pe, ce);
      }, [() => o()("Madium MCP"), () => e(m).available ? o()("Ready") : o()("Download needed"), () => o()("Connect MCP clients to Madium. Download it once, then choose a client below and press Set up.")]), c(te, je);
    };
    h(b, (te) => {
      e(C) ? te(P) : e(D) ? te(ae, 1) : e(m) && te(se, 2);
    });
  }
  c(n, z), Tr(), d();
}
Jr(["click"]);
var ku = p('<span class="rounded bg-bg-base/70 px-1.5 py-0.5 font-mono text-[8.5px] text-text-muted ring-1 ring-inset ring-line/60"> </span>'), $u = p('<section class="sticky top-5 overflow-hidden rounded-xl bg-bg-elevated ring-1 ring-inset ring-line/70"><div class="border-b border-line/60 px-3.5 py-2.5"><div class="flex flex-wrap items-center justify-between gap-2"><h3 class="text-[13px] font-semibold text-text-primary"> </h3> <div class="flex flex-wrap gap-1"></div></div> <p class="mt-1 text-[10.5px] leading-relaxed text-text-muted"> </p></div> <div class="max-h-[calc(100vh-210px)] overflow-auto bg-bg-base/65"><pre class="min-w-max p-3.5 font-mono text-[10.5px] leading-[1.55] text-text-secondary selection:bg-accent/25"><code> </code></pre></div></section>');
function zu(n, i) {
  Pr(i, true);
  const o = () => _t(Hr, "$t", x), [x, d] = Rr(), u = (j) => `Decompiler.${j}`, y = (j, w) => i.values[u(j)] ?? w, f = (j, w = false) => !!y(j, w), $ = (j, w) => String(y(j, w)), m = (j, w) => Number(y(j, w));
  function C() {
    const j = Math.min(16, Math.max(1, m("Formatting.IndentSize", 4))), w = $("Formatting.Indentation", "Spaces") === "Tabs" ? "	" : " ".repeat(j), z = $("Formatting.Newlines", "Lf") === "CrLf" ? `\r
` : `
`, b = f("Formatting.TerminateStatements"), P = (gt) => `${gt}${b ? ";" : ""}`, ae = $("Formatting.StringQuotes", "Automatic"), se = (gt) => {
      const Fe = ae === "Single" ? "'" : ae === "Double" ? '"' : gt.includes('"') && !gt.includes("'") ? "'" : '"', ve = gt.replaceAll("\\", "\\\\").replaceAll(Fe, `\\${Fe}`).replaceAll(`
`, "\\n");
      return `${Fe}${ve}${Fe}`;
    }, te = $("Formatting.TrailingCommas", "Multiline") === "Multiline" ? "," : "", je = $("Formatting.TableBraces", "PadNonEmpty"), fe = (gt, Fe = false) => je === "PadAlways" || !Fe && je === "PadNonEmpty" ? `{ ${gt} }` : `{${gt}}`, ct = Math.min(1e3, Math.max(0, m("Formatting.PreferredLineWidth", 120))), Oe = $("Formatting.TableLayout", "Automatic"), Ye = $("Formatting.ArgumentLayout", "Automatic"), at = Math.min(100, Math.max(0, m("Formatting.MaximumInlineArguments", 4))), _e = Oe === "Expanded", O = Ye === "Expanded", ee = Ye === "Automatic", re = f("Options.UseDebugSymbols", true), Ue = f("Options.InferDescriptiveLocals", true), st = f("Options.AggressiveNames"), dt = re ? "VehicleController" : "v1", Pe = Ue ? "inputState" : "arg3", nt = st ? "movementVector" : "moveVector", Pt = re ? "vehicleSeat" : Ue ? "seat" : "v2", We = `BaseCharacterController${$("Options.ModuleSuffix", "m")}`, vt = f("Options.RestoreTypeHints", true), rt = f("Options.SeparateLogicalSections", true), ce = [];
    if (ce.push(P(`local ContextActionService = game:GetService(${se("ContextActionService")})`)), ce.push(P(`local ${We} = require(script.Parent:WaitForChild(${se("BaseCharacterController")}))`)), ce.push(P(`local ${dt} = setmetatable(${fe("", true)}, ${We})`)), ce.push(P(`${dt}.__index = ${dt}`)), _e) {
      ce.push("local actions = {");
      const gt = f("Options.EvaluateStaticStrings", true) ? se("VehicleThrottle") : `${se("Vehicle")} .. ${se("Throttle")}`;
      ce.push(`${w}throttle = ${gt}${te}`), ce.push(`${w}steer = ${se("VehicleSteer")}${te}`), ce.push(P("}"));
    } else {
      const gt = f("Options.EvaluateStaticStrings", true) ? se("VehicleThrottle") : `${se("Vehicle")} .. ${se("Throttle")}`;
      ce.push(P(`local actions = ${fe(`throttle = ${gt}, steer = ${se("VehicleSteer")}`)}`));
    }
    const Ut = [se("Accelerate"), se('Brake "Reverse"'), se("Steer")];
    if (Oe === "Compact") ce.push(P(`local inputNames = ${fe(Ut.join(", "))}`));
    else {
      ce.push("local inputNames = {");
      for (const gt of Ut) ce.push(`${w}${gt}${te}`);
      ce.push(P("}"));
    }
    rt && ce.push(""), f("Options.AlignToOriginalLines") && ce.push("", "", "");
    const Rt = vt ? [`${dt}: table`, `${nt}: Vector3`, `${Pe}: Enum.UserInputState`] : [dt, nt, Pe], Ge = f("Options.PreferNamedFunctionSyntax", true), we = $("Formatting.AnnotationPlacement", "Inline"), V = f("Formatting.EmitFunctionAnnotations", true), yt = V && f("Formatting.AnnotateFunctionNames", true), It = V && f("Formatting.AnnotateSourceLines", true), er = V && f("Formatting.AnnotateCapturedValues", true);
    we === "SeparateLines" && (yt && ce.push("-- function: Update"), It && ce.push("-- line: 135"));
    let Ht = Ge ? `function ${dt}.Update(${Rt.join(", ")})` : `${dt}.Update = function(${Rt.join(", ")})`;
    if (we === "Inline" && (yt && (Ht += " --[[ Update ]]"), It && (Ht += " -- line: 135")), ce.push(Ht), er) {
      ce.push(`${w}-- upvalues:`);
      const gt = $("Formatting.CaptureDetail", "NameAndCaptureKind"), Fe = (ve) => gt === "NamesOnly" ? "" : ` (${ve})`;
      ce.push(`${w}--  [1] ContextActionService${Fe("copy")}`), ce.push(`${w}--  [2] ${Pe}${Fe("ref")}`), ce.push("");
    }
    const Ct = Math.min(1e4, Math.max(0, m("Options.LocalLifetimeScopeThreshold", 0))) > 0;
    Ct && ce.push(`${w}do`);
    const bt = Ct ? w + w : w;
    ce.push(`${bt}${P(`local ${Pt} = ${dt}.vehicleSeat`)}`);
    const Tt = f("Options.RestoreTemplateStrings", true) ? `\`Input rejected: {${Pe}.Name}\`` : `${se("Input rejected: ")} .. ${Pe}.Name`;
    ce.push(`${bt}${P(`local errorMessage = ${Tt}`)}`);
    const Vt = `${Pt} and (${Pe} == Enum.UserInputState.Begin or ${Pe} == Enum.UserInputState.Change)`;
    f("Formatting.WrapConditions", true) ? (ce.push(`${bt}if (`), ce.push(`${bt}${w}${Pt}`), ce.push(`${bt}${w}and (${Pe} == Enum.UserInputState.Begin`), ce.push(`${bt}${w}${w}or ${Pe} == Enum.UserInputState.Change)`), ce.push(`${bt}) then`)) : ce.push(`${bt}if ${Vt} then`);
    const H = bt + w;
    if (O || ee && 3 > at) ce.push(`${H}${nt} ${f("Options.RecoverCompoundAssignments", true) ? "+=" : "="} Vector3.new(`), ce.push(`${H}${w}${dt}.steer,`), ce.push(`${H}${w}0,`), ce.push(`${H}${w}${dt}.throttle${te}`), ce.push(`${H}${P(")")}`);
    else {
      const gt = `Vector3.new(${dt}.steer, 0, ${dt}.throttle)`, Fe = f("Options.RecoverCompoundAssignments", true) ? `${nt} += ${gt}` : `${nt} = ${nt} + ${gt}`;
      ce.push(`${H}${P(Fe)}`);
    }
    $("Formatting.ElseIf", "Collapsed") === "Nested" ? (ce.push(`${bt}else`), ce.push(`${H}if ${Pe} == Enum.UserInputState.Cancel then`), ce.push(`${H}${w}${P(`${nt} = Vector3.new(0, 0, 0)`)}`), ce.push(`${H}end`)) : (ce.push(`${bt}elseif ${Pe} == Enum.UserInputState.Cancel then`), ce.push(`${H}${P(`${nt} = Vector3.new(0, 0, 0)`)}`)), ce.push(`${bt}end`), rt && ce.push("");
    const L = ["actions.steer", "function() end", "false", "Enum.KeyCode.A", "Enum.KeyCode.D", "Enum.KeyCode.Thumbstick1"], Ve = `ContextActionService:BindAction(${L.join(", ")})`.length + bt.length;
    if (O || ee && ct > 0 && Ve > ct) {
      ce.push(`${bt}ContextActionService:BindAction(`);
      for (const [gt, Fe] of L.entries()) {
        const ve = gt === L.length - 1 ? te : ",";
        ce.push(`${bt}${w}${Fe}${ve}`);
      }
      ce.push(`${bt}${P(")")}`);
    } else ce.push(`${bt}${P(`ContextActionService:BindAction(${L.join(", ")})`)}`);
    f("Options.FlattenTerminalBranches", true) ? (ce.push(`${bt}if not ${Pt} then`), ce.push(`${H}${P(`return ${nt}, false, errorMessage`)}`), ce.push(`${bt}end`), ce.push(`${bt}${P(`return ${nt}, true`)}`)) : (ce.push(`${bt}if ${Pt} then`), ce.push(`${H}${P(`return ${nt}, true`)}`), ce.push(`${bt}else`), ce.push(`${H}${P(`return ${nt}, false, errorMessage`)}`), ce.push(`${bt}end`)), Ct && ce.push(`${w}end`), ce.push("end"), rt && ce.push(""), ce.push(P(`return ${dt}`));
    const At = ce.join(z);
    return f("Formatting.EndWithNewline", true) ? `${At}${z}` : At;
  }
  const A = S(C), N = S(() => [$("Formatting.Indentation", "Spaces") === "Tabs" ? o()("Tabs") : o()("{n} spaces", { n: m("Formatting.IndentSize", 4) }), $("Formatting.Newlines", "Lf") === "CrLf" ? "CRLF" : "LF", m("Formatting.PreferredLineWidth", 120) === 0 ? o()("No width limit") : o()("{n} cols", { n: m("Formatting.PreferredLineWidth", 120) }), f("Formatting.EndWithNewline", true) ? o()("Final newline") : o()("No final newline")]);
  var X = $u(), Y = r(X), D = r(Y), F = r(D), K = r(F, true);
  t(F);
  var be = a(F, 2);
  Jt(be, 21, () => e(N), hn, (j, w) => {
    var z = ku(), b = r(z, true);
    t(z), v(() => s(b, e(w))), c(j, z);
  }), t(be), t(D);
  var ue = a(D, 2), U = r(ue, true);
  t(ue), t(Y);
  var Ae = a(Y, 2), Ie = r(Ae), pe = r(Ie), R = r(pe, true);
  t(pe), t(Ie), t(Ae), t(X), v((j, w) => {
    s(K, j), s(U, w), s(R, e(A));
  }, [() => o()("Preview"), () => o()("A sample of how decompiled code looks with your current formatting and options.")]), c(n, X), Tr(), d();
}
var Su = p('<div class="flex items-center gap-2 rounded-lg bg-danger-soft p-2.5 ring-1 ring-inset ring-danger/20 text-[12px] text-danger"><!> <span class="min-w-0 flex-1 leading-relaxed"> </span></div>'), Cu = p('<div class="flex flex-col divide-y divide-line/40"><div class="flex flex-col gap-3 py-4"><div class="flex items-start justify-between gap-[clamp(32px,8vw,128px)]"><div class="flex min-w-0 flex-1 flex-col gap-1"><span class="font-semibold text-text-primary text-[13.5px]"> </span> <span class="text-[12.5px] leading-relaxed text-text-muted"> </span></div></div> <div class="flex items-center gap-2 rounded-lg bg-bg-elevated p-2.5 ring-1 ring-inset ring-line"><span class="min-w-0 flex-1 truncate font-mono text-[11.5px] text-text-secondary"> </span> <button class="flex h-8 shrink-0 items-center gap-1.5 rounded-md bg-text-primary px-3 text-[12px] font-medium text-bg-base hover:brightness-95 transition-[filter] cursor-pointer disabled:pointer-events-none disabled:opacity-40"><!> Choose folder</button></div> <!></div></div>');
function Au(n, i) {
  Pr(i, true);
  const o = () => _t(Hr, "$t", d), x = () => _t(y, "$root", d), [d, u] = Rr(), y = Bn;
  let f = M("");
  async function $() {
    l(f, "");
    try {
      const w = await Bn.choose();
      if (!w) return;
      const z = w.skipped > 0 ? o()("{copied} copied \xB7 {skipped} kept in the new folder", { copied: w.copied, skipped: w.skipped }) : w.copied === 1 ? o()("1 file copied") : o()("{count} files copied", { count: w.copied });
      Wt.success("Madium folder changed", { message: z });
    } catch (w) {
      const z = bn(w, "change_content_root");
      l(f, z.remediation ?? z.message, true), Wt.error("Couldn't change the folder", { message: e(f) });
    }
  }
  var m = Cu(), C = r(m), A = r(C), N = r(A), X = r(N), Y = r(X, true);
  t(X);
  var D = a(X, 2), F = r(D, true);
  t(D), t(N), t(A);
  var K = a(A, 2), be = r(K), ue = r(be, true);
  t(be);
  var U = a(be, 2), Ae = r(U);
  {
    var Ie = (w) => {
      vr(w, { size: 11 });
    }, pe = (w) => {
      E(w, { name: "folder-open", size: 12 });
    };
    h(Ae, (w) => {
      x().changing ? w(Ie) : w(pe, -1);
    });
  }
  ga(), t(U), t(K);
  var R = a(K, 2);
  {
    var j = (w) => {
      var z = Su(), b = r(z);
      E(b, { name: "alert-circle", size: 13, class: "shrink-0" });
      var P = a(b, 2), ae = r(P, true);
      t(P), t(z), v(() => s(ae, e(f))), c(w, z);
    };
    h(R, (w) => {
      e(f) && w(j);
    });
  }
  t(C), t(m), v((w, z) => {
    s(Y, w), s(F, z), Z(be, "title", x().root), s(ue, x().root), U.disabled = x().changing;
  }, [() => o()("Madium folder"), () => o()("Scripts, Workspace, and AutoExecute live here. Existing files are copied; Madium keeps the old folder as a backup.")]), g("click", U, $), c(n, m), Tr(), u();
}
Jr(["click"]);
var Eu = p('<div class="mt-3 flex items-center justify-between gap-3 rounded-lg bg-danger-soft p-3 ring-1 ring-inset ring-danger/20"><span class="text-[12px] text-text-secondary"> </span> <div class="flex items-center gap-2"><button class="h-7 rounded-md px-2.5 text-[12px] text-text-muted hover:text-text-primary cursor-pointer transition-colors"> </button> <button class="h-7 rounded-md bg-danger px-2.5 text-[12px] font-medium text-white hover:brightness-95 cursor-pointer transition-[filter]"> </button></div></div>'), Mu = p('<div class="flex flex-col divide-y divide-line/40"><div class="flex flex-col py-4"><div class="flex items-start justify-between gap-[clamp(32px,8vw,128px)]"><div class="flex min-w-0 flex-1 flex-col gap-1"><span class="font-semibold text-text-primary text-[13.5px]"> </span> <span class="text-[12.5px] leading-relaxed text-text-muted"><!></span></div> <div class="shrink-0 pt-0.5"><button class="flex h-8 min-w-28 items-center justify-center rounded-md bg-bg-elevated px-3 text-[12.5px] font-medium text-text-secondary ring-1 ring-inset ring-line cursor-pointer transition-colors hover:text-danger hover:ring-danger/30"> </button></div></div> <!></div> <div class="flex items-start justify-between gap-[clamp(32px,8vw,128px)] py-4"><div class="flex min-w-0 flex-1 flex-col gap-1"><span class="font-semibold text-text-primary text-[13.5px]"> </span> <span class="text-[12.5px] leading-relaxed text-text-muted"> </span></div> <div class="shrink-0 pt-0.5"><button class="flex h-8 min-w-28 items-center justify-center rounded-md bg-bg-elevated px-3 text-[12.5px] font-medium text-text-secondary ring-1 ring-inset ring-line cursor-pointer transition-colors hover:text-text-primary"> </button></div></div> <div class="flex items-start justify-between gap-[clamp(32px,8vw,128px)] py-4"><div class="flex min-w-0 flex-1 flex-col gap-1"><span class="font-semibold text-text-primary text-[13.5px]"> </span> <span class="text-[12.5px] leading-relaxed text-text-muted"> </span></div> <div class="shrink-0 pt-0.5"><button class="flex h-8 min-w-28 items-center justify-center rounded-md bg-bg-elevated px-3 text-[12.5px] font-medium text-text-secondary ring-1 ring-inset ring-line cursor-pointer transition-colors hover:text-text-primary"> </button></div></div></div>');
function Pu(n, i) {
  Pr(i, true);
  const o = () => _t(m, "$install_health", y), x = () => _t(C, "$install_error", y), d = () => _t(Hr, "$t", y), u = () => _t(A, "$license_status", y), [y, f] = Rr();
  let $ = M(false);
  const m = Wr.health, C = Wr.last_error, A = go.status;
  async function N() {
    const Pe = await ea("collect_diagnostic_context"), nt = { createdAt: (/* @__PURE__ */ new Date()).toISOString(), appVersion: Pe.appVersion ?? "unknown", platform: `${Pe.platform ?? "unknown"} ${Pe.architecture ?? ""}`.trim(), install: o(), error: x() ?? void 0 };
    await Ds(Us(nt)), Wt.success("Report copied");
  }
  var X = Mu(), Y = r(X), D = r(Y), F = r(D), K = r(F), be = r(K, true);
  t(K);
  var ue = a(K, 2), U = r(ue);
  {
    var Ae = (Pe) => {
      var nt = na();
      v((Pt) => s(nt, Pt), [() => lo(u().expires_at) ? `Expires ${lo(u().expires_at)}` : "Account active"]), c(Pe, nt);
    }, Ie = (Pe) => {
      var nt = na();
      v((Pt) => s(nt, Pt), [() => {
        var Pt;
        return d()(Bs((Pt = u()) == null ? void 0 : Pt.reason) || "Sign in to your account");
      }]), c(Pe, nt);
    };
    h(U, (Pe) => {
      var nt;
      (nt = u()) != null && nt.valid ? Pe(Ae) : Pe(Ie, -1);
    });
  }
  t(ue), t(F);
  var pe = a(F, 2), R = r(pe), j = r(R, true);
  t(R), t(pe), t(D);
  var w = a(D, 2);
  {
    var z = (Pe) => {
      var nt = Eu(), Pt = r(nt), xe = r(Pt, true);
      t(Pt);
      var We = a(Pt, 2), vt = r(We), rt = r(vt, true);
      t(vt);
      var ce = a(vt, 2), Ut = r(ce, true);
      t(ce), t(We), t(nt), v((Rt, Ge, we) => {
        s(xe, Rt), s(rt, Ge), s(Ut, we);
      }, [() => d()("You'll need your username and password to sign in again."), () => d()("Cancel"), () => d()("Log out")]), g("click", vt, () => l($, false)), g("click", ce, () => {
        var Rt;
        l($, false), (Rt = i.onlogout) == null || Rt.call(i);
      }), c(Pe, nt);
    };
    h(w, (Pe) => {
      e($) && Pe(z);
    });
  }
  t(Y);
  var b = a(Y, 2), P = r(b), ae = r(P), se = r(ae, true);
  t(ae);
  var te = a(ae, 2), je = r(te, true);
  t(te), t(P);
  var fe = a(P, 2), ct = r(fe), Oe = r(ct, true);
  t(ct), t(fe), t(b);
  var Ye = a(b, 2), at = r(Ye), _e = r(at), O = r(_e, true);
  t(_e);
  var ee = a(_e, 2), re = r(ee, true);
  t(ee), t(at);
  var Ue = a(at, 2), st = r(Ue), dt = r(st, true);
  t(st), t(Ue), t(Ye), t(X), v((Pe, nt, Pt, xe, We, vt, rt, ce) => {
    s(be, Pe), s(j, nt), s(se, Pt), s(je, xe), s(Oe, We), s(O, vt), s(re, rt), s(dt, ce);
  }, [() => d()("Account time"), () => d()("Log out"), () => d()("Madium files"), () => {
    var Pe;
    return (Pe = o()) != null && Pe.ready ? d()("Ready to launch") : d()("Setup or repair needed");
  }, () => d()("Install or repair"), () => d()("Support report"), () => d()("Copy app and installation details for troubleshooting."), () => d()("Copy report")]), g("click", R, () => l($, true)), g("click", ct, () => {
    var Pe;
    return (Pe = i.onsetup) == null ? void 0 : Pe.call(i);
  }), g("click", st, N), c(n, X), Tr(), f();
}
Jr(["click"]);
const Zn = Ln(null);
function ps(n) {
  return n === null ? null : `0x${(n >>> 0).toString(16).toUpperCase().padStart(8, "0")}`;
}
const Ji = { seed: Zn, label: Ul(Zn, ps), async load() {
  try {
    const n = await ea("get_hwid_seed");
    return Zn.set(n), n;
  } catch (n) {
    return console.error(`[hwid] couldn't read the seed: ${n}`), Zn.set(null), null;
  }
}, async randomize() {
  try {
    const n = await ea("randomize_hwid_seed");
    return Zn.set(n), Wt.success("HWID seed randomized", { message: ps(n) ?? void 0 }), n;
  } catch (n) {
    return console.error(`[hwid] randomize failed: ${n}`), Wt.error("Couldn't randomize the HWID seed", { message: String(n) }), null;
  }
} };
var Tu = p('<span class="text-[12.5px] leading-relaxed text-text-muted"> </span>'), Lu = p('<input type="number"/>'), Ru = p('<input type="text"/>'), Iu = p('<span class="font-mono text-[11px] text-text-muted"> </span>'), Nu = p('<div class="flex flex-col items-end gap-1.5"><button class="flex h-8 min-w-28 items-center justify-center gap-1.5 rounded-md bg-bg-elevated px-3 text-[12.5px] font-medium text-text-secondary ring-1 ring-inset ring-line cursor-pointer transition-colors hover:text-text-primary disabled:pointer-events-none disabled:opacity-50"><!> </button> <!></div>'), ju = p('<div class="flex items-center gap-1.5"><button> </button> <button class="grid size-8 place-items-center rounded-md text-text-muted ring-1 ring-inset ring-line transition-colors hover:text-text-primary disabled:pointer-events-none disabled:opacity-35 cursor-pointer"><!></button></div>'), Fu = p('<div><div><span> </span> <!></div>  <div class="settings-control shrink-0 pt-0.5 svelte-anx9w7"><!></div></div>'), Ou = p('<button class="grid size-4 place-items-center rounded text-text-muted hover:text-text-primary cursor-pointer"><!></button>'), Du = p('<button><!> <span class="text-[13px] font-medium"> </span></button>'), Uu = p('<span class="inline-flex items-center gap-1.5"><!> </span>'), Bu = p('<div class="flex flex-col gap-2 rounded-md bg-bg-elevated p-3 ring-1 ring-inset ring-line"><span class="text-[12px] font-medium text-text-primary"> </span> <span class="text-[11px] leading-relaxed text-text-muted"> </span> <div class="mt-1 flex gap-2"><button class="flex-1 h-7 rounded text-[12px] text-text-muted hover:text-text-primary cursor-pointer transition-colors"> </button> <button class="flex-1 h-7 rounded bg-text-primary text-[12px] font-medium text-bg-base hover:brightness-95 cursor-pointer transition-[filter] disabled:pointer-events-none disabled:opacity-60"><!></button></div></div>'), Wu = p('<button class="flex h-8 w-full items-center justify-center gap-2 rounded-md text-[12px] text-text-muted ring-1 ring-inset ring-line hover:text-text-primary hover:ring-text-primary/25 transition-[color,box-shadow] cursor-pointer"><!> </button>'), Yu = p('<div class="py-16 text-center text-[13px] text-text-muted"> </div>'), Hu = p('<section class="mb-8"><button class="mb-2 flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-text-muted hover:text-text-primary transition-colors cursor-pointer"><!> </button> <div class="flex flex-col divide-y divide-line/40"></div></section>'), Vu = p('<div><div class="mb-8"><h2 class="text-[24px] font-semibold leading-none tracking-[-0.015em] text-text-primary"> </h2> <p class="mt-2.5 text-[13.5px] leading-relaxed text-text-muted"> <span class="font-semibold text-text-secondary"> </span></p></div> <!></div>'), qu = p('<p class="mt-2.5 text-[13.5px] leading-relaxed text-text-muted"> </p>'), Gu = p('<div class="mb-10"><!></div>'), Ku = p('<section class="relative z-10 rounded-xl bg-bg-elevated/45 ring-1 ring-inset ring-line/70"><div class="border-b border-line/60 px-3.5 py-2.5"><h3 class="text-[11px] font-semibold uppercase tracking-[0.08em] text-text-muted"> </h3></div> <div class="divide-y divide-line/40 px-3.5"></div></section>'), Xu = p('<div class="grid items-start gap-3 xl:grid-cols-[repeat(3,minmax(0,1fr))_minmax(360px,1.18fr)]"><!> <!></div>'), Ju = p('<section class="border-t border-line/50 pt-5"><h3 class="mb-1 text-[11px] font-semibold uppercase tracking-[0.08em] text-text-muted"> </h3> <div class="flex flex-col divide-y divide-line/40"></div></section>'), Qu = p('<div class="flex flex-col divide-y divide-line/40"></div>'), Zu = p('<button class="mt-6 flex h-8 items-center gap-2 rounded-md px-3 text-[12.5px] text-text-muted hover:text-text-primary cursor-pointer transition-colors"><!> </button>'), ep = p("<!> <!> <!>", 1), tp = p('<div><div><h2 class="text-[24px] font-semibold leading-none tracking-[-0.015em] text-text-primary"> </h2> <!></div> <!></div>'), rp = p('<div class="flex h-full w-full bg-bg-base text-text-primary"><aside class="flex w-[clamp(200px,24vw,256px)] shrink-0 flex-col border-r border-line"><div class="flex shrink-0 flex-col gap-4 px-4 pt-5 pb-4"><h1 class="text-[22px] font-semibold leading-none tracking-[-0.02em] text-text-primary"> </h1> <label class="flex h-8 items-center gap-2 rounded-md bg-bg-elevated px-2.5 ring-1 ring-inset ring-line/60 focus-within:ring-text-primary/25 transition-[box-shadow]"><!> <input class="min-w-0 flex-1 bg-transparent text-[12px] text-text-primary placeholder:text-text-muted focus:outline-none"/> <!></label></div> <nav class="flex min-h-0 flex-1 flex-col gap-0.5 overflow-y-auto px-2 pb-3"></nav> <div class="shrink-0 border-t border-line p-3"><!></div></aside> <div class="settings-scroll min-h-0 flex-1 overflow-y-auto svelte-anx9w7"><div><!></div></div></div>');
function ap(n, i) {
  Pr(i, true);
  const o = () => _t(Hr, "$t", u), x = () => _t(Wa, "$fx_on", u), d = () => _t(f, "$hwid_label", u), [u, y] = Rr(), f = Ji.label;
  let $ = Pa(i, "category", 19, () => cn[0].id), m = M(Yr({})), C = M(Yr(cn[0].id)), A = M(null), N = M(""), X = M(false), Y = M(false), D = "";
  const F = hr.subscribe((Ge) => {
    l(m, Ge, true);
  });
  pn(() => F()), Ba(() => {
    Ji.load();
  });
  function K(Ge, we) {
    hr.set_value(Ge, we);
  }
  function be(Ge, we, V, yt) {
    const It = Number(we);
    Number.isFinite(It) && K(Ge, Math.min(yt, Math.max(V, It)));
  }
  async function ue(Ge) {
    if (l(C, Ge, true), l(N, ""), Ge === "decompiler") try {
      await ea("request_executor_settings");
    } catch (we) {
      console.error(`[decompiler] couldn't request current settings: ${we}`);
    }
  }
  xa(() => {
    const Ge = cn.some((we) => we.id === $()) ? $() : cn[0].id;
    D !== $() && (D = $(), e(C) !== Ge && ue(Ge));
  });
  let U = M(null);
  const Ae = { randomize_hwid: () => Ji.randomize() };
  async function Ie(Ge, we) {
    if (!e(U)) {
      l(U, Ge, true);
      try {
        await Ae[we]();
      } finally {
        l(U, null);
      }
    }
  }
  async function pe() {
    const Ge = cn.find((V) => V.id === "keybinds"), we = Object.fromEntries(((Ge == null ? void 0 : Ge.settings) ?? []).map((V) => [V.key, V.default]));
    await hr.set_values(we);
  }
  async function R() {
    if (!e(Y)) {
      l(Y, true);
      try {
        await hr.reset_defaults(), l(X, false);
      } finally {
        l(Y, false);
      }
    }
  }
  function j(Ge) {
    l(A, Ge, true);
  }
  function w(Ge, we) {
    if (e(A) !== we) return;
    Ge.preventDefault();
    const V = [];
    Ge.ctrlKey && V.push("Ctrl"), Ge.shiftKey && V.push("Shift"), Ge.altKey && V.push("Alt"), Ge.metaKey && V.push("Meta");
    const yt = Ge.key;
    ["Control", "Shift", "Alt", "Meta"].includes(yt) || (V.push(yt === " " ? "Space" : yt.length === 1 ? yt.toUpperCase() : yt), K(we, V.join("+")), l(A, null));
  }
  const z = { general: { title: "General", hint: "Core app behavior, startup, performance." }, client: { title: "Client", hint: "How the injected client behaves in Roblox." }, decompiler: { title: "Decompiler", hint: "Control how decompiled scripts are recovered and formatted." }, editor: { title: "Editor", hint: "Text editor, font, and editing behavior." }, appearance: { title: "Appearance", hint: "Theme, colors, and visual settings." }, custom_css: { title: "Custom CSS", hint: "Personal interface styles." }, mcp: { title: "MCP server", hint: "Connect AI clients and control which Madium tools they can use." }, keybinds: { title: "Keybinds", hint: "Keyboard shortcuts." }, language: { title: "Language", hint: "The language Madium is shown in." }, system: { title: "System", hint: "Maintenance, defender, and help." }, files: { title: "Files", hint: "Choose where your scripts and workspace live." }, account: { title: "Account", hint: "Manage your time and support details." } }, b = S(() => cn.find((Ge) => Ge.id === e(C))), P = S(() => z[e(b).id] ?? { title: e(b).label, hint: "" }), ae = S(() => [{ title: "Recovery", settings: e(b).id === "decompiler" ? e(b).settings.slice(0, 13) : [] }, { title: "Output", settings: e(b).id === "decompiler" ? e(b).settings.slice(13, 24) : [] }, { title: "Style", settings: e(b).id === "decompiler" ? e(b).settings.slice(24) : [] }]), se = S(() => e(b).id === "appearance" ? e(b).settings.filter((Ge) => Ge.key.startsWith("motion.")) : []), te = S(() => e(N).trim().toLowerCase()), je = S(() => e(te).length >= 2), fe = S(() => e(je) ? cn.flatMap((Ge) => Ge.settings.filter((we) => {
    var V;
    return we.label.toLowerCase().includes(e(te)) || o()(we.label).toLowerCase().includes(e(te)) || (((V = we.description) == null ? void 0 : V.toLowerCase().includes(e(te))) ?? false) || (we.description ? o()(we.description).toLowerCase().includes(e(te)) : false) || we.key.toLowerCase().includes(e(te));
  }).map((we) => ({ category: Ge, setting: we }))) : []), ct = S(() => () => {
    const Ge = /* @__PURE__ */ new Map();
    for (const we of e(fe)) {
      const V = Ge.get(we.category.id) ?? [];
      V.push(we), Ge.set(we.category.id, V);
    }
    return [...Ge.entries()].map(([we, V]) => ({ category: cn.find((yt) => yt.id === we), hits: V }));
  });
  var Oe = rp();
  {
    const Ge = (we, V = Ja, yt) => {
      let It = Hn(() => Es(yt == null ? void 0 : yt(), false));
      var er = Fu(), Ht = r(er), $t = r(Ht), Ct = r($t, true);
      t($t);
      var bt = a($t, 2);
      {
        var Tt = (Fe) => {
          var ve = Tu(), xt = r(ve, true);
          t(ve), v((Ot) => s(xt, Ot), [() => o()(V().description)]), c(Fe, ve);
        };
        h(bt, (Fe) => {
          V().description && !e(It) && Fe(Tt);
        });
      }
      t(Ht);
      var Vt = a(Ht, 2), ge = r(Vt);
      {
        var H = (Fe) => {
          const ve = S(() => !!e(m)[V().key]);
          an(Fe, { get checked() {
            return e(ve);
          }, onchange: (xt) => K(V().key, xt) });
        }, ke = (Fe) => {
          Xo(Fe, { get value() {
            return e(m)[V().key];
          }, get options() {
            return V().option.options;
          }, onchange: (ve) => K(V().key, ve) });
        }, _ = (Fe) => {
          {
            let ve = S(() => V().option.options());
            Xo(Fe, { get value() {
              return e(m)[V().key];
            }, get options() {
              return e(ve);
            }, onchange: (xt) => K(V().key, xt) });
          }
        }, L = (Fe) => {
          const ve = S(() => e(m)[V().key]);
          {
            let xt = S(() => V().option.unit ?? ""), Ot = S(() => e(It) ? "w-28" : "w-44");
            rn(Fe, { get value() {
              return e(ve);
            }, get min() {
              return V().option.min;
            }, get max() {
              return V().option.max;
            }, get step() {
              return V().option.step;
            }, get unit() {
              return e(xt);
            }, oninput: (Mr) => K(V().key, Number(Mr.currentTarget.value)), get class() {
              return e(Ot);
            } });
          }
        }, Ve = (Fe) => {
          const ve = S(() => V().option);
          var xt = Lu();
          la(xt), v(() => {
            Pn(xt, e(m)[V().key]), Z(xt, "min", e(ve).min), Z(xt, "max", e(ve).max), Z(xt, "step", e(ve).step ?? 1), Me(xt, 1, `h-7 rounded-md bg-bg-elevated px-2 font-mono text-[11.5px] text-text-primary ring-1 ring-inset ring-line focus:outline-none focus:ring-text-primary/25 transition-[box-shadow] ${e(It) ? "w-20" : "w-32"}`);
          }), $a("blur", xt, (Ot) => be(V().key, Ot.currentTarget.value, e(ve).min, e(ve).max)), c(Fe, xt);
        }, He = (Fe) => {
          var ve = Ru();
          la(ve), v(() => {
            Pn(ve, e(m)[V().key]), Z(ve, "placeholder", V().option.placeholder), Me(ve, 1, `h-7 rounded-md bg-bg-elevated px-2 text-[12px] text-text-primary placeholder:text-text-muted ring-1 ring-inset ring-line focus:outline-none focus:ring-text-primary/25 transition-[box-shadow] ${e(It) ? "w-24" : "w-48"}`);
          }), $a("blur", ve, (xt) => K(V().key, xt.currentTarget.value)), c(Fe, ve);
        }, At = (Fe) => {
          const ve = S(() => e(U) === V().key);
          var xt = Nu(), Ot = r(xt), Mr = r(Ot);
          {
            var Qt = (le) => {
              vr(le, { size: 12 });
            };
            h(Mr, (le) => {
              e(ve) && le(Qt);
            });
          }
          var Sr = a(Mr);
          t(Ot);
          var ar = a(Ot, 2);
          {
            var Te = (le) => {
              var q = Iu(), ne = r(q, true);
              t(q), v((et) => s(ne, et), [() => o()("Current seed: {seed}", { seed: d() })]), c(le, q);
            };
            h(ar, (le) => {
              V().option.action === "randomize_hwid" && d() && le(Te);
            });
          }
          t(xt), v((le) => {
            Ot.disabled = e(ve), s(Sr, ` ${le ?? ""}`);
          }, [() => o()(V().option.label)]), g("click", Ot, () => Ie(V().key, V().option.action)), c(Fe, xt);
        }, gt = (Fe) => {
          const ve = S(() => e(A) === V().key);
          var xt = ju(), Ot = r(xt), Mr = r(Ot, true);
          t(Ot);
          var Qt = a(Ot, 2), Sr = r(Qt);
          E(Sr, { name: "x", size: 12 }), t(Qt), t(xt), v((ar, Te) => {
            Me(Ot, 1, `min-w-28 h-8 px-3 rounded-md font-mono text-[11.5px] text-center cursor-pointer transition-colors
                                ${e(ve) ? "bg-bg-elevated text-text-primary ring-1 ring-inset ring-text-primary/40" : "bg-bg-elevated text-text-secondary ring-1 ring-inset ring-line hover:text-text-primary"}`), s(Mr, ar), Qt.disabled = !e(m)[V().key], Z(Qt, "aria-label", Te);
          }, [() => e(ve) ? o()("Press keys") : e(m)[V().key] || o()("Unbound"), () => o()("Unbind shortcut")]), g("click", Ot, () => j(V().key)), g("keydown", Ot, (ar) => w(ar, V().key)), $a("blur", Ot, () => l(A, null)), g("click", Qt, () => {
            K(V().key, ""), l(A, null);
          }), c(Fe, xt);
        };
        h(ge, (Fe) => {
          V().option.type === "toggle" ? Fe(H) : V().option.type === "dropdown" ? Fe(ke, 1) : V().option.type === "dynamic" ? Fe(_, 2) : V().option.type === "slider" ? Fe(L, 3) : V().option.type === "number" ? Fe(Ve, 4) : V().option.type === "text" ? Fe(He, 5) : V().option.type === "action" ? Fe(At, 6) : V().option.type === "keybind" && Fe(gt, 7);
        });
      }
      t(Vt), t(er), v((Fe, ve) => {
        Me(er, 1, `settings-row flex items-start justify-between ${e(It) ? "gap-3 py-2.5" : "gap-[clamp(20px,8vw,128px)] py-4"}
                ${V().option.type === "toggle" ? "cursor-pointer select-none" : ""}`, "svelte-anx9w7"), Me(Ht, 1, `flex min-w-0 flex-1 flex-col ${e(It) ? "gap-0.5" : "gap-1"}`), Z(Ht, "title", Fe), Me($t, 1, `font-semibold text-text-primary ${e(It) ? "text-[12px] leading-tight" : "text-[13.5px]"}`), s(Ct, ve);
      }, [() => e(It) && V().description ? o()(V().description) : void 0, () => o()(V().label)]), g("click", er, function(...Fe) {
        var ve;
        (ve = V().option.type === "toggle" ? () => K(V().key, !e(m)[V().key]) : void 0) == null || ve.apply(this, Fe);
      }), g("click", Vt, (Fe) => Fe.stopPropagation()), c(we, er);
    };
    var Ye = r(Oe), at = r(Ye), _e = r(at), O = r(_e, true);
    t(_e);
    var ee = a(_e, 2), re = r(ee);
    E(re, { name: "search", size: 13, class: "shrink-0 text-text-muted" });
    var Ue = a(re, 2);
    la(Ue);
    var st = a(Ue, 2);
    {
      var dt = (we) => {
        var V = Ou(), yt = r(V);
        E(yt, { name: "x", size: 11 }), t(V), v((It) => Z(V, "aria-label", It), [() => o()("Clear search")]), g("click", V, () => l(N, "")), c(we, V);
      };
      h(st, (we) => {
        e(N) && we(dt);
      });
    }
    t(ee), t(at);
    var Pe = a(at, 2);
    Jt(Pe, 21, () => cn, (we) => we.id, (we, V, yt, It) => {
      const er = S(() => !e(je) && e(C) === e(V).id);
      var Ht = Du(), $t = r(Ht);
      E($t, { get name() {
        return e(V).icon;
      }, size: 15, class: "shrink-0" });
      var Ct = a($t, 2), bt = r(Ct, true);
      t(Ct), t(Ht), v((Tt) => {
        Z(Ht, "data-glide-active", e(er) || void 0), Me(Ht, 1, `flex items-center gap-2.5 rounded-[8px] px-2.5 py-2 text-left cursor-pointer transition-[background-color,color] duration-[120ms]
                        ${e(er) ? x() ? "text-text-primary" : "bg-bg-elevated text-text-primary" : "text-text-muted hover:text-text-primary"}`), s(bt, Tt);
      }, [() => {
        var Tt;
        return o()(((Tt = z[e(V).id]) == null ? void 0 : Tt.title) ?? e(V).label);
      }]), g("click", Ht, () => ue(e(V).id)), c(we, Ht);
    }), t(Pe), yr(Pe, (we, V) => ya == null ? void 0 : ya(we, V), () => ({ kind: "pill", cls: "rounded-[8px] bg-bg-elevated", key: e(je) ? "" : e(C), find: (we) => we.querySelector("[data-glide-active]") }));
    var nt = a(Pe, 2), Pt = r(nt);
    {
      var xe = (we) => {
        var V = Bu(), yt = r(V), It = r(yt, true);
        t(yt);
        var er = a(yt, 2), Ht = r(er, true);
        t(er);
        var $t = a(er, 2), Ct = r($t), bt = r(Ct, true);
        t(Ct);
        var Tt = a(Ct, 2), Vt = r(Tt);
        {
          var ge = (ke) => {
            var _ = Uu(), L = r(_);
            vr(L, { size: 11 });
            var Ve = a(L);
            t(_), v((He) => s(Ve, ` ${He ?? ""}`), [() => o()("Resetting")]), c(ke, _);
          }, H = (ke) => {
            var _ = na();
            v((L) => s(_, L), [() => o()("Reset")]), c(ke, _);
          };
          h(Vt, (ke) => {
            e(Y) ? ke(ge) : ke(H, -1);
          });
        }
        t(Tt), t($t), t(V), v((ke, _, L) => {
          s(It, ke), s(Ht, _), s(bt, L), Tt.disabled = e(Y);
        }, [() => o()("Reset preferences?"), () => o()("Restores app and editor preferences. Themes, CSS, and media stay intact."), () => o()("Cancel")]), g("click", Ct, () => l(X, false)), g("click", Tt, R), c(we, V);
      }, We = (we) => {
        var V = Wu(), yt = r(V);
        E(yt, { name: "refresh", size: 12 });
        var It = a(yt);
        t(V), v((er) => s(It, ` ${er ?? ""}`), [() => o()("Reset preferences")]), g("click", V, () => l(X, true)), c(we, V);
      };
      h(Pt, (we) => {
        e(X) ? we(xe) : we(We, -1);
      });
    }
    t(nt), t(Ye);
    var vt = a(Ye, 2), rt = r(vt), ce = r(rt);
    {
      var Ut = (we) => {
        var V = Vu(), yt = r(V), It = r(yt), er = r(It, true);
        t(It);
        var Ht = a(It, 2), $t = r(Ht), Ct = a($t), bt = r(Ct);
        t(Ct), t(Ht), t(yt);
        var Tt = a(yt, 2);
        {
          var Vt = (H) => {
            var ke = Yu(), _ = r(ke, true);
            t(ke), v((L) => s(_, L), [() => o()("No settings match your search.")]), c(H, ke);
          }, ge = (H) => {
            var ke = ca(), _ = St(ke);
            Jt(_, 17, () => e(ct)(), (L) => L.category.id, (L, Ve) => {
              var He = Hu(), At = r(He), gt = r(At);
              E(gt, { get name() {
                return e(Ve).category.icon;
              }, size: 12 });
              var Fe = a(gt);
              t(At);
              var ve = a(At, 2);
              Jt(ve, 21, () => e(Ve).hits, (xt) => xt.setting.key, (xt, Ot) => {
                Ge(xt, () => e(Ot).setting);
              }), t(ve), t(He), v((xt) => s(Fe, ` ${xt ?? ""}`), [() => {
                var xt;
                return o()(((xt = z[e(Ve).category.id]) == null ? void 0 : xt.title) ?? e(Ve).category.label);
              }]), g("click", At, () => ue(e(Ve).category.id)), c(L, He);
            }), c(H, ke);
          };
          h(Tt, (H) => {
            e(fe).length === 0 ? H(Vt) : H(ge, -1);
          });
        }
        t(V), v((H, ke) => {
          s(er, H), s($t, `${ke ?? ""} `), s(bt, `\u201C${e(N) ?? ""}\u201D`);
        }, [() => o()("Search results"), () => o()(e(fe).length === 1 ? "{count} match for" : "{count} matches for", { count: e(fe).length })]), wa(1, V, () => nn, () => ({ y: 8 })), c(we, V);
      }, Rt = (we) => {
        var V = ca(), yt = St(V);
        Ii(yt, () => e(b).id, (It) => {
          var er = tp(), Ht = r(er), $t = r(Ht), Ct = r($t, true);
          t($t);
          var bt = a($t, 2);
          {
            var Tt = (He) => {
              var At = qu(), gt = r(At, true);
              t(At), v((Fe) => s(gt, Fe), [() => o()(e(P).hint)]), c(He, At);
            };
            h(bt, (He) => {
              e(P).hint && He(Tt);
            });
          }
          t(Ht);
          var Vt = a(Ht, 2);
          {
            var ge = (He) => {
              cu(He, {});
            }, H = (He) => {
              wu(He, {});
            }, ke = (He) => {
              pu(He, {});
            }, _ = (He) => {
              Au(He, {});
            }, L = (He) => {
              Pu(He, { get onlogout() {
                return i.onlogout;
              }, get onsetup() {
                return i.onsetup;
              } });
            }, Ve = (He) => {
              var At = ep(), gt = St(At);
              {
                var Fe = (ar) => {
                  var Te = Gu(), le = r(Te);
                  ru(le, {}), t(Te), c(ar, Te);
                };
                h(gt, (ar) => {
                  e(b).id === "appearance" && ar(Fe);
                });
              }
              var ve = a(gt, 2);
              {
                var xt = (ar) => {
                  var Te = Xu(), le = r(Te);
                  Jt(le, 17, () => e(ae), (ne) => ne.title, (ne, et) => {
                    var Ke = Ku(), qt = r(Ke), ut = r(qt), zt = r(ut, true);
                    t(ut), t(qt);
                    var Kt = a(qt, 2);
                    Jt(Kt, 21, () => e(et).settings, ($e) => $e.key, ($e, me) => {
                      Ge($e, () => e(me), () => true);
                    }), t(Kt), t(Ke), v(($e) => s(zt, $e), [() => o()(e(et).title)]), c(ne, Ke);
                  });
                  var q = a(le, 2);
                  zu(q, { get values() {
                    return e(m);
                  } }), t(Te), c(ar, Te);
                }, Ot = (ar) => {
                  var Te = Ju(), le = r(Te), q = r(le, true);
                  t(le);
                  var ne = a(le, 2);
                  Jt(ne, 21, () => e(se), (et) => et.key, (et, Ke) => {
                    Ge(et, () => e(Ke));
                  }), t(ne), t(Te), v((et) => s(q, et), [() => o()("Motion")]), c(ar, Te);
                }, Mr = (ar) => {
                  var Te = Qu();
                  Jt(Te, 21, () => e(b).settings, (le) => le.key, (le, q) => {
                    Ge(le, () => e(q));
                  }), t(Te), c(ar, Te);
                };
                h(ve, (ar) => {
                  e(b).id === "decompiler" ? ar(xt) : e(b).id === "appearance" && e(se).length > 0 ? ar(Ot, 1) : e(b).settings.length > 0 && ar(Mr, 2);
                });
              }
              var Qt = a(ve, 2);
              {
                var Sr = (ar) => {
                  var Te = Zu(), le = r(Te);
                  E(le, { name: "refresh", size: 13 });
                  var q = a(le);
                  t(Te), v((ne) => s(q, ` ${ne ?? ""}`), [() => o()("Reset all keybinds")]), g("click", Te, pe), c(ar, Te);
                };
                h(Qt, (ar) => {
                  e(b).id === "keybinds" && e(b).settings.length > 0 && ar(Sr);
                });
              }
              c(He, At);
            };
            h(Vt, (He) => {
              e(b).id === "custom_css" ? He(ge) : e(b).id === "mcp" ? He(H, 1) : e(b).id === "system" ? He(ke, 2) : e(b).id === "files" ? He(_, 3) : e(b).id === "account" ? He(L, 4) : He(Ve, -1);
            });
          }
          t(er), v((He) => {
            Me(Ht, 1, Ws(e(b).id === "decompiler" ? "mb-5" : "mb-8")), s(Ct, He);
          }, [() => o()(e(P).title)]), wa(1, er, () => nn, () => ({ y: 8 })), c(It, er);
        }), c(we, V);
      };
      h(ce, (we) => {
        e(je) ? we(Ut) : we(Rt, -1);
      });
    }
    t(rt), t(vt), t(Oe), v((we, V) => {
      s(O, we), Z(Ue, "placeholder", V), Me(rt, 1, `w-full pb-20 ${e(C) === "decompiler" ? "max-w-[1680px] px-[clamp(20px,3vw,48px)] pt-7" : e(C) === "mcp" ? "max-w-[1280px] px-[clamp(20px,4vw,72px)] pt-12" : "max-w-[1180px] px-[clamp(20px,4vw,72px)] pt-12"}`);
    }, [() => o()("Settings"), () => o()("Search settings")]), ma(Ue, () => e(N), (we) => l(N, we));
  }
  c(n, Oe), Tr(), y();
}
Jr(["click", "keydown"]);
var np = p('<span class="rounded bg-bg-active px-1.5 py-0.5 text-[10px] font-medium text-text-secondary ring-1 ring-inset ring-line"> </span>'), ip = p('<button class="grid size-7 place-items-center rounded-md text-text-muted hover:text-text-primary cursor-pointer"><!></button>'), op = p('<div class="flex h-full flex-col items-center justify-center gap-3 px-6 text-center text-text-muted"><img src="/launchers/roblox.png" alt="" class="mono-icon size-7 object-contain opacity-60"/> <p class="text-[13px] text-text-secondary"> </p> <button class="mt-1 flex h-8 items-center gap-1.5 rounded-md bg-text-primary px-3 text-[12.5px] font-medium text-bg-base cursor-pointer transition-[filter] hover:brightness-95 disabled:pointer-events-none disabled:opacity-50"><!> Launch Roblox</button></div>'), sp = p('<button class="text-[12px] text-text-secondary hover:text-text-primary cursor-pointer transition-colors"> </button>'), lp = p('<img alt="" class="size-full object-cover"/>'), cp = p('<img src="/launchers/roblox.png" alt="" class="mono-icon size-[15px] object-contain opacity-70"/>'), dp = p('<span class="shrink-0 rounded bg-success-soft px-1.5 py-px text-[10px] font-medium text-success ring-1 ring-inset ring-success/25"> </span>'), up = p('<button class="grid size-7 place-items-center rounded-md text-text-muted opacity-0 transition-opacity duration-[140ms] hover:text-danger cursor-pointer group-hover:opacity-100"><!></button>'), pp = p('<li class="group flex items-center gap-3 rounded-md bg-bg-elevated p-2.5 pr-2 ring-1 ring-inset ring-line/60"><div class="grid size-9 shrink-0 place-items-center overflow-hidden rounded-full bg-bg-base ring-1 ring-inset ring-line"><!></div> <div class="min-w-0 flex-1"><div class="flex items-center gap-1.5"><span class="truncate text-[12.5px] font-medium text-text-primary"> </span> <!></div> <div class="mt-0.5 flex items-center gap-1.5 text-[11px] text-text-muted"><span></span> <span> </span> <span class="text-text-muted/50">\xB7</span> <span class="truncate"> </span> <span class="text-text-muted/50">\xB7</span> <span class="shrink-0 tabular-nums"> </span></div></div> <div class="flex shrink-0 items-center gap-1"><!> <!></div></li>'), vp = p('<button class="mt-1 flex items-center justify-center gap-1.5 py-1 text-[12px] text-text-muted hover:text-danger cursor-pointer transition-colors"><!> </button>'), xp = p('<div class="flex flex-col gap-3 px-3 py-3"><div class="flex items-center justify-between px-1"><span class="text-[11px] text-text-muted"> </span> <!></div> <ul class="flex flex-col gap-1.5"></ul> <!></div>'), mp = p('<main class="flex h-full min-h-0 flex-col bg-bg-base text-text-primary"><header class="flex h-11 shrink-0 items-center gap-2 border-b border-line px-4"><h1 class="flex-1 text-[13px] font-semibold tracking-tight"> </h1> <!> <!></header> <div class="min-h-0 flex-1 overflow-y-auto"><!></div></main>');
function fp(n, i) {
  Pr(i, true);
  const o = () => _t($, "$instances", y), x = () => _t(m, "$executeTargets", y), d = () => _t(Hr, "$t", y), u = () => _t(C, "$launching", y), [y, f] = Rr(), $ = aa.instances, m = aa.executeTargets, C = Wr.launching;
  let A = M(Yr(Date.now())), N = M(Yr(/* @__PURE__ */ new Set())), X = null;
  Ba(() => {
    X = setInterval(() => l(A, Date.now(), true), 1e3);
  }), pn(() => {
    X && clearInterval(X);
  });
  const Y = S(() => o().length > 0 && o().every((b) => x().has(b.pid)));
  function D(b) {
    l(N, new Set(e(N)).add(b), true);
  }
  function F(b) {
    const P = Math.max(0, Math.floor(b / 1e3)), ae = Math.floor(P / 3600), se = Math.floor(P % 3600 / 60);
    return ae > 0 ? `${ae}h ${se}m` : se > 0 ? `${se}m` : `${P % 60}s`;
  }
  var K = mp(), be = r(K), ue = r(be), U = r(ue, true);
  t(ue);
  var Ae = a(ue, 2);
  {
    var Ie = (b) => {
      var P = np(), ae = r(P, true);
      t(P), v(() => s(ae, o().length)), c(b, P);
    };
    h(Ae, (b) => {
      o().length > 0 && b(Ie);
    });
  }
  var pe = a(Ae, 2);
  Er(pe, { label: "Close panel", children: (b, P) => {
    var ae = ip(), se = r(ae);
    E(se, { name: "x", size: 13 }), t(ae), v((te) => Z(ae, "aria-label", te), [() => d()("Close clients panel")]), g("click", ae, () => {
      var te;
      return (te = i.onclose) == null ? void 0 : te.call(i);
    }), c(b, ae);
  }, $$slots: { default: true } }), t(be);
  var R = a(be, 2), j = r(R);
  {
    var w = (b) => {
      var P = op(), ae = a(r(P), 2), se = r(ae, true);
      t(ae);
      var te = a(ae, 2), je = r(te);
      {
        var fe = (Oe) => {
          vr(Oe, { size: 12 });
        }, ct = (Oe) => {
          E(Oe, { name: "play", size: 12 });
        };
        h(je, (Oe) => {
          u() ? Oe(fe) : Oe(ct, -1);
        });
      }
      ga(), t(te), t(P), v((Oe) => {
        s(se, Oe), te.disabled = u();
      }, [() => d()("No Roblox clients running")]), g("click", te, () => Wr.launch()), c(b, P);
    }, z = (b) => {
      var P = xp(), ae = r(P), se = r(ae), te = r(se, true);
      t(se);
      var je = a(se, 2);
      {
        var fe = (at) => {
          var _e = sp(), O = r(_e, true);
          t(_e), v((ee) => s(O, ee), [() => e(Y) ? d()("Clear") : d()("Select all")]), g("click", _e, () => e(Y) ? aa.deselect_all() : aa.select_all()), c(at, _e);
        };
        h(je, (at) => {
          o().length >= 2 && at(fe);
        });
      }
      t(ae);
      var ct = a(ae, 2);
      Jt(ct, 5, o, (at) => at.pid, (at, _e) => {
        var O = pp(), ee = r(O), re = r(ee);
        {
          var Ue = ($t) => {
            var Ct = lp();
            v((bt) => Z(Ct, "src", bt), [() => aa.avatar(e(_e))]), $a("error", Ct, () => D(e(_e).pid)), Li(Ct), c($t, Ct);
          }, st = S(() => aa.avatar(e(_e)) && !e(N).has(e(_e).pid)), dt = ($t) => {
            var Ct = cp();
            c($t, Ct);
          };
          h(re, ($t) => {
            e(st) ? $t(Ue) : $t(dt, -1);
          });
        }
        t(ee);
        var Pe = a(ee, 2), nt = r(Pe), Pt = r(nt), xe = r(Pt, true);
        t(Pt);
        var We = a(Pt, 2);
        {
          var vt = ($t) => {
            {
              let Ct = S(() => e(_e).client_version ? ` \xB7 client ${e(_e).client_version}` : "");
              Er($t, { get label() {
                return `Madium is attached${e(Ct) ?? ""}`;
              }, children: (bt, Tt) => {
                var Vt = dp(), ge = r(Vt, true);
                t(Vt), v((H) => s(ge, H), [() => d()("Attached")]), c(bt, Vt);
              }, $$slots: { default: true } });
            }
          };
          h(We, ($t) => {
            e(_e).attached && $t(vt);
          });
        }
        t(nt);
        var rt = a(nt, 2), ce = r(rt), Ut = a(ce, 2), Rt = r(Ut, true);
        t(Ut);
        var Ge = a(Ut, 4), we = r(Ge, true);
        t(Ge);
        var V = a(Ge, 4), yt = r(V, true);
        t(V), t(rt), t(Pe);
        var It = a(Pe, 2), er = r(It);
        {
          let $t = S(() => x().has(e(_e).pid) ? "Receives scripts" : "Skipped when executing");
          Er(er, { get label() {
            return e($t);
          }, children: (Ct, bt) => {
            {
              let Tt = S(() => x().has(e(_e).pid));
              an(Ct, { get checked() {
                return e(Tt);
              }, onchange: () => aa.toggle_execute_target(e(_e).pid) });
            }
          }, $$slots: { default: true } });
        }
        var Ht = a(er, 2);
        Er(Ht, { label: "Close client", children: ($t, Ct) => {
          var bt = up(), Tt = r(bt);
          E(Tt, { name: "x-circle", size: 13 }), t(bt), v((Vt) => Z(bt, "aria-label", Vt), [() => d()("Close this client")]), g("click", bt, () => aa.kill(e(_e).pid)), c($t, bt);
        }, $$slots: { default: true } }), t(It), t(O), v(($t, Ct, bt, Tt) => {
          s(xe, $t), Me(ce, 1, `size-1.5 rounded-full ${e(_e).in_game ? "bg-success" : "bg-text-muted/60"}`), s(Rt, Ct), s(we, bt), s(yt, Tt);
        }, [() => aa.title(e(_e)), () => e(_e).in_game ? d()("In game") : d()("Menu"), () => aa.subtitle(e(_e)), () => F(e(A) - e(_e).start_time * 1e3)]), c(at, O);
      }), t(ct);
      var Oe = a(ct, 2);
      {
        var Ye = (at) => {
          var _e = vp(), O = r(_e);
          E(O, { name: "x-circle", size: 12 });
          var ee = a(O);
          t(_e), v((re) => s(ee, ` ${re ?? ""}`), [() => d()("Close all clients")]), g("click", _e, () => aa.kill_all()), c(at, _e);
        };
        h(Oe, (at) => {
          o().length > 1 && at(Ye);
        });
      }
      t(P), v((at) => s(te, at), [() => d()("Scripts run on the selected clients.")]), wa(1, P, () => nn, () => ({ y: 8 })), c(b, P);
    };
    h(j, (b) => {
      o().length === 0 ? b(w) : b(z, -1);
    });
  }
  t(R), t(K), v((b) => s(U, b), [() => d()("Clients")]), c(n, K), Tr(), f();
}
Jr(["click"]);
const Dn = Ln([]), Qi = Ln(false), Zi = Ln(/* @__PURE__ */ new Set()), eo = Ln(/* @__PURE__ */ new Set()), ei = Ln({ enabled: false, active: false, supported: false, lastError: null }), po = Ln(true);
let yi = 0, vs = Promise.resolve();
async function xs(n) {
  yi += 1, po.set(true);
  const i = vs;
  let o;
  vs = new Promise((x) => o = x), await i;
  try {
    return await n();
  } finally {
    o(), yi = Math.max(0, yi - 1), po.set(yi > 0);
  }
}
function wi(n) {
  Dn.update((i) => {
    const o = i.findIndex((d) => d.id === n.id);
    if (o < 0) return [...i, n];
    const x = i.slice();
    return x[o] = n, x;
  });
}
function ki(n, i, o) {
  n.update((x) => {
    const d = new Set(x);
    return o ? d.add(i) : d.delete(i), d;
  });
}
function Ga(n) {
  return typeof n == "string" ? n : n instanceof Error ? n.message : String(n);
}
const pa = { records: Dn, loading: Qi, refreshing: Zi, launching: eo, multiInstanceStatus: ei, multiInstanceBusy: po, async load_multi_instance_status() {
  return xs(async () => {
    try {
      const n = await ea("get_roblox_multi_instance_status");
      return ei.set(n), n;
    } catch (n) {
      const i = Ga(n);
      return ei.set({ enabled: false, active: false, supported: false, lastError: i }), console.error(`[accounts] multi-instance status failed: ${i}`), null;
    }
  });
}, async set_multi_instance(n) {
  return xs(async () => {
    try {
      const i = await ea("set_roblox_multi_instance_enabled", { enabled: n });
      return ei.set(i), Wt.success(n ? "Multi-instance enabled" : "Multi-instance disabled", { message: n ? "New Roblox launches can stay open together." : "Roblox will return to single-client behavior." }), i;
    } catch (i) {
      const o = Ga(i);
      return ei.update((x) => ({ ...x, lastError: o })), Wt.error("Couldn't change multi-instance", { message: o }), null;
    }
  });
}, async load() {
  Qi.set(true);
  try {
    const n = await ea("list_roblox_accounts");
    return Dn.set(n), n;
  } catch (n) {
    return console.error(`[accounts] load failed: ${Ga(n)}`), Wt.error("Couldn't load accounts", { message: Ga(n) }), [];
  } finally {
    Qi.set(false);
  }
}, async add_cookie(n, i) {
  try {
    const o = await ea("add_roblox_account", { cookie: n, alias: i.alias, description: i.description, gameTarget: i.gameTarget });
    return wi(o), Wt.success("Account added", { message: o.alias || o.displayName || o.username }), o;
  } catch (o) {
    return Wt.error("Couldn't add account", { message: Ga(o) }), null;
  }
}, async add_browser(n) {
  try {
    const i = await ea("begin_roblox_account_login", { alias: n.alias, description: n.description, gameTarget: n.gameTarget });
    return wi(i), Wt.success("Account added", { message: i.alias || i.displayName || i.username }), i;
  } catch (i) {
    const o = Ga(i);
    return !o.toLowerCase().includes("closed") && !o.toLowerCase().includes("cancel") && Wt.error("Roblox sign-in failed", { message: o }), null;
  }
}, async cancel_browser_login() {
  try {
    await ea("cancel_roblox_account_login");
  } catch (n) {
    console.error(`[accounts] cancel login failed: ${Ga(n)}`);
  }
}, async update(n, i) {
  try {
    const o = await ea("update_roblox_account", { accountId: n, alias: i.alias, description: i.description, gameTarget: i.gameTarget });
    return wi(o), Wt.success("Account updated"), o;
  } catch (o) {
    return Wt.error("Couldn't update account", { message: Ga(o) }), null;
  }
}, async remove(n) {
  try {
    return await ea("remove_roblox_account", { accountId: n }), Dn.update((i) => i.filter((o) => o.id !== n)), Wt.success("Account removed"), true;
  } catch (i) {
    return Wt.error("Couldn't remove account", { message: Ga(i) }), false;
  }
}, async refresh(n) {
  ki(Zi, n, true);
  try {
    const i = await ea("refresh_roblox_account", { accountId: n });
    return wi(i), i;
  } catch (i) {
    return Wt.error("Couldn't verify account", { message: Ga(i) }), null;
  } finally {
    ki(Zi, n, false);
  }
}, async refresh_all() {
  const n = dn(Dn);
  n.length !== 0 && (await Promise.all(n.map((i) => pa.refresh(i.id))), Wt.success("Accounts refreshed", { message: dc("{count} checked", { count: n.length }) }));
}, async launch(n, i, o) {
  ki(eo, n, true);
  try {
    const x = await ea("launch_roblox_account", { accountId: n, gameTarget: i, installPath: o });
    return Dn.update((d) => d.map((u) => u.id === n ? { ...u, lastUsedAt: Date.now() } : u)), await aa.refresh(), x;
  } catch (x) {
    return Wt.error("Couldn't launch account", { message: Ga(x) }), null;
  } finally {
    ki(eo, n, false), await pa.load_multi_instance_status();
  }
} }, ms = 8, fs = 3, _s = 7, _p = 380, gp = 600, bp = 8, hp = "position:absolute;left:-0.75px;top:-2.5px;width:1.5px;height:5px;border-radius:1px;background:currentColor";
let to = 0;
const En = (n) => Math.round(n * 100) / 100;
function yp(n) {
  return n ? n instanceof Element ? n.isConnected ? n.getBoundingClientRect() : null : n : null;
}
function nl(n) {
  if (typeof document > "u" || !document.body || !Rn() || to >= bp) return;
  const i = yp(n);
  if (!i || !(i.width > 0) || !(i.height > 0) || typeof document.body.animate != "function") return;
  const o = i.left + i.width / 2, x = i.top + i.height / 2, d = i.width / 2 + fs, u = i.height / 2 + fs, y = document.createElement("div");
  y.setAttribute("aria-hidden", "true"), y.style.cssText = `position:fixed;left:${En(o)}px;top:${En(x)}px;width:0;height:0;pointer-events:none;z-index:2500;color:var(--theme-text-primary)`;
  const f = [];
  for (let A = 0; A < ms; A++) {
    const N = document.createElement("span");
    N.style.cssText = hp, y.appendChild(N), f.push(N);
  }
  document.body.appendChild(y), to++;
  let $ = false, m = 0;
  const C = () => {
    $ || ($ = true, window.clearTimeout(m), y.remove(), to--);
  };
  m = window.setTimeout(C, gp);
  try {
    const A = f.map((N, X) => {
      const Y = X * (360 / ms) + 22.5, D = Y * Math.PI / 180, F = Math.cos(D), K = Math.sin(D), be = F * d, ue = K * u, U = `rotate(${En(Y + 90)}deg)`;
      return N.animate([{ transform: `translate(${En(be)}px,${En(ue)}px) ${U} scaleY(1)`, opacity: 0.85 }, { transform: `translate(${En(be + _s * F)}px,${En(ue + _s * K)}px) ${U} scaleY(.4)`, opacity: 0 }], { duration: _p, easing: "cubic-bezier(.2,.7,.3,1)", fill: "forwards" });
    });
    Promise.all(A.map((N) => N.finished)).then(C, C);
  } catch {
    C();
  }
}
var wp = p('<span class="rounded bg-bg-active px-1.5 py-0.5 text-[10px] font-medium text-text-secondary ring-1 ring-inset ring-line"> </span>'), kp = p("<span></span>"), $p = p('<span class="flex h-8 items-center gap-2 rounded-md bg-bg-elevated px-2.5 ring-1 ring-inset ring-line/70"><span class="flex items-center gap-1.5 text-[10.5px] font-medium text-text-secondary" role="status" aria-live="polite"><!> </span> <!></span>'), zp = p('<button class="grid size-8 place-items-center rounded-md text-text-muted transition-colors hover:bg-bg-elevated hover:text-text-primary disabled:pointer-events-none disabled:opacity-40 cursor-pointer"><!></button>'), Sp = p('<button class="grid size-5 place-items-center text-text-muted hover:text-text-primary cursor-pointer"><!></button>'), Cp = p('<span class="text-[9px] opacity-70"> </span>'), Ap = p("<button> <!></button>"), Ep = p('<button class="text-text-muted hover:text-text-primary cursor-pointer"><!></button>'), Mp = p('<div class="flex shrink-0 flex-wrap items-center gap-2 border-b border-line/50 bg-bg-surface/40 px-4 py-2"><button><!></button> <span class="text-[11px] text-text-muted"> </span> <div class="min-w-[180px] flex-1"></div> <label class="flex h-8 min-w-[220px] max-w-[360px] flex-1 items-center gap-2 rounded-md bg-input-bg px-2.5 ring-1 ring-inset ring-line focus-within:ring-2 focus-within:ring-input-focus"><!> <input class="min-w-0 flex-1 bg-transparent text-[11.5px] text-text-primary outline-none placeholder:text-text-muted"/> <!></label> <button class="flex h-8 items-center gap-1.5 rounded-md bg-bg-elevated px-3 text-[11.5px] font-medium text-text-secondary ring-1 ring-inset ring-line transition-colors hover:text-text-primary disabled:pointer-events-none disabled:opacity-40 cursor-pointer"><!> </button></div>'), Pp = p('<div class="flex h-full items-center justify-center gap-2 text-[12.5px] text-text-muted"><!> </div>'), Tp = p('<div class="flex h-full min-h-[240px] flex-col items-center justify-center px-6 text-center"><div class="grid size-12 place-items-center rounded-xl bg-bg-elevated text-text-muted ring-1 ring-inset ring-line"><!></div> <h2 class="mt-4 text-[14px] font-semibold text-text-primary"> </h2> <p class="mt-1 max-w-[360px] text-[12px] leading-relaxed text-text-muted"> </p> <button class="mt-4 flex h-8 items-center gap-1.5 rounded-md bg-text-primary px-3 text-[12.5px] font-medium text-bg-base hover:brightness-95 cursor-pointer"><!> </button></div>'), Lp = p('<div class="flex h-full min-h-[220px] flex-col items-center justify-center text-center text-text-muted"><!> <p class="mt-3 text-[13px] text-text-secondary"> </p> <button class="mt-2 text-[11.5px] font-medium text-text-muted hover:text-text-primary cursor-pointer"> </button></div>'), Rp = p('<img alt="" class="size-full object-cover"/>'), Ip = p('<button class="grid size-7 place-items-center rounded-md text-text-muted opacity-0 transition-[opacity,color] hover:text-text-primary disabled:opacity-60 cursor-pointer group-hover:opacity-100"><!></button>'), Np = p('<button class="grid size-7 place-items-center rounded-md text-text-muted opacity-0 transition-[opacity,color] hover:text-text-primary cursor-pointer group-hover:opacity-100"><!></button>'), jp = p('<p class="line-clamp-2 px-3 text-[10.5px] leading-relaxed text-text-muted"> </p>'), Fp = p('<span class="text-[10.5px] font-medium text-success"> </span>'), Op = p('<span class="text-[10.5px] font-medium text-danger"> </span>'), Dp = p('<span class="text-[10.5px] text-text-muted"> </span>'), Up = p('<button class="grid size-7 place-items-center rounded-md text-text-muted transition-colors hover:bg-danger-soft hover:text-danger cursor-pointer"><!></button>'), Bp = p('<article class="group relative flex min-w-0 flex-col rounded-lg bg-bg-elevated ring-1 ring-inset ring-line/70 transition-[box-shadow,background-color] hover:bg-bg-active/45 hover:ring-text-muted/25"><div class="flex items-start gap-3 p-3 pb-2.5"><button><!></button> <div class="grid size-10 shrink-0 place-items-center overflow-hidden rounded-full bg-bg-base text-[13px] font-semibold text-text-muted ring-1 ring-inset ring-line"><!></div> <div class="min-w-0 flex-1"><div class="flex items-center gap-1.5"><h2 class="truncate text-[12.5px] font-semibold text-text-primary"> </h2> <span></span></div> <div class="mt-0.5 flex min-w-0 items-center gap-1 text-[10.5px] text-text-muted"><span class="truncate"> </span> <span class="opacity-40">\xB7</span> <span class="shrink-0"> </span></div></div> <div class="flex shrink-0 items-center gap-0.5"><!> <!></div></div> <!> <div class="mt-2 flex min-w-0 items-center gap-1.5 px-3 text-[10.5px] text-text-muted"><!> <span class="truncate"> </span></div> <div class="mt-3 flex items-center gap-2 border-t border-line/50 px-3 py-2.5"><div class="min-w-0 flex-1"><!></div> <button><!> </button> <!></div></article>'), Wp = p('<div class="grid grid-cols-[repeat(auto-fill,minmax(min(100%,285px),1fr))] gap-2.5"></div>'), Yp = p('<div class="flex items-center gap-3"><!> <div><div class="text-[12px] font-medium text-text-primary"> </div> <div class="mt-0.5 text-[10.5px] text-text-muted"> </div></div></div>'), Hp = p('<div class="flex items-center gap-3"><div class="grid size-8 shrink-0 place-items-center rounded-md bg-bg-elevated text-text-muted"><!></div> <p class="text-[10.5px] leading-relaxed text-text-muted"> </p></div>'), Vp = p('<div class="mt-1 rounded-lg bg-bg-base p-4 ring-1 ring-inset ring-line/70"><!></div>'), qp = p('<label class="mt-1 flex flex-col gap-1.5"><span class="text-[10.5px] font-medium text-text-secondary"> </span> <textarea rows="4" spellcheck="false" class="resize-none rounded-md bg-input-bg px-3 py-2 font-mono text-[10.5px] leading-relaxed text-text-primary ring-1 ring-inset ring-line outline-none placeholder:text-text-muted focus:ring-2 focus:ring-input-focus"></textarea> <span class="text-[10px] text-text-muted"> </span></label>'), Gp = p('<button class="flex h-8 items-center gap-1.5 rounded-md bg-text-primary px-3 text-[11.5px] font-medium text-bg-base disabled:opacity-50 cursor-pointer"><!> </button>'), Kp = p('<button class="flex h-8 items-center gap-1.5 rounded-md bg-text-primary px-3 text-[11.5px] font-medium text-bg-base disabled:opacity-50 cursor-pointer"><!> </button>'), Xp = p('<div class="border-b border-line px-5 pb-4 pt-5"><div class="flex items-start gap-3"><div class="grid size-9 shrink-0 place-items-center rounded-lg bg-bg-active text-text-secondary"><!></div> <div><h2 class="text-[14px] font-semibold text-text-primary"> </h2> <p class="mt-1 text-[11.5px] leading-relaxed text-text-muted"> </p></div></div></div> <div class="flex gap-1 border-b border-line/70 px-5 pt-3"><button> </button> <button> </button></div> <div class="flex flex-col gap-3 p-5"><div class="grid grid-cols-2 gap-3"><label class="flex flex-col gap-1.5"><span class="text-[10.5px] font-medium text-text-secondary"> <span class="font-normal text-text-muted"> </span></span> <input class="h-8 rounded-md bg-input-bg px-2.5 text-[12px] text-text-primary ring-1 ring-inset ring-line outline-none placeholder:text-text-muted focus:ring-2 focus:ring-input-focus"/></label> <label class="flex flex-col gap-1.5"><span class="text-[10.5px] font-medium text-text-secondary"> <span class="font-normal text-text-muted"> </span></span> <input class="h-8 rounded-md bg-input-bg px-2.5 text-[12px] text-text-primary ring-1 ring-inset ring-line outline-none placeholder:text-text-muted focus:ring-2 focus:ring-input-focus"/></label></div> <label class="flex flex-col gap-1.5"><span class="text-[10.5px] font-medium text-text-secondary"> <span class="font-normal text-text-muted"> </span></span> <input class="h-8 rounded-md bg-input-bg px-2.5 text-[12px] text-text-primary ring-1 ring-inset ring-line outline-none placeholder:text-text-muted focus:ring-2 focus:ring-input-focus"/></label> <!></div> <div class="flex items-center justify-end gap-2 border-t border-line px-5 py-3.5"><button class="h-8 rounded-md px-3 text-[11.5px] text-text-muted hover:text-text-primary cursor-pointer"> </button> <!></div>', 1), Jp = p('<img alt="" class="size-full object-cover"/>'), Qp = p('<div class="flex items-center gap-3"><div class="grid size-9 shrink-0 place-items-center overflow-hidden rounded-full bg-bg-base text-[12px] font-semibold text-text-muted ring-1 ring-inset ring-line"><!></div> <div class="min-w-0"><h2 class="truncate text-[14px] font-semibold text-text-primary"> </h2> <p class="mt-0.5 text-[10.5px] text-text-muted"> </p></div></div> <div class="mt-5 flex flex-col gap-3"><label class="flex flex-col gap-1.5"><span class="text-[10.5px] font-medium text-text-secondary"> </span><input class="h-8 rounded-md bg-input-bg px-2.5 text-[12px] text-text-primary ring-1 ring-inset ring-line outline-none focus:ring-2 focus:ring-input-focus"/></label> <label class="flex flex-col gap-1.5"><span class="text-[10.5px] font-medium text-text-secondary"> </span><textarea rows="3" class="resize-none rounded-md bg-input-bg px-2.5 py-2 text-[12px] text-text-primary ring-1 ring-inset ring-line outline-none focus:ring-2 focus:ring-input-focus"></textarea></label> <label class="flex flex-col gap-1.5"><span class="text-[10.5px] font-medium text-text-secondary"> </span><input class="h-8 rounded-md bg-input-bg px-2.5 text-[12px] text-text-primary ring-1 ring-inset ring-line outline-none focus:ring-2 focus:ring-input-focus"/></label></div> <div class="mt-5 flex justify-end gap-2"><button class="h-8 rounded-md px-3 text-[11.5px] text-text-muted hover:text-text-primary cursor-pointer"> </button> <button class="flex h-8 items-center gap-1.5 rounded-md bg-text-primary px-3 text-[11.5px] font-medium text-bg-base disabled:opacity-50 cursor-pointer"><!> </button></div>', 1), Zp = p('<div class="flex items-start gap-3"><div class="grid size-9 shrink-0 place-items-center rounded-lg bg-danger-soft text-danger"><!></div> <div><h2 class="text-[14px] font-semibold text-text-primary"> </h2> <p class="mt-1 text-[11.5px] leading-relaxed text-text-muted"> </p></div></div> <div class="mt-5 flex justify-end gap-2"><button class="h-8 rounded-md px-3 text-[11.5px] text-text-muted hover:text-text-primary cursor-pointer"> </button> <button class="flex h-8 items-center gap-1.5 rounded-md bg-danger px-3 text-[11.5px] font-medium text-white disabled:opacity-50 cursor-pointer"><!> </button></div>', 1), ev = p('<main class="flex h-full min-h-0 flex-col bg-bg-base text-text-primary"><header class="flex min-h-[58px] shrink-0 flex-wrap items-center gap-3 border-b border-line px-5 py-2.5"><div class="grid size-8 shrink-0 place-items-center rounded-lg bg-bg-elevated text-text-secondary ring-1 ring-inset ring-line"><!></div> <div class="min-w-0 flex-1"><div class="flex items-center gap-2"><h1 class="text-[14px] font-semibold tracking-[-0.01em]"> </h1> <!></div> <p class="mt-0.5 text-[11px] text-text-muted"> </p></div> <div class="flex shrink-0 items-center gap-1.5"><!> <!> <button class="flex h-8 items-center gap-1.5 rounded-md bg-text-primary px-3 text-[12.5px] font-medium text-bg-base transition-[filter] hover:brightness-95 cursor-pointer"><!> </button></div></header> <div class="flex shrink-0 flex-wrap items-center gap-2 border-b border-line/70 px-4 py-2"><label class="flex h-8 min-w-[180px] flex-1 items-center gap-2 rounded-md bg-input-bg px-2.5 text-text-primary ring-1 ring-inset ring-line focus-within:ring-2 focus-within:ring-input-focus"><!> <input class="min-w-0 flex-1 bg-transparent text-[12.5px] outline-none placeholder:text-text-muted"/> <!></label> <div class="flex h-8 items-center rounded-md bg-bg-elevated p-0.5 ring-1 ring-inset ring-line"></div> <select class="h-8 rounded-md bg-bg-elevated px-2 text-[11.5px] text-text-secondary ring-1 ring-inset ring-line outline-none cursor-pointer"><option> </option><option> </option><option> </option></select></div> <!> <section class="min-h-0 flex-1 overflow-y-auto px-4 py-4"><!></section> <footer class="flex h-7 shrink-0 items-center gap-3 border-t border-line/60 px-4 text-[10px] text-text-muted"><span class="flex items-center gap-1.5"><span class="size-1.5 rounded-full bg-success"></span> </span> <span> </span> <div class="flex-1"></div></footer></main> <!> <!> <!>', 1);
function tv(n, i) {
  Pr(i, true);
  const o = () => _t(Y, "$accounts", N), x = () => _t(ue, "$multi_instance_busy", N), d = () => _t(Hr, "$t", N), u = () => _t(be, "$multi_instance_status", N), y = () => _t(U, "$instances", N), f = () => _t(F, "$refreshing", N), $ = () => _t(Wa, "$fx_on", N), m = () => _t(D, "$loading", N), C = () => _t(K, "$launching", N), A = () => _t(Ae, "$current_install", N), [N, X] = Rr(), Y = pa.records, D = pa.loading, F = pa.refreshing, K = pa.launching, be = pa.multiInstanceStatus, ue = pa.multiInstanceBusy, U = aa.instances, Ae = Wr.current;
  let Ie = M(""), pe = M("all"), R = M("recent"), j = M(Yr(/* @__PURE__ */ new Set())), w = M(Yr(/* @__PURE__ */ new Set())), z = M(""), b = M(false), P = M(false), ae = M("browser"), se = M(""), te = M(""), je = M(""), fe = M(""), ct = M(false), Oe = M(false), Ye = M(null), at = M(""), _e = M(""), O = M(""), ee = M(false), re = M(null), Ue = M(false);
  const st = S(() => {
    const W = e(Ie).trim().toLowerCase();
    return o().filter((ie) => {
      const G = rt(ie) !== null;
      return e(pe) === "running" && !G || e(pe) === "idle" && G || e(pe) === "attention" && ie.credentialState !== "expired" ? false : W ? [ie.alias, ie.username, ie.displayName, String(ie.userId), ie.description, ie.gameTarget].some((Ee) => Ee.toLowerCase().includes(W)) : true;
    }).sort((ie, G) => e(R) === "name" ? vt(ie).localeCompare(vt(G)) : e(R) === "created" ? G.createdAt - ie.createdAt : (G.lastUsedAt ?? G.createdAt) - (ie.lastUsedAt ?? ie.createdAt));
  }), dt = S(() => o().filter((W) => rt(W) !== null).length), Pe = S(() => o().filter((W) => W.credentialState === "expired").length), nt = S(() => e(st).filter((W) => e(j).has(W.id)).length), Pt = S(() => e(st).length > 0 && e(nt) === e(st).length), xe = S(() => o().filter((W) => e(j).has(W.id) && W.credentialState !== "expired" && !rt(W)).length), We = S(() => x() ? d()("Updating multi-instance setting") : u().supported ? u().active ? d()("Multiple Roblox clients can run together") : u().enabled ? u().lastError ?? d()("Enabled, but the Roblox singleton holder is not active") : u().lastError ?? d()("Disabled; Roblox uses normal single-client behavior") : u().lastError ?? d()("Multi-instance is available on Windows"));
  Ba(() => {
    Promise.all([pa.load(), pa.load_multi_instance_status()]);
  });
  function vt(W) {
    return W.alias.trim() || W.displayName.trim() || W.username;
  }
  function rt(W) {
    return y().find((he) => he.user_id === W.userId) ?? null;
  }
  function ce(W, he, ie) {
    return { alias: W.trim(), description: he.trim(), gameTarget: ie.trim() };
  }
  function Ut() {
    l(ae, "browser"), l(se, ""), l(te, ""), l(je, ""), l(fe, ""), l(ct, false), l(Oe, false);
  }
  function Rt() {
    Ut(), l(P, true);
  }
  async function Ge() {
    e(Oe) && await pa.cancel_browser_login(), l(P, false), Ut();
  }
  async function we() {
    if (!e(fe).trim()) {
      Wt.warning("Paste a Roblox session cookie first");
      return;
    }
    l(ct, true);
    const W = await pa.add_cookie(e(fe), ce(e(se), e(te), e(je)));
    l(ct, false), W && await Ge();
  }
  async function V() {
    l(Oe, true);
    const W = await pa.add_browser(ce(e(se), e(te), e(je)));
    l(Oe, false), W && await Ge();
  }
  function yt(W) {
    l(Ye, W, true), l(at, W.alias, true), l(_e, W.description, true), l(O, W.gameTarget, true);
  }
  async function It() {
    if (!e(Ye)) return;
    l(ee, true);
    const W = await pa.update(e(Ye).id, ce(e(at), e(_e), e(O)));
    l(ee, false), W && l(Ye, null);
  }
  async function er() {
    if (!e(re)) return;
    l(Ue, true);
    const W = e(re).id, he = rt(e(re));
    he && await aa.kill(he.pid);
    const ie = await pa.remove(W);
    if (l(Ue, false), ie) {
      const G = new Set(e(j));
      G.delete(W), l(j, G, true), l(re, null);
    }
  }
  function Ht(W) {
    const he = new Set(e(j));
    he.has(W) ? he.delete(W) : he.add(W), l(j, he, true);
  }
  function $t() {
    const W = new Set(e(j));
    e(Pt) ? e(st).forEach((he) => W.delete(he.id)) : e(st).forEach((he) => W.add(he.id)), l(j, W, true);
  }
  async function Ct() {
    var he, ie;
    let W = ((he = dn(Wr.current)) == null ? void 0 : he.path) ?? null;
    return W || (W = ((ie = await Wr.detect()) == null ? void 0 : ie.path) ?? null), W || Wt.warning("Choose a Roblox installation first", { message: "Open Versions to select or install Roblox." }), W;
  }
  async function bt(W, he) {
    const ie = rt(W);
    if (ie) {
      await aa.kill(ie.pid);
      return;
    }
    const G = await Ct();
    if (!G) return;
    if (e(dt) > 0 && !u().active) {
      Wt.warning("Enable multi-instance first", { message: "Turn on Multi-instance to keep another Roblox client open." });
      return;
    }
    const Ee = e(z).trim() || W.gameTarget, ye = await pa.launch(W.id, Ee, G);
    ye && (Wt.success("Launching account", { message: `${vt(W)} \xB7 PID #${ye.pid}` }), nl(he));
  }
  async function Tt() {
    const W = o().filter((G) => e(j).has(G.id) && G.credentialState !== "expired" && !rt(G));
    if (W.length === 0) {
      Wt.warning("Select an idle account with a valid session");
      return;
    }
    if ((W.length > 1 || e(dt) > 0) && !u().active) {
      Wt.warning("Enable multi-instance first", { message: "Turn on Multi-instance before launching more than one account." });
      return;
    }
    const he = await Ct();
    if (!he) return;
    l(b, true);
    let ie = 0;
    for (const G of W) {
      const Ee = e(z).trim() || G.gameTarget;
      await pa.launch(G.id, Ee, he) && (ie += 1), W.length > 1 && await new Promise((ye) => setTimeout(ye, 800));
    }
    l(b, false), ie > 0 && Wt.success("Launch queue finished", { message: d()("{launched} of {total} started", { launched: ie, total: W.length }) });
  }
  function Vt(W) {
    l(w, new Set(e(w)).add(W), true);
  }
  function ge(W) {
    if (!W) return d()("Never launched");
    const he = Math.max(0, Math.floor((Date.now() - W) / 1e3));
    if (he < 60) return d()("just now");
    const ie = Math.floor(he / 60);
    if (ie < 60) return d()("{n}m ago", { n: ie });
    const G = Math.floor(ie / 60);
    if (G < 24) return d()("{n}h ago", { n: G });
    const Ee = Math.floor(G / 24);
    return d()("{n}d ago", { n: Ee });
  }
  var H = ev(), ke = St(H), _ = r(ke), L = r(_), Ve = r(L);
  E(Ve, { name: "user", size: 15 }), t(L);
  var He = a(L, 2), At = r(He), gt = r(At), Fe = r(gt, true);
  t(gt);
  var ve = a(gt, 2);
  {
    var xt = (W) => {
      var he = wp(), ie = r(he, true);
      t(he), v(() => s(ie, o().length)), c(W, he);
    };
    h(ve, (W) => {
      o().length > 0 && W(xt);
    });
  }
  t(At);
  var Ot = a(At, 2), Mr = r(Ot, true);
  t(Ot), t(He);
  var Qt = a(He, 2), Sr = r(Qt);
  Er(Sr, { get label() {
    return e(We);
  }, children: (W, he) => {
    var ie = $p(), G = r(ie), Ee = r(G);
    {
      var ye = (Qe) => {
        vr(Qe, { size: 9 });
      }, oe = (Qe) => {
        var de = kp();
        v(() => Me(de, 1, `size-1.5 rounded-full ${u().active ? "bg-success" : u().enabled ? "bg-warning" : "bg-text-muted/50"}`)), c(Qe, de);
      };
      h(Ee, (Qe) => {
        x() ? Qe(ye) : Qe(oe, -1);
      });
    }
    var Je = a(Ee);
    t(G);
    var Ce = a(G, 2);
    {
      let Qe = S(() => x() || !u().supported), de = S(() => `${d()("Multi-instance")}. ${e(We)}`);
      an(Ce, { get checked() {
        return u().enabled;
      }, get disabled() {
        return e(Qe);
      }, get ariaLabel() {
        return e(de);
      }, onchange: (Se) => void pa.set_multi_instance(Se) });
    }
    t(ie), v((Qe) => {
      Z(ie, "aria-busy", x()), Z(G, "aria-label", e(We)), s(Je, ` ${Qe ?? ""}`);
    }, [() => d()("Multi-instance")]), c(W, ie);
  }, $$slots: { default: true } });
  var ar = a(Sr, 2);
  Er(ar, { label: "Verify all saved sessions", children: (W, he) => {
    var ie = zp(), G = r(ie);
    {
      var Ee = (oe) => {
        vr(oe, { size: 13 });
      }, ye = (oe) => {
        E(oe, { name: "refresh", size: 14 });
      };
      h(G, (oe) => {
        f().size > 0 ? oe(Ee) : oe(ye, -1);
      });
    }
    t(ie), v((oe) => {
      ie.disabled = o().length === 0 || f().size > 0, Z(ie, "aria-label", oe);
    }, [() => d()("Verify all saved sessions")]), g("click", ie, () => pa.refresh_all()), c(W, ie);
  }, $$slots: { default: true } });
  var Te = a(ar, 2), le = r(Te);
  E(le, { name: "plus", size: 12 });
  var q = a(le);
  t(Te), t(Qt), t(_);
  var ne = a(_, 2), et = r(ne), Ke = r(et);
  E(Ke, { name: "search", size: 13, class: "shrink-0 text-text-muted" });
  var qt = a(Ke, 2);
  la(qt);
  var ut = a(qt, 2);
  {
    var zt = (W) => {
      var he = Sp(), ie = r(he);
      E(ie, { name: "x", size: 10 }), t(he), v((G) => Z(he, "aria-label", G), [() => d()("Clear search")]), g("click", he, () => l(Ie, "")), c(W, he);
    };
    h(ut, (W) => {
      e(Ie) && W(zt);
    });
  }
  t(et);
  var Kt = a(et, 2);
  Jt(Kt, 5, () => [{ id: "all", label: "All", count: o().length }, { id: "running", label: "Running", count: e(dt) }, { id: "idle", label: "Idle", count: Math.max(0, o().length - e(dt)) }, { id: "attention", label: "Attention", count: e(Pe) }], hn, (W, he) => {
    var ie = Ap(), G = r(ie), Ee = a(G);
    {
      var ye = (oe) => {
        var Je = Cp(), Ce = r(Je, true);
        t(Je), v(() => s(Ce, e(he).count)), c(oe, Je);
      };
      h(Ee, (oe) => {
        e(he).count > 0 && oe(ye);
      });
    }
    t(ie), v((oe) => {
      Z(ie, "data-glide-active", e(pe) === e(he).id || void 0), Me(ie, 1, `flex h-7 items-center gap-1 rounded px-2 text-[11px] transition-colors cursor-pointer ${e(pe) === e(he).id ? $() ? "text-text-primary" : "bg-bg-active text-text-primary" : "text-text-muted hover:text-text-primary"}`), s(G, `${oe ?? ""} `);
    }, [() => d()(e(he).label)]), g("click", ie, () => l(pe, e(he).id, true)), c(W, ie);
  }), t(Kt), yr(Kt, (W, he) => ya == null ? void 0 : ya(W, he), () => ({ kind: "pill", cls: "rounded bg-bg-active", key: e(pe), find: (W) => W.querySelector("[data-glide-active]") }));
  var $e = a(Kt, 2), me = r($e), it = r(me, true);
  t(me), me.value = me.__value = "recent";
  var Le = a(me), De = r(Le, true);
  t(Le), Le.value = Le.__value = "name";
  var qe = a(Le), tt = r(qe, true);
  t(qe), qe.value = qe.__value = "created", t($e), t(ne);
  var Et = a(ne, 2);
  {
    var Xe = (W) => {
      var he = Mp(), ie = r(he), G = r(ie);
      E(G, { name: "check", size: 10 }), t(ie);
      var Ee = a(ie, 2), ye = r(Ee, true);
      t(Ee);
      var oe = a(Ee, 4), Je = r(oe);
      E(Je, { name: "app-window", size: 12, class: "text-text-muted" });
      var Ce = a(Je, 2);
      la(Ce);
      var Qe = a(Ce, 2);
      {
        var de = (kt) => {
          var tr = Ep(), Cr = r(tr);
          E(Cr, { name: "x", size: 10 }), t(tr), v((Ir) => Z(tr, "aria-label", Ir), [() => d()("Clear target override")]), g("click", tr, () => l(z, "")), c(kt, tr);
        };
        h(Qe, (kt) => {
          e(z) && kt(de);
        });
      }
      t(oe);
      var Se = a(oe, 2), Be = r(Se);
      {
        var lt = (kt) => {
          vr(kt, { size: 11 });
        }, pt = (kt) => {
          E(kt, { name: "play", size: 11 });
        };
        h(Be, (kt) => {
          e(b) ? kt(lt) : kt(pt, -1);
        });
      }
      var Lt = a(Be);
      t(Se), t(he), v((kt, tr, Cr, Ir) => {
        Me(ie, 1, `grid size-5 shrink-0 place-items-center rounded border transition-colors cursor-pointer ${e(Pt) ? "border-text-primary bg-text-primary text-bg-base" : "border-line bg-bg-elevated text-transparent hover:border-text-muted"}`), Z(ie, "aria-label", kt), s(ye, tr), Z(Ce, "placeholder", Cr), Se.disabled = e(xe) === 0 || e(b), s(Lt, ` ${Ir ?? ""}`);
      }, [() => e(Pt) ? d()("Clear visible selection") : d()("Select visible accounts"), () => e(j).size > 0 ? d()("{count} selected", { count: e(j).size }) : d()("Select accounts for a launch queue"), () => d()("Target override \xB7 place ID or game URL"), () => e(xe) > 0 ? d()("Launch {count} selected", { count: e(xe) }) : d()("Launch selected")]), g("click", ie, $t), ma(Ce, () => e(z), (kt) => l(z, kt)), g("click", Se, Tt), c(W, he);
    };
    h(Et, (W) => {
      o().length > 0 && W(Xe);
    });
  }
  var B = a(Et, 2), Re = r(B);
  {
    var I = (W) => {
      var he = Pp(), ie = r(he);
      vr(ie, { size: 14 });
      var G = a(ie);
      t(he), v((Ee) => s(G, ` ${Ee ?? ""}`), [() => d()("Loading accounts\u2026")]), c(W, he);
    }, T = (W) => {
      var he = Tp(), ie = r(he), G = r(ie);
      E(G, { name: "user", size: 20 }), t(ie);
      var Ee = a(ie, 2), ye = r(Ee, true);
      t(Ee);
      var oe = a(Ee, 2), Je = r(oe, true);
      t(oe);
      var Ce = a(oe, 2), Qe = r(Ce);
      E(Qe, { name: "plus", size: 12 });
      var de = a(Qe, 1, true);
      t(Ce), t(he), v((Se, Be, lt) => {
        s(ye, Se), s(Je, Be), s(de, lt);
      }, [() => d()("No Roblox accounts yet"), () => d()("Sign in through Roblox or add a session cookie. Credentials stay in the native account store."), () => d()("Add your first account")]), g("click", Ce, Rt), wa(1, he, () => Ys), c(W, he);
    }, Q = (W) => {
      var he = Lp(), ie = r(he);
      E(ie, { name: "search", size: 18, class: "opacity-60" });
      var G = a(ie, 2), Ee = r(G, true);
      t(G);
      var ye = a(G, 2), oe = r(ye, true);
      t(ye), t(he), v((Je, Ce) => {
        s(Ee, Je), s(oe, Ce);
      }, [() => d()("No accounts match this view"), () => d()("Clear filters")]), g("click", ye, () => {
        l(Ie, ""), l(pe, "all");
      }), c(W, he);
    }, ze = (W) => {
      var he = Wp();
      Jt(he, 21, () => e(st), (ie) => ie.id, (ie, G) => {
        const Ee = S(() => rt(e(G))), ye = S(() => C().has(e(G).id)), oe = S(() => f().has(e(G).id));
        var Je = Bp(), Ce = r(Je), Qe = r(Ce), de = r(Qe);
        E(de, { name: "check", size: 9 }), t(Qe);
        var Se = a(Qe, 2), Be = r(Se);
        {
          var lt = (Bt) => {
            var lr = Rp();
            v(() => Z(lr, "src", e(G).avatarUrl)), $a("error", lr, () => Vt(e(G).id)), Li(lr), c(Bt, lr);
          }, pt = S(() => e(G).avatarUrl && !e(w).has(e(G).id)), Lt = (Bt) => {
            var lr = na();
            v((ur) => s(lr, ur), [() => e(G).username.slice(0, 1).toUpperCase()]), c(Bt, lr);
          };
          h(Be, (Bt) => {
            e(pt) ? Bt(lt) : Bt(Lt, -1);
          });
        }
        t(Se);
        var kt = a(Se, 2), tr = r(kt), Cr = r(tr), Ir = r(Cr, true);
        t(Cr);
        var Lr = a(Cr, 2);
        t(tr);
        var cr = a(tr, 2), Ft = r(cr), dr = r(Ft);
        t(Ft);
        var Zt = a(Ft, 4), wr = r(Zt, true);
        t(Zt), t(cr), t(kt);
        var $r = a(kt, 2), zr = r($r);
        Er(zr, { label: "Verify session", children: (Bt, lr) => {
          var ur = Ip(), Ar = r(ur);
          {
            var Vr = (qr) => {
              vr(qr, { size: 11 });
            }, _r = (qr) => {
              E(qr, { name: "refresh", size: 11 });
            };
            h(Ar, (qr) => {
              e(oe) ? qr(Vr) : qr(_r, -1);
            });
          }
          t(ur), v((qr) => {
            ur.disabled = e(oe), Z(ur, "aria-label", qr);
          }, [() => d()("Verify session")]), g("click", ur, () => pa.refresh(e(G).id)), c(Bt, ur);
        }, $$slots: { default: true } });
        var ia = a(zr, 2);
        Er(ia, { label: "Edit account", children: (Bt, lr) => {
          var ur = Np(), Ar = r(ur);
          E(Ar, { name: "pencil", size: 11 }), t(ur), v((Vr) => Z(ur, "aria-label", Vr), [() => d()("Edit account")]), g("click", ur, () => yt(e(G))), c(Bt, ur);
        }, $$slots: { default: true } }), t($r), t(Ce);
        var oa = a(Ce, 2);
        {
          var Dr = (Bt) => {
            var lr = jp(), ur = r(lr, true);
            t(lr), v(() => s(ur, e(G).description)), c(Bt, lr);
          };
          h(oa, (Bt) => {
            e(G).description && Bt(Dr);
          });
        }
        var Nr = a(oa, 2), Zr = r(Nr);
        E(Zr, { name: "app-window", size: 10, class: "shrink-0" });
        var fa = a(Zr, 2), za = r(fa, true);
        t(fa), t(Nr);
        var Sa = a(Nr, 2), gr = r(Sa), Ur = r(gr);
        {
          var sa = (Bt) => {
            var lr = Fp(), ur = r(lr, true);
            t(lr), v((Ar) => s(ur, Ar), [() => d()("Running \xB7 PID #{pid}", { pid: e(Ee).pid })]), c(Bt, lr);
          }, ka = (Bt) => {
            var lr = Op(), ur = r(lr, true);
            t(lr), v((Ar) => s(ur, Ar), [() => d()("Session expired")]), c(Bt, lr);
          }, Ta = (Bt) => {
            var lr = Dp(), ur = r(lr, true);
            t(lr), v((Ar) => s(ur, Ar), [() => ge(e(G).lastUsedAt)]), c(Bt, lr);
          };
          h(Ur, (Bt) => {
            e(Ee) ? Bt(sa) : e(G).credentialState === "expired" ? Bt(ka, 1) : Bt(Ta, -1);
          });
        }
        t(gr);
        var _a = a(gr, 2), Aa = r(_a);
        {
          var Ya = (Bt) => {
            vr(Bt, { size: 10 });
          }, on = (Bt) => {
            {
              let lr = S(() => e(Ee) ? "circle-stop" : "play");
              E(Bt, { get name() {
                return e(lr);
              }, size: 10 });
            }
          };
          h(Aa, (Bt) => {
            e(ye) ? Bt(Ya) : Bt(on, -1);
          });
        }
        var ja = a(Aa);
        t(_a);
        var Br = a(_a, 2);
        Er(Br, { label: "Remove account", children: (Bt, lr) => {
          var ur = Up(), Ar = r(ur);
          E(Ar, { name: "trash", size: 11 }), t(ur), v((Vr) => Z(ur, "aria-label", Vr), [() => d()("Remove account")]), g("click", ur, () => l(re, e(G), true)), c(Bt, ur);
        }, $$slots: { default: true } }), t(Sa), t(Je), yr(Je, (Bt) => un == null ? void 0 : un(Bt)), v((Bt, lr, ur, Ar, Vr) => {
          Me(Qe, 1, `mt-0.5 grid size-[18px] shrink-0 place-items-center rounded border transition-colors cursor-pointer ${Bt ?? ""}`), Z(Qe, "aria-label", lr), s(Ir, ur), Me(Lr, 1, `size-1.5 shrink-0 rounded-full ${e(Ee) ? "bg-success" : e(G).credentialState === "expired" ? "bg-danger" : "bg-text-muted/45"}`), s(dr, `@${e(G).username ?? ""}`), s(wr, e(G).userId), s(za, Ar), _a.disabled = e(ye) || e(G).credentialState === "expired", Me(_a, 1, `flex h-7 items-center gap-1.5 rounded-md px-2.5 text-[11px] font-medium transition-colors disabled:pointer-events-none disabled:opacity-40 cursor-pointer ${e(Ee) ? "bg-danger-soft text-danger hover:bg-danger/15" : "bg-text-primary text-bg-base hover:brightness-95"}`), s(ja, ` ${Vr ?? ""}`);
        }, [() => e(j).has(e(G).id) ? "border-text-primary bg-text-primary text-bg-base" : "border-line bg-bg-base text-transparent hover:border-text-muted", () => e(j).has(e(G).id) ? d()("Deselect {name}", { name: vt(e(G)) }) : d()("Select {name}", { name: vt(e(G)) }), () => vt(e(G)), () => e(G).gameTarget || d()("Roblox home"), () => e(Ee) ? d()("Stop") : d()("Launch")]), g("click", Qe, () => Ht(e(G).id)), g("click", _a, (Bt) => bt(e(G), Bt.currentTarget)), c(ie, Je);
      }), t(he), yr(he, (ie, G) => Ma == null ? void 0 : Ma(ie, G), () => ({ items: ":scope > article" })), wa(1, he, () => nn, () => ({ y: 8 })), c(W, he);
    };
    h(Re, (W) => {
      m() ? W(I) : o().length === 0 ? W(T, 1) : e(st).length === 0 ? W(Q, 2) : W(ze, -1);
    });
  }
  t(B);
  var ot = a(B, 2), ht = r(ot), mt = a(r(ht), 1, true);
  t(ht);
  var wt = a(ht, 2), Dt = r(wt, true);
  t(wt), ga(2), t(ot), t(ke);
  var Nt = a(ke, 2);
  yn(Nt, { get open() {
    return e(P);
  }, onclose: Ge, class: "w-[460px] max-w-[92vw] overflow-hidden", children: (W, he) => {
    var ie = Xp(), G = St(ie), Ee = r(G), ye = r(Ee), oe = r(ye);
    E(oe, { name: "user", size: 15 }), t(ye);
    var Je = a(ye, 2), Ce = r(Je), Qe = r(Ce, true);
    t(Ce);
    var de = a(Ce, 2), Se = r(de, true);
    t(de), t(Je), t(Ee), t(G);
    var Be = a(G, 2), lt = r(Be), pt = r(lt, true);
    t(lt);
    var Lt = a(lt, 2), kt = r(Lt, true);
    t(Lt), t(Be);
    var tr = a(Be, 2), Cr = r(tr), Ir = r(Cr), Lr = r(Ir), cr = r(Lr), Ft = a(cr), dr = r(Ft, true);
    t(Ft), t(Lr);
    var Zt = a(Lr, 2);
    la(Zt), t(Ir);
    var wr = a(Ir, 2), $r = r(wr), zr = r($r), ia = a(zr), oa = r(ia, true);
    t(ia), t($r);
    var Dr = a($r, 2);
    la(Dr), t(wr), t(Cr);
    var Nr = a(Cr, 2), Zr = r(Nr), fa = r(Zr), za = a(fa), Sa = r(za, true);
    t(za), t(Zr);
    var gr = a(Zr, 2);
    la(gr), t(Nr);
    var Ur = a(Nr, 2);
    {
      var sa = (Br) => {
        var Bt = Vp(), lr = r(Bt);
        {
          var ur = (Vr) => {
            var _r = Yp(), qr = r(_r);
            vr(qr, { size: 16 });
            var ba = a(qr, 2), Ca = r(ba), sn = r(Ca, true);
            t(Ca);
            var Qa = a(Ca, 2), ir = r(Qa, true);
            t(Qa), t(ba), t(_r), v((pr, kr) => {
              s(sn, pr), s(ir, kr);
            }, [() => d()("Waiting for Roblox sign-in"), () => d()("Finish signing in in the window that opened.")]), c(Vr, _r);
          }, Ar = (Vr) => {
            var _r = Hp(), qr = r(_r), ba = r(qr);
            E(ba, { name: "external-link", size: 13 }), t(qr);
            var Ca = a(qr, 2), sn = r(Ca, true);
            t(Ca), t(_r), v((Qa) => s(sn, Qa), [() => d()("Madium opens a private Roblox login window and stores the resulting session after Roblox verifies it.")]), c(Vr, _r);
          };
          h(lr, (Vr) => {
            e(Oe) ? Vr(ur) : Vr(Ar, -1);
          });
        }
        t(Bt), c(Br, Bt);
      }, ka = (Br) => {
        var Bt = qp(), lr = r(Bt), ur = r(lr, true);
        t(lr);
        var Ar = a(lr, 2);
        oo(Ar);
        var Vr = a(Ar, 2), _r = r(Vr, true);
        t(Vr), t(Bt), v((qr, ba, Ca) => {
          s(ur, qr), Z(Ar, "placeholder", ba), s(_r, Ca);
        }, [() => d()(".ROBLOSECURITY cookie"), () => d()("Paste the full cookie value"), () => d()("The cookie is verified before being saved and never returned to the interface.")]), ma(Ar, () => e(fe), (qr) => l(fe, qr)), c(Br, Bt);
      };
      h(Ur, (Br) => {
        e(ae) === "browser" ? Br(sa) : Br(ka, -1);
      });
    }
    t(tr);
    var Ta = a(tr, 2), _a = r(Ta), Aa = r(_a, true);
    t(_a);
    var Ya = a(_a, 2);
    {
      var on = (Br) => {
        var Bt = Gp(), lr = r(Bt);
        {
          var ur = (_r) => {
            vr(_r, { size: 11 });
          }, Ar = (_r) => {
            E(_r, { name: "external-link", size: 11 });
          };
          h(lr, (_r) => {
            e(Oe) ? _r(ur) : _r(Ar, -1);
          });
        }
        var Vr = a(lr);
        t(Bt), v((_r) => {
          Bt.disabled = e(Oe), s(Vr, ` ${_r ?? ""}`);
        }, [() => e(Oe) ? d()("Waiting\u2026") : d()("Continue with Roblox")]), g("click", Bt, V), c(Br, Bt);
      }, ja = (Br) => {
        var Bt = Kp(), lr = r(Bt);
        {
          var ur = (_r) => {
            vr(_r, { size: 11 });
          }, Ar = (_r) => {
            E(_r, { name: "plus", size: 11 });
          };
          h(lr, (_r) => {
            e(ct) ? _r(ur) : _r(Ar, -1);
          });
        }
        var Vr = a(lr);
        t(Bt), v((_r, qr) => {
          Bt.disabled = _r, s(Vr, ` ${qr ?? ""}`);
        }, [() => e(ct) || !e(fe).trim(), () => d()("Add account")]), g("click", Bt, we), c(Br, Bt);
      };
      h(Ya, (Br) => {
        e(ae) === "browser" ? Br(on) : Br(ja, -1);
      });
    }
    t(Ta), v((Br, Bt, lr, ur, Ar, Vr, _r, qr, ba, Ca, sn, Qa, ir, pr) => {
      s(Qe, Br), s(Se, Bt), lt.disabled = e(Oe), Me(lt, 1, `h-8 border-b-2 px-2 text-[11.5px] font-medium transition-colors cursor-pointer ${e(ae) === "browser" ? "border-text-primary text-text-primary" : "border-transparent text-text-muted hover:text-text-primary"}`), s(pt, lr), Lt.disabled = e(Oe), Me(Lt, 1, `h-8 border-b-2 px-2 text-[11.5px] font-medium transition-colors cursor-pointer ${e(ae) === "cookie" ? "border-text-primary text-text-primary" : "border-transparent text-text-muted hover:text-text-primary"}`), s(kt, ur), s(cr, `${Ar ?? ""} `), s(dr, Vr), Z(Zt, "placeholder", _r), s(zr, `${qr ?? ""} `), s(oa, ba), Z(Dr, "placeholder", Ca), s(fa, `${sn ?? ""} `), s(Sa, Qa), Z(gr, "placeholder", ir), s(Aa, pr);
    }, [() => d()("Add Roblox account"), () => d()("Use Roblox sign-in or paste an existing session cookie."), () => d()("Roblox sign-in"), () => d()("Session cookie"), () => d()("Alias"), () => d()("optional"), () => d()("Main, Farmer, Trader\u2026"), () => d()("Default target"), () => d()("optional"), () => d()("Place ID or game URL"), () => d()("Note"), () => d()("optional"), () => d()("What this account is for"), () => d()("Cancel")]), g("click", lt, () => l(ae, "browser")), g("click", Lt, () => l(ae, "cookie")), ma(Zt, () => e(se), (Br) => l(se, Br)), ma(Dr, () => e(je), (Br) => l(je, Br)), ma(gr, () => e(te), (Br) => l(te, Br)), g("click", _a, Ge), c(W, ie);
  }, $$slots: { default: true } });
  var Gt = a(Nt, 2);
  {
    let W = S(() => e(Ye) !== null);
    yn(Gt, { get open() {
      return e(W);
    }, onclose: () => l(Ye, null), class: "w-[420px] max-w-[92vw] p-5", children: (he, ie) => {
      var G = Qp(), Ee = St(G), ye = r(Ee), oe = r(ye);
      {
        var Je = (gr) => {
          var Ur = Jp();
          v(() => Z(Ur, "src", e(Ye).avatarUrl)), c(gr, Ur);
        }, Ce = S(() => {
          var gr;
          return ((gr = e(Ye)) == null ? void 0 : gr.avatarUrl) && !e(w).has(e(Ye).id);
        }), Qe = (gr) => {
          var Ur = na();
          v((sa) => s(Ur, sa), [() => {
            var sa;
            return (sa = e(Ye)) == null ? void 0 : sa.username.slice(0, 1).toUpperCase();
          }]), c(gr, Ur);
        };
        h(oe, (gr) => {
          e(Ce) ? gr(Je) : gr(Qe, -1);
        });
      }
      t(ye);
      var de = a(ye, 2), Se = r(de), Be = r(Se, true);
      t(Se);
      var lt = a(Se, 2), pt = r(lt);
      t(lt), t(de), t(Ee);
      var Lt = a(Ee, 2), kt = r(Lt), tr = r(kt), Cr = r(tr, true);
      t(tr);
      var Ir = a(tr);
      la(Ir), t(kt);
      var Lr = a(kt, 2), cr = r(Lr), Ft = r(cr, true);
      t(cr);
      var dr = a(cr);
      oo(dr), t(Lr);
      var Zt = a(Lr, 2), wr = r(Zt), $r = r(wr, true);
      t(wr);
      var zr = a(wr);
      la(zr), t(Zt), t(Lt);
      var ia = a(Lt, 2), oa = r(ia), Dr = r(oa, true);
      t(oa);
      var Nr = a(oa, 2), Zr = r(Nr);
      {
        var fa = (gr) => {
          vr(gr, { size: 11 });
        }, za = (gr) => {
          E(gr, { name: "save", size: 11 });
        };
        h(Zr, (gr) => {
          e(ee) ? gr(fa) : gr(za, -1);
        });
      }
      var Sa = a(Zr, 1, true);
      t(Nr), t(ia), v((gr, Ur, sa, ka, Ta, _a, Aa, Ya, on) => {
        var ja;
        s(Be, gr), s(pt, `@${((ja = e(Ye)) == null ? void 0 : ja.username) ?? ""}`), s(Cr, Ur), Z(Ir, "placeholder", sa), s(Ft, ka), Z(dr, "placeholder", Ta), s($r, _a), Z(zr, "placeholder", Aa), s(Dr, Ya), Nr.disabled = e(ee), s(Sa, on);
      }, [() => e(Ye) ? d()("Edit {name}", { name: vt(e(Ye)) }) : d()("Edit account"), () => d()("Alias"), () => d()("Account alias"), () => d()("Description"), () => d()("Personal note"), () => d()("Default target"), () => d()("Place ID, game URL, or placeId:jobId"), () => d()("Cancel"), () => d()("Save changes")]), ma(Ir, () => e(at), (gr) => l(at, gr)), ma(dr, () => e(_e), (gr) => l(_e, gr)), ma(zr, () => e(O), (gr) => l(O, gr)), g("click", oa, () => l(Ye, null)), g("click", Nr, It), c(he, G);
    }, $$slots: { default: true } });
  }
  var nr = a(Gt, 2);
  {
    let W = S(() => e(re) !== null);
    yn(nr, { get open() {
      return e(W);
    }, onclose: () => l(re, null), class: "w-[370px] max-w-[90vw] p-5", children: (he, ie) => {
      var G = Zp(), Ee = St(G), ye = r(Ee), oe = r(ye);
      E(oe, { name: "trash", size: 14 }), t(ye);
      var Je = a(ye, 2), Ce = r(Je), Qe = r(Ce, true);
      t(Ce);
      var de = a(Ce, 2), Se = r(de, true);
      t(de), t(Je), t(Ee);
      var Be = a(Ee, 2), lt = r(Be), pt = r(lt, true);
      t(lt);
      var Lt = a(lt, 2), kt = r(Lt);
      {
        var tr = (Lr) => {
          vr(Lr, { size: 11 });
        }, Cr = (Lr) => {
          E(Lr, { name: "trash", size: 11 });
        };
        h(kt, (Lr) => {
          e(Ue) ? Lr(tr) : Lr(Cr, -1);
        });
      }
      var Ir = a(kt, 1, true);
      t(Lt), t(Be), v((Lr, cr, Ft, dr) => {
        s(Qe, Lr), s(Se, cr), s(pt, Ft), Lt.disabled = e(Ue), s(Ir, dr);
      }, [() => d()("Remove account?"), () => d()("{name} will be removed from Madium. Its Roblox client will be closed if it is running.", { name: e(re) ? vt(e(re)) : d()("This account") }), () => d()("Cancel"), () => d()("Remove")]), g("click", lt, () => l(re, null)), g("click", Lt, er), c(he, G);
    }, $$slots: { default: true } });
  }
  v((W, he, ie, G, Ee, ye, oe, Je, Ce, Qe) => {
    s(Fe, W), s(Mr, he), s(q, ` ${ie ?? ""}`), Z(qt, "placeholder", G), Z($e, "aria-label", Ee), s(it, ye), s(De, oe), s(tt, Je), s(mt, Ce), s(Dt, Qe);
  }, [() => d()("Roblox Accounts"), () => e(dt) > 0 ? d()("{count} running", { count: e(dt) }) : d()("Launch separate Roblox sessions from one place"), () => d()("Add account"), () => d()("Search accounts"), () => d()("Sort accounts"), () => d()("Recently used"), () => d()("Name"), () => d()("Newest"), () => d()("{count} running", { count: e(dt) }), () => {
    var W;
    return ((W = A()) == null ? void 0 : W.version) ?? d()("Roblox install auto-detect");
  }]), g("click", Te, Rt), ma(qt, () => e(Ie), (W) => l(Ie, W)), uc($e, () => e(R), (W) => l(R, W)), c(n, H), Tr(), X();
}
Jr(["click"]);
const il = (n) => ea("hub_fetch", { url: n }), li = async (n) => JSON.parse(await il(n)), ji = () => ({ signal: AbortSignal.timeout(2e4) }), gs = async (n) => {
  if (n.content) return n.content;
  if (!n.rawUrl) return "";
  try {
    const i = await fetch(n.rawUrl, ji());
    if (i.ok) return await i.text();
  } catch {
  }
  try {
    return await il(n.rawUrl);
  } catch {
    return "";
  }
}, ii = (n, i, o) => ({ scripts: n.slice((i - 1) * o, i * o), page: i, totalPages: Math.max(1, Math.ceil(n.length / o)) }), bo = (n, ...i) => {
  const o = (n ?? "").toLowerCase().split(/\s+/).filter(Boolean);
  if (!o.length) return true;
  const x = i.filter(Boolean).join(" ").toLowerCase();
  return o.every((d) => x.includes(d));
}, Wn = /* @__PURE__ */ new Map(), di = (n, i, o) => {
  const x = Wn.get(n);
  if (x && x.expires > Date.now()) return x.value;
  const d = o();
  return Wn.set(n, { expires: Date.now() + i, value: d }), d.catch(() => {
    var u;
    ((u = Wn.get(n)) == null ? void 0 : u.value) === d && Wn.delete(n);
  }), d;
}, rv = (n) => {
  for (const i of Wn.keys()) i.startsWith(n) && Wn.delete(i);
}, Ti = (n, i) => {
  if (n) return /^https?:\/\//i.test(n) ? n : i.replace(/\/+$/, "") + "/" + n.replace(/^\/+/, "");
}, av = "https://rscripts.net/api/v2/scripts", ro = 16, nv = 4, ol = (n) => {
  var o;
  const i = !!n.rawScript && /^https?:\/\//i.test(n.rawScript);
  return { _id: `rscripts:${n._id}`, title: n.title, views: n.views ?? 0, likes: n.likes ?? 0, private: n.private, verified: n.verified, keySystem: n.keySystem, patched: n.patched, game: (o = n.game) != null && o.title ? { name: n.game.title, imgurl: n.game.imgurl ?? n.game.gameLogo } : void 0, image: n.image, user: n.user, content: i ? void 0 : n.script ?? n.rawScript, rawUrl: i ? n.rawScript : void 0 };
}, sl = async (n, i, o, x) => {
  const d = new URLSearchParams({ page: String(n), orderBy: o ?? "date", sort: x ?? "desc" });
  i && d.set("q", i);
  const u = await fetch(`${av}?${d}`, ji());
  if (!u.ok) throw new Error(`rscripts ${u.status}`);
  return u.json();
}, ao = (n, i, o, x, d) => di(`game:rscripts:${n.rootPlaceId}:${n.placeId}:${i}:${o}:${x}:${d}`, 3e5, async () => {
  var f;
  const u = /* @__PURE__ */ new Set([String(n.rootPlaceId), String(n.placeId)]), y = [];
  for (let $ = 1; $ <= nv; $++) {
    const m = await sl($, o ? `${i} ${o}` : i, x, d), C = Array.isArray(m == null ? void 0 : m.scripts) ? m.scripts : [];
    if (y.push(...C.filter((A) => {
      var N;
      return ((N = A.game) == null ? void 0 : N.placeId) && u.has(String(A.game.placeId));
    })), $ >= (((f = m == null ? void 0 : m.info) == null ? void 0 : f.maxPages) ?? 1)) break;
  }
  return y.map(ol);
}), iv = { id: "rscripts", label: "Rscripts", logo: "/providers/rscripts.svg", sorts: [{ label: "Latest", value: "date" }, { label: "Views", value: "views" }, { label: "Likes", value: "likes" }], async fetchScripts({ page: n, query: i, sort: o, dir: x, game: d }) {
  var f, $;
  if (d) {
    if (!d.title) return ii([], n, ro);
    const m = (i == null ? void 0 : i.trim()) ?? "";
    if (!m) return ii(await ao(d, d.title, "", o, x), n, ro);
    const [C, A] = await Promise.all([ao(d, d.title, m, o, x), ao(d, d.title, "", o, x)]), N = new Set(C.map((Y) => Y._id)), X = A.filter((Y) => !N.has(Y._id) && bo(m, Y.title));
    return ii([...C, ...X], n, ro);
  }
  const u = await sl(n, i, o, x);
  return { scripts: (Array.isArray(u == null ? void 0 : u.scripts) ? u.scripts : []).map(ol), page: ((f = u == null ? void 0 : u.info) == null ? void 0 : f.currentPage) ?? n, totalPages: (($ = u == null ? void 0 : u.info) == null ? void 0 : $.maxPages) ?? 1 };
} }, Ai = "https://scriptblox.com", ov = (n) => {
  var i;
  return { _id: `scriptblox:${n._id}`, title: n.title, views: n.views ?? 0, likes: 0, verified: n.verified, keySystem: n.key, patched: n.isPatched, game: n.game ? { name: n.game.name, imgurl: Ti(n.game.imageUrl, Ai) } : void 0, image: Ti(n.image, Ai), user: (i = n.owner) != null && i.username ? { username: n.owner.username } : void 0, content: n.script, rawUrl: !n.script && n.slug ? `${Ai}/raw/${n.slug}` : void 0 };
}, sv = { id: "scriptblox", label: "ScriptBlox", logo: "/providers/scriptblox.svg", sorts: [], async fetchScripts({ page: n, query: i, game: o }) {
  let x = i ? `/api/script/search?q=${encodeURIComponent(i)}&page=${n}` : `/api/script/fetch?page=${n}`;
  o && (x += `&placeId=${o.rootPlaceId}&universal=0`);
  const d = await fetch(`${Ai}${x}`, ji());
  if (!d.ok) throw new Error(`scriptblox ${d.status}`);
  const u = await d.json(), y = (u == null ? void 0 : u.result) ?? {};
  return { scripts: (Array.isArray(y.scripts) ? y.scripts : []).map(ov), page: n, totalPages: y.totalPages ?? 1 };
} }, lv = "https://robloxscripts.com/api/v1/scripts", cv = /^\d{6,19}$/, dv = 24, uv = 4, bs = (n) => {
  var i;
  return { _id: `robloxscripts:${n.id}`, title: n.title, views: n.views ?? 0, likes: n.likes ?? 0, keySystem: n.key, patched: n.isPatched, game: n.game ? { name: n.game.name } : void 0, image: n.image, user: (i = n.author) != null && i.username ? { username: n.author.username } : void 0, content: n.script || void 0, rawUrl: n.script ? void 0 : n.rawScriptUrl };
}, ll = async (n) => {
  const i = await fetch(`${lv}?${n}`, ji());
  if (!i.ok) throw new Error(`robloxscripts ${i.status}`);
  return i.json();
}, pv = (n) => di(`game:robloxscripts:${n}`, 3e5, async () => {
  var o, x;
  const i = [];
  for (let d = 1; d <= uv; d++) {
    const u = await ll(new URLSearchParams({ placeId: String(n), limit: "50", page: String(d) }));
    if (!((o = u == null ? void 0 : u.meta) != null && o.placeId) || (Array.isArray(u.data) && i.push(...u.data), !((x = u.pagination) != null && x.hasMore))) break;
  }
  return i;
}), vv = { id: "robloxscripts", label: "RobloxScripts", logo: "/providers/robloxscripts.png", sorts: [], async fetchScripts({ page: n, query: i, game: o }) {
  var y, f;
  if (o) {
    const $ = [o.rootPlaceId, o.placeId].find((A) => cv.test(String(A))), C = ($ ? await pv($) : []).filter((A) => bo(i, A.title, A.description, ...A.tags ?? []));
    return ii(C.map(bs), n, dv);
  }
  const x = new URLSearchParams({ page: String(n) });
  i && x.set("q", i);
  const d = await ll(x);
  return { scripts: (Array.isArray(d == null ? void 0 : d.data) ? d.data : []).map(bs), page: ((y = d == null ? void 0 : d.pagination) == null ? void 0 : y.page) ?? n, totalPages: ((f = d == null ? void 0 : d.pagination) == null ? void 0 : f.pages) ?? 1 };
} }, xv = "https://api.haxhell.com/api/v1/scripts", Ei = "https://haxhell.com", mv = 24, fv = (n) => {
  var i, o, x, d, u, y, f, $, m, C, A;
  return { _id: `haxhell:${n.id}`, title: n.title, views: ((i = n.stats) == null ? void 0 : i.views) ?? 0, likes: ((o = n.stats) == null ? void 0 : o.likes) ?? 0, verified: (x = n.flags) == null ? void 0 : x.verified, keySystem: (d = n.flags) == null ? void 0 : d.keySystem, patched: (u = n.flags) == null ? void 0 : u.patched, game: (y = n.game) != null && y.name ? { name: n.game.name, imgurl: ((f = n.media) == null ? void 0 : f.thumbnailUrl) ?? n.game.thumbnailUrl ?? n.game.iconUrl ?? void 0 } : void 0, image: (($ = n.media) == null ? void 0 : $.thumbnailUrl) ?? ((m = n.game) == null ? void 0 : m.thumbnailUrl) ?? void 0, user: (C = n.author) != null && C.username ? { username: n.author.username } : void 0, rawUrl: (A = n.links) == null ? void 0 : A.raw };
}, _v = (n) => {
  var o;
  const i = Ti(n.thumbnail, Ei);
  return { _id: `haxhell:${n.id}`, title: n.title, views: n.views ?? 0, likes: n.likes ?? 0, keySystem: n.keySystem, patched: n.patched, game: n.gameName ? { name: n.gameName, imgurl: i ?? Ti(n.gameThumbnail, Ei) } : void 0, image: i, user: (o = n.user) != null && o.username ? { username: n.user.username } : void 0, rawUrl: `${Ei}/api/raw/${encodeURIComponent(n.slug)}`, createdAt: n.createdAt };
}, gv = (n) => di(`game:haxhell:${n.universeId}`, 3e5, async () => {
  const i = await li(`${Ei}/api/search?universeId=${n.universeId}`);
  return (Array.isArray(i == null ? void 0 : i.scripts) ? i.scripts : []).filter((x) => x.slug && String(x.universeId) === String(n.universeId)).map(_v);
}), bv = { id: "haxhell", label: "HaxHell", logo: "/providers/haxhell.ico", sorts: [], async fetchScripts({ page: n, query: i, game: o }) {
  var y, f;
  if (o) {
    const $ = o.universeId ? await gv(o) : [];
    return ii($.filter((m) => bo(i, m.title)), n, mv);
  }
  const x = new URLSearchParams({ page: String(n) });
  i && x.set("q", i);
  const d = await li(`${xv}?${x}`);
  return { scripts: (Array.isArray(d == null ? void 0 : d.data) ? d.data : []).map(fv), page: ((y = d == null ? void 0 : d.pagination) == null ? void 0 : y.page) ?? n, totalPages: ((f = d == null ? void 0 : d.pagination) == null ? void 0 : f.totalPages) ?? 1 };
} }, hs = /* @__PURE__ */ new Map(), ys = (n) => (n ?? "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim(), hv = (n) => {
  var i;
  return n.rawUrl ? n.rawUrl.toLowerCase().replace(/[?#].*$/, "") : `${ys(n.title)}|${ys((i = n.game) == null ? void 0 : i.name)}`;
}, $i = (n, i) => {
  let o = n.verified ? 40 : 0;
  n.keySystem || (o += 20), o += 4 * Math.log1p(Math.max(0, n.likes)), o += Math.log1p(Math.max(0, n.views));
  const x = n.createdAt ? Date.parse(n.createdAt) : Number.NaN;
  return Number.isFinite(x) && (o += Math.max(0, 10 * (1 - (i - x) / 2592e6))), o;
}, yv = (n, i = 6) => {
  const o = /* @__PURE__ */ new Map();
  for (const y of n) {
    if (y.patched || !y.content && !y.rawUrl) continue;
    const f = hv(y), $ = o.get(f);
    (!$ || $i(y, Date.now()) > $i($, Date.now())) && o.set(f, y);
  }
  const x = /* @__PURE__ */ new Map(), d = [...o.values()].sort((y, f) => $i(f, Date.now()) - $i(y, Date.now())), u = [];
  for (const y of d) {
    const f = y.providerId ?? "unknown";
    if (!((x.get(f) ?? 0) >= 2) && (x.set(f, (x.get(f) ?? 0) + 1), u.push(y), u.length >= i)) break;
  }
  return u;
}, wv = async (n, i = false, o) => {
  const x = o ? `game:${o.universeId ?? o.placeId}:${o.rootPlaceId}:${o.title ?? ""}` : "all", d = hs.get(x);
  if (!i && d && d.expires > Date.now()) return d.result;
  const u = await Promise.allSettled(n.map(async (m) => (await m.fetchScripts({ page: 1, sort: m.sorts.some((A) => A.value === "likes") ? "likes" : m.sorts.some((A) => A.value === "views") ? "views" : "date", dir: "desc", game: o })).scripts.map((A) => ({ ...A, featured: true, providerId: m.id, providerLabel: m.label })))), y = [], f = [];
  u.forEach((m, C) => {
    m.status === "fulfilled" ? y.push(...m.value) : f.push(n[C].label);
  });
  const $ = { scripts: yv(y), failedProviders: f };
  return f.length < n.length && hs.set(x, { expires: Date.now() + 6e5, result: $ }), $;
}, cl = 36e5;
function kv(n) {
  const i = String(n ?? ""), o = /[\p{L}\p{N}]/gu, x = (R) => (R.match(o) || []).length, d = /[\p{Extended_Pictographic}\p{So}\p{Sk}\p{Co}\p{Emoji_Modifier}\p{Regional_Indicator}\u200B-\u200F\u2060\uFE0E\uFE0F\u20E3\u{E0020}-\u{E007F}]+/gu, u = /\s*(?:[|｜¦•·●○◦‣∙~～]+|\s[-–—―]+\s|[–—―]+|:(?=\s))\s*/u, y = /* @__PURE__ */ new Set(["upd", "update", "updated", "updates"]), f = /* @__PURE__ */ new Set(["new", "event", "beta", "alpha", "release", "released", "testing", "hotfix", "sale", "limited", "open", "early", "access", "season", "part", "pt", "halloween", "hlwn", "christmas", "xmas", "easter", "summer", "winter", "spring", "anniversary", "free", "admin", "out", "now"]), $ = /* @__PURE__ */ new Set(["upd", "update", "season", "part", "pt", "beta", "alpha", "chapter", "ch", "v", "ver", "version", "world", "phase", "wave"]), m = /* @__PURE__ */ new Set(["xp", "exp", "luck", "coins", "coin", "cash", "gems", "drops", "speed", "money", "wins", "damage", "dmg"]), C = (R) => R.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, ""), A = (R) => new RegExp("\\p{Lu}", "u").test(R) && !new RegExp("\\p{Ll}", "u").test(R), N = (R) => {
    const j = C(R), w = j.toLowerCase();
    return y.has(w) || f.has(w) && A(j);
  }, X = (R) => /^(?:x\d+(?:\.\d+)?|\d+(?:\.\d+)?x)(?:p|xp|luck)?$/i.test(C(R)), Y = (R) => /^v(?:er)?\.?\d+(?:\.\d+)*[a-z]?$/i.test(C(R)), D = (R) => /^\d+(?:\.\d+){1,3}$/.test(C(R)), F = (R) => /^[+\-]?\d+(?:\.\d+)?%$/.test(R.replace(/[!?.,]+$/, "")), K = (R) => /^\d+(?:\.\d+)*$/.test(C(R)), be = (R) => $.has(C(R).toLowerCase()) && (A(C(R)) || /^(upd|update|beta|alpha|pt|v|ver|version|season)$/i.test(C(R))), ue = (R) => {
    let j = R.split(/\s+/).filter(Boolean);
    j = j.filter((z, b, P) => !F(z) && !Y(z) && !X(z) && !(b > 0 && X(P[b - 1]) && m.has(C(z).toLowerCase())));
    const w = (z) => z.replace(/^[^\p{L}\p{N}]+|[^\p{L}\p{N}]+$/gu, "");
    if (!j.some((z) => C(z) && !N(z) && !K(z))) return { text: w(j.join(" ")), real: false };
    for (let z = true; z && j.length; ) {
      z = false;
      const b = j.length;
      if (b >= 2 && (!C(j[0]) || N(j[0]))) {
        const P = be(j[0]);
        j.shift(), P && j.length >= 2 && K(j[0]) && j.shift(), z = true;
        continue;
      }
      if (b >= 3 && K(j[b - 1]) && be(j[b - 2])) {
        j.splice(b - 2, 2), z = true;
        continue;
      }
      if (b >= 2 && (!C(j[b - 1]) || N(j[b - 1]) || D(j[b - 1]))) {
        j.pop(), z = true;
        continue;
      }
    }
    return { text: w(j.join(" ")), real: true };
  }, U = (R) => {
    let j;
    do
      j = R, R = R.replace(/\[[^\[\]]*\]|\([^()]*\)|\{[^{}]*\}|【[^【】]*】|「[^「」]*」|『[^『』]*』|〔[^〔〕]*〕|<[^<>]*>/g, " ");
    while (R !== j);
    return R.replace(/[\[(【「『〔<][^\])】」』〕>]*$/, " ");
  }, Ae = (R) => {
    const j = R.replace(d, " | ").split(u).map(ue).filter((z) => x(z.text) > 0);
    return j.length ? (j.find((z) => z.real && x(z.text) >= 3) || j.find((z) => z.real) || j.reduce((z, b) => x(b.text) > x(z.text) ? b : z)).text : "";
  }, Ie = (R) => R.replace(/\s+/g, " ").trim();
  let pe = Ie(Ae(U(i)));
  if (pe || (pe = Ie(Ae(i.replace(/[\[\](){}【】「」『』〔〕<>]/g, " ")))), !pe) {
    const R = Ie(i.replace(d, " "));
    pe = x(R) ? R : i.trim() || i;
  }
  return pe;
}
const $v = (n) => di(`roblox:universe:${n}`, 6 * cl, async () => {
  const i = await li(`https://apis.roblox.com/universes/v1/places/${n}/universe`);
  return typeof (i == null ? void 0 : i.universeId) == "number" && i.universeId > 0 ? i.universeId : null;
}), zv = (n) => di(`roblox:game:${n}`, cl, async () => {
  var u, y, f, $, m;
  const [i, o] = await Promise.allSettled([li(`https://games.roblox.com/v1/games?universeIds=${n}`), li(`https://thumbnails.roblox.com/v1/games/icons?universeIds=${n}&size=150x150&format=Png&isCircular=false&returnPolicy=PlaceHolder`)]);
  if (i.status === "rejected") throw i.reason;
  const x = (y = (u = i.value) == null ? void 0 : u.data) == null ? void 0 : y.find((C) => C.id === n), d = o.status === "fulfilled" ? ($ = (f = o.value) == null ? void 0 : f.data) == null ? void 0 : $.find((C) => C.targetId === n) : void 0;
  return { rootPlaceId: (x == null ? void 0 : x.rootPlaceId) || void 0, name: ((m = x == null ? void 0 : x.name) == null ? void 0 : m.trim()) || void 0, icon: (d == null ? void 0 : d.state) === "Completed" ? d.imageUrl : void 0 };
}), Sv = 8e3;
async function Cv(n, i, o) {
  const x = async () => {
    const u = { placeId: n, universeId: i, rootPlaceId: n, pids: o };
    if (u.universeId ?? (u.universeId = await $v(n) ?? void 0), !u.universeId) return u;
    const y = await zv(u.universeId);
    return y.rootPlaceId && (u.rootPlaceId = y.rootPlaceId), u.name = y.name, u.title = y.name ? kv(y.name) : void 0, u.icon = y.icon, u;
  };
  let d;
  try {
    return await Promise.race([x(), new Promise((u, y) => {
      d = setTimeout(() => y(new Error("timed out")), Sv);
    })]);
  } catch (u) {
    return console.warn(`[hub] couldn't look up place ${n}: ${u}`), { placeId: n, universeId: i, rootPlaceId: n, pids: o };
  } finally {
    clearTimeout(d);
  }
}
const Xa = (n) => n.universeId ? `u${n.universeId}` : `p${n.placeId}`;
function Av(n) {
  const i = /* @__PURE__ */ new Map();
  for (const o of n) {
    if (!o.in_game || !o.place_id || o.place_id <= 0) continue;
    const x = o.universe_id && o.universe_id > 0 ? o.universe_id : void 0, d = Xa({ placeId: o.place_id, universeId: x }), u = i.get(d);
    u ? u.pids.push(o.pid) : i.set(d, { placeId: o.place_id, universeId: x, pids: [o.pid] });
  }
  return [...i.values()];
}
function Ev(n, i = []) {
  const o = /* @__PURE__ */ new Map();
  for (const x of [...n, ...i]) {
    const d = Xa(x), u = o.get(d), y = n.includes(x);
    if (!u) {
      y && o.set(d, { ...x });
      continue;
    }
    y && (u.pids = [...u.pids, ...x.pids]), !u.name && x.name && (u.name = x.name, u.title = x.title, u.icon ?? (u.icon = x.icon), u.rootPlaceId = x.rootPlaceId);
  }
  return [...o.values()];
}
const ws = [3e4, 6e4, 12e4], Mv = Bl({ pending: false, games: [] }, (n) => {
  let i = null, o = 0, x = [], d;
  const u = (f, $, m) => {
    Promise.all(f.map((C) => Cv(C.placeId, C.universeId, C.pids))).then((C) => {
      $ === o && (x = Ev(C, x), n({ pending: false, games: x }), x.some((A) => !A.name) && m < ws.length && (d = setTimeout(() => u(f, $, m + 1), ws[m])));
    });
  }, y = aa.instances.subscribe((f) => {
    const $ = Av(f), m = $.map((A) => `${Xa(A)}:${A.pids.join(",")}`).join(";");
    if (m === i) return;
    i = m;
    const C = ++o;
    if (clearTimeout(d), !$.length) {
      x = [], n({ pending: false, games: x });
      return;
    }
    n({ pending: true, games: x }), u($, C, 0);
  });
  return () => {
    o++, clearTimeout(d), y();
  };
}), Mn = [iv, sv, vv, bv], ks = (n) => Mn.find((i) => i.id === n) ?? Mn[0];
var Pv = p('<img alt="" class="thumb-img absolute inset-0 size-full object-cover opacity-90 transition-[transform,opacity] duration-[300ms] ease-out group-hover:scale-[1.03] group-hover:opacity-100 svelte-bbme0z"/> <div class="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/25"></div>', 1), Tv = p('<div class="thumb-placeholder absolute inset-0 flex flex-col items-center justify-center gap-1.5 bg-gradient-to-b from-bg-elevated to-bg-base text-text-muted/60"><!> <span class="max-w-full truncate px-3 text-[10px] font-semibold text-text-muted/50"> </span></div>'), Lv = p('<span class="badge badge-featured svelte-bbme0z"><!> </span>'), Rv = p('<span class="badge badge-key svelte-bbme0z"><!> </span>'), Iv = p('<span class="badge badge-verified svelte-bbme0z"><!> </span>'), Nv = p('<div class="pointer-events-none absolute left-2 top-2 z-[2] flex flex-wrap gap-1.5"><!> <!> <!></div>'), jv = p('<span class="badge badge-patched pointer-events-none absolute right-2 bottom-2 z-[2] svelte-bbme0z"> </span>'), Fv = p('<div class="absolute inset-0 z-[3] grid place-items-center rounded-[14px] bg-bg-base/70 backdrop-blur-sm"><!></div>'), Ov = p('<button class="grid size-[24px] place-items-center rounded-md text-text-muted transition-colors hover:bg-bg-active hover:text-text-primary cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"><!></button>'), Dv = p('<button class="grid size-[24px] place-items-center rounded-md text-text-muted transition-colors hover:bg-bg-active hover:text-text-primary cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed"><!></button>'), Uv = p('<div role="button" tabindex="0"><div class="card-thumb relative aspect-[16/9] w-full shrink-0 overflow-hidden rounded-[14px] bg-bg-elevated ring-1 ring-inset ring-line/50"><!> <!> <!> <!></div> <div class="flex min-w-0 flex-col gap-0.5 pt-2 pr-1"><span class="truncate text-[10.5px] font-semibold text-text-muted"> </span> <span class="truncate text-[13px] font-semibold text-text-primary leading-snug transition-colors group-hover:text-accent"> </span> <div class="mt-1 flex items-center gap-2"><span class="min-w-0 flex-1 flex items-center gap-2 text-[10.5px] text-text-muted"><span class="flex items-center gap-1"><!> <span class="tabular-nums"> </span></span> <span class="opacity-40">\xB7</span> <span class="flex items-center gap-1"><!> <span class="tabular-nums"> </span></span></span> <div class="flex shrink-0 items-center gap-1"><!> <!></div></div></div></div>');
function $s(n, i) {
  Pr(i, true);
  const o = () => _t(Hr, "$t", x), [x, d] = Rr();
  let u = Pa(i, "loading", 3, false), y = M(false);
  const f = S(() => {
    var ee;
    return (((ee = i.script.game) == null ? void 0 : ee.imgurl) || i.script.image) && !e(y);
  }), $ = S(() => {
    var ee;
    return ((ee = i.script.game) == null ? void 0 : ee.name) ?? o()("Universal");
  });
  var m = Uv();
  let C;
  var A = r(m), N = r(A);
  {
    var X = (ee) => {
      var re = Pv(), Ue = St(re);
      ga(2), v(() => {
        var st, dt;
        return Z(Ue, "src", (st = i.script.game) != null && st.imgurl ? (dt = i.script.game) == null ? void 0 : dt.imgurl : i.script.image);
      }), $a("error", Ue, () => l(y, true)), Li(Ue), c(ee, re);
    }, Y = (ee) => {
      var re = Tv(), Ue = r(re);
      E(Ue, { name: "file-code", size: 22, class: "opacity-40" });
      var st = a(Ue, 2), dt = r(st, true);
      t(st), t(re), v(() => s(dt, e($))), c(ee, re);
    };
    h(N, (ee) => {
      e(f) ? ee(X) : ee(Y, -1);
    });
  }
  var D = a(N, 2);
  {
    var F = (ee) => {
      var re = Nv(), Ue = r(re);
      {
        var st = (xe) => {
          var We = Lv(), vt = r(We);
          E(vt, { name: "star", size: 9.5, class: "text-[#f5c15c]" });
          var rt = a(vt, 1, true);
          t(We), v((ce) => s(rt, ce), [() => o()("Featured")]), c(xe, We);
        };
        h(Ue, (xe) => {
          i.script.featured && xe(st);
        });
      }
      var dt = a(Ue, 2);
      {
        var Pe = (xe) => {
          var We = Rv(), vt = r(We);
          E(vt, { name: "key", size: 9.5 });
          var rt = a(vt, 1, true);
          t(We), v((ce) => s(rt, ce), [() => o()("Key")]), c(xe, We);
        };
        h(dt, (xe) => {
          i.script.keySystem && xe(Pe);
        });
      }
      var nt = a(dt, 2);
      {
        var Pt = (xe) => {
          var We = Iv(), vt = r(We);
          E(vt, { name: "check", size: 9.5 });
          var rt = a(vt, 1, true);
          t(We), v((ce) => s(rt, ce), [() => o()("Verified")]), c(xe, We);
        };
        h(nt, (xe) => {
          i.script.verified && xe(Pt);
        });
      }
      t(re), c(ee, re);
    };
    h(D, (ee) => {
      (i.script.verified || i.script.keySystem || i.script.featured) && ee(F);
    });
  }
  var K = a(D, 2);
  {
    var be = (ee) => {
      var re = jv(), Ue = r(re, true);
      t(re), v((st) => s(Ue, st), [() => o()("Patched")]), c(ee, re);
    };
    h(K, (ee) => {
      i.script.patched && ee(be);
    });
  }
  var ue = a(K, 2);
  {
    var U = (ee) => {
      var re = Fv(), Ue = r(re);
      vr(Ue, { size: 18 }), t(re), c(ee, re);
    };
    h(ue, (ee) => {
      u() && ee(U);
    });
  }
  t(A);
  var Ae = a(A, 2), Ie = r(Ae), pe = r(Ie, true);
  t(Ie);
  var R = a(Ie, 2), j = r(R, true);
  t(R);
  var w = a(R, 2), z = r(w), b = r(z), P = r(b);
  E(P, { name: "eye", size: 10, class: "opacity-70" });
  var ae = a(P, 2), se = r(ae, true);
  t(ae), t(b);
  var te = a(b, 4), je = r(te);
  E(je, { name: "heart", size: 10, class: "opacity-70" });
  var fe = a(je, 2), ct = r(fe, true);
  t(fe), t(te), t(z);
  var Oe = a(z, 2), Ye = r(Oe);
  {
    var at = (ee) => {
      Er(ee, { label: "Execute", children: (re, Ue) => {
        var st = Ov(), dt = r(st);
        E(dt, { name: "play", size: 11 }), t(st), v((Pe) => {
          st.disabled = u(), Z(st, "aria-label", Pe);
        }, [() => o()("Execute")]), g("click", st, (Pe) => {
          var nt;
          Pe.stopPropagation(), (nt = i.onrun) == null || nt.call(i, Pe.currentTarget);
        }), c(re, st);
      }, $$slots: { default: true } });
    };
    h(Ye, (ee) => {
      i.onrun && ee(at);
    });
  }
  var _e = a(Ye, 2);
  {
    var O = (ee) => {
      Er(ee, { label: "Open in editor", children: (re, Ue) => {
        var st = Dv(), dt = r(st);
        E(dt, { name: "folder-open", size: 11 }), t(st), v((Pe) => {
          st.disabled = u(), Z(st, "aria-label", Pe);
        }, [() => o()("Open in editor")]), g("click", st, (Pe) => {
          var nt;
          Pe.stopPropagation(), (nt = i.onopen) == null || nt.call(i);
        }), c(re, st);
      }, $$slots: { default: true } });
    };
    h(_e, (ee) => {
      i.onopen && ee(O);
    });
  }
  t(Oe), t(w), t(Ae), t(m), yr(m, (ee, re) => un == null ? void 0 : un(ee, re), () => ({ css: true })), v((ee, re) => {
    C = Me(m, 1, "card group relative flex min-w-0 flex-col text-left cursor-pointer transition-transform duration-[180ms] ease-out svelte-bbme0z", null, C, { "card-patched": i.script.patched }), s(pe, e($)), s(j, i.script.title), s(se, ee), s(ct, re);
  }, [() => i.script.views.toLocaleString(), () => i.script.likes.toLocaleString()]), g("click", m, function(...ee) {
    var re;
    (re = i.onclick) == null || re.apply(this, ee);
  }), g("keydown", m, (ee) => {
    var re;
    (ee.key === "Enter" || ee.key === " ") && ((re = i.onclick) == null || re.call(i));
  }), c(n, m), Tr(), d();
}
Jr(["click", "keydown"]);
function zs(n, i = 900) {
  let o;
  return (x) => {
    Rn() && (clearTimeout(o), n(x), o = setTimeout(() => {
      o = void 0, n(null);
    }, i));
  };
}
const zi = /* @__PURE__ */ new WeakMap();
function dl(n, i = 2) {
  var u;
  if (!Rn() || !(n != null && n.isConnected) || typeof n.animate != "function") return;
  const o = n;
  (u = zi.get(o)) == null || u.cancel();
  const x = o.animate([{ transform: "translateX(0)" }, { transform: `translateX(-${i}px)` }, { transform: `translateX(${i}px)` }, { transform: `translateX(-${i}px)` }, { transform: `translateX(${i}px)` }, { transform: "translateX(0)" }], { duration: 300, easing: "ease-in-out" });
  zi.set(o, x);
  const d = () => {
    zi.get(o) === x && zi.delete(o);
  };
  x.onfinish = d, x.oncancel = d;
}
var Bv = p('<span aria-hidden="true"><!></span>');
function Ss(n, i) {
  Pr(i, true);
  const o = () => _t(Wa, "$fx_on", x), [x, d] = Rr();
  let u = Pa(i, "busy", 3, false), y = Pa(i, "mark", 3, null);
  const f = S(() => o() ? y() : null);
  var $ = ca(), m = St($);
  {
    var C = (X) => {
      vr(X, { get size() {
        return i.size;
      } });
    }, A = (X) => {
      var Y = ca(), D = St(Y);
      Ii(D, () => e(f), (F) => {
        var K = Bv(), be = r(K);
        {
          let ue = S(() => e(f) === "ok" ? "check" : "x");
          E(be, { get name() {
            return e(ue);
          }, get size() {
            return i.size;
          } });
        }
        t(K), v(() => {
          Me(K, 1, `fx-mark grid shrink-0 place-items-center ${e(f) === "ok" ? "text-success" : "text-danger"}`, "svelte-29msdb"), Xr(K, `width: ${i.size ?? ""}px; height: ${i.size ?? ""}px;`);
        }), c(F, K);
      }), c(X, Y);
    }, N = (X) => {
      E(X, { get name() {
        return i.icon;
      }, get size() {
        return i.size;
      } });
    };
    h(m, (X) => {
      u() ? X(C) : e(f) ? X(A, 1) : X(N, -1);
    });
  }
  c(n, $), Tr(), d();
}
var Wv = p('<img alt="" width="14" height="14" class="size-[14px] shrink-0 rounded-[3px] object-cover" draggable="false"/>'), Yv = p('<button><span><!></span> <!> <span class="flex-1 truncate"> </span></button>'), Hv = p('<div class="flex h-8 items-center gap-2.5 px-2 text-[12px] text-text-muted"><!> </div>'), Vv = p('<p class="px-2 text-[11.5px] leading-snug text-text-muted"> </p>'), qv = p('<span class="absolute left-0 top-1/2 h-4 w-[2px] -translate-y-1/2 rounded-r-full bg-text-primary"></span>'), Gv = p('<img alt="" width="14" height="14" class="size-[14px] shrink-0 rounded-[3px] object-contain" draggable="false"/>'), Kv = p('<button><!> <!> <span class="flex-1 truncate"> </span></button>'), Xv = p('<button><span><!></span> <span class="flex-1 truncate"> </span></button>'), Jv = p('<span class="size-[6px] rounded-full bg-bg-base"></span>'), Qv = p('<button><span><!></span> <span class="flex-1 truncate"> </span> <!></button>'), Zv = p('<div class="flex flex-col gap-1"><div class="flex h-6 items-center px-2 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-text-muted"> </div> <!></div>'), ex = p('<button class="mt-auto flex h-7 items-center justify-center gap-1.5 rounded text-[12px] text-text-muted hover:text-text-primary transition-colors cursor-pointer"><!> </button>'), tx = p('<button class="grid size-5 place-items-center rounded text-text-muted hover:text-text-primary cursor-pointer"><!></button>'), rx = p('<span class="tabular-nums"><!></span>'), ax = p('<button class="grid size-8 place-items-center rounded text-text-muted hover:text-text-primary cursor-pointer transition-colors"><!></button>'), nx = p('<span class="text-[10px] text-warning"> </span>'), ix = p('<div class="min-w-0"><!></div>'), ox = p('<div class="grid gap-3 p-3.5" style="grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));"></div>'), sx = p('<section class="mb-5 overflow-hidden rounded-xl bg-bg-elevated/40 ring-1 ring-inset ring-line/60"><button type="button"><div class="flex min-w-0 items-center gap-2.5"><span class="grid size-7 shrink-0 place-items-center rounded-lg bg-text-primary/10 text-text-primary ring-1 ring-inset ring-line/60"><!></span> <div class="min-w-0"><div class="flex items-center gap-2"><h2 class="truncate text-[12.5px] font-semibold text-text-primary"> </h2> <span class="rounded px-1.5 py-0.5 text-[10px] font-medium text-text-muted bg-bg-base/60 ring-1 ring-inset ring-line/50 tabular-nums"> </span></div> <p class="truncate text-[10.5px] text-text-muted"> </p></div></div> <div class="flex shrink-0 items-center gap-2"><!> <span class="grid size-6 place-items-center rounded text-text-muted transition-colors"><!></span></div></button> <!></section>'), lx = p('<div><!> <span class="text-[12px]"> </span></div>'), cx = p('<div><div class="grid size-11 place-items-center rounded-[10px] bg-bg-elevated ring-1 ring-inset ring-line"><!></div> <p class="text-[13px] text-text-secondary"> </p> <!></div>'), dx = p('<button class="text-[12px] text-text-muted hover:text-text-primary transition-colors cursor-pointer"> </button>'), ux = p('<button class="text-[12px] text-text-muted hover:text-text-primary transition-colors cursor-pointer"> </button>'), px = p('<div><div class="grid size-11 place-items-center rounded-[10px] bg-bg-elevated ring-1 ring-inset ring-line"><!></div> <p class="text-[13px] text-text-secondary"><!></p> <div class="flex flex-wrap items-center justify-center gap-x-4 gap-y-1"><!> <!></div></div>'), vx = p('<div class="flex items-center gap-2 text-[12px]"><!> </div>'), xx = p('<div class="mt-6 flex h-10 items-center justify-center text-text-muted"><!></div>'), mx = p('<div class="mt-6 py-4 text-center text-[11px] text-text-muted/60"> </div>'), fx = p('<div class="grid gap-3" style="grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));"></div> <!>', 1), _x = p('<p class="mt-1 text-[11.5px] text-text-muted"> </p>'), gx = p('<div class="rounded-lg bg-danger-soft p-3 ring-1 ring-inset ring-danger/20"><p class="text-[12px] leading-relaxed text-danger"> </p> <!> <button class="mt-2 text-[11.5px] font-medium text-text-secondary hover:text-text-primary"> </button></div>'), bx = p('<div class="flex items-start justify-between gap-3"><div class="flex min-w-0 flex-col gap-1.5"><span class="text-[15px] font-semibold tracking-tight text-text-primary"> </span> <span class="text-[12px] leading-relaxed text-text-muted"> </span></div> <!></div> <!> <div class="flex justify-end gap-2"><!> <!></div>', 1), hx = p('<div class="flex h-full w-full min-h-0 bg-bg-base text-text-primary" style="overflow:hidden;contain:paint;"><aside class="flex w-56 shrink-0 flex-col gap-5 overflow-y-auto border-r border-line px-3 py-4"><div class="flex flex-col gap-1"><div class="flex h-6 items-center px-2 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-text-muted"> </div> <!></div> <div class="flex flex-col gap-1"><div class="flex h-6 items-center px-2 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-text-muted"> </div> <!></div> <div class="flex flex-col gap-1"><div class="flex h-6 items-center px-2 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-text-muted"> </div> <!></div> <!> <!></aside> <section class="relative flex min-w-0 flex-1 flex-col"><header class="flex h-11 shrink-0 items-center gap-3 border-b border-line px-4"><div class="flex h-8 flex-1 items-center gap-2 rounded-md bg-bg-elevated px-2.5 ring-1 ring-inset ring-line/60 focus-within:ring-text-primary/25 transition-[box-shadow]"><!> <input class="min-w-0 flex-1 bg-transparent text-[12.5px] text-text-primary placeholder:text-text-muted focus:outline-none"/> <!></div> <div class="hidden shrink-0 items-center gap-2 text-[11px] text-text-muted sm:flex"><!></div> <!></header> <div class="flex-1 min-h-0 overflow-y-auto overflow-x-hidden px-4 pt-4 pb-20"><!> <!></div></section> <!></div>');
function yx(n, i) {
  Pr(i, true);
  const o = () => _t(Mv, "$hub_games", y), x = () => _t(je, "$execute_targets", y), d = () => _t(Hr, "$t", y), u = () => _t(Wa, "$fx_on", y), [y, f] = Rr(), $ = "scripthub.featured_collapsed";
  let m = M(Yr([])), C = M(1), A = M(true), N = M(false), X = M(null), Y = M(null), D = M(null), F = M(Yr([])), K = M(Yr([])), be = M(Yr(typeof window < "u" && localStorage.getItem($) === "true")), ue = M(null), U = M(Yr(Mn[0].id)), Ae = M(""), Ie = M("date"), pe = M("desc"), R = M(1), j = M(Yr(/* @__PURE__ */ new Set())), w = null, z = 0, b = 0, P = null, ae = M(null);
  const se = S(() => ks(e(U))), te = S(() => e(R) < e(C)), je = aa.executeTargets;
  let fe = M(true), ct = M(null);
  const Oe = S(() => o().games), Ye = S(() => !e(fe) || e(Oe).length === 0 ? null : (e(ct) ? e(Oe).find((T) => Xa(T) === e(ct) || `p${T.placeId}` === e(ct)) : void 0) ?? e(Oe).find((T) => T.pids.some((Q) => x().has(Q))) ?? e(Oe)[0]), at = (I) => I.title || I.name || d()("Place {id}", { id: I.placeId }), _e = S(() => e(Ye) ? at(e(Ye)) : ""), O = S(() => e(Ye) ? `${Xa(e(Ye))}:${e(Ye).rootPlaceId}:${e(Ye).title ?? ""}` : ""), ee = (I) => {
    if (e(Ye) && Xa(e(Ye)) === Xa(I)) {
      l(fe, false);
      return;
    }
    l(ct, Xa(I), true), l(fe, true);
  }, re = async (I = false) => {
    const T = ++z;
    let Q = false;
    I ? l(N, true) : l(A, true), l(X, null);
    try {
      const ze = await e(se).fetchScripts({ page: e(R), query: e(Ae) || void 0, sort: e(Ie), dir: e(pe), game: e(Ye) ?? void 0 });
      if (T !== z) return;
      const ot = new Set(I ? e(m).map((mt) => mt._id) : []), ht = ze.scripts.filter((mt) => !ot.has(mt._id) && ot.add(mt._id));
      l(m, I ? [...e(m), ...ht] : ht, true), l(C, Math.max(1, ze.totalPages), true), Q = !ht.some(V) && e(R) < e(C);
    } catch (ze) {
      if (T !== z) return;
      I ? l(R, e(R) - 1) : l(X, bn(ze, "load_scripts").remediation ?? "Check your connection, then try again.", true);
    } finally {
      T === z && (l(A, false), l(N, false));
    }
    T === z && (b = Q ? b + 1 : 0), Q && T === z && b < 5 && queueMicrotask(() => void xe());
  }, Ue = () => {
    l(R, 1), l(m, [], true), l(C, 1), re(false);
  };
  let st = 0, dt = M(null);
  const Pe = S(() => e(F).length > 0 && e(dt) === e(O)), nt = async (I = false) => {
    const T = ++st, Q = e(O);
    Q !== e(dt) && (l(F, [], true), l(K, [], true));
    try {
      const ze = await wv(Mn, I, e(Ye) ?? void 0);
      if (T !== st) return;
      if (Q === e(dt) && e(F).length > 0 && ze.failedProviders.length === Mn.length) {
        l(K, ze.failedProviders, true);
        return;
      }
      l(F, ze.scripts, true), l(K, ze.failedProviders, true), l(dt, Q, true);
    } catch (ze) {
      if (T !== st) return;
      l(F, [], true), l(K, Mn.map((ot) => ot.label), true), l(dt, Q, true), console.error(`[hub] featured failed: ${bn(ze, "load_featured").message}`);
    }
  }, Pt = () => {
    rv("game:"), Ue(), nt(true);
  }, xe = async () => {
    e(A) || e(N) || e(X) || !e(te) || (l(R, e(R) + 1), await re(true));
  }, We = (I) => {
    var Q;
    if (I === e(U)) return;
    l(U, I, true);
    const T = ks(I);
    T.sorts.some((ze) => ze.value === e(Ie)) || l(Ie, ((Q = T.sorts[0]) == null ? void 0 : Q.value) ?? "date", true), l(pe, "desc"), Ue();
  }, vt = () => {
    w && clearTimeout(w), w = setTimeout(Ue, 400);
  }, rt = (I) => {
    e(Ie) === I ? l(pe, e(pe) === "desc" ? "asc" : "desc", true) : (l(Ie, I, true), l(pe, "desc")), Ue();
  }, ce = (I) => {
    const T = new Set(e(j));
    T.has(I) ? T.delete(I) : T.add(I), l(j, T, true), !e(m).some(V) && e(te) && (b = 0, xe());
  }, Ut = () => {
    l(j, /* @__PURE__ */ new Set(), true), l(Ae, ""), Ue();
  }, Rt = async (I) => {
    if (!e(Y)) {
      l(Y, I._id, true), l(ue, null);
      try {
        const T = await gs(I);
        if (!T.trim()) throw new Error("This script didn't return any content.");
        l(D, null), ua.goto("editor"), await ft.create_file_with_content(I.title, T);
      } catch (T) {
        l(ue, bn(T, "open_script"), true), Wt.error("Couldn't open the script", { message: e(ue).remediation ?? e(ue).message });
      } finally {
        l(Y, null);
      }
    }
  }, Ge = async (I, T) => {
    if (!e(Y)) {
      l(Y, I._id, true), l(ue, null);
      try {
        const Q = await gs(I);
        if (!Q.trim()) throw new Error("This script didn't return any content.");
        await aa.execute_in_targets(Q), nl(T), l(D, null);
      } catch (Q) {
        l(ue, bn(Q, "execute_script"), true), Wt.error("Couldn't run the script", { message: e(ue).remediation ?? e(ue).message }), dl(T);
      } finally {
        l(Y, null);
      }
    }
  }, we = [{ key: "verified", label: "Verified only", predicate: (I) => !!I.verified }, { key: "no_key", label: "No key system", predicate: (I) => !I.keySystem }, { key: "not_patched", label: "Not patched", predicate: (I) => !I.patched }];
  function V(I) {
    return we.every((T) => !e(j).has(T.key) || T.predicate(I));
  }
  const yt = S(() => e(m).filter(V)), It = S(() => e(j).size > 0 || !!e(Ae)), er = S(() => e(yt).length), Ht = S(() => e(m).length);
  let $t = null;
  xa(() => {
    const I = o().pending && e(fe) && !e(Ye), T = e(O);
    I || T === $t || ($t = T, Pi(() => {
      Ue(), nt();
    }));
  }), Ba(() => {
    try {
      const T = localStorage.getItem($);
      T !== null && l(be, T === "true");
    } catch {
    }
    const I = hr.subscribe((T) => {
      T && typeof T[$] == "boolean" && l(be, T[$], true);
    });
    return () => {
      P == null || P.disconnect(), I();
    };
  });
  function Ct() {
    l(be, !e(be));
    try {
      localStorage.setItem($, String(e(be)));
    } catch {
    }
    hr.set_value($, e(be));
  }
  xa(() => {
    if (P == null || P.disconnect(), !!e(ae)) return P = new IntersectionObserver((I) => {
      var T;
      (T = I[0]) != null && T.isIntersecting && xe();
    }, { rootMargin: "400px 0px" }), P.observe(e(ae)), () => P == null ? void 0 : P.disconnect();
  });
  var bt = hx(), Tt = r(bt), Vt = r(Tt), ge = r(Vt), H = r(ge, true);
  t(ge);
  var ke = a(ge, 2);
  {
    var _ = (I) => {
      var T = ca(), Q = St(T);
      Jt(Q, 17, () => e(Oe), (ze) => Xa(ze), (ze, ot) => {
        const ht = S(() => !!e(Ye) && Xa(e(Ye)) === Xa(e(ot)));
        var mt = Yv(), wt = r(mt), Dt = r(wt);
        {
          var Nt = (G) => {
            E(G, { name: "check", size: 10 });
          };
          h(Dt, (G) => {
            e(ht) && G(Nt);
          });
        }
        t(wt);
        var Gt = a(wt, 2);
        {
          var nr = (G) => {
            var Ee = Wv();
            v(() => Z(Ee, "src", e(ot).icon)), c(G, Ee);
          }, W = (G) => {
            E(G, { name: "users", size: 14, class: "shrink-0" });
          };
          h(Gt, (G) => {
            e(ot).icon ? G(nr) : G(W, -1);
          });
        }
        var he = a(Gt, 2), ie = r(he, true);
        t(he), t(mt), v((G, Ee) => {
          Z(mt, "title", G), Z(mt, "aria-pressed", e(ht)), Me(mt, 1, `group flex h-8 items-center gap-2.5 rounded px-2 text-[13px] text-left transition-colors cursor-pointer
                            ${e(ht) ? "text-text-primary" : "text-text-muted hover:text-text-primary"}`), Me(wt, 1, `grid size-[14px] shrink-0 place-items-center rounded-[3px] transition-[background-color,box-shadow]
                                ${e(ht) ? "bg-text-primary text-bg-base" : "ring-1 ring-inset ring-line"}`), s(ie, Ee);
        }, [() => e(ot).name ?? at(e(ot)), () => at(e(ot))]), g("click", mt, () => ee(e(ot))), c(ze, mt);
      }), c(I, T);
    }, L = (I) => {
      var T = Hv(), Q = r(T);
      vr(Q, { size: 12 });
      var ze = a(Q);
      t(T), v((ot) => s(ze, ` ${ot ?? ""}`), [() => d()("Finding your game\u2026")]), c(I, T);
    }, Ve = (I) => {
      var T = Vv(), Q = r(T, true);
      t(T), v((ze) => s(Q, ze), [() => d()("Join a game in Roblox to see scripts made for it.")]), c(I, T);
    };
    h(ke, (I) => {
      e(Oe).length > 0 ? I(_) : o().pending ? I(L, 1) : I(Ve, -1);
    });
  }
  t(Vt);
  var He = a(Vt, 2), At = r(He), gt = r(At, true);
  t(At);
  var Fe = a(At, 2);
  Jt(Fe, 17, () => Mn, (I) => I.id, (I, T) => {
    var Q = Kv(), ze = r(Q);
    {
      var ot = (Gt) => {
        var nr = qv();
        c(Gt, nr);
      };
      h(ze, (Gt) => {
        e(U) === e(T).id && !u() && Gt(ot);
      });
    }
    var ht = a(ze, 2);
    {
      var mt = (Gt) => {
        var nr = Gv();
        v(() => Z(nr, "src", e(T).logo)), c(Gt, nr);
      }, wt = (Gt) => {
        E(Gt, { name: "cloud", size: 14, class: "shrink-0" });
      };
      h(ht, (Gt) => {
        e(T).logo ? Gt(mt) : Gt(wt, -1);
      });
    }
    var Dt = a(ht, 2), Nt = r(Dt, true);
    t(Dt), t(Q), v(() => {
      Z(Q, "data-glide-active", e(U) === e(T).id || void 0), Me(Q, 1, `group relative flex h-8 items-center gap-2.5 rounded px-2 text-[13px] text-left transition-colors cursor-pointer
                        ${e(U) === e(T).id ? "text-text-primary" : "text-text-muted hover:text-text-primary"}`), s(Nt, e(T).label);
    }), g("click", Q, () => We(e(T).id)), c(I, Q);
  }), t(He), yr(He, (I, T) => ya == null ? void 0 : ya(I, T), () => ({ kind: "bar", bar: 16, key: e(U), find: (I) => I.querySelector("[data-glide-active]") }));
  var ve = a(He, 2), xt = r(ve), Ot = r(xt, true);
  t(xt);
  var Mr = a(xt, 2);
  Jt(Mr, 17, () => we, (I) => I.key, (I, T) => {
    const Q = S(() => e(j).has(e(T).key));
    var ze = Xv(), ot = r(ze), ht = r(ot);
    {
      var mt = (Nt) => {
        E(Nt, { name: "check", size: 10 });
      };
      h(ht, (Nt) => {
        e(Q) && Nt(mt);
      });
    }
    t(ot);
    var wt = a(ot, 2), Dt = r(wt, true);
    t(wt), t(ze), v((Nt) => {
      Me(ze, 1, `group flex h-8 items-center gap-2.5 rounded px-2 text-[13px] text-left transition-colors cursor-pointer
                        ${e(Q) ? "text-text-primary" : "text-text-muted hover:text-text-primary"}`), Me(ot, 1, `grid size-[14px] shrink-0 place-items-center rounded-[3px] transition-[background-color,box-shadow]
                            ${e(Q) ? "bg-text-primary text-bg-base" : "ring-1 ring-inset ring-line"}`), s(Dt, Nt);
    }, [() => d()(e(T).label)]), g("click", ze, () => ce(e(T).key)), c(I, ze);
  }), t(ve);
  var Qt = a(ve, 2);
  {
    var Sr = (I) => {
      var T = Zv(), Q = r(T), ze = r(Q, true);
      t(Q);
      var ot = a(Q, 2);
      Jt(ot, 17, () => e(se).sorts, (ht) => ht.value, (ht, mt) => {
        const wt = S(() => e(Ie) === e(mt).value);
        var Dt = Qv(), Nt = r(Dt), Gt = r(Nt);
        {
          var nr = (Ee) => {
            var ye = Jv();
            c(Ee, ye);
          };
          h(Gt, (Ee) => {
            e(wt) && Ee(nr);
          });
        }
        t(Nt);
        var W = a(Nt, 2), he = r(W, true);
        t(W);
        var ie = a(W, 2);
        {
          var G = (Ee) => {
            {
              let ye = S(() => e(pe) === "desc" ? "arrow-down" : "arrow-up");
              E(Ee, { get name() {
                return e(ye);
              }, size: 12, class: "text-text-muted" });
            }
          };
          h(ie, (Ee) => {
            e(wt) && Ee(G);
          });
        }
        t(Dt), v((Ee) => {
          Me(Dt, 1, `group flex h-8 items-center gap-2.5 rounded px-2 text-[13px] text-left transition-colors cursor-pointer
                            ${e(wt) ? "text-text-primary" : "text-text-muted hover:text-text-primary"}`), Me(Nt, 1, `grid size-[14px] shrink-0 place-items-center rounded-full transition-[background-color,box-shadow]
                                ${e(wt) ? "bg-text-primary" : "ring-1 ring-inset ring-line"}`), s(he, Ee);
        }, [() => d()(e(mt).label)]), g("click", Dt, () => rt(e(mt).value)), c(ht, Dt);
      }), t(T), v((ht) => s(ze, ht), [() => d()("Sort by")]), c(I, T);
    };
    h(Qt, (I) => {
      e(se).sorts.length && I(Sr);
    });
  }
  var ar = a(Qt, 2);
  {
    var Te = (I) => {
      var T = ex(), Q = r(T);
      E(Q, { name: "refresh", size: 11 });
      var ze = a(Q);
      t(T), v((ot) => s(ze, ` ${ot ?? ""}`), [() => d()("Reset all")]), g("click", T, Ut), c(I, T);
    };
    h(ar, (I) => {
      e(It) && I(Te);
    });
  }
  t(Tt);
  var le = a(Tt, 2), q = r(le), ne = r(q), et = r(ne);
  E(et, { name: "search", size: 13, class: "shrink-0 text-text-muted" });
  var Ke = a(et, 2);
  la(Ke);
  var qt = a(Ke, 2);
  {
    var ut = (I) => {
      var T = tx(), Q = r(T);
      E(Q, { name: "x", size: 12 }), t(T), v((ze) => Z(T, "aria-label", ze), [() => d()("Clear search")]), g("click", T, () => {
        l(Ae, ""), vt();
      }), c(I, T);
    };
    h(qt, (I) => {
      e(Ae) && I(ut);
    });
  }
  t(ne);
  var zt = a(ne, 2), Kt = r(zt);
  {
    var $e = (I) => {
      var T = rx(), Q = r(T);
      {
        var ze = (ht) => {
          var mt = na();
          v((wt) => s(mt, wt), [() => d()("{shown} of {total}", { shown: e(er), total: e(Ht) })]), c(ht, mt);
        }, ot = (ht) => {
          var mt = na();
          v((wt) => s(mt, wt), [() => d()("{count} results", { count: e(Ht) })]), c(ht, mt);
        };
        h(Q, (ht) => {
          e(It) && e(er) !== e(Ht) ? ht(ze) : ht(ot, -1);
        });
      }
      t(T), c(I, T);
    };
    h(Kt, (I) => {
      !e(A) && !e(X) && I($e);
    });
  }
  t(zt);
  var me = a(zt, 2);
  Er(me, { label: "Refresh", children: (I, T) => {
    var Q = ax(), ze = r(Q);
    E(ze, { name: "refresh", size: 13 }), t(Q), v((ot) => Z(Q, "aria-label", ot), [() => d()("Refresh")]), g("click", Q, Pt), c(I, Q);
  }, $$slots: { default: true } }), t(q);
  var it = a(q, 2), Le = r(it);
  {
    var De = (I) => {
      var T = sx(), Q = r(T), ze = r(Q), ot = r(ze), ht = r(ot);
      E(ht, { name: "sparkles", size: 13 }), t(ot);
      var mt = a(ot, 2), wt = r(mt), Dt = r(wt), Nt = r(Dt, true);
      t(Dt);
      var Gt = a(Dt, 2), nr = r(Gt, true);
      t(Gt), t(wt);
      var W = a(wt, 2), he = r(W, true);
      t(W), t(mt), t(ze);
      var ie = a(ze, 2), G = r(ie);
      {
        var Ee = (Qe) => {
          var de = nx(), Se = r(de, true);
          t(de), v((Be) => s(Se, Be), [() => d()("Some sources couldn't load")]), c(Qe, de);
        };
        h(G, (Qe) => {
          e(K).length > 0 && Qe(Ee);
        });
      }
      var ye = a(G, 2), oe = r(ye);
      {
        let Qe = S(() => e(be) ? "" : "rotate-90");
        E(oe, { name: "chevron-right", size: 12, get class() {
          return `transition-transform duration-200 ${e(Qe) ?? ""}`;
        } });
      }
      t(ye), t(ie), t(Q);
      var Je = a(Q, 2);
      {
        var Ce = (Qe) => {
          var de = ox();
          Jt(de, 21, () => e(F), (Se) => Se._id, (Se, Be) => {
            var lt = ix(), pt = r(lt);
            {
              let Lt = S(() => e(Y) === e(Be)._id);
              $s(pt, { get script() {
                return e(Be);
              }, get loading() {
                return e(Lt);
              }, onclick: () => l(D, e(Be), true), onrun: (kt) => Ge(e(Be), kt), onopen: () => Rt(e(Be)) });
            }
            t(lt), c(Se, lt);
          }), t(de), yr(de, (Se, Be) => Ma == null ? void 0 : Ma(Se, Be), () => ({ items: ".card-thumb", fill: false, radius: 180 })), c(Qe, de);
        };
        h(Je, (Qe) => {
          e(be) || Qe(Ce);
        });
      }
      t(T), v((Qe, de) => {
        Z(Q, "aria-expanded", !e(be)), Me(Q, 1, `flex w-full items-center justify-between gap-4 px-3.5 py-2.5 text-left transition-colors cursor-pointer select-none hover:bg-bg-elevated/60 ${e(be) ? "" : "border-b border-line/50"}`), s(Nt, Qe), s(nr, e(F).length), s(he, de);
      }, [() => e(Ye) ? d()("Top scripts for {game}", { game: e(_e) }) : d()("Featured scripts"), () => e(Ye) ? d()("The best picks from every source") : d()("Popular scripts from trusted sources")]), g("click", Q, Ct), c(I, T);
    };
    h(Le, (I) => {
      e(Pe) && I(De);
    });
  }
  var qe = a(Le, 2);
  {
    var tt = (I) => {
      var T = lx(), Q = r(T);
      vr(Q, { size: 18 });
      var ze = a(Q, 2), ot = r(ze, true);
      t(ze), t(T), v((ht) => {
        Me(T, 1, `flex flex-col items-center justify-center gap-3 text-text-muted ${e(Pe) ? "py-16" : "h-full"}`), s(ot, ht);
      }, [() => d()("Loading {name}\u2026", { name: e(se).label })]), c(I, T);
    }, Et = (I) => {
      var T = cx(), Q = r(T), ze = r(Q);
      E(ze, { name: "alert-circle", size: 20, class: "text-danger" }), t(Q);
      var ot = a(Q, 2), ht = r(ot, true);
      t(ot);
      var mt = a(ot, 2);
      qi(mt, { onclick: Ue, children: (wt, Dt) => {
        ga();
        var Nt = na();
        v((Gt) => s(Nt, Gt), [() => d()("Try again")]), c(wt, Nt);
      }, $$slots: { default: true } }), t(T), v((wt) => {
        Me(T, 1, `flex flex-col items-center justify-center gap-3 px-6 text-center text-text-muted ${e(Pe) ? "py-16" : "h-full"}`), s(ht, wt);
      }, [() => d()(e(X))]), c(I, T);
    }, Xe = (I) => {
      var T = px(), Q = r(T), ze = r(Q);
      E(ze, { name: "inbox", size: 20 }), t(Q);
      var ot = a(Q, 2), ht = r(ot);
      {
        var mt = (G) => {
          var Ee = na();
          v((ye) => s(Ee, ye), [() => d()("No {game} scripts match your search", { game: e(_e) })]), c(G, Ee);
        }, wt = (G) => {
          var Ee = na();
          v((ye) => s(Ee, ye), [() => d()("Nothing matches these filters")]), c(G, Ee);
        }, Dt = (G) => {
          var Ee = na();
          v((ye) => s(Ee, ye), [() => d()("No {name} scripts for {game} yet", { name: e(se).label, game: e(_e) })]), c(G, Ee);
        }, Nt = (G) => {
          var Ee = na();
          v((ye) => s(Ee, ye), [() => d()("No scripts found")]), c(G, Ee);
        };
        h(ht, (G) => {
          e(Ye) && e(Ae) && e(Ht) === 0 ? G(mt) : e(It) ? G(wt, 1) : e(Ye) ? G(Dt, 2) : G(Nt, -1);
        });
      }
      t(ot);
      var Gt = a(ot, 2), nr = r(Gt);
      {
        var W = (G) => {
          var Ee = dx(), ye = r(Ee, true);
          t(Ee), v((oe) => s(ye, oe), [() => d()("Reset filters")]), g("click", Ee, Ut), c(G, Ee);
        };
        h(nr, (G) => {
          e(It) && G(W);
        });
      }
      var he = a(nr, 2);
      {
        var ie = (G) => {
          var Ee = ux(), ye = r(Ee, true);
          t(Ee), v((oe) => s(ye, oe), [() => d()("Show scripts for every game")]), g("click", Ee, () => l(fe, false)), c(G, Ee);
        };
        h(he, (G) => {
          e(Ye) && G(ie);
        });
      }
      t(Gt), t(T), v(() => Me(T, 1, `flex flex-col items-center justify-center gap-3 px-6 text-center text-text-muted ${e(Pe) ? "py-16" : "h-full"}`)), c(I, T);
    }, B = (I) => {
      var T = fx(), Q = St(T);
      Jt(Q, 21, () => e(yt), (mt) => mt._id, (mt, wt) => {
        {
          let Dt = S(() => e(Y) === e(wt)._id);
          $s(mt, { get script() {
            return e(wt);
          }, get loading() {
            return e(Dt);
          }, onclick: () => l(D, e(wt), true), onrun: (Nt) => Ge(e(wt), Nt), onopen: () => Rt(e(wt)) });
        }
      }), t(Q), yr(Q, (mt, wt) => Ma == null ? void 0 : Ma(mt, wt), () => ({ items: ".card-thumb", fill: false, radius: 180 }));
      var ze = a(Q, 2);
      {
        var ot = (mt) => {
          var wt = xx(), Dt = r(wt);
          {
            var Nt = (Gt) => {
              var nr = vx(), W = r(nr);
              vr(W, { size: 13 });
              var he = a(W);
              t(nr), v((ie) => s(he, ` ${ie ?? ""}`), [() => d()("Loading more\u2026")]), c(Gt, nr);
            };
            h(Dt, (Gt) => {
              e(N) && Gt(Nt);
            });
          }
          t(wt), Na(wt, (Gt) => l(ae, Gt), () => e(ae)), c(mt, wt);
        }, ht = (mt) => {
          var wt = mx(), Dt = r(wt, true);
          t(wt), v((Nt) => s(Dt, Nt), [() => d()("End of results")]), c(mt, wt);
        };
        h(ze, (mt) => {
          e(te) ? mt(ot) : e(m).length > 0 && mt(ht, 1);
        });
      }
      wa(1, Q, () => nn, () => ({ y: 8 })), c(I, T);
    };
    h(qe, (I) => {
      e(A) ? I(tt) : e(X) ? I(Et, 1) : e(yt).length === 0 ? I(Xe, 2) : I(B, -1);
    });
  }
  t(it), t(le);
  var Re = a(le, 2);
  {
    let I = S(() => !!e(D));
    yn(Re, { get open() {
      return e(I);
    }, onclose: () => l(D, null), class: "w-full max-w-96 p-5 flex flex-col gap-4", children: (T, Q) => {
      var ze = bx(), ot = St(ze), ht = r(ot), mt = r(ht), wt = r(mt, true);
      t(mt);
      var Dt = a(mt, 2), Nt = r(Dt, true);
      t(Dt), t(ht);
      var Gt = a(ht, 2);
      {
        let Ee = S(() => d()("Close"));
        pc(Gt, { name: "x", onclick: () => l(D, null), get title() {
          return e(Ee);
        } });
      }
      t(ot);
      var nr = a(ot, 2);
      {
        var W = (Ee) => {
          var ye = gx(), oe = r(ye), Je = r(oe, true);
          t(oe);
          var Ce = a(oe, 2);
          {
            var Qe = (Be) => {
              var lt = _x(), pt = r(lt, true);
              t(lt), v((Lt) => s(pt, Lt), [() => d()(e(ue).remediation)]), c(Be, lt);
            };
            h(Ce, (Be) => {
              e(ue).remediation && Be(Qe);
            });
          }
          var de = a(Ce, 2), Se = r(de, true);
          t(de), t(ye), v((Be, lt) => {
            s(Je, Be), s(Se, lt);
          }, [() => d()(e(ue).message), () => d()("Copy report")]), g("click", de, async () => {
            await Ds(Us({ createdAt: (/* @__PURE__ */ new Date()).toISOString(), appVersion: "unknown", platform: navigator.platform, error: e(ue) })), Wt.success("Report copied");
          }), c(Ee, ye);
        };
        h(nr, (Ee) => {
          e(ue) && Ee(W);
        });
      }
      var he = a(nr, 2), ie = r(he);
      qi(ie, { onclick: () => Rt(e(D)), children: (Ee, ye) => {
        ga();
        var oe = na();
        v((Je) => s(oe, Je), [() => d()("Open in editor")]), c(Ee, oe);
      }, $$slots: { default: true } });
      var G = a(ie, 2);
      qi(G, { variant: "primary", onclick: (Ee) => Ge(e(D), Ee.currentTarget), children: (Ee, ye) => {
        ga();
        var oe = na();
        v((Je) => s(oe, Je), [() => d()("Execute now")]), c(Ee, oe);
      }, $$slots: { default: true } }), t(he), v((Ee, ye) => {
        s(wt, Ee), s(Nt, ye);
      }, [() => d()("Run or Edit"), () => {
        var Ee;
        return (Ee = e(D)) != null && Ee.featured ? d()("This script ranked highly across Madium's sources. Open it first if you want to review it.") : d()("This script comes from a community source. Open it in the editor if you want to review it before running it.");
      }]), c(T, ze);
    }, $$slots: { default: true } });
  }
  t(bt), v((I, T, Q, ze) => {
    s(H, I), s(gt, T), s(Ot, Q), Z(Ke, "placeholder", ze);
  }, [() => d()("Your game"), () => d()("Sources"), () => d()("Filters"), () => e(Ye) ? d()("Search {game} scripts\u2026", { game: e(_e) }) : d()("Search {name}\u2026", { name: e(se).label })]), g("input", Ke, vt), ma(Ke, () => e(Ae), (I) => l(Ae, I)), c(n, bt), Tr(), f();
}
Jr(["click", "input"]);
var wx = p('<div class="flex flex-col gap-4"><div class="flex items-start gap-3"><div class="grid size-9 shrink-0 place-items-center rounded-md bg-bg-active text-text-primary ring-1 ring-inset ring-line"><!></div> <div class="flex flex-col gap-1 min-w-0"><span class="text-[14px] font-semibold tracking-tight text-text-primary"> </span> <span class="text-[13px] leading-relaxed text-text-muted"> <span class="font-semibold text-text-secondary"> </span>?</span></div></div> <div class="flex justify-end gap-2"><button class="h-8 rounded-md px-3 text-[13px] text-text-muted hover:text-text-primary transition-colors cursor-pointer"> </button> <button class="h-8 rounded-md bg-text-primary px-3.5 text-[13px] font-medium text-bg-base hover:brightness-95 transition-[filter] cursor-pointer"> </button></div></div>');
function kx(n, i) {
  Pr(i, false);
  const o = () => _t(y, "$prompt", d), x = () => _t(Hr, "$t", d), [d, u] = Rr(), y = mi.prompt;
  _o();
  {
    let f = Hn(() => !!o());
    yn(n, { get open() {
      return e(f);
    }, onclose: () => mi.dismiss(), class: "w-[360px] max-w-[88%] p-5", children: ($, m) => {
      var C = wx(), A = r(C), N = r(A), X = r(N);
      E(X, { name: "play", size: 16 }), t(N);
      var Y = a(N, 2), D = r(Y), F = r(D, true);
      t(D);
      var K = a(D, 2), be = r(K), ue = a(be), U = r(ue, true);
      t(ue), ga(), t(K), t(Y), t(A);
      var Ae = a(A, 2), Ie = r(Ae), pe = r(Ie, true);
      t(Ie);
      var R = a(Ie, 2), j = r(R, true);
      t(R), t(Ae), t(C), v((w, z, b, P) => {
        var ae;
        s(F, w), s(be, `${z ?? ""} `), s(U, (ae = o()) == null ? void 0 : ae.name), s(pe, b), s(j, P);
      }, [() => x()("Roblox is open"), () => x()("Execute your primary script"), () => x()("No"), () => x()("Execute")]), g("click", Ie, () => mi.dismiss()), g("click", R, () => mi.run_primary()), c($, C);
    }, $$slots: { default: true } });
  }
  Tr(), u();
}
Jr(["click"]);
const ti = (n, i = Ja, o = Ja, x) => {
  let d = Hn(() => Es(x == null ? void 0 : x(), ""));
  var u = ca(), y = St(u);
  {
    var f = (m) => {
      var C = $x();
      v(() => {
        Xr(C, `width:${o() ?? ""}px;height:${o() ?? ""}px`), Me(C, 1, `mono-icon shrink-0 rounded object-contain ${e(d) ?? ""}`);
      }), c(m, C);
    }, $ = (m) => {
      var C = zx();
      v(() => {
        Z(C, "src", `/launchers/${i() ?? ""}.png`), Xr(C, `width:${o() ?? ""}px;height:${o() ?? ""}px`), Me(C, 1, `shrink-0 rounded object-contain ${e(d) ?? ""}`);
      }), c(m, C);
    };
    h(y, (m) => {
      i() === "roblox" ? m(f) : m($, -1);
    });
  }
  c(n, u);
};
var $x = p('<img src="/launchers/roblox.png" alt=""/>'), zx = p('<img alt=""/>'), Sx = p('<span class="absolute left-0 top-1/2 h-4 w-[2px] -translate-y-1/2 rounded-r-full bg-text-primary"></span>'), Cx = p('<span class="absolute left-0 top-1/2 h-4 w-[2px] -translate-y-1/2 rounded-r-full bg-text-primary"></span>'), Ax = p('<button><!> <!> <span class="flex-1 truncate"> </span> <span class="text-[11px] tabular-nums text-text-muted"> </span></button>'), Ex = p('<span class="absolute left-0 top-1/2 h-4 w-[2px] -translate-y-1/2 rounded-r-full bg-text-primary"></span>'), Mx = p('<button><!> <span class="flex-1 truncate"> </span> <span class="text-[11px] tabular-nums text-text-muted"> </span></button>'), Px = p('<div class="mt-5 flex flex-col gap-1"><div class="flex h-6 items-center px-2 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-text-muted"> </div> <button><!> <!> <span class="flex-1 truncate"> </span> <span class="text-[11px] tabular-nums text-text-muted"> </span></button> <!></div> <div class="mt-5 flex flex-col gap-1"><div class="flex h-6 items-center px-2 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-text-muted"> </div> <!></div> <div class="mt-5 flex flex-col gap-1"><div class="flex h-6 items-center px-2 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-text-muted"> </div> <button><span><!></span> <span class="flex-1 truncate"> </span></button> <button><span><!></span> <span class="flex-1 truncate"> </span></button></div>', 1), Tx = p('<span class="absolute left-0 top-1/2 h-4 w-[2px] -translate-y-1/2 rounded-r-full bg-text-primary"></span>'), Lx = p('<button><!> <span class="flex-1 truncate"> </span> <span class="text-[11px] tabular-nums text-text-muted"> </span></button>'), Rx = p('<div class="mt-5 flex flex-col gap-1"><div class="flex h-6 items-center px-2 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-text-muted"> </div> <!></div>'), Ix = p('<button class="flex h-8 items-center gap-2.5 rounded px-2 text-[13px] text-left text-text-muted hover:text-text-primary cursor-pointer transition-colors"><!> <span> </span></button>'), Nx = p('<button class="grid size-5 place-items-center rounded text-text-muted hover:text-text-primary cursor-pointer"><!></button>'), jx = p("<button><!> </button>"), Fx = p('<div class="flex gap-0.5"></div>'), Ox = p('<button class="flex h-9 shrink-0 items-center gap-1.5 rounded-md px-3.5 text-[13px] font-medium text-text-muted hover:text-text-primary cursor-pointer transition-colors"><!> </button>'), Dx = p('<button class="flex h-9 shrink-0 items-center gap-1.5 rounded-md bg-text-primary px-4 text-[13px] font-medium text-bg-base hover:brightness-95 cursor-pointer transition-[filter] disabled:pointer-events-none disabled:opacity-40"><!> </button>'), Ux = p("<button> </button>"), Bx = p('<span class="text-text-muted/40">\xB7</span> <button> </button>', 1), Wx = p('<span class="text-text-muted/40">\xB7</span> <button> </button>', 1), Yx = p('<div class="flex items-center gap-1 text-[11.5px] text-text-muted"><span class="mr-1"> </span> <!> <!> <!></div>'), Hx = p("<!> ", 1), Vx = p('<span class="tabular-nums"> </span>'), qx = p('<span class="truncate opacity-60"> </span>'), Gx = p('<div class="flex flex-col gap-1.5"><div class="h-1 w-full overflow-hidden rounded-full bg-bg-active"><div class="h-full rounded-full bg-text-primary transition-[width] duration-150"></div></div> <div class="flex items-center justify-between gap-2 text-[11px] text-text-muted"><span class="flex min-w-0 items-center gap-1.5"><!> <!></span> <span class="shrink-0 tabular-nums"> </span></div></div>'), Kx = p('<div class="flex items-center gap-2 text-[12px] text-danger"><!> </div>'), Xx = p('<div class="flex flex-col items-center gap-3 rounded-[10px] bg-bg-elevated py-14 text-center ring-1 ring-inset ring-line/60"><!> <p class="text-[13px] text-text-secondary"> </p> <p class="text-[11.5px] text-text-muted"> </p></div>'), Jx = p('<div class="flex flex-col items-center gap-2 rounded-[10px] bg-bg-elevated py-10 text-center ring-1 ring-inset ring-line/60"><p class="text-[12.5px] text-text-muted"> </p> <button class="text-[12px] text-text-muted hover:text-text-primary transition-colors cursor-pointer"> </button></div>'), Qx = p('<div class="mb-1.5 flex items-center gap-1.5 px-1"><!> <span class="text-[10.5px] font-semibold uppercase tracking-[0.06em] text-text-muted"> </span> <span class="text-[10.5px] text-text-muted/60 tabular-nums"> </span></div>'), Zx = p('<span class="flex shrink-0 items-center gap-1 rounded bg-success-soft px-1.5 py-px text-[10px] font-medium text-success ring-1 ring-inset ring-success/25"><!> </span>'), em = p('<span class="flex shrink-0 items-center gap-1 rounded bg-bg-active px-1.5 py-px text-[10px] font-medium text-text-secondary ring-1 ring-inset ring-line"><span class="size-1 rounded-full bg-success"></span> </span>'), tm = p('<span class="shrink-0 rounded bg-bg-active px-1.5 py-px text-[10px] font-medium text-text-secondary ring-1 ring-inset ring-line"> </span>'), rm = p('<span class="flex min-w-0 items-center gap-1 rounded bg-warning-soft px-1.5 py-px text-[10px] font-medium text-warning ring-1 ring-inset ring-warning/25"><!> <span class="truncate"> </span></span>'), am = p("<!> ", 1), nm = p("<!> ", 1), im = p('<button class="flex h-8 items-center gap-1.5 rounded-md bg-text-primary px-3 text-[12px] font-medium text-bg-base hover:brightness-95 cursor-pointer transition-[filter] disabled:pointer-events-none disabled:opacity-40"><!></button>'), om = p('<span class="flex h-8 items-center gap-1.5 rounded-md bg-bg-base px-2.5 text-[12px] font-medium text-text-muted ring-1 ring-inset ring-line"><!> </span>'), sm = p('<button class="flex h-8 items-center gap-1.5 rounded-md bg-text-primary px-3 text-[12px] font-medium text-bg-base hover:brightness-95 cursor-pointer transition-[filter] disabled:pointer-events-none disabled:opacity-40"><!> </button>'), lm = p('<span class="flex h-8 items-center gap-1.5 rounded-md bg-bg-base px-2.5 text-[12px] font-medium text-text-muted ring-1 ring-inset ring-line"><!> </span>'), cm = p("<button><!> </button>"), dm = p('<button class="grid size-8 shrink-0 place-items-center rounded-md text-text-muted opacity-0 hover:text-text-primary cursor-pointer transition-[opacity,color] group-hover:opacity-100"><!></button>'), um = p('<button class="grid size-8 shrink-0 place-items-center rounded-md text-text-muted opacity-0 hover:text-danger cursor-pointer transition-[opacity,color] group-hover:opacity-100"><!></button>'), pm = p('<li><div class="grid size-9 shrink-0 place-items-center rounded-md bg-bg-base ring-1 ring-inset ring-line"><!></div> <div class="min-w-0 flex-1"><div class="flex flex-wrap items-center gap-x-2 gap-y-1"><span class="truncate text-[13px] font-semibold text-text-primary"> </span> <!> <!> <!></div> <button class="block max-w-full truncate text-left font-mono text-[11px] text-text-muted hover:text-text-secondary cursor-pointer transition-colors"> <!></button></div> <div class="flex shrink-0 items-center gap-1.5"><!> <!> <!> <!></div></li>'), vm = p('<div><!> <ul class="flex flex-col gap-1.5"></ul></div>'), xm = p('<div class="flex flex-col gap-4"></div>'), mm = p('<header class="flex h-11 shrink-0 items-center gap-3 border-b border-line px-4"><div class="flex h-8 flex-1 items-center gap-2 rounded-md bg-bg-elevated px-2.5 ring-1 ring-inset ring-line/60 focus-within:ring-text-primary/25 transition-[box-shadow]"><!> <input class="min-w-0 flex-1 bg-transparent text-[12.5px] text-text-primary placeholder:text-text-muted focus:outline-none"/> <!></div> <div class="hidden shrink-0 items-center gap-2 text-[11px] text-text-muted sm:flex"><span class="tabular-nums"><!></span></div></header> <div class="flex-1 min-h-0 overflow-y-auto"><div class="mx-auto flex max-w-3xl flex-col gap-8 px-8 pt-8 pb-16"><section class="flex flex-col gap-3"><div class="flex items-baseline justify-between gap-3"><h2 class="text-[13px] font-semibold text-text-primary"> </h2> <!></div> <div class="flex items-center gap-2"><input placeholder="version-\u2026" class="h-9 min-w-0 flex-1 rounded-md bg-bg-elevated px-3 font-mono text-[13px] text-text-primary placeholder:text-text-muted ring-1 ring-inset ring-line/60 focus:outline-none focus:ring-2 focus:ring-input-focus disabled:opacity-50 transition-[box-shadow]"/> <!></div> <!> <!> <!></section> <section><div class="mb-3 flex items-center gap-2"><!> <h2 class="text-[11px] font-semibold uppercase tracking-[0.08em] text-text-muted"> </h2></div> <!></section></div></div>', 1), fm = p('<button class="text-[12px] text-text-muted hover:text-text-primary transition-colors cursor-pointer"> </button>'), _m = p('<div class="flex flex-col items-center gap-3 py-14 text-center"><!> <p class="text-[13px] text-text-secondary"> </p> <!></div>'), gm = p(' <span class="font-mono"> </span>', 1), bm = p('<button class="grid size-8 place-items-center rounded-md text-text-muted hover:text-text-primary cursor-pointer transition-colors"><!></button>'), hm = p('<button class="grid size-8 place-items-center rounded-md text-text-muted hover:text-danger cursor-pointer transition-colors"><!></button>'), ym = p('<span class="ml-2 text-[11.5px] text-text-muted"> </span>'), wm = p('<button class="ml-1 flex h-8 items-center gap-1.5 rounded-md bg-text-primary px-3 text-[12px] font-medium text-bg-base hover:brightness-95 cursor-pointer transition-[filter] disabled:opacity-50 disabled:pointer-events-none"><!> </button>'), km = p('<li><!> <div class="min-w-0 flex-1"><div class="truncate text-[13.5px] font-semibold text-text-primary"> </div> <div class="mt-0.5 truncate text-[11.5px] text-text-muted"><!></div></div> <div class="flex shrink-0 items-center gap-1"><!> <!></div></li>'), $m = p('<ul class="flex flex-col"></ul>'), zm = p('<header class="flex h-11 shrink-0 items-center gap-3 border-b border-line px-4"><span class="text-[13px] font-semibold text-text-primary"> </span> <span class="text-[12px] text-text-muted">\xB7</span> <span class="text-[12px] text-text-muted"> </span> <div class="flex-1"></div></header> <div class="flex-1 min-h-0 overflow-y-auto"><div class="mx-auto flex max-w-3xl flex-col gap-6 px-8 pt-8 pb-16"><p class="text-[12.5px] leading-relaxed text-text-muted"> </p> <!></div></div>', 1), Sm = p('<div class="flex flex-col gap-4"><div class="flex flex-col gap-1.5"><span class="text-[14px] font-semibold tracking-tight text-text-primary"> </span> <span class="text-[12.5px] leading-relaxed text-text-muted"> <span class="font-semibold text-text-secondary"> </span></span></div> <div class="flex justify-end gap-2"><button class="h-8 rounded-md px-3 text-[13px] text-text-muted hover:text-text-primary transition-colors cursor-pointer"> </button> <button class="h-8 rounded-md bg-danger px-3.5 text-[13px] font-medium text-white hover:brightness-110 transition-[filter] cursor-pointer"> </button></div></div>'), Cm = p('<div class="flex h-full w-full min-h-0 bg-bg-base text-text-primary" style="overflow:hidden;contain:paint;"><aside class="flex w-56 shrink-0 flex-col overflow-y-auto border-r border-line px-3 py-4"><div class="flex gap-0.5 rounded-[8px] bg-bg-elevated p-0.5 ring-1 ring-inset ring-line/60"><button><!> </button> <button><!> </button></div> <!> <div class="flex-1"></div> <div class="flex flex-col gap-1"><div class="flex h-6 items-center px-2 text-[10.5px] font-semibold uppercase tracking-[0.1em] text-text-muted"> </div> <!> <button class="flex h-8 items-center gap-2.5 rounded px-2 text-[13px] text-left text-text-muted hover:text-text-primary cursor-pointer transition-colors"><!> <span> </span></button> <button class="flex h-8 items-center gap-2.5 rounded px-2 text-[13px] text-left text-text-muted hover:text-danger cursor-pointer transition-colors"><!> <span> </span></button></div></aside> <section class="flex min-w-0 flex-1 flex-col"><!></section> <!></div>');
function Am(n, i) {
  Pr(i, true);
  const o = () => _t(ue, "$supported", D), x = () => _t(z, "$download", D), d = () => _t(R, "$clients", D), u = () => _t(Ie, "$launchers", D), y = () => _t(K, "$installed", D), f = () => _t(Ae, "$running", D), $ = () => _t(be, "$latest", D), m = () => _t(Hr, "$t", D), C = () => _t(pe, "$channels", D), A = () => _t(w, "$launching", D), N = () => _t(Ye, "$patch_state", D), X = () => _t(U, "$supported_file", D), Y = () => _t(j, "$installing", D), [D, F] = Rr(), K = sr.installed, be = sr.latest, ue = sr.supported, U = sr.supported_file, Ae = sr.running, Ie = sr.launchers, pe = sr.channels, R = sr.clients, j = sr.installing, w = sr.launching, z = sr.download;
  let b = M("versions"), P = M(""), ae = M(false), se = M("roblox"), te = M(""), je = M("all"), fe = M(false), ct = M(false), Oe = M("all");
  const Ye = ni.state;
  let at = M("all"), _e = M(null);
  Ba(() => {
    sr.init_events(), sr.refresh(), sr.load_latest(), sr.load_supported(), sr.load_running(), sr.load_launchers(), sr.load_channels(), sr.load_clients();
  }), pn(() => sr.dispose());
  function O(q) {
    q && l(P, q, true);
  }
  function ee(q) {
    return !!q && e(P).trim() === q;
  }
  async function re() {
    const q = e(P).trim();
    if (!q) return;
    l(ae, true);
    const ne = await sr.validate(q);
    if (l(ae, false), !ne) {
      sr.download.update((et) => ({ ...et, error: "Unknown or invalid version" })), Wt.error("Invalid version", { message: "That version hash couldn't be found on the Roblox CDN." });
      return;
    }
    Wt.info("Starting download", { message: q }), sr.start_download(q, e(se));
  }
  async function Ue(q) {
    const ne = o();
    !ne || !Yn(ne) || x().active || (Wt.info("Downloading the latest compatible Roblox", { message: ne }), await sr.start_download(ne, q));
  }
  function st(q) {
    var ne, et;
    return ((ne = d().find((Ke) => Ke.id === q)) == null ? void 0 : ne.label) ?? ((et = u().find((Ke) => Ke.id === q)) == null ? void 0 : et.label) ?? q;
  }
  function dt() {
    l(je, "all"), l(fe, false), l(ct, false), l(Oe, "all"), l(te, "");
  }
  const Pe = S(() => y().filter((q) => !(e(je) !== "all" && q.launcher !== e(je) || e(fe) && q.id !== f() || e(ct) && q.id !== $() || e(Oe) === "patched" && !q.patched || e(Oe) === "unpatched" && q.patched || e(te).trim() && !q.id.toLowerCase().includes(e(te).toLowerCase())))), nt = S(() => y().filter((q) => q.patched).length), Pt = S(() => {
    const q = /* @__PURE__ */ new Map();
    for (const ne of e(Pe)) {
      const et = q.get(ne.launcher) ?? [];
      et.push(ne), q.set(ne.launcher, et);
    }
    for (const ne of q.values()) ne.sort((et, Ke) => et.id.localeCompare(Ke.id));
    return [...q.entries()].sort((ne, et) => ne[0].localeCompare(et[0]));
  }), xe = S(() => [...new Set(y().map((q) => q.launcher))]), We = S(() => {
    const q = /* @__PURE__ */ new Map();
    for (const ne of y()) q.set(ne.launcher, (q.get(ne.launcher) ?? 0) + 1);
    return q;
  }), vt = S(() => x().total > 0 ? Math.min(100, Math.round(x().downloaded / x().total * 100)) : 0), rt = (q) => (q / 1048576).toFixed(1), ce = S(() => e(je) !== "all" || e(fe) || e(ct) || e(Oe) !== "all" || !!e(te).trim()), Ut = S(() => d().filter((q) => q.installed).length), Rt = S(() => d().filter((q) => !q.installed && q.installable).length), Ge = S(() => d().filter((q) => !(e(at) === "installed" && !q.installed || e(at) === "installable" && (q.installed || !q.installable))));
  var we = Cm(), V = r(we), yt = r(V), It = r(yt), er = r(It);
  E(er, { name: "download", size: 12 });
  var Ht = a(er);
  t(It);
  var $t = a(It, 2), Ct = r($t);
  E(Ct, { name: "app-window", size: 12 });
  var bt = a(Ct);
  t($t), t(yt);
  var Tt = a(yt, 2);
  {
    var Vt = (q) => {
      var ne = Px(), et = St(ne), Ke = r(et), qt = r(Ke, true);
      t(Ke);
      var ut = a(Ke, 2), zt = r(ut);
      {
        var Kt = (ie) => {
          var G = Sx();
          c(ie, G);
        };
        h(zt, (ie) => {
          e(je) === "all" && ie(Kt);
        });
      }
      var $e = a(zt, 2);
      E($e, { name: "apps", size: 12, class: "shrink-0" });
      var me = a($e, 2), it = r(me, true);
      t(me);
      var Le = a(me, 2), De = r(Le, true);
      t(Le), t(ut);
      var qe = a(ut, 2);
      Jt(qe, 16, () => e(xe), (ie) => ie, (ie, G) => {
        const Ee = S(() => e(je) === G);
        var ye = Ax(), oe = r(ye);
        {
          var Je = (lt) => {
            var pt = Cx();
            c(lt, pt);
          };
          h(oe, (lt) => {
            e(Ee) && lt(Je);
          });
        }
        var Ce = a(oe, 2);
        ti(Ce, () => G, () => 14);
        var Qe = a(Ce, 2), de = r(Qe, true);
        t(Qe);
        var Se = a(Qe, 2), Be = r(Se, true);
        t(Se), t(ye), v((lt, pt) => {
          Me(ye, 1, `group relative flex h-8 items-center gap-2.5 rounded px-2 text-[13px] text-left transition-colors cursor-pointer
                            ${e(Ee) ? "text-text-primary" : "text-text-muted hover:text-text-primary"}`), s(de, lt), s(Be, pt);
        }, [() => st(G), () => e(We).get(G) ?? 0]), g("click", ye, () => l(je, G, true)), c(ie, ye);
      }), t(et);
      var tt = a(et, 2), Et = r(tt), Xe = r(Et, true);
      t(Et);
      var B = a(Et, 2);
      Jt(B, 1, () => [{ id: "all", label: "All versions", count: y().length }, { id: "patched", label: "Patched", count: e(nt) }, { id: "unpatched", label: "Not patched", count: y().length - e(nt) }], (ie) => ie.id, (ie, G) => {
        const Ee = S(() => e(Oe) === e(G).id);
        var ye = Mx(), oe = r(ye);
        {
          var Je = (Be) => {
            var lt = Ex();
            c(Be, lt);
          };
          h(oe, (Be) => {
            e(Ee) && Be(Je);
          });
        }
        var Ce = a(oe, 2), Qe = r(Ce, true);
        t(Ce);
        var de = a(Ce, 2), Se = r(de, true);
        t(de), t(ye), v((Be) => {
          Me(ye, 1, `relative flex h-8 items-center gap-2.5 rounded px-2 text-[13px] text-left transition-colors cursor-pointer
                            ${e(Ee) ? "text-text-primary" : "text-text-muted hover:text-text-primary"}`), s(Qe, Be), s(Se, e(G).count);
        }, [() => m()(e(G).label)]), g("click", ye, () => l(Oe, e(G).id, true)), c(ie, ye);
      }), t(tt);
      var Re = a(tt, 2), I = r(Re), T = r(I, true);
      t(I);
      var Q = a(I, 2), ze = r(Q), ot = r(ze);
      {
        var ht = (ie) => {
          E(ie, { name: "check", size: 10 });
        };
        h(ot, (ie) => {
          e(fe) && ie(ht);
        });
      }
      t(ze);
      var mt = a(ze, 2), wt = r(mt, true);
      t(mt), t(Q);
      var Dt = a(Q, 2), Nt = r(Dt), Gt = r(Nt);
      {
        var nr = (ie) => {
          E(ie, { name: "check", size: 10 });
        };
        h(Gt, (ie) => {
          e(ct) && ie(nr);
        });
      }
      t(Nt);
      var W = a(Nt, 2), he = r(W, true);
      t(W), t(Dt), t(Re), v((ie, G, Ee, ye, oe, Je) => {
        s(qt, ie), Me(ut, 1, `group relative flex h-8 items-center gap-2.5 rounded px-2 text-[13px] text-left transition-colors cursor-pointer
                        ${e(je) === "all" ? "text-text-primary" : "text-text-muted hover:text-text-primary"}`), s(it, G), s(De, y().length), s(Xe, Ee), s(T, ye), Me(Q, 1, `flex h-8 items-center gap-2.5 rounded px-2 text-[13px] text-left transition-colors cursor-pointer
                        ${e(fe) ? "text-text-primary" : "text-text-muted hover:text-text-primary"}`), Me(ze, 1, `grid size-[14px] shrink-0 place-items-center rounded-[3px] transition-[background-color]
                        ${e(fe) ? "bg-text-primary text-bg-base" : "ring-1 ring-inset ring-line"}`), s(wt, oe), Me(Dt, 1, `flex h-8 items-center gap-2.5 rounded px-2 text-[13px] text-left transition-colors cursor-pointer
                        ${e(ct) ? "text-text-primary" : "text-text-muted hover:text-text-primary"}`), Me(Nt, 1, `grid size-[14px] shrink-0 place-items-center rounded-[3px] transition-[background-color]
                        ${e(ct) ? "bg-text-primary text-bg-base" : "ring-1 ring-inset ring-line"}`), s(he, Je);
      }, [() => m()("Filter by launcher"), () => m()("All launchers"), () => m()("Madium"), () => m()("Show only"), () => m()("Running"), () => m()("Latest")]), g("click", ut, () => l(je, "all")), g("click", Q, () => l(fe, !e(fe))), g("click", Dt, () => l(ct, !e(ct))), c(q, ne);
    }, ge = (q) => {
      var ne = Rx(), et = r(ne), Ke = r(et, true);
      t(et);
      var qt = a(et, 2);
      Jt(qt, 1, () => [{ id: "all", label: "All", count: d().length }, { id: "installed", label: "Installed", count: e(Ut) }, { id: "installable", label: "Installable", count: e(Rt) }], (ut) => ut.id, (ut, zt) => {
        const Kt = S(() => e(at) === e(zt).id);
        var $e = Lx(), me = r($e);
        {
          var it = (Et) => {
            var Xe = Tx();
            c(Et, Xe);
          };
          h(me, (Et) => {
            e(Kt) && Et(it);
          });
        }
        var Le = a(me, 2), De = r(Le, true);
        t(Le);
        var qe = a(Le, 2), tt = r(qe, true);
        t(qe), t($e), v((Et) => {
          Me($e, 1, `group relative flex h-8 items-center gap-2.5 rounded px-2 text-[13px] text-left transition-colors cursor-pointer
                            ${e(Kt) ? "text-text-primary" : "text-text-muted hover:text-text-primary"}`), s(De, Et), s(tt, e(zt).count);
        }, [() => m()(e(zt).label)]), g("click", $e, () => l(at, e(zt).id, true)), c(ut, $e);
      }), t(ne), v((ut) => s(Ke, ut), [() => m()("Status")]), c(q, ne);
    };
    h(Tt, (q) => {
      e(b) === "versions" ? q(Vt) : q(ge, -1);
    });
  }
  var H = a(Tt, 4), ke = r(H), _ = r(ke, true);
  t(ke);
  var L = a(ke, 2);
  {
    var Ve = (q) => {
      var ne = Ix(), et = r(ne);
      E(et, { name: "refresh", size: 13, class: "shrink-0" });
      var Ke = a(et, 2), qt = r(Ke, true);
      t(Ke), t(ne), v((ut) => s(qt, ut), [() => m()("Reset filters")]), g("click", ne, dt), c(q, ne);
    };
    h(L, (q) => {
      e(b) === "versions" && e(ce) && q(Ve);
    });
  }
  var He = a(L, 2), At = r(He);
  E(At, { name: "rotate-cw", size: 13, class: "shrink-0" });
  var gt = a(At, 2), Fe = r(gt, true);
  t(gt), t(He);
  var ve = a(He, 2), xt = r(ve);
  E(xt, { name: "circle-stop", size: 13, class: "shrink-0" });
  var Ot = a(xt, 2), Mr = r(Ot, true);
  t(Ot), t(ve), t(H), t(V);
  var Qt = a(V, 2), Sr = r(Qt);
  {
    var ar = (q) => {
      var ne = mm(), et = St(ne), Ke = r(et), qt = r(Ke);
      E(qt, { name: "search", size: 13, class: "shrink-0 text-text-muted" });
      var ut = a(qt, 2);
      la(ut);
      var zt = a(ut, 2);
      {
        var Kt = (de) => {
          var Se = Nx(), Be = r(Se);
          E(Be, { name: "x", size: 12 }), t(Se), v((lt) => Z(Se, "aria-label", lt), [() => m()("Clear search")]), g("click", Se, () => l(te, "")), c(de, Se);
        };
        h(zt, (de) => {
          e(te) && de(Kt);
        });
      }
      t(Ke);
      var $e = a(Ke, 2), me = r($e), it = r(me);
      {
        var Le = (de) => {
          var Se = na();
          v((Be) => s(Se, Be), [() => m()("{shown} of {total}", { shown: e(Pe).length, total: y().length })]), c(de, Se);
        }, De = (de) => {
          var Se = na();
          v((Be) => s(Se, Be), [() => m()("{count} installed", { count: y().length })]), c(de, Se);
        };
        h(it, (de) => {
          e(ce) && e(Pe).length !== y().length ? de(Le) : de(De, -1);
        });
      }
      t(me), t($e), t(et);
      var qe = a(et, 2), tt = r(qe), Et = r(tt), Xe = r(Et), B = r(Xe), Re = r(B, true);
      t(B);
      var I = a(B, 2);
      {
        var T = (de) => {
          var Se = Fx();
          Jt(Se, 5, u, (Be) => Be.id, (Be, lt) => {
            var pt = jx(), Lt = r(pt);
            ti(Lt, () => e(lt).id, () => 12);
            var kt = a(Lt);
            t(pt), v(() => {
              Me(pt, 1, `flex h-6 items-center gap-1.5 rounded px-2 text-[11.5px] transition-colors cursor-pointer ${e(se) === e(lt).id ? "text-text-primary" : "text-text-muted hover:text-text-primary"}`), s(kt, ` ${e(lt).label ?? ""}`);
            }), g("click", pt, () => l(se, e(lt).id, true)), c(Be, pt);
          }), t(Se), c(de, Se);
        };
        h(I, (de) => {
          u().length > 1 && de(T);
        });
      }
      t(Xe);
      var Q = a(Xe, 2), ze = r(Q);
      la(ze);
      var ot = a(ze, 2);
      {
        var ht = (de) => {
          var Se = Ox(), Be = r(Se);
          E(Be, { name: "x", size: 13 });
          var lt = a(Be);
          t(Se), v((pt) => s(lt, ` ${pt ?? ""}`), [() => m()("Cancel")]), g("click", Se, () => sr.cancel()), c(de, Se);
        }, mt = (de) => {
          var Se = Dx(), Be = r(Se);
          {
            var lt = (kt) => {
              vr(kt, { size: 13 });
            }, pt = (kt) => {
              E(kt, { name: "download", size: 13 });
            };
            h(Be, (kt) => {
              e(ae) ? kt(lt) : kt(pt, -1);
            });
          }
          var Lt = a(Be);
          t(Se), v((kt, tr) => {
            Se.disabled = kt, s(Lt, ` ${tr ?? ""}`);
          }, [() => !e(P).trim(), () => m()("Download")]), g("click", Se, re), c(de, Se);
        };
        h(ot, (de) => {
          x().active ? de(ht) : de(mt, -1);
        });
      }
      t(Q);
      var wt = a(Q, 2);
      {
        var Dt = (de) => {
          var Se = Yx(), Be = r(Se), lt = r(Be, true);
          t(Be);
          var pt = a(Be, 2);
          {
            var Lt = (cr) => {
              var Ft = Ux(), dr = r(Ft, true);
              t(Ft), v((Zt, wr) => {
                Z(Ft, "title", o()), Me(Ft, 1, `rounded px-1.5 py-0.5 transition-colors cursor-pointer ${Zt ?? ""}`), s(dr, wr);
              }, [() => ee(o()) ? "text-text-primary" : "hover:text-text-primary", () => m()("Recommended")]), g("click", Ft, () => O(o())), c(cr, Ft);
            }, kt = S(() => Yn(o()));
            h(pt, (cr) => {
              e(kt) && cr(Lt);
            });
          }
          var tr = a(pt, 2);
          {
            var Cr = (cr) => {
              const Ft = S(() => {
                var $r;
                return (($r = C()) == null ? void 0 : $r.live) ?? $();
              });
              var dr = Bx(), Zt = a(St(dr), 2), wr = r(Zt, true);
              t(Zt), v(($r, zr) => {
                Z(Zt, "title", e(Ft) ?? ""), Me(Zt, 1, `rounded px-1.5 py-0.5 transition-colors cursor-pointer ${$r ?? ""}`), s(wr, zr);
              }, [() => ee(e(Ft)) ? "text-text-primary" : "hover:text-text-primary", () => m()("Latest")]), g("click", Zt, () => O(e(Ft))), c(cr, dr);
            };
            h(tr, (cr) => {
              var Ft;
              ((Ft = C()) != null && Ft.live || $()) && cr(Cr);
            });
          }
          var Ir = a(tr, 2);
          {
            var Lr = (cr) => {
              var Ft = Wx(), dr = a(St(Ft), 2), Zt = r(dr, true);
              t(dr), v((wr, $r) => {
                Z(dr, "title", C().beta), Me(dr, 1, `rounded px-1.5 py-0.5 transition-colors cursor-pointer ${wr ?? ""}`), s(Zt, $r);
              }, [() => ee(C().beta) ? "text-text-primary" : "hover:text-text-primary", () => m()("Beta")]), g("click", dr, () => O(C().beta)), c(cr, Ft);
            };
            h(Ir, (cr) => {
              var Ft;
              (Ft = C()) != null && Ft.beta && cr(Lr);
            });
          }
          t(Se), v((cr) => s(lt, cr), [() => m()("Presets:")]), c(de, Se);
        };
        h(wt, (de) => {
          x().active || de(Dt);
        });
      }
      var Nt = a(wt, 2);
      {
        var Gt = (de) => {
          var Se = Gx(), Be = r(Se), lt = r(Be);
          t(Be);
          var pt = a(Be, 2), Lt = r(pt), kt = r(Lt);
          {
            var tr = (dr) => {
              var Zt = Hx(), wr = St(Zt);
              vr(wr, { size: 11 });
              var $r = a(wr);
              v((zr) => s($r, ` ${zr ?? ""}`), [() => m()("Extracting\u2026")]), c(dr, Zt);
            }, Cr = (dr) => {
              var Zt = Vx(), wr = r(Zt);
              t(Zt), v(($r, zr) => s(wr, `${$r ?? ""} / ${zr ?? ""} MB`), [() => rt(x().downloaded), () => rt(x().total)]), c(dr, Zt);
            };
            h(kt, (dr) => {
              x().phase === "extract" ? dr(tr) : dr(Cr, -1);
            });
          }
          var Ir = a(kt, 2);
          {
            var Lr = (dr) => {
              var Zt = qx(), wr = r(Zt);
              t(Zt), v(() => s(wr, `\xB7 ${x().package ?? ""}`)), c(dr, Zt);
            };
            h(Ir, (dr) => {
              x().package && dr(Lr);
            });
          }
          t(Lt);
          var cr = a(Lt, 2), Ft = r(cr);
          t(cr), t(pt), t(Se), v(() => {
            Xr(lt, `width:${e(vt) ?? ""}%`), s(Ft, `${e(vt) ?? ""}%`);
          }), c(de, Se);
        };
        h(Nt, (de) => {
          x().active && de(Gt);
        });
      }
      var nr = a(Nt, 2);
      {
        var W = (de) => {
          var Se = Kx(), Be = r(Se);
          E(Be, { name: "alert-circle", size: 13, class: "shrink-0" });
          var lt = a(Be);
          t(Se), v((pt) => s(lt, ` ${pt ?? ""}`), [() => m()(x().error)]), c(de, Se);
        };
        h(nr, (de) => {
          x().error && !x().active && de(W);
        });
      }
      t(Et);
      var he = a(Et, 2), ie = r(he), G = r(ie);
      E(G, { name: "versions", size: 12, class: "text-text-muted" });
      var Ee = a(G, 2), ye = r(Ee, true);
      t(Ee), t(ie);
      var oe = a(ie, 2);
      {
        var Je = (de) => {
          var Se = Xx(), Be = r(Se);
          E(Be, { name: "inbox", size: 22, class: "text-text-muted" });
          var lt = a(Be, 2), pt = r(lt, true);
          t(lt);
          var Lt = a(lt, 2), kt = r(Lt, true);
          t(Lt), t(Se), v((tr, Cr) => {
            s(pt, tr), s(kt, Cr);
          }, [() => m()("No Roblox versions installed yet"), () => m()("Install a version above to continue.")]), c(de, Se);
        }, Ce = (de) => {
          var Se = Jx(), Be = r(Se), lt = r(Be, true);
          t(Be);
          var pt = a(Be, 2), Lt = r(pt, true);
          t(pt), t(Se), v((kt, tr) => {
            s(lt, kt), s(Lt, tr);
          }, [() => m()("No versions match these filters."), () => m()("Reset filters")]), g("click", pt, dt), c(de, Se);
        }, Qe = (de) => {
          var Se = xm();
          Jt(Se, 21, () => e(Pt), ([Be, lt]) => Be, (Be, lt) => {
            var pt = S(() => Ms(e(lt), 2));
            let Lt = () => e(pt)[0], kt = () => e(pt)[1];
            var tr = vm(), Cr = r(tr);
            {
              var Ir = (cr) => {
                var Ft = Qx(), dr = r(Ft);
                ti(dr, Lt, () => 11);
                var Zt = a(dr, 2), wr = r(Zt, true);
                t(Zt);
                var $r = a(Zt, 2), zr = r($r, true);
                t($r), t(Ft), v((ia) => {
                  s(wr, ia), s(zr, kt().length);
                }, [() => st(Lt())]), c(cr, Ft);
              };
              h(Cr, (cr) => {
                e(je) === "all" && e(xe).length > 1 && cr(Ir);
              });
            }
            var Lr = a(Cr, 2);
            Jt(Lr, 21, kt, (cr) => cr.id, (cr, Ft) => {
              const dr = S(() => e(Ft).id === f()), Zt = S(() => e(Ft).id === $()), wr = S(() => A().has(sr.launch_key(e(Ft)))), $r = S(() => N().active === `${e(Ft).launcher}:${e(Ft).id}`), zr = S(() => vc(e(Ft), o(), X()));
              var ia = pm(), oa = r(ia), Dr = r(oa);
              ti(Dr, Lt, () => 18), t(oa);
              var Nr = a(oa, 2), Zr = r(Nr), fa = r(Zr), za = r(fa, true);
              t(fa);
              var Sa = a(fa, 2);
              {
                var gr = (ir) => {
                  var pr = Zx(), kr = r(pr);
                  E(kr, { name: "check", size: 9 });
                  var ta = a(kr);
                  t(pr), v((jr) => s(ta, ` ${jr ?? ""}`), [() => m()("Patched")]), c(ir, pr);
                };
                h(Sa, (ir) => {
                  e(Ft).patched && ir(gr);
                });
              }
              var Ur = a(Sa, 2);
              {
                var sa = (ir) => {
                  var pr = em(), kr = a(r(pr));
                  t(pr), v((ta) => s(kr, ` ${ta ?? ""}`), [() => m()("Running")]), c(ir, pr);
                }, ka = (ir) => {
                  var pr = tm(), kr = r(pr, true);
                  t(pr), v((ta) => s(kr, ta), [() => m()("Latest")]), c(ir, pr);
                };
                h(Ur, (ir) => {
                  e(dr) ? ir(sa) : e(Zt) && ir(ka, 1);
                });
              }
              var Ta = a(Ur, 2);
              {
                var _a = (ir) => {
                  {
                    let pr = S(() => m()("Madium supports Roblox {version} \u2014 this build can't be patched", { version: X() ?? o() ?? "" }));
                    Er(ir, { get label() {
                      return e(pr);
                    }, class: "min-w-0 max-w-full", children: (kr, ta) => {
                      var jr = rm(), Ha = r(jr);
                      E(Ha, { name: "alert-triangle", size: 9, class: "shrink-0" });
                      var Ra = a(Ha, 2), vn = r(Ra, true);
                      t(Ra), t(jr), v((Va) => s(vn, Va), [() => m()("Unsupported")]), c(kr, jr);
                    }, $$slots: { default: true } });
                  }
                };
                h(Ta, (ir) => {
                  e(zr) === false && ir(_a);
                });
              }
              t(Zr);
              var Aa = a(Zr, 2), Ya = r(Aa, true), on = a(Ya);
              {
                var ja = (ir) => {
                  var pr = na();
                  v(() => s(pr, `\xB7 ${e(Ft).file_version ?? ""}`)), c(ir, pr);
                };
                h(on, (ir) => {
                  e(Ft).file_version && ir(ja);
                });
              }
              t(Aa), t(Nr);
              var Br = a(Nr, 2), Bt = r(Br);
              {
                var lr = (ir) => {
                  {
                    let pr = S(() => m()("Download Roblox {version}, the build this Madium release supports", { version: X() ?? "" }));
                    Er(ir, { get label() {
                      return e(pr);
                    }, children: (kr, ta) => {
                      var jr = im(), Ha = r(jr);
                      {
                        var Ra = (Va) => {
                          var wn = am(), La = St(wn);
                          vr(La, { size: 11 });
                          var In = a(La);
                          v((Nn) => s(In, ` ${Nn ?? ""}`), [() => m()("Downloading")]), c(Va, wn);
                        }, vn = (Va) => {
                          var wn = nm(), La = St(wn);
                          E(La, { name: "download", size: 11 });
                          var In = a(La);
                          v((Nn) => s(In, ` ${Nn ?? ""}`), [() => m()("Download compatible")]), c(Va, wn);
                        };
                        h(Ha, (Va) => {
                          x().active && x().version === o() ? Va(Ra) : Va(vn, -1);
                        });
                      }
                      t(jr), v(() => jr.disabled = x().active || N().active !== null), g("click", jr, () => Ue(e(Ft).launcher)), c(kr, jr);
                    }, $$slots: { default: true } });
                  }
                }, ur = S(() => e(zr) === false && Yn(o())), Ar = (ir) => {
                  var pr = om(), kr = r(pr);
                  vr(kr, { size: 12 });
                  var ta = a(kr);
                  t(pr), v((jr) => s(ta, ` ${jr ?? ""}`), [() => m()("Patching")]), c(ir, pr);
                }, Vr = (ir) => {
                  {
                    let pr = S(() => e(zr) === false ? m()("Madium supports Roblox {supported}, this build is {build}", { supported: X() ?? "", build: e(Ft).file_version ?? "" }) : m()("Install the Madium files into this build"));
                    Er(ir, { get label() {
                      return e(pr);
                    }, children: (kr, ta) => {
                      var jr = sm(), Ha = r(jr);
                      E(Ha, { name: "download", size: 11 });
                      var Ra = a(Ha);
                      t(jr), v((vn) => {
                        jr.disabled = N().active !== null || e(zr) === false, s(Ra, ` ${vn ?? ""}`);
                      }, [() => m()("Patch")]), g("click", jr, () => ni.patch(e(Ft))), c(kr, jr);
                    }, $$slots: { default: true } });
                  }
                };
                h(Bt, (ir) => {
                  e(ur) ? ir(lr) : e($r) ? ir(Ar, 1) : e(Ft).patched || ir(Vr, 2);
                });
              }
              var _r = a(Bt, 2);
              {
                var qr = (ir) => {
                  var pr = lm(), kr = r(pr);
                  vr(kr, { size: 12 });
                  var ta = a(kr);
                  t(pr), v((jr) => s(ta, ` ${jr ?? ""}`), [() => m()("Launching")]), c(ir, pr);
                }, ba = (ir) => {
                  var pr = cm(), kr = r(pr);
                  E(kr, { name: "play", size: 11 });
                  var ta = a(kr);
                  t(pr), v((jr) => {
                    Me(pr, 1, `flex h-8 items-center gap-1.5 rounded-md px-3 text-[12px] font-medium cursor-pointer transition-[filter,color]
                                                                    ${e(Ft).patched ? "bg-text-primary text-bg-base hover:brightness-95" : "text-text-secondary ring-1 ring-inset ring-line hover:text-text-primary"}`), s(ta, ` ${jr ?? ""}`);
                  }, [() => m()("Launch")]), g("click", pr, () => sr.launch(e(Ft))), c(ir, pr);
                };
                h(_r, (ir) => {
                  e(wr) ? ir(qr) : ir(ba, -1);
                });
              }
              var Ca = a(_r, 2);
              {
                var sn = (ir) => {
                  Er(ir, { label: "Restore original files", children: (pr, kr) => {
                    var ta = dm(), jr = r(ta);
                    E(jr, { name: "rotate-cw", size: 13 }), t(ta), v((Ha) => Z(ta, "aria-label", Ha), [() => m()("Restore original files")]), g("click", ta, () => ni.unpatch(e(Ft))), c(pr, ta);
                  }, $$slots: { default: true } });
                };
                h(Ca, (ir) => {
                  e(Ft).patched && ir(sn);
                });
              }
              var Qa = a(Ca, 2);
              Er(Qa, { label: "Uninstall", children: (ir, pr) => {
                var kr = um(), ta = r(kr);
                E(ta, { name: "trash", size: 13 }), t(kr), v((jr) => Z(kr, "aria-label", jr), [() => m()("Uninstall")]), g("click", kr, () => sr.remove(e(Ft))), c(ir, kr);
              }, $$slots: { default: true } }), t(Br), t(ia), v((ir, pr) => {
                Me(ia, 1, `group flex items-center gap-3 rounded-[10px] bg-bg-elevated p-3 ring-1 ring-inset transition-[box-shadow] duration-[140ms] ${e(dr) ? "ring-success/40" : "ring-line/60"}`), s(za, ir), Z(Aa, "title", pr), s(Ya, e(Ft).id);
              }, [() => st(Lt()), () => m()("Open install folder")]), g("click", Aa, () => sr.open_path(e(Ft))), c(cr, ia);
            }), t(Lr), t(tr), c(Be, tr);
          }), t(Se), c(de, Se);
        };
        h(oe, (de) => {
          y().length === 0 ? de(Je) : e(Pe).length === 0 ? de(Ce, 1) : de(Qe, -1);
        });
      }
      t(he), t(tt), t(qe), v((de, Se, Be) => {
        Z(ut, "placeholder", de), s(Re, Se), ze.disabled = x().active, s(ye, Be);
      }, [() => m()("Search version hash\u2026"), () => m()("Install a Roblox version"), () => m()("Installed versions")]), ma(ut, () => e(te), (de) => l(te, de)), ma(ze, () => e(P), (de) => l(P, de)), c(q, ne);
    }, Te = (q) => {
      var ne = zm(), et = St(ne), Ke = r(et), qt = r(Ke, true);
      t(Ke);
      var ut = a(Ke, 4), zt = r(ut, true);
      t(ut), ga(2), t(et);
      var Kt = a(et, 2), $e = r(Kt), me = r($e), it = r(me, true);
      t(me);
      var Le = a(me, 2);
      {
        var De = (tt) => {
          var Et = _m(), Xe = r(Et);
          E(Xe, { name: "inbox", size: 22, class: "text-text-muted" });
          var B = a(Xe, 2), Re = r(B, true);
          t(B);
          var I = a(B, 2);
          {
            var T = (Q) => {
              var ze = fm(), ot = r(ze, true);
              t(ze), v((ht) => s(ot, ht), [() => m()("Show all")]), g("click", ze, () => l(at, "all")), c(Q, ze);
            };
            h(I, (Q) => {
              e(at) !== "all" && Q(T);
            });
          }
          t(Et), v((Q) => s(Re, Q), [() => m()("No launcher clients here")]), c(tt, Et);
        }, qe = (tt) => {
          var Et = $m();
          Jt(Et, 23, () => e(Ge), (Xe) => Xe.id, (Xe, B, Re) => {
            var I = km(), T = r(I);
            ti(T, () => e(B).id, () => 22);
            var Q = a(T, 2), ze = r(Q), ot = r(ze, true);
            t(ze);
            var ht = a(ze, 2), mt = r(ht);
            {
              var wt = (ye) => {
                var oe = na();
                v((Je) => s(oe, Je), [() => m()("Installed \xB7 ready as launch target")]), c(ye, oe);
              }, Dt = (ye) => {
                var oe = gm(), Je = St(oe), Ce = a(Je), Qe = r(Ce, true);
                t(Ce), v((de) => {
                  s(Je, `${de ?? ""} `), s(Qe, e(B).latest_tag);
                }, [() => m()("Latest release")]), c(ye, oe);
              }, Nt = (ye) => {
                var oe = na();
                v((Je) => s(oe, Je), [() => m()("Available to install")]), c(ye, oe);
              }, Gt = (ye) => {
                var oe = na();
                v((Je) => s(oe, Je), [() => m()("Not available")]), c(ye, oe);
              };
              h(mt, (ye) => {
                e(B).installed ? ye(wt) : e(B).latest_tag ? ye(Dt, 1) : e(B).installable ? ye(Nt, 2) : ye(Gt, -1);
              });
            }
            t(ht), t(Q);
            var nr = a(Q, 2), W = r(nr);
            {
              var he = (ye) => {
                Er(ye, { label: "Visit website", children: (oe, Je) => {
                  var Ce = bm(), Qe = r(Ce);
                  E(Qe, { name: "external-link", size: 13 }), t(Ce), v((de) => Z(Ce, "aria-label", de), [() => m()("Visit {name} website", { name: e(B).label })]), g("click", Ce, () => Tn(e(B).website)), c(oe, Ce);
                }, $$slots: { default: true } });
              };
              h(W, (ye) => {
                e(B).website && ye(he);
              });
            }
            var ie = a(W, 2);
            {
              var G = (ye) => {
                var oe = ca(), Je = St(oe);
                {
                  var Ce = (de) => {
                    {
                      let Se = S(() => m()("Uninstall {name}", { name: e(B).label }));
                      Er(de, { get label() {
                        return e(Se);
                      }, children: (Be, lt) => {
                        var pt = hm(), Lt = r(pt);
                        E(Lt, { name: "trash", size: 13 }), t(pt), v((kt) => Z(pt, "aria-label", kt), [() => m()("Uninstall {name}", { name: e(B).label })]), g("click", pt, () => l(_e, e(B), true)), c(Be, pt);
                      }, $$slots: { default: true } });
                    }
                  }, Qe = (de) => {
                    var Se = ym(), Be = r(Se, true);
                    t(Se), v((lt) => s(Be, lt), [() => m()("Installed")]), c(de, Se);
                  };
                  h(Je, (de) => {
                    e(B).uninstallable ? de(Ce) : de(Qe, -1);
                  });
                }
                c(ye, oe);
              }, Ee = (ye) => {
                var oe = wm(), Je = r(oe);
                {
                  var Ce = (Se) => {
                    vr(Se, { size: 12 });
                  }, Qe = (Se) => {
                    E(Se, { name: "download", size: 12 });
                  };
                  h(Je, (Se) => {
                    Y() === e(B).id ? Se(Ce) : Se(Qe, -1);
                  });
                }
                var de = a(Je);
                t(oe), v((Se, Be) => {
                  oe.disabled = Y() !== null, Z(oe, "title", Se), s(de, ` ${Be ?? ""}`);
                }, [() => m()("Install {name}", { name: e(B).label }), () => m()("Install")]), g("click", oe, () => sr.install_client(e(B).id)), c(ye, oe);
              };
              h(ie, (ye) => {
                e(B).installed ? ye(G) : e(B).installable && ye(Ee, 1);
              });
            }
            t(nr), t(I), v(() => {
              Me(I, 1, `flex items-center gap-3 py-3.5 ${e(Re) > 0 ? "border-t border-line/40" : ""}`), s(ot, e(B).label);
            }), c(Xe, I);
          }), t(Et), c(tt, Et);
        };
        h(Le, (tt) => {
          e(Ge).length === 0 ? tt(De) : tt(qe, -1);
        });
      }
      t($e), t(Kt), v((tt, Et, Xe) => {
        s(qt, tt), s(zt, Et), s(it, Xe);
      }, [() => m()("Roblox launchers"), () => m()("{installed} installed \xB7 {available} available", { installed: e(Ut), available: e(Rt) }), () => m()("Launcher clients wrap Roblox with extra features. Install one, then pick it when downloading a version.")]), c(q, ne);
    };
    h(Sr, (q) => {
      e(b) === "versions" ? q(ar) : q(Te, -1);
    });
  }
  t(Qt);
  var le = a(Qt, 2);
  {
    let q = S(() => e(_e) !== null);
    yn(le, { get open() {
      return e(q);
    }, onclose: () => l(_e, null), class: "w-[380px] max-w-[88%] p-5", children: (ne, et) => {
      var Ke = Sm(), qt = r(Ke), ut = r(qt), zt = r(ut, true);
      t(ut);
      var Kt = a(ut, 2), $e = r(Kt), me = a($e), it = r(me, true);
      t(me), t(Kt), t(qt);
      var Le = a(qt, 2), De = r(Le), qe = r(De, true);
      t(De);
      var tt = a(De, 2), Et = r(tt, true);
      t(tt), t(Le), t(Ke), v((Xe, B, Re, I, T) => {
        s(zt, Xe), s($e, `${B ?? ""} `), s(it, Re), s(qe, I), s(Et, T);
      }, [() => {
        var Xe;
        return m()("Uninstall {name}?", { name: ((Xe = e(_e)) == null ? void 0 : Xe.label) ?? "" });
      }, () => {
        var Xe;
        return m()("This removes {name} and every Roblox version installed through it.", { name: ((Xe = e(_e)) == null ? void 0 : Xe.label) ?? "" });
      }, () => m()("This action cannot be undone."), () => m()("Cancel"), () => m()("Uninstall")]), g("click", De, () => l(_e, null)), g("click", tt, () => {
        var B;
        const Xe = (B = e(_e)) == null ? void 0 : B.id;
        l(_e, null), Xe && sr.uninstall_client(Xe);
      }), c(ne, Ke);
    }, $$slots: { default: true } });
  }
  t(we), v((q, ne, et, Ke, qt) => {
    Me(It, 1, `flex h-7 flex-1 items-center justify-center gap-1.5 rounded-[6px] text-[12px] font-medium transition-colors cursor-pointer
                    ${e(b) === "versions" ? "bg-bg-active text-text-primary" : "text-text-muted hover:text-text-primary"}`), s(Ht, ` ${q ?? ""}`), Me($t, 1, `flex h-7 flex-1 items-center justify-center gap-1.5 rounded-[6px] text-[12px] font-medium transition-colors cursor-pointer
                    ${e(b) === "launchers" ? "bg-bg-active text-text-primary" : "text-text-muted hover:text-text-primary"}`), s(bt, ` ${ne ?? ""}`), s(_, et), s(Fe, Ke), s(Mr, qt);
  }, [() => m()("Versions"), () => m()("Launchers"), () => m()("Actions"), () => m()("Refresh"), () => m()("Kill Roblox")]), g("click", It, () => l(b, "versions")), g("click", $t, () => l(b, "launchers")), g("click", He, () => {
    sr.refresh(), sr.load_running(), sr.load_clients();
  }), g("click", ve, () => sr.kill()), c(n, we), Tr(), F();
}
Jr(["click"]);
var Em = p('<div class="flex shrink-0 flex-col items-end gap-1 rounded-[10px] bg-bg-elevated px-3.5 py-2.5 ring-1 ring-inset ring-line/60"><span class="flex items-center gap-1.5 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-text-muted"><!> </span> <span><!></span></div>'), Mm = p('<div class="flex h-full flex-col justify-center gap-1 pr-24"><h2 class="text-[15px] font-semibold tracking-tight text-text-primary xl:text-[16px]"> </h2> <p class="text-[12.5px] text-text-muted xl:text-[13px]"> </p></div>'), Pm = p('<div class="flex h-full flex-col justify-center gap-1 pr-24"><h2 class="text-[15px] font-semibold tracking-tight text-text-primary xl:text-[16px]"> </h2> <p class="text-[12.5px] text-text-muted xl:text-[13px]"> </p></div>'), Tm = p('<div class="flex h-full flex-col justify-center gap-1 pr-24"><h2 class="text-[15px] font-semibold tracking-tight text-text-primary xl:text-[16px]"> </h2></div>'), Lm = p('<div class="flex h-full flex-col justify-center gap-1 pr-24"><h2 class="text-[15px] font-semibold tracking-tight text-text-primary xl:text-[16px]"> </h2></div>'), Rm = p('<p class="py-2 text-[13px] text-text-muted"> </p>'), Im = p('<li><button class="group flex w-full items-center gap-3 py-2 text-left transition-colors cursor-pointer text-text-secondary hover:text-text-primary"><!> <span class="min-w-0 flex-1 truncate text-[13px]"> </span> <span class="shrink-0 text-[11px] text-text-muted"> </span></button></li>'), Nm = p('<ul class="flex flex-col"></ul>'), jm = p('<span class="rounded-full bg-warning-soft px-2 py-px text-[10.5px] font-medium text-warning"> </span>'), Fm = p('<p class="mt-1.5 text-[12px] text-text-muted"> </p>'), Om = p('<li class="flex gap-2"><span class="mt-[0.7em] size-1 shrink-0 rounded-full bg-text-muted"></span> <span class="min-w-0"> </span></li>'), Dm = p('<ul class="flex flex-col"></ul>'), Um = p("<p> </p>"), Bm = p('<button aria-controls="whats-new-body" class="mt-1 text-[11.5px] font-medium text-text-muted underline decoration-text-muted/40 underline-offset-2 transition-colors hover:text-text-primary cursor-pointer"> </button>'), Wm = p('<div id="whats-new-body"><!></div> <!>', 1), Ym = p('<section class="mt-5 max-w-[680px]" aria-labelledby="whats-new-title"><div class="flex flex-wrap items-center gap-x-2 gap-y-1"><h3 id="whats-new-title" class="text-[11px] font-semibold uppercase tracking-[0.1em] text-text-muted"> </h3> <!></div> <!></section>'), Hm = p('<div class="welcome-root flex h-full min-w-0 overflow-y-auto bg-bg-base"><div class="welcome-content mx-auto flex min-h-full self-start w-full max-w-[1440px] flex-col px-[clamp(28px,4vw,72px)] py-[clamp(28px,5vh,72px)] svelte-1hwimeg"><header class="mb-[clamp(36px,6vh,64px)] flex min-w-0 items-center gap-5"><div class="text-text-primary"><!></div> <div class="min-w-0 flex-1"><h1 class="text-[32px] font-semibold leading-none tracking-[-0.02em] text-text-primary"> </h1></div> <!></header> <div data-intro-group="" class="grid w-full grid-cols-1 gap-3 md:grid-cols-2 2xl:gap-4"><!> <!> <!> <!></div> <div data-intro-group="" class="mt-[clamp(36px,5vh,52px)] grid w-full grid-cols-1 gap-x-14 gap-y-8 md:grid-cols-2"><section><h3 class="mb-3 text-[11px] font-semibold uppercase tracking-[0.1em] text-text-muted"> </h3> <ul class="flex flex-col"><li><button class="group flex w-full items-center gap-3 py-2 text-left transition-colors cursor-pointer text-text-secondary hover:text-text-primary"><!> <span class="flex-1 text-[13px]"> </span> <span class="hidden font-mono text-[11px] text-text-muted sm:inline">Ctrl+O</span></button></li> <li><button class="group flex w-full items-center gap-3 py-2 text-left transition-colors cursor-pointer text-text-secondary hover:text-text-primary"><!> <span class="flex-1 text-[13px]"> </span></button></li> <li><button class="group flex w-full items-center gap-3 py-2 text-left transition-colors cursor-pointer text-text-secondary hover:text-text-primary"><!> <span class="flex-1 text-[13px]"> </span></button></li> <li><button class="group flex w-full items-center gap-3 py-2 text-left transition-colors cursor-pointer text-text-secondary hover:text-text-primary"><!> <span class="flex-1 text-[13px]"> </span></button></li></ul></section> <section><h3 class="mb-3 text-[11px] font-semibold uppercase tracking-[0.1em] text-text-muted"> </h3> <!></section></div> <p class="mt-12 text-[12px] leading-relaxed text-text-muted"> <button class="font-medium text-text-secondary underline decoration-text-muted/40 underline-offset-2 hover:text-text-primary hover:decoration-text-primary/50 transition-colors cursor-pointer">Discord</button>.</p> <!></div></div>');
function Vm(n, i) {
  Pr(i, true);
  const o = () => _t(X, "$release", y), x = () => _t(Y, "$install_health", y), d = () => _t(N, "$license_status", y), u = () => _t(Hr, "$t", y), [y, f] = Rr();
  let $ = M(Yr([])), m = M(Yr([])), C = M(null), A = M(false);
  const N = go.status, X = sr.release, Y = Wr.health, D = S(() => {
    var Te;
    return (((Te = o()) == null ? void 0 : Te.changelog) ?? "").split(/\r?\n/).map((le) => le.trim()).filter(Boolean);
  }), F = S(() => e(D).length > 1 || /^[-*•]\s/.test(e(D)[0] ?? "")), K = S(() => {
    var Te, le;
    return ((le = (Te = x()) == null ? void 0 : Te.update) == null ? void 0 : le.update_available) === true;
  });
  let be = M(null), ue = M(false), U = M(false);
  xa(() => {
    e(D);
    const Te = e(be);
    if (!Te) return;
    const le = () => {
      e(ue) || l(U, Te.scrollHeight > Te.clientHeight + 1);
    }, q = new ResizeObserver(le);
    return q.observe(Te), le(), () => q.disconnect();
  });
  let Ae = M(Yr(Date.now())), Ie = null;
  const pe = S(() => {
    var Te;
    return mc((Te = d()) == null ? void 0 : Te.expires_at, e(Ae));
  }), R = S(() => {
    var Te;
    return lo((Te = d()) == null ? void 0 : Te.expires_at);
  }), j = Hs.subscribe((Te) => l($, Te, true)), w = sr.installed.subscribe((Te) => l(m, Te, true)), z = sr.supported.subscribe((Te) => l(C, Te, true));
  Ba(async () => {
    Ie = setInterval(() => l(Ae, Date.now(), true), 3e4), await sr.refresh(), (!e(C) || !o()) && await sr.load_supported();
  }), pn(() => {
    j(), w(), z(), Ie && clearInterval(Ie);
  });
  const b = S(() => e($).slice(0, 4)), P = S(() => e(C) ? e(m).find((Te) => Te.id === e(C)) ?? e(m)[0] ?? null : e(m)[0] ?? null);
  async function ae() {
    if (!(e(A) || !e(P))) {
      l(A, true);
      try {
        await sr.launch(e(P));
      } finally {
        l(A, false);
      }
    }
  }
  async function se() {
    try {
      await Tn("discord://-/invite/olemad");
    } catch {
      await Tn("https://discord.gg/olemad");
    }
  }
  function te(Te) {
    const le = /^(\d+) (\w+)$/.exec(Te);
    return le ? u()(`{n} ${le[2]}`, { n: le[1] }) : u()(Te);
  }
  function je(Te) {
    const le = new Date(Te).getTime();
    if (Number.isNaN(le)) return "";
    const q = Date.now() - le, ne = Math.floor(q / 6e4);
    if (ne < 1) return u()("just now");
    if (ne < 60) return u()("{n}m ago", { n: ne });
    const et = Math.floor(ne / 60);
    if (et < 24) return u()("{n}h ago", { n: et });
    const Ke = Math.floor(et / 24);
    return Ke < 7 ? u()("{n}d ago", { n: Ke }) : new Date(Te).toLocaleDateString();
  }
  var fe = Hm(), ct = r(fe), Oe = r(ct), Ye = r(Oe), at = r(Ye);
  Vs(at, { size: 48 }), t(Ye);
  var _e = a(Ye, 2), O = r(_e), ee = r(O, true);
  t(O), t(_e);
  var re = a(_e, 2);
  {
    var Ue = (Te) => {
      const le = S(() => d().valid);
      {
        let q = S(() => e(le) ? e(R) ? u()("Time expires {date}", { date: e(R) }) : u()("Account active") : u()(Bs(d().reason) || "Sign in to your account"));
        Er(Te, { get label() {
          return e(q);
        }, side: "bottom", children: (ne, et) => {
          var Ke = Em(), qt = r(Ke), ut = r(qt);
          E(ut, { name: "clock", size: 11 });
          var zt = a(ut);
          t(qt);
          var Kt = a(qt, 2), $e = r(Kt);
          {
            var me = (De) => {
              var qe = na();
              v((tt) => s(qe, tt), [() => u()("Sign in")]), c(De, qe);
            }, it = (De) => {
              var qe = na();
              v((tt) => s(qe, tt), [() => u()("{time} left", { time: te(e(pe)) })]), c(De, qe);
            }, Le = (De) => {
              var qe = na();
              v((tt) => s(qe, tt), [() => u()("Active")]), c(De, qe);
            };
            h($e, (De) => {
              e(le) ? e(pe) ? De(it, 1) : De(Le, -1) : De(me);
            });
          }
          t(Kt), t(Ke), v((De) => {
            s(zt, ` ${De ?? ""}`), Me(Kt, 1, `text-[13px] font-semibold ${e(le) ? "text-text-primary" : "text-danger"}`);
          }, [() => u()("Account time")]), c(ne, Ke);
        }, $$slots: { default: true } });
      }
    };
    h(re, (Te) => {
      d() && Te(Ue);
    });
  }
  t(Oe);
  var st = a(Oe, 2), dt = r(st);
  fi(dt, { interactive: true, get onclick() {
    return i.onnew;
  }, padding: "lg", decoration: "file-code", class: "min-h-[108px] xl:min-h-[132px] 2xl:min-h-[148px]", children: (Te, le) => {
    var q = Mm(), ne = r(q), et = r(ne, true);
    t(ne);
    var Ke = a(ne, 2), qt = r(Ke, true);
    t(Ke), t(q), v((ut, zt) => {
      s(et, ut), s(qt, zt);
    }, [() => u()("New script"), () => u()("Start with a blank file.")]), c(Te, q);
  }, $$slots: { default: true } });
  var Pe = a(dt, 2);
  fi(Pe, { interactive: true, get onclick() {
    return i.onhub;
  }, padding: "lg", decoration: "compass", class: "min-h-[108px] xl:min-h-[132px] 2xl:min-h-[148px]", children: (Te, le) => {
    var q = Pm(), ne = r(q), et = r(ne, true);
    t(ne);
    var Ke = a(ne, 2), qt = r(Ke, true);
    t(Ke), t(q), v((ut, zt) => {
      s(et, ut), s(qt, zt);
    }, [() => u()("Script Hub"), () => u()("Browse community scripts.")]), c(Te, q);
  }, $$slots: { default: true } });
  var nt = a(Pe, 2);
  {
    let Te = S(() => e(A) || !e(P));
    fi(nt, { interactive: true, onclick: ae, padding: "lg", get disabled() {
      return e(Te);
    }, decorationSrc: "/launchers/roblox.png", class: "min-h-[108px] xl:min-h-[132px] 2xl:min-h-[148px]", children: (le, q) => {
      var ne = Tm(), et = r(ne), Ke = r(et, true);
      t(et), t(ne), v((qt) => s(Ke, qt), [() => e(A) ? u()("Launching\u2026") : u()("Launch Roblox")]), c(le, ne);
    }, $$slots: { default: true } });
  }
  var Pt = a(nt, 2);
  fi(Pt, { interactive: true, onclick: () => {
    var Te;
    return (Te = i.onsettings) == null ? void 0 : Te.call(i);
  }, padding: "lg", decoration: "settings", class: "min-h-[108px] xl:min-h-[132px] 2xl:min-h-[148px]", children: (Te, le) => {
    var q = Lm(), ne = r(q), et = r(ne, true);
    t(ne), t(q), v((Ke) => s(et, Ke), [() => u()("Settings")]), c(Te, q);
  }, $$slots: { default: true } }), t(st), yr(st, (Te, le) => Ma == null ? void 0 : Ma(Te, le), () => ({ items: ":scope > button", radius: 220 }));
  var xe = a(st, 2), We = r(xe), vt = r(We), rt = r(vt, true);
  t(vt);
  var ce = a(vt, 2), Ut = r(ce), Rt = r(Ut), Ge = r(Rt);
  E(Ge, { name: "folder-open", size: 14, class: "shrink-0 text-text-muted transition-colors group-hover:text-text-primary" });
  var we = a(Ge, 2), V = r(we, true);
  t(we), ga(2), t(Rt), t(Ut);
  var yt = a(Ut, 2), It = r(yt), er = r(It);
  E(er, { name: "download", size: 14, class: "shrink-0 text-text-muted transition-colors group-hover:text-text-primary" });
  var Ht = a(er, 2), $t = r(Ht, true);
  t(Ht), t(It), t(yt);
  var Ct = a(yt, 2), bt = r(Ct), Tt = r(bt);
  E(Tt, { name: "palette", size: 14, class: "shrink-0 text-text-muted transition-colors group-hover:text-text-primary" });
  var Vt = a(Tt, 2), ge = r(Vt, true);
  t(Vt), t(bt), t(Ct);
  var H = a(Ct, 2), ke = r(H), _ = r(ke);
  E(_, { name: "discord", size: 14, class: "shrink-0 text-text-muted transition-colors group-hover:text-text-primary" });
  var L = a(_, 2), Ve = r(L, true);
  t(L), t(ke), t(H), t(ce), t(We);
  var He = a(We, 2), At = r(He), gt = r(At, true);
  t(At);
  var Fe = a(At, 2);
  {
    var ve = (Te) => {
      var le = Rm(), q = r(le, true);
      t(le), v((ne) => s(q, ne), [() => u()("No scripts run yet.")]), c(Te, le);
    }, xt = (Te) => {
      var le = Nm();
      Jt(le, 21, () => e(b), (q) => q.id, (q, ne) => {
        var et = Im(), Ke = r(et), qt = r(Ke);
        E(qt, { name: "file-code", size: 13, class: "shrink-0 text-text-muted" });
        var ut = a(qt, 2), zt = r(ut, true);
        t(ut);
        var Kt = a(ut, 2), $e = r(Kt, true);
        t(Kt), t(Ke), t(et), v((me) => {
          s(zt, e(ne).name), s($e, me);
        }, [() => je(e(ne).time)]), g("click", Ke, () => i.onopenrecent(e(ne))), c(q, et);
      }), t(le), c(Te, le);
    };
    h(Fe, (Te) => {
      e(b).length === 0 ? Te(ve) : Te(xt, -1);
    });
  }
  t(He), t(xe);
  var Ot = a(xe, 2), Mr = r(Ot), Qt = a(Mr);
  ga(), t(Ot);
  var Sr = a(Ot, 2);
  {
    var ar = (Te) => {
      var le = Ym(), q = r(le), ne = r(q), et = r(ne, true);
      t(ne);
      var Ke = a(ne, 2);
      {
        var qt = ($e) => {
          var me = jm(), it = r(me, true);
          t(me), v((Le) => s(it, Le), [() => u()("Update available")]), c($e, me);
        };
        h(Ke, ($e) => {
          e(K) && $e(qt);
        });
      }
      t(q);
      var ut = a(q, 2);
      {
        var zt = ($e) => {
          var me = Fm(), it = r(me, true);
          t(me), v((Le) => s(it, Le), [() => u()("No changelog for this release.")]), c($e, me);
        }, Kt = ($e) => {
          var me = Wm(), it = St(me);
          let Le;
          var De = r(it);
          {
            var qe = (B) => {
              var Re = Dm();
              Jt(Re, 21, () => e(D), hn, (I, T) => {
                var Q = Om(), ze = a(r(Q), 2), ot = r(ze, true);
                t(ze), t(Q), v((ht) => s(ot, ht), [() => e(T).replace(/^[-*•]\s*/, "")]), c(I, Q);
              }), t(Re), c(B, Re);
            }, tt = (B) => {
              var Re = Um(), I = r(Re, true);
              t(Re), v(() => s(I, e(D)[0])), c(B, Re);
            };
            h(De, (B) => {
              e(F) ? B(qe) : B(tt, -1);
            });
          }
          t(it), Na(it, (B) => l(be, B), () => e(be));
          var Et = a(it, 2);
          {
            var Xe = (B) => {
              var Re = Bm(), I = r(Re, true);
              t(Re), v((T) => {
                Z(Re, "aria-expanded", e(ue)), s(I, T);
              }, [() => e(ue) ? u()("Show less") : u()("Show more")]), g("click", Re, () => l(ue, !e(ue))), c(B, Re);
            };
            h(Et, (B) => {
              e(U) && B(Xe);
            });
          }
          v(() => Le = Me(it, 1, "changelog mt-1.5 break-words text-[12px] leading-[1.65] text-text-secondary svelte-1hwimeg", null, Le, { collapsed: !e(ue), faded: !e(ue) && e(U) })), c($e, me);
        };
        h(ut, ($e) => {
          e(D).length === 0 ? $e(zt) : $e(Kt, -1);
        });
      }
      t(le), v(($e) => s(et, $e), [() => u()("What's new in v{version}", { version: o().software })]), c(Te, le);
    };
    h(Sr, (Te) => {
      var le;
      (le = o()) != null && le.software && Te(ar);
    });
  }
  t(ct), yr(ct, (Te) => {
    var le;
    return (le = xc) == null ? void 0 : le(Te);
  }), t(fe), v((Te, le, q, ne, et, Ke, qt, ut) => {
    s(ee, Te), s(rt, le), s(V, q), s($t, ne), s(ge, et), s(Ve, Ke), s(gt, qt), s(Mr, `${ut ?? ""} `);
  }, [() => u()("Welcome to Madium"), () => u()("Quick actions"), () => u()("Open file\u2026"), () => u()("Install or repair Madium"), () => u()("Appearance & themes"), () => u()("Join the Discord"), () => u()("Recent"), () => u()("Community, updates and support live in the")]), g("click", Rt, function(...Te) {
    var le;
    (le = i.onopen) == null || le.apply(this, Te);
  }), g("click", It, () => {
    var Te;
    return (Te = i.onsetup) == null ? void 0 : Te.call(i);
  }), g("click", bt, () => {
    var Te;
    return (Te = i.onsettings) == null ? void 0 : Te.call(i);
  }), g("click", ke, se), g("click", Qt, se), c(n, fe), Tr(), f();
}
Jr(["click"]);
var qm = p("<span> </span>"), Gm = p('<span class="text-text-muted"> </span>'), Km = p('<span class="text-text-muted"></span>'), Xm = p('<div><span class="text-warning"> </span><span class="text-text-muted"></span><!><span class="text-text-muted">,</span></div>'), Jm = p('<div class="pl-4"></div><span class="text-text-muted"></span>', 1), Qm = p('<button class="cursor-pointer select-none text-text-muted transition-colors hover:text-text-primary"><span class="inline-block w-3 text-center"> </span> </button><!>', 1), Zm = p("<!><!>", 1);
function ul(n, i) {
  Pr(i, true);
  const o = () => _t(Hr, "$t", x), [x, d] = Rr();
  let u = Pa(i, "depth", 3, 0);
  function y(pe) {
    if (typeof pe != "string") return pe;
    const R = pe.trim();
    if (!(R.startsWith("{") && R.endsWith("}") || R.startsWith("[") && R.endsWith("]"))) return pe;
    try {
      const w = JSON.parse(R);
      return w !== null && typeof w == "object" ? w : pe;
    } catch {
      return pe;
    }
  }
  function f(pe) {
    if (pe === null || typeof pe != "object" || Array.isArray(pe)) return null;
    const R = Object.keys(pe);
    if (!R.includes("keys") || !R.every((z) => z === "value" || z === "keys")) return null;
    const j = pe, w = j.keys;
    return w === null || typeof w != "object" ? null : { label: typeof j.value == "string" ? j.value : null, table: w };
  }
  const $ = S(() => y(i.value)), m = S(() => f(e($))), C = S(() => e(m) ? e(m).table : e($)), A = S(() => {
    var pe;
    return ((pe = e(m)) == null ? void 0 : pe.label) ?? null;
  }), N = S(() => e(C) !== null && typeof e(C) == "object"), X = (pe) => /^\d+$/.test(pe), Y = S(() => {
    if (Array.isArray(e(C))) return e(C).map((j, w) => [String(w + 1), j, true]);
    if (!e(N)) return [];
    const pe = [], R = [];
    for (const [j, w] of Object.entries(e(C))) (X(j) ? pe : R).push([j, w, X(j)]);
    return pe.sort((j, w) => Number(j[0]) - Number(w[0])), [...pe, ...R];
  }), D = S(() => e(N) && e(Y).length === 0);
  let F = M(Yr(Pi(() => u() === 0)));
  function K(pe) {
    return typeof pe == "string" ? "text-success" : typeof pe == "number" ? "text-info" : typeof pe == "boolean" ? "text-warning" : "text-text-muted";
  }
  function be(pe) {
    return typeof pe == "string" ? `"${pe}"` : pe == null ? "nil" : String(pe);
  }
  var ue = ca(), U = St(ue);
  {
    var Ae = (pe) => {
      var R = qm(), j = r(R, true);
      t(R), v((w, z) => {
        Me(R, 1, w), s(j, z);
      }, [() => Ws(K(e(C))), () => be(e(C))]), c(pe, R);
    }, Ie = (pe) => {
      var R = Zm(), j = St(R);
      {
        var w = (ae) => {
          var se = Gm(), te = r(se, true);
          t(se), v(() => s(te, `${e(A)} `)), c(ae, se);
        };
        h(j, (ae) => {
          e(A) && ae(w);
        });
      }
      var z = a(j);
      {
        var b = (ae) => {
          var se = Km();
          se.textContent = "{}", c(ae, se);
        }, P = (ae) => {
          var se = Qm(), te = St(se), je = r(te), fe = r(je, true);
          t(je);
          var ct = a(je, 1, true);
          t(te);
          var Oe = a(te);
          {
            var Ye = (at) => {
              var _e = Jm(), O = St(_e);
              Jt(O, 21, () => e(Y), ([re, Ue, st]) => re, (re, Ue) => {
                var st = S(() => Ms(e(Ue), 3));
                let dt = () => e(st)[0], Pe = () => e(st)[1], nt = () => e(st)[2];
                var Pt = Xm(), xe = r(Pt), We = r(xe);
                t(xe);
                var vt = a(xe);
                vt.textContent = " = ";
                var rt = a(vt);
                {
                  let ce = S(() => u() + 1);
                  ul(rt, { get value() {
                    return Pe();
                  }, get depth() {
                    return e(ce);
                  } });
                }
                ga(), t(Pt), v(() => s(We, `[${(nt() ? dt() : `"${dt()}"`) ?? ""}]`)), c(re, Pt);
              }), t(O);
              var ee = a(O);
              ee.textContent = "}", c(at, _e);
            };
            h(Oe, (at) => {
              e(F) && at(Ye);
            });
          }
          v((at) => {
            Z(te, "aria-expanded", e(F)), Z(te, "aria-label", at), s(fe, e(F) ? "\u25BE" : "\u25B8"), s(ct, e(F) ? "{" : "{ \u2026 }");
          }, [() => e(F) ? o()("Collapse table") : o()("Expand table")]), g("click", te, () => l(F, !e(F))), c(ae, se);
        };
        h(z, (ae) => {
          e(D) ? ae(b) : ae(P, -1);
        });
      }
      c(pe, R);
    };
    h(U, (pe) => {
      e(N) ? pe(Ie, -1) : pe(Ae);
    });
  }
  c(n, ue), Tr(), d();
}
Jr(["click"]);
var ef = p('<img alt=""/>'), tf = p('<span class="size-2 shrink-0 rounded-full"></span>'), rf = p('<!> <span class="truncate"> </span>', 1), af = p('<span class="truncate"> </span>'), nf = p('<span class="size-1.5 shrink-0 rounded-full"></span>'), of = p('<span class="shrink-0 tabular-nums text-[11px] text-danger"> </span>'), sf = p('<button role="option"><span class="grid size-5 shrink-0 place-items-center"><!></span> <span class="flex min-w-0 flex-1 flex-col"><span class="flex min-w-0 items-center gap-1.5 text-[12px]"><!> <span class="truncate"> </span></span> <span class="truncate text-[10.5px] text-text-muted"> </span></span> <!> <span class="shrink-0 tabular-nums text-[11px] text-text-muted"> </span> <span class="grid size-3 shrink-0 place-items-center"><!></span></button>'), lf = p('<div class="fixed inset-0 z-[1500]" role="presentation"></div> <div role="listbox" class="fixed z-[1501] flex w-60 flex-col overflow-y-auto rounded-[10px] bg-bg-elevated p-1 ring-1 ring-inset ring-line shadow-[0_10px_36px_rgba(0,0,0,0.5)]"><button role="option"><span class="grid size-5 shrink-0 place-items-center"><!></span> <span class="min-w-0 flex-1 truncate"> </span> <span class="shrink-0 tabular-nums text-[11px] text-text-muted"> </span> <span class="grid size-3 shrink-0 place-items-center"><!></span></button> <div class="my-1 h-px shrink-0 bg-line"></div> <!></div>', 1), cf = p('<button aria-haspopup="listbox"><!> <!></button> <!>', 1);
function df(n, i) {
  Pr(i, true);
  const o = () => _t(Hr, "$t", x), [x, d] = Rr(), u = (z, b = Ja, P = Ja) => {
    var ae = ca(), se = St(ae);
    {
      var te = (Oe) => {
        E(Oe, { name: "apps", size: 12, class: "shrink-0 text-text-muted" });
      }, je = (Oe) => {
        var Ye = ef();
        v(() => {
          Z(Ye, "src", b().avatar), Me(Ye, 1, `${P() ?? ""} shrink-0 rounded-full object-cover`);
        }), $a("error", Ye, () => l(C, new Set(e(C)).add(b().pid), true)), Li(Ye), c(Oe, Ye);
      }, fe = S(() => N(b())), ct = (Oe) => {
        var Ye = tf();
        v(() => Xr(Ye, `background:${b().color ?? ""}`)), c(Oe, Ye);
      };
      h(se, (Oe) => {
        b() ? e(fe) ? Oe(je, 1) : Oe(ct, -1) : Oe(te);
      });
    }
    c(z, ae);
  };
  let y = M(false), f = M(null), $ = M(null), m = M(""), C = M(Yr(/* @__PURE__ */ new Set()));
  const A = S(() => i.value === "all" ? null : i.sources.find((z) => z.pid === i.value) ?? null), N = (z) => !!z.avatar && !e(C).has(z.pid), X = S(() => ["all", ...i.sources.map((z) => z.pid)]);
  function Y(z) {
    return document.body.appendChild(z), { destroy() {
      z.remove();
    } };
  }
  async function D() {
    var ct, Oe;
    if (!e(f)) return;
    const z = e(f).getBoundingClientRect(), b = Math.max(8, Math.min(z.left, window.innerWidth - 248));
    if (l(m, `left:${b}px;top:${z.bottom + 6}px;visibility:hidden`), l(y, true), await so(), !e($)) return;
    const P = Math.min(360, e($).scrollHeight), ae = window.innerHeight - z.bottom - 14, se = z.top - 14, te = ae >= P || se < P && ae >= se, je = Math.max(120, Math.min(360, te ? ae : se));
    l(m, te ? `left:${b}px;top:${z.bottom + 6}px;max-height:${je}px` : `left:${b}px;bottom:${window.innerHeight - z.top + 6}px;max-height:${je}px`, true), await so();
    const fe = Math.max(0, e(X).indexOf(i.value));
    (Oe = (ct = e($)) == null ? void 0 : ct.querySelectorAll("[role=option]")[fe]) == null || Oe.focus();
  }
  function F(z = true) {
    var b;
    l(y, false), z && ((b = e(f)) == null || b.focus());
  }
  function K(z) {
    i.onchange(z), F();
  }
  function be(z) {
    var ae, se, te;
    const b = [...((ae = e($)) == null ? void 0 : ae.querySelectorAll("[role=option]")) ?? []], P = b.indexOf(document.activeElement);
    if (z.key === "ArrowDown" || z.key === "ArrowUp") {
      z.preventDefault();
      const je = z.key === "ArrowDown" ? 1 : -1;
      (se = b[(P + je + b.length) % b.length]) == null || se.focus();
    } else z.key === "Home" || z.key === "End" ? (z.preventDefault(), (te = b[z.key === "Home" ? 0 : b.length - 1]) == null || te.focus()) : z.key === "Escape" ? (z.preventDefault(), z.stopPropagation(), F()) : z.key === "Tab" && F(false);
  }
  var ue = cf(), U = St(ue), Ae = r(U);
  {
    var Ie = (z) => {
      var b = rf(), P = St(b);
      u(P, () => e(A), () => "size-3.5");
      var ae = a(P, 2), se = r(ae, true);
      t(ae), v(() => s(se, e(A).label)), c(z, b);
    }, pe = (z) => {
      var b = af(), P = r(b, true);
      t(b), v((ae) => s(P, ae), [() => o()("All clients")]), c(z, b);
    };
    h(Ae, (z) => {
      e(A) ? z(Ie) : z(pe, -1);
    });
  }
  var R = a(Ae, 2);
  {
    let z = S(() => e(y) ? "rotate-180" : "");
    E(R, { name: "chevron-down", size: 10, get class() {
      return `shrink-0 text-text-muted transition-transform duration-150 ${e(z) ?? ""}`;
    } });
  }
  t(U), Na(U, (z) => l(f, z), () => e(f));
  var j = a(U, 2);
  {
    var w = (z) => {
      var b = lf(), P = St(b);
      yr(P, (re) => Y == null ? void 0 : Y(re));
      var ae = a(P, 2), se = r(ae), te = r(se), je = r(te);
      u(je, () => null, () => ""), t(te);
      var fe = a(te, 2), ct = r(fe, true);
      t(fe);
      var Oe = a(fe, 2), Ye = r(Oe, true);
      t(Oe);
      var at = a(Oe, 2), _e = r(at);
      {
        var O = (re) => {
          E(re, { name: "check", size: 12 });
        };
        h(_e, (re) => {
          i.value === "all" && re(O);
        });
      }
      t(at), t(se);
      var ee = a(se, 4);
      Jt(ee, 17, () => i.sources, (re) => re.pid, (re, Ue) => {
        var st = sf(), dt = r(st), Pe = r(dt);
        u(Pe, () => e(Ue), () => "size-5"), t(dt);
        var nt = a(dt, 2), Pt = r(nt), xe = r(Pt);
        {
          var We = ($t) => {
            var Ct = nf();
            v(() => Xr(Ct, `background:${e(Ue).color ?? ""}`)), c($t, Ct);
          }, vt = S(() => N(e(Ue)));
          h(xe, ($t) => {
            e(vt) && $t(We);
          });
        }
        var rt = a(xe, 2), ce = r(rt, true);
        t(rt), t(Pt);
        var Ut = a(Pt, 2), Rt = r(Ut);
        t(Ut), t(nt);
        var Ge = a(nt, 2);
        {
          var we = ($t) => {
            var Ct = of(), bt = r(Ct, true);
            t(Ct), v((Tt) => {
              Z(Ct, "aria-label", Tt), s(bt, e(Ue).errors);
            }, [() => o()("{count} errors", { count: e(Ue).errors })]), c($t, Ct);
          };
          h(Ge, ($t) => {
            e(Ue).errors > 0 && $t(we);
          });
        }
        var V = a(Ge, 2), yt = r(V, true);
        t(V);
        var It = a(V, 2), er = r(It);
        {
          var Ht = ($t) => {
            E($t, { name: "check", size: 12 });
          };
          h(er, ($t) => {
            i.value === e(Ue).pid && $t(Ht);
          });
        }
        t(It), t(st), v(($t) => {
          Z(st, "aria-selected", i.value === e(Ue).pid), Me(st, 1, `flex items-center gap-2 rounded-md px-2 py-1.5 text-left transition-colors cursor-pointer focus:outline-none focus-visible:bg-bg-active ${i.value === e(Ue).pid ? "text-text-primary" : "text-text-muted hover:text-text-primary"}`), s(ce, e(Ue).label), s(Rt, `${e(Ue).username && e(Ue).username !== e(Ue).label ? `@${e(Ue).username} \xB7 ` : ""}PID #${e(Ue).pid ?? ""}${$t ?? ""}`), s(yt, e(Ue).lines);
        }, [() => e(Ue).running ? "" : ` \xB7 ${o()("Closed")}`]), g("click", st, () => K(e(Ue).pid)), c(re, st);
      }), t(ae), yr(ae, (re) => Y == null ? void 0 : Y(re)), Na(ae, (re) => l($, re), () => e($)), v((re, Ue) => {
        Z(ae, "aria-label", re), Xr(ae, e(m)), Z(se, "aria-selected", i.value === "all"), Me(se, 1, `flex items-center gap-2 rounded-md px-2 py-1.5 text-left text-[12px] transition-colors cursor-pointer focus:outline-none focus-visible:bg-bg-active ${i.value === "all" ? "text-text-primary" : "text-text-muted hover:text-text-primary"}`), s(ct, Ue), s(Ye, i.total);
      }, [() => o()("Console source"), () => o()("All clients")]), g("pointerdown", P, () => F(false)), $a("wheel", P, () => F(false)), g("keydown", ae, be), g("click", se, () => K("all")), wa(3, ae, () => fc), c(z, b);
    };
    h(j, (z) => {
      e(y) && z(w);
    });
  }
  v((z) => {
    Z(U, "aria-expanded", e(y)), Z(U, "aria-label", z), Me(U, 1, `flex h-6 max-w-44 shrink-0 items-center gap-1.5 rounded-md px-2 text-[11.5px] font-medium transition-colors cursor-pointer hover:bg-bg-active hover:text-text-primary ${e(y) ? "bg-bg-active" : ""} ${e(A) ? "text-text-primary" : "text-text-secondary"}`);
  }, [() => o()("Console source")]), g("click", U, () => e(y) ? F() : void D()), c(n, ue), Tr(), d();
}
Jr(["click", "pointerdown", "keydown"]);
var uf = p("<span> </span>"), pf = p('<button class="flex w-full flex-col items-start gap-0.5 rounded-md px-2 py-1.5 text-left transition-colors hover:bg-bg-active cursor-pointer"><span class="flex w-full items-center gap-2"><span class="truncate text-[12.5px] text-text-primary"> </span> <code class="ml-auto shrink-0 rounded bg-bg-base px-1.5 py-px font-mono text-[10.5px] text-text-muted"> </code></span> <span class="text-[11.5px] text-text-muted"> </span></button>'), vf = p('<div class="px-2 pb-1 pt-2 text-[10.5px] font-semibold uppercase tracking-[0.08em] text-text-muted"> </div> <!>', 1), xf = p('<div class="px-2 py-6 text-center text-[12px] text-text-muted"> </div>'), mf = p('<div class="absolute left-0 top-full z-50 mt-1 flex max-h-[min(420px,70vh)] w-[320px] flex-col overflow-hidden rounded-lg bg-bg-elevated shadow-(--shadow-medium) ring-1 ring-inset ring-line"><div class="flex items-center gap-1.5 border-b border-line px-2.5 py-2"><!> <input class="min-w-0 flex-1 bg-transparent text-[12px] text-text-primary placeholder:text-text-muted focus:outline-none"/></div> <div class="min-h-0 flex-1 overflow-y-auto p-1"></div> <div class="border-t border-line px-2.5 py-1.5 text-[11px] text-text-muted"> </div></div>'), ff = p('<div class="relative"><button><!> <!></button> <!></div>');
function _f(n, i) {
  Pr(i, true);
  const o = () => _t(Hr, "$t", x), [x, d] = Rr();
  let u = Pa(i, "disabled", 3, false), y = Pa(i, "compact", 3, false), f = M(false), $ = M(""), m = M(null);
  const C = S(() => {
    const U = e($).trim().toLowerCase(), Ae = (Ie) => !U || [Ie.prefix, Ie.label, Ie.description, o()(Ie.label), o()(Ie.description)].some((pe) => pe.toLowerCase().includes(U));
    return _c.map((Ie) => ({ group: Ie, items: gc.filter((pe) => pe.group === Ie && Ae(pe)) })).filter((Ie) => Ie.items.length);
  });
  function A(U) {
    l(f, false), l($, ""), ft.insert_snippet(U.body);
  }
  function N(U) {
    U.focus();
  }
  xa(() => {
    if (!e(f)) return;
    const U = (Ie) => {
      e(m) && !e(m).contains(Ie.target) && l(f, false);
    }, Ae = (Ie) => {
      Ie.key === "Escape" && l(f, false);
    };
    return window.addEventListener("pointerdown", U, true), window.addEventListener("keydown", Ae), () => {
      window.removeEventListener("pointerdown", U, true), window.removeEventListener("keydown", Ae);
    };
  });
  var X = ff(), Y = r(X), D = r(Y);
  E(D, { name: "sparkles", size: 13 });
  var F = a(D, 2);
  {
    var K = (U) => {
      var Ae = uf(), Ie = r(Ae, true);
      t(Ae), v((pe) => s(Ie, pe), [() => o()("Snippets")]), c(U, Ae);
    };
    h(F, (U) => {
      y() || U(K);
    });
  }
  t(Y), yr(Y, (U, Ae) => {
    var Ie;
    return (Ie = Ka) == null ? void 0 : Ie(U, Ae);
  }, () => y() ? o()("Snippets") : "");
  var be = a(Y, 2);
  {
    var ue = (U) => {
      var Ae = mf(), Ie = r(Ae), pe = r(Ie);
      E(pe, { name: "search", size: 12, class: "shrink-0 text-text-muted" });
      var R = a(pe, 2);
      la(R), yr(R, (b) => N == null ? void 0 : N(b)), Mi(() => ma(R, () => e($), (b) => l($, b))), t(Ie);
      var j = a(Ie, 2);
      Jt(j, 21, () => e(C), (b) => b.group, (b, P) => {
        var ae = vf(), se = St(ae), te = r(se, true);
        t(se);
        var je = a(se, 2);
        Jt(je, 17, () => e(P).items, (fe) => fe.prefix, (fe, ct) => {
          var Oe = pf(), Ye = r(Oe), at = r(Ye), _e = r(at, true);
          t(at);
          var O = a(at, 2), ee = r(O, true);
          t(O), t(Ye);
          var re = a(Ye, 2), Ue = r(re, true);
          t(re), t(Oe), v((st, dt) => {
            s(_e, st), s(ee, e(ct).prefix), s(Ue, dt);
          }, [() => o()(e(ct).label), () => o()(e(ct).description)]), g("click", Oe, () => A(e(ct))), c(fe, Oe);
        }), v((fe) => s(te, fe), [() => o()(e(P).group)]), c(b, ae);
      }, (b) => {
        var P = xf(), ae = r(P, true);
        t(P), v((se) => s(ae, se), [() => o()("No snippets match.")]), c(b, P);
      }), t(j);
      var w = a(j, 2), z = r(w, true);
      t(w), t(Ae), v((b, P) => {
        Z(R, "placeholder", b), s(z, P);
      }, [() => o()("Search snippets\u2026"), () => o()("Tip: type a snippet's name in the editor and pick it from autocomplete.")]), g("keydown", R, (b) => {
        b.key === "Enter" && e(C)[0] && A(e(C)[0].items[0]);
      }), c(U, Ae);
    };
    h(be, (U) => {
      e(f) && U(ue);
    });
  }
  t(X), Na(X, (U) => l(m, U), () => e(m)), v((U) => {
    Y.disabled = u(), Z(Y, "aria-label", U), Z(Y, "aria-expanded", e(f)), Me(Y, 1, `flex h-7 items-center gap-1.5 rounded-md px-2 text-[12px] font-medium transition-colors duration-[120ms] cursor-pointer disabled:pointer-events-none disabled:opacity-35 ${e(f) ? "bg-bg-active text-text-primary" : "text-text-secondary hover:bg-bg-active hover:text-text-primary"}`);
  }, [() => o()("Snippets")]), g("click", Y, () => l(f, !e(f))), c(n, X), Tr(), d();
}
Jr(["click", "keydown"]);
const Cs = "fx-edge-fade", gf = "[data-fx-fade]{--fx-fl:#000;--fx-fr:#000;-webkit-mask-image:linear-gradient(to right,var(--fx-fl) 0,#000 24px,#000 calc(100% - 24px),var(--fx-fr) 100%);mask-image:linear-gradient(to right,var(--fx-fl) 0,#000 24px,#000 calc(100% - 24px),var(--fx-fr) 100%)}[data-fx-fade*=l]{--fx-fl:transparent}[data-fx-fade*=r]{--fx-fr:transparent}";
function bf() {
  if (typeof document > "u" || document.getElementById(Cs)) return;
  const n = document.createElement("style");
  n.id = Cs, n.textContent = gf, document.head.prepend(n);
}
function no(n) {
  let i = false, o = 0, x = null, d = null, u = null;
  const y = () => {
    if (!i) return;
    const N = n.scrollLeft > 1, X = n.scrollLeft + n.clientWidth < n.scrollWidth - 1, Y = (N ? "l" : "") + (X ? "r" : "");
    Y ? n.dataset.fxFade !== Y && (n.dataset.fxFade = Y) : n.dataset.fxFade !== void 0 && delete n.dataset.fxFade;
  }, f = () => {
    o || (o = requestAnimationFrame(() => {
      o = 0, y();
    }));
  }, $ = () => {
    f(), x !== null && clearTimeout(x), x = setTimeout(() => {
      x = null, y();
    }, si.runtime.dur + 30);
  }, m = () => {
    i || (i = true, bf(), n.addEventListener("scroll", f, { passive: true }), typeof ResizeObserver < "u" && (d = new ResizeObserver(f), d.observe(n)), typeof MutationObserver < "u" && (u = new MutationObserver($), u.observe(n, { childList: true, subtree: true, characterData: true })), y());
  }, C = () => {
    i && (i = false, n.removeEventListener("scroll", f), d == null || d.disconnect(), d = null, u == null || u.disconnect(), u = null, o && cancelAnimationFrame(o), o = 0, x !== null && clearTimeout(x), x = null, delete n.dataset.fxFade);
  }, A = Wa.subscribe((N) => N ? m() : C());
  return { destroy() {
    A(), C();
  } };
}
var hf = p('<span class="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-text-primary z-10"></span>'), yf = p('<span class="pointer-events-none absolute inset-y-1 left-0 z-10 w-0.5 rounded-full bg-text-primary"></span>'), wf = p('<span class="absolute inset-x-1 top-0 h-0.5 rounded-full"></span>'), kf = p('<input class="min-w-0 flex-1 rounded bg-bg-elevated px-1 text-[12px] text-text-primary outline-none ring-1 ring-inset ring-line"/>'), $f = p('<span class="min-w-0 flex-1 truncate"> </span>'), zf = p('<span class="pointer-events-none absolute inset-y-1 right-0 z-10 w-0.5 rounded-full bg-text-primary"></span>'), Sf = p('<div role="tab" tabindex="0"><!> <!> <!> <!> <!> <button><!></button> <!></div>'), Cf = p('<input class="w-20 min-w-0 rounded bg-bg-active px-1 text-[12px] text-text-primary outline-none"/>'), Af = p('<span class="max-w-24 truncate"> </span>'), Ef = p('<div role="button" tabindex="0" class="flex h-10 shrink-0 items-center gap-1.5 px-2.5 text-[12px] font-medium cursor-pointer hover:text-text-primary"><span class="size-2 shrink-0 rounded-full"></span> <!> <span class="text-text-muted"> </span> <!></div>'), Mf = p('<span class="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] bg-text-primary z-10"></span>'), Pf = p('<div data-home-tab="" role="tab" tabindex="0"><!> <!> <span class="truncate"> </span> <button><!></button></div>'), Tf = p("<!> <!>", 1), Lf = p('<button class="mx-2 grid size-7 shrink-0 self-center place-items-center rounded text-text-muted hover:text-text-primary cursor-pointer transition-colors"><!></button>'), Rf = p('<div class="relative flex h-9 shrink-0 items-stretch border-b border-line bg-bg-base"><div class="scrollbar-none flex min-w-0 flex-1 items-stretch overflow-x-auto overflow-y-hidden"><!> <!> <!></div> <!> <div class="tab-scrollbar absolute inset-x-0 bottom-0 overflow-x-auto overflow-y-hidden"><div class="h-px"></div></div></div> <!>', 1);
function If(n, i) {
  Pr(i, true);
  const o = () => _t(Wa, "$fx_on", d), x = () => _t(Hr, "$t", d), [d, u] = Rr(), y = (ge, H = Ja, ke = Ja) => {
    var _ = Sf(), L = r(_);
    {
      var Ve = (le) => {
        var q = hf();
        c(le, q);
      };
      h(L, (le) => {
        H().id === e(A) && !m() && !o() && le(Ve);
      });
    }
    var He = a(L, 2);
    {
      var At = (le) => {
        var q = yf();
        c(le, q);
      };
      h(He, (le) => {
        e(Pt) === H().id && e(xe) && le(At);
      });
    }
    var gt = a(He, 2);
    {
      var Fe = (le) => {
        var q = wf();
        v(() => Xr(q, `background:${ke() ?? ""}`)), c(le, q);
      };
      h(gt, (le) => {
        ke() && le(Fe);
      });
    }
    var ve = a(gt, 2);
    {
      let le = S(() => H().primary ? "play" : H().pinned ? "star" : "lua"), q = S(() => H().primary || H().pinned ? "" : H().id === e(A) && !m() ? "opacity-100" : "opacity-70 group-hover:opacity-100");
      E(ve, { get name() {
        return e(le);
      }, size: 13, get class() {
        return `shrink-0 ${e(q) ?? ""}`;
      } });
    }
    var xt = a(ve, 2);
    {
      var Ot = (le) => {
        var q = kf();
        la(q), yr(q, (ne) => fe == null ? void 0 : fe(ne)), Mi(() => ma(q, () => e(w), (ne) => l(w, ne))), g("click", q, (ne) => ne.stopPropagation()), g("keydown", q, (ne) => {
          ne.key === "Enter" ? b() : ne.key === "Escape" && l(j, null);
        }), $a("blur", q, b), c(le, q);
      }, Mr = (le) => {
        var q = $f(), ne = r(q, true);
        t(q), v(() => s(ne, H().name)), g("dblclick", q, () => z(H())), c(le, q);
      };
      h(xt, (le) => {
        e(j) === H().id ? le(Ot) : le(Mr, -1);
      });
    }
    var Qt = a(xt, 2), Sr = r(Qt);
    E(Sr, { name: "x", size: 11 }), t(Qt);
    var ar = a(Qt, 2);
    {
      var Te = (le) => {
        var q = zf();
        c(le, q);
      };
      h(ar, (le) => {
        e(Pt) === H().id && !e(xe) && le(Te);
      });
    }
    t(_), v((le) => {
      Z(_, "data-tab-id", H().id), Me(_, 1, `tab-pill group relative flex h-9 min-w-0 max-w-52 shrink-0 items-center gap-2 px-3 text-[12px] transition-colors cursor-pointer select-none
            ${H().id === e(A) && !m() ? "text-text-primary" : "text-text-muted hover:text-text-primary"}
            ${e(nt) && e(Pe) === H().id ? "opacity-40" : ""}`), Z(_, "aria-selected", H().id === e(A)), Z(_, "title", H().name), Me(Qt, 1, `grid size-4 shrink-0 place-items-center rounded text-text-muted transition-[opacity,color] hover:text-text-primary ${H().id === e(A) && !m() ? "opacity-100" : "opacity-0 group-hover:opacity-100"} cursor-pointer`), Z(Qt, "aria-label", le);
    }, [() => x()("Close tab")]), g("pointerdown", _, (le) => ce(le, H())), g("click", _, () => {
      if (We) {
        We = false;
        return;
      }
      i.onswitch(H());
    }), g("keydown", _, (le) => {
      (le.key === "Enter" || le.key === " ") && i.onswitch(H());
    }), g("mousedown", _, (le) => {
      le.button === 1 && i.onclose(le, H());
    }), g("contextmenu", _, (le) => ct(le, H())), g("pointerdown", Qt, (le) => le.stopPropagation()), g("click", Qt, (le) => i.onclose(le, H())), wa(3, _, () => qs, () => ({ axis: "x" })), c(ge, _);
  }, f = (ge, H = Ja) => {
    var ke = Ef(), _ = r(ke), L = a(_, 2);
    {
      var Ve = (ve) => {
        var xt = Cf();
        la(xt), yr(xt, (Ot) => fe == null ? void 0 : fe(Ot)), Mi(() => ma(xt, () => e(ae), (Ot) => l(ae, Ot))), g("click", xt, (Ot) => Ot.stopPropagation()), g("keydown", xt, (Ot) => {
          Ot.key === "Enter" ? te() : Ot.key === "Escape" && l(P, null);
        }), $a("blur", xt, te), c(ve, xt);
      }, He = (ve) => {
        var xt = Af(), Ot = r(xt, true);
        t(xt), v(() => {
          Xr(xt, `color:${H().color ?? ""}`), s(Ot, H().name);
        }), g("dblclick", xt, () => se(H().id, H().name)), c(ve, xt);
      };
      h(L, (ve) => {
        e(P) === H().id ? ve(Ve) : ve(He, -1);
      });
    }
    var At = a(L, 2), gt = r(At, true);
    t(At);
    var Fe = a(At, 2);
    {
      let ve = S(() => H().collapsed ? "chevron-right" : "chevron-down");
      E(Fe, { get name() {
        return e(ve);
      }, size: 12, class: "text-text-muted" });
    }
    t(ke), v((ve) => {
      Z(ke, "title", H().name), Xr(_, `background:${H().color ?? ""}`), s(gt, ve);
    }, [() => ue(H().id).length]), g("click", ke, () => {
      if (e(P) === H().id) return;
      const ve = ue(H().id), xt = ve.some((Ot) => Ot.id === e(A));
      ft.toggle_group_collapsed(H().id), H().collapsed && !xt && ve.length > 0 && i.onswitch(ve[0]);
    }), g("keydown", ke, (ve) => {
      ve.key === "Enter" && ft.toggle_group_collapsed(H().id);
    }), g("contextmenu", ke, (ve) => Oe(ve, H())), c(ge, ke);
  };
  let $ = Pa(i, "welcome", 3, false), m = Pa(i, "welcomeActive", 3, false), C = M(Yr([])), A = M(null), N = M(Yr([]));
  const X = ft.subscribe((ge) => {
    l(C, ge.files, true), l(A, ge.active, true), l(N, ge.groups, true);
  });
  pn(() => X());
  const Y = ["#C98A8A", "#D9A662", "#8FBF9A", "#8AA8C9", "#B39BC9", "#C9A0B8", "#8FBFB3", "#A8A29A"], D = S(() => `${m() ? "home" : e(A) ?? ""}|${$()}|${e(C).map((ge) => `${ge.id}:${ge.groupId ?? ""}:${ge.pinned ? 1 : 0}`).join(",")}|${e(N).map((ge) => `${ge.id}:${ge.collapsed ? 1 : 0}`).join(",")}`), F = (ge) => m() ? ge.querySelector("[data-home-tab]") : e(A) ? ge.querySelector(`.tab-pill[data-tab-id="${CSS.escape(e(A))}"]:not([inert])`) : null, K = (ge, H) => (H.pinned ? 1 : 0) - (ge.pinned ? 1 : 0), be = S(() => [...e(C)].filter((ge) => !ge.groupId).sort(K)), ue = (ge) => [...e(C)].filter((H) => H.groupId === ge).sort(K);
  let U = M(false), Ae = M(0), Ie = M(0), pe = M(Yr([]));
  function R(ge, H) {
    ge.preventDefault(), ge.stopPropagation(), l(Ae, Math.min(ge.clientX, window.innerWidth - 210), true), l(Ie, Math.min(ge.clientY, window.innerHeight - 280), true), l(pe, H, true), l(U, true);
  }
  let j = M(null), w = M("");
  function z(ge) {
    l(j, ge.id, true), l(w, ge.name, true);
  }
  function b() {
    e(j) && ft.rename_tab(e(j), e(w)), l(j, null);
  }
  let P = M(null), ae = M("");
  function se(ge, H) {
    l(P, ge, true), l(ae, H, true);
  }
  function te() {
    e(P) && ft.rename_group(e(P), e(ae).trim() || "Group"), l(P, null);
  }
  function je(ge) {
    const H = Y[e(N).length % Y.length], ke = ft.create_group("Group", H);
    ft.set_tab_group(ge.id, ke), se(ke, "Group");
  }
  function fe(ge) {
    ge.focus(), ge.select();
  }
  function ct(ge, H) {
    const ke = [...e(N).map((Ve) => ({ label: Ve.name, swatch: Ve.color, action: () => ft.set_tab_group(H.id, Ve.id) })), { separator: true }, { label: "New group\u2026", icon: "folder-plus", action: () => je(H) }], _ = [{ label: "Scripts", icon: "folder", action: () => ft.save_to_dir(H.id, "Scripts") }, { label: "Workspace", icon: "folder", action: () => ft.save_to_dir(H.id, "Workspace") }, { label: "Auto Execute", icon: "folder", action: () => ft.save_to_dir(H.id, "AutoExecute") }], L = [{ label: "Rename\u2026", icon: "pencil", action: () => z(H) }, { label: H.primary ? "Remove primary" : "Set as primary", icon: "play", action: () => ft.set_primary(H.id) }, { label: H.pinned ? "Unpin tab" : "Pin tab", icon: "pin", action: () => ft.toggle_pin(H.id) }, { separator: true }, { label: "Save to folder", icon: "save", submenu: _ }, { label: "Add to group", icon: "folder", submenu: ke }];
    H.groupId && L.push({ label: "Remove from group", action: () => ft.set_tab_group(H.id, null) }), L.push({ separator: true }, { label: "Close tab", icon: "x", danger: true, action: () => i.onclose(ge, H) }), R(ge, L);
  }
  function Oe(ge, H) {
    const ke = Y.map((L) => ({ label: L, swatch: L, action: () => ft.recolor_group(H.id, L) })), _ = [{ label: H.collapsed ? "Expand" : "Collapse", icon: H.collapsed ? "chevron-down" : "chevron-up", action: () => ft.toggle_group_collapsed(H.id) }, { label: "Rename\u2026", icon: "pencil", action: () => se(H.id, H.name) }, { label: "Recolor", icon: "palette", submenu: ke }, { separator: true }, { label: "Delete group", icon: "trash", danger: true, action: () => ft.delete_group(H.id) }];
    R(ge, _);
  }
  let Ye, at, _e, O = false, ee = M(false);
  function re() {
    !Ye || !_e || (_e.style.width = Ye.scrollWidth + "px", l(ee, Ye.scrollWidth > Ye.clientWidth));
  }
  xa(() => {
    e(C).length, e(N).length, re();
  }), xa(() => (window.addEventListener("resize", re), () => window.removeEventListener("resize", re)));
  function Ue() {
    O || (O = true, at.scrollLeft = Ye.scrollLeft, O = false);
  }
  function st() {
    O || (O = true, Ye.scrollLeft = at.scrollLeft, O = false);
  }
  function dt(ge) {
    Math.abs(ge.deltaY) <= Math.abs(ge.deltaX) || (ge.preventDefault(), Ye.scrollLeft += ge.deltaY);
  }
  let Pe = M(null), nt = M(false), Pt = M(null), xe = M(true), We = false, vt = 0, rt = null;
  function ce(ge, H) {
    ge.button !== 0 || e(j) === H.id || (l(Pe, H.id, true), l(nt, false), vt = ge.clientX, rt = ge.currentTarget, rt.setPointerCapture(ge.pointerId), window.addEventListener("pointermove", Ut), window.addEventListener("pointerup", Ge), window.addEventListener("pointercancel", Ge));
  }
  function Ut(ge) {
    if (e(Pe)) {
      if (!e(nt)) {
        if (Math.abs(ge.clientX - vt) < 6) return;
        l(nt, true), document.body.style.cursor = "grabbing", document.body.style.userSelect = "none";
      }
      Rt(ge.clientX);
    }
  }
  function Rt(ge) {
    const H = Array.from(document.querySelectorAll(".tab-pill"));
    l(Pt, null);
    for (const _ of H) {
      const L = _.getBoundingClientRect();
      if (ge < L.left + L.width / 2) {
        const Ve = _.dataset.tabId ?? null;
        Ve && Ve !== e(Pe) && (l(Pt, Ve, true), l(xe, true));
        return;
      }
    }
    const ke = H[H.length - 1];
    if (ke) {
      const _ = ke.dataset.tabId ?? null;
      _ && _ !== e(Pe) && (l(Pt, _, true), l(xe, false));
    }
  }
  function Ge() {
    window.removeEventListener("pointermove", Ut), window.removeEventListener("pointerup", Ge), window.removeEventListener("pointercancel", Ge), document.body.style.cursor = "", document.body.style.userSelect = "", e(nt) && e(Pe) && e(Pt) && (ft.reorder_tab(e(Pe), e(Pt), e(xe)), We = true), l(Pe, null), l(nt, false), l(Pt, null);
  }
  var we = Rf(), V = St(we), yt = r(V), It = r(yt);
  {
    var er = (ge) => {
      var H = Pf(), ke = r(H);
      {
        var _ = (Fe) => {
          var ve = Mf();
          c(Fe, ve);
        };
        h(ke, (Fe) => {
          m() && !o() && Fe(_);
        });
      }
      var L = a(ke, 2);
      E(L, { name: "house", size: 13, class: "shrink-0" });
      var Ve = a(L, 2), He = r(Ve, true);
      t(Ve);
      var At = a(Ve, 2), gt = r(At);
      E(gt, { name: "x", size: 11 }), t(At), t(H), v((Fe, ve, xt) => {
        Z(H, "aria-selected", m()), Z(H, "title", Fe), Me(H, 1, `group relative flex h-9 shrink-0 items-center gap-2 px-3 text-[12px] transition-colors cursor-pointer
                        ${m() ? "text-text-primary" : "text-text-muted hover:text-text-primary"}`), s(He, ve), Me(At, 1, `grid size-4 shrink-0 place-items-center rounded text-text-muted transition-[opacity,color] hover:text-text-primary ${e(C).length > 0 ? "opacity-100" : "opacity-0 pointer-events-none"} cursor-pointer`), Z(At, "aria-label", xt);
      }, [() => x()("Home"), () => x()("Home"), () => x()("Close home tab")]), g("click", H, () => {
        var Fe;
        return (Fe = i.onwelcome) == null ? void 0 : Fe.call(i);
      }), g("mousedown", H, (Fe) => {
        var ve;
        Fe.button === 1 && (Fe.preventDefault(), (ve = i.onclosewelcome) == null || ve.call(i));
      }), g("keydown", H, (Fe) => {
        var ve;
        (Fe.key === "Enter" || Fe.key === " ") && ((ve = i.onwelcome) == null || ve.call(i));
      }), g("click", At, (Fe) => {
        var ve;
        Fe.stopPropagation(), (ve = i.onclosewelcome) == null || ve.call(i);
      }), c(ge, H);
    };
    h(It, (ge) => {
      $() && ge(er);
    });
  }
  var Ht = a(It, 2);
  Jt(Ht, 17, () => e(be), (ge) => ge.id, (ge, H) => {
    y(ge, () => e(H), () => null);
  });
  var $t = a(Ht, 2);
  Jt($t, 17, () => e(N), (ge) => ge.id, (ge, H) => {
    var ke = Tf(), _ = St(ke);
    f(_, () => e(H));
    var L = a(_, 2);
    {
      var Ve = (At) => {
        var gt = ca(), Fe = St(gt);
        Jt(Fe, 17, () => ue(e(H).id).filter((ve) => ve.id === e(A)), (ve) => ve.id, (ve, xt) => {
          y(ve, () => e(xt), () => e(H).color);
        }), c(At, gt);
      }, He = (At) => {
        var gt = ca(), Fe = St(gt);
        Jt(Fe, 17, () => ue(e(H).id), (ve) => ve.id, (ve, xt) => {
          y(ve, () => e(xt), () => e(H).color);
        }), c(At, gt);
      };
      h(L, (At) => {
        e(H).collapsed ? At(Ve) : At(He, -1);
      });
    }
    c(ge, ke);
  }), t(yt), Na(yt, (ge) => Ye = ge, () => Ye), yr(yt, (ge, H) => ya == null ? void 0 : ya(ge, H), () => ({ kind: "line", key: e(D), find: F })), yr(yt, (ge) => no == null ? void 0 : no(ge));
  var Ct = a(yt, 2);
  Er(Ct, { label: "New script", children: (ge, H) => {
    var ke = Lf(), _ = r(ke);
    E(_, { name: "plus", size: 13 }), t(ke), g("click", ke, function(...L) {
      var Ve;
      (Ve = i.onnew) == null || Ve.apply(this, L);
    }), c(ge, ke);
  }, $$slots: { default: true } });
  var bt = a(Ct, 2), Tt = r(bt);
  Na(Tt, (ge) => _e = ge, () => _e), t(bt), Na(bt, (ge) => at = ge, () => at), t(V);
  var Vt = a(V, 2);
  Ri(Vt, { get open() {
    return e(U);
  }, get x() {
    return e(Ae);
  }, get y() {
    return e(Ie);
  }, get items() {
    return e(pe);
  }, onclose: () => l(U, false) }), v(() => Xr(bt, `height:${e(ee) ? "5px" : "0px"};transition:height 0.15s`)), $a("wheel", yt, dt), $a("scroll", yt, Ue), $a("scroll", bt, st), c(n, we), Tr(), u();
}
Jr(["pointerdown", "click", "keydown", "mousedown", "contextmenu", "dblclick"]);
var Nf = p('<button type="button"> </button>'), jf = p('<nav class="flex h-full min-w-0 items-center gap-0.5 overflow-hidden"></nav> <!>', 1);
function Ff(n, i) {
  Pr(i, true);
  const o = () => _t(Hr, "$t", x), [x, d] = Rr();
  let u = M(null), y = M(0), f = M(0), $ = M(Yr([]));
  function m(F, K) {
    var U;
    F.stopPropagation();
    const ue = F.currentTarget.getBoundingClientRect();
    l(u, e(u) === K ? null : K, true), l(y, ue.left, true), l(f, ue.bottom + 2), l($, ((U = i.menus[K]) == null ? void 0 : U.items) ?? [], true);
  }
  function C(F, K) {
    var U;
    if (e(u) === null || e(u) === K) return;
    const ue = F.currentTarget.getBoundingClientRect();
    l(u, K, true), l(y, ue.left, true), l(f, ue.bottom + 2), l($, ((U = i.menus[K]) == null ? void 0 : U.items) ?? [], true);
  }
  function A() {
    l(u, null);
  }
  function N(F) {
    F.stopPropagation();
  }
  var X = jf(), Y = St(X);
  Jt(Y, 23, () => i.menus, (F) => F.label, (F, K, be) => {
    var ue = Nf(), U = r(ue, true);
    t(ue), v((Ae) => {
      Me(ue, 1, `flex h-7 items-center rounded px-2 text-[12px] text-text-muted transition-colors hover:bg-bg-active hover:text-text-primary cursor-pointer ${e(u) === e(be) ? "bg-bg-active text-text-primary" : ""}`), s(U, Ae);
    }, [() => o()(e(K).label)]), g("click", ue, (Ae) => m(Ae, e(be))), g("dblclick", ue, N), $a("mouseenter", ue, (Ae) => C(Ae, e(be))), c(F, ue);
  }), t(Y);
  var D = a(Y, 2);
  {
    let F = S(() => e(u) !== null);
    Ri(D, { get open() {
      return e(F);
    }, get x() {
      return e(y);
    }, get y() {
      return e(f);
    }, get items() {
      return e($);
    }, onclose: A });
  }
  v((F) => Z(Y, "aria-label", F), [() => o()("Application menu")]), c(n, X), Tr(), d();
}
Jr(["click", "dblclick"]);
var Of = p("<button><!> <span> </span></button>"), Df = p('<div class="absolute left-1/2 top-10 z-[80] w-[560px] max-w-[calc(100vw-24px)] -translate-x-1/2 overflow-hidden rounded-[8px] bg-bg-elevated text-text-secondary shadow-[0_16px_48px_rgba(0,0,0,0.45)] ring-1 ring-inset ring-line" role="dialog" tabindex="-1"><div class="flex h-8 items-center border-b border-line/60 px-2"><div class="w-8"></div> <div class="flex-1 text-center text-[12.5px] font-medium text-text-secondary"> </div> <button class="grid size-7 place-items-center rounded text-text-muted hover:bg-bg-active hover:text-text-primary cursor-pointer"><!></button> <button class="grid size-7 place-items-center rounded text-text-muted hover:bg-bg-active hover:text-text-primary cursor-pointer"><!></button></div> <div class="p-1.5"><div class="overflow-hidden rounded-[5px]"><button><!> <span class="flex-1"> </span> <span class="text-[11px] opacity-75"> </span></button> <button><!> <span class="flex-1"> </span> <span class="rounded bg-bg-base/70 px-1.5 py-0.5 font-mono text-[10.5px] text-text-muted">Ctrl + B</span></button> <button><!> <span class="flex-1"> </span> <span class="rounded bg-bg-base/70 px-1.5 py-0.5 font-mono text-[10.5px] text-text-muted">Ctrl + Shift + E</span></button> <button><!> <span class="flex-1"> </span> <span class="rounded bg-bg-base/70 px-1.5 py-0.5 font-mono text-[10.5px] text-text-muted">Ctrl + `</span></button> <button><!> <span class="flex-1"> </span></button></div> <div class="my-1 h-px bg-line/60"></div> <div class="grid grid-cols-[1fr_auto] items-center"><div><button><!> <span> </span></button> <button><!> <span> </span></button></div> <span class="px-2 text-[11px] text-text-muted"> </span></div> <div class="my-1 h-px bg-line/60"></div> <div class="grid grid-cols-[1fr_auto] items-center"><div></div> <span class="px-2 text-[11px] text-text-muted"> </span></div> <div class="my-1 h-px bg-line/60"></div> <button><!> <span class="flex-1"> </span> <span class="rounded bg-bg-base/70 px-1.5 py-0.5 font-mono text-[10.5px] text-text-muted">F11</span></button> <button><!> <span class="flex-1"> </span> <span class="rounded bg-bg-base/70 px-1.5 py-0.5 font-mono text-[10.5px] text-text-muted">Ctrl + K Z</span></button></div></div>');
function Uf(n, i) {
  Pr(i, true);
  const o = () => _t(Hr, "$t", x), [x, d] = Rr();
  function u(X) {
    X.stopPropagation();
  }
  function y() {
    i.open && i.onclose();
  }
  const f = "bg-bg-active text-text-primary hover:bg-bg-active hover:text-text-primary", $ = "text-text-secondary", m = [{ label: "Left", value: "left" }, { label: "Right", value: "right" }, { label: "Center", value: "center" }, { label: "Justify", value: "justify" }];
  var C = ca();
  $a("mousedown", Wl, y);
  var A = St(C);
  {
    var N = (X) => {
      var Y = Df(), D = r(Y), F = a(r(D), 2), K = r(F, true);
      t(F);
      var be = a(F, 2), ue = r(be);
      E(ue, { name: "refresh", size: 13 }), t(be);
      var U = a(be, 2), Ae = r(U);
      E(Ae, { name: "x", size: 13 }), t(U), t(D);
      var Ie = a(D, 2), pe = r(Ie), R = r(pe), j = r(R);
      {
        let ke = S(() => i.showMenuBar ? "check" : "layout-menu");
        E(j, { get name() {
          return e(ke);
        }, size: 14 });
      }
      var w = a(j, 2), z = r(w, true);
      t(w);
      var b = a(w, 2), P = r(b, true);
      t(b), t(R);
      var ae = a(R, 2), se = r(ae);
      {
        let ke = S(() => i.showActivityBar ? "check" : "layout-navbar");
        E(se, { get name() {
          return e(ke);
        }, size: 14 });
      }
      var te = a(se, 2), je = r(te, true);
      t(te), ga(2), t(ae);
      var fe = a(ae, 2), ct = r(fe);
      {
        let ke = S(() => i.showExplorer ? "check" : "layout-sidebar");
        E(ct, { get name() {
          return e(ke);
        }, size: 14 });
      }
      var Oe = a(ct, 2), Ye = r(Oe, true);
      t(Oe), ga(2), t(fe);
      var at = a(fe, 2), _e = r(at);
      {
        let ke = S(() => i.showPanel ? "check" : "layout-panel");
        E(_e, { get name() {
          return e(ke);
        }, size: 14 });
      }
      var O = a(_e, 2), ee = r(O, true);
      t(O), ga(2), t(at);
      var re = a(at, 2), Ue = r(re);
      {
        let ke = S(() => i.showStatusBar ? "check" : "statusbar");
        E(Ue, { get name() {
          return e(ke);
        }, size: 14 });
      }
      var st = a(Ue, 2), dt = r(st, true);
      t(st), t(re), t(pe);
      var Pe = a(pe, 4), nt = r(Pe), Pt = r(nt), xe = r(Pt);
      {
        let ke = S(() => i.sidebarPosition === "left" ? "check" : "layout-sidebar");
        E(xe, { get name() {
          return e(ke);
        }, size: 14 });
      }
      var We = a(xe, 2), vt = r(We, true);
      t(We), t(Pt);
      var rt = a(Pt, 2), ce = r(rt);
      {
        let ke = S(() => i.sidebarPosition === "right" ? "check" : "layout-sidebar");
        E(ce, { get name() {
          return e(ke);
        }, size: 14 });
      }
      var Ut = a(ce, 2), Rt = r(Ut, true);
      t(Ut), t(rt), t(nt);
      var Ge = a(nt, 2), we = r(Ge, true);
      t(Ge), t(Pe);
      var V = a(Pe, 4), yt = r(V);
      Jt(yt, 21, () => m, (ke) => ke.value, (ke, _) => {
        var L = Of(), Ve = r(L);
        {
          let gt = S(() => i.panelAlignment === e(_).value ? "check" : "layout-panel");
          E(Ve, { get name() {
            return e(gt);
          }, size: 14 });
        }
        var He = a(Ve, 2), At = r(He, true);
        t(He), t(L), v((gt) => {
          Me(L, 1, `flex h-7 w-full items-center gap-2 px-2 text-left text-[12.5px] transition-colors cursor-pointer hover:bg-bg-active/70 hover:text-text-primary ${i.panelAlignment === e(_).value ? f : $}`), s(At, gt);
        }, [() => o()(e(_).label)]), g("click", L, () => i.onsetpanelalignment(e(_).value)), c(ke, L);
      }), t(yt);
      var It = a(yt, 2), er = r(It, true);
      t(It), t(V);
      var Ht = a(V, 4), $t = r(Ht);
      {
        let ke = S(() => i.fullscreen ? "check" : "fullscreen");
        E($t, { get name() {
          return e(ke);
        }, size: 14 });
      }
      var Ct = a($t, 2), bt = r(Ct, true);
      t(Ct), ga(2), t(Ht);
      var Tt = a(Ht, 2);
      Me(Tt, 1, "flex h-7 w-full items-center gap-2 px-2 text-left text-[12.5px] transition-colors cursor-pointer hover:bg-bg-active/70 hover:text-text-primary text-text-secondary");
      var Vt = r(Tt);
      E(Vt, { name: "zen", size: 14 });
      var ge = a(Vt, 2), H = r(ge, true);
      t(ge), ga(2), t(Tt), t(Ie), t(Y), v((ke, _, L, Ve, He, At, gt, Fe, ve, xt, Ot, Mr, Qt, Sr, ar, Te) => {
        Z(Y, "aria-label", ke), s(K, _), Z(be, "aria-label", L), Z(U, "aria-label", Ve), Me(R, 1, `flex h-7 w-full items-center gap-2 px-2 text-left text-[12.5px] transition-colors cursor-pointer hover:bg-bg-active/70 hover:text-text-primary ${i.showMenuBar ? f : $}`), s(z, He), s(P, At), Me(ae, 1, `flex h-7 w-full items-center gap-2 px-2 text-left text-[12.5px] transition-colors cursor-pointer hover:bg-bg-active/70 hover:text-text-primary ${i.showActivityBar ? f : $}`), s(je, gt), Me(fe, 1, `flex h-7 w-full items-center gap-2 px-2 text-left text-[12.5px] transition-colors cursor-pointer hover:bg-bg-active/70 hover:text-text-primary ${i.showExplorer ? f : $}`), s(Ye, Fe), Me(at, 1, `flex h-7 w-full items-center gap-2 px-2 text-left text-[12.5px] transition-colors cursor-pointer hover:bg-bg-active/70 hover:text-text-primary ${i.showPanel ? f : $}`), s(ee, ve), Me(re, 1, `flex h-7 w-full items-center gap-2 px-2 text-left text-[12.5px] transition-colors cursor-pointer hover:bg-bg-active/70 hover:text-text-primary ${i.showStatusBar ? f : $}`), s(dt, xt), Me(Pt, 1, `flex h-7 w-full items-center gap-2 px-2 text-left text-[12.5px] transition-colors cursor-pointer hover:bg-bg-active/70 hover:text-text-primary ${i.sidebarPosition === "left" ? f : $}`), s(vt, Ot), Me(rt, 1, `flex h-7 w-full items-center gap-2 px-2 text-left text-[12.5px] transition-colors cursor-pointer hover:bg-bg-active/70 hover:text-text-primary ${i.sidebarPosition === "right" ? f : $}`), s(Rt, Mr), s(we, Qt), s(er, Sr), Me(Ht, 1, `flex h-7 w-full items-center gap-2 px-2 text-left text-[12.5px] transition-colors cursor-pointer hover:bg-bg-active/70 hover:text-text-primary ${i.fullscreen ? f : $}`), s(bt, ar), s(H, Te);
      }, [() => o()("Customize Layout"), () => o()("Customize Layout"), () => o()("Restore default layout"), () => o()("Close layout popup"), () => o()("Menu Bar"), () => o()("Visibility"), () => o()("Activity Bar"), () => o()("Primary Side Bar"), () => o()("Panel"), () => o()("Status Bar"), () => o()("Left"), () => o()("Right"), () => o()("Primary Side Bar Position"), () => o()("Panel Alignment"), () => o()("Full Screen"), () => o()("Zen Mode")]), g("mousedown", Y, u), g("click", be, function(...ke) {
        var _;
        (_ = i.onrestoredefaults) == null || _.apply(this, ke);
      }), g("click", U, function(...ke) {
        var _;
        (_ = i.onclose) == null || _.apply(this, ke);
      }), g("click", R, function(...ke) {
        var _;
        (_ = i.ontogglemenubar) == null || _.apply(this, ke);
      }), g("click", ae, function(...ke) {
        var _;
        (_ = i.ontoggleactivitybar) == null || _.apply(this, ke);
      }), g("click", fe, function(...ke) {
        var _;
        (_ = i.ontoggleexplorer) == null || _.apply(this, ke);
      }), g("click", at, function(...ke) {
        var _;
        (_ = i.ontogglepanel) == null || _.apply(this, ke);
      }), g("click", re, function(...ke) {
        var _;
        (_ = i.ontogglestatusbar) == null || _.apply(this, ke);
      }), g("click", Pt, () => i.onsetsidebarposition("left")), g("click", rt, () => i.onsetsidebarposition("right")), g("click", Ht, function(...ke) {
        var _;
        (_ = i.ontogglefullscreen) == null || _.apply(this, ke);
      }), g("click", Tt, function(...ke) {
        var _;
        (_ = i.onzenmode) == null || _.apply(this, ke);
      }), c(X, Y);
    };
    h(A, (X) => {
      i.open && X(N);
    });
  }
  c(n, C), Tr(), d();
}
Jr(["mousedown", "click"]);
var Bf = p("<!> ", 1), Wf = p('<span class="tabular-nums svelte-zz133y"> </span>'), Yf = p('<span class="truncate opacity-60 svelte-zz133y"> </span>'), Hf = p('<div class="mt-3 flex flex-col gap-1.5"><div class="flex items-center justify-between gap-3 text-[11px] text-text-muted"><span class="flex min-w-0 items-center gap-1.5 truncate svelte-zz133y"><!> <!></span> <span class="shrink-0 tabular-nums svelte-zz133y"> </span></div> <div class="h-1 w-full overflow-hidden rounded-full bg-text-primary/10"><div class="h-full rounded-full bg-text-primary transition-[width] duration-150"></div></div></div>'), Vf = p('<span class="rounded-full bg-success-soft px-1.5 py-px text-[10px] font-medium text-success svelte-zz133y"> </span>'), qf = p('<button class="shrink-0 rounded-md px-2 py-1 text-[11.5px] font-medium text-text-muted transition-colors hover:bg-text-primary/[0.06] hover:text-text-primary cursor-pointer disabled:pointer-events-none disabled:opacity-40"> </button>'), Gf = p('<div class="flex items-center gap-3 rounded-xl bg-text-primary/[0.04] p-3 ring-1 ring-inset ring-text-primary/[0.07]"><div class="grid size-9 shrink-0 place-items-center rounded-lg bg-text-primary/[0.06]"><img alt=""/></div> <div class="min-w-0 flex-1"><div class="flex items-center gap-2"><span class="text-[12.5px] font-medium text-text-primary svelte-zz133y"> </span> <!></div> <div class="mt-0.5 flex min-w-0 items-center gap-1.5 text-[11px] text-text-muted"><span class="shrink-0 font-mono text-text-secondary svelte-zz133y"> </span> <span class="truncate svelte-zz133y"> </span></div></div> <!></div>'), Kf = p('<span class="text-text-primary/20">|</span> <span> <span class="font-medium text-text-secondary"> </span></span>', 1), Xf = p('<span class="rounded-full bg-warning-soft px-1.5 py-px text-[10px] font-medium text-warning"> </span>'), Jf = p('<li><button type="button"><span class="h-[3px] w-full overflow-hidden rounded-full bg-text-primary/10"><span></span></span> <span><!> </span></button></li>'), Qf = p('<div class="rounded-xl p-3 ring-1 ring-inset ring-text-primary/[0.07]"><div class="flex items-center justify-between gap-3"><div class="min-w-0"><p class="text-[12px] font-medium text-text-primary"> </p> <p class="mt-0.5 text-[11.5px] text-text-muted"> </p></div> <button class="flex h-8 shrink-0 items-center gap-1.5 rounded-md bg-text-primary/[0.06] px-3 text-[12px] font-medium text-text-primary transition-colors hover:bg-text-primary/[0.1] cursor-pointer disabled:pointer-events-none disabled:opacity-50"><!> </button></div> <!></div>'), Zf = p("<!> <!>", 1), e_ = p('<div class="rounded-xl bg-warning-soft p-3 ring-1 ring-inset ring-warning/20"><div class="flex items-center justify-between gap-3"><div class="min-w-0"><p class="flex items-center gap-1.5 text-[12px] font-medium text-warning"><!> </p> <p class="mt-0.5 text-[11.5px] text-text-muted"> </p></div> <button class="flex h-8 shrink-0 items-center gap-1.5 rounded-md bg-text-primary px-3 text-[12px] font-medium text-bg-base transition-[filter] hover:brightness-95 cursor-pointer disabled:pointer-events-none disabled:opacity-50"><!> </button></div> <!></div>'), t_ = p('<span class="size-1.5 rounded-full bg-text-primary/20"></span>'), r_ = p('<span class="font-mono text-[11px] tabular-nums text-text-muted"> </span>'), a_ = p('<span class="truncate font-mono text-[10.5px] text-text-muted"> </span>'), n_ = p('<div class="ml-[26px] flex flex-col gap-1"><div class="h-1 overflow-hidden rounded-full bg-text-primary/10"><div class="h-full rounded-full bg-text-primary transition-[width] duration-150"></div></div> <!></div>'), i_ = p('<li class="flex flex-col gap-1.5"><div class="flex items-center gap-2.5 text-[12px]"><span class="grid size-4 shrink-0 place-items-center"><!></span> <span> </span> <!></div> <!></li>'), o_ = p('<ul class="flex flex-col gap-2 rounded-xl px-3.5 py-2.5 ring-1 ring-inset ring-text-primary/[0.07]"></ul>'), s_ = p('<ul class="flex flex-col gap-1 px-1 text-[11.5px] text-text-muted"><li class="flex items-center gap-2"><!> </li> <li class="flex items-center gap-2"><!> </li> <li class="flex items-center gap-2"><!> </li></ul>'), l_ = p("<!> <!> <!>", 1), c_ = p('<p class="mt-0.5 truncate text-[11.5px] leading-snug text-text-muted"> </p>'), d_ = p('<li><!> <div class="min-w-0 flex-1"><span> </span> <!></div></li>'), u_ = p('<ul class="grid grid-cols-2 gap-1.5"></ul>'), p_ = p('<div class="mt-2.5 flex items-start gap-2 rounded-lg bg-danger-soft px-2.5 py-2 text-[12px] text-danger ring-1 ring-inset ring-danger/20" role="alert"><!> <span class="line-clamp-2 min-w-0 flex-1 leading-snug"> </span></div>'), v_ = p('<span class="min-w-0 flex-1 truncate text-text-muted"> </span>'), x_ = p('<span class="flex-1"></span>'), m_ = p('<div class="relative mx-7 flex shrink-0 items-center gap-2 border-t border-text-primary/[0.06] pt-3 text-[11.5px]"><!> <span class="shrink-0 font-medium text-text-secondary"> </span> <!></div>'), f_ = p('<button class="flex h-9 items-center gap-1.5 rounded-lg px-3 text-[12.5px] font-medium text-text-secondary transition-colors hover:bg-text-primary/[0.06] hover:text-text-primary cursor-pointer disabled:pointer-events-none disabled:opacity-40"><!> </button>'), __ = p('<button class="btn-primary svelte-zz133y"> <!></button>'), g_ = p('<button class="btn-primary svelte-zz133y"><!> </button>'), b_ = p('<button class="btn-secondary svelte-zz133y"><!> </button> <!>', 1), h_ = p('<button class="btn-secondary svelte-zz133y"> <!></button>'), y_ = p('<!> <button class="btn-primary svelte-zz133y"><!> </button>', 1), w_ = p('<button class="btn-secondary svelte-zz133y"><!> </button> <button class="btn-primary svelte-zz133y"><!> </button>', 1), k_ = p('<div class="setup-glow svelte-zz133y" aria-hidden="true"><span class="glow-a svelte-zz133y"></span> <span class="glow-b svelte-zz133y"></span></div> <header class="relative shrink-0 px-7 pt-6"><div class="flex items-start justify-between gap-4"><div><h2 class="text-[24px] font-semibold leading-tight tracking-[-0.02em] text-text-primary"> </h2> <p class="mt-1 flex items-center gap-2 text-[12.5px] text-text-muted"><span> </span> <!> <!></p></div> <button class="-mr-2 grid size-8 place-items-center rounded-md text-text-muted transition-colors hover:bg-text-primary/[0.06] hover:text-text-primary cursor-pointer"><!></button></div> <ol class="mt-4 grid grid-cols-3 gap-2"></ol></header> <div class="relative flex min-h-0 flex-1 flex-col overflow-hidden px-7 pt-5"><div class="flex items-center gap-4"><div><!></div> <div class="min-w-0"><h3 class="text-[16px] font-semibold tracking-[-0.01em] text-text-primary"> </h3> <p class="mt-0.5 text-[12px] leading-snug text-text-muted"> </p></div></div> <div class="mt-4 flex flex-col gap-2.5"><!></div> <!></div> <!> <footer class="relative flex shrink-0 items-center gap-2 px-7 pt-3 pb-5"><!> <div class="ml-auto flex items-center gap-2"><!></div></footer>', 1);
function $_(n, i) {
  Pr(i, true);
  const o = () => _t(ue, "$install_health", A), x = () => _t(U, "$install_current", A), d = () => _t(be, "$patch_state", A), u = () => _t(pe, "$supported", A), y = () => _t(R, "$download_state", A), f = () => _t(Hr, "$t", A), $ = () => _t(Ae, "$install_busy", A), m = () => _t(j, "$release", A), C = () => _t(Ie, "$install_launching", A), [A, N] = Rr(), X = (xe) => {
    var We = ca(), vt = St(We);
    {
      var rt = (ce) => {
        var Ut = Hf(), Rt = r(Ut), Ge = r(Rt), we = r(Ge);
        {
          var V = (Tt) => {
            var Vt = Bf(), ge = St(Vt);
            vr(ge, { size: 10 });
            var H = a(ge);
            v((ke) => s(H, ` ${ke ?? ""}`), [() => f()("Extracting\u2026")]), c(Tt, Vt);
          }, yt = (Tt) => {
            var Vt = Wf(), ge = r(Vt);
            t(Vt), v((H, ke) => s(ge, `${H ?? ""} / ${ke ?? ""} MB`), [() => (y().downloaded / 1048576).toFixed(1), () => (y().total / 1048576).toFixed(1)]), c(Tt, Vt);
          };
          h(we, (Tt) => {
            y().phase === "extract" ? Tt(V) : Tt(yt, -1);
          });
        }
        var It = a(we, 2);
        {
          var er = (Tt) => {
            var Vt = Yf(), ge = r(Vt);
            t(Vt), v(() => s(ge, `\xB7 ${y().package ?? ""}`)), c(Tt, Vt);
          };
          h(It, (Tt) => {
            y().package && Tt(er);
          });
        }
        t(Ge);
        var Ht = a(Ge, 2), $t = r(Ht);
        t(Ht), t(Rt);
        var Ct = a(Rt, 2), bt = r(Ct);
        t(Ct), t(Ut), v((Tt, Vt) => {
          s($t, `${Tt ?? ""}%`), Xr(bt, `width:${Vt ?? ""}%`);
        }, [() => _e(y().downloaded, y().total), () => _e(y().downloaded, y().total)]), c(ce, Ut);
      };
      h(vt, (ce) => {
        y().active && ce(rt);
      });
    }
    c(xe, We);
  }, Y = (xe, We = Ja) => {
    var vt = ca(), rt = St(vt);
    {
      var ce = (Ut) => {
        var Rt = Gf(), Ge = r(Rt), we = r(Ge);
        t(Ge);
        var V = a(Ge, 2), yt = r(V), It = r(yt), er = r(It, true);
        t(It);
        var Ht = a(It, 2);
        {
          var $t = (_) => {
            var L = Vf(), Ve = r(L, true);
            t(L), v((He) => s(Ve, He), [() => f()("Madium installed")]), c(_, L);
          };
          h(Ht, (_) => {
            x().patched && _($t);
          });
        }
        t(yt);
        var Ct = a(yt, 2), bt = r(Ct), Tt = r(bt, true);
        t(bt);
        var Vt = a(bt, 2), ge = r(Vt, true);
        t(Vt), t(Ct), t(V);
        var H = a(V, 2);
        {
          var ke = (_) => {
            var L = qf(), Ve = r(L, true);
            t(L), v((He) => {
              L.disabled = e(O) || $(), s(Ve, He);
            }, [() => f()("Change")]), g("click", L, je), c(_, L);
          };
          h(H, (_) => {
            We() && _(ke);
          });
        }
        t(Rt), v((_, L) => {
          Z(we, "src", `/launchers/${x().launcher ?? "roblox" ?? ""}.png`), Me(we, 1, `size-[18px] object-contain ${(x().launcher ?? "roblox") === "roblox" ? "mono-icon" : ""}`), s(er, e(nt)), Z(Ct, "title", x().path), s(Tt, _), s(ge, L);
        }, [() => x().version ?? f()("Unknown version"), () => at(x().path)]), c(Ut, Rt);
      };
      h(rt, (Ut) => {
        var Rt;
        (Rt = x()) != null && Rt.valid && Ut(ce);
      });
    }
    c(xe, vt);
  };
  let D = M(1), F = M(""), K = M(false);
  const be = ni.state, ue = Wr.health, U = Wr.current, Ae = Wr.busy, Ie = Wr.launching, pe = sr.supported, R = sr.download, j = sr.release, w = [{ n: 1, label: "Find Roblox" }, { n: 2, label: "Install files" }, { n: 3, label: "Verify" }], z = [{ label: "Close Roblox", phases: ["close"] }, { label: "Check existing files", phases: ["check", "defender"] }, { label: "Download Madium files", phases: ["fetch", "decompress"] }, { label: "Install into Roblox", phases: ["install", "done"] }];
  let b = false;
  xa(() => {
    var xe, We;
    i.open && !b && (l(F, ""), sr.load_supported(), (xe = o()) != null && xe.ready ? l(D, 3) : (We = x()) != null && We.valid ? l(D, 2) : l(D, 1), P()), b = i.open;
  });
  async function P() {
    const xe = await Wr.refresh();
    if (!(xe != null && xe.valid)) {
      l(D, 1);
      return;
    }
    const We = await Wr.inspect_health();
    We != null && We.ready ? l(D, 3) : l(D, 2);
  }
  xa(() => {
    var xe;
    i.open && e(D) > 1 && !((xe = x()) != null && xe.valid) && l(D, 1);
  });
  function ae(xe) {
    l(F, ""), l(D, xe, true);
  }
  function se() {
    e(D) > 1 && ae(e(D) - 1);
  }
  async function te() {
    l(F, "");
    const xe = await Wr.detect();
    xe != null && xe.valid ? l(D, 2) : l(F, "Madium couldn't find Roblox. Choose its version folder instead.");
  }
  async function je() {
    l(F, "");
    const xe = await Wr.browse();
    xe != null && xe.valid && l(D, 2);
  }
  async function fe() {
    var vt;
    const xe = (vt = x()) == null ? void 0 : vt.path;
    if (!xe) return;
    if (l(F, ""), await ni.patch_path(xe)) await Wr.inspect_health(), l(D, 3);
    else {
      const rt = bn(d().error, "install_madium");
      l(F, `${rt.message} ${rt.remediation ?? ""}`.trim(), true);
    }
  }
  async function ct() {
    l(F, "");
    const xe = await Wr.inspect_health();
    xe != null && xe.ready ? l(D, 3) : l(F, "The install still needs attention. Check the failed items above.");
  }
  function Oe() {
    i.onclose(), Wr.launch();
  }
  async function Ye() {
    var We, vt;
    const xe = u();
    if (!(!xe || !Yn(xe) || e(K) || y().active)) {
      l(K, true), l(F, "");
      try {
        const rt = ((We = x()) == null ? void 0 : We.launcher) ?? "roblox";
        if (!await sr.start_download(xe, rt)) {
          const we = bn(dn(sr.download).error, "download_compatible_roblox");
          l(F, `${we.message} ${we.remediation ?? ""}`.trim(), true);
          return;
        }
        await sr.refresh();
        const Ut = dn(sr.installed), Rt = Ut.find((we) => we.id === xe && we.launcher === rt) ?? Ut.find((we) => we.id === xe);
        Rt ? await Wr.use_path(Rt.path) : await Wr.detect(rt), await Wr.inspect_health();
        const Ge = dn(Wr.current);
        Ge != null && Ge.valid ? l(D, (vt = dn(Wr.health)) != null && vt.ready ? 3 : 2, true) : (l(D, 1), l(F, "The compatible build was downloaded, but couldn't be selected. Choose the version folder manually."));
      } catch (rt) {
        const ce = bn(rt, "download_compatible_roblox");
        l(F, `${ce.message} ${ce.remediation ?? ""}`.trim(), true);
      } finally {
        l(K, false);
      }
    }
  }
  function at(xe) {
    const We = xe.split(/[\\/]+/).filter(Boolean);
    return We.length <= 2 ? xe : `\u2026\\${We.slice(-3, -1).join("\\")}`;
  }
  const _e = (xe, We) => We > 0 ? Math.min(100, Math.round(xe / We * 100)) : 0, O = S(() => !!d().active), ee = S(() => e(K) || y().active), re = S(() => {
    var xe, We;
    return ((We = (xe = o()) == null ? void 0 : xe.update) == null ? void 0 : We.roblox_compatible) === false && !!u() && Yn(u());
  }), Ue = S(() => z.findIndex((xe) => xe.phases.includes(d().phase))), st = S(() => {
    var xe, We;
    return ((We = (xe = o()) == null ? void 0 : xe.update) == null ? void 0 : We.update_available) === true;
  }), dt = S(() => {
    var xe;
    return (((xe = o()) == null ? void 0 : xe.checks) ?? []).filter((We) => !We.passed);
  }), Pe = S(() => e(dt).length <= 2), nt = S(() => {
    var xe;
    return (xe = x()) != null && xe.launcher && x().launcher !== "roblox" ? x().launcher[0].toUpperCase() + x().launcher.slice(1) : "Roblox";
  }), Pt = S(() => {
    var xe, We;
    return e(D) === 1 ? (xe = x()) != null && xe.valid ? { icon: "check", title: "Roblox found", detail: "Continue to install Madium into this version.", tone: "success" } : { icon: "search", title: "Find your Roblox install", detail: "Madium checks the usual places, or you can choose the version folder yourself." } : e(D) === 2 ? e(O) ? { icon: "download", title: "Installing Madium", detail: "This takes a few seconds. Roblox stays closed until it's done." } : { icon: "download", title: "Install Madium files", detail: "Roblox will be closed, then Madium's files are added to this version." } : (We = o()) != null && We.ready ? { icon: "check", title: "Ready to go", detail: "Madium is installed. Launch Roblox to start using it.", tone: "success" } : { icon: "alert-triangle", title: "A few things need attention", detail: e(dt).length === 1 ? "1 check didn't pass. Fix it, then check again." : "{count} checks didn't pass. Fix them, then check again.", tone: "warning" };
  });
  yn(n, { get open() {
    return i.open;
  }, get onclose() {
    return i.onclose;
  }, class: "setup-dialog relative flex h-[min(470px,calc(100vh-24px))] w-[560px] max-w-[92vw] flex-col overflow-hidden p-0", children: (xe, We) => {
    var vt = k_(), rt = a(St(vt), 2), ce = r(rt), Ut = r(ce), Rt = r(Ut), Ge = r(Rt, true);
    t(Rt);
    var we = a(Rt, 2), V = r(we), yt = r(V, true);
    t(V);
    var It = a(V, 2);
    {
      var er = ($e) => {
        var me = Kf(), it = a(St(me), 2), Le = r(it), De = a(Le), qe = r(De);
        t(De), t(it), v((tt) => {
          s(Le, `${tt ?? ""} `), s(qe, `v${m().software ?? ""}`);
        }, [() => f()("Software")]), c($e, me);
      };
      h(It, ($e) => {
        var me;
        (me = m()) != null && me.software && $e(er);
      });
    }
    var Ht = a(It, 2);
    {
      var $t = ($e) => {
        var me = Xf(), it = r(me, true);
        t(me), v((Le) => s(it, Le), [() => f()("Update available")]), c($e, me);
      };
      h(Ht, ($e) => {
        e(st) && $e($t);
      });
    }
    t(we), t(Ut);
    var Ct = a(Ut, 2), bt = r(Ct);
    E(bt, { name: "x", size: 15 }), t(Ct), t(ce);
    var Tt = a(ce, 2);
    Jt(Tt, 21, () => w, ($e) => $e.n, ($e, me) => {
      const it = S(() => e(D) === e(me).n), Le = S(() => {
        var Q, ze, ot;
        return e(me).n === 1 && ((Q = x()) == null ? void 0 : Q.valid) || e(me).n === 2 && ((ze = o()) == null ? void 0 : ze.ready) || e(me).n === 3 && ((ot = o()) == null ? void 0 : ot.ready) && e(D) === 3;
      }), De = S(() => {
        var Q, ze;
        return !e(O) && (e(me).n === 1 && e(D) > 1 || e(me).n === 2 && ((Q = x()) == null ? void 0 : Q.valid) && e(D) !== 2 || e(me).n === 3 && ((ze = o()) == null ? void 0 : ze.ready) && e(D) !== 3);
      });
      var qe = Jf(), tt = r(qe), Et = r(tt), Xe = r(Et);
      t(Et);
      var B = a(Et, 2), Re = r(B);
      {
        var I = (Q) => {
          E(Q, { name: "check", size: 11, class: "text-success" });
        };
        h(Re, (Q) => {
          e(Le) && Q(I);
        });
      }
      var T = a(Re);
      t(B), t(tt), t(qe), v((Q) => {
        tt.disabled = !e(De), Z(tt, "aria-current", e(it) ? "step" : void 0), Me(tt, 1, `group flex w-full flex-col gap-2 text-left ${e(De) ? "cursor-pointer" : "cursor-default"}`), Me(Xe, 1, `block h-full rounded-full transition-[width,background-color] duration-300
                                    ${e(Le) ? "w-full bg-success" : e(it) ? "w-full bg-text-primary" : "w-0"}`), Me(B, 1, `flex items-center gap-1.5 text-[11.5px] font-medium transition-colors
                                ${e(it) ? "text-text-primary" : e(Le) ? "text-text-secondary" : "text-text-muted"}
                                ${e(De) ? "group-hover:text-text-primary" : ""}`), s(T, ` ${Q ?? ""}`);
      }, [() => f()(e(me).label)]), g("click", tt, () => {
        e(De) && ae(e(me).n);
      }), c($e, qe);
    }), t(Tt), t(rt);
    var Vt = a(rt, 2), ge = r(Vt), H = r(ge), ke = r(H);
    {
      var _ = ($e) => {
        vr($e, { size: 18 });
      }, L = ($e) => {
        E($e, { get name() {
          return e(Pt).icon;
        }, size: 19 });
      };
      h(ke, ($e) => {
        e(O) && e(D) === 2 ? $e(_) : $e(L, -1);
      });
    }
    t(H);
    var Ve = a(H, 2), He = r(Ve), At = r(He, true);
    t(He);
    var gt = a(He, 2), Fe = r(gt, true);
    t(gt), t(Ve), t(ge);
    var ve = a(ge, 2), xt = r(ve);
    {
      var Ot = ($e) => {
        var me = Zf(), it = St(me);
        Y(it, () => false);
        var Le = a(it, 2);
        {
          var De = (tt) => {
            var Et = Qf(), Xe = r(Et), B = r(Xe), Re = r(B), I = r(Re, true);
            t(Re);
            var T = a(Re, 2), Q = r(T, true);
            t(T), t(B);
            var ze = a(B, 2), ot = r(ze);
            {
              var ht = (Nt) => {
                vr(Nt, { size: 11 });
              }, mt = (Nt) => {
                E(Nt, { name: "download", size: 12 });
              };
              h(ot, (Nt) => {
                e(ee) ? Nt(ht) : Nt(mt, -1);
              });
            }
            var wt = a(ot);
            t(ze), t(Xe);
            var Dt = a(Xe, 2);
            X(Dt), t(Et), v((Nt, Gt, nr) => {
              s(I, Nt), s(Q, Gt), ze.disabled = e(ee), s(wt, ` ${nr ?? ""}`);
            }, [() => f()("Don't have a supported build?"), () => f()("Download the version Madium is built for."), () => e(ee) ? f()("Downloading\u2026") : f()("Download")]), g("click", ze, Ye), c(tt, Et);
          }, qe = S(() => u() && Yn(u()));
          h(Le, (tt) => {
            e(qe) && tt(De);
          });
        }
        c($e, me);
      }, Mr = ($e) => {
        var me = l_(), it = St(me);
        {
          var Le = (B) => {
            Y(B, () => true);
          };
          h(it, (B) => {
            e(O) || B(Le);
          });
        }
        var De = a(it, 2);
        {
          var qe = (B) => {
            var Re = e_(), I = r(Re), T = r(I), Q = r(T), ze = r(Q);
            E(ze, { name: "alert-triangle", size: 13, class: "shrink-0" });
            var ot = a(ze);
            t(Q);
            var ht = a(Q, 2), mt = r(ht, true);
            t(ht), t(T);
            var wt = a(T, 2), Dt = r(wt);
            {
              var Nt = (he) => {
                vr(he, { size: 11 });
              }, Gt = (he) => {
                E(he, { name: "download", size: 12 });
              };
              h(Dt, (he) => {
                e(ee) ? he(Nt) : he(Gt, -1);
              });
            }
            var nr = a(Dt);
            t(wt), t(I);
            var W = a(I, 2);
            X(W), t(Re), v((he, ie, G) => {
              s(ot, ` ${he ?? ""}`), s(mt, ie), wt.disabled = e(ee), s(nr, ` ${G ?? ""}`);
            }, [() => f()("This Roblox build isn't supported"), () => f()("Download the supported build before installing."), () => e(ee) ? f()("Downloading\u2026") : f()("Download")]), g("click", wt, Ye), c(B, Re);
          };
          h(De, (B) => {
            e(re) && B(qe);
          });
        }
        var tt = a(De, 2);
        {
          var Et = (B) => {
            var Re = o_();
            Jt(Re, 23, () => z, (I) => I.label, (I, T, Q) => {
              const ze = S(() => e(Ue) > e(Q)), ot = S(() => e(Ue) === e(Q));
              var ht = i_(), mt = r(ht), wt = r(mt), Dt = r(wt);
              {
                var Nt = (Ce) => {
                  E(Ce, { name: "check", size: 13, class: "text-success" });
                }, Gt = (Ce) => {
                  vr(Ce, { size: 12 });
                }, nr = (Ce) => {
                  var Qe = t_();
                  c(Ce, Qe);
                };
                h(Dt, (Ce) => {
                  e(ze) ? Ce(Nt) : e(ot) ? Ce(Gt, 1) : Ce(nr, -1);
                });
              }
              t(wt);
              var W = a(wt, 2), he = r(W, true);
              t(W);
              var ie = a(W, 2);
              {
                var G = (Ce) => {
                  var Qe = r_(), de = r(Qe);
                  t(Qe), v((Se) => s(de, `${Se ?? ""}%`), [() => _e(d().downloaded, d().total)]), c(Ce, Qe);
                }, Ee = S(() => e(ot) && d().total > 0 && e(T).phases.includes("fetch"));
                h(ie, (Ce) => {
                  e(Ee) && Ce(G);
                });
              }
              t(mt);
              var ye = a(mt, 2);
              {
                var oe = (Ce) => {
                  var Qe = n_(), de = r(Qe), Se = r(de);
                  t(de);
                  var Be = a(de, 2);
                  {
                    var lt = (pt) => {
                      var Lt = a_(), kt = r(Lt, true);
                      t(Lt), v(() => s(kt, d().file)), c(pt, Lt);
                    };
                    h(Be, (pt) => {
                      d().file && pt(lt);
                    });
                  }
                  t(Qe), v((pt) => Xr(Se, `width:${pt ?? ""}%`), [() => _e(d().downloaded, d().total)]), c(Ce, Qe);
                }, Je = S(() => e(ot) && e(T).phases.includes("fetch") && d().total > 0);
                h(ye, (Ce) => {
                  e(Je) && Ce(oe);
                });
              }
              t(ht), v((Ce) => {
                Me(W, 1, `flex-1 ${e(ot) ? "text-text-primary" : e(ze) ? "text-text-secondary" : "text-text-muted"}`), s(he, Ce);
              }, [() => f()(e(T).label)]), c(I, ht);
            }), t(Re), c(B, Re);
          }, Xe = (B) => {
            var Re = s_(), I = r(Re), T = r(I);
            E(T, { name: "circle-stop", size: 12, class: "shrink-0" });
            var Q = a(T);
            t(I);
            var ze = a(I, 2), ot = r(ze);
            E(ot, { name: "shield", size: 12, class: "shrink-0" });
            var ht = a(ot);
            t(ze);
            var mt = a(ze, 2), wt = r(mt);
            E(wt, { name: "rotate-cw", size: 12, class: "shrink-0" });
            var Dt = a(wt);
            t(mt), t(Re), v((Nt, Gt, nr) => {
              s(Q, ` ${Nt ?? ""}`), s(ht, ` ${Gt ?? ""}`), s(Dt, ` ${nr ?? ""}`);
            }, [() => f()("Roblox closes while files are added"), () => f()("An antivirus exclusion is added for the Madium files"), () => f()("You can uninstall or reinstall any time from Versions")]), c(B, Re);
          };
          h(tt, (B) => {
            e(O) ? B(Et) : e(F) || B(Xe, 1);
          });
        }
        c($e, me);
      }, Qt = ($e) => {
        var me = u_();
        Jt(me, 5, () => {
          var it;
          return ((it = o()) == null ? void 0 : it.checks) ?? [];
        }, (it) => it.id, (it, Le) => {
          const De = S(() => !e(Le).passed && e(Pe) && !!e(Le).detail);
          var qe = d_(), tt = r(qe);
          {
            let T = S(() => e(Le).passed ? "check" : "alert-circle"), Q = S(() => e(Le).passed ? "text-success" : e(De) ? "mt-0.5 text-warning" : "text-warning");
            E(tt, { get name() {
              return e(T);
            }, size: 13, get class() {
              return `shrink-0 ${e(Q) ?? ""}`;
            } });
          }
          var Et = a(tt, 2), Xe = r(Et), B = r(Xe, true);
          t(Xe);
          var Re = a(Xe, 2);
          {
            var I = (T) => {
              var Q = c_(), ze = r(Q, true);
              t(Q), v(() => {
                Z(Q, "title", e(Le).detail), s(ze, e(Le).detail);
              }), c(T, Q);
            };
            h(Re, (T) => {
              e(De) && T(I);
            });
          }
          t(Et), t(qe), v((T) => {
            Z(qe, "title", !e(Le).passed && !e(De) ? e(Le).detail ?? void 0 : void 0), Me(qe, 1, `flex gap-2 rounded-lg px-3 py-2
                                ${e(Le).passed ? "items-center bg-text-primary/[0.035]" : `bg-warning-soft ring-1 ring-inset ring-warning/20 ${e(De) ? "col-span-2 items-start" : e(Pe) ? "col-span-2 items-center" : "items-center"}`}`, "svelte-zz133y"), Me(Xe, 1, `block truncate text-[12px] leading-[18px] ${e(Le).passed ? "text-text-secondary" : "font-medium text-text-primary"}`, "svelte-zz133y"), s(B, T);
          }, [() => f()(e(Le).label)]), c(it, qe);
        }), t(me), c($e, me);
      };
      h(xt, ($e) => {
        e(D) === 1 ? $e(Ot) : e(D) === 2 ? $e(Mr, 1) : $e(Qt, -1);
      });
    }
    t(ve);
    var Sr = a(ve, 2);
    {
      var ar = ($e) => {
        var me = p_(), it = r(me);
        E(it, { name: "alert-circle", size: 13, class: "mt-0.5 shrink-0" });
        var Le = a(it, 2), De = r(Le, true);
        t(Le), t(me), v((qe, tt) => {
          Z(Le, "title", qe), s(De, tt);
        }, [() => f()(e(F)), () => f()(e(F))]), c($e, me);
      };
      h(Sr, ($e) => {
        e(F) && $e(ar);
      });
    }
    t(Vt);
    var Te = a(Vt, 2);
    {
      var le = ($e) => {
        var me = m_(), it = r(me);
        E(it, { name: "sparkles", size: 12, class: "shrink-0 text-text-muted" });
        var Le = a(it, 2), De = r(Le, true);
        t(Le);
        var qe = a(Le, 2);
        {
          var tt = (Xe) => {
            var B = v_(), Re = r(B, true);
            t(B), v(() => {
              Z(B, "title", m().changelog), s(Re, m().changelog);
            }), c(Xe, B);
          }, Et = (Xe) => {
            var B = x_();
            c(Xe, B);
          };
          h(qe, (Xe) => {
            m().changelog ? Xe(tt) : Xe(Et, -1);
          });
        }
        t(me), v((Xe) => s(De, Xe), [() => f()("What's new in v{version}", { version: m().software })]), c($e, me);
      };
      h(Te, ($e) => {
        var me;
        (me = m()) != null && me.software && $e(le);
      });
    }
    var q = a(Te, 2), ne = r(q);
    {
      var et = ($e) => {
        var me = f_(), it = r(me);
        E(it, { name: "arrow-left", size: 12 });
        var Le = a(it);
        t(me), v((De) => {
          me.disabled = e(O), s(Le, ` ${De ?? ""}`);
        }, [() => f()("Back")]), g("click", me, se), c($e, me);
      };
      h(ne, ($e) => {
        e(D) > 1 && $e(et);
      });
    }
    var Ke = a(ne, 2), qt = r(Ke);
    {
      var ut = ($e) => {
        var me = b_(), it = St(me), Le = r(it);
        E(Le, { name: "folder-open", size: 13 });
        var De = a(Le);
        t(it);
        var qe = a(it, 2);
        {
          var tt = (Xe) => {
            var B = __(), Re = r(B), I = a(Re);
            E(I, { name: "arrow-right", size: 12 }), t(B), v((T) => s(Re, `${T ?? ""} `), [() => f()("Continue")]), g("click", B, () => ae(2)), c(Xe, B);
          }, Et = (Xe) => {
            var B = g_(), Re = r(B);
            {
              var I = (ze) => {
                vr(ze, { size: 12 });
              }, T = (ze) => {
                E(ze, { name: "search", size: 13 });
              };
              h(Re, (ze) => {
                $() ? ze(I) : ze(T, -1);
              });
            }
            var Q = a(Re);
            t(B), v((ze) => {
              B.disabled = $(), s(Q, ` ${ze ?? ""}`);
            }, [() => f()("Find Roblox")]), g("click", B, te), c(Xe, B);
          };
          h(qe, (Xe) => {
            var B;
            (B = x()) != null && B.valid ? Xe(tt) : Xe(Et, -1);
          });
        }
        v((Xe) => {
          it.disabled = $(), s(De, ` ${Xe ?? ""}`);
        }, [() => f()("Choose folder")]), g("click", it, je), c($e, me);
      }, zt = ($e) => {
        var me = y_(), it = St(me);
        {
          var Le = (B) => {
            var Re = h_(), I = r(Re), T = a(I);
            E(T, { name: "arrow-right", size: 12 }), t(Re), v((Q) => s(I, `${Q ?? ""} `), [() => f()("Skip")]), g("click", Re, () => ae(3)), c(B, Re);
          };
          h(it, (B) => {
            var Re;
            (Re = o()) != null && Re.ready && !e(O) && B(Le);
          });
        }
        var De = a(it, 2), qe = r(De);
        {
          var tt = (B) => {
            vr(B, { size: 12 });
          }, Et = (B) => {
            E(B, { name: "download", size: 13 });
          };
          h(qe, (B) => {
            e(O) ? B(tt) : B(Et, -1);
          });
        }
        var Xe = a(qe);
        t(De), v((B) => {
          var Re;
          De.disabled = e(O) || !((Re = x()) != null && Re.valid) || e(re), s(Xe, ` ${B ?? ""}`);
        }, [() => {
          var B;
          return e(O) ? f()("Installing\u2026") : (B = x()) != null && B.patched ? f()("Reinstall files") : f()("Install files");
        }]), g("click", De, fe), c($e, me);
      }, Kt = ($e) => {
        var me = w_(), it = St(me), Le = r(it);
        E(Le, { name: "refresh", size: 12 });
        var De = a(Le);
        t(it);
        var qe = a(it, 2), tt = r(qe);
        {
          var Et = (Re) => {
            vr(Re, { size: 12 });
          }, Xe = (Re) => {
            E(Re, { name: "play", size: 12 });
          };
          h(tt, (Re) => {
            C() ? Re(Et) : Re(Xe, -1);
          });
        }
        var B = a(tt);
        t(qe), v((Re, I) => {
          var T;
          s(De, ` ${Re ?? ""}`), qe.disabled = !((T = o()) != null && T.ready) || C(), s(B, ` ${I ?? ""}`);
        }, [() => f()("Check again"), () => f()("Launch Roblox")]), g("click", it, ct), g("click", qe, Oe), c($e, me);
      };
      h(qt, ($e) => {
        e(D) === 1 ? $e(ut) : e(D) === 2 ? $e(zt, 1) : $e(Kt, -1);
      });
    }
    t(Ke), t(q), v(($e, me, it, Le, De, qe) => {
      s(Ge, $e), s(yt, me), Z(Ct, "aria-label", it), Z(Tt, "aria-label", Le), Me(H, 1, `grid size-10 shrink-0 place-items-center rounded-full
                    ${e(Pt).tone === "success" ? "bg-success-soft text-success" : e(Pt).tone === "warning" ? "bg-warning-soft text-warning" : "bg-text-primary/[0.07] text-text-primary"}`), s(At, De), s(Fe, qe);
    }, [() => f()("Set up Madium"), () => f()("Madium for Windows"), () => f()("Close setup"), () => f()("Setup progress"), () => f()(e(Pt).title), () => f()(e(Pt).detail, { count: e(dt).length })]), g("click", Ct, function(...$e) {
      var me;
      (me = i.onclose) == null || me.apply(this, $e);
    }), c(xe, vt);
  }, $$slots: { default: true } }), Tr(), N();
}
Jr(["click"]);
const Qr = (n, i) => ({ ...i, disabled: i.disabled || !n.hasActiveFile }), rr = (n, i) => bc(n.shortcuts, i);
function z_(n, i) {
  return [{ label: "File", items: [{ label: "New Script", shortcut: rr(n, "keybind.new_script"), action: i.newScript }, { label: "Open File...", shortcut: rr(n, "keybind.open_file"), action: i.openFile }, { separator: true }, Qr(n, { label: "Save", shortcut: rr(n, "keybind.save"), action: i.save }), Qr(n, { label: "Save As...", shortcut: rr(n, "keybind.save_as"), action: i.saveAs }), { separator: true }, Qr(n, { label: "Close Tab", shortcut: rr(n, "keybind.close_tab"), action: i.closeTab }), { label: "Close All Tabs", shortcut: rr(n, "keybind.close_all_tabs"), disabled: !n.hasFiles, action: i.closeAllTabs }, { separator: true }, { label: "Settings", shortcut: rr(n, "keybind.open_settings"), action: i.openSettings }] }, { label: "Edit", items: [Qr(n, { label: "Undo", shortcut: rr(n, "keybind.undo"), action: i.undo }), Qr(n, { label: "Redo", shortcut: rr(n, "keybind.redo"), action: i.redo }), { separator: true }, Qr(n, { label: "Cut", shortcut: rr(n, "keybind.cut"), action: i.cut }), Qr(n, { label: "Copy", shortcut: rr(n, "keybind.copy"), action: i.copy }), Qr(n, { label: "Paste", shortcut: rr(n, "keybind.paste"), action: i.paste }), { separator: true }, Qr(n, { label: "Find", shortcut: rr(n, "keybind.find"), action: i.find }), Qr(n, { label: "Replace", shortcut: rr(n, "keybind.replace"), action: i.replace }), { separator: true }, Qr(n, { label: "Toggle Line Comment", shortcut: rr(n, "keybind.toggle_line_comment"), action: () => i.editorAction("editor.action.commentLine") }), Qr(n, { label: "Toggle Block Comment", shortcut: rr(n, "keybind.toggle_block_comment"), action: () => i.editorAction("editor.action.blockComment") })] }, { label: "Selection", items: [Qr(n, { label: "Select All", shortcut: rr(n, "keybind.select_all"), action: () => i.editorAction("editor.action.selectAll") }), Qr(n, { label: "Expand Selection", shortcut: rr(n, "keybind.expand_selection"), action: () => i.editorAction("editor.action.smartSelect.expand") }), Qr(n, { label: "Shrink Selection", shortcut: rr(n, "keybind.shrink_selection"), action: () => i.editorAction("editor.action.smartSelect.shrink") }), { separator: true }, Qr(n, { label: "Copy Line Up", shortcut: rr(n, "keybind.copy_line_up"), action: () => i.editorAction("editor.action.copyLinesUpAction") }), Qr(n, { label: "Copy Line Down", shortcut: rr(n, "keybind.copy_line_down"), action: () => i.editorAction("editor.action.copyLinesDownAction") }), Qr(n, { label: "Move Line Up", shortcut: rr(n, "keybind.move_line_up"), action: () => i.editorAction("editor.action.moveLinesUpAction") }), Qr(n, { label: "Move Line Down", shortcut: rr(n, "keybind.move_line_down"), action: () => i.editorAction("editor.action.moveLinesDownAction") }), Qr(n, { label: "Duplicate Selection", shortcut: rr(n, "keybind.duplicate_selection"), action: () => i.editorAction("editor.action.duplicateSelection") }), { separator: true }, Qr(n, { label: "Add Cursor Above", shortcut: rr(n, "keybind.add_cursor_above"), action: () => i.editorAction("editor.action.insertCursorAbove") }), Qr(n, { label: "Add Cursor Below", shortcut: rr(n, "keybind.add_cursor_below"), action: () => i.editorAction("editor.action.insertCursorBelow") }), Qr(n, { label: "Add Cursors to Line Ends", shortcut: rr(n, "keybind.add_cursors_to_line_ends"), action: () => i.editorAction("editor.action.insertCursorAtEndOfEachLineSelected") }), Qr(n, { label: "Add Next Occurrence", shortcut: rr(n, "keybind.add_next_occurrence"), action: () => i.editorAction("editor.action.addSelectionToNextFindMatch") }), Qr(n, { label: "Add Previous Occurrence", shortcut: rr(n, "keybind.add_previous_occurrence"), action: () => i.editorAction("editor.action.addSelectionToPreviousFindMatch") }), Qr(n, { label: "Select All Occurrences", shortcut: rr(n, "keybind.select_all_occurrences"), action: () => i.editorAction("editor.action.selectHighlights") })] }, { label: "View", items: [Qr(n, { label: "Command Palette...", shortcut: rr(n, "keybind.command_palette"), action: () => i.editorAction("editor.action.quickCommand") }), { separator: true }, { label: "Activity Bar", checked: n.showNavbar, shortcut: rr(n, "keybind.toggle_navbar"), action: i.toggleNavbar }, { label: "Explorer", checked: n.showExplorer, shortcut: rr(n, "keybind.toggle_explorer"), action: i.toggleExplorer }, { label: "Console", checked: n.showConsole, shortcut: rr(n, "keybind.toggle_console"), disabled: !n.consoleAvailable, action: i.toggleConsole }, { separator: true }, { label: "Word Wrap", checked: n.wordWrap, shortcut: rr(n, "keybind.toggle_word_wrap"), action: i.toggleWordWrap }, { label: "Minimap", checked: n.minimap, shortcut: rr(n, "keybind.toggle_minimap"), action: i.toggleMinimap }] }, { label: "Go", items: [{ label: "Welcome", shortcut: rr(n, "keybind.open_welcome"), action: i.openWelcome }, { label: "Editor", shortcut: rr(n, "keybind.open_editor"), action: i.openEditor }, { label: "Script Hub", shortcut: rr(n, "keybind.open_hub"), action: i.openHub }, { label: "Versions", shortcut: rr(n, "keybind.open_versions"), action: i.openVersions }, { label: "Settings", shortcut: rr(n, "keybind.open_settings"), action: i.openSettings }, { separator: true }, { label: "Next Tab", shortcut: rr(n, "keybind.next_tab"), disabled: !n.hasFiles, action: i.nextTab }, { label: "Previous Tab", shortcut: rr(n, "keybind.previous_tab"), disabled: !n.hasFiles, action: i.previousTab }] }, { label: "Run", items: [{ label: "Run Script", shortcut: rr(n, "keybind.execute"), disabled: !n.canRun, action: i.runScript }, { label: "Launch Roblox", shortcut: rr(n, "keybind.launch_roblox"), action: i.launchRoblox }, { label: "Clients", shortcut: rr(n, "keybind.open_clients"), action: i.openClients }] }, { label: "Terminal", items: [{ label: "Toggle Console", shortcut: rr(n, "keybind.toggle_console"), checked: n.showConsole, disabled: !n.consoleAvailable, action: i.toggleConsole }, { label: "Clear Console", shortcut: rr(n, "keybind.clear_console"), disabled: !n.hasConsoleOutput, action: i.clearConsole }, { label: "Copy Console Output", shortcut: rr(n, "keybind.copy_console"), disabled: !n.hasConsoleOutput, action: i.copyConsole }, { label: "Auto Scroll", shortcut: rr(n, "keybind.toggle_console_auto_scroll"), checked: n.autoScroll, action: i.toggleAutoScroll }] }, { label: "Help", items: [{ label: "Welcome", shortcut: rr(n, "keybind.open_welcome"), action: i.openWelcome }, { label: "Keyboard Shortcuts", shortcut: rr(n, "keybind.open_settings"), action: i.openKeybinds }, { separator: true }, { label: "Discord", shortcut: rr(n, "keybind.open_discord"), action: i.openDiscord }, { label: "YouTube", shortcut: rr(n, "keybind.open_youtube"), action: i.openYouTube }] }];
}
const S_ = { editor: "Writing a script", script_hub: "Browsing the Script Hub", versions: "Managing Roblox versions", accounts: "Managing accounts", clients: "Managing clients", settings: "Tweaking settings" };
function C_() {
  let n = null, i = "editor", o;
  const x = () => {
    n !== null && (clearTimeout(o), o = setTimeout(() => {
      ea("set_discord_presence", { enabled: n, activity: S_[i] }).catch((y) => {
        console.warn(`[discord] couldn't update presence: ${y}`);
      });
    }, 400));
  }, d = hr.subscribe((y) => {
    if (!y || Object.keys(y).length === 0) return;
    const f = y["discord.rich_presence"] !== false;
    f !== n && (n = f, x());
  }), u = ua.subscribe((y) => {
    y !== i && (i = y, x());
  });
  return () => {
    clearTimeout(o), d(), u();
  };
}
var A_ = p("<span> </span>");
function E_(n, i) {
  Pr(i, true);
  const o = () => _t(Wa, "$fx_on", x), [x, d] = Rr();
  let u = Pa(i, "glow", 3, false), y = false;
  Ba(() => {
    y = true;
  });
  let f = Pi(() => u()), $ = M(false);
  Yl(() => {
    i.key;
    const Y = u(), D = o();
    Pi(() => {
      l($, D && y && Y && !f, true), f = Y;
    });
  });
  function m(Y) {
    const D = si.runtime;
    return !y || D.dur === 0 ? { duration: 0 } : { duration: Math.round(D.dur * 1.3), easing: D.easeFn, css: (F, K) => `transform: perspective(120px) translateY(${K * 6}px) rotateX(${K * -70}deg); opacity: ${F}` };
  }
  var C = ca(), A = St(C);
  {
    var N = (Y) => {
      var D = ca(), F = St(D);
      Ii(F, () => i.key, (K) => {
        var be = A_();
        let ue;
        var U = r(be, true);
        t(be), v(() => {
          ue = Me(be, 1, "fx-flip svelte-d0pd9i", null, ue, { "fx-flip-glow": e($) }), s(U, i.text);
        }), wa(1, be, () => m), c(K, be);
      }), c(Y, D);
    }, X = (Y) => {
      var D = na();
      v(() => s(D, i.text)), c(Y, D);
    };
    h(A, (Y) => {
      o() ? Y(N) : Y(X, -1);
    });
  }
  c(n, C), Tr(), d();
}
const pl = 80, M_ = 12, P_ = 250, T_ = 1200, L_ = [{ opacity: 0, transform: "translateY(3px)" }, { opacity: 1, transform: "none" }], R_ = { duration: 140, easing: "ease-out", fill: "backwards" }, I_ = [{ transform: "scale(1)" }, { transform: "scale(1.18)", offset: 0.4 }, { transform: "scale(1)" }], N_ = { duration: 180, easing: "ease-out" };
let Fi = -1 / 0, ho = /* @__PURE__ */ new Set();
const Un = [], ci = /* @__PURE__ */ new Set();
let oi = null;
function As(n) {
  if (ci.delete(n), ci.size === 0 && oi) {
    const i = oi;
    oi = null, i();
  }
}
function vl(n, i, o) {
  if (typeof n.animate != "function") return null;
  const x = n.animate(i, o);
  return ci.add(x), x.finished.then(() => As(x), () => As(x)), oi || (oi = Wa.subscribe((d) => {
    if (!d) {
      Fi = -1 / 0, ho = /* @__PURE__ */ new Set(), Un.length = 0;
      for (const u of [...ci]) u.cancel();
    }
  })), x;
}
function vo(n) {
  n && ci.has(n) && n.cancel();
}
function j_(n) {
  for (; Un.length > 0 && n - Un[0] > P_; ) Un.shift();
  return Un.length >= M_ ? false : (Un.push(n), true);
}
function F_(n) {
  Rn() && (Fi = performance.now(), ho = new Set(n));
}
function io(n, i) {
  const o = performance.now();
  if (o - Fi > pl || !ho.has(i) || !Rn() || !j_(o)) return;
  const x = vl(n, L_, R_);
  if (x) return { destroy() {
    vo(x);
  } };
}
function On(n, i) {
  let o = i, x = -1 / 0, d = null;
  return { update(u) {
    const y = u > o;
    if (o = u, !y) return;
    const f = performance.now(), $ = f - x >= T_;
    x = f, !(!$ || f - Fi > pl) && Rn() && (vo(d), d = vl(n, I_, N_));
  }, destroy() {
    vo(d), d = null;
  } };
}
var O_ = p("<button><!></button>"), D_ = p("<button><!></button>"), U_ = p("<button><!></button>"), B_ = p("<button><!></button>"), W_ = p("<button><span></span> <!></button>"), Y_ = p("<button><!></button>"), H_ = p('<aside class="flex w-[60px] shrink-0 flex-col items-stretch border-r border-line bg-bg-base"><nav class="flex flex-col"></nav> <div class="mt-auto flex flex-col"><!></div></aside>'), V_ = p('<button class="grid size-6 place-items-center rounded text-text-muted transition-colors hover:text-text-primary cursor-pointer"><!></button>'), q_ = p('<button class="grid size-4 place-items-center rounded-full text-text-muted hover:text-text-primary cursor-pointer"><!></button>'), G_ = p('<aside><div role="separator"></div> <div class="flex shrink-0 flex-col gap-2 pl-4 pr-2 pt-2.5 pb-2"><div class="flex h-8 items-center justify-between gap-2"><span class="text-[17px] font-bold leading-none tracking-[-0.02em] text-text-primary"> </span> <div class="flex items-center gap-1"><!></div></div> <div class="mr-1 flex h-[34px] items-center gap-2 rounded-[10px] bg-bg-elevated px-3 transition-[background-color] focus-within:bg-bg-active/70"><!> <input class="min-w-0 flex-1 bg-transparent text-[12.5px] text-text-primary placeholder:text-text-muted focus:outline-none"/> <!></div></div> <div class="flex min-h-0 flex-1 flex-col overflow-y-auto pb-2"><!> <!> <!> <!></div></aside>'), K_ = p('<div class="editor-welcome-layer absolute inset-0 z-10 bg-bg-base"><!></div>'), X_ = p('<span class="text-[10.5px] font-semibold uppercase tracking-[0.1em] text-text-muted"> </span>'), J_ = p("<button><span> </span> <span> </span></button>"), Q_ = p("<button><!></button>"), Z_ = p("<button><!></button>"), eg = p('<button class="grid size-6 place-items-center rounded text-text-muted hover:text-text-primary cursor-pointer transition-colors disabled:pointer-events-none disabled:opacity-40"><!></button>'), tg = p('<button class="grid size-6 place-items-center rounded text-text-muted hover:text-text-primary cursor-pointer transition-colors disabled:pointer-events-none disabled:opacity-40"><!></button>'), rg = p('<button class="grid size-6 place-items-center rounded text-text-muted hover:text-text-primary cursor-pointer transition-colors"><!></button>'), ag = p('<button class="grid size-6 place-items-center rounded text-text-muted hover:text-text-primary cursor-pointer transition-colors"><!></button>'), ng = p('<div class="flex h-full flex-col items-center justify-center text-center"><div class="text-[12px] text-text-muted"> </div> <div class="mt-1 text-[11px] text-text-muted/60"> </div></div>'), ig = p('<span class="shrink-0 select-none text-text-muted/60 tabular-nums"> </span>'), og = p('<button class="mt-px flex max-w-32 shrink-0 select-none items-center gap-1 rounded px-1 font-sans text-[10.5px] leading-[18px] text-text-secondary transition-colors hover:bg-bg-active hover:text-text-primary cursor-pointer"><span class="size-1.5 shrink-0 rounded-full"></span> <span class="truncate"> </span></button>'), sg = p('<button class="console-line-ref svelte-1uha8ag"> </button>'), lg = p('<mark class="console-match svelte-1uha8ag"> </mark>'), cg = p(" <!>", 1), dg = p('<span class="mt-[1px] shrink-0 select-none rounded-full bg-bg-active px-1.5 text-[10.5px] tabular-nums text-text-secondary"> </span>'), ug = p('<div><!> <span><!></span> <!> <span><!><!></span> <!> <button class="mt-[2px] grid size-[15px] shrink-0 place-items-center rounded text-text-muted opacity-0 transition-opacity hover:text-text-primary cursor-pointer group-hover/line:opacity-100"><!></button></div>'), pg = p('<div class="flex shrink-0 flex-col overflow-hidden border-t border-line bg-bg-base"><div class="h-[3px] w-full shrink-0 cursor-ns-resize hover:bg-text-primary/8 active:bg-text-primary/16 transition-colors" role="separator"></div> <div class="flex h-9 shrink-0 items-center gap-3 border-b border-line px-3"><!> <div class="flex-1"></div> <div class="flex h-6 w-36 min-w-16 shrink items-center gap-1.5 rounded bg-bg-elevated px-2 ring-1 ring-inset ring-line/60 focus-within:ring-text-primary/25 transition-[box-shadow]"><!> <input class="min-w-0 flex-1 bg-transparent text-[11px] text-text-primary placeholder:text-text-muted focus:outline-none"/></div> <div class="flex items-center gap-0.5" role="group"></div> <!> <!> <!> <!> <!> <!></div> <div class="min-h-0 flex-1 select-text overflow-y-auto px-3 py-2 font-mono text-[12px] leading-[1.65]"><!></div></div>'), vg = p('<div class="min-h-0 flex-1 overflow-hidden"><!></div>'), xg = p('<button type="button" class="absolute inset-0 z-[24] backdrop-blur-sm bg-black/10 cursor-default"></button> <div class="absolute right-0 inset-y-0 z-[25] flex w-[300px] flex-col overflow-hidden border-l border-line bg-bg-surface"><!></div>', 1), mg = p('<div class="absolute inset-y-0 right-0 z-30 bg-bg-base"><!></div>'), fg = p('<span>Luau</span> <span class="text-line">\xB7</span> <span>UTF-8</span> <span class="text-line">\xB7</span> <span> </span>', 1), _g = p('<footer class="flex h-[22px] shrink-0 items-center gap-3 border-t border-line bg-bg-base px-3 text-[11px] text-text-muted"><button><!></button> <div class="flex-1"></div> <!></footer>'), gg = p('<div class="flex flex-col gap-4"><div class="flex flex-col gap-1"><span class="text-[14px] font-semibold text-text-primary"> </span> <span class="text-[13px] text-text-muted"> </span></div> <div class="flex justify-end gap-2"><button class="h-8 rounded-md px-3 text-[13px] text-text-muted hover:text-text-primary transition-colors cursor-pointer"> </button> <button class="h-8 rounded-md bg-text-primary px-3.5 text-[13px] font-medium text-bg-base hover:brightness-95 transition-[filter] cursor-pointer"> </button></div></div>'), bg = p(`<main class="app-shell absolute inset-0 z-10 flex flex-col overflow-hidden bg-bg-base text-text-primary"><header data-tauri-drag-region="" role="presentation" class="app-titlebar relative flex h-9 shrink-0 items-center bg-bg-base pr-0"><div data-tauri-drag-region="" class="flex w-[60px] shrink-0 items-center justify-center text-text-primary"><!></div> <!> <div data-tauri-drag-region="" class="titlebar-drag-region flex-1 self-stretch"></div> <div class="mr-1 flex h-full items-center gap-0.5"><!> <!> <!> <!></div> <!> <!></header> <div class="workbench-shell relative flex min-h-0 flex-1 bg-bg-base"><div class="flex min-w-0 flex-1"><!> <div><!> <section class="flex min-w-0 flex-1 flex-col bg-bg-base"><div><!> <div><button class="flex h-7 items-center gap-1.5 rounded-md px-2 text-[12px] font-medium text-text-secondary transition-colors duration-[120ms] cursor-pointer hover:bg-bg-active hover:text-text-primary disabled:pointer-events-none disabled:opacity-35"><!> <span class="toolbar-label svelte-1uha8ag"> </span></button> <button class="flex h-7 items-center gap-1.5 rounded-md px-2 text-[12px] font-medium text-text-secondary transition-colors duration-[120ms] hover:bg-bg-active hover:text-text-primary cursor-pointer disabled:pointer-events-none disabled:opacity-35"><!> <span class="toolbar-label svelte-1uha8ag"> </span></button> <button class="flex h-7 items-center gap-1.5 rounded-md px-2 text-[12px] font-medium text-text-secondary transition-colors duration-[120ms] hover:bg-bg-active hover:text-text-primary cursor-pointer"><!> <span class="toolbar-label svelte-1uha8ag"> </span></button> <button class="flex h-7 items-center gap-1.5 rounded-md px-2 text-[12px] font-medium text-text-secondary transition-colors duration-[120ms] hover:bg-bg-active hover:text-text-primary cursor-pointer disabled:pointer-events-none disabled:opacity-35"><!> <span class="toolbar-label svelte-1uha8ag"> </span></button> <button class="flex h-7 items-center gap-1.5 rounded-md px-2 text-[12px] font-medium text-text-secondary transition-colors duration-[120ms] hover:bg-bg-active hover:text-text-primary cursor-pointer disabled:pointer-events-none disabled:opacity-35"><!> <span class="toolbar-label svelte-1uha8ag"> </span></button> <!> <button><img src="/launchers/roblox.png" alt="" class="mono-icon size-[13px] object-contain opacity-80"/> <span class="toolbar-label svelte-1uha8ag"> </span></button> <div class="flex-1"></div> <button class="flex h-7 items-center gap-1.5 rounded-md bg-text-primary px-2.5 text-[12px] font-medium text-bg-base
							transition-[filter,opacity] duration-[120ms] ease-out cursor-pointer
							hover:brightness-95 active:brightness-90
							disabled:pointer-events-none disabled:opacity-50"><!> <span class="toolbar-label svelte-1uha8ag"> </span></button></div> <div class="editor-stage relative flex min-h-0 flex-1 flex-col overflow-hidden"><div class="editor-bg"></div> <div class="relative min-h-0 flex-1 overflow-hidden"><div><!></div> <!></div></div> <!></div> <!></section></div></div> <!> <!></div> <!> <!> <!> <!></main>`);
function $g(n, i) {
  Pr(i, true);
  const o = () => _t(ua, "$current_page", A), x = () => _t(Jn, "$console_open", A), d = () => _t(Y, "$roblox_instances", A), u = () => _t(Hr, "$t", A), y = () => _t(L, "$install_health", A), f = () => _t(D, "$seen_clients", A), $ = () => _t(F, "$saved_accounts", A), m = () => _t(Wa, "$fx_on", A), C = () => _t(_, "$launching", A), [A, N] = Rr(), X = hc(), Y = aa.instances, D = aa.last_seen, F = pa.records;
  let K = M(Yr([])), be = M(null), ue = M(true), U = M(true);
  const Ae = S(() => e(ue) && e(U));
  let Ie = M(""), pe = M(null), R = M(null), j = M(null), w = M(true), z = M(true), b = M(true), P = M(true), ae = M(true), se = M(true), te = M(true), je = M(true), fe = M(true), ct = M("left"), Oe = M(200), Ye = M(192), at = M("justify"), _e = M(false), O = M(false), ee = M(false), re = M(false);
  function Ue(k) {
    k.preventDefault();
    const Ne = k.clientY, J = e(Ye);
    function jt(Xt) {
      const Ze = Ne - Xt.clientY;
      l(Ye, Math.max(80, Math.min(600, J + Ze)), true);
    }
    function Mt() {
      window.removeEventListener("mousemove", jt), window.removeEventListener("mouseup", Mt);
    }
    window.addEventListener("mousemove", jt), window.addEventListener("mouseup", Mt);
  }
  function st(k) {
    k.preventDefault();
    const Ne = k.clientX, J = e(Oe);
    function jt(Xt) {
      const Ze = e(ct) === "right" ? Ne - Xt.clientX : Xt.clientX - Ne, xr = Math.max(160, Math.min(400, J + Ze));
      l(Oe, xr, true);
    }
    function Mt() {
      hr.set_value("workbench.sidebar_width", e(Oe)), window.removeEventListener("mousemove", jt), window.removeEventListener("mouseup", Mt);
    }
    window.addEventListener("mousemove", jt), window.addEventListener("mouseup", Mt);
  }
  let dt = M(Yr({})), Pe = M(false), nt = M(null), Pt = M(null), xe = M(null);
  const We = zs((k) => l(Pt, k, true)), vt = zs((k) => l(xe, k, true));
  let rt = M(true), ce = M(Yr([])), Ut = M(""), Rt = M(true), Ge = M(null), we = M("all"), V = M("all"), yt = M(true), It = M("general");
  Ba(() => {
    const k = ft.subscribe((Ze) => {
      l(K, Ze.files, true), l(be, Ze.active, true);
    });
    X.isFullscreen().then((Ze) => l(O, Ze, true)).catch(() => {
    });
    const Ne = X.onResized(async () => {
      l(O, await X.isFullscreen(), true);
    });
    let J;
    const jt = Vo.subscribe((Ze) => {
      var or;
      const xr = (or = Ze.at(-1)) == null ? void 0 : or.id, Fr = xr !== void 0 && xr !== J;
      if (Fr) {
        const Gr = [];
        for (let va = Ze.length - 1; va >= 0 && Gr.length < 50 && Ze[va].id !== J; va--) Gr.push(Ze[va].id);
        F_(Gr);
      }
      J = xr, l(ce, Ze, true), e(rt) && Fr && qt();
    }), Mt = hr.subscribe((Ze) => {
      l(dt, Ze ?? {}, true), l(w, (Ze == null ? void 0 : Ze["editor.confirm_close"]) !== false), l(b, (Ze == null ? void 0 : Ze["window.show_menubar"]) !== false), l(z, (Ze == null ? void 0 : Ze["window.show_navbar"]) !== false), l(P, (Ze == null ? void 0 : Ze["window.show_statusbar"]) !== false), l(ae, (Ze == null ? void 0 : Ze["window.show_explorer"]) !== false), l(se, (Ze == null ? void 0 : Ze["explorer.show_library"]) !== false), l(te, (Ze == null ? void 0 : Ze["explorer.show_scripts"]) !== false), l(je, (Ze == null ? void 0 : Ze["explorer.show_workspace"]) !== false), l(fe, (Ze == null ? void 0 : Ze["explorer.show_autoexec"]) !== false), l(ct, (Ze == null ? void 0 : Ze["workbench.sidebar_position"]) === "right" ? "right" : "left", true), l(Oe, Number((Ze == null ? void 0 : Ze["workbench.sidebar_width"]) ?? 200), true), l(at, ["left", "right", "center", "justify"].includes(Ze == null ? void 0 : Ze["workbench.panel_alignment"]) ? Ze == null ? void 0 : Ze["workbench.panel_alignment"] : "justify", true), l(rt, (Ze == null ? void 0 : Ze["console.auto_open"]) !== false), l(yt, (Ze == null ? void 0 : Ze["console.timestamps"]) !== false);
    });
    ft.on_close_request((Ze) => {
      const xr = e(K).find((Fr) => Fr.id === Ze);
      xr && Re(xr);
    }), window.addEventListener("keydown", Ct, true), aa.init_events();
    const Xt = C_();
    return () => {
      Xt(), k(), jt(), Mt(), Ne.then((Ze) => Ze()), window.removeEventListener("keydown", Ct, true), aa.dispose();
    };
  });
  const er = [{ key: "keybind.execute", run: () => nr() }, { key: "keybind.new_script", run: () => Dt() }, { key: "keybind.open_file", run: () => Nt() }, { key: "keybind.save", run: () => W() }, { key: "keybind.save_as", run: () => ft.save_file_as() }, { key: "keybind.close_tab", run: () => {
    const k = ft.get_active_file();
    k && Re(k);
  } }, { key: "keybind.close_all_tabs", run: () => ze() }, { key: "keybind.next_tab", run: () => B(1) }, { key: "keybind.previous_tab", run: () => B(-1) }, { key: "keybind.open_settings", run: () => qe() }, { key: "keybind.undo", run: () => ft.run_action("undo"), editorOnly: true }, { key: "keybind.redo", run: () => ft.run_action("redo"), editorOnly: true }, { key: "keybind.cut", run: () => ft.run_action("editor.action.clipboardCutAction"), editorOnly: true }, { key: "keybind.copy", run: () => ft.run_action("editor.action.clipboardCopyAction"), editorOnly: true }, { key: "keybind.paste", run: () => ft.run_action("editor.action.clipboardPasteAction"), editorOnly: true }, { key: "keybind.find", run: () => ft.toggle_find(), editorOnly: true }, { key: "keybind.replace", run: () => ft.trigger_replace(), editorOnly: true }, { key: "keybind.toggle_line_comment", run: () => ft.run_action("editor.action.commentLine"), editorOnly: true }, { key: "keybind.toggle_block_comment", run: () => ft.run_action("editor.action.blockComment"), editorOnly: true }, { key: "keybind.select_all", run: () => ft.run_action("editor.action.selectAll"), editorOnly: true }, { key: "keybind.expand_selection", run: () => ft.run_action("editor.action.smartSelect.expand"), editorOnly: true }, { key: "keybind.shrink_selection", run: () => ft.run_action("editor.action.smartSelect.shrink"), editorOnly: true }, { key: "keybind.copy_line_up", run: () => ft.run_action("editor.action.copyLinesUpAction"), editorOnly: true }, { key: "keybind.copy_line_down", run: () => ft.run_action("editor.action.copyLinesDownAction"), editorOnly: true }, { key: "keybind.move_line_up", run: () => ft.run_action("editor.action.moveLinesUpAction"), editorOnly: true }, { key: "keybind.move_line_down", run: () => ft.run_action("editor.action.moveLinesDownAction"), editorOnly: true }, { key: "keybind.duplicate_selection", run: () => ft.run_action("editor.action.duplicateSelection"), editorOnly: true }, { key: "keybind.add_cursor_above", run: () => ft.run_action("editor.action.insertCursorAbove"), editorOnly: true }, { key: "keybind.add_cursor_below", run: () => ft.run_action("editor.action.insertCursorBelow"), editorOnly: true }, { key: "keybind.add_cursors_to_line_ends", run: () => ft.run_action("editor.action.insertCursorAtEndOfEachLineSelected"), editorOnly: true }, { key: "keybind.add_next_occurrence", run: () => ft.run_action("editor.action.addSelectionToNextFindMatch"), editorOnly: true }, { key: "keybind.add_previous_occurrence", run: () => ft.run_action("editor.action.addSelectionToPreviousFindMatch"), editorOnly: true }, { key: "keybind.select_all_occurrences", run: () => ft.run_action("editor.action.selectHighlights"), editorOnly: true }, { key: "keybind.command_palette", run: () => ft.run_action("editor.action.quickCommand"), editorOnly: true }, { key: "keybind.toggle_navbar", run: () => ne() }, { key: "keybind.toggle_explorer", run: () => q() }, { key: "keybind.toggle_console", run: ut }, { key: "keybind.toggle_word_wrap", run: () => Le("editor.word_wrap", e(He)) }, { key: "keybind.toggle_minimap", run: () => Le("editor.minimap", e(At)) }, { key: "keybind.open_editor", run: () => ua.goto("editor") }, { key: "keybind.open_hub", run: () => ua.goto("script_hub") }, { key: "keybind.open_versions", run: () => ua.goto("versions") }, { key: "keybind.open_welcome", run: () => mt() }, { key: "keybind.launch_roblox", run: () => Wr.launch() }, { key: "keybind.open_clients", run: () => {
    ua.goto("editor"), l(Qt, true);
  } }, { key: "keybind.clear_console", run: () => he() }, { key: "keybind.copy_console", run: () => ye() }, { key: "keybind.toggle_console_auto_scroll", run: () => l(Rt, !e(Rt)) }, { key: "keybind.open_discord", run: () => Be("olemad") }, { key: "keybind.open_youtube", run: () => Tn("https://www.youtube.com/@MadGo1000") }];
  function Ht(k) {
    return !(k instanceof HTMLElement) || k.closest(".monaco-editor") ? false : !!k.closest("input, textarea, select, [contenteditable='true']");
  }
  function $t(k) {
    return k instanceof HTMLElement && !!k.closest(".monaco-editor");
  }
  function Ct(k) {
    const Ne = wc(k);
    if (!Ne || Ht(k.target)) return;
    const J = $t(k.target);
    if (J && e(dt)["keybind.paste"] === Ne) return;
    for (const Mt of er) if (e(dt)[Mt.key] === Ne && (!Mt.editorOnly || e(bt))) {
      k.preventDefault(), k.stopPropagation(), Mt.run();
      return;
    }
    const jt = er.find((Mt) => kc[Mt.key] === Ne);
    jt && jt.key !== "keybind.execute" && !(J && jt.key === "keybind.paste") && e(dt)[jt.key] !== Ne && (k.preventDefault(), k.stopPropagation());
  }
  const bt = S(() => e(K).find((k) => k.id === e(be)) ?? null), Tt = S(() => e(U) || e(K).length === 0), Vt = S(() => o() === "editor" && !e(Ae)), ge = S(() => e(Vt) && x()), H = S(() => d().length), ke = S(() => d().filter((k) => k.attached).length), _ = Wr.launching, L = Wr.health, Ve = S(() => e(H) === 0 ? u()("No client") : e(ke) === 0 ? e(H) === 1 ? u()("1 client \xB7 connecting") : u()("{count} clients \xB7 connecting", { count: e(H) }) : e(ke) === 1 ? u()("1 connected") : u()("{count} connected", { count: e(ke) })), He = S(() => e(dt)["editor.word_wrap"] === true), At = S(() => e(dt)["editor.minimap"] !== false), gt = S(() => Number(e(dt)["editor.tab_size"] ?? 4));
  let Fe = M(null), ve = M(false);
  async function xt() {
    e(Fe) && (l(ve, false), await so(), l(ve, e(Fe).scrollWidth > e(Fe).clientWidth));
  }
  xa(() => {
    u();
    const k = e(Fe);
    if (!k) return;
    const Ne = new ResizeObserver(() => void xt());
    return Ne.observe(k), xt(), () => Ne.disconnect();
  });
  const Ot = S(() => e(z)), Mr = [{ page: "editor", icon: "file-code", label: "Editor" }, { page: "script_hub", icon: "compass", label: "Hub" }, { page: "versions", icon: "download", label: "Versions" }, { page: "accounts", icon: "user", label: "Accounts" }];
  let Qt = M(false);
  xa(() => {
    o() !== "editor" && l(Qt, false);
  });
  function Sr() {
    requestAnimationFrame(() => {
      ft.force_layout(), requestAnimationFrame(() => {
        ft.force_layout(), ft.focus();
      });
    });
  }
  const ar = S(() => `${e(K).map((k) => k.id).join("|")}::${e(be) ?? ""}`);
  xa(() => {
    e(ar), o() === "editor" && Sr();
  });
  async function Te() {
    await X.isMaximized() ? await X.unmaximize() : await X.maximize();
  }
  function le(k) {
    const Ne = k.target;
    Ne instanceof HTMLElement && (Ne.closest("button, input, textarea, select, a, [role='tab']") || X.startDragging());
  }
  function q() {
    const k = !e(ae);
    l(ae, k), hr.set_value("window.show_explorer", k);
  }
  function ne() {
    const k = !e(z);
    l(z, k), hr.set_value("window.show_navbar", k);
  }
  function et() {
    const k = !e(b);
    l(b, k), hr.set_value("window.show_menubar", k);
  }
  function Ke() {
    const k = !e(P);
    l(P, k), hr.set_value("window.show_statusbar", k);
  }
  function qt() {
    e(Vt) && Jn.set(true);
  }
  function ut() {
    e(Vt) && Jn.update((k) => !k);
  }
  function zt(k) {
    l(ct, k, true), hr.set_value("workbench.sidebar_position", k);
  }
  function Kt(k) {
    l(at, k, true), hr.set_value("workbench.panel_alignment", k), qt();
  }
  async function $e() {
    const k = !await X.isFullscreen();
    await X.setFullscreen(k), l(O, k);
  }
  function me() {
    l(_e, false), hr.set_value("window.show_menubar", false), hr.set_value("window.show_navbar", false), hr.set_value("window.show_explorer", false), hr.set_value("window.show_statusbar", false), Jn.set(false);
  }
  async function it() {
    hr.set_value("window.show_menubar", true), hr.set_value("window.show_navbar", true), hr.set_value("window.show_explorer", true), hr.set_value("window.show_statusbar", true), hr.set_value("workbench.sidebar_position", "left"), hr.set_value("workbench.panel_alignment", "justify"), await X.isFullscreen() && (await X.setFullscreen(false), l(O, false));
  }
  function Le(k, Ne) {
    hr.set_value(k, !Ne);
  }
  function De(k) {
    k.stopPropagation();
  }
  function qe(k = "general") {
    l(It, k, true), ua.goto("settings");
  }
  function tt() {
    l(re, false), l(ee, true);
  }
  function Et() {
    l(re, true), l(ee, false);
  }
  xa(() => {
    y() && !y().ready && !e(re) && l(ee, true);
  });
  async function Xe() {
    l(Qt, false), await go.clear();
  }
  function B(k) {
    if (e(K).length !== 0) {
      if (l(U, false), ua.goto("editor"), e(K).length < 2) {
        const Ne = e(bt) ?? e(K)[0];
        Ne && ft.switch_to(Ne.id);
      } else ft.cycle_tab(k);
      Sr();
    }
  }
  function Re(k) {
    l(j, null), e(w) ? (l(R, k, true), l(pe, k, true)) : ft.close_file(k.id);
  }
  function I(k, Ne) {
    k.stopPropagation(), Re(Ne);
  }
  async function T() {
    const k = e(pe), Ne = e(j) !== null;
    l(pe, null), l(R, null), k && (await ft.close_file(k.id), Ne && e(j) !== null && await Q());
  }
  async function Q() {
    const k = e(j);
    if (k === null) return;
    const Ne = new Set(k), J = e(K).filter((Mt) => Ne.has(Mt.id)), jt = e(w) ? J.find((Mt) => Mt.dirty) : void 0;
    if (jt) {
      l(R, jt, true), l(pe, jt, true);
      return;
    }
    l(j, null);
    for (const Mt of J) await ft.close_file(Mt.id);
  }
  async function ze() {
    e(K).length !== 0 && (l(j, e(K).map((k) => k.id), true), await Q());
  }
  function ot() {
    l(pe, null), l(R, null), l(j, null);
  }
  function ht(k) {
    l(U, false), ft.switch_to(k.id), ua.goto("editor");
  }
  function mt() {
    l(ue, true), l(U, true), ua.goto("editor");
  }
  function wt() {
    if (e(K).length === 0) return;
    l(ue, false), l(U, false);
    const k = e(K).find((Ne) => Ne.id === e(be)) ?? e(K)[0];
    k && ft.switch_to(k.id), ua.goto("editor");
  }
  xa(() => {
    e(K).length === 0 && (l(ue, true), l(U, true));
  });
  async function Dt() {
    l(U, false), await ft.create_file(), ua.goto("editor"), Sr();
  }
  async function Nt() {
    l(U, false), await ft.open_file_dialog(), ua.goto("editor");
  }
  async function Gt(k) {
    l(U, false), await ft.create_file_with_content(k.name, k.content), ua.goto("editor");
  }
  async function nr() {
    if (e(Pe)) return;
    const k = ft.get_active_file();
    if (!k) {
      Wt.warning("Open a script before executing");
      return;
    }
    const Ne = [...dn(aa.executeTargets)], J = dn(aa.instances).map((Xt) => Xt.pid), jt = Ne.length > 0 ? Ne : J;
    if (jt.length === 0) {
      Wt.warning("No Roblox client is running", { message: "Launch Roblox first." });
      return;
    }
    l(Pe, true), ua.goto("editor");
    const Mt = ft.get_active_content();
    Hs.add({ name: k.name, content: Mt });
    try {
      await Promise.all(jt.map((Xt) => aa.execute(Xt, Mt)));
    } catch (Xt) {
      Wt.error("Execution failed", { message: String(Xt) });
    } finally {
      l(Pe, false);
    }
  }
  async function W() {
    try {
      await ft.save_file();
      const k = ft.get_active_file();
      k && !k.dirty && !k.untitled && We("ok");
    } catch (k) {
      Wt.error("Couldn't save file", { message: String(k) }), We("fail"), dl(e(nt));
    }
  }
  function he() {
    Vo.clear(), qt();
  }
  function ie(k) {
    const Ne = k.data === void 0 ? "" : ` ${JSON.stringify(k.data, null, 2)}`, J = e(Ir) && k.pid !== void 0 ? e(tr).get(k.pid) : void 0;
    return `[${k.time}] ${J ? `[${J.label}] ` : ""}${k.message}${Ne}`;
  }
  async function G(k, Ne) {
    if (k) try {
      await navigator.clipboard.writeText(k), Wt.success(Ne);
    } catch {
      const J = document.createElement("textarea");
      J.value = k, J.style.position = "fixed", J.style.opacity = "0", document.body.appendChild(J), J.select();
      const jt = document.execCommand("copy");
      J.remove(), jt ? Wt.success(Ne) : Wt.error("Couldn't copy to the clipboard");
    }
  }
  const Ee = (k) => G(ie(k), "Line copied"), ye = () => G(e(Ft).map(ie).join(`
`), "Console output copied");
  async function oe() {
    const k = e(Ft).map(ie).join(`
`);
    if (k) try {
      const Ne = (/* @__PURE__ */ new Date()).toISOString().slice(0, 19).replace(/[T:]/g, "-"), J = await Os({ defaultPath: `madium-console-${Ne}.txt`, filters: [{ name: "Log", extensions: ["txt", "log"] }] });
      if (!J) return;
      await xo(J, k), Wt.success("Console log saved");
    } catch (Ne) {
      Wt.error("Couldn't save the console log", { message: String(Ne) });
    }
  }
  const Je = () => void hr.set_value("console.timestamps", !e(yt));
  function Ce(k) {
    ft.reveal_line(k) || Wt.info("Open the script to jump to that line");
  }
  const Qe = new RegExp("(?<=[\\]\\w.]):(\\d+):|\\bline (\\d+)\\b", "g");
  function de(k, Ne) {
    const J = [], jt = (Xt) => {
      if (!Xt) return;
      if (!Ne) return void J.push({ text: Xt, kind: "text" });
      const Ze = Xt.toLowerCase(), xr = Ne.toLowerCase();
      let Fr = 0;
      for (let or = Ze.indexOf(xr); or !== -1; or = Ze.indexOf(xr, Fr)) or > Fr && J.push({ text: Xt.slice(Fr, or), kind: "text" }), J.push({ text: Xt.slice(or, or + xr.length), kind: "match" }), Fr = or + xr.length;
      Fr < Xt.length && J.push({ text: Xt.slice(Fr), kind: "text" });
    };
    let Mt = 0;
    for (const Xt of k.matchAll(Qe)) jt(k.slice(Mt, Xt.index)), J.push({ text: Xt[0], kind: "line", line: Number(Xt[1] ?? Xt[2]) }), Mt = (Xt.index ?? 0) + Xt[0].length;
    return jt(k.slice(Mt)), J;
  }
  const Se = S(() => z_({ hasActiveFile: !!e(bt), hasFiles: e(K).length > 0, showNavbar: e(z), showExplorer: e(ae), showConsole: e(ge), consoleAvailable: e(Vt), wordWrap: e(He), minimap: e(At), autoScroll: e(Rt), canRun: !e(Pe) && !e(Tt), hasConsoleOutput: e(ce).length > 0, shortcuts: e(dt) }, { newScript: () => {
    Dt();
  }, openFile: () => {
    Nt();
  }, save: () => {
    W();
  }, saveAs: () => {
    ft.save_file_as();
  }, closeTab: () => {
    const k = ft.get_active_file();
    k && Re(k);
  }, closeAllTabs: () => {
    ze();
  }, undo: () => ft.run_action("undo"), redo: () => ft.run_action("redo"), cut: () => ft.run_action("editor.action.clipboardCutAction"), copy: () => ft.run_action("editor.action.clipboardCopyAction"), paste: () => ft.run_action("editor.action.clipboardPasteAction"), find: () => ft.toggle_find(), replace: () => ft.trigger_replace(), editorAction: (k) => ft.run_action(k), toggleNavbar: ne, toggleExplorer: q, toggleConsole: ut, toggleWordWrap: () => Le("editor.word_wrap", e(He)), toggleMinimap: () => Le("editor.minimap", e(At)), toggleAutoScroll: () => l(Rt, !e(Rt)), openEditor: () => ua.goto("editor"), openHub: () => ua.goto("script_hub"), openVersions: () => ua.goto("versions"), openSettings: () => qe(), openKeybinds: () => qe("keybinds"), runScript: () => {
    nr();
  }, launchRoblox: () => Wr.launch(), openClients: () => {
    ua.goto("editor"), l(Qt, true);
  }, clearConsole: he, copyConsole: ye, openDiscord: () => {
    Be("olemad");
  }, openYouTube: () => {
    Tn("https://www.youtube.com/@MadGo1000");
  }, openWelcome: mt, nextTab: () => B(1), previousTab: () => B(-1) }));
  async function Be(k) {
    try {
      await Tn(`discord://-/invite/${k}`);
    } catch {
      await Tn(`https://discord.gg/${k}`);
    }
  }
  const lt = { log: { text: "text-text-primary", row: "", icon: null }, info: { text: "text-info", row: "", icon: "info" }, warn: { text: "text-warning", row: "bg-warning-soft", icon: "alert-triangle" }, error: { text: "text-danger", row: "bg-danger-soft", icon: "x-circle" } }, pt = [{ value: "all", label: "All", tone: "" }, { value: "log", label: "Log", tone: "" }, { value: "info", label: "Info", tone: "text-info" }, { value: "warn", label: "Warnings", tone: "text-warning" }, { value: "error", label: "Errors", tone: "text-danger" }];
  xa(() => {
    e(ce).length, !(!e(Rt) || !e(Ge)) && requestAnimationFrame(() => {
      e(Ge) && (e(Ge).scrollTop = e(Ge).scrollHeight);
    });
  });
  const Lt = ["#5AA9FF", "#B784FF", "#F2B544", "#3FD08A", "#FF7A9C", "#40C9C9", "#FF9254", "#9DD45A"], kt = S(() => {
    const k = /* @__PURE__ */ new Map();
    for (const J of e(ce)) {
      if (J.pid === void 0) continue;
      const jt = k.get(J.pid) ?? { lines: 0, errors: 0 };
      jt.lines++, J.level === "error" && jt.errors++, k.set(J.pid, jt);
    }
    const Ne = new Set(d().map((J) => J.pid));
    for (const J of Ne) k.has(J) || k.set(J, { lines: 0, errors: 0 });
    return [...k].map(([J, jt]) => ({ pid: J, c: jt, inst: d().find((Mt) => Mt.pid === J) ?? f().get(J) })).sort((J, jt) => {
      var Mt, Xt;
      return (((Mt = J.inst) == null ? void 0 : Mt.start_time) ?? 1 / 0) - (((Xt = jt.inst) == null ? void 0 : Xt.start_time) ?? 1 / 0) || J.pid - jt.pid;
    }).map(({ pid: J, c: jt, inst: Mt }, Xt) => {
      var or;
      const Ze = (Mt == null ? void 0 : Mt.username) || null, xr = Mt == null ? void 0 : Mt.user_id, Fr = xr ? (or = $().find((Gr) => Gr.userId === xr)) == null ? void 0 : or.alias : "";
      return { pid: J, label: Fr || Ze || `PID #${J}`, username: Ze, avatar: (Mt == null ? void 0 : Mt.avatar_url) ?? "", color: Lt[Xt % Lt.length], running: Ne.has(J), lines: jt.lines, errors: jt.errors };
    });
  }), tr = S(() => new Map(e(kt).map((k) => [k.pid, k]))), Cr = S(() => e(kt).length >= 2 || e(V) !== "all"), Ir = S(() => e(V) === "all" && e(kt).filter((k) => k.lines > 0).length >= 2);
  xa(() => {
    e(V) !== "all" && !e(tr).has(e(V)) && l(V, "all");
  });
  let Lr = false;
  xa(() => {
    Lr || e(kt).length < 2 || $().length > 0 || (Lr = true, pa.load());
  });
  const cr = S(() => e(V) === "all" ? e(ce) : e(ce).filter((k) => k.pid === void 0 || k.pid === e(V))), Ft = S(() => e(cr).filter((k) => !(e(we) !== "all" && k.level !== e(we) || e(Ut) && !k.message.toLowerCase().includes(e(Ut).toLowerCase())))), dr = S(() => {
    const k = [];
    for (const Ne of e(Ft)) {
      const J = k.at(-1);
      J && Ne.data === void 0 && J.entry.data === void 0 && J.entry.level === Ne.level && J.entry.message === Ne.message && J.entry.pid === Ne.pid ? (J.count++, J.entry = { ...J.entry, time: Ne.time }) : k.push({ entry: Ne, count: 1 });
    }
    return k;
  }), Zt = S(() => {
    const k = { all: e(cr).length, log: 0, info: 0, warn: 0, error: 0 };
    for (const Ne of e(cr)) k[Ne.level]++;
    return k;
  }), wr = S(() => e(at) === "justify" ? "100%" : "min(760px, 72%)"), $r = S(() => e(at) === "right" ? "flex-end" : e(at) === "center" ? "center" : "flex-start"), zr = S(() => e(at) === "justify" ? "" : e(at) === "center" ? "border-left:1px solid var(--theme-line);border-right:1px solid var(--theme-line);" : e(at) === "right" ? "border-left:1px solid var(--theme-line);" : "border-right:1px solid var(--theme-line);");
  var ia = bg(), oa = r(ia), Dr = r(oa), Nr = r(Dr);
  Vs(Nr, { size: 20 }), t(Dr);
  var Zr = a(Dr, 2);
  {
    var fa = (k) => {
      Ff(k, { get menus() {
        return e(Se);
      } });
    };
    h(Zr, (k) => {
      e(b) && k(fa);
    });
  }
  var za = a(Zr, 4), Sa = r(za);
  Er(Sa, { label: "Customize Layout", children: (k, Ne) => {
    var J = O_(), jt = r(J);
    E(jt, { name: "layout-customize", size: 15 }), t(J), v((Mt) => {
      Z(J, "aria-label", Mt), Me(J, 1, `grid size-7 place-items-center rounded text-text-muted transition-colors duration-[120ms] hover:bg-bg-active hover:text-text-primary cursor-pointer ${e(_e) ? "bg-bg-active text-text-primary" : ""}`);
    }, [() => u()("Customize Layout")]), g("mousedown", J, (Mt) => Mt.stopPropagation()), g("click", J, (Mt) => {
      Mt.stopPropagation(), l(_e, !e(_e));
    }), g("dblclick", J, De), c(k, J);
  }, $$slots: { default: true } });
  var gr = a(Sa, 2);
  Er(gr, { label: "Toggle Activity Bar", children: (k, Ne) => {
    var J = D_(), jt = r(J);
    E(jt, { name: "layout-navbar", size: 15 }), t(J), v((Mt) => {
      Z(J, "aria-label", Mt), Me(J, 1, `grid size-7 place-items-center rounded text-text-muted transition-colors duration-[120ms] hover:bg-bg-active hover:text-text-primary cursor-pointer ${e(z) ? "text-text-primary" : ""}`);
    }, [() => u()("Toggle Activity Bar")]), g("click", J, ne), g("dblclick", J, De), c(k, J);
  }, $$slots: { default: true } });
  var Ur = a(gr, 2);
  Er(Ur, { label: "Toggle Explorer", children: (k, Ne) => {
    var J = U_(), jt = r(J);
    E(jt, { name: "layout-sidebar", size: 15 }), t(J), v((Mt) => {
      J.disabled = o() !== "editor", Z(J, "aria-label", Mt), Me(J, 1, `grid size-7 place-items-center rounded text-text-muted transition-colors duration-[120ms] hover:bg-bg-active hover:text-text-primary cursor-pointer disabled:pointer-events-none disabled:opacity-35 ${e(ae) ? "text-text-primary" : ""}`);
    }, [() => u()("Toggle Explorer")]), g("click", J, q), g("dblclick", J, De), c(k, J);
  }, $$slots: { default: true } });
  var sa = a(Ur, 2);
  Er(sa, { label: "Toggle Console", children: (k, Ne) => {
    var J = B_(), jt = r(J);
    E(jt, { name: "layout-panel", size: 15 }), t(J), v((Mt) => {
      J.disabled = !e(Vt), Z(J, "aria-label", Mt), Me(J, 1, `grid size-7 place-items-center rounded text-text-muted transition-colors duration-[120ms] hover:bg-bg-active hover:text-text-primary cursor-pointer disabled:pointer-events-none disabled:opacity-35 ${e(ge) ? "text-text-primary" : ""}`);
    }, [() => u()("Toggle Console")]), g("click", J, ut), g("dblclick", J, De), c(k, J);
  }, $$slots: { default: true } }), t(za);
  var ka = a(za, 2);
  yc(ka, {});
  var Ta = a(ka, 2);
  Uf(Ta, { get open() {
    return e(_e);
  }, get showMenuBar() {
    return e(b);
  }, get showActivityBar() {
    return e(z);
  }, get showExplorer() {
    return e(ae);
  }, get showPanel() {
    return e(ge);
  }, get showStatusBar() {
    return e(P);
  }, get sidebarPosition() {
    return e(ct);
  }, get panelAlignment() {
    return e(at);
  }, get fullscreen() {
    return e(O);
  }, onclose: () => l(_e, false), onrestoredefaults: it, ontogglemenubar: et, ontoggleactivitybar: ne, ontoggleexplorer: q, ontogglepanel: ut, ontogglestatusbar: Ke, onsetsidebarposition: zt, onsetpanelalignment: Kt, ontogglefullscreen: $e, onzenmode: me }), t(oa);
  var _a = a(oa, 2), Aa = r(_a), Ya = r(Aa);
  {
    var on = (k) => {
      var Ne = H_(), J = r(Ne);
      Jt(J, 21, () => Mr, (Xt) => Xt.page, (Xt, Ze) => {
        Er(Xt, { get label() {
          return e(Ze).label;
        }, side: "right", children: (xr, Fr) => {
          var or = W_(), Gr = r(or), va = a(Gr, 2);
          E(va, { get name() {
            return e(Ze).icon;
          }, size: 19 }), t(or), v((Fa) => {
            Z(or, "data-nav", e(Ze).page), Me(or, 1, `group relative grid h-[50px] w-full place-items-center cursor-pointer
							transition-[color,opacity] duration-[140ms] ease-out
							${o() === e(Ze).page ? "text-text-primary opacity-100" : "text-text-secondary opacity-55 hover:opacity-100"}`), Z(or, "aria-label", Fa), Me(Gr, 1, `pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 w-[2px] rounded-r-full bg-text-primary
								transition-[transform,opacity] duration-[180ms] ease-out
								${o() === e(Ze).page ? m() ? "h-6 opacity-0 scale-y-100" : "h-6 opacity-100 scale-y-100" : "h-4 opacity-0 scale-y-50 group-hover:opacity-40 group-hover:scale-y-75"}`);
          }, [() => u()(e(Ze).label)]), g("click", or, () => ua.goto(e(Ze).page)), c(xr, or);
        }, $$slots: { default: true } });
      }), t(J), yr(J, (Xt, Ze) => ya == null ? void 0 : ya(Xt, Ze), () => ({ kind: "bar", bar: 24, key: o(), find: (Xt) => Xt.querySelector(`[data-nav="${o()}"]`) }));
      var jt = a(J, 2), Mt = r(jt);
      Er(Mt, { label: "Settings", side: "right", children: (Xt, Ze) => {
        var xr = Y_(), Fr = r(xr);
        E(Fr, { name: "settings", size: 18 }), t(xr), v((or) => {
          Me(xr, 1, `grid h-[50px] w-full place-items-center cursor-pointer transition-opacity duration-[140ms] ${o() === "settings" ? "text-text-primary opacity-100" : "text-text-secondary opacity-55 hover:opacity-100"}`), Z(xr, "aria-label", or);
        }, [() => u()("Settings")]), g("click", xr, () => qe()), c(Xt, xr);
      }, $$slots: { default: true } }), t(jt), t(Ne), wa(3, Ne, () => qo), c(k, Ne);
    };
    h(Ya, (k) => {
      e(Ot) && k(on);
    });
  }
  var ja = a(Ya, 2);
  let Br;
  var Bt = r(ja);
  {
    var lr = (k) => {
      var Ne = G_(), J = r(Ne), jt = a(J, 2), Mt = r(jt), Xt = r(Mt), Ze = r(Xt, true);
      t(Xt);
      var xr = a(Xt, 2), Fr = r(xr);
      Er(Fr, { label: "New script", children: (Yt, mr) => {
        var Or = V_(), da = r(Or);
        E(da, { name: "plus", size: 14 }), t(Or), v((ha) => Z(Or, "aria-label", ha), [() => u()("New script")]), g("click", Or, Dt), c(Yt, Or);
      }, $$slots: { default: true } }), t(xr), t(Mt);
      var or = a(Mt, 2), Gr = r(or);
      E(Gr, { name: "search", size: 12, class: "shrink-0 text-text-muted" });
      var va = a(Gr, 2);
      la(va);
      var Fa = a(va, 2);
      {
        var xn = (Yt) => {
          var mr = q_(), Or = r(mr);
          E(Or, { name: "x", size: 10 }), t(mr), v((da) => Z(mr, "aria-label", da), [() => u()("Clear search")]), g("click", mr, () => l(Ie, "")), c(Yt, mr);
        };
        h(Fa, (Yt) => {
          e(Ie) && Yt(xn);
        });
      }
      t(or), t(jt);
      var Za = a(jt, 2), en = r(Za);
      {
        var mn = (Yt) => {
          Oc(Yt, { get filter() {
            return e(Ie);
          } });
        };
        h(en, (Yt) => {
          e(se) && Yt(mn);
        });
      }
      var fn = a(en, 2);
      {
        var Di = (Yt) => {
          Ki(Yt, { dir: "Scripts", label: "Scripts", icon: "lua", get filter() {
            return e(Ie);
          } });
        };
        h(fn, (Yt) => {
          e(te) && Yt(Di);
        });
      }
      var ui = a(fn, 2);
      {
        var Ui = (Yt) => {
          Ki(Yt, { dir: "Workspace", label: "Workspace", icon: "folder", get filter() {
            return e(Ie);
          } });
        };
        h(ui, (Yt) => {
          e(je) && Yt(Ui);
        });
      }
      var fr = a(ui, 2);
      {
        var br = (Yt) => {
          Ki(Yt, { dir: "AutoExecute", label: "Auto Execute", icon: "play", get filter() {
            return e(Ie);
          } });
        };
        h(fr, (Yt) => {
          e(fe) && Yt(br);
        });
      }
      t(Za), t(Ne), v((Yt, mr, Or) => {
        Me(Ne, 1, `relative flex shrink-0 flex-col bg-bg-base ${e(ct) === "right" ? "border-l" : "border-r"} border-line`), Xr(Ne, `width:${e(Oe) ?? ""}px`), Me(J, 1, `absolute inset-y-0 z-10 w-1 cursor-col-resize hover:bg-text-primary/10 active:bg-text-primary/20 transition-colors ${e(ct) === "right" ? "left-0" : "right-0"}`), Z(J, "aria-label", Yt), s(Ze, mr), Z(va, "placeholder", Or);
      }, [() => u()("Resize sidebar"), () => u()("Explorer"), () => u()("Search files...")]), g("mousedown", J, st), ma(va, () => e(Ie), (Yt) => l(Ie, Yt)), wa(3, Ne, () => qo), c(k, Ne);
    };
    h(Bt, (k) => {
      o() === "editor" && e(ae) && k(lr);
    });
  }
  var ur = a(Bt, 2), Ar = r(ur), Vr = r(Ar);
  If(Vr, { onswitch: ht, onclose: I, onnew: Dt, get welcome() {
    return e(ue);
  }, get welcomeActive() {
    return e(Ae);
  }, onwelcome: mt, onclosewelcome: wt });
  var _r = a(Vr, 2);
  let qr;
  var ba = r(_r), Ca = r(ba);
  {
    var sn = (k) => {
      vr(k, { size: 12 });
    }, Qa = (k) => {
      E(k, { name: "play", size: 12 });
    };
    h(Ca, (k) => {
      e(Pe) ? k(sn) : k(Qa, -1);
    });
  }
  var ir = a(Ca, 2), pr = r(ir, true);
  t(ir), t(ba), yr(ba, (k, Ne) => {
    var J;
    return (J = Ka) == null ? void 0 : J(k, Ne);
  }, () => e(ve) ? u()("Run") : "");
  var kr = a(ba, 2), ta = r(kr);
  E(ta, { name: "trash", size: 13 });
  var jr = a(ta, 2), Ha = r(jr, true);
  t(jr), t(kr), yr(kr, (k, Ne) => {
    var J;
    return (J = Ka) == null ? void 0 : J(k, Ne);
  }, () => e(ve) ? u()("Clear") : "");
  var Ra = a(kr, 2), vn = r(Ra);
  E(vn, { name: "folder-open", size: 13 });
  var Va = a(vn, 2), wn = r(Va, true);
  t(Va), t(Ra), yr(Ra, (k, Ne) => {
    var J;
    return (J = Ka) == null ? void 0 : J(k, Ne);
  }, () => e(ve) ? u()("Open") : "");
  var La = a(Ra, 2), In = r(La);
  Ss(In, { icon: "save", size: 13, get mark() {
    return e(Pt);
  } });
  var Nn = a(In, 2), xl = r(Nn, true);
  t(Nn), t(La), Na(La, (k) => l(nt, k), () => e(nt)), yr(La, (k, Ne) => {
    var J;
    return (J = Ka) == null ? void 0 : J(k, Ne);
  }, () => e(ve) ? u()("Save") : "");
  var kn = a(La, 2), yo = r(kn);
  Ss(yo, { icon: "copy", size: 13, get mark() {
    return e(xe);
  } });
  var wo = a(yo, 2), ml = r(wo, true);
  t(wo), t(kn), yr(kn, (k, Ne) => {
    var J;
    return (J = Ka) == null ? void 0 : J(k, Ne);
  }, () => e(ve) ? u()("Copy") : "");
  var ko = a(kn, 2);
  _f(ko, { get disabled() {
    return e(Tt);
  }, get compact() {
    return e(ve);
  } });
  var $n = a(ko, 2), $o = a(r($n), 2), fl = r($o, true);
  t($o), t($n), yr($n, (k, Ne) => {
    var J;
    return (J = Ka) == null ? void 0 : J(k, Ne);
  }, () => e(ve) ? u()("Clients") : "");
  var jn = a($n, 4), zo = r(jn);
  {
    var _l = (k) => {
      vr(k, { size: 11 });
    }, gl = (k) => {
      E(k, { name: "play", size: 11 });
    };
    h(zo, (k) => {
      C() ? k(_l) : k(gl, -1);
    });
  }
  var So = a(zo, 2), bl = r(So, true);
  t(So), t(jn), yr(jn, (k, Ne) => {
    var J;
    return (J = Ka) == null ? void 0 : J(k, Ne);
  }, () => e(ve) ? u()("Launch") : ""), t(_r), Na(_r, (k) => l(Fe, k), () => e(Fe));
  var Oi = a(_r, 2), Co = a(r(Oi), 2), Vn = r(Co);
  let Ao;
  var hl = r(Vn);
  Uc(hl, {}), t(Vn);
  var yl = a(Vn, 2);
  {
    var wl = (k) => {
      var Ne = K_(), J = r(Ne);
      Vm(J, { onnew: Dt, onopen: Nt, onhub: () => ua.goto("script_hub"), onopenrecent: Gt, onsettings: () => qe(), onsetup: tt }), t(Ne), c(k, Ne);
    };
    h(yl, (k) => {
      e(Ae) && k(wl);
    });
  }
  t(Co), t(Oi);
  var kl = a(Oi, 2);
  {
    var $l = (k) => {
      var Ne = pg(), J = r(Ne), jt = a(J, 2), Mt = r(jt);
      {
        var Xt = (fr) => {
          df(fr, { get value() {
            return e(V);
          }, get sources() {
            return e(kt);
          }, get total() {
            return e(ce).length;
          }, onchange: (br) => l(V, br, true) });
        }, Ze = (fr) => {
          var br = X_(), Yt = r(br, true);
          t(br), v((mr) => s(Yt, mr), [() => u()("Console")]), c(fr, br);
        };
        h(Mt, (fr) => {
          e(Cr) ? fr(Xt) : fr(Ze, -1);
        });
      }
      var xr = a(Mt, 4), Fr = r(xr);
      E(Fr, { name: "search", size: 11, class: "shrink-0 text-text-muted" });
      var or = a(Fr, 2);
      la(or), t(xr);
      var Gr = a(xr, 2);
      Jt(Gr, 21, () => pt, (fr) => fr.value, (fr, br) => {
        var Yt = ca(), mr = St(Yt);
        {
          var Or = (da) => {
            var ha = J_(), qa = r(ha), zn = r(qa, true);
            t(qa);
            var Sn = a(qa, 2), Bi = r(Sn, true);
            t(Sn), yr(Sn, (_n, Wi) => On == null ? void 0 : On(_n, Wi), () => e(br).value === "warn" || e(br).value === "error" ? e(Zt)[e(br).value] : 0), t(ha), v((_n) => {
              Z(ha, "aria-pressed", e(we) === e(br).value), Me(ha, 1, `flex h-6 items-center gap-1 rounded px-1.5 text-[11px] transition-colors cursor-pointer ${e(we) === e(br).value ? m() ? "text-text-primary" : "bg-bg-active text-text-primary" : "text-text-muted hover:text-text-primary"}`), s(zn, _n), Me(Sn, 1, `tabular-nums ${e(br).tone ?? ""}`, "svelte-1uha8ag"), s(Bi, e(Zt)[e(br).value]);
            }, [() => u()(e(br).label)]), g("click", ha, () => l(we, e(br).value, true)), c(da, ha);
          };
          h(mr, (da) => {
            (e(br).value === "all" || e(Zt)[e(br).value] > 0 || e(we) === e(br).value) && da(Or);
          });
        }
        c(fr, Yt);
      }), t(Gr), yr(Gr, (fr, br) => ya == null ? void 0 : ya(fr, br), () => ({ kind: "pill", cls: "rounded bg-bg-active", key: e(we), find: (fr) => fr.querySelector('[aria-pressed="true"]') }));
      var va = a(Gr, 2);
      {
        let fr = S(() => e(yt) ? u()("Hide timestamps") : u()("Show timestamps"));
        Er(va, { get label() {
          return e(fr);
        }, children: (br, Yt) => {
          var mr = Q_(), Or = r(mr);
          E(Or, { name: "clock", size: 12 }), t(mr), v((da) => {
            Z(mr, "aria-label", da), Z(mr, "aria-pressed", e(yt)), Me(mr, 1, `grid size-6 place-items-center rounded transition-colors cursor-pointer ${e(yt) ? "text-text-primary" : "text-text-muted hover:text-text-primary"}`);
          }, [() => u()("Toggle timestamps")]), g("click", mr, Je), c(br, mr);
        }, $$slots: { default: true } });
      }
      var Fa = a(va, 2);
      {
        let fr = S(() => e(Rt) ? u()("Auto-scroll on") : u()("Auto-scroll off"));
        Er(Fa, { get label() {
          return e(fr);
        }, children: (br, Yt) => {
          var mr = Z_(), Or = r(mr);
          E(Or, { name: "arrow-down", size: 12 }), t(mr), v((da) => {
            Z(mr, "aria-label", da), Z(mr, "aria-pressed", e(Rt)), Me(mr, 1, `grid size-6 place-items-center rounded transition-colors cursor-pointer ${e(Rt) ? "text-text-primary" : "text-text-muted hover:text-text-primary"}`);
          }, [() => u()("Toggle auto-scroll")]), g("click", mr, () => l(Rt, !e(Rt))), c(br, mr);
        }, $$slots: { default: true } });
      }
      var xn = a(Fa, 2);
      Er(xn, { label: "Copy output", children: (fr, br) => {
        var Yt = eg(), mr = r(Yt);
        E(mr, { name: "copy", size: 12 }), t(Yt), v((Or) => {
          Yt.disabled = e(Ft).length === 0, Z(Yt, "aria-label", Or);
        }, [() => u()("Copy console output")]), g("click", Yt, ye), c(fr, Yt);
      }, $$slots: { default: true } });
      var Za = a(xn, 2);
      Er(Za, { label: "Save log", children: (fr, br) => {
        var Yt = tg(), mr = r(Yt);
        E(mr, { name: "download", size: 12 }), t(Yt), v((Or) => {
          Yt.disabled = e(Ft).length === 0, Z(Yt, "aria-label", Or);
        }, [() => u()("Save log")]), g("click", Yt, oe), c(fr, Yt);
      }, $$slots: { default: true } });
      var en = a(Za, 2);
      Er(en, { label: "Clear console", children: (fr, br) => {
        var Yt = rg(), mr = r(Yt);
        E(mr, { name: "trash", size: 12 }), t(Yt), v((Or) => Z(Yt, "aria-label", Or), [() => u()("Clear console")]), g("click", Yt, he), c(fr, Yt);
      }, $$slots: { default: true } });
      var mn = a(en, 2);
      Er(mn, { label: "Hide console", children: (fr, br) => {
        var Yt = ag(), mr = r(Yt);
        E(mr, { name: "x", size: 12 }), t(Yt), v((Or) => Z(Yt, "aria-label", Or), [() => u()("Hide console")]), g("click", Yt, () => Jn.set(false)), c(fr, Yt);
      }, $$slots: { default: true } }), t(jt);
      var fn = a(jt, 2), Di = r(fn);
      {
        var ui = (fr) => {
          var br = ng(), Yt = r(br), mr = r(Yt, true);
          t(Yt);
          var Or = a(Yt, 2), da = r(Or, true);
          t(Or), t(br), v((ha, qa) => {
            s(mr, ha), s(da, qa);
          }, [() => {
            var ha;
            return e(ce).length === 0 ? u()("No console output yet") : e(cr).length === 0 && e(V) !== "all" ? u()("No output from {name} yet", { name: ((ha = e(tr).get(e(V))) == null ? void 0 : ha.label) ?? "" }) : u()("No matching output");
          }, () => u()("Redirected print, warn and runtime errors will appear here.")]), c(fr, br);
        }, Ui = (fr) => {
          var br = ca(), Yt = St(br);
          Jt(Yt, 17, () => e(dr), ({ entry: mr, count: Or }) => mr.id, (mr, Or) => {
            let da = () => e(Or).entry, ha = () => e(Or).count;
            const qa = S(() => lt[da().level]);
            var zn = ug(), Sn = r(zn);
            {
              var Bi = (ra) => {
                var Kr = ig(), Oa = r(Kr, true);
                t(Kr), v(() => s(Oa, da().time)), c(ra, Kr);
              };
              h(Sn, (ra) => {
                e(yt) && ra(Bi);
              });
            }
            var _n = a(Sn, 2), Wi = r(_n);
            {
              var Tl = (ra) => {
                E(ra, { get name() {
                  return e(qa).icon;
                }, size: 12 });
              };
              h(Wi, (ra) => {
                e(qa).icon && ra(Tl);
              });
            }
            t(_n);
            var Lo = a(_n, 2);
            {
              var Ll = (ra) => {
                const Kr = S(() => e(tr).get(da().pid));
                var Oa = ca(), ln = St(Oa);
                {
                  var qn = (Gn) => {
                    var Cn = og(), Da = r(Cn), Ea = a(Da, 2), Kn = r(Ea, true);
                    t(Ea), t(Cn), yr(Cn, (Yi, Hi) => {
                      var Xn;
                      return (Xn = Ka) == null ? void 0 : Xn(Yi, Hi);
                    }, () => u()("Show only {name}", { name: e(Kr).label })), v(() => {
                      Xr(Da, `background:${e(Kr).color ?? ""}`), s(Kn, e(Kr).label);
                    }), g("click", Cn, () => l(V, e(Kr).pid, true)), c(Gn, Cn);
                  };
                  h(ln, (Gn) => {
                    e(Kr) && Gn(qn);
                  });
                }
                c(ra, Oa);
              };
              h(Lo, (ra) => {
                e(Ir) && da().pid !== void 0 && ra(Ll);
              });
            }
            var pi = a(Lo, 2), Ro = r(pi);
            Jt(Ro, 17, () => de(da().message, e(Ut)), hn, (ra, Kr) => {
              var Oa = ca(), ln = St(Oa);
              {
                var qn = (Da) => {
                  var Ea = sg(), Kn = r(Ea, true);
                  t(Ea), yr(Ea, (Yi, Hi) => {
                    var Xn;
                    return (Xn = Ka) == null ? void 0 : Xn(Yi, Hi);
                  }, () => u()("Go to line {line}", { line: e(Kr).line ?? 1 })), v(() => s(Kn, e(Kr).text)), g("click", Ea, () => Ce(e(Kr).line ?? 1)), c(Da, Ea);
                }, Gn = (Da) => {
                  var Ea = lg(), Kn = r(Ea, true);
                  t(Ea), v(() => s(Kn, e(Kr).text)), c(Da, Ea);
                }, Cn = (Da) => {
                  var Ea = na();
                  v(() => s(Ea, e(Kr).text)), c(Da, Ea);
                };
                h(ln, (Da) => {
                  e(Kr).kind === "line" ? Da(qn) : e(Kr).kind === "match" ? Da(Gn, 1) : Da(Cn, -1);
                });
              }
              c(ra, Oa);
            });
            var Rl = a(Ro);
            {
              var Il = (ra) => {
                var Kr = cg(), Oa = St(Kr, true);
                Oa.nodeValue = " ";
                var ln = a(Oa);
                ul(ln, { get value() {
                  return da().data;
                } }), c(ra, Kr);
              };
              h(Rl, (ra) => {
                da().data !== void 0 && ra(Il);
              });
            }
            t(pi);
            var Io = a(pi, 2);
            {
              var Nl = (ra) => {
                var Kr = dg(), Oa = r(Kr);
                t(Kr), yr(Kr, (ln, qn) => On == null ? void 0 : On(ln, qn), ha), v((ln) => {
                  Z(Kr, "aria-label", ln), s(Oa, `\xD7${ha() ?? ""}`);
                }, [() => u()("Repeated {count} times", { count: ha() })]), c(ra, Kr);
              };
              h(Io, (ra) => {
                ha() > 1 && ra(Nl);
              });
            }
            var vi = a(Io, 2), jl = r(vi);
            E(jl, { name: "copy", size: 11 }), t(vi), t(zn), yr(zn, (ra, Kr) => io == null ? void 0 : io(ra, Kr), () => da().id), v((ra) => {
              Me(zn, 1, `group/line -mx-1.5 flex items-start gap-2 rounded-[3px] px-1.5 py-px ${e(qa).row ?? ""}`, "svelte-1uha8ag"), Me(_n, 1, `mt-[3px] grid size-[13px] shrink-0 place-items-center ${e(qa).text ?? ""}`, "svelte-1uha8ag"), Me(pi, 1, `min-w-0 flex-1 whitespace-pre-wrap break-words ${e(qa).text ?? ""}`, "svelte-1uha8ag"), Z(vi, "aria-label", ra);
            }, [() => u()("Copy line")]), g("click", vi, () => Ee(da())), c(mr, zn);
          }), c(fr, br);
        };
        h(Di, (fr) => {
          e(Ft).length === 0 ? fr(ui) : fr(Ui, -1);
        });
      }
      t(fn), Na(fn, (fr) => l(Ge, fr), () => e(Ge)), t(Ne), v((fr, br, Yt) => {
        Xr(Ne, `height:${e(Ye) ?? ""}px;width:${e(wr) ?? ""};align-self:${e($r) ?? ""};${e(zr) ?? ""}`), Z(J, "aria-label", fr), Z(or, "placeholder", br), Z(Gr, "aria-label", Yt);
      }, [() => u()("Resize console"), () => u()("Search\u2026"), () => u()("Filter level")]), g("mousedown", J, Ue), ma(or, () => e(Ut), (fr) => l(Ut, fr)), wa(3, Ne, () => qs), c(k, Ne);
    };
    h(kl, (k) => {
      e(ge) && k($l);
    });
  }
  t(Ar), yr(Ar, (k, Ne) => {
    var J;
    return (J = Gi) == null ? void 0 : J(k, Ne);
  }, () => o() === "editor");
  var zl = a(Ar, 2);
  {
    var Sl = (k) => {
      var Ne = ca(), J = St(Ne);
      Ii(J, o, (jt) => {
        var Mt = vg(), Xt = r(Mt);
        {
          var Ze = (or) => {
            yx(or, {});
          }, xr = (or) => {
            tv(or, {});
          }, Fr = (or) => {
            Am(or, {});
          };
          h(Xt, (or) => {
            o() === "script_hub" ? or(Ze) : o() === "accounts" ? or(xr, 1) : o() === "versions" && or(Fr, 2);
          });
        }
        t(Mt), yr(Mt, (or, Gr) => {
          var va;
          return (va = Gi) == null ? void 0 : va(or, Gr);
        }, () => true), c(jt, Mt);
      }), c(k, Ne);
    };
    h(zl, (k) => {
      o() !== "editor" && o() !== "settings" && o() !== "clients" && k(Sl);
    });
  }
  t(ur), t(ja), t(Aa);
  var Eo = a(Aa, 2);
  {
    var Cl = (k) => {
      var Ne = xg(), J = St(Ne), jt = a(J, 2), Mt = r(jt);
      fp(Mt, { onclose: () => l(Qt, false) }), t(jt), v((Xt) => Z(J, "aria-label", Xt), [() => u()("Close clients panel")]), g("click", J, () => l(Qt, false)), wa(3, J, () => Ys), wa(3, jt, () => nn, () => ({ x: 1 })), c(k, Ne);
    };
    h(Eo, (k) => {
      e(Qt) && k(Cl);
    });
  }
  var Al = a(Eo, 2);
  {
    var El = (k) => {
      var Ne = mg(), J = r(Ne);
      ap(J, { get category() {
        return e(It);
      }, onlogout: Xe, onsetup: tt }), t(Ne), yr(Ne, (jt, Mt) => {
        var Xt;
        return (Xt = Gi) == null ? void 0 : Xt(jt, Mt);
      }, () => true), v(() => Xr(Ne, `left:${e(Ot) ? 60 : 0}px;overflow:hidden;contain:paint;`)), c(k, Ne);
    };
    h(Al, (k) => {
      o() === "settings" && k(El);
    });
  }
  t(_a);
  var Mo = a(_a, 2);
  {
    var Ml = (k) => {
      var Ne = _g(), J = r(Ne), jt = r(J);
      {
        let Ze = S(() => `${e(H)}:${e(ke)}`), xr = S(() => e(ke) > 0);
        E_(jt, { get text() {
          return e(Ve);
        }, get key() {
          return e(Ze);
        }, get glow() {
          return e(xr);
        } });
      }
      t(J);
      var Mt = a(J, 4);
      {
        var Xt = (Ze) => {
          var xr = fg(), Fr = a(St(xr), 8), or = r(Fr, true);
          t(Fr), v((Gr) => s(or, Gr), [() => u()("Spaces: {n}", { n: e(gt) })]), c(Ze, xr);
        };
        h(Mt, (Ze) => {
          e(bt) && o() === "editor" && !e(Ae) && Ze(Xt);
        });
      }
      t(Ne), v(() => Me(J, 1, `-ml-1 flex items-center rounded px-1 font-medium transition-colors duration-[120ms] cursor-pointer ${e(ke) > 0 ? "text-success" : "text-text-muted hover:text-text-primary"}`)), g("click", J, () => l(Qt, true)), c(k, Ne);
    };
    h(Mo, (k) => {
      e(P) && k(Ml);
    });
  }
  var Po = a(Mo, 2);
  kx(Po, {});
  var To = a(Po, 2);
  $_(To, { get open() {
    return e(ee);
  }, onclose: Et });
  var Pl = a(To, 2);
  {
    let k = S(() => e(pe) !== null);
    yn(Pl, { get open() {
      return e(k);
    }, onclose: ot, class: "w-[360px] max-w-[88%] p-4", children: (Ne, J) => {
      var jt = gg(), Mt = r(jt), Xt = r(Mt), Ze = r(Xt, true);
      t(Xt);
      var xr = a(Xt, 2), Fr = r(xr, true);
      t(xr), t(Mt);
      var or = a(Mt, 2), Gr = r(or), va = r(Gr, true);
      t(Gr);
      var Fa = a(Gr, 2), xn = r(Fa, true);
      t(Fa), t(or), t(jt), v((Za, en, mn, fn) => {
        s(Ze, Za), s(Fr, en), s(va, mn), s(xn, fn);
      }, [() => u()("Close tab?"), () => {
        var Za, en, mn;
        return (Za = e(R)) != null && Za.dirty ? u()('"{name}.lua" has unsaved changes that will be lost.', { name: ((en = e(R)) == null ? void 0 : en.name) ?? "" }) : u()('Close "{name}.lua"?', { name: ((mn = e(R)) == null ? void 0 : mn.name) ?? "" });
      }, () => u()("Cancel"), () => u()("Close")]), g("click", Gr, ot), g("click", Fa, T), c(Ne, jt);
    }, $$slots: { default: true } });
  }
  t(ia), v((k, Ne, J, jt, Mt, Xt, Ze, xr, Fr, or, Gr, va, Fa, xn) => {
    Br = Me(ja, 1, "content-panel flex min-w-0 flex-1 overflow-hidden", null, Br, { "flex-row-reverse": e(ct) === "right" }), Me(Ar, 1, `min-h-0 flex-1 flex-col ${o() === "editor" ? "flex" : "hidden"}`), qr = Me(_r, 1, "flex h-11 shrink-0 items-center gap-1 border-b border-line bg-bg-base px-3 svelte-1uha8ag", null, qr, { "toolbar-compact": e(ve) }), ba.disabled = e(Pe) || e(Tt), Z(ba, "aria-label", k), s(pr, Ne), kr.disabled = e(Tt), Z(kr, "aria-label", J), s(Ha, jt), Z(Ra, "aria-label", Mt), s(wn, Xt), La.disabled = e(Tt), Z(La, "aria-label", Ze), s(xl, xr), kn.disabled = e(Tt), Z(kn, "aria-label", Fr), s(ml, or), Z($n, "aria-label", Gr), Me($n, 1, `flex h-7 items-center gap-1.5 rounded-md px-2 text-[12px] font-medium transition-colors duration-[120ms] cursor-pointer ${e(Qt) ? "bg-bg-active text-text-primary" : "text-text-secondary hover:bg-bg-active hover:text-text-primary"}`), s(fl, va), jn.disabled = C(), Z(jn, "aria-label", Fa), s(bl, xn), Ao = Me(Vn, 1, "absolute inset-0", null, Ao, { "pointer-events-none": e(Ae), "opacity-0": e(Ae) }), Z(Vn, "aria-hidden", e(Ae));
  }, [() => u()("Run"), () => u()("Run"), () => u()("Clear"), () => u()("Clear"), () => u()("Open"), () => u()("Open"), () => u()("Save"), () => u()("Save"), () => u()("Copy"), () => u()("Copy"), () => u()("Clients"), () => u()("Clients"), () => u()("Launch"), () => u()("Launch")]), g("mousedown", oa, le), g("dblclick", oa, Te), g("click", ba, nr), g("click", kr, () => ft.clear_content()), g("click", Ra, Nt), g("click", La, W), g("click", kn, () => {
    ft.run_action("editor.action.clipboardCopyAction"), vt("ok");
  }), g("click", $n, () => l(Qt, !e(Qt))), g("click", jn, () => Wr.launch()), c(n, ia), Tr(), N();
}
Jr(["mousedown", "dblclick", "click"]);
export {
  $g as component
};
