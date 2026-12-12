var __create = Object.create;
var __defProp = Object.defineProperty;
var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
var __getOwnPropNames = Object.getOwnPropertyNames;
var __getProtoOf = Object.getPrototypeOf;
var __hasOwnProp = Object.prototype.hasOwnProperty;
var __commonJS = (cb, mod) => function __require() {
  try {
    return mod || (0, cb[__getOwnPropNames(cb)[0]])((mod = { exports: {} }).exports, mod), mod.exports;
  } catch (e) {
    throw mod = 0, e;
  }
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

// node_modules/events/events.js
var require_events = __commonJS({
  "node_modules/events/events.js"(exports, module) {
    "use strict";
    var R = typeof Reflect === "object" ? Reflect : null;
    var ReflectApply = R && typeof R.apply === "function" ? R.apply : function ReflectApply2(target, receiver, args) {
      return Function.prototype.apply.call(target, receiver, args);
    };
    var ReflectOwnKeys;
    if (R && typeof R.ownKeys === "function") {
      ReflectOwnKeys = R.ownKeys;
    } else if (Object.getOwnPropertySymbols) {
      ReflectOwnKeys = function ReflectOwnKeys2(target) {
        return Object.getOwnPropertyNames(target).concat(Object.getOwnPropertySymbols(target));
      };
    } else {
      ReflectOwnKeys = function ReflectOwnKeys2(target) {
        return Object.getOwnPropertyNames(target);
      };
    }
    function ProcessEmitWarning(warning) {
      if (console && console.warn) console.warn(warning);
    }
    var NumberIsNaN = Number.isNaN || function NumberIsNaN2(value) {
      return value !== value;
    };
    function EventEmitter2() {
      EventEmitter2.init.call(this);
    }
    module.exports = EventEmitter2;
    module.exports.once = once;
    EventEmitter2.EventEmitter = EventEmitter2;
    EventEmitter2.prototype._events = void 0;
    EventEmitter2.prototype._eventsCount = 0;
    EventEmitter2.prototype._maxListeners = void 0;
    var defaultMaxListeners = 10;
    function checkListener(listener) {
      if (typeof listener !== "function") {
        throw new TypeError('The "listener" argument must be of type Function. Received type ' + typeof listener);
      }
    }
    Object.defineProperty(EventEmitter2, "defaultMaxListeners", {
      enumerable: true,
      get: function() {
        return defaultMaxListeners;
      },
      set: function(arg) {
        if (typeof arg !== "number" || arg < 0 || NumberIsNaN(arg)) {
          throw new RangeError('The value of "defaultMaxListeners" is out of range. It must be a non-negative number. Received ' + arg + ".");
        }
        defaultMaxListeners = arg;
      }
    });
    EventEmitter2.init = function() {
      if (this._events === void 0 || this._events === Object.getPrototypeOf(this)._events) {
        this._events = /* @__PURE__ */ Object.create(null);
        this._eventsCount = 0;
      }
      this._maxListeners = this._maxListeners || void 0;
    };
    EventEmitter2.prototype.setMaxListeners = function setMaxListeners(n) {
      if (typeof n !== "number" || n < 0 || NumberIsNaN(n)) {
        throw new RangeError('The value of "n" is out of range. It must be a non-negative number. Received ' + n + ".");
      }
      this._maxListeners = n;
      return this;
    };
    function _getMaxListeners(that) {
      if (that._maxListeners === void 0)
        return EventEmitter2.defaultMaxListeners;
      return that._maxListeners;
    }
    EventEmitter2.prototype.getMaxListeners = function getMaxListeners() {
      return _getMaxListeners(this);
    };
    EventEmitter2.prototype.emit = function emit(type) {
      var args = [];
      for (var i = 1; i < arguments.length; i++) args.push(arguments[i]);
      var doError = type === "error";
      var events = this._events;
      if (events !== void 0)
        doError = doError && events.error === void 0;
      else if (!doError)
        return false;
      if (doError) {
        var er;
        if (args.length > 0)
          er = args[0];
        if (er instanceof Error) {
          throw er;
        }
        var err = new Error("Unhandled error." + (er ? " (" + er.message + ")" : ""));
        err.context = er;
        throw err;
      }
      var handler = events[type];
      if (handler === void 0)
        return false;
      if (typeof handler === "function") {
        ReflectApply(handler, this, args);
      } else {
        var len = handler.length;
        var listeners = arrayClone(handler, len);
        for (var i = 0; i < len; ++i)
          ReflectApply(listeners[i], this, args);
      }
      return true;
    };
    function _addListener(target, type, listener, prepend) {
      var m;
      var events;
      var existing;
      checkListener(listener);
      events = target._events;
      if (events === void 0) {
        events = target._events = /* @__PURE__ */ Object.create(null);
        target._eventsCount = 0;
      } else {
        if (events.newListener !== void 0) {
          target.emit(
            "newListener",
            type,
            listener.listener ? listener.listener : listener
          );
          events = target._events;
        }
        existing = events[type];
      }
      if (existing === void 0) {
        existing = events[type] = listener;
        ++target._eventsCount;
      } else {
        if (typeof existing === "function") {
          existing = events[type] = prepend ? [listener, existing] : [existing, listener];
        } else if (prepend) {
          existing.unshift(listener);
        } else {
          existing.push(listener);
        }
        m = _getMaxListeners(target);
        if (m > 0 && existing.length > m && !existing.warned) {
          existing.warned = true;
          var w = new Error("Possible EventEmitter memory leak detected. " + existing.length + " " + String(type) + " listeners added. Use emitter.setMaxListeners() to increase limit");
          w.name = "MaxListenersExceededWarning";
          w.emitter = target;
          w.type = type;
          w.count = existing.length;
          ProcessEmitWarning(w);
        }
      }
      return target;
    }
    EventEmitter2.prototype.addListener = function addListener(type, listener) {
      return _addListener(this, type, listener, false);
    };
    EventEmitter2.prototype.on = EventEmitter2.prototype.addListener;
    EventEmitter2.prototype.prependListener = function prependListener(type, listener) {
      return _addListener(this, type, listener, true);
    };
    function onceWrapper() {
      if (!this.fired) {
        this.target.removeListener(this.type, this.wrapFn);
        this.fired = true;
        if (arguments.length === 0)
          return this.listener.call(this.target);
        return this.listener.apply(this.target, arguments);
      }
    }
    function _onceWrap(target, type, listener) {
      var state = { fired: false, wrapFn: void 0, target, type, listener };
      var wrapped = onceWrapper.bind(state);
      wrapped.listener = listener;
      state.wrapFn = wrapped;
      return wrapped;
    }
    EventEmitter2.prototype.once = function once2(type, listener) {
      checkListener(listener);
      this.on(type, _onceWrap(this, type, listener));
      return this;
    };
    EventEmitter2.prototype.prependOnceListener = function prependOnceListener(type, listener) {
      checkListener(listener);
      this.prependListener(type, _onceWrap(this, type, listener));
      return this;
    };
    EventEmitter2.prototype.removeListener = function removeListener(type, listener) {
      var list, events, position, i, originalListener;
      checkListener(listener);
      events = this._events;
      if (events === void 0)
        return this;
      list = events[type];
      if (list === void 0)
        return this;
      if (list === listener || list.listener === listener) {
        if (--this._eventsCount === 0)
          this._events = /* @__PURE__ */ Object.create(null);
        else {
          delete events[type];
          if (events.removeListener)
            this.emit("removeListener", type, list.listener || listener);
        }
      } else if (typeof list !== "function") {
        position = -1;
        for (i = list.length - 1; i >= 0; i--) {
          if (list[i] === listener || list[i].listener === listener) {
            originalListener = list[i].listener;
            position = i;
            break;
          }
        }
        if (position < 0)
          return this;
        if (position === 0)
          list.shift();
        else {
          spliceOne(list, position);
        }
        if (list.length === 1)
          events[type] = list[0];
        if (events.removeListener !== void 0)
          this.emit("removeListener", type, originalListener || listener);
      }
      return this;
    };
    EventEmitter2.prototype.off = EventEmitter2.prototype.removeListener;
    EventEmitter2.prototype.removeAllListeners = function removeAllListeners(type) {
      var listeners, events, i;
      events = this._events;
      if (events === void 0)
        return this;
      if (events.removeListener === void 0) {
        if (arguments.length === 0) {
          this._events = /* @__PURE__ */ Object.create(null);
          this._eventsCount = 0;
        } else if (events[type] !== void 0) {
          if (--this._eventsCount === 0)
            this._events = /* @__PURE__ */ Object.create(null);
          else
            delete events[type];
        }
        return this;
      }
      if (arguments.length === 0) {
        var keys = Object.keys(events);
        var key;
        for (i = 0; i < keys.length; ++i) {
          key = keys[i];
          if (key === "removeListener") continue;
          this.removeAllListeners(key);
        }
        this.removeAllListeners("removeListener");
        this._events = /* @__PURE__ */ Object.create(null);
        this._eventsCount = 0;
        return this;
      }
      listeners = events[type];
      if (typeof listeners === "function") {
        this.removeListener(type, listeners);
      } else if (listeners !== void 0) {
        for (i = listeners.length - 1; i >= 0; i--) {
          this.removeListener(type, listeners[i]);
        }
      }
      return this;
    };
    function _listeners(target, type, unwrap) {
      var events = target._events;
      if (events === void 0)
        return [];
      var evlistener = events[type];
      if (evlistener === void 0)
        return [];
      if (typeof evlistener === "function")
        return unwrap ? [evlistener.listener || evlistener] : [evlistener];
      return unwrap ? unwrapListeners(evlistener) : arrayClone(evlistener, evlistener.length);
    }
    EventEmitter2.prototype.listeners = function listeners(type) {
      return _listeners(this, type, true);
    };
    EventEmitter2.prototype.rawListeners = function rawListeners(type) {
      return _listeners(this, type, false);
    };
    EventEmitter2.listenerCount = function(emitter, type) {
      if (typeof emitter.listenerCount === "function") {
        return emitter.listenerCount(type);
      } else {
        return listenerCount.call(emitter, type);
      }
    };
    EventEmitter2.prototype.listenerCount = listenerCount;
    function listenerCount(type) {
      var events = this._events;
      if (events !== void 0) {
        var evlistener = events[type];
        if (typeof evlistener === "function") {
          return 1;
        } else if (evlistener !== void 0) {
          return evlistener.length;
        }
      }
      return 0;
    }
    EventEmitter2.prototype.eventNames = function eventNames() {
      return this._eventsCount > 0 ? ReflectOwnKeys(this._events) : [];
    };
    function arrayClone(arr, n) {
      var copy = new Array(n);
      for (var i = 0; i < n; ++i)
        copy[i] = arr[i];
      return copy;
    }
    function spliceOne(list, index) {
      for (; index + 1 < list.length; index++)
        list[index] = list[index + 1];
      list.pop();
    }
    function unwrapListeners(arr) {
      var ret = new Array(arr.length);
      for (var i = 0; i < ret.length; ++i) {
        ret[i] = arr[i].listener || arr[i];
      }
      return ret;
    }
    function once(emitter, name) {
      return new Promise(function(resolve, reject) {
        function errorListener(err) {
          emitter.removeListener(name, resolver);
          reject(err);
        }
        function resolver() {
          if (typeof emitter.removeListener === "function") {
            emitter.removeListener("error", errorListener);
          }
          resolve([].slice.call(arguments));
        }
        ;
        eventTargetAgnosticAddListener(emitter, name, resolver, { once: true });
        if (name !== "error") {
          addErrorHandlerIfEventEmitter(emitter, errorListener, { once: true });
        }
      });
    }
    function addErrorHandlerIfEventEmitter(emitter, handler, flags) {
      if (typeof emitter.on === "function") {
        eventTargetAgnosticAddListener(emitter, "error", handler, flags);
      }
    }
    function eventTargetAgnosticAddListener(emitter, name, listener, flags) {
      if (typeof emitter.on === "function") {
        if (flags.once) {
          emitter.once(name, listener);
        } else {
          emitter.on(name, listener);
        }
      } else if (typeof emitter.addEventListener === "function") {
        emitter.addEventListener(name, function wrapListener(arg) {
          if (flags.once) {
            emitter.removeEventListener(name, wrapListener);
          }
          listener(arg);
        });
      } else {
        throw new TypeError('The "emitter" argument must be of type EventEmitter. Received type ' + typeof emitter);
      }
    }
  }
});

// node_modules/@owlbear-rodeo/sdk/lib/api/PlayerApi.js
var __awaiter = function(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function(resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var PlayerApi = class {
  constructor(messageBus2) {
    this.messageBus = messageBus2;
  }
  get id() {
    if (!this.messageBus.userId) {
      throw Error("Unable to get user ID: not ready");
    }
    return this.messageBus.userId;
  }
  getSelection() {
    return __awaiter(this, void 0, void 0, function* () {
      const { selection } = yield this.messageBus.sendAsync("OBR_PLAYER_GET_SELECTION", {});
      return selection;
    });
  }
  select(items, replace) {
    return __awaiter(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_PLAYER_SELECT", { items, replace });
    });
  }
  deselect(items) {
    return __awaiter(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_PLAYER_DESELECT", { items });
    });
  }
  getName() {
    return __awaiter(this, void 0, void 0, function* () {
      const { name } = yield this.messageBus.sendAsync("OBR_PLAYER_GET_NAME", {});
      return name;
    });
  }
  setName(name) {
    return __awaiter(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_PLAYER_SET_NAME", { name });
    });
  }
  getColor() {
    return __awaiter(this, void 0, void 0, function* () {
      const { color } = yield this.messageBus.sendAsync("OBR_PLAYER_GET_COLOR", {});
      return color;
    });
  }
  setColor(color) {
    return __awaiter(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_PLAYER_SET_COLOR", { color });
    });
  }
  getSyncView() {
    return __awaiter(this, void 0, void 0, function* () {
      const { syncView } = yield this.messageBus.sendAsync("OBR_PLAYER_GET_SYNC_VIEW", {});
      return syncView;
    });
  }
  setSyncView(syncView) {
    return __awaiter(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_PLAYER_SET_SYNC_VIEW", { syncView });
    });
  }
  getId() {
    return __awaiter(this, void 0, void 0, function* () {
      const { id } = yield this.messageBus.sendAsync("OBR_PLAYER_GET_ID", {});
      return id;
    });
  }
  getRole() {
    return __awaiter(this, void 0, void 0, function* () {
      const { role } = yield this.messageBus.sendAsync("OBR_PLAYER_GET_ROLE", {});
      return role;
    });
  }
  getMetadata() {
    return __awaiter(this, void 0, void 0, function* () {
      const { metadata } = yield this.messageBus.sendAsync("OBR_PLAYER_GET_METADATA", {});
      return metadata;
    });
  }
  setMetadata(update) {
    return __awaiter(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_PLAYER_SET_METADATA", { update });
    });
  }
  hasPermission(permission) {
    return __awaiter(this, void 0, void 0, function* () {
      const role = yield this.getRole();
      if (role === "GM") {
        return true;
      }
      const { permissions } = yield this.messageBus.sendAsync("OBR_ROOM_GET_PERMISSIONS", {});
      return permissions.indexOf(permission) > -1;
    });
  }
  getConnectionId() {
    return __awaiter(this, void 0, void 0, function* () {
      const { connectionId } = yield this.messageBus.sendAsync("OBR_PLAYER_GET_CONNECTION_ID", {});
      return connectionId;
    });
  }
  onChange(callback) {
    const handleChange = (data) => {
      callback(data.player);
    };
    this.messageBus.send("OBR_PLAYER_SUBSCRIBE", {});
    this.messageBus.on("OBR_PLAYER_EVENT_CHANGE", handleChange);
    return () => {
      this.messageBus.send("OBR_PLAYER_UNSUBSCRIBE", {});
      this.messageBus.off("OBR_PLAYER_EVENT_CHANGE", handleChange);
    };
  }
};
var PlayerApi_default = PlayerApi;

// node_modules/@owlbear-rodeo/sdk/lib/api/ViewportApi.js
var __awaiter2 = function(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function(resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var ViewportApi = class {
  constructor(messageBus2) {
    this.messageBus = messageBus2;
  }
  reset() {
    return __awaiter2(this, void 0, void 0, function* () {
      const { transform } = yield this.messageBus.sendAsync("OBR_VIEWPORT_RESET", {});
      return transform;
    });
  }
  animateTo(transform) {
    return __awaiter2(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_VIEWPORT_ANIMATE_TO", { transform });
    });
  }
  animateToBounds(bounds) {
    return __awaiter2(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_VIEWPORT_ANIMATE_TO_BOUNDS", {
        bounds
      });
    });
  }
  getPosition() {
    return __awaiter2(this, void 0, void 0, function* () {
      const { position } = yield this.messageBus.sendAsync("OBR_VIEWPORT_GET_POSITION", {});
      return position;
    });
  }
  setPosition(position) {
    return __awaiter2(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_VIEWPORT_SET_POSITION", { position });
    });
  }
  getScale() {
    return __awaiter2(this, void 0, void 0, function* () {
      const { scale } = yield this.messageBus.sendAsync("OBR_VIEWPORT_GET_SCALE", {});
      return scale;
    });
  }
  setScale(scale) {
    return __awaiter2(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_VIEWPORT_SET_SCALE", { scale });
    });
  }
  getWidth() {
    return __awaiter2(this, void 0, void 0, function* () {
      const { width } = yield this.messageBus.sendAsync("OBR_VIEWPORT_GET_WIDTH", {});
      return width;
    });
  }
  getHeight() {
    return __awaiter2(this, void 0, void 0, function* () {
      const { height } = yield this.messageBus.sendAsync("OBR_VIEWPORT_GET_HEIGHT", {});
      return height;
    });
  }
  transformPoint(point) {
    return __awaiter2(this, void 0, void 0, function* () {
      const { point: transformed } = yield this.messageBus.sendAsync("OBR_VIEWPORT_TRANSFORM_POINT", { point });
      return transformed;
    });
  }
  inverseTransformPoint(point) {
    return __awaiter2(this, void 0, void 0, function* () {
      const { point: transformed } = yield this.messageBus.sendAsync("OBR_VIEWPORT_INVERSE_TRANSFORM_POINT", { point });
      return transformed;
    });
  }
};
var ViewportApi_default = ViewportApi;

// node_modules/@owlbear-rodeo/sdk/lib/messages/Message.js
function isMessage(message) {
  return typeof message.id === "string";
}

// node_modules/@owlbear-rodeo/sdk/lib/messages/MessageBus.js
var import_events = __toESM(require_events());

// node_modules/uuid/dist/esm-browser/rng.js
var getRandomValues;
var rnds8 = new Uint8Array(16);
function rng() {
  if (!getRandomValues) {
    getRandomValues = typeof crypto !== "undefined" && crypto.getRandomValues && crypto.getRandomValues.bind(crypto);
    if (!getRandomValues) {
      throw new Error("crypto.getRandomValues() not supported. See https://github.com/uuidjs/uuid#getrandomvalues-not-supported");
    }
  }
  return getRandomValues(rnds8);
}

// node_modules/uuid/dist/esm-browser/stringify.js
var byteToHex = [];
for (let i = 0; i < 256; ++i) {
  byteToHex.push((i + 256).toString(16).slice(1));
}
function unsafeStringify(arr, offset = 0) {
  return byteToHex[arr[offset + 0]] + byteToHex[arr[offset + 1]] + byteToHex[arr[offset + 2]] + byteToHex[arr[offset + 3]] + "-" + byteToHex[arr[offset + 4]] + byteToHex[arr[offset + 5]] + "-" + byteToHex[arr[offset + 6]] + byteToHex[arr[offset + 7]] + "-" + byteToHex[arr[offset + 8]] + byteToHex[arr[offset + 9]] + "-" + byteToHex[arr[offset + 10]] + byteToHex[arr[offset + 11]] + byteToHex[arr[offset + 12]] + byteToHex[arr[offset + 13]] + byteToHex[arr[offset + 14]] + byteToHex[arr[offset + 15]];
}

// node_modules/uuid/dist/esm-browser/native.js
var randomUUID = typeof crypto !== "undefined" && crypto.randomUUID && crypto.randomUUID.bind(crypto);
var native_default = {
  randomUUID
};

