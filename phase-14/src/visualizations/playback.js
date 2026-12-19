StepUp.playback = (() => {
  const tau = 2 * Math.PI;
  const titles = {
    harmonics: "Build the signal",
    basis: "Stretch the eigenvectors",
    phase: "Rotate the phasors",
  };
  function sample({ id, a, b, harmonic = 2 }, t) {
    if (id === "harmonics") {
      const x = t * tau,
        u = a * Math.cos(x),
        v = b * Math.sin(harmonic * x);
      return [u, v, u + v];
    }
    if (id === "basis") return [1 + t * (b + a - 1), 1 + t * (b - a - 1)];
    if (id === "phase") {
      const angle = t * tau,
        z = a / Math.hypot(a, b),
        lag = Math.atan2(b, a);
      return [
        Math.cos(angle),
        Math.sin(angle),
        z * Math.cos(angle - lag),
        z * Math.sin(angle - lag),
      ];
    }
    return [1 - Math.cos(Math.PI * t)];
  }
  function controls() {
    return `<div class="transport"><button type="button" data-play>Play</button><input aria-label="Animation position" type="range" min="0" max="1000" value="0"><button type="button" data-reset>Reset</button></div><output aria-live="off"></output>`;
  }
  function panel(ex) {
    if (!titles[ex.id]) return "";
    return `<details class="motion"><summary>${titles[ex.id]} · visual aid</summary><div class="frame"></div>${controls()}<p>${
      {
        harmonics:
          "Blue and gold show the individual waves. At each time, add their signed heights to get the green signal. Its period is 2π.",
        basis:
          "Watch the diagonal and anti-diagonal directions. The map changes continuously from I to A along (1−t)I + tA. The two directions stay fixed.",
        phase:
          "Blue is the unit input. Green is the filtered output. Their angles advance together while their separation stays fixed.",
      }[ex.id]
    }</p></details>`;
  }
  function plot(root, ex, t) {
    const values = sample(ex, t),
      { a, b, id } = ex;
    const colors = ["#87b8ff", "#ffd083", "#75ebc8"];
    const line = (x, y, u, v, color) =>
      `<path d="M${x} ${y}L${u} ${v}" stroke="${color}" stroke-width="2.5"/>`;
    let art = line(10, 90, 350, 90, "#496076"),
      caption;
    if (id === "harmonics") {
      const y = (n) => 90 - (75 * n) / (Math.abs(a) + Math.abs(b));
      for (let j = 0; j < 3; j++) {
        const pts = Array.from({ length: 161 }, (_, i) => {
          const f = (t * i) / 160;
          return [10 + 340 * f, y(sample(ex, f)[j])].join(",");
        });
        art += `<polyline fill="none" stroke="${colors[j]}" stroke-width="${j === 2 ? 3 : 1.6}" points="${pts.join(" ")}"/><circle cx="${10 + t * 340}" cy="${y(values[j])}" r="4" fill="${colors[j]}"/>`;
      }
      caption = "Time " + (tau * t).toFixed(2) + " · components and sum";
    } else {
      art += line(180, 5, 180, 175, "#496076");
      const vector = (x, y, c) =>
        line(180, 90, 180 + x, 90 - y, c) +
        `<circle cx="${180 + x}" cy="${90 - y}" r="4" fill="${c}"/>`;
      if (id === "basis") {
        const k = 76 / (a + b);
        for (const sign of [-1, 1])
          art += line(100, 90 + sign * 80, 260, 90 - sign * 80, "#496076");
        art +=
          vector(k * values[0], k * values[0], colors[0]) +
          vector(k * values[1], -k * values[1], colors[1]);
        caption = "Scale along (1,1) and (1,−1)";
      } else {
        art += '<circle cx="180" cy="90" r="75" fill="none" stroke="#496076"/>';
        art +=
          vector(values[0] * 75, values[1] * 75, colors[0]) +
          vector(values[2] * 75, values[3] * 75, colors[2]);
        caption = "Input and output coordinates";
      }
    }
    root.querySelector(".frame").innerHTML =
      `<svg role="img" aria-label="${titles[id]}" viewBox="0 0 360 180">${art}</svg>`;
    root.querySelector("output").textContent =
      caption + " · " + values.map((v) => v.toFixed(2)).join(", ");
  }
  function attach(root, draw) {
    if (!root) return;
    const button = root.querySelector("[data-play]"),
      slider = root.querySelector(".transport input");
    const reduced = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    function stop() {
      cancelAnimationFrame(frame);
      frame = 0;
      button.textContent = reduced.matches ? "Step" : "Play";
    }
    function seek(n) {
      slider.value = n;
      draw(+slider.value / 1000);
    }
    slider.oninput = () => {
      stop();
      seek(slider.value);
    };
    root.querySelector("[data-reset]").onclick = () => {
      stop();
      seek(0);
    };
    root.ontoggle = () => {
      if (!root.open) stop();
    };
    button.onclick = () => {
      if (frame) return stop();
      if (+slider.value >= 1000) seek(0);
      if (reduced.matches) return seek(+slider.value + 100);
      const start = performance.now() - Number(slider.value) * 7;
      button.textContent = "Pause";
      function tick(now) {
        if (!root.isConnected || reduced.matches || document.hidden)
          return stop();
        seek(Math.max(0, (now - start) / 7));
        if (+slider.value === 1000) return stop();
        frame = requestAnimationFrame(tick);
      }
      frame = requestAnimationFrame(tick);
    };
    stop();
    seek(0);
  }
  return { sample, controls, panel, attach, plot };
})();
