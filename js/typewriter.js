(function () {
  function typewrite(element, text, speed = 28, callback) {
    if (!element) {
      if (typeof callback === "function") {
        callback();
      }
      return function cancel() {};
    }

    const source = String(text ?? "");
    let index = 0;
    let cancelled = false;

    element.textContent = "";

    function step() {
      if (cancelled) {
        return;
      }

      if (index >= source.length) {
        if (typeof callback === "function") {
          callback();
        }
        return;
      }

      const char = source[index++];
      element.textContent += char;
      const delay = char === "\n" ? Math.max(speed * 2, 16) : speed;
      window.setTimeout(step, delay);
    }

    step();

    return function cancel() {
      cancelled = true;
    };
  }

  window.typewrite = typewrite;
})();
