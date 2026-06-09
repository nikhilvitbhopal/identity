(function () {
  function initWaveform(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) {
      return null;
    }

    const ctx = canvas.getContext("2d");
    let phase = 0;
    let amplitudeBoost = 1;
    let rafId = null;
    let running = true;
    let dpr = Math.max(1, window.devicePixelRatio || 1);

    function resize() {
      const width = canvas.clientWidth || canvas.parentElement?.clientWidth || 1;
      const height = canvas.clientHeight || canvas.parentElement?.clientHeight || 1;
      dpr = Math.max(1, window.devicePixelRatio || 1);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    function drawGrid(width, height) {
      ctx.save();
      ctx.strokeStyle = "rgba(0, 207, 255, 0.08)";
      ctx.lineWidth = 1;

      for (let x = 0; x <= width; x += 32) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }

      for (let y = 0; y <= height; y += 12) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      ctx.restore();
    }

    function drawWave(width, height, color, offset, scale, lineWidth) {
      ctx.save();
      ctx.strokeStyle = color;
      ctx.lineWidth = lineWidth;
      ctx.shadowColor = "rgba(0, 207, 255, 0.35)";
      ctx.shadowBlur = 10;
      ctx.beginPath();
      for (let x = 0; x <= width; x += 3) {
        const y =
          height / 2 +
          Math.sin(x * 0.05 + phase + offset) * 10 * scale * amplitudeBoost +
          Math.sin(x * 0.011 + phase * 0.7 + offset) * 4 * scale;
        if (x === 0) {
          ctx.moveTo(x, y);
        } else {
          ctx.lineTo(x, y);
        }
      }
      ctx.stroke();
      ctx.restore();
    }

    function draw() {
      if (!running) {
        return;
      }

      const width = canvas.clientWidth || canvas.parentElement?.clientWidth || 1;
      const height = canvas.clientHeight || canvas.parentElement?.clientHeight || 1;

      ctx.clearRect(0, 0, width, height);
      drawGrid(width, height);
      drawWave(width, height, "rgba(0, 207, 255, 0.94)", 0, 1, 1.4);
      drawWave(width, height, "rgba(0, 207, 255, 0.28)", 1.3, 0.65, 1);
      drawWave(width, height, "rgba(232, 244, 248, 0.22)", 2.2, 0.4, 0.8);

      phase += 0.04;
      amplitudeBoost += (1 - amplitudeBoost) * 0.08;
      rafId = window.requestAnimationFrame(draw);
    }

    function start() {
      if (running) {
        return;
      }
      running = true;
      draw();
    }

    function stop() {
      running = false;
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
        rafId = null;
      }
    }

    function pulseWaveform(strength = 1.75, duration = 420) {
      amplitudeBoost = Math.max(amplitudeBoost, strength);
      if (canvas) {
        canvas.classList.add("wave-pulse");
        window.setTimeout(() => {
          canvas.classList.remove("wave-pulse");
        }, duration);
      }
    }

    window.addEventListener("resize", resize, { passive: true });
    document.addEventListener("visibilitychange", () => {
      if (document.visibilityState === "hidden") {
        stop();
      } else if (!running) {
        start();
      }
    });

    resize();
    draw();

    window.spikeWaveform = pulseWaveform;

    return {
      pulse: pulseWaveform,
      resize,
      stop,
      start,
    };
  }

  window.initWaveform = initWaveform;
})();