// node_modules/uuid/dist/esm-browser/v4.js
function v4(options, buf, offset) {
  if (native_default.randomUUID && !buf && !options) {
    return native_default.randomUUID();
  }
  options = options || {};
  const rnds = options.random || (options.rng || rng)();
  rnds[6] = rnds[6] & 15 | 64;
  rnds[8] = rnds[8] & 63 | 128;
  if (buf) {
    offset = offset || 0;
    for (let i = 0; i < 16; ++i) {
      buf[offset + i] = rnds[i];
    }
    return buf;
  }
  return unsafeStringify(rnds);
}
var v4_default = v4;

// node_modules/@owlbear-rodeo/sdk/lib/messages/MessageBus.js
var MessageBus = class extends import_events.EventEmitter {
  constructor(origin, roomId) {
    super();
    this.ready = false;
    this.userId = null;
    this.ref = null;
    this.handleMessage = (event) => {
      const message = event.data;
      if (event.origin === this.targetOrigin && isMessage(message)) {
        if (message.id === "OBR_READY") {
          this.ready = true;
          const data = message.data;
          this.ref = data.ref;
          this.userId = data.userId;
        }
        this.emit(message.id, message.data);
      }
    };
    this.send = (id, data, nonce) => {
      var _a;
      if (!this.ref) {
        throw Error("Unable to send message: not ready");
      }
      (_a = window.parent) === null || _a === void 0 ? void 0 : _a.postMessage({
        id,
        data,
        ref: this.ref,
        nonce
      }, this.targetOrigin);
    };
    this.sendAsync = (id, data, timeout = 5e3) => {
      const nonce = `_${v4_default()}`;
      this.send(id, data, nonce);
      return Promise.race([
        new Promise((resolve, reject) => {
          const self = this;
          function onResponse(value) {
            self.off(`${id}_RESPONSE${nonce}`, onResponse);
            self.off(`${id}_ERROR${nonce}`, onError);
            resolve(value);
          }
          function onError(error) {
            self.off(`${id}_RESPONSE${nonce}`, onResponse);
            self.off(`${id}_ERROR${nonce}`, onError);
            reject(error);
          }
          this.on(`${id}_RESPONSE${nonce}`, onResponse);
          this.on(`${id}_ERROR${nonce}`, onError);
        }),
        ...timeout > 0 ? [
          new Promise((_, reject) => window.setTimeout(() => reject(new Error(`Message ${id} took longer than ${timeout}ms to get a result`)), timeout))
        ] : []
      ]);
    };
    this.roomId = roomId;
    this.targetOrigin = origin;
    window.addEventListener("message", this.handleMessage);
    this.setMaxListeners(100);
  }
  destroy() {
    window.removeEventListener("message", this.handleMessage);
  }
};
var MessageBus_default = MessageBus;

// node_modules/@owlbear-rodeo/sdk/lib/api/NotificationApi.js
var __awaiter3 = function(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function(resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var NotificationApi = class {
  constructor(messageBus2) {
    this.messageBus = messageBus2;
  }
  show(message, variant) {
    return __awaiter3(this, void 0, void 0, function* () {
      const { id } = yield this.messageBus.sendAsync("OBR_NOTIFICATION_SHOW", { message, variant });
      return id;
    });
  }
  close(id) {
    return __awaiter3(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_NOTIFICATION_CLOSE", { id });
    });
  }
};
var NotificationApi_default = NotificationApi;

// node_modules/@owlbear-rodeo/sdk/lib/api/scene/SceneFogApi.js
var __awaiter4 = function(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function(resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var SceneFogApi = class {
  constructor(messageBus2) {
    this.messageBus = messageBus2;
  }
  getColor() {
    return __awaiter4(this, void 0, void 0, function* () {
      const { color } = yield this.messageBus.sendAsync("OBR_SCENE_FOG_GET_COLOR", {});
      return color;
    });
  }
  setColor(color) {
    return __awaiter4(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_SCENE_FOG_SET_COLOR", { color });
    });
  }
  getStrokeWidth() {
    return __awaiter4(this, void 0, void 0, function* () {
      const { strokeWidth } = yield this.messageBus.sendAsync("OBR_SCENE_FOG_GET_STROKE_WIDTH", {});
      return strokeWidth;
    });
  }
  setStrokeWidth(strokeWidth) {
    return __awaiter4(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_SCENE_FOG_SET_STROKE_WIDTH", {
        strokeWidth
      });
    });
  }
  getFilled() {
    return __awaiter4(this, void 0, void 0, function* () {
      const { filled } = yield this.messageBus.sendAsync("OBR_SCENE_FOG_GET_FILLED", {});
      return filled;
    });
  }
  setFilled(filled) {
    return __awaiter4(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_SCENE_FOG_SET_FILLED", { filled });
    });
  }
  onChange(callback) {
    const handleChange = (data) => {
      callback(data.fog);
    };
    this.messageBus.send("OBR_SCENE_FOG_SUBSCRIBE", {});
    this.messageBus.on("OBR_SCENE_FOG_EVENT_CHANGE", handleChange);
    return () => {
      this.messageBus.send("OBR_SCENE_FOG_UNSUBSCRIBE", {});
      this.messageBus.off("OBR_SCENE_FOG_EVENT_CHANGE", handleChange);
    };
  }
};
var SceneFogApi_default = SceneFogApi;

// node_modules/@owlbear-rodeo/sdk/lib/api/scene/SceneGridApi.js
var __awaiter5 = function(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function(resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var SceneGridApi = class {
  constructor(messageBus2) {
    this.messageBus = messageBus2;
  }
  getDpi() {
    return __awaiter5(this, void 0, void 0, function* () {
      const { dpi } = yield this.messageBus.sendAsync("OBR_SCENE_GRID_GET_DPI", {});
      return dpi;
    });
  }
  getScale() {
    return __awaiter5(this, void 0, void 0, function* () {
      const scale = yield this.messageBus.sendAsync("OBR_SCENE_GRID_GET_SCALE", {});
      return scale;
    });
  }
  setScale(scale) {
    return __awaiter5(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_SCENE_GRID_SET_SCALE", { scale });
    });
  }
  getColor() {
    return __awaiter5(this, void 0, void 0, function* () {
      const { color } = yield this.messageBus.sendAsync("OBR_SCENE_GRID_GET_COLOR", {});
      return color;
    });
  }
  setColor(color) {
    return __awaiter5(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_SCENE_GRID_SET_COLOR", { color });
    });
  }
  getOpacity() {
    return __awaiter5(this, void 0, void 0, function* () {
      const { opacity } = yield this.messageBus.sendAsync("OBR_SCENE_GRID_GET_OPACITY", {});
      return opacity;
    });
  }
  setOpacity(opacity) {
    return __awaiter5(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_SCENE_GRID_SET_OPACITY", { opacity });
    });
  }
  getType() {
    return __awaiter5(this, void 0, void 0, function* () {
      const { type } = yield this.messageBus.sendAsync("OBR_SCENE_GRID_GET_TYPE", {});
      return type;
    });
  }
  setType(type) {
    return __awaiter5(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_SCENE_GRID_SET_TYPE", { type });
    });
  }
  getLineType() {
    return __awaiter5(this, void 0, void 0, function* () {
      const { lineType } = yield this.messageBus.sendAsync("OBR_SCENE_GRID_GET_LINE_TYPE", {});
      return lineType;
    });
  }
  setLineType(lineType) {
    return __awaiter5(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_SCENE_GRID_SET_LINE_TYPE", {
        lineType
      });
    });
  }
  getMeasurement() {
    return __awaiter5(this, void 0, void 0, function* () {
      const { measurement } = yield this.messageBus.sendAsync("OBR_SCENE_GRID_GET_MEASUREMENT", {});
      return measurement;
    });
  }
  setMeasurement(measurement) {
    return __awaiter5(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_SCENE_GRID_SET_MEASUREMENT", {
        measurement
      });
    });
  }
  getLineWidth() {
    return __awaiter5(this, void 0, void 0, function* () {
      const { lineWidth } = yield this.messageBus.sendAsync("OBR_SCENE_GRID_GET_LINE_WIDTH", {});
      return lineWidth;
    });
  }
  setLineWidth(lineWidth) {
    return __awaiter5(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_SCENE_GRID_SET_LINE_WIDTH", {
        lineWidth
      });
    });
  }
  snapPosition(position, snappingSensitivity, useCorners, useCenter) {
    return __awaiter5(this, void 0, void 0, function* () {
      const { position: snapped } = yield this.messageBus.sendAsync("OBR_SCENE_GRID_SNAP_POSITION", {
        position,
        snappingSensitivity,
        useCorners,
        useCenter
      });
      return snapped;
    });
  }
  getDistance(from, to) {
    return __awaiter5(this, void 0, void 0, function* () {
      const { distance } = yield this.messageBus.sendAsync("OBR_SCENE_GRID_GET_DISTANCE", { from, to });
      return distance;
    });
  }
  onChange(callback) {
    const handleChange = (data) => {
      callback(data.grid);
    };
    this.messageBus.send("OBR_SCENE_GRID_SUBSCRIBE", {});
    this.messageBus.on("OBR_SCENE_GRID_EVENT_CHANGE", handleChange);
    return () => {
      this.messageBus.send("OBR_SCENE_GRID_UNSUBSCRIBE", {});
      this.messageBus.off("OBR_SCENE_GRID_EVENT_CHANGE", handleChange);
    };
  }
};
var SceneGridApi_default = SceneGridApi;

// node_modules/@owlbear-rodeo/sdk/lib/api/scene/SceneHistoryApi.js
var __awaiter6 = function(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function(resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var SceneHistoryApi = class {
  constructor(messageBus2) {
    this.messageBus = messageBus2;
  }
  undo() {
    return __awaiter6(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_SCENE_HISTORY_UNDO", {});
    });
  }
  redo() {
    return __awaiter6(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_SCENE_HISTORY_REDO", {});
    });
  }
  canUndo() {
    return __awaiter6(this, void 0, void 0, function* () {
      const { canUndo } = yield this.messageBus.sendAsync("OBR_SCENE_HISTORY_CAN_UNDO", {});
      return canUndo;
    });
  }
  canRedo() {
    return __awaiter6(this, void 0, void 0, function* () {
      const { canRedo } = yield this.messageBus.sendAsync("OBR_SCENE_HISTORY_CAN_REDO", {});
      return canRedo;
    });
  }
};
var SceneHistoryApi_default = SceneHistoryApi;

