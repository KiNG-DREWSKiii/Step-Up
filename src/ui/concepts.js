StepUp.lessons = (() => {
  const { E, $, btn, tile } = StepUp.ui,
    { modules } = StepUp.library;
  const { find } = StepUp.training;
  const get = (id) => modules.find((m) => m.id === id);
  const priority = {
    recursive: "recursive",
    stride: "stride",
    logparts: "combined",
    repeated: "repeated",
    cyclic: "cyclic",
    division: "division",
    "odd-sine": "identity",
    discharge: "storage",
    cascade: "cascade",
    "summit-charge": "storage",
    "summit-dose": "fractions",
    "summit-network": "routing",
  };
  function forSkill(id) {
    const list = modules.filter((m) => m.skills.includes(id));
    const main = get(priority[id] || id);
    return main && list.includes(main)
      ? [main, ...list.filter((m) => m !== main)]
      : list;
  }
  const fixedMap = {
    "Polynomial × exponential": "parts",
    "Repeated IBP": "repeated",
    "Cyclic IBP": "cyclic",
    "Distinct linear factors": "fractions",
    "Improper rational function": "division",
    "Composite power": "substitution",
    "Odd sine power": "identity",
    "Exponential growth IVP": "separation",
    "Integrating factor IVP": "forcing",
    "Repeated characteristic root": "modes",
    "Charging capacitor": "storage",
    "Two-resistor loaded node": "node",
    "First-order low-pass sinusoid": "phase",
    "Rectangular pulse overlap": "overlap",
    "Triangular matrix eigenvalues": "eigen",
    "Spherical charge symmetry": "flux",
  };
  function review(id, b) {
    const list = b ? [get(fixedMap[b.type])].filter(Boolean) : forSkill(id);
    const lookup = btn("Encyclopedia", "nav:reference");
    if (!list.length) return lookup;
    return (
      btn("Review concept", "concept:" + list[0].id, "concept-link") +
      btn("Interactive lesson", "study:" + list[0].id) +
      lookup +
      (list.length > 1
        ? `<details><summary>Related lessons</summary>${list
            .slice(1)
            .map((m) => btn(m.title, "concept:" + m.id, "link"))
            .join("")}</details>`
        : "")
    );
  }
  function unit(items) {
    const lessons = [...new Set(items.flatMap((t) => forSkill(t.id)))];
    const first = items[0];
    const label = lessons.length
      ? lessons.map((m) => btn(m.title, "concept:" + m.id, "link")).join("")
      : "<p>No concept lesson for this unit yet.</p>";
    if (!first) return label;
    return `<div class="tracks"><section><h3>Learn</h3>${label}${lessons.length && items.some((t) => !forSkill(t.id).length) ? "<small>Partial coverage</small>" : ""}</section><section><h3>Practice</h3><p>Choose a method and justify each move.</p>${btn("Guided practice", "lesson:" + first.id + ":" + StepUp.mastery.nextSeed(first.id) + ":Guided Practice", "primary")}</section><section><h3>Challenge</h3><p>Build your own solution with typed steps.</p>${btn("Solve independently", "lesson:" + first.id + ":" + StepUp.mastery.nextSeed(first.id) + ":Independent Practice")}</section></div>`;
  }
  function diagram(m) {
    const visual = {
      harmonics: { id: "harmonics", a: 4, b: -2, harmonic: 3 },
      phase: { id: "phase", a: 3, b: 3 },
      eigen: { id: "basis", a: 1, b: 2 },
    }[m.id];
    const host = $("#illustration");
    if (visual) {
      host.innerHTML = StepUp.playback.panel(visual);
      const el = host.querySelector("details");
      el.open = true;
      StepUp.playback.attach(el, (t) => StepUp.playback.plot(el, visual, t));
      if (m.id === "harmonics")
        el.querySelector("p").textContent =
          "Add the two oscillating parts 4 cos t and −2 sin 3t. The constant offset of 1 is left out of this plot.";
      if (m.id === "phase")
        el.querySelector("p").textContent =
          "Unit input in blue, filtered output in green. Multiply both lengths by 6 for the example. Notice the fixed lag.";
      return;
    }
    if (
      !["fractions", "forcing", "storage", "tail", "substitution"].includes(
        m.id,
      )
    )
      return;
    const [label, formula, curves, range] = {
      fractions: [
        "Separate the two fractions",
        "2/(x+1) − 2/(x+4)",
        [
          (x) => 2 / (x + 1),
          (x) => -2 / (x + 4),
          (x) => 6 / ((x + 1) * (x + 4)),
        ],
        3,
      ],
      forcing: [
        "Approach equilibrium",
        "y = 4 + 6e^(−3t)",
        [(t) => 4, (t) => 4 + 6 * Math.exp(-3 * t)],
        2,
      ],
      storage: [
        "Follow the discharge",
        "V = 12e^(−t/12), t in ms",
        [(t) => 12 * Math.exp(-t / 12)],
        48,
      ],
      tail: [
        "Explore the shrinking tail",
        "ln(x)/x³, x ≥ 1",
        [(t) => Math.log(1 + t) / (1 + t) ** 3],
        6,
      ],
      substitution: [
        "Compare input and new variable",
        "u = x³",
        [(x) => x, (x) => x ** 3],
        1,
      ],
    }[m.id];
    host.innerHTML = `<div class="motion"><h3>${label}</h3><div class="frame"></div>${StepUp.playback.controls()}<p>${formula}</p></div>`;
    const series = curves.map((f) =>
      Array.from({ length: 161 }, (_, i) => f((i * range) / 160)),
    );
    const lo = Math.min(0, ...series.flat()),
      hi = Math.max(...series.flat()),
      Y = (v) => 150 - (132 * (v - lo)) / (hi - lo);
    const colors = ["#8abbff", "#ffce7a", "#75ebc8"];
    const lines = series
      .map(
        (a, j) =>
          `<polyline points="${a.map((v, i) => [20 + i * 2, Y(v)].join(",")).join(" ")}" stroke="${colors[j]}" stroke-width="2.5" fill="none"/>`,
      )
      .join("");
    StepUp.playback.attach(host, (t) => {
      const x = 20 + 320 * t,
        values = curves.map((f) => f(t * range));
      host.querySelector(".frame").innerHTML =
        `<svg role="img" aria-label="${label}" viewBox="0 0 360 170"><path d="M20 10V155M20 ${Y(0)}H344" stroke="#789" fill="none"/>${lines}<path d="M${x} 10V155" stroke="#fff" stroke-dasharray="3 3"/>${values.map((v, i) => `<circle cx="${x}" cy="${Y(v)}" r="4" fill="${colors[i]}"/>`).join("")}</svg>`;
      host.querySelector("output").textContent =
        "Input " +
        (t * range + Number(m.id === "tail")).toFixed(2) +
        " · " +
        values
          .map((v, i) => ["Blue", "Gold", "Green"][i] + " " + v.toFixed(3))
          .join(" · ");
    });
  }
  function show(id) {
    if (StepUp.teacher.pending(() => show(id))) return;
    const m = get(id),
      t = find(m.skills[0]);
    const list = m.skills.map(find);
    $("#app").innerHTML =
      `<article class="reader"><div class="eyebrow">Learn · ${E(t.course)}</div><h1 tabindex="-1">${E(m.title)}</h1>
   <p class="lead">${E(m.notice)}</p><div class="law math">${E(m.formula)}</div>
   <div class="actions">${btn("Interactive lesson", "study:" + id)}${btn("Guided example", "example:" + id)}</div>
   ${StepUp.teacher.support(id)}
   <h2>Why it works</h2><p>${E(m.why)}</p><p><strong>When to use it</strong> · ${E(m.condition)}</p>
   <section class="panel example"><div class="eyebrow">Worked example</div><h2>${E(m.example)}</h2><div id="illustration"></div><ol>${m.steps.map((s) => `<li>${E(s)}</li>`).join("")}</ol></section>
   <h2>Watch for this</h2><p>${E(m.warning)}</p><h2>Where it appears</h2><p>${E(m.connections)}</p>
   <div class="actions">${list.map((x) => btn(x.topic, "lesson:" + x.id + ":" + StepUp.mastery.nextSeed(x.id) + ":" + (x.skills ? "Independent" : "Guided") + " Practice", x === t ? "primary" : "")).join("")}</div></article>`;
    diagram(m);
    $(".reader h1").focus({ preventScroll: true });
  }
  return { get, review, show, unit, forSkill, fixedMap };
})();
