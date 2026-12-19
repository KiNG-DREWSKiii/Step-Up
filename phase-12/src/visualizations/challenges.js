// Each slider samples a parameter of the current exercise. All geometry is
// mapped from data coordinates to a common 320 × 156 plotting window.
StepUp.challenge = ({ template, a, b }, k) => {
  const mint = "#70e0bd",
    blue = "#78a9ff",
    gold = "#ffd083";
  const X = (x) => 20 + 280 * x,
    Y = (y) => 140 - 120 * y;
  const line = (x, y, u, v, c = mint) =>
    `<line x1="${X(x)}" y1="${Y(y)}" x2="${X(u)}" y2="${Y(v)}" stroke="${c}" stroke-width="2"/>`;
  const dot = (x, y) =>
    `<circle cx="${X(x)}" cy="${Y(y)}" r="4" fill="${gold}"/>`;
  const curve = (f, c = mint, n = 100) =>
    `<polyline points="${Array.from({ length: n + 1 }, (_, i) => X(i / n) + "," + Y(f(i / n))).join(" ")}" stroke="${c}" stroke-width="2.3" fill="none"/>`;
  const axes = line(0, 0, 1, 0, "#526478") + line(0, 0, 0, 1, "#526478");
  let art = axes,
    q,
    read,
    target,
    why,
    max = 12;
  const series = (n) => Array.from({ length: n }, (_, i) => i);
  switch (template.model) {
    case "phasor": {
      max = 36;
      const angle = ((k - 18) * Math.PI) / 18,
        r = a / Math.hypot(a, b);
      target = 18 - Math.round((Math.atan(b / a) * 18) / Math.PI);
      art =
        line(0, 0.5, 1, 0.5, blue) +
        line(0.5, 0, 0.5, 1, blue) +
        line(
          0.5,
          0.5,
          0.5 + 0.21 * r * Math.cos(angle),
          0.5 + 0.49 * r * Math.sin(angle),
        ) +
        dot(0.5 + 0.21 * r * Math.cos(angle), 0.5 + 0.49 * r * Math.sin(angle));
      q = "Rotate the output to the nearest 10° for an input at 0°.";
      read =
        (k - 18) * 10 +
        "° · " +
        angle.toFixed(3) +
        " rad · gain " +
        r.toFixed(3);
      why = "Subtract the denominator angle. The output lags.";
      break;
    }
    case "gaussian": {
      max = b;
      const ring = (r, c) =>
        `<circle cx="160" cy="80" r="${(r * 60) / b}" stroke="${c}" fill="none" stroke-width="2"/>`;
      art = ring(b, blue) + ring(k, gold) + dot(0.5 + (a * 60) / b / 280, 0.5);
      q =
        "Choose the concentric Gaussian sphere through the probe inside the blue charge boundary.";
      target = a;
      read =
        "Radius " + k + " m · enclosed fraction " + ((k / b) ** 3).toFixed(3);
      why = "Only charge inside the gold surface contributes to its net flux.";
      break;
    }
    case "bounds": {
      max = 35;
      target = a * a - 1;
      k++;
      art +=
        curve((x) => Math.log(1 + 35 * x) / Math.log(36), blue) +
        line(
          (k - 1) / 35,
          0,
          (k - 1) / 35,
          Math.log(Math.max(k, 1)) / Math.log(36),
          gold,
        );
      q =
        "After u=x², move the upper bound to keep the same integration interval.";
      read = "Upper u = " + k + " · original x = " + Math.sqrt(k).toFixed(3);
      why =
        "Square the positive endpoint. The integrand in u is proportional to ln u.";
      break;
    }
    case "project": {
      max = 60;
      target = Math.round((10 * (a + 2 * b)) / 5);
      const x = k / 10;
      art +=
        line(0, 0, 6 / 28, 1, blue) +
        line(0, 0, a / 28, b / 12) +
        line(a / 28, b / 12, x / 28, x / 6, gold) +
        dot(x / 28, x / 6);
      read =
        "Coefficient " +
        x.toFixed(1) +
        " · residual dot (1,2) = " +
        (a + 2 * b - 5 * x).toFixed(1);
      q =
        "Slide the projection along span(1,2) until the residual is orthogonal.";
      why = "At the closest point the residual dot product vanishes.";
      break;
    }
    case "apex": {
      max = 2 * b;
      target = b;
      const height = (t) => a + b * t - 5 * t * t;
      const y = (t) => height(t) / height(b / 10);
      art += curve((x) => y((x * b) / 5)) + dot(k / max, y(k / 10));
      q = "Move to the apex on the height versus time graph.";
      read = "t = " + k / 10 + " s · velocity " + (b - k) + " m/s";
      why = "At the apex the velocity vanishes while gravity still acts.";
      break;
    }
    case "flight": {
      max = 12;
      target = 6;
      const amp = (a * b) / (a + 1);
      art +=
        curve((x) => Math.sin(Math.PI * x)) +
        dot(k / 12, Math.sin((Math.PI * k) / 12));
      q = "Locate the first turning point after impact.";
      read =
        "Time " +
        ((k * Math.PI) / 12).toFixed(2) +
        " s · speed " +
        Math.abs(amp * Math.cos((k * Math.PI) / 12)).toFixed(2) +
        " m/s";
      why =
        "At maximum compression the velocity is zero and the spring stores the remaining mechanical energy.";
      break;
    }
    case "trace": {
      max = b;
      target = b;
      const total = (n) => (a * n * (n + 1)) / 2;
      art +=
        series(b)
          .map((i) =>
            line(
              i / b,
              total(i) / total(b),
              (i + 1) / b,
              total(i + 1) / total(b),
            ),
          )
          .join("") + dot(k / b, total(k) / total(b));
      q = "Trace the loop to the first prefix that includes the last term.";
      read = "k = " + k + " · total " + total(k) + " · shortcut " + a * k * k;
      why = "Check the prefix sum against the shortcut after each new term.";
      break;
    }
    case "riemann": {
      const n = k + 1;
      art +=
        series(n)
          .map(
            (i) =>
              `<rect x="${X(i / n)}" y="${Y((i + 1) / n)}" width="${280 / n}" height="${(120 * (i + 1)) / n}" stroke="${blue}" fill="#78a9ff33"/>`,
          )
          .join("") + line(0, 0, 1, 1);
      q = "Set the right rectangles to the requested width.";
      target = b - 1;
      read = n + " rectangles · area ≈ " + ((a * (n + 1)) / (2 * n)).toFixed(4);
      why =
        "Divide the unit interval into equal pieces. Compare the excess above the line.";
      break;
    }
    case "taylor": {
      const f = (x) => Math.exp((a * x) / b) / 3;
      const g = (x) =>
        series(k + 1).reduce(
          (s, i) =>
            s + ((a * x) / b) ** i / series(i).reduce((p, j) => p * (j + 1), 1),
          0,
        ) / 3;
      art += curve(f, blue) + curve(g) + dot(1, g(1));
      q =
        "Match the requested polynomial degree to the blue exponential on [0,1/" +
        b +
        "].";
      target = 2;
      max = 5;
      read =
        "Degree " + k + " · endpoint gap " + (3 * (f(1) - g(1))).toPrecision(3);
      why = "Degree counts the highest power, starting with a constant.";
      break;
    }
    case "field": {
      const d = k - 6;
      for (const i of [-2, -1, 0, 1, 2])
        for (const j of [-2, -1, 0, 1, 2]) {
          const x = 0.5 + i * 0.16,
            y = 0.5 + j * 0.16,
            u = x + (a * i + j) / 200,
            v = y + (i - d * j) / 100;
          art += line(x, y, u, v, blue) + dot(u, v);
        }
      q = "Match the vertical coefficient in Fᵧ=x−k y to the field above.";
      max = 18;
      target = b + 6;
      read = "k = " + d + " · divergence " + (a - d);
      why =
        "Gold marks the displaced ends. Vertical compression competes with horizontal expansion.";
      break;
    }
    case "eigen": {
      const x = k / 10,
        scale = 1.4;
      art +=
        line(0, 0, x / scale, 1, blue) +
        line(0, 0, (a * x + 1) / (b * scale), 1) +
        dot((a * x + 1) / (b * scale), 1);
      q =
        "Align the blue input and mint image, each normalized to height one. Choose the closest tenth, rounding ties upward.";
      target = Math.round(10 / (b - a));
      read =
        "x = " +
        x.toFixed(1) +
        " · normalized image x = " +
        ((a * x + 1) / b).toFixed(3);
      why = "The horizontal gap vanishes when ax+1=bx.";
      break;
    }
    case "pole":
      art =
        line(0, 0.5, 1, 0.5, blue) +
        line(0.5, 0, 0.5, 1, blue) +
        dot(k / 12, 0.5);
      q = "Place the pole on the real axis.";
      target = 6 - a;
      read = "Re s = " + (k - 6) + " · Im s = 0";
      why =
        "Decay gives a negative real pole. The transform converges to its right.";
      break;
    case "distribution": {
      let p = (1 - 1 / b) ** a;
      for (let i = 0; i <= a; i++) {
        const x = (i + 0.5) / (a + 1);
        art += line(x, 0, x, p, i === k ? gold : blue) + dot(x, p);
        if (i === k) read = "Count " + k + " · probability " + p.toPrecision(4);
        p *= (a - i) / ((i + 1) * (b - 1));
      }
      max = a;
      q = "Select the count whose probability the question asks for.";
      target = 1;
      why =
        "The bars represent exact counts from zero through the number of trials.";
      break;
    }
    case "circuit": {
      const f = (x) => Math.exp((-12 * x) / a);
      art +=
        curve(f) +
        line(0, 1 / Math.E, 1, 1 / Math.E, blue) +
        dot(k / 12, f(k / 12));
      q = "Move the voltage to 1/e of its initial value.";
      target = a;
      read = "t = " + k + " ms · " + (b * f(k / 12)).toFixed(3) + " V";
      why = "One time constant reduces the original voltage by a factor of e.";
      break;
    }
    case "overlap": {
      max = a + b;
      const x = (u) => (u + b) / (a + 2 * b);
      art +=
        line(x(0), 0.7, x(a), 0.7, blue) +
        line(x(k - b), 0.5, x(k), 0.5) +
        line(x(Math.max(0, k - b)), 0.3, x(Math.min(a, k)), 0.3, gold);
      q = "Shift the reflected interval to the specified evaluation time.";
      target = b + 1;
      read = "t = " + k + " · overlap " + (Math.min(a, k) - Math.max(0, k - b));
      why = "Gold is the common interval. Its length gives the convolution.";
      break;
    }
    case "fourier": {
      const f = (x, n) =>
        0.5 +
        (0.48 *
          (a * Math.cos(x * 2 * Math.PI) + n * Math.sin(x * 4 * Math.PI))) /
          (a + 12);
      art += curve((x) => f(x, b), blue) + curve((x) => f(x, k));
      q = "Match the mint reconstruction to the blue target over one period.";
      target = b;
      read = "Second harmonic amplitude " + k;
      why =
        "Only the coefficient of sin(2t) changes. Orthogonality keeps the first harmonic fixed.";
      break;
    }
    case "bode": {
      const gain = (x) => -10 * Math.log10(1 + (x / a) ** 2);
      const pos = (x) => Math.log10(x) / 2;
      art +=
        curve((x) => 1 + gain(10 ** (2 * x)) / 40) +
        dot(pos(k + 1), 1 + gain(k + 1) / 40);
      q = "Locate the corner frequency (about −3.01 dB) on the log axis.";
      target = a - 1;
      read = "ω = " + (k + 1) + " rad/s · " + gain(k + 1).toFixed(2) + " dB";
      why = "At the pole magnitude, the squared gain is one half.";
      break;
    }
    case "electric":
      art += curve((x) => 1 / (1 + 12 * x)) + dot(k / 12, 1 / (k + 1));
      q = "Place the probe at the requested distance from the line.";
      target = a - 1;
      read = "r = " + (k + 1) + " m · E = " + (b / (k + 1)).toFixed(3) + " V/m";
      why = "For a line, the field drops in inverse proportion to radius.";
      break;
    case "descent": {
      const f = (u) => (1 - k / 12) ** Math.round(6 * u);
      art += curve(f, mint, 6) + dot(1 / 6, f(1 / 6));
      q =
        "Choose the normalized learning rate η times curvature closest to the stated step.";
      target = Math.round((12 * a) / (a + 1));
      read =
        "η·curvature = " +
        (k / 12).toFixed(3) +
        " · first x = " +
        (b * f(1 / 6)).toFixed(3);
      why =
        "Each iterate retains a fraction 1−η·curvature of the previous value.";
      break;
    }
    case "quantum": {
      const f = (x) => Math.sin(a * Math.PI * x) ** 2;
      max = 4 * a;
      art += curve(f) + dot(k / max, f(k / max));
      q = "Place the probe on the first probability peak from the left.";
      target = 2;
      read =
        "x = " +
        ((k * b) / max).toFixed(3) +
        " m · density " +
        ((2 * f(k / max)) / b).toFixed(4) +
        " m⁻¹";
      why = "The first maximum occurs when the sine phase reaches π/2.";
      break;
    }
    case "polar": {
      max = 10;
      // Draw in pixel coordinates to preserve circular geometry.
      const ring = (radius, color) =>
        `<circle cx="160" cy="76" r="${radius}" fill="none" stroke="${color}" stroke-width="2"/>`;
      art =
        ring(60, blue) +
        ring(6 * k, gold) +
        `<path d="M160 76h${6 * k}" stroke="${mint}" stroke-width="2"/>`;
      q = "Choose the nearest tenth of the radius that encloses half the mass.";
      target = 8;
      read = `r = ${((a * k) / 10).toFixed(2)} m · enclosed mass ${((Math.PI * b * ((a * k) / 10) ** 4) / 2).toFixed(3)} kg`;
      why =
        "Mass grows as the fourth power of radius. The fourth root of one half is about 0.841.";
      break;
    }
    case "zero": {
      max = 24;
      const pole = X((12 - b) / 24);
      art =
        line(0, 0.5, 1, 0.5, blue) +
        line(0.5, 0, 0.5, 1, blue) +
        `<path d="M${pole - 5} 75l10 10m0 -10l-10 10" stroke="${mint}" stroke-width="2"/><circle cx="${X(k / 24)}" cy="80" r="6" stroke="${gold}" stroke-width="2" fill="none"/>`;
      q =
        "Place the gold zero relative to the repeated mint pole on the real axis.";
      target = 12 + a;
      read = `Zero at ${k - 12} · double pole at −${b}`;
      why =
        "The numerator vanishes at a positive real value. The poles determine decay, while this zero changes the initial response.";
      break;
    }
    default:
      throw Error("Unsupported model");
  }
  return { art, q, read, target, why, max };
};
