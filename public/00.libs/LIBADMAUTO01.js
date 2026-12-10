var Cg = (e) => {
  throw TypeError(e);
};
var sd = (e, n, t) => n.has(e) || Cg("Cannot " + t);
var te = (e, n, t) => (
    sd(e, n, "read from private field"), t ? t.call(e) : n.get(e)
  ),
  Me = (e, n, t) =>
    n.has(e)
      ? Cg("Cannot add the same private member more than once")
      : n instanceof WeakSet
      ? n.add(e)
      : n.set(e, t),
  Oe = (e, n, t, o) => (
    sd(e, n, "write to private field"), o ? o.call(e, t) : n.set(e, t), t
  ),
  Lt = (e, n, t) => (sd(e, n, "access private method"), t);
var hu = (e, n, t, o) => ({
  set _(a) {
    Oe(e, n, a, t);
  },
  get _() {
    return te(e, n, o);
  },
});
function F1(e, n) {
  for (var t = 0; t < n.length; t++) {
    const o = n[t];
    if (typeof o != "string" && !Array.isArray(o)) {
      for (const a in o)
        if (a !== "default" && !(a in e)) {
          const s = Object.getOwnPropertyDescriptor(o, a);
          s &&
            Object.defineProperty(
              e,
              a,
              s.get ? s : { enumerable: !0, get: () => o[a] }
            );
        }
    }
  }
  return Object.freeze(
    Object.defineProperty(e, Symbol.toStringTag, { value: "Module" })
  );
}
(function () {
  const n = document.createElement("link").relList;
  if (n && n.supports && n.supports("modulepreload")) return;
  for (const a of document.querySelectorAll('link[rel="modulepreload"]')) o(a);
  new MutationObserver((a) => {
    for (const s of a)
      if (s.type === "childList")
        for (const c of s.addedNodes)
          c.tagName === "LINK" && c.rel === "modulepreload" && o(c);
  }).observe(document, { childList: !0, subtree: !0 });
  function t(a) {
    const s = {};
    return (
      a.integrity && (s.integrity = a.integrity),
      a.referrerPolicy && (s.referrerPolicy = a.referrerPolicy),
      a.crossOrigin === "use-credentials"
        ? (s.credentials = "include")
        : a.crossOrigin === "anonymous"
        ? (s.credentials = "omit")
        : (s.credentials = "same-origin"),
      s
    );
  }
  function o(a) {
    if (a.ep) return;
    a.ep = !0;
    const s = t(a);
    fetch(a.href, s);
  }
})();
function ec(e) {
  return e && e.__esModule && Object.prototype.hasOwnProperty.call(e, "default")
    ? e.default
    : e;
}
var ud = { exports: {} },
  el = {},
  cd = { exports: {} },
  ke = {};
/**
 * @license React
 * react.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var _g;
function T_() {
  if (_g) return ke;
  _g = 1;
  var e = Symbol.for("react.element"),
    n = Symbol.for("react.portal"),
    t = Symbol.for("react.fragment"),
    o = Symbol.for("react.strict_mode"),
    a = Symbol.for("react.profiler"),
    s = Symbol.for("react.provider"),
    c = Symbol.for("react.context"),
    f = Symbol.for("react.forward_ref"),
    p = Symbol.for("react.suspense"),
    h = Symbol.for("react.memo"),
    m = Symbol.for("react.lazy"),
    S = Symbol.iterator;
  function g($) {
    return $ === null || typeof $ != "object"
      ? null
      : (($ = (S && $[S]) || $["@@iterator"]),
        typeof $ == "function" ? $ : null);
  }
  var x = {
      isMounted: function () {
        return !1;
      },
      enqueueForceUpdate: function () {},
      enqueueReplaceState: function () {},
      enqueueSetState: function () {},
    },
    _ = Object.assign,
    C = {};
  function y($, H, se) {
    (this.props = $),
      (this.context = H),
      (this.refs = C),
      (this.updater = se || x);
  }
  (y.prototype.isReactComponent = {}),
    (y.prototype.setState = function ($, H) {
      if (typeof $ != "object" && typeof $ != "function" && $ != null)
        throw Error(
          "setState(...): takes an object of state variables to update or a function which returns an object of state variables."
        );
      this.updater.enqueueSetState(this, $, H, "setState");
    }),
    (y.prototype.forceUpdate = function ($) {
      this.updater.enqueueForceUpdate(this, $, "forceUpdate");
    });
  function O() {}
  O.prototype = y.prototype;
  function E($, H, se) {
    (this.props = $),
      (this.context = H),
      (this.refs = C),
      (this.updater = se || x);
  }
  var k = (E.prototype = new O());
  (k.constructor = E), _(k, y.prototype), (k.isPureReactComponent = !0);
  var P = Array.isArray,
    T = Object.prototype.hasOwnProperty,
    N = { current: null },
    R = { key: !0, ref: !0, __self: !0, __source: !0 };
  function M($, H, se) {
    var X,
      ie = {},
      fe = null,
      ce = null;
    if (H != null)
      for (X in (H.ref !== void 0 && (ce = H.ref),
      H.key !== void 0 && (fe = "" + H.key),
      H))
        T.call(H, X) && !R.hasOwnProperty(X) && (ie[X] = H[X]);
    var Se = arguments.length - 2;
    if (Se === 1) ie.children = se;
    else if (1 < Se) {
      for (var we = Array(Se), Re = 0; Re < Se; Re++)
        we[Re] = arguments[Re + 2];
      ie.children = we;
    }
    if ($ && $.defaultProps)
      for (X in ((Se = $.defaultProps), Se))
        ie[X] === void 0 && (ie[X] = Se[X]);
    return {
      $$typeof: e,
      type: $,
      key: fe,
      ref: ce,
      props: ie,
      _owner: N.current,
    };
  }
  function I($, H) {
    return {
      $$typeof: e,
      type: $.type,
      key: H,
      ref: $.ref,
      props: $.props,
      _owner: $._owner,
    };
  }
  function L($) {
    return typeof $ == "object" && $ !== null && $.$$typeof === e;
  }
  function V($) {
    var H = { "=": "=0", ":": "=2" };
    return (
      "$" +
      $.replace(/[=:]/g, function (se) {
        return H[se];
      })
    );
  }
  var ee = /\/+/g;
  function Y($, H) {
    return typeof $ == "object" && $ !== null && $.key != null
      ? V("" + $.key)
      : H.toString(36);
  }
  function J($, H, se, X, ie) {
    var fe = typeof $;
    (fe === "undefined" || fe === "boolean") && ($ = null);
    var ce = !1;
    if ($ === null) ce = !0;
    else
      switch (fe) {
        case "string":
        case "number":
          ce = !0;
          break;
        case "object":
          switch ($.$$typeof) {
            case e:
            case n:
              ce = !0;
          }
      }
    if (ce)
      return (
        (ce = $),
        (ie = ie(ce)),
        ($ = X === "" ? "." + Y(ce, 0) : X),
        P(ie)
          ? ((se = ""),
            $ != null && (se = $.replace(ee, "$&/") + "/"),
            J(ie, H, se, "", function (Re) {
              return Re;
            }))
          : ie != null &&
            (L(ie) &&
              (ie = I(
                ie,
                se +
                  (!ie.key || (ce && ce.key === ie.key)
                    ? ""
                    : ("" + ie.key).replace(ee, "$&/") + "/") +
                  $
              )),
            H.push(ie)),
        1
      );
    if (((ce = 0), (X = X === "" ? "." : X + ":"), P($)))
      for (var Se = 0; Se < $.length; Se++) {
        fe = $[Se];
        var we = X + Y(fe, Se);
        ce += J(fe, H, se, we, ie);
      }
    else if (((we = g($)), typeof we == "function"))
      for ($ = we.call($), Se = 0; !(fe = $.next()).done; )
        (fe = fe.value), (we = X + Y(fe, Se++)), (ce += J(fe, H, se, we, ie));
    else if (fe === "object")
      throw (
        ((H = String($)),
        Error(
          "Objects are not valid as a React child (found: " +
            (H === "[object Object]"
              ? "object with keys {" + Object.keys($).join(", ") + "}"
              : H) +
            "). If you meant to render a collection of children, use an array instead."
        ))
      );
    return ce;
  }
  function le($, H, se) {
    if ($ == null) return $;
    var X = [],
      ie = 0;
    return (
      J($, X, "", "", function (fe) {
        return H.call(se, fe, ie++);
      }),
      X
    );
  }
  function B($) {
    if ($._status === -1) {
      var H = $._result;
      (H = H()),
        H.then(
          function (se) {
            ($._status === 0 || $._status === -1) &&
              (($._status = 1), ($._result = se));
          },
          function (se) {
            ($._status === 0 || $._status === -1) &&
              (($._status = 2), ($._result = se));
          }
        ),
        $._status === -1 && (($._status = 0), ($._result = H));
    }
    if ($._status === 1) return $._result.default;
    throw $._result;
  }
  var D = { current: null },
    j = { transition: null },
    Q = {
      ReactCurrentDispatcher: D,
      ReactCurrentBatchConfig: j,
      ReactCurrentOwner: N,
    };
  function G() {
    throw Error("act(...) is not supported in production builds of React.");
  }
  return (
    (ke.Children = {
      map: le,
      forEach: function ($, H, se) {
        le(
          $,
          function () {
            H.apply(this, arguments);
          },
          se
        );
      },
      count: function ($) {
        var H = 0;
        return (
          le($, function () {
            H++;
          }),
          H
        );
      },
      toArray: function ($) {
        return (
          le($, function (H) {
            return H;
          }) || []
        );
      },
      only: function ($) {
        if (!L($))
          throw Error(
            "React.Children.only expected to receive a single React element child."
          );
        return $;
      },
    }),
    (ke.Component = y),
    (ke.Fragment = t),
    (ke.Profiler = a),
    (ke.PureComponent = E),
    (ke.StrictMode = o),
    (ke.Suspense = p),
    (ke.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = Q),
    (ke.act = G),
    (ke.cloneElement = function ($, H, se) {
      if ($ == null)
        throw Error(
          "React.cloneElement(...): The argument must be a React element, but you passed " +
            $ +
            "."
        );
      var X = _({}, $.props),
        ie = $.key,
        fe = $.ref,
        ce = $._owner;
      if (H != null) {
        if (
          (H.ref !== void 0 && ((fe = H.ref), (ce = N.current)),
          H.key !== void 0 && (ie = "" + H.key),
          $.type && $.type.defaultProps)
        )
          var Se = $.type.defaultProps;
        for (we in H)
          T.call(H, we) &&
            !R.hasOwnProperty(we) &&
            (X[we] = H[we] === void 0 && Se !== void 0 ? Se[we] : H[we]);
      }
      var we = arguments.length - 2;
      if (we === 1) X.children = se;
      else if (1 < we) {
        Se = Array(we);
        for (var Re = 0; Re < we; Re++) Se[Re] = arguments[Re + 2];
        X.children = Se;
      }
      return {
        $$typeof: e,
        type: $.type,
        key: ie,
        ref: fe,
        props: X,
        _owner: ce,
      };
    }),
    (ke.createContext = function ($) {
      return (
        ($ = {
          $$typeof: c,
          _currentValue: $,
          _currentValue2: $,
          _threadCount: 0,
          Provider: null,
          Consumer: null,
          _defaultValue: null,
          _globalName: null,
        }),
        ($.Provider = { $$typeof: s, _context: $ }),
        ($.Consumer = $)
      );
    }),
    (ke.createElement = M),
    (ke.createFactory = function ($) {
      var H = M.bind(null, $);
      return (H.type = $), H;
    }),
    (ke.createRef = function () {
      return { current: null };
    }),
    (ke.forwardRef = function ($) {
      return { $$typeof: f, render: $ };
    }),
    (ke.isValidElement = L),
    (ke.lazy = function ($) {
      return { $$typeof: m, _payload: { _status: -1, _result: $ }, _init: B };
    }),
    (ke.memo = function ($, H) {
      return { $$typeof: h, type: $, compare: H === void 0 ? null : H };
    }),
    (ke.startTransition = function ($) {
      var H = j.transition;
      j.transition = {};
      try {
        $();
      } finally {
        j.transition = H;
      }
    }),
    (ke.unstable_act = G),
    (ke.useCallback = function ($, H) {
      return D.current.useCallback($, H);
    }),
    (ke.useContext = function ($) {
      return D.current.useContext($);
    }),
    (ke.useDebugValue = function () {}),
    (ke.useDeferredValue = function ($) {
      return D.current.useDeferredValue($);
    }),
    (ke.useEffect = function ($, H) {
      return D.current.useEffect($, H);
    }),
    (ke.useId = function () {
      return D.current.useId();
    }),
    (ke.useImperativeHandle = function ($, H, se) {
      return D.current.useImperativeHandle($, H, se);
    }),
    (ke.useInsertionEffect = function ($, H) {
      return D.current.useInsertionEffect($, H);
    }),
    (ke.useLayoutEffect = function ($, H) {
      return D.current.useLayoutEffect($, H);
    }),
    (ke.useMemo = function ($, H) {
      return D.current.useMemo($, H);
    }),
    (ke.useReducer = function ($, H, se) {
      return D.current.useReducer($, H, se);
    }),
    (ke.useRef = function ($) {
      return D.current.useRef($);
    }),
    (ke.useState = function ($) {
      return D.current.useState($);
    }),
    (ke.useSyncExternalStore = function ($, H, se) {
      return D.current.useSyncExternalStore($, H, se);
    }),
    (ke.useTransition = function () {
      return D.current.useTransition();
    }),
    (ke.version = "18.3.1"),
    ke
  );
}
var xg;
function tc() {
  return xg || ((xg = 1), (cd.exports = T_())), cd.exports;
}
/**
 * @license React
 * react-jsx-runtime.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Eg;
function R_() {
  if (Eg) return el;
  Eg = 1;
  var e = tc(),
    n = Symbol.for("react.element"),
    t = Symbol.for("react.fragment"),
    o = Object.prototype.hasOwnProperty,
    a = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner,
    s = { key: !0, ref: !0, __self: !0, __source: !0 };
  function c(f, p, h) {
    var m,
      S = {},
      g = null,
      x = null;
    h !== void 0 && (g = "" + h),
      p.key !== void 0 && (g = "" + p.key),
      p.ref !== void 0 && (x = p.ref);
    for (m in p) o.call(p, m) && !s.hasOwnProperty(m) && (S[m] = p[m]);
    if (f && f.defaultProps)
      for (m in ((p = f.defaultProps), p)) S[m] === void 0 && (S[m] = p[m]);
    return {
      $$typeof: n,
      type: f,
      key: g,
      ref: x,
      props: S,
      _owner: a.current,
    };
  }
  return (el.Fragment = t), (el.jsx = c), (el.jsxs = c), el;
}
var Og;
function F_() {
  return Og || ((Og = 1), (ud.exports = R_())), ud.exports;
}
var or = F_(),
  w = tc();
const ne = ec(w),
  nc = F1({ __proto__: null, default: ne }, [w]);
var pu = {},
  fd = { exports: {} },
  en = {},
  dd = { exports: {} },
  hd = {};
/**
 * @license React
 * scheduler.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Pg;
function I_() {
  return (
    Pg ||
      ((Pg = 1),
      (function (e) {
        function n(j, Q) {
          var G = j.length;
          j.push(Q);
          e: for (; 0 < G; ) {
            var $ = (G - 1) >>> 1,
              H = j[$];
            if (0 < a(H, Q)) (j[$] = Q), (j[G] = H), (G = $);
            else break e;
          }
        }
        function t(j) {
          return j.length === 0 ? null : j[0];
        }
        function o(j) {
          if (j.length === 0) return null;
          var Q = j[0],
            G = j.pop();
          if (G !== Q) {
            j[0] = G;
            e: for (var $ = 0, H = j.length, se = H >>> 1; $ < se; ) {
              var X = 2 * ($ + 1) - 1,
                ie = j[X],
                fe = X + 1,
                ce = j[fe];
              if (0 > a(ie, G))
                fe < H && 0 > a(ce, ie)
                  ? ((j[$] = ce), (j[fe] = G), ($ = fe))
                  : ((j[$] = ie), (j[X] = G), ($ = X));
              else if (fe < H && 0 > a(ce, G))
                (j[$] = ce), (j[fe] = G), ($ = fe);
              else break e;
            }
          }
          return Q;
        }
        function a(j, Q) {
          var G = j.sortIndex - Q.sortIndex;
          return G !== 0 ? G : j.id - Q.id;
        }
        if (
          typeof performance == "object" &&
          typeof performance.now == "function"
        ) {
          var s = performance;
          e.unstable_now = function () {
            return s.now();
          };
        } else {
          var c = Date,
            f = c.now();
          e.unstable_now = function () {
            return c.now() - f;
          };
        }
        var p = [],
          h = [],
          m = 1,
          S = null,
          g = 3,
          x = !1,
          _ = !1,
          C = !1,
          y = typeof setTimeout == "function" ? setTimeout : null,
          O = typeof clearTimeout == "function" ? clearTimeout : null,
          E = typeof setImmediate < "u" ? setImmediate : null;
        typeof navigator < "u" &&
          navigator.scheduling !== void 0 &&
          navigator.scheduling.isInputPending !== void 0 &&
          navigator.scheduling.isInputPending.bind(navigator.scheduling);
        function k(j) {
          for (var Q = t(h); Q !== null; ) {
            if (Q.callback === null) o(h);
            else if (Q.startTime <= j)
              o(h), (Q.sortIndex = Q.expirationTime), n(p, Q);
            else break;
            Q = t(h);
          }
        }
        function P(j) {
          if (((C = !1), k(j), !_))
            if (t(p) !== null) (_ = !0), B(T);
            else {
              var Q = t(h);
              Q !== null && D(P, Q.startTime - j);
            }
        }
        function T(j, Q) {
          (_ = !1), C && ((C = !1), O(M), (M = -1)), (x = !0);
          var G = g;
          try {
            for (
              k(Q), S = t(p);
              S !== null && (!(S.expirationTime > Q) || (j && !V()));

            ) {
              var $ = S.callback;
              if (typeof $ == "function") {
                (S.callback = null), (g = S.priorityLevel);
                var H = $(S.expirationTime <= Q);
                (Q = e.unstable_now()),
                  typeof H == "function"
                    ? (S.callback = H)
                    : S === t(p) && o(p),
                  k(Q);
              } else o(p);
              S = t(p);
            }
            if (S !== null) var se = !0;
            else {
              var X = t(h);
              X !== null && D(P, X.startTime - Q), (se = !1);
            }
            return se;
          } finally {
            (S = null), (g = G), (x = !1);
          }
        }
        var N = !1,
          R = null,
          M = -1,
          I = 5,
          L = -1;
        function V() {
          return !(e.unstable_now() - L < I);
        }
        function ee() {
          if (R !== null) {
            var j = e.unstable_now();
            L = j;
            var Q = !0;
            try {
              Q = R(!0, j);
            } finally {
              Q ? Y() : ((N = !1), (R = null));
            }
          } else N = !1;
        }
        var Y;
        if (typeof E == "function")
          Y = function () {
            E(ee);
          };
        else if (typeof MessageChannel < "u") {
          var J = new MessageChannel(),
            le = J.port2;
          (J.port1.onmessage = ee),
            (Y = function () {
              le.postMessage(null);
            });
        } else
          Y = function () {
            y(ee, 0);
          };
        function B(j) {
          (R = j), N || ((N = !0), Y());
        }
        function D(j, Q) {
          M = y(function () {
            j(e.unstable_now());
          }, Q);
        }
        (e.unstable_IdlePriority = 5),
          (e.unstable_ImmediatePriority = 1),
          (e.unstable_LowPriority = 4),
          (e.unstable_NormalPriority = 3),
          (e.unstable_Profiling = null),
          (e.unstable_UserBlockingPriority = 2),
          (e.unstable_cancelCallback = function (j) {
            j.callback = null;
          }),
          (e.unstable_continueExecution = function () {
            _ || x || ((_ = !0), B(T));
          }),
          (e.unstable_forceFrameRate = function (j) {
            0 > j || 125 < j
              ? console.error(
                  "forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"
                )
              : (I = 0 < j ? Math.floor(1e3 / j) : 5);
          }),
          (e.unstable_getCurrentPriorityLevel = function () {
            return g;
          }),
          (e.unstable_getFirstCallbackNode = function () {
            return t(p);
          }),
          (e.unstable_next = function (j) {
            switch (g) {
              case 1:
              case 2:
              case 3:
                var Q = 3;
                break;
              default:
                Q = g;
            }
            var G = g;
            g = Q;
            try {
              return j();
            } finally {
              g = G;
            }
          }),
          (e.unstable_pauseExecution = function () {}),
          (e.unstable_requestPaint = function () {}),
          (e.unstable_runWithPriority = function (j, Q) {
            switch (j) {
              case 1:
              case 2:
              case 3:
              case 4:
              case 5:
                break;
              default:
                j = 3;
            }
            var G = g;
            g = j;
            try {
              return Q();
            } finally {
              g = G;
            }
          }),
          (e.unstable_scheduleCallback = function (j, Q, G) {
            var $ = e.unstable_now();
            switch (
              (typeof G == "object" && G !== null
                ? ((G = G.delay),
                  (G = typeof G == "number" && 0 < G ? $ + G : $))
                : (G = $),
              j)
            ) {
              case 1:
                var H = -1;
                break;
              case 2:
                H = 250;
                break;
              case 5:
                H = 1073741823;
                break;
              case 4:
                H = 1e4;
                break;
              default:
                H = 5e3;
            }
            return (
              (H = G + H),
              (j = {
                id: m++,
                callback: Q,
                priorityLevel: j,
                startTime: G,
                expirationTime: H,
                sortIndex: -1,
              }),
              G > $
                ? ((j.sortIndex = G),
                  n(h, j),
                  t(p) === null &&
                    j === t(h) &&
                    (C ? (O(M), (M = -1)) : (C = !0), D(P, G - $)))
                : ((j.sortIndex = H), n(p, j), _ || x || ((_ = !0), B(T))),
              j
            );
          }),
          (e.unstable_shouldYield = V),
          (e.unstable_wrapCallback = function (j) {
            var Q = g;
            return function () {
              var G = g;
              g = Q;
              try {
                return j.apply(this, arguments);
              } finally {
                g = G;
              }
            };
          });
      })(hd)),
    hd
  );
}
var kg;
function N_() {
  return kg || ((kg = 1), (dd.exports = I_())), dd.exports;
}
/**
 * @license React
 * react-dom.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var $g;
function M_() {
  if ($g) return en;
  $g = 1;
  var e = tc(),
    n = N_();
  function t(r) {
    for (
      var i = "https://reactjs.org/docs/error-decoder.html?invariant=" + r,
        l = 1;
      l < arguments.length;
      l++
    )
      i += "&args[]=" + encodeURIComponent(arguments[l]);
    return (
      "Minified React error #" +
      r +
      "; visit " +
      i +
      " for the full message or use the non-minified dev environment for full errors and additional helpful warnings."
    );
  }
  var o = new Set(),
    a = {};
  function s(r, i) {
    c(r, i), c(r + "Capture", i);
  }
  function c(r, i) {
    for (a[r] = i, r = 0; r < i.length; r++) o.add(i[r]);
  }
  var f = !(
      typeof window > "u" ||
      typeof window.document > "u" ||
      typeof window.document.createElement > "u"
    ),
    p = Object.prototype.hasOwnProperty,
    h =
      /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/,
    m = {},
    S = {};
  function g(r) {
    return p.call(S, r)
      ? !0
      : p.call(m, r)
      ? !1
      : h.test(r)
      ? (S[r] = !0)
      : ((m[r] = !0), !1);
  }
  function x(r, i, l, u) {
    if (l !== null && l.type === 0) return !1;
    switch (typeof i) {
      case "function":
      case "symbol":
        return !0;
      case "boolean":
        return u
          ? !1
          : l !== null
          ? !l.acceptsBooleans
          : ((r = r.toLowerCase().slice(0, 5)), r !== "data-" && r !== "aria-");
      default:
        return !1;
    }
  }
  function _(r, i, l, u) {
    if (i === null || typeof i > "u" || x(r, i, l, u)) return !0;
    if (u) return !1;
    if (l !== null)
      switch (l.type) {
        case 3:
          return !i;
        case 4:
          return i === !1;
        case 5:
          return isNaN(i);
        case 6:
          return isNaN(i) || 1 > i;
      }
    return !1;
  }
  function C(r, i, l, u, d, v, b) {
    (this.acceptsBooleans = i === 2 || i === 3 || i === 4),
      (this.attributeName = u),
      (this.attributeNamespace = d),
      (this.mustUseProperty = l),
      (this.propertyName = r),
      (this.type = i),
      (this.sanitizeURL = v),
      (this.removeEmptyString = b);
  }
  var y = {};
  "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style"
    .split(" ")
    .forEach(function (r) {
      y[r] = new C(r, 0, !1, r, null, !1, !1);
    }),
    [
      ["acceptCharset", "accept-charset"],
      ["className", "class"],
      ["htmlFor", "for"],
      ["httpEquiv", "http-equiv"],
    ].forEach(function (r) {
      var i = r[0];
      y[i] = new C(i, 1, !1, r[1], null, !1, !1);
    }),
    ["contentEditable", "draggable", "spellCheck", "value"].forEach(function (
      r
    ) {
      y[r] = new C(r, 2, !1, r.toLowerCase(), null, !1, !1);
    }),
    [
      "autoReverse",
      "externalResourcesRequired",
      "focusable",
      "preserveAlpha",
    ].forEach(function (r) {
      y[r] = new C(r, 2, !1, r, null, !1, !1);
    }),
    "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope"
      .split(" ")
      .forEach(function (r) {
        y[r] = new C(r, 3, !1, r.toLowerCase(), null, !1, !1);
      }),
    ["checked", "multiple", "muted", "selected"].forEach(function (r) {
      y[r] = new C(r, 3, !0, r, null, !1, !1);
    }),
    ["capture", "download"].forEach(function (r) {
      y[r] = new C(r, 4, !1, r, null, !1, !1);
    }),
    ["cols", "rows", "size", "span"].forEach(function (r) {
      y[r] = new C(r, 6, !1, r, null, !1, !1);
    }),
    ["rowSpan", "start"].forEach(function (r) {
      y[r] = new C(r, 5, !1, r.toLowerCase(), null, !1, !1);
    });
  var O = /[\-:]([a-z])/g;
  function E(r) {
    return r[1].toUpperCase();
  }
  "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height"
    .split(" ")
    .forEach(function (r) {
      var i = r.replace(O, E);
      y[i] = new C(i, 1, !1, r, null, !1, !1);
    }),
    "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type"
      .split(" ")
      .forEach(function (r) {
        var i = r.replace(O, E);
        y[i] = new C(i, 1, !1, r, "http://www.w3.org/1999/xlink", !1, !1);
      }),
    ["xml:base", "xml:lang", "xml:space"].forEach(function (r) {
      var i = r.replace(O, E);
      y[i] = new C(i, 1, !1, r, "http://www.w3.org/XML/1998/namespace", !1, !1);
    }),
    ["tabIndex", "crossOrigin"].forEach(function (r) {
      y[r] = new C(r, 1, !1, r.toLowerCase(), null, !1, !1);
    }),
    (y.xlinkHref = new C(
      "xlinkHref",
      1,
      !1,
      "xlink:href",
      "http://www.w3.org/1999/xlink",
      !0,
      !1
    )),
    ["src", "href", "action", "formAction"].forEach(function (r) {
      y[r] = new C(r, 1, !1, r.toLowerCase(), null, !0, !0);
    });
  function k(r, i, l, u) {
    var d = y.hasOwnProperty(i) ? y[i] : null;
    (d !== null
      ? d.type !== 0
      : u ||
        !(2 < i.length) ||
        (i[0] !== "o" && i[0] !== "O") ||
        (i[1] !== "n" && i[1] !== "N")) &&
      (_(i, l, d, u) && (l = null),
      u || d === null
        ? g(i) &&
          (l === null ? r.removeAttribute(i) : r.setAttribute(i, "" + l))
        : d.mustUseProperty
        ? (r[d.propertyName] = l === null ? (d.type === 3 ? !1 : "") : l)
        : ((i = d.attributeName),
          (u = d.attributeNamespace),
          l === null
            ? r.removeAttribute(i)
            : ((d = d.type),
              (l = d === 3 || (d === 4 && l === !0) ? "" : "" + l),
              u ? r.setAttributeNS(u, i, l) : r.setAttribute(i, l))));
  }
  var P = e.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED,
    T = Symbol.for("react.element"),
    N = Symbol.for("react.portal"),
    R = Symbol.for("react.fragment"),
    M = Symbol.for("react.strict_mode"),
    I = Symbol.for("react.profiler"),
    L = Symbol.for("react.provider"),
    V = Symbol.for("react.context"),
    ee = Symbol.for("react.forward_ref"),
    Y = Symbol.for("react.suspense"),
    J = Symbol.for("react.suspense_list"),
    le = Symbol.for("react.memo"),
    B = Symbol.for("react.lazy"),
    D = Symbol.for("react.offscreen"),
    j = Symbol.iterator;
  function Q(r) {
    return r === null || typeof r != "object"
      ? null
      : ((r = (j && r[j]) || r["@@iterator"]),
        typeof r == "function" ? r : null);
  }
  var G = Object.assign,
    $;
  function H(r) {
    if ($ === void 0)
      try {
        throw Error();
      } catch (l) {
        var i = l.stack.trim().match(/\n( *(at )?)/);
        $ = (i && i[1]) || "";
      }
    return (
      `
` +
      $ +
      r
    );
  }
  var se = !1;
  function X(r, i) {
    if (!r || se) return "";
    se = !0;
    var l = Error.prepareStackTrace;
    Error.prepareStackTrace = void 0;
    try {
      if (i)
        if (
          ((i = function () {
            throw Error();
          }),
          Object.defineProperty(i.prototype, "props", {
            set: function () {
              throw Error();
            },
          }),
          typeof Reflect == "object" && Reflect.construct)
        ) {
          try {
            Reflect.construct(i, []);
          } catch (K) {
            var u = K;
          }
          Reflect.construct(r, [], i);
        } else {
          try {
            i.call();
          } catch (K) {
            u = K;
          }
          r.call(i.prototype);
        }
      else {
        try {
          throw Error();
        } catch (K) {
          u = K;
        }
        r();
      }
    } catch (K) {
      if (K && u && typeof K.stack == "string") {
        for (
          var d = K.stack.split(`
`),
            v = u.stack.split(`
`),
            b = d.length - 1,
            F = v.length - 1;
          1 <= b && 0 <= F && d[b] !== v[F];

        )
          F--;
        for (; 1 <= b && 0 <= F; b--, F--)
          if (d[b] !== v[F]) {
            if (b !== 1 || F !== 1)
              do
                if ((b--, F--, 0 > F || d[b] !== v[F])) {
                  var A =
                    `
` + d[b].replace(" at new ", " at ");
                  return (
                    r.displayName &&
                      A.includes("<anonymous>") &&
                      (A = A.replace("<anonymous>", r.displayName)),
                    A
                  );
                }
              while (1 <= b && 0 <= F);
            break;
          }
      }
    } finally {
      (se = !1), (Error.prepareStackTrace = l);
    }
    return (r = r ? r.displayName || r.name : "") ? H(r) : "";
  }
  function ie(r) {
    switch (r.tag) {
      case 5:
        return H(r.type);
      case 16:
        return H("Lazy");
      case 13:
        return H("Suspense");
      case 19:
        return H("SuspenseList");
      case 0:
      case 2:
      case 15:
        return (r = X(r.type, !1)), r;
      case 11:
        return (r = X(r.type.render, !1)), r;
      case 1:
        return (r = X(r.type, !0)), r;
      default:
        return "";
    }
  }
  function fe(r) {
    if (r == null) return null;
    if (typeof r == "function") return r.displayName || r.name || null;
    if (typeof r == "string") return r;
    switch (r) {
      case R:
        return "Fragment";
      case N:
        return "Portal";
      case I:
        return "Profiler";
      case M:
        return "StrictMode";
      case Y:
        return "Suspense";
      case J:
        return "SuspenseList";
    }
    if (typeof r == "object")
      switch (r.$$typeof) {
        case V:
          return (r.displayName || "Context") + ".Consumer";
        case L:
          return (r._context.displayName || "Context") + ".Provider";
        case ee:
          var i = r.render;
          return (
            (r = r.displayName),
            r ||
              ((r = i.displayName || i.name || ""),
              (r = r !== "" ? "ForwardRef(" + r + ")" : "ForwardRef")),
            r
          );
        case le:
          return (
            (i = r.displayName || null), i !== null ? i : fe(r.type) || "Memo"
          );
        case B:
          (i = r._payload), (r = r._init);
          try {
            return fe(r(i));
          } catch {}
      }
    return null;
  }
  function ce(r) {
    var i = r.type;
    switch (r.tag) {
      case 24:
        return "Cache";
      case 9:
        return (i.displayName || "Context") + ".Consumer";
      case 10:
        return (i._context.displayName || "Context") + ".Provider";
      case 18:
        return "DehydratedFragment";
      case 11:
        return (
          (r = i.render),
          (r = r.displayName || r.name || ""),
          i.displayName || (r !== "" ? "ForwardRef(" + r + ")" : "ForwardRef")
        );
      case 7:
        return "Fragment";
      case 5:
        return i;
      case 4:
        return "Portal";
      case 3:
        return "Root";
      case 6:
        return "Text";
      case 16:
        return fe(i);
      case 8:
        return i === M ? "StrictMode" : "Mode";
      case 22:
        return "Offscreen";
      case 12:
        return "Profiler";
      case 21:
        return "Scope";
      case 13:
        return "Suspense";
      case 19:
        return "SuspenseList";
      case 25:
        return "TracingMarker";
      case 1:
      case 0:
      case 17:
      case 2:
      case 14:
      case 15:
        if (typeof i == "function") return i.displayName || i.name || null;
        if (typeof i == "string") return i;
    }
    return null;
  }
  function Se(r) {
    switch (typeof r) {
      case "boolean":
      case "number":
      case "string":
      case "undefined":
        return r;
      case "object":
        return r;
      default:
        return "";
    }
  }
  function we(r) {
    var i = r.type;
    return (
      (r = r.nodeName) &&
      r.toLowerCase() === "input" &&
      (i === "checkbox" || i === "radio")
    );
  }
  function Re(r) {
    var i = we(r) ? "checked" : "value",
      l = Object.getOwnPropertyDescriptor(r.constructor.prototype, i),
      u = "" + r[i];
    if (
      !r.hasOwnProperty(i) &&
      typeof l < "u" &&
      typeof l.get == "function" &&
      typeof l.set == "function"
    ) {
      var d = l.get,
        v = l.set;
      return (
        Object.defineProperty(r, i, {
          configurable: !0,
          get: function () {
            return d.call(this);
          },
          set: function (b) {
            (u = "" + b), v.call(this, b);
          },
        }),
        Object.defineProperty(r, i, { enumerable: l.enumerable }),
        {
          getValue: function () {
            return u;
          },
          setValue: function (b) {
            u = "" + b;
          },
          stopTracking: function () {
            (r._valueTracker = null), delete r[i];
          },
        }
      );
    }
  }
  function Ue(r) {
    r._valueTracker || (r._valueTracker = Re(r));
  }
  function Ae(r) {
    if (!r) return !1;
    var i = r._valueTracker;
    if (!i) return !0;
    var l = i.getValue(),
      u = "";
    return (
      r && (u = we(r) ? (r.checked ? "true" : "false") : r.value),
      (r = u),
      r !== l ? (i.setValue(r), !0) : !1
    );
  }
  function Ge(r) {
    if (
      ((r = r || (typeof document < "u" ? document : void 0)), typeof r > "u")
    )
      return null;
    try {
      return r.activeElement || r.body;
    } catch {
      return r.body;
    }
  }
  function et(r, i) {
    var l = i.checked;
    return G({}, i, {
      defaultChecked: void 0,
      defaultValue: void 0,
      value: void 0,
      checked: l ?? r._wrapperState.initialChecked,
    });
  }
  function Le(r, i) {
    var l = i.defaultValue == null ? "" : i.defaultValue,
      u = i.checked != null ? i.checked : i.defaultChecked;
    (l = Se(i.value != null ? i.value : l)),
      (r._wrapperState = {
        initialChecked: u,
        initialValue: l,
        controlled:
          i.type === "checkbox" || i.type === "radio"
            ? i.checked != null
            : i.value != null,
      });
  }
  function We(r, i) {
    (i = i.checked), i != null && k(r, "checked", i, !1);
  }
  function Gt(r, i) {
    We(r, i);
    var l = Se(i.value),
      u = i.type;
    if (l != null)
      u === "number"
        ? ((l === 0 && r.value === "") || r.value != l) && (r.value = "" + l)
        : r.value !== "" + l && (r.value = "" + l);
    else if (u === "submit" || u === "reset") {
      r.removeAttribute("value");
      return;
    }
    i.hasOwnProperty("value")
      ? It(r, i.type, l)
      : i.hasOwnProperty("defaultValue") && It(r, i.type, Se(i.defaultValue)),
      i.checked == null &&
        i.defaultChecked != null &&
        (r.defaultChecked = !!i.defaultChecked);
  }
  function Kt(r, i, l) {
    if (i.hasOwnProperty("value") || i.hasOwnProperty("defaultValue")) {
      var u = i.type;
      if (
        !(
          (u !== "submit" && u !== "reset") ||
          (i.value !== void 0 && i.value !== null)
        )
      )
        return;
      (i = "" + r._wrapperState.initialValue),
        l || i === r.value || (r.value = i),
        (r.defaultValue = i);
    }
    (l = r.name),
      l !== "" && (r.name = ""),
      (r.defaultChecked = !!r._wrapperState.initialChecked),
      l !== "" && (r.name = l);
  }
  function It(r, i, l) {
    (i !== "number" || Ge(r.ownerDocument) !== r) &&
      (l == null
        ? (r.defaultValue = "" + r._wrapperState.initialValue)
        : r.defaultValue !== "" + l && (r.defaultValue = "" + l));
  }
  var bt = Array.isArray;
  function De(r, i, l, u) {
    if (((r = r.options), i)) {
      i = {};
      for (var d = 0; d < l.length; d++) i["$" + l[d]] = !0;
      for (l = 0; l < r.length; l++)
        (d = i.hasOwnProperty("$" + r[l].value)),
          r[l].selected !== d && (r[l].selected = d),
          d && u && (r[l].defaultSelected = !0);
    } else {
      for (l = "" + Se(l), i = null, d = 0; d < r.length; d++) {
        if (r[d].value === l) {
          (r[d].selected = !0), u && (r[d].defaultSelected = !0);
          return;
        }
        i !== null || r[d].disabled || (i = r[d]);
      }
      i !== null && (i.selected = !0);
    }
  }
  function Ve(r, i) {
    if (i.dangerouslySetInnerHTML != null) throw Error(t(91));
    return G({}, i, {
      value: void 0,
      defaultValue: void 0,
      children: "" + r._wrapperState.initialValue,
    });
  }
  function vt(r, i) {
    var l = i.value;
    if (l == null) {
      if (((l = i.children), (i = i.defaultValue), l != null)) {
        if (i != null) throw Error(t(92));
        if (bt(l)) {
          if (1 < l.length) throw Error(t(93));
          l = l[0];
        }
        i = l;
      }
      i == null && (i = ""), (l = i);
    }
    r._wrapperState = { initialValue: Se(l) };
  }
  function Pt(r, i) {
    var l = Se(i.value),
      u = Se(i.defaultValue);
    l != null &&
      ((l = "" + l),
      l !== r.value && (r.value = l),
      i.defaultValue == null && r.defaultValue !== l && (r.defaultValue = l)),
      u != null && (r.defaultValue = "" + u);
  }
  function ft(r) {
    var i = r.textContent;
    i === r._wrapperState.initialValue &&
      i !== "" &&
      i !== null &&
      (r.value = i);
  }
  function Nr(r) {
    switch (r) {
      case "svg":
        return "http://www.w3.org/2000/svg";
      case "math":
        return "http://www.w3.org/1998/Math/MathML";
      default:
        return "http://www.w3.org/1999/xhtml";
    }
  }
  function hr(r, i) {
    return r == null || r === "http://www.w3.org/1999/xhtml"
      ? Nr(i)
      : r === "http://www.w3.org/2000/svg" && i === "foreignObject"
      ? "http://www.w3.org/1999/xhtml"
      : r;
  }
  var pr,
    Si = (function (r) {
      return typeof MSApp < "u" && MSApp.execUnsafeLocalFunction
        ? function (i, l, u, d) {
            MSApp.execUnsafeLocalFunction(function () {
              return r(i, l, u, d);
            });
          }
        : r;
    })(function (r, i) {
      if (r.namespaceURI !== "http://www.w3.org/2000/svg" || "innerHTML" in r)
        r.innerHTML = i;
      else {
        for (
          pr = pr || document.createElement("div"),
            pr.innerHTML = "<svg>" + i.valueOf().toString() + "</svg>",
            i = pr.firstChild;
          r.firstChild;

        )
          r.removeChild(r.firstChild);
        for (; i.firstChild; ) r.appendChild(i.firstChild);
      }
    });
  function Gn(r, i) {
    if (i) {
      var l = r.firstChild;
      if (l && l === r.lastChild && l.nodeType === 3) {
        l.nodeValue = i;
        return;
      }
    }
    r.textContent = i;
  }
  var Kn = {
      animationIterationCount: !0,
      aspectRatio: !0,
      borderImageOutset: !0,
      borderImageSlice: !0,
      borderImageWidth: !0,
      boxFlex: !0,
      boxFlexGroup: !0,
      boxOrdinalGroup: !0,
      columnCount: !0,
      columns: !0,
      flex: !0,
      flexGrow: !0,
      flexPositive: !0,
      flexShrink: !0,
      flexNegative: !0,
      flexOrder: !0,
      gridArea: !0,
      gridRow: !0,
      gridRowEnd: !0,
      gridRowSpan: !0,
      gridRowStart: !0,
      gridColumn: !0,
      gridColumnEnd: !0,
      gridColumnSpan: !0,
      gridColumnStart: !0,
      fontWeight: !0,
      lineClamp: !0,
      lineHeight: !0,
      opacity: !0,
      order: !0,
      orphans: !0,
      tabSize: !0,
      widows: !0,
      zIndex: !0,
      zoom: !0,
      fillOpacity: !0,
      floodOpacity: !0,
      stopOpacity: !0,
      strokeDasharray: !0,
      strokeDashoffset: !0,
      strokeMiterlimit: !0,
      strokeOpacity: !0,
      strokeWidth: !0,
    },
    io = ["Webkit", "ms", "Moz", "O"];
  Object.keys(Kn).forEach(function (r) {
    io.forEach(function (i) {
      (i = i + r.charAt(0).toUpperCase() + r.substring(1)), (Kn[i] = Kn[r]);
    });
  });
  function wi(r, i, l) {
    return i == null || typeof i == "boolean" || i === ""
      ? ""
      : l || typeof i != "number" || i === 0 || (Kn.hasOwnProperty(r) && Kn[r])
      ? ("" + i).trim()
      : i + "px";
  }
  function Mr(r, i) {
    r = r.style;
    for (var l in i)
      if (i.hasOwnProperty(l)) {
        var u = l.indexOf("--") === 0,
          d = wi(l, i[l], u);
        l === "float" && (l = "cssFloat"), u ? r.setProperty(l, d) : (r[l] = d);
      }
  }
  var dt = G(
    { menuitem: !0 },
    {
      area: !0,
      base: !0,
      br: !0,
      col: !0,
      embed: !0,
      hr: !0,
      img: !0,
      input: !0,
      keygen: !0,
      link: !0,
      meta: !0,
      param: !0,
      source: !0,
      track: !0,
      wbr: !0,
    }
  );
  function Dt(r, i) {
    if (i) {
      if (dt[r] && (i.children != null || i.dangerouslySetInnerHTML != null))
        throw Error(t(137, r));
      if (i.dangerouslySetInnerHTML != null) {
        if (i.children != null) throw Error(t(60));
        if (
          typeof i.dangerouslySetInnerHTML != "object" ||
          !("__html" in i.dangerouslySetInnerHTML)
        )
          throw Error(t(61));
      }
      if (i.style != null && typeof i.style != "object") throw Error(t(62));
    }
  }
  function mr(r, i) {
    if (r.indexOf("-") === -1) return typeof i.is == "string";
    switch (r) {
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
  var va = null;
  function ga(r) {
    return (
      (r = r.target || r.srcElement || window),
      r.correspondingUseElement && (r = r.correspondingUseElement),
      r.nodeType === 3 ? r.parentNode : r
    );
  }
  var ya = null,
    Ar = null,
    jr = null;
  function rs(r) {
    if ((r = za(r))) {
      if (typeof ya != "function") throw Error(t(280));
      var i = r.stateNode;
      i && ((i = ks(i)), ya(r.stateNode, r.type, i));
    }
  }
  function Sa(r) {
    Ar ? (jr ? jr.push(r) : (jr = [r])) : (Ar = r);
  }
  function bi() {
    if (Ar) {
      var r = Ar,
        i = jr;
      if (((jr = Ar = null), rs(r), i)) for (r = 0; r < i.length; r++) rs(i[r]);
    }
  }
  function Ci(r, i) {
    return r(i);
  }
  function oo() {}
  var _i = !1;
  function vr(r, i, l) {
    if (_i) return r(i, l);
    _i = !0;
    try {
      return Ci(r, i, l);
    } finally {
      (_i = !1), (Ar !== null || jr !== null) && (oo(), bi());
    }
  }
  function pn(r, i) {
    var l = r.stateNode;
    if (l === null) return null;
    var u = ks(l);
    if (u === null) return null;
    l = u[i];
    e: switch (i) {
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
        (u = !u.disabled) ||
          ((r = r.type),
          (u = !(
            r === "button" ||
            r === "input" ||
            r === "select" ||
            r === "textarea"
          ))),
          (r = !u);
        break e;
      default:
        r = !1;
    }
    if (r) return null;
    if (l && typeof l != "function") throw Error(t(231, i, typeof l));
    return l;
  }
  var ao = !1;
  if (f)
    try {
      var xi = {};
      Object.defineProperty(xi, "passive", {
        get: function () {
          ao = !0;
        },
      }),
        window.addEventListener("test", xi, xi),
        window.removeEventListener("test", xi, xi);
    } catch {
      ao = !1;
    }
  function gt(r, i, l, u, d, v, b, F, A) {
    var K = Array.prototype.slice.call(arguments, 3);
    try {
      i.apply(l, K);
    } catch (oe) {
      this.onError(oe);
    }
  }
  var Lr = !1,
    lo = null,
    Xe = !1,
    lt = null,
    mn = {
      onError: function (r) {
        (Lr = !0), (lo = r);
      },
    };
  function vn(r, i, l, u, d, v, b, F, A) {
    (Lr = !1), (lo = null), gt.apply(mn, arguments);
  }
  function so(r, i, l, u, d, v, b, F, A) {
    if ((vn.apply(this, arguments), Lr)) {
      if (Lr) {
        var K = lo;
        (Lr = !1), (lo = null);
      } else throw Error(t(198));
      Xe || ((Xe = !0), (lt = K));
    }
  }
  function gr(r) {
    var i = r,
      l = r;
    if (r.alternate) for (; i.return; ) i = i.return;
    else {
      r = i;
      do (i = r), (i.flags & 4098) !== 0 && (l = i.return), (r = i.return);
      while (r);
    }
    return i.tag === 3 ? l : null;
  }
  function wa(r) {
    if (r.tag === 13) {
      var i = r.memoizedState;
      if (
        (i === null && ((r = r.alternate), r !== null && (i = r.memoizedState)),
        i !== null)
      )
        return i.dehydrated;
    }
    return null;
  }
  function uo(r) {
    if (gr(r) !== r) throw Error(t(188));
  }
  function is(r) {
    var i = r.alternate;
    if (!i) {
      if (((i = gr(r)), i === null)) throw Error(t(188));
      return i !== r ? null : r;
    }
    for (var l = r, u = i; ; ) {
      var d = l.return;
      if (d === null) break;
      var v = d.alternate;
      if (v === null) {
        if (((u = d.return), u !== null)) {
          l = u;
          continue;
        }
        break;
      }
      if (d.child === v.child) {
        for (v = d.child; v; ) {
          if (v === l) return uo(d), r;
          if (v === u) return uo(d), i;
          v = v.sibling;
        }
        throw Error(t(188));
      }
      if (l.return !== u.return) (l = d), (u = v);
      else {
        for (var b = !1, F = d.child; F; ) {
          if (F === l) {
            (b = !0), (l = d), (u = v);
            break;
          }
          if (F === u) {
            (b = !0), (u = d), (l = v);
            break;
          }
          F = F.sibling;
        }
        if (!b) {
          for (F = v.child; F; ) {
            if (F === l) {
              (b = !0), (l = v), (u = d);
              break;
            }
            if (F === u) {
              (b = !0), (u = v), (l = d);
              break;
            }
            F = F.sibling;
          }
          if (!b) throw Error(t(189));
        }
      }
      if (l.alternate !== u) throw Error(t(190));
    }
    if (l.tag !== 3) throw Error(t(188));
    return l.stateNode.current === l ? r : i;
  }
  function os(r) {
    return (r = is(r)), r !== null ? as(r) : null;
  }
  function as(r) {
    if (r.tag === 5 || r.tag === 6) return r;
    for (r = r.child; r !== null; ) {
      var i = as(r);
      if (i !== null) return i;
      r = r.sibling;
    }
    return null;
  }
  var ls = n.unstable_scheduleCallback,
    gn = n.unstable_cancelCallback,
    Hb = n.unstable_shouldYield,
    Bb = n.unstable_requestPaint,
    st = n.unstable_now,
    Vb = n.unstable_getCurrentPriorityLevel,
    Pc = n.unstable_ImmediatePriority,
    Xp = n.unstable_UserBlockingPriority,
    ss = n.unstable_NormalPriority,
    Ub = n.unstable_LowPriority,
    Yp = n.unstable_IdlePriority,
    us = null,
    Qn = null;
  function Wb(r) {
    if (Qn && typeof Qn.onCommitFiberRoot == "function")
      try {
        Qn.onCommitFiberRoot(us, r, void 0, (r.current.flags & 128) === 128);
      } catch {}
  }
  var Rn = Math.clz32 ? Math.clz32 : Kb,
    qb = Math.log,
    Gb = Math.LN2;
  function Kb(r) {
    return (r >>>= 0), r === 0 ? 32 : (31 - ((qb(r) / Gb) | 0)) | 0;
  }
  var cs = 64,
    fs = 4194304;
  function ba(r) {
    switch (r & -r) {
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
        return r & 4194240;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return r & 130023424;
      case 134217728:
        return 134217728;
      case 268435456:
        return 268435456;
      case 536870912:
        return 536870912;
      case 1073741824:
        return 1073741824;
      default:
        return r;
    }
  }
  function ds(r, i) {
    var l = r.pendingLanes;
    if (l === 0) return 0;
    var u = 0,
      d = r.suspendedLanes,
      v = r.pingedLanes,
      b = l & 268435455;
    if (b !== 0) {
      var F = b & ~d;
      F !== 0 ? (u = ba(F)) : ((v &= b), v !== 0 && (u = ba(v)));
    } else (b = l & ~d), b !== 0 ? (u = ba(b)) : v !== 0 && (u = ba(v));
    if (u === 0) return 0;
    if (
      i !== 0 &&
      i !== u &&
      (i & d) === 0 &&
      ((d = u & -u), (v = i & -i), d >= v || (d === 16 && (v & 4194240) !== 0))
    )
      return i;
    if (((u & 4) !== 0 && (u |= l & 16), (i = r.entangledLanes), i !== 0))
      for (r = r.entanglements, i &= u; 0 < i; )
        (l = 31 - Rn(i)), (d = 1 << l), (u |= r[l]), (i &= ~d);
    return u;
  }
  function Qb(r, i) {
    switch (r) {
      case 1:
      case 2:
      case 4:
        return i + 250;
      case 8:
      case 16:
      case 32:
      case 64:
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
        return i + 5e3;
      case 4194304:
      case 8388608:
      case 16777216:
      case 33554432:
      case 67108864:
        return -1;
      case 134217728:
      case 268435456:
      case 536870912:
      case 1073741824:
        return -1;
      default:
        return -1;
    }
  }
  function Zb(r, i) {
    for (
      var l = r.suspendedLanes,
        u = r.pingedLanes,
        d = r.expirationTimes,
        v = r.pendingLanes;
      0 < v;

    ) {
      var b = 31 - Rn(v),
        F = 1 << b,
        A = d[b];
      A === -1
        ? ((F & l) === 0 || (F & u) !== 0) && (d[b] = Qb(F, i))
        : A <= i && (r.expiredLanes |= F),
        (v &= ~F);
    }
  }
  function kc(r) {
    return (
      (r = r.pendingLanes & -1073741825),
      r !== 0 ? r : r & 1073741824 ? 1073741824 : 0
    );
  }
  function Jp() {
    var r = cs;
    return (cs <<= 1), (cs & 4194240) === 0 && (cs = 64), r;
  }
  function $c(r) {
    for (var i = [], l = 0; 31 > l; l++) i.push(r);
    return i;
  }
  function Ca(r, i, l) {
    (r.pendingLanes |= i),
      i !== 536870912 && ((r.suspendedLanes = 0), (r.pingedLanes = 0)),
      (r = r.eventTimes),
      (i = 31 - Rn(i)),
      (r[i] = l);
  }
  function Xb(r, i) {
    var l = r.pendingLanes & ~i;
    (r.pendingLanes = i),
      (r.suspendedLanes = 0),
      (r.pingedLanes = 0),
      (r.expiredLanes &= i),
      (r.mutableReadLanes &= i),
      (r.entangledLanes &= i),
      (i = r.entanglements);
    var u = r.eventTimes;
    for (r = r.expirationTimes; 0 < l; ) {
      var d = 31 - Rn(l),
        v = 1 << d;
      (i[d] = 0), (u[d] = -1), (r[d] = -1), (l &= ~v);
    }
  }
  function Tc(r, i) {
    var l = (r.entangledLanes |= i);
    for (r = r.entanglements; l; ) {
      var u = 31 - Rn(l),
        d = 1 << u;
      (d & i) | (r[u] & i) && (r[u] |= i), (l &= ~d);
    }
  }
  var He = 0;
  function em(r) {
    return (
      (r &= -r),
      1 < r ? (4 < r ? ((r & 268435455) !== 0 ? 16 : 536870912) : 4) : 1
    );
  }
  var tm,
    Rc,
    nm,
    rm,
    im,
    Fc = !1,
    hs = [],
    zr = null,
    Dr = null,
    Hr = null,
    _a = new Map(),
    xa = new Map(),
    Br = [],
    Yb =
      "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(
        " "
      );
  function om(r, i) {
    switch (r) {
      case "focusin":
      case "focusout":
        zr = null;
        break;
      case "dragenter":
      case "dragleave":
        Dr = null;
        break;
      case "mouseover":
      case "mouseout":
        Hr = null;
        break;
      case "pointerover":
      case "pointerout":
        _a.delete(i.pointerId);
        break;
      case "gotpointercapture":
      case "lostpointercapture":
        xa.delete(i.pointerId);
    }
  }
  function Ea(r, i, l, u, d, v) {
    return r === null || r.nativeEvent !== v
      ? ((r = {
          blockedOn: i,
          domEventName: l,
          eventSystemFlags: u,
          nativeEvent: v,
          targetContainers: [d],
        }),
        i !== null && ((i = za(i)), i !== null && Rc(i)),
        r)
      : ((r.eventSystemFlags |= u),
        (i = r.targetContainers),
        d !== null && i.indexOf(d) === -1 && i.push(d),
        r);
  }
  function Jb(r, i, l, u, d) {
    switch (i) {
      case "focusin":
        return (zr = Ea(zr, r, i, l, u, d)), !0;
      case "dragenter":
        return (Dr = Ea(Dr, r, i, l, u, d)), !0;
      case "mouseover":
        return (Hr = Ea(Hr, r, i, l, u, d)), !0;
      case "pointerover":
        var v = d.pointerId;
        return _a.set(v, Ea(_a.get(v) || null, r, i, l, u, d)), !0;
      case "gotpointercapture":
        return (
          (v = d.pointerId), xa.set(v, Ea(xa.get(v) || null, r, i, l, u, d)), !0
        );
    }
    return !1;
  }
  function am(r) {
    var i = Ei(r.target);
    if (i !== null) {
      var l = gr(i);
      if (l !== null) {
        if (((i = l.tag), i === 13)) {
          if (((i = wa(l)), i !== null)) {
            (r.blockedOn = i),
              im(r.priority, function () {
                nm(l);
              });
            return;
          }
        } else if (i === 3 && l.stateNode.current.memoizedState.isDehydrated) {
          r.blockedOn = l.tag === 3 ? l.stateNode.containerInfo : null;
          return;
        }
      }
    }
    r.blockedOn = null;
  }
  function ps(r) {
    if (r.blockedOn !== null) return !1;
    for (var i = r.targetContainers; 0 < i.length; ) {
      var l = Nc(r.domEventName, r.eventSystemFlags, i[0], r.nativeEvent);
      if (l === null) {
        l = r.nativeEvent;
        var u = new l.constructor(l.type, l);
        (va = u), l.target.dispatchEvent(u), (va = null);
      } else return (i = za(l)), i !== null && Rc(i), (r.blockedOn = l), !1;
      i.shift();
    }
    return !0;
  }
  function lm(r, i, l) {
    ps(r) && l.delete(i);
  }
  function eC() {
    (Fc = !1),
      zr !== null && ps(zr) && (zr = null),
      Dr !== null && ps(Dr) && (Dr = null),
      Hr !== null && ps(Hr) && (Hr = null),
      _a.forEach(lm),
      xa.forEach(lm);
  }
  function Oa(r, i) {
    r.blockedOn === i &&
      ((r.blockedOn = null),
      Fc ||
        ((Fc = !0),
        n.unstable_scheduleCallback(n.unstable_NormalPriority, eC)));
  }
  function Pa(r) {
    function i(d) {
      return Oa(d, r);
    }
    if (0 < hs.length) {
      Oa(hs[0], r);
      for (var l = 1; l < hs.length; l++) {
        var u = hs[l];
        u.blockedOn === r && (u.blockedOn = null);
      }
    }
    for (
      zr !== null && Oa(zr, r),
        Dr !== null && Oa(Dr, r),
        Hr !== null && Oa(Hr, r),
        _a.forEach(i),
        xa.forEach(i),
        l = 0;
      l < Br.length;
      l++
    )
      (u = Br[l]), u.blockedOn === r && (u.blockedOn = null);
    for (; 0 < Br.length && ((l = Br[0]), l.blockedOn === null); )
      am(l), l.blockedOn === null && Br.shift();
  }
  var co = P.ReactCurrentBatchConfig,
    ms = !0;
  function tC(r, i, l, u) {
    var d = He,
      v = co.transition;
    co.transition = null;
    try {
      (He = 1), Ic(r, i, l, u);
    } finally {
      (He = d), (co.transition = v);
    }
  }
  function nC(r, i, l, u) {
    var d = He,
      v = co.transition;
    co.transition = null;
    try {
      (He = 4), Ic(r, i, l, u);
    } finally {
      (He = d), (co.transition = v);
    }
  }
  function Ic(r, i, l, u) {
    if (ms) {
      var d = Nc(r, i, l, u);
      if (d === null) Xc(r, i, u, vs, l), om(r, u);
      else if (Jb(d, r, i, l, u)) u.stopPropagation();
      else if ((om(r, u), i & 4 && -1 < Yb.indexOf(r))) {
        for (; d !== null; ) {
          var v = za(d);
          if (
            (v !== null && tm(v),
            (v = Nc(r, i, l, u)),
            v === null && Xc(r, i, u, vs, l),
            v === d)
          )
            break;
          d = v;
        }
        d !== null && u.stopPropagation();
      } else Xc(r, i, u, null, l);
    }
  }
  var vs = null;
  function Nc(r, i, l, u) {
    if (((vs = null), (r = ga(u)), (r = Ei(r)), r !== null))
      if (((i = gr(r)), i === null)) r = null;
      else if (((l = i.tag), l === 13)) {
        if (((r = wa(i)), r !== null)) return r;
        r = null;
      } else if (l === 3) {
        if (i.stateNode.current.memoizedState.isDehydrated)
          return i.tag === 3 ? i.stateNode.containerInfo : null;
        r = null;
      } else i !== r && (r = null);
    return (vs = r), null;
  }
  function sm(r) {
    switch (r) {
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
      case "resize":
      case "seeked":
      case "submit":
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
      case "focus":
      case "hashchange":
      case "popstate":
      case "select":
      case "selectstart":
        return 1;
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
      case "scroll":
      case "toggle":
      case "touchmove":
      case "wheel":
      case "mouseenter":
      case "mouseleave":
      case "pointerenter":
      case "pointerleave":
        return 4;
      case "message":
        switch (Vb()) {
          case Pc:
            return 1;
          case Xp:
            return 4;
          case ss:
          case Ub:
            return 16;
          case Yp:
            return 536870912;
          default:
            return 16;
        }
      default:
        return 16;
    }
  }
  var Vr = null,
    Mc = null,
    gs = null;
  function um() {
    if (gs) return gs;
    var r,
      i = Mc,
      l = i.length,
      u,
      d = "value" in Vr ? Vr.value : Vr.textContent,
      v = d.length;
    for (r = 0; r < l && i[r] === d[r]; r++);
    var b = l - r;
    for (u = 1; u <= b && i[l - u] === d[v - u]; u++);
    return (gs = d.slice(r, 1 < u ? 1 - u : void 0));
  }
  function ys(r) {
    var i = r.keyCode;
    return (
      "charCode" in r
        ? ((r = r.charCode), r === 0 && i === 13 && (r = 13))
        : (r = i),
      r === 10 && (r = 13),
      32 <= r || r === 13 ? r : 0
    );
  }
  function Ss() {
    return !0;
  }
  function cm() {
    return !1;
  }
  function rn(r) {
    function i(l, u, d, v, b) {
      (this._reactName = l),
        (this._targetInst = d),
        (this.type = u),
        (this.nativeEvent = v),
        (this.target = b),
        (this.currentTarget = null);
      for (var F in r)
        r.hasOwnProperty(F) && ((l = r[F]), (this[F] = l ? l(v) : v[F]));
      return (
        (this.isDefaultPrevented = (
          v.defaultPrevented != null ? v.defaultPrevented : v.returnValue === !1
        )
          ? Ss
          : cm),
        (this.isPropagationStopped = cm),
        this
      );
    }
    return (
      G(i.prototype, {
        preventDefault: function () {
          this.defaultPrevented = !0;
          var l = this.nativeEvent;
          l &&
            (l.preventDefault
              ? l.preventDefault()
              : typeof l.returnValue != "unknown" && (l.returnValue = !1),
            (this.isDefaultPrevented = Ss));
        },
        stopPropagation: function () {
          var l = this.nativeEvent;
          l &&
            (l.stopPropagation
              ? l.stopPropagation()
              : typeof l.cancelBubble != "unknown" && (l.cancelBubble = !0),
            (this.isPropagationStopped = Ss));
        },
        persist: function () {},
        isPersistent: Ss,
      }),
      i
    );
  }
  var fo = {
      eventPhase: 0,
      bubbles: 0,
      cancelable: 0,
      timeStamp: function (r) {
        return r.timeStamp || Date.now();
      },
      defaultPrevented: 0,
      isTrusted: 0,
    },
    Ac = rn(fo),
    ka = G({}, fo, { view: 0, detail: 0 }),
    rC = rn(ka),
    jc,
    Lc,
    $a,
    ws = G({}, ka, {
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
      getModifierState: Dc,
      button: 0,
      buttons: 0,
      relatedTarget: function (r) {
        return r.relatedTarget === void 0
          ? r.fromElement === r.srcElement
            ? r.toElement
            : r.fromElement
          : r.relatedTarget;
      },
      movementX: function (r) {
        return "movementX" in r
          ? r.movementX
          : (r !== $a &&
              ($a && r.type === "mousemove"
                ? ((jc = r.screenX - $a.screenX), (Lc = r.screenY - $a.screenY))
                : (Lc = jc = 0),
              ($a = r)),
            jc);
      },
      movementY: function (r) {
        return "movementY" in r ? r.movementY : Lc;
      },
    }),
    fm = rn(ws),
    iC = G({}, ws, { dataTransfer: 0 }),
    oC = rn(iC),
    aC = G({}, ka, { relatedTarget: 0 }),
    zc = rn(aC),
    lC = G({}, fo, { animationName: 0, elapsedTime: 0, pseudoElement: 0 }),
    sC = rn(lC),
    uC = G({}, fo, {
      clipboardData: function (r) {
        return "clipboardData" in r ? r.clipboardData : window.clipboardData;
      },
    }),
    cC = rn(uC),
    fC = G({}, fo, { data: 0 }),
    dm = rn(fC),
    dC = {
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
      MozPrintableKey: "Unidentified",
    },
    hC = {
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
      224: "Meta",
    },
    pC = {
      Alt: "altKey",
      Control: "ctrlKey",
      Meta: "metaKey",
      Shift: "shiftKey",
    };
  function mC(r) {
    var i = this.nativeEvent;
    return i.getModifierState
      ? i.getModifierState(r)
      : (r = pC[r])
      ? !!i[r]
      : !1;
  }
  function Dc() {
    return mC;
  }
  var vC = G({}, ka, {
      key: function (r) {
        if (r.key) {
          var i = dC[r.key] || r.key;
          if (i !== "Unidentified") return i;
        }
        return r.type === "keypress"
          ? ((r = ys(r)), r === 13 ? "Enter" : String.fromCharCode(r))
          : r.type === "keydown" || r.type === "keyup"
          ? hC[r.keyCode] || "Unidentified"
          : "";
      },
      code: 0,
      location: 0,
      ctrlKey: 0,
      shiftKey: 0,
      altKey: 0,
      metaKey: 0,
      repeat: 0,
      locale: 0,
      getModifierState: Dc,
      charCode: function (r) {
        return r.type === "keypress" ? ys(r) : 0;
      },
      keyCode: function (r) {
        return r.type === "keydown" || r.type === "keyup" ? r.keyCode : 0;
      },
      which: function (r) {
        return r.type === "keypress"
          ? ys(r)
          : r.type === "keydown" || r.type === "keyup"
          ? r.keyCode
          : 0;
      },
    }),
    gC = rn(vC),
    yC = G({}, ws, {
      pointerId: 0,
      width: 0,
      height: 0,
      pressure: 0,
      tangentialPressure: 0,
      tiltX: 0,
      tiltY: 0,
      twist: 0,
      pointerType: 0,
      isPrimary: 0,
    }),
    hm = rn(yC),
    SC = G({}, ka, {
      touches: 0,
      targetTouches: 0,
      changedTouches: 0,
      altKey: 0,
      metaKey: 0,
      ctrlKey: 0,
      shiftKey: 0,
      getModifierState: Dc,
    }),
    wC = rn(SC),
    bC = G({}, fo, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 }),
    CC = rn(bC),
    _C = G({}, ws, {
      deltaX: function (r) {
        return "deltaX" in r
          ? r.deltaX
          : "wheelDeltaX" in r
          ? -r.wheelDeltaX
          : 0;
      },
      deltaY: function (r) {
        return "deltaY" in r
          ? r.deltaY
          : "wheelDeltaY" in r
          ? -r.wheelDeltaY
          : "wheelDelta" in r
          ? -r.wheelDelta
          : 0;
      },
      deltaZ: 0,
      deltaMode: 0,
    }),
    xC = rn(_C),
    EC = [9, 13, 27, 32],
    Hc = f && "CompositionEvent" in window,
    Ta = null;
  f && "documentMode" in document && (Ta = document.documentMode);
  var OC = f && "TextEvent" in window && !Ta,
    pm = f && (!Hc || (Ta && 8 < Ta && 11 >= Ta)),
    mm = " ",
    vm = !1;
  function gm(r, i) {
    switch (r) {
      case "keyup":
        return EC.indexOf(i.keyCode) !== -1;
      case "keydown":
        return i.keyCode !== 229;
      case "keypress":
      case "mousedown":
      case "focusout":
        return !0;
      default:
        return !1;
    }
  }
  function ym(r) {
    return (r = r.detail), typeof r == "object" && "data" in r ? r.data : null;
  }
  var ho = !1;
  function PC(r, i) {
    switch (r) {
      case "compositionend":
        return ym(i);
      case "keypress":
        return i.which !== 32 ? null : ((vm = !0), mm);
      case "textInput":
        return (r = i.data), r === mm && vm ? null : r;
      default:
        return null;
    }
  }
  function kC(r, i) {
    if (ho)
      return r === "compositionend" || (!Hc && gm(r, i))
        ? ((r = um()), (gs = Mc = Vr = null), (ho = !1), r)
        : null;
    switch (r) {
      case "paste":
        return null;
      case "keypress":
        if (!(i.ctrlKey || i.altKey || i.metaKey) || (i.ctrlKey && i.altKey)) {
          if (i.char && 1 < i.char.length) return i.char;
          if (i.which) return String.fromCharCode(i.which);
        }
        return null;
      case "compositionend":
        return pm && i.locale !== "ko" ? null : i.data;
      default:
        return null;
    }
  }
  var $C = {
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
    week: !0,
  };
  function Sm(r) {
    var i = r && r.nodeName && r.nodeName.toLowerCase();
    return i === "input" ? !!$C[r.type] : i === "textarea";
  }
  function wm(r, i, l, u) {
    Sa(u),
      (i = Es(i, "onChange")),
      0 < i.length &&
        ((l = new Ac("onChange", "change", null, l, u)),
        r.push({ event: l, listeners: i }));
  }
  var Ra = null,
    Fa = null;
  function TC(r) {
    Lm(r, 0);
  }
  function bs(r) {
    var i = yo(r);
    if (Ae(i)) return r;
  }
  function RC(r, i) {
    if (r === "change") return i;
  }
  var bm = !1;
  if (f) {
    var Bc;
    if (f) {
      var Vc = "oninput" in document;
      if (!Vc) {
        var Cm = document.createElement("div");
        Cm.setAttribute("oninput", "return;"),
          (Vc = typeof Cm.oninput == "function");
      }
      Bc = Vc;
    } else Bc = !1;
    bm = Bc && (!document.documentMode || 9 < document.documentMode);
  }
  function _m() {
    Ra && (Ra.detachEvent("onpropertychange", xm), (Fa = Ra = null));
  }
  function xm(r) {
    if (r.propertyName === "value" && bs(Fa)) {
      var i = [];
      wm(i, Fa, r, ga(r)), vr(TC, i);
    }
  }
  function FC(r, i, l) {
    r === "focusin"
      ? (_m(), (Ra = i), (Fa = l), Ra.attachEvent("onpropertychange", xm))
      : r === "focusout" && _m();
  }
  function IC(r) {
    if (r === "selectionchange" || r === "keyup" || r === "keydown")
      return bs(Fa);
  }
  function NC(r, i) {
    if (r === "click") return bs(i);
  }
  function MC(r, i) {
    if (r === "input" || r === "change") return bs(i);
  }
  function AC(r, i) {
    return (r === i && (r !== 0 || 1 / r === 1 / i)) || (r !== r && i !== i);
  }
  var Fn = typeof Object.is == "function" ? Object.is : AC;
  function Ia(r, i) {
    if (Fn(r, i)) return !0;
    if (
      typeof r != "object" ||
      r === null ||
      typeof i != "object" ||
      i === null
    )
      return !1;
    var l = Object.keys(r),
      u = Object.keys(i);
    if (l.length !== u.length) return !1;
    for (u = 0; u < l.length; u++) {
      var d = l[u];
      if (!p.call(i, d) || !Fn(r[d], i[d])) return !1;
    }
    return !0;
  }
  function Em(r) {
    for (; r && r.firstChild; ) r = r.firstChild;
    return r;
  }
  function Om(r, i) {
    var l = Em(r);
    r = 0;
    for (var u; l; ) {
      if (l.nodeType === 3) {
        if (((u = r + l.textContent.length), r <= i && u >= i))
          return { node: l, offset: i - r };
        r = u;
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
      l = Em(l);
    }
  }
  function Pm(r, i) {
    return r && i
      ? r === i
        ? !0
        : r && r.nodeType === 3
        ? !1
        : i && i.nodeType === 3
        ? Pm(r, i.parentNode)
        : "contains" in r
        ? r.contains(i)
        : r.compareDocumentPosition
        ? !!(r.compareDocumentPosition(i) & 16)
        : !1
      : !1;
  }
  function km() {
    for (var r = window, i = Ge(); i instanceof r.HTMLIFrameElement; ) {
      try {
        var l = typeof i.contentWindow.location.href == "string";
      } catch {
        l = !1;
      }
      if (l) r = i.contentWindow;
      else break;
      i = Ge(r.document);
    }
    return i;
  }
  function Uc(r) {
    var i = r && r.nodeName && r.nodeName.toLowerCase();
    return (
      i &&
      ((i === "input" &&
        (r.type === "text" ||
          r.type === "search" ||
          r.type === "tel" ||
          r.type === "url" ||
          r.type === "password")) ||
        i === "textarea" ||
        r.contentEditable === "true")
    );
  }
  function jC(r) {
    var i = km(),
      l = r.focusedElem,
      u = r.selectionRange;
    if (
      i !== l &&
      l &&
      l.ownerDocument &&
      Pm(l.ownerDocument.documentElement, l)
    ) {
      if (u !== null && Uc(l)) {
        if (
          ((i = u.start),
          (r = u.end),
          r === void 0 && (r = i),
          "selectionStart" in l)
        )
          (l.selectionStart = i),
            (l.selectionEnd = Math.min(r, l.value.length));
        else if (
          ((r = ((i = l.ownerDocument || document) && i.defaultView) || window),
          r.getSelection)
        ) {
          r = r.getSelection();
          var d = l.textContent.length,
            v = Math.min(u.start, d);
          (u = u.end === void 0 ? v : Math.min(u.end, d)),
            !r.extend && v > u && ((d = u), (u = v), (v = d)),
            (d = Om(l, v));
          var b = Om(l, u);
          d &&
            b &&
            (r.rangeCount !== 1 ||
              r.anchorNode !== d.node ||
              r.anchorOffset !== d.offset ||
              r.focusNode !== b.node ||
              r.focusOffset !== b.offset) &&
            ((i = i.createRange()),
            i.setStart(d.node, d.offset),
            r.removeAllRanges(),
            v > u
              ? (r.addRange(i), r.extend(b.node, b.offset))
              : (i.setEnd(b.node, b.offset), r.addRange(i)));
        }
      }
      for (i = [], r = l; (r = r.parentNode); )
        r.nodeType === 1 &&
          i.push({ element: r, left: r.scrollLeft, top: r.scrollTop });
      for (typeof l.focus == "function" && l.focus(), l = 0; l < i.length; l++)
        (r = i[l]),
          (r.element.scrollLeft = r.left),
          (r.element.scrollTop = r.top);
    }
  }
  var LC = f && "documentMode" in document && 11 >= document.documentMode,
    po = null,
    Wc = null,
    Na = null,
    qc = !1;
  function $m(r, i, l) {
    var u =
      l.window === l ? l.document : l.nodeType === 9 ? l : l.ownerDocument;
    qc ||
      po == null ||
      po !== Ge(u) ||
      ((u = po),
      "selectionStart" in u && Uc(u)
        ? (u = { start: u.selectionStart, end: u.selectionEnd })
        : ((u = (
            (u.ownerDocument && u.ownerDocument.defaultView) ||
            window
          ).getSelection()),
          (u = {
            anchorNode: u.anchorNode,
            anchorOffset: u.anchorOffset,
            focusNode: u.focusNode,
            focusOffset: u.focusOffset,
          })),
      (Na && Ia(Na, u)) ||
        ((Na = u),
        (u = Es(Wc, "onSelect")),
        0 < u.length &&
          ((i = new Ac("onSelect", "select", null, i, l)),
          r.push({ event: i, listeners: u }),
          (i.target = po))));
  }
  function Cs(r, i) {
    var l = {};
    return (
      (l[r.toLowerCase()] = i.toLowerCase()),
      (l["Webkit" + r] = "webkit" + i),
      (l["Moz" + r] = "moz" + i),
      l
    );
  }
  var mo = {
      animationend: Cs("Animation", "AnimationEnd"),
      animationiteration: Cs("Animation", "AnimationIteration"),
      animationstart: Cs("Animation", "AnimationStart"),
      transitionend: Cs("Transition", "TransitionEnd"),
    },
    Gc = {},
    Tm = {};
  f &&
    ((Tm = document.createElement("div").style),
    "AnimationEvent" in window ||
      (delete mo.animationend.animation,
      delete mo.animationiteration.animation,
      delete mo.animationstart.animation),
    "TransitionEvent" in window || delete mo.transitionend.transition);
  function _s(r) {
    if (Gc[r]) return Gc[r];
    if (!mo[r]) return r;
    var i = mo[r],
      l;
    for (l in i) if (i.hasOwnProperty(l) && l in Tm) return (Gc[r] = i[l]);
    return r;
  }
  var Rm = _s("animationend"),
    Fm = _s("animationiteration"),
    Im = _s("animationstart"),
    Nm = _s("transitionend"),
    Mm = new Map(),
    Am =
      "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(
        " "
      );
  function Ur(r, i) {
    Mm.set(r, i), s(i, [r]);
  }
  for (var Kc = 0; Kc < Am.length; Kc++) {
    var Qc = Am[Kc],
      zC = Qc.toLowerCase(),
      DC = Qc[0].toUpperCase() + Qc.slice(1);
    Ur(zC, "on" + DC);
  }
  Ur(Rm, "onAnimationEnd"),
    Ur(Fm, "onAnimationIteration"),
    Ur(Im, "onAnimationStart"),
    Ur("dblclick", "onDoubleClick"),
    Ur("focusin", "onFocus"),
    Ur("focusout", "onBlur"),
    Ur(Nm, "onTransitionEnd"),
    c("onMouseEnter", ["mouseout", "mouseover"]),
    c("onMouseLeave", ["mouseout", "mouseover"]),
    c("onPointerEnter", ["pointerout", "pointerover"]),
    c("onPointerLeave", ["pointerout", "pointerover"]),
    s(
      "onChange",
      "change click focusin focusout input keydown keyup selectionchange".split(
        " "
      )
    ),
    s(
      "onSelect",
      "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(
        " "
      )
    ),
    s("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]),
    s(
      "onCompositionEnd",
      "compositionend focusout keydown keypress keyup mousedown".split(" ")
    ),
    s(
      "onCompositionStart",
      "compositionstart focusout keydown keypress keyup mousedown".split(" ")
    ),
    s(
      "onCompositionUpdate",
      "compositionupdate focusout keydown keypress keyup mousedown".split(" ")
    );
  var Ma =
      "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(
        " "
      ),
    HC = new Set(
      "cancel close invalid load scroll toggle".split(" ").concat(Ma)
    );
  function jm(r, i, l) {
    var u = r.type || "unknown-event";
    (r.currentTarget = l), so(u, i, void 0, r), (r.currentTarget = null);
  }
  function Lm(r, i) {
    i = (i & 4) !== 0;
    for (var l = 0; l < r.length; l++) {
      var u = r[l],
        d = u.event;
      u = u.listeners;
      e: {
        var v = void 0;
        if (i)
          for (var b = u.length - 1; 0 <= b; b--) {
            var F = u[b],
              A = F.instance,
              K = F.currentTarget;
            if (((F = F.listener), A !== v && d.isPropagationStopped()))
              break e;
            jm(d, F, K), (v = A);
          }
        else
          for (b = 0; b < u.length; b++) {
            if (
              ((F = u[b]),
              (A = F.instance),
              (K = F.currentTarget),
              (F = F.listener),
              A !== v && d.isPropagationStopped())
            )
              break e;
            jm(d, F, K), (v = A);
          }
      }
    }
    if (Xe) throw ((r = lt), (Xe = !1), (lt = null), r);
  }
  function Ke(r, i) {
    var l = i[rf];
    l === void 0 && (l = i[rf] = new Set());
    var u = r + "__bubble";
    l.has(u) || (zm(i, r, 2, !1), l.add(u));
  }
  function Zc(r, i, l) {
    var u = 0;
    i && (u |= 4), zm(l, r, u, i);
  }
  var xs = "_reactListening" + Math.random().toString(36).slice(2);
  function Aa(r) {
    if (!r[xs]) {
      (r[xs] = !0),
        o.forEach(function (l) {
          l !== "selectionchange" && (HC.has(l) || Zc(l, !1, r), Zc(l, !0, r));
        });
      var i = r.nodeType === 9 ? r : r.ownerDocument;
      i === null || i[xs] || ((i[xs] = !0), Zc("selectionchange", !1, i));
    }
  }
  function zm(r, i, l, u) {
    switch (sm(i)) {
      case 1:
        var d = tC;
        break;
      case 4:
        d = nC;
        break;
      default:
        d = Ic;
    }
    (l = d.bind(null, i, l, r)),
      (d = void 0),
      !ao ||
        (i !== "touchstart" && i !== "touchmove" && i !== "wheel") ||
        (d = !0),
      u
        ? d !== void 0
          ? r.addEventListener(i, l, { capture: !0, passive: d })
          : r.addEventListener(i, l, !0)
        : d !== void 0
        ? r.addEventListener(i, l, { passive: d })
        : r.addEventListener(i, l, !1);
  }
  function Xc(r, i, l, u, d) {
    var v = u;
    if ((i & 1) === 0 && (i & 2) === 0 && u !== null)
      e: for (;;) {
        if (u === null) return;
        var b = u.tag;
        if (b === 3 || b === 4) {
          var F = u.stateNode.containerInfo;
          if (F === d || (F.nodeType === 8 && F.parentNode === d)) break;
          if (b === 4)
            for (b = u.return; b !== null; ) {
              var A = b.tag;
              if (
                (A === 3 || A === 4) &&
                ((A = b.stateNode.containerInfo),
                A === d || (A.nodeType === 8 && A.parentNode === d))
              )
                return;
              b = b.return;
            }
          for (; F !== null; ) {
            if (((b = Ei(F)), b === null)) return;
            if (((A = b.tag), A === 5 || A === 6)) {
              u = v = b;
              continue e;
            }
            F = F.parentNode;
          }
        }
        u = u.return;
      }
    vr(function () {
      var K = v,
        oe = ga(l),
        ae = [];
      e: {
        var re = Mm.get(r);
        if (re !== void 0) {
          var de = Ac,
            pe = r;
          switch (r) {
            case "keypress":
              if (ys(l) === 0) break e;
            case "keydown":
            case "keyup":
              de = gC;
              break;
            case "focusin":
              (pe = "focus"), (de = zc);
              break;
            case "focusout":
              (pe = "blur"), (de = zc);
              break;
            case "beforeblur":
            case "afterblur":
              de = zc;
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
              de = fm;
              break;
            case "drag":
            case "dragend":
            case "dragenter":
            case "dragexit":
            case "dragleave":
            case "dragover":
            case "dragstart":
            case "drop":
              de = oC;
              break;
            case "touchcancel":
            case "touchend":
            case "touchmove":
            case "touchstart":
              de = wC;
              break;
            case Rm:
            case Fm:
            case Im:
              de = sC;
              break;
            case Nm:
              de = CC;
              break;
            case "scroll":
              de = rC;
              break;
            case "wheel":
              de = xC;
              break;
            case "copy":
            case "cut":
            case "paste":
              de = cC;
              break;
            case "gotpointercapture":
            case "lostpointercapture":
            case "pointercancel":
            case "pointerdown":
            case "pointermove":
            case "pointerout":
            case "pointerover":
            case "pointerup":
              de = hm;
          }
          var ve = (i & 4) !== 0,
            ut = !ve && r === "scroll",
            U = ve ? (re !== null ? re + "Capture" : null) : re;
          ve = [];
          for (var z = K, q; z !== null; ) {
            q = z;
            var ue = q.stateNode;
            if (
              (q.tag === 5 &&
                ue !== null &&
                ((q = ue),
                U !== null &&
                  ((ue = pn(z, U)), ue != null && ve.push(ja(z, ue, q)))),
              ut)
            )
              break;
            z = z.return;
          }
          0 < ve.length &&
            ((re = new de(re, pe, null, l, oe)),
            ae.push({ event: re, listeners: ve }));
        }
      }
      if ((i & 7) === 0) {
        e: {
          if (
            ((re = r === "mouseover" || r === "pointerover"),
            (de = r === "mouseout" || r === "pointerout"),
            re &&
              l !== va &&
              (pe = l.relatedTarget || l.fromElement) &&
              (Ei(pe) || pe[yr]))
          )
            break e;
          if (
            (de || re) &&
            ((re =
              oe.window === oe
                ? oe
                : (re = oe.ownerDocument)
                ? re.defaultView || re.parentWindow
                : window),
            de
              ? ((pe = l.relatedTarget || l.toElement),
                (de = K),
                (pe = pe ? Ei(pe) : null),
                pe !== null &&
                  ((ut = gr(pe)),
                  pe !== ut || (pe.tag !== 5 && pe.tag !== 6)) &&
                  (pe = null))
              : ((de = null), (pe = K)),
            de !== pe)
          ) {
            if (
              ((ve = fm),
              (ue = "onMouseLeave"),
              (U = "onMouseEnter"),
              (z = "mouse"),
              (r === "pointerout" || r === "pointerover") &&
                ((ve = hm),
                (ue = "onPointerLeave"),
                (U = "onPointerEnter"),
                (z = "pointer")),
              (ut = de == null ? re : yo(de)),
              (q = pe == null ? re : yo(pe)),
              (re = new ve(ue, z + "leave", de, l, oe)),
              (re.target = ut),
              (re.relatedTarget = q),
              (ue = null),
              Ei(oe) === K &&
                ((ve = new ve(U, z + "enter", pe, l, oe)),
                (ve.target = q),
                (ve.relatedTarget = ut),
                (ue = ve)),
              (ut = ue),
              de && pe)
            )
              t: {
                for (ve = de, U = pe, z = 0, q = ve; q; q = vo(q)) z++;
                for (q = 0, ue = U; ue; ue = vo(ue)) q++;
                for (; 0 < z - q; ) (ve = vo(ve)), z--;
                for (; 0 < q - z; ) (U = vo(U)), q--;
                for (; z--; ) {
                  if (ve === U || (U !== null && ve === U.alternate)) break t;
                  (ve = vo(ve)), (U = vo(U));
                }
                ve = null;
              }
            else ve = null;
            de !== null && Dm(ae, re, de, ve, !1),
              pe !== null && ut !== null && Dm(ae, ut, pe, ve, !0);
          }
        }
        e: {
          if (
            ((re = K ? yo(K) : window),
            (de = re.nodeName && re.nodeName.toLowerCase()),
            de === "select" || (de === "input" && re.type === "file"))
          )
            var ye = RC;
          else if (Sm(re))
            if (bm) ye = MC;
            else {
              ye = IC;
              var Ce = FC;
            }
          else
            (de = re.nodeName) &&
              de.toLowerCase() === "input" &&
              (re.type === "checkbox" || re.type === "radio") &&
              (ye = NC);
          if (ye && (ye = ye(r, K))) {
            wm(ae, ye, l, oe);
            break e;
          }
          Ce && Ce(r, re, K),
            r === "focusout" &&
              (Ce = re._wrapperState) &&
              Ce.controlled &&
              re.type === "number" &&
              It(re, "number", re.value);
        }
        switch (((Ce = K ? yo(K) : window), r)) {
          case "focusin":
            (Sm(Ce) || Ce.contentEditable === "true") &&
              ((po = Ce), (Wc = K), (Na = null));
            break;
          case "focusout":
            Na = Wc = po = null;
            break;
          case "mousedown":
            qc = !0;
            break;
          case "contextmenu":
          case "mouseup":
          case "dragend":
            (qc = !1), $m(ae, l, oe);
            break;
          case "selectionchange":
            if (LC) break;
          case "keydown":
          case "keyup":
            $m(ae, l, oe);
        }
        var _e;
        if (Hc)
          e: {
            switch (r) {
              case "compositionstart":
                var Ee = "onCompositionStart";
                break e;
              case "compositionend":
                Ee = "onCompositionEnd";
                break e;
              case "compositionupdate":
                Ee = "onCompositionUpdate";
                break e;
            }
            Ee = void 0;
          }
        else
          ho
            ? gm(r, l) && (Ee = "onCompositionEnd")
            : r === "keydown" &&
              l.keyCode === 229 &&
              (Ee = "onCompositionStart");
        Ee &&
          (pm &&
            l.locale !== "ko" &&
            (ho || Ee !== "onCompositionStart"
              ? Ee === "onCompositionEnd" && ho && (_e = um())
              : ((Vr = oe),
                (Mc = "value" in Vr ? Vr.value : Vr.textContent),
                (ho = !0))),
          (Ce = Es(K, Ee)),
          0 < Ce.length &&
            ((Ee = new dm(Ee, r, null, l, oe)),
            ae.push({ event: Ee, listeners: Ce }),
            _e
              ? (Ee.data = _e)
              : ((_e = ym(l)), _e !== null && (Ee.data = _e)))),
          (_e = OC ? PC(r, l) : kC(r, l)) &&
            ((K = Es(K, "onBeforeInput")),
            0 < K.length &&
              ((oe = new dm("onBeforeInput", "beforeinput", null, l, oe)),
              ae.push({ event: oe, listeners: K }),
              (oe.data = _e)));
      }
      Lm(ae, i);
    });
  }
  function ja(r, i, l) {
    return { instance: r, listener: i, currentTarget: l };
  }
  function Es(r, i) {
    for (var l = i + "Capture", u = []; r !== null; ) {
      var d = r,
        v = d.stateNode;
      d.tag === 5 &&
        v !== null &&
        ((d = v),
        (v = pn(r, l)),
        v != null && u.unshift(ja(r, v, d)),
        (v = pn(r, i)),
        v != null && u.push(ja(r, v, d))),
        (r = r.return);
    }
    return u;
  }
  function vo(r) {
    if (r === null) return null;
    do r = r.return;
    while (r && r.tag !== 5);
    return r || null;
  }
  function Dm(r, i, l, u, d) {
    for (var v = i._reactName, b = []; l !== null && l !== u; ) {
      var F = l,
        A = F.alternate,
        K = F.stateNode;
      if (A !== null && A === u) break;
      F.tag === 5 &&
        K !== null &&
        ((F = K),
        d
          ? ((A = pn(l, v)), A != null && b.unshift(ja(l, A, F)))
          : d || ((A = pn(l, v)), A != null && b.push(ja(l, A, F)))),
        (l = l.return);
    }
    b.length !== 0 && r.push({ event: i, listeners: b });
  }
  var BC = /\r\n?/g,
    VC = /\u0000|\uFFFD/g;
  function Hm(r) {
    return (typeof r == "string" ? r : "" + r)
      .replace(
        BC,
        `
`
      )
      .replace(VC, "");
  }
  function Os(r, i, l) {
    if (((i = Hm(i)), Hm(r) !== i && l)) throw Error(t(425));
  }
  function Ps() {}
  var Yc = null,
    Jc = null;
  function ef(r, i) {
    return (
      r === "textarea" ||
      r === "noscript" ||
      typeof i.children == "string" ||
      typeof i.children == "number" ||
      (typeof i.dangerouslySetInnerHTML == "object" &&
        i.dangerouslySetInnerHTML !== null &&
        i.dangerouslySetInnerHTML.__html != null)
    );
  }
  var tf = typeof setTimeout == "function" ? setTimeout : void 0,
    UC = typeof clearTimeout == "function" ? clearTimeout : void 0,
    Bm = typeof Promise == "function" ? Promise : void 0,
    WC =
      typeof queueMicrotask == "function"
        ? queueMicrotask
        : typeof Bm < "u"
        ? function (r) {
            return Bm.resolve(null).then(r).catch(qC);
          }
        : tf;
  function qC(r) {
    setTimeout(function () {
      throw r;
    });
  }
  function nf(r, i) {
    var l = i,
      u = 0;
    do {
      var d = l.nextSibling;
      if ((r.removeChild(l), d && d.nodeType === 8))
        if (((l = d.data), l === "/$")) {
          if (u === 0) {
            r.removeChild(d), Pa(i);
            return;
          }
          u--;
        } else (l !== "$" && l !== "$?" && l !== "$!") || u++;
      l = d;
    } while (l);
    Pa(i);
  }
  function Wr(r) {
    for (; r != null; r = r.nextSibling) {
      var i = r.nodeType;
      if (i === 1 || i === 3) break;
      if (i === 8) {
        if (((i = r.data), i === "$" || i === "$!" || i === "$?")) break;
        if (i === "/$") return null;
      }
    }
    return r;
  }
  function Vm(r) {
    r = r.previousSibling;
    for (var i = 0; r; ) {
      if (r.nodeType === 8) {
        var l = r.data;
        if (l === "$" || l === "$!" || l === "$?") {
          if (i === 0) return r;
          i--;
        } else l === "/$" && i++;
      }
      r = r.previousSibling;
    }
    return null;
  }
  var go = Math.random().toString(36).slice(2),
    Zn = "__reactFiber$" + go,
    La = "__reactProps$" + go,
    yr = "__reactContainer$" + go,
    rf = "__reactEvents$" + go,
    GC = "__reactListeners$" + go,
    KC = "__reactHandles$" + go;
  function Ei(r) {
    var i = r[Zn];
    if (i) return i;
    for (var l = r.parentNode; l; ) {
      if ((i = l[yr] || l[Zn])) {
        if (
          ((l = i.alternate),
          i.child !== null || (l !== null && l.child !== null))
        )
          for (r = Vm(r); r !== null; ) {
            if ((l = r[Zn])) return l;
            r = Vm(r);
          }
        return i;
      }
      (r = l), (l = r.parentNode);
    }
    return null;
  }
  function za(r) {
    return (
      (r = r[Zn] || r[yr]),
      !r || (r.tag !== 5 && r.tag !== 6 && r.tag !== 13 && r.tag !== 3)
        ? null
        : r
    );
  }
  function yo(r) {
    if (r.tag === 5 || r.tag === 6) return r.stateNode;
    throw Error(t(33));
  }
  function ks(r) {
    return r[La] || null;
  }
  var of = [],
    So = -1;
  function qr(r) {
    return { current: r };
  }
  function Qe(r) {
    0 > So || ((r.current = of[So]), (of[So] = null), So--);
  }
  function qe(r, i) {
    So++, (of[So] = r.current), (r.current = i);
  }
  var Gr = {},
    Nt = qr(Gr),
    Qt = qr(!1),
    Oi = Gr;
  function wo(r, i) {
    var l = r.type.contextTypes;
    if (!l) return Gr;
    var u = r.stateNode;
    if (u && u.__reactInternalMemoizedUnmaskedChildContext === i)
      return u.__reactInternalMemoizedMaskedChildContext;
    var d = {},
      v;
    for (v in l) d[v] = i[v];
    return (
      u &&
        ((r = r.stateNode),
        (r.__reactInternalMemoizedUnmaskedChildContext = i),
        (r.__reactInternalMemoizedMaskedChildContext = d)),
      d
    );
  }
  function Zt(r) {
    return (r = r.childContextTypes), r != null;
  }
  function $s() {
    Qe(Qt), Qe(Nt);
  }
  function Um(r, i, l) {
    if (Nt.current !== Gr) throw Error(t(168));
    qe(Nt, i), qe(Qt, l);
  }
  function Wm(r, i, l) {
    var u = r.stateNode;
    if (((i = i.childContextTypes), typeof u.getChildContext != "function"))
      return l;
    u = u.getChildContext();
    for (var d in u) if (!(d in i)) throw Error(t(108, ce(r) || "Unknown", d));
    return G({}, l, u);
  }
  function Ts(r) {
    return (
      (r =
        ((r = r.stateNode) && r.__reactInternalMemoizedMergedChildContext) ||
        Gr),
      (Oi = Nt.current),
      qe(Nt, r),
      qe(Qt, Qt.current),
      !0
    );
  }
  function qm(r, i, l) {
    var u = r.stateNode;
    if (!u) throw Error(t(169));
    l
      ? ((r = Wm(r, i, Oi)),
        (u.__reactInternalMemoizedMergedChildContext = r),
        Qe(Qt),
        Qe(Nt),
        qe(Nt, r))
      : Qe(Qt),
      qe(Qt, l);
  }
  var Sr = null,
    Rs = !1,
    af = !1;
  function Gm(r) {
    Sr === null ? (Sr = [r]) : Sr.push(r);
  }
  function QC(r) {
    (Rs = !0), Gm(r);
  }
  function Kr() {
    if (!af && Sr !== null) {
      af = !0;
      var r = 0,
        i = He;
      try {
        var l = Sr;
        for (He = 1; r < l.length; r++) {
          var u = l[r];
          do u = u(!0);
          while (u !== null);
        }
        (Sr = null), (Rs = !1);
      } catch (d) {
        throw (Sr !== null && (Sr = Sr.slice(r + 1)), ls(Pc, Kr), d);
      } finally {
        (He = i), (af = !1);
      }
    }
    return null;
  }
  var bo = [],
    Co = 0,
    Fs = null,
    Is = 0,
    yn = [],
    Sn = 0,
    Pi = null,
    wr = 1,
    br = "";
  function ki(r, i) {
    (bo[Co++] = Is), (bo[Co++] = Fs), (Fs = r), (Is = i);
  }
  function Km(r, i, l) {
    (yn[Sn++] = wr), (yn[Sn++] = br), (yn[Sn++] = Pi), (Pi = r);
    var u = wr;
    r = br;
    var d = 32 - Rn(u) - 1;
    (u &= ~(1 << d)), (l += 1);
    var v = 32 - Rn(i) + d;
    if (30 < v) {
      var b = d - (d % 5);
      (v = (u & ((1 << b) - 1)).toString(32)),
        (u >>= b),
        (d -= b),
        (wr = (1 << (32 - Rn(i) + d)) | (l << d) | u),
        (br = v + r);
    } else (wr = (1 << v) | (l << d) | u), (br = r);
  }
  function lf(r) {
    r.return !== null && (ki(r, 1), Km(r, 1, 0));
  }
  function sf(r) {
    for (; r === Fs; )
      (Fs = bo[--Co]), (bo[Co] = null), (Is = bo[--Co]), (bo[Co] = null);
    for (; r === Pi; )
      (Pi = yn[--Sn]),
        (yn[Sn] = null),
        (br = yn[--Sn]),
        (yn[Sn] = null),
        (wr = yn[--Sn]),
        (yn[Sn] = null);
  }
  var on = null,
    an = null,
    Ye = !1,
    In = null;
  function Qm(r, i) {
    var l = _n(5, null, null, 0);
    (l.elementType = "DELETED"),
      (l.stateNode = i),
      (l.return = r),
      (i = r.deletions),
      i === null ? ((r.deletions = [l]), (r.flags |= 16)) : i.push(l);
  }
  function Zm(r, i) {
    switch (r.tag) {
      case 5:
        var l = r.type;
        return (
          (i =
            i.nodeType !== 1 || l.toLowerCase() !== i.nodeName.toLowerCase()
              ? null
              : i),
          i !== null
            ? ((r.stateNode = i), (on = r), (an = Wr(i.firstChild)), !0)
            : !1
        );
      case 6:
        return (
          (i = r.pendingProps === "" || i.nodeType !== 3 ? null : i),
          i !== null ? ((r.stateNode = i), (on = r), (an = null), !0) : !1
        );
      case 13:
        return (
          (i = i.nodeType !== 8 ? null : i),
          i !== null
            ? ((l = Pi !== null ? { id: wr, overflow: br } : null),
              (r.memoizedState = {
                dehydrated: i,
                treeContext: l,
                retryLane: 1073741824,
              }),
              (l = _n(18, null, null, 0)),
              (l.stateNode = i),
              (l.return = r),
              (r.child = l),
              (on = r),
              (an = null),
              !0)
            : !1
        );
      default:
        return !1;
    }
  }
  function uf(r) {
    return (r.mode & 1) !== 0 && (r.flags & 128) === 0;
  }
  function cf(r) {
    if (Ye) {
      var i = an;
      if (i) {
        var l = i;
        if (!Zm(r, i)) {
          if (uf(r)) throw Error(t(418));
          i = Wr(l.nextSibling);
          var u = on;
          i && Zm(r, i)
            ? Qm(u, l)
            : ((r.flags = (r.flags & -4097) | 2), (Ye = !1), (on = r));
        }
      } else {
        if (uf(r)) throw Error(t(418));
        (r.flags = (r.flags & -4097) | 2), (Ye = !1), (on = r);
      }
    }
  }
  function Xm(r) {
    for (
      r = r.return;
      r !== null && r.tag !== 5 && r.tag !== 3 && r.tag !== 13;

    )
      r = r.return;
    on = r;
  }
  function Ns(r) {
    if (r !== on) return !1;
    if (!Ye) return Xm(r), (Ye = !0), !1;
    var i;
    if (
      ((i = r.tag !== 3) &&
        !(i = r.tag !== 5) &&
        ((i = r.type),
        (i = i !== "head" && i !== "body" && !ef(r.type, r.memoizedProps))),
      i && (i = an))
    ) {
      if (uf(r)) throw (Ym(), Error(t(418)));
      for (; i; ) Qm(r, i), (i = Wr(i.nextSibling));
    }
    if ((Xm(r), r.tag === 13)) {
      if (((r = r.memoizedState), (r = r !== null ? r.dehydrated : null), !r))
        throw Error(t(317));
      e: {
        for (r = r.nextSibling, i = 0; r; ) {
          if (r.nodeType === 8) {
            var l = r.data;
            if (l === "/$") {
              if (i === 0) {
                an = Wr(r.nextSibling);
                break e;
              }
              i--;
            } else (l !== "$" && l !== "$!" && l !== "$?") || i++;
          }
          r = r.nextSibling;
        }
        an = null;
      }
    } else an = on ? Wr(r.stateNode.nextSibling) : null;
    return !0;
  }
  function Ym() {
    for (var r = an; r; ) r = Wr(r.nextSibling);
  }
  function _o() {
    (an = on = null), (Ye = !1);
  }
  function ff(r) {
    In === null ? (In = [r]) : In.push(r);
  }
  var ZC = P.ReactCurrentBatchConfig;
  function Da(r, i, l) {
    if (
      ((r = l.ref),
      r !== null && typeof r != "function" && typeof r != "object")
    ) {
      if (l._owner) {
        if (((l = l._owner), l)) {
          if (l.tag !== 1) throw Error(t(309));
          var u = l.stateNode;
        }
        if (!u) throw Error(t(147, r));
        var d = u,
          v = "" + r;
        return i !== null &&
          i.ref !== null &&
          typeof i.ref == "function" &&
          i.ref._stringRef === v
          ? i.ref
          : ((i = function (b) {
              var F = d.refs;
              b === null ? delete F[v] : (F[v] = b);
            }),
            (i._stringRef = v),
            i);
      }
      if (typeof r != "string") throw Error(t(284));
      if (!l._owner) throw Error(t(290, r));
    }
    return r;
  }
  function Ms(r, i) {
    throw (
      ((r = Object.prototype.toString.call(i)),
      Error(
        t(
          31,
          r === "[object Object]"
            ? "object with keys {" + Object.keys(i).join(", ") + "}"
            : r
        )
      ))
    );
  }
  function Jm(r) {
    var i = r._init;
    return i(r._payload);
  }
  function ev(r) {
    function i(U, z) {
      if (r) {
        var q = U.deletions;
        q === null ? ((U.deletions = [z]), (U.flags |= 16)) : q.push(z);
      }
    }
    function l(U, z) {
      if (!r) return null;
      for (; z !== null; ) i(U, z), (z = z.sibling);
      return null;
    }
    function u(U, z) {
      for (U = new Map(); z !== null; )
        z.key !== null ? U.set(z.key, z) : U.set(z.index, z), (z = z.sibling);
      return U;
    }
    function d(U, z) {
      return (U = ni(U, z)), (U.index = 0), (U.sibling = null), U;
    }
    function v(U, z, q) {
      return (
        (U.index = q),
        r
          ? ((q = U.alternate),
            q !== null
              ? ((q = q.index), q < z ? ((U.flags |= 2), z) : q)
              : ((U.flags |= 2), z))
          : ((U.flags |= 1048576), z)
      );
    }
    function b(U) {
      return r && U.alternate === null && (U.flags |= 2), U;
    }
    function F(U, z, q, ue) {
      return z === null || z.tag !== 6
        ? ((z = nd(q, U.mode, ue)), (z.return = U), z)
        : ((z = d(z, q)), (z.return = U), z);
    }
    function A(U, z, q, ue) {
      var ye = q.type;
      return ye === R
        ? oe(U, z, q.props.children, ue, q.key)
        : z !== null &&
          (z.elementType === ye ||
            (typeof ye == "object" &&
              ye !== null &&
              ye.$$typeof === B &&
              Jm(ye) === z.type))
        ? ((ue = d(z, q.props)), (ue.ref = Da(U, z, q)), (ue.return = U), ue)
        : ((ue = ou(q.type, q.key, q.props, null, U.mode, ue)),
          (ue.ref = Da(U, z, q)),
          (ue.return = U),
          ue);
    }
    function K(U, z, q, ue) {
      return z === null ||
        z.tag !== 4 ||
        z.stateNode.containerInfo !== q.containerInfo ||
        z.stateNode.implementation !== q.implementation
        ? ((z = rd(q, U.mode, ue)), (z.return = U), z)
        : ((z = d(z, q.children || [])), (z.return = U), z);
    }
    function oe(U, z, q, ue, ye) {
      return z === null || z.tag !== 7
        ? ((z = Ai(q, U.mode, ue, ye)), (z.return = U), z)
        : ((z = d(z, q)), (z.return = U), z);
    }
    function ae(U, z, q) {
      if ((typeof z == "string" && z !== "") || typeof z == "number")
        return (z = nd("" + z, U.mode, q)), (z.return = U), z;
      if (typeof z == "object" && z !== null) {
        switch (z.$$typeof) {
          case T:
            return (
              (q = ou(z.type, z.key, z.props, null, U.mode, q)),
              (q.ref = Da(U, null, z)),
              (q.return = U),
              q
            );
          case N:
            return (z = rd(z, U.mode, q)), (z.return = U), z;
          case B:
            var ue = z._init;
            return ae(U, ue(z._payload), q);
        }
        if (bt(z) || Q(z))
          return (z = Ai(z, U.mode, q, null)), (z.return = U), z;
        Ms(U, z);
      }
      return null;
    }
    function re(U, z, q, ue) {
      var ye = z !== null ? z.key : null;
      if ((typeof q == "string" && q !== "") || typeof q == "number")
        return ye !== null ? null : F(U, z, "" + q, ue);
      if (typeof q == "object" && q !== null) {
        switch (q.$$typeof) {
          case T:
            return q.key === ye ? A(U, z, q, ue) : null;
          case N:
            return q.key === ye ? K(U, z, q, ue) : null;
          case B:
            return (ye = q._init), re(U, z, ye(q._payload), ue);
        }
        if (bt(q) || Q(q)) return ye !== null ? null : oe(U, z, q, ue, null);
        Ms(U, q);
      }
      return null;
    }
    function de(U, z, q, ue, ye) {
      if ((typeof ue == "string" && ue !== "") || typeof ue == "number")
        return (U = U.get(q) || null), F(z, U, "" + ue, ye);
      if (typeof ue == "object" && ue !== null) {
        switch (ue.$$typeof) {
          case T:
            return (
              (U = U.get(ue.key === null ? q : ue.key) || null), A(z, U, ue, ye)
            );
          case N:
            return (
              (U = U.get(ue.key === null ? q : ue.key) || null), K(z, U, ue, ye)
            );
          case B:
            var Ce = ue._init;
            return de(U, z, q, Ce(ue._payload), ye);
        }
        if (bt(ue) || Q(ue))
          return (U = U.get(q) || null), oe(z, U, ue, ye, null);
        Ms(z, ue);
      }
      return null;
    }
    function pe(U, z, q, ue) {
      for (
        var ye = null, Ce = null, _e = z, Ee = (z = 0), xt = null;
        _e !== null && Ee < q.length;
        Ee++
      ) {
        _e.index > Ee ? ((xt = _e), (_e = null)) : (xt = _e.sibling);
        var Ne = re(U, _e, q[Ee], ue);
        if (Ne === null) {
          _e === null && (_e = xt);
          break;
        }
        r && _e && Ne.alternate === null && i(U, _e),
          (z = v(Ne, z, Ee)),
          Ce === null ? (ye = Ne) : (Ce.sibling = Ne),
          (Ce = Ne),
          (_e = xt);
      }
      if (Ee === q.length) return l(U, _e), Ye && ki(U, Ee), ye;
      if (_e === null) {
        for (; Ee < q.length; Ee++)
          (_e = ae(U, q[Ee], ue)),
            _e !== null &&
              ((z = v(_e, z, Ee)),
              Ce === null ? (ye = _e) : (Ce.sibling = _e),
              (Ce = _e));
        return Ye && ki(U, Ee), ye;
      }
      for (_e = u(U, _e); Ee < q.length; Ee++)
        (xt = de(_e, U, Ee, q[Ee], ue)),
          xt !== null &&
            (r &&
              xt.alternate !== null &&
              _e.delete(xt.key === null ? Ee : xt.key),
            (z = v(xt, z, Ee)),
            Ce === null ? (ye = xt) : (Ce.sibling = xt),
            (Ce = xt));
      return (
        r &&
          _e.forEach(function (ri) {
            return i(U, ri);
          }),
        Ye && ki(U, Ee),
        ye
      );
    }
    function ve(U, z, q, ue) {
      var ye = Q(q);
      if (typeof ye != "function") throw Error(t(150));
      if (((q = ye.call(q)), q == null)) throw Error(t(151));
      for (
        var Ce = (ye = null), _e = z, Ee = (z = 0), xt = null, Ne = q.next();
        _e !== null && !Ne.done;
        Ee++, Ne = q.next()
      ) {
        _e.index > Ee ? ((xt = _e), (_e = null)) : (xt = _e.sibling);
        var ri = re(U, _e, Ne.value, ue);
        if (ri === null) {
          _e === null && (_e = xt);
          break;
        }
        r && _e && ri.alternate === null && i(U, _e),
          (z = v(ri, z, Ee)),
          Ce === null ? (ye = ri) : (Ce.sibling = ri),
          (Ce = ri),
          (_e = xt);
      }
      if (Ne.done) return l(U, _e), Ye && ki(U, Ee), ye;
      if (_e === null) {
        for (; !Ne.done; Ee++, Ne = q.next())
          (Ne = ae(U, Ne.value, ue)),
            Ne !== null &&
              ((z = v(Ne, z, Ee)),
              Ce === null ? (ye = Ne) : (Ce.sibling = Ne),
              (Ce = Ne));
        return Ye && ki(U, Ee), ye;
      }
      for (_e = u(U, _e); !Ne.done; Ee++, Ne = q.next())
        (Ne = de(_e, U, Ee, Ne.value, ue)),
          Ne !== null &&
            (r &&
              Ne.alternate !== null &&
              _e.delete(Ne.key === null ? Ee : Ne.key),
            (z = v(Ne, z, Ee)),
            Ce === null ? (ye = Ne) : (Ce.sibling = Ne),
            (Ce = Ne));
      return (
        r &&
          _e.forEach(function ($_) {
            return i(U, $_);
          }),
        Ye && ki(U, Ee),
        ye
      );
    }
    function ut(U, z, q, ue) {
      if (
        (typeof q == "object" &&
          q !== null &&
          q.type === R &&
          q.key === null &&
          (q = q.props.children),
        typeof q == "object" && q !== null)
      ) {
        switch (q.$$typeof) {
          case T:
            e: {
              for (var ye = q.key, Ce = z; Ce !== null; ) {
                if (Ce.key === ye) {
                  if (((ye = q.type), ye === R)) {
                    if (Ce.tag === 7) {
                      l(U, Ce.sibling),
                        (z = d(Ce, q.props.children)),
                        (z.return = U),
                        (U = z);
                      break e;
                    }
                  } else if (
                    Ce.elementType === ye ||
                    (typeof ye == "object" &&
                      ye !== null &&
                      ye.$$typeof === B &&
                      Jm(ye) === Ce.type)
                  ) {
                    l(U, Ce.sibling),
                      (z = d(Ce, q.props)),
                      (z.ref = Da(U, Ce, q)),
                      (z.return = U),
                      (U = z);
                    break e;
                  }
                  l(U, Ce);
                  break;
                } else i(U, Ce);
                Ce = Ce.sibling;
              }
              q.type === R
                ? ((z = Ai(q.props.children, U.mode, ue, q.key)),
                  (z.return = U),
                  (U = z))
                : ((ue = ou(q.type, q.key, q.props, null, U.mode, ue)),
                  (ue.ref = Da(U, z, q)),
                  (ue.return = U),
                  (U = ue));
            }
            return b(U);
          case N:
            e: {
              for (Ce = q.key; z !== null; ) {
                if (z.key === Ce)
                  if (
                    z.tag === 4 &&
                    z.stateNode.containerInfo === q.containerInfo &&
                    z.stateNode.implementation === q.implementation
                  ) {
                    l(U, z.sibling),
                      (z = d(z, q.children || [])),
                      (z.return = U),
                      (U = z);
                    break e;
                  } else {
                    l(U, z);
                    break;
                  }
                else i(U, z);
                z = z.sibling;
              }
              (z = rd(q, U.mode, ue)), (z.return = U), (U = z);
            }
            return b(U);
          case B:
            return (Ce = q._init), ut(U, z, Ce(q._payload), ue);
        }
        if (bt(q)) return pe(U, z, q, ue);
        if (Q(q)) return ve(U, z, q, ue);
        Ms(U, q);
      }
      return (typeof q == "string" && q !== "") || typeof q == "number"
        ? ((q = "" + q),
          z !== null && z.tag === 6
            ? (l(U, z.sibling), (z = d(z, q)), (z.return = U), (U = z))
            : (l(U, z), (z = nd(q, U.mode, ue)), (z.return = U), (U = z)),
          b(U))
        : l(U, z);
    }
    return ut;
  }
  var xo = ev(!0),
    tv = ev(!1),
    As = qr(null),
    js = null,
    Eo = null,
    df = null;
  function hf() {
    df = Eo = js = null;
  }
  function pf(r) {
    var i = As.current;
    Qe(As), (r._currentValue = i);
  }
  function mf(r, i, l) {
    for (; r !== null; ) {
      var u = r.alternate;
      if (
        ((r.childLanes & i) !== i
          ? ((r.childLanes |= i), u !== null && (u.childLanes |= i))
          : u !== null && (u.childLanes & i) !== i && (u.childLanes |= i),
        r === l)
      )
        break;
      r = r.return;
    }
  }
  function Oo(r, i) {
    (js = r),
      (df = Eo = null),
      (r = r.dependencies),
      r !== null &&
        r.firstContext !== null &&
        ((r.lanes & i) !== 0 && (Xt = !0), (r.firstContext = null));
  }
  function wn(r) {
    var i = r._currentValue;
    if (df !== r)
      if (((r = { context: r, memoizedValue: i, next: null }), Eo === null)) {
        if (js === null) throw Error(t(308));
        (Eo = r), (js.dependencies = { lanes: 0, firstContext: r });
      } else Eo = Eo.next = r;
    return i;
  }
  var $i = null;
  function vf(r) {
    $i === null ? ($i = [r]) : $i.push(r);
  }
  function nv(r, i, l, u) {
    var d = i.interleaved;
    return (
      d === null ? ((l.next = l), vf(i)) : ((l.next = d.next), (d.next = l)),
      (i.interleaved = l),
      Cr(r, u)
    );
  }
  function Cr(r, i) {
    r.lanes |= i;
    var l = r.alternate;
    for (l !== null && (l.lanes |= i), l = r, r = r.return; r !== null; )
      (r.childLanes |= i),
        (l = r.alternate),
        l !== null && (l.childLanes |= i),
        (l = r),
        (r = r.return);
    return l.tag === 3 ? l.stateNode : null;
  }
  var Qr = !1;
  function gf(r) {
    r.updateQueue = {
      baseState: r.memoizedState,
      firstBaseUpdate: null,
      lastBaseUpdate: null,
      shared: { pending: null, interleaved: null, lanes: 0 },
      effects: null,
    };
  }
  function rv(r, i) {
    (r = r.updateQueue),
      i.updateQueue === r &&
        (i.updateQueue = {
          baseState: r.baseState,
          firstBaseUpdate: r.firstBaseUpdate,
          lastBaseUpdate: r.lastBaseUpdate,
          shared: r.shared,
          effects: r.effects,
        });
  }
  function _r(r, i) {
    return {
      eventTime: r,
      lane: i,
      tag: 0,
      payload: null,
      callback: null,
      next: null,
    };
  }
  function Zr(r, i, l) {
    var u = r.updateQueue;
    if (u === null) return null;
    if (((u = u.shared), (Ie & 2) !== 0)) {
      var d = u.pending;
      return (
        d === null ? (i.next = i) : ((i.next = d.next), (d.next = i)),
        (u.pending = i),
        Cr(r, l)
      );
    }
    return (
      (d = u.interleaved),
      d === null ? ((i.next = i), vf(u)) : ((i.next = d.next), (d.next = i)),
      (u.interleaved = i),
      Cr(r, l)
    );
  }
  function Ls(r, i, l) {
    if (
      ((i = i.updateQueue), i !== null && ((i = i.shared), (l & 4194240) !== 0))
    ) {
      var u = i.lanes;
      (u &= r.pendingLanes), (l |= u), (i.lanes = l), Tc(r, l);
    }
  }
  function iv(r, i) {
    var l = r.updateQueue,
      u = r.alternate;
    if (u !== null && ((u = u.updateQueue), l === u)) {
      var d = null,
        v = null;
      if (((l = l.firstBaseUpdate), l !== null)) {
        do {
          var b = {
            eventTime: l.eventTime,
            lane: l.lane,
            tag: l.tag,
            payload: l.payload,
            callback: l.callback,
            next: null,
          };
          v === null ? (d = v = b) : (v = v.next = b), (l = l.next);
        } while (l !== null);
        v === null ? (d = v = i) : (v = v.next = i);
      } else d = v = i;
      (l = {
        baseState: u.baseState,
        firstBaseUpdate: d,
        lastBaseUpdate: v,
        shared: u.shared,
        effects: u.effects,
      }),
        (r.updateQueue = l);
      return;
    }
    (r = l.lastBaseUpdate),
      r === null ? (l.firstBaseUpdate = i) : (r.next = i),
      (l.lastBaseUpdate = i);
  }
  function zs(r, i, l, u) {
    var d = r.updateQueue;
    Qr = !1;
    var v = d.firstBaseUpdate,
      b = d.lastBaseUpdate,
      F = d.shared.pending;
    if (F !== null) {
      d.shared.pending = null;
      var A = F,
        K = A.next;
      (A.next = null), b === null ? (v = K) : (b.next = K), (b = A);
      var oe = r.alternate;
      oe !== null &&
        ((oe = oe.updateQueue),
        (F = oe.lastBaseUpdate),
        F !== b &&
          (F === null ? (oe.firstBaseUpdate = K) : (F.next = K),
          (oe.lastBaseUpdate = A)));
    }
    if (v !== null) {
      var ae = d.baseState;
      (b = 0), (oe = K = A = null), (F = v);
      do {
        var re = F.lane,
          de = F.eventTime;
        if ((u & re) === re) {
          oe !== null &&
            (oe = oe.next =
              {
                eventTime: de,
                lane: 0,
                tag: F.tag,
                payload: F.payload,
                callback: F.callback,
                next: null,
              });
          e: {
            var pe = r,
              ve = F;
            switch (((re = i), (de = l), ve.tag)) {
              case 1:
                if (((pe = ve.payload), typeof pe == "function")) {
                  ae = pe.call(de, ae, re);
                  break e;
                }
                ae = pe;
                break e;
              case 3:
                pe.flags = (pe.flags & -65537) | 128;
              case 0:
                if (
                  ((pe = ve.payload),
                  (re = typeof pe == "function" ? pe.call(de, ae, re) : pe),
                  re == null)
                )
                  break e;
                ae = G({}, ae, re);
                break e;
              case 2:
                Qr = !0;
            }
          }
          F.callback !== null &&
            F.lane !== 0 &&
            ((r.flags |= 64),
            (re = d.effects),
            re === null ? (d.effects = [F]) : re.push(F));
        } else
          (de = {
            eventTime: de,
            lane: re,
            tag: F.tag,
            payload: F.payload,
            callback: F.callback,
            next: null,
          }),
            oe === null ? ((K = oe = de), (A = ae)) : (oe = oe.next = de),
            (b |= re);
        if (((F = F.next), F === null)) {
          if (((F = d.shared.pending), F === null)) break;
          (re = F),
            (F = re.next),
            (re.next = null),
            (d.lastBaseUpdate = re),
            (d.shared.pending = null);
        }
      } while (!0);
      if (
        (oe === null && (A = ae),
        (d.baseState = A),
        (d.firstBaseUpdate = K),
        (d.lastBaseUpdate = oe),
        (i = d.shared.interleaved),
        i !== null)
      ) {
        d = i;
        do (b |= d.lane), (d = d.next);
        while (d !== i);
      } else v === null && (d.shared.lanes = 0);
      (Fi |= b), (r.lanes = b), (r.memoizedState = ae);
    }
  }
  function ov(r, i, l) {
    if (((r = i.effects), (i.effects = null), r !== null))
      for (i = 0; i < r.length; i++) {
        var u = r[i],
          d = u.callback;
        if (d !== null) {
          if (((u.callback = null), (u = l), typeof d != "function"))
            throw Error(t(191, d));
          d.call(u);
        }
      }
  }
  var Ha = {},
    Xn = qr(Ha),
    Ba = qr(Ha),
    Va = qr(Ha);
  function Ti(r) {
    if (r === Ha) throw Error(t(174));
    return r;
  }
  function yf(r, i) {
    switch ((qe(Va, i), qe(Ba, r), qe(Xn, Ha), (r = i.nodeType), r)) {
      case 9:
      case 11:
        i = (i = i.documentElement) ? i.namespaceURI : hr(null, "");
        break;
      default:
        (r = r === 8 ? i.parentNode : i),
          (i = r.namespaceURI || null),
          (r = r.tagName),
          (i = hr(i, r));
    }
    Qe(Xn), qe(Xn, i);
  }
  function Po() {
    Qe(Xn), Qe(Ba), Qe(Va);
  }
  function av(r) {
    Ti(Va.current);
    var i = Ti(Xn.current),
      l = hr(i, r.type);
    i !== l && (qe(Ba, r), qe(Xn, l));
  }
  function Sf(r) {
    Ba.current === r && (Qe(Xn), Qe(Ba));
  }
  var tt = qr(0);
  function Ds(r) {
    for (var i = r; i !== null; ) {
      if (i.tag === 13) {
        var l = i.memoizedState;
        if (
          l !== null &&
          ((l = l.dehydrated), l === null || l.data === "$?" || l.data === "$!")
        )
          return i;
      } else if (i.tag === 19 && i.memoizedProps.revealOrder !== void 0) {
        if ((i.flags & 128) !== 0) return i;
      } else if (i.child !== null) {
        (i.child.return = i), (i = i.child);
        continue;
      }
      if (i === r) break;
      for (; i.sibling === null; ) {
        if (i.return === null || i.return === r) return null;
        i = i.return;
      }
      (i.sibling.return = i.return), (i = i.sibling);
    }
    return null;
  }
  var wf = [];
  function bf() {
    for (var r = 0; r < wf.length; r++)
      wf[r]._workInProgressVersionPrimary = null;
    wf.length = 0;
  }
  var Hs = P.ReactCurrentDispatcher,
    Cf = P.ReactCurrentBatchConfig,
    Ri = 0,
    nt = null,
    yt = null,
    Ct = null,
    Bs = !1,
    Ua = !1,
    Wa = 0,
    XC = 0;
  function Mt() {
    throw Error(t(321));
  }
  function _f(r, i) {
    if (i === null) return !1;
    for (var l = 0; l < i.length && l < r.length; l++)
      if (!Fn(r[l], i[l])) return !1;
    return !0;
  }
  function xf(r, i, l, u, d, v) {
    if (
      ((Ri = v),
      (nt = i),
      (i.memoizedState = null),
      (i.updateQueue = null),
      (i.lanes = 0),
      (Hs.current = r === null || r.memoizedState === null ? t_ : n_),
      (r = l(u, d)),
      Ua)
    ) {
      v = 0;
      do {
        if (((Ua = !1), (Wa = 0), 25 <= v)) throw Error(t(301));
        (v += 1),
          (Ct = yt = null),
          (i.updateQueue = null),
          (Hs.current = r_),
          (r = l(u, d));
      } while (Ua);
    }
    if (
      ((Hs.current = Ws),
      (i = yt !== null && yt.next !== null),
      (Ri = 0),
      (Ct = yt = nt = null),
      (Bs = !1),
      i)
    )
      throw Error(t(300));
    return r;
  }
  function Ef() {
    var r = Wa !== 0;
    return (Wa = 0), r;
  }
  function Yn() {
    var r = {
      memoizedState: null,
      baseState: null,
      baseQueue: null,
      queue: null,
      next: null,
    };
    return Ct === null ? (nt.memoizedState = Ct = r) : (Ct = Ct.next = r), Ct;
  }
  function bn() {
    if (yt === null) {
      var r = nt.alternate;
      r = r !== null ? r.memoizedState : null;
    } else r = yt.next;
    var i = Ct === null ? nt.memoizedState : Ct.next;
    if (i !== null) (Ct = i), (yt = r);
    else {
      if (r === null) throw Error(t(310));
      (yt = r),
        (r = {
          memoizedState: yt.memoizedState,
          baseState: yt.baseState,
          baseQueue: yt.baseQueue,
          queue: yt.queue,
          next: null,
        }),
        Ct === null ? (nt.memoizedState = Ct = r) : (Ct = Ct.next = r);
    }
    return Ct;
  }
  function qa(r, i) {
    return typeof i == "function" ? i(r) : i;
  }
  function Of(r) {
    var i = bn(),
      l = i.queue;
    if (l === null) throw Error(t(311));
    l.lastRenderedReducer = r;
    var u = yt,
      d = u.baseQueue,
      v = l.pending;
    if (v !== null) {
      if (d !== null) {
        var b = d.next;
        (d.next = v.next), (v.next = b);
      }
      (u.baseQueue = d = v), (l.pending = null);
    }
    if (d !== null) {
      (v = d.next), (u = u.baseState);
      var F = (b = null),
        A = null,
        K = v;
      do {
        var oe = K.lane;
        if ((Ri & oe) === oe)
          A !== null &&
            (A = A.next =
              {
                lane: 0,
                action: K.action,
                hasEagerState: K.hasEagerState,
                eagerState: K.eagerState,
                next: null,
              }),
            (u = K.hasEagerState ? K.eagerState : r(u, K.action));
        else {
          var ae = {
            lane: oe,
            action: K.action,
            hasEagerState: K.hasEagerState,
            eagerState: K.eagerState,
            next: null,
          };
          A === null ? ((F = A = ae), (b = u)) : (A = A.next = ae),
            (nt.lanes |= oe),
            (Fi |= oe);
        }
        K = K.next;
      } while (K !== null && K !== v);
      A === null ? (b = u) : (A.next = F),
        Fn(u, i.memoizedState) || (Xt = !0),
        (i.memoizedState = u),
        (i.baseState = b),
        (i.baseQueue = A),
        (l.lastRenderedState = u);
    }
    if (((r = l.interleaved), r !== null)) {
      d = r;
      do (v = d.lane), (nt.lanes |= v), (Fi |= v), (d = d.next);
      while (d !== r);
    } else d === null && (l.lanes = 0);
    return [i.memoizedState, l.dispatch];
  }
  function Pf(r) {
    var i = bn(),
      l = i.queue;
    if (l === null) throw Error(t(311));
    l.lastRenderedReducer = r;
    var u = l.dispatch,
      d = l.pending,
      v = i.memoizedState;
    if (d !== null) {
      l.pending = null;
      var b = (d = d.next);
      do (v = r(v, b.action)), (b = b.next);
      while (b !== d);
      Fn(v, i.memoizedState) || (Xt = !0),
        (i.memoizedState = v),
        i.baseQueue === null && (i.baseState = v),
        (l.lastRenderedState = v);
    }
    return [v, u];
  }
  function lv() {}
  function sv(r, i) {
    var l = nt,
      u = bn(),
      d = i(),
      v = !Fn(u.memoizedState, d);
    if (
      (v && ((u.memoizedState = d), (Xt = !0)),
      (u = u.queue),
      kf(fv.bind(null, l, u, r), [r]),
      u.getSnapshot !== i || v || (Ct !== null && Ct.memoizedState.tag & 1))
    ) {
      if (
        ((l.flags |= 2048),
        Ga(9, cv.bind(null, l, u, d, i), void 0, null),
        _t === null)
      )
        throw Error(t(349));
      (Ri & 30) !== 0 || uv(l, i, d);
    }
    return d;
  }
  function uv(r, i, l) {
    (r.flags |= 16384),
      (r = { getSnapshot: i, value: l }),
      (i = nt.updateQueue),
      i === null
        ? ((i = { lastEffect: null, stores: null }),
          (nt.updateQueue = i),
          (i.stores = [r]))
        : ((l = i.stores), l === null ? (i.stores = [r]) : l.push(r));
  }
  function cv(r, i, l, u) {
    (i.value = l), (i.getSnapshot = u), dv(i) && hv(r);
  }
  function fv(r, i, l) {
    return l(function () {
      dv(i) && hv(r);
    });
  }
  function dv(r) {
    var i = r.getSnapshot;
    r = r.value;
    try {
      var l = i();
      return !Fn(r, l);
    } catch {
      return !0;
    }
  }
  function hv(r) {
    var i = Cr(r, 1);
    i !== null && jn(i, r, 1, -1);
  }
  function pv(r) {
    var i = Yn();
    return (
      typeof r == "function" && (r = r()),
      (i.memoizedState = i.baseState = r),
      (r = {
        pending: null,
        interleaved: null,
        lanes: 0,
        dispatch: null,
        lastRenderedReducer: qa,
        lastRenderedState: r,
      }),
      (i.queue = r),
      (r = r.dispatch = e_.bind(null, nt, r)),
      [i.memoizedState, r]
    );
  }
  function Ga(r, i, l, u) {
    return (
      (r = { tag: r, create: i, destroy: l, deps: u, next: null }),
      (i = nt.updateQueue),
      i === null
        ? ((i = { lastEffect: null, stores: null }),
          (nt.updateQueue = i),
          (i.lastEffect = r.next = r))
        : ((l = i.lastEffect),
          l === null
            ? (i.lastEffect = r.next = r)
            : ((u = l.next), (l.next = r), (r.next = u), (i.lastEffect = r))),
      r
    );
  }
  function mv() {
    return bn().memoizedState;
  }
  function Vs(r, i, l, u) {
    var d = Yn();
    (nt.flags |= r),
      (d.memoizedState = Ga(1 | i, l, void 0, u === void 0 ? null : u));
  }
  function Us(r, i, l, u) {
    var d = bn();
    u = u === void 0 ? null : u;
    var v = void 0;
    if (yt !== null) {
      var b = yt.memoizedState;
      if (((v = b.destroy), u !== null && _f(u, b.deps))) {
        d.memoizedState = Ga(i, l, v, u);
        return;
      }
    }
    (nt.flags |= r), (d.memoizedState = Ga(1 | i, l, v, u));
  }
  function vv(r, i) {
    return Vs(8390656, 8, r, i);
  }
  function kf(r, i) {
    return Us(2048, 8, r, i);
  }
  function gv(r, i) {
    return Us(4, 2, r, i);
  }
  function yv(r, i) {
    return Us(4, 4, r, i);
  }
  function Sv(r, i) {
    if (typeof i == "function")
      return (
        (r = r()),
        i(r),
        function () {
          i(null);
        }
      );
    if (i != null)
      return (
        (r = r()),
        (i.current = r),
        function () {
          i.current = null;
        }
      );
  }
  function wv(r, i, l) {
    return (
      (l = l != null ? l.concat([r]) : null), Us(4, 4, Sv.bind(null, i, r), l)
    );
  }
  function $f() {}
  function bv(r, i) {
    var l = bn();
    i = i === void 0 ? null : i;
    var u = l.memoizedState;
    return u !== null && i !== null && _f(i, u[1])
      ? u[0]
      : ((l.memoizedState = [r, i]), r);
  }
  function Cv(r, i) {
    var l = bn();
    i = i === void 0 ? null : i;
    var u = l.memoizedState;
    return u !== null && i !== null && _f(i, u[1])
      ? u[0]
      : ((r = r()), (l.memoizedState = [r, i]), r);
  }
  function _v(r, i, l) {
    return (Ri & 21) === 0
      ? (r.baseState && ((r.baseState = !1), (Xt = !0)), (r.memoizedState = l))
      : (Fn(l, i) ||
          ((l = Jp()), (nt.lanes |= l), (Fi |= l), (r.baseState = !0)),
        i);
  }
  function YC(r, i) {
    var l = He;
    (He = l !== 0 && 4 > l ? l : 4), r(!0);
    var u = Cf.transition;
    Cf.transition = {};
    try {
      r(!1), i();
    } finally {
      (He = l), (Cf.transition = u);
    }
  }
  function xv() {
    return bn().memoizedState;
  }
  function JC(r, i, l) {
    var u = ei(r);
    if (
      ((l = {
        lane: u,
        action: l,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      }),
      Ev(r))
    )
      Ov(i, l);
    else if (((l = nv(r, i, l, u)), l !== null)) {
      var d = Bt();
      jn(l, r, u, d), Pv(l, i, u);
    }
  }
  function e_(r, i, l) {
    var u = ei(r),
      d = {
        lane: u,
        action: l,
        hasEagerState: !1,
        eagerState: null,
        next: null,
      };
    if (Ev(r)) Ov(i, d);
    else {
      var v = r.alternate;
      if (
        r.lanes === 0 &&
        (v === null || v.lanes === 0) &&
        ((v = i.lastRenderedReducer), v !== null)
      )
        try {
          var b = i.lastRenderedState,
            F = v(b, l);
          if (((d.hasEagerState = !0), (d.eagerState = F), Fn(F, b))) {
            var A = i.interleaved;
            A === null
              ? ((d.next = d), vf(i))
              : ((d.next = A.next), (A.next = d)),
              (i.interleaved = d);
            return;
          }
        } catch {
        } finally {
        }
      (l = nv(r, i, d, u)),
        l !== null && ((d = Bt()), jn(l, r, u, d), Pv(l, i, u));
    }
  }
  function Ev(r) {
    var i = r.alternate;
    return r === nt || (i !== null && i === nt);
  }
  function Ov(r, i) {
    Ua = Bs = !0;
    var l = r.pending;
    l === null ? (i.next = i) : ((i.next = l.next), (l.next = i)),
      (r.pending = i);
  }
  function Pv(r, i, l) {
    if ((l & 4194240) !== 0) {
      var u = i.lanes;
      (u &= r.pendingLanes), (l |= u), (i.lanes = l), Tc(r, l);
    }
  }
  var Ws = {
      readContext: wn,
      useCallback: Mt,
      useContext: Mt,
      useEffect: Mt,
      useImperativeHandle: Mt,
      useInsertionEffect: Mt,
      useLayoutEffect: Mt,
      useMemo: Mt,
      useReducer: Mt,
      useRef: Mt,
      useState: Mt,
      useDebugValue: Mt,
      useDeferredValue: Mt,
      useTransition: Mt,
      useMutableSource: Mt,
      useSyncExternalStore: Mt,
      useId: Mt,
      unstable_isNewReconciler: !1,
    },
    t_ = {
      readContext: wn,
      useCallback: function (r, i) {
        return (Yn().memoizedState = [r, i === void 0 ? null : i]), r;
      },
      useContext: wn,
      useEffect: vv,
      useImperativeHandle: function (r, i, l) {
        return (
          (l = l != null ? l.concat([r]) : null),
          Vs(4194308, 4, Sv.bind(null, i, r), l)
        );
      },
      useLayoutEffect: function (r, i) {
        return Vs(4194308, 4, r, i);
      },
      useInsertionEffect: function (r, i) {
        return Vs(4, 2, r, i);
      },
      useMemo: function (r, i) {
        var l = Yn();
        return (
          (i = i === void 0 ? null : i),
          (r = r()),
          (l.memoizedState = [r, i]),
          r
        );
      },
      useReducer: function (r, i, l) {
        var u = Yn();
        return (
          (i = l !== void 0 ? l(i) : i),
          (u.memoizedState = u.baseState = i),
          (r = {
            pending: null,
            interleaved: null,
            lanes: 0,
            dispatch: null,
            lastRenderedReducer: r,
            lastRenderedState: i,
          }),
          (u.queue = r),
          (r = r.dispatch = JC.bind(null, nt, r)),
          [u.memoizedState, r]
        );
      },
      useRef: function (r) {
        var i = Yn();
        return (r = { current: r }), (i.memoizedState = r);
      },
      useState: pv,
      useDebugValue: $f,
      useDeferredValue: function (r) {
        return (Yn().memoizedState = r);
      },
      useTransition: function () {
        var r = pv(!1),
          i = r[0];
        return (r = YC.bind(null, r[1])), (Yn().memoizedState = r), [i, r];
      },
      useMutableSource: function () {},
      useSyncExternalStore: function (r, i, l) {
        var u = nt,
          d = Yn();
        if (Ye) {
          if (l === void 0) throw Error(t(407));
          l = l();
        } else {
          if (((l = i()), _t === null)) throw Error(t(349));
          (Ri & 30) !== 0 || uv(u, i, l);
        }
        d.memoizedState = l;
        var v = { value: l, getSnapshot: i };
        return (
          (d.queue = v),
          vv(fv.bind(null, u, v, r), [r]),
          (u.flags |= 2048),
          Ga(9, cv.bind(null, u, v, l, i), void 0, null),
          l
        );
      },
      useId: function () {
        var r = Yn(),
          i = _t.identifierPrefix;
        if (Ye) {
          var l = br,
            u = wr;
          (l = (u & ~(1 << (32 - Rn(u) - 1))).toString(32) + l),
            (i = ":" + i + "R" + l),
            (l = Wa++),
            0 < l && (i += "H" + l.toString(32)),
            (i += ":");
        } else (l = XC++), (i = ":" + i + "r" + l.toString(32) + ":");
        return (r.memoizedState = i);
      },
      unstable_isNewReconciler: !1,
    },
    n_ = {
      readContext: wn,
      useCallback: bv,
      useContext: wn,
      useEffect: kf,
      useImperativeHandle: wv,
      useInsertionEffect: gv,
      useLayoutEffect: yv,
      useMemo: Cv,
      useReducer: Of,
      useRef: mv,
      useState: function () {
        return Of(qa);
      },
      useDebugValue: $f,
      useDeferredValue: function (r) {
        var i = bn();
        return _v(i, yt.memoizedState, r);
      },
      useTransition: function () {
        var r = Of(qa)[0],
          i = bn().memoizedState;
        return [r, i];
      },
      useMutableSource: lv,
      useSyncExternalStore: sv,
      useId: xv,
      unstable_isNewReconciler: !1,
    },
    r_ = {
      readContext: wn,
      useCallback: bv,
      useContext: wn,
      useEffect: kf,
      useImperativeHandle: wv,
      useInsertionEffect: gv,
      useLayoutEffect: yv,
      useMemo: Cv,
      useReducer: Pf,
      useRef: mv,
      useState: function () {
        return Pf(qa);
      },
      useDebugValue: $f,
      useDeferredValue: function (r) {
        var i = bn();
        return yt === null ? (i.memoizedState = r) : _v(i, yt.memoizedState, r);
      },
      useTransition: function () {
        var r = Pf(qa)[0],
          i = bn().memoizedState;
        return [r, i];
      },
      useMutableSource: lv,
      useSyncExternalStore: sv,
      useId: xv,
      unstable_isNewReconciler: !1,
    };
  function Nn(r, i) {
    if (r && r.defaultProps) {
      (i = G({}, i)), (r = r.defaultProps);
      for (var l in r) i[l] === void 0 && (i[l] = r[l]);
      return i;
    }
    return i;
  }
  function Tf(r, i, l, u) {
    (i = r.memoizedState),
      (l = l(u, i)),
      (l = l == null ? i : G({}, i, l)),
      (r.memoizedState = l),
      r.lanes === 0 && (r.updateQueue.baseState = l);
  }
  var qs = {
    isMounted: function (r) {
      return (r = r._reactInternals) ? gr(r) === r : !1;
    },
    enqueueSetState: function (r, i, l) {
      r = r._reactInternals;
      var u = Bt(),
        d = ei(r),
        v = _r(u, d);
      (v.payload = i),
        l != null && (v.callback = l),
        (i = Zr(r, v, d)),
        i !== null && (jn(i, r, d, u), Ls(i, r, d));
    },
    enqueueReplaceState: function (r, i, l) {
      r = r._reactInternals;
      var u = Bt(),
        d = ei(r),
        v = _r(u, d);
      (v.tag = 1),
        (v.payload = i),
        l != null && (v.callback = l),
        (i = Zr(r, v, d)),
        i !== null && (jn(i, r, d, u), Ls(i, r, d));
    },
    enqueueForceUpdate: function (r, i) {
      r = r._reactInternals;
      var l = Bt(),
        u = ei(r),
        d = _r(l, u);
      (d.tag = 2),
        i != null && (d.callback = i),
        (i = Zr(r, d, u)),
        i !== null && (jn(i, r, u, l), Ls(i, r, u));
    },
  };
  function kv(r, i, l, u, d, v, b) {
    return (
      (r = r.stateNode),
      typeof r.shouldComponentUpdate == "function"
        ? r.shouldComponentUpdate(u, v, b)
        : i.prototype && i.prototype.isPureReactComponent
        ? !Ia(l, u) || !Ia(d, v)
        : !0
    );
  }
  function $v(r, i, l) {
    var u = !1,
      d = Gr,
      v = i.contextType;
    return (
      typeof v == "object" && v !== null
        ? (v = wn(v))
        : ((d = Zt(i) ? Oi : Nt.current),
          (u = i.contextTypes),
          (v = (u = u != null) ? wo(r, d) : Gr)),
      (i = new i(l, v)),
      (r.memoizedState =
        i.state !== null && i.state !== void 0 ? i.state : null),
      (i.updater = qs),
      (r.stateNode = i),
      (i._reactInternals = r),
      u &&
        ((r = r.stateNode),
        (r.__reactInternalMemoizedUnmaskedChildContext = d),
        (r.__reactInternalMemoizedMaskedChildContext = v)),
      i
    );
  }
  function Tv(r, i, l, u) {
    (r = i.state),
      typeof i.componentWillReceiveProps == "function" &&
        i.componentWillReceiveProps(l, u),
      typeof i.UNSAFE_componentWillReceiveProps == "function" &&
        i.UNSAFE_componentWillReceiveProps(l, u),
      i.state !== r && qs.enqueueReplaceState(i, i.state, null);
  }
  function Rf(r, i, l, u) {
    var d = r.stateNode;
    (d.props = l), (d.state = r.memoizedState), (d.refs = {}), gf(r);
    var v = i.contextType;
    typeof v == "object" && v !== null
      ? (d.context = wn(v))
      : ((v = Zt(i) ? Oi : Nt.current), (d.context = wo(r, v))),
      (d.state = r.memoizedState),
      (v = i.getDerivedStateFromProps),
      typeof v == "function" && (Tf(r, i, v, l), (d.state = r.memoizedState)),
      typeof i.getDerivedStateFromProps == "function" ||
        typeof d.getSnapshotBeforeUpdate == "function" ||
        (typeof d.UNSAFE_componentWillMount != "function" &&
          typeof d.componentWillMount != "function") ||
        ((i = d.state),
        typeof d.componentWillMount == "function" && d.componentWillMount(),
        typeof d.UNSAFE_componentWillMount == "function" &&
          d.UNSAFE_componentWillMount(),
        i !== d.state && qs.enqueueReplaceState(d, d.state, null),
        zs(r, l, d, u),
        (d.state = r.memoizedState)),
      typeof d.componentDidMount == "function" && (r.flags |= 4194308);
  }
  function ko(r, i) {
    try {
      var l = "",
        u = i;
      do (l += ie(u)), (u = u.return);
      while (u);
      var d = l;
    } catch (v) {
      d =
        `
Error generating stack: ` +
        v.message +
        `
` +
        v.stack;
    }
    return { value: r, source: i, stack: d, digest: null };
  }
  function Ff(r, i, l) {
    return { value: r, source: null, stack: l ?? null, digest: i ?? null };
  }
  function If(r, i) {
    try {
      console.error(i.value);
    } catch (l) {
      setTimeout(function () {
        throw l;
      });
    }
  }
  var i_ = typeof WeakMap == "function" ? WeakMap : Map;
  function Rv(r, i, l) {
    (l = _r(-1, l)), (l.tag = 3), (l.payload = { element: null });
    var u = i.value;
    return (
      (l.callback = function () {
        Js || ((Js = !0), (Kf = u)), If(r, i);
      }),
      l
    );
  }
  function Fv(r, i, l) {
    (l = _r(-1, l)), (l.tag = 3);
    var u = r.type.getDerivedStateFromError;
    if (typeof u == "function") {
      var d = i.value;
      (l.payload = function () {
        return u(d);
      }),
        (l.callback = function () {
          If(r, i);
        });
    }
    var v = r.stateNode;
    return (
      v !== null &&
        typeof v.componentDidCatch == "function" &&
        (l.callback = function () {
          If(r, i),
            typeof u != "function" &&
              (Yr === null ? (Yr = new Set([this])) : Yr.add(this));
          var b = i.stack;
          this.componentDidCatch(i.value, {
            componentStack: b !== null ? b : "",
          });
        }),
      l
    );
  }
  function Iv(r, i, l) {
    var u = r.pingCache;
    if (u === null) {
      u = r.pingCache = new i_();
      var d = new Set();
      u.set(i, d);
    } else (d = u.get(i)), d === void 0 && ((d = new Set()), u.set(i, d));
    d.has(l) || (d.add(l), (r = y_.bind(null, r, i, l)), i.then(r, r));
  }
  function Nv(r) {
    do {
      var i;
      if (
        ((i = r.tag === 13) &&
          ((i = r.memoizedState),
          (i = i !== null ? i.dehydrated !== null : !0)),
        i)
      )
        return r;
      r = r.return;
    } while (r !== null);
    return null;
  }
  function Mv(r, i, l, u, d) {
    return (r.mode & 1) === 0
      ? (r === i
          ? (r.flags |= 65536)
          : ((r.flags |= 128),
            (l.flags |= 131072),
            (l.flags &= -52805),
            l.tag === 1 &&
              (l.alternate === null
                ? (l.tag = 17)
                : ((i = _r(-1, 1)), (i.tag = 2), Zr(l, i, 1))),
            (l.lanes |= 1)),
        r)
      : ((r.flags |= 65536), (r.lanes = d), r);
  }
  var o_ = P.ReactCurrentOwner,
    Xt = !1;
  function Ht(r, i, l, u) {
    i.child = r === null ? tv(i, null, l, u) : xo(i, r.child, l, u);
  }
  function Av(r, i, l, u, d) {
    l = l.render;
    var v = i.ref;
    return (
      Oo(i, d),
      (u = xf(r, i, l, u, v, d)),
      (l = Ef()),
      r !== null && !Xt
        ? ((i.updateQueue = r.updateQueue),
          (i.flags &= -2053),
          (r.lanes &= ~d),
          xr(r, i, d))
        : (Ye && l && lf(i), (i.flags |= 1), Ht(r, i, u, d), i.child)
    );
  }
  function jv(r, i, l, u, d) {
    if (r === null) {
      var v = l.type;
      return typeof v == "function" &&
        !td(v) &&
        v.defaultProps === void 0 &&
        l.compare === null &&
        l.defaultProps === void 0
        ? ((i.tag = 15), (i.type = v), Lv(r, i, v, u, d))
        : ((r = ou(l.type, null, u, i, i.mode, d)),
          (r.ref = i.ref),
          (r.return = i),
          (i.child = r));
    }
    if (((v = r.child), (r.lanes & d) === 0)) {
      var b = v.memoizedProps;
      if (
        ((l = l.compare), (l = l !== null ? l : Ia), l(b, u) && r.ref === i.ref)
      )
        return xr(r, i, d);
    }
    return (
      (i.flags |= 1),
      (r = ni(v, u)),
      (r.ref = i.ref),
      (r.return = i),
      (i.child = r)
    );
  }
  function Lv(r, i, l, u, d) {
    if (r !== null) {
      var v = r.memoizedProps;
      if (Ia(v, u) && r.ref === i.ref)
        if (((Xt = !1), (i.pendingProps = u = v), (r.lanes & d) !== 0))
          (r.flags & 131072) !== 0 && (Xt = !0);
        else return (i.lanes = r.lanes), xr(r, i, d);
    }
    return Nf(r, i, l, u, d);
  }
  function zv(r, i, l) {
    var u = i.pendingProps,
      d = u.children,
      v = r !== null ? r.memoizedState : null;
    if (u.mode === "hidden")
      if ((i.mode & 1) === 0)
        (i.memoizedState = {
          baseLanes: 0,
          cachePool: null,
          transitions: null,
        }),
          qe(To, ln),
          (ln |= l);
      else {
        if ((l & 1073741824) === 0)
          return (
            (r = v !== null ? v.baseLanes | l : l),
            (i.lanes = i.childLanes = 1073741824),
            (i.memoizedState = {
              baseLanes: r,
              cachePool: null,
              transitions: null,
            }),
            (i.updateQueue = null),
            qe(To, ln),
            (ln |= r),
            null
          );
        (i.memoizedState = {
          baseLanes: 0,
          cachePool: null,
          transitions: null,
        }),
          (u = v !== null ? v.baseLanes : l),
          qe(To, ln),
          (ln |= u);
      }
    else
      v !== null ? ((u = v.baseLanes | l), (i.memoizedState = null)) : (u = l),
        qe(To, ln),
        (ln |= u);
    return Ht(r, i, d, l), i.child;
  }
  function Dv(r, i) {
    var l = i.ref;
    ((r === null && l !== null) || (r !== null && r.ref !== l)) &&
      ((i.flags |= 512), (i.flags |= 2097152));
  }
  function Nf(r, i, l, u, d) {
    var v = Zt(l) ? Oi : Nt.current;
    return (
      (v = wo(i, v)),
      Oo(i, d),
      (l = xf(r, i, l, u, v, d)),
      (u = Ef()),
      r !== null && !Xt
        ? ((i.updateQueue = r.updateQueue),
          (i.flags &= -2053),
          (r.lanes &= ~d),
          xr(r, i, d))
        : (Ye && u && lf(i), (i.flags |= 1), Ht(r, i, l, d), i.child)
    );
  }
  function Hv(r, i, l, u, d) {
    if (Zt(l)) {
      var v = !0;
      Ts(i);
    } else v = !1;
    if ((Oo(i, d), i.stateNode === null))
      Ks(r, i), $v(i, l, u), Rf(i, l, u, d), (u = !0);
    else if (r === null) {
      var b = i.stateNode,
        F = i.memoizedProps;
      b.props = F;
      var A = b.context,
        K = l.contextType;
      typeof K == "object" && K !== null
        ? (K = wn(K))
        : ((K = Zt(l) ? Oi : Nt.current), (K = wo(i, K)));
      var oe = l.getDerivedStateFromProps,
        ae =
          typeof oe == "function" ||
          typeof b.getSnapshotBeforeUpdate == "function";
      ae ||
        (typeof b.UNSAFE_componentWillReceiveProps != "function" &&
          typeof b.componentWillReceiveProps != "function") ||
        ((F !== u || A !== K) && Tv(i, b, u, K)),
        (Qr = !1);
      var re = i.memoizedState;
      (b.state = re),
        zs(i, u, b, d),
        (A = i.memoizedState),
        F !== u || re !== A || Qt.current || Qr
          ? (typeof oe == "function" &&
              (Tf(i, l, oe, u), (A = i.memoizedState)),
            (F = Qr || kv(i, l, F, u, re, A, K))
              ? (ae ||
                  (typeof b.UNSAFE_componentWillMount != "function" &&
                    typeof b.componentWillMount != "function") ||
                  (typeof b.componentWillMount == "function" &&
                    b.componentWillMount(),
                  typeof b.UNSAFE_componentWillMount == "function" &&
                    b.UNSAFE_componentWillMount()),
                typeof b.componentDidMount == "function" &&
                  (i.flags |= 4194308))
              : (typeof b.componentDidMount == "function" &&
                  (i.flags |= 4194308),
                (i.memoizedProps = u),
                (i.memoizedState = A)),
            (b.props = u),
            (b.state = A),
            (b.context = K),
            (u = F))
          : (typeof b.componentDidMount == "function" && (i.flags |= 4194308),
            (u = !1));
    } else {
      (b = i.stateNode),
        rv(r, i),
        (F = i.memoizedProps),
        (K = i.type === i.elementType ? F : Nn(i.type, F)),
        (b.props = K),
        (ae = i.pendingProps),
        (re = b.context),
        (A = l.contextType),
        typeof A == "object" && A !== null
          ? (A = wn(A))
          : ((A = Zt(l) ? Oi : Nt.current), (A = wo(i, A)));
      var de = l.getDerivedStateFromProps;
      (oe =
        typeof de == "function" ||
        typeof b.getSnapshotBeforeUpdate == "function") ||
        (typeof b.UNSAFE_componentWillReceiveProps != "function" &&
          typeof b.componentWillReceiveProps != "function") ||
        ((F !== ae || re !== A) && Tv(i, b, u, A)),
        (Qr = !1),
        (re = i.memoizedState),
        (b.state = re),
        zs(i, u, b, d);
      var pe = i.memoizedState;
      F !== ae || re !== pe || Qt.current || Qr
        ? (typeof de == "function" && (Tf(i, l, de, u), (pe = i.memoizedState)),
          (K = Qr || kv(i, l, K, u, re, pe, A) || !1)
            ? (oe ||
                (typeof b.UNSAFE_componentWillUpdate != "function" &&
                  typeof b.componentWillUpdate != "function") ||
                (typeof b.componentWillUpdate == "function" &&
                  b.componentWillUpdate(u, pe, A),
                typeof b.UNSAFE_componentWillUpdate == "function" &&
                  b.UNSAFE_componentWillUpdate(u, pe, A)),
              typeof b.componentDidUpdate == "function" && (i.flags |= 4),
              typeof b.getSnapshotBeforeUpdate == "function" &&
                (i.flags |= 1024))
            : (typeof b.componentDidUpdate != "function" ||
                (F === r.memoizedProps && re === r.memoizedState) ||
                (i.flags |= 4),
              typeof b.getSnapshotBeforeUpdate != "function" ||
                (F === r.memoizedProps && re === r.memoizedState) ||
                (i.flags |= 1024),
              (i.memoizedProps = u),
              (i.memoizedState = pe)),
          (b.props = u),
          (b.state = pe),
          (b.context = A),
          (u = K))
        : (typeof b.componentDidUpdate != "function" ||
            (F === r.memoizedProps && re === r.memoizedState) ||
            (i.flags |= 4),
          typeof b.getSnapshotBeforeUpdate != "function" ||
            (F === r.memoizedProps && re === r.memoizedState) ||
            (i.flags |= 1024),
          (u = !1));
    }
    return Mf(r, i, l, u, v, d);
  }
  function Mf(r, i, l, u, d, v) {
    Dv(r, i);
    var b = (i.flags & 128) !== 0;
    if (!u && !b) return d && qm(i, l, !1), xr(r, i, v);
    (u = i.stateNode), (o_.current = i);
    var F =
      b && typeof l.getDerivedStateFromError != "function" ? null : u.render();
    return (
      (i.flags |= 1),
      r !== null && b
        ? ((i.child = xo(i, r.child, null, v)), (i.child = xo(i, null, F, v)))
        : Ht(r, i, F, v),
      (i.memoizedState = u.state),
      d && qm(i, l, !0),
      i.child
    );
  }
  function Bv(r) {
    var i = r.stateNode;
    i.pendingContext
      ? Um(r, i.pendingContext, i.pendingContext !== i.context)
      : i.context && Um(r, i.context, !1),
      yf(r, i.containerInfo);
  }
  function Vv(r, i, l, u, d) {
    return _o(), ff(d), (i.flags |= 256), Ht(r, i, l, u), i.child;
  }
  var Af = { dehydrated: null, treeContext: null, retryLane: 0 };
  function jf(r) {
    return { baseLanes: r, cachePool: null, transitions: null };
  }
  function Uv(r, i, l) {
    var u = i.pendingProps,
      d = tt.current,
      v = !1,
      b = (i.flags & 128) !== 0,
      F;
    if (
      ((F = b) ||
        (F = r !== null && r.memoizedState === null ? !1 : (d & 2) !== 0),
      F
        ? ((v = !0), (i.flags &= -129))
        : (r === null || r.memoizedState !== null) && (d |= 1),
      qe(tt, d & 1),
      r === null)
    )
      return (
        cf(i),
        (r = i.memoizedState),
        r !== null && ((r = r.dehydrated), r !== null)
          ? ((i.mode & 1) === 0
              ? (i.lanes = 1)
              : r.data === "$!"
              ? (i.lanes = 8)
              : (i.lanes = 1073741824),
            null)
          : ((b = u.children),
            (r = u.fallback),
            v
              ? ((u = i.mode),
                (v = i.child),
                (b = { mode: "hidden", children: b }),
                (u & 1) === 0 && v !== null
                  ? ((v.childLanes = 0), (v.pendingProps = b))
                  : (v = au(b, u, 0, null)),
                (r = Ai(r, u, l, null)),
                (v.return = i),
                (r.return = i),
                (v.sibling = r),
                (i.child = v),
                (i.child.memoizedState = jf(l)),
                (i.memoizedState = Af),
                r)
              : Lf(i, b))
      );
    if (((d = r.memoizedState), d !== null && ((F = d.dehydrated), F !== null)))
      return a_(r, i, b, u, F, d, l);
    if (v) {
      (v = u.fallback), (b = i.mode), (d = r.child), (F = d.sibling);
      var A = { mode: "hidden", children: u.children };
      return (
        (b & 1) === 0 && i.child !== d
          ? ((u = i.child),
            (u.childLanes = 0),
            (u.pendingProps = A),
            (i.deletions = null))
          : ((u = ni(d, A)), (u.subtreeFlags = d.subtreeFlags & 14680064)),
        F !== null ? (v = ni(F, v)) : ((v = Ai(v, b, l, null)), (v.flags |= 2)),
        (v.return = i),
        (u.return = i),
        (u.sibling = v),
        (i.child = u),
        (u = v),
        (v = i.child),
        (b = r.child.memoizedState),
        (b =
          b === null
            ? jf(l)
            : {
                baseLanes: b.baseLanes | l,
                cachePool: null,
                transitions: b.transitions,
              }),
        (v.memoizedState = b),
        (v.childLanes = r.childLanes & ~l),
        (i.memoizedState = Af),
        u
      );
    }
    return (
      (v = r.child),
      (r = v.sibling),
      (u = ni(v, { mode: "visible", children: u.children })),
      (i.mode & 1) === 0 && (u.lanes = l),
      (u.return = i),
      (u.sibling = null),
      r !== null &&
        ((l = i.deletions),
        l === null ? ((i.deletions = [r]), (i.flags |= 16)) : l.push(r)),
      (i.child = u),
      (i.memoizedState = null),
      u
    );
  }
  function Lf(r, i) {
    return (
      (i = au({ mode: "visible", children: i }, r.mode, 0, null)),
      (i.return = r),
      (r.child = i)
    );
  }
  function Gs(r, i, l, u) {
    return (
      u !== null && ff(u),
      xo(i, r.child, null, l),
      (r = Lf(i, i.pendingProps.children)),
      (r.flags |= 2),
      (i.memoizedState = null),
      r
    );
  }
  function a_(r, i, l, u, d, v, b) {
    if (l)
      return i.flags & 256
        ? ((i.flags &= -257), (u = Ff(Error(t(422)))), Gs(r, i, b, u))
        : i.memoizedState !== null
        ? ((i.child = r.child), (i.flags |= 128), null)
        : ((v = u.fallback),
          (d = i.mode),
          (u = au({ mode: "visible", children: u.children }, d, 0, null)),
          (v = Ai(v, d, b, null)),
          (v.flags |= 2),
          (u.return = i),
          (v.return = i),
          (u.sibling = v),
          (i.child = u),
          (i.mode & 1) !== 0 && xo(i, r.child, null, b),
          (i.child.memoizedState = jf(b)),
          (i.memoizedState = Af),
          v);
    if ((i.mode & 1) === 0) return Gs(r, i, b, null);
    if (d.data === "$!") {
      if (((u = d.nextSibling && d.nextSibling.dataset), u)) var F = u.dgst;
      return (
        (u = F), (v = Error(t(419))), (u = Ff(v, u, void 0)), Gs(r, i, b, u)
      );
    }
    if (((F = (b & r.childLanes) !== 0), Xt || F)) {
      if (((u = _t), u !== null)) {
        switch (b & -b) {
          case 4:
            d = 2;
            break;
          case 16:
            d = 8;
            break;
          case 64:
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
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            d = 32;
            break;
          case 536870912:
            d = 268435456;
            break;
          default:
            d = 0;
        }
        (d = (d & (u.suspendedLanes | b)) !== 0 ? 0 : d),
          d !== 0 &&
            d !== v.retryLane &&
            ((v.retryLane = d), Cr(r, d), jn(u, r, d, -1));
      }
      return ed(), (u = Ff(Error(t(421)))), Gs(r, i, b, u);
    }
    return d.data === "$?"
      ? ((i.flags |= 128),
        (i.child = r.child),
        (i = S_.bind(null, r)),
        (d._reactRetry = i),
        null)
      : ((r = v.treeContext),
        (an = Wr(d.nextSibling)),
        (on = i),
        (Ye = !0),
        (In = null),
        r !== null &&
          ((yn[Sn++] = wr),
          (yn[Sn++] = br),
          (yn[Sn++] = Pi),
          (wr = r.id),
          (br = r.overflow),
          (Pi = i)),
        (i = Lf(i, u.children)),
        (i.flags |= 4096),
        i);
  }
  function Wv(r, i, l) {
    r.lanes |= i;
    var u = r.alternate;
    u !== null && (u.lanes |= i), mf(r.return, i, l);
  }
  function zf(r, i, l, u, d) {
    var v = r.memoizedState;
    v === null
      ? (r.memoizedState = {
          isBackwards: i,
          rendering: null,
          renderingStartTime: 0,
          last: u,
          tail: l,
          tailMode: d,
        })
      : ((v.isBackwards = i),
        (v.rendering = null),
        (v.renderingStartTime = 0),
        (v.last = u),
        (v.tail = l),
        (v.tailMode = d));
  }
  function qv(r, i, l) {
    var u = i.pendingProps,
      d = u.revealOrder,
      v = u.tail;
    if ((Ht(r, i, u.children, l), (u = tt.current), (u & 2) !== 0))
      (u = (u & 1) | 2), (i.flags |= 128);
    else {
      if (r !== null && (r.flags & 128) !== 0)
        e: for (r = i.child; r !== null; ) {
          if (r.tag === 13) r.memoizedState !== null && Wv(r, l, i);
          else if (r.tag === 19) Wv(r, l, i);
          else if (r.child !== null) {
            (r.child.return = r), (r = r.child);
            continue;
          }
          if (r === i) break e;
          for (; r.sibling === null; ) {
            if (r.return === null || r.return === i) break e;
            r = r.return;
          }
          (r.sibling.return = r.return), (r = r.sibling);
        }
      u &= 1;
    }
    if ((qe(tt, u), (i.mode & 1) === 0)) i.memoizedState = null;
    else
      switch (d) {
        case "forwards":
          for (l = i.child, d = null; l !== null; )
            (r = l.alternate),
              r !== null && Ds(r) === null && (d = l),
              (l = l.sibling);
          (l = d),
            l === null
              ? ((d = i.child), (i.child = null))
              : ((d = l.sibling), (l.sibling = null)),
            zf(i, !1, d, l, v);
          break;
        case "backwards":
          for (l = null, d = i.child, i.child = null; d !== null; ) {
            if (((r = d.alternate), r !== null && Ds(r) === null)) {
              i.child = d;
              break;
            }
            (r = d.sibling), (d.sibling = l), (l = d), (d = r);
          }
          zf(i, !0, l, null, v);
          break;
        case "together":
          zf(i, !1, null, null, void 0);
          break;
        default:
          i.memoizedState = null;
      }
    return i.child;
  }
  function Ks(r, i) {
    (i.mode & 1) === 0 &&
      r !== null &&
      ((r.alternate = null), (i.alternate = null), (i.flags |= 2));
  }
  function xr(r, i, l) {
    if (
      (r !== null && (i.dependencies = r.dependencies),
      (Fi |= i.lanes),
      (l & i.childLanes) === 0)
    )
      return null;
    if (r !== null && i.child !== r.child) throw Error(t(153));
    if (i.child !== null) {
      for (
        r = i.child, l = ni(r, r.pendingProps), i.child = l, l.return = i;
        r.sibling !== null;

      )
        (r = r.sibling),
          (l = l.sibling = ni(r, r.pendingProps)),
          (l.return = i);
      l.sibling = null;
    }
    return i.child;
  }
  function l_(r, i, l) {
    switch (i.tag) {
      case 3:
        Bv(i), _o();
        break;
      case 5:
        av(i);
        break;
      case 1:
        Zt(i.type) && Ts(i);
        break;
      case 4:
        yf(i, i.stateNode.containerInfo);
        break;
      case 10:
        var u = i.type._context,
          d = i.memoizedProps.value;
        qe(As, u._currentValue), (u._currentValue = d);
        break;
      case 13:
        if (((u = i.memoizedState), u !== null))
          return u.dehydrated !== null
            ? (qe(tt, tt.current & 1), (i.flags |= 128), null)
            : (l & i.child.childLanes) !== 0
            ? Uv(r, i, l)
            : (qe(tt, tt.current & 1),
              (r = xr(r, i, l)),
              r !== null ? r.sibling : null);
        qe(tt, tt.current & 1);
        break;
      case 19:
        if (((u = (l & i.childLanes) !== 0), (r.flags & 128) !== 0)) {
          if (u) return qv(r, i, l);
          i.flags |= 128;
        }
        if (
          ((d = i.memoizedState),
          d !== null &&
            ((d.rendering = null), (d.tail = null), (d.lastEffect = null)),
          qe(tt, tt.current),
          u)
        )
          break;
        return null;
      case 22:
      case 23:
        return (i.lanes = 0), zv(r, i, l);
    }
    return xr(r, i, l);
  }
  var Gv, Df, Kv, Qv;
  (Gv = function (r, i) {
    for (var l = i.child; l !== null; ) {
      if (l.tag === 5 || l.tag === 6) r.appendChild(l.stateNode);
      else if (l.tag !== 4 && l.child !== null) {
        (l.child.return = l), (l = l.child);
        continue;
      }
      if (l === i) break;
      for (; l.sibling === null; ) {
        if (l.return === null || l.return === i) return;
        l = l.return;
      }
      (l.sibling.return = l.return), (l = l.sibling);
    }
  }),
    (Df = function () {}),
    (Kv = function (r, i, l, u) {
      var d = r.memoizedProps;
      if (d !== u) {
        (r = i.stateNode), Ti(Xn.current);
        var v = null;
        switch (l) {
          case "input":
            (d = et(r, d)), (u = et(r, u)), (v = []);
            break;
          case "select":
            (d = G({}, d, { value: void 0 })),
              (u = G({}, u, { value: void 0 })),
              (v = []);
            break;
          case "textarea":
            (d = Ve(r, d)), (u = Ve(r, u)), (v = []);
            break;
          default:
            typeof d.onClick != "function" &&
              typeof u.onClick == "function" &&
              (r.onclick = Ps);
        }
        Dt(l, u);
        var b;
        l = null;
        for (K in d)
          if (!u.hasOwnProperty(K) && d.hasOwnProperty(K) && d[K] != null)
            if (K === "style") {
              var F = d[K];
              for (b in F) F.hasOwnProperty(b) && (l || (l = {}), (l[b] = ""));
            } else
              K !== "dangerouslySetInnerHTML" &&
                K !== "children" &&
                K !== "suppressContentEditableWarning" &&
                K !== "suppressHydrationWarning" &&
                K !== "autoFocus" &&
                (a.hasOwnProperty(K)
                  ? v || (v = [])
                  : (v = v || []).push(K, null));
        for (K in u) {
          var A = u[K];
          if (
            ((F = d != null ? d[K] : void 0),
            u.hasOwnProperty(K) && A !== F && (A != null || F != null))
          )
            if (K === "style")
              if (F) {
                for (b in F)
                  !F.hasOwnProperty(b) ||
                    (A && A.hasOwnProperty(b)) ||
                    (l || (l = {}), (l[b] = ""));
                for (b in A)
                  A.hasOwnProperty(b) &&
                    F[b] !== A[b] &&
                    (l || (l = {}), (l[b] = A[b]));
              } else l || (v || (v = []), v.push(K, l)), (l = A);
            else
              K === "dangerouslySetInnerHTML"
                ? ((A = A ? A.__html : void 0),
                  (F = F ? F.__html : void 0),
                  A != null && F !== A && (v = v || []).push(K, A))
                : K === "children"
                ? (typeof A != "string" && typeof A != "number") ||
                  (v = v || []).push(K, "" + A)
                : K !== "suppressContentEditableWarning" &&
                  K !== "suppressHydrationWarning" &&
                  (a.hasOwnProperty(K)
                    ? (A != null && K === "onScroll" && Ke("scroll", r),
                      v || F === A || (v = []))
                    : (v = v || []).push(K, A));
        }
        l && (v = v || []).push("style", l);
        var K = v;
        (i.updateQueue = K) && (i.flags |= 4);
      }
    }),
    (Qv = function (r, i, l, u) {
      l !== u && (i.flags |= 4);
    });
  function Ka(r, i) {
    if (!Ye)
      switch (r.tailMode) {
        case "hidden":
          i = r.tail;
          for (var l = null; i !== null; )
            i.alternate !== null && (l = i), (i = i.sibling);
          l === null ? (r.tail = null) : (l.sibling = null);
          break;
        case "collapsed":
          l = r.tail;
          for (var u = null; l !== null; )
            l.alternate !== null && (u = l), (l = l.sibling);
          u === null
            ? i || r.tail === null
              ? (r.tail = null)
              : (r.tail.sibling = null)
            : (u.sibling = null);
      }
  }
  function At(r) {
    var i = r.alternate !== null && r.alternate.child === r.child,
      l = 0,
      u = 0;
    if (i)
      for (var d = r.child; d !== null; )
        (l |= d.lanes | d.childLanes),
          (u |= d.subtreeFlags & 14680064),
          (u |= d.flags & 14680064),
          (d.return = r),
          (d = d.sibling);
    else
      for (d = r.child; d !== null; )
        (l |= d.lanes | d.childLanes),
          (u |= d.subtreeFlags),
          (u |= d.flags),
          (d.return = r),
          (d = d.sibling);
    return (r.subtreeFlags |= u), (r.childLanes = l), i;
  }
  function s_(r, i, l) {
    var u = i.pendingProps;
    switch ((sf(i), i.tag)) {
      case 2:
      case 16:
      case 15:
      case 0:
      case 11:
      case 7:
      case 8:
      case 12:
      case 9:
      case 14:
        return At(i), null;
      case 1:
        return Zt(i.type) && $s(), At(i), null;
      case 3:
        return (
          (u = i.stateNode),
          Po(),
          Qe(Qt),
          Qe(Nt),
          bf(),
          u.pendingContext &&
            ((u.context = u.pendingContext), (u.pendingContext = null)),
          (r === null || r.child === null) &&
            (Ns(i)
              ? (i.flags |= 4)
              : r === null ||
                (r.memoizedState.isDehydrated && (i.flags & 256) === 0) ||
                ((i.flags |= 1024), In !== null && (Xf(In), (In = null)))),
          Df(r, i),
          At(i),
          null
        );
      case 5:
        Sf(i);
        var d = Ti(Va.current);
        if (((l = i.type), r !== null && i.stateNode != null))
          Kv(r, i, l, u, d),
            r.ref !== i.ref && ((i.flags |= 512), (i.flags |= 2097152));
        else {
          if (!u) {
            if (i.stateNode === null) throw Error(t(166));
            return At(i), null;
          }
          if (((r = Ti(Xn.current)), Ns(i))) {
            (u = i.stateNode), (l = i.type);
            var v = i.memoizedProps;
            switch (((u[Zn] = i), (u[La] = v), (r = (i.mode & 1) !== 0), l)) {
              case "dialog":
                Ke("cancel", u), Ke("close", u);
                break;
              case "iframe":
              case "object":
              case "embed":
                Ke("load", u);
                break;
              case "video":
              case "audio":
                for (d = 0; d < Ma.length; d++) Ke(Ma[d], u);
                break;
              case "source":
                Ke("error", u);
                break;
              case "img":
              case "image":
              case "link":
                Ke("error", u), Ke("load", u);
                break;
              case "details":
                Ke("toggle", u);
                break;
              case "input":
                Le(u, v), Ke("invalid", u);
                break;
              case "select":
                (u._wrapperState = { wasMultiple: !!v.multiple }),
                  Ke("invalid", u);
                break;
              case "textarea":
                vt(u, v), Ke("invalid", u);
            }
            Dt(l, v), (d = null);
            for (var b in v)
              if (v.hasOwnProperty(b)) {
                var F = v[b];
                b === "children"
                  ? typeof F == "string"
                    ? u.textContent !== F &&
                      (v.suppressHydrationWarning !== !0 &&
                        Os(u.textContent, F, r),
                      (d = ["children", F]))
                    : typeof F == "number" &&
                      u.textContent !== "" + F &&
                      (v.suppressHydrationWarning !== !0 &&
                        Os(u.textContent, F, r),
                      (d = ["children", "" + F]))
                  : a.hasOwnProperty(b) &&
                    F != null &&
                    b === "onScroll" &&
                    Ke("scroll", u);
              }
            switch (l) {
              case "input":
                Ue(u), Kt(u, v, !0);
                break;
              case "textarea":
                Ue(u), ft(u);
                break;
              case "select":
              case "option":
                break;
              default:
                typeof v.onClick == "function" && (u.onclick = Ps);
            }
            (u = d), (i.updateQueue = u), u !== null && (i.flags |= 4);
          } else {
            (b = d.nodeType === 9 ? d : d.ownerDocument),
              r === "http://www.w3.org/1999/xhtml" && (r = Nr(l)),
              r === "http://www.w3.org/1999/xhtml"
                ? l === "script"
                  ? ((r = b.createElement("div")),
                    (r.innerHTML = "<script></script>"),
                    (r = r.removeChild(r.firstChild)))
                  : typeof u.is == "string"
                  ? (r = b.createElement(l, { is: u.is }))
                  : ((r = b.createElement(l)),
                    l === "select" &&
                      ((b = r),
                      u.multiple
                        ? (b.multiple = !0)
                        : u.size && (b.size = u.size)))
                : (r = b.createElementNS(r, l)),
              (r[Zn] = i),
              (r[La] = u),
              Gv(r, i, !1, !1),
              (i.stateNode = r);
            e: {
              switch (((b = mr(l, u)), l)) {
                case "dialog":
                  Ke("cancel", r), Ke("close", r), (d = u);
                  break;
                case "iframe":
                case "object":
                case "embed":
                  Ke("load", r), (d = u);
                  break;
                case "video":
                case "audio":
                  for (d = 0; d < Ma.length; d++) Ke(Ma[d], r);
                  d = u;
                  break;
                case "source":
                  Ke("error", r), (d = u);
                  break;
                case "img":
                case "image":
                case "link":
                  Ke("error", r), Ke("load", r), (d = u);
                  break;
                case "details":
                  Ke("toggle", r), (d = u);
                  break;
                case "input":
                  Le(r, u), (d = et(r, u)), Ke("invalid", r);
                  break;
                case "option":
                  d = u;
                  break;
                case "select":
                  (r._wrapperState = { wasMultiple: !!u.multiple }),
                    (d = G({}, u, { value: void 0 })),
                    Ke("invalid", r);
                  break;
                case "textarea":
                  vt(r, u), (d = Ve(r, u)), Ke("invalid", r);
                  break;
                default:
                  d = u;
              }
              Dt(l, d), (F = d);
              for (v in F)
                if (F.hasOwnProperty(v)) {
                  var A = F[v];
                  v === "style"
                    ? Mr(r, A)
                    : v === "dangerouslySetInnerHTML"
                    ? ((A = A ? A.__html : void 0), A != null && Si(r, A))
                    : v === "children"
                    ? typeof A == "string"
                      ? (l !== "textarea" || A !== "") && Gn(r, A)
                      : typeof A == "number" && Gn(r, "" + A)
                    : v !== "suppressContentEditableWarning" &&
                      v !== "suppressHydrationWarning" &&
                      v !== "autoFocus" &&
                      (a.hasOwnProperty(v)
                        ? A != null && v === "onScroll" && Ke("scroll", r)
                        : A != null && k(r, v, A, b));
                }
              switch (l) {
                case "input":
                  Ue(r), Kt(r, u, !1);
                  break;
                case "textarea":
                  Ue(r), ft(r);
                  break;
                case "option":
                  u.value != null && r.setAttribute("value", "" + Se(u.value));
                  break;
                case "select":
                  (r.multiple = !!u.multiple),
                    (v = u.value),
                    v != null
                      ? De(r, !!u.multiple, v, !1)
                      : u.defaultValue != null &&
                        De(r, !!u.multiple, u.defaultValue, !0);
                  break;
                default:
                  typeof d.onClick == "function" && (r.onclick = Ps);
              }
              switch (l) {
                case "button":
                case "input":
                case "select":
                case "textarea":
                  u = !!u.autoFocus;
                  break e;
                case "img":
                  u = !0;
                  break e;
                default:
                  u = !1;
              }
            }
            u && (i.flags |= 4);
          }
          i.ref !== null && ((i.flags |= 512), (i.flags |= 2097152));
        }
        return At(i), null;
      case 6:
        if (r && i.stateNode != null) Qv(r, i, r.memoizedProps, u);
        else {
          if (typeof u != "string" && i.stateNode === null) throw Error(t(166));
          if (((l = Ti(Va.current)), Ti(Xn.current), Ns(i))) {
            if (
              ((u = i.stateNode),
              (l = i.memoizedProps),
              (u[Zn] = i),
              (v = u.nodeValue !== l) && ((r = on), r !== null))
            )
              switch (r.tag) {
                case 3:
                  Os(u.nodeValue, l, (r.mode & 1) !== 0);
                  break;
                case 5:
                  r.memoizedProps.suppressHydrationWarning !== !0 &&
                    Os(u.nodeValue, l, (r.mode & 1) !== 0);
              }
            v && (i.flags |= 4);
          } else
            (u = (l.nodeType === 9 ? l : l.ownerDocument).createTextNode(u)),
              (u[Zn] = i),
              (i.stateNode = u);
        }
        return At(i), null;
      case 13:
        if (
          (Qe(tt),
          (u = i.memoizedState),
          r === null ||
            (r.memoizedState !== null && r.memoizedState.dehydrated !== null))
        ) {
          if (Ye && an !== null && (i.mode & 1) !== 0 && (i.flags & 128) === 0)
            Ym(), _o(), (i.flags |= 98560), (v = !1);
          else if (((v = Ns(i)), u !== null && u.dehydrated !== null)) {
            if (r === null) {
              if (!v) throw Error(t(318));
              if (
                ((v = i.memoizedState),
                (v = v !== null ? v.dehydrated : null),
                !v)
              )
                throw Error(t(317));
              v[Zn] = i;
            } else
              _o(),
                (i.flags & 128) === 0 && (i.memoizedState = null),
                (i.flags |= 4);
            At(i), (v = !1);
          } else In !== null && (Xf(In), (In = null)), (v = !0);
          if (!v) return i.flags & 65536 ? i : null;
        }
        return (i.flags & 128) !== 0
          ? ((i.lanes = l), i)
          : ((u = u !== null),
            u !== (r !== null && r.memoizedState !== null) &&
              u &&
              ((i.child.flags |= 8192),
              (i.mode & 1) !== 0 &&
                (r === null || (tt.current & 1) !== 0
                  ? St === 0 && (St = 3)
                  : ed())),
            i.updateQueue !== null && (i.flags |= 4),
            At(i),
            null);
      case 4:
        return (
          Po(),
          Df(r, i),
          r === null && Aa(i.stateNode.containerInfo),
          At(i),
          null
        );
      case 10:
        return pf(i.type._context), At(i), null;
      case 17:
        return Zt(i.type) && $s(), At(i), null;
      case 19:
        if ((Qe(tt), (v = i.memoizedState), v === null)) return At(i), null;
        if (((u = (i.flags & 128) !== 0), (b = v.rendering), b === null))
          if (u) Ka(v, !1);
          else {
            if (St !== 0 || (r !== null && (r.flags & 128) !== 0))
              for (r = i.child; r !== null; ) {
                if (((b = Ds(r)), b !== null)) {
                  for (
                    i.flags |= 128,
                      Ka(v, !1),
                      u = b.updateQueue,
                      u !== null && ((i.updateQueue = u), (i.flags |= 4)),
                      i.subtreeFlags = 0,
                      u = l,
                      l = i.child;
                    l !== null;

                  )
                    (v = l),
                      (r = u),
                      (v.flags &= 14680066),
                      (b = v.alternate),
                      b === null
                        ? ((v.childLanes = 0),
                          (v.lanes = r),
                          (v.child = null),
                          (v.subtreeFlags = 0),
                          (v.memoizedProps = null),
                          (v.memoizedState = null),
                          (v.updateQueue = null),
                          (v.dependencies = null),
                          (v.stateNode = null))
                        : ((v.childLanes = b.childLanes),
                          (v.lanes = b.lanes),
                          (v.child = b.child),
                          (v.subtreeFlags = 0),
                          (v.deletions = null),
                          (v.memoizedProps = b.memoizedProps),
                          (v.memoizedState = b.memoizedState),
                          (v.updateQueue = b.updateQueue),
                          (v.type = b.type),
                          (r = b.dependencies),
                          (v.dependencies =
                            r === null
                              ? null
                              : {
                                  lanes: r.lanes,
                                  firstContext: r.firstContext,
                                })),
                      (l = l.sibling);
                  return qe(tt, (tt.current & 1) | 2), i.child;
                }
                r = r.sibling;
              }
            v.tail !== null &&
              st() > Ro &&
              ((i.flags |= 128), (u = !0), Ka(v, !1), (i.lanes = 4194304));
          }
        else {
          if (!u)
            if (((r = Ds(b)), r !== null)) {
              if (
                ((i.flags |= 128),
                (u = !0),
                (l = r.updateQueue),
                l !== null && ((i.updateQueue = l), (i.flags |= 4)),
                Ka(v, !0),
                v.tail === null &&
                  v.tailMode === "hidden" &&
                  !b.alternate &&
                  !Ye)
              )
                return At(i), null;
            } else
              2 * st() - v.renderingStartTime > Ro &&
                l !== 1073741824 &&
                ((i.flags |= 128), (u = !0), Ka(v, !1), (i.lanes = 4194304));
          v.isBackwards
            ? ((b.sibling = i.child), (i.child = b))
            : ((l = v.last),
              l !== null ? (l.sibling = b) : (i.child = b),
              (v.last = b));
        }
        return v.tail !== null
          ? ((i = v.tail),
            (v.rendering = i),
            (v.tail = i.sibling),
            (v.renderingStartTime = st()),
            (i.sibling = null),
            (l = tt.current),
            qe(tt, u ? (l & 1) | 2 : l & 1),
            i)
          : (At(i), null);
      case 22:
      case 23:
        return (
          Jf(),
          (u = i.memoizedState !== null),
          r !== null && (r.memoizedState !== null) !== u && (i.flags |= 8192),
          u && (i.mode & 1) !== 0
            ? (ln & 1073741824) !== 0 &&
              (At(i), i.subtreeFlags & 6 && (i.flags |= 8192))
            : At(i),
          null
        );
      case 24:
        return null;
      case 25:
        return null;
    }
    throw Error(t(156, i.tag));
  }
  function u_(r, i) {
    switch ((sf(i), i.tag)) {
      case 1:
        return (
          Zt(i.type) && $s(),
          (r = i.flags),
          r & 65536 ? ((i.flags = (r & -65537) | 128), i) : null
        );
      case 3:
        return (
          Po(),
          Qe(Qt),
          Qe(Nt),
          bf(),
          (r = i.flags),
          (r & 65536) !== 0 && (r & 128) === 0
            ? ((i.flags = (r & -65537) | 128), i)
            : null
        );
      case 5:
        return Sf(i), null;
      case 13:
        if (
          (Qe(tt), (r = i.memoizedState), r !== null && r.dehydrated !== null)
        ) {
          if (i.alternate === null) throw Error(t(340));
          _o();
        }
        return (
          (r = i.flags), r & 65536 ? ((i.flags = (r & -65537) | 128), i) : null
        );
      case 19:
        return Qe(tt), null;
      case 4:
        return Po(), null;
      case 10:
        return pf(i.type._context), null;
      case 22:
      case 23:
        return Jf(), null;
      case 24:
        return null;
      default:
        return null;
    }
  }
  var Qs = !1,
    jt = !1,
    c_ = typeof WeakSet == "function" ? WeakSet : Set,
    he = null;
  function $o(r, i) {
    var l = r.ref;
    if (l !== null)
      if (typeof l == "function")
        try {
          l(null);
        } catch (u) {
          it(r, i, u);
        }
      else l.current = null;
  }
  function Hf(r, i, l) {
    try {
      l();
    } catch (u) {
      it(r, i, u);
    }
  }
  var Zv = !1;
  function f_(r, i) {
    if (((Yc = ms), (r = km()), Uc(r))) {
      if ("selectionStart" in r)
        var l = { start: r.selectionStart, end: r.selectionEnd };
      else
        e: {
          l = ((l = r.ownerDocument) && l.defaultView) || window;
          var u = l.getSelection && l.getSelection();
          if (u && u.rangeCount !== 0) {
            l = u.anchorNode;
            var d = u.anchorOffset,
              v = u.focusNode;
            u = u.focusOffset;
            try {
              l.nodeType, v.nodeType;
            } catch {
              l = null;
              break e;
            }
            var b = 0,
              F = -1,
              A = -1,
              K = 0,
              oe = 0,
              ae = r,
              re = null;
            t: for (;;) {
              for (
                var de;
                ae !== l || (d !== 0 && ae.nodeType !== 3) || (F = b + d),
                  ae !== v || (u !== 0 && ae.nodeType !== 3) || (A = b + u),
                  ae.nodeType === 3 && (b += ae.nodeValue.length),
                  (de = ae.firstChild) !== null;

              )
                (re = ae), (ae = de);
              for (;;) {
                if (ae === r) break t;
                if (
                  (re === l && ++K === d && (F = b),
                  re === v && ++oe === u && (A = b),
                  (de = ae.nextSibling) !== null)
                )
                  break;
                (ae = re), (re = ae.parentNode);
              }
              ae = de;
            }
            l = F === -1 || A === -1 ? null : { start: F, end: A };
          } else l = null;
        }
      l = l || { start: 0, end: 0 };
    } else l = null;
    for (
      Jc = { focusedElem: r, selectionRange: l }, ms = !1, he = i;
      he !== null;

    )
      if (
        ((i = he), (r = i.child), (i.subtreeFlags & 1028) !== 0 && r !== null)
      )
        (r.return = i), (he = r);
      else
        for (; he !== null; ) {
          i = he;
          try {
            var pe = i.alternate;
            if ((i.flags & 1024) !== 0)
              switch (i.tag) {
                case 0:
                case 11:
                case 15:
                  break;
                case 1:
                  if (pe !== null) {
                    var ve = pe.memoizedProps,
                      ut = pe.memoizedState,
                      U = i.stateNode,
                      z = U.getSnapshotBeforeUpdate(
                        i.elementType === i.type ? ve : Nn(i.type, ve),
                        ut
                      );
                    U.__reactInternalSnapshotBeforeUpdate = z;
                  }
                  break;
                case 3:
                  var q = i.stateNode.containerInfo;
                  q.nodeType === 1
                    ? (q.textContent = "")
                    : q.nodeType === 9 &&
                      q.documentElement &&
                      q.removeChild(q.documentElement);
                  break;
                case 5:
                case 6:
                case 4:
                case 17:
                  break;
                default:
                  throw Error(t(163));
              }
          } catch (ue) {
            it(i, i.return, ue);
          }
          if (((r = i.sibling), r !== null)) {
            (r.return = i.return), (he = r);
            break;
          }
          he = i.return;
        }
    return (pe = Zv), (Zv = !1), pe;
  }
  function Qa(r, i, l) {
    var u = i.updateQueue;
    if (((u = u !== null ? u.lastEffect : null), u !== null)) {
      var d = (u = u.next);
      do {
        if ((d.tag & r) === r) {
          var v = d.destroy;
          (d.destroy = void 0), v !== void 0 && Hf(i, l, v);
        }
        d = d.next;
      } while (d !== u);
    }
  }
  function Zs(r, i) {
    if (
      ((i = i.updateQueue), (i = i !== null ? i.lastEffect : null), i !== null)
    ) {
      var l = (i = i.next);
      do {
        if ((l.tag & r) === r) {
          var u = l.create;
          l.destroy = u();
        }
        l = l.next;
      } while (l !== i);
    }
  }
  function Bf(r) {
    var i = r.ref;
    if (i !== null) {
      var l = r.stateNode;
      switch (r.tag) {
        case 5:
          r = l;
          break;
        default:
          r = l;
      }
      typeof i == "function" ? i(r) : (i.current = r);
    }
  }
  function Xv(r) {
    var i = r.alternate;
    i !== null && ((r.alternate = null), Xv(i)),
      (r.child = null),
      (r.deletions = null),
      (r.sibling = null),
      r.tag === 5 &&
        ((i = r.stateNode),
        i !== null &&
          (delete i[Zn],
          delete i[La],
          delete i[rf],
          delete i[GC],
          delete i[KC])),
      (r.stateNode = null),
      (r.return = null),
      (r.dependencies = null),
      (r.memoizedProps = null),
      (r.memoizedState = null),
      (r.pendingProps = null),
      (r.stateNode = null),
      (r.updateQueue = null);
  }
  function Yv(r) {
    return r.tag === 5 || r.tag === 3 || r.tag === 4;
  }
  function Jv(r) {
    e: for (;;) {
      for (; r.sibling === null; ) {
        if (r.return === null || Yv(r.return)) return null;
        r = r.return;
      }
      for (
        r.sibling.return = r.return, r = r.sibling;
        r.tag !== 5 && r.tag !== 6 && r.tag !== 18;

      ) {
        if (r.flags & 2 || r.child === null || r.tag === 4) continue e;
        (r.child.return = r), (r = r.child);
      }
      if (!(r.flags & 2)) return r.stateNode;
    }
  }
  function Vf(r, i, l) {
    var u = r.tag;
    if (u === 5 || u === 6)
      (r = r.stateNode),
        i
          ? l.nodeType === 8
            ? l.parentNode.insertBefore(r, i)
            : l.insertBefore(r, i)
          : (l.nodeType === 8
              ? ((i = l.parentNode), i.insertBefore(r, l))
              : ((i = l), i.appendChild(r)),
            (l = l._reactRootContainer),
            l != null || i.onclick !== null || (i.onclick = Ps));
    else if (u !== 4 && ((r = r.child), r !== null))
      for (Vf(r, i, l), r = r.sibling; r !== null; )
        Vf(r, i, l), (r = r.sibling);
  }
  function Uf(r, i, l) {
    var u = r.tag;
    if (u === 5 || u === 6)
      (r = r.stateNode), i ? l.insertBefore(r, i) : l.appendChild(r);
    else if (u !== 4 && ((r = r.child), r !== null))
      for (Uf(r, i, l), r = r.sibling; r !== null; )
        Uf(r, i, l), (r = r.sibling);
  }
  var kt = null,
    Mn = !1;
  function Xr(r, i, l) {
    for (l = l.child; l !== null; ) eg(r, i, l), (l = l.sibling);
  }
  function eg(r, i, l) {
    if (Qn && typeof Qn.onCommitFiberUnmount == "function")
      try {
        Qn.onCommitFiberUnmount(us, l);
      } catch {}
    switch (l.tag) {
      case 5:
        jt || $o(l, i);
      case 6:
        var u = kt,
          d = Mn;
        (kt = null),
          Xr(r, i, l),
          (kt = u),
          (Mn = d),
          kt !== null &&
            (Mn
              ? ((r = kt),
                (l = l.stateNode),
                r.nodeType === 8
                  ? r.parentNode.removeChild(l)
                  : r.removeChild(l))
              : kt.removeChild(l.stateNode));
        break;
      case 18:
        kt !== null &&
          (Mn
            ? ((r = kt),
              (l = l.stateNode),
              r.nodeType === 8
                ? nf(r.parentNode, l)
                : r.nodeType === 1 && nf(r, l),
              Pa(r))
            : nf(kt, l.stateNode));
        break;
      case 4:
        (u = kt),
          (d = Mn),
          (kt = l.stateNode.containerInfo),
          (Mn = !0),
          Xr(r, i, l),
          (kt = u),
          (Mn = d);
        break;
      case 0:
      case 11:
      case 14:
      case 15:
        if (
          !jt &&
          ((u = l.updateQueue), u !== null && ((u = u.lastEffect), u !== null))
        ) {
          d = u = u.next;
          do {
            var v = d,
              b = v.destroy;
            (v = v.tag),
              b !== void 0 && ((v & 2) !== 0 || (v & 4) !== 0) && Hf(l, i, b),
              (d = d.next);
          } while (d !== u);
        }
        Xr(r, i, l);
        break;
      case 1:
        if (
          !jt &&
          ($o(l, i),
          (u = l.stateNode),
          typeof u.componentWillUnmount == "function")
        )
          try {
            (u.props = l.memoizedProps),
              (u.state = l.memoizedState),
              u.componentWillUnmount();
          } catch (F) {
            it(l, i, F);
          }
        Xr(r, i, l);
        break;
      case 21:
        Xr(r, i, l);
        break;
      case 22:
        l.mode & 1
          ? ((jt = (u = jt) || l.memoizedState !== null), Xr(r, i, l), (jt = u))
          : Xr(r, i, l);
        break;
      default:
        Xr(r, i, l);
    }
  }
  function tg(r) {
    var i = r.updateQueue;
    if (i !== null) {
      r.updateQueue = null;
      var l = r.stateNode;
      l === null && (l = r.stateNode = new c_()),
        i.forEach(function (u) {
          var d = w_.bind(null, r, u);
          l.has(u) || (l.add(u), u.then(d, d));
        });
    }
  }
  function An(r, i) {
    var l = i.deletions;
    if (l !== null)
      for (var u = 0; u < l.length; u++) {
        var d = l[u];
        try {
          var v = r,
            b = i,
            F = b;
          e: for (; F !== null; ) {
            switch (F.tag) {
              case 5:
                (kt = F.stateNode), (Mn = !1);
                break e;
              case 3:
                (kt = F.stateNode.containerInfo), (Mn = !0);
                break e;
              case 4:
                (kt = F.stateNode.containerInfo), (Mn = !0);
                break e;
            }
            F = F.return;
          }
          if (kt === null) throw Error(t(160));
          eg(v, b, d), (kt = null), (Mn = !1);
          var A = d.alternate;
          A !== null && (A.return = null), (d.return = null);
        } catch (K) {
          it(d, i, K);
        }
      }
    if (i.subtreeFlags & 12854)
      for (i = i.child; i !== null; ) ng(i, r), (i = i.sibling);
  }
  function ng(r, i) {
    var l = r.alternate,
      u = r.flags;
    switch (r.tag) {
      case 0:
      case 11:
      case 14:
      case 15:
        if ((An(i, r), Jn(r), u & 4)) {
          try {
            Qa(3, r, r.return), Zs(3, r);
          } catch (ve) {
            it(r, r.return, ve);
          }
          try {
            Qa(5, r, r.return);
          } catch (ve) {
            it(r, r.return, ve);
          }
        }
        break;
      case 1:
        An(i, r), Jn(r), u & 512 && l !== null && $o(l, l.return);
        break;
      case 5:
        if (
          (An(i, r),
          Jn(r),
          u & 512 && l !== null && $o(l, l.return),
          r.flags & 32)
        ) {
          var d = r.stateNode;
          try {
            Gn(d, "");
          } catch (ve) {
            it(r, r.return, ve);
          }
        }
        if (u & 4 && ((d = r.stateNode), d != null)) {
          var v = r.memoizedProps,
            b = l !== null ? l.memoizedProps : v,
            F = r.type,
            A = r.updateQueue;
          if (((r.updateQueue = null), A !== null))
            try {
              F === "input" && v.type === "radio" && v.name != null && We(d, v),
                mr(F, b);
              var K = mr(F, v);
              for (b = 0; b < A.length; b += 2) {
                var oe = A[b],
                  ae = A[b + 1];
                oe === "style"
                  ? Mr(d, ae)
                  : oe === "dangerouslySetInnerHTML"
                  ? Si(d, ae)
                  : oe === "children"
                  ? Gn(d, ae)
                  : k(d, oe, ae, K);
              }
              switch (F) {
                case "input":
                  Gt(d, v);
                  break;
                case "textarea":
                  Pt(d, v);
                  break;
                case "select":
                  var re = d._wrapperState.wasMultiple;
                  d._wrapperState.wasMultiple = !!v.multiple;
                  var de = v.value;
                  de != null
                    ? De(d, !!v.multiple, de, !1)
                    : re !== !!v.multiple &&
                      (v.defaultValue != null
                        ? De(d, !!v.multiple, v.defaultValue, !0)
                        : De(d, !!v.multiple, v.multiple ? [] : "", !1));
              }
              d[La] = v;
            } catch (ve) {
              it(r, r.return, ve);
            }
        }
        break;
      case 6:
        if ((An(i, r), Jn(r), u & 4)) {
          if (r.stateNode === null) throw Error(t(162));
          (d = r.stateNode), (v = r.memoizedProps);
          try {
            d.nodeValue = v;
          } catch (ve) {
            it(r, r.return, ve);
          }
        }
        break;
      case 3:
        if (
          (An(i, r), Jn(r), u & 4 && l !== null && l.memoizedState.isDehydrated)
        )
          try {
            Pa(i.containerInfo);
          } catch (ve) {
            it(r, r.return, ve);
          }
        break;
      case 4:
        An(i, r), Jn(r);
        break;
      case 13:
        An(i, r),
          Jn(r),
          (d = r.child),
          d.flags & 8192 &&
            ((v = d.memoizedState !== null),
            (d.stateNode.isHidden = v),
            !v ||
              (d.alternate !== null && d.alternate.memoizedState !== null) ||
              (Gf = st())),
          u & 4 && tg(r);
        break;
      case 22:
        if (
          ((oe = l !== null && l.memoizedState !== null),
          r.mode & 1 ? ((jt = (K = jt) || oe), An(i, r), (jt = K)) : An(i, r),
          Jn(r),
          u & 8192)
        ) {
          if (
            ((K = r.memoizedState !== null),
            (r.stateNode.isHidden = K) && !oe && (r.mode & 1) !== 0)
          )
            for (he = r, oe = r.child; oe !== null; ) {
              for (ae = he = oe; he !== null; ) {
                switch (((re = he), (de = re.child), re.tag)) {
                  case 0:
                  case 11:
                  case 14:
                  case 15:
                    Qa(4, re, re.return);
                    break;
                  case 1:
                    $o(re, re.return);
                    var pe = re.stateNode;
                    if (typeof pe.componentWillUnmount == "function") {
                      (u = re), (l = re.return);
                      try {
                        (i = u),
                          (pe.props = i.memoizedProps),
                          (pe.state = i.memoizedState),
                          pe.componentWillUnmount();
                      } catch (ve) {
                        it(u, l, ve);
                      }
                    }
                    break;
                  case 5:
                    $o(re, re.return);
                    break;
                  case 22:
                    if (re.memoizedState !== null) {
                      og(ae);
                      continue;
                    }
                }
                de !== null ? ((de.return = re), (he = de)) : og(ae);
              }
              oe = oe.sibling;
            }
          e: for (oe = null, ae = r; ; ) {
            if (ae.tag === 5) {
              if (oe === null) {
                oe = ae;
                try {
                  (d = ae.stateNode),
                    K
                      ? ((v = d.style),
                        typeof v.setProperty == "function"
                          ? v.setProperty("display", "none", "important")
                          : (v.display = "none"))
                      : ((F = ae.stateNode),
                        (A = ae.memoizedProps.style),
                        (b =
                          A != null && A.hasOwnProperty("display")
                            ? A.display
                            : null),
                        (F.style.display = wi("display", b)));
                } catch (ve) {
                  it(r, r.return, ve);
                }
              }
            } else if (ae.tag === 6) {
              if (oe === null)
                try {
                  ae.stateNode.nodeValue = K ? "" : ae.memoizedProps;
                } catch (ve) {
                  it(r, r.return, ve);
                }
            } else if (
              ((ae.tag !== 22 && ae.tag !== 23) ||
                ae.memoizedState === null ||
                ae === r) &&
              ae.child !== null
            ) {
              (ae.child.return = ae), (ae = ae.child);
              continue;
            }
            if (ae === r) break e;
            for (; ae.sibling === null; ) {
              if (ae.return === null || ae.return === r) break e;
              oe === ae && (oe = null), (ae = ae.return);
            }
            oe === ae && (oe = null),
              (ae.sibling.return = ae.return),
              (ae = ae.sibling);
          }
        }
        break;
      case 19:
        An(i, r), Jn(r), u & 4 && tg(r);
        break;
      case 21:
        break;
      default:
        An(i, r), Jn(r);
    }
  }
  function Jn(r) {
    var i = r.flags;
    if (i & 2) {
      try {
        e: {
          for (var l = r.return; l !== null; ) {
            if (Yv(l)) {
              var u = l;
              break e;
            }
            l = l.return;
          }
          throw Error(t(160));
        }
        switch (u.tag) {
          case 5:
            var d = u.stateNode;
            u.flags & 32 && (Gn(d, ""), (u.flags &= -33));
            var v = Jv(r);
            Uf(r, v, d);
            break;
          case 3:
          case 4:
            var b = u.stateNode.containerInfo,
              F = Jv(r);
            Vf(r, F, b);
            break;
          default:
            throw Error(t(161));
        }
      } catch (A) {
        it(r, r.return, A);
      }
      r.flags &= -3;
    }
    i & 4096 && (r.flags &= -4097);
  }
  function d_(r, i, l) {
    (he = r), rg(r);
  }
  function rg(r, i, l) {
    for (var u = (r.mode & 1) !== 0; he !== null; ) {
      var d = he,
        v = d.child;
      if (d.tag === 22 && u) {
        var b = d.memoizedState !== null || Qs;
        if (!b) {
          var F = d.alternate,
            A = (F !== null && F.memoizedState !== null) || jt;
          F = Qs;
          var K = jt;
          if (((Qs = b), (jt = A) && !K))
            for (he = d; he !== null; )
              (b = he),
                (A = b.child),
                b.tag === 22 && b.memoizedState !== null
                  ? ag(d)
                  : A !== null
                  ? ((A.return = b), (he = A))
                  : ag(d);
          for (; v !== null; ) (he = v), rg(v), (v = v.sibling);
          (he = d), (Qs = F), (jt = K);
        }
        ig(r);
      } else
        (d.subtreeFlags & 8772) !== 0 && v !== null
          ? ((v.return = d), (he = v))
          : ig(r);
    }
  }
  function ig(r) {
    for (; he !== null; ) {
      var i = he;
      if ((i.flags & 8772) !== 0) {
        var l = i.alternate;
        try {
          if ((i.flags & 8772) !== 0)
            switch (i.tag) {
              case 0:
              case 11:
              case 15:
                jt || Zs(5, i);
                break;
              case 1:
                var u = i.stateNode;
                if (i.flags & 4 && !jt)
                  if (l === null) u.componentDidMount();
                  else {
                    var d =
                      i.elementType === i.type
                        ? l.memoizedProps
                        : Nn(i.type, l.memoizedProps);
                    u.componentDidUpdate(
                      d,
                      l.memoizedState,
                      u.__reactInternalSnapshotBeforeUpdate
                    );
                  }
                var v = i.updateQueue;
                v !== null && ov(i, v, u);
                break;
              case 3:
                var b = i.updateQueue;
                if (b !== null) {
                  if (((l = null), i.child !== null))
                    switch (i.child.tag) {
                      case 5:
                        l = i.child.stateNode;
                        break;
                      case 1:
                        l = i.child.stateNode;
                    }
                  ov(i, b, l);
                }
                break;
              case 5:
                var F = i.stateNode;
                if (l === null && i.flags & 4) {
                  l = F;
                  var A = i.memoizedProps;
                  switch (i.type) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                      A.autoFocus && l.focus();
                      break;
                    case "img":
                      A.src && (l.src = A.src);
                  }
                }
                break;
              case 6:
                break;
              case 4:
                break;
              case 12:
                break;
              case 13:
                if (i.memoizedState === null) {
                  var K = i.alternate;
                  if (K !== null) {
                    var oe = K.memoizedState;
                    if (oe !== null) {
                      var ae = oe.dehydrated;
                      ae !== null && Pa(ae);
                    }
                  }
                }
                break;
              case 19:
              case 17:
              case 21:
              case 22:
              case 23:
              case 25:
                break;
              default:
                throw Error(t(163));
            }
          jt || (i.flags & 512 && Bf(i));
        } catch (re) {
          it(i, i.return, re);
        }
      }
      if (i === r) {
        he = null;
        break;
      }
      if (((l = i.sibling), l !== null)) {
        (l.return = i.return), (he = l);
        break;
      }
      he = i.return;
    }
  }
  function og(r) {
    for (; he !== null; ) {
      var i = he;
      if (i === r) {
        he = null;
        break;
      }
      var l = i.sibling;
      if (l !== null) {
        (l.return = i.return), (he = l);
        break;
      }
      he = i.return;
    }
  }
  function ag(r) {
    for (; he !== null; ) {
      var i = he;
      try {
        switch (i.tag) {
          case 0:
          case 11:
          case 15:
            var l = i.return;
            try {
              Zs(4, i);
            } catch (A) {
              it(i, l, A);
            }
            break;
          case 1:
            var u = i.stateNode;
            if (typeof u.componentDidMount == "function") {
              var d = i.return;
              try {
                u.componentDidMount();
              } catch (A) {
                it(i, d, A);
              }
            }
            var v = i.return;
            try {
              Bf(i);
            } catch (A) {
              it(i, v, A);
            }
            break;
          case 5:
            var b = i.return;
            try {
              Bf(i);
            } catch (A) {
              it(i, b, A);
            }
        }
      } catch (A) {
        it(i, i.return, A);
      }
      if (i === r) {
        he = null;
        break;
      }
      var F = i.sibling;
      if (F !== null) {
        (F.return = i.return), (he = F);
        break;
      }
      he = i.return;
    }
  }
  var h_ = Math.ceil,
    Xs = P.ReactCurrentDispatcher,
    Wf = P.ReactCurrentOwner,
    Cn = P.ReactCurrentBatchConfig,
    Ie = 0,
    _t = null,
    ht = null,
    $t = 0,
    ln = 0,
    To = qr(0),
    St = 0,
    Za = null,
    Fi = 0,
    Ys = 0,
    qf = 0,
    Xa = null,
    Yt = null,
    Gf = 0,
    Ro = 1 / 0,
    Er = null,
    Js = !1,
    Kf = null,
    Yr = null,
    eu = !1,
    Jr = null,
    tu = 0,
    Ya = 0,
    Qf = null,
    nu = -1,
    ru = 0;
  function Bt() {
    return (Ie & 6) !== 0 ? st() : nu !== -1 ? nu : (nu = st());
  }
  function ei(r) {
    return (r.mode & 1) === 0
      ? 1
      : (Ie & 2) !== 0 && $t !== 0
      ? $t & -$t
      : ZC.transition !== null
      ? (ru === 0 && (ru = Jp()), ru)
      : ((r = He),
        r !== 0 || ((r = window.event), (r = r === void 0 ? 16 : sm(r.type))),
        r);
  }
  function jn(r, i, l, u) {
    if (50 < Ya) throw ((Ya = 0), (Qf = null), Error(t(185)));
    Ca(r, l, u),
      ((Ie & 2) === 0 || r !== _t) &&
        (r === _t && ((Ie & 2) === 0 && (Ys |= l), St === 4 && ti(r, $t)),
        Jt(r, u),
        l === 1 &&
          Ie === 0 &&
          (i.mode & 1) === 0 &&
          ((Ro = st() + 500), Rs && Kr()));
  }
  function Jt(r, i) {
    var l = r.callbackNode;
    Zb(r, i);
    var u = ds(r, r === _t ? $t : 0);
    if (u === 0)
      l !== null && gn(l), (r.callbackNode = null), (r.callbackPriority = 0);
    else if (((i = u & -u), r.callbackPriority !== i)) {
      if ((l != null && gn(l), i === 1))
        r.tag === 0 ? QC(sg.bind(null, r)) : Gm(sg.bind(null, r)),
          WC(function () {
            (Ie & 6) === 0 && Kr();
          }),
          (l = null);
      else {
        switch (em(u)) {
          case 1:
            l = Pc;
            break;
          case 4:
            l = Xp;
            break;
          case 16:
            l = ss;
            break;
          case 536870912:
            l = Yp;
            break;
          default:
            l = ss;
        }
        l = vg(l, lg.bind(null, r));
      }
      (r.callbackPriority = i), (r.callbackNode = l);
    }
  }
  function lg(r, i) {
    if (((nu = -1), (ru = 0), (Ie & 6) !== 0)) throw Error(t(327));
    var l = r.callbackNode;
    if (Fo() && r.callbackNode !== l) return null;
    var u = ds(r, r === _t ? $t : 0);
    if (u === 0) return null;
    if ((u & 30) !== 0 || (u & r.expiredLanes) !== 0 || i) i = iu(r, u);
    else {
      i = u;
      var d = Ie;
      Ie |= 2;
      var v = cg();
      (_t !== r || $t !== i) && ((Er = null), (Ro = st() + 500), Ni(r, i));
      do
        try {
          v_();
          break;
        } catch (F) {
          ug(r, F);
        }
      while (!0);
      hf(),
        (Xs.current = v),
        (Ie = d),
        ht !== null ? (i = 0) : ((_t = null), ($t = 0), (i = St));
    }
    if (i !== 0) {
      if (
        (i === 2 && ((d = kc(r)), d !== 0 && ((u = d), (i = Zf(r, d)))),
        i === 1)
      )
        throw ((l = Za), Ni(r, 0), ti(r, u), Jt(r, st()), l);
      if (i === 6) ti(r, u);
      else {
        if (
          ((d = r.current.alternate),
          (u & 30) === 0 &&
            !p_(d) &&
            ((i = iu(r, u)),
            i === 2 && ((v = kc(r)), v !== 0 && ((u = v), (i = Zf(r, v)))),
            i === 1))
        )
          throw ((l = Za), Ni(r, 0), ti(r, u), Jt(r, st()), l);
        switch (((r.finishedWork = d), (r.finishedLanes = u), i)) {
          case 0:
          case 1:
            throw Error(t(345));
          case 2:
            Mi(r, Yt, Er);
            break;
          case 3:
            if (
              (ti(r, u),
              (u & 130023424) === u && ((i = Gf + 500 - st()), 10 < i))
            ) {
              if (ds(r, 0) !== 0) break;
              if (((d = r.suspendedLanes), (d & u) !== u)) {
                Bt(), (r.pingedLanes |= r.suspendedLanes & d);
                break;
              }
              r.timeoutHandle = tf(Mi.bind(null, r, Yt, Er), i);
              break;
            }
            Mi(r, Yt, Er);
            break;
          case 4:
            if ((ti(r, u), (u & 4194240) === u)) break;
            for (i = r.eventTimes, d = -1; 0 < u; ) {
              var b = 31 - Rn(u);
              (v = 1 << b), (b = i[b]), b > d && (d = b), (u &= ~v);
            }
            if (
              ((u = d),
              (u = st() - u),
              (u =
                (120 > u
                  ? 120
                  : 480 > u
                  ? 480
                  : 1080 > u
                  ? 1080
                  : 1920 > u
                  ? 1920
                  : 3e3 > u
                  ? 3e3
                  : 4320 > u
                  ? 4320
                  : 1960 * h_(u / 1960)) - u),
              10 < u)
            ) {
              r.timeoutHandle = tf(Mi.bind(null, r, Yt, Er), u);
              break;
            }
            Mi(r, Yt, Er);
            break;
          case 5:
            Mi(r, Yt, Er);
            break;
          default:
            throw Error(t(329));
        }
      }
    }
    return Jt(r, st()), r.callbackNode === l ? lg.bind(null, r) : null;
  }
  function Zf(r, i) {
    var l = Xa;
    return (
      r.current.memoizedState.isDehydrated && (Ni(r, i).flags |= 256),
      (r = iu(r, i)),
      r !== 2 && ((i = Yt), (Yt = l), i !== null && Xf(i)),
      r
    );
  }
  function Xf(r) {
    Yt === null ? (Yt = r) : Yt.push.apply(Yt, r);
  }
  function p_(r) {
    for (var i = r; ; ) {
      if (i.flags & 16384) {
        var l = i.updateQueue;
        if (l !== null && ((l = l.stores), l !== null))
          for (var u = 0; u < l.length; u++) {
            var d = l[u],
              v = d.getSnapshot;
            d = d.value;
            try {
              if (!Fn(v(), d)) return !1;
            } catch {
              return !1;
            }
          }
      }
      if (((l = i.child), i.subtreeFlags & 16384 && l !== null))
        (l.return = i), (i = l);
      else {
        if (i === r) break;
        for (; i.sibling === null; ) {
          if (i.return === null || i.return === r) return !0;
          i = i.return;
        }
        (i.sibling.return = i.return), (i = i.sibling);
      }
    }
    return !0;
  }
  function ti(r, i) {
    for (
      i &= ~qf,
        i &= ~Ys,
        r.suspendedLanes |= i,
        r.pingedLanes &= ~i,
        r = r.expirationTimes;
      0 < i;

    ) {
      var l = 31 - Rn(i),
        u = 1 << l;
      (r[l] = -1), (i &= ~u);
    }
  }
  function sg(r) {
    if ((Ie & 6) !== 0) throw Error(t(327));
    Fo();
    var i = ds(r, 0);
    if ((i & 1) === 0) return Jt(r, st()), null;
    var l = iu(r, i);
    if (r.tag !== 0 && l === 2) {
      var u = kc(r);
      u !== 0 && ((i = u), (l = Zf(r, u)));
    }
    if (l === 1) throw ((l = Za), Ni(r, 0), ti(r, i), Jt(r, st()), l);
    if (l === 6) throw Error(t(345));
    return (
      (r.finishedWork = r.current.alternate),
      (r.finishedLanes = i),
      Mi(r, Yt, Er),
      Jt(r, st()),
      null
    );
  }
  function Yf(r, i) {
    var l = Ie;
    Ie |= 1;
    try {
      return r(i);
    } finally {
      (Ie = l), Ie === 0 && ((Ro = st() + 500), Rs && Kr());
    }
  }
  function Ii(r) {
    Jr !== null && Jr.tag === 0 && (Ie & 6) === 0 && Fo();
    var i = Ie;
    Ie |= 1;
    var l = Cn.transition,
      u = He;
    try {
      if (((Cn.transition = null), (He = 1), r)) return r();
    } finally {
      (He = u), (Cn.transition = l), (Ie = i), (Ie & 6) === 0 && Kr();
    }
  }
  function Jf() {
    (ln = To.current), Qe(To);
  }
  function Ni(r, i) {
    (r.finishedWork = null), (r.finishedLanes = 0);
    var l = r.timeoutHandle;
    if ((l !== -1 && ((r.timeoutHandle = -1), UC(l)), ht !== null))
      for (l = ht.return; l !== null; ) {
        var u = l;
        switch ((sf(u), u.tag)) {
          case 1:
            (u = u.type.childContextTypes), u != null && $s();
            break;
          case 3:
            Po(), Qe(Qt), Qe(Nt), bf();
            break;
          case 5:
            Sf(u);
            break;
          case 4:
            Po();
            break;
          case 13:
            Qe(tt);
            break;
          case 19:
            Qe(tt);
            break;
          case 10:
            pf(u.type._context);
            break;
          case 22:
          case 23:
            Jf();
        }
        l = l.return;
      }
    if (
      ((_t = r),
      (ht = r = ni(r.current, null)),
      ($t = ln = i),
      (St = 0),
      (Za = null),
      (qf = Ys = Fi = 0),
      (Yt = Xa = null),
      $i !== null)
    ) {
      for (i = 0; i < $i.length; i++)
        if (((l = $i[i]), (u = l.interleaved), u !== null)) {
          l.interleaved = null;
          var d = u.next,
            v = l.pending;
          if (v !== null) {
            var b = v.next;
            (v.next = d), (u.next = b);
          }
          l.pending = u;
        }
      $i = null;
    }
    return r;
  }
  function ug(r, i) {
    do {
      var l = ht;
      try {
        if ((hf(), (Hs.current = Ws), Bs)) {
          for (var u = nt.memoizedState; u !== null; ) {
            var d = u.queue;
            d !== null && (d.pending = null), (u = u.next);
          }
          Bs = !1;
        }
        if (
          ((Ri = 0),
          (Ct = yt = nt = null),
          (Ua = !1),
          (Wa = 0),
          (Wf.current = null),
          l === null || l.return === null)
        ) {
          (St = 1), (Za = i), (ht = null);
          break;
        }
        e: {
          var v = r,
            b = l.return,
            F = l,
            A = i;
          if (
            ((i = $t),
            (F.flags |= 32768),
            A !== null && typeof A == "object" && typeof A.then == "function")
          ) {
            var K = A,
              oe = F,
              ae = oe.tag;
            if ((oe.mode & 1) === 0 && (ae === 0 || ae === 11 || ae === 15)) {
              var re = oe.alternate;
              re
                ? ((oe.updateQueue = re.updateQueue),
                  (oe.memoizedState = re.memoizedState),
                  (oe.lanes = re.lanes))
                : ((oe.updateQueue = null), (oe.memoizedState = null));
            }
            var de = Nv(b);
            if (de !== null) {
              (de.flags &= -257),
                Mv(de, b, F, v, i),
                de.mode & 1 && Iv(v, K, i),
                (i = de),
                (A = K);
              var pe = i.updateQueue;
              if (pe === null) {
                var ve = new Set();
                ve.add(A), (i.updateQueue = ve);
              } else pe.add(A);
              break e;
            } else {
              if ((i & 1) === 0) {
                Iv(v, K, i), ed();
                break e;
              }
              A = Error(t(426));
            }
          } else if (Ye && F.mode & 1) {
            var ut = Nv(b);
            if (ut !== null) {
              (ut.flags & 65536) === 0 && (ut.flags |= 256),
                Mv(ut, b, F, v, i),
                ff(ko(A, F));
              break e;
            }
          }
          (v = A = ko(A, F)),
            St !== 4 && (St = 2),
            Xa === null ? (Xa = [v]) : Xa.push(v),
            (v = b);
          do {
            switch (v.tag) {
              case 3:
                (v.flags |= 65536), (i &= -i), (v.lanes |= i);
                var U = Rv(v, A, i);
                iv(v, U);
                break e;
              case 1:
                F = A;
                var z = v.type,
                  q = v.stateNode;
                if (
                  (v.flags & 128) === 0 &&
                  (typeof z.getDerivedStateFromError == "function" ||
                    (q !== null &&
                      typeof q.componentDidCatch == "function" &&
                      (Yr === null || !Yr.has(q))))
                ) {
                  (v.flags |= 65536), (i &= -i), (v.lanes |= i);
                  var ue = Fv(v, F, i);
                  iv(v, ue);
                  break e;
                }
            }
            v = v.return;
          } while (v !== null);
        }
        dg(l);
      } catch (ye) {
        (i = ye), ht === l && l !== null && (ht = l = l.return);
        continue;
      }
      break;
    } while (!0);
  }
  function cg() {
    var r = Xs.current;
    return (Xs.current = Ws), r === null ? Ws : r;
  }
  function ed() {
    (St === 0 || St === 3 || St === 2) && (St = 4),
      _t === null ||
        ((Fi & 268435455) === 0 && (Ys & 268435455) === 0) ||
        ti(_t, $t);
  }
  function iu(r, i) {
    var l = Ie;
    Ie |= 2;
    var u = cg();
    (_t !== r || $t !== i) && ((Er = null), Ni(r, i));
    do
      try {
        m_();
        break;
      } catch (d) {
        ug(r, d);
      }
    while (!0);
    if ((hf(), (Ie = l), (Xs.current = u), ht !== null)) throw Error(t(261));
    return (_t = null), ($t = 0), St;
  }
  function m_() {
    for (; ht !== null; ) fg(ht);
  }
  function v_() {
    for (; ht !== null && !Hb(); ) fg(ht);
  }
  function fg(r) {
    var i = mg(r.alternate, r, ln);
    (r.memoizedProps = r.pendingProps),
      i === null ? dg(r) : (ht = i),
      (Wf.current = null);
  }
  function dg(r) {
    var i = r;
    do {
      var l = i.alternate;
      if (((r = i.return), (i.flags & 32768) === 0)) {
        if (((l = s_(l, i, ln)), l !== null)) {
          ht = l;
          return;
        }
      } else {
        if (((l = u_(l, i)), l !== null)) {
          (l.flags &= 32767), (ht = l);
          return;
        }
        if (r !== null)
          (r.flags |= 32768), (r.subtreeFlags = 0), (r.deletions = null);
        else {
          (St = 6), (ht = null);
          return;
        }
      }
      if (((i = i.sibling), i !== null)) {
        ht = i;
        return;
      }
      ht = i = r;
    } while (i !== null);
    St === 0 && (St = 5);
  }
  function Mi(r, i, l) {
    var u = He,
      d = Cn.transition;
    try {
      (Cn.transition = null), (He = 1), g_(r, i, l, u);
    } finally {
      (Cn.transition = d), (He = u);
    }
    return null;
  }
  function g_(r, i, l, u) {
    do Fo();
    while (Jr !== null);
    if ((Ie & 6) !== 0) throw Error(t(327));
    l = r.finishedWork;
    var d = r.finishedLanes;
    if (l === null) return null;
    if (((r.finishedWork = null), (r.finishedLanes = 0), l === r.current))
      throw Error(t(177));
    (r.callbackNode = null), (r.callbackPriority = 0);
    var v = l.lanes | l.childLanes;
    if (
      (Xb(r, v),
      r === _t && ((ht = _t = null), ($t = 0)),
      ((l.subtreeFlags & 2064) === 0 && (l.flags & 2064) === 0) ||
        eu ||
        ((eu = !0),
        vg(ss, function () {
          return Fo(), null;
        })),
      (v = (l.flags & 15990) !== 0),
      (l.subtreeFlags & 15990) !== 0 || v)
    ) {
      (v = Cn.transition), (Cn.transition = null);
      var b = He;
      He = 1;
      var F = Ie;
      (Ie |= 4),
        (Wf.current = null),
        f_(r, l),
        ng(l, r),
        jC(Jc),
        (ms = !!Yc),
        (Jc = Yc = null),
        (r.current = l),
        d_(l),
        Bb(),
        (Ie = F),
        (He = b),
        (Cn.transition = v);
    } else r.current = l;
    if (
      (eu && ((eu = !1), (Jr = r), (tu = d)),
      (v = r.pendingLanes),
      v === 0 && (Yr = null),
      Wb(l.stateNode),
      Jt(r, st()),
      i !== null)
    )
      for (u = r.onRecoverableError, l = 0; l < i.length; l++)
        (d = i[l]), u(d.value, { componentStack: d.stack, digest: d.digest });
    if (Js) throw ((Js = !1), (r = Kf), (Kf = null), r);
    return (
      (tu & 1) !== 0 && r.tag !== 0 && Fo(),
      (v = r.pendingLanes),
      (v & 1) !== 0 ? (r === Qf ? Ya++ : ((Ya = 0), (Qf = r))) : (Ya = 0),
      Kr(),
      null
    );
  }
  function Fo() {
    if (Jr !== null) {
      var r = em(tu),
        i = Cn.transition,
        l = He;
      try {
        if (((Cn.transition = null), (He = 16 > r ? 16 : r), Jr === null))
          var u = !1;
        else {
          if (((r = Jr), (Jr = null), (tu = 0), (Ie & 6) !== 0))
            throw Error(t(331));
          var d = Ie;
          for (Ie |= 4, he = r.current; he !== null; ) {
            var v = he,
              b = v.child;
            if ((he.flags & 16) !== 0) {
              var F = v.deletions;
              if (F !== null) {
                for (var A = 0; A < F.length; A++) {
                  var K = F[A];
                  for (he = K; he !== null; ) {
                    var oe = he;
                    switch (oe.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Qa(8, oe, v);
                    }
                    var ae = oe.child;
                    if (ae !== null) (ae.return = oe), (he = ae);
                    else
                      for (; he !== null; ) {
                        oe = he;
                        var re = oe.sibling,
                          de = oe.return;
                        if ((Xv(oe), oe === K)) {
                          he = null;
                          break;
                        }
                        if (re !== null) {
                          (re.return = de), (he = re);
                          break;
                        }
                        he = de;
                      }
                  }
                }
                var pe = v.alternate;
                if (pe !== null) {
                  var ve = pe.child;
                  if (ve !== null) {
                    pe.child = null;
                    do {
                      var ut = ve.sibling;
                      (ve.sibling = null), (ve = ut);
                    } while (ve !== null);
                  }
                }
                he = v;
              }
            }
            if ((v.subtreeFlags & 2064) !== 0 && b !== null)
              (b.return = v), (he = b);
            else
              e: for (; he !== null; ) {
                if (((v = he), (v.flags & 2048) !== 0))
                  switch (v.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Qa(9, v, v.return);
                  }
                var U = v.sibling;
                if (U !== null) {
                  (U.return = v.return), (he = U);
                  break e;
                }
                he = v.return;
              }
          }
          var z = r.current;
          for (he = z; he !== null; ) {
            b = he;
            var q = b.child;
            if ((b.subtreeFlags & 2064) !== 0 && q !== null)
              (q.return = b), (he = q);
            else
              e: for (b = z; he !== null; ) {
                if (((F = he), (F.flags & 2048) !== 0))
                  try {
                    switch (F.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Zs(9, F);
                    }
                  } catch (ye) {
                    it(F, F.return, ye);
                  }
                if (F === b) {
                  he = null;
                  break e;
                }
                var ue = F.sibling;
                if (ue !== null) {
                  (ue.return = F.return), (he = ue);
                  break e;
                }
                he = F.return;
              }
          }
          if (
            ((Ie = d),
            Kr(),
            Qn && typeof Qn.onPostCommitFiberRoot == "function")
          )
            try {
              Qn.onPostCommitFiberRoot(us, r);
            } catch {}
          u = !0;
        }
        return u;
      } finally {
        (He = l), (Cn.transition = i);
      }
    }
    return !1;
  }
  function hg(r, i, l) {
    (i = ko(l, i)),
      (i = Rv(r, i, 1)),
      (r = Zr(r, i, 1)),
      (i = Bt()),
      r !== null && (Ca(r, 1, i), Jt(r, i));
  }
  function it(r, i, l) {
    if (r.tag === 3) hg(r, r, l);
    else
      for (; i !== null; ) {
        if (i.tag === 3) {
          hg(i, r, l);
          break;
        } else if (i.tag === 1) {
          var u = i.stateNode;
          if (
            typeof i.type.getDerivedStateFromError == "function" ||
            (typeof u.componentDidCatch == "function" &&
              (Yr === null || !Yr.has(u)))
          ) {
            (r = ko(l, r)),
              (r = Fv(i, r, 1)),
              (i = Zr(i, r, 1)),
              (r = Bt()),
              i !== null && (Ca(i, 1, r), Jt(i, r));
            break;
          }
        }
        i = i.return;
      }
  }
  function y_(r, i, l) {
    var u = r.pingCache;
    u !== null && u.delete(i),
      (i = Bt()),
      (r.pingedLanes |= r.suspendedLanes & l),
      _t === r &&
        ($t & l) === l &&
        (St === 4 || (St === 3 && ($t & 130023424) === $t && 500 > st() - Gf)
          ? Ni(r, 0)
          : (qf |= l)),
      Jt(r, i);
  }
  function pg(r, i) {
    i === 0 &&
      ((r.mode & 1) === 0
        ? (i = 1)
        : ((i = fs), (fs <<= 1), (fs & 130023424) === 0 && (fs = 4194304)));
    var l = Bt();
    (r = Cr(r, i)), r !== null && (Ca(r, i, l), Jt(r, l));
  }
  function S_(r) {
    var i = r.memoizedState,
      l = 0;
    i !== null && (l = i.retryLane), pg(r, l);
  }
  function w_(r, i) {
    var l = 0;
    switch (r.tag) {
      case 13:
        var u = r.stateNode,
          d = r.memoizedState;
        d !== null && (l = d.retryLane);
        break;
      case 19:
        u = r.stateNode;
        break;
      default:
        throw Error(t(314));
    }
    u !== null && u.delete(i), pg(r, l);
  }
  var mg;
  mg = function (r, i, l) {
    if (r !== null)
      if (r.memoizedProps !== i.pendingProps || Qt.current) Xt = !0;
      else {
        if ((r.lanes & l) === 0 && (i.flags & 128) === 0)
          return (Xt = !1), l_(r, i, l);
        Xt = (r.flags & 131072) !== 0;
      }
    else (Xt = !1), Ye && (i.flags & 1048576) !== 0 && Km(i, Is, i.index);
    switch (((i.lanes = 0), i.tag)) {
      case 2:
        var u = i.type;
        Ks(r, i), (r = i.pendingProps);
        var d = wo(i, Nt.current);
        Oo(i, l), (d = xf(null, i, u, r, d, l));
        var v = Ef();
        return (
          (i.flags |= 1),
          typeof d == "object" &&
          d !== null &&
          typeof d.render == "function" &&
          d.$$typeof === void 0
            ? ((i.tag = 1),
              (i.memoizedState = null),
              (i.updateQueue = null),
              Zt(u) ? ((v = !0), Ts(i)) : (v = !1),
              (i.memoizedState =
                d.state !== null && d.state !== void 0 ? d.state : null),
              gf(i),
              (d.updater = qs),
              (i.stateNode = d),
              (d._reactInternals = i),
              Rf(i, u, r, l),
              (i = Mf(null, i, u, !0, v, l)))
            : ((i.tag = 0), Ye && v && lf(i), Ht(null, i, d, l), (i = i.child)),
          i
        );
      case 16:
        u = i.elementType;
        e: {
          switch (
            (Ks(r, i),
            (r = i.pendingProps),
            (d = u._init),
            (u = d(u._payload)),
            (i.type = u),
            (d = i.tag = C_(u)),
            (r = Nn(u, r)),
            d)
          ) {
            case 0:
              i = Nf(null, i, u, r, l);
              break e;
            case 1:
              i = Hv(null, i, u, r, l);
              break e;
            case 11:
              i = Av(null, i, u, r, l);
              break e;
            case 14:
              i = jv(null, i, u, Nn(u.type, r), l);
              break e;
          }
          throw Error(t(306, u, ""));
        }
        return i;
      case 0:
        return (
          (u = i.type),
          (d = i.pendingProps),
          (d = i.elementType === u ? d : Nn(u, d)),
          Nf(r, i, u, d, l)
        );
      case 1:
        return (
          (u = i.type),
          (d = i.pendingProps),
          (d = i.elementType === u ? d : Nn(u, d)),
          Hv(r, i, u, d, l)
        );
      case 3:
        e: {
          if ((Bv(i), r === null)) throw Error(t(387));
          (u = i.pendingProps),
            (v = i.memoizedState),
            (d = v.element),
            rv(r, i),
            zs(i, u, null, l);
          var b = i.memoizedState;
          if (((u = b.element), v.isDehydrated))
            if (
              ((v = {
                element: u,
                isDehydrated: !1,
                cache: b.cache,
                pendingSuspenseBoundaries: b.pendingSuspenseBoundaries,
                transitions: b.transitions,
              }),
              (i.updateQueue.baseState = v),
              (i.memoizedState = v),
              i.flags & 256)
            ) {
              (d = ko(Error(t(423)), i)), (i = Vv(r, i, u, l, d));
              break e;
            } else if (u !== d) {
              (d = ko(Error(t(424)), i)), (i = Vv(r, i, u, l, d));
              break e;
            } else
              for (
                an = Wr(i.stateNode.containerInfo.firstChild),
                  on = i,
                  Ye = !0,
                  In = null,
                  l = tv(i, null, u, l),
                  i.child = l;
                l;

              )
                (l.flags = (l.flags & -3) | 4096), (l = l.sibling);
          else {
            if ((_o(), u === d)) {
              i = xr(r, i, l);
              break e;
            }
            Ht(r, i, u, l);
          }
          i = i.child;
        }
        return i;
      case 5:
        return (
          av(i),
          r === null && cf(i),
          (u = i.type),
          (d = i.pendingProps),
          (v = r !== null ? r.memoizedProps : null),
          (b = d.children),
          ef(u, d) ? (b = null) : v !== null && ef(u, v) && (i.flags |= 32),
          Dv(r, i),
          Ht(r, i, b, l),
          i.child
        );
      case 6:
        return r === null && cf(i), null;
      case 13:
        return Uv(r, i, l);
      case 4:
        return (
          yf(i, i.stateNode.containerInfo),
          (u = i.pendingProps),
          r === null ? (i.child = xo(i, null, u, l)) : Ht(r, i, u, l),
          i.child
        );
      case 11:
        return (
          (u = i.type),
          (d = i.pendingProps),
          (d = i.elementType === u ? d : Nn(u, d)),
          Av(r, i, u, d, l)
        );
      case 7:
        return Ht(r, i, i.pendingProps, l), i.child;
      case 8:
        return Ht(r, i, i.pendingProps.children, l), i.child;
      case 12:
        return Ht(r, i, i.pendingProps.children, l), i.child;
      case 10:
        e: {
          if (
            ((u = i.type._context),
            (d = i.pendingProps),
            (v = i.memoizedProps),
            (b = d.value),
            qe(As, u._currentValue),
            (u._currentValue = b),
            v !== null)
          )
            if (Fn(v.value, b)) {
              if (v.children === d.children && !Qt.current) {
                i = xr(r, i, l);
                break e;
              }
            } else
              for (v = i.child, v !== null && (v.return = i); v !== null; ) {
                var F = v.dependencies;
                if (F !== null) {
                  b = v.child;
                  for (var A = F.firstContext; A !== null; ) {
                    if (A.context === u) {
                      if (v.tag === 1) {
                        (A = _r(-1, l & -l)), (A.tag = 2);
                        var K = v.updateQueue;
                        if (K !== null) {
                          K = K.shared;
                          var oe = K.pending;
                          oe === null
                            ? (A.next = A)
                            : ((A.next = oe.next), (oe.next = A)),
                            (K.pending = A);
                        }
                      }
                      (v.lanes |= l),
                        (A = v.alternate),
                        A !== null && (A.lanes |= l),
                        mf(v.return, l, i),
                        (F.lanes |= l);
                      break;
                    }
                    A = A.next;
                  }
                } else if (v.tag === 10) b = v.type === i.type ? null : v.child;
                else if (v.tag === 18) {
                  if (((b = v.return), b === null)) throw Error(t(341));
                  (b.lanes |= l),
                    (F = b.alternate),
                    F !== null && (F.lanes |= l),
                    mf(b, l, i),
                    (b = v.sibling);
                } else b = v.child;
                if (b !== null) b.return = v;
                else
                  for (b = v; b !== null; ) {
                    if (b === i) {
                      b = null;
                      break;
                    }
                    if (((v = b.sibling), v !== null)) {
                      (v.return = b.return), (b = v);
                      break;
                    }
                    b = b.return;
                  }
                v = b;
              }
          Ht(r, i, d.children, l), (i = i.child);
        }
        return i;
      case 9:
        return (
          (d = i.type),
          (u = i.pendingProps.children),
          Oo(i, l),
          (d = wn(d)),
          (u = u(d)),
          (i.flags |= 1),
          Ht(r, i, u, l),
          i.child
        );
      case 14:
        return (
          (u = i.type),
          (d = Nn(u, i.pendingProps)),
          (d = Nn(u.type, d)),
          jv(r, i, u, d, l)
        );
      case 15:
        return Lv(r, i, i.type, i.pendingProps, l);
      case 17:
        return (
          (u = i.type),
          (d = i.pendingProps),
          (d = i.elementType === u ? d : Nn(u, d)),
          Ks(r, i),
          (i.tag = 1),
          Zt(u) ? ((r = !0), Ts(i)) : (r = !1),
          Oo(i, l),
          $v(i, u, d),
          Rf(i, u, d, l),
          Mf(null, i, u, !0, r, l)
        );
      case 19:
        return qv(r, i, l);
      case 22:
        return zv(r, i, l);
    }
    throw Error(t(156, i.tag));
  };
  function vg(r, i) {
    return ls(r, i);
  }
  function b_(r, i, l, u) {
    (this.tag = r),
      (this.key = l),
      (this.sibling =
        this.child =
        this.return =
        this.stateNode =
        this.type =
        this.elementType =
          null),
      (this.index = 0),
      (this.ref = null),
      (this.pendingProps = i),
      (this.dependencies =
        this.memoizedState =
        this.updateQueue =
        this.memoizedProps =
          null),
      (this.mode = u),
      (this.subtreeFlags = this.flags = 0),
      (this.deletions = null),
      (this.childLanes = this.lanes = 0),
      (this.alternate = null);
  }
  function _n(r, i, l, u) {
    return new b_(r, i, l, u);
  }
  function td(r) {
    return (r = r.prototype), !(!r || !r.isReactComponent);
  }
  function C_(r) {
    if (typeof r == "function") return td(r) ? 1 : 0;
    if (r != null) {
      if (((r = r.$$typeof), r === ee)) return 11;
      if (r === le) return 14;
    }
    return 2;
  }
  function ni(r, i) {
    var l = r.alternate;
    return (
      l === null
        ? ((l = _n(r.tag, i, r.key, r.mode)),
          (l.elementType = r.elementType),
          (l.type = r.type),
          (l.stateNode = r.stateNode),
          (l.alternate = r),
          (r.alternate = l))
        : ((l.pendingProps = i),
          (l.type = r.type),
          (l.flags = 0),
          (l.subtreeFlags = 0),
          (l.deletions = null)),
      (l.flags = r.flags & 14680064),
      (l.childLanes = r.childLanes),
      (l.lanes = r.lanes),
      (l.child = r.child),
      (l.memoizedProps = r.memoizedProps),
      (l.memoizedState = r.memoizedState),
      (l.updateQueue = r.updateQueue),
      (i = r.dependencies),
      (l.dependencies =
        i === null ? null : { lanes: i.lanes, firstContext: i.firstContext }),
      (l.sibling = r.sibling),
      (l.index = r.index),
      (l.ref = r.ref),
      l
    );
  }
  function ou(r, i, l, u, d, v) {
    var b = 2;
    if (((u = r), typeof r == "function")) td(r) && (b = 1);
    else if (typeof r == "string") b = 5;
    else
      e: switch (r) {
        case R:
          return Ai(l.children, d, v, i);
        case M:
          (b = 8), (d |= 8);
          break;
        case I:
          return (
            (r = _n(12, l, i, d | 2)), (r.elementType = I), (r.lanes = v), r
          );
        case Y:
          return (r = _n(13, l, i, d)), (r.elementType = Y), (r.lanes = v), r;
        case J:
          return (r = _n(19, l, i, d)), (r.elementType = J), (r.lanes = v), r;
        case D:
          return au(l, d, v, i);
        default:
          if (typeof r == "object" && r !== null)
            switch (r.$$typeof) {
              case L:
                b = 10;
                break e;
              case V:
                b = 9;
                break e;
              case ee:
                b = 11;
                break e;
              case le:
                b = 14;
                break e;
              case B:
                (b = 16), (u = null);
                break e;
            }
          throw Error(t(130, r == null ? r : typeof r, ""));
      }
    return (
      (i = _n(b, l, i, d)), (i.elementType = r), (i.type = u), (i.lanes = v), i
    );
  }
  function Ai(r, i, l, u) {
    return (r = _n(7, r, u, i)), (r.lanes = l), r;
  }
  function au(r, i, l, u) {
    return (
      (r = _n(22, r, u, i)),
      (r.elementType = D),
      (r.lanes = l),
      (r.stateNode = { isHidden: !1 }),
      r
    );
  }
  function nd(r, i, l) {
    return (r = _n(6, r, null, i)), (r.lanes = l), r;
  }
  function rd(r, i, l) {
    return (
      (i = _n(4, r.children !== null ? r.children : [], r.key, i)),
      (i.lanes = l),
      (i.stateNode = {
        containerInfo: r.containerInfo,
        pendingChildren: null,
        implementation: r.implementation,
      }),
      i
    );
  }
  function __(r, i, l, u, d) {
    (this.tag = i),
      (this.containerInfo = r),
      (this.finishedWork =
        this.pingCache =
        this.current =
        this.pendingChildren =
          null),
      (this.timeoutHandle = -1),
      (this.callbackNode = this.pendingContext = this.context = null),
      (this.callbackPriority = 0),
      (this.eventTimes = $c(0)),
      (this.expirationTimes = $c(-1)),
      (this.entangledLanes =
        this.finishedLanes =
        this.mutableReadLanes =
        this.expiredLanes =
        this.pingedLanes =
        this.suspendedLanes =
        this.pendingLanes =
          0),
      (this.entanglements = $c(0)),
      (this.identifierPrefix = u),
      (this.onRecoverableError = d),
      (this.mutableSourceEagerHydrationData = null);
  }
  function id(r, i, l, u, d, v, b, F, A) {
    return (
      (r = new __(r, i, l, F, A)),
      i === 1 ? ((i = 1), v === !0 && (i |= 8)) : (i = 0),
      (v = _n(3, null, null, i)),
      (r.current = v),
      (v.stateNode = r),
      (v.memoizedState = {
        element: u,
        isDehydrated: l,
        cache: null,
        transitions: null,
        pendingSuspenseBoundaries: null,
      }),
      gf(v),
      r
    );
  }
  function x_(r, i, l) {
    var u =
      3 < arguments.length && arguments[3] !== void 0 ? arguments[3] : null;
    return {
      $$typeof: N,
      key: u == null ? null : "" + u,
      children: r,
      containerInfo: i,
      implementation: l,
    };
  }
  function gg(r) {
    if (!r) return Gr;
    r = r._reactInternals;
    e: {
      if (gr(r) !== r || r.tag !== 1) throw Error(t(170));
      var i = r;
      do {
        switch (i.tag) {
          case 3:
            i = i.stateNode.context;
            break e;
          case 1:
            if (Zt(i.type)) {
              i = i.stateNode.__reactInternalMemoizedMergedChildContext;
              break e;
            }
        }
        i = i.return;
      } while (i !== null);
      throw Error(t(171));
    }
    if (r.tag === 1) {
      var l = r.type;
      if (Zt(l)) return Wm(r, l, i);
    }
    return i;
  }
  function yg(r, i, l, u, d, v, b, F, A) {
    return (
      (r = id(l, u, !0, r, d, v, b, F, A)),
      (r.context = gg(null)),
      (l = r.current),
      (u = Bt()),
      (d = ei(l)),
      (v = _r(u, d)),
      (v.callback = i ?? null),
      Zr(l, v, d),
      (r.current.lanes = d),
      Ca(r, d, u),
      Jt(r, u),
      r
    );
  }
  function lu(r, i, l, u) {
    var d = i.current,
      v = Bt(),
      b = ei(d);
    return (
      (l = gg(l)),
      i.context === null ? (i.context = l) : (i.pendingContext = l),
      (i = _r(v, b)),
      (i.payload = { element: r }),
      (u = u === void 0 ? null : u),
      u !== null && (i.callback = u),
      (r = Zr(d, i, b)),
      r !== null && (jn(r, d, b, v), Ls(r, d, b)),
      b
    );
  }
  function su(r) {
    if (((r = r.current), !r.child)) return null;
    switch (r.child.tag) {
      case 5:
        return r.child.stateNode;
      default:
        return r.child.stateNode;
    }
  }
  function Sg(r, i) {
    if (((r = r.memoizedState), r !== null && r.dehydrated !== null)) {
      var l = r.retryLane;
      r.retryLane = l !== 0 && l < i ? l : i;
    }
  }
  function od(r, i) {
    Sg(r, i), (r = r.alternate) && Sg(r, i);
  }
  function E_() {
    return null;
  }
  var wg =
    typeof reportError == "function"
      ? reportError
      : function (r) {
          console.error(r);
        };
  function ad(r) {
    this._internalRoot = r;
  }
  (uu.prototype.render = ad.prototype.render =
    function (r) {
      var i = this._internalRoot;
      if (i === null) throw Error(t(409));
      lu(r, i, null, null);
    }),
    (uu.prototype.unmount = ad.prototype.unmount =
      function () {
        var r = this._internalRoot;
        if (r !== null) {
          this._internalRoot = null;
          var i = r.containerInfo;
          Ii(function () {
            lu(null, r, null, null);
          }),
            (i[yr] = null);
        }
      });
  function uu(r) {
    this._internalRoot = r;
  }
  uu.prototype.unstable_scheduleHydration = function (r) {
    if (r) {
      var i = rm();
      r = { blockedOn: null, target: r, priority: i };
      for (var l = 0; l < Br.length && i !== 0 && i < Br[l].priority; l++);
      Br.splice(l, 0, r), l === 0 && am(r);
    }
  };
  function ld(r) {
    return !(!r || (r.nodeType !== 1 && r.nodeType !== 9 && r.nodeType !== 11));
  }
  function cu(r) {
    return !(
      !r ||
      (r.nodeType !== 1 &&
        r.nodeType !== 9 &&
        r.nodeType !== 11 &&
        (r.nodeType !== 8 || r.nodeValue !== " react-mount-point-unstable "))
    );
  }
  function bg() {}
  function O_(r, i, l, u, d) {
    if (d) {
      if (typeof u == "function") {
        var v = u;
        u = function () {
          var K = su(b);
          v.call(K);
        };
      }
      var b = yg(i, u, r, 0, null, !1, !1, "", bg);
      return (
        (r._reactRootContainer = b),
        (r[yr] = b.current),
        Aa(r.nodeType === 8 ? r.parentNode : r),
        Ii(),
        b
      );
    }
    for (; (d = r.lastChild); ) r.removeChild(d);
    if (typeof u == "function") {
      var F = u;
      u = function () {
        var K = su(A);
        F.call(K);
      };
    }
    var A = id(r, 0, !1, null, null, !1, !1, "", bg);
    return (
      (r._reactRootContainer = A),
      (r[yr] = A.current),
      Aa(r.nodeType === 8 ? r.parentNode : r),
      Ii(function () {
        lu(i, A, l, u);
      }),
      A
    );
  }
  function fu(r, i, l, u, d) {
    var v = l._reactRootContainer;
    if (v) {
      var b = v;
      if (typeof d == "function") {
        var F = d;
        d = function () {
          var A = su(b);
          F.call(A);
        };
      }
      lu(i, b, r, d);
    } else b = O_(l, i, r, d, u);
    return su(b);
  }
  (tm = function (r) {
    switch (r.tag) {
      case 3:
        var i = r.stateNode;
        if (i.current.memoizedState.isDehydrated) {
          var l = ba(i.pendingLanes);
          l !== 0 &&
            (Tc(i, l | 1),
            Jt(i, st()),
            (Ie & 6) === 0 && ((Ro = st() + 500), Kr()));
        }
        break;
      case 13:
        Ii(function () {
          var u = Cr(r, 1);
          if (u !== null) {
            var d = Bt();
            jn(u, r, 1, d);
          }
        }),
          od(r, 1);
    }
  }),
    (Rc = function (r) {
      if (r.tag === 13) {
        var i = Cr(r, 134217728);
        if (i !== null) {
          var l = Bt();
          jn(i, r, 134217728, l);
        }
        od(r, 134217728);
      }
    }),
    (nm = function (r) {
      if (r.tag === 13) {
        var i = ei(r),
          l = Cr(r, i);
        if (l !== null) {
          var u = Bt();
          jn(l, r, i, u);
        }
        od(r, i);
      }
    }),
    (rm = function () {
      return He;
    }),
    (im = function (r, i) {
      var l = He;
      try {
        return (He = r), i();
      } finally {
        He = l;
      }
    }),
    (ya = function (r, i, l) {
      switch (i) {
        case "input":
          if ((Gt(r, l), (i = l.name), l.type === "radio" && i != null)) {
            for (l = r; l.parentNode; ) l = l.parentNode;
            for (
              l = l.querySelectorAll(
                "input[name=" + JSON.stringify("" + i) + '][type="radio"]'
              ),
                i = 0;
              i < l.length;
              i++
            ) {
              var u = l[i];
              if (u !== r && u.form === r.form) {
                var d = ks(u);
                if (!d) throw Error(t(90));
                Ae(u), Gt(u, d);
              }
            }
          }
          break;
        case "textarea":
          Pt(r, l);
          break;
        case "select":
          (i = l.value), i != null && De(r, !!l.multiple, i, !1);
      }
    }),
    (Ci = Yf),
    (oo = Ii);
  var P_ = { usingClientEntryPoint: !1, Events: [za, yo, ks, Sa, bi, Yf] },
    Ja = {
      findFiberByHostInstance: Ei,
      bundleType: 0,
      version: "18.3.1",
      rendererPackageName: "react-dom",
    },
    k_ = {
      bundleType: Ja.bundleType,
      version: Ja.version,
      rendererPackageName: Ja.rendererPackageName,
      rendererConfig: Ja.rendererConfig,
      overrideHookState: null,
      overrideHookStateDeletePath: null,
      overrideHookStateRenamePath: null,
      overrideProps: null,
      overridePropsDeletePath: null,
      overridePropsRenamePath: null,
      setErrorHandler: null,
      setSuspenseHandler: null,
      scheduleUpdate: null,
      currentDispatcherRef: P.ReactCurrentDispatcher,
      findHostInstanceByFiber: function (r) {
        return (r = os(r)), r === null ? null : r.stateNode;
      },
      findFiberByHostInstance: Ja.findFiberByHostInstance || E_,
      findHostInstancesForRefresh: null,
      scheduleRefresh: null,
      scheduleRoot: null,
      setRefreshHandler: null,
      getCurrentFiber: null,
      reconcilerVersion: "18.3.1-next-f1338f8080-20240426",
    };
  if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ < "u") {
    var du = __REACT_DEVTOOLS_GLOBAL_HOOK__;
    if (!du.isDisabled && du.supportsFiber)
      try {
        (us = du.inject(k_)), (Qn = du);
      } catch {}
  }
  return (
    (en.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = P_),
    (en.createPortal = function (r, i) {
      var l =
        2 < arguments.length && arguments[2] !== void 0 ? arguments[2] : null;
      if (!ld(i)) throw Error(t(200));
      return x_(r, i, null, l);
    }),
    (en.createRoot = function (r, i) {
      if (!ld(r)) throw Error(t(299));
      var l = !1,
        u = "",
        d = wg;
      return (
        i != null &&
          (i.unstable_strictMode === !0 && (l = !0),
          i.identifierPrefix !== void 0 && (u = i.identifierPrefix),
          i.onRecoverableError !== void 0 && (d = i.onRecoverableError)),
        (i = id(r, 1, !1, null, null, l, !1, u, d)),
        (r[yr] = i.current),
        Aa(r.nodeType === 8 ? r.parentNode : r),
        new ad(i)
      );
    }),
    (en.findDOMNode = function (r) {
      if (r == null) return null;
      if (r.nodeType === 1) return r;
      var i = r._reactInternals;
      if (i === void 0)
        throw typeof r.render == "function"
          ? Error(t(188))
          : ((r = Object.keys(r).join(",")), Error(t(268, r)));
      return (r = os(i)), (r = r === null ? null : r.stateNode), r;
    }),
    (en.flushSync = function (r) {
      return Ii(r);
    }),
    (en.hydrate = function (r, i, l) {
      if (!cu(i)) throw Error(t(200));
      return fu(null, r, i, !0, l);
    }),
    (en.hydrateRoot = function (r, i, l) {
      if (!ld(r)) throw Error(t(405));
      var u = (l != null && l.hydratedSources) || null,
        d = !1,
        v = "",
        b = wg;
      if (
        (l != null &&
          (l.unstable_strictMode === !0 && (d = !0),
          l.identifierPrefix !== void 0 && (v = l.identifierPrefix),
          l.onRecoverableError !== void 0 && (b = l.onRecoverableError)),
        (i = yg(i, null, r, 1, l ?? null, d, !1, v, b)),
        (r[yr] = i.current),
        Aa(r),
        u)
      )
        for (r = 0; r < u.length; r++)
          (l = u[r]),
            (d = l._getVersion),
            (d = d(l._source)),
            i.mutableSourceEagerHydrationData == null
              ? (i.mutableSourceEagerHydrationData = [l, d])
              : i.mutableSourceEagerHydrationData.push(l, d);
      return new uu(i);
    }),
    (en.render = function (r, i, l) {
      if (!cu(i)) throw Error(t(200));
      return fu(null, r, i, !1, l);
    }),
    (en.unmountComponentAtNode = function (r) {
      if (!cu(r)) throw Error(t(40));
      return r._reactRootContainer
        ? (Ii(function () {
            fu(null, null, r, !1, function () {
              (r._reactRootContainer = null), (r[yr] = null);
            });
          }),
          !0)
        : !1;
    }),
    (en.unstable_batchedUpdates = Yf),
    (en.unstable_renderSubtreeIntoContainer = function (r, i, l, u) {
      if (!cu(l)) throw Error(t(200));
      if (r == null || r._reactInternals === void 0) throw Error(t(38));
      return fu(r, i, l, !1, u);
    }),
    (en.version = "18.3.1-next-f1338f8080-20240426"),
    en
  );
}
var Tg;
function I1() {
  if (Tg) return fd.exports;
  Tg = 1;
  function e() {
    if (
      !(
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ > "u" ||
        typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE != "function"
      )
    )
      try {
        __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(e);
      } catch (n) {
        console.error(n);
      }
  }
  return e(), (fd.exports = M_()), fd.exports;
}
var Rg;
function A_() {
  if (Rg) return pu;
  Rg = 1;
  var e = I1();
  return (pu.createRoot = e.createRoot), (pu.hydrateRoot = e.hydrateRoot), pu;
}
var j_ = A_(),
  tl = {},
  pd = { exports: {} },
  Fg;
function rc() {
  return (
    Fg ||
      ((Fg = 1),
      (function (e) {
        function n(t) {
          return t && t.__esModule ? t : { default: t };
        }
        (e.exports = n),
          (e.exports.__esModule = !0),
          (e.exports.default = e.exports);
      })(pd)),
    pd.exports
  );
}
var nl = {},
  Ig;
function L_() {
  if (Ig) return nl;
  (Ig = 1),
    Object.defineProperty(nl, "__esModule", { value: !0 }),
    (nl.default = void 0);
  var e = {
    items_per_page: "/ página",
    jump_to: "Ir a",
    jump_to_confirm: "confirmar",
    page: "Página",
    prev_page: "Página anterior",
    next_page: "Página siguiente",
    prev_5: "5 páginas previas",
    next_5: "5 páginas siguientes",
    prev_3: "3 páginas previas",
    next_3: "3 páginas siguientes",
    page_size: "tamaño de página",
  };
  return (nl.default = e), nl;
}
var rl = {},
  il = {},
  ol = {},
  md = { exports: {} },
  vd = { exports: {} },
  gd = { exports: {} },
  yd = { exports: {} },
  Ng;
function N1() {
  return (
    Ng ||
      ((Ng = 1),
      (function (e) {
        function n(t) {
          "@babel/helpers - typeof";
          return (
            (e.exports = n =
              typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
                ? function (o) {
                    return typeof o;
                  }
                : function (o) {
                    return o &&
                      typeof Symbol == "function" &&
                      o.constructor === Symbol &&
                      o !== Symbol.prototype
                      ? "symbol"
                      : typeof o;
                  }),
            (e.exports.__esModule = !0),
            (e.exports.default = e.exports),
            n(t)
          );
        }
        (e.exports = n),
          (e.exports.__esModule = !0),
          (e.exports.default = e.exports);
      })(yd)),
    yd.exports
  );
}
var Sd = { exports: {} },
  Mg;
function z_() {
  return (
    Mg ||
      ((Mg = 1),
      (function (e) {
        var n = N1().default;
        function t(o, a) {
          if (n(o) != "object" || !o) return o;
          var s = o[Symbol.toPrimitive];
          if (s !== void 0) {
            var c = s.call(o, a || "default");
            if (n(c) != "object") return c;
            throw new TypeError("@@toPrimitive must return a primitive value.");
          }
          return (a === "string" ? String : Number)(o);
        }
        (e.exports = t),
          (e.exports.__esModule = !0),
          (e.exports.default = e.exports);
      })(Sd)),
    Sd.exports
  );
}
var Ag;
function D_() {
  return (
    Ag ||
      ((Ag = 1),
      (function (e) {
        var n = N1().default,
          t = z_();
        function o(a) {
          var s = t(a, "string");
          return n(s) == "symbol" ? s : s + "";
        }
        (e.exports = o),
          (e.exports.__esModule = !0),
          (e.exports.default = e.exports);
      })(gd)),
    gd.exports
  );
}
var jg;
function H_() {
  return (
    jg ||
      ((jg = 1),
      (function (e) {
        var n = D_();
        function t(o, a, s) {
          return (
            (a = n(a)) in o
              ? Object.defineProperty(o, a, {
                  value: s,
                  enumerable: !0,
                  configurable: !0,
                  writable: !0,
                })
              : (o[a] = s),
            o
          );
        }
        (e.exports = t),
          (e.exports.__esModule = !0),
          (e.exports.default = e.exports);
      })(vd)),
    vd.exports
  );
}
var Lg;
function B_() {
  return (
    Lg ||
      ((Lg = 1),
      (function (e) {
        var n = H_();
        function t(a, s) {
          var c = Object.keys(a);
          if (Object.getOwnPropertySymbols) {
            var f = Object.getOwnPropertySymbols(a);
            s &&
              (f = f.filter(function (p) {
                return Object.getOwnPropertyDescriptor(a, p).enumerable;
              })),
              c.push.apply(c, f);
          }
          return c;
        }
        function o(a) {
          for (var s = 1; s < arguments.length; s++) {
            var c = arguments[s] != null ? arguments[s] : {};
            s % 2
              ? t(Object(c), !0).forEach(function (f) {
                  n(a, f, c[f]);
                })
              : Object.getOwnPropertyDescriptors
              ? Object.defineProperties(a, Object.getOwnPropertyDescriptors(c))
              : t(Object(c)).forEach(function (f) {
                  Object.defineProperty(
                    a,
                    f,
                    Object.getOwnPropertyDescriptor(c, f)
                  );
                });
          }
          return a;
        }
        (e.exports = o),
          (e.exports.__esModule = !0),
          (e.exports.default = e.exports);
      })(md)),
    md.exports
  );
}
var al = {},
  zg;
function V_() {
  return (
    zg ||
      ((zg = 1),
      Object.defineProperty(al, "__esModule", { value: !0 }),
      (al.commonLocale = void 0),
      (al.commonLocale = {
        yearFormat: "YYYY",
        dayFormat: "D",
        cellMeridiemFormat: "A",
        monthBeforeYear: !0,
      })),
    al
  );
}
var Dg;
function U_() {
  if (Dg) return ol;
  Dg = 1;
  var e = rc().default;
  Object.defineProperty(ol, "__esModule", { value: !0 }), (ol.default = void 0);
  var n = e(B_()),
    t = V_(),
    o = (0, n.default)(
      (0, n.default)({}, t.commonLocale),
      {},
      {
        locale: "es_ES",
        today: "Hoy",
        now: "Ahora",
        backToToday: "Volver a hoy",
        ok: "Aceptar",
        clear: "Limpiar",
        week: "Semana",
        month: "Mes",
        year: "Año",
        timeSelect: "Seleccionar hora",
        dateSelect: "Seleccionar fecha",
        monthSelect: "Elegir un mes",
        yearSelect: "Elegir un año",
        decadeSelect: "Elegir una década",
        dateFormat: "D/M/YYYY",
        dateTimeFormat: "D/M/YYYY HH:mm:ss",
        previousMonth: "Mes anterior (PageUp)",
        nextMonth: "Mes siguiente (PageDown)",
        previousYear: "Año anterior (Control + left)",
        nextYear: "Año siguiente (Control + right)",
        previousDecade: "Década anterior",
        nextDecade: "Década siguiente",
        previousCentury: "Siglo anterior",
        nextCentury: "Siglo siguiente",
      }
    );
  return (ol.default = o), ol;
}
var ll = {},
  Hg;
function M1() {
  if (Hg) return ll;
  (Hg = 1),
    Object.defineProperty(ll, "__esModule", { value: !0 }),
    (ll.default = void 0);
  const e = { placeholder: "Seleccionar hora" };
  return (ll.default = e), ll;
}
var Bg;
function A1() {
  if (Bg) return il;
  Bg = 1;
  var e = rc().default;
  Object.defineProperty(il, "__esModule", { value: !0 }), (il.default = void 0);
  var n = e(U_()),
    t = e(M1());
  const o = {
    lang: Object.assign(
      {
        placeholder: "Seleccionar fecha",
        rangePlaceholder: ["Fecha inicial", "Fecha final"],
        shortWeekDays: ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"],
        shortMonths: [
          "Ene",
          "Feb",
          "Mar",
          "Abr",
          "May",
          "Jun",
          "Jul",
          "Ago",
          "Sep",
          "Oct",
          "Nov",
          "Dic",
        ],
      },
      n.default
    ),
    timePickerLocale: Object.assign({}, t.default),
  };
  return (il.default = o), il;
}
var Vg;
function W_() {
  if (Vg) return rl;
  Vg = 1;
  var e = rc().default;
  Object.defineProperty(rl, "__esModule", { value: !0 }), (rl.default = void 0);
  var n = e(A1());
  return (rl.default = n.default), rl;
}
var Ug;
function q_() {
  if (Ug) return tl;
  Ug = 1;
  var e = rc().default;
  Object.defineProperty(tl, "__esModule", { value: !0 }), (tl.default = void 0);
  var n = e(L_()),
    t = e(W_()),
    o = e(A1()),
    a = e(M1());
  const s = "${label} no es un ${type} válido",
    c = {
      locale: "es",
      Pagination: n.default,
      DatePicker: o.default,
      TimePicker: a.default,
      Calendar: t.default,
      global: { placeholder: "Seleccione" },
      Table: {
        filterTitle: "Filtrar menú",
        filterConfirm: "Aceptar",
        filterReset: "Reiniciar",
        filterEmptyText: "Sin filtros",
        filterCheckAll: "Seleccionar todo",
        filterSearchPlaceholder: "Buscar en filtros",
        emptyText: "Sin datos",
        selectAll: "Seleccionar todo",
        selectInvert: "Invertir selección",
        selectNone: "Vacíe todo",
        selectionAll: "Seleccionar todos los datos",
        sortTitle: "Ordenar",
        expand: "Expandir fila",
        collapse: "Colapsar fila",
        triggerDesc: "Click para ordenar en orden descendente",
        triggerAsc: "Click para ordenar en orden ascendente",
        cancelSort: "Click para cancelar ordenamiento",
      },
      Tour: { Next: "Siguiente", Previous: "Anterior", Finish: "Finalizar" },
      Modal: {
        okText: "Aceptar",
        cancelText: "Cancelar",
        justOkText: "Aceptar",
      },
      Popconfirm: { okText: "Aceptar", cancelText: "Cancelar" },
      Transfer: {
        titles: ["", ""],
        searchPlaceholder: "Buscar aquí",
        itemUnit: "elemento",
        itemsUnit: "elementos",
        remove: "Eliminar",
        selectCurrent: "Seleccionar página actual",
        removeCurrent: "Eliminar página actual",
        selectAll: "Seleccionar todos los datos",
        removeAll: "Eliminar todos los datos",
        selectInvert: "Invertir página actual",
      },
      Upload: {
        uploading: "Subiendo...",
        removeFile: "Eliminar archivo",
        uploadError: "Error al subir el archivo",
        previewFile: "Vista previa",
        downloadFile: "Descargar archivo",
      },
      Empty: { description: "No hay datos" },
      Icon: { icon: "ícono" },
      Text: {
        edit: "Editar",
        copy: "Copiar",
        copied: "Copiado",
        expand: "Expandir",
      },
      Form: {
        optional: "(opcional)",
        defaultValidateMessages: {
          default: "Error de validación del campo ${label}",
          required: "Por favor, rellena ${label}",
          enum: "${label} debe ser uno de [${enum}]",
          whitespace: "${label} no puede ser un carácter en blanco",
          date: {
            format: "El formato de fecha de ${label} es inválido",
            parse: "${label} no se puede convertir a una fecha",
            invalid: "${label} es una fecha inválida",
          },
          types: {
            string: s,
            method: s,
            array: s,
            object: s,
            number: s,
            date: s,
            boolean: s,
            integer: s,
            float: s,
            regexp: s,
            email: s,
            url: s,
            hex: s,
          },
          string: {
            len: "${label} debe tener ${len} caracteres",
            min: "${label} debe tener al menos ${min} caracteres",
            max: "${label} debe tener hasta ${max} caracteres",
            range: "${label} debe tener entre ${min}-${max} caracteres",
          },
          number: {
            len: "${label} debe ser igual a ${len}",
            min: "${label} valor mínimo es ${min}",
            max: "${label} valor máximo es ${max}",
            range: "${label} debe ser entre ${min}-${max}",
          },
          array: {
            len: "Debe ser ${len} ${label}",
            min: "Al menos ${min} ${label}",
            max: "Como máximo ${max} ${label}",
            range: "El valor de ${label} debe estar entre ${min}-${max}",
          },
          pattern: {
            mismatch: "${label} no coincide con el patrón ${pattern}",
          },
        },
      },
      Image: { preview: "Previsualización" },
    };
  return (tl.default = c), tl;
}
var wd, Wg;
function G_() {
  return Wg || ((Wg = 1), (wd = q_())), wd;
}
var K_ = G_();
const Q_ = ec(K_);
var bd = { exports: {} };
/*!
	Copyright (c) 2018 Jed Watson.
	Licensed under the MIT License (MIT), see
	http://jedwatson.github.io/classnames
*/ var qg;
function Z_() {
  return (
    qg ||
      ((qg = 1),
      (function (e) {
        (function () {
          var n = {}.hasOwnProperty;
          function t() {
            for (var s = "", c = 0; c < arguments.length; c++) {
              var f = arguments[c];
              f && (s = a(s, o(f)));
            }
            return s;
          }
          function o(s) {
            if (typeof s == "string" || typeof s == "number") return s;
            if (typeof s != "object") return "";
            if (Array.isArray(s)) return t.apply(null, s);
            if (
              s.toString !== Object.prototype.toString &&
              !s.toString.toString().includes("[native code]")
            )
              return s.toString();
            var c = "";
            for (var f in s) n.call(s, f) && s[f] && (c = a(c, f));
            return c;
          }
          function a(s, c) {
            return c ? (s ? s + " " + c : s + c) : s;
          }
          e.exports
            ? ((t.default = t), (e.exports = t))
            : (window.classNames = t);
        })();
      })(bd)),
    bd.exports
  );
}
var X_ = Z_();
const be = ec(X_);
function Ze() {
  return (
    (Ze = Object.assign
      ? Object.assign.bind()
      : function (e) {
          for (var n = 1; n < arguments.length; n++) {
            var t = arguments[n];
            for (var o in t) ({}).hasOwnProperty.call(t, o) && (e[o] = t[o]);
          }
          return e;
        }),
    Ze.apply(null, arguments)
  );
}
function xe(e) {
  "@babel/helpers - typeof";
  return (
    (xe =
      typeof Symbol == "function" && typeof Symbol.iterator == "symbol"
        ? function (n) {
            return typeof n;
          }
        : function (n) {
            return n &&
              typeof Symbol == "function" &&
              n.constructor === Symbol &&
              n !== Symbol.prototype
              ? "symbol"
              : typeof n;
          }),
    xe(e)
  );
}
var Y_ = Symbol.for("react.element"),
  J_ = Symbol.for("react.transitional.element"),
  ex = Symbol.for("react.fragment");
function j1(e) {
  return (
    e &&
    xe(e) === "object" &&
    (e.$$typeof === Y_ || e.$$typeof === J_) &&
    e.type === ex
  );
}
function hh(e) {
  var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
    t = [];
  return (
    ne.Children.forEach(e, function (o) {
      (o == null && !n.keepEmpty) ||
        (Array.isArray(o)
          ? (t = t.concat(hh(o)))
          : j1(o) && o.props
          ? (t = t.concat(hh(o.props.children, n)))
          : t.push(o));
    }),
    t
  );
}
var ph = {},
  tx = function (n) {};
function nx(e, n) {}
function rx(e, n) {}
function ix() {
  ph = {};
}
function L1(e, n, t) {
  !n && !ph[t] && (e(!1, t), (ph[t] = !0));
}
function hn(e, n) {
  L1(nx, e, n);
}
function ox(e, n) {
  L1(rx, e, n);
}
hn.preMessage = tx;
hn.resetWarned = ix;
hn.noteOnce = ox;
function ax(e, n) {
  if (xe(e) != "object" || !e) return e;
  var t = e[Symbol.toPrimitive];
  if (t !== void 0) {
    var o = t.call(e, n);
    if (xe(o) != "object") return o;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (n === "string" ? String : Number)(e);
}
function z1(e) {
  var n = ax(e, "string");
  return xe(n) == "symbol" ? n : n + "";
}
function W(e, n, t) {
  return (
    (n = z1(n)) in e
      ? Object.defineProperty(e, n, {
          value: t,
          enumerable: !0,
          configurable: !0,
          writable: !0,
        })
      : (e[n] = t),
    e
  );
}
function Gg(e, n) {
  var t = Object.keys(e);
  if (Object.getOwnPropertySymbols) {
    var o = Object.getOwnPropertySymbols(e);
    n &&
      (o = o.filter(function (a) {
        return Object.getOwnPropertyDescriptor(e, a).enumerable;
      })),
      t.push.apply(t, o);
  }
  return t;
}
function Z(e) {
  for (var n = 1; n < arguments.length; n++) {
    var t = arguments[n] != null ? arguments[n] : {};
    n % 2
      ? Gg(Object(t), !0).forEach(function (o) {
          W(e, o, t[o]);
        })
      : Object.getOwnPropertyDescriptors
      ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t))
      : Gg(Object(t)).forEach(function (o) {
          Object.defineProperty(e, o, Object.getOwnPropertyDescriptor(t, o));
        });
  }
  return e;
}
var ic = I1();
const mh = ec(ic),
  lx = F1({ __proto__: null, default: mh }, [ic]);
function Kg(e) {
  return e instanceof HTMLElement || e instanceof SVGElement;
}
function sx(e) {
  return e && xe(e) === "object" && Kg(e.nativeElement)
    ? e.nativeElement
    : Kg(e)
    ? e
    : null;
}
function ux(e) {
  var n = sx(e);
  if (n) return n;
  if (e instanceof ne.Component) {
    var t;
    return (t = mh.findDOMNode) === null || t === void 0
      ? void 0
      : t.call(mh, e);
  }
  return null;
}
var Cd = { exports: {} },
  ze = {};
/**
 * @license React
 * react-is.production.min.js
 *
 * Copyright (c) Facebook, Inc. and its affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */ var Qg;
function cx() {
  if (Qg) return ze;
  Qg = 1;
  var e = Symbol.for("react.element"),
    n = Symbol.for("react.portal"),
    t = Symbol.for("react.fragment"),
    o = Symbol.for("react.strict_mode"),
    a = Symbol.for("react.profiler"),
    s = Symbol.for("react.provider"),
    c = Symbol.for("react.context"),
    f = Symbol.for("react.server_context"),
    p = Symbol.for("react.forward_ref"),
    h = Symbol.for("react.suspense"),
    m = Symbol.for("react.suspense_list"),
    S = Symbol.for("react.memo"),
    g = Symbol.for("react.lazy"),
    x = Symbol.for("react.offscreen"),
    _;
  _ = Symbol.for("react.module.reference");
  function C(y) {
    if (typeof y == "object" && y !== null) {
      var O = y.$$typeof;
      switch (O) {
        case e:
          switch (((y = y.type), y)) {
            case t:
            case a:
            case o:
            case h:
            case m:
              return y;
            default:
              switch (((y = y && y.$$typeof), y)) {
                case f:
                case c:
                case p:
                case g:
                case S:
                case s:
                  return y;
                default:
                  return O;
              }
          }
        case n:
          return O;
      }
    }
  }
  return (
    (ze.ContextConsumer = c),
    (ze.ContextProvider = s),
    (ze.Element = e),
    (ze.ForwardRef = p),
    (ze.Fragment = t),
    (ze.Lazy = g),
    (ze.Memo = S),
    (ze.Portal = n),
    (ze.Profiler = a),
    (ze.StrictMode = o),
    (ze.Suspense = h),
    (ze.SuspenseList = m),
    (ze.isAsyncMode = function () {
      return !1;
    }),
    (ze.isConcurrentMode = function () {
      return !1;
    }),
    (ze.isContextConsumer = function (y) {
      return C(y) === c;
    }),
    (ze.isContextProvider = function (y) {
      return C(y) === s;
    }),
    (ze.isElement = function (y) {
      return typeof y == "object" && y !== null && y.$$typeof === e;
    }),
    (ze.isForwardRef = function (y) {
      return C(y) === p;
    }),
    (ze.isFragment = function (y) {
      return C(y) === t;
    }),
    (ze.isLazy = function (y) {
      return C(y) === g;
    }),
    (ze.isMemo = function (y) {
      return C(y) === S;
    }),
    (ze.isPortal = function (y) {
      return C(y) === n;
    }),
    (ze.isProfiler = function (y) {
      return C(y) === a;
    }),
    (ze.isStrictMode = function (y) {
      return C(y) === o;
    }),
    (ze.isSuspense = function (y) {
      return C(y) === h;
    }),
    (ze.isSuspenseList = function (y) {
      return C(y) === m;
    }),
    (ze.isValidElementType = function (y) {
      return (
        typeof y == "string" ||
        typeof y == "function" ||
        y === t ||
        y === a ||
        y === o ||
        y === h ||
        y === m ||
        y === x ||
        (typeof y == "object" &&
          y !== null &&
          (y.$$typeof === g ||
            y.$$typeof === S ||
            y.$$typeof === s ||
            y.$$typeof === c ||
            y.$$typeof === p ||
            y.$$typeof === _ ||
            y.getModuleId !== void 0))
      );
    }),
    (ze.typeOf = C),
    ze
  );
}
var Zg;
function fx() {
  return Zg || ((Zg = 1), (Cd.exports = cx())), Cd.exports;
}
var _d = fx();
function yp(e, n, t) {
  var o = w.useRef({});
  return (
    (!("value" in o.current) || t(o.current.condition, n)) &&
      ((o.current.value = e()), (o.current.condition = n)),
    o.current.value
  );
}
var dx = Number(w.version.split(".")[0]),
  D1 = function (n, t) {
    typeof n == "function"
      ? n(t)
      : xe(n) === "object" && n && "current" in n && (n.current = t);
  },
  Sp = function () {
    for (var n = arguments.length, t = new Array(n), o = 0; o < n; o++)
      t[o] = arguments[o];
    var a = t.filter(Boolean);
    return a.length <= 1
      ? a[0]
      : function (s) {
          t.forEach(function (c) {
            D1(c, s);
          });
        };
  },
  wp = function () {
    for (var n = arguments.length, t = new Array(n), o = 0; o < n; o++)
      t[o] = arguments[o];
    return yp(
      function () {
        return Sp.apply(void 0, t);
      },
      t,
      function (a, s) {
        return (
          a.length !== s.length ||
          a.every(function (c, f) {
            return c !== s[f];
          })
        );
      }
    );
  },
  bp = function (n) {
    var t, o;
    if (!n) return !1;
    if (H1(n) && dx >= 19) return !0;
    var a = _d.isMemo(n) ? n.type.type : n.type;
    return !(
      (typeof a == "function" &&
        !((t = a.prototype) !== null && t !== void 0 && t.render) &&
        a.$$typeof !== _d.ForwardRef) ||
      (typeof n == "function" &&
        !((o = n.prototype) !== null && o !== void 0 && o.render) &&
        n.$$typeof !== _d.ForwardRef)
    );
  };
function H1(e) {
  return w.isValidElement(e) && !j1(e);
}
var B1 = function (n) {
  if (n && H1(n)) {
    var t = n;
    return t.props.propertyIsEnumerable("ref") ? t.props.ref : t.ref;
  }
  return null;
};
function Rt(e, n) {
  if (!(e instanceof n))
    throw new TypeError("Cannot call a class as a function");
}
function Xg(e, n) {
  for (var t = 0; t < n.length; t++) {
    var o = n[t];
    (o.enumerable = o.enumerable || !1),
      (o.configurable = !0),
      "value" in o && (o.writable = !0),
      Object.defineProperty(e, z1(o.key), o);
  }
}
function Ft(e, n, t) {
  return (
    n && Xg(e.prototype, n),
    t && Xg(e, t),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    e
  );
}
function Cl(e, n) {
  return (
    (Cl = Object.setPrototypeOf
      ? Object.setPrototypeOf.bind()
      : function (t, o) {
          return (t.__proto__ = o), t;
        }),
    Cl(e, n)
  );
}
function eo(e, n) {
  if (typeof n != "function" && n !== null)
    throw new TypeError("Super expression must either be null or a function");
  (e.prototype = Object.create(n && n.prototype, {
    constructor: { value: e, writable: !0, configurable: !0 },
  })),
    Object.defineProperty(e, "prototype", { writable: !1 }),
    n && Cl(e, n);
}
function _l(e) {
  return (
    (_l = Object.setPrototypeOf
      ? Object.getPrototypeOf.bind()
      : function (n) {
          return n.__proto__ || Object.getPrototypeOf(n);
        }),
    _l(e)
  );
}
function Cp() {
  try {
    var e = !Boolean.prototype.valueOf.call(
      Reflect.construct(Boolean, [], function () {})
    );
  } catch {}
  return (Cp = function () {
    return !!e;
  })();
}
function Pe(e) {
  if (e === void 0)
    throw new ReferenceError(
      "this hasn't been initialised - super() hasn't been called"
    );
  return e;
}
function hx(e, n) {
  if (n && (xe(n) == "object" || typeof n == "function")) return n;
  if (n !== void 0)
    throw new TypeError(
      "Derived constructors may only return object or undefined"
    );
  return Pe(e);
}
function to(e) {
  var n = Cp();
  return function () {
    var t,
      o = _l(e);
    if (n) {
      var a = _l(this).constructor;
      t = Reflect.construct(o, arguments, a);
    } else t = o.apply(this, arguments);
    return hx(this, t);
  };
}
function vh(e, n) {
  (n == null || n > e.length) && (n = e.length);
  for (var t = 0, o = Array(n); t < n; t++) o[t] = e[t];
  return o;
}
function px(e) {
  if (Array.isArray(e)) return vh(e);
}
function V1(e) {
  if (
    (typeof Symbol < "u" && e[Symbol.iterator] != null) ||
    e["@@iterator"] != null
  )
    return Array.from(e);
}
function _p(e, n) {
  if (e) {
    if (typeof e == "string") return vh(e, n);
    var t = {}.toString.call(e).slice(8, -1);
    return (
      t === "Object" && e.constructor && (t = e.constructor.name),
      t === "Map" || t === "Set"
        ? Array.from(e)
        : t === "Arguments" ||
          /^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(t)
        ? vh(e, n)
        : void 0
    );
  }
}
function mx() {
  throw new TypeError(`Invalid attempt to spread non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function ge(e) {
  return px(e) || V1(e) || _p(e) || mx();
}
var U1 = function (n) {
    return +setTimeout(n, 16);
  },
  W1 = function (n) {
    return clearTimeout(n);
  };
typeof window < "u" &&
  "requestAnimationFrame" in window &&
  ((U1 = function (n) {
    return window.requestAnimationFrame(n);
  }),
  (W1 = function (n) {
    return window.cancelAnimationFrame(n);
  }));
var Yg = 0,
  xp = new Map();
function q1(e) {
  xp.delete(e);
}
var Qi = function (n) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 1;
  Yg += 1;
  var o = Yg;
  function a(s) {
    if (s === 0) q1(o), n();
    else {
      var c = U1(function () {
        a(s - 1);
      });
      xp.set(o, c);
    }
  }
  return a(t), o;
};
Qi.cancel = function (e) {
  var n = xp.get(e);
  return q1(e), W1(n);
};
function G1(e) {
  if (Array.isArray(e)) return e;
}
function vx(e, n) {
  var t =
    e == null
      ? null
      : (typeof Symbol < "u" && e[Symbol.iterator]) || e["@@iterator"];
  if (t != null) {
    var o,
      a,
      s,
      c,
      f = [],
      p = !0,
      h = !1;
    try {
      if (((s = (t = t.call(e)).next), n === 0)) {
        if (Object(t) !== t) return;
        p = !1;
      } else
        for (
          ;
          !(p = (o = s.call(t)).done) && (f.push(o.value), f.length !== n);
          p = !0
        );
    } catch (m) {
      (h = !0), (a = m);
    } finally {
      try {
        if (!p && t.return != null && ((c = t.return()), Object(c) !== c))
          return;
      } finally {
        if (h) throw a;
      }
    }
    return f;
  }
}
function K1() {
  throw new TypeError(`Invalid attempt to destructure non-iterable instance.
In order to be iterable, non-array objects must have a [Symbol.iterator]() method.`);
}
function me(e, n) {
  return G1(e) || vx(e, n) || _p(e, n) || K1();
}
function xl(e) {
  for (var n = 0, t, o = 0, a = e.length; a >= 4; ++o, a -= 4)
    (t =
      (e.charCodeAt(o) & 255) |
      ((e.charCodeAt(++o) & 255) << 8) |
      ((e.charCodeAt(++o) & 255) << 16) |
      ((e.charCodeAt(++o) & 255) << 24)),
      (t = (t & 65535) * 1540483477 + (((t >>> 16) * 59797) << 16)),
      (t ^= t >>> 24),
      (n =
        ((t & 65535) * 1540483477 + (((t >>> 16) * 59797) << 16)) ^
        ((n & 65535) * 1540483477 + (((n >>> 16) * 59797) << 16)));
  switch (a) {
    case 3:
      n ^= (e.charCodeAt(o + 2) & 255) << 16;
    case 2:
      n ^= (e.charCodeAt(o + 1) & 255) << 8;
    case 1:
      (n ^= e.charCodeAt(o) & 255),
        (n = (n & 65535) * 1540483477 + (((n >>> 16) * 59797) << 16));
  }
  return (
    (n ^= n >>> 13),
    (n = (n & 65535) * 1540483477 + (((n >>> 16) * 59797) << 16)),
    ((n ^ (n >>> 15)) >>> 0).toString(36)
  );
}
function nn() {
  return !!(
    typeof window < "u" &&
    window.document &&
    window.document.createElement
  );
}
function gh(e, n) {
  if (!e) return !1;
  if (e.contains) return e.contains(n);
  for (var t = n; t; ) {
    if (t === e) return !0;
    t = t.parentNode;
  }
  return !1;
}
var Jg = "data-rc-order",
  e0 = "data-rc-priority",
  gx = "rc-util-key",
  yh = new Map();
function Q1() {
  var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {},
    n = e.mark;
  return n ? (n.startsWith("data-") ? n : "data-".concat(n)) : gx;
}
function oc(e) {
  if (e.attachTo) return e.attachTo;
  var n = document.querySelector("head");
  return n || document.body;
}
function yx(e) {
  return e === "queue" ? "prependQueue" : e ? "prepend" : "append";
}
function Ep(e) {
  return Array.from((yh.get(e) || e).children).filter(function (n) {
    return n.tagName === "STYLE";
  });
}
function Z1(e) {
  var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {};
  if (!nn()) return null;
  var t = n.csp,
    o = n.prepend,
    a = n.priority,
    s = a === void 0 ? 0 : a,
    c = yx(o),
    f = c === "prependQueue",
    p = document.createElement("style");
  p.setAttribute(Jg, c),
    f && s && p.setAttribute(e0, "".concat(s)),
    t != null && t.nonce && (p.nonce = t == null ? void 0 : t.nonce),
    (p.innerHTML = e);
  var h = oc(n),
    m = h.firstChild;
  if (o) {
    if (f) {
      var S = (n.styles || Ep(h)).filter(function (g) {
        if (!["prepend", "prependQueue"].includes(g.getAttribute(Jg)))
          return !1;
        var x = Number(g.getAttribute(e0) || 0);
        return s >= x;
      });
      if (S.length) return h.insertBefore(p, S[S.length - 1].nextSibling), p;
    }
    h.insertBefore(p, m);
  } else h.appendChild(p);
  return p;
}
function X1(e) {
  var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
    t = oc(n);
  return (n.styles || Ep(t)).find(function (o) {
    return o.getAttribute(Q1(n)) === e;
  });
}
function El(e) {
  var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
    t = X1(e, n);
  if (t) {
    var o = oc(n);
    o.removeChild(t);
  }
}
function Sx(e, n) {
  var t = yh.get(e);
  if (!t || !gh(document, t)) {
    var o = Z1("", n),
      a = o.parentNode;
    yh.set(e, a), e.removeChild(o);
  }
}
function Rr(e, n) {
  var t = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {},
    o = oc(t),
    a = Ep(o),
    s = Z(Z({}, t), {}, { styles: a });
  Sx(o, s);
  var c = X1(n, s);
  if (c) {
    var f, p;
    if (
      (f = s.csp) !== null &&
      f !== void 0 &&
      f.nonce &&
      c.nonce !== ((p = s.csp) === null || p === void 0 ? void 0 : p.nonce)
    ) {
      var h;
      c.nonce = (h = s.csp) === null || h === void 0 ? void 0 : h.nonce;
    }
    return c.innerHTML !== e && (c.innerHTML = e), c;
  }
  var m = Z1(e, s);
  return m.setAttribute(Q1(s), n), m;
}
function wx(e, n) {
  if (e == null) return {};
  var t = {};
  for (var o in e)
    if ({}.hasOwnProperty.call(e, o)) {
      if (n.indexOf(o) !== -1) continue;
      t[o] = e[o];
    }
  return t;
}
function kn(e, n) {
  if (e == null) return {};
  var t,
    o,
    a = wx(e, n);
  if (Object.getOwnPropertySymbols) {
    var s = Object.getOwnPropertySymbols(e);
    for (o = 0; o < s.length; o++)
      (t = s[o]),
        n.indexOf(t) === -1 &&
          {}.propertyIsEnumerable.call(e, t) &&
          (a[t] = e[t]);
  }
  return a;
}
function Sh(e, n) {
  var t = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1,
    o = new Set();
  function a(s, c) {
    var f = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : 1,
      p = o.has(s);
    if ((hn(!p, "Warning: There may be circular references"), p)) return !1;
    if (s === c) return !0;
    if (t && f > 1) return !1;
    o.add(s);
    var h = f + 1;
    if (Array.isArray(s)) {
      if (!Array.isArray(c) || s.length !== c.length) return !1;
      for (var m = 0; m < s.length; m++) if (!a(s[m], c[m], h)) return !1;
      return !0;
    }
    if (s && c && xe(s) === "object" && xe(c) === "object") {
      var S = Object.keys(s);
      return S.length !== Object.keys(c).length
        ? !1
        : S.every(function (g) {
            return a(s[g], c[g], h);
          });
    }
    return !1;
  }
  return a(e, n);
}
var bx = "%";
function wh(e) {
  return e.join(bx);
}
var Cx = (function () {
    function e(n) {
      Rt(this, e),
        W(this, "instanceId", void 0),
        W(this, "cache", new Map()),
        (this.instanceId = n);
    }
    return (
      Ft(e, [
        {
          key: "get",
          value: function (t) {
            return this.opGet(wh(t));
          },
        },
        {
          key: "opGet",
          value: function (t) {
            return this.cache.get(t) || null;
          },
        },
        {
          key: "update",
          value: function (t, o) {
            return this.opUpdate(wh(t), o);
          },
        },
        {
          key: "opUpdate",
          value: function (t, o) {
            var a = this.cache.get(t),
              s = o(a);
            s === null ? this.cache.delete(t) : this.cache.set(t, s);
          },
        },
      ]),
      e
    );
  })(),
  ta = "data-token-hash",
  Un = "data-css-hash",
  hi = "__cssinjs_instance__";
function _x() {
  var e = Math.random().toString(12).slice(2);
  if (typeof document < "u" && document.head && document.body) {
    var n = document.body.querySelectorAll("style[".concat(Un, "]")) || [],
      t = document.head.firstChild;
    Array.from(n).forEach(function (a) {
      (a[hi] = a[hi] || e), a[hi] === e && document.head.insertBefore(a, t);
    });
    var o = {};
    Array.from(document.querySelectorAll("style[".concat(Un, "]"))).forEach(
      function (a) {
        var s = a.getAttribute(Un);
        if (o[s]) {
          if (a[hi] === e) {
            var c;
            (c = a.parentNode) === null || c === void 0 || c.removeChild(a);
          }
        } else o[s] = !0;
      }
    );
  }
  return new Cx(e);
}
var Ul = w.createContext({
  hashPriority: "low",
  cache: _x(),
  defaultCache: !0,
});
function xx(e, n) {
  if (e.length !== n.length) return !1;
  for (var t = 0; t < e.length; t++) if (e[t] !== n[t]) return !1;
  return !0;
}
var Op = (function () {
  function e() {
    Rt(this, e),
      W(this, "cache", void 0),
      W(this, "keys", void 0),
      W(this, "cacheCallTimes", void 0),
      (this.cache = new Map()),
      (this.keys = []),
      (this.cacheCallTimes = 0);
  }
  return (
    Ft(e, [
      {
        key: "size",
        value: function () {
          return this.keys.length;
        },
      },
      {
        key: "internalGet",
        value: function (t) {
          var o,
            a,
            s =
              arguments.length > 1 && arguments[1] !== void 0
                ? arguments[1]
                : !1,
            c = { map: this.cache };
          return (
            t.forEach(function (f) {
              if (!c) c = void 0;
              else {
                var p;
                c =
                  (p = c) === null ||
                  p === void 0 ||
                  (p = p.map) === null ||
                  p === void 0
                    ? void 0
                    : p.get(f);
              }
            }),
            (o = c) !== null &&
              o !== void 0 &&
              o.value &&
              s &&
              (c.value[1] = this.cacheCallTimes++),
            (a = c) === null || a === void 0 ? void 0 : a.value
          );
        },
      },
      {
        key: "get",
        value: function (t) {
          var o;
          return (o = this.internalGet(t, !0)) === null || o === void 0
            ? void 0
            : o[0];
        },
      },
      {
        key: "has",
        value: function (t) {
          return !!this.internalGet(t);
        },
      },
      {
        key: "set",
        value: function (t, o) {
          var a = this;
          if (!this.has(t)) {
            if (this.size() + 1 > e.MAX_CACHE_SIZE + e.MAX_CACHE_OFFSET) {
              var s = this.keys.reduce(
                  function (h, m) {
                    var S = me(h, 2),
                      g = S[1];
                    return a.internalGet(m)[1] < g
                      ? [m, a.internalGet(m)[1]]
                      : h;
                  },
                  [this.keys[0], this.cacheCallTimes]
                ),
                c = me(s, 1),
                f = c[0];
              this.delete(f);
            }
            this.keys.push(t);
          }
          var p = this.cache;
          t.forEach(function (h, m) {
            if (m === t.length - 1)
              p.set(h, { value: [o, a.cacheCallTimes++] });
            else {
              var S = p.get(h);
              S ? S.map || (S.map = new Map()) : p.set(h, { map: new Map() }),
                (p = p.get(h).map);
            }
          });
        },
      },
      {
        key: "deleteByPath",
        value: function (t, o) {
          var a = t.get(o[0]);
          if (o.length === 1) {
            var s;
            return (
              a.map ? t.set(o[0], { map: a.map }) : t.delete(o[0]),
              (s = a.value) === null || s === void 0 ? void 0 : s[0]
            );
          }
          var c = this.deleteByPath(a.map, o.slice(1));
          return (!a.map || a.map.size === 0) && !a.value && t.delete(o[0]), c;
        },
      },
      {
        key: "delete",
        value: function (t) {
          if (this.has(t))
            return (
              (this.keys = this.keys.filter(function (o) {
                return !xx(o, t);
              })),
              this.deleteByPath(this.cache, t)
            );
        },
      },
    ]),
    e
  );
})();
W(Op, "MAX_CACHE_SIZE", 20);
W(Op, "MAX_CACHE_OFFSET", 5);
var t0 = 0,
  Y1 = (function () {
    function e(n) {
      Rt(this, e),
        W(this, "derivatives", void 0),
        W(this, "id", void 0),
        (this.derivatives = Array.isArray(n) ? n : [n]),
        (this.id = t0),
        n.length === 0 && (n.length > 0, void 0),
        (t0 += 1);
    }
    return (
      Ft(e, [
        {
          key: "getDerivativeToken",
          value: function (t) {
            return this.derivatives.reduce(function (o, a) {
              return a(t, o);
            }, void 0);
          },
        },
      ]),
      e
    );
  })(),
  xd = new Op();
function bh(e) {
  var n = Array.isArray(e) ? e : [e];
  return xd.has(n) || xd.set(n, new Y1(n)), xd.get(n);
}
var Ex = new WeakMap(),
  Ed = {};
function Ox(e, n) {
  for (var t = Ex, o = 0; o < n.length; o += 1) {
    var a = n[o];
    t.has(a) || t.set(a, new WeakMap()), (t = t.get(a));
  }
  return t.has(Ed) || t.set(Ed, e()), t.get(Ed);
}
var n0 = new WeakMap();
function vl(e) {
  var n = n0.get(e) || "";
  return (
    n ||
      (Object.keys(e).forEach(function (t) {
        var o = e[t];
        (n += t),
          o instanceof Y1
            ? (n += o.id)
            : o && xe(o) === "object"
            ? (n += vl(o))
            : (n += o);
      }),
      (n = xl(n)),
      n0.set(e, n)),
    n
  );
}
function r0(e, n) {
  return xl("".concat(n, "_").concat(vl(e)));
}
var Ch = nn();
function $e(e) {
  return typeof e == "number" ? "".concat(e, "px") : e;
}
function zu(e, n, t) {
  var o,
    a = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : {},
    s = arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : !1;
  if (s) return e;
  var c = Z(Z({}, a), {}, ((o = {}), W(o, ta, n), W(o, Un, t), o)),
    f = Object.keys(c)
      .map(function (p) {
        var h = c[p];
        return h ? "".concat(p, '="').concat(h, '"') : null;
      })
      .filter(function (p) {
        return p;
      })
      .join(" ");
  return "<style ".concat(f, ">").concat(e, "</style>");
}
var ku = function (n) {
    var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "";
    return "--"
      .concat(t ? "".concat(t, "-") : "")
      .concat(n)
      .replace(/([a-z0-9])([A-Z])/g, "$1-$2")
      .replace(/([A-Z]+)([A-Z][a-z0-9]+)/g, "$1-$2")
      .replace(/([a-z])([A-Z0-9])/g, "$1-$2")
      .toLowerCase();
  },
  Px = function (n, t, o) {
    return Object.keys(n).length
      ? "."
          .concat(t)
          .concat(o != null && o.scope ? ".".concat(o.scope) : "", "{")
          .concat(
            Object.entries(n)
              .map(function (a) {
                var s = me(a, 2),
                  c = s[0],
                  f = s[1];
                return "".concat(c, ":").concat(f, ";");
              })
              .join(""),
            "}"
          )
      : "";
  },
  J1 = function (n, t, o) {
    var a = {},
      s = {};
    return (
      Object.entries(n).forEach(function (c) {
        var f,
          p,
          h = me(c, 2),
          m = h[0],
          S = h[1];
        if (o != null && (f = o.preserve) !== null && f !== void 0 && f[m])
          s[m] = S;
        else if (
          (typeof S == "string" || typeof S == "number") &&
          !(o != null && (p = o.ignore) !== null && p !== void 0 && p[m])
        ) {
          var g,
            x = ku(m, o == null ? void 0 : o.prefix);
          (a[x] =
            typeof S == "number" &&
            !(o != null && (g = o.unitless) !== null && g !== void 0 && g[m])
              ? "".concat(S, "px")
              : String(S)),
            (s[m] = "var(".concat(x, ")"));
        }
      }),
      [s, Px(a, t, { scope: o == null ? void 0 : o.scope })]
    );
  },
  i0 = nn() ? w.useLayoutEffect : w.useEffect,
  Du = function (n, t) {
    var o = w.useRef(!0);
    i0(function () {
      return n(o.current);
    }, t),
      i0(function () {
        return (
          (o.current = !1),
          function () {
            o.current = !0;
          }
        );
      }, []);
  },
  kx = Z({}, nc),
  o0 = kx.useInsertionEffect,
  $x = function (n, t, o) {
    w.useMemo(n, o),
      Du(function () {
        return t(!0);
      }, o);
  },
  Tx = o0
    ? function (e, n, t) {
        return o0(function () {
          return e(), n();
        }, t);
      }
    : $x,
  Rx = Z({}, nc),
  Fx = Rx.useInsertionEffect,
  Ix = function (n) {
    var t = [],
      o = !1;
    function a(s) {
      o || t.push(s);
    }
    return (
      w.useEffect(function () {
        return (
          (o = !1),
          function () {
            (o = !0),
              t.length &&
                t.forEach(function (s) {
                  return s();
                });
          }
        );
      }, n),
      a
    );
  },
  Nx = function () {
    return function (n) {
      n();
    };
  },
  Mx = typeof Fx < "u" ? Ix : Nx;
function Pp(e, n, t, o, a) {
  var s = w.useContext(Ul),
    c = s.cache,
    f = [e].concat(ge(n)),
    p = wh(f),
    h = Mx([p]),
    m = function (_) {
      c.opUpdate(p, function (C) {
        var y = C || [void 0, void 0],
          O = me(y, 2),
          E = O[0],
          k = E === void 0 ? 0 : E,
          P = O[1],
          T = P,
          N = T || t(),
          R = [k, N];
        return _ ? _(R) : R;
      });
    };
  w.useMemo(
    function () {
      m();
    },
    [p]
  );
  var S = c.opGet(p),
    g = S[1];
  return (
    Tx(
      function () {
        a == null || a(g);
      },
      function (x) {
        return (
          m(function (_) {
            var C = me(_, 2),
              y = C[0],
              O = C[1];
            return x && y === 0 && (a == null || a(g)), [y + 1, O];
          }),
          function () {
            c.opUpdate(p, function (_) {
              var C = _ || [],
                y = me(C, 2),
                O = y[0],
                E = O === void 0 ? 0 : O,
                k = y[1],
                P = E - 1;
              return P === 0
                ? (h(function () {
                    (x || !c.opGet(p)) && (o == null || o(k, !1));
                  }),
                  null)
                : [E - 1, k];
            });
          }
        );
      },
      [p]
    ),
    g
  );
}
var Ax = {},
  jx = "css",
  ji = new Map();
function Lx(e) {
  ji.set(e, (ji.get(e) || 0) + 1);
}
function zx(e, n) {
  if (typeof document < "u") {
    var t = document.querySelectorAll(
      "style[".concat(ta, '="').concat(e, '"]')
    );
    t.forEach(function (o) {
      if (o[hi] === n) {
        var a;
        (a = o.parentNode) === null || a === void 0 || a.removeChild(o);
      }
    });
  }
}
var Dx = 0;
function Hx(e, n) {
  ji.set(e, (ji.get(e) || 0) - 1);
  var t = Array.from(ji.keys()),
    o = t.filter(function (a) {
      var s = ji.get(a) || 0;
      return s <= 0;
    });
  t.length - o.length > Dx &&
    o.forEach(function (a) {
      zx(a, n), ji.delete(a);
    });
}
var Bx = function (n, t, o, a) {
    var s = o.getDerivativeToken(n),
      c = Z(Z({}, s), t);
    return a && (c = a(c)), c;
  },
  eS = "token";
function Vx(e, n) {
  var t = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : {},
    o = w.useContext(Ul),
    a = o.cache.instanceId,
    s = o.container,
    c = t.salt,
    f = c === void 0 ? "" : c,
    p = t.override,
    h = p === void 0 ? Ax : p,
    m = t.formatToken,
    S = t.getComputedToken,
    g = t.cssVar,
    x = Ox(function () {
      return Object.assign.apply(Object, [{}].concat(ge(n)));
    }, n),
    _ = vl(x),
    C = vl(h),
    y = g ? vl(g) : "",
    O = Pp(
      eS,
      [f, e.id, _, C, y],
      function () {
        var E,
          k = S ? S(x, h, e) : Bx(x, h, e, m),
          P = Z({}, k),
          T = "";
        if (g) {
          var N = J1(k, g.key, {
              prefix: g.prefix,
              ignore: g.ignore,
              unitless: g.unitless,
              preserve: g.preserve,
            }),
            R = me(N, 2);
          (k = R[0]), (T = R[1]);
        }
        var M = r0(k, f);
        (k._tokenKey = M), (P._tokenKey = r0(P, f));
        var I =
          (E = g == null ? void 0 : g.key) !== null && E !== void 0 ? E : M;
        (k._themeKey = I), Lx(I);
        var L = "".concat(jx, "-").concat(xl(M));
        return (
          (k._hashId = L), [k, L, P, T, (g == null ? void 0 : g.key) || ""]
        );
      },
      function (E) {
        Hx(E[0]._themeKey, a);
      },
      function (E) {
        var k = me(E, 4),
          P = k[0],
          T = k[3];
        if (g && T) {
          var N = Rr(T, xl("css-variables-".concat(P._themeKey)), {
            mark: Un,
            prepend: "queue",
            attachTo: s,
            priority: -999,
          });
          (N[hi] = a), N.setAttribute(ta, P._themeKey);
        }
      }
    );
  return O;
}
var Ux = function (n, t, o) {
    var a = me(n, 5),
      s = a[2],
      c = a[3],
      f = a[4],
      p = o || {},
      h = p.plain;
    if (!c) return null;
    var m = s._tokenKey,
      S = -999,
      g = { "data-rc-order": "prependQueue", "data-rc-priority": "".concat(S) },
      x = zu(c, f, m, g, h);
    return [S, m, x];
  },
  Wx = {
    animationIterationCount: 1,
    borderImageOutset: 1,
    borderImageSlice: 1,
    borderImageWidth: 1,
    boxFlex: 1,
    boxFlexGroup: 1,
    boxOrdinalGroup: 1,
    columnCount: 1,
    columns: 1,
    flex: 1,
    flexGrow: 1,
    flexPositive: 1,
    flexShrink: 1,
    flexNegative: 1,
    flexOrder: 1,
    gridRow: 1,
    gridRowEnd: 1,
    gridRowSpan: 1,
    gridRowStart: 1,
    gridColumn: 1,
    gridColumnEnd: 1,
    gridColumnSpan: 1,
    gridColumnStart: 1,
    msGridRow: 1,
    msGridRowSpan: 1,
    msGridColumn: 1,
    msGridColumnSpan: 1,
    fontWeight: 1,
    lineHeight: 1,
    opacity: 1,
    order: 1,
    orphans: 1,
    tabSize: 1,
    widows: 1,
    zIndex: 1,
    zoom: 1,
    WebkitLineClamp: 1,
    fillOpacity: 1,
    floodOpacity: 1,
    stopOpacity: 1,
    strokeDasharray: 1,
    strokeDashoffset: 1,
    strokeMiterlimit: 1,
    strokeOpacity: 1,
    strokeWidth: 1,
  },
  tS = "comm",
  nS = "rule",
  rS = "decl",
  qx = "@import",
  Gx = "@namespace",
  Kx = "@keyframes",
  Qx = "@layer",
  iS = Math.abs,
  kp = String.fromCharCode;
function oS(e) {
  return e.trim();
}
function $u(e, n, t) {
  return e.replace(n, t);
}
function Zx(e, n, t) {
  return e.indexOf(n, t);
}
function Bo(e, n) {
  return e.charCodeAt(n) | 0;
}
function na(e, n, t) {
  return e.slice(n, t);
}
function tr(e) {
  return e.length;
}
function Xx(e) {
  return e.length;
}
function mu(e, n) {
  return n.push(e), e;
}
var ac = 1,
  ra = 1,
  aS = 0,
  $n = 0,
  pt = 0,
  sa = "";
function $p(e, n, t, o, a, s, c, f) {
  return {
    value: e,
    root: n,
    parent: t,
    type: o,
    props: a,
    children: s,
    line: ac,
    column: ra,
    length: c,
    return: "",
    siblings: f,
  };
}
function Yx() {
  return pt;
}
function Jx() {
  return (
    (pt = $n > 0 ? Bo(sa, --$n) : 0), ra--, pt === 10 && ((ra = 1), ac--), pt
  );
}
function Wn() {
  return (
    (pt = $n < aS ? Bo(sa, $n++) : 0), ra++, pt === 10 && ((ra = 1), ac++), pt
  );
}
function pi() {
  return Bo(sa, $n);
}
function Tu() {
  return $n;
}
function lc(e, n) {
  return na(sa, e, n);
}
function Ol(e) {
  switch (e) {
    case 0:
    case 9:
    case 10:
    case 13:
    case 32:
      return 5;
    case 33:
    case 43:
    case 44:
    case 47:
    case 62:
    case 64:
    case 126:
    case 59:
    case 123:
    case 125:
      return 4;
    case 58:
      return 3;
    case 34:
    case 39:
    case 40:
    case 91:
      return 2;
    case 41:
    case 93:
      return 1;
  }
  return 0;
}
function eE(e) {
  return (ac = ra = 1), (aS = tr((sa = e))), ($n = 0), [];
}
function tE(e) {
  return (sa = ""), e;
}
function Od(e) {
  return oS(lc($n - 1, _h(e === 91 ? e + 2 : e === 40 ? e + 1 : e)));
}
function nE(e) {
  for (; (pt = pi()) && pt < 33; ) Wn();
  return Ol(e) > 2 || Ol(pt) > 3 ? "" : " ";
}
function rE(e, n) {
  for (
    ;
    --n &&
    Wn() &&
    !(pt < 48 || pt > 102 || (pt > 57 && pt < 65) || (pt > 70 && pt < 97));

  );
  return lc(e, Tu() + (n < 6 && pi() == 32 && Wn() == 32));
}
function _h(e) {
  for (; Wn(); )
    switch (pt) {
      case e:
        return $n;
      case 34:
      case 39:
        e !== 34 && e !== 39 && _h(pt);
        break;
      case 40:
        e === 41 && _h(e);
        break;
      case 92:
        Wn();
        break;
    }
  return $n;
}
function iE(e, n) {
  for (; Wn() && e + pt !== 57; ) if (e + pt === 84 && pi() === 47) break;
  return "/*" + lc(n, $n - 1) + "*" + kp(e === 47 ? e : Wn());
}
function oE(e) {
  for (; !Ol(pi()); ) Wn();
  return lc(e, $n);
}
function aE(e) {
  return tE(Ru("", null, null, null, [""], (e = eE(e)), 0, [0], e));
}
function Ru(e, n, t, o, a, s, c, f, p) {
  for (
    var h = 0,
      m = 0,
      S = c,
      g = 0,
      x = 0,
      _ = 0,
      C = 1,
      y = 1,
      O = 1,
      E = 0,
      k = "",
      P = a,
      T = s,
      N = o,
      R = k;
    y;

  )
    switch (((_ = E), (E = Wn()))) {
      case 40:
        if (_ != 108 && Bo(R, S - 1) == 58) {
          Zx((R += $u(Od(E), "&", "&\f")), "&\f", iS(h ? f[h - 1] : 0)) != -1 &&
            (O = -1);
          break;
        }
      case 34:
      case 39:
      case 91:
        R += Od(E);
        break;
      case 9:
      case 10:
      case 13:
      case 32:
        R += nE(_);
        break;
      case 92:
        R += rE(Tu() - 1, 7);
        continue;
      case 47:
        switch (pi()) {
          case 42:
          case 47:
            mu(lE(iE(Wn(), Tu()), n, t, p), p),
              (Ol(_ || 1) == 5 || Ol(pi() || 1) == 5) &&
                tr(R) &&
                na(R, -1, void 0) !== " " &&
                (R += " ");
            break;
          default:
            R += "/";
        }
        break;
      case 123 * C:
        f[h++] = tr(R) * O;
      case 125 * C:
      case 59:
      case 0:
        switch (E) {
          case 0:
          case 125:
            y = 0;
          case 59 + m:
            O == -1 && (R = $u(R, /\f/g, "")),
              x > 0 &&
                (tr(R) - S || (C === 0 && _ === 47)) &&
                mu(
                  x > 32
                    ? l0(R + ";", o, t, S - 1, p)
                    : l0($u(R, " ", "") + ";", o, t, S - 2, p),
                  p
                );
            break;
          case 59:
            R += ";";
          default:
            if (
              (mu(
                (N = a0(R, n, t, h, m, a, f, k, (P = []), (T = []), S, s)),
                s
              ),
              E === 123)
            )
              if (m === 0) Ru(R, n, N, N, P, s, S, f, T);
              else {
                switch (g) {
                  case 99:
                    if (Bo(R, 3) === 110) break;
                  case 108:
                    if (Bo(R, 2) === 97) break;
                  default:
                    m = 0;
                  case 100:
                  case 109:
                  case 115:
                }
                m
                  ? Ru(
                      e,
                      N,
                      N,
                      o && mu(a0(e, N, N, 0, 0, a, f, k, a, (P = []), S, T), T),
                      a,
                      T,
                      S,
                      f,
                      o ? P : T
                    )
                  : Ru(R, N, N, N, [""], T, 0, f, T);
              }
        }
        (h = m = x = 0), (C = O = 1), (k = R = ""), (S = c);
        break;
      case 58:
        (S = 1 + tr(R)), (x = _);
      default:
        if (C < 1) {
          if (E == 123) --C;
          else if (E == 125 && C++ == 0 && Jx() == 125) continue;
        }
        switch (((R += kp(E)), E * C)) {
          case 38:
            O = m > 0 ? 1 : ((R += "\f"), -1);
            break;
          case 44:
            (f[h++] = (tr(R) - 1) * O), (O = 1);
            break;
          case 64:
            pi() === 45 && (R += Od(Wn())),
              (g = pi()),
              (m = S = tr((k = R += oE(Tu())))),
              E++;
            break;
          case 45:
            _ === 45 && tr(R) == 2 && (C = 0);
        }
    }
  return s;
}
function a0(e, n, t, o, a, s, c, f, p, h, m, S) {
  for (
    var g = a - 1, x = a === 0 ? s : [""], _ = Xx(x), C = 0, y = 0, O = 0;
    C < o;
    ++C
  )
    for (var E = 0, k = na(e, g + 1, (g = iS((y = c[C])))), P = e; E < _; ++E)
      (P = oS(y > 0 ? x[E] + " " + k : $u(k, /&\f/g, x[E]))) && (p[O++] = P);
  return $p(e, n, t, a === 0 ? nS : f, p, h, m, S);
}
function lE(e, n, t, o) {
  return $p(e, n, t, tS, kp(Yx()), na(e, 2, -2), 0, o);
}
function l0(e, n, t, o, a) {
  return $p(e, n, t, rS, na(e, 0, o), na(e, o + 1, -1), o, a);
}
function xh(e, n) {
  for (var t = "", o = 0; o < e.length; o++) t += n(e[o], o, e, n) || "";
  return t;
}
function sE(e, n, t, o) {
  switch (e.type) {
    case Qx:
      if (e.children.length) break;
    case qx:
    case Gx:
    case rS:
      return (e.return = e.return || e.value);
    case tS:
      return "";
    case Kx:
      return (e.return = e.value + "{" + xh(e.children, o) + "}");
    case nS:
      if (!tr((e.value = e.props.join(",")))) return "";
  }
  return tr((t = xh(e.children, o)))
    ? (e.return = e.value + "{" + t + "}")
    : "";
}
var s0 = "data-ant-cssinjs-cache-path",
  lS = "_FILE_STYLE__",
  Ki,
  sS = !0;
function uE() {
  if (!Ki && ((Ki = {}), nn())) {
    var e = document.createElement("div");
    (e.className = s0),
      (e.style.position = "fixed"),
      (e.style.visibility = "hidden"),
      (e.style.top = "-9999px"),
      document.body.appendChild(e);
    var n = getComputedStyle(e).content || "";
    (n = n.replace(/^"/, "").replace(/"$/, "")),
      n.split(";").forEach(function (a) {
        var s = a.split(":"),
          c = me(s, 2),
          f = c[0],
          p = c[1];
        Ki[f] = p;
      });
    var t = document.querySelector("style[".concat(s0, "]"));
    if (t) {
      var o;
      (sS = !1),
        (o = t.parentNode) === null || o === void 0 || o.removeChild(t);
    }
    document.body.removeChild(e);
  }
}
function cE(e) {
  return uE(), !!Ki[e];
}
function fE(e) {
  var n = Ki[e],
    t = null;
  if (n && nn())
    if (sS) t = lS;
    else {
      var o = document.querySelector(
        "style[".concat(Un, '="').concat(Ki[e], '"]')
      );
      o ? (t = o.innerHTML) : delete Ki[e];
    }
  return [t, n];
}
var dE = "_skip_check_",
  uS = "_multi_value_";
function Fu(e) {
  var n = xh(aE(e), sE);
  return n.replace(/\{%%%\:[^;];}/g, ";");
}
function hE(e) {
  return xe(e) === "object" && e && (dE in e || uS in e);
}
function u0(e, n, t) {
  if (!n) return e;
  var o = ".".concat(n),
    a = t === "low" ? ":where(".concat(o, ")") : o,
    s = e.split(",").map(function (c) {
      var f,
        p = c.trim().split(/\s+/),
        h = p[0] || "",
        m =
          ((f = h.match(/^\w+/)) === null || f === void 0 ? void 0 : f[0]) ||
          "";
      return (
        (h = "".concat(m).concat(a).concat(h.slice(m.length))),
        [h].concat(ge(p.slice(1))).join(" ")
      );
    });
  return s.join(",");
}
var pE = function e(n) {
  var t = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
    o =
      arguments.length > 2 && arguments[2] !== void 0
        ? arguments[2]
        : { root: !0, parentSelectors: [] },
    a = o.root,
    s = o.injectHash,
    c = o.parentSelectors,
    f = t.hashId,
    p = t.layer;
  t.path;
  var h = t.hashPriority,
    m = t.transformers,
    S = m === void 0 ? [] : m;
  t.linters;
  var g = "",
    x = {};
  function _(O) {
    var E = O.getName(f);
    if (!x[E]) {
      var k = e(O.style, t, { root: !1, parentSelectors: c }),
        P = me(k, 1),
        T = P[0];
      x[E] = "@keyframes ".concat(O.getName(f)).concat(T);
    }
  }
  function C(O) {
    var E = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : [];
    return (
      O.forEach(function (k) {
        Array.isArray(k) ? C(k, E) : k && E.push(k);
      }),
      E
    );
  }
  var y = C(Array.isArray(n) ? n : [n]);
  return (
    y.forEach(function (O) {
      var E = typeof O == "string" && !a ? {} : O;
      if (typeof E == "string")
        g += "".concat(
          E,
          `
`
        );
      else if (E._keyframe) _(E);
      else {
        var k = S.reduce(function (P, T) {
          var N;
          return (
            (T == null || (N = T.visit) === null || N === void 0
              ? void 0
              : N.call(T, P)) || P
          );
        }, E);
        Object.keys(k).forEach(function (P) {
          var T = k[P];
          if (
            xe(T) === "object" &&
            T &&
            (P !== "animationName" || !T._keyframe) &&
            !hE(T)
          ) {
            var N = !1,
              R = P.trim(),
              M = !1;
            (a || s) && f
              ? R.startsWith("@")
                ? (N = !0)
                : R === "&"
                ? (R = u0("", f, h))
                : (R = u0(P, f, h))
              : a && !f && (R === "&" || R === "") && ((R = ""), (M = !0));
            var I = e(T, t, {
                root: M,
                injectHash: N,
                parentSelectors: [].concat(ge(c), [R]),
              }),
              L = me(I, 2),
              V = L[0],
              ee = L[1];
            (x = Z(Z({}, x), ee)), (g += "".concat(R).concat(V));
          } else {
            let le = function (B, D) {
              var j = B.replace(/[A-Z]/g, function (G) {
                  return "-".concat(G.toLowerCase());
                }),
                Q = D;
              !Wx[B] &&
                typeof Q == "number" &&
                Q !== 0 &&
                (Q = "".concat(Q, "px")),
                B === "animationName" &&
                  D !== null &&
                  D !== void 0 &&
                  D._keyframe &&
                  (_(D), (Q = D.getName(f))),
                (g += "".concat(j, ":").concat(Q, ";"));
            };
            var Y,
              J =
                (Y = T == null ? void 0 : T.value) !== null && Y !== void 0
                  ? Y
                  : T;
            xe(T) === "object" &&
            T !== null &&
            T !== void 0 &&
            T[uS] &&
            Array.isArray(J)
              ? J.forEach(function (B) {
                  le(P, B);
                })
              : le(P, J);
          }
        });
      }
    }),
    a
      ? p &&
        (g && (g = "@layer ".concat(p.name, " {").concat(g, "}")),
        p.dependencies &&
          (x["@layer ".concat(p.name)] = p.dependencies.map(function (O) {
            return "@layer ".concat(O, ", ").concat(p.name, ";");
          }).join(`
`)))
      : (g = "{".concat(g, "}")),
    [g, x]
  );
};
function cS(e, n) {
  return xl("".concat(e.join("%")).concat(n));
}
function mE() {
  return null;
}
var fS = "style";
function Eh(e, n) {
  var t = e.token,
    o = e.path,
    a = e.hashId,
    s = e.layer,
    c = e.nonce,
    f = e.clientOnly,
    p = e.order,
    h = p === void 0 ? 0 : p,
    m = w.useContext(Ul),
    S = m.autoClear;
  m.mock;
  var g = m.defaultCache,
    x = m.hashPriority,
    _ = m.container,
    C = m.ssrInline,
    y = m.transformers,
    O = m.linters,
    E = m.cache,
    k = m.layer,
    P = t._tokenKey,
    T = [P];
  k && T.push("layer"), T.push.apply(T, ge(o));
  var N = Ch,
    R = Pp(
      fS,
      T,
      function () {
        var ee = T.join("|");
        if (cE(ee)) {
          var Y = fE(ee),
            J = me(Y, 2),
            le = J[0],
            B = J[1];
          if (le) return [le, P, B, {}, f, h];
        }
        var D = n(),
          j = pE(D, {
            hashId: a,
            hashPriority: x,
            layer: k ? s : void 0,
            path: o.join("-"),
            transformers: y,
            linters: O,
          }),
          Q = me(j, 2),
          G = Q[0],
          $ = Q[1],
          H = Fu(G),
          se = cS(T, H);
        return [H, P, se, $, f, h];
      },
      function (ee, Y) {
        var J = me(ee, 3),
          le = J[2];
        (Y || S) && Ch && El(le, { mark: Un });
      },
      function (ee) {
        var Y = me(ee, 4),
          J = Y[0];
        Y[1];
        var le = Y[2],
          B = Y[3];
        if (N && J !== lS) {
          var D = {
              mark: Un,
              prepend: k ? !1 : "queue",
              attachTo: _,
              priority: h,
            },
            j = typeof c == "function" ? c() : c;
          j && (D.csp = { nonce: j });
          var Q = [],
            G = [];
          Object.keys(B).forEach(function (H) {
            H.startsWith("@layer") ? Q.push(H) : G.push(H);
          }),
            Q.forEach(function (H) {
              Rr(
                Fu(B[H]),
                "_layer-".concat(H),
                Z(Z({}, D), {}, { prepend: !0 })
              );
            });
          var $ = Rr(J, le, D);
          ($[hi] = E.instanceId),
            $.setAttribute(ta, P),
            G.forEach(function (H) {
              Rr(Fu(B[H]), "_effect-".concat(H), D);
            });
        }
      }
    ),
    M = me(R, 3),
    I = M[0],
    L = M[1],
    V = M[2];
  return function (ee) {
    var Y;
    if (!C || N || !g) Y = w.createElement(mE, null);
    else {
      var J;
      Y = w.createElement(
        "style",
        Ze({}, ((J = {}), W(J, ta, L), W(J, Un, V), J), {
          dangerouslySetInnerHTML: { __html: I },
        })
      );
    }
    return w.createElement(w.Fragment, null, Y, ee);
  };
}
var vE = function (n, t, o) {
    var a = me(n, 6),
      s = a[0],
      c = a[1],
      f = a[2],
      p = a[3],
      h = a[4],
      m = a[5],
      S = o || {},
      g = S.plain;
    if (h) return null;
    var x = s,
      _ = { "data-rc-order": "prependQueue", "data-rc-priority": "".concat(m) };
    return (
      (x = zu(s, c, f, _, g)),
      p &&
        Object.keys(p).forEach(function (C) {
          if (!t[C]) {
            t[C] = !0;
            var y = Fu(p[C]),
              O = zu(y, c, "_effect-".concat(C), _, g);
            C.startsWith("@layer") ? (x = O + x) : (x += O);
          }
        }),
      [m, f, x]
    );
  },
  dS = "cssVar",
  gE = function (n, t) {
    var o = n.key,
      a = n.prefix,
      s = n.unitless,
      c = n.ignore,
      f = n.token,
      p = n.scope,
      h = p === void 0 ? "" : p,
      m = w.useContext(Ul),
      S = m.cache.instanceId,
      g = m.container,
      x = f._tokenKey,
      _ = [].concat(ge(n.path), [o, h, x]),
      C = Pp(
        dS,
        _,
        function () {
          var y = t(),
            O = J1(y, o, { prefix: a, unitless: s, ignore: c, scope: h }),
            E = me(O, 2),
            k = E[0],
            P = E[1],
            T = cS(_, P);
          return [k, P, T, o];
        },
        function (y) {
          var O = me(y, 3),
            E = O[2];
          Ch && El(E, { mark: Un });
        },
        function (y) {
          var O = me(y, 3),
            E = O[1],
            k = O[2];
          if (E) {
            var P = Rr(E, k, {
              mark: Un,
              prepend: "queue",
              attachTo: g,
              priority: -999,
            });
            (P[hi] = S), P.setAttribute(ta, o);
          }
        }
      );
    return C;
  },
  yE = function (n, t, o) {
    var a = me(n, 4),
      s = a[1],
      c = a[2],
      f = a[3],
      p = o || {},
      h = p.plain;
    if (!s) return null;
    var m = -999,
      S = { "data-rc-order": "prependQueue", "data-rc-priority": "".concat(m) },
      g = zu(s, f, c, S, h);
    return [m, c, g];
  },
  sl;
(sl = {}), W(sl, fS, vE), W(sl, eS, Ux), W(sl, dS, yE);
var mt = (function () {
  function e(n, t) {
    Rt(this, e),
      W(this, "name", void 0),
      W(this, "style", void 0),
      W(this, "_keyframe", !0),
      (this.name = n),
      (this.style = t);
  }
  return (
    Ft(e, [
      {
        key: "getName",
        value: function () {
          var t =
            arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : "";
          return t ? "".concat(t, "-").concat(this.name) : this.name;
        },
      },
    ]),
    e
  );
})();
function Io(e) {
  return (e.notSplit = !0), e;
}
Io(["borderTop", "borderBottom"]),
  Io(["borderTop"]),
  Io(["borderBottom"]),
  Io(["borderLeft", "borderRight"]),
  Io(["borderLeft"]),
  Io(["borderRight"]);
var Tp = w.createContext({});
function SE(e) {
  return G1(e) || V1(e) || _p(e) || K1();
}
function lr(e, n) {
  for (var t = e, o = 0; o < n.length; o += 1) {
    if (t == null) return;
    t = t[n[o]];
  }
  return t;
}
function hS(e, n, t, o) {
  if (!n.length) return t;
  var a = SE(n),
    s = a[0],
    c = a.slice(1),
    f;
  return (
    !e && typeof s == "number"
      ? (f = [])
      : Array.isArray(e)
      ? (f = ge(e))
      : (f = Z({}, e)),
    o && t === void 0 && c.length === 1
      ? delete f[s][c[0]]
      : (f[s] = hS(f[s], c, t, o)),
    f
  );
}
function Hn(e, n, t) {
  var o = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : !1;
  return n.length && o && t === void 0 && !lr(e, n.slice(0, -1))
    ? e
    : hS(e, n, t, o);
}
function wE(e) {
  return (
    xe(e) === "object" &&
    e !== null &&
    Object.getPrototypeOf(e) === Object.prototype
  );
}
function c0(e) {
  return Array.isArray(e) ? [] : {};
}
var bE = typeof Reflect > "u" ? Object.keys : Reflect.ownKeys;
function zo() {
  for (var e = arguments.length, n = new Array(e), t = 0; t < e; t++)
    n[t] = arguments[t];
  var o = c0(n[0]);
  return (
    n.forEach(function (a) {
      function s(c, f) {
        var p = new Set(f),
          h = lr(a, c),
          m = Array.isArray(h);
        if (m || wE(h)) {
          if (!p.has(h)) {
            p.add(h);
            var S = lr(o, c);
            m
              ? (o = Hn(o, c, []))
              : (!S || xe(S) !== "object") && (o = Hn(o, c, c0(h))),
              bE(h).forEach(function (g) {
                s([].concat(ge(c), [g]), p);
              });
          }
        } else o = Hn(o, c, h);
      }
      s([]);
    }),
    o
  );
}
const CE = w.createContext({}),
  _E = w.createContext(void 0);
var xE = {
    items_per_page: "/ page",
    jump_to: "Go to",
    jump_to_confirm: "confirm",
    page: "Page",
    prev_page: "Previous Page",
    next_page: "Next Page",
    prev_5: "Previous 5 Pages",
    next_5: "Next 5 Pages",
    prev_3: "Previous 3 Pages",
    next_3: "Next 3 Pages",
    page_size: "Page Size",
  },
  EE = {
    yearFormat: "YYYY",
    dayFormat: "D",
    cellMeridiemFormat: "A",
    monthBeforeYear: !0,
  },
  OE = Z(
    Z({}, EE),
    {},
    {
      locale: "en_US",
      today: "Today",
      now: "Now",
      backToToday: "Back to today",
      ok: "OK",
      clear: "Clear",
      week: "Week",
      month: "Month",
      year: "Year",
      timeSelect: "select time",
      dateSelect: "select date",
      weekSelect: "Choose a week",
      monthSelect: "Choose a month",
      yearSelect: "Choose a year",
      decadeSelect: "Choose a decade",
      dateFormat: "M/D/YYYY",
      dateTimeFormat: "M/D/YYYY HH:mm:ss",
      previousMonth: "Previous month (PageUp)",
      nextMonth: "Next month (PageDown)",
      previousYear: "Last year (Control + left)",
      nextYear: "Next year (Control + right)",
      previousDecade: "Last decade",
      nextDecade: "Next decade",
      previousCentury: "Last century",
      nextCentury: "Next century",
    }
  );
const pS = {
    placeholder: "Select time",
    rangePlaceholder: ["Start time", "End time"],
  },
  f0 = {
    lang: Object.assign(
      {
        placeholder: "Select date",
        yearPlaceholder: "Select year",
        quarterPlaceholder: "Select quarter",
        monthPlaceholder: "Select month",
        weekPlaceholder: "Select week",
        rangePlaceholder: ["Start date", "End date"],
        rangeYearPlaceholder: ["Start year", "End year"],
        rangeQuarterPlaceholder: ["Start quarter", "End quarter"],
        rangeMonthPlaceholder: ["Start month", "End month"],
        rangeWeekPlaceholder: ["Start week", "End week"],
      },
      OE
    ),
    timePickerLocale: Object.assign({}, pS),
  },
  sn = "${label} is not a valid ${type}",
  Zi = {
    locale: "en",
    Pagination: xE,
    DatePicker: f0,
    TimePicker: pS,
    Calendar: f0,
    global: { placeholder: "Please select" },
    Table: {
      filterTitle: "Filter menu",
      filterConfirm: "OK",
      filterReset: "Reset",
      filterEmptyText: "No filters",
      filterCheckAll: "Select all items",
      filterSearchPlaceholder: "Search in filters",
      emptyText: "No data",
      selectAll: "Select current page",
      selectInvert: "Invert current page",
      selectNone: "Clear all data",
      selectionAll: "Select all data",
      sortTitle: "Sort",
      expand: "Expand row",
      collapse: "Collapse row",
      triggerDesc: "Click to sort descending",
      triggerAsc: "Click to sort ascending",
      cancelSort: "Click to cancel sorting",
    },
    Tour: { Next: "Next", Previous: "Previous", Finish: "Finish" },
    Modal: { okText: "OK", cancelText: "Cancel", justOkText: "OK" },
    Popconfirm: { okText: "OK", cancelText: "Cancel" },
    Transfer: {
      titles: ["", ""],
      searchPlaceholder: "Search here",
      itemUnit: "item",
      itemsUnit: "items",
      remove: "Remove",
      selectCurrent: "Select current page",
      removeCurrent: "Remove current page",
      selectAll: "Select all data",
      deselectAll: "Deselect all data",
      removeAll: "Remove all data",
      selectInvert: "Invert current page",
    },
    Upload: {
      uploading: "Uploading...",
      removeFile: "Remove file",
      uploadError: "Upload error",
      previewFile: "Preview file",
      downloadFile: "Download file",
    },
    Empty: { description: "No data" },
    Icon: { icon: "icon" },
    Text: {
      edit: "Edit",
      copy: "Copy",
      copied: "Copied",
      expand: "Expand",
      collapse: "Collapse",
    },
    Form: {
      optional: "(optional)",
      defaultValidateMessages: {
        default: "Field validation error for ${label}",
        required: "Please enter ${label}",
        enum: "${label} must be one of [${enum}]",
        whitespace: "${label} cannot be a blank character",
        date: {
          format: "${label} date format is invalid",
          parse: "${label} cannot be converted to a date",
          invalid: "${label} is an invalid date",
        },
        types: {
          string: sn,
          method: sn,
          array: sn,
          object: sn,
          number: sn,
          date: sn,
          boolean: sn,
          integer: sn,
          float: sn,
          regexp: sn,
          email: sn,
          url: sn,
          hex: sn,
        },
        string: {
          len: "${label} must be ${len} characters",
          min: "${label} must be at least ${min} characters",
          max: "${label} must be up to ${max} characters",
          range: "${label} must be between ${min}-${max} characters",
        },
        number: {
          len: "${label} must be equal to ${len}",
          min: "${label} must be minimum ${min}",
          max: "${label} must be maximum ${max}",
          range: "${label} must be between ${min}-${max}",
        },
        array: {
          len: "Must be ${len} ${label}",
          min: "At least ${min} ${label}",
          max: "At most ${max} ${label}",
          range: "The amount of ${label} must be between ${min}-${max}",
        },
        pattern: { mismatch: "${label} does not match the pattern ${pattern}" },
      },
    },
    Image: { preview: "Preview" },
    QRCode: {
      expired: "QR code expired",
      refresh: "Refresh",
      scanned: "Scanned",
    },
    ColorPicker: {
      presetEmpty: "Empty",
      transparent: "Transparent",
      singleColor: "Single",
      gradientColor: "Gradient",
    },
  };
let Iu = Object.assign({}, Zi.Modal),
  Nu = [];
const d0 = () =>
  Nu.reduce((e, n) => Object.assign(Object.assign({}, e), n), Zi.Modal);
function PE(e) {
  if (e) {
    const n = Object.assign({}, e);
    return (
      Nu.push(n),
      (Iu = d0()),
      () => {
        (Nu = Nu.filter((t) => t !== n)), (Iu = d0());
      }
    );
  }
  Iu = Object.assign({}, Zi.Modal);
}
function mS() {
  return Iu;
}
const Rp = w.createContext(void 0),
  Fp = (e, n) => {
    const t = w.useContext(Rp),
      o = w.useMemo(() => {
        var s;
        const c = n || Zi[e],
          f = (s = t == null ? void 0 : t[e]) !== null && s !== void 0 ? s : {};
        return Object.assign(
          Object.assign({}, typeof c == "function" ? c() : c),
          f || {}
        );
      }, [e, n, t]),
      a = w.useMemo(() => {
        const s = t == null ? void 0 : t.locale;
        return t != null && t.exist && !s ? Zi.locale : s;
      }, [t]);
    return [o, a];
  },
  kE = "internalMark",
  $E = (e) => {
    const { locale: n = {}, children: t, _ANT_MARK__: o } = e;
    w.useEffect(() => PE(n == null ? void 0 : n.Modal), [n]);
    const a = w.useMemo(
      () => Object.assign(Object.assign({}, n), { exist: !0 }),
      [n]
    );
    return w.createElement(Rp.Provider, { value: a }, t);
  },
  vS = {
    blue: "#1677FF",
    purple: "#722ED1",
    cyan: "#13C2C2",
    green: "#52C41A",
    magenta: "#EB2F96",
    pink: "#EB2F96",
    red: "#F5222D",
    orange: "#FA8C16",
    yellow: "#FADB14",
    volcano: "#FA541C",
    geekblue: "#2F54EB",
    gold: "#FAAD14",
    lime: "#A0D911",
  },
  Pl = Object.assign(Object.assign({}, vS), {
    colorPrimary: "#1677ff",
    colorSuccess: "#52c41a",
    colorWarning: "#faad14",
    colorError: "#ff4d4f",
    colorInfo: "#1677ff",
    colorLink: "",
    colorTextBase: "",
    colorBgBase: "",
    fontFamily: `-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial,
'Noto Sans', sans-serif, 'Apple Color Emoji', 'Segoe UI Emoji', 'Segoe UI Symbol',
'Noto Color Emoji'`,
    fontFamilyCode:
      "'SFMono-Regular', Consolas, 'Liberation Mono', Menlo, Courier, monospace",
    fontSize: 14,
    lineWidth: 1,
    lineType: "solid",
    motionUnit: 0.1,
    motionBase: 0,
    motionEaseOutCirc: "cubic-bezier(0.08, 0.82, 0.17, 1)",
    motionEaseInOutCirc: "cubic-bezier(0.78, 0.14, 0.15, 0.86)",
    motionEaseOut: "cubic-bezier(0.215, 0.61, 0.355, 1)",
    motionEaseInOut: "cubic-bezier(0.645, 0.045, 0.355, 1)",
    motionEaseOutBack: "cubic-bezier(0.12, 0.4, 0.29, 1.46)",
    motionEaseInBack: "cubic-bezier(0.71, -0.46, 0.88, 0.6)",
    motionEaseInQuint: "cubic-bezier(0.755, 0.05, 0.855, 0.06)",
    motionEaseOutQuint: "cubic-bezier(0.23, 1, 0.32, 1)",
    borderRadius: 6,
    sizeUnit: 4,
    sizeStep: 4,
    sizePopupArrow: 16,
    controlHeight: 32,
    zIndexBase: 0,
    zIndexPopupBase: 1e3,
    opacityImage: 1,
    wireframe: !1,
    motion: !0,
  }),
  Et = Math.round;
function Pd(e, n) {
  const t =
      e
        .replace(/^[^(]*\((.*)/, "$1")
        .replace(/\).*/, "")
        .match(/\d*\.?\d+%?/g) || [],
    o = t.map((a) => parseFloat(a));
  for (let a = 0; a < 3; a += 1) o[a] = n(o[a] || 0, t[a] || "", a);
  return t[3] ? (o[3] = t[3].includes("%") ? o[3] / 100 : o[3]) : (o[3] = 1), o;
}
const h0 = (e, n, t) => (t === 0 ? e : e / 100);
function ul(e, n) {
  const t = n || 255;
  return e > t ? t : e < 0 ? 0 : e;
}
class rt {
  constructor(n) {
    W(this, "isValid", !0),
      W(this, "r", 0),
      W(this, "g", 0),
      W(this, "b", 0),
      W(this, "a", 1),
      W(this, "_h", void 0),
      W(this, "_s", void 0),
      W(this, "_l", void 0),
      W(this, "_v", void 0),
      W(this, "_max", void 0),
      W(this, "_min", void 0),
      W(this, "_brightness", void 0);
    function t(a) {
      return a[0] in n && a[1] in n && a[2] in n;
    }
    if (n)
      if (typeof n == "string") {
        let s = function (c) {
          return a.startsWith(c);
        };
        var o = s;
        const a = n.trim();
        /^#?[A-F\d]{3,8}$/i.test(a)
          ? this.fromHexString(a)
          : s("rgb")
          ? this.fromRgbString(a)
          : s("hsl")
          ? this.fromHslString(a)
          : (s("hsv") || s("hsb")) && this.fromHsvString(a);
      } else if (n instanceof rt)
        (this.r = n.r),
          (this.g = n.g),
          (this.b = n.b),
          (this.a = n.a),
          (this._h = n._h),
          (this._s = n._s),
          (this._l = n._l),
          (this._v = n._v);
      else if (t("rgb"))
        (this.r = ul(n.r)),
          (this.g = ul(n.g)),
          (this.b = ul(n.b)),
          (this.a = typeof n.a == "number" ? ul(n.a, 1) : 1);
      else if (t("hsl")) this.fromHsl(n);
      else if (t("hsv")) this.fromHsv(n);
      else
        throw new Error(
          "@ant-design/fast-color: unsupported input " + JSON.stringify(n)
        );
  }
  setR(n) {
    return this._sc("r", n);
  }
  setG(n) {
    return this._sc("g", n);
  }
  setB(n) {
    return this._sc("b", n);
  }
  setA(n) {
    return this._sc("a", n, 1);
  }
  setHue(n) {
    const t = this.toHsv();
    return (t.h = n), this._c(t);
  }
  getLuminance() {
    function n(s) {
      const c = s / 255;
      return c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    }
    const t = n(this.r),
      o = n(this.g),
      a = n(this.b);
    return 0.2126 * t + 0.7152 * o + 0.0722 * a;
  }
  getHue() {
    if (typeof this._h > "u") {
      const n = this.getMax() - this.getMin();
      n === 0
        ? (this._h = 0)
        : (this._h = Et(
            60 *
              (this.r === this.getMax()
                ? (this.g - this.b) / n + (this.g < this.b ? 6 : 0)
                : this.g === this.getMax()
                ? (this.b - this.r) / n + 2
                : (this.r - this.g) / n + 4)
          ));
    }
    return this._h;
  }
  getSaturation() {
    if (typeof this._s > "u") {
      const n = this.getMax() - this.getMin();
      n === 0 ? (this._s = 0) : (this._s = n / this.getMax());
    }
    return this._s;
  }
  getLightness() {
    return (
      typeof this._l > "u" && (this._l = (this.getMax() + this.getMin()) / 510),
      this._l
    );
  }
  getValue() {
    return typeof this._v > "u" && (this._v = this.getMax() / 255), this._v;
  }
  getBrightness() {
    return (
      typeof this._brightness > "u" &&
        (this._brightness = (this.r * 299 + this.g * 587 + this.b * 114) / 1e3),
      this._brightness
    );
  }
  darken(n = 10) {
    const t = this.getHue(),
      o = this.getSaturation();
    let a = this.getLightness() - n / 100;
    return a < 0 && (a = 0), this._c({ h: t, s: o, l: a, a: this.a });
  }
  lighten(n = 10) {
    const t = this.getHue(),
      o = this.getSaturation();
    let a = this.getLightness() + n / 100;
    return a > 1 && (a = 1), this._c({ h: t, s: o, l: a, a: this.a });
  }
  mix(n, t = 50) {
    const o = this._c(n),
      a = t / 100,
      s = (f) => (o[f] - this[f]) * a + this[f],
      c = {
        r: Et(s("r")),
        g: Et(s("g")),
        b: Et(s("b")),
        a: Et(s("a") * 100) / 100,
      };
    return this._c(c);
  }
  tint(n = 10) {
    return this.mix({ r: 255, g: 255, b: 255, a: 1 }, n);
  }
  shade(n = 10) {
    return this.mix({ r: 0, g: 0, b: 0, a: 1 }, n);
  }
  onBackground(n) {
    const t = this._c(n),
      o = this.a + t.a * (1 - this.a),
      a = (s) => Et((this[s] * this.a + t[s] * t.a * (1 - this.a)) / o);
    return this._c({ r: a("r"), g: a("g"), b: a("b"), a: o });
  }
  isDark() {
    return this.getBrightness() < 128;
  }
  isLight() {
    return this.getBrightness() >= 128;
  }
  equals(n) {
    return this.r === n.r && this.g === n.g && this.b === n.b && this.a === n.a;
  }
  clone() {
    return this._c(this);
  }
  toHexString() {
    let n = "#";
    const t = (this.r || 0).toString(16);
    n += t.length === 2 ? t : "0" + t;
    const o = (this.g || 0).toString(16);
    n += o.length === 2 ? o : "0" + o;
    const a = (this.b || 0).toString(16);
    if (
      ((n += a.length === 2 ? a : "0" + a),
      typeof this.a == "number" && this.a >= 0 && this.a < 1)
    ) {
      const s = Et(this.a * 255).toString(16);
      n += s.length === 2 ? s : "0" + s;
    }
    return n;
  }
  toHsl() {
    return {
      h: this.getHue(),
      s: this.getSaturation(),
      l: this.getLightness(),
      a: this.a,
    };
  }
  toHslString() {
    const n = this.getHue(),
      t = Et(this.getSaturation() * 100),
      o = Et(this.getLightness() * 100);
    return this.a !== 1
      ? `hsla(${n},${t}%,${o}%,${this.a})`
      : `hsl(${n},${t}%,${o}%)`;
  }
  toHsv() {
    return {
      h: this.getHue(),
      s: this.getSaturation(),
      v: this.getValue(),
      a: this.a,
    };
  }
  toRgb() {
    return { r: this.r, g: this.g, b: this.b, a: this.a };
  }
  toRgbString() {
    return this.a !== 1
      ? `rgba(${this.r},${this.g},${this.b},${this.a})`
      : `rgb(${this.r},${this.g},${this.b})`;
  }
  toString() {
    return this.toRgbString();
  }
  _sc(n, t, o) {
    const a = this.clone();
    return (a[n] = ul(t, o)), a;
  }
  _c(n) {
    return new this.constructor(n);
  }
  getMax() {
    return (
      typeof this._max > "u" && (this._max = Math.max(this.r, this.g, this.b)),
      this._max
    );
  }
  getMin() {
    return (
      typeof this._min > "u" && (this._min = Math.min(this.r, this.g, this.b)),
      this._min
    );
  }
  fromHexString(n) {
    const t = n.replace("#", "");
    function o(a, s) {
      return parseInt(t[a] + t[s || a], 16);
    }
    t.length < 6
      ? ((this.r = o(0)),
        (this.g = o(1)),
        (this.b = o(2)),
        (this.a = t[3] ? o(3) / 255 : 1))
      : ((this.r = o(0, 1)),
        (this.g = o(2, 3)),
        (this.b = o(4, 5)),
        (this.a = t[6] ? o(6, 7) / 255 : 1));
  }
  fromHsl({ h: n, s: t, l: o, a }) {
    if (
      ((this._h = n % 360),
      (this._s = t),
      (this._l = o),
      (this.a = typeof a == "number" ? a : 1),
      t <= 0)
    ) {
      const g = Et(o * 255);
      (this.r = g), (this.g = g), (this.b = g);
    }
    let s = 0,
      c = 0,
      f = 0;
    const p = n / 60,
      h = (1 - Math.abs(2 * o - 1)) * t,
      m = h * (1 - Math.abs((p % 2) - 1));
    p >= 0 && p < 1
      ? ((s = h), (c = m))
      : p >= 1 && p < 2
      ? ((s = m), (c = h))
      : p >= 2 && p < 3
      ? ((c = h), (f = m))
      : p >= 3 && p < 4
      ? ((c = m), (f = h))
      : p >= 4 && p < 5
      ? ((s = m), (f = h))
      : p >= 5 && p < 6 && ((s = h), (f = m));
    const S = o - h / 2;
    (this.r = Et((s + S) * 255)),
      (this.g = Et((c + S) * 255)),
      (this.b = Et((f + S) * 255));
  }
  fromHsv({ h: n, s: t, v: o, a }) {
    (this._h = n % 360),
      (this._s = t),
      (this._v = o),
      (this.a = typeof a == "number" ? a : 1);
    const s = Et(o * 255);
    if (((this.r = s), (this.g = s), (this.b = s), t <= 0)) return;
    const c = n / 60,
      f = Math.floor(c),
      p = c - f,
      h = Et(o * (1 - t) * 255),
      m = Et(o * (1 - t * p) * 255),
      S = Et(o * (1 - t * (1 - p)) * 255);
    switch (f) {
      case 0:
        (this.g = S), (this.b = h);
        break;
      case 1:
        (this.r = m), (this.b = h);
        break;
      case 2:
        (this.r = h), (this.b = S);
        break;
      case 3:
        (this.r = h), (this.g = m);
        break;
      case 4:
        (this.r = S), (this.g = h);
        break;
      case 5:
      default:
        (this.g = h), (this.b = m);
        break;
    }
  }
  fromHsvString(n) {
    const t = Pd(n, h0);
    this.fromHsv({ h: t[0], s: t[1], v: t[2], a: t[3] });
  }
  fromHslString(n) {
    const t = Pd(n, h0);
    this.fromHsl({ h: t[0], s: t[1], l: t[2], a: t[3] });
  }
  fromRgbString(n) {
    const t = Pd(n, (o, a) => (a.includes("%") ? Et((o / 100) * 255) : o));
    (this.r = t[0]), (this.g = t[1]), (this.b = t[2]), (this.a = t[3]);
  }
}
var vu = 2,
  p0 = 0.16,
  TE = 0.05,
  RE = 0.05,
  FE = 0.15,
  gS = 5,
  yS = 4,
  IE = [
    { index: 7, amount: 15 },
    { index: 6, amount: 25 },
    { index: 5, amount: 30 },
    { index: 5, amount: 45 },
    { index: 5, amount: 65 },
    { index: 5, amount: 85 },
    { index: 4, amount: 90 },
    { index: 3, amount: 95 },
    { index: 2, amount: 97 },
    { index: 1, amount: 98 },
  ];
function m0(e, n, t) {
  var o;
  return (
    Math.round(e.h) >= 60 && Math.round(e.h) <= 240
      ? (o = t ? Math.round(e.h) - vu * n : Math.round(e.h) + vu * n)
      : (o = t ? Math.round(e.h) + vu * n : Math.round(e.h) - vu * n),
    o < 0 ? (o += 360) : o >= 360 && (o -= 360),
    o
  );
}
function v0(e, n, t) {
  if (e.h === 0 && e.s === 0) return e.s;
  var o;
  return (
    t ? (o = e.s - p0 * n) : n === yS ? (o = e.s + p0) : (o = e.s + TE * n),
    o > 1 && (o = 1),
    t && n === gS && o > 0.1 && (o = 0.1),
    o < 0.06 && (o = 0.06),
    Math.round(o * 100) / 100
  );
}
function g0(e, n, t) {
  var o;
  return (
    t ? (o = e.v + RE * n) : (o = e.v - FE * n),
    (o = Math.max(0, Math.min(1, o))),
    Math.round(o * 100) / 100
  );
}
function kl(e) {
  for (
    var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : {},
      t = [],
      o = new rt(e),
      a = o.toHsv(),
      s = gS;
    s > 0;
    s -= 1
  ) {
    var c = new rt({ h: m0(a, s, !0), s: v0(a, s, !0), v: g0(a, s, !0) });
    t.push(c);
  }
  t.push(o);
  for (var f = 1; f <= yS; f += 1) {
    var p = new rt({ h: m0(a, f), s: v0(a, f), v: g0(a, f) });
    t.push(p);
  }
  return n.theme === "dark"
    ? IE.map(function (h) {
        var m = h.index,
          S = h.amount;
        return new rt(n.backgroundColor || "#141414")
          .mix(t[m], S)
          .toHexString();
      })
    : t.map(function (h) {
        return h.toHexString();
      });
}
var kd = {
    red: "#F5222D",
    volcano: "#FA541C",
    orange: "#FA8C16",
    gold: "#FAAD14",
    yellow: "#FADB14",
    lime: "#A0D911",
    green: "#52C41A",
    cyan: "#13C2C2",
    blue: "#1677FF",
    geekblue: "#2F54EB",
    purple: "#722ED1",
    magenta: "#EB2F96",
    grey: "#666666",
  },
  Oh = [
    "#fff1f0",
    "#ffccc7",
    "#ffa39e",
    "#ff7875",
    "#ff4d4f",
    "#f5222d",
    "#cf1322",
    "#a8071a",
    "#820014",
    "#5c0011",
  ];
Oh.primary = Oh[5];
var Ph = [
  "#fff2e8",
  "#ffd8bf",
  "#ffbb96",
  "#ff9c6e",
  "#ff7a45",
  "#fa541c",
  "#d4380d",
  "#ad2102",
  "#871400",
  "#610b00",
];
Ph.primary = Ph[5];
var kh = [
  "#fff7e6",
  "#ffe7ba",
  "#ffd591",
  "#ffc069",
  "#ffa940",
  "#fa8c16",
  "#d46b08",
  "#ad4e00",
  "#873800",
  "#612500",
];
kh.primary = kh[5];
var $h = [
  "#fffbe6",
  "#fff1b8",
  "#ffe58f",
  "#ffd666",
  "#ffc53d",
  "#faad14",
  "#d48806",
  "#ad6800",
  "#874d00",
  "#613400",
];
$h.primary = $h[5];
var Th = [
  "#feffe6",
  "#ffffb8",
  "#fffb8f",
  "#fff566",
  "#ffec3d",
  "#fadb14",
  "#d4b106",
  "#ad8b00",
  "#876800",
  "#614700",
];
Th.primary = Th[5];
var Rh = [
  "#fcffe6",
  "#f4ffb8",
  "#eaff8f",
  "#d3f261",
  "#bae637",
  "#a0d911",
  "#7cb305",
  "#5b8c00",
  "#3f6600",
  "#254000",
];
Rh.primary = Rh[5];
var Fh = [
  "#f6ffed",
  "#d9f7be",
  "#b7eb8f",
  "#95de64",
  "#73d13d",
  "#52c41a",
  "#389e0d",
  "#237804",
  "#135200",
  "#092b00",
];
Fh.primary = Fh[5];
var Ih = [
  "#e6fffb",
  "#b5f5ec",
  "#87e8de",
  "#5cdbd3",
  "#36cfc9",
  "#13c2c2",
  "#08979c",
  "#006d75",
  "#00474f",
  "#002329",
];
Ih.primary = Ih[5];
var Hu = [
  "#e6f4ff",
  "#bae0ff",
  "#91caff",
  "#69b1ff",
  "#4096ff",
  "#1677ff",
  "#0958d9",
  "#003eb3",
  "#002c8c",
  "#001d66",
];
Hu.primary = Hu[5];
var Nh = [
  "#f0f5ff",
  "#d6e4ff",
  "#adc6ff",
  "#85a5ff",
  "#597ef7",
  "#2f54eb",
  "#1d39c4",
  "#10239e",
  "#061178",
  "#030852",
];
Nh.primary = Nh[5];
var Mh = [
  "#f9f0ff",
  "#efdbff",
  "#d3adf7",
  "#b37feb",
  "#9254de",
  "#722ed1",
  "#531dab",
  "#391085",
  "#22075e",
  "#120338",
];
Mh.primary = Mh[5];
var Ah = [
  "#fff0f6",
  "#ffd6e7",
  "#ffadd2",
  "#ff85c0",
  "#f759ab",
  "#eb2f96",
  "#c41d7f",
  "#9e1068",
  "#780650",
  "#520339",
];
Ah.primary = Ah[5];
var jh = [
  "#a6a6a6",
  "#999999",
  "#8c8c8c",
  "#808080",
  "#737373",
  "#666666",
  "#404040",
  "#1a1a1a",
  "#000000",
  "#000000",
];
jh.primary = jh[5];
var $d = {
  red: Oh,
  volcano: Ph,
  orange: kh,
  gold: $h,
  yellow: Th,
  lime: Rh,
  green: Fh,
  cyan: Ih,
  blue: Hu,
  geekblue: Nh,
  purple: Mh,
  magenta: Ah,
  grey: jh,
};
function NE(e, n) {
  let { generateColorPalettes: t, generateNeutralColorPalettes: o } = n;
  const {
      colorSuccess: a,
      colorWarning: s,
      colorError: c,
      colorInfo: f,
      colorPrimary: p,
      colorBgBase: h,
      colorTextBase: m,
    } = e,
    S = t(p),
    g = t(a),
    x = t(s),
    _ = t(c),
    C = t(f),
    y = o(h, m),
    O = e.colorLink || e.colorInfo,
    E = t(O),
    k = new rt(_[1]).mix(new rt(_[3]), 50).toHexString();
  return Object.assign(Object.assign({}, y), {
    colorPrimaryBg: S[1],
    colorPrimaryBgHover: S[2],
    colorPrimaryBorder: S[3],
    colorPrimaryBorderHover: S[4],
    colorPrimaryHover: S[5],
    colorPrimary: S[6],
    colorPrimaryActive: S[7],
    colorPrimaryTextHover: S[8],
    colorPrimaryText: S[9],
    colorPrimaryTextActive: S[10],
    colorSuccessBg: g[1],
    colorSuccessBgHover: g[2],
    colorSuccessBorder: g[3],
    colorSuccessBorderHover: g[4],
    colorSuccessHover: g[4],
    colorSuccess: g[6],
    colorSuccessActive: g[7],
    colorSuccessTextHover: g[8],
    colorSuccessText: g[9],
    colorSuccessTextActive: g[10],
    colorErrorBg: _[1],
    colorErrorBgHover: _[2],
    colorErrorBgFilledHover: k,
    colorErrorBgActive: _[3],
    colorErrorBorder: _[3],
    colorErrorBorderHover: _[4],
    colorErrorHover: _[5],
    colorError: _[6],
    colorErrorActive: _[7],
    colorErrorTextHover: _[8],
    colorErrorText: _[9],
    colorErrorTextActive: _[10],
    colorWarningBg: x[1],
    colorWarningBgHover: x[2],
    colorWarningBorder: x[3],
    colorWarningBorderHover: x[4],
    colorWarningHover: x[4],
    colorWarning: x[6],
    colorWarningActive: x[7],
    colorWarningTextHover: x[8],
    colorWarningText: x[9],
    colorWarningTextActive: x[10],
    colorInfoBg: C[1],
    colorInfoBgHover: C[2],
    colorInfoBorder: C[3],
    colorInfoBorderHover: C[4],
    colorInfoHover: C[4],
    colorInfo: C[6],
    colorInfoActive: C[7],
    colorInfoTextHover: C[8],
    colorInfoText: C[9],
    colorInfoTextActive: C[10],
    colorLinkHover: E[4],
    colorLink: E[6],
    colorLinkActive: E[7],
    colorBgMask: new rt("#000").setA(0.45).toRgbString(),
    colorWhite: "#fff",
  });
}
const ME = (e) => {
  let n = e,
    t = e,
    o = e,
    a = e;
  return (
    e < 6 && e >= 5
      ? (n = e + 1)
      : e < 16 && e >= 6
      ? (n = e + 2)
      : e >= 16 && (n = 16),
    e < 7 && e >= 5
      ? (t = 4)
      : e < 8 && e >= 7
      ? (t = 5)
      : e < 14 && e >= 8
      ? (t = 6)
      : e < 16 && e >= 14
      ? (t = 7)
      : e >= 16 && (t = 8),
    e < 6 && e >= 2 ? (o = 1) : e >= 6 && (o = 2),
    e > 4 && e < 8 ? (a = 4) : e >= 8 && (a = 6),
    {
      borderRadius: e,
      borderRadiusXS: o,
      borderRadiusSM: t,
      borderRadiusLG: n,
      borderRadiusOuter: a,
    }
  );
};
function AE(e) {
  const { motionUnit: n, motionBase: t, borderRadius: o, lineWidth: a } = e;
  return Object.assign(
    {
      motionDurationFast: `${(t + n).toFixed(1)}s`,
      motionDurationMid: `${(t + n * 2).toFixed(1)}s`,
      motionDurationSlow: `${(t + n * 3).toFixed(1)}s`,
      lineWidthBold: a + 1,
    },
    ME(o)
  );
}
const jE = (e) => {
  const { controlHeight: n } = e;
  return {
    controlHeightSM: n * 0.75,
    controlHeightXS: n * 0.5,
    controlHeightLG: n * 1.25,
  };
};
function Mu(e) {
  return (e + 8) / e;
}
function LE(e) {
  const n = Array.from({ length: 10 }).map((t, o) => {
    const a = o - 1,
      s = e * Math.pow(Math.E, a / 5),
      c = o > 1 ? Math.floor(s) : Math.ceil(s);
    return Math.floor(c / 2) * 2;
  });
  return (n[1] = e), n.map((t) => ({ size: t, lineHeight: Mu(t) }));
}
const zE = (e) => {
  const n = LE(e),
    t = n.map((m) => m.size),
    o = n.map((m) => m.lineHeight),
    a = t[1],
    s = t[0],
    c = t[2],
    f = o[1],
    p = o[0],
    h = o[2];
  return {
    fontSizeSM: s,
    fontSize: a,
    fontSizeLG: c,
    fontSizeXL: t[3],
    fontSizeHeading1: t[6],
    fontSizeHeading2: t[5],
    fontSizeHeading3: t[4],
    fontSizeHeading4: t[3],
    fontSizeHeading5: t[2],
    lineHeight: f,
    lineHeightLG: h,
    lineHeightSM: p,
    fontHeight: Math.round(f * a),
    fontHeightLG: Math.round(h * c),
    fontHeightSM: Math.round(p * s),
    lineHeightHeading1: o[6],
    lineHeightHeading2: o[5],
    lineHeightHeading3: o[4],
    lineHeightHeading4: o[3],
    lineHeightHeading5: o[2],
  };
};
function DE(e) {
  const { sizeUnit: n, sizeStep: t } = e;
  return {
    sizeXXL: n * (t + 8),
    sizeXL: n * (t + 4),
    sizeLG: n * (t + 2),
    sizeMD: n * (t + 1),
    sizeMS: n * t,
    size: n * t,
    sizeSM: n * (t - 1),
    sizeXS: n * (t - 2),
    sizeXXS: n * (t - 3),
  };
}
const xn = (e, n) => new rt(e).setA(n).toRgbString(),
  cl = (e, n) => new rt(e).darken(n).toHexString(),
  HE = (e) => {
    const n = kl(e);
    return {
      1: n[0],
      2: n[1],
      3: n[2],
      4: n[3],
      5: n[4],
      6: n[5],
      7: n[6],
      8: n[4],
      9: n[5],
      10: n[6],
    };
  },
  BE = (e, n) => {
    const t = e || "#fff",
      o = n || "#000";
    return {
      colorBgBase: t,
      colorTextBase: o,
      colorText: xn(o, 0.88),
      colorTextSecondary: xn(o, 0.65),
      colorTextTertiary: xn(o, 0.45),
      colorTextQuaternary: xn(o, 0.25),
      colorFill: xn(o, 0.15),
      colorFillSecondary: xn(o, 0.06),
      colorFillTertiary: xn(o, 0.04),
      colorFillQuaternary: xn(o, 0.02),
      colorBgSolid: xn(o, 1),
      colorBgSolidHover: xn(o, 0.75),
      colorBgSolidActive: xn(o, 0.95),
      colorBgLayout: cl(t, 4),
      colorBgContainer: cl(t, 0),
      colorBgElevated: cl(t, 0),
      colorBgSpotlight: xn(o, 0.85),
      colorBgBlur: "transparent",
      colorBorder: cl(t, 15),
      colorBorderSecondary: cl(t, 6),
    };
  };
function VE(e) {
  (kd.pink = kd.magenta), ($d.pink = $d.magenta);
  const n = Object.keys(vS)
    .map((t) => {
      const o = e[t] === kd[t] ? $d[t] : kl(e[t]);
      return Array.from({ length: 10 }, () => 1).reduce(
        (a, s, c) => (
          (a[`${t}-${c + 1}`] = o[c]), (a[`${t}${c + 1}`] = o[c]), a
        ),
        {}
      );
    })
    .reduce((t, o) => ((t = Object.assign(Object.assign({}, t), o)), t), {});
  return Object.assign(
    Object.assign(
      Object.assign(
        Object.assign(
          Object.assign(
            Object.assign(Object.assign({}, e), n),
            NE(e, {
              generateColorPalettes: HE,
              generateNeutralColorPalettes: BE,
            })
          ),
          zE(e.fontSize)
        ),
        DE(e)
      ),
      jE(e)
    ),
    AE(e)
  );
}
const SS = bh(VE),
  Lh = { token: Pl, override: { override: Pl }, hashed: !0 },
  wS = ne.createContext(Lh),
  Bu = "ant",
  sc = "anticon",
  UE = (e, n) => n || (e ? `${Bu}-${e}` : Bu),
  at = w.createContext({ getPrefixCls: UE, iconPrefixCls: sc }),
  { Consumer: NI } = at,
  y0 = {};
function bS(e) {
  const n = w.useContext(at),
    { getPrefixCls: t, direction: o, getPopupContainer: a } = n,
    s = n[e];
  return Object.assign(Object.assign({ classNames: y0, styles: y0 }, s), {
    getPrefixCls: t,
    direction: o,
    getPopupContainer: a,
  });
}
const WE = `-ant-${Date.now()}-${Math.random()}`;
function qE(e, n) {
  const t = {},
    o = (c, f) => {
      let p = c.clone();
      return (p = (f == null ? void 0 : f(p)) || p), p.toRgbString();
    },
    a = (c, f) => {
      const p = new rt(c),
        h = kl(p.toRgbString());
      (t[`${f}-color`] = o(p)),
        (t[`${f}-color-disabled`] = h[1]),
        (t[`${f}-color-hover`] = h[4]),
        (t[`${f}-color-active`] = h[6]),
        (t[`${f}-color-outline`] = p.clone().setA(0.2).toRgbString()),
        (t[`${f}-color-deprecated-bg`] = h[0]),
        (t[`${f}-color-deprecated-border`] = h[2]);
    };
  if (n.primaryColor) {
    a(n.primaryColor, "primary");
    const c = new rt(n.primaryColor),
      f = kl(c.toRgbString());
    f.forEach((h, m) => {
      t[`primary-${m + 1}`] = h;
    }),
      (t["primary-color-deprecated-l-35"] = o(c, (h) => h.lighten(35))),
      (t["primary-color-deprecated-l-20"] = o(c, (h) => h.lighten(20))),
      (t["primary-color-deprecated-t-20"] = o(c, (h) => h.tint(20))),
      (t["primary-color-deprecated-t-50"] = o(c, (h) => h.tint(50))),
      (t["primary-color-deprecated-f-12"] = o(c, (h) => h.setA(h.a * 0.12)));
    const p = new rt(f[0]);
    (t["primary-color-active-deprecated-f-30"] = o(p, (h) =>
      h.setA(h.a * 0.3)
    )),
      (t["primary-color-active-deprecated-d-02"] = o(p, (h) => h.darken(2)));
  }
  return (
    n.successColor && a(n.successColor, "success"),
    n.warningColor && a(n.warningColor, "warning"),
    n.errorColor && a(n.errorColor, "error"),
    n.infoColor && a(n.infoColor, "info"),
    `
  :root {
    ${Object.keys(t).map((c) => `--${e}-${c}: ${t[c]};`).join(`
`)}
  }
  `.trim()
  );
}
function GE(e, n) {
  const t = qE(e, n);
  nn() && Rr(t, `${WE}-dynamic-theme`);
}
const Vu = w.createContext(!1),
  CS = (e) => {
    let { children: n, disabled: t } = e;
    const o = w.useContext(Vu);
    return w.createElement(Vu.Provider, { value: t ?? o }, n);
  },
  ia = w.createContext(void 0),
  KE = (e) => {
    let { children: n, size: t } = e;
    const o = w.useContext(ia);
    return w.createElement(ia.Provider, { value: t || o }, n);
  };
function QE() {
  const e = w.useContext(Vu),
    n = w.useContext(ia);
  return { componentDisabled: e, componentSize: n };
}
var _S = Ft(function e() {
    Rt(this, e);
  }),
  xS = "CALC_UNIT",
  ZE = new RegExp(xS, "g");
function Td(e) {
  return typeof e == "number" ? "".concat(e).concat(xS) : e;
}
var XE = (function (e) {
    eo(t, e);
    var n = to(t);
    function t(o, a) {
      var s;
      Rt(this, t),
        (s = n.call(this)),
        W(Pe(s), "result", ""),
        W(Pe(s), "unitlessCssVar", void 0),
        W(Pe(s), "lowPriority", void 0);
      var c = xe(o);
      return (
        (s.unitlessCssVar = a),
        o instanceof t
          ? (s.result = "(".concat(o.result, ")"))
          : c === "number"
          ? (s.result = Td(o))
          : c === "string" && (s.result = o),
        s
      );
    }
    return (
      Ft(t, [
        {
          key: "add",
          value: function (a) {
            return (
              a instanceof t
                ? (this.result = ""
                    .concat(this.result, " + ")
                    .concat(a.getResult()))
                : (typeof a == "number" || typeof a == "string") &&
                  (this.result = "".concat(this.result, " + ").concat(Td(a))),
              (this.lowPriority = !0),
              this
            );
          },
        },
        {
          key: "sub",
          value: function (a) {
            return (
              a instanceof t
                ? (this.result = ""
                    .concat(this.result, " - ")
                    .concat(a.getResult()))
                : (typeof a == "number" || typeof a == "string") &&
                  (this.result = "".concat(this.result, " - ").concat(Td(a))),
              (this.lowPriority = !0),
              this
            );
          },
        },
        {
          key: "mul",
          value: function (a) {
            return (
              this.lowPriority && (this.result = "(".concat(this.result, ")")),
              a instanceof t
                ? (this.result = ""
                    .concat(this.result, " * ")
                    .concat(a.getResult(!0)))
                : (typeof a == "number" || typeof a == "string") &&
                  (this.result = "".concat(this.result, " * ").concat(a)),
              (this.lowPriority = !1),
              this
            );
          },
        },
        {
          key: "div",
          value: function (a) {
            return (
              this.lowPriority && (this.result = "(".concat(this.result, ")")),
              a instanceof t
                ? (this.result = ""
                    .concat(this.result, " / ")
                    .concat(a.getResult(!0)))
                : (typeof a == "number" || typeof a == "string") &&
                  (this.result = "".concat(this.result, " / ").concat(a)),
              (this.lowPriority = !1),
              this
            );
          },
        },
        {
          key: "getResult",
          value: function (a) {
            return this.lowPriority || a
              ? "(".concat(this.result, ")")
              : this.result;
          },
        },
        {
          key: "equal",
          value: function (a) {
            var s = this,
              c = a || {},
              f = c.unit,
              p = !0;
            return (
              typeof f == "boolean"
                ? (p = f)
                : Array.from(this.unitlessCssVar).some(function (h) {
                    return s.result.includes(h);
                  }) && (p = !1),
              (this.result = this.result.replace(ZE, p ? "px" : "")),
              typeof this.lowPriority < "u"
                ? "calc(".concat(this.result, ")")
                : this.result
            );
          },
        },
      ]),
      t
    );
  })(_S),
  YE = (function (e) {
    eo(t, e);
    var n = to(t);
    function t(o) {
      var a;
      return (
        Rt(this, t),
        (a = n.call(this)),
        W(Pe(a), "result", 0),
        o instanceof t
          ? (a.result = o.result)
          : typeof o == "number" && (a.result = o),
        a
      );
    }
    return (
      Ft(t, [
        {
          key: "add",
          value: function (a) {
            return (
              a instanceof t
                ? (this.result += a.result)
                : typeof a == "number" && (this.result += a),
              this
            );
          },
        },
        {
          key: "sub",
          value: function (a) {
            return (
              a instanceof t
                ? (this.result -= a.result)
                : typeof a == "number" && (this.result -= a),
              this
            );
          },
        },
        {
          key: "mul",
          value: function (a) {
            return (
              a instanceof t
                ? (this.result *= a.result)
                : typeof a == "number" && (this.result *= a),
              this
            );
          },
        },
        {
          key: "div",
          value: function (a) {
            return (
              a instanceof t
                ? (this.result /= a.result)
                : typeof a == "number" && (this.result /= a),
              this
            );
          },
        },
        {
          key: "equal",
          value: function () {
            return this.result;
          },
        },
      ]),
      t
    );
  })(_S),
  JE = function (n, t) {
    var o = n === "css" ? XE : YE;
    return function (a) {
      return new o(a, t);
    };
  },
  S0 = function (n, t) {
    return "".concat(
      [
        t,
        n
          .replace(/([A-Z]+)([A-Z][a-z]+)/g, "$1-$2")
          .replace(/([a-z])([A-Z])/g, "$1-$2"),
      ]
        .filter(Boolean)
        .join("-")
    );
  };
function $l(e) {
  var n = w.useRef();
  n.current = e;
  var t = w.useCallback(function () {
    for (var o, a = arguments.length, s = new Array(a), c = 0; c < a; c++)
      s[c] = arguments[c];
    return (o = n.current) === null || o === void 0
      ? void 0
      : o.call.apply(o, [n].concat(s));
  }, []);
  return t;
}
function Uu(e) {
  var n = w.useRef(!1),
    t = w.useState(e),
    o = me(t, 2),
    a = o[0],
    s = o[1];
  w.useEffect(function () {
    return (
      (n.current = !1),
      function () {
        n.current = !0;
      }
    );
  }, []);
  function c(f, p) {
    (p && n.current) || s(f);
  }
  return [a, c];
}
function w0(e, n, t, o) {
  var a = Z({}, n[e]);
  if (o != null && o.deprecatedTokens) {
    var s = o.deprecatedTokens;
    s.forEach(function (f) {
      var p = me(f, 2),
        h = p[0],
        m = p[1];
      if ((a != null && a[h]) || (a != null && a[m])) {
        var S;
        ((S = a[m]) !== null && S !== void 0) ||
          (a[m] = a == null ? void 0 : a[h]);
      }
    });
  }
  var c = Z(Z({}, t), a);
  return (
    Object.keys(c).forEach(function (f) {
      c[f] === n[f] && delete c[f];
    }),
    c
  );
}
var ES = typeof CSSINJS_STATISTIC < "u",
  zh = !0;
function fr() {
  for (var e = arguments.length, n = new Array(e), t = 0; t < e; t++)
    n[t] = arguments[t];
  if (!ES) return Object.assign.apply(Object, [{}].concat(n));
  zh = !1;
  var o = {};
  return (
    n.forEach(function (a) {
      if (xe(a) === "object") {
        var s = Object.keys(a);
        s.forEach(function (c) {
          Object.defineProperty(o, c, {
            configurable: !0,
            enumerable: !0,
            get: function () {
              return a[c];
            },
          });
        });
      }
    }),
    (zh = !0),
    o
  );
}
var b0 = {};
function e2() {}
var t2 = function (n) {
  var t,
    o = n,
    a = e2;
  return (
    ES &&
      typeof Proxy < "u" &&
      ((t = new Set()),
      (o = new Proxy(n, {
        get: function (c, f) {
          if (zh) {
            var p;
            (p = t) === null || p === void 0 || p.add(f);
          }
          return c[f];
        },
      })),
      (a = function (c, f) {
        var p;
        b0[c] = {
          global: Array.from(t),
          component: Z(
            Z({}, (p = b0[c]) === null || p === void 0 ? void 0 : p.component),
            f
          ),
        };
      })),
    { token: o, keys: t, flush: a }
  );
};
function C0(e, n, t) {
  if (typeof t == "function") {
    var o;
    return t(fr(n, (o = n[e]) !== null && o !== void 0 ? o : {}));
  }
  return t ?? {};
}
function n2(e) {
  return e === "js"
    ? { max: Math.max, min: Math.min }
    : {
        max: function () {
          for (var t = arguments.length, o = new Array(t), a = 0; a < t; a++)
            o[a] = arguments[a];
          return "max(".concat(
            o
              .map(function (s) {
                return $e(s);
              })
              .join(","),
            ")"
          );
        },
        min: function () {
          for (var t = arguments.length, o = new Array(t), a = 0; a < t; a++)
            o[a] = arguments[a];
          return "min(".concat(
            o
              .map(function (s) {
                return $e(s);
              })
              .join(","),
            ")"
          );
        },
      };
}
var r2 = 1e3 * 60 * 10,
  i2 = (function () {
    function e() {
      Rt(this, e),
        W(this, "map", new Map()),
        W(this, "objectIDMap", new WeakMap()),
        W(this, "nextID", 0),
        W(this, "lastAccessBeat", new Map()),
        W(this, "accessBeat", 0);
    }
    return (
      Ft(e, [
        {
          key: "set",
          value: function (t, o) {
            this.clear();
            var a = this.getCompositeKey(t);
            this.map.set(a, o), this.lastAccessBeat.set(a, Date.now());
          },
        },
        {
          key: "get",
          value: function (t) {
            var o = this.getCompositeKey(t),
              a = this.map.get(o);
            return (
              this.lastAccessBeat.set(o, Date.now()), (this.accessBeat += 1), a
            );
          },
        },
        {
          key: "getCompositeKey",
          value: function (t) {
            var o = this,
              a = t.map(function (s) {
                return s && xe(s) === "object"
                  ? "obj_".concat(o.getObjectID(s))
                  : "".concat(xe(s), "_").concat(s);
              });
            return a.join("|");
          },
        },
        {
          key: "getObjectID",
          value: function (t) {
            if (this.objectIDMap.has(t)) return this.objectIDMap.get(t);
            var o = this.nextID;
            return this.objectIDMap.set(t, o), (this.nextID += 1), o;
          },
        },
        {
          key: "clear",
          value: function () {
            var t = this;
            if (this.accessBeat > 1e4) {
              var o = Date.now();
              this.lastAccessBeat.forEach(function (a, s) {
                o - a > r2 && (t.map.delete(s), t.lastAccessBeat.delete(s));
              }),
                (this.accessBeat = 0);
            }
          },
        },
      ]),
      e
    );
  })(),
  _0 = new i2();
function o2(e, n) {
  return ne.useMemo(function () {
    var t = _0.get(n);
    if (t) return t;
    var o = e();
    return _0.set(n, o), o;
  }, n);
}
var a2 = function () {
  return {};
};
function l2(e) {
  var n = e.useCSP,
    t = n === void 0 ? a2 : n,
    o = e.useToken,
    a = e.usePrefix,
    s = e.getResetStyles,
    c = e.getCommonStyle,
    f = e.getCompUnitless;
  function p(g, x, _, C) {
    var y = Array.isArray(g) ? g[0] : g;
    function O(M) {
      return ""
        .concat(String(y))
        .concat(M.slice(0, 1).toUpperCase())
        .concat(M.slice(1));
    }
    var E = (C == null ? void 0 : C.unitless) || {},
      k = typeof f == "function" ? f(g) : {},
      P = Z(Z({}, k), {}, W({}, O("zIndexPopup"), !0));
    Object.keys(E).forEach(function (M) {
      P[O(M)] = E[M];
    });
    var T = Z(Z({}, C), {}, { unitless: P, prefixToken: O }),
      N = m(g, x, _, T),
      R = h(y, _, T);
    return function (M) {
      var I =
          arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : M,
        L = N(M, I),
        V = me(L, 2),
        ee = V[1],
        Y = R(I),
        J = me(Y, 2),
        le = J[0],
        B = J[1];
      return [le, ee, B];
    };
  }
  function h(g, x, _) {
    var C = _.unitless,
      y = _.injectStyle,
      O = y === void 0 ? !0 : y,
      E = _.prefixToken,
      k = _.ignore,
      P = function (R) {
        var M = R.rootCls,
          I = R.cssVar,
          L = I === void 0 ? {} : I,
          V = o(),
          ee = V.realToken;
        return (
          gE(
            {
              path: [g],
              prefix: L.prefix,
              key: L.key,
              unitless: C,
              ignore: k,
              token: ee,
              scope: M,
            },
            function () {
              var Y = C0(g, ee, x),
                J = w0(g, ee, Y, {
                  deprecatedTokens: _ == null ? void 0 : _.deprecatedTokens,
                });
              return (
                Object.keys(Y).forEach(function (le) {
                  (J[E(le)] = J[le]), delete J[le];
                }),
                J
              );
            }
          ),
          null
        );
      },
      T = function (R) {
        var M = o(),
          I = M.cssVar;
        return [
          function (L) {
            return O && I
              ? ne.createElement(
                  ne.Fragment,
                  null,
                  ne.createElement(P, { rootCls: R, cssVar: I, component: g }),
                  L
                )
              : L;
          },
          I == null ? void 0 : I.key,
        ];
      };
    return T;
  }
  function m(g, x, _) {
    var C = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : {},
      y = Array.isArray(g) ? g : [g, g],
      O = me(y, 1),
      E = O[0],
      k = y.join("-"),
      P = e.layer || { name: "antd" };
    return function (T) {
      var N =
          arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : T,
        R = o(),
        M = R.theme,
        I = R.realToken,
        L = R.hashId,
        V = R.token,
        ee = R.cssVar,
        Y = a(),
        J = Y.rootPrefixCls,
        le = Y.iconPrefixCls,
        B = t(),
        D = ee ? "css" : "js",
        j = o2(
          function () {
            var X = new Set();
            return (
              ee &&
                Object.keys(C.unitless || {}).forEach(function (ie) {
                  X.add(ku(ie, ee.prefix)), X.add(ku(ie, S0(E, ee.prefix)));
                }),
              JE(D, X)
            );
          },
          [D, E, ee == null ? void 0 : ee.prefix]
        ),
        Q = n2(D),
        G = Q.max,
        $ = Q.min,
        H = {
          theme: M,
          token: V,
          hashId: L,
          nonce: function () {
            return B.nonce;
          },
          clientOnly: C.clientOnly,
          layer: P,
          order: C.order || -999,
        };
      typeof s == "function" &&
        Eh(
          Z(Z({}, H), {}, { clientOnly: !1, path: ["Shared", J] }),
          function () {
            return s(V, {
              prefix: { rootPrefixCls: J, iconPrefixCls: le },
              csp: B,
            });
          }
        );
      var se = Eh(Z(Z({}, H), {}, { path: [k, T, le] }), function () {
        if (C.injectStyle === !1) return [];
        var X = t2(V),
          ie = X.token,
          fe = X.flush,
          ce = C0(E, I, _),
          Se = ".".concat(T),
          we = w0(E, I, ce, { deprecatedTokens: C.deprecatedTokens });
        ee &&
          ce &&
          xe(ce) === "object" &&
          Object.keys(ce).forEach(function (Ge) {
            ce[Ge] = "var(".concat(ku(Ge, S0(E, ee.prefix)), ")");
          });
        var Re = fr(
            ie,
            {
              componentCls: Se,
              prefixCls: T,
              iconCls: ".".concat(le),
              antCls: ".".concat(J),
              calc: j,
              max: G,
              min: $,
            },
            ee ? ce : we
          ),
          Ue = x(Re, {
            hashId: L,
            prefixCls: T,
            rootPrefixCls: J,
            iconPrefixCls: le,
          });
        fe(E, we);
        var Ae = typeof c == "function" ? c(Re, T, N, C.resetFont) : null;
        return [C.resetStyle === !1 ? null : Ae, Ue];
      });
      return [se, L];
    };
  }
  function S(g, x, _) {
    var C = arguments.length > 3 && arguments[3] !== void 0 ? arguments[3] : {},
      y = m(g, x, _, Z({ resetStyle: !1, order: -998 }, C)),
      O = function (k) {
        var P = k.prefixCls,
          T = k.rootCls,
          N = T === void 0 ? P : T;
        return y(P, N), null;
      };
    return O;
  }
  return {
    genStyleHooks: p,
    genSubStyleComponent: S,
    genComponentStyleHook: m,
  };
}
const Ip = [
    "blue",
    "purple",
    "cyan",
    "green",
    "magenta",
    "pink",
    "red",
    "orange",
    "yellow",
    "volcano",
    "geekblue",
    "lime",
    "gold",
  ],
  s2 = "5.24.5";
function Rd(e) {
  return e >= 0 && e <= 255;
}
function dl(e, n) {
  const { r: t, g: o, b: a, a: s } = new rt(e).toRgb();
  if (s < 1) return e;
  const { r: c, g: f, b: p } = new rt(n).toRgb();
  for (let h = 0.01; h <= 1; h += 0.01) {
    const m = Math.round((t - c * (1 - h)) / h),
      S = Math.round((o - f * (1 - h)) / h),
      g = Math.round((a - p * (1 - h)) / h);
    if (Rd(m) && Rd(S) && Rd(g))
      return new rt({
        r: m,
        g: S,
        b: g,
        a: Math.round(h * 100) / 100,
      }).toRgbString();
  }
  return new rt({ r: t, g: o, b: a, a: 1 }).toRgbString();
}
var u2 = function (e, n) {
  var t = {};
  for (var o in e)
    Object.prototype.hasOwnProperty.call(e, o) &&
      n.indexOf(o) < 0 &&
      (t[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var a = 0, o = Object.getOwnPropertySymbols(e); a < o.length; a++)
      n.indexOf(o[a]) < 0 &&
        Object.prototype.propertyIsEnumerable.call(e, o[a]) &&
        (t[o[a]] = e[o[a]]);
  return t;
};
function OS(e) {
  const { override: n } = e,
    t = u2(e, ["override"]),
    o = Object.assign({}, n);
  Object.keys(Pl).forEach((g) => {
    delete o[g];
  });
  const a = Object.assign(Object.assign({}, t), o),
    s = 480,
    c = 576,
    f = 768,
    p = 992,
    h = 1200,
    m = 1600;
  if (a.motion === !1) {
    const g = "0s";
    (a.motionDurationFast = g),
      (a.motionDurationMid = g),
      (a.motionDurationSlow = g);
  }
  return Object.assign(
    Object.assign(Object.assign({}, a), {
      colorFillContent: a.colorFillSecondary,
      colorFillContentHover: a.colorFill,
      colorFillAlter: a.colorFillQuaternary,
      colorBgContainerDisabled: a.colorFillTertiary,
      colorBorderBg: a.colorBgContainer,
      colorSplit: dl(a.colorBorderSecondary, a.colorBgContainer),
      colorTextPlaceholder: a.colorTextQuaternary,
      colorTextDisabled: a.colorTextQuaternary,
      colorTextHeading: a.colorText,
      colorTextLabel: a.colorTextSecondary,
      colorTextDescription: a.colorTextTertiary,
      colorTextLightSolid: a.colorWhite,
      colorHighlight: a.colorError,
      colorBgTextHover: a.colorFillSecondary,
      colorBgTextActive: a.colorFill,
      colorIcon: a.colorTextTertiary,
      colorIconHover: a.colorText,
      colorErrorOutline: dl(a.colorErrorBg, a.colorBgContainer),
      colorWarningOutline: dl(a.colorWarningBg, a.colorBgContainer),
      fontSizeIcon: a.fontSizeSM,
      lineWidthFocus: a.lineWidth * 3,
      lineWidth: a.lineWidth,
      controlOutlineWidth: a.lineWidth * 2,
      controlInteractiveSize: a.controlHeight / 2,
      controlItemBgHover: a.colorFillTertiary,
      controlItemBgActive: a.colorPrimaryBg,
      controlItemBgActiveHover: a.colorPrimaryBgHover,
      controlItemBgActiveDisabled: a.colorFill,
      controlTmpOutline: a.colorFillQuaternary,
      controlOutline: dl(a.colorPrimaryBg, a.colorBgContainer),
      lineType: a.lineType,
      borderRadius: a.borderRadius,
      borderRadiusXS: a.borderRadiusXS,
      borderRadiusSM: a.borderRadiusSM,
      borderRadiusLG: a.borderRadiusLG,
      fontWeightStrong: 600,
      opacityLoading: 0.65,
      linkDecoration: "none",
      linkHoverDecoration: "none",
      linkFocusDecoration: "none",
      controlPaddingHorizontal: 12,
      controlPaddingHorizontalSM: 8,
      paddingXXS: a.sizeXXS,
      paddingXS: a.sizeXS,
      paddingSM: a.sizeSM,
      padding: a.size,
      paddingMD: a.sizeMD,
      paddingLG: a.sizeLG,
      paddingXL: a.sizeXL,
      paddingContentHorizontalLG: a.sizeLG,
      paddingContentVerticalLG: a.sizeMS,
      paddingContentHorizontal: a.sizeMS,
      paddingContentVertical: a.sizeSM,
      paddingContentHorizontalSM: a.size,
      paddingContentVerticalSM: a.sizeXS,
      marginXXS: a.sizeXXS,
      marginXS: a.sizeXS,
      marginSM: a.sizeSM,
      margin: a.size,
      marginMD: a.sizeMD,
      marginLG: a.sizeLG,
      marginXL: a.sizeXL,
      marginXXL: a.sizeXXL,
      boxShadow: `
      0 6px 16px 0 rgba(0, 0, 0, 0.08),
      0 3px 6px -4px rgba(0, 0, 0, 0.12),
      0 9px 28px 8px rgba(0, 0, 0, 0.05)
    `,
      boxShadowSecondary: `
      0 6px 16px 0 rgba(0, 0, 0, 0.08),
      0 3px 6px -4px rgba(0, 0, 0, 0.12),
      0 9px 28px 8px rgba(0, 0, 0, 0.05)
    `,
      boxShadowTertiary: `
      0 1px 2px 0 rgba(0, 0, 0, 0.03),
      0 1px 6px -1px rgba(0, 0, 0, 0.02),
      0 2px 4px 0 rgba(0, 0, 0, 0.02)
    `,
      screenXS: s,
      screenXSMin: s,
      screenXSMax: c - 1,
      screenSM: c,
      screenSMMin: c,
      screenSMMax: f - 1,
      screenMD: f,
      screenMDMin: f,
      screenMDMax: p - 1,
      screenLG: p,
      screenLGMin: p,
      screenLGMax: h - 1,
      screenXL: h,
      screenXLMin: h,
      screenXLMax: m - 1,
      screenXXL: m,
      screenXXLMin: m,
      boxShadowPopoverArrow: "2px 2px 5px rgba(0, 0, 0, 0.05)",
      boxShadowCard: `
      0 1px 2px -2px ${new rt("rgba(0, 0, 0, 0.16)").toRgbString()},
      0 3px 6px 0 ${new rt("rgba(0, 0, 0, 0.12)").toRgbString()},
      0 5px 12px 4px ${new rt("rgba(0, 0, 0, 0.09)").toRgbString()}
    `,
      boxShadowDrawerRight: `
      -6px 0 16px 0 rgba(0, 0, 0, 0.08),
      -3px 0 6px -4px rgba(0, 0, 0, 0.12),
      -9px 0 28px 8px rgba(0, 0, 0, 0.05)
    `,
      boxShadowDrawerLeft: `
      6px 0 16px 0 rgba(0, 0, 0, 0.08),
      3px 0 6px -4px rgba(0, 0, 0, 0.12),
      9px 0 28px 8px rgba(0, 0, 0, 0.05)
    `,
      boxShadowDrawerUp: `
      0 6px 16px 0 rgba(0, 0, 0, 0.08),
      0 3px 6px -4px rgba(0, 0, 0, 0.12),
      0 9px 28px 8px rgba(0, 0, 0, 0.05)
    `,
      boxShadowDrawerDown: `
      0 -6px 16px 0 rgba(0, 0, 0, 0.08),
      0 -3px 6px -4px rgba(0, 0, 0, 0.12),
      0 -9px 28px 8px rgba(0, 0, 0, 0.05)
    `,
      boxShadowTabsOverflowLeft: "inset 10px 0 8px -8px rgba(0, 0, 0, 0.08)",
      boxShadowTabsOverflowRight: "inset -10px 0 8px -8px rgba(0, 0, 0, 0.08)",
      boxShadowTabsOverflowTop: "inset 0 10px 8px -8px rgba(0, 0, 0, 0.08)",
      boxShadowTabsOverflowBottom: "inset 0 -10px 8px -8px rgba(0, 0, 0, 0.08)",
    }),
    o
  );
}
var x0 = function (e, n) {
  var t = {};
  for (var o in e)
    Object.prototype.hasOwnProperty.call(e, o) &&
      n.indexOf(o) < 0 &&
      (t[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var a = 0, o = Object.getOwnPropertySymbols(e); a < o.length; a++)
      n.indexOf(o[a]) < 0 &&
        Object.prototype.propertyIsEnumerable.call(e, o[a]) &&
        (t[o[a]] = e[o[a]]);
  return t;
};
const PS = {
    lineHeight: !0,
    lineHeightSM: !0,
    lineHeightLG: !0,
    lineHeightHeading1: !0,
    lineHeightHeading2: !0,
    lineHeightHeading3: !0,
    lineHeightHeading4: !0,
    lineHeightHeading5: !0,
    opacityLoading: !0,
    fontWeightStrong: !0,
    zIndexPopupBase: !0,
    zIndexBase: !0,
    opacityImage: !0,
  },
  c2 = {
    size: !0,
    sizeSM: !0,
    sizeLG: !0,
    sizeMD: !0,
    sizeXS: !0,
    sizeXXS: !0,
    sizeMS: !0,
    sizeXL: !0,
    sizeXXL: !0,
    sizeUnit: !0,
    sizeStep: !0,
    motionBase: !0,
    motionUnit: !0,
  },
  f2 = {
    screenXS: !0,
    screenXSMin: !0,
    screenXSMax: !0,
    screenSM: !0,
    screenSMMin: !0,
    screenSMMax: !0,
    screenMD: !0,
    screenMDMin: !0,
    screenMDMax: !0,
    screenLG: !0,
    screenLGMin: !0,
    screenLGMax: !0,
    screenXL: !0,
    screenXLMin: !0,
    screenXLMax: !0,
    screenXXL: !0,
    screenXXLMin: !0,
  },
  kS = (e, n, t) => {
    const o = t.getDerivativeToken(e),
      { override: a } = n,
      s = x0(n, ["override"]);
    let c = Object.assign(Object.assign({}, o), { override: a });
    return (
      (c = OS(c)),
      s &&
        Object.entries(s).forEach((f) => {
          let [p, h] = f;
          const { theme: m } = h,
            S = x0(h, ["theme"]);
          let g = S;
          m &&
            (g = kS(
              Object.assign(Object.assign({}, c), S),
              { override: S },
              m
            )),
            (c[p] = g);
        }),
      c
    );
  };
function Fr() {
  const {
      token: e,
      hashed: n,
      theme: t,
      override: o,
      cssVar: a,
    } = ne.useContext(wS),
    s = `${s2}-${n || ""}`,
    c = t || SS,
    [f, p, h] = Vx(c, [Pl, e], {
      salt: s,
      override: o,
      getComputedToken: kS,
      formatToken: OS,
      cssVar: a && {
        prefix: a.prefix,
        key: a.key,
        unitless: PS,
        ignore: c2,
        preserve: f2,
      },
    });
  return [c, h, n ? p : "", f, a];
}
const $S = function (e) {
    let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
    return {
      boxSizing: "border-box",
      margin: 0,
      padding: 0,
      color: e.colorText,
      fontSize: e.fontSize,
      lineHeight: e.lineHeight,
      listStyle: "none",
      fontFamily: n ? "inherit" : e.fontFamily,
    };
  },
  TS = () => ({
    display: "inline-flex",
    alignItems: "center",
    color: "inherit",
    fontStyle: "normal",
    lineHeight: 0,
    textAlign: "center",
    textTransform: "none",
    verticalAlign: "-0.125em",
    textRendering: "optimizeLegibility",
    "-webkit-font-smoothing": "antialiased",
    "-moz-osx-font-smoothing": "grayscale",
    "> *": { lineHeight: 1 },
    svg: { display: "inline-block" },
  }),
  d2 = () => ({
    "&::before": { display: "table", content: '""' },
    "&::after": { display: "table", clear: "both", content: '""' },
  }),
  h2 = (e) => ({
    a: {
      color: e.colorLink,
      textDecoration: e.linkDecoration,
      backgroundColor: "transparent",
      outline: "none",
      cursor: "pointer",
      transition: `color ${e.motionDurationSlow}`,
      "-webkit-text-decoration-skip": "objects",
      "&:hover": { color: e.colorLinkHover },
      "&:active": { color: e.colorLinkActive },
      "&:active, &:hover": {
        textDecoration: e.linkHoverDecoration,
        outline: 0,
      },
      "&:focus": { textDecoration: e.linkFocusDecoration, outline: 0 },
      "&[disabled]": { color: e.colorTextDisabled, cursor: "not-allowed" },
    },
  }),
  p2 = (e, n, t, o) => {
    const a = `[class^="${n}"], [class*=" ${n}"]`,
      s = t ? `.${t}` : a,
      c = {
        boxSizing: "border-box",
        "&::before, &::after": { boxSizing: "border-box" },
      };
    let f = {};
    return (
      o !== !1 && (f = { fontFamily: e.fontFamily, fontSize: e.fontSize }),
      { [s]: Object.assign(Object.assign(Object.assign({}, f), c), { [a]: c }) }
    );
  },
  m2 = (e, n) => ({
    outline: `${$e(e.lineWidthFocus)} solid ${e.colorPrimaryBorder}`,
    outlineOffset: n ?? 1,
    transition: "outline-offset 0s, outline 0s",
  }),
  Np = (e, n) => ({ "&:focus-visible": Object.assign({}, m2(e, n)) }),
  RS = (e) => ({
    [`.${e}`]: Object.assign(Object.assign({}, TS()), {
      [`.${e} .${e}-icon`]: { display: "block" },
    }),
  }),
  {
    genStyleHooks: ua,
    genComponentStyleHook: v2,
    genSubStyleComponent: Mp,
  } = l2({
    usePrefix: () => {
      const { getPrefixCls: e, iconPrefixCls: n } = w.useContext(at);
      return { rootPrefixCls: e(), iconPrefixCls: n };
    },
    useToken: () => {
      const [e, n, t, o, a] = Fr();
      return { theme: e, realToken: n, hashId: t, token: o, cssVar: a };
    },
    useCSP: () => {
      const { csp: e } = w.useContext(at);
      return e ?? {};
    },
    getResetStyles: (e, n) => {
      var t;
      const o = h2(e);
      return [
        o,
        { "&": o },
        RS(
          (t = n == null ? void 0 : n.prefix.iconPrefixCls) !== null &&
            t !== void 0
            ? t
            : sc
        ),
      ];
    },
    getCommonStyle: p2,
    getCompUnitless: () => PS,
  }),
  g2 = (e, n) => {
    const [t, o] = Fr();
    return Eh(
      {
        token: o,
        hashId: "",
        path: ["ant-design-icons", e],
        nonce: () => (n == null ? void 0 : n.nonce),
        layer: { name: "antd" },
      },
      () => [RS(e)]
    );
  },
  y2 = Object.assign({}, nc),
  { useId: E0 } = y2,
  S2 = () => "",
  w2 = typeof E0 > "u" ? S2 : E0;
function b2(e, n, t) {
  var o;
  const a = e || {},
    s =
      a.inherit === !1 || !n
        ? Object.assign(Object.assign({}, Lh), {
            hashed:
              (o = n == null ? void 0 : n.hashed) !== null && o !== void 0
                ? o
                : Lh.hashed,
            cssVar: n == null ? void 0 : n.cssVar,
          })
        : n,
    c = w2();
  return yp(
    () => {
      var f, p;
      if (!e) return n;
      const h = Object.assign({}, s.components);
      Object.keys(e.components || {}).forEach((g) => {
        h[g] = Object.assign(Object.assign({}, h[g]), e.components[g]);
      });
      const m = `css-var-${c.replace(/:/g, "")}`,
        S =
          ((f = a.cssVar) !== null && f !== void 0 ? f : s.cssVar) &&
          Object.assign(
            Object.assign(
              Object.assign(
                { prefix: t == null ? void 0 : t.prefixCls },
                typeof s.cssVar == "object" ? s.cssVar : {}
              ),
              typeof a.cssVar == "object" ? a.cssVar : {}
            ),
            {
              key:
                (typeof a.cssVar == "object" &&
                  ((p = a.cssVar) === null || p === void 0 ? void 0 : p.key)) ||
                m,
            }
          );
      return Object.assign(Object.assign(Object.assign({}, s), a), {
        token: Object.assign(Object.assign({}, s.token), a.token),
        components: h,
        cssVar: S,
      });
    },
    [a, s],
    (f, p) =>
      f.some((h, m) => {
        const S = p[m];
        return !Sh(h, S, !0);
      })
  );
}
var C2 = ["children"],
  FS = w.createContext({});
function _2(e) {
  var n = e.children,
    t = kn(e, C2);
  return w.createElement(FS.Provider, { value: t }, n);
}
var x2 = (function (e) {
  eo(t, e);
  var n = to(t);
  function t() {
    return Rt(this, t), n.apply(this, arguments);
  }
  return (
    Ft(t, [
      {
        key: "render",
        value: function () {
          return this.props.children;
        },
      },
    ]),
    t
  );
})(w.Component);
function E2(e) {
  var n = w.useReducer(function (f) {
      return f + 1;
    }, 0),
    t = me(n, 2),
    o = t[1],
    a = w.useRef(e),
    s = $l(function () {
      return a.current;
    }),
    c = $l(function (f) {
      (a.current = typeof f == "function" ? f(a.current) : f), o();
    });
  return [s, c];
}
var ii = "none",
  gu = "appear",
  yu = "enter",
  Su = "leave",
  O0 = "none",
  Bn = "prepare",
  Do = "start",
  Ho = "active",
  Ap = "end",
  IS = "prepared";
function P0(e, n) {
  var t = {};
  return (
    (t[e.toLowerCase()] = n.toLowerCase()),
    (t["Webkit".concat(e)] = "webkit".concat(n)),
    (t["Moz".concat(e)] = "moz".concat(n)),
    (t["ms".concat(e)] = "MS".concat(n)),
    (t["O".concat(e)] = "o".concat(n.toLowerCase())),
    t
  );
}
function O2(e, n) {
  var t = {
    animationend: P0("Animation", "AnimationEnd"),
    transitionend: P0("Transition", "TransitionEnd"),
  };
  return (
    e &&
      ("AnimationEvent" in n || delete t.animationend.animation,
      "TransitionEvent" in n || delete t.transitionend.transition),
    t
  );
}
var P2 = O2(nn(), typeof window < "u" ? window : {}),
  NS = {};
if (nn()) {
  var k2 = document.createElement("div");
  NS = k2.style;
}
var wu = {};
function MS(e) {
  if (wu[e]) return wu[e];
  var n = P2[e];
  if (n)
    for (var t = Object.keys(n), o = t.length, a = 0; a < o; a += 1) {
      var s = t[a];
      if (Object.prototype.hasOwnProperty.call(n, s) && s in NS)
        return (wu[e] = n[s]), wu[e];
    }
  return "";
}
var AS = MS("animationend"),
  jS = MS("transitionend"),
  LS = !!(AS && jS),
  k0 = AS || "animationend",
  $0 = jS || "transitionend";
function T0(e, n) {
  if (!e) return null;
  if (xe(e) === "object") {
    var t = n.replace(/-\w/g, function (o) {
      return o[1].toUpperCase();
    });
    return e[t];
  }
  return "".concat(e, "-").concat(n);
}
const $2 = function (e) {
  var n = w.useRef();
  function t(a) {
    a && (a.removeEventListener($0, e), a.removeEventListener(k0, e));
  }
  function o(a) {
    n.current && n.current !== a && t(n.current),
      a &&
        a !== n.current &&
        (a.addEventListener($0, e), a.addEventListener(k0, e), (n.current = a));
  }
  return (
    w.useEffect(function () {
      return function () {
        t(n.current);
      };
    }, []),
    [o, t]
  );
};
var zS = nn() ? w.useLayoutEffect : w.useEffect;
const T2 = function () {
  var e = w.useRef(null);
  function n() {
    Qi.cancel(e.current);
  }
  function t(o) {
    var a = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : 2;
    n();
    var s = Qi(function () {
      a <= 1
        ? o({
            isCanceled: function () {
              return s !== e.current;
            },
          })
        : t(o, a - 1);
    });
    e.current = s;
  }
  return (
    w.useEffect(function () {
      return function () {
        n();
      };
    }, []),
    [t, n]
  );
};
var R2 = [Bn, Do, Ho, Ap],
  F2 = [Bn, IS],
  DS = !1,
  I2 = !0;
function HS(e) {
  return e === Ho || e === Ap;
}
const N2 = function (e, n, t) {
  var o = Uu(O0),
    a = me(o, 2),
    s = a[0],
    c = a[1],
    f = T2(),
    p = me(f, 2),
    h = p[0],
    m = p[1];
  function S() {
    c(Bn, !0);
  }
  var g = n ? F2 : R2;
  return (
    zS(
      function () {
        if (s !== O0 && s !== Ap) {
          var x = g.indexOf(s),
            _ = g[x + 1],
            C = t(s);
          C === DS
            ? c(_, !0)
            : _ &&
              h(function (y) {
                function O() {
                  y.isCanceled() || c(_, !0);
                }
                C === !0 ? O() : Promise.resolve(C).then(O);
              });
        }
      },
      [e, s]
    ),
    w.useEffect(function () {
      return function () {
        m();
      };
    }, []),
    [S, s]
  );
};
function M2(e, n, t, o) {
  var a = o.motionEnter,
    s = a === void 0 ? !0 : a,
    c = o.motionAppear,
    f = c === void 0 ? !0 : c,
    p = o.motionLeave,
    h = p === void 0 ? !0 : p,
    m = o.motionDeadline,
    S = o.motionLeaveImmediately,
    g = o.onAppearPrepare,
    x = o.onEnterPrepare,
    _ = o.onLeavePrepare,
    C = o.onAppearStart,
    y = o.onEnterStart,
    O = o.onLeaveStart,
    E = o.onAppearActive,
    k = o.onEnterActive,
    P = o.onLeaveActive,
    T = o.onAppearEnd,
    N = o.onEnterEnd,
    R = o.onLeaveEnd,
    M = o.onVisibleChanged,
    I = Uu(),
    L = me(I, 2),
    V = L[0],
    ee = L[1],
    Y = E2(ii),
    J = me(Y, 2),
    le = J[0],
    B = J[1],
    D = Uu(null),
    j = me(D, 2),
    Q = j[0],
    G = j[1],
    $ = le(),
    H = w.useRef(!1),
    se = w.useRef(null);
  function X() {
    return t();
  }
  var ie = w.useRef(!1);
  function fe() {
    B(ii), G(null, !0);
  }
  var ce = $l(function (De) {
      var Ve = le();
      if (Ve !== ii) {
        var vt = X();
        if (!(De && !De.deadline && De.target !== vt)) {
          var Pt = ie.current,
            ft;
          Ve === gu && Pt
            ? (ft = T == null ? void 0 : T(vt, De))
            : Ve === yu && Pt
            ? (ft = N == null ? void 0 : N(vt, De))
            : Ve === Su && Pt && (ft = R == null ? void 0 : R(vt, De)),
            Pt && ft !== !1 && fe();
        }
      }
    }),
    Se = $2(ce),
    we = me(Se, 1),
    Re = we[0],
    Ue = function (Ve) {
      switch (Ve) {
        case gu:
          return W(W(W({}, Bn, g), Do, C), Ho, E);
        case yu:
          return W(W(W({}, Bn, x), Do, y), Ho, k);
        case Su:
          return W(W(W({}, Bn, _), Do, O), Ho, P);
        default:
          return {};
      }
    },
    Ae = w.useMemo(
      function () {
        return Ue($);
      },
      [$]
    ),
    Ge = N2($, !e, function (De) {
      if (De === Bn) {
        var Ve = Ae[Bn];
        return Ve ? Ve(X()) : DS;
      }
      if (We in Ae) {
        var vt;
        G(
          ((vt = Ae[We]) === null || vt === void 0
            ? void 0
            : vt.call(Ae, X(), null)) || null
        );
      }
      return (
        We === Ho &&
          $ !== ii &&
          (Re(X()),
          m > 0 &&
            (clearTimeout(se.current),
            (se.current = setTimeout(function () {
              ce({ deadline: !0 });
            }, m)))),
        We === IS && fe(),
        I2
      );
    }),
    et = me(Ge, 2),
    Le = et[0],
    We = et[1],
    Gt = HS(We);
  ie.current = Gt;
  var Kt = w.useRef(null);
  zS(
    function () {
      if (!(H.current && Kt.current === n)) {
        ee(n);
        var De = H.current;
        H.current = !0;
        var Ve;
        !De && n && f && (Ve = gu),
          De && n && s && (Ve = yu),
          ((De && !n && h) || (!De && S && !n && h)) && (Ve = Su);
        var vt = Ue(Ve);
        Ve && (e || vt[Bn]) ? (B(Ve), Le()) : B(ii), (Kt.current = n);
      }
    },
    [n]
  ),
    w.useEffect(
      function () {
        (($ === gu && !f) || ($ === yu && !s) || ($ === Su && !h)) && B(ii);
      },
      [f, s, h]
    ),
    w.useEffect(function () {
      return function () {
        (H.current = !1), clearTimeout(se.current);
      };
    }, []);
  var It = w.useRef(!1);
  w.useEffect(
    function () {
      V && (It.current = !0),
        V !== void 0 &&
          $ === ii &&
          ((It.current || V) && (M == null || M(V)), (It.current = !0));
    },
    [V, $]
  );
  var bt = Q;
  return (
    Ae[Bn] && We === Do && (bt = Z({ transition: "none" }, bt)),
    [$, We, bt, V ?? n]
  );
}
function A2(e) {
  var n = e;
  xe(e) === "object" && (n = e.transitionSupport);
  function t(a, s) {
    return !!(a.motionName && n && s !== !1);
  }
  var o = w.forwardRef(function (a, s) {
    var c = a.visible,
      f = c === void 0 ? !0 : c,
      p = a.removeOnLeave,
      h = p === void 0 ? !0 : p,
      m = a.forceRender,
      S = a.children,
      g = a.motionName,
      x = a.leavedClassName,
      _ = a.eventProps,
      C = w.useContext(FS),
      y = C.motion,
      O = t(a, y),
      E = w.useRef(),
      k = w.useRef();
    function P() {
      try {
        return E.current instanceof HTMLElement ? E.current : ux(k.current);
      } catch {
        return null;
      }
    }
    var T = M2(O, f, P, a),
      N = me(T, 4),
      R = N[0],
      M = N[1],
      I = N[2],
      L = N[3],
      V = w.useRef(L);
    L && (V.current = !0);
    var ee = w.useCallback(
        function (j) {
          (E.current = j), D1(s, j);
        },
        [s]
      ),
      Y,
      J = Z(Z({}, _), {}, { visible: f });
    if (!S) Y = null;
    else if (R === ii)
      L
        ? (Y = S(Z({}, J), ee))
        : !h && V.current && x
        ? (Y = S(Z(Z({}, J), {}, { className: x }), ee))
        : m || (!h && !x)
        ? (Y = S(Z(Z({}, J), {}, { style: { display: "none" } }), ee))
        : (Y = null);
    else {
      var le;
      M === Bn
        ? (le = "prepare")
        : HS(M)
        ? (le = "active")
        : M === Do && (le = "start");
      var B = T0(g, "".concat(R, "-").concat(le));
      Y = S(
        Z(
          Z({}, J),
          {},
          {
            className: be(
              T0(g, R),
              W(W({}, B, B && le), g, typeof g == "string")
            ),
            style: I,
          }
        ),
        ee
      );
    }
    if (w.isValidElement(Y) && bp(Y)) {
      var D = B1(Y);
      D || (Y = w.cloneElement(Y, { ref: ee }));
    }
    return w.createElement(x2, { ref: k }, Y);
  });
  return (o.displayName = "CSSMotion"), o;
}
const Wl = A2(LS);
var Dh = "add",
  Hh = "keep",
  Bh = "remove",
  Fd = "removed";
function j2(e) {
  var n;
  return (
    e && xe(e) === "object" && "key" in e ? (n = e) : (n = { key: e }),
    Z(Z({}, n), {}, { key: String(n.key) })
  );
}
function Vh() {
  var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [];
  return e.map(j2);
}
function L2() {
  var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [],
    n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : [],
    t = [],
    o = 0,
    a = n.length,
    s = Vh(e),
    c = Vh(n);
  s.forEach(function (h) {
    for (var m = !1, S = o; S < a; S += 1) {
      var g = c[S];
      if (g.key === h.key) {
        o < S &&
          ((t = t.concat(
            c.slice(o, S).map(function (x) {
              return Z(Z({}, x), {}, { status: Dh });
            })
          )),
          (o = S)),
          t.push(Z(Z({}, g), {}, { status: Hh })),
          (o += 1),
          (m = !0);
        break;
      }
    }
    m || t.push(Z(Z({}, h), {}, { status: Bh }));
  }),
    o < a &&
      (t = t.concat(
        c.slice(o).map(function (h) {
          return Z(Z({}, h), {}, { status: Dh });
        })
      ));
  var f = {};
  t.forEach(function (h) {
    var m = h.key;
    f[m] = (f[m] || 0) + 1;
  });
  var p = Object.keys(f).filter(function (h) {
    return f[h] > 1;
  });
  return (
    p.forEach(function (h) {
      (t = t.filter(function (m) {
        var S = m.key,
          g = m.status;
        return S !== h || g !== Bh;
      })),
        t.forEach(function (m) {
          m.key === h && (m.status = Hh);
        });
    }),
    t
  );
}
var z2 = ["component", "children", "onVisibleChanged", "onAllRemoved"],
  D2 = ["status"],
  H2 = [
    "eventProps",
    "visible",
    "children",
    "motionName",
    "motionAppear",
    "motionEnter",
    "motionLeave",
    "motionLeaveImmediately",
    "motionDeadline",
    "removeOnLeave",
    "leavedClassName",
    "onAppearPrepare",
    "onAppearStart",
    "onAppearActive",
    "onAppearEnd",
    "onEnterStart",
    "onEnterActive",
    "onEnterEnd",
    "onLeaveStart",
    "onLeaveActive",
    "onLeaveEnd",
  ];
function B2(e) {
  var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : Wl,
    t = (function (o) {
      eo(s, o);
      var a = to(s);
      function s() {
        var c;
        Rt(this, s);
        for (var f = arguments.length, p = new Array(f), h = 0; h < f; h++)
          p[h] = arguments[h];
        return (
          (c = a.call.apply(a, [this].concat(p))),
          W(Pe(c), "state", { keyEntities: [] }),
          W(Pe(c), "removeKey", function (m) {
            c.setState(
              function (S) {
                var g = S.keyEntities.map(function (x) {
                  return x.key !== m ? x : Z(Z({}, x), {}, { status: Fd });
                });
                return { keyEntities: g };
              },
              function () {
                var S = c.state.keyEntities,
                  g = S.filter(function (x) {
                    var _ = x.status;
                    return _ !== Fd;
                  }).length;
                g === 0 && c.props.onAllRemoved && c.props.onAllRemoved();
              }
            );
          }),
          c
        );
      }
      return (
        Ft(
          s,
          [
            {
              key: "render",
              value: function () {
                var f = this,
                  p = this.state.keyEntities,
                  h = this.props,
                  m = h.component,
                  S = h.children,
                  g = h.onVisibleChanged;
                h.onAllRemoved;
                var x = kn(h, z2),
                  _ = m || w.Fragment,
                  C = {};
                return (
                  H2.forEach(function (y) {
                    (C[y] = x[y]), delete x[y];
                  }),
                  delete x.keys,
                  w.createElement(
                    _,
                    x,
                    p.map(function (y, O) {
                      var E = y.status,
                        k = kn(y, D2),
                        P = E === Dh || E === Hh;
                      return w.createElement(
                        n,
                        Ze({}, C, {
                          key: k.key,
                          visible: P,
                          eventProps: k,
                          onVisibleChanged: function (N) {
                            g == null || g(N, { key: k.key }),
                              N || f.removeKey(k.key);
                          },
                        }),
                        function (T, N) {
                          return S(Z(Z({}, T), {}, { index: O }), N);
                        }
                      );
                    })
                  )
                );
              },
            },
          ],
          [
            {
              key: "getDerivedStateFromProps",
              value: function (f, p) {
                var h = f.keys,
                  m = p.keyEntities,
                  S = Vh(h),
                  g = L2(m, S);
                return {
                  keyEntities: g.filter(function (x) {
                    var _ = m.find(function (C) {
                      var y = C.key;
                      return x.key === y;
                    });
                    return !(_ && _.status === Fd && x.status === Bh);
                  }),
                };
              },
            },
          ]
        ),
        s
      );
    })(w.Component);
  return W(t, "defaultProps", { component: "div" }), t;
}
const V2 = B2(LS);
function U2(e) {
  const { children: n } = e,
    [, t] = Fr(),
    { motion: o } = t,
    a = w.useRef(!1);
  return (
    (a.current = a.current || o === !1),
    a.current ? w.createElement(_2, { motion: o }, n) : n
  );
}
const W2 = () => null;
var q2 = function (e, n) {
  var t = {};
  for (var o in e)
    Object.prototype.hasOwnProperty.call(e, o) &&
      n.indexOf(o) < 0 &&
      (t[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var a = 0, o = Object.getOwnPropertySymbols(e); a < o.length; a++)
      n.indexOf(o[a]) < 0 &&
        Object.prototype.propertyIsEnumerable.call(e, o[a]) &&
        (t[o[a]] = e[o[a]]);
  return t;
};
const G2 = [
  "getTargetContainer",
  "getPopupContainer",
  "renderEmpty",
  "input",
  "pagination",
  "form",
  "select",
  "button",
];
let Wu, BS, VS, US;
function Au() {
  return Wu || Bu;
}
function K2() {
  return BS || sc;
}
function Q2(e) {
  return Object.keys(e).some((n) => n.endsWith("Color"));
}
const Z2 = (e) => {
    const { prefixCls: n, iconPrefixCls: t, theme: o, holderRender: a } = e;
    n !== void 0 && (Wu = n),
      t !== void 0 && (BS = t),
      "holderRender" in e && (US = a),
      o && (Q2(o) ? GE(Au(), o) : (VS = o));
  },
  WS = () => ({
    getPrefixCls: (e, n) => n || (e ? `${Au()}-${e}` : Au()),
    getIconPrefixCls: K2,
    getRootPrefixCls: () => Wu || Au(),
    getTheme: () => VS,
    holderRender: US,
  }),
  X2 = (e) => {
    const {
        children: n,
        csp: t,
        autoInsertSpaceInButton: o,
        alert: a,
        anchor: s,
        form: c,
        locale: f,
        componentSize: p,
        direction: h,
        space: m,
        splitter: S,
        virtual: g,
        dropdownMatchSelectWidth: x,
        popupMatchSelectWidth: _,
        popupOverflow: C,
        legacyLocale: y,
        parentContext: O,
        iconPrefixCls: E,
        theme: k,
        componentDisabled: P,
        segmented: T,
        statistic: N,
        spin: R,
        calendar: M,
        carousel: I,
        cascader: L,
        collapse: V,
        typography: ee,
        checkbox: Y,
        descriptions: J,
        divider: le,
        drawer: B,
        skeleton: D,
        steps: j,
        image: Q,
        layout: G,
        list: $,
        mentions: H,
        modal: se,
        progress: X,
        result: ie,
        slider: fe,
        breadcrumb: ce,
        menu: Se,
        pagination: we,
        input: Re,
        textArea: Ue,
        empty: Ae,
        badge: Ge,
        radio: et,
        rate: Le,
        switch: We,
        transfer: Gt,
        avatar: Kt,
        message: It,
        tag: bt,
        table: De,
        card: Ve,
        tabs: vt,
        timeline: Pt,
        timePicker: ft,
        upload: Nr,
        notification: hr,
        tree: pr,
        colorPicker: Si,
        datePicker: Gn,
        rangePicker: Kn,
        flex: io,
        wave: wi,
        dropdown: Mr,
        warning: dt,
        tour: Dt,
        tooltip: mr,
        popover: va,
        popconfirm: ga,
        floatButtonGroup: ya,
        variant: Ar,
        inputNumber: jr,
        treeSelect: rs,
      } = e,
      Sa = w.useCallback(
        (Xe, lt) => {
          const { prefixCls: mn } = e;
          if (lt) return lt;
          const vn = mn || O.getPrefixCls("");
          return Xe ? `${vn}-${Xe}` : vn;
        },
        [O.getPrefixCls, e.prefixCls]
      ),
      bi = E || O.iconPrefixCls || sc,
      Ci = t || O.csp;
    g2(bi, Ci);
    const oo = b2(k, O.theme, { prefixCls: Sa("") }),
      _i = {
        csp: Ci,
        autoInsertSpaceInButton: o,
        alert: a,
        anchor: s,
        locale: f || y,
        direction: h,
        space: m,
        splitter: S,
        virtual: g,
        popupMatchSelectWidth: _ ?? x,
        popupOverflow: C,
        getPrefixCls: Sa,
        iconPrefixCls: bi,
        theme: oo,
        segmented: T,
        statistic: N,
        spin: R,
        calendar: M,
        carousel: I,
        cascader: L,
        collapse: V,
        typography: ee,
        checkbox: Y,
        descriptions: J,
        divider: le,
        drawer: B,
        skeleton: D,
        steps: j,
        image: Q,
        input: Re,
        textArea: Ue,
        layout: G,
        list: $,
        mentions: H,
        modal: se,
        progress: X,
        result: ie,
        slider: fe,
        breadcrumb: ce,
        menu: Se,
        pagination: we,
        empty: Ae,
        badge: Ge,
        radio: et,
        rate: Le,
        switch: We,
        transfer: Gt,
        avatar: Kt,
        message: It,
        tag: bt,
        table: De,
        card: Ve,
        tabs: vt,
        timeline: Pt,
        timePicker: ft,
        upload: Nr,
        notification: hr,
        tree: pr,
        colorPicker: Si,
        datePicker: Gn,
        rangePicker: Kn,
        flex: io,
        wave: wi,
        dropdown: Mr,
        warning: dt,
        tour: Dt,
        tooltip: mr,
        popover: va,
        popconfirm: ga,
        floatButtonGroup: ya,
        variant: Ar,
        inputNumber: jr,
        treeSelect: rs,
      },
      vr = Object.assign({}, O);
    Object.keys(_i).forEach((Xe) => {
      _i[Xe] !== void 0 && (vr[Xe] = _i[Xe]);
    }),
      G2.forEach((Xe) => {
        const lt = e[Xe];
        lt && (vr[Xe] = lt);
      }),
      typeof o < "u" &&
        (vr.button = Object.assign({ autoInsertSpace: o }, vr.button));
    const pn = yp(
        () => vr,
        vr,
        (Xe, lt) => {
          const mn = Object.keys(Xe),
            vn = Object.keys(lt);
          return mn.length !== vn.length || mn.some((so) => Xe[so] !== lt[so]);
        }
      ),
      { layer: ao } = w.useContext(Ul),
      xi = w.useMemo(
        () => ({ prefixCls: bi, csp: Ci, layer: ao ? "antd" : void 0 }),
        [bi, Ci, ao]
      );
    let gt = w.createElement(
      w.Fragment,
      null,
      w.createElement(W2, { dropdownMatchSelectWidth: x }),
      n
    );
    const Lr = w.useMemo(() => {
      var Xe, lt, mn, vn;
      return zo(
        ((Xe = Zi.Form) === null || Xe === void 0
          ? void 0
          : Xe.defaultValidateMessages) || {},
        ((mn =
          (lt = pn.locale) === null || lt === void 0 ? void 0 : lt.Form) ===
          null || mn === void 0
          ? void 0
          : mn.defaultValidateMessages) || {},
        ((vn = pn.form) === null || vn === void 0
          ? void 0
          : vn.validateMessages) || {},
        (c == null ? void 0 : c.validateMessages) || {}
      );
    }, [pn, c == null ? void 0 : c.validateMessages]);
    Object.keys(Lr).length > 0 &&
      (gt = w.createElement(_E.Provider, { value: Lr }, gt)),
      f && (gt = w.createElement($E, { locale: f, _ANT_MARK__: kE }, gt)),
      (gt = w.createElement(Tp.Provider, { value: xi }, gt)),
      p && (gt = w.createElement(KE, { size: p }, gt)),
      (gt = w.createElement(U2, null, gt));
    const lo = w.useMemo(() => {
      const Xe = oo || {},
        { algorithm: lt, token: mn, components: vn, cssVar: so } = Xe,
        gr = q2(Xe, ["algorithm", "token", "components", "cssVar"]),
        wa = lt && (!Array.isArray(lt) || lt.length > 0) ? bh(lt) : SS,
        uo = {};
      Object.entries(vn || {}).forEach((os) => {
        let [as, ls] = os;
        const gn = Object.assign({}, ls);
        "algorithm" in gn &&
          (gn.algorithm === !0
            ? (gn.theme = wa)
            : (Array.isArray(gn.algorithm) ||
                typeof gn.algorithm == "function") &&
              (gn.theme = bh(gn.algorithm)),
          delete gn.algorithm),
          (uo[as] = gn);
      });
      const is = Object.assign(Object.assign({}, Pl), mn);
      return Object.assign(Object.assign({}, gr), {
        theme: wa,
        token: is,
        components: uo,
        override: Object.assign({ override: is }, uo),
        cssVar: so,
      });
    }, [oo]);
    return (
      k && (gt = w.createElement(wS.Provider, { value: lo }, gt)),
      pn.warning &&
        (gt = w.createElement(CE.Provider, { value: pn.warning }, gt)),
      P !== void 0 && (gt = w.createElement(CS, { disabled: P }, gt)),
      w.createElement(at.Provider, { value: pn }, gt)
    );
  },
  dr = (e) => {
    const n = w.useContext(at),
      t = w.useContext(Rp);
    return w.createElement(
      X2,
      Object.assign({ parentContext: n, legacyLocale: t }, e)
    );
  };
dr.ConfigContext = at;
dr.SizeContext = ia;
dr.config = Z2;
dr.useConfig = QE;
Object.defineProperty(dr, "SizeContext", { get: () => ia });
var Y2 = {
  icon: {
    tag: "svg",
    attrs: { viewBox: "64 64 896 896", focusable: "false" },
    children: [
      {
        tag: "path",
        attrs: {
          d: "M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm193.5 301.7l-210.6 292a31.8 31.8 0 01-51.7 0L318.5 484.9c-3.8-5.3 0-12.7 6.5-12.7h46.9c10.2 0 19.9 4.9 25.9 13.3l71.2 98.8 157.2-218c6-8.3 15.6-13.3 25.9-13.3H699c6.5 0 10.3 7.4 6.5 12.7z",
        },
      },
    ],
  },
  name: "check-circle",
  theme: "filled",
};
function qS(e) {
  var n;
  return e == null || (n = e.getRootNode) === null || n === void 0
    ? void 0
    : n.call(e);
}
function J2(e) {
  return qS(e) instanceof ShadowRoot;
}
function eO(e) {
  return J2(e) ? qS(e) : null;
}
function tO(e) {
  return e.replace(/-(.)/g, function (n, t) {
    return t.toUpperCase();
  });
}
function nO(e, n) {
  hn(e, "[@ant-design/icons] ".concat(n));
}
function R0(e) {
  return (
    xe(e) === "object" &&
    typeof e.name == "string" &&
    typeof e.theme == "string" &&
    (xe(e.icon) === "object" || typeof e.icon == "function")
  );
}
function F0() {
  var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {};
  return Object.keys(e).reduce(function (n, t) {
    var o = e[t];
    switch (t) {
      case "class":
        (n.className = o), delete n.class;
        break;
      default:
        delete n[t], (n[tO(t)] = o);
    }
    return n;
  }, {});
}
function Uh(e, n, t) {
  return t
    ? ne.createElement(
        e.tag,
        Z(Z({ key: n }, F0(e.attrs)), t),
        (e.children || []).map(function (o, a) {
          return Uh(o, "".concat(n, "-").concat(e.tag, "-").concat(a));
        })
      )
    : ne.createElement(
        e.tag,
        Z({ key: n }, F0(e.attrs)),
        (e.children || []).map(function (o, a) {
          return Uh(o, "".concat(n, "-").concat(e.tag, "-").concat(a));
        })
      );
}
function GS(e) {
  return kl(e)[0];
}
function KS(e) {
  return e ? (Array.isArray(e) ? e : [e]) : [];
}
var rO = `
.anticon {
  display: inline-flex;
  align-items: center;
  color: inherit;
  font-style: normal;
  line-height: 0;
  text-align: center;
  text-transform: none;
  vertical-align: -0.125em;
  text-rendering: optimizeLegibility;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
}

.anticon > * {
  line-height: 1;
}

.anticon svg {
  display: inline-block;
}

.anticon::before {
  display: none;
}

.anticon .anticon-icon {
  display: block;
}

.anticon[tabindex] {
  cursor: pointer;
}

.anticon-spin::before,
.anticon-spin {
  display: inline-block;
  -webkit-animation: loadingCircle 1s infinite linear;
  animation: loadingCircle 1s infinite linear;
}

@-webkit-keyframes loadingCircle {
  100% {
    -webkit-transform: rotate(360deg);
    transform: rotate(360deg);
  }
}

@keyframes loadingCircle {
  100% {
    -webkit-transform: rotate(360deg);
    transform: rotate(360deg);
  }
}
`,
  iO = function (n) {
    var t = w.useContext(Tp),
      o = t.csp,
      a = t.prefixCls,
      s = t.layer,
      c = rO;
    a && (c = c.replace(/anticon/g, a)),
      s &&
        (c = "@layer "
          .concat(
            s,
            ` {
`
          )
          .concat(
            c,
            `
}`
          )),
      w.useEffect(function () {
        var f = n.current,
          p = eO(f);
        Rr(c, "@ant-design-icons", { prepend: !s, csp: o, attachTo: p });
      }, []);
  },
  oO = [
    "icon",
    "className",
    "onClick",
    "style",
    "primaryColor",
    "secondaryColor",
  ],
  gl = { primaryColor: "#333", secondaryColor: "#E6E6E6", calculated: !1 };
function aO(e) {
  var n = e.primaryColor,
    t = e.secondaryColor;
  (gl.primaryColor = n),
    (gl.secondaryColor = t || GS(n)),
    (gl.calculated = !!t);
}
function lO() {
  return Z({}, gl);
}
var ca = function (n) {
  var t = n.icon,
    o = n.className,
    a = n.onClick,
    s = n.style,
    c = n.primaryColor,
    f = n.secondaryColor,
    p = kn(n, oO),
    h = w.useRef(),
    m = gl;
  if (
    (c && (m = { primaryColor: c, secondaryColor: f || GS(c) }),
    iO(h),
    nO(R0(t), "icon should be icon definiton, but got ".concat(t)),
    !R0(t))
  )
    return null;
  var S = t;
  return (
    S &&
      typeof S.icon == "function" &&
      (S = Z(Z({}, S), {}, { icon: S.icon(m.primaryColor, m.secondaryColor) })),
    Uh(
      S.icon,
      "svg-".concat(S.name),
      Z(
        Z(
          {
            className: o,
            onClick: a,
            style: s,
            "data-icon": S.name,
            width: "1em",
            height: "1em",
            fill: "currentColor",
            "aria-hidden": "true",
          },
          p
        ),
        {},
        { ref: h }
      )
    )
  );
};
ca.displayName = "IconReact";
ca.getTwoToneColors = lO;
ca.setTwoToneColors = aO;
function QS(e) {
  var n = KS(e),
    t = me(n, 2),
    o = t[0],
    a = t[1];
  return ca.setTwoToneColors({ primaryColor: o, secondaryColor: a });
}
function sO() {
  var e = ca.getTwoToneColors();
  return e.calculated ? [e.primaryColor, e.secondaryColor] : e.primaryColor;
}
var uO = [
  "className",
  "icon",
  "spin",
  "rotate",
  "tabIndex",
  "onClick",
  "twoToneColor",
];
QS(Hu.primary);
var Ir = w.forwardRef(function (e, n) {
  var t = e.className,
    o = e.icon,
    a = e.spin,
    s = e.rotate,
    c = e.tabIndex,
    f = e.onClick,
    p = e.twoToneColor,
    h = kn(e, uO),
    m = w.useContext(Tp),
    S = m.prefixCls,
    g = S === void 0 ? "anticon" : S,
    x = m.rootClassName,
    _ = be(
      x,
      g,
      W(
        W({}, "".concat(g, "-").concat(o.name), !!o.name),
        "".concat(g, "-spin"),
        !!a || o.name === "loading"
      ),
      t
    ),
    C = c;
  C === void 0 && f && (C = -1);
  var y = s
      ? {
          msTransform: "rotate(".concat(s, "deg)"),
          transform: "rotate(".concat(s, "deg)"),
        }
      : void 0,
    O = KS(p),
    E = me(O, 2),
    k = E[0],
    P = E[1];
  return w.createElement(
    "span",
    Ze({ role: "img", "aria-label": o.name }, h, {
      ref: n,
      tabIndex: C,
      onClick: f,
      className: _,
    }),
    w.createElement(ca, {
      icon: o,
      primaryColor: k,
      secondaryColor: P,
      style: y,
    })
  );
});
Ir.displayName = "AntdIcon";
Ir.getTwoToneColor = sO;
Ir.setTwoToneColor = QS;
var cO = function (n, t) {
    return w.createElement(Ir, Ze({}, n, { ref: t, icon: Y2 }));
  },
  ZS = w.forwardRef(cO),
  fO = {
    icon: {
      tag: "svg",
      attrs: {
        "fill-rule": "evenodd",
        viewBox: "64 64 896 896",
        focusable: "false",
      },
      children: [
        {
          tag: "path",
          attrs: {
            d: "M512 64c247.4 0 448 200.6 448 448S759.4 960 512 960 64 759.4 64 512 264.6 64 512 64zm127.98 274.82h-.04l-.08.06L512 466.75 384.14 338.88c-.04-.05-.06-.06-.08-.06a.12.12 0 00-.07 0c-.03 0-.05.01-.09.05l-45.02 45.02a.2.2 0 00-.05.09.12.12 0 000 .07v.02a.27.27 0 00.06.06L466.75 512 338.88 639.86c-.05.04-.06.06-.06.08a.12.12 0 000 .07c0 .03.01.05.05.09l45.02 45.02a.2.2 0 00.09.05.12.12 0 00.07 0c.02 0 .04-.01.08-.05L512 557.25l127.86 127.87c.04.04.06.05.08.05a.12.12 0 00.07 0c.03 0 .05-.01.09-.05l45.02-45.02a.2.2 0 00.05-.09.12.12 0 000-.07v-.02a.27.27 0 00-.05-.06L557.25 512l127.87-127.86c.04-.04.05-.06.05-.08a.12.12 0 000-.07c0-.03-.01-.05-.05-.09l-45.02-45.02a.2.2 0 00-.09-.05.12.12 0 00-.07 0z",
          },
        },
      ],
    },
    name: "close-circle",
    theme: "filled",
  },
  dO = function (n, t) {
    return w.createElement(Ir, Ze({}, n, { ref: t, icon: fO }));
  },
  XS = w.forwardRef(dO),
  hO = {
    icon: {
      tag: "svg",
      attrs: {
        "fill-rule": "evenodd",
        viewBox: "64 64 896 896",
        focusable: "false",
      },
      children: [
        {
          tag: "path",
          attrs: {
            d: "M799.86 166.31c.02 0 .04.02.08.06l57.69 57.7c.04.03.05.05.06.08a.12.12 0 010 .06c0 .03-.02.05-.06.09L569.93 512l287.7 287.7c.04.04.05.06.06.09a.12.12 0 010 .07c0 .02-.02.04-.06.08l-57.7 57.69c-.03.04-.05.05-.07.06a.12.12 0 01-.07 0c-.03 0-.05-.02-.09-.06L512 569.93l-287.7 287.7c-.04.04-.06.05-.09.06a.12.12 0 01-.07 0c-.02 0-.04-.02-.08-.06l-57.69-57.7c-.04-.03-.05-.05-.06-.07a.12.12 0 010-.07c0-.03.02-.05.06-.09L454.07 512l-287.7-287.7c-.04-.04-.05-.06-.06-.09a.12.12 0 010-.07c0-.02.02-.04.06-.08l57.7-57.69c.03-.04.05-.05.07-.06a.12.12 0 01.07 0c.03 0 .05.02.09.06L512 454.07l287.7-287.7c.04-.04.06-.05.09-.06a.12.12 0 01.07 0z",
          },
        },
      ],
    },
    name: "close",
    theme: "outlined",
  },
  pO = function (n, t) {
    return w.createElement(Ir, Ze({}, n, { ref: t, icon: hO }));
  },
  uc = w.forwardRef(pO),
  mO = {
    icon: {
      tag: "svg",
      attrs: { viewBox: "64 64 896 896", focusable: "false" },
      children: [
        {
          tag: "path",
          attrs: {
            d: "M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm-32 232c0-4.4 3.6-8 8-8h48c4.4 0 8 3.6 8 8v272c0 4.4-3.6 8-8 8h-48c-4.4 0-8-3.6-8-8V296zm32 440a48.01 48.01 0 010-96 48.01 48.01 0 010 96z",
          },
        },
      ],
    },
    name: "exclamation-circle",
    theme: "filled",
  },
  vO = function (n, t) {
    return w.createElement(Ir, Ze({}, n, { ref: t, icon: mO }));
  },
  YS = w.forwardRef(vO),
  gO = {
    icon: {
      tag: "svg",
      attrs: { viewBox: "64 64 896 896", focusable: "false" },
      children: [
        {
          tag: "path",
          attrs: {
            d: "M512 64C264.6 64 64 264.6 64 512s200.6 448 448 448 448-200.6 448-448S759.4 64 512 64zm32 664c0 4.4-3.6 8-8 8h-48c-4.4 0-8-3.6-8-8V456c0-4.4 3.6-8 8-8h48c4.4 0 8 3.6 8 8v272zm-32-344a48.01 48.01 0 010-96 48.01 48.01 0 010 96z",
          },
        },
      ],
    },
    name: "info-circle",
    theme: "filled",
  },
  yO = function (n, t) {
    return w.createElement(Ir, Ze({}, n, { ref: t, icon: gO }));
  },
  JS = w.forwardRef(yO),
  SO = `accept acceptCharset accessKey action allowFullScreen allowTransparency
    alt async autoComplete autoFocus autoPlay capture cellPadding cellSpacing challenge
    charSet checked classID className colSpan cols content contentEditable contextMenu
    controls coords crossOrigin data dateTime default defer dir disabled download draggable
    encType form formAction formEncType formMethod formNoValidate formTarget frameBorder
    headers height hidden high href hrefLang htmlFor httpEquiv icon id inputMode integrity
    is keyParams keyType kind label lang list loop low manifest marginHeight marginWidth max maxLength media
    mediaGroup method min minLength multiple muted name noValidate nonce open
    optimum pattern placeholder poster preload radioGroup readOnly rel required
    reversed role rowSpan rows sandbox scope scoped scrolling seamless selected
    shape size sizes span spellCheck src srcDoc srcLang srcSet start step style
    summary tabIndex target title type useMap value width wmode wrap`,
  wO = `onCopy onCut onPaste onCompositionEnd onCompositionStart onCompositionUpdate onKeyDown
    onKeyPress onKeyUp onFocus onBlur onChange onInput onSubmit onClick onContextMenu onDoubleClick
    onDrag onDragEnd onDragEnter onDragExit onDragLeave onDragOver onDragStart onDrop onMouseDown
    onMouseEnter onMouseLeave onMouseMove onMouseOut onMouseOver onMouseUp onSelect onTouchCancel
    onTouchEnd onTouchMove onTouchStart onScroll onWheel onAbort onCanPlay onCanPlayThrough
    onDurationChange onEmptied onEncrypted onEnded onError onLoadedData onLoadedMetadata
    onLoadStart onPause onPlay onPlaying onProgress onRateChange onSeeked onSeeking onStalled onSuspend onTimeUpdate onVolumeChange onWaiting onLoad onError`,
  bO = ""
    .concat(SO, " ")
    .concat(wO)
    .split(/[\s\n]+/),
  CO = "aria-",
  _O = "data-";
function I0(e, n) {
  return e.indexOf(n) === 0;
}
function cc(e) {
  var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1,
    t;
  n === !1
    ? (t = { aria: !0, data: !0, attr: !0 })
    : n === !0
    ? (t = { aria: !0 })
    : (t = Z({}, n));
  var o = {};
  return (
    Object.keys(e).forEach(function (a) {
      ((t.aria && (a === "role" || I0(a, CO))) ||
        (t.data && I0(a, _O)) ||
        (t.attr && bO.includes(a))) &&
        (o[a] = e[a]);
    }),
    o
  );
}
function xO(e) {
  return e && ne.isValidElement(e) && e.type === ne.Fragment;
}
const EO = (e, n, t) =>
  ne.isValidElement(e)
    ? ne.cloneElement(e, typeof t == "function" ? t(e.props || {}) : t)
    : n;
function ew(e, n) {
  return EO(e, e, n);
}
const fc = (e) => {
  const [, , , , n] = Fr();
  return n ? `${e}-css-var` : "";
};
var Wh = { TAB: 9, ENTER: 13, ESC: 27 },
  tw = w.forwardRef(function (e, n) {
    var t = e.prefixCls,
      o = e.style,
      a = e.className,
      s = e.duration,
      c = s === void 0 ? 4.5 : s,
      f = e.showProgress,
      p = e.pauseOnHover,
      h = p === void 0 ? !0 : p,
      m = e.eventKey,
      S = e.content,
      g = e.closable,
      x = e.closeIcon,
      _ = x === void 0 ? "x" : x,
      C = e.props,
      y = e.onClick,
      O = e.onNoticeClose,
      E = e.times,
      k = e.hovering,
      P = w.useState(!1),
      T = me(P, 2),
      N = T[0],
      R = T[1],
      M = w.useState(0),
      I = me(M, 2),
      L = I[0],
      V = I[1],
      ee = w.useState(0),
      Y = me(ee, 2),
      J = Y[0],
      le = Y[1],
      B = k || N,
      D = c > 0 && f,
      j = function () {
        O(m);
      },
      Q = function (ie) {
        (ie.key === "Enter" ||
          ie.code === "Enter" ||
          ie.keyCode === Wh.ENTER) &&
          j();
      };
    w.useEffect(
      function () {
        if (!B && c > 0) {
          var X = Date.now() - J,
            ie = setTimeout(function () {
              j();
            }, c * 1e3 - J);
          return function () {
            h && clearTimeout(ie), le(Date.now() - X);
          };
        }
      },
      [c, B, E]
    ),
      w.useEffect(
        function () {
          if (!B && D && (h || J === 0)) {
            var X = performance.now(),
              ie,
              fe = function ce() {
                cancelAnimationFrame(ie),
                  (ie = requestAnimationFrame(function (Se) {
                    var we = Se + J - X,
                      Re = Math.min(we / (c * 1e3), 1);
                    V(Re * 100), Re < 1 && ce();
                  }));
              };
            return (
              fe(),
              function () {
                h && cancelAnimationFrame(ie);
              }
            );
          }
        },
        [c, J, B, D, E]
      );
    var G = w.useMemo(
        function () {
          return xe(g) === "object" && g !== null
            ? g
            : g
            ? { closeIcon: _ }
            : {};
        },
        [g, _]
      ),
      $ = cc(G, !0),
      H = 100 - (!L || L < 0 ? 0 : L > 100 ? 100 : L),
      se = "".concat(t, "-notice");
    return w.createElement(
      "div",
      Ze({}, C, {
        ref: n,
        className: be(se, a, W({}, "".concat(se, "-closable"), g)),
        style: o,
        onMouseEnter: function (ie) {
          var fe;
          R(!0),
            C == null ||
              (fe = C.onMouseEnter) === null ||
              fe === void 0 ||
              fe.call(C, ie);
        },
        onMouseLeave: function (ie) {
          var fe;
          R(!1),
            C == null ||
              (fe = C.onMouseLeave) === null ||
              fe === void 0 ||
              fe.call(C, ie);
        },
        onClick: y,
      }),
      w.createElement("div", { className: "".concat(se, "-content") }, S),
      g &&
        w.createElement(
          "a",
          Ze(
            {
              tabIndex: 0,
              className: "".concat(se, "-close"),
              onKeyDown: Q,
              "aria-label": "Close",
            },
            $,
            {
              onClick: function (ie) {
                ie.preventDefault(), ie.stopPropagation(), j();
              },
            }
          ),
          G.closeIcon
        ),
      D &&
        w.createElement(
          "progress",
          { className: "".concat(se, "-progress"), max: "100", value: H },
          H + "%"
        )
    );
  }),
  nw = ne.createContext({}),
  OO = function (n) {
    var t = n.children,
      o = n.classNames;
    return ne.createElement(nw.Provider, { value: { classNames: o } }, t);
  },
  N0 = 8,
  M0 = 3,
  A0 = 16,
  PO = function (n) {
    var t = { offset: N0, threshold: M0, gap: A0 };
    if (n && xe(n) === "object") {
      var o, a, s;
      (t.offset = (o = n.offset) !== null && o !== void 0 ? o : N0),
        (t.threshold = (a = n.threshold) !== null && a !== void 0 ? a : M0),
        (t.gap = (s = n.gap) !== null && s !== void 0 ? s : A0);
    }
    return [!!n, t];
  },
  kO = ["className", "style", "classNames", "styles"],
  $O = function (n) {
    var t = n.configList,
      o = n.placement,
      a = n.prefixCls,
      s = n.className,
      c = n.style,
      f = n.motion,
      p = n.onAllNoticeRemoved,
      h = n.onNoticeClose,
      m = n.stack,
      S = w.useContext(nw),
      g = S.classNames,
      x = w.useRef({}),
      _ = w.useState(null),
      C = me(_, 2),
      y = C[0],
      O = C[1],
      E = w.useState([]),
      k = me(E, 2),
      P = k[0],
      T = k[1],
      N = t.map(function (B) {
        return { config: B, key: String(B.key) };
      }),
      R = PO(m),
      M = me(R, 2),
      I = M[0],
      L = M[1],
      V = L.offset,
      ee = L.threshold,
      Y = L.gap,
      J = I && (P.length > 0 || N.length <= ee),
      le = typeof f == "function" ? f(o) : f;
    return (
      w.useEffect(
        function () {
          I &&
            P.length > 1 &&
            T(function (B) {
              return B.filter(function (D) {
                return N.some(function (j) {
                  var Q = j.key;
                  return D === Q;
                });
              });
            });
        },
        [P, N, I]
      ),
      w.useEffect(
        function () {
          var B;
          if (
            I &&
            x.current[
              (B = N[N.length - 1]) === null || B === void 0 ? void 0 : B.key
            ]
          ) {
            var D;
            O(
              x.current[
                (D = N[N.length - 1]) === null || D === void 0 ? void 0 : D.key
              ]
            );
          }
        },
        [N, I]
      ),
      ne.createElement(
        V2,
        Ze(
          {
            key: o,
            className: be(
              a,
              "".concat(a, "-").concat(o),
              g == null ? void 0 : g.list,
              s,
              W(
                W({}, "".concat(a, "-stack"), !!I),
                "".concat(a, "-stack-expanded"),
                J
              )
            ),
            style: c,
            keys: N,
            motionAppear: !0,
          },
          le,
          {
            onAllRemoved: function () {
              p(o);
            },
          }
        ),
        function (B, D) {
          var j = B.config,
            Q = B.className,
            G = B.style,
            $ = B.index,
            H = j,
            se = H.key,
            X = H.times,
            ie = String(se),
            fe = j,
            ce = fe.className,
            Se = fe.style,
            we = fe.classNames,
            Re = fe.styles,
            Ue = kn(fe, kO),
            Ae = N.findIndex(function (Pt) {
              return Pt.key === ie;
            }),
            Ge = {};
          if (I) {
            var et = N.length - 1 - (Ae > -1 ? Ae : $ - 1),
              Le = o === "top" || o === "bottom" ? "-50%" : "0";
            if (et > 0) {
              var We, Gt, Kt;
              Ge.height = J
                ? (We = x.current[ie]) === null || We === void 0
                  ? void 0
                  : We.offsetHeight
                : y == null
                ? void 0
                : y.offsetHeight;
              for (var It = 0, bt = 0; bt < et; bt++) {
                var De;
                It +=
                  ((De = x.current[N[N.length - 1 - bt].key]) === null ||
                  De === void 0
                    ? void 0
                    : De.offsetHeight) + Y;
              }
              var Ve = (J ? It : et * V) * (o.startsWith("top") ? 1 : -1),
                vt =
                  !J &&
                  y !== null &&
                  y !== void 0 &&
                  y.offsetWidth &&
                  (Gt = x.current[ie]) !== null &&
                  Gt !== void 0 &&
                  Gt.offsetWidth
                    ? ((y == null ? void 0 : y.offsetWidth) -
                        V * 2 * (et < 3 ? et : 3)) /
                      ((Kt = x.current[ie]) === null || Kt === void 0
                        ? void 0
                        : Kt.offsetWidth)
                    : 1;
              Ge.transform = "translate3d("
                .concat(Le, ", ")
                .concat(Ve, "px, 0) scaleX(")
                .concat(vt, ")");
            } else Ge.transform = "translate3d(".concat(Le, ", 0, 0)");
          }
          return ne.createElement(
            "div",
            {
              ref: D,
              className: be(
                "".concat(a, "-notice-wrapper"),
                Q,
                we == null ? void 0 : we.wrapper
              ),
              style: Z(Z(Z({}, G), Ge), Re == null ? void 0 : Re.wrapper),
              onMouseEnter: function () {
                return T(function (ft) {
                  return ft.includes(ie) ? ft : [].concat(ge(ft), [ie]);
                });
              },
              onMouseLeave: function () {
                return T(function (ft) {
                  return ft.filter(function (Nr) {
                    return Nr !== ie;
                  });
                });
              },
            },
            ne.createElement(
              tw,
              Ze({}, Ue, {
                ref: function (ft) {
                  Ae > -1 ? (x.current[ie] = ft) : delete x.current[ie];
                },
                prefixCls: a,
                classNames: we,
                styles: Re,
                className: be(ce, g == null ? void 0 : g.notice),
                style: Se,
                times: X,
                key: se,
                eventKey: se,
                onNoticeClose: h,
                hovering: I && P.length > 0,
              })
            )
          );
        }
      )
    );
  },
  TO = w.forwardRef(function (e, n) {
    var t = e.prefixCls,
      o = t === void 0 ? "rc-notification" : t,
      a = e.container,
      s = e.motion,
      c = e.maxCount,
      f = e.className,
      p = e.style,
      h = e.onAllRemoved,
      m = e.stack,
      S = e.renderNotifications,
      g = w.useState([]),
      x = me(g, 2),
      _ = x[0],
      C = x[1],
      y = function (I) {
        var L,
          V = _.find(function (ee) {
            return ee.key === I;
          });
        V == null || (L = V.onClose) === null || L === void 0 || L.call(V),
          C(function (ee) {
            return ee.filter(function (Y) {
              return Y.key !== I;
            });
          });
      };
    w.useImperativeHandle(n, function () {
      return {
        open: function (I) {
          C(function (L) {
            var V = ge(L),
              ee = V.findIndex(function (le) {
                return le.key === I.key;
              }),
              Y = Z({}, I);
            if (ee >= 0) {
              var J;
              (Y.times =
                (((J = L[ee]) === null || J === void 0 ? void 0 : J.times) ||
                  0) + 1),
                (V[ee] = Y);
            } else (Y.times = 0), V.push(Y);
            return c > 0 && V.length > c && (V = V.slice(-c)), V;
          });
        },
        close: function (I) {
          y(I);
        },
        destroy: function () {
          C([]);
        },
      };
    });
    var O = w.useState({}),
      E = me(O, 2),
      k = E[0],
      P = E[1];
    w.useEffect(
      function () {
        var M = {};
        _.forEach(function (I) {
          var L = I.placement,
            V = L === void 0 ? "topRight" : L;
          V && ((M[V] = M[V] || []), M[V].push(I));
        }),
          Object.keys(k).forEach(function (I) {
            M[I] = M[I] || [];
          }),
          P(M);
      },
      [_]
    );
    var T = function (I) {
        P(function (L) {
          var V = Z({}, L),
            ee = V[I] || [];
          return ee.length || delete V[I], V;
        });
      },
      N = w.useRef(!1);
    if (
      (w.useEffect(
        function () {
          Object.keys(k).length > 0
            ? (N.current = !0)
            : N.current && (h == null || h(), (N.current = !1));
        },
        [k]
      ),
      !a)
    )
      return null;
    var R = Object.keys(k);
    return ic.createPortal(
      w.createElement(
        w.Fragment,
        null,
        R.map(function (M) {
          var I = k[M],
            L = w.createElement($O, {
              key: M,
              configList: I,
              placement: M,
              prefixCls: o,
              className: f == null ? void 0 : f(M),
              style: p == null ? void 0 : p(M),
              motion: s,
              onNoticeClose: y,
              onAllNoticeRemoved: T,
              stack: m,
            });
          return S ? S(L, { prefixCls: o, key: M }) : L;
        })
      ),
      a
    );
  }),
  RO = [
    "getContainer",
    "motion",
    "prefixCls",
    "maxCount",
    "className",
    "style",
    "onAllRemoved",
    "stack",
    "renderNotifications",
  ],
  FO = function () {
    return document.body;
  },
  j0 = 0;
function IO() {
  for (var e = {}, n = arguments.length, t = new Array(n), o = 0; o < n; o++)
    t[o] = arguments[o];
  return (
    t.forEach(function (a) {
      a &&
        Object.keys(a).forEach(function (s) {
          var c = a[s];
          c !== void 0 && (e[s] = c);
        });
    }),
    e
  );
}
function NO() {
  var e = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {},
    n = e.getContainer,
    t = n === void 0 ? FO : n,
    o = e.motion,
    a = e.prefixCls,
    s = e.maxCount,
    c = e.className,
    f = e.style,
    p = e.onAllRemoved,
    h = e.stack,
    m = e.renderNotifications,
    S = kn(e, RO),
    g = w.useState(),
    x = me(g, 2),
    _ = x[0],
    C = x[1],
    y = w.useRef(),
    O = w.createElement(TO, {
      container: _,
      ref: y,
      prefixCls: a,
      motion: o,
      maxCount: s,
      className: c,
      style: f,
      onAllRemoved: p,
      stack: h,
      renderNotifications: m,
    }),
    E = w.useState([]),
    k = me(E, 2),
    P = k[0],
    T = k[1],
    N = w.useMemo(function () {
      return {
        open: function (M) {
          var I = IO(S, M);
          (I.key === null || I.key === void 0) &&
            ((I.key = "rc-notification-".concat(j0)), (j0 += 1)),
            T(function (L) {
              return [].concat(ge(L), [{ type: "open", config: I }]);
            });
        },
        close: function (M) {
          T(function (I) {
            return [].concat(ge(I), [{ type: "close", key: M }]);
          });
        },
        destroy: function () {
          T(function (M) {
            return [].concat(ge(M), [{ type: "destroy" }]);
          });
        },
      };
    }, []);
  return (
    w.useEffect(function () {
      C(t());
    }),
    w.useEffect(
      function () {
        if (y.current && P.length) {
          P.forEach(function (I) {
            switch (I.type) {
              case "open":
                y.current.open(I.config);
                break;
              case "close":
                y.current.close(I.key);
                break;
              case "destroy":
                y.current.destroy();
                break;
            }
          });
          var R, M;
          T(function (I) {
            return (
              (R !== I || !M) &&
                ((R = I),
                (M = I.filter(function (L) {
                  return !P.includes(L);
                }))),
              M
            );
          });
        }
      },
      [P]
    ),
    [N, O]
  );
}
var MO = {
    icon: {
      tag: "svg",
      attrs: { viewBox: "0 0 1024 1024", focusable: "false" },
      children: [
        {
          tag: "path",
          attrs: {
            d: "M988 548c-19.9 0-36-16.1-36-36 0-59.4-11.6-117-34.6-171.3a440.45 440.45 0 00-94.3-139.9 437.71 437.71 0 00-139.9-94.3C629 83.6 571.4 72 512 72c-19.9 0-36-16.1-36-36s16.1-36 36-36c69.1 0 136.2 13.5 199.3 40.3C772.3 66 827 103 874 150c47 47 83.9 101.8 109.7 162.7 26.7 63.1 40.2 130.2 40.2 199.3.1 19.9-16 36-35.9 36z",
          },
        },
      ],
    },
    name: "loading",
    theme: "outlined",
  },
  AO = function (n, t) {
    return w.createElement(Ir, Ze({}, n, { ref: t, icon: MO }));
  },
  jO = w.forwardRef(AO);
const rw = ne.createContext(void 0),
  oi = 100,
  LO = 10,
  iw = oi * LO,
  ow = {
    Modal: oi,
    Drawer: oi,
    Popover: oi,
    Popconfirm: oi,
    Tooltip: oi,
    Tour: oi,
    FloatButton: oi,
  },
  zO = {
    SelectLike: 50,
    Dropdown: 50,
    DatePicker: 50,
    Menu: 50,
    ImagePreview: 1,
  };
function DO(e) {
  return e in ow;
}
const HO = (e, n) => {
  const [, t] = Fr(),
    o = ne.useContext(rw),
    a = DO(e);
  let s;
  if (n !== void 0) s = [n, n];
  else {
    let c = o ?? 0;
    a ? (c += (o ? 0 : t.zIndexPopupBase) + ow[e]) : (c += zO[e]),
      (s = [o === void 0 ? n : c, c]);
  }
  return s;
};
function BO() {
  const [e, n] = w.useState([]),
    t = w.useCallback(
      (o) => (
        n((a) => [].concat(ge(a), [o])),
        () => {
          n((a) => a.filter((s) => s !== o));
        }
      ),
      []
    );
  return [e, t];
}
function qt() {
  qt = function () {
    return n;
  };
  var e,
    n = {},
    t = Object.prototype,
    o = t.hasOwnProperty,
    a =
      Object.defineProperty ||
      function (B, D, j) {
        B[D] = j.value;
      },
    s = typeof Symbol == "function" ? Symbol : {},
    c = s.iterator || "@@iterator",
    f = s.asyncIterator || "@@asyncIterator",
    p = s.toStringTag || "@@toStringTag";
  function h(B, D, j) {
    return (
      Object.defineProperty(B, D, {
        value: j,
        enumerable: !0,
        configurable: !0,
        writable: !0,
      }),
      B[D]
    );
  }
  try {
    h({}, "");
  } catch {
    h = function (j, Q, G) {
      return (j[Q] = G);
    };
  }
  function m(B, D, j, Q) {
    var G = D && D.prototype instanceof O ? D : O,
      $ = Object.create(G.prototype),
      H = new J(Q || []);
    return a($, "_invoke", { value: L(B, j, H) }), $;
  }
  function S(B, D, j) {
    try {
      return { type: "normal", arg: B.call(D, j) };
    } catch (Q) {
      return { type: "throw", arg: Q };
    }
  }
  n.wrap = m;
  var g = "suspendedStart",
    x = "suspendedYield",
    _ = "executing",
    C = "completed",
    y = {};
  function O() {}
  function E() {}
  function k() {}
  var P = {};
  h(P, c, function () {
    return this;
  });
  var T = Object.getPrototypeOf,
    N = T && T(T(le([])));
  N && N !== t && o.call(N, c) && (P = N);
  var R = (k.prototype = O.prototype = Object.create(P));
  function M(B) {
    ["next", "throw", "return"].forEach(function (D) {
      h(B, D, function (j) {
        return this._invoke(D, j);
      });
    });
  }
  function I(B, D) {
    function j(G, $, H, se) {
      var X = S(B[G], B, $);
      if (X.type !== "throw") {
        var ie = X.arg,
          fe = ie.value;
        return fe && xe(fe) == "object" && o.call(fe, "__await")
          ? D.resolve(fe.__await).then(
              function (ce) {
                j("next", ce, H, se);
              },
              function (ce) {
                j("throw", ce, H, se);
              }
            )
          : D.resolve(fe).then(
              function (ce) {
                (ie.value = ce), H(ie);
              },
              function (ce) {
                return j("throw", ce, H, se);
              }
            );
      }
      se(X.arg);
    }
    var Q;
    a(this, "_invoke", {
      value: function ($, H) {
        function se() {
          return new D(function (X, ie) {
            j($, H, X, ie);
          });
        }
        return (Q = Q ? Q.then(se, se) : se());
      },
    });
  }
  function L(B, D, j) {
    var Q = g;
    return function (G, $) {
      if (Q === _) throw Error("Generator is already running");
      if (Q === C) {
        if (G === "throw") throw $;
        return { value: e, done: !0 };
      }
      for (j.method = G, j.arg = $; ; ) {
        var H = j.delegate;
        if (H) {
          var se = V(H, j);
          if (se) {
            if (se === y) continue;
            return se;
          }
        }
        if (j.method === "next") j.sent = j._sent = j.arg;
        else if (j.method === "throw") {
          if (Q === g) throw ((Q = C), j.arg);
          j.dispatchException(j.arg);
        } else j.method === "return" && j.abrupt("return", j.arg);
        Q = _;
        var X = S(B, D, j);
        if (X.type === "normal") {
          if (((Q = j.done ? C : x), X.arg === y)) continue;
          return { value: X.arg, done: j.done };
        }
        X.type === "throw" && ((Q = C), (j.method = "throw"), (j.arg = X.arg));
      }
    };
  }
  function V(B, D) {
    var j = D.method,
      Q = B.iterator[j];
    if (Q === e)
      return (
        (D.delegate = null),
        (j === "throw" &&
          B.iterator.return &&
          ((D.method = "return"),
          (D.arg = e),
          V(B, D),
          D.method === "throw")) ||
          (j !== "return" &&
            ((D.method = "throw"),
            (D.arg = new TypeError(
              "The iterator does not provide a '" + j + "' method"
            )))),
        y
      );
    var G = S(Q, B.iterator, D.arg);
    if (G.type === "throw")
      return (D.method = "throw"), (D.arg = G.arg), (D.delegate = null), y;
    var $ = G.arg;
    return $
      ? $.done
        ? ((D[B.resultName] = $.value),
          (D.next = B.nextLoc),
          D.method !== "return" && ((D.method = "next"), (D.arg = e)),
          (D.delegate = null),
          y)
        : $
      : ((D.method = "throw"),
        (D.arg = new TypeError("iterator result is not an object")),
        (D.delegate = null),
        y);
  }
  function ee(B) {
    var D = { tryLoc: B[0] };
    1 in B && (D.catchLoc = B[1]),
      2 in B && ((D.finallyLoc = B[2]), (D.afterLoc = B[3])),
      this.tryEntries.push(D);
  }
  function Y(B) {
    var D = B.completion || {};
    (D.type = "normal"), delete D.arg, (B.completion = D);
  }
  function J(B) {
    (this.tryEntries = [{ tryLoc: "root" }]),
      B.forEach(ee, this),
      this.reset(!0);
  }
  function le(B) {
    if (B || B === "") {
      var D = B[c];
      if (D) return D.call(B);
      if (typeof B.next == "function") return B;
      if (!isNaN(B.length)) {
        var j = -1,
          Q = function G() {
            for (; ++j < B.length; )
              if (o.call(B, j)) return (G.value = B[j]), (G.done = !1), G;
            return (G.value = e), (G.done = !0), G;
          };
        return (Q.next = Q);
      }
    }
    throw new TypeError(xe(B) + " is not iterable");
  }
  return (
    (E.prototype = k),
    a(R, "constructor", { value: k, configurable: !0 }),
    a(k, "constructor", { value: E, configurable: !0 }),
    (E.displayName = h(k, p, "GeneratorFunction")),
    (n.isGeneratorFunction = function (B) {
      var D = typeof B == "function" && B.constructor;
      return (
        !!D && (D === E || (D.displayName || D.name) === "GeneratorFunction")
      );
    }),
    (n.mark = function (B) {
      return (
        Object.setPrototypeOf
          ? Object.setPrototypeOf(B, k)
          : ((B.__proto__ = k), h(B, p, "GeneratorFunction")),
        (B.prototype = Object.create(R)),
        B
      );
    }),
    (n.awrap = function (B) {
      return { __await: B };
    }),
    M(I.prototype),
    h(I.prototype, f, function () {
      return this;
    }),
    (n.AsyncIterator = I),
    (n.async = function (B, D, j, Q, G) {
      G === void 0 && (G = Promise);
      var $ = new I(m(B, D, j, Q), G);
      return n.isGeneratorFunction(D)
        ? $
        : $.next().then(function (H) {
            return H.done ? H.value : $.next();
          });
    }),
    M(R),
    h(R, p, "Generator"),
    h(R, c, function () {
      return this;
    }),
    h(R, "toString", function () {
      return "[object Generator]";
    }),
    (n.keys = function (B) {
      var D = Object(B),
        j = [];
      for (var Q in D) j.push(Q);
      return (
        j.reverse(),
        function G() {
          for (; j.length; ) {
            var $ = j.pop();
            if ($ in D) return (G.value = $), (G.done = !1), G;
          }
          return (G.done = !0), G;
        }
      );
    }),
    (n.values = le),
    (J.prototype = {
      constructor: J,
      reset: function (D) {
        if (
          ((this.prev = 0),
          (this.next = 0),
          (this.sent = this._sent = e),
          (this.done = !1),
          (this.delegate = null),
          (this.method = "next"),
          (this.arg = e),
          this.tryEntries.forEach(Y),
          !D)
        )
          for (var j in this)
            j.charAt(0) === "t" &&
              o.call(this, j) &&
              !isNaN(+j.slice(1)) &&
              (this[j] = e);
      },
      stop: function () {
        this.done = !0;
        var D = this.tryEntries[0].completion;
        if (D.type === "throw") throw D.arg;
        return this.rval;
      },
      dispatchException: function (D) {
        if (this.done) throw D;
        var j = this;
        function Q(ie, fe) {
          return (
            (H.type = "throw"),
            (H.arg = D),
            (j.next = ie),
            fe && ((j.method = "next"), (j.arg = e)),
            !!fe
          );
        }
        for (var G = this.tryEntries.length - 1; G >= 0; --G) {
          var $ = this.tryEntries[G],
            H = $.completion;
          if ($.tryLoc === "root") return Q("end");
          if ($.tryLoc <= this.prev) {
            var se = o.call($, "catchLoc"),
              X = o.call($, "finallyLoc");
            if (se && X) {
              if (this.prev < $.catchLoc) return Q($.catchLoc, !0);
              if (this.prev < $.finallyLoc) return Q($.finallyLoc);
            } else if (se) {
              if (this.prev < $.catchLoc) return Q($.catchLoc, !0);
            } else {
              if (!X) throw Error("try statement without catch or finally");
              if (this.prev < $.finallyLoc) return Q($.finallyLoc);
            }
          }
        }
      },
      abrupt: function (D, j) {
        for (var Q = this.tryEntries.length - 1; Q >= 0; --Q) {
          var G = this.tryEntries[Q];
          if (
            G.tryLoc <= this.prev &&
            o.call(G, "finallyLoc") &&
            this.prev < G.finallyLoc
          ) {
            var $ = G;
            break;
          }
        }
        $ &&
          (D === "break" || D === "continue") &&
          $.tryLoc <= j &&
          j <= $.finallyLoc &&
          ($ = null);
        var H = $ ? $.completion : {};
        return (
          (H.type = D),
          (H.arg = j),
          $
            ? ((this.method = "next"), (this.next = $.finallyLoc), y)
            : this.complete(H)
        );
      },
      complete: function (D, j) {
        if (D.type === "throw") throw D.arg;
        return (
          D.type === "break" || D.type === "continue"
            ? (this.next = D.arg)
            : D.type === "return"
            ? ((this.rval = this.arg = D.arg),
              (this.method = "return"),
              (this.next = "end"))
            : D.type === "normal" && j && (this.next = j),
          y
        );
      },
      finish: function (D) {
        for (var j = this.tryEntries.length - 1; j >= 0; --j) {
          var Q = this.tryEntries[j];
          if (Q.finallyLoc === D)
            return this.complete(Q.completion, Q.afterLoc), Y(Q), y;
        }
      },
      catch: function (D) {
        for (var j = this.tryEntries.length - 1; j >= 0; --j) {
          var Q = this.tryEntries[j];
          if (Q.tryLoc === D) {
            var G = Q.completion;
            if (G.type === "throw") {
              var $ = G.arg;
              Y(Q);
            }
            return $;
          }
        }
        throw Error("illegal catch attempt");
      },
      delegateYield: function (D, j, Q) {
        return (
          (this.delegate = { iterator: le(D), resultName: j, nextLoc: Q }),
          this.method === "next" && (this.arg = e),
          y
        );
      },
    }),
    n
  );
}
function L0(e, n, t, o, a, s, c) {
  try {
    var f = e[s](c),
      p = f.value;
  } catch (h) {
    return void t(h);
  }
  f.done ? n(p) : Promise.resolve(p).then(o, a);
}
function no(e) {
  return function () {
    var n = this,
      t = arguments;
    return new Promise(function (o, a) {
      var s = e.apply(n, t);
      function c(p) {
        L0(s, o, a, c, f, "next", p);
      }
      function f(p) {
        L0(s, o, a, c, f, "throw", p);
      }
      c(void 0);
    });
  };
}
var ql = Z({}, lx),
  VO = ql.version,
  Id = ql.render,
  UO = ql.unmountComponentAtNode,
  dc;
try {
  var WO = Number((VO || "").split(".")[0]);
  WO >= 18 && (dc = ql.createRoot);
} catch {}
function z0(e) {
  var n = ql.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
  n && xe(n) === "object" && (n.usingClientEntryPoint = e);
}
var qu = "__rc_react_root__";
function qO(e, n) {
  z0(!0);
  var t = n[qu] || dc(n);
  z0(!1), t.render(e), (n[qu] = t);
}
function GO(e, n) {
  Id == null || Id(e, n);
}
function KO(e, n) {
  if (dc) {
    qO(e, n);
    return;
  }
  GO(e, n);
}
function QO(e) {
  return qh.apply(this, arguments);
}
function qh() {
  return (
    (qh = no(
      qt().mark(function e(n) {
        return qt().wrap(function (o) {
          for (;;)
            switch ((o.prev = o.next)) {
              case 0:
                return o.abrupt(
                  "return",
                  Promise.resolve().then(function () {
                    var a;
                    (a = n[qu]) === null || a === void 0 || a.unmount(),
                      delete n[qu];
                  })
                );
              case 1:
              case "end":
                return o.stop();
            }
        }, e);
      })
    )),
    qh.apply(this, arguments)
  );
}
function ZO(e) {
  UO(e);
}
function XO(e) {
  return Gh.apply(this, arguments);
}
function Gh() {
  return (
    (Gh = no(
      qt().mark(function e(n) {
        return qt().wrap(function (o) {
          for (;;)
            switch ((o.prev = o.next)) {
              case 0:
                if (dc === void 0) {
                  o.next = 2;
                  break;
                }
                return o.abrupt("return", QO(n));
              case 2:
                ZO(n);
              case 3:
              case "end":
                return o.stop();
            }
        }, e);
      })
    )),
    Gh.apply(this, arguments)
  );
}
const YO = (e, n) => (KO(e, n), () => XO(n));
let JO = YO;
function jp() {
  return JO;
}
const Gu = (e, n, t) => (t !== void 0 ? t : `${e}-${n}`);
function hc(e, n) {
  var t = Object.assign({}, e);
  return (
    Array.isArray(n) &&
      n.forEach(function (o) {
        delete t[o];
      }),
    t
  );
}
const eP = function (e) {
    if (!e) return !1;
    if (e instanceof Element) {
      if (e.offsetParent) return !0;
      if (e.getBBox) {
        var n = e.getBBox(),
          t = n.width,
          o = n.height;
        if (t || o) return !0;
      }
      if (e.getBoundingClientRect) {
        var a = e.getBoundingClientRect(),
          s = a.width,
          c = a.height;
        if (s || c) return !0;
      }
    }
    return !1;
  },
  tP = (e) => {
    const { componentCls: n, colorPrimary: t } = e;
    return {
      [n]: {
        position: "absolute",
        background: "transparent",
        pointerEvents: "none",
        boxSizing: "border-box",
        color: `var(--wave-color, ${t})`,
        boxShadow: "0 0 0 0 currentcolor",
        opacity: 0.2,
        "&.wave-motion-appear": {
          transition: [
            `box-shadow 0.4s ${e.motionEaseOutCirc}`,
            `opacity 2s ${e.motionEaseOutCirc}`,
          ].join(","),
          "&-active": { boxShadow: "0 0 0 6px currentcolor", opacity: 0 },
          "&.wave-quick": {
            transition: [
              `box-shadow ${e.motionDurationSlow} ${e.motionEaseInOut}`,
              `opacity ${e.motionDurationSlow} ${e.motionEaseInOut}`,
            ].join(","),
          },
        },
      },
    };
  },
  nP = v2("Wave", (e) => [tP(e)]),
  aw = `${Bu}-wave-target`;
function Nd(e) {
  return (
    e &&
    e !== "#fff" &&
    e !== "#ffffff" &&
    e !== "rgb(255, 255, 255)" &&
    e !== "rgba(255, 255, 255, 1)" &&
    !/rgba\((?:\d*, ){3}0\)/.test(e) &&
    e !== "transparent"
  );
}
function rP(e) {
  const {
    borderTopColor: n,
    borderColor: t,
    backgroundColor: o,
  } = getComputedStyle(e);
  return Nd(n) ? n : Nd(t) ? t : Nd(o) ? o : null;
}
function Md(e) {
  return Number.isNaN(e) ? 0 : e;
}
const iP = (e) => {
    const { className: n, target: t, component: o, registerUnmount: a } = e,
      s = w.useRef(null),
      c = w.useRef(null);
    w.useEffect(() => {
      c.current = a();
    }, []);
    const [f, p] = w.useState(null),
      [h, m] = w.useState([]),
      [S, g] = w.useState(0),
      [x, _] = w.useState(0),
      [C, y] = w.useState(0),
      [O, E] = w.useState(0),
      [k, P] = w.useState(!1),
      T = {
        left: S,
        top: x,
        width: C,
        height: O,
        borderRadius: h.map((M) => `${M}px`).join(" "),
      };
    f && (T["--wave-color"] = f);
    function N() {
      const M = getComputedStyle(t);
      p(rP(t));
      const I = M.position === "static",
        { borderLeftWidth: L, borderTopWidth: V } = M;
      g(I ? t.offsetLeft : Md(-parseFloat(L))),
        _(I ? t.offsetTop : Md(-parseFloat(V))),
        y(t.offsetWidth),
        E(t.offsetHeight);
      const {
        borderTopLeftRadius: ee,
        borderTopRightRadius: Y,
        borderBottomLeftRadius: J,
        borderBottomRightRadius: le,
      } = M;
      m([ee, Y, le, J].map((B) => Md(parseFloat(B))));
    }
    if (
      (w.useEffect(() => {
        if (t) {
          const M = Qi(() => {
            N(), P(!0);
          });
          let I;
          return (
            typeof ResizeObserver < "u" &&
              ((I = new ResizeObserver(N)), I.observe(t)),
            () => {
              Qi.cancel(M), I == null || I.disconnect();
            }
          );
        }
      }, []),
      !k)
    )
      return null;
    const R =
      (o === "Checkbox" || o === "Radio") &&
      (t == null ? void 0 : t.classList.contains(aw));
    return w.createElement(
      Wl,
      {
        visible: !0,
        motionAppear: !0,
        motionName: "wave-motion",
        motionDeadline: 5e3,
        onAppearEnd: (M, I) => {
          var L, V;
          if (I.deadline || I.propertyName === "opacity") {
            const ee =
              (L = s.current) === null || L === void 0
                ? void 0
                : L.parentElement;
            (V = c.current) === null ||
              V === void 0 ||
              V.call(c).then(() => {
                ee == null || ee.remove();
              });
          }
          return !1;
        },
      },
      (M, I) => {
        let { className: L } = M;
        return w.createElement("div", {
          ref: Sp(s, I),
          className: be(n, L, { "wave-quick": R }),
          style: T,
        });
      }
    );
  },
  oP = (e, n) => {
    var t;
    const { component: o } = n;
    if (
      o === "Checkbox" &&
      !(!((t = e.querySelector("input")) === null || t === void 0) && t.checked)
    )
      return;
    const a = document.createElement("div");
    (a.style.position = "absolute"),
      (a.style.left = "0px"),
      (a.style.top = "0px"),
      e == null || e.insertBefore(a, e == null ? void 0 : e.firstChild);
    const s = jp();
    let c = null;
    function f() {
      return c;
    }
    c = s(
      w.createElement(
        iP,
        Object.assign({}, n, { target: e, registerUnmount: f })
      ),
      a
    );
  },
  aP = (e, n, t) => {
    const { wave: o } = w.useContext(at),
      [, a, s] = Fr(),
      c = $l((h) => {
        const m = e.current;
        if ((o != null && o.disabled) || !m) return;
        const S = m.querySelector(`.${aw}`) || m,
          { showEffect: g } = o || {};
        (g || oP)(S, {
          className: n,
          token: a,
          component: t,
          event: h,
          hashId: s,
        });
      }),
      f = w.useRef(null);
    return (h) => {
      Qi.cancel(f.current),
        (f.current = Qi(() => {
          c(h);
        }));
    };
  },
  lP = (e) => {
    const { children: n, disabled: t, component: o } = e,
      { getPrefixCls: a } = w.useContext(at),
      s = w.useRef(null),
      c = a("wave"),
      [, f] = nP(c),
      p = aP(s, be(c, f), o);
    if (
      (ne.useEffect(() => {
        const m = s.current;
        if (!m || m.nodeType !== 1 || t) return;
        const S = (g) => {
          !eP(g.target) ||
            !m.getAttribute ||
            m.getAttribute("disabled") ||
            m.disabled ||
            m.className.includes("disabled") ||
            m.className.includes("-leave") ||
            p(g);
        };
        return (
          m.addEventListener("click", S, !0),
          () => {
            m.removeEventListener("click", S, !0);
          }
        );
      }, [t]),
      !ne.isValidElement(n))
    )
      return n ?? null;
    const h = bp(n) ? Sp(B1(n), s) : s;
    return ew(n, { ref: h });
  },
  sP = (e) => {
    const n = ne.useContext(ia);
    return ne.useMemo(
      () =>
        e
          ? typeof e == "string"
            ? e ?? n
            : typeof e == "function"
            ? e(n)
            : n
          : n,
      [e, n]
    );
  },
  lw = w.createContext(null),
  uP = (e, n) => {
    const t = w.useContext(lw),
      o = w.useMemo(() => {
        if (!t) return "";
        const { compactDirection: a, isFirstItem: s, isLastItem: c } = t,
          f = a === "vertical" ? "-vertical-" : "-";
        return be(`${e}-compact${f}item`, {
          [`${e}-compact${f}first-item`]: s,
          [`${e}-compact${f}last-item`]: c,
          [`${e}-compact${f}item-rtl`]: n === "rtl",
        });
      }, [e, n, t]);
    return {
      compactSize: t == null ? void 0 : t.compactSize,
      compactDirection: t == null ? void 0 : t.compactDirection,
      compactItemClassnames: o,
    };
  },
  cP = (e) => {
    const { children: n } = e;
    return w.createElement(lw.Provider, { value: null }, n);
  };
var fP = function (e, n) {
  var t = {};
  for (var o in e)
    Object.prototype.hasOwnProperty.call(e, o) &&
      n.indexOf(o) < 0 &&
      (t[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var a = 0, o = Object.getOwnPropertySymbols(e); a < o.length; a++)
      n.indexOf(o[a]) < 0 &&
        Object.prototype.propertyIsEnumerable.call(e, o[a]) &&
        (t[o[a]] = e[o[a]]);
  return t;
};
const sw = w.createContext(void 0),
  dP = (e) => {
    const { getPrefixCls: n, direction: t } = w.useContext(at),
      { prefixCls: o, size: a, className: s } = e,
      c = fP(e, ["prefixCls", "size", "className"]),
      f = n("btn-group", o),
      [, , p] = Fr(),
      h = w.useMemo(() => {
        switch (a) {
          case "large":
            return "lg";
          case "small":
            return "sm";
          default:
            return "";
        }
      }, [a]),
      m = be(f, { [`${f}-${h}`]: h, [`${f}-rtl`]: t === "rtl" }, s, p);
    return w.createElement(
      sw.Provider,
      { value: a },
      w.createElement("div", Object.assign({}, c, { className: m }))
    );
  },
  D0 = /^[\u4E00-\u9FA5]{2}$/,
  Kh = D0.test.bind(D0);
function uw(e) {
  return e === "danger" ? { danger: !0 } : { type: e };
}
function H0(e) {
  return typeof e == "string";
}
function Ad(e) {
  return e === "text" || e === "link";
}
function hP(e, n) {
  if (e == null) return;
  const t = n ? " " : "";
  return typeof e != "string" &&
    typeof e != "number" &&
    H0(e.type) &&
    Kh(e.props.children)
    ? ew(e, { children: e.props.children.split("").join(t) })
    : H0(e)
    ? Kh(e)
      ? ne.createElement("span", null, e.split("").join(t))
      : ne.createElement("span", null, e)
    : xO(e)
    ? ne.createElement("span", null, e)
    : e;
}
function pP(e, n) {
  let t = !1;
  const o = [];
  return (
    ne.Children.forEach(e, (a) => {
      const s = typeof a,
        c = s === "string" || s === "number";
      if (t && c) {
        const f = o.length - 1,
          p = o[f];
        o[f] = `${p}${a}`;
      } else o.push(a);
      t = c;
    }),
    ne.Children.map(o, (a) => hP(a, n))
  );
}
["default", "primary", "danger"].concat(ge(Ip));
const Qh = w.forwardRef((e, n) => {
    const { className: t, style: o, children: a, prefixCls: s } = e,
      c = be(`${s}-icon`, t);
    return ne.createElement("span", { ref: n, className: c, style: o }, a);
  }),
  B0 = w.forwardRef((e, n) => {
    const { prefixCls: t, className: o, style: a, iconClassName: s } = e,
      c = be(`${t}-loading-icon`, o);
    return ne.createElement(
      Qh,
      { prefixCls: t, className: c, style: a, ref: n },
      ne.createElement(jO, { className: s })
    );
  }),
  jd = () => ({ width: 0, opacity: 0, transform: "scale(0)" }),
  Ld = (e) => ({ width: e.scrollWidth, opacity: 1, transform: "scale(1)" }),
  mP = (e) => {
    const {
        prefixCls: n,
        loading: t,
        existIcon: o,
        className: a,
        style: s,
        mount: c,
      } = e,
      f = !!t;
    return o
      ? ne.createElement(B0, { prefixCls: n, className: a, style: s })
      : ne.createElement(
          Wl,
          {
            visible: f,
            motionName: `${n}-loading-icon-motion`,
            motionAppear: !c,
            motionEnter: !c,
            motionLeave: !c,
            removeOnLeave: !0,
            onAppearStart: jd,
            onAppearActive: Ld,
            onEnterStart: jd,
            onEnterActive: Ld,
            onLeaveStart: Ld,
            onLeaveActive: jd,
          },
          (p, h) => {
            let { className: m, style: S } = p;
            const g = Object.assign(Object.assign({}, s), S);
            return ne.createElement(B0, {
              prefixCls: n,
              className: be(a, m),
              style: g,
              ref: h,
            });
          }
        );
  },
  V0 = (e, n) => ({
    [`> span, > ${e}`]: {
      "&:not(:last-child)": {
        [`&, & > ${e}`]: { "&:not(:disabled)": { borderInlineEndColor: n } },
      },
      "&:not(:first-child)": {
        [`&, & > ${e}`]: { "&:not(:disabled)": { borderInlineStartColor: n } },
      },
    },
  }),
  vP = (e) => {
    const {
      componentCls: n,
      fontSize: t,
      lineWidth: o,
      groupBorderColor: a,
      colorErrorHover: s,
    } = e;
    return {
      [`${n}-group`]: [
        {
          position: "relative",
          display: "inline-flex",
          [`> span, > ${n}`]: {
            "&:not(:last-child)": {
              [`&, & > ${n}`]: {
                borderStartEndRadius: 0,
                borderEndEndRadius: 0,
              },
            },
            "&:not(:first-child)": {
              marginInlineStart: e.calc(o).mul(-1).equal(),
              [`&, & > ${n}`]: {
                borderStartStartRadius: 0,
                borderEndStartRadius: 0,
              },
            },
          },
          [n]: {
            position: "relative",
            zIndex: 1,
            "&:hover, &:focus, &:active": { zIndex: 2 },
            "&[disabled]": { zIndex: 0 },
          },
          [`${n}-icon-only`]: { fontSize: t },
        },
        V0(`${n}-primary`, a),
        V0(`${n}-danger`, s),
      ],
    };
  };
var gP = ["b"],
  yP = ["v"],
  zd = function (n) {
    return Math.round(Number(n || 0));
  },
  SP = function (n) {
    if (n instanceof rt) return n;
    if (n && xe(n) === "object" && "h" in n && "b" in n) {
      var t = n,
        o = t.b,
        a = kn(t, gP);
      return Z(Z({}, a), {}, { v: o });
    }
    return typeof n == "string" && /hsb/.test(n) ? n.replace(/hsb/, "hsv") : n;
  },
  Tl = (function (e) {
    eo(t, e);
    var n = to(t);
    function t(o) {
      return Rt(this, t), n.call(this, SP(o));
    }
    return (
      Ft(t, [
        {
          key: "toHsbString",
          value: function () {
            var a = this.toHsb(),
              s = zd(a.s * 100),
              c = zd(a.b * 100),
              f = zd(a.h),
              p = a.a,
              h = "hsb(".concat(f, ", ").concat(s, "%, ").concat(c, "%)"),
              m = "hsba("
                .concat(f, ", ")
                .concat(s, "%, ")
                .concat(c, "%, ")
                .concat(p.toFixed(p === 0 ? 0 : 2), ")");
            return p === 1 ? h : m;
          },
        },
        {
          key: "toHsb",
          value: function () {
            var a = this.toHsv(),
              s = a.v,
              c = kn(a, yP);
            return Z(Z({}, c), {}, { b: s, a: this.a });
          },
        },
      ]),
      t
    );
  })(rt),
  wP = function (n) {
    return n instanceof Tl ? n : new Tl(n);
  };
wP("#1677ff");
const bP = (e, n) =>
    (e == null ? void 0 : e.replace(/[^\w/]/g, "").slice(0, n ? 8 : 6)) || "",
  CP = (e, n) => (e ? bP(e, n) : "");
let _P = (function () {
  function e(n) {
    Rt(this, e);
    var t;
    if (((this.cleared = !1), n instanceof e)) {
      (this.metaColor = n.metaColor.clone()),
        (this.colors =
          (t = n.colors) === null || t === void 0
            ? void 0
            : t.map((a) => ({ color: new e(a.color), percent: a.percent }))),
        (this.cleared = n.cleared);
      return;
    }
    const o = Array.isArray(n);
    o && n.length
      ? ((this.colors = n.map((a) => {
          let { color: s, percent: c } = a;
          return { color: new e(s), percent: c };
        })),
        (this.metaColor = new Tl(this.colors[0].color.metaColor)))
      : (this.metaColor = new Tl(o ? "" : n)),
      (!n || (o && !this.colors)) &&
        ((this.metaColor = this.metaColor.setA(0)), (this.cleared = !0));
  }
  return Ft(e, [
    {
      key: "toHsb",
      value: function () {
        return this.metaColor.toHsb();
      },
    },
    {
      key: "toHsbString",
      value: function () {
        return this.metaColor.toHsbString();
      },
    },
    {
      key: "toHex",
      value: function () {
        return CP(this.toHexString(), this.metaColor.a < 1);
      },
    },
    {
      key: "toHexString",
      value: function () {
        return this.metaColor.toHexString();
      },
    },
    {
      key: "toRgb",
      value: function () {
        return this.metaColor.toRgb();
      },
    },
    {
      key: "toRgbString",
      value: function () {
        return this.metaColor.toRgbString();
      },
    },
    {
      key: "isGradient",
      value: function () {
        return !!this.colors && !this.cleared;
      },
    },
    {
      key: "getColors",
      value: function () {
        return this.colors || [{ color: this, percent: 0 }];
      },
    },
    {
      key: "toCssString",
      value: function () {
        const { colors: t } = this;
        return t
          ? `linear-gradient(90deg, ${t
              .map((a) => `${a.color.toRgbString()} ${a.percent}%`)
              .join(", ")})`
          : this.metaColor.toRgbString();
      },
    },
    {
      key: "equals",
      value: function (t) {
        return !t || this.isGradient() !== t.isGradient()
          ? !1
          : this.isGradient()
          ? this.colors.length === t.colors.length &&
            this.colors.every((o, a) => {
              const s = t.colors[a];
              return o.percent === s.percent && o.color.equals(s.color);
            })
          : this.toHexString() === t.toHexString();
      },
    },
  ]);
})();
const xP = (e) => ({ animationDuration: e, animationFillMode: "both" }),
  EP = (e) => ({ animationDuration: e, animationFillMode: "both" }),
  cw = function (e, n, t, o) {
    const s = (
      arguments.length > 4 && arguments[4] !== void 0 ? arguments[4] : !1
    )
      ? "&"
      : "";
    return {
      [`
      ${s}${e}-enter,
      ${s}${e}-appear
    `]: Object.assign(Object.assign({}, xP(o)), {
        animationPlayState: "paused",
      }),
      [`${s}${e}-leave`]: Object.assign(Object.assign({}, EP(o)), {
        animationPlayState: "paused",
      }),
      [`
      ${s}${e}-enter${e}-enter-active,
      ${s}${e}-appear${e}-appear-active
    `]: { animationName: n, animationPlayState: "running" },
      [`${s}${e}-leave${e}-leave-active`]: {
        animationName: t,
        animationPlayState: "running",
        pointerEvents: "none",
      },
    };
  },
  OP = new mt("antFadeIn", { "0%": { opacity: 0 }, "100%": { opacity: 1 } }),
  PP = new mt("antFadeOut", { "0%": { opacity: 1 }, "100%": { opacity: 0 } }),
  kP = function (e) {
    let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
    const { antCls: t } = e,
      o = `${t}-fade`,
      a = n ? "&" : "";
    return [
      cw(o, OP, PP, e.motionDurationMid, n),
      {
        [`
        ${a}${o}-enter,
        ${a}${o}-appear
      `]: { opacity: 0, animationTimingFunction: "linear" },
        [`${a}${o}-leave`]: { animationTimingFunction: "linear" },
      },
    ];
  },
  $P = new mt("antZoomIn", {
    "0%": { transform: "scale(0.2)", opacity: 0 },
    "100%": { transform: "scale(1)", opacity: 1 },
  }),
  TP = new mt("antZoomOut", {
    "0%": { transform: "scale(1)" },
    "100%": { transform: "scale(0.2)", opacity: 0 },
  }),
  U0 = new mt("antZoomBigIn", {
    "0%": { transform: "scale(0.8)", opacity: 0 },
    "100%": { transform: "scale(1)", opacity: 1 },
  }),
  W0 = new mt("antZoomBigOut", {
    "0%": { transform: "scale(1)" },
    "100%": { transform: "scale(0.8)", opacity: 0 },
  }),
  RP = new mt("antZoomUpIn", {
    "0%": { transform: "scale(0.8)", transformOrigin: "50% 0%", opacity: 0 },
    "100%": { transform: "scale(1)", transformOrigin: "50% 0%" },
  }),
  FP = new mt("antZoomUpOut", {
    "0%": { transform: "scale(1)", transformOrigin: "50% 0%" },
    "100%": { transform: "scale(0.8)", transformOrigin: "50% 0%", opacity: 0 },
  }),
  IP = new mt("antZoomLeftIn", {
    "0%": { transform: "scale(0.8)", transformOrigin: "0% 50%", opacity: 0 },
    "100%": { transform: "scale(1)", transformOrigin: "0% 50%" },
  }),
  NP = new mt("antZoomLeftOut", {
    "0%": { transform: "scale(1)", transformOrigin: "0% 50%" },
    "100%": { transform: "scale(0.8)", transformOrigin: "0% 50%", opacity: 0 },
  }),
  MP = new mt("antZoomRightIn", {
    "0%": { transform: "scale(0.8)", transformOrigin: "100% 50%", opacity: 0 },
    "100%": { transform: "scale(1)", transformOrigin: "100% 50%" },
  }),
  AP = new mt("antZoomRightOut", {
    "0%": { transform: "scale(1)", transformOrigin: "100% 50%" },
    "100%": {
      transform: "scale(0.8)",
      transformOrigin: "100% 50%",
      opacity: 0,
    },
  }),
  jP = new mt("antZoomDownIn", {
    "0%": { transform: "scale(0.8)", transformOrigin: "50% 100%", opacity: 0 },
    "100%": { transform: "scale(1)", transformOrigin: "50% 100%" },
  }),
  LP = new mt("antZoomDownOut", {
    "0%": { transform: "scale(1)", transformOrigin: "50% 100%" },
    "100%": {
      transform: "scale(0.8)",
      transformOrigin: "50% 100%",
      opacity: 0,
    },
  }),
  zP = {
    zoom: { inKeyframes: $P, outKeyframes: TP },
    "zoom-big": { inKeyframes: U0, outKeyframes: W0 },
    "zoom-big-fast": { inKeyframes: U0, outKeyframes: W0 },
    "zoom-left": { inKeyframes: IP, outKeyframes: NP },
    "zoom-right": { inKeyframes: MP, outKeyframes: AP },
    "zoom-up": { inKeyframes: RP, outKeyframes: FP },
    "zoom-down": { inKeyframes: jP, outKeyframes: LP },
  },
  DP = (e, n) => {
    const { antCls: t } = e,
      o = `${t}-${n}`,
      { inKeyframes: a, outKeyframes: s } = zP[n];
    return [
      cw(o, a, s, e.motionDurationMid),
      {
        [`
        ${o}-enter,
        ${o}-appear
      `]: {
          transform: "scale(0)",
          opacity: 0,
          animationTimingFunction: e.motionEaseOutCirc,
          "&-prepare": { transform: "none" },
        },
        [`${o}-leave`]: { animationTimingFunction: e.motionEaseInOutCirc },
      },
    ];
  },
  HP = (e, n) => {
    const { r: t, g: o, b: a, a: s } = e.toRgb(),
      c = new Tl(e.toRgbString()).onBackground(n).toHsv();
    return s <= 0.5 ? c.v > 0.5 : t * 0.299 + o * 0.587 + a * 0.114 > 192;
  },
  fw = (e) => {
    const { paddingInline: n, onlyIconSize: t } = e;
    return fr(e, {
      buttonPaddingHorizontal: n,
      buttonPaddingVertical: 0,
      buttonIconOnlyFontSize: t,
    });
  },
  dw = (e) => {
    var n, t, o, a, s, c;
    const f = (n = e.contentFontSize) !== null && n !== void 0 ? n : e.fontSize,
      p = (t = e.contentFontSizeSM) !== null && t !== void 0 ? t : e.fontSize,
      h = (o = e.contentFontSizeLG) !== null && o !== void 0 ? o : e.fontSizeLG,
      m = (a = e.contentLineHeight) !== null && a !== void 0 ? a : Mu(f),
      S = (s = e.contentLineHeightSM) !== null && s !== void 0 ? s : Mu(p),
      g = (c = e.contentLineHeightLG) !== null && c !== void 0 ? c : Mu(h),
      x = HP(new _P(e.colorBgSolid), "#fff") ? "#000" : "#fff",
      _ = Ip.reduce(
        (C, y) =>
          Object.assign(Object.assign({}, C), {
            [`${y}ShadowColor`]: `0 ${$e(e.controlOutlineWidth)} 0 ${dl(
              e[`${y}1`],
              e.colorBgContainer
            )}`,
          }),
        {}
      );
    return Object.assign(Object.assign({}, _), {
      fontWeight: 400,
      defaultShadow: `0 ${e.controlOutlineWidth}px 0 ${e.controlTmpOutline}`,
      primaryShadow: `0 ${e.controlOutlineWidth}px 0 ${e.controlOutline}`,
      dangerShadow: `0 ${e.controlOutlineWidth}px 0 ${e.colorErrorOutline}`,
      primaryColor: e.colorTextLightSolid,
      dangerColor: e.colorTextLightSolid,
      borderColorDisabled: e.colorBorder,
      defaultGhostColor: e.colorBgContainer,
      ghostBg: "transparent",
      defaultGhostBorderColor: e.colorBgContainer,
      paddingInline: e.paddingContentHorizontal - e.lineWidth,
      paddingInlineLG: e.paddingContentHorizontal - e.lineWidth,
      paddingInlineSM: 8 - e.lineWidth,
      onlyIconSize: "inherit",
      onlyIconSizeSM: "inherit",
      onlyIconSizeLG: "inherit",
      groupBorderColor: e.colorPrimaryHover,
      linkHoverBg: "transparent",
      textTextColor: e.colorText,
      textTextHoverColor: e.colorText,
      textTextActiveColor: e.colorText,
      textHoverBg: e.colorFillTertiary,
      defaultColor: e.colorText,
      defaultBg: e.colorBgContainer,
      defaultBorderColor: e.colorBorder,
      defaultBorderColorDisabled: e.colorBorder,
      defaultHoverBg: e.colorBgContainer,
      defaultHoverColor: e.colorPrimaryHover,
      defaultHoverBorderColor: e.colorPrimaryHover,
      defaultActiveBg: e.colorBgContainer,
      defaultActiveColor: e.colorPrimaryActive,
      defaultActiveBorderColor: e.colorPrimaryActive,
      solidTextColor: x,
      contentFontSize: f,
      contentFontSizeSM: p,
      contentFontSizeLG: h,
      contentLineHeight: m,
      contentLineHeightSM: S,
      contentLineHeightLG: g,
      paddingBlock: Math.max((e.controlHeight - f * m) / 2 - e.lineWidth, 0),
      paddingBlockSM: Math.max(
        (e.controlHeightSM - p * S) / 2 - e.lineWidth,
        0
      ),
      paddingBlockLG: Math.max(
        (e.controlHeightLG - h * g) / 2 - e.lineWidth,
        0
      ),
    });
  },
  BP = (e) => {
    const {
      componentCls: n,
      iconCls: t,
      fontWeight: o,
      opacityLoading: a,
      motionDurationSlow: s,
      motionEaseInOut: c,
      marginXS: f,
      calc: p,
    } = e;
    return {
      [n]: {
        outline: "none",
        position: "relative",
        display: "inline-flex",
        gap: e.marginXS,
        alignItems: "center",
        justifyContent: "center",
        fontWeight: o,
        whiteSpace: "nowrap",
        textAlign: "center",
        backgroundImage: "none",
        background: "transparent",
        border: `${$e(e.lineWidth)} ${e.lineType} transparent`,
        cursor: "pointer",
        transition: `all ${e.motionDurationMid} ${e.motionEaseInOut}`,
        userSelect: "none",
        touchAction: "manipulation",
        color: e.colorText,
        "&:disabled > *": { pointerEvents: "none" },
        [`${n}-icon > svg`]: TS(),
        "> a": { color: "currentColor" },
        "&:not(:disabled)": Np(e),
        [`&${n}-two-chinese-chars::first-letter`]: { letterSpacing: "0.34em" },
        [`&${n}-two-chinese-chars > *:not(${t})`]: {
          marginInlineEnd: "-0.34em",
          letterSpacing: "0.34em",
        },
        [`&${n}-icon-only`]: {
          paddingInline: 0,
          [`&${n}-compact-item`]: { flex: "none" },
          [`&${n}-round`]: { width: "auto" },
        },
        [`&${n}-loading`]: { opacity: a, cursor: "default" },
        [`${n}-loading-icon`]: {
          transition: ["width", "opacity", "margin"]
            .map((h) => `${h} ${s} ${c}`)
            .join(","),
        },
        [`&:not(${n}-icon-end)`]: {
          [`${n}-loading-icon-motion`]: {
            "&-appear-start, &-enter-start": {
              marginInlineEnd: p(f).mul(-1).equal(),
            },
            "&-appear-active, &-enter-active": { marginInlineEnd: 0 },
            "&-leave-start": { marginInlineEnd: 0 },
            "&-leave-active": { marginInlineEnd: p(f).mul(-1).equal() },
          },
        },
        "&-icon-end": {
          flexDirection: "row-reverse",
          [`${n}-loading-icon-motion`]: {
            "&-appear-start, &-enter-start": {
              marginInlineStart: p(f).mul(-1).equal(),
            },
            "&-appear-active, &-enter-active": { marginInlineStart: 0 },
            "&-leave-start": { marginInlineStart: 0 },
            "&-leave-active": { marginInlineStart: p(f).mul(-1).equal() },
          },
        },
      },
    };
  },
  hw = (e, n, t) => ({
    [`&:not(:disabled):not(${e}-disabled)`]: { "&:hover": n, "&:active": t },
  }),
  VP = (e) => ({
    minWidth: e.controlHeight,
    paddingInlineStart: 0,
    paddingInlineEnd: 0,
    borderRadius: "50%",
  }),
  UP = (e) => ({
    borderRadius: e.controlHeight,
    paddingInlineStart: e.calc(e.controlHeight).div(2).equal(),
    paddingInlineEnd: e.calc(e.controlHeight).div(2).equal(),
  }),
  WP = (e) => ({
    cursor: "not-allowed",
    borderColor: e.borderColorDisabled,
    color: e.colorTextDisabled,
    background: e.colorBgContainerDisabled,
    boxShadow: "none",
  }),
  pc = (e, n, t, o, a, s, c, f) => ({
    [`&${e}-background-ghost`]: Object.assign(
      Object.assign(
        {
          color: t || void 0,
          background: n,
          borderColor: o || void 0,
          boxShadow: "none",
        },
        hw(
          e,
          Object.assign({ background: n }, c),
          Object.assign({ background: n }, f)
        )
      ),
      {
        "&:disabled": {
          cursor: "not-allowed",
          color: a || void 0,
          borderColor: s || void 0,
        },
      }
    ),
  }),
  qP = (e) => ({
    [`&:disabled, &${e.componentCls}-disabled`]: Object.assign({}, WP(e)),
  }),
  GP = (e) => ({
    [`&:disabled, &${e.componentCls}-disabled`]: {
      cursor: "not-allowed",
      color: e.colorTextDisabled,
    },
  }),
  mc = (e, n, t, o) => {
    const s = o && ["link", "text"].includes(o) ? GP : qP;
    return Object.assign(Object.assign({}, s(e)), hw(e.componentCls, n, t));
  },
  vc = (e, n, t, o, a) => ({
    [`&${e.componentCls}-variant-solid`]: Object.assign(
      { color: n, background: t },
      mc(e, o, a)
    ),
  }),
  gc = (e, n, t, o, a) => ({
    [`&${e.componentCls}-variant-outlined, &${e.componentCls}-variant-dashed`]:
      Object.assign({ borderColor: n, background: t }, mc(e, o, a)),
  }),
  yc = (e) => ({
    [`&${e.componentCls}-variant-dashed`]: { borderStyle: "dashed" },
  }),
  Sc = (e, n, t, o) => ({
    [`&${e.componentCls}-variant-filled`]: Object.assign(
      { boxShadow: "none", background: n },
      mc(e, t, o)
    ),
  }),
  cr = (e, n, t, o, a) => ({
    [`&${e.componentCls}-variant-${t}`]: Object.assign(
      { color: n, boxShadow: "none" },
      mc(e, o, a, t)
    ),
  }),
  KP = (e) => {
    const { componentCls: n } = e;
    return Ip.reduce((t, o) => {
      const a = e[`${o}6`],
        s = e[`${o}1`],
        c = e[`${o}5`],
        f = e[`${o}2`],
        p = e[`${o}3`],
        h = e[`${o}7`];
      return Object.assign(Object.assign({}, t), {
        [`&${n}-color-${o}`]: Object.assign(
          Object.assign(
            Object.assign(
              Object.assign(
                Object.assign(
                  Object.assign(
                    { color: a, boxShadow: e[`${o}ShadowColor`] },
                    vc(
                      e,
                      e.colorTextLightSolid,
                      a,
                      { background: c },
                      { background: h }
                    )
                  ),
                  gc(
                    e,
                    a,
                    e.colorBgContainer,
                    {
                      color: c,
                      borderColor: c,
                      background: e.colorBgContainer,
                    },
                    { color: h, borderColor: h, background: e.colorBgContainer }
                  )
                ),
                yc(e)
              ),
              Sc(e, s, { background: f }, { background: p })
            ),
            cr(e, a, "link", { color: c }, { color: h })
          ),
          cr(
            e,
            a,
            "text",
            { color: c, background: s },
            { color: h, background: p }
          )
        ),
      });
    }, {});
  },
  QP = (e) =>
    Object.assign(
      Object.assign(
        Object.assign(
          Object.assign(
            Object.assign(
              { color: e.defaultColor, boxShadow: e.defaultShadow },
              vc(
                e,
                e.solidTextColor,
                e.colorBgSolid,
                { color: e.solidTextColor, background: e.colorBgSolidHover },
                { color: e.solidTextColor, background: e.colorBgSolidActive }
              )
            ),
            yc(e)
          ),
          Sc(
            e,
            e.colorFillTertiary,
            { background: e.colorFillSecondary },
            { background: e.colorFill }
          )
        ),
        pc(
          e.componentCls,
          e.ghostBg,
          e.defaultGhostColor,
          e.defaultGhostBorderColor,
          e.colorTextDisabled,
          e.colorBorder
        )
      ),
      cr(
        e,
        e.textTextColor,
        "link",
        { color: e.colorLinkHover, background: e.linkHoverBg },
        { color: e.colorLinkActive }
      )
    ),
  ZP = (e) =>
    Object.assign(
      Object.assign(
        Object.assign(
          Object.assign(
            Object.assign(
              Object.assign(
                { color: e.colorPrimary, boxShadow: e.primaryShadow },
                gc(
                  e,
                  e.colorPrimary,
                  e.colorBgContainer,
                  {
                    color: e.colorPrimaryTextHover,
                    borderColor: e.colorPrimaryHover,
                    background: e.colorBgContainer,
                  },
                  {
                    color: e.colorPrimaryTextActive,
                    borderColor: e.colorPrimaryActive,
                    background: e.colorBgContainer,
                  }
                )
              ),
              yc(e)
            ),
            Sc(
              e,
              e.colorPrimaryBg,
              { background: e.colorPrimaryBgHover },
              { background: e.colorPrimaryBorder }
            )
          ),
          cr(
            e,
            e.colorPrimaryText,
            "text",
            { color: e.colorPrimaryTextHover, background: e.colorPrimaryBg },
            {
              color: e.colorPrimaryTextActive,
              background: e.colorPrimaryBorder,
            }
          )
        ),
        cr(
          e,
          e.colorPrimaryText,
          "link",
          { color: e.colorPrimaryTextHover, background: e.linkHoverBg },
          { color: e.colorPrimaryTextActive }
        )
      ),
      pc(
        e.componentCls,
        e.ghostBg,
        e.colorPrimary,
        e.colorPrimary,
        e.colorTextDisabled,
        e.colorBorder,
        { color: e.colorPrimaryHover, borderColor: e.colorPrimaryHover },
        { color: e.colorPrimaryActive, borderColor: e.colorPrimaryActive }
      )
    ),
  XP = (e) =>
    Object.assign(
      Object.assign(
        Object.assign(
          Object.assign(
            Object.assign(
              Object.assign(
                Object.assign(
                  { color: e.colorError, boxShadow: e.dangerShadow },
                  vc(
                    e,
                    e.dangerColor,
                    e.colorError,
                    { background: e.colorErrorHover },
                    { background: e.colorErrorActive }
                  )
                ),
                gc(
                  e,
                  e.colorError,
                  e.colorBgContainer,
                  {
                    color: e.colorErrorHover,
                    borderColor: e.colorErrorBorderHover,
                  },
                  { color: e.colorErrorActive, borderColor: e.colorErrorActive }
                )
              ),
              yc(e)
            ),
            Sc(
              e,
              e.colorErrorBg,
              { background: e.colorErrorBgFilledHover },
              { background: e.colorErrorBgActive }
            )
          ),
          cr(
            e,
            e.colorError,
            "text",
            { color: e.colorErrorHover, background: e.colorErrorBg },
            { color: e.colorErrorHover, background: e.colorErrorBgActive }
          )
        ),
        cr(
          e,
          e.colorError,
          "link",
          { color: e.colorErrorHover },
          { color: e.colorErrorActive }
        )
      ),
      pc(
        e.componentCls,
        e.ghostBg,
        e.colorError,
        e.colorError,
        e.colorTextDisabled,
        e.colorBorder,
        { color: e.colorErrorHover, borderColor: e.colorErrorHover },
        { color: e.colorErrorActive, borderColor: e.colorErrorActive }
      )
    ),
  YP = (e) =>
    Object.assign(
      Object.assign(
        {},
        cr(
          e,
          e.colorLink,
          "link",
          { color: e.colorLinkHover },
          { color: e.colorLinkActive }
        )
      ),
      pc(
        e.componentCls,
        e.ghostBg,
        e.colorInfo,
        e.colorInfo,
        e.colorTextDisabled,
        e.colorBorder,
        { color: e.colorInfoHover, borderColor: e.colorInfoHover },
        { color: e.colorInfoActive, borderColor: e.colorInfoActive }
      )
    ),
  JP = (e) => {
    const { componentCls: n } = e;
    return Object.assign(
      {
        [`${n}-color-default`]: QP(e),
        [`${n}-color-primary`]: ZP(e),
        [`${n}-color-dangerous`]: XP(e),
        [`${n}-color-link`]: YP(e),
      },
      KP(e)
    );
  },
  ek = (e) =>
    Object.assign(
      Object.assign(
        Object.assign(
          Object.assign(
            {},
            gc(
              e,
              e.defaultBorderColor,
              e.defaultBg,
              {
                color: e.defaultHoverColor,
                borderColor: e.defaultHoverBorderColor,
                background: e.defaultHoverBg,
              },
              {
                color: e.defaultActiveColor,
                borderColor: e.defaultActiveBorderColor,
                background: e.defaultActiveBg,
              }
            )
          ),
          cr(
            e,
            e.textTextColor,
            "text",
            { color: e.textTextHoverColor, background: e.textHoverBg },
            { color: e.textTextActiveColor, background: e.colorBgTextActive }
          )
        ),
        vc(
          e,
          e.primaryColor,
          e.colorPrimary,
          { background: e.colorPrimaryHover, color: e.primaryColor },
          { background: e.colorPrimaryActive, color: e.primaryColor }
        )
      ),
      cr(
        e,
        e.colorLink,
        "link",
        { color: e.colorLinkHover, background: e.linkHoverBg },
        { color: e.colorLinkActive }
      )
    ),
  Lp = function (e) {
    let n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : "";
    const {
      componentCls: t,
      controlHeight: o,
      fontSize: a,
      borderRadius: s,
      buttonPaddingHorizontal: c,
      iconCls: f,
      buttonPaddingVertical: p,
      buttonIconOnlyFontSize: h,
    } = e;
    return [
      {
        [n]: {
          fontSize: a,
          height: o,
          padding: `${$e(p)} ${$e(c)}`,
          borderRadius: s,
          [`&${t}-icon-only`]: { width: o, [f]: { fontSize: h } },
        },
      },
      { [`${t}${t}-circle${n}`]: VP(e) },
      { [`${t}${t}-round${n}`]: UP(e) },
    ];
  },
  tk = (e) => {
    const n = fr(e, { fontSize: e.contentFontSize });
    return Lp(n, e.componentCls);
  },
  nk = (e) => {
    const n = fr(e, {
      controlHeight: e.controlHeightSM,
      fontSize: e.contentFontSizeSM,
      padding: e.paddingXS,
      buttonPaddingHorizontal: e.paddingInlineSM,
      buttonPaddingVertical: 0,
      borderRadius: e.borderRadiusSM,
      buttonIconOnlyFontSize: e.onlyIconSizeSM,
    });
    return Lp(n, `${e.componentCls}-sm`);
  },
  rk = (e) => {
    const n = fr(e, {
      controlHeight: e.controlHeightLG,
      fontSize: e.contentFontSizeLG,
      buttonPaddingHorizontal: e.paddingInlineLG,
      buttonPaddingVertical: 0,
      borderRadius: e.borderRadiusLG,
      buttonIconOnlyFontSize: e.onlyIconSizeLG,
    });
    return Lp(n, `${e.componentCls}-lg`);
  },
  ik = (e) => {
    const { componentCls: n } = e;
    return { [n]: { [`&${n}-block`]: { width: "100%" } } };
  },
  ok = ua(
    "Button",
    (e) => {
      const n = fw(e);
      return [BP(n), tk(n), nk(n), rk(n), ik(n), JP(n), ek(n), vP(n)];
    },
    dw,
    {
      unitless: {
        fontWeight: !0,
        contentLineHeight: !0,
        contentLineHeightSM: !0,
        contentLineHeightLG: !0,
      },
    }
  );
function ak(e, n, t) {
  const { focusElCls: o, focus: a, borderElCls: s } = t,
    c = s ? "> *" : "",
    f = ["hover", a ? "focus" : null, "active"]
      .filter(Boolean)
      .map((p) => `&:${p} ${c}`)
      .join(",");
  return {
    [`&-item:not(${n}-last-item)`]: {
      marginInlineEnd: e.calc(e.lineWidth).mul(-1).equal(),
    },
    "&-item": Object.assign(
      Object.assign(
        { [f]: { zIndex: 2 } },
        o ? { [`&${o}`]: { zIndex: 2 } } : {}
      ),
      { [`&[disabled] ${c}`]: { zIndex: 0 } }
    ),
  };
}
function lk(e, n, t) {
  const { borderElCls: o } = t,
    a = o ? `> ${o}` : "";
  return {
    [`&-item:not(${n}-first-item):not(${n}-last-item) ${a}`]: {
      borderRadius: 0,
    },
    [`&-item:not(${n}-last-item)${n}-first-item`]: {
      [`& ${a}, &${e}-sm ${a}, &${e}-lg ${a}`]: {
        borderStartEndRadius: 0,
        borderEndEndRadius: 0,
      },
    },
    [`&-item:not(${n}-first-item)${n}-last-item`]: {
      [`& ${a}, &${e}-sm ${a}, &${e}-lg ${a}`]: {
        borderStartStartRadius: 0,
        borderEndStartRadius: 0,
      },
    },
  };
}
function sk(e) {
  let n =
    arguments.length > 1 && arguments[1] !== void 0
      ? arguments[1]
      : { focus: !0 };
  const { componentCls: t } = e,
    o = `${t}-compact`;
  return { [o]: Object.assign(Object.assign({}, ak(e, o, n)), lk(t, o, n)) };
}
function uk(e, n) {
  return {
    [`&-item:not(${n}-last-item)`]: {
      marginBottom: e.calc(e.lineWidth).mul(-1).equal(),
    },
    "&-item": {
      "&:hover,&:focus,&:active": { zIndex: 2 },
      "&[disabled]": { zIndex: 0 },
    },
  };
}
function ck(e, n) {
  return {
    [`&-item:not(${n}-first-item):not(${n}-last-item)`]: { borderRadius: 0 },
    [`&-item${n}-first-item:not(${n}-last-item)`]: {
      [`&, &${e}-sm, &${e}-lg`]: {
        borderEndEndRadius: 0,
        borderEndStartRadius: 0,
      },
    },
    [`&-item${n}-last-item:not(${n}-first-item)`]: {
      [`&, &${e}-sm, &${e}-lg`]: {
        borderStartStartRadius: 0,
        borderStartEndRadius: 0,
      },
    },
  };
}
function fk(e) {
  const n = `${e.componentCls}-compact-vertical`;
  return {
    [n]: Object.assign(Object.assign({}, uk(e, n)), ck(e.componentCls, n)),
  };
}
const dk = (e) => {
    const { componentCls: n, colorPrimaryHover: t, lineWidth: o, calc: a } = e,
      s = a(o).mul(-1).equal(),
      c = (f) => {
        const p = `${n}-compact${
          f ? "-vertical" : ""
        }-item${n}-primary:not([disabled])`;
        return {
          [`${p} + ${p}::before`]: {
            position: "absolute",
            top: f ? s : 0,
            insetInlineStart: f ? 0 : s,
            backgroundColor: t,
            content: '""',
            width: f ? "100%" : o,
            height: f ? o : "100%",
          },
        };
      };
    return Object.assign(Object.assign({}, c()), c(!0));
  },
  hk = Mp(
    ["Button", "compact"],
    (e) => {
      const n = fw(e);
      return [sk(n), fk(n), dk(n)];
    },
    dw
  );
var pk = function (e, n) {
  var t = {};
  for (var o in e)
    Object.prototype.hasOwnProperty.call(e, o) &&
      n.indexOf(o) < 0 &&
      (t[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var a = 0, o = Object.getOwnPropertySymbols(e); a < o.length; a++)
      n.indexOf(o[a]) < 0 &&
        Object.prototype.propertyIsEnumerable.call(e, o[a]) &&
        (t[o[a]] = e[o[a]]);
  return t;
};
function mk(e) {
  if (typeof e == "object" && e) {
    let n = e == null ? void 0 : e.delay;
    return (
      (n = !Number.isNaN(n) && typeof n == "number" ? n : 0),
      { loading: n <= 0, delay: n }
    );
  }
  return { loading: !!e, delay: 0 };
}
const vk = {
    default: ["default", "outlined"],
    primary: ["primary", "solid"],
    dashed: ["default", "dashed"],
    link: ["link", "link"],
    text: ["default", "text"],
  },
  gk = ne.forwardRef((e, n) => {
    var t, o;
    const {
        loading: a = !1,
        prefixCls: s,
        color: c,
        variant: f,
        type: p,
        danger: h = !1,
        shape: m = "default",
        size: S,
        styles: g,
        disabled: x,
        className: _,
        rootClassName: C,
        children: y,
        icon: O,
        iconPosition: E = "start",
        ghost: k = !1,
        block: P = !1,
        htmlType: T = "button",
        classNames: N,
        style: R = {},
        autoInsertSpace: M,
        autoFocus: I,
      } = e,
      L = pk(e, [
        "loading",
        "prefixCls",
        "color",
        "variant",
        "type",
        "danger",
        "shape",
        "size",
        "styles",
        "disabled",
        "className",
        "rootClassName",
        "children",
        "icon",
        "iconPosition",
        "ghost",
        "block",
        "htmlType",
        "classNames",
        "style",
        "autoInsertSpace",
        "autoFocus",
      ]),
      V = p || "default",
      [ee, Y] = w.useMemo(() => {
        if (c && f) return [c, f];
        const dt = vk[V] || [];
        return h ? ["danger", dt[1]] : dt;
      }, [p, c, f, h]),
      le = ee === "danger" ? "dangerous" : ee,
      {
        getPrefixCls: B,
        direction: D,
        autoInsertSpace: j,
        className: Q,
        style: G,
        classNames: $,
        styles: H,
      } = bS("button"),
      se = (t = M ?? j) !== null && t !== void 0 ? t : !0,
      X = B("btn", s),
      [ie, fe, ce] = ok(X),
      Se = w.useContext(Vu),
      we = x ?? Se,
      Re = w.useContext(sw),
      Ue = w.useMemo(() => mk(a), [a]),
      [Ae, Ge] = w.useState(Ue.loading),
      [et, Le] = w.useState(!1),
      We = w.useRef(null),
      Gt = wp(n, We),
      Kt = w.Children.count(y) === 1 && !O && !Ad(Y),
      It = w.useRef(!0);
    ne.useEffect(
      () => (
        (It.current = !1),
        () => {
          It.current = !0;
        }
      ),
      []
    ),
      w.useEffect(() => {
        let dt = null;
        Ue.delay > 0
          ? (dt = setTimeout(() => {
              (dt = null), Ge(!0);
            }, Ue.delay))
          : Ge(Ue.loading);
        function Dt() {
          dt && (clearTimeout(dt), (dt = null));
        }
        return Dt;
      }, [Ue]),
      w.useEffect(() => {
        if (!We.current || !se) return;
        const dt = We.current.textContent || "";
        Kt && Kh(dt) ? et || Le(!0) : et && Le(!1);
      }),
      w.useEffect(() => {
        I && We.current && We.current.focus();
      }, []);
    const bt = ne.useCallback(
        (dt) => {
          var Dt;
          if (Ae || we) {
            dt.preventDefault();
            return;
          }
          (Dt = e.onClick) === null ||
            Dt === void 0 ||
            Dt.call(e, ("href" in e, dt));
        },
        [e.onClick, Ae, we]
      ),
      { compactSize: De, compactItemClassnames: Ve } = uP(X, D),
      vt = { large: "lg", small: "sm", middle: void 0 },
      Pt = sP((dt) => {
        var Dt, mr;
        return (mr = (Dt = S ?? De) !== null && Dt !== void 0 ? Dt : Re) !==
          null && mr !== void 0
          ? mr
          : dt;
      }),
      ft = Pt && (o = vt[Pt]) !== null && o !== void 0 ? o : "",
      Nr = Ae ? "loading" : O,
      hr = hc(L, ["navigate"]),
      pr = be(
        X,
        fe,
        ce,
        {
          [`${X}-${m}`]: m !== "default" && m,
          [`${X}-${V}`]: V,
          [`${X}-dangerous`]: h,
          [`${X}-color-${le}`]: le,
          [`${X}-variant-${Y}`]: Y,
          [`${X}-${ft}`]: ft,
          [`${X}-icon-only`]: !y && y !== 0 && !!Nr,
          [`${X}-background-ghost`]: k && !Ad(Y),
          [`${X}-loading`]: Ae,
          [`${X}-two-chinese-chars`]: et && se && !Ae,
          [`${X}-block`]: P,
          [`${X}-rtl`]: D === "rtl",
          [`${X}-icon-end`]: E === "end",
        },
        Ve,
        _,
        C,
        Q
      ),
      Si = Object.assign(Object.assign({}, G), R),
      Gn = be(N == null ? void 0 : N.icon, $.icon),
      Kn = Object.assign(
        Object.assign({}, (g == null ? void 0 : g.icon) || {}),
        H.icon || {}
      ),
      io =
        O && !Ae
          ? ne.createElement(Qh, { prefixCls: X, className: Gn, style: Kn }, O)
          : a && typeof a == "object" && a.icon
          ? ne.createElement(
              Qh,
              { prefixCls: X, className: Gn, style: Kn },
              a.icon
            )
          : ne.createElement(mP, {
              existIcon: !!O,
              prefixCls: X,
              loading: Ae,
              mount: It.current,
            }),
      wi = y || y === 0 ? pP(y, Kt && se) : null;
    if (hr.href !== void 0)
      return ie(
        ne.createElement(
          "a",
          Object.assign({}, hr, {
            className: be(pr, { [`${X}-disabled`]: we }),
            href: we ? void 0 : hr.href,
            style: Si,
            onClick: bt,
            ref: Gt,
            tabIndex: we ? -1 : 0,
          }),
          io,
          wi
        )
      );
    let Mr = ne.createElement(
      "button",
      Object.assign({}, L, {
        type: T,
        className: pr,
        style: Si,
        onClick: bt,
        disabled: we,
        ref: Gt,
      }),
      io,
      wi,
      Ve && ne.createElement(hk, { prefixCls: X })
    );
    return (
      Ad(Y) ||
        (Mr = ne.createElement(lP, { component: "Button", disabled: Ae }, Mr)),
      ie(Mr)
    );
  }),
  Gl = gk;
Gl.Group = dP;
Gl.__ANT_BUTTON = !0;
function Dd(e) {
  return !!(e != null && e.then);
}
const pw = (e) => {
    const {
        type: n,
        children: t,
        prefixCls: o,
        buttonProps: a,
        close: s,
        autoFocus: c,
        emitEvent: f,
        isSilent: p,
        quitOnNullishReturnValue: h,
        actionFn: m,
      } = e,
      S = w.useRef(!1),
      g = w.useRef(null),
      [x, _] = Uu(!1),
      C = function () {
        s == null || s.apply(void 0, arguments);
      };
    w.useEffect(() => {
      let E = null;
      return (
        c &&
          (E = setTimeout(() => {
            var k;
            (k = g.current) === null ||
              k === void 0 ||
              k.focus({ preventScroll: !0 });
          })),
        () => {
          E && clearTimeout(E);
        }
      );
    }, []);
    const y = (E) => {
        Dd(E) &&
          (_(!0),
          E.then(
            function () {
              _(!1, !0), C.apply(void 0, arguments), (S.current = !1);
            },
            (k) => {
              if ((_(!1, !0), (S.current = !1), !(p != null && p())))
                return Promise.reject(k);
            }
          ));
      },
      O = (E) => {
        if (S.current) return;
        if (((S.current = !0), !m)) {
          C();
          return;
        }
        let k;
        if (f) {
          if (((k = m(E)), h && !Dd(k))) {
            (S.current = !1), C(E);
            return;
          }
        } else if (m.length) (k = m(s)), (S.current = !1);
        else if (((k = m()), !Dd(k))) {
          C();
          return;
        }
        y(k);
      };
    return w.createElement(
      Gl,
      Object.assign({}, uw(n), { onClick: O, loading: x, prefixCls: o }, a, {
        ref: g,
      }),
      t
    );
  },
  Kl = ne.createContext({}),
  { Provider: mw } = Kl,
  q0 = () => {
    const {
      autoFocusButton: e,
      cancelButtonProps: n,
      cancelTextLocale: t,
      isSilent: o,
      mergedOkCancel: a,
      rootPrefixCls: s,
      close: c,
      onCancel: f,
      onConfirm: p,
    } = w.useContext(Kl);
    return a
      ? ne.createElement(
          pw,
          {
            isSilent: o,
            actionFn: f,
            close: function () {
              c == null || c.apply(void 0, arguments), p == null || p(!1);
            },
            autoFocus: e === "cancel",
            buttonProps: n,
            prefixCls: `${s}-btn`,
          },
          t
        )
      : null;
  },
  G0 = () => {
    const {
      autoFocusButton: e,
      close: n,
      isSilent: t,
      okButtonProps: o,
      rootPrefixCls: a,
      okTextLocale: s,
      okType: c,
      onConfirm: f,
      onOk: p,
    } = w.useContext(Kl);
    return ne.createElement(
      pw,
      {
        isSilent: t,
        type: c || "primary",
        actionFn: p,
        close: function () {
          n == null || n.apply(void 0, arguments), f == null || f(!0);
        },
        autoFocus: e === "ok",
        buttonProps: o,
        prefixCls: `${a}-btn`,
      },
      s
    );
  };
var vw = w.createContext(null),
  K0 = [];
function yk(e, n) {
  var t = w.useState(function () {
      if (!nn()) return null;
      var _ = document.createElement("div");
      return _;
    }),
    o = me(t, 1),
    a = o[0],
    s = w.useRef(!1),
    c = w.useContext(vw),
    f = w.useState(K0),
    p = me(f, 2),
    h = p[0],
    m = p[1],
    S =
      c ||
      (s.current
        ? void 0
        : function (_) {
            m(function (C) {
              var y = [_].concat(ge(C));
              return y;
            });
          });
  function g() {
    a.parentElement || document.body.appendChild(a), (s.current = !0);
  }
  function x() {
    var _;
    (_ = a.parentElement) === null || _ === void 0 || _.removeChild(a),
      (s.current = !1);
  }
  return (
    Du(
      function () {
        return e ? (c ? c(g) : g()) : x(), x;
      },
      [e]
    ),
    Du(
      function () {
        h.length &&
          (h.forEach(function (_) {
            return _();
          }),
          m(K0));
      },
      [h]
    ),
    [a, S]
  );
}
function Sk(e) {
  var n = "rc-scrollbar-measure-".concat(
      Math.random().toString(36).substring(7)
    ),
    t = document.createElement("div");
  t.id = n;
  var o = t.style;
  (o.position = "absolute"),
    (o.left = "0"),
    (o.top = "0"),
    (o.width = "100px"),
    (o.height = "100px"),
    (o.overflow = "scroll");
  var a, s;
  if (e) {
    var c = getComputedStyle(e);
    (o.scrollbarColor = c.scrollbarColor),
      (o.scrollbarWidth = c.scrollbarWidth);
    var f = getComputedStyle(e, "::-webkit-scrollbar"),
      p = parseInt(f.width, 10),
      h = parseInt(f.height, 10);
    try {
      var m = p ? "width: ".concat(f.width, ";") : "",
        S = h ? "height: ".concat(f.height, ";") : "";
      Rr(
        `
#`
          .concat(
            n,
            `::-webkit-scrollbar {
`
          )
          .concat(
            m,
            `
`
          )
          .concat(
            S,
            `
}`
          ),
        n
      );
    } catch (_) {
      console.error(_), (a = p), (s = h);
    }
  }
  document.body.appendChild(t);
  var g = e && a && !isNaN(a) ? a : t.offsetWidth - t.clientWidth,
    x = e && s && !isNaN(s) ? s : t.offsetHeight - t.clientHeight;
  return document.body.removeChild(t), El(n), { width: g, height: x };
}
function wk(e) {
  return typeof document > "u" || !e || !(e instanceof Element)
    ? { width: 0, height: 0 }
    : Sk(e);
}
function bk() {
  return (
    document.body.scrollHeight >
      (window.innerHeight || document.documentElement.clientHeight) &&
    window.innerWidth > document.body.offsetWidth
  );
}
var Ck = "rc-util-locker-".concat(Date.now()),
  Q0 = 0;
function _k(e) {
  var n = !!e,
    t = w.useState(function () {
      return (Q0 += 1), "".concat(Ck, "_").concat(Q0);
    }),
    o = me(t, 1),
    a = o[0];
  Du(
    function () {
      if (n) {
        var s = wk(document.body).width,
          c = bk();
        Rr(
          `
html body {
  overflow-y: hidden;
  `.concat(
            c ? "width: calc(100% - ".concat(s, "px);") : "",
            `
}`
          ),
          a
        );
      } else El(a);
      return function () {
        El(a);
      };
    },
    [n, a]
  );
}
var xk = !1;
function Ek(e) {
  return xk;
}
var Z0 = function (n) {
    return n === !1
      ? !1
      : !nn() || !n
      ? null
      : typeof n == "string"
      ? document.querySelector(n)
      : typeof n == "function"
      ? n()
      : n;
  },
  Ok = w.forwardRef(function (e, n) {
    var t = e.open,
      o = e.autoLock,
      a = e.getContainer;
    e.debug;
    var s = e.autoDestroy,
      c = s === void 0 ? !0 : s,
      f = e.children,
      p = w.useState(t),
      h = me(p, 2),
      m = h[0],
      S = h[1],
      g = m || t;
    w.useEffect(
      function () {
        (c || t) && S(t);
      },
      [t, c]
    );
    var x = w.useState(function () {
        return Z0(a);
      }),
      _ = me(x, 2),
      C = _[0],
      y = _[1];
    w.useEffect(function () {
      var V = Z0(a);
      y(V ?? null);
    });
    var O = yk(g && !C),
      E = me(O, 2),
      k = E[0],
      P = E[1],
      T = C ?? k;
    _k(o && t && nn() && (T === k || T === document.body));
    var N = null;
    if (f && bp(f) && n) {
      var R = f;
      N = R.ref;
    }
    var M = wp(N, n);
    if (!g || !nn() || C === void 0) return null;
    var I = T === !1 || Ek(),
      L = f;
    return (
      n && (L = w.cloneElement(f, { ref: M })),
      w.createElement(vw.Provider, { value: P }, I ? L : ic.createPortal(L, T))
    );
  }),
  gw = w.createContext({});
function Pk() {
  var e = Z({}, nc);
  return e.useId;
}
var X0 = 0,
  Y0 = Pk();
const kk = Y0
  ? function (n) {
      var t = Y0();
      return n || t;
    }
  : function (n) {
      var t = w.useState("ssr-id"),
        o = me(t, 2),
        a = o[0],
        s = o[1];
      return (
        w.useEffect(function () {
          var c = X0;
          (X0 += 1), s("rc_unique_".concat(c));
        }, []),
        n || a
      );
    };
function J0(e, n, t) {
  var o = n;
  return !o && t && (o = "".concat(e, "-").concat(t)), o;
}
function ey(e, n) {
  var t = e["page".concat(n ? "Y" : "X", "Offset")],
    o = "scroll".concat(n ? "Top" : "Left");
  if (typeof t != "number") {
    var a = e.document;
    (t = a.documentElement[o]), typeof t != "number" && (t = a.body[o]);
  }
  return t;
}
function $k(e) {
  var n = e.getBoundingClientRect(),
    t = { left: n.left, top: n.top },
    o = e.ownerDocument,
    a = o.defaultView || o.parentWindow;
  return (t.left += ey(a)), (t.top += ey(a, !0)), t;
}
const Tk = w.memo(
  function (e) {
    var n = e.children;
    return n;
  },
  function (e, n) {
    var t = n.shouldUpdate;
    return !t;
  }
);
var Rk = { width: 0, height: 0, overflow: "hidden", outline: "none" },
  Fk = { outline: "none" },
  yw = ne.forwardRef(function (e, n) {
    var t = e.prefixCls,
      o = e.className,
      a = e.style,
      s = e.title,
      c = e.ariaId,
      f = e.footer,
      p = e.closable,
      h = e.closeIcon,
      m = e.onClose,
      S = e.children,
      g = e.bodyStyle,
      x = e.bodyProps,
      _ = e.modalRender,
      C = e.onMouseDown,
      y = e.onMouseUp,
      O = e.holderRef,
      E = e.visible,
      k = e.forceRender,
      P = e.width,
      T = e.height,
      N = e.classNames,
      R = e.styles,
      M = ne.useContext(gw),
      I = M.panel,
      L = wp(O, I),
      V = w.useRef(),
      ee = w.useRef();
    ne.useImperativeHandle(n, function () {
      return {
        focus: function () {
          var H;
          (H = V.current) === null ||
            H === void 0 ||
            H.focus({ preventScroll: !0 });
        },
        changeActive: function (H) {
          var se = document,
            X = se.activeElement;
          H && X === ee.current
            ? V.current.focus({ preventScroll: !0 })
            : !H && X === V.current && ee.current.focus({ preventScroll: !0 });
        },
      };
    });
    var Y = {};
    P !== void 0 && (Y.width = P), T !== void 0 && (Y.height = T);
    var J = f
        ? ne.createElement(
            "div",
            {
              className: be(
                "".concat(t, "-footer"),
                N == null ? void 0 : N.footer
              ),
              style: Z({}, R == null ? void 0 : R.footer),
            },
            f
          )
        : null,
      le = s
        ? ne.createElement(
            "div",
            {
              className: be(
                "".concat(t, "-header"),
                N == null ? void 0 : N.header
              ),
              style: Z({}, R == null ? void 0 : R.header),
            },
            ne.createElement(
              "div",
              { className: "".concat(t, "-title"), id: c },
              s
            )
          )
        : null,
      B = w.useMemo(
        function () {
          return xe(p) === "object" && p !== null
            ? p
            : p
            ? {
                closeIcon:
                  h ??
                  ne.createElement("span", {
                    className: "".concat(t, "-close-x"),
                  }),
              }
            : {};
        },
        [p, h, t]
      ),
      D = cc(B, !0),
      j = xe(p) === "object" && p.disabled,
      Q = p
        ? ne.createElement(
            "button",
            Ze({ type: "button", onClick: m, "aria-label": "Close" }, D, {
              className: "".concat(t, "-close"),
              disabled: j,
            }),
            B.closeIcon
          )
        : null,
      G = ne.createElement(
        "div",
        {
          className: be(
            "".concat(t, "-content"),
            N == null ? void 0 : N.content
          ),
          style: R == null ? void 0 : R.content,
        },
        Q,
        le,
        ne.createElement(
          "div",
          Ze(
            {
              className: be("".concat(t, "-body"), N == null ? void 0 : N.body),
              style: Z(Z({}, g), R == null ? void 0 : R.body),
            },
            x
          ),
          S
        ),
        J
      );
    return ne.createElement(
      "div",
      {
        key: "dialog-element",
        role: "dialog",
        "aria-labelledby": s ? c : null,
        "aria-modal": "true",
        ref: L,
        style: Z(Z({}, a), Y),
        className: be(t, o),
        onMouseDown: C,
        onMouseUp: y,
      },
      ne.createElement(
        "div",
        { ref: V, tabIndex: 0, style: Fk },
        ne.createElement(Tk, { shouldUpdate: E || k }, _ ? _(G) : G)
      ),
      ne.createElement("div", { tabIndex: 0, ref: ee, style: Rk })
    );
  }),
  Sw = w.forwardRef(function (e, n) {
    var t = e.prefixCls,
      o = e.title,
      a = e.style,
      s = e.className,
      c = e.visible,
      f = e.forceRender,
      p = e.destroyOnClose,
      h = e.motionName,
      m = e.ariaId,
      S = e.onVisibleChanged,
      g = e.mousePosition,
      x = w.useRef(),
      _ = w.useState(),
      C = me(_, 2),
      y = C[0],
      O = C[1],
      E = {};
    y && (E.transformOrigin = y);
    function k() {
      var P = $k(x.current);
      O(
        g && (g.x || g.y)
          ? "".concat(g.x - P.left, "px ").concat(g.y - P.top, "px")
          : ""
      );
    }
    return w.createElement(
      Wl,
      {
        visible: c,
        onVisibleChanged: S,
        onAppearPrepare: k,
        onEnterPrepare: k,
        forceRender: f,
        motionName: h,
        removeOnLeave: p,
        ref: x,
      },
      function (P, T) {
        var N = P.className,
          R = P.style;
        return w.createElement(
          yw,
          Ze({}, e, {
            ref: n,
            title: o,
            ariaId: m,
            prefixCls: t,
            holderRef: T,
            style: Z(Z(Z({}, R), a), E),
            className: be(s, N),
          })
        );
      }
    );
  });
Sw.displayName = "Content";
var Ik = function (n) {
    var t = n.prefixCls,
      o = n.style,
      a = n.visible,
      s = n.maskProps,
      c = n.motionName,
      f = n.className;
    return w.createElement(
      Wl,
      {
        key: "mask",
        visible: a,
        motionName: c,
        leavedClassName: "".concat(t, "-mask-hidden"),
      },
      function (p, h) {
        var m = p.className,
          S = p.style;
        return w.createElement(
          "div",
          Ze(
            {
              ref: h,
              style: Z(Z({}, S), o),
              className: be("".concat(t, "-mask"), m, f),
            },
            s
          )
        );
      }
    );
  },
  Nk = function (n) {
    var t = n.prefixCls,
      o = t === void 0 ? "rc-dialog" : t,
      a = n.zIndex,
      s = n.visible,
      c = s === void 0 ? !1 : s,
      f = n.keyboard,
      p = f === void 0 ? !0 : f,
      h = n.focusTriggerAfterClose,
      m = h === void 0 ? !0 : h,
      S = n.wrapStyle,
      g = n.wrapClassName,
      x = n.wrapProps,
      _ = n.onClose,
      C = n.afterOpenChange,
      y = n.afterClose,
      O = n.transitionName,
      E = n.animation,
      k = n.closable,
      P = k === void 0 ? !0 : k,
      T = n.mask,
      N = T === void 0 ? !0 : T,
      R = n.maskTransitionName,
      M = n.maskAnimation,
      I = n.maskClosable,
      L = I === void 0 ? !0 : I,
      V = n.maskStyle,
      ee = n.maskProps,
      Y = n.rootClassName,
      J = n.classNames,
      le = n.styles,
      B = w.useRef(),
      D = w.useRef(),
      j = w.useRef(),
      Q = w.useState(c),
      G = me(Q, 2),
      $ = G[0],
      H = G[1],
      se = kk();
    function X() {
      gh(D.current, document.activeElement) ||
        (B.current = document.activeElement);
    }
    function ie() {
      if (!gh(D.current, document.activeElement)) {
        var Le;
        (Le = j.current) === null || Le === void 0 || Le.focus();
      }
    }
    function fe(Le) {
      if (Le) ie();
      else {
        if ((H(!1), N && B.current && m)) {
          try {
            B.current.focus({ preventScroll: !0 });
          } catch {}
          B.current = null;
        }
        $ && (y == null || y());
      }
      C == null || C(Le);
    }
    function ce(Le) {
      _ == null || _(Le);
    }
    var Se = w.useRef(!1),
      we = w.useRef(),
      Re = function () {
        clearTimeout(we.current), (Se.current = !0);
      },
      Ue = function () {
        we.current = setTimeout(function () {
          Se.current = !1;
        });
      },
      Ae = null;
    L &&
      (Ae = function (We) {
        Se.current ? (Se.current = !1) : D.current === We.target && ce(We);
      });
    function Ge(Le) {
      if (p && Le.keyCode === Wh.ESC) {
        Le.stopPropagation(), ce(Le);
        return;
      }
      c && Le.keyCode === Wh.TAB && j.current.changeActive(!Le.shiftKey);
    }
    w.useEffect(
      function () {
        c && (H(!0), X());
      },
      [c]
    ),
      w.useEffect(function () {
        return function () {
          clearTimeout(we.current);
        };
      }, []);
    var et = Z(
      Z(Z({ zIndex: a }, S), le == null ? void 0 : le.wrapper),
      {},
      { display: $ ? null : "none" }
    );
    return w.createElement(
      "div",
      Ze({ className: be("".concat(o, "-root"), Y) }, cc(n, { data: !0 })),
      w.createElement(Ik, {
        prefixCls: o,
        visible: N && c,
        motionName: J0(o, R, M),
        style: Z(Z({ zIndex: a }, V), le == null ? void 0 : le.mask),
        maskProps: ee,
        className: J == null ? void 0 : J.mask,
      }),
      w.createElement(
        "div",
        Ze(
          {
            tabIndex: -1,
            onKeyDown: Ge,
            className: be(
              "".concat(o, "-wrap"),
              g,
              J == null ? void 0 : J.wrapper
            ),
            ref: D,
            onClick: Ae,
            style: et,
          },
          x
        ),
        w.createElement(
          Sw,
          Ze({}, n, {
            onMouseDown: Re,
            onMouseUp: Ue,
            ref: j,
            closable: P,
            ariaId: se,
            prefixCls: o,
            visible: c && $,
            onClose: ce,
            onVisibleChanged: fe,
            motionName: J0(o, O, E),
          })
        )
      )
    );
  },
  ww = function (n) {
    var t = n.visible,
      o = n.getContainer,
      a = n.forceRender,
      s = n.destroyOnClose,
      c = s === void 0 ? !1 : s,
      f = n.afterClose,
      p = n.panelRef,
      h = w.useState(t),
      m = me(h, 2),
      S = m[0],
      g = m[1],
      x = w.useMemo(
        function () {
          return { panel: p };
        },
        [p]
      );
    return (
      w.useEffect(
        function () {
          t && g(!0);
        },
        [t]
      ),
      !a && c && !S
        ? null
        : w.createElement(
            gw.Provider,
            { value: x },
            w.createElement(
              Ok,
              {
                open: t || a || S,
                autoDestroy: !1,
                getContainer: o,
                autoLock: t || S,
              },
              w.createElement(
                Nk,
                Ze({}, n, {
                  destroyOnClose: c,
                  afterClose: function () {
                    f == null || f(), g(!1);
                  },
                })
              )
            )
          )
    );
  };
ww.displayName = "Dialog";
var Li = "RC_FORM_INTERNAL_HOOKS",
  Be = function () {
    hn(
      !1,
      "Can not find FormContext. Please make sure you wrap Field under Form."
    );
  },
  oa = w.createContext({
    getFieldValue: Be,
    getFieldsValue: Be,
    getFieldError: Be,
    getFieldWarning: Be,
    getFieldsError: Be,
    isFieldsTouched: Be,
    isFieldTouched: Be,
    isFieldValidating: Be,
    isFieldsValidating: Be,
    resetFields: Be,
    setFields: Be,
    setFieldValue: Be,
    setFieldsValue: Be,
    validateFields: Be,
    submit: Be,
    getInternalHooks: function () {
      return (
        Be(),
        {
          dispatch: Be,
          initEntityValue: Be,
          registerField: Be,
          useSubscribe: Be,
          setInitialValues: Be,
          destroyForm: Be,
          setCallbacks: Be,
          registerWatch: Be,
          getFields: Be,
          setValidateMessages: Be,
          setPreserve: Be,
          getInitialValue: Be,
        }
      );
    },
  }),
  Ku = w.createContext(null);
function Zh(e) {
  return e == null ? [] : Array.isArray(e) ? e : [e];
}
function Mk(e) {
  return e && !!e._init;
}
function Xh() {
  return {
    default: "Validation error on field %s",
    required: "%s is required",
    enum: "%s must be one of %s",
    whitespace: "%s cannot be empty",
    date: {
      format: "%s date %s is invalid for format %s",
      parse: "%s date could not be parsed, %s is invalid ",
      invalid: "%s date %s is invalid",
    },
    types: {
      string: "%s is not a %s",
      method: "%s is not a %s (function)",
      array: "%s is not an %s",
      object: "%s is not an %s",
      number: "%s is not a %s",
      date: "%s is not a %s",
      boolean: "%s is not a %s",
      integer: "%s is not an %s",
      float: "%s is not a %s",
      regexp: "%s is not a valid %s",
      email: "%s is not a valid %s",
      url: "%s is not a valid %s",
      hex: "%s is not a valid %s",
    },
    string: {
      len: "%s must be exactly %s characters",
      min: "%s must be at least %s characters",
      max: "%s cannot be longer than %s characters",
      range: "%s must be between %s and %s characters",
    },
    number: {
      len: "%s must equal %s",
      min: "%s cannot be less than %s",
      max: "%s cannot be greater than %s",
      range: "%s must be between %s and %s",
    },
    array: {
      len: "%s must be exactly %s in length",
      min: "%s cannot be less than %s in length",
      max: "%s cannot be greater than %s in length",
      range: "%s must be between %s and %s in length",
    },
    pattern: { mismatch: "%s value %s does not match pattern %s" },
    clone: function () {
      var n = JSON.parse(JSON.stringify(this));
      return (n.clone = this.clone), n;
    },
  };
}
var Yh = Xh();
function Ak(e) {
  try {
    return Function.toString.call(e).indexOf("[native code]") !== -1;
  } catch {
    return typeof e == "function";
  }
}
function jk(e, n, t) {
  if (Cp()) return Reflect.construct.apply(null, arguments);
  var o = [null];
  o.push.apply(o, n);
  var a = new (e.bind.apply(e, o))();
  return t && Cl(a, t.prototype), a;
}
function Jh(e) {
  var n = typeof Map == "function" ? new Map() : void 0;
  return (
    (Jh = function (o) {
      if (o === null || !Ak(o)) return o;
      if (typeof o != "function")
        throw new TypeError(
          "Super expression must either be null or a function"
        );
      if (n !== void 0) {
        if (n.has(o)) return n.get(o);
        n.set(o, a);
      }
      function a() {
        return jk(o, arguments, _l(this).constructor);
      }
      return (
        (a.prototype = Object.create(o.prototype, {
          constructor: {
            value: a,
            enumerable: !1,
            writable: !0,
            configurable: !0,
          },
        })),
        Cl(a, o)
      );
    }),
    Jh(e)
  );
}
var Lk = /%[sdj%]/g,
  zk = function () {};
function ep(e) {
  if (!e || !e.length) return null;
  var n = {};
  return (
    e.forEach(function (t) {
      var o = t.field;
      (n[o] = n[o] || []), n[o].push(t);
    }),
    n
  );
}
function fn(e) {
  for (
    var n = arguments.length, t = new Array(n > 1 ? n - 1 : 0), o = 1;
    o < n;
    o++
  )
    t[o - 1] = arguments[o];
  var a = 0,
    s = t.length;
  if (typeof e == "function") return e.apply(null, t);
  if (typeof e == "string") {
    var c = e.replace(Lk, function (f) {
      if (f === "%%") return "%";
      if (a >= s) return f;
      switch (f) {
        case "%s":
          return String(t[a++]);
        case "%d":
          return Number(t[a++]);
        case "%j":
          try {
            return JSON.stringify(t[a++]);
          } catch {
            return "[Circular]";
          }
          break;
        default:
          return f;
      }
    });
    return c;
  }
  return e;
}
function Dk(e) {
  return (
    e === "string" ||
    e === "url" ||
    e === "hex" ||
    e === "email" ||
    e === "date" ||
    e === "pattern"
  );
}
function wt(e, n) {
  return !!(
    e == null ||
    (n === "array" && Array.isArray(e) && !e.length) ||
    (Dk(n) && typeof e == "string" && !e)
  );
}
function Hk(e, n, t) {
  var o = [],
    a = 0,
    s = e.length;
  function c(f) {
    o.push.apply(o, ge(f || [])), a++, a === s && t(o);
  }
  e.forEach(function (f) {
    n(f, c);
  });
}
function ty(e, n, t) {
  var o = 0,
    a = e.length;
  function s(c) {
    if (c && c.length) {
      t(c);
      return;
    }
    var f = o;
    (o = o + 1), f < a ? n(e[f], s) : t([]);
  }
  s([]);
}
function Bk(e) {
  var n = [];
  return (
    Object.keys(e).forEach(function (t) {
      n.push.apply(n, ge(e[t] || []));
    }),
    n
  );
}
var ny = (function (e) {
  eo(t, e);
  var n = to(t);
  function t(o, a) {
    var s;
    return (
      Rt(this, t),
      (s = n.call(this, "Async Validation Error")),
      W(Pe(s), "errors", void 0),
      W(Pe(s), "fields", void 0),
      (s.errors = o),
      (s.fields = a),
      s
    );
  }
  return Ft(t);
})(Jh(Error));
function Vk(e, n, t, o, a) {
  if (n.first) {
    var s = new Promise(function (g, x) {
      var _ = function (O) {
          return o(O), O.length ? x(new ny(O, ep(O))) : g(a);
        },
        C = Bk(e);
      ty(C, t, _);
    });
    return (
      s.catch(function (g) {
        return g;
      }),
      s
    );
  }
  var c = n.firstFields === !0 ? Object.keys(e) : n.firstFields || [],
    f = Object.keys(e),
    p = f.length,
    h = 0,
    m = [],
    S = new Promise(function (g, x) {
      var _ = function (y) {
        if ((m.push.apply(m, y), h++, h === p))
          return o(m), m.length ? x(new ny(m, ep(m))) : g(a);
      };
      f.length || (o(m), g(a)),
        f.forEach(function (C) {
          var y = e[C];
          c.indexOf(C) !== -1 ? ty(y, t, _) : Hk(y, t, _);
        });
    });
  return (
    S.catch(function (g) {
      return g;
    }),
    S
  );
}
function Uk(e) {
  return !!(e && e.message !== void 0);
}
function Wk(e, n) {
  for (var t = e, o = 0; o < n.length; o++) {
    if (t == null) return t;
    t = t[n[o]];
  }
  return t;
}
function ry(e, n) {
  return function (t) {
    var o;
    return (
      e.fullFields
        ? (o = Wk(n, e.fullFields))
        : (o = n[t.field || e.fullField]),
      Uk(t)
        ? ((t.field = t.field || e.fullField), (t.fieldValue = o), t)
        : {
            message: typeof t == "function" ? t() : t,
            fieldValue: o,
            field: t.field || e.fullField,
          }
    );
  };
}
function iy(e, n) {
  if (n) {
    for (var t in n)
      if (n.hasOwnProperty(t)) {
        var o = n[t];
        xe(o) === "object" && xe(e[t]) === "object"
          ? (e[t] = Z(Z({}, e[t]), o))
          : (e[t] = o);
      }
  }
  return e;
}
var No = "enum",
  qk = function (n, t, o, a, s) {
    (n[No] = Array.isArray(n[No]) ? n[No] : []),
      n[No].indexOf(t) === -1 &&
        a.push(fn(s.messages[No], n.fullField, n[No].join(", ")));
  },
  Gk = function (n, t, o, a, s) {
    if (n.pattern) {
      if (n.pattern instanceof RegExp)
        (n.pattern.lastIndex = 0),
          n.pattern.test(t) ||
            a.push(fn(s.messages.pattern.mismatch, n.fullField, t, n.pattern));
      else if (typeof n.pattern == "string") {
        var c = new RegExp(n.pattern);
        c.test(t) ||
          a.push(fn(s.messages.pattern.mismatch, n.fullField, t, n.pattern));
      }
    }
  },
  Kk = function (n, t, o, a, s) {
    var c = typeof n.len == "number",
      f = typeof n.min == "number",
      p = typeof n.max == "number",
      h = /[\uD800-\uDBFF][\uDC00-\uDFFF]/g,
      m = t,
      S = null,
      g = typeof t == "number",
      x = typeof t == "string",
      _ = Array.isArray(t);
    if ((g ? (S = "number") : x ? (S = "string") : _ && (S = "array"), !S))
      return !1;
    _ && (m = t.length),
      x && (m = t.replace(h, "_").length),
      c
        ? m !== n.len && a.push(fn(s.messages[S].len, n.fullField, n.len))
        : f && !p && m < n.min
        ? a.push(fn(s.messages[S].min, n.fullField, n.min))
        : p && !f && m > n.max
        ? a.push(fn(s.messages[S].max, n.fullField, n.max))
        : f &&
          p &&
          (m < n.min || m > n.max) &&
          a.push(fn(s.messages[S].range, n.fullField, n.min, n.max));
  },
  bw = function (n, t, o, a, s, c) {
    n.required &&
      (!o.hasOwnProperty(n.field) || wt(t, c || n.type)) &&
      a.push(fn(s.messages.required, n.fullField));
  },
  bu;
const Qk = function () {
  if (bu) return bu;
  var e = "[a-fA-F\\d:]",
    n = function (N) {
      return N && N.includeBoundaries
        ? "(?:(?<=\\s|^)(?=".concat(e, ")|(?<=").concat(e, ")(?=\\s|$))")
        : "";
    },
    t =
      "(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)(?:\\.(?:25[0-5]|2[0-4]\\d|1\\d\\d|[1-9]\\d|\\d)){3}",
    o = "[a-fA-F\\d]{1,4}",
    a = [
      "(?:".concat(o, ":){7}(?:").concat(o, "|:)"),
      "(?:".concat(o, ":){6}(?:").concat(t, "|:").concat(o, "|:)"),
      "(?:".concat(o, ":){5}(?::").concat(t, "|(?::").concat(o, "){1,2}|:)"),
      "(?:"
        .concat(o, ":){4}(?:(?::")
        .concat(o, "){0,1}:")
        .concat(t, "|(?::")
        .concat(o, "){1,3}|:)"),
      "(?:"
        .concat(o, ":){3}(?:(?::")
        .concat(o, "){0,2}:")
        .concat(t, "|(?::")
        .concat(o, "){1,4}|:)"),
      "(?:"
        .concat(o, ":){2}(?:(?::")
        .concat(o, "){0,3}:")
        .concat(t, "|(?::")
        .concat(o, "){1,5}|:)"),
      "(?:"
        .concat(o, ":){1}(?:(?::")
        .concat(o, "){0,4}:")
        .concat(t, "|(?::")
        .concat(o, "){1,6}|:)"),
      "(?::(?:(?::"
        .concat(o, "){0,5}:")
        .concat(t, "|(?::")
        .concat(o, "){1,7}|:))"),
    ],
    s = "(?:%[0-9a-zA-Z]{1,})?",
    c = "(?:".concat(a.join("|"), ")").concat(s),
    f = new RegExp("(?:^".concat(t, "$)|(?:^").concat(c, "$)")),
    p = new RegExp("^".concat(t, "$")),
    h = new RegExp("^".concat(c, "$")),
    m = function (N) {
      return N && N.exact
        ? f
        : new RegExp(
            "(?:"
              .concat(n(N))
              .concat(t)
              .concat(n(N), ")|(?:")
              .concat(n(N))
              .concat(c)
              .concat(n(N), ")"),
            "g"
          );
    };
  (m.v4 = function (T) {
    return T && T.exact
      ? p
      : new RegExp("".concat(n(T)).concat(t).concat(n(T)), "g");
  }),
    (m.v6 = function (T) {
      return T && T.exact
        ? h
        : new RegExp("".concat(n(T)).concat(c).concat(n(T)), "g");
    });
  var S = "(?:(?:[a-z]+:)?//)",
    g = "(?:\\S+(?::\\S*)?@)?",
    x = m.v4().source,
    _ = m.v6().source,
    C = "(?:(?:[a-z\\u00a1-\\uffff0-9][-_]*)*[a-z\\u00a1-\\uffff0-9]+)",
    y = "(?:\\.(?:[a-z\\u00a1-\\uffff0-9]-*)*[a-z\\u00a1-\\uffff0-9]+)*",
    O = "(?:\\.(?:[a-z\\u00a1-\\uffff]{2,}))",
    E = "(?::\\d{2,5})?",
    k = '(?:[/?#][^\\s"]*)?',
    P = "(?:"
      .concat(S, "|www\\.)")
      .concat(g, "(?:localhost|")
      .concat(x, "|")
      .concat(_, "|")
      .concat(C)
      .concat(y)
      .concat(O, ")")
      .concat(E)
      .concat(k);
  return (bu = new RegExp("(?:^".concat(P, "$)"), "i")), bu;
};
var oy = {
    email:
      /^(([^<>()\[\]\\.,;:\s@"]+(\.[^<>()\[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}])|(([a-zA-Z\-0-9\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]+\.)+[a-zA-Z\u00A0-\uD7FF\uF900-\uFDCF\uFDF0-\uFFEF]{2,}))$/,
    hex: /^#?([a-f0-9]{6}|[a-f0-9]{3})$/i,
  },
  hl = {
    integer: function (n) {
      return hl.number(n) && parseInt(n, 10) === n;
    },
    float: function (n) {
      return hl.number(n) && !hl.integer(n);
    },
    array: function (n) {
      return Array.isArray(n);
    },
    regexp: function (n) {
      if (n instanceof RegExp) return !0;
      try {
        return !!new RegExp(n);
      } catch {
        return !1;
      }
    },
    date: function (n) {
      return (
        typeof n.getTime == "function" &&
        typeof n.getMonth == "function" &&
        typeof n.getYear == "function" &&
        !isNaN(n.getTime())
      );
    },
    number: function (n) {
      return isNaN(n) ? !1 : typeof n == "number";
    },
    object: function (n) {
      return xe(n) === "object" && !hl.array(n);
    },
    method: function (n) {
      return typeof n == "function";
    },
    email: function (n) {
      return typeof n == "string" && n.length <= 320 && !!n.match(oy.email);
    },
    url: function (n) {
      return typeof n == "string" && n.length <= 2048 && !!n.match(Qk());
    },
    hex: function (n) {
      return typeof n == "string" && !!n.match(oy.hex);
    },
  },
  Zk = function (n, t, o, a, s) {
    if (n.required && t === void 0) {
      bw(n, t, o, a, s);
      return;
    }
    var c = [
        "integer",
        "float",
        "array",
        "regexp",
        "object",
        "method",
        "email",
        "number",
        "date",
        "url",
        "hex",
      ],
      f = n.type;
    c.indexOf(f) > -1
      ? hl[f](t) || a.push(fn(s.messages.types[f], n.fullField, n.type))
      : f &&
        xe(t) !== n.type &&
        a.push(fn(s.messages.types[f], n.fullField, n.type));
  },
  Xk = function (n, t, o, a, s) {
    (/^\s+$/.test(t) || t === "") &&
      a.push(fn(s.messages.whitespace, n.fullField));
  };
const Te = {
  required: bw,
  whitespace: Xk,
  type: Zk,
  range: Kk,
  enum: qk,
  pattern: Gk,
};
var Yk = function (n, t, o, a, s) {
    var c = [],
      f = n.required || (!n.required && a.hasOwnProperty(n.field));
    if (f) {
      if (wt(t) && !n.required) return o();
      Te.required(n, t, a, c, s);
    }
    o(c);
  },
  Jk = function (n, t, o, a, s) {
    var c = [],
      f = n.required || (!n.required && a.hasOwnProperty(n.field));
    if (f) {
      if (t == null && !n.required) return o();
      Te.required(n, t, a, c, s, "array"),
        t != null && (Te.type(n, t, a, c, s), Te.range(n, t, a, c, s));
    }
    o(c);
  },
  e$ = function (n, t, o, a, s) {
    var c = [],
      f = n.required || (!n.required && a.hasOwnProperty(n.field));
    if (f) {
      if (wt(t) && !n.required) return o();
      Te.required(n, t, a, c, s), t !== void 0 && Te.type(n, t, a, c, s);
    }
    o(c);
  },
  t$ = function (n, t, o, a, s) {
    var c = [],
      f = n.required || (!n.required && a.hasOwnProperty(n.field));
    if (f) {
      if (wt(t, "date") && !n.required) return o();
      if ((Te.required(n, t, a, c, s), !wt(t, "date"))) {
        var p;
        t instanceof Date ? (p = t) : (p = new Date(t)),
          Te.type(n, p, a, c, s),
          p && Te.range(n, p.getTime(), a, c, s);
      }
    }
    o(c);
  },
  n$ = "enum",
  r$ = function (n, t, o, a, s) {
    var c = [],
      f = n.required || (!n.required && a.hasOwnProperty(n.field));
    if (f) {
      if (wt(t) && !n.required) return o();
      Te.required(n, t, a, c, s), t !== void 0 && Te[n$](n, t, a, c, s);
    }
    o(c);
  },
  i$ = function (n, t, o, a, s) {
    var c = [],
      f = n.required || (!n.required && a.hasOwnProperty(n.field));
    if (f) {
      if (wt(t) && !n.required) return o();
      Te.required(n, t, a, c, s),
        t !== void 0 && (Te.type(n, t, a, c, s), Te.range(n, t, a, c, s));
    }
    o(c);
  },
  o$ = function (n, t, o, a, s) {
    var c = [],
      f = n.required || (!n.required && a.hasOwnProperty(n.field));
    if (f) {
      if (wt(t) && !n.required) return o();
      Te.required(n, t, a, c, s),
        t !== void 0 && (Te.type(n, t, a, c, s), Te.range(n, t, a, c, s));
    }
    o(c);
  },
  a$ = function (n, t, o, a, s) {
    var c = [],
      f = n.required || (!n.required && a.hasOwnProperty(n.field));
    if (f) {
      if (wt(t) && !n.required) return o();
      Te.required(n, t, a, c, s), t !== void 0 && Te.type(n, t, a, c, s);
    }
    o(c);
  },
  l$ = function (n, t, o, a, s) {
    var c = [],
      f = n.required || (!n.required && a.hasOwnProperty(n.field));
    if (f) {
      if ((t === "" && (t = void 0), wt(t) && !n.required)) return o();
      Te.required(n, t, a, c, s),
        t !== void 0 && (Te.type(n, t, a, c, s), Te.range(n, t, a, c, s));
    }
    o(c);
  },
  s$ = function (n, t, o, a, s) {
    var c = [],
      f = n.required || (!n.required && a.hasOwnProperty(n.field));
    if (f) {
      if (wt(t) && !n.required) return o();
      Te.required(n, t, a, c, s), t !== void 0 && Te.type(n, t, a, c, s);
    }
    o(c);
  },
  u$ = function (n, t, o, a, s) {
    var c = [],
      f = n.required || (!n.required && a.hasOwnProperty(n.field));
    if (f) {
      if (wt(t, "string") && !n.required) return o();
      Te.required(n, t, a, c, s), wt(t, "string") || Te.pattern(n, t, a, c, s);
    }
    o(c);
  },
  c$ = function (n, t, o, a, s) {
    var c = [],
      f = n.required || (!n.required && a.hasOwnProperty(n.field));
    if (f) {
      if (wt(t) && !n.required) return o();
      Te.required(n, t, a, c, s), wt(t) || Te.type(n, t, a, c, s);
    }
    o(c);
  },
  f$ = function (n, t, o, a, s) {
    var c = [],
      f = Array.isArray(t) ? "array" : xe(t);
    Te.required(n, t, a, c, s, f), o(c);
  },
  d$ = function (n, t, o, a, s) {
    var c = [],
      f = n.required || (!n.required && a.hasOwnProperty(n.field));
    if (f) {
      if (wt(t, "string") && !n.required) return o();
      Te.required(n, t, a, c, s, "string"),
        wt(t, "string") ||
          (Te.type(n, t, a, c, s),
          Te.range(n, t, a, c, s),
          Te.pattern(n, t, a, c, s),
          n.whitespace === !0 && Te.whitespace(n, t, a, c, s));
    }
    o(c);
  },
  Hd = function (n, t, o, a, s) {
    var c = n.type,
      f = [],
      p = n.required || (!n.required && a.hasOwnProperty(n.field));
    if (p) {
      if (wt(t, c) && !n.required) return o();
      Te.required(n, t, a, f, s, c), wt(t, c) || Te.type(n, t, a, f, s);
    }
    o(f);
  };
const yl = {
  string: d$,
  method: a$,
  number: l$,
  boolean: e$,
  regexp: c$,
  integer: o$,
  float: i$,
  array: Jk,
  object: s$,
  enum: r$,
  pattern: u$,
  date: t$,
  url: Hd,
  hex: Hd,
  email: Hd,
  required: f$,
  any: Yk,
};
var Ql = (function () {
  function e(n) {
    Rt(this, e),
      W(this, "rules", null),
      W(this, "_messages", Yh),
      this.define(n);
  }
  return (
    Ft(e, [
      {
        key: "define",
        value: function (t) {
          var o = this;
          if (!t) throw new Error("Cannot configure a schema with no rules");
          if (xe(t) !== "object" || Array.isArray(t))
            throw new Error("Rules must be an object");
          (this.rules = {}),
            Object.keys(t).forEach(function (a) {
              var s = t[a];
              o.rules[a] = Array.isArray(s) ? s : [s];
            });
        },
      },
      {
        key: "messages",
        value: function (t) {
          return t && (this._messages = iy(Xh(), t)), this._messages;
        },
      },
      {
        key: "validate",
        value: function (t) {
          var o = this,
            a =
              arguments.length > 1 && arguments[1] !== void 0
                ? arguments[1]
                : {},
            s =
              arguments.length > 2 && arguments[2] !== void 0
                ? arguments[2]
                : function () {},
            c = t,
            f = a,
            p = s;
          if (
            (typeof f == "function" && ((p = f), (f = {})),
            !this.rules || Object.keys(this.rules).length === 0)
          )
            return p && p(null, c), Promise.resolve(c);
          function h(_) {
            var C = [],
              y = {};
            function O(k) {
              if (Array.isArray(k)) {
                var P;
                C = (P = C).concat.apply(P, ge(k));
              } else C.push(k);
            }
            for (var E = 0; E < _.length; E++) O(_[E]);
            C.length ? ((y = ep(C)), p(C, y)) : p(null, c);
          }
          if (f.messages) {
            var m = this.messages();
            m === Yh && (m = Xh()), iy(m, f.messages), (f.messages = m);
          } else f.messages = this.messages();
          var S = {},
            g = f.keys || Object.keys(this.rules);
          g.forEach(function (_) {
            var C = o.rules[_],
              y = c[_];
            C.forEach(function (O) {
              var E = O;
              typeof E.transform == "function" &&
                (c === t && (c = Z({}, c)),
                (y = c[_] = E.transform(y)),
                y != null &&
                  (E.type = E.type || (Array.isArray(y) ? "array" : xe(y)))),
                typeof E == "function"
                  ? (E = { validator: E })
                  : (E = Z({}, E)),
                (E.validator = o.getValidationMethod(E)),
                E.validator &&
                  ((E.field = _),
                  (E.fullField = E.fullField || _),
                  (E.type = o.getType(E)),
                  (S[_] = S[_] || []),
                  S[_].push({ rule: E, value: y, source: c, field: _ }));
            });
          });
          var x = {};
          return Vk(
            S,
            f,
            function (_, C) {
              var y = _.rule,
                O =
                  (y.type === "object" || y.type === "array") &&
                  (xe(y.fields) === "object" ||
                    xe(y.defaultField) === "object");
              (O = O && (y.required || (!y.required && _.value))),
                (y.field = _.field);
              function E(R, M) {
                return Z(
                  Z({}, M),
                  {},
                  {
                    fullField: "".concat(y.fullField, ".").concat(R),
                    fullFields: y.fullFields
                      ? [].concat(ge(y.fullFields), [R])
                      : [R],
                  }
                );
              }
              function k() {
                var R =
                    arguments.length > 0 && arguments[0] !== void 0
                      ? arguments[0]
                      : [],
                  M = Array.isArray(R) ? R : [R];
                !f.suppressWarning &&
                  M.length &&
                  e.warning("async-validator:", M),
                  M.length &&
                    y.message !== void 0 &&
                    (M = [].concat(y.message));
                var I = M.map(ry(y, c));
                if (f.first && I.length) return (x[y.field] = 1), C(I);
                if (!O) C(I);
                else {
                  if (y.required && !_.value)
                    return (
                      y.message !== void 0
                        ? (I = [].concat(y.message).map(ry(y, c)))
                        : f.error &&
                          (I = [f.error(y, fn(f.messages.required, y.field))]),
                      C(I)
                    );
                  var L = {};
                  y.defaultField &&
                    Object.keys(_.value).map(function (Y) {
                      L[Y] = y.defaultField;
                    }),
                    (L = Z(Z({}, L), _.rule.fields));
                  var V = {};
                  Object.keys(L).forEach(function (Y) {
                    var J = L[Y],
                      le = Array.isArray(J) ? J : [J];
                    V[Y] = le.map(E.bind(null, Y));
                  });
                  var ee = new e(V);
                  ee.messages(f.messages),
                    _.rule.options &&
                      ((_.rule.options.messages = f.messages),
                      (_.rule.options.error = f.error)),
                    ee.validate(_.value, _.rule.options || f, function (Y) {
                      var J = [];
                      I && I.length && J.push.apply(J, ge(I)),
                        Y && Y.length && J.push.apply(J, ge(Y)),
                        C(J.length ? J : null);
                    });
                }
              }
              var P;
              if (y.asyncValidator)
                P = y.asyncValidator(y, _.value, k, _.source, f);
              else if (y.validator) {
                try {
                  P = y.validator(y, _.value, k, _.source, f);
                } catch (R) {
                  var T, N;
                  (T = (N = console).error) === null ||
                    T === void 0 ||
                    T.call(N, R),
                    f.suppressValidatorError ||
                      setTimeout(function () {
                        throw R;
                      }, 0),
                    k(R.message);
                }
                P === !0
                  ? k()
                  : P === !1
                  ? k(
                      typeof y.message == "function"
                        ? y.message(y.fullField || y.field)
                        : y.message ||
                            "".concat(y.fullField || y.field, " fails")
                    )
                  : P instanceof Array
                  ? k(P)
                  : P instanceof Error && k(P.message);
              }
              P &&
                P.then &&
                P.then(
                  function () {
                    return k();
                  },
                  function (R) {
                    return k(R);
                  }
                );
            },
            function (_) {
              h(_);
            },
            c
          );
        },
      },
      {
        key: "getType",
        value: function (t) {
          if (
            (t.type === void 0 &&
              t.pattern instanceof RegExp &&
              (t.type = "pattern"),
            typeof t.validator != "function" &&
              t.type &&
              !yl.hasOwnProperty(t.type))
          )
            throw new Error(fn("Unknown rule type %s", t.type));
          return t.type || "string";
        },
      },
      {
        key: "getValidationMethod",
        value: function (t) {
          if (typeof t.validator == "function") return t.validator;
          var o = Object.keys(t),
            a = o.indexOf("message");
          return (
            a !== -1 && o.splice(a, 1),
            o.length === 1 && o[0] === "required"
              ? yl.required
              : yl[this.getType(t)] || void 0
          );
        },
      },
    ]),
    e
  );
})();
W(Ql, "register", function (n, t) {
  if (typeof t != "function")
    throw new Error(
      "Cannot register a validator by type, validator is not a function"
    );
  yl[n] = t;
});
W(Ql, "warning", zk);
W(Ql, "messages", Yh);
W(Ql, "validators", yl);
var un = "'${name}' is not a valid ${type}",
  Cw = {
    default: "Validation error on field '${name}'",
    required: "'${name}' is required",
    enum: "'${name}' must be one of [${enum}]",
    whitespace: "'${name}' cannot be empty",
    date: {
      format: "'${name}' is invalid for format date",
      parse: "'${name}' could not be parsed as date",
      invalid: "'${name}' is invalid date",
    },
    types: {
      string: un,
      method: un,
      array: un,
      object: un,
      number: un,
      date: un,
      boolean: un,
      integer: un,
      float: un,
      regexp: un,
      email: un,
      url: un,
      hex: un,
    },
    string: {
      len: "'${name}' must be exactly ${len} characters",
      min: "'${name}' must be at least ${min} characters",
      max: "'${name}' cannot be longer than ${max} characters",
      range: "'${name}' must be between ${min} and ${max} characters",
    },
    number: {
      len: "'${name}' must equal ${len}",
      min: "'${name}' cannot be less than ${min}",
      max: "'${name}' cannot be greater than ${max}",
      range: "'${name}' must be between ${min} and ${max}",
    },
    array: {
      len: "'${name}' must be exactly ${len} in length",
      min: "'${name}' cannot be less than ${min} in length",
      max: "'${name}' cannot be greater than ${max} in length",
      range: "'${name}' must be between ${min} and ${max} in length",
    },
    pattern: { mismatch: "'${name}' does not match pattern ${pattern}" },
  },
  ay = Ql;
function h$(e, n) {
  return e.replace(/\\?\$\{\w+\}/g, function (t) {
    if (t.startsWith("\\")) return t.slice(1);
    var o = t.slice(2, -1);
    return n[o];
  });
}
var ly = "CODE_LOGIC_ERROR";
function tp(e, n, t, o, a) {
  return np.apply(this, arguments);
}
function np() {
  return (
    (np = no(
      qt().mark(function e(n, t, o, a, s) {
        var c, f, p, h, m, S, g, x, _;
        return qt().wrap(
          function (y) {
            for (;;)
              switch ((y.prev = y.next)) {
                case 0:
                  return (
                    (c = Z({}, o)),
                    delete c.ruleIndex,
                    (ay.warning = function () {}),
                    c.validator &&
                      ((f = c.validator),
                      (c.validator = function () {
                        try {
                          return f.apply(void 0, arguments);
                        } catch (O) {
                          return console.error(O), Promise.reject(ly);
                        }
                      })),
                    (p = null),
                    c &&
                      c.type === "array" &&
                      c.defaultField &&
                      ((p = c.defaultField), delete c.defaultField),
                    (h = new ay(W({}, n, [c]))),
                    (m = zo(Cw, a.validateMessages)),
                    h.messages(m),
                    (S = []),
                    (y.prev = 10),
                    (y.next = 13),
                    Promise.resolve(h.validate(W({}, n, t), Z({}, a)))
                  );
                case 13:
                  y.next = 18;
                  break;
                case 15:
                  (y.prev = 15),
                    (y.t0 = y.catch(10)),
                    y.t0.errors &&
                      (S = y.t0.errors.map(function (O, E) {
                        var k = O.message,
                          P = k === ly ? m.default : k;
                        return w.isValidElement(P)
                          ? w.cloneElement(P, { key: "error_".concat(E) })
                          : P;
                      }));
                case 18:
                  if (!(!S.length && p)) {
                    y.next = 23;
                    break;
                  }
                  return (
                    (y.next = 21),
                    Promise.all(
                      t.map(function (O, E) {
                        return tp("".concat(n, ".").concat(E), O, p, a, s);
                      })
                    )
                  );
                case 21:
                  return (
                    (g = y.sent),
                    y.abrupt(
                      "return",
                      g.reduce(function (O, E) {
                        return [].concat(ge(O), ge(E));
                      }, [])
                    )
                  );
                case 23:
                  return (
                    (x = Z(
                      Z({}, o),
                      {},
                      { name: n, enum: (o.enum || []).join(", ") },
                      s
                    )),
                    (_ = S.map(function (O) {
                      return typeof O == "string" ? h$(O, x) : O;
                    })),
                    y.abrupt("return", _)
                  );
                case 26:
                case "end":
                  return y.stop();
              }
          },
          e,
          null,
          [[10, 15]]
        );
      })
    )),
    np.apply(this, arguments)
  );
}
function p$(e, n, t, o, a, s) {
  var c = e.join("."),
    f = t
      .map(function (m, S) {
        var g = m.validator,
          x = Z(Z({}, m), {}, { ruleIndex: S });
        return (
          g &&
            (x.validator = function (_, C, y) {
              var O = !1,
                E = function () {
                  for (
                    var T = arguments.length, N = new Array(T), R = 0;
                    R < T;
                    R++
                  )
                    N[R] = arguments[R];
                  Promise.resolve().then(function () {
                    hn(
                      !O,
                      "Your validator function has already return a promise. `callback` will be ignored."
                    ),
                      O || y.apply(void 0, N);
                  });
                },
                k = g(_, C, E);
              (O =
                k &&
                typeof k.then == "function" &&
                typeof k.catch == "function"),
                hn(
                  O,
                  "`callback` is deprecated. Please return a promise instead."
                ),
                O &&
                  k
                    .then(function () {
                      y();
                    })
                    .catch(function (P) {
                      y(P || " ");
                    });
            }),
          x
        );
      })
      .sort(function (m, S) {
        var g = m.warningOnly,
          x = m.ruleIndex,
          _ = S.warningOnly,
          C = S.ruleIndex;
        return !!g == !!_ ? x - C : g ? 1 : -1;
      }),
    p;
  if (a === !0)
    p = new Promise(
      (function () {
        var m = no(
          qt().mark(function S(g, x) {
            var _, C, y;
            return qt().wrap(function (E) {
              for (;;)
                switch ((E.prev = E.next)) {
                  case 0:
                    _ = 0;
                  case 1:
                    if (!(_ < f.length)) {
                      E.next = 12;
                      break;
                    }
                    return (C = f[_]), (E.next = 5), tp(c, n, C, o, s);
                  case 5:
                    if (((y = E.sent), !y.length)) {
                      E.next = 9;
                      break;
                    }
                    return x([{ errors: y, rule: C }]), E.abrupt("return");
                  case 9:
                    (_ += 1), (E.next = 1);
                    break;
                  case 12:
                    g([]);
                  case 13:
                  case "end":
                    return E.stop();
                }
            }, S);
          })
        );
        return function (S, g) {
          return m.apply(this, arguments);
        };
      })()
    );
  else {
    var h = f.map(function (m) {
      return tp(c, n, m, o, s).then(function (S) {
        return { errors: S, rule: m };
      });
    });
    p = (a ? v$(h) : m$(h)).then(function (m) {
      return Promise.reject(m);
    });
  }
  return (
    p.catch(function (m) {
      return m;
    }),
    p
  );
}
function m$(e) {
  return rp.apply(this, arguments);
}
function rp() {
  return (
    (rp = no(
      qt().mark(function e(n) {
        return qt().wrap(function (o) {
          for (;;)
            switch ((o.prev = o.next)) {
              case 0:
                return o.abrupt(
                  "return",
                  Promise.all(n).then(function (a) {
                    var s,
                      c = (s = []).concat.apply(s, ge(a));
                    return c;
                  })
                );
              case 1:
              case "end":
                return o.stop();
            }
        }, e);
      })
    )),
    rp.apply(this, arguments)
  );
}
function v$(e) {
  return ip.apply(this, arguments);
}
function ip() {
  return (
    (ip = no(
      qt().mark(function e(n) {
        var t;
        return qt().wrap(function (a) {
          for (;;)
            switch ((a.prev = a.next)) {
              case 0:
                return (
                  (t = 0),
                  a.abrupt(
                    "return",
                    new Promise(function (s) {
                      n.forEach(function (c) {
                        c.then(function (f) {
                          f.errors.length && s([f]),
                            (t += 1),
                            t === n.length && s([]);
                        });
                      });
                    })
                  )
                );
              case 2:
              case "end":
                return a.stop();
            }
        }, e);
      })
    )),
    ip.apply(this, arguments)
  );
}
function ct(e) {
  return Zh(e);
}
function sy(e, n) {
  var t = {};
  return (
    n.forEach(function (o) {
      var a = lr(e, o);
      t = Hn(t, o, a);
    }),
    t
  );
}
function Vo(e, n) {
  var t = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1;
  return (
    e &&
    e.some(function (o) {
      return _w(n, o, t);
    })
  );
}
function _w(e, n) {
  var t = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : !1;
  return !e || !n || (!t && e.length !== n.length)
    ? !1
    : n.every(function (o, a) {
        return e[a] === o;
      });
}
function g$(e, n) {
  if (e === n) return !0;
  if (
    (!e && n) ||
    (e && !n) ||
    !e ||
    !n ||
    xe(e) !== "object" ||
    xe(n) !== "object"
  )
    return !1;
  var t = Object.keys(e),
    o = Object.keys(n),
    a = new Set([].concat(t, o));
  return ge(a).every(function (s) {
    var c = e[s],
      f = n[s];
    return typeof c == "function" && typeof f == "function" ? !0 : c === f;
  });
}
function y$(e) {
  var n = arguments.length <= 1 ? void 0 : arguments[1];
  return n && n.target && xe(n.target) === "object" && e in n.target
    ? n.target[e]
    : n;
}
function uy(e, n, t) {
  var o = e.length;
  if (n < 0 || n >= o || t < 0 || t >= o) return e;
  var a = e[n],
    s = n - t;
  return s > 0
    ? [].concat(
        ge(e.slice(0, t)),
        [a],
        ge(e.slice(t, n)),
        ge(e.slice(n + 1, o))
      )
    : s < 0
    ? [].concat(
        ge(e.slice(0, n)),
        ge(e.slice(n + 1, t + 1)),
        [a],
        ge(e.slice(t + 1, o))
      )
    : e;
}
var S$ = ["name"],
  En = [];
function Bd(e, n, t, o, a, s) {
  return typeof e == "function"
    ? e(n, t, "source" in s ? { source: s.source } : {})
    : o !== a;
}
var zp = (function (e) {
  eo(t, e);
  var n = to(t);
  function t(o) {
    var a;
    if (
      (Rt(this, t),
      (a = n.call(this, o)),
      W(Pe(a), "state", { resetCount: 0 }),
      W(Pe(a), "cancelRegisterFunc", null),
      W(Pe(a), "mounted", !1),
      W(Pe(a), "touched", !1),
      W(Pe(a), "dirty", !1),
      W(Pe(a), "validatePromise", void 0),
      W(Pe(a), "prevValidating", void 0),
      W(Pe(a), "errors", En),
      W(Pe(a), "warnings", En),
      W(Pe(a), "cancelRegister", function () {
        var p = a.props,
          h = p.preserve,
          m = p.isListField,
          S = p.name;
        a.cancelRegisterFunc && a.cancelRegisterFunc(m, h, ct(S)),
          (a.cancelRegisterFunc = null);
      }),
      W(Pe(a), "getNamePath", function () {
        var p = a.props,
          h = p.name,
          m = p.fieldContext,
          S = m.prefixName,
          g = S === void 0 ? [] : S;
        return h !== void 0 ? [].concat(ge(g), ge(h)) : [];
      }),
      W(Pe(a), "getRules", function () {
        var p = a.props,
          h = p.rules,
          m = h === void 0 ? [] : h,
          S = p.fieldContext;
        return m.map(function (g) {
          return typeof g == "function" ? g(S) : g;
        });
      }),
      W(Pe(a), "refresh", function () {
        a.mounted &&
          a.setState(function (p) {
            var h = p.resetCount;
            return { resetCount: h + 1 };
          });
      }),
      W(Pe(a), "metaCache", null),
      W(Pe(a), "triggerMetaEvent", function (p) {
        var h = a.props.onMetaChange;
        if (h) {
          var m = Z(Z({}, a.getMeta()), {}, { destroy: p });
          Sh(a.metaCache, m) || h(m), (a.metaCache = m);
        } else a.metaCache = null;
      }),
      W(Pe(a), "onStoreChange", function (p, h, m) {
        var S = a.props,
          g = S.shouldUpdate,
          x = S.dependencies,
          _ = x === void 0 ? [] : x,
          C = S.onReset,
          y = m.store,
          O = a.getNamePath(),
          E = a.getValue(p),
          k = a.getValue(y),
          P = h && Vo(h, O);
        switch (
          (m.type === "valueUpdate" &&
            m.source === "external" &&
            !Sh(E, k) &&
            ((a.touched = !0),
            (a.dirty = !0),
            (a.validatePromise = null),
            (a.errors = En),
            (a.warnings = En),
            a.triggerMetaEvent()),
          m.type)
        ) {
          case "reset":
            if (!h || P) {
              (a.touched = !1),
                (a.dirty = !1),
                (a.validatePromise = void 0),
                (a.errors = En),
                (a.warnings = En),
                a.triggerMetaEvent(),
                C == null || C(),
                a.refresh();
              return;
            }
            break;
          case "remove": {
            if (g && Bd(g, p, y, E, k, m)) {
              a.reRender();
              return;
            }
            break;
          }
          case "setField": {
            var T = m.data;
            if (P) {
              "touched" in T && (a.touched = T.touched),
                "validating" in T &&
                  !("originRCField" in T) &&
                  (a.validatePromise = T.validating
                    ? Promise.resolve([])
                    : null),
                "errors" in T && (a.errors = T.errors || En),
                "warnings" in T && (a.warnings = T.warnings || En),
                (a.dirty = !0),
                a.triggerMetaEvent(),
                a.reRender();
              return;
            } else if ("value" in T && Vo(h, O, !0)) {
              a.reRender();
              return;
            }
            if (g && !O.length && Bd(g, p, y, E, k, m)) {
              a.reRender();
              return;
            }
            break;
          }
          case "dependenciesUpdate": {
            var N = _.map(ct);
            if (
              N.some(function (R) {
                return Vo(m.relatedFields, R);
              })
            ) {
              a.reRender();
              return;
            }
            break;
          }
          default:
            if (P || ((!_.length || O.length || g) && Bd(g, p, y, E, k, m))) {
              a.reRender();
              return;
            }
            break;
        }
        g === !0 && a.reRender();
      }),
      W(Pe(a), "validateRules", function (p) {
        var h = a.getNamePath(),
          m = a.getValue(),
          S = p || {},
          g = S.triggerName,
          x = S.validateOnly,
          _ = x === void 0 ? !1 : x,
          C = Promise.resolve().then(
            no(
              qt().mark(function y() {
                var O, E, k, P, T, N, R;
                return qt().wrap(function (I) {
                  for (;;)
                    switch ((I.prev = I.next)) {
                      case 0:
                        if (a.mounted) {
                          I.next = 2;
                          break;
                        }
                        return I.abrupt("return", []);
                      case 2:
                        if (
                          ((O = a.props),
                          (E = O.validateFirst),
                          (k = E === void 0 ? !1 : E),
                          (P = O.messageVariables),
                          (T = O.validateDebounce),
                          (N = a.getRules()),
                          g &&
                            (N = N.filter(function (L) {
                              return L;
                            }).filter(function (L) {
                              var V = L.validateTrigger;
                              if (!V) return !0;
                              var ee = Zh(V);
                              return ee.includes(g);
                            })),
                          !(T && g))
                        ) {
                          I.next = 10;
                          break;
                        }
                        return (
                          (I.next = 8),
                          new Promise(function (L) {
                            setTimeout(L, T);
                          })
                        );
                      case 8:
                        if (a.validatePromise === C) {
                          I.next = 10;
                          break;
                        }
                        return I.abrupt("return", []);
                      case 10:
                        return (
                          (R = p$(h, m, N, p, k, P)),
                          R.catch(function (L) {
                            return L;
                          }).then(function () {
                            var L =
                              arguments.length > 0 && arguments[0] !== void 0
                                ? arguments[0]
                                : En;
                            if (a.validatePromise === C) {
                              var V;
                              a.validatePromise = null;
                              var ee = [],
                                Y = [];
                              (V = L.forEach) === null ||
                                V === void 0 ||
                                V.call(L, function (J) {
                                  var le = J.rule.warningOnly,
                                    B = J.errors,
                                    D = B === void 0 ? En : B;
                                  le
                                    ? Y.push.apply(Y, ge(D))
                                    : ee.push.apply(ee, ge(D));
                                }),
                                (a.errors = ee),
                                (a.warnings = Y),
                                a.triggerMetaEvent(),
                                a.reRender();
                            }
                          }),
                          I.abrupt("return", R)
                        );
                      case 13:
                      case "end":
                        return I.stop();
                    }
                }, y);
              })
            )
          );
        return (
          _ ||
            ((a.validatePromise = C),
            (a.dirty = !0),
            (a.errors = En),
            (a.warnings = En),
            a.triggerMetaEvent(),
            a.reRender()),
          C
        );
      }),
      W(Pe(a), "isFieldValidating", function () {
        return !!a.validatePromise;
      }),
      W(Pe(a), "isFieldTouched", function () {
        return a.touched;
      }),
      W(Pe(a), "isFieldDirty", function () {
        if (a.dirty || a.props.initialValue !== void 0) return !0;
        var p = a.props.fieldContext,
          h = p.getInternalHooks(Li),
          m = h.getInitialValue;
        return m(a.getNamePath()) !== void 0;
      }),
      W(Pe(a), "getErrors", function () {
        return a.errors;
      }),
      W(Pe(a), "getWarnings", function () {
        return a.warnings;
      }),
      W(Pe(a), "isListField", function () {
        return a.props.isListField;
      }),
      W(Pe(a), "isList", function () {
        return a.props.isList;
      }),
      W(Pe(a), "isPreserve", function () {
        return a.props.preserve;
      }),
      W(Pe(a), "getMeta", function () {
        a.prevValidating = a.isFieldValidating();
        var p = {
          touched: a.isFieldTouched(),
          validating: a.prevValidating,
          errors: a.errors,
          warnings: a.warnings,
          name: a.getNamePath(),
          validated: a.validatePromise === null,
        };
        return p;
      }),
      W(Pe(a), "getOnlyChild", function (p) {
        if (typeof p == "function") {
          var h = a.getMeta();
          return Z(
            Z(
              {},
              a.getOnlyChild(p(a.getControlled(), h, a.props.fieldContext))
            ),
            {},
            { isFunction: !0 }
          );
        }
        var m = hh(p);
        return m.length !== 1 || !w.isValidElement(m[0])
          ? { child: m, isFunction: !1 }
          : { child: m[0], isFunction: !1 };
      }),
      W(Pe(a), "getValue", function (p) {
        var h = a.props.fieldContext.getFieldsValue,
          m = a.getNamePath();
        return lr(p || h(!0), m);
      }),
      W(Pe(a), "getControlled", function () {
        var p =
            arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {},
          h = a.props,
          m = h.name,
          S = h.trigger,
          g = h.validateTrigger,
          x = h.getValueFromEvent,
          _ = h.normalize,
          C = h.valuePropName,
          y = h.getValueProps,
          O = h.fieldContext,
          E = g !== void 0 ? g : O.validateTrigger,
          k = a.getNamePath(),
          P = O.getInternalHooks,
          T = O.getFieldsValue,
          N = P(Li),
          R = N.dispatch,
          M = a.getValue(),
          I =
            y ||
            function (J) {
              return W({}, C, J);
            },
          L = p[S],
          V = m !== void 0 ? I(M) : {},
          ee = Z(Z({}, p), V);
        ee[S] = function () {
          (a.touched = !0), (a.dirty = !0), a.triggerMetaEvent();
          for (
            var J, le = arguments.length, B = new Array(le), D = 0;
            D < le;
            D++
          )
            B[D] = arguments[D];
          x ? (J = x.apply(void 0, B)) : (J = y$.apply(void 0, [C].concat(B))),
            _ && (J = _(J, M, T(!0))),
            J !== M && R({ type: "updateValue", namePath: k, value: J }),
            L && L.apply(void 0, B);
        };
        var Y = Zh(E || []);
        return (
          Y.forEach(function (J) {
            var le = ee[J];
            ee[J] = function () {
              le && le.apply(void 0, arguments);
              var B = a.props.rules;
              B &&
                B.length &&
                R({ type: "validateField", namePath: k, triggerName: J });
            };
          }),
          ee
        );
      }),
      o.fieldContext)
    ) {
      var s = o.fieldContext.getInternalHooks,
        c = s(Li),
        f = c.initEntityValue;
      f(Pe(a));
    }
    return a;
  }
  return (
    Ft(t, [
      {
        key: "componentDidMount",
        value: function () {
          var a = this.props,
            s = a.shouldUpdate,
            c = a.fieldContext;
          if (((this.mounted = !0), c)) {
            var f = c.getInternalHooks,
              p = f(Li),
              h = p.registerField;
            this.cancelRegisterFunc = h(this);
          }
          s === !0 && this.reRender();
        },
      },
      {
        key: "componentWillUnmount",
        value: function () {
          this.cancelRegister(), this.triggerMetaEvent(!0), (this.mounted = !1);
        },
      },
      {
        key: "reRender",
        value: function () {
          this.mounted && this.forceUpdate();
        },
      },
      {
        key: "render",
        value: function () {
          var a = this.state.resetCount,
            s = this.props.children,
            c = this.getOnlyChild(s),
            f = c.child,
            p = c.isFunction,
            h;
          return (
            p
              ? (h = f)
              : w.isValidElement(f)
              ? (h = w.cloneElement(f, this.getControlled(f.props)))
              : (hn(!f, "`children` of Field is not validate ReactElement."),
                (h = f)),
            w.createElement(w.Fragment, { key: a }, h)
          );
        },
      },
    ]),
    t
  );
})(w.Component);
W(zp, "contextType", oa);
W(zp, "defaultProps", { trigger: "onChange", valuePropName: "value" });
function xw(e) {
  var n,
    t = e.name,
    o = kn(e, S$),
    a = w.useContext(oa),
    s = w.useContext(Ku),
    c = t !== void 0 ? ct(t) : void 0,
    f = (n = o.isListField) !== null && n !== void 0 ? n : !!s,
    p = "keep";
  return (
    f || (p = "_".concat((c || []).join("_"))),
    w.createElement(
      zp,
      Ze({ key: p, name: c, isListField: f }, o, { fieldContext: a })
    )
  );
}
function w$(e) {
  var n = e.name,
    t = e.initialValue,
    o = e.children,
    a = e.rules,
    s = e.validateTrigger,
    c = e.isListField,
    f = w.useContext(oa),
    p = w.useContext(Ku),
    h = w.useRef({ keys: [], id: 0 }),
    m = h.current,
    S = w.useMemo(
      function () {
        var C = ct(f.prefixName) || [];
        return [].concat(ge(C), ge(ct(n)));
      },
      [f.prefixName, n]
    ),
    g = w.useMemo(
      function () {
        return Z(Z({}, f), {}, { prefixName: S });
      },
      [f, S]
    ),
    x = w.useMemo(
      function () {
        return {
          getKey: function (y) {
            var O = S.length,
              E = y[O];
            return [m.keys[E], y.slice(O + 1)];
          },
        };
      },
      [S]
    );
  if (typeof o != "function")
    return hn(!1, "Form.List only accepts function as children."), null;
  var _ = function (y, O, E) {
    var k = E.source;
    return k === "internal" ? !1 : y !== O;
  };
  return w.createElement(
    Ku.Provider,
    { value: x },
    w.createElement(
      oa.Provider,
      { value: g },
      w.createElement(
        xw,
        {
          name: [],
          shouldUpdate: _,
          rules: a,
          validateTrigger: s,
          initialValue: t,
          isList: !0,
          isListField: c ?? !!p,
        },
        function (C, y) {
          var O = C.value,
            E = O === void 0 ? [] : O,
            k = C.onChange,
            P = f.getFieldValue,
            T = function () {
              var I = P(S || []);
              return I || [];
            },
            N = {
              add: function (I, L) {
                var V = T();
                L >= 0 && L <= V.length
                  ? ((m.keys = [].concat(
                      ge(m.keys.slice(0, L)),
                      [m.id],
                      ge(m.keys.slice(L))
                    )),
                    k([].concat(ge(V.slice(0, L)), [I], ge(V.slice(L)))))
                  : ((m.keys = [].concat(ge(m.keys), [m.id])),
                    k([].concat(ge(V), [I]))),
                  (m.id += 1);
              },
              remove: function (I) {
                var L = T(),
                  V = new Set(Array.isArray(I) ? I : [I]);
                V.size <= 0 ||
                  ((m.keys = m.keys.filter(function (ee, Y) {
                    return !V.has(Y);
                  })),
                  k(
                    L.filter(function (ee, Y) {
                      return !V.has(Y);
                    })
                  ));
              },
              move: function (I, L) {
                if (I !== L) {
                  var V = T();
                  I < 0 ||
                    I >= V.length ||
                    L < 0 ||
                    L >= V.length ||
                    ((m.keys = uy(m.keys, I, L)), k(uy(V, I, L)));
                }
              },
            },
            R = E || [];
          return (
            Array.isArray(R) || (R = []),
            o(
              R.map(function (M, I) {
                var L = m.keys[I];
                return (
                  L === void 0 &&
                    ((m.keys[I] = m.id), (L = m.keys[I]), (m.id += 1)),
                  { name: I, key: L, isListField: !0 }
                );
              }),
              N,
              y
            )
          );
        }
      )
    )
  );
}
function b$(e) {
  var n = !1,
    t = e.length,
    o = [];
  return e.length
    ? new Promise(function (a, s) {
        e.forEach(function (c, f) {
          c.catch(function (p) {
            return (n = !0), p;
          }).then(function (p) {
            (t -= 1), (o[f] = p), !(t > 0) && (n && s(o), a(o));
          });
        });
      })
    : Promise.resolve([]);
}
var Ew = "__@field_split__";
function Vd(e) {
  return e
    .map(function (n) {
      return "".concat(xe(n), ":").concat(n);
    })
    .join(Ew);
}
var Mo = (function () {
    function e() {
      Rt(this, e), W(this, "kvs", new Map());
    }
    return (
      Ft(e, [
        {
          key: "set",
          value: function (t, o) {
            this.kvs.set(Vd(t), o);
          },
        },
        {
          key: "get",
          value: function (t) {
            return this.kvs.get(Vd(t));
          },
        },
        {
          key: "update",
          value: function (t, o) {
            var a = this.get(t),
              s = o(a);
            s ? this.set(t, s) : this.delete(t);
          },
        },
        {
          key: "delete",
          value: function (t) {
            this.kvs.delete(Vd(t));
          },
        },
        {
          key: "map",
          value: function (t) {
            return ge(this.kvs.entries()).map(function (o) {
              var a = me(o, 2),
                s = a[0],
                c = a[1],
                f = s.split(Ew);
              return t({
                key: f.map(function (p) {
                  var h = p.match(/^([^:]*):(.*)$/),
                    m = me(h, 3),
                    S = m[1],
                    g = m[2];
                  return S === "number" ? Number(g) : g;
                }),
                value: c,
              });
            });
          },
        },
        {
          key: "toJSON",
          value: function () {
            var t = {};
            return (
              this.map(function (o) {
                var a = o.key,
                  s = o.value;
                return (t[a.join(".")] = s), null;
              }),
              t
            );
          },
        },
      ]),
      e
    );
  })(),
  C$ = ["name"],
  _$ = Ft(function e(n) {
    var t = this;
    Rt(this, e),
      W(this, "formHooked", !1),
      W(this, "forceRootUpdate", void 0),
      W(this, "subscribable", !0),
      W(this, "store", {}),
      W(this, "fieldEntities", []),
      W(this, "initialValues", {}),
      W(this, "callbacks", {}),
      W(this, "validateMessages", null),
      W(this, "preserve", null),
      W(this, "lastValidatePromise", null),
      W(this, "getForm", function () {
        return {
          getFieldValue: t.getFieldValue,
          getFieldsValue: t.getFieldsValue,
          getFieldError: t.getFieldError,
          getFieldWarning: t.getFieldWarning,
          getFieldsError: t.getFieldsError,
          isFieldsTouched: t.isFieldsTouched,
          isFieldTouched: t.isFieldTouched,
          isFieldValidating: t.isFieldValidating,
          isFieldsValidating: t.isFieldsValidating,
          resetFields: t.resetFields,
          setFields: t.setFields,
          setFieldValue: t.setFieldValue,
          setFieldsValue: t.setFieldsValue,
          validateFields: t.validateFields,
          submit: t.submit,
          _init: !0,
          getInternalHooks: t.getInternalHooks,
        };
      }),
      W(this, "getInternalHooks", function (o) {
        return o === Li
          ? ((t.formHooked = !0),
            {
              dispatch: t.dispatch,
              initEntityValue: t.initEntityValue,
              registerField: t.registerField,
              useSubscribe: t.useSubscribe,
              setInitialValues: t.setInitialValues,
              destroyForm: t.destroyForm,
              setCallbacks: t.setCallbacks,
              setValidateMessages: t.setValidateMessages,
              getFields: t.getFields,
              setPreserve: t.setPreserve,
              getInitialValue: t.getInitialValue,
              registerWatch: t.registerWatch,
            })
          : (hn(
              !1,
              "`getInternalHooks` is internal usage. Should not call directly."
            ),
            null);
      }),
      W(this, "useSubscribe", function (o) {
        t.subscribable = o;
      }),
      W(this, "prevWithoutPreserves", null),
      W(this, "setInitialValues", function (o, a) {
        if (((t.initialValues = o || {}), a)) {
          var s,
            c = zo(o, t.store);
          (s = t.prevWithoutPreserves) === null ||
            s === void 0 ||
            s.map(function (f) {
              var p = f.key;
              c = Hn(c, p, lr(o, p));
            }),
            (t.prevWithoutPreserves = null),
            t.updateStore(c);
        }
      }),
      W(this, "destroyForm", function (o) {
        if (o) t.updateStore({});
        else {
          var a = new Mo();
          t.getFieldEntities(!0).forEach(function (s) {
            t.isMergedPreserve(s.isPreserve()) || a.set(s.getNamePath(), !0);
          }),
            (t.prevWithoutPreserves = a);
        }
      }),
      W(this, "getInitialValue", function (o) {
        var a = lr(t.initialValues, o);
        return o.length ? zo(a) : a;
      }),
      W(this, "setCallbacks", function (o) {
        t.callbacks = o;
      }),
      W(this, "setValidateMessages", function (o) {
        t.validateMessages = o;
      }),
      W(this, "setPreserve", function (o) {
        t.preserve = o;
      }),
      W(this, "watchList", []),
      W(this, "registerWatch", function (o) {
        return (
          t.watchList.push(o),
          function () {
            t.watchList = t.watchList.filter(function (a) {
              return a !== o;
            });
          }
        );
      }),
      W(this, "notifyWatch", function () {
        var o =
          arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : [];
        if (t.watchList.length) {
          var a = t.getFieldsValue(),
            s = t.getFieldsValue(!0);
          t.watchList.forEach(function (c) {
            c(a, s, o);
          });
        }
      }),
      W(this, "timeoutId", null),
      W(this, "warningUnhooked", function () {}),
      W(this, "updateStore", function (o) {
        t.store = o;
      }),
      W(this, "getFieldEntities", function () {
        var o =
          arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !1;
        return o
          ? t.fieldEntities.filter(function (a) {
              return a.getNamePath().length;
            })
          : t.fieldEntities;
      }),
      W(this, "getFieldsMap", function () {
        var o =
            arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !1,
          a = new Mo();
        return (
          t.getFieldEntities(o).forEach(function (s) {
            var c = s.getNamePath();
            a.set(c, s);
          }),
          a
        );
      }),
      W(this, "getFieldEntitiesForNamePathList", function (o) {
        if (!o) return t.getFieldEntities(!0);
        var a = t.getFieldsMap(!0);
        return o.map(function (s) {
          var c = ct(s);
          return a.get(c) || { INVALIDATE_NAME_PATH: ct(s) };
        });
      }),
      W(this, "getFieldsValue", function (o, a) {
        t.warningUnhooked();
        var s, c, f;
        if (
          (o === !0 || Array.isArray(o)
            ? ((s = o), (c = a))
            : o && xe(o) === "object" && ((f = o.strict), (c = o.filter)),
          s === !0 && !c)
        )
          return t.store;
        var p = t.getFieldEntitiesForNamePathList(Array.isArray(s) ? s : null),
          h = [];
        return (
          p.forEach(function (m) {
            var S,
              g,
              x =
                "INVALIDATE_NAME_PATH" in m
                  ? m.INVALIDATE_NAME_PATH
                  : m.getNamePath();
            if (f) {
              var _, C;
              if ((_ = (C = m).isList) !== null && _ !== void 0 && _.call(C))
                return;
            } else if (!s && (S = (g = m).isListField) !== null && S !== void 0 && S.call(g)) return;
            if (!c) h.push(x);
            else {
              var y = "getMeta" in m ? m.getMeta() : null;
              c(y) && h.push(x);
            }
          }),
          sy(t.store, h.map(ct))
        );
      }),
      W(this, "getFieldValue", function (o) {
        t.warningUnhooked();
        var a = ct(o);
        return lr(t.store, a);
      }),
      W(this, "getFieldsError", function (o) {
        t.warningUnhooked();
        var a = t.getFieldEntitiesForNamePathList(o);
        return a.map(function (s, c) {
          return s && !("INVALIDATE_NAME_PATH" in s)
            ? {
                name: s.getNamePath(),
                errors: s.getErrors(),
                warnings: s.getWarnings(),
              }
            : { name: ct(o[c]), errors: [], warnings: [] };
        });
      }),
      W(this, "getFieldError", function (o) {
        t.warningUnhooked();
        var a = ct(o),
          s = t.getFieldsError([a])[0];
        return s.errors;
      }),
      W(this, "getFieldWarning", function (o) {
        t.warningUnhooked();
        var a = ct(o),
          s = t.getFieldsError([a])[0];
        return s.warnings;
      }),
      W(this, "isFieldsTouched", function () {
        t.warningUnhooked();
        for (var o = arguments.length, a = new Array(o), s = 0; s < o; s++)
          a[s] = arguments[s];
        var c = a[0],
          f = a[1],
          p,
          h = !1;
        a.length === 0
          ? (p = null)
          : a.length === 1
          ? Array.isArray(c)
            ? ((p = c.map(ct)), (h = !1))
            : ((p = null), (h = c))
          : ((p = c.map(ct)), (h = f));
        var m = t.getFieldEntities(!0),
          S = function (y) {
            return y.isFieldTouched();
          };
        if (!p)
          return h
            ? m.every(function (C) {
                return S(C) || C.isList();
              })
            : m.some(S);
        var g = new Mo();
        p.forEach(function (C) {
          g.set(C, []);
        }),
          m.forEach(function (C) {
            var y = C.getNamePath();
            p.forEach(function (O) {
              O.every(function (E, k) {
                return y[k] === E;
              }) &&
                g.update(O, function (E) {
                  return [].concat(ge(E), [C]);
                });
            });
          });
        var x = function (y) {
            return y.some(S);
          },
          _ = g.map(function (C) {
            var y = C.value;
            return y;
          });
        return h ? _.every(x) : _.some(x);
      }),
      W(this, "isFieldTouched", function (o) {
        return t.warningUnhooked(), t.isFieldsTouched([o]);
      }),
      W(this, "isFieldsValidating", function (o) {
        t.warningUnhooked();
        var a = t.getFieldEntities();
        if (!o)
          return a.some(function (c) {
            return c.isFieldValidating();
          });
        var s = o.map(ct);
        return a.some(function (c) {
          var f = c.getNamePath();
          return Vo(s, f) && c.isFieldValidating();
        });
      }),
      W(this, "isFieldValidating", function (o) {
        return t.warningUnhooked(), t.isFieldsValidating([o]);
      }),
      W(this, "resetWithFieldInitialValue", function () {
        var o =
            arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : {},
          a = new Mo(),
          s = t.getFieldEntities(!0);
        s.forEach(function (p) {
          var h = p.props.initialValue,
            m = p.getNamePath();
          if (h !== void 0) {
            var S = a.get(m) || new Set();
            S.add({ entity: p, value: h }), a.set(m, S);
          }
        });
        var c = function (h) {
            h.forEach(function (m) {
              var S = m.props.initialValue;
              if (S !== void 0) {
                var g = m.getNamePath(),
                  x = t.getInitialValue(g);
                if (x !== void 0)
                  hn(
                    !1,
                    "Form already set 'initialValues' with path '".concat(
                      g.join("."),
                      "'. Field can not overwrite it."
                    )
                  );
                else {
                  var _ = a.get(g);
                  if (_ && _.size > 1)
                    hn(
                      !1,
                      "Multiple Field with path '".concat(
                        g.join("."),
                        "' set 'initialValue'. Can not decide which one to pick."
                      )
                    );
                  else if (_) {
                    var C = t.getFieldValue(g),
                      y = m.isListField();
                    !y &&
                      (!o.skipExist || C === void 0) &&
                      t.updateStore(Hn(t.store, g, ge(_)[0].value));
                  }
                }
              }
            });
          },
          f;
        o.entities
          ? (f = o.entities)
          : o.namePathList
          ? ((f = []),
            o.namePathList.forEach(function (p) {
              var h = a.get(p);
              if (h) {
                var m;
                (m = f).push.apply(
                  m,
                  ge(
                    ge(h).map(function (S) {
                      return S.entity;
                    })
                  )
                );
              }
            }))
          : (f = s),
          c(f);
      }),
      W(this, "resetFields", function (o) {
        t.warningUnhooked();
        var a = t.store;
        if (!o) {
          t.updateStore(zo(t.initialValues)),
            t.resetWithFieldInitialValue(),
            t.notifyObservers(a, null, { type: "reset" }),
            t.notifyWatch();
          return;
        }
        var s = o.map(ct);
        s.forEach(function (c) {
          var f = t.getInitialValue(c);
          t.updateStore(Hn(t.store, c, f));
        }),
          t.resetWithFieldInitialValue({ namePathList: s }),
          t.notifyObservers(a, s, { type: "reset" }),
          t.notifyWatch(s);
      }),
      W(this, "setFields", function (o) {
        t.warningUnhooked();
        var a = t.store,
          s = [];
        o.forEach(function (c) {
          var f = c.name,
            p = kn(c, C$),
            h = ct(f);
          s.push(h),
            "value" in p && t.updateStore(Hn(t.store, h, p.value)),
            t.notifyObservers(a, [h], { type: "setField", data: c });
        }),
          t.notifyWatch(s);
      }),
      W(this, "getFields", function () {
        var o = t.getFieldEntities(!0),
          a = o.map(function (s) {
            var c = s.getNamePath(),
              f = s.getMeta(),
              p = Z(Z({}, f), {}, { name: c, value: t.getFieldValue(c) });
            return Object.defineProperty(p, "originRCField", { value: !0 }), p;
          });
        return a;
      }),
      W(this, "initEntityValue", function (o) {
        var a = o.props.initialValue;
        if (a !== void 0) {
          var s = o.getNamePath(),
            c = lr(t.store, s);
          c === void 0 && t.updateStore(Hn(t.store, s, a));
        }
      }),
      W(this, "isMergedPreserve", function (o) {
        var a = o !== void 0 ? o : t.preserve;
        return a ?? !0;
      }),
      W(this, "registerField", function (o) {
        t.fieldEntities.push(o);
        var a = o.getNamePath();
        if ((t.notifyWatch([a]), o.props.initialValue !== void 0)) {
          var s = t.store;
          t.resetWithFieldInitialValue({ entities: [o], skipExist: !0 }),
            t.notifyObservers(s, [o.getNamePath()], {
              type: "valueUpdate",
              source: "internal",
            });
        }
        return function (c, f) {
          var p =
            arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : [];
          if (
            ((t.fieldEntities = t.fieldEntities.filter(function (S) {
              return S !== o;
            })),
            !t.isMergedPreserve(f) && (!c || p.length > 1))
          ) {
            var h = c ? void 0 : t.getInitialValue(a);
            if (
              a.length &&
              t.getFieldValue(a) !== h &&
              t.fieldEntities.every(function (S) {
                return !_w(S.getNamePath(), a);
              })
            ) {
              var m = t.store;
              t.updateStore(Hn(m, a, h, !0)),
                t.notifyObservers(m, [a], { type: "remove" }),
                t.triggerDependenciesUpdate(m, a);
            }
          }
          t.notifyWatch([a]);
        };
      }),
      W(this, "dispatch", function (o) {
        switch (o.type) {
          case "updateValue": {
            var a = o.namePath,
              s = o.value;
            t.updateValue(a, s);
            break;
          }
          case "validateField": {
            var c = o.namePath,
              f = o.triggerName;
            t.validateFields([c], { triggerName: f });
            break;
          }
        }
      }),
      W(this, "notifyObservers", function (o, a, s) {
        if (t.subscribable) {
          var c = Z(Z({}, s), {}, { store: t.getFieldsValue(!0) });
          t.getFieldEntities().forEach(function (f) {
            var p = f.onStoreChange;
            p(o, a, c);
          });
        } else t.forceRootUpdate();
      }),
      W(this, "triggerDependenciesUpdate", function (o, a) {
        var s = t.getDependencyChildrenFields(a);
        return (
          s.length && t.validateFields(s),
          t.notifyObservers(o, s, {
            type: "dependenciesUpdate",
            relatedFields: [a].concat(ge(s)),
          }),
          s
        );
      }),
      W(this, "updateValue", function (o, a) {
        var s = ct(o),
          c = t.store;
        t.updateStore(Hn(t.store, s, a)),
          t.notifyObservers(c, [s], {
            type: "valueUpdate",
            source: "internal",
          }),
          t.notifyWatch([s]);
        var f = t.triggerDependenciesUpdate(c, s),
          p = t.callbacks.onValuesChange;
        if (p) {
          var h = sy(t.store, [s]);
          p(h, t.getFieldsValue());
        }
        t.triggerOnFieldsChange([s].concat(ge(f)));
      }),
      W(this, "setFieldsValue", function (o) {
        t.warningUnhooked();
        var a = t.store;
        if (o) {
          var s = zo(t.store, o);
          t.updateStore(s);
        }
        t.notifyObservers(a, null, { type: "valueUpdate", source: "external" }),
          t.notifyWatch();
      }),
      W(this, "setFieldValue", function (o, a) {
        t.setFields([{ name: o, value: a, errors: [], warnings: [] }]);
      }),
      W(this, "getDependencyChildrenFields", function (o) {
        var a = new Set(),
          s = [],
          c = new Mo();
        t.getFieldEntities().forEach(function (p) {
          var h = p.props.dependencies;
          (h || []).forEach(function (m) {
            var S = ct(m);
            c.update(S, function () {
              var g =
                arguments.length > 0 && arguments[0] !== void 0
                  ? arguments[0]
                  : new Set();
              return g.add(p), g;
            });
          });
        });
        var f = function p(h) {
          var m = c.get(h) || new Set();
          m.forEach(function (S) {
            if (!a.has(S)) {
              a.add(S);
              var g = S.getNamePath();
              S.isFieldDirty() && g.length && (s.push(g), p(g));
            }
          });
        };
        return f(o), s;
      }),
      W(this, "triggerOnFieldsChange", function (o, a) {
        var s = t.callbacks.onFieldsChange;
        if (s) {
          var c = t.getFields();
          if (a) {
            var f = new Mo();
            a.forEach(function (h) {
              var m = h.name,
                S = h.errors;
              f.set(m, S);
            }),
              c.forEach(function (h) {
                h.errors = f.get(h.name) || h.errors;
              });
          }
          var p = c.filter(function (h) {
            var m = h.name;
            return Vo(o, m);
          });
          p.length && s(p, c);
        }
      }),
      W(this, "validateFields", function (o, a) {
        t.warningUnhooked();
        var s, c;
        Array.isArray(o) || typeof o == "string" || typeof a == "string"
          ? ((s = o), (c = a))
          : (c = o);
        var f = !!s,
          p = f ? s.map(ct) : [],
          h = [],
          m = String(Date.now()),
          S = new Set(),
          g = c || {},
          x = g.recursive,
          _ = g.dirty;
        t.getFieldEntities(!0).forEach(function (E) {
          if (
            (f || p.push(E.getNamePath()),
            !(!E.props.rules || !E.props.rules.length) &&
              !(_ && !E.isFieldDirty()))
          ) {
            var k = E.getNamePath();
            if ((S.add(k.join(m)), !f || Vo(p, k, x))) {
              var P = E.validateRules(
                Z({ validateMessages: Z(Z({}, Cw), t.validateMessages) }, c)
              );
              h.push(
                P.then(function () {
                  return { name: k, errors: [], warnings: [] };
                }).catch(function (T) {
                  var N,
                    R = [],
                    M = [];
                  return (
                    (N = T.forEach) === null ||
                      N === void 0 ||
                      N.call(T, function (I) {
                        var L = I.rule.warningOnly,
                          V = I.errors;
                        L ? M.push.apply(M, ge(V)) : R.push.apply(R, ge(V));
                      }),
                    R.length
                      ? Promise.reject({ name: k, errors: R, warnings: M })
                      : { name: k, errors: R, warnings: M }
                  );
                })
              );
            }
          }
        });
        var C = b$(h);
        (t.lastValidatePromise = C),
          C.catch(function (E) {
            return E;
          }).then(function (E) {
            var k = E.map(function (P) {
              var T = P.name;
              return T;
            });
            t.notifyObservers(t.store, k, { type: "validateFinish" }),
              t.triggerOnFieldsChange(k, E);
          });
        var y = C.then(function () {
          return t.lastValidatePromise === C
            ? Promise.resolve(t.getFieldsValue(p))
            : Promise.reject([]);
        }).catch(function (E) {
          var k = E.filter(function (P) {
            return P && P.errors.length;
          });
          return Promise.reject({
            values: t.getFieldsValue(p),
            errorFields: k,
            outOfDate: t.lastValidatePromise !== C,
          });
        });
        y.catch(function (E) {
          return E;
        });
        var O = p.filter(function (E) {
          return S.has(E.join(m));
        });
        return t.triggerOnFieldsChange(O), y;
      }),
      W(this, "submit", function () {
        t.warningUnhooked(),
          t
            .validateFields()
            .then(function (o) {
              var a = t.callbacks.onFinish;
              if (a)
                try {
                  a(o);
                } catch (s) {
                  console.error(s);
                }
            })
            .catch(function (o) {
              var a = t.callbacks.onFinishFailed;
              a && a(o);
            });
      }),
      (this.forceRootUpdate = n);
  });
function Ow(e) {
  var n = w.useRef(),
    t = w.useState({}),
    o = me(t, 2),
    a = o[1];
  if (!n.current)
    if (e) n.current = e;
    else {
      var s = function () {
          a({});
        },
        c = new _$(s);
      n.current = c.getForm();
    }
  return [n.current];
}
var op = w.createContext({
    triggerFormChange: function () {},
    triggerFormFinish: function () {},
    registerForm: function () {},
    unregisterForm: function () {},
  }),
  x$ = function (n) {
    var t = n.validateMessages,
      o = n.onFormChange,
      a = n.onFormFinish,
      s = n.children,
      c = w.useContext(op),
      f = w.useRef({});
    return w.createElement(
      op.Provider,
      {
        value: Z(
          Z({}, c),
          {},
          {
            validateMessages: Z(Z({}, c.validateMessages), t),
            triggerFormChange: function (h, m) {
              o && o(h, { changedFields: m, forms: f.current }),
                c.triggerFormChange(h, m);
            },
            triggerFormFinish: function (h, m) {
              a && a(h, { values: m, forms: f.current }),
                c.triggerFormFinish(h, m);
            },
            registerForm: function (h, m) {
              h && (f.current = Z(Z({}, f.current), {}, W({}, h, m))),
                c.registerForm(h, m);
            },
            unregisterForm: function (h) {
              var m = Z({}, f.current);
              delete m[h], (f.current = m), c.unregisterForm(h);
            },
          }
        ),
      },
      s
    );
  },
  E$ = [
    "name",
    "initialValues",
    "fields",
    "form",
    "preserve",
    "children",
    "component",
    "validateMessages",
    "validateTrigger",
    "onValuesChange",
    "onFieldsChange",
    "onFinish",
    "onFinishFailed",
    "clearOnDestroy",
  ],
  O$ = function (n, t) {
    var o = n.name,
      a = n.initialValues,
      s = n.fields,
      c = n.form,
      f = n.preserve,
      p = n.children,
      h = n.component,
      m = h === void 0 ? "form" : h,
      S = n.validateMessages,
      g = n.validateTrigger,
      x = g === void 0 ? "onChange" : g,
      _ = n.onValuesChange,
      C = n.onFieldsChange,
      y = n.onFinish,
      O = n.onFinishFailed,
      E = n.clearOnDestroy,
      k = kn(n, E$),
      P = w.useRef(null),
      T = w.useContext(op),
      N = Ow(c),
      R = me(N, 1),
      M = R[0],
      I = M.getInternalHooks(Li),
      L = I.useSubscribe,
      V = I.setInitialValues,
      ee = I.setCallbacks,
      Y = I.setValidateMessages,
      J = I.setPreserve,
      le = I.destroyForm;
    w.useImperativeHandle(t, function () {
      return Z(Z({}, M), {}, { nativeElement: P.current });
    }),
      w.useEffect(
        function () {
          return (
            T.registerForm(o, M),
            function () {
              T.unregisterForm(o);
            }
          );
        },
        [T, M, o]
      ),
      Y(Z(Z({}, T.validateMessages), S)),
      ee({
        onValuesChange: _,
        onFieldsChange: function (X) {
          if ((T.triggerFormChange(o, X), C)) {
            for (
              var ie = arguments.length,
                fe = new Array(ie > 1 ? ie - 1 : 0),
                ce = 1;
              ce < ie;
              ce++
            )
              fe[ce - 1] = arguments[ce];
            C.apply(void 0, [X].concat(fe));
          }
        },
        onFinish: function (X) {
          T.triggerFormFinish(o, X), y && y(X);
        },
        onFinishFailed: O,
      }),
      J(f);
    var B = w.useRef(null);
    V(a, !B.current),
      B.current || (B.current = !0),
      w.useEffect(function () {
        return function () {
          return le(E);
        };
      }, []);
    var D,
      j = typeof p == "function";
    if (j) {
      var Q = M.getFieldsValue(!0);
      D = p(Q, M);
    } else D = p;
    L(!j);
    var G = w.useRef();
    w.useEffect(
      function () {
        g$(G.current || [], s || []) || M.setFields(s || []), (G.current = s);
      },
      [s, M]
    );
    var $ = w.useMemo(
        function () {
          return Z(Z({}, M), {}, { validateTrigger: x });
        },
        [M, x]
      ),
      H = w.createElement(
        Ku.Provider,
        { value: null },
        w.createElement(oa.Provider, { value: $ }, D)
      );
    return m === !1
      ? H
      : w.createElement(
          m,
          Ze({}, k, {
            ref: P,
            onSubmit: function (X) {
              X.preventDefault(), X.stopPropagation(), M.submit();
            },
            onReset: function (X) {
              var ie;
              X.preventDefault(),
                M.resetFields(),
                (ie = k.onReset) === null || ie === void 0 || ie.call(k, X);
            },
          }),
          H
        );
  };
function cy(e) {
  try {
    return JSON.stringify(e);
  } catch {
    return Math.random();
  }
}
function P$() {
  for (var e = arguments.length, n = new Array(e), t = 0; t < e; t++)
    n[t] = arguments[t];
  var o = n[0],
    a = n[1],
    s = a === void 0 ? {} : a,
    c = Mk(s) ? { form: s } : s,
    f = c.form,
    p = w.useState(),
    h = me(p, 2),
    m = h[0],
    S = h[1],
    g = w.useMemo(
      function () {
        return cy(m);
      },
      [m]
    ),
    x = w.useRef(g);
  x.current = g;
  var _ = w.useContext(oa),
    C = f || _,
    y = C && C._init,
    O = ct(o),
    E = w.useRef(O);
  return (
    (E.current = O),
    w.useEffect(
      function () {
        if (y) {
          var k = C.getFieldsValue,
            P = C.getInternalHooks,
            T = P(Li),
            N = T.registerWatch,
            R = function (V, ee) {
              var Y = c.preserve ? ee : V;
              return typeof o == "function" ? o(Y) : lr(Y, E.current);
            },
            M = N(function (L, V) {
              var ee = R(L, V),
                Y = cy(ee);
              x.current !== Y && ((x.current = Y), S(ee));
            }),
            I = R(k(), k(!0));
          return m !== I && S(I), M;
        }
      },
      [y]
    ),
    m
  );
}
var k$ = w.forwardRef(O$),
  Zl = k$;
Zl.FormProvider = x$;
Zl.Field = xw;
Zl.List = w$;
Zl.useForm = Ow;
Zl.useWatch = P$;
const fy = w.createContext({}),
  $$ = (e) => {
    let { children: n, status: t, override: o } = e;
    const a = w.useContext(fy),
      s = w.useMemo(() => {
        const c = Object.assign({}, a);
        return (
          o && delete c.isFormItemInput,
          t && (delete c.status, delete c.hasFeedback, delete c.feedbackIcon),
          c
        );
      }, [t, o, a]);
    return w.createElement(fy.Provider, { value: s }, n);
  },
  T$ = (e) => {
    const { space: n, form: t, children: o } = e;
    if (o == null) return null;
    let a = o;
    return (
      t && (a = ne.createElement($$, { override: !0, status: !0 }, a)),
      n && (a = ne.createElement(cP, null, a)),
      a
    );
  };
function dy(e) {
  if (e) return { closable: e.closable, closeIcon: e.closeIcon };
}
function hy(e) {
  const { closable: n, closeIcon: t } = e || {};
  return ne.useMemo(() => {
    if (!n && (n === !1 || t === !1 || t === null)) return !1;
    if (n === void 0 && t === void 0) return null;
    let o = { closeIcon: typeof t != "boolean" && t !== null ? t : void 0 };
    return (
      n && typeof n == "object" && (o = Object.assign(Object.assign({}, o), n)),
      o
    );
  }, [n, t]);
}
function py() {
  const e = {};
  for (var n = arguments.length, t = new Array(n), o = 0; o < n; o++)
    t[o] = arguments[o];
  return (
    t.forEach((a) => {
      a &&
        Object.keys(a).forEach((s) => {
          a[s] !== void 0 && (e[s] = a[s]);
        });
    }),
    e
  );
}
const R$ = {};
function F$(e, n) {
  let t = arguments.length > 2 && arguments[2] !== void 0 ? arguments[2] : R$;
  const o = hy(e),
    a = hy(n),
    s = typeof o != "boolean" ? !!(o != null && o.disabled) : !1,
    c = ne.useMemo(
      () => Object.assign({ closeIcon: ne.createElement(uc, null) }, t),
      [t]
    ),
    f = ne.useMemo(
      () =>
        o === !1
          ? !1
          : o
          ? py(c, a, o)
          : a === !1
          ? !1
          : a
          ? py(c, a)
          : c.closable
          ? c
          : !1,
      [o, a, c]
    );
  return ne.useMemo(() => {
    if (f === !1) return [!1, null, s];
    const { closeIconRender: p } = c,
      { closeIcon: h } = f;
    let m = h;
    if (m != null) {
      p && (m = p(h));
      const S = cc(f, !0);
      Object.keys(S).length &&
        (m = ne.isValidElement(m)
          ? ne.cloneElement(m, S)
          : ne.createElement("span", Object.assign({}, S), m));
    }
    return [!0, m, s];
  }, [f, c]);
}
const I$ = () => nn() && window.document.documentElement,
  wc = (e) => {
    const { prefixCls: n, className: t, style: o, size: a, shape: s } = e,
      c = be({ [`${n}-lg`]: a === "large", [`${n}-sm`]: a === "small" }),
      f = be({
        [`${n}-circle`]: s === "circle",
        [`${n}-square`]: s === "square",
        [`${n}-round`]: s === "round",
      }),
      p = w.useMemo(
        () =>
          typeof a == "number"
            ? { width: a, height: a, lineHeight: `${a}px` }
            : {},
        [a]
      );
    return w.createElement("span", {
      className: be(n, c, f, t),
      style: Object.assign(Object.assign({}, p), o),
    });
  },
  N$ = new mt("ant-skeleton-loading", {
    "0%": { backgroundPosition: "100% 50%" },
    "100%": { backgroundPosition: "0 50%" },
  }),
  bc = (e) => ({ height: e, lineHeight: $e(e) }),
  Uo = (e) => Object.assign({ width: e }, bc(e)),
  M$ = (e) => ({
    background: e.skeletonLoadingBackground,
    backgroundSize: "400% 100%",
    animationName: N$,
    animationDuration: e.skeletonLoadingMotionDuration,
    animationTimingFunction: "ease",
    animationIterationCount: "infinite",
  }),
  Ud = (e, n) =>
    Object.assign(
      { width: n(e).mul(5).equal(), minWidth: n(e).mul(5).equal() },
      bc(e)
    ),
  A$ = (e) => {
    const {
      skeletonAvatarCls: n,
      gradientFromColor: t,
      controlHeight: o,
      controlHeightLG: a,
      controlHeightSM: s,
    } = e;
    return {
      [n]: Object.assign(
        { display: "inline-block", verticalAlign: "top", background: t },
        Uo(o)
      ),
      [`${n}${n}-circle`]: { borderRadius: "50%" },
      [`${n}${n}-lg`]: Object.assign({}, Uo(a)),
      [`${n}${n}-sm`]: Object.assign({}, Uo(s)),
    };
  },
  j$ = (e) => {
    const {
      controlHeight: n,
      borderRadiusSM: t,
      skeletonInputCls: o,
      controlHeightLG: a,
      controlHeightSM: s,
      gradientFromColor: c,
      calc: f,
    } = e;
    return {
      [o]: Object.assign(
        {
          display: "inline-block",
          verticalAlign: "top",
          background: c,
          borderRadius: t,
        },
        Ud(n, f)
      ),
      [`${o}-lg`]: Object.assign({}, Ud(a, f)),
      [`${o}-sm`]: Object.assign({}, Ud(s, f)),
    };
  },
  my = (e) => Object.assign({ width: e }, bc(e)),
  L$ = (e) => {
    const {
      skeletonImageCls: n,
      imageSizeBase: t,
      gradientFromColor: o,
      borderRadiusSM: a,
      calc: s,
    } = e;
    return {
      [n]: Object.assign(
        Object.assign(
          {
            display: "inline-flex",
            alignItems: "center",
            justifyContent: "center",
            verticalAlign: "middle",
            background: o,
            borderRadius: a,
          },
          my(s(t).mul(2).equal())
        ),
        {
          [`${n}-path`]: { fill: "#bfbfbf" },
          [`${n}-svg`]: Object.assign(Object.assign({}, my(t)), {
            maxWidth: s(t).mul(4).equal(),
            maxHeight: s(t).mul(4).equal(),
          }),
          [`${n}-svg${n}-svg-circle`]: { borderRadius: "50%" },
        }
      ),
      [`${n}${n}-circle`]: { borderRadius: "50%" },
    };
  },
  Wd = (e, n, t) => {
    const { skeletonButtonCls: o } = e;
    return {
      [`${t}${o}-circle`]: { width: n, minWidth: n, borderRadius: "50%" },
      [`${t}${o}-round`]: { borderRadius: n },
    };
  },
  qd = (e, n) =>
    Object.assign(
      { width: n(e).mul(2).equal(), minWidth: n(e).mul(2).equal() },
      bc(e)
    ),
  z$ = (e) => {
    const {
      borderRadiusSM: n,
      skeletonButtonCls: t,
      controlHeight: o,
      controlHeightLG: a,
      controlHeightSM: s,
      gradientFromColor: c,
      calc: f,
    } = e;
    return Object.assign(
      Object.assign(
        Object.assign(
          Object.assign(
            Object.assign(
              {
                [t]: Object.assign(
                  {
                    display: "inline-block",
                    verticalAlign: "top",
                    background: c,
                    borderRadius: n,
                    width: f(o).mul(2).equal(),
                    minWidth: f(o).mul(2).equal(),
                  },
                  qd(o, f)
                ),
              },
              Wd(e, o, t)
            ),
            { [`${t}-lg`]: Object.assign({}, qd(a, f)) }
          ),
          Wd(e, a, `${t}-lg`)
        ),
        { [`${t}-sm`]: Object.assign({}, qd(s, f)) }
      ),
      Wd(e, s, `${t}-sm`)
    );
  },
  D$ = (e) => {
    const {
      componentCls: n,
      skeletonAvatarCls: t,
      skeletonTitleCls: o,
      skeletonParagraphCls: a,
      skeletonButtonCls: s,
      skeletonInputCls: c,
      skeletonImageCls: f,
      controlHeight: p,
      controlHeightLG: h,
      controlHeightSM: m,
      gradientFromColor: S,
      padding: g,
      marginSM: x,
      borderRadius: _,
      titleHeight: C,
      blockRadius: y,
      paragraphLiHeight: O,
      controlHeightXS: E,
      paragraphMarginTop: k,
    } = e;
    return {
      [n]: {
        display: "table",
        width: "100%",
        [`${n}-header`]: {
          display: "table-cell",
          paddingInlineEnd: g,
          verticalAlign: "top",
          [t]: Object.assign(
            { display: "inline-block", verticalAlign: "top", background: S },
            Uo(p)
          ),
          [`${t}-circle`]: { borderRadius: "50%" },
          [`${t}-lg`]: Object.assign({}, Uo(h)),
          [`${t}-sm`]: Object.assign({}, Uo(m)),
        },
        [`${n}-content`]: {
          display: "table-cell",
          width: "100%",
          verticalAlign: "top",
          [o]: {
            width: "100%",
            height: C,
            background: S,
            borderRadius: y,
            [`+ ${a}`]: { marginBlockStart: m },
          },
          [a]: {
            padding: 0,
            "> li": {
              width: "100%",
              height: O,
              listStyle: "none",
              background: S,
              borderRadius: y,
              "+ li": { marginBlockStart: E },
            },
          },
          [`${a}> li:last-child:not(:first-child):not(:nth-child(2))`]: {
            width: "61%",
          },
        },
        [`&-round ${n}-content`]: { [`${o}, ${a} > li`]: { borderRadius: _ } },
      },
      [`${n}-with-avatar ${n}-content`]: {
        [o]: { marginBlockStart: x, [`+ ${a}`]: { marginBlockStart: k } },
      },
      [`${n}${n}-element`]: Object.assign(
        Object.assign(
          Object.assign(
            Object.assign({ display: "inline-block", width: "auto" }, z$(e)),
            A$(e)
          ),
          j$(e)
        ),
        L$(e)
      ),
      [`${n}${n}-block`]: {
        width: "100%",
        [s]: { width: "100%" },
        [c]: { width: "100%" },
      },
      [`${n}${n}-active`]: {
        [`
        ${o},
        ${a} > li,
        ${t},
        ${s},
        ${c},
        ${f}
      `]: Object.assign({}, M$(e)),
      },
    };
  },
  H$ = (e) => {
    const { colorFillContent: n, colorFill: t } = e,
      o = n,
      a = t;
    return {
      color: o,
      colorGradientEnd: a,
      gradientFromColor: o,
      gradientToColor: a,
      titleHeight: e.controlHeight / 2,
      blockRadius: e.borderRadiusSM,
      paragraphMarginTop: e.marginLG + e.marginXXS,
      paragraphLiHeight: e.controlHeight / 2,
    };
  },
  fa = ua(
    "Skeleton",
    (e) => {
      const { componentCls: n, calc: t } = e,
        o = fr(e, {
          skeletonAvatarCls: `${n}-avatar`,
          skeletonTitleCls: `${n}-title`,
          skeletonParagraphCls: `${n}-paragraph`,
          skeletonButtonCls: `${n}-button`,
          skeletonInputCls: `${n}-input`,
          skeletonImageCls: `${n}-image`,
          imageSizeBase: t(e.controlHeight).mul(1.5).equal(),
          borderRadius: 100,
          skeletonLoadingBackground: `linear-gradient(90deg, ${e.gradientFromColor} 25%, ${e.gradientToColor} 37%, ${e.gradientFromColor} 63%)`,
          skeletonLoadingMotionDuration: "1.4s",
        });
      return [D$(o)];
    },
    H$,
    {
      deprecatedTokens: [
        ["color", "gradientFromColor"],
        ["colorGradientEnd", "gradientToColor"],
      ],
    }
  ),
  B$ = (e) => {
    const {
        prefixCls: n,
        className: t,
        rootClassName: o,
        active: a,
        shape: s = "circle",
        size: c = "default",
      } = e,
      { getPrefixCls: f } = w.useContext(at),
      p = f("skeleton", n),
      [h, m, S] = fa(p),
      g = hc(e, ["prefixCls", "className"]),
      x = be(p, `${p}-element`, { [`${p}-active`]: a }, t, o, m, S);
    return h(
      w.createElement(
        "div",
        { className: x },
        w.createElement(
          wc,
          Object.assign({ prefixCls: `${p}-avatar`, shape: s, size: c }, g)
        )
      )
    );
  },
  V$ = (e) => {
    const {
        prefixCls: n,
        className: t,
        rootClassName: o,
        active: a,
        block: s = !1,
        size: c = "default",
      } = e,
      { getPrefixCls: f } = w.useContext(at),
      p = f("skeleton", n),
      [h, m, S] = fa(p),
      g = hc(e, ["prefixCls"]),
      x = be(
        p,
        `${p}-element`,
        { [`${p}-active`]: a, [`${p}-block`]: s },
        t,
        o,
        m,
        S
      );
    return h(
      w.createElement(
        "div",
        { className: x },
        w.createElement(
          wc,
          Object.assign({ prefixCls: `${p}-button`, size: c }, g)
        )
      )
    );
  },
  U$ =
    "M365.714286 329.142857q0 45.714286-32.036571 77.677714t-77.677714 32.036571-77.677714-32.036571-32.036571-77.677714 32.036571-77.677714 77.677714-32.036571 77.677714 32.036571 32.036571 77.677714zM950.857143 548.571429l0 256-804.571429 0 0-109.714286 182.857143-182.857143 91.428571 91.428571 292.571429-292.571429zM1005.714286 146.285714l-914.285714 0q-7.460571 0-12.873143 5.412571t-5.412571 12.873143l0 694.857143q0 7.460571 5.412571 12.873143t12.873143 5.412571l914.285714 0q7.460571 0 12.873143-5.412571t5.412571-12.873143l0-694.857143q0-7.460571-5.412571-12.873143t-12.873143-5.412571zM1097.142857 164.571429l0 694.857143q0 37.741714-26.843429 64.585143t-64.585143 26.843429l-914.285714 0q-37.741714 0-64.585143-26.843429t-26.843429-64.585143l0-694.857143q0-37.741714 26.843429-64.585143t64.585143-26.843429l914.285714 0q37.741714 0 64.585143 26.843429t26.843429 64.585143z",
  W$ = (e) => {
    const {
        prefixCls: n,
        className: t,
        rootClassName: o,
        style: a,
        active: s,
      } = e,
      { getPrefixCls: c } = w.useContext(at),
      f = c("skeleton", n),
      [p, h, m] = fa(f),
      S = be(f, `${f}-element`, { [`${f}-active`]: s }, t, o, h, m);
    return p(
      w.createElement(
        "div",
        { className: S },
        w.createElement(
          "div",
          { className: be(`${f}-image`, t), style: a },
          w.createElement(
            "svg",
            {
              viewBox: "0 0 1098 1024",
              xmlns: "http://www.w3.org/2000/svg",
              className: `${f}-image-svg`,
            },
            w.createElement("title", null, "Image placeholder"),
            w.createElement("path", { d: U$, className: `${f}-image-path` })
          )
        )
      )
    );
  },
  q$ = (e) => {
    const {
        prefixCls: n,
        className: t,
        rootClassName: o,
        active: a,
        block: s,
        size: c = "default",
      } = e,
      { getPrefixCls: f } = w.useContext(at),
      p = f("skeleton", n),
      [h, m, S] = fa(p),
      g = hc(e, ["prefixCls"]),
      x = be(
        p,
        `${p}-element`,
        { [`${p}-active`]: a, [`${p}-block`]: s },
        t,
        o,
        m,
        S
      );
    return h(
      w.createElement(
        "div",
        { className: x },
        w.createElement(
          wc,
          Object.assign({ prefixCls: `${p}-input`, size: c }, g)
        )
      )
    );
  },
  G$ = (e) => {
    const {
        prefixCls: n,
        className: t,
        rootClassName: o,
        style: a,
        active: s,
        children: c,
      } = e,
      { getPrefixCls: f } = w.useContext(at),
      p = f("skeleton", n),
      [h, m, S] = fa(p),
      g = be(p, `${p}-element`, { [`${p}-active`]: s }, m, t, o, S);
    return h(
      w.createElement(
        "div",
        { className: g },
        w.createElement("div", { className: be(`${p}-image`, t), style: a }, c)
      )
    );
  },
  K$ = (e, n) => {
    const { width: t, rows: o = 2 } = n;
    if (Array.isArray(t)) return t[e];
    if (o - 1 === e) return t;
  },
  Q$ = (e) => {
    const { prefixCls: n, className: t, style: o, rows: a = 0 } = e,
      s = Array.from({ length: a }).map((c, f) =>
        w.createElement("li", { key: f, style: { width: K$(f, e) } })
      );
    return w.createElement("ul", { className: be(n, t), style: o }, s);
  },
  Z$ = (e) => {
    let { prefixCls: n, className: t, width: o, style: a } = e;
    return w.createElement("h3", {
      className: be(n, t),
      style: Object.assign({ width: o }, a),
    });
  };
function Gd(e) {
  return e && typeof e == "object" ? e : {};
}
function X$(e, n) {
  return e && !n
    ? { size: "large", shape: "square" }
    : { size: "large", shape: "circle" };
}
function Y$(e, n) {
  return !e && n ? { width: "38%" } : e && n ? { width: "50%" } : {};
}
function J$(e, n) {
  const t = {};
  return (
    (!e || !n) && (t.width = "61%"), !e && n ? (t.rows = 3) : (t.rows = 2), t
  );
}
const da = (e) => {
  const {
      prefixCls: n,
      loading: t,
      className: o,
      rootClassName: a,
      style: s,
      children: c,
      avatar: f = !1,
      title: p = !0,
      paragraph: h = !0,
      active: m,
      round: S,
    } = e,
    { getPrefixCls: g, direction: x, className: _, style: C } = bS("skeleton"),
    y = g("skeleton", n),
    [O, E, k] = fa(y);
  if (t || !("loading" in e)) {
    const P = !!f,
      T = !!p,
      N = !!h;
    let R;
    if (P) {
      const L = Object.assign(
        Object.assign({ prefixCls: `${y}-avatar` }, X$(T, N)),
        Gd(f)
      );
      R = w.createElement(
        "div",
        { className: `${y}-header` },
        w.createElement(wc, Object.assign({}, L))
      );
    }
    let M;
    if (T || N) {
      let L;
      if (T) {
        const ee = Object.assign(
          Object.assign({ prefixCls: `${y}-title` }, Y$(P, N)),
          Gd(p)
        );
        L = w.createElement(Z$, Object.assign({}, ee));
      }
      let V;
      if (N) {
        const ee = Object.assign(
          Object.assign({ prefixCls: `${y}-paragraph` }, J$(P, T)),
          Gd(h)
        );
        V = w.createElement(Q$, Object.assign({}, ee));
      }
      M = w.createElement("div", { className: `${y}-content` }, L, V);
    }
    const I = be(
      y,
      {
        [`${y}-with-avatar`]: P,
        [`${y}-active`]: m,
        [`${y}-rtl`]: x === "rtl",
        [`${y}-round`]: S,
      },
      _,
      o,
      a,
      E,
      k
    );
    return O(
      w.createElement(
        "div",
        { className: I, style: Object.assign(Object.assign({}, C), s) },
        R,
        M
      )
    );
  }
  return c ?? null;
};
da.Button = V$;
da.Avatar = B$;
da.Input = q$;
da.Image = W$;
da.Node = G$;
function vy() {}
const eT = w.createContext({ add: vy, remove: vy });
function tT(e) {
  const n = w.useContext(eT),
    t = w.useRef(null);
  return $l((a) => {
    if (a) {
      const s = e ? a.querySelector(e) : a;
      n.add(s), (t.current = s);
    } else n.remove(t.current);
  });
}
const gy = () => {
    const {
      cancelButtonProps: e,
      cancelTextLocale: n,
      onCancel: t,
    } = w.useContext(Kl);
    return ne.createElement(Gl, Object.assign({ onClick: t }, e), n);
  },
  yy = () => {
    const {
      confirmLoading: e,
      okButtonProps: n,
      okType: t,
      okTextLocale: o,
      onOk: a,
    } = w.useContext(Kl);
    return ne.createElement(
      Gl,
      Object.assign({}, uw(t), { loading: e, onClick: a }, n),
      o
    );
  };
function Pw(e, n) {
  return ne.createElement(
    "span",
    { className: `${e}-close-x` },
    n || ne.createElement(uc, { className: `${e}-close-icon` })
  );
}
const kw = (e) => {
    const {
        okText: n,
        okType: t = "primary",
        cancelText: o,
        confirmLoading: a,
        onOk: s,
        onCancel: c,
        okButtonProps: f,
        cancelButtonProps: p,
        footer: h,
      } = e,
      [m] = Fp("Modal", mS()),
      S = n || (m == null ? void 0 : m.okText),
      g = o || (m == null ? void 0 : m.cancelText),
      x = {
        confirmLoading: a,
        okButtonProps: f,
        cancelButtonProps: p,
        okTextLocale: S,
        cancelTextLocale: g,
        okType: t,
        onOk: s,
        onCancel: c,
      },
      _ = ne.useMemo(() => x, ge(Object.values(x)));
    let C;
    return (
      typeof h == "function" || typeof h > "u"
        ? ((C = ne.createElement(
            ne.Fragment,
            null,
            ne.createElement(gy, null),
            ne.createElement(yy, null)
          )),
          typeof h == "function" && (C = h(C, { OkBtn: yy, CancelBtn: gy })),
          (C = ne.createElement(mw, { value: _ }, C)))
        : (C = h),
      ne.createElement(CS, { disabled: !1 }, C)
    );
  },
  nT = (e) => {
    const { componentCls: n } = e;
    return {
      [n]: {
        display: "flex",
        flexFlow: "row wrap",
        minWidth: 0,
        "&::before, &::after": { display: "flex" },
        "&-no-wrap": { flexWrap: "nowrap" },
        "&-start": { justifyContent: "flex-start" },
        "&-center": { justifyContent: "center" },
        "&-end": { justifyContent: "flex-end" },
        "&-space-between": { justifyContent: "space-between" },
        "&-space-around": { justifyContent: "space-around" },
        "&-space-evenly": { justifyContent: "space-evenly" },
        "&-top": { alignItems: "flex-start" },
        "&-middle": { alignItems: "center" },
        "&-bottom": { alignItems: "flex-end" },
      },
    };
  },
  rT = (e) => {
    const { componentCls: n } = e;
    return { [n]: { position: "relative", maxWidth: "100%", minHeight: 1 } };
  },
  iT = (e, n) => {
    const { prefixCls: t, componentCls: o, gridColumns: a } = e,
      s = {};
    for (let c = a; c >= 0; c--)
      c === 0
        ? ((s[`${o}${n}-${c}`] = { display: "none" }),
          (s[`${o}-push-${c}`] = { insetInlineStart: "auto" }),
          (s[`${o}-pull-${c}`] = { insetInlineEnd: "auto" }),
          (s[`${o}${n}-push-${c}`] = { insetInlineStart: "auto" }),
          (s[`${o}${n}-pull-${c}`] = { insetInlineEnd: "auto" }),
          (s[`${o}${n}-offset-${c}`] = { marginInlineStart: 0 }),
          (s[`${o}${n}-order-${c}`] = { order: 0 }))
        : ((s[`${o}${n}-${c}`] = [
            { "--ant-display": "block", display: "block" },
            {
              display: "var(--ant-display)",
              flex: `0 0 ${(c / a) * 100}%`,
              maxWidth: `${(c / a) * 100}%`,
            },
          ]),
          (s[`${o}${n}-push-${c}`] = { insetInlineStart: `${(c / a) * 100}%` }),
          (s[`${o}${n}-pull-${c}`] = { insetInlineEnd: `${(c / a) * 100}%` }),
          (s[`${o}${n}-offset-${c}`] = {
            marginInlineStart: `${(c / a) * 100}%`,
          }),
          (s[`${o}${n}-order-${c}`] = { order: c }));
    return (s[`${o}${n}-flex`] = { flex: `var(--${t}${n}-flex)` }), s;
  },
  ap = (e, n) => iT(e, n),
  oT = (e, n, t) => ({
    [`@media (min-width: ${$e(n)})`]: Object.assign({}, ap(e, t)),
  }),
  aT = () => ({}),
  lT = () => ({});
ua("Grid", nT, aT);
const $w = (e) => ({
  xs: e.screenXSMin,
  sm: e.screenSMMin,
  md: e.screenMDMin,
  lg: e.screenLGMin,
  xl: e.screenXLMin,
  xxl: e.screenXXLMin,
});
ua(
  "Grid",
  (e) => {
    const n = fr(e, { gridColumns: 24 }),
      t = $w(n);
    return (
      delete t.xs,
      [
        rT(n),
        ap(n, ""),
        ap(n, "-xs"),
        Object.keys(t)
          .map((o) => oT(n, t[o], `-${o}`))
          .reduce((o, a) => Object.assign(Object.assign({}, o), a), {}),
      ]
    );
  },
  lT
);
function Sy(e) {
  return { position: e, inset: 0 };
}
const sT = (e) => {
    const { componentCls: n, antCls: t } = e;
    return [
      {
        [`${n}-root`]: {
          [`${n}${t}-zoom-enter, ${n}${t}-zoom-appear`]: {
            transform: "none",
            opacity: 0,
            animationDuration: e.motionDurationSlow,
            userSelect: "none",
          },
          [`${n}${t}-zoom-leave ${n}-content`]: { pointerEvents: "none" },
          [`${n}-mask`]: Object.assign(Object.assign({}, Sy("fixed")), {
            zIndex: e.zIndexPopupBase,
            height: "100%",
            backgroundColor: e.colorBgMask,
            pointerEvents: "none",
            [`${n}-hidden`]: { display: "none" },
          }),
          [`${n}-wrap`]: Object.assign(Object.assign({}, Sy("fixed")), {
            zIndex: e.zIndexPopupBase,
            overflow: "auto",
            outline: 0,
            WebkitOverflowScrolling: "touch",
          }),
        },
      },
      { [`${n}-root`]: kP(e) },
    ];
  },
  uT = (e) => {
    const { componentCls: n } = e;
    return [
      {
        [`${n}-root`]: {
          [`${n}-wrap-rtl`]: { direction: "rtl" },
          [`${n}-centered`]: {
            textAlign: "center",
            "&::before": {
              display: "inline-block",
              width: 0,
              height: "100%",
              verticalAlign: "middle",
              content: '""',
            },
            [n]: {
              top: 0,
              display: "inline-block",
              paddingBottom: 0,
              textAlign: "start",
              verticalAlign: "middle",
            },
          },
          [`@media (max-width: ${e.screenSMMax}px)`]: {
            [n]: {
              maxWidth: "calc(100vw - 16px)",
              margin: `${$e(e.marginXS)} auto`,
            },
            [`${n}-centered`]: { [n]: { flex: 1 } },
          },
        },
      },
      {
        [n]: Object.assign(Object.assign({}, $S(e)), {
          pointerEvents: "none",
          position: "relative",
          top: 100,
          width: "auto",
          maxWidth: `calc(100vw - ${$e(e.calc(e.margin).mul(2).equal())})`,
          margin: "0 auto",
          paddingBottom: e.paddingLG,
          [`${n}-title`]: {
            margin: 0,
            color: e.titleColor,
            fontWeight: e.fontWeightStrong,
            fontSize: e.titleFontSize,
            lineHeight: e.titleLineHeight,
            wordWrap: "break-word",
          },
          [`${n}-content`]: {
            position: "relative",
            backgroundColor: e.contentBg,
            backgroundClip: "padding-box",
            border: 0,
            borderRadius: e.borderRadiusLG,
            boxShadow: e.boxShadow,
            pointerEvents: "auto",
            padding: e.contentPadding,
          },
          [`${n}-close`]: Object.assign(
            {
              position: "absolute",
              top: e
                .calc(e.modalHeaderHeight)
                .sub(e.modalCloseBtnSize)
                .div(2)
                .equal(),
              insetInlineEnd: e
                .calc(e.modalHeaderHeight)
                .sub(e.modalCloseBtnSize)
                .div(2)
                .equal(),
              zIndex: e.calc(e.zIndexPopupBase).add(10).equal(),
              padding: 0,
              color: e.modalCloseIconColor,
              fontWeight: e.fontWeightStrong,
              lineHeight: 1,
              textDecoration: "none",
              background: "transparent",
              borderRadius: e.borderRadiusSM,
              width: e.modalCloseBtnSize,
              height: e.modalCloseBtnSize,
              border: 0,
              outline: 0,
              cursor: "pointer",
              transition: `color ${e.motionDurationMid}, background-color ${e.motionDurationMid}`,
              "&-x": {
                display: "flex",
                fontSize: e.fontSizeLG,
                fontStyle: "normal",
                lineHeight: $e(e.modalCloseBtnSize),
                justifyContent: "center",
                textTransform: "none",
                textRendering: "auto",
              },
              "&:disabled": { pointerEvents: "none" },
              "&:hover": {
                color: e.modalCloseIconHoverColor,
                backgroundColor: e.colorBgTextHover,
                textDecoration: "none",
              },
              "&:active": { backgroundColor: e.colorBgTextActive },
            },
            Np(e)
          ),
          [`${n}-header`]: {
            color: e.colorText,
            background: e.headerBg,
            borderRadius: `${$e(e.borderRadiusLG)} ${$e(e.borderRadiusLG)} 0 0`,
            marginBottom: e.headerMarginBottom,
            padding: e.headerPadding,
            borderBottom: e.headerBorderBottom,
          },
          [`${n}-body`]: {
            fontSize: e.fontSize,
            lineHeight: e.lineHeight,
            wordWrap: "break-word",
            padding: e.bodyPadding,
            [`${n}-body-skeleton`]: {
              width: "100%",
              height: "100%",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
              margin: `${$e(e.margin)} auto`,
            },
          },
          [`${n}-footer`]: {
            textAlign: "end",
            background: e.footerBg,
            marginTop: e.footerMarginTop,
            padding: e.footerPadding,
            borderTop: e.footerBorderTop,
            borderRadius: e.footerBorderRadius,
            [`> ${e.antCls}-btn + ${e.antCls}-btn`]: {
              marginInlineStart: e.marginXS,
            },
          },
          [`${n}-open`]: { overflow: "hidden" },
        }),
      },
      {
        [`${n}-pure-panel`]: {
          top: "auto",
          padding: 0,
          display: "flex",
          flexDirection: "column",
          [`${n}-content,
          ${n}-body,
          ${n}-confirm-body-wrapper`]: {
            display: "flex",
            flexDirection: "column",
            flex: "auto",
          },
          [`${n}-confirm-body`]: { marginBottom: "auto" },
        },
      },
    ];
  },
  cT = (e) => {
    const { componentCls: n } = e;
    return {
      [`${n}-root`]: {
        [`${n}-wrap-rtl`]: {
          direction: "rtl",
          [`${n}-confirm-body`]: { direction: "rtl" },
        },
      },
    };
  },
  fT = (e) => {
    const { componentCls: n } = e,
      t = $w(e);
    delete t.xs;
    const o = Object.keys(t).map((a) => ({
      [`@media (min-width: ${$e(t[a])})`]: {
        width: `var(--${n.replace(".", "")}-${a}-width)`,
      },
    }));
    return {
      [`${n}-root`]: {
        [n]: [{ width: `var(--${n.replace(".", "")}-xs-width)` }].concat(ge(o)),
      },
    };
  },
  Tw = (e) => {
    const n = e.padding,
      t = e.fontSizeHeading5,
      o = e.lineHeightHeading5;
    return fr(e, {
      modalHeaderHeight: e
        .calc(e.calc(o).mul(t).equal())
        .add(e.calc(n).mul(2).equal())
        .equal(),
      modalFooterBorderColorSplit: e.colorSplit,
      modalFooterBorderStyle: e.lineType,
      modalFooterBorderWidth: e.lineWidth,
      modalCloseIconColor: e.colorIcon,
      modalCloseIconHoverColor: e.colorIconHover,
      modalCloseBtnSize: e.controlHeight,
      modalConfirmIconSize: e.fontHeight,
      modalTitleHeight: e.calc(e.titleFontSize).mul(e.titleLineHeight).equal(),
    });
  },
  Rw = (e) => ({
    footerBg: "transparent",
    headerBg: e.colorBgElevated,
    titleLineHeight: e.lineHeightHeading5,
    titleFontSize: e.fontSizeHeading5,
    contentBg: e.colorBgElevated,
    titleColor: e.colorTextHeading,
    contentPadding: e.wireframe
      ? 0
      : `${$e(e.paddingMD)} ${$e(e.paddingContentHorizontalLG)}`,
    headerPadding: e.wireframe ? `${$e(e.padding)} ${$e(e.paddingLG)}` : 0,
    headerBorderBottom: e.wireframe
      ? `${$e(e.lineWidth)} ${e.lineType} ${e.colorSplit}`
      : "none",
    headerMarginBottom: e.wireframe ? 0 : e.marginXS,
    bodyPadding: e.wireframe ? e.paddingLG : 0,
    footerPadding: e.wireframe ? `${$e(e.paddingXS)} ${$e(e.padding)}` : 0,
    footerBorderTop: e.wireframe
      ? `${$e(e.lineWidth)} ${e.lineType} ${e.colorSplit}`
      : "none",
    footerBorderRadius: e.wireframe
      ? `0 0 ${$e(e.borderRadiusLG)} ${$e(e.borderRadiusLG)}`
      : 0,
    footerMarginTop: e.wireframe ? 0 : e.marginSM,
    confirmBodyPadding: e.wireframe
      ? `${$e(e.padding * 2)} ${$e(e.padding * 2)} ${$e(e.paddingLG)}`
      : 0,
    confirmIconMarginInlineEnd: e.wireframe ? e.margin : e.marginSM,
    confirmBtnsMarginTop: e.wireframe ? e.marginLG : e.marginSM,
  }),
  Fw = ua(
    "Modal",
    (e) => {
      const n = Tw(e);
      return [uT(n), cT(n), sT(n), DP(n, "zoom"), fT(n)];
    },
    Rw,
    { unitless: { titleLineHeight: !0 } }
  );
var dT = function (e, n) {
  var t = {};
  for (var o in e)
    Object.prototype.hasOwnProperty.call(e, o) &&
      n.indexOf(o) < 0 &&
      (t[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var a = 0, o = Object.getOwnPropertySymbols(e); a < o.length; a++)
      n.indexOf(o[a]) < 0 &&
        Object.prototype.propertyIsEnumerable.call(e, o[a]) &&
        (t[o[a]] = e[o[a]]);
  return t;
};
let lp;
const hT = (e) => {
  (lp = { x: e.pageX, y: e.pageY }),
    setTimeout(() => {
      lp = null;
    }, 100);
};
I$() && document.documentElement.addEventListener("click", hT, !0);
const Iw = (e) => {
    var n;
    const {
        getPopupContainer: t,
        getPrefixCls: o,
        direction: a,
        modal: s,
      } = w.useContext(at),
      c = (fe) => {
        const { onCancel: ce } = e;
        ce == null || ce(fe);
      },
      f = (fe) => {
        const { onOk: ce } = e;
        ce == null || ce(fe);
      },
      {
        prefixCls: p,
        className: h,
        rootClassName: m,
        open: S,
        wrapClassName: g,
        centered: x,
        getContainer: _,
        focusTriggerAfterClose: C = !0,
        style: y,
        visible: O,
        width: E = 520,
        footer: k,
        classNames: P,
        styles: T,
        children: N,
        loading: R,
      } = e,
      M = dT(e, [
        "prefixCls",
        "className",
        "rootClassName",
        "open",
        "wrapClassName",
        "centered",
        "getContainer",
        "focusTriggerAfterClose",
        "style",
        "visible",
        "width",
        "footer",
        "classNames",
        "styles",
        "children",
        "loading",
      ]),
      I = o("modal", p),
      L = o(),
      V = fc(I),
      [ee, Y, J] = Fw(I, V),
      le = be(g, {
        [`${I}-centered`]: x ?? (s == null ? void 0 : s.centered),
        [`${I}-wrap-rtl`]: a === "rtl",
      }),
      B =
        k !== null && !R
          ? w.createElement(kw, Object.assign({}, e, { onOk: f, onCancel: c }))
          : null,
      [D, j, Q] = F$(dy(e), dy(s), {
        closable: !0,
        closeIcon: w.createElement(uc, { className: `${I}-close-icon` }),
        closeIconRender: (fe) => Pw(I, fe),
      }),
      G = tT(`.${I}-content`),
      [$, H] = HO("Modal", M.zIndex),
      [se, X] = w.useMemo(
        () => (E && typeof E == "object" ? [void 0, E] : [E, void 0]),
        [E]
      ),
      ie = w.useMemo(() => {
        const fe = {};
        return (
          X &&
            Object.keys(X).forEach((ce) => {
              const Se = X[ce];
              Se !== void 0 &&
                (fe[`--${I}-${ce}-width`] =
                  typeof Se == "number" ? `${Se}px` : Se);
            }),
          fe
        );
      }, [X]);
    return ee(
      w.createElement(
        T$,
        { form: !0, space: !0 },
        w.createElement(
          rw.Provider,
          { value: H },
          w.createElement(
            ww,
            Object.assign({ width: se }, M, {
              zIndex: $,
              getContainer: _ === void 0 ? t : _,
              prefixCls: I,
              rootClassName: be(Y, m, J, V),
              footer: B,
              visible: S ?? O,
              mousePosition:
                (n = M.mousePosition) !== null && n !== void 0 ? n : lp,
              onClose: c,
              closable: D && { disabled: Q, closeIcon: j },
              closeIcon: j,
              focusTriggerAfterClose: C,
              transitionName: Gu(L, "zoom", e.transitionName),
              maskTransitionName: Gu(L, "fade", e.maskTransitionName),
              className: be(Y, h, s == null ? void 0 : s.className),
              style: Object.assign(
                Object.assign(
                  Object.assign({}, s == null ? void 0 : s.style),
                  y
                ),
                ie
              ),
              classNames: Object.assign(
                Object.assign(
                  Object.assign({}, s == null ? void 0 : s.classNames),
                  P
                ),
                { wrapper: be(le, P == null ? void 0 : P.wrapper) }
              ),
              styles: Object.assign(
                Object.assign({}, s == null ? void 0 : s.styles),
                T
              ),
              panelRef: G,
            }),
            R
              ? w.createElement(da, {
                  active: !0,
                  title: !1,
                  paragraph: { rows: 4 },
                  className: `${I}-body-skeleton`,
                })
              : N
          )
        )
      )
    );
  },
  pT = (e) => {
    const {
        componentCls: n,
        titleFontSize: t,
        titleLineHeight: o,
        modalConfirmIconSize: a,
        fontSize: s,
        lineHeight: c,
        modalTitleHeight: f,
        fontHeight: p,
        confirmBodyPadding: h,
      } = e,
      m = `${n}-confirm`;
    return {
      [m]: {
        "&-rtl": { direction: "rtl" },
        [`${e.antCls}-modal-header`]: { display: "none" },
        [`${m}-body-wrapper`]: Object.assign({}, d2()),
        [`&${n} ${n}-body`]: { padding: h },
        [`${m}-body`]: {
          display: "flex",
          flexWrap: "nowrap",
          alignItems: "start",
          [`> ${e.iconCls}`]: {
            flex: "none",
            fontSize: a,
            marginInlineEnd: e.confirmIconMarginInlineEnd,
            marginTop: e.calc(e.calc(p).sub(a).equal()).div(2).equal(),
          },
          [`&-has-title > ${e.iconCls}`]: {
            marginTop: e.calc(e.calc(f).sub(a).equal()).div(2).equal(),
          },
        },
        [`${m}-paragraph`]: {
          display: "flex",
          flexDirection: "column",
          flex: "auto",
          rowGap: e.marginXS,
          maxWidth: `calc(100% - ${$e(e.marginSM)})`,
        },
        [`${e.iconCls} + ${m}-paragraph`]: {
          maxWidth: `calc(100% - ${$e(
            e.calc(e.modalConfirmIconSize).add(e.marginSM).equal()
          )})`,
        },
        [`${m}-title`]: {
          color: e.colorTextHeading,
          fontWeight: e.fontWeightStrong,
          fontSize: t,
          lineHeight: o,
        },
        [`${m}-content`]: { color: e.colorText, fontSize: s, lineHeight: c },
        [`${m}-btns`]: {
          textAlign: "end",
          marginTop: e.confirmBtnsMarginTop,
          [`${e.antCls}-btn + ${e.antCls}-btn`]: {
            marginBottom: 0,
            marginInlineStart: e.marginXS,
          },
        },
      },
      [`${m}-error ${m}-body > ${e.iconCls}`]: { color: e.colorError },
      [`${m}-warning ${m}-body > ${e.iconCls},
        ${m}-confirm ${m}-body > ${e.iconCls}`]: { color: e.colorWarning },
      [`${m}-info ${m}-body > ${e.iconCls}`]: { color: e.colorInfo },
      [`${m}-success ${m}-body > ${e.iconCls}`]: { color: e.colorSuccess },
    };
  },
  mT = Mp(
    ["Modal", "confirm"],
    (e) => {
      const n = Tw(e);
      return [pT(n)];
    },
    Rw,
    { order: -1e3 }
  );
var vT = function (e, n) {
  var t = {};
  for (var o in e)
    Object.prototype.hasOwnProperty.call(e, o) &&
      n.indexOf(o) < 0 &&
      (t[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var a = 0, o = Object.getOwnPropertySymbols(e); a < o.length; a++)
      n.indexOf(o[a]) < 0 &&
        Object.prototype.propertyIsEnumerable.call(e, o[a]) &&
        (t[o[a]] = e[o[a]]);
  return t;
};
function Nw(e) {
  const {
      prefixCls: n,
      icon: t,
      okText: o,
      cancelText: a,
      confirmPrefixCls: s,
      type: c,
      okCancel: f,
      footer: p,
      locale: h,
    } = e,
    m = vT(e, [
      "prefixCls",
      "icon",
      "okText",
      "cancelText",
      "confirmPrefixCls",
      "type",
      "okCancel",
      "footer",
      "locale",
    ]);
  let S = t;
  if (!t && t !== null)
    switch (c) {
      case "info":
        S = w.createElement(JS, null);
        break;
      case "success":
        S = w.createElement(ZS, null);
        break;
      case "error":
        S = w.createElement(XS, null);
        break;
      default:
        S = w.createElement(YS, null);
    }
  const g = f ?? c === "confirm",
    x = e.autoFocusButton === null ? !1 : e.autoFocusButton || "ok",
    [_] = Fp("Modal"),
    C = h || _,
    y =
      o ||
      (g ? (C == null ? void 0 : C.okText) : C == null ? void 0 : C.justOkText),
    O = a || (C == null ? void 0 : C.cancelText),
    E = Object.assign(
      {
        autoFocusButton: x,
        cancelTextLocale: O,
        okTextLocale: y,
        mergedOkCancel: g,
      },
      m
    ),
    k = w.useMemo(() => E, ge(Object.values(E))),
    P = w.createElement(
      w.Fragment,
      null,
      w.createElement(q0, null),
      w.createElement(G0, null)
    ),
    T = e.title !== void 0 && e.title !== null,
    N = `${s}-body`;
  return w.createElement(
    "div",
    { className: `${s}-body-wrapper` },
    w.createElement(
      "div",
      { className: be(N, { [`${N}-has-title`]: T }) },
      S,
      w.createElement(
        "div",
        { className: `${s}-paragraph` },
        T && w.createElement("span", { className: `${s}-title` }, e.title),
        w.createElement("div", { className: `${s}-content` }, e.content)
      )
    ),
    p === void 0 || typeof p == "function"
      ? w.createElement(
          mw,
          { value: k },
          w.createElement(
            "div",
            { className: `${s}-btns` },
            typeof p == "function" ? p(P, { OkBtn: G0, CancelBtn: q0 }) : P
          )
        )
      : p,
    w.createElement(mT, { prefixCls: n })
  );
}
const gT = (e) => {
    const {
        close: n,
        zIndex: t,
        maskStyle: o,
        direction: a,
        prefixCls: s,
        wrapClassName: c,
        rootPrefixCls: f,
        bodyStyle: p,
        closable: h = !1,
        onConfirm: m,
        styles: S,
      } = e,
      g = `${s}-confirm`,
      x = e.width || 416,
      _ = e.style || {},
      C = e.mask === void 0 ? !0 : e.mask,
      y = e.maskClosable === void 0 ? !1 : e.maskClosable,
      O = be(g, `${g}-${e.type}`, { [`${g}-rtl`]: a === "rtl" }, e.className),
      [, E] = Fr(),
      k = w.useMemo(() => (t !== void 0 ? t : E.zIndexPopupBase + iw), [t, E]);
    return w.createElement(
      Iw,
      Object.assign({}, e, {
        className: O,
        wrapClassName: be({ [`${g}-centered`]: !!e.centered }, c),
        onCancel: () => {
          n == null || n({ triggerCancel: !0 }), m == null || m(!1);
        },
        title: "",
        footer: null,
        transitionName: Gu(f || "", "zoom", e.transitionName),
        maskTransitionName: Gu(f || "", "fade", e.maskTransitionName),
        mask: C,
        maskClosable: y,
        style: _,
        styles: Object.assign({ body: p, mask: o }, S),
        width: x,
        zIndex: k,
        closable: h,
      }),
      w.createElement(Nw, Object.assign({}, e, { confirmPrefixCls: g }))
    );
  },
  Mw = (e) => {
    const { rootPrefixCls: n, iconPrefixCls: t, direction: o, theme: a } = e;
    return w.createElement(
      dr,
      { prefixCls: n, iconPrefixCls: t, direction: o, theme: a },
      w.createElement(gT, Object.assign({}, e))
    );
  },
  zi = [];
let Aw = "";
function jw() {
  return Aw;
}
const yT = (e) => {
  var n, t;
  const { prefixCls: o, getContainer: a, direction: s } = e,
    c = mS(),
    f = w.useContext(at),
    p = jw() || f.getPrefixCls(),
    h = o || `${p}-modal`;
  let m = a;
  return (
    m === !1 && (m = void 0),
    ne.createElement(
      Mw,
      Object.assign({}, e, {
        rootPrefixCls: p,
        prefixCls: h,
        iconPrefixCls: f.iconPrefixCls,
        theme: f.theme,
        direction: s ?? f.direction,
        locale:
          (t = (n = f.locale) === null || n === void 0 ? void 0 : n.Modal) !==
            null && t !== void 0
            ? t
            : c,
        getContainer: m,
      })
    )
  );
};
function Xl(e) {
  const n = WS(),
    t = document.createDocumentFragment();
  let o = Object.assign(Object.assign({}, e), { close: p, open: !0 }),
    a,
    s;
  function c() {
    for (var m, S = arguments.length, g = new Array(S), x = 0; x < S; x++)
      g[x] = arguments[x];
    if (g.some((y) => (y == null ? void 0 : y.triggerCancel))) {
      var C;
      (m = e.onCancel) === null ||
        m === void 0 ||
        (C = m).call.apply(C, [e, () => {}].concat(ge(g.slice(1))));
    }
    for (let y = 0; y < zi.length; y++)
      if (zi[y] === p) {
        zi.splice(y, 1);
        break;
      }
    s();
  }
  function f(m) {
    clearTimeout(a),
      (a = setTimeout(() => {
        const S = n.getPrefixCls(void 0, jw()),
          g = n.getIconPrefixCls(),
          x = n.getTheme(),
          _ = ne.createElement(yT, Object.assign({}, m));
        s = jp()(
          ne.createElement(
            dr,
            { prefixCls: S, iconPrefixCls: g, theme: x },
            n.holderRender ? n.holderRender(_) : _
          ),
          t
        );
      }));
  }
  function p() {
    for (var m = arguments.length, S = new Array(m), g = 0; g < m; g++)
      S[g] = arguments[g];
    (o = Object.assign(Object.assign({}, o), {
      open: !1,
      afterClose: () => {
        typeof e.afterClose == "function" && e.afterClose(), c.apply(this, S);
      },
    })),
      o.visible && delete o.visible,
      f(o);
  }
  function h(m) {
    typeof m == "function"
      ? (o = m(o))
      : (o = Object.assign(Object.assign({}, o), m)),
      f(o);
  }
  return f(o), zi.push(p), { destroy: p, update: h };
}
function Lw(e) {
  return Object.assign(Object.assign({}, e), { type: "warning" });
}
function zw(e) {
  return Object.assign(Object.assign({}, e), { type: "info" });
}
function Dw(e) {
  return Object.assign(Object.assign({}, e), { type: "success" });
}
function Hw(e) {
  return Object.assign(Object.assign({}, e), { type: "error" });
}
function Bw(e) {
  return Object.assign(Object.assign({}, e), { type: "confirm" });
}
function ST(e) {
  let { rootPrefixCls: n } = e;
  Aw = n;
}
var wT = function (e, n) {
  var t = {};
  for (var o in e)
    Object.prototype.hasOwnProperty.call(e, o) &&
      n.indexOf(o) < 0 &&
      (t[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var a = 0, o = Object.getOwnPropertySymbols(e); a < o.length; a++)
      n.indexOf(o[a]) < 0 &&
        Object.prototype.propertyIsEnumerable.call(e, o[a]) &&
        (t[o[a]] = e[o[a]]);
  return t;
};
const bT = (e, n) => {
    var t,
      { afterClose: o, config: a } = e,
      s = wT(e, ["afterClose", "config"]);
    const [c, f] = w.useState(!0),
      [p, h] = w.useState(a),
      { direction: m, getPrefixCls: S } = w.useContext(at),
      g = S("modal"),
      x = S(),
      _ = () => {
        var E;
        o(), (E = p.afterClose) === null || E === void 0 || E.call(p);
      },
      C = function () {
        var E;
        f(!1);
        for (var k = arguments.length, P = new Array(k), T = 0; T < k; T++)
          P[T] = arguments[T];
        if (P.some((M) => (M == null ? void 0 : M.triggerCancel))) {
          var R;
          (E = p.onCancel) === null ||
            E === void 0 ||
            (R = E).call.apply(R, [p, () => {}].concat(ge(P.slice(1))));
        }
      };
    w.useImperativeHandle(n, () => ({
      destroy: C,
      update: (E) => {
        h((k) => Object.assign(Object.assign({}, k), E));
      },
    }));
    const y =
        (t = p.okCancel) !== null && t !== void 0 ? t : p.type === "confirm",
      [O] = Fp("Modal", Zi.Modal);
    return w.createElement(
      Mw,
      Object.assign(
        { prefixCls: g, rootPrefixCls: x },
        p,
        {
          close: C,
          open: c,
          afterClose: _,
          okText:
            p.okText ||
            (y
              ? O == null
                ? void 0
                : O.okText
              : O == null
              ? void 0
              : O.justOkText),
          direction: p.direction || m,
          cancelText: p.cancelText || (O == null ? void 0 : O.cancelText),
        },
        s
      )
    );
  },
  CT = w.forwardRef(bT);
let wy = 0;
const _T = w.memo(
  w.forwardRef((e, n) => {
    const [t, o] = BO();
    return (
      w.useImperativeHandle(n, () => ({ patchElement: o }), []),
      w.createElement(w.Fragment, null, t)
    );
  })
);
function xT() {
  const e = w.useRef(null),
    [n, t] = w.useState([]);
  w.useEffect(() => {
    n.length &&
      (ge(n).forEach((c) => {
        c();
      }),
      t([]));
  }, [n]);
  const o = w.useCallback(
    (s) =>
      function (f) {
        var p;
        wy += 1;
        const h = w.createRef();
        let m;
        const S = new Promise((y) => {
          m = y;
        });
        let g = !1,
          x;
        const _ = w.createElement(CT, {
          key: `modal-${wy}`,
          config: s(f),
          ref: h,
          afterClose: () => {
            x == null || x();
          },
          isSilent: () => g,
          onConfirm: (y) => {
            m(y);
          },
        });
        return (
          (x =
            (p = e.current) === null || p === void 0
              ? void 0
              : p.patchElement(_)),
          x && zi.push(x),
          {
            destroy: () => {
              function y() {
                var O;
                (O = h.current) === null || O === void 0 || O.destroy();
              }
              h.current ? y() : t((O) => [].concat(ge(O), [y]));
            },
            update: (y) => {
              function O() {
                var E;
                (E = h.current) === null || E === void 0 || E.update(y);
              }
              h.current ? O() : t((E) => [].concat(ge(E), [O]));
            },
            then: (y) => ((g = !0), S.then(y)),
          }
        );
      },
    []
  );
  return [
    w.useMemo(
      () => ({
        info: o(zw),
        success: o(Dw),
        error: o(Hw),
        warning: o(Lw),
        confirm: o(Bw),
      }),
      []
    ),
    w.createElement(_T, { key: "modal-holder", ref: e }),
  ];
}
const ET = (e) => {
    const {
        componentCls: n,
        notificationMarginEdge: t,
        animationMaxHeight: o,
      } = e,
      a = `${n}-notice`,
      s = new mt("antNotificationFadeIn", {
        "0%": { transform: "translate3d(100%, 0, 0)", opacity: 0 },
        "100%": { transform: "translate3d(0, 0, 0)", opacity: 1 },
      }),
      c = new mt("antNotificationTopFadeIn", {
        "0%": { top: -o, opacity: 0 },
        "100%": { top: 0, opacity: 1 },
      }),
      f = new mt("antNotificationBottomFadeIn", {
        "0%": { bottom: e.calc(o).mul(-1).equal(), opacity: 0 },
        "100%": { bottom: 0, opacity: 1 },
      }),
      p = new mt("antNotificationLeftFadeIn", {
        "0%": { transform: "translate3d(-100%, 0, 0)", opacity: 0 },
        "100%": { transform: "translate3d(0, 0, 0)", opacity: 1 },
      });
    return {
      [n]: {
        [`&${n}-top, &${n}-bottom`]: {
          marginInline: 0,
          [a]: { marginInline: "auto auto" },
        },
        [`&${n}-top`]: {
          [`${n}-fade-enter${n}-fade-enter-active, ${n}-fade-appear${n}-fade-appear-active`]:
            { animationName: c },
        },
        [`&${n}-bottom`]: {
          [`${n}-fade-enter${n}-fade-enter-active, ${n}-fade-appear${n}-fade-appear-active`]:
            { animationName: f },
        },
        [`&${n}-topRight, &${n}-bottomRight`]: {
          [`${n}-fade-enter${n}-fade-enter-active, ${n}-fade-appear${n}-fade-appear-active`]:
            { animationName: s },
        },
        [`&${n}-topLeft, &${n}-bottomLeft`]: {
          marginRight: { value: 0, _skip_check_: !0 },
          marginLeft: { value: t, _skip_check_: !0 },
          [a]: { marginInlineEnd: "auto", marginInlineStart: 0 },
          [`${n}-fade-enter${n}-fade-enter-active, ${n}-fade-appear${n}-fade-appear-active`]:
            { animationName: p },
        },
      },
    };
  },
  OT = ["top", "topLeft", "topRight", "bottom", "bottomLeft", "bottomRight"],
  PT = {
    topLeft: "left",
    topRight: "right",
    bottomLeft: "left",
    bottomRight: "right",
    top: "left",
    bottom: "left",
  },
  kT = (e, n) => {
    const { componentCls: t } = e;
    return {
      [`${t}-${n}`]: {
        [`&${t}-stack > ${t}-notice-wrapper`]: {
          [n.startsWith("top") ? "top" : "bottom"]: 0,
          [PT[n]]: { value: 0, _skip_check_: !0 },
        },
      },
    };
  },
  $T = (e) => {
    const n = {};
    for (let t = 1; t < e.notificationStackLayer; t++)
      n[`&:nth-last-child(${t + 1})`] = {
        overflow: "hidden",
        [`& > ${e.componentCls}-notice`]: {
          opacity: 0,
          transition: `opacity ${e.motionDurationMid}`,
        },
      };
    return Object.assign(
      {
        [`&:not(:nth-last-child(-n+${e.notificationStackLayer}))`]: {
          opacity: 0,
          overflow: "hidden",
          color: "transparent",
          pointerEvents: "none",
        },
      },
      n
    );
  },
  TT = (e) => {
    const n = {};
    for (let t = 1; t < e.notificationStackLayer; t++)
      n[`&:nth-last-child(${t + 1})`] = {
        background: e.colorBgBlur,
        backdropFilter: "blur(10px)",
        "-webkit-backdrop-filter": "blur(10px)",
      };
    return Object.assign({}, n);
  },
  RT = (e) => {
    const { componentCls: n } = e;
    return Object.assign(
      {
        [`${n}-stack`]: {
          [`& > ${n}-notice-wrapper`]: Object.assign(
            {
              transition: `transform ${e.motionDurationSlow}, backdrop-filter 0s`,
              willChange: "transform, opacity",
              position: "absolute",
            },
            $T(e)
          ),
        },
        [`${n}-stack:not(${n}-stack-expanded)`]: {
          [`& > ${n}-notice-wrapper`]: Object.assign({}, TT(e)),
        },
        [`${n}-stack${n}-stack-expanded`]: {
          [`& > ${n}-notice-wrapper`]: {
            "&:not(:nth-last-child(-n + 1))": {
              opacity: 1,
              overflow: "unset",
              color: "inherit",
              pointerEvents: "auto",
              [`& > ${e.componentCls}-notice`]: { opacity: 1 },
            },
            "&:after": {
              content: '""',
              position: "absolute",
              height: e.margin,
              width: "100%",
              insetInline: 0,
              bottom: e.calc(e.margin).mul(-1).equal(),
              background: "transparent",
              pointerEvents: "auto",
            },
          },
        },
      },
      OT.map((t) => kT(e, t)).reduce(
        (t, o) => Object.assign(Object.assign({}, t), o),
        {}
      )
    );
  },
  Vw = (e) => {
    const {
        iconCls: n,
        componentCls: t,
        boxShadow: o,
        fontSizeLG: a,
        notificationMarginBottom: s,
        borderRadiusLG: c,
        colorSuccess: f,
        colorInfo: p,
        colorWarning: h,
        colorError: m,
        colorTextHeading: S,
        notificationBg: g,
        notificationPadding: x,
        notificationMarginEdge: _,
        notificationProgressBg: C,
        notificationProgressHeight: y,
        fontSize: O,
        lineHeight: E,
        width: k,
        notificationIconSize: P,
        colorText: T,
      } = e,
      N = `${t}-notice`;
    return {
      position: "relative",
      marginBottom: s,
      marginInlineStart: "auto",
      background: g,
      borderRadius: c,
      boxShadow: o,
      [N]: {
        padding: x,
        width: k,
        maxWidth: `calc(100vw - ${$e(e.calc(_).mul(2).equal())})`,
        overflow: "hidden",
        lineHeight: E,
        wordWrap: "break-word",
      },
      [`${N}-message`]: {
        marginBottom: e.marginXS,
        color: S,
        fontSize: a,
        lineHeight: e.lineHeightLG,
      },
      [`${N}-description`]: { fontSize: O, color: T },
      [`${N}-closable ${N}-message`]: { paddingInlineEnd: e.paddingLG },
      [`${N}-with-icon ${N}-message`]: {
        marginBottom: e.marginXS,
        marginInlineStart: e.calc(e.marginSM).add(P).equal(),
        fontSize: a,
      },
      [`${N}-with-icon ${N}-description`]: {
        marginInlineStart: e.calc(e.marginSM).add(P).equal(),
        fontSize: O,
      },
      [`${N}-icon`]: {
        position: "absolute",
        fontSize: P,
        lineHeight: 1,
        [`&-success${n}`]: { color: f },
        [`&-info${n}`]: { color: p },
        [`&-warning${n}`]: { color: h },
        [`&-error${n}`]: { color: m },
      },
      [`${N}-close`]: Object.assign(
        {
          position: "absolute",
          top: e.notificationPaddingVertical,
          insetInlineEnd: e.notificationPaddingHorizontal,
          color: e.colorIcon,
          outline: "none",
          width: e.notificationCloseButtonSize,
          height: e.notificationCloseButtonSize,
          borderRadius: e.borderRadiusSM,
          transition: `background-color ${e.motionDurationMid}, color ${e.motionDurationMid}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          "&:hover": {
            color: e.colorIconHover,
            backgroundColor: e.colorBgTextHover,
          },
          "&:active": { backgroundColor: e.colorBgTextActive },
        },
        Np(e)
      ),
      [`${N}-progress`]: {
        position: "absolute",
        display: "block",
        appearance: "none",
        inlineSize: `calc(100% - ${$e(c)} * 2)`,
        left: { _skip_check_: !0, value: c },
        right: { _skip_check_: !0, value: c },
        bottom: 0,
        blockSize: y,
        border: 0,
        "&, &::-webkit-progress-bar": {
          borderRadius: c,
          backgroundColor: "rgba(0, 0, 0, 0.04)",
        },
        "&::-moz-progress-bar": { background: C },
        "&::-webkit-progress-value": { borderRadius: c, background: C },
      },
      [`${N}-actions`]: { float: "right", marginTop: e.marginSM },
    };
  },
  FT = (e) => {
    const {
        componentCls: n,
        notificationMarginBottom: t,
        notificationMarginEdge: o,
        motionDurationMid: a,
        motionEaseInOut: s,
      } = e,
      c = `${n}-notice`,
      f = new mt("antNotificationFadeOut", {
        "0%": { maxHeight: e.animationMaxHeight, marginBottom: t },
        "100%": {
          maxHeight: 0,
          marginBottom: 0,
          paddingTop: 0,
          paddingBottom: 0,
          opacity: 0,
        },
      });
    return [
      {
        [n]: Object.assign(Object.assign({}, $S(e)), {
          position: "fixed",
          zIndex: e.zIndexPopup,
          marginRight: { value: o, _skip_check_: !0 },
          [`${n}-hook-holder`]: { position: "relative" },
          [`${n}-fade-appear-prepare`]: { opacity: "0 !important" },
          [`${n}-fade-enter, ${n}-fade-appear`]: {
            animationDuration: e.motionDurationMid,
            animationTimingFunction: s,
            animationFillMode: "both",
            opacity: 0,
            animationPlayState: "paused",
          },
          [`${n}-fade-leave`]: {
            animationTimingFunction: s,
            animationFillMode: "both",
            animationDuration: a,
            animationPlayState: "paused",
          },
          [`${n}-fade-enter${n}-fade-enter-active, ${n}-fade-appear${n}-fade-appear-active`]:
            { animationPlayState: "running" },
          [`${n}-fade-leave${n}-fade-leave-active`]: {
            animationName: f,
            animationPlayState: "running",
          },
          "&-rtl": { direction: "rtl", [`${c}-actions`]: { float: "left" } },
        }),
      },
      { [n]: { [`${c}-wrapper`]: Object.assign({}, Vw(e)) } },
    ];
  },
  Uw = (e) => ({ zIndexPopup: e.zIndexPopupBase + iw + 50, width: 384 }),
  Ww = (e) => {
    const n = e.paddingMD,
      t = e.paddingLG;
    return fr(e, {
      notificationBg: e.colorBgElevated,
      notificationPaddingVertical: n,
      notificationPaddingHorizontal: t,
      notificationIconSize: e.calc(e.fontSizeLG).mul(e.lineHeightLG).equal(),
      notificationCloseButtonSize: e.calc(e.controlHeightLG).mul(0.55).equal(),
      notificationMarginBottom: e.margin,
      notificationPadding: `${$e(e.paddingMD)} ${$e(
        e.paddingContentHorizontalLG
      )}`,
      notificationMarginEdge: e.marginLG,
      animationMaxHeight: 150,
      notificationStackLayer: 3,
      notificationProgressHeight: 2,
      notificationProgressBg: `linear-gradient(90deg, ${e.colorPrimaryBorderHover}, ${e.colorPrimary})`,
    });
  },
  qw = ua(
    "Notification",
    (e) => {
      const n = Ww(e);
      return [FT(n), ET(n), RT(n)];
    },
    Uw
  ),
  IT = Mp(
    ["Notification", "PurePanel"],
    (e) => {
      const n = `${e.componentCls}-notice`,
        t = Ww(e);
      return {
        [`${n}-pure-panel`]: Object.assign(Object.assign({}, Vw(t)), {
          width: t.width,
          maxWidth: `calc(100vw - ${$e(
            e.calc(t.notificationMarginEdge).mul(2).equal()
          )})`,
          margin: 0,
        }),
      };
    },
    Uw
  );
var NT = function (e, n) {
  var t = {};
  for (var o in e)
    Object.prototype.hasOwnProperty.call(e, o) &&
      n.indexOf(o) < 0 &&
      (t[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var a = 0, o = Object.getOwnPropertySymbols(e); a < o.length; a++)
      n.indexOf(o[a]) < 0 &&
        Object.prototype.propertyIsEnumerable.call(e, o[a]) &&
        (t[o[a]] = e[o[a]]);
  return t;
};
function Dp(e, n) {
  return n === null || n === !1
    ? null
    : n || w.createElement(uc, { className: `${e}-close-icon` });
}
const MT = { success: ZS, info: JS, error: XS, warning: YS },
  Gw = (e) => {
    const {
      prefixCls: n,
      icon: t,
      type: o,
      message: a,
      description: s,
      actions: c,
      role: f = "alert",
    } = e;
    let p = null;
    return (
      t
        ? (p = w.createElement("span", { className: `${n}-icon` }, t))
        : o &&
          (p = w.createElement(MT[o] || null, {
            className: be(`${n}-icon`, `${n}-icon-${o}`),
          })),
      w.createElement(
        "div",
        { className: be({ [`${n}-with-icon`]: p }), role: f },
        p,
        w.createElement("div", { className: `${n}-message` }, a),
        w.createElement("div", { className: `${n}-description` }, s),
        c && w.createElement("div", { className: `${n}-actions` }, c)
      )
    );
  },
  AT = (e) => {
    const {
        prefixCls: n,
        className: t,
        icon: o,
        type: a,
        message: s,
        description: c,
        btn: f,
        actions: p,
        closable: h = !0,
        closeIcon: m,
        className: S,
      } = e,
      g = NT(e, [
        "prefixCls",
        "className",
        "icon",
        "type",
        "message",
        "description",
        "btn",
        "actions",
        "closable",
        "closeIcon",
        "className",
      ]),
      { getPrefixCls: x } = w.useContext(at),
      _ = p ?? f,
      C = n || x("notification"),
      y = `${C}-notice`,
      O = fc(C),
      [E, k, P] = qw(C, O);
    return E(
      w.createElement(
        "div",
        { className: be(`${y}-pure-panel`, k, t, P, O) },
        w.createElement(IT, { prefixCls: C }),
        w.createElement(
          tw,
          Object.assign({}, g, {
            prefixCls: C,
            eventKey: "pure",
            duration: null,
            closable: h,
            className: be({ notificationClassName: S }),
            closeIcon: Dp(C, m),
            content: w.createElement(Gw, {
              prefixCls: y,
              icon: o,
              type: a,
              message: s,
              description: c,
              actions: _,
            }),
          })
        )
      )
    );
  };
function jT(e, n, t) {
  let o;
  switch (e) {
    case "top":
      o = {
        left: "50%",
        transform: "translateX(-50%)",
        right: "auto",
        top: n,
        bottom: "auto",
      };
      break;
    case "topLeft":
      o = { left: 0, top: n, bottom: "auto" };
      break;
    case "topRight":
      o = { right: 0, top: n, bottom: "auto" };
      break;
    case "bottom":
      o = {
        left: "50%",
        transform: "translateX(-50%)",
        right: "auto",
        top: "auto",
        bottom: t,
      };
      break;
    case "bottomLeft":
      o = { left: 0, top: "auto", bottom: t };
      break;
    default:
      o = { right: 0, top: "auto", bottom: t };
      break;
  }
  return o;
}
function LT(e) {
  return { motionName: `${e}-fade` };
}
function zT(e, n, t) {
  return typeof e < "u"
    ? e
    : typeof (n == null ? void 0 : n.closeIcon) < "u"
    ? n.closeIcon
    : t == null
    ? void 0
    : t.closeIcon;
}
var DT = function (e, n) {
  var t = {};
  for (var o in e)
    Object.prototype.hasOwnProperty.call(e, o) &&
      n.indexOf(o) < 0 &&
      (t[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var a = 0, o = Object.getOwnPropertySymbols(e); a < o.length; a++)
      n.indexOf(o[a]) < 0 &&
        Object.prototype.propertyIsEnumerable.call(e, o[a]) &&
        (t[o[a]] = e[o[a]]);
  return t;
};
const by = 24,
  HT = 4.5,
  BT = "topRight",
  VT = (e) => {
    let { children: n, prefixCls: t } = e;
    const o = fc(t),
      [a, s, c] = qw(t, o);
    return a(ne.createElement(OO, { classNames: { list: be(s, c, o) } }, n));
  },
  UT = (e, n) => {
    let { prefixCls: t, key: o } = n;
    return ne.createElement(VT, { prefixCls: t, key: o }, e);
  },
  WT = ne.forwardRef((e, n) => {
    const {
        top: t,
        bottom: o,
        prefixCls: a,
        getContainer: s,
        maxCount: c,
        rtl: f,
        onAllRemoved: p,
        stack: h,
        duration: m,
        pauseOnHover: S = !0,
        showProgress: g,
      } = e,
      {
        getPrefixCls: x,
        getPopupContainer: _,
        notification: C,
        direction: y,
      } = w.useContext(at),
      [, O] = Fr(),
      E = a || x("notification"),
      k = (M) => jT(M, t ?? by, o ?? by),
      P = () => be({ [`${E}-rtl`]: f ?? y === "rtl" }),
      T = () => LT(E),
      [N, R] = NO({
        prefixCls: E,
        style: k,
        className: P,
        motion: T,
        closable: !0,
        closeIcon: Dp(E),
        duration: m ?? HT,
        getContainer: () =>
          (s == null ? void 0 : s()) ||
          (_ == null ? void 0 : _()) ||
          document.body,
        maxCount: c,
        pauseOnHover: S,
        showProgress: g,
        onAllRemoved: p,
        renderNotifications: UT,
        stack:
          h === !1
            ? !1
            : {
                threshold:
                  typeof h == "object"
                    ? h == null
                      ? void 0
                      : h.threshold
                    : void 0,
                offset: 8,
                gap: O.margin,
              },
      });
    return (
      ne.useImperativeHandle(n, () =>
        Object.assign(Object.assign({}, N), { prefixCls: E, notification: C })
      ),
      R
    );
  });
function Kw(e) {
  const n = ne.useRef(null);
  return [
    ne.useMemo(() => {
      const o = (f) => {
          var p;
          if (!n.current) return;
          const { open: h, prefixCls: m, notification: S } = n.current,
            g = `${m}-notice`,
            {
              message: x,
              description: _,
              icon: C,
              type: y,
              btn: O,
              actions: E,
              className: k,
              style: P,
              role: T = "alert",
              closeIcon: N,
              closable: R,
            } = f,
            M = DT(f, [
              "message",
              "description",
              "icon",
              "type",
              "btn",
              "actions",
              "className",
              "style",
              "role",
              "closeIcon",
              "closable",
            ]),
            I = E ?? O,
            L = Dp(g, zT(N, e, S));
          return h(
            Object.assign(
              Object.assign(
                {
                  placement:
                    (p = e == null ? void 0 : e.placement) !== null &&
                    p !== void 0
                      ? p
                      : BT,
                },
                M
              ),
              {
                content: ne.createElement(Gw, {
                  prefixCls: g,
                  icon: C,
                  type: y,
                  message: x,
                  description: _,
                  actions: I,
                  role: T,
                }),
                className: be(
                  y && `${g}-${y}`,
                  k,
                  S == null ? void 0 : S.className
                ),
                style: Object.assign(
                  Object.assign({}, S == null ? void 0 : S.style),
                  P
                ),
                closeIcon: L,
                closable: R ?? !!L,
              }
            )
          );
        },
        s = {
          open: o,
          destroy: (f) => {
            var p, h;
            f !== void 0
              ? (p = n.current) === null || p === void 0 || p.close(f)
              : (h = n.current) === null || h === void 0 || h.destroy();
          },
        };
      return (
        ["success", "info", "warning", "error"].forEach((f) => {
          s[f] = (p) => o(Object.assign(Object.assign({}, p), { type: f }));
        }),
        s
      );
    }, []),
    ne.createElement(
      WT,
      Object.assign({ key: "notification-holder" }, e, { ref: n })
    ),
  ];
}
function qT(e) {
  return Kw(e);
}
const GT = ne.createContext({});
function KT(e) {
  return (n) =>
    w.createElement(
      dr,
      { theme: { token: { motion: !1, zIndexPopupBase: 0 } } },
      w.createElement(e, Object.assign({}, n))
    );
}
var QT = function (e, n) {
  var t = {};
  for (var o in e)
    Object.prototype.hasOwnProperty.call(e, o) &&
      n.indexOf(o) < 0 &&
      (t[o] = e[o]);
  if (e != null && typeof Object.getOwnPropertySymbols == "function")
    for (var a = 0, o = Object.getOwnPropertySymbols(e); a < o.length; a++)
      n.indexOf(o[a]) < 0 &&
        Object.prototype.propertyIsEnumerable.call(e, o[a]) &&
        (t[o[a]] = e[o[a]]);
  return t;
};
const ZT = (e) => {
    const {
        prefixCls: n,
        className: t,
        closeIcon: o,
        closable: a,
        type: s,
        title: c,
        children: f,
        footer: p,
      } = e,
      h = QT(e, [
        "prefixCls",
        "className",
        "closeIcon",
        "closable",
        "type",
        "title",
        "children",
        "footer",
      ]),
      { getPrefixCls: m } = w.useContext(at),
      S = m(),
      g = n || m("modal"),
      x = fc(S),
      [_, C, y] = Fw(g, x),
      O = `${g}-confirm`;
    let E = {};
    return (
      s
        ? (E = {
            closable: a ?? !1,
            title: "",
            footer: "",
            children: w.createElement(
              Nw,
              Object.assign({}, e, {
                prefixCls: g,
                confirmPrefixCls: O,
                rootPrefixCls: S,
                content: f,
              })
            ),
          })
        : (E = {
            closable: a ?? !0,
            title: c,
            footer: p !== null && w.createElement(kw, Object.assign({}, e)),
            children: f,
          }),
      _(
        w.createElement(
          yw,
          Object.assign(
            {
              prefixCls: g,
              className: be(
                C,
                `${g}-pure-panel`,
                s && O,
                s && `${O}-${s}`,
                t,
                y,
                x
              ),
            },
            h,
            { closeIcon: Pw(g, o), closable: a },
            E
          )
        )
      )
    );
  },
  XT = KT(ZT);
function Qw(e) {
  return Xl(Lw(e));
}
const qn = Iw;
qn.useModal = xT;
qn.info = function (n) {
  return Xl(zw(n));
};
qn.success = function (n) {
  return Xl(Dw(n));
};
qn.error = function (n) {
  return Xl(Hw(n));
};
qn.warning = Qw;
qn.warn = Qw;
qn.confirm = function (n) {
  return Xl(Bw(n));
};
qn.destroyAll = function () {
  for (; zi.length; ) {
    const n = zi.pop();
    n && n();
  }
};
qn.config = ST;
qn._InternalPanelDoNotUseOrYouWillBeFired = XT;
let Vn = null,
  ju = (e) => e(),
  Qu = [],
  Rl = {};
function Cy() {
  const {
      getContainer: e,
      rtl: n,
      maxCount: t,
      top: o,
      bottom: a,
      showProgress: s,
      pauseOnHover: c,
    } = Rl,
    f = (e == null ? void 0 : e()) || document.body;
  return {
    getContainer: () => f,
    rtl: n,
    maxCount: t,
    top: o,
    bottom: a,
    showProgress: s,
    pauseOnHover: c,
  };
}
const YT = ne.forwardRef((e, n) => {
    const { notificationConfig: t, sync: o } = e,
      { getPrefixCls: a } = w.useContext(at),
      s = Rl.prefixCls || a("notification"),
      c = w.useContext(GT),
      [f, p] = Kw(
        Object.assign(
          Object.assign(Object.assign({}, t), { prefixCls: s }),
          c.notification
        )
      );
    return (
      ne.useEffect(o, []),
      ne.useImperativeHandle(n, () => {
        const h = Object.assign({}, f);
        return (
          Object.keys(h).forEach((m) => {
            h[m] = function () {
              return o(), f[m].apply(f, arguments);
            };
          }),
          { instance: h, sync: o }
        );
      }),
      p
    );
  }),
  JT = ne.forwardRef((e, n) => {
    const [t, o] = ne.useState(Cy),
      a = () => {
        o(Cy);
      };
    ne.useEffect(a, []);
    const s = WS(),
      c = s.getRootPrefixCls(),
      f = s.getIconPrefixCls(),
      p = s.getTheme(),
      h = ne.createElement(YT, { ref: n, sync: a, notificationConfig: t });
    return ne.createElement(
      dr,
      { prefixCls: c, iconPrefixCls: f, theme: p },
      s.holderRender ? s.holderRender(h) : h
    );
  });
function Hp() {
  if (!Vn) {
    const e = document.createDocumentFragment(),
      n = { fragment: e };
    (Vn = n),
      ju(() => {
        jp()(
          ne.createElement(JT, {
            ref: (o) => {
              const { instance: a, sync: s } = o || {};
              Promise.resolve().then(() => {
                !n.instance && a && ((n.instance = a), (n.sync = s), Hp());
              });
            },
          }),
          e
        );
      });
    return;
  }
  Vn.instance &&
    (Qu.forEach((e) => {
      switch (e.type) {
        case "open": {
          ju(() => {
            Vn.instance.open(Object.assign(Object.assign({}, Rl), e.config));
          });
          break;
        }
        case "destroy":
          ju(() => {
            Vn == null || Vn.instance.destroy(e.key);
          });
          break;
      }
    }),
    (Qu = []));
}
function eR(e) {
  (Rl = Object.assign(Object.assign({}, Rl), e)),
    ju(() => {
      var n;
      (n = Vn == null ? void 0 : Vn.sync) === null ||
        n === void 0 ||
        n.call(Vn);
    });
}
function Zw(e) {
  Qu.push({ type: "open", config: e }), Hp();
}
const tR = (e) => {
    Qu.push({ type: "destroy", key: e }), Hp();
  },
  nR = ["success", "info", "warning", "error"],
  rR = {
    open: Zw,
    destroy: tR,
    config: eR,
    useNotification: qT,
    _InternalPanelDoNotUseOrYouWillBeFired: AT,
  },
  Xw = rR;
nR.forEach((e) => {
  Xw[e] = (n) => Zw(Object.assign(Object.assign({}, n), { type: e }));
});
var Cc = class {
    constructor() {
      (this.listeners = new Set()),
        (this.subscribe = this.subscribe.bind(this));
    }
    subscribe(e) {
      return (
        this.listeners.add(e),
        this.onSubscribe(),
        () => {
          this.listeners.delete(e), this.onUnsubscribe();
        }
      );
    }
    hasListeners() {
      return this.listeners.size > 0;
    }
    onSubscribe() {}
    onUnsubscribe() {}
  },
  _c = typeof window > "u" || "Deno" in globalThis;
function Ln() {}
function iR(e, n) {
  return typeof e == "function" ? e(n) : e;
}
function oR(e) {
  return typeof e == "number" && e >= 0 && e !== 1 / 0;
}
function aR(e, n) {
  return Math.max(e + (n || 0) - Date.now(), 0);
}
function _y(e, n) {
  return typeof e == "function" ? e(n) : e;
}
function lR(e, n) {
  return typeof e == "function" ? e(n) : e;
}
function xy(e, n) {
  const {
    type: t = "all",
    exact: o,
    fetchStatus: a,
    predicate: s,
    queryKey: c,
    stale: f,
  } = e;
  if (c) {
    if (o) {
      if (n.queryHash !== Bp(c, n.options)) return !1;
    } else if (!Il(n.queryKey, c)) return !1;
  }
  if (t !== "all") {
    const p = n.isActive();
    if ((t === "active" && !p) || (t === "inactive" && p)) return !1;
  }
  return !(
    (typeof f == "boolean" && n.isStale() !== f) ||
    (a && a !== n.state.fetchStatus) ||
    (s && !s(n))
  );
}
function Ey(e, n) {
  const { exact: t, status: o, predicate: a, mutationKey: s } = e;
  if (s) {
    if (!n.options.mutationKey) return !1;
    if (t) {
      if (Fl(n.options.mutationKey) !== Fl(s)) return !1;
    } else if (!Il(n.options.mutationKey, s)) return !1;
  }
  return !((o && n.state.status !== o) || (a && !a(n)));
}
function Bp(e, n) {
  return ((n == null ? void 0 : n.queryKeyHashFn) || Fl)(e);
}
function Fl(e) {
  return JSON.stringify(e, (n, t) =>
    sp(t)
      ? Object.keys(t)
          .sort()
          .reduce((o, a) => ((o[a] = t[a]), o), {})
      : t
  );
}
function Il(e, n) {
  return e === n
    ? !0
    : typeof e != typeof n
    ? !1
    : e && n && typeof e == "object" && typeof n == "object"
    ? !Object.keys(n).some((t) => !Il(e[t], n[t]))
    : !1;
}
function Yw(e, n) {
  if (e === n) return e;
  const t = Oy(e) && Oy(n);
  if (t || (sp(e) && sp(n))) {
    const o = t ? e : Object.keys(e),
      a = o.length,
      s = t ? n : Object.keys(n),
      c = s.length,
      f = t ? [] : {};
    let p = 0;
    for (let h = 0; h < c; h++) {
      const m = t ? h : s[h];
      ((!t && o.includes(m)) || t) && e[m] === void 0 && n[m] === void 0
        ? ((f[m] = void 0), p++)
        : ((f[m] = Yw(e[m], n[m])), f[m] === e[m] && e[m] !== void 0 && p++);
    }
    return a === c && p === a ? e : f;
  }
  return n;
}
function Oy(e) {
  return Array.isArray(e) && e.length === Object.keys(e).length;
}
function sp(e) {
  if (!Py(e)) return !1;
  const n = e.constructor;
  if (n === void 0) return !0;
  const t = n.prototype;
  return !(
    !Py(t) ||
    !t.hasOwnProperty("isPrototypeOf") ||
    Object.getPrototypeOf(e) !== Object.prototype
  );
}
function Py(e) {
  return Object.prototype.toString.call(e) === "[object Object]";
}
function sR(e) {
  return new Promise((n) => {
    setTimeout(n, e);
  });
}
function uR(e, n, t) {
  return typeof t.structuralSharing == "function"
    ? t.structuralSharing(e, n)
    : t.structuralSharing !== !1
    ? Yw(e, n)
    : n;
}
function cR(e, n, t = 0) {
  const o = [...e, n];
  return t && o.length > t ? o.slice(1) : o;
}
function fR(e, n, t = 0) {
  const o = [n, ...e];
  return t && o.length > t ? o.slice(0, -1) : o;
}
var Vp = Symbol();
function Jw(e, n) {
  return !e.queryFn && n != null && n.initialPromise
    ? () => n.initialPromise
    : !e.queryFn || e.queryFn === Vp
    ? () => Promise.reject(new Error(`Missing queryFn: '${e.queryHash}'`))
    : e.queryFn;
}
var Vi,
  si,
  qo,
  C1,
  dR =
    ((C1 = class extends Cc {
      constructor() {
        super();
        Me(this, Vi);
        Me(this, si);
        Me(this, qo);
        Oe(this, qo, (n) => {
          if (!_c && window.addEventListener) {
            const t = () => n();
            return (
              window.addEventListener("visibilitychange", t, !1),
              () => {
                window.removeEventListener("visibilitychange", t);
              }
            );
          }
        });
      }
      onSubscribe() {
        te(this, si) || this.setEventListener(te(this, qo));
      }
      onUnsubscribe() {
        var n;
        this.hasListeners() ||
          ((n = te(this, si)) == null || n.call(this), Oe(this, si, void 0));
      }
      setEventListener(n) {
        var t;
        Oe(this, qo, n),
          (t = te(this, si)) == null || t.call(this),
          Oe(
            this,
            si,
            n((o) => {
              typeof o == "boolean" ? this.setFocused(o) : this.onFocus();
            })
          );
      }
      setFocused(n) {
        te(this, Vi) !== n && (Oe(this, Vi, n), this.onFocus());
      }
      onFocus() {
        const n = this.isFocused();
        this.listeners.forEach((t) => {
          t(n);
        });
      }
      isFocused() {
        var n;
        return typeof te(this, Vi) == "boolean"
          ? te(this, Vi)
          : ((n = globalThis.document) == null ? void 0 : n.visibilityState) !==
              "hidden";
      }
    }),
    (Vi = new WeakMap()),
    (si = new WeakMap()),
    (qo = new WeakMap()),
    C1),
  eb = new dR(),
  Go,
  ui,
  Ko,
  _1,
  hR =
    ((_1 = class extends Cc {
      constructor() {
        super();
        Me(this, Go, !0);
        Me(this, ui);
        Me(this, Ko);
        Oe(this, Ko, (n) => {
          if (!_c && window.addEventListener) {
            const t = () => n(!0),
              o = () => n(!1);
            return (
              window.addEventListener("online", t, !1),
              window.addEventListener("offline", o, !1),
              () => {
                window.removeEventListener("online", t),
                  window.removeEventListener("offline", o);
              }
            );
          }
        });
      }
      onSubscribe() {
        te(this, ui) || this.setEventListener(te(this, Ko));
      }
      onUnsubscribe() {
        var n;
        this.hasListeners() ||
          ((n = te(this, ui)) == null || n.call(this), Oe(this, ui, void 0));
      }
      setEventListener(n) {
        var t;
        Oe(this, Ko, n),
          (t = te(this, ui)) == null || t.call(this),
          Oe(this, ui, n(this.setOnline.bind(this)));
      }
      setOnline(n) {
        te(this, Go) !== n &&
          (Oe(this, Go, n),
          this.listeners.forEach((o) => {
            o(n);
          }));
      }
      isOnline() {
        return te(this, Go);
      }
    }),
    (Go = new WeakMap()),
    (ui = new WeakMap()),
    (Ko = new WeakMap()),
    _1),
  Zu = new hR();
function pR() {
  let e, n;
  const t = new Promise((a, s) => {
    (e = a), (n = s);
  });
  (t.status = "pending"), t.catch(() => {});
  function o(a) {
    Object.assign(t, a), delete t.resolve, delete t.reject;
  }
  return (
    (t.resolve = (a) => {
      o({ status: "fulfilled", value: a }), e(a);
    }),
    (t.reject = (a) => {
      o({ status: "rejected", reason: a }), n(a);
    }),
    t
  );
}
function mR(e) {
  return Math.min(1e3 * 2 ** e, 3e4);
}
function tb(e) {
  return (e ?? "online") === "online" ? Zu.isOnline() : !0;
}
var nb = class extends Error {
  constructor(e) {
    super("CancelledError"),
      (this.revert = e == null ? void 0 : e.revert),
      (this.silent = e == null ? void 0 : e.silent);
  }
};
function Kd(e) {
  return e instanceof nb;
}
function rb(e) {
  let n = !1,
    t = 0,
    o = !1,
    a;
  const s = pR(),
    c = (C) => {
      var y;
      o || (g(new nb(C)), (y = e.abort) == null || y.call(e));
    },
    f = () => {
      n = !0;
    },
    p = () => {
      n = !1;
    },
    h = () =>
      eb.isFocused() &&
      (e.networkMode === "always" || Zu.isOnline()) &&
      e.canRun(),
    m = () => tb(e.networkMode) && e.canRun(),
    S = (C) => {
      var y;
      o ||
        ((o = !0),
        (y = e.onSuccess) == null || y.call(e, C),
        a == null || a(),
        s.resolve(C));
    },
    g = (C) => {
      var y;
      o ||
        ((o = !0),
        (y = e.onError) == null || y.call(e, C),
        a == null || a(),
        s.reject(C));
    },
    x = () =>
      new Promise((C) => {
        var y;
        (a = (O) => {
          (o || h()) && C(O);
        }),
          (y = e.onPause) == null || y.call(e);
      }).then(() => {
        var C;
        (a = void 0), o || (C = e.onContinue) == null || C.call(e);
      }),
    _ = () => {
      if (o) return;
      let C;
      const y = t === 0 ? e.initialPromise : void 0;
      try {
        C = y ?? e.fn();
      } catch (O) {
        C = Promise.reject(O);
      }
      Promise.resolve(C)
        .then(S)
        .catch((O) => {
          var N;
          if (o) return;
          const E = e.retry ?? (_c ? 0 : 3),
            k = e.retryDelay ?? mR,
            P = typeof k == "function" ? k(t, O) : k,
            T =
              E === !0 ||
              (typeof E == "number" && t < E) ||
              (typeof E == "function" && E(t, O));
          if (n || !T) {
            g(O);
            return;
          }
          t++,
            (N = e.onFail) == null || N.call(e, t, O),
            sR(P)
              .then(() => (h() ? void 0 : x()))
              .then(() => {
                n ? g(O) : _();
              });
        });
    };
  return {
    promise: s,
    cancel: c,
    continue: () => (a == null || a(), s),
    cancelRetry: f,
    continueRetry: p,
    canStart: m,
    start: () => (m() ? _() : x().then(_), s),
  };
}
function vR() {
  let e = [],
    n = 0,
    t = (f) => {
      f();
    },
    o = (f) => {
      f();
    },
    a = (f) => setTimeout(f, 0);
  const s = (f) => {
      n
        ? e.push(f)
        : a(() => {
            t(f);
          });
    },
    c = () => {
      const f = e;
      (e = []),
        f.length &&
          a(() => {
            o(() => {
              f.forEach((p) => {
                t(p);
              });
            });
          });
    };
  return {
    batch: (f) => {
      let p;
      n++;
      try {
        p = f();
      } finally {
        n--, n || c();
      }
      return p;
    },
    batchCalls:
      (f) =>
      (...p) => {
        s(() => {
          f(...p);
        });
      },
    schedule: s,
    setNotifyFunction: (f) => {
      t = f;
    },
    setBatchNotifyFunction: (f) => {
      o = f;
    },
    setScheduler: (f) => {
      a = f;
    },
  };
}
var Ut = vR(),
  Ui,
  x1,
  ib =
    ((x1 = class {
      constructor() {
        Me(this, Ui);
      }
      destroy() {
        this.clearGcTimeout();
      }
      scheduleGc() {
        this.clearGcTimeout(),
          oR(this.gcTime) &&
            Oe(
              this,
              Ui,
              setTimeout(() => {
                this.optionalRemove();
              }, this.gcTime)
            );
      }
      updateGcTime(e) {
        this.gcTime = Math.max(
          this.gcTime || 0,
          e ?? (_c ? 1 / 0 : 5 * 60 * 1e3)
        );
      }
      clearGcTimeout() {
        te(this, Ui) && (clearTimeout(te(this, Ui)), Oe(this, Ui, void 0));
      }
    }),
    (Ui = new WeakMap()),
    x1),
  Qo,
  Zo,
  On,
  Wi,
  zt,
  Bl,
  qi,
  zn,
  Pr,
  E1,
  gR =
    ((E1 = class extends ib {
      constructor(n) {
        super();
        Me(this, zn);
        Me(this, Qo);
        Me(this, Zo);
        Me(this, On);
        Me(this, Wi);
        Me(this, zt);
        Me(this, Bl);
        Me(this, qi);
        Oe(this, qi, !1),
          Oe(this, Bl, n.defaultOptions),
          this.setOptions(n.options),
          (this.observers = []),
          Oe(this, Wi, n.client),
          Oe(this, On, te(this, Wi).getQueryCache()),
          (this.queryKey = n.queryKey),
          (this.queryHash = n.queryHash),
          Oe(this, Qo, SR(this.options)),
          (this.state = n.state ?? te(this, Qo)),
          this.scheduleGc();
      }
      get meta() {
        return this.options.meta;
      }
      get promise() {
        var n;
        return (n = te(this, zt)) == null ? void 0 : n.promise;
      }
      setOptions(n) {
        (this.options = { ...te(this, Bl), ...n }),
          this.updateGcTime(this.options.gcTime);
      }
      optionalRemove() {
        !this.observers.length &&
          this.state.fetchStatus === "idle" &&
          te(this, On).remove(this);
      }
      setData(n, t) {
        const o = uR(this.state.data, n, this.options);
        return (
          Lt(this, zn, Pr).call(this, {
            data: o,
            type: "success",
            dataUpdatedAt: t == null ? void 0 : t.updatedAt,
            manual: t == null ? void 0 : t.manual,
          }),
          o
        );
      }
      setState(n, t) {
        Lt(this, zn, Pr).call(this, {
          type: "setState",
          state: n,
          setStateOptions: t,
        });
      }
      cancel(n) {
        var o, a;
        const t = (o = te(this, zt)) == null ? void 0 : o.promise;
        return (
          (a = te(this, zt)) == null || a.cancel(n),
          t ? t.then(Ln).catch(Ln) : Promise.resolve()
        );
      }
      destroy() {
        super.destroy(), this.cancel({ silent: !0 });
      }
      reset() {
        this.destroy(), this.setState(te(this, Qo));
      }
      isActive() {
        return this.observers.some((n) => lR(n.options.enabled, this) !== !1);
      }
      isDisabled() {
        return this.getObserversCount() > 0
          ? !this.isActive()
          : this.options.queryFn === Vp ||
              this.state.dataUpdateCount + this.state.errorUpdateCount === 0;
      }
      isStale() {
        return this.state.isInvalidated
          ? !0
          : this.getObserversCount() > 0
          ? this.observers.some((n) => n.getCurrentResult().isStale)
          : this.state.data === void 0;
      }
      isStaleByTime(n = 0) {
        return (
          this.state.isInvalidated ||
          this.state.data === void 0 ||
          !aR(this.state.dataUpdatedAt, n)
        );
      }
      onFocus() {
        var t;
        const n = this.observers.find((o) => o.shouldFetchOnWindowFocus());
        n == null || n.refetch({ cancelRefetch: !1 }),
          (t = te(this, zt)) == null || t.continue();
      }
      onOnline() {
        var t;
        const n = this.observers.find((o) => o.shouldFetchOnReconnect());
        n == null || n.refetch({ cancelRefetch: !1 }),
          (t = te(this, zt)) == null || t.continue();
      }
      addObserver(n) {
        this.observers.includes(n) ||
          (this.observers.push(n),
          this.clearGcTimeout(),
          te(this, On).notify({
            type: "observerAdded",
            query: this,
            observer: n,
          }));
      }
      removeObserver(n) {
        this.observers.includes(n) &&
          ((this.observers = this.observers.filter((t) => t !== n)),
          this.observers.length ||
            (te(this, zt) &&
              (te(this, qi)
                ? te(this, zt).cancel({ revert: !0 })
                : te(this, zt).cancelRetry()),
            this.scheduleGc()),
          te(this, On).notify({
            type: "observerRemoved",
            query: this,
            observer: n,
          }));
      }
      getObserversCount() {
        return this.observers.length;
      }
      invalidate() {
        this.state.isInvalidated ||
          Lt(this, zn, Pr).call(this, { type: "invalidate" });
      }
      fetch(n, t) {
        var p, h, m;
        if (this.state.fetchStatus !== "idle") {
          if (this.state.data !== void 0 && t != null && t.cancelRefetch)
            this.cancel({ silent: !0 });
          else if (te(this, zt))
            return te(this, zt).continueRetry(), te(this, zt).promise;
        }
        if ((n && this.setOptions(n), !this.options.queryFn)) {
          const S = this.observers.find((g) => g.options.queryFn);
          S && this.setOptions(S.options);
        }
        const o = new AbortController(),
          a = (S) => {
            Object.defineProperty(S, "signal", {
              enumerable: !0,
              get: () => (Oe(this, qi, !0), o.signal),
            });
          },
          s = () => {
            const S = Jw(this.options, t),
              g = {
                client: te(this, Wi),
                queryKey: this.queryKey,
                meta: this.meta,
              };
            return (
              a(g),
              Oe(this, qi, !1),
              this.options.persister ? this.options.persister(S, g, this) : S(g)
            );
          },
          c = {
            fetchOptions: t,
            options: this.options,
            queryKey: this.queryKey,
            client: te(this, Wi),
            state: this.state,
            fetchFn: s,
          };
        a(c),
          (p = this.options.behavior) == null || p.onFetch(c, this),
          Oe(this, Zo, this.state),
          (this.state.fetchStatus === "idle" ||
            this.state.fetchMeta !==
              ((h = c.fetchOptions) == null ? void 0 : h.meta)) &&
            Lt(this, zn, Pr).call(this, {
              type: "fetch",
              meta: (m = c.fetchOptions) == null ? void 0 : m.meta,
            });
        const f = (S) => {
          var g, x, _, C;
          (Kd(S) && S.silent) ||
            Lt(this, zn, Pr).call(this, { type: "error", error: S }),
            Kd(S) ||
              ((x = (g = te(this, On).config).onError) == null ||
                x.call(g, S, this),
              (C = (_ = te(this, On).config).onSettled) == null ||
                C.call(_, this.state.data, S, this)),
            this.scheduleGc();
        };
        return (
          Oe(
            this,
            zt,
            rb({
              initialPromise: t == null ? void 0 : t.initialPromise,
              fn: c.fetchFn,
              abort: o.abort.bind(o),
              onSuccess: (S) => {
                var g, x, _, C;
                if (S === void 0) {
                  f(new Error(`${this.queryHash} data is undefined`));
                  return;
                }
                try {
                  this.setData(S);
                } catch (y) {
                  f(y);
                  return;
                }
                (x = (g = te(this, On).config).onSuccess) == null ||
                  x.call(g, S, this),
                  (C = (_ = te(this, On).config).onSettled) == null ||
                    C.call(_, S, this.state.error, this),
                  this.scheduleGc();
              },
              onError: f,
              onFail: (S, g) => {
                Lt(this, zn, Pr).call(this, {
                  type: "failed",
                  failureCount: S,
                  error: g,
                });
              },
              onPause: () => {
                Lt(this, zn, Pr).call(this, { type: "pause" });
              },
              onContinue: () => {
                Lt(this, zn, Pr).call(this, { type: "continue" });
              },
              retry: c.options.retry,
              retryDelay: c.options.retryDelay,
              networkMode: c.options.networkMode,
              canRun: () => !0,
            })
          ),
          te(this, zt).start()
        );
      }
    }),
    (Qo = new WeakMap()),
    (Zo = new WeakMap()),
    (On = new WeakMap()),
    (Wi = new WeakMap()),
    (zt = new WeakMap()),
    (Bl = new WeakMap()),
    (qi = new WeakMap()),
    (zn = new WeakSet()),
    (Pr = function (n) {
      const t = (o) => {
        switch (n.type) {
          case "failed":
            return {
              ...o,
              fetchFailureCount: n.failureCount,
              fetchFailureReason: n.error,
            };
          case "pause":
            return { ...o, fetchStatus: "paused" };
          case "continue":
            return { ...o, fetchStatus: "fetching" };
          case "fetch":
            return {
              ...o,
              ...yR(o.data, this.options),
              fetchMeta: n.meta ?? null,
            };
          case "success":
            return {
              ...o,
              data: n.data,
              dataUpdateCount: o.dataUpdateCount + 1,
              dataUpdatedAt: n.dataUpdatedAt ?? Date.now(),
              error: null,
              isInvalidated: !1,
              status: "success",
              ...(!n.manual && {
                fetchStatus: "idle",
                fetchFailureCount: 0,
                fetchFailureReason: null,
              }),
            };
          case "error":
            const a = n.error;
            return Kd(a) && a.revert && te(this, Zo)
              ? { ...te(this, Zo), fetchStatus: "idle" }
              : {
                  ...o,
                  error: a,
                  errorUpdateCount: o.errorUpdateCount + 1,
                  errorUpdatedAt: Date.now(),
                  fetchFailureCount: o.fetchFailureCount + 1,
                  fetchFailureReason: a,
                  fetchStatus: "idle",
                  status: "error",
                };
          case "invalidate":
            return { ...o, isInvalidated: !0 };
          case "setState":
            return { ...o, ...n.state };
        }
      };
      (this.state = t(this.state)),
        Ut.batch(() => {
          this.observers.forEach((o) => {
            o.onQueryUpdate();
          }),
            te(this, On).notify({ query: this, type: "updated", action: n });
        });
    }),
    E1);
function yR(e, n) {
  return {
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchStatus: tb(n.networkMode) ? "fetching" : "paused",
    ...(e === void 0 && { error: null, status: "pending" }),
  };
}
function SR(e) {
  const n =
      typeof e.initialData == "function" ? e.initialData() : e.initialData,
    t = n !== void 0,
    o = t
      ? typeof e.initialDataUpdatedAt == "function"
        ? e.initialDataUpdatedAt()
        : e.initialDataUpdatedAt
      : 0;
  return {
    data: n,
    dataUpdateCount: 0,
    dataUpdatedAt: t ? o ?? Date.now() : 0,
    error: null,
    errorUpdateCount: 0,
    errorUpdatedAt: 0,
    fetchFailureCount: 0,
    fetchFailureReason: null,
    fetchMeta: null,
    isInvalidated: !1,
    status: t ? "success" : "pending",
    fetchStatus: "idle",
  };
}
var nr,
  O1,
  wR =
    ((O1 = class extends Cc {
      constructor(n = {}) {
        super();
        Me(this, nr);
        (this.config = n), Oe(this, nr, new Map());
      }
      build(n, t, o) {
        const a = t.queryKey,
          s = t.queryHash ?? Bp(a, t);
        let c = this.get(s);
        return (
          c ||
            ((c = new gR({
              client: n,
              queryKey: a,
              queryHash: s,
              options: n.defaultQueryOptions(t),
              state: o,
              defaultOptions: n.getQueryDefaults(a),
            })),
            this.add(c)),
          c
        );
      }
      add(n) {
        te(this, nr).has(n.queryHash) ||
          (te(this, nr).set(n.queryHash, n),
          this.notify({ type: "added", query: n }));
      }
      remove(n) {
        const t = te(this, nr).get(n.queryHash);
        t &&
          (n.destroy(),
          t === n && te(this, nr).delete(n.queryHash),
          this.notify({ type: "removed", query: n }));
      }
      clear() {
        Ut.batch(() => {
          this.getAll().forEach((n) => {
            this.remove(n);
          });
        });
      }
      get(n) {
        return te(this, nr).get(n);
      }
      getAll() {
        return [...te(this, nr).values()];
      }
      find(n) {
        const t = { exact: !0, ...n };
        return this.getAll().find((o) => xy(t, o));
      }
      findAll(n = {}) {
        const t = this.getAll();
        return Object.keys(n).length > 0 ? t.filter((o) => xy(n, o)) : t;
      }
      notify(n) {
        Ut.batch(() => {
          this.listeners.forEach((t) => {
            t(n);
          });
        });
      }
      onFocus() {
        Ut.batch(() => {
          this.getAll().forEach((n) => {
            n.onFocus();
          });
        });
      }
      onOnline() {
        Ut.batch(() => {
          this.getAll().forEach((n) => {
            n.onOnline();
          });
        });
      }
    }),
    (nr = new WeakMap()),
    O1),
  rr,
  Vt,
  Gi,
  ir,
  ai,
  P1,
  bR =
    ((P1 = class extends ib {
      constructor(n) {
        super();
        Me(this, ir);
        Me(this, rr);
        Me(this, Vt);
        Me(this, Gi);
        (this.mutationId = n.mutationId),
          Oe(this, Vt, n.mutationCache),
          Oe(this, rr, []),
          (this.state = n.state || CR()),
          this.setOptions(n.options),
          this.scheduleGc();
      }
      setOptions(n) {
        (this.options = n), this.updateGcTime(this.options.gcTime);
      }
      get meta() {
        return this.options.meta;
      }
      addObserver(n) {
        te(this, rr).includes(n) ||
          (te(this, rr).push(n),
          this.clearGcTimeout(),
          te(this, Vt).notify({
            type: "observerAdded",
            mutation: this,
            observer: n,
          }));
      }
      removeObserver(n) {
        Oe(
          this,
          rr,
          te(this, rr).filter((t) => t !== n)
        ),
          this.scheduleGc(),
          te(this, Vt).notify({
            type: "observerRemoved",
            mutation: this,
            observer: n,
          });
      }
      optionalRemove() {
        te(this, rr).length ||
          (this.state.status === "pending"
            ? this.scheduleGc()
            : te(this, Vt).remove(this));
      }
      continue() {
        var n;
        return (
          ((n = te(this, Gi)) == null ? void 0 : n.continue()) ??
          this.execute(this.state.variables)
        );
      }
      async execute(n) {
        var a, s, c, f, p, h, m, S, g, x, _, C, y, O, E, k, P, T, N, R;
        Oe(
          this,
          Gi,
          rb({
            fn: () =>
              this.options.mutationFn
                ? this.options.mutationFn(n)
                : Promise.reject(new Error("No mutationFn found")),
            onFail: (M, I) => {
              Lt(this, ir, ai).call(this, {
                type: "failed",
                failureCount: M,
                error: I,
              });
            },
            onPause: () => {
              Lt(this, ir, ai).call(this, { type: "pause" });
            },
            onContinue: () => {
              Lt(this, ir, ai).call(this, { type: "continue" });
            },
            retry: this.options.retry ?? 0,
            retryDelay: this.options.retryDelay,
            networkMode: this.options.networkMode,
            canRun: () => te(this, Vt).canRun(this),
          })
        );
        const t = this.state.status === "pending",
          o = !te(this, Gi).canStart();
        try {
          if (!t) {
            Lt(this, ir, ai).call(this, {
              type: "pending",
              variables: n,
              isPaused: o,
            }),
              await ((s = (a = te(this, Vt).config).onMutate) == null
                ? void 0
                : s.call(a, n, this));
            const I = await ((f = (c = this.options).onMutate) == null
              ? void 0
              : f.call(c, n));
            I !== this.state.context &&
              Lt(this, ir, ai).call(this, {
                type: "pending",
                context: I,
                variables: n,
                isPaused: o,
              });
          }
          const M = await te(this, Gi).start();
          return (
            await ((h = (p = te(this, Vt).config).onSuccess) == null
              ? void 0
              : h.call(p, M, n, this.state.context, this)),
            await ((S = (m = this.options).onSuccess) == null
              ? void 0
              : S.call(m, M, n, this.state.context)),
            await ((x = (g = te(this, Vt).config).onSettled) == null
              ? void 0
              : x.call(
                  g,
                  M,
                  null,
                  this.state.variables,
                  this.state.context,
                  this
                )),
            await ((C = (_ = this.options).onSettled) == null
              ? void 0
              : C.call(_, M, null, n, this.state.context)),
            Lt(this, ir, ai).call(this, { type: "success", data: M }),
            M
          );
        } catch (M) {
          try {
            throw (
              (await ((O = (y = te(this, Vt).config).onError) == null
                ? void 0
                : O.call(y, M, n, this.state.context, this)),
              await ((k = (E = this.options).onError) == null
                ? void 0
                : k.call(E, M, n, this.state.context)),
              await ((T = (P = te(this, Vt).config).onSettled) == null
                ? void 0
                : T.call(
                    P,
                    void 0,
                    M,
                    this.state.variables,
                    this.state.context,
                    this
                  )),
              await ((R = (N = this.options).onSettled) == null
                ? void 0
                : R.call(N, void 0, M, n, this.state.context)),
              M)
            );
          } finally {
            Lt(this, ir, ai).call(this, { type: "error", error: M });
          }
        } finally {
          te(this, Vt).runNext(this);
        }
      }
    }),
    (rr = new WeakMap()),
    (Vt = new WeakMap()),
    (Gi = new WeakMap()),
    (ir = new WeakSet()),
    (ai = function (n) {
      const t = (o) => {
        switch (n.type) {
          case "failed":
            return {
              ...o,
              failureCount: n.failureCount,
              failureReason: n.error,
            };
          case "pause":
            return { ...o, isPaused: !0 };
          case "continue":
            return { ...o, isPaused: !1 };
          case "pending":
            return {
              ...o,
              context: n.context,
              data: void 0,
              failureCount: 0,
              failureReason: null,
              error: null,
              isPaused: n.isPaused,
              status: "pending",
              variables: n.variables,
              submittedAt: Date.now(),
            };
          case "success":
            return {
              ...o,
              data: n.data,
              failureCount: 0,
              failureReason: null,
              error: null,
              status: "success",
              isPaused: !1,
            };
          case "error":
            return {
              ...o,
              data: void 0,
              error: n.error,
              failureCount: o.failureCount + 1,
              failureReason: n.error,
              isPaused: !1,
              status: "error",
            };
        }
      };
      (this.state = t(this.state)),
        Ut.batch(() => {
          te(this, rr).forEach((o) => {
            o.onMutationUpdate(n);
          }),
            te(this, Vt).notify({ mutation: this, type: "updated", action: n });
        });
    }),
    P1);
function CR() {
  return {
    context: void 0,
    data: void 0,
    error: null,
    failureCount: 0,
    failureReason: null,
    isPaused: !1,
    status: "idle",
    variables: void 0,
    submittedAt: 0,
  };
}
var Tr,
  Dn,
  Vl,
  k1,
  _R =
    ((k1 = class extends Cc {
      constructor(n = {}) {
        super();
        Me(this, Tr);
        Me(this, Dn);
        Me(this, Vl);
        (this.config = n),
          Oe(this, Tr, new Set()),
          Oe(this, Dn, new Map()),
          Oe(this, Vl, 0);
      }
      build(n, t, o) {
        const a = new bR({
          mutationCache: this,
          mutationId: ++hu(this, Vl)._,
          options: n.defaultMutationOptions(t),
          state: o,
        });
        return this.add(a), a;
      }
      add(n) {
        te(this, Tr).add(n);
        const t = Cu(n);
        if (typeof t == "string") {
          const o = te(this, Dn).get(t);
          o ? o.push(n) : te(this, Dn).set(t, [n]);
        }
        this.notify({ type: "added", mutation: n });
      }
      remove(n) {
        if (te(this, Tr).delete(n)) {
          const t = Cu(n);
          if (typeof t == "string") {
            const o = te(this, Dn).get(t);
            if (o)
              if (o.length > 1) {
                const a = o.indexOf(n);
                a !== -1 && o.splice(a, 1);
              } else o[0] === n && te(this, Dn).delete(t);
          }
        }
        this.notify({ type: "removed", mutation: n });
      }
      canRun(n) {
        const t = Cu(n);
        if (typeof t == "string") {
          const o = te(this, Dn).get(t),
            a =
              o == null ? void 0 : o.find((s) => s.state.status === "pending");
          return !a || a === n;
        } else return !0;
      }
      runNext(n) {
        var o;
        const t = Cu(n);
        if (typeof t == "string") {
          const a =
            (o = te(this, Dn).get(t)) == null
              ? void 0
              : o.find((s) => s !== n && s.state.isPaused);
          return (a == null ? void 0 : a.continue()) ?? Promise.resolve();
        } else return Promise.resolve();
      }
      clear() {
        Ut.batch(() => {
          te(this, Tr).forEach((n) => {
            this.notify({ type: "removed", mutation: n });
          }),
            te(this, Tr).clear(),
            te(this, Dn).clear();
        });
      }
      getAll() {
        return Array.from(te(this, Tr));
      }
      find(n) {
        const t = { exact: !0, ...n };
        return this.getAll().find((o) => Ey(t, o));
      }
      findAll(n = {}) {
        return this.getAll().filter((t) => Ey(n, t));
      }
      notify(n) {
        Ut.batch(() => {
          this.listeners.forEach((t) => {
            t(n);
          });
        });
      }
      resumePausedMutations() {
        const n = this.getAll().filter((t) => t.state.isPaused);
        return Ut.batch(() =>
          Promise.all(n.map((t) => t.continue().catch(Ln)))
        );
      }
    }),
    (Tr = new WeakMap()),
    (Dn = new WeakMap()),
    (Vl = new WeakMap()),
    k1);
function Cu(e) {
  var n;
  return (n = e.options.scope) == null ? void 0 : n.id;
}
function ky(e) {
  return {
    onFetch: (n, t) => {
      var m, S, g, x, _;
      const o = n.options,
        a =
          (g =
            (S = (m = n.fetchOptions) == null ? void 0 : m.meta) == null
              ? void 0
              : S.fetchMore) == null
            ? void 0
            : g.direction,
        s = ((x = n.state.data) == null ? void 0 : x.pages) || [],
        c = ((_ = n.state.data) == null ? void 0 : _.pageParams) || [];
      let f = { pages: [], pageParams: [] },
        p = 0;
      const h = async () => {
        let C = !1;
        const y = (k) => {
            Object.defineProperty(k, "signal", {
              enumerable: !0,
              get: () => (
                n.signal.aborted
                  ? (C = !0)
                  : n.signal.addEventListener("abort", () => {
                      C = !0;
                    }),
                n.signal
              ),
            });
          },
          O = Jw(n.options, n.fetchOptions),
          E = async (k, P, T) => {
            if (C) return Promise.reject();
            if (P == null && k.pages.length) return Promise.resolve(k);
            const N = {
              client: n.client,
              queryKey: n.queryKey,
              pageParam: P,
              direction: T ? "backward" : "forward",
              meta: n.options.meta,
            };
            y(N);
            const R = await O(N),
              { maxPages: M } = n.options,
              I = T ? fR : cR;
            return {
              pages: I(k.pages, R, M),
              pageParams: I(k.pageParams, P, M),
            };
          };
        if (a && s.length) {
          const k = a === "backward",
            P = k ? xR : $y,
            T = { pages: s, pageParams: c },
            N = P(o, T);
          f = await E(T, N, k);
        } else {
          const k = e ?? s.length;
          do {
            const P = p === 0 ? c[0] ?? o.initialPageParam : $y(o, f);
            if (p > 0 && P == null) break;
            (f = await E(f, P)), p++;
          } while (p < k);
        }
        return f;
      };
      n.options.persister
        ? (n.fetchFn = () => {
            var C, y;
            return (y = (C = n.options).persister) == null
              ? void 0
              : y.call(
                  C,
                  h,
                  {
                    client: n.client,
                    queryKey: n.queryKey,
                    meta: n.options.meta,
                    signal: n.signal,
                  },
                  t
                );
          })
        : (n.fetchFn = h);
    },
  };
}
function $y(e, { pages: n, pageParams: t }) {
  const o = n.length - 1;
  return n.length > 0 ? e.getNextPageParam(n[o], n, t[o], t) : void 0;
}
function xR(e, { pages: n, pageParams: t }) {
  var o;
  return n.length > 0
    ? (o = e.getPreviousPageParam) == null
      ? void 0
      : o.call(e, n[0], n, t[0], t)
    : void 0;
}
var ot,
  ci,
  fi,
  Xo,
  Yo,
  di,
  Jo,
  ea,
  $1,
  ER =
    (($1 = class {
      constructor(e = {}) {
        Me(this, ot);
        Me(this, ci);
        Me(this, fi);
        Me(this, Xo);
        Me(this, Yo);
        Me(this, di);
        Me(this, Jo);
        Me(this, ea);
        Oe(this, ot, e.queryCache || new wR()),
          Oe(this, ci, e.mutationCache || new _R()),
          Oe(this, fi, e.defaultOptions || {}),
          Oe(this, Xo, new Map()),
          Oe(this, Yo, new Map()),
          Oe(this, di, 0);
      }
      mount() {
        hu(this, di)._++,
          te(this, di) === 1 &&
            (Oe(
              this,
              Jo,
              eb.subscribe(async (e) => {
                e &&
                  (await this.resumePausedMutations(), te(this, ot).onFocus());
              })
            ),
            Oe(
              this,
              ea,
              Zu.subscribe(async (e) => {
                e &&
                  (await this.resumePausedMutations(), te(this, ot).onOnline());
              })
            ));
      }
      unmount() {
        var e, n;
        hu(this, di)._--,
          te(this, di) === 0 &&
            ((e = te(this, Jo)) == null || e.call(this),
            Oe(this, Jo, void 0),
            (n = te(this, ea)) == null || n.call(this),
            Oe(this, ea, void 0));
      }
      isFetching(e) {
        return te(this, ot).findAll({ ...e, fetchStatus: "fetching" }).length;
      }
      isMutating(e) {
        return te(this, ci).findAll({ ...e, status: "pending" }).length;
      }
      getQueryData(e) {
        var t;
        const n = this.defaultQueryOptions({ queryKey: e });
        return (t = te(this, ot).get(n.queryHash)) == null
          ? void 0
          : t.state.data;
      }
      ensureQueryData(e) {
        const n = this.defaultQueryOptions(e),
          t = te(this, ot).build(this, n),
          o = t.state.data;
        return o === void 0
          ? this.fetchQuery(e)
          : (e.revalidateIfStale &&
              t.isStaleByTime(_y(n.staleTime, t)) &&
              this.prefetchQuery(n),
            Promise.resolve(o));
      }
      getQueriesData(e) {
        return te(this, ot)
          .findAll(e)
          .map(({ queryKey: n, state: t }) => {
            const o = t.data;
            return [n, o];
          });
      }
      setQueryData(e, n, t) {
        const o = this.defaultQueryOptions({ queryKey: e }),
          a = te(this, ot).get(o.queryHash),
          s = a == null ? void 0 : a.state.data,
          c = iR(n, s);
        if (c !== void 0)
          return te(this, ot)
            .build(this, o)
            .setData(c, { ...t, manual: !0 });
      }
      setQueriesData(e, n, t) {
        return Ut.batch(() =>
          te(this, ot)
            .findAll(e)
            .map(({ queryKey: o }) => [o, this.setQueryData(o, n, t)])
        );
      }
      getQueryState(e) {
        var t;
        const n = this.defaultQueryOptions({ queryKey: e });
        return (t = te(this, ot).get(n.queryHash)) == null ? void 0 : t.state;
      }
      removeQueries(e) {
        const n = te(this, ot);
        Ut.batch(() => {
          n.findAll(e).forEach((t) => {
            n.remove(t);
          });
        });
      }
      resetQueries(e, n) {
        const t = te(this, ot);
        return Ut.batch(
          () => (
            t.findAll(e).forEach((o) => {
              o.reset();
            }),
            this.refetchQueries({ type: "active", ...e }, n)
          )
        );
      }
      cancelQueries(e, n = {}) {
        const t = { revert: !0, ...n },
          o = Ut.batch(() =>
            te(this, ot)
              .findAll(e)
              .map((a) => a.cancel(t))
          );
        return Promise.all(o).then(Ln).catch(Ln);
      }
      invalidateQueries(e, n = {}) {
        return Ut.batch(
          () => (
            te(this, ot)
              .findAll(e)
              .forEach((t) => {
                t.invalidate();
              }),
            (e == null ? void 0 : e.refetchType) === "none"
              ? Promise.resolve()
              : this.refetchQueries(
                  {
                    ...e,
                    type:
                      (e == null ? void 0 : e.refetchType) ??
                      (e == null ? void 0 : e.type) ??
                      "active",
                  },
                  n
                )
          )
        );
      }
      refetchQueries(e, n = {}) {
        const t = { ...n, cancelRefetch: n.cancelRefetch ?? !0 },
          o = Ut.batch(() =>
            te(this, ot)
              .findAll(e)
              .filter((a) => !a.isDisabled())
              .map((a) => {
                let s = a.fetch(void 0, t);
                return (
                  t.throwOnError || (s = s.catch(Ln)),
                  a.state.fetchStatus === "paused" ? Promise.resolve() : s
                );
              })
          );
        return Promise.all(o).then(Ln);
      }
      fetchQuery(e) {
        const n = this.defaultQueryOptions(e);
        n.retry === void 0 && (n.retry = !1);
        const t = te(this, ot).build(this, n);
        return t.isStaleByTime(_y(n.staleTime, t))
          ? t.fetch(n)
          : Promise.resolve(t.state.data);
      }
      prefetchQuery(e) {
        return this.fetchQuery(e).then(Ln).catch(Ln);
      }
      fetchInfiniteQuery(e) {
        return (e.behavior = ky(e.pages)), this.fetchQuery(e);
      }
      prefetchInfiniteQuery(e) {
        return this.fetchInfiniteQuery(e).then(Ln).catch(Ln);
      }
      ensureInfiniteQueryData(e) {
        return (e.behavior = ky(e.pages)), this.ensureQueryData(e);
      }
      resumePausedMutations() {
        return Zu.isOnline()
          ? te(this, ci).resumePausedMutations()
          : Promise.resolve();
      }
      getQueryCache() {
        return te(this, ot);
      }
      getMutationCache() {
        return te(this, ci);
      }
      getDefaultOptions() {
        return te(this, fi);
      }
      setDefaultOptions(e) {
        Oe(this, fi, e);
      }
      setQueryDefaults(e, n) {
        te(this, Xo).set(Fl(e), { queryKey: e, defaultOptions: n });
      }
      getQueryDefaults(e) {
        const n = [...te(this, Xo).values()],
          t = {};
        return (
          n.forEach((o) => {
            Il(e, o.queryKey) && Object.assign(t, o.defaultOptions);
          }),
          t
        );
      }
      setMutationDefaults(e, n) {
        te(this, Yo).set(Fl(e), { mutationKey: e, defaultOptions: n });
      }
      getMutationDefaults(e) {
        const n = [...te(this, Yo).values()],
          t = {};
        return (
          n.forEach((o) => {
            Il(e, o.mutationKey) && Object.assign(t, o.defaultOptions);
          }),
          t
        );
      }
      defaultQueryOptions(e) {
        if (e._defaulted) return e;
        const n = {
          ...te(this, fi).queries,
          ...this.getQueryDefaults(e.queryKey),
          ...e,
          _defaulted: !0,
        };
        return (
          n.queryHash || (n.queryHash = Bp(n.queryKey, n)),
          n.refetchOnReconnect === void 0 &&
            (n.refetchOnReconnect = n.networkMode !== "always"),
          n.throwOnError === void 0 && (n.throwOnError = !!n.suspense),
          !n.networkMode && n.persister && (n.networkMode = "offlineFirst"),
          n.queryFn === Vp && (n.enabled = !1),
          n
        );
      }
      defaultMutationOptions(e) {
        return e != null && e._defaulted
          ? e
          : {
              ...te(this, fi).mutations,
              ...((e == null ? void 0 : e.mutationKey) &&
                this.getMutationDefaults(e.mutationKey)),
              ...e,
              _defaulted: !0,
            };
      }
      clear() {
        te(this, ot).clear(), te(this, ci).clear();
      }
    }),
    (ot = new WeakMap()),
    (ci = new WeakMap()),
    (fi = new WeakMap()),
    (Xo = new WeakMap()),
    (Yo = new WeakMap()),
    (di = new WeakMap()),
    (Jo = new WeakMap()),
    (ea = new WeakMap()),
    $1),
  OR = w.createContext(void 0),
  PR = ({ client: e, children: n }) => (
    w.useEffect(
      () => (
        e.mount(),
        () => {
          e.unmount();
        }
      ),
      [e]
    ),
    or.jsx(OR.Provider, { value: e, children: n })
  );
const kR = w.createContext({}),
  $R = ({ children: e, params: n }) =>
    or.jsx(kR.Provider, { value: n, children: e });
ne.createContext(null);
/*! pako 2.1.0 https://github.com/nodeca/pako @license (MIT AND Zlib) */ const TR = 4,
  Ty = 0,
  Ry = 1,
  RR = 2;
function ha(e) {
  let n = e.length;
  for (; --n >= 0; ) e[n] = 0;
}
const FR = 0,
  ob = 1,
  IR = 2,
  NR = 3,
  MR = 258,
  Up = 29,
  Yl = 256,
  Nl = Yl + 1 + Up,
  Wo = 30,
  Wp = 19,
  ab = 2 * Nl + 1,
  Di = 15,
  Qd = 16,
  AR = 7,
  qp = 256,
  lb = 16,
  sb = 17,
  ub = 18,
  up = new Uint8Array([
    0, 0, 0, 0, 0, 0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 2, 3, 3, 3, 3, 4, 4, 4, 4, 5,
    5, 5, 5, 0,
  ]),
  Lu = new Uint8Array([
    0, 0, 0, 0, 1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8, 9, 9, 10, 10,
    11, 11, 12, 12, 13, 13,
  ]),
  jR = new Uint8Array([
    0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 2, 3, 7,
  ]),
  cb = new Uint8Array([
    16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15,
  ]),
  LR = 512,
  kr = new Array((Nl + 2) * 2);
ha(kr);
const Sl = new Array(Wo * 2);
ha(Sl);
const Ml = new Array(LR);
ha(Ml);
const Al = new Array(MR - NR + 1);
ha(Al);
const Gp = new Array(Up);
ha(Gp);
const Xu = new Array(Wo);
ha(Xu);
function Zd(e, n, t, o, a) {
  (this.static_tree = e),
    (this.extra_bits = n),
    (this.extra_base = t),
    (this.elems = o),
    (this.max_length = a),
    (this.has_stree = e && e.length);
}
let fb, db, hb;
function Xd(e, n) {
  (this.dyn_tree = e), (this.max_code = 0), (this.stat_desc = n);
}
const pb = (e) => (e < 256 ? Ml[e] : Ml[256 + (e >>> 7)]),
  jl = (e, n) => {
    (e.pending_buf[e.pending++] = n & 255),
      (e.pending_buf[e.pending++] = (n >>> 8) & 255);
  },
  tn = (e, n, t) => {
    e.bi_valid > Qd - t
      ? ((e.bi_buf |= (n << e.bi_valid) & 65535),
        jl(e, e.bi_buf),
        (e.bi_buf = n >> (Qd - e.bi_valid)),
        (e.bi_valid += t - Qd))
      : ((e.bi_buf |= (n << e.bi_valid) & 65535), (e.bi_valid += t));
  },
  ar = (e, n, t) => {
    tn(e, t[n * 2], t[n * 2 + 1]);
  },
  mb = (e, n) => {
    let t = 0;
    do (t |= e & 1), (e >>>= 1), (t <<= 1);
    while (--n > 0);
    return t >>> 1;
  },
  zR = (e) => {
    e.bi_valid === 16
      ? (jl(e, e.bi_buf), (e.bi_buf = 0), (e.bi_valid = 0))
      : e.bi_valid >= 8 &&
        ((e.pending_buf[e.pending++] = e.bi_buf & 255),
        (e.bi_buf >>= 8),
        (e.bi_valid -= 8));
  },
  DR = (e, n) => {
    const t = n.dyn_tree,
      o = n.max_code,
      a = n.stat_desc.static_tree,
      s = n.stat_desc.has_stree,
      c = n.stat_desc.extra_bits,
      f = n.stat_desc.extra_base,
      p = n.stat_desc.max_length;
    let h,
      m,
      S,
      g,
      x,
      _,
      C = 0;
    for (g = 0; g <= Di; g++) e.bl_count[g] = 0;
    for (t[e.heap[e.heap_max] * 2 + 1] = 0, h = e.heap_max + 1; h < ab; h++)
      (m = e.heap[h]),
        (g = t[t[m * 2 + 1] * 2 + 1] + 1),
        g > p && ((g = p), C++),
        (t[m * 2 + 1] = g),
        !(m > o) &&
          (e.bl_count[g]++,
          (x = 0),
          m >= f && (x = c[m - f]),
          (_ = t[m * 2]),
          (e.opt_len += _ * (g + x)),
          s && (e.static_len += _ * (a[m * 2 + 1] + x)));
    if (C !== 0) {
      do {
        for (g = p - 1; e.bl_count[g] === 0; ) g--;
        e.bl_count[g]--, (e.bl_count[g + 1] += 2), e.bl_count[p]--, (C -= 2);
      } while (C > 0);
      for (g = p; g !== 0; g--)
        for (m = e.bl_count[g]; m !== 0; )
          (S = e.heap[--h]),
            !(S > o) &&
              (t[S * 2 + 1] !== g &&
                ((e.opt_len += (g - t[S * 2 + 1]) * t[S * 2]),
                (t[S * 2 + 1] = g)),
              m--);
    }
  },
  vb = (e, n, t) => {
    const o = new Array(Di + 1);
    let a = 0,
      s,
      c;
    for (s = 1; s <= Di; s++) (a = (a + t[s - 1]) << 1), (o[s] = a);
    for (c = 0; c <= n; c++) {
      let f = e[c * 2 + 1];
      f !== 0 && (e[c * 2] = mb(o[f]++, f));
    }
  },
  HR = () => {
    let e, n, t, o, a;
    const s = new Array(Di + 1);
    for (t = 0, o = 0; o < Up - 1; o++)
      for (Gp[o] = t, e = 0; e < 1 << up[o]; e++) Al[t++] = o;
    for (Al[t - 1] = o, a = 0, o = 0; o < 16; o++)
      for (Xu[o] = a, e = 0; e < 1 << Lu[o]; e++) Ml[a++] = o;
    for (a >>= 7; o < Wo; o++)
      for (Xu[o] = a << 7, e = 0; e < 1 << (Lu[o] - 7); e++) Ml[256 + a++] = o;
    for (n = 0; n <= Di; n++) s[n] = 0;
    for (e = 0; e <= 143; ) (kr[e * 2 + 1] = 8), e++, s[8]++;
    for (; e <= 255; ) (kr[e * 2 + 1] = 9), e++, s[9]++;
    for (; e <= 279; ) (kr[e * 2 + 1] = 7), e++, s[7]++;
    for (; e <= 287; ) (kr[e * 2 + 1] = 8), e++, s[8]++;
    for (vb(kr, Nl + 1, s), e = 0; e < Wo; e++)
      (Sl[e * 2 + 1] = 5), (Sl[e * 2] = mb(e, 5));
    (fb = new Zd(kr, up, Yl + 1, Nl, Di)),
      (db = new Zd(Sl, Lu, 0, Wo, Di)),
      (hb = new Zd(new Array(0), jR, 0, Wp, AR));
  },
  gb = (e) => {
    let n;
    for (n = 0; n < Nl; n++) e.dyn_ltree[n * 2] = 0;
    for (n = 0; n < Wo; n++) e.dyn_dtree[n * 2] = 0;
    for (n = 0; n < Wp; n++) e.bl_tree[n * 2] = 0;
    (e.dyn_ltree[qp * 2] = 1),
      (e.opt_len = e.static_len = 0),
      (e.sym_next = e.matches = 0);
  },
  yb = (e) => {
    e.bi_valid > 8
      ? jl(e, e.bi_buf)
      : e.bi_valid > 0 && (e.pending_buf[e.pending++] = e.bi_buf),
      (e.bi_buf = 0),
      (e.bi_valid = 0);
  },
  Fy = (e, n, t, o) => {
    const a = n * 2,
      s = t * 2;
    return e[a] < e[s] || (e[a] === e[s] && o[n] <= o[t]);
  },
  Yd = (e, n, t) => {
    const o = e.heap[t];
    let a = t << 1;
    for (
      ;
      a <= e.heap_len &&
      (a < e.heap_len && Fy(n, e.heap[a + 1], e.heap[a], e.depth) && a++,
      !Fy(n, o, e.heap[a], e.depth));

    )
      (e.heap[t] = e.heap[a]), (t = a), (a <<= 1);
    e.heap[t] = o;
  },
  Iy = (e, n, t) => {
    let o,
      a,
      s = 0,
      c,
      f;
    if (e.sym_next !== 0)
      do
        (o = e.pending_buf[e.sym_buf + s++] & 255),
          (o += (e.pending_buf[e.sym_buf + s++] & 255) << 8),
          (a = e.pending_buf[e.sym_buf + s++]),
          o === 0
            ? ar(e, a, n)
            : ((c = Al[a]),
              ar(e, c + Yl + 1, n),
              (f = up[c]),
              f !== 0 && ((a -= Gp[c]), tn(e, a, f)),
              o--,
              (c = pb(o)),
              ar(e, c, t),
              (f = Lu[c]),
              f !== 0 && ((o -= Xu[c]), tn(e, o, f)));
      while (s < e.sym_next);
    ar(e, qp, n);
  },
  cp = (e, n) => {
    const t = n.dyn_tree,
      o = n.stat_desc.static_tree,
      a = n.stat_desc.has_stree,
      s = n.stat_desc.elems;
    let c,
      f,
      p = -1,
      h;
    for (e.heap_len = 0, e.heap_max = ab, c = 0; c < s; c++)
      t[c * 2] !== 0
        ? ((e.heap[++e.heap_len] = p = c), (e.depth[c] = 0))
        : (t[c * 2 + 1] = 0);
    for (; e.heap_len < 2; )
      (h = e.heap[++e.heap_len] = p < 2 ? ++p : 0),
        (t[h * 2] = 1),
        (e.depth[h] = 0),
        e.opt_len--,
        a && (e.static_len -= o[h * 2 + 1]);
    for (n.max_code = p, c = e.heap_len >> 1; c >= 1; c--) Yd(e, t, c);
    h = s;
    do
      (c = e.heap[1]),
        (e.heap[1] = e.heap[e.heap_len--]),
        Yd(e, t, 1),
        (f = e.heap[1]),
        (e.heap[--e.heap_max] = c),
        (e.heap[--e.heap_max] = f),
        (t[h * 2] = t[c * 2] + t[f * 2]),
        (e.depth[h] = (e.depth[c] >= e.depth[f] ? e.depth[c] : e.depth[f]) + 1),
        (t[c * 2 + 1] = t[f * 2 + 1] = h),
        (e.heap[1] = h++),
        Yd(e, t, 1);
    while (e.heap_len >= 2);
    (e.heap[--e.heap_max] = e.heap[1]), DR(e, n), vb(t, p, e.bl_count);
  },
  Ny = (e, n, t) => {
    let o,
      a = -1,
      s,
      c = n[0 * 2 + 1],
      f = 0,
      p = 7,
      h = 4;
    for (
      c === 0 && ((p = 138), (h = 3)), n[(t + 1) * 2 + 1] = 65535, o = 0;
      o <= t;
      o++
    )
      (s = c),
        (c = n[(o + 1) * 2 + 1]),
        !(++f < p && s === c) &&
          (f < h
            ? (e.bl_tree[s * 2] += f)
            : s !== 0
            ? (s !== a && e.bl_tree[s * 2]++, e.bl_tree[lb * 2]++)
            : f <= 10
            ? e.bl_tree[sb * 2]++
            : e.bl_tree[ub * 2]++,
          (f = 0),
          (a = s),
          c === 0
            ? ((p = 138), (h = 3))
            : s === c
            ? ((p = 6), (h = 3))
            : ((p = 7), (h = 4)));
  },
  My = (e, n, t) => {
    let o,
      a = -1,
      s,
      c = n[0 * 2 + 1],
      f = 0,
      p = 7,
      h = 4;
    for (c === 0 && ((p = 138), (h = 3)), o = 0; o <= t; o++)
      if (((s = c), (c = n[(o + 1) * 2 + 1]), !(++f < p && s === c))) {
        if (f < h)
          do ar(e, s, e.bl_tree);
          while (--f !== 0);
        else
          s !== 0
            ? (s !== a && (ar(e, s, e.bl_tree), f--),
              ar(e, lb, e.bl_tree),
              tn(e, f - 3, 2))
            : f <= 10
            ? (ar(e, sb, e.bl_tree), tn(e, f - 3, 3))
            : (ar(e, ub, e.bl_tree), tn(e, f - 11, 7));
        (f = 0),
          (a = s),
          c === 0
            ? ((p = 138), (h = 3))
            : s === c
            ? ((p = 6), (h = 3))
            : ((p = 7), (h = 4));
      }
  },
  BR = (e) => {
    let n;
    for (
      Ny(e, e.dyn_ltree, e.l_desc.max_code),
        Ny(e, e.dyn_dtree, e.d_desc.max_code),
        cp(e, e.bl_desc),
        n = Wp - 1;
      n >= 3 && e.bl_tree[cb[n] * 2 + 1] === 0;
      n--
    );
    return (e.opt_len += 3 * (n + 1) + 5 + 5 + 4), n;
  },
  VR = (e, n, t, o) => {
    let a;
    for (tn(e, n - 257, 5), tn(e, t - 1, 5), tn(e, o - 4, 4), a = 0; a < o; a++)
      tn(e, e.bl_tree[cb[a] * 2 + 1], 3);
    My(e, e.dyn_ltree, n - 1), My(e, e.dyn_dtree, t - 1);
  },
  UR = (e) => {
    let n = 4093624447,
      t;
    for (t = 0; t <= 31; t++, n >>>= 1)
      if (n & 1 && e.dyn_ltree[t * 2] !== 0) return Ty;
    if (
      e.dyn_ltree[9 * 2] !== 0 ||
      e.dyn_ltree[10 * 2] !== 0 ||
      e.dyn_ltree[13 * 2] !== 0
    )
      return Ry;
    for (t = 32; t < Yl; t++) if (e.dyn_ltree[t * 2] !== 0) return Ry;
    return Ty;
  };
let Ay = !1;
const WR = (e) => {
    Ay || (HR(), (Ay = !0)),
      (e.l_desc = new Xd(e.dyn_ltree, fb)),
      (e.d_desc = new Xd(e.dyn_dtree, db)),
      (e.bl_desc = new Xd(e.bl_tree, hb)),
      (e.bi_buf = 0),
      (e.bi_valid = 0),
      gb(e);
  },
  Sb = (e, n, t, o) => {
    tn(e, (FR << 1) + (o ? 1 : 0), 3),
      yb(e),
      jl(e, t),
      jl(e, ~t),
      t && e.pending_buf.set(e.window.subarray(n, n + t), e.pending),
      (e.pending += t);
  },
  qR = (e) => {
    tn(e, ob << 1, 3), ar(e, qp, kr), zR(e);
  },
  GR = (e, n, t, o) => {
    let a,
      s,
      c = 0;
    e.level > 0
      ? (e.strm.data_type === RR && (e.strm.data_type = UR(e)),
        cp(e, e.l_desc),
        cp(e, e.d_desc),
        (c = BR(e)),
        (a = (e.opt_len + 3 + 7) >>> 3),
        (s = (e.static_len + 3 + 7) >>> 3),
        s <= a && (a = s))
      : (a = s = t + 5),
      t + 4 <= a && n !== -1
        ? Sb(e, n, t, o)
        : e.strategy === TR || s === a
        ? (tn(e, (ob << 1) + (o ? 1 : 0), 3), Iy(e, kr, Sl))
        : (tn(e, (IR << 1) + (o ? 1 : 0), 3),
          VR(e, e.l_desc.max_code + 1, e.d_desc.max_code + 1, c + 1),
          Iy(e, e.dyn_ltree, e.dyn_dtree)),
      gb(e),
      o && yb(e);
  },
  KR = (e, n, t) => (
    (e.pending_buf[e.sym_buf + e.sym_next++] = n),
    (e.pending_buf[e.sym_buf + e.sym_next++] = n >> 8),
    (e.pending_buf[e.sym_buf + e.sym_next++] = t),
    n === 0
      ? e.dyn_ltree[t * 2]++
      : (e.matches++,
        n--,
        e.dyn_ltree[(Al[t] + Yl + 1) * 2]++,
        e.dyn_dtree[pb(n) * 2]++),
    e.sym_next === e.sym_end
  );
var QR = WR,
  ZR = Sb,
  XR = GR,
  YR = KR,
  JR = qR,
  e4 = {
    _tr_init: QR,
    _tr_stored_block: ZR,
    _tr_flush_block: XR,
    _tr_tally: YR,
    _tr_align: JR,
  };
const t4 = (e, n, t, o) => {
  let a = (e & 65535) | 0,
    s = ((e >>> 16) & 65535) | 0,
    c = 0;
  for (; t !== 0; ) {
    (c = t > 2e3 ? 2e3 : t), (t -= c);
    do (a = (a + n[o++]) | 0), (s = (s + a) | 0);
    while (--c);
    (a %= 65521), (s %= 65521);
  }
  return a | (s << 16) | 0;
};
var Ll = t4;
const n4 = () => {
    let e,
      n = [];
    for (var t = 0; t < 256; t++) {
      e = t;
      for (var o = 0; o < 8; o++) e = e & 1 ? 3988292384 ^ (e >>> 1) : e >>> 1;
      n[t] = e;
    }
    return n;
  },
  r4 = new Uint32Array(n4()),
  i4 = (e, n, t, o) => {
    const a = r4,
      s = o + t;
    e ^= -1;
    for (let c = o; c < s; c++) e = (e >>> 8) ^ a[(e ^ n[c]) & 255];
    return e ^ -1;
  };
var Ot = i4,
  Xi = {
    2: "need dictionary",
    1: "stream end",
    0: "",
    "-1": "file error",
    "-2": "stream error",
    "-3": "data error",
    "-4": "insufficient memory",
    "-5": "buffer error",
    "-6": "incompatible version",
  },
  Jl = {
    Z_NO_FLUSH: 0,
    Z_PARTIAL_FLUSH: 1,
    Z_SYNC_FLUSH: 2,
    Z_FULL_FLUSH: 3,
    Z_FINISH: 4,
    Z_BLOCK: 5,
    Z_TREES: 6,
    Z_OK: 0,
    Z_STREAM_END: 1,
    Z_NEED_DICT: 2,
    Z_ERRNO: -1,
    Z_STREAM_ERROR: -2,
    Z_DATA_ERROR: -3,
    Z_MEM_ERROR: -4,
    Z_BUF_ERROR: -5,
    Z_NO_COMPRESSION: 0,
    Z_BEST_SPEED: 1,
    Z_BEST_COMPRESSION: 9,
    Z_DEFAULT_COMPRESSION: -1,
    Z_FILTERED: 1,
    Z_HUFFMAN_ONLY: 2,
    Z_RLE: 3,
    Z_FIXED: 4,
    Z_DEFAULT_STRATEGY: 0,
    Z_BINARY: 0,
    Z_TEXT: 1,
    Z_UNKNOWN: 2,
    Z_DEFLATED: 8,
  };
const {
    _tr_init: o4,
    _tr_stored_block: fp,
    _tr_flush_block: a4,
    _tr_tally: vi,
    _tr_align: l4,
  } = e4,
  {
    Z_NO_FLUSH: gi,
    Z_PARTIAL_FLUSH: s4,
    Z_FULL_FLUSH: u4,
    Z_FINISH: Pn,
    Z_BLOCK: jy,
    Z_OK: Tt,
    Z_STREAM_END: Ly,
    Z_STREAM_ERROR: sr,
    Z_DATA_ERROR: c4,
    Z_BUF_ERROR: Jd,
    Z_DEFAULT_COMPRESSION: f4,
    Z_FILTERED: d4,
    Z_HUFFMAN_ONLY: _u,
    Z_RLE: h4,
    Z_FIXED: p4,
    Z_DEFAULT_STRATEGY: m4,
    Z_UNKNOWN: v4,
    Z_DEFLATED: xc,
  } = Jl,
  g4 = 9,
  y4 = 15,
  S4 = 8,
  w4 = 29,
  b4 = 256,
  dp = b4 + 1 + w4,
  C4 = 30,
  _4 = 19,
  x4 = 2 * dp + 1,
  E4 = 15,
  Fe = 3,
  mi = 258,
  ur = mi + Fe + 1,
  O4 = 32,
  aa = 42,
  Kp = 57,
  hp = 69,
  pp = 73,
  mp = 91,
  vp = 103,
  Hi = 113,
  pl = 666,
  Wt = 1,
  pa = 2,
  Yi = 3,
  ma = 4,
  P4 = 3,
  Bi = (e, n) => ((e.msg = Xi[n]), n),
  zy = (e) => e * 2 - (e > 4 ? 9 : 0),
  li = (e) => {
    let n = e.length;
    for (; --n >= 0; ) e[n] = 0;
  },
  k4 = (e) => {
    let n,
      t,
      o,
      a = e.w_size;
    (n = e.hash_size), (o = n);
    do (t = e.head[--o]), (e.head[o] = t >= a ? t - a : 0);
    while (--n);
    (n = a), (o = n);
    do (t = e.prev[--o]), (e.prev[o] = t >= a ? t - a : 0);
    while (--n);
  };
let $4 = (e, n, t) => ((n << e.hash_shift) ^ t) & e.hash_mask,
  yi = $4;
const cn = (e) => {
    const n = e.state;
    let t = n.pending;
    t > e.avail_out && (t = e.avail_out),
      t !== 0 &&
        (e.output.set(
          n.pending_buf.subarray(n.pending_out, n.pending_out + t),
          e.next_out
        ),
        (e.next_out += t),
        (n.pending_out += t),
        (e.total_out += t),
        (e.avail_out -= t),
        (n.pending -= t),
        n.pending === 0 && (n.pending_out = 0));
  },
  dn = (e, n) => {
    a4(
      e,
      e.block_start >= 0 ? e.block_start : -1,
      e.strstart - e.block_start,
      n
    ),
      (e.block_start = e.strstart),
      cn(e.strm);
  },
  je = (e, n) => {
    e.pending_buf[e.pending++] = n;
  },
  fl = (e, n) => {
    (e.pending_buf[e.pending++] = (n >>> 8) & 255),
      (e.pending_buf[e.pending++] = n & 255);
  },
  gp = (e, n, t, o) => {
    let a = e.avail_in;
    return (
      a > o && (a = o),
      a === 0
        ? 0
        : ((e.avail_in -= a),
          n.set(e.input.subarray(e.next_in, e.next_in + a), t),
          e.state.wrap === 1
            ? (e.adler = Ll(e.adler, n, a, t))
            : e.state.wrap === 2 && (e.adler = Ot(e.adler, n, a, t)),
          (e.next_in += a),
          (e.total_in += a),
          a)
    );
  },
  wb = (e, n) => {
    let t = e.max_chain_length,
      o = e.strstart,
      a,
      s,
      c = e.prev_length,
      f = e.nice_match;
    const p = e.strstart > e.w_size - ur ? e.strstart - (e.w_size - ur) : 0,
      h = e.window,
      m = e.w_mask,
      S = e.prev,
      g = e.strstart + mi;
    let x = h[o + c - 1],
      _ = h[o + c];
    e.prev_length >= e.good_match && (t >>= 2),
      f > e.lookahead && (f = e.lookahead);
    do
      if (
        ((a = n),
        !(
          h[a + c] !== _ ||
          h[a + c - 1] !== x ||
          h[a] !== h[o] ||
          h[++a] !== h[o + 1]
        ))
      ) {
        (o += 2), a++;
        do;
        while (
          h[++o] === h[++a] &&
          h[++o] === h[++a] &&
          h[++o] === h[++a] &&
          h[++o] === h[++a] &&
          h[++o] === h[++a] &&
          h[++o] === h[++a] &&
          h[++o] === h[++a] &&
          h[++o] === h[++a] &&
          o < g
        );
        if (((s = mi - (g - o)), (o = g - mi), s > c)) {
          if (((e.match_start = n), (c = s), s >= f)) break;
          (x = h[o + c - 1]), (_ = h[o + c]);
        }
      }
    while ((n = S[n & m]) > p && --t !== 0);
    return c <= e.lookahead ? c : e.lookahead;
  },
  la = (e) => {
    const n = e.w_size;
    let t, o, a;
    do {
      if (
        ((o = e.window_size - e.lookahead - e.strstart),
        e.strstart >= n + (n - ur) &&
          (e.window.set(e.window.subarray(n, n + n - o), 0),
          (e.match_start -= n),
          (e.strstart -= n),
          (e.block_start -= n),
          e.insert > e.strstart && (e.insert = e.strstart),
          k4(e),
          (o += n)),
        e.strm.avail_in === 0)
      )
        break;
      if (
        ((t = gp(e.strm, e.window, e.strstart + e.lookahead, o)),
        (e.lookahead += t),
        e.lookahead + e.insert >= Fe)
      )
        for (
          a = e.strstart - e.insert,
            e.ins_h = e.window[a],
            e.ins_h = yi(e, e.ins_h, e.window[a + 1]);
          e.insert &&
          ((e.ins_h = yi(e, e.ins_h, e.window[a + Fe - 1])),
          (e.prev[a & e.w_mask] = e.head[e.ins_h]),
          (e.head[e.ins_h] = a),
          a++,
          e.insert--,
          !(e.lookahead + e.insert < Fe));

        );
    } while (e.lookahead < ur && e.strm.avail_in !== 0);
  },
  bb = (e, n) => {
    let t =
        e.pending_buf_size - 5 > e.w_size ? e.w_size : e.pending_buf_size - 5,
      o,
      a,
      s,
      c = 0,
      f = e.strm.avail_in;
    do {
      if (
        ((o = 65535),
        (s = (e.bi_valid + 42) >> 3),
        e.strm.avail_out < s ||
          ((s = e.strm.avail_out - s),
          (a = e.strstart - e.block_start),
          o > a + e.strm.avail_in && (o = a + e.strm.avail_in),
          o > s && (o = s),
          o < t &&
            ((o === 0 && n !== Pn) || n === gi || o !== a + e.strm.avail_in)))
      )
        break;
      (c = n === Pn && o === a + e.strm.avail_in ? 1 : 0),
        fp(e, 0, 0, c),
        (e.pending_buf[e.pending - 4] = o),
        (e.pending_buf[e.pending - 3] = o >> 8),
        (e.pending_buf[e.pending - 2] = ~o),
        (e.pending_buf[e.pending - 1] = ~o >> 8),
        cn(e.strm),
        a &&
          (a > o && (a = o),
          e.strm.output.set(
            e.window.subarray(e.block_start, e.block_start + a),
            e.strm.next_out
          ),
          (e.strm.next_out += a),
          (e.strm.avail_out -= a),
          (e.strm.total_out += a),
          (e.block_start += a),
          (o -= a)),
        o &&
          (gp(e.strm, e.strm.output, e.strm.next_out, o),
          (e.strm.next_out += o),
          (e.strm.avail_out -= o),
          (e.strm.total_out += o));
    } while (c === 0);
    return (
      (f -= e.strm.avail_in),
      f &&
        (f >= e.w_size
          ? ((e.matches = 2),
            e.window.set(
              e.strm.input.subarray(e.strm.next_in - e.w_size, e.strm.next_in),
              0
            ),
            (e.strstart = e.w_size),
            (e.insert = e.strstart))
          : (e.window_size - e.strstart <= f &&
              ((e.strstart -= e.w_size),
              e.window.set(
                e.window.subarray(e.w_size, e.w_size + e.strstart),
                0
              ),
              e.matches < 2 && e.matches++,
              e.insert > e.strstart && (e.insert = e.strstart)),
            e.window.set(
              e.strm.input.subarray(e.strm.next_in - f, e.strm.next_in),
              e.strstart
            ),
            (e.strstart += f),
            (e.insert += f > e.w_size - e.insert ? e.w_size - e.insert : f)),
        (e.block_start = e.strstart)),
      e.high_water < e.strstart && (e.high_water = e.strstart),
      c
        ? ma
        : n !== gi &&
          n !== Pn &&
          e.strm.avail_in === 0 &&
          e.strstart === e.block_start
        ? pa
        : ((s = e.window_size - e.strstart),
          e.strm.avail_in > s &&
            e.block_start >= e.w_size &&
            ((e.block_start -= e.w_size),
            (e.strstart -= e.w_size),
            e.window.set(e.window.subarray(e.w_size, e.w_size + e.strstart), 0),
            e.matches < 2 && e.matches++,
            (s += e.w_size),
            e.insert > e.strstart && (e.insert = e.strstart)),
          s > e.strm.avail_in && (s = e.strm.avail_in),
          s &&
            (gp(e.strm, e.window, e.strstart, s),
            (e.strstart += s),
            (e.insert += s > e.w_size - e.insert ? e.w_size - e.insert : s)),
          e.high_water < e.strstart && (e.high_water = e.strstart),
          (s = (e.bi_valid + 42) >> 3),
          (s = e.pending_buf_size - s > 65535 ? 65535 : e.pending_buf_size - s),
          (t = s > e.w_size ? e.w_size : s),
          (a = e.strstart - e.block_start),
          (a >= t ||
            ((a || n === Pn) && n !== gi && e.strm.avail_in === 0 && a <= s)) &&
            ((o = a > s ? s : a),
            (c = n === Pn && e.strm.avail_in === 0 && o === a ? 1 : 0),
            fp(e, e.block_start, o, c),
            (e.block_start += o),
            cn(e.strm)),
          c ? Yi : Wt)
    );
  },
  eh = (e, n) => {
    let t, o;
    for (;;) {
      if (e.lookahead < ur) {
        if ((la(e), e.lookahead < ur && n === gi)) return Wt;
        if (e.lookahead === 0) break;
      }
      if (
        ((t = 0),
        e.lookahead >= Fe &&
          ((e.ins_h = yi(e, e.ins_h, e.window[e.strstart + Fe - 1])),
          (t = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h]),
          (e.head[e.ins_h] = e.strstart)),
        t !== 0 &&
          e.strstart - t <= e.w_size - ur &&
          (e.match_length = wb(e, t)),
        e.match_length >= Fe)
      )
        if (
          ((o = vi(e, e.strstart - e.match_start, e.match_length - Fe)),
          (e.lookahead -= e.match_length),
          e.match_length <= e.max_lazy_match && e.lookahead >= Fe)
        ) {
          e.match_length--;
          do
            e.strstart++,
              (e.ins_h = yi(e, e.ins_h, e.window[e.strstart + Fe - 1])),
              (t = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h]),
              (e.head[e.ins_h] = e.strstart);
          while (--e.match_length !== 0);
          e.strstart++;
        } else
          (e.strstart += e.match_length),
            (e.match_length = 0),
            (e.ins_h = e.window[e.strstart]),
            (e.ins_h = yi(e, e.ins_h, e.window[e.strstart + 1]));
      else (o = vi(e, 0, e.window[e.strstart])), e.lookahead--, e.strstart++;
      if (o && (dn(e, !1), e.strm.avail_out === 0)) return Wt;
    }
    return (
      (e.insert = e.strstart < Fe - 1 ? e.strstart : Fe - 1),
      n === Pn
        ? (dn(e, !0), e.strm.avail_out === 0 ? Yi : ma)
        : e.sym_next && (dn(e, !1), e.strm.avail_out === 0)
        ? Wt
        : pa
    );
  },
  Ao = (e, n) => {
    let t, o, a;
    for (;;) {
      if (e.lookahead < ur) {
        if ((la(e), e.lookahead < ur && n === gi)) return Wt;
        if (e.lookahead === 0) break;
      }
      if (
        ((t = 0),
        e.lookahead >= Fe &&
          ((e.ins_h = yi(e, e.ins_h, e.window[e.strstart + Fe - 1])),
          (t = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h]),
          (e.head[e.ins_h] = e.strstart)),
        (e.prev_length = e.match_length),
        (e.prev_match = e.match_start),
        (e.match_length = Fe - 1),
        t !== 0 &&
          e.prev_length < e.max_lazy_match &&
          e.strstart - t <= e.w_size - ur &&
          ((e.match_length = wb(e, t)),
          e.match_length <= 5 &&
            (e.strategy === d4 ||
              (e.match_length === Fe && e.strstart - e.match_start > 4096)) &&
            (e.match_length = Fe - 1)),
        e.prev_length >= Fe && e.match_length <= e.prev_length)
      ) {
        (a = e.strstart + e.lookahead - Fe),
          (o = vi(e, e.strstart - 1 - e.prev_match, e.prev_length - Fe)),
          (e.lookahead -= e.prev_length - 1),
          (e.prev_length -= 2);
        do
          ++e.strstart <= a &&
            ((e.ins_h = yi(e, e.ins_h, e.window[e.strstart + Fe - 1])),
            (t = e.prev[e.strstart & e.w_mask] = e.head[e.ins_h]),
            (e.head[e.ins_h] = e.strstart));
        while (--e.prev_length !== 0);
        if (
          ((e.match_available = 0),
          (e.match_length = Fe - 1),
          e.strstart++,
          o && (dn(e, !1), e.strm.avail_out === 0))
        )
          return Wt;
      } else if (e.match_available) {
        if (
          ((o = vi(e, 0, e.window[e.strstart - 1])),
          o && dn(e, !1),
          e.strstart++,
          e.lookahead--,
          e.strm.avail_out === 0)
        )
          return Wt;
      } else (e.match_available = 1), e.strstart++, e.lookahead--;
    }
    return (
      e.match_available &&
        ((o = vi(e, 0, e.window[e.strstart - 1])), (e.match_available = 0)),
      (e.insert = e.strstart < Fe - 1 ? e.strstart : Fe - 1),
      n === Pn
        ? (dn(e, !0), e.strm.avail_out === 0 ? Yi : ma)
        : e.sym_next && (dn(e, !1), e.strm.avail_out === 0)
        ? Wt
        : pa
    );
  },
  T4 = (e, n) => {
    let t, o, a, s;
    const c = e.window;
    for (;;) {
      if (e.lookahead <= mi) {
        if ((la(e), e.lookahead <= mi && n === gi)) return Wt;
        if (e.lookahead === 0) break;
      }
      if (
        ((e.match_length = 0),
        e.lookahead >= Fe &&
          e.strstart > 0 &&
          ((a = e.strstart - 1),
          (o = c[a]),
          o === c[++a] && o === c[++a] && o === c[++a]))
      ) {
        s = e.strstart + mi;
        do;
        while (
          o === c[++a] &&
          o === c[++a] &&
          o === c[++a] &&
          o === c[++a] &&
          o === c[++a] &&
          o === c[++a] &&
          o === c[++a] &&
          o === c[++a] &&
          a < s
        );
        (e.match_length = mi - (s - a)),
          e.match_length > e.lookahead && (e.match_length = e.lookahead);
      }
      if (
        (e.match_length >= Fe
          ? ((t = vi(e, 1, e.match_length - Fe)),
            (e.lookahead -= e.match_length),
            (e.strstart += e.match_length),
            (e.match_length = 0))
          : ((t = vi(e, 0, e.window[e.strstart])), e.lookahead--, e.strstart++),
        t && (dn(e, !1), e.strm.avail_out === 0))
      )
        return Wt;
    }
    return (
      (e.insert = 0),
      n === Pn
        ? (dn(e, !0), e.strm.avail_out === 0 ? Yi : ma)
        : e.sym_next && (dn(e, !1), e.strm.avail_out === 0)
        ? Wt
        : pa
    );
  },
  R4 = (e, n) => {
    let t;
    for (;;) {
      if (e.lookahead === 0 && (la(e), e.lookahead === 0)) {
        if (n === gi) return Wt;
        break;
      }
      if (
        ((e.match_length = 0),
        (t = vi(e, 0, e.window[e.strstart])),
        e.lookahead--,
        e.strstart++,
        t && (dn(e, !1), e.strm.avail_out === 0))
      )
        return Wt;
    }
    return (
      (e.insert = 0),
      n === Pn
        ? (dn(e, !0), e.strm.avail_out === 0 ? Yi : ma)
        : e.sym_next && (dn(e, !1), e.strm.avail_out === 0)
        ? Wt
        : pa
    );
  };
function er(e, n, t, o, a) {
  (this.good_length = e),
    (this.max_lazy = n),
    (this.nice_length = t),
    (this.max_chain = o),
    (this.func = a);
}
const ml = [
    new er(0, 0, 0, 0, bb),
    new er(4, 4, 8, 4, eh),
    new er(4, 5, 16, 8, eh),
    new er(4, 6, 32, 32, eh),
    new er(4, 4, 16, 16, Ao),
    new er(8, 16, 32, 32, Ao),
    new er(8, 16, 128, 128, Ao),
    new er(8, 32, 128, 256, Ao),
    new er(32, 128, 258, 1024, Ao),
    new er(32, 258, 258, 4096, Ao),
  ],
  F4 = (e) => {
    (e.window_size = 2 * e.w_size),
      li(e.head),
      (e.max_lazy_match = ml[e.level].max_lazy),
      (e.good_match = ml[e.level].good_length),
      (e.nice_match = ml[e.level].nice_length),
      (e.max_chain_length = ml[e.level].max_chain),
      (e.strstart = 0),
      (e.block_start = 0),
      (e.lookahead = 0),
      (e.insert = 0),
      (e.match_length = e.prev_length = Fe - 1),
      (e.match_available = 0),
      (e.ins_h = 0);
  };
function I4() {
  (this.strm = null),
    (this.status = 0),
    (this.pending_buf = null),
    (this.pending_buf_size = 0),
    (this.pending_out = 0),
    (this.pending = 0),
    (this.wrap = 0),
    (this.gzhead = null),
    (this.gzindex = 0),
    (this.method = xc),
    (this.last_flush = -1),
    (this.w_size = 0),
    (this.w_bits = 0),
    (this.w_mask = 0),
    (this.window = null),
    (this.window_size = 0),
    (this.prev = null),
    (this.head = null),
    (this.ins_h = 0),
    (this.hash_size = 0),
    (this.hash_bits = 0),
    (this.hash_mask = 0),
    (this.hash_shift = 0),
    (this.block_start = 0),
    (this.match_length = 0),
    (this.prev_match = 0),
    (this.match_available = 0),
    (this.strstart = 0),
    (this.match_start = 0),
    (this.lookahead = 0),
    (this.prev_length = 0),
    (this.max_chain_length = 0),
    (this.max_lazy_match = 0),
    (this.level = 0),
    (this.strategy = 0),
    (this.good_match = 0),
    (this.nice_match = 0),
    (this.dyn_ltree = new Uint16Array(x4 * 2)),
    (this.dyn_dtree = new Uint16Array((2 * C4 + 1) * 2)),
    (this.bl_tree = new Uint16Array((2 * _4 + 1) * 2)),
    li(this.dyn_ltree),
    li(this.dyn_dtree),
    li(this.bl_tree),
    (this.l_desc = null),
    (this.d_desc = null),
    (this.bl_desc = null),
    (this.bl_count = new Uint16Array(E4 + 1)),
    (this.heap = new Uint16Array(2 * dp + 1)),
    li(this.heap),
    (this.heap_len = 0),
    (this.heap_max = 0),
    (this.depth = new Uint16Array(2 * dp + 1)),
    li(this.depth),
    (this.sym_buf = 0),
    (this.lit_bufsize = 0),
    (this.sym_next = 0),
    (this.sym_end = 0),
    (this.opt_len = 0),
    (this.static_len = 0),
    (this.matches = 0),
    (this.insert = 0),
    (this.bi_buf = 0),
    (this.bi_valid = 0);
}
const es = (e) => {
    if (!e) return 1;
    const n = e.state;
    return !n ||
      n.strm !== e ||
      (n.status !== aa &&
        n.status !== Kp &&
        n.status !== hp &&
        n.status !== pp &&
        n.status !== mp &&
        n.status !== vp &&
        n.status !== Hi &&
        n.status !== pl)
      ? 1
      : 0;
  },
  Cb = (e) => {
    if (es(e)) return Bi(e, sr);
    (e.total_in = e.total_out = 0), (e.data_type = v4);
    const n = e.state;
    return (
      (n.pending = 0),
      (n.pending_out = 0),
      n.wrap < 0 && (n.wrap = -n.wrap),
      (n.status = n.wrap === 2 ? Kp : n.wrap ? aa : Hi),
      (e.adler = n.wrap === 2 ? 0 : 1),
      (n.last_flush = -2),
      o4(n),
      Tt
    );
  },
  _b = (e) => {
    const n = Cb(e);
    return n === Tt && F4(e.state), n;
  },
  N4 = (e, n) =>
    es(e) || e.state.wrap !== 2 ? sr : ((e.state.gzhead = n), Tt),
  xb = (e, n, t, o, a, s) => {
    if (!e) return sr;
    let c = 1;
    if (
      (n === f4 && (n = 6),
      o < 0 ? ((c = 0), (o = -o)) : o > 15 && ((c = 2), (o -= 16)),
      a < 1 ||
        a > g4 ||
        t !== xc ||
        o < 8 ||
        o > 15 ||
        n < 0 ||
        n > 9 ||
        s < 0 ||
        s > p4 ||
        (o === 8 && c !== 1))
    )
      return Bi(e, sr);
    o === 8 && (o = 9);
    const f = new I4();
    return (
      (e.state = f),
      (f.strm = e),
      (f.status = aa),
      (f.wrap = c),
      (f.gzhead = null),
      (f.w_bits = o),
      (f.w_size = 1 << f.w_bits),
      (f.w_mask = f.w_size - 1),
      (f.hash_bits = a + 7),
      (f.hash_size = 1 << f.hash_bits),
      (f.hash_mask = f.hash_size - 1),
      (f.hash_shift = ~~((f.hash_bits + Fe - 1) / Fe)),
      (f.window = new Uint8Array(f.w_size * 2)),
      (f.head = new Uint16Array(f.hash_size)),
      (f.prev = new Uint16Array(f.w_size)),
      (f.lit_bufsize = 1 << (a + 6)),
      (f.pending_buf_size = f.lit_bufsize * 4),
      (f.pending_buf = new Uint8Array(f.pending_buf_size)),
      (f.sym_buf = f.lit_bufsize),
      (f.sym_end = (f.lit_bufsize - 1) * 3),
      (f.level = n),
      (f.strategy = s),
      (f.method = t),
      _b(e)
    );
  },
  M4 = (e, n) => xb(e, n, xc, y4, S4, m4),
  A4 = (e, n) => {
    if (es(e) || n > jy || n < 0) return e ? Bi(e, sr) : sr;
    const t = e.state;
    if (
      !e.output ||
      (e.avail_in !== 0 && !e.input) ||
      (t.status === pl && n !== Pn)
    )
      return Bi(e, e.avail_out === 0 ? Jd : sr);
    const o = t.last_flush;
    if (((t.last_flush = n), t.pending !== 0)) {
      if ((cn(e), e.avail_out === 0)) return (t.last_flush = -1), Tt;
    } else if (e.avail_in === 0 && zy(n) <= zy(o) && n !== Pn) return Bi(e, Jd);
    if (t.status === pl && e.avail_in !== 0) return Bi(e, Jd);
    if ((t.status === aa && t.wrap === 0 && (t.status = Hi), t.status === aa)) {
      let a = (xc + ((t.w_bits - 8) << 4)) << 8,
        s = -1;
      if (
        (t.strategy >= _u || t.level < 2
          ? (s = 0)
          : t.level < 6
          ? (s = 1)
          : t.level === 6
          ? (s = 2)
          : (s = 3),
        (a |= s << 6),
        t.strstart !== 0 && (a |= O4),
        (a += 31 - (a % 31)),
        fl(t, a),
        t.strstart !== 0 && (fl(t, e.adler >>> 16), fl(t, e.adler & 65535)),
        (e.adler = 1),
        (t.status = Hi),
        cn(e),
        t.pending !== 0)
      )
        return (t.last_flush = -1), Tt;
    }
    if (t.status === Kp) {
      if (((e.adler = 0), je(t, 31), je(t, 139), je(t, 8), t.gzhead))
        je(
          t,
          (t.gzhead.text ? 1 : 0) +
            (t.gzhead.hcrc ? 2 : 0) +
            (t.gzhead.extra ? 4 : 0) +
            (t.gzhead.name ? 8 : 0) +
            (t.gzhead.comment ? 16 : 0)
        ),
          je(t, t.gzhead.time & 255),
          je(t, (t.gzhead.time >> 8) & 255),
          je(t, (t.gzhead.time >> 16) & 255),
          je(t, (t.gzhead.time >> 24) & 255),
          je(t, t.level === 9 ? 2 : t.strategy >= _u || t.level < 2 ? 4 : 0),
          je(t, t.gzhead.os & 255),
          t.gzhead.extra &&
            t.gzhead.extra.length &&
            (je(t, t.gzhead.extra.length & 255),
            je(t, (t.gzhead.extra.length >> 8) & 255)),
          t.gzhead.hcrc && (e.adler = Ot(e.adler, t.pending_buf, t.pending, 0)),
          (t.gzindex = 0),
          (t.status = hp);
      else if (
        (je(t, 0),
        je(t, 0),
        je(t, 0),
        je(t, 0),
        je(t, 0),
        je(t, t.level === 9 ? 2 : t.strategy >= _u || t.level < 2 ? 4 : 0),
        je(t, P4),
        (t.status = Hi),
        cn(e),
        t.pending !== 0)
      )
        return (t.last_flush = -1), Tt;
    }
    if (t.status === hp) {
      if (t.gzhead.extra) {
        let a = t.pending,
          s = (t.gzhead.extra.length & 65535) - t.gzindex;
        for (; t.pending + s > t.pending_buf_size; ) {
          let f = t.pending_buf_size - t.pending;
          if (
            (t.pending_buf.set(
              t.gzhead.extra.subarray(t.gzindex, t.gzindex + f),
              t.pending
            ),
            (t.pending = t.pending_buf_size),
            t.gzhead.hcrc &&
              t.pending > a &&
              (e.adler = Ot(e.adler, t.pending_buf, t.pending - a, a)),
            (t.gzindex += f),
            cn(e),
            t.pending !== 0)
          )
            return (t.last_flush = -1), Tt;
          (a = 0), (s -= f);
        }
        let c = new Uint8Array(t.gzhead.extra);
        t.pending_buf.set(c.subarray(t.gzindex, t.gzindex + s), t.pending),
          (t.pending += s),
          t.gzhead.hcrc &&
            t.pending > a &&
            (e.adler = Ot(e.adler, t.pending_buf, t.pending - a, a)),
          (t.gzindex = 0);
      }
      t.status = pp;
    }
    if (t.status === pp) {
      if (t.gzhead.name) {
        let a = t.pending,
          s;
        do {
          if (t.pending === t.pending_buf_size) {
            if (
              (t.gzhead.hcrc &&
                t.pending > a &&
                (e.adler = Ot(e.adler, t.pending_buf, t.pending - a, a)),
              cn(e),
              t.pending !== 0)
            )
              return (t.last_flush = -1), Tt;
            a = 0;
          }
          t.gzindex < t.gzhead.name.length
            ? (s = t.gzhead.name.charCodeAt(t.gzindex++) & 255)
            : (s = 0),
            je(t, s);
        } while (s !== 0);
        t.gzhead.hcrc &&
          t.pending > a &&
          (e.adler = Ot(e.adler, t.pending_buf, t.pending - a, a)),
          (t.gzindex = 0);
      }
      t.status = mp;
    }
    if (t.status === mp) {
      if (t.gzhead.comment) {
        let a = t.pending,
          s;
        do {
          if (t.pending === t.pending_buf_size) {
            if (
              (t.gzhead.hcrc &&
                t.pending > a &&
                (e.adler = Ot(e.adler, t.pending_buf, t.pending - a, a)),
              cn(e),
              t.pending !== 0)
            )
              return (t.last_flush = -1), Tt;
            a = 0;
          }
          t.gzindex < t.gzhead.comment.length
            ? (s = t.gzhead.comment.charCodeAt(t.gzindex++) & 255)
            : (s = 0),
            je(t, s);
        } while (s !== 0);
        t.gzhead.hcrc &&
          t.pending > a &&
          (e.adler = Ot(e.adler, t.pending_buf, t.pending - a, a));
      }
      t.status = vp;
    }
    if (t.status === vp) {
      if (t.gzhead.hcrc) {
        if (t.pending + 2 > t.pending_buf_size && (cn(e), t.pending !== 0))
          return (t.last_flush = -1), Tt;
        je(t, e.adler & 255), je(t, (e.adler >> 8) & 255), (e.adler = 0);
      }
      if (((t.status = Hi), cn(e), t.pending !== 0))
        return (t.last_flush = -1), Tt;
    }
    if (
      e.avail_in !== 0 ||
      t.lookahead !== 0 ||
      (n !== gi && t.status !== pl)
    ) {
      let a =
        t.level === 0
          ? bb(t, n)
          : t.strategy === _u
          ? R4(t, n)
          : t.strategy === h4
          ? T4(t, n)
          : ml[t.level].func(t, n);
      if (((a === Yi || a === ma) && (t.status = pl), a === Wt || a === Yi))
        return e.avail_out === 0 && (t.last_flush = -1), Tt;
      if (
        a === pa &&
        (n === s4
          ? l4(t)
          : n !== jy &&
            (fp(t, 0, 0, !1),
            n === u4 &&
              (li(t.head),
              t.lookahead === 0 &&
                ((t.strstart = 0), (t.block_start = 0), (t.insert = 0)))),
        cn(e),
        e.avail_out === 0)
      )
        return (t.last_flush = -1), Tt;
    }
    return n !== Pn
      ? Tt
      : t.wrap <= 0
      ? Ly
      : (t.wrap === 2
          ? (je(t, e.adler & 255),
            je(t, (e.adler >> 8) & 255),
            je(t, (e.adler >> 16) & 255),
            je(t, (e.adler >> 24) & 255),
            je(t, e.total_in & 255),
            je(t, (e.total_in >> 8) & 255),
            je(t, (e.total_in >> 16) & 255),
            je(t, (e.total_in >> 24) & 255))
          : (fl(t, e.adler >>> 16), fl(t, e.adler & 65535)),
        cn(e),
        t.wrap > 0 && (t.wrap = -t.wrap),
        t.pending !== 0 ? Tt : Ly);
  },
  j4 = (e) => {
    if (es(e)) return sr;
    const n = e.state.status;
    return (e.state = null), n === Hi ? Bi(e, c4) : Tt;
  },
  L4 = (e, n) => {
    let t = n.length;
    if (es(e)) return sr;
    const o = e.state,
      a = o.wrap;
    if (a === 2 || (a === 1 && o.status !== aa) || o.lookahead) return sr;
    if (
      (a === 1 && (e.adler = Ll(e.adler, n, t, 0)), (o.wrap = 0), t >= o.w_size)
    ) {
      a === 0 &&
        (li(o.head), (o.strstart = 0), (o.block_start = 0), (o.insert = 0));
      let p = new Uint8Array(o.w_size);
      p.set(n.subarray(t - o.w_size, t), 0), (n = p), (t = o.w_size);
    }
    const s = e.avail_in,
      c = e.next_in,
      f = e.input;
    for (
      e.avail_in = t, e.next_in = 0, e.input = n, la(o);
      o.lookahead >= Fe;

    ) {
      let p = o.strstart,
        h = o.lookahead - (Fe - 1);
      do
        (o.ins_h = yi(o, o.ins_h, o.window[p + Fe - 1])),
          (o.prev[p & o.w_mask] = o.head[o.ins_h]),
          (o.head[o.ins_h] = p),
          p++;
      while (--h);
      (o.strstart = p), (o.lookahead = Fe - 1), la(o);
    }
    return (
      (o.strstart += o.lookahead),
      (o.block_start = o.strstart),
      (o.insert = o.lookahead),
      (o.lookahead = 0),
      (o.match_length = o.prev_length = Fe - 1),
      (o.match_available = 0),
      (e.next_in = c),
      (e.input = f),
      (e.avail_in = s),
      (o.wrap = a),
      Tt
    );
  };
var z4 = M4,
  D4 = xb,
  H4 = _b,
  B4 = Cb,
  V4 = N4,
  U4 = A4,
  W4 = j4,
  q4 = L4,
  G4 = "pako deflate (from Nodeca project)",
  wl = {
    deflateInit: z4,
    deflateInit2: D4,
    deflateReset: H4,
    deflateResetKeep: B4,
    deflateSetHeader: V4,
    deflate: U4,
    deflateEnd: W4,
    deflateSetDictionary: q4,
    deflateInfo: G4,
  };
const K4 = (e, n) => Object.prototype.hasOwnProperty.call(e, n);
var Q4 = function (e) {
    const n = Array.prototype.slice.call(arguments, 1);
    for (; n.length; ) {
      const t = n.shift();
      if (t) {
        if (typeof t != "object") throw new TypeError(t + "must be non-object");
        for (const o in t) K4(t, o) && (e[o] = t[o]);
      }
    }
    return e;
  },
  Z4 = (e) => {
    let n = 0;
    for (let o = 0, a = e.length; o < a; o++) n += e[o].length;
    const t = new Uint8Array(n);
    for (let o = 0, a = 0, s = e.length; o < s; o++) {
      let c = e[o];
      t.set(c, a), (a += c.length);
    }
    return t;
  },
  Ec = { assign: Q4, flattenChunks: Z4 };
let Eb = !0;
try {
  String.fromCharCode.apply(null, new Uint8Array(1));
} catch {
  Eb = !1;
}
const zl = new Uint8Array(256);
for (let e = 0; e < 256; e++)
  zl[e] =
    e >= 252
      ? 6
      : e >= 248
      ? 5
      : e >= 240
      ? 4
      : e >= 224
      ? 3
      : e >= 192
      ? 2
      : 1;
zl[254] = zl[254] = 1;
var X4 = (e) => {
  if (typeof TextEncoder == "function" && TextEncoder.prototype.encode)
    return new TextEncoder().encode(e);
  let n,
    t,
    o,
    a,
    s,
    c = e.length,
    f = 0;
  for (a = 0; a < c; a++)
    (t = e.charCodeAt(a)),
      (t & 64512) === 55296 &&
        a + 1 < c &&
        ((o = e.charCodeAt(a + 1)),
        (o & 64512) === 56320 &&
          ((t = 65536 + ((t - 55296) << 10) + (o - 56320)), a++)),
      (f += t < 128 ? 1 : t < 2048 ? 2 : t < 65536 ? 3 : 4);
  for (n = new Uint8Array(f), s = 0, a = 0; s < f; a++)
    (t = e.charCodeAt(a)),
      (t & 64512) === 55296 &&
        a + 1 < c &&
        ((o = e.charCodeAt(a + 1)),
        (o & 64512) === 56320 &&
          ((t = 65536 + ((t - 55296) << 10) + (o - 56320)), a++)),
      t < 128
        ? (n[s++] = t)
        : t < 2048
        ? ((n[s++] = 192 | (t >>> 6)), (n[s++] = 128 | (t & 63)))
        : t < 65536
        ? ((n[s++] = 224 | (t >>> 12)),
          (n[s++] = 128 | ((t >>> 6) & 63)),
          (n[s++] = 128 | (t & 63)))
        : ((n[s++] = 240 | (t >>> 18)),
          (n[s++] = 128 | ((t >>> 12) & 63)),
          (n[s++] = 128 | ((t >>> 6) & 63)),
          (n[s++] = 128 | (t & 63)));
  return n;
};
const Y4 = (e, n) => {
  if (n < 65534 && e.subarray && Eb)
    return String.fromCharCode.apply(
      null,
      e.length === n ? e : e.subarray(0, n)
    );
  let t = "";
  for (let o = 0; o < n; o++) t += String.fromCharCode(e[o]);
  return t;
};
var J4 = (e, n) => {
    const t = n || e.length;
    if (typeof TextDecoder == "function" && TextDecoder.prototype.decode)
      return new TextDecoder().decode(e.subarray(0, n));
    let o, a;
    const s = new Array(t * 2);
    for (a = 0, o = 0; o < t; ) {
      let c = e[o++];
      if (c < 128) {
        s[a++] = c;
        continue;
      }
      let f = zl[c];
      if (f > 4) {
        (s[a++] = 65533), (o += f - 1);
        continue;
      }
      for (c &= f === 2 ? 31 : f === 3 ? 15 : 7; f > 1 && o < t; )
        (c = (c << 6) | (e[o++] & 63)), f--;
      if (f > 1) {
        s[a++] = 65533;
        continue;
      }
      c < 65536
        ? (s[a++] = c)
        : ((c -= 65536),
          (s[a++] = 55296 | ((c >> 10) & 1023)),
          (s[a++] = 56320 | (c & 1023)));
    }
    return Y4(s, a);
  },
  eF = (e, n) => {
    (n = n || e.length), n > e.length && (n = e.length);
    let t = n - 1;
    for (; t >= 0 && (e[t] & 192) === 128; ) t--;
    return t < 0 || t === 0 ? n : t + zl[e[t]] > n ? t : n;
  },
  Dl = { string2buf: X4, buf2string: J4, utf8border: eF };
function tF() {
  (this.input = null),
    (this.next_in = 0),
    (this.avail_in = 0),
    (this.total_in = 0),
    (this.output = null),
    (this.next_out = 0),
    (this.avail_out = 0),
    (this.total_out = 0),
    (this.msg = ""),
    (this.state = null),
    (this.data_type = 2),
    (this.adler = 0);
}
var Ob = tF;
const Pb = Object.prototype.toString,
  {
    Z_NO_FLUSH: nF,
    Z_SYNC_FLUSH: rF,
    Z_FULL_FLUSH: iF,
    Z_FINISH: oF,
    Z_OK: Yu,
    Z_STREAM_END: aF,
    Z_DEFAULT_COMPRESSION: lF,
    Z_DEFAULT_STRATEGY: sF,
    Z_DEFLATED: uF,
  } = Jl;
function ts(e) {
  this.options = Ec.assign(
    {
      level: lF,
      method: uF,
      chunkSize: 16384,
      windowBits: 15,
      memLevel: 8,
      strategy: sF,
    },
    e || {}
  );
  let n = this.options;
  n.raw && n.windowBits > 0
    ? (n.windowBits = -n.windowBits)
    : n.gzip && n.windowBits > 0 && n.windowBits < 16 && (n.windowBits += 16),
    (this.err = 0),
    (this.msg = ""),
    (this.ended = !1),
    (this.chunks = []),
    (this.strm = new Ob()),
    (this.strm.avail_out = 0);
  let t = wl.deflateInit2(
    this.strm,
    n.level,
    n.method,
    n.windowBits,
    n.memLevel,
    n.strategy
  );
  if (t !== Yu) throw new Error(Xi[t]);
  if ((n.header && wl.deflateSetHeader(this.strm, n.header), n.dictionary)) {
    let o;
    if (
      (typeof n.dictionary == "string"
        ? (o = Dl.string2buf(n.dictionary))
        : Pb.call(n.dictionary) === "[object ArrayBuffer]"
        ? (o = new Uint8Array(n.dictionary))
        : (o = n.dictionary),
      (t = wl.deflateSetDictionary(this.strm, o)),
      t !== Yu)
    )
      throw new Error(Xi[t]);
    this._dict_set = !0;
  }
}
ts.prototype.push = function (e, n) {
  const t = this.strm,
    o = this.options.chunkSize;
  let a, s;
  if (this.ended) return !1;
  for (
    n === ~~n ? (s = n) : (s = n === !0 ? oF : nF),
      typeof e == "string"
        ? (t.input = Dl.string2buf(e))
        : Pb.call(e) === "[object ArrayBuffer]"
        ? (t.input = new Uint8Array(e))
        : (t.input = e),
      t.next_in = 0,
      t.avail_in = t.input.length;
    ;

  ) {
    if (
      (t.avail_out === 0 &&
        ((t.output = new Uint8Array(o)), (t.next_out = 0), (t.avail_out = o)),
      (s === rF || s === iF) && t.avail_out <= 6)
    ) {
      this.onData(t.output.subarray(0, t.next_out)), (t.avail_out = 0);
      continue;
    }
    if (((a = wl.deflate(t, s)), a === aF))
      return (
        t.next_out > 0 && this.onData(t.output.subarray(0, t.next_out)),
        (a = wl.deflateEnd(this.strm)),
        this.onEnd(a),
        (this.ended = !0),
        a === Yu
      );
    if (t.avail_out === 0) {
      this.onData(t.output);
      continue;
    }
    if (s > 0 && t.next_out > 0) {
      this.onData(t.output.subarray(0, t.next_out)), (t.avail_out = 0);
      continue;
    }
    if (t.avail_in === 0) break;
  }
  return !0;
};
ts.prototype.onData = function (e) {
  this.chunks.push(e);
};
ts.prototype.onEnd = function (e) {
  e === Yu && (this.result = Ec.flattenChunks(this.chunks)),
    (this.chunks = []),
    (this.err = e),
    (this.msg = this.strm.msg);
};
function Qp(e, n) {
  const t = new ts(n);
  if ((t.push(e, !0), t.err)) throw t.msg || Xi[t.err];
  return t.result;
}
function cF(e, n) {
  return (n = n || {}), (n.raw = !0), Qp(e, n);
}
function fF(e, n) {
  return (n = n || {}), (n.gzip = !0), Qp(e, n);
}
var dF = ts,
  hF = Qp,
  pF = cF,
  mF = fF,
  vF = { Deflate: dF, deflate: hF, deflateRaw: pF, gzip: mF };
const xu = 16209,
  gF = 16191;
var yF = function (n, t) {
  let o, a, s, c, f, p, h, m, S, g, x, _, C, y, O, E, k, P, T, N, R, M, I, L;
  const V = n.state;
  (o = n.next_in),
    (I = n.input),
    (a = o + (n.avail_in - 5)),
    (s = n.next_out),
    (L = n.output),
    (c = s - (t - n.avail_out)),
    (f = s + (n.avail_out - 257)),
    (p = V.dmax),
    (h = V.wsize),
    (m = V.whave),
    (S = V.wnext),
    (g = V.window),
    (x = V.hold),
    (_ = V.bits),
    (C = V.lencode),
    (y = V.distcode),
    (O = (1 << V.lenbits) - 1),
    (E = (1 << V.distbits) - 1);
  e: do {
    _ < 15 && ((x += I[o++] << _), (_ += 8), (x += I[o++] << _), (_ += 8)),
      (k = C[x & O]);
    t: for (;;) {
      if (
        ((P = k >>> 24), (x >>>= P), (_ -= P), (P = (k >>> 16) & 255), P === 0)
      )
        L[s++] = k & 65535;
      else if (P & 16) {
        (T = k & 65535),
          (P &= 15),
          P &&
            (_ < P && ((x += I[o++] << _), (_ += 8)),
            (T += x & ((1 << P) - 1)),
            (x >>>= P),
            (_ -= P)),
          _ < 15 &&
            ((x += I[o++] << _), (_ += 8), (x += I[o++] << _), (_ += 8)),
          (k = y[x & E]);
        n: for (;;) {
          if (
            ((P = k >>> 24),
            (x >>>= P),
            (_ -= P),
            (P = (k >>> 16) & 255),
            P & 16)
          ) {
            if (
              ((N = k & 65535),
              (P &= 15),
              _ < P &&
                ((x += I[o++] << _),
                (_ += 8),
                _ < P && ((x += I[o++] << _), (_ += 8))),
              (N += x & ((1 << P) - 1)),
              N > p)
            ) {
              (n.msg = "invalid distance too far back"), (V.mode = xu);
              break e;
            }
            if (((x >>>= P), (_ -= P), (P = s - c), N > P)) {
              if (((P = N - P), P > m && V.sane)) {
                (n.msg = "invalid distance too far back"), (V.mode = xu);
                break e;
              }
              if (((R = 0), (M = g), S === 0)) {
                if (((R += h - P), P < T)) {
                  T -= P;
                  do L[s++] = g[R++];
                  while (--P);
                  (R = s - N), (M = L);
                }
              } else if (S < P) {
                if (((R += h + S - P), (P -= S), P < T)) {
                  T -= P;
                  do L[s++] = g[R++];
                  while (--P);
                  if (((R = 0), S < T)) {
                    (P = S), (T -= P);
                    do L[s++] = g[R++];
                    while (--P);
                    (R = s - N), (M = L);
                  }
                }
              } else if (((R += S - P), P < T)) {
                T -= P;
                do L[s++] = g[R++];
                while (--P);
                (R = s - N), (M = L);
              }
              for (; T > 2; )
                (L[s++] = M[R++]),
                  (L[s++] = M[R++]),
                  (L[s++] = M[R++]),
                  (T -= 3);
              T && ((L[s++] = M[R++]), T > 1 && (L[s++] = M[R++]));
            } else {
              R = s - N;
              do
                (L[s++] = L[R++]),
                  (L[s++] = L[R++]),
                  (L[s++] = L[R++]),
                  (T -= 3);
              while (T > 2);
              T && ((L[s++] = L[R++]), T > 1 && (L[s++] = L[R++]));
            }
          } else if ((P & 64) === 0) {
            k = y[(k & 65535) + (x & ((1 << P) - 1))];
            continue n;
          } else {
            (n.msg = "invalid distance code"), (V.mode = xu);
            break e;
          }
          break;
        }
      } else if ((P & 64) === 0) {
        k = C[(k & 65535) + (x & ((1 << P) - 1))];
        continue t;
      } else if (P & 32) {
        V.mode = gF;
        break e;
      } else {
        (n.msg = "invalid literal/length code"), (V.mode = xu);
        break e;
      }
      break;
    }
  } while (o < a && s < f);
  (T = _ >> 3),
    (o -= T),
    (_ -= T << 3),
    (x &= (1 << _) - 1),
    (n.next_in = o),
    (n.next_out = s),
    (n.avail_in = o < a ? 5 + (a - o) : 5 - (o - a)),
    (n.avail_out = s < f ? 257 + (f - s) : 257 - (s - f)),
    (V.hold = x),
    (V.bits = _);
};
const jo = 15,
  Dy = 852,
  Hy = 592,
  By = 0,
  th = 1,
  Vy = 2,
  SF = new Uint16Array([
    3, 4, 5, 6, 7, 8, 9, 10, 11, 13, 15, 17, 19, 23, 27, 31, 35, 43, 51, 59, 67,
    83, 99, 115, 131, 163, 195, 227, 258, 0, 0,
  ]),
  wF = new Uint8Array([
    16, 16, 16, 16, 16, 16, 16, 16, 17, 17, 17, 17, 18, 18, 18, 18, 19, 19, 19,
    19, 20, 20, 20, 20, 21, 21, 21, 21, 16, 72, 78,
  ]),
  bF = new Uint16Array([
    1, 2, 3, 4, 5, 7, 9, 13, 17, 25, 33, 49, 65, 97, 129, 193, 257, 385, 513,
    769, 1025, 1537, 2049, 3073, 4097, 6145, 8193, 12289, 16385, 24577, 0, 0,
  ]),
  CF = new Uint8Array([
    16, 16, 16, 16, 17, 17, 18, 18, 19, 19, 20, 20, 21, 21, 22, 22, 23, 23, 24,
    24, 25, 25, 26, 26, 27, 27, 28, 28, 29, 29, 64, 64,
  ]),
  _F = (e, n, t, o, a, s, c, f) => {
    const p = f.bits;
    let h = 0,
      m = 0,
      S = 0,
      g = 0,
      x = 0,
      _ = 0,
      C = 0,
      y = 0,
      O = 0,
      E = 0,
      k,
      P,
      T,
      N,
      R,
      M = null,
      I;
    const L = new Uint16Array(jo + 1),
      V = new Uint16Array(jo + 1);
    let ee = null,
      Y,
      J,
      le;
    for (h = 0; h <= jo; h++) L[h] = 0;
    for (m = 0; m < o; m++) L[n[t + m]]++;
    for (x = p, g = jo; g >= 1 && L[g] === 0; g--);
    if ((x > g && (x = g), g === 0))
      return (
        (a[s++] = (1 << 24) | (64 << 16) | 0),
        (a[s++] = (1 << 24) | (64 << 16) | 0),
        (f.bits = 1),
        0
      );
    for (S = 1; S < g && L[S] === 0; S++);
    for (x < S && (x = S), y = 1, h = 1; h <= jo; h++)
      if (((y <<= 1), (y -= L[h]), y < 0)) return -1;
    if (y > 0 && (e === By || g !== 1)) return -1;
    for (V[1] = 0, h = 1; h < jo; h++) V[h + 1] = V[h] + L[h];
    for (m = 0; m < o; m++) n[t + m] !== 0 && (c[V[n[t + m]]++] = m);
    if (
      (e === By
        ? ((M = ee = c), (I = 20))
        : e === th
        ? ((M = SF), (ee = wF), (I = 257))
        : ((M = bF), (ee = CF), (I = 0)),
      (E = 0),
      (m = 0),
      (h = S),
      (R = s),
      (_ = x),
      (C = 0),
      (T = -1),
      (O = 1 << x),
      (N = O - 1),
      (e === th && O > Dy) || (e === Vy && O > Hy))
    )
      return 1;
    for (;;) {
      (Y = h - C),
        c[m] + 1 < I
          ? ((J = 0), (le = c[m]))
          : c[m] >= I
          ? ((J = ee[c[m] - I]), (le = M[c[m] - I]))
          : ((J = 96), (le = 0)),
        (k = 1 << (h - C)),
        (P = 1 << _),
        (S = P);
      do (P -= k), (a[R + (E >> C) + P] = (Y << 24) | (J << 16) | le | 0);
      while (P !== 0);
      for (k = 1 << (h - 1); E & k; ) k >>= 1;
      if ((k !== 0 ? ((E &= k - 1), (E += k)) : (E = 0), m++, --L[h] === 0)) {
        if (h === g) break;
        h = n[t + c[m]];
      }
      if (h > x && (E & N) !== T) {
        for (
          C === 0 && (C = x), R += S, _ = h - C, y = 1 << _;
          _ + C < g && ((y -= L[_ + C]), !(y <= 0));

        )
          _++, (y <<= 1);
        if (((O += 1 << _), (e === th && O > Dy) || (e === Vy && O > Hy)))
          return 1;
        (T = E & N), (a[T] = (x << 24) | (_ << 16) | (R - s) | 0);
      }
    }
    return (
      E !== 0 && (a[R + E] = ((h - C) << 24) | (64 << 16) | 0), (f.bits = x), 0
    );
  };
var bl = _F;
const xF = 0,
  kb = 1,
  $b = 2,
  {
    Z_FINISH: Uy,
    Z_BLOCK: EF,
    Z_TREES: Eu,
    Z_OK: Ji,
    Z_STREAM_END: OF,
    Z_NEED_DICT: PF,
    Z_STREAM_ERROR: Tn,
    Z_DATA_ERROR: Tb,
    Z_MEM_ERROR: Rb,
    Z_BUF_ERROR: kF,
    Z_DEFLATED: Wy,
  } = Jl,
  Oc = 16180,
  qy = 16181,
  Gy = 16182,
  Ky = 16183,
  Qy = 16184,
  Zy = 16185,
  Xy = 16186,
  Yy = 16187,
  Jy = 16188,
  e1 = 16189,
  Ju = 16190,
  Or = 16191,
  nh = 16192,
  t1 = 16193,
  rh = 16194,
  n1 = 16195,
  r1 = 16196,
  i1 = 16197,
  o1 = 16198,
  Ou = 16199,
  Pu = 16200,
  a1 = 16201,
  l1 = 16202,
  s1 = 16203,
  u1 = 16204,
  c1 = 16205,
  ih = 16206,
  f1 = 16207,
  d1 = 16208,
  Je = 16209,
  Fb = 16210,
  Ib = 16211,
  $F = 852,
  TF = 592,
  RF = 15,
  FF = RF,
  h1 = (e) =>
    ((e >>> 24) & 255) +
    ((e >>> 8) & 65280) +
    ((e & 65280) << 8) +
    ((e & 255) << 24);
function IF() {
  (this.strm = null),
    (this.mode = 0),
    (this.last = !1),
    (this.wrap = 0),
    (this.havedict = !1),
    (this.flags = 0),
    (this.dmax = 0),
    (this.check = 0),
    (this.total = 0),
    (this.head = null),
    (this.wbits = 0),
    (this.wsize = 0),
    (this.whave = 0),
    (this.wnext = 0),
    (this.window = null),
    (this.hold = 0),
    (this.bits = 0),
    (this.length = 0),
    (this.offset = 0),
    (this.extra = 0),
    (this.lencode = null),
    (this.distcode = null),
    (this.lenbits = 0),
    (this.distbits = 0),
    (this.ncode = 0),
    (this.nlen = 0),
    (this.ndist = 0),
    (this.have = 0),
    (this.next = null),
    (this.lens = new Uint16Array(320)),
    (this.work = new Uint16Array(288)),
    (this.lendyn = null),
    (this.distdyn = null),
    (this.sane = 0),
    (this.back = 0),
    (this.was = 0);
}
const ro = (e) => {
    if (!e) return 1;
    const n = e.state;
    return !n || n.strm !== e || n.mode < Oc || n.mode > Ib ? 1 : 0;
  },
  Nb = (e) => {
    if (ro(e)) return Tn;
    const n = e.state;
    return (
      (e.total_in = e.total_out = n.total = 0),
      (e.msg = ""),
      n.wrap && (e.adler = n.wrap & 1),
      (n.mode = Oc),
      (n.last = 0),
      (n.havedict = 0),
      (n.flags = -1),
      (n.dmax = 32768),
      (n.head = null),
      (n.hold = 0),
      (n.bits = 0),
      (n.lencode = n.lendyn = new Int32Array($F)),
      (n.distcode = n.distdyn = new Int32Array(TF)),
      (n.sane = 1),
      (n.back = -1),
      Ji
    );
  },
  Mb = (e) => {
    if (ro(e)) return Tn;
    const n = e.state;
    return (n.wsize = 0), (n.whave = 0), (n.wnext = 0), Nb(e);
  },
  Ab = (e, n) => {
    let t;
    if (ro(e)) return Tn;
    const o = e.state;
    return (
      n < 0 ? ((t = 0), (n = -n)) : ((t = (n >> 4) + 5), n < 48 && (n &= 15)),
      n && (n < 8 || n > 15)
        ? Tn
        : (o.window !== null && o.wbits !== n && (o.window = null),
          (o.wrap = t),
          (o.wbits = n),
          Mb(e))
    );
  },
  jb = (e, n) => {
    if (!e) return Tn;
    const t = new IF();
    (e.state = t), (t.strm = e), (t.window = null), (t.mode = Oc);
    const o = Ab(e, n);
    return o !== Ji && (e.state = null), o;
  },
  NF = (e) => jb(e, FF);
let p1 = !0,
  oh,
  ah;
const MF = (e) => {
    if (p1) {
      (oh = new Int32Array(512)), (ah = new Int32Array(32));
      let n = 0;
      for (; n < 144; ) e.lens[n++] = 8;
      for (; n < 256; ) e.lens[n++] = 9;
      for (; n < 280; ) e.lens[n++] = 7;
      for (; n < 288; ) e.lens[n++] = 8;
      for (bl(kb, e.lens, 0, 288, oh, 0, e.work, { bits: 9 }), n = 0; n < 32; )
        e.lens[n++] = 5;
      bl($b, e.lens, 0, 32, ah, 0, e.work, { bits: 5 }), (p1 = !1);
    }
    (e.lencode = oh), (e.lenbits = 9), (e.distcode = ah), (e.distbits = 5);
  },
  Lb = (e, n, t, o) => {
    let a;
    const s = e.state;
    return (
      s.window === null &&
        ((s.wsize = 1 << s.wbits),
        (s.wnext = 0),
        (s.whave = 0),
        (s.window = new Uint8Array(s.wsize))),
      o >= s.wsize
        ? (s.window.set(n.subarray(t - s.wsize, t), 0),
          (s.wnext = 0),
          (s.whave = s.wsize))
        : ((a = s.wsize - s.wnext),
          a > o && (a = o),
          s.window.set(n.subarray(t - o, t - o + a), s.wnext),
          (o -= a),
          o
            ? (s.window.set(n.subarray(t - o, t), 0),
              (s.wnext = o),
              (s.whave = s.wsize))
            : ((s.wnext += a),
              s.wnext === s.wsize && (s.wnext = 0),
              s.whave < s.wsize && (s.whave += a))),
      0
    );
  },
  AF = (e, n) => {
    let t,
      o,
      a,
      s,
      c,
      f,
      p,
      h,
      m,
      S,
      g,
      x,
      _,
      C,
      y = 0,
      O,
      E,
      k,
      P,
      T,
      N,
      R,
      M;
    const I = new Uint8Array(4);
    let L, V;
    const ee = new Uint8Array([
      16, 17, 18, 0, 8, 7, 9, 6, 10, 5, 11, 4, 12, 3, 13, 2, 14, 1, 15,
    ]);
    if (ro(e) || !e.output || (!e.input && e.avail_in !== 0)) return Tn;
    (t = e.state),
      t.mode === Or && (t.mode = nh),
      (c = e.next_out),
      (a = e.output),
      (p = e.avail_out),
      (s = e.next_in),
      (o = e.input),
      (f = e.avail_in),
      (h = t.hold),
      (m = t.bits),
      (S = f),
      (g = p),
      (M = Ji);
    e: for (;;)
      switch (t.mode) {
        case Oc:
          if (t.wrap === 0) {
            t.mode = nh;
            break;
          }
          for (; m < 16; ) {
            if (f === 0) break e;
            f--, (h += o[s++] << m), (m += 8);
          }
          if (t.wrap & 2 && h === 35615) {
            t.wbits === 0 && (t.wbits = 15),
              (t.check = 0),
              (I[0] = h & 255),
              (I[1] = (h >>> 8) & 255),
              (t.check = Ot(t.check, I, 2, 0)),
              (h = 0),
              (m = 0),
              (t.mode = qy);
            break;
          }
          if (
            (t.head && (t.head.done = !1),
            !(t.wrap & 1) || (((h & 255) << 8) + (h >> 8)) % 31)
          ) {
            (e.msg = "incorrect header check"), (t.mode = Je);
            break;
          }
          if ((h & 15) !== Wy) {
            (e.msg = "unknown compression method"), (t.mode = Je);
            break;
          }
          if (
            ((h >>>= 4),
            (m -= 4),
            (R = (h & 15) + 8),
            t.wbits === 0 && (t.wbits = R),
            R > 15 || R > t.wbits)
          ) {
            (e.msg = "invalid window size"), (t.mode = Je);
            break;
          }
          (t.dmax = 1 << t.wbits),
            (t.flags = 0),
            (e.adler = t.check = 1),
            (t.mode = h & 512 ? e1 : Or),
            (h = 0),
            (m = 0);
          break;
        case qy:
          for (; m < 16; ) {
            if (f === 0) break e;
            f--, (h += o[s++] << m), (m += 8);
          }
          if (((t.flags = h), (t.flags & 255) !== Wy)) {
            (e.msg = "unknown compression method"), (t.mode = Je);
            break;
          }
          if (t.flags & 57344) {
            (e.msg = "unknown header flags set"), (t.mode = Je);
            break;
          }
          t.head && (t.head.text = (h >> 8) & 1),
            t.flags & 512 &&
              t.wrap & 4 &&
              ((I[0] = h & 255),
              (I[1] = (h >>> 8) & 255),
              (t.check = Ot(t.check, I, 2, 0))),
            (h = 0),
            (m = 0),
            (t.mode = Gy);
        case Gy:
          for (; m < 32; ) {
            if (f === 0) break e;
            f--, (h += o[s++] << m), (m += 8);
          }
          t.head && (t.head.time = h),
            t.flags & 512 &&
              t.wrap & 4 &&
              ((I[0] = h & 255),
              (I[1] = (h >>> 8) & 255),
              (I[2] = (h >>> 16) & 255),
              (I[3] = (h >>> 24) & 255),
              (t.check = Ot(t.check, I, 4, 0))),
            (h = 0),
            (m = 0),
            (t.mode = Ky);
        case Ky:
          for (; m < 16; ) {
            if (f === 0) break e;
            f--, (h += o[s++] << m), (m += 8);
          }
          t.head && ((t.head.xflags = h & 255), (t.head.os = h >> 8)),
            t.flags & 512 &&
              t.wrap & 4 &&
              ((I[0] = h & 255),
              (I[1] = (h >>> 8) & 255),
              (t.check = Ot(t.check, I, 2, 0))),
            (h = 0),
            (m = 0),
            (t.mode = Qy);
        case Qy:
          if (t.flags & 1024) {
            for (; m < 16; ) {
              if (f === 0) break e;
              f--, (h += o[s++] << m), (m += 8);
            }
            (t.length = h),
              t.head && (t.head.extra_len = h),
              t.flags & 512 &&
                t.wrap & 4 &&
                ((I[0] = h & 255),
                (I[1] = (h >>> 8) & 255),
                (t.check = Ot(t.check, I, 2, 0))),
              (h = 0),
              (m = 0);
          } else t.head && (t.head.extra = null);
          t.mode = Zy;
        case Zy:
          if (
            t.flags & 1024 &&
            ((x = t.length),
            x > f && (x = f),
            x &&
              (t.head &&
                ((R = t.head.extra_len - t.length),
                t.head.extra ||
                  (t.head.extra = new Uint8Array(t.head.extra_len)),
                t.head.extra.set(o.subarray(s, s + x), R)),
              t.flags & 512 && t.wrap & 4 && (t.check = Ot(t.check, o, x, s)),
              (f -= x),
              (s += x),
              (t.length -= x)),
            t.length)
          )
            break e;
          (t.length = 0), (t.mode = Xy);
        case Xy:
          if (t.flags & 2048) {
            if (f === 0) break e;
            x = 0;
            do
              (R = o[s + x++]),
                t.head &&
                  R &&
                  t.length < 65536 &&
                  (t.head.name += String.fromCharCode(R));
            while (R && x < f);
            if (
              (t.flags & 512 && t.wrap & 4 && (t.check = Ot(t.check, o, x, s)),
              (f -= x),
              (s += x),
              R)
            )
              break e;
          } else t.head && (t.head.name = null);
          (t.length = 0), (t.mode = Yy);
        case Yy:
          if (t.flags & 4096) {
            if (f === 0) break e;
            x = 0;
            do
              (R = o[s + x++]),
                t.head &&
                  R &&
                  t.length < 65536 &&
                  (t.head.comment += String.fromCharCode(R));
            while (R && x < f);
            if (
              (t.flags & 512 && t.wrap & 4 && (t.check = Ot(t.check, o, x, s)),
              (f -= x),
              (s += x),
              R)
            )
              break e;
          } else t.head && (t.head.comment = null);
          t.mode = Jy;
        case Jy:
          if (t.flags & 512) {
            for (; m < 16; ) {
              if (f === 0) break e;
              f--, (h += o[s++] << m), (m += 8);
            }
            if (t.wrap & 4 && h !== (t.check & 65535)) {
              (e.msg = "header crc mismatch"), (t.mode = Je);
              break;
            }
            (h = 0), (m = 0);
          }
          t.head && ((t.head.hcrc = (t.flags >> 9) & 1), (t.head.done = !0)),
            (e.adler = t.check = 0),
            (t.mode = Or);
          break;
        case e1:
          for (; m < 32; ) {
            if (f === 0) break e;
            f--, (h += o[s++] << m), (m += 8);
          }
          (e.adler = t.check = h1(h)), (h = 0), (m = 0), (t.mode = Ju);
        case Ju:
          if (t.havedict === 0)
            return (
              (e.next_out = c),
              (e.avail_out = p),
              (e.next_in = s),
              (e.avail_in = f),
              (t.hold = h),
              (t.bits = m),
              PF
            );
          (e.adler = t.check = 1), (t.mode = Or);
        case Or:
          if (n === EF || n === Eu) break e;
        case nh:
          if (t.last) {
            (h >>>= m & 7), (m -= m & 7), (t.mode = ih);
            break;
          }
          for (; m < 3; ) {
            if (f === 0) break e;
            f--, (h += o[s++] << m), (m += 8);
          }
          switch (((t.last = h & 1), (h >>>= 1), (m -= 1), h & 3)) {
            case 0:
              t.mode = t1;
              break;
            case 1:
              if ((MF(t), (t.mode = Ou), n === Eu)) {
                (h >>>= 2), (m -= 2);
                break e;
              }
              break;
            case 2:
              t.mode = r1;
              break;
            case 3:
              (e.msg = "invalid block type"), (t.mode = Je);
          }
          (h >>>= 2), (m -= 2);
          break;
        case t1:
          for (h >>>= m & 7, m -= m & 7; m < 32; ) {
            if (f === 0) break e;
            f--, (h += o[s++] << m), (m += 8);
          }
          if ((h & 65535) !== ((h >>> 16) ^ 65535)) {
            (e.msg = "invalid stored block lengths"), (t.mode = Je);
            break;
          }
          if (
            ((t.length = h & 65535), (h = 0), (m = 0), (t.mode = rh), n === Eu)
          )
            break e;
        case rh:
          t.mode = n1;
        case n1:
          if (((x = t.length), x)) {
            if ((x > f && (x = f), x > p && (x = p), x === 0)) break e;
            a.set(o.subarray(s, s + x), c),
              (f -= x),
              (s += x),
              (p -= x),
              (c += x),
              (t.length -= x);
            break;
          }
          t.mode = Or;
          break;
        case r1:
          for (; m < 14; ) {
            if (f === 0) break e;
            f--, (h += o[s++] << m), (m += 8);
          }
          if (
            ((t.nlen = (h & 31) + 257),
            (h >>>= 5),
            (m -= 5),
            (t.ndist = (h & 31) + 1),
            (h >>>= 5),
            (m -= 5),
            (t.ncode = (h & 15) + 4),
            (h >>>= 4),
            (m -= 4),
            t.nlen > 286 || t.ndist > 30)
          ) {
            (e.msg = "too many length or distance symbols"), (t.mode = Je);
            break;
          }
          (t.have = 0), (t.mode = i1);
        case i1:
          for (; t.have < t.ncode; ) {
            for (; m < 3; ) {
              if (f === 0) break e;
              f--, (h += o[s++] << m), (m += 8);
            }
            (t.lens[ee[t.have++]] = h & 7), (h >>>= 3), (m -= 3);
          }
          for (; t.have < 19; ) t.lens[ee[t.have++]] = 0;
          if (
            ((t.lencode = t.lendyn),
            (t.lenbits = 7),
            (L = { bits: t.lenbits }),
            (M = bl(xF, t.lens, 0, 19, t.lencode, 0, t.work, L)),
            (t.lenbits = L.bits),
            M)
          ) {
            (e.msg = "invalid code lengths set"), (t.mode = Je);
            break;
          }
          (t.have = 0), (t.mode = o1);
        case o1:
          for (; t.have < t.nlen + t.ndist; ) {
            for (
              ;
              (y = t.lencode[h & ((1 << t.lenbits) - 1)]),
                (O = y >>> 24),
                (E = (y >>> 16) & 255),
                (k = y & 65535),
                !(O <= m);

            ) {
              if (f === 0) break e;
              f--, (h += o[s++] << m), (m += 8);
            }
            if (k < 16) (h >>>= O), (m -= O), (t.lens[t.have++] = k);
            else {
              if (k === 16) {
                for (V = O + 2; m < V; ) {
                  if (f === 0) break e;
                  f--, (h += o[s++] << m), (m += 8);
                }
                if (((h >>>= O), (m -= O), t.have === 0)) {
                  (e.msg = "invalid bit length repeat"), (t.mode = Je);
                  break;
                }
                (R = t.lens[t.have - 1]),
                  (x = 3 + (h & 3)),
                  (h >>>= 2),
                  (m -= 2);
              } else if (k === 17) {
                for (V = O + 3; m < V; ) {
                  if (f === 0) break e;
                  f--, (h += o[s++] << m), (m += 8);
                }
                (h >>>= O),
                  (m -= O),
                  (R = 0),
                  (x = 3 + (h & 7)),
                  (h >>>= 3),
                  (m -= 3);
              } else {
                for (V = O + 7; m < V; ) {
                  if (f === 0) break e;
                  f--, (h += o[s++] << m), (m += 8);
                }
                (h >>>= O),
                  (m -= O),
                  (R = 0),
                  (x = 11 + (h & 127)),
                  (h >>>= 7),
                  (m -= 7);
              }
              if (t.have + x > t.nlen + t.ndist) {
                (e.msg = "invalid bit length repeat"), (t.mode = Je);
                break;
              }
              for (; x--; ) t.lens[t.have++] = R;
            }
          }
          if (t.mode === Je) break;
          if (t.lens[256] === 0) {
            (e.msg = "invalid code -- missing end-of-block"), (t.mode = Je);
            break;
          }
          if (
            ((t.lenbits = 9),
            (L = { bits: t.lenbits }),
            (M = bl(kb, t.lens, 0, t.nlen, t.lencode, 0, t.work, L)),
            (t.lenbits = L.bits),
            M)
          ) {
            (e.msg = "invalid literal/lengths set"), (t.mode = Je);
            break;
          }
          if (
            ((t.distbits = 6),
            (t.distcode = t.distdyn),
            (L = { bits: t.distbits }),
            (M = bl($b, t.lens, t.nlen, t.ndist, t.distcode, 0, t.work, L)),
            (t.distbits = L.bits),
            M)
          ) {
            (e.msg = "invalid distances set"), (t.mode = Je);
            break;
          }
          if (((t.mode = Ou), n === Eu)) break e;
        case Ou:
          t.mode = Pu;
        case Pu:
          if (f >= 6 && p >= 258) {
            (e.next_out = c),
              (e.avail_out = p),
              (e.next_in = s),
              (e.avail_in = f),
              (t.hold = h),
              (t.bits = m),
              yF(e, g),
              (c = e.next_out),
              (a = e.output),
              (p = e.avail_out),
              (s = e.next_in),
              (o = e.input),
              (f = e.avail_in),
              (h = t.hold),
              (m = t.bits),
              t.mode === Or && (t.back = -1);
            break;
          }
          for (
            t.back = 0;
            (y = t.lencode[h & ((1 << t.lenbits) - 1)]),
              (O = y >>> 24),
              (E = (y >>> 16) & 255),
              (k = y & 65535),
              !(O <= m);

          ) {
            if (f === 0) break e;
            f--, (h += o[s++] << m), (m += 8);
          }
          if (E && (E & 240) === 0) {
            for (
              P = O, T = E, N = k;
              (y = t.lencode[N + ((h & ((1 << (P + T)) - 1)) >> P)]),
                (O = y >>> 24),
                (E = (y >>> 16) & 255),
                (k = y & 65535),
                !(P + O <= m);

            ) {
              if (f === 0) break e;
              f--, (h += o[s++] << m), (m += 8);
            }
            (h >>>= P), (m -= P), (t.back += P);
          }
          if (((h >>>= O), (m -= O), (t.back += O), (t.length = k), E === 0)) {
            t.mode = c1;
            break;
          }
          if (E & 32) {
            (t.back = -1), (t.mode = Or);
            break;
          }
          if (E & 64) {
            (e.msg = "invalid literal/length code"), (t.mode = Je);
            break;
          }
          (t.extra = E & 15), (t.mode = a1);
        case a1:
          if (t.extra) {
            for (V = t.extra; m < V; ) {
              if (f === 0) break e;
              f--, (h += o[s++] << m), (m += 8);
            }
            (t.length += h & ((1 << t.extra) - 1)),
              (h >>>= t.extra),
              (m -= t.extra),
              (t.back += t.extra);
          }
          (t.was = t.length), (t.mode = l1);
        case l1:
          for (
            ;
            (y = t.distcode[h & ((1 << t.distbits) - 1)]),
              (O = y >>> 24),
              (E = (y >>> 16) & 255),
              (k = y & 65535),
              !(O <= m);

          ) {
            if (f === 0) break e;
            f--, (h += o[s++] << m), (m += 8);
          }
          if ((E & 240) === 0) {
            for (
              P = O, T = E, N = k;
              (y = t.distcode[N + ((h & ((1 << (P + T)) - 1)) >> P)]),
                (O = y >>> 24),
                (E = (y >>> 16) & 255),
                (k = y & 65535),
                !(P + O <= m);

            ) {
              if (f === 0) break e;
              f--, (h += o[s++] << m), (m += 8);
            }
            (h >>>= P), (m -= P), (t.back += P);
          }
          if (((h >>>= O), (m -= O), (t.back += O), E & 64)) {
            (e.msg = "invalid distance code"), (t.mode = Je);
            break;
          }
          (t.offset = k), (t.extra = E & 15), (t.mode = s1);
        case s1:
          if (t.extra) {
            for (V = t.extra; m < V; ) {
              if (f === 0) break e;
              f--, (h += o[s++] << m), (m += 8);
            }
            (t.offset += h & ((1 << t.extra) - 1)),
              (h >>>= t.extra),
              (m -= t.extra),
              (t.back += t.extra);
          }
          if (t.offset > t.dmax) {
            (e.msg = "invalid distance too far back"), (t.mode = Je);
            break;
          }
          t.mode = u1;
        case u1:
          if (p === 0) break e;
          if (((x = g - p), t.offset > x)) {
            if (((x = t.offset - x), x > t.whave && t.sane)) {
              (e.msg = "invalid distance too far back"), (t.mode = Je);
              break;
            }
            x > t.wnext
              ? ((x -= t.wnext), (_ = t.wsize - x))
              : (_ = t.wnext - x),
              x > t.length && (x = t.length),
              (C = t.window);
          } else (C = a), (_ = c - t.offset), (x = t.length);
          x > p && (x = p), (p -= x), (t.length -= x);
          do a[c++] = C[_++];
          while (--x);
          t.length === 0 && (t.mode = Pu);
          break;
        case c1:
          if (p === 0) break e;
          (a[c++] = t.length), p--, (t.mode = Pu);
          break;
        case ih:
          if (t.wrap) {
            for (; m < 32; ) {
              if (f === 0) break e;
              f--, (h |= o[s++] << m), (m += 8);
            }
            if (
              ((g -= p),
              (e.total_out += g),
              (t.total += g),
              t.wrap & 4 &&
                g &&
                (e.adler = t.check =
                  t.flags
                    ? Ot(t.check, a, g, c - g)
                    : Ll(t.check, a, g, c - g)),
              (g = p),
              t.wrap & 4 && (t.flags ? h : h1(h)) !== t.check)
            ) {
              (e.msg = "incorrect data check"), (t.mode = Je);
              break;
            }
            (h = 0), (m = 0);
          }
          t.mode = f1;
        case f1:
          if (t.wrap && t.flags) {
            for (; m < 32; ) {
              if (f === 0) break e;
              f--, (h += o[s++] << m), (m += 8);
            }
            if (t.wrap & 4 && h !== (t.total & 4294967295)) {
              (e.msg = "incorrect length check"), (t.mode = Je);
              break;
            }
            (h = 0), (m = 0);
          }
          t.mode = d1;
        case d1:
          M = OF;
          break e;
        case Je:
          M = Tb;
          break e;
        case Fb:
          return Rb;
        case Ib:
        default:
          return Tn;
      }
    return (
      (e.next_out = c),
      (e.avail_out = p),
      (e.next_in = s),
      (e.avail_in = f),
      (t.hold = h),
      (t.bits = m),
      (t.wsize ||
        (g !== e.avail_out && t.mode < Je && (t.mode < ih || n !== Uy))) &&
        Lb(e, e.output, e.next_out, g - e.avail_out),
      (S -= e.avail_in),
      (g -= e.avail_out),
      (e.total_in += S),
      (e.total_out += g),
      (t.total += g),
      t.wrap & 4 &&
        g &&
        (e.adler = t.check =
          t.flags
            ? Ot(t.check, a, g, e.next_out - g)
            : Ll(t.check, a, g, e.next_out - g)),
      (e.data_type =
        t.bits +
        (t.last ? 64 : 0) +
        (t.mode === Or ? 128 : 0) +
        (t.mode === Ou || t.mode === rh ? 256 : 0)),
      ((S === 0 && g === 0) || n === Uy) && M === Ji && (M = kF),
      M
    );
  },
  jF = (e) => {
    if (ro(e)) return Tn;
    let n = e.state;
    return n.window && (n.window = null), (e.state = null), Ji;
  },
  LF = (e, n) => {
    if (ro(e)) return Tn;
    const t = e.state;
    return (t.wrap & 2) === 0 ? Tn : ((t.head = n), (n.done = !1), Ji);
  },
  zF = (e, n) => {
    const t = n.length;
    let o, a, s;
    return ro(e) || ((o = e.state), o.wrap !== 0 && o.mode !== Ju)
      ? Tn
      : o.mode === Ju && ((a = 1), (a = Ll(a, n, t, 0)), a !== o.check)
      ? Tb
      : ((s = Lb(e, n, t, t)),
        s ? ((o.mode = Fb), Rb) : ((o.havedict = 1), Ji));
  };
var DF = Mb,
  HF = Ab,
  BF = Nb,
  VF = NF,
  UF = jb,
  WF = AF,
  qF = jF,
  GF = LF,
  KF = zF,
  QF = "pako inflate (from Nodeca project)",
  $r = {
    inflateReset: DF,
    inflateReset2: HF,
    inflateResetKeep: BF,
    inflateInit: VF,
    inflateInit2: UF,
    inflate: WF,
    inflateEnd: qF,
    inflateGetHeader: GF,
    inflateSetDictionary: KF,
    inflateInfo: QF,
  };
function ZF() {
  (this.text = 0),
    (this.time = 0),
    (this.xflags = 0),
    (this.os = 0),
    (this.extra = null),
    (this.extra_len = 0),
    (this.name = ""),
    (this.comment = ""),
    (this.hcrc = 0),
    (this.done = !1);
}
var XF = ZF;
const zb = Object.prototype.toString,
  {
    Z_NO_FLUSH: YF,
    Z_FINISH: JF,
    Z_OK: Hl,
    Z_STREAM_END: lh,
    Z_NEED_DICT: sh,
    Z_STREAM_ERROR: eI,
    Z_DATA_ERROR: m1,
    Z_MEM_ERROR: tI,
  } = Jl;
function ns(e) {
  this.options = Ec.assign(
    { chunkSize: 1024 * 64, windowBits: 15, to: "" },
    e || {}
  );
  const n = this.options;
  n.raw &&
    n.windowBits >= 0 &&
    n.windowBits < 16 &&
    ((n.windowBits = -n.windowBits),
    n.windowBits === 0 && (n.windowBits = -15)),
    n.windowBits >= 0 &&
      n.windowBits < 16 &&
      !(e && e.windowBits) &&
      (n.windowBits += 32),
    n.windowBits > 15 &&
      n.windowBits < 48 &&
      (n.windowBits & 15) === 0 &&
      (n.windowBits |= 15),
    (this.err = 0),
    (this.msg = ""),
    (this.ended = !1),
    (this.chunks = []),
    (this.strm = new Ob()),
    (this.strm.avail_out = 0);
  let t = $r.inflateInit2(this.strm, n.windowBits);
  if (t !== Hl) throw new Error(Xi[t]);
  if (
    ((this.header = new XF()),
    $r.inflateGetHeader(this.strm, this.header),
    n.dictionary &&
      (typeof n.dictionary == "string"
        ? (n.dictionary = Dl.string2buf(n.dictionary))
        : zb.call(n.dictionary) === "[object ArrayBuffer]" &&
          (n.dictionary = new Uint8Array(n.dictionary)),
      n.raw &&
        ((t = $r.inflateSetDictionary(this.strm, n.dictionary)), t !== Hl)))
  )
    throw new Error(Xi[t]);
}
ns.prototype.push = function (e, n) {
  const t = this.strm,
    o = this.options.chunkSize,
    a = this.options.dictionary;
  let s, c, f;
  if (this.ended) return !1;
  for (
    n === ~~n ? (c = n) : (c = n === !0 ? JF : YF),
      zb.call(e) === "[object ArrayBuffer]"
        ? (t.input = new Uint8Array(e))
        : (t.input = e),
      t.next_in = 0,
      t.avail_in = t.input.length;
    ;

  ) {
    for (
      t.avail_out === 0 &&
        ((t.output = new Uint8Array(o)), (t.next_out = 0), (t.avail_out = o)),
        s = $r.inflate(t, c),
        s === sh &&
          a &&
          ((s = $r.inflateSetDictionary(t, a)),
          s === Hl ? (s = $r.inflate(t, c)) : s === m1 && (s = sh));
      t.avail_in > 0 && s === lh && t.state.wrap > 0 && e[t.next_in] !== 0;

    )
      $r.inflateReset(t), (s = $r.inflate(t, c));
    switch (s) {
      case eI:
      case m1:
      case sh:
      case tI:
        return this.onEnd(s), (this.ended = !0), !1;
    }
    if (((f = t.avail_out), t.next_out && (t.avail_out === 0 || s === lh)))
      if (this.options.to === "string") {
        let p = Dl.utf8border(t.output, t.next_out),
          h = t.next_out - p,
          m = Dl.buf2string(t.output, p);
        (t.next_out = h),
          (t.avail_out = o - h),
          h && t.output.set(t.output.subarray(p, p + h), 0),
          this.onData(m);
      } else
        this.onData(
          t.output.length === t.next_out
            ? t.output
            : t.output.subarray(0, t.next_out)
        );
    if (!(s === Hl && f === 0)) {
      if (s === lh)
        return (
          (s = $r.inflateEnd(this.strm)), this.onEnd(s), (this.ended = !0), !0
        );
      if (t.avail_in === 0) break;
    }
  }
  return !0;
};
ns.prototype.onData = function (e) {
  this.chunks.push(e);
};
ns.prototype.onEnd = function (e) {
  e === Hl &&
    (this.options.to === "string"
      ? (this.result = this.chunks.join(""))
      : (this.result = Ec.flattenChunks(this.chunks))),
    (this.chunks = []),
    (this.err = e),
    (this.msg = this.strm.msg);
};
function Zp(e, n) {
  const t = new ns(n);
  if ((t.push(e), t.err)) throw t.msg || Xi[t.err];
  return t.result;
}
function nI(e, n) {
  return (n = n || {}), (n.raw = !0), Zp(e, n);
}
var rI = ns,
  iI = Zp,
  oI = nI,
  aI = Zp,
  lI = { Inflate: rI, inflate: iI, inflateRaw: oI, ungzip: aI };
const { Deflate: sI, deflate: uI, deflateRaw: cI, gzip: fI } = vF,
  { Inflate: dI, inflate: hI, inflateRaw: pI, ungzip: mI } = lI;
var vI = sI,
  gI = uI,
  yI = cI,
  SI = fI,
  wI = dI,
  bI = hI,
  CI = pI,
  _I = mI,
  xI = Jl,
  Db = {
    Deflate: vI,
    deflate: gI,
    deflateRaw: yI,
    gzip: SI,
    Inflate: wI,
    inflate: bI,
    inflateRaw: CI,
    ungzip: _I,
    constants: xI,
  };
const Lo = (e) => {
    const n = atob(e),
      t = new Uint8Array(n.length);
    for (let c = 0; c < n.length; c++) t[c] = n.charCodeAt(c);
    const o = Db.inflate(t, { to: "string" }),
      s = decodeURIComponent(encodeURI(o)).replace(/'/g, '"');
    return JSON.parse(s);
  },
  EI = (e) => {
    const n = atob(e),
      t = new Uint8Array(n.length);
    for (let c = 0; c < n.length; c++) t[c] = n.charCodeAt(c);
    const o = Db.inflate(t, { to: "string" });
    return decodeURIComponent(encodeURI(o)).replace(/'/g, '"');
  },
  OI = ({ renuevo: e }) => {
    const n = Lo(e),
      t = Lo(n.session),
      o = Lo(n.modules),
      a = Lo(n.options),
      s = JSON.parse(Lo(n.webconf)),
      c = EI(n.proxyct),
      f = Lo(n.assetsr);
    return {
      session: t,
      modules: o,
      options: a,
      webconf: s,
      proxyct: c,
      assetsr: f,
    };
  };
var uh = { exports: {} },
  ch,
  v1;
function PI() {
  if (v1) return ch;
  v1 = 1;
  var e = "SECRET_DO_NOT_PASS_THIS_OR_YOU_WILL_BE_FIRED";
  return (ch = e), ch;
}
var fh, g1;
function kI() {
  if (g1) return fh;
  g1 = 1;
  var e = PI();
  function n() {}
  function t() {}
  return (
    (t.resetWarningCache = n),
    (fh = function () {
      function o(c, f, p, h, m, S) {
        if (S !== e) {
          var g = new Error(
            "Calling PropTypes validators directly is not supported by the `prop-types` package. Use PropTypes.checkPropTypes() to call them. Read more at http://fb.me/use-check-prop-types"
          );
          throw ((g.name = "Invariant Violation"), g);
        }
      }
      o.isRequired = o;
      function a() {
        return o;
      }
      var s = {
        array: o,
        bigint: o,
        bool: o,
        func: o,
        number: o,
        object: o,
        string: o,
        symbol: o,
        any: o,
        arrayOf: a,
        element: o,
        elementType: o,
        instanceOf: a,
        node: o,
        objectOf: a,
        oneOf: a,
        oneOfType: a,
        shape: a,
        exact: a,
        checkPropTypes: t,
        resetWarningCache: n,
      };
      return (s.PropTypes = s), s;
    }),
    fh
  );
}
var y1;
function $I() {
  return y1 || ((y1 = 1), (uh.exports = kI()())), uh.exports;
}
var dh, S1;
function TI() {
  return (
    S1 ||
      ((S1 = 1),
      (dh = (function (e) {
        var n = {};
        function t(o) {
          if (n[o]) return n[o].exports;
          var a = (n[o] = { i: o, l: !1, exports: {} });
          return e[o].call(a.exports, a, a.exports, t), (a.l = !0), a.exports;
        }
        return (
          (t.m = e),
          (t.c = n),
          (t.d = function (o, a, s) {
            t.o(o, a) ||
              Object.defineProperty(o, a, { enumerable: !0, get: s });
          }),
          (t.r = function (o) {
            typeof Symbol < "u" &&
              Symbol.toStringTag &&
              Object.defineProperty(o, Symbol.toStringTag, { value: "Module" }),
              Object.defineProperty(o, "__esModule", { value: !0 });
          }),
          (t.t = function (o, a) {
            if (
              (1 & a && (o = t(o)),
              8 & a || (4 & a && typeof o == "object" && o && o.__esModule))
            )
              return o;
            var s = Object.create(null);
            if (
              (t.r(s),
              Object.defineProperty(s, "default", { enumerable: !0, value: o }),
              2 & a && typeof o != "string")
            )
              for (var c in o)
                t.d(
                  s,
                  c,
                  function (f) {
                    return o[f];
                  }.bind(null, c)
                );
            return s;
          }),
          (t.n = function (o) {
            var a =
              o && o.__esModule
                ? function () {
                    return o.default;
                  }
                : function () {
                    return o;
                  };
            return t.d(a, "a", a), a;
          }),
          (t.o = function (o, a) {
            return Object.prototype.hasOwnProperty.call(o, a);
          }),
          (t.p = ""),
          t((t.s = 2))
        );
      })([
        function (e, n) {
          e.exports = $I();
        },
        function (e, n) {
          e.exports = tc();
        },
        function (e, n, t) {
          t.r(n);
          var o = t(1),
            a = t(0),
            s = function () {
              return (s =
                Object.assign ||
                function (_) {
                  for (var C, y = 1, O = arguments.length; y < O; y++)
                    for (var E in (C = arguments[y]))
                      Object.prototype.hasOwnProperty.call(C, E) &&
                        (_[E] = C[E]);
                  return _;
                }).apply(this, arguments);
            },
            c = function (_, C) {
              var y = {};
              for (var O in _)
                Object.prototype.hasOwnProperty.call(_, O) &&
                  C.indexOf(O) < 0 &&
                  (y[O] = _[O]);
              if (
                _ != null &&
                typeof Object.getOwnPropertySymbols == "function"
              ) {
                var E = 0;
                for (O = Object.getOwnPropertySymbols(_); E < O.length; E++)
                  C.indexOf(O[E]) < 0 &&
                    Object.prototype.propertyIsEnumerable.call(_, O[E]) &&
                    (y[O[E]] = _[O[E]]);
              }
              return y;
            },
            f = 0,
            p = o.forwardRef(function (_, C) {
              var y = _.title,
                O = y === void 0 ? null : y,
                E = _.description,
                k = E === void 0 ? null : E,
                P = _.size,
                T = P === void 0 ? null : P,
                N = _.color,
                R = N === void 0 ? "currentColor" : N,
                M = _.horizontal,
                I = M === void 0 ? null : M,
                L = _.vertical,
                V = L === void 0 ? null : L,
                ee = _.rotate,
                Y = ee === void 0 ? null : ee,
                J = _.spin,
                le = J === void 0 ? null : J,
                B = _.style,
                D = B === void 0 ? {} : B,
                j = _.children,
                Q = c(_, [
                  "title",
                  "description",
                  "size",
                  "color",
                  "horizontal",
                  "vertical",
                  "rotate",
                  "spin",
                  "style",
                  "children",
                ]);
              f++;
              var G,
                $ = le !== null && le,
                H = o.Children.map(j, function (fe) {
                  var ce = fe;
                  $ !== !0 && ($ = (le === null ? ce.props.spin : le) === !0);
                  var Se = ce.props.size;
                  typeof T == "number" &&
                    typeof ce.props.size == "number" &&
                    (Se = ce.props.size / T);
                  var we = {
                    size: Se,
                    color: R === null ? ce.props.color : R,
                    horizontal: I === null ? ce.props.horizontal : I,
                    vertical: V === null ? ce.props.vertical : V,
                    rotate: Y === null ? ce.props.rotate : Y,
                    spin: le === null ? ce.props.spin : le,
                    inStack: !0,
                  };
                  return o.cloneElement(ce, we);
                });
              T !== null &&
                (D.width = typeof T == "string" ? T : 1.5 * T + "rem");
              var se,
                X = "stack_labelledby_" + f,
                ie = "stack_describedby_" + f;
              if (O) G = k ? X + " " + ie : X;
              else if (((se = "presentation"), k))
                throw new Error(
                  "title attribute required when description is set"
                );
              return o.createElement(
                "svg",
                s(
                  {
                    ref: C,
                    viewBox: "0 0 24 24",
                    style: D,
                    role: se,
                    "aria-labelledby": G,
                  },
                  Q
                ),
                O && o.createElement("title", { id: X }, O),
                k && o.createElement("desc", { id: ie }, k),
                $ &&
                  o.createElement(
                    "style",
                    null,
                    "@keyframes spin { from { transform: rotate(0deg) } to { transform: rotate(360deg) } }",
                    "@keyframes spin-inverse { from { transform: rotate(0deg) } to { transform: rotate(-360deg) } }"
                  ),
                H
              );
            });
          (p.displayName = "Stack"),
            (p.propTypes = {
              size: a.oneOfType([a.number, a.string]),
              color: a.string,
              horizontal: a.bool,
              vertical: a.bool,
              rotate: a.number,
              spin: a.oneOfType([a.bool, a.number]),
              children: a.oneOfType([a.arrayOf(a.node), a.node]).isRequired,
              className: a.string,
              style: a.object,
            }),
            (p.defaultProps = {
              size: null,
              color: null,
              horizontal: null,
              vertical: null,
              rotate: null,
              spin: null,
            });
          var h = p;
          t.d(n, "Icon", function () {
            return x;
          }),
            t.d(n, "Stack", function () {
              return h;
            });
          var m = function () {
              return (m =
                Object.assign ||
                function (_) {
                  for (var C, y = 1, O = arguments.length; y < O; y++)
                    for (var E in (C = arguments[y]))
                      Object.prototype.hasOwnProperty.call(C, E) &&
                        (_[E] = C[E]);
                  return _;
                }).apply(this, arguments);
            },
            S = function (_, C) {
              var y = {};
              for (var O in _)
                Object.prototype.hasOwnProperty.call(_, O) &&
                  C.indexOf(O) < 0 &&
                  (y[O] = _[O]);
              if (
                _ != null &&
                typeof Object.getOwnPropertySymbols == "function"
              ) {
                var E = 0;
                for (O = Object.getOwnPropertySymbols(_); E < O.length; E++)
                  C.indexOf(O[E]) < 0 &&
                    Object.prototype.propertyIsEnumerable.call(_, O[E]) &&
                    (y[O[E]] = _[O[E]]);
              }
              return y;
            },
            g = 0,
            x = o.forwardRef(function (_, C) {
              var y = _.path,
                O = _.id,
                E = O === void 0 ? ++g : O,
                k = _.title,
                P = k === void 0 ? null : k,
                T = _.description,
                N = T === void 0 ? null : T,
                R = _.size,
                M = R === void 0 ? null : R,
                I = _.color,
                L = I === void 0 ? "currentColor" : I,
                V = _.horizontal,
                ee = V !== void 0 && V,
                Y = _.vertical,
                J = Y !== void 0 && Y,
                le = _.rotate,
                B = le === void 0 ? 0 : le,
                D = _.spin,
                j = D !== void 0 && D,
                Q = _.style,
                G = Q === void 0 ? {} : Q,
                $ = _.inStack,
                H = $ !== void 0 && $,
                se = S(_, [
                  "path",
                  "id",
                  "title",
                  "description",
                  "size",
                  "color",
                  "horizontal",
                  "vertical",
                  "rotate",
                  "spin",
                  "style",
                  "inStack",
                ]),
                X = {},
                ie = [];
              M !== null &&
                (H
                  ? ie.push("scale(" + M + ")")
                  : ((G.width = typeof M == "string" ? M : 1.5 * M + "rem"),
                    (G.height = G.width))),
                ee && ie.push("scaleX(-1)"),
                J && ie.push("scaleY(-1)"),
                B !== 0 && ie.push("rotate(" + B + "deg)"),
                L !== null && (X.fill = L);
              var fe = o.createElement(
                  "path",
                  m({ d: y, style: X }, H ? se : {})
                ),
                ce = fe;
              ie.length > 0 &&
                ((G.transform = ie.join(" ")),
                (G.transformOrigin = "center"),
                H &&
                  (ce = o.createElement(
                    "g",
                    { style: G },
                    fe,
                    o.createElement("rect", {
                      width: "24",
                      height: "24",
                      fill: "transparent",
                    })
                  )));
              var Se,
                we = ce,
                Re = j === !0 || typeof j != "number" ? 2 : j,
                Ue = !H && (ee || J);
              if (
                (Re < 0 && (Ue = !Ue),
                j &&
                  (we = o.createElement(
                    "g",
                    {
                      style: {
                        animation:
                          "spin" +
                          (Ue ? "-inverse" : "") +
                          " linear " +
                          Math.abs(Re) +
                          "s infinite",
                        transformOrigin: "center",
                      },
                    },
                    ce,
                    !(ee || J || B !== 0) &&
                      o.createElement("rect", {
                        width: "24",
                        height: "24",
                        fill: "transparent",
                      })
                  )),
                H)
              )
                return we;
              var Ae,
                Ge = "icon_labelledby_" + E,
                et = "icon_describedby_" + E;
              if (P) Se = N ? Ge + " " + et : Ge;
              else if (((Ae = "presentation"), N))
                throw new Error(
                  "title attribute required when description is set"
                );
              return o.createElement(
                "svg",
                m(
                  {
                    ref: C,
                    viewBox: "0 0 24 24",
                    style: G,
                    role: Ae,
                    "aria-labelledby": Se,
                  },
                  se
                ),
                P && o.createElement("title", { id: Ge }, P),
                N && o.createElement("desc", { id: et }, N),
                !H &&
                  j &&
                  (Ue
                    ? o.createElement(
                        "style",
                        null,
                        "@keyframes spin-inverse { from { transform: rotate(0deg) } to { transform: rotate(-360deg) } }"
                      )
                    : o.createElement(
                        "style",
                        null,
                        "@keyframes spin { from { transform: rotate(0deg) } to { transform: rotate(360deg) } }"
                      )),
                we
              );
            });
          (x.displayName = "Icon"),
            (x.propTypes = {
              path: a.string.isRequired,
              size: a.oneOfType([a.number, a.string]),
              color: a.string,
              horizontal: a.bool,
              vertical: a.bool,
              rotate: a.number,
              spin: a.oneOfType([a.bool, a.number]),
              style: a.object,
              inStack: a.bool,
              className: a.string,
            }),
            (x.defaultProps = {
              size: null,
              color: "currentColor",
              horizontal: !1,
              vertical: !1,
              rotate: 0,
              spin: !1,
            }),
            (n.default = x);
        },
      ]))),
    dh
  );
}
TI();
w.createContext({});
const RI = new ER(),
  FI = ({ SESS_RENV: e, PARA_AUTO_VIEW: n }) => {
    const {
        session: t,
        webconf: o,
        proxyct: a,
        assetsr: s,
      } = OI({ renuevo: e }),
      [c, f] = qn.useModal(),
      [p, h] = Xw.useNotification();
    return (
      console.log({ session: t, webconf: o, proxyct: a, assetsr: s }),
      console.log(n),
      or.jsx(or.Fragment, {
        children: or.jsxs(dr, {
          locale: Q_,
          children: [
            or.jsx(PR, {
              client: RI,
              children: or.jsx($R, {
                params: {
                  session: t,
                  webconf: o,
                  proxyct: a,
                  assetsr: s,
                  modl_cx: c,
                  notf_cx: p,
                  mode_dyn: "prod",
                  mode_dev: "prod",
                },
                children: or.jsx("div", { children: "LIBADMAUTO01" }),
              }),
            }),
            f,
            h,
          ],
        }),
      })
    );
  };
var T1;
const w1 =
  (T1 = document.getElementById("LIBADMAUTO01")) == null
    ? void 0
    : T1.dataset.renuevo;
var R1;
const b1 =
  (R1 = document.getElementById("LIBADMAUTO01")) == null
    ? void 0
    : R1.dataset.autopara;
j_.createRoot(document.getElementById("LIBADMAUTO01")).render(
  or.jsx(w.StrictMode, {
    children:
      w1 && b1 ? or.jsx(FI, { SESS_RENV: w1, PARA_AUTO_VIEW: b1 }) : null,
  })
);
