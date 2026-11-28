var Ml = Object.defineProperty;
var ri = (e) => {
  throw TypeError(e);
};
var Cl = (e, t, n) => t in e ? Ml(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var K = (e, t, n) => Cl(e, typeof t != "symbol" ? t + "" : t, n), hr = (e, t, n) => t.has(e) || ri("Cannot " + n);
var f = (e, t, n) => (hr(e, t, "read from private field"), n ? n.call(e) : t.get(e)), C = (e, t, n) => t.has(e) ? ri("Cannot add the same private member more than once") : t instanceof WeakSet ? t.add(e) : t.set(e, n), R = (e, t, n, r) => (hr(e, t, "write to private field"), r ? r.call(e, n) : t.set(e, n), n), k = (e, t, n) => (hr(e, t, "access private method"), n);
var rr = Array.isArray, Ol = Array.prototype.indexOf, $t = Array.prototype.includes, ir = Array.from, yi = Object.defineProperty, hn = Object.getOwnPropertyDescriptor, Rl = Object.prototype, Pl = Array.prototype, Ll = Object.getPrototypeOf, ii = Object.isExtensible;
const Dl = () => {
};
function Il(e) {
  for (var t = 0; t < e.length; t++)
    e[t]();
}
function ki() {
  var e, t, n = new Promise((r, i) => {
    e = r, t = i;
  });
  return { promise: n, resolve: e, reject: t };
}
const D = 2, Lt = 4, Gr = 8, Fl = 1 << 24, Ue = 16, Te = 32, it = 64, kt = 128, Br = 256, Pe = 512, $ = 1024, ee = 2048, X = 4096, se = 8192, U = 16384, _t = 32768, Bn = 1 << 25, Dt = 65536, Vt = 1 << 17, ql = 1 << 18, en = 1 << 19, zl = 1 << 20, fe = 1 << 25, mn = 1 << 21, lt = 1 << 22, me = 1 << 23, bn = 1 << 27, Le = 1 << 26, _n = /* @__PURE__ */ Symbol("$state"), Ei = /* @__PURE__ */ Symbol("component"), zn = /* @__PURE__ */ Symbol("attributes"), Hl = /* @__PURE__ */ Symbol("class"), jl = /* @__PURE__ */ Symbol("style"), un = /* @__PURE__ */ Symbol("text"), Hn = /* @__PURE__ */ Symbol("form reset");
const xr = new class extends Error {
  constructor() {
    super(...arguments);
    K(this, "name", "StaleReactionError");
    K(this, "message", "The reaction that called `getAbortSignal()` was re-run or destroyed");
  }
}(), Vl = 1, Gl = 2, xi = 4, Bl = 8, Ul = 16, Yl = 1, Jl = 2, Si = {}, Z = /* @__PURE__ */ Symbol("uninitialized"), Wl = "http://www.w3.org/1999/xhtml";
function Kl() {
  console.warn("https://svelte.dev/e/derived_inert");
}
function Zl() {
  console.warn("https://svelte.dev/e/select_multiple_invalid_value");
}
function Ql() {
  console.warn("https://svelte.dev/e/svelte_boundary_reset_noop");
}
function Ti(e) {
  return e === this.v;
}
function Xl(e, t) {
  return e != e ? t == t : e !== t || e !== null && typeof e == "object" || typeof e == "function";
}
function Ai(e) {
  return !Xl(e, this.v);
}
function $l(e) {
  throw new Error("https://svelte.dev/e/lifecycle_outside_component");
}
function es(e, t, n) {
  throw new Error("https://svelte.dev/e/each_key_duplicate");
}
function ts(e) {
  throw new Error("https://svelte.dev/e/effect_in_teardown");
}
function ns() {
  throw new Error("https://svelte.dev/e/effect_in_unowned_derived");
}
function rs(e) {
  throw new Error("https://svelte.dev/e/effect_orphan");
}
function is() {
  throw new Error("https://svelte.dev/e/effect_update_depth_exceeded");
}
function ls() {
  throw new Error("https://svelte.dev/e/state_descriptors_fixed");
}
function ss() {
  throw new Error("https://svelte.dev/e/state_prototype_fixed");
}
function as() {
  throw new Error("https://svelte.dev/e/state_unsafe_mutation");
}
function us() {
  throw new Error("https://svelte.dev/e/svelte_boundary_reset_onerror");
}
let fs = !1, Et = [];
function Ni() {
  var e = Et;
  Et = [], Il(e);
}
function rt(e) {
  if (Et.length === 0 && !pn) {
    var t = Et;
    queueMicrotask(() => {
      t === Et && Ni();
    });
  }
  Et.push(e);
}
function os() {
  for (; Et.length > 0; )
    Ni();
}
const cs = -7169;
function le(e, t) {
  e.f = e.f & cs | t;
}
function Nn(e) {
  (e.f & Pe) !== 0 || e.edges === null ? le(e, $) : le(e, X);
}
let oe = null;
function Kt(e) {
  oe = e;
}
function tn(e, t = !1, n) {
  oe = {
    p: oe,
    i: !1,
    c: null,
    e: null,
    s: e,
    x: null,
    r: (
      /** @type {Effect} */
      I
    ),
    l: null
  };
}
function nn(e) {
  var t = (
    /** @type {ComponentContext} */
    oe
  ), n = t.e;
  if (n !== null) {
    t.e = null;
    for (var r of n)
      nl(r);
  }
  return t.i = !0, oe = t.p, Mi(e);
}
function Mi(e = {}) {
  return yi(e, Ei, { value: !0 }), e;
}
function Ci() {
  return !0;
}
let Oi = null;
function vs(e, t, n, r) {
  var i = (
    /** @type {Effect} */
    I
  ), l = t.map(lr), s = e.filter((v) => !v.settled);
  if (s.length > 0) {
    var u = ds(), a = Pi(), o = s.length === 1 ? s[0].promise : Promise.all(s.map((v) => v.promise));
    o.then(() => {
      if ((i.f & U) === 0) {
        u(s[0].run.get_batch());
        try {
          c();
        } catch (v) {
          Ke(v, i);
        }
        Ri();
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
      var v = n.map((h) => /* @__PURE__ */ _s(h)), _ = null;
      ur(() => {
        for (var h of v)
          if (ps(h)) {
            E(h);
            return;
          }
        _ !== null ? S.revalidate_branch(_) : _ = xe(() => {
          try {
            r([...l, ...v]);
          } catch (x) {
            Ke(x, i);
          }
        });
      }, Dt);
    }
  }
}
function ds() {
  var e = (
    /** @type {Effect} */
    I
  ), t = P, n = oe, r = (
    /** @type {Batch} */
    S
  );
  return function(l = r) {
    Ze(e), De(t), Kt(n), l !== null && (e.f & U) === 0 && Zt(l).activate();
  };
}
function Ri(e = !0) {
  Ze(null), De(null), Kt(null), e && S?.deactivate();
}
let hs = null;
function Pi() {
  for (var e = (
    /** @type {Effect} */
    I
  ), t = e.b, n = Zt(
    /** @type {Batch} */
    S
  ), r = t; r && !r.is_pending; )
    r = r.parent;
  return n.increment(e), r?.increment(e, n), t?.update_effect_pending(1), () => {
    Zt(n).decrement(e), r?.decrement(e, n), t?.update_effect_pending(-1);
  };
}
function Zt(e) {
  for (; e.merged !== null; ) e = e.merged;
  return e;
}
// @__NO_SIDE_EFFECTS__
function lr(e) {
  var t = D | ee;
  return I !== null && (I.f |= en), {
    ctx: oe,
    deps: null,
    dv: null,
    edges: null,
    effects: null,
    equals: Ti,
    f: t,
    fn: e,
    reactions: null,
    rv: 0,
    v: (
      /** @type {V} */
      Z
    ),
    wv: 0,
    parent: I,
    ac: null
  };
}
const Gt = /* @__PURE__ */ Symbol("obsolete");
// @__NO_SIDE_EFFECTS__
function _s(e, t, n, r) {
  var i = It(
    /** @type {V} */
    Z
  );
  i.f |= lt;
  var l = /* @__PURE__ */ new Set(), s = hs;
  return $s(() => {
    var u = (
      /** @type {Effect} */
      I
    ), a = ki();
    try {
      var o = e();
      if (o === Z) return;
      var c = Promise.resolve(o), v = ge?.signal;
      c.then(
        (T) => {
          v?.aborted || a.resolve(T);
        },
        (T) => {
          v?.aborted || T === xr && s === null || a.reject(T === xr ? Gt : T);
        }
      ).finally(Ri);
    } catch (T) {
      a.reject(T);
    }
    var _ = (
      /** @type {Batch} */
      S
    ), h = Pi();
    _.async_deriveds.get(u)?.reject(Gt), l.add(a), _.async_deriveds.set(u, a);
    const x = (T, d = void 0) => {
      if (h(), l.delete(a), !(d && d === Gt)) {
        var b = i.equals(T) && !d && (i.f & me) === 0;
        Zt(_).capture(i, d ?? T, b, !!d), r?.(d), r = void 0;
      }
    };
    a.promise.then(x, (T) => x(null, T || "unknown"));
  }), tl(() => {
    for (const u of l)
      u.reject(Gt);
  }), i;
}
function ps(e) {
  return (F?.get(e) ?? e).v === Z;
}
// @__NO_SIDE_EFFECTS__
function li(e) {
  const t = /* @__PURE__ */ lr(e);
  return fl(t), t;
}
// @__NO_SIDE_EFFECTS__
function gs(e) {
  const t = /* @__PURE__ */ lr(e);
  return t.equals = Ai, t;
}
function ms(e) {
  var t = e.effects;
  if (t !== null) {
    e.effects = null;
    for (var n = 0; n < t.length; n += 1)
      be(
        /** @type {Effect} */
        t[n]
      );
  }
}
function sr(e) {
  var t = I, n = e.parent;
  if (!Qe && n !== null && e.v !== Z && // if it was never evaluated before, it's guaranteed to fail downstream, so we try to execute instead
  (n.f & (U | se)) !== 0)
    return Kl(), Nn(e), e.v;
  Ze(n);
  try {
    return ms(e), hl(e);
  } finally {
    Ze(t);
  }
}
function ar(e) {
  var t = (
    /** @type {Derived} */
    e
  );
  if (fr(t)) {
    var n = Y?.records, r = n?.get(t);
    r !== void 0 && Zn(r.deps, r.dv) ? (n.delete(t), gl(t, r)) : sr(t);
  }
}
function Ur(e) {
  var t = (
    /** @type {Map<Derived, Derived | DerivedRecord | BatchValue>} */
    Ve
  ), n = t.get(e);
  if (n !== void 0) return n;
  var r = (
    /** @type {Batch} */
    Y
  ), i = (
    /** @type {Map<Value, BatchValue>} */
    F.get(e)
  ), l = i ?? e, s = i === void 0 ? (e.f & Le) !== 0 : i.assigned, u = (
    /** @type {DerivedRecord | undefined} */
    r.get_record(e)
  );
  return s && !Xr((u ?? e).deps, l.wv) ? n = l : u !== void 0 && Zn(u.deps, u.dv) ? n = u : i === void 0 && !s && e.dv !== null && Zn(e.deps, e.dv) ? n = e : (sr(e), n = /** @type {DerivedRecord | undefined} */
  r.records?.get(e) ?? e), (e.f & Pe) !== 0 && t.set(e, n), n;
}
function bs(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      (t.teardown || (t.f & bn) !== 0) && (t.teardown?.(), ei(t), t.fn !== null && (t.teardown = Dl), ti(t), Jr(t));
}
function Li(e) {
  if (e.effects !== null)
    for (const t of e.effects)
      t.teardown && t.fn !== null && Xt(t);
}
let de = null, bt = null, S = null, Dn = null, Q = null;
function Sr(e) {
  Q = e;
}
function Un(e) {
  var t = Q = {
    reverted_values: new Map(Q?.reverted_values),
    derived_cache: /* @__PURE__ */ new Map(),
    parent: Q
  };
  for (const [n, r] of e ?? []) t.reverted_values.set(n, r);
  return t;
}
function Di(e) {
  for (var t = Q; t !== null; t = t.parent)
    t.reverted_values.delete(e), t.derived_cache.clear();
}
let F = null, Ve = null, Y = null, Tr = null;
var In = /* @__PURE__ */ new Set();
let pn = !1, gn = null, jn = null;
var si = 0, wt = null, _r = 0;
let ws = 1, pr = null;
var En, xn, ae, Yt, qe, ze, vt, dt, Nt, y, Ar, fn, Ii, Nr, Fi, qi, zi, Hi, ji, Mr, on, yt, Vi, Cr, Or, Rr, Gi, cn;
const er = class er {
  constructor() {
    C(this, y);
    K(this, "id", ws++);
    /** True as soon as `#process` was called */
    K(this, "started", !1);
    K(this, "linked", !0);
    /** @type {Batch | null} */
    K(this, "prev", null);
    /** @type {Batch | null} */
    K(this, "next", null);
    /** @type {Map<Effect, ReturnType<typeof deferred<any>>>} */
    K(this, "async_deriveds", /* @__PURE__ */ new Map());
    /**
     * The current values (and their versions) of any sources that are updated in this batch,
     * including deriveds that were overridden via assignment — until it commits them (see `#commit`).
     * Its keys are those of `this.previous`, plus the sources this batch gave their first value. `e` says whether
     * the value is an error
     * @type {Map<Value, BatchValue>}
     */
    K(this, "current", /* @__PURE__ */ new Map());
    /**
     * The values (and their versions) of any sources that are updated in this batch _before_ those updates took place.
     * For a derived, `assigned` says whether its value before was assigned, too (otherwise it was computed).
     * A source that this batch gave its first value (e.g. an async expression that resolved for the first time) has
     * no entry: there's no value from before it, so other views can't undo the write, and teardowns don't revert it.
     * @type {Map<Value, BatchValue>}
     */
    K(this, "previous", /* @__PURE__ */ new Map());
    /**
     * Results of reactions that belong to this batch rather than to the real world:
     * deriveds evaluated in this batch's view of the world with values that are not the
     * latest ones, and block/async effects that ran while this batch was processed.
     * Effect records become global state when the batch commits (see `promote_record`)
     * @type {Map<Reaction, BatchRecord> | null}
     */
    K(this, "records", null);
    /**
     * Earlier batches whose changes are part of this batch's view of the world, because
     * they intersect with it (this batch will be merged into them, see `#merge`)
     * @type {Batch[]}
     */
    K(this, "folded", []);
    /**
     * When the batch is committed (and the DOM is updated), we need to remove old branches
     * and append new ones by calling the functions added inside (if/each/key/etc) blocks.
     * Each callback maps to the writes that apply in the teardowns it causes, if it was added
     * while block effects re-ran eagerly (see `eager_block_writes`)
     * @type {Map<(batch: Batch) => void, Map<Value, BatchValue> | null>}
     */
    C(this, En, /* @__PURE__ */ new Map());
    /**
     * If a fork is discarded, we need to destroy any effects that are no longer needed
     * (see `#commit_callbacks`)
     * @type {Map<(batch: Batch) => void, Map<Value, BatchValue> | null>}
     */
    C(this, xn, /* @__PURE__ */ new Map());
    /**
     * Async effects that are currently in flight
     * @type {Map<Effect, number>}
     */
    C(this, ae, /* @__PURE__ */ new Map());
    /**
     * A deferred that resolves when the batch is committed, used with `settled()`
     * TODO replace with Promise.withResolvers once supported widely enough
     * @type {{ promise: Promise<void>, resolve: (value?: any) => void, reject: (reason: unknown) => void } | null}
     */
    C(this, Yt, null);
    /**
     * Effects to (re-)validate when this batch is processed next, and their status (DIRTY or MAYBE_DIRTY):
     * those that were scheduled while it wasn't being processed (see {@link schedule}), and those whose run
     * was deferred because it has pending work (see `#defer_effects`)
     * @type {Map<Effect, number>}
     */
    C(this, qe, /* @__PURE__ */ new Map());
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
    C(this, ze, []);
    /**
     * Branches that still exist, but will be destroyed when this batch
     * is committed — we skip over these during `#process`
     * @type {Set<Effect>}
     */
    C(this, vt, /* @__PURE__ */ new Set());
    /**
     * Branches that this batch selected (see `unskip_effect`). A branch that is offscreen until
     * it is committed (see `EFFECT_OFFSCREEN`) only exists in the views of the batches that selected it
     * @type {Set<Effect>}
     */
    C(this, dt, /* @__PURE__ */ new Set());
    K(this, "is_fork", !1);
    /**
     * The batch that this one was merged into, if any (see `#merge`). Its async work that is still in flight
     * continues as part of that one
     * @type {Batch | null}
     */
    K(this, "merged", null);
    /**
     * Batches whose runs this batch aborted. Merge into them before waiting for pending work.
     * Requests belong to this batch because a synchronous derived can abort outside traversal,
     * before an unrelated batch is processed (e.g. a fork being committed).
     * @type {Set<Batch>}
     */
    K(this, "merge_requests", /* @__PURE__ */ new Set());
    C(this, Nt, !1);
    bt === null ? de = bt = this : (bt.next = this, this.prev = bt), bt = this;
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
      if (k(this, y, fn).call(this, n)) return !0;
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
      if (k(this, y, fn).call(this, r) || (r.f & (kt | U)) === kt && /** @type {Boundary} */
      r.b.is_pending)
        return !1;
    return !0;
  }
  /**
   * @param {Effect} effect
   */
  skip_effect(t) {
    f(this, vt).add(t), f(this, dt).delete(t);
  }
  /**
   * @param {Effect} effect
   */
  unskip_effect(t) {
    (f(this, vt).delete(t) || !f(this, dt).has(t) && ((t.f & fe) !== 0 || this.folded.some((n) => f(n, vt).has(t)))) && this.revalidate_branch(t), f(this, dt).add(t);
  }
  /**
   * Like `unskip_effect`, for a branch that was just created offscreen while this batch is processed.
   * Its effects ran in this batch's view of the world when they were created, so there's nothing to re-validate
   * TODO can we skip revalidation in `unskip_effect` in more cases, by detecting whether things changed
   * inside a branch while it was skipped?
   * @param {Effect} effect
   */
  unskip_new_effect(t) {
    f(this, dt).add(t);
  }
  /**
   * @param {Effect} effect
   */
  revalidate_branch(t) {
    for (var n = t.first; n !== null; n = n.next) {
      var r = n.f;
      (r & (U | se)) === 0 && !k(this, y, fn).call(this, n) && ((r & (Te | it | Vt)) === 0 && n.fn !== null && this.schedule(n, X), this.revalidate_branch(n));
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
    var s = this.previous.get(t), u = Ss(this, t);
    s === void 0 && (s = u?.previous.get(t), s === void 0 && t.v !== Z && (s = {
      v: t.v,
      wv: t.wv,
      e: (t.f & me) !== 0,
      assigned: (t.f & Le) !== 0
    }), s !== void 0 && this.previous.set(t, s)), Qe ? Di(t) : s !== void 0 && (Q?.reverted_values.set(t, s), Q?.derived_cache.clear());
    var a = {
      v: n,
      wv: r ? t.wv : Qr(),
      e: i,
      // a write to a derived is an assignment
      assigned: (t.f & D) !== 0,
      async: (t.f & lt) !== 0
    };
    this.current.set(t, a), Fn && (xt ?? (xt = /* @__PURE__ */ new Set())).add(t), F?.set(t, a), Ve?.delete(
      /** @type {Derived} */
      t
    ), !this.is_fork && u !== null && u.previous.set(t, a), !this.is_fork && !r && u === null && Ts(t, a), r || (wt = null, _r = 0, this.mark(t, ee, l), wt = null, Yn.size > 0 && !Bi && Ms());
  }
  deactivate() {
    S = Dn = F = Ve = Y = null;
  }
  flush() {
    var n;
    var t = Un(this.previous);
    try {
      if (k(this, y, Nr).call(this), In.size > 0)
        for (const r of In)
          In.delete(r), r.linked && !f(r, Nt) && k(n = r, y, Nr).call(n);
    } finally {
      si = 0, Tr = null, gn = null, jn = null, Q = t.parent, this.deactivate();
    }
  }
  discard() {
    k(this, y, Cr).call(this, f(this, xn));
    for (const t of this.async_deriveds.values())
      t.reject(Gt);
    k(this, y, cn).call(this), f(this, Yt)?.resolve();
  }
  /**
   * Make this batch's writes the real world, part of every other batch's view (see `#commit`).
   * If it has pending work it stays linked, coming first from now on (see `#move_to_front`)
   */
  commit_writes() {
    k(this, y, Vi).call(this), this.linked && this.prev !== null && k(this, y, Gi).call(this);
  }
  /**
   * @param {Effect} effect
   */
  increment(t) {
    var n = f(this, ae).get(t) ?? 0;
    f(this, ae).set(t, n + 1);
  }
  /**
   * @param {Effect} effect
   */
  decrement(t) {
    var n = f(this, ae).get(t) ?? 0;
    n === 1 ? f(this, ae).delete(t) : f(this, ae).set(t, n - 1), !f(this, Nt) && (R(this, Nt, !0), rt(() => {
      R(this, Nt, !1), this.linked && this.flush();
    }));
  }
  /** @param {(batch: Batch) => void} fn */
  oncommit(t) {
    f(this, En).set(t, ht?.size ? ht : null);
  }
  /** @param {(batch: Batch) => void} fn */
  ondiscard(t) {
    f(this, xn).set(t, ht?.size ? ht : null);
  }
  settled() {
    return (f(this, Yt) ?? R(this, Yt, ki())).promise;
  }
  static ensure() {
    if (S === null) {
      const t = S = new er();
      Dn === null && !pn && rt(() => {
        t.started || t.flush();
      });
    }
    return S;
  }
  /**
   * Make this the current batch, and its view of the world the active one
   */
  activate() {
    S = this, Y = this, pr !== this.id && (pr = null);
    {
      F = Ve = null;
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
      if (_r += l, _r > 1e5 && wt === null && (wt = /* @__PURE__ */ new Set()), wt !== null) {
        if (wt.has(t)) return;
        wt.add(t);
      }
      for (var s = 0; s < l; s++) {
        var u = i[s], a = u.f, o = (a & ee) === 0;
        if ((a & Vt) !== 0)
          this.is_fork || (o && le(u, n), Yn.add(
            /** @type {Effect} */
            u
          ));
        else if ((a & D) !== 0) {
          o && le(u, n);
          var c = (
            /** @type {Derived} */
            u
          );
          Ve?.delete(c), this.mark(c, X, r);
        } else if (o) {
          var v = (
            /** @type {Effect} */
            u
          );
          (a & Ue) !== 0 && $e !== null && (le(v, n), $e.add(v)), r !== null ? (le(v, n), r.push(v)) : this.schedule(v, n);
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
    if (Tr = t, Y !== null && Y !== this && t !== P) {
      k(this, y, on).call(this, t, (t.f & mn) !== 0 ? n : X);
      return;
    }
    if (Dn !== this && P === null) {
      if (this.prev !== null || this.next !== null || this.is_fork) {
        k(this, y, on).call(this, t, X);
        return;
      }
      n = X;
    }
    k(this, y, Or).call(this, t, n);
  }
};
En = new WeakMap(), xn = new WeakMap(), ae = new WeakMap(), Yt = new WeakMap(), qe = new WeakMap(), ze = new WeakMap(), vt = new WeakMap(), dt = new WeakMap(), Nt = new WeakMap(), y = new WeakSet(), Ar = function() {
  if (this.is_fork) return !0;
  for (const t of f(this, ae).keys())
    if (this.is_blocked_by(t))
      return !0;
  return !1;
}, /**
 * Whether `effect` is a branch that this batch skips, or that only exists offscreen for other batches
 * @param {Effect} effect
 */
fn = function(t) {
  return f(this, vt).has(t) || (t.f & fe) !== 0 && !f(this, dt).has(t);
}, /**
 * Convert the effects that were scheduled in this batch into the root effects
 * that need to be traversed, marking the path to each effect (by clearing the
 * `CLEAN` flag on ancestor branches) so that the traversal can find them.
 * This happens right before traversal rather than at scheduling time, so that
 * the markers left on the (shared) effect tree are created and consumed within
 * a single traversal — scheduling into other batches can never observe them
 * @returns {Effect[]}
 */
Ii = function() {
  var t = [];
  for (const l of f(this, ze))
    if (!((l.f & U) !== 0 || (l.f & (ee | X)) === 0)) {
      for (var n = l, r = !1; n.parent !== null; ) {
        n = n.parent;
        var i = n.f;
        if ((i & (it | Te)) !== 0) {
          if ((i & $) === 0) {
            r = !0;
            break;
          }
          n.f ^= $;
        }
      }
      r || t.push(n);
    }
  return R(this, ze, []), t;
}, Nr = function() {
  var n;
  for (var t = this; t !== null; )
    t = k(n = t, y, Fi).call(n);
}, /**
 * Processes this batch and returns the batch that needs to be processed next, if any
 * @returns {Batch | null}
 */
Fi = function() {
  var x, T;
  if (S = Dn = this, Q?.derived_cache.clear(), this.started = !0, pr = this.id, f(this, qe).size > 0) {
    for (const [d, b] of f(this, qe)) k(this, y, Or).call(this, d, b);
    f(this, qe).clear();
  }
  this.activate();
  for (var t = gn = [], n = [], r = [], i = jn = []; f(this, ze).length > 0; ) {
    si++ > 1e3 && (k(this, y, cn).call(this), Es());
    for (const d of k(this, y, Ii).call(this))
      try {
        k(this, y, zi).call(this, d, t, n, r);
      } catch (b) {
        throw Pr(d, !0), k(this, y, Ar).call(this) || this.discard(), b;
      }
    if (f(this, ze).length > 0) {
      for (const d of n) f(this, ze).push(d);
      for (const d of t) f(this, ze).push(d);
      n.length = 0, t.length = 0;
    }
  }
  if (S = null, i.length > 0) {
    var l = er.ensure();
    for (const d of i)
      (d.f & $) === 0 && l.schedule(d, X);
  }
  if (gn = null, jn = null, this.merge_requests.size > 0) {
    const d = Array.from(this.merge_requests, Zt).filter((b) => b !== this && b.linked && !b.is_fork).sort((b, L) => b.id - L.id);
    if (this.merge_requests.clear(), d.length > 0) {
      k(this, y, yt).call(this, n), k(this, y, yt).call(this, t);
      for (var s = this, u = d.length; u--; ) {
        var a = d[u];
        a !== s && (k(x = a, y, Mr).call(x, s), s = a);
      }
      return s;
    }
  }
  if (k(this, y, Ar).call(this)) {
    k(this, y, yt).call(this, n), k(this, y, yt).call(this, t);
    for (const d of f(this, vt))
      Pr(d);
    return i.length > 0 ? (
      /** @type {Batch} */
      /** @type {unknown} */
      S
    ) : null;
  }
  const o = k(this, y, Hi).call(this);
  if (o)
    return k(this, y, yt).call(this, n), k(this, y, yt).call(this, t), k(T = o, y, Mr).call(T, this), o;
  for (const d of r)
    d.is_pending && d.is_ready(this) && d.reveal(t);
  k(this, y, Rr).call(this, !0), k(this, y, Cr).call(this, f(this, En));
  var c = Fn, v = xt;
  try {
    Fn = !0;
    var _ = ai(n);
    ai(t, _);
  } finally {
    Fn = c, xt = v;
  }
  f(this, Yt)?.resolve();
  var h = (
    /** @type {Batch | null} */
    /** @type {unknown} */
    S
  );
  if (f(this, ae).size === 0 && (f(this, ze).length === 0 || h !== null) && k(this, y, cn).call(this), h !== null && Q !== null)
    for (const [d, b] of Q.reverted_values)
      h.previous.get(d)?.wv !== b.wv && Q.reverted_values.delete(d);
  return h;
}, /**
 * Schedule the reactions that (transitively) depend on `sources` for re-validation in this batch.
 * They are marked MAYBE_DIRTY, which means that they are only re-run if the exact versions
 * of their dependencies differ from the ones they last saw (in this batch's view of the world)
 * @param {Iterable<Source>} sources
 */
qi = function(t) {
  var n = new Set(t), r = /* @__PURE__ */ new Set();
  for (const u of n) {
    var i = u.reactions;
    if (i !== null)
      for (const a of i) {
        var l = a.f;
        if ((l & D) !== 0) {
          (l & $) !== 0 && le(a, X), n.add(
            /** @type {Derived} */
            a
          );
          continue;
        }
        var s = (
          /** @type {Effect} */
          a
        );
        r.has(s) || (r.add(s), (l & (Vt | se | U)) === 0 && // branches that this batch skips don't exist in its view of the world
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
zi = function(t, n, r, i) {
  t.f ^= $;
  for (var l = t.first; l !== null; ) {
    var s = l.f, u = (s & (Te | it)) !== 0, a = u && (s & $) !== 0, o = a || (s & (se | Vt)) !== 0 || k(this, y, fn).call(this, l);
    if (!o && l.fn !== null) {
      u ? l.f ^= $ : (s & Lt) !== 0 ? n.push(l) : fr(l) && Xt(l);
      var c = l.first;
      if (c !== null) {
        l = c;
        continue;
      }
    }
    for (; l !== null; ) {
      if ((l.f & (kt | U)) === kt) {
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
}, Hi = function() {
  for (var t = this.prev; t !== null; t = t.prev)
    if (!t.is_fork && k(this, y, ji).call(this, t)) return t;
  return null;
}, /** @param {Batch} batch */
ji = function(t) {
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
Mr = function(t) {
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
    if ((l.f & Ue) === 0) {
      var n = this.records?.get(l);
      (this.records ?? (this.records = /* @__PURE__ */ new Map())).set(l, s), t.records?.delete(l), Qn(l, n);
    }
  if (t.async_deriveds.clear(), f(t, ae).size > 0) {
    for (const [l, s] of f(t, ae))
      f(this, ae).set(l, (f(this, ae).get(l) ?? 0) + s);
    f(t, ae).clear();
  }
  if (f(t, qe).size > 0) {
    for (const [l, s] of f(t, qe))
      k(this, y, on).call(this, l, s);
    f(t, qe).clear();
  }
  const r = () => t.discard();
  this.oncommit(r), this.ondiscard(r), t.merged = this, k(i = t, y, cn).call(i);
}, /**
 * Note that `effect` needs to be (re-)validated, without downgrading a DIRTY effect to MAYBE_DIRTY
 * @param {Effect} effect
 * @param {number} status DIRTY or MAYBE_DIRTY
 */
on = function(t, n) {
  (n === ee || f(this, qe).get(t) !== ee) && f(this, qe).set(t, n);
}, /**
 * @param {Effect[]} effects
 */
yt = function(t) {
  for (var n = 0; n < t.length; n += 1) {
    var r = t[n], i = r.f & (ee | X);
    i !== 0 && (k(this, y, on).call(this, r, r.dv === null ? X : i), le(r, $));
  }
}, Vi = function() {
  var l;
  for (let s = de; s !== null; s = s.next)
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
        i && t ? s.discard() : n.length > 0 && (k(l = s, y, qi).call(l, n), In.add(s));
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
Cr = function(t) {
  Cn(() => {
    for (const [r, i] of t) {
      if (i === null) {
        r(this);
        continue;
      }
      var n = Un();
      for (const [l, s] of i)
        n.reverted_values.has(l) && n.reverted_values.set(l, s);
      try {
        r(this);
      } finally {
        Q = n.parent;
      }
    }
  }), t.clear();
}, /**
 * @param {Effect} effect
 * @param {number} status
 */
Or = function(t, n) {
  (t.f & ee) === 0 && le(t, n), f(this, ze).push(t);
}, /** @param {boolean} commit whether the effects' runs become global state */
Rr = function(t = !1) {
  var n = this.records;
  if (n !== null) {
    this.records = null;
    for (const [i, l] of n) {
      if ((i.f & (D | U)) === 0) {
        var r = (i.f & lt) !== 0 && Lr(l) && !Lr(i);
        if (t && !r && (gl(i, l), (i.f & lt) !== 0))
          for (let s = de; s !== null; s = s.next)
            s !== this && !s.records?.has(i) && s.async_deriveds.get(
              /** @type {Effect} */
              i
            )?.reject(Gt);
        fa(i);
      }
      Qn(i, l);
    }
  }
}, /**
 * A batch that committed while work inside a pending boundary was in flight stays linked, so that the results
 * arrive in it. Its writes are the real world now, part of every other batch's view, so it comes first from now
 * on: This ensures logic about who sees what values in intersects/merge/etc work correctly.
 */
Gi = function() {
  var t = (
    /** @type {Batch} */
    this.prev
  ), n = (
    /** @type {Batch} */
    de
  );
  t.next = this.next, this.next === null ? bt = t : this.next.prev = t, this.prev = null, this.next = n, n.prev = de = this, this.id = n.id - 1;
}, cn = function() {
  if (this.linked) {
    var t = this.prev, n = this.next;
    t === null ? de = n : t.next = n, n === null ? bt = t : n.prev = t, this.linked = !1, k(this, y, Rr).call(this);
  }
};
let pt = er, ys = null;
function ks(e) {
  var t = pn, n = Y !== S ? Y : null;
  pn = !0;
  try {
    for (var r; ; ) {
      if (os(), S === null)
        return (
          /** @type {T} */
          r
        );
      S.flush();
    }
  } finally {
    pn = t, Y = n;
  }
}
function Es() {
  try {
    is();
  } catch (e) {
    Ke(e, Tr);
  }
}
var Fn = !1, xt = null;
let $e = null, ht = null;
function xs(e) {
  if ((e.f & (Lt | _t)) !== Lt) return !1;
  for (var t = e.b; t !== null; t = t.parent)
    if (t.is_pending)
      return t.defer_effect(e), !0;
  return !1;
}
function ai(e, t = null) {
  var n = e.length;
  if (n === 0) return t;
  for (var r = 0; r < n; ) {
    var i = e[r++];
    if ((i.f & (U | se)) === 0 && // don't run if already marked for destruction in the next batch
    // (this can happen if an effect writes a value which e.g. makes an if block falsy)
    !S?.is_skipped(i) && !xs(i) && fr(i)) {
      $e = /* @__PURE__ */ new Set();
      var l = kn;
      if (Xt(i), i.edges === null && i.first === null && i.nodes === null && i.teardown === null && i.ac === null && il(i), $e?.size > 0) {
        var s = Q;
        t !== null && Un(t);
        var u = ht;
        ht = new Map(t);
        try {
          for (const o of $e) {
            if ((o.f & (U | se)) !== 0 || S?.is_skipped(o)) continue;
            const c = [o];
            let v = o.parent;
            for (; v !== null; )
              $e.has(v) && ($e.delete(v), c.push(v)), v = v.parent;
            for (let _ = c.length - 1; _ >= 0; _--) {
              const h = c[_];
              (h.f & (U | se)) !== 0 || S?.is_skipped(h) || Xt(h);
            }
          }
        } finally {
          ht = u, $e?.clear(), Q = s;
        }
      }
      if (kn !== l && S !== null && xt !== null)
        for (const o of xt) {
          var a = S.current.get(o);
          a !== void 0 && a.wv > l && (t ?? (t = /* @__PURE__ */ new Map())).set(o, a);
        }
    }
    xt?.clear();
  }
  return $e = null, t;
}
function Ss(e, t) {
  for (var n = e.next; n !== null && (n.is_fork || !n.current.has(t)); )
    n = n.next;
  return n;
}
function Ts(e, t) {
  e.v = t.v, e.wv = t.wv, e.f = t.e ? e.f | me : e.f & ~me, (e.f & D) !== 0 && (e.f |= Le, Nn(
    /** @type {Derived} */
    e
  ));
}
function As(e) {
  var t = F, n = Ve, r = Y;
  F = Ve = Y = null;
  try {
    e();
  } finally {
    F = t, Ve = n, Y = r;
  }
}
function Pr(e, t = !1) {
  if (!(!t && (e.f & Te) !== 0 && (e.f & $) !== 0)) {
    le(e, $);
    for (var n = e.first; n !== null; )
      Pr(n, t), n = n.next;
  }
}
let Yn = /* @__PURE__ */ new Set(), Bi = !1;
function It(e, t) {
  var n = {
    f: 0,
    v: e,
    reactions: null,
    equals: Ti,
    rv: 0,
    wv: 0
  };
  return n;
}
// @__NO_SIDE_EFFECTS__
function Ee(e, t) {
  const n = It(e);
  return fl(n), n;
}
// @__NO_SIDE_EFFECTS__
function Ns(e, t = !1, n = !0) {
  const r = It(e);
  return t || (r.equals = Ai), r;
}
function Vn(e) {
  P !== null && // since we are untracking the function inside `$inspect.with` we need to add this check
  // to ensure we error if state is set inside an inspect effect
  (!Ge || (P.f & Vt) !== 0) && Ci() && (P.f & (D | Ue | lt | Vt)) !== 0 && (Be === null || !Be.has(e)) && as();
}
function ce(e, t, n = !1) {
  return Vn(e), ft(e, t, n);
}
function ft(e, t, n = !1) {
  let r = n ? vn(t) : t;
  return Jn(e, r, jn);
}
function Jn(e, t, n = null) {
  var r = e.equals(t) && (e.f & me) === 0, i = F?.get(e);
  if (!r || i !== void 0 && (i.e || !e.equals.call(i, t))) {
    var l = pt.ensure();
    (e.f & (D | ee | Le)) === (D | ee) && sr(
      /** @type {Derived} */
      e
    ), l.capture(e, t, r, !1, n), I !== null && (I.f & $) !== 0 && (I.f & (Te | it)) === 0 && (Ne === null ? ra([e]) : Ne.push(e));
  } else Qe && Di(e);
  return t;
}
function Ms() {
  Bi = !1, As(Cs);
}
function Cs() {
  for (const e of Yn) {
    (e.f & $) !== 0 && le(e, X);
    let t;
    try {
      t = fr(e);
    } catch {
      t = !0;
    }
    t && Xt(e);
  }
  Yn.clear();
}
function ui(e) {
  ce(e, e.v + 1);
}
function gr(e) {
  ft(e, e.v + 1);
}
function vn(e) {
  if (typeof e != "object" || e === null || _n in e || Ei in e)
    return e;
  const t = Ll(e);
  if (t !== Rl && t !== Pl)
    return e;
  var n = /* @__PURE__ */ new Map(), r = rr(e), i = /* @__PURE__ */ Ee(0), l = Pt, s = (u) => {
    if (Pt === l)
      return u();
    var a = P, o = Pt;
    De(null), di(l);
    var c = u();
    return De(a), di(o), c;
  };
  return r && n.set("length", /* @__PURE__ */ Ee(
    /** @type {any[]} */
    e.length
  )), new Proxy(
    /** @type {any} */
    e,
    {
      defineProperty(u, a, o) {
        (!("value" in o) || o.configurable === !1 || o.enumerable === !1 || o.writable === !1) && ls(), Vn(i);
        var c = n.get(a);
        return c === void 0 ? s(() => {
          var v = /* @__PURE__ */ Ee(o.value);
          return n.set(a, v), v;
        }) : ft(c, o.value, !0), !0;
      },
      deleteProperty(u, a) {
        Vn(i);
        var o = n.get(a);
        if (o === void 0) {
          if (a in u) {
            const c = s(() => /* @__PURE__ */ Ee(Z));
            n.set(a, c), gr(i);
          }
        } else
          ft(o, Z), gr(i);
        return !0;
      },
      get(u, a, o) {
        if (a === _n)
          return e;
        var c = n.get(a), v = a in u;
        if (c === void 0 && (!v || hn(u, a)?.writable) && (c = s(() => {
          var h = vn(v ? u[a] : Z), x = /* @__PURE__ */ Ee(h);
          return x;
        }), n.set(a, c)), c !== void 0) {
          var _ = E(c);
          return _ === Z ? void 0 : _;
        }
        return Reflect.get(u, a, o);
      },
      getOwnPropertyDescriptor(u, a) {
        this.has?.(u, a);
        var o = Reflect.getOwnPropertyDescriptor(u, a), c = n.get(a);
        if (c !== void 0) {
          var v = E(c);
          if (v === Z)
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
        if (a === _n)
          return !0;
        var o = n.get(a), c = o !== void 0 && o.v !== Z || Reflect.has(u, a);
        if (o !== void 0 || (I !== null || P !== null) && (!c || hn(u, a)?.writable)) {
          o === void 0 && (o = s(() => {
            var _ = c ? vn(u[a]) : Z, h = /* @__PURE__ */ Ee(_);
            return h;
          }), n.set(a, o));
          var v = E(o);
          if (v === Z)
            return !1;
        }
        return c;
      },
      set(u, a, o, c) {
        Vn(i);
        var v = n.get(a), _ = a in u;
        if (r && a === "length")
          for (var h = o; h < /** @type {Source<number>} */
          v.v; h += 1) {
            var x = n.get(h + "");
            x !== void 0 ? ft(x, Z) : h in u && (x = s(() => /* @__PURE__ */ Ee(Z)), n.set(h + "", x));
          }
        if (v === void 0)
          (!_ || hn(u, a)?.writable) && (v = s(() => /* @__PURE__ */ Ee(void 0)), ft(v, vn(o)), n.set(a, v));
        else {
          _ = v.v !== Z;
          var T = s(() => vn(o));
          ft(v, T);
        }
        var d = Reflect.getOwnPropertyDescriptor(u, a);
        if (d?.set && d.set.call(c, o), !_) {
          if (r && typeof a == "string") {
            var b = (
              /** @type {Source<number>} */
              n.get("length")
            ), L = Number(a);
            Number.isInteger(L) && L >= b.v && ft(b, L + 1);
          }
          gr(i);
        }
        return !0;
      },
      ownKeys(u) {
        E(i);
        var a = Reflect.ownKeys(u).filter((v) => {
          var _ = n.get(v);
          return _ === void 0 || _.v !== Z;
        });
        for (var [o, c] of n)
          c.v !== Z && !(o in u) && a.push(o);
        return a;
      },
      setPrototypeOf() {
        ss();
      }
    }
  );
}
function fi(e) {
  try {
    if (e !== null && typeof e == "object" && _n in e)
      return e[_n];
  } catch {
  }
  return e;
}
function Ui(e, t) {
  return Object.is(fi(e), fi(t));
}
var oi, Yi, Ji, Wi;
function Os() {
  if (oi === void 0) {
    oi = window, Yi = /Firefox/.test(navigator.userAgent);
    var e = Element.prototype, t = Node.prototype, n = Text.prototype;
    Ji = hn(t, "firstChild").get, Wi = hn(t, "nextSibling").get, ii(e) && (e[Hl] = void 0, e[zn] = null, e[jl] = void 0, e.__e = void 0), ii(n) && (n[un] = void 0);
  }
}
function Ft() {
  return document.createTextNode("");
}
// @__NO_SIDE_EFFECTS__
function wn(e) {
  return (
    /** @type {TemplateNode | null} */
    Ji.call(e)
  );
}
// @__NO_SIDE_EFFECTS__
function Mn(e) {
  return (
    /** @type {TemplateNode | null} */
    Wi.call(e)
  );
}
function N(e, t) {
  return /* @__PURE__ */ wn(e);
}
function Wn(e, t = !1) {
  {
    var n = /* @__PURE__ */ wn(e);
    return Is(n) && $i(n) === "" ? /* @__PURE__ */ Mn(n) : n;
  }
}
function he(e, t = !1) {
  return /* @__PURE__ */ wn(e);
}
function m(e, t = 1, n = !1) {
  let r = e;
  for (; t--; )
    r = /** @type {TemplateNode} */
    /* @__PURE__ */ Mn(r);
  return r;
}
function Rs(e) {
  e.textContent = "";
}
function Ki() {
  if (ht === null) return !1;
  var e = (
    /** @type {Effect} */
    I.f
  );
  return (e & _t) !== 0;
}
function Ps(e, t, n) {
  return (
    /** @type {T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : Element} */
    n ? document.createElement(e, { is: n }) : document.createElement(e)
  );
}
function Qt() {
  return document.createDocumentFragment();
}
function Ls(e = "") {
  return document.createComment(e);
}
function Ds(e, t, n = "") {
  if (t.startsWith("xlink:")) {
    e.setAttributeNS("http://www.w3.org/1999/xlink", t, n);
    return;
  }
  return e.setAttribute(t, n);
}
function Is(e) {
  return e instanceof Comment;
}
function Fs(e) {
  return e.nodeName;
}
function Zi(e) {
  return (
    /** @type {TemplateNode | null} */
    e.lastChild
  );
}
function Qi(e) {
  return (
    /** @type {TemplateNode | null} */
    e.parentNode
  );
}
function st(e, t) {
  return e.appendChild(t);
}
function yn(e, t) {
  e.before(t);
}
function Xi(e) {
  e.remove();
}
function qs(e, t) {
  return (
    /** @type {ChildNode} */
    e.removeChild(t)
  );
}
function zs(e, t) {
  e.nodeValue = t;
}
function $i(e) {
  return e.nodeValue;
}
function Hs(e, t) {
  e.checked = t;
}
function js(e, t) {
  e.removeAttribute(t);
}
function Vs(e, t) {
  return e.hasAttribute(t);
}
function Gs(e, t) {
  e.innerHTML = t;
}
function Bs(e, t) {
  return e.cloneNode(t);
}
function Us(e, t) {
  return document.importNode(e, t);
}
function Ys(e, t, n, r) {
  e.addEventListener(t, n, r);
}
function Js(e) {
  var t = I;
  if (t === null)
    return e;
  if ((t.f & _t) === 0 && (t.f & Lt) === 0)
    throw e;
  Ke(e, t);
}
function Ke(e, t) {
  if (e === Si)
    throw e;
  if (!(t !== null && (t.f & U) !== 0)) {
    for (; t !== null; ) {
      if ((t.f & kt) !== 0 && (t.f & (U | Bn)) === 0) {
        if ((t.f & _t) === 0)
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
function Ws(e) {
  I === null && (P === null && rs(), ns()), Qe && ts();
}
function Ks(e, t) {
  var n = t.last;
  n === null ? t.last = t.first = e : (n.next = e, e.prev = n, t.last = e);
}
function at(e, t) {
  var n = I;
  n !== null && (n.f & se) !== 0 && (e |= se);
  var r = {
    ctx: oe,
    deps: null,
    dv: null,
    edges: null,
    nodes: null,
    f: e | ee | Pe,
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
    r: Oi
  }, i = r;
  if ((e & Lt) !== 0)
    gn !== null ? gn.push(r) : pt.ensure().schedule(r, ee);
  else if (t !== null) {
    try {
      Xt(r);
    } catch (s) {
      throw be(r), s;
    }
    i.edges === null && i.teardown === null && i.nodes === null && i.first === i.last && // either `null`, or a singular child
    (i.f & en) === 0 && (i = i.first, (e & Ue) !== 0 && (e & Dt) !== 0 && i !== null && (i.f |= Dt));
  }
  if (i !== null && (i.parent = n, n !== null && Ks(i, n), P !== null && (P.f & D) !== 0 && (e & it) === 0)) {
    var l = (
      /** @type {Derived} */
      P
    );
    (l.effects ?? (l.effects = [])).push(i);
  }
  return r;
}
function el() {
  return P !== null && !Ge;
}
function tl(e) {
  const t = at(Gr, null);
  return le(t, $), t.teardown = e, t;
}
function Zs(e) {
  Ws();
  var t = (
    /** @type {Effect} */
    I.f
  ), n = !P && (t & Te) !== 0 && oe !== null && !oe.i;
  if (n) {
    var r = (
      /** @type {ComponentContext} */
      oe
    );
    (r.e ?? (r.e = [])).push(e);
  } else
    return nl(e);
}
function nl(e) {
  return at(Lt | zl, e);
}
function Qs(e) {
  pt.ensure();
  const t = at(it | en, e);
  return (n = {}) => new Promise((r) => {
    n.outro ? Rt(t, () => {
      be(t), r(void 0);
    }) : (be(t), r(void 0));
  });
}
function Xs(e) {
  return at(Lt, e);
}
function $s(e) {
  return at(lt | en, e);
}
function Yr(e, t = 0) {
  return at(Gr | t, e);
}
function ie(e, t = [], n = [], r = []) {
  vs(r, t, n, (i) => {
    at(Gr, () => {
      e(...i.map(E));
    });
  });
}
function ur(e, t = 0) {
  var n = at(Ue | t, e);
  return n;
}
function xe(e) {
  return at(Te | en, e);
}
function rl(e) {
  var t = e.teardown;
  if (t !== null) {
    const n = Qe, r = Zr, i = Q, l = P;
    vi(!0), De(null);
    try {
      t.call(null);
    } catch (s) {
      Ke(s, e.parent);
    } finally {
      vi(n, r), Sr(i), De(l);
    }
  }
}
function Jr(e, t = !1) {
  var n = e.first;
  for (e.first = e.last = null; n !== null; ) {
    ei(n);
    var r = n.next;
    (n.f & it) !== 0 ? n.parent = null : be(n, t), n = r;
  }
}
function ea(e) {
  for (var t = e.first; t !== null; ) {
    var n = t.next;
    (t.f & Te) === 0 && be(t), t = n;
  }
}
function be(e, t = !0) {
  var n = !1;
  (t || (e.f & ql) !== 0) && e.nodes !== null && e.nodes.end !== null && (ta(
    e.nodes.start,
    /** @type {TemplateNode} */
    e.nodes.end
  ), n = !0), e.f |= Bn, Jr(e, t && !n), ti(e);
  var r = e.nodes && e.nodes.t;
  if (r !== null)
    for (const l of r)
      l.stop();
  rl(e), e.f ^= Bn, e.f |= U;
  var i = e.parent;
  i !== null && i.first !== null && il(e), e.next = e.prev = e.teardown = e.ctx = e.deps = e.dv = e.edges = e.fn = e.nodes = e.ac = e.b = e.r = null;
}
function ta(e, t) {
  for (; e !== null; ) {
    var n = e === t ? null : /* @__PURE__ */ Mn(e);
    Xi(
      /** @type {ChildNode} */
      e
    ), e = n;
  }
}
function il(e) {
  var t = e.parent, n = e.prev, r = e.next;
  n !== null && (n.next = r), r !== null && (r.prev = n), t !== null && (t.first === e && (t.first = r), t.last === e && (t.last = n));
}
function Rt(e, t, n = !0) {
  var r = [];
  e.f |= Br, ll(e, r, !0);
  var i = () => {
    n && be(e), t && t();
  }, l = r.length;
  if (l > 0) {
    var s = Q, u = () => {
      if (!--l) {
        var o = Q;
        try {
          s && (s.derived_cache.clear(), Sr(s)), i();
        } finally {
          s && Sr(o);
        }
      }
    };
    for (var a of r)
      a.out(u);
  } else
    i();
}
function ll(e, t, n) {
  if ((e.f & se) === 0) {
    e.f ^= se;
    var r = e.nodes && e.nodes.t;
    if (r !== null)
      for (const u of r)
        (u.is_global || n) && t.push(u);
    for (var i = e.first; i !== null; ) {
      var l = i.next;
      if ((i.f & it) === 0) {
        var s = (i.f & Dt) !== 0 || // If this is a branch effect without a block effect parent,
        // it means the parent block effect was pruned. In that case,
        // transparency information was transferred to the branch effect.
        (i.f & Te) !== 0 && (e.f & Ue) !== 0;
        ll(i, t, s ? n : !1);
      }
      i = l;
    }
  }
}
function Kn(e) {
  e.f &= ~Br, sl(e, !0);
}
function sl(e, t) {
  if ((e.f & Br) === 0 && (e.f & se) !== 0) {
    e.f ^= se, (e.f & $) === 0 && pt.ensure().schedule(e, X);
    for (var n = e.first; n !== null; ) {
      var r = n.next, i = (n.f & Dt) !== 0 || (n.f & Te) !== 0;
      sl(n, i ? t : !1), n = r;
    }
    var l = e.nodes && e.nodes.t;
    if (l !== null)
      for (const s of l)
        (s.is_global || t) && s.in();
  }
}
function Wr(e, t) {
  if (e.nodes)
    for (var n = e.nodes.start, r = e.nodes.end; n !== null; ) {
      var i = n === r ? null : /* @__PURE__ */ Mn(n);
      st(t, n), n = i;
    }
}
let ci = !1;
function na() {
  ci || (ci = !0, Ys(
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
            t[Hn]?.();
      });
    },
    // In the capture phase to guarantee we get noticed of it (no possibility of stopPropagation)
    { capture: !0 }
  ));
}
function al(e) {
  var t = P, n = I;
  De(null), Ze(null);
  try {
    return e();
  } finally {
    De(t), Ze(n);
  }
}
function Kr(e, t, n, r = n) {
  e.addEventListener(t, () => al(n));
  const i = (
    /** @type {any} */
    e[Hn]
  );
  i ? e[Hn] = () => {
    i(), r(!0);
  } : e[Hn] = () => r(!0), na();
}
let Qe = !1, Zr = 0;
function vi(e, t = kn) {
  Qe = e, Zr = t;
}
let ul = { v: void 0, wv: 0, e: !1, assigned: !1 }, P = null, Ge = !1;
function De(e) {
  P = e;
}
let I = null;
function Ze(e) {
  I = e;
}
let Be = null;
function fl(e) {
  P !== null && ((P.f & mn) !== 0 || (P.f & D) !== 0) && (Be ?? (Be = /* @__PURE__ */ new Set())).add(e);
}
let J = null, Se = 0, Ne = null;
function ra(e) {
  Ne = e;
}
let kn = 1, St = 0, Pt = St;
function di(e) {
  Pt = e;
}
function Qr() {
  return ++kn;
}
function ol(e) {
  return F === null ? (ar(e), e.wv) : (e.f & D) !== 0 ? Ur(
    /** @type {Derived} */
    e
  ).wv : (F.get(e) ?? e).wv;
}
function Zn(e, t) {
  if (e !== null) {
    for (var n = 0; n < t.length; n++)
      if (ol(e[n]) !== t[n]) return !1;
  }
  return !0;
}
function Xr(e, t, n = null) {
  if (e !== null)
    for (var r = 0; r < e.length; r++) {
      var i = e[r];
      if ((i.f & D) === 0) {
        if (ol(i) > t) return !0;
        continue;
      }
      var l = (
        /** @type {Derived} */
        i
      );
      if (F === null ? ar(
        /** @type {Derived} */
        i
      ) : l = Ur(
        /** @type {Derived} */
        i
      ), l.wv > t) {
        var s = l === i ? (i.f & Le) !== 0 : !("dv" in l);
        if (s) return !0;
        if (n === null)
          n = /* @__PURE__ */ new Set();
        else if (n.has(l))
          continue;
        if (Xr(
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
function cl(e) {
  return (e.f & (Ue | lt)) !== 0 && Y?.get_record(e) || e;
}
function fr(e) {
  var t = e.f;
  if ((t & (ee | X)) === 0)
    return !1;
  if ((t & Le) !== 0) {
    if (Xr(e.deps, e.wv)) return !0;
  } else {
    if ((t & ee) !== 0)
      return !0;
    var n = cl(e), r = n.deps, i = n.dv;
    if (i === null) return !0;
    if (F === null)
      for (var l = 0, s = i.length; l < s; l++) {
        var u = (
          /** @type {Value[]} */
          r[l]
        );
        if (ar(u), u.wv !== i[l]) return !0;
      }
    else if (!Zn(r, i))
      return !0;
  }
  return (t & Pe) !== 0 && le(e, $), !1;
}
function vl(e, t, n = !0) {
  var r = e.reactions;
  if (r !== null && !(Be !== null && Be.has(e)))
    for (var i = 0; i < r.length; i++) {
      var l = r[i];
      (l.f & D) !== 0 ? vl(
        /** @type {Derived} */
        l,
        t,
        !1
      ) : t === l && S.schedule(
        /** @type {Effect} */
        l,
        n ? ee : X
      );
    }
}
let ge = null;
function gt(e) {
  e && al(() => e.abort(xr));
}
function Qn(e, t, n = !1) {
  if (t?.ac) {
    for (var r = de; r !== null; r = r.next)
      if (r.records?.get(e) === t && !(n && (r === Y || $r(S, r))))
        return;
    gt(t.ac), t.ac = null;
  }
}
function ia(e, t) {
  var n = S, r = (t & D) !== 0;
  if (!(r && Qe)) {
    var i = n === null || !n.is_fork;
    Qn(e, Y?.records?.get(e), !0), (r ? F === null || i && Lr(e) : i) && gt(e.ac);
    for (var l = de; l !== null; l = l.next)
      $r(n, l) && Qn(e, l.records?.get(e), !0);
  }
}
function dl(e) {
  gt(e.ac), e.ac = ge;
}
function Lr({ deps: e, dv: t }) {
  return t === null || t.some((n, r) => (
    /** @type {Value[]} */
    e[r].wv !== n
  ));
}
function $r(e, t) {
  return e !== null && !e.is_fork && !t.is_fork && t.id < e.id && (F === null || t.previous.size === 0 || e.folded.includes(t));
}
function ei(e) {
  if ((e.f & bn) === 0) return !1;
  e.f ^= bn, gt(e.ac), e.ac = null;
  for (var t = de; t !== null; t = t.next) {
    var n = t.records?.get(e);
    n?.ac && (gt(n.ac), n.ac = null);
  }
  return !0;
}
function la(e) {
  return (e & lt) === 0 && (e & (Ue | _t)) !== (Ue | _t) ? !1 : Y !== null && Y === S;
}
function hl(e) {
  const t = S;
  var n = J, r = Se, i = Ne, l = P, s = Be, u = oe, a = Ge, o = Pt, c = e.f;
  J = /** @type {null | Value[]} */
  null, Se = 0, Ne = null, P = (c & (Te | it)) === 0 ? e : null, Be = null, Kt(e.ctx), Ge = !1, Pt = ++St;
  var v = ge;
  ge = null, (c & bn) !== 0 && ia(e, c);
  try {
    e.f |= mn;
    var _ = (
      /** @type {Function} */
      e.fn
    ), h = _();
    if (e.f |= _t, hi(e, c, h, !1), Ci() && Ne !== null && !Ge && // bail out if the effect didn't read anything
    (J !== null || Se > 0) && (e.f & (D | X | ee)) === 0)
      for (var x = 0; x < /** @type {Source[]} */
      Ne.length; x++)
        vl(
          Ne[x],
          /** @type {Effect} */
          e
        );
    if (l !== null && l !== e) {
      if (St++, l.deps !== null)
        for (let b = 0; b < r; b += 1)
          l.deps[b].rv = St;
      if (n !== null)
        for (const b of n)
          b.rv = St;
      Ne !== null && (i === null ? i = Ne : i.push(.../** @type {Source[]} */
      Ne));
    }
    return h;
  } catch (b) {
    var T = b;
    try {
      T = Js(b);
    } finally {
      hi(e, c, T, T === b);
    }
    return T;
  } finally {
    var d = (
      /** @type {AbortController | null} */
      ge?.signal
    );
    t !== null && d !== void 0 && d.addEventListener("abort", () => {
      if (S !== null) {
        const b = Zt(t);
        b !== S && b.linked && !b.is_fork && S.merge_requests.add(b);
      }
    }), e.f ^= mn, J = n, Se = r, Ne = i, P = l, Be = s, Kt(u), Ge = a, Pt = o, ge = v;
  }
}
function hi(e, t, n, r) {
  var i = e.deps, l = Se + (J === null ? 0 : J.length), s = e.dv;
  if ((e.f & U) !== 0) {
    gt(ge);
    return;
  }
  if (ge !== null && (e.f & bn) === 0 && (gt(ge), ge = null), (t & D) !== 0 && Qe) {
    for (var u = 0, a = 0; a < l; a++) {
      var o = a < Se ? (
        /** @type {Value[]} */
        i[a]
      ) : (
        /** @type {Value[]} */
        J[a - Se]
      );
      u = Math.max(u, kl(o));
    }
    ul = { v: n, wv: u, e: r, assigned: (t & Le) !== 0 };
    return;
  }
  if ((t & D) !== 0 && F === null && de !== null && de.next !== null && pl(
    /** @type {Derived} */
    e,
    t
  ), J === null && F === null && s !== null && l === i?.length && e.edges === i && (t & (Ue | lt)) === 0) {
    for (var c = 0; c < l; c++) s[c] = i[c].wv;
    s.length !== l && (s.length = l), (t & D) !== 0 && _l(
      /** @type {Derived} */
      e,
      n,
      r
    ), (e.ac || ge) && dl(e);
    return;
  }
  sa(e, t, l, n, r);
}
function _l(e, t, n) {
  var r = e.f & ~Le;
  (n || (r & me) !== 0 || !e.equals(t)) && (e.v = t, e.wv = Qr(), r = n ? r | me : r & ~me), e.f = r, Nn(e);
}
function sa(e, t, n, r, i) {
  var l = la(t);
  if (F !== null && (t & D) !== 0) {
    var s = F.get(
      /** @type {Derived} */
      e
    );
    s !== void 0 && s.wv !== /** @type {Derived} */
    e.wv && (l = !0);
  }
  var u = e.deps, a = u;
  (J !== null || Se !== u?.length) && (a = Se === 0 ? J : (
    /** @type {Value[]} */
    u.slice(0, Se).concat(J ?? [])
  ));
  for (var o = !l && F === null && e.dv !== null ? e.dv : [], c = 0; c < n; c++) {
    var v = (
      /** @type {Value[]} */
      a[c]
    );
    o[c] = aa(v), F !== null && (t & D) !== 0 && (o[c] !== v.wv || (v.f & (D | $)) === D) && (l = !0);
  }
  o.length !== n && (o.length = n), !l && F !== null && (t & D) !== 0 && pl(
    /** @type {Derived} */
    e,
    t
  );
  var _ = l || ml(e), h = el() && (e.f & Pe) !== 0, x = e.edges;
  if (_ && x !== null) {
    if (J !== null) {
      e.edges = x = x.slice();
      for (v of J)
        $t.call(x, v) || (x.push(v), h && (v.reactions ?? (v.reactions = [])).push(e));
    }
  } else {
    if (x === u) {
      if (x !== null)
        for (c = Se; c < x.length; c++) Xn(e, x[c]);
      if (h && J !== null)
        for (v of J) (v.reactions ?? (v.reactions = [])).push(e);
    } else {
      var T = new Set(a);
      for (
        v of
        /** @type {Value[]} */
        x
      )
        T.delete(v) || Xn(e, v);
      if (h)
        for (v of T) (v.reactions ?? (v.reactions = [])).push(e);
    }
    e.edges = a;
  }
  if (l) {
    var d = (
      /** @type {Batch} */
      Y
    );
    (d.records ?? (d.records = /* @__PURE__ */ new Map())).set(
      e,
      (t & D) !== 0 ? {
        deps: a,
        dv: o,
        v: r,
        e: i,
        wv: ua(
          /** @type {Derived} */
          e,
          d,
          r,
          i
        ),
        ac: ge
      } : { deps: a, dv: o, ac: ge }
    );
  } else
    e.deps = a, e.dv = o, (e.ac || ge) && dl(e), (t & D) !== 0 && (_l(
      /** @type {Derived} */
      e,
      r,
      i
    ), Y?.records?.delete(e));
}
function pl(e, t) {
  var n = e.dv;
  if (
    // no valid run, or one that doesn't depend on anything — which is only run again if it was invalidated
    !(n === null || n.length === 0 || // an assigned value isn't a run, see `get_view`
    (t & Le) !== 0)
  ) {
    for (var r, i = e.ac, l = i !== null && S !== null && S.is_fork && !i.signal.aborted, s = de; s !== null; s = s.next)
      s !== Y && !s.records?.has(e) && // otherwise, the run's signal was aborted when the derived ran again, or is about to be (see `set_global_signal`)
      (i === null || l || $r(S, s)) && (r ?? (r = {
        deps: e.deps,
        dv: n.slice(),
        v: e.v,
        wv: e.wv,
        e: (t & me) !== 0
      }), (s.records ?? (s.records = /* @__PURE__ */ new Map())).set(e, r));
    l && r !== void 0 && (r.ac = i, e.ac = null);
  }
}
function aa(e) {
  if (F === null) return e.wv;
  if ((e.f & D) !== 0) {
    var t = (
      /** @type {Map<Derived, Derived | DerivedRecord | BatchValue>} */
      Ve
    );
    return t.get(
      /** @type {Derived} */
      e
    )?.wv ?? -1;
  }
  return (F.get(e) ?? e).wv;
}
function ua(e, t, n, r) {
  if (!r) {
    var i = (
      /** @type {DerivedRecord | undefined} */
      t.get_record(e)
    );
    if (i !== void 0 && !i.e && e.equals.call(i, n))
      return i.wv;
    if ((e.f & me) === 0 && e.equals(n)) return e.wv;
  }
  return Qr();
}
function gl(e, t) {
  if (e.deps = t.deps, e.dv = (e.f & D) !== 0 ? t.dv.slice() : t.dv, (e.f & D) !== 0) {
    var n = (
      /** @type {Derived} */
      e
    );
    n.v = t.v, n.wv = /** @type {number} */
    t.wv, n.f = (t.e ? n.f | me : n.f & ~me) & ~Le, Nn(n);
  }
  gt(e.ac), e.ac = t.ac ?? null, t.ac = null;
}
function ml(e) {
  for (var t = de; t !== null; t = t.next)
    if (t.records?.has(e)) return !0;
  return !1;
}
function fa(e) {
  var t = e.edges, n = e.deps;
  if (!(t === n || ml(e))) {
    for (
      var r of
      /** @type {Value[]} */
      t
    )
      (n === null || !$t.call(n, r)) && Xn(e, r);
    e.edges = n;
  }
}
function bl(e, t) {
  var n = e.reactions ?? (e.reactions = []);
  $t.call(n, t) || n.push(t);
}
function Xn(e, t) {
  let n = t.reactions;
  if (n !== null) {
    var r = Ol.call(n, e);
    if (r !== -1) {
      var i = n.length - 1;
      i === 0 ? n = t.reactions = null : (n[r] = n[i], n.pop());
    }
  }
  if (n === null && (t.f & D) !== 0 && // Destroying a child effect while updating a parent effect can cause a dependency to appear
  // to be unused, when in fact it is used by the currently-updating parent. Checking `new_deps`
  // allows us to skip the expensive work of disconnecting and immediately reconnecting it
  (J === null || !$t.call(J, t))) {
    var l = (
      /** @type {Derived} */
      t
    );
    if ((l.f & Pe) !== 0 && (l.f ^= Pe, Ve?.delete(l)), l.v !== Z && Nn(l), ei(l)) {
      le(l, ee), l.dv = null;
      for (var s = de; s !== null; s = s.next) s.records?.delete(l);
      Ve?.delete(l);
    }
    bs(l), ti(l);
  }
}
function ti(e) {
  var t = e.edges;
  if (t !== null)
    for (var n = 0; n < t.length; n++)
      Xn(e, t[n]);
}
function Xt(e) {
  var t = e.f;
  if ((t & U) === 0) {
    le(e, $);
    var n = I;
    I = e;
    try {
      (t & (Ue | Fl)) !== 0 ? ea(e) : Jr(e), rl(e);
      var r = hl(e);
      e.teardown = typeof r == "function" ? r : null, e.wv = kn;
      var i;
    } finally {
      I = n;
    }
  }
}
async function oa() {
  await Promise.resolve(), ks();
}
function E(e) {
  var t = e.f, n = (t & D) !== 0, r = null;
  if (P !== null && !Ge) {
    var i = I !== null && (I.f & U) !== 0;
    if (!i && (Be === null || !Be.has(e))) {
      var l = P.deps;
      if ((P.f & mn) !== 0)
        e.rv < St && (e.rv = St, J === null && l !== null && l[Se] === e ? Se++ : J === null ? J = [e] : J.push(e));
      else {
        r = P;
        var s = P.edges;
        (s === null || !$t.call(s, e)) && (P.edges = s === null ? [e] : [...s, e]), bl(e, P);
      }
    }
  }
  if (Qe) {
    var u = yl(e);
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
    ), c = (o.f & Pe) === 0 && !Ge && P !== null && (P.f & Pe) !== 0, v = (o.f & _t) === 0;
    c && (o.f |= Pe), F !== null ? a = Ur(o) : ar(o), c && !v && (Li(o), wl(o));
  } else F !== null && (a = F.get(e));
  if (r !== null && ca(r, e, a === void 0 ? e.wv : a.wv), a !== void 0 && a !== e) {
    if (a.e) throw a.v;
    return a.v;
  }
  if ((e.f & me) !== 0)
    throw e.v;
  return e.v;
}
function ca(e, t, n) {
  var r = cl(e), i = r.deps;
  r.dv !== null && (i === null || !$t.call(i, t)) && (r.deps = i === null ? [t] : [...i, t], r.dv.push(n));
}
function wl(e) {
  if (e.f |= Pe, e.edges !== null)
    for (const t of e.edges)
      bl(t, e), (t.f & D) !== 0 && (t.f & Pe) === 0 && (Li(
        /** @type {Derived} */
        t
      ), wl(
        /** @type {Derived} */
        t
      ));
}
function yl(e) {
  var t = e.wv > Zr ? void 0 : Q?.reverted_values.get(e);
  if ((e.f & D) === 0) return t;
  var n = (
    /** @type {Derived} */
    e
  ), r = (Q ?? Un()).derived_cache, i = r.get(n);
  if (i !== void 0) return i;
  var l = t ?? F?.get(n), s = l === void 0 ? (n.f & Le) !== 0 : l.assigned, u = l === void 0 && !s ? n.dv : null, a = n.deps ?? [], o = s || u !== null, c = u?.length ?? a.length;
  l ?? (l = {
    v: n.v,
    wv: n.wv,
    e: (n.f & me) !== 0,
    assigned: (n.f & Le) !== 0
  });
  for (var v = 0; o && v < c; v++) {
    var _ = kl(a[v]);
    o = u === null ? _ <= l.wv : _ === u[v];
  }
  return o ? i = l : (sr(n), i = ul, l.wv < i.wv && !l.e && !i.e && n.equals.call(l, i.v) && (i.wv = l.wv)), r.set(n, i), i;
}
function kl(e) {
  return (yl(e) ?? F?.get(e) ?? e).wv;
}
function Cn(e) {
  var t = Ge;
  try {
    return Ge = !0, e();
  } finally {
    Ge = t;
  }
}
const va = ["touchstart", "touchmove"];
function da(e) {
  return va.includes(e);
}
const Tt = /* @__PURE__ */ Symbol("events"), mr = /* @__PURE__ */ Symbol("propagation stopped at"), El = /* @__PURE__ */ new Set(), Dr = /* @__PURE__ */ new Set();
function Re(e, t, n) {
  (t[Tt] ?? (t[Tt] = {}))[e] = n;
}
function or(e) {
  for (var t = 0; t < e.length; t++)
    El.add(e[t]);
  for (var n of Dr)
    n(e);
}
const qn = /* @__PURE__ */ new Map();
function ha(e) {
  var t = /* @__PURE__ */ new Set(), n = (r) => {
    for (var i = 0; i < r.length; i++) {
      var l = r[i];
      if (!t.has(l)) {
        t.add(l);
        var s = da(l);
        for (const o of [e, document]) {
          var u = qn.get(o);
          u === void 0 && (u = /* @__PURE__ */ new Map(), qn.set(o, u));
          var a = u.get(l);
          a === void 0 ? (o.addEventListener(l, _i, { passive: s }), u.set(l, 1)) : u.set(l, a + 1);
        }
      }
    }
  };
  return n(ir(El)), Dr.add(n), () => {
    for (var r of t)
      for (const s of [e, document]) {
        var i = (
          /** @type {Map<string, number>} */
          qn.get(s)
        ), l = (
          /** @type {number} */
          i.get(r)
        );
        --l == 0 ? (s.removeEventListener(r, _i), i.delete(r), i.size === 0 && qn.delete(s)) : i.set(r, l);
      }
    Dr.delete(n);
  };
}
let br = null, wr = !1;
function _i(e) {
  var t = this, n = e.cancelBubble;
  if (!(n && e[mr] === t)) {
    n || delete e[mr];
    var r = (
      /** @type {Node} */
      t.ownerDocument
    ), i = e.type, l = e.composedPath?.() || [], s = (
      /** @type {null | Element} */
      l[0] || e.target
    );
    br = e, wr || (wr = !0, setTimeout(() => {
      wr = !1, br = null;
    }));
    var u = 0, a = br === e && e[Tt];
    if (a) {
      var o = l.indexOf(a);
      if (o !== -1 && (t === document || t === /** @type {any} */
      window)) {
        e[Tt] = t;
        return;
      }
      var c = l.indexOf(t);
      if (c === -1)
        return;
      o <= c && (u = o);
    }
    if (s = /** @type {Element} */
    l[u] || e.target, s !== t) {
      yi(e, "currentTarget", {
        configurable: !0,
        get() {
          return s || r;
        }
      });
      var v = P, _ = I;
      De(null), Ze(null);
      try {
        for (var h, x = []; s !== null && s !== t; ) {
          try {
            var T = s[Tt]?.[i];
            T != null && (!/** @type {any} */
            s.disabled || // DOM could've been updated already by the time this is reached, so we check this as well
            // -> the target could not have been disabled because it emits the event in the first place
            e.target === s) && T.call(s, e);
          } catch (d) {
            h ? x.push(d) : h = d;
          }
          if (e.cancelBubble) {
            n || (e[mr] = t);
            break;
          }
          u++, s = u < l.length ? (
            /** @type {Element} */
            l[u]
          ) : null;
        }
        if (h) {
          for (let d of x)
            queueMicrotask(() => {
              throw d;
            });
          throw h;
        }
      } finally {
        e[Tt] = t, delete e.currentTarget, De(v), Ze(_);
      }
    }
  }
}
const _a = (
  // We gotta write it like this because after downleveling the pure comment may end up in the wrong location
  globalThis?.window?.trustedTypes && /* @__PURE__ */ globalThis.window.trustedTypes.createPolicy("svelte-trusted-html", {
    /** @param {string} html */
    createHTML: (e) => e
  })
);
function pa(e) {
  return (
    /** @type {string} */
    _a?.createHTML(e) ?? e
  );
}
function ga(e) {
  var t = Ps("template");
  return Gs(t, pa(e.replaceAll("<!>", "<!---->"))), t.content;
}
function Ir(e, t) {
  var n = (
    /** @type {Effect} */
    I
  );
  n.nodes === null && (n.nodes = { start: e, end: t, a: null, t: null });
}
// @__NO_SIDE_EFFECTS__
function we(e, t) {
  var n = (t & Yl) !== 0, r = (t & Jl) !== 0, i, l = !e.startsWith("<!>");
  return () => {
    i === void 0 && (i = ga(l ? e : "<!>" + e), n || (i = /** @type {TemplateNode} */
    /* @__PURE__ */ wn(i)));
    var s = (
      /** @type {TemplateNode} */
      r || Yi ? Us(i, !0) : Bs(i, !0)
    );
    if (n) {
      var u = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ wn(s)
      ), a = (
        /** @type {TemplateNode} */
        Zi(s)
      );
      Ir(u, a);
    } else
      Ir(s, s);
    return s;
  };
}
function pi() {
  var e = Qt(), t = Ls(""), n = Ft();
  return st(e, t), st(e, n), Ir(t, n), e;
}
function B(e, t) {
  e !== null && yn(
    e,
    /** @type {Node} */
    t
  );
}
function ma(e) {
  let t = 0, n = It(0), r;
  return () => {
    el() && (E(n), Yr(() => (t === 0 && (r = Cn(() => e(() => ui(n)))), t += 1, () => {
      rt(() => {
        t -= 1, t === 0 && (r?.(), r = void 0, ui(n));
      });
    })));
  };
}
var ba = Dt | en;
function wa(e, t, n, r) {
  new ya(e, t, n, r);
}
var Me, Vr, Ce, Mt, re, ve, ue, ke, tt, Ct, Jt, Wt, He, nt, tr, z, ka, Ea, Fr, Xe, xa, qr, Gn, zr;
class ya {
  /**
   * @param {TemplateNode} node
   * @param {BoundaryProps} props
   * @param {((anchor: Node) => void)} children
   * @param {((error: unknown) => unknown) | undefined} [transform_error]
   */
  constructor(t, n, r, i) {
    C(this, z);
    /** @type {Boundary | null} */
    K(this, "parent");
    K(this, "is_pending", !1);
    /**
     * API-level transformError transform function. Transforms errors before they reach the `failed` snippet.
     * Inherited from parent boundary, or defaults to identity.
     * @type {(error: unknown) => unknown}
     */
    K(this, "transform_error");
    /** @type {TemplateNode} */
    C(this, Me);
    /** @type {TemplateNode | null} */
    C(this, Vr, null);
    /** @type {BoundaryProps} */
    C(this, Ce);
    /** @type {((anchor: Node) => void)} */
    C(this, Mt);
    /** @type {Effect} */
    C(this, re);
    /** @type {Effect | null} */
    C(this, ve, null);
    /** @type {Effect | null} */
    C(this, ue, null);
    /** @type {Effect | null} */
    C(this, ke, null);
    /** @type {DocumentFragment | null} */
    C(this, tt, null);
    C(this, Ct, 0);
    C(this, Jt, !1);
    /**
     * User effects created inside this boundary. They will run when the boundary is revealed
     * @type {Effect[]}
     */
    C(this, Wt, []);
    /**
     * Async effects that are currently in flight, grouped by the batch that started them.
     * A speculative fork's work must not hold up the real world's boundary.
     * @type {Map<Batch, Map<Effect, number>>}
     */
    C(this, He, /* @__PURE__ */ new Map());
    /**
     * A source containing the number of pending async deriveds/expressions.
     * Only created if `$effect.pending()` is used inside the boundary,
     * otherwise updating the source results in needless `Batch.ensure()`
     * calls followed by no-op flushes
     * @type {Source<number> | null}
     */
    C(this, nt, null);
    C(this, tr, ma(() => (R(this, nt, It(f(this, Ct))), () => {
      R(this, nt, null);
    })));
    R(this, Me, t), R(this, Ce, n), R(this, Mt, (l) => {
      var s = (
        /** @type {Effect} */
        I
      );
      s.b = this, s.f |= kt, r(l);
    }), this.parent = /** @type {Effect} */
    I.b, this.transform_error = i ?? this.parent?.transform_error ?? ((l) => l), R(this, re, ur(() => {
      k(this, z, qr).call(this);
    }, ba));
  }
  /**
   * Defer an effect inside a pending boundary until the boundary resolves
   * @param {Effect} effect
   */
  defer_effect(t) {
    f(this, Wt).push(t);
  }
  has_pending_snippet() {
    return !!f(this, Ce).pending;
  }
  /**
   * @param {Batch} batch
   */
  is_ready(t) {
    if (t.is_fork && f(this, He).size > 0)
      return !1;
    for (const [n, r] of f(this, He))
      if (!n.is_fork) {
        for (const i of r.keys())
          if (t.is_blocked_by(i, f(this, ve)))
            return !1;
      }
    return !0;
  }
  /**
   * @param {Effect[]} effects
   */
  reveal(t) {
    this.is_pending = !1;
    for (const n of f(this, Wt))
      le(n, ee), t.push(n);
    f(this, Wt).length = 0, f(this, ue) && Rt(f(this, ue), () => {
      R(this, ue, null);
    }), f(this, tt) && (yn(f(this, Me), f(this, tt)), R(this, tt, null));
  }
  /**
   * @param {Effect} effect
   * @param {Batch} batch
   */
  increment(t, n) {
    var r = f(this, He).get(n);
    r === void 0 && f(this, He).set(n, r = /* @__PURE__ */ new Map());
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
      f(this, He).get(n)
    ), i = (
      /** @type {number} */
      r.get(t)
    );
    i === 1 ? (r.delete(t), r.size === 0 && f(this, He).delete(n), rt(() => {
      this.is_pending && !k(this, z, Xe).call(this) && pt.ensure().schedule(f(this, re), X);
    })) : r.set(t, i - 1);
  }
  /**
   * Update the source that powers `$effect.pending()` inside this boundary.
   * Do not call from inside the class
   * @param {1 | -1} d
   */
  update_effect_pending(t) {
    R(this, Ct, f(this, Ct) + t), !(!f(this, nt) || f(this, Jt)) && (R(this, Jt, !0), rt(() => {
      R(this, Jt, !1), f(this, nt) && Jn(f(this, nt), f(this, Ct));
    }));
  }
  get_effect_pending() {
    return f(this, tr).call(this), E(
      /** @type {Source<number>} */
      f(this, nt)
    );
  }
  /** @param {unknown} error */
  error(t) {
    if (t === Si || !f(this, Ce).onerror && !f(this, Ce).failed)
      throw t;
    S?.is_fork ? (f(this, ve) && S.skip_effect(f(this, ve)), f(this, ue) && S.skip_effect(f(this, ue)), f(this, ke) && S.skip_effect(f(this, ke)), S.oncommit(() => {
      k(this, z, Xe).call(this) || k(this, z, zr).call(this, t);
    })) : k(this, z, zr).call(this, t);
  }
}
Me = new WeakMap(), Vr = new WeakMap(), Ce = new WeakMap(), Mt = new WeakMap(), re = new WeakMap(), ve = new WeakMap(), ue = new WeakMap(), ke = new WeakMap(), tt = new WeakMap(), Ct = new WeakMap(), Jt = new WeakMap(), Wt = new WeakMap(), He = new WeakMap(), nt = new WeakMap(), tr = new WeakMap(), z = new WeakSet(), ka = function() {
  try {
    R(this, ve, xe(() => f(this, Mt).call(this, f(this, Me))));
  } catch (t) {
    this.error(t);
  }
}, /**
 * @param {unknown} error The deserialized error from the server's hydration comment
 */
Ea = function(t) {
  const n = f(this, Ce).failed, { reset: r, invoke_onerror: i } = k(this, z, Fr).call(this, t);
  rt(i), n && R(this, ke, xe(() => {
    n(
      f(this, Me),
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
Fr = function(t) {
  var n = !1, r = !1;
  const i = () => {
    if (!k(this, z, Xe).call(this)) {
      if (n) {
        Ql();
        return;
      }
      n = !0, r && us(), f(this, ke) !== null && Rt(f(this, ke), () => {
        R(this, ke, null);
      }), k(this, z, Gn).call(this, () => {
        k(this, z, qr).call(this);
      });
    }
  };
  return { reset: i, invoke_onerror: () => {
    if (!k(this, z, Xe).call(this))
      try {
        r = !0, f(this, Ce).onerror?.(t, i), r = !1;
      } catch (s) {
        Ke(s, f(this, re) && f(this, re).parent);
      }
  } };
}, Xe = function() {
  return (f(this, re).f & (U | Bn)) !== 0;
}, xa = function() {
  const t = f(this, Ce).pending;
  t && (this.is_pending = !0, R(this, ue, xe(() => t(f(this, Me)))), rt(() => {
    if (!k(this, z, Xe).call(this)) {
      var n = R(this, tt, Qt()), r = Ft();
      st(n, r), R(this, ve, k(this, z, Gn).call(this, () => {
        try {
          return xe(() => f(this, Mt).call(this, r));
        } catch (i) {
          try {
            this.error(i);
          } catch (l) {
            Ke(l, f(this, re).parent);
          }
          return null;
        }
      })), f(this, ve) !== null && f(this, He).size === 0 && (this.is_pending = !1, yn(f(this, Me), n), R(this, tt, null), Rt(
        /** @type {Effect} */
        f(this, ue),
        () => {
          R(this, ue, null);
        }
      ));
    }
  }));
}, qr = function() {
  try {
    if (this.is_pending = this.has_pending_snippet(), R(this, Ct, 0), R(this, ve, xe(() => {
      f(this, Mt).call(this, f(this, Me));
    })), f(this, He).size === 0)
      this.is_pending = !1;
    else {
      const n = f(this, Ce).pending;
      if (n) {
        var t = R(this, tt, Qt());
        Wr(f(this, ve), t), R(this, ue, xe(() => n(f(this, Me))));
      }
    }
  } catch (n) {
    this.error(n);
  }
}, /**
 * @template T
 * @param {() => T} fn
 */
Gn = function(t) {
  var n = I, r = P, i = oe;
  Ze(f(this, re)), De(f(this, re)), Kt(f(this, re).ctx);
  try {
    return pt.ensure(), t();
  } finally {
    Ze(n), De(r), Kt(i);
  }
}, /**
 * @param {unknown} error
 */
zr = function(t) {
  f(this, ve) && (be(f(this, ve)), R(this, ve, null)), f(this, ue) && (be(f(this, ue)), R(this, ue, null)), f(this, ke) && (be(f(this, ke)), R(this, ke, null));
  let n = f(this, Ce).failed;
  const r = (i) => {
    if (k(this, z, Xe).call(this)) return;
    const { reset: l, invoke_onerror: s } = k(this, z, Fr).call(this, i);
    s(), n && !k(this, z, Xe).call(this) && R(this, ke, k(this, z, Gn).call(this, () => {
      try {
        return xe(() => {
          var u = (
            /** @type {Effect} */
            I
          );
          u.b = this, u.f |= kt, n(
            f(this, Me),
            () => i,
            () => l
          );
        });
      } catch (u) {
        return Ke(
          u,
          /** @type {Effect} */
          f(this, re).parent
        ), null;
      }
    }));
  };
  rt(() => {
    if (!k(this, z, Xe).call(this)) {
      var i;
      try {
        i = this.transform_error(t);
      } catch (l) {
        Ke(l, f(this, re) && f(this, re).parent);
        return;
      }
      i !== null && typeof i == "object" && typeof /** @type {any} */
      i.then == "function" ? i.then(
        r,
        /** @param {unknown} e */
        (l) => Ke(l, f(this, re) && f(this, re).parent)
      ) : r(i);
    }
  });
};
function _e(e, t) {
  var n = t == null ? "" : typeof t == "object" ? `${t}` : t;
  n !== /** @type {any} */
  (e[un] ?? (e[un] = $i(e))) && (e[un] = n, zs(e, `${n}`));
}
function Sa(e, t) {
  return Ta(e, t);
}
function Ta(e, t) {
  return Aa(e, t);
}
function Aa(e, { target: t, anchor: n, props: r = {}, events: i, context: l, intro: s = !0, transformError: u, renderer: a }) {
  var o = void 0, c = Qs(() => {
    var v = n ?? /** @type {Text} */
    st(
      /** @type {Node} */
      t,
      Ft()
    );
    wa(
      /** @type {TemplateNode} */
      v,
      {
        pending: () => {
        }
      },
      (h) => {
        tn({});
        var x = (
          /** @type {ComponentContext} */
          oe
        );
        l && (x.c = l), i && (r.$$events = i), o = e(h, r) || Mi(), nn();
      },
      u
    );
    var _ = a ? null : ha(
      /** @type {EventTarget} */
      t
    );
    return () => {
      if (_?.(), v !== n) {
        var h = Qi(
          /** @type {Node} */
          v
        );
        h && qs(
          h,
          /** @type {ChildNode} */
          v
        );
      }
    };
  });
  return Hr.set(o, c), o;
}
let Hr = /* @__PURE__ */ new WeakMap();
function Na(e, t) {
  const n = Hr.get(e);
  return n ? (Hr.delete(e), n(t)) : Promise.resolve();
}
var Je, We, je, Ot, Sn, nr, Tn, An;
class Ma {
  /**
   * @param {TemplateNode} anchor
   * @param {boolean} transition
   */
  constructor(t, n = !0) {
    /** @type {TemplateNode} */
    K(this, "anchor");
    /** @type {Map<Batch, Key>} */
    C(this, Je, /* @__PURE__ */ new Map());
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
    C(this, We, /* @__PURE__ */ new Map());
    /**
     * Similar to #onscreen with respect to the keys, but contains branches that are not yet
     * in the DOM, because their insertion is deferred.
     * @type {Map<Key, Branch>}
     */
    C(this, je, /* @__PURE__ */ new Map());
    /**
     * Keys of effects that are currently outroing
     * @type {Set<Key>}
     */
    C(this, Ot, /* @__PURE__ */ new Set());
    /**
     * Whether to pause (i.e. outro) on change, or destroy immediately.
     * This is necessary for `<svelte:element>`
     */
    C(this, Sn, !0);
    /**
     * The renderer that was active when this BranchManager was created.
     * Needed so that #commit can push the correct renderer when doing DOM operations
     * outside of an effect context (e.g. as a batch commit callback).
     * @type {Renderer | null}
     */
    C(this, nr, null);
    /**
     * @param {Batch} batch
     */
    C(this, Tn, (t) => {
      if (f(this, Je).has(t)) {
        var n = (
          /** @type {Key} */
          f(this, Je).get(t)
        ), r = f(this, We).get(n);
        if (r)
          Kn(r), f(this, Ot).delete(n);
        else {
          var i = f(this, je).get(n);
          i && (Kn(i.effect), f(this, We).set(n, i.effect), f(this, je).delete(n), Xi(
            /** @type {ChildNode} */
            Zi(i.fragment)
          ), yn(this.anchor, i.fragment), r = i.effect, r.f &= ~fe);
        }
        f(this, An).call(this, t);
        for (const [l, s] of f(this, We)) {
          if (l === n || f(this, Ot).has(l)) continue;
          const u = () => {
            if (Array.from(f(this, Je).values()).includes(l)) {
              var o = Qt();
              Wr(s, o), st(o, Ft()), f(this, je).set(l, { effect: s, fragment: o });
            } else
              be(s);
            f(this, Ot).delete(l), f(this, We).delete(l);
          };
          f(this, Sn) || !r ? (f(this, Ot).add(l), Rt(s, u, !1)) : u();
        }
      }
    });
    /**
     * @param {Batch} batch
     */
    C(this, An, (t) => {
      for (const r of f(this, Je).keys())
        (r === t || !r.linked) && f(this, Je).delete(r);
      const n = Array.from(f(this, Je).values());
      for (const [r, i] of f(this, je))
        n.includes(r) || (be(i.effect), f(this, je).delete(r));
    });
    this.anchor = t, R(this, Sn, n), R(this, nr, Oi);
  }
  /**
   *
   * @param {any} key
   * @param {null | ((target: TemplateNode) => void)} fn
   */
  ensure(t, n) {
    var r = (
      /** @type {Batch} */
      S
    ), i = Ki();
    if (n && !f(this, We).has(t) && !f(this, je).has(t))
      if (i) {
        var l = Qt(), s = Ft();
        st(l, s);
        var u = xe(() => n(s));
        u.f |= fe, r.unskip_new_effect(u), f(this, je).set(t, { effect: u, fragment: l });
      } else
        f(this, We).set(
          t,
          xe(() => n(this.anchor))
        );
    if (f(this, Je).set(r, t), i) {
      for (const [a, o] of f(this, We))
        a === t ? r.unskip_effect(o) : r.skip_effect(o);
      for (const [a, o] of f(this, je))
        a === t ? r.unskip_effect(o.effect) : r.skip_effect(o.effect);
      r.oncommit(f(this, Tn)), r.ondiscard(f(this, An));
    } else
      f(this, Tn).call(this, r);
  }
}
Je = new WeakMap(), We = new WeakMap(), je = new WeakMap(), Ot = new WeakMap(), Sn = new WeakMap(), nr = new WeakMap(), Tn = new WeakMap(), An = new WeakMap();
function $n(e, t, n = !1) {
  var r = new Ma(e), i = n ? Dt : 0;
  function l(s, u) {
    r.ensure(s, u);
  }
  ur(() => {
    var s = !1;
    t((u, a = 0) => {
      s = !0, l(a, u);
    }), s || l(-1, null);
  }, i);
}
function et(e, t) {
  return t;
}
function Ca(e, t, n) {
  for (var r = [], i = t.length, l, s = 0; s < i; s++) {
    let c = t[s];
    Rt(
      c,
      () => {
        if (l) {
          if (l.pending.delete(c), l.done.add(c), l.pending.size === 0) {
            var v = (
              /** @type {Set<EachOutroGroup>} */
              e.outrogroups
            );
            jr(e, ir(l.done)), v.delete(l), v.size === 0 && (e.outrogroups = null);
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
        Qi(a)
      );
      Rs(o), st(o, a), e.items.clear();
    }
    jr(e, t, !u);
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
function xl(e) {
  var t = /* @__PURE__ */ new Set();
  for (const n of e.pending.values())
    for (const r of n)
      t.add(
        /** @type {EachItem} */
        e.items.get(r).e
      );
  return t;
}
function jr(e, t, n = !0) {
  for (var r = e.pending.size > 0 ? xl(e) : void 0, i = 0; i < t.length; i++) {
    var l = t[i];
    if (r?.has(l)) {
      l.f |= fe;
      const s = Qt();
      Wr(l, s), l !== e.effect.last && (Fe(e, l.prev, l.next), Fe(e, e.effect.last, l), Fe(e, l, null));
    } else
      be(t[i], n);
  }
}
function Oa(e, t) {
  if (e.outrogroups !== null) {
    for (const n of e.outrogroups)
      if (n.pending.has(t) || n.done.has(t)) return !0;
  }
  return !1;
}
var gi = /* @__PURE__ */ new WeakMap(), mi = {};
function bi() {
  var e = gi.get(mi);
  if (e) return e;
  var t = Ft();
  return gi.set(mi, t), t;
}
function Oe(e, t, n, r, i, l = null) {
  var s = e, u = /* @__PURE__ */ new Map(), a = (t & xi) !== 0;
  if (a) {
    var o = (
      /** @type {Element} */
      e
    );
    s = /** @type {Text} */
    st(o, Ft());
  }
  var c = null, v = /* @__PURE__ */ gs(() => {
    var H = n();
    return (
      /** @type {V[]} */
      rr(H) ? H : H == null ? [] : ir(H)
    );
  }), _ = /* @__PURE__ */ new Map(), h = !0;
  function x(H) {
    if ((L.effect.f & U) === 0) {
      L.pending.delete(H);
      var O = E(v);
      L.fallback = c, Ra(L, O, s, t, r), c !== null && (O.length === 0 ? (c.f & fe) === 0 ? Kn(c) : (c.f ^= fe, dn(c, null, s)) : Rt(c, () => {
        c = null;
      })), d();
    }
  }
  function T(H) {
    L.pending.delete(H), (L.effect.f & U) === 0 && d();
  }
  function d() {
    for (var H, O = L.effect.last; O !== null; ) {
      var te = O.prev;
      if ((O.f & Te) !== 0 && O !== c) {
        if ((O.f & fe) === 0) break;
        H ?? (H = xl(L)), !H.has(O) && !Oa(L, O) && be(O);
      }
      O = te;
    }
  }
  var b = ur(() => {
    for (var H = (
      /** @type {V[]} */
      E(v)
    ), O = H.length, te = /* @__PURE__ */ new Set(), V = (
      /** @type {Batch} */
      S
    ), w = Ki(), g = 0; g < O; g += 1) {
      var p = H[g], A = r(p, g), j = h ? null : u.get(A);
      j ? (j.v && Jn(j.v, p), j.i && Jn(j.i, g), w && V.unskip_effect(j.e)) : (j = Pa(
        u,
        h ? s : bi(),
        p,
        A,
        g,
        i,
        t,
        n
      ), h || (j.e.f |= fe, w && V.unskip_new_effect(j.e)), u.set(A, j)), te.add(A);
    }
    if (O === 0 && l && !c && (h ? c = xe(() => l(s)) : (c = xe(() => l(bi())), c.f |= fe, w && V.unskip_new_effect(c))), w && c !== null && (O === 0 ? V.unskip_effect(c) : V.skip_effect(c)), O > te.size && es(), !h)
      if (_.set(V, te), w) {
        for (const [ne, qt] of u)
          te.has(ne) || V.skip_effect(qt.e);
        V.oncommit(x), V.ondiscard(T);
      } else
        x(V);
    E(v);
  }), L = { effect: b, flags: t, items: u, pending: _, outrogroups: null, fallback: c };
  h = !1;
}
function sn(e) {
  for (; e !== null && (e.f & Te) === 0; )
    e = e.next;
  return e;
}
function Ra(e, t, n, r, i) {
  var l = (r & Bl) !== 0, s = t.length, u = e.items, a = sn(e.effect.first), o, c = null, v, _ = [], h = [], x, T, d, b;
  if (l)
    for (b = 0; b < s; b += 1)
      x = t[b], T = i(x, b), d = /** @type {EachItem} */
      u.get(T).e, (d.f & fe) === 0 && (d.nodes?.a?.measure(), (v ?? (v = /* @__PURE__ */ new Set())).add(d));
  for (b = 0; b < s; b += 1) {
    if (x = t[b], T = i(x, b), d = /** @type {EachItem} */
    u.get(T).e, e.outrogroups !== null)
      for (const A of e.outrogroups)
        A.pending.delete(d), A.done.delete(d);
    if ((d.f & se) !== 0 && (Kn(d), l && (d.nodes?.a?.unfix(), (v ?? (v = /* @__PURE__ */ new Set())).delete(d))), (d.f & fe) !== 0)
      if (d.f ^= fe, d === a)
        dn(d, null, n);
      else {
        var L = c ? c.next : a;
        d === e.effect.last && (e.effect.last = d.prev), d.prev && (d.prev.next = d.next), d.next && (d.next.prev = d.prev), Fe(e, c, d), Fe(e, d, L), dn(d, L, n), c = d, _ = [], h = [], a = sn(c.next);
        continue;
      }
    if (d !== a) {
      if (o !== void 0 && o.has(d)) {
        if (_.length < h.length) {
          var H = h[0], O;
          c = H.prev;
          var te = _[0], V = _[_.length - 1];
          for (O = 0; O < _.length; O += 1)
            dn(_[O], H, n);
          for (O = 0; O < h.length; O += 1)
            o.delete(h[O]);
          Fe(e, te.prev, V.next), Fe(e, c, te), Fe(e, V, H), a = H, c = V, b -= 1, _ = [], h = [];
        } else
          o.delete(d), dn(d, a, n), Fe(e, d.prev, d.next), Fe(e, d, c === null ? e.effect.first : c.next), Fe(e, c, d), c = d;
        continue;
      }
      for (_ = [], h = []; a !== null && a !== d; )
        (o ?? (o = /* @__PURE__ */ new Set())).add(a), h.push(a), a = sn(a.next);
      if (a === null)
        continue;
    }
    (d.f & fe) === 0 && _.push(d), c = d, a = sn(d.next);
  }
  if (e.outrogroups !== null) {
    for (const A of e.outrogroups)
      A.pending.size === 0 && (jr(e, ir(A.done)), e.outrogroups?.delete(A));
    e.outrogroups.size === 0 && (e.outrogroups = null);
  }
  if (a !== null || o !== void 0) {
    var w = [];
    if (o !== void 0)
      for (d of o)
        (d.f & se) === 0 && w.push(d);
    for (; a !== null; )
      (a.f & se) === 0 && a !== e.fallback && w.push(a), a = sn(a.next);
    var g = w.length;
    if (g > 0) {
      var p = (r & xi) !== 0 && s === 0 ? n : null;
      if (l) {
        for (b = 0; b < g; b += 1)
          w[b].nodes?.a?.measure();
        for (b = 0; b < g; b += 1)
          w[b].nodes?.a?.fix();
      }
      Ca(e, w, p);
    }
  }
  l && rt(() => {
    if (v !== void 0)
      for (d of v)
        d.nodes?.a?.apply();
  });
}
function Pa(e, t, n, r, i, l, s, u) {
  var a = (s & Vl) !== 0 ? (s & Ul) === 0 ? /* @__PURE__ */ Ns(n, !1, !1) : It(n) : null, o = (s & Gl) !== 0 ? It(i) : null;
  return {
    v: a,
    i: o,
    e: xe(() => (l(t, a ?? n, o ?? i, u), () => {
      e.delete(r);
    }))
  };
}
function dn(e, t, n) {
  if (e.nodes)
    for (var r = e.nodes.start, i = e.nodes.end, l = t && (t.f & fe) === 0 ? (
      /** @type {EffectNodes} */
      t.nodes.start
    ) : n; r !== null; ) {
      var s = (
        /** @type {TemplateNode} */
        /* @__PURE__ */ Mn(r)
      );
      if (yn(l, r), r === i)
        return;
      r = s;
    }
}
function Fe(e, t, n) {
  t === null ? e.effect.first = n : t.next = n, n === null ? e.effect.last = t : n.prev = t;
}
function La(e, t) {
  t ? Vs(e, "selected") || Ds(e, "selected", "") : js(e, "selected");
}
function Da(e, t) {
  var n = e.__defaultValue, r = e.multiple, i = r ? n ?? [] : null;
  if (!(r && !rr(i))) {
    e.selectedIndex;
    for (var l of e.options) {
      var s = Bt(l);
      La(
        l,
        r ? (
          /** @type {any[]} */
          i.includes(s)
        ) : Ui(s, n)
      );
    }
  }
}
function Sl(e, t, n = !1) {
  if (e.multiple) {
    if (t == null)
      return;
    if (!rr(t))
      return Zl();
    for (var r of e.options)
      r.selected = t.includes(Bt(r));
    return;
  }
  for (r of e.options) {
    var i = Bt(r);
    if (Ui(i, t)) {
      r.selected = !0;
      return;
    }
  }
  (!n || t !== void 0) && (e.selectedIndex = -1);
}
function ot(e) {
  var t = new MutationObserver((n) => {
    n.every(Ia) || ("__defaultValue" in e && Da(e), "__value" in e && Sl(e, e.__value));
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
  }), tl(() => {
    t.disconnect();
  });
}
function ct(e, t, n = t) {
  var r = /* @__PURE__ */ new WeakSet(), i = !0;
  Kr(e, "change", (l) => {
    var s = l ? "[selected]" : ":checked", u;
    if (e.multiple)
      u = [].map.call(e.querySelectorAll(s), Bt);
    else {
      var a = e.querySelector(s) ?? // will fall back to first non-disabled option if no option is selected
      e.querySelector("option:not([disabled])");
      u = a && Bt(a);
    }
    n(u), e.__value = u, S !== null && r.add(S);
  }), Xs(() => {
    var l = t();
    if (!(e === document.activeElement && r.has(
      /** @type {Batch} */
      Y
    ))) {
      if (Sl(e, l, i), i && l === void 0) {
        var s = e.querySelector(":checked");
        s !== null && (l = Bt(s), n(l));
      }
      e.__value = l, i = !1;
    }
  });
}
function Bt(e) {
  return "__value" in e ? e.__value : e.value;
}
function Ia(e) {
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
const Fa = /* @__PURE__ */ Symbol("is custom element"), qa = /* @__PURE__ */ Symbol("is html");
function za(e, t) {
  var n = Ha(e);
  n.checked !== (n.checked = // treat null and undefined the same for the initial value
  t ?? void 0) && Hs(e, t);
}
function Ha(e) {
  return (
    /** @type {Record<string | symbol, unknown>} **/
    /** @type {any} */
    e[zn] ?? (e[zn] = {
      [Fa]: Fs(e).includes("-"),
      [qa]: e.namespaceURI === Wl
    })
  );
}
function pe(e, t, n = t) {
  var r = /* @__PURE__ */ new WeakSet();
  Kr(e, "input", async (i) => {
    var l = i ? e.defaultValue : e.value;
    if (l = yr(e) ? kr(l) : l, n(l), S !== null && r.add(S), await oa(), l !== (l = t())) {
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
  Cn(t) == null && e.value && (n(yr(e) ? kr(e.value) : e.value), S !== null && r.add(S)), Yr(() => {
    var i = t();
    e === document.activeElement && r.has(
      /** @type {Batch} */
      Y
    ) || yr(e) && i === kr(e.value) || e.type === "date" && !i && !e.value || i !== e.value && (e.value = i ?? "");
  });
}
function ja(e, t, n = t) {
  Kr(e, "change", (r) => {
    var i = r ? e.defaultChecked : e.checked;
    n(i);
  }), // If we are hydrating and the value has since changed,
  // then use the update value from the input instead.
  // If defaultChecked is set, then checked == defaultChecked
  Cn(t) == null && n(e.checked), Yr(() => {
    var r = t();
    e.checked = !!r;
  });
}
function yr(e) {
  var t = e.type;
  return t === "number" || t === "range";
}
function kr(e) {
  return e === "" ? null : +e;
}
function Tl(e, t, n, r) {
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
  var a = !1, o = /* @__PURE__ */ lr(() => (a = !1, u())), c = (
    /** @type {Effect} */
    I
  );
  return (
    /** @type {() => V} */
    (function(v, _) {
      if (arguments.length > 0) {
        const h = _ ? E(o) : v;
        return ce(o, h), a = !0, i !== void 0 && (i = h), v;
      }
      return Qe && a || (c.f & U) !== 0 ? o.v : E(o);
    })
  );
}
function Va(e) {
  oe === null && $l(), Zs(() => {
    const t = Cn(e);
    if (typeof t == "function") return (
      /** @type {() => void} */
      t
    );
  });
}
Os();
const Ga = "5";
var wi;
typeof window < "u" && ((wi = globalThis.__svelte ?? (globalThis.__svelte = {})).v ?? (wi.v = /* @__PURE__ */ new Set())).add(Ga);
var Er = /* @__PURE__ */ we("<option> </option>"), Ba = /* @__PURE__ */ we('<details class="te-sec" open=""><summary>Page</summary> <div class="te-grid"><label class="te-field"><span>Title</span> <input type="text" placeholder="Tessera"/></label> <label class="te-field"><span>Tagline</span> <input type="text" placeholder="Self-hosted services, one tile each"/></label> <label class="te-field"><span>Theme</span> <select></select></label> <label class="te-field"><span>Density</span> <select></select></label> <label class="te-field"><span>Accent</span> <input type="color"/></label> <label class="te-field"><span>Columns (0 = auto)</span> <input type="number" min="0" max="12"/></label> <label class="te-field"><span>Status refresh (s, 0 = off)</span> <input type="number" min="0" max="3600"/></label> <label class="te-field te-field--check"><span>Reachability dots</span> <input type="checkbox"/></label> <label class="te-field"><span>Endpoint a card offers first</span> <select></select></label></div></details>');
function Ua(e, t) {
  tn(t, !0);
  let n = Tl(t, "cfg");
  const r = [
    { kind: "public", label: "Public" },
    { kind: "lan", label: "LAN" },
    { kind: "mesh", label: "Mesh" }
  ];
  var i = Ba(), l = m(N(i), 2), s = N(l), u = m(N(s), 2), a = m(s, 2), o = m(N(a), 2), c = m(a, 2), v = m(N(c), 2);
  Oe(v, 21, () => t.meta?.theme_modes ?? ["auto", "dark", "light"], et, (g, p) => {
    var A = Er(), j = he(A, !0), ne = {};
    ie(() => {
      _e(j, E(p)), ne !== (ne = E(p)) && (A.value = (A.__value = ne) ?? "");
    }), B(g, A);
  }), ot(v);
  var _ = m(c, 2), h = m(N(_), 2);
  Oe(h, 21, () => t.meta?.densities ?? ["comfortable", "compact"], et, (g, p) => {
    var A = Er(), j = he(A, !0), ne = {};
    ie(() => {
      _e(j, E(p)), ne !== (ne = E(p)) && (A.value = (A.__value = ne) ?? "");
    }), B(g, A);
  }), ot(h);
  var x = m(_, 2), T = m(N(x), 2), d = m(x, 2), b = m(N(d), 2), L = m(d, 2), H = m(N(L), 2), O = m(L, 2), te = m(N(O), 2), V = m(O, 2), w = m(N(V), 2);
  Oe(w, 21, () => r, et, (g, p) => {
    var A = Er(), j = he(A, !0), ne = {};
    ie(() => {
      _e(j, E(p).label), ne !== (ne = E(p).kind) && (A.value = (A.__value = ne) ?? "");
    }), B(g, A);
  }), ot(w), pe(u, () => n().title, (g) => n().title = g), pe(o, () => n().tagline, (g) => n().tagline = g), ct(v, () => n().theme.mode, (g) => n().theme.mode = g), ct(h, () => n().theme.density, (g) => n().theme.density = g), pe(T, () => n().theme.accent, (g) => n().theme.accent = g), pe(b, () => n().layout.columns, (g) => n().layout.columns = g), pe(H, () => n().refresh_seconds, (g) => n().refresh_seconds = g), ja(te, () => n().show_status, (g) => n().show_status = g), ct(w, () => n().defaults.endpoint_kind, (g) => n().defaults.endpoint_kind = g), B(e, i), nn();
}
var Ya = /* @__PURE__ */ we('<div class="te-row"><input type="text" placeholder="id" aria-label="Group id"/> <input type="text" placeholder="Name" aria-label="Group name"/> <input type="text" placeholder="Description (optional)" aria-label="Group description"/> <button class="btn btn--ghost" type="button">Remove</button></div>'), Ja = /* @__PURE__ */ we('<details class="te-sec"><summary>Groups <span class="te-count"> </span></summary> <!> <button class="btn btn--ghost te-add" type="button">Add group</button></details>');
function Wa(e, t) {
  tn(t, !0);
  function n() {
    t.cfg.groups.push({ id: "", name: "New group", description: "" });
  }
  function r(c) {
    const [v] = t.cfg.groups.splice(c, 1);
    if (v)
      for (const _ of t.cfg.services)
        _.group === v.id && (_.group = "");
  }
  var i = Ja(), l = N(i), s = m(N(l)), u = he(s, !0), a = m(l, 2);
  Oe(a, 18, () => t.cfg.groups, (c) => c, (c, v, _) => {
    var h = Ya(), x = N(h), T = m(x, 2), d = m(T, 2), b = m(d, 2);
    pe(x, () => v.id, (L) => v.id = L), pe(T, () => v.name, (L) => v.name = L), pe(d, () => v.description, (L) => v.description = L), Re("click", b, () => r(E(_))), B(c, h);
  });
  var o = m(a, 2);
  ie(() => _e(u, t.cfg.groups.length)), Re("click", o, n), B(e, i), nn();
}
or(["click"]);
var an = /* @__PURE__ */ we("<option> </option>"), Ka = /* @__PURE__ */ we('<div class="te-row te-row--ep"><select aria-label="Endpoint kind"></select> <input type="text" placeholder="Label" aria-label="Endpoint label"/> <input class="te-grow" type="text" placeholder="http://192.168.1.10:8080 or https://name.example.com" aria-label="Endpoint URL"/> <input type="text" placeholder="health path (optional)" aria-label="Probe URL"/> <button class="btn btn--ghost" type="button">Remove</button></div>'), Za = /* @__PURE__ */ we('<button class="btn btn--ghost" type="button"> </button>'), Qa = /* @__PURE__ */ we(`<div class="te-card"><div class="te-card__head"><input class="te-card__name" type="text" placeholder="Service name"/> <button class="btn btn--ghost" type="button">Remove</button></div> <div class="te-grid"><label class="te-field"><span>Logo</span> <select><option>(monogram)</option><optgroup label="Brand marks"></optgroup><optgroup label="Pictograms"></optgroup></select></label> <label class="te-field"><span>Endpoint first</span> <select><option>(page default)</option><!></select></label> <label class="te-field"><span>Group</span> <select><option>(none)</option><!></select></label> <label class="te-field te-field--wide"><span>Description</span> <input type="text" placeholder="What it is, in one line"/></label></div> <div class="te-eps"><span class="te-eps__label">Endpoints</span> <!> <div class="te-chips"></div></div> <details class="te-sec te-sec--inner"><summary>Health check</summary> <div class="te-grid"><label class="te-field te-field--check"><input type="checkbox"/> <span>Probe this service</span></label> <label class="te-field"><span>Method</span> <select><option>HEAD, then GET</option><option>HEAD</option><option>GET</option></select></label> <label class="te-field"><span>Timeout (ms, 0 = default)</span> <input type="number" min="0" max="30000"/></label></div> <p class="te-hint">Without a status list, anything below 500 counts as alive: a login wall is still a running
			service. Leave all of this empty to use the defaults. Turn the probe off for a service that
			is down on purpose, such as one that scales to zero when idle.</p></details></div>`);
function Xa(e, t) {
  tn(t, !0);
  let n = Tl(t, "svc");
  const r = [
    { kind: "lan", label: "LAN" },
    { kind: "mesh", label: "Mesh" },
    { kind: "public", label: "Public" }
  ];
  function i(M) {
    n().endpoints.push({
      kind: M,
      label: M === "public" ? "Public" : M.toUpperCase(),
      url: ""
    });
  }
  function l(M) {
    return n().endpoints.some((q) => q.kind === M);
  }
  var s = Qa(), u = N(s), a = N(u), o = m(a, 2), c = m(u, 2), v = N(c), _ = m(N(v), 2), h = N(_);
  h.value = h.__value = "";
  var x = m(h);
  Oe(x, 21, () => t.meta?.logos ?? [], et, (M, q) => {
    var G = an(), Ae = he(G, !0), W = {};
    ie(() => {
      _e(Ae, E(q)), W !== (W = E(q)) && (G.value = (G.__value = W) ?? "");
    }), B(M, G);
  });
  var T = m(x);
  Oe(T, 21, () => t.meta?.icons ?? [], et, (M, q) => {
    var G = an(), Ae = he(G, !0), W = {};
    ie(() => {
      _e(Ae, E(q)), W !== (W = E(q)) && (G.value = (G.__value = W) ?? "");
    }), B(M, G);
  }), ot(_);
  var d = m(v, 2), b = m(N(d), 2), L = N(b);
  L.value = L.__value = "";
  var H = m(L);
  Oe(H, 17, () => r, et, (M, q) => {
    var G = pi(), Ae = Wn(G);
    {
      var W = (Ye) => {
        var Ie = an(), jt = he(Ie, !0), ye = {};
        ie(() => {
          _e(jt, E(q).label), ye !== (ye = E(q).kind) && (Ie.value = (Ie.__value = ye) ?? "");
        }), B(Ye, Ie);
      }, Ht = /* @__PURE__ */ li(() => l(E(q).kind));
      $n(Ae, (Ye) => {
        E(Ht) && Ye(W);
      });
    }
    B(M, G);
  }), ot(b);
  var O = m(d, 2), te = m(N(O), 2), V = N(te);
  V.value = V.__value = "";
  var w = m(V);
  Oe(w, 17, () => t.cfg.groups, et, (M, q) => {
    var G = an(), Ae = he(G, !0), W = {};
    ie(() => {
      _e(Ae, E(q).name || E(q).id), W !== (W = E(q).id) && (G.value = (G.__value = W) ?? "");
    }), B(M, G);
  }), ot(te);
  var g = m(O, 2), p = m(N(g), 2), A = m(c, 2), j = m(N(A), 2);
  Oe(j, 18, () => n().endpoints, (M) => M, (M, q, G) => {
    var Ae = Ka(), W = N(Ae);
    Oe(W, 21, () => r, et, (ye, ni) => {
      var Ln = an(), Nl = he(Ln, !0), dr = {};
      ie(() => {
        _e(Nl, E(ni).label), dr !== (dr = E(ni).kind) && (Ln.value = (Ln.__value = dr) ?? "");
      }), B(ye, Ln);
    }), ot(W);
    var Ht = m(W, 2), Ye = m(Ht, 2), Ie = m(Ye, 2), jt = m(Ie, 2);
    ie(() => jt.disabled = n().endpoints.length === 1), ct(W, () => q.kind, (ye) => q.kind = ye), pe(Ht, () => q.label, (ye) => q.label = ye), pe(Ye, () => q.url, (ye) => q.url = ye), pe(Ie, () => q.probe, (ye) => q.probe = ye), Re("click", jt, () => n().endpoints.splice(E(G), 1)), B(M, Ae);
  });
  var ne = m(j, 2);
  Oe(ne, 21, () => r, et, (M, q) => {
    var G = pi(), Ae = Wn(G);
    {
      var W = (Ye) => {
        var Ie = Za(), jt = he(Ie);
        ie(() => _e(jt, `+ ${E(q).label ?? ""}`)), Re("click", Ie, () => i(E(q).kind)), B(Ye, Ie);
      }, Ht = /* @__PURE__ */ li(() => !l(E(q).kind));
      $n(Ae, (Ye) => {
        E(Ht) && Ye(W);
      });
    }
    B(M, G);
  });
  var qt = m(A, 2), cr = m(N(qt), 2), On = N(cr), rn = N(On), Rn = m(On, 2), zt = m(N(Rn), 2), mt = N(zt);
  mt.value = mt.__value = "";
  var ln = m(mt);
  ln.value = ln.__value = "HEAD";
  var ut = m(ln);
  ut.value = ut.__value = "GET", ot(zt);
  var Pn = m(Rn, 2), vr = m(N(Pn), 2);
  ie(() => za(rn, n().health.enabled !== !1)), pe(a, () => n().name, (M) => n().name = M), Re("click", o, function(...M) {
    t.onremove?.apply(this, M);
  }), ct(_, () => n().icon, (M) => n().icon = M), ct(b, () => n().endpoint_kind, (M) => n().endpoint_kind = M), ct(te, () => n().group, (M) => n().group = M), pe(p, () => n().description, (M) => n().description = M), Re("change", rn, (M) => n().health.enabled = M.currentTarget.checked ? void 0 : !1), ct(zt, () => n().health.method, (M) => n().health.method = M), pe(vr, () => n().health.timeout_ms, (M) => n().health.timeout_ms = M), B(e, s), nn();
}
or(["click", "change"]);
var $a = /* @__PURE__ */ we('<details class="te-sec" open=""><summary>Services <span class="te-count"> </span></summary> <!> <button class="btn btn--ghost te-add" type="button">Add service</button></details>');
function eu(e, t) {
  tn(t, !0);
  var n = $a(), r = N(n), i = m(N(r)), l = he(i, !0), s = m(r, 2);
  Oe(s, 18, () => t.cfg.services, (a) => a, (a, o, c) => {
    Xa(a, {
      get svc() {
        return o;
      },
      get meta() {
        return t.meta;
      },
      get cfg() {
        return t.cfg;
      },
      onremove: () => t.cfg.services.splice(E(c), 1)
    });
  });
  var u = m(s, 2);
  ie(() => _e(l, t.cfg.services.length)), Re("click", u, function(...a) {
    t.onadd?.apply(this, a);
  }), B(e, n), nn();
}
or(["click"]);
var tu = /* @__PURE__ */ we('<p class="te-error"> </p>'), nu = /* @__PURE__ */ we('<p class="te-sub">Loading…</p>'), ru = /* @__PURE__ */ we('<p class="te-error" role="alert"> </p>'), iu = /* @__PURE__ */ we('<div class="te-body"><!> <!> <!></div> <!> <footer class="te-foot"><label class="btn btn--ghost te-file">Import JSON <input type="file" accept="application/json,.json" hidden=""/></label> <a class="btn btn--ghost" href="/config.json" download="tessera.json">Export</a> <a class="btn btn--ghost" href="/api/config" target="_blank" rel="noreferrer">View JSON</a> <span class="te-grow"></span> <button class="btn" type="button">Cancel</button> <button class="btn btn--primary" type="button"> </button></footer>', 1), lu = /* @__PURE__ */ we(
  `<div class="te-backdrop" role="presentation"></div> <div class="te-panel" role="dialog" aria-modal="true" aria-label="Edit dashboard"><header class="te-head"><div><h2>Edit dashboard</h2> <p class="te-sub">Saved to the server as JSON. The file can also be edited outside the browser and is picked
				up on the next save.</p></div> <button class="btn btn--ghost" type="button" aria-label="Close">Close</button></header> <!></div>`,
  1
);
function su(e, t) {
  tn(t, !0);
  let n = /* @__PURE__ */ Ee(null), r = /* @__PURE__ */ Ee(null), i = /* @__PURE__ */ Ee(""), l = /* @__PURE__ */ Ee(""), s = /* @__PURE__ */ Ee(!1);
  Va(u);
  async function u() {
    try {
      const [w, g] = await Promise.all([
        fetch("/api/config", { cache: "no-store" }).then((p) => {
          if (!p.ok) throw new Error(`config: HTTP ${p.status}`);
          return p.json();
        }),
        fetch("/api/meta", { cache: "no-store" }).then((p) => p.json())
      ]);
      ce(n, a(w), !0), ce(r, g, !0);
    } catch (w) {
      ce(i, w.message, !0);
    }
  }
  function a(w) {
    var g;
    for (const p of w.services ?? []) {
      p.tags ?? (p.tags = []), p.endpoints ?? (p.endpoints = []), p.health ?? (p.health = { enabled: !0, method: "", timeout_ms: 0, expect_status: [] }), p.endpoint_kind ?? (p.endpoint_kind = "");
      for (const A of p.endpoints) A.probe ?? (A.probe = "");
    }
    return w.groups ?? (w.groups = []), w.defaults ?? (w.defaults = {}), (g = w.defaults).endpoint_kind ?? (g.endpoint_kind = "public"), w;
  }
  function o(w) {
    const g = JSON.parse(JSON.stringify(w));
    for (const p of g.services) {
      (!p.health || p.health.enabled !== !1 && !p.health.method && !p.health.timeout_ms && !p.health.expect_status?.length) && delete p.health;
      for (const A of p.endpoints)
        A.probe || delete A.probe, A.label || delete A.label;
      p.group || delete p.group, p.endpoint_kind || delete p.endpoint_kind, p.description || delete p.description, p.tags?.length || delete p.tags;
    }
    for (const p of g.groups) p.description || delete p.description;
    return g.defaults?.endpoint_kind || delete g.defaults, g.tagline || delete g.tagline, g.theme.accent || delete g.theme.accent, g;
  }
  async function c() {
    ce(s, !0), ce(l, "");
    try {
      const w = await fetch("/api/config", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(o(E(n)))
      });
      if (!w.ok) {
        ce(l, await v(w), !0);
        return;
      }
      location.reload();
    } catch (w) {
      ce(l, w.message, !0);
    } finally {
      ce(s, !1);
    }
  }
  async function v(w) {
    const g = await w.text();
    try {
      return JSON.parse(g).error || `HTTP ${w.status}`;
    } catch {
      return g || `HTTP ${w.status}`;
    }
  }
  async function _(w) {
    const g = w.currentTarget.files?.[0];
    if (w.currentTarget.value = "", !!g) {
      ce(l, "");
      try {
        const p = await g.text(), j = await (await fetch("/api/config/validate", { method: "POST", body: p })).json();
        if (!j.ok) {
          ce(l, j.error || "invalid config", !0);
          return;
        }
        ce(n, a(JSON.parse(p)), !0);
      } catch (p) {
        ce(l, p.message, !0);
      }
    }
  }
  function h() {
    const w = E(n).services.length + 1;
    E(n).services.push({
      id: "",
      name: `Service ${w}`,
      group: E(n).groups[0]?.id ?? "",
      description: "",
      icon: "server",
      tags: [],
      endpoints: [
        { kind: "lan", label: "LAN", url: "" },
        { kind: "public", label: "Public", url: "" }
      ]
    });
  }
  var x = lu(), T = Wn(x), d = m(T, 2), b = N(d), L = m(N(b), 2), H = m(b, 2);
  {
    var O = (w) => {
      var g = tu(), p = he(g);
      ie(() => _e(p, `Could not load the config: ${E(i) ?? ""}`)), B(w, g);
    }, te = (w) => {
      var g = nu();
      B(w, g);
    }, V = (w) => {
      var g = iu(), p = Wn(g), A = N(p);
      Ua(A, {
        get cfg() {
          return E(n);
        },
        get meta() {
          return E(r);
        }
      });
      var j = m(A, 2);
      Wa(j, {
        get cfg() {
          return E(n);
        }
      });
      var ne = m(j, 2);
      eu(ne, {
        get cfg() {
          return E(n);
        },
        get meta() {
          return E(r);
        },
        onadd: h
      });
      var qt = m(p, 2);
      {
        var cr = (ut) => {
          var Pn = ru(), vr = he(Pn, !0);
          ie(() => _e(vr, E(l))), B(ut, Pn);
        };
        $n(qt, (ut) => {
          E(l) && ut(cr);
        });
      }
      var On = m(qt, 2), rn = N(On), Rn = m(N(rn)), zt = m(rn, 8), mt = m(zt, 2), ln = he(mt, !0);
      ie(() => {
        mt.disabled = E(s), _e(ln, E(s) ? "Saving…" : "Save");
      }), Re("change", Rn, _), Re("click", zt, function(...ut) {
        t.onclose?.apply(this, ut);
      }), Re("click", mt, c), B(w, g);
    };
    $n(H, (w) => {
      E(i) ? w(O) : E(n) ? w(V, -1) : w(te, 1);
    });
  }
  Re("click", T, function(...w) {
    t.onclose?.apply(this, w);
  }), Re("click", L, function(...w) {
    t.onclose?.apply(this, w);
  }), B(e, x), nn();
}
or(["click", "change"]);
let Ut = null, At = null;
function fu() {
  Ut || (At = document.getElementById("tessera-editor"), At && (At.hidden = !1, Ut = Sa(su, {
    target: At,
    props: { onclose: Al }
  })));
}
function Al() {
  Ut && (Na(Ut), Ut = null, At && (At.hidden = !0, At.replaceChildren()));
}
window.addEventListener("keydown", (e) => {
  e.key === "Escape" && Ut && Al();
});
export {
  Al as closeEditor,
  fu as openEditor
};
