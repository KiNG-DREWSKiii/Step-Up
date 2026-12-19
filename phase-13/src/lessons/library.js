// Ordered by teaching sequence. The first skill is the default practice link.
StepUp.library = (() => {
  const modules = [];
  function add(
    id,
    title,
    skills,
    notice,
    formula,
    why,
    condition,
    example,
    steps,
    warning,
    connections,
  ) {
    modules.push({
      id,
      version: 1,
      title,
      skills: skills.split(" "),
      notice,
      formula,
      why,
      condition,
      example,
      steps,
      warning,
      connections,
    });
  }
  add(
    "substitution",
    "Change the variable",
    "substitution nested logparts odd-sine",
    "Look for two clues together. A complicated expression repeats, and its rate of change appears as a factor. Treat that expression as your new measuring scale.",
    "u = g(x)   ·   ∫ f(g(x)) g′(x) dx = F(g(x)) + C",
    "Differentiate F(g(x)). The chain rule supplies g′(x), which is why replacing the inside alone does not work.",
    "Use a differentiable inner function with continuous derivative and a continuous integrand on its image. Change both limits for a definite integral.",
    "Find ∫₀¹ 3x² cos(x³) dx.",
    [
      "Set u = x³. The product 3x² dx becomes du.",
      "The endpoints become 0 and 1. Integrate cos u to get sin u.",
      "Subtract endpoint values to get sin(1) ≈ 0.84147, in radians.",
    ],
    "Leaving an x in the transformed integral usually means the differential is incomplete.",
    "The same bookkeeping reappears in polar coordinates, where the area scale is a Jacobian.",
  );
  add(
    "parts",
    "Move a derivative",
    "parts logparts repeated cyclic improper",
    "A product is useful when differentiating one factor makes it simpler and integrating the other keeps it manageable.",
    "∫ u dv = uv − ∫ v du",
    "Integrate the product rule (uv)′ = u′v + uv′ and isolate the term you want. The boundary product carries the part that the new integral leaves out.",
    "For continuously differentiable factors on a closed interval, evaluate uv at both ends. With an infinite endpoint, first use a finite cutoff.",
    "Find ∫₀¹ x eˣ dx.",
    [
      "Take u = x and dv = eˣ dx, so du = dx and v = eˣ.",
      "The boundary product [xeˣ]₀¹ is e. The remaining integral is ∫₀¹ eˣ dx = e − 1.",
      "Subtract to get 1. Differentiating (x − 1)eˣ recovers the original integrand.",
    ],
    "Swapping the roles is legal but creates an integral with x². Choose the direction that lowers the degree.",
    "Integration by parts also moves derivatives in energy balances and in the Laplace transform of a derivative.",
  );
  add(
    "repeated",
    "Reduce a polynomial in stages",
    "repeated parts",
    "With a polynomial times an exponential, one pass may still leave a product. Use the degree as a countdown.",
    "Iₙ = ∫₀¹ xⁿeˣ dx = e − n Iₙ₋₁   (n ≥ 1)",
    "Choose u = xⁿ and dv = eˣ dx. For positive integer n the lower boundary term vanishes. Each application removes one power.",
    "This recurrence uses the stated limits and exponent. With eᵏˣ each integration introduces a factor 1/k for k ≠ 0.",
    "Find ∫₀¹ x²eˣ dx.",
    [
      "First calculate I₀ = e − 1 directly.",
      "Then I₁ = e − I₀ = 1.",
      "Finally I₂ = e − 2I₁ = e − 2. This is positive as the integrand requires.",
    ],
    "The lower endpoint contributes at n = 0. Do not extend the recurrence past its base case.",
    "Rate-weighted moments in probability use a similar degree reduction.",
  );
  add(
    "cyclic",
    "When an integral returns",
    "cyclic",
    "Differentiating sine twice returns negative sine. If the other factor keeps its form, a second pass can bring the original integral back.",
    "I = B + cI   ⇒   I = B / (1 − c)",
    "Treat the repeated integral as one unknown. Integration by parts gives a linear equation, provided the return coefficient is different from one.",
    "Use the same endpoints throughout. For an improper integral check boundary decay before dropping any term.",
    "Let I = ∫₀^π eˣ sin x dx. Find I.",
    [
      "With J = ∫₀^π eˣ cos x dx, integration by parts gives I = −J since both sine endpoints vanish.",
      "A second pass gives J = −e^π − 1 + I because the derivative of cosine is negative sine.",
      "Thus 2I = e^π + 1 and I = (e^π + 1)/2.",
    ],
    "A returning integral can be progress. Check its sign before collecting terms.",
    "Damped sinusoidal responses in circuits lead to the same pair of coupled integrals.",
  );
  add(
    "fractions",
    "Split a rational expression",
    "fractions division reciprocal cascade zero summit-dose",
    "When a denominator factors, try describing the whole expression as a sum of simple pieces. Each piece can then be integrated or transformed on its own.",
    "1 / [(x+a)(x+b)] = [1/(x+a) − 1/(x+b)] / (b−a)",
    "Multiply by both factors to obtain 1 = A(x+b) + B(x+a). This is now a polynomial identity. Evaluating at −a removes B, while −b removes A.",
    "Require a ≠ b and exclude the original poles. Divide first if the numerator degree is at least the denominator degree. A repeated pole needs one term per power.",
    "Integrate 6/[(x+1)(x+4)] from 0 to 3.",
    [
      "Clearing the denominator gives 6 = A(x+4) + B(x+1). Use x = −1 and −4 to find A = 2 and B = −2.",
      "Integrate the pieces to obtain 2 ln|x+1| − 2 ln|x+4|.",
      "At 3 and 0 the logarithmic ratios are 4/7 and 1/4. The difference is 2 ln(16/7).",
    ],
    "Testing roots is legal only after clearing the denominator. Never evaluate the original fraction at a pole.",
    "In calculus the pieces give logarithms. Separating a logistic equation gives two simple poles. In signals each causal factor 1/(s+a) gives e^(−at). In an RLC circuit the residues weight transient modes. In controls a numerator zero can change the sign of a residue.",
  );
  add(
    "division",
    "Divide before decomposing",
    "division fractions",
    "If a rational function does not tend to zero at infinity, a sum of simple fractions alone cannot represent it.",
    "P = DQ + R   ·   degree R < degree D",
    "Match leading terms and subtract. Each subtraction lowers the remaining degree, leaving a proper fraction after finitely many steps.",
    "The divisor must be a nonzero polynomial. Keep the original domain restrictions after cancellation.",
    "Rewrite (x²+3x+5)/(x+1) and integrate.",
    [
      "The leading quotient x removes x²+x, leaving 2x+5.",
      "Subtract 2(x+1). The remainder is 3, so the expression is x+2+3/(x+1).",
      "Integrate to x²/2 + 2x + 3 ln|x+1| + C on each interval avoiding −1.",
    ],
    "The remainder is still divided by the original divisor.",
    "Long division separates direct feedthrough from the strictly proper part of a transfer function.",
  );
  add(
    "identity",
    "Choose a trigonometric identity",
    "half-angle odd-sine",
    "Count the powers first. An odd sine can supply the differential of cosine. Even powers often simplify by changing frequency.",
    "sin²x = (1 − cos 2x)/2   ·   sin²x + cos²x = 1",
    "Solve the double-angle identity cos 2x = 1 − 2 sin²x for sin²x. For an odd power, reserve one factor before using the Pythagorean identity.",
    "These formulas hold for all real angles. Calculus uses radians. A cosine averages to zero only over suitable bounds.",
    "Evaluate ∫₀^(π/2) sin⁴x dx.",
    [
      "Square (1 − cos 2x)/2 and reduce cos²2x once more.",
      "This gives (3 − 4 cos 2x + cos 4x)/8.",
      "The oscillatory terms integrate to zero on these bounds. The constant contributes 3π/16.",
    ],
    "If you substitute x = a sin θ into a radical, remember √(cos²θ) = |cos θ| and choose a branch.",
    "Power calculations and Fourier decomposition use the same separation into frequencies.",
  );
  add(
    "combined",
    "Combine substitution and parts",
    "logparts improper",
    "A single technique need not finish the problem. First remove the inner expression, then inspect the simpler product.",
    "u = g(x)   →   ∫ u ln u du",
    "The chain rule handles the nested input. The product rule handles the logarithm because its derivative removes one power of u.",
    "Keep logarithm arguments positive and convert the endpoints exactly once.",
    "Evaluate ∫₀¹ 2x(1+x²) ln(1+x²) dx.",
    [
      "Set u = 1+x². This gives ∫₁² u ln u du.",
      "Integrate u and differentiate ln u. The new integral is ∫₁² u/2 du.",
      "Evaluate [u² ln u /2 − u²/4]₁² to get 2 ln 2 − 3/4.",
    ],
    "Integrating by parts immediately is possible, but leaves more composite expressions to track.",
    "For an improper upper bound the same sequence needs a final convergence check.",
  );
  return { modules, add };
})();