// node_modules/immer/dist/immer.mjs
var NOTHING = /* @__PURE__ */ Symbol.for("immer-nothing");
var DRAFTABLE = /* @__PURE__ */ Symbol.for("immer-draftable");
var DRAFT_STATE = /* @__PURE__ */ Symbol.for("immer-state");
var errors = true ? [
  // All error codes, starting by 0:
  function(plugin) {
    return `The plugin for '${plugin}' has not been loaded into Immer. To enable the plugin, import and call \`enable${plugin}()\` when initializing your application.`;
  },
  function(thing) {
    return `produce can only be called on things that are draftable: plain objects, arrays, Map, Set or classes that are marked with '[immerable]: true'. Got '${thing}'`;
  },
  "This object has been frozen and should not be mutated",
  function(data) {
    return "Cannot use a proxy that has been revoked. Did you pass an object from inside an immer function to an async process? " + data;
  },
  "An immer producer returned a new value *and* modified its draft. Either return a new value *or* modify the draft.",
  "Immer forbids circular references",
  "The first or second argument to `produce` must be a function",
  "The third argument to `produce` must be a function or undefined",
  "First argument to `createDraft` must be a plain object, an array, or an immerable object",
  "First argument to `finishDraft` must be a draft returned by `createDraft`",
  function(thing) {
    return `'current' expects a draft, got: ${thing}`;
  },
  "Object.defineProperty() cannot be used on an Immer draft",
  "Object.setPrototypeOf() cannot be used on an Immer draft",
  "Immer only supports deleting array indices",
  "Immer only supports setting array indices and the 'length' property",
  function(thing) {
    return `'original' expects a draft, got: ${thing}`;
  }
  // Note: if more errors are added, the errorOffset in Patches.ts should be increased
  // See Patches.ts for additional errors
] : [];
function die(error, ...args) {
  if (true) {
    const e = errors[error];
    const msg = typeof e === "function" ? e.apply(null, args) : e;
    throw new Error(`[Immer] ${msg}`);
  }
  throw new Error(
    `[Immer] minified error nr: ${error}. Full error at: https://bit.ly/3cXEKWf`
  );
}
var getPrototypeOf = Object.getPrototypeOf;
function isDraft(value) {
  return !!value && !!value[DRAFT_STATE];
}
function isDraftable(value) {
  if (!value)
    return false;
  return isPlainObject(value) || Array.isArray(value) || !!value[DRAFTABLE] || !!value.constructor?.[DRAFTABLE] || isMap(value) || isSet(value);
}
var objectCtorString = Object.prototype.constructor.toString();
var cachedCtorStrings = /* @__PURE__ */ new WeakMap();
function isPlainObject(value) {
  if (!value || typeof value !== "object")
    return false;
  const proto = Object.getPrototypeOf(value);
  if (proto === null || proto === Object.prototype)
    return true;
  const Ctor = Object.hasOwnProperty.call(proto, "constructor") && proto.constructor;
  if (Ctor === Object)
    return true;
  if (typeof Ctor !== "function")
    return false;
  let ctorString = cachedCtorStrings.get(Ctor);
  if (ctorString === void 0) {
    ctorString = Function.toString.call(Ctor);
    cachedCtorStrings.set(Ctor, ctorString);
  }
  return ctorString === objectCtorString;
}
function each(obj, iter, strict = true) {
  if (getArchtype(obj) === 0) {
    const keys = strict ? Reflect.ownKeys(obj) : Object.keys(obj);
    keys.forEach((key) => {
      iter(key, obj[key], obj);
    });
  } else {
    obj.forEach((entry, index) => iter(index, entry, obj));
  }
}
function getArchtype(thing) {
  const state = thing[DRAFT_STATE];
  return state ? state.type_ : Array.isArray(thing) ? 1 : isMap(thing) ? 2 : isSet(thing) ? 3 : 0;
}
function has(thing, prop) {
  return getArchtype(thing) === 2 ? thing.has(prop) : Object.prototype.hasOwnProperty.call(thing, prop);
}
function get(thing, prop) {
  return getArchtype(thing) === 2 ? thing.get(prop) : thing[prop];
}
function set(thing, propOrOldValue, value) {
  const t = getArchtype(thing);
  if (t === 2)
    thing.set(propOrOldValue, value);
  else if (t === 3) {
    thing.add(value);
  } else
    thing[propOrOldValue] = value;
}
function is(x, y) {
  if (x === y) {
    return x !== 0 || 1 / x === 1 / y;
  } else {
    return x !== x && y !== y;
  }
}
function isMap(target) {
  return target instanceof Map;
}
function isSet(target) {
  return target instanceof Set;
}
function latest(state) {
  return state.copy_ || state.base_;
}
function shallowCopy(base, strict) {
  if (isMap(base)) {
    return new Map(base);
  }
  if (isSet(base)) {
    return new Set(base);
  }
  if (Array.isArray(base))
    return Array.prototype.slice.call(base);
  const isPlain = isPlainObject(base);
  if (strict === true || strict === "class_only" && !isPlain) {
    const descriptors = Object.getOwnPropertyDescriptors(base);
    delete descriptors[DRAFT_STATE];
    let keys = Reflect.ownKeys(descriptors);
    for (let i = 0; i < keys.length; i++) {
      const key = keys[i];
      const desc = descriptors[key];
      if (desc.writable === false) {
        desc.writable = true;
        desc.configurable = true;
      }
      if (desc.get || desc.set)
        descriptors[key] = {
          configurable: true,
          writable: true,
          // could live with !!desc.set as well here...
          enumerable: desc.enumerable,
          value: base[key]
        };
    }
    return Object.create(getPrototypeOf(base), descriptors);
  } else {
    const proto = getPrototypeOf(base);
    if (proto !== null && isPlain) {
      return { ...base };
    }
    const obj = Object.create(proto);
    return Object.assign(obj, base);
  }
}
function freeze(obj, deep = false) {
  if (isFrozen(obj) || isDraft(obj) || !isDraftable(obj))
    return obj;
  if (getArchtype(obj) > 1) {
    Object.defineProperties(obj, {
      set: dontMutateMethodOverride,
      add: dontMutateMethodOverride,
      clear: dontMutateMethodOverride,
      delete: dontMutateMethodOverride
    });
  }
  Object.freeze(obj);
  if (deep)
    Object.values(obj).forEach((value) => freeze(value, true));
  return obj;
}
function dontMutateFrozenCollections() {
  die(2);
}
var dontMutateMethodOverride = {
  value: dontMutateFrozenCollections
};
function isFrozen(obj) {
  if (obj === null || typeof obj !== "object")
    return true;
  return Object.isFrozen(obj);
}
var plugins = {};
function getPlugin(pluginKey) {
  const plugin = plugins[pluginKey];
  if (!plugin) {
    die(0, pluginKey);
  }
  return plugin;
}
function loadPlugin(pluginKey, implementation) {
  if (!plugins[pluginKey])
    plugins[pluginKey] = implementation;
}
var currentScope;
function getCurrentScope() {
  return currentScope;
}
function createScope(parent_, immer_) {
  return {
    drafts_: [],
    parent_,
    immer_,
    // Whenever the modified draft contains a draft from another scope, we
    // need to prevent auto-freezing so the unowned draft can be finalized.
    canAutoFreeze_: true,
    unfinalizedDrafts_: 0
  };
}
function usePatchesInScope(scope, patchListener) {
  if (patchListener) {
    getPlugin("Patches");
    scope.patches_ = [];
    scope.inversePatches_ = [];
    scope.patchListener_ = patchListener;
  }
}
function revokeScope(scope) {
  leaveScope(scope);
  scope.drafts_.forEach(revokeDraft);
  scope.drafts_ = null;
}
function leaveScope(scope) {
  if (scope === currentScope) {
    currentScope = scope.parent_;
  }
}
function enterScope(immer2) {
  return currentScope = createScope(currentScope, immer2);
}
function revokeDraft(draft) {
  const state = draft[DRAFT_STATE];
  if (state.type_ === 0 || state.type_ === 1)
    state.revoke_();
  else
    state.revoked_ = true;
}
function processResult(result, scope) {
  scope.unfinalizedDrafts_ = scope.drafts_.length;
  const baseDraft = scope.drafts_[0];
  const isReplaced = result !== void 0 && result !== baseDraft;
  if (isReplaced) {
    if (baseDraft[DRAFT_STATE].modified_) {
      revokeScope(scope);
      die(4);
    }
    if (isDraftable(result)) {
      result = finalize(scope, result);
      if (!scope.parent_)
        maybeFreeze(scope, result);
    }
    if (scope.patches_) {
      getPlugin("Patches").generateReplacementPatches_(
        baseDraft[DRAFT_STATE].base_,
        result,
        scope.patches_,
        scope.inversePatches_
      );
    }
  } else {
    result = finalize(scope, baseDraft, []);
  }
  revokeScope(scope);
  if (scope.patches_) {
    scope.patchListener_(scope.patches_, scope.inversePatches_);
  }
  return result !== NOTHING ? result : void 0;
}
function finalize(rootScope, value, path) {
  if (isFrozen(value))
    return value;
  const useStrictIteration = rootScope.immer_.shouldUseStrictIteration();
  const state = value[DRAFT_STATE];
  if (!state) {
    each(
      value,
      (key, childValue) => finalizeProperty(rootScope, state, value, key, childValue, path),
      useStrictIteration
    );
    return value;
  }
  if (state.scope_ !== rootScope)
    return value;
  if (!state.modified_) {
    maybeFreeze(rootScope, state.base_, true);
    return state.base_;
  }
  if (!state.finalized_) {
    state.finalized_ = true;
    state.scope_.unfinalizedDrafts_--;
    const result = state.copy_;
    let resultEach = result;
    let isSet2 = false;
    if (state.type_ === 3) {
      resultEach = new Set(result);
      result.clear();
      isSet2 = true;
    }
    each(
      resultEach,
      (key, childValue) => finalizeProperty(
        rootScope,
        state,
        result,
        key,
        childValue,
        path,
        isSet2
      ),
      useStrictIteration
    );
    maybeFreeze(rootScope, result, false);
    if (path && rootScope.patches_) {
      getPlugin("Patches").generatePatches_(
        state,
        path,
        rootScope.patches_,
        rootScope.inversePatches_
      );
    }
  }
  return state.copy_;
}
function finalizeProperty(rootScope, parentState, targetObject, prop, childValue, rootPath, targetIsSet) {
  if (childValue == null) {
    return;
  }
  if (typeof childValue !== "object" && !targetIsSet) {
    return;
  }
  const childIsFrozen = isFrozen(childValue);
  if (childIsFrozen && !targetIsSet) {
    return;
  }
  if (childValue === targetObject)
    die(5);
  if (isDraft(childValue)) {
    const path = rootPath && parentState && parentState.type_ !== 3 && // Set objects are atomic since they have no keys.
    !has(parentState.assigned_, prop) ? rootPath.concat(prop) : void 0;
    const res = finalize(rootScope, childValue, path);
    set(targetObject, prop, res);
    if (isDraft(res)) {
      rootScope.canAutoFreeze_ = false;
    } else
      return;
  } else if (targetIsSet) {
    targetObject.add(childValue);
  }
  if (isDraftable(childValue) && !childIsFrozen) {
    if (!rootScope.immer_.autoFreeze_ && rootScope.unfinalizedDrafts_ < 1) {
      return;
    }
    if (parentState && parentState.base_ && parentState.base_[prop] === childValue && childIsFrozen) {
      return;
    }
    finalize(rootScope, childValue);
    if ((!parentState || !parentState.scope_.parent_) && typeof prop !== "symbol" && (isMap(targetObject) ? targetObject.has(prop) : Object.prototype.propertyIsEnumerable.call(targetObject, prop)))
      maybeFreeze(rootScope, childValue);
  }
}
function maybeFreeze(scope, value, deep = false) {
  if (!scope.parent_ && scope.immer_.autoFreeze_ && scope.canAutoFreeze_) {
    freeze(value, deep);
  }
}
function createProxyProxy(base, parent) {
  const isArray = Array.isArray(base);
  const state = {
    type_: isArray ? 1 : 0,
    // Track which produce call this is associated with.
    scope_: parent ? parent.scope_ : getCurrentScope(),
    // True for both shallow and deep changes.
    modified_: false,
    // Used during finalization.
    finalized_: false,
    // Track which properties have been assigned (true) or deleted (false).
    assigned_: {},
    // The parent draft state.
    parent_: parent,
    // The base state.
    base_: base,
    // The base proxy.
    draft_: null,
    // set below
    // The base copy with any updated values.
    copy_: null,
    // Called by the `produce` function.
    revoke_: null,
    isManual_: false
  };
  let target = state;
  let traps = objectTraps;
  if (isArray) {
    target = [state];
    traps = arrayTraps;
  }
  const { revoke, proxy } = Proxy.revocable(target, traps);
  state.draft_ = proxy;
  state.revoke_ = revoke;
  return proxy;
}
var objectTraps = {
  get(state, prop) {
    if (prop === DRAFT_STATE)
      return state;
    const source = latest(state);
    if (!has(source, prop)) {
      return readPropFromProto(state, source, prop);
    }
    const value = source[prop];
    if (state.finalized_ || !isDraftable(value)) {
      return value;
    }
    if (value === peek(state.base_, prop)) {
      prepareCopy(state);
      return state.copy_[prop] = createProxy(value, state);
    }
    return value;
  },
  has(state, prop) {
    return prop in latest(state);
  },
  ownKeys(state) {
    return Reflect.ownKeys(latest(state));
  },
  set(state, prop, value) {
    const desc = getDescriptorFromProto(latest(state), prop);
    if (desc?.set) {
      desc.set.call(state.draft_, value);
      return true;
    }
    if (!state.modified_) {
      const current22 = peek(latest(state), prop);
      const currentState = current22?.[DRAFT_STATE];
      if (currentState && currentState.base_ === value) {
        state.copy_[prop] = value;
        state.assigned_[prop] = false;
        return true;
      }
      if (is(value, current22) && (value !== void 0 || has(state.base_, prop)))
        return true;
      prepareCopy(state);
      markChanged(state);
    }
    if (state.copy_[prop] === value && // special case: handle new props with value 'undefined'
    (value !== void 0 || prop in state.copy_) || // special case: NaN
    Number.isNaN(value) && Number.isNaN(state.copy_[prop]))
      return true;
    state.copy_[prop] = value;
    state.assigned_[prop] = true;
    return true;
  },
  deleteProperty(state, prop) {
    if (peek(state.base_, prop) !== void 0 || prop in state.base_) {
      state.assigned_[prop] = false;
      prepareCopy(state);
      markChanged(state);
    } else {
      delete state.assigned_[prop];
    }
    if (state.copy_) {
      delete state.copy_[prop];
    }
    return true;
  },
  // Note: We never coerce `desc.value` into an Immer draft, because we can't make
  // the same guarantee in ES5 mode.
  getOwnPropertyDescriptor(state, prop) {
    const owner = latest(state);
    const desc = Reflect.getOwnPropertyDescriptor(owner, prop);
    if (!desc)
      return desc;
    return {
      writable: true,
      configurable: state.type_ !== 1 || prop !== "length",
      enumerable: desc.enumerable,
      value: owner[prop]
    };
  },
  defineProperty() {
    die(11);
  },
  getPrototypeOf(state) {
    return getPrototypeOf(state.base_);
  },
  setPrototypeOf() {
    die(12);
  }
};
var arrayTraps = {};
each(objectTraps, (key, fn) => {
  arrayTraps[key] = function() {
    arguments[0] = arguments[0][0];
    return fn.apply(this, arguments);
  };
});
arrayTraps.deleteProperty = function(state, prop) {
  if (isNaN(parseInt(prop)))
    die(13);
  return arrayTraps.set.call(this, state, prop, void 0);
};
arrayTraps.set = function(state, prop, value) {
  if (prop !== "length" && isNaN(parseInt(prop)))
    die(14);
  return objectTraps.set.call(this, state[0], prop, value, state[0]);
};
function peek(draft, prop) {
  const state = draft[DRAFT_STATE];
  const source = state ? latest(state) : draft;
  return source[prop];
}
function readPropFromProto(state, source, prop) {
  const desc = getDescriptorFromProto(source, prop);
  return desc ? `value` in desc ? desc.value : (
    // This is a very special case, if the prop is a getter defined by the
    // prototype, we should invoke it with the draft as context!
    desc.get?.call(state.draft_)
  ) : void 0;
}
function getDescriptorFromProto(source, prop) {
  if (!(prop in source))
    return void 0;
  let proto = getPrototypeOf(source);
  while (proto) {
    const desc = Object.getOwnPropertyDescriptor(proto, prop);
    if (desc)
      return desc;
    proto = getPrototypeOf(proto);
  }
  return void 0;
}
function markChanged(state) {
  if (!state.modified_) {
    state.modified_ = true;
    if (state.parent_) {
      markChanged(state.parent_);
    }
  }
}
function prepareCopy(state) {
  if (!state.copy_) {
    state.copy_ = shallowCopy(
      state.base_,
      state.scope_.immer_.useStrictShallowCopy_
    );
  }
}
var Immer2 = class {
  constructor(config) {
    this.autoFreeze_ = true;
    this.useStrictShallowCopy_ = false;
    this.useStrictIteration_ = true;
    this.produce = (base, recipe, patchListener) => {
      if (typeof base === "function" && typeof recipe !== "function") {
        const defaultBase = recipe;
        recipe = base;
        const self = this;
        return function curriedProduce(base2 = defaultBase, ...args) {
          return self.produce(base2, (draft) => recipe.call(this, draft, ...args));
        };
      }
      if (typeof recipe !== "function")
        die(6);
      if (patchListener !== void 0 && typeof patchListener !== "function")
        die(7);
      let result;
      if (isDraftable(base)) {
        const scope = enterScope(this);
        const proxy = createProxy(base, void 0);
        let hasError = true;
        try {
          result = recipe(proxy);
          hasError = false;
        } finally {
          if (hasError)
            revokeScope(scope);
          else
            leaveScope(scope);
        }
        usePatchesInScope(scope, patchListener);
        return processResult(result, scope);
      } else if (!base || typeof base !== "object") {
        result = recipe(base);
        if (result === void 0)
          result = base;
        if (result === NOTHING)
          result = void 0;
        if (this.autoFreeze_)
          freeze(result, true);
        if (patchListener) {
          const p = [];
          const ip = [];
          getPlugin("Patches").generateReplacementPatches_(base, result, p, ip);
          patchListener(p, ip);
        }
        return result;
      } else
        die(1, base);
    };
    this.produceWithPatches = (base, recipe) => {
      if (typeof base === "function") {
        return (state, ...args) => this.produceWithPatches(state, (draft) => base(draft, ...args));
      }
      let patches, inversePatches;
      const result = this.produce(base, recipe, (p, ip) => {
        patches = p;
        inversePatches = ip;
      });
      return [result, patches, inversePatches];
    };
    if (typeof config?.autoFreeze === "boolean")
      this.setAutoFreeze(config.autoFreeze);
    if (typeof config?.useStrictShallowCopy === "boolean")
      this.setUseStrictShallowCopy(config.useStrictShallowCopy);
    if (typeof config?.useStrictIteration === "boolean")
      this.setUseStrictIteration(config.useStrictIteration);
  }
  createDraft(base) {
    if (!isDraftable(base))
      die(8);
    if (isDraft(base))
      base = current(base);
    const scope = enterScope(this);
    const proxy = createProxy(base, void 0);
    proxy[DRAFT_STATE].isManual_ = true;
    leaveScope(scope);
    return proxy;
  }
  finishDraft(draft, patchListener) {
    const state = draft && draft[DRAFT_STATE];
    if (!state || !state.isManual_)
      die(9);
    const { scope_: scope } = state;
    usePatchesInScope(scope, patchListener);
    return processResult(void 0, scope);
  }
  /**
   * Pass true to automatically freeze all copies created by Immer.
   *
   * By default, auto-freezing is enabled.
   */
  setAutoFreeze(value) {
    this.autoFreeze_ = value;
  }
  /**
   * Pass true to enable strict shallow copy.
   *
   * By default, immer does not copy the object descriptors such as getter, setter and non-enumrable properties.
   */
  setUseStrictShallowCopy(value) {
    this.useStrictShallowCopy_ = value;
  }
  /**
   * Pass false to use faster iteration that skips non-enumerable properties
   * but still handles symbols for compatibility.
   *
   * By default, strict iteration is enabled (includes all own properties).
   */
  setUseStrictIteration(value) {
    this.useStrictIteration_ = value;
  }
  shouldUseStrictIteration() {
    return this.useStrictIteration_;
  }
  applyPatches(base, patches) {
    let i;
    for (i = patches.length - 1; i >= 0; i--) {
      const patch = patches[i];
      if (patch.path.length === 0 && patch.op === "replace") {
        base = patch.value;
        break;
      }
    }
    if (i > -1) {
      patches = patches.slice(i + 1);
    }
    const applyPatchesImpl = getPlugin("Patches").applyPatches_;
    if (isDraft(base)) {
      return applyPatchesImpl(base, patches);
    }
    return this.produce(
      base,
      (draft) => applyPatchesImpl(draft, patches)
    );
  }
};
function createProxy(value, parent) {
  const draft = isMap(value) ? getPlugin("MapSet").proxyMap_(value, parent) : isSet(value) ? getPlugin("MapSet").proxySet_(value, parent) : createProxyProxy(value, parent);
  const scope = parent ? parent.scope_ : getCurrentScope();
  scope.drafts_.push(draft);
  return draft;
}
function current(value) {
  if (!isDraft(value))
    die(10, value);
  return currentImpl(value);
}
function currentImpl(value) {
  if (!isDraftable(value) || isFrozen(value))
    return value;
  const state = value[DRAFT_STATE];
  let copy;
  let strict = true;
  if (state) {
    if (!state.modified_)
      return state.base_;
    state.finalized_ = true;
    copy = shallowCopy(value, state.scope_.immer_.useStrictShallowCopy_);
    strict = state.scope_.immer_.shouldUseStrictIteration();
  } else {
    copy = shallowCopy(value, true);
  }
  each(
    copy,
    (key, childValue) => {
      set(copy, key, currentImpl(childValue));
    },
    strict
  );
  if (state) {
    state.finalized_ = false;
  }
  return copy;
}
function enablePatches() {
  const errorOffset = 16;
  if (true) {
    errors.push(
      'Sets cannot have "replace" patches.',
      function(op) {
        return "Unsupported patch operation: " + op;
      },
      function(path) {
        return "Cannot apply patch, path doesn't resolve: " + path;
      },
      "Patching reserved attributes like __proto__, prototype and constructor is not allowed"
    );
  }
  const REPLACE = "replace";
  const ADD = "add";
  const REMOVE = "remove";
  function generatePatches_(state, basePath, patches, inversePatches) {
    switch (state.type_) {
      case 0:
      case 2:
        return generatePatchesFromAssigned(
          state,
          basePath,
          patches,
          inversePatches
        );
      case 1:
        return generateArrayPatches(state, basePath, patches, inversePatches);
      case 3:
        return generateSetPatches(
          state,
          basePath,
          patches,
          inversePatches
        );
    }
  }
  function generateArrayPatches(state, basePath, patches, inversePatches) {
    let { base_, assigned_ } = state;
    let copy_ = state.copy_;
    if (copy_.length < base_.length) {
      ;
      [base_, copy_] = [copy_, base_];
      [patches, inversePatches] = [inversePatches, patches];
    }
    for (let i = 0; i < base_.length; i++) {
      if (assigned_[i] && copy_[i] !== base_[i]) {
        const path = basePath.concat([i]);
        patches.push({
          op: REPLACE,
          path,
          // Need to maybe clone it, as it can in fact be the original value
          // due to the base/copy inversion at the start of this function
          value: clonePatchValueIfNeeded(copy_[i])
        });
        inversePatches.push({
          op: REPLACE,
          path,
          value: clonePatchValueIfNeeded(base_[i])
        });
      }
    }
    for (let i = base_.length; i < copy_.length; i++) {
      const path = basePath.concat([i]);
      patches.push({
        op: ADD,
        path,
        // Need to maybe clone it, as it can in fact be the original value
        // due to the base/copy inversion at the start of this function
        value: clonePatchValueIfNeeded(copy_[i])
      });
    }
    for (let i = copy_.length - 1; base_.length <= i; --i) {
      const path = basePath.concat([i]);
      inversePatches.push({
        op: REMOVE,
        path
      });
    }
  }
  function generatePatchesFromAssigned(state, basePath, patches, inversePatches) {
    const { base_, copy_ } = state;
    each(state.assigned_, (key, assignedValue) => {
      const origValue = get(base_, key);
      const value = get(copy_, key);
      const op = !assignedValue ? REMOVE : has(base_, key) ? REPLACE : ADD;
      if (origValue === value && op === REPLACE)
        return;
      const path = basePath.concat(key);
      patches.push(op === REMOVE ? { op, path } : { op, path, value });
      inversePatches.push(
        op === ADD ? { op: REMOVE, path } : op === REMOVE ? { op: ADD, path, value: clonePatchValueIfNeeded(origValue) } : { op: REPLACE, path, value: clonePatchValueIfNeeded(origValue) }
      );
    });
  }
  function generateSetPatches(state, basePath, patches, inversePatches) {
    let { base_, copy_ } = state;
    let i = 0;
    base_.forEach((value) => {
      if (!copy_.has(value)) {
        const path = basePath.concat([i]);
        patches.push({
          op: REMOVE,
          path,
          value
        });
        inversePatches.unshift({
          op: ADD,
          path,
          value
        });
      }
      i++;
    });
    i = 0;
    copy_.forEach((value) => {
      if (!base_.has(value)) {
        const path = basePath.concat([i]);
        patches.push({
          op: ADD,
          path,
          value
        });
        inversePatches.unshift({
          op: REMOVE,
          path,
          value
        });
      }
      i++;
    });
  }
  function generateReplacementPatches_(baseValue, replacement, patches, inversePatches) {
    patches.push({
      op: REPLACE,
      path: [],
      value: replacement === NOTHING ? void 0 : replacement
    });
    inversePatches.push({
      op: REPLACE,
      path: [],
      value: baseValue
    });
  }
  function applyPatches_(draft, patches) {
    patches.forEach((patch) => {
      const { path, op } = patch;
      let base = draft;
      for (let i = 0; i < path.length - 1; i++) {
        const parentType = getArchtype(base);
        let p = path[i];
        if (typeof p !== "string" && typeof p !== "number") {
          p = "" + p;
        }
        if ((parentType === 0 || parentType === 1) && (p === "__proto__" || p === "constructor"))
          die(errorOffset + 3);
        if (typeof base === "function" && p === "prototype")
          die(errorOffset + 3);
        base = get(base, p);
        if (typeof base !== "object")
          die(errorOffset + 2, path.join("/"));
      }
      const type = getArchtype(base);
      const value = deepClonePatchValue(patch.value);
      const key = path[path.length - 1];
      switch (op) {
        case REPLACE:
          switch (type) {
            case 2:
              return base.set(key, value);
            case 3:
              die(errorOffset);
            default:
              return base[key] = value;
          }
        case ADD:
          switch (type) {
            case 1:
              return key === "-" ? base.push(value) : base.splice(key, 0, value);
            case 2:
              return base.set(key, value);
            case 3:
              return base.add(value);
            default:
              return base[key] = value;
          }
        case REMOVE:
          switch (type) {
            case 1:
              return base.splice(key, 1);
            case 2:
              return base.delete(key);
            case 3:
              return base.delete(patch.value);
            default:
              return delete base[key];
          }
        default:
          die(errorOffset + 1, op);
      }
    });
    return draft;
  }
  function deepClonePatchValue(obj) {
    if (!isDraftable(obj))
      return obj;
    if (Array.isArray(obj))
      return obj.map(deepClonePatchValue);
    if (isMap(obj))
      return new Map(
        Array.from(obj.entries()).map(([k, v]) => [k, deepClonePatchValue(v)])
      );
    if (isSet(obj))
      return new Set(Array.from(obj).map(deepClonePatchValue));
    const cloned = Object.create(getPrototypeOf(obj));
    for (const key in obj)
      cloned[key] = deepClonePatchValue(obj[key]);
    if (has(obj, DRAFTABLE))
      cloned[DRAFTABLE] = obj[DRAFTABLE];
    return cloned;
  }
  function clonePatchValueIfNeeded(obj) {
    if (isDraft(obj)) {
      return deepClonePatchValue(obj);
    } else
      return obj;
  }
  loadPlugin("Patches", {
    applyPatches_,
    generatePatches_,
    generateReplacementPatches_
  });
}
var immer = new Immer2();
var produce = immer.produce;
var produceWithPatches = /* @__PURE__ */ immer.produceWithPatches.bind(
  immer
);

// node_modules/@owlbear-rodeo/sdk/lib/api/scene/SceneItemsApi.js
var __awaiter7 = function(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function(resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
enablePatches();
var SceneItemsApi = class {
  constructor(messageBus2) {
    this.messageBus = messageBus2;
  }
  getItems(filter) {
    return __awaiter7(this, void 0, void 0, function* () {
      if (Array.isArray(filter)) {
        const { items } = yield this.messageBus.sendAsync("OBR_SCENE_ITEMS_GET_ITEMS", { ids: filter });
        return items;
      } else if (filter) {
        const { items } = yield this.messageBus.sendAsync("OBR_SCENE_ITEMS_GET_ALL_ITEMS", {});
        return items.filter(filter);
      } else {
        const { items } = yield this.messageBus.sendAsync("OBR_SCENE_ITEMS_GET_ALL_ITEMS", {});
        return items;
      }
    });
  }
  isItemArray(value) {
    return Array.isArray(value) && value.every((item) => typeof item !== "string");
  }
  updateItems(filterOrItems, update) {
    return __awaiter7(this, void 0, void 0, function* () {
      let items;
      if (this.isItemArray(filterOrItems)) {
        items = filterOrItems;
      } else {
        items = yield this.getItems(filterOrItems);
      }
      const [nextState, patches] = produceWithPatches(items, update);
      const nextUpdates = nextState.map((item) => ({
        id: item.id,
        type: item.type
      }));
      for (const patch of patches) {
        const [index, key] = patch.path;
        if (typeof index === "number" && typeof key === "string") {
          nextUpdates[index][key] = nextState[index][key];
        }
      }
      const updates = nextUpdates.filter(
        // Ensure that there are updates besides the default ID and type
        (update2) => Object.keys(update2).length > 2
      );
      if (updates.length === 0) {
        return;
      }
      yield this.messageBus.sendAsync("OBR_SCENE_ITEMS_UPDATE_ITEMS", {
        updates
      });
    });
  }
  addItems(items) {
    return __awaiter7(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_SCENE_ITEMS_ADD_ITEMS", {
        items
      });
    });
  }
  deleteItems(ids) {
    return __awaiter7(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_SCENE_ITEMS_DELETE_ITEMS", {
        ids
      });
    });
  }
  getItemAttachments(ids) {
    return __awaiter7(this, void 0, void 0, function* () {
      const { items } = yield this.messageBus.sendAsync("OBR_SCENE_ITEMS_GET_ITEM_ATTACHMENTS", { ids });
      return items;
    });
  }
  getItemBounds(ids) {
    return __awaiter7(this, void 0, void 0, function* () {
      const { bounds } = yield this.messageBus.sendAsync("OBR_SCENE_ITEMS_GET_ITEM_BOUNDS", { ids });
      return bounds;
    });
  }
  onChange(callback) {
    const handleChange = (data) => {
      callback(data.items);
    };
    this.messageBus.send("OBR_SCENE_ITEMS_SUBSCRIBE", {});
    this.messageBus.on("OBR_SCENE_ITEMS_EVENT_CHANGE", handleChange);
    return () => {
      this.messageBus.send("OBR_SCENE_ITEMS_UNSUBSCRIBE", {});
      this.messageBus.off("OBR_SCENE_ITEMS_EVENT_CHANGE", handleChange);
    };
  }
};
var SceneItemsApi_default = SceneItemsApi;

