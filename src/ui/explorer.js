StepUp.explorer = (lab, state, save) => {
  const { $, E } = StepUp.ui,
    root = $("#experiment");
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const clamp = (x, a, b, f) =>
    Number.isFinite(x) ? Math.max(a, Math.min(b, x)) : f;
  let n = Math.round(clamp(state.n, lab.min, lab.max, lab.start)),
    frame = clamp(state.frame, 0, 100, 40),
    timer;
  root.innerHTML = `<h2>${E(lab.label)}</h2><p>${E(lab.caption)}</p>
    ${lab.model(n, 0).code ? `<details><summary>Follow the pseudocode</summary><pre>${E(lab.model(n, 0).code)}</pre></details>` : ""}
    ${lab.guide ? `<details><summary>Try an experiment</summary><p>${E(lab.guide.prompt)}</p><label>Predict<input id="forecast" placeholder="What will change?"></label><p>Experiment with the sliders. Observe the readout and compare it with your prediction.</p><label>Explain<input id="explain" placeholder="Why did that happen?"></label><details><summary>Compare reasoning</summary><p id="finding" role="status"></p></details><p>Apply the rule to another setting, then check it. Notes clear when you leave this experiment.</p></details>` : ""}
    <div class="blackboard"></div>
    <label>${E(lab.control)} <output id="value"></output><input id="parameter" type="range" min="${lab.min}" max="${lab.max}" value="${n}"></label>
    <label>Position<input id="position" type="range" min="0" max="100" value="${frame}"></label>
    <div class="actions"><button id="play">${motion.matches ? "Step" : "Play"}</button><button id="replay">Replay</button></div>`;
  const board = root.querySelector(".blackboard"),
    play = $("#play");
  function draw() {
    const data = lab.model(n, frame / 100);
    const g = lab.guide;
    if (g)
      $("#finding").textContent =
        n === g.target && (g.position === null || frame === g.position)
          ? g.reason
          : "Position " +
            frame +
            "% · " +
            (n === g.target
              ? "Explore the curve or trace."
              : "Try changing " + lab.control.toLowerCase() + ".");
    $("#position").value = frame;
    $("#value").textContent = n;
    $("#position").setAttribute("aria-valuetext", data.readout);
    let graphic = "";
    if (data.rows) {
      graphic = `<div class="trace">${data.rows
        .slice(Math.max(0, data.i - 4), data.i + 1)
        .map(
          (r, j) =>
            `<div class="${j === Math.min(4, data.i) ? "current" : ""}">${E(r)}</div>`,
        )
        .join("")}</div>`;
    } else {
      const [a, b, c, d] = data.bounds;
      const xy = ([x, y]) => [
        24 + (552 * (x - a)) / (b - a),
        294 - (276 * (y - c)) / (d - c),
      ];
      const [x, y] = xy([data.x, data.y]);
      const points = (list) => list.map((p) => xy(p).join(",")).join(" ");
      const colors = ["#8bcaff", "#ffd27c", "#67eac6"];
      const axes = [
        [
          [a, Math.max(c, 0)],
          [b, Math.max(c, 0)],
        ],
        [
          [0, c],
          [0, d],
        ],
      ];
      graphic = `<svg viewBox="0 0 600 332" role="img" aria-label="${E(lab.label + " · " + data.readout)}">
        ${axes.map((z) => `<polyline stroke="#778ca6" stroke-width="1.6" points="${points(z)}"/>`).join("")}
        ${data.areas.map((z, i) => `<polygon stroke="#ffd27c" fill="#ffd27c" fill-opacity="${data.mass && i === data.x ? 0.9 : 0.32}" points="${points(z)}"/>`).join("")}
        ${data.lines.map((z, i) => `<polyline stroke="${colors[i]}" stroke-width="4" stroke-linejoin="round" fill="none" points="${points(z)}"/>`).join("")}
        ${(data.samples || [])
          .map(
            ([u, v]) =>
              `<polyline points="${points([
                [u, v],
                [u, data.lines[0][u * 50][1]],
              ])}" stroke="#ffd27c" stroke-width="3"/><circle cx="${xy([u, v])[0]}" cy="${xy([u, v])[1]}" r="6" fill="#ffd27c"/>`,
          )
          .join("")}
        <g font-size="22" fill="#dce9ff">${(data.mass ? [0, 1, 2, 3, 4] : [a, b]).map((u) => `<text x="${xy([u, 0])[0]}" y="322" text-anchor="${u === a ? "start" : u === b ? "end" : "middle"}">${Number(u.toFixed(2))}</text>`).join("")}</g>
        <circle cx="${x}" cy="${y}" r="7" stroke="#0d1824" stroke-width="2" fill="white"/></svg>`;
    }
    board.innerHTML =
      graphic +
      `<div>${data.rows ? "Step " + (data.i + 1) + " of " + data.rows.length : E(data.readout)}</div>`;
    Object.assign(state, { n, frame });
  }
  function stop() {
    clearInterval(timer);
    timer = null;
    play.textContent = motion.matches ? "Step" : "Play";
    save();
  }
  function start() {
    if (timer) return stop();
    if (frame >= 100) frame = 0;
    const rows = lab.model(n, 0).rows;
    function advance() {
      if (!play.isConnected) {
        clearInterval(timer);
        return;
      }
      frame = rows
        ? Math.round(
            (100 * (Math.round((frame * (rows.length - 1)) / 100) + 1)) /
              (rows.length - 1),
          )
        : frame + (motion.matches ? 10 : 1);
      frame = Math.min(100, frame);
      draw();
      if (frame === 100 || motion.matches) stop();
    }
    if (motion.matches) return advance();
    play.textContent = "Pause";
    timer = setInterval(advance, rows ? 850 : 60);
  }
  $("#parameter").oninput = (e) => {
    n = +e.target.value;
    draw();
    stop();
  };
  $("#position").oninput = (e) => {
    frame = +e.target.value;
    draw();
    stop();
  };
  play.onclick = start;
  $("#replay").onclick = () => {
    frame = 0;
    draw();
    stop();
    if (!motion.matches) start();
  };
  draw();
};
