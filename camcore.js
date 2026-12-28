/* Shared helpers for the live sleep cam (viewer on the website, broadcaster on cam.html). */
(function () {
  var SALT = "hazbin-hotel-sleepcam-v1-7c41e9";
  var ITER = 200000;

  function hex(u8) { return Array.prototype.map.call(u8, function (b) { return ("0" + b.toString(16)).slice(-2); }).join(""); }
  function rand(n) { var a = new Uint8Array(n); crypto.getRandomValues(a); return hex(a); }

  /* passcode -> the private camera address and the secret used to prove you know it */
  function derive(pin) {
    var enc = new TextEncoder();
    return crypto.subtle.importKey("raw", enc.encode(pin), "PBKDF2", false, ["deriveBits"]).then(function (k) {
      return crypto.subtle.deriveBits({ name: "PBKDF2", salt: enc.encode(SALT), iterations: ITER, hash: "SHA-256" }, k, 512);
    }).then(function (bits) {
      var b = new Uint8Array(bits);
      return crypto.subtle.importKey("raw", b.slice(32, 64), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]).then(function (key) {
        return { id: "hhcam-" + hex(b.slice(0, 16)), key: key };
      });
    });
  }
  function mac(key, text) {
    return crypto.subtle.sign("HMAC", key, new TextEncoder().encode(text)).then(function (sig) { return hex(new Uint8Array(sig)); });
  }
  function same(a, b) {
    if (typeof a !== "string" || typeof b !== "string" || a.length !== b.length) { return false; }
    var r = 0; for (var i = 0; i < a.length; i++) { r |= a.charCodeAt(i) ^ b.charCodeAt(i); } return r === 0;
  }
  function peerOpts() { return window.CAM_PEER_OPTS || {}; }

  /* iPhone-style passcode pad */
  var cssDone = false;
  function injectCss() {
    if (cssDone) { return; } cssDone = true;
    var st = document.createElement("style");
    st.textContent =
      ".ck{display:flex;flex-direction:column;align-items:center;gap:1.1rem;padding:.4rem 0 .6rem;user-select:none;-webkit-user-select:none}" +
      ".ck-title{font-size:1.25rem;font-weight:600;color:#fff3ec;letter-spacing:.02em}" +
      ".ck-sub{min-height:1.3em;font-size:.82rem;color:rgba(246,235,221,.7);text-align:center;max-width:30ch}" +
      ".ck-dots{display:flex;gap:1.1rem;margin:.2rem 0 .6rem}" +
      ".ck-dots i{width:14px;height:14px;border-radius:50%;border:1.5px solid #fff;display:block;transition:background .12s,transform .12s}" +
      ".ck-dots i.on{background:#fff;transform:scale(1.05)}" +
      ".ck-dots.shake{animation:ckshake .5s cubic-bezier(.36,.07,.19,.97)}" +
      "@keyframes ckshake{10%,90%{transform:translateX(-3px)}20%,80%{transform:translateX(6px)}30%,50%,70%{transform:translateX(-10px)}40%,60%{transform:translateX(10px)}}" +
      ".ck-grid{display:grid;grid-template-columns:repeat(3,76px);gap:16px 22px;justify-content:center}" +
      ".ck-k{width:76px;height:76px;border-radius:50%;border:0;background:rgba(255,255,255,.17);color:#fff;font:400 2rem/1 var(--font-body,Arial);display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:background .12s,transform .08s;-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}" +
      ".ck-k small{font-size:.5rem;font-weight:600;letter-spacing:.2em;margin-top:2px;min-height:.6rem;color:rgba(255,255,255,.85)}" +
      ".ck-k:active{background:rgba(255,255,255,.42);transform:scale(.96)}" +
      ".ck-k.blank{visibility:hidden}" +
      ".ck-k.del{background:transparent;font-size:.95rem;font-weight:600;-webkit-backdrop-filter:none;backdrop-filter:none}" +
      ".ck.busy .ck-k{opacity:.5;pointer-events:none}" +
      "@media (max-width:360px){.ck-grid{grid-template-columns:repeat(3,68px);gap:12px 16px}.ck-k{width:68px;height:68px}}";
    document.head.appendChild(st);
  }
  function el(tag, cls, txt) { var e = document.createElement(tag); if (cls) { e.className = cls; } if (txt) { e.textContent = txt; } return e; }

  function keypad(root, opts) {
    injectCss(); opts = opts || {};
    root.innerHTML = "";
    var wrap = el("div", "ck"), title = el("div", "ck-title", opts.title || "Enter Passcode"), sub = el("div", "ck-sub", opts.sub || "");
    var dots = el("div", "ck-dots"), dEls = []; for (var i = 0; i < 6; i++) { var d = el("i"); dots.appendChild(d); dEls.push(d); }
    var grid = el("div", "ck-grid"), pin = "", busy = false;
    function paint() { dEls.forEach(function (d, i) { d.className = i < pin.length ? "on" : ""; }); delBtn.style.visibility = pin.length ? "visible" : "hidden"; }
    function press(dg) {
      if (busy || pin.length >= 6) { return; }
      pin += dg; paint(); try { if (navigator.vibrate) { navigator.vibrate(6); } } catch (e) {}
      if (pin.length === 6) { busy = true; wrap.classList.add("busy"); var p = pin; setTimeout(function () { opts.onComplete && opts.onComplete(p); }, 140); }
    }
    function back() { if (busy || !pin.length) { return; } pin = pin.slice(0, -1); paint(); }
    var keys = [["1", ""], ["2", "ABC"], ["3", "DEF"], ["4", "GHI"], ["5", "JKL"], ["6", "MNO"], ["7", "PQRS"], ["8", "TUV"], ["9", "WXYZ"], null, ["0", ""], "del"], delBtn;
    keys.forEach(function (k) {
      var b = el("button", "ck-k"); b.type = "button";
      if (k === null) { b.className += " blank"; b.setAttribute("aria-hidden", "true"); b.tabIndex = -1; }
      else if (k === "del") { b.className += " del"; b.textContent = "Delete"; b.addEventListener("click", back); delBtn = b; }
      else { b.appendChild(document.createTextNode(k[0])); b.appendChild(el("small", "", k[1])); b.setAttribute("aria-label", k[0]); b.addEventListener("click", function () { press(k[0]); }); }
      grid.appendChild(b);
    });
    wrap.appendChild(title); wrap.appendChild(sub); wrap.appendChild(dots); wrap.appendChild(grid); root.appendChild(wrap); paint();
    document.addEventListener("keydown", function (e) {
      if (!root.offsetParent) { return; }
      if (/^[0-9]$/.test(e.key)) { press(e.key); } else if (e.key === "Backspace") { back(); }
    });
    return {
      setSub: function (t) { sub.textContent = t || ""; },
      setBusy: function (b) { busy = !!b; wrap.classList.toggle("busy", busy); },
      reset: function () { pin = ""; busy = false; wrap.classList.remove("busy"); paint(); },
      shake: function (msg) {
        sub.textContent = msg || ""; dots.classList.remove("shake"); void dots.offsetWidth; dots.classList.add("shake");
        setTimeout(function () { pin = ""; busy = false; wrap.classList.remove("busy"); paint(); }, 520);
      }
    };
  }

  window.CamCore = { derive: derive, mac: mac, same: same, rand: rand, peerOpts: peerOpts, keypad: keypad };
})();
