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
          "abs",
          "asin",
          "acos",
          "sqrt",
          "min",
          "max",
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
        if (t === "min" || t === "max") {
          if (tokens[i++] !== ",") throw Error("Expected two values");
          v = [Math[t](scalar(v), scalar(sum()))];
          t = "(";
        }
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
      while (i < tokens.length && !["+", "-", ")", ","].includes(tokens[i])) {
        const t = tokens[i];
        if (t === "*" || t === "/") i++;
        else if (
          ![
            "(",
            "x",
            "pi",
            "e",
            "abs",
            "asin",
            "acos",
            "sqrt",
            "min",
            "max",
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
  function grade(value, step) {
    let input = String(value).trim();
    if (input.length > 150) return "unverified";
    // A free constant must be an additive term, never a factor or denominator.
    const trailing = /\+\s*c$/i,
      leading = /^c\s*\+/i;
    const has = trailing.test(input) || leading.test(input);
    if (has) input = input.replace(leading, "").replace(trailing, "");
    try {
      const p = parse(input),
        q = parse(step.answer);
      if (!!step.constant !== has) return "incorrect";
      if (p.length > 1 && q.length === 1) return "unverified";
      for (let i = has ? 1 : 0; i < Math.max(p.length, q.length); i++) {
        const expected = q[i] ?? 0;
        if (
          Math.abs((p[i] ?? 0) - expected) >
          (step.exact ? 0 : 1e-13 + 1e-6 * Math.abs(expected))
        )
          return "incorrect";
      }
      return "correct";
    } catch {
      return "unverified";
    }
  }
  const match = (v, s) => grade(v, s) === "correct";
  return { parse, grade, match };
})();
