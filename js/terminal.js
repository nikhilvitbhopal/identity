(function () {
  const state = {
    history: [],
    historyIndex: -1,
    inputLocked: false,
    cursorRaf: null,
    mouseRaf: null,
    mouseTarget: { x: window.innerWidth / 2, y: window.innerHeight / 2 },
    mouseCurrent: { x: window.innerWidth / 2, y: window.innerHeight / 2 },
    bootCompleted: false,
    titleState: 0,
    titleTimer: null,
    konamiIndex: 0,
    circuitRaf: null,
  };

  const KONAMI = [
    "ArrowUp",
    "ArrowUp",
    "ArrowDown",
    "ArrowDown",
    "ArrowLeft",
    "ArrowRight",
    "ArrowLeft",
    "ArrowRight",
    "b",
    "a",
  ];

  function $(id) {
    return document.getElementById(id);
  }

  function getOutput() {
    return $("terminal-output");
  }

  function getInput() {
    return $("terminal-input");
  }

  function focusInput() {
    const input = getInput();
    if (input) {
      input.focus({ preventScroll: true });
    }
  }

  function escapeHtml(text) {
    return String(text)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function colorValue(color) {
    const map = {
      cyan: "var(--cyan)",
      white: "var(--white)",
      red: "var(--red)",
      green: "var(--green)",
    };
    return map[color] || color || "";
  }

  function scrollOutputToBottom() {
    const output = getOutput();
    if (output) {
      output.scrollTop = output.scrollHeight;
    }
  }

  function appendOutputBlock(options = {}, build) {
    const output = getOutput();
    if (!output) {
      return null;
    }

    const block = document.createElement("div");
    const classes = ["output-block"];
    if (options.type) {
      classes.push(options.type);
    }
    if (options.className) {
      classes.push(options.className);
    }
    block.className = classes.join(" ");
    if (options.color) {
      block.style.color = colorValue(options.color);
    }
    if (options.delay) {
      block.style.opacity = "0";
      block.style.transform = "translateY(3px)";
      block.style.transition = "opacity 250ms ease, transform 250ms ease";
    }
    output.appendChild(block);

    const mount = () => {
      block.style.opacity = "1";
      block.style.transform = "translateY(0)";
      if (typeof build === "function") {
        build(block);
      }
      scrollOutputToBottom();
    };

    if (options.delay) {
      window.setTimeout(mount, options.delay);
    } else {
      mount();
    }

    return block;
  }

  function printOutput(content, options = {}) {
    const {
      type = "text",
      color,
      typewriter = true,
      delay = 0,
      className = "",
      speed = 12,
    } = options;

    const block = appendOutputBlock({ type, color, delay, className }, (mount) => {
      const pre = document.createElement("pre");
      mount.appendChild(pre);
      const text = String(content ?? "");
      if (typewriter) {
        window.typewrite(pre, text, speed, scrollOutputToBottom);
      } else {
        pre.textContent = text;
      }
    });

    return block;
  }

  function renderDataFields() {
    const container = $("data-fields");
    const subject = window.PORTFOLIO_DATA?.subject;
    if (!container || !subject) {
      return;
    }

    const rows = [
      ["NAME", subject.name],
      ["INCEPT DATE", subject.inceptDate],
      ["FUNCTION", subject.function],
      ["STATE", subject.mentalState],
      ["LOCATION", subject.location],
      ["THREAT", subject.threatLevel],
      ["SKILLS", subject.specialSkills.join(" | ")],
    ];

    container.innerHTML = "";
    rows.forEach(([label, value]) => {
      const row = document.createElement("div");
      row.className = "data-row";
      const left = document.createElement("span");
      left.className = "label";
      left.textContent = label;
      const right = document.createElement("span");
      right.className = "value";
      right.textContent = value;
      row.append(left, right);
      container.appendChild(row);
    });
  }

  function renderBinaryTicker() {
    const ticker = $("binary-ticker");
    if (!ticker) {
      return;
    }

    const base = Array.from({ length: 160 }, () => (Math.random() > 0.5 ? "1" : "0")).join("");
    ticker.innerHTML = `<span>${base} ${base} ${base}</span>`;
  }

  function generateFingerprintPattern() {
    const box = $("fingerprint-box");
    if (!box) {
      return;
    }
    box.setAttribute("aria-hidden", "true");
  }

  function attachMouseFollower() {
    const update = () => {
      state.mouseCurrent.x += (state.mouseTarget.x - state.mouseCurrent.x) * 0.32;
      state.mouseCurrent.y += (state.mouseTarget.y - state.mouseCurrent.y) * 0.32;
      document.body.style.setProperty("--cursor-x", `${state.mouseCurrent.x}px`);
      document.body.style.setProperty("--cursor-y", `${state.mouseCurrent.y}px`);
      state.mouseRaf = window.requestAnimationFrame(update);
    };

    window.addEventListener(
      "mousemove",
      (event) => {
        state.mouseTarget.x = event.clientX;
        state.mouseTarget.y = event.clientY;
      },
      { passive: true }
    );

    update();
  }

  function setupClickRefocus() {
    document.addEventListener("pointerdown", () => {
      window.setTimeout(focusInput, 0);
    });
  }

  function setupPasteHandling() {
    const input = getInput();
    if (!input) {
      return;
    }

    input.addEventListener("paste", (event) => {
      event.preventDefault();
      const text = event.clipboardData?.getData("text/plain") ?? "";
      document.execCommand("insertText", false, text.replace(/\r?\n/g, " "));
    });

    input.addEventListener("input", () => {
      input.textContent = input.textContent.replace(/\s+/g, " ");
      placeCaretAtEnd(input);
    });
  }

  function placeCaretAtEnd(el) {
    const range = document.createRange();
    const selection = window.getSelection();
    range.selectNodeContents(el);
    range.collapse(false);
    selection.removeAllRanges();
    selection.addRange(range);
  }

  function executeCommand(raw) {
    const trimmed = String(raw ?? "").trim();
    if (!trimmed) {
      return;
    }

    printOutput(`SYSTEM:~$ ${trimmed}`, { type: "echo", typewriter: false });
    state.history.push(trimmed);
    state.historyIndex = state.history.length;

    const parts = trimmed.split(/\s+/);
    const command = parts[0].toLowerCase();
    const args = parts.slice(1);

    if (window.COMMANDS?.[command]) {
      window.COMMANDS[command].execute(args);
    } else {
      printOutput(`Command not found: '${command}'. Type 'help' for available commands.`, {
        type: "error",
        typewriter: true,
      });
    }
  }

  function handleKeydown(event) {
    const input = getInput();
    if (!input) {
      return;
    }

    const current = input.textContent.trim();

    if (event.key === "Enter") {
      event.preventDefault();
      executeCommand(current);
      input.textContent = "";
      return;
    }

    if (event.key === "ArrowUp") {
      event.preventDefault();
      if (state.history.length === 0) {
        return;
      }
      state.historyIndex = Math.max(0, state.historyIndex - 1);
      input.textContent = state.history[state.historyIndex] || "";
      placeCaretAtEnd(input);
      return;
    }

    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (state.history.length === 0) {
        return;
      }
      state.historyIndex = Math.min(state.history.length, state.historyIndex + 1);
      input.textContent = state.history[state.historyIndex] || "";
      placeCaretAtEnd(input);
      return;
    }

    if (event.key === "Tab") {
      event.preventDefault();
      const commandNames = Object.keys(window.COMMANDS || {});
      const found = commandNames.find((name) => name.startsWith(current.toLowerCase()));
      if (found) {
        input.textContent = found;
        placeCaretAtEnd(input);
      }
      return;
    }

    if (event.key === "Escape") {
      input.textContent = "";
      return;
    }

    if (event.key.length === 1 && !event.ctrlKey && !event.metaKey && !event.altKey) {
      window.requestAnimationFrame(() => {
        input.textContent = input.textContent.replace(/\s+/g, " ");
        placeCaretAtEnd(input);
      });
    }
  }

  function setupTitleBlink() {
    const hiddenTitles = ["SUBJECT A-34", ">> AWAITING INPUT"];
    if (state.titleTimer) {
      window.clearInterval(state.titleTimer);
    }

    state.titleTimer = window.setInterval(() => {
      if (document.visibilityState === "hidden") {
        document.title = hiddenTitles[state.titleState % hiddenTitles.length];
        state.titleState += 1;
      } else {
        document.title = "SUBJECT A-34 // TORRA.TAHA";
      }
    }, 1100);
  }

  function initCircuitBoard() {
    const canvas = $("circuit-canvas");
    if (!canvas) {
      return null;
    }

    const ctx = canvas.getContext("2d");
    const nodes = [];
    let t = 0;
    let running = true;
    let rafId = null;

    function resize() {
      const width = canvas.clientWidth || canvas.parentElement?.clientWidth || 1;
      const height = canvas.clientHeight || canvas.parentElement?.clientHeight || 1;
      const dpr = Math.max(1, window.devicePixelRatio || 1);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      nodes.length = 0;

      const columns = 9;
      const rows = 5;
      const xStep = width / (columns + 1);
      const yStep = height / (rows + 1);
      for (let row = 1; row <= rows; row += 1) {
        for (let column = 1; column <= columns; column += 1) {
          nodes.push({
            x: xStep * column,
            y: yStep * row,
            phase: Math.random() * Math.PI * 2,
            speed: 0.6 + Math.random() * 1.8,
          });
        }
      }
    }

    function draw() {
      if (!running) {
        return;
      }

      const width = canvas.clientWidth || canvas.parentElement?.clientWidth || 1;
      const height = canvas.clientHeight || canvas.parentElement?.clientHeight || 1;
      ctx.clearRect(0, 0, width, height);

      ctx.save();
      ctx.strokeStyle = "rgba(0, 207, 255, 0.08)";
      ctx.lineWidth = 1;
      for (let x = 0; x <= width; x += 28) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y <= height; y += 28) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      ctx.restore();

      ctx.save();
      ctx.strokeStyle = "rgba(0, 207, 255, 0.36)";
      ctx.lineWidth = 1.2;
      nodes.forEach((node, index) => {
        const next = nodes[index + 1];
        if (next && Math.abs(next.y - node.y) < 1) {
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(next.x, next.y);
          ctx.stroke();
        }
        const below = nodes[index + 9];
        if (below) {
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(below.x, below.y);
          ctx.stroke();
        }
      });
      ctx.restore();

      nodes.forEach((node, index) => {
        const pulse = 0.7 + Math.sin(t * node.speed + node.phase) * 0.3;
        const active = Math.sin(t * 2.1 + index * 0.45) > 0.92;
        ctx.save();
        ctx.beginPath();
        ctx.arc(node.x, node.y, active ? 3.2 : 2, 0, Math.PI * 2);
        ctx.fillStyle = active ? "rgba(232, 244, 248, 0.85)" : "rgba(0, 207, 255, 0.85)";
        ctx.shadowColor = "rgba(0, 207, 255, 0.45)";
        ctx.shadowBlur = active ? 16 : 8;
        ctx.fill();
        ctx.restore();

        if (index % 11 === 0) {
          ctx.save();
          ctx.strokeStyle = `rgba(0, 207, 255, ${0.2 + pulse * 0.2})`;
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(node.x + 18, node.y);
          ctx.lineTo(node.x + 18, node.y + 12);
          ctx.lineTo(node.x + 32, node.y + 12);
          ctx.stroke();
          ctx.fillStyle = "rgba(0, 207, 255, 0.75)";
          ctx.beginPath();
          ctx.arc(node.x + 20 + (t * 42 + index * 17) % 26, node.y + 12, 1.4, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      });

      t += 0.016;
      rafId = window.requestAnimationFrame(draw);
    }

    function stop() {
      running = false;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function start() {
      if (running) {
        return;
      }
      running = true;
      draw();
    }

    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") {
        stop();
      } else {
        start();
      }
    });

    resize();
    draw();

    return { resize, stop, start };
  }

  function setupInputLine() {
    const input = getInput();
    if (!input) {
      return;
    }

    input.addEventListener("keydown", handleKeydown);
    input.addEventListener("keyup", () => {
      input.textContent = input.textContent.replace(/\s+/g, " ");
      placeCaretAtEnd(input);
    });
    input.addEventListener("focus", () => {
      placeCaretAtEnd(input);
    });
    input.addEventListener("blur", () => {
      window.setTimeout(focusInput, 50);
    });
  }

  function initializeTerminal() {
    if (state.bootCompleted) {
      return;
    }
    state.bootCompleted = true;

    renderDataFields();
    renderBinaryTicker();
    generateFingerprintPattern();
    setupInputLine();
    setupPasteHandling();
    setupClickRefocus();
    attachMouseFollower();
    setupTitleBlink();
    initCircuitBoard();
    window.initWaveform?.("waveform-canvas");

    const subjectId = $("subject-id");
    if (subjectId) {
      window.glitchElement(subjectId, 1200);
    }

    const profileImg = $("profile-img");
    if (profileImg) {
      profileImg.addEventListener("error", () => {
        const fallbackSvg = encodeURIComponent(`
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 900">
            <defs>
              <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
                <stop offset="0%" stop-color="#050A0E"/>
                <stop offset="100%" stop-color="#081A25"/>
              </linearGradient>
            </defs>
            <rect width="800" height="900" fill="url(#g)"/>
            <g fill="none" stroke="#00CFFF" opacity="0.55">
              <path d="M130 280c50-90 190-120 270-20 50 63 45 151-10 200-72 63-172 76-246 24-78-55-102-139-14-204z"/>
              <path d="M165 220h450v460H165z" opacity="0.15"/>
              <circle cx="400" cy="370" r="120" opacity="0.18"/>
              <circle cx="400" cy="370" r="180" opacity="0.1"/>
            </g>
            <circle cx="350" cy="350" r="12" fill="#E8F4F8"/>
            <circle cx="450" cy="350" r="12" fill="#E8F4F8"/>
            <path d="M330 430c40 20 100 20 140 0" stroke="#E8F4F8" stroke-width="10" stroke-linecap="round"/>
          </svg>
        `);
        profileImg.src = `data:image/svg+xml;charset=UTF-8,${fallbackSvg}`;
      });
    }

    focusInput();
  }

  function setupKonami() {
    document.addEventListener("keydown", (event) => {
      const expected = KONAMI[state.konamiIndex];
      const key = event.key.length === 1 ? event.key.toLowerCase() : event.key;
      if (key === expected) {
        state.konamiIndex += 1;
        if (state.konamiIndex === KONAMI.length) {
          state.konamiIndex = 0;
          window.fullScreenGlitch(3000);
          window.setTimeout(() => {
            printOutput("KONAMI ACCESS GRANTED.", { color: "green", typewriter: true });
          }, 1000);
        }
      } else {
        state.konamiIndex = key === KONAMI[0] ? 1 : 0;
      }
    });
  }

  window.printOutput = printOutput;
  window.appendOutputBlock = appendOutputBlock;
  window.renderDataFields = renderDataFields;
  window.scrollTerminalToBottom = scrollOutputToBottom;
  window.__initTerminal = initializeTerminal;

  window.addEventListener("DOMContentLoaded", () => {
    setupKonami();
    focusInput();
  });
})();
