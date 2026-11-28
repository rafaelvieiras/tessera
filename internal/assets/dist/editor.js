var bl = Object.defineProperty;
var Kr = (e) => {
  throw TypeError(e);
};
var yl = (e, t, n) => t in e ? bl(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var W = (e, t, n) => yl(e, typeof t != "symbol" ? t + "" : t, n), ir = (e, t, n) => t.has(e) || Kr("Cannot " + n);
var f = (e, t, n) => (ir(e, t, "read from private field"), n ? n.call(e) : t.get(e)), A = (e, t, n) => t.has(e) ? Kr("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), M = (e, t, n, r) => (ir(e, t, "write to private field"), r ? r.call(e, n) : t.set(e, n), n), b = (e, t, n) => (ir(e, t, "access private method"), n);
var Wn = Array.isArray, kl = Array.prototype.indexOf, Kt = Array.prototype.includes, Kn = Array.from, vi = Object.defineProperty, an = Object.getOwnPropertyDescriptor, El = Object.prototype, xl = Array.prototype, Sl = Object.getPrototypeOf, Zr = Object.isExtensible;
const Tl = () => {
};
function Al(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function di() {
  var e, t, n = new Promise((r, i) => {
    e = r, t = i;
  });
  return { promise: n, resolve: e, reject: t };
}
const L = 2, Ct = 4, Dr = 8, Nl = 1 << 24, He = 16, ke = 32, et = 64, mt = 128, Ir = 256, Ae = 512, $ = 1024, ee = 2048, X = 4096, ie = 8192, G = 16384, ot = 32768, Fn = 1 << 25, Ot = 65536, Dt = 1 << 17, Ml = 1 << 18, Zt = 1 << 19, Cl = 1 << 20, ae = 1 << 25, cn = 1 << 21, tt = 1 << 22, he = 1 << 23, vn = 1 << 27, Ne = 1 << 26, un = /* @__PURE__ */ Symbol("$state"), hi = /* @__PURE__ */ Symbol("component"), Rn = /* @__PURE__ */ Symbol("attributes"), Ol = /* @__PURE__ */ Symbol("class"), Rl = /* @__PURE__ */ Symbol("style"), en = /* @__PURE__ */ Symbol("text"), Pn = /* @__PURE__ */ Symbol("form reset");
const hr = new class extends Error {
  constructor() {
    super(...arguments);
    W(this, "name", "StaleReactionError");
    W(this, "message", "The reaction that called `getAbortSignal()` was re-run or destroyed");
  }
}(), Pl = 1, Ll = 2, _i = 4, Dl = 8, Il = 16, Fl = 1, ql = 2, pi = {}, K = /* @__PURE__ */ Symbol("uninitialized"), zl = "http://www.w3.org/1999/xhtml";
function Hl() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function jl() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Vl() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function gi(e) {
  return e === this.v;
}
function Gl(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function mi(e) {
  return !Gl(e, this.v);
}
function Ul(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function Bl(e, t, n) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function Yl(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function Jl() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function Wl(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function Kl() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function Zl() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function Ql() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function Xl() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function $l() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
let es = !1, wt = [];
function wi() {
  var e = wt;
  wt = [], Al(e);
}
function Xe(e) {
  if (wt.length === 0 && !fn) {
    var t = wt;
    queueMicrotask(() => {
      t === wt && wi();
    });
  }
  wt.push(e);
}
function ts() {
  for (; wt.length > 0; )
    wi();
}
const ns = -7169;
function re(e, t) {
  e.f = e.f & ns | t;
}
function yn(e) {
  (e.f & Ae) !== 0 || e.edges === null ? re(e, $) : re(e, X);
}
let ue = null;
function Bt(e) {
  ue = e;
}
function Qt(e, t = !1, n) {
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
function Xt(e) {
  var t = (
    /** @type {ComponentContext} */
    ue
  ), n = t.e;
  if (n !== null) {
    t.e = null;
    for (var r of n)
      Ji(r);
  }
  return t.i = !0, ue = t.p, bi(e);
}
function bi(e = {}) {
  return vi(e, hi, { value: !0 }), e;
}
function yi() {
  return !0;
}
let ki = null;
function rs(e, t, n, r) {
  var i = (
    /** @type {Effect} */
    D
  ), l = t.map(Zn), s = e.filter((v) => !v.settled);
  if (s.length > 0) {
    var u = is(), a = xi(), o = s.length === 1 ? s[0].promise : Promise.all(s.map((v) => v.promise));
    o.then(() => {
      if ((i.f & G) === 0) {
        u(s[0].run.get_batch());
        try {
          c();
        } catch (v) {
          Ue(v, i);
        }
        Ei();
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
      var v = n.map((h) => /* @__PURE__ */ ss(h)), _ = null;
      $n(() => {
        for (var h of v)
          if (as(h)) {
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
      }, Ot);
    }
  }
}
function is() {
  var e = (
    /** @type {Effect} */
    D
  ), t = C, n = ue, r = (
    /** @type {Batch} */
    T
  );
  return function(l = r) {
    Be(e), Me(t), Bt(n), l !== null && (e.f & G) === 0 && Yt(l).activate();
  };
}
function Ei(e = !0) {
  Be(null), Me(null), Bt(null), e && T?.deactivate();
}
let ls = null;
function xi() {
  for (var e = (
    /** @type {Effect} */
    D
  ), t = e.b, n = Yt(
    /** @type {Batch} */
    T
  ), r = t; r && !r.is_pending; )
    r = r.parent;
  return n.increment(e), r?.increment(e, n), t?.update_effect_pending(1), () => {
    Yt(n).decrement(e), r?.decrement(e, n), t?.update_effect_pending(-1);
  };
}
function Yt(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function Zn(e) {
  var t = L | ee;
  return D !== null && (D.f |= Zt), {
    ctx: ue,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: gi,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      K
    ),
    wv: 0,
    parent: D,
    ac: null
  };
}
const It = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function ss(e, t, n, r) {
  var i = Rt(
    /** @type {V} */
    K
  );
  i.f |= tt;
  var l = /* @__PURE__ */ new Set(), s = ls;
  return Bs(() => {
    var u = (
      /** @type {Effect} */
      D
    ), a = di();
    try {
      var o = e();
      if (o === K) return;
      var c = Promise.resolve(o), v = de?.signal;
      c.then(
        (x) => {
          v?.aborted || a.resolve(x);
        },
        (x) => {
          v?.aborted || x === hr && s === null || a.reject(x === hr ? It : x);
        }
      ).finally(Ei);
    } catch (x) {
      a.reject(x);
    }
    var _ = (
      /** @type {Batch} */
      T
    ), h = xi();
    _.async_deriveds.get(u)?.reject(It), l.add(a), _.async_deriveds.set(u, a);
    const y = (x, d = void 0) => {
      if (h(), l.delete(a), !(d && d === It)) {
        var g = i.equals(x) && !d && (i.f & he) === 0;
        Yt(_).capture(i, d ?? x, g, !!d), r?.(d), r = void 0;
      }
    };
    a.promise.then(y, (x) => y(null, x || "unknown"));
  }), Yi(() => {
    for (const u of l)
      u.reject(It);
  }), i;
}
function as(e) {
  return (F?.get(e) ?? e).v === K;
}
// @__NO_SIDE_EFFECTS__
function us(e) {
  const t = /* @__PURE__ */ Zn(e);
  return el(t), t;
}
// @__NO_SIDE_EFFECTS__
function fs(e) {
  const t = /* @__PURE__ */ Zn(e);
  return t.equals = mi, t;
}
function os(e) {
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
function Qn(e) {
  var t = D, n = e.parent;
  if (!Ye && n !== null && e.v !== K && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (n.f & (G | ie)) !== 0)
    return Hl(), yn(e), e.v;
  Be(n);
  try {
    return os(e), ll(e);
  } finally {
    Be(t);
  }
}
function Xn(e) {
  var t = (
    /** @type {Derived} */
    e
  );
  if (er(t)) {
    var n = U?.records, r = n?.get(t);
    r !== void 0 && Vn(r.deps, r.dv) ? (n.delete(t), ul(t, r)) : Qn(t);
  }
}
function Fr(e) {
  var t = (
    /** @type {Map<Derived, Derived | DerivedRecord | BatchValue>} */
    De
  ), n = t.get(e);
  if (n !== void 0) return n;
  var r = (
    /** @type {Batch} */
    U
  ), i = (
    /** @type {Map<Value, BatchValue>} */
    F.get(e)
  ), l = i ?? e, s = i === void 0 ? (e.f & Ne) !== 0 : i.assigned, u = (
    /** @type {DerivedRecord | undefined} */
    r.get_record(e)
  );
  return s && !Ur((u ?? e).deps, l.wv) ? n = l : u !== void 0 && Vn(u.deps, u.dv) ? n = u : i === void 0 && !s && e.dv !== null && Vn(e.deps, e.dv) ? n = e : (Qn(e), n = /** @type {DerivedRecord | undefined} */
  r.records?.get(e) ?? e), (e.f & Ae) !== 0 && t.set(e, n), n;
}
function cs(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || (t.f & vn) !== 0) && (t.teardown?.(), Yr(t), t.fn !== null && (t.teardown = Tl), Jr(t), zr(t));
}
function Si(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && Wt(t);
}
let ce = null, _t = null, T = null, Nn = null, Z = null;
function _r(e) {
  Z = e;
}
function qn(e) {
  var t = Z = {
    reverted_values: new Map(Z?.reverted_values),
    derived_cache: /* @__PURE__ */ new Map(),
    parent: Z
  };
  for (const [n, r] of e ?? []) t.reverted_values.set(n, r);
  return t;
}
function Ti(e) {
  for (var t = Z; t !== null; t = t.parent)
    t.reverted_values.delete(e), t.derived_cache.clear();
}
let F = null, De = null, U = null, pr = null;
var Mn = /* @__PURE__ */ new Set();
let fn = !1, on = null, Ln = null;
var Qr = 0, pt = null, lr = 0;
let vs = 1, sr = null;
var pn, gn, le, Vt, Oe, Re, at, ut, xt, w, gr, tn, Ai, mr, Ni, Mi, Ci, Oi, Ri, wr, nn, gt, Pi, br, yr, kr, Li, rn;
const Bn = class Bn {
  constructor() {
    A(this, w);
    W(this, "id", vs++);
    /** True as soon as `#process` was called */
    W(this, "started", !1);
    W(this, "linked", !0);
    /** @type {Batch | null} */
    W(this, "prev", null);
    /** @type {Batch | null} */
    W(this, "next", null);
    /** @type {Map<Effect, ReturnType<typeof deferred<any>>>} */
    W(this, "async_deriveds", /* @__PURE__ */ new Map());
    /**
     * The current values (and their versions) of any sources that are updated in this batch,
     * including deriveds that were overridden via assignment — until it commits them (see `#commit`).
     * Its keys are those of `this.previous`, plus the sources this batch gave their first value. `e` says whether
     * the value is an error
     * @type {Map<Value, BatchValue>}
     */
    W(this, "current", /* @__PURE__ */ new Map());
    /**
     * The values (and their versions) of any sources that are updated in this batch _before_ those updates took place.
     * For a derived, `assigned` says whether its value before was assigned, too (otherwise it was computed).
     * A source that this batch gave its first value (e.g. an async expression that resolved for the first time) has
     * no entry: there's no value from before it, so other views can't undo the write, and teardowns don't revert it.
     * @type {Map<Value, BatchValue>}
     */
    W(this, "previous", /* @__PURE__ */ new Map());
    /**
     * Results of reactions that belong to this batch rather than to the real world:
     * deriveds evaluated in this batch's view of the world with values that are not the
     * latest ones, and block/async effects that ran while this batch was processed.
     * Effect records become global state when the batch commits (see `promote_record`)
     * @type {Map<Reaction, BatchRecord> | null}
     */
    W(this, "records", null);
    /**
     * Earlier batches whose changes are part of this batch's view of the world, because
     * they intersect with it (this batch will be merged into them, see `#merge`)
     * @type {Batch[]}
     */
    W(this, "folded", []);
    /**
     * When the batch is committed (and the DOM is updated), we need to remove old branches
     * and append new ones by calling the functions added inside (if/each/key/etc) blocks.
     * Each callback maps to the writes that apply in the teardowns it causes, if it was added
     * while block effects re-ran eagerly (see `eager_block_writes`)
     * @type {Map<(batch: Batch) => void, Map<Value, BatchValue> | null>}
     */
    A(this, pn, /* @__PURE__ */ new Map());
    /**
     * If a fork is discarded, we need to destroy any effects that are no longer needed
     * (see `#commit_callbacks`)
     * @type {Map<(batch: Batch) => void, Map<Value, BatchValue> | null>}
     */
    A(this, gn, /* @__PURE__ */ new Map());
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
    A(this, Vt, null);
    /**
     * Effects to (re-)validate when this batch is processed next, and their status (DIRTY or MAYBE_DIRTY):
     * those that were scheduled while it wasn't being processed (see {@link schedule}), and those whose run
     * was deferred because it has pending work (see `#defer_effects`)
     * @type {Map<Effect, number>}
     */
    A(this, Oe, /* @__PURE__ */ new Map());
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
    A(this, Re, []);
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
    W(this, "is_fork", !1);
    /**
     * The batch that this one was merged into, if any (see `#merge`). Its async work that is still in flight
     * continues as part of that one
     * @type {Batch | null}
     */
    W(this, "merged", null);
    /**
     * Batches whose runs this batch aborted. Merge into them before waiting for pending work.
     * Requests belong to this batch because a synchronous derived can abort outside traversal,
     * before an unrelated batch is processed (e.g. a fork being committed).
     * @type {Set<Batch>}
     */
    W(this, "merge_requests", /* @__PURE__ */ new Set());
    A(this, xt, !1);
    _t === null ? ce = _t = this : (_t.next = this, this.prev = _t), _t = this;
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
      if (b(this, w, tn).call(this, n)) return !0;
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
      if (b(this, w, tn).call(this, r) || (r.f & (mt | G)) === mt && /** @type {Boundary} */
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
      (r & (G | ie)) === 0 && !b(this, w, tn).call(this, n) && ((r & (ke | et | Dt)) === 0 && n.fn !== null && this.schedule(n, X), this.revalidate_branch(n));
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
    var s = this.previous.get(t), u = gs(this, t);
    s === void 0 && (s = u?.previous.get(t), s === void 0 && t.v !== K && (s = {
      v: t.v,
      wv: t.wv,
      e: (t.f & he) !== 0,
      assigned: (t.f & Ne) !== 0
    }), s !== void 0 && this.previous.set(t, s)), Ye ? Ti(t) : s !== void 0 && (Z?.reverted_values.set(t, s), Z?.derived_cache.clear());
    var a = {
      v: n,
      wv: r ? t.wv : Gr(),
      e: i,
      // a write to a derived is an assignment
      assigned: (t.f & L) !== 0,
      async: (t.f & tt) !== 0
    };
    this.current.set(t, a), Cn && (bt ?? (bt = /* @__PURE__ */ new Set())).add(t), F?.set(t, a), De?.delete(
      /** @type {Derived} */
      t
    ), !this.is_fork && u !== null && u.previous.set(t, a), !this.is_fork && !r && u === null && ms(t, a), r || (pt = null, lr = 0, this.mark(t, ee, l), pt = null, zn.size > 0 && !Di && ys());
  }
  deactivate() {
    T = Nn = F = De = U = null;
  }
  flush() {
    var n;
    var t = qn(this.previous);
    try {
      if (b(this, w, mr).call(this), Mn.size > 0)
        for (const r of Mn)
          Mn.delete(r), r.linked && !f(r, xt) && b(n = r, w, mr).call(n);
    } finally {
      Qr = 0, pr = null, on = null, Ln = null, Z = t.parent, this.deactivate();
    }
  }
  discard() {
    b(this, w, br).call(this, f(this, gn));
    for (const t of this.async_deriveds.values())
      t.reject(It);
    b(this, w, rn).call(this), f(this, Vt)?.resolve();
  }
  /**
   * Make this batch's writes the real world, part of every other batch's view (see `#commit`).
   * If it has pending work it stays linked, coming first from now on (see `#move_to_front`)
   */
  commit_writes() {
    b(this, w, Pi).call(this), this.linked && this.prev !== null && b(this, w, Li).call(this);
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
    n === 1 ? f(this, le).delete(t) : f(this, le).set(t, n - 1), !f(this, xt) && (M(this, xt, !0), Xe(() => {
      M(this, xt, !1), this.linked && this.flush();
    }));
  }
  /** @param {(batch: Batch) => void} fn */
  oncommit(t) {
    f(this, pn).set(t, ft?.size ? ft : null);
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(t) {
    f(this, gn).set(t, ft?.size ? ft : null);
  }
  settled() {
    return (f(this, Vt) ?? M(this, Vt, di())).promise;
  }
  static ensure() {
    if (T === null) {
      const t = T = new Bn();
      Nn === null && !fn && Xe(() => {
        t.started || t.flush();
      });
    }
    return T;
  }
  /**
   * Make this the current batch, and its view of the world the active one
   */
  activate() {
    T = this, U = this, sr !== this.id && (sr = null);
    {
      F = De = null;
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
      if (lr += l, lr > 1e5 && pt === null && (pt = /* @__PURE__ */ new Set()), pt !== null) {
        if (pt.has(t)) return;
        pt.add(t);
      }
      for (var s = 0; s < l; s++) {
        var u = i[s], a = u.f, o = (a & ee) === 0;
        if ((a & Dt) !== 0)
          this.is_fork || (o && re(u, n), zn.add(
            /** @type {Effect} */
            u
          ));
        else if ((a & L) !== 0) {
          o && re(u, n);
          var c = (
            /** @type {Derived} */
            u
          );
          De?.delete(c), this.mark(c, X, r);
        } else if (o) {
          var v = (
            /** @type {Effect} */
            u
          );
          (a & He) !== 0 && Ke !== null && (re(v, n), Ke.add(v)), r !== null ? (re(v, n), r.push(v)) : this.schedule(v, n);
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
    if (pr = t, U !== null && U !== this && t !== C) {
      b(this, w, nn).call(this, t, (t.f & cn) !== 0 ? n : X);
      return;
    }
    if (Nn !== this && C === null) {
      if (this.prev !== null || this.next !== null || this.is_fork) {
        b(this, w, nn).call(this, t, X);
        return;
      }
      n = X;
    }
    b(this, w, yr).call(this, t, n);
  }
};
pn = new WeakMap(), gn = new WeakMap(), le = new WeakMap(), Vt = new WeakMap(), Oe = new WeakMap(), Re = new WeakMap(), at = new WeakMap(), ut = new WeakMap(), xt = new WeakMap(), w = new WeakSet(), gr = function() {
  if (this.is_fork) return !0;
  for (const t of f(this, le).keys())
    if (this.is_blocked_by(t))
      return !0;
  return !1;
}, /**
 * Whether `effect` is a branch that this batch skips, or that only exists offscreen for other batches
 * @param {Effect} effect
 */
tn = function(t) {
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
Ai = function() {
  var t = [];
  for (const l of f(this, Re))
    if (!((l.f & G) !== 0 || (l.f & (ee | X)) === 0)) {
      for (var n = l, r = !1; n.parent !== null; ) {
        n = n.parent;
        var i = n.f;
        if ((i & (et | ke)) !== 0) {
          if ((i & $) === 0) {
            r = !0;
            break;
          }
          n.f ^= $;
        }
      }
      r || t.push(n);
    }
  return M(this, Re, []), t;
}, mr = function() {
  var n;
  for (var t = this; t !== null; )
    t = b(n = t, w, Ni).call(n);
}, /**
 * Processes this batch and returns the batch that needs to be processed next, if any
 * @returns {Batch | null}
 */
Ni = function() {
  var y, x;
  if (T = Nn = this, Z?.derived_cache.clear(), this.started = !0, sr = this.id, f(this, Oe).size > 0) {
    for (const [d, g] of f(this, Oe)) b(this, w, yr).call(this, d, g);
    f(this, Oe).clear();
  }
  this.activate();
  for (var t = on = [], n = [], r = [], i = Ln = []; f(this, Re).length > 0; ) {
    Qr++ > 1e3 && (b(this, w, rn).call(this), _s());
    for (const d of b(this, w, Ai).call(this))
      try {
        b(this, w, Ci).call(this, d, t, n, r);
      } catch (g) {
        throw Er(d, !0), b(this, w, gr).call(this) || this.discard(), g;
      }
    if (f(this, Re).length > 0) {
      for (const d of n) f(this, Re).push(d);
      for (const d of t) f(this, Re).push(d);
      n.length = 0, t.length = 0;
    }
  }
  if (T = null, i.length > 0) {
    var l = Bn.ensure();
    for (const d of i)
      (d.f & $) === 0 && l.schedule(d, X);
  }
  if (on = null, Ln = null, this.merge_requests.size > 0) {
    const d = Array.from(this.merge_requests, Yt).filter((g) => g !== this && g.linked && !g.is_fork).sort((g, I) => g.id - I.id);
    if (this.merge_requests.clear(), d.length > 0) {
      b(this, w, gt).call(this, n), b(this, w, gt).call(this, t);
      for (var s = this, u = d.length; u--; ) {
        var a = d[u];
        a !== s && (b(y = a, w, wr).call(y, s), s = a);
      }
      return s;
    }
  }
  if (b(this, w, gr).call(this)) {
    b(this, w, gt).call(this, n), b(this, w, gt).call(this, t);
    for (const d of f(this, at))
      Er(d);
    return i.length > 0 ? (
      /** @type {Batch} */
      /** @type {unknown} */
      T
    ) : null;
  }
  const o = b(this, w, Oi).call(this);
  if (o)
    return b(this, w, gt).call(this, n), b(this, w, gt).call(this, t), b(x = o, w, wr).call(x, this), o;
  for (const d of r)
    d.is_pending && d.is_ready(this) && d.reveal(t);
  b(this, w, kr).call(this, !0), b(this, w, br).call(this, f(this, pn));
  var c = Cn, v = bt;
  try {
    Cn = !0;
    var _ = Xr(n);
    Xr(t, _);
  } finally {
    Cn = c, bt = v;
  }
  f(this, Vt)?.resolve();
  var h = (
    /** @type {Batch | null} */
    /** @type {unknown} */
    T
  );
  if (f(this, le).size === 0 && (f(this, Re).length === 0 || h !== null) && b(this, w, rn).call(this), h !== null && Z !== null)
    for (const [d, g] of Z.reverted_values)
      h.previous.get(d)?.wv !== g.wv && Z.reverted_values.delete(d);
  return h;
}, /**
 * Schedule the reactions that (transitively) depend on `sources` for re-validation in this batch.
 * They are marked MAYBE_DIRTY, which means that they are only re-run if the exact versions
 * of their dependencies differ from the ones they last saw (in this batch's view of the world)
 * @param {Iterable<Source>} sources
 */
Mi = function(t) {
  var n = new Set(t), r = /* @__PURE__ */ new Set();
  for (const u of n) {
    var i = u.reactions;
    if (i !== null)
      for (const a of i) {
        var l = a.f;
        if ((l & L) !== 0) {
          (l & $) !== 0 && re(a, X), n.add(
            /** @type {Derived} */
            a
          );
          continue;
        }
        var s = (
          /** @type {Effect} */
          a
        );
        r.has(s) || (r.add(s), (l & (Dt | ie | G)) === 0 && // branches that this batch skips don't exist in its view of the world
        !this.is_skipped(s) && this.schedule(s, X));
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
Ci = function(t, n, r, i) {
  t.f ^= $;
  for (var l = t.first; l !== null; ) {
    var s = l.f, u = (s & (ke | et)) !== 0, a = u && (s & $) !== 0, o = a || (s & (ie | Dt)) !== 0 || b(this, w, tn).call(this, l);
    if (!o && l.fn !== null) {
      u ? l.f ^= $ : (s & Ct) !== 0 ? n.push(l) : er(l) && Wt(l);
      var c = l.first;
      if (c !== null) {
        l = c;
        continue;
      }
    }
    for (; l !== null; ) {
      if ((l.f & (mt | G)) === mt) {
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
}, Oi = function() {
  for (var t = this.prev; t !== null; t = t.prev)
    if (!t.is_fork && b(this, w, Ri).call(this, t)) return t;
  return null;
}, /** @param {Batch} batch */
Ri = function(t) {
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
wr = function(t) {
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
    if ((l.f & He) === 0) {
      var n = this.records?.get(l);
      (this.records ?? (this.records = /* @__PURE__ */ new Map())).set(l, s), t.records?.delete(l), Gn(l, n);
    }
  if (t.async_deriveds.clear(), f(t, le).size > 0) {
    for (const [l, s] of f(t, le))
      f(this, le).set(l, (f(this, le).get(l) ?? 0) + s);
    f(t, le).clear();
  }
  if (f(t, Oe).size > 0) {
    for (const [l, s] of f(t, Oe))
      b(this, w, nn).call(this, l, s);
    f(t, Oe).clear();
  }
  const r = () => t.discard();
  this.oncommit(r), this.ondiscard(r), t.merged = this, b(i = t, w, rn).call(i);
}, /**
 * Note that `effect` needs to be (re-)validated, without downgrading a DIRTY effect to MAYBE_DIRTY
 * @param {Effect} effect
 * @param {number} status DIRTY or MAYBE_DIRTY
 */
nn = function(t, n) {
  (n === ee || f(this, Oe).get(t) !== ee) && f(this, Oe).set(t, n);
}, /**
 * @param {Effect[]} effects
 */
gt = function(t) {
  for (var n = 0; n < t.length; n += 1) {
    var r = t[n], i = r.f & (ee | X);
    i !== 0 && (b(this, w, nn).call(this, r, r.dv === null ? X : i), re(r, $));
  }
}, Pi = function() {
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
        i && t ? s.discard() : n.length > 0 && (b(l = s, w, Mi).call(l, n), Mn.add(s));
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
br = function(t) {
  En(() => {
    for (const [r, i] of t) {
      if (i === null) {
        r(this);
        continue;
      }
      var n = qn();
      for (const [l, s] of i)
        n.reverted_values.has(l) && n.reverted_values.set(l, s);
      try {
        r(this);
      } finally {
        Z = n.parent;
      }
    }
  }), t.clear();
}, /**
 * @param {Effect} effect
 * @param {number} status
 */
yr = function(t, n) {
  (t.f & ee) === 0 && re(t, n), f(this, Re).push(t);
}, /** @param {boolean} commit whether the effects' runs become global state */
kr = function(t = !1) {
  var n = this.records;
  if (n !== null) {
    this.records = null;
    for (const [i, l] of n) {
      if ((i.f & (L | G)) === 0) {
        var r = (i.f & tt) !== 0 && Sr(l) && !Sr(i);
        if (t && !r && (ul(i, l), (i.f & tt) !== 0))
          for (let s = ce; s !== null; s = s.next)
            s !== this && !s.records?.has(i) && s.async_deriveds.get(
              /** @type {Effect} */
              i
            )?.reject(It);
        ta(i);
      }
      Gn(i, l);
    }
  }
}, /**
 * A batch that committed while work inside a pending boundary was in flight stays linked, so that the results
 * arrive in it. Its writes are the real world now, part of every other batch's view, so it comes first from now
 * on: This ensures logic about who sees what values in intersects/merge/etc work correctly.
 */
Li = function() {
  var t = (
    /** @type {Batch} */
    this.prev
  ), n = (
    /** @type {Batch} */
    ce
  );
  t.next = this.next, this.next === null ? _t = t : this.next.prev = t, this.prev = null, this.next = n, n.prev = ce = this, this.id = n.id - 1;
}, rn = function() {
  if (this.linked) {
    var t = this.prev, n = this.next;
    t === null ? ce = n : t.next = n, n === null ? _t = t : n.prev = t, this.linked = !1, b(this, w, kr).call(this);
  }
};
let ct = Bn, ds = null;
function hs(e) {
  var t = fn, n = U !== T ? U : null;
  fn = !0;
  try {
    for (var r; ; ) {
      if (ts(), T === null)
        return (
          /** @type {T} */
          r
        );
      T.flush();
    }
  } finally {
    fn = t, U = n;
  }
}
function _s() {
  try {
    Kl();
  } catch (e) {
    Ue(e, pr);
  }
}
var Cn = !1, bt = null;
let Ke = null, ft = null;
function ps(e) {
  if ((e.f & (Ct | ot)) !== Ct) return !1;
  for (var t = e.b; t !== null; t = t.parent)
    if (t.is_pending)
      return t.defer_effect(e), !0;
  return !1;
}
function Xr(e, t = null) {
  var n = e.length;
  if (n === 0) return t;
  for (var r = 0; r < n; ) {
    var i = e[r++];
    if ((i.f & (G | ie)) === 0 && // don't run if already marked for destruction in the next batch
    // (this can happen if an effect writes a value which e.g. makes an if block falsy)
    !T?.is_skipped(i) && !ps(i) && er(i)) {
      Ke = /* @__PURE__ */ new Set();
      var l = _n;
      if (Wt(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && Ki(i), Ke?.size > 0) {
        var s = Z;
        t !== null && qn(t);
        var u = ft;
        ft = new Map(t);
        try {
          for (const o of Ke) {
            if ((o.f & (G | ie)) !== 0 || T?.is_skipped(o)) continue;
            const c = [o];
            let v = o.parent;
            for (; v !== null; )
              Ke.has(v) && (Ke.delete(v), c.push(v)), v = v.parent;
            for (let _ = c.length - 1; _ >= 0; _--) {
              const h = c[_];
              (h.f & (G | ie)) !== 0 || T?.is_skipped(h) || Wt(h);
            }
          }
        } finally {
          ft = u, Ke?.clear(), Z = s;
        }
      }
      if (_n !== l && T !== null && bt !== null)
        for (const o of bt) {
          var a = T.current.get(o);
          a !== void 0 && a.wv > l && (t ?? (t = /* @__PURE__ */ new Map())).set(o, a);
        }
    }
    bt?.clear();
  }
  return Ke = null, t;
}
function gs(e, t) {
  for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t)); )
    n = n.next;
  return n;
}
function ms(e, t) {
  e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | he : e.f & ~he, (e.f & L) !== 0 && (e.f |= Ne, yn(
    /** @type {Derived} */
    e
  ));
}
function ws(e) {
  var t = F, n = De, r = U;
  F = De = U = null;
  try {
    e();
  } finally {
    F = t, De = n, U = r;
  }
}
function Er(e, t = !1) {
  if (!(!t && (e.f & ke) !== 0 && (e.f & $) !== 0)) {
    re(e, $);
    for (var n = e.first; n !== null; )
      Er(n, t), n = n.next;
  }
}
let zn = /* @__PURE__ */ new Set(), Di = !1;
function Rt(e, t) {
  var n = {
    f: 0,
    v: e,
    reactions: null,
    equals: gi,
    rv: 0,
    wv: 0
  };
  return n;
}
// @__NO_SIDE_EFFECTS__
function me(e, t) {
  const n = Rt(e);
  return el(n), n;
}
// @__NO_SIDE_EFFECTS__
function bs(e, t = !1, n = !0) {
  const r = Rt(e);
  return t || (r.equals = mi), r;
}
function Dn(e) {
  C !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Fe || (C.f & Dt) !== 0) && yi() && (C.f & (L | He | tt | Dt)) !== 0 && (ze === null || !ze.has(e)) && Xl();
}
function fe(e, t, n = !1) {
  return Dn(e), st(e, t, n);
}
function st(e, t, n = !1) {
  let r = n ? ln(t) : t;
  return Hn(e, r, Ln);
}
function Hn(e, t, n = null) {
  var r = e.equals(t) && (e.f & he) === 0, i = F?.get(e);
  if (!r || i !== void 0 && (i.e || !e.equals.call(i, t))) {
    var l = ct.ensure();
    (e.f & (L | ee | Ne)) === (L | ee) && Qn(
      /** @type {Derived} */
      e
    ), l.capture(e, t, r, !1, n), D !== null && (D.f & $) !== 0 && (D.f & (ke | et)) === 0 && (Ee === null ? Ks([e]) : Ee.push(e));
  } else Ye && Ti(e);
  return t;
}
function ys() {
  Di = !1, ws(ks);
}
function ks() {
  for (const e of zn) {
    (e.f & $) !== 0 && re(e, X);
    let t;
    try {
      t = er(e);
    } catch {
      t = !0;
    }
    t && Wt(e);
  }
  zn.clear();
}
function $r(e) {
  fe(e, e.v + 1);
}
function ar(e) {
  st(e, e.v + 1);
}
function ln(e) {
  if (typeof e != "object" || e === null || un in e || hi in e)
    return e;
  const t = Sl(e);
  if (t !== El && t !== xl)
    return e;
  var n = /* @__PURE__ */ new Map(), r = Wn(e), i = /* @__PURE__ */ me(0), l = Mt, s = (u) => {
    if (Mt === l)
      return u();
    var a = C, o = Mt;
    Me(null), ii(l);
    var c = u();
    return Me(a), ii(o), c;
  };
  return r && n.set("length", /* @__PURE__ */ me(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(u, a, o) {
        (!("value" in o) || o.configurable === !1 || o.enumerable === !1 || o.writable === !1) && Zl(), Dn(i);
        var c = n.get(a);
        return c === void 0 ? s(() => {
          var v = /* @__PURE__ */ me(o.value);
          return n.set(a, v), v;
        }) : st(c, o.value, !0), !0;
      },
      deleteProperty(u, a) {
        Dn(i);
        var o = n.get(a);
        if (o === void 0) {
          if (a in u) {
            const c = s(() => /* @__PURE__ */ me(K));
            n.set(a, c), ar(i);
          }
        } else
          st(o, K), ar(i);
        return !0;
      },
      get(u, a, o) {
        if (a === un)
          return e;
        var c = n.get(a), v = a in u;
        if (c === void 0 && (!v || an(u, a)?.writable) && (c = s(() => {
          var h = ln(v ? u[a] : K), y = /* @__PURE__ */ me(h);
          return y;
        }), n.set(a, c)), c !== void 0) {
          var _ = S(c);
          return _ === K ? void 0 : _;
        }
        return Reflect.get(u, a, o);
      },
      getOwnPropertyDescriptor(u, a) {
        this.has?.(u, a);
        var o = Reflect.getOwnPropertyDescriptor(u, a), c = n.get(a);
        if (c !== void 0) {
          var v = S(c);
          if (v === K)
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
        if (a === un)
          return !0;
        var o = n.get(a), c = o !== void 0 && o.v !== K || Reflect.has(u, a);
        if (o !== void 0 || (D !== null || C !== null) && (!c || an(u, a)?.writable)) {
          o === void 0 && (o = s(() => {
            var _ = c ? ln(u[a]) : K, h = /* @__PURE__ */ me(_);
            return h;
          }), n.set(a, o));
          var v = S(o);
          if (v === K)
            return !1;
        }
        return c;
      },
      set(u, a, o, c) {
        Dn(i);
        var v = n.get(a), _ = a in u;
        if (r && a === "length")
          for (var h = o; h < /** @type {Source<number>} */
          v.v; h += 1) {
            var y = n.get(h + "");
            y !== void 0 ? st(y, K) : h in u && (y = s(() => /* @__PURE__ */ me(K)), n.set(h + "", y));
          }
        if (v === void 0)
          (!_ || an(u, a)?.writable) && (v = s(() => /* @__PURE__ */ me(void 0)), st(v, ln(o)), n.set(a, v));
        else {
          _ = v.v !== K;
          var x = s(() => ln(o));
          st(v, x);
        }
        var d = Reflect.getOwnPropertyDescriptor(u, a);
        if (d?.set && d.set.call(c, o), !_) {
          if (r && typeof a == "string") {
            var g = (
              /** @type {Source<number>} */
              n.get("length")
            ), I = Number(a);
            Number.isInteger(I) && I >= g.v && st(g, I + 1);
          }
          ar(i);
        }
        return !0;
      },
      ownKeys(u) {
        S(i);
        var a = Reflect.ownKeys(u).filter((v) => {
          var _ = n.get(v);
          return _ === void 0 || _.v !== K;
        });
        for (var [o, c] of n)
          c.v !== K && !(o in u) && a.push(o);
        return a;
      },
      setPrototypeOf() {
        Ql();
      }
    }
  );
}
function ei(e) {
  try {
    if (e !== null && typeof e == "object" && un in e)
      return e[un];
  } catch {
  }
  return e;
}
function Ii(e, t) {
  return Object.is(ei(e), ei(t));
}
var ti, Fi, qi, zi;
function Es() {
  if (ti === void 0) {
    ti = window, Fi = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, n = Text.prototype;
    qi = an(t, "firstChild").get, zi = an(t, "nextSibling").get, Zr(e) && (e[Ol] = void 0, e[Rn] = null, e[Rl] = void 0, e.__e = void 0), Zr(n) && (n[en] = void 0);
  }
}
function Pt() {
  return document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function dn(e) {
  return (
    /** @type {TemplateNode | null} */
    qi.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function kn(e) {
  return (
    /** @type {TemplateNode | null} */
    zi.call(e)
  );
}
function N(e, t) {
  return /* @__PURE__ */ dn(e);
}
function xr(e, t = !1) {
  {
    var n = /* @__PURE__ */ dn(e);
    return Ns(n) && Ui(n) === "" ? /* @__PURE__ */ kn(n) : n;
  }
}
function Ie(e, t = !1) {
  return /* @__PURE__ */ dn(e);
}
function m(e, t = 1, n = !1) {
  let r = e;
  for (; t--; )
    r = /** @type {TemplateNode} */
    /* @__PURE__ */ kn(r);
  return r;
}
function xs(e) {
  e.textContent = "";
}
function Hi() {
  if (ft === null) return !1;
  var e = (
    /** @type {Effect} */
    D.f
  );
  return (e & ot) !== 0;
}
function Ss(e, t, n) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    n ? document.createElement(e, { is: n }) : document.createElement(e)
  );
}
function Jt() {
  return document.createDocumentFragment();
}
function Ts(e = "") {
  return document.createComment(e);
}
function As(e, t, n = "") {
  if (t.startsWith("xlink:")) {
    e.setAttributeNS("http://www.w3.org/1999/xlink", t, n);
    return;
  }
  return e.setAttribute(t, n);
}
function Ns(e) {
  return e instanceof Comment;
}
function Ms(e) {
  return e.nodeName;
}
function ji(e) {
  return (
    /** @type {TemplateNode | null} */
    e.lastChild
  );
}
function Vi(e) {
  return (
    /** @type {TemplateNode | null} */
    e.parentNode
  );
}
function nt(e, t) {
  return e.appendChild(t);
}
function hn(e, t) {
  e.before(t);
}
function Gi(e) {
  e.remove();
}
function Cs(e, t) {
  return (
    /** @type {ChildNode} */
    e.removeChild(t)
  );
}
function Os(e, t) {
  e.nodeValue = t;
}
function Ui(e) {
  return e.nodeValue;
}
function Rs(e, t) {
  e.checked = t;
}
function Ps(e, t) {
  e.removeAttribute(t);
}
function Ls(e, t) {
  return e.hasAttribute(t);
}
function Ds(e, t) {
  e.innerHTML = t;
}
function Is(e, t) {
  return e.cloneNode(t);
}
function Fs(e, t) {
  return document.importNode(e, t);
}
function qs(e, t, n, r) {
  e.addEventListener(t, n, r);
}
function zs(e) {
  var t = D;
  if (t === null)
    return e;
  if ((t.f & ot) === 0 && (t.f & Ct) === 0)
    throw e;
  Ue(e, t);
}
function Ue(e, t) {
  if (e === pi)
    throw e;
  if (!(t !== null && (t.f & G) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & mt) !== 0 && (t.f & (G | Fn)) === 0) {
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
function Hs(e) {
  D === null && (C === null && Wl(), Jl()), Ye && Yl();
}
function js(e, t) {
  var n = t.last;
  n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function rt(e, t) {
  var n = D;
  n !== null && (n.f & ie) !== 0 && (e |= ie);
  var r = {
    ctx: ue,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | ee | Ae,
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
    r: ki
  }, i = r;
  if ((e & Ct) !== 0)
    on !== null ? on.push(r) : ct.ensure().schedule(r, ee);
  else if (t !== null) {
    try {
      Wt(r);
    } catch (s) {
      throw _e(r), s;
    }
    i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && // either `null`, or a singular child
    (i.f & Zt) === 0 && (i = i.first, (e & He) !== 0 && (e & Ot) !== 0 && i !== null && (i.f |= Ot));
  }
  if (i !== null && (i.parent = n, n !== null && js(i, n), C !== null && (C.f & L) !== 0 && (e & et) === 0)) {
    var l = (
      /** @type {Derived} */
      C
    );
    (l.effects ?? (l.effects = [])).push(i);
  }
  return r;
}
function Bi() {
  return C !== null && !Fe;
}
function Yi(e) {
  const t = rt(Dr, null);
  return re(t, $), t.teardown = e, t;
}
function Vs(e) {
  Hs();
  var t = (
    /** @type {Effect} */
    D.f
  ), n = !C && (t & ke) !== 0 && ue !== null && !ue.i;
  if (n) {
    var r = (
      /** @type {ComponentContext} */
      ue
    );
    (r.e ?? (r.e = [])).push(e);
  } else
    return Ji(e);
}
function Ji(e) {
  return rt(Ct | Cl, e);
}
function Gs(e) {
  ct.ensure();
  const t = rt(et | Zt, e);
  return (n = {}) => new Promise((r) => {
    n.outro ? Nt(t, () => {
      _e(t), r(void 0);
    }) : (_e(t), r(void 0));
  });
}
function Us(e) {
  return rt(Ct, e);
}
function Bs(e) {
  return rt(tt | Zt, e);
}
function qr(e, t = 0) {
  return rt(Dr | t, e);
}
function be(e, t = [], n = [], r = []) {
  rs(r, t, n, (i) => {
    rt(Dr, () => {
      e(...i.map(S));
    });
  });
}
function $n(e, t = 0) {
  var n = rt(He | t, e);
  return n;
}
function we(e) {
  return rt(ke | Zt, e);
}
function Wi(e) {
  var t = e.teardown;
  if (t !== null) {
    const n = Ye, r = Vr, i = Z, l = C;
    ri(!0), Me(null);
    try {
      t.call(null);
    } catch (s) {
      Ue(s, e.parent);
    } finally {
      ri(n, r), _r(i), Me(l);
    }
  }
}
function zr(e, t = !1) {
  var n = e.first;
  for (e.first = e.last = null; n !== null; ) {
    Yr(n);
    var r = n.next;
    (n.f & et) !== 0 ? n.parent = null : _e(n, t), n = r;
  }
}
function Ys(e) {
  for (var t = e.first; t !== null; ) {
    var n = t.next;
    (t.f & ke) === 0 && _e(t), t = n;
  }
}
function _e(e, t = !0) {
  var n = !1;
  (t || (e.f & Ml) !== 0) && e.nodes !== null && e.nodes.end !== null && (Js(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), n = !0), e.f |= Fn, zr(e, t && !n), Jr(e);
  var r = e.nodes && e.nodes.t;
  if (r !== null)
    for (const l of r)
      l.stop();
  Wi(e), e.f ^= Fn, e.f |= G;
  var i = e.parent;
  i !== null && i.first !== null && Ki(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function Js(e, t) {
  for (; e !== null; ) {
    var n = e === t ? null : /* @__PURE__ */ kn(e);
    Gi(
      /** @type {ChildNode} */
      e
    ), e = n;
  }
}
function Ki(e) {
  var t = e.parent, n = e.prev, r = e.next;
  n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n));
}
function Nt(e, t, n = !0) {
  var r = [];
  e.f |= Ir, Zi(e, r, !0);
  var i = () => {
    n && _e(e), t && t();
  }, l = r.length;
  if (l > 0) {
    var s = Z, u = () => {
      if (!--l) {
        var o = Z;
        try {
          s && (s.derived_cache.clear(), _r(s)), i();
        } finally {
          s && _r(o);
        }
      }
    };
    for (var a of r)
      a.out(u);
  } else
    i();
}
function Zi(e, t, n) {
  if ((e.f & ie) === 0) {
    e.f ^= ie;
    var r = e.nodes && e.nodes.t;
    if (r !== null)
      for (const u of r)
        (u.is_global || n) && t.push(u);
    for (var i = e.first; i !== null; ) {
      var l = i.next;
      if ((i.f & et) === 0) {
        var s = (i.f & Ot) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (i.f & ke) !== 0 && (e.f & He) !== 0;
        Zi(i, t, s ? n : !1);
      }
      i = l;
    }
  }
}
function jn(e) {
  e.f &= ~Ir, Qi(e, !0);
}
function Qi(e, t) {
  if ((e.f & Ir) === 0 && (e.f & ie) !== 0) {
    e.f ^= ie, (e.f & $) === 0 && ct.ensure().schedule(e, X);
    for (var n = e.first; n !== null; ) {
      var r = n.next, i = (n.f & Ot) !== 0 || (n.f & ke) !== 0;
      Qi(n, i ? t : !1), n = r;
    }
    var l = e.nodes && e.nodes.t;
    if (l !== null)
      for (const s of l)
        (s.is_global || t) && s.in();
  }
}
function Hr(e, t) {
  if (e.nodes)
    for (var n = e.nodes.start, r = e.nodes.end; n !== null; ) {
      var i = n === r ? null : /* @__PURE__ */ kn(n);
      nt(t, n), n = i;
    }
}
let ni = !1;
function Ws() {
  ni || (ni = !0, qs(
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
            t[Pn]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function Xi(e) {
  var t = C, n = D;
  Me(null), Be(null);
  try {
    return e();
  } finally {
    Me(t), Be(n);
  }
}
function jr(e, t, n, r = n) {
  e.addEventListener(t, () => Xi(n));
  const i = (
    /** @type {any} */
    e[Pn]
  );
  i ? e[Pn] = () => {
    i(), r(!0);
  } : e[Pn] = () => r(!0), Ws();
}
let Ye = !1, Vr = 0;
function ri(e, t = _n) {
  Ye = e, Vr = t;
}
let $i = { v: void 0, wv: 0, e: !1, assigned: !1 }, C = null, Fe = !1;
function Me(e) {
  C = e;
}
let D = null;
function Be(e) {
  D = e;
}
let ze = null;
function el(e) {
  C !== null && ((C.f & cn) !== 0 || (C.f & L) !== 0) && (ze ?? (ze = /* @__PURE__ */ new Set())).add(e);
}
let B = null, ye = 0, Ee = null;
function Ks(e) {
  Ee = e;
}
let _n = 1, yt = 0, Mt = yt;
function ii(e) {
  Mt = e;
}
function Gr() {
  return ++_n;
}
function tl(e) {
  return F === null ? (Xn(e), e.wv) : (e.f & L) !== 0 ? Fr(
    /** @type {Derived} */
    e
  ).wv : (F.get(e) ?? e).wv;
}
function Vn(e, t) {
  if (e !== null) {
    for (var n = 0; n < t.length; n++)
      if (tl(e[n]) !== t[n]) return !1;
  }
  return !0;
}
function Ur(e, t, n = null) {
  if (e !== null)
    for (var r = 0; r < e.length; r++) {
      var i = e[r];
      if ((i.f & L) === 0) {
        if (tl(i) > t) return !0;
        continue;
      }
      var l = (
        /** @type {Derived} */
        i
      );
      if (F === null ? Xn(
        /** @type {Derived} */
        i
      ) : l = Fr(
        /** @type {Derived} */
        i
      ), l.wv > t) {
        var s = l === i ? (i.f & Ne) !== 0 : !("dv" in l);
        if (s) return !0;
        if (n === null)
          n = /* @__PURE__ */ new Set();
        else if (n.has(l))
          continue;
        if (Ur(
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
function nl(e) {
  return (e.f & (He | tt)) !== 0 && U?.get_record(e) || e;
}
function er(e) {
  var t = e.f;
  if ((t & (ee | X)) === 0)
    return !1;
  if ((t & Ne) !== 0) {
    if (Ur(e.deps, e.wv)) return !0;
  } else {
    if ((t & ee) !== 0)
      return !0;
    var n = nl(e), r = n.deps, i = n.dv;
    if (i === null) return !0;
    if (F === null)
      for (var l = 0, s = i.length; l < s; l++) {
        var u = (
          /** @type {Value[]} */
          r[l]
        );
        if (Xn(u), u.wv !== i[l]) return !0;
      }
    else if (!Vn(r, i))
      return !0;
  }
  return (t & Ae) !== 0 && re(e, $), !1;
}
function rl(e, t, n = !0) {
  var r = e.reactions;
  if (r !== null && !(ze !== null && ze.has(e)))
    for (var i = 0; i < r.length; i++) {
      var l = r[i];
      (l.f & L) !== 0 ? rl(
        /** @type {Derived} */
        l,
        t,
        !1
      ) : t === l && T.schedule(
        /** @type {Effect} */
        l,
        n ? ee : X
      );
    }
}
let de = null;
function vt(e) {
  e && Xi(() => e.abort(hr));
}
function Gn(e, t, n = !1) {
  if (t?.ac) {
    for (var r = ce; r !== null; r = r.next)
      if (r.records?.get(e) === t && !(n && (r === U || Br(T, r))))
        return;
    vt(t.ac), t.ac = null;
  }
}
function Zs(e, t) {
  var n = T, r = (t & L) !== 0;
  if (!(r && Ye)) {
    var i = n === null || !n.is_fork;
    Gn(e, U?.records?.get(e), !0), (r ? F === null || i && Sr(e) : i) && vt(e.ac);
    for (var l = ce; l !== null; l = l.next)
      Br(n, l) && Gn(e, l.records?.get(e), !0);
  }
}
function il(e) {
  vt(e.ac), e.ac = de;
}
function Sr({ deps: e, dv: t }) {
  return t === null || t.some((n, r) => (
    /** @type {Value[]} */
    e[r].wv !== n
  ));
}
function Br(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (F === null || t.previous.size === 0 || e.folded.includes(t));
}
function Yr(e) {
  if ((e.f & vn) === 0) return !1;
  e.f ^= vn, vt(e.ac), e.ac = null;
  for (var t = ce; t !== null; t = t.next) {
    var n = t.records?.get(e);
    n?.ac && (vt(n.ac), n.ac = null);
  }
  return !0;
}
function Qs(e) {
  return (e & tt) === 0 && (e & (He | ot)) !== (He | ot) ? !1 : U !== null && U === T;
}
function ll(e) {
  const t = T;
  var n = B, r = ye, i = Ee, l = C, s = ze, u = ue, a = Fe, o = Mt, c = e.f;
  B = /** @type {null | Value[]} */
  null, ye = 0, Ee = null, C = (c & (ke | et)) === 0 ? e : null, ze = null, Bt(e.ctx), Fe = !1, Mt = ++yt;
  var v = de;
  de = null, (c & vn) !== 0 && Zs(e, c);
  try {
    e.f |= cn;
    var _ = (
      /** @type {Function} */
      e.fn
    ), h = _();
    if (e.f |= ot, li(e, c, h, !1), yi() && Ee !== null && !Fe && // bail out if the effect didn't read anything
    (B !== null || ye > 0) && (e.f & (L | X | ee)) === 0)
      for (var y = 0; y < /** @type {Source[]} */
      Ee.length; y++)
        rl(
          Ee[y],
          /** @type {Effect} */
          e
        );
    if (l !== null && l !== e) {
      if (yt++, l.deps !== null)
        for (let g = 0; g < r; g += 1)
          l.deps[g].rv = yt;
      if (n !== null)
        for (const g of n)
          g.rv = yt;
      Ee !== null && (i === null ? i = Ee : i.push(.../** @type {Source[]} */
      Ee));
    }
    return h;
  } catch (g) {
    var x = g;
    try {
      x = zs(g);
    } finally {
      li(e, c, x, x === g);
    }
    return x;
  } finally {
    var d = (
      /** @type {AbortController | null} */
      de?.signal
    );
    t !== null && d !== void 0 && d.addEventListener("abort", () => {
      if (T !== null) {
        const g = Yt(t);
        g !== T && g.linked && !g.is_fork && T.merge_requests.add(g);
      }
    }), e.f ^= cn, B = n, ye = r, Ee = i, C = l, ze = s, Bt(u), Fe = a, Mt = o, de = v;
  }
}
function li(e, t, n, r) {
  var i = e.deps, l = ye + (B === null ? 0 : B.length), s = e.dv;
  if ((e.f & G) !== 0) {
    vt(de);
    return;
  }
  if (de !== null && (e.f & vn) === 0 && (vt(de), de = null), (t & L) !== 0 && Ye) {
    for (var u = 0, a = 0; a < l; a++) {
      var o = a < ye ? (
        /** @type {Value[]} */
        i[a]
      ) : (
        /** @type {Value[]} */
        B[a - ye]
      );
      u = Math.max(u, dl(o));
    }
    $i = { v: n, wv: u, e: r, assigned: (t & Ne) !== 0 };
    return;
  }
  if ((t & L) !== 0 && F === null && ce !== null && ce.next !== null && al(
    /** @type {Derived} */
    e,
    t
  ), B === null && F === null && s !== null && l === i?.length && e.edges === i && (t & (He | tt)) === 0) {
    for (var c = 0; c < l; c++) s[c] = i[c].wv;
    s.length !== l && (s.length = l), (t & L) !== 0 && sl(
      /** @type {Derived} */
      e,
      n,
      r
    ), (e.ac || de) && il(e);
    return;
  }
  Xs(e, t, l, n, r);
}
function sl(e, t, n) {
  var r = e.f & ~Ne;
  (n || (r & he) !== 0 || !e.equals(t)) && (e.v = t, e.wv = Gr(), r = n ? r | he : r & ~he), e.f = r, yn(e);
}
function Xs(e, t, n, r, i) {
  var l = Qs(t);
  if (F !== null && (t & L) !== 0) {
    var s = F.get(
      /** @type {Derived} */
      e
    );
    s !== void 0 && s.wv !== /** @type {Derived} */
    e.wv && (l = !0);
  }
  var u = e.deps, a = u;
  (B !== null || ye !== u?.length) && (a = ye === 0 ? B : (
    /** @type {Value[]} */
    u.slice(0, ye).concat(B ?? [])
  ));
  for (var o = !l && F === null && e.dv !== null ? e.dv : [], c = 0; c < n; c++) {
    var v = (
      /** @type {Value[]} */
      a[c]
    );
    o[c] = $s(v), F !== null && (t & L) !== 0 && (o[c] !== v.wv || (v.f & (L | $)) === L) && (l = !0);
  }
  o.length !== n && (o.length = n), !l && F !== null && (t & L) !== 0 && al(
    /** @type {Derived} */
    e,
    t
  );
  var _ = l || fl(e), h = Bi() && (e.f & Ae) !== 0, y = e.edges;
  if (_ && y !== null) {
    if (B !== null) {
      e.edges = y = y.slice();
      for (v of B)
        Kt.call(y, v) || (y.push(v), h && (v.reactions ?? (v.reactions = [])).push(e));
    }
  } else {
    if (y === u) {
      if (y !== null)
        for (c = ye; c < y.length; c++) Un(e, y[c]);
      if (h && B !== null)
        for (v of B) (v.reactions ?? (v.reactions = [])).push(e);
    } else {
      var x = new Set(a);
      for (
        v of
        /** @type {Value[]} */
        y
      )
        x.delete(v) || Un(e, v);
      if (h)
        for (v of x) (v.reactions ?? (v.reactions = [])).push(e);
    }
    e.edges = a;
  }
  if (l) {
    var d = (
      /** @type {Batch} */
      U
    );
    (d.records ?? (d.records = /* @__PURE__ */ new Map())).set(
      e,
      (t & L) !== 0 ? {
        deps: a,
        dv: o,
        v: r,
        e: i,
        wv: ea(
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
    e.deps = a, e.dv = o, (e.ac || de) && il(e), (t & L) !== 0 && (sl(
      /** @type {Derived} */
      e,
      r,
      i
    ), U?.records?.delete(e));
}
function al(e, t) {
  var n = e.dv;
  if (
    // no valid run, or one that doesn't depend on anything — which is only run again if it was invalidated
    !(n === null || n.length === 0 || // an assigned value isn't a run, see `get_view`
    (t & Ne) !== 0)
  ) {
    for (var r, i = e.ac, l = i !== null && T !== null && T.is_fork && !i.signal.aborted, s = ce; s !== null; s = s.next)
      s !== U && !s.records?.has(e) && // otherwise, the run's signal was aborted when the derived ran again, or is about to be (see `set_global_signal`)
      (i === null || l || Br(T, s)) && (r ?? (r = {
        deps: e.deps,
        dv: n.slice(),
        v: e.v,
        wv: e.wv,
        e: (t & he) !== 0
      }), (s.records ?? (s.records = /* @__PURE__ */ new Map())).set(e, r));
    l && r !== void 0 && (r.ac = i, e.ac = null);
  }
}
function $s(e) {
  if (F === null) return e.wv;
  if ((e.f & L) !== 0) {
    var t = (
      /** @type {Map<Derived, Derived | DerivedRecord | BatchValue>} */
      De
    );
    return t.get(
      /** @type {Derived} */
      e
    )?.wv ?? -1;
  }
  return (F.get(e) ?? e).wv;
}
function ea(e, t, n, r) {
  if (!r) {
    var i = (
      /** @type {DerivedRecord | undefined} */
      t.get_record(e)
    );
    if (i !== void 0 && !i.e && e.equals.call(i, n))
      return i.wv;
    if ((e.f & he) === 0 && e.equals(n)) return e.wv;
  }
  return Gr();
}
function ul(e, t) {
  if (e.deps = t.deps, e.dv = (e.f & L) !== 0 ? t.dv.slice() : t.dv, (e.f & L) !== 0) {
    var n = (
      /** @type {Derived} */
      e
    );
    n.v = t.v, n.wv = /** @type {number} */
    t.wv, n.f = (t.e ? n.f | he : n.f & ~he) & ~Ne, yn(n);
  }
  vt(e.ac), e.ac = t.ac ?? null, t.ac = null;
}
function fl(e) {
  for (var t = ce; t !== null; t = t.next)
    if (t.records?.has(e)) return !0;
  return !1;
}
function ta(e) {
  var t = e.edges, n = e.deps;
  if (!(t === n || fl(e))) {
    for (
      var r of
      /** @type {Value[]} */
      t
    )
      (n === null || !Kt.call(n, r)) && Un(e, r);
    e.edges = n;
  }
}
function ol(e, t) {
  var n = e.reactions ?? (e.reactions = []);
  Kt.call(n, t) || n.push(t);
}
function Un(e, t) {
  let n = t.reactions;
  if (n !== null) {
    var r = kl.call(n, e);
    if (r !== -1) {
      var i = n.length - 1;
      i === 0 ? n = t.reactions = null : (n[r] = n[i], n.pop());
    }
  }
  if (n === null && (t.f & L) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (B === null || !Kt.call(B, t))) {
    var l = (
      /** @type {Derived} */
      t
    );
    if ((l.f & Ae) !== 0 && (l.f ^= Ae, De?.delete(l)), l.v !== K && yn(l), Yr(l)) {
      re(l, ee), l.dv = null;
      for (var s = ce; s !== null; s = s.next) s.records?.delete(l);
      De?.delete(l);
    }
    cs(l), Jr(l);
  }
}
function Jr(e) {
  var t = e.edges;
  if (t !== null)
    for (var n = 0; n < t.length; n++)
      Un(e, t[n]);
}
function Wt(e) {
  var t = e.f;
  if ((t & G) === 0) {
    re(e, $);
    var n = D;
    D = e;
    try {
      (t & (He | Nl)) !== 0 ? Ys(e) : zr(e), Wi(e);
      var r = ll(e);
      e.teardown = typeof r == "function" ? r : null, e.wv = _n;
      var i;
    } finally {
      D = n;
    }
  }
}
async function na() {
  await Promise.resolve(), hs();
}
function S(e) {
  var t = e.f, n = (t & L) !== 0, r = null;
  if (C !== null && !Fe) {
    var i = D !== null && (D.f & G) !== 0;
    if (!i && (ze === null || !ze.has(e))) {
      var l = C.deps;
      if ((C.f & cn) !== 0)
        e.rv < yt && (e.rv = yt, B === null && l !== null && l[ye] === e ? ye++ : B === null ? B = [e] : B.push(e));
      else {
        r = C;
        var s = C.edges;
        (s === null || !Kt.call(s, e)) && (C.edges = s === null ? [e] : [...s, e]), ol(e, C);
      }
    }
  }
  if (Ye) {
    var u = vl(e);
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
    ), c = (o.f & Ae) === 0 && !Fe && C !== null && (C.f & Ae) !== 0, v = (o.f & ot) === 0;
    c && (o.f |= Ae), F !== null ? a = Fr(o) : Xn(o), c && !v && (Si(o), cl(o));
  } else F !== null && (a = F.get(e));
  if (r !== null && ra(r, e, a === void 0 ? e.wv : a.wv), a !== void 0 && a !== e) {
    if (a.e) throw a.v;
    return a.v;
  }
  if ((e.f & he) !== 0)
    throw e.v;
  return e.v;
}
function ra(e, t, n) {
  var r = nl(e), i = r.deps;
  r.dv !== null && (i === null || !Kt.call(i, t)) && (r.deps = i === null ? [t] : [...i, t], r.dv.push(n));
}
function cl(e) {
  if (e.f |= Ae, e.edges !== null)
    for (const t of e.edges)
      ol(t, e), (t.f & L) !== 0 && (t.f & Ae) === 0 && (Si(
        /** @type {Derived} */
        t
      ), cl(
        /** @type {Derived} */
        t
      ));
}
function vl(e) {
  var t = e.wv > Vr ? void 0 : Z?.reverted_values.get(e);
  if ((e.f & L) === 0) return t;
  var n = (
    /** @type {Derived} */
    e
  ), r = (Z ?? qn()).derived_cache, i = r.get(n);
  if (i !== void 0) return i;
  var l = t ?? F?.get(n), s = l === void 0 ? (n.f & Ne) !== 0 : l.assigned, u = l === void 0 && !s ? n.dv : null, a = n.deps ?? [], o = s || u !== null, c = u?.length ?? a.length;
  l ?? (l = {
    v: n.v,
    wv: n.wv,
    e: (n.f & he) !== 0,
    assigned: (n.f & Ne) !== 0
  });
  for (var v = 0; o && v < c; v++) {
    var _ = dl(a[v]);
    o = u === null ? _ <= l.wv : _ === u[v];
  }
  return o ? i = l : (Qn(n), i = $i, l.wv < i.wv && !l.e && !i.e && n.equals.call(l, i.v) && (i.wv = l.wv)), r.set(n, i), i;
}
function dl(e) {
  return (vl(e) ?? F?.get(e) ?? e).wv;
}
function En(e) {
  var t = Fe;
  try {
    return Fe = !0, e();
  } finally {
    Fe = t;
  }
}
const ia = ["touchstart", "touchmove"];
function la(e) {
  return ia.includes(e);
}
const kt = /* @__PURE__ */ Symbol("events"), ur = /* @__PURE__ */ Symbol("propagation stopped at"), hl = /* @__PURE__ */ new Set(), Tr = /* @__PURE__ */ new Set();
function Te(e, t, n) {
  (t[kt] ?? (t[kt] = {}))[e] = n;
}
function tr(e) {
  for (var t = 0; t < e.length; t++)
    hl.add(e[t]);
  for (var n of Tr)
    n(e);
}
const On = /* @__PURE__ */ new Map();
function sa(e) {
  var t = /* @__PURE__ */ new Set(), n = (r) => {
    for (var i = 0; i < r.length; i++) {
      var l = r[i];
      if (!t.has(l)) {
        t.add(l);
        var s = la(l);
        for (const o of [e, document]) {
          var u = On.get(o);
          u === void 0 && (u = /* @__PURE__ */ new Map(), On.set(o, u));
          var a = u.get(l);
          a === void 0 ? (o.addEventListener(l, si, { passive: s }), u.set(l, 1)) : u.set(l, a + 1);
        }
      }
    }
  };
  return n(Kn(hl)), Tr.add(n), () => {
    for (var r of t)
      for (const s of [e, document]) {
        var i = (
          /** @type {Map<string, number>} */
          On.get(s)
        ), l = (
          /** @type {number} */
          i.get(r)
        );
        --l == 0 ? (s.removeEventListener(r, si), i.delete(r), i.size === 0 && On.delete(s)) : i.set(r, l);
      }
    Tr.delete(n);
  };
}
let fr = null, or = !1;
function si(e) {
  var t = this, n = e.cancelBubble;
  if (!(n && e[ur] === t)) {
    n || delete e[ur];
    var r = (
      /** @type {Node} */
      t.ownerDocument
    ), i = e.type, l = e.composedPath?.() || [], s = (
      /** @type {null | Element} */
      l[0] || e.target
    );
    fr = e, or || (or = !0, setTimeout(() => {
      or = !1, fr = null;
    }));
    var u = 0, a = fr === e && e[kt];
    if (a) {
      var o = l.indexOf(a);
      if (o !== -1 && (t === document || t === /** @type {any} */
      window)) {
        e[kt] = t;
        return;
      }
      var c = l.indexOf(t);
      if (c === -1)
        return;
      o <= c && (u = o);
    }
    if (s = /** @type {Element} */
    l[u] || e.target, s !== t) {
      vi(e, "currentTarget", {
        configurable: !0,
        get() {
          return s || r;
        }
      });
      var v = C, _ = D;
      Me(null), Be(null);
      try {
        for (var h, y = []; s !== null && s !== t; ) {
          try {
            var x = s[kt]?.[i];
            x != null && (!/** @type {any} */
            s.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
            // -> the target could not have been disabled because it emits the event in the first place
            e.target === s) && x.call(s, e);
          } catch (d) {
            h ? y.push(d) : h = d;
          }
          if (e.cancelBubble) {
            n || (e[ur] = t);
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
        e[kt] = t, delete e.currentTarget, Me(v), Be(_);
      }
    }
  }
}
const aa = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function ua(e) {
  return (
    /** @type {string} */
    aa?.createHTML(e) ?? e
  );
}
function fa(e) {
  var t = Ss("template");
  return Ds(t, ua(e.replaceAll("<!>", "<!---->"))), t.content;
}
function Ar(e, t) {
  var n = (
    /** @type {Effect} */
    D
  );
  n.nodes === null && (n.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function pe(e, t) {
  var n = (t & Fl) !== 0, r = (t & ql) !== 0, i, l = !e.startsWith("<!>");
  return () => {
    i === void 0 && (i = fa(l ? e : "<!>" + e), n || (i = /** @type {TemplateNode} */
    /* @__PURE__ */ dn(i)));
    var s = (
      /** @type {TemplateNode} */
      r || Fi ? Fs(i, !0) : Is(i, !0)
    );
    if (n) {
      var u = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ dn(s)
      ), a = (
        /** @type {TemplateNode} */
        ji(s)
      );
      Ar(u, a);
    } else
      Ar(s, s);
    return s;
  };
}
function oa() {
  var e = Jt(), t = Ts(""), n = Pt();
  return nt(e, t), nt(e, n), Ar(t, n), e;
}
function te(e, t) {
  e !== null && hn(
    e,
    /** @type {Node} */
    t
  );
}
function ca(e) {
  let t = 0, n = Rt(0), r;
  return () => {
    Bi() && (S(n), qr(() => (t === 0 && (r = En(() => e(() => $r(n)))), t += 1, () => {
      Xe(() => {
        t -= 1, t === 0 && (r?.(), r = void 0, $r(n));
      });
    })));
  };
}
var va = Ot | Zt;
function da(e, t, n, r) {
  new ha(e, t, n, r);
}
var xe, Lr, Se, St, ne, oe, se, ge, Ze, Tt, Gt, Ut, Pe, Qe, Yn, z, _a, pa, Nr, We, ga, Mr, In, Cr;
class ha {
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(t, n, r, i) {
    A(this, z);
    /** @type {Boundary | null} */
    W(this, "parent");
    W(this, "is_pending", !1);
    /**
     * API-level transformError transform function. Transforms errors before they reach the `failed` snippet.
     * Inherited from parent boundary, or defaults to identity.
     * @type {(error: unknown) => unknown}
     */
    W(this, "transform_error");
    /** @type {TemplateNode} */
    A(this, xe);
    /** @type {TemplateNode | null} */
    A(this, Lr, null);
    /** @type {BoundaryProps} */
    A(this, Se);
    /** @type {((anchor: Node) => void)} */
    A(this, St);
    /** @type {Effect} */
    A(this, ne);
    /** @type {Effect | null} */
    A(this, oe, null);
    /** @type {Effect | null} */
    A(this, se, null);
    /** @type {Effect | null} */
    A(this, ge, null);
    /** @type {DocumentFragment | null} */
    A(this, Ze, null);
    A(this, Tt, 0);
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
    A(this, Pe, /* @__PURE__ */ new Map());
    /**
     * A source containing the number of pending async deriveds/expressions.
     * Only created if `$effect.pending()` is used inside the boundary,
     * otherwise updating the source results in needless `Batch.ensure()`
     * calls followed by no-op flushes
     * @type {Source<number> | null}
     */
    A(this, Qe, null);
    A(this, Yn, ca(() => (M(this, Qe, Rt(f(this, Tt))), () => {
      M(this, Qe, null);
    })));
    M(this, xe, t), M(this, Se, n), M(this, St, (l) => {
      var s = (
        /** @type {Effect} */
        D
      );
      s.b = this, s.f |= mt, r(l);
    }), this.parent = /** @type {Effect} */
    D.b, this.transform_error = i ?? this.parent?.transform_error ?? ((l) => l), M(this, ne, $n(() => {
      b(this, z, Mr).call(this);
    }, va));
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
    if (t.is_fork && f(this, Pe).size > 0)
      return !1;
    for (const [n, r] of f(this, Pe))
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
      re(n, ee), t.push(n);
    f(this, Ut).length = 0, f(this, se) && Nt(f(this, se), () => {
      M(this, se, null);
    }), f(this, Ze) && (hn(f(this, xe), f(this, Ze)), M(this, Ze, null));
  }
  /**
   * @param {Effect} effect
   * @param {Batch} batch
   */
  increment(t, n) {
    var r = f(this, Pe).get(n);
    r === void 0 && f(this, Pe).set(n, r = /* @__PURE__ */ new Map());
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
      f(this, Pe).get(n)
    ), i = (
      /** @type {number} */
      r.get(t)
    );
    i === 1 ? (r.delete(t), r.size === 0 && f(this, Pe).delete(n), Xe(() => {
      this.is_pending && !b(this, z, We).call(this) && ct.ensure().schedule(f(this, ne), X);
    })) : r.set(t, i - 1);
  }
  /**
   * Update the source that powers `$effect.pending()` inside this boundary.
   * Do not call from inside the class
   * @param {1 | -1} d
   */
  update_effect_pending(t) {
    M(this, Tt, f(this, Tt) + t), !(!f(this, Qe) || f(this, Gt)) && (M(this, Gt, !0), Xe(() => {
      M(this, Gt, !1), f(this, Qe) && Hn(f(this, Qe), f(this, Tt));
    }));
  }
  get_effect_pending() {
    return f(this, Yn).call(this), S(
      /** @type {Source<number>} */
      f(this, Qe)
    );
  }
  /** @param {unknown} error */
  error(t) {
    if (t === pi || !f(this, Se).onerror && !f(this, Se).failed)
      throw t;
    T?.is_fork ? (f(this, oe) && T.skip_effect(f(this, oe)), f(this, se) && T.skip_effect(f(this, se)), f(this, ge) && T.skip_effect(f(this, ge)), T.oncommit(() => {
      b(this, z, We).call(this) || b(this, z, Cr).call(this, t);
    })) : b(this, z, Cr).call(this, t);
  }
}
xe = new WeakMap(), Lr = new WeakMap(), Se = new WeakMap(), St = new WeakMap(), ne = new WeakMap(), oe = new WeakMap(), se = new WeakMap(), ge = new WeakMap(), Ze = new WeakMap(), Tt = new WeakMap(), Gt = new WeakMap(), Ut = new WeakMap(), Pe = new WeakMap(), Qe = new WeakMap(), Yn = new WeakMap(), z = new WeakSet(), _a = function() {
  try {
    M(this, oe, we(() => f(this, St).call(this, f(this, xe))));
  } catch (t) {
    this.error(t);
  }
}, /**
 * @param {unknown} error The deserialized error from the server's hydration comment
 */
pa = function(t) {
  const n = f(this, Se).failed, { reset: r, invoke_onerror: i } = b(this, z, Nr).call(this, t);
  Xe(i), n && M(this, ge, we(() => {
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
Nr = function(t) {
  var n = !1, r = !1;
  const i = () => {
    if (!b(this, z, We).call(this)) {
      if (n) {
        Vl();
        return;
      }
      n = !0, r && $l(), f(this, ge) !== null && Nt(f(this, ge), () => {
        M(this, ge, null);
      }), b(this, z, In).call(this, () => {
        b(this, z, Mr).call(this);
      });
    }
  };
  return { reset: i, invoke_onerror: () => {
    if (!b(this, z, We).call(this))
      try {
        r = !0, f(this, Se).onerror?.(t, i), r = !1;
      } catch (s) {
        Ue(s, f(this, ne) && f(this, ne).parent);
      }
  } };
}, We = function() {
  return (f(this, ne).f & (G | Fn)) !== 0;
}, ga = function() {
  const t = f(this, Se).pending;
  t && (this.is_pending = !0, M(this, se, we(() => t(f(this, xe)))), Xe(() => {
    if (!b(this, z, We).call(this)) {
      var n = M(this, Ze, Jt()), r = Pt();
      nt(n, r), M(this, oe, b(this, z, In).call(this, () => {
        try {
          return we(() => f(this, St).call(this, r));
        } catch (i) {
          try {
            this.error(i);
          } catch (l) {
            Ue(l, f(this, ne).parent);
          }
          return null;
        }
      })), f(this, oe) !== null && f(this, Pe).size === 0 && (this.is_pending = !1, hn(f(this, xe), n), M(this, Ze, null), Nt(
        /** @type {Effect} */
        f(this, se),
        () => {
          M(this, se, null);
        }
      ));
    }
  }));
}, Mr = function() {
  try {
    if (this.is_pending = this.has_pending_snippet(), M(this, Tt, 0), M(this, oe, we(() => {
      f(this, St).call(this, f(this, xe));
    })), f(this, Pe).size === 0)
      this.is_pending = !1;
    else {
      const n = f(this, Se).pending;
      if (n) {
        var t = M(this, Ze, Jt());
        Hr(f(this, oe), t), M(this, se, we(() => n(f(this, xe))));
      }
    }
  } catch (n) {
    this.error(n);
  }
}, /**
 * @template T
 * @param {() => T} fn
 */
In = function(t) {
  var n = D, r = C, i = ue;
  Be(f(this, ne)), Me(f(this, ne)), Bt(f(this, ne).ctx);
  try {
    return ct.ensure(), t();
  } finally {
    Be(n), Me(r), Bt(i);
  }
}, /**
 * @param {unknown} error
 */
Cr = function(t) {
  f(this, oe) && (_e(f(this, oe)), M(this, oe, null)), f(this, se) && (_e(f(this, se)), M(this, se, null)), f(this, ge) && (_e(f(this, ge)), M(this, ge, null));
  let n = f(this, Se).failed;
  const r = (i) => {
    if (b(this, z, We).call(this)) return;
    const { reset: l, invoke_onerror: s } = b(this, z, Nr).call(this, i);
    s(), n && !b(this, z, We).call(this) && M(this, ge, b(this, z, In).call(this, () => {
      try {
        return we(() => {
          var u = (
            /** @type {Effect} */
            D
          );
          u.b = this, u.f |= mt, n(
            f(this, xe),
            () => i,
            () => l
          );
        });
      } catch (u) {
        return Ue(
          u,
          /** @type {Effect} */
          f(this, ne).parent
        ), null;
      }
    }));
  };
  Xe(() => {
    if (!b(this, z, We).call(this)) {
      var i;
      try {
        i = this.transform_error(t);
      } catch (l) {
        Ue(l, f(this, ne) && f(this, ne).parent);
        return;
      }
      i !== null && typeof i == "object" && typeof /** @type {any} */
      i.then == "function" ? i.then(
        r,
        /** @param {unknown} e */
        (l) => Ue(l, f(this, ne) && f(this, ne).parent)
      ) : r(i);
    }
  });
};
function qe(e, t) {
  var n = t == null ? "" : typeof t == "object" ? `${t}` : t;
  n !== /** @type {any} */
  (e[en] ?? (e[en] = Ui(e))) && (e[en] = n, Os(e, `${n}`));
}
function ma(e, t) {
  return wa(e, t);
}
function wa(e, t) {
  return ba(e, t);
}
function ba(e, { target: t, anchor: n, props: r = {}, events: i, context: l, intro: s = !0, transformError: u, renderer: a }) {
  var o = void 0, c = Gs(() => {
    var v = n ?? /** @type {Text} */
    nt(
      /** @type {Node} */
      t,
      Pt()
    );
    da(
      /** @type {TemplateNode} */
      v,
      {
        pending: () => {
        }
      },
      (h) => {
        Qt({});
        var y = (
          /** @type {ComponentContext} */
          ue
        );
        l && (y.c = l), i && (r.$$events = i), o = e(h, r) || bi(), Xt();
      },
      u
    );
    var _ = a ? null : sa(
      /** @type {EventTarget} */
      t
    );
    return () => {
      if (_?.(), v !== n) {
        var h = Vi(
          /** @type {Node} */
          v
        );
        h && Cs(
          h,
          /** @type {ChildNode} */
          v
        );
      }
    };
  });
  return Or.set(o, c), o;
}
let Or = /* @__PURE__ */ new WeakMap();
function ya(e, t) {
  const n = Or.get(e);
  return n ? (Or.delete(e), n(t)) : Promise.resolve();
}
var Ve, Ge, Le, At, mn, Jn, wn, bn;
class ka {
  /**
   * @param {TemplateNode} anchor
   * @param {boolean} transition
   */
  constructor(t, n = !0) {
    /** @type {TemplateNode} */
    W(this, "anchor");
    /** @type {Map<Batch, Key>} */
    A(this, Ve, /* @__PURE__ */ new Map());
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
    A(this, Le, /* @__PURE__ */ new Map());
    /**
     * Keys of effects that are currently outroing
     * @type {Set<Key>}
     */
    A(this, At, /* @__PURE__ */ new Set());
    /**
     * Whether to pause (i.e. outro) on change, or destroy immediately.
     * This is necessary for `<svelte:element>`
     */
    A(this, mn, !0);
    /**
     * The renderer that was active when this BranchManager was created.
     * Needed so that #commit can push the correct renderer when doing DOM operations
     * outside of an effect context (e.g. as a batch commit callback).
     * @type {Renderer | null}
     */
    A(this, Jn, null);
    /**
     * @param {Batch} batch
     */
    A(this, wn, (t) => {
      if (f(this, Ve).has(t)) {
        var n = (
          /** @type {Key} */
          f(this, Ve).get(t)
        ), r = f(this, Ge).get(n);
        if (r)
          jn(r), f(this, At).delete(n);
        else {
          var i = f(this, Le).get(n);
          i && (jn(i.effect), f(this, Ge).set(n, i.effect), f(this, Le).delete(n), Gi(
            /** @type {ChildNode} */
            ji(i.fragment)
          ), hn(this.anchor, i.fragment), r = i.effect, r.f &= ~ae);
        }
        f(this, bn).call(this, t);
        for (const [l, s] of f(this, Ge)) {
          if (l === n || f(this, At).has(l)) continue;
          const u = () => {
            if (Array.from(f(this, Ve).values()).includes(l)) {
              var o = Jt();
              Hr(s, o), nt(o, Pt()), f(this, Le).set(l, { effect: s, fragment: o });
            } else
              _e(s);
            f(this, At).delete(l), f(this, Ge).delete(l);
          };
          f(this, mn) || !r ? (f(this, At).add(l), Nt(s, u, !1)) : u();
        }
      }
    });
    /**
     * @param {Batch} batch
     */
    A(this, bn, (t) => {
      for (const r of f(this, Ve).keys())
        (r === t || !r.linked) && f(this, Ve).delete(r);
      const n = Array.from(f(this, Ve).values());
      for (const [r, i] of f(this, Le))
        n.includes(r) || (_e(i.effect), f(this, Le).delete(r));
    });
    this.anchor = t, M(this, mn, n), M(this, Jn, ki);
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
    ), i = Hi();
    if (n && !f(this, Ge).has(t) && !f(this, Le).has(t))
      if (i) {
        var l = Jt(), s = Pt();
        nt(l, s);
        var u = we(() => n(s));
        u.f |= ae, r.unskip_new_effect(u), f(this, Le).set(t, { effect: u, fragment: l });
      } else
        f(this, Ge).set(
          t,
          we(() => n(this.anchor))
        );
    if (f(this, Ve).set(r, t), i) {
      for (const [a, o] of f(this, Ge))
        a === t ? r.unskip_effect(o) : r.skip_effect(o);
      for (const [a, o] of f(this, Le))
        a === t ? r.unskip_effect(o.effect) : r.skip_effect(o.effect);
      r.oncommit(f(this, wn)), r.ondiscard(f(this, bn));
    } else
      f(this, wn).call(this, r);
  }
}
Ve = new WeakMap(), Ge = new WeakMap(), Le = new WeakMap(), At = new WeakMap(), mn = new WeakMap(), Jn = new WeakMap(), wn = new WeakMap(), bn = new WeakMap();
function Rr(e, t, n = !1) {
  var r = new ka(e), i = n ? Ot : 0;
  function l(s, u) {
    r.ensure(s, u);
  }
  $n(() => {
    var s = !1;
    t((u, a = 0) => {
      s = !0, l(a, u);
    }), s || l(-1, null);
  }, i);
}
function Ft(e, t) {
  return t;
}
function Ea(e, t, n) {
  for (var r = [], i = t.length, l, s = 0; s < i; s++) {
    let c = t[s];
    Nt(
      c,
      () => {
        if (l) {
          if (l.pending.delete(c), l.done.add(c), l.pending.size === 0) {
            var v = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            Pr(e, Kn(l.done)), v.delete(l), v.size === 0 && (e.outrogroups = null);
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
        Vi(a)
      );
      xs(o), nt(o, a), e.items.clear();
    }
    Pr(e, t, !u);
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
function _l(e) {
  var t = /* @__PURE__ */ new Set();
  for (const n of e.pending.values())
    for (const r of n)
      t.add(
        /** @type {EachItem} */
        e.items.get(r).e
      );
  return t;
}
function Pr(e, t, n = !0) {
  for (var r = e.pending.size > 0 ? _l(e) : void 0, i = 0; i < t.length; i++) {
    var l = t[i];
    if (r?.has(l)) {
      l.f |= ae;
      const s = Jt();
      Hr(l, s), l !== e.effect.last && (Ce(e, l.prev, l.next), Ce(e, e.effect.last, l), Ce(e, l, null));
    } else
      _e(t[i], n);
  }
}
function xa(e, t) {
  if (e.outrogroups !== null) {
    for (const n of e.outrogroups)
      if (n.pending.has(t) || n.done.has(t)) return !0;
  }
  return !1;
}
var ai = /* @__PURE__ */ new WeakMap(), ui = {};
function fi() {
  var e = ai.get(ui);
  if (e) return e;
  var t = Pt();
  return ai.set(ui, t), t;
}
function $e(e, t, n, r, i, l = null) {
  var s = e, u = /* @__PURE__ */ new Map(), a = (t & _i) !== 0;
  if (a) {
    var o = (
      /** @type {Element} */
      e
    );
    s = /** @type {Text} */
    nt(o, Pt());
  }
  var c = null, v = /* @__PURE__ */ fs(() => {
    var q = n();
    return (
      /** @type {V[]} */
      Wn(q) ? q : q == null ? [] : Kn(q)
    );
  }), _ = /* @__PURE__ */ new Map(), h = !0;
  function y(q) {
    if ((I.effect.f & G) === 0) {
      I.pending.delete(q);
      var O = S(v);
      I.fallback = c, Sa(I, O, s, t, r), c !== null && (O.length === 0 ? (c.f & ae) === 0 ? jn(c) : (c.f ^= ae, sn(c, null, s)) : Nt(c, () => {
        c = null;
      })), d();
    }
  }
  function x(q) {
    I.pending.delete(q), (I.effect.f & G) === 0 && d();
  }
  function d() {
    for (var q, O = I.effect.last; O !== null; ) {
      var R = O.prev;
      if ((O.f & ke) !== 0 && O !== c) {
        if ((O.f & ae) === 0) break;
        q ?? (q = _l(I)), !q.has(O) && !xa(I, O) && _e(O);
      }
      O = R;
    }
  }
  var g = $n(() => {
    for (var q = (
      /** @type {V[]} */
      S(v)
    ), O = q.length, R = /* @__PURE__ */ new Set(), H = (
      /** @type {Batch} */
      T
    ), p = Hi(), E = 0; E < O; E += 1) {
      var k = q[E], V = r(k, E), Y = h ? null : u.get(V);
      Y ? (Y.v && Hn(Y.v, k), Y.i && Hn(Y.i, E), p && H.unskip_effect(Y.e)) : (Y = Ta(
        u,
        h ? s : fi(),
        k,
        V,
        E,
        i,
        t,
        n
      ), h || (Y.e.f |= ae, p && H.unskip_new_effect(Y.e)), u.set(V, Y)), R.add(V);
    }
    if (O === 0 && l && !c && (h ? c = we(() => l(s)) : (c = we(() => l(fi())), c.f |= ae, p && H.unskip_new_effect(c))), p && c !== null && (O === 0 ? H.unskip_effect(c) : H.skip_effect(c)), O > R.size && Bl(), !h)
      if (_.set(H, R), p) {
        for (const [dt, it] of u)
          R.has(dt) || H.skip_effect(it.e);
        H.oncommit(y), H.ondiscard(x);
      } else
        y(H);
    S(v);
  }), I = { effect: g, flags: t, items: u, pending: _, outrogroups: null, fallback: c };
  h = !1;
}
function $t(e) {
  for (; e !== null && (e.f & ke) === 0; )
    e = e.next;
  return e;
}
function Sa(e, t, n, r, i) {
  var l = (r & Dl) !== 0, s = t.length, u = e.items, a = $t(e.effect.first), o, c = null, v, _ = [], h = [], y, x, d, g;
  if (l)
    for (g = 0; g < s; g += 1)
      y = t[g], x = i(y, g), d = /** @type {EachItem} */
      u.get(x).e, (d.f & ae) === 0 && (d.nodes?.a?.measure(), (v ?? (v = /* @__PURE__ */ new Set())).add(d));
  for (g = 0; g < s; g += 1) {
    if (y = t[g], x = i(y, g), d = /** @type {EachItem} */
    u.get(x).e, e.outrogroups !== null)
      for (const V of e.outrogroups)
        V.pending.delete(d), V.done.delete(d);
    if ((d.f & ie) !== 0 && (jn(d), l && (d.nodes?.a?.unfix(), (v ?? (v = /* @__PURE__ */ new Set())).delete(d))), (d.f & ae) !== 0)
      if (d.f ^= ae, d === a)
        sn(d, null, n);
      else {
        var I = c ? c.next : a;
        d === e.effect.last && (e.effect.last = d.prev), d.prev && (d.prev.next = d.next), d.next && (d.next.prev = d.prev), Ce(e, c, d), Ce(e, d, I), sn(d, I, n), c = d, _ = [], h = [], a = $t(c.next);
        continue;
      }
    if (d !== a) {
      if (o !== void 0 && o.has(d)) {
        if (_.length < h.length) {
          var q = h[0], O;
          c = q.prev;
          var R = _[0], H = _[_.length - 1];
          for (O = 0; O < _.length; O += 1)
            sn(_[O], q, n);
          for (O = 0; O < h.length; O += 1)
            o.delete(h[O]);
          Ce(e, R.prev, H.next), Ce(e, c, R), Ce(e, H, q), a = q, c = H, g -= 1, _ = [], h = [];
        } else
          o.delete(d), sn(d, a, n), Ce(e, d.prev, d.next), Ce(e, d, c === null ? e.effect.first : c.next), Ce(e, c, d), c = d;
        continue;
      }
      for (_ = [], h = []; a !== null && a !== d; )
        (o ?? (o = /* @__PURE__ */ new Set())).add(a), h.push(a), a = $t(a.next);
      if (a === null)
        continue;
    }
    (d.f & ae) === 0 && _.push(d), c = d, a = $t(d.next);
  }
  if (e.outrogroups !== null) {
    for (const V of e.outrogroups)
      V.pending.size === 0 && (Pr(e, Kn(V.done)), e.outrogroups?.delete(V));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (a !== null || o !== void 0) {
    var p = [];
    if (o !== void 0)
      for (d of o)
        (d.f & ie) === 0 && p.push(d);
    for (; a !== null; )
      (a.f & ie) === 0 && a !== e.fallback && p.push(a), a = $t(a.next);
    var E = p.length;
    if (E > 0) {
      var k = (r & _i) !== 0 && s === 0 ? n : null;
      if (l) {
        for (g = 0; g < E; g += 1)
          p[g].nodes?.a?.measure();
        for (g = 0; g < E; g += 1)
          p[g].nodes?.a?.fix();
      }
      Ea(e, p, k);
    }
  }
  l && Xe(() => {
    if (v !== void 0)
      for (d of v)
        d.nodes?.a?.apply();
  });
}
function Ta(e, t, n, r, i, l, s, u) {
  var a = (s & Pl) !== 0 ? (s & Il) === 0 ? /* @__PURE__ */ bs(n, !1, !1) : Rt(n) : null, o = (s & Ll) !== 0 ? Rt(i) : null;
  return {
    v: a,
    i: o,
    e: we(() => (l(t, a ?? n, o ?? i, u), () => {
      e.delete(r);
    }))
  };
}
function sn(e, t, n) {
  if (e.nodes)
    for (var r = e.nodes.start, i = e.nodes.end, l = t && (t.f & ae) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : n; r !== null; ) {
      var s = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ kn(r)
      );
      if (hn(l, r), r === i)
        return;
      r = s;
    }
}
function Ce(e, t, n) {
  t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
function Aa(e, t) {
  t ? Ls(e, "selected") || As(e, "selected", "") : Ps(e, "selected");
}
function Na(e, t) {
  var n = e.__defaultValue, r = e.multiple, i = r ? n ?? [] : null;
  if (!(r && !Wn(i))) {
    e.selectedIndex;
    for (var l of e.options) {
      var s = Ht(l);
      Aa(
        l,
        r ? (
          /** @type {any[]} */
          i.includes(s)
        ) : Ii(s, n)
      );
    }
  }
}
function pl(e, t, n = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!Wn(t))
      return jl();
    for (var r of e.options)
      r.selected = t.includes(Ht(r));
    return;
  }
  for (r of e.options) {
    var i = Ht(r);
    if (Ii(i, t)) {
      r.selected = !0;
      return;
    }
  }
  (!n || t !== void 0) && (e.selectedIndex = -1);
}
function qt(e) {
  var t = new MutationObserver((n) => {
    n.every(Ma) || ("__defaultValue" in e && Na(e), "__value" in e && pl(e, e.__value));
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
  }), Yi(() => {
    t.disconnect();
  });
}
function zt(e, t, n = t) {
  var r = /* @__PURE__ */ new WeakSet(), i = !0;
  jr(e, "change", (l) => {
    var s = l ? "[selected]" : ":checked", u;
    if (e.multiple)
      u = [].map.call(e.querySelectorAll(s), Ht);
    else {
      var a = e.querySelector(s) ?? // will fall back to first non-disabled option if no option is selected
      e.querySelector("option:not([disabled])");
      u = a && Ht(a);
    }
    n(u), e.__value = u, T !== null && r.add(T);
  }), Us(() => {
    var l = t();
    if (!(e === document.activeElement && r.has(
      /** @type {Batch} */
      U
    ))) {
      if (pl(e, l, i), i && l === void 0) {
        var s = e.querySelector(":checked");
        s !== null && (l = Ht(s), n(l));
      }
      e.__value = l, i = !1;
    }
  });
}
function Ht(e) {
  return "__value" in e ? e.__value : e.value;
}
function Ma(e) {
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
const Ca = /* @__PURE__ */ Symbol("is custom element"), Oa = /* @__PURE__ */ Symbol("is html");
function Ra(e, t) {
  var n = Pa(e);
  n.checked !== (n.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && Rs(e, t);
}
function Pa(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[Rn] ?? (e[Rn] = {
      [Ca]: Ms(e).includes("-"),
      [Oa]: e.namespaceURI === zl
    })
  );
}
function ve(e, t, n = t) {
  var r = /* @__PURE__ */ new WeakSet();
  jr(e, "input", async (i) => {
    var l = i ? e.defaultValue : e.value;
    if (l = cr(e) ? vr(l) : l, n(l), T !== null && r.add(T), await na(), l !== (l = t())) {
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
  En(t) == null && e.value && (n(cr(e) ? vr(e.value) : e.value), T !== null && r.add(T)), qr(() => {
    var i = t();
    e === document.activeElement && r.has(
      /** @type {Batch} */
      U
    ) || cr(e) && i === vr(e.value) || e.type === "date" && !i && !e.value || i !== e.value && (e.value = i ?? "");
  });
}
function La(e, t, n = t) {
  jr(e, "change", (r) => {
    var i = r ? e.defaultChecked : e.checked;
    n(i);
  }), // If we are hydrating and the value has since changed,
  // then use the update value from the input instead.
  // If defaultChecked is set, then checked == defaultChecked
  En(t) == null && n(e.checked), qr(() => {
    var r = t();
    e.checked = !!r;
  });
}
function cr(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function vr(e) {
  return e === "" ? null : +e;
}
function gl(e, t, n, r) {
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
  var a = !1, o = /* @__PURE__ */ Zn(() => (a = !1, u())), c = (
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
      return Ye && a || (c.f & G) !== 0 ? o.v : S(o);
    })
  );
}
function Da(e) {
  ue === null && Ul(), Vs(() => {
    const t = En(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
Es();
const Ia = "5";
var ci;
typeof window < "u" && ((ci = globalThis.__svelte ?? (globalThis.__svelte = {})).v ?? (ci.v = /* @__PURE__ */ new Set())).add(Ia);
var oi = /* @__PURE__ */ pe("<option> </option>"), Fa = /* @__PURE__ */ pe('<details class="te-sec" open=""><summary>Page</summary> <div class="te-grid"><label class="te-field"><span>Title</span> <input type="text" placeholder="Tessera"/></label> <label class="te-field"><span>Tagline</span> <input type="text" placeholder="Self-hosted services, one tile each"/></label> <label class="te-field"><span>Theme</span> <select></select></label> <label class="te-field"><span>Density</span> <select></select></label> <label class="te-field"><span>Accent</span> <input type="color"/></label> <label class="te-field"><span>Columns (0 = auto)</span> <input type="number" min="0" max="12"/></label> <label class="te-field"><span>Status refresh (s, 0 = off)</span> <input type="number" min="0" max="3600"/></label> <label class="te-field te-field--check"><span>Reachability dots</span> <input type="checkbox"/></label></div></details>');
function qa(e, t) {
  Qt(t, !0);
  let n = gl(t, "cfg");
  var r = Fa(), i = m(N(r), 2), l = N(i), s = m(N(l), 2), u = m(l, 2), a = m(N(u), 2), o = m(u, 2), c = m(N(o), 2);
  $e(c, 21, () => t.meta?.theme_modes ?? ["auto", "dark", "light"], Ft, (R, H) => {
    var p = oi(), E = Ie(p, !0), k = {};
    be(() => {
      qe(E, S(H)), k !== (k = S(H)) && (p.value = (p.__value = k) ?? "");
    }), te(R, p);
  }), qt(c);
  var v = m(o, 2), _ = m(N(v), 2);
  $e(_, 21, () => t.meta?.densities ?? ["comfortable", "compact"], Ft, (R, H) => {
    var p = oi(), E = Ie(p, !0), k = {};
    be(() => {
      qe(E, S(H)), k !== (k = S(H)) && (p.value = (p.__value = k) ?? "");
    }), te(R, p);
  }), qt(_);
  var h = m(v, 2), y = m(N(h), 2), x = m(h, 2), d = m(N(x), 2), g = m(x, 2), I = m(N(g), 2), q = m(g, 2), O = m(N(q), 2);
  ve(s, () => n().title, (R) => n().title = R), ve(a, () => n().tagline, (R) => n().tagline = R), zt(c, () => n().theme.mode, (R) => n().theme.mode = R), zt(_, () => n().theme.density, (R) => n().theme.density = R), ve(y, () => n().theme.accent, (R) => n().theme.accent = R), ve(d, () => n().layout.columns, (R) => n().layout.columns = R), ve(I, () => n().refresh_seconds, (R) => n().refresh_seconds = R), La(O, () => n().show_status, (R) => n().show_status = R), te(e, r), Xt();
}
var za = /* @__PURE__ */ pe('<div class="te-row"><input type="text" placeholder="id" aria-label="Group id"/> <input type="text" placeholder="Name" aria-label="Group name"/> <input type="text" placeholder="Description (optional)" aria-label="Group description"/> <button class="btn btn--ghost" type="button">Remove</button></div>'), Ha = /* @__PURE__ */ pe('<details class="te-sec"><summary>Groups <span class="te-count"> </span></summary> <!> <button class="btn btn--ghost te-add" type="button">Add group</button></details>');
function ja(e, t) {
  Qt(t, !0);
  function n() {
    t.cfg.groups.push({ id: "", name: "New group", description: "" });
  }
  function r(c) {
    const [v] = t.cfg.groups.splice(c, 1);
    if (v)
      for (const _ of t.cfg.services)
        _.group === v.id && (_.group = "");
  }
  var i = Ha(), l = N(i), s = m(N(l)), u = Ie(s, !0), a = m(l, 2);
  $e(a, 18, () => t.cfg.groups, (c) => c, (c, v, _) => {
    var h = za(), y = N(h), x = m(y, 2), d = m(x, 2), g = m(d, 2);
    ve(y, () => v.id, (I) => v.id = I), ve(x, () => v.name, (I) => v.name = I), ve(d, () => v.description, (I) => v.description = I), Te("click", g, () => r(S(_))), te(c, h);
  });
  var o = m(a, 2);
  be(() => qe(u, t.cfg.groups.length)), Te("click", o, n), te(e, i), Xt();
}
tr(["click"]);
var dr = /* @__PURE__ */ pe("<option> </option>"), Va = /* @__PURE__ */ pe('<div class="te-row te-row--ep"><select aria-label="Endpoint kind"></select> <input type="text" placeholder="Label" aria-label="Endpoint label"/> <input class="te-grow" type="text" placeholder="http://192.168.1.10:8080 or https://name.example.com" aria-label="Endpoint URL"/> <input type="text" placeholder="health path (optional)" aria-label="Probe URL"/> <button class="btn btn--ghost" type="button">Remove</button></div>'), Ga = /* @__PURE__ */ pe('<button class="btn btn--ghost" type="button"> </button>'), Ua = /* @__PURE__ */ pe(`<div class="te-card"><div class="te-card__head"><input class="te-card__name" type="text" placeholder="Service name"/> <button class="btn btn--ghost" type="button">Remove</button></div> <div class="te-grid"><label class="te-field"><span>Icon</span> <select></select></label> <label class="te-field"><span>Group</span> <select><option>(none)</option><!></select></label> <label class="te-field te-field--wide"><span>Description</span> <input type="text" placeholder="What it is, in one line"/></label></div> <div class="te-eps"><span class="te-eps__label">Endpoints</span> <!> <div class="te-chips"></div></div> <details class="te-sec te-sec--inner"><summary>Health check</summary> <div class="te-grid"><label class="te-field te-field--check"><input type="checkbox"/> <span>Probe this service</span></label> <label class="te-field"><span>Method</span> <select><option>HEAD, then GET</option><option>HEAD</option><option>GET</option></select></label> <label class="te-field"><span>Timeout (ms, 0 = default)</span> <input type="number" min="0" max="30000"/></label></div> <p class="te-hint">Without a status list, anything below 500 counts as alive: a login wall is still a running
			service. Leave all of this empty to use the defaults. Turn the probe off for a service that
			is down on purpose, such as one that scales to zero when idle.</p></details></div>`);
function Ba(e, t) {
  Qt(t, !0);
  let n = gl(t, "svc");
  const r = [
    { kind: "lan", label: "LAN" },
    { kind: "mesh", label: "Mesh" },
    { kind: "public", label: "Public" }
  ];
  function i(P) {
    n().endpoints.push({
      kind: P,
      label: P === "public" ? "Public" : P.toUpperCase(),
      url: ""
    });
  }
  function l(P) {
    return n().endpoints.some((j) => j.kind === P);
  }
  var s = Ua(), u = N(s), a = N(u), o = m(a, 2), c = m(u, 2), v = N(c), _ = m(N(v), 2);
  $e(_, 21, () => t.meta?.icons ?? [], Ft, (P, j) => {
    var Q = dr(), je = Ie(Q, !0), J = {};
    be(() => {
      qe(je, S(j)), J !== (J = S(j)) && (Q.value = (Q.__value = J) ?? "");
    }), te(P, Q);
  }), qt(_);
  var h = m(v, 2), y = m(N(h), 2), x = N(y);
  x.value = x.__value = "";
  var d = m(x);
  $e(d, 17, () => t.cfg.groups, Ft, (P, j) => {
    var Q = dr(), je = Ie(Q, !0), J = {};
    be(() => {
      qe(je, S(j).name || S(j).id), J !== (J = S(j).id) && (Q.value = (Q.__value = J) ?? "");
    }), te(P, Q);
  }), qt(y);
  var g = m(h, 2), I = m(N(g), 2), q = m(c, 2), O = m(N(q), 2);
  $e(O, 18, () => n().endpoints, (P) => P, (P, j, Q) => {
    var je = Va(), J = N(je);
    $e(J, 21, () => r, Ft, (Je, Wr) => {
      var An = dr(), wl = Ie(An, !0), rr = {};
      be(() => {
        qe(wl, S(Wr).label), rr !== (rr = S(Wr).kind) && (An.value = (An.__value = rr) ?? "");
      }), te(Je, An);
    }), qt(J);
    var ht = m(J, 2), lt = m(ht, 2), Lt = m(lt, 2), Tn = m(Lt, 2);
    be(() => Tn.disabled = n().endpoints.length === 1), zt(J, () => j.kind, (Je) => j.kind = Je), ve(ht, () => j.label, (Je) => j.label = Je), ve(lt, () => j.url, (Je) => j.url = Je), ve(Lt, () => j.probe, (Je) => j.probe = Je), Te("click", Tn, () => n().endpoints.splice(S(Q), 1)), te(P, je);
  });
  var R = m(O, 2);
  $e(R, 21, () => r, Ft, (P, j) => {
    var Q = oa(), je = xr(Q);
    {
      var J = (lt) => {
        var Lt = Ga(), Tn = Ie(Lt);
        be(() => qe(Tn, `+ ${S(j).label ?? ""}`)), Te("click", Lt, () => i(S(j).kind)), te(lt, Lt);
      }, ht = /* @__PURE__ */ us(() => !l(S(j).kind));
      Rr(je, (lt) => {
        S(ht) && lt(J);
      });
    }
    te(P, Q);
  });
  var H = m(q, 2), p = m(N(H), 2), E = N(p), k = N(E), V = m(E, 2), Y = m(N(V), 2), dt = N(Y);
  dt.value = dt.__value = "";
  var it = m(dt);
  it.value = it.__value = "HEAD";
  var xn = m(it);
  xn.value = xn.__value = "GET", qt(Y);
  var nr = m(V, 2), Sn = m(N(nr), 2);
  be(() => Ra(k, n().health.enabled !== !1)), ve(a, () => n().name, (P) => n().name = P), Te("click", o, function(...P) {
    t.onremove?.apply(this, P);
  }), zt(_, () => n().icon, (P) => n().icon = P), zt(y, () => n().group, (P) => n().group = P), ve(I, () => n().description, (P) => n().description = P), Te("change", k, (P) => n().health.enabled = P.currentTarget.checked ? void 0 : !1), zt(Y, () => n().health.method, (P) => n().health.method = P), ve(Sn, () => n().health.timeout_ms, (P) => n().health.timeout_ms = P), te(e, s), Xt();
}
tr(["click", "change"]);
var Ya = /* @__PURE__ */ pe('<details class="te-sec" open=""><summary>Services <span class="te-count"> </span></summary> <!> <button class="btn btn--ghost te-add" type="button">Add service</button></details>');
function Ja(e, t) {
  Qt(t, !0);
  var n = Ya(), r = N(n), i = m(N(r)), l = Ie(i, !0), s = m(r, 2);
  $e(s, 18, () => t.cfg.services, (a) => a, (a, o, c) => {
    Ba(a, {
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
  var u = m(s, 2);
  be(() => qe(l, t.cfg.services.length)), Te("click", u, function(...a) {
    t.onadd?.apply(this, a);
  }), te(e, n), Xt();
}
tr(["click"]);
var Wa = /* @__PURE__ */ pe('<p class="te-error"> </p>'), Ka = /* @__PURE__ */ pe('<p class="te-sub">Loading…</p>'), Za = /* @__PURE__ */ pe('<p class="te-error" role="alert"> </p>'), Qa = /* @__PURE__ */ pe('<div class="te-body"><!> <!> <!></div> <!> <footer class="te-foot"><label class="btn btn--ghost te-file">Import JSON <input type="file" accept="application/json,.json" hidden=""/></label> <a class="btn btn--ghost" href="/config.json" download="tessera.json">Export</a> <a class="btn btn--ghost" href="/api/config" target="_blank" rel="noreferrer">View JSON</a> <span class="te-grow"></span> <button class="btn" type="button">Cancel</button> <button class="btn btn--primary" type="button"> </button></footer>', 1), Xa = /* @__PURE__ */ pe(
  `<div class="te-backdrop" role="presentation"></div> <div class="te-panel" role="dialog" aria-modal="true" aria-label="Edit dashboard"><header class="te-head"><div><h2>Edit dashboard</h2> <p class="te-sub">Saved to the server as JSON. The file can also be edited outside the browser and is picked
				up on the next save.</p></div> <button class="btn btn--ghost" type="button" aria-label="Close">Close</button></header> <!></div>`,
  1
);
function $a(e, t) {
  Qt(t, !0);
  let n = /* @__PURE__ */ me(null), r = /* @__PURE__ */ me(null), i = /* @__PURE__ */ me(""), l = /* @__PURE__ */ me(""), s = /* @__PURE__ */ me(!1);
  Da(u);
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
      E.tags ?? (E.tags = []), E.endpoints ?? (E.endpoints = []), E.health ?? (E.health = { enabled: !0, method: "", timeout_ms: 0, expect_status: [] });
      for (const k of E.endpoints) k.probe ?? (k.probe = "");
    }
    return p.groups ?? (p.groups = []), p;
  }
  function o(p) {
    const E = JSON.parse(JSON.stringify(p));
    for (const k of E.services) {
      (!k.health || k.health.enabled !== !1 && !k.health.method && !k.health.timeout_ms && !k.health.expect_status?.length) && delete k.health;
      for (const V of k.endpoints)
        V.probe || delete V.probe, V.label || delete V.label;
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
  var y = Xa(), x = xr(y), d = m(x, 2), g = N(d), I = m(N(g), 2), q = m(g, 2);
  {
    var O = (p) => {
      var E = Wa(), k = Ie(E);
      be(() => qe(k, `Could not load the config: ${S(i) ?? ""}`)), te(p, E);
    }, R = (p) => {
      var E = Ka();
      te(p, E);
    }, H = (p) => {
      var E = Qa(), k = xr(E), V = N(k);
      qa(V, {
        get cfg() {
          return S(n);
        },
        get meta() {
          return S(r);
        }
      });
      var Y = m(V, 2);
      ja(Y, {
        get cfg() {
          return S(n);
        }
      });
      var dt = m(Y, 2);
      Ja(dt, {
        get cfg() {
          return S(n);
        },
        get meta() {
          return S(r);
        },
        onadd: h
      });
      var it = m(k, 2);
      {
        var xn = (J) => {
          var ht = Za(), lt = Ie(ht, !0);
          be(() => qe(lt, S(l))), te(J, ht);
        };
        Rr(it, (J) => {
          S(l) && J(xn);
        });
      }
      var nr = m(it, 2), Sn = N(nr), P = m(N(Sn)), j = m(Sn, 8), Q = m(j, 2), je = Ie(Q, !0);
      be(() => {
        Q.disabled = S(s), qe(je, S(s) ? "Saving…" : "Save");
      }), Te("change", P, _), Te("click", j, function(...J) {
        t.onclose?.apply(this, J);
      }), Te("click", Q, c), te(p, E);
    };
    Rr(q, (p) => {
      S(i) ? p(O) : S(n) ? p(H, -1) : p(R, 1);
    });
  }
  Te("click", x, function(...p) {
    t.onclose?.apply(this, p);
  }), Te("click", I, function(...p) {
    t.onclose?.apply(this, p);
  }), te(e, y), Xt();
}
tr(["click", "change"]);
let jt = null, Et = null;
function nu() {
  jt || (Et = document.getElementById("tessera-editor"), Et && (Et.hidden = !1, jt = ma($a, {
    target: Et,
    props: { onclose: ml }
  })));
}
function ml() {
  jt && (ya(jt), jt = null, Et && (Et.hidden = !0, Et.replaceChildren()));
}
window.addEventListener("keydown", (e) => {
  e.key === "Escape" && jt && ml();
});
export {
  ml as closeEditor,
  nu as openEditor
};