// node_modules/@owlbear-rodeo/sdk/lib/api/scene/SceneLocalApi.js
var __awaiter8 = function(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function(resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
enablePatches();
var SceneLocalApi = class {
  constructor(messageBus2) {
    this.messageBus = messageBus2;
  }
  getItems(filter) {
    return __awaiter8(this, void 0, void 0, function* () {
      if (Array.isArray(filter)) {
        const { items } = yield this.messageBus.sendAsync("OBR_SCENE_LOCAL_GET_ITEMS", { ids: filter });
        return items;
      } else if (filter) {
        const { items } = yield this.messageBus.sendAsync("OBR_SCENE_LOCAL_GET_ALL_ITEMS", {});
        return items.filter(filter);
      } else {
        const { items } = yield this.messageBus.sendAsync("OBR_SCENE_LOCAL_GET_ALL_ITEMS", {});
        return items;
      }
    });
  }
  isItemArray(value) {
    return Array.isArray(value) && value.every((item) => typeof item !== "string");
  }
  updateItems(filterOrItems, update, fastUpdate) {
    return __awaiter8(this, void 0, void 0, function* () {
      let items;
      if (this.isItemArray(filterOrItems)) {
        items = filterOrItems;
      } else {
        items = yield this.getItems(filterOrItems);
      }
      const [nextState, patches] = produceWithPatches(items, update);
      const nextUpdates = nextState.map((item) => ({
        id: item.id,
        type: item.type
      }));
      for (const patch of patches) {
        const [index, key] = patch.path;
        if (typeof index === "number" && typeof key === "string") {
          nextUpdates[index][key] = nextState[index][key];
        }
      }
      const updates = nextUpdates.filter(
        // Ensure that there are updates besides the default ID and type
        (update2) => Object.keys(update2).length > 2
      );
      if (updates.length === 0) {
        return;
      }
      yield this.messageBus.sendAsync("OBR_SCENE_LOCAL_UPDATE_ITEMS", {
        updates,
        fastUpdate
      });
    });
  }
  addItems(items) {
    return __awaiter8(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_SCENE_LOCAL_ADD_ITEMS", {
        items
      });
    });
  }
  deleteItems(ids) {
    return __awaiter8(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_SCENE_LOCAL_DELETE_ITEMS", {
        ids
      });
    });
  }
  getItemAttachments(ids) {
    return __awaiter8(this, void 0, void 0, function* () {
      const { items } = yield this.messageBus.sendAsync("OBR_SCENE_LOCAL_GET_ITEM_ATTACHMENTS", { ids });
      return items;
    });
  }
  getItemBounds(ids) {
    return __awaiter8(this, void 0, void 0, function* () {
      const { bounds } = yield this.messageBus.sendAsync("OBR_SCENE_LOCAL_GET_ITEM_BOUNDS", { ids });
      return bounds;
    });
  }
  onChange(callback) {
    const handleChange = (data) => {
      callback(data.items);
    };
    this.messageBus.send("OBR_SCENE_LOCAL_SUBSCRIBE", {});
    this.messageBus.on("OBR_SCENE_LOCAL_EVENT_CHANGE", handleChange);
    return () => {
      this.messageBus.send("OBR_SCENE_LOCAL_UNSUBSCRIBE", {});
      this.messageBus.off("OBR_SCENE_LOCAL_EVENT_CHANGE", handleChange);
    };
  }
};
var SceneLocalApi_default = SceneLocalApi;

// node_modules/@owlbear-rodeo/sdk/lib/api/scene/SceneApi.js
var __awaiter9 = function(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function(resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var SceneApi = class {
  constructor(messageBus2) {
    this.messageBus = messageBus2;
    this.grid = new SceneGridApi_default(messageBus2);
    this.fog = new SceneFogApi_default(messageBus2);
    this.history = new SceneHistoryApi_default(messageBus2);
    this.items = new SceneItemsApi_default(messageBus2);
    this.local = new SceneLocalApi_default(messageBus2);
  }
  isReady() {
    return __awaiter9(this, void 0, void 0, function* () {
      const { ready } = yield this.messageBus.sendAsync("OBR_SCENE_IS_READY", {});
      return ready;
    });
  }
  onReadyChange(callback) {
    const handleChange = (data) => {
      callback(data.ready);
    };
    this.messageBus.send("OBR_SCENE_READY_SUBSCRIBE", {});
    this.messageBus.on("OBR_SCENE_EVENT_READY_CHANGE", handleChange);
    return () => {
      this.messageBus.send("OBR_SCENE_READY_UNSUBSCRIBE", {});
      this.messageBus.off("OBR_SCENE_EVENT_READY_CHANGE", handleChange);
    };
  }
  getMetadata() {
    return __awaiter9(this, void 0, void 0, function* () {
      const { metadata } = yield this.messageBus.sendAsync("OBR_SCENE_GET_METADATA", {});
      return metadata;
    });
  }
  setMetadata(update) {
    return __awaiter9(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_SCENE_SET_METADATA", { update });
    });
  }
  onMetadataChange(callback) {
    const handleChange = (data) => {
      callback(data.metadata);
    };
    this.messageBus.send("OBR_SCENE_METADATA_SUBSCRIBE", {});
    this.messageBus.on("OBR_SCENE_METADATA_EVENT_CHANGE", handleChange);
    return () => {
      this.messageBus.send("OBR_SCENE_METADATA_UNSUBSCRIBE", {});
      this.messageBus.off("OBR_SCENE_METADATA_EVENT_CHANGE", handleChange);
    };
  }
};
var SceneApi_default = SceneApi;

// node_modules/@owlbear-rodeo/sdk/lib/common/normalize.js
function normalizeUrl(url) {
  return url.startsWith("http") ? url : `${window.location.origin}${url}`;
}
function normalizeIconPaths(icons) {
  return icons.map((base) => Object.assign(Object.assign({}, base), { icon: normalizeUrl(base.icon) }));
}
function normalizeUrlObject(urlObject) {
  return Object.assign(Object.assign({}, urlObject), { url: normalizeUrl(urlObject.url) });
}

// node_modules/@owlbear-rodeo/sdk/lib/api/ContextMenuApi.js
var __awaiter10 = function(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function(resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var ContextMenuApi = class {
  constructor(messageBus2) {
    this.contextMenus = {};
    this.handleClick = (event) => {
      var _a;
      const menu = this.contextMenus[event.id];
      if (menu) {
        (_a = menu.onClick) === null || _a === void 0 ? void 0 : _a.call(menu, event.context, event.elementId);
      }
    };
    this.messageBus = messageBus2;
    messageBus2.on("OBR_CONTEXT_MENU_EVENT_CLICK", this.handleClick);
  }
  create(contextMenu) {
    return __awaiter10(this, void 0, void 0, function* () {
      this.messageBus.sendAsync("OBR_CONTEXT_MENU_CREATE", {
        id: contextMenu.id,
        shortcut: contextMenu.shortcut,
        icons: normalizeIconPaths(contextMenu.icons),
        embed: contextMenu.embed && normalizeUrlObject(contextMenu.embed)
      });
      this.contextMenus[contextMenu.id] = contextMenu;
    });
  }
  remove(id) {
    return __awaiter10(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_CONTEXT_MENU_REMOVE", { id });
      delete this.contextMenus[id];
    });
  }
};
var ContextMenuApi_default = ContextMenuApi;

// node_modules/@owlbear-rodeo/sdk/lib/api/ToolApi.js
var __awaiter11 = function(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function(resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var ToolApi = class {
  constructor(messageBus2) {
    this.tools = {};
    this.toolActions = {};
    this.toolModes = {};
    this.handleToolClick = (event) => {
      const tool = this.tools[event.id];
      if (tool) {
        if (tool.onClick) {
          const result = tool.onClick(event.context, event.elementId);
          Promise.resolve(result).then((activate) => {
            if (activate) {
              this.messageBus.send("OBR_TOOL_ACTIVATE", {
                id: event.id
              });
            }
          });
        } else {
          this.messageBus.send("OBR_TOOL_ACTIVATE", {
            id: event.id
          });
        }
      }
    };
    this.handleToolActionClick = (event) => {
      var _a;
      const action = this.toolActions[event.id];
      if (action) {
        (_a = action.onClick) === null || _a === void 0 ? void 0 : _a.call(action, event.context, event.elementId);
      }
    };
    this.handleToolModeClick = (event) => {
      const mode = this.toolModes[event.id];
      if (mode) {
        if (mode.onClick) {
          const result = mode.onClick(event.context, event.elementId);
          Promise.resolve(result).then((activate) => {
            if (activate) {
              this.messageBus.send("OBR_TOOL_MODE_ACTIVATE", {
                toolId: event.context.activeTool,
                modeId: event.id
              });
            }
          });
        } else {
          this.messageBus.send("OBR_TOOL_MODE_ACTIVATE", {
            toolId: event.context.activeTool,
            modeId: event.id
          });
        }
      }
    };
    this.handleToolModeToolClick = (event) => {
      const mode = this.toolModes[event.id];
      if (mode) {
        if (mode.onToolClick) {
          const result = mode.onToolClick(event.context, event.event);
          Promise.resolve(result).then((select) => {
            if (select && event.event.target && !event.event.target.locked) {
              this.messageBus.sendAsync("OBR_PLAYER_SELECT", {
                items: [event.event.target.id]
              });
            }
          });
        } else {
          if (event.event.target && !event.event.target.locked) {
            this.messageBus.sendAsync("OBR_PLAYER_SELECT", {
              items: [event.event.target.id]
            });
          }
        }
      }
    };
    this.handleToolModeToolDoubleClick = (event) => {
      const mode = this.toolModes[event.id];
      if (mode) {
        if (mode.onToolDoubleClick) {
          const result = mode.onToolDoubleClick(event.context, event.event);
          Promise.resolve(result).then((select) => {
            if (select && event.event.target) {
              this.messageBus.sendAsync("OBR_PLAYER_SELECT", {
                items: [event.event.target.id]
              });
            }
          });
        } else {
          if (event.event.target) {
            this.messageBus.sendAsync("OBR_PLAYER_SELECT", {
              items: [event.event.target.id]
            });
          }
        }
      }
    };
    this.handleToolModeToolDown = (event) => {
      var _a;
      const mode = this.toolModes[event.id];
      if (mode) {
        (_a = mode.onToolDown) === null || _a === void 0 ? void 0 : _a.call(mode, event.context, event.event);
      }
    };
    this.handleToolModeToolMove = (event) => {
      var _a;
      const mode = this.toolModes[event.id];
      if (mode) {
        (_a = mode.onToolMove) === null || _a === void 0 ? void 0 : _a.call(mode, event.context, event.event);
      }
    };
    this.handleToolModeToolUp = (event) => {
      var _a;
      const mode = this.toolModes[event.id];
      if (mode) {
        (_a = mode.onToolUp) === null || _a === void 0 ? void 0 : _a.call(mode, event.context, event.event);
      }
    };
    this.handleToolModeToolDragStart = (event) => {
      var _a;
      const mode = this.toolModes[event.id];
      if (mode) {
        (_a = mode.onToolDragStart) === null || _a === void 0 ? void 0 : _a.call(mode, event.context, event.event);
      }
    };
    this.handleToolModeToolDragMove = (event) => {
      var _a;
      const mode = this.toolModes[event.id];
      if (mode) {
        (_a = mode.onToolDragMove) === null || _a === void 0 ? void 0 : _a.call(mode, event.context, event.event);
      }
    };
    this.handleToolModeToolDragEnd = (event) => {
      var _a;
      const mode = this.toolModes[event.id];
      if (mode) {
        (_a = mode.onToolDragEnd) === null || _a === void 0 ? void 0 : _a.call(mode, event.context, event.event);
      }
    };
    this.handleToolModeToolDragCancel = (event) => {
      var _a;
      const mode = this.toolModes[event.id];
      if (mode) {
        (_a = mode.onToolDragCancel) === null || _a === void 0 ? void 0 : _a.call(mode, event.context, event.event);
      }
    };
    this.handleToolModeKeyDown = (event) => {
      var _a;
      const mode = this.toolModes[event.id];
      if (mode) {
        (_a = mode.onKeyDown) === null || _a === void 0 ? void 0 : _a.call(mode, event.context, event.event);
      }
    };
    this.handleToolModeKeyUp = (event) => {
      var _a;
      const mode = this.toolModes[event.id];
      if (mode) {
        (_a = mode.onKeyUp) === null || _a === void 0 ? void 0 : _a.call(mode, event.context, event.event);
      }
    };
    this.handleToolModeActivate = (event) => {
      var _a;
      const mode = this.toolModes[event.id];
      if (mode) {
        (_a = mode.onActivate) === null || _a === void 0 ? void 0 : _a.call(mode, event.context);
      }
    };
    this.handleToolModeDeactivate = (event) => {
      var _a;
      const mode = this.toolModes[event.id];
      if (mode) {
        (_a = mode.onDeactivate) === null || _a === void 0 ? void 0 : _a.call(mode, event.context);
      }
    };
    this.messageBus = messageBus2;
    messageBus2.on("OBR_TOOL_EVENT_CLICK", this.handleToolClick);
    messageBus2.on("OBR_TOOL_ACTION_EVENT_CLICK", this.handleToolActionClick);
    messageBus2.on("OBR_TOOL_MODE_EVENT_CLICK", this.handleToolModeClick);
    messageBus2.on("OBR_TOOL_MODE_EVENT_TOOL_CLICK", this.handleToolModeToolClick);
    messageBus2.on("OBR_TOOL_MODE_EVENT_TOOL_DOUBLE_CLICK", this.handleToolModeToolDoubleClick);
    messageBus2.on("OBR_TOOL_MODE_EVENT_TOOL_DOWN", this.handleToolModeToolDown);
    messageBus2.on("OBR_TOOL_MODE_EVENT_TOOL_MOVE", this.handleToolModeToolMove);
    messageBus2.on("OBR_TOOL_MODE_EVENT_TOOL_UP", this.handleToolModeToolUp);
    messageBus2.on("OBR_TOOL_MODE_EVENT_TOOL_DRAG_START", this.handleToolModeToolDragStart);
    messageBus2.on("OBR_TOOL_MODE_EVENT_TOOL_DRAG_MOVE", this.handleToolModeToolDragMove);
    messageBus2.on("OBR_TOOL_MODE_EVENT_TOOL_DRAG_END", this.handleToolModeToolDragEnd);
    messageBus2.on("OBR_TOOL_MODE_EVENT_TOOL_DRAG_CANCEL", this.handleToolModeToolDragCancel);
    messageBus2.on("OBR_TOOL_MODE_EVENT_KEY_DOWN", this.handleToolModeKeyDown);
    messageBus2.on("OBR_TOOL_MODE_EVENT_KEY_UP", this.handleToolModeKeyUp);
    messageBus2.on("OBR_TOOL_MODE_EVENT_ACTIVATE", this.handleToolModeActivate);
    messageBus2.on("OBR_TOOL_MODE_EVENT_DEACTIVATE", this.handleToolModeDeactivate);
  }
  create(tool) {
    return __awaiter11(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_TOOL_CREATE", {
        id: tool.id,
        shortcut: tool.shortcut,
        defaultMode: tool.defaultMode,
        defaultMetadata: tool.defaultMetadata,
        icons: normalizeIconPaths(tool.icons),
        disabled: tool.disabled
      });
      this.tools[tool.id] = tool;
    });
  }
  remove(id) {
    return __awaiter11(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_TOOL_REMOVE", { id });
      delete this.tools[id];
    });
  }
  activateTool(id) {
    return __awaiter11(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_TOOL_ACTIVATE", { id });
    });
  }
  getActiveTool() {
    return __awaiter11(this, void 0, void 0, function* () {
      const { id } = yield this.messageBus.sendAsync("OBR_TOOL_GET_ACTIVE", {});
      return id;
    });
  }
  onToolChange(callback) {
    const handleChange = (data) => {
      callback(data.id);
    };
    this.messageBus.send("OBR_TOOL_ACTIVE_SUBSCRIBE", {});
    this.messageBus.on("OBR_TOOL_ACTIVE_EVENT_CHANGE", handleChange);
    return () => {
      this.messageBus.send("OBR_TOOL_ACTIVE_UNSUBSCRIBE", {});
      this.messageBus.off("OBR_TOOL_ACTIVE_EVENT_CHANGE", handleChange);
    };
  }
  getMetadata(id) {
    return __awaiter11(this, void 0, void 0, function* () {
      const { metadata } = yield this.messageBus.sendAsync("OBR_TOOL_GET_METADATA", { id });
      return metadata;
    });
  }
  setMetadata(toolId, update) {
    return __awaiter11(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_TOOL_SET_METADATA", {
        toolId,
        update
      });
    });
  }
  createAction(action) {
    return __awaiter11(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_TOOL_ACTION_CREATE", {
        id: action.id,
        shortcut: action.shortcut,
        icons: normalizeIconPaths(action.icons),
        disabled: action.disabled
      });
      this.toolActions[action.id] = action;
    });
  }
  removeAction(id) {
    return __awaiter11(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_TOOL_ACTION_REMOVE", { id });
      delete this.tools[id];
    });
  }
  createMode(mode) {
    return __awaiter11(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_TOOL_MODE_CREATE", {
        id: mode.id,
        shortcut: mode.shortcut,
        icons: normalizeIconPaths(mode.icons),
        preventDrag: mode.preventDrag,
        disabled: mode.disabled,
        cursors: mode.cursors
      });
      this.toolModes[mode.id] = mode;
    });
  }
  removeMode(id) {
    return __awaiter11(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_TOOL_MODE_REMOVE", { id });
      delete this.tools[id];
    });
  }
  activateMode(toolId, modeId) {
    return __awaiter11(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_TOOL_MODE_ACTIVATE", {
        toolId,
        modeId
      });
    });
  }
  getActiveToolMode() {
    return __awaiter11(this, void 0, void 0, function* () {
      const { id } = yield this.messageBus.sendAsync("OBR_TOOL_MODE_GET_ACTIVE", {});
      return id;
    });
  }
  onToolModeChange(callback) {
    const handleChange = (data) => {
      callback(data.id);
    };
    this.messageBus.send("OBR_TOOL_MODE_ACTIVE_SUBSCRIBE", {});
    this.messageBus.on("OBR_TOOL_MODE_ACTIVE_EVENT_CHANGE", handleChange);
    return () => {
      this.messageBus.send("OBR_TOOL_MODE_ACTIVE_UNSUBSCRIBE", {});
      this.messageBus.off("OBR_TOOL_MODE_ACTIVE_EVENT_CHANGE", handleChange);
    };
  }
};
var ToolApi_default = ToolApi;

