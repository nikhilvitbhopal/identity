(function () {
  const BOOT_LINES = [
    { text: "████████████████████████████████████", delay: 0 },
    { text: "AURA OS v2.084 - CLASSIFIED TERMINAL", delay: 100 },
    { text: "████████████████████████████████████", delay: 200 },
    { text: "", delay: 300 },
    { text: "[BOOT] Initializing secure kernel...       [OK]", delay: 400 },
    { text: "[BOOT] Loading biometric modules...        [OK]", delay: 700 },
    { text: "[BOOT] Establishing encrypted link...      [OK]", delay: 1000 },
    { text: "[BOOT] Locating Subject A-34 dossier...    [OK]", delay: 1300 },
    { text: "[BOOT] Decrypting personal files...        [OK]", delay: 1600 },
    { text: "[WARN] UNAUTHORIZED ACCESS DETECTED", delay: 1900 },
    { text: "[BOOT] Bypassing firewall...               [OK]", delay: 2400 },
    { text: "", delay: 2700 },
    { text: "ACCESS GRANTED. PROCEED WITH CAUTION.", delay: 2800 },
    { text: "", delay: 3100 },
    { text: "Type  help  to list available commands.", delay: 3200 },
    { text: "████████████████████████████████████", delay: 3400 },
  ];

  function applyLineStyling(line, element) {
    if (line.text.includes("[WARN]")) {
      element.classList.add("error", "flicker");
    } else if (line.text.includes("ACCESS GRANTED")) {
      element.classList.add("success");
    } else if (line.text.includes("[BOOT]")) {
      element.classList.add("system");
    }
  }

  async function runBootSequence() {
    const bootScreen = document.getElementById("boot-screen");
    const bootText = document.getElementById("boot-text");
    const wrapper = document.getElementById("terminal-wrapper");
    const subjectId = document.getElementById("subject-id");

    if (!bootScreen || !bootText || !wrapper) {
      window.__initTerminal?.();
      return;
    }

    await new Promise((resolve) => window.setTimeout(resolve, 300));

    let elapsed = 0;
    for (const line of BOOT_LINES) {
      const wait = Math.max(0, line.delay - elapsed);
      if (wait > 0) {
        await new Promise((resolve) => window.setTimeout(resolve, wait));
      }
      elapsed = line.delay;
      const row = document.createElement("div");
      bootText.appendChild(row);
      applyLineStyling(line, row);
      if (line.text) {
        await new Promise((resolve) => {
          window.typewrite(row, line.text, 8, resolve);
        });
      }
    }

    window.setTimeout(() => {
      bootScreen.classList.add("is-hidden");
      wrapper.classList.add("is-ready");
      window.__initTerminal?.();
      if (subjectId) {
        window.glitchElement(subjectId, 1000);
      }
      window.setTimeout(() => {
        bootScreen.style.display = "none";
      }, 800);
    }, 500);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", runBootSequence, { once: true });
  } else {
    runBootSequence();
  }
})();
