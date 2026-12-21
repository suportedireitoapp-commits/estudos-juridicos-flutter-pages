// Compiles a dart2wasm-generated main module from `source` which can then
// be instantiated via the `instantiate` method.
//
// `source` needs to be a `Response` object (or promise thereof) e.g. created
// via the `fetch()` JS API.
export async function compileStreaming(source) {
  const builtins = {builtins: ['js-string'], importedStringConstants: ''};
  return new CompiledApp(
      await _compileStreaming(source, builtins), builtins);
}

// Compiles a dart2wasm-generated wasm module from `bytes` which is then
// instantiable via the `instantiate` method.
export async function compile(bytes) {
  const builtins = {builtins: ['js-string'], importedStringConstants: ''};
  return new CompiledApp(await WebAssembly.compile(bytes, builtins), builtins);
}

let _isCompileStreamingSupported;
async function _compileStreaming(source, builtins) {
  _isCompileStreamingSupported ??= WebAssembly.compileStreaming(
    new Response(
      new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,2,23,1,14,119,97,115,109,58,106,115,45,115,116,114,105,110,103,4,99,97,115,116,0,0]),
      {headers: {'Content-Type': 'application/wasm'}},
    ),
    builtins,
  ).then(() => false, (e) => e instanceof WebAssembly.CompileError);
  if (await _isCompileStreamingSupported) {
    return WebAssembly.compileStreaming(source, builtins);
  }
  return WebAssembly.compile(await (await source).arrayBuffer(), builtins);
}

class CompiledApp {
  constructor(module, builtins) {
    this.module = module;
    this.builtins = builtins;
  }