// node_modules/@owlbear-rodeo/sdk/lib/api/PopoverApi.js
var __awaiter12 = function(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function(resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var PopoverApi = class {
  constructor(messageBus2) {
    this.messageBus = messageBus2;
  }
  open(popover) {
    return __awaiter12(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_POPOVER_OPEN", Object.assign({}, normalizeUrlObject(popover)));
    });
  }
  close(id) {
    return __awaiter12(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_POPOVER_CLOSE", { id });
    });
  }
  getWidth(id) {
    return __awaiter12(this, void 0, void 0, function* () {
      const { width } = yield this.messageBus.sendAsync("OBR_POPOVER_GET_WIDTH", { id });
      return width;
    });
  }
  setWidth(id, width) {
    return __awaiter12(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_POPOVER_SET_WIDTH", { id, width });
    });
  }
  getHeight(id) {
    return __awaiter12(this, void 0, void 0, function* () {
      const { height } = yield this.messageBus.sendAsync("OBR_POPOVER_GET_HEIGHT", { id });
      return height;
    });
  }
  setHeight(id, height) {
    return __awaiter12(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_POPOVER_SET_HEIGHT", { id, height });
    });
  }
};
var PopoverApi_default = PopoverApi;

// node_modules/@owlbear-rodeo/sdk/lib/api/ModalApi.js
var __awaiter13 = function(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function(resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var ModalApi = class {
  constructor(messageBus2) {
    this.messageBus = messageBus2;
  }
  open(modal) {
    return __awaiter13(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_MODAL_OPEN", Object.assign({}, normalizeUrlObject(modal)));
    });
  }
  close(id) {
    return __awaiter13(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_MODAL_CLOSE", { id });
    });
  }
};
var ModalApi_default = ModalApi;

// node_modules/@owlbear-rodeo/sdk/lib/api/ActionApi.js
var __awaiter14 = function(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function(resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var ActionApi = class {
  constructor(messageBus2) {
    this.messageBus = messageBus2;
  }
  getWidth() {
    return __awaiter14(this, void 0, void 0, function* () {
      const { width } = yield this.messageBus.sendAsync("OBR_ACTION_GET_WIDTH", {});
      return width;
    });
  }
  setWidth(width) {
    return __awaiter14(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_ACTION_SET_WIDTH", { width });
    });
  }
  getHeight() {
    return __awaiter14(this, void 0, void 0, function* () {
      const { height } = yield this.messageBus.sendAsync("OBR_ACTION_GET_HEIGHT", {});
      return height;
    });
  }
  setHeight(height) {
    return __awaiter14(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_ACTION_SET_HEIGHT", { height });
    });
  }
  getBadgeText() {
    return __awaiter14(this, void 0, void 0, function* () {
      const { badgeText } = yield this.messageBus.sendAsync("OBR_ACTION_GET_BADGE_TEXT", {});
      return badgeText;
    });
  }
  setBadgeText(badgeText) {
    return __awaiter14(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_ACTION_SET_BADGE_TEXT", { badgeText });
    });
  }
  getBadgeBackgroundColor() {
    return __awaiter14(this, void 0, void 0, function* () {
      const { badgeBackgroundColor } = yield this.messageBus.sendAsync("OBR_ACTION_GET_BADGE_BACKGROUND_COLOR", {});
      return badgeBackgroundColor;
    });
  }
  setBadgeBackgroundColor(badgeBackgroundColor) {
    return __awaiter14(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_ACTION_SET_BADGE_BACKGROUND_COLOR", {
        badgeBackgroundColor
      });
    });
  }
  getIcon() {
    return __awaiter14(this, void 0, void 0, function* () {
      const { icon } = yield this.messageBus.sendAsync("OBR_ACTION_GET_ICON", {});
      return icon;
    });
  }
  setIcon(icon) {
    return __awaiter14(this, void 0, void 0, function* () {
      const data = normalizeIconPaths([{ icon }]);
      yield this.messageBus.sendAsync("OBR_ACTION_SET_ICON", {
        icon: data[0].icon
      });
    });
  }
  getTitle() {
    return __awaiter14(this, void 0, void 0, function* () {
      const { title } = yield this.messageBus.sendAsync("OBR_ACTION_GET_TITLE", {});
      return title;
    });
  }
  setTitle(title) {
    return __awaiter14(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_ACTION_SET_TITLE", { title });
    });
  }
  isOpen() {
    return __awaiter14(this, void 0, void 0, function* () {
      const { isOpen } = yield this.messageBus.sendAsync("OBR_ACTION_GET_IS_OPEN", {});
      return isOpen;
    });
  }
  open() {
    return __awaiter14(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_ACTION_OPEN", {});
    });
  }
  close() {
    return __awaiter14(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_ACTION_CLOSE", {});
    });
  }
  onOpenChange(callback) {
    const handleChange = (data) => {
      callback(data.isOpen);
    };
    this.messageBus.send("OBR_ACTION_IS_OPEN_SUBSCRIBE", {});
    this.messageBus.on("OBR_ACTION_IS_OPEN_EVENT_CHANGE", handleChange);
    return () => {
      this.messageBus.send("OBR_IS_OPEN_ACTION_UNSUBSCRIBE", {});
      this.messageBus.off("OBR_ACTION_IS_OPEN_EVENT_CHANGE", handleChange);
    };
  }
};
var ActionApi_default = ActionApi;

