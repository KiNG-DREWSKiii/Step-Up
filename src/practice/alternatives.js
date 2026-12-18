StepUp.alternatives = {
  rectangles: (a, b) => ({
    method: "Add the triangular excess to the exact integral",
    moves: [
      [
        "Area below the line?",
        a / 2,
        a,
        "The graph spans a triangle of base one and height a.",
      ],
      [
        "Total excess from the small triangles?",
        a / (2 * b),
        a / b,
        "Each strip contributes half its width times the change in height.",
      ],
      [
        "Right sum?",
        a / 2 + a / (2 * b),
        a / 2 - a / (2 * b),
        "For increasing functions the right sum lies above the curve.",
      ],
    ],
  }),
  parts: (a, b) => ({
    method: "Reverse integration order under the logarithm",
    moves: [
      [
        "Write ln x as ∫₁ˣ dt/t. At t=1 what is the horizontal slice length?",
        a - 1,
        a,
        "The region is 1≤t≤x≤" + a + ".",
      ],
      [
        "After swapping, what coefficient multiplies 1/t before the outside scale?",
        a,
        a - 1,
        "Integrate (upper endpoint − t)/t over t.",
      ],
      [
        "Original integral?",
        b * (a * Math.log(a) - (a - 1)),
        a * b * Math.log(a),
        "Integrate the reciprocal and the constant, then restore the scale.",
      ],
    ],
  }),
  projection: (a, b) => ({
    method: "Subtract the component along the perpendicular (−2,1)",
    moves: [
      [
        "Coefficient of the perpendicular?",
        (b - 2 * a) / 5,
        b - 2 * a,
        "Divide the signed dot product by five.",
      ],
      [
        "Second coordinate remaining?",
        b - (b - 2 * a) / 5,
        b + (b - 2 * a) / 5,
        "Remove the perpendicular contribution to y.",
      ],
    ],
  }),
  singular: (a, b) => ({
    method: "Maximize output length over unit inputs by Cauchy–Schwarz",
    moves: [
      [
        "For the maximizing direction parallel to the first row, what is its first normalized component?",
        a / Math.hypot(a, b),
        a / (a + b),
        "Divide the row by its Euclidean length.",
      ],
      [
        "Maximum output norm?",
        Math.hypot(a, b),
        a + b,
        "Equality holds when the input is parallel to the nonzero row.",
      ],
    ],
  }),
  forcing: (a, b) => ({
    method: "Multiply by an integrating factor normalized to one at zero",
    moves: [
      [
        "Integrating factor at t=1?",
        Math.exp(a),
        Math.exp(-a),
        "The product rule requires μ′=aμ.",
      ],
      [
        "Change in μy over [0,1]?",
        b * Math.expm1(a),
        b * Math.exp(a),
        "Integrate the forcing times the exponential, retaining the lower endpoint.",
      ],
      [
        "Value of y(1)?",
        (1 + b * Math.expm1(a)) / Math.exp(a),
        b,
        "Add the initial value and divide by μ(1).",
      ],
    ],
  }),
  oscillator: (a, b) => ({
    method: "Transform the initial-value problem to the Laplace domain",
    moves: [
      [
        "Numerator of Y(s) over the monic denominator s²+ω²?",
        b,
        -b,
        "The transform of y″ is s²Y minus the initial velocity.",
      ],
      [
        "Value after inversion at the requested time?",
        b / a,
        b,
        "The inverse sine transform needs the frequency in the numerator. The phase is π/2.",
      ],
    ],
  }),
  loading: (a, b) => ({
    method: "Optimize the load power as a function of source current",
    moves: [
      [
        "Stationary current?",
        b / (2 * a),
        b / a,
        "Load power is source power minus internal heating, a concave quadratic in current.",
        "A",
      ],
      [
        "Peak load power?",
        (b * b) / (4 * a),
        (b * b) / (2 * a),
        "Substitute the stationary current into VI−rI².",
        "W",
      ],
    ],
  }),
  impedance: (a, b) => ({
    method: "Compute the complex admittance before multiplying by voltage",
    moves: [
      [
        "Real part of the admittance?",
        a / (a * a + b * b),
        1 / a,
        "Multiply by the conjugate and divide by squared modulus.",
        "S",
      ],
      [
        "Imaginary part?",
        -b / (a * a + b * b),
        b / (a * a + b * b),
        "Inverting an inductive impedance gives negative susceptance.",
        "S",
      ],
      [
        "Current magnitude?",
        12 / Math.hypot(a, b),
        12 / a,
        "Multiply the admittance magnitude by the RMS voltage.",
        "A",
      ],
    ],
  }),
  trajectory: (a, b) => ({
    method: "Conserve mechanical energy per unit mass",
    moves: [
      [
        "Initial kinetic energy per kilogram?",
        (b * b) / 2,
        b * b,
        "At the peak all this energy has become gravitational potential.",
        "J/kg",
      ],
      [
        "Peak height?",
        a + (b * b) / 20,
        (b * b) / 20,
        "Add initial height to the kinetic energy per unit weight.",
        "m",
      ],
    ],
  }),
  collision: (a, b) => ({
    method: "Remove center-of-mass motion and use relative kinetic energy",
    moves: [
      [
        "Reduced mass?",
        a / (a + 1),
        a + 1,
        "Use the product of masses divided by their sum.",
        "kg",
      ],
      [
        "Energy removed from relative motion?",
        (a * b * b) / (2 * (a + 1)),
        (a * b * b) / 2,
        "Relative speed falls to zero. Center-of-mass speed stays fixed.",
        "J",
      ],
    ],
  }),
  recurrence: (a, b) => ({
    method: "Unroll the recurrence and sum the accumulated forcing",
    moves: [
      [
        "Multiplier on the initial term?",
        2 ** b,
        2 * b,
        "Each level doubles the previous value.",
      ],
      [
        "Contribution of all unit increments?",
        2 ** b - 1,
        2 ** b,
        "Sum the geometric series from exponent zero through n−1.",
      ],
      [
        "Sum of both contributions?",
        a * 2 ** b + 2 ** b - 1,
        a * 2 ** b,
        "Add the amplified initial term to the forcing.",
      ],
    ],
  }),
};