  // The second argument is an options object containing:
  // `loadDeferredModules` is a JS function that takes an array of module names
  //   matching wasm files produced by the dart2wasm compiler. It also takes a
  //   callback that should be invoked for each loaded module with 2 arguments:
  //   (1) the module name, (2) the loaded module in a format supported by
  //   `WebAssembly.compile` or `WebAssembly.compileStreaming`. The callback
  //   returns a Promise that resolves when the module is instantiated.
  //   loadDeferredModules should return a Promise that resolves when all the
  //   modules have been loaded and the callback promises have resolved.
  // `loadDeferredId` is a JS function that takes load ID produced by the
  //   compiler when the `use-load-ids` option is passed. Each load ID maps to
  //   one or more wasm files as specified in the emitted JSON file. It also
  //   takes a callback that should be invoked for each loaded module with 2
  //   arguments: (1) the module name, (2) the loaded module in a format
  //   supported by `WebAssembly.compile` or `WebAssembly.compileStreaming`.
  //   The callback returns a Promise that resolves when the module is
  //   instantiated.
  //   loadDeferredId should return a Promise that resolves when all the
  //   modules have been loaded and the callback promises have resolved.
  async instantiate(additionalImports, {loadDeferredModules, loadDeferredId} = {}) {
    let dartInstance;

    // Prints to the console
    function printToConsole(value) {
      if (typeof dartPrint == "function") {
        dartPrint(value);
        return;
      }
      if (typeof console == "object" && typeof console.log != "undefined") {
        console.log(value);
        return;
      }
      if (typeof print == "function") {
        print(value);
        return;
      }

      throw "Unable to print message: " + value;
    }

    // A special symbol attached to functions that wrap Dart functions.
    const jsWrappedDartFunctionSymbol = Symbol("JSWrappedDartFunction");

    function finalizeWrapper(dartFunction, wrapped) {
      wrapped.dartFunction = dartFunction;
      wrapped[jsWrappedDartFunctionSymbol] = true;
      return wrapped;
    }

    // Imports
    const dart2wasm = {
            AB: b => !!b,
      AC: Function.prototype.call.bind(DataView.prototype.setInt16),
      AD: x0 => x0.height,
      AE: x0 => x0.documentElement,
      AF: x0 => x0.clientY,
      AG: (x0,x1) => x0.decode(x1),
      AH: x0 => x0.maxWidth,
      AI: (a, l) => a.length = l,
      AJ: x0 => x0.contentWindow,
      AK: () => new Array(),
      AL: (x0,x1) => x0.append(x1),
      AM: (x0,x1) => { x0.max = x1 },
      AN: () => new webkitSpeechRecognition(),
      AO: x0 => x0.destination,
      AP: (x0,x1) => x0.item(x1),
      AQ: (x0,x1) => { x0.rate = x1 },
      AR: x0 => x0.hints,
      AS: x0 => x0.apiKey,
      AT: x0 => globalThis.MediaRecorder.isTypeSupported(x0),
      B: s => printToConsole(s),
      BB: () => globalThis.document,
      BC: Function.prototype.call.bind(DataView.prototype.setUint16),
      BD: x0 => x0.width,
      BE: x0 => x0.computedStyleMap(),
      BF: x0 => x0.clientX,
      BG: (x0,x1) => x0.adoptText(x1),
      BH: x0 => x0.minHeight,
      BI: (x0,x1,x2,x3) => x0.sendCommand(x1,x2,x3),
      BJ: (o, p, v) => o[p] = v,
      BK: (x0,x1) => new WebSocket(x0,x1),
      BL: (x0,x1,x2) => x0.insertRule(x1,x2),
      BM: (x0,x1) => { x0.disabled = x1 },
      BN: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      BO: (x0,x1) => { x0.onmessage = x1 },
      BP: x0 => x0.nonce,
      BQ: (x0,x1) => { x0.voice = x1 },
      BR: x0 => x0.tenantId,
      BS: x0 => x0.options,
      BT: x0 => new Event(x0),
      C: Function.prototype.call.bind(Number.prototype.toString),
      CB: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      CC: Function.prototype.call.bind(DataView.prototype.setUint8),
      CD: x0 => x0.screen,
      CE: (x0,x1) => x0.get(x1),
      CF: x0 => x0.changedTouches,
      CG: x0 => x0.first(),
      CH: x0 => x0.minWidth,
      CI: () => globalThis.PdfiumWasmCommunicator,
      CJ: (x0,x1) => { x0.allow = x1 },
      CK: x0 => x0.reason,
      CL: (x0,x1) => x0.add(x1),
      CM: (x0,x1) => { x0.scrollLeft = x1 },
      CN: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      CO: x0 => x0.port,
      CP: x0 => x0.length,
      CQ: x0 => x0.name,
      CR: x0 => x0.phoneNumber,
      CS: (x0,x1) => x0.removeChild(x1),
      CT: x0 => x0.type,
      D: Function.prototype.call.bind(BigInt.prototype.toString),
      DB: (x0,x1) => x0.focus(x1),
      DC: Function.prototype.call.bind(DataView.prototype.setInt8),
      DD: o => {
        if (o === null || o === undefined) return 0;
        if (typeof(o) === 'string') return 1;
        return 2;
      },
      DE: (o, p) => p in o,
      DF: x0 => x0.key,
      DG: x0 => x0.next(),
      DH: (x0,x1) => x0.removeProperty(x1),
      DI: x0 => new WeakRef(x0),
      DJ: (x0,x1) => { x0.border = x1 },
      DK: x0 => x0.code,
      DL: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      DM: (x0,x1) => { x0.spellcheck = x1 },
      DN: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      DO: (x0,x1) => x0.addModule(x1),
      DP: (x0,x1) => { x0.src = x1 },
      DQ: (x0,x1) => { x0.lang = x1 },
      DR: x0 => x0.email,
      DS: x0 => x0.firstChild,
      DT: x0 => x0.orientation,
      E: (exn) => {
        let stackString = exn.toString();
        let frames = stackString.split('\n');
        let drop = 4;
        if (frames[0].startsWith('Error')) {
            drop += 1;
        }
        return frames.slice(drop).join('\n');
      },
      EB: () => ({}),
      EC: Function.prototype.call.bind(DataView.prototype.getInt8),
      ED: x0 => x0.tabIndex,
      EE: (x0,x1) => { x0.textContent = x1 },
      EF: x0 => x0.identifier,
      EG: x0 => x0.current(),
      EH: (x0,x1) => x0.add(x1),
      EI: x0 => x0.deref(),
      EJ: (x0,x1) => { x0.height = x1 },
      EK: (x0,x1,x2) => x0.close(x1,x2),
      EL: x0 => x0.preventDefault(),
      EM: (x0,x1) => { x0.disabled = x1 },
      EN: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      EO: x0 => ({parameterData: x0}),
      EP: (x0,x1) => { x0.defer = x1 },
      EQ: x0 => x0.pause(),
      ER: (x0,x1) => globalThis.firebase_auth.getMultiFactorResolver(x0,x1),
      ES: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      ET: x0 => x0.screen,
      F: () => new Error().stack,
      FB: (o, p, v) => o[p] = v,
      FC: o => {
        if (o === null || o === undefined) return 0;
        if (o instanceof Int8Array) return 1;
        return 2;
      },
      FD: (x0,x1) => x0.contains(x1),
      FE: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      FF: x0 => x0.touches,
      FG: (x0,x1) => new Intl.v8BreakIterator(x0,x1),
      FH: x0 => x0.data,
      FI: () => globalThis.WeakRef,
      FJ: (x0,x1) => { x0.width = x1 },
      FK: (x0,x1) => x0.close(x1),
      FL: x0 => x0.createRange(),
      FM: (x0,x1) => x0.getItem(x1),
      FN: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      FO: (x0,x1,x2) => new AudioWorkletNode(x0,x1,x2),
      FP: x0 => x0.trustedTypes,
      FQ: x0 => x0.cancel(),
      FR: x0 => x0.customData,
      FS: x0 => x0.parentNode,
      FT: x0 => x0.getTracks(),
      G: s => JSON.stringify(s),
      GB: () => [],
      GC: (o, start, length) => new Float64Array(o.buffer, o.byteOffset + start, length),
      GD: x0 => x0.activeElement,
      GE: x0 => x0.matches,
      GF: x0 => x0.pressure,
      GG: x0 => x0.v8BreakIterator,
      GH: (x0,x1) => x0.removeAttribute(x1),
      GI: (a, i) => a.splice(i, 1)[0],
      GJ: x0 => x0.style,
      GK: x0 => x0.close(),
      GL: (x0,x1) => x0.selectNode(x1),
      GM: x0 => x0.localStorage,
      GN: (x0,x1) => { x0.onnomatch = x1 },
      GO: x0 => x0.audioWorklet,
      GP: x0 => x0.trustedTypes,
      GQ: x0 => x0.resume(),
      GR: x0 => x0.message,
      GS: (x0,x1,x2) => x0.removeEventListener(x1,x2),
      GT: (x0,x1,x2) => x0.translate(x1,x2),
      H: Function.prototype.call.bind(Number.prototype.toString),
      HB: (a, i) => a.push(i),
      HC: (o, start, length) => new Float32Array(o.buffer, o.byteOffset + start, length),
      HD: x0 => x0.parentNode,
      HE: (x0,x1) => x0.matchMedia(x1),
      HF: x0 => x0.tiltY,
      HG: () => globalThis.Intl,
      HH: (x0,x1) => { x0.value = x1 },
      HI: (a, i) => a.splice(i, 1),
      HJ: (x0,x1) => { x0.id = x1 },
      HK: (x0,x1) => x0.send(x1),
      HL: x0 => x0.getSelection(),
      HM: (x0,x1,x2,x3) => x0.replaceState(x1,x2,x3),
      HN: (x0,x1) => { x0.onend = x1 },
      HO: x0 => x0.channelCount,
      HP: (wasmFunction,f) => finalizeWrapper(f, function() { return wasmFunction(f,arguments.length) }),
      HQ: (x0,x1) => x0.speak(x1),
      HR: x0 => x0.code,
      HS: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      HT: (x0,x1,x2) => x0.scale(x1,x2),
      I: Function.prototype.call.bind(String.prototype.indexOf),
      IB: x0 => new Int8Array(x0),
      IC: (o, start, length) => new Uint32Array(o.buffer, o.byteOffset + start, length),
      ID: x0 => x0.tagName,
      IE: x0 => x0.matches,
      IF: x0 => x0.tiltX,
      IG: (x0,x1) => x0.segment(x1),
      IH: (x0,x1) => { x0.value = x1 },
      II: a => a.pop(),
      IJ: (x0,x1) => x0.createElement(x1),
      IK: x0 => x0.readyState,
      IL: x0 => x0.removeAllRanges(),
      IM: x0 => x0.history,
      IN: (x0,x1) => { x0.onspeechstart = x1 },
      IO: x0 => ({sampleRate: x0}),
      IP: x0 => { globalThis.onGoogleLibraryLoad = x0 },
      IQ: (x0,x1) => { x0.text = x1 },
      IR: x0 => x0.idToken,
      IS: x0 => x0.length,
      IT: (x0,x1,x2,x3,x4,x5) => x0.drawImage(x1,x2,x3,x4,x5),
      J: (s, p, i) => s.lastIndexOf(p, i),
      JB: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const getValue = dartInstance.exports.$wasmI8ArrayGet;
        for (let i = 0; i < length; i++) {
          jsArray[jsArrayOffset + i] = getValue(wasmArray, wasmArrayOffset + i);
        }
      },
      JC: (o, start, length) => new Int32Array(o.buffer, o.byteOffset + start, length),
      JD: x0 => x0.target,
      JE: o => typeof o === 'function' && o[jsWrappedDartFunctionSymbol] === true,
      JF: x0 => x0.pointerType,
      JG: x0 => x0.index,
      JH: x0 => x0.value,
      JI: () => {
        return typeof process != "undefined" &&
               Object.prototype.toString.call(process) == "[object process]" &&
               process.platform == "win32"
      },
      JJ: () => globalThis.document,
      JK: (x0,x1) => { x0.binaryType = x1 },
      JL: (x0,x1) => x0.addRange(x1),
      JM: (x0,x1) => x0.removeItem(x1),
      JN: (x0,x1) => { x0.onstart = x1 },
      JO: x0 => new AudioContext(x0),
      JP: (x0,x1,x2) => x0.setAttribute(x1,x2),
      JQ: () => new SpeechSynthesisUtterance(),
      JR: x0 => x0.secret,
      JS: (x0,x1) => x0.item(x1),
      JT: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      K: o => o,
      KB: x0 => new Uint8Array(x0),
      KC: (o, start, length) => new Uint16Array(o.buffer, o.byteOffset + start, length),
      KD: x0 => x0.clientY,
      KE: f => f.dartFunction,
      KF: x0 => x0.pointerId,
      KG: x0 => x0.next(),
      KH: x0 => x0.selectionDirection,
      KI: () => {
        // On browsers return `globalThis.location.href`
        if (globalThis.location != null) {
          return globalThis.location.href;
        }
        return null;
      },
      KJ: () => globalThis.window,
      KK: x0 => globalThis.URL.createObjectURL(x0),
      KL: () => globalThis.window,
      KM: (x0,x1,x2) => x0.setItem(x1,x2),
      KN: (x0,x1) => { x0.onerror = x1 },
      KO: () => new AudioContext(),
      KP: (x0,x1) => x0.initialize(x1),
      KQ: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      KR: x0 => x0.accessToken,
      KS: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      KT: (x0,x1,x2) => x0.toBlob(x1,x2),
      L: o => {
        if (o === undefined || o === null) return 0;
        if (typeof o === 'number') return 1;
        return 2;
      },
      LB: x0 => new Uint8ClampedArray(x0),
      LC: (o, start, length) => new Int16Array(o.buffer, o.byteOffset + start, length),
      LD: x0 => x0.clientX,
      LE: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      LF: x0 => x0.getCoalescedEvents(),
      LG: x0 => x0.value,
      LH: x0 => x0.selectionStart,
      LI: () => new AbortController(),
      LJ: x0 => x0.src,
      LK: x0 => new Blob(x0),
      LL: (x0,x1) => { x0.innerText = x1 },
      LM: x0 => new BroadcastChannel(x0),
      LN: x0 => x0.error,
      LO: x0 => x0.sampleRate,
      LP: () => globalThis.google.accounts.id,
      LQ: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      LR: x0 => x0.signInMethod,
      LS: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      LT: (x0,x1) => x0.getContext(x1),
      M: x0 => x0.index,
      MB: x0 => new Int16Array(x0),
      MC: (o, start, length) => new Uint8ClampedArray(o.buffer, o.byteOffset + start, length),
      MD: (x0,x1,x2) => x0.addEventListener(x1,x2),
      ME: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      MF: s => s.trimLeft(),
      MG: x0 => x0.done,
      MH: x0 => x0.selectionEnd,
      MI: (x0,x1,x2,x3,x4,x5) => ({method: x0,headers: x1,body: x2,credentials: x3,redirect: x4,signal: x5}),
      MJ: x0 => x0.close(),
      MK: x0 => ({type: x0}),
      ML: x0 => x0.offsetY,
      MM: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      MN: x0 => x0.stop(),
      MO: x0 => x0.getSettings(),
      MP: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      MQ: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      MR: x0 => x0.providerId,
      MS: x0 => x0.name,
      MT: (x0,x1) => { x0.height = x1 },
      N: o => String(o),
      NB: x0 => new Uint16Array(x0),
      NC: (o, start, length) => new Uint8Array(o.buffer, o.byteOffset + start, length),
      ND: (x0,x1,x2) => x0.setAttribute(x1,x2),
      NE: (p, s, f) => p.then(s, (e) => f(e, e === undefined)),
      NF: s => s.toUpperCase(),
      NG: (o, m, a) => o[m].apply(o, a),
      NH: x0 => x0.value,
      NI: (x0,x1) => globalThis.fetch(x0,x1),
      NJ: x0 => x0.height,
      NK: (x0,x1) => new Blob(x0,x1),
      NL: x0 => x0.offsetX,
      NM: x0 => x0.close(),
      NN: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      NO: x0 => x0.baseURI,
      NP: (x0,x1,x2,x3,x4,x5,x6,x7,x8,x9,x10,x11,x12,x13,x14,x15,x16) => ({client_id: x0,auto_select: x1,callback: x2,login_uri: x3,native_callback: x4,cancel_on_tap_outside: x5,prompt_parent_id: x6,nonce: x7,context: x8,state_cookie_domain: x9,ux_mode: x10,allowed_parent_origin: x11,intermediate_iframe_close_callback: x12,itp_support: x13,login_hint: x14,hd: x15,use_fedcm_for_prompt: x16}),
      NQ: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      NR: x0 => x0.message,
      NS: x0 => x0.size,
      NT: (x0,x1) => { x0.width = x1 },
      O: o => o === undefined,
      OB: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const getValue = dartInstance.exports.$wasmI16ArrayGet;
        for (let i = 0; i < length; i++) {
          jsArray[jsArrayOffset + i] = getValue(wasmArray, wasmArrayOffset + i);
        }
      },
      OC: (o, start, length) => new Int8Array(o.buffer, o.byteOffset + start, length),
      OD: (x0,x1) => x0.closest(x1),
      OE: (o, i) => o[i],
      OF: x0 => x0.pop(),
      OG: x0 => x0.iterator,
      OH: x0 => x0.selectionDirection,
      OI: (x0,x1) => x0.get(x1),
      OJ: x0 => x0.width,
      OK: o => o.byteLength,
      OL: x0 => x0.button,
      OM: (x0,x1) => x0.postMessage(x1),
      ON: x0 => x0.start(),
      OO: x0 => x0.document,
      OP: x0 => x0.error,
      OQ: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      OR: x0 => x0.code,
      OS: x0 => x0.files,
      OT: x0 => x0.videoHeight,
      P: (x0,x1) => x0.exec(x1),
      PB: x0 => new Int32Array(x0),
      PC: (x0,x1) => x0.querySelector(x1),
      PD: (ms, c) =>
      setTimeout(() => dartInstance.exports.$invokeCallback(c),ms),
      PE: o => o.length,
      PF: x0 => x0.flags,
      PG: () => globalThis.Symbol,
      PH: x0 => x0.selectionStart,
      PI: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1,x2) { return wasmFunction(f,arguments.length,x0,x1,x2) }),
      PJ: (x0,x1,x2,x3,x4,x5) => x0.createImageBitmap(x1,x2,x3,x4,x5),
      PK: () => new FileReader(),
      PL: x0 => x0.classList,
      PM: (x0,x1) => { x0.onmessage = x1 },
      PN: (x0,x1) => { x0.lang = x1 },
      PO: x0 => x0.load(),
      PP: x0 => x0.credential,
      PQ: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      PR: x0 => x0.name,
      PS: x0 => x0.target,
      PT: x0 => x0.videoWidth,
      Q: (x0,x1) => { x0.lastIndex = x1 },
      QB: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const getValue = dartInstance.exports.$wasmI32ArrayGet;
        for (let i = 0; i < length; i++) {
          jsArray[jsArrayOffset + i] = getValue(wasmArray, wasmArrayOffset + i);
        }
      },
      QC: (x0,x1) => x0.item(x1),
      QD: (handle) => clearTimeout(handle),
      QE: o => {
        if (o === undefined) return 1;
        var type = typeof o;
        if (type === 'boolean') return 2;
        if (type === 'number') return 3;
        if (type === 'string') return 4;
        if (o instanceof Array) return 5;
        if (ArrayBuffer.isView(o)) {
          if (o instanceof Int8Array) return 6;
          if (o instanceof Uint8Array) return 7;
          if (o instanceof Uint8ClampedArray) return 8;
          if (o instanceof Int16Array) return 9;
          if (o instanceof Uint16Array) return 10;
          if (o instanceof Int32Array) return 11;
          if (o instanceof Uint32Array) return 12;
          if (o instanceof Float32Array) return 13;
          if (o instanceof Float64Array) return 14;
          if (o instanceof DataView) return 15;
        }
        if (o instanceof ArrayBuffer) return 16;
        // Feature check for `SharedArrayBuffer` before doing a type-check.
        if (globalThis.SharedArrayBuffer !== undefined &&
            o instanceof SharedArrayBuffer) {
            return 17;
        }
        if (o instanceof Promise) return 18;
        return 19;
      },
      QF: (a, s) => a.join(s),
      QG: (x0,x1) => new Intl.Segmenter(x0,x1),
      QH: x0 => x0.selectionEnd,
      QI: (x0,x1) => x0.forEach(x1),
      QJ: (x0,x1,x2) => x0.createImageBitmap(x1,x2),
      QK: (x0,x1) => x0.readAsArrayBuffer(x1),
      QL: x0 => x0.sheet,
      QM: x0 => x0.canvasKitMaximumSurfaces,
      QN: (x0,x1) => { x0.continuous = x1 },
      QO: (x0,x1) => x0.removeAttribute(x1),
      QP: (o, p) => p in o,
      QQ: (x0,x1) => { x0.onboundary = x1 },
      QR: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      QS: (x0,x1) => { x0.accept = x1 },
      QT: (x0,x1) => ({src: x0,sizes: x1}),
      R: o => o,
      RB: x0 => new Uint32Array(x0),
      RC: x0 => x0.length,
      RD: x0 => x0.maxTouchPoints,
      RE: x0 => x0.language,
      RF: (x0,x1) => x0.error(x1),
      RG: x0 => x0.Segmenter,
      RH: (x0,x1) => { x0.name = x1 },
      RI: x0 => x0.name,
      RJ: (x0,x1) => x0.createImageBitmap(x1),
      RK: x0 => x0.result,
      RL: x0 => x0.head,
      RM: x0 => x0.nextSibling,
      RN: (x0,x1) => { x0.interimResults = x1 },
      RO: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      RP: x0 => x0.groups,
      RQ: (x0,x1) => { x0.onerror = x1 },
      RR: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      RS: (x0,x1) => { x0.multiple = x1 },
      RT: (x0,x1,x2,x3) => ({title: x0,artist: x1,album: x2,artwork: x3}),
      S: (s, m) => {
        try {
          return new RegExp(s, m);
        } catch (e) {
          return String(e);
        }
      },
      SB: x0 => new Float32Array(x0),
      SC: (x0,x1) => x0.querySelectorAll(x1),
      SD: x0 => x0.platform,
      SE: (x0,x1,x2,x3) => x0.register(x1,x2,x3),
      SF: () => globalThis.console,
      SG: x0 => x0.buffer,
      SH: (x0,x1) => { x0.placeholder = x1 },
      SI: x0 => x0.statusText,
      SJ: x0 => new Blob(x0),
      SK: () => new XMLHttpRequest(),
      SL: (x0,x1) => x0.unregisterCallback(x1),
      SM: (x0,x1) => x0.debug(x1),
      SN: (x0,x1) => { x0.onresult = x1 },
      SO: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      SP: x0 => x0.requestAccessToken(),
      SQ: (x0,x1) => { x0.onresume = x1 },
      SR: (x0,x1,x2) => x0.onAuthStateChanged(x1,x2),
      SS: (x0,x1) => { x0.draggable = x1 },
      ST: x0 => new MediaMetadata(x0),
      T: o => o instanceof RegExp,
      TB: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const getValue = dartInstance.exports.$wasmF32ArrayGet;
        for (let i = 0; i < length; i++) {
          jsArray[jsArrayOffset + i] = getValue(wasmArray, wasmArrayOffset + i);
        }
      },
      TC: (x0,x1) => x0.getAttribute(x1),
      TD: s => new Date(s * 1000).getTimezoneOffset() * 60,
      TE: () => globalThis.window.FinalizationRegistry,
      TF: s => s.trimRight(),
      TG: x0 => x0.wasmMemory,
      TH: (x0,x1) => { x0.autocomplete = x1 },
      TI: x0 => x0.url,
      TJ: x0 => x0.close(),
      TK: (x0,x1,x2,x3) => x0.open(x1,x2,x3),
      TL: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      TM: x0 => x0.hostElement,
      TN: (x0,x1) => x0.item(x1),
      TO: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      TP: (x0,x1) => x0.initTokenClient(x1),
      TQ: (x0,x1) => { x0.onpause = x1 },
      TR: x0 => x0.call(),
      TS: (x0,x1) => { x0.type = x1 },
      TT: (x0,x1) => { x0.metadata = x1 },
      U: (string, times) => string.repeat(times),
      UB: x0 => new Float64Array(x0),
      UC: x0 => x0.remove(),
      UD: Date.now,
      UE: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      UF: x0 => x0.blur(),
      UG: () => globalThis.window._flutter_skwasmInstance,
      UH: (x0,x1) => { x0.type = x1 },
      UI: x0 => x0.status,
      UJ: x0 => x0.naturalHeight,
      UK: x0 => x0.send(),
      UL: (x0,x1,x2) => x0.addEventListener(x1,x2),
      UM: x0 => x0.location,
      UN: (x0,x1) => x0.item(x1),
      UO: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      UP: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      UQ: (x0,x1) => { x0.onend = x1 },
      UR: x0 => x0.toJSON(),
      US: x0 => ({zoom: x0}),
      UT: x0 => x0.mediaSession,
      V: o => o,
      VB: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const getValue = dartInstance.exports.$wasmF64ArrayGet;
        for (let i = 0; i < length; i++) {
          jsArray[jsArrayOffset + i] = getValue(wasmArray, wasmArrayOffset + i);
        }
      },
      VC: (x0,x1) => x0.appendChild(x1),
      VD: (x0,x1) => x0.contains(x1),
      VE: x0 => new window.FinalizationRegistry(x0),
      VF: x0 => x0.button,
      VG: () => new TextDecoder(),
      VH: (x0,x1) => { x0.name = x1 },
      VI: x0 => x0.getReader(),
      VJ: x0 => x0.naturalWidth,
      VK: x0 => x0.type,
      VL: x0 => x0.preventDefault(),
      VM: (x0,x1) => x0.getModifierState(x1),
      VN: x0 => x0.confidence,
      VO: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      VP: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      VQ: (x0,x1) => { x0.onstart = x1 },
      VR: x0 => x0.uid,
      VS: (x0,x1) => x0.applyConstraints(x1),
      VT: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      W: o => {
        if (o === undefined || o === null) return 0;
        if (typeof o === 'boolean') return 1;
        return 2;
      },
      WB: x0 => new ArrayBuffer(x0),
      WC: (x0,x1) => x0.append(x1),
      WD: (decoder, codeUnits) => decoder.decode(codeUnits),
      WE: (x0,x1) => x0.unregister(x1),
      WF: (x0,x1) => x0.prepend(x1),
      WG: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const setValue = dartInstance.exports.$wasmF32ArraySet;
        for (let i = 0; i < length; i++) {
          setValue(wasmArray, wasmArrayOffset + i, jsArray[jsArrayOffset + i]);
        }
      },
      WH: (x0,x1) => { x0.placeholder = x1 },
      WI: x0 => x0.read(),
      WJ: (x0,x1) => { x0.src = x1 },
      WK: x0 => x0.response,
      WL: (x0,x1) => x0.querySelector(x1),
      WM: x0 => x0.metaKey,
      WN: x0 => x0.transcript,
      WO: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      WP: (x0,x1,x2,x3,x4,x5,x6,x7,x8,x9,x10) => ({client_id: x0,callback: x1,scope: x2,include_granted_scopes: x3,prompt: x4,enable_granular_consent: x5,enable_serial_consent: x6,login_hint: x7,hd: x8,state: x9,error_callback: x10}),
      WQ: x0 => x0.localService,
      WR: x0 => x0.port,
      WS: x0 => x0.getSupportedConstraints(),
      WT: (x0,x1,x2) => x0.setActionHandler(x1,x2),
      X: x0 => x0.dotAll,
      XB: (x0,x1,x2) => new Uint8Array(x0,x1,x2),
      XC: (x0,x1,x2,x3) => x0.setProperty(x1,x2,x3),
      XD: () => new TextDecoder("utf-8", {fatal: true}),
      XE: x0 => x0.preventDefault(),
      XF: x0 => x0.parentElement,
      XG: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const setValue = dartInstance.exports.$wasmF64ArraySet;
        for (let i = 0; i < length; i++) {
          setValue(wasmArray, wasmArrayOffset + i, jsArray[jsArrayOffset + i]);
        }
      },
      XH: (x0,x1) => { x0.scrollTop = x1 },
      XI: x0 => x0.value,
      XJ: x0 => x0.displayHeight,
      XK: (x0,x1) => { x0.responseType = x1 },
      XL: (x0,x1) => x0.appendChild(x1),
      XM: x0 => x0.altKey,
      XN: x0 => x0.length,
      XO: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      XP: x0 => x0.message,
      XQ: x0 => x0.voice,
      XR: x0 => x0.host,
      XS: x0 => x0.getVideoTracks(),
      XT: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      Y: x0 => x0.unicode,
      YB: (x0,x1,x2) => new DataView(x0,x1,x2),
      YC: x0 => x0.style,
      YD: () => new TextDecoder("utf-8", {fatal: false}),
      YE: x0 => x0.parent,
      YF: x0 => x0.innerHeight,
      YG: (map, o, v) => map.set(o, v),
      YH: (x0,x1,x2) => x0.setSelectionRange(x1,x2),
      YI: x0 => x0.done,
      YJ: x0 => x0.displayWidth,
      YK: x0 => x0.vendor,
      YL: x0 => x0.src,
      YM: x0 => x0.ctrlKey,
      YN: x0 => x0.length,
      YO: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      YP: x0 => x0.type,
      YQ: (x0,x1) => { x0.fetchTimeoutMillis = x1 },
      YR: x0 => x0.protocol,
      YS: x0 => x0.getCapabilities(),
      YT: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      Z: x0 => x0.ignoreCase,
      ZB: (o, p) => o[p],
      ZC: x0 => x0.debugShowSemanticsNodes,
      ZD: (a, i, v) => a[i] = v,
      ZE: x0 => x0.timeStamp,
      ZF: x0 => x0.innerWidth,
      ZG: (map, o) => map.get(o),
      ZH: (x0,x1,x2) => x0.setSelectionRange(x1,x2),
      ZI: x0 => x0.cancel(),
      ZJ: x0 => x0.duration,
      ZK: x0 => x0.navigator,
      ZL: (x0,x1) => { x0.src = x1 },
      ZM: x0 => x0.isComposing,
      ZN: x0 => x0.results,
      ZO: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      ZP: x0 => x0.error_description,
      ZQ: (x0,x1) => { x0.minimumFetchIntervalMillis = x1 },
      ZR: x0 => x0.emulatorConfig,
      ZS: x0 => x0.max,
      ZT: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      a: x0 => x0.multiline,
      aB: (o) => new DataView(o.buffer, o.byteOffset, o.byteLength),
      aC: (x0,x1) => x0.warn(x1),
      aD: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const setValue = dartInstance.exports.$wasmI8ArraySet;
        for (let i = 0; i < length; i++) {
          setValue(wasmArray, wasmArrayOffset + i, jsArray[jsArrayOffset + i]);
        }
      },
      aE: (x0,x1) => x0.hasAttribute(x1),
      aF: x0 => x0.height,
      aG: () => new WeakMap(),
      aH: s => {
        if (/[[\]{}()*+?.\\^$|]/.test(s)) {
            s = s.replace(/[[\]{}()*+?.\\^$|]/g, '\\$&');
        }
        return s;
      },
      aI: x0 => x0.body,
      aJ: (x0,x1) => ({frameIndex: x0,completeFramesOnly: x1}),
      aK: (x0,x1,x2,x3) => x0.putImageData(x1,x2,x3),
      aL: x0 => x0.href,
      aM: x0 => x0.code,
      aN: (x0,x1) => x0.key(x1),
      aO: (x0,x1) => { x0.playbackRate = x1 },
      aP: x0 => x0.expires_in,
      aQ: x0 => x0.settings,
      aR: (x0,x1) => globalThis.firebase_auth.connectAuthEmulator(x0,x1),
      aS: x0 => x0.min,
      aT: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      b: (exn) => {
        if (exn instanceof Error) {
          return exn.stack;
        } else {
          return null;
        }
      },
      bB: Function.prototype.call.bind(Object.getOwnPropertyDescriptor(DataView.prototype, 'byteLength').get),
      bC: x0 => x0.console,
      bD: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const setValue = dartInstance.exports.$wasmI16ArraySet;
        for (let i = 0; i < length; i++) {
          setValue(wasmArray, wasmArrayOffset + i, jsArray[jsArrayOffset + i]);
        }
      },
      bE: x0 => x0.type,
      bF: x0 => x0.width,
      bG: x0 => x0.debugSkipFontRetryDelay,
      bH: x0 => x0.keyCode,
      bI: x0 => x0.headers,
      bJ: (x0,x1) => x0.decode(x1),
      bK: x0 => x0.arrayBuffer(),
      bL: x0 => x0.location,
      bM: x0 => x0.repeat,
      bN: x0 => x0.length,
      bO: x0 => x0.currentTime,
      bP: x0 => x0.error,
      bQ: x0 => globalThis.firebase_remote_config.getRemoteConfig(x0),
      bR: x0 => x0.hostname,
      bS: x0 => x0.zoom,
      bT: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      c: (c) =>
      queueMicrotask(() => dartInstance.exports.$invokeCallback(c)),
      cB: o => o.byteOffset,
      cC: () => globalThis.window,
      cD: (jsArray, jsArrayOffset, wasmArray, wasmArrayOffset, length) => {
        const setValue = dartInstance.exports.$wasmI32ArraySet;
        for (let i = 0; i < length; i++) {
          setValue(wasmArray, wasmArrayOffset + i, jsArray[jsArrayOffset + i]);
        }
      },
      cE: (x0,x1) => x0.getModifierState(x1),
      cF: x0 => x0.clientHeight,
      cG: x0 => x0.status,
      cH: (x0,x1) => x0.scrollIntoView(x1),
      cI: x0 => x0.signal,
      cJ: x0 => x0.image,
      cK: (x0,x1) => x0.transferFromImageBitmap(x1),
      cL: x0 => x0.baseURI,
      cM: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      cN: x0 => ({name: x0}),
      cO: x0 => x0.message,
      cP: x0 => x0.access_token,
      cQ: x0 => globalThis.firebase_core.getApp(x0),
      cR: (x0,x1,x2) => ({errorMap: x0,persistence: x1,popupRedirectResolver: x2}),
      cS: x0 => x0.zoom,
      cT: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      d: (x0,x1) => x0.didCreateEngineInitializer(x1),
      dB: o => o.buffer,
      dC: (o, c) => o instanceof c,
      dD: (s) => +s,
      dE: x0 => x0.buttons,
      dF: x0 => x0.clientWidth,
      dG: (x0,x1,x2) => x0.set(x1,x2),
      dH: x0 => x0.multiViewEnabled,
      dI: x0 => x0.abort(),
      dJ: x0 => x0.close(),
      dK: x0 => x0.rasterEndMilliseconds,
      dL: (x0,x1) => { x0.async = x1 },
      dM: (x0,x1) => x0.canShare(x1),
      dN: (x0,x1) => x0.query(x1),
      dO: x0 => x0.code,
      dP: (x0,x1,x2) => x0.hasGrantedAllScopes(x1,x2),
      dQ: x0 => x0.name,
      dR: (x0,x1) => globalThis.firebase_auth.initializeAuth(x0,x1),
      dS: x0 => ({torch: x0}),
      dT: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      e: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      eB: Function.prototype.call.bind(DataView.prototype.getUint8),
      eC: (x0,x1) => x0[x1],
      eD: s => {
        if (!/^\s*[+-]?(?:Infinity|NaN|(?:\.\d+|\d+(?:\.\d*)?)(?:[eE][+-]?\d+)?)\s*$/.test(s)) {
          return NaN;
        }
        return parseFloat(s);
      },
      eE: x0 => x0.ctrlKey,
      eF: x0 => x0.isConnected,
      eG: x0 => x0.arrayBuffer(),
      eH: (x0,x1) => x0.replaceWith(x1),
      eI: (o, offsetInBytes, lengthInBytes) => {
        var dst = new ArrayBuffer(lengthInBytes);
        new Uint8Array(dst).set(new Uint8Array(o, offsetInBytes, lengthInBytes));
        return new DataView(dst);
      },
      eJ: (x0,x1,x2,x3,x4) => ({type: x0,data: x1,premultiplyAlpha: x2,colorSpaceConversion: x3,preferAnimation: x4}),
      eK: x0 => x0.rasterStartMilliseconds,
      eL: (x0,x1) => { x0.charset = x1 },
      eM: (x0,x1) => x0.share(x1),
      eN: x0 => ({audio: x0}),
      eO: x0 => x0.error,
      eP: () => globalThis.google.accounts.oauth2,
      eQ: (x0,x1) => { x0.defaultConfig = x1 },
      eR: () => globalThis.firebase_auth.browserPopupRedirectResolver,
      eS: (o) => Array.isArray(o) || o instanceof Array,
      eT: (x0,x1,x2) => ({duration: x0,playbackRate: x1,position: x2}),
      f: (wasmFunction,f) => finalizeWrapper(f, function() { return wasmFunction(f,arguments.length) }),
      fB: (b, o) => new DataView(b, o),
      fC: x0 => x0.length,
      fD: s => s.trim(),
      fE: x0 => x0.getBoundingClientRect(),
      fF: x0 => x0.head,
      fG: o => {
        if (o === null || o === undefined) return 0;
        if (o instanceof ArrayBuffer) return 1;
        if (globalThis.SharedArrayBuffer !== undefined &&
            o instanceof SharedArrayBuffer) {
          return 2;
        }
        return 3;
      },
      fH: (x0,x1) => { x0.className = x1 },
      fI: (a, s, e) => a.slice(s, e),
      fJ: x0 => new window.ImageDecoder(x0),
      fK: x0 => x0.imageBitmaps,
      fL: (x0,x1) => { x0.type = x1 },
      fM: x0 => x0.message,
      fN: (x0,x1) => x0.getUserMedia(x1),
      fO: x0 => x0.duration,
      fP: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      fQ: x0 => globalThis.firebase_remote_config.fetchAndActivate(x0),
      fR: () => globalThis.firebase_auth.debugErrorMap,
      fS: x0 => x0.torch,
      fT: (x0,x1) => x0.setPositionState(x1),
      g: (x0,x1) => ({initializeEngine: x0,autoStart: x1}),
      gB: (b, o, l) => new DataView(b, o, l),
      gC: (string, token) => string.split(token),
      gD: x0 => x0.classList,
      gE: x0 => x0.y,
      gF: (x0,x1) => { x0.content = x1 },
      gG: (x0,x1) => x0.fetch(x1),
      gH: (x0,x1) => { x0.tabIndex = x1 },
      gI: (x0,x1) => x0.getRandomValues(x1),
      gJ: x0 => x0.name,
      gK: (x0,x1) => { x0.height = x1 },
      gL: x0 => { globalThis.pdfiumWasmWorkerUrl = x0 },
      gM: (x0,x1,x2,x3) => x0.open(x1,x2,x3),
      gN: x0 => x0.getAudioTracks(),
      gO: (x0,x1) => { x0.currentTime = x1 },
      gP: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      gQ: (x0,x1) => globalThis.firebase_remote_config.getString(x0,x1),
      gR: () => globalThis.firebase_auth.browserSessionPersistence,
      gS: x0 => x0.torch,
      gT: x0 => x0.seekTime,
      h: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      hB: Function.prototype.call.bind(DataView.prototype.getFloat64),
      hC: o => o instanceof Array,
      hD: x0 => x0.relatedTarget,
      hE: x0 => x0.x,
      hF: (x0,x1) => { x0.name = x1 },
      hG: x0 => x0.fontFallbackBaseUrl,
      hH: (x0,x1) => { x0.action = x1 },
      hI: () => globalThis.crypto,
      hJ: x0 => x0.repetitionCount,
      hK: (x0,x1) => { x0.width = x1 },
      hL: x0 => x0.content,
      hM: x0 => x0.click(),
      hN: x0 => x0.stop(),
      hO: (x0,x1) => { x0.preload = x1 },
      hP: (x0,x1,x2) => ({enableHighAccuracy: x0,timeout: x1,maximumAge: x2}),
      hQ: (x0,x1) => globalThis.firebase_remote_config.getBoolean(x0,x1),
      hR: () => globalThis.firebase_auth.browserLocalPersistence,
      hS: x0 => x0.enumerateDevices(),
      hT: (x0,x1) => { x0.playbackState = x1 },
      i: x0 => new Promise(x0),
      iB: o => {
        if (o === null || o === undefined) return 0;
        if (o instanceof Float64Array) return 1;
        return 2;
      },
      iC: (a, i) => a[i],
      iD: x0 => x0.hasFocus(),
      iE: x0 => x0.top,
      iF: (x0,x1) => x0.removeChild(x1),
      iG: (handle) => clearInterval(handle),
      iH: (x0,x1) => { x0.method = x1 },
      iI: l => new DataView(new ArrayBuffer(l)),
      iJ: x0 => x0.frameCount,
      iK: x0 => x0.convertToBlob(),
      iL: x0 => x0.allocateRenderId(),
      iM: x0 => x0.remove(),
      iN: (o,s,v) => o[s] = v,
      iO: (x0,x1) => { x0.src = x1 },
      iP: (x0,x1,x2,x3) => x0.getCurrentPosition(x1,x2,x3),
      iQ: (x0,x1) => globalThis.firebase_remote_config.getNumber(x0,x1),
      iR: () => globalThis.firebase_auth.indexedDBLocalPersistence,
      iS: x0 => x0.label,
      iT: x0 => x0.extraAssets,
      j: (x0,x1,x2) => x0.call(x1,x2),
      jB: Function.prototype.call.bind(DataView.prototype.setFloat64),
      jC: a => a.length,
      jD: x0 => x0.shiftKey,
      jE: x0 => x0.left,
      jF: x0 => x0.firstChild,
      jG: (ms, c) =>
      setInterval(() => dartInstance.exports.$invokeCallback(c), ms),
      jH: (x0,x1) => { x0.noValidate = x1 },
      jI: x0 => x0.naturalHeight,
      jJ: x0 => x0.selectedTrack,
      jK: (x0,x1,x2) => new ImageData(x0,x1,x2),
      jL: (o, p) => delete o[p],
      jM: (o, a) => o + a,
      jN: () => Symbol("jsBoxedDartObjectProperty"),
      jO: x0 => x0.src,
      jP: x0 => x0.message,
      jQ: x0 => x0.getUpdatedKeys(),
      jR: x0 => x0.token,
      jS: x0 => x0.facingMode,
      jT: x0 => x0.fontManifest,
      k: (constructor, args) => {
        const factoryFunction = constructor.bind.apply(
            constructor, [null, ...args]);
        return new factoryFunction();
      },
      kB: (t, s) => t.set(s),
      kC: (x0,x1) => x0.test(x1),
      kD: x0 => x0.body,
      kE: x0 => x0.scrollTop,
      kF: x0 => x0.viewConstraints,
      kG: () => Date.now(),
      kH: x0 => x0.click(),
      kI: x0 => x0.naturalWidth,
      kJ: x0 => x0.completed,
      kK: (x0,x1) => x0.getContext(x1),
      kL: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      kM: x0 => x0.children,
      kN: x0 => x0.mediaDevices,
      kO: x0 => x0.play(),
      kP: x0 => x0.code,
      kQ: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1,x2) { return wasmFunction(f,arguments.length,x0,x1,x2) }),
      kR: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      kS: x0 => x0.facingMode,
      kT: x0 => x0.assetManifest,
      l: x0 => new Array(x0),
      lB: Function.prototype.call.bind(DataView.prototype.setFloat32),
      lC: x0 => x0.userAgent,
      lD: x0 => x0.visibilityState,
      lE: x0 => x0.offsetTop,
      lF: x0 => x0.hostElement,
      lG: (x0,x1,x2,x3) => x0.pushState(x1,x2,x3),
      lH: (x0,x1) => x0.getElementsByClassName(x1),
      lI: (x0,x1) => x0.createElement(x1),
      lJ: x0 => x0.ready,
      lK: (x0,x1) => new OffscreenCanvas(x0,x1),
      lL: (x0,x1) => x0.registerCallback(x1),
      lM: x0 => x0.body,
      lN: x0 => x0.state,
      lO: (x0,x1) => x0.end(x1),
      lP: x0 => x0.speed,
      lQ: (x0,x1) => x0.forEach(x1),
      lR: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      lS: x0 => x0.deviceId,
      lT: x0 => x0.buildConfig,
      m: o => [o],
      mB: Function.prototype.call.bind(DataView.prototype.getFloat32),
      mC: x0 => x0.navigator,
      mD: (x0,x1,x2) => x0.removeEventListener(x1,x2),
      mE: x0 => x0.scrollLeft,
      mF: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      mG: x0 => x0.history,
      mH: (x0,x1) => x0.dispatchEvent(x1),
      mI: (x0,x1) => { x0.pointerEvents = x1 },
      mJ: x0 => x0.tracks,
      mK: x0 => x0.allocationSize(),
      mL: x0 => x0.id,
      mM: (x0,x1) => { x0.download = x1 },
      mN: x0 => x0.permissions,
      mO: x0 => x0.length,
      mP: x0 => x0.heading,
      mQ: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      mR: (x0,x1,x2) => globalThis.firebase_app_check.onTokenChanged(x0,x1,x2),
      mS: x0 => x0.kind,
      mT: x0 => x0.length,
      n: (o0, o1) => [o0, o1],
      nB: o => {
        if (o === null || o === undefined) return 0;
        if (o instanceof Float32Array) return 1;
        return 2;
      },
      nC: Function.prototype.call.bind(String.prototype.toLowerCase),
      nD: (a, l) => a.length = l,
      nE: x0 => x0.offsetLeft,
      nF: x0 => ({runApp: x0}),
      nG: (x0,x1,x2,x3) => x0.replaceState(x1,x2,x3),
      nH: (x0,x1) => x0.createEvent(x1),
      nI: (x0,x1) => { x0.height = x1 },
      nJ: () => globalThis.window.ImageDecoder,
      nK: (x0,x1) => x0.copyTo(x1),
      nL: (x0,x1) => { x0.srcdoc = x1 },
      nM: (x0,x1) => { x0.display = x1 },
      nN: (x0,x1) => x0.createMediaStreamSource(x1),
      nO: x0 => x0.buffered,
      nP: x0 => x0.accuracy,
      nQ: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      nR: x0 => new firebase_app_check.ReCaptchaV3Provider(x0),
      nS: (x0,x1) => ({video: x0,audio: x1}),
      nT: x0 => x0.getReader(),
      o: (o0, o1, o2) => [o0, o1, o2],
      oB: Function.prototype.call.bind(DataView.prototype.getUint32),
      oC: Object.is,
      oD: x0 => x0.disconnect(),
      oE: x0 => x0.offsetParent,
      oF: Function.prototype.call.bind(DataView.prototype.getBigInt64),
      oG: o => {
        const proto = Object.getPrototypeOf(o);
        return proto === Object.prototype || proto === null;
      },
      oH: (x0,x1,x2,x3) => x0.initEvent(x1,x2,x3),
      oI: (x0,x1) => { x0.width = x1 },
      oJ: (x0,x1) => { x0.src = x1 },
      oK: (x0,x1) => { x0.height = x1 },
      oL: (x0,x1,x2) => x0.postMessage(x1,x2),
      oM: (x0,x1) => { x0.href = x1 },
      oN: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      oO: x0 => x0.pause(),
      oP: x0 => x0.altitudeAccuracy,
      oQ: (x0,x1) => ({error: x0,next: x1}),
      oR: x0 => new firebase_app_check.ReCaptchaEnterpriseProvider(x0),
      oS: x0 => x0.height,
      oT: x0 => x0.value,
      p: (o0, o1, o2, o3) => [o0, o1, o2, o3],
      pB: o => {
        if (o === null || o === undefined) return 0;
        if (o instanceof Uint32Array) return 1;
        return 2;
      },
      pC: x0 => x0.vendor,
      pD: x0 => new Intl.Locale(x0),
      pE: x0 => x0.offsetY,
      pF: Function.prototype.call.bind(DataView.prototype.setBigInt64),
      pG: o => Object.keys(o),
      pH: x0 => x0.readText(),
      pI: x0 => x0.style,
      pJ: x0 => x0.decode(),
      pK: (x0,x1) => { x0.width = x1 },
      pL: x0 => x0.tag,
      pM: (x0,x1,x2) => ({files: x0,title: x1,text: x2}),
      pN: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      pO: (x0,x1) => x0.setSinkId(x1),
      pP: x0 => x0.altitude,
      pQ: (x0,x1) => globalThis.firebase_remote_config.onConfigUpdate(x0,x1),
      pR: x0 => ({provider: x0}),
      pS: x0 => x0.width,
      pT: x0 => x0.done,
      q: (x0,x1,x2) => { x0[x1] = x2 },
      qB: Function.prototype.call.bind(DataView.prototype.getInt32),
      qC: (x0,x1) => x0.createTextNode(x1),
      qD: x0 => x0.region,
      qE: x0 => x0.offsetX,
      qF: (o, start, length) => new BigInt64Array(o.buffer, o.byteOffset + start, length),
      qG: x0 => x0.state,
      qH: x0 => x0.clipboard,
      qI: (x0,x1) => { x0.src = x1 },
      qJ: (x0,x1,x2,x3) => x0.open(x1,x2,x3),
      qK: (x0,x1) => x0.toDataURL(x1),
      qL: x0 => x0.protocol,
      qM: (x0,x1) => ({files: x0,text: x1}),
      qN: x0 => x0.disconnect(),
      qO: (x0,x1) => { x0.volume = x1 },
      qP: x0 => x0.timestamp,
      qQ: x0 => globalThis.firebase_remote_config.activate(x0),
      qR: (x0,x1) => globalThis.firebase_app_check.initializeAppCheck(x0,x1),
      qS: x0 => x0.srcObject,
      qT: x0 => x0.read(),
      r: (o, p) => o[p],
      rB: o => {
        if (o === null || o === undefined) return 0;
        if (o instanceof Int32Array) return 1;
        return 2;
      },
      rC: (x0,x1) => { x0.id = x1 },
      rD: x0 => x0.script,
      rE: (o, p, r) => o.replace(p, () => r),
      rF: () => typeof dartUseDateNowForTicks !== "undefined",
      rG: x0 => x0.state,
      rH: (x0,x1) => x0.writeText(x1),
      rI: () => globalThis.document,
      rJ: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      rK: (x0,x1,x2,x3) => x0.drawImage(x1,x2,x3),
      rL: x0 => globalThis.fetch(x0),
      rM: (x0,x1) => ({files: x0,title: x1}),
      rN: (x0,x1) => x0.removeTrack(x1),
      rO: (x0,x1) => x0.getAttribute(x1),
      rP: x0 => x0.longitude,
      rQ: (x0,x1,x2) => globalThis.firebase_core.registerVersion(x0,x1,x2),
      rR: (x0,x1) => globalThis.firebase_app_check.getToken(x0,x1),
      rS: (x0,x1) => { x0.srcObject = x1 },
      rT: x0 => x0.body,
      s: () => globalThis,
      sB: o => o instanceof Uint16Array,
      sC: (x0,x1) => { x0.nonce = x1 },
      sD: x0 => x0.language,
      sE: (o, p, r) => o.replaceAll(p, () => r),
      sF: () => Date.now(),
      sG: (x0,x1) => x0.go(x1),
      sH: x0 => x0.unlock(),
      sI: (x0,x1,x2,x3) => x0.addEventListener(x1,x2,x3),
      sJ: (x0,x1,x2) => x0.addEventListener(x1,x2),
      sK: (x0,x1,x2,x3,x4,x5,x6,x7,x8,x9) => x0.drawImage(x1,x2,x3,x4,x5,x6,x7,x8,x9),
      sL: x0 => x0.arrayBuffer(),
      sM: x0 => ({files: x0}),
      sN: x0 => x0.close(),
      sO: (x0,x1) => x0.debug(x1),
      sP: x0 => x0.latitude,
      sQ: x0 => x0.sessionStorage,
      sR: x0 => globalThis.firebase_app_check.getLimitedUseToken(x0),
      sS: (x0,x1,x2) => x0.setProperty(x1,x2),
      sT: x0 => x0.assetBase,
      t: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      tB: Function.prototype.call.bind(DataView.prototype.getUint16),
      tC: x0 => x0.nonce,
      tD: x0 => x0.languages,
      tE: x0 => x0.deltaMode,
      tF: () => 1000 * performance.now(),
      tG: x0 => x0.hash,
      tH: (x0,x1) => x0.lock(x1),
      tI: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      tJ: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      tK: (x0,x1) => x0.getContext(x1),
      tL: (x0,x1,x2) => x0.insertBefore(x1,x2),
      tM: (x0,x1) => ({title: x0,text: x1}),
      tN: (x0,x1) => x0.warn(x1),
      tO: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      tP: x0 => x0.coords,
      tQ: x0 => globalThis.firebase_auth.OAuthProvider.credentialFromError(x0),
      tR: x0 => x0.measurementId,
      tS: (x0,x1) => x0.append(x1),
      tT: x0 => x0.loader,
      u: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      uB: o => o instanceof Int16Array,
      uC: () => globalThis.window.flutterConfiguration,
      uD: (x0,x1) => x0.observe(x1),
      uE: x0 => x0.deltaY,
      uF: (x0,x1) => x0.requestAnimationFrame(x1),
      uG: x0 => x0.location,
      uH: x0 => x0.orientation,
      uI: (x0,x1,x2,x3) => x0.removeEventListener(x1,x2,x3),
      uJ: x0 => x0.send(),
      uK: x0 => x0.format,
      uL: x0 => x0.id,
      uM: x0 => ({text: x0}),
      uN: () => globalThis.console,
      uO: x0 => ({createScriptURL: x0}),
      uP: x0 => x0.geolocation,
      uQ: x0 => x0.session,
      uR: x0 => x0.appId,
      uS: (x0,x1) => { x0.objectFit = x1 },
      uT: () => globalThis._flutter,
      v: (x0,x1) => ({addView: x0,removeView: x1}),
      vB: Function.prototype.call.bind(DataView.prototype.getInt16),
      vC: (x0,x1) => x0.attachShadow(x1),
      vD: (wasmFunction,f) => finalizeWrapper(f, function(x0,x1) { return wasmFunction(f,arguments.length,x0,x1) }),
      vE: x0 => x0.deltaX,
      vF: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      vG: x0 => x0.search,
      vH: (x0,x1) => x0.querySelector(x1),
      vI: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      vJ: x0 => x0.status,
      vK: (x0,x1,x2,x3,x4) => x0.getImageData(x1,x2,x3,x4),
      vL: x0 => x0.offsetHeight,
      vM: () => ({}),
      vN: x0 => x0.state,
      vO: (x0,x1,x2) => x0.createPolicy(x1,x2),
      vP: x0 => x0.lang,
      vQ: x0 => x0.phoneNumber,
      vR: x0 => x0.messagingSenderId,
      vS: (x0,x1) => { x0.pointerEvents = x1 },
      w: (l, r) => l === r,
      wB: o => o instanceof Uint8ClampedArray,
      wC: (x0,x1) => x0.createElement(x1),
      wD: x0 => new ResizeObserver(x0),
      wE: x0 => x0.wheelDeltaY,
      wF: x0 => x0.now(),
      wG: x0 => x0.pathname,
      wH: (x0,x1) => { x0.title = x1 },
      wI: (o, t) => typeof o === t,
      wJ: x0 => x0.response,
      wK: x0 => x0.data,
      wL: x0 => x0.offsetWidth,
      wM: (x0,x1,x2) => new File(x0,x1,x2),
      wN: (x0,x1) => { x0.onended = x1 },
      wO: (x0,x1) => x0.createScriptURL(x1),
      wP: x0 => x0.getVoices(),
      wQ: x0 => x0.uid,
      wR: x0 => x0.storageBucket,
      wS: (x0,x1) => { x0.transformOrigin = x1 },
      x: x0 => x0.random(),
      xB: o => {
        if (o === null || o === undefined) return 0;
        if (o instanceof Uint8Array) return 1;
        return 2;
      },
      xC: x0 => x0.scale,
      xD: (x0,x1) => x0.getPropertyValue(x1),
      xE: x0 => x0.wheelDeltaX,
      xF: x0 => x0.performance,
      xG: (x0,x1) => x0.querySelectorAll(x1),
      xH: (x0,x1) => x0.vibrate(x1),
      xI: x0 => x0.data,
      xJ: (x0,x1,x2) => x0.setRequestHeader(x1,x2),
      xK: (x0,x1) => x0.writeText(x1),
      xL: x0 => x0.stopPropagation(),
      xM: (x0,x1) => { x0.type = x1 },
      xN: (wasmFunction,f) => finalizeWrapper(f, function(x0) { return wasmFunction(f,arguments.length,x0) }),
      xO: x0 => x0.head,
      xP: () => globalThis.speechSynthesis,
      xQ: x0 => x0.enrollmentTime,
      xR: x0 => x0.databaseURL,
      xS: (x0,x1) => { x0.transform = x1 },
      y: () => globalThis.Math,
      yB: Function.prototype.call.bind(DataView.prototype.setInt32),
      yC: x0 => x0.visualViewport,
      yD: x0 => globalThis.parseFloat(x0),
      yE: x0 => x0.bottom,
      yF: x0 => new Uint8Array(x0),
      yG: (d, digits) => d.toFixed(digits),
      yH: x0 => x0.content,
      yI: (o, a) => o === a,
      yJ: (x0,x1) => { x0.responseType = x1 },
      yK: x0 => x0.clipboard,
      yL: x0 => x0.disabled,
      yM: x0 => x0.userAgent,
      yN: x0 => x0.suspend(),
      yO: (x0,x1) => { x0.nonce = x1 },
      yP: (x0,x1) => { x0.pitch = x1 },
      yQ: x0 => x0.factorId,
      yR: x0 => x0.authDomain,
      yS: (x0,x1) => { x0.muted = x1 },
      z: (x0,x1,x2,x3) => x0.addEventListener(x1,x2,x3),
      zB: Function.prototype.call.bind(DataView.prototype.setUint32),
      zC: x0 => x0.devicePixelRatio,
      zD: (x0,x1) => x0.getComputedStyle(x1),
      zE: x0 => x0.right,
      zF: (x0,x1,x2) => x0.slice(x1,x2),
      zG: x0 => x0.maxHeight,
      zH: x0 => x0.document,
      zI: x0 => x0.source,
      zJ: () => new XMLHttpRequest(),
      zK: x0 => x0.close(),
      zL: (x0,x1) => { x0.min = x1 },
      zM: x0 => x0.abort(),
      zN: (x0,x1) => x0.connect(x1),
      zO: (x0,x1) => x0.querySelectorAll(x1),
      zP: (x0,x1) => { x0.volume = x1 },
      zQ: x0 => x0.displayName,
      zR: x0 => x0.projectId,
      zS: (x0,x1) => { x0.autoplay = x1 },

    };

    const baseImports = {
      _: dart2wasm,
      Math: Math,
      Date: Date,
      Object: Object,
      Array: Array,
      Reflect: Reflect,
      WebAssembly: {
        JSTag: WebAssembly.JSTag,
      },
      "": new Proxy({}, { get(_, prop) { return prop; } }),

    };

        async function handleDeferredModuleBytes(moduleName, source) {
      const builtins = this.builtins;
      source = await source;
      const module = await ((typeof Response != 'undefined' && source instanceof Response)
          ? _compileStreaming(source, builtins)
          : WebAssembly.compile(source, builtins));
      let moduleInstance = await WebAssembly.instantiate(module, {
        ...baseImports,
        ...additionalImports,
        "M": dartInstance.exports,
      });
    }
    const moduleLoadingHelper = {
      "loadDeferredModules": async (moduleNames) => {
        if (!loadDeferredModules) {
          throw "No implementation of loadDeferredModules provided.";
        }
        await loadDeferredModules(moduleNames, handleDeferredModuleBytes.bind(this));
      },
      "loadDeferredId": async (loadId) => {
        if (!loadDeferredId) {
          throw "No implementation of loadDeferredId provided.";
        }
        await loadDeferredId(loadId, handleDeferredModuleBytes.bind(this));
      },
    };


    dartInstance = await WebAssembly.instantiate(this.module, {
      ...baseImports,
      ...additionalImports,
      "moduleLoadingHelper": moduleLoadingHelper,
    });

    return new InstantiatedApp(this, dartInstance);
  }
}

class InstantiatedApp {
  constructor(compiledApp, instantiatedModule) {
    this.compiledApp = compiledApp;
    this.instantiatedModule = instantiatedModule;
  }

  // Call the main function with the given arguments.
  invokeMain(...args) {
    this.instantiatedModule.exports.$invokeMain(args);
  }
}
