// Convert domain values to the common 280 × 110 plotting region.
StepUp.convergencePlot = function (problem, t) {
  const x = (u) => 36 + 280 * u;
  const y = (u) => 140 - 110 * u;
  const point = (u, v) =>
    `<circle cx="${x(u)}" cy="${y(v)}" r="4" fill="#ffd083"/>`;
  const line = (fn, color, n = 100) =>
    `<polyline points="${Array.from({ length: n + 1 }, (_, i) => x(i / n) + "," + y(fn(i / n))).join(" ")}" fill="none" stroke="${color}" stroke-width="2.5"/>`;
  const labels = (left, right) =>
    `<g fill="#a7b6c9" font-size="11"><text x="34" y="153">${left}</text><text x="315" y="153" text-anchor="end">${right}</text></g>`;
  const mint = "#70e0bd",
    blue = "#78a9ff";
  if (problem.model === "loss") {
    const loss = (u) => (6 * u - 3) ** 2 + 14 / 3;
    return {
      label: "Mean squared error vs prediction w",
      art:
        line((u) => loss(u) / 14, mint) +
        point(t, loss(t) / 14) +
        labels("0", "6"),
      foot: `w = ${(6 * t).toFixed(2)} · mean squared error = ${loss(t).toFixed(3)}`,
    };
  }
  if (problem.model === "heat") {
    const wave = (u, time) =>
      (3 - 3 * Math.sin(2 * Math.PI * u) * Math.exp(-2 * time)) / 6;
    return {
      label: "Rod temperature · initial (blue) and current (mint)",
      art:
        line((u) => wave(u, 0), blue) +
        line((u) => wave(u, t), mint) +
        point(0.25, wave(0.25, t)) +
        labels("0", "π"),
      foot: `t = ${t.toFixed(2)} · temperature at π/4 = ${(6 * wave(0.25, t)).toFixed(3)}`,
    };
  }
  const cooling = problem.course === "Numerical Methods";
  const value = (n) => 3 - 3 * (1 - 2 * t) ** n;
  const exact = (u) => (1 - Math.exp(-2 * t * 8 * u)) / 2;
  const reference = cooling ? line(exact, blue) : line(() => 0.5, blue);
  return {
    label: cooling
      ? "Euler steps (mint) vs exact cooling law (blue)"
      : "Gradient descent (mint) vs minimum location (blue)",
    art:
      reference +
      line((u) => value(8 * u) / 6, mint, 8) +
      Array.from({ length: 9 }, (_, n) => point(n / 8, value(n) / 6)).join("") +
      labels("n = 0", "8"),
    foot: `${cooling ? "h" : "η"} = ${t.toFixed(2)} · first step = ${value(1).toFixed(2)} · eighth = ${value(8).toFixed(3)}`,
  };
};