// node_modules/@owlbear-rodeo/sdk/lib/api/InteractionApi.js
var __awaiter15 = function(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function(resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
enablePatches();
var InteractionApi = class {
  constructor(messageBus2) {
    this.messageBus = messageBus2;
  }
  startItemInteraction(baseState) {
    return __awaiter15(this, void 0, void 0, function* () {
      const { id } = yield this.messageBus.sendAsync("OBR_INTERACTION_START_ITEM_INTERACTION", { baseState });
      let prev = baseState;
      const dispatcher = (update) => {
        const [next, patches] = produceWithPatches(prev, update);
        prev = next;
        this.messageBus.send("OBR_INTERACTION_UPDATE_ITEM_INTERACTION", {
          id,
          patches
        });
        return next;
      };
      const stop = () => {
        this.messageBus.send("OBR_INTERACTION_STOP_ITEM_INTERACTION", { id });
      };
      return [dispatcher, stop];
    });
  }
};
var InteractionApi_default = InteractionApi;

// node_modules/@owlbear-rodeo/sdk/lib/api/PartyApi.js
var __awaiter16 = function(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function(resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var PartyApi = class {
  constructor(messageBus2) {
    this.messageBus = messageBus2;
  }
  getPlayers() {
    return __awaiter16(this, void 0, void 0, function* () {
      const { players } = yield this.messageBus.sendAsync("OBR_PARTY_GET_PLAYERS", {});
      return players;
    });
  }
  onChange(callback) {
    const handleChange = (data) => {
      callback(data.players);
    };
    this.messageBus.send("OBR_PARTY_SUBSCRIBE", {});
    this.messageBus.on("OBR_PARTY_EVENT_CHANGE", handleChange);
    return () => {
      this.messageBus.send("OBR_PARTY_UNSUBSCRIBE", {});
      this.messageBus.off("OBR_PARTY_EVENT_CHANGE", handleChange);
    };
  }
};
var PartyApi_default = PartyApi;

// node_modules/@owlbear-rodeo/sdk/lib/api/RoomApi.js
var __awaiter17 = function(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function(resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var RoomApi = class {
  constructor(messageBus2) {
    this.messageBus = messageBus2;
  }
  get id() {
    return this.messageBus.roomId;
  }
  getPermissions() {
    return __awaiter17(this, void 0, void 0, function* () {
      const { permissions } = yield this.messageBus.sendAsync("OBR_ROOM_GET_PERMISSIONS", {});
      return permissions;
    });
  }
  getMetadata() {
    return __awaiter17(this, void 0, void 0, function* () {
      const { metadata } = yield this.messageBus.sendAsync("OBR_ROOM_GET_METADATA", {});
      return metadata;
    });
  }
  setMetadata(update) {
    return __awaiter17(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_ROOM_SET_METADATA", { update });
    });
  }
  onMetadataChange(callback) {
    const handleChange = (data) => {
      callback(data.metadata);
    };
    this.messageBus.send("OBR_ROOM_METADATA_SUBSCRIBE", {});
    this.messageBus.on("OBR_ROOM_METADATA_EVENT_CHANGE", handleChange);
    return () => {
      this.messageBus.send("OBR_METADATA_ROOM_UNSUBSCRIBE", {});
      this.messageBus.off("OBR_ROOM_METADATA_EVENT_CHANGE", handleChange);
    };
  }
  onPermissionsChange(callback) {
    const handleChange = (data) => {
      callback(data.permissions);
    };
    this.messageBus.send("OBR_ROOM_PERMISSIONS_SUBSCRIBE", {});
    this.messageBus.on("OBR_ROOM_PERMISSIONS_EVENT_CHANGE", handleChange);
    return () => {
      this.messageBus.send("OBR_PERMISSIONS_ROOM_UNSUBSCRIBE", {});
      this.messageBus.off("OBR_ROOM_PERMISSIONS_EVENT_CHANGE", handleChange);
    };
  }
};
var RoomApi_default = RoomApi;

// node_modules/@owlbear-rodeo/sdk/lib/api/ThemeApi.js
var __awaiter18 = function(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function(resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var ThemeApi = class {
  constructor(messageBus2) {
    this.messageBus = messageBus2;
  }
  getTheme() {
    return __awaiter18(this, void 0, void 0, function* () {
      const { theme } = yield this.messageBus.sendAsync("OBR_THEME_GET_THEME", {});
      return theme;
    });
  }
  onChange(callback) {
    const handleChange = (data) => {
      callback(data.theme);
    };
    this.messageBus.send("OBR_THEME_SUBSCRIBE", {});
    this.messageBus.on("OBR_THEME_EVENT_CHANGE", handleChange);
    return () => {
      this.messageBus.send("OBR_THEME_UNSUBSCRIBE", {});
      this.messageBus.off("OBR_THEME_EVENT_CHANGE", handleChange);
    };
  }
};
var ThemeApi_default = ThemeApi;

// node_modules/@owlbear-rodeo/sdk/lib/api/AssetsApi.js
var __awaiter19 = function(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function(resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var AssetsApi = class {
  constructor(messageBus2) {
    this.messageBus = messageBus2;
  }
  uploadImages(images, typeHint) {
    return __awaiter19(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_ASSETS_UPLOAD_IMAGES", {
        images,
        typeHint
      });
    });
  }
  uploadScenes(scenes, disableShowScenes) {
    return __awaiter19(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_ASSETS_UPLOAD_SCENES", {
        scenes,
        disableShowScenes
      });
    });
  }
  downloadImages(multiple, defaultSearch, typeHint) {
    return __awaiter19(this, void 0, void 0, function* () {
      const { images } = yield this.messageBus.sendAsync("OBR_ASSETS_DOWNLOAD_IMAGES", { multiple, defaultSearch, typeHint }, -1);
      return images;
    });
  }
  downloadScenes(multiple, defaultSearch) {
    return __awaiter19(this, void 0, void 0, function* () {
      const { scenes } = yield this.messageBus.sendAsync("OBR_ASSETS_DOWNLOAD_SCENES", { multiple, defaultSearch }, -1);
      return scenes;
    });
  }
};
var AssetsApi_default = AssetsApi;

// node_modules/@owlbear-rodeo/sdk/lib/api/BroadcastApi.js
var __awaiter20 = function(thisArg, _arguments, P, generator) {
  function adopt(value) {
    return value instanceof P ? value : new P(function(resolve) {
      resolve(value);
    });
  }
  return new (P || (P = Promise))(function(resolve, reject) {
    function fulfilled(value) {
      try {
        step(generator.next(value));
      } catch (e) {
        reject(e);
      }
    }
    function rejected(value) {
      try {
        step(generator["throw"](value));
      } catch (e) {
        reject(e);
      }
    }
    function step(result) {
      result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected);
    }
    step((generator = generator.apply(thisArg, _arguments || [])).next());
  });
};
var BroadcastApi = class {
  constructor(messageBus2) {
    this.messageBus = messageBus2;
  }
  sendMessage(channel, data, options) {
    return __awaiter20(this, void 0, void 0, function* () {
      yield this.messageBus.sendAsync("OBR_BROADCAST_SEND_MESSAGE", {
        channel,
        data,
        options
      });
    });
  }
  onMessage(channel, callback) {
    this.messageBus.send("OBR_BROADCAST_SUBSCRIBE", { channel });
    this.messageBus.on(`OBR_BROADCAST_MESSAGE_${channel}`, callback);
    return () => {
      this.messageBus.send("OBR_BROADCAST_UNSUBSCRIBE", { channel });
      this.messageBus.off(`OBR_BROADCAST_MESSAGE_${channel}`, callback);
    };
  }
};
var BroadcastApi_default = BroadcastApi;

// node_modules/js-base64/base64.mjs
var _TD = typeof TextDecoder === "function" ? new TextDecoder("utf-8", { ignoreBOM: true }) : void 0;
var _TE = typeof TextEncoder === "function" ? new TextEncoder() : void 0;
var b64ch = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/=";
var b64chs = Array.prototype.slice.call(b64ch);
var b64tab = ((a) => {
  let tab = {};
  a.forEach((c, i) => tab[c] = i);
  return tab;
})(b64chs);
var _fromCC = String.fromCharCode.bind(String);
var _tidyB64 = (s) => s.replace(/[^A-Za-z0-9\+\/]/g, "");
var btoaPolyfill = (bin) => {
  let u32, c0, c1, c2, asc = "";
  const pad = bin.length % 3;
  for (let i = 0; i < bin.length; ) {
    if ((c0 = bin.charCodeAt(i++)) > 255 || (c1 = bin.charCodeAt(i++)) > 255 || (c2 = bin.charCodeAt(i++)) > 255)
      throw new TypeError("invalid character found");
    u32 = c0 << 16 | c1 << 8 | c2;
    asc += b64chs[u32 >> 18 & 63] + b64chs[u32 >> 12 & 63] + b64chs[u32 >> 6 & 63] + b64chs[u32 & 63];
  }
  return pad ? asc.slice(0, pad - 3) + "===".substring(pad) : asc;
};
var _btoa = typeof btoa === "function" ? (bin) => btoa(bin) : btoaPolyfill;
var _fromUint8Array = typeof Uint8Array.prototype.toBase64 === "function" ? Function.prototype.call.bind(Uint8Array.prototype.toBase64) : (u8a) => {
  const maxargs = 4096;
  let strs = [];
  for (let i = 0, l = u8a.length; i < l; i += maxargs) {
    strs.push(_fromCC.apply(null, u8a.subarray(i, i + maxargs)));
  }
  return _btoa(strs.join(""));
};
var re_btou = /[\xC0-\xDF][\x80-\xBF]|[\xE0-\xEF][\x80-\xBF]{2}|[\xF0-\xF7][\x80-\xBF]{3}/g;
var cb_btou = (cccc) => {
  switch (cccc.length) {
    case 4:
      var cp = (7 & cccc.charCodeAt(0)) << 18 | (63 & cccc.charCodeAt(1)) << 12 | (63 & cccc.charCodeAt(2)) << 6 | 63 & cccc.charCodeAt(3), offset = cp - 65536;
      return _fromCC((offset >>> 10) + 55296) + _fromCC((offset & 1023) + 56320);
    case 3:
      return _fromCC((15 & cccc.charCodeAt(0)) << 12 | (63 & cccc.charCodeAt(1)) << 6 | 63 & cccc.charCodeAt(2));
    default:
      return _fromCC((31 & cccc.charCodeAt(0)) << 6 | 63 & cccc.charCodeAt(1));
  }
};
var btou = (b) => b.replace(re_btou, cb_btou);
var atobPolyfill = (asc) => {
  asc = asc.replace(/[\t\n\f\r ]+/g, "");
  const pad = asc.slice(-2) === "==" ? 2 : asc.slice(-1) === "=" ? 1 : 0;
  const len = asc.length - pad, rem = len & 3;
  if (rem === 1 || pad && pad + rem !== 4 || /[^A-Za-z\d+\/]/.test(asc.slice(0, len)))
    throw new TypeError("malformed base64.");
  asc += "==".slice(2 - (asc.length & 3));
  let u24, r1, r2;
  let binArray = [];
  for (let i = 0; i < asc.length; ) {
    u24 = b64tab[asc.charAt(i++)] << 18 | b64tab[asc.charAt(i++)] << 12 | (r1 = b64tab[asc.charAt(i++)]) << 6 | (r2 = b64tab[asc.charAt(i++)]);
    if (r1 === 64) {
      binArray.push(_fromCC(u24 >> 16 & 255));
    } else if (r2 === 64) {
      binArray.push(_fromCC(u24 >> 16 & 255, u24 >> 8 & 255));
    } else {
      binArray.push(_fromCC(u24 >> 16 & 255, u24 >> 8 & 255, u24 & 255));
    }
  }
  return binArray.join("");
};
var _atobTidied = typeof atob === "function" ? (asc) => atob(asc) : atobPolyfill;
var _toUint8Array = typeof Uint8Array.fromBase64 === "function" ? (a) => Uint8Array.fromBase64(a) : (a) => {
  const bin = _atobTidied(a), l = bin.length, u8a = new Uint8Array(l);
  for (let i = 0; i < l; i++)
    u8a[i] = bin.charCodeAt(i);
  return u8a;
};
var _decode = _TD ? (a) => _TD.decode(_toUint8Array(a)) : (a) => btou(_atobTidied(a));
var _unURI = (a) => _tidyB64(a.replace(/[-_]/g, (m0) => m0 == "-" ? "+" : "/"));
var decode = (src) => _decode(_unURI(src));

// node_modules/@owlbear-rodeo/sdk/lib/common/getDetails.js
function getDetails() {
  const urlSearchParams = new URLSearchParams(window.location.search);
  const ref = urlSearchParams.get("obrref");
  let origin = "";
  let roomId = "";
  if (ref) {
    const decodedRef = decode(ref);
    const parts = decodedRef.split(" ");
    if (parts.length === 2) {
      origin = parts[0];
      roomId = parts[1];
    }
  }
  return { origin, roomId };
}

// node_modules/@owlbear-rodeo/sdk/lib/types/items/Image.js
function isImage(item) {
  return item.type === "IMAGE";
}

// node_modules/@owlbear-rodeo/sdk/lib/types/items/Path.js
var Command;
(function(Command2) {
  Command2[Command2["MOVE"] = 0] = "MOVE";
  Command2[Command2["LINE"] = 1] = "LINE";
  Command2[Command2["QUAD"] = 2] = "QUAD";
  Command2[Command2["CONIC"] = 3] = "CONIC";
  Command2[Command2["CUBIC"] = 4] = "CUBIC";
  Command2[Command2["CLOSE"] = 5] = "CLOSE";
})(Command || (Command = {}));

// node_modules/@owlbear-rodeo/sdk/lib/index.js
var details = getDetails();
var messageBus = new MessageBus_default(details.origin, details.roomId);
var viewportApi = new ViewportApi_default(messageBus);
var playerApi = new PlayerApi_default(messageBus);
var partyApi = new PartyApi_default(messageBus);
var notificationApi = new NotificationApi_default(messageBus);
var sceneApi = new SceneApi_default(messageBus);
var contextMenuApi = new ContextMenuApi_default(messageBus);
var toolApi = new ToolApi_default(messageBus);
var popoverApi = new PopoverApi_default(messageBus);
var modalApi = new ModalApi_default(messageBus);
var actionApi = new ActionApi_default(messageBus);
var interactionApi = new InteractionApi_default(messageBus);
var roomApi = new RoomApi_default(messageBus);
var themeApi = new ThemeApi_default(messageBus);
var assetsApi = new AssetsApi_default(messageBus);
var broadcastApi = new BroadcastApi_default(messageBus);
var OBR = {
  onReady: (callback) => {
    if (messageBus.ready) {
      callback();
    } else {
      messageBus.once("OBR_READY", () => callback());
    }
  },
  get isReady() {
    return messageBus.ready;
  },
  viewport: viewportApi,
  player: playerApi,
  party: partyApi,
  notification: notificationApi,
  scene: sceneApi,
  contextMenu: contextMenuApi,
  tool: toolApi,
  popover: popoverApi,
  modal: modalApi,
  action: actionApi,
  interaction: interactionApi,
  room: roomApi,
  theme: themeApi,
  assets: assetsApi,
  broadcast: broadcastApi,
  /** True if the current site is embedded in an instance of Owlbear Rodeo */
  isAvailable: Boolean(details.origin)
};
var lib_default = OBR;

// src/shared/protocol.ts
var KEY = {
  bubbles: "com.owlbear-rodeo-bubbles-extension/metadata",
  init: "rodeo.owlbear.initiative-tracker/metadata",
  diceRoll: "rodeo.owlbear.dice/roll",
  diceValues: "rodeo.owlbear.dice/rollValues",
  /** наша метка на токене: какой это персонаж/монстр */
  token: "com.solo-and-single.codm/token",
  /** канал карточки места: { title, text } — всем в комнате */
  card: "com.solo-and-single.codm/card",
  /** метка места на карте (подпись здания) */
  mapLabel: "com.solo-and-single.codm/label",
  /** номер раунда — в метаданных сцены */
  round: "com.solo-and-single.codm/round",
  /** кто какого героя взял — в метаданных комнаты: { slug: { id, name } } */
  claims: "com.solo-and-single.codm/claims",
  /** канал рассылки бросков с листа */
  rollChannel: "com.solo-and-single.codm/roll",
  /** канал объявлений мастера: результаты атак монстров, просьбы бросить */
  announce: "com.solo-and-single.codm/announce",
  /** общая лента бросков — в метаданных комнаты, пишет мастер */
  feed: "com.solo-and-single.codm/feed",
  /** настройки автоматизаций — в метаданных комнаты */
  settings: "com.solo-and-single.codm/settings",
  /** имя зоны на фигуре тумана: { name } */
  zone: "com.solo-and-single.codm/zone",
  /** канал публичного лога: мост → лист мастера (в том же браузере) */
  publog: "com.solo-and-single.codm/publog"
};

// src/shared/dice.ts
var cryptoRng = (sides) => {
  const buf = new Uint32Array(1);
  const limit = Math.floor(4294967296 / sides) * sides;
  do
    globalThis.crypto.getRandomValues(buf);
  while (buf[0] >= limit);
  return buf[0] % sides + 1;
};
var TERM = /([+-]?)\s*(\d*)d(\d+)(kh1|kl1)?|([+-]?)\s*(\d+)/gy;
function parseDice(expr) {
  const src = expr.trim().toLowerCase().replace(/к/g, "d").replace(/\s*([+-])\s*/g, "$1");
  if (!src) throw new Error("\u043F\u0443\u0441\u0442\u043E\u0435 \u0432\u044B\u0440\u0430\u0436\u0435\u043D\u0438\u0435");
  if (/\s/.test(src)) throw new Error(`\u043D\u0435 \u043F\u043E\u043D\u0438\u043C\u0430\u044E \xAB${expr}\xBB`);
  const dice = [];
  let flat = 0;
  TERM.lastIndex = 0;
  let pos = 0;
  while (pos < src.length) {
    TERM.lastIndex = pos;
    const m = TERM.exec(src);
    if (!m || m.index !== pos) throw new Error(`\u043D\u0435 \u043F\u043E\u043D\u0438\u043C\u0430\u044E \xAB${expr}\xBB`);
    if (pos > 0 && !m[1] && !m[5]) throw new Error(`\u043D\u0435 \u043F\u043E\u043D\u0438\u043C\u0430\u044E \xAB${expr}\xBB`);
    if (m[3]) {
      const count = m[2] ? parseInt(m[2]) : 1;
      const sides = parseInt(m[3]);
      if (count < 1 || count > 100 || sides < 2 || sides > 1e3) throw new Error(`\u0441\u0442\u0440\u0430\u043D\u043D\u044B\u0435 \u043A\u0443\u0431\u0438\u043A\u0438 \u0432 \xAB${expr}\xBB`);
      dice.push({ count, sides, keep: m[4] === "kh1" ? "high" : m[4] === "kl1" ? "low" : void 0, sign: m[1] === "-" ? -1 : 1 });
    } else {
      flat += (m[5] === "-" ? -1 : 1) * parseInt(m[6]);
    }
    pos = TERM.lastIndex;
  }
  return { dice, flat };
}
function roll(expr, rng2 = cryptoRng) {
  const { dice, flat } = parseDice(expr);
  let total = flat;
  const parts = [];
  const d20 = [];
  const d20all = [];
  for (const t of dice) {
    const vals = Array.from({ length: t.count }, () => rng2(t.sides));
    let kept = vals;
    if (t.keep) {
      const best = t.keep === "high" ? Math.max(...vals) : Math.min(...vals);
      kept = [best];
    }
    const sum = kept.reduce((a, b) => a + b, 0);
    total += t.sign * sum;
    if (t.sides === 20) {
      d20.push(...kept);
      d20all.push(...vals);
    }
    const label = `${t.count}d${t.sides}${t.keep ? t.keep === "high" ? "kh1" : "kl1" : ""}`;
    parts.push(`${t.sign < 0 ? "- " : parts.length ? "+ " : ""}${label}[${vals.join(",")}]`);
  }
  if (flat) parts.push(`${flat < 0 ? "-" : parts.length ? "+" : ""} ${Math.abs(flat)}`);
  return { expr, total, detail: parts.join(" ").trim(), d20, d20all };
}

// src/shared/inventory.ts
var KINDS = [
  ["weapon", "\u041E\u0440\u0443\u0436\u0438\u0435"],
  ["armor", "\u0414\u043E\u0441\u043F\u0435\u0445\u0438"],
  ["clothing", "\u041E\u0434\u0435\u0436\u0434\u0430"],
  ["magic", "\u041C\u0430\u0433\u0438\u0447\u0435\u0441\u043A\u0438\u0435"],
  ["consumable", "\u0420\u0430\u0441\u0445\u043E\u0434\u043D\u0438\u043A\u0438"],
  ["tool", "\u0418\u043D\u0441\u0442\u0440\u0443\u043C\u0435\u043D\u0442\u044B"],
  ["gear", "\u0421\u043D\u0430\u0440\u044F\u0436\u0435\u043D\u0438\u0435"]
];
var COINS = [["gp", "\u0437\u043C"], ["sp", "\u0441\u043C"], ["cp", "\u043C\u043C"]];
var itemId = (name) => name.toLowerCase().replace(/ё/g, "\u0435").replace(/[^a-zа-я0-9]+/g, "-").replace(/^-|-$/g, "");
var norm = (s) => s.toLowerCase().replace(/ё/g, "\u0435").replace(/\s+/g, " ").trim();
function knownItem(name, rules) {
  return knownEntry(name, rules)?.[1];
}
function knownEntry(name, rules) {
  const n = norm(name);
  return Object.entries(rules.items).find(([, i]) => norm(i.name) === n);
}
var clone = (inv) => ({ items: inv.items.map((i) => ({ ...i })), money: { ...inv.money } });
function addItem(inv, name, qty, rules, extra = {}) {
  const out = clone(inv);
  const same = out.items.find((i) => !i.pack && norm(i.name) === norm(name));
  if (same) {
    same.qty += qty;
    return out;
  }
  const known = knownItem(name, rules);
  out.items.push({
    id: uniqueId(out.items, itemId(known?.name ?? name)),
    name: known?.name ?? name.trim(),
    qty,
    text: known?.text,
    roll: known?.roll,
    ...extra,
    // раздел из справочника важнее выбранного вручную
    kind: known?.kind ?? extra.kind ?? "gear"
  });
  return out;
}
function uniqueId(items, base) {
  let id = base, n = 2;
  while (items.some((i) => i.id === id)) id = `${base}-${n++}`;
  return id;
}
function changeQty(inv, id, delta) {
  const out = clone(inv);
  const it = out.items.find((i) => i.id === id);
  if (!it) throw new Error("\u043D\u0435\u0442 \u0442\u0430\u043A\u043E\u0433\u043E \u043F\u0440\u0435\u0434\u043C\u0435\u0442\u0430");
  it.qty = Math.max(0, it.qty + delta);
  if (it.qty === 0 && it.kind !== "consumable") out.items = out.items.filter((i) => i !== it);
  return out;
}
function removeItem(inv, id) {
  const out = clone(inv);
  out.items = out.items.filter((i) => i.id !== id);
  return out;
}
function toggleEquipped(inv, id, rules) {
  const out = clone(inv);
  const it = out.items.find((i) => i.id === id);
  if (!it) return out;
  it.equipped = !it.equipped;
  const a = rules && knownItem(it.name, rules)?.armor;
  if (it.equipped && a) {
    const shield = a.type === "shield";
    for (const o of out.items) {
      const b = o !== it && o.equipped ? knownItem(o.name, rules)?.armor : void 0;
      if (b && b.type === "shield" === shield) o.equipped = false;
    }
  }
  return out;
}
function changeMoney(inv, coin, delta) {
  const out = clone(inv);
  if (out.money[coin] + delta < 0) throw new Error(`\u043D\u0435 \u0445\u0432\u0430\u0442\u0430\u0435\u0442: \u0435\u0441\u0442\u044C ${out.money[coin]} ${COINS.find((c) => c[0] === coin)[1]}`);
  out.money[coin] += delta;
  return out;
}

// src/shared/gear.ts
var signed = (n) => n >= 0 ? `+${n}` : `${n}`;
var withMod = (dice, m) => m === 0 ? dice : `${dice}${signed(m)}`;
var TYPE_RU = { light: "\u043B\u0451\u0433\u043A\u0438\u0439", medium: "\u0441\u0440\u0435\u0434\u043D\u0438\u0439", heavy: "\u0442\u044F\u0436\u0451\u043B\u044B\u0439", shield: "\u0449\u0438\u0442" };
function statLine(name, rules) {
  const k = knownEntry(name, rules)?.[1];
  if (k?.weapon) {
    const w = k.weapon;
    const parts = [`${w.dmg} ${w.type}`, w.cat === "simple" ? "\u043F\u0440\u043E\u0441\u0442\u043E\u0435" : "\u0432\u043E\u0438\u043D\u0441\u043A\u043E\u0435"];
    if (w.vers) parts.push(`\u0434\u0432\u0443\u043C\u044F \u0440\u0443\u043A\u0430\u043C\u0438 ${w.vers}`);
    if (w.thrown) parts.push(`\u043C\u0435\u0442\u043D\u0443\u0442\u044C ${w.thrown} \u0444\u0442`);
    if (w.range) parts.push(`${w.range} \u0444\u0442`);
    const props = (w.props ?? []).filter((p) => p !== "\u0443\u043D\u0438\u0432\u0435\u0440\u0441\u0430\u043B\u044C\u043D\u043E\u0435" && p !== "\u043C\u0435\u0442\u0430\u0442\u0435\u043B\u044C\u043D\u043E\u0435");
    if (props.length) parts.push(props.join(", "));
    const m = w.mastery ? rules.masteries?.[w.mastery]?.name : void 0;
    if (m) parts.push(`\u043F\u0440\u0438\u0451\u043C \xAB${m}\xBB`);
    return parts.join(" \xB7 ");
  }
  if (k?.armor) {
    const a = k.armor;
    if (a.type === "shield") return `\u041A\u0414 +${a.ac} \xB7 \u0449\u0438\u0442`;
    const dex = a.type === "light" ? " + \u041B\u043E\u0432" : a.type === "medium" ? " + \u041B\u043E\u0432 (\u043C\u0430\u043A\u0441. 2)" : "";
    const parts = [`\u041A\u0414 ${a.ac}${dex}`, `${TYPE_RU[a.type]} \u0434\u043E\u0441\u043F\u0435\u0445`];
    if (a.str) parts.push(`\u0421\u0438\u043B\u0430 ${a.str}`);
    if (a.stealth) parts.push("\u043F\u043E\u043C\u0435\u0445\u0430 \u0421\u043A\u0440\u044B\u0442\u043D\u043E\u0441\u0442\u0438");
    return parts.join(" \xB7 ");
  }
  return "";
}
var modOf = (h, a) => h.abilities.find((x) => x.id === a).mod;
var equippedOf = (inv, rules) => inv.items.filter((i) => i.equipped && i.qty > 0).map((i) => ({ i, k: knownEntry(i.name, rules)?.[1] }));
function proficient(h, w) {
  if (h.weaponProf.includes(w.cat)) return true;
  return w.cat === "martial" && h.weaponProf.includes("martial-light") && !!w.props?.some((p) => p === "\u0444\u0435\u0445\u0442\u043E\u0432\u0430\u043B\u044C\u043D\u043E\u0435" || p === "\u043B\u0451\u0433\u043A\u043E\u0435");
}
function armorClass(h, inv, rules) {
  const dex = modOf(h, "dex");
  const str = h.abilities.find((x) => x.id === "str").score;
  const worn = equippedOf(inv, rules).filter((x) => x.k?.armor);
  const body = worn.find((x) => x.k.armor.type !== "shield");
  const shield = worn.find((x) => x.k.armor.type === "shield");
  const warn = [];
  let ac, note;
  if (body) {
    const a = body.k.armor;
    const d = a.type === "light" ? dex : a.type === "medium" ? Math.min(dex, 2) : 0;
    ac = a.ac + d;
    note = `${body.i.name.toLowerCase()} ${a.ac}${a.type !== "heavy" && d ? ` + \u041B\u043E\u0432 ${d}` : ""}`;
    if (a.str && str < a.str) warn.push(`${body.i.name}: \u043D\u0443\u0436\u043D\u0430 \u0421\u0438\u043B\u0430 ${a.str} \u2014 \u0441\u043A\u043E\u0440\u043E\u0441\u0442\u044C \u221210 \u0444\u0442`);
    if (a.stealth) warn.push(`${body.i.name}: \u043F\u043E\u043C\u0435\u0445\u0430 \u043D\u0430 \u0421\u043A\u0440\u044B\u0442\u043D\u043E\u0441\u0442\u044C`);
  } else {
    ac = 10 + dex;
    note = `\u0431\u0435\u0437 \u0434\u043E\u0441\u043F\u0435\u0445\u0430 10${dex ? ` + \u041B\u043E\u0432 ${dex}` : ""}`;
  }
  if (shield) {
    ac += shield.k.armor.ac;
    note += ` + \u0449\u0438\u0442 ${shield.k.armor.ac}`;
  }
  if (h.acBonus) {
    ac += h.acBonus.n;
    note += ` + ${h.acBonus.note} ${h.acBonus.n}`;
  }
  if (h.acNoteExtra) note += `; ${h.acNoteExtra}`;
  return { ac, note, warn };
}
function weaponAttacks(h, inv, rules) {
  const shield = equippedOf(inv, rules).some((x) => x.k?.armor?.type === "shield");
  const seen = /* @__PURE__ */ new Set();
  const out = [];
  const list = [...inv.items].filter((i) => i.qty > 0).sort((a, b) => Number(!!b.equipped) - Number(!!a.equipped));
  for (const i of list) {
    const e = knownEntry(i.name, rules);
    const w = e?.[1].weapon;
    if (!e || !w || seen.has(e[0])) continue;
    seen.add(e[0]);
    const str = modOf(h, "str"), dex = modOf(h, "dex");
    const m = w.ranged ? dex : w.finesse ? Math.max(str, dex) : str;
    const bonus = m + (proficient(h, w) ? h.prof : 0);
    const two = !!w.vers && !shield;
    const mastery = w.mastery && h.masteryIds.includes(e[0]) ? rules.masteries?.[w.mastery] : void 0;
    const notes = [];
    if (two) notes.push("\u0434\u0432\u0443\u043C\u044F \u0440\u0443\u043A\u0430\u043C\u0438");
    const duelable = !!h.duel && !w.ranged && !two && !w.props?.includes("\u0434\u0432\u0443\u0440\u0443\u0447\u043D\u043E\u0435");
    const duel = duelable && !w.thrown;
    if (duel) notes.push("\u0414\u0443\u044D\u043B\u044F\u043D\u0442 +2");
    else if (duelable) notes.push("\u0414\u0443\u044D\u043B\u044F\u043D\u0442: +2 \u0432 \u0431\u043B\u0438\u0436\u043D\u0435\u043C \u0431\u043E\u044E");
    if (!proficient(h, w)) notes.push("\u0431\u0435\u0437 \u0432\u043B\u0430\u0434\u0435\u043D\u0438\u044F");
    out.push({
      name: e[1].name,
      bonus,
      damage: withMod(two ? w.vers : w.dmg, m + (duel ? 2 : 0)),
      type: w.type,
      range: w.range ? `${w.range} \u0444\u0442` : w.thrown ? `\u043C\u0435\u0442\u043D\u0443\u0442\u044C ${w.thrown} \u0444\u0442` : void 0,
      mastery,
      note: notes.join(", ") || void 0,
      inHand: !!i.equipped
    });
  }
  return out;
}

// src/shared/sheet.ts
var signed2 = (n) => n >= 0 ? `+${n}` : `${n}`;
function withGear(s, inv, rules) {
  const owner = { slug: s.slug, prof: s.prof, abilities: s.abilities, ...s.gear };
  const ac = armorClass(owner, inv, rules);
  const weapons = weaponAttacks(owner, inv, rules).map((a) => ({
    ...a,
    rolls: [
      { label: `${a.name}: \u0430\u0442\u0430\u043A\u0430`, expr: `1d20${signed2(a.bonus)}`, kind: "attack" },
      { label: `${a.name}: \u0443\u0440\u043E\u043D`, expr: a.damage, kind: "damage" }
    ]
  }));
  return { ...s, ac: ac.ac, acNote: ac.note, gearWarn: ac.warn, attacks: [...weapons, ...s.extraAttacks] };
}

// src/server/rules.ts
function applyDamage(s, amount) {
  if (!Number.isInteger(amount) || amount < 0) throw new Error("\u0443\u0440\u043E\u043D \u2014 \u0446\u0435\u043B\u043E\u0435 \u0447\u0438\u0441\u043B\u043E \u2265 0");
  const absorbed = Math.min(s.temp, amount);
  const rest2 = amount - absorbed;
  const hp = Math.max(0, s.hp - rest2);
  const overflow = rest2 - s.hp;
  return {
    hp,
    max: s.max,
    temp: s.temp - absorbed,
    absorbed,
    dropped: s.hp > 0 && hp === 0,
    massive: hp === 0 && s.max !== void 0 && overflow >= s.max
  };
}
function applyHeal(s, amount) {
  if (!Number.isInteger(amount) || amount < 0) throw new Error("\u043B\u0435\u0447\u0435\u043D\u0438\u0435 \u2014 \u0446\u0435\u043B\u043E\u0435 \u0447\u0438\u0441\u043B\u043E \u2265 0");
  const hp = s.max === void 0 ? s.hp + amount : Math.min(s.max, s.hp + amount);
  return { ...s, hp };
}
function applyTemp(s, amount) {
  if (!Number.isInteger(amount) || amount < 0) throw new Error("\u0432\u0440\u0435\u043C\u0435\u043D\u043D\u044B\u0435 HP \u2014 \u0446\u0435\u043B\u043E\u0435 \u0447\u0438\u0441\u043B\u043E \u2265 0");
  return { ...s, temp: Math.max(s.temp, amount) };
}

// src/shared/resources.ts
function spend(sheet, used, key) {
  const [kind, id] = key.split(/:(.*)/s);
  const next = { ...used };
  if (kind === "feat") {
    const f = sheet.features.find((x) => x.id === id);
    if (!f?.uses) return { used, note: "", ok: true };
    if ((used[f.id] ?? 0) >= f.uses) return { used, note: `\u0437\u0430\u0440\u044F\u0434\u043E\u0432 \xAB${f.name}\xBB \u043D\u0435 \u043E\u0441\u0442\u0430\u043B\u043E\u0441\u044C`, ok: false };
    next[f.id] = (used[f.id] ?? 0) + 1;
    return { used: next, note: `\u0437\u0430\u0440\u044F\u0434 ${next[f.id]}/${f.uses}`, ok: true };
  }
  const sp = sheet.spells.find((x) => x.id === id);
  if (!sp || sp.level === 0) return { used, note: "", ok: true };
  if (sp.free && (used[`free:${sp.id}`] ?? 0) < sp.free.uses) {
    next[`free:${sp.id}`] = (used[`free:${sp.id}`] ?? 0) + 1;
    return { used: next, note: sp.free.note ? `\u0431\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u043E (${sp.free.note})` : "\u0431\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u043E", ok: true };
  }
  const slots = sheet.casting?.slots ?? {};
  for (let lvl = sp.level; lvl <= 9; lvl++) {
    const max = slots[String(lvl)] ?? 0;
    const k = `slot${lvl}`;
    if ((used[k] ?? 0) < max) {
      next[k] = (used[k] ?? 0) + 1;
      return { used: next, note: `\u044F\u0447\u0435\u0439\u043A\u0430 ${lvl} \u043A\u0440\u0443\u0433\u0430${lvl > sp.level ? " (\u043C\u0435\u043D\u044C\u0448\u0438\u0445 \u043D\u0435\u0442)" : ""}`, ok: true };
    }
  }
  return { used, note: `\u044F\u0447\u0435\u0435\u043A ${sp.level}+ \u043A\u0440\u0443\u0433\u0430 \u043D\u0435\u0442`, ok: false };
}
function afterRest(sheet, used, kind) {
  const next = { ...used };
  for (const f of sheet.features) if (f.reset === "short" || kind === "long" && f.reset) delete next[f.id];
  for (const sp of sheet.spells) {
    if (sp.free && (sp.free.reset === "short" || kind === "long")) delete next[`free:${sp.id}`];
  }
  if (kind === "long") {
    for (const k of Object.keys(next)) if (/^slot\d$/.test(k)) delete next[k];
  }
  return next;
}

// src/shared/settings.ts
var DEFAULT_SETTINGS = { autoSpend: true, autoAttack: true, publicLog: true, announce: true, autoDown: true, rings: true };
function settingsOf(v) {
  const s = v && typeof v === "object" ? v : {};
  return { ...DEFAULT_SETTINGS, ...Object.fromEntries(Object.entries(s).filter(([, x]) => typeof x === "boolean")) };
}

// src/sheet/feed.ts
function keptD20(r) {
  if (!r.d20.length) return void 0;
  return r.mode === "dis" ? Math.min(...r.d20) : Math.max(...r.d20);
}
function rollTone(r) {
  const d = keptD20(r);
  if (d === 20) return "crit";
  if (d === 1) return "fumble";
  return "";
}
function shortText(r) {
  const tone = rollTone(r);
  const mode = r.mode === "adv" ? " (\u043F\u0440\u0435\u0438\u043C.)" : r.mode === "dis" ? " (\u043F\u043E\u043C\u0435\u0445\u0430)" : "";
  const mark = tone === "crit" ? r.kind === "attack" ? " \u{1F4A5} \u041A\u0420\u0418\u0422" : " \u2728 20" : tone === "fumble" ? " \u{1F480} 1" : "";
  const label = r.label.replace(/: атака$/, "");
  return `\u{1F3B2} ${r.character} \xB7 ${label}${mode} \u2014 ${r.total}${mark}`;
}
function feedOf(meta) {
  const v = meta[KEY.feed];
  return Array.isArray(v) ? v : [];
}
var esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
var time = (t) => new Date(t).toLocaleTimeString("ru-RU", { hour: "2-digit", minute: "2-digit" });
function d20Chips(r) {
  const all = r.d20all?.length ? r.d20all : r.d20;
  if (!all.length) return "";
  const kept = keptD20(r);
  let used = false;
  return all.map((d) => {
    const isKept = !used && d === kept;
    if (isKept) used = true;
    const cls = ["die", d === 20 ? "nat20" : d === 1 ? "nat1" : "", isKept ? "" : "dropped"].filter(Boolean).join(" ");
    return `<span class="${cls}">${d}</span>`;
  }).join("");
}
function feedCard(e) {
  if (e.type === "note") return `<div class="fnote"><small>${time(e.t)}</small> ${esc(e.text)}</div>`;
  if (e.type === "log") return `<div class="flog"><small>${time(e.t)}</small>${e.lines.map((l) => `<div>${esc(l)}</div>`).join("")}</div>`;
  const r = e.roll;
  const tone = rollTone(r);
  const mode = r.mode === "adv" ? "\u043F\u0440\u0435\u0438\u043C." : r.mode === "dis" ? "\u043F\u043E\u043C\u0435\u0445\u0430" : "";
  const badge = tone === "crit" ? r.kind === "attack" ? "\u041A\u0420\u0418\u0422" : "20!" : tone === "fumble" ? "\u041F\u0420\u041E\u0412\u0410\u041B" : "";
  return `<details class="fcard ${tone}" data-t="${e.t}">
    <summary>
      <span class="ftotal">${r.total}</span>
      <span class="fwho"><b>${esc(r.character)}</b> \xB7 ${esc(r.label)}
        <small>${[mode, r.spent, time(e.t)].filter(Boolean).map(esc).join(" \xB7 ")}</small></span>
      <span class="fdice">${d20Chips(r)}${badge ? `<span class="fbadge">${badge}</span>` : ""}</span>
    </summary>
    <div class="fdetail">${esc(r.detail)} = ${r.total}${r.player && r.player !== r.character ? ` \xB7 \u0431\u0440\u043E\u0441\u0430\u043B ${esc(r.player)}` : ""}</div>
  </details>`;
}
function feedView(list) {
  if (!list.length) return `<div class="card"><small>\u0411\u0440\u043E\u0441\u043A\u043E\u0432 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442. \u0411\u0440\u043E\u0441\u0430\u0439 \u043A\u043D\u043E\u043F\u043A\u0430\u043C\u0438 \u043D\u0430 \u043B\u0438\u0441\u0442\u0435 \u2014 \u0437\u0434\u0435\u0441\u044C \u043F\u043E\u044F\u0432\u044F\u0442\u0441\u044F \u043A\u0430\u0440\u0442\u043E\u0447\u043A\u0438.</small></div>`;
  return list.map(feedCard).join("");
}

// src/sheet/windows.ts
var WIN = {
  feed: { id: "com.solo-and-single.codm/feed", page: "feed.html", width: 290, height: 300, pref: "codm-win-feed" },
  gm: { id: "com.solo-and-single.codm/gm", page: "gm.html", width: 290, height: 400, pref: "codm-win-gm" }
};
var winEnabled = (w) => {
  try {
    return localStorage.getItem(WIN[w].pref) !== "off";
  } catch {
    return true;
  }
};
function setPref(w, on) {
  try {
    localStorage.setItem(WIN[w].pref, on ? "on" : "off");
  } catch {
  }
}
var RIGHT = 64;
var TOP = 56;
var BOTTOM = 40;
async function openWindow(w) {
  const spec = WIN[w];
  let width = 0, height = 0;
  for (let i = 0; i < 20; i++) {
    width = await lib_default.viewport.getWidth();
    height = await lib_default.viewport.getHeight();
    if (width > 400 && height > 300) break;
    await new Promise((r) => setTimeout(r, 500));
  }
  if (width <= 400 || height <= 300) throw new Error(`\u044D\u043A\u0440\u0430\u043D \u043D\u0435 \u0433\u043E\u0442\u043E\u0432: ${width}\xD7${height}`);
  const top = w === "gm" ? TOP : height - BOTTOM;
  await lib_default.popover.open({
    id: spec.id,
    url: new URL(spec.page, location.href).href,
    width: spec.width,
    height: Math.min(spec.height, Math.max(160, Math.floor((height - TOP - BOTTOM) / 2) - 8)),
    anchorReference: "POSITION",
    anchorPosition: { left: width - RIGHT, top },
    anchorOrigin: { horizontal: "RIGHT", vertical: w === "gm" ? "TOP" : "BOTTOM" },
    transformOrigin: { horizontal: "RIGHT", vertical: w === "gm" ? "TOP" : "BOTTOM" },
    disableClickAway: true,
    hidePaper: false
  });
  setPref(w, true);
}

// src/sheet/room.ts
var norm2 = (s) => s.toLowerCase().replace(/ё/g, "\u0435").replace(/[\s_-]+/g, "");
async function loadSheets() {
  const r = await fetch(new URL("sheets.json", location.href));
  return await r.json();
}
async function getClaims() {
  return (await lib_default.room.getMetadata())[KEY.claims] ?? {};
}
async function setClaim(slug, who) {
  const claims = { ...await getClaims() };
  if (who) {
    for (const [s, c] of Object.entries(claims)) if (c.id === who.id) delete claims[s];
    claims[slug] = who;
  } else {
    delete claims[slug];
  }
  await lib_default.room.setMetadata({ [KEY.claims]: claims });
}
var tagOf = (i) => i.metadata[KEY.token] ?? {};
async function findToken(sheet) {
  if (!await lib_default.scene.isReady()) return void 0;
  const items = await lib_default.scene.items.getItems((i) => isImage(i) && i.layer === "CHARACTER");
  return items.find((i) => tagOf(i).sheet === sheet.slug) ?? items.find((i) => norm2(i.text?.plainText || i.name) === norm2(sheet.name));
}
async function updateToken(id, fn) {
  await lib_default.scene.items.updateItems([id], (drafts) => {
    for (const d of drafts) fn(d);
  });
}
var bubblesOf = (i) => i?.metadata[KEY.bubbles] ?? {};

// src/sheet/popover.ts
var TABS = [
  ["fight", "\u0411\u043E\u0439"],
  ["skills", "\u041D\u0430\u0432\u044B\u043A\u0438"],
  ["magic", "\u041C\u0430\u0433\u0438\u044F"],
  ["features", "\u0423\u043C\u0435\u043D\u0438\u044F"],
  ["items", "\u0412\u0435\u0449\u0438"],
  ["feed", "\u{1F3B2}"],
  ["more", "\u0415\u0449\u0451"]
];
var st = {
  sheets: [],
  claims: {},
  me: { id: "", name: "", role: "PLAYER" },
  party: [],
  selected: "",
  tab: "fight",
  mode: "",
  token: void 0,
  last: "",
  open: /* @__PURE__ */ new Set(),
  /** токен, выделенный игроком: цель атаки */
  target: void 0,
  feed: [],
  settings: settingsOf(void 0)
};
var app = document.getElementById("app");
var itemRules = { packs: {}, items: {} };
var esc2 = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => `&#${c.charCodeAt(0)};`);
var isGM = () => st.me.role === "GM";
var present = (id) => id === st.me.id || st.party.some((p) => p.id === id);
function mySlug() {
  return Object.entries(st.claims).find(([, c]) => c.id === st.me.id)?.[0];
}
function current2() {
  const slug = isGM() ? st.selected : mySlug();
  return st.sheets.find((s) => s.slug === slug);
}
function applyMode(expr, kind) {
  if (!st.mode || !["attack", "check", "save", "init"].includes(kind)) return expr;
  return expr.replace(/^1d20/, st.mode === "adv" ? "2d20kh1" : "2d20kl1");
}
async function doRoll(spec, spent) {
  const sheet = current2();
  if (!sheet) return;
  const expr = applyMode(spec.expr, spec.kind);
  const r = roll(expr);
  const msg = {
    player: st.me.name,
    character: sheet.name,
    label: spec.label,
    expr,
    total: r.total,
    detail: r.detail,
    d20: r.d20,
    d20all: r.d20all,
    kind: spec.kind,
    id: crypto.randomUUID().slice(0, 8),
    mode: expr !== spec.expr ? st.mode : void 0,
    target: spec.kind === "attack" ? st.target : void 0,
    spent: spent || void 0
  };
  st.last = shortText(msg);
  if (spec.kind === "init" && st.token) {
    await updateToken(st.token.id, (d) => {
      const prev = d.metadata[KEY.init];
      d.metadata[KEY.init] = { count: String(r.total), active: prev?.active ?? false };
    });
  }
  await lib_default.broadcast.sendMessage(KEY.rollChannel, msg, { destination: "ALL" });
  render();
}
async function spendRes(key) {
  const sheet = current2();
  if (!sheet) return "";
  if (!st.token) return "\u26A0\uFE0F \u0442\u043E\u043A\u0435\u043D\u0430 \u043D\u0435\u0442 \u2014 \u043D\u0435 \u0441\u043F\u0438\u0441\u0430\u043D\u043E";
  let note = "";
  await updateToken(st.token.id, (d) => {
    const tag = tagOf(d);
    const r = spend(sheet, tag.used ?? {}, key);
    note = r.ok ? r.note : `\u26A0\uFE0F ${r.note}`;
    d.metadata[KEY.token] = { ...tag, used: r.used };
  });
  return note;
}
async function cast(id) {
  const sheet = current2();
  const sp = sheet?.spells.find((x) => x.id === id);
  if (!sheet || !sp) return;
  const note = st.settings.autoSpend ? await spendRes(`spell:${id}`) : "";
  const text = `\u2728 ${sheet.name}: ${sp.name}${note ? ` \u2014 ${note}` : ""}`;
  st.last = text;
  await lib_default.broadcast.sendMessage(KEY.announce, text, { destination: "ALL" });
}
async function changeHp(kind) {
  const input = document.getElementById("hp-amount");
  const n = parseInt(input.value, 10);
  if (!st.token || !Number.isInteger(n) || n < 0) return;
  const b = bubblesOf(st.token);
  const s = { hp: b.health ?? 0, max: b["max health"], temp: b["temporary health"] ?? 0 };
  const r = kind === "dmg" ? applyDamage(s, n) : kind === "heal" ? applyHeal(s, n) : applyTemp(s, n);
  await updateToken(st.token.id, (d) => {
    d.metadata[KEY.bubbles] = { ...bubblesOf(d), health: r.hp, "temporary health": r.temp };
  });
  input.value = "";
}
async function setUsed(key, delta, max) {
  if (!st.token) return;
  await updateToken(st.token.id, (d) => {
    const tag = tagOf(d);
    const used = { ...tag.used ?? {} };
    used[key] = Math.min(max, Math.max(0, (used[key] ?? 0) + delta));
    d.metadata[KEY.token] = { ...tag, used };
  });
}
async function rest(kind) {
  const sheet = current2();
  if (!st.token || !sheet) return;
  await updateToken(st.token.id, (d) => {
    const tag = tagOf(d);
    d.metadata[KEY.token] = { ...tag, used: afterRest(sheet, tag.used ?? {}, kind) };
    if (kind === "long") {
      const b = bubblesOf(d);
      d.metadata[KEY.bubbles] = { ...b, health: b["max health"] ?? sheet.hp, "temporary health": 0 };
    }
  });
}
var invOf = (sheet) => (st.token ? tagOf(st.token).inv : void 0) ?? sheet.inventory;
async function setInv(fn) {
  const sheet = current2();
  if (!st.token || !sheet) throw new Error("\u0442\u043E\u043A\u0435\u043D \u0433\u0435\u0440\u043E\u044F \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D \u043D\u0430 \u0441\u0446\u0435\u043D\u0435 \u2014 \u0432\u0435\u0449\u0438 \u043D\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u0442\u0441\u044F");
  await updateToken(st.token.id, (d) => {
    const tag = tagOf(d);
    const before = tag.inv ?? sheet.inventory;
    const inv = fn(before);
    d.metadata[KEY.token] = { ...tag, inv };
    const was = withGear(sheet, before, itemRules).ac, now = withGear(sheet, inv, itemRules).ac;
    if (was !== now) {
      const b = bubblesOf(d);
      d.metadata[KEY.bubbles] = { ...b, "armor class": now };
    }
  });
}
var btn = (label, action, data = {}, cls = "") => `<button class="${cls}" data-a="${action}" ${Object.entries(data).map(([k, v]) => `data-${k}="${esc2(v)}"`).join(" ")}>${label}</button>`;
var rollBtn = (spec, label = spec.expr, spendKey) => btn(esc2(label), "roll", { expr: spec.expr, label: spec.label, kind: spec.kind, ...spendKey ? { spend: spendKey } : {} }, "roll");
var spellRolls = (sp) => sp.rolls.map((r, i) => rollBtn(r, r.expr, i === 0 ? `spell:${sp.id}` : void 0)).join("");
var featRolls = (f) => f.rolls.map((r, i) => rollBtn(r, r.expr, i === 0 && f.uses ? `feat:${f.id}` : void 0)).join("");
function boxes(key, max, used) {
  let h = "";
  for (let i = 0; i < max; i++) {
    h += `<span class="box ${i < used ? "used" : ""}" data-a="use" data-key="${esc2(key)}" data-max="${max}" data-d="${i < used ? -1 : 1}"></span>`;
  }
  return h;
}
function windowButtons() {
  const b = [
    !winEnabled("feed") ? btn("\u{1F3B2} \u041E\u043A\u043D\u043E \u0431\u0440\u043E\u0441\u043A\u043E\u0432", "win", { w: "feed" }) : "",
    isGM() && !winEnabled("gm") ? btn("\u2694\uFE0F \u041E\u043A\u043D\u043E \u043C\u0430\u0441\u0442\u0435\u0440\u0430", "win", { w: "gm" }) : ""
  ].join("");
  return b ? `<div class="row">${b}</div>` : "";
}
function pickerView() {
  const rows = st.sheets.map((s) => {
    const c = st.claims[s.slug];
    const free = !c || !present(c.id);
    const who = c ? `${esc2(c.name)}${present(c.id) ? "" : " (\u0432\u044B\u0448\u0435\u043B)"}` : "\u0441\u0432\u043E\u0431\u043E\u0434\u0435\u043D";
    if (isGM()) {
      const players = st.party.filter((p) => p.role === "PLAYER");
      const chips = players.map((p) => btn(esc2(p.name), "assign", { slug: s.slug, id: p.id }, c?.id === p.id ? "on" : "")).join("");
      const gone = c && !present(c.id) ? `<small>\u0431\u044B\u043B\u043E: ${esc2(c.name)} (\u0432\u044B\u0448\u0435\u043B)</small>` : "";
      return `<div class="pick col ${st.selected === s.slug ? "sel" : ""}">
        <div class="pick-name" data-a="select" data-slug="${s.slug}"><b>${esc2(s.name)}</b><small>${esc2(s.title)} \xB7 \u043E\u0442\u043A\u0440\u044B\u0442\u044C \u043B\u0438\u0441\u0442</small></div>
        <div class="row">${chips || "<small>\u0438\u0433\u0440\u043E\u043A\u043E\u0432 \u043F\u043E\u043A\u0430 \u043D\u0435\u0442</small>"}${c ? btn("\u043D\u0438\u043A\u043E\u043C\u0443", "assign", { slug: s.slug, id: "" }, "link") : ""}</div>${gone}</div>`;
    }
    return `<div class="pick"><div class="pick-name"><b>${esc2(s.name)}</b><small>${esc2(s.title)} \xB7 ${who}</small></div>
      ${free ? btn("\u0412\u0437\u044F\u0442\u044C", "take", { slug: s.slug }) : ""}</div>`;
  });
  const head = isGM() ? "<h3>\u0413\u0435\u0440\u043E\u0438 \u2014 \u043A\u043E\u043C\u0443 \u043E\u0442\u0434\u0430\u0442\u044C</h3>" : "<h3>\u0412\u044B\u0431\u0435\u0440\u0438 \u0433\u0435\u0440\u043E\u044F</h3>";
  return head + windowButtons() + rows.join("");
}
function sheetView(s) {
  const tag = st.token ? tagOf(st.token) : {};
  const used = tag.used ?? {};
  const b = bubblesOf(st.token);
  const hp = b.health ?? s.hp;
  const max = b["max health"] ?? s.hp;
  const temp = b["temporary health"] ?? 0;
  const pct = Math.max(0, Math.min(100, hp / max * 100));
  const ac = b["armor class"] ?? s.ac;
  const head = `
    <div class="head">
      <div><b class="nm">${esc2(s.name)}</b><small>${esc2(s.title)}</small></div>
      ${isGM() ? btn("\u2190 \u0433\u0435\u0440\u043E\u0438", "back") : btn("\u043E\u0442\u043A\u0430\u0437\u0430\u0442\u044C\u0441\u044F", "release", { slug: s.slug }, "link")}
    </div>
    ${st.token ? "" : `<div class="warn">\u0422\u043E\u043A\u0435\u043D \xAB${esc2(s.name)}\xBB \u043D\u0435 \u043D\u0430\u0439\u0434\u0435\u043D \u043D\u0430 \u0441\u0446\u0435\u043D\u0435 \u2014 HP \u0438 \u0441\u0447\u0451\u0442\u0447\u0438\u043A\u0438 \u043D\u0435 \u0441\u043E\u0445\u0440\u0430\u043D\u044F\u044E\u0442\u0441\u044F.</div>`}
    <div class="hp"><div class="bar" style="width:${pct}%"></div><span>HP ${hp}/${max}${temp ? ` +${temp}` : ""}</span></div>
    <div class="row">
      <input id="hp-amount" type="number" min="0" placeholder="0">
      ${btn("\u0423\u0440\u043E\u043D", "hp", { k: "dmg" })}${btn("\u041B\u0435\u0447\u0435\u043D\u0438\u0435", "hp", { k: "heal" })}${btn("\u0412\u0440\u0435\u043C.", "hp", { k: "temp" })}
    </div>
    <div class="stats">
      <div><small>\u041A\u0414</small><b>${ac}</b></div>
      <div><small>\u0421\u043A\u043E\u0440\u043E\u0441\u0442\u044C</small><b>${s.speed}</b></div>
      <div><small>\u0418\u043D\u0438\u0446.</small>${rollBtn({ label: "\u0418\u043D\u0438\u0446\u0438\u0430\u0442\u0438\u0432\u0430", expr: `1d20${signed2(s.init)}`, kind: "init" }, signed2(s.init))}</div>
      <div><small>\u041C\u0430\u0441\u0442\u0435\u0440\u0441\u0442\u0432\u043E</small><b>${signed2(s.prof)}</b></div>
      <div><small>\u041F\u0430\u0441\u0441. \u0432\u043D\u0438\u043C.</small><b>${s.passive}</b></div>
    </div>
    <div class="row mode">
      ${btn("\u041E\u0431\u044B\u0447\u043D\u044B\u0439", "mode", { m: "" }, st.mode === "" ? "on" : "")}
      ${btn("\u041F\u0440\u0435\u0438\u043C\u0443\u0449\u0435\u0441\u0442\u0432\u043E", "mode", { m: "adv" }, st.mode === "adv" ? "on" : "")}
      ${btn("\u041F\u043E\u043C\u0435\u0445\u0430", "mode", { m: "dis" }, st.mode === "dis" ? "on" : "")}
    </div>
    ${st.settings.autoAttack ? `<div class="target ${st.target ? "on" : ""}">${st.target ? `\u{1F3AF} \u0426\u0435\u043B\u044C: <b>${esc2(st.target.name)}</b> \u2014 \u0430\u0442\u0430\u043A\u0430 \u043F\u043E\u0441\u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F \u0441\u0430\u043C\u0430` : "\u{1F3AF} \u0412\u044B\u0434\u0435\u043B\u0438 \u0442\u043E\u043A\u0435\u043D \u0432\u0440\u0430\u0433\u0430 \u2014 \u0438 \u0430\u0442\u0430\u043A\u0430 \u043F\u043E\u0441\u0447\u0438\u0442\u0430\u0435\u0442\u0441\u044F \u0441\u0430\u043C\u0430"}</div>` : ""}
    ${lastCard()}
    <div class="tabs">${TABS.filter(([t]) => t !== "magic" || s.casting).map(([t, n]) => btn(n, "tab", { t }, st.tab === t ? "on" : "")).join("")}</div>`;
  let body = "";
  if (st.tab === "fight") {
    body = s.attacks.map((a) => `
      <div class="card"><div class="ttl">${a.inHand ? "\u270B " : ""}${esc2(a.name)}${a.range ? ` <small>${esc2(a.range)}</small>` : ""}</div>
        <div class="row">${rollBtn(a.rolls[0], `\u0430\u0442\u0430\u043A\u0430 ${signed2(a.bonus)}`)}${rollBtn(a.rolls[1], `${a.damage} ${a.type}`)}</div>
        ${a.note ? `<small>${esc2(a.note)}</small><br>` : ""}
        ${a.mastery ? `<small>\u041F\u0440\u0438\u0451\u043C \xAB${esc2(a.mastery.name)}\xBB: ${esc2(a.mastery.text)}</small>` : ""}</div>`).join("");
    const combat = s.spells.filter((x) => x.rolls.length);
    body += combat.map((sp) => `<div class="card"><div class="ttl">${esc2(sp.name)} <small>${esc2(sp.info)}</small></div>
      <div class="row">${spellRolls(sp)}</div></div>`).join("");
    body += s.features.filter((f) => f.rolls.length).map((f) => `<div class="card"><div class="ttl">${esc2(f.name)}</div>
      <div class="row">${featRolls(f)}${f.uses ? `<span class="boxes">${boxes(f.id, f.uses, used[f.id] ?? 0)}</span>` : ""}</div></div>`).join("");
    if (s.tips.length) body += `<div class="card"><div class="ttl">\u041C\u043E\u0439 \u0445\u043E\u0434</div><ol>${s.tips.map((t) => `<li>${esc2(t)}</li>`).join("")}</ol></div>`;
  } else if (st.tab === "skills") {
    body = `<table><tr><th></th><th>\u0437\u043D\u0430\u0447.</th><th>\u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430</th><th>\u0441\u043F\u0430\u0441\u0431\u0440\u043E\u0441\u043E\u043A</th></tr>${s.abilities.map((a) => `
      <tr><td>${esc2(a.name)}</td><td>${a.score}</td>
      <td>${rollBtn({ label: `${a.name}: \u043F\u0440\u043E\u0432\u0435\u0440\u043A\u0430`, expr: `1d20${signed2(a.mod)}`, kind: "check" }, signed2(a.mod))}</td>
      <td>${rollBtn({ label: `${a.name}: \u0441\u043F\u0430\u0441\u0431\u0440\u043E\u0441\u043E\u043A`, expr: `1d20${signed2(a.save)}`, kind: "save" }, signed2(a.save))}${a.saveProf ? " \u25CF" : ""}</td></tr>`).join("")}</table>
      <table>${s.skills.map((k) => `<tr class="${k.prof}"><td>${k.prof === "exp" ? "\u25C6" : k.prof ? "\u25CF" : ""} ${esc2(k.name)} <small>${k.ability}</small></td>
      <td>${rollBtn({ label: k.name, expr: `1d20${signed2(k.bonus)}`, kind: "check" }, signed2(k.bonus))}</td></tr>`).join("")}</table>`;
  } else if (st.tab === "magic" && s.casting) {
    const c = s.casting;
    body = `<div class="card">\u0421\u041B \u0441\u043F\u0430\u0441\u0431\u0440\u043E\u0441\u043A\u0430 <b>${c.dc}</b> \xB7 \u0430\u0442\u0430\u043A\u0430 <b>${signed2(c.attack)}</b> \xB7 \u0445\u0430\u0440\u0430\u043A\u0442\u0435\u0440\u0438\u0441\u0442\u0438\u043A\u0430 ${esc2(c.ability)}
      ${Object.entries(c.slots).map(([lvl, n]) => `<div>\u042F\u0447\u0435\u0439\u043A\u0438 ${lvl} \u043A\u0440\u0443\u0433\u0430: ${boxes(`slot${lvl}`, n, used[`slot${lvl}`] ?? 0)}</div>`).join("")}</div>`;
    body += s.spells.map((sp) => {
      const key = `sp:${sp.id}`;
      const open = st.open.has(key);
      return `<div class="card"><div class="ttl" data-a="toggle" data-key="${key}">${open ? "\u25BE" : "\u25B8"} ${esc2(sp.name)} <small>${esc2(sp.info)}</small></div>
        ${sp.free ? `<div><small>${esc2(sp.free.note ?? "\u0431\u0435\u0441\u043F\u043B\u0430\u0442\u043D\u043E")}: ${sp.free.uses} \u0440\u0430\u0437 \u0434\u043E ${sp.free.reset === "long" ? "\u0434\u043B\u0438\u043D\u043D\u043E\u0433\u043E" : "\u043A\u043E\u0440\u043E\u0442\u043A\u043E\u0433\u043E"} \u043E\u0442\u0434\u044B\u0445\u0430</small> ${boxes(`free:${sp.id}`, sp.free.uses, used[`free:${sp.id}`] ?? 0)}</div>` : ""}
        ${sp.rolls.length ? `<div class="row">${spellRolls(sp)}</div>` : sp.level > 0 ? `<div class="row">${btn("\u2728 \u041F\u0440\u0438\u043C\u0435\u043D\u0438\u0442\u044C", "cast", { id: sp.id }, "roll")}</div>` : ""}
        ${open ? `<p>${esc2(sp.text)}</p>` : ""}</div>`;
    }).join("");
  } else if (st.tab === "features") {
    body = s.features.map((f) => `<div class="card"><div class="ttl">${esc2(f.name)}</div><p>${esc2(f.text)}</p>
      ${f.uses ? `<div>${boxes(f.id, f.uses, used[f.id] ?? 0)} <small>\u0434\u043E ${f.reset === "long" ? "\u0434\u043B\u0438\u043D\u043D\u043E\u0433\u043E" : "\u043A\u043E\u0440\u043E\u0442\u043A\u043E\u0433\u043E"} \u043E\u0442\u0434\u044B\u0445\u0430</small></div>` : ""}
      ${f.pool ? `<div>\u0417\u0430\u043F\u0430\u0441: <b>${f.pool - (used[f.id] ?? 0)}</b>/${f.pool} ${btn("\u22121", "use", { key: f.id, max: String(f.pool), d: "1" })}${btn("+1", "use", { key: f.id, max: String(f.pool), d: "-1" })}</div>` : ""}
      ${f.rolls.length ? `<div class="row">${featRolls(f)}</div>` : ""}</div>`).join("");
    body += isGM() ? `<div class="row">${btn("\u041A\u043E\u0440\u043E\u0442\u043A\u0438\u0439 \u043E\u0442\u0434\u044B\u0445", "rest", { k: "short" })}${btn("\u0414\u043B\u0438\u043D\u043D\u044B\u0439 \u043E\u0442\u0434\u044B\u0445", "rest", { k: "long" })}</div>` : `<small>\u041E\u0442\u0434\u044B\u0445 \u043E\u0431\u044A\u044F\u0432\u043B\u044F\u0435\u0442 \u043C\u0430\u0441\u0442\u0435\u0440 \u2014 \u044F\u0447\u0435\u0439\u043A\u0438 \u0438 \u0437\u0430\u0440\u044F\u0434\u044B \u0432\u043E\u0441\u0441\u0442\u0430\u043D\u043E\u0432\u044F\u0442\u0441\u044F \u0441\u0430\u043C\u0438.</small>`;
  } else if (st.tab === "items") {
    body = itemsView(s);
  } else if (st.tab === "feed") {
    body = `<div class="row">${btn("\u29C9 \u041E\u0442\u043A\u0440\u044B\u0442\u044C \u043B\u0435\u043D\u0442\u0443 \u043E\u0442\u0434\u0435\u043B\u044C\u043D\u044B\u043C \u043E\u043A\u043D\u043E\u043C", "win", { w: "feed" })}</div>${feedView(st.feed)}`;
  } else {
    body = `${s.about ? `<p>${esc2(s.about)}</p>` : ""}
      ${s.senses || s.resist?.length ? `<p>${esc2([s.senses, s.resist?.length ? `\u0421\u043E\u043F\u0440\u043E\u0442\u0438\u0432\u043B\u0435\u043D\u0438\u0435: ${s.resist.join(", ")}` : ""].filter(Boolean).join(" \xB7 "))}</p>` : ""}
      ${s.acNote ? `<p><small>\u041A\u0414: ${esc2(s.acNote)}</small></p>` : ""}
      <div class="card"><div class="ttl">\u0418\u0441\u0442\u043E\u0440\u0438\u044F</div><ul>${s.story.map((x) => `<li>${esc2(x)}</li>`).join("")}</ul></div>
      <div class="card"><a href="${new URL("../chronicle/", location.href).href}" target="_blank" rel="noopener">\u{1F4D6} \u0425\u0440\u043E\u043D\u0438\u043A\u0430 \u043A\u0430\u043C\u043F\u0430\u043D\u0438\u0438 \u2014 \u0433\u043B\u0430\u0432\u044B \u043F\u0440\u043E\u0448\u043B\u044B\u0445 \u0441\u0435\u0441\u0441\u0438\u0439</a></div>`;
  }
  return head + `<div class="body">${body}</div>`;
}
function lastCard() {
  if (st.last.startsWith("\u274C")) return `<div class="last">${esc2(st.last)}</div>`;
  const name = current2()?.name;
  const e = st.feed.find((x) => x.type === "roll" && x.roll.character === name);
  return e && Date.now() - e.t < 10 * 6e4 ? feedCard(e) : "";
}
function itemsView(s) {
  const inv = invOf(s);
  const coins = COINS.map(([c, n]) => `<span class="coin"><b>${inv.money[c]}</b> ${n}
    ${btn("\u2212", "coin", { c, d: "-1" })}${btn("+", "coin", { c, d: "1" })}</span>`).join("");
  let h = `<div class="card"><div class="ttl">\u041A\u0414 ${s.ac}</div><small>${esc2(s.acNote ?? "")}</small>
    ${s.gearWarn.map((w) => `<div class="warn">${esc2(w)}</div>`).join("")}</div>`;
  h += `<div class="card"><div class="ttl">\u0414\u0435\u043D\u044C\u0433\u0438</div><div class="row">${coins}</div></div>`;
  for (const [kind, title] of KINDS) {
    const list = inv.items.filter((i) => i.kind === kind && !i.pack);
    if (list.length) h += `<div class="card"><div class="ttl">${title}</div>${list.map(itemRow).join("")}</div>`;
  }
  const packs = [...new Set(inv.items.filter((i) => i.pack).map((i) => i.pack))];
  for (const p of packs) {
    const key = `pack:${p}`;
    const open = st.open.has(key);
    const list = inv.items.filter((i) => i.pack === p);
    h += `<div class="card"><div class="ttl" data-a="toggle" data-key="${esc2(key)}">${open ? "\u25BE" : "\u25B8"} ${esc2(p)} <small>${list.length} \u043F\u0440\u0435\u0434\u043C.</small></div>
      ${open ? list.map(itemRow).join("") : ""}</div>`;
  }
  h += `<div class="card"><div class="ttl">\u0414\u043E\u0431\u0430\u0432\u0438\u0442\u044C</div><div class="row">
    <input id="add-name" list="item-list" placeholder="\u041D\u0430\u0447\u043D\u0438 \u0432\u0432\u043E\u0434\u0438\u0442\u044C: \u043C\u0435\u0447, \u043A\u043E\u043B\u044C\u0447\u0443\u0433\u0430\u2026" style="flex:1"><input id="add-qty" type="number" min="1" value="1" style="width:56px">
    ${btn("+", "add")}</div>
    <div class="row"><small>\u041D\u0435\u0442 \u0432 \u0441\u043F\u0438\u0441\u043A\u0435 \u2014 \u0431\u0443\u0434\u0435\u0442 \u0441\u0432\u043E\u0439 \u043F\u0440\u0435\u0434\u043C\u0435\u0442, \u0440\u0430\u0437\u0434\u0435\u043B:</small>
    <select id="add-kind">${KINDS.map(([k, n]) => `<option value="${k}" ${k === "gear" ? "selected" : ""}>${n}</option>`).join("")}</select></div>
    <datalist id="item-list">${Object.values(itemRules.items).map((i) => `<option value="${esc2(i.name)}">`).join("")}</datalist></div>`;
  return h;
}
var EQUIP = { weapon: ["\u0432 \u0440\u0443\u043A\u0438", "\u0443\u0431\u0440\u0430\u0442\u044C"], armor: ["\u043D\u0430\u0434\u0435\u0442\u044C", "\u0441\u043D\u044F\u0442\u044C"], clothing: ["\u043D\u0430\u0434\u0435\u0442\u044C", "\u0441\u043D\u044F\u0442\u044C"] };
function itemRow(i) {
  const key = `it:${i.id}`;
  const open = st.open.has(key);
  const stats = statLine(i.name, itemRules);
  const eq = EQUIP[i.kind];
  return `<div class="item ${i.qty === 0 ? "empty" : ""}">
    <span class="iname" ${i.text ? `data-a="toggle" data-key="${esc2(key)}"` : ""}>${i.equipped ? i.kind === "weapon" ? "\u270B " : "\u25C9 " : ""}${esc2(i.name)}${i.text ? " \u24D8" : ""}</span>
    <span class="ictl">
      ${i.roll ? rollBtn({ label: i.name, expr: i.roll, kind: "other" }) : ""}
      ${eq ? btn(i.equipped ? eq[1] : eq[0], "equip", { id: i.id }, "link") : ""}
      ${btn("\u2212", "qty", { id: i.id, d: "-1" })}<b class="qty">${i.qty}</b>${btn("+", "qty", { id: i.id, d: "1" })}
      ${btn("\u2715", "drop", { id: i.id }, "link")}
    </span></div>
    ${stats ? `<div class="istat">${esc2(stats)}</div>` : ""}
    ${open && i.text ? `<p class="itext">${esc2(i.text)}</p>` : ""}`;
}
function render() {
  const s = current2();
  app.innerHTML = s ? sheetView(withGear(s, invOf(s), itemRules)) : pickerView();
}
app.addEventListener("click", async (e) => {
  const el = e.target.closest("[data-a]");
  if (!el) return;
  const d = el.dataset;
  try {
    switch (d.a) {
      case "roll": {
        const spent = d.spend && st.settings.autoSpend ? await spendRes(d.spend) : void 0;
        await doRoll({ expr: d.expr, label: d.label, kind: d.kind }, spent);
        break;
      }
      case "cast":
        await cast(d.id);
        break;
      case "take":
        await setClaim(d.slug, { id: st.me.id, name: st.me.name });
        break;
      case "release":
        await setClaim(d.slug, null);
        break;
      case "assign": {
        const p = st.party.find((x) => x.id === d.id);
        await setClaim(d.slug, p ? { id: p.id, name: p.name } : null);
        break;
      }
      case "select":
        st.selected = d.slug;
        st.last = "";
        await refreshToken();
        break;
      case "back":
        st.selected = "";
        break;
      case "win":
        await openWindow(d.w);
        break;
      case "tab":
        st.tab = d.t;
        break;
      case "mode":
        st.mode = d.m;
        break;
      case "toggle":
        st.open.has(d.key) ? st.open.delete(d.key) : st.open.add(d.key);
        break;
      case "hp":
        await changeHp(d.k);
        break;
      case "use":
        await setUsed(d.key, parseInt(d.d), parseInt(d.max));
        break;
      case "rest":
        await rest(d.k);
        break;
      case "qty":
        await setInv((inv) => changeQty(inv, d.id, parseInt(d.d)));
        break;
      case "equip":
        await setInv((inv) => toggleEquipped(inv, d.id, itemRules));
        break;
      case "drop":
        await setInv((inv) => removeItem(inv, d.id));
        break;
      case "coin":
        await setInv((inv) => changeMoney(inv, d.c, parseInt(d.d)));
        break;
      case "add": {
        const name = document.getElementById("add-name").value.trim();
        const qty = Math.max(1, parseInt(document.getElementById("add-qty").value, 10) || 1);
        if (!name) break;
        const kind = document.getElementById("add-kind").value;
        await setInv((inv) => addItem(inv, name, qty, itemRules, { kind }));
        break;
      }
    }
  } catch (err) {
    st.last = `\u274C ${err instanceof Error ? err.message : String(err?.message ?? err)}`;
  }
  render();
});
async function refreshToken() {
  const s = current2();
  st.token = s ? await findToken(s) : void 0;
}
async function refreshTarget() {
  const ids = (await lib_default.player.getSelection() ?? []).filter((id) => id !== st.token?.id);
  if (!ids.length) {
    st.target = void 0;
    return;
  }
  const items = await lib_default.scene.items.getItems(ids);
  const t = items.find((i) => i.layer === "CHARACTER");
  st.target = t ? { id: t.id, name: t.name } : void 0;
}
async function refresh() {
  const roomMeta = await lib_default.room.getMetadata();
  st.feed = feedOf(roomMeta);
  st.settings = settingsOf(roomMeta[KEY.settings]);
  st.claims = await getClaims();
  st.party = await lib_default.party.getPlayers();
  st.me = { id: lib_default.player.id, name: await lib_default.player.getName(), role: await lib_default.player.getRole() };
  await refreshToken();
  await refreshTarget().catch(() => st.target = void 0);
  if (!["hp-amount", "add-name", "add-qty", "add-kind"].includes(document.activeElement?.id ?? "")) render();
}
lib_default.onReady(async () => {
  const data = await loadSheets();
  st.sheets = data.sheets;
  itemRules = data.itemRules;
  await refresh();
  if (winEnabled("feed")) openWindow("feed").catch((e) => console.warn("[\u043E\u043A\u043D\u043E \u0431\u0440\u043E\u0441\u043A\u043E\u0432]", e));
  if (isGM() && winEnabled("gm")) openWindow("gm").catch((e) => console.warn("[\u043E\u043A\u043D\u043E \u043C\u0430\u0441\u0442\u0435\u0440\u0430]", e));
  lib_default.room.onMetadataChange(refresh);
  lib_default.party.onChange(refresh);
  lib_default.player.onChange(refresh);
  lib_default.scene.items.onChange(refresh);
  lib_default.scene.onReadyChange(refresh);
});
