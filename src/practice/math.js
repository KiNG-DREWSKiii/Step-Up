StepUp.practice.register(
  "removable",
  "Removable limits",
  "Calculus I",
  "Limits",
  2,
  "Factoring",
  (a, b) => [
    `Find lim as x→${a} of (x²−${a * a})/(x−${a}) + ${b}.`,
    `Cancel a common factor off the missing point`,
    `Substitute first and treat 0/0 as zero`,
    `A limit depends on nearby values. Factor the difference of squares for x≠${a}.`,
    [
      [
        `Limit of the quotient alone?`,
        2 * a,
        a,
        `The remaining factor is x+${a}.`,
      ],
      [
        `Limit of the full expression?`,
        2 * a + b,
        2 * a,
        `Add the constant after taking the limit.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "splice",
  "Continuity at a junction",
  "Calculus I",
  "Continuity",
  3,
  "One-sided limits",
  (a, b) => [
    `f(x)=${a}x+1 for x<2 and ${b}x+k otherwise. Find k for continuity.`,
    `Match the values approached at 2`,
    `Match slopes alone`,
    `Continuity requires the same height from both sides, even with a corner.`,
    [
      [`Left limit?`, 2 * a + 1, a + 1, `Approach 2 using the first line.`],
      [
        `Required k?`,
        2 * a + 1 - 2 * b,
        2 * b - 2 * a,
        `Subtract the right branch’s linear contribution from the common height.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "chain",
  "Chain rule",
  "Calculus I",
  "Derivatives",
  1,
  "Powers",
  (a, b) => [
    `For f(x)=(${a}x+${b})³ find f′(0).`,
    `Multiply the outer derivative by the inner slope`,
    `Differentiate the outer cube alone`,
    `The rate of the inner expression rescales the outer rate.`,
    [
      [
        `Value of f′(0)?`,
        3 * a * b * b,
        3 * b * b,
        `Evaluate 3(${a}x+${b})²·${a} at zero.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "tangent",
  "Tangent intercept",
  "Calculus I",
  "Applications of derivatives",
  3,
  "Linear equations",
  (a, b) => [
    `Find the y-intercept of the tangent to y=x³+${b} at x=${a}.`,
    `Use the derivative and the point`,
    `Use the secant from the origin`,
    `The tangent has slope f′(a) and passes through (a,f(a)).`,
    [
      [`Slope?`, 3 * a * a, a * a, `Differentiate x³ before evaluating.`],
      [
        `Intercept?`,
        b - 2 * a ** 3,
        b + a ** 3,
        `Subtract slope times ${a} from the point’s height.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "primitive",
  "Polynomial antiderivatives",
  "Calculus I",
  "Integration fundamentals",
  1,
  "Powers",
  (a, b) => [
    `Give the general antiderivative of ${2 * a}x+${b} on ℝ.`,
    `Integrate each term and add a free constant`,
    `Differentiate each term`,
    `Increase each exponent by one and divide by the new exponent.`,
    [
      [
        `Enter a polynomial in x followed by +C.`,
        `${a}x^2+${b}x+C`,
        `${2 * a}x^2+${b}x+C`,
        `Differentiating the quadratic must recover the integrand. The constant captures every vertical shift.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "rectangles",
  "Right Riemann sums",
  "Calculus I",
  "Integration fundamentals",
  2,
  "Arithmetic series",
  (a, b) => [
    `Estimate the integral of ${a}x on [0,1] with ${b} equal right rectangles.`,
    `Sample at i/${b} for i=1,…,${b}`,
    `Use i=0,…,${b - 1} for right endpoints`,
    `Right heights include the last endpoint and exclude zero.`,
    [
      [
        `Sum of heights?`,
        (a * (b + 1)) / 2,
        (a * (b - 1)) / 2,
        `Use 1+…+n=n(n+1)/2 and scale by ${a}/${b}.`,
      ],
      [
        `Total rectangle area?`,
        (a * (b + 1)) / (2 * b),
        a / 2,
        `Multiply the height sum by width 1/${b}.`,
      ],
    ],
  ],
  "riemann",
);
StepUp.practice.register(
  "substitution",
  "Substitution with bounds",
  "Calculus II",
  "Substitution",
  2,
  "Chain rule",
  (a, b) => [
    `Evaluate ∫₀¹ 2x(x²+${a})^${b} dx.`,
    `Set u=x²+${a} and change the bounds`,
    `Replace x²+${a} by u but keep bounds 0 and 1`,
    `Look for an inner derivative multiplying an outer power.`,
    [
      [
        `New upper bound?`,
        a + 1,
        a,
        `Substitute x=1 in u. The lower bound is ${a}.`,
      ],
      [
        `Value of the integral?`,
        ((a + 1) ** (b + 1) - a ** (b + 1)) / (b + 1),
        (a + 1) ** (b + 1) / (b + 1),
        `Subtract both endpoint powers and divide by ${b + 1}.`,
      ],
    ],
    {
      method: "Recognize a primitive in x before evaluating endpoints",
      moves: [
        [
          "Power of the inner expression in the primitive?",
          b + 1,
          b,
          "The chain rule supplies 2x when the inner expression is differentiated.",
        ],
        [
          "Value of the primitive at zero with integration constant zero?",
          a ** (b + 1) / (b + 1),
          0,
          "The inner expression at zero is still positive. Divide by the new exponent.",
        ],
        [
          "Integral?",
          ((a + 1) ** (b + 1) - a ** (b + 1)) / (b + 1),
          (a + 1) ** (b + 1) / (b + 1),
          "Subtract the lower value from the primitive at one.",
        ],
      ],
    },
  ],
);
StepUp.practice.register(
  "parts",
  "Integration by parts",
  "Calculus II",
  "Integration by parts",
  3,
  "Product rule",
  (a, b) => [
    `Evaluate ∫₁^${a} ${b} ln x dx.`,
    `Differentiate the logarithm and integrate the constant`,
    `Use ln x as its own primitive`,
    `A factor of 1 can supply dv. The derivative of ln x cancels x from v.`,
    [
      [
        `Boundary contribution [x ln x]₁^${a}?`,
        a * Math.log(a),
        Math.log(a),
        `The lower logarithm is zero.`,
      ],
      [
        `Full integral?`,
        b * (a * Math.log(a) - a + 1),
        b * (a * Math.log(a) - a),
        `Subtract the interval length before restoring the multiplier.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "repeated",
  "Repeated integration by parts",
  "Calculus II",
  "Integration by parts",
  4,
  "Product rule",
  (a, b) => [
    `Find ∫₀^∞ ${b}x² exp(−${a}x) dx.`,
    `Lower the polynomial degree twice`,
    `Discard the exponential before taking the limit`,
    `Exponential decay beats each polynomial. Each reduction introduces a factor n/${a}.`,
    [
      [
        `Integral of exp(−${a}x) alone on this interval?`,
        1 / a,
        a,
        `The primitive is −exp(−${a}x)/${a}.`,
      ],
      [
        `Integral with one extra factor x?`,
        1 / a ** 2,
        1 / a,
        `The boundary term vanishes and the multiplier is 1/${a}.`,
      ],
      [
        `Original integral?`,
        (2 * b) / a ** 3,
        b / a ** 3,
        `Multiply the previous result by 2·${b}/${a}.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "cyclic",
  "Cyclic integration by parts",
  "Calculus II",
  "Integration by parts",
  5,
  "Product rule",
  (a, b) => [
    `I=∫₀^∞ exp(−${a}x) cos(${b}x) dx. Let J replace cosine by sine. Find I.`,
    `Integrate the exponential twice and solve the coupled equations`,
    `Drop the lower endpoint in both equations`,
    `The oscillations stay bounded. Only the cosine boundary term survives at zero.`,
    [
      [
        `Constant term in I=c−(${b}/${a})J?`,
        1 / a,
        0,
        `At zero cosine is one and the exponential primitive is −1/${a}.`,
      ],
      [
        `Coefficient in J=kI?`,
        b / a,
        a / b,
        `Sine differentiates to ${b} times cosine and has zero boundary term.`,
      ],
      [
        `Coefficient of I after substitution, keeping 1/${a} on the right?`,
        1 + (b / a) ** 2,
        1 - (b / a) ** 2,
        `Move the negative multiple of I to the left.`,
      ],
      [
        `Solve for I.`,
        a / (a * a + b * b),
        b / (a * a + b * b),
        `Divide the boundary term by the collected coefficient.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "fractions",
  "Partial fractions",
  "Calculus II",
  "Partial fractions",
  3,
  "Logarithms",
  (a, b) => [
    `Evaluate ∫₀¹ 1/((x+${a})(x+${b})) dx.`,
    `Split into simple poles`,
    `Use one constant numerator over the sum of factors`,
    `Distinct linear factors have independent residues. Both poles lie outside [0,1].`,
    [
      [
        `Coefficient of 1/(x+${a})?`,
        1 / (b - a),
        1 / (a + b),
        `Clear denominators and set x=−${a}. The other coefficient is its negative.`,
      ],
      [
        `Value?`,
        Math.log(((a + 1) * b) / (a * (b + 1))) / (b - a),
        Math.log((a + 1) / a) / (b - a),
        `Subtract the two logarithmic changes and multiply by the residue.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "division",
  "Division before partial fractions",
  "Calculus II",
  "Partial fractions",
  4,
  "Polynomial division",
  (a, b) => [
    `Evaluate ∫₁² (x²+${a})/[x(x+${b})] dx.`,
    `Divide first, then split the remainder`,
    `Use only two constant simple-pole terms`,
    `Equal degrees require a constant polynomial part. The integrand tends to one at infinity.`,
    [
      [`Polynomial part?`, 1, 0, `The leading coefficients agree.`],
      [
        `Residue at zero?`,
        a / b,
        b / a,
        `Multiply by x before evaluating at zero.`,
      ],
      [
        `Residue at −${b}?`,
        -(b * b + a) / b,
        -b,
        `The other factor evaluates to −${b}.`,
      ],
      [
        `Integral?`,
        1 +
          (a / b) * Math.log(2) -
          ((b * b + a) / b) * Math.log((b + 2) / (b + 1)),
        (a / b) * Math.log(2),
        `Integrate 1 and add both residue-weighted log ratios.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "half-angle",
  "Power reduction",
  "Calculus II",
  "Trigonometric integrals",
  2,
  "Trigonometry",
  (a, b) => [
    `Evaluate ∫₀^π ${b} sin²(${a}x) dx.`,
    `Use the cosine double-angle identity`,
    `Square the integral of sine`,
    `sin² u=(1−cos 2u)/2. Integer frequencies complete whole periods here.`,
    [
      [
        `Angular frequency of the cosine term?`,
        2 * a,
        a,
        `The argument doubles.`,
      ],
      [
        `Integral?`,
        (b * Math.PI) / 2,
        b * Math.PI,
        `The cosine averages to zero and the constant contributes half the interval length times ${b}.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "trig-sub",
  "Trigonometric substitution",
  "Calculus II",
  "Trigonometric integrals",
  3,
  "Pythagorean identity",
  (a, b) => [
    `Evaluate ∫₀^${a / 2} ${b}/√(${a * a}−x²) dx.`,
    `Use x=${a} sin θ on the increasing branch`,
    `Use x=${a} sec θ for real θ`,
    `For θ in [0,π/2) cosine is positive and cancels the radical against dx.`,
    [
      [
        `Upper angle in radians?`,
        Math.PI / 6,
        Math.PI / 3,
        `The upper endpoint gives sin θ=1/2.`,
      ],
      [
        `Integral?`,
        (b * Math.PI) / 6,
        (a * b * Math.PI) / 6,
        `Only the factor ${b} remains after cancellation.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "tail",
  "Improper power integrals",
  "Calculus II",
  "Improper integrals",
  3,
  "Negative powers",
  (a, b) => [
    `Compute ∫_${a}^∞ x^(−${b}) dx.`,
    `Take a finite cutoff then a limit`,
    `Substitute infinity as a number`,
    `A power tail converges for exponent below −1.`,
    [
      [
        `Exponent of the primitive?`,
        1 - b,
        -b - 1,
        `Increase the exponent by one.`,
      ],
      [
        `Integral?`,
        a ** (1 - b) / (b - 1),
        a ** (1 - b),
        `The upper contribution vanishes. Subtract the negative lower contribution.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "nested",
  "Nested substitution",
  "Calculus II",
  "Substitution",
  4,
  "Logarithms",
  (a, b) => [
    `Evaluate ∫₁^exp(${a}) 1/[x(${b}+ln x)] dx.`,
    `Use u=ln x, then integrate a reciprocal`,
    `Treat ln x as constant`,
    `The domain is positive. The differential dx/x changes to du and ${b}+u stays positive.`,
    [
      [`Upper u?`, a, Math.exp(a), `The logarithm inverts exp.`],
      [
        `Integral?`,
        Math.log((b + a) / b),
        Math.log(b + a),
        `Evaluate ln(${b}+u) at both bounds.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "taylor",
  "Maclaurin polynomials",
  "Calculus II",
  "Power series",
  3,
  "Derivatives",
  (a, b) => [
    `For exp(${a}x), evaluate the second-degree Maclaurin polynomial at x=1/${b}.`,
    `Use derivatives at zero divided by factorials`,
    `Use the second derivative directly as coefficient`,
    `A quadratic coefficient is half the second derivative at the center.`,
    [
      [
        `Quadratic coefficient?`,
        (a * a) / 2,
        a * a,
        `Two differentiations introduce ${a}², then divide by 2!.`,
      ],
      [
        `Approximation?`,
        1 + a / b + (a * a) / (2 * b * b),
        1 + a / b,
        `Add the constant, linear and quadratic terms.`,
      ],
    ],
  ],
  "taylor",
);
StepUp.practice.register(
  "dot",
  "Dot product",
  "Calculus III",
  "Vectors",
  1,
  "Vector components",
  (a, b) => [
    `Find (${a},−1)·(${b},2).`,
    `Sum matching component products`,
    `Multiply vector lengths without accounting for angle`,
    `The dot product is a signed scalar.`,
    [[`Dot product?`, a * b - 2, a * b + 2, `The second pair contributes −2.`]],
  ],
);
StepUp.practice.register(
  "directional",
  "Directional derivatives",
  "Calculus III",
  "Partial derivatives",
  2,
  "Unit vectors",
  (a, b) => [
    `For f=${a}x²+${b}y find the derivative at (1,0) in the direction (3,4).`,
    `Project the gradient onto (3,4)/5`,
    `Use the raw direction without normalizing`,
    `A directional derivative uses a unit vector. The direction here is parallel to (3,4).`,
    [
      [
        `x component of the gradient?`,
        2 * a,
        a,
        `Hold y fixed and differentiate the square.`,
      ],
      [
        `Derivative per unit distance?`,
        (6 * a + 4 * b) / 5,
        6 * a + 4 * b,
        `Dot (2·${a},${b}) with (3/5,4/5).`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "triangle",
  "Triangular regions",
  "Calculus III",
  "Multiple integrals",
  3,
  "Iterated integration",
  (a, b) => [
    `Integrate ${b}x over 0≤y≤x≤${a}.`,
    `Integrate y first with variable height x`,
    `Use height ${a} for every slice`,
    `The diagonal limits each vertical slice.`,
    [
      [
        `Inner integral at x=${a}?`,
        b * a * a,
        b * a,
        `The integrand is constant in y and the slice has length x.`,
      ],
      [
        `Total integral?`,
        (b * a ** 3) / 3,
        (b * a ** 3) / 2,
        `Integrate ${b}x² from zero to ${a}.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "divergence",
  "Divergence",
  "Calculus III",
  "Vector fields",
  2,
  "Partial derivatives",
  (a, b) => [
    `Find divergence of F=(${a}x+y, x−${b}y).`,
    `Sum the diagonal partial derivatives`,
    `Subtract cross derivatives`,
    `Divergence measures local net expansion. Each component contributes along its own axis.`,
    [
      [`Contribution along y?`, -b, b, `Differentiate x−${b}y with x fixed.`],
      [
        `Divergence?`,
        a - b,
        a + b,
        `Combine horizontal expansion with vertical contraction.`,
      ],
    ],
  ],
  "field",
);
StepUp.practice.register(
  "work",
  "Work along a path",
  "Calculus III",
  "Line integrals",
  4,
  "Chain rule",
  (a, b) => [
    `F=(2x,2y). Find work along the straight path (0,0) to (${a},${b}).`,
    `Use the potential x²+y²`,
    `Use only the endpoint force times distance`,
    `Work integrates the tangential force. For a gradient it also equals potential change.`,
    [
      [
        `Potential at the origin?`,
        0,
        1,
        `Use the stated potential with zero constant.`,
      ],
      [
        `Work?`,
        a * a + b * b,
        2 * (a * a + b * b),
        `Subtract initial potential from final potential.`,
      ],
    ],
    {
      method: `Parameterize the segment and integrate`,
      moves: [
        [
          `For r(t)=(${a}t,${b}t), coefficient of t in F·r′?`,
          2 * (a * a + b * b),
          a * a + b * b,
          `Dot twice the position with the constant velocity.`,
        ],
        [
          `Work for 0≤t≤1?`,
          a * a + b * b,
          2 * (a * a + b * b),
          `The integral of t is one half.`,
        ],
      ],
    },
  ],
);
StepUp.practice.register(
  "circulation",
  "Green’s theorem",
  "Calculus III",
  "Integral theorems",
  4,
  "Partial derivatives",
  (a, b) => [
    `Find counterclockwise circulation of (−${a}y,${b}x) around the unit circle.`,
    `Integrate scalar curl over the disk`,
    `Integrate divergence to get circulation`,
    `Green’s theorem converts positive circulation to the area integral of Qₓ−Pᵧ for a smooth field.`,
    [
      [`Scalar curl?`, a + b, b - a, `Subtract a negative derivative.`],
      [
        `Circulation?`,
        (a + b) * Math.PI,
        2 * (a + b) * Math.PI,
        `Multiply the constant curl by disk area, not circumference.`,
      ],
    ],
    {
      method: "Parameterize the boundary by (cos t, sin t)",
      moves: [
        [
          "Coefficient of sin² t in the tangential integrand?",
          a,
          -a,
          "Both the first field component and the first tangent component carry a minus sign.",
        ],
        [
          "Contribution of the cosine-squared term?",
          b * Math.PI,
          b * 2 * Math.PI,
          "The second component contributes b cos² t. Its mean is b/2 over a period.",
        ],
        [
          "Circulation?",
          (a + b) * Math.PI,
          (b - a) * Math.PI,
          "Each squared sinusoid integrates to π. Add the two terms.",
        ],
      ],
    },
  ],
);
StepUp.practice.register(
  "elimination",
  "Two linear equations",
  "Linear Algebra",
  "Linear systems",
  2,
  "Linear equations",
  (a, b) => [
    `Solve x+y=${a}, 2x−y=${b} for y.`,
    `Add equations to eliminate y`,
    `Subtract once to eliminate y`,
    `Opposite coefficients cancel on addition.`,
    [
      [`Value of x?`, (a + b) / 3, (a + b) / 2, `Adding gives 3x=${a + b}.`],
      [`Value of y?`, (2 * a - b) / 3, (b - 2 * a) / 3, `Use y=${a}−x.`],
    ],
    {
      method: `Substitute x=${a}−y in the second equation`,
      moves: [
        [
          `Right side after moving the constant in −3y=${b}−2·${a}?`,
          b - 2 * a,
          b + 2 * a,
          `Distribute the 2 before collecting terms.`,
        ],
        [`Value of y?`, (2 * a - b) / 3, (b - 2 * a) / 3, `Divide by −3.`],
      ],
    },
  ],
);
StepUp.practice.register(
  "area",
  "Area by determinant",
  "Linear Algebra",
  "Matrices",
  1,
  "Determinants",
  (a, b) => [
    `Area of the parallelogram spanned by (${a},1) and (1,${b})?`,
    `Take absolute determinant`,
    `Use half the determinant`,
    `Columns of a planar map span the transformed unit square.`,
    [
      [
        `Area?`,
        a * b - 1,
        a * b + 1,
        `Subtract the off-diagonal product from the diagonal product.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "eigendirection",
  "Eigenvector directions",
  "Linear Algebra",
  "Eigenvalues",
  3,
  "Matrix products",
  (a, b) => [
    `For A=[[${a},1],[0,${b}]], find x so (x,1) is an eigenvector.`,
    `Use the second row to fix λ`,
    `Assume λ is the first diagonal entry`,
    `An eigenvector keeps its direction. Match both components with one scale.`,
    [
      [`Scale λ?`, b, a, `The second component of the image is ${b}.`],
      [`Required x?`, 1 / (b - a), 1 / (a - b), `Solve ${a}x+1=${b}x.`],
    ],
  ],
  "eigen",
);
StepUp.practice.register(
  "projection",
  "Orthogonal projection",
  "Linear Algebra",
  "Orthogonality",
  2,
  "Dot products",
  (a, b) => [
    `Project (${a},${b}) onto span of (1,2). Find the second coordinate.`,
    `Divide the dot product by the squared length`,
    `Divide by length once to get the vector coefficient`,
    `The residual must be orthogonal to (1,2).`,
    [
      [
        `Coefficient along (1,2)?`,
        (a + 2 * b) / 5,
        (a + 2 * b) / Math.sqrt(5),
        `The direction dotted with itself gives five.`,
      ],
      [
        `Second coordinate?`,
        (2 * (a + 2 * b)) / 5,
        (a + 2 * b) / 5,
        `Multiply the coefficient by the second component.`,
      ],
    ],
  ],
  "project",
);
StepUp.practice.register(
  "singular",
  "Rank-one singular values",
  "Linear Algebra",
  "SVD",
  3,
  "Orthogonality",
  (a, b) => [
    `A has rows (${a},${b}) and (0,0). Find its largest singular value.`,
    `Take the square root of the largest eigenvalue of AAᵀ`,
    `Use the largest diagonal entry of A`,
    `A rank-one map has just one nonzero singular value.`,
    [
      [`Trace of AAᵀ?`, a * a + b * b, a + b, `Sum the squared row lengths.`],
      [
        `Largest singular value?`,
        Math.hypot(a, b),
        a * a + b * b,
        `The other eigenvalue is zero. Take the positive root.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "blowup",
  "Finite-time blow-up",
  "Differential Equations",
  "Separable equations",
  3,
  "Separation",
  (a, b) => [
    `For y′=${a}y² with y(0)=${b}, find the first positive blow-up time.`,
    `Differentiate 1/y`,
    `Assume exponential growth`,
    `The initial value is positive. The reciprocal has constant derivative until its first zero.`,
    [
      [`Slope of 1/y?`, -a, a, `The reciprocal derivative is −y′/y².`],
      [
        `Time when 1/y vanishes?`,
        1 / (a * b),
        b / a,
        `Solve 1/${b}−${a}t=0. The initial solution cannot cross this pole.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "forcing",
  "Forced first-order equations",
  "Differential Equations",
  "Linear first-order equations",
  3,
  "Linear equations",
  (a, b) => [
    `y′+${a}y=${a * b}, y(0)=1. Evaluate y(1).`,
    `Subtract the equilibrium`,
    `Use the forcing itself as equilibrium`,
    `For constant forcing the deviation solves homogeneous exponential decay.`,
    [
      [`Equilibrium?`, b, a * b, `Set y′=0 first.`],
      [
        `Value at 1?`,
        b + (1 - b) * Math.exp(-a),
        b + Math.exp(-a),
        `Add the decayed initial deviation to equilibrium.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "oscillator",
  "Harmonic oscillators",
  "Differential Equations",
  "Second-order equations",
  4,
  "Trigonometry",
  (a, b) => [
    `y″+${a * a}y=0, y(0)=0, y′(0)=${b}. Find y(π/${2 * a}).`,
    `Use sine with angular frequency √${a * a}`,
    `Use real growing exponentials`,
    `A positive restoring coefficient produces imaginary characteristic roots.`,
    [
      [
        `Angular frequency?`,
        a,
        a * a,
        `Square the frequency to recover the coefficient.`,
      ],
      [
        `Sine amplitude?`,
        b / a,
        b,
        `The velocity at zero is amplitude times frequency.`,
      ],
      [
        `Value at the specified time?`,
        b / a,
        0,
        `The phase is π/2 and cosine has zero coefficient.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "laplace",
  "Laplace transforms",
  "Differential Equations",
  "Laplace transforms",
  2,
  "Exponential decay",
  (a, b) => [
    `For causal f(t)=${b} exp(−${a}t), find F(0) using its Laplace transform.`,
    `Integrate against exp(−st) from zero`,
    `Use the initial value as F(0)`,
    `The kernel adds s to the decay rate. Convergence requires Re s greater than the pole.`,
    [
      [
        `Real pole location?`,
        -a,
        a,
        `The denominator s+${a} vanishes at −${a}.`,
      ],
      [`F(0)?`, b / a, b, `At zero the transform equals total area.`],
    ],
  ],
  "pole",
);
StepUp.practice.register(
  "ordered",
  "Ordered selections",
  "Probability",
  "Counting",
  2,
  "Counting",
  (a, b) => [
    `Choose ${a} distinct officers for labeled roles from ${b} students. Count assignments.`,
    `Multiply shrinking choices`,
    `Divide by the number of role permutations`,
    `Each office is different. A student cannot be chosen twice.`,
    [
      [
        `Choices for the last role after earlier assignments?`,
        b - a + 1,
        b - a,
        `Only ${a - 1} people have been used.`,
      ],
      [
        `Total assignments?`,
        Array.from({ length: a }, (_, i) => b - i).reduce((x, y) => x * y),
        b ** a,
        `Multiply from ${b} down through ${b - a + 1}.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "draws",
  "Sampling without replacement",
  "Probability",
  "Conditional probability",
  3,
  "Conditional probability",
  (a, b) => [
    `Draw two balls without replacement from ${a} red and ${b} blue. Probability both are red?`,
    `Update both counts after one red`,
    `Treat draws as independent`,
    `Multiply the first probability by the conditional probability of the second.`,
    [
      [
        `Probability of red given one red already drawn?`,
        (a - 1) / (a + b - 1),
        a / (a + b),
        `Remove one red and one total ball.`,
      ],
      [
        `Joint probability?`,
        (a * (a - 1)) / ((a + b) * (a + b - 1)),
        (a / (a + b)) ** 2,
        `Include the first draw’s probability.`,
      ],
    ],
    {
      method: "Count unordered pairs",
      moves: [
        [
          "How many distinct red pairs?",
          (a * (a - 1)) / 2,
          a * (a - 1),
          "Choose two red balls without regard to order.",
        ],
        [
          "How many pairs in all?",
          ((a + b) * (a + b - 1)) / 2,
          (a + b) ** 2,
          "Choose two from the entire urn.",
        ],
        [
          "Probability of two reds?",
          (a * (a - 1)) / ((a + b) * (a + b - 1)),
          a / (a + b),
          "Divide favorable pairs by all equally likely pairs.",
        ],
      ],
    },
  ],
);
StepUp.practice.register(
  "waiting",
  "Geometric waiting time",
  "Probability",
  "Expectation",
  3,
  "Independence",
  (a, b) => [
    `Independent trials succeed with probability ${a}/${b}. Expected trials through the first success?`,
    `Condition on the first trial`,
    `Multiply success and failure probabilities for the mean`,
    `A failure costs one trial and restarts the same experiment.`,
    [
      [
        `Restart probability?`,
        1 - a / b,
        a / b,
        `Subtract success probability from one.`,
      ],
      [
        `Expected trials?`,
        b / a,
        (b - a) / a,
        `Solve E=1+P(failure)E. Count the successful trial too.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "binomial",
  "Binomial counts",
  "Probability",
  "Distributions",
  2,
  "Independence",
  (a, b) => [
    `In ${a} independent trials with p=1/${b}, find the probability of exactly one success.`,
    `Sum disjoint positions for one success`,
    `Count only a first-trial success`,
    `A particular sequence has one success and ${a - 1} failures.`,
    [
      [
        `Probability of success first and all later failures?`,
        (1 - 1 / b) ** (a - 1) / b,
        1 / b,
        `Multiply the individual trial probabilities.`,
      ],
      [
        `Any one success?`,
        (a * (1 - 1 / b) ** (a - 1)) / b,
        1 - (1 - 1 / b) ** a,
        `Each of the ${a} positions contributes equally.`,
      ],
    ],
  ],
  "distribution",
);
StepUp.practice.register(
  "variance",
  "Sample variance",
  "Statistics",
  "Estimation",
  2,
  "Sample mean",
  (a, b) => [
    `Find unbiased sample variance of 0, ${a}, ${b}.`,
    `Center and divide the sum of squares by n−1`,
    `Divide by n for an unbiased estimate`,
    `Estimating the mean uses one degree of freedom.`,
    [
      [
        `Sample mean?`,
        (a + b) / 3,
        (a + b) / 2,
        `Zero is still an observation.`,
      ],
      [
        `Sample variance?`,
        (a * a + b * b - a * b) / 3,
        (a * a + b * b) / 3,
        `Subtract three times the squared mean from the sum of squares, then halve.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "z-score",
  "Standardized means",
  "Statistics",
  "Hypothesis testing",
  3,
  "Variance",
  (a, b) => [
    `A sample of ${a * a} independent normal observations has mean ${b}. Known population SD is 2. Test μ=1. Find the signed z statistic.`,
    `Standardize the sample mean`,
    `Use the variance as denominator`,
    `Sampling reduces standard deviation by the square root of sample size.`,
    [
      [
        `Standard error?`,
        2 / a,
        2 / (a * a),
        `Divide the population SD by ${a}.`,
      ],
      [
        `Signed z?`,
        ((b - 1) * a) / 2,
        (b * a) / 2,
        `Center at the null value before scaling.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "posterior",
  "Beta posterior prediction",
  "Statistics",
  "Bayesian inference",
  3,
  "Conditional probability",
  (a, b) => [
    `A coin has Beta(2,3) prior on head probability. Observe ${a} heads and ${b} tails. Predict a head next.`,
    `Update both shape parameters`,
    `Replace the prior with sample frequency`,
    `The Beta density powers add to the Bernoulli likelihood powers.`,
    [
      [`Updated first shape?`, 2 + a, a, `Heads increment the first shape.`],
      [
        `Predictive probability?`,
        (a + 2) / (a + b + 5),
        a / (a + b),
        `Average the next head probability over the posterior using its mean.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "union",
  "Inclusion and exclusion",
  "Discrete Mathematics",
  "Sets",
  1,
  "Counting",
  (a, b) => [
    `Two sets have sizes ${a} and ${b} with exactly one shared element. Find the union size.`,
    `Subtract overlap once`,
    `Subtract overlap twice`,
    `An element counted twice should appear once.`,
    [[`Union size?`, a + b - 1, a + b, `Remove just the duplicate count.`]],
  ],
);
StepUp.practice.register(
  "bipartite",
  "Bipartite graph edges",
  "Discrete Mathematics",
  "Graphs",
  2,
  "Counting",
  (a, b) => [
    `Find the number of edges in complete bipartite K(${a},${b}).`,
    `Count neighbors from one side only`,
    `Count all pairs among all vertices`,
    `Edges cross partitions and each has exactly one endpoint in the first partition.`,
    [
      [
        `Degree of a vertex in the first part?`,
        b,
        a,
        `All vertices of the second part are neighbors.`,
      ],
      [
        `Edge count?`,
        a * b,
        2 * a * b,
        `Summing degrees on only the first side counts each edge once.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "recurrence",
  "Affine recurrences",
  "Discrete Mathematics",
  "Recurrences",
  4,
  "Geometric series",
  (a, b) => [
    `T₀=${a}, Tₙ=2Tₙ₋₁+1. Compute T_${b}.`,
    `Shift by a constant to obtain pure doubling`,
    `Double T₀ repeatedly and ignore the forcing`,
    `Choose c so Tₙ+c=2(Tₙ₋₁+c).`,
    [
      [`Shift c?`, 1, -1, `Equate constant terms 1+c=2c.`],
      [
        `Shifted initial value?`,
        a + 1,
        a - 1,
        `Add the shift before iterating.`,
      ],
      [
        `Unshifted answer?`,
        (a + 1) * 2 ** b - 1,
        a * 2 ** b,
        `Double ${b} times and subtract one.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "newton",
  "Newton’s method",
  "Numerical Methods",
  "Root finding",
  2,
  "Tangents",
  (a, b) => [
    `Apply one Newton step to x²−${b + 0.5}=0 from x=${a}.`,
    `Use the tangent intercept`,
    `Subtract the raw residual`,
    `Divide the residual by the nonzero derivative at the current iterate.`,
    [
      [`Derivative at start?`, 2 * a, a, `Differentiate before substituting.`],
      [
        `Next iterate?`,
        (a + (b + 0.5) / a) / 2,
        a - (a * a - b - 0.5),
        `Subtract (x²−${b + 0.5})/(2x) from x.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "interpolation",
  "Linear interpolation",
  "Numerical Methods",
  "Interpolation",
  2,
  "Linear equations",
  (a, b) => [
    `Line through (0,${a}) and (${b},0). Estimate its value at 1.`,
    `Weight endpoints by relative distance`,
    `Average endpoints regardless of location`,
    `Linear interpolation preserves a constant slope between the samples.`,
    [
      [
        `Slope?`,
        -a / b,
        a / b,
        `Divide the signed drop by the horizontal span.`,
      ],
      [
        `Value at 1?`,
        a - a / b,
        a / 2,
        `Add one slope increment to the intercept.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "quadrature",
  "Trapezoidal error",
  "Numerical Methods",
  "Numerical integration",
  3,
  "Polynomials",
  (a, b) => [
    `Estimate ∫₀^${a} ${b}x² dx by one trapezoid. Find estimate minus exact value.`,
    `Average endpoint heights times width`,
    `Use only midpoint height for a trapezoid`,
    `The chord lies above a convex graph. Expect a positive error.`,
    [
      [
        `Estimate?`,
        (b * a ** 3) / 2,
        (b * a ** 2) / 2,
        `The left height is zero. Multiply the right height by half the width.`,
      ],
      [
        `Signed error?`,
        (b * a ** 3) / 6,
        (-b * a ** 3) / 6,
        `Subtract ${b}·${a}³/3 from the estimate.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "conjugate",
  "Complex division",
  "Complex Analysis",
  "Complex arithmetic",
  1,
  "Complex arithmetic",
  (a, b) => [
    `Find the real part of (${a}+i)/(${b}−i).`,
    `Multiply both parts by the denominator’s conjugate`,
    `Divide real parts separately`,
    `The conjugate product is the squared modulus.`,
    [
      [
        `Real part?`,
        (a * b - 1) / (b * b + 1),
        (a * b + 1) / (b * b + 1),
        `The numerator includes i²=−1 and the denominator is real.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "residue",
  "Double-pole residues",
  "Complex Analysis",
  "Residues",
  5,
  "Contour integration",
  (a, b) => [
    `Evaluate (1/(2πi))∮ z²/[(z−${a})²(z−${b})] dz on the positive circle of radius ${a + 0.5} centered at zero.`,
    `Differentiate the analytic factor at the double pole`,
    `Include every pole regardless of radius`,
    `Only enclosed singularities contribute. At a double pole differentiate after removing its squared factor.`,
    [
      [
        `Number of distinct poles inside?`,
        1,
        2,
        `The radius lies strictly between ${a} and ${b}.`,
      ],
      [`Order at the inner pole?`, 2, 1, `The numerator is nonzero there.`],
      [
        `Value of the regular factor z²/(z−${b}) at the pole?`,
        (a * a) / (a - b),
        (a * a) / (b - a),
        `This value would give the leading Laurent coefficient, not the residue.`,
      ],
      [
        `Normalized integral?`,
        (a * (a - 2 * b)) / (a - b) ** 2,
        (a * a) / (a - b),
        `Differentiate by the quotient rule. The normalization cancels 2πi.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "gradient",
  "Gradient descent",
  "Optimization",
  "Gradient methods",
  4,
  "Quadratics",
  (a, b) => [
    `Minimize L(x)=${a}x²/2 from x₀=${b} by gradient descent with η=1/${a + 1}. Find x₂.`,
    `Subtract a scaled gradient twice`,
    `Subtract the loss instead of its derivative`,
    `The derivative is ${a}x. Each step scales x by 1−η·${a}.`,
    [
      [
        `Error multiplier?`,
        1 / (a + 1),
        a / (a + 1),
        `Subtract the scaled curvature from one.`,
      ],
      [
        `First iterate?`,
        b / (a + 1),
        (b * a) / (a + 1),
        `Apply the multiplier once.`,
      ],
      [
        `Second iterate?`,
        b / (a + 1) ** 2,
        b / (2 * (a + 1)),
        `Apply the same multiplier to the updated point.`,
      ],
    ],
  ],
  "descent",
);
StepUp.practice.register(
  "polar",
  "Polar area and the Jacobian",
  "Calculus III",
  "Multiple integrals",
  4,
  "Change of variables",
  (a, b) => [
    `A disk has radius ${a}. Its surface density at (x,y) is ${b}(x²+y²) kg/m² with coordinates measured in meters. Find its mass.`,
    "Integrate density over circular shells with area element r dr dθ",
    "Use dr dθ as the Cartesian area element without a scale factor",
    "The angular side of a small sector has length r dθ. Its area grows with distance from the origin.",
    [
      [
        "Power of r in the full integrand including the area element?",
        3,
        2,
        "The density contributes two powers and the Jacobian contributes one.",
      ],
      [
        "Radial integral before integrating over angle?",
        (b * a ** 4) / 4,
        (b * a ** 3) / 3,
        "Integrate the cubic from zero to the disk radius.",
        "kg/rad",
      ],
      [
        "Mass of the disk?",
        (Math.PI * b * a ** 4) / 2,
        Math.PI * b * a ** 4,
        "Integrate over the full angle of 2π radians.",
        "kg",
      ],
    ],
    {
      method: "Use squared radius u=x²+y² and the area enclosed by each level",
      moves: [
        [
          "Area within level u per unit increase in u?",
          Math.PI,
          2 * Math.PI,
          "Area is π times radius squared, so dA/du=π.",
        ],
        [
          "Upper limit for u?",
          a * a,
          a,
          "Square the radius to get the final level.",
          "m²",
        ],
        [
          "Mass of the disk?",
          (Math.PI * b * a ** 4) / 2,
          Math.PI * b * a ** 2,
          "Integrate π times the linear density in u from zero to the squared radius.",
          "kg",
        ],
      ],
    },
  ],
  "polar",
);
