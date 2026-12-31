(function () {
  "use strict";

  var SETS = {
    lower: "abcdefghijklmnopqrstuvwxyz",
    upper: "ABCDEFGHIJKLMNOPQRSTUVWXYZ",
    digits: "0123456789",
    symbols: "!@#$%^&*()-_=+[]{};:,.<>?/~"
  };
  var AMBIGUOUS = /[0O1lI|`'"]/g;

  var fld = document.getElementById("password");
  var lengthInput = document.getElementById("length");
  var lengthValue = document.getElementById("lengthValue");
  var regenBtn = document.getElementById("generate");
  var copyBtn = document.getElementById("copy");
  var strengthBox = document.getElementById("strengthBox");
  var strengthLabel = document.getElementById("strengthLabel");
  var toast = document.getElementById("toast");

  var toggles = {
    lower: document.getElementById("opt-lower"),
    upper: document.getElementById("opt-upper"),
    digits: document.getElementById("opt-digits"),
    symbols: document.getElementById("opt-symbols"),
    exclude: document.getElementById("opt-exclude")
  };

  // A password generator must only ever use a CSPRNG. If the browser is so old
  // that crypto.getRandomValues is missing, we refuse to generate — a silent
  // fallback to Math.random would hand out predictable passwords.
  function rand(max) {
    if (!window.crypto || !window.crypto.getRandomValues) {
      throw new Error("This browser lacks crypto.getRandomValues and cannot generate secure passwords.");
    }
    var limit = Math.floor(0xFFFFFFFF / max) * max;
    var buf = new Uint32Array(1);
    do { window.crypto.getRandomValues(buf); } while (buf[0] >= limit);
    return buf[0] % max;
  }

  function pickOne(set) { return set.charAt(rand(set.length)); }

  function shuffle(str) {
    var a = str.split("");
    for (var i = a.length - 1; i > 0; i--) {
      var j = rand(i + 1);
      var tmp = a[i]; a[i] = a[j]; a[j] = tmp;
    }
    return a.join("");
  }

  function build() {
    var length = parseInt(lengthInput.value, 10) || 16;
    var pools = [];
    var required = [];
    ["lower", "upper", "digits", "symbols"].forEach(function (k) {
      if (toggles[k].checked) {
        var set = SETS[k];
        if (toggles.exclude.checked) set = set.replace(AMBIGUOUS, "");
        if (set.length) {
          pools.push(set);
          required.push(pickOne(set));
        }
      }
    });
    if (!pools.length) {
      toggles.lower.checked = true;
      return build();
    }
    var combined = pools.join("");
    var remaining = length - required.length;
    if (remaining < 0) {
      required = required.slice(0, length);
      remaining = 0;
    }
    var out = required.slice();
    for (var i = 0; i < remaining; i++) out.push(pickOne(combined));
    return shuffle(out.join(""));
  }

  function entropyBits(length) {
    var poolSize = 0;
    ["lower", "upper", "digits", "symbols"].forEach(function (k) {
      if (toggles[k].checked) {
        var set = SETS[k];
        if (toggles.exclude.checked) set = set.replace(AMBIGUOUS, "");
        poolSize += set.length;
      }
    });
    if (poolSize === 0) return 0;
    return length * Math.log2(poolSize);
  }

  function rateStrength(bits) {
    if (bits < 40) return { level: 1, pt: "Fraca" };
    if (bits < 60) return { level: 2, pt: "Razoável" };
    if (bits < 80) return { level: 3, pt: "Forte" };
    return { level: 4, pt: "Excelente" };
  }

  function updateStrength(pw) {
    var bits = entropyBits(pw.length);
    var rating = rateStrength(bits);
    strengthBox.setAttribute("data-strength", String(rating.level));
    strengthLabel.textContent = rating.pt + " · " + Math.round(bits) + " bits";
  }

  function generate() {
    var pw = build();
    fld.textContent = pw;
    updateStrength(pw);
    // Resetar estado do botão copiar se tinha acabado de mostrar "Copiado"
    copyBtn.classList.remove("is-copied");
  }

  var toastTimer;
  function showToast(msg) {
    toast.textContent = msg;
    toast.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toast.classList.remove("show"); }, 1800);
  }

  var copyResetTimer;
  function markCopied() {
    showToast("Senha copiada");
    copyBtn.classList.add("is-copied");
    clearTimeout(copyResetTimer);
    copyResetTimer = setTimeout(function () {
      copyBtn.classList.remove("is-copied");
    }, 1600);
  }

  function selectField() {
    var range = document.createRange();
    range.selectNodeContents(fld);
    var sel = window.getSelection();
    sel.removeAllRanges();
    sel.addRange(range);
  }

  function copyToClipboard() {
    var text = fld.textContent;
    if (!text) return;
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(markCopied).catch(fallback);
    } else {
      fallback();
    }
    function fallback() {
      selectField();
      try {
        if (document.execCommand("copy")) markCopied();
      } catch (_) {}
      window.getSelection().removeAllRanges();
    }
  }

  // Click no campo: seleciona tudo (padrão de input readonly, útil pra copiar manual)
  fld.addEventListener("click", selectField);

  lengthInput.addEventListener("input", function () {
    lengthValue.textContent = lengthInput.value;
    generate();
  });
  Object.keys(toggles).forEach(function (k) {
    toggles[k].addEventListener("change", generate);
  });
  regenBtn.addEventListener("click", generate);
  copyBtn.addEventListener("click", copyToClipboard);

  lengthValue.textContent = lengthInput.value;
  generate();
})();
