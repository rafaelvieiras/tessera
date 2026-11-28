var gl = Object.defineProperty;
var Yr = (e) => {
  throw TypeError(e);
};
var ml = (e, t, n) => t in e ? gl(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var J = (e, t, n) => ml(e, typeof t != "symbol" ? t + "" : t, n), tr = (e, t, n) => t.has(e) || Yr("Cannot " + n);
var f = (e, t, n) => (tr(e, t, "read from private field"), n ? n.call(e) : t.get(e)), A = (e, t, n) => t.has(e) ? Yr("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), C = (e, t, n, r) => (tr(e, t, "write to private field"), r ? r.call(e, n) : t.set(e, n), n), b = (e, t, n) => (tr(e, t, "access private method"), n);
var Un = Array.isArray, wl = Array.prototype.indexOf, Zt = Array.prototype.includes, Yn = Array.from, fi = Object.defineProperty, un = Object.getOwnPropertyDescriptor, bl = Object.prototype, yl = Array.prototype, kl = Object.getPrototypeOf, Jr = Object.isExtensible;
const El = () => {
};
function xl(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function oi() {
  var e, t, n = new Promise((r, i) => {
    e = r, t = i;
  });
  return { promise: n, resolve: e, reject: t };
}
const P = 2, Ct = 4, Mr = 8, Sl = 1 << 24, Ve = 16, ye = 32, nt = 64, pt = 128, Pr = 256, Ae = 512, X = 1024, $ = 2048, Q = 4096, ie = 8192, B = 16384, ot = 32768, Dn = 1 << 25, Nt = 65536, Lt = 1 << 17, Tl = 1 << 18, Qt = 1 << 19, Al = 1 << 20, ae = 1 << 25, vn = 1 << 21, rt = 1 << 22, he = 1 << 23, dn = 1 << 27, Ce = 1 << 26, fn = /* @__PURE__ */ Symbol("$state"), ci = /* @__PURE__ */ Symbol("component"), Cl = /* @__PURE__ */ Symbol("attributes"), Nl = /* @__PURE__ */ Symbol("class"), Rl = /* @__PURE__ */ Symbol("style"), tn = /* @__PURE__ */ Symbol("text"), Rn = /* @__PURE__ */ Symbol("form reset");
const cr = new class extends Error {
  constructor() {
    super(...arguments);
    J(this, "name", "StaleReactionError");
    J(this, "message", "The reaction that called `getAbortSignal()` was re-run or destroyed");
  }
}(), Ol = 1, Ml = 2, vi = 4, Pl = 8, Dl = 16, Il = 1, Ll = 2, di = {}, W = /* @__PURE__ */ Symbol("uninitialized");
function Fl() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function ql() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function zl() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function hi(e) {
  return e === this.v;
}
function Hl(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function _i(e) {
  return !Hl(e, this.v);
}
function jl(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Vl(e, t, n) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Bl(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Gl() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Ul(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Yl() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Jl() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Wl() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Kl() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function Zl() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
let Ql = !1, gt = [];
function pi() {
  var e = gt;
  gt = [], xl(e);
}
function et(e) {
  if (gt.length === 0 && !on) {
    var t = gt;
    queueMicrotask(() => {
      t === gt && pi();
    });
  }
  gt.push(e);
}
function Xl() {
  for (; gt.length > 0; )
    pi();
}
const $l = -7169;
function re(e, t) {
  e.f = e.f & $l | t;
}
function kn(e) {
  (e.f & Ae) !== 0 || e.edges === null ? re(e, X) : re(e, Q);
}
let ue = null;
function Yt(e) {
  ue = e;
}
function Xt(e, t = !1, n) {
  ue = {
    p: ue,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      D
    ),
    l: null
  };
}
function $t(e) {
  var t = (
    /** @type {ComponentContext} */
    ue
  ), n = t.e;
  if (n !== null) {
    t.e = null;
    for (var r of n)
      Gi(r);
  }
  return t.i = !0, ue = t.p, gi(e);
}
function gi(e = {}) {
  return fi(e, ci, { value: !0 }), e;
}
function mi() {
  return !0;
}
let wi = null;
function es(e, t, n, r) {
  var i = (
    /** @type {Effect} */
    D
  ), l = t.map(Jn), s = e.filter((v) => !v.settled);
  if (s.length > 0) {
    var u = ts(), a = yi(), o = s.length === 1 ? s[0].promise : Promise.all(s.map((v) => v.promise));
    o.then(() => {
      if ((i.f & B) === 0) {
        u(s[0].run.get_batch());
        try {
          c();
        } catch (v) {
          Ue(v, i);
        }
        bi();
      }
    }).finally(a);
  } else
    c();
  function c() {
    if (!e.some((h) => h.failed)) {
      if (n.length === 0) {
        r(l);
        return;
      }
      var v = n.map((h) => /* @__PURE__ */ rs(h)), _ = null;
      Zn(() => {
        for (var h of v)
          if (is(h)) {
            S(h);
            return;
          }
        _ !== null ? T.revalidate_branch(_) : _ = we(() => {
          try {
            r([...l, ...v]);
          } catch (y) {
            Ue(y, i);
          }
        });
      }, Nt);
    }
  }
}
function ts() {
  var e = (
    /** @type {Effect} */
    D
  ), t = R, n = ue, r = (
    /** @type {Batch} */
    T
  );
  return function(l = r) {
    Ye(e), Ne(t), Yt(n), l !== null && (e.f & B) === 0 && Jt(l).activate();
  };
}
function bi(e = !0) {
  Ye(null), Ne(null), Yt(null), e && T?.deactivate();
}
let ns = null;
function yi() {
  for (var e = (
    /** @type {Effect} */
    D
  ), t = e.b, n = Jt(
    /** @type {Batch} */
    T
  ), r = t; r && !r.is_pending; )
    r = r.parent;
  return n.increment(e), r?.increment(e, n), t?.update_effect_pending(1), () => {
    Jt(n).decrement(e), r?.decrement(e, n), t?.update_effect_pending(-1);
  };
}
function Jt(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function Jn(e) {
  var t = P | $;
  return D !== null && (D.f |= Qt), {
    ctx: ue,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: hi,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      W
    ),
    wv: 0,
    parent: D,
    ac: null
  };
}
const Ft = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function rs(e, t, n, r) {
  var i = Rt(
    /** @type {V} */
    W
  );
  i.f |= rt;
  var l = /* @__PURE__ */ new Set(), s = ns;
  return Hs(() => {
    var u = (
      /** @type {Effect} */
      D
    ), a = oi();
    try {
      var o = e();
      if (o === W) return;
      var c = Promise.resolve(o), v = de?.signal;
      c.then(
        (x) => {
          v?.aborted || a.resolve(x);
        },
        (x) => {
          v?.aborted || x === cr && s === null || a.reject(x === cr ? Ft : x);
        }
      ).finally(bi);
    } catch (x) {
      a.reject(x);
    }
    var _ = (
      /** @type {Batch} */
      T
    ), h = yi();
    _.async_deriveds.get(u)?.reject(Ft), l.add(a), _.async_deriveds.set(u, a);
    const y = (x, d = void 0) => {
      if (h(), l.delete(a), !(d && d === Ft)) {
        var g = i.equals(x) && !d && (i.f & he) === 0;
        Jt(_).capture(i, d ?? x, g, !!d), r?.(d), r = void 0;
      }
    };
    a.promise.then(y, (x) => y(null, x || "unknown"));
  }), Bi(() => {
    for (const u of l)
      u.reject(Ft);
  }), i;
}
function is(e) {
  return (F?.get(e) ?? e).v === W;
}
// @__NO_SIDE_EFFECTS__
function ls(e) {
  const t = /* @__PURE__ */ Jn(e);
  return Qi(t), t;
}
// @__NO_SIDE_EFFECTS__
function ss(e) {
  const t = /* @__PURE__ */ Jn(e);
  return t.equals = _i, t;
}
function as(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var n = 0; n < t.length; n += 1)
      _e(
        /** @type {Effect} */
        t[n]
      );
  }
}
function Wn(e) {
  var t = D, n = e.parent;
  if (!Je && n !== null && e.v !== W && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (n.f & (B | ie)) !== 0)
    return Fl(), kn(e), e.v;
  Ye(n);
  try {
    return as(e), nl(e);
  } finally {
    Ye(t);
  }
}
function Kn(e) {
  var t = (
    /** @type {Derived} */
    e
  );
  if (Qn(t)) {
    var n = G?.records, r = n?.get(t);
    r !== void 0 && zn(r.deps, r.dv) ? (n.delete(t), ll(t, r)) : Wn(t);
  }
}
function Dr(e) {
  var t = (
    /** @type {Map<Derived, Derived | DerivedRecord | BatchValue>} */
    Fe
  ), n = t.get(e);
  if (n !== void 0) return n;
  var r = (
    /** @type {Batch} */
    G
  ), i = (
    /** @type {Map<Value, BatchValue>} */
    F.get(e)
  ), l = i ?? e, s = i === void 0 ? (e.f & Ce) !== 0 : i.assigned, u = (
    /** @type {DerivedRecord | undefined} */
    r.get_record(e)
  );
  return s && !jr((u ?? e).deps, l.wv) ? n = l : u !== void 0 && zn(u.deps, u.dv) ? n = u : i === void 0 && !s && e.dv !== null && zn(e.deps, e.dv) ? n = e : (Wn(e), n = /** @type {DerivedRecord | undefined} */
  r.records?.get(e) ?? e), (e.f & Ae) !== 0 && t.set(e, n), n;
}
function us(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || (t.f & dn) !== 0) && (t.teardown?.(), Br(t), t.fn !== null && (t.teardown = El), Gr(t), Lr(t));
}
function ki(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && Kt(t);
}
let ce = null, dt = null, T = null, Tn = null, K = null;
function vr(e) {
  K = e;
}
function In(e) {
  var t = K = {
    reverted_values: new Map(K?.reverted_values),
    derived_cache: /* @__PURE__ */ new Map(),
    parent: K
  };
  for (const [n, r] of e ?? []) t.reverted_values.set(n, r);
  return t;
}
function Ei(e) {
  for (var t = K; t !== null; t = t.parent)
    t.reverted_values.delete(e), t.derived_cache.clear();
}
let F = null, Fe = null, G = null, dr = null;
var An = /* @__PURE__ */ new Set();
let on = !1, cn = null, On = null;
var Wr = 0, ht = null, nr = 0;
let fs = 1, rr = null;
var gn, mn, le, Bt, Me, Pe, at, ut, kt, m, hr, nn, xi, _r, Si, Ti, Ai, Ci, Ni, pr, rn, _t, Ri, gr, mr, wr, Oi, ln;
const Vn = class Vn {
  constructor() {
    A(this, m);
    J(this, "id", fs++);
    /** True as soon as `#process` was called */
    J(this, "started", !1);
    J(this, "linked", !0);
    /** @type {Batch | null} */
    J(this, "prev", null);
    /** @type {Batch | null} */
    J(this, "next", null);
    /** @type {Map<Effect, ReturnType<typeof deferred<any>>>} */
    J(this, "async_deriveds", /* @__PURE__ */ new Map());
    /**
     * The current values (and their versions) of any sources that are updated in this batch,
     * including deriveds that were overridden via assignment — until it commits them (see `#commit`).
     * Its keys are those of `this.previous`, plus the sources this batch gave their first value. `e` says whether
     * the value is an error
     * @type {Map<Value, BatchValue>}
     */
    J(this, "current", /* @__PURE__ */ new Map());
    /**
     * The values (and their versions) of any sources that are updated in this batch _before_ those updates took place.
     * For a derived, `assigned` says whether its value before was assigned, too (otherwise it was computed).
     * A source that this batch gave its first value (e.g. an async expression that resolved for the first time) has
     * no entry: there's no value from before it, so other views can't undo the write, and teardowns don't revert it.
     * @type {Map<Value, BatchValue>}
     */
    J(this, "previous", /* @__PURE__ */ new Map());
    /**
     * Results of reactions that belong to this batch rather than to the real world:
     * deriveds evaluated in this batch's view of the world with values that are not the
     * latest ones, and block/async effects that ran while this batch was processed.
     * Effect records become global state when the batch commits (see `promote_record`)
     * @type {Map<Reaction, BatchRecord> | null}
     */
    J(this, "records", null);
    /**
     * Earlier batches whose changes are part of this batch's view of the world, because
     * they intersect with it (this batch will be merged into them, see `#merge`)
     * @type {Batch[]}
     */
    J(this, "folded", []);
    /**
     * When the batch is committed (and the DOM is updated), we need to remove old branches
     * and append new ones by calling the functions added inside (if/each/key/etc) blocks.
     * Each callback maps to the writes that apply in the teardowns it causes, if it was added
     * while block effects re-ran eagerly (see `eager_block_writes`)
     * @type {Map<(batch: Batch) => void, Map<Value, BatchValue> | null>}
     */
    A(this, gn, /* @__PURE__ */ new Map());
    /**
     * If a fork is discarded, we need to destroy any effects that are no longer needed
     * (see `#commit_callbacks`)
     * @type {Map<(batch: Batch) => void, Map<Value, BatchValue> | null>}
     */
    A(this, mn, /* @__PURE__ */ new Map());
    /**
     * Async effects that are currently in flight
     * @type {Map<Effect, number>}
     */
    A(this, le, /* @__PURE__ */ new Map());
    /**
     * A deferred that resolves when the batch is committed, used with `settled()`
     * TODO replace with Promise.withResolvers once supported widely enough
     * @type {{ promise: Promise<void>, resolve: (value?: any) => void, reject: (reason: unknown) => void } | null}
     */
    A(this, Bt, null);
    /**
     * Effects to (re-)validate when this batch is processed next, and their status (DIRTY or MAYBE_DIRTY):
     * those that were scheduled while it wasn't being processed (see {@link schedule}), and those whose run
     * was deferred because it has pending work (see `#defer_effects`)
     * @type {Map<Effect, number>}
     */
    A(this, Me, /* @__PURE__ */ new Map());
    /**
     * Effects that were scheduled in this batch but not yet 'resolved' into the
     * root effects that need to be flushed. Resolving — the upwards traversal that
     * marks the path to each effect on the shared effect tree (see #resolve) — is
     * deferred until the batch is processed, so that the markers are created and
     * consumed within a single traversal. Scheduling into other batches (which can
     * happen concurrently, e.g. while a batch is committed) can therefore never
     * observe (and be confused by) this batch's markers.
     * May contain duplicates — deduplication happens during resolving
     * @type {Effect[]}
     */
    A(this, Pe, []);
    /**
     * Branches that still exist, but will be destroyed when this batch
     * is committed — we skip over these during `#process`
     * @type {Set<Effect>}
     */
    A(this, at, /* @__PURE__ */ new Set());
    /**
     * Branches that this batch selected (see `unskip_effect`). A branch that is offscreen until
     * it is committed (see `EFFECT_OFFSCREEN`) only exists in the views of the batches that selected it
     * @type {Set<Effect>}
     */
    A(this, ut, /* @__PURE__ */ new Set());
    J(this, "is_fork", !1);
    /**
     * The batch that this one was merged into, if any (see `#merge`). Its async work that is still in flight
     * continues as part of that one
     * @type {Batch | null}
     */
    J(this, "merged", null);
    /**
     * Batches whose runs this batch aborted. Merge into them before waiting for pending work.
     * Requests belong to this batch because a synchronous derived can abort outside traversal,
     * before an unrelated batch is processed (e.g. a fork being committed).
     * @type {Set<Batch>}
     */
    J(this, "merge_requests", /* @__PURE__ */ new Set());
    A(this, kt, !1);
    dt === null ? ce = dt = this : (dt.next = this, this.prev = dt), dt = this;
  }
  /**
   * Whether `effect` is inside a branch that this batch skips, i.e. doesn't exist in its view of the world
   * @param {Effect} effect
   */
  is_skipped(t) {
    for (var n = (
      /** @type {Effect | null} */
      t
    ); n !== null; n = n.parent)
      if (b(this, m, nn).call(this, n)) return !0;
    return !1;
  }
  /**
   * Whether async work in `effect` holds up this batch — or, with `root`, the boundary whose content `root` is.
   * It doesn't if the effect is inside a branch that this batch skips (the branch is going to be destroyed),
   * or inside a boundary that is pending (which shows its pending snippet in the meantime).
   * Unlike a skipped branch, the content of a pending boundary does exist in the view of the batch: its
   * effects are still re-validated (see `#revalidate`), they just don't keep the batch from committing
   * @param {Effect} effect
   * @param {Effect | null} [root]
   */
  is_blocked_by(t, n = null) {
    for (var r = (
      /** @type {Effect | null} */
      t
    ); r !== null && r !== n; r = r.parent)
      if (b(this, m, nn).call(this, r) || (r.f & (pt | B)) === pt && /** @type {Boundary} */
      r.b.is_pending)
        return !1;
    return !0;
  }
  /**
   * @param {Effect} effect
   */
  skip_effect(t) {
    f(this, at).add(t), f(this, ut).delete(t);
  }
  /**
   * @param {Effect} effect
   */
  unskip_effect(t) {
    (f(this, at).delete(t) || !f(this, ut).has(t) && ((t.f & ae) !== 0 || this.folded.some((n) => f(n, at).has(t)))) && this.revalidate_branch(t), f(this, ut).add(t);
  }
  /**
   * Like `unskip_effect`, for a branch that was just created offscreen while this batch is processed.
   * Its effects ran in this batch's view of the world when they were created, so there's nothing to re-validate
   * TODO can we skip revalidation in `unskip_effect` in more cases, by detecting whether things changed
   * inside a branch while it was skipped?
   * @param {Effect} effect
   */
  unskip_new_effect(t) {
    f(this, ut).add(t);
  }
  /**
   * @param {Effect} effect
   */
  revalidate_branch(t) {
    for (var n = t.first; n !== null; n = n.next) {
      var r = n.f;
      (r & (B | ie)) === 0 && !b(this, m, nn).call(this, n) && ((r & (ye | nt | Lt)) === 0 && n.fn !== null && this.schedule(n, Q), this.revalidate_branch(n));
    }
  }
  /**
   * Associate a change to a given source with the current
   * batch, noting its previous and current values (and versions).
   * The source itself is only updated if this is its latest value, i.e. unless this
   * is a fork (whose writes only exist in its own view of the world) or a later batch
   * already wrote to it (e.g. because an async expression resolved in an earlier batch).
   * @param {Value} source
   * @param {any} value
   * @param {boolean} same whether the value equals the real one (it can, if this batch sees another one, see
   * `internal_set`) — in which case the source isn't updated, and the value gets the same version
   * @param {boolean} [error] whether the value is an error (thrown when read, see `runtime.js#get`)
   * @param {Effect[] | null} [updated_during_traversal]
   */
  capture(t, n, r, i = !1, l = null) {
    var s = this.previous.get(t), u = hs(this, t);
    s === void 0 && (s = u?.previous.get(t), s === void 0 && t.v !== W && (s = {
      v: t.v,
      wv: t.wv,
      e: (t.f & he) !== 0,
      assigned: (t.f & Ce) !== 0
    }), s !== void 0 && this.previous.set(t, s)), Je ? Ei(t) : s !== void 0 && (K?.reverted_values.set(t, s), K?.derived_cache.clear());
    var a = {
      v: n,
      wv: r ? t.wv : Hr(),
      e: i,
      // a write to a derived is an assignment
      assigned: (t.f & P) !== 0,
      async: (t.f & rt) !== 0
    };
    this.current.set(t, a), Cn && (mt ?? (mt = /* @__PURE__ */ new Set())).add(t), F?.set(t, a), Fe?.delete(
      /** @type {Derived} */
      t
    ), !this.is_fork && u !== null && u.previous.set(t, a), !this.is_fork && !r && u === null && _s(t, a), r || (ht = null, nr = 0, this.mark(t, $, l), ht = null, Ln.size > 0 && !Mi && ms());
  }
  deactivate() {
    T = Tn = F = Fe = G = null;
  }
  flush() {
    var n;
    var t = In(this.previous);
    try {
      if (b(this, m, _r).call(this), An.size > 0)
        for (const r of An)
          An.delete(r), r.linked && !f(r, kt) && b(n = r, m, _r).call(n);
    } finally {
      Wr = 0, dr = null, cn = null, On = null, K = t.parent, this.deactivate();
    }
  }
  discard() {
    b(this, m, gr).call(this, f(this, mn));
    for (const t of this.async_deriveds.values())
      t.reject(Ft);
    b(this, m, ln).call(this), f(this, Bt)?.resolve();
  }
  /**
   * Make this batch's writes the real world, part of every other batch's view (see `#commit`).
   * If it has pending work it stays linked, coming first from now on (see `#move_to_front`)
   */
  commit_writes() {
    b(this, m, Ri).call(this), this.linked && this.prev !== null && b(this, m, Oi).call(this);
  }
  /**
   * @param {Effect} effect
   */
  increment(t) {
    var n = f(this, le).get(t) ?? 0;
    f(this, le).set(t, n + 1);
  }
  /**
   * @param {Effect} effect
   */
  decrement(t) {
    var n = f(this, le).get(t) ?? 0;
    n === 1 ? f(this, le).delete(t) : f(this, le).set(t, n - 1), !f(this, kt) && (C(this, kt, !0), et(() => {
      C(this, kt, !1), this.linked && this.flush();
    }));
  }
  /** @param {(batch: Batch) => void} fn */
  oncommit(t) {
    f(this, gn).set(t, ft?.size ? ft : null);
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(t) {
    f(this, mn).set(t, ft?.size ? ft : null);
  }
  settled() {
    return (f(this, Bt) ?? C(this, Bt, oi())).promise;
  }
  static ensure() {
    if (T === null) {
      const t = T = new Vn();
      Tn === null && !on && et(() => {
        t.started || t.flush();
      });
    }
    return T;
  }
  /**
   * Make this the current batch, and its view of the world the active one
   */
  activate() {
    T = this, G = this, rr !== this.id && (rr = null);
    {
      F = Fe = null;
      return;
    }
  }
  /**
   * The record of `reaction` in this batch's view of the world, i.e. that of this batch
   * or of the (earlier) batches whose changes it includes, if any
   * @param {Reaction} reaction
   * @returns {BatchRecord | undefined}
   */
  get_record(t) {
    for (var n = this.records?.get(t), r = this.folded.length; n === void 0 && r--; )
      n = this.folded[r].records?.get(t);
    return n;
  }
  /**
   * @param {Value} signal
   * @param {number} status should be DIRTY or MAYBE_DIRTY
   * @param {Effect[] | null} [updated_during_traversal]
   * @returns {void}
   */
  mark(t, n, r = null) {
    var i = t.reactions;
    if (i !== null) {
      var l = i.length;
      if (nr += l, nr > 1e5 && ht === null && (ht = /* @__PURE__ */ new Set()), ht !== null) {
        if (ht.has(t)) return;
        ht.add(t);
      }
      for (var s = 0; s < l; s++) {
        var u = i[s], a = u.f, o = (a & $) === 0;
        if ((a & Lt) !== 0)
          this.is_fork || (o && re(u, n), Ln.add(
            /** @type {Effect} */
            u
          ));
        else if ((a & P) !== 0) {
          o && re(u, n);
          var c = (
            /** @type {Derived} */
            u
          );
          Fe?.delete(c), this.mark(c, Q, r);
        } else if (o) {
          var v = (
            /** @type {Effect} */
            u
          );
          (a & Ve) !== 0 && Qe !== null && (re(v, n), Qe.add(v)), r !== null ? (re(v, n), r.push(v)) : this.schedule(v, n);
        }
      }
    }
  }
  /**
   * Schedule `effect` to be (re-)validated when this batch is processed. Its status only applies right
   * away if this is the batch that the current flush processes (next), or if a reaction is running (which
   * may have read what changed). Otherwise, whether an effect is dirty depends on this batch's view of the
   * world, so other batches (which may be processed first) mustn't see it: it is kept with this batch until
   * it is processed, and then checked against the exact versions of its dependencies (i.e. MAYBE_DIRTY)
   * @param {Effect} effect
   * @param {number} status DIRTY or MAYBE_DIRTY
   */
  schedule(t, n) {
    if (dr = t, G !== null && G !== this && t !== R) {
      b(this, m, rn).call(this, t, (t.f & vn) !== 0 ? n : Q);
      return;
    }
    if (Tn !== this && R === null) {
      if (this.prev !== null || this.next !== null || this.is_fork) {
        b(this, m, rn).call(this, t, Q);
        return;
      }
      n = Q;
    }
    b(this, m, mr).call(this, t, n);
  }
};
gn = new WeakMap(), mn = new WeakMap(), le = new WeakMap(), Bt = new WeakMap(), Me = new WeakMap(), Pe = new WeakMap(), at = new WeakMap(), ut = new WeakMap(), kt = new WeakMap(), m = new WeakSet(), hr = function() {
  if (this.is_fork) return !0;
  for (const t of f(this, le).keys())
    if (this.is_blocked_by(t))
      return !0;
  return !1;
}, /**
 * Whether `effect` is a branch that this batch skips, or that only exists offscreen for other batches
 * @param {Effect} effect
 */
nn = function(t) {
  return f(this, at).has(t) || (t.f & ae) !== 0 && !f(this, ut).has(t);
}, /**
 * Convert the effects that were scheduled in this batch into the root effects
 * that need to be traversed, marking the path to each effect (by clearing the
 * `CLEAN` flag on ancestor branches) so that the traversal can find them.
 * This happens right before traversal rather than at scheduling time, so that
 * the markers left on the (shared) effect tree are created and consumed within
 * a single traversal — scheduling into other batches can never observe them
 * @returns {Effect[]}
 */
xi = function() {
  var t = [];
  for (const l of f(this, Pe))
    if (!((l.f & B) !== 0 || (l.f & ($ | Q)) === 0)) {
      for (var n = l, r = !1; n.parent !== null; ) {
        n = n.parent;
        var i = n.f;
        if ((i & (nt | ye)) !== 0) {
          if ((i & X) === 0) {
            r = !0;
            break;
          }
          n.f ^= X;
        }
      }
      r || t.push(n);
    }
  return C(this, Pe, []), t;
}, _r = function() {
  var n;
  for (var t = this; t !== null; )
    t = b(n = t, m, Si).call(n);
}, /**
 * Processes this batch and returns the batch that needs to be processed next, if any
 * @returns {Batch | null}
 */
Si = function() {
  var y, x;
  if (T = Tn = this, K?.derived_cache.clear(), this.started = !0, rr = this.id, f(this, Me).size > 0) {
    for (const [d, g] of f(this, Me)) b(this, m, mr).call(this, d, g);
    f(this, Me).clear();
  }
  this.activate();
  for (var t = cn = [], n = [], r = [], i = On = []; f(this, Pe).length > 0; ) {
    Wr++ > 1e3 && (b(this, m, ln).call(this), vs());
    for (const d of b(this, m, xi).call(this))
      try {
        b(this, m, Ai).call(this, d, t, n, r);
      } catch (g) {
        throw br(d, !0), b(this, m, hr).call(this) || this.discard(), g;
      }
    if (f(this, Pe).length > 0) {
      for (const d of n) f(this, Pe).push(d);
      for (const d of t) f(this, Pe).push(d);
      n.length = 0, t.length = 0;
    }
  }
  if (T = null, i.length > 0) {
    var l = Vn.ensure();
    for (const d of i)
      (d.f & X) === 0 && l.schedule(d, Q);
  }
  if (cn = null, On = null, this.merge_requests.size > 0) {
    const d = Array.from(this.merge_requests, Jt).filter((g) => g !== this && g.linked && !g.is_fork).sort((g, L) => g.id - L.id);
    if (this.merge_requests.clear(), d.length > 0) {
      b(this, m, _t).call(this, n), b(this, m, _t).call(this, t);
      for (var s = this, u = d.length; u--; ) {
        var a = d[u];
        a !== s && (b(y = a, m, pr).call(y, s), s = a);
      }
      return s;
    }
  }
  if (b(this, m, hr).call(this)) {
    b(this, m, _t).call(this, n), b(this, m, _t).call(this, t);
    for (const d of f(this, at))
      br(d);
    return i.length > 0 ? (
      /** @type {Batch} */
      /** @type {unknown} */
      T
    ) : null;
  }
  const o = b(this, m, Ci).call(this);
  if (o)
    return b(this, m, _t).call(this, n), b(this, m, _t).call(this, t), b(x = o, m, pr).call(x, this), o;
  for (const d of r)
    d.is_pending && d.is_ready(this) && d.reveal(t);
  b(this, m, wr).call(this, !0), b(this, m, gr).call(this, f(this, gn));
  var c = Cn, v = mt;
  try {
    Cn = !0;
    var _ = Kr(n);
    Kr(t, _);
  } finally {
    Cn = c, mt = v;
  }
  f(this, Bt)?.resolve();
  var h = (
    /** @type {Batch | null} */
    /** @type {unknown} */
    T
  );
  if (f(this, le).size === 0 && (f(this, Pe).length === 0 || h !== null) && b(this, m, ln).call(this), h !== null && K !== null)
    for (const [d, g] of K.reverted_values)
      h.previous.get(d)?.wv !== g.wv && K.reverted_values.delete(d);
  return h;
}, /**
 * Schedule the reactions that (transitively) depend on `sources` for re-validation in this batch.
 * They are marked MAYBE_DIRTY, which means that they are only re-run if the exact versions
 * of their dependencies differ from the ones they last saw (in this batch's view of the world)
 * @param {Iterable<Source>} sources
 */
Ti = function(t) {
  var n = new Set(t), r = /* @__PURE__ */ new Set();
  for (const u of n) {
    var i = u.reactions;
    if (i !== null)
      for (const a of i) {
        var l = a.f;
        if ((l & P) !== 0) {
          (l & X) !== 0 && re(a, Q), n.add(
            /** @type {Derived} */
            a
          );
          continue;
        }
        var s = (
          /** @type {Effect} */
          a
        );
        r.has(s) || (r.add(s), (l & (Lt | ie | B)) === 0 && // branches that this batch skips don't exist in its view of the world
        !this.is_skipped(s) && this.schedule(s, Q));
      }
  }
}, /**
 * Traverse the effect tree, executing effects or stashing
 * them for later execution as appropriate
 * @param {Effect} root
 * @param {Effect[]} effects
 * @param {Effect[]} render_effects
 * @param {Boundary[]} revealed_boundaries
 */
Ai = function(t, n, r, i) {
  t.f ^= X;
  for (var l = t.first; l !== null; ) {
    var s = l.f, u = (s & (ye | nt)) !== 0, a = u && (s & X) !== 0, o = a || (s & (ie | Lt)) !== 0 || b(this, m, nn).call(this, l);
    if (!o && l.fn !== null) {
      u ? l.f ^= X : (s & Ct) !== 0 ? n.push(l) : Qn(l) && Kt(l);
      var c = l.first;
      if (c !== null) {
        l = c;
        continue;
      }
    }
    for (; l !== null; ) {
      if ((l.f & (pt | B)) === pt) {
        var v = (
          /** @type {Boundary} */
          l.b
        );
        v.is_pending && v.is_ready(this) && i.push(v);
      }
      var _ = l.next;
      if (_ !== null) {
        l = _;
        break;
      }
      l = l.parent;
    }
  }
}, Ci = function() {
  for (var t = this.prev; t !== null; t = t.prev)
    if (!t.is_fork && b(this, m, Ni).call(this, t)) return t;
  return null;
}, /** @param {Batch} batch */
Ni = function(t) {
  for (const n of this.current.keys())
    if (t.current.has(n)) return !0;
  return !1;
}, /**
 * Take over the writes of a later batch that depends on this one, because it finished first
 * or aborted one of this batch's runs.
 * Values it produced (async results, deriveds) remain valid; block effects select their
 * branches again for this batch, if needed (their selections are keyed by batch)
 * @param {Batch} batch
 */
pr = function(t) {
  var i;
  for (const l of t.merge_requests) this.merge_requests.add(l);
  t.merge_requests.clear();
  for (const [l, s] of t.current) {
    if (!this.previous.has(l)) {
      const u = t.previous.get(l);
      u && this.previous.set(l, u);
    }
    this.current.set(l, s);
  }
  for (const [l, s] of t.async_deriveds) {
    const u = this.async_deriveds.get(l);
    u && u !== s && s.promise.then(u.resolve, u.reject), this.async_deriveds.set(l, s);
  }
  for (const [l, s] of t.records ?? [])
    if ((l.f & Ve) === 0) {
      var n = this.records?.get(l);
      (this.records ?? (this.records = /* @__PURE__ */ new Map())).set(l, s), t.records?.delete(l), Hn(l, n);
    }
  if (t.async_deriveds.clear(), f(t, le).size > 0) {
    for (const [l, s] of f(t, le))
      f(this, le).set(l, (f(this, le).get(l) ?? 0) + s);
    f(t, le).clear();
  }
  if (f(t, Me).size > 0) {
    for (const [l, s] of f(t, Me))
      b(this, m, rn).call(this, l, s);
    f(t, Me).clear();
  }
  const r = () => t.discard();
  this.oncommit(r), this.ondiscard(r), t.merged = this, b(i = t, m, ln).call(i);
}, /**
 * Note that `effect` needs to be (re-)validated, without downgrading a DIRTY effect to MAYBE_DIRTY
 * @param {Effect} effect
 * @param {number} status DIRTY or MAYBE_DIRTY
 */
rn = function(t, n) {
  (n === $ || f(this, Me).get(t) !== $) && f(this, Me).set(t, n);
}, /**
 * @param {Effect[]} effects
 */
_t = function(t) {
  for (var n = 0; n < t.length; n += 1) {
    var r = t[n], i = r.f & ($ | Q);
    i !== 0 && (b(this, m, rn).call(this, r, r.dv === null ? Q : i), re(r, X));
  }
}, Ri = function() {
  var l;
  for (let s = ce; s !== null; s = s.next)
    if (s !== this) {
      var t = s.id < this.id, n = [];
      for (const [u, a] of this.current) {
        var r = s.current.get(u);
        if (r !== void 0)
          if (t && a.v !== r.v && !r.async)
            s.current.set(u, a);
          else
            continue;
        n.push(u);
      }
      if (!(!s.started || s.current.size === 0)) {
        var i = !0;
        for (const u of s.current.keys())
          if (!this.current.has(u)) {
            i = !1;
            break;
          }
        i && t ? s.discard() : n.length > 0 && (b(l = s, m, Ti).call(l, n), An.add(s));
      }
    }
  this.current.clear(), this.previous.clear();
}, /**
 * Runs the commit/discard callbacks.
 * A callback that was added while block effects re-ran eagerly detaches the branches that such a run
 * deselected (see `flush_queued_effects`). The teardowns it causes see the writes that applied in the
 * run's view, like they would have during the run: of the values that the current teardown context
 * reverts, the writes of the effects that ran before the one whose writes caused the run are restored.
 * Callbacks run untracked, because a batch can commit while an effect runs (e.g. one that calls `flushSync`)
 * @param {Map<(batch: Batch) => void, Map<Value, BatchValue> | null>} callbacks
 */
gr = function(t) {
  xn(() => {
    for (const [r, i] of t) {
      if (i === null) {
        r(this);
        continue;
      }
      var n = In();
      for (const [l, s] of i)
        n.reverted_values.has(l) && n.reverted_values.set(l, s);
      try {
        r(this);
      } finally {
        K = n.parent;
      }
    }
  }), t.clear();
}, /**
 * @param {Effect} effect
 * @param {number} status
 */
mr = function(t, n) {
  (t.f & $) === 0 && re(t, n), f(this, Pe).push(t);
}, /** @param {boolean} commit whether the effects' runs become global state */
wr = function(t = !1) {
  var n = this.records;
  if (n !== null) {
    this.records = null;
    for (const [i, l] of n) {
      if ((i.f & (P | B)) === 0) {
        var r = (i.f & rt) !== 0 && kr(l) && !kr(i);
        if (t && !r && (ll(i, l), (i.f & rt) !== 0))
          for (let s = ce; s !== null; s = s.next)
            s !== this && !s.records?.has(i) && s.async_deriveds.get(
              /** @type {Effect} */
              i
            )?.reject(Ft);
        Zs(i);
      }
      Hn(i, l);
    }
  }
}, /**
 * A batch that committed while work inside a pending boundary was in flight stays linked, so that the results
 * arrive in it. Its writes are the real world now, part of every other batch's view, so it comes first from now
 * on: This ensures logic about who sees what values in intersects/merge/etc work correctly.
 */
Oi = function() {
  var t = (
    /** @type {Batch} */
    this.prev
  ), n = (
    /** @type {Batch} */
    ce
  );
  t.next = this.next, this.next === null ? dt = t : this.next.prev = t, this.prev = null, this.next = n, n.prev = ce = this, this.id = n.id - 1;
}, ln = function() {
  if (this.linked) {
    var t = this.prev, n = this.next;
    t === null ? ce = n : t.next = n, n === null ? dt = t : n.prev = t, this.linked = !1, b(this, m, wr).call(this);
  }
};
let ct = Vn, os = null;
function cs(e) {
  var t = on, n = G !== T ? G : null;
  on = !0;
  try {
    for (var r; ; ) {
      if (Xl(), T === null)
        return (
          /** @type {T} */
          r
        );
      T.flush();
    }
  } finally {
    on = t, G = n;
  }
}
function vs() {
  try {
    Yl();
  } catch (e) {
    Ue(e, dr);
  }
}
var Cn = !1, mt = null;
let Qe = null, ft = null;
function ds(e) {
  if ((e.f & (Ct | ot)) !== Ct) return !1;
  for (var t = e.b; t !== null; t = t.parent)
    if (t.is_pending)
      return t.defer_effect(e), !0;
  return !1;
}
function Kr(e, t = null) {
  var n = e.length;
  if (n === 0) return t;
  for (var r = 0; r < n; ) {
    var i = e[r++];
    if ((i.f & (B | ie)) === 0 && // don't run if already marked for destruction in the next batch
    // (this can happen if an effect writes a value which e.g. makes an if block falsy)
    !T?.is_skipped(i) && !ds(i) && Qn(i)) {
      Qe = /* @__PURE__ */ new Set();
      var l = pn;
      if (Kt(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && Yi(i), Qe?.size > 0) {
        var s = K;
        t !== null && In(t);
        var u = ft;
        ft = new Map(t);
        try {
          for (const o of Qe) {
            if ((o.f & (B | ie)) !== 0 || T?.is_skipped(o)) continue;
            const c = [o];
            let v = o.parent;
            for (; v !== null; )
              Qe.has(v) && (Qe.delete(v), c.push(v)), v = v.parent;
            for (let _ = c.length - 1; _ >= 0; _--) {
              const h = c[_];
              (h.f & (B | ie)) !== 0 || T?.is_skipped(h) || Kt(h);
            }
          }
        } finally {
          ft = u, Qe?.clear(), K = s;
        }
      }
      if (pn !== l && T !== null && mt !== null)
        for (const o of mt) {
          var a = T.current.get(o);
          a !== void 0 && a.wv > l && (t ?? (t = /* @__PURE__ */ new Map())).set(o, a);
        }
    }
    mt?.clear();
  }
  return Qe = null, t;
}
function hs(e, t) {
  for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t)); )
    n = n.next;
  return n;
}
function _s(e, t) {
  e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | he : e.f & ~he, (e.f & P) !== 0 && (e.f |= Ce, kn(
    /** @type {Derived} */
    e
  ));
}
function ps(e) {
  var t = F, n = Fe, r = G;
  F = Fe = G = null;
  try {
    e();
  } finally {
    F = t, Fe = n, G = r;
  }
}
function br(e, t = !1) {
  if (!(!t && (e.f & ye) !== 0 && (e.f & X) !== 0)) {
    re(e, X);
    for (var n = e.first; n !== null; )
      br(n, t), n = n.next;
  }
}
let Ln = /* @__PURE__ */ new Set(), Mi = !1;
function Rt(e, t) {
  var n = {
    f: 0,
    v: e,
    reactions: null,
    equals: hi,
    rv: 0,
    wv: 0
  };
  return n;
}
// @__NO_SIDE_EFFECTS__
function me(e, t) {
  const n = Rt(e);
  return Qi(n), n;
}
// @__NO_SIDE_EFFECTS__
function gs(e, t = !1, n = !0) {
  const r = Rt(e);
  return t || (r.equals = _i), r;
}
function Mn(e) {
  R !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!ze || (R.f & Lt) !== 0) && mi() && (R.f & (P | Ve | rt | Lt)) !== 0 && (je === null || !je.has(e)) && Kl();
}
function fe(e, t, n = !1) {
  return Mn(e), st(e, t, n);
}
function st(e, t, n = !1) {
  let r = n ? sn(t) : t;
  return Fn(e, r, On);
}
function Fn(e, t, n = null) {
  var r = e.equals(t) && (e.f & he) === 0, i = F?.get(e);
  if (!r || i !== void 0 && (i.e || !e.equals.call(i, t))) {
    var l = ct.ensure();
    (e.f & (P | $ | Ce)) === (P | $) && Wn(
      /** @type {Derived} */
      e
    ), l.capture(e, t, r, !1, n), D !== null && (D.f & X) !== 0 && (D.f & (ye | nt)) === 0 && (Ee === null ? Gs([e]) : Ee.push(e));
  } else Je && Ei(e);
  return t;
}
function ms() {
  Mi = !1, ps(ws);
}
function ws() {
  for (const e of Ln) {
    (e.f & X) !== 0 && re(e, Q);
    let t;
    try {
      t = Qn(e);
    } catch {
      t = !0;
    }
    t && Kt(e);
  }
  Ln.clear();
}
function Zr(e) {
  fe(e, e.v + 1);
}
function ir(e) {
  st(e, e.v + 1);
}
function sn(e) {
  if (typeof e != "object" || e === null || fn in e || ci in e)
    return e;
  const t = kl(e);
  if (t !== bl && t !== yl)
    return e;
  var n = /* @__PURE__ */ new Map(), r = Un(e), i = /* @__PURE__ */ me(0), l = At, s = (u) => {
    if (At === l)
      return u();
    var a = R, o = At;
    Ne(null), ti(l);
    var c = u();
    return Ne(a), ti(o), c;
  };
  return r && n.set("length", /* @__PURE__ */ me(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(u, a, o) {
        (!("value" in o) || o.configurable === !1 || o.enumerable === !1 || o.writable === !1) && Jl(), Mn(i);
        var c = n.get(a);
        return c === void 0 ? s(() => {
          var v = /* @__PURE__ */ me(o.value);
          return n.set(a, v), v;
        }) : st(c, o.value, !0), !0;
      },
      deleteProperty(u, a) {
        Mn(i);
        var o = n.get(a);
        if (o === void 0) {
          if (a in u) {
            const c = s(() => /* @__PURE__ */ me(W));
            n.set(a, c), ir(i);
          }
        } else
          st(o, W), ir(i);
        return !0;
      },
      get(u, a, o) {
        if (a === fn)
          return e;
        var c = n.get(a), v = a in u;
        if (c === void 0 && (!v || un(u, a)?.writable) && (c = s(() => {
          var h = sn(v ? u[a] : W), y = /* @__PURE__ */ me(h);
          return y;
        }), n.set(a, c)), c !== void 0) {
          var _ = S(c);
          return _ === W ? void 0 : _;
        }
        return Reflect.get(u, a, o);
      },
      getOwnPropertyDescriptor(u, a) {
        this.has?.(u, a);
        var o = Reflect.getOwnPropertyDescriptor(u, a), c = n.get(a);
        if (c !== void 0) {
          var v = S(c);
          if (v === W)
            return;
          if (o && "value" in o)
            o.value = v;
          else
            return {
              enumerable: !0,
              configurable: !0,
              value: v,
              writable: !0
            };
        }
        return o;
      },
      has(u, a) {
        if (a === fn)
          return !0;
        var o = n.get(a), c = o !== void 0 && o.v !== W || Reflect.has(u, a);
        if (o !== void 0 || (D !== null || R !== null) && (!c || un(u, a)?.writable)) {
          o === void 0 && (o = s(() => {
            var _ = c ? sn(u[a]) : W, h = /* @__PURE__ */ me(_);
            return h;
          }), n.set(a, o));
          var v = S(o);
          if (v === W)
            return !1;
        }
        return c;
      },
      set(u, a, o, c) {
        Mn(i);
        var v = n.get(a), _ = a in u;
        if (r && a === "length")
          for (var h = o; h < /** @type {Source<number>} */
          v.v; h += 1) {
            var y = n.get(h + "");
            y !== void 0 ? st(y, W) : h in u && (y = s(() => /* @__PURE__ */ me(W)), n.set(h + "", y));
          }
        if (v === void 0)
          (!_ || un(u, a)?.writable) && (v = s(() => /* @__PURE__ */ me(void 0)), st(v, sn(o)), n.set(a, v));
        else {
          _ = v.v !== W;
          var x = s(() => sn(o));
          st(v, x);
        }
        var d = Reflect.getOwnPropertyDescriptor(u, a);
        if (d?.set && d.set.call(c, o), !_) {
          if (r && typeof a == "string") {
            var g = (
              /** @type {Source<number>} */
              n.get("length")
            ), L = Number(a);
            Number.isInteger(L) && L >= g.v && st(g, L + 1);
          }
          ir(i);
        }
        return !0;
      },
      ownKeys(u) {
        S(i);
        var a = Reflect.ownKeys(u).filter((v) => {
          var _ = n.get(v);
          return _ === void 0 || _.v !== W;
        });
        for (var [o, c] of n)
          c.v !== W && !(o in u) && a.push(o);
        return a;
      },
      setPrototypeOf() {
        Wl();
      }
    }
  );
}
function Qr(e) {
  try {
    if (e !== null && typeof e == "object" && fn in e)
      return e[fn];
  } catch {
  }
  return e;
}
function Pi(e, t) {
  return Object.is(Qr(e), Qr(t));
}
var Xr, Di, Ii, Li;
function bs() {
  if (Xr === void 0) {
    Xr = window, Di = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, n = Text.prototype;
    Ii = un(t, "firstChild").get, Li = un(t, "nextSibling").get, Jr(e) && (e[Nl] = void 0, e[Cl] = null, e[Rl] = void 0, e.__e = void 0), Jr(n) && (n[tn] = void 0);
  }
}
function Ot() {
  return document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function hn(e) {
  return (
    /** @type {TemplateNode | null} */
    Ii.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function En(e) {
  return (
    /** @type {TemplateNode | null} */
    Li.call(e)
  );
}
function N(e, t) {
  return /* @__PURE__ */ hn(e);
}
function yr(e, t = !1) {
  {
    var n = /* @__PURE__ */ hn(e);
    return Ss(n) && ji(n) === "" ? /* @__PURE__ */ En(n) : n;
  }
}
function qe(e, t = !1) {
  return /* @__PURE__ */ hn(e);
}
function w(e, t = 1, n = !1) {
  let r = e;
  for (; t--; )
    r = /** @type {TemplateNode} */
    /* @__PURE__ */ En(r);
  return r;
}
function ys(e) {
  e.textContent = "";
}
function Fi() {
  if (ft === null) return !1;
  var e = (
    /** @type {Effect} */
    D.f
  );
  return (e & ot) !== 0;
}
function ks(e, t, n) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    n ? document.createElement(e, { is: n }) : document.createElement(e)
  );
}
function Wt() {
  return document.createDocumentFragment();
}
function Es(e = "") {
  return document.createComment(e);
}
function xs(e, t, n = "") {
  if (t.startsWith("xlink:")) {
    e.setAttributeNS("http://www.w3.org/1999/xlink", t, n);
    return;
  }
  return e.setAttribute(t, n);
}
function Ss(e) {
  return e instanceof Comment;
}
function qi(e) {
  return (
    /** @type {TemplateNode | null} */
    e.lastChild
  );
}
function zi(e) {
  return (
    /** @type {TemplateNode | null} */
    e.parentNode
  );
}
function it(e, t) {
  return e.appendChild(t);
}
function _n(e, t) {
  e.before(t);
}
function Hi(e) {
  e.remove();
}
function Ts(e, t) {
  return (
    /** @type {ChildNode} */
    e.removeChild(t)
  );
}
function As(e, t) {
  e.nodeValue = t;
}
function ji(e) {
  return e.nodeValue;
}
function Cs(e, t) {
  e.removeAttribute(t);
}
function Ns(e, t) {
  return e.hasAttribute(t);
}
function Rs(e, t) {
  e.innerHTML = t;
}
function Os(e, t) {
  return e.cloneNode(t);
}
function Ms(e, t) {
  return document.importNode(e, t);
}
function Ps(e, t, n, r) {
  e.addEventListener(t, n, r);
}
function Ds(e) {
  var t = D;
  if (t === null)
    return e;
  if ((t.f & ot) === 0 && (t.f & Ct) === 0)
    throw e;
  Ue(e, t);
}
function Ue(e, t) {
  if (e === di)
    throw e;
  if (!(t !== null && (t.f & B) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & pt) !== 0 && (t.f & (B | Dn)) === 0) {
        if ((t.f & ot) === 0)
          throw e;
        try {
          t.b.error(e);
          return;
        } catch (n) {
          e = n;
        }
      }
      t = t.parent;
    }
    throw e;
  }
}
function Is(e) {
  D === null && (R === null && Ul(), Gl()), Je && Bl();
}
function Ls(e, t) {
  var n = t.last;
  n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function lt(e, t) {
  var n = D;
  n !== null && (n.f & ie) !== 0 && (e |= ie);
  var r = {
    ctx: ue,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | $ | Ae,
    first: null,
    fn: t,
    last: null,
    next: null,
    parent: n,
    b: n && n.b,
    prev: null,
    teardown: null,
    wv: 0,
    ac: null,
    r: wi
  }, i = r;
  if ((e & Ct) !== 0)
    cn !== null ? cn.push(r) : ct.ensure().schedule(r, $);
  else if (t !== null) {
    try {
      Kt(r);
    } catch (s) {
      throw _e(r), s;
    }
    i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && // either `null`, or a singular child
    (i.f & Qt) === 0 && (i = i.first, (e & Ve) !== 0 && (e & Nt) !== 0 && i !== null && (i.f |= Nt));
  }
  if (i !== null && (i.parent = n, n !== null && Ls(i, n), R !== null && (R.f & P) !== 0 && (e & nt) === 0)) {
    var l = (
      /** @type {Derived} */
      R
    );
    (l.effects ?? (l.effects = [])).push(i);
  }
  return r;
}
function Vi() {
  return R !== null && !ze;
}
function Bi(e) {
  const t = lt(Mr, null);
  return re(t, X), t.teardown = e, t;
}
function Fs(e) {
  Is();
  var t = (
    /** @type {Effect} */
    D.f
  ), n = !R && (t & ye) !== 0 && ue !== null && !ue.i;
  if (n) {
    var r = (
      /** @type {ComponentContext} */
      ue
    );
    (r.e ?? (r.e = [])).push(e);
  } else
    return Gi(e);
}
function Gi(e) {
  return lt(Ct | Al, e);
}
function qs(e) {
  ct.ensure();
  const t = lt(nt | Qt, e);
  return (n = {}) => new Promise((r) => {
    n.outro ? Tt(t, () => {
      _e(t), r(void 0);
    }) : (_e(t), r(void 0));
  });
}
function zs(e) {
  return lt(Ct, e);
}
function Hs(e) {
  return lt(rt | Qt, e);
}
function Ir(e, t = 0) {
  return lt(Mr | t, e);
}
function Te(e, t = [], n = [], r = []) {
  es(r, t, n, (i) => {
    lt(Mr, () => {
      e(...i.map(S));
    });
  });
}
function Zn(e, t = 0) {
  var n = lt(Ve | t, e);
  return n;
}
function we(e) {
  return lt(ye | Qt, e);
}
function Ui(e) {
  var t = e.teardown;
  if (t !== null) {
    const n = Je, r = zr, i = K, l = R;
    ei(!0), Ne(null);
    try {
      t.call(null);
    } catch (s) {
      Ue(s, e.parent);
    } finally {
      ei(n, r), vr(i), Ne(l);
    }
  }
}
function Lr(e, t = !1) {
  var n = e.first;
  for (e.first = e.last = null; n !== null; ) {
    Br(n);
    var r = n.next;
    (n.f & nt) !== 0 ? n.parent = null : _e(n, t), n = r;
  }
}
function js(e) {
  for (var t = e.first; t !== null; ) {
    var n = t.next;
    (t.f & ye) === 0 && _e(t), t = n;
  }
}
function _e(e, t = !0) {
  var n = !1;
  (t || (e.f & Tl) !== 0) && e.nodes !== null && e.nodes.end !== null && (Vs(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), n = !0), e.f |= Dn, Lr(e, t && !n), Gr(e);
  var r = e.nodes && e.nodes.t;
  if (r !== null)
    for (const l of r)
      l.stop();
  Ui(e), e.f ^= Dn, e.f |= B;
  var i = e.parent;
  i !== null && i.first !== null && Yi(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function Vs(e, t) {
  for (; e !== null; ) {
    var n = e === t ? null : /* @__PURE__ */ En(e);
    Hi(
      /** @type {ChildNode} */
      e
    ), e = n;
  }
}
function Yi(e) {
  var t = e.parent, n = e.prev, r = e.next;
  n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n));
}
function Tt(e, t, n = !0) {
  var r = [];
  e.f |= Pr, Ji(e, r, !0);
  var i = () => {
    n && _e(e), t && t();
  }, l = r.length;
  if (l > 0) {
    var s = K, u = () => {
      if (!--l) {
        var o = K;
        try {
          s && (s.derived_cache.clear(), vr(s)), i();
        } finally {
          s && vr(o);
        }
      }
    };
    for (var a of r)
      a.out(u);
  } else
    i();
}
function Ji(e, t, n) {
  if ((e.f & ie) === 0) {
    e.f ^= ie;
    var r = e.nodes && e.nodes.t;
    if (r !== null)
      for (const u of r)
        (u.is_global || n) && t.push(u);
    for (var i = e.first; i !== null; ) {
      var l = i.next;
      if ((i.f & nt) === 0) {
        var s = (i.f & Nt) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (i.f & ye) !== 0 && (e.f & Ve) !== 0;
        Ji(i, t, s ? n : !1);
      }
      i = l;
    }
  }
}
function qn(e) {
  e.f &= ~Pr, Wi(e, !0);
}
function Wi(e, t) {
  if ((e.f & Pr) === 0 && (e.f & ie) !== 0) {
    e.f ^= ie, (e.f & X) === 0 && ct.ensure().schedule(e, Q);
    for (var n = e.first; n !== null; ) {
      var r = n.next, i = (n.f & Nt) !== 0 || (n.f & ye) !== 0;
      Wi(n, i ? t : !1), n = r;
    }
    var l = e.nodes && e.nodes.t;
    if (l !== null)
      for (const s of l)
        (s.is_global || t) && s.in();
  }
}
function Fr(e, t) {
  if (e.nodes)
    for (var n = e.nodes.start, r = e.nodes.end; n !== null; ) {
      var i = n === r ? null : /* @__PURE__ */ En(n);
      it(t, n), n = i;
    }
}
let $r = !1;
function Bs() {
  $r || ($r = !0, Ps(
    document,
    "reset",
    (e) => {
      Promise.resolve().then(() => {
        if (!e.defaultPrevented)
          for (
            const t of
            /**@type {HTMLFormElement} */
            e.target.elements
          )
            t[Rn]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function Ki(e) {
  var t = R, n = D;
  Ne(null), Ye(null);
  try {
    return e();
  } finally {
    Ne(t), Ye(n);
  }
}
function qr(e, t, n, r = n) {
  e.addEventListener(t, () => Ki(n));
  const i = (
    /** @type {any} */
    e[Rn]
  );
  i ? e[Rn] = () => {
    i(), r(!0);
  } : e[Rn] = () => r(!0), Bs();
}
let Je = !1, zr = 0;
function ei(e, t = pn) {
  Je = e, zr = t;
}
let Zi = { v: void 0, wv: 0, e: !1, assigned: !1 }, R = null, ze = !1;
function Ne(e) {
  R = e;
}
let D = null;
function Ye(e) {
  D = e;
}
let je = null;
function Qi(e) {
  R !== null && ((R.f & vn) !== 0 || (R.f & P) !== 0) && (je ?? (je = /* @__PURE__ */ new Set())).add(e);
}
let U = null, be = 0, Ee = null;
function Gs(e) {
  Ee = e;
}
let pn = 1, wt = 0, At = wt;
function ti(e) {
  At = e;
}
function Hr() {
  return ++pn;
}
function Xi(e) {
  return F === null ? (Kn(e), e.wv) : (e.f & P) !== 0 ? Dr(
    /** @type {Derived} */
    e
  ).wv : (F.get(e) ?? e).wv;
}
function zn(e, t) {
  if (e !== null) {
    for (var n = 0; n < t.length; n++)
      if (Xi(e[n]) !== t[n]) return !1;
  }
  return !0;
}
function jr(e, t, n = null) {
  if (e !== null)
    for (var r = 0; r < e.length; r++) {
      var i = e[r];
      if ((i.f & P) === 0) {
        if (Xi(i) > t) return !0;
        continue;
      }
      var l = (
        /** @type {Derived} */
        i
      );
      if (F === null ? Kn(
        /** @type {Derived} */
        i
      ) : l = Dr(
        /** @type {Derived} */
        i
      ), l.wv > t) {
        var s = l === i ? (i.f & Ce) !== 0 : !("dv" in l);
        if (s) return !0;
        if (n === null)
          n = /* @__PURE__ */ new Set();
        else if (n.has(l))
          continue;
        if (jr(
          /** @type {DerivedRecord} */
          l.deps,
          t,
          n
        ))
          return !0;
        n.add(l);
      }
    }
  return !1;
}
function $i(e) {
  return (e.f & (Ve | rt)) !== 0 && G?.get_record(e) || e;
}
function Qn(e) {
  var t = e.f;
  if ((t & ($ | Q)) === 0)
    return !1;
  if ((t & Ce) !== 0) {
    if (jr(e.deps, e.wv)) return !0;
  } else {
    if ((t & $) !== 0)
      return !0;
    var n = $i(e), r = n.deps, i = n.dv;
    if (i === null) return !0;
    if (F === null)
      for (var l = 0, s = i.length; l < s; l++) {
        var u = (
          /** @type {Value[]} */
          r[l]
        );
        if (Kn(u), u.wv !== i[l]) return !0;
      }
    else if (!zn(r, i))
      return !0;
  }
  return (t & Ae) !== 0 && re(e, X), !1;
}
function el(e, t, n = !0) {
  var r = e.reactions;
  if (r !== null && !(je !== null && je.has(e)))
    for (var i = 0; i < r.length; i++) {
      var l = r[i];
      (l.f & P) !== 0 ? el(
        /** @type {Derived} */
        l,
        t,
        !1
      ) : t === l && T.schedule(
        /** @type {Effect} */
        l,
        n ? $ : Q
      );
    }
}
let de = null;
function vt(e) {
  e && Ki(() => e.abort(cr));
}
function Hn(e, t, n = !1) {
  if (t?.ac) {
    for (var r = ce; r !== null; r = r.next)
      if (r.records?.get(e) === t && !(n && (r === G || Vr(T, r))))
        return;
    vt(t.ac), t.ac = null;
  }
}
function Us(e, t) {
  var n = T, r = (t & P) !== 0;
  if (!(r && Je)) {
    var i = n === null || !n.is_fork;
    Hn(e, G?.records?.get(e), !0), (r ? F === null || i && kr(e) : i) && vt(e.ac);
    for (var l = ce; l !== null; l = l.next)
      Vr(n, l) && Hn(e, l.records?.get(e), !0);
  }
}
function tl(e) {
  vt(e.ac), e.ac = de;
}
function kr({ deps: e, dv: t }) {
  return t === null || t.some((n, r) => (
    /** @type {Value[]} */
    e[r].wv !== n
  ));
}
function Vr(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (F === null || t.previous.size === 0 || e.folded.includes(t));
}
function Br(e) {
  if ((e.f & dn) === 0) return !1;
  e.f ^= dn, vt(e.ac), e.ac = null;
  for (var t = ce; t !== null; t = t.next) {
    var n = t.records?.get(e);
    n?.ac && (vt(n.ac), n.ac = null);
  }
  return !0;
}
function Ys(e) {
  return (e & rt) === 0 && (e & (Ve | ot)) !== (Ve | ot) ? !1 : G !== null && G === T;
}
function nl(e) {
  const t = T;
  var n = U, r = be, i = Ee, l = R, s = je, u = ue, a = ze, o = At, c = e.f;
  U = /** @type {null | Value[]} */
  null, be = 0, Ee = null, R = (c & (ye | nt)) === 0 ? e : null, je = null, Yt(e.ctx), ze = !1, At = ++wt;
  var v = de;
  de = null, (c & dn) !== 0 && Us(e, c);
  try {
    e.f |= vn;
    var _ = (
      /** @type {Function} */
      e.fn
    ), h = _();
    if (e.f |= ot, ni(e, c, h, !1), mi() && Ee !== null && !ze && // bail out if the effect didn't read anything
    (U !== null || be > 0) && (e.f & (P | Q | $)) === 0)
      for (var y = 0; y < /** @type {Source[]} */
      Ee.length; y++)
        el(
          Ee[y],
          /** @type {Effect} */
          e
        );
    if (l !== null && l !== e) {
      if (wt++, l.deps !== null)
        for (let g = 0; g < r; g += 1)
          l.deps[g].rv = wt;
      if (n !== null)
        for (const g of n)
          g.rv = wt;
      Ee !== null && (i === null ? i = Ee : i.push(.../** @type {Source[]} */
      Ee));
    }
    return h;
  } catch (g) {
    var x = g;
    try {
      x = Ds(g);
    } finally {
      ni(e, c, x, x === g);
    }
    return x;
  } finally {
    var d = (
      /** @type {AbortController | null} */
      de?.signal
    );
    t !== null && d !== void 0 && d.addEventListener("abort", () => {
      if (T !== null) {
        const g = Jt(t);
        g !== T && g.linked && !g.is_fork && T.merge_requests.add(g);
      }
    }), e.f ^= vn, U = n, be = r, Ee = i, R = l, je = s, Yt(u), ze = a, At = o, de = v;
  }
}
function ni(e, t, n, r) {
  var i = e.deps, l = be + (U === null ? 0 : U.length), s = e.dv;
  if ((e.f & B) !== 0) {
    vt(de);
    return;
  }
  if (de !== null && (e.f & dn) === 0 && (vt(de), de = null), (t & P) !== 0 && Je) {
    for (var u = 0, a = 0; a < l; a++) {
      var o = a < be ? (
        /** @type {Value[]} */
        i[a]
      ) : (
        /** @type {Value[]} */
        U[a - be]
      );
      u = Math.max(u, ol(o));
    }
    Zi = { v: n, wv: u, e: r, assigned: (t & Ce) !== 0 };
    return;
  }
  if ((t & P) !== 0 && F === null && ce !== null && ce.next !== null && il(
    /** @type {Derived} */
    e,
    t
  ), U === null && F === null && s !== null && l === i?.length && e.edges === i && (t & (Ve | rt)) === 0) {
    for (var c = 0; c < l; c++) s[c] = i[c].wv;
    s.length !== l && (s.length = l), (t & P) !== 0 && rl(
      /** @type {Derived} */
      e,
      n,
      r
    ), (e.ac || de) && tl(e);
    return;
  }
  Js(e, t, l, n, r);
}
function rl(e, t, n) {
  var r = e.f & ~Ce;
  (n || (r & he) !== 0 || !e.equals(t)) && (e.v = t, e.wv = Hr(), r = n ? r | he : r & ~he), e.f = r, kn(e);
}
function Js(e, t, n, r, i) {
  var l = Ys(t);
  if (F !== null && (t & P) !== 0) {
    var s = F.get(
      /** @type {Derived} */
      e
    );
    s !== void 0 && s.wv !== /** @type {Derived} */
    e.wv && (l = !0);
  }
  var u = e.deps, a = u;
  (U !== null || be !== u?.length) && (a = be === 0 ? U : (
    /** @type {Value[]} */
    u.slice(0, be).concat(U ?? [])
  ));
  for (var o = !l && F === null && e.dv !== null ? e.dv : [], c = 0; c < n; c++) {
    var v = (
      /** @type {Value[]} */
      a[c]
    );
    o[c] = Ws(v), F !== null && (t & P) !== 0 && (o[c] !== v.wv || (v.f & (P | X)) === P) && (l = !0);
  }
  o.length !== n && (o.length = n), !l && F !== null && (t & P) !== 0 && il(
    /** @type {Derived} */
    e,
    t
  );
  var _ = l || sl(e), h = Vi() && (e.f & Ae) !== 0, y = e.edges;
  if (_ && y !== null) {
    if (U !== null) {
      e.edges = y = y.slice();
      for (v of U)
        Zt.call(y, v) || (y.push(v), h && (v.reactions ?? (v.reactions = [])).push(e));
    }
  } else {
    if (y === u) {
      if (y !== null)
        for (c = be; c < y.length; c++) jn(e, y[c]);
      if (h && U !== null)
        for (v of U) (v.reactions ?? (v.reactions = [])).push(e);
    } else {
      var x = new Set(a);
      for (
        v of
        /** @type {Value[]} */
        y
      )
        x.delete(v) || jn(e, v);
      if (h)
        for (v of x) (v.reactions ?? (v.reactions = [])).push(e);
    }
    e.edges = a;
  }
  if (l) {
    var d = (
      /** @type {Batch} */
      G
    );
    (d.records ?? (d.records = /* @__PURE__ */ new Map())).set(
      e,
      (t & P) !== 0 ? {
        deps: a,
        dv: o,
        v: r,
        e: i,
        wv: Ks(
          /** @type {Derived} */
          e,
          d,
          r,
          i
        ),
        ac: de
      } : { deps: a, dv: o, ac: de }
    );
  } else
    e.deps = a, e.dv = o, (e.ac || de) && tl(e), (t & P) !== 0 && (rl(
      /** @type {Derived} */
      e,
      r,
      i
    ), G?.records?.delete(e));
}
function il(e, t) {
  var n = e.dv;
  if (
    // no valid run, or one that doesn't depend on anything — which is only run again if it was invalidated
    !(n === null || n.length === 0 || // an assigned value isn't a run, see `get_view`
    (t & Ce) !== 0)
  ) {
    for (var r, i = e.ac, l = i !== null && T !== null && T.is_fork && !i.signal.aborted, s = ce; s !== null; s = s.next)
      s !== G && !s.records?.has(e) && // otherwise, the run's signal was aborted when the derived ran again, or is about to be (see `set_global_signal`)
      (i === null || l || Vr(T, s)) && (r ?? (r = {
        deps: e.deps,
        dv: n.slice(),
        v: e.v,
        wv: e.wv,
        e: (t & he) !== 0
      }), (s.records ?? (s.records = /* @__PURE__ */ new Map())).set(e, r));
    l && r !== void 0 && (r.ac = i, e.ac = null);
  }
}
function Ws(e) {
  if (F === null) return e.wv;
  if ((e.f & P) !== 0) {
    var t = (
      /** @type {Map<Derived, Derived | DerivedRecord | BatchValue>} */
      Fe
    );
    return t.get(
      /** @type {Derived} */
      e
    )?.wv ?? -1;
  }
  return (F.get(e) ?? e).wv;
}
function Ks(e, t, n, r) {
  if (!r) {
    var i = (
      /** @type {DerivedRecord | undefined} */
      t.get_record(e)
    );
    if (i !== void 0 && !i.e && e.equals.call(i, n))
      return i.wv;
    if ((e.f & he) === 0 && e.equals(n)) return e.wv;
  }
  return Hr();
}
function ll(e, t) {
  if (e.deps = t.deps, e.dv = (e.f & P) !== 0 ? t.dv.slice() : t.dv, (e.f & P) !== 0) {
    var n = (
      /** @type {Derived} */
      e
    );
    n.v = t.v, n.wv = /** @type {number} */
    t.wv, n.f = (t.e ? n.f | he : n.f & ~he) & ~Ce, kn(n);
  }
  vt(e.ac), e.ac = t.ac ?? null, t.ac = null;
}
function sl(e) {
  for (var t = ce; t !== null; t = t.next)
    if (t.records?.has(e)) return !0;
  return !1;
}
function Zs(e) {
  var t = e.edges, n = e.deps;
  if (!(t === n || sl(e))) {
    for (
      var r of
      /** @type {Value[]} */
      t
    )
      (n === null || !Zt.call(n, r)) && jn(e, r);
    e.edges = n;
  }
}
function al(e, t) {
  var n = e.reactions ?? (e.reactions = []);
  Zt.call(n, t) || n.push(t);
}
function jn(e, t) {
  let n = t.reactions;
  if (n !== null) {
    var r = wl.call(n, e);
    if (r !== -1) {
      var i = n.length - 1;
      i === 0 ? n = t.reactions = null : (n[r] = n[i], n.pop());
    }
  }
  if (n === null && (t.f & P) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (U === null || !Zt.call(U, t))) {
    var l = (
      /** @type {Derived} */
      t
    );
    if ((l.f & Ae) !== 0 && (l.f ^= Ae, Fe?.delete(l)), l.v !== W && kn(l), Br(l)) {
      re(l, $), l.dv = null;
      for (var s = ce; s !== null; s = s.next) s.records?.delete(l);
      Fe?.delete(l);
    }
    us(l), Gr(l);
  }
}
function Gr(e) {
  var t = e.edges;
  if (t !== null)
    for (var n = 0; n < t.length; n++)
      jn(e, t[n]);
}
function Kt(e) {
  var t = e.f;
  if ((t & B) === 0) {
    re(e, X);
    var n = D;
    D = e;
    try {
      (t & (Ve | Sl)) !== 0 ? js(e) : Lr(e), Ui(e);
      var r = nl(e);
      e.teardown = typeof r == "function" ? r : null, e.wv = pn;
      var i;
    } finally {
      D = n;
    }
  }
}
async function Qs() {
  await Promise.resolve(), cs();
}
function S(e) {
  var t = e.f, n = (t & P) !== 0, r = null;
  if (R !== null && !ze) {
    var i = D !== null && (D.f & B) !== 0;
    if (!i && (je === null || !je.has(e))) {
      var l = R.deps;
      if ((R.f & vn) !== 0)
        e.rv < wt && (e.rv = wt, U === null && l !== null && l[be] === e ? be++ : U === null ? U = [e] : U.push(e));
      else {
        r = R;
        var s = R.edges;
        (s === null || !Zt.call(s, e)) && (R.edges = s === null ? [e] : [...s, e]), al(e, R);
      }
    }
  }
  if (Je) {
    var u = fl(e);
    if (u !== void 0) {
      if (u.e) throw u.v;
      return u.v;
    }
  }
  var a;
  if (n) {
    var o = (
      /** @type {Derived} */
      e
    ), c = (o.f & Ae) === 0 && !ze && R !== null && (R.f & Ae) !== 0, v = (o.f & ot) === 0;
    c && (o.f |= Ae), F !== null ? a = Dr(o) : Kn(o), c && !v && (ki(o), ul(o));
  } else F !== null && (a = F.get(e));
  if (r !== null && Xs(r, e, a === void 0 ? e.wv : a.wv), a !== void 0 && a !== e) {
    if (a.e) throw a.v;
    return a.v;
  }
  if ((e.f & he) !== 0)
    throw e.v;
  return e.v;
}
function Xs(e, t, n) {
  var r = $i(e), i = r.deps;
  r.dv !== null && (i === null || !Zt.call(i, t)) && (r.deps = i === null ? [t] : [...i, t], r.dv.push(n));
}
function ul(e) {
  if (e.f |= Ae, e.edges !== null)
    for (const t of e.edges)
      al(t, e), (t.f & P) !== 0 && (t.f & Ae) === 0 && (ki(
        /** @type {Derived} */
        t
      ), ul(
        /** @type {Derived} */
        t
      ));
}
function fl(e) {
  var t = e.wv > zr ? void 0 : K?.reverted_values.get(e);
  if ((e.f & P) === 0) return t;
  var n = (
    /** @type {Derived} */
    e
  ), r = (K ?? In()).derived_cache, i = r.get(n);
  if (i !== void 0) return i;
  var l = t ?? F?.get(n), s = l === void 0 ? (n.f & Ce) !== 0 : l.assigned, u = l === void 0 && !s ? n.dv : null, a = n.deps ?? [], o = s || u !== null, c = u?.length ?? a.length;
  l ?? (l = {
    v: n.v,
    wv: n.wv,
    e: (n.f & he) !== 0,
    assigned: (n.f & Ce) !== 0
  });
  for (var v = 0; o && v < c; v++) {
    var _ = ol(a[v]);
    o = u === null ? _ <= l.wv : _ === u[v];
  }
  return o ? i = l : (Wn(n), i = Zi, l.wv < i.wv && !l.e && !i.e && n.equals.call(l, i.v) && (i.wv = l.wv)), r.set(n, i), i;
}
function ol(e) {
  return (fl(e) ?? F?.get(e) ?? e).wv;
}
function xn(e) {
  var t = ze;
  try {
    return ze = !0, e();
  } finally {
    ze = t;
  }
}
const $s = ["touchstart", "touchmove"];
function ea(e) {
  return $s.includes(e);
}
const bt = /* @__PURE__ */ Symbol("events"), lr = /* @__PURE__ */ Symbol("propagation stopped at"), cl = /* @__PURE__ */ new Set(), Er = /* @__PURE__ */ new Set();
function Le(e, t, n) {
  (t[bt] ?? (t[bt] = {}))[e] = n;
}
function Xn(e) {
  for (var t = 0; t < e.length; t++)
    cl.add(e[t]);
  for (var n of Er)
    n(e);
}
const Nn = /* @__PURE__ */ new Map();
function ta(e) {
  var t = /* @__PURE__ */ new Set(), n = (r) => {
    for (var i = 0; i < r.length; i++) {
      var l = r[i];
      if (!t.has(l)) {
        t.add(l);
        var s = ea(l);
        for (const o of [e, document]) {
          var u = Nn.get(o);
          u === void 0 && (u = /* @__PURE__ */ new Map(), Nn.set(o, u));
          var a = u.get(l);
          a === void 0 ? (o.addEventListener(l, ri, { passive: s }), u.set(l, 1)) : u.set(l, a + 1);
        }
      }
    }
  };
  return n(Yn(cl)), Er.add(n), () => {
    for (var r of t)
      for (const s of [e, document]) {
        var i = (
          /** @type {Map<string, number>} */
          Nn.get(s)
        ), l = (
          /** @type {number} */
          i.get(r)
        );
        --l == 0 ? (s.removeEventListener(r, ri), i.delete(r), i.size === 0 && Nn.delete(s)) : i.set(r, l);
      }
    Er.delete(n);
  };
}
let sr = null, ar = !1;
function ri(e) {
  var t = this, n = e.cancelBubble;
  if (!(n && e[lr] === t)) {
    n || delete e[lr];
    var r = (
      /** @type {Node} */
      t.ownerDocument
    ), i = e.type, l = e.composedPath?.() || [], s = (
      /** @type {null | Element} */
      l[0] || e.target
    );
    sr = e, ar || (ar = !0, setTimeout(() => {
      ar = !1, sr = null;
    }));
    var u = 0, a = sr === e && e[bt];
    if (a) {
      var o = l.indexOf(a);
      if (o !== -1 && (t === document || t === /** @type {any} */
      window)) {
        e[bt] = t;
        return;
      }
      var c = l.indexOf(t);
      if (c === -1)
        return;
      o <= c && (u = o);
    }
    if (s = /** @type {Element} */
    l[u] || e.target, s !== t) {
      fi(e, "currentTarget", {
        configurable: !0,
        get() {
          return s || r;
        }
      });
      var v = R, _ = D;
      Ne(null), Ye(null);
      try {
        for (var h, y = []; s !== null && s !== t; ) {
          try {
            var x = s[bt]?.[i];
            x != null && (!/** @type {any} */
            s.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
            // -> the target could not have been disabled because it emits the event in the first place
            e.target === s) && x.call(s, e);
          } catch (d) {
            h ? y.push(d) : h = d;
          }
          if (e.cancelBubble) {
            n || (e[lr] = t);
            break;
          }
          u++, s = u < l.length ? (
            /** @type {Element} */
            l[u]
          ) : null;
        }
        if (h) {
          for (let d of y)
            queueMicrotask(() => {
              throw d;
            });
          throw h;
        }
      } finally {
        e[bt] = t, delete e.currentTarget, Ne(v), Ye(_);
      }
    }
  }
}
const na = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function ra(e) {
  return (
    /** @type {string} */
    na?.createHTML(e) ?? e
  );
}
function ia(e) {
  var t = ks("template");
  return Rs(t, ra(e.replaceAll("<!>", "<!---->"))), t.content;
}
function xr(e, t) {
  var n = (
    /** @type {Effect} */
    D
  );
  n.nodes === null && (n.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function pe(e, t) {
  var n = (t & Il) !== 0, r = (t & Ll) !== 0, i, l = !e.startsWith("<!>");
  return () => {
    i === void 0 && (i = ia(l ? e : "<!>" + e), n || (i = /** @type {TemplateNode} */
    /* @__PURE__ */ hn(i)));
    var s = (
      /** @type {TemplateNode} */
      r || Di ? Ms(i, !0) : Os(i, !0)
    );
    if (n) {
      var u = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ hn(s)
      ), a = (
        /** @type {TemplateNode} */
        qi(s)
      );
      xr(u, a);
    } else
      xr(s, s);
    return s;
  };
}
function la() {
  var e = Wt(), t = Es(""), n = Ot();
  return it(e, t), it(e, n), xr(t, n), e;
}
function ee(e, t) {
  e !== null && _n(
    e,
    /** @type {Node} */
    t
  );
}
function sa(e) {
  let t = 0, n = Rt(0), r;
  return () => {
    Vi() && (S(n), Ir(() => (t === 0 && (r = xn(() => e(() => Zr(n)))), t += 1, () => {
      et(() => {
        t -= 1, t === 0 && (r?.(), r = void 0, Zr(n));
      });
    })));
  };
}
var aa = Nt | Qt;
function ua(e, t, n, r) {
  new fa(e, t, n, r);
}
var xe, Or, Se, Et, te, oe, se, ge, Xe, xt, Gt, Ut, De, $e, Bn, z, oa, ca, Sr, Ze, va, Tr, Pn, Ar;
class fa {
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(t, n, r, i) {
    A(this, z);
    /** @type {Boundary | null} */
    J(this, "parent");
    J(this, "is_pending", !1);
    /**
     * API-level transformError transform function. Transforms errors before they reach the `failed` snippet.
     * Inherited from parent boundary, or defaults to identity.
     * @type {(error: unknown) => unknown}
     */
    J(this, "transform_error");
    /** @type {TemplateNode} */
    A(this, xe);
    /** @type {TemplateNode | null} */
    A(this, Or, null);
    /** @type {BoundaryProps} */
    A(this, Se);
    /** @type {((anchor: Node) => void)} */
    A(this, Et);
    /** @type {Effect} */
    A(this, te);
    /** @type {Effect | null} */
    A(this, oe, null);
    /** @type {Effect | null} */
    A(this, se, null);
    /** @type {Effect | null} */
    A(this, ge, null);
    /** @type {DocumentFragment | null} */
    A(this, Xe, null);
    A(this, xt, 0);
    A(this, Gt, !1);
    /**
     * User effects created inside this boundary. They will run when the boundary is revealed
     * @type {Effect[]}
     */
    A(this, Ut, []);
    /**
     * Async effects that are currently in flight, grouped by the batch that started them.
     * A speculative fork's work must not hold up the real world's boundary.
     * @type {Map<Batch, Map<Effect, number>>}
     */
    A(this, De, /* @__PURE__ */ new Map());
    /**
     * A source containing the number of pending async deriveds/expressions.
     * Only created if `$effect.pending()` is used inside the boundary,
     * otherwise updating the source results in needless `Batch.ensure()`
     * calls followed by no-op flushes
     * @type {Source<number> | null}
     */
    A(this, $e, null);
    A(this, Bn, sa(() => (C(this, $e, Rt(f(this, xt))), () => {
      C(this, $e, null);
    })));
    C(this, xe, t), C(this, Se, n), C(this, Et, (l) => {
      var s = (
        /** @type {Effect} */
        D
      );
      s.b = this, s.f |= pt, r(l);
    }), this.parent = /** @type {Effect} */
    D.b, this.transform_error = i ?? this.parent?.transform_error ?? ((l) => l), C(this, te, Zn(() => {
      b(this, z, Tr).call(this);
    }, aa));
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(t) {
    f(this, Ut).push(t);
  }
  has_pending_snippet() {
    return !!f(this, Se).pending;
  }
  /**
   * @param {Batch} batch
   */
  is_ready(t) {
    if (t.is_fork && f(this, De).size > 0)
      return !1;
    for (const [n, r] of f(this, De))
      if (!n.is_fork) {
        for (const i of r.keys())
          if (t.is_blocked_by(i, f(this, oe)))
            return !1;
      }
    return !0;
  }
  /**
   * @param {Effect[]} effects
   */
  reveal(t) {
    this.is_pending = !1;
    for (const n of f(this, Ut))
      re(n, $), t.push(n);
    f(this, Ut).length = 0, f(this, se) && Tt(f(this, se), () => {
      C(this, se, null);
    }), f(this, Xe) && (_n(f(this, xe), f(this, Xe)), C(this, Xe, null));
  }
  /**
   * @param {Effect} effect
   * @param {Batch} batch
   */
  increment(t, n) {
    var r = f(this, De).get(n);
    r === void 0 && f(this, De).set(n, r = /* @__PURE__ */ new Map());
    var i = r.get(t) ?? 0;
    r.set(t, i + 1);
  }
  /**
   * @param {Effect} effect
   * @param {Batch} batch
   */
  decrement(t, n) {
    var r = (
      /** @type {Map<Effect, number>} */
      f(this, De).get(n)
    ), i = (
      /** @type {number} */
      r.get(t)
    );
    i === 1 ? (r.delete(t), r.size === 0 && f(this, De).delete(n), et(() => {
      this.is_pending && !b(this, z, Ze).call(this) && ct.ensure().schedule(f(this, te), Q);
    })) : r.set(t, i - 1);
  }
  /**
   * Update the source that powers `$effect.pending()` inside this boundary.
   * Do not call from inside the class
   * @param {1 | -1} d
   */
  update_effect_pending(t) {
    C(this, xt, f(this, xt) + t), !(!f(this, $e) || f(this, Gt)) && (C(this, Gt, !0), et(() => {
      C(this, Gt, !1), f(this, $e) && Fn(f(this, $e), f(this, xt));
    }));
  }
  get_effect_pending() {
    return f(this, Bn).call(this), S(
      /** @type {Source<number>} */
      f(this, $e)
    );
  }
  /** @param {unknown} error */
  error(t) {
    if (t === di || !f(this, Se).onerror && !f(this, Se).failed)
      throw t;
    T?.is_fork ? (f(this, oe) && T.skip_effect(f(this, oe)), f(this, se) && T.skip_effect(f(this, se)), f(this, ge) && T.skip_effect(f(this, ge)), T.oncommit(() => {
      b(this, z, Ze).call(this) || b(this, z, Ar).call(this, t);
    })) : b(this, z, Ar).call(this, t);
  }
}
xe = new WeakMap(), Or = new WeakMap(), Se = new WeakMap(), Et = new WeakMap(), te = new WeakMap(), oe = new WeakMap(), se = new WeakMap(), ge = new WeakMap(), Xe = new WeakMap(), xt = new WeakMap(), Gt = new WeakMap(), Ut = new WeakMap(), De = new WeakMap(), $e = new WeakMap(), Bn = new WeakMap(), z = new WeakSet(), oa = function() {
  try {
    C(this, oe, we(() => f(this, Et).call(this, f(this, xe))));
  } catch (t) {
    this.error(t);
  }
}, /**
 * @param {unknown} error The deserialized error from the server's hydration comment
 */
ca = function(t) {
  const n = f(this, Se).failed, { reset: r, invoke_onerror: i } = b(this, z, Sr).call(this, t);
  et(i), n && C(this, ge, we(() => {
    n(
      f(this, xe),
      () => t,
      () => r
    );
  }));
}, /**
 * Creates the `reset` function for a failed boundary, along with a function
 * that invokes `onerror` with it (if provided)
 * @param {unknown} error
 * @returns {{ reset: () => void, invoke_onerror: () => void }}
 */
Sr = function(t) {
  var n = !1, r = !1;
  const i = () => {
    if (!b(this, z, Ze).call(this)) {
      if (n) {
        zl();
        return;
      }
      n = !0, r && Zl(), f(this, ge) !== null && Tt(f(this, ge), () => {
        C(this, ge, null);
      }), b(this, z, Pn).call(this, () => {
        b(this, z, Tr).call(this);
      });
    }
  };
  return { reset: i, invoke_onerror: () => {
    if (!b(this, z, Ze).call(this))
      try {
        r = !0, f(this, Se).onerror?.(t, i), r = !1;
      } catch (s) {
        Ue(s, f(this, te) && f(this, te).parent);
      }
  } };
}, Ze = function() {
  return (f(this, te).f & (B | Dn)) !== 0;
}, va = function() {
  const t = f(this, Se).pending;
  t && (this.is_pending = !0, C(this, se, we(() => t(f(this, xe)))), et(() => {
    if (!b(this, z, Ze).call(this)) {
      var n = C(this, Xe, Wt()), r = Ot();
      it(n, r), C(this, oe, b(this, z, Pn).call(this, () => {
        try {
          return we(() => f(this, Et).call(this, r));
        } catch (i) {
          try {
            this.error(i);
          } catch (l) {
            Ue(l, f(this, te).parent);
          }
          return null;
        }
      })), f(this, oe) !== null && f(this, De).size === 0 && (this.is_pending = !1, _n(f(this, xe), n), C(this, Xe, null), Tt(
        /** @type {Effect} */
        f(this, se),
        () => {
          C(this, se, null);
        }
      ));
    }
  }));
}, Tr = function() {
  try {
    if (this.is_pending = this.has_pending_snippet(), C(this, xt, 0), C(this, oe, we(() => {
      f(this, Et).call(this, f(this, xe));
    })), f(this, De).size === 0)
      this.is_pending = !1;
    else {
      const n = f(this, Se).pending;
      if (n) {
        var t = C(this, Xe, Wt());
        Fr(f(this, oe), t), C(this, se, we(() => n(f(this, xe))));
      }
    }
  } catch (n) {
    this.error(n);
  }
}, /**
 * @template T
 * @param {() => T} fn
 */
Pn = function(t) {
  var n = D, r = R, i = ue;
  Ye(f(this, te)), Ne(f(this, te)), Yt(f(this, te).ctx);
  try {
    return ct.ensure(), t();
  } finally {
    Ye(n), Ne(r), Yt(i);
  }
}, /**
 * @param {unknown} error
 */
Ar = function(t) {
  f(this, oe) && (_e(f(this, oe)), C(this, oe, null)), f(this, se) && (_e(f(this, se)), C(this, se, null)), f(this, ge) && (_e(f(this, ge)), C(this, ge, null));
  let n = f(this, Se).failed;
  const r = (i) => {
    if (b(this, z, Ze).call(this)) return;
    const { reset: l, invoke_onerror: s } = b(this, z, Sr).call(this, i);
    s(), n && !b(this, z, Ze).call(this) && C(this, ge, b(this, z, Pn).call(this, () => {
      try {
        return we(() => {
          var u = (
            /** @type {Effect} */
            D
          );
          u.b = this, u.f |= pt, n(
            f(this, xe),
            () => i,
            () => l
          );
        });
      } catch (u) {
        return Ue(
          u,
          /** @type {Effect} */
          f(this, te).parent
        ), null;
      }
    }));
  };
  et(() => {
    if (!b(this, z, Ze).call(this)) {
      var i;
      try {
        i = this.transform_error(t);
      } catch (l) {
        Ue(l, f(this, te) && f(this, te).parent);
        return;
      }
      i !== null && typeof i == "object" && typeof /** @type {any} */
      i.then == "function" ? i.then(
        r,
        /** @param {unknown} e */
        (l) => Ue(l, f(this, te) && f(this, te).parent)
      ) : r(i);
    }
  });
};
function He(e, t) {
  var n = t == null ? "" : typeof t == "object" ? `${t}` : t;
  n !== /** @type {any} */
  (e[tn] ?? (e[tn] = ji(e))) && (e[tn] = n, As(e, `${n}`));
}
function da(e, t) {
  return ha(e, t);
}
function ha(e, t) {
  return _a(e, t);
}
function _a(e, { target: t, anchor: n, props: r = {}, events: i, context: l, intro: s = !0, transformError: u, renderer: a }) {
  var o = void 0, c = qs(() => {
    var v = n ?? /** @type {Text} */
    it(
      /** @type {Node} */
      t,
      Ot()
    );
    ua(
      /** @type {TemplateNode} */
      v,
      {
        pending: () => {
        }
      },
      (h) => {
        Xt({});
        var y = (
          /** @type {ComponentContext} */
          ue
        );
        l && (y.c = l), i && (r.$$events = i), o = e(h, r) || gi(), $t();
      },
      u
    );
    var _ = a ? null : ta(
      /** @type {EventTarget} */
      t
    );
    return () => {
      if (_?.(), v !== n) {
        var h = zi(
          /** @type {Node} */
          v
        );
        h && Ts(
          h,
          /** @type {ChildNode} */
          v
        );
      }
    };
  });
  return Cr.set(o, c), o;
}
let Cr = /* @__PURE__ */ new WeakMap();
function pa(e, t) {
  const n = Cr.get(e);
  return n ? (Cr.delete(e), n(t)) : Promise.resolve();
}
var Be, Ge, Ie, St, wn, Gn, bn, yn;
class ga {
  /**
   * @param {TemplateNode} anchor
   * @param {boolean} transition
   */
  constructor(t, n = !0) {
    /** @type {TemplateNode} */
    J(this, "anchor");
    /** @type {Map<Batch, Key>} */
    A(this, Be, /* @__PURE__ */ new Map());
    /**
     * Map of keys to effects that are currently rendered in the DOM.
     * These effects are visible and actively part of the document tree.
     * Example:
     * ```
     * {#if condition}
     * 	foo
     * {:else}
     * 	bar
     * {/if}
     * ```
     * Can result in the entries `true->Effect` and `false->Effect`
     * @type {Map<Key, Effect>}
     */
    A(this, Ge, /* @__PURE__ */ new Map());
    /**
     * Similar to #onscreen with respect to the keys, but contains branches that are not yet
     * in the DOM, because their insertion is deferred.
     * @type {Map<Key, Branch>}
     */
    A(this, Ie, /* @__PURE__ */ new Map());
    /**
     * Keys of effects that are currently outroing
     * @type {Set<Key>}
     */
    A(this, St, /* @__PURE__ */ new Set());
    /**
     * Whether to pause (i.e. outro) on change, or destroy immediately.
     * This is necessary for `<svelte:element>`
     */
    A(this, wn, !0);
    /**
     * The renderer that was active when this BranchManager was created.
     * Needed so that #commit can push the correct renderer when doing DOM operations
     * outside of an effect context (e.g. as a batch commit callback).
     * @type {Renderer | null}
     */
    A(this, Gn, null);
    /**
     * @param {Batch} batch
     */
    A(this, bn, (t) => {
      if (f(this, Be).has(t)) {
        var n = (
          /** @type {Key} */
          f(this, Be).get(t)
        ), r = f(this, Ge).get(n);
        if (r)
          qn(r), f(this, St).delete(n);
        else {
          var i = f(this, Ie).get(n);
          i && (qn(i.effect), f(this, Ge).set(n, i.effect), f(this, Ie).delete(n), Hi(
            /** @type {ChildNode} */
            qi(i.fragment)
          ), _n(this.anchor, i.fragment), r = i.effect, r.f &= ~ae);
        }
        f(this, yn).call(this, t);
        for (const [l, s] of f(this, Ge)) {
          if (l === n || f(this, St).has(l)) continue;
          const u = () => {
            if (Array.from(f(this, Be).values()).includes(l)) {
              var o = Wt();
              Fr(s, o), it(o, Ot()), f(this, Ie).set(l, { effect: s, fragment: o });
            } else
              _e(s);
            f(this, St).delete(l), f(this, Ge).delete(l);
          };
          f(this, wn) || !r ? (f(this, St).add(l), Tt(s, u, !1)) : u();
        }
      }
    });
    /**
     * @param {Batch} batch
     */
    A(this, yn, (t) => {
      for (const r of f(this, Be).keys())
        (r === t || !r.linked) && f(this, Be).delete(r);
      const n = Array.from(f(this, Be).values());
      for (const [r, i] of f(this, Ie))
        n.includes(r) || (_e(i.effect), f(this, Ie).delete(r));
    });
    this.anchor = t, C(this, wn, n), C(this, Gn, wi);
  }
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, n) {
    var r = (
      /** @type {Batch} */
      T
    ), i = Fi();
    if (n && !f(this, Ge).has(t) && !f(this, Ie).has(t))
      if (i) {
        var l = Wt(), s = Ot();
        it(l, s);
        var u = we(() => n(s));
        u.f |= ae, r.unskip_new_effect(u), f(this, Ie).set(t, { effect: u, fragment: l });
      } else
        f(this, Ge).set(
          t,
          we(() => n(this.anchor))
        );
    if (f(this, Be).set(r, t), i) {
      for (const [a, o] of f(this, Ge))
        a === t ? r.unskip_effect(o) : r.skip_effect(o);
      for (const [a, o] of f(this, Ie))
        a === t ? r.unskip_effect(o.effect) : r.skip_effect(o.effect);
      r.oncommit(f(this, bn)), r.ondiscard(f(this, yn));
    } else
      f(this, bn).call(this, r);
  }
}
Be = new WeakMap(), Ge = new WeakMap(), Ie = new WeakMap(), St = new WeakMap(), wn = new WeakMap(), Gn = new WeakMap(), bn = new WeakMap(), yn = new WeakMap();
function Nr(e, t, n = !1) {
  var r = new ga(e), i = n ? Nt : 0;
  function l(s, u) {
    r.ensure(s, u);
  }
  Zn(() => {
    var s = !1;
    t((u, a = 0) => {
      s = !0, l(a, u);
    }), s || l(-1, null);
  }, i);
}
function qt(e, t) {
  return t;
}
function ma(e, t, n) {
  for (var r = [], i = t.length, l, s = 0; s < i; s++) {
    let c = t[s];
    Tt(
      c,
      () => {
        if (l) {
          if (l.pending.delete(c), l.done.add(c), l.pending.size === 0) {
            var v = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            Rr(e, Yn(l.done)), v.delete(l), v.size === 0 && (e.outrogroups = null);
          }
        } else
          r.push(c);
      },
      !1
    );
  }
  if (r.length === i) {
    var u = n !== null && e.pending.size === 0;
    if (u) {
      var a = (
        /** @type {Element} */
        n
      ), o = (
        /** @type {Element} */
        zi(a)
      );
      ys(o), it(o, a), e.items.clear();
    }
    Rr(e, t, !u);
  } else {
    l = {
      pending: new Set(t),
      done: new Set(r)
    };
    for (const c of r)
      l.pending.delete(c);
    (e.outrogroups ?? (e.outrogroups = /* @__PURE__ */ new Set())).add(l);
  }
}
function vl(e) {
  var t = /* @__PURE__ */ new Set();
  for (const n of e.pending.values())
    for (const r of n)
      t.add(
        /** @type {EachItem} */
        e.items.get(r).e
      );
  return t;
}
function Rr(e, t, n = !0) {
  for (var r = e.pending.size > 0 ? vl(e) : void 0, i = 0; i < t.length; i++) {
    var l = t[i];
    if (r?.has(l)) {
      l.f |= ae;
      const s = Wt();
      Fr(l, s), l !== e.effect.last && (Oe(e, l.prev, l.next), Oe(e, e.effect.last, l), Oe(e, l, null));
    } else
      _e(t[i], n);
  }
}
function wa(e, t) {
  if (e.outrogroups !== null) {
    for (const n of e.outrogroups)
      if (n.pending.has(t) || n.done.has(t)) return !0;
  }
  return !1;
}
var ii = /* @__PURE__ */ new WeakMap(), li = {};
function si() {
  var e = ii.get(li);
  if (e) return e;
  var t = Ot();
  return ii.set(li, t), t;
}
function tt(e, t, n, r, i, l = null) {
  var s = e, u = /* @__PURE__ */ new Map(), a = (t & vi) !== 0;
  if (a) {
    var o = (
      /** @type {Element} */
      e
    );
    s = /** @type {Text} */
    it(o, Ot());
  }
  var c = null, v = /* @__PURE__ */ ss(() => {
    var q = n();
    return (
      /** @type {V[]} */
      Un(q) ? q : q == null ? [] : Yn(q)
    );
  }), _ = /* @__PURE__ */ new Map(), h = !0;
  function y(q) {
    if ((L.effect.f & B) === 0) {
      L.pending.delete(q);
      var O = S(v);
      L.fallback = c, ba(L, O, s, t, r), c !== null && (O.length === 0 ? (c.f & ae) === 0 ? qn(c) : (c.f ^= ae, an(c, null, s)) : Tt(c, () => {
        c = null;
      })), d();
    }
  }
  function x(q) {
    L.pending.delete(q), (L.effect.f & B) === 0 && d();
  }
  function d() {
    for (var q, O = L.effect.last; O !== null; ) {
      var M = O.prev;
      if ((O.f & ye) !== 0 && O !== c) {
        if ((O.f & ae) === 0) break;
        q ?? (q = vl(L)), !q.has(O) && !wa(L, O) && _e(O);
      }
      O = M;
    }
  }
  var g = Zn(() => {
    for (var q = (
      /** @type {V[]} */
      S(v)
    ), O = q.length, M = /* @__PURE__ */ new Set(), H = (
      /** @type {Batch} */
      T
    ), p = Fi(), E = 0; E < O; E += 1) {
      var k = q[E], j = r(k, E), Y = h ? null : u.get(j);
      Y ? (Y.v && Fn(Y.v, k), Y.i && Fn(Y.i, E), p && H.unskip_effect(Y.e)) : (Y = ya(
        u,
        h ? s : si(),
        k,
        j,
        E,
        i,
        t,
        n
      ), h || (Y.e.f |= ae, p && H.unskip_new_effect(Y.e)), u.set(j, Y)), M.add(j);
    }
    if (O === 0 && l && !c && (h ? c = we(() => l(s)) : (c = we(() => l(si())), c.f |= ae, p && H.unskip_new_effect(c))), p && c !== null && (O === 0 ? H.unskip_effect(c) : H.skip_effect(c)), O > M.size && Vl(), !h)
      if (_.set(H, M), p) {
        for (const [Mt, Pt] of u)
          M.has(Mt) || H.skip_effect(Pt.e);
        H.oncommit(y), H.ondiscard(x);
      } else
        y(H);
    S(v);
  }), L = { effect: g, flags: t, items: u, pending: _, outrogroups: null, fallback: c };
  h = !1;
}
function en(e) {
  for (; e !== null && (e.f & ye) === 0; )
    e = e.next;
  return e;
}
function ba(e, t, n, r, i) {
  var l = (r & Pl) !== 0, s = t.length, u = e.items, a = en(e.effect.first), o, c = null, v, _ = [], h = [], y, x, d, g;
  if (l)
    for (g = 0; g < s; g += 1)
      y = t[g], x = i(y, g), d = /** @type {EachItem} */
      u.get(x).e, (d.f & ae) === 0 && (d.nodes?.a?.measure(), (v ?? (v = /* @__PURE__ */ new Set())).add(d));
  for (g = 0; g < s; g += 1) {
    if (y = t[g], x = i(y, g), d = /** @type {EachItem} */
    u.get(x).e, e.outrogroups !== null)
      for (const j of e.outrogroups)
        j.pending.delete(d), j.done.delete(d);
    if ((d.f & ie) !== 0 && (qn(d), l && (d.nodes?.a?.unfix(), (v ?? (v = /* @__PURE__ */ new Set())).delete(d))), (d.f & ae) !== 0)
      if (d.f ^= ae, d === a)
        an(d, null, n);
      else {
        var L = c ? c.next : a;
        d === e.effect.last && (e.effect.last = d.prev), d.prev && (d.prev.next = d.next), d.next && (d.next.prev = d.prev), Oe(e, c, d), Oe(e, d, L), an(d, L, n), c = d, _ = [], h = [], a = en(c.next);
        continue;
      }
    if (d !== a) {
      if (o !== void 0 && o.has(d)) {
        if (_.length < h.length) {
          var q = h[0], O;
          c = q.prev;
          var M = _[0], H = _[_.length - 1];
          for (O = 0; O < _.length; O += 1)
            an(_[O], q, n);
          for (O = 0; O < h.length; O += 1)
            o.delete(h[O]);
          Oe(e, M.prev, H.next), Oe(e, c, M), Oe(e, H, q), a = q, c = H, g -= 1, _ = [], h = [];
        } else
          o.delete(d), an(d, a, n), Oe(e, d.prev, d.next), Oe(e, d, c === null ? e.effect.first : c.next), Oe(e, c, d), c = d;
        continue;
      }
      for (_ = [], h = []; a !== null && a !== d; )
        (o ?? (o = /* @__PURE__ */ new Set())).add(a), h.push(a), a = en(a.next);
      if (a === null)
        continue;
    }
    (d.f & ae) === 0 && _.push(d), c = d, a = en(d.next);
  }
  if (e.outrogroups !== null) {
    for (const j of e.outrogroups)
      j.pending.size === 0 && (Rr(e, Yn(j.done)), e.outrogroups?.delete(j));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (a !== null || o !== void 0) {
    var p = [];
    if (o !== void 0)
      for (d of o)
        (d.f & ie) === 0 && p.push(d);
    for (; a !== null; )
      (a.f & ie) === 0 && a !== e.fallback && p.push(a), a = en(a.next);
    var E = p.length;
    if (E > 0) {
      var k = (r & vi) !== 0 && s === 0 ? n : null;
      if (l) {
        for (g = 0; g < E; g += 1)
          p[g].nodes?.a?.measure();
        for (g = 0; g < E; g += 1)
          p[g].nodes?.a?.fix();
      }
      ma(e, p, k);
    }
  }
  l && et(() => {
    if (v !== void 0)
      for (d of v)
        d.nodes?.a?.apply();
  });
}
function ya(e, t, n, r, i, l, s, u) {
  var a = (s & Ol) !== 0 ? (s & Dl) === 0 ? /* @__PURE__ */ gs(n, !1, !1) : Rt(n) : null, o = (s & Ml) !== 0 ? Rt(i) : null;
  return {
    v: a,
    i: o,
    e: we(() => (l(t, a ?? n, o ?? i, u), () => {
      e.delete(r);
    }))
  };
}
function an(e, t, n) {
  if (e.nodes)
    for (var r = e.nodes.start, i = e.nodes.end, l = t && (t.f & ae) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : n; r !== null; ) {
      var s = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ En(r)
      );
      if (_n(l, r), r === i)
        return;
      r = s;
    }
}
function Oe(e, t, n) {
  t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
function ka(e, t) {
  t ? Ns(e, "selected") || xs(e, "selected", "") : Cs(e, "selected");
}
function Ea(e, t) {
  var n = e.__defaultValue, r = e.multiple, i = r ? n ?? [] : null;
  if (!(r && !Un(i))) {
    e.selectedIndex;
    for (var l of e.options) {
      var s = jt(l);
      ka(
        l,
        r ? (
          /** @type {any[]} */
          i.includes(s)
        ) : Pi(s, n)
      );
    }
  }
}
function dl(e, t, n = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!Un(t))
      return ql();
    for (var r of e.options)
      r.selected = t.includes(jt(r));
    return;
  }
  for (r of e.options) {
    var i = jt(r);
    if (Pi(i, t)) {
      r.selected = !0;
      return;
    }
  }
  (!n || t !== void 0) && (e.selectedIndex = -1);
}
function zt(e) {
  var t = new MutationObserver((n) => {
    n.every(xa) || ("__defaultValue" in e && Ea(e), "__value" in e && dl(e, e.__value));
  });
  t.observe(e, {
    // Listen to option element changes
    childList: !0,
    subtree: !0,
    // because of <optgroup>
    // Listen to option element value attribute changes
    // (doesn't get notified of select value changes,
    // because that property is not reflected as an attribute)
    attributes: !0,
    attributeFilter: ["value"]
  }), Bi(() => {
    t.disconnect();
  });
}
function Ht(e, t, n = t) {
  var r = /* @__PURE__ */ new WeakSet(), i = !0;
  qr(e, "change", (l) => {
    var s = l ? "[selected]" : ":checked", u;
    if (e.multiple)
      u = [].map.call(e.querySelectorAll(s), jt);
    else {
      var a = e.querySelector(s) ?? // will fall back to first non-disabled option if no option is selected
      e.querySelector("option:not([disabled])");
      u = a && jt(a);
    }
    n(u), e.__value = u, T !== null && r.add(T);
  }), zs(() => {
    var l = t();
    if (!(e === document.activeElement && r.has(
      /** @type {Batch} */
      G
    ))) {
      if (dl(e, l, i), i && l === void 0) {
        var s = e.querySelector(":checked");
        s !== null && (l = jt(s), n(l));
      }
      e.__value = l, i = !1;
    }
  });
}
function jt(e) {
  return "__value" in e ? e.__value : e.value;
}
function xa(e) {
  if (
    /** @type {Element} */
    e.target.closest("selectedcontent") !== null
  )
    return !0;
  if (e.type === "childList") {
    var t = [...e.addedNodes, ...e.removedNodes];
    return t.length > 0 && t.every((n) => n.nodeName === "SELECTEDCONTENT");
  }
  return !1;
}
function ve(e, t, n = t) {
  var r = /* @__PURE__ */ new WeakSet();
  qr(e, "input", async (i) => {
    var l = i ? e.defaultValue : e.value;
    if (l = ur(e) ? fr(l) : l, n(l), T !== null && r.add(T), await Qs(), l !== (l = t())) {
      var s = e.selectionStart, u = e.selectionEnd, a = e.value.length;
      if (e.value = l ?? "", u !== null) {
        var o = e.value.length;
        s === u && u === a && o > a ? (e.selectionStart = o, e.selectionEnd = o) : (e.selectionStart = s, e.selectionEnd = Math.min(u, o));
      }
    }
  }), // If we are hydrating and the value has since changed,
  // then use the updated value from the input instead.
  // If defaultValue is set, then value == defaultValue
  // TODO Svelte 6: remove input.value check and set to empty string?
  xn(t) == null && e.value && (n(ur(e) ? fr(e.value) : e.value), T !== null && r.add(T)), Ir(() => {
    var i = t();
    e === document.activeElement && r.has(
      /** @type {Batch} */
      G
    ) || ur(e) && i === fr(e.value) || e.type === "date" && !i && !e.value || i !== e.value && (e.value = i ?? "");
  });
}
function Sa(e, t, n = t) {
  qr(e, "change", (r) => {
    var i = r ? e.defaultChecked : e.checked;
    n(i);
  }), // If we are hydrating and the value has since changed,
  // then use the update value from the input instead.
  // If defaultChecked is set, then checked == defaultChecked
  xn(t) == null && n(e.checked), Ir(() => {
    var r = t();
    e.checked = !!r;
  });
}
function ur(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function fr(e) {
  return e === "" ? null : +e;
}
function hl(e, t, n, r) {
  var i = (
    /** @type {V} */
    r
  ), l = !0, s = () => (l && (l = !1, i = /** @type {V} */
  r), i);
  e[t];
  var u;
  u = () => {
    var v = (
      /** @type {V} */
      e[t]
    );
    return v === void 0 ? s() : (l = !0, v);
  };
  var a = !1, o = /* @__PURE__ */ Jn(() => (a = !1, u())), c = (
    /** @type {Effect} */
    D
  );
  return (
    /** @type {() => V} */
    (function(v, _) {
      if (arguments.length > 0) {
        const h = _ ? S(o) : v;
        return fe(o, h), a = !0, i !== void 0 && (i = h), v;
      }
      return Je && a || (c.f & B) !== 0 ? o.v : S(o);
    })
  );
}
function Ta(e) {
  ue === null && jl(), Fs(() => {
    const t = xn(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
bs();
const Aa = "5";
var ui;
typeof window < "u" && ((ui = globalThis.__svelte ?? (globalThis.__svelte = {})).v ?? (ui.v = /* @__PURE__ */ new Set())).add(Aa);
var ai = /* @__PURE__ */ pe("<option> </option>"), Ca = /* @__PURE__ */ pe('<details class="te-sec" open=""><summary>Page</summary> <div class="te-grid"><label class="te-field"><span>Title</span> <input type="text" placeholder="Tessera"/></label> <label class="te-field"><span>Tagline</span> <input type="text" placeholder="Self-hosted services, one tile each"/></label> <label class="te-field"><span>Theme</span> <select></select></label> <label class="te-field"><span>Density</span> <select></select></label> <label class="te-field"><span>Accent</span> <input type="color"/></label> <label class="te-field"><span>Columns (0 = auto)</span> <input type="number" min="0" max="12"/></label> <label class="te-field"><span>Status refresh (s, 0 = off)</span> <input type="number" min="0" max="3600"/></label> <label class="te-field te-field--check"><span>Reachability dots</span> <input type="checkbox"/></label></div></details>');
function Na(e, t) {
  Xt(t, !0);
  let n = hl(t, "cfg");
  var r = Ca(), i = w(N(r), 2), l = N(i), s = w(N(l), 2), u = w(l, 2), a = w(N(u), 2), o = w(u, 2), c = w(N(o), 2);
  tt(c, 21, () => t.meta?.theme_modes ?? ["auto", "dark", "light"], qt, (M, H) => {
    var p = ai(), E = qe(p, !0), k = {};
    Te(() => {
      He(E, S(H)), k !== (k = S(H)) && (p.value = (p.__value = k) ?? "");
    }), ee(M, p);
  }), zt(c);
  var v = w(o, 2), _ = w(N(v), 2);
  tt(_, 21, () => t.meta?.densities ?? ["comfortable", "compact"], qt, (M, H) => {
    var p = ai(), E = qe(p, !0), k = {};
    Te(() => {
      He(E, S(H)), k !== (k = S(H)) && (p.value = (p.__value = k) ?? "");
    }), ee(M, p);
  }), zt(_);
  var h = w(v, 2), y = w(N(h), 2), x = w(h, 2), d = w(N(x), 2), g = w(x, 2), L = w(N(g), 2), q = w(g, 2), O = w(N(q), 2);
  ve(s, () => n().title, (M) => n().title = M), ve(a, () => n().tagline, (M) => n().tagline = M), Ht(c, () => n().theme.mode, (M) => n().theme.mode = M), Ht(_, () => n().theme.density, (M) => n().theme.density = M), ve(y, () => n().theme.accent, (M) => n().theme.accent = M), ve(d, () => n().layout.columns, (M) => n().layout.columns = M), ve(L, () => n().refresh_seconds, (M) => n().refresh_seconds = M), Sa(O, () => n().show_status, (M) => n().show_status = M), ee(e, r), $t();
}
var Ra = /* @__PURE__ */ pe('<div class="te-row"><input type="text" placeholder="id" aria-label="Group id"/> <input type="text" placeholder="Name" aria-label="Group name"/> <input type="text" placeholder="Description (optional)" aria-label="Group description"/> <button class="btn btn--ghost" type="button">Remove</button></div>'), Oa = /* @__PURE__ */ pe('<details class="te-sec"><summary>Groups <span class="te-count"> </span></summary> <!> <button class="btn btn--ghost te-add" type="button">Add group</button></details>');
function Ma(e, t) {
  Xt(t, !0);
  function n() {
    t.cfg.groups.push({ id: "", name: "New group", description: "" });
  }
  function r(c) {
    const [v] = t.cfg.groups.splice(c, 1);
    if (v)
      for (const _ of t.cfg.services)
        _.group === v.id && (_.group = "");
  }
  var i = Oa(), l = N(i), s = w(N(l)), u = qe(s, !0), a = w(l, 2);
  tt(a, 18, () => t.cfg.groups, (c) => c, (c, v, _) => {
    var h = Ra(), y = N(h), x = w(y, 2), d = w(x, 2), g = w(d, 2);
    ve(y, () => v.id, (L) => v.id = L), ve(x, () => v.name, (L) => v.name = L), ve(d, () => v.description, (L) => v.description = L), Le("click", g, () => r(S(_))), ee(c, h);
  });
  var o = w(a, 2);
  Te(() => He(u, t.cfg.groups.length)), Le("click", o, n), ee(e, i), $t();
}
Xn(["click"]);
var or = /* @__PURE__ */ pe("<option> </option>"), Pa = /* @__PURE__ */ pe('<div class="te-row te-row--ep"><select aria-label="Endpoint kind"></select> <input type="text" placeholder="Label" aria-label="Endpoint label"/> <input class="te-grow" type="text" placeholder="http://192.168.1.10:8080 or https://name.example.com" aria-label="Endpoint URL"/> <input type="text" placeholder="health path (optional)" aria-label="Probe URL"/> <button class="btn btn--ghost" type="button">Remove</button></div>'), Da = /* @__PURE__ */ pe('<button class="btn btn--ghost" type="button"> </button>'), Ia = /* @__PURE__ */ pe(`<div class="te-card"><div class="te-card__head"><input class="te-card__name" type="text" placeholder="Service name"/> <button class="btn btn--ghost" type="button">Remove</button></div> <div class="te-grid"><label class="te-field"><span>Icon</span> <select></select></label> <label class="te-field"><span>Group</span> <select><option>(none)</option><!></select></label> <label class="te-field te-field--wide"><span>Description</span> <input type="text" placeholder="What it is, in one line"/></label></div> <div class="te-eps"><span class="te-eps__label">Endpoints</span> <!> <div class="te-chips"></div></div> <details class="te-sec te-sec--inner"><summary>Health check</summary> <div class="te-grid"><label class="te-field"><span>Method</span> <select><option>HEAD, then GET</option><option>HEAD</option><option>GET</option></select></label> <label class="te-field"><span>Timeout (ms, 0 = 1500)</span> <input type="number" min="0" max="30000"/></label></div> <p class="te-hint">Without a status list, anything below 500 counts as alive: a login wall is still a running
			service. Leave all of this empty to use the defaults.</p></details></div>`);
function La(e, t) {
  Xt(t, !0);
  let n = hl(t, "svc");
  const r = [
    { kind: "lan", label: "LAN" },
    { kind: "mesh", label: "Mesh" },
    { kind: "public", label: "Public" }
  ];
  function i(I) {
    n().endpoints.push({
      kind: I,
      label: I === "public" ? "Public" : I.toUpperCase(),
      url: ""
    });
  }
  function l(I) {
    return n().endpoints.some((V) => V.kind === I);
  }
  var s = Ia(), u = N(s), a = N(u), o = w(a, 2), c = w(u, 2), v = N(c), _ = w(N(v), 2);
  tt(_, 21, () => t.meta?.icons ?? [], qt, (I, V) => {
    var ne = or(), Re = qe(ne, !0), Z = {};
    Te(() => {
      He(Re, S(V)), Z !== (Z = S(V)) && (ne.value = (ne.__value = Z) ?? "");
    }), ee(I, ne);
  }), zt(_);
  var h = w(v, 2), y = w(N(h), 2), x = N(y);
  x.value = x.__value = "";
  var d = w(x);
  tt(d, 17, () => t.cfg.groups, qt, (I, V) => {
    var ne = or(), Re = qe(ne, !0), Z = {};
    Te(() => {
      He(Re, S(V).name || S(V).id), Z !== (Z = S(V).id) && (ne.value = (ne.__value = Z) ?? "");
    }), ee(I, ne);
  }), zt(y);
  var g = w(h, 2), L = w(N(g), 2), q = w(c, 2), O = w(N(q), 2);
  tt(O, 18, () => n().endpoints, (I) => I, (I, V, ne) => {
    var Re = Pa(), Z = N(Re);
    tt(Z, 21, () => r, qt, (Ke, Ur) => {
      var Sn = or(), pl = qe(Sn, !0), er = {};
      Te(() => {
        He(pl, S(Ur).label), er !== (er = S(Ur).kind) && (Sn.value = (Sn.__value = er) ?? "");
      }), ee(Ke, Sn);
    }), zt(Z);
    var Dt = w(Z, 2), ke = w(Dt, 2), We = w(ke, 2), It = w(We, 2);
    Te(() => It.disabled = n().endpoints.length === 1), Ht(Z, () => V.kind, (Ke) => V.kind = Ke), ve(Dt, () => V.label, (Ke) => V.label = Ke), ve(ke, () => V.url, (Ke) => V.url = Ke), ve(We, () => V.probe, (Ke) => V.probe = Ke), Le("click", It, () => n().endpoints.splice(S(ne), 1)), ee(I, Re);
  });
  var M = w(O, 2);
  tt(M, 21, () => r, qt, (I, V) => {
    var ne = la(), Re = yr(ne);
    {
      var Z = (ke) => {
        var We = Da(), It = qe(We);
        Te(() => He(It, `+ ${S(V).label ?? ""}`)), Le("click", We, () => i(S(V).kind)), ee(ke, We);
      }, Dt = /* @__PURE__ */ ls(() => !l(S(V).kind));
      Nr(Re, (ke) => {
        S(Dt) && ke(Z);
      });
    }
    ee(I, ne);
  });
  var H = w(q, 2), p = w(N(H), 2), E = N(p), k = w(N(E), 2), j = N(k);
  j.value = j.__value = "";
  var Y = w(j);
  Y.value = Y.__value = "HEAD";
  var Mt = w(Y);
  Mt.value = Mt.__value = "GET", zt(k);
  var Pt = w(E, 2), $n = w(N(Pt), 2);
  ve(a, () => n().name, (I) => n().name = I), Le("click", o, function(...I) {
    t.onremove?.apply(this, I);
  }), Ht(_, () => n().icon, (I) => n().icon = I), Ht(y, () => n().group, (I) => n().group = I), ve(L, () => n().description, (I) => n().description = I), Ht(k, () => n().health.method, (I) => n().health.method = I), ve($n, () => n().health.timeout_ms, (I) => n().health.timeout_ms = I), ee(e, s), $t();
}
Xn(["click"]);
var Fa = /* @__PURE__ */ pe('<details class="te-sec" open=""><summary>Services <span class="te-count"> </span></summary> <!> <button class="btn btn--ghost te-add" type="button">Add service</button></details>');
function qa(e, t) {
  Xt(t, !0);
  var n = Fa(), r = N(n), i = w(N(r)), l = qe(i, !0), s = w(r, 2);
  tt(s, 18, () => t.cfg.services, (a) => a, (a, o, c) => {
    La(a, {
      get svc() {
        return o;
      },
      get meta() {
        return t.meta;
      },
      get cfg() {
        return t.cfg;
      },
      onremove: () => t.cfg.services.splice(S(c), 1)
    });
  });
  var u = w(s, 2);
  Te(() => He(l, t.cfg.services.length)), Le("click", u, function(...a) {
    t.onadd?.apply(this, a);
  }), ee(e, n), $t();
}
Xn(["click"]);
var za = /* @__PURE__ */ pe('<p class="te-error"> </p>'), Ha = /* @__PURE__ */ pe('<p class="te-sub">Loading…</p>'), ja = /* @__PURE__ */ pe('<p class="te-error" role="alert"> </p>'), Va = /* @__PURE__ */ pe('<div class="te-body"><!> <!> <!></div> <!> <footer class="te-foot"><label class="btn btn--ghost te-file">Import JSON <input type="file" accept="application/json,.json" hidden=""/></label> <a class="btn btn--ghost" href="/config.json" download="tessera.json">Export</a> <a class="btn btn--ghost" href="/api/config" target="_blank" rel="noreferrer">View JSON</a> <span class="te-grow"></span> <button class="btn" type="button">Cancel</button> <button class="btn btn--primary" type="button"> </button></footer>', 1), Ba = /* @__PURE__ */ pe(
  `<div class="te-backdrop" role="presentation"></div> <div class="te-panel" role="dialog" aria-modal="true" aria-label="Edit dashboard"><header class="te-head"><div><h2>Edit dashboard</h2> <p class="te-sub">Saved to the server as JSON. The file can also be edited outside the browser and is picked
				up on the next save.</p></div> <button class="btn btn--ghost" type="button" aria-label="Close">Close</button></header> <!></div>`,
  1
);
function Ga(e, t) {
  Xt(t, !0);
  let n = /* @__PURE__ */ me(null), r = /* @__PURE__ */ me(null), i = /* @__PURE__ */ me(""), l = /* @__PURE__ */ me(""), s = /* @__PURE__ */ me(!1);
  Ta(u);
  async function u() {
    try {
      const [p, E] = await Promise.all([
        fetch("/api/config", { cache: "no-store" }).then((k) => {
          if (!k.ok) throw new Error(`config: HTTP ${k.status}`);
          return k.json();
        }),
        fetch("/api/meta", { cache: "no-store" }).then((k) => k.json())
      ]);
      fe(n, a(p), !0), fe(r, E, !0);
    } catch (p) {
      fe(i, p.message, !0);
    }
  }
  function a(p) {
    for (const E of p.services ?? []) {
      E.tags ?? (E.tags = []), E.endpoints ?? (E.endpoints = []), E.health ?? (E.health = { method: "", timeout_ms: 0, expect_status: [] });
      for (const k of E.endpoints) k.probe ?? (k.probe = "");
    }
    return p.groups ?? (p.groups = []), p;
  }
  function o(p) {
    const E = JSON.parse(JSON.stringify(p));
    for (const k of E.services) {
      (!k.health || !k.health.method && !k.health.timeout_ms && !k.health.expect_status?.length) && delete k.health;
      for (const j of k.endpoints)
        j.probe || delete j.probe, j.label || delete j.label;
      k.group || delete k.group, k.description || delete k.description, k.tags?.length || delete k.tags;
    }
    for (const k of E.groups) k.description || delete k.description;
    return E.tagline || delete E.tagline, E.theme.accent || delete E.theme.accent, E;
  }
  async function c() {
    fe(s, !0), fe(l, "");
    try {
      const p = await fetch("/api/config", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(o(S(n)))
      });
      if (!p.ok) {
        fe(l, await v(p), !0);
        return;
      }
      location.reload();
    } catch (p) {
      fe(l, p.message, !0);
    } finally {
      fe(s, !1);
    }
  }
  async function v(p) {
    const E = await p.text();
    try {
      return JSON.parse(E).error || `HTTP ${p.status}`;
    } catch {
      return E || `HTTP ${p.status}`;
    }
  }
  async function _(p) {
    const E = p.currentTarget.files?.[0];
    if (p.currentTarget.value = "", !!E) {
      fe(l, "");
      try {
        const k = await E.text(), Y = await (await fetch("/api/config/validate", { method: "POST", body: k })).json();
        if (!Y.ok) {
          fe(l, Y.error || "invalid config", !0);
          return;
        }
        fe(n, a(JSON.parse(k)), !0);
      } catch (k) {
        fe(l, k.message, !0);
      }
    }
  }
  function h() {
    const p = S(n).services.length + 1;
    S(n).services.push({
      id: "",
      name: `Service ${p}`,
      group: S(n).groups[0]?.id ?? "",
      description: "",
      icon: "server",
      tags: [],
      endpoints: [
        { kind: "lan", label: "LAN", url: "" },
        { kind: "public", label: "Public", url: "" }
      ]
    });
  }
  var y = Ba(), x = yr(y), d = w(x, 2), g = N(d), L = w(N(g), 2), q = w(g, 2);
  {
    var O = (p) => {
      var E = za(), k = qe(E);
      Te(() => He(k, `Could not load the config: ${S(i) ?? ""}`)), ee(p, E);
    }, M = (p) => {
      var E = Ha();
      ee(p, E);
    }, H = (p) => {
      var E = Va(), k = yr(E), j = N(k);
      Na(j, {
        get cfg() {
          return S(n);
        },
        get meta() {
          return S(r);
        }
      });
      var Y = w(j, 2);
      Ma(Y, {
        get cfg() {
          return S(n);
        }
      });
      var Mt = w(Y, 2);
      qa(Mt, {
        get cfg() {
          return S(n);
        },
        get meta() {
          return S(r);
        },
        onadd: h
      });
      var Pt = w(k, 2);
      {
        var $n = (ke) => {
          var We = ja(), It = qe(We, !0);
          Te(() => He(It, S(l))), ee(ke, We);
        };
        Nr(Pt, (ke) => {
          S(l) && ke($n);
        });
      }
      var I = w(Pt, 2), V = N(I), ne = w(N(V)), Re = w(V, 8), Z = w(Re, 2), Dt = qe(Z, !0);
      Te(() => {
        Z.disabled = S(s), He(Dt, S(s) ? "Saving…" : "Save");
      }), Le("change", ne, _), Le("click", Re, function(...ke) {
        t.onclose?.apply(this, ke);
      }), Le("click", Z, c), ee(p, E);
    };
    Nr(q, (p) => {
      S(i) ? p(O) : S(n) ? p(H, -1) : p(M, 1);
    });
  }
  Le("click", x, function(...p) {
    t.onclose?.apply(this, p);
  }), Le("click", L, function(...p) {
    t.onclose?.apply(this, p);
  }), ee(e, y), $t();
}
Xn(["click", "change"]);
let Vt = null, yt = null;
function Ja() {
  Vt || (yt = document.getElementById("tessera-editor"), yt && (yt.hidden = !1, Vt = da(Ga, {
    target: yt,
    props: { onclose: _l }
  })));
}
function _l() {
  Vt && (pa(Vt), Vt = null, yt && (yt.hidden = !0, yt.replaceChildren()));
}
window.addEventListener("keydown", (e) => {
  e.key === "Escape" && Vt && _l();
});
export {
  _l as closeEditor,
  Ja as openEditor
};
