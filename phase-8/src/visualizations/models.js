StepUp.drawModel = function (b, idx, modelT, onChange) {
  const { $, E } = StepUp.ui;
  let el = $("#model");
  if (!el) return;
  let m = b.model,
    t = modelT,
    x0 = 36,
    y0 = 140,
    w = 280,
    h = 110;
  let curve = (fn, max = 1) =>
    Array.from({ length: 101 }, (_, i) => {
      let x = i / 100;
      return `${i ? "L" : "M"}${x0 + w * x},${y0 - (h * fn(x)) / max}`;
    }).join(" ");
  let art = "",
    label = "",
    foot = "";
  let k = Number(
    (b.problem.match(/(?:y′=|y′\+|R=|H\(s\)=)(\d+)/) || [])[1] || 2,
  );
  if (m === "exp") {
    let f = (x) => 2 * Math.exp((k * x) / k);
    art = `<path d="${curve(f, 6)}" stroke="#70e0bd" fill="none" stroke-width="3"/><circle cx="${x0 + w * t}" cy="${y0 - (h * f(t)) / 6}" r="5" fill="#ffd083"/>`;
    label = "Growth curve · normalized time";
    foot = `x=${(t / k).toFixed(2)}, y=${f(t).toFixed(2)}`;
  } else if (m === "decay" || m === "charge") {
    let f = (x) =>
        m === "charge" ? 10 * (1 - Math.exp(-4 * x)) : 1 + 2 * Math.exp(-4 * x),
      max = m === "charge" ? 10 : 3;
    art = `<path d="${curve(f, max)}" stroke="#70e0bd" fill="none" stroke-width="3"/><circle cx="${x0 + w * t}" cy="${y0 - (h * f(t)) / max}" r="5" fill="#ffd083"/>`;
    label = m === "charge" ? "Capacitor charging" : "Exponential relaxation";
    foot = `${m === "charge" ? "t/τ" : "ax"}=${(4 * t).toFixed(2)} · value ${f(t).toFixed(2)}`;
  } else if (m === "wave") {
    let f = (x) => 0.5 + 0.4 * Math.cos(4 * Math.PI * x + Math.PI / 6),
      g = (x) =>
        0.5 + (0.4 / Math.sqrt(2)) * Math.cos(4 * Math.PI * x - Math.PI / 12);
    art = `<path d="${curve(f)}" stroke="#78a9ff" fill="none" stroke-width="2"/>${idx >= 3 ? `<path d="${curve(g)}" stroke="#70e0bd" fill="none" stroke-width="3"/>` : ""}<line x1="${x0 + w * t}" x2="${x0 + w * t}" y1="20" y2="140" stroke="#ffd083" stroke-dasharray="4 3"/>`;
    label = "Input (blue) and output (mint, revealed after phase)";
    foot = `ωt=${(4 * Math.PI * t).toFixed(2)} rad`;
  } else if (m === "triangle") {
    let f = (x) => 1 - Math.abs(2 * x - 1);
    art = `<path d="${curve(f)}" stroke="#70e0bd" fill="none" stroke-width="3"/><circle cx="${x0 + w * t}" cy="${y0 - h * f(t)}" r="5" fill="#ffd083"/>`;
    label = "Rectangle overlap length";
    foot = `t=${(4 * t).toFixed(2)}, overlap=${(2 * f(t)).toFixed(2)}`;
  } else if (m === "motion") {
    art = `<line x1="36" y1="108" x2="316" y2="108" stroke="#788ba4" stroke-width="3"/><rect x="${36 + 230 * t * t}" y="75" width="40" height="32" rx="5" fill="#70e0bd"/><path d="M${80 + 230 * t * t} 91h20m-6 -5 6 5 -6 5" stroke="#ffd083" fill="none" stroke-width="2"/>`;
    label = "Constant acceleration from rest";
    foot = `time ${(2 * t).toFixed(2)} s · position ${(6 * t * t).toFixed(2)} m · speed ${(6 * t).toFixed(2)} m/s`;
  } else if (m === "search") {
    let values = (b.problem.match(/\[(.*?)\]/) || [])[1]
      .split(",")
      .map((x) => x.trim());
    let lo = idx >= 4 ? 7 : idx >= 2 ? 5 : 0,
      hi = idx >= 5 ? 7 : 8,
      mid = idx >= 4 ? 7 : idx >= 2 ? 6 : 4;
    art = values
      .map(
        (v, i) =>
          `<rect x="${8 + i * 36}" y="60" width="32" height="38" rx="5" fill="${i === mid ? "#70e0bd" : i < lo || i > hi ? "#253142" : "#405779"}"/><text x="${24 + i * 36}" y="83" text-anchor="middle" fill="${i === mid ? "#10271e" : "#fff"}" font-size="11">${E(v)}</text><text x="${24 + i * 36}" y="115" text-anchor="middle" fill="#a7b6c9" font-size="10">${i}</text>`,
      )
      .join("");
    label = "Binary search · active interval";
    foot = `Bounds [${lo},${hi}], midpoint ${mid}`;
  } else {
    ({ art, label, foot } = StepUp.convergencePlot(b, t));
  }
  // Keep the range element mounted during a drag, including keyboard input.
  const current = $("#model-slider");
  if (current) {
    el.querySelector(".plot").innerHTML = art;
    el.lastElementChild.textContent = foot;
    current.setAttribute("aria-valuetext", foot);
    return;
  }
  el.innerHTML = `<small>${E(label)}</small><svg viewBox="0 0 345 155" role="img" aria-label="${E(label)}">${m === "search" || m === "motion" ? "" : '<path d="M36 15V140H320" fill="none" stroke="#526478"/><path d="M36 85H316M36 30H316" stroke="#273547" stroke-dasharray="4 4"/>'}<g class="plot">${art}</g></svg>${m === "search" ? "" : `<input type="range" min="0" max="1" step="0.01" value="${t}" aria-label="Explore model" aria-valuetext="${E(foot)}" id="model-slider">`}<small>${E(foot)}</small>`;
  let slider = $("#model-slider");
  if (slider) slider.oninput = (e) => onChange(Number(e.target.value));
};
