(() => {
  var __create = Object.create;
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __getProtoOf = Object.getPrototypeOf;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __commonJS = (cb, mod) => function __require() {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toESM = (mod, isNodeMode, target) => (target = mod != null ? __create(__getProtoOf(mod)) : {}, __copyProps(
    // If the importer is in node compatibility mode or this is not an ESM
    // file that has been converted to a CommonJS file using a Babel-
    // compatible transform (i.e. "__esModule" has not been set), then set
    // "default" to the CommonJS "module.exports" for node compatibility.
    isNodeMode || !mod || !mod.__esModule ? __defProp(target, "default", { value: mod, enumerable: true }) : target,
    mod
  ));

  // ../../opt/files/node_modules/react/cjs/react.production.min.js
  var require_react_production_min = __commonJS({
    "../../opt/files/node_modules/react/cjs/react.production.min.js"(exports) {
      "use strict";
      var l = /* @__PURE__ */ Symbol.for("react.element");
      var n = /* @__PURE__ */ Symbol.for("react.portal");
      var p = /* @__PURE__ */ Symbol.for("react.fragment");
      var q = /* @__PURE__ */ Symbol.for("react.strict_mode");
      var r = /* @__PURE__ */ Symbol.for("react.profiler");
      var t = /* @__PURE__ */ Symbol.for("react.provider");
      var u = /* @__PURE__ */ Symbol.for("react.context");
      var v = /* @__PURE__ */ Symbol.for("react.forward_ref");
      var w = /* @__PURE__ */ Symbol.for("react.suspense");
      var x = /* @__PURE__ */ Symbol.for("react.memo");
      var y = /* @__PURE__ */ Symbol.for("react.lazy");
      var z = Symbol.iterator;
      function A2(a) {
        if (null === a || "object" !== typeof a) return null;
        a = z && a[z] || a["@@iterator"];
        return "function" === typeof a ? a : null;
      }
      var B = { isMounted: function() {
        return false;
      }, enqueueForceUpdate: function() {
      }, enqueueReplaceState: function() {
      }, enqueueSetState: function() {
      } };
      var C = Object.assign;
      var D = {};
      function E(a, b, e) {
        this.props = a;
        this.context = b;
        this.refs = D;
        this.updater = e || B;
      }
      E.prototype.isReactComponent = {};
      E.prototype.setState = function(a, b) {
        if ("object" !== typeof a && "function" !== typeof a && null != a) throw Error("setState(...): takes an object of state variables to update or a function which returns an object of state variables.");
        this.updater.enqueueSetState(this, a, b, "setState");
      };
      E.prototype.forceUpdate = function(a) {
        this.updater.enqueueForceUpdate(this, a, "forceUpdate");
      };
      function F() {
      }
      F.prototype = E.prototype;
      function G(a, b, e) {
        this.props = a;
        this.context = b;
        this.refs = D;
        this.updater = e || B;
      }
      var H = G.prototype = new F();
      H.constructor = G;
      C(H, E.prototype);
      H.isPureReactComponent = true;
      var I = Array.isArray;
      var J = Object.prototype.hasOwnProperty;
      var K = { current: null };
      var L = { key: true, ref: true, __self: true, __source: true };
      function M(a, b, e) {
        var d, c = {}, k = null, h = null;
        if (null != b) for (d in void 0 !== b.ref && (h = b.ref), void 0 !== b.key && (k = "" + b.key), b) J.call(b, d) && !L.hasOwnProperty(d) && (c[d] = b[d]);
        var g = arguments.length - 2;
        if (1 === g) c.children = e;
        else if (1 < g) {
          for (var f = Array(g), m = 0; m < g; m++) f[m] = arguments[m + 2];
          c.children = f;
        }
        if (a && a.defaultProps) for (d in g = a.defaultProps, g) void 0 === c[d] && (c[d] = g[d]);
        return { $$typeof: l, type: a, key: k, ref: h, props: c, _owner: K.current };
      }
      function N(a, b) {
        return { $$typeof: l, type: a.type, key: b, ref: a.ref, props: a.props, _owner: a._owner };
      }
      function O(a) {
        return "object" === typeof a && null !== a && a.$$typeof === l;
      }
      function escape(a) {
        var b = { "=": "=0", ":": "=2" };
        return "$" + a.replace(/[=:]/g, function(a2) {
          return b[a2];
        });
      }
      var P = /\/+/g;
      function Q(a, b) {
        return "object" === typeof a && null !== a && null != a.key ? escape("" + a.key) : b.toString(36);
      }
      function R(a, b, e, d, c) {
        var k = typeof a;
        if ("undefined" === k || "boolean" === k) a = null;
        var h = false;
        if (null === a) h = true;
        else switch (k) {
          case "string":
          case "number":
            h = true;
            break;
          case "object":
            switch (a.$$typeof) {
              case l:
              case n:
                h = true;
            }
        }
        if (h) return h = a, c = c(h), a = "" === d ? "." + Q(h, 0) : d, I(c) ? (e = "", null != a && (e = a.replace(P, "$&/") + "/"), R(c, b, e, "", function(a2) {
          return a2;
        })) : null != c && (O(c) && (c = N(c, e + (!c.key || h && h.key === c.key ? "" : ("" + c.key).replace(P, "$&/") + "/") + a)), b.push(c)), 1;
        h = 0;
        d = "" === d ? "." : d + ":";
        if (I(a)) for (var g = 0; g < a.length; g++) {
          k = a[g];
          var f = d + Q(k, g);
          h += R(k, b, e, f, c);
        }
        else if (f = A2(a), "function" === typeof f) for (a = f.call(a), g = 0; !(k = a.next()).done; ) k = k.value, f = d + Q(k, g++), h += R(k, b, e, f, c);
        else if ("object" === k) throw b = String(a), Error("Objects are not valid as a React child (found: " + ("[object Object]" === b ? "object with keys {" + Object.keys(a).join(", ") + "}" : b) + "). If you meant to render a collection of children, use an array instead.");
        return h;
      }
      function S2(a, b, e) {
        if (null == a) return a;
        var d = [], c = 0;
        R(a, d, "", "", function(a2) {
          return b.call(e, a2, c++);
        });
        return d;
      }
      function T(a) {
        if (-1 === a._status) {
          var b = a._result;
          b = b();
          b.then(function(b2) {
            if (0 === a._status || -1 === a._status) a._status = 1, a._result = b2;
          }, function(b2) {
            if (0 === a._status || -1 === a._status) a._status = 2, a._result = b2;
          });
          -1 === a._status && (a._status = 0, a._result = b);
        }
        if (1 === a._status) return a._result.default;
        throw a._result;
      }
      var U = { current: null };
      var V = { transition: null };
      var W = { ReactCurrentDispatcher: U, ReactCurrentBatchConfig: V, ReactCurrentOwner: K };
      function X() {
        throw Error("act(...) is not supported in production builds of React.");
      }
      exports.Children = { map: S2, forEach: function(a, b, e) {
        S2(a, function() {
          b.apply(this, arguments);
        }, e);
      }, count: function(a) {
        var b = 0;
        S2(a, function() {
          b++;
        });
        return b;
      }, toArray: function(a) {
        return S2(a, function(a2) {
          return a2;
        }) || [];
      }, only: function(a) {
        if (!O(a)) throw Error("React.Children.only expected to receive a single React element child.");
        return a;
      } };
      exports.Component = E;
      exports.Fragment = p;
      exports.Profiler = r;
      exports.PureComponent = G;
      exports.StrictMode = q;
      exports.Suspense = w;
      exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = W;
      exports.act = X;
      exports.cloneElement = function(a, b, e) {
        if (null === a || void 0 === a) throw Error("React.cloneElement(...): The argument must be a React element, but you passed " + a + ".");
        var d = C({}, a.props), c = a.key, k = a.ref, h = a._owner;
        if (null != b) {
          void 0 !== b.ref && (k = b.ref, h = K.current);
          void 0 !== b.key && (c = "" + b.key);
          if (a.type && a.type.defaultProps) var g = a.type.defaultProps;
          for (f in b) J.call(b, f) && !L.hasOwnProperty(f) && (d[f] = void 0 === b[f] && void 0 !== g ? g[f] : b[f]);
        }
        var f = arguments.length - 2;
        if (1 === f) d.children = e;
        else if (1 < f) {
          g = Array(f);
          for (var m = 0; m < f; m++) g[m] = arguments[m + 2];
          d.children = g;
        }
        return { $$typeof: l, type: a.type, key: c, ref: k, props: d, _owner: h };
      };
      exports.createContext = function(a) {
        a = { $$typeof: u, _currentValue: a, _currentValue2: a, _threadCount: 0, Provider: null, Consumer: null, _defaultValue: null, _globalName: null };
        a.Provider = { $$typeof: t, _context: a };
        return a.Consumer = a;
      };
      exports.createElement = M;
      exports.createFactory = function(a) {
        var b = M.bind(null, a);
        b.type = a;
        return b;
      };
      exports.createRef = function() {
        return { current: null };
      };
      exports.forwardRef = function(a) {
        return { $$typeof: v, render: a };
      };
      exports.isValidElement = O;
      exports.lazy = function(a) {
        return { $$typeof: y, _payload: { _status: -1, _result: a }, _init: T };
      };
      exports.memo = function(a, b) {
        return { $$typeof: x, type: a, compare: void 0 === b ? null : b };
      };
      exports.startTransition = function(a) {
        var b = V.transition;
        V.transition = {};
        try {
          a();
        } finally {
          V.transition = b;
        }
      };
      exports.unstable_act = X;
      exports.useCallback = function(a, b) {
        return U.current.useCallback(a, b);
      };
      exports.useContext = function(a) {
        return U.current.useContext(a);
      };
      exports.useDebugValue = function() {
      };
      exports.useDeferredValue = function(a) {
        return U.current.useDeferredValue(a);
      };
      exports.useEffect = function(a, b) {
        return U.current.useEffect(a, b);
      };
      exports.useId = function() {
        return U.current.useId();
      };
      exports.useImperativeHandle = function(a, b, e) {
        return U.current.useImperativeHandle(a, b, e);
      };
      exports.useInsertionEffect = function(a, b) {
        return U.current.useInsertionEffect(a, b);
      };
      exports.useLayoutEffect = function(a, b) {
        return U.current.useLayoutEffect(a, b);
      };
      exports.useMemo = function(a, b) {
        return U.current.useMemo(a, b);
      };
      exports.useReducer = function(a, b, e) {
        return U.current.useReducer(a, b, e);
      };
      exports.useRef = function(a) {
        return U.current.useRef(a);
      };
      exports.useState = function(a) {
        return U.current.useState(a);
      };
      exports.useSyncExternalStore = function(a, b, e) {
        return U.current.useSyncExternalStore(a, b, e);
      };
      exports.useTransition = function() {
        return U.current.useTransition();
      };
      exports.version = "18.3.1";
    }
  });

  // ../../opt/files/node_modules/react/index.js
  var require_react = __commonJS({
    "../../opt/files/node_modules/react/index.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_react_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // ../../opt/files/node_modules/scheduler/cjs/scheduler.production.min.js
  var require_scheduler_production_min = __commonJS({
    "../../opt/files/node_modules/scheduler/cjs/scheduler.production.min.js"(exports) {
      "use strict";
      function f(a, b) {
        var c = a.length;
        a.push(b);
        a: for (; 0 < c; ) {
          var d = c - 1 >>> 1, e = a[d];
          if (0 < g(e, b)) a[d] = b, a[c] = e, c = d;
          else break a;
        }
      }
      function h(a) {
        return 0 === a.length ? null : a[0];
      }
      function k(a) {
        if (0 === a.length) return null;
        var b = a[0], c = a.pop();
        if (c !== b) {
          a[0] = c;
          a: for (var d = 0, e = a.length, w = e >>> 1; d < w; ) {
            var m = 2 * (d + 1) - 1, C = a[m], n = m + 1, x = a[n];
            if (0 > g(C, c)) n < e && 0 > g(x, C) ? (a[d] = x, a[n] = c, d = n) : (a[d] = C, a[m] = c, d = m);
            else if (n < e && 0 > g(x, c)) a[d] = x, a[n] = c, d = n;
            else break a;
          }
        }
        return b;
      }
      function g(a, b) {
        var c = a.sortIndex - b.sortIndex;
        return 0 !== c ? c : a.id - b.id;
      }
      if ("object" === typeof performance && "function" === typeof performance.now) {
        l = performance;
        exports.unstable_now = function() {
          return l.now();
        };
      } else {
        p = Date, q = p.now();
        exports.unstable_now = function() {
          return p.now() - q;
        };
      }
      var l;
      var p;
      var q;
      var r = [];
      var t = [];
      var u = 1;
      var v = null;
      var y = 3;
      var z = false;
      var A2 = false;
      var B = false;
      var D = "function" === typeof setTimeout ? setTimeout : null;
      var E = "function" === typeof clearTimeout ? clearTimeout : null;
      var F = "undefined" !== typeof setImmediate ? setImmediate : null;
      "undefined" !== typeof navigator && void 0 !== navigator.scheduling && void 0 !== navigator.scheduling.isInputPending && navigator.scheduling.isInputPending.bind(navigator.scheduling);
      function G(a) {
        for (var b = h(t); null !== b; ) {
          if (null === b.callback) k(t);
          else if (b.startTime <= a) k(t), b.sortIndex = b.expirationTime, f(r, b);
          else break;
          b = h(t);
        }
      }
      function H(a) {
        B = false;
        G(a);
        if (!A2) if (null !== h(r)) A2 = true, I(J);
        else {
          var b = h(t);
          null !== b && K(H, b.startTime - a);
        }
      }
      function J(a, b) {
        A2 = false;
        B && (B = false, E(L), L = -1);
        z = true;
        var c = y;
        try {
          G(b);
          for (v = h(r); null !== v && (!(v.expirationTime > b) || a && !M()); ) {
            var d = v.callback;
            if ("function" === typeof d) {
              v.callback = null;
              y = v.priorityLevel;
              var e = d(v.expirationTime <= b);
              b = exports.unstable_now();
              "function" === typeof e ? v.callback = e : v === h(r) && k(r);
              G(b);
            } else k(r);
            v = h(r);
          }
          if (null !== v) var w = true;
          else {
            var m = h(t);
            null !== m && K(H, m.startTime - b);
            w = false;
          }
          return w;
        } finally {
          v = null, y = c, z = false;
        }
      }
      var N = false;
      var O = null;
      var L = -1;
      var P = 5;
      var Q = -1;
      function M() {
        return exports.unstable_now() - Q < P ? false : true;
      }
      function R() {
        if (null !== O) {
          var a = exports.unstable_now();
          Q = a;
          var b = true;
          try {
            b = O(true, a);
          } finally {
            b ? S2() : (N = false, O = null);
          }
        } else N = false;
      }
      var S2;
      if ("function" === typeof F) S2 = function() {
        F(R);
      };
      else if ("undefined" !== typeof MessageChannel) {
        T = new MessageChannel(), U = T.port2;
        T.port1.onmessage = R;
        S2 = function() {
          U.postMessage(null);
        };
      } else S2 = function() {
        D(R, 0);
      };
      var T;
      var U;
      function I(a) {
        O = a;
        N || (N = true, S2());
      }
      function K(a, b) {
        L = D(function() {
          a(exports.unstable_now());
        }, b);
      }
      exports.unstable_IdlePriority = 5;
      exports.unstable_ImmediatePriority = 1;
      exports.unstable_LowPriority = 4;
      exports.unstable_NormalPriority = 3;
      exports.unstable_Profiling = null;
      exports.unstable_UserBlockingPriority = 2;
      exports.unstable_cancelCallback = function(a) {
        a.callback = null;
      };
      exports.unstable_continueExecution = function() {
        A2 || z || (A2 = true, I(J));
      };
      exports.unstable_forceFrameRate = function(a) {
        0 > a || 125 < a ? console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported") : P = 0 < a ? Math.floor(1e3 / a) : 5;
      };
      exports.unstable_getCurrentPriorityLevel = function() {
        return y;
      };
      exports.unstable_getFirstCallbackNode = function() {
        return h(r);
      };
      exports.unstable_next = function(a) {
        switch (y) {
          case 1:
          case 2:
          case 3:
            var b = 3;
            break;
          default:
            b = y;
        }
        var c = y;
        y = b;
        try {
          return a();
        } finally {
          y = c;
        }
      };
      exports.unstable_pauseExecution = function() {
      };
      exports.unstable_requestPaint = function() {
      };
      exports.unstable_runWithPriority = function(a, b) {
        switch (a) {
          case 1:
          case 2:
          case 3:
          case 4:
          case 5:
            break;
          default:
            a = 3;
        }
        var c = y;
        y = a;
        try {
          return b();
        } finally {
          y = c;
        }
      };
      exports.unstable_scheduleCallback = function(a, b, c) {
        var d = exports.unstable_now();
        "object" === typeof c && null !== c ? (c = c.delay, c = "number" === typeof c && 0 < c ? d + c : d) : c = d;
        switch (a) {
          case 1:
            var e = -1;
            break;
          case 2:
            e = 250;
            break;
          case 5:
            e = 1073741823;
            break;
          case 4:
            e = 1e4;
            break;
          default:
            e = 5e3;
        }
        e = c + e;
        a = { id: u++, callback: b, priorityLevel: a, startTime: c, expirationTime: e, sortIndex: -1 };
        c > d ? (a.sortIndex = c, f(t, a), null === h(r) && a === h(t) && (B ? (E(L), L = -1) : B = true, K(H, c - d))) : (a.sortIndex = e, f(r, a), A2 || z || (A2 = true, I(J)));
        return a;
      };
      exports.unstable_shouldYield = M;
      exports.unstable_wrapCallback = function(a) {
        var b = y;
        return function() {
          var c = y;
          y = b;
          try {
            return a.apply(this, arguments);
          } finally {
            y = c;
          }
        };
      };
    }
  });

  // ../../opt/files/node_modules/scheduler/index.js
  var require_scheduler = __commonJS({
    "../../opt/files/node_modules/scheduler/index.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_scheduler_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // ../../opt/files/node_modules/react-dom/cjs/react-dom.production.min.js
  var require_react_dom_production_min = __commonJS({
    "../../opt/files/node_modules/react-dom/cjs/react-dom.production.min.js"(exports) {
      "use strict";
      var aa = require_react();
      var ca = require_scheduler();
      function p(a) {
        for (var b = "https://reactjs.org/docs/error-decoder.html?invariant=" + a, c = 1; c < arguments.length; c++) b += "&args[]=" + encodeURIComponent(arguments[c]);
        return "Minified React error #" + a + "; visit " + b + " for the full message or use the non-minified dev environment for full errors and additional helpful warnings.";
      }
      var da = /* @__PURE__ */ new Set();
      var ea = {};
      function fa(a, b) {
        ha(a, b);
        ha(a + "Capture", b);
      }
      function ha(a, b) {
        ea[a] = b;
        for (a = 0; a < b.length; a++) da.add(b[a]);
      }
      var ia = !("undefined" === typeof window || "undefined" === typeof window.document || "undefined" === typeof window.document.createElement);
      var ja = Object.prototype.hasOwnProperty;
      var ka = /^[:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD][:A-Z_a-z\u00C0-\u00D6\u00D8-\u00F6\u00F8-\u02FF\u0370-\u037D\u037F-\u1FFF\u200C-\u200D\u2070-\u218F\u2C00-\u2FEF\u3001-\uD7FF\uF900-\uFDCF\uFDF0-\uFFFD\-.0-9\u00B7\u0300-\u036F\u203F-\u2040]*$/;
      var la = {};
      var ma = {};
      function oa(a) {
        if (ja.call(ma, a)) return true;
        if (ja.call(la, a)) return false;
        if (ka.test(a)) return ma[a] = true;
        la[a] = true;
        return false;
      }
      function pa(a, b, c, d) {
        if (null !== c && 0 === c.type) return false;
        switch (typeof b) {
          case "function":
          case "symbol":
            return true;
          case "boolean":
            if (d) return false;
            if (null !== c) return !c.acceptsBooleans;
            a = a.toLowerCase().slice(0, 5);
            return "data-" !== a && "aria-" !== a;
          default:
            return false;
        }
      }
      function qa(a, b, c, d) {
        if (null === b || "undefined" === typeof b || pa(a, b, c, d)) return true;
        if (d) return false;
        if (null !== c) switch (c.type) {
          case 3:
            return !b;
          case 4:
            return false === b;
          case 5:
            return isNaN(b);
          case 6:
            return isNaN(b) || 1 > b;
        }
        return false;
      }
      function v(a, b, c, d, e, f, g) {
        this.acceptsBooleans = 2 === b || 3 === b || 4 === b;
        this.attributeName = d;
        this.attributeNamespace = e;
        this.mustUseProperty = c;
        this.propertyName = a;
        this.type = b;
        this.sanitizeURL = f;
        this.removeEmptyString = g;
      }
      var z = {};
      "children dangerouslySetInnerHTML defaultValue defaultChecked innerHTML suppressContentEditableWarning suppressHydrationWarning style".split(" ").forEach(function(a) {
        z[a] = new v(a, 0, false, a, null, false, false);
      });
      [["acceptCharset", "accept-charset"], ["className", "class"], ["htmlFor", "for"], ["httpEquiv", "http-equiv"]].forEach(function(a) {
        var b = a[0];
        z[b] = new v(b, 1, false, a[1], null, false, false);
      });
      ["contentEditable", "draggable", "spellCheck", "value"].forEach(function(a) {
        z[a] = new v(a, 2, false, a.toLowerCase(), null, false, false);
      });
      ["autoReverse", "externalResourcesRequired", "focusable", "preserveAlpha"].forEach(function(a) {
        z[a] = new v(a, 2, false, a, null, false, false);
      });
      "allowFullScreen async autoFocus autoPlay controls default defer disabled disablePictureInPicture disableRemotePlayback formNoValidate hidden loop noModule noValidate open playsInline readOnly required reversed scoped seamless itemScope".split(" ").forEach(function(a) {
        z[a] = new v(a, 3, false, a.toLowerCase(), null, false, false);
      });
      ["checked", "multiple", "muted", "selected"].forEach(function(a) {
        z[a] = new v(a, 3, true, a, null, false, false);
      });
      ["capture", "download"].forEach(function(a) {
        z[a] = new v(a, 4, false, a, null, false, false);
      });
      ["cols", "rows", "size", "span"].forEach(function(a) {
        z[a] = new v(a, 6, false, a, null, false, false);
      });
      ["rowSpan", "start"].forEach(function(a) {
        z[a] = new v(a, 5, false, a.toLowerCase(), null, false, false);
      });
      var ra = /[\-:]([a-z])/g;
      function sa(a) {
        return a[1].toUpperCase();
      }
      "accent-height alignment-baseline arabic-form baseline-shift cap-height clip-path clip-rule color-interpolation color-interpolation-filters color-profile color-rendering dominant-baseline enable-background fill-opacity fill-rule flood-color flood-opacity font-family font-size font-size-adjust font-stretch font-style font-variant font-weight glyph-name glyph-orientation-horizontal glyph-orientation-vertical horiz-adv-x horiz-origin-x image-rendering letter-spacing lighting-color marker-end marker-mid marker-start overline-position overline-thickness paint-order panose-1 pointer-events rendering-intent shape-rendering stop-color stop-opacity strikethrough-position strikethrough-thickness stroke-dasharray stroke-dashoffset stroke-linecap stroke-linejoin stroke-miterlimit stroke-opacity stroke-width text-anchor text-decoration text-rendering underline-position underline-thickness unicode-bidi unicode-range units-per-em v-alphabetic v-hanging v-ideographic v-mathematical vector-effect vert-adv-y vert-origin-x vert-origin-y word-spacing writing-mode xmlns:xlink x-height".split(" ").forEach(function(a) {
        var b = a.replace(
          ra,
          sa
        );
        z[b] = new v(b, 1, false, a, null, false, false);
      });
      "xlink:actuate xlink:arcrole xlink:role xlink:show xlink:title xlink:type".split(" ").forEach(function(a) {
        var b = a.replace(ra, sa);
        z[b] = new v(b, 1, false, a, "http://www.w3.org/1999/xlink", false, false);
      });
      ["xml:base", "xml:lang", "xml:space"].forEach(function(a) {
        var b = a.replace(ra, sa);
        z[b] = new v(b, 1, false, a, "http://www.w3.org/XML/1998/namespace", false, false);
      });
      ["tabIndex", "crossOrigin"].forEach(function(a) {
        z[a] = new v(a, 1, false, a.toLowerCase(), null, false, false);
      });
      z.xlinkHref = new v("xlinkHref", 1, false, "xlink:href", "http://www.w3.org/1999/xlink", true, false);
      ["src", "href", "action", "formAction"].forEach(function(a) {
        z[a] = new v(a, 1, false, a.toLowerCase(), null, true, true);
      });
      function ta(a, b, c, d) {
        var e = z.hasOwnProperty(b) ? z[b] : null;
        if (null !== e ? 0 !== e.type : d || !(2 < b.length) || "o" !== b[0] && "O" !== b[0] || "n" !== b[1] && "N" !== b[1]) qa(b, c, e, d) && (c = null), d || null === e ? oa(b) && (null === c ? a.removeAttribute(b) : a.setAttribute(b, "" + c)) : e.mustUseProperty ? a[e.propertyName] = null === c ? 3 === e.type ? false : "" : c : (b = e.attributeName, d = e.attributeNamespace, null === c ? a.removeAttribute(b) : (e = e.type, c = 3 === e || 4 === e && true === c ? "" : "" + c, d ? a.setAttributeNS(d, b, c) : a.setAttribute(b, c)));
      }
      var ua = aa.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
      var va = /* @__PURE__ */ Symbol.for("react.element");
      var wa = /* @__PURE__ */ Symbol.for("react.portal");
      var ya = /* @__PURE__ */ Symbol.for("react.fragment");
      var za = /* @__PURE__ */ Symbol.for("react.strict_mode");
      var Aa = /* @__PURE__ */ Symbol.for("react.profiler");
      var Ba = /* @__PURE__ */ Symbol.for("react.provider");
      var Ca = /* @__PURE__ */ Symbol.for("react.context");
      var Da = /* @__PURE__ */ Symbol.for("react.forward_ref");
      var Ea = /* @__PURE__ */ Symbol.for("react.suspense");
      var Fa = /* @__PURE__ */ Symbol.for("react.suspense_list");
      var Ga = /* @__PURE__ */ Symbol.for("react.memo");
      var Ha = /* @__PURE__ */ Symbol.for("react.lazy");
      var Ia = /* @__PURE__ */ Symbol.for("react.offscreen");
      var Ja = Symbol.iterator;
      function Ka(a) {
        if (null === a || "object" !== typeof a) return null;
        a = Ja && a[Ja] || a["@@iterator"];
        return "function" === typeof a ? a : null;
      }
      var A2 = Object.assign;
      var La;
      function Ma(a) {
        if (void 0 === La) try {
          throw Error();
        } catch (c) {
          var b = c.stack.trim().match(/\n( *(at )?)/);
          La = b && b[1] || "";
        }
        return "\n" + La + a;
      }
      var Na = false;
      function Oa(a, b) {
        if (!a || Na) return "";
        Na = true;
        var c = Error.prepareStackTrace;
        Error.prepareStackTrace = void 0;
        try {
          if (b) if (b = function() {
            throw Error();
          }, Object.defineProperty(b.prototype, "props", { set: function() {
            throw Error();
          } }), "object" === typeof Reflect && Reflect.construct) {
            try {
              Reflect.construct(b, []);
            } catch (l) {
              var d = l;
            }
            Reflect.construct(a, [], b);
          } else {
            try {
              b.call();
            } catch (l) {
              d = l;
            }
            a.call(b.prototype);
          }
          else {
            try {
              throw Error();
            } catch (l) {
              d = l;
            }
            a();
          }
        } catch (l) {
          if (l && d && "string" === typeof l.stack) {
            for (var e = l.stack.split("\n"), f = d.stack.split("\n"), g = e.length - 1, h = f.length - 1; 1 <= g && 0 <= h && e[g] !== f[h]; ) h--;
            for (; 1 <= g && 0 <= h; g--, h--) if (e[g] !== f[h]) {
              if (1 !== g || 1 !== h) {
                do
                  if (g--, h--, 0 > h || e[g] !== f[h]) {
                    var k = "\n" + e[g].replace(" at new ", " at ");
                    a.displayName && k.includes("<anonymous>") && (k = k.replace("<anonymous>", a.displayName));
                    return k;
                  }
                while (1 <= g && 0 <= h);
              }
              break;
            }
          }
        } finally {
          Na = false, Error.prepareStackTrace = c;
        }
        return (a = a ? a.displayName || a.name : "") ? Ma(a) : "";
      }
      function Pa(a) {
        switch (a.tag) {
          case 5:
            return Ma(a.type);
          case 16:
            return Ma("Lazy");
          case 13:
            return Ma("Suspense");
          case 19:
            return Ma("SuspenseList");
          case 0:
          case 2:
          case 15:
            return a = Oa(a.type, false), a;
          case 11:
            return a = Oa(a.type.render, false), a;
          case 1:
            return a = Oa(a.type, true), a;
          default:
            return "";
        }
      }
      function Qa(a) {
        if (null == a) return null;
        if ("function" === typeof a) return a.displayName || a.name || null;
        if ("string" === typeof a) return a;
        switch (a) {
          case ya:
            return "Fragment";
          case wa:
            return "Portal";
          case Aa:
            return "Profiler";
          case za:
            return "StrictMode";
          case Ea:
            return "Suspense";
          case Fa:
            return "SuspenseList";
        }
        if ("object" === typeof a) switch (a.$$typeof) {
          case Ca:
            return (a.displayName || "Context") + ".Consumer";
          case Ba:
            return (a._context.displayName || "Context") + ".Provider";
          case Da:
            var b = a.render;
            a = a.displayName;
            a || (a = b.displayName || b.name || "", a = "" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
            return a;
          case Ga:
            return b = a.displayName || null, null !== b ? b : Qa(a.type) || "Memo";
          case Ha:
            b = a._payload;
            a = a._init;
            try {
              return Qa(a(b));
            } catch (c) {
            }
        }
        return null;
      }
      function Ra(a) {
        var b = a.type;
        switch (a.tag) {
          case 24:
            return "Cache";
          case 9:
            return (b.displayName || "Context") + ".Consumer";
          case 10:
            return (b._context.displayName || "Context") + ".Provider";
          case 18:
            return "DehydratedFragment";
          case 11:
            return a = b.render, a = a.displayName || a.name || "", b.displayName || ("" !== a ? "ForwardRef(" + a + ")" : "ForwardRef");
          case 7:
            return "Fragment";
          case 5:
            return b;
          case 4:
            return "Portal";
          case 3:
            return "Root";
          case 6:
            return "Text";
          case 16:
            return Qa(b);
          case 8:
            return b === za ? "StrictMode" : "Mode";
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
            if ("function" === typeof b) return b.displayName || b.name || null;
            if ("string" === typeof b) return b;
        }
        return null;
      }
      function Sa(a) {
        switch (typeof a) {
          case "boolean":
          case "number":
          case "string":
          case "undefined":
            return a;
          case "object":
            return a;
          default:
            return "";
        }
      }
      function Ta(a) {
        var b = a.type;
        return (a = a.nodeName) && "input" === a.toLowerCase() && ("checkbox" === b || "radio" === b);
      }
      function Ua(a) {
        var b = Ta(a) ? "checked" : "value", c = Object.getOwnPropertyDescriptor(a.constructor.prototype, b), d = "" + a[b];
        if (!a.hasOwnProperty(b) && "undefined" !== typeof c && "function" === typeof c.get && "function" === typeof c.set) {
          var e = c.get, f = c.set;
          Object.defineProperty(a, b, { configurable: true, get: function() {
            return e.call(this);
          }, set: function(a2) {
            d = "" + a2;
            f.call(this, a2);
          } });
          Object.defineProperty(a, b, { enumerable: c.enumerable });
          return { getValue: function() {
            return d;
          }, setValue: function(a2) {
            d = "" + a2;
          }, stopTracking: function() {
            a._valueTracker = null;
            delete a[b];
          } };
        }
      }
      function Va(a) {
        a._valueTracker || (a._valueTracker = Ua(a));
      }
      function Wa(a) {
        if (!a) return false;
        var b = a._valueTracker;
        if (!b) return true;
        var c = b.getValue();
        var d = "";
        a && (d = Ta(a) ? a.checked ? "true" : "false" : a.value);
        a = d;
        return a !== c ? (b.setValue(a), true) : false;
      }
      function Xa(a) {
        a = a || ("undefined" !== typeof document ? document : void 0);
        if ("undefined" === typeof a) return null;
        try {
          return a.activeElement || a.body;
        } catch (b) {
          return a.body;
        }
      }
      function Ya(a, b) {
        var c = b.checked;
        return A2({}, b, { defaultChecked: void 0, defaultValue: void 0, value: void 0, checked: null != c ? c : a._wrapperState.initialChecked });
      }
      function Za(a, b) {
        var c = null == b.defaultValue ? "" : b.defaultValue, d = null != b.checked ? b.checked : b.defaultChecked;
        c = Sa(null != b.value ? b.value : c);
        a._wrapperState = { initialChecked: d, initialValue: c, controlled: "checkbox" === b.type || "radio" === b.type ? null != b.checked : null != b.value };
      }
      function ab(a, b) {
        b = b.checked;
        null != b && ta(a, "checked", b, false);
      }
      function bb(a, b) {
        ab(a, b);
        var c = Sa(b.value), d = b.type;
        if (null != c) if ("number" === d) {
          if (0 === c && "" === a.value || a.value != c) a.value = "" + c;
        } else a.value !== "" + c && (a.value = "" + c);
        else if ("submit" === d || "reset" === d) {
          a.removeAttribute("value");
          return;
        }
        b.hasOwnProperty("value") ? cb(a, b.type, c) : b.hasOwnProperty("defaultValue") && cb(a, b.type, Sa(b.defaultValue));
        null == b.checked && null != b.defaultChecked && (a.defaultChecked = !!b.defaultChecked);
      }
      function db(a, b, c) {
        if (b.hasOwnProperty("value") || b.hasOwnProperty("defaultValue")) {
          var d = b.type;
          if (!("submit" !== d && "reset" !== d || void 0 !== b.value && null !== b.value)) return;
          b = "" + a._wrapperState.initialValue;
          c || b === a.value || (a.value = b);
          a.defaultValue = b;
        }
        c = a.name;
        "" !== c && (a.name = "");
        a.defaultChecked = !!a._wrapperState.initialChecked;
        "" !== c && (a.name = c);
      }
      function cb(a, b, c) {
        if ("number" !== b || Xa(a.ownerDocument) !== a) null == c ? a.defaultValue = "" + a._wrapperState.initialValue : a.defaultValue !== "" + c && (a.defaultValue = "" + c);
      }
      var eb = Array.isArray;
      function fb(a, b, c, d) {
        a = a.options;
        if (b) {
          b = {};
          for (var e = 0; e < c.length; e++) b["$" + c[e]] = true;
          for (c = 0; c < a.length; c++) e = b.hasOwnProperty("$" + a[c].value), a[c].selected !== e && (a[c].selected = e), e && d && (a[c].defaultSelected = true);
        } else {
          c = "" + Sa(c);
          b = null;
          for (e = 0; e < a.length; e++) {
            if (a[e].value === c) {
              a[e].selected = true;
              d && (a[e].defaultSelected = true);
              return;
            }
            null !== b || a[e].disabled || (b = a[e]);
          }
          null !== b && (b.selected = true);
        }
      }
      function gb(a, b) {
        if (null != b.dangerouslySetInnerHTML) throw Error(p(91));
        return A2({}, b, { value: void 0, defaultValue: void 0, children: "" + a._wrapperState.initialValue });
      }
      function hb(a, b) {
        var c = b.value;
        if (null == c) {
          c = b.children;
          b = b.defaultValue;
          if (null != c) {
            if (null != b) throw Error(p(92));
            if (eb(c)) {
              if (1 < c.length) throw Error(p(93));
              c = c[0];
            }
            b = c;
          }
          null == b && (b = "");
          c = b;
        }
        a._wrapperState = { initialValue: Sa(c) };
      }
      function ib(a, b) {
        var c = Sa(b.value), d = Sa(b.defaultValue);
        null != c && (c = "" + c, c !== a.value && (a.value = c), null == b.defaultValue && a.defaultValue !== c && (a.defaultValue = c));
        null != d && (a.defaultValue = "" + d);
      }
      function jb(a) {
        var b = a.textContent;
        b === a._wrapperState.initialValue && "" !== b && null !== b && (a.value = b);
      }
      function kb(a) {
        switch (a) {
          case "svg":
            return "http://www.w3.org/2000/svg";
          case "math":
            return "http://www.w3.org/1998/Math/MathML";
          default:
            return "http://www.w3.org/1999/xhtml";
        }
      }
      function lb(a, b) {
        return null == a || "http://www.w3.org/1999/xhtml" === a ? kb(b) : "http://www.w3.org/2000/svg" === a && "foreignObject" === b ? "http://www.w3.org/1999/xhtml" : a;
      }
      var mb;
      var nb = (function(a) {
        return "undefined" !== typeof MSApp && MSApp.execUnsafeLocalFunction ? function(b, c, d, e) {
          MSApp.execUnsafeLocalFunction(function() {
            return a(b, c, d, e);
          });
        } : a;
      })(function(a, b) {
        if ("http://www.w3.org/2000/svg" !== a.namespaceURI || "innerHTML" in a) a.innerHTML = b;
        else {
          mb = mb || document.createElement("div");
          mb.innerHTML = "<svg>" + b.valueOf().toString() + "</svg>";
          for (b = mb.firstChild; a.firstChild; ) a.removeChild(a.firstChild);
          for (; b.firstChild; ) a.appendChild(b.firstChild);
        }
      });
      function ob(a, b) {
        if (b) {
          var c = a.firstChild;
          if (c && c === a.lastChild && 3 === c.nodeType) {
            c.nodeValue = b;
            return;
          }
        }
        a.textContent = b;
      }
      var pb = {
        animationIterationCount: true,
        aspectRatio: true,
        borderImageOutset: true,
        borderImageSlice: true,
        borderImageWidth: true,
        boxFlex: true,
        boxFlexGroup: true,
        boxOrdinalGroup: true,
        columnCount: true,
        columns: true,
        flex: true,
        flexGrow: true,
        flexPositive: true,
        flexShrink: true,
        flexNegative: true,
        flexOrder: true,
        gridArea: true,
        gridRow: true,
        gridRowEnd: true,
        gridRowSpan: true,
        gridRowStart: true,
        gridColumn: true,
        gridColumnEnd: true,
        gridColumnSpan: true,
        gridColumnStart: true,
        fontWeight: true,
        lineClamp: true,
        lineHeight: true,
        opacity: true,
        order: true,
        orphans: true,
        tabSize: true,
        widows: true,
        zIndex: true,
        zoom: true,
        fillOpacity: true,
        floodOpacity: true,
        stopOpacity: true,
        strokeDasharray: true,
        strokeDashoffset: true,
        strokeMiterlimit: true,
        strokeOpacity: true,
        strokeWidth: true
      };
      var qb = ["Webkit", "ms", "Moz", "O"];
      Object.keys(pb).forEach(function(a) {
        qb.forEach(function(b) {
          b = b + a.charAt(0).toUpperCase() + a.substring(1);
          pb[b] = pb[a];
        });
      });
      function rb(a, b, c) {
        return null == b || "boolean" === typeof b || "" === b ? "" : c || "number" !== typeof b || 0 === b || pb.hasOwnProperty(a) && pb[a] ? ("" + b).trim() : b + "px";
      }
      function sb(a, b) {
        a = a.style;
        for (var c in b) if (b.hasOwnProperty(c)) {
          var d = 0 === c.indexOf("--"), e = rb(c, b[c], d);
          "float" === c && (c = "cssFloat");
          d ? a.setProperty(c, e) : a[c] = e;
        }
      }
      var tb = A2({ menuitem: true }, { area: true, base: true, br: true, col: true, embed: true, hr: true, img: true, input: true, keygen: true, link: true, meta: true, param: true, source: true, track: true, wbr: true });
      function ub(a, b) {
        if (b) {
          if (tb[a] && (null != b.children || null != b.dangerouslySetInnerHTML)) throw Error(p(137, a));
          if (null != b.dangerouslySetInnerHTML) {
            if (null != b.children) throw Error(p(60));
            if ("object" !== typeof b.dangerouslySetInnerHTML || !("__html" in b.dangerouslySetInnerHTML)) throw Error(p(61));
          }
          if (null != b.style && "object" !== typeof b.style) throw Error(p(62));
        }
      }
      function vb(a, b) {
        if (-1 === a.indexOf("-")) return "string" === typeof b.is;
        switch (a) {
          case "annotation-xml":
          case "color-profile":
          case "font-face":
          case "font-face-src":
          case "font-face-uri":
          case "font-face-format":
          case "font-face-name":
          case "missing-glyph":
            return false;
          default:
            return true;
        }
      }
      var wb = null;
      function xb(a) {
        a = a.target || a.srcElement || window;
        a.correspondingUseElement && (a = a.correspondingUseElement);
        return 3 === a.nodeType ? a.parentNode : a;
      }
      var yb = null;
      var zb = null;
      var Ab = null;
      function Bb(a) {
        if (a = Cb(a)) {
          if ("function" !== typeof yb) throw Error(p(280));
          var b = a.stateNode;
          b && (b = Db(b), yb(a.stateNode, a.type, b));
        }
      }
      function Eb(a) {
        zb ? Ab ? Ab.push(a) : Ab = [a] : zb = a;
      }
      function Fb() {
        if (zb) {
          var a = zb, b = Ab;
          Ab = zb = null;
          Bb(a);
          if (b) for (a = 0; a < b.length; a++) Bb(b[a]);
        }
      }
      function Gb(a, b) {
        return a(b);
      }
      function Hb() {
      }
      var Ib = false;
      function Jb(a, b, c) {
        if (Ib) return a(b, c);
        Ib = true;
        try {
          return Gb(a, b, c);
        } finally {
          if (Ib = false, null !== zb || null !== Ab) Hb(), Fb();
        }
      }
      function Kb(a, b) {
        var c = a.stateNode;
        if (null === c) return null;
        var d = Db(c);
        if (null === d) return null;
        c = d[b];
        a: switch (b) {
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
            (d = !d.disabled) || (a = a.type, d = !("button" === a || "input" === a || "select" === a || "textarea" === a));
            a = !d;
            break a;
          default:
            a = false;
        }
        if (a) return null;
        if (c && "function" !== typeof c) throw Error(p(231, b, typeof c));
        return c;
      }
      var Lb = false;
      if (ia) try {
        Mb = {};
        Object.defineProperty(Mb, "passive", { get: function() {
          Lb = true;
        } });
        window.addEventListener("test", Mb, Mb);
        window.removeEventListener("test", Mb, Mb);
      } catch (a) {
        Lb = false;
      }
      var Mb;
      function Nb(a, b, c, d, e, f, g, h, k) {
        var l = Array.prototype.slice.call(arguments, 3);
        try {
          b.apply(c, l);
        } catch (m) {
          this.onError(m);
        }
      }
      var Ob = false;
      var Pb = null;
      var Qb = false;
      var Rb = null;
      var Sb = { onError: function(a) {
        Ob = true;
        Pb = a;
      } };
      function Tb(a, b, c, d, e, f, g, h, k) {
        Ob = false;
        Pb = null;
        Nb.apply(Sb, arguments);
      }
      function Ub(a, b, c, d, e, f, g, h, k) {
        Tb.apply(this, arguments);
        if (Ob) {
          if (Ob) {
            var l = Pb;
            Ob = false;
            Pb = null;
          } else throw Error(p(198));
          Qb || (Qb = true, Rb = l);
        }
      }
      function Vb(a) {
        var b = a, c = a;
        if (a.alternate) for (; b.return; ) b = b.return;
        else {
          a = b;
          do
            b = a, 0 !== (b.flags & 4098) && (c = b.return), a = b.return;
          while (a);
        }
        return 3 === b.tag ? c : null;
      }
      function Wb(a) {
        if (13 === a.tag) {
          var b = a.memoizedState;
          null === b && (a = a.alternate, null !== a && (b = a.memoizedState));
          if (null !== b) return b.dehydrated;
        }
        return null;
      }
      function Xb(a) {
        if (Vb(a) !== a) throw Error(p(188));
      }
      function Yb(a) {
        var b = a.alternate;
        if (!b) {
          b = Vb(a);
          if (null === b) throw Error(p(188));
          return b !== a ? null : a;
        }
        for (var c = a, d = b; ; ) {
          var e = c.return;
          if (null === e) break;
          var f = e.alternate;
          if (null === f) {
            d = e.return;
            if (null !== d) {
              c = d;
              continue;
            }
            break;
          }
          if (e.child === f.child) {
            for (f = e.child; f; ) {
              if (f === c) return Xb(e), a;
              if (f === d) return Xb(e), b;
              f = f.sibling;
            }
            throw Error(p(188));
          }
          if (c.return !== d.return) c = e, d = f;
          else {
            for (var g = false, h = e.child; h; ) {
              if (h === c) {
                g = true;
                c = e;
                d = f;
                break;
              }
              if (h === d) {
                g = true;
                d = e;
                c = f;
                break;
              }
              h = h.sibling;
            }
            if (!g) {
              for (h = f.child; h; ) {
                if (h === c) {
                  g = true;
                  c = f;
                  d = e;
                  break;
                }
                if (h === d) {
                  g = true;
                  d = f;
                  c = e;
                  break;
                }
                h = h.sibling;
              }
              if (!g) throw Error(p(189));
            }
          }
          if (c.alternate !== d) throw Error(p(190));
        }
        if (3 !== c.tag) throw Error(p(188));
        return c.stateNode.current === c ? a : b;
      }
      function Zb(a) {
        a = Yb(a);
        return null !== a ? $b(a) : null;
      }
      function $b(a) {
        if (5 === a.tag || 6 === a.tag) return a;
        for (a = a.child; null !== a; ) {
          var b = $b(a);
          if (null !== b) return b;
          a = a.sibling;
        }
        return null;
      }
      var ac = ca.unstable_scheduleCallback;
      var bc = ca.unstable_cancelCallback;
      var cc = ca.unstable_shouldYield;
      var dc = ca.unstable_requestPaint;
      var B = ca.unstable_now;
      var ec = ca.unstable_getCurrentPriorityLevel;
      var fc = ca.unstable_ImmediatePriority;
      var gc = ca.unstable_UserBlockingPriority;
      var hc = ca.unstable_NormalPriority;
      var ic = ca.unstable_LowPriority;
      var jc = ca.unstable_IdlePriority;
      var kc = null;
      var lc = null;
      function mc(a) {
        if (lc && "function" === typeof lc.onCommitFiberRoot) try {
          lc.onCommitFiberRoot(kc, a, void 0, 128 === (a.current.flags & 128));
        } catch (b) {
        }
      }
      var oc = Math.clz32 ? Math.clz32 : nc;
      var pc = Math.log;
      var qc = Math.LN2;
      function nc(a) {
        a >>>= 0;
        return 0 === a ? 32 : 31 - (pc(a) / qc | 0) | 0;
      }
      var rc = 64;
      var sc = 4194304;
      function tc(a) {
        switch (a & -a) {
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
            return a & 4194240;
          case 4194304:
          case 8388608:
          case 16777216:
          case 33554432:
          case 67108864:
            return a & 130023424;
          case 134217728:
            return 134217728;
          case 268435456:
            return 268435456;
          case 536870912:
            return 536870912;
          case 1073741824:
            return 1073741824;
          default:
            return a;
        }
      }
      function uc(a, b) {
        var c = a.pendingLanes;
        if (0 === c) return 0;
        var d = 0, e = a.suspendedLanes, f = a.pingedLanes, g = c & 268435455;
        if (0 !== g) {
          var h = g & ~e;
          0 !== h ? d = tc(h) : (f &= g, 0 !== f && (d = tc(f)));
        } else g = c & ~e, 0 !== g ? d = tc(g) : 0 !== f && (d = tc(f));
        if (0 === d) return 0;
        if (0 !== b && b !== d && 0 === (b & e) && (e = d & -d, f = b & -b, e >= f || 16 === e && 0 !== (f & 4194240))) return b;
        0 !== (d & 4) && (d |= c & 16);
        b = a.entangledLanes;
        if (0 !== b) for (a = a.entanglements, b &= d; 0 < b; ) c = 31 - oc(b), e = 1 << c, d |= a[c], b &= ~e;
        return d;
      }
      function vc(a, b) {
        switch (a) {
          case 1:
          case 2:
          case 4:
            return b + 250;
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
            return b + 5e3;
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
      function wc(a, b) {
        for (var c = a.suspendedLanes, d = a.pingedLanes, e = a.expirationTimes, f = a.pendingLanes; 0 < f; ) {
          var g = 31 - oc(f), h = 1 << g, k = e[g];
          if (-1 === k) {
            if (0 === (h & c) || 0 !== (h & d)) e[g] = vc(h, b);
          } else k <= b && (a.expiredLanes |= h);
          f &= ~h;
        }
      }
      function xc(a) {
        a = a.pendingLanes & -1073741825;
        return 0 !== a ? a : a & 1073741824 ? 1073741824 : 0;
      }
      function yc() {
        var a = rc;
        rc <<= 1;
        0 === (rc & 4194240) && (rc = 64);
        return a;
      }
      function zc(a) {
        for (var b = [], c = 0; 31 > c; c++) b.push(a);
        return b;
      }
      function Ac(a, b, c) {
        a.pendingLanes |= b;
        536870912 !== b && (a.suspendedLanes = 0, a.pingedLanes = 0);
        a = a.eventTimes;
        b = 31 - oc(b);
        a[b] = c;
      }
      function Bc(a, b) {
        var c = a.pendingLanes & ~b;
        a.pendingLanes = b;
        a.suspendedLanes = 0;
        a.pingedLanes = 0;
        a.expiredLanes &= b;
        a.mutableReadLanes &= b;
        a.entangledLanes &= b;
        b = a.entanglements;
        var d = a.eventTimes;
        for (a = a.expirationTimes; 0 < c; ) {
          var e = 31 - oc(c), f = 1 << e;
          b[e] = 0;
          d[e] = -1;
          a[e] = -1;
          c &= ~f;
        }
      }
      function Cc(a, b) {
        var c = a.entangledLanes |= b;
        for (a = a.entanglements; c; ) {
          var d = 31 - oc(c), e = 1 << d;
          e & b | a[d] & b && (a[d] |= b);
          c &= ~e;
        }
      }
      var C = 0;
      function Dc(a) {
        a &= -a;
        return 1 < a ? 4 < a ? 0 !== (a & 268435455) ? 16 : 536870912 : 4 : 1;
      }
      var Ec;
      var Fc;
      var Gc;
      var Hc;
      var Ic;
      var Jc = false;
      var Kc = [];
      var Lc = null;
      var Mc = null;
      var Nc = null;
      var Oc = /* @__PURE__ */ new Map();
      var Pc = /* @__PURE__ */ new Map();
      var Qc = [];
      var Rc = "mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset submit".split(" ");
      function Sc(a, b) {
        switch (a) {
          case "focusin":
          case "focusout":
            Lc = null;
            break;
          case "dragenter":
          case "dragleave":
            Mc = null;
            break;
          case "mouseover":
          case "mouseout":
            Nc = null;
            break;
          case "pointerover":
          case "pointerout":
            Oc.delete(b.pointerId);
            break;
          case "gotpointercapture":
          case "lostpointercapture":
            Pc.delete(b.pointerId);
        }
      }
      function Tc(a, b, c, d, e, f) {
        if (null === a || a.nativeEvent !== f) return a = { blockedOn: b, domEventName: c, eventSystemFlags: d, nativeEvent: f, targetContainers: [e] }, null !== b && (b = Cb(b), null !== b && Fc(b)), a;
        a.eventSystemFlags |= d;
        b = a.targetContainers;
        null !== e && -1 === b.indexOf(e) && b.push(e);
        return a;
      }
      function Uc(a, b, c, d, e) {
        switch (b) {
          case "focusin":
            return Lc = Tc(Lc, a, b, c, d, e), true;
          case "dragenter":
            return Mc = Tc(Mc, a, b, c, d, e), true;
          case "mouseover":
            return Nc = Tc(Nc, a, b, c, d, e), true;
          case "pointerover":
            var f = e.pointerId;
            Oc.set(f, Tc(Oc.get(f) || null, a, b, c, d, e));
            return true;
          case "gotpointercapture":
            return f = e.pointerId, Pc.set(f, Tc(Pc.get(f) || null, a, b, c, d, e)), true;
        }
        return false;
      }
      function Vc(a) {
        var b = Wc(a.target);
        if (null !== b) {
          var c = Vb(b);
          if (null !== c) {
            if (b = c.tag, 13 === b) {
              if (b = Wb(c), null !== b) {
                a.blockedOn = b;
                Ic(a.priority, function() {
                  Gc(c);
                });
                return;
              }
            } else if (3 === b && c.stateNode.current.memoizedState.isDehydrated) {
              a.blockedOn = 3 === c.tag ? c.stateNode.containerInfo : null;
              return;
            }
          }
        }
        a.blockedOn = null;
      }
      function Xc(a) {
        if (null !== a.blockedOn) return false;
        for (var b = a.targetContainers; 0 < b.length; ) {
          var c = Yc(a.domEventName, a.eventSystemFlags, b[0], a.nativeEvent);
          if (null === c) {
            c = a.nativeEvent;
            var d = new c.constructor(c.type, c);
            wb = d;
            c.target.dispatchEvent(d);
            wb = null;
          } else return b = Cb(c), null !== b && Fc(b), a.blockedOn = c, false;
          b.shift();
        }
        return true;
      }
      function Zc(a, b, c) {
        Xc(a) && c.delete(b);
      }
      function $c() {
        Jc = false;
        null !== Lc && Xc(Lc) && (Lc = null);
        null !== Mc && Xc(Mc) && (Mc = null);
        null !== Nc && Xc(Nc) && (Nc = null);
        Oc.forEach(Zc);
        Pc.forEach(Zc);
      }
      function ad(a, b) {
        a.blockedOn === b && (a.blockedOn = null, Jc || (Jc = true, ca.unstable_scheduleCallback(ca.unstable_NormalPriority, $c)));
      }
      function bd(a) {
        function b(b2) {
          return ad(b2, a);
        }
        if (0 < Kc.length) {
          ad(Kc[0], a);
          for (var c = 1; c < Kc.length; c++) {
            var d = Kc[c];
            d.blockedOn === a && (d.blockedOn = null);
          }
        }
        null !== Lc && ad(Lc, a);
        null !== Mc && ad(Mc, a);
        null !== Nc && ad(Nc, a);
        Oc.forEach(b);
        Pc.forEach(b);
        for (c = 0; c < Qc.length; c++) d = Qc[c], d.blockedOn === a && (d.blockedOn = null);
        for (; 0 < Qc.length && (c = Qc[0], null === c.blockedOn); ) Vc(c), null === c.blockedOn && Qc.shift();
      }
      var cd = ua.ReactCurrentBatchConfig;
      var dd = true;
      function ed(a, b, c, d) {
        var e = C, f = cd.transition;
        cd.transition = null;
        try {
          C = 1, fd(a, b, c, d);
        } finally {
          C = e, cd.transition = f;
        }
      }
      function gd(a, b, c, d) {
        var e = C, f = cd.transition;
        cd.transition = null;
        try {
          C = 4, fd(a, b, c, d);
        } finally {
          C = e, cd.transition = f;
        }
      }
      function fd(a, b, c, d) {
        if (dd) {
          var e = Yc(a, b, c, d);
          if (null === e) hd(a, b, d, id, c), Sc(a, d);
          else if (Uc(e, a, b, c, d)) d.stopPropagation();
          else if (Sc(a, d), b & 4 && -1 < Rc.indexOf(a)) {
            for (; null !== e; ) {
              var f = Cb(e);
              null !== f && Ec(f);
              f = Yc(a, b, c, d);
              null === f && hd(a, b, d, id, c);
              if (f === e) break;
              e = f;
            }
            null !== e && d.stopPropagation();
          } else hd(a, b, d, null, c);
        }
      }
      var id = null;
      function Yc(a, b, c, d) {
        id = null;
        a = xb(d);
        a = Wc(a);
        if (null !== a) if (b = Vb(a), null === b) a = null;
        else if (c = b.tag, 13 === c) {
          a = Wb(b);
          if (null !== a) return a;
          a = null;
        } else if (3 === c) {
          if (b.stateNode.current.memoizedState.isDehydrated) return 3 === b.tag ? b.stateNode.containerInfo : null;
          a = null;
        } else b !== a && (a = null);
        id = a;
        return null;
      }
      function jd(a) {
        switch (a) {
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
            switch (ec()) {
              case fc:
                return 1;
              case gc:
                return 4;
              case hc:
              case ic:
                return 16;
              case jc:
                return 536870912;
              default:
                return 16;
            }
          default:
            return 16;
        }
      }
      var kd = null;
      var ld = null;
      var md = null;
      function nd() {
        if (md) return md;
        var a, b = ld, c = b.length, d, e = "value" in kd ? kd.value : kd.textContent, f = e.length;
        for (a = 0; a < c && b[a] === e[a]; a++) ;
        var g = c - a;
        for (d = 1; d <= g && b[c - d] === e[f - d]; d++) ;
        return md = e.slice(a, 1 < d ? 1 - d : void 0);
      }
      function od(a) {
        var b = a.keyCode;
        "charCode" in a ? (a = a.charCode, 0 === a && 13 === b && (a = 13)) : a = b;
        10 === a && (a = 13);
        return 32 <= a || 13 === a ? a : 0;
      }
      function pd() {
        return true;
      }
      function qd() {
        return false;
      }
      function rd(a) {
        function b(b2, d, e, f, g) {
          this._reactName = b2;
          this._targetInst = e;
          this.type = d;
          this.nativeEvent = f;
          this.target = g;
          this.currentTarget = null;
          for (var c in a) a.hasOwnProperty(c) && (b2 = a[c], this[c] = b2 ? b2(f) : f[c]);
          this.isDefaultPrevented = (null != f.defaultPrevented ? f.defaultPrevented : false === f.returnValue) ? pd : qd;
          this.isPropagationStopped = qd;
          return this;
        }
        A2(b.prototype, { preventDefault: function() {
          this.defaultPrevented = true;
          var a2 = this.nativeEvent;
          a2 && (a2.preventDefault ? a2.preventDefault() : "unknown" !== typeof a2.returnValue && (a2.returnValue = false), this.isDefaultPrevented = pd);
        }, stopPropagation: function() {
          var a2 = this.nativeEvent;
          a2 && (a2.stopPropagation ? a2.stopPropagation() : "unknown" !== typeof a2.cancelBubble && (a2.cancelBubble = true), this.isPropagationStopped = pd);
        }, persist: function() {
        }, isPersistent: pd });
        return b;
      }
      var sd = { eventPhase: 0, bubbles: 0, cancelable: 0, timeStamp: function(a) {
        return a.timeStamp || Date.now();
      }, defaultPrevented: 0, isTrusted: 0 };
      var td = rd(sd);
      var ud = A2({}, sd, { view: 0, detail: 0 });
      var vd = rd(ud);
      var wd;
      var xd;
      var yd;
      var Ad = A2({}, ud, { screenX: 0, screenY: 0, clientX: 0, clientY: 0, pageX: 0, pageY: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, getModifierState: zd, button: 0, buttons: 0, relatedTarget: function(a) {
        return void 0 === a.relatedTarget ? a.fromElement === a.srcElement ? a.toElement : a.fromElement : a.relatedTarget;
      }, movementX: function(a) {
        if ("movementX" in a) return a.movementX;
        a !== yd && (yd && "mousemove" === a.type ? (wd = a.screenX - yd.screenX, xd = a.screenY - yd.screenY) : xd = wd = 0, yd = a);
        return wd;
      }, movementY: function(a) {
        return "movementY" in a ? a.movementY : xd;
      } });
      var Bd = rd(Ad);
      var Cd = A2({}, Ad, { dataTransfer: 0 });
      var Dd = rd(Cd);
      var Ed = A2({}, ud, { relatedTarget: 0 });
      var Fd = rd(Ed);
      var Gd = A2({}, sd, { animationName: 0, elapsedTime: 0, pseudoElement: 0 });
      var Hd = rd(Gd);
      var Id = A2({}, sd, { clipboardData: function(a) {
        return "clipboardData" in a ? a.clipboardData : window.clipboardData;
      } });
      var Jd = rd(Id);
      var Kd = A2({}, sd, { data: 0 });
      var Ld = rd(Kd);
      var Md = {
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
      };
      var Nd = {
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
      };
      var Od = { Alt: "altKey", Control: "ctrlKey", Meta: "metaKey", Shift: "shiftKey" };
      function Pd(a) {
        var b = this.nativeEvent;
        return b.getModifierState ? b.getModifierState(a) : (a = Od[a]) ? !!b[a] : false;
      }
      function zd() {
        return Pd;
      }
      var Qd = A2({}, ud, { key: function(a) {
        if (a.key) {
          var b = Md[a.key] || a.key;
          if ("Unidentified" !== b) return b;
        }
        return "keypress" === a.type ? (a = od(a), 13 === a ? "Enter" : String.fromCharCode(a)) : "keydown" === a.type || "keyup" === a.type ? Nd[a.keyCode] || "Unidentified" : "";
      }, code: 0, location: 0, ctrlKey: 0, shiftKey: 0, altKey: 0, metaKey: 0, repeat: 0, locale: 0, getModifierState: zd, charCode: function(a) {
        return "keypress" === a.type ? od(a) : 0;
      }, keyCode: function(a) {
        return "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
      }, which: function(a) {
        return "keypress" === a.type ? od(a) : "keydown" === a.type || "keyup" === a.type ? a.keyCode : 0;
      } });
      var Rd = rd(Qd);
      var Sd = A2({}, Ad, { pointerId: 0, width: 0, height: 0, pressure: 0, tangentialPressure: 0, tiltX: 0, tiltY: 0, twist: 0, pointerType: 0, isPrimary: 0 });
      var Td = rd(Sd);
      var Ud = A2({}, ud, { touches: 0, targetTouches: 0, changedTouches: 0, altKey: 0, metaKey: 0, ctrlKey: 0, shiftKey: 0, getModifierState: zd });
      var Vd = rd(Ud);
      var Wd = A2({}, sd, { propertyName: 0, elapsedTime: 0, pseudoElement: 0 });
      var Xd = rd(Wd);
      var Yd = A2({}, Ad, {
        deltaX: function(a) {
          return "deltaX" in a ? a.deltaX : "wheelDeltaX" in a ? -a.wheelDeltaX : 0;
        },
        deltaY: function(a) {
          return "deltaY" in a ? a.deltaY : "wheelDeltaY" in a ? -a.wheelDeltaY : "wheelDelta" in a ? -a.wheelDelta : 0;
        },
        deltaZ: 0,
        deltaMode: 0
      });
      var Zd = rd(Yd);
      var $d = [9, 13, 27, 32];
      var ae = ia && "CompositionEvent" in window;
      var be = null;
      ia && "documentMode" in document && (be = document.documentMode);
      var ce = ia && "TextEvent" in window && !be;
      var de = ia && (!ae || be && 8 < be && 11 >= be);
      var ee = String.fromCharCode(32);
      var fe = false;
      function ge(a, b) {
        switch (a) {
          case "keyup":
            return -1 !== $d.indexOf(b.keyCode);
          case "keydown":
            return 229 !== b.keyCode;
          case "keypress":
          case "mousedown":
          case "focusout":
            return true;
          default:
            return false;
        }
      }
      function he(a) {
        a = a.detail;
        return "object" === typeof a && "data" in a ? a.data : null;
      }
      var ie = false;
      function je(a, b) {
        switch (a) {
          case "compositionend":
            return he(b);
          case "keypress":
            if (32 !== b.which) return null;
            fe = true;
            return ee;
          case "textInput":
            return a = b.data, a === ee && fe ? null : a;
          default:
            return null;
        }
      }
      function ke(a, b) {
        if (ie) return "compositionend" === a || !ae && ge(a, b) ? (a = nd(), md = ld = kd = null, ie = false, a) : null;
        switch (a) {
          case "paste":
            return null;
          case "keypress":
            if (!(b.ctrlKey || b.altKey || b.metaKey) || b.ctrlKey && b.altKey) {
              if (b.char && 1 < b.char.length) return b.char;
              if (b.which) return String.fromCharCode(b.which);
            }
            return null;
          case "compositionend":
            return de && "ko" !== b.locale ? null : b.data;
          default:
            return null;
        }
      }
      var le = { color: true, date: true, datetime: true, "datetime-local": true, email: true, month: true, number: true, password: true, range: true, search: true, tel: true, text: true, time: true, url: true, week: true };
      function me(a) {
        var b = a && a.nodeName && a.nodeName.toLowerCase();
        return "input" === b ? !!le[a.type] : "textarea" === b ? true : false;
      }
      function ne(a, b, c, d) {
        Eb(d);
        b = oe(b, "onChange");
        0 < b.length && (c = new td("onChange", "change", null, c, d), a.push({ event: c, listeners: b }));
      }
      var pe = null;
      var qe = null;
      function re(a) {
        se(a, 0);
      }
      function te(a) {
        var b = ue(a);
        if (Wa(b)) return a;
      }
      function ve(a, b) {
        if ("change" === a) return b;
      }
      var we = false;
      if (ia) {
        if (ia) {
          ye = "oninput" in document;
          if (!ye) {
            ze = document.createElement("div");
            ze.setAttribute("oninput", "return;");
            ye = "function" === typeof ze.oninput;
          }
          xe = ye;
        } else xe = false;
        we = xe && (!document.documentMode || 9 < document.documentMode);
      }
      var xe;
      var ye;
      var ze;
      function Ae() {
        pe && (pe.detachEvent("onpropertychange", Be), qe = pe = null);
      }
      function Be(a) {
        if ("value" === a.propertyName && te(qe)) {
          var b = [];
          ne(b, qe, a, xb(a));
          Jb(re, b);
        }
      }
      function Ce(a, b, c) {
        "focusin" === a ? (Ae(), pe = b, qe = c, pe.attachEvent("onpropertychange", Be)) : "focusout" === a && Ae();
      }
      function De(a) {
        if ("selectionchange" === a || "keyup" === a || "keydown" === a) return te(qe);
      }
      function Ee(a, b) {
        if ("click" === a) return te(b);
      }
      function Fe(a, b) {
        if ("input" === a || "change" === a) return te(b);
      }
      function Ge(a, b) {
        return a === b && (0 !== a || 1 / a === 1 / b) || a !== a && b !== b;
      }
      var He = "function" === typeof Object.is ? Object.is : Ge;
      function Ie(a, b) {
        if (He(a, b)) return true;
        if ("object" !== typeof a || null === a || "object" !== typeof b || null === b) return false;
        var c = Object.keys(a), d = Object.keys(b);
        if (c.length !== d.length) return false;
        for (d = 0; d < c.length; d++) {
          var e = c[d];
          if (!ja.call(b, e) || !He(a[e], b[e])) return false;
        }
        return true;
      }
      function Je(a) {
        for (; a && a.firstChild; ) a = a.firstChild;
        return a;
      }
      function Ke(a, b) {
        var c = Je(a);
        a = 0;
        for (var d; c; ) {
          if (3 === c.nodeType) {
            d = a + c.textContent.length;
            if (a <= b && d >= b) return { node: c, offset: b - a };
            a = d;
          }
          a: {
            for (; c; ) {
              if (c.nextSibling) {
                c = c.nextSibling;
                break a;
              }
              c = c.parentNode;
            }
            c = void 0;
          }
          c = Je(c);
        }
      }
      function Le(a, b) {
        return a && b ? a === b ? true : a && 3 === a.nodeType ? false : b && 3 === b.nodeType ? Le(a, b.parentNode) : "contains" in a ? a.contains(b) : a.compareDocumentPosition ? !!(a.compareDocumentPosition(b) & 16) : false : false;
      }
      function Me() {
        for (var a = window, b = Xa(); b instanceof a.HTMLIFrameElement; ) {
          try {
            var c = "string" === typeof b.contentWindow.location.href;
          } catch (d) {
            c = false;
          }
          if (c) a = b.contentWindow;
          else break;
          b = Xa(a.document);
        }
        return b;
      }
      function Ne(a) {
        var b = a && a.nodeName && a.nodeName.toLowerCase();
        return b && ("input" === b && ("text" === a.type || "search" === a.type || "tel" === a.type || "url" === a.type || "password" === a.type) || "textarea" === b || "true" === a.contentEditable);
      }
      function Oe(a) {
        var b = Me(), c = a.focusedElem, d = a.selectionRange;
        if (b !== c && c && c.ownerDocument && Le(c.ownerDocument.documentElement, c)) {
          if (null !== d && Ne(c)) {
            if (b = d.start, a = d.end, void 0 === a && (a = b), "selectionStart" in c) c.selectionStart = b, c.selectionEnd = Math.min(a, c.value.length);
            else if (a = (b = c.ownerDocument || document) && b.defaultView || window, a.getSelection) {
              a = a.getSelection();
              var e = c.textContent.length, f = Math.min(d.start, e);
              d = void 0 === d.end ? f : Math.min(d.end, e);
              !a.extend && f > d && (e = d, d = f, f = e);
              e = Ke(c, f);
              var g = Ke(
                c,
                d
              );
              e && g && (1 !== a.rangeCount || a.anchorNode !== e.node || a.anchorOffset !== e.offset || a.focusNode !== g.node || a.focusOffset !== g.offset) && (b = b.createRange(), b.setStart(e.node, e.offset), a.removeAllRanges(), f > d ? (a.addRange(b), a.extend(g.node, g.offset)) : (b.setEnd(g.node, g.offset), a.addRange(b)));
            }
          }
          b = [];
          for (a = c; a = a.parentNode; ) 1 === a.nodeType && b.push({ element: a, left: a.scrollLeft, top: a.scrollTop });
          "function" === typeof c.focus && c.focus();
          for (c = 0; c < b.length; c++) a = b[c], a.element.scrollLeft = a.left, a.element.scrollTop = a.top;
        }
      }
      var Pe = ia && "documentMode" in document && 11 >= document.documentMode;
      var Qe = null;
      var Re = null;
      var Se = null;
      var Te = false;
      function Ue(a, b, c) {
        var d = c.window === c ? c.document : 9 === c.nodeType ? c : c.ownerDocument;
        Te || null == Qe || Qe !== Xa(d) || (d = Qe, "selectionStart" in d && Ne(d) ? d = { start: d.selectionStart, end: d.selectionEnd } : (d = (d.ownerDocument && d.ownerDocument.defaultView || window).getSelection(), d = { anchorNode: d.anchorNode, anchorOffset: d.anchorOffset, focusNode: d.focusNode, focusOffset: d.focusOffset }), Se && Ie(Se, d) || (Se = d, d = oe(Re, "onSelect"), 0 < d.length && (b = new td("onSelect", "select", null, b, c), a.push({ event: b, listeners: d }), b.target = Qe)));
      }
      function Ve(a, b) {
        var c = {};
        c[a.toLowerCase()] = b.toLowerCase();
        c["Webkit" + a] = "webkit" + b;
        c["Moz" + a] = "moz" + b;
        return c;
      }
      var We = { animationend: Ve("Animation", "AnimationEnd"), animationiteration: Ve("Animation", "AnimationIteration"), animationstart: Ve("Animation", "AnimationStart"), transitionend: Ve("Transition", "TransitionEnd") };
      var Xe = {};
      var Ye = {};
      ia && (Ye = document.createElement("div").style, "AnimationEvent" in window || (delete We.animationend.animation, delete We.animationiteration.animation, delete We.animationstart.animation), "TransitionEvent" in window || delete We.transitionend.transition);
      function Ze(a) {
        if (Xe[a]) return Xe[a];
        if (!We[a]) return a;
        var b = We[a], c;
        for (c in b) if (b.hasOwnProperty(c) && c in Ye) return Xe[a] = b[c];
        return a;
      }
      var $e = Ze("animationend");
      var af = Ze("animationiteration");
      var bf = Ze("animationstart");
      var cf = Ze("transitionend");
      var df = /* @__PURE__ */ new Map();
      var ef = "abort auxClick cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");
      function ff(a, b) {
        df.set(a, b);
        fa(b, [a]);
      }
      for (gf = 0; gf < ef.length; gf++) {
        hf = ef[gf], jf = hf.toLowerCase(), kf = hf[0].toUpperCase() + hf.slice(1);
        ff(jf, "on" + kf);
      }
      var hf;
      var jf;
      var kf;
      var gf;
      ff($e, "onAnimationEnd");
      ff(af, "onAnimationIteration");
      ff(bf, "onAnimationStart");
      ff("dblclick", "onDoubleClick");
      ff("focusin", "onFocus");
      ff("focusout", "onBlur");
      ff(cf, "onTransitionEnd");
      ha("onMouseEnter", ["mouseout", "mouseover"]);
      ha("onMouseLeave", ["mouseout", "mouseover"]);
      ha("onPointerEnter", ["pointerout", "pointerover"]);
      ha("onPointerLeave", ["pointerout", "pointerover"]);
      fa("onChange", "change click focusin focusout input keydown keyup selectionchange".split(" "));
      fa("onSelect", "focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" "));
      fa("onBeforeInput", ["compositionend", "keypress", "textInput", "paste"]);
      fa("onCompositionEnd", "compositionend focusout keydown keypress keyup mousedown".split(" "));
      fa("onCompositionStart", "compositionstart focusout keydown keypress keyup mousedown".split(" "));
      fa("onCompositionUpdate", "compositionupdate focusout keydown keypress keyup mousedown".split(" "));
      var lf = "abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" ");
      var mf = new Set("cancel close invalid load scroll toggle".split(" ").concat(lf));
      function nf(a, b, c) {
        var d = a.type || "unknown-event";
        a.currentTarget = c;
        Ub(d, b, void 0, a);
        a.currentTarget = null;
      }
      function se(a, b) {
        b = 0 !== (b & 4);
        for (var c = 0; c < a.length; c++) {
          var d = a[c], e = d.event;
          d = d.listeners;
          a: {
            var f = void 0;
            if (b) for (var g = d.length - 1; 0 <= g; g--) {
              var h = d[g], k = h.instance, l = h.currentTarget;
              h = h.listener;
              if (k !== f && e.isPropagationStopped()) break a;
              nf(e, h, l);
              f = k;
            }
            else for (g = 0; g < d.length; g++) {
              h = d[g];
              k = h.instance;
              l = h.currentTarget;
              h = h.listener;
              if (k !== f && e.isPropagationStopped()) break a;
              nf(e, h, l);
              f = k;
            }
          }
        }
        if (Qb) throw a = Rb, Qb = false, Rb = null, a;
      }
      function D(a, b) {
        var c = b[of];
        void 0 === c && (c = b[of] = /* @__PURE__ */ new Set());
        var d = a + "__bubble";
        c.has(d) || (pf(b, a, 2, false), c.add(d));
      }
      function qf(a, b, c) {
        var d = 0;
        b && (d |= 4);
        pf(c, a, d, b);
      }
      var rf = "_reactListening" + Math.random().toString(36).slice(2);
      function sf(a) {
        if (!a[rf]) {
          a[rf] = true;
          da.forEach(function(b2) {
            "selectionchange" !== b2 && (mf.has(b2) || qf(b2, false, a), qf(b2, true, a));
          });
          var b = 9 === a.nodeType ? a : a.ownerDocument;
          null === b || b[rf] || (b[rf] = true, qf("selectionchange", false, b));
        }
      }
      function pf(a, b, c, d) {
        switch (jd(b)) {
          case 1:
            var e = ed;
            break;
          case 4:
            e = gd;
            break;
          default:
            e = fd;
        }
        c = e.bind(null, b, c, a);
        e = void 0;
        !Lb || "touchstart" !== b && "touchmove" !== b && "wheel" !== b || (e = true);
        d ? void 0 !== e ? a.addEventListener(b, c, { capture: true, passive: e }) : a.addEventListener(b, c, true) : void 0 !== e ? a.addEventListener(b, c, { passive: e }) : a.addEventListener(b, c, false);
      }
      function hd(a, b, c, d, e) {
        var f = d;
        if (0 === (b & 1) && 0 === (b & 2) && null !== d) a: for (; ; ) {
          if (null === d) return;
          var g = d.tag;
          if (3 === g || 4 === g) {
            var h = d.stateNode.containerInfo;
            if (h === e || 8 === h.nodeType && h.parentNode === e) break;
            if (4 === g) for (g = d.return; null !== g; ) {
              var k = g.tag;
              if (3 === k || 4 === k) {
                if (k = g.stateNode.containerInfo, k === e || 8 === k.nodeType && k.parentNode === e) return;
              }
              g = g.return;
            }
            for (; null !== h; ) {
              g = Wc(h);
              if (null === g) return;
              k = g.tag;
              if (5 === k || 6 === k) {
                d = f = g;
                continue a;
              }
              h = h.parentNode;
            }
          }
          d = d.return;
        }
        Jb(function() {
          var d2 = f, e2 = xb(c), g2 = [];
          a: {
            var h2 = df.get(a);
            if (void 0 !== h2) {
              var k2 = td, n = a;
              switch (a) {
                case "keypress":
                  if (0 === od(c)) break a;
                case "keydown":
                case "keyup":
                  k2 = Rd;
                  break;
                case "focusin":
                  n = "focus";
                  k2 = Fd;
                  break;
                case "focusout":
                  n = "blur";
                  k2 = Fd;
                  break;
                case "beforeblur":
                case "afterblur":
                  k2 = Fd;
                  break;
                case "click":
                  if (2 === c.button) break a;
                case "auxclick":
                case "dblclick":
                case "mousedown":
                case "mousemove":
                case "mouseup":
                case "mouseout":
                case "mouseover":
                case "contextmenu":
                  k2 = Bd;
                  break;
                case "drag":
                case "dragend":
                case "dragenter":
                case "dragexit":
                case "dragleave":
                case "dragover":
                case "dragstart":
                case "drop":
                  k2 = Dd;
                  break;
                case "touchcancel":
                case "touchend":
                case "touchmove":
                case "touchstart":
                  k2 = Vd;
                  break;
                case $e:
                case af:
                case bf:
                  k2 = Hd;
                  break;
                case cf:
                  k2 = Xd;
                  break;
                case "scroll":
                  k2 = vd;
                  break;
                case "wheel":
                  k2 = Zd;
                  break;
                case "copy":
                case "cut":
                case "paste":
                  k2 = Jd;
                  break;
                case "gotpointercapture":
                case "lostpointercapture":
                case "pointercancel":
                case "pointerdown":
                case "pointermove":
                case "pointerout":
                case "pointerover":
                case "pointerup":
                  k2 = Td;
              }
              var t = 0 !== (b & 4), J = !t && "scroll" === a, x = t ? null !== h2 ? h2 + "Capture" : null : h2;
              t = [];
              for (var w = d2, u; null !== w; ) {
                u = w;
                var F = u.stateNode;
                5 === u.tag && null !== F && (u = F, null !== x && (F = Kb(w, x), null != F && t.push(tf(w, F, u))));
                if (J) break;
                w = w.return;
              }
              0 < t.length && (h2 = new k2(h2, n, null, c, e2), g2.push({ event: h2, listeners: t }));
            }
          }
          if (0 === (b & 7)) {
            a: {
              h2 = "mouseover" === a || "pointerover" === a;
              k2 = "mouseout" === a || "pointerout" === a;
              if (h2 && c !== wb && (n = c.relatedTarget || c.fromElement) && (Wc(n) || n[uf])) break a;
              if (k2 || h2) {
                h2 = e2.window === e2 ? e2 : (h2 = e2.ownerDocument) ? h2.defaultView || h2.parentWindow : window;
                if (k2) {
                  if (n = c.relatedTarget || c.toElement, k2 = d2, n = n ? Wc(n) : null, null !== n && (J = Vb(n), n !== J || 5 !== n.tag && 6 !== n.tag)) n = null;
                } else k2 = null, n = d2;
                if (k2 !== n) {
                  t = Bd;
                  F = "onMouseLeave";
                  x = "onMouseEnter";
                  w = "mouse";
                  if ("pointerout" === a || "pointerover" === a) t = Td, F = "onPointerLeave", x = "onPointerEnter", w = "pointer";
                  J = null == k2 ? h2 : ue(k2);
                  u = null == n ? h2 : ue(n);
                  h2 = new t(F, w + "leave", k2, c, e2);
                  h2.target = J;
                  h2.relatedTarget = u;
                  F = null;
                  Wc(e2) === d2 && (t = new t(x, w + "enter", n, c, e2), t.target = u, t.relatedTarget = J, F = t);
                  J = F;
                  if (k2 && n) b: {
                    t = k2;
                    x = n;
                    w = 0;
                    for (u = t; u; u = vf(u)) w++;
                    u = 0;
                    for (F = x; F; F = vf(F)) u++;
                    for (; 0 < w - u; ) t = vf(t), w--;
                    for (; 0 < u - w; ) x = vf(x), u--;
                    for (; w--; ) {
                      if (t === x || null !== x && t === x.alternate) break b;
                      t = vf(t);
                      x = vf(x);
                    }
                    t = null;
                  }
                  else t = null;
                  null !== k2 && wf(g2, h2, k2, t, false);
                  null !== n && null !== J && wf(g2, J, n, t, true);
                }
              }
            }
            a: {
              h2 = d2 ? ue(d2) : window;
              k2 = h2.nodeName && h2.nodeName.toLowerCase();
              if ("select" === k2 || "input" === k2 && "file" === h2.type) var na = ve;
              else if (me(h2)) if (we) na = Fe;
              else {
                na = De;
                var xa = Ce;
              }
              else (k2 = h2.nodeName) && "input" === k2.toLowerCase() && ("checkbox" === h2.type || "radio" === h2.type) && (na = Ee);
              if (na && (na = na(a, d2))) {
                ne(g2, na, c, e2);
                break a;
              }
              xa && xa(a, h2, d2);
              "focusout" === a && (xa = h2._wrapperState) && xa.controlled && "number" === h2.type && cb(h2, "number", h2.value);
            }
            xa = d2 ? ue(d2) : window;
            switch (a) {
              case "focusin":
                if (me(xa) || "true" === xa.contentEditable) Qe = xa, Re = d2, Se = null;
                break;
              case "focusout":
                Se = Re = Qe = null;
                break;
              case "mousedown":
                Te = true;
                break;
              case "contextmenu":
              case "mouseup":
              case "dragend":
                Te = false;
                Ue(g2, c, e2);
                break;
              case "selectionchange":
                if (Pe) break;
              case "keydown":
              case "keyup":
                Ue(g2, c, e2);
            }
            var $a;
            if (ae) b: {
              switch (a) {
                case "compositionstart":
                  var ba = "onCompositionStart";
                  break b;
                case "compositionend":
                  ba = "onCompositionEnd";
                  break b;
                case "compositionupdate":
                  ba = "onCompositionUpdate";
                  break b;
              }
              ba = void 0;
            }
            else ie ? ge(a, c) && (ba = "onCompositionEnd") : "keydown" === a && 229 === c.keyCode && (ba = "onCompositionStart");
            ba && (de && "ko" !== c.locale && (ie || "onCompositionStart" !== ba ? "onCompositionEnd" === ba && ie && ($a = nd()) : (kd = e2, ld = "value" in kd ? kd.value : kd.textContent, ie = true)), xa = oe(d2, ba), 0 < xa.length && (ba = new Ld(ba, a, null, c, e2), g2.push({ event: ba, listeners: xa }), $a ? ba.data = $a : ($a = he(c), null !== $a && (ba.data = $a))));
            if ($a = ce ? je(a, c) : ke(a, c)) d2 = oe(d2, "onBeforeInput"), 0 < d2.length && (e2 = new Ld("onBeforeInput", "beforeinput", null, c, e2), g2.push({ event: e2, listeners: d2 }), e2.data = $a);
          }
          se(g2, b);
        });
      }
      function tf(a, b, c) {
        return { instance: a, listener: b, currentTarget: c };
      }
      function oe(a, b) {
        for (var c = b + "Capture", d = []; null !== a; ) {
          var e = a, f = e.stateNode;
          5 === e.tag && null !== f && (e = f, f = Kb(a, c), null != f && d.unshift(tf(a, f, e)), f = Kb(a, b), null != f && d.push(tf(a, f, e)));
          a = a.return;
        }
        return d;
      }
      function vf(a) {
        if (null === a) return null;
        do
          a = a.return;
        while (a && 5 !== a.tag);
        return a ? a : null;
      }
      function wf(a, b, c, d, e) {
        for (var f = b._reactName, g = []; null !== c && c !== d; ) {
          var h = c, k = h.alternate, l = h.stateNode;
          if (null !== k && k === d) break;
          5 === h.tag && null !== l && (h = l, e ? (k = Kb(c, f), null != k && g.unshift(tf(c, k, h))) : e || (k = Kb(c, f), null != k && g.push(tf(c, k, h))));
          c = c.return;
        }
        0 !== g.length && a.push({ event: b, listeners: g });
      }
      var xf = /\r\n?/g;
      var yf = /\u0000|\uFFFD/g;
      function zf(a) {
        return ("string" === typeof a ? a : "" + a).replace(xf, "\n").replace(yf, "");
      }
      function Af(a, b, c) {
        b = zf(b);
        if (zf(a) !== b && c) throw Error(p(425));
      }
      function Bf() {
      }
      var Cf = null;
      var Df = null;
      function Ef(a, b) {
        return "textarea" === a || "noscript" === a || "string" === typeof b.children || "number" === typeof b.children || "object" === typeof b.dangerouslySetInnerHTML && null !== b.dangerouslySetInnerHTML && null != b.dangerouslySetInnerHTML.__html;
      }
      var Ff = "function" === typeof setTimeout ? setTimeout : void 0;
      var Gf = "function" === typeof clearTimeout ? clearTimeout : void 0;
      var Hf = "function" === typeof Promise ? Promise : void 0;
      var Jf = "function" === typeof queueMicrotask ? queueMicrotask : "undefined" !== typeof Hf ? function(a) {
        return Hf.resolve(null).then(a).catch(If);
      } : Ff;
      function If(a) {
        setTimeout(function() {
          throw a;
        });
      }
      function Kf(a, b) {
        var c = b, d = 0;
        do {
          var e = c.nextSibling;
          a.removeChild(c);
          if (e && 8 === e.nodeType) if (c = e.data, "/$" === c) {
            if (0 === d) {
              a.removeChild(e);
              bd(b);
              return;
            }
            d--;
          } else "$" !== c && "$?" !== c && "$!" !== c || d++;
          c = e;
        } while (c);
        bd(b);
      }
      function Lf(a) {
        for (; null != a; a = a.nextSibling) {
          var b = a.nodeType;
          if (1 === b || 3 === b) break;
          if (8 === b) {
            b = a.data;
            if ("$" === b || "$!" === b || "$?" === b) break;
            if ("/$" === b) return null;
          }
        }
        return a;
      }
      function Mf(a) {
        a = a.previousSibling;
        for (var b = 0; a; ) {
          if (8 === a.nodeType) {
            var c = a.data;
            if ("$" === c || "$!" === c || "$?" === c) {
              if (0 === b) return a;
              b--;
            } else "/$" === c && b++;
          }
          a = a.previousSibling;
        }
        return null;
      }
      var Nf = Math.random().toString(36).slice(2);
      var Of = "__reactFiber$" + Nf;
      var Pf = "__reactProps$" + Nf;
      var uf = "__reactContainer$" + Nf;
      var of = "__reactEvents$" + Nf;
      var Qf = "__reactListeners$" + Nf;
      var Rf = "__reactHandles$" + Nf;
      function Wc(a) {
        var b = a[Of];
        if (b) return b;
        for (var c = a.parentNode; c; ) {
          if (b = c[uf] || c[Of]) {
            c = b.alternate;
            if (null !== b.child || null !== c && null !== c.child) for (a = Mf(a); null !== a; ) {
              if (c = a[Of]) return c;
              a = Mf(a);
            }
            return b;
          }
          a = c;
          c = a.parentNode;
        }
        return null;
      }
      function Cb(a) {
        a = a[Of] || a[uf];
        return !a || 5 !== a.tag && 6 !== a.tag && 13 !== a.tag && 3 !== a.tag ? null : a;
      }
      function ue(a) {
        if (5 === a.tag || 6 === a.tag) return a.stateNode;
        throw Error(p(33));
      }
      function Db(a) {
        return a[Pf] || null;
      }
      var Sf = [];
      var Tf = -1;
      function Uf(a) {
        return { current: a };
      }
      function E(a) {
        0 > Tf || (a.current = Sf[Tf], Sf[Tf] = null, Tf--);
      }
      function G(a, b) {
        Tf++;
        Sf[Tf] = a.current;
        a.current = b;
      }
      var Vf = {};
      var H = Uf(Vf);
      var Wf = Uf(false);
      var Xf = Vf;
      function Yf(a, b) {
        var c = a.type.contextTypes;
        if (!c) return Vf;
        var d = a.stateNode;
        if (d && d.__reactInternalMemoizedUnmaskedChildContext === b) return d.__reactInternalMemoizedMaskedChildContext;
        var e = {}, f;
        for (f in c) e[f] = b[f];
        d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = b, a.__reactInternalMemoizedMaskedChildContext = e);
        return e;
      }
      function Zf(a) {
        a = a.childContextTypes;
        return null !== a && void 0 !== a;
      }
      function $f() {
        E(Wf);
        E(H);
      }
      function ag(a, b, c) {
        if (H.current !== Vf) throw Error(p(168));
        G(H, b);
        G(Wf, c);
      }
      function bg(a, b, c) {
        var d = a.stateNode;
        b = b.childContextTypes;
        if ("function" !== typeof d.getChildContext) return c;
        d = d.getChildContext();
        for (var e in d) if (!(e in b)) throw Error(p(108, Ra(a) || "Unknown", e));
        return A2({}, c, d);
      }
      function cg(a) {
        a = (a = a.stateNode) && a.__reactInternalMemoizedMergedChildContext || Vf;
        Xf = H.current;
        G(H, a);
        G(Wf, Wf.current);
        return true;
      }
      function dg(a, b, c) {
        var d = a.stateNode;
        if (!d) throw Error(p(169));
        c ? (a = bg(a, b, Xf), d.__reactInternalMemoizedMergedChildContext = a, E(Wf), E(H), G(H, a)) : E(Wf);
        G(Wf, c);
      }
      var eg = null;
      var fg = false;
      var gg = false;
      function hg(a) {
        null === eg ? eg = [a] : eg.push(a);
      }
      function ig(a) {
        fg = true;
        hg(a);
      }
      function jg() {
        if (!gg && null !== eg) {
          gg = true;
          var a = 0, b = C;
          try {
            var c = eg;
            for (C = 1; a < c.length; a++) {
              var d = c[a];
              do
                d = d(true);
              while (null !== d);
            }
            eg = null;
            fg = false;
          } catch (e) {
            throw null !== eg && (eg = eg.slice(a + 1)), ac(fc, jg), e;
          } finally {
            C = b, gg = false;
          }
        }
        return null;
      }
      var kg = [];
      var lg = 0;
      var mg = null;
      var ng = 0;
      var og = [];
      var pg = 0;
      var qg = null;
      var rg = 1;
      var sg = "";
      function tg(a, b) {
        kg[lg++] = ng;
        kg[lg++] = mg;
        mg = a;
        ng = b;
      }
      function ug(a, b, c) {
        og[pg++] = rg;
        og[pg++] = sg;
        og[pg++] = qg;
        qg = a;
        var d = rg;
        a = sg;
        var e = 32 - oc(d) - 1;
        d &= ~(1 << e);
        c += 1;
        var f = 32 - oc(b) + e;
        if (30 < f) {
          var g = e - e % 5;
          f = (d & (1 << g) - 1).toString(32);
          d >>= g;
          e -= g;
          rg = 1 << 32 - oc(b) + e | c << e | d;
          sg = f + a;
        } else rg = 1 << f | c << e | d, sg = a;
      }
      function vg(a) {
        null !== a.return && (tg(a, 1), ug(a, 1, 0));
      }
      function wg(a) {
        for (; a === mg; ) mg = kg[--lg], kg[lg] = null, ng = kg[--lg], kg[lg] = null;
        for (; a === qg; ) qg = og[--pg], og[pg] = null, sg = og[--pg], og[pg] = null, rg = og[--pg], og[pg] = null;
      }
      var xg = null;
      var yg = null;
      var I = false;
      var zg = null;
      function Ag(a, b) {
        var c = Bg(5, null, null, 0);
        c.elementType = "DELETED";
        c.stateNode = b;
        c.return = a;
        b = a.deletions;
        null === b ? (a.deletions = [c], a.flags |= 16) : b.push(c);
      }
      function Cg(a, b) {
        switch (a.tag) {
          case 5:
            var c = a.type;
            b = 1 !== b.nodeType || c.toLowerCase() !== b.nodeName.toLowerCase() ? null : b;
            return null !== b ? (a.stateNode = b, xg = a, yg = Lf(b.firstChild), true) : false;
          case 6:
            return b = "" === a.pendingProps || 3 !== b.nodeType ? null : b, null !== b ? (a.stateNode = b, xg = a, yg = null, true) : false;
          case 13:
            return b = 8 !== b.nodeType ? null : b, null !== b ? (c = null !== qg ? { id: rg, overflow: sg } : null, a.memoizedState = { dehydrated: b, treeContext: c, retryLane: 1073741824 }, c = Bg(18, null, null, 0), c.stateNode = b, c.return = a, a.child = c, xg = a, yg = null, true) : false;
          default:
            return false;
        }
      }
      function Dg(a) {
        return 0 !== (a.mode & 1) && 0 === (a.flags & 128);
      }
      function Eg(a) {
        if (I) {
          var b = yg;
          if (b) {
            var c = b;
            if (!Cg(a, b)) {
              if (Dg(a)) throw Error(p(418));
              b = Lf(c.nextSibling);
              var d = xg;
              b && Cg(a, b) ? Ag(d, c) : (a.flags = a.flags & -4097 | 2, I = false, xg = a);
            }
          } else {
            if (Dg(a)) throw Error(p(418));
            a.flags = a.flags & -4097 | 2;
            I = false;
            xg = a;
          }
        }
      }
      function Fg(a) {
        for (a = a.return; null !== a && 5 !== a.tag && 3 !== a.tag && 13 !== a.tag; ) a = a.return;
        xg = a;
      }
      function Gg(a) {
        if (a !== xg) return false;
        if (!I) return Fg(a), I = true, false;
        var b;
        (b = 3 !== a.tag) && !(b = 5 !== a.tag) && (b = a.type, b = "head" !== b && "body" !== b && !Ef(a.type, a.memoizedProps));
        if (b && (b = yg)) {
          if (Dg(a)) throw Hg(), Error(p(418));
          for (; b; ) Ag(a, b), b = Lf(b.nextSibling);
        }
        Fg(a);
        if (13 === a.tag) {
          a = a.memoizedState;
          a = null !== a ? a.dehydrated : null;
          if (!a) throw Error(p(317));
          a: {
            a = a.nextSibling;
            for (b = 0; a; ) {
              if (8 === a.nodeType) {
                var c = a.data;
                if ("/$" === c) {
                  if (0 === b) {
                    yg = Lf(a.nextSibling);
                    break a;
                  }
                  b--;
                } else "$" !== c && "$!" !== c && "$?" !== c || b++;
              }
              a = a.nextSibling;
            }
            yg = null;
          }
        } else yg = xg ? Lf(a.stateNode.nextSibling) : null;
        return true;
      }
      function Hg() {
        for (var a = yg; a; ) a = Lf(a.nextSibling);
      }
      function Ig() {
        yg = xg = null;
        I = false;
      }
      function Jg(a) {
        null === zg ? zg = [a] : zg.push(a);
      }
      var Kg = ua.ReactCurrentBatchConfig;
      function Lg(a, b, c) {
        a = c.ref;
        if (null !== a && "function" !== typeof a && "object" !== typeof a) {
          if (c._owner) {
            c = c._owner;
            if (c) {
              if (1 !== c.tag) throw Error(p(309));
              var d = c.stateNode;
            }
            if (!d) throw Error(p(147, a));
            var e = d, f = "" + a;
            if (null !== b && null !== b.ref && "function" === typeof b.ref && b.ref._stringRef === f) return b.ref;
            b = function(a2) {
              var b2 = e.refs;
              null === a2 ? delete b2[f] : b2[f] = a2;
            };
            b._stringRef = f;
            return b;
          }
          if ("string" !== typeof a) throw Error(p(284));
          if (!c._owner) throw Error(p(290, a));
        }
        return a;
      }
      function Mg(a, b) {
        a = Object.prototype.toString.call(b);
        throw Error(p(31, "[object Object]" === a ? "object with keys {" + Object.keys(b).join(", ") + "}" : a));
      }
      function Ng(a) {
        var b = a._init;
        return b(a._payload);
      }
      function Og(a) {
        function b(b2, c2) {
          if (a) {
            var d2 = b2.deletions;
            null === d2 ? (b2.deletions = [c2], b2.flags |= 16) : d2.push(c2);
          }
        }
        function c(c2, d2) {
          if (!a) return null;
          for (; null !== d2; ) b(c2, d2), d2 = d2.sibling;
          return null;
        }
        function d(a2, b2) {
          for (a2 = /* @__PURE__ */ new Map(); null !== b2; ) null !== b2.key ? a2.set(b2.key, b2) : a2.set(b2.index, b2), b2 = b2.sibling;
          return a2;
        }
        function e(a2, b2) {
          a2 = Pg(a2, b2);
          a2.index = 0;
          a2.sibling = null;
          return a2;
        }
        function f(b2, c2, d2) {
          b2.index = d2;
          if (!a) return b2.flags |= 1048576, c2;
          d2 = b2.alternate;
          if (null !== d2) return d2 = d2.index, d2 < c2 ? (b2.flags |= 2, c2) : d2;
          b2.flags |= 2;
          return c2;
        }
        function g(b2) {
          a && null === b2.alternate && (b2.flags |= 2);
          return b2;
        }
        function h(a2, b2, c2, d2) {
          if (null === b2 || 6 !== b2.tag) return b2 = Qg(c2, a2.mode, d2), b2.return = a2, b2;
          b2 = e(b2, c2);
          b2.return = a2;
          return b2;
        }
        function k(a2, b2, c2, d2) {
          var f2 = c2.type;
          if (f2 === ya) return m(a2, b2, c2.props.children, d2, c2.key);
          if (null !== b2 && (b2.elementType === f2 || "object" === typeof f2 && null !== f2 && f2.$$typeof === Ha && Ng(f2) === b2.type)) return d2 = e(b2, c2.props), d2.ref = Lg(a2, b2, c2), d2.return = a2, d2;
          d2 = Rg(c2.type, c2.key, c2.props, null, a2.mode, d2);
          d2.ref = Lg(a2, b2, c2);
          d2.return = a2;
          return d2;
        }
        function l(a2, b2, c2, d2) {
          if (null === b2 || 4 !== b2.tag || b2.stateNode.containerInfo !== c2.containerInfo || b2.stateNode.implementation !== c2.implementation) return b2 = Sg(c2, a2.mode, d2), b2.return = a2, b2;
          b2 = e(b2, c2.children || []);
          b2.return = a2;
          return b2;
        }
        function m(a2, b2, c2, d2, f2) {
          if (null === b2 || 7 !== b2.tag) return b2 = Tg(c2, a2.mode, d2, f2), b2.return = a2, b2;
          b2 = e(b2, c2);
          b2.return = a2;
          return b2;
        }
        function q(a2, b2, c2) {
          if ("string" === typeof b2 && "" !== b2 || "number" === typeof b2) return b2 = Qg("" + b2, a2.mode, c2), b2.return = a2, b2;
          if ("object" === typeof b2 && null !== b2) {
            switch (b2.$$typeof) {
              case va:
                return c2 = Rg(b2.type, b2.key, b2.props, null, a2.mode, c2), c2.ref = Lg(a2, null, b2), c2.return = a2, c2;
              case wa:
                return b2 = Sg(b2, a2.mode, c2), b2.return = a2, b2;
              case Ha:
                var d2 = b2._init;
                return q(a2, d2(b2._payload), c2);
            }
            if (eb(b2) || Ka(b2)) return b2 = Tg(b2, a2.mode, c2, null), b2.return = a2, b2;
            Mg(a2, b2);
          }
          return null;
        }
        function r(a2, b2, c2, d2) {
          var e2 = null !== b2 ? b2.key : null;
          if ("string" === typeof c2 && "" !== c2 || "number" === typeof c2) return null !== e2 ? null : h(a2, b2, "" + c2, d2);
          if ("object" === typeof c2 && null !== c2) {
            switch (c2.$$typeof) {
              case va:
                return c2.key === e2 ? k(a2, b2, c2, d2) : null;
              case wa:
                return c2.key === e2 ? l(a2, b2, c2, d2) : null;
              case Ha:
                return e2 = c2._init, r(
                  a2,
                  b2,
                  e2(c2._payload),
                  d2
                );
            }
            if (eb(c2) || Ka(c2)) return null !== e2 ? null : m(a2, b2, c2, d2, null);
            Mg(a2, c2);
          }
          return null;
        }
        function y(a2, b2, c2, d2, e2) {
          if ("string" === typeof d2 && "" !== d2 || "number" === typeof d2) return a2 = a2.get(c2) || null, h(b2, a2, "" + d2, e2);
          if ("object" === typeof d2 && null !== d2) {
            switch (d2.$$typeof) {
              case va:
                return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, k(b2, a2, d2, e2);
              case wa:
                return a2 = a2.get(null === d2.key ? c2 : d2.key) || null, l(b2, a2, d2, e2);
              case Ha:
                var f2 = d2._init;
                return y(a2, b2, c2, f2(d2._payload), e2);
            }
            if (eb(d2) || Ka(d2)) return a2 = a2.get(c2) || null, m(b2, a2, d2, e2, null);
            Mg(b2, d2);
          }
          return null;
        }
        function n(e2, g2, h2, k2) {
          for (var l2 = null, m2 = null, u = g2, w = g2 = 0, x = null; null !== u && w < h2.length; w++) {
            u.index > w ? (x = u, u = null) : x = u.sibling;
            var n2 = r(e2, u, h2[w], k2);
            if (null === n2) {
              null === u && (u = x);
              break;
            }
            a && u && null === n2.alternate && b(e2, u);
            g2 = f(n2, g2, w);
            null === m2 ? l2 = n2 : m2.sibling = n2;
            m2 = n2;
            u = x;
          }
          if (w === h2.length) return c(e2, u), I && tg(e2, w), l2;
          if (null === u) {
            for (; w < h2.length; w++) u = q(e2, h2[w], k2), null !== u && (g2 = f(u, g2, w), null === m2 ? l2 = u : m2.sibling = u, m2 = u);
            I && tg(e2, w);
            return l2;
          }
          for (u = d(e2, u); w < h2.length; w++) x = y(u, e2, w, h2[w], k2), null !== x && (a && null !== x.alternate && u.delete(null === x.key ? w : x.key), g2 = f(x, g2, w), null === m2 ? l2 = x : m2.sibling = x, m2 = x);
          a && u.forEach(function(a2) {
            return b(e2, a2);
          });
          I && tg(e2, w);
          return l2;
        }
        function t(e2, g2, h2, k2) {
          var l2 = Ka(h2);
          if ("function" !== typeof l2) throw Error(p(150));
          h2 = l2.call(h2);
          if (null == h2) throw Error(p(151));
          for (var u = l2 = null, m2 = g2, w = g2 = 0, x = null, n2 = h2.next(); null !== m2 && !n2.done; w++, n2 = h2.next()) {
            m2.index > w ? (x = m2, m2 = null) : x = m2.sibling;
            var t2 = r(e2, m2, n2.value, k2);
            if (null === t2) {
              null === m2 && (m2 = x);
              break;
            }
            a && m2 && null === t2.alternate && b(e2, m2);
            g2 = f(t2, g2, w);
            null === u ? l2 = t2 : u.sibling = t2;
            u = t2;
            m2 = x;
          }
          if (n2.done) return c(
            e2,
            m2
          ), I && tg(e2, w), l2;
          if (null === m2) {
            for (; !n2.done; w++, n2 = h2.next()) n2 = q(e2, n2.value, k2), null !== n2 && (g2 = f(n2, g2, w), null === u ? l2 = n2 : u.sibling = n2, u = n2);
            I && tg(e2, w);
            return l2;
          }
          for (m2 = d(e2, m2); !n2.done; w++, n2 = h2.next()) n2 = y(m2, e2, w, n2.value, k2), null !== n2 && (a && null !== n2.alternate && m2.delete(null === n2.key ? w : n2.key), g2 = f(n2, g2, w), null === u ? l2 = n2 : u.sibling = n2, u = n2);
          a && m2.forEach(function(a2) {
            return b(e2, a2);
          });
          I && tg(e2, w);
          return l2;
        }
        function J(a2, d2, f2, h2) {
          "object" === typeof f2 && null !== f2 && f2.type === ya && null === f2.key && (f2 = f2.props.children);
          if ("object" === typeof f2 && null !== f2) {
            switch (f2.$$typeof) {
              case va:
                a: {
                  for (var k2 = f2.key, l2 = d2; null !== l2; ) {
                    if (l2.key === k2) {
                      k2 = f2.type;
                      if (k2 === ya) {
                        if (7 === l2.tag) {
                          c(a2, l2.sibling);
                          d2 = e(l2, f2.props.children);
                          d2.return = a2;
                          a2 = d2;
                          break a;
                        }
                      } else if (l2.elementType === k2 || "object" === typeof k2 && null !== k2 && k2.$$typeof === Ha && Ng(k2) === l2.type) {
                        c(a2, l2.sibling);
                        d2 = e(l2, f2.props);
                        d2.ref = Lg(a2, l2, f2);
                        d2.return = a2;
                        a2 = d2;
                        break a;
                      }
                      c(a2, l2);
                      break;
                    } else b(a2, l2);
                    l2 = l2.sibling;
                  }
                  f2.type === ya ? (d2 = Tg(f2.props.children, a2.mode, h2, f2.key), d2.return = a2, a2 = d2) : (h2 = Rg(f2.type, f2.key, f2.props, null, a2.mode, h2), h2.ref = Lg(a2, d2, f2), h2.return = a2, a2 = h2);
                }
                return g(a2);
              case wa:
                a: {
                  for (l2 = f2.key; null !== d2; ) {
                    if (d2.key === l2) if (4 === d2.tag && d2.stateNode.containerInfo === f2.containerInfo && d2.stateNode.implementation === f2.implementation) {
                      c(a2, d2.sibling);
                      d2 = e(d2, f2.children || []);
                      d2.return = a2;
                      a2 = d2;
                      break a;
                    } else {
                      c(a2, d2);
                      break;
                    }
                    else b(a2, d2);
                    d2 = d2.sibling;
                  }
                  d2 = Sg(f2, a2.mode, h2);
                  d2.return = a2;
                  a2 = d2;
                }
                return g(a2);
              case Ha:
                return l2 = f2._init, J(a2, d2, l2(f2._payload), h2);
            }
            if (eb(f2)) return n(a2, d2, f2, h2);
            if (Ka(f2)) return t(a2, d2, f2, h2);
            Mg(a2, f2);
          }
          return "string" === typeof f2 && "" !== f2 || "number" === typeof f2 ? (f2 = "" + f2, null !== d2 && 6 === d2.tag ? (c(a2, d2.sibling), d2 = e(d2, f2), d2.return = a2, a2 = d2) : (c(a2, d2), d2 = Qg(f2, a2.mode, h2), d2.return = a2, a2 = d2), g(a2)) : c(a2, d2);
        }
        return J;
      }
      var Ug = Og(true);
      var Vg = Og(false);
      var Wg = Uf(null);
      var Xg = null;
      var Yg = null;
      var Zg = null;
      function $g() {
        Zg = Yg = Xg = null;
      }
      function ah(a) {
        var b = Wg.current;
        E(Wg);
        a._currentValue = b;
      }
      function bh(a, b, c) {
        for (; null !== a; ) {
          var d = a.alternate;
          (a.childLanes & b) !== b ? (a.childLanes |= b, null !== d && (d.childLanes |= b)) : null !== d && (d.childLanes & b) !== b && (d.childLanes |= b);
          if (a === c) break;
          a = a.return;
        }
      }
      function ch(a, b) {
        Xg = a;
        Zg = Yg = null;
        a = a.dependencies;
        null !== a && null !== a.firstContext && (0 !== (a.lanes & b) && (dh = true), a.firstContext = null);
      }
      function eh(a) {
        var b = a._currentValue;
        if (Zg !== a) if (a = { context: a, memoizedValue: b, next: null }, null === Yg) {
          if (null === Xg) throw Error(p(308));
          Yg = a;
          Xg.dependencies = { lanes: 0, firstContext: a };
        } else Yg = Yg.next = a;
        return b;
      }
      var fh = null;
      function gh(a) {
        null === fh ? fh = [a] : fh.push(a);
      }
      function hh(a, b, c, d) {
        var e = b.interleaved;
        null === e ? (c.next = c, gh(b)) : (c.next = e.next, e.next = c);
        b.interleaved = c;
        return ih(a, d);
      }
      function ih(a, b) {
        a.lanes |= b;
        var c = a.alternate;
        null !== c && (c.lanes |= b);
        c = a;
        for (a = a.return; null !== a; ) a.childLanes |= b, c = a.alternate, null !== c && (c.childLanes |= b), c = a, a = a.return;
        return 3 === c.tag ? c.stateNode : null;
      }
      var jh = false;
      function kh(a) {
        a.updateQueue = { baseState: a.memoizedState, firstBaseUpdate: null, lastBaseUpdate: null, shared: { pending: null, interleaved: null, lanes: 0 }, effects: null };
      }
      function lh(a, b) {
        a = a.updateQueue;
        b.updateQueue === a && (b.updateQueue = { baseState: a.baseState, firstBaseUpdate: a.firstBaseUpdate, lastBaseUpdate: a.lastBaseUpdate, shared: a.shared, effects: a.effects });
      }
      function mh(a, b) {
        return { eventTime: a, lane: b, tag: 0, payload: null, callback: null, next: null };
      }
      function nh(a, b, c) {
        var d = a.updateQueue;
        if (null === d) return null;
        d = d.shared;
        if (0 !== (K & 2)) {
          var e = d.pending;
          null === e ? b.next = b : (b.next = e.next, e.next = b);
          d.pending = b;
          return ih(a, c);
        }
        e = d.interleaved;
        null === e ? (b.next = b, gh(d)) : (b.next = e.next, e.next = b);
        d.interleaved = b;
        return ih(a, c);
      }
      function oh(a, b, c) {
        b = b.updateQueue;
        if (null !== b && (b = b.shared, 0 !== (c & 4194240))) {
          var d = b.lanes;
          d &= a.pendingLanes;
          c |= d;
          b.lanes = c;
          Cc(a, c);
        }
      }
      function ph(a, b) {
        var c = a.updateQueue, d = a.alternate;
        if (null !== d && (d = d.updateQueue, c === d)) {
          var e = null, f = null;
          c = c.firstBaseUpdate;
          if (null !== c) {
            do {
              var g = { eventTime: c.eventTime, lane: c.lane, tag: c.tag, payload: c.payload, callback: c.callback, next: null };
              null === f ? e = f = g : f = f.next = g;
              c = c.next;
            } while (null !== c);
            null === f ? e = f = b : f = f.next = b;
          } else e = f = b;
          c = { baseState: d.baseState, firstBaseUpdate: e, lastBaseUpdate: f, shared: d.shared, effects: d.effects };
          a.updateQueue = c;
          return;
        }
        a = c.lastBaseUpdate;
        null === a ? c.firstBaseUpdate = b : a.next = b;
        c.lastBaseUpdate = b;
      }
      function qh(a, b, c, d) {
        var e = a.updateQueue;
        jh = false;
        var f = e.firstBaseUpdate, g = e.lastBaseUpdate, h = e.shared.pending;
        if (null !== h) {
          e.shared.pending = null;
          var k = h, l = k.next;
          k.next = null;
          null === g ? f = l : g.next = l;
          g = k;
          var m = a.alternate;
          null !== m && (m = m.updateQueue, h = m.lastBaseUpdate, h !== g && (null === h ? m.firstBaseUpdate = l : h.next = l, m.lastBaseUpdate = k));
        }
        if (null !== f) {
          var q = e.baseState;
          g = 0;
          m = l = k = null;
          h = f;
          do {
            var r = h.lane, y = h.eventTime;
            if ((d & r) === r) {
              null !== m && (m = m.next = {
                eventTime: y,
                lane: 0,
                tag: h.tag,
                payload: h.payload,
                callback: h.callback,
                next: null
              });
              a: {
                var n = a, t = h;
                r = b;
                y = c;
                switch (t.tag) {
                  case 1:
                    n = t.payload;
                    if ("function" === typeof n) {
                      q = n.call(y, q, r);
                      break a;
                    }
                    q = n;
                    break a;
                  case 3:
                    n.flags = n.flags & -65537 | 128;
                  case 0:
                    n = t.payload;
                    r = "function" === typeof n ? n.call(y, q, r) : n;
                    if (null === r || void 0 === r) break a;
                    q = A2({}, q, r);
                    break a;
                  case 2:
                    jh = true;
                }
              }
              null !== h.callback && 0 !== h.lane && (a.flags |= 64, r = e.effects, null === r ? e.effects = [h] : r.push(h));
            } else y = { eventTime: y, lane: r, tag: h.tag, payload: h.payload, callback: h.callback, next: null }, null === m ? (l = m = y, k = q) : m = m.next = y, g |= r;
            h = h.next;
            if (null === h) if (h = e.shared.pending, null === h) break;
            else r = h, h = r.next, r.next = null, e.lastBaseUpdate = r, e.shared.pending = null;
          } while (1);
          null === m && (k = q);
          e.baseState = k;
          e.firstBaseUpdate = l;
          e.lastBaseUpdate = m;
          b = e.shared.interleaved;
          if (null !== b) {
            e = b;
            do
              g |= e.lane, e = e.next;
            while (e !== b);
          } else null === f && (e.shared.lanes = 0);
          rh |= g;
          a.lanes = g;
          a.memoizedState = q;
        }
      }
      function sh(a, b, c) {
        a = b.effects;
        b.effects = null;
        if (null !== a) for (b = 0; b < a.length; b++) {
          var d = a[b], e = d.callback;
          if (null !== e) {
            d.callback = null;
            d = c;
            if ("function" !== typeof e) throw Error(p(191, e));
            e.call(d);
          }
        }
      }
      var th = {};
      var uh = Uf(th);
      var vh = Uf(th);
      var wh = Uf(th);
      function xh(a) {
        if (a === th) throw Error(p(174));
        return a;
      }
      function yh(a, b) {
        G(wh, b);
        G(vh, a);
        G(uh, th);
        a = b.nodeType;
        switch (a) {
          case 9:
          case 11:
            b = (b = b.documentElement) ? b.namespaceURI : lb(null, "");
            break;
          default:
            a = 8 === a ? b.parentNode : b, b = a.namespaceURI || null, a = a.tagName, b = lb(b, a);
        }
        E(uh);
        G(uh, b);
      }
      function zh() {
        E(uh);
        E(vh);
        E(wh);
      }
      function Ah(a) {
        xh(wh.current);
        var b = xh(uh.current);
        var c = lb(b, a.type);
        b !== c && (G(vh, a), G(uh, c));
      }
      function Bh(a) {
        vh.current === a && (E(uh), E(vh));
      }
      var L = Uf(0);
      function Ch(a) {
        for (var b = a; null !== b; ) {
          if (13 === b.tag) {
            var c = b.memoizedState;
            if (null !== c && (c = c.dehydrated, null === c || "$?" === c.data || "$!" === c.data)) return b;
          } else if (19 === b.tag && void 0 !== b.memoizedProps.revealOrder) {
            if (0 !== (b.flags & 128)) return b;
          } else if (null !== b.child) {
            b.child.return = b;
            b = b.child;
            continue;
          }
          if (b === a) break;
          for (; null === b.sibling; ) {
            if (null === b.return || b.return === a) return null;
            b = b.return;
          }
          b.sibling.return = b.return;
          b = b.sibling;
        }
        return null;
      }
      var Dh = [];
      function Eh() {
        for (var a = 0; a < Dh.length; a++) Dh[a]._workInProgressVersionPrimary = null;
        Dh.length = 0;
      }
      var Fh = ua.ReactCurrentDispatcher;
      var Gh = ua.ReactCurrentBatchConfig;
      var Hh = 0;
      var M = null;
      var N = null;
      var O = null;
      var Ih = false;
      var Jh = false;
      var Kh = 0;
      var Lh = 0;
      function P() {
        throw Error(p(321));
      }
      function Mh(a, b) {
        if (null === b) return false;
        for (var c = 0; c < b.length && c < a.length; c++) if (!He(a[c], b[c])) return false;
        return true;
      }
      function Nh(a, b, c, d, e, f) {
        Hh = f;
        M = b;
        b.memoizedState = null;
        b.updateQueue = null;
        b.lanes = 0;
        Fh.current = null === a || null === a.memoizedState ? Oh : Ph;
        a = c(d, e);
        if (Jh) {
          f = 0;
          do {
            Jh = false;
            Kh = 0;
            if (25 <= f) throw Error(p(301));
            f += 1;
            O = N = null;
            b.updateQueue = null;
            Fh.current = Qh;
            a = c(d, e);
          } while (Jh);
        }
        Fh.current = Rh;
        b = null !== N && null !== N.next;
        Hh = 0;
        O = N = M = null;
        Ih = false;
        if (b) throw Error(p(300));
        return a;
      }
      function Sh() {
        var a = 0 !== Kh;
        Kh = 0;
        return a;
      }
      function Th() {
        var a = { memoizedState: null, baseState: null, baseQueue: null, queue: null, next: null };
        null === O ? M.memoizedState = O = a : O = O.next = a;
        return O;
      }
      function Uh() {
        if (null === N) {
          var a = M.alternate;
          a = null !== a ? a.memoizedState : null;
        } else a = N.next;
        var b = null === O ? M.memoizedState : O.next;
        if (null !== b) O = b, N = a;
        else {
          if (null === a) throw Error(p(310));
          N = a;
          a = { memoizedState: N.memoizedState, baseState: N.baseState, baseQueue: N.baseQueue, queue: N.queue, next: null };
          null === O ? M.memoizedState = O = a : O = O.next = a;
        }
        return O;
      }
      function Vh(a, b) {
        return "function" === typeof b ? b(a) : b;
      }
      function Wh(a) {
        var b = Uh(), c = b.queue;
        if (null === c) throw Error(p(311));
        c.lastRenderedReducer = a;
        var d = N, e = d.baseQueue, f = c.pending;
        if (null !== f) {
          if (null !== e) {
            var g = e.next;
            e.next = f.next;
            f.next = g;
          }
          d.baseQueue = e = f;
          c.pending = null;
        }
        if (null !== e) {
          f = e.next;
          d = d.baseState;
          var h = g = null, k = null, l = f;
          do {
            var m = l.lane;
            if ((Hh & m) === m) null !== k && (k = k.next = { lane: 0, action: l.action, hasEagerState: l.hasEagerState, eagerState: l.eagerState, next: null }), d = l.hasEagerState ? l.eagerState : a(d, l.action);
            else {
              var q = {
                lane: m,
                action: l.action,
                hasEagerState: l.hasEagerState,
                eagerState: l.eagerState,
                next: null
              };
              null === k ? (h = k = q, g = d) : k = k.next = q;
              M.lanes |= m;
              rh |= m;
            }
            l = l.next;
          } while (null !== l && l !== f);
          null === k ? g = d : k.next = h;
          He(d, b.memoizedState) || (dh = true);
          b.memoizedState = d;
          b.baseState = g;
          b.baseQueue = k;
          c.lastRenderedState = d;
        }
        a = c.interleaved;
        if (null !== a) {
          e = a;
          do
            f = e.lane, M.lanes |= f, rh |= f, e = e.next;
          while (e !== a);
        } else null === e && (c.lanes = 0);
        return [b.memoizedState, c.dispatch];
      }
      function Xh(a) {
        var b = Uh(), c = b.queue;
        if (null === c) throw Error(p(311));
        c.lastRenderedReducer = a;
        var d = c.dispatch, e = c.pending, f = b.memoizedState;
        if (null !== e) {
          c.pending = null;
          var g = e = e.next;
          do
            f = a(f, g.action), g = g.next;
          while (g !== e);
          He(f, b.memoizedState) || (dh = true);
          b.memoizedState = f;
          null === b.baseQueue && (b.baseState = f);
          c.lastRenderedState = f;
        }
        return [f, d];
      }
      function Yh() {
      }
      function Zh(a, b) {
        var c = M, d = Uh(), e = b(), f = !He(d.memoizedState, e);
        f && (d.memoizedState = e, dh = true);
        d = d.queue;
        $h(ai.bind(null, c, d, a), [a]);
        if (d.getSnapshot !== b || f || null !== O && O.memoizedState.tag & 1) {
          c.flags |= 2048;
          bi(9, ci.bind(null, c, d, e, b), void 0, null);
          if (null === Q) throw Error(p(349));
          0 !== (Hh & 30) || di(c, b, e);
        }
        return e;
      }
      function di(a, b, c) {
        a.flags |= 16384;
        a = { getSnapshot: b, value: c };
        b = M.updateQueue;
        null === b ? (b = { lastEffect: null, stores: null }, M.updateQueue = b, b.stores = [a]) : (c = b.stores, null === c ? b.stores = [a] : c.push(a));
      }
      function ci(a, b, c, d) {
        b.value = c;
        b.getSnapshot = d;
        ei(b) && fi(a);
      }
      function ai(a, b, c) {
        return c(function() {
          ei(b) && fi(a);
        });
      }
      function ei(a) {
        var b = a.getSnapshot;
        a = a.value;
        try {
          var c = b();
          return !He(a, c);
        } catch (d) {
          return true;
        }
      }
      function fi(a) {
        var b = ih(a, 1);
        null !== b && gi(b, a, 1, -1);
      }
      function hi(a) {
        var b = Th();
        "function" === typeof a && (a = a());
        b.memoizedState = b.baseState = a;
        a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: Vh, lastRenderedState: a };
        b.queue = a;
        a = a.dispatch = ii.bind(null, M, a);
        return [b.memoizedState, a];
      }
      function bi(a, b, c, d) {
        a = { tag: a, create: b, destroy: c, deps: d, next: null };
        b = M.updateQueue;
        null === b ? (b = { lastEffect: null, stores: null }, M.updateQueue = b, b.lastEffect = a.next = a) : (c = b.lastEffect, null === c ? b.lastEffect = a.next = a : (d = c.next, c.next = a, a.next = d, b.lastEffect = a));
        return a;
      }
      function ji() {
        return Uh().memoizedState;
      }
      function ki(a, b, c, d) {
        var e = Th();
        M.flags |= a;
        e.memoizedState = bi(1 | b, c, void 0, void 0 === d ? null : d);
      }
      function li(a, b, c, d) {
        var e = Uh();
        d = void 0 === d ? null : d;
        var f = void 0;
        if (null !== N) {
          var g = N.memoizedState;
          f = g.destroy;
          if (null !== d && Mh(d, g.deps)) {
            e.memoizedState = bi(b, c, f, d);
            return;
          }
        }
        M.flags |= a;
        e.memoizedState = bi(1 | b, c, f, d);
      }
      function mi(a, b) {
        return ki(8390656, 8, a, b);
      }
      function $h(a, b) {
        return li(2048, 8, a, b);
      }
      function ni(a, b) {
        return li(4, 2, a, b);
      }
      function oi(a, b) {
        return li(4, 4, a, b);
      }
      function pi(a, b) {
        if ("function" === typeof b) return a = a(), b(a), function() {
          b(null);
        };
        if (null !== b && void 0 !== b) return a = a(), b.current = a, function() {
          b.current = null;
        };
      }
      function qi(a, b, c) {
        c = null !== c && void 0 !== c ? c.concat([a]) : null;
        return li(4, 4, pi.bind(null, b, a), c);
      }
      function ri() {
      }
      function si(a, b) {
        var c = Uh();
        b = void 0 === b ? null : b;
        var d = c.memoizedState;
        if (null !== d && null !== b && Mh(b, d[1])) return d[0];
        c.memoizedState = [a, b];
        return a;
      }
      function ti(a, b) {
        var c = Uh();
        b = void 0 === b ? null : b;
        var d = c.memoizedState;
        if (null !== d && null !== b && Mh(b, d[1])) return d[0];
        a = a();
        c.memoizedState = [a, b];
        return a;
      }
      function ui(a, b, c) {
        if (0 === (Hh & 21)) return a.baseState && (a.baseState = false, dh = true), a.memoizedState = c;
        He(c, b) || (c = yc(), M.lanes |= c, rh |= c, a.baseState = true);
        return b;
      }
      function vi(a, b) {
        var c = C;
        C = 0 !== c && 4 > c ? c : 4;
        a(true);
        var d = Gh.transition;
        Gh.transition = {};
        try {
          a(false), b();
        } finally {
          C = c, Gh.transition = d;
        }
      }
      function wi() {
        return Uh().memoizedState;
      }
      function xi(a, b, c) {
        var d = yi(a);
        c = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
        if (zi(a)) Ai(b, c);
        else if (c = hh(a, b, c, d), null !== c) {
          var e = R();
          gi(c, a, d, e);
          Bi(c, b, d);
        }
      }
      function ii(a, b, c) {
        var d = yi(a), e = { lane: d, action: c, hasEagerState: false, eagerState: null, next: null };
        if (zi(a)) Ai(b, e);
        else {
          var f = a.alternate;
          if (0 === a.lanes && (null === f || 0 === f.lanes) && (f = b.lastRenderedReducer, null !== f)) try {
            var g = b.lastRenderedState, h = f(g, c);
            e.hasEagerState = true;
            e.eagerState = h;
            if (He(h, g)) {
              var k = b.interleaved;
              null === k ? (e.next = e, gh(b)) : (e.next = k.next, k.next = e);
              b.interleaved = e;
              return;
            }
          } catch (l) {
          } finally {
          }
          c = hh(a, b, e, d);
          null !== c && (e = R(), gi(c, a, d, e), Bi(c, b, d));
        }
      }
      function zi(a) {
        var b = a.alternate;
        return a === M || null !== b && b === M;
      }
      function Ai(a, b) {
        Jh = Ih = true;
        var c = a.pending;
        null === c ? b.next = b : (b.next = c.next, c.next = b);
        a.pending = b;
      }
      function Bi(a, b, c) {
        if (0 !== (c & 4194240)) {
          var d = b.lanes;
          d &= a.pendingLanes;
          c |= d;
          b.lanes = c;
          Cc(a, c);
        }
      }
      var Rh = { readContext: eh, useCallback: P, useContext: P, useEffect: P, useImperativeHandle: P, useInsertionEffect: P, useLayoutEffect: P, useMemo: P, useReducer: P, useRef: P, useState: P, useDebugValue: P, useDeferredValue: P, useTransition: P, useMutableSource: P, useSyncExternalStore: P, useId: P, unstable_isNewReconciler: false };
      var Oh = { readContext: eh, useCallback: function(a, b) {
        Th().memoizedState = [a, void 0 === b ? null : b];
        return a;
      }, useContext: eh, useEffect: mi, useImperativeHandle: function(a, b, c) {
        c = null !== c && void 0 !== c ? c.concat([a]) : null;
        return ki(
          4194308,
          4,
          pi.bind(null, b, a),
          c
        );
      }, useLayoutEffect: function(a, b) {
        return ki(4194308, 4, a, b);
      }, useInsertionEffect: function(a, b) {
        return ki(4, 2, a, b);
      }, useMemo: function(a, b) {
        var c = Th();
        b = void 0 === b ? null : b;
        a = a();
        c.memoizedState = [a, b];
        return a;
      }, useReducer: function(a, b, c) {
        var d = Th();
        b = void 0 !== c ? c(b) : b;
        d.memoizedState = d.baseState = b;
        a = { pending: null, interleaved: null, lanes: 0, dispatch: null, lastRenderedReducer: a, lastRenderedState: b };
        d.queue = a;
        a = a.dispatch = xi.bind(null, M, a);
        return [d.memoizedState, a];
      }, useRef: function(a) {
        var b = Th();
        a = { current: a };
        return b.memoizedState = a;
      }, useState: hi, useDebugValue: ri, useDeferredValue: function(a) {
        return Th().memoizedState = a;
      }, useTransition: function() {
        var a = hi(false), b = a[0];
        a = vi.bind(null, a[1]);
        Th().memoizedState = a;
        return [b, a];
      }, useMutableSource: function() {
      }, useSyncExternalStore: function(a, b, c) {
        var d = M, e = Th();
        if (I) {
          if (void 0 === c) throw Error(p(407));
          c = c();
        } else {
          c = b();
          if (null === Q) throw Error(p(349));
          0 !== (Hh & 30) || di(d, b, c);
        }
        e.memoizedState = c;
        var f = { value: c, getSnapshot: b };
        e.queue = f;
        mi(ai.bind(
          null,
          d,
          f,
          a
        ), [a]);
        d.flags |= 2048;
        bi(9, ci.bind(null, d, f, c, b), void 0, null);
        return c;
      }, useId: function() {
        var a = Th(), b = Q.identifierPrefix;
        if (I) {
          var c = sg;
          var d = rg;
          c = (d & ~(1 << 32 - oc(d) - 1)).toString(32) + c;
          b = ":" + b + "R" + c;
          c = Kh++;
          0 < c && (b += "H" + c.toString(32));
          b += ":";
        } else c = Lh++, b = ":" + b + "r" + c.toString(32) + ":";
        return a.memoizedState = b;
      }, unstable_isNewReconciler: false };
      var Ph = {
        readContext: eh,
        useCallback: si,
        useContext: eh,
        useEffect: $h,
        useImperativeHandle: qi,
        useInsertionEffect: ni,
        useLayoutEffect: oi,
        useMemo: ti,
        useReducer: Wh,
        useRef: ji,
        useState: function() {
          return Wh(Vh);
        },
        useDebugValue: ri,
        useDeferredValue: function(a) {
          var b = Uh();
          return ui(b, N.memoizedState, a);
        },
        useTransition: function() {
          var a = Wh(Vh)[0], b = Uh().memoizedState;
          return [a, b];
        },
        useMutableSource: Yh,
        useSyncExternalStore: Zh,
        useId: wi,
        unstable_isNewReconciler: false
      };
      var Qh = { readContext: eh, useCallback: si, useContext: eh, useEffect: $h, useImperativeHandle: qi, useInsertionEffect: ni, useLayoutEffect: oi, useMemo: ti, useReducer: Xh, useRef: ji, useState: function() {
        return Xh(Vh);
      }, useDebugValue: ri, useDeferredValue: function(a) {
        var b = Uh();
        return null === N ? b.memoizedState = a : ui(b, N.memoizedState, a);
      }, useTransition: function() {
        var a = Xh(Vh)[0], b = Uh().memoizedState;
        return [a, b];
      }, useMutableSource: Yh, useSyncExternalStore: Zh, useId: wi, unstable_isNewReconciler: false };
      function Ci(a, b) {
        if (a && a.defaultProps) {
          b = A2({}, b);
          a = a.defaultProps;
          for (var c in a) void 0 === b[c] && (b[c] = a[c]);
          return b;
        }
        return b;
      }
      function Di(a, b, c, d) {
        b = a.memoizedState;
        c = c(d, b);
        c = null === c || void 0 === c ? b : A2({}, b, c);
        a.memoizedState = c;
        0 === a.lanes && (a.updateQueue.baseState = c);
      }
      var Ei = { isMounted: function(a) {
        return (a = a._reactInternals) ? Vb(a) === a : false;
      }, enqueueSetState: function(a, b, c) {
        a = a._reactInternals;
        var d = R(), e = yi(a), f = mh(d, e);
        f.payload = b;
        void 0 !== c && null !== c && (f.callback = c);
        b = nh(a, f, e);
        null !== b && (gi(b, a, e, d), oh(b, a, e));
      }, enqueueReplaceState: function(a, b, c) {
        a = a._reactInternals;
        var d = R(), e = yi(a), f = mh(d, e);
        f.tag = 1;
        f.payload = b;
        void 0 !== c && null !== c && (f.callback = c);
        b = nh(a, f, e);
        null !== b && (gi(b, a, e, d), oh(b, a, e));
      }, enqueueForceUpdate: function(a, b) {
        a = a._reactInternals;
        var c = R(), d = yi(a), e = mh(c, d);
        e.tag = 2;
        void 0 !== b && null !== b && (e.callback = b);
        b = nh(a, e, d);
        null !== b && (gi(b, a, d, c), oh(b, a, d));
      } };
      function Fi(a, b, c, d, e, f, g) {
        a = a.stateNode;
        return "function" === typeof a.shouldComponentUpdate ? a.shouldComponentUpdate(d, f, g) : b.prototype && b.prototype.isPureReactComponent ? !Ie(c, d) || !Ie(e, f) : true;
      }
      function Gi(a, b, c) {
        var d = false, e = Vf;
        var f = b.contextType;
        "object" === typeof f && null !== f ? f = eh(f) : (e = Zf(b) ? Xf : H.current, d = b.contextTypes, f = (d = null !== d && void 0 !== d) ? Yf(a, e) : Vf);
        b = new b(c, f);
        a.memoizedState = null !== b.state && void 0 !== b.state ? b.state : null;
        b.updater = Ei;
        a.stateNode = b;
        b._reactInternals = a;
        d && (a = a.stateNode, a.__reactInternalMemoizedUnmaskedChildContext = e, a.__reactInternalMemoizedMaskedChildContext = f);
        return b;
      }
      function Hi(a, b, c, d) {
        a = b.state;
        "function" === typeof b.componentWillReceiveProps && b.componentWillReceiveProps(c, d);
        "function" === typeof b.UNSAFE_componentWillReceiveProps && b.UNSAFE_componentWillReceiveProps(c, d);
        b.state !== a && Ei.enqueueReplaceState(b, b.state, null);
      }
      function Ii(a, b, c, d) {
        var e = a.stateNode;
        e.props = c;
        e.state = a.memoizedState;
        e.refs = {};
        kh(a);
        var f = b.contextType;
        "object" === typeof f && null !== f ? e.context = eh(f) : (f = Zf(b) ? Xf : H.current, e.context = Yf(a, f));
        e.state = a.memoizedState;
        f = b.getDerivedStateFromProps;
        "function" === typeof f && (Di(a, b, f, c), e.state = a.memoizedState);
        "function" === typeof b.getDerivedStateFromProps || "function" === typeof e.getSnapshotBeforeUpdate || "function" !== typeof e.UNSAFE_componentWillMount && "function" !== typeof e.componentWillMount || (b = e.state, "function" === typeof e.componentWillMount && e.componentWillMount(), "function" === typeof e.UNSAFE_componentWillMount && e.UNSAFE_componentWillMount(), b !== e.state && Ei.enqueueReplaceState(e, e.state, null), qh(a, c, e, d), e.state = a.memoizedState);
        "function" === typeof e.componentDidMount && (a.flags |= 4194308);
      }
      function Ji(a, b) {
        try {
          var c = "", d = b;
          do
            c += Pa(d), d = d.return;
          while (d);
          var e = c;
        } catch (f) {
          e = "\nError generating stack: " + f.message + "\n" + f.stack;
        }
        return { value: a, source: b, stack: e, digest: null };
      }
      function Ki(a, b, c) {
        return { value: a, source: null, stack: null != c ? c : null, digest: null != b ? b : null };
      }
      function Li(a, b) {
        try {
          console.error(b.value);
        } catch (c) {
          setTimeout(function() {
            throw c;
          });
        }
      }
      var Mi = "function" === typeof WeakMap ? WeakMap : Map;
      function Ni(a, b, c) {
        c = mh(-1, c);
        c.tag = 3;
        c.payload = { element: null };
        var d = b.value;
        c.callback = function() {
          Oi || (Oi = true, Pi = d);
          Li(a, b);
        };
        return c;
      }
      function Qi(a, b, c) {
        c = mh(-1, c);
        c.tag = 3;
        var d = a.type.getDerivedStateFromError;
        if ("function" === typeof d) {
          var e = b.value;
          c.payload = function() {
            return d(e);
          };
          c.callback = function() {
            Li(a, b);
          };
        }
        var f = a.stateNode;
        null !== f && "function" === typeof f.componentDidCatch && (c.callback = function() {
          Li(a, b);
          "function" !== typeof d && (null === Ri ? Ri = /* @__PURE__ */ new Set([this]) : Ri.add(this));
          var c2 = b.stack;
          this.componentDidCatch(b.value, { componentStack: null !== c2 ? c2 : "" });
        });
        return c;
      }
      function Si(a, b, c) {
        var d = a.pingCache;
        if (null === d) {
          d = a.pingCache = new Mi();
          var e = /* @__PURE__ */ new Set();
          d.set(b, e);
        } else e = d.get(b), void 0 === e && (e = /* @__PURE__ */ new Set(), d.set(b, e));
        e.has(c) || (e.add(c), a = Ti.bind(null, a, b, c), b.then(a, a));
      }
      function Ui(a) {
        do {
          var b;
          if (b = 13 === a.tag) b = a.memoizedState, b = null !== b ? null !== b.dehydrated ? true : false : true;
          if (b) return a;
          a = a.return;
        } while (null !== a);
        return null;
      }
      function Vi(a, b, c, d, e) {
        if (0 === (a.mode & 1)) return a === b ? a.flags |= 65536 : (a.flags |= 128, c.flags |= 131072, c.flags &= -52805, 1 === c.tag && (null === c.alternate ? c.tag = 17 : (b = mh(-1, 1), b.tag = 2, nh(c, b, 1))), c.lanes |= 1), a;
        a.flags |= 65536;
        a.lanes = e;
        return a;
      }
      var Wi = ua.ReactCurrentOwner;
      var dh = false;
      function Xi(a, b, c, d) {
        b.child = null === a ? Vg(b, null, c, d) : Ug(b, a.child, c, d);
      }
      function Yi(a, b, c, d, e) {
        c = c.render;
        var f = b.ref;
        ch(b, e);
        d = Nh(a, b, c, d, f, e);
        c = Sh();
        if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e, Zi(a, b, e);
        I && c && vg(b);
        b.flags |= 1;
        Xi(a, b, d, e);
        return b.child;
      }
      function $i(a, b, c, d, e) {
        if (null === a) {
          var f = c.type;
          if ("function" === typeof f && !aj(f) && void 0 === f.defaultProps && null === c.compare && void 0 === c.defaultProps) return b.tag = 15, b.type = f, bj(a, b, f, d, e);
          a = Rg(c.type, null, d, b, b.mode, e);
          a.ref = b.ref;
          a.return = b;
          return b.child = a;
        }
        f = a.child;
        if (0 === (a.lanes & e)) {
          var g = f.memoizedProps;
          c = c.compare;
          c = null !== c ? c : Ie;
          if (c(g, d) && a.ref === b.ref) return Zi(a, b, e);
        }
        b.flags |= 1;
        a = Pg(f, d);
        a.ref = b.ref;
        a.return = b;
        return b.child = a;
      }
      function bj(a, b, c, d, e) {
        if (null !== a) {
          var f = a.memoizedProps;
          if (Ie(f, d) && a.ref === b.ref) if (dh = false, b.pendingProps = d = f, 0 !== (a.lanes & e)) 0 !== (a.flags & 131072) && (dh = true);
          else return b.lanes = a.lanes, Zi(a, b, e);
        }
        return cj(a, b, c, d, e);
      }
      function dj(a, b, c) {
        var d = b.pendingProps, e = d.children, f = null !== a ? a.memoizedState : null;
        if ("hidden" === d.mode) if (0 === (b.mode & 1)) b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null }, G(ej, fj), fj |= c;
        else {
          if (0 === (c & 1073741824)) return a = null !== f ? f.baseLanes | c : c, b.lanes = b.childLanes = 1073741824, b.memoizedState = { baseLanes: a, cachePool: null, transitions: null }, b.updateQueue = null, G(ej, fj), fj |= a, null;
          b.memoizedState = { baseLanes: 0, cachePool: null, transitions: null };
          d = null !== f ? f.baseLanes : c;
          G(ej, fj);
          fj |= d;
        }
        else null !== f ? (d = f.baseLanes | c, b.memoizedState = null) : d = c, G(ej, fj), fj |= d;
        Xi(a, b, e, c);
        return b.child;
      }
      function gj(a, b) {
        var c = b.ref;
        if (null === a && null !== c || null !== a && a.ref !== c) b.flags |= 512, b.flags |= 2097152;
      }
      function cj(a, b, c, d, e) {
        var f = Zf(c) ? Xf : H.current;
        f = Yf(b, f);
        ch(b, e);
        c = Nh(a, b, c, d, f, e);
        d = Sh();
        if (null !== a && !dh) return b.updateQueue = a.updateQueue, b.flags &= -2053, a.lanes &= ~e, Zi(a, b, e);
        I && d && vg(b);
        b.flags |= 1;
        Xi(a, b, c, e);
        return b.child;
      }
      function hj(a, b, c, d, e) {
        if (Zf(c)) {
          var f = true;
          cg(b);
        } else f = false;
        ch(b, e);
        if (null === b.stateNode) ij(a, b), Gi(b, c, d), Ii(b, c, d, e), d = true;
        else if (null === a) {
          var g = b.stateNode, h = b.memoizedProps;
          g.props = h;
          var k = g.context, l = c.contextType;
          "object" === typeof l && null !== l ? l = eh(l) : (l = Zf(c) ? Xf : H.current, l = Yf(b, l));
          var m = c.getDerivedStateFromProps, q = "function" === typeof m || "function" === typeof g.getSnapshotBeforeUpdate;
          q || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h !== d || k !== l) && Hi(b, g, d, l);
          jh = false;
          var r = b.memoizedState;
          g.state = r;
          qh(b, d, g, e);
          k = b.memoizedState;
          h !== d || r !== k || Wf.current || jh ? ("function" === typeof m && (Di(b, c, m, d), k = b.memoizedState), (h = jh || Fi(b, c, h, d, r, k, l)) ? (q || "function" !== typeof g.UNSAFE_componentWillMount && "function" !== typeof g.componentWillMount || ("function" === typeof g.componentWillMount && g.componentWillMount(), "function" === typeof g.UNSAFE_componentWillMount && g.UNSAFE_componentWillMount()), "function" === typeof g.componentDidMount && (b.flags |= 4194308)) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), b.memoizedProps = d, b.memoizedState = k), g.props = d, g.state = k, g.context = l, d = h) : ("function" === typeof g.componentDidMount && (b.flags |= 4194308), d = false);
        } else {
          g = b.stateNode;
          lh(a, b);
          h = b.memoizedProps;
          l = b.type === b.elementType ? h : Ci(b.type, h);
          g.props = l;
          q = b.pendingProps;
          r = g.context;
          k = c.contextType;
          "object" === typeof k && null !== k ? k = eh(k) : (k = Zf(c) ? Xf : H.current, k = Yf(b, k));
          var y = c.getDerivedStateFromProps;
          (m = "function" === typeof y || "function" === typeof g.getSnapshotBeforeUpdate) || "function" !== typeof g.UNSAFE_componentWillReceiveProps && "function" !== typeof g.componentWillReceiveProps || (h !== q || r !== k) && Hi(b, g, d, k);
          jh = false;
          r = b.memoizedState;
          g.state = r;
          qh(b, d, g, e);
          var n = b.memoizedState;
          h !== q || r !== n || Wf.current || jh ? ("function" === typeof y && (Di(b, c, y, d), n = b.memoizedState), (l = jh || Fi(b, c, l, d, r, n, k) || false) ? (m || "function" !== typeof g.UNSAFE_componentWillUpdate && "function" !== typeof g.componentWillUpdate || ("function" === typeof g.componentWillUpdate && g.componentWillUpdate(d, n, k), "function" === typeof g.UNSAFE_componentWillUpdate && g.UNSAFE_componentWillUpdate(d, n, k)), "function" === typeof g.componentDidUpdate && (b.flags |= 4), "function" === typeof g.getSnapshotBeforeUpdate && (b.flags |= 1024)) : ("function" !== typeof g.componentDidUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 1024), b.memoizedProps = d, b.memoizedState = n), g.props = d, g.state = n, g.context = k, d = l) : ("function" !== typeof g.componentDidUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 4), "function" !== typeof g.getSnapshotBeforeUpdate || h === a.memoizedProps && r === a.memoizedState || (b.flags |= 1024), d = false);
        }
        return jj(a, b, c, d, f, e);
      }
      function jj(a, b, c, d, e, f) {
        gj(a, b);
        var g = 0 !== (b.flags & 128);
        if (!d && !g) return e && dg(b, c, false), Zi(a, b, f);
        d = b.stateNode;
        Wi.current = b;
        var h = g && "function" !== typeof c.getDerivedStateFromError ? null : d.render();
        b.flags |= 1;
        null !== a && g ? (b.child = Ug(b, a.child, null, f), b.child = Ug(b, null, h, f)) : Xi(a, b, h, f);
        b.memoizedState = d.state;
        e && dg(b, c, true);
        return b.child;
      }
      function kj(a) {
        var b = a.stateNode;
        b.pendingContext ? ag(a, b.pendingContext, b.pendingContext !== b.context) : b.context && ag(a, b.context, false);
        yh(a, b.containerInfo);
      }
      function lj(a, b, c, d, e) {
        Ig();
        Jg(e);
        b.flags |= 256;
        Xi(a, b, c, d);
        return b.child;
      }
      var mj = { dehydrated: null, treeContext: null, retryLane: 0 };
      function nj(a) {
        return { baseLanes: a, cachePool: null, transitions: null };
      }
      function oj(a, b, c) {
        var d = b.pendingProps, e = L.current, f = false, g = 0 !== (b.flags & 128), h;
        (h = g) || (h = null !== a && null === a.memoizedState ? false : 0 !== (e & 2));
        if (h) f = true, b.flags &= -129;
        else if (null === a || null !== a.memoizedState) e |= 1;
        G(L, e & 1);
        if (null === a) {
          Eg(b);
          a = b.memoizedState;
          if (null !== a && (a = a.dehydrated, null !== a)) return 0 === (b.mode & 1) ? b.lanes = 1 : "$!" === a.data ? b.lanes = 8 : b.lanes = 1073741824, null;
          g = d.children;
          a = d.fallback;
          return f ? (d = b.mode, f = b.child, g = { mode: "hidden", children: g }, 0 === (d & 1) && null !== f ? (f.childLanes = 0, f.pendingProps = g) : f = pj(g, d, 0, null), a = Tg(a, d, c, null), f.return = b, a.return = b, f.sibling = a, b.child = f, b.child.memoizedState = nj(c), b.memoizedState = mj, a) : qj(b, g);
        }
        e = a.memoizedState;
        if (null !== e && (h = e.dehydrated, null !== h)) return rj(a, b, g, d, h, e, c);
        if (f) {
          f = d.fallback;
          g = b.mode;
          e = a.child;
          h = e.sibling;
          var k = { mode: "hidden", children: d.children };
          0 === (g & 1) && b.child !== e ? (d = b.child, d.childLanes = 0, d.pendingProps = k, b.deletions = null) : (d = Pg(e, k), d.subtreeFlags = e.subtreeFlags & 14680064);
          null !== h ? f = Pg(h, f) : (f = Tg(f, g, c, null), f.flags |= 2);
          f.return = b;
          d.return = b;
          d.sibling = f;
          b.child = d;
          d = f;
          f = b.child;
          g = a.child.memoizedState;
          g = null === g ? nj(c) : { baseLanes: g.baseLanes | c, cachePool: null, transitions: g.transitions };
          f.memoizedState = g;
          f.childLanes = a.childLanes & ~c;
          b.memoizedState = mj;
          return d;
        }
        f = a.child;
        a = f.sibling;
        d = Pg(f, { mode: "visible", children: d.children });
        0 === (b.mode & 1) && (d.lanes = c);
        d.return = b;
        d.sibling = null;
        null !== a && (c = b.deletions, null === c ? (b.deletions = [a], b.flags |= 16) : c.push(a));
        b.child = d;
        b.memoizedState = null;
        return d;
      }
      function qj(a, b) {
        b = pj({ mode: "visible", children: b }, a.mode, 0, null);
        b.return = a;
        return a.child = b;
      }
      function sj(a, b, c, d) {
        null !== d && Jg(d);
        Ug(b, a.child, null, c);
        a = qj(b, b.pendingProps.children);
        a.flags |= 2;
        b.memoizedState = null;
        return a;
      }
      function rj(a, b, c, d, e, f, g) {
        if (c) {
          if (b.flags & 256) return b.flags &= -257, d = Ki(Error(p(422))), sj(a, b, g, d);
          if (null !== b.memoizedState) return b.child = a.child, b.flags |= 128, null;
          f = d.fallback;
          e = b.mode;
          d = pj({ mode: "visible", children: d.children }, e, 0, null);
          f = Tg(f, e, g, null);
          f.flags |= 2;
          d.return = b;
          f.return = b;
          d.sibling = f;
          b.child = d;
          0 !== (b.mode & 1) && Ug(b, a.child, null, g);
          b.child.memoizedState = nj(g);
          b.memoizedState = mj;
          return f;
        }
        if (0 === (b.mode & 1)) return sj(a, b, g, null);
        if ("$!" === e.data) {
          d = e.nextSibling && e.nextSibling.dataset;
          if (d) var h = d.dgst;
          d = h;
          f = Error(p(419));
          d = Ki(f, d, void 0);
          return sj(a, b, g, d);
        }
        h = 0 !== (g & a.childLanes);
        if (dh || h) {
          d = Q;
          if (null !== d) {
            switch (g & -g) {
              case 4:
                e = 2;
                break;
              case 16:
                e = 8;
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
                e = 32;
                break;
              case 536870912:
                e = 268435456;
                break;
              default:
                e = 0;
            }
            e = 0 !== (e & (d.suspendedLanes | g)) ? 0 : e;
            0 !== e && e !== f.retryLane && (f.retryLane = e, ih(a, e), gi(d, a, e, -1));
          }
          tj();
          d = Ki(Error(p(421)));
          return sj(a, b, g, d);
        }
        if ("$?" === e.data) return b.flags |= 128, b.child = a.child, b = uj.bind(null, a), e._reactRetry = b, null;
        a = f.treeContext;
        yg = Lf(e.nextSibling);
        xg = b;
        I = true;
        zg = null;
        null !== a && (og[pg++] = rg, og[pg++] = sg, og[pg++] = qg, rg = a.id, sg = a.overflow, qg = b);
        b = qj(b, d.children);
        b.flags |= 4096;
        return b;
      }
      function vj(a, b, c) {
        a.lanes |= b;
        var d = a.alternate;
        null !== d && (d.lanes |= b);
        bh(a.return, b, c);
      }
      function wj(a, b, c, d, e) {
        var f = a.memoizedState;
        null === f ? a.memoizedState = { isBackwards: b, rendering: null, renderingStartTime: 0, last: d, tail: c, tailMode: e } : (f.isBackwards = b, f.rendering = null, f.renderingStartTime = 0, f.last = d, f.tail = c, f.tailMode = e);
      }
      function xj(a, b, c) {
        var d = b.pendingProps, e = d.revealOrder, f = d.tail;
        Xi(a, b, d.children, c);
        d = L.current;
        if (0 !== (d & 2)) d = d & 1 | 2, b.flags |= 128;
        else {
          if (null !== a && 0 !== (a.flags & 128)) a: for (a = b.child; null !== a; ) {
            if (13 === a.tag) null !== a.memoizedState && vj(a, c, b);
            else if (19 === a.tag) vj(a, c, b);
            else if (null !== a.child) {
              a.child.return = a;
              a = a.child;
              continue;
            }
            if (a === b) break a;
            for (; null === a.sibling; ) {
              if (null === a.return || a.return === b) break a;
              a = a.return;
            }
            a.sibling.return = a.return;
            a = a.sibling;
          }
          d &= 1;
        }
        G(L, d);
        if (0 === (b.mode & 1)) b.memoizedState = null;
        else switch (e) {
          case "forwards":
            c = b.child;
            for (e = null; null !== c; ) a = c.alternate, null !== a && null === Ch(a) && (e = c), c = c.sibling;
            c = e;
            null === c ? (e = b.child, b.child = null) : (e = c.sibling, c.sibling = null);
            wj(b, false, e, c, f);
            break;
          case "backwards":
            c = null;
            e = b.child;
            for (b.child = null; null !== e; ) {
              a = e.alternate;
              if (null !== a && null === Ch(a)) {
                b.child = e;
                break;
              }
              a = e.sibling;
              e.sibling = c;
              c = e;
              e = a;
            }
            wj(b, true, c, null, f);
            break;
          case "together":
            wj(b, false, null, null, void 0);
            break;
          default:
            b.memoizedState = null;
        }
        return b.child;
      }
      function ij(a, b) {
        0 === (b.mode & 1) && null !== a && (a.alternate = null, b.alternate = null, b.flags |= 2);
      }
      function Zi(a, b, c) {
        null !== a && (b.dependencies = a.dependencies);
        rh |= b.lanes;
        if (0 === (c & b.childLanes)) return null;
        if (null !== a && b.child !== a.child) throw Error(p(153));
        if (null !== b.child) {
          a = b.child;
          c = Pg(a, a.pendingProps);
          b.child = c;
          for (c.return = b; null !== a.sibling; ) a = a.sibling, c = c.sibling = Pg(a, a.pendingProps), c.return = b;
          c.sibling = null;
        }
        return b.child;
      }
      function yj(a, b, c) {
        switch (b.tag) {
          case 3:
            kj(b);
            Ig();
            break;
          case 5:
            Ah(b);
            break;
          case 1:
            Zf(b.type) && cg(b);
            break;
          case 4:
            yh(b, b.stateNode.containerInfo);
            break;
          case 10:
            var d = b.type._context, e = b.memoizedProps.value;
            G(Wg, d._currentValue);
            d._currentValue = e;
            break;
          case 13:
            d = b.memoizedState;
            if (null !== d) {
              if (null !== d.dehydrated) return G(L, L.current & 1), b.flags |= 128, null;
              if (0 !== (c & b.child.childLanes)) return oj(a, b, c);
              G(L, L.current & 1);
              a = Zi(a, b, c);
              return null !== a ? a.sibling : null;
            }
            G(L, L.current & 1);
            break;
          case 19:
            d = 0 !== (c & b.childLanes);
            if (0 !== (a.flags & 128)) {
              if (d) return xj(a, b, c);
              b.flags |= 128;
            }
            e = b.memoizedState;
            null !== e && (e.rendering = null, e.tail = null, e.lastEffect = null);
            G(L, L.current);
            if (d) break;
            else return null;
          case 22:
          case 23:
            return b.lanes = 0, dj(a, b, c);
        }
        return Zi(a, b, c);
      }
      var zj;
      var Aj;
      var Bj;
      var Cj;
      zj = function(a, b) {
        for (var c = b.child; null !== c; ) {
          if (5 === c.tag || 6 === c.tag) a.appendChild(c.stateNode);
          else if (4 !== c.tag && null !== c.child) {
            c.child.return = c;
            c = c.child;
            continue;
          }
          if (c === b) break;
          for (; null === c.sibling; ) {
            if (null === c.return || c.return === b) return;
            c = c.return;
          }
          c.sibling.return = c.return;
          c = c.sibling;
        }
      };
      Aj = function() {
      };
      Bj = function(a, b, c, d) {
        var e = a.memoizedProps;
        if (e !== d) {
          a = b.stateNode;
          xh(uh.current);
          var f = null;
          switch (c) {
            case "input":
              e = Ya(a, e);
              d = Ya(a, d);
              f = [];
              break;
            case "select":
              e = A2({}, e, { value: void 0 });
              d = A2({}, d, { value: void 0 });
              f = [];
              break;
            case "textarea":
              e = gb(a, e);
              d = gb(a, d);
              f = [];
              break;
            default:
              "function" !== typeof e.onClick && "function" === typeof d.onClick && (a.onclick = Bf);
          }
          ub(c, d);
          var g;
          c = null;
          for (l in e) if (!d.hasOwnProperty(l) && e.hasOwnProperty(l) && null != e[l]) if ("style" === l) {
            var h = e[l];
            for (g in h) h.hasOwnProperty(g) && (c || (c = {}), c[g] = "");
          } else "dangerouslySetInnerHTML" !== l && "children" !== l && "suppressContentEditableWarning" !== l && "suppressHydrationWarning" !== l && "autoFocus" !== l && (ea.hasOwnProperty(l) ? f || (f = []) : (f = f || []).push(l, null));
          for (l in d) {
            var k = d[l];
            h = null != e ? e[l] : void 0;
            if (d.hasOwnProperty(l) && k !== h && (null != k || null != h)) if ("style" === l) if (h) {
              for (g in h) !h.hasOwnProperty(g) || k && k.hasOwnProperty(g) || (c || (c = {}), c[g] = "");
              for (g in k) k.hasOwnProperty(g) && h[g] !== k[g] && (c || (c = {}), c[g] = k[g]);
            } else c || (f || (f = []), f.push(
              l,
              c
            )), c = k;
            else "dangerouslySetInnerHTML" === l ? (k = k ? k.__html : void 0, h = h ? h.__html : void 0, null != k && h !== k && (f = f || []).push(l, k)) : "children" === l ? "string" !== typeof k && "number" !== typeof k || (f = f || []).push(l, "" + k) : "suppressContentEditableWarning" !== l && "suppressHydrationWarning" !== l && (ea.hasOwnProperty(l) ? (null != k && "onScroll" === l && D("scroll", a), f || h === k || (f = [])) : (f = f || []).push(l, k));
          }
          c && (f = f || []).push("style", c);
          var l = f;
          if (b.updateQueue = l) b.flags |= 4;
        }
      };
      Cj = function(a, b, c, d) {
        c !== d && (b.flags |= 4);
      };
      function Dj(a, b) {
        if (!I) switch (a.tailMode) {
          case "hidden":
            b = a.tail;
            for (var c = null; null !== b; ) null !== b.alternate && (c = b), b = b.sibling;
            null === c ? a.tail = null : c.sibling = null;
            break;
          case "collapsed":
            c = a.tail;
            for (var d = null; null !== c; ) null !== c.alternate && (d = c), c = c.sibling;
            null === d ? b || null === a.tail ? a.tail = null : a.tail.sibling = null : d.sibling = null;
        }
      }
      function S2(a) {
        var b = null !== a.alternate && a.alternate.child === a.child, c = 0, d = 0;
        if (b) for (var e = a.child; null !== e; ) c |= e.lanes | e.childLanes, d |= e.subtreeFlags & 14680064, d |= e.flags & 14680064, e.return = a, e = e.sibling;
        else for (e = a.child; null !== e; ) c |= e.lanes | e.childLanes, d |= e.subtreeFlags, d |= e.flags, e.return = a, e = e.sibling;
        a.subtreeFlags |= d;
        a.childLanes = c;
        return b;
      }
      function Ej(a, b, c) {
        var d = b.pendingProps;
        wg(b);
        switch (b.tag) {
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
            return S2(b), null;
          case 1:
            return Zf(b.type) && $f(), S2(b), null;
          case 3:
            d = b.stateNode;
            zh();
            E(Wf);
            E(H);
            Eh();
            d.pendingContext && (d.context = d.pendingContext, d.pendingContext = null);
            if (null === a || null === a.child) Gg(b) ? b.flags |= 4 : null === a || a.memoizedState.isDehydrated && 0 === (b.flags & 256) || (b.flags |= 1024, null !== zg && (Fj(zg), zg = null));
            Aj(a, b);
            S2(b);
            return null;
          case 5:
            Bh(b);
            var e = xh(wh.current);
            c = b.type;
            if (null !== a && null != b.stateNode) Bj(a, b, c, d, e), a.ref !== b.ref && (b.flags |= 512, b.flags |= 2097152);
            else {
              if (!d) {
                if (null === b.stateNode) throw Error(p(166));
                S2(b);
                return null;
              }
              a = xh(uh.current);
              if (Gg(b)) {
                d = b.stateNode;
                c = b.type;
                var f = b.memoizedProps;
                d[Of] = b;
                d[Pf] = f;
                a = 0 !== (b.mode & 1);
                switch (c) {
                  case "dialog":
                    D("cancel", d);
                    D("close", d);
                    break;
                  case "iframe":
                  case "object":
                  case "embed":
                    D("load", d);
                    break;
                  case "video":
                  case "audio":
                    for (e = 0; e < lf.length; e++) D(lf[e], d);
                    break;
                  case "source":
                    D("error", d);
                    break;
                  case "img":
                  case "image":
                  case "link":
                    D(
                      "error",
                      d
                    );
                    D("load", d);
                    break;
                  case "details":
                    D("toggle", d);
                    break;
                  case "input":
                    Za(d, f);
                    D("invalid", d);
                    break;
                  case "select":
                    d._wrapperState = { wasMultiple: !!f.multiple };
                    D("invalid", d);
                    break;
                  case "textarea":
                    hb(d, f), D("invalid", d);
                }
                ub(c, f);
                e = null;
                for (var g in f) if (f.hasOwnProperty(g)) {
                  var h = f[g];
                  "children" === g ? "string" === typeof h ? d.textContent !== h && (true !== f.suppressHydrationWarning && Af(d.textContent, h, a), e = ["children", h]) : "number" === typeof h && d.textContent !== "" + h && (true !== f.suppressHydrationWarning && Af(
                    d.textContent,
                    h,
                    a
                  ), e = ["children", "" + h]) : ea.hasOwnProperty(g) && null != h && "onScroll" === g && D("scroll", d);
                }
                switch (c) {
                  case "input":
                    Va(d);
                    db(d, f, true);
                    break;
                  case "textarea":
                    Va(d);
                    jb(d);
                    break;
                  case "select":
                  case "option":
                    break;
                  default:
                    "function" === typeof f.onClick && (d.onclick = Bf);
                }
                d = e;
                b.updateQueue = d;
                null !== d && (b.flags |= 4);
              } else {
                g = 9 === e.nodeType ? e : e.ownerDocument;
                "http://www.w3.org/1999/xhtml" === a && (a = kb(c));
                "http://www.w3.org/1999/xhtml" === a ? "script" === c ? (a = g.createElement("div"), a.innerHTML = "<script><\/script>", a = a.removeChild(a.firstChild)) : "string" === typeof d.is ? a = g.createElement(c, { is: d.is }) : (a = g.createElement(c), "select" === c && (g = a, d.multiple ? g.multiple = true : d.size && (g.size = d.size))) : a = g.createElementNS(a, c);
                a[Of] = b;
                a[Pf] = d;
                zj(a, b, false, false);
                b.stateNode = a;
                a: {
                  g = vb(c, d);
                  switch (c) {
                    case "dialog":
                      D("cancel", a);
                      D("close", a);
                      e = d;
                      break;
                    case "iframe":
                    case "object":
                    case "embed":
                      D("load", a);
                      e = d;
                      break;
                    case "video":
                    case "audio":
                      for (e = 0; e < lf.length; e++) D(lf[e], a);
                      e = d;
                      break;
                    case "source":
                      D("error", a);
                      e = d;
                      break;
                    case "img":
                    case "image":
                    case "link":
                      D(
                        "error",
                        a
                      );
                      D("load", a);
                      e = d;
                      break;
                    case "details":
                      D("toggle", a);
                      e = d;
                      break;
                    case "input":
                      Za(a, d);
                      e = Ya(a, d);
                      D("invalid", a);
                      break;
                    case "option":
                      e = d;
                      break;
                    case "select":
                      a._wrapperState = { wasMultiple: !!d.multiple };
                      e = A2({}, d, { value: void 0 });
                      D("invalid", a);
                      break;
                    case "textarea":
                      hb(a, d);
                      e = gb(a, d);
                      D("invalid", a);
                      break;
                    default:
                      e = d;
                  }
                  ub(c, e);
                  h = e;
                  for (f in h) if (h.hasOwnProperty(f)) {
                    var k = h[f];
                    "style" === f ? sb(a, k) : "dangerouslySetInnerHTML" === f ? (k = k ? k.__html : void 0, null != k && nb(a, k)) : "children" === f ? "string" === typeof k ? ("textarea" !== c || "" !== k) && ob(a, k) : "number" === typeof k && ob(a, "" + k) : "suppressContentEditableWarning" !== f && "suppressHydrationWarning" !== f && "autoFocus" !== f && (ea.hasOwnProperty(f) ? null != k && "onScroll" === f && D("scroll", a) : null != k && ta(a, f, k, g));
                  }
                  switch (c) {
                    case "input":
                      Va(a);
                      db(a, d, false);
                      break;
                    case "textarea":
                      Va(a);
                      jb(a);
                      break;
                    case "option":
                      null != d.value && a.setAttribute("value", "" + Sa(d.value));
                      break;
                    case "select":
                      a.multiple = !!d.multiple;
                      f = d.value;
                      null != f ? fb(a, !!d.multiple, f, false) : null != d.defaultValue && fb(
                        a,
                        !!d.multiple,
                        d.defaultValue,
                        true
                      );
                      break;
                    default:
                      "function" === typeof e.onClick && (a.onclick = Bf);
                  }
                  switch (c) {
                    case "button":
                    case "input":
                    case "select":
                    case "textarea":
                      d = !!d.autoFocus;
                      break a;
                    case "img":
                      d = true;
                      break a;
                    default:
                      d = false;
                  }
                }
                d && (b.flags |= 4);
              }
              null !== b.ref && (b.flags |= 512, b.flags |= 2097152);
            }
            S2(b);
            return null;
          case 6:
            if (a && null != b.stateNode) Cj(a, b, a.memoizedProps, d);
            else {
              if ("string" !== typeof d && null === b.stateNode) throw Error(p(166));
              c = xh(wh.current);
              xh(uh.current);
              if (Gg(b)) {
                d = b.stateNode;
                c = b.memoizedProps;
                d[Of] = b;
                if (f = d.nodeValue !== c) {
                  if (a = xg, null !== a) switch (a.tag) {
                    case 3:
                      Af(d.nodeValue, c, 0 !== (a.mode & 1));
                      break;
                    case 5:
                      true !== a.memoizedProps.suppressHydrationWarning && Af(d.nodeValue, c, 0 !== (a.mode & 1));
                  }
                }
                f && (b.flags |= 4);
              } else d = (9 === c.nodeType ? c : c.ownerDocument).createTextNode(d), d[Of] = b, b.stateNode = d;
            }
            S2(b);
            return null;
          case 13:
            E(L);
            d = b.memoizedState;
            if (null === a || null !== a.memoizedState && null !== a.memoizedState.dehydrated) {
              if (I && null !== yg && 0 !== (b.mode & 1) && 0 === (b.flags & 128)) Hg(), Ig(), b.flags |= 98560, f = false;
              else if (f = Gg(b), null !== d && null !== d.dehydrated) {
                if (null === a) {
                  if (!f) throw Error(p(318));
                  f = b.memoizedState;
                  f = null !== f ? f.dehydrated : null;
                  if (!f) throw Error(p(317));
                  f[Of] = b;
                } else Ig(), 0 === (b.flags & 128) && (b.memoizedState = null), b.flags |= 4;
                S2(b);
                f = false;
              } else null !== zg && (Fj(zg), zg = null), f = true;
              if (!f) return b.flags & 65536 ? b : null;
            }
            if (0 !== (b.flags & 128)) return b.lanes = c, b;
            d = null !== d;
            d !== (null !== a && null !== a.memoizedState) && d && (b.child.flags |= 8192, 0 !== (b.mode & 1) && (null === a || 0 !== (L.current & 1) ? 0 === T && (T = 3) : tj()));
            null !== b.updateQueue && (b.flags |= 4);
            S2(b);
            return null;
          case 4:
            return zh(), Aj(a, b), null === a && sf(b.stateNode.containerInfo), S2(b), null;
          case 10:
            return ah(b.type._context), S2(b), null;
          case 17:
            return Zf(b.type) && $f(), S2(b), null;
          case 19:
            E(L);
            f = b.memoizedState;
            if (null === f) return S2(b), null;
            d = 0 !== (b.flags & 128);
            g = f.rendering;
            if (null === g) if (d) Dj(f, false);
            else {
              if (0 !== T || null !== a && 0 !== (a.flags & 128)) for (a = b.child; null !== a; ) {
                g = Ch(a);
                if (null !== g) {
                  b.flags |= 128;
                  Dj(f, false);
                  d = g.updateQueue;
                  null !== d && (b.updateQueue = d, b.flags |= 4);
                  b.subtreeFlags = 0;
                  d = c;
                  for (c = b.child; null !== c; ) f = c, a = d, f.flags &= 14680066, g = f.alternate, null === g ? (f.childLanes = 0, f.lanes = a, f.child = null, f.subtreeFlags = 0, f.memoizedProps = null, f.memoizedState = null, f.updateQueue = null, f.dependencies = null, f.stateNode = null) : (f.childLanes = g.childLanes, f.lanes = g.lanes, f.child = g.child, f.subtreeFlags = 0, f.deletions = null, f.memoizedProps = g.memoizedProps, f.memoizedState = g.memoizedState, f.updateQueue = g.updateQueue, f.type = g.type, a = g.dependencies, f.dependencies = null === a ? null : { lanes: a.lanes, firstContext: a.firstContext }), c = c.sibling;
                  G(L, L.current & 1 | 2);
                  return b.child;
                }
                a = a.sibling;
              }
              null !== f.tail && B() > Gj && (b.flags |= 128, d = true, Dj(f, false), b.lanes = 4194304);
            }
            else {
              if (!d) if (a = Ch(g), null !== a) {
                if (b.flags |= 128, d = true, c = a.updateQueue, null !== c && (b.updateQueue = c, b.flags |= 4), Dj(f, true), null === f.tail && "hidden" === f.tailMode && !g.alternate && !I) return S2(b), null;
              } else 2 * B() - f.renderingStartTime > Gj && 1073741824 !== c && (b.flags |= 128, d = true, Dj(f, false), b.lanes = 4194304);
              f.isBackwards ? (g.sibling = b.child, b.child = g) : (c = f.last, null !== c ? c.sibling = g : b.child = g, f.last = g);
            }
            if (null !== f.tail) return b = f.tail, f.rendering = b, f.tail = b.sibling, f.renderingStartTime = B(), b.sibling = null, c = L.current, G(L, d ? c & 1 | 2 : c & 1), b;
            S2(b);
            return null;
          case 22:
          case 23:
            return Hj(), d = null !== b.memoizedState, null !== a && null !== a.memoizedState !== d && (b.flags |= 8192), d && 0 !== (b.mode & 1) ? 0 !== (fj & 1073741824) && (S2(b), b.subtreeFlags & 6 && (b.flags |= 8192)) : S2(b), null;
          case 24:
            return null;
          case 25:
            return null;
        }
        throw Error(p(156, b.tag));
      }
      function Ij(a, b) {
        wg(b);
        switch (b.tag) {
          case 1:
            return Zf(b.type) && $f(), a = b.flags, a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
          case 3:
            return zh(), E(Wf), E(H), Eh(), a = b.flags, 0 !== (a & 65536) && 0 === (a & 128) ? (b.flags = a & -65537 | 128, b) : null;
          case 5:
            return Bh(b), null;
          case 13:
            E(L);
            a = b.memoizedState;
            if (null !== a && null !== a.dehydrated) {
              if (null === b.alternate) throw Error(p(340));
              Ig();
            }
            a = b.flags;
            return a & 65536 ? (b.flags = a & -65537 | 128, b) : null;
          case 19:
            return E(L), null;
          case 4:
            return zh(), null;
          case 10:
            return ah(b.type._context), null;
          case 22:
          case 23:
            return Hj(), null;
          case 24:
            return null;
          default:
            return null;
        }
      }
      var Jj = false;
      var U = false;
      var Kj = "function" === typeof WeakSet ? WeakSet : Set;
      var V = null;
      function Lj(a, b) {
        var c = a.ref;
        if (null !== c) if ("function" === typeof c) try {
          c(null);
        } catch (d) {
          W(a, b, d);
        }
        else c.current = null;
      }
      function Mj(a, b, c) {
        try {
          c();
        } catch (d) {
          W(a, b, d);
        }
      }
      var Nj = false;
      function Oj(a, b) {
        Cf = dd;
        a = Me();
        if (Ne(a)) {
          if ("selectionStart" in a) var c = { start: a.selectionStart, end: a.selectionEnd };
          else a: {
            c = (c = a.ownerDocument) && c.defaultView || window;
            var d = c.getSelection && c.getSelection();
            if (d && 0 !== d.rangeCount) {
              c = d.anchorNode;
              var e = d.anchorOffset, f = d.focusNode;
              d = d.focusOffset;
              try {
                c.nodeType, f.nodeType;
              } catch (F) {
                c = null;
                break a;
              }
              var g = 0, h = -1, k = -1, l = 0, m = 0, q = a, r = null;
              b: for (; ; ) {
                for (var y; ; ) {
                  q !== c || 0 !== e && 3 !== q.nodeType || (h = g + e);
                  q !== f || 0 !== d && 3 !== q.nodeType || (k = g + d);
                  3 === q.nodeType && (g += q.nodeValue.length);
                  if (null === (y = q.firstChild)) break;
                  r = q;
                  q = y;
                }
                for (; ; ) {
                  if (q === a) break b;
                  r === c && ++l === e && (h = g);
                  r === f && ++m === d && (k = g);
                  if (null !== (y = q.nextSibling)) break;
                  q = r;
                  r = q.parentNode;
                }
                q = y;
              }
              c = -1 === h || -1 === k ? null : { start: h, end: k };
            } else c = null;
          }
          c = c || { start: 0, end: 0 };
        } else c = null;
        Df = { focusedElem: a, selectionRange: c };
        dd = false;
        for (V = b; null !== V; ) if (b = V, a = b.child, 0 !== (b.subtreeFlags & 1028) && null !== a) a.return = b, V = a;
        else for (; null !== V; ) {
          b = V;
          try {
            var n = b.alternate;
            if (0 !== (b.flags & 1024)) switch (b.tag) {
              case 0:
              case 11:
              case 15:
                break;
              case 1:
                if (null !== n) {
                  var t = n.memoizedProps, J = n.memoizedState, x = b.stateNode, w = x.getSnapshotBeforeUpdate(b.elementType === b.type ? t : Ci(b.type, t), J);
                  x.__reactInternalSnapshotBeforeUpdate = w;
                }
                break;
              case 3:
                var u = b.stateNode.containerInfo;
                1 === u.nodeType ? u.textContent = "" : 9 === u.nodeType && u.documentElement && u.removeChild(u.documentElement);
                break;
              case 5:
              case 6:
              case 4:
              case 17:
                break;
              default:
                throw Error(p(163));
            }
          } catch (F) {
            W(b, b.return, F);
          }
          a = b.sibling;
          if (null !== a) {
            a.return = b.return;
            V = a;
            break;
          }
          V = b.return;
        }
        n = Nj;
        Nj = false;
        return n;
      }
      function Pj(a, b, c) {
        var d = b.updateQueue;
        d = null !== d ? d.lastEffect : null;
        if (null !== d) {
          var e = d = d.next;
          do {
            if ((e.tag & a) === a) {
              var f = e.destroy;
              e.destroy = void 0;
              void 0 !== f && Mj(b, c, f);
            }
            e = e.next;
          } while (e !== d);
        }
      }
      function Qj(a, b) {
        b = b.updateQueue;
        b = null !== b ? b.lastEffect : null;
        if (null !== b) {
          var c = b = b.next;
          do {
            if ((c.tag & a) === a) {
              var d = c.create;
              c.destroy = d();
            }
            c = c.next;
          } while (c !== b);
        }
      }
      function Rj(a) {
        var b = a.ref;
        if (null !== b) {
          var c = a.stateNode;
          switch (a.tag) {
            case 5:
              a = c;
              break;
            default:
              a = c;
          }
          "function" === typeof b ? b(a) : b.current = a;
        }
      }
      function Sj(a) {
        var b = a.alternate;
        null !== b && (a.alternate = null, Sj(b));
        a.child = null;
        a.deletions = null;
        a.sibling = null;
        5 === a.tag && (b = a.stateNode, null !== b && (delete b[Of], delete b[Pf], delete b[of], delete b[Qf], delete b[Rf]));
        a.stateNode = null;
        a.return = null;
        a.dependencies = null;
        a.memoizedProps = null;
        a.memoizedState = null;
        a.pendingProps = null;
        a.stateNode = null;
        a.updateQueue = null;
      }
      function Tj(a) {
        return 5 === a.tag || 3 === a.tag || 4 === a.tag;
      }
      function Uj(a) {
        a: for (; ; ) {
          for (; null === a.sibling; ) {
            if (null === a.return || Tj(a.return)) return null;
            a = a.return;
          }
          a.sibling.return = a.return;
          for (a = a.sibling; 5 !== a.tag && 6 !== a.tag && 18 !== a.tag; ) {
            if (a.flags & 2) continue a;
            if (null === a.child || 4 === a.tag) continue a;
            else a.child.return = a, a = a.child;
          }
          if (!(a.flags & 2)) return a.stateNode;
        }
      }
      function Vj(a, b, c) {
        var d = a.tag;
        if (5 === d || 6 === d) a = a.stateNode, b ? 8 === c.nodeType ? c.parentNode.insertBefore(a, b) : c.insertBefore(a, b) : (8 === c.nodeType ? (b = c.parentNode, b.insertBefore(a, c)) : (b = c, b.appendChild(a)), c = c._reactRootContainer, null !== c && void 0 !== c || null !== b.onclick || (b.onclick = Bf));
        else if (4 !== d && (a = a.child, null !== a)) for (Vj(a, b, c), a = a.sibling; null !== a; ) Vj(a, b, c), a = a.sibling;
      }
      function Wj(a, b, c) {
        var d = a.tag;
        if (5 === d || 6 === d) a = a.stateNode, b ? c.insertBefore(a, b) : c.appendChild(a);
        else if (4 !== d && (a = a.child, null !== a)) for (Wj(a, b, c), a = a.sibling; null !== a; ) Wj(a, b, c), a = a.sibling;
      }
      var X = null;
      var Xj = false;
      function Yj(a, b, c) {
        for (c = c.child; null !== c; ) Zj(a, b, c), c = c.sibling;
      }
      function Zj(a, b, c) {
        if (lc && "function" === typeof lc.onCommitFiberUnmount) try {
          lc.onCommitFiberUnmount(kc, c);
        } catch (h) {
        }
        switch (c.tag) {
          case 5:
            U || Lj(c, b);
          case 6:
            var d = X, e = Xj;
            X = null;
            Yj(a, b, c);
            X = d;
            Xj = e;
            null !== X && (Xj ? (a = X, c = c.stateNode, 8 === a.nodeType ? a.parentNode.removeChild(c) : a.removeChild(c)) : X.removeChild(c.stateNode));
            break;
          case 18:
            null !== X && (Xj ? (a = X, c = c.stateNode, 8 === a.nodeType ? Kf(a.parentNode, c) : 1 === a.nodeType && Kf(a, c), bd(a)) : Kf(X, c.stateNode));
            break;
          case 4:
            d = X;
            e = Xj;
            X = c.stateNode.containerInfo;
            Xj = true;
            Yj(a, b, c);
            X = d;
            Xj = e;
            break;
          case 0:
          case 11:
          case 14:
          case 15:
            if (!U && (d = c.updateQueue, null !== d && (d = d.lastEffect, null !== d))) {
              e = d = d.next;
              do {
                var f = e, g = f.destroy;
                f = f.tag;
                void 0 !== g && (0 !== (f & 2) ? Mj(c, b, g) : 0 !== (f & 4) && Mj(c, b, g));
                e = e.next;
              } while (e !== d);
            }
            Yj(a, b, c);
            break;
          case 1:
            if (!U && (Lj(c, b), d = c.stateNode, "function" === typeof d.componentWillUnmount)) try {
              d.props = c.memoizedProps, d.state = c.memoizedState, d.componentWillUnmount();
            } catch (h) {
              W(c, b, h);
            }
            Yj(a, b, c);
            break;
          case 21:
            Yj(a, b, c);
            break;
          case 22:
            c.mode & 1 ? (U = (d = U) || null !== c.memoizedState, Yj(a, b, c), U = d) : Yj(a, b, c);
            break;
          default:
            Yj(a, b, c);
        }
      }
      function ak(a) {
        var b = a.updateQueue;
        if (null !== b) {
          a.updateQueue = null;
          var c = a.stateNode;
          null === c && (c = a.stateNode = new Kj());
          b.forEach(function(b2) {
            var d = bk.bind(null, a, b2);
            c.has(b2) || (c.add(b2), b2.then(d, d));
          });
        }
      }
      function ck(a, b) {
        var c = b.deletions;
        if (null !== c) for (var d = 0; d < c.length; d++) {
          var e = c[d];
          try {
            var f = a, g = b, h = g;
            a: for (; null !== h; ) {
              switch (h.tag) {
                case 5:
                  X = h.stateNode;
                  Xj = false;
                  break a;
                case 3:
                  X = h.stateNode.containerInfo;
                  Xj = true;
                  break a;
                case 4:
                  X = h.stateNode.containerInfo;
                  Xj = true;
                  break a;
              }
              h = h.return;
            }
            if (null === X) throw Error(p(160));
            Zj(f, g, e);
            X = null;
            Xj = false;
            var k = e.alternate;
            null !== k && (k.return = null);
            e.return = null;
          } catch (l) {
            W(e, b, l);
          }
        }
        if (b.subtreeFlags & 12854) for (b = b.child; null !== b; ) dk(b, a), b = b.sibling;
      }
      function dk(a, b) {
        var c = a.alternate, d = a.flags;
        switch (a.tag) {
          case 0:
          case 11:
          case 14:
          case 15:
            ck(b, a);
            ek(a);
            if (d & 4) {
              try {
                Pj(3, a, a.return), Qj(3, a);
              } catch (t) {
                W(a, a.return, t);
              }
              try {
                Pj(5, a, a.return);
              } catch (t) {
                W(a, a.return, t);
              }
            }
            break;
          case 1:
            ck(b, a);
            ek(a);
            d & 512 && null !== c && Lj(c, c.return);
            break;
          case 5:
            ck(b, a);
            ek(a);
            d & 512 && null !== c && Lj(c, c.return);
            if (a.flags & 32) {
              var e = a.stateNode;
              try {
                ob(e, "");
              } catch (t) {
                W(a, a.return, t);
              }
            }
            if (d & 4 && (e = a.stateNode, null != e)) {
              var f = a.memoizedProps, g = null !== c ? c.memoizedProps : f, h = a.type, k = a.updateQueue;
              a.updateQueue = null;
              if (null !== k) try {
                "input" === h && "radio" === f.type && null != f.name && ab(e, f);
                vb(h, g);
                var l = vb(h, f);
                for (g = 0; g < k.length; g += 2) {
                  var m = k[g], q = k[g + 1];
                  "style" === m ? sb(e, q) : "dangerouslySetInnerHTML" === m ? nb(e, q) : "children" === m ? ob(e, q) : ta(e, m, q, l);
                }
                switch (h) {
                  case "input":
                    bb(e, f);
                    break;
                  case "textarea":
                    ib(e, f);
                    break;
                  case "select":
                    var r = e._wrapperState.wasMultiple;
                    e._wrapperState.wasMultiple = !!f.multiple;
                    var y = f.value;
                    null != y ? fb(e, !!f.multiple, y, false) : r !== !!f.multiple && (null != f.defaultValue ? fb(
                      e,
                      !!f.multiple,
                      f.defaultValue,
                      true
                    ) : fb(e, !!f.multiple, f.multiple ? [] : "", false));
                }
                e[Pf] = f;
              } catch (t) {
                W(a, a.return, t);
              }
            }
            break;
          case 6:
            ck(b, a);
            ek(a);
            if (d & 4) {
              if (null === a.stateNode) throw Error(p(162));
              e = a.stateNode;
              f = a.memoizedProps;
              try {
                e.nodeValue = f;
              } catch (t) {
                W(a, a.return, t);
              }
            }
            break;
          case 3:
            ck(b, a);
            ek(a);
            if (d & 4 && null !== c && c.memoizedState.isDehydrated) try {
              bd(b.containerInfo);
            } catch (t) {
              W(a, a.return, t);
            }
            break;
          case 4:
            ck(b, a);
            ek(a);
            break;
          case 13:
            ck(b, a);
            ek(a);
            e = a.child;
            e.flags & 8192 && (f = null !== e.memoizedState, e.stateNode.isHidden = f, !f || null !== e.alternate && null !== e.alternate.memoizedState || (fk = B()));
            d & 4 && ak(a);
            break;
          case 22:
            m = null !== c && null !== c.memoizedState;
            a.mode & 1 ? (U = (l = U) || m, ck(b, a), U = l) : ck(b, a);
            ek(a);
            if (d & 8192) {
              l = null !== a.memoizedState;
              if ((a.stateNode.isHidden = l) && !m && 0 !== (a.mode & 1)) for (V = a, m = a.child; null !== m; ) {
                for (q = V = m; null !== V; ) {
                  r = V;
                  y = r.child;
                  switch (r.tag) {
                    case 0:
                    case 11:
                    case 14:
                    case 15:
                      Pj(4, r, r.return);
                      break;
                    case 1:
                      Lj(r, r.return);
                      var n = r.stateNode;
                      if ("function" === typeof n.componentWillUnmount) {
                        d = r;
                        c = r.return;
                        try {
                          b = d, n.props = b.memoizedProps, n.state = b.memoizedState, n.componentWillUnmount();
                        } catch (t) {
                          W(d, c, t);
                        }
                      }
                      break;
                    case 5:
                      Lj(r, r.return);
                      break;
                    case 22:
                      if (null !== r.memoizedState) {
                        gk(q);
                        continue;
                      }
                  }
                  null !== y ? (y.return = r, V = y) : gk(q);
                }
                m = m.sibling;
              }
              a: for (m = null, q = a; ; ) {
                if (5 === q.tag) {
                  if (null === m) {
                    m = q;
                    try {
                      e = q.stateNode, l ? (f = e.style, "function" === typeof f.setProperty ? f.setProperty("display", "none", "important") : f.display = "none") : (h = q.stateNode, k = q.memoizedProps.style, g = void 0 !== k && null !== k && k.hasOwnProperty("display") ? k.display : null, h.style.display = rb("display", g));
                    } catch (t) {
                      W(a, a.return, t);
                    }
                  }
                } else if (6 === q.tag) {
                  if (null === m) try {
                    q.stateNode.nodeValue = l ? "" : q.memoizedProps;
                  } catch (t) {
                    W(a, a.return, t);
                  }
                } else if ((22 !== q.tag && 23 !== q.tag || null === q.memoizedState || q === a) && null !== q.child) {
                  q.child.return = q;
                  q = q.child;
                  continue;
                }
                if (q === a) break a;
                for (; null === q.sibling; ) {
                  if (null === q.return || q.return === a) break a;
                  m === q && (m = null);
                  q = q.return;
                }
                m === q && (m = null);
                q.sibling.return = q.return;
                q = q.sibling;
              }
            }
            break;
          case 19:
            ck(b, a);
            ek(a);
            d & 4 && ak(a);
            break;
          case 21:
            break;
          default:
            ck(
              b,
              a
            ), ek(a);
        }
      }
      function ek(a) {
        var b = a.flags;
        if (b & 2) {
          try {
            a: {
              for (var c = a.return; null !== c; ) {
                if (Tj(c)) {
                  var d = c;
                  break a;
                }
                c = c.return;
              }
              throw Error(p(160));
            }
            switch (d.tag) {
              case 5:
                var e = d.stateNode;
                d.flags & 32 && (ob(e, ""), d.flags &= -33);
                var f = Uj(a);
                Wj(a, f, e);
                break;
              case 3:
              case 4:
                var g = d.stateNode.containerInfo, h = Uj(a);
                Vj(a, h, g);
                break;
              default:
                throw Error(p(161));
            }
          } catch (k) {
            W(a, a.return, k);
          }
          a.flags &= -3;
        }
        b & 4096 && (a.flags &= -4097);
      }
      function hk(a, b, c) {
        V = a;
        ik(a, b, c);
      }
      function ik(a, b, c) {
        for (var d = 0 !== (a.mode & 1); null !== V; ) {
          var e = V, f = e.child;
          if (22 === e.tag && d) {
            var g = null !== e.memoizedState || Jj;
            if (!g) {
              var h = e.alternate, k = null !== h && null !== h.memoizedState || U;
              h = Jj;
              var l = U;
              Jj = g;
              if ((U = k) && !l) for (V = e; null !== V; ) g = V, k = g.child, 22 === g.tag && null !== g.memoizedState ? jk(e) : null !== k ? (k.return = g, V = k) : jk(e);
              for (; null !== f; ) V = f, ik(f, b, c), f = f.sibling;
              V = e;
              Jj = h;
              U = l;
            }
            kk(a, b, c);
          } else 0 !== (e.subtreeFlags & 8772) && null !== f ? (f.return = e, V = f) : kk(a, b, c);
        }
      }
      function kk(a) {
        for (; null !== V; ) {
          var b = V;
          if (0 !== (b.flags & 8772)) {
            var c = b.alternate;
            try {
              if (0 !== (b.flags & 8772)) switch (b.tag) {
                case 0:
                case 11:
                case 15:
                  U || Qj(5, b);
                  break;
                case 1:
                  var d = b.stateNode;
                  if (b.flags & 4 && !U) if (null === c) d.componentDidMount();
                  else {
                    var e = b.elementType === b.type ? c.memoizedProps : Ci(b.type, c.memoizedProps);
                    d.componentDidUpdate(e, c.memoizedState, d.__reactInternalSnapshotBeforeUpdate);
                  }
                  var f = b.updateQueue;
                  null !== f && sh(b, f, d);
                  break;
                case 3:
                  var g = b.updateQueue;
                  if (null !== g) {
                    c = null;
                    if (null !== b.child) switch (b.child.tag) {
                      case 5:
                        c = b.child.stateNode;
                        break;
                      case 1:
                        c = b.child.stateNode;
                    }
                    sh(b, g, c);
                  }
                  break;
                case 5:
                  var h = b.stateNode;
                  if (null === c && b.flags & 4) {
                    c = h;
                    var k = b.memoizedProps;
                    switch (b.type) {
                      case "button":
                      case "input":
                      case "select":
                      case "textarea":
                        k.autoFocus && c.focus();
                        break;
                      case "img":
                        k.src && (c.src = k.src);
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
                  if (null === b.memoizedState) {
                    var l = b.alternate;
                    if (null !== l) {
                      var m = l.memoizedState;
                      if (null !== m) {
                        var q = m.dehydrated;
                        null !== q && bd(q);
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
                  throw Error(p(163));
              }
              U || b.flags & 512 && Rj(b);
            } catch (r) {
              W(b, b.return, r);
            }
          }
          if (b === a) {
            V = null;
            break;
          }
          c = b.sibling;
          if (null !== c) {
            c.return = b.return;
            V = c;
            break;
          }
          V = b.return;
        }
      }
      function gk(a) {
        for (; null !== V; ) {
          var b = V;
          if (b === a) {
            V = null;
            break;
          }
          var c = b.sibling;
          if (null !== c) {
            c.return = b.return;
            V = c;
            break;
          }
          V = b.return;
        }
      }
      function jk(a) {
        for (; null !== V; ) {
          var b = V;
          try {
            switch (b.tag) {
              case 0:
              case 11:
              case 15:
                var c = b.return;
                try {
                  Qj(4, b);
                } catch (k) {
                  W(b, c, k);
                }
                break;
              case 1:
                var d = b.stateNode;
                if ("function" === typeof d.componentDidMount) {
                  var e = b.return;
                  try {
                    d.componentDidMount();
                  } catch (k) {
                    W(b, e, k);
                  }
                }
                var f = b.return;
                try {
                  Rj(b);
                } catch (k) {
                  W(b, f, k);
                }
                break;
              case 5:
                var g = b.return;
                try {
                  Rj(b);
                } catch (k) {
                  W(b, g, k);
                }
            }
          } catch (k) {
            W(b, b.return, k);
          }
          if (b === a) {
            V = null;
            break;
          }
          var h = b.sibling;
          if (null !== h) {
            h.return = b.return;
            V = h;
            break;
          }
          V = b.return;
        }
      }
      var lk = Math.ceil;
      var mk = ua.ReactCurrentDispatcher;
      var nk = ua.ReactCurrentOwner;
      var ok = ua.ReactCurrentBatchConfig;
      var K = 0;
      var Q = null;
      var Y = null;
      var Z = 0;
      var fj = 0;
      var ej = Uf(0);
      var T = 0;
      var pk = null;
      var rh = 0;
      var qk = 0;
      var rk = 0;
      var sk = null;
      var tk = null;
      var fk = 0;
      var Gj = Infinity;
      var uk = null;
      var Oi = false;
      var Pi = null;
      var Ri = null;
      var vk = false;
      var wk = null;
      var xk = 0;
      var yk = 0;
      var zk = null;
      var Ak = -1;
      var Bk = 0;
      function R() {
        return 0 !== (K & 6) ? B() : -1 !== Ak ? Ak : Ak = B();
      }
      function yi(a) {
        if (0 === (a.mode & 1)) return 1;
        if (0 !== (K & 2) && 0 !== Z) return Z & -Z;
        if (null !== Kg.transition) return 0 === Bk && (Bk = yc()), Bk;
        a = C;
        if (0 !== a) return a;
        a = window.event;
        a = void 0 === a ? 16 : jd(a.type);
        return a;
      }
      function gi(a, b, c, d) {
        if (50 < yk) throw yk = 0, zk = null, Error(p(185));
        Ac(a, c, d);
        if (0 === (K & 2) || a !== Q) a === Q && (0 === (K & 2) && (qk |= c), 4 === T && Ck(a, Z)), Dk(a, d), 1 === c && 0 === K && 0 === (b.mode & 1) && (Gj = B() + 500, fg && jg());
      }
      function Dk(a, b) {
        var c = a.callbackNode;
        wc(a, b);
        var d = uc(a, a === Q ? Z : 0);
        if (0 === d) null !== c && bc(c), a.callbackNode = null, a.callbackPriority = 0;
        else if (b = d & -d, a.callbackPriority !== b) {
          null != c && bc(c);
          if (1 === b) 0 === a.tag ? ig(Ek.bind(null, a)) : hg(Ek.bind(null, a)), Jf(function() {
            0 === (K & 6) && jg();
          }), c = null;
          else {
            switch (Dc(d)) {
              case 1:
                c = fc;
                break;
              case 4:
                c = gc;
                break;
              case 16:
                c = hc;
                break;
              case 536870912:
                c = jc;
                break;
              default:
                c = hc;
            }
            c = Fk(c, Gk.bind(null, a));
          }
          a.callbackPriority = b;
          a.callbackNode = c;
        }
      }
      function Gk(a, b) {
        Ak = -1;
        Bk = 0;
        if (0 !== (K & 6)) throw Error(p(327));
        var c = a.callbackNode;
        if (Hk() && a.callbackNode !== c) return null;
        var d = uc(a, a === Q ? Z : 0);
        if (0 === d) return null;
        if (0 !== (d & 30) || 0 !== (d & a.expiredLanes) || b) b = Ik(a, d);
        else {
          b = d;
          var e = K;
          K |= 2;
          var f = Jk();
          if (Q !== a || Z !== b) uk = null, Gj = B() + 500, Kk(a, b);
          do
            try {
              Lk();
              break;
            } catch (h) {
              Mk(a, h);
            }
          while (1);
          $g();
          mk.current = f;
          K = e;
          null !== Y ? b = 0 : (Q = null, Z = 0, b = T);
        }
        if (0 !== b) {
          2 === b && (e = xc(a), 0 !== e && (d = e, b = Nk(a, e)));
          if (1 === b) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B()), c;
          if (6 === b) Ck(a, d);
          else {
            e = a.current.alternate;
            if (0 === (d & 30) && !Ok(e) && (b = Ik(a, d), 2 === b && (f = xc(a), 0 !== f && (d = f, b = Nk(a, f))), 1 === b)) throw c = pk, Kk(a, 0), Ck(a, d), Dk(a, B()), c;
            a.finishedWork = e;
            a.finishedLanes = d;
            switch (b) {
              case 0:
              case 1:
                throw Error(p(345));
              case 2:
                Pk(a, tk, uk);
                break;
              case 3:
                Ck(a, d);
                if ((d & 130023424) === d && (b = fk + 500 - B(), 10 < b)) {
                  if (0 !== uc(a, 0)) break;
                  e = a.suspendedLanes;
                  if ((e & d) !== d) {
                    R();
                    a.pingedLanes |= a.suspendedLanes & e;
                    break;
                  }
                  a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), b);
                  break;
                }
                Pk(a, tk, uk);
                break;
              case 4:
                Ck(a, d);
                if ((d & 4194240) === d) break;
                b = a.eventTimes;
                for (e = -1; 0 < d; ) {
                  var g = 31 - oc(d);
                  f = 1 << g;
                  g = b[g];
                  g > e && (e = g);
                  d &= ~f;
                }
                d = e;
                d = B() - d;
                d = (120 > d ? 120 : 480 > d ? 480 : 1080 > d ? 1080 : 1920 > d ? 1920 : 3e3 > d ? 3e3 : 4320 > d ? 4320 : 1960 * lk(d / 1960)) - d;
                if (10 < d) {
                  a.timeoutHandle = Ff(Pk.bind(null, a, tk, uk), d);
                  break;
                }
                Pk(a, tk, uk);
                break;
              case 5:
                Pk(a, tk, uk);
                break;
              default:
                throw Error(p(329));
            }
          }
        }
        Dk(a, B());
        return a.callbackNode === c ? Gk.bind(null, a) : null;
      }
      function Nk(a, b) {
        var c = sk;
        a.current.memoizedState.isDehydrated && (Kk(a, b).flags |= 256);
        a = Ik(a, b);
        2 !== a && (b = tk, tk = c, null !== b && Fj(b));
        return a;
      }
      function Fj(a) {
        null === tk ? tk = a : tk.push.apply(tk, a);
      }
      function Ok(a) {
        for (var b = a; ; ) {
          if (b.flags & 16384) {
            var c = b.updateQueue;
            if (null !== c && (c = c.stores, null !== c)) for (var d = 0; d < c.length; d++) {
              var e = c[d], f = e.getSnapshot;
              e = e.value;
              try {
                if (!He(f(), e)) return false;
              } catch (g) {
                return false;
              }
            }
          }
          c = b.child;
          if (b.subtreeFlags & 16384 && null !== c) c.return = b, b = c;
          else {
            if (b === a) break;
            for (; null === b.sibling; ) {
              if (null === b.return || b.return === a) return true;
              b = b.return;
            }
            b.sibling.return = b.return;
            b = b.sibling;
          }
        }
        return true;
      }
      function Ck(a, b) {
        b &= ~rk;
        b &= ~qk;
        a.suspendedLanes |= b;
        a.pingedLanes &= ~b;
        for (a = a.expirationTimes; 0 < b; ) {
          var c = 31 - oc(b), d = 1 << c;
          a[c] = -1;
          b &= ~d;
        }
      }
      function Ek(a) {
        if (0 !== (K & 6)) throw Error(p(327));
        Hk();
        var b = uc(a, 0);
        if (0 === (b & 1)) return Dk(a, B()), null;
        var c = Ik(a, b);
        if (0 !== a.tag && 2 === c) {
          var d = xc(a);
          0 !== d && (b = d, c = Nk(a, d));
        }
        if (1 === c) throw c = pk, Kk(a, 0), Ck(a, b), Dk(a, B()), c;
        if (6 === c) throw Error(p(345));
        a.finishedWork = a.current.alternate;
        a.finishedLanes = b;
        Pk(a, tk, uk);
        Dk(a, B());
        return null;
      }
      function Qk(a, b) {
        var c = K;
        K |= 1;
        try {
          return a(b);
        } finally {
          K = c, 0 === K && (Gj = B() + 500, fg && jg());
        }
      }
      function Rk(a) {
        null !== wk && 0 === wk.tag && 0 === (K & 6) && Hk();
        var b = K;
        K |= 1;
        var c = ok.transition, d = C;
        try {
          if (ok.transition = null, C = 1, a) return a();
        } finally {
          C = d, ok.transition = c, K = b, 0 === (K & 6) && jg();
        }
      }
      function Hj() {
        fj = ej.current;
        E(ej);
      }
      function Kk(a, b) {
        a.finishedWork = null;
        a.finishedLanes = 0;
        var c = a.timeoutHandle;
        -1 !== c && (a.timeoutHandle = -1, Gf(c));
        if (null !== Y) for (c = Y.return; null !== c; ) {
          var d = c;
          wg(d);
          switch (d.tag) {
            case 1:
              d = d.type.childContextTypes;
              null !== d && void 0 !== d && $f();
              break;
            case 3:
              zh();
              E(Wf);
              E(H);
              Eh();
              break;
            case 5:
              Bh(d);
              break;
            case 4:
              zh();
              break;
            case 13:
              E(L);
              break;
            case 19:
              E(L);
              break;
            case 10:
              ah(d.type._context);
              break;
            case 22:
            case 23:
              Hj();
          }
          c = c.return;
        }
        Q = a;
        Y = a = Pg(a.current, null);
        Z = fj = b;
        T = 0;
        pk = null;
        rk = qk = rh = 0;
        tk = sk = null;
        if (null !== fh) {
          for (b = 0; b < fh.length; b++) if (c = fh[b], d = c.interleaved, null !== d) {
            c.interleaved = null;
            var e = d.next, f = c.pending;
            if (null !== f) {
              var g = f.next;
              f.next = e;
              d.next = g;
            }
            c.pending = d;
          }
          fh = null;
        }
        return a;
      }
      function Mk(a, b) {
        do {
          var c = Y;
          try {
            $g();
            Fh.current = Rh;
            if (Ih) {
              for (var d = M.memoizedState; null !== d; ) {
                var e = d.queue;
                null !== e && (e.pending = null);
                d = d.next;
              }
              Ih = false;
            }
            Hh = 0;
            O = N = M = null;
            Jh = false;
            Kh = 0;
            nk.current = null;
            if (null === c || null === c.return) {
              T = 1;
              pk = b;
              Y = null;
              break;
            }
            a: {
              var f = a, g = c.return, h = c, k = b;
              b = Z;
              h.flags |= 32768;
              if (null !== k && "object" === typeof k && "function" === typeof k.then) {
                var l = k, m = h, q = m.tag;
                if (0 === (m.mode & 1) && (0 === q || 11 === q || 15 === q)) {
                  var r = m.alternate;
                  r ? (m.updateQueue = r.updateQueue, m.memoizedState = r.memoizedState, m.lanes = r.lanes) : (m.updateQueue = null, m.memoizedState = null);
                }
                var y = Ui(g);
                if (null !== y) {
                  y.flags &= -257;
                  Vi(y, g, h, f, b);
                  y.mode & 1 && Si(f, l, b);
                  b = y;
                  k = l;
                  var n = b.updateQueue;
                  if (null === n) {
                    var t = /* @__PURE__ */ new Set();
                    t.add(k);
                    b.updateQueue = t;
                  } else n.add(k);
                  break a;
                } else {
                  if (0 === (b & 1)) {
                    Si(f, l, b);
                    tj();
                    break a;
                  }
                  k = Error(p(426));
                }
              } else if (I && h.mode & 1) {
                var J = Ui(g);
                if (null !== J) {
                  0 === (J.flags & 65536) && (J.flags |= 256);
                  Vi(J, g, h, f, b);
                  Jg(Ji(k, h));
                  break a;
                }
              }
              f = k = Ji(k, h);
              4 !== T && (T = 2);
              null === sk ? sk = [f] : sk.push(f);
              f = g;
              do {
                switch (f.tag) {
                  case 3:
                    f.flags |= 65536;
                    b &= -b;
                    f.lanes |= b;
                    var x = Ni(f, k, b);
                    ph(f, x);
                    break a;
                  case 1:
                    h = k;
                    var w = f.type, u = f.stateNode;
                    if (0 === (f.flags & 128) && ("function" === typeof w.getDerivedStateFromError || null !== u && "function" === typeof u.componentDidCatch && (null === Ri || !Ri.has(u)))) {
                      f.flags |= 65536;
                      b &= -b;
                      f.lanes |= b;
                      var F = Qi(f, h, b);
                      ph(f, F);
                      break a;
                    }
                }
                f = f.return;
              } while (null !== f);
            }
            Sk(c);
          } catch (na) {
            b = na;
            Y === c && null !== c && (Y = c = c.return);
            continue;
          }
          break;
        } while (1);
      }
      function Jk() {
        var a = mk.current;
        mk.current = Rh;
        return null === a ? Rh : a;
      }
      function tj() {
        if (0 === T || 3 === T || 2 === T) T = 4;
        null === Q || 0 === (rh & 268435455) && 0 === (qk & 268435455) || Ck(Q, Z);
      }
      function Ik(a, b) {
        var c = K;
        K |= 2;
        var d = Jk();
        if (Q !== a || Z !== b) uk = null, Kk(a, b);
        do
          try {
            Tk();
            break;
          } catch (e) {
            Mk(a, e);
          }
        while (1);
        $g();
        K = c;
        mk.current = d;
        if (null !== Y) throw Error(p(261));
        Q = null;
        Z = 0;
        return T;
      }
      function Tk() {
        for (; null !== Y; ) Uk(Y);
      }
      function Lk() {
        for (; null !== Y && !cc(); ) Uk(Y);
      }
      function Uk(a) {
        var b = Vk(a.alternate, a, fj);
        a.memoizedProps = a.pendingProps;
        null === b ? Sk(a) : Y = b;
        nk.current = null;
      }
      function Sk(a) {
        var b = a;
        do {
          var c = b.alternate;
          a = b.return;
          if (0 === (b.flags & 32768)) {
            if (c = Ej(c, b, fj), null !== c) {
              Y = c;
              return;
            }
          } else {
            c = Ij(c, b);
            if (null !== c) {
              c.flags &= 32767;
              Y = c;
              return;
            }
            if (null !== a) a.flags |= 32768, a.subtreeFlags = 0, a.deletions = null;
            else {
              T = 6;
              Y = null;
              return;
            }
          }
          b = b.sibling;
          if (null !== b) {
            Y = b;
            return;
          }
          Y = b = a;
        } while (null !== b);
        0 === T && (T = 5);
      }
      function Pk(a, b, c) {
        var d = C, e = ok.transition;
        try {
          ok.transition = null, C = 1, Wk(a, b, c, d);
        } finally {
          ok.transition = e, C = d;
        }
        return null;
      }
      function Wk(a, b, c, d) {
        do
          Hk();
        while (null !== wk);
        if (0 !== (K & 6)) throw Error(p(327));
        c = a.finishedWork;
        var e = a.finishedLanes;
        if (null === c) return null;
        a.finishedWork = null;
        a.finishedLanes = 0;
        if (c === a.current) throw Error(p(177));
        a.callbackNode = null;
        a.callbackPriority = 0;
        var f = c.lanes | c.childLanes;
        Bc(a, f);
        a === Q && (Y = Q = null, Z = 0);
        0 === (c.subtreeFlags & 2064) && 0 === (c.flags & 2064) || vk || (vk = true, Fk(hc, function() {
          Hk();
          return null;
        }));
        f = 0 !== (c.flags & 15990);
        if (0 !== (c.subtreeFlags & 15990) || f) {
          f = ok.transition;
          ok.transition = null;
          var g = C;
          C = 1;
          var h = K;
          K |= 4;
          nk.current = null;
          Oj(a, c);
          dk(c, a);
          Oe(Df);
          dd = !!Cf;
          Df = Cf = null;
          a.current = c;
          hk(c, a, e);
          dc();
          K = h;
          C = g;
          ok.transition = f;
        } else a.current = c;
        vk && (vk = false, wk = a, xk = e);
        f = a.pendingLanes;
        0 === f && (Ri = null);
        mc(c.stateNode, d);
        Dk(a, B());
        if (null !== b) for (d = a.onRecoverableError, c = 0; c < b.length; c++) e = b[c], d(e.value, { componentStack: e.stack, digest: e.digest });
        if (Oi) throw Oi = false, a = Pi, Pi = null, a;
        0 !== (xk & 1) && 0 !== a.tag && Hk();
        f = a.pendingLanes;
        0 !== (f & 1) ? a === zk ? yk++ : (yk = 0, zk = a) : yk = 0;
        jg();
        return null;
      }
      function Hk() {
        if (null !== wk) {
          var a = Dc(xk), b = ok.transition, c = C;
          try {
            ok.transition = null;
            C = 16 > a ? 16 : a;
            if (null === wk) var d = false;
            else {
              a = wk;
              wk = null;
              xk = 0;
              if (0 !== (K & 6)) throw Error(p(331));
              var e = K;
              K |= 4;
              for (V = a.current; null !== V; ) {
                var f = V, g = f.child;
                if (0 !== (V.flags & 16)) {
                  var h = f.deletions;
                  if (null !== h) {
                    for (var k = 0; k < h.length; k++) {
                      var l = h[k];
                      for (V = l; null !== V; ) {
                        var m = V;
                        switch (m.tag) {
                          case 0:
                          case 11:
                          case 15:
                            Pj(8, m, f);
                        }
                        var q = m.child;
                        if (null !== q) q.return = m, V = q;
                        else for (; null !== V; ) {
                          m = V;
                          var r = m.sibling, y = m.return;
                          Sj(m);
                          if (m === l) {
                            V = null;
                            break;
                          }
                          if (null !== r) {
                            r.return = y;
                            V = r;
                            break;
                          }
                          V = y;
                        }
                      }
                    }
                    var n = f.alternate;
                    if (null !== n) {
                      var t = n.child;
                      if (null !== t) {
                        n.child = null;
                        do {
                          var J = t.sibling;
                          t.sibling = null;
                          t = J;
                        } while (null !== t);
                      }
                    }
                    V = f;
                  }
                }
                if (0 !== (f.subtreeFlags & 2064) && null !== g) g.return = f, V = g;
                else b: for (; null !== V; ) {
                  f = V;
                  if (0 !== (f.flags & 2048)) switch (f.tag) {
                    case 0:
                    case 11:
                    case 15:
                      Pj(9, f, f.return);
                  }
                  var x = f.sibling;
                  if (null !== x) {
                    x.return = f.return;
                    V = x;
                    break b;
                  }
                  V = f.return;
                }
              }
              var w = a.current;
              for (V = w; null !== V; ) {
                g = V;
                var u = g.child;
                if (0 !== (g.subtreeFlags & 2064) && null !== u) u.return = g, V = u;
                else b: for (g = w; null !== V; ) {
                  h = V;
                  if (0 !== (h.flags & 2048)) try {
                    switch (h.tag) {
                      case 0:
                      case 11:
                      case 15:
                        Qj(9, h);
                    }
                  } catch (na) {
                    W(h, h.return, na);
                  }
                  if (h === g) {
                    V = null;
                    break b;
                  }
                  var F = h.sibling;
                  if (null !== F) {
                    F.return = h.return;
                    V = F;
                    break b;
                  }
                  V = h.return;
                }
              }
              K = e;
              jg();
              if (lc && "function" === typeof lc.onPostCommitFiberRoot) try {
                lc.onPostCommitFiberRoot(kc, a);
              } catch (na) {
              }
              d = true;
            }
            return d;
          } finally {
            C = c, ok.transition = b;
          }
        }
        return false;
      }
      function Xk(a, b, c) {
        b = Ji(c, b);
        b = Ni(a, b, 1);
        a = nh(a, b, 1);
        b = R();
        null !== a && (Ac(a, 1, b), Dk(a, b));
      }
      function W(a, b, c) {
        if (3 === a.tag) Xk(a, a, c);
        else for (; null !== b; ) {
          if (3 === b.tag) {
            Xk(b, a, c);
            break;
          } else if (1 === b.tag) {
            var d = b.stateNode;
            if ("function" === typeof b.type.getDerivedStateFromError || "function" === typeof d.componentDidCatch && (null === Ri || !Ri.has(d))) {
              a = Ji(c, a);
              a = Qi(b, a, 1);
              b = nh(b, a, 1);
              a = R();
              null !== b && (Ac(b, 1, a), Dk(b, a));
              break;
            }
          }
          b = b.return;
        }
      }
      function Ti(a, b, c) {
        var d = a.pingCache;
        null !== d && d.delete(b);
        b = R();
        a.pingedLanes |= a.suspendedLanes & c;
        Q === a && (Z & c) === c && (4 === T || 3 === T && (Z & 130023424) === Z && 500 > B() - fk ? Kk(a, 0) : rk |= c);
        Dk(a, b);
      }
      function Yk(a, b) {
        0 === b && (0 === (a.mode & 1) ? b = 1 : (b = sc, sc <<= 1, 0 === (sc & 130023424) && (sc = 4194304)));
        var c = R();
        a = ih(a, b);
        null !== a && (Ac(a, b, c), Dk(a, c));
      }
      function uj(a) {
        var b = a.memoizedState, c = 0;
        null !== b && (c = b.retryLane);
        Yk(a, c);
      }
      function bk(a, b) {
        var c = 0;
        switch (a.tag) {
          case 13:
            var d = a.stateNode;
            var e = a.memoizedState;
            null !== e && (c = e.retryLane);
            break;
          case 19:
            d = a.stateNode;
            break;
          default:
            throw Error(p(314));
        }
        null !== d && d.delete(b);
        Yk(a, c);
      }
      var Vk;
      Vk = function(a, b, c) {
        if (null !== a) if (a.memoizedProps !== b.pendingProps || Wf.current) dh = true;
        else {
          if (0 === (a.lanes & c) && 0 === (b.flags & 128)) return dh = false, yj(a, b, c);
          dh = 0 !== (a.flags & 131072) ? true : false;
        }
        else dh = false, I && 0 !== (b.flags & 1048576) && ug(b, ng, b.index);
        b.lanes = 0;
        switch (b.tag) {
          case 2:
            var d = b.type;
            ij(a, b);
            a = b.pendingProps;
            var e = Yf(b, H.current);
            ch(b, c);
            e = Nh(null, b, d, a, e, c);
            var f = Sh();
            b.flags |= 1;
            "object" === typeof e && null !== e && "function" === typeof e.render && void 0 === e.$$typeof ? (b.tag = 1, b.memoizedState = null, b.updateQueue = null, Zf(d) ? (f = true, cg(b)) : f = false, b.memoizedState = null !== e.state && void 0 !== e.state ? e.state : null, kh(b), e.updater = Ei, b.stateNode = e, e._reactInternals = b, Ii(b, d, a, c), b = jj(null, b, d, true, f, c)) : (b.tag = 0, I && f && vg(b), Xi(null, b, e, c), b = b.child);
            return b;
          case 16:
            d = b.elementType;
            a: {
              ij(a, b);
              a = b.pendingProps;
              e = d._init;
              d = e(d._payload);
              b.type = d;
              e = b.tag = Zk(d);
              a = Ci(d, a);
              switch (e) {
                case 0:
                  b = cj(null, b, d, a, c);
                  break a;
                case 1:
                  b = hj(null, b, d, a, c);
                  break a;
                case 11:
                  b = Yi(null, b, d, a, c);
                  break a;
                case 14:
                  b = $i(null, b, d, Ci(d.type, a), c);
                  break a;
              }
              throw Error(p(
                306,
                d,
                ""
              ));
            }
            return b;
          case 0:
            return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), cj(a, b, d, e, c);
          case 1:
            return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), hj(a, b, d, e, c);
          case 3:
            a: {
              kj(b);
              if (null === a) throw Error(p(387));
              d = b.pendingProps;
              f = b.memoizedState;
              e = f.element;
              lh(a, b);
              qh(b, d, null, c);
              var g = b.memoizedState;
              d = g.element;
              if (f.isDehydrated) if (f = { element: d, isDehydrated: false, cache: g.cache, pendingSuspenseBoundaries: g.pendingSuspenseBoundaries, transitions: g.transitions }, b.updateQueue.baseState = f, b.memoizedState = f, b.flags & 256) {
                e = Ji(Error(p(423)), b);
                b = lj(a, b, d, c, e);
                break a;
              } else if (d !== e) {
                e = Ji(Error(p(424)), b);
                b = lj(a, b, d, c, e);
                break a;
              } else for (yg = Lf(b.stateNode.containerInfo.firstChild), xg = b, I = true, zg = null, c = Vg(b, null, d, c), b.child = c; c; ) c.flags = c.flags & -3 | 4096, c = c.sibling;
              else {
                Ig();
                if (d === e) {
                  b = Zi(a, b, c);
                  break a;
                }
                Xi(a, b, d, c);
              }
              b = b.child;
            }
            return b;
          case 5:
            return Ah(b), null === a && Eg(b), d = b.type, e = b.pendingProps, f = null !== a ? a.memoizedProps : null, g = e.children, Ef(d, e) ? g = null : null !== f && Ef(d, f) && (b.flags |= 32), gj(a, b), Xi(a, b, g, c), b.child;
          case 6:
            return null === a && Eg(b), null;
          case 13:
            return oj(a, b, c);
          case 4:
            return yh(b, b.stateNode.containerInfo), d = b.pendingProps, null === a ? b.child = Ug(b, null, d, c) : Xi(a, b, d, c), b.child;
          case 11:
            return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), Yi(a, b, d, e, c);
          case 7:
            return Xi(a, b, b.pendingProps, c), b.child;
          case 8:
            return Xi(a, b, b.pendingProps.children, c), b.child;
          case 12:
            return Xi(a, b, b.pendingProps.children, c), b.child;
          case 10:
            a: {
              d = b.type._context;
              e = b.pendingProps;
              f = b.memoizedProps;
              g = e.value;
              G(Wg, d._currentValue);
              d._currentValue = g;
              if (null !== f) if (He(f.value, g)) {
                if (f.children === e.children && !Wf.current) {
                  b = Zi(a, b, c);
                  break a;
                }
              } else for (f = b.child, null !== f && (f.return = b); null !== f; ) {
                var h = f.dependencies;
                if (null !== h) {
                  g = f.child;
                  for (var k = h.firstContext; null !== k; ) {
                    if (k.context === d) {
                      if (1 === f.tag) {
                        k = mh(-1, c & -c);
                        k.tag = 2;
                        var l = f.updateQueue;
                        if (null !== l) {
                          l = l.shared;
                          var m = l.pending;
                          null === m ? k.next = k : (k.next = m.next, m.next = k);
                          l.pending = k;
                        }
                      }
                      f.lanes |= c;
                      k = f.alternate;
                      null !== k && (k.lanes |= c);
                      bh(
                        f.return,
                        c,
                        b
                      );
                      h.lanes |= c;
                      break;
                    }
                    k = k.next;
                  }
                } else if (10 === f.tag) g = f.type === b.type ? null : f.child;
                else if (18 === f.tag) {
                  g = f.return;
                  if (null === g) throw Error(p(341));
                  g.lanes |= c;
                  h = g.alternate;
                  null !== h && (h.lanes |= c);
                  bh(g, c, b);
                  g = f.sibling;
                } else g = f.child;
                if (null !== g) g.return = f;
                else for (g = f; null !== g; ) {
                  if (g === b) {
                    g = null;
                    break;
                  }
                  f = g.sibling;
                  if (null !== f) {
                    f.return = g.return;
                    g = f;
                    break;
                  }
                  g = g.return;
                }
                f = g;
              }
              Xi(a, b, e.children, c);
              b = b.child;
            }
            return b;
          case 9:
            return e = b.type, d = b.pendingProps.children, ch(b, c), e = eh(e), d = d(e), b.flags |= 1, Xi(a, b, d, c), b.child;
          case 14:
            return d = b.type, e = Ci(d, b.pendingProps), e = Ci(d.type, e), $i(a, b, d, e, c);
          case 15:
            return bj(a, b, b.type, b.pendingProps, c);
          case 17:
            return d = b.type, e = b.pendingProps, e = b.elementType === d ? e : Ci(d, e), ij(a, b), b.tag = 1, Zf(d) ? (a = true, cg(b)) : a = false, ch(b, c), Gi(b, d, e), Ii(b, d, e, c), jj(null, b, d, true, a, c);
          case 19:
            return xj(a, b, c);
          case 22:
            return dj(a, b, c);
        }
        throw Error(p(156, b.tag));
      };
      function Fk(a, b) {
        return ac(a, b);
      }
      function $k(a, b, c, d) {
        this.tag = a;
        this.key = c;
        this.sibling = this.child = this.return = this.stateNode = this.type = this.elementType = null;
        this.index = 0;
        this.ref = null;
        this.pendingProps = b;
        this.dependencies = this.memoizedState = this.updateQueue = this.memoizedProps = null;
        this.mode = d;
        this.subtreeFlags = this.flags = 0;
        this.deletions = null;
        this.childLanes = this.lanes = 0;
        this.alternate = null;
      }
      function Bg(a, b, c, d) {
        return new $k(a, b, c, d);
      }
      function aj(a) {
        a = a.prototype;
        return !(!a || !a.isReactComponent);
      }
      function Zk(a) {
        if ("function" === typeof a) return aj(a) ? 1 : 0;
        if (void 0 !== a && null !== a) {
          a = a.$$typeof;
          if (a === Da) return 11;
          if (a === Ga) return 14;
        }
        return 2;
      }
      function Pg(a, b) {
        var c = a.alternate;
        null === c ? (c = Bg(a.tag, b, a.key, a.mode), c.elementType = a.elementType, c.type = a.type, c.stateNode = a.stateNode, c.alternate = a, a.alternate = c) : (c.pendingProps = b, c.type = a.type, c.flags = 0, c.subtreeFlags = 0, c.deletions = null);
        c.flags = a.flags & 14680064;
        c.childLanes = a.childLanes;
        c.lanes = a.lanes;
        c.child = a.child;
        c.memoizedProps = a.memoizedProps;
        c.memoizedState = a.memoizedState;
        c.updateQueue = a.updateQueue;
        b = a.dependencies;
        c.dependencies = null === b ? null : { lanes: b.lanes, firstContext: b.firstContext };
        c.sibling = a.sibling;
        c.index = a.index;
        c.ref = a.ref;
        return c;
      }
      function Rg(a, b, c, d, e, f) {
        var g = 2;
        d = a;
        if ("function" === typeof a) aj(a) && (g = 1);
        else if ("string" === typeof a) g = 5;
        else a: switch (a) {
          case ya:
            return Tg(c.children, e, f, b);
          case za:
            g = 8;
            e |= 8;
            break;
          case Aa:
            return a = Bg(12, c, b, e | 2), a.elementType = Aa, a.lanes = f, a;
          case Ea:
            return a = Bg(13, c, b, e), a.elementType = Ea, a.lanes = f, a;
          case Fa:
            return a = Bg(19, c, b, e), a.elementType = Fa, a.lanes = f, a;
          case Ia:
            return pj(c, e, f, b);
          default:
            if ("object" === typeof a && null !== a) switch (a.$$typeof) {
              case Ba:
                g = 10;
                break a;
              case Ca:
                g = 9;
                break a;
              case Da:
                g = 11;
                break a;
              case Ga:
                g = 14;
                break a;
              case Ha:
                g = 16;
                d = null;
                break a;
            }
            throw Error(p(130, null == a ? a : typeof a, ""));
        }
        b = Bg(g, c, b, e);
        b.elementType = a;
        b.type = d;
        b.lanes = f;
        return b;
      }
      function Tg(a, b, c, d) {
        a = Bg(7, a, d, b);
        a.lanes = c;
        return a;
      }
      function pj(a, b, c, d) {
        a = Bg(22, a, d, b);
        a.elementType = Ia;
        a.lanes = c;
        a.stateNode = { isHidden: false };
        return a;
      }
      function Qg(a, b, c) {
        a = Bg(6, a, null, b);
        a.lanes = c;
        return a;
      }
      function Sg(a, b, c) {
        b = Bg(4, null !== a.children ? a.children : [], a.key, b);
        b.lanes = c;
        b.stateNode = { containerInfo: a.containerInfo, pendingChildren: null, implementation: a.implementation };
        return b;
      }
      function al(a, b, c, d, e) {
        this.tag = b;
        this.containerInfo = a;
        this.finishedWork = this.pingCache = this.current = this.pendingChildren = null;
        this.timeoutHandle = -1;
        this.callbackNode = this.pendingContext = this.context = null;
        this.callbackPriority = 0;
        this.eventTimes = zc(0);
        this.expirationTimes = zc(-1);
        this.entangledLanes = this.finishedLanes = this.mutableReadLanes = this.expiredLanes = this.pingedLanes = this.suspendedLanes = this.pendingLanes = 0;
        this.entanglements = zc(0);
        this.identifierPrefix = d;
        this.onRecoverableError = e;
        this.mutableSourceEagerHydrationData = null;
      }
      function bl(a, b, c, d, e, f, g, h, k) {
        a = new al(a, b, c, h, k);
        1 === b ? (b = 1, true === f && (b |= 8)) : b = 0;
        f = Bg(3, null, null, b);
        a.current = f;
        f.stateNode = a;
        f.memoizedState = { element: d, isDehydrated: c, cache: null, transitions: null, pendingSuspenseBoundaries: null };
        kh(f);
        return a;
      }
      function cl(a, b, c) {
        var d = 3 < arguments.length && void 0 !== arguments[3] ? arguments[3] : null;
        return { $$typeof: wa, key: null == d ? null : "" + d, children: a, containerInfo: b, implementation: c };
      }
      function dl(a) {
        if (!a) return Vf;
        a = a._reactInternals;
        a: {
          if (Vb(a) !== a || 1 !== a.tag) throw Error(p(170));
          var b = a;
          do {
            switch (b.tag) {
              case 3:
                b = b.stateNode.context;
                break a;
              case 1:
                if (Zf(b.type)) {
                  b = b.stateNode.__reactInternalMemoizedMergedChildContext;
                  break a;
                }
            }
            b = b.return;
          } while (null !== b);
          throw Error(p(171));
        }
        if (1 === a.tag) {
          var c = a.type;
          if (Zf(c)) return bg(a, c, b);
        }
        return b;
      }
      function el(a, b, c, d, e, f, g, h, k) {
        a = bl(c, d, true, a, e, f, g, h, k);
        a.context = dl(null);
        c = a.current;
        d = R();
        e = yi(c);
        f = mh(d, e);
        f.callback = void 0 !== b && null !== b ? b : null;
        nh(c, f, e);
        a.current.lanes = e;
        Ac(a, e, d);
        Dk(a, d);
        return a;
      }
      function fl(a, b, c, d) {
        var e = b.current, f = R(), g = yi(e);
        c = dl(c);
        null === b.context ? b.context = c : b.pendingContext = c;
        b = mh(f, g);
        b.payload = { element: a };
        d = void 0 === d ? null : d;
        null !== d && (b.callback = d);
        a = nh(e, b, g);
        null !== a && (gi(a, e, g, f), oh(a, e, g));
        return g;
      }
      function gl(a) {
        a = a.current;
        if (!a.child) return null;
        switch (a.child.tag) {
          case 5:
            return a.child.stateNode;
          default:
            return a.child.stateNode;
        }
      }
      function hl(a, b) {
        a = a.memoizedState;
        if (null !== a && null !== a.dehydrated) {
          var c = a.retryLane;
          a.retryLane = 0 !== c && c < b ? c : b;
        }
      }
      function il(a, b) {
        hl(a, b);
        (a = a.alternate) && hl(a, b);
      }
      function jl() {
        return null;
      }
      var kl = "function" === typeof reportError ? reportError : function(a) {
        console.error(a);
      };
      function ll(a) {
        this._internalRoot = a;
      }
      ml.prototype.render = ll.prototype.render = function(a) {
        var b = this._internalRoot;
        if (null === b) throw Error(p(409));
        fl(a, b, null, null);
      };
      ml.prototype.unmount = ll.prototype.unmount = function() {
        var a = this._internalRoot;
        if (null !== a) {
          this._internalRoot = null;
          var b = a.containerInfo;
          Rk(function() {
            fl(null, a, null, null);
          });
          b[uf] = null;
        }
      };
      function ml(a) {
        this._internalRoot = a;
      }
      ml.prototype.unstable_scheduleHydration = function(a) {
        if (a) {
          var b = Hc();
          a = { blockedOn: null, target: a, priority: b };
          for (var c = 0; c < Qc.length && 0 !== b && b < Qc[c].priority; c++) ;
          Qc.splice(c, 0, a);
          0 === c && Vc(a);
        }
      };
      function nl(a) {
        return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType);
      }
      function ol(a) {
        return !(!a || 1 !== a.nodeType && 9 !== a.nodeType && 11 !== a.nodeType && (8 !== a.nodeType || " react-mount-point-unstable " !== a.nodeValue));
      }
      function pl() {
      }
      function ql(a, b, c, d, e) {
        if (e) {
          if ("function" === typeof d) {
            var f = d;
            d = function() {
              var a2 = gl(g);
              f.call(a2);
            };
          }
          var g = el(b, d, a, 0, null, false, false, "", pl);
          a._reactRootContainer = g;
          a[uf] = g.current;
          sf(8 === a.nodeType ? a.parentNode : a);
          Rk();
          return g;
        }
        for (; e = a.lastChild; ) a.removeChild(e);
        if ("function" === typeof d) {
          var h = d;
          d = function() {
            var a2 = gl(k);
            h.call(a2);
          };
        }
        var k = bl(a, 0, false, null, null, false, false, "", pl);
        a._reactRootContainer = k;
        a[uf] = k.current;
        sf(8 === a.nodeType ? a.parentNode : a);
        Rk(function() {
          fl(b, k, c, d);
        });
        return k;
      }
      function rl(a, b, c, d, e) {
        var f = c._reactRootContainer;
        if (f) {
          var g = f;
          if ("function" === typeof e) {
            var h = e;
            e = function() {
              var a2 = gl(g);
              h.call(a2);
            };
          }
          fl(b, g, a, e);
        } else g = ql(c, b, a, e, d);
        return gl(g);
      }
      Ec = function(a) {
        switch (a.tag) {
          case 3:
            var b = a.stateNode;
            if (b.current.memoizedState.isDehydrated) {
              var c = tc(b.pendingLanes);
              0 !== c && (Cc(b, c | 1), Dk(b, B()), 0 === (K & 6) && (Gj = B() + 500, jg()));
            }
            break;
          case 13:
            Rk(function() {
              var b2 = ih(a, 1);
              if (null !== b2) {
                var c2 = R();
                gi(b2, a, 1, c2);
              }
            }), il(a, 1);
        }
      };
      Fc = function(a) {
        if (13 === a.tag) {
          var b = ih(a, 134217728);
          if (null !== b) {
            var c = R();
            gi(b, a, 134217728, c);
          }
          il(a, 134217728);
        }
      };
      Gc = function(a) {
        if (13 === a.tag) {
          var b = yi(a), c = ih(a, b);
          if (null !== c) {
            var d = R();
            gi(c, a, b, d);
          }
          il(a, b);
        }
      };
      Hc = function() {
        return C;
      };
      Ic = function(a, b) {
        var c = C;
        try {
          return C = a, b();
        } finally {
          C = c;
        }
      };
      yb = function(a, b, c) {
        switch (b) {
          case "input":
            bb(a, c);
            b = c.name;
            if ("radio" === c.type && null != b) {
              for (c = a; c.parentNode; ) c = c.parentNode;
              c = c.querySelectorAll("input[name=" + JSON.stringify("" + b) + '][type="radio"]');
              for (b = 0; b < c.length; b++) {
                var d = c[b];
                if (d !== a && d.form === a.form) {
                  var e = Db(d);
                  if (!e) throw Error(p(90));
                  Wa(d);
                  bb(d, e);
                }
              }
            }
            break;
          case "textarea":
            ib(a, c);
            break;
          case "select":
            b = c.value, null != b && fb(a, !!c.multiple, b, false);
        }
      };
      Gb = Qk;
      Hb = Rk;
      var sl = { usingClientEntryPoint: false, Events: [Cb, ue, Db, Eb, Fb, Qk] };
      var tl = { findFiberByHostInstance: Wc, bundleType: 0, version: "18.3.1", rendererPackageName: "react-dom" };
      var ul = { bundleType: tl.bundleType, version: tl.version, rendererPackageName: tl.rendererPackageName, rendererConfig: tl.rendererConfig, overrideHookState: null, overrideHookStateDeletePath: null, overrideHookStateRenamePath: null, overrideProps: null, overridePropsDeletePath: null, overridePropsRenamePath: null, setErrorHandler: null, setSuspenseHandler: null, scheduleUpdate: null, currentDispatcherRef: ua.ReactCurrentDispatcher, findHostInstanceByFiber: function(a) {
        a = Zb(a);
        return null === a ? null : a.stateNode;
      }, findFiberByHostInstance: tl.findFiberByHostInstance || jl, findHostInstancesForRefresh: null, scheduleRefresh: null, scheduleRoot: null, setRefreshHandler: null, getCurrentFiber: null, reconcilerVersion: "18.3.1-next-f1338f8080-20240426" };
      if ("undefined" !== typeof __REACT_DEVTOOLS_GLOBAL_HOOK__) {
        vl = __REACT_DEVTOOLS_GLOBAL_HOOK__;
        if (!vl.isDisabled && vl.supportsFiber) try {
          kc = vl.inject(ul), lc = vl;
        } catch (a) {
        }
      }
      var vl;
      exports.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED = sl;
      exports.createPortal = function(a, b) {
        var c = 2 < arguments.length && void 0 !== arguments[2] ? arguments[2] : null;
        if (!nl(b)) throw Error(p(200));
        return cl(a, b, null, c);
      };
      exports.createRoot = function(a, b) {
        if (!nl(a)) throw Error(p(299));
        var c = false, d = "", e = kl;
        null !== b && void 0 !== b && (true === b.unstable_strictMode && (c = true), void 0 !== b.identifierPrefix && (d = b.identifierPrefix), void 0 !== b.onRecoverableError && (e = b.onRecoverableError));
        b = bl(a, 1, false, null, null, c, false, d, e);
        a[uf] = b.current;
        sf(8 === a.nodeType ? a.parentNode : a);
        return new ll(b);
      };
      exports.findDOMNode = function(a) {
        if (null == a) return null;
        if (1 === a.nodeType) return a;
        var b = a._reactInternals;
        if (void 0 === b) {
          if ("function" === typeof a.render) throw Error(p(188));
          a = Object.keys(a).join(",");
          throw Error(p(268, a));
        }
        a = Zb(b);
        a = null === a ? null : a.stateNode;
        return a;
      };
      exports.flushSync = function(a) {
        return Rk(a);
      };
      exports.hydrate = function(a, b, c) {
        if (!ol(b)) throw Error(p(200));
        return rl(null, a, b, true, c);
      };
      exports.hydrateRoot = function(a, b, c) {
        if (!nl(a)) throw Error(p(405));
        var d = null != c && c.hydratedSources || null, e = false, f = "", g = kl;
        null !== c && void 0 !== c && (true === c.unstable_strictMode && (e = true), void 0 !== c.identifierPrefix && (f = c.identifierPrefix), void 0 !== c.onRecoverableError && (g = c.onRecoverableError));
        b = el(b, null, a, 1, null != c ? c : null, e, false, f, g);
        a[uf] = b.current;
        sf(a);
        if (d) for (a = 0; a < d.length; a++) c = d[a], e = c._getVersion, e = e(c._source), null == b.mutableSourceEagerHydrationData ? b.mutableSourceEagerHydrationData = [c, e] : b.mutableSourceEagerHydrationData.push(
          c,
          e
        );
        return new ml(b);
      };
      exports.render = function(a, b, c) {
        if (!ol(b)) throw Error(p(200));
        return rl(null, a, b, false, c);
      };
      exports.unmountComponentAtNode = function(a) {
        if (!ol(a)) throw Error(p(40));
        return a._reactRootContainer ? (Rk(function() {
          rl(null, null, a, false, function() {
            a._reactRootContainer = null;
            a[uf] = null;
          });
        }), true) : false;
      };
      exports.unstable_batchedUpdates = Qk;
      exports.unstable_renderSubtreeIntoContainer = function(a, b, c, d) {
        if (!ol(c)) throw Error(p(200));
        if (null == a || void 0 === a._reactInternals) throw Error(p(38));
        return rl(a, b, c, false, d);
      };
      exports.version = "18.3.1-next-f1338f8080-20240426";
    }
  });

  // ../../opt/files/node_modules/react-dom/index.js
  var require_react_dom = __commonJS({
    "../../opt/files/node_modules/react-dom/index.js"(exports, module) {
      "use strict";
      function checkDCE() {
        if (typeof __REACT_DEVTOOLS_GLOBAL_HOOK__ === "undefined" || typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE !== "function") {
          return;
        }
        if (false) {
          throw new Error("^_^");
        }
        try {
          __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(checkDCE);
        } catch (err) {
          console.error(err);
        }
      }
      if (true) {
        checkDCE();
        module.exports = require_react_dom_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // ../../opt/files/node_modules/react-dom/client.js
  var require_client = __commonJS({
    "../../opt/files/node_modules/react-dom/client.js"(exports) {
      "use strict";
      var m = require_react_dom();
      if (true) {
        exports.createRoot = m.createRoot;
        exports.hydrateRoot = m.hydrateRoot;
      } else {
        i = m.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED;
        exports.createRoot = function(c, o) {
          i.usingClientEntryPoint = true;
          try {
            return m.createRoot(c, o);
          } finally {
            i.usingClientEntryPoint = false;
          }
        };
        exports.hydrateRoot = function(c, h, o) {
          i.usingClientEntryPoint = true;
          try {
            return m.hydrateRoot(c, h, o);
          } finally {
            i.usingClientEntryPoint = false;
          }
        };
      }
      var i;
    }
  });

  // ../../opt/files/node_modules/react/cjs/react-jsx-runtime.production.min.js
  var require_react_jsx_runtime_production_min = __commonJS({
    "../../opt/files/node_modules/react/cjs/react-jsx-runtime.production.min.js"(exports) {
      "use strict";
      var f = require_react();
      var k = /* @__PURE__ */ Symbol.for("react.element");
      var l = /* @__PURE__ */ Symbol.for("react.fragment");
      var m = Object.prototype.hasOwnProperty;
      var n = f.__SECRET_INTERNALS_DO_NOT_USE_OR_YOU_WILL_BE_FIRED.ReactCurrentOwner;
      var p = { key: true, ref: true, __self: true, __source: true };
      function q(c, a, g) {
        var b, d = {}, e = null, h = null;
        void 0 !== g && (e = "" + g);
        void 0 !== a.key && (e = "" + a.key);
        void 0 !== a.ref && (h = a.ref);
        for (b in a) m.call(a, b) && !p.hasOwnProperty(b) && (d[b] = a[b]);
        if (c && c.defaultProps) for (b in a = c.defaultProps, a) void 0 === d[b] && (d[b] = a[b]);
        return { $$typeof: k, type: c, key: e, ref: h, props: d, _owner: n.current };
      }
      exports.Fragment = l;
      exports.jsx = q;
      exports.jsxs = q;
    }
  });

  // ../../opt/files/node_modules/react/jsx-runtime.js
  var require_jsx_runtime = __commonJS({
    "../../opt/files/node_modules/react/jsx-runtime.js"(exports, module) {
      "use strict";
      if (true) {
        module.exports = require_react_jsx_runtime_production_min();
      } else {
        module.exports = null;
      }
    }
  });

  // src/main.tsx
  var import_client = __toESM(require_client());

  // src/App.tsx
  var import_react = __toESM(require_react());

  // src/game/core.ts
  var VW = 540;
  var VH = 960;
  var MUSIC = {
    start: "assets/audio/1-start-theme-v2.mp3",
    // start screen (loops)
    stage: "assets/audio/2-transition-tick-wood.mp3",
    // entering a new stage
    success: "assets/audio/3-success-mallets.mp3",
    // finishing an experiment
    correct: "assets/audio/3-success-mallets.mp3",
    // a correct answer
    end: "assets/audio/1-start-theme-v2.mp3"
    // end of the game
  };
  var END_OPTIONS = [];
  var LITE = true;
  var LS = 1;
  var dirBase = () => {
    const u = new URL(location.href);
    u.pathname = u.pathname.replace(/[^/]*$/, "");
    if (LITE) u.pathname = u.pathname.replace(/\/lite\/$/, "/");
    u.search = "";
    u.hash = "";
    return u.href;
  };
  var QS = location.search || "";
  var BASE = dirBase();
  var setBase = (b) => {
    BASE = b;
  };
  var A = (p) => {
    let q = p.replace(/^\/+/, "");
    if (LITE) q = q.replace(/^assets\/(img|audio)\//, "assets/lite/$1/");
    return BASE + q + QS;
  };
  async function resolveBase() {
    setBase(dirBase());
  }
  var IMG = {};
  var pending = [];
  function queueImage(key, src) {
    const im = new Image();
    im.crossOrigin = "anonymous";
    im.decoding = "async";
    if (!LITE) im.src = A(src);
    pending.push({ key, src, img: im });
  }
  function blankPart() {
    const cv = document.createElement("canvas");
    cv.width = 32;
    cv.height = 32;
    cv.naturalWidth = 32;
    cv.naturalHeight = 32;
    return cv;
  }
  function loadAllLite(onProgress) {
    const total = pending.length || 1;
    let settled = 0, next = 0;
    return new Promise((resolve) => {
      let resolved = false;
      const fin = () => {
        if (!resolved) {
          resolved = true;
          resolve();
        }
      };
      const one = (p) => new Promise((res) => {
        let tries = 0;
        const go2 = () => {
          p.img.onload = () => {
            IMG[p.key] = p.img;
            res();
          };
          p.img.onerror = () => {
            tries++;
            if (tries < 4) setTimeout(() => {
              p.img.src = A(p.src) + (QS ? "&" : "?") + "r=" + tries;
            }, 500 * tries);
            else {
              console.warn("missing image", p.key);
              if (!IMG[p.key]) IMG[p.key] = blankPart();
              res();
            }
          };
          p.img.src = A(p.src);
        };
        go2();
      });
      const worker = async () => {
        while (next < pending.length) {
          const p = pending[next++];
          await one(p);
          settled++;
          onProgress(settled, total);
        }
      };
      Promise.all([worker(), worker(), worker(), worker(), worker(), worker()]).then(fin);
      setTimeout(() => {
        pending.forEach((p) => {
          if (!IMG[p.key]) IMG[p.key] = blankPart();
        });
        fin();
      }, 4e4);
    });
  }
  function loadAll(onProgress) {
    if (LITE) return loadAllLite(onProgress);
    const total = pending.length || 1;
    let done = 0;
    return new Promise((resolve) => {
      let settled = 0;
      const tick = () => {
        settled++;
        onProgress(settled, total);
        if (settled >= total) resolve();
      };
      pending.forEach(({ key, img }) => {
        const finish = () => {
          IMG[key] = img;
          done++;
          tick();
        };
        if (img.complete && img.naturalWidth) finish();
        else {
          img.onload = finish;
          img.onerror = () => {
            console.warn("missing image", key);
            tick();
          };
        }
      });
      setTimeout(resolve, 25e3);
    });
  }
  var RAW = {};
  var BUF = {};
  var ACW = { ctx: null, master: null, music: null };
  function actx() {
    try {
      if (!ACW.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (!AC) return null;
        let c;
        try {
          c = LITE ? new AC({ sampleRate: 22050 }) : new AC();
        } catch (e) {
          c = new AC();
        }
        const master = c.createGain();
        master.gain.value = 1;
        master.connect(c.destination);
        const music = c.createGain();
        music.gain.value = 1;
        music.connect(master);
        ACW.ctx = c;
        ACW.master = master;
        ACW.music = music;
      }
      if (ACW.ctx.state === "suspended") ACW.ctx.resume().catch(() => {
      });
      return ACW.ctx;
    } catch (e) {
      return null;
    }
  }
  function unlockAudio() {
    const c = actx();
    if (!c) return;
    try {
      const b = c.createBuffer(1, 1, 22050);
      const s = c.createBufferSource();
      s.buffer = b;
      s.connect(c.destination);
      s.start(0);
    } catch (e) {
    }
  }
  if (typeof window !== "undefined") {
    window.addEventListener("pointerdown", () => {
      try {
        if (ACW.ctx && ACW.ctx.state !== "running") ACW.ctx.resume().catch(() => {
        });
      } catch (e) {
      }
    }, true);
  }
  var bareKey = (p) => p.replace(/\?.*$/, "");
  async function fetchRaw(path) {
    const k = bareKey(path);
    if (RAW[k]) return RAW[k];
    for (let attempt = 0; attempt < 3; attempt++) {
      try {
        const r = await fetch(A(path), { cache: "force-cache" });
        if (!r.ok) throw new Error("http " + r.status);
        const b = await r.arrayBuffer();
        if (b.byteLength < 400) throw new Error("short body");
        RAW[k] = b;
        return b;
      } catch (e) {
        await new Promise((res) => setTimeout(res, 300 * (attempt + 1)));
      }
    }
    console.warn("audio unavailable", path);
    return null;
  }
  async function decodeClip(path) {
    const k = bareKey(path);
    if (BUF[k]) return BUF[k];
    const raw = await fetchRaw(path);
    if (!raw) return null;
    const c = actx();
    if (!c) return null;
    try {
      const b = await new Promise((res, rej) => {
        const p = c.decodeAudioData(raw.slice(0), res, rej);
        if (p && typeof p.then === "function") p.then(res, rej);
      });
      BUF[k] = b;
      return b;
    } catch (e) {
      console.warn("audio decode failed", path);
      return null;
    }
  }
  async function preloadAudio(clips = []) {
    const names = clips.length ? clips : Object.values(MUSIC).concat(END_OPTIONS).map((p) => p.replace(/^assets\/audio\//, ""));
    if (LITE) {
      let i = 0;
      const w = async () => {
        while (i < names.length) {
          const f = names[i++];
          await fetchRaw("assets/audio/" + f);
        }
      };
      await Promise.all([w(), w(), w(), w()]);
      return;
    }
    await Promise.all(names.map((f) => fetchRaw("assets/audio/" + f)));
  }
  window.__audioState = () => ({
    raw: Object.keys(RAW).length,
    decoded: Object.keys(BUF).length,
    ctx: ACW.ctx ? ACW.ctx.state : "none",
    music: musicName,
    ducked
  });
  var ClipHandle = class {
    volume = 1;
    _gain = null;
    src = null;
    listeners = {};
    stopped = false;
    started = false;
    startedAt = 0;
    duration = 0;
    buf = null;
    /* loudness of the clip right now (RMS), or -1 when it is not playing from a decoded buffer */
    level() {
      if (!this.buf || !this.started || this.stopped) return -1;
      const t = (performance.now() - this.startedAt) / 1e3;
      if (t > this.duration) return 0;
      const d = this.buf.getChannelData(0), sr = this.buf.sampleRate;
      const i0 = Math.floor(Math.max(0, t - 0.02) * sr), i1 = Math.min(d.length, Math.floor((t + 0.03) * sr));
      let sum = 0, n = 0;
      for (let i = i0; i < i1; i += 4) {
        sum += d[i] * d[i];
        n++;
      }
      return Math.sqrt(sum / Math.max(1, n));
    }
    _stopped() {
      return this.stopped;
    }
    addEventListener(ev, fn) {
      (this.listeners[ev] = this.listeners[ev] || []).push(fn);
    }
    _emit(ev) {
      (this.listeners[ev] || []).forEach((f) => {
        try {
          f();
        } catch (e) {
        }
      });
    }
    _attach(src) {
      if (this.stopped) {
        try {
          src.stop();
        } catch (e) {
        }
        return;
      }
      this.src = src;
      this.started = true;
      src.onended = () => {
        this.src = null;
        this._emit("ended");
      };
    }
    setVolume(v) {
      this.volume = v;
      if (this._gain) {
        try {
          this._gain.gain.value = v;
        } catch (e) {
        }
      }
    }
    pause() {
      this.stopped = true;
      if (this.src) {
        try {
          this.src.stop();
        } catch (e) {
        }
        this.src = null;
      }
    }
  };
  function startClip(handle, path, opts = {}) {
    const go2 = (buf) => {
      const c = actx();
      if (!buf || !c) {
        handle._emit("error");
        return;
      }
      const src = c.createBufferSource();
      src.buffer = buf;
      src.loop = !!opts.loop;
      const g = c.createGain();
      g.gain.value = handle.volume;
      handle._gain = g;
      src.connect(g);
      g.connect(opts.music && ACW.music ? ACW.music : c.destination);
      if (handle._stopped()) return;
      const begin = () => {
        if (handle._stopped()) return;
        try {
          src.start(0);
        } catch (e) {
          handle._emit("error");
          return;
        }
        handle.startedAt = performance.now();
        handle.duration = buf.duration;
        handle.buf = buf;
        handle._attach(src);
      };
      if (c.state !== "running") {
        let fired = false;
        const once = () => {
          if (!fired) {
            fired = true;
            begin();
          }
        };
        try {
          c.resume().then(once, once);
        } catch (e) {
          once();
        }
        setTimeout(once, 1200);
      } else begin();
    };
    const k = bareKey(path);
    if (BUF[k]) go2(BUF[k]);
    else decodeClip(path).then(go2);
  }
  var musicHandle = null;
  var musicName = "";
  var MASTER = { muted: false };
  var musicWant = false;
  var ducked = false;
  var musicVol = 0.5;
  function playMusic(key, { loop = true, vol = 0.5 } = {}) {
    const path = MUSIC[key];
    if (!path || musicName === key || MASTER.muted) return;
    stopMusic();
    musicName = key;
    musicVol = vol;
    if (key === "start") {
      try {
        const raw = RAW[bareKey(path)];
        const url = raw ? URL.createObjectURL(new Blob([raw], { type: "audio/mpeg" })) : A(path);
        const el = new Audio(url);
        el.loop = loop;
        el.volume = vol;
        titleEl = el;
        const pr = el.play();
        if (pr && pr.catch) pr.catch(() => {
          titleEl = null;
          startWebMusic(path, loop, vol);
        });
        return;
      } catch (e) {
        titleEl = null;
      }
    }
    startWebMusic(path, loop, vol);
  }
  var titleEl = null;
  function startWebMusic(path, loop, vol) {
    const h = new ClipHandle();
    h.volume = vol;
    musicHandle = h;
    startClip(h, path, { loop, music: true });
  }
  function stopMusic() {
    if (titleEl) {
      try {
        titleEl.pause();
        titleEl.currentTime = 0;
      } catch (e) {
      }
      titleEl = null;
    }
    if (musicHandle) {
      try {
        musicHandle.pause();
      } catch (e) {
      }
    }
    musicHandle = null;
    musicName = "";
    ducked = false;
  }
  function duckMusic(on) {
    if (ducked === on) return;
    ducked = on;
    if (musicHandle) musicHandle.setVolume(on ? musicVol * 0.24 : musicVol);
  }
  function sfx(key, vol = 0.85) {
    if (MASTER.muted) return;
    const path = MUSIC[key];
    if (!path) return;
    const h = new ClipHandle();
    h.volume = vol;
    startClip(h, path, { loop: false });
  }
  var curVoice = null;
  function voice(name) {
    if (MASTER.muted) return null;
    try {
      if (curVoice) {
        try {
          curVoice.pause();
        } catch (e) {
        }
      }
      const h = new ClipHandle();
      curVoice = h;
      h.volume = 1;
      duckMusic(true);
      h.addEventListener("ended", () => duckMusic(false));
      h.addEventListener("error", () => duckMusic(false));
      startClip(h, "assets/audio/" + name + ".mp3", { loop: false });
      return h;
    } catch (e) {
      return null;
    }
  }
  function stopVoice() {
    if (curVoice) {
      try {
        curVoice.pause();
      } catch (e) {
      }
      curVoice = null;
    }
  }
  var roboOpenV = 0;
  var roboOpenAt = 0;
  var lastLevel = -1;
  function roboMouthOpen() {
    const nowT = performance.now();
    if (nowT - roboOpenAt < 6) return roboOpenV;
    roboOpenAt = nowT;
    const L = curVoice ? curVoice.level() : -1;
    lastLevel = L;
    const target = L < 0 ? Math.sin(performance.now() / 1e3 * 16) > 0.2 ? 0.8 : 0.1 : L < 0.02 ? 0 : Math.min(1, L / 0.1);
    roboOpenV += (target - roboOpenV) * 0.5;
    const trc = window.__tr;
    if (trc) trc.push([Math.round(nowT), +L.toFixed(4), +roboOpenV.toFixed(3)]);
    return roboOpenV;
  }
  function mouthBigOpen() {
    roboMouthOpen();
    return lastLevel < 0 ? roboOpenV > 0.3 : lastLevel > 0.13;
  }
  function drawRoboFace(ctx, im, x, y, w, h, open) {
    ctx.drawImage(im, x, y, w, h);
    if (open < 0.1) return;
    const mx = x + w * 0.414, my = y + h * 0.376;
    ctx.save();
    ctx.fillStyle = "#0b1419";
    ctx.beginPath();
    ctx.ellipse(mx, my, w * 0.085, h * 0.06, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.shadowColor = "#4fe3ff";
    ctx.shadowBlur = w * 0.05;
    ctx.fillStyle = "#43d9f5";
    ctx.beginPath();
    ctx.ellipse(mx, my, w * 0.06, h * (8e-3 + 0.034 * open), 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  function drawTalkMouth(ctx, key, mx, mouthY, hw, headH, open) {
    if (open < 0.08) return;
    const skin = skinFor(key);
    const rx = hw * 0.245, ry = headH * 0.07;
    ctx.save();
    ctx.translate(mx, mouthY);
    ctx.scale(rx, ry);
    const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, 1);
    grad.addColorStop(0, skin);
    grad.addColorStop(0.78, skin);
    grad.addColorStop(1, "rgba(247,177,132,0)");
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, 1, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
    ctx.save();
    ctx.fillStyle = "rgba(60,26,20,.92)";
    ctx.beginPath();
    ctx.ellipse(mx, mouthY, headH * 0.038, headH * (0.014 + 0.034 * open), 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  var CAST = {
    // zain-fore is the same art cut at the rolled cuff: his coat's sleeves and rolled cuffs are
    // painted into the torso, so the arm sprite only carries the blue shirt cuff and the hand.
    // The rig values pin that forearm under the coat cuff instead of stacking a second cuff on it.
    zain: {
      head: "zain-head",
      head2: "zain-head2",
      torso: "zain-torso",
      armL: "zain-fore",
      armR: "zain-fore",
      legL: "zain-legL",
      legR: "zain-legR",
      rig: { armW: 0.094, armY: -0.4567, armX: 0.084, sway: 0.3 }
    },
    // her T-shirt neckline is a crew neck painted into the torso, so the neck column must be
    // exactly as wide as that neckline's neck or the two widths step at the collar
    layla: {
      head: "layla-head",
      head2: "layla-head2",
      torso: "layla-torso",
      armL: "layla-armL",
      armR: "layla-armR",
      legL: "layla-legL",
      legR: "layla-legR",
      rig: { neckW: 0.05 }
    },
    aunt: { head: "aunt-head", head2: "aunt-head2", torso: "aunt-torso", armL: "aunt-armL", armR: "aunt-armR", legL: "aunt-legL", legR: "aunt-legR" },
    boy: { head: "boy-head", head2: "boy-head2", torso: "boy-torso", armL: "boy-armL", armR: "boy-armR", legL: "boy-legL", legR: "boy-legR" },
    girl: { head: "head", head2: "head2", torso: "torso", armL: "armL", armR: "armR", legL: "legL", legR: "legR" }
  };
  var HEAD_DROP = { aunt: 0.022, girl: 0.112, layla: 0.046, auntcoat: 0.046 };
  function playerParts() {
    const P = GAME.player;
    const g = P.gender === "girl";
    const c = P.color | 0;
    const parts = g ? { ...CAST.girl } : { ...CAST.boy };
    if (c > 0) {
      parts.torso = `${g ? "g" : "b"}-torso-${c}`;
      parts.armL = `${g ? "g" : "b"}-armL-${c}`;
      parts.armR = `${g ? "g" : "b"}-armR-${c}`;
    }
    const headKey = (g ? P.head === "hijab" ? "g-hijab" : "g-hair" : P.head === "cap" ? "b-cap" : "b-short") + (P.goggles ? "-gog" : "-nog");
    parts.head = headKey;
    parts.head2 = headKey;
    parts.side = [0, 1, 2, 3, 4].map((i) => `spr-${headKey}-${i}`);
    const tone = Math.min(1, P.tone | 0);
    if (g && P.head !== "hijab") parts.side = parts.side.map((k) => cutBand(k, Math.round(88 * LS), Math.round(98 * LS)));
    {
      for (const k of ["head", "head2", "torso", "armL", "armR"]) parts[k] = toneKey(parts[k], tone);
      parts.side = parts.side.map((k) => toneKey(k, tone));
    }
    return parts;
  }
  var GAME = {
    player: { name: "", gender: "boy", head: "cap", goggles: false, color: 0, tone: 0 },
    stageIndex: 0
  };
  var FACE = {
    "head": { my: 0.62, ey: 0.43 },
    "head2": { my: 0.62, ey: 0.43 },
    "g-hijab-gog": { my: 0.595, ey: 0.445 },
    "g-hijab-nog": { my: 0.595, ey: 0.445 },
    "g-hair-gog": { my: 0.575, ey: 0.445 },
    "g-hair-nog": { my: 0.575, ey: 0.445 },
    "b-cap-gog": { my: 0.805, ey: 0.63 },
    "b-cap-nog": { my: 0.805, ey: 0.63 },
    "b-short-gog": { my: 0.785, ey: 0.63 },
    "b-short-nog": { my: 0.785, ey: 0.63 },
    "zain-head": { my: 0.665, ey: 0.56 },
    "zain-head2": { my: 0.665, ey: 0.56 },
    "layla-head": { my: 0.72, ey: 0.62 },
    "layla-head2": { my: 0.72, ey: 0.62 },
    "aunt-head": { my: 0.7, ey: 0.6 },
    "aunt-head2": { my: 0.7, ey: 0.6 },
    "boy-head": { my: 0.82, ey: 0.6 },
    "boy-head2": { my: 0.82, ey: 0.6 }
  };
  var SKIN_TONE = {
    "g-hijab-gog": "#efa872",
    "g-hijab-nog": "#f5a76d",
    "g-hair-gog": "#f5a66a",
    "g-hair-nog": "#f4a76f",
    "b-cap-gog": "#fbad82",
    "b-cap-nog": "#fda475",
    "b-short-gog": "#fab282",
    "b-short-nog": "#fba877",
    "head": "#f5b184",
    "head2": "#f5b184",
    "boy-head": "#fbb083",
    "boy-head2": "#fbb083",
    "zain-head": "#f3b189",
    "zain-head2": "#f3b189",
    "layla-head": "#f7b48c",
    "layla-head2": "#f7b48c",
    "aunt-head": "#f6b992",
    "aunt-head2": "#f6b992"
  };
  var TONE_MUL = [[1, 1, 1], [0.8, 0.78, 0.78]];
  var TONE_SWATCH = ["#f5b184", "#c48e6a"];
  function skinFor(key) {
    const [base, t] = key.split("@");
    const hex = SKIN_TONE[base] || "#f7b184";
    const m = TONE_MUL[+t || 0];
    const n = parseInt(hex.slice(1), 16);
    const ch = [n >> 16 & 255, n >> 8 & 255, n & 255].map((v, i) => Math.round(v * m[i]));
    return `rgb(${ch[0]},${ch[1]},${ch[2]})`;
  }
  function cutBand(key, a, b) {
    const src = IMG[key];
    if (!src) return key;
    const k = `${key}#c`;
    if (IMG[k]) return k;
    const w = src.naturalWidth || src.width, h = src.naturalHeight || src.height;
    if (!w || !h) return key;
    const cv = document.createElement("canvas");
    cv.width = w;
    cv.height = h;
    const x = cv.getContext("2d");
    x.drawImage(src, 0, a, w, h - a, 0, 0 + 0, w, h - a);
    x.clearRect(0, 0, w, h);
    x.drawImage(src, 0, b, w, h - b, 0, b, w, h - b);
    x.drawImage(src, 0, 0, w, a, 0, b - a, w, a);
    cv.naturalWidth = w;
    cv.naturalHeight = h;
    cv.src = k;
    IMG[k] = cv;
    return k;
  }
  function toneKey(key, tone) {
    if (!IMG[key]) return key;
    const k = `${key}@${tone}`;
    if (IMG[k]) return k;
    const src = IMG[key];
    const w = src.naturalWidth || src.width, h = src.naturalHeight || src.height;
    if (!w || !h) return key;
    const cv = document.createElement("canvas");
    cv.width = w;
    cv.height = h;
    const x = cv.getContext("2d");
    x.drawImage(src, 0, 0);
    try {
      const d = x.getImageData(0, 0, w, h);
      const px = d.data, m = TONE_MUL[tone];
      for (let i = 0; i < px.length; i += 4) {
        const r = px[i], g = px[i + 1], b = px[i + 2];
        const row = Math.floor(i / 4 / w) / h;
        if (key.includes("torso")) continue;
        if (/arm[LR]/.test(key) && row < 0.76) continue;
        if (px[i + 3] < 8 || r < 150) continue;
        const gr = g / r, br = b / r;
        if (gr >= (tone > 0 ? 0.52 : 0.58) && gr <= 0.82 && br >= (tone > 0 ? 0.3 : 0.34) && br <= 0.72 && b < g) {
          let g2 = g, b2 = b;
          const dev = Math.max(Math.abs(gr - 0.71), Math.abs(br - 0.53));
          if (tone > 0 && dev > 0.025) {
            const t = Math.min(1, (dev - 0.025) / 0.05);
            const rr = r * 0.92;
            b2 = b + (rr * 0.53 - b) * t;
            g2 = g + (rr * 0.71 - g) * t;
          } else if (br < 0.52) {
            const t = Math.min(1, (0.52 - br) / 0.1) * 0.8;
            b2 = b + (r * 0.53 - b) * t;
            g2 = g + (r * 0.71 - g) * t;
          }
          px[i] = r * m[0];
          px[i + 1] = g2 * m[1];
          px[i + 2] = b2 * m[2];
        }
      }
      x.putImageData(d, 0, 0);
    } catch (e) {
      return key;
    }
    cv.naturalWidth = w;
    cv.naturalHeight = h;
    cv.src = k;
    IMG[k] = cv;
    return k;
  }
  var Actor = class _Actor {
    kind;
    parts;
    x;
    y;
    height;
    facing = 1;
    talking = false;
    coat = false;
    walking = false;
    phase = 0;
    targetX;
    alpha = 1;
    bobExtra = 0;
    expr = 0;
    pose = "stand";
    dim = false;
    t = 0;
    speed = 260;
    constructor(kind, opts = {}) {
      this.kind = kind;
      this.x = opts.x ?? VW / 2;
      this.targetX = this.x;
      this.y = opts.y ?? 745;
      this.height = (opts.height ?? 400) * 1.1 * (opts.noShrink ? 1 : 0.9);
      this.facing = opts.facing ?? 1;
      this.alpha = opts.alpha ?? 1;
      this.dim = !!opts.dim;
      this.coat = !!opts.coat && kind === "aunt";
      this.parts = opts.parts || (this.coat ? { ...CAST.layla, head: "aunt-head", head2: "aunt-head2" } : kind === "player" ? playerParts() : CAST[kind]);
    }
    get partsResolved() {
      return this.kind === "player" ? playerParts() : this.parts;
    }
    walkTo(x, speed = 340) {
      this.targetX = x;
      this.speed = speed;
      this.facing = x >= this.x ? 1 : -1;
      if (Math.abs(this.targetX - this.x) <= 1.2) {
        this.x = this.targetX;
        this.walking = false;
        return Promise.resolve();
      }
      return new Promise((res) => {
        this._arrive = res;
      });
    }
    update(dt) {
      this.t += dt;
      const dx = this.targetX - this.x;
      if (Math.abs(dx) > 1.2) {
        const step = Math.min(Math.abs(dx), (this.speed || 260) * dt);
        this.x += Math.sign(dx) * step;
        this.walking = true;
        this.phase += Math.max(step * 0.055, dt * 4.2);
      } else {
        this.x = this.targetX;
        if (this.walking) {
          this.walking = false;
          this.phase = 0;
          if (this._arrive) {
            const r = this._arrive;
            this._arrive = null;
            r();
          }
        }
      }
    }
    /* the speaker gets a soft glow that follows the figure's own outline: the
     * figure is drawn on a scratch canvas, then drawn again with a blurred
     * shadow, which a canvas shapes from the picture's own alpha */
    draw(ctx, tt) {
      if (!this.talking) {
        this.drawBody(ctx, tt);
        return;
      }
      let off = _Actor._off;
      if (!off) off = _Actor._off = document.createElement("canvas");
      const cv = ctx.canvas;
      if (off.width !== cv.width || off.height !== cv.height) {
        off.width = cv.width;
        off.height = cv.height;
      }
      const octx = off.getContext("2d");
      octx.setTransform(1, 0, 0, 1, 0, 0);
      octx.clearRect(0, 0, off.width, off.height);
      const tr = ctx.getTransform();
      octx.setTransform(tr);
      this.drawBody(octx, tt);
      const pulse = 0.5 + 0.5 * Math.sin(tt * 4.2);
      ctx.save();
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      const k = tr.a || 1;
      ctx.shadowColor = "rgba(255,214,110,0.95)";
      ctx.shadowBlur = (16 + 14 * pulse) * k;
      ctx.drawImage(off, 0, 0);
      ctx.shadowBlur = (8 + 6 * pulse) * k;
      ctx.drawImage(off, 0, 0);
      ctx.restore();
    }
    drawBody(ctx, tt) {
      const P = this.partsResolved;
      const head = IMG[P.head];
      const torso = IMG[P.torso];
      const armL = IMG[P.armL] || IMG[P.armR];
      const legLi = IMG[P.legL] || IMG[P.legR];
      const legRi = IMG[P.legR] || IMG[P.legL];
      if (!head || !torso || !armL || !legLi) return;
      const H = this.height;
      const torsoW = H * 0.25;
      const torsoH = torsoW * (torso.height / torso.width);
      const headH = H * 0.3;
      const legH = H * 0.42;
      const legWl = legH * (legLi.width / legLi.height);
      const legWr = legH * (legRi.width / legRi.height);
      const legGap = H * 0.063;
      const RIG = this.coat ? CAST.layla.rig : this.kind !== "player" && CAST[this.kind] && CAST[this.kind].rig || null;
      const armH = H * (RIG && RIG.armW ? RIG.armW * (armL.height / armL.width) : 0.3);
      const armW = RIG && RIG.armW ? H * RIG.armW : armH * (armL.width / armL.height);
      const legTop = -legH;
      const torsoBottom = legTop + H * 0.095;
      const torsoTop = torsoBottom - torsoH;
      const shoulderY = torsoTop + torsoH * 0.13;
      const armTopY = RIG && RIG.armY != null ? H * RIG.armY : shoulderY;
      const dropKey = this.coat ? "auntcoat" : this.kind === "player" ? P.gender === "girl" ? "girl" : "boy" : this.kind;
      const headDrop = H * (HEAD_DROP[dropKey] || 0);
      const headBottom = torsoTop + H * 0.03 + headDrop;
      const headTop = headBottom - headH;
      const p = this.phase;
      const walkAmp = this.walking ? 1 : 0;
      const swing = Math.sin(p) * walkAmp;
      const still = !this.walking && this.pose !== "walk";
      const armA = (this.walking ? swing * 0.3 : 0.135 + Math.sin(tt * 1.2 + this.x * 0.03) * 0.016) * (RIG && RIG.sway != null ? RIG.sway : 1);
      const bob = -Math.abs(Math.sin(p)) * 4 * walkAmp + Math.sin(tt * 1.7 + this.x) * 1.2 + this.bobExtra;
      const breath = 1 + Math.sin(tt * 1.6 + this.x * 0.1) * 6e-3;
      const talkBob = this.talking ? -Math.abs(Math.sin(this.t * 9)) * 2 : 0;
      ctx.save();
      ctx.globalAlpha = 0.2 * this.alpha;
      ctx.fillStyle = "#000";
      ctx.beginPath();
      ctx.ellipse(this.x, this.y + 4, this.height * 0.26, this.height * 0.055, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      const side = P.side;
      if (side && (this.walking || this.pose === "walk")) {
        const ci = Math.min(side.length - 1, Math.max(0, GAME.player.color | 0));
        const spr = IMG[side[ci]];
        if (spr && spr.naturalWidth) {
          const sc = this.height * 0.99 / spr.height;
          const stepBob = -Math.abs(Math.sin(this.phase * 2)) * 4;
          ctx.save();
          ctx.globalAlpha = this.alpha;
          ctx.translate(this.x, this.y + stepBob);
          ctx.rotate(this.facing * 0.02);
          ctx.scale(sc * this.facing, sc);
          ctx.drawImage(spr, -spr.width / 2, -spr.height);
          ctx.restore();
          return;
        }
      }
      ctx.save();
      ctx.globalAlpha = this.alpha;
      ctx.translate(this.x, this.y + bob);
      ctx.scale(this.facing * (this.dim ? 0.99 : 1), breath);
      if (this.walking) ctx.rotate(this.facing * 0.015);
      const part = (im, cx, topY, w, h, ang = 0, above = 0, flip = false) => {
        ctx.save();
        ctx.translate(cx, topY);
        if (ang) ctx.rotate(ang);
        if (flip) ctx.scale(-1, 1);
        ctx.drawImage(im, -w / 2, -above, w, h);
        ctx.restore();
      };
      const shiftX = still ? H * 0.011 : 0;
      const tilt = still ? 0.01 : 0;
      if (still) {
        ctx.translate(shiftX, 0);
        ctx.rotate(tilt);
      }
      ctx.save();
      part(legLi, -legGap, legTop, legWl, legH, still ? -0.02 : 0);
      part(legRi, legGap, legTop, legWr, legH, still ? 0.014 : 0);
      ctx.restore();
      ctx.save();
      ctx.fillStyle = skinFor(P.head);
      const neckW = H * (RIG && RIG.neckW ? RIG.neckW : 0.072);
      const neckTop = headTop + headH * 0.84;
      const neckBot = torsoTop + H * 0.05 + headDrop;
      roundRect(ctx, -neckW / 2, neckTop, neckW, Math.max(H * 0.02, neckBot - neckTop), neckW * 0.3);
      ctx.fill();
      ctx.restore();
      ctx.save();
      ctx.translate(0, torsoTop + torsoH * 0.5);
      const tScale = 0.82;
      ctx.drawImage(torso, -torsoW * tScale / 2, -torsoH * 0.5, torsoW * tScale, torsoH);
      ctx.restore();
      const armX = RIG && RIG.armX != null ? H * RIG.armX : torsoW * 0.5 - armW * 0.34;
      part(armL, armX, armTopY, armW, armH, -armA, 0, true);
      part(armL, -armX, armTopY, armW, armH, armA, 0);
      const altHead = IMG[P.head2];
      const hasAlt = !!altHead && altHead !== head;
      const mOpen = this.talking ? roboMouthOpen() : 0;
      const useAlt = hasAlt && this.talking && mouthBigOpen();
      const hImg = useAlt ? altHead : head;
      const hw = headH * (hImg.width / hImg.height);
      ctx.save();
      ctx.translate(0, headTop + headH + talkBob);
      ctx.drawImage(hImg, -hw / 2, -headH, hw, headH);
      ctx.restore();
      const face = FACE[P.head] || { my: 0.7, ey: 0.59 };
      const mouthY = headTop + talkBob + headH * face.my;
      if (!hasAlt && this.talking) drawTalkMouth(ctx, P.head, 0, mouthY, hw, headH, mOpen);
      ctx.restore();
    }
  };
  function roundRect(ctx, x, y, w, h, r) {
    const rr = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + rr, y);
    ctx.arcTo(x + w, y, x + w, y + h, rr);
    ctx.arcTo(x + w, y + h, x, y + h, rr);
    ctx.arcTo(x, y + h, x, y, rr);
    ctx.arcTo(x, y, x + w, y, rr);
    ctx.closePath();
  }
  function softGlow(ctx, x, y, rx, ry, t, color = "255,211,107") {
    const pul = 0.5 + 0.5 * Math.sin(t * 4);
    ctx.save();
    ctx.translate(x, y);
    ctx.scale(1, ry / rx);
    const gr = ctx.createRadialGradient(0, 0, rx * 0.15, 0, 0, rx * (1 + 0.06 * pul));
    gr.addColorStop(0, `rgba(${color},${0.38 + 0.2 * pul})`);
    gr.addColorStop(0.6, `rgba(${color},${0.18 + 0.1 * pul})`);
    gr.addColorStop(1, `rgba(${color},0)`);
    ctx.fillStyle = gr;
    ctx.beginPath();
    ctx.arc(0, 0, rx * (1 + 0.06 * pul), 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  }
  function shapeGlow(ctx, x, y, w, h, t, rad = 18) {
    const pul = 0.5 + 0.5 * Math.sin(t * 4);
    ctx.save();
    ctx.shadowColor = "rgba(255,214,110,1)";
    ctx.strokeStyle = `rgba(255,226,150,${0.55 + 0.3 * pul})`;
    ctx.lineWidth = 3;
    for (const b of [26 + 14 * pul, 10]) {
      ctx.shadowBlur = b;
      roundRect(ctx, x, y, w, h, rad);
      ctx.stroke();
    }
    ctx.restore();
  }
  function wrap(ctx, text2, maxW) {
    const words = String(text2).split(" ");
    const lines = [];
    let line = "";
    for (const w of words) {
      const test = line ? line + " " + w : w;
      if (ctx.measureText(test).width > maxW && line) {
        lines.push(line);
        line = w;
      } else line = test;
    }
    if (line) lines.push(line);
    return lines;
  }
  function text(ctx, str, x, y, opts = {}) {
    const size = opts.size || 22;
    const weight = opts.weight || 700;
    ctx.save();
    ctx.direction = "rtl";
    ctx.textAlign = opts.align || "right";
    ctx.textBaseline = opts.baseline || "middle";
    ctx.font = `${weight} ${size}px Cairo, Tahoma, sans-serif`;
    if (opts.shadow) {
      ctx.shadowColor = "rgba(0,0,0,.55)";
      ctx.shadowBlur = opts.shadow;
      ctx.shadowOffsetY = 2;
    }
    ctx.fillStyle = opts.color || "#fff8ec";
    ctx.fillText(str, x, y);
    ctx.restore();
  }
  var Stage = class {
    manualTap = false;
    actors = [];
    hotspots = [];
    drags = [];
    props = [];
    propDrag = null;
    choices = null;
    dialogue = null;
    timers = [];
    particles = [];
    bg = null;
    bgKey = "";
    bgDim = 0.45;
    bgZoom = 1;
    bgScale = 1;
    bgY = 0;
    buttons = [];
    panel = null;
    onDraw = null;
    onTop = null;
    onUpdate = null;
    hud = "";
    gems = 0;
    // arcade gem-collect effect: flyGems launches one flyer per ~10 earned
    // (cap 10); they swoop into the counter, which ticks up as each lands
    gemFlyers = [];
    // perf: blur once into an offscreen cache per bg/size, then cheap drawImage
    _blurCache = {};
    visBot = 960;
    btnDy = 0;
    noLift = false;
    visTop = 0;
    // top edge of the visible area in stage coordinates (negative crop on short phones)
    gemPulse = 0;
    cd = null;
    startCd(max = 15) {
      this.cd = { t: 0, max };
    }
    stopCd() {
      this.cd = null;
    }
    _blurred(im, key, w, h, blur) {
      const k = key + "|" + Math.round(w) + "x" + Math.round(h);
      let e = this._blurCache[k];
      if (!e) {
        const keys = Object.keys(this._blurCache);
        if (keys.length > 5) delete this._blurCache[keys[0]];
        const cv = document.createElement("canvas");
        cv.width = Math.max(1, Math.round(w));
        cv.height = Math.max(1, Math.round(h));
        const c = cv.getContext("2d");
        try {
          c.filter = blur;
        } catch (e2) {
        }
        c.drawImage(im, 0, 0, cv.width, cv.height);
        e = { cv, w: cv.width, h: cv.height };
        this._blurCache[k] = e;
      }
      return e;
    }
    flyGems(x, y, total) {
      const n = Math.max(1, Math.min(6, total));   // always ~6 flyers, any amount
      const per = Math.floor(total / n);
      for (let i = 0; i < n; i++) {
        this.gemFlyers.push({
          x: x + (Math.random() - 0.5) * 100,
          y: y + (Math.random() - 0.5) * 44,
          t: -(i * 0.07),
          v: i === n - 1 ? total - per * (n - 1) : per
        });
      }
    }
    roboHint = null;
    roboT = 0;
    onMissTap = null;
    toast = null;
    shakeT = 0;
    flashT = 0;
    flashColor = "#fff";
    drag = null;
    pointer = { x: -99, y: -99 };
    time = 0;
    reset() {
      this.actors = [];
      this.hotspots = [];
      this.drags = [];
      this.props = [];
      this.propDrag = null;
      this.buttons = [];
      this.choices = null;
      this.dialogue = null;
      this.timers = [];
      this.particles = [];
      this.panel = null;
      this.onDraw = null;
      this.onTop = null;
      this.onUpdate = null;
      this.hud = "";
      this.cd = null;
      this.roboHint = null;
      this.roboT = 0;
      this.onMissTap = null;
      this.toast = null;
      this.drag = null;
    }
    setBg(key, dim = 0.45, zoom = 1, scale = 1, yOff = 0) {
      this.bgKey = key;
      this.bg = IMG[key] || null;
      this.bgDim = dim;
      this.bgZoom = zoom;
      this.bgScale = scale;
      this.bgY = yOff;
    }
    button(o) {
      return new Promise((res) => {
        this.buttons.push({ h: 62, ...o, res, done: false });
      });
    }
    add(kind, opts = {}) {
      const a = new Actor(kind, opts);
      this.actors.push(a);
      return a;
    }
    wait(ms) {
      return new Promise((res) => this.timers.push({ t: ms / 1e3, res }));
    }
    walkTo(actor, x, speed = 300) {
      return actor.walkTo(x, speed);
    }
    say(lines) {
      return new Promise((res) => {
        this.dialogue = { lines, i: -1, typed: 0, shown: "", hold: 0, done: false, res, audioEnded: true };
        this._nextLine();
      });
    }
    _nextLine() {
      const d = this.dialogue;
      d.i++;
      if (d.i >= d.lines.length) {
        this._endDialogue();
        return;
      }
      const ln = d.lines[d.i];
      d.typed = 0;
      d.shown = "";
      d.hold = 0;
      d.age = 0;
      d.audioEnded = true;
      d.audio = null;
      this.actors.forEach((a) => a.talking = false);
      const who = ln.who;
      if (who && who !== "narr") {
        const a = this.actors.find((x) => x.kind === who);
        if (a) a.talking = true;
      }
      if (ln.audio) {
        const au = voice(ln.audio);
        const li = d.i;
        d.audio = au;
        d.audioEnded = !au;
        if (au) {
          const mine = () => this.dialogue === d && d.i === li && d.audio === au;
          au.addEventListener("ended", () => {
            if (mine()) d.audioEnded = true;
          });
          au.addEventListener("error", () => {
            if (mine()) d.audioEnded = true;
            duckMusic(false);
          });
          setTimeout(() => {
            if (mine() && !au.started && !au._stopped()) d.audioEnded = true;
          }, 2e4);
          setTimeout(() => {
            if (mine()) d.audioEnded = true;
          }, 25e3);
        }
      }
    }
    _advance() {
      const d = this.dialogue;
      if (!d) return;
      if (d.typed < (d.lines[d.i]?.text || "").length) {
        d.typed = 1e9;
        return;
      }
      if (d.audio && !d.audioEnded) return;
      if (this.manualTap && (d.age || 0) < Math.max(3, (d.lines[d.i]?.text || "").length * 0.07) * 0.5) return;
      if (d.audio) {
        try {
          d.audio.pause();
        } catch (e) {
        }
        duckMusic(false);
      }
      this._nextLine();
    }
    _endDialogue() {
      const d = this.dialogue;
      if (!d) return;
      this.actors.forEach((a) => a.talking = false);
      this.dialogue = null;
      duckMusic(false);
      d.res();
    }
    /* clear any half-finished dialogue/choices/buttons so a question can't be
     * blocked by state left over from the narration that came before it */
    resetInput() {
      const d = this.dialogue;
      this.dialogue = null;
      this.choices = null;
      this.buttons = [];
      this.drags = [];
      if (d) {
        try {
          d.res();
        } catch (e) {
        }
      }
    }
    ask(options) {
      return new Promise((res) => {
        this.choices = { options, res };
      });
    }
    tapTarget(o) {
      if (!o.hidden && typeof o.y === "number" && o.y > this.visBot - 60) o = { ...o, y: this.visBot - 60 };
      return new Promise((res) => {
        this.hotspots.push({ ...o, res, done: false });
      });
    }
    dragItem(o) {
      return new Promise((res) => {
        this.drags.push({ ...o, res, done: false });
      });
    }
    /* scene-owned draggable props: the scene draws them, the stage moves them
     * and snaps them home when the finger lifts */
    prop(o) {
      const pr = { r: 48, ...o };
      pr.x = o.x ?? o.homeX;
      pr.y = o.y ?? o.homeY;
      this.props.push(pr);
      return pr;
    }
    burst(x, y, color = "#ffd36b", n = 16, spread = 160) {
      for (let i = 0; i < n; i++) {
        const a = Math.random() * Math.PI * 2;
        const s = 40 + Math.random() * spread;
        this.particles.push({
          x,
          y,
          vx: Math.cos(a) * s,
          vy: Math.sin(a) * s - 60,
          life: 0.6 + Math.random() * 0.6,
          max: 1.2,
          color,
          r: 2 + Math.random() * 3.5,
          kind: "spark"
        });
      }
    }
    confetti(n = 90) {
      for (let i = 0; i < n; i++) {
        this.particles.push({
          x: Math.random() * VW,
          y: -20 - Math.random() * 300,
          vx: (Math.random() - 0.5) * 60,
          vy: 90 + Math.random() * 160,
          life: 3.2,
          max: 3.2,
          color: ["#ffd36b", "#ff8f6b", "#7ad1a4", "#8fb8ff", "#ff9fd1"][i % 5],
          r: 3 + Math.random() * 4,
          kind: "confetti",
          rot: Math.random() * 6,
          spin: (Math.random() - 0.5) * 8
        });
      }
    }
    shake(t = 0.35) {
      this.shakeT = t;
    }
    flash(color = "#fff", t = 0.25) {
      this.flashT = t;
      this.flashColor = color;
    }
    toastMsg(str, ms = 1600) {
      this.toast = { str, t: ms / 1e3 };
    }
    /* ---------------- input ---------------- */
    onDown(p) {
      if (this.roboHint && !this.dialogue && Math.hypot(p.x - (VW - 52), p.y - 168) < 46) {
        this.roboT = this.roboT > 0 ? 0 : 7;
        return;
      }
      for (const b of this.buttons) {
        if (b.done && !b.keep) continue;
        if (p.x > b.x && p.x < b.x + b.w && p.y > b.y + this.btnDy && p.y < b.y + b.h + this.btnDy) {
          if (b.hold) {
            this.heldBtn = b;
            b.held = true;
            if (b.onHold) b.onHold(true);
            return;
          }
          if (!b.keep) b.done = true;
          this.burst(b.x + b.w / 2, b.y + b.h / 2, "#ffe6a6", 8, 70);
          if (b.onTap) b.onTap();
          if (b.res) b.res();
          return;
        }
      }
      if (this.dialogue) {
        if (p.x > 22 && p.x < 142 && p.y > this.dlgY() - 52 && p.y < this.dlgY() - 8) {
          const d = this.dialogue;
          if (d.audio) {
            try {
              d.audio.pause();
            } catch (e) {
            }
          }
          duckMusic(false);
          d.i = d.lines.length;
          this._endDialogue();
          return;
        }
        this._advance();
        return;
      }
      if (this.choices) return;
      for (const pr of this.props) {
        if (pr.locked) continue;
        if (Math.hypot(p.x - pr.x, p.y - pr.y) < (pr.r || 48)) {
          this.propDrag = pr;
          pr.dragging = true;
          pr.ret = null;
          return;
        }
      }
      for (const d of this.drags) {
        if (d.done) continue;
        const dx = p.x - d.x, dy = p.y - d.y;
        if (Math.hypot(dx, dy) < (d.r || 62)) {
          this.drag = { item: d, dx: 0, dy: 0 };
          return;
        }
      }
      for (const b of this.buttons) {
        if (b.done && !b.keep) continue;
        if (p.x > b.x && p.x < b.x + b.w && p.y > b.y + this.btnDy && p.y < b.y + b.h + this.btnDy) {
          if (b.hold) {
            this.heldBtn = b;
            b.held = true;
            if (b.onHold) b.onHold(true);
            return;
          }
          if (!b.keep) b.done = true;
          this.burst(b.x + b.w / 2, b.y + b.h / 2, "#ffe6a6", 8, 70);
          if (b.onTap) b.onTap();
          if (b.res) b.res();
          return;
        }
      }
      let best = null, bestD = 1e9;
      for (const h of this.hotspots) {
        if (h.done) continue;
        const dd = Math.hypot(p.x - h.x, p.y - h.y);
        if (dd < (h.r || 60) && dd < bestD) {
          best = h;
          bestD = dd;
        }
      }
      if (best) {
        best.done = true;
        this.burst(best.x, best.y, "#ffe6a6", 10, 90);
        if (best.onTap) best.onTap();
        if (best.res) best.res();
      } else if (this.onMissTap && !this.dialogue) this.onMissTap(p);
    }
    onMove(p) {
      this.pointer = p;
    }
    heldBtn = null;
    onUp(p) {
      if (this.heldBtn) {
        const hb = this.heldBtn;
        this.heldBtn = null;
        hb.held = false;
        if (hb.onHold) hb.onHold(false);
      }
      if (this.propDrag) {
        const pr = this.propDrag;
        this.propDrag = null;
        pr.dragging = false;
        const zone2 = (pr.zones || []).find((z) => Math.hypot(p.x - z.x, p.y - z.y) < (z.r || 70));
        pr.ret = { x: p.x, y: p.y, t: 0 };
        if (zone2) {
          if (pr.onDrop) pr.onDrop(zone2);
        } else if (pr.onMiss) pr.onMiss();
        return;
      }
      const dr = this.drag;
      if (!dr) return;
      this.drag = null;
      const item = dr.item;
      const zone = item.zones ? item.zones.find((z) => Math.hypot(p.x - z.x, p.y - z.y) < (z.r || 70)) : null;
      if (zone && item.onDrop) {
        item.done = true;
        this.burst(zone.x, zone.y, "#b6f0c8", 12, 110);
        item.onDrop(zone);
        if (item.res) item.res();
      }
    }
    /* ---------------- loop ---------------- */
    update(dt) {
      this.time += dt;
      this.actors.forEach((a) => a.update(dt));
      for (const pr of this.props) {
        if (!pr.ret) continue;
        pr.ret.t += dt;
        const k = Math.min(1, pr.ret.t / 0.24);
        const e = 1 - Math.pow(1 - k, 3);
        pr.x = pr.ret.x + ((pr.homeX ?? pr.x) - pr.ret.x) * e;
        pr.y = pr.ret.y + ((pr.homeY ?? pr.y) - pr.ret.y) * e;
        if (k >= 1) pr.ret = null;
      }
      if (this.onUpdate) this.onUpdate(dt);
      this.timers = this.timers.filter((t) => {
        t.t -= dt;
        if (t.t <= 0) {
          t.res();
          return false;
        }
        return true;
      });
      if (this.dialogue) {
        const d = this.dialogue;
        const ln = d.lines[d.i];
        if (ln) {
          const full = ln.text || "";
          d.typed += dt * 75;
          const n = Math.min(full.length, Math.floor(d.typed));
          d.shown = full.slice(0, n);
          if (d.audio && !d.audioEnded && d.audio.startedAt && performance.now() - d.audio.startedAt > d.audio.duration * 1e3 + 1500) d.audioEnded = true;
          d.age = (d.age || 0) + dt;
          const floor = d.audio ? 1.2 : Math.max(2, full.length * 0.045);
          if (n >= full.length && d.audioEnded) {
            d.hold += dt;
            const wait = this.manualTap ? d.audio ? 2 : 3.2 : d.audio ? 0.35 : 1.5;
            if (d.hold > wait && d.age > floor) this._nextLine();
          }
        }
      }
      this.particles = this.particles.filter((p) => {
        p.life -= dt;
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (p.kind === "spark") p.vy += 260 * dt;
        if (p.kind === "confetti") {
          p.vy += 40 * dt;
          p.rot += p.spin * dt;
        }
        return p.life > 0;
      });
      this.gemFlyers = this.gemFlyers.filter((f) => {
        f.t += dt;
        if (f.t >= 0.55) {
          this.gems += f.v;
          this.gemPulse = 0.6;
          return false;
        }
        return true;
      });
      if (this.shakeT > 0) this.shakeT -= dt;
      if (this.cd) this.cd.t += dt;
      if (this.gemPulse > 0) this.gemPulse -= dt;
      if (this.flashT > 0) this.flashT -= dt;
      if (this.roboT > 0) this.roboT -= dt;
      if (this.toast) {
        this.toast.t -= dt;
        if (this.toast.t <= 0) this.toast = null;
      }
    }
    // the whole canvas gets the scene background, cover-fitted: the phone container
    // is wider than 9:16, so drawing the background only inside the letterboxed area
    // left bright bands at the sides that read as a stray picture behind the characters
    drawBgCover(ctx, cw, ch) {
      const im = this.bg;
      ctx.save();
      if (!im) {
        ctx.fillStyle = "#140f0a";
        ctx.fillRect(0, 0, cw, ch);
        ctx.restore();
        return;
      }
      const zoom = 1 + Math.sin(this.time * 0.12) * 0.012 * this.bgZoom;
      const sc0 = Math.max(cw / im.width, ch / im.height) * this.bgScale;
      const e = this._blurred(im, "cover|" + im.src + "|" + this.bgScale, im.width * sc0, im.height * sc0, "blur(18px) saturate(.9)");
      const w = e.w * zoom, h = e.h * zoom;
      ctx.globalAlpha = 0.9;
      ctx.drawImage(e.cv, (cw - w) / 2, ch - h + this.bgY * sc0 * zoom, w, h);
      ctx.globalAlpha = 1;
      ctx.fillStyle = `rgba(14,9,5,${Math.min(0.92, this.bgDim + 0.22)})`;
      ctx.fillRect(0, 0, cw, ch);
      const g = ctx.createLinearGradient(0, ch * 0.55, 0, ch);
      g.addColorStop(0, "rgba(10,6,3,0)");
      g.addColorStop(1, "rgba(10,6,3,0.75)");
      ctx.fillStyle = g;
      ctx.fillRect(0, ch * 0.55, cw, ch * 0.45);
      ctx.restore();
    }
    draw(ctx) {
      const t = this.time;
      ctx.save();
      if (this.shakeT > 0) {
        const s = this.shakeT * 10;
        ctx.translate((Math.random() - 0.5) * s, (Math.random() - 0.5) * s);
      }
      if (this.bg) {
        const im = this.bg;
        const zoom = 1 + Math.sin(t * 0.12) * 0.012 * this.bgZoom;
        // background: soft fill + sharp art + dim + gradient are static per scene,
        // rendered ONCE into a plate; the breathing zoom is applied at blit time
        const pk = "plate|" + im.src + "|" + this.bgScale + "|" + this.bgY + "|" + this.bgDim;
        let plate = this._blurCache[pk];
        if (!plate) {
          const keys = Object.keys(this._blurCache);
          if (keys.length > 5) delete this._blurCache[keys[0]];
          const cv = document.createElement("canvas");
          cv.width = VW;
          cv.height = VH;
          const c = cv.getContext("2d");
          c.save();
          c.globalAlpha = 0.55;
          const fsc0 = Math.max(VW / im.width, VH / im.height) * 1.15;
          try {
            c.filter = "blur(10px)";
          } catch (e2) {
          }
          c.drawImage(im, (VW - im.width * fsc0) / 2, (VH - im.height * fsc0) / 2 - 60, im.width * fsc0, im.height * fsc0);
          try {
            c.filter = "none";
          } catch (e2) {
          }
          c.restore();
          const sw0 = VW * this.bgScale, sh0 = im.height / im.width * VW * this.bgScale;
          c.drawImage(im, (VW - sw0) / 2, VH - sh0 + this.bgY, sw0, sh0);
          c.fillStyle = `rgba(14,9,5,${this.bgDim})`;
          c.fillRect(0, 0, VW, VH);
          const g = c.createLinearGradient(0, VH * 0.55, 0, VH);
          g.addColorStop(0, "rgba(10,6,3,0)");
          g.addColorStop(1, "rgba(10,6,3,0.75)");
          c.fillStyle = g;
          c.fillRect(0, VH * 0.55, VW, VH * 0.45);
          plate = { cv, w: VW, h: VH };
          this._blurCache[pk] = plate;
        }
        // anchored at the bottom edge so the ground line stays put while breathing
        ctx.drawImage(plate.cv, (VW - VW * zoom) / 2, VH - VH * zoom, VW * zoom, VH * zoom);
      } else {
        ctx.fillStyle = "#140f0a";
        ctx.fillRect(0, 0, VW, VH);
      }
      if (this.panel) this.drawPanel(ctx);
      if (this.onDraw) this.onDraw(ctx);
      this.actors.forEach((a) => a.draw(ctx, t));
      if (this.onTop) this.onTop(ctx);
      this.particles.forEach((p) => {
        ctx.save();
        ctx.globalAlpha = Math.max(0, Math.min(1, p.life / p.max));
        ctx.fillStyle = p.color;
        if (p.kind === "confetti") {
          ctx.translate(p.x, p.y);
          ctx.rotate(p.rot);
          ctx.fillRect(-p.r, -p.r * 0.5, p.r * 2, p.r);
        } else {
          ctx.beginPath();
          ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.restore();
      });
      this.drawButtons(ctx);
      this.drawHotspots(ctx);
      this.drawDrags(ctx);
      this.drawProps(ctx);
      this.drawChoices(ctx);
      this.drawDialogue(ctx);
      if (this.dialogue) {
        const sk = 660;
        roundRect(ctx, 22, sk, 120, 44, 22);
        ctx.fillStyle = "rgba(20,13,7,.72)";
        ctx.fill();
        text(ctx, "\u062A\u062E\u0637\u0651\u064A \u23ED", 82, sk + 23, { size: 18, align: "center", color: "#ffe6b8" });
      }
      if (this.roboHint && !this.dialogue) this.drawRobo(ctx);
      if (this.hud) this.drawHud(ctx);
      if (this.gems > 0) {
        const gp = 1 + Math.max(0, this.gemPulse) * 0.5;
        ctx.save();
        const gy = Math.max(36, this.visTop + 34);
        ctx.translate(76, gy);
        ctx.scale(gp, gp);
        roundRect(ctx, -62, -20, 124, 40, 20);
        ctx.fillStyle = "rgba(20,12,6,.82)";
        ctx.fill();
        ctx.strokeStyle = "rgba(127,224,255,.8)";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.beginPath();
        ctx.moveTo(-42, -11);
        ctx.lineTo(-30, -11);
        ctx.lineTo(-24, -3);
        ctx.lineTo(-36, 11);
        ctx.lineTo(-48, -3);
        ctx.closePath();
        ctx.fillStyle = "#7fe0ff";
        ctx.fill();
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();
        text(ctx, String(this.gems), 86, Math.max(36, this.visTop + 34), { size: 20, align: "center", weight: 900, color: "#bff0ff" });
      }
      for (const f of this.gemFlyers) {
        if (f.t < 0) continue;
        const k = Math.min(1, f.t / 0.55);
        const e = k * k * k;
        const gy2 = Math.max(36, this.visTop + 34);
        const gx = f.x + (76 - f.x) * e;
        const gyy = f.y + (gy2 - f.y) * e - Math.sin(k * Math.PI) * 36;
        const s2 = 1.35 - 0.75 * k;
        ctx.save();
        ctx.translate(gx, gyy);
        ctx.scale(s2, s2);
        ctx.beginPath();
        ctx.moveTo(-6, -11);
        ctx.lineTo(6, -11);
        ctx.lineTo(12, -3);
        ctx.lineTo(0, 11);
        ctx.lineTo(-12, -3);
        ctx.closePath();
        ctx.fillStyle = "#7fe0ff";
        ctx.fill();
        ctx.strokeStyle = "#fff";
        ctx.lineWidth = 1.5;
        ctx.stroke();
        ctx.restore();
      }
      if (this.cd) {
        const rem = Math.max(0, 1 - this.cd.t / this.cd.max);
        ctx.save();
        roundRect(ctx, 120, 61, 300, 8, 4);
        ctx.fillStyle = "rgba(20,12,6,.6)";
        ctx.fill();
        if (rem > 0) {
          roundRect(ctx, 120, 61, 300 * rem, 8, 4);
          ctx.fillStyle = rem > 0.33 ? "#ffd36b" : "#ff9d5c";
          ctx.fill();
        }
        ctx.restore();
        if (rem <= 0) text(ctx, "\u062E\u062F \u0648\u0642\u062A\u0643\u060C \u0645\u0641\u064A\u0634 \u0627\u0633\u062A\u0639\u062C\u0627\u0644", 270, 82, { size: 16, align: "center", color: "#ffe9bd", shadow: 6 });
      }
      if (this.toast) {
        ctx.save();
        ctx.globalAlpha = Math.min(1, this.toast.t * 3);
        ctx.font = "700 19px Cairo, Tahoma, sans-serif";
        const w = ctx.measureText(this.toast.str).width + 44;
        roundRect(ctx, VW / 2 - w / 2, 96, w, 46, 23);
        ctx.fillStyle = "rgba(20,12,6,.9)";
        ctx.fill();
        ctx.strokeStyle = "rgba(255,211,107,.5)";
        ctx.stroke();
        text(ctx, this.toast.str, VW / 2, 120, { size: 19, align: "center" });
        ctx.restore();
      }
      if (this.flashT > 0) {
        ctx.save();
        ctx.globalAlpha = Math.min(0.8, this.flashT * 2);
        ctx.fillStyle = this.flashColor;
        ctx.fillRect(0, 0, VW, VH);
        ctx.restore();
      }
      ctx.restore();
    }
    drawPanel(ctx) {
      const p = this.panel;
      ctx.save();
      ctx.shadowColor = "rgba(0,0,0,.45)";
      ctx.shadowBlur = 30;
      ctx.shadowOffsetY = 10;
      roundRect(ctx, p.x, p.y, p.w, p.h, 28);
      const g = ctx.createLinearGradient(0, p.y, 0, p.y + p.h);
      g.addColorStop(0, "#fffaf0");
      g.addColorStop(1, "#f2e4cc");
      ctx.fillStyle = g;
      ctx.fill();
      ctx.shadowColor = "transparent";
      ctx.lineWidth = 3;
      ctx.strokeStyle = "rgba(217,130,43,.55)";
      ctx.stroke();
      if (p.title) {
        ctx.save();
        ctx.direction = "rtl";
        ctx.font = "700 20px Cairo, Tahoma, sans-serif";
        const w = ctx.measureText(p.title).width + 36;
        roundRect(ctx, p.x + p.w / 2 - w / 2, p.y - 22, w, 44, 22);
        ctx.fillStyle = "#d9822b";
        ctx.fill();
        ctx.restore();
        text(ctx, p.title, p.x + p.w / 2, p.y + 1, { size: 20, align: "center", color: "#1b120a" });
      }
      ctx.restore();
    }
    drawButtons(ctx) {
      let mb = -1;
      for (const b of this.buttons) {
        if (b.done && !b.keep) continue;
        mb = Math.max(mb, b.y + b.h);
      }
      this.btnDy = mb > 0 && !this.noLift ? Math.min(0, this.visBot - 12 - mb) : 0;
      this.noLift = false;
      ctx.save();
      ctx.translate(0, this.btnDy);
      try {
        this.drawButtons0(ctx);
      } finally {
        ctx.restore();
      }
    }
    drawButtons0(ctx) {
      for (const b of this.buttons) {
        if (b.done && !b.keep) continue;
        const active = b.active !== false;
        roundRect(ctx, b.x, b.y, b.w, b.h, b.h / 2);
        const g = ctx.createLinearGradient(0, b.y, 0, b.y + b.h);
        if (b.kind === "ghost") {
          g.addColorStop(0, "rgba(255,246,230,.16)");
          g.addColorStop(1, "rgba(255,246,230,.08)");
        } else {
          g.addColorStop(0, b.held ? "#ffb04a" : active ? "#ffd88a" : "#9c8f7d");
          g.addColorStop(1, b.held ? "#ff7a1a" : active ? "#e8a13a" : "#7d7367");
        }
        ctx.fillStyle = g;
        ctx.fill();
        ctx.lineWidth = 2.5;
        ctx.strokeStyle = b.kind === "ghost" ? "rgba(255,211,107,.5)" : "rgba(120,66,18,.45)";
        ctx.stroke();
        text(ctx, b.label, b.x + b.w / 2, b.y + b.h / 2 + 1, {
          size: b.size || 22,
          align: "center",
          color: b.kind === "ghost" ? "#ffe6b8" : "#22150a"
        });
      }
    }
    drawHotspots(ctx) {
      const t = this.time;
      for (const h of this.hotspots) {
        if (h.done && !h.keep) continue;
        if (h.hidden && !(this.roboT > 0)) continue;
        const r = h.r || 60;
        if (h.rect) shapeGlow(ctx, h.rect.x, h.rect.y, h.rect.w, h.rect.h, t, h.rect.r || 18);
        else softGlow(ctx, h.x, h.y, r * 1.1, r * 0.95, t);
        if (h.label && !h.hidden) {
          ctx.save();
          ctx.font = "700 17px Cairo, Tahoma, sans-serif";
          const w = ctx.measureText(h.label).width + 26;
          const y = h.labelAbove ? h.y - r - 16 : h.y + r + 16;
          roundRect(ctx, h.x - w / 2, y - 16, w, 32, 16);
          ctx.fillStyle = "rgba(18,11,6,.86)";
          ctx.fill();
          ctx.strokeStyle = "rgba(255,211,107,.45)";
          ctx.lineWidth = 1.5;
          ctx.stroke();
          ctx.restore();
          text(ctx, h.label, h.x, y, { size: 17, align: "center" });
        }
      }
    }
    drawProps(ctx) {
      for (const pr of this.props) {
        if (pr.hidden) continue;
        const x = pr.dragging ? this.pointer.x : pr.x;
        const y = pr.dragging ? this.pointer.y : pr.y;
        if (pr.zones && !pr.dragging && !pr.locked) {
          for (const z of pr.zones) {
            softGlow(ctx, z.x, z.y, (z.r || 70) * 1.05, (z.r || 70) * 0.95, this.time);
          }
        }
        if (pr.draw) pr.draw(ctx, x, y, !!pr.dragging);
      }
    }
    drawDrags(ctx) {
      for (const d of this.drags) {
        if (d.done) continue;
        const dragging = this.drag && this.drag.item === d;
        const x = dragging ? this.pointer.x : d.x;
        const y = dragging ? this.pointer.y : d.y;
        if (d.zones && !dragging) {
          for (const z of d.zones) {
            softGlow(ctx, z.x, z.y, (z.r || 70) * 1.05, (z.r || 70) * 0.95, this.time);
            if (z.label) text(ctx, z.label, z.x, z.y + (z.r || 70) + 18, { size: 16, align: "center", color: "#5a3a1c" });
          }
        }
        ctx.save();
        if (dragging) {
          ctx.shadowColor = "rgba(0,0,0,.4)";
          ctx.shadowBlur = 18;
        }
        if (d.hidden) {
          ctx.restore();
        } else if (d.chip) {
          ctx.font = "700 21px Cairo, Tahoma, sans-serif";
          const w = ctx.measureText(d.label).width + 44;
          roundRect(ctx, x - w / 2, y - 26, w, 52, 26);
          const g2 = ctx.createLinearGradient(0, y - 26, 0, y + 26);
          g2.addColorStop(0, "#ffe9bd");
          g2.addColorStop(1, "#eab459");
          ctx.fillStyle = g2;
          ctx.fill();
          ctx.lineWidth = 2.5;
          ctx.strokeStyle = "rgba(120,66,18,.5)";
          ctx.stroke();
          ctx.restore();
          text(ctx, d.label, x, y + 1, { size: 21, align: "center", color: "#2a1a0c" });
          continue;
        }
        const im = d.img ? IMG[d.img] : null;
        if (im) {
          const hh = d.h || 120;
          const ww = im.width / im.height * hh;
          ctx.drawImage(im, x - ww / 2, y - hh / 2, ww, hh);
        } else {
          roundRect(ctx, x - 60, y - 30, 120, 60, 16);
          ctx.fillStyle = "#d9822b";
          ctx.fill();
        }
        ctx.restore();
        if (d.label) {
          ctx.save();
          ctx.font = "700 17px Cairo, Tahoma, sans-serif";
          const w = ctx.measureText(d.label).width + 24;
          roundRect(ctx, x - w / 2, y + (d.h || 120) / 2 + 6, w, 30, 15);
          ctx.fillStyle = "rgba(18,11,6,.85)";
          ctx.fill();
          ctx.restore();
          text(ctx, d.label, x, y + (d.h || 120) / 2 + 22, { size: 17, align: "center" });
        }
      }
    }
    drawChoices(ctx) {
      if (!this.choices) return;
      const opts = this.choices.options;
      const bw = 420, bh = 62, gap = 14;
      const totalH = opts.length * bh + (opts.length - 1) * gap;
      let y = Math.min(VH - 150 - totalH, 620);
      const x = VW / 2 - bw / 2;
      opts.forEach((o, i) => {
        const by = y + i * (bh + gap);
        roundRect(ctx, x, by, bw, bh, 20);
        const g = ctx.createLinearGradient(0, by, 0, by + bh);
        g.addColorStop(0, "#ffd88a");
        g.addColorStop(1, "#e8a13a");
        ctx.fillStyle = g;
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = "rgba(120,66,18,.45)";
        ctx.stroke();
        text(ctx, o.label, VW / 2, by + bh / 2 + 1, { size: 22, align: "center", color: "#22150a" });
      });
    }
    /* top of the dialogue box: 712 on a full frame, lifted on short frames so the whole box (and the skip button above it) stays on screen */
    dlgY() {
      return 712;
    }
    drawDialogue(ctx) {
      const d = this.dialogue;
      if (!d) return;
      const ln = d.lines[d.i];
      if (!ln) return;
      const px = 14, pw = VW - 28, ph = 232;
      const py = this.dlgY();
      ctx.save();
      ctx.shadowColor = "rgba(0,0,0,.5)";
      ctx.shadowBlur = 26;
      ctx.shadowOffsetY = 8;
      roundRect(ctx, px, py, pw, ph, 26);
      ctx.fillStyle = "rgba(22,14,8,.94)";
      ctx.fill();
      ctx.shadowColor = "transparent";
      ctx.lineWidth = 2.5;
      ctx.strokeStyle = "rgba(255,211,107,.42)";
      ctx.stroke();
      ctx.restore();
      const who = ln.who;
      if (who && who !== "narr") {
        const P = who === "player" ? playerParts() : CAST[who];
        const im = who === "robo" ? IMG["robo-img"] : who === "hassan" ? IMG["hassan-head"] : P ? IMG[P.head] : null;
        if (im) {
          ctx.save();
          ctx.beginPath();
          ctx.arc(px + pw - 74, py + 66, 54, 0, Math.PI * 2);
          ctx.fillStyle = "rgba(255,246,230,.12)";
          ctx.fill();
          ctx.clip();
          const hh = 128, ww = im.width / im.height * hh;
          if (who === "robo") drawRoboFace(ctx, im, px + pw - 74 - ww / 2, py + 66 - hh / 2 + 6 - Math.abs(Math.sin(performance.now() / 1e3 * 9)) * 2, ww, hh, roboMouthOpen());
          else ctx.drawImage(im, px + pw - 74 - ww / 2, py + 66 - hh / 2 + 6, ww, hh);
          ctx.restore();
          ctx.beginPath();
          ctx.arc(px + pw - 74, py + 66, 54, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(255,211,107,.6)";
          ctx.lineWidth = 2.5;
          ctx.stroke();
        }
      }
      const nameStr = who === "player" ? GAME.player.name || "\u0623\u0646\u062A" : who === "narr" ? "" : who === "aunt" ? "\u062E\u0627\u0644\u062A\u0648 \u0633\u0644\u0645\u0649" : who === "robo" ? "\u0631\u0648\u0628\u0648" : who === "hassan" ? "\u0639\u0645 \u062D\u0633\u0646" : who === "layla" ? "\u0644\u064A\u0644\u0649" : "\u0632\u064A\u0646";
      const textRight = who && who !== "narr" ? px + pw - 142 : px + pw - 26;
      if (nameStr) {
        ctx.save();
        ctx.direction = "rtl";
        ctx.font = "900 20px Cairo, Tahoma, sans-serif";
        const w = ctx.measureText(nameStr).width + 28;
        roundRect(ctx, textRight - w, py - 16, w, 34, 17);
        ctx.fillStyle = "#d9822b";
        ctx.fill();
        ctx.restore();
        text(ctx, nameStr, textRight - 14, py + 1, { size: 20, align: "right", color: "#1b120a", weight: 900 });
      }
      ctx.save();
      ctx.direction = "rtl";
      ctx.font = "700 22px Cairo, Tahoma, sans-serif";
      let fs = 22, lh = 34;
      let lines = wrap(ctx, d.shown, textRight - (px + 30));
      const full = ln.text || d.shown;
      for (const [f, h] of [[22, 34], [20, 30], [18, 27], [16, 24]]) {
        fs = f;
        lh = h;
        ctx.font = `700 ${f}px Cairo, Tahoma, sans-serif`;
        lines = wrap(ctx, full, textRight - (px + 30));
        if (lines.length * h <= ph - 62 - 34) break;
      }
      let topOff = 62;
      if (who === "hassan") {
        ctx.font = `700 ${fs}px Cairo, Tahoma, sans-serif`;
        if (wrap(ctx, full, textRight - (px + 30)).length >= 3) {
          fs = 18;
          lh = 23;
          topOff = 30;
        }
      }
      ctx.font = `700 ${fs}px Cairo, Tahoma, sans-serif`;
      lines = wrap(ctx, d.shown, textRight - (px + 30));
      ctx.restore();
      lines.forEach((l, i) => {
        text(ctx, l, textRight, py + topOff + i * lh, { size: fs, color: who === "narr" ? "#ffe9c2" : "#fff8ec", weight: who === "narr" ? 400 : 700 });
      });
      if (this.manualTap) {
        const ready = d.typed >= (ln.text || "").length && (!d.audio || d.audioEnded) && (d.age || 0) >= Math.max(3, (ln.text || "").length * 0.07) * 0.5;
        ctx.save();
        ctx.globalAlpha = ready ? 1 : 0.4;
        roundRect(ctx, px + 16, py + ph - 52, 124, 40, 20);
        ctx.fillStyle = ready ? "#ffc247" : "#8a6a30";
        ctx.fill();
        ctx.restore();
        ctx.save();
        ctx.globalAlpha = ready ? 1 : 0.55;
        text(ctx, "\u062A\u0627\u0628\u0639  \u203A", px + 78, py + ph - 31, { size: 20, align: "center", color: "#2a1a08", weight: 900 });
        ctx.restore();
      } else if (d.typed >= (ln.text || "").length) {
        const a = 0.5 + Math.sin(this.time * 5) * 0.4;
        ctx.save();
        ctx.globalAlpha = a;
        text(ctx, "\u062A\u0627\u0628\u0639  \u203A", px + 24, py + ph - 24, { size: 17, align: "left", color: "#ffd36b" });
        ctx.restore();
      }
    }
    drawRobo(ctx) {
      const im = IMG["robo-img"];
      const cx = VW - 52, cy = 168 + Math.sin(this.time * 2.2) * 4, r = 36;
      ctx.save();
      ctx.shadowColor = "rgba(80,220,255,.9)";
      ctx.shadowBlur = this.roboT > 0 ? 26 : 14;
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.fillStyle = "#10222c";
      ctx.fill();
      ctx.restore();
      if (im) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.clip();
        const hh = r * 2.3, ww = im.width / im.height * hh;
        ctx.drawImage(im, cx - ww * 0.52, cy - hh * 0.5, ww, hh);
        ctx.restore();
      }
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.strokeStyle = "#7fe8ff";
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.save();
      ctx.fillStyle = "rgba(12,28,40,.82)";
      roundRect(ctx, cx - 30, cy + r + 6, 60, 24, 12);
      ctx.fill();
      ctx.restore();
      text(ctx, "\u062A\u0644\u0645\u064A\u062D", cx, cy + r + 19, { size: 15, align: "center", color: "#ffffff", weight: 900, shadow: 0 });
      if (this.roboT > 0) {
        ctx.save();
        ctx.direction = "rtl";
        ctx.font = "700 18px Cairo, Tahoma, sans-serif";
        const words = this.roboHint.split(" ");
        const lines = [];
        let cur = "";
        for (const w of words) {
          const t = cur ? cur + " " + w : w;
          if (ctx.measureText(t).width > 300 && cur) {
            lines.push(cur);
            cur = w;
          } else cur = t;
        }
        if (cur) lines.push(cur);
        const bw = 340, bh = 24 + lines.length * 28, bx = VW - bw - 16, by = cy + r + 38;
        roundRect(ctx, bx, by, bw, bh, 18);
        ctx.fillStyle = "rgba(10,28,38,.94)";
        ctx.fill();
        ctx.strokeStyle = "#7fe8ff";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();
        lines.forEach((l, i) => text(ctx, l, bx + bw - 18, by + 30 + i * 28, { size: 18, align: "right", color: "#e8fbff" }));
        text(ctx, "\u0631\u0648\u0628\u0648", bx + 40, by + 4, { size: 14, align: "center", color: "#7fe8ff" });
      }
    }
    drawHud(ctx) {
      const pn = this.panel;
      if (pn && pn.title) {
        const hy0 = Math.max(0, this.visTop - 4);
        if (18 + hy0 + 36 + 6 > pn.y - 22) return;
      }
      ctx.save();
      ctx.direction = "rtl";
      ctx.font = "700 16px Cairo, Tahoma, sans-serif";
      const w = ctx.measureText(this.hud).width + 40;
      const hy = Math.max(0, this.visTop - 4);
      roundRect(ctx, VW / 2 - w / 2, 18 + hy, w, 36, 18);
      ctx.fillStyle = "rgba(16,10,5,.7)";
      ctx.fill();
      ctx.strokeStyle = "rgba(255,211,107,.28)";
      ctx.lineWidth = 1.5;
      ctx.stroke();
      ctx.restore();
      text(ctx, this.hud, VW / 2, 37 + hy, { size: 16, align: "center", color: "#ffe6b8" });
    }
  };

  // src/game/script.ts
  var S = new Stage();
  var BG = ["bg-cafe", "bg-lab", "bg-map", "bg-mural", "bg-mural-fixed", "bg-natron"];
  var PARTS = ["zain", "layla", "aunt", "boy"];
  var GIRL = ["head", "head2", "torso", "armL", "armR", "legL", "legR"];
  var HEADS = ["b-cap-gog", "b-cap-nog", "b-short-gog", "b-short-nog", "g-hair-gog", "g-hair-nog", "g-hijab-gog", "g-hijab-nog"];
  var TONE = [];
  for (const c of [1, 2, 3, 4]) {
    TONE.push(`b-torso-${c}`, `b-armL-${c}`, `b-armR-${c}`);
  }
  for (const c of [1, 2, 3, 4]) {
    TONE.push(`g-torso-${c}`, `g-armL-${c}`, `g-armR-${c}`);
  }
  var SPR = [];
  for (const v of ["b-cap", "b-short", "g-hair", "g-hijab"]) for (const g of ["nog", "gog"]) for (let i = 0; i < 5; i++) SPR.push(`spr-${v}-${g}-${i}`);
  var SCI = [
    "1-cup-sugar-before",
    "2-cup-sugar-after",
    "3-cup-salt-before",
    "4-cup-salt-after",
    "5-cup-soap-before",
    "6-cup-soap-after",
    "6-litmus-lemon-before",
    "7-litmus-lemon-after",
    "8-litmus-soap-before",
    "9-litmus-soap-after",
    "10-litmus-salt-nochange",
    "7-litmus-neutral",
    "8-litmus-acid",
    "9-litmus-base",
    "glass-lemon",
    "glass-soap",
    "glass-salt",
    "glass-hcl",
    "glass-leak"
  ];
  var VOICE_CLIPS = [
    "zain-thirsty.mp3",
    "aunt-wait.mp3",
    "1-start-theme-v2.mp3",
    "2-transition-tick-wood.mp3",
    "intro-narr.mp3",
    "intro-layla.mp3",
    "intro-zain.mp3",
    "intro-aunt.mp3",
    "intro-robo.mp3",
    "aunt-predict-hcl.mp3",
    "aunt-concl-hcl.mp3",
    "aunt-leak-intro2.mp3",
    "intro-player.mp3",
    "hassan-1s.mp3",
    "hassan-2l.mp3",
    "aunt-mural-intro.mp3",
    "aunt-mural-lab.mp3",
    "aunt-why-heat.mp3",
    "aunt-sep-q.mp3",
    "aunt-sep-bravo.mp3",
    "aunt-sep-wrong.mp3",
    "aunt-wrong-order.mp3",
    "layla-counter-pour.mp3",
    "layla-evap-more.mp3",
    "zain-cola-ask.mp3",
    "aunt-cola-try.mp3",
    "2-transition-tick-wood.mp3",
    "3-success-mallets.mp3",
    "aunt-evap1.mp3",
    "aunt-evap2.mp3",
    "aunt-lab.mp3",
    "aunt-predict-lemon.mp3",
    "aunt-predict-soap.mp3",
    "aunt-predict-salt.mp3",
    "aunt-concl-acid2.mp3",
    "aunt-concl-base2.mp3",
    "aunt-concl-neutral2.mp3",
    "aunt-leak-concl.mp3",
    "layla-map.mp3",
    "zain-map.mp3",
    "zain-flame.mp3",
    "aunt-gas-q.mp3",
    "aunt-gas-hold2.mp3",
    "aunt-gas-concl.mp3",
    "aunt-natron1.mp3",
    "aunt-natron-q.mp3",
    "layla-natron-wrong2.mp3",
    "aunt-natron3b.mp3",
    "aunt-mumtaz.mp3",
    "aunt-powder-predict2.mp3",
    "zain-powder-q.mp3",
    "aunt-safety-taste.mp3",
    "aunt-safety-touch.mp3",
    "aunt-safety1.mp3",
    "aunt-win.mp3",
    "layla-base.mp3",
    "layla-cafe-ok.mp3",
    "layla-cafe1.mp3",
    "layla-cafe5.mp3",
    "layla-litmus-both.mp3",
    "layla-mural4.mp3",
    "layla-mural5.mp3",
    "layla-solve-ok2.mp3",
    "aunt-evap3b.mp3",
    "layla-decision-q.mp3",
    "narr-end.mp3",
    "zain-acid.mp3",
    "zain-cafe3.mp3",
    "zain-cafe4.mp3",
    "zain-mural2.mp3",
    "zain-nudge2.mp3",
    "zain-res-base-magic.mp3",
    "zain-res-acid-wow.mp3",
    "zain-res-neutral-where.mp3",
    "aunt-res-neutral.mp3",
    "aunt-res-neutral-examples2.mp3",
    "zain-mural3b.mp3",
    "zain-none.mp3"
  ];
  function registerAssets() {
    if (!LITE) BG.forEach((k) => queueImage(k, `assets/img/${k}.jpg`));
    PARTS.forEach((k) => ["head", "head2", "torso", "armL", "armR", "legL", "legR"].forEach((p) => queueImage(`${k}-${p}`, `assets/img/${k}-${p}.webp`)));
    queueImage("hassan", "assets/img/hassan.webp");
    queueImage("hassan-head", "assets/img/hassan-head.webp");
    queueImage("robo-img", "assets/img/bg-robo.jpg");
    queueImage("zain-fore", "assets/img/zain-fore.webp");
    GIRL.forEach((p) => queueImage(p, `assets/img/${p}.webp`));
    HEADS.forEach((k) => queueImage(k, `assets/img/${k}.webp`));
    TONE.forEach((k) => queueImage(k, `assets/img/${k}.webp`));
    SCI.forEach((k) => queueImage(k, `assets/img/${k}.webp`));
    SPR.forEach((k) => queueImage(k, `assets/img/${k}.webp`));
    if (LITE) BG.forEach((k) => queueImage(k, `assets/img/${k}.jpg`));
  }
  function title(msg) {
    S.hud = msg;
  }
  async function walkGroup(list, secs = 5) {
    for (const [a, x] of list) {
      a.x = x;
      a.targetX = x;
      a.walking = false;
    }
    await S.wait(120);
  }
  async function curtain() {
    S.flash("#0d0805", 0.25);
    await S.wait(180);
  }
  var SCENES = {};
  var ROBO_HINTS = {
    map: "\u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0627\u0644\u0645\u0643\u0627\u0646 \u0627\u0644\u0644\u064A \u0639\u0644\u064A\u0647 \u0627\u0644\u062F\u0627\u064A\u0631\u0629 \u0627\u0644\u062F\u0647\u0628\u064A\u0629\u060C \u0647\u0648 \u062F\u0647 \u0627\u0644\u0647\u062F\u0641 \u0627\u0644\u062D\u0627\u0644\u064A.",
    hassan: "\u0639\u0645 \u062D\u0633\u0646 \u0647\u064A\u062F\u064A\u0646\u0627 \u0639\u064A\u0646\u0629 \u0627\u0644\u0635\u0627\u0628\u0648\u0646. \u0627\u0633\u062D\u0628 \u0627\u0644\u0625\u0632\u0627\u0632\u0629 \u0646\u0627\u062D\u064A\u0629 \u0634\u062E\u0635\u064A\u062A\u0643.",
    cafe: "\u0627\u0644\u0645\u064A\u0629 \u0648\u0627\u0644\u0633\u0643\u0631 \u0645\u0639 \u0628\u0639\u0636 \u0628\u064A\u0639\u0645\u0644\u0648\u0627 \u0645\u062D\u0644\u0648\u0644. \u0627\u0633\u062D\u0628 \u0627\u0644\u0625\u0628\u0631\u064A\u0642 \u0644\u0644\u0643\u0648\u0628\u0627\u064A\u0629 \u0627\u0644\u0623\u0648\u0644\u060C \u0648\u0628\u0639\u062F\u064A\u0646 \u0628\u0631\u0637\u0645\u0627\u0646 \u0627\u0644\u0633\u0643\u0631.",
    safety: "\u0641\u0643\u0631: \u0623\u064A \u062A\u0635\u0631\u0641 \u0628\u064A\u062D\u0645\u064A \u0639\u064A\u0646\u064A\u0643 \u0648\u0625\u064A\u062F\u064A\u0643 \u0648\u0645\u0634 \u0628\u064A\u0639\u0631\u0636\u0643 \u0644\u062E\u0637\u0631\u061F",
    mural: "\u062F\u0648\u0631 \u0639\u0644\u0649 \u062D\u0627\u062C\u0627\u062A \u063A\u0631\u064A\u0628\u0629 \u0641\u064A \u0627\u0644\u062C\u062F\u0627\u0631\u064A\u0629: \u0642\u0634\u0631\u0629 \u0628\u064A\u0636\u0627\u060C \u0628\u0642\u0639\u0629 \u0631\u0637\u0628\u0629\u060C \u0648\u0646\u0642\u0637 \u0645\u064A\u0627\u0647.",
    litmus: "\u0627\u0644\u0648\u0631\u0642\u0629 \u0627\u0644\u0632\u0631\u0642\u0627 \u0628\u062A\u062D\u0645\u0631 \u0645\u0639 \u0627\u0644\u062D\u0645\u0636\u060C \u0648\u0627\u0644\u0648\u0631\u0642\u0629 \u0627\u0644\u062D\u0645\u0631\u0627 \u0628\u062A\u0632\u0631\u0642 \u0645\u0639 \u0627\u0644\u0642\u0627\u0639\u062F\u0629\u060C \u0648\u0627\u0644\u0645\u062A\u0639\u0627\u062F\u0644 \u0645\u0627\u0628\u064A\u063A\u064A\u0631\u0634 \u062D\u0627\u062C\u0629.",
    leak: "\u0627\u0644\u0648\u0631\u0642\u0629 \u0627\u0644\u062D\u0645\u0631\u0627 \u0628\u062A\u0632\u0631\u0642 \u0645\u0639 \u0627\u0644\u0642\u0627\u0639\u062F\u0629. \u0628\u0635 \u0639\u0644\u0649 \u0627\u0644\u0634\u0631\u064A\u0637\u064A\u0646.",
    sep: "\u0627\u0644\u0645\u0630\u064A\u0628 \u0647\u0648 \u0627\u0644\u0645\u0627\u0621. \u0625\u064A\u0647 \u0627\u0644\u0644\u064A \u064A\u062E\u0644\u064A \u0627\u0644\u0645\u0627\u0621 \u064A\u0633\u064A\u0628 \u0627\u0644\u0645\u0627\u062F\u0629 \u0627\u0644\u062F\u0627\u064A\u0628\u0629 \u0648\u0631\u0627\u0647\u061F \u0641\u0643\u0631 \u0641\u064A \u0627\u0644\u062D\u0631\u0627\u0631\u0629.",
    evap: "\u0631\u0627\u0642\u0628 \u0627\u0644\u0643\u0648\u0628\u0627\u064A\u0629 \u0643\u0648\u064A\u0633. \u0625\u064A\u0647 \u0627\u0644\u0644\u064A \u0628\u064A\u062A\u0628\u062E\u0631 \u0648\u0625\u064A\u0647 \u0627\u0644\u0644\u064A \u0628\u064A\u0641\u0636\u0644\u061F",
    gas: "\u0627\u0642\u0631\u0627 \u0643\u0644\u0627\u0645 \u0644\u064A\u0644\u0649 \u0648\u0632\u064A\u0646 \u0643\u0648\u064A\u0633\u060C \u0641\u064A\u0647 \u062F\u0644\u064A\u0644 \u062C\u0648\u0627\u0647.",
    decision: "\u0641\u0643\u0631 \u0641\u064A \u0627\u0644\u0644\u064A \u0634\u0641\u062A\u0647 \u0641\u064A \u0627\u0644\u062A\u062C\u0627\u0631\u0628 \u0642\u0628\u0644 \u0645\u0627 \u062A\u062E\u062A\u0627\u0631.",
    natron: "\u0631\u0643\u0632 \u0641\u064A \u0627\u0644\u062F\u0644\u064A\u0644 \u0627\u0644\u0644\u064A \u0641\u064A \u0627\u0644\u0635\u0648\u0631\u0629 \u0648\u0641\u064A \u0643\u0644\u0627\u0645 \u062E\u0627\u0644\u062A\u0648 \u0633\u0644\u0645\u0649."
  };
  var running = false;
  async function go(name) {
    const fn = SCENES[name];
    if (!fn) return;
    running = false;
    await curtain();
    S.reset();
    S.manualTap = name === "intro";
    if (name === "title" || name === "intro") {
      S.gems = 0;
      GAME.badge = false;
    }
    S.roboHint = ROBO_HINTS[name] || null;
    running = true;
    fn().catch((e) => console.error(e));
  }
  function musicToggleCY(top) {
    return top + (S.gems > 0 ? 96 : 34);
  }
  function drawMusicToggle(ctx, top) {
    const cx = 38, cy = musicToggleCY(top), r = 23;
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(18,11,6,.8)";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#ffd36b";
    ctx.stroke();
    ctx.restore();
    text(ctx, MASTER.muted ? "🔇" : "🔊", cx, cy + 1, { size: 22, align: "center" });
    text(ctx, "الصوت", cx, cy + r + 13, { size: 13, align: "center", weight: 900, color: "#ffe6b8", shadow: 4 });
  }
  function musicToggleHit(p) {
    const cy = musicToggleCY(S.visTop);
    return p.x > 6 && p.x < 70 && p.y > cy - 28 && p.y < cy + 48;
  }
  function flipMusic() {
    MASTER.muted = !MASTER.muted;
    if (MASTER.muted) {
      stopMusic();
      stopVoice();
    } else if (musicWant) {
      playMusic("start");
    }
    S.toastMsg(MASTER.muted ? "🔇 الصوت واقف" : "🔊 الصوت شغال");
  }
  async function titleScene() {
    S.setBg("bg-map", 0.25, 1.4);
    let t = 0;
    S.onUpdate = (dt) => {
      t += dt;
      if (Math.random() < dt * 1.2) {
        S.particles.push({ x: Math.random() * VW, y: VH + 10, vx: (Math.random() - 0.5) * 12, vy: -18 - Math.random() * 22, life: 7, max: 7, color: "rgba(255,226,170,.5)", r: 1.5 + Math.random() * 2, kind: "spark" });
      }
    };
    S.onDraw = (ctx) => {
      const g = ctx.createLinearGradient(0, 0, 0, VH);
      g.addColorStop(0, "rgba(12,8,4,.86)");
      g.addColorStop(0.45, "rgba(12,8,4,.35)");
      g.addColorStop(1, "rgba(12,8,4,.92)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, VW, VH);
      const bob = Math.sin(t * 1.4) * 4;
      text(ctx, "\u0632\u064A\u0627\u0631\u0629 \u062E\u0627\u0644\u062A\u0648 \u0633\u0644\u0645\u0649", VW / 2, 250 + bob, { size: 46, align: "center", weight: 900, color: "#ffe9bd", shadow: 18 });
      text(ctx, "\u0644\u063A\u0632 \u0627\u0644\u0645\u062A\u062D\u0641", VW / 2, 306 + bob, { size: 30, align: "center", weight: 700, color: "#f0b45a", shadow: 14 });
      text(ctx, "\u0644\u0639\u0628\u0629 \u0639\u0644\u0648\u0645: \u0627\u0644\u0645\u062D\u0627\u0644\u064A\u0644 \u0648\u0627\u0644\u062A\u0631\u0645\u064A\u0645", VW / 2, 356, { size: 19, align: "center", color: "#e8d3b4" });
    };
    const p = S.add("player", { x: VW / 2 - 196, y: 700, height: 292, facing: 1 });
    const z = S.add("zain", { x: VW / 2, y: 706, height: 288, facing: -1 });
    const l = S.add("layla", { x: VW / 2 + 196, y: 700, height: 294, facing: -1 });
    p.targetX = p.x;
    z.targetX = z.x;
    l.targetX = l.x;
    await S.button({ x: VW / 2 - 150, y: 760, w: 300, h: 68, label: "\u064A\u0644\u0627 \u0628\u064A\u0646\u0627", size: 26 });
    unlockAudio();
    musicWant = true;
    playMusic("start");
    S.toastMsg("\u{1F3B5} \u0627\u0644\u0645\u0648\u0633\u064A\u0642\u0649 \u0634\u063A\u0627\u0644\u0629");
    await S.wait(500);
    await S.button({ x: VW / 2 - 130, y: 760, w: 260, h: 68, label: "\u0627\u0628\u062F\u0623 \u0627\u0644\u0632\u064A\u0627\u0631\u0629", size: 26 });
    sfx("stage");
    go("creator");
  }
  async function creatorScene() {
    S.setBg("bg-lab", 0.78);
    title("\u0627\u0639\u0645\u0644 \u0634\u062E\u0635\u064A\u062A\u0643");
    const P = GAME.player;
    const me = S.add("player", { x: 168, y: 676, height: 392, facing: 1 });
    me.targetX = me.x;
    me.pose = "walk";
    const input = window.__nameInput;
    if (input) {
      input.style.display = "block";
      input.style.top = "9.4%";
      input.style.left = "55%";
      input.style.width = "40%";
      input.style.height = "5.9%";
      input.value = P.name || "";
    }
    const card = { x: 288, y: 52, w: 238, h: 450 };
    S.onUpdate = (dt) => {
      if (me.pose === "walk") {
        if (Math.abs(me.x - me.targetX) < 3) me.targetX = me.x > 168 ? 86 : 250;
      } else me.targetX = 168;
    };
    S.onDraw = (ctx) => {
      S.noLift = true;
      roundRect(ctx, card.x, card.y, card.w, card.h, 24);
      ctx.fillStyle = "rgba(16,10,5,.72)";
      ctx.fill();
      ctx.strokeStyle = "rgba(255,211,107,.35)";
      ctx.lineWidth = 2;
      ctx.stroke();
      text(ctx, "\u0627\u0633\u0645\u0643", 514, 78, { size: 18, color: "#ffe6b8" });
      text(ctx, "\u0648\u0644\u062F \u0648\u0644\u0627 \u0628\u0646\u062A\u061F", 514, 176, { size: 18, color: "#ffe6b8" });
      text(ctx, "\u0627\u0644\u0634\u0643\u0644", 514, 260, { size: 18, color: "#ffe6b8" });
      text(ctx, "\u0644\u0648\u0646 \u0627\u0644\u0647\u0648\u062F\u064A", 514, 366, { size: 18, color: "#ffe6b8" });
      text(ctx, "\u0644\u0648\u0646 \u0627\u0644\u0628\u0634\u0631\u0629", 514, 424, { size: 18, color: "#ffe6b8" });
      for (let i = 0; i < 2; i++) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(372 + i * 40, 456, 15, 0, Math.PI * 2);
        ctx.fillStyle = TONE_SWATCH[i];
        ctx.fill();
        if ((P.tone | 0) === i) {
          ctx.lineWidth = 3;
          ctx.strokeStyle = "#fff";
          ctx.stroke();
        }
        ctx.restore();
      }
      const cols = ["#3d7ee0", "#ef6f9a", "#59c46a", "#9a6fe0", "#d8a23a"];
      for (let i = 0; i < 5; i++) {
        const x = 372 + i * 30;
        ctx.save();
        ctx.beginPath();
        ctx.arc(x, 392, 13, 0, Math.PI * 2);
        ctx.fillStyle = cols[i];
        ctx.fill();
        if (P.color === i) {
          ctx.lineWidth = 3;
          ctx.strokeStyle = "#fff";
          ctx.stroke();
        }
        ctx.restore();
      }
      ctx.save();
      const g = ctx.createRadialGradient(168, 680, 6, 168, 680, 130);
      g.addColorStop(0, "rgba(255,211,107,.20)");
      g.addColorStop(1, "rgba(255,211,107,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(168, 680, 130, 44, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      text(ctx, "\u0634\u0648\u0641 \u0634\u0643\u0644\u0643 \u0628\u064A\u062A\u062D\u0631\u0643", 168, 774, { size: 16, align: "center", color: "#e8d3b4" });
    };
    S.button({ x: 300, y: 190, w: 100, h: 50, label: "\u0648\u0644\u062F", keep: true, size: 20, onTap: () => {
      P.gender = "boy";
      P.head = "cap";
    } });
    S.button({ x: 412, y: 190, w: 100, h: 50, label: "\u0628\u0646\u062A", keep: true, size: 20, onTap: () => {
      P.gender = "girl";
      P.head = "hijab";
    } });
    S.button({ x: 300, y: 272, w: 212, h: 46, label: "\u0628\u062F\u0651\u0644 \u0627\u0644\u0634\u0643\u0644", keep: true, size: 17, onTap: () => {
      P.head = P.head === "cap" ? "short" : P.head === "short" ? "cap" : P.head === "hijab" ? "hair" : "hijab";
    } });
    for (let i = 0; i < 5; i++) {
      S.button({ x: 359 + i * 30, y: 379, w: 26, h: 26, label: "", kind: "ghost", keep: true, onTap: () => {
        P.color = i;
      } });
    }
    for (let i = 0; i < 2; i++) {
      S.button({ x: 353 + i * 40, y: 437, w: 36, h: 36, label: "", kind: "ghost", keep: true, onTap: () => {
        P.tone = i;
      } });
    }
    P.goggles = false;
    const poses = [
      { label: "\u0645\u0634\u064A", pose: "walk" },
      { label: "\u0648\u0642\u0648\u0641", pose: "stand" }
    ];
    poses.forEach((b, i) => S.button({
      x: 80 + i * 92,
      y: 700,
      w: 84,
      h: 46,
      label: b.label,
      keep: true,
      size: 17,
      kind: "ghost",
      onTap: () => {
        me.pose = b.pose;
        if (b.pose === "stand") me.targetX = 168;
      }
    }));
    for (; ; ) {
      await S.button({ x: 130, y: 806, w: 280, h: 66, label: "\u064A\u0644\u0627 \u0628\u064A\u0646\u0627", size: 25 });
      if (input) P.name = (input.value || "").trim();
      if (P.name) break;
      S.shake(0.25);
      S.toastMsg("\u0627\u0643\u062A\u0628 \u0627\u0633\u0645\u0643 \u0627\u0644\u0623\u0648\u0644", 1600);
    }
    if (input) input.style.display = "none";
    GAME.stageIndex = 0;
    GAME.hassanDone = false;
    go("intro");
  }
  async function introScene() {
    musicWant = false;
    stopMusic();
    S.setBg("bg-lab", 0.6);
    title("\u0627\u0644\u0641\u0631\u064A\u0642");
    const nin = window.__nameInput;
    if (nin) nin.style.display = "none";
    const P = GAME.player;
    const base = 650, h = 250;
    const cast = [
      { kind: "player", x: 62, label: P.name || "\u0623\u0646\u062A" },
      { kind: "zain", x: 158, label: "\u0632\u064A\u0646" },
      { kind: "layla", x: 254, label: "\u0644\u064A\u0644\u0649" },
      { kind: "aunt", x: 350, label: "\u062E\u0627\u0644\u062A\u0648 \u0633\u0644\u0645\u0649" }
    ];
    const acts = {};
    cast.forEach((c) => {
      const a = S.add(c.kind, { x: c.x, y: base, height: h, facing: c.kind === "player" ? 1 : -1 });
      a.targetX = a.x;
      acts[c.kind] = a;
    });
    let t = 0;
    const cur = () => {
      const d = S.dialogue;
      return d ? d.lines[Math.max(0, d.i)] : null;
    };
    S.onUpdate = (dt) => {
      t += dt;
    };
    S.onDraw = (ctx) => {
      const ln = cur();
      const focus = ln ? ln.focus || ln.who : "";
      cast.forEach((c) => {
        const on2 = focus === c.kind;
        ctx.save();
        ctx.font = "900 19px Cairo, Tahoma, sans-serif";
        ctx.direction = "rtl";
        const w2 = ctx.measureText(c.label).width + 26;
        roundRect(ctx, c.x - w2 / 2, base - h - 48, w2, 32, 16);
        ctx.fillStyle = on2 ? "#d9822b" : "rgba(16,10,5,.7)";
        ctx.fill();
        ctx.restore();
        text(ctx, c.label, c.x, base - h - 38, { size: 19, align: "center", weight: 900, color: on2 ? "#1b120a" : "#ffe6b8" });
      });
      const im = IMG["robo-img"];
      const rx = 470, ry = base - 120 + Math.sin(t * 2.2) * 6, r = 46;
      const on = focus === "robo";
      ctx.save();
      ctx.shadowColor = "rgba(80,220,255,.9)";
      ctx.shadowBlur = on ? 34 : 16;
      ctx.beginPath();
      ctx.arc(rx, ry, r, 0, Math.PI * 2);
      ctx.fillStyle = "#10222c";
      ctx.fill();
      ctx.restore();
      if (im) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(rx, ry, r, 0, Math.PI * 2);
        ctx.clip();
        const hh = r * 2.3, ww = im.width / im.height * hh;
        drawRoboFace(ctx, im, rx - ww * 0.52, ry - hh * 0.5 - (on ? Math.abs(Math.sin(t * 9)) * 2 : 0), ww, hh, on ? roboMouthOpen() : 0);
        ctx.restore();
      }
      ctx.beginPath();
      ctx.arc(rx, ry, r, 0, Math.PI * 2);
      ctx.strokeStyle = "#7fe8ff";
      ctx.lineWidth = 3;
      ctx.stroke();
      ctx.save();
      ctx.font = "900 19px Cairo, Tahoma, sans-serif";
      const w = ctx.measureText("\u0631\u0648\u0628\u0648").width + 26;
      roundRect(ctx, rx - w / 2, ry - r - 42, w, 32, 16);
      ctx.fillStyle = on ? "#2bb6d9" : "rgba(16,10,5,.7)";
      ctx.fill();
      ctx.restore();
      text(ctx, "\u0631\u0648\u0628\u0648", rx, ry - r - 32, { size: 19, align: "center", weight: 900, color: on ? "#06222b" : "#bff3ff" });
    };
    await S.say([
      { who: "narr", audio: "intro-narr", text: "\u0627\u0644\u0646\u0647\u0627\u0631\u062F\u0629 \u0647\u0646\u0632\u0648\u0631 \u062E\u0627\u0644\u062A\u0648 \u0633\u0644\u0645\u0649 \u0641\u064A \u0627\u0644\u0645\u062A\u062D\u0641. \u0648\u0642\u0628\u0644 \u0645\u0627 \u0646\u0628\u062F\u0623\u060C \u062A\u0639\u0627\u0644\u0648\u0627 \u0646\u062A\u0639\u0631\u0641 \u0639\u0644\u0649 \u0627\u0644\u0641\u0631\u064A\u0642." },
      { who: "layla", audio: "intro-layla", text: "\u0623\u0646\u0627 \u0644\u064A\u0644\u0649. \u0628\u062D\u0628 \u0623\u0631\u062A\u0628 \u0627\u0644\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0648\u0623\u062A\u0623\u0643\u062F \u0645\u0646\u0647\u0627 \u0642\u0628\u0644 \u0645\u0627 \u0623\u0642\u0648\u0644 \u0631\u0623\u064A\u064A." },
      { who: "zain", audio: "intro-zain", text: "\u0648\u0623\u0646\u0627 \u0632\u064A\u0646! \u0628\u062D\u0628 \u0623\u062C\u0631\u0628 \u0623\u064A \u062D\u0627\u062C\u0629\u060C \u0648\u0633\u0627\u0639\u0627\u062A \u062D\u0627\u062C\u0627\u062A \u0628\u062A\u062A\u0643\u0633\u0631. \u0628\u0633 \u0628\u062A\u0639\u0644\u0645!" },
      { who: "aunt", audio: "intro-aunt", text: "\u0648\u0623\u0646\u0627 \u062E\u0627\u0644\u062A\u0648 \u0633\u0644\u0645\u0649. \u0628\u0634\u062A\u063A\u0644 \u0641\u064A \u062A\u0631\u0645\u064A\u0645 \u0627\u0644\u0622\u062B\u0627\u0631 \u0647\u0646\u0627 \u0641\u064A \u0627\u0644\u0645\u062A\u062D\u0641\u060C \u0648\u062C\u0627\u0647\u0632\u0629 \u0623\u0639\u0631\u0641\u0643\u0645 \u0639\u0644\u0649 \u0627\u0644\u0645\u0639\u0645\u0644." },
      { who: "robo", audio: "intro-robo", text: "\u0648\u0623\u0646\u0627 \u0631\u0648\u0628\u0648! \u0627\u0644\u0631\u0648\u0628\u0648\u062A \u0627\u0644\u0645\u0633\u0627\u0639\u062F. \u0644\u0648 \u0639\u0644\u0642\u062A\u0648\u0627 \u0641\u064A \u0623\u064A \u0645\u0631\u062D\u0644\u0629\u060C \u0627\u0636\u063A\u0637\u0648\u0627 \u0639\u0644\u064A\u0651 \u0648\u0647\u062F\u064A\u0643\u0645 \u062A\u0644\u0645\u064A\u062D\u0629." },
      { who: "narr", focus: "player", audio: "intro-player", text: "\u0648\u062F\u0647 \u0623\u0646\u062A\u060C \u0639\u0636\u0648 \u0623\u0633\u0627\u0633\u064A \u0641\u064A \u0627\u0644\u0641\u0631\u064A\u0642. \u064A\u0644\u0627 \u0628\u064A\u0646\u0627!" }
    ]);
    S.roboHint = null;
    GAME.stageIndex = 0;
    GAME.hassanDone = false;
    go("map");
  }
  function drawSoapBottle(ctx, x, y) {
    ctx.save();
    ctx.translate(x, y);
    roundRect(ctx, -22, -48, 44, 84, 12);
    ctx.fillStyle = "rgba(214,240,255,.92)";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#ffffff";
    ctx.stroke();
    roundRect(ctx, -19, -6, 38, 38, 8);
    ctx.fillStyle = "#5fb8ec";
    ctx.fill();
    roundRect(ctx, -12, -62, 24, 18, 5);
    ctx.fillStyle = "#e0572c";
    ctx.fill();
    roundRect(ctx, -16, -28, 32, 20, 5);
    ctx.fillStyle = "#fff";
    ctx.fill();
    ctx.restore();
    text(ctx, "\u0635\u0627\u0628\u0648\u0646", x, y - 12, { size: 12, align: "center", color: "#1b4a6b", weight: 900 });
  }
  async function hassanScene() {
    S.setBg("bg-mural", 0.55);
    title("\u0639\u0645 \u062D\u0633\u0646");
    const base = 700;
    const p = S.add("player", { x: -80, y: base, height: 270, facing: 1 });
    const z = S.add("zain", { x: -170, y: base, height: 266, facing: 1 });
    const l = S.add("layla", { x: -260, y: base, height: 270, facing: 1 });
    p.targetX = p.x;
    z.targetX = z.x;
    l.targetX = l.x;
    let got = false;
    let t = 0;
    S.onUpdate = (dt) => {
      t += dt;
    };
    S.onDraw = (ctx) => {
      const im = IMG["hassan"];
      if (im) {
        const h = 400, w2 = im.width / im.height * h;
        const sway = Math.sin(t * 1.6) * 2, bob = Math.sin(t * 2.2) * 2;
        ctx.save();
        ctx.fillStyle = "rgba(0,0,0,.28)";
        ctx.beginPath();
        ctx.ellipse(420, base + 4, w2 * 0.42, 14, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.translate(420, base + bob);
        ctx.rotate(sway * Math.PI / 180);
        const sd = S.dialogue;
        const cur = sd ? sd.lines[Math.max(0, sd.i)] : null;
        const speaking = !!(cur && cur.who === "hassan" && sd && (sd.audio && !sd.audioEnded || sd.typed < (cur.text || "").length));
        ctx.drawImage(im, -w2 / 2, -h, w2, h);
        const hOpen = speaking ? roboMouthOpen() : 0;
        if (speaking && hOpen > 0.08) {
          const sc = h / im.height, iw = im.width, ih = im.height;
          const open = hOpen;
          const sx = (v) => -w2 / 2 + v * LS * (w2 / iw), sy = (v) => -h + v * LS * sc;
          ctx.save();
          ctx.beginPath();
          ctx.ellipse(sx(187), sy(106), 19 * LS * (w2 / iw) * (0.7 + 0.3 * open), (2 + 9 * open) * LS * sc, 0, 0, Math.PI * 2);
          ctx.fillStyle = "#35120d";
          ctx.fill();
          ctx.clip();
          ctx.beginPath();
          ctx.ellipse(sx(187), sy(112.5 + 2.5 * open), 10 * LS * (w2 / iw), 4.2 * LS * sc * open, 0, 0, Math.PI * 2);
          ctx.fillStyle = "#c4584f";
          ctx.fill();
          ctx.restore();
          ctx.drawImage(im, 150 * LS, 88 * LS, 72 * LS, 18.5 * LS, sx(150), sy(88), 72 * LS * (w2 / iw), 18.5 * LS * sc);
        }
        ctx.restore();
      }
      const ln = S.dialogue ? S.dialogue.lines[Math.max(0, S.dialogue.i)] : null;
      const on = ln && ln.who === "hassan";
      ctx.save();
      ctx.font = "900 19px Cairo, Tahoma, sans-serif";
      ctx.direction = "rtl";
      const w = ctx.measureText("\u0639\u0645 \u062D\u0633\u0646").width + 26;
      roundRect(ctx, 420 - w / 2, base - 446, w, 32, 16);
      ctx.fillStyle = on ? "#d9822b" : "rgba(16,10,5,.7)";
      ctx.fill();
      ctx.restore();
      text(ctx, "\u0639\u0645 \u062D\u0633\u0646", 420, base - 436, { size: 19, align: "center", weight: 900, color: on ? "#1b120a" : "#ffe6b8" });
      if (got) {
        drawSoapBottle(ctx, p.x + 46, base - 120);
      }
    };
    await walkGroup([[p, 70], [z, 160], [l, 250]], 2.6);
    await S.say([{ who: "hassan", audio: "hassan-1s", text: "\u0623\u0647\u0644\u0627\u064B \u064A\u0627 \u0623\u0648\u0644\u0627\u062F! \u0623\u0646\u0627 \u0639\u0645 \u062D\u0633\u0646\u060C \u0628\u0646\u0636\u0651\u0641 \u0627\u0644\u0645\u062A\u062D\u0641 \u0645\u0646 \u0633\u0646\u064A\u0646." }]);
    await S.say([{ who: "hassan", audio: "hassan-2l", text: "\u062E\u062F\u0648\u0627 \u0639\u064A\u0646\u0629 \u0627\u0644\u0635\u0627\u0628\u0648\u0646 \u062F\u064A \u0645\u0639\u0627\u0643\u0645 \u0644\u0644\u0645\u0639\u0645\u0644\u060C \u064A\u0645\u0643\u0646 \u062A\u0643\u062A\u0634\u0641\u0648\u0627 \u062D\u0627\u062C\u0629 \u062C\u062F\u064A\u062F\u0629." }]);
    S.roboHint = ROBO_HINTS.hassan;
    await new Promise((res) => {
      const pr = S.prop({
        homeX: 285,
        homeY: 410,
        r: 70,
        zones: [{ x: p.x, y: base - 130, r: 120 }],
        draw: (ctx, x, y, dragging) => {
          const yy = y + (dragging ? -8 : Math.sin(S.time * 2.4) * 4);
          ctx.save();
          ctx.scale(1.3, 1.3);
          if (dragging) {
            ctx.shadowColor = "rgba(0,0,0,.4)";
            ctx.shadowBlur = 16;
          }
          drawSoapBottle(ctx, x / 1.3, yy / 1.3);
          ctx.restore();
          text(ctx, "\u0639\u064A\u0646\u0629 \u0627\u0644\u0635\u0627\u0628\u0648\u0646", x, y + 74, { size: 17, align: "center", color: "#ffe6b8", shadow: 8 });
        },
        onDrop: () => {
          pr.locked = true;
          pr.ret = null;
          pr.hidden = true;
          res();
        },
        onMiss: () => {
          S.toastMsg("\u0627\u0633\u062D\u0628\u0647\u0627 \u0646\u0627\u062D\u064A\u0629 " + (GAME.player.name || "\u0634\u062E\u0635\u064A\u062A\u0643"), 1200);
        }
      });
    });
    got = true;
    sfx("success");
    S.burst(p.x + 40, base - 150, "#ffe6a6", 20, 140);
    S.toastMsg("\u0627\u0633\u062A\u0644\u0645\u062A \u0639\u064A\u0646\u0629 \u0627\u0644\u0635\u0627\u0628\u0648\u0646");
    await S.wait(1800);
    GAME.hassanDone = true;
    S.roboHint = null;
    go("map");
  }
  var MAP_MARKS = [
    { id: "mural", label: "\u0642\u0627\u0639\u0629 \u0627\u0644\u062C\u062F\u0627\u0631\u064A\u0627\u062A", x: 0.34, y: 0.08 },
    { id: "lab", label: "\u0645\u0639\u0645\u0644 \u0627\u0644\u062A\u0631\u0645\u064A\u0645", x: 0.74, y: 0.27 },
    { id: "cafe", label: "\u0627\u0644\u0643\u0627\u0641\u064A\u0647", x: 0.12, y: 0.3 },
    { id: "hassan", label: "\u0639\u0645 \u062D\u0633\u0646", x: 0.52, y: 0.4 },
    { id: "safety", label: "\u0642\u0648\u0627\u0639\u062F \u0627\u0644\u0633\u0644\u0627\u0645\u0629", x: 0.3, y: 0.43 },
    { id: "illus", label: "\u0642\u0627\u0639\u0629 \u0627\u0644\u0631\u0633\u0648\u0645", x: 0.78, y: 0.45 }
  ];
  var ROUTE = ["cafe", "mural", "lab", "lab", "mural", "illus"];
  function markPos(m) {
    return { x: m.x * VW, y: 240 + m.y * 720 };
  }
  async function mapScene() {
    musicWant = false;
    stopMusic();
    S.setBg("bg-map", 0.3);
    /* music actually cut at the team intro; this is belt-and-suspenders */
    const step = GAME.stageIndex;
    const target = step === 2 && !GAME.hassanDone ? "hassan" : ROUTE[Math.min(step, ROUTE.length - 1)];
    title("\u062E\u0631\u064A\u0637\u0629 \u0627\u0644\u0645\u062A\u062D\u0641");
    const p = S.add("player", { x: VW / 2 - 176, y: 812, height: 288, facing: 1 });
    const z = S.add("zain", { x: VW / 2, y: 816, height: 284, facing: -1 });
    const l = S.add("layla", { x: VW / 2 + 176, y: 810, height: 290, facing: -1 });
    p.targetX = p.x;
    z.targetX = z.x;
    l.targetX = l.x;
    if (step === 0) {
      await S.say([
        { who: "zain", audio: "zain-map", text: "\u0628\u0635\u0651 \u0639\u0644\u0649 \u0627\u0644\u062E\u0631\u064A\u0637\u0629. \u0646\u0628\u062F\u0623 \u0645\u0646\u064A\u0646\u061F" },
        { who: "layla", audio: "layla-map", text: "\u0645\u0646 \u0627\u0644\u0643\u0627\u0641\u064A\u0647 \u0627\u0644\u0623\u0648\u0644\u060C \u0648\u0628\u0639\u062F\u0647\u0627 \u0646\u0631\u0648\u062D \u0644\u062E\u0627\u0644\u062A\u0648." }
      ]);
    }
    S.onDraw = (ctx) => {
      for (const m2 of MAP_MARKS) {
        const pos2 = markPos(m2);
        const active = m2.id === target;
        const pulse = 1 + Math.sin(S.time * 3) * 0.1;
        ctx.save();
        ctx.globalAlpha = active ? 0.95 : 0.45;
        ctx.beginPath();
        ctx.arc(pos2.x, pos2.y, (active ? 22 : 13) * pulse, 0, Math.PI * 2);
        ctx.fillStyle = active ? "#ffd36b" : "#fff";
        ctx.fill();
        ctx.beginPath();
        ctx.arc(pos2.x, pos2.y, (active ? 38 : 22) * pulse, 0, Math.PI * 2);
        ctx.strokeStyle = active ? "#ffd36b" : "rgba(255,255,255,.55)";
        ctx.lineWidth = active ? 4 : 2;
        ctx.stroke();
        ctx.restore();
      }
      text(ctx, "\u062F\u0648\u0633 \u0639\u0644\u0649 \u0627\u0644\u0646\u0642\u0637\u0629 \u0627\u0644\u0644\u064A \u062D\u0648\u0627\u0644\u064A\u0646\u0647\u0627 \u062F\u0627\u064A\u0631\u0629 \u0639\u0634\u0627\u0646 \u062A\u0631\u0648\u062D", VW / 2, 906, {
        size: 15,
        align: "center",
        color: "rgba(255,255,255,.75)"
      });
    };
    S.onTop = (ctx) => {
      for (const m2 of MAP_MARKS) {
        const pos2 = markPos(m2);
        const active = m2.id === target;
        ctx.save();
        ctx.font = active ? "700 19px Cairo, Tahoma, sans-serif" : "600 16px Cairo, Tahoma, sans-serif";
        const w = ctx.measureText(m2.label).width + 28;
        const above = true;
        const ly = above ? pos2.y - (active ? 138 : 64) : pos2.y + 34;
        roundRect(ctx, pos2.x - w / 2, ly, w, active ? 36 : 30, 15);
        ctx.fillStyle = active ? "rgba(30,16,6,.95)" : "rgba(18,11,6,.84)";
        ctx.fill();
        ctx.strokeStyle = active ? "rgba(255,211,107,.85)" : "rgba(255,255,255,.28)";
        ctx.lineWidth = active ? 2.5 : 1.5;
        ctx.stroke();
        ctx.restore();
        text(ctx, m2.label, pos2.x, ly + (active ? 25 : 21), {
          size: active ? 19 : 16,
          align: "center",
          color: active ? "#ffe6a6" : "rgba(255,255,255,.92)"
        });
        if (m2.id === "hassan" && GAME.hassanDone) text(ctx, "\u062E\u0644\u0635\u062A", pos2.x, pos2.y - 34, { size: 13, align: "center", color: "#9fe0a8" });
        if (m2.id === "cafe" && GAME.stageIndex > 0) text(ctx, "\u062E\u0644\u0635\u062A", pos2.x, pos2.y - 34, { size: 13, align: "center", color: "#9fe0a8" });
      }
    };
    const m = MAP_MARKS.find((x) => x.id === target) || MAP_MARKS[1];
    const pos = markPos(m);
    await S.tapTarget({ x: pos.x, y: pos.y, r: 56, label: "", color: "#ffd36b", labelAbove: true });
    sfx("stage");
    title("\u062E\u0631\u064A\u0637\u0629 \u0627\u0644\u0645\u062A\u062D\u0641");
    const dest = target === "cafe" ? "cafe" : target === "hassan" ? "hassan" : target === "lab" ? step <= 2 ? "safety" : "litmus" : target === "mural" ? step === 1 ? "mural" : "decision" : "natron";
    go(dest);
  }
  function drawGlass(ctx, x, y, fill = 0) {
    ctx.save();
    ctx.translate(x, y);
    const w = 96, h = 150;
    ctx.beginPath();
    ctx.moveTo(-w / 2, -h / 2);
    ctx.lineTo(w / 2, -h / 2);
    ctx.lineTo(w / 2 - 10, h / 2);
    ctx.lineTo(-w / 2 + 10, h / 2);
    ctx.closePath();
    ctx.fillStyle = "rgba(226,244,255,.42)";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "rgba(255,255,255,.85)";
    ctx.stroke();
    if (fill > 0.01) {
      const lv = Math.min(1, fill);
      const top = h / 2 - 6 - (h - 24) * lv;
      const inset = 6 * (1 - lv);
      ctx.beginPath();
      ctx.moveTo(-w / 2 + 3 + inset, top);
      ctx.lineTo(w / 2 - 3 - inset, top);
      ctx.lineTo(w / 2 - 9, h / 2 - 6);
      ctx.lineTo(-w / 2 + 9, h / 2 - 6);
      ctx.closePath();
      ctx.fillStyle = "rgba(120,198,238,.72)";
      ctx.fill();
      ctx.beginPath();
      ctx.ellipse(0, top, w / 2 - 3 - inset, 7, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(190,230,250,.9)";
      ctx.fill();
    }
    ctx.beginPath();
    ctx.moveTo(-w / 2 + 14, -h / 2 + 16);
    ctx.lineTo(-w / 2 + 22, h / 2 - 22);
    ctx.strokeStyle = "rgba(255,255,255,.7)";
    ctx.lineWidth = 5;
    ctx.stroke();
    ctx.restore();
  }
  function drawSpoon(ctx, x, y, tilt = 0) {
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(-0.06 + tilt);
    roundRect(ctx, -5, -150, 10, 150, 5);
    ctx.fillStyle = "rgba(226,232,240,.95)";
    ctx.fill();
    ctx.strokeStyle = "#9aa7b4";
    ctx.lineWidth = 2.5;
    ctx.stroke();
    ctx.beginPath();
    ctx.ellipse(0, 0, 15, 20, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }
  function drawCubes(ctx, x, y, n, alpha = 1) {
    if (alpha <= 0.02) return;
    const spots = [[-26, 4], [4, -4], [-14, 18], [18, 14]];
    ctx.save();
    ctx.globalAlpha = alpha;
    for (let i = 0; i < n; i++) {
      const [dx, dy] = spots[i];
      ctx.save();
      ctx.translate(x + dx, y + dy);
      ctx.rotate((i - 1.5) * 0.22);
      roundRect(ctx, -11, -11, 22, 22, 4);
      ctx.fillStyle = "#ffffff";
      ctx.fill();
      ctx.lineWidth = 2;
      ctx.strokeStyle = "rgba(186,206,224,.95)";
      ctx.stroke();
      ctx.restore();
    }
    ctx.restore();
  }
  function drawJug(ctx, x, y) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = "#cfe9ff";
    roundRect(ctx, -26, -46, 52, 92, 14);
    ctx.fill();
    ctx.fillStyle = "#7cc4f2";
    roundRect(ctx, -22, -4, 44, 46, 10);
    ctx.fill();
    ctx.strokeStyle = "#6f9fc0";
    ctx.lineWidth = 3;
    roundRect(ctx, -26, -46, 52, 92, 14);
    ctx.stroke();
    ctx.beginPath();
    ctx.arc(30, -6, 16, -1.1, 1.1);
    ctx.stroke();
    ctx.restore();
  }
  function drawJar(ctx, x, y) {
    ctx.save();
    ctx.translate(x, y);
    ctx.fillStyle = "rgba(220,240,255,.92)";
    roundRect(ctx, -30, -40, 60, 80, 12);
    ctx.fill();
    ctx.fillStyle = "#f6f1e6";
    for (let i = 0; i < 3; i++) for (let j = 0; j < 2; j++) ctx.fillRect(-20 + j * 20, -6 + i * 14, 14, 12);
    ctx.strokeStyle = "#8fb4c9";
    ctx.lineWidth = 3;
    roundRect(ctx, -30, -40, 60, 80, 12);
    ctx.stroke();
    ctx.fillStyle = "#d9822b";
    roundRect(ctx, -34, -52, 68, 16, 8);
    ctx.fill();
    ctx.restore();
  }
  async function cafeScene() {
    S.setBg("bg-cafe", 0.35);
    title("\u0627\u0644\u0643\u0627\u0641\u064A\u0647");
    const p = S.add("player", { x: 60, y: 800, height: 330, facing: 1 });
    const z = S.add("zain", { x: 195, y: 806, height: 324, facing: 1 });
    const l = S.add("layla", { x: 330, y: 800, height: 330, facing: 1 });
    p.targetX = p.x;
    z.targetX = z.x;
    l.targetX = l.x;
    await S.say([
      { who: "layla", audio: "layla-cafe1", text: "\u0647\u0644 \u0644\u0633\u0647 \u0641\u064A \u0645\u0643\u0627\u0644\u0645\u062A\u0647\u0627\u061F \u062A\u0639\u0627\u0644\u0648\u0627 \u0646\u0639\u0645\u0644 \u0643\u0648\u0628\u0627\u064A\u0629 \u0645\u064A\u0627\u0647 \u0628\u0633\u0643\u0631. \u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0627\u0644\u0623\u0631\u0636 \u0642\u062F\u0627\u0645 \u0627\u0644\u0643\u0627\u0648\u0646\u062A\u0631." }
    ]);
    await S.tapTarget({ x: 462, y: 800, r: 62, label: "\u0631\u0648\u062D \u0644\u0644\u0643\u0627\u0648\u0646\u062A\u0631" });
    await walkGroup([[p, 180], [z, 315], [l, 450]], 5);
    S.actors = [];
    S.setBg("bg-cafe", 0.62);
    let state = "empty";
    let stirring = 0;
    let question = "";
    let showJug = 0;
    let showJar = 0;
    S.panel = { x: 24, y: 96, w: 492, h: 452, title: "\u0627\u0644\u0643\u0627\u0648\u0646\u062A\u0631" };
    let fill = 0;
    let pour = null;
    const landed = [false, false, false, false];
    const CUBE_SPOTS = [[-26, 4], [4, -4], [-14, 18], [18, 14]];
    S.onUpdate = (dt) => {
      if (stirring > 0) stirring -= dt;
      if (pour && pour.kind === "water") {
        const k = S.time - pour.t0;
        fill = Math.max(0, Math.min(1, (k - 0.35) / 1.2));
      }
      if (pour && pour.kind === "sugar") {
        const k = S.time - pour.t0;
        for (let i = 0; i < 4; i++) {
          if (!landed[i] && k > 0.35 + i * 0.3 + 0.45) {
            landed[i] = true;
            S.burst(268 + CUBE_SPOTS[i][0], 330, "#e8f6ff", 7, 70);
          }
        }
      }
    };
    const tiltDraw = (ctx, fn, x, y, a) => {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(a);
      fn(ctx, 0, 0);
      ctx.restore();
    };
    S.onDraw = (ctx) => {
      const cx = 268, cy = 262;
      drawGlass(ctx, cx, cy + 24, state === "empty" ? fill : 1);
      if (pour && pour.kind === "water") {
        const k = S.time - pour.t0;
        const a = Math.min(1, k / 0.35) * 0.95;
        tiltDraw(ctx, drawJug, cx - 92, 176, a);
        if (k > 0.3 && k < 1.65) {
          const topY = cy + 24 + 75 - 6 - 126 * Math.min(1, fill);
          ctx.save();
          ctx.fillStyle = "rgba(124,196,242,.9)";
          const wob = Math.sin(S.time * 30) * 1.5;
          ctx.fillRect(cx - 38 + wob, 206, 7, Math.max(6, topY - 206));
          ctx.restore();
        }
      }
      if (pour && pour.kind === "sugar") {
        const k = S.time - pour.t0;
        const a = -Math.min(1, k / 0.35) * 0.95;
        tiltDraw(ctx, drawJar, cx + 96, 170, a);
        for (let i = 0; i < 4; i++) {
          const t = k - (0.35 + i * 0.3);
          if (t < 0 || t > 0.45) continue;
          const f = t / 0.45;
          const [dx, dy] = CUBE_SPOTS[i];
          const sx = cx + 46, sy = 206;
          const ex = cx + dx, ey = cy + 70 + dy;
          ctx.save();
          ctx.translate(sx + (ex - sx) * f, sy + (ey - sy) * f * f);
          ctx.rotate(f * 5 + i);
          roundRect(ctx, -11, -11, 22, 22, 4);
          ctx.fillStyle = "#fff";
          ctx.fill();
          ctx.lineWidth = 2;
          ctx.strokeStyle = "rgba(186,206,224,.95)";
          ctx.stroke();
          ctx.restore();
        }
      }
      if (state === "empty" && !pour) {
      }
      if (state === "empty") {
        text(ctx, "\u0643\u0648\u0628\u0627\u064A\u0629 \u0641\u0627\u0636\u064A\u0629", cx, cy + 124, { size: 18, align: "center", color: "#6b4a26" });
      }
      if (state === "sugar") {
        const nn = pour && pour.kind === "sugar" ? landed.filter(Boolean).length : 4;
        drawCubes(ctx, cx, cy + 70, nn, 1);
      }
      if (state === "stirred") drawCubes(ctx, cx, cy + 70, 4, Math.max(0, stirring / 1.8) * 0.55);
      if (state !== "empty") {
        {
          const st = stirring > 0 ? S.time * 11 : 0;
          drawSpoon(ctx, cx + (stirring > 0 ? Math.cos(st) * 16 : 0), cy + 34 + (stirring > 0 ? Math.sin(st) * 6 : 0), stirring > 0 ? Math.cos(st) * 0.12 : 0);
        }
      }
      if (question) text(ctx, question, cx, 150, { size: 20, align: "center", color: "#2a1a0c" });
    };
    await S.say([{ who: "layla", audio: "layla-counter-pour", text: "\u062D\u0637 \u0627\u0644\u0645\u0627\u064A\u0629 \u0645\u0646 \u0627\u0644\u0625\u0628\u0631\u064A\u0642\u060C \u0648\u0627\u0644\u0633\u0643\u0631." }]);
    const dragProp = (homeX, homeY, drawFn, label) => new Promise((res) => {
      const pr = S.prop({
        homeX,
        homeY,
        r: 66,
        zones: [{ x: 268, y: 290, r: 104 }],
        draw: (ctx, x, y, dragging) => {
          const yy = y + (dragging ? -8 : Math.sin(S.time * 2.4) * 3);
          ctx.save();
          if (dragging) {
            ctx.shadowColor = "rgba(0,0,0,.35)";
            ctx.shadowBlur = 16;
            ctx.shadowOffsetY = 6;
          }
          drawFn(ctx, x, yy);
          ctx.restore();
          text(ctx, label, x, y + 66, { size: 17, align: "center", color: "#5a3a1c" });
        },
        onDrop: () => {
          pr.locked = true;
          pr.ret = null;
          pr.hidden = true;
          res();
        },
        onMiss: () => {
          S.toastMsg("\u0642\u0631\u0651\u0628\u0647\u0627 \u0645\u0646 \u0627\u0644\u0643\u0648\u0628\u0627\u064A\u0629", 1100);
        }
      });
    });
    question = "\u0646\u0633\u0643\u0628 \u0627\u0644\u0645\u0627\u0621: \u0627\u0633\u062D\u0628 \u0627\u0644\u0625\u0628\u0631\u064A\u0642 \u0644\u0644\u0643\u0648\u0628\u0627\u064A\u0629";
    await dragProp(150, 410, drawJug, "\u0627\u0644\u0645\u0627\u0621");
    pour = { kind: "water", t0: S.time };
    await S.wait(1750);
    pour = null;
    fill = 1;
    state = "water";
    S.burst(268, 300, "#bfe6ff", 18, 130);
    question = "\u0646\u062D\u0637 \u0627\u0644\u0633\u0643\u0631: \u0627\u0633\u062D\u0628 \u0628\u0631\u0637\u0645\u0627\u0646 \u0627\u0644\u0633\u0643\u0631 \u0644\u0644\u0643\u0648\u0628\u0627\u064A\u0629";
    await dragProp(386, 410, drawJar, "\u0627\u0644\u0633\u0643\u0631");
    state = "sugar";
    pour = { kind: "sugar", t0: S.time };
    await S.wait(2100);
    pour = null;
    question = "";
    await S.say([{ who: "zain", audio: "zain-cafe3", text: "\u0647\u0648 \u0627\u0644\u0633\u0643\u0631 \u0647\u064A\u0631\u0648\u062D \u0641\u064A\u0646\u061F \u0642\u0644\u0651\u0628 \u0628\u0627\u0644\u0645\u0639\u0644\u0642\u0629." }]);
    await S.button({ x: 60, y: 430, w: 420, h: 62, label: "\u0642\u0644\u0651\u0628 \u0628\u0627\u0644\u0645\u0639\u0644\u0642\u0629", size: 22 });
    stirring = 1.8;
    state = "stirred";
    await S.wait(1600);
    stirring = 0;
    S.burst(268, 330, "#ffe6a6", 22, 150);
    sfx("success");
    await S.say([
      { who: "zain", audio: "zain-cafe4", text: "\u0647\u064A \u0627\u0644\u0633\u0643\u0631 \u0627\u062E\u062A\u0641\u0649." },
      { who: "layla", audio: "layla-cafe5", text: "\u0644\u0627\u060C \u0644\u0633\u0647 \u0645\u0648\u062C\u0648\u062F. \u0627\u062A\u0648\u0632\u0639 \u0641\u064A \u0627\u0644\u0645\u064A\u0647 \u0641\u0645\u0628\u0642\u0646\u0627\u0634 \u0646\u0634\u0648\u0641 \u062D\u0628\u064A\u0628\u0627\u062A\u0647. \u0627\u064A\u0647 \u0627\u0633\u0645 \u0643\u0644 \u062D\u0627\u062C\u0629\u061F" }
    ]);
    const asks = [
      { q: "\u0627\u0644\u0645\u064A\u0629 \u0641\u064A \u0627\u0644\u0645\u062D\u0644\u0648\u0644 \u0627\u0633\u0645\u0647\u0627 \u0625\u064A\u0647\u061F", opts: ["\u0627\u0644\u0645\u0630\u064A\u0628", "\u0627\u0644\u0645\u0630\u0627\u0628", "\u0645\u062D\u0644\u0648\u0644"], right: 0 },
      { q: "\u0627\u0644\u0633\u0643\u0631 \u0641\u064A \u0627\u0644\u0645\u062D\u0644\u0648\u0644 \u0627\u0633\u0645\u0647 \u0625\u064A\u0647\u061F", opts: ["\u0627\u0644\u0645\u0630\u064A\u0628", "\u0627\u0644\u0645\u0630\u0627\u0628", "\u0645\u062D\u0644\u0648\u0644"], right: 1 },
      { q: "\u0627\u0644\u0645\u064A\u0629 \u0648\u0627\u0644\u0633\u0643\u0631 \u0645\u0639 \u0628\u0639\u0636 \u0627\u0633\u0645\u0647\u0645 \u0625\u064A\u0647\u061F", opts: ["\u0627\u0644\u0645\u0630\u064A\u0628", "\u0627\u0644\u0645\u0630\u0627\u0628", "\u0645\u062D\u0644\u0648\u0644"], right: 2 }
    ];
    const tapOne = (opts) => new Promise((res) => {
      S.buttons = [];
      opts.forEach((label, i) => S.button({ x: 44, y: 352 + i * 66, w: 452, h: 58, label, size: 21, onTap: () => res(i) }));
    });
    for (const a of asks) {
      question = a.q;
      let pick = await tapOne(a.opts);
      while (pick !== a.right) {
        S.toastMsg("\u0645\u0634 \u0647\u064A\u060C \u062C\u0631\u0651\u0628 \u0627\u0644\u062A\u0627\u0646\u064A", 1200);
        pick = await tapOne(a.opts);
      }
      S.buttons = [];
      sfx("correct");
      S.burst(268, 300, "#b6f0c8", 14, 110);
    }
    question = "";
    sfx("correct");
    await S.say([{ who: "layla", audio: "layla-cafe-ok", text: "\u0628\u0631\u0627\u0641\u0648\u060C \u0627\u0644\u0645\u064A\u0629 \u0647\u064A \u0627\u0644\u0645\u0630\u064A\u0628\u060C \u0648\u0627\u0644\u0633\u0643\u0631 \u0647\u0648 \u0627\u0644\u0645\u0630\u0627\u0628\u060C \u0648\u0645\u0639 \u0628\u0639\u0636 \u0645\u062D\u0644\u0648\u0644. \u0648\u0644\u0648 \u0627\u0644\u0645\u064A\u0629 \u0627\u062A\u0628\u062E\u0631\u062A\u060C \u0627\u0644\u0633\u0643\u0631 \u0647\u0648 \u0627\u0644\u0644\u064A \u0647\u064A\u0641\u0636\u0644. \u064A\u0644\u0627 \u0646\u0634\u0648\u0641 \u062E\u0627\u0644\u062A\u0648." }]);
    GAME.stageIndex = 1;
    go("map");
  }
  async function safetyScene() {
    S.setBg("bg-lab", 0.42);
    title("\u0645\u0639\u0645\u0644 \u0627\u0644\u062A\u0631\u0645\u064A\u0645");
    const a = S.add("aunt", { x: 56, y: 812, height: 330, facing: 1, coat: true });
    const p = S.add("player", { x: 200, y: 816, height: 300, facing: -1 });
    const l = S.add("layla", { x: 344, y: 814, height: 302, facing: -1 });
    const z = S.add("zain", { x: 486, y: 816, height: 298, facing: -1 });
    a.targetX = a.x;
    p.targetX = p.x;
    l.targetX = l.x;
    z.targetX = z.x;
    S.onDraw = (ctx) => {
      const im = IMG["glass-salt"];
      if (!im) return;
      const hh = 56, ww = im.width / im.height * hh;
      [82, 178, 274, 370, 466].forEach((gx) => ctx.drawImage(im, gx - ww / 2, 558 - hh, ww, hh));
    };
    z.walkTo(426, 40);
    await S.say([{ who: "zain", audio: "zain-thirsty", text: "\u0623\u0646\u0627 \u0639\u0637\u0634\u0627\u0646! \u0643\u0648\u0628\u0627\u064A\u0627\u062A \u0643\u062A\u064A\u0631\u060C \u0647\u0634\u0631\u0628 \u0628\u0642\u0649!" }]);
    const stopSay = S.say([{ who: "aunt", audio: "aunt-wait", text: "\u0644\u0623.. \u0627\u0633\u062A\u0646\u0649!!" }]);
    z.targetX = z.x;
    await stopSay;
    await z.walkTo(486, 150);
    z.facing = -1;
    await S.say([
      { who: "aunt", audio: "aunt-safety1", text: "\u0642\u0628\u0644 \u0623\u064A \u062A\u062C\u0631\u0628\u0629\u060C \u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0644\u064A \u0628\u0646\u0639\u0645\u0644\u0647 \u0639\u0634\u0627\u0646 \u0646\u0643\u0648\u0646 \u0641\u064A \u0623\u0645\u0627\u0646." }
    ]);
    S.actors = [];
    S.panel = { x: 24, y: 186, w: 492, h: 400, title: "\u0642\u0648\u0627\u0639\u062F \u0627\u0644\u0633\u0644\u0627\u0645\u0629" };
    const tiles = [
      { id: "gog", label: "\u0627\u062D\u0631\u0635 \u0639\u0644\u0649 \u0627\u0631\u062A\u062F\u0627\u0621 \u0646\u0638\u0627\u0631\u0627\u062A \u0627\u0644\u0633\u0644\u0627\u0645\u0629", ok: true, x: 36, y: 252, w: 148, h: 118 },
      { id: "vent", label: "\u062A\u0623\u0643\u062F \u0645\u0646 \u062A\u0647\u0648\u064A\u0629 \u0627\u0644\u063A\u0631\u0641\u0629 (\u0627\u0644\u0645\u0639\u0645\u0644) \u062C\u064A\u062F\u064B\u0627", ok: true, x: 196, y: 252, w: 148, h: 118 },
      { id: "strip", label: "\u0634\u0631\u064A\u0637 \u0644\u0643\u0644 \u0639\u064A\u0646\u0629", ok: true, x: 356, y: 252, w: 148, h: 118 },
      { id: "wash", label: "\u0627\u063A\u0633\u0644 \u0627\u0644\u0633\u0627\u0642 \u0627\u0644\u0632\u062C\u0627\u062C\u064A\u0629 \u0628\u0627\u0644\u0645\u0627\u0621 \u0648\u0646\u0638\u0641\u0647\u0627 \u062C\u064A\u062F\u064B\u0627 \u0641\u064A \u0643\u0644 \u0645\u0631\u0629", ok: true, x: 36, y: 382, w: 148, h: 118 },
      {
        id: "taste",
        label: "\u0646\u062F\u0648\u0642 \u0627\u0644\u0639\u064A\u0646\u0629",
        ok: false,
        x: 196,
        y: 382,
        w: 148,
        h: 118,
        audio: "aunt-safety-taste",
        line: "\u0644\u0627\u060C \u0645\u0645\u0646\u0648\u0639 \u0646\u062F\u0648\u0642 \u0623\u064A \u062D\u0627\u062C\u0629 \u0641\u064A \u0627\u0644\u0645\u0639\u0645\u0644."
      },
      {
        id: "touch",
        label: "\u0646\u0644\u0645\u0633\u0647\u0627 \u0628\u0625\u064A\u062F\u064A\u0646\u0627",
        ok: false,
        x: 356,
        y: 382,
        w: 148,
        h: 118,
        audio: "aunt-safety-touch",
        line: "\u0644\u0627\u060C \u0627\u0644\u0623\u0637\u0641\u0627\u0644 \u0645\u0627 \u0628\u064A\u0644\u0645\u0633\u0648\u0634 \u0627\u0644\u0642\u0637\u0639 \u0627\u0644\u0623\u062B\u0631\u064A\u0629."
      }
    ];
    const state = {};
    let alertOn = false;
    S.onDraw = (ctx) => {
      if (alertOn) {
        if (!GAME.player.goggles) {
          roundRect(ctx, 60, 150, 420, 70, 20);
          ctx.fillStyle = "rgba(18,11,6,.88)";
          ctx.fill();
          ctx.lineWidth = 3;
          ctx.strokeStyle = "#ffd36b";
          ctx.stroke();
          text(ctx, "\u0627\u0644\u0628\u0633 \u0646\u0636\u0627\u0631\u0629 \u0627\u0644\u0633\u0644\u0627\u0645\u0629", 270, 186, { size: 26, align: "center", weight: 900, color: "#ffe6b8" });
        }
        return;
      }
      for (const t of tiles) {
        const st = state[t.id];
        roundRect(ctx, t.x, t.y, t.w, t.h, 20);
        ctx.fillStyle = st === "ok" ? "rgba(122,209,164,.85)" : st === "no" ? "rgba(226,120,110,.8)" : "rgba(255,255,255,.9)";
        ctx.fill();
        ctx.lineWidth = 3;
        ctx.strokeStyle = st === "ok" ? "#3f9d6c" : st === "no" ? "#c0503f" : "rgba(217,130,43,.5)";
        ctx.stroke();
        {
          ctx.save();
          ctx.font = "700 15px Cairo, Tahoma, sans-serif";
          ctx.direction = "rtl";
          const ls = wrap(ctx, t.label, t.w - 24);
          ctx.restore();
          const lh = 21, y0 = t.y + t.h / 2 - (ls.length - 1) * lh / 2;
          ls.forEach((ln, k) => text(ctx, ln, t.x + t.w / 2, y0 + k * lh, { size: 15, align: "center", color: "#2a1a0c" }));
        }
        if (st === "ok") text(ctx, "\u2713", t.x + t.w - 22, t.y + 22, { size: 24, align: "center", color: "#1e6b46" });
      }
    };
    let solved = 0;
    while (solved < 4) {
      await new Promise((res) => {
        for (const t of tiles) {
          if (state[t.id]) continue;
          S.tapTarget({
            x: t.x + t.w / 2,
            y: t.y + t.h / 2,
            r: 86,
            label: "",
            color: "rgba(0,0,0,0)",
            onTap: async () => {
              S.hotspots = [];
              if (t.ok) {
                state[t.id] = "ok";
                solved++;
                sfx("correct");
              } else {
                state[t.id] = "no";
                S.shake(0.3);
                await S.say([{ who: "aunt", audio: t.audio, text: t.line }]);
                state[t.id] = null;
              }
              res();
            }
          });
        }
      });
    }
    sfx("success");
    alertOn = true;
    S.panel = null;
    S.actors = [a, p, l, z];
    await new Promise((res) => {
      S.button({ x: 135, y: 800, w: 270, h: 64, label: "\u0627\u0644\u0628\u0633 \u0627\u0644\u0646\u0636\u0627\u0631\u0629", size: 22, onTap: () => {
        S.buttons = [];
        res();
      } });
    });
    GAME.player.goggles = true;
    S.burst(p.x, p.y - 220, "#ffe6a6", 18, 120);
    sfx("success");
    await S.wait(900);
    alertOn = false;
    await S.say([{ who: "aunt", audio: "aunt-mumtaz", text: "\u0645\u0645\u062A\u0627\u0632!" }]);
    GAME.stageIndex = 3;
    go("litmus");
  }
  async function muralScene() {
    S.setBg("bg-mural", 0.18, 1, 1.22, -40);
    title("\u0642\u0627\u0639\u0629 \u0627\u0644\u062C\u062F\u0627\u0631\u064A\u0627\u062A");
    const p = S.add("player", { x: 62, y: 862, height: 310, facing: 1 });
    const l = S.add("layla", { x: 270, y: 866, height: 304, facing: -1 });
    const z = S.add("zain", { x: 478, y: 862, height: 308, facing: -1 });
    p.targetX = p.x;
    l.targetX = l.x;
    z.targetX = z.x;
    await S.say([
      { who: "aunt", audio: "aunt-mural-intro", text: "\u062A\u0639\u0627\u0644\u0648\u0627 \u0623\u0648\u0631\u064A\u0643\u0645 \u0627\u0644\u062C\u062F\u0627\u0631\u064A\u0629 \u0627\u0644\u0644\u064A \u0628\u0646\u0631\u0645\u0645\u0647\u0627." }
    ]);
    l.x = l.targetX = 270;
    z.x = z.targetX = 440;
    await S.walkTo(p, 110);
    await S.say([
      { who: "zain", audio: "zain-mural2", text: "\u0628\u0635\u0651 \u0643\u0648\u064A\u0633\u060C \u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0627\u0644\u062B\u0644\u0627\u062B \u062D\u0627\u062C\u0627\u062A \u0627\u0644\u0644\u064A \u0634\u0627\u064A\u0641\u0647\u0627 \u063A\u0631\u064A\u0628\u0629 \u0641\u064A \u0627\u0644\u0644\u0648\u062D\u0629." }
    ]);
    const clues = [
      { id: "drip", x: 462, y: 372, r: 62, rect: { x: 424, y: 326, w: 82, h: 104, r: 22 }, label: "\u0646\u0642\u0637 \u0645\u064A\u0627\u0647", who: "layla", audio: "layla-mural5", text: "\u0646\u0642\u0637 \u0645\u064A\u0627\u0647 \u0628\u062A\u0646\u0632\u0644 \u062A\u062D\u062A \u0648\u0635\u0644\u0629 \u0627\u0644\u0645\u0627\u0633\u0648\u0631\u0629. \u0627\u0644\u0645\u064A\u0629 \u0645\u0634 \u062C\u0627\u064A\u0629 \u0645\u0646 \u0627\u0644\u062C\u062F\u0627\u0631\u064A\u0629\u060C \u062F\u064A \u0628\u062A\u0628\u0644\u0644 \u0627\u0644\u062D\u064A\u0637\u0629 \u0627\u0644\u0644\u064A \u0648\u0631\u0627\u0647\u0627." },
      { id: "wet", x: 300, y: 432, r: 62, rect: { x: 248, y: 396, w: 104, h: 76, r: 26 }, label: "\u0628\u0642\u0639\u0629 \u0645\u0628\u0644\u0648\u0644\u0629", who: "layla", audio: "layla-mural4", text: "\u0627\u0644\u062D\u064A\u0637\u0629 \u062A\u062D\u062A\u0647\u0627 \u063A\u0627\u0645\u0642\u0629 \u0648\u0645\u0628\u0644\u0648\u0644\u0629." },
      { id: "crust", x: 200, y: 404, r: 66, rect: { x: 152, y: 368, w: 98, h: 74, r: 24 }, label: "\u0642\u0634\u0631\u0629 \u0628\u064A\u0636\u0627", who: "zain", audio: "zain-mural3b", text: "\u0647\u0648 \u062D\u062F \u0648\u0642\u0639 \u0644\u0628\u0646 \u0639\u0644\u0649 \u0627\u0644\u0631\u0633\u0645\u0629\u061F" }
    ];
    const found = {};
    S.onDraw = (ctx) => {
      let i = 0;
      for (const c of clues) {
        if (!found[c.id]) continue;
        const x = VW - 150 + i % 2 * 0, y = 120 + i * 62;
        roundRect(ctx, x, y, 140, 52, 14);
        ctx.fillStyle = "rgba(20,13,7,.82)";
        ctx.fill();
        ctx.strokeStyle = "rgba(255,211,107,.5)";
        ctx.lineWidth = 2;
        ctx.stroke();
        text(ctx, "\u2713 " + c.label, x + 130, y + 27, { size: 17, color: "#ffe6b8" });
        i++;
      }
    };
    const queue = [];
    clues.forEach((c) => {
      S.tapTarget({ x: c.x, y: c.y, r: c.r, hidden: true, rect: c.rect, onTap: () => {
        found[c.id] = true;
        S.burst(c.x, c.y, "#ffe6a6", 14, 100);
        queue.push(c);
      } });
    });
    let wrong = 0;
    S.onMissTap = () => {
      wrong++;
      if (wrong >= 3) {
        wrong = 0;
        S.toastMsg("\u0645\u0634 \u0647\u0646\u0627. \u0631\u0648\u0628\u0648 \u0639\u0646\u062F\u0647 \u062A\u0644\u0645\u064A\u062D \u0644\u0643", 2200);
        S.roboT = 7;
      }
    };
    let got = 0, idleFrom = S.time, nudged = false;
    while (got < clues.length) {
      if (queue.length) {
        const c = queue.shift();
        await S.say([{ who: c.who, audio: c.audio, text: c.text }]);
        got++;
        idleFrom = S.time;
        nudged = false;
        continue;
      }
      if (!nudged && S.time - idleFrom >= 7) {
        nudged = true;
        await S.say([{ who: "zain", audio: "zain-nudge2", text: "\u0644\u0648 \u0645\u0634 \u0634\u0627\u064A\u0641 \u062D\u0627\u062C\u0629 \u063A\u0631\u064A\u0628\u0629\u061F \u0627\u0633\u0623\u0644 \u0631\u0648\u0628\u0648." }]);
        idleFrom = S.time;
        continue;
      }
      await S.wait(80);
    }
    S.onMissTap = null;
    await S.say([{ who: "aunt", audio: "aunt-mural-lab", text: "\u0647\u0646\u0627\u062E\u062F \u0639\u064A\u0646\u0629 \u0645\u0646 \u0627\u0644\u062A\u0633\u0631\u064A\u0628 \u0648\u0646\u0631\u0648\u062D \u0627\u0644\u0645\u0639\u0645\u0644. \u0628\u0633 \u0627\u0644\u0623\u0648\u0644 \u0646\u0639\u062F\u0651\u064A \u0639\u0644\u0649 \u0639\u0645 \u062D\u0633\u0646 \u0646\u0627\u062E\u062F \u0645\u0646\u0647 \u0639\u064A\u0646\u0629 \u0627\u0644\u0635\u0627\u0628\u0648\u0646." }]);
    sfx("success");
    GAME.stageIndex = 2;
    go("map");
  }
  var PRED = ["\u062D\u0645\u0636\u064A", "\u0645\u062A\u0639\u0627\u062F\u0644", "\u0642\u0644\u0648\u064A"];
  function lerpHex(a, b, k) {
    const f = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
    const A1 = f(a), B1 = f(b);
    return "rgb(" + A1.map((v, i) => Math.round(v + (B1[i] - v) * k)).join(",") + ")";
  }
  function drawDipStrips(ctx, x, y, dragging, pr, strips) {
    const w = 32, h = 84, WL = 262;
    const dropped = pr.dropAt != null;
    const leaving = !!pr.leaving;
    const k = leaving ? 1 : dropped ? Math.min(1, Math.max(0, (S.time - pr.dropAt - 0.8) / 3)) : 0;
    let yy = y;
    if (dropped && !leaving) {
      const d = Math.min(1, (S.time - pr.dropAt) / 0.8);
      yy = 212 + 50 * (1 - Math.pow(1 - d, 2));
    }
    ctx.save();
    if (dragging) {
      ctx.shadowColor = "rgba(0,0,0,.35)";
      ctx.shadowBlur = 18;
      ctx.shadowOffsetY = 6;
    }
    strips.forEach((st) => {
      const sx = x + st.dx - w / 2, sy = yy - h / 2;
      roundRect(ctx, sx, sy, w, h, 7);
      ctx.fillStyle = st.base;
      ctx.fill();
      ctx.save();
      ctx.shadowColor = "transparent";
      const wl = leaving ? sy + h / 2 : WL;
      if (dropped && sy + h > wl) {
        ctx.save();
        ctx.beginPath();
        ctx.rect(sx - 2, wl, w + 4, sy + h - wl + 2);
        ctx.clip();
        roundRect(ctx, sx, sy, w, h, 7);
        ctx.fillStyle = lerpHex(st.base, st.to, k);
        ctx.fill();
        ctx.restore();
      }
      roundRect(ctx, sx, sy, w, h, 7);
      ctx.lineWidth = 2;
      ctx.strokeStyle = "rgba(70,45,20,.4)";
      ctx.stroke();
      ctx.restore();
    });
    ctx.restore();
    if (!pr.locked) strips.forEach((st) => text(ctx, String(st.label).replace("\u0648\u0631\u0642\u0629 ", ""), x + st.dx, y + h / 2 + 16, { size: 15, align: "center", color: "#5a3a1c" }));
  }
  var STRIP_RED = "#d8372f";
  var STRIP_BLUE = "#2f57c8";
  var QUIZ = [
    [
      { q: "\u0644\u0627 \u064A\u062A\u063A\u064A\u0631 \u0644\u0648\u0646 \u0634\u0631\u064A\u0637\u064A \u062F\u0648\u0651\u0627\u0631 \u0627\u0644\u0634\u0645\u0633 (\u0627\u0644\u0623\u062D\u0645\u0631 \u0648\u0627\u0644\u0623\u0632\u0631\u0642) \u0639\u0646\u062F \u0627\u062E\u062A\u0628\u0627\u0631\u0647\u0645\u0627 \u0628\u0640\u2026", o: ["\u062D\u0645\u0636 \u0627\u0644\u0647\u064A\u062F\u0631\u0648\u0643\u0644\u0648\u0631\u064A\u0643", "\u0627\u0644\u0645\u0627\u0621 \u0627\u0644\u0633\u0643\u0631\u064A", "\u0645\u0627\u0621 \u0627\u0644\u062C\u064A\u0631"], a: 1, h: "\u0627\u0644\u0645\u062D\u0644\u0648\u0644 \u0627\u0644\u0644\u064A \u0645\u0627\u0628\u064A\u063A\u064A\u0651\u0631\u0634 \u0627\u0644\u0644\u0648\u0646 \u062F\u0647 \u0627\u0644\u0645\u062A\u0639\u0627\u062F\u0644." },
      { q: "\u0645\u062D\u0644\u0648\u0644 \u0645\u062C\u0647\u0648\u0644 \u062D\u0648\u0651\u0644 \u0648\u0631\u0642\u0629 \u062F\u0648\u0651\u0627\u0631 \u0627\u0644\u0634\u0645\u0633 \u0627\u0644\u062D\u0645\u0631\u0627\u0621 \u0625\u0644\u0649 \u0627\u0644\u0632\u0631\u0642\u0627\u0621\u060C \u0641\u0647\u0648 \u0642\u062F \u064A\u0643\u0648\u0646\u2026", o: ["\u0645\u0627\u0621 \u0645\u0627\u0644\u062D", "\u0645\u062D\u0644\u0648\u0644 \u0623\u0645\u0648\u0646\u064A\u0627", "\u062D\u0645\u0636 \u0647\u064A\u062F\u0631\u0648\u0643\u0644\u0648\u0631\u064A\u0643 \u0645\u062E\u0641\u0641"], a: 1, h: "\u0627\u0644\u0648\u0631\u0642\u0629 \u0627\u0644\u062D\u0645\u0631\u0627 \u0628\u062A\u0632\u0631\u0642 \u0645\u0639 \u0627\u0644\u0645\u062D\u0644\u0648\u0644 \u0627\u0644\u0642\u0644\u0648\u064A." },
      { q: "\u0627\u0644\u062E\u0644 \u0648\u0639\u0635\u064A\u0631 \u0627\u0644\u0644\u064A\u0645\u0648\u0646 \u0644\u0647\u0645\u0627 \u0646\u0641\u0633 \u0627\u0644\u062A\u0623\u062B\u064A\u0631 \u0639\u0644\u0649 \u0648\u0631\u0642\u0629 \u062F\u0648\u0651\u0627\u0631 \u0627\u0644\u0634\u0645\u0633 \u0644\u0623\u0646\u0647\u0645\u0627\u2026", o: ["\u0645\u0646 \u0627\u0644\u0645\u062D\u0627\u0644\u064A\u0644 \u0627\u0644\u0642\u0644\u0648\u064A\u0629", "\u0645\u0646 \u0627\u0644\u0645\u062D\u0627\u0644\u064A\u0644 \u0627\u0644\u062D\u0645\u0636\u064A\u0629", "\u0645\u0646 \u0627\u0644\u0645\u062D\u0627\u0644\u064A\u0644 \u0627\u0644\u0645\u062A\u0639\u0627\u062F\u0644\u0629"], a: 1, h: "\u0627\u0644\u0627\u062A\u0646\u064A\u0646 \u0628\u064A\u062D\u0648\u0651\u0644\u0648\u0627 \u0627\u0644\u0648\u0631\u0642\u0629 \u0627\u0644\u0632\u0631\u0642\u0627 \u0644\u062D\u0645\u0631\u0627." }
    ],
    [
      { q: "\u0625\u0630\u0627 \u0642\u0645\u0646\u0627 \u0628\u062A\u0628\u062E\u064A\u0631 \u0623\u062D\u062F \u0627\u0644\u0645\u062D\u0627\u0644\u064A\u0644 \u0627\u0644\u062A\u0627\u0644\u064A\u0629 \u0641\u0633\u064A\u062A\u0631\u0643 \u0631\u0627\u0633\u0628\u064B\u0627 \u0635\u0644\u0628\u064B\u0627\u060C \u0648\u0625\u0630\u0627 \u0627\u062E\u062A\u0628\u0631\u0646\u0627\u0647 \u0628\u062F\u0648\u0651\u0627\u0631 \u0627\u0644\u0634\u0645\u0633 \u0641\u0644\u0646 \u064A\u063A\u064A\u0651\u0631 \u0627\u0644\u0644\u0648\u0646\u060C \u0641\u0647\u0648\u2026", o: ["\u0639\u0635\u064A\u0631 \u0627\u0644\u0644\u064A\u0645\u0648\u0646", "\u0645\u062D\u0644\u0648\u0644 \u0627\u0644\u0635\u0627\u0628\u0648\u0646", "\u0627\u0644\u0645\u0627\u0621 \u0627\u0644\u0645\u0627\u0644\u062D"], a: 2, h: "\u0627\u0644\u0645\u0644\u062D \u0628\u064A\u0641\u0636\u0644 \u0641\u064A \u0627\u0644\u0637\u0628\u0642 \u0628\u0639\u062F \u0627\u0644\u062A\u0628\u062E\u064A\u0631\u060C \u0648\u0627\u0644\u0645\u062A\u0639\u0627\u062F\u0644 \u0645\u0627\u0628\u064A\u063A\u064A\u0651\u0631\u0634 \u0627\u0644\u0644\u0648\u0646." },
      { q: "\u064A\u0639\u062A\u0628\u0631 \u2026 \u0645\u0646 \u0623\u0645\u062B\u0644\u0629 \u0627\u0644\u0645\u062D\u0627\u0644\u064A\u0644 \u0627\u0644\u0642\u0644\u0648\u064A\u0629.", o: ["\u0627\u0644\u062E\u0644", "\u0645\u062D\u0644\u0648\u0644 \u0627\u0644\u0635\u0627\u0628\u0648\u0646", "\u0627\u0644\u0645\u0627\u0621 \u0627\u0644\u0645\u0642\u0637\u0631"], a: 1, h: "\u0627\u0644\u0642\u0644\u0648\u064A \u0628\u064A\u062D\u0648\u0651\u0644 \u0627\u0644\u0648\u0631\u0642\u0629 \u0627\u0644\u062D\u0645\u0631\u0627 \u0644\u0632\u0631\u0642\u0627." },
      { q: "\u0627\u0644\u0648\u0631\u0642\u0629 \u0627\u0644\u062D\u0645\u0631\u0627 \u0628\u0642\u062A \u0632\u0631\u0642\u0627 \u0645\u0639 \u0639\u064A\u0646\u0629 \u0627\u0644\u062A\u0633\u0631\u0628\u060C \u0641\u0647\u064A \u0642\u062F \u062A\u0643\u0648\u0646\u2026", o: ["\u0645\u0627\u0621 \u0627\u0644\u062C\u064A\u0631", "\u0639\u0635\u064A\u0631 \u0627\u0644\u0644\u064A\u0645\u0648\u0646", "\u0627\u0644\u0645\u0627\u0621 \u0627\u0644\u0645\u0642\u0637\u0631"], a: 0, h: "\u0627\u0644\u062D\u0645\u0631\u0627 \u0627\u0644\u0644\u064A \u0628\u062A\u0632\u0631\u0642 \u0645\u0639\u0646\u0627\u0647\u0627 \u0645\u062D\u0644\u0648\u0644 \u0642\u0644\u0648\u064A." }
    ],
    [
      { q: "\u0639\u0646\u062F \u062A\u0628\u062E\u064A\u0631 \u0627\u0644\u0645\u064A\u0627\u0647 \u0627\u0644\u0641\u0648\u0627\u0631\u0629 \u062A\u0645\u0627\u0645\u064B\u0627\u060C \u064A\u062A\u0628\u0642\u0649 \u0641\u064A \u0627\u0644\u0637\u0628\u0642\u2026", o: ["\u0645\u0633\u062D\u0648\u0642 \u0623\u0628\u064A\u0636", "\u0644\u0627 \u064A\u062A\u0628\u0642\u0649 \u0623\u064A \u0634\u064A\u0621", "\u0628\u0644\u0648\u0631\u0627\u062A \u0645\u0644\u062D"], a: 1, h: "\u0627\u0644\u063A\u0627\u0632 \u0627\u0644\u062F\u0627\u064A\u0628 \u0628\u064A\u0637\u064A\u0631 \u0641\u064A \u0627\u0644\u0647\u0648\u0627\u0621." },
      { q: "\u0627\u0644\u0641\u0631\u0642 \u0628\u064A\u0646 \u062A\u0628\u062E\u064A\u0631 \u0627\u0644\u0645\u0627\u0621 \u0627\u0644\u0645\u0627\u0644\u062D \u0648\u062A\u0628\u062E\u064A\u0631 \u0627\u0644\u0645\u064A\u0627\u0647 \u0627\u0644\u0641\u0648\u0627\u0631\u0629 \u064A\u0639\u0648\u062F \u0625\u0644\u0649\u2026", o: ["\u062D\u062C\u0645 \u0627\u0644\u0645\u0627\u0621", "\u062F\u0631\u062C\u0629 \u062D\u0631\u0627\u0631\u0629 \u0627\u0644\u0645\u0648\u0642\u062F", "\u0646\u0648\u0639 \u0627\u0644\u0645\u0627\u062F\u0629 \u0627\u0644\u0630\u0627\u0626\u0628\u0629 (\u0635\u0644\u0628\u0629 \u0623\u0645 \u063A\u0627\u0632\u064A\u0629)"], a: 2, h: "\u0627\u0644\u0645\u0644\u062D \u0645\u0627\u062F\u0629 \u0635\u0644\u0628\u0629\u060C \u0648\u0627\u0644\u063A\u0627\u0632 \u0628\u064A\u0637\u064A\u0631." },
      { q: "\u0639\u0646\u062F \u062A\u0628\u062E\u064A\u0631 \u0645\u062D\u0644\u0648\u0644 \u0635\u0648\u062F\u0627 \u0627\u0644\u062E\u0628\u0632\u060C \u0627\u0644\u0645\u0627\u062F\u0629 \u0627\u0644\u0635\u0644\u0628\u0629 \u0627\u0644\u0630\u0627\u0626\u0628\u0629\u2026", o: ["\u062A\u0637\u064A\u0631 \u0641\u064A \u0627\u0644\u0647\u0648\u0627\u0621", "\u062A\u062A\u0628\u0642\u0649 \u0641\u064A \u0642\u0627\u0639 \u0627\u0644\u0637\u0628\u0642", "\u062A\u062A\u062D\u0648\u0644 \u0625\u0644\u0649 \u063A\u0627\u0632"], a: 1, h: "\u0627\u0644\u0645\u0648\u0627\u062F \u0627\u0644\u0635\u0644\u0628\u0629 \u0627\u0644\u062F\u0627\u064A\u0628\u0629 \u0628\u062A\u0641\u0636\u0644 \u0628\u0639\u062F \u0627\u0644\u062A\u0628\u062E\u064A\u0631." }
    ],
    [
      { q: "\u0627\u0644\u063A\u0627\u0632 \u0627\u0644\u0630\u0627\u0626\u0628 \u0641\u064A \u0627\u0644\u0645\u064A\u0627\u0647 \u0627\u0644\u0641\u0648\u0627\u0631\u0629 \u0647\u0648 \u063A\u0627\u0632\u2026", o: ["\u0627\u0644\u0623\u0643\u0633\u062C\u064A\u0646", "\u0627\u0644\u0646\u064A\u062A\u0631\u0648\u062C\u064A\u0646", "\u062B\u0627\u0646\u064A \u0623\u0643\u0633\u064A\u062F \u0627\u0644\u0643\u0631\u0628\u0648\u0646"], a: 2, h: "\u0627\u0644\u063A\u0627\u0632 \u0627\u0644\u0644\u064A \u0628\u064A\u0639\u0645\u0644 \u0627\u0644\u0641\u0642\u0627\u0639\u0627\u062A \u0641\u064A \u0627\u0644\u0643\u0648\u0644\u0627." },
      { q: "\u0627\u0644\u0645\u0627\u062F\u0629 \u0627\u0644\u063A\u0627\u0632\u064A\u0629 \u0627\u0644\u0630\u0627\u0626\u0628\u0629 \u0641\u064A \u0627\u0644\u0645\u0627\u0621\u060C \u0639\u0646\u062F \u062A\u0633\u062E\u064A\u0646\u0647\u2026", o: ["\u062A\u062A\u0628\u0642\u0649 \u0641\u064A \u0642\u0627\u0639 \u0627\u0644\u0637\u0628\u0642", "\u062A\u062A\u0635\u0627\u0639\u062F \u0648\u062A\u062A\u0637\u0627\u064A\u0631 \u0641\u064A \u0627\u0644\u0647\u0648\u0627\u0621", "\u062A\u062A\u062D\u0648\u0644 \u0625\u0644\u0649 \u0645\u0627\u062F\u0629 \u0635\u0644\u0628\u0629"], a: 1, h: "\u0627\u0644\u063A\u0627\u0632 \u0645\u0627\u0628\u064A\u0641\u0636\u0644\u0634\u060C \u0628\u064A\u0647\u0631\u0628 \u0641\u064A \u0627\u0644\u0647\u0648\u0627\u0621." },
      { q: "\u0646\u0637\u0641\u0626 \u0645\u0648\u0642\u062F \u0627\u0644\u063A\u0627\u0632 \u0639\u0646\u062F\u0645\u0627 \u064A\u062A\u0628\u0642\u0649 \u0642\u0644\u064A\u0644 \u062C\u062F\u064B\u0627 \u0645\u0646 \u0627\u0644\u0633\u0627\u0626\u0644\u060C \u0644\u0623\u0646\u2026", o: ["\u0627\u0644\u062D\u0631\u0627\u0631\u0629 \u0627\u0644\u0645\u062A\u0628\u0642\u064A\u0629 \u062A\u0643\u0645\u0644 \u0627\u0644\u062A\u0628\u062E\u064A\u0631 \u0628\u0623\u0645\u0627\u0646", "\u0639\u0634\u0627\u0646 \u0646\u0648\u0641\u0631 \u0627\u0644\u063A\u0627\u0632", "\u0639\u0634\u0627\u0646 \u0627\u0644\u0637\u0628\u0642 \u0645\u0627\u064A\u062A\u0643\u0633\u0631\u0634"], a: 0, h: "\u0627\u0644\u062D\u0631\u0627\u0631\u0629 \u0627\u0644\u0644\u064A \u0641\u0627\u0636\u0644\u0629 \u0643\u0641\u0627\u064A\u0629 \u062A\u0643\u0645\u0644 \u0627\u0644\u062A\u0628\u062E\u064A\u0631." }
    ],
    [
      { q: "\u0627\u0644\u0646\u0637\u0631\u0648\u0646 \u0645\u0633\u062D\u0648\u0642 \u0642\u0644\u0648\u064A. \u0644\u0648 \u0627\u062E\u062A\u0628\u0631\u0646\u0627\u0647 \u0628\u0648\u0631\u0642\u0629 \u062F\u0648\u0651\u0627\u0631 \u0627\u0644\u0634\u0645\u0633 \u0627\u0644\u062D\u0645\u0631\u0627\u0621\u060C \u0641\u0625\u0646\u0647\u0627\u2026", o: ["\u062A\u0641\u0636\u0644 \u062D\u0645\u0631\u0627\u0621", "\u062A\u062A\u062D\u0648\u0644 \u0625\u0644\u0649 \u0627\u0644\u0632\u0631\u0642\u0627\u0621", "\u062A\u062A\u062D\u0648\u0644 \u0625\u0644\u0649 \u0627\u0644\u062E\u0636\u0631\u0627\u0621"], a: 1, h: "\u0627\u0644\u0642\u0644\u0648\u064A \u0628\u064A\u062D\u0648\u0651\u0644 \u0627\u0644\u0648\u0631\u0642\u0629 \u0627\u0644\u062D\u0645\u0631\u0627 \u0644\u0632\u0631\u0642\u0627." },
      { q: "\u0644\u0634\u0645 \u0631\u0627\u0626\u062D\u0629 \u0645\u062D\u0644\u0648\u0644 \u0633\u0627\u062E\u0646 \u0641\u064A \u0637\u0628\u0642 \u0627\u0644\u062A\u0628\u062E\u064A\u0631 \u0628\u0623\u0645\u0627\u0646\u060C \u0646\u0633\u062A\u062E\u062F\u0645\u2026", o: ["\u062A\u0642\u0631\u064A\u0628 \u0627\u0644\u0623\u0646\u0641 \u0645\u0646 \u0627\u0644\u0637\u0628\u0642", "\u0627\u0644\u064A\u062F \u0644\u062A\u0648\u062C\u064A\u0647 \u0627\u0644\u0631\u0627\u0626\u062D\u0629 \u0646\u062D\u0648 \u0627\u0644\u0623\u0646\u0641", "\u062A\u063A\u0637\u064A\u0629 \u0627\u0644\u0637\u0628\u0642 \u0628\u0627\u0644\u0643\u0627\u0645\u0644"], a: 1, h: "\u0645\u0627\u064A\u0646\u0641\u0639\u0634 \u0646\u0642\u0631\u0651\u0628 \u0648\u0634\u0646\u0627 \u0645\u0646 \u0627\u0644\u0637\u0628\u0642." },
      { q: "\u0646\u063A\u0633\u0644 \u0627\u0644\u0633\u0627\u0642 \u0627\u0644\u0632\u062C\u0627\u062C\u064A\u0629 \u062C\u064A\u062F\u064B\u0627 \u0628\u064A\u0646 \u0627\u062E\u062A\u0628\u0627\u0631 \u0648\u0622\u062E\u0631\u060C \u0644\u0623\u0646\u2026", o: ["\u0627\u0644\u0645\u062D\u0627\u0644\u064A\u0644 \u062A\u062E\u062A\u0644\u0637 \u0648\u062A\u0639\u0637\u064A \u0646\u062A\u0627\u0626\u062C \u062E\u0627\u0637\u0626\u0629", "\u0627\u0644\u0633\u0627\u0642 \u062A\u062A\u0628\u0631\u062F", "\u0627\u0644\u0633\u0627\u0642 \u062A\u0644\u0645\u0639"], a: 0, h: "\u0644\u0648 \u0641\u0636\u0644 \u0645\u062D\u0644\u0648\u0644 \u0642\u062F\u064A\u0645 \u0639\u0644\u064A\u0647\u0627\u060C \u0627\u0644\u0646\u062A\u064A\u062C\u0629 \u0647\u062A\u062A\u0644\u062E\u0628\u0637." }
    ]
  ];
  async function quiz(label, qs) {
    S.onDraw = null;
    S.onUpdate = null;
    S.onTop = null;
    S.panel = null;
    S.actors = [];
    S.hotspots = [];
    S.drags = [];
    S.props = [];
    S.buttons = [];
    let qi = 0, hintTxt = "", cur = 67, stageGot = 0;
    S.onDraw = (ctx) => {
      roundRect(ctx, 24, 96, 492, 380, 22);
      ctx.fillStyle = "rgba(255,248,235,.95)";
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = "#d9822b";
      ctx.stroke();
      text(ctx, "\u062C\u0645\u0651\u0639 \u062C\u0648\u0627\u0647\u0631! " + label, 240, 132, { size: 19, align: "center", weight: 900, color: "#8a5a20" });
      text(ctx, "\u0633\u0624\u0627\u0644 " + (qi + 1) + " \u0645\u0646 " + qs.length + "  \u2022  " + cur + " \u062C\u0648\u0647\u0631\u0629", 240, 166, { size: 17, align: "center", color: "#1f7a9a", weight: 900 });
      ctx.save();
      ctx.font = "900 23px Cairo, Tahoma, sans-serif";
      const lines = wrap(ctx, qs[Math.min(qi, qs.length - 1)].q, 390);
      ctx.restore();
      lines.forEach((l, i) => text(ctx, l, 240, 222 + i * 38, { size: 23, align: "center", weight: 900, color: "#2a1a0c" }));
      if (hintTxt) {
        ctx.save();
        ctx.font = "700 17px Cairo, Tahoma, sans-serif";
        const hl = wrap(ctx, hintTxt, 400);
        ctx.restore();
        hl.forEach((l, i) => text(ctx, l, 250, 396 + i * 26, { size: 17, align: "center", color: "#b5651d" }));
      }
    };
    for (qi = 0; qi < qs.length; qi++) {
      const q = qs[qi];
      const full = qi < 2 ? 67 : 66;
      cur = full;
      hintTxt = "";
      let tries = 0, gained = 0;
      const gone = [];
      for (; ; ) {
        let pick = -1;
        S.buttons = [];
        q.o.forEach((lab, i) => {
          if (gone.includes(i)) return;
          S.button({ x: 40, y: 500 + i * 80, w: 460, h: 64, label: lab, size: 19, onTap: () => {
            pick = i;
          } });
        });
        while (pick < 0) await S.wait(60);
        S.buttons = [];
        if (pick === q.a) {
          gained = tries === 0 ? full : Math.floor(full / 2);
          sfx("correct");
          break;
        }
        tries++;
        gone.push(pick);
        S.shake(0.25);
        if (tries >= 2) {
          hintTxt = "\u0627\u0644\u0625\u062C\u0627\u0628\u0629 \u0627\u0644\u0635\u062D: " + q.o[q.a];
          await S.wait(1700);
          break;
        }
        hintTxt = "\u062A\u0644\u0645\u064A\u062D: " + q.h + " \u062C\u0631\u0651\u0628 \u062A\u0627\u0646\u064A\u060C \u0648\u0627\u0644\u062C\u0648\u0627\u0647\u0631 \u0647\u062A\u0628\u0642\u0649 \u0627\u0644\u0646\u0635.";
        cur = Math.floor(full / 2);
      }
      if (gained > 0) {
        stageGot += gained;
        S.flyGems(270, 300, gained);
        S.burst(270, 300, "#7fe0ff", 26, 170);
        S.toastMsg("+" + gained + " \u062C\u0648\u0647\u0631\u0629", 900);
        await S.wait(850);
      }
    }
    hintTxt = "";
    S.onDraw = null;
    S.toastMsg("\u062C\u0645\u0639\u062A " + stageGot + " \u062C\u0648\u0647\u0631\u0629 \u0641\u064A \u0627\u0644\u0645\u0631\u062D\u0644\u0629 \u062F\u064A", 1100);
    await S.wait(1e3);
  }
  var RES_LINES = {
    acid: { audio: "zain-res-acid-wow", text: "\u0648\u0627\u0627\u0627\u0648.. \u0627\u0644\u0648\u0631\u0642\u0629 \u0627\u0644\u0632\u0631\u0642\u0627 \u0628\u0642\u062A \u062D\u0645\u0631\u0627! \u0647\u0627\u0647\u0627\u0647\u0627" },
    base: { audio: "zain-res-base-magic", text: "\u062F\u0647 \u0633\u062D\u0631! \u0645\u0634 \u0645\u0635\u062F\u0642! \u0627\u0644\u0648\u0631\u0642\u0629 \u0627\u0644\u062D\u0645\u0631\u0627 \u0628\u0642\u062A \u0632\u0631\u0642\u0627." },
    neutral: { audio: "zain-res-neutral-where", text: "\u0645\u0627\u0641\u064A\u0634 \u062A\u063A\u064A\u064A\u0631.. \u063A\u0631\u064A\u0628\u0629\u061F \u0641\u064A\u0646 \u0627\u0644\u0633\u062D\u0631\u061F" }
  };
  function zainResult(redStays, blueStays) {
    const k = redStays ? blueStays ? "neutral" : "acid" : "base";
    const lines = [{ who: "zain", audio: RES_LINES[k].audio, text: RES_LINES[k].text }];
    if (k === "neutral") {
      lines.push({ who: "aunt", audio: "aunt-res-neutral", text: "\u062F\u0647 \u0645\u0639\u0646\u0627\u0647 \u0625\u0646 \u0627\u0644\u0639\u064A\u0646\u0629 \u0645\u062A\u0639\u0627\u062F\u0644\u0629\u060C \u0645\u0634 \u062D\u0645\u0636 \u0648\u0645\u0634 \u0642\u0644\u0648\u064A." });
      lines.push({ who: "aunt", audio: "aunt-res-neutral-examples2", text: "\u0632\u064A \u0627\u0644\u0645\u0627\u0621\u060C \u0648\u0645\u062D\u0644\u0648\u0644 \u0627\u0644\u0645\u0644\u062D \u0648\u0627\u0644\u0633\u0643\u0631." });
    }
    return S.say(lines);
  }
  async function litmusScene() {
    S.setBg("bg-lab", 0.5);
    title("\u0627\u0644\u0645\u0639\u0645\u0644 \u2014 \u0623\u0646\u0648\u0627\u0639 \u0627\u0644\u0645\u062D\u0627\u0644\u064A\u0644");
    const PANEL = { x: 24, y: 96, w: 492, h: 470, title: "\u0627\u062E\u062A\u0628\u0627\u0631 \u062F\u0648\u0627\u0631 \u0627\u0644\u0634\u0645\u0633" };
    S.panel = null;
    let phase = "bench";
    const BENCH = [
      { key: "glass-salt", name: "\u0639\u0635\u064A\u0631 \u0644\u064A\u0645\u0648\u0646", x: 54, tag: "\u0639\u064A\u0646\u0629 \u0661" },
      { key: "glass-salt", name: "\u0645\u062D\u0644\u0648\u0644 \u0635\u0627\u0628\u0648\u0646", x: 154, tag: "\u0639\u064A\u0646\u0629 \u0662" },
      { key: "glass-salt", name: "\u0645\u062D\u0644\u0648\u0644 \u0645\u0644\u062D", x: 254, tag: "\u0639\u064A\u0646\u0629 \u0663" },
      { key: "glass-hcl", name: "\u062D\u0645\u0636 \u0627\u0644\u0647\u064A\u062F\u0631\u0648\u0643\u0644\u0648\u0631\u064A\u0643", x: 354 }
    ];
    const CAB = { x: 392, y: 238, w: 136, h: 276 };
    const SHELF_COL = ["#d8372f", "#8a8f98", "#2f57c8"];
    const SHELVES = [0, 1, 2].map((i) => ({ id: i, x: CAB.x + CAB.w / 2, y: CAB.y + 14 + i * 88 + 44, r: 52 }));
    const placed = [];
    const slot = [];
    let sortingIdx = -1;
    const STATION = { x: 462, y: 566 };
    const used = [false, false, false, false];
    let hint = "";
    let extraPrompt = "";
    let kindLine = "";
    let carry = null;
    const glassAt = (ctx, key, x, y, hh, a = 1) => {
      const im = IMG[key];
      if (!im) return;
      const ww = im.width / im.height * hh;
      ctx.save();
      ctx.globalAlpha = a;
      ctx.drawImage(im, x - ww / 2, y - hh, ww, hh);
      ctx.restore();
    };
    const drawCabinet = (ctx) => {
      ctx.save();
      const g = ctx.createLinearGradient(CAB.x, 0, CAB.x + CAB.w, 0);
      g.addColorStop(0, "#6b4524");
      g.addColorStop(0.5, "#855a30");
      g.addColorStop(1, "#5c3a1c");
      roundRect(ctx, CAB.x - 8, CAB.y - 10, CAB.w + 16, CAB.h + 20, 12);
      ctx.fillStyle = g;
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = "#3a2410";
      ctx.stroke();
      PRED.forEach((lab, i) => {
        const y = CAB.y + 14 + i * 88;
        roundRect(ctx, CAB.x + 4, y, CAB.w - 8, 80, 8);
        ctx.fillStyle = "#2a1a0c";
        ctx.fill();
        ctx.fillStyle = "rgba(255,225,170,.18)";
        ctx.fillRect(CAB.x + 4, y + 76, CAB.w - 8, 4);
        roundRect(ctx, CAB.x + 4, y, CAB.w - 8, 22, 8);
        ctx.fillStyle = SHELF_COL[i];
        ctx.fill();
      });
      ctx.restore();
      PRED.forEach((lab, i) => text(ctx, lab, CAB.x + CAB.w / 2, CAB.y + 14 + i * 88 + 17, { size: 15, align: "center", weight: 900, color: "#fff" }));
      placed.forEach((sh, si) => {
        if (sh !== void 0) glassAt(ctx, BENCH[si].key, CAB.x + CAB.w / 2 + (sh === 0 ? slot[si] ? 30 : -30 : 0), CAB.y + 14 + sh * 88 + 78, 56, 1);
      });
    };
    const drawBench = (ctx) => {
      ctx.save();
      const g = ctx.createLinearGradient(0, 580, 0, 700);
      g.addColorStop(0, "#9a6a3a");
      g.addColorStop(0.18, "#845726");
      g.addColorStop(1, "#4e3016");
      roundRect(ctx, 14, 580, VW - 28, 120, 14);
      ctx.fillStyle = g;
      ctx.fill();
      ctx.fillStyle = "rgba(255,225,170,.35)";
      ctx.fillRect(22, 582, VW - 44, 5);
      ctx.restore();
      ctx.save();
      const pl = 1 + Math.sin(S.time * 3) * 0.05;
      roundRect(ctx, STATION.x - 62, STATION.y - 10, 124, 22, 8);
      ctx.fillStyle = "#e9e2d6";
      ctx.fill();
      shapeGlow(ctx, STATION.x - 62, STATION.y - 10, 124, 22, S.time, 8);
      ctx.restore();
      text(ctx, "\u0645\u0643\u0627\u0646 \u0627\u0644\u0627\u062E\u062A\u0628\u0627\u0631", STATION.x + 8, STATION.y + 44, { size: 17, align: "center", color: "#ffe9bd" });
      drawCabinet(ctx);
      BENCH.forEach((b, i) => {
        if (carry && carry.i === i && carry.mode !== "back") return;
        if (sortingIdx === i) return;
        if (placed[i] !== void 0) {
          text(ctx, "\u2713", b.x, 540, { size: 34, align: "center", weight: 900, color: "#8de3a8", shadow: 8 });
          return;
        }
        glassAt(ctx, b.key, b.x, 570, 104, 1);
        if (b.tag) text(ctx, b.tag, b.x, 450, { size: 15, align: "center", weight: 900, color: "#ffe9bd", shadow: 6 });
      });
      if (hint && !S.toast) {
        ctx.save();
        ctx.font = "700 19px Cairo, Tahoma, sans-serif";
        const w = ctx.measureText(hint).width + 40;
        roundRect(ctx, VW / 2 - w / 2, 110, w, 44, 22);
        ctx.fillStyle = "rgba(20,12,6,.88)";
        ctx.fill();
        ctx.strokeStyle = "rgba(255,211,107,.55)";
        ctx.lineWidth = 2;
        ctx.stroke();
        ctx.restore();
        text(ctx, hint, VW / 2, 133, { size: 19, align: "center", color: "#ffe9bd" });
      }
    };
    let sampleName = "";
    let glassKey = "";
    let resRed = "";
    let resBlue = "";
    const cast = S.add("player", { x: 200, y: 816, height: 300, facing: 1 });
    S.onTop = (ctx) => {
      if (!carry || phase !== "bench") return;
      glassAt(ctx, BENCH[carry.i].key, carry.x, carry.y, carry.hh || 104);
    };
    S.onUpdate = (dt) => {
      if (!carry) return;
      carry.t += dt;
      const bx = BENCH[carry.i].x, by = 570;
      if (carry.mode === "lift") {
        const k = Math.min(1, carry.t / 0.4), e = 1 - Math.pow(1 - k, 3);
        const hx = cast.x + cast.facing * 54, hy = cast.y - 150;
        carry.x = bx + (hx - bx) * e;
        carry.y = by + (hy - by) * e - Math.sin(k * Math.PI) * 30;
        if (k >= 1) carry.mode = "hold";
      } else if (carry.mode === "hold") {
        carry.x = cast.x + cast.facing * 54;
        carry.y = cast.y - 150 + Math.sin(cast.phase * 2) * 4;
      } else if (carry.mode === "drop") {
        const k = Math.min(1, carry.t / 0.35), e = k * k;
        carry.x = carry.fx + (STATION.x - carry.fx) * k;
        carry.y = carry.fy + (STATION.y - 8 - carry.fy) * e - Math.sin(k * Math.PI) * 40;
        if (k >= 1) carry.mode = "dropped";
      } else if (carry.mode === "auto") {
        const k = Math.min(1, carry.t / 1.4), e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        carry.x = carry.fx + (carry.tx - carry.fx) * e;
        carry.y = carry.fy + (carry.ty - carry.fy) * e - Math.sin(k * Math.PI) * 70;
        carry.hh = 104 + (56 - 104) * e;
        if (k >= 1) {
          carry.mode = "arrived";
          if (carry.res) carry.res();
        }
      } else if (carry.mode === "back") {
        const k = Math.min(1, carry.t / 0.5), e = 1 - Math.pow(1 - k, 2);
        carry.x = STATION.x + (bx - STATION.x) * e;
        carry.y = STATION.y - 8 + (by - STATION.y + 8) * e - Math.sin(k * Math.PI) * 60;
        if (k >= 1) carry.mode = "done";
      }
    };
    S.onDraw = (ctx) => {
      if (phase !== "panel") {
        drawBench(ctx);
        return;
      }
      const im = glassKey ? IMG[glassKey] : null;
      if (im) {
        const hh = 240, ww = im.width / im.height * hh;
        ctx.drawImage(im, 268 - ww / 2, 292 - hh / 2, ww, hh);
      }
      text(ctx, sampleName, 268, 150, { size: 22, align: "center", color: "#2a1a0c" });
      if (resRed) text(ctx, resRed, 268, 418, { size: 19, align: "center", weight: 900, color: "#2a7a46" });
      if (resBlue) text(ctx, resBlue, 268, 448, { size: 19, align: "center", weight: 900, color: "#2a7a46" });
      if (!resRed && !resBlue) {
        text(ctx, extraPrompt || "\u0627\u0633\u062D\u0628 \u0627\u0644\u0648\u0631\u0642\u062A\u064A\u0646 \u0633\u0648\u0627 \u0644\u0644\u0643\u0648\u0628\u0627\u064A\u0629 \u0648\u0634\u0648\u0641 \u0644\u0648\u0646\u0647\u0645", 268, 424, { size: extraPrompt ? 20 : 16, align: "center", weight: extraPrompt ? 900 : 400, color: "#6b533a" });
      }
      if (kindLine) text(ctx, kindLine, 268, 480, { size: 20, align: "center", weight: 900, color: "#6b3d12" });
    };
    await S.say([{ who: "aunt", audio: "aunt-lab", text: "\u0647\u0646\u062E\u062A\u0628\u0631 \u0627\u0644\u0645\u062D\u0627\u0644\u064A\u0644 \u062F\u064A \u0633\u0648\u0627." }]);
    const samples = [
      { name: "\u0639\u0635\u064A\u0631 \u0644\u064A\u0645\u0648\u0646", glass: "glass-salt", mystery: true, after: { red: "#d8372f", blue: "#d8372f" }, answer: 0, who: "zain", audio: "zain-acid", line: "\u0627\u0644\u0648\u0631\u0642\u0629 \u0627\u0644\u0632\u0631\u0642\u0627\u0621 \u0628\u0642\u062A \u062D\u0645\u0631\u0627\u0621.", predAudio: "aunt-predict-lemon", predText: "\u0625\u064A\u0647 \u062A\u0648\u0642\u0639\u0643 \u0627\u0644\u0623\u0648\u0644 \u0644\u0639\u0635\u064A\u0631 \u0627\u0644\u0644\u064A\u0645\u0648\u0646\u061F", conclAudio: "aunt-concl-acid2", concl: "\u064A\u0628\u0642\u0649 \u0627\u0644\u0639\u064A\u0646\u0629 \u062F\u064A \u062D\u0645\u0636\u064A\u0629\u060C \u064A\u0639\u0646\u064A \u0645\u0645\u0643\u0646 \u062A\u0643\u0648\u0646 \u0639\u0635\u064A\u0631 \u0644\u064A\u0645\u0648\u0646 \u0623\u0648 \u062E\u0644 \u0623\u0648 \u0623\u064A \u062D\u0627\u062C\u0629 \u062D\u0627\u0645\u0636\u0629." },
      { name: "\u0645\u062D\u0644\u0648\u0644 \u0635\u0627\u0628\u0648\u0646", glass: "glass-salt", mystery: true, after: { red: "#2f57c8", blue: "#2f57c8" }, answer: 2, who: "layla", audio: "layla-base", line: "\u0627\u0644\u0648\u0631\u0642\u0629 \u0627\u0644\u062D\u0645\u0631\u0627\u0621 \u0628\u0642\u062A \u0632\u0631\u0642\u0627\u0621.", predAudio: "aunt-predict-soap", predText: "\u0625\u064A\u0647 \u062A\u0648\u0642\u0639\u0643 \u0627\u0644\u0623\u0648\u0644 \u0644\u0645\u062D\u0644\u0648\u0644 \u0627\u0644\u0635\u0627\u0628\u0648\u0646\u061F", conclAudio: "aunt-concl-base2", concl: "\u064A\u0628\u0642\u0649 \u0627\u0644\u0639\u064A\u0646\u0629 \u062F\u064A \u0642\u0644\u0648\u064A\u0629\u060C \u064A\u0639\u0646\u064A \u0645\u0645\u0643\u0646 \u062A\u0643\u0648\u0646 \u0645\u062D\u0644\u0648\u0644 \u0635\u0627\u0628\u0648\u0646 \u0623\u0648 \u0623\u064A \u062D\u0627\u062C\u0629 \u0642\u0627\u0639\u062F\u064A\u0629." },
      { name: "\u0645\u062D\u0644\u0648\u0644 \u0645\u0644\u062D", glass: "glass-salt", mystery: true, after: { red: "#d8372f", blue: "#2f57c8" }, answer: 1, who: "zain", audio: "zain-none", line: "\u0627\u0644\u0648\u0631\u0642\u062A\u064A\u0646 \u0632\u064A \u0645\u0627 \u0647\u0645\u0627.", predAudio: "aunt-predict-salt", predText: "\u0625\u064A\u0647 \u062A\u0648\u0642\u0639\u0643 \u0627\u0644\u0623\u0648\u0644 \u0644\u0645\u062D\u0644\u0648\u0644 \u0627\u0644\u0645\u0644\u062D\u061F", conclAudio: "aunt-concl-neutral2", concl: "\u064A\u0628\u0642\u0649 \u0627\u0644\u0639\u064A\u0646\u0629 \u062F\u064A \u0645\u062A\u0639\u0627\u062F\u0644\u0629\u060C \u064A\u0639\u0646\u064A \u0645\u0645\u0643\u0646 \u062A\u0643\u0648\u0646 \u0645\u064A\u0627\u0647 \u0645\u0627\u0644\u062D\u0629 \u0623\u0648 \u0645\u064A\u0627\u0647 \u0639\u0627\u062F\u064A\u0629." },
      { name: "\u062D\u0645\u0636 \u0627\u0644\u0647\u064A\u062F\u0631\u0648\u0643\u0644\u0648\u0631\u064A\u0643", glass: "glass-hcl", after: { red: "#d8372f", blue: "#d8372f" }, answer: 0, who: "zain", audio: "zain-acid", line: "\u0627\u0644\u0648\u0631\u0642\u0629 \u0627\u0644\u0632\u0631\u0642\u0627\u0621 \u0628\u0642\u062A \u062D\u0645\u0631\u0627\u0621.", predAudio: "aunt-predict-hcl", predText: "\u062F\u064A \u0639\u064A\u0646\u0629 \u062D\u0645\u0636 \u0627\u0644\u0647\u064A\u062F\u0631\u0648\u0643\u0644\u0648\u0631\u064A\u0643 \u0627\u0644\u0645\u062E\u0641\u0641\u060C \u0648\u0623\u0646\u0627 \u0627\u0644\u0644\u064A \u0628\u062A\u0639\u0627\u0645\u0644 \u0645\u0639\u0627\u0647\u0627. \u0644\u0627\u0628\u0633\u064A\u0646 \u0627\u0644\u0646\u0638\u0627\u0631\u0629 \u0648\u0645\u0627\u062D\u062F\u0634 \u0628\u064A\u062F\u0648\u0642. \u0625\u064A\u0647 \u062A\u0648\u0642\u0639\u0643\u061F", conclAudio: "aunt-concl-hcl", concl: "\u064A\u0628\u0642\u0649 \u062D\u0645\u0636\u064A \u0632\u064A \u0627\u0644\u0644\u064A\u0645\u0648\u0646\u060C \u0628\u0633 \u0627\u0644\u062D\u0645\u0636 \u062F\u0647 \u0623\u0642\u0648\u0649 \u0628\u0643\u062A\u064A\u0631\u060C \u0639\u0634\u0627\u0646 \u0643\u062F\u0647 \u0628\u0646\u062A\u0639\u0627\u0645\u0644 \u0645\u0639\u0627\u0647 \u0628\u062D\u0631\u0635." }
    ];
    for (let round = 0; round < (window.__xtest ? 0 : samples.length); round++) {
      phase = "bench";
      S.panel = null;
      S.actors = [cast];
      S.hotspots = [];
      S.buttons = [];
      S.drags = [];
      S.props = [];
      hint = "\u0627\u062E\u062A\u0627\u0631 \u0623\u064A \u0645\u062D\u0644\u0648\u0644 \u0648\u062D\u0637\u0647 \u0641\u064A \u0645\u0643\u0627\u0646 \u0627\u0644\u0627\u062E\u062A\u0628\u0627\u0631";
      let si = -1;
      await new Promise((res) => {
        S.hotspots = [];
        BENCH.forEach((b, i) => {
          if (used[i]) return;
          S.hotspots.push({ x: b.x, y: 530, r: 62, color: "#ffd36b", done: false, onTap: () => {
            si = i;
            S.hotspots = [];
            res();
          } });
        });
      });
      const s = samples[si];
      await cast.walkTo(BENCH[si].x + 26);
      cast.facing = -1;
      carry = { i: si, t: 0, x: BENCH[si].x, y: 570, mode: "lift" };
      await S.wait(300);
      hint = "\u062F\u0644\u0648\u0642\u062A\u064A \u062D\u0637\u0647 \u0639\u0644\u0649 \u0627\u0644\u0635\u064A\u0646\u064A\u0629";
      await cast.walkTo(STATION.x - 112);
      cast.facing = 1;
      carry.mode = "drop";
      carry.t = 0;
      carry.fx = carry.x;
      carry.fy = carry.y;
      await S.wait(280);
      S.burst(STATION.x, STATION.y - 20, "#ffe6a6", 16, 110);
      sfx("success");
      await S.wait(250);
      hint = "";
      phase = "panel";
      S.panel = PANEL;
      S.actors = [];
      glassKey = s.glass;
      sampleName = s.mystery ? "\u0639\u064A\u0646\u0629 \u0645\u062C\u0647\u0648\u0644\u0629 \u061F" : s.name;
      kindLine = "";
      S.hotspots = [];
      S.buttons = [];
      S.drags = [];
      S.props = [];
      if (s.predAudio === "aunt-predict-hcl") {
        await S.say([{ who: "aunt", audio: s.predAudio, text: s.predText }]);
      } else {
        extraPrompt = "\u0625\u064A\u0647 \u062A\u0648\u0642\u0639\u0643\u061F";
      }
      let pick = -1;
      for (let i = 0; i < 3; i++) {
        S.button({ x: 60 + i * 148, y: 600, w: 132, h: 56, label: PRED[i], size: 19, onTap: () => {
          pick = i;
        } });
      }
      S.startCd();
      while (pick < 0) await S.wait(60);
      S.stopCd();
      S.buttons = [];
      extraPrompt = "";
      if (!s.mystery && pick !== s.answer) S.toastMsg("\u0627\u0644\u062A\u0648\u0642\u0639 \u0645\u0634 \u0644\u0627\u0632\u0645 \u064A\u0637\u0644\u0639 \u0635\u062D\u060C \u062F\u0647 \u062A\u0648\u0642\u0639", 1500);
      if (round === 0) await S.say([{ who: "layla", audio: "layla-litmus-both", text: "\u0627\u0633\u062D\u0628\u0648\u0627 \u0627\u0644\u0648\u0631\u0642\u062A\u064A\u0646 \u0645\u0639 \u0628\u0639\u0636 \u0644\u0644\u0643\u0648\u0628\u0627\u064A\u0629\u060C \u0648\u0634\u0648\u0641\u0648\u0627 \u0644\u0648\u0646\u0647\u0645 \u0647\u064A\u062A\u063A\u064A\u0631 \u0648\u0644\u0627 \u0644\u0623!" }]);
      else extraPrompt = "\u0627\u0633\u062D\u0628 \u0627\u0644\u0648\u0631\u0642\u062A\u064A\u0646 \u0644\u0644\u0643\u0648\u0628\u0627\u064A\u0629";
      await new Promise((done) => {
        const strips = [
          { dx: 24, base: STRIP_RED, to: s.after.red, label: "\u0648\u0631\u0642\u0629 \u062D\u0645\u0631\u0627" },
          { dx: -24, base: STRIP_BLUE, to: s.after.blue, label: "\u0648\u0631\u0642\u0629 \u0632\u0631\u0642\u0627" }
        ];
        const pr = S.prop({
          homeX: 268,
          homeY: 482,
          r: 70,
          zones: [{ x: 268, y: 292, r: 100 }],
          draw: (ctx, x, y, dragging) => {
            drawDipStrips(ctx, x, y, dragging, pr, strips);
          },
          onDrop: async () => {
            pr.locked = true;
            pr.ret = null;
            pr.x = 268;
            pr.y = 262;
            pr.dropAt = S.time;
            pr.flashAt = S.time;
            S.burst(268, 292, "#ffe6a6", 18, 120);
            const lineR = s.after.red === STRIP_RED ? "\u0627\u0644\u0648\u0631\u0642\u0629 \u0627\u0644\u062D\u0645\u0631\u0627 \u0641\u0636\u0644\u062A \u062D\u0645\u0631\u0627" : "\u0627\u0644\u0648\u0631\u0642\u0629 \u0627\u0644\u062D\u0645\u0631\u0627 \u0628\u0642\u062A \u0632\u0631\u0642\u0627";
            const lineB = s.after.blue === STRIP_BLUE ? "\u0627\u0644\u0648\u0631\u0642\u0629 \u0627\u0644\u0632\u0631\u0642\u0627 \u0641\u0636\u0644\u062A \u0632\u0631\u0642\u0627" : "\u0627\u0644\u0648\u0631\u0642\u0629 \u0627\u0644\u0632\u0631\u0642\u0627 \u0628\u0642\u062A \u062D\u0645\u0631\u0627";
            await S.wait(3900);
            resRed = lineR;
            resBlue = lineB;
            await S.wait(300);
            await zainResult(s.after.red === STRIP_RED, s.after.blue === STRIP_BLUE);
            resRed = "";
            resBlue = "";
            pr.leaving = true;
            pr.ret = { x: pr.x, y: pr.y, t: 0 };
            await S.wait(900);
            done();
          },
          onMiss: () => {
            S.toastMsg("\u0627\u0633\u062D\u0628 \u0627\u0644\u0648\u0631\u0642\u062A\u064A\u0646 \u0644\u0644\u0643\u0648\u0628\u0627\u064A\u0629", 1100);
          }
        });
      });
      sfx("success");
      extraPrompt = "";
      if (s.mystery) {
        S.props = [];
        extraPrompt = " ";
        kindLine = pick === s.answer ? "\u062A\u0648\u0642\u0639\u0643 \u0635\u062D! \u2713" : "\u0644\u0633\u0647\u2026 \u0628\u0646\u062A\u0639\u0644\u0645 \u0645\u0646 \u0627\u0644\u062A\u062C\u0631\u0628\u0629";
        S.burst(268, 300, pick === s.answer ? "#b6f0c8" : "#ffe6a6", 18, 120);
        await S.wait(1100);
      }
      await S.say([{ who: "aunt", audio: s.conclAudio, text: s.concl }]);
      phase = "bench";
      S.panel = null;
      S.actors = [cast];
      S.hotspots = [];
      S.buttons = [];
      S.drags = [];
      S.props = [];
      glassKey = "";
      carry = null;
      sortingIdx = si;
      hint = "";
      {
        const sh = s.answer;
        const nSame = placed.filter((v) => v === sh).length;
        const tx = CAB.x + CAB.w / 2 + (sh === 0 ? nSame ? 30 : -30 : 0);
        const ty = CAB.y + 14 + sh * 88 + 78;
        await S.wait(250);
        window.__autoShelf = (window.__autoShelf || 0) + 1;
        await new Promise((res) => {
          carry = { i: si, t: 0, x: STATION.x, y: STATION.y, fx: STATION.x, fy: STATION.y, tx, ty, hh: 104, mode: "auto", res };
        });
        carry = null;
      }
      slot[si] = placed.filter((v) => v === s.answer).length;
      placed[si] = s.answer;
      sortingIdx = -1;
      used[si] = true;
      S.burst(SHELVES[s.answer].x, SHELVES[s.answer].y, "#b6f0c8", 18, 120);
      sfx("success");
      hint = "";
      await S.wait(350);
      await cast.walkTo(200);
      cast.facing = 1;
    }
    {
      const askYesNo = () => new Promise((res) => {
        S.buttons = [];
        S.button({ x: 80, y: 600, w: 160, h: 56, label: "\u0623\u064A\u0648\u0647", size: 20, onTap: () => {
          S.buttons = [];
          res(true);
        } });
        S.button({ x: 300, y: 600, w: 160, h: 56, label: "\u0644\u0623", size: 20, onTap: () => {
          S.buttons = [];
          res(false);
        } });
      });
      phase = "panel";
      S.panel = PANEL;
      S.actors = [];
      S.hotspots = [];
      S.drags = [];
      S.props = [];
      glassKey = "";
      sampleName = "";
      resRed = "";
      resBlue = "";
      kindLine = "";
      extraPrompt = "\u0639\u0627\u064A\u0632 \u062A\u062C\u0631\u0628 \u0623\u0643\u062A\u0631\u061F";
      let more = await askYesNo();
      const EX = [
        { name: "\u0627\u0644\u062E\u0644", kind: "\u062D\u0645\u0636", after: { red: "#d8372f", blue: "#d8372f" } },
        { name: "\u0627\u0644\u0645\u0627\u0621 \u0627\u0644\u0645\u0642\u0637\u0631", kind: "\u0645\u062A\u0639\u0627\u062F\u0644", after: { red: "#d8372f", blue: "#2f57c8" } },
        { name: "\u0645\u0627\u0621 \u0627\u0644\u062C\u064A\u0631", kind: "\u0642\u0627\u0639\u062F\u0629", after: { red: "#2f57c8", blue: "#2f57c8" } },
        { name: "\u0645\u062D\u0644\u0648\u0644 \u0627\u0644\u0623\u0645\u0648\u0646\u064A\u0627", kind: "\u0642\u0627\u0639\u062F\u0629", after: { red: "#2f57c8", blue: "#2f57c8" } },
        { name: "\u0645\u062D\u0644\u0648\u0644 \u0635\u0648\u062F\u0627 \u0627\u0644\u062E\u0628\u0632", kind: "\u0642\u0627\u0639\u062F\u0629", after: { red: "#2f57c8", blue: "#2f57c8" } }
      ];
      const done = [false, false, false, false, false];
      while (more && done.some((d) => !d)) {
        glassKey = "";
        sampleName = "";
        resRed = "";
        resBlue = "";
        kindLine = "";
        extraPrompt = "\u0627\u062E\u062A\u0627\u0631 \u0645\u062D\u0644\u0648\u0644 \u062A\u062C\u0631\u0628\u0647";
        let ci = -1;
        S.buttons = [];
        let bi = 0;
        EX.forEach((e2, i) => {
          if (done[i]) return;
          S.button({ x: 40 + bi % 2 * 240, y: 590 + Math.floor(bi / 2) * 66, w: 220, h: 56, label: e2.name, size: 19, onTap: () => {
            ci = i;
          } });
          bi++;
        });
        S.button({ x: 150, y: 790, w: 240, h: 52, label: "\u0643\u0641\u0627\u064A\u0629 \u0643\u062F\u0647", size: 18, onTap: () => {
          ci = -2;
        } });
        while (ci === -1) await S.wait(60);
        S.buttons = [];
        if (ci === -2) break;
        const e = EX[ci];
        glassKey = "glass-salt";
        sampleName = e.name;
        extraPrompt = "";
        await new Promise((fin) => {
          const strips = [
            { dx: 24, base: STRIP_RED, to: e.after.red, label: "\u0648\u0631\u0642\u0629 \u062D\u0645\u0631\u0627" },
            { dx: -24, base: STRIP_BLUE, to: e.after.blue, label: "\u0648\u0631\u0642\u0629 \u0632\u0631\u0642\u0627" }
          ];
          const pr = S.prop({
            homeX: 268,
            homeY: 482,
            r: 70,
            zones: [{ x: 268, y: 292, r: 100 }],
            draw: (ctx, x, y, dragging) => {
              drawDipStrips(ctx, x, y, dragging, pr, strips);
            },
            onDrop: async () => {
              pr.locked = true;
              pr.ret = null;
              pr.x = 268;
              pr.y = 262;
              pr.dropAt = S.time;
              S.burst(268, 292, "#ffe6a6", 18, 120);
              const lineR = e.after.red === STRIP_RED ? "\u0627\u0644\u0648\u0631\u0642\u0629 \u0627\u0644\u062D\u0645\u0631\u0627 \u0641\u0636\u0644\u062A \u062D\u0645\u0631\u0627" : "\u0627\u0644\u0648\u0631\u0642\u0629 \u0627\u0644\u062D\u0645\u0631\u0627 \u0628\u0642\u062A \u0632\u0631\u0642\u0627";
              const lineB = e.after.blue === STRIP_BLUE ? "\u0627\u0644\u0648\u0631\u0642\u0629 \u0627\u0644\u0632\u0631\u0642\u0627 \u0641\u0636\u0644\u062A \u0632\u0631\u0642\u0627" : "\u0627\u0644\u0648\u0631\u0642\u0629 \u0627\u0644\u0632\u0631\u0642\u0627 \u0628\u0642\u062A \u062D\u0645\u0631\u0627";
              await S.wait(3900);
              resRed = lineR;
              resBlue = lineB;
              kindLine = e.name + ": " + e.kind;
              sfx("success");
              await S.wait(2600);
              resRed = "";
              resBlue = "";
              pr.leaving = true;
              pr.ret = { x: pr.x, y: pr.y, t: 0 };
              await S.wait(900);
              fin();
            },
            onMiss: () => {
              S.toastMsg("\u0627\u0633\u062D\u0628 \u0627\u0644\u0648\u0631\u0642\u062A\u064A\u0646 \u0644\u0644\u0643\u0648\u0628\u0627\u064A\u0629", 1100);
            }
          });
        });
        done[ci] = true;
        kindLine = "";
        S.props = [];
        if (!done.some((d) => !d)) break;
        glassKey = "";
        sampleName = "";
        extraPrompt = "\u062A\u062C\u0631\u0628 \u0643\u0645\u0627\u0646\u061F";
        more = await askYesNo();
      }
      extraPrompt = "";
      kindLine = "";
      glassKey = "";
      S.panel = null;
      S.buttons = [];
    }
    S.hotspots = [];
    S.drags = [];
    S.buttons = [];
    S.props = [];
    await quiz("\u0648\u0631\u0642 \u062F\u0648\u0651\u0627\u0631 \u0627\u0644\u0634\u0645\u0633", QUIZ[0]);
    go("leak");
  }
  async function leakScene() {
    S.setBg("bg-lab", 0.5);
    title("\u0627\u0644\u0645\u0639\u0645\u0644 \u2014 \u0639\u064A\u0646\u0629 \u0627\u0644\u062A\u0633\u0631\u0628");
    const base = 860;
    const a = S.add("aunt", { x: 90, y: base, height: 330, facing: 1, coat: true });
    const p = S.add("player", { x: 220, y: base, height: 300, facing: -1 });
    const z = S.add("zain", { x: 350, y: base, height: 296, facing: -1 });
    const l = S.add("layla", { x: 470, y: base, height: 300, facing: -1 });
    [a, p, z, l].forEach((c) => {
      c.targetX = c.x;
    });
    let resRed = "", resBlue = "", started = false;
    S.onDraw = (ctx) => {
      roundRect(ctx, 24, 100, 492, 430, 20);
      ctx.fillStyle = "rgba(255,248,235,.93)";
      ctx.fill();
      ctx.strokeStyle = "rgba(217,130,43,.6)";
      ctx.lineWidth = 3;
      ctx.stroke();
      text(ctx, "\u0627\u062E\u062A\u0628\u0627\u0631 \u0639\u064A\u0646\u0629 \u0627\u0644\u062A\u0633\u0631\u0628", 268, 134, { size: 22, align: "center", weight: 900, color: "#6b3d12" });
      const im = IMG["glass-leak"];
      if (im) {
        const hh = 240, ww = im.width / im.height * hh;
        ctx.drawImage(im, 268 - ww / 2, 292 - hh / 2, ww, hh);
      }
      if (resRed) text(ctx, resRed, 268, 418, { size: 19, align: "center", weight: 900, color: "#2a7a46" });
      if (resBlue) text(ctx, resBlue, 268, 448, { size: 19, align: "center", weight: 900, color: "#2a7a46" });
      if (started && !resRed && !resBlue) text(ctx, "\u0627\u0633\u062D\u0628 \u0627\u0644\u0648\u0631\u0642\u062A\u064A\u0646 \u0633\u0648\u0627 \u0644\u0644\u0643\u0648\u0628\u0627\u064A\u0629 \u0648\u0634\u0648\u0641 \u0644\u0648\u0646\u0647\u0645", 268, 424, { size: 16, align: "center", color: "#6b533a" });
    };
    await S.say([{ who: "aunt", audio: "aunt-leak-intro2", text: "\u0627\u0644\u0623\u0631\u0628\u0639\u0629 \u062F\u0648\u0644 \u0643\u0627\u0646\u0648\u0627 \u0639\u064A\u0646\u0627\u062A \u0644\u0644\u062A\u062F\u0631\u064A\u0628\u060C \u0648\u0645\u0634 \u0628\u064A\u062D\u062F\u062F\u0648\u0627 \u0627\u0644\u0645\u064A\u0647 \u0627\u0644\u0644\u064A \u0628\u062A\u0646\u0642\u0637 \u0645\u0646 \u0627\u0644\u0645\u0627\u0633\u0648\u0631\u0629." }]);
    started = true;
    sfx("stage");
    await new Promise((done) => {
      const strips = [
        { dx: 24, base: STRIP_RED, to: STRIP_BLUE, label: "\u0648\u0631\u0642\u0629 \u062D\u0645\u0631\u0627" },
        { dx: -24, base: STRIP_BLUE, to: STRIP_BLUE, label: "\u0648\u0631\u0642\u0629 \u0632\u0631\u0642\u0627" }
      ];
      const pr = S.prop({
        homeX: 268,
        homeY: 482,
        r: 70,
        zones: [{ x: 268, y: 292, r: 100 }],
        draw: (ctx, x, y, dragging) => {
          drawDipStrips(ctx, x, y, dragging, pr, strips);
        },
        onDrop: async () => {
          pr.locked = true;
          pr.ret = null;
          pr.x = 268;
          pr.y = 262;
          pr.dropAt = S.time;
          pr.flashAt = S.time;
          S.burst(268, 292, "#ffe6a6", 18, 120);
          await S.wait(3900);
          resRed = "\u0627\u0644\u0648\u0631\u0642\u0629 \u0627\u0644\u062D\u0645\u0631\u0627 \u0628\u0642\u062A \u0632\u0631\u0642\u0627";
          resBlue = "\u0627\u0644\u0648\u0631\u0642\u0629 \u0627\u0644\u0632\u0631\u0642\u0627 \u0641\u0636\u0644\u062A \u0632\u0631\u0642\u0627";
          await S.wait(300);
          await zainResult(false, true);
          await S.wait(500);
          resRed = "";
          resBlue = "";
          pr.leaving = true;
          pr.ret = { x: pr.x, y: pr.y, t: 0 };
          await S.wait(900);
          done();
        },
        onMiss: () => {
          S.toastMsg("\u0627\u0633\u062D\u0628 \u0627\u0644\u0648\u0631\u0642\u062A\u064A\u0646 \u0644\u0644\u0643\u0648\u0628\u0627\u064A\u0629", 1100);
        }
      });
    });
    sfx("success");
    S.props = [];
    S.burst(268, 400, "#9fc0ff", 16, 100);
    await S.say([
      { who: "aunt", audio: "aunt-leak-concl", text: "\u0639\u064A\u0646\u0629 \u0627\u0644\u062A\u0633\u0631\u0628 \u0648\u0631\u0642\u062A\u0647\u0627 \u0628\u0642\u062A \u0632\u0631\u0642\u0627\u060C \u064A\u0639\u0646\u064A \u0641\u064A\u0647\u0627 \u0645\u0627\u062F\u0629 \u0642\u0644\u0648\u064A\u0629." }
    ]);
    await quiz("\u0639\u064A\u0646\u0629 \u0627\u0644\u062A\u0633\u0631\u0628", QUIZ[1]);
    go("evap");
  }
  function dish(ctx, x, y, water, residue, label) {
    ctx.save();
    ctx.beginPath();
    ctx.ellipse(x, y, 84, 26, 0, 0, Math.PI * 2);
    ctx.fillStyle = "#e9e2d6";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#b9ab95";
    ctx.stroke();
    if (water > 0.01) {
      ctx.beginPath();
      ctx.ellipse(x, y - 2, 74 * water, 20 * water, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(140,205,240,.85)";
      ctx.fill();
    }
    if (residue > 0.01) {
      ctx.beginPath();
      ctx.ellipse(x, y - 1, 54 * residue, 15 * residue, 0, 0, Math.PI * 2);
      ctx.fillStyle = "rgba(240,224,192,.98)";
      ctx.fill();
      ctx.strokeStyle = "rgba(146,120,84,.9)";
      ctx.lineWidth = 2;
      ctx.stroke();
      for (let k = 0; k < 9; k++) {
        const a = k / 9 * Math.PI * 2 + 0.4;
        const rr = 0.35 + k % 3 * 0.22;
        ctx.beginPath();
        ctx.arc(x + Math.cos(a) * 46 * residue * rr, y - 1 + Math.sin(a) * 11 * residue * rr, 1.8 + k % 2, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255,.95)";
        ctx.fill();
      }
    }
    ctx.restore();
    text(ctx, label, x, y + 44, { size: 16, align: "center", color: "#4a3320" });
  }
  function flame(ctx, x, y, k) {
    ctx.save();
    ctx.translate(x, y);
    const h = 22 + 30 * k + Math.sin(Date.now() / 90) * 3;
    const g = ctx.createLinearGradient(0, -h, 0, 6);
    g.addColorStop(0, "rgba(255,240,180,.95)");
    g.addColorStop(0.45, "rgba(255,168,58,.95)");
    g.addColorStop(1, "rgba(210,80,28,.9)");
    ctx.beginPath();
    ctx.moveTo(0, -h);
    ctx.quadraticCurveTo(16, -h * 0.45, 8, 4);
    ctx.quadraticCurveTo(0, 10, -8, 4);
    ctx.quadraticCurveTo(-16, -h * 0.45, 0, -h);
    ctx.closePath();
    ctx.fillStyle = g;
    ctx.fill();
    ctx.restore();
  }
  async function evapScene() {
    S.setBg("bg-lab", 0.5);
    title("\u0627\u0644\u0645\u0639\u0645\u0644 \u2014 \u0627\u0644\u062A\u0628\u062E\u064A\u0631");
    S.panel = null;
    S.roboHint = ROBO_HINTS.sep;
    await S.say([
      { who: "aunt", audio: "aunt-why-heat", text: "\u0647\u0646\u0633\u062E\u0651\u0646\u0647\u0627 \u0639\u0644\u0634\u0627\u0646 \u0646\u0639\u0631\u0641 \u0644\u064A\u0647 \u0645\u0627\u0621 \u0627\u0644\u062A\u0633\u0631\u0628 \u0633\u0627\u0628\u062A \u0623\u062B\u0631 \u0639\u0644\u0649 \u0627\u0644\u062C\u062F\u0627\u0631\u064A\u0629." },
      { who: "aunt", audio: "aunt-sep-q", text: "\u0637\u064A\u0628\u060C \u0625\u0632\u0627\u064A \u0646\u0641\u0635\u0644 \u0627\u0644\u0645\u0630\u064A\u0628\u060C \u0648\u0647\u0648 \u0627\u0644\u0645\u0627\u0621\u060C \u0639\u0646 \u0627\u0644\u0645\u0630\u0627\u0628\u061F" }
    ]);
    S.onDraw = (ctx) => {
      roundRect(ctx, 30, 120, 390, 110, 18);
      ctx.fillStyle = "rgba(20,13,7,.78)";
      ctx.fill();
      text(ctx, "\u0625\u0632\u0627\u064A \u0646\u0641\u0635\u0644 \u0627\u0644\u0645\u0630\u064A\u0628 (\u0627\u0644\u0645\u0627\u0621) \u0639\u0646 \u0627\u0644\u0645\u0630\u0627\u0628\u061F", 225, 185, { size: 19, align: "center", weight: 900, color: "#ffe6b8" });
    };
    const sepOpts = ["\u0646\u062C\u0645\u0651\u062F \u0627\u0644\u0639\u064A\u0646\u0629 \u0641\u064A \u0627\u0644\u062B\u0644\u0627\u062C\u0629", "\u0646\u0633\u062E\u0651\u0646 \u0627\u0644\u0639\u064A\u0646\u0629 \u0648\u0646\u0628\u062E\u0651\u0631 \u0627\u0644\u0645\u0627\u0621", "\u0646\u063A\u0637\u0651\u064A \u0627\u0644\u0639\u064A\u0646\u0629"];
    for (; ; ) {
      let pick = -1;
      sepOpts.forEach((o, i) => S.button({ x: 50, y: 290 + i * 92, w: 440, h: 70, label: o, size: 22, onTap: () => {
        pick = i;
      } }));
      while (pick < 0) await S.wait(60);
      S.buttons = [];
      if (pick === 1) {
        sfx("correct");
        await S.say([{ who: "aunt", audio: "aunt-sep-bravo", text: "\u0628\u0631\u0627\u0641\u0648! \u0646\u0633\u062E\u0651\u0646 \u0627\u0644\u0639\u064A\u0646\u0629 \u0648\u0646\u0628\u062E\u0651\u0631 \u0627\u0644\u0645\u0627\u0621." }]);
        break;
      }
      S.shake(0.3);
      await S.say([{ who: "aunt", audio: "aunt-sep-wrong", text: "\u0644\u0623. \u0627\u0631\u062C\u0639 \u0627\u0633\u0623\u0644 \u0631\u0648\u0628\u0648." }]);
    }
    S.roboHint = ROBO_HINTS.evap;
    await S.say([{ who: "layla", audio: "layla-evap-more", text: "\u062E\u0644\u0648\u0646\u0627 \u0646\u0639\u0645\u0644 \u0627\u0644\u062A\u0628\u062E\u064A\u0631 \u0639\u0644\u0649 \u0639\u064A\u0646\u0629 \u0627\u0644\u062A\u0633\u0631\u0628 \u0648\u0639\u0644\u0649 \u0645\u0648\u0627\u062F \u062A\u0627\u0646\u064A\u0629." }]);
    S.onDraw = null;
    S.panel = { x: 24, y: 96, w: 492, h: 470, title: "\u0627\u0644\u0623\u0637\u0628\u0627\u0642 \u0639\u0644\u0649 \u0627\u0644\u0633\u062E\u0627\u0646" };
    const labels = ["\u0645\u064A\u0629 \u0645\u0642\u0637\u0631\u0629", "\u0645\u062D\u0644\u0648\u0644 \u0645\u0644\u062D", "\u0639\u064A\u0646\u0629 \u0627\u0644\u062A\u0633\u0631\u0628"];
    const water = [1, 1, 1];
    const residue = [0, 0, 0];
    let heating = false;
    let heat = 0;
    let ask = -1;
    S.onUpdate = (dt) => {
      if (!heating) {
        heat = Math.max(0, heat - dt * 2);
        return;
      }
      heat = Math.min(1, heat + dt * 1.6);
      for (let i = 0; i < 3; i++) {
        if (water[i] > 0) {
          water[i] = Math.max(0, water[i] - dt * 0.3);
          if (Math.random() < dt * 26) {
            S.particles.push({
              x: 120 + i * 150 + (Math.random() - 0.5) * 74,
              y: 316 + (Math.random() - 0.5) * 18,
              vx: (Math.random() - 0.5) * 26,
              vy: -70 - Math.random() * 70,
              life: 2.6,
              max: 2.6,
              color: "rgba(255,255,255,.42)",
              r: 5 + Math.random() * 8,
              kind: "spark"
            });
          }
        } else {
          const target = i === 0 ? 0 : i === 1 ? 0.85 : 0.55;
          residue[i] = Math.min(target, residue[i] + dt * 0.8);
        }
      }
    };
    S.onDraw = (ctx) => {
      roundRect(ctx, 52, 382, 436, 30, 15);
      ctx.fillStyle = "#5c5348";
      ctx.fill();
      ctx.strokeStyle = "#3a332b";
      ctx.lineWidth = 2;
      ctx.stroke();
      if (heat > 0.02) for (let i = 0; i < 3; i++) flame(ctx, 120 + i * 150, 390, heat);
      for (let i = 0; i < 3; i++) dish(ctx, 120 + i * 150, 330, water[i], residue[i], labels[i]);
      if (ask >= 0) {
        softGlow(ctx, 120 + ask * 150, 330, 100, 44, S.time);
        text(ctx, `${labels[ask]}: \u0647\u064A\u0633\u064A\u0628 \u0631\u0627\u0633\u0628 \u0628\u0639\u062F \u0627\u0644\u062A\u0628\u062E\u064A\u0631\u061F`, 268, 156, { size: 19, align: "center", color: "#5a3a1c", weight: 900 });
      }
      if (!heating && heat < 0.05 && water[0] > 0.95) {
        text(ctx, "\u0634\u063A\u0651\u0644 \u0627\u0644\u0633\u062E\u0627\u0646 \u0648\u0634\u0648\u0641 \u0627\u0644\u0645\u064A\u0629 \u0628\u062A\u062A\u0628\u062E\u0631", 268, 156, { size: 18, align: "center", color: "#6b533a" });
      }
    };
    const heater = S.add("aunt", { x: 452, y: 862, height: 300, facing: -1 });
    heater.targetX = heater.x;
    S.actors = [heater];
    const prevUpd = S.onUpdate;
    S.onUpdate = (dt) => {
      if (prevUpd) prevUpd(dt);
      heater.bobExtra = heating ? -Math.abs(Math.sin(S.time * 5)) * 7 : 0;
    };
    await S.say([{ who: "aunt", audio: "aunt-evap1", text: "\u062F\u0644\u0648\u0642\u062A\u064A \u0627\u0644\u0645\u064A\u0647 \u0634\u0641\u0627\u0641\u0647\u060C \u064A\u0628\u0642\u0649 \u0645\u0627 \u0641\u064A\u0647\u0627\u0634 \u062D\u0627\u062C\u0647 \u062F\u0627\u064A\u0628\u0647\u061F \u0627\u0641\u062A\u0643\u0631\u0648\u0627 \u0627\u0644\u0633\u0643\u0631. \u0634\u063A\u0651\u0644\u0648\u0627 \u0627\u0644\u0633\u062E\u0627\u0646 \u0648\u0634\u0648\u0641\u0648\u0627 \u0643\u0644 \u0637\u0628\u0642 \u0647\u064A\u0633\u064A\u0628 \u0625\u064A\u0647." }]);
    let on = false;
    S.button({ x: 150, y: 600, w: 240, h: 64, label: "\u0634\u063A\u0651\u0644 \u0627\u0644\u0633\u062E\u0627\u0646", size: 21, onTap: () => {
      on = true;
    } });
    while (!on) await S.wait(60);
    S.buttons = [];
    heating = true;
    sfx("stage");
    await S.say([{ who: "aunt", audio: "aunt-evap2", text: "\u0623\u0646\u0627 \u0627\u0644\u0644\u064A \u0647\u0633\u062E\u0646\u060C \u0623\u0646\u062A\u0648\u0627 \u0628\u0639\u064A\u062F \u0639\u0646 \u0627\u0644\u0633\u062E\u0627\u0646." }]);
    await S.wait(4400);
    heating = false;
    await S.wait(450);
    sfx("success");
    for (let i = 0; i < 3; i++) {
      S.resetInput();
      let pick = -1;
      ask = i;
      for (const opt of [["\u064A\u0633\u064A\u0628 \u0631\u0627\u0633\u0628", 0], ["\u0628\u062F\u0648\u0646 \u0631\u0627\u0633\u0628", 1]]) {
        S.button({ x: 90 + opt[1] * 190, y: 470, w: 170, h: 56, label: opt[0], size: 19, onTap: () => {
          pick = opt[1];
        } });
      }
      while (pick < 0) await S.wait(60);
      S.buttons = [];
      S.toastMsg(labels[i] + ": " + (pick === 0 ? "\u064A\u0633\u064A\u0628 \u0631\u0627\u0633\u0628" : "\u0628\u062F\u0648\u0646 \u0631\u0627\u0633\u0628"), 1200);
    }
    ask = -1;
    await S.say([{ who: "aunt", audio: "aunt-evap3b", text: "\u0627\u0644\u0645\u064A\u0629 \u0627\u0644\u0634\u0641\u0627\u0641\u0629 \u0645\u0645\u0643\u0646 \u062A\u0634\u064A\u0644 \u0645\u0627\u062F\u0629 \u0645\u0634 \u0628\u0627\u064A\u0646\u0629\u060C \u0648\u062A\u0633\u064A\u0628\u0647\u0627 \u0644\u0645\u0627 \u062A\u062A\u0628\u062E\u0631." }]);
    await quiz("\u0627\u0644\u062A\u0628\u062E\u064A\u0631", QUIZ[2]);
    go("gas");
  }
  async function gasScene() {
    S.setBg("bg-lab", 0.5);
    title("\u0627\u0644\u0645\u0639\u0645\u0644 \u2014 \u0627\u0644\u0643\u0648\u0644\u0627");
    S.panel = null;
    const base = 860;
    const a = S.add("aunt", { x: 90, y: base, height: 330, facing: 1, coat: true });
    const p = S.add("player", { x: 220, y: base, height: 300, facing: -1 });
    const z = S.add("zain", { x: 350, y: base, height: 296, facing: -1 });
    const l = S.add("layla", { x: 470, y: base, height: 300, facing: -1 });
    [a, p, z, l].forEach((c) => {
      c.targetX = c.x;
    });
    const gas = [1, 1];
    let pour = 0;
    let dryW = 1;
    const crust = [0, 0];
    let holding = false, holdT = 0, flameL = 1, heating = false, heat = 0, show = false, reveal = false, phase = "heat";
    const DX = [390, 150];
    const GY = 372;
    const LAB = ["\u0645\u0627\u0621 + \u062B\u0627\u0646\u064A \u0623\u0643\u0633\u064A\u062F \u0627\u0644\u0643\u0631\u0628\u0648\u0646", "\u0645\u0627\u0621 + \u062B\u0627\u0646\u064A \u0623\u0643\u0633\u064A\u062F \u0627\u0644\u0643\u0631\u0628\u0648\u0646"];
    const LIQ = ["rgba(150,210,240,.85)", "rgba(74,38,16,.96)"];
    S.onUpdate = (dt) => {
      if (phase === "heat") {
        if (!heating) {
          heat = Math.max(0, heat - dt * 1.2);
          return;
        }
        const hmax = [0, 0.42, 0.7, 1][flameL];
        if (holding) {
          holdT += dt;
          heat = Math.min(hmax, heat + dt * 1.6);
        } else heat = Math.max(0, heat - dt * 1.2);
        for (let i = 0; i < 2; i++) {
          gas[i] = Math.max(0, gas[i] - dt * 0.2 * heat * heat);
          if (Math.random() < dt * (6 + 70 * heat * (0.3 + 0.7 * gas[i]))) {
            S.particles.push({ x: DX[i] + (Math.random() - 0.5) * 70, y: GY - 20 - Math.random() * 90, vx: (Math.random() - 0.5) * 14, vy: -50 - Math.random() * 70, life: 1.6, max: 1.6, color: i === 1 ? "rgba(255,240,214,.85)" : "rgba(255,255,255,.8)", r: 2 + Math.random() * 3.5, kind: "spark" });
          }
        }
      } else if (phase === "pour") {
        pour = Math.min(1, pour + dt * 0.45);
        heat = Math.max(0, heat - dt * 2);
      } else if (phase === "dry") {
        heat = Math.min(1, heat + dt * 1.6);
        dryW = Math.max(0, dryW - dt * 0.28);
        for (let i = 0; i < 2; i++) if (dryW > 0 && Math.random() < dt * 20) S.particles.push({ x: DX[i] + (Math.random() - 0.5) * 70, y: 478, vx: (Math.random() - 0.5) * 16, vy: -60 - Math.random() * 50, life: 1.8, max: 1.8, color: "rgba(255,255,255,.5)", r: 4 + Math.random() * 6, kind: "spark" });
        if (dryW <= 0) crust[1] = Math.min(1, crust[1] + dt * 0.8);
      }
    };
    const glass = (ctx, x, level, col, bub) => {
      const w = 112, h = 170, top = GY - h;
      roundRect(ctx, x - w / 2, top, w, h, 16);
      ctx.fillStyle = "rgba(214,236,246,.45)";
      ctx.fill();
      const lh = (h - 14) * level;
      if (lh > 1) {
        roundRect(ctx, x - w / 2 + 5, GY - 7 - lh, w - 10, lh, 12);
        ctx.fillStyle = col;
        ctx.fill();
      }
      ctx.strokeStyle = "rgba(150,190,210,.95)";
      ctx.lineWidth = 3;
      roundRect(ctx, x - w / 2, top, w, h, 16);
      ctx.stroke();
      const n = Math.round(bub);
      for (let k = 0; k < n && lh > 20; k++) {
        const bx = x - w / 2 + 14 + k * 41 % (w - 28);
        const by = GY - 14 - (S.time * (35 + bub * 6) + k * 23) % Math.max(10, lh - 12);
        ctx.beginPath();
        ctx.arc(bx, by, 1.8 + k % 3, 0, Math.PI * 2);
        ctx.fillStyle = "rgba(255,255,255,.75)";
        ctx.fill();
      }
    };
    S.onDraw = (ctx) => {
      if (!show) return;
      roundRect(ctx, 24, 100, 492, 460, 20);
      ctx.fillStyle = "rgba(255,248,235,.93)";
      ctx.fill();
      ctx.strokeStyle = "rgba(217,130,43,.6)";
      ctx.lineWidth = 3;
      ctx.stroke();
      text(ctx, "\u0627\u0644\u062A\u062C\u0631\u0628\u0629 \u0639\u0644\u0649 \u0627\u0644\u0633\u062E\u0627\u0646", 270, 134, { size: 20, align: "center", weight: 900, color: "#6b3d12" });
      for (let i = 0; i < 2; i++) {
        const bub = phase === "heat" ? 5 + 26 * heat * (0.3 + 0.7 * gas[i]) + 3 : 3;
        glass(ctx, DX[i], gas[i], LIQ[i], bub);
        if (i === 1) {
          const sl = 13 * (1 - gas[1]);
          if (sl > 0.5) {
            roundRect(ctx, DX[i] - 51, GY - 7 - sl, 102, sl, 6);
            ctx.fillStyle = "rgba(200,150,88,.97)";
            ctx.fill();
            for (let g = 0; g < 8; g++) {
              ctx.beginPath();
              ctx.arc(DX[i] - 40 + g * 11, GY - 7 - sl * 0.5, 1.6, 0, Math.PI * 2);
              ctx.fillStyle = "rgba(255,240,214,.8)";
              ctx.fill();
            }
          }
        }
        if (phase === "heat" && heat > 0.02) flame(ctx, DX[i], GY + 34, heat);
        roundRect(ctx, DX[i] - 112, 146, 224, 52, 14);
        ctx.fillStyle = "rgba(20,13,7,.82)";
        ctx.fill();
        text(ctx, "\u0645\u0627\u0621 + \u062B\u0627\u0646\u064A \u0623\u0643\u0633\u064A\u062F \u0627\u0644\u0643\u0631\u0628\u0648\u0646", DX[i], 165, { size: 14.5, align: "center", color: "#ffe6b8" });
        text(ctx, i === 0 ? "\u0645\u0646 \u063A\u064A\u0631 \u0633\u0643\u0631" : "+ \u0633\u0643\u0631", DX[i], 187, { size: 15, align: "center", weight: 900, color: i === 0 ? "#bff3ff" : "#ffd36b" });
        if (!reveal) {
          roundRect(ctx, DX[i] - 70, GY + 66, 140, 12, 6);
          ctx.fillStyle = "rgba(60,42,26,.22)";
          ctx.fill();
          if (gas[i] > 0.01) {
            roundRect(ctx, DX[i] - 70, GY + 66, Math.max(5, 140 * gas[i]), 12, 6);
            ctx.fillStyle = gas[i] > 0.6 ? "#3f9e63" : gas[i] > 0.3 ? "#d9a13a" : "#c4553a";
            ctx.fill();
          }
          text(ctx, "\u0627\u0644\u063A\u0627\u0632 \u0627\u0644\u062F\u0627\u064A\u0628", DX[i], GY + 96, { size: 13, align: "center", color: "#5a3a1c" });
        }
        if (reveal) text(ctx, i === 1 ? "\u0633\u0627\u0628\u062A \u0631\u0627\u0633\u0628!" : "\u0645\u0627 \u0633\u0627\u0628\u062A\u0634 \u062D\u0627\u062C\u0629", DX[i], GY + 94, { size: 19, align: "center", weight: 900, color: i === 1 ? "#8a4a1a" : "#2f7a4a" });
      }
    };
    await S.say([
      { who: "zain", audio: "zain-cola-ask", text: "\u0637\u0628 \u0644\u0648 \u0639\u0645\u0644\u0646\u0627 \u062A\u0628\u062E\u064A\u0631 \u0644\u0644\u0643\u0648\u0644\u0627 \u064A\u0627 \u062E\u0627\u0644\u062A\u0648\u061F \u0623\u0635\u0644 \u0623\u0646\u0627 \u0628\u062D\u0628\u0647\u0627 \u0623\u0648\u064A!" },
      { who: "aunt", audio: "aunt-cola-try", text: "\u062E\u0644\u0648\u0646\u0627 \u0646\u062C\u0631\u0628. \u062F\u064A \u0645\u064A\u0627\u0647 \u063A\u0627\u0632\u064A\u0629 \u0645\u0646 \u063A\u064A\u0631 \u0633\u0643\u0631\u060C \u0648\u062F\u064A \u0627\u0644\u0643\u0648\u0644\u0627 \u0627\u0644\u0644\u064A \u0632\u064A\u0646 \u0628\u064A\u062D\u0628\u0647\u0627." }
    ]);
    show = true;
    sfx("stage");
    await S.say([{ who: "aunt", audio: "aunt-gas-q", text: "\u062A\u0648\u0642\u0639\u0648\u0627\u060C \u0623\u0646\u0647\u064A \u0643\u0648\u0628\u0627\u064A\u0629 \u0647\u062A\u0633\u064A\u0628 \u0631\u0627\u0633\u0628 \u0644\u0645\u0627 \u0646\u0633\u062E\u0651\u0646\u0647\u0627\u061F" }]);
    let pick = -1;
    const pr = ["\u0645\u0646 \u063A\u064A\u0631 \u0633\u0643\u0631", "\u0628\u0633\u0643\u0631", "\u0632\u064A \u0628\u0639\u0636"];
    pr.forEach((o, i) => S.button({ x: 40 + i * 160, y: 580, w: 148, h: 56, label: o, size: 19, onTap: () => {
      pick = i;
    } }));
    S.startCd();
    while (pick < 0) await S.wait(60);
    S.stopCd();
    S.buttons = [];
    S.toastMsg("\u062A\u0648\u0642\u0639\u0643: " + pr[pick], 1100);
    await S.wait(500);
    await S.say([{ who: "aunt", audio: "aunt-gas-hold2", text: "\u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0627\u0644\u0633\u062E\u0627\u0646 \u0628\u0627\u0633\u062A\u0645\u0631\u0627\u0631\u060C \u0648\u0644\u0627\u062D\u0638 \u0641\u0642\u0627\u0639\u0627\u062A \u0627\u0644\u063A\u0627\u0632." }]);
    heating = true;
    S.button({ x: 40, y: 586, w: 270, h: 64, label: "\u0627\u0636\u063A\u0637 \u0648\u0627\u0633\u062A\u0645\u0631 \u0644\u062A\u0633\u062E\u064A\u0646", size: 20, keep: true, hold: true, onHold: (v) => {
      holding = v;
      if (v) sfx("stage");
    } });
    let zainDone = false;
    while (gas[0] > 0.02 || gas[1] > 0.02) {
      if (!zainDone && holdT > 1.6) {
        zainDone = true;
        await S.say([{ who: "zain", audio: "zain-flame", text: "\u062C\u0631\u0651\u0628 \u062A\u0632\u0648\u0651\u062F \u0627\u0644\u0634\u0639\u0644\u0629!" }]);
        S.button({ x: 322, y: 586, w: 180, h: 64, label: "\u0632\u0648\u0651\u062F \u0627\u0644\u0634\u0639\u0644\u0629", size: 19, keep: true, id: "flame", onTap: () => {
          flameL = Math.min(3, flameL + 1);
          const bb = S.buttons.find((b) => b.id === "flame");
          if (bb && flameL >= 3) bb.label = "\u0627\u0644\u0634\u0639\u0644\u0629 \u0643\u0628\u064A\u0631\u0629";
          sfx("stage");
        } });
      }
      await S.wait(100);
    }
    S.buttons = [];
    holding = false;
    await S.wait(900);
    heating = false;
    reveal = true;
    sfx("success");
    await S.wait(1600);
    await S.say([{ who: "aunt", audio: "aunt-gas-concl", text: "\u0627\u0644\u063A\u0627\u0632 \u0647\u0631\u0628 \u0628\u0627\u0644\u062D\u0631\u0627\u0631\u0629\u060C \u0648\u0627\u0644\u0633\u0643\u0631 \u0641\u0636\u0644. \u064A\u0644\u0627 \u0646\u0631\u062C\u0639 \u0644\u0642\u0627\u0639\u0629 \u0627\u0644\u062C\u062F\u0627\u0631\u064A\u0627\u062A." }]);
    await quiz("\u0627\u0644\u063A\u0627\u0632 \u0627\u0644\u062F\u0627\u064A\u0628", QUIZ[3]);
    GAME.stageIndex = 4;
    go("map");
  }
  async function decisionScene() {
    S.setBg("bg-mural", 0.2, 1, 1.22, -40);
    title("\u0642\u0627\u0639\u0629 \u0627\u0644\u062C\u062F\u0627\u0631\u064A\u0627\u062A \u2014 \u0627\u0644\u0642\u0631\u0627\u0631");
    const p = S.add("player", { x: 178, y: 698, height: 205, facing: 1 });
    const l = S.add("layla", { x: 276, y: 696, height: 207, facing: 1 });
    const z = S.add("zain", { x: 372, y: 698, height: 202, facing: -1 });
    const a = S.add("aunt", { x: 468, y: 696, height: 250, facing: -1 });
    p.targetX = p.x;
    a.targetX = a.x;
    l.targetX = l.x;
    z.targetX = z.x;
    await S.say([{ who: "layla", audio: "layla-decision-q", text: "\u0644\u0627\u0632\u0645 \u0646\u0639\u0627\u0644\u062C \u0627\u0644\u062C\u062F\u0627\u0631\u064A\u0629 \u0628\u0627\u0644\u062A\u0631\u062A\u064A\u0628 \u0627\u0644\u0635\u062D. \u0631\u062A\u0651\u0628 \u062E\u0637\u0648\u0627\u062A \u0627\u0644\u0639\u0644\u0627\u062C \u0645\u0646 \u0627\u0644\u0623\u0648\u0644 \u0644\u0644\u0622\u062E\u0631." }]);
    const steps = ["\u0646\u0648\u0642\u0641 \u0645\u0635\u062F\u0631 \u0627\u0644\u0631\u0637\u0648\u0628\u0629", "\u0646\u0639\u0627\u0644\u062C \u0627\u0644\u0633\u0637\u062D \u0628\u062D\u0630\u0631", "\u0646\u062A\u0627\u0628\u0639 \u0627\u0644\u062D\u064A\u0637\u0629 \u0628\u0639\u062F \u0641\u062A\u0631\u0629"];
    const order = [];
    S.onDraw = (ctx) => {
      roundRect(ctx, 34, 92, 472, 92, 18);
      ctx.fillStyle = "rgba(20,13,7,.84)";
      ctx.fill();
      text(ctx, "\u0631\u062A\u0651\u0628 \u062E\u0637\u0648\u0627\u062A \u0639\u0644\u0627\u062C \u0627\u0644\u062C\u062F\u0627\u0631\u064A\u0629 \u0645\u0646 \u0627\u0644\u0623\u0648\u0644 \u0644\u0644\u0622\u062E\u0631", 270, 126, { size: 20, align: "center", color: "#ffd36b", weight: 900 });
      text(ctx, order.length < 3 ? `\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u062E\u0637\u0648\u0629 \u0631\u0642\u0645 ${order.length + 1}` : "", 270, 164, { size: 18, align: "center", color: "#fff8ec" });
      if (!order.length) return;
      roundRect(ctx, 44, 196, 452, 20 + order.length * 36, 16);
      ctx.fillStyle = "rgba(20,13,7,.78)";
      ctx.fill();
      order.forEach((k, n) => text(ctx, `${n + 1}. ${steps[k]}`, 270, 224 + n * 36, { size: 17, align: "center", color: "#ffe6b8" }));
    };
    for (let i = 0; i < 3; i++) {
      const remaining = [2, 0, 1].filter((k) => order.indexOf(k) < 0);
      const idx = await new Promise((res) => {
        remaining.forEach((k, n) => {
          S.button({ x: 44, y: 470 + n * 78, w: 452, h: 66, label: steps[k], size: 20, onTap: () => {
            S.buttons = [];
            res(k);
          } });
        });
      });
      if (idx === i) {
        order.push(idx);
        sfx("correct");
      } else {
        sfx("stage");
        S.shake(0.25);
        await S.say([{ who: "aunt", audio: "aunt-wrong-order", text: "\u0644\u0627 \u0644\u0627 \u0645\u0634 \u0635\u062D.. \u0627\u0633\u0623\u0644 \u0631\u0648\u0628\u0648" }]);
        i--;
      }
    }
    sfx("success");
    S.setBg("bg-mural-fixed", 0.04, 1, 1.22, -40);
    S.confetti(70);
    S.onDraw = (ctx) => {
      const w = 400;
      roundRect(ctx, VW / 2 - w / 2, 104, w, 96, 22);
      ctx.fillStyle = "rgba(255,255,255,.94)";
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = "rgba(217,130,43,.6)";
      ctx.stroke();
      text(ctx, "\u062A\u0645 \u0627\u0644\u0625\u0635\u0644\u0627\u062D", VW / 2, 142, { size: 25, align: "center", color: "#2a7a46", weight: 900 });
      text(ctx, "\u0627\u0644\u0645\u0627\u0633\u0648\u0631\u0629 \u0627\u062A\u0635\u0644\u062D\u062A \u0648\u0627\u0644\u062D\u064A\u0637\u0629 \u0631\u062C\u0639\u062A \u0646\u0636\u064A\u0641\u0629", VW / 2, 178, { size: 17, align: "center", color: "#5a3a1c" });
    };
    await S.say([{ who: "layla", audio: "layla-solve-ok2", text: "\u0627\u0644\u0635\u064A\u0627\u0646\u0629 \u0635\u0644\u0651\u062D\u062A \u0627\u0644\u0645\u0627\u0633\u0648\u0631\u0629\u060C \u0648\u0627\u0644\u062C\u062F\u0627\u0631\u064A\u0629 \u0627\u062A\u062D\u0627\u0641\u0638 \u0639\u0644\u064A\u0647\u0627." }]);
    GAME.stageIndex = 5;
    go("map");
  }
  async function natronScene() {
    S.setBg("bg-natron", 0.25);
    title("\u0642\u0627\u0639\u0629 \u0627\u0644\u0631\u0633\u0648\u0645");
    const a = S.add("aunt", { x: 56, y: 812, height: 330, facing: 1 });
    const p = S.add("player", { x: 200, y: 818, height: 300, facing: -1 });
    const l = S.add("layla", { x: 344, y: 816, height: 302, facing: -1 });
    const z = S.add("zain", { x: 486, y: 820, height: 298, facing: -1 });
    a.targetX = a.x;
    p.targetX = p.x;
    z.targetX = z.x;
    await S.say([{ who: "aunt", audio: "aunt-natron1", text: "\u0641\u064A \u0632\u064A\u0627\u0631\u062A\u0646\u0627 \u0627\u0644\u062A\u0627\u0646\u064A\u0629\u060C \u0627\u0644\u0645\u0631\u0634\u062F \u0648\u0642\u0641\u0646\u0627 \u0639\u0646\u062F \u0631\u0633\u0645 \u062A\u0639\u0644\u064A\u0645\u064A \u0639\u0646 \u0627\u0644\u062A\u062D\u0646\u064A\u0637. \u0627\u0636\u063A\u0637 \u0639\u0644\u0649 \u0627\u0644\u0623\u0631\u0636 \u0642\u062F\u0627\u0645 \u0627\u0644\u0641\u0627\u062A\u0631\u064A\u0646\u0629 \u0645\u0646 \u063A\u064A\u0631 \u0645\u0627 \u0646\u0644\u0645\u0633 \u062D\u0627\u062C\u0629." }]);
    await S.tapTarget({ x: 270, y: 868, r: 62, label: "\u062F\u0648\u0633 \u0639\u0644\u0649 \u0627\u0644\u0623\u0631\u0636" });
    z.x = z.targetX = 478;
    a.x = a.targetX = 62;
    await S.walkTo(p, 270);
    const JAR = { x: 401, y: 426 };
    let jarGlow = false;
    let showQ = false;
    S.onDraw = null;
    S.onDraw = (ctx) => {
      if (jarGlow) {
        const pu = 0.5 + 0.5 * Math.sin(S.time * 4);
        ctx.save();
        roundRect(ctx, 273, 333, 256, 186, 4);
        ctx.fillStyle = "rgba(255,236,170," + (0.14 + 0.12 * pu) + ")";
        ctx.fill();
        ctx.shadowColor = "rgba(255,211,107,.95)";
        ctx.shadowBlur = 16 + 10 * pu;
        ctx.lineWidth = 4;
        ctx.strokeStyle = "rgba(255,224,130," + (0.75 + 0.25 * pu) + ")";
        ctx.stroke();
        ctx.restore();
      }
      if (!showQ) return;
      roundRect(ctx, 40, 246, 460, 74, 18);
      ctx.fillStyle = "rgba(255,250,240,.94)";
      ctx.fill();
      ctx.lineWidth = 3;
      ctx.strokeStyle = "#d9822b";
      ctx.stroke();
      text(ctx, "\u0625\u064A\u0647 \u062A\u0648\u0642\u0639\u0643\u061F \u0627\u0644\u0645\u0633\u062D\u0648\u0642 \u062F\u0647 \u062D\u0645\u0636\u064A \u0648\u0644\u0627 \u0642\u0644\u0648\u064A\u061F", 270, 292, { size: 21, align: "center", weight: 900, color: "#4a3320" });
    };
    await S.say([{ who: "zain", audio: "zain-powder-q", text: "\u0628\u064A\u062D\u0637\u0648\u0627 \u0645\u0633\u062D\u0648\u0642 \u0625\u064A\u0647 \u0639\u0644\u0649 \u0627\u0644\u0645\u0648\u0645\u064A\u0627\u0621 \u064A\u0627 \u062E\u0627\u0644\u062A\u0648\u061F \u062D\u0627\u062C\u0629 \u063A\u0631\u064A\u0628\u0629!" }]);
    jarGlow = true;
    await S.wait(900);
    await S.say([{ who: "aunt", audio: "aunt-powder-predict2", text: "\u0625\u064A\u0647 \u062A\u0648\u0642\u0639\u0643\u061F \u0627\u0644\u0645\u0633\u062D\u0648\u0642 \u062F\u0647 \u062D\u0645\u0636\u064A \u0648\u0644\u0627 \u0642\u0644\u0648\u064A\u061F" }]);
    showQ = true;
    {
      let guess = -1;
      ["\u0645\u0633\u062D\u0648\u0642 \u062D\u0645\u0636\u064A", "\u0645\u0633\u062D\u0648\u0642 \u0642\u0644\u0648\u064A"].forEach((lab, i) => {
        S.button({ x: 40 + i * 236, y: 858, w: 224, h: 58, label: lab, size: 22, onTap: () => {
          guess = i;
        } });
      });
      S.startCd();
      while (guess < 0 && !(S.cd && S.cd.t >= S.cd.max)) await S.wait(60);
      S.stopCd();
      S.buttons = [];
      S.onDraw = null;
      sfx("correct");
      S.toastMsg(guess === 1 ? "\u062A\u0648\u0642\u0639\u0643 \u0635\u062D \u2713 \u0627\u0644\u0646\u0637\u0631\u0648\u0646 \u0642\u0644\u0648\u064A" : guess === 0 ? "\u0644\u0633\u0647\u2026 \u0627\u0644\u0646\u0637\u0631\u0648\u0646 \u0642\u0644\u0648\u064A\u060C \u0645\u0634 \u062D\u0645\u0636\u064A" : "\u0627\u0644\u0646\u0637\u0631\u0648\u0646 \u0642\u0644\u0648\u064A", 1800);
    }
    await S.tapTarget({ x: JAR.x, y: JAR.y, r: 90, label: "\u062F\u0648\u0633 \u0639\u0644\u0649 \u0627\u0644\u0631\u0633\u0645\u0629", rect: { x: 273, y: 333, w: 256, h: 186, r: 4 } });
    jarGlow = false;
    sfx("correct");
    await S.say([
      { who: "aunt", audio: "aunt-natron-q", text: "\u0627\u0644\u0645\u0633\u062D\u0648\u0642 \u062F\u0647 \u0646\u0637\u0631\u0648\u0646\u060C \u0645\u0644\u062D \u0637\u0628\u064A\u0639\u064A. \u0627\u0644\u0645\u0635\u0631\u064A\u064A\u0646 \u0627\u0644\u0642\u062F\u0645\u0627\u0621 \u0627\u0633\u062A\u062E\u062F\u0645\u0648\u0647 \u0641\u064A \u0627\u0644\u062A\u062D\u0646\u064A\u0637. \u062A\u0641\u062A\u0643\u0631\u0648\u0627 \u0644\u064A\u0647\u061F" }
    ]);
    for (; ; ) {
      let pick = -1;
      for (const opt of [["\u0639\u0634\u0627\u0646 \u064A\u062C\u0641\u0651\u0641 \u0627\u0644\u062C\u0633\u0645 \u0648\u064A\u0645\u062A\u0635 \u0627\u0644\u0631\u0637\u0648\u0628\u0629", 0], ["\u0639\u0634\u0627\u0646 \u064A\u0644\u0648\u0651\u0646 \u0627\u0644\u062C\u0633\u0645 \u0648\u064A\u062F\u0651\u064A\u0647 \u0634\u0643\u0644 \u062D\u0644\u0648", 1]]) {
        S.button({ x: 40, y: 560 + opt[1] * 82, w: 460, h: 64, label: opt[0], size: 20, onTap: () => {
          pick = opt[1];
        } });
      }
      while (pick < 0) await S.wait(60);
      S.buttons = [];
      if (pick === 0) {
        sfx("correct");
        break;
      }
      S.shake(0.25);
      await S.say([{ who: "layla", audio: "layla-natron-wrong2", text: "\u0645\u0634 \u0644\u0644\u0632\u064A\u0646\u0629. \u0627\u0644\u0646\u0637\u0631\u0648\u0646 \u0628\u064A\u0645\u062A\u0635 \u0627\u0644\u0645\u064A\u0629 \u0645\u0646 \u0627\u0644\u062C\u0633\u0645. \u062C\u0631\u0628 \u062A\u0627\u0646\u064A." }]);
    }
    await S.say([{ who: "aunt", audio: "aunt-natron3b", text: "\u0635\u062D. \u0627\u0644\u0646\u0637\u0631\u0648\u0646 \u0645\u0646 \u0648\u0627\u062F\u064A \u0627\u0644\u0646\u0637\u0631\u0648\u0646\u060C \u0648\u0628\u064A\u0645\u062A\u0635 \u0627\u0644\u0631\u0637\u0648\u0628\u0629 \u0645\u0646 \u0627\u0644\u062C\u0633\u0645 \u0648\u064A\u062C\u0641\u0641\u0647\u060C \u0641\u0627\u0644\u062C\u0633\u0645 \u0645\u0627\u0628\u064A\u062A\u062D\u0644\u0644\u0634 \u0628\u0633\u0631\u0639\u0629." }]);
    sfx("success");
    await quiz("\u0627\u0644\u0646\u0637\u0631\u0648\u0646 \u0648\u0627\u0644\u0633\u0644\u0627\u0645\u0629", QUIZ[4]);
    GAME.stageIndex = 6;
    go("end");
  }
  async function endScene() {
    S.setBg("bg-natron", 0.45);
    title("\u062E\u0644\u0627\u0635!");
    S.actors = [];
    await S.say([
      { who: "aunt", audio: "aunt-win", text: "\u0628\u0631\u0627\u0641\u0648 \u0639\u0644\u064A\u0643\u0645\u060C \u062E\u0644\u0635\u0646\u0627 \u0627\u0644\u062A\u062D\u062F\u064A." },
      { who: "narr", audio: "narr-end", text: "\u0627\u0644\u0645\u064A\u0629 \u062F\u0627\u0628\u062A \u0648\u0627\u0644\u0645\u064A\u0629 \u0637\u0627\u0631\u062A \u0648\u0627\u0644\u0645\u0648\u0627\u062F \u0641\u0636\u0644\u062A\u060C \u0648\u0641\u0647\u0645\u0646\u0627 \u0644\u064A\u0647 \u0638\u0647\u0631\u062A \u0627\u0644\u0642\u0634\u0631\u0629." }
    ]);
    playMusic("end", { loop: false, vol: 0.7 });
    S.confetti(120);
    let t = 0;
    S.onUpdate = (dt) => {
      t += dt;
      if (Math.random() < dt * 3) S.confetti(8);
    };
    S.onDraw = (ctx) => {
      const bob = Math.sin(t * 1.6) * 3;
      roundRect(ctx, 44, 150 + bob, 452, 420, 26);
      const g = ctx.createLinearGradient(0, 150, 0, 570);
      g.addColorStop(0, "#fffaf0");
      g.addColorStop(1, "#f0dfc0");
      ctx.fillStyle = g;
      ctx.fill();
      ctx.lineWidth = 5;
      ctx.strokeStyle = "#d9822b";
      ctx.stroke();
      roundRect(ctx, 60, 166 + bob, 420, 388, 20);
      ctx.lineWidth = 2;
      ctx.strokeStyle = "rgba(217,130,43,.55)";
      ctx.stroke();
      text(ctx, "\u0634\u0647\u0627\u062F\u0629", 270, 226 + bob, { size: 26, align: "center", color: "#8a5a20", weight: 700 });
      text(ctx, "\u0645\u0631\u0645\u0651\u0645 \u0635\u063A\u064A\u0631", 270, 282 + bob, { size: 40, align: "center", color: "#2a1a0c", weight: 900 });
      text(ctx, GAME.player.name || "\u0635\u0627\u062D\u0628\u0646\u0627", 270, 350 + bob, { size: 34, align: "center", color: "#b5651d", weight: 900 });
      text(ctx, "\u0644\u0623\u0646\u0643 \u062C\u0645\u0639\u062A \u0627\u0644\u0623\u062F\u0644\u0629\u060C \u0627\u062E\u062A\u0628\u0631\u062A \u0627\u0644\u0645\u062D\u0627\u0644\u064A\u0644\u060C", 270, 412 + bob, { size: 18, align: "center", color: "#4a3320" });
      text(ctx, "\u0648\u0641\u0647\u0645\u062A \u0644\u064A\u0647 \u0638\u0647\u0631\u062A \u0627\u0644\u0642\u0634\u0631\u0629 \u0639\u0644\u0649 \u0627\u0644\u062C\u062F\u0627\u0631\u064A\u0629.", 270, 442 + bob, { size: 18, align: "center", color: "#4a3320" });
      text(ctx, "\u062C\u0645\u0639\u062A " + S.gems + " \u0645\u0646 1000 \u062C\u0648\u0647\u0631\u0629", 270, 478 + bob, { size: 26, align: "center", color: "#1f7a9a", weight: 900 });
      text(ctx, "\u0645\u062A\u062D\u0641 \u0627\u0644\u0622\u062B\u0627\u0631 \u2014 \u0645\u0639\u0645\u0644 \u0627\u0644\u062A\u0631\u0645\u064A\u0645", 270, 512 + bob, { size: 16, align: "center", color: "#7a5a33" });
    };
    await S.wait(1200);
    await S.button({ x: VW / 2 - 110, y: 640, w: 220, h: 60, label: "\u0627\u0644\u0639\u0628 \u062A\u0627\u0646\u064A", size: 22, kind: "ghost" });
    GAME.stageIndex = 0;
    GAME.hassanDone = false;
    go("title");
  }
  Object.assign(SCENES, {
    title: titleScene,
    creator: creatorScene,
    intro: introScene,
    hassan: hassanScene,
    map: mapScene,
    cafe: cafeScene,
    safety: safetyScene,
    mural: muralScene,
    litmus: litmusScene,
    evap: evapScene,
    leak: leakScene,
    gas: gasScene,
    decision: decisionScene,
    natron: natronScene,
    end: endScene
  });
  function startGame(container) {
    container.innerHTML = "";
    const canvas = document.createElement("canvas");
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    canvas.style.touchAction = "none";
    canvas.style.borderRadius = "18px";
    container.appendChild(canvas);
    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = "\u0627\u0643\u062A\u0628 \u0627\u0633\u0645\u0643 \u0647\u0646\u0627";
    input.maxLength = 18;
    input.setAttribute("dir", "rtl");
    input.style.cssText = "position:absolute;display:none;top:9.5%;left:12%;width:76%;height:7%;box-sizing:border-box;border-radius:16px;border:2px solid rgba(255,211,107,.6);background:rgba(20,13,7,.92);color:#fff8ec;font-family:Cairo,Tahoma,sans-serif;font-weight:700;font-size:clamp(14px,4.4vw,22px);text-align:center;outline:none;z-index:5;padding:0 10px;";
    container.appendChild(input);
    window.__nameInput = input;
    input.addEventListener("input", () => {
      GAME.player.name = input.value.trim();
    });
    const ctx = canvas.getContext("2d");
    let dpr = 1;
    function resize() {
      const r = container.getBoundingClientRect();
      dpr = Math.min(LITE ? 2 : 3, window.devicePixelRatio || 1);
      canvas.width = Math.round(r.width * dpr);
      canvas.height = Math.round(r.height * dpr);
    }
    resize();
    window.addEventListener("resize", resize);
    try {
      new window.ResizeObserver(() => resize()).observe(container);
    } catch (e) {
    }
    const fitOf = (w, h) => {
      const contain = Math.min(w / VW, h / VH);
      const cover = Math.max(w / VW, h / VH);
      const sc = Math.min(cover, w / VW / 0.86);
      const ox = (w - VW * sc) / 2;
      const oy = h - VH * sc > 0 ? (h - VH * sc) / 2 : (h - VH * sc) * 0.3;
      return { sc, ox, oy, contain };
    };
    const toV = (ev) => {
      const r = canvas.getBoundingClientRect();
      const f = fitOf(r.width, r.height);
      return { x: (ev.clientX - r.left - f.ox) / f.sc, y: (ev.clientY - r.top - f.oy) / f.sc };
    };
    let lastDownAt = 0;
    const down = (ev) => {
      lastDownAt = Date.now();
      unlockAudio();
      try {
        canvas.setPointerCapture?.(ev.pointerId);
      } catch (e) {
      }
      S.onDown(toV(ev));
    };
    canvas.addEventListener("pointerdown", down);
    canvas.addEventListener("pointermove", (ev) => S.onMove(toV(ev)));
    canvas.addEventListener("pointerup", (ev) => S.onUp(toV(ev)));
    canvas.addEventListener("pointercancel", (ev) => S.onUp(toV(ev)));
    window.addEventListener("pointerup", () => {
      if (S.heldBtn) S.onUp(S.pointer || { x: 0, y: 0 });
    });
    canvas.addEventListener("touchstart", (ev) => {
      if (Date.now() - lastDownAt < 600) return;
      const t = ev.changedTouches && ev.changedTouches[0];
      if (t) down(t);
    }, { passive: true });
    canvas.addEventListener("touchend", (ev) => {
      const t = ev.changedTouches && ev.changedTouches[0];
      if (t) S.onUp(toV(t));
    }, { passive: true });
    canvas.addEventListener("touchmove", (ev) => {
      const t = ev.changedTouches && ev.changedTouches[0];
      if (t) S.onMove(toV(t));
    }, { passive: true });
    const baseDownAll = S.onDown.bind(S);
    S.onDown = (p) => {
      if (musicToggleHit(p)) {
        flipMusic();
        return;
      }
      baseDownAll(p);
    };
    let last = performance.now();
    function frame(now) {
      const dt = Math.min(0.05, (now - last) / 1e3);
      last = now;
      S.update(dt);
      const f = fitOf(canvas.width, canvas.height);
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = "high";
      ctx.setTransform(1, 0, 0, 1, 0, 0);
      S.drawBgCover(ctx, canvas.width, canvas.height);
      ctx.setTransform(f.sc, 0, 0, f.sc, f.ox, f.oy);
      S.visTop = -f.oy / f.sc;
      S.visBot = (canvas.height - f.oy) / f.sc;
      S.draw(ctx);
      drawMusicToggle(ctx, S.visTop);
      requestAnimationFrame(frame);
    }
    let progress = 0;
    const started = (async () => {
      await resolveBase();
      preloadAudio(VOICE_CLIPS).catch(() => {
      });
      const st = document.createElement("style");
      st.textContent = [400, 700, 900].map((w) => `@font-face{font-family:'Cairo';font-style:normal;font-weight:${w};font-display:swap;src:url('${A("assets/fonts/cairo-" + w + ".woff2")}') format('woff2');}`).join("\n");
      document.head.appendChild(st);
      registerAssets();
      await loadAll((done, total) => {
        progress = done / total;
      });
      await Promise.race([document.fonts?.ready ?? Promise.resolve(), new Promise((r) => setTimeout(r, 4e3))]);
    })();
    function loadDraw() {
      const f0 = fitOf(canvas.width, canvas.height);
      ctx.setTransform(f0.sc, 0, 0, f0.sc, f0.ox, f0.oy);
      const g = ctx.createLinearGradient(0, 0, 0, VH);
      g.addColorStop(0, "#1b120a");
      g.addColorStop(1, "#0d0805");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, VW, VH);
      text(ctx, "\u0632\u064A\u0627\u0631\u0629 \u062E\u0627\u0644\u062A\u0648 \u0633\u0644\u0645\u0649", VW / 2, VH * 0.4, { size: 38, align: "center", weight: 900, color: "#ffe9bd" });
      text(ctx, "\u0628\u0646\u062C\u0647\u0651\u0632 \u0627\u0644\u0645\u062A\u062D\u0641\u2026", VW / 2, VH * 0.47, { size: 20, align: "center", color: "#e8d3b4" });
      roundRect(ctx, 90, VH * 0.53, 360, 16, 8);
      ctx.fillStyle = "rgba(255,255,255,.15)";
      ctx.fill();
      roundRect(ctx, 90, VH * 0.53, Math.max(16, 360 * progress), 16, 8);
      ctx.fillStyle = "#e8a13a";
      ctx.fill();
    }
    let loading = true;
    const tick = () => {
      if (loading) loadDraw();
      requestAnimationFrame(tick);
    };
    requestAnimationFrame(tick);
    window.__game = { go, S, GAME, IMG };
    Promise.all([started]).then(() => {
      loading = false;
      requestAnimationFrame(frame);
      const refQ = document.referrer.split("?")[1] || "";
      const want = new URLSearchParams(location.search).get("scene") || new URLSearchParams(refQ).get("scene");
      go(want && SCENES[want] ? want : "title");
    });
  }

  // src/App.tsx
  var import_jsx_runtime = __toESM(require_jsx_runtime());
  function App() {
    const ref = import_react.default.useRef(null);
    import_react.default.useEffect(() => {
      if (ref.current) startGame(ref.current);
    }, []);
    return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { className: "mg-wrap", children: [
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "mg-stage", ref }),
      /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", { className: "mg-note", children: "\u0644\u0639\u0628\u0629 \u062A\u0639\u0644\u064A\u0645\u064A\u0629: \u0627\u0644\u0645\u062D\u0627\u0644\u064A\u0644 \u0648\u062E\u0635\u0627\u0626\u0635\u0647\u0627 \u2014 \u0632\u064A\u0627\u0631\u0629 \u062E\u0627\u0644\u062A\u0648 \u0633\u0644\u0645\u0649 \u0641\u064A \u0627\u0644\u0645\u062A\u062D\u0641." })
    ] });
  }

  // src/main.tsx
  var import_jsx_runtime2 = __toESM(require_jsx_runtime());
  (0, import_client.createRoot)(document.getElementById("root")).render(/* @__PURE__ */ (0, import_jsx_runtime2.jsx)(App, {}));
})();
/*! Bundled license information:

react/cjs/react.production.min.js:
  (**
   * @license React
   * react.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

scheduler/cjs/scheduler.production.min.js:
  (**
   * @license React
   * scheduler.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react-dom/cjs/react-dom.production.min.js:
  (**
   * @license React
   * react-dom.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)

react/cjs/react-jsx-runtime.production.min.js:
  (**
   * @license React
   * react-jsx-runtime.production.min.js
   *
   * Copyright (c) Facebook, Inc. and its affiliates.
   *
   * This source code is licensed under the MIT license found in the
   * LICENSE file in the root directory of this source tree.
   *)
*/
