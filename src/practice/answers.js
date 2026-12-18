// Bounded arithmetic grammar. Polynomials use ascending coefficients.
// Denominators must be nonzero constants, so cancellation cannot erase holes.
StepUp.answers = (() => {
  function parse(source) {
    const text = String(source)
      .toLowerCase()
      .replaceAll("−", "-")
      .replaceAll("×", "*")
      .replaceAll("·", "*")
      .replaceAll("π", "pi")
      .replaceAll("²", "^2")
      .replaceAll("³", "^3")
      .replaceAll("√", "sqrt");
    if (text.length > 150) throw Error("Too long");
    const tokens =
      text.match(
        /(?:\d+(?:\.\d*)?|\.\d+)(?:e[+-]?\d+)?|log10|log2|[a-z]+|[^\s]/g,
      ) || [];
    let i = 0;
    function scalar(p) {
      if (p.length !== 1) throw Error("Constant required");
      return p[0];
    }
    function mul(a, b) {
      if (a.length + b.length > 14) throw Error("Degree");
      let out = Array(a.length + b.length - 1).fill(0);
      a.forEach((x, j) => b.forEach((y, k) => (out[j + k] += x * y)));
      return out;
    }
    function atom() {
      let t = tokens[i++];
      if (t === "-" || t === "+") return mul([t === "-" ? -1 : 1], atom());
      let v;
      if (
        t === "(" ||
        [
          "sqrt",
          "log",
          "log10",
          "log2",
          "ln",
          "exp",
          "sin",
          "cos",
          "atan",
        ].includes(t)
      ) {
        if (t !== "(" && tokens[i++] !== "(") throw Error("Parentheses");
        v = sum();
        if (tokens[i++] !== ")") throw Error("Close");
        if (t !== "(") v = [Math[t === "ln" ? "log" : t](scalar(v))];
      } else if (t === "x") v = [0, 1];
      else if (t === "pi") v = [Math.PI];
      else if (t === "e") v = [Math.E];
      else if (Number.isFinite(Number(t))) v = [Number(t)];
      else throw Error("Unknown symbol");
      if (tokens[i] === "^") {
        i++;
        let n = scalar(atom());
        if (!Number.isInteger(n) || Math.abs(n) > 12) throw Error("Exponent");
        if (n <= 0) {
          const c = scalar(v);
          if (!c) throw Error("Zero power");
          v = [c ** n];
        } else {
          const base = v;
          while (--n) v = mul(v, base);
        }
      }
      if (!v.every(Number.isFinite)) throw Error("Domain");
      return v;
    }
    function product() {
      let v = atom();
      while (i < tokens.length && !["+", "-", ")"].includes(tokens[i])) {
        const t = tokens[i];
        if (t === "*" || t === "/") i++;
        else if (
          ![
            "(",
            "x",
            "pi",
            "e",
            "sqrt",
            "sin",
            "cos",
            "exp",
            "atan",
            "ln",
            "log",
          ].includes(t)
        )
          throw Error("Operator");
        let rhs = atom();
        if (t === "/") {
          const d = scalar(rhs);
          if (!d) throw Error("Division");
          rhs = [1 / d];
        }
        v = mul(v, rhs);
      }
      return v;
    }
    function sum() {
      let v = product();
      while (["+", "-"].includes(tokens[i])) {
        let s = tokens[i++] === "+" ? 1 : -1;
        const rhs = product();
        rhs.forEach((x, k) => (v[k] = (v[k] ?? 0) + s * x));
      }
      return v;
    }
    const result = sum();
    if (i !== tokens.length || !result.every(Number.isFinite))
      throw Error("Invalid");
    return result;
  }
  function match(value, step) {
    try {
      const input = String(value).trim();
      if (step.constant !== /\+\s*c$/i.test(input)) return false;
      const p = parse(input.replace(/\+\s*c$/i, "")),
        q = parse(step.answer);
      return Array.from(
        { length: Math.max(p.length, q.length) },
        (_, k) =>
          Math.abs((p[k] ?? 0) - (q[k] ?? 0)) <=
          (step.exact ? 0 : 1e-13 + 1e-6 * Math.abs(q[k] ?? 0)),
      ).every(Boolean);
    } catch {
      return false;
    }
  }
  return { parse, match };
})();
