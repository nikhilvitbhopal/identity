(function () {
  function glitchElement(el, duration = 2000) {
    if (!el) {
      return;
    }

    const original = el.textContent;
    const chars = "アイウエオカキクケコ01101001ABCDEFXYZ#@!%";
    el.dataset.text = original;
    el.classList.add("glitch");

    const interval = window.setInterval(() => {
      el.textContent = original
        .split("")
        .map((char) => {
          if (char === " ") {
            return " ";
          }
          if (Math.random() < 0.3) {
            return chars[Math.floor(Math.random() * chars.length)];
          }
          return char;
        })
        .join("");
    }, 50);

    window.setTimeout(() => {
      window.clearInterval(interval);
      el.textContent = original;
      el.dataset.text = original;
      el.classList.remove("glitch");
    }, duration);
  }

  function createMatrixStream(width, height) {
    const chars = "01アイウエオカキクケコ";
    const length = Math.max(16, Math.floor(height / 8));
    let out = "";
    for (let i = 0; i < length; i += 1) {
      out += chars[Math.floor(Math.random() * chars.length)];
    }
    return out;
  }

  function fullScreenGlitch(duration = 3000) {
    const overlay = document.createElement("div");
    overlay.className = "matrix-overlay";

    const streamCount = Math.max(12, Math.floor(window.innerWidth / 90));
    for (let i = 0; i < streamCount; i += 1) {
      const stream = document.createElement("div");
      stream.className = "matrix-stream";
      stream.textContent = createMatrixStream(window.innerWidth, window.innerHeight);
      stream.style.left = `${Math.random() * 100}%`;
      stream.style.animationDuration = `${1.8 + Math.random() * 2.6}s`;
      stream.style.fontSize = `${10 + Math.random() * 8}px`;
      stream.style.opacity = `${0.2 + Math.random() * 0.6}`;
      overlay.appendChild(stream);
    }

    document.body.appendChild(overlay);

    window.setTimeout(() => {
      overlay.style.transition = "opacity 350ms ease";
      overlay.style.opacity = "0";
      window.setTimeout(() => {
        overlay.remove();
      }, 400);
    }, duration);
  }

  window.glitchElement = glitchElement;
  window.fullScreenGlitch = fullScreenGlitch;
})();
