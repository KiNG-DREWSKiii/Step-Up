((add) => {
  const move = (q, v, why, unit = "") => [q, v, -v || 1, why, unit];
  add(
    "implication",
    "Count counterexamples",
    "Discrete Mathematics",
    "Logic",
    2,
    "Integer order",
    (a, b) => [
      `On integers 1 through ${b}, test the universal claim: if x ≤ ${a} then x is even. Count its counterexamples.`,
      "Restrict to true premises and false conclusions",
      "Count false premises",
      "An implication fails exactly when its premise holds and its conclusion fails.",
      [
        move(
          "How many inputs satisfy the premise?",
          a,
          "Include the threshold.",
        ),
        move(
          "How many of those are even?",
          Math.floor(a / 2),
          "Count pairs starting at one.",
        ),
        move(
          "How many witnesses refute the claim?",
          Math.ceil(a / 2),
          "The remaining eligible inputs are odd.",
        ),
      ],
    ],
  );
  add(
    "blocks",
    "Indexed sums and products",
    "Discrete Mathematics",
    "Combinatorics",
    2,
    "Integer operations",
    (a, b) => [
      `For every i from 1 to ${a}, a machine offers ${b}+i labels in bin i. Choose one label from each bin. Find the number of ordered selections and subtract the total number of physical labels.`,
      "Compare product and sum over the same indices",
      "Add possibilities across independent choices",
      "Count items by addition and simultaneous choices by multiplication.",
      [
        move(
          "Total physical labels?",
          a * b + (a * (a + 1)) / 2,
          "Add each bin size once.",
        ),
        move(
          "Number of selections?",
          Array.from({ length: a }, (_, i) => b + i + 1).reduce(
            (x, y) => x * y,
            1,
          ),
          "Each next bin multiplies the possibilities.",
        ),
        move(
          "Selections minus labels?",
          Array.from({ length: a }, (_, i) => b + i + 1).reduce(
            (x, y) => x * y,
            1,
          ) -
            a * b -
            (a * (a + 1)) / 2,
          "Keep the requested order of subtraction.",
        ),
      ],
    ],
  );
  add(
    "optimize",
    "Optimize a riverside enclosure",
    "Calculus I",
    "Applications of derivatives",
    4,
    "Quadratic functions",
    (a, b) => {
      const p = 4 * b;
      return [
        `A rectangular field borders a straight river. Fence only three sides. Fencing costs ${a} credits/m on each side perpendicular to the river and 1 credit/m on the opposite parallel side. Budget ${p} credits. Maximize area.`,
        "Eliminate length and find the stationary point",
        "Set both dimensions equal regardless of cost",
        "At a positive maximum spend all of the budget. Check feasibility and the negative second derivative.",
        [
          move(
            "Second derivative of area with respect to width?",
            -4 * a,
            "A(w)=w(B−2cw).",
          ),
          move("Optimal perpendicular width?", b / a, "Set B−4cw=0.", "m"),
          move(
            "Maximum area?",
            (2 * b * b) / a,
            "The endpoints have zero area and the quadratic is concave.",
            "m²",
          ),
        ],
        {
          method: "Balance the two spending shares using AM–GM",
          moves: [
            move(
              "Optimal spend on the parallel side?",
              2 * b,
              "For fixed sum, two nonnegative shares have maximal product when equal.",
              "credits",
            ),
            move(
              "Product of the two optimal spending shares?",
              4 * b * b,
              "Each share is half the budget.",
              "credits²",
            ),
            move(
              "Maximum area?",
              (2 * b * b) / a,
              "The product equals area times twice the perpendicular unit cost in these units.",
              "m²",
            ),
          ],
        },
      ];
    },
  );
  add(
    "endpoints",
    "Test a power series at both boundaries",
    "Calculus II",
    "Power series",
    4,
    "Harmonic series",
    (a, b) => [
      `For real x consider Σ from n=1 to infinity of ((x−${b})/${a})ⁿ/n. Find the sum of all integers x at which the series converges.`,
      "Apply a ratio test then inspect each endpoint",
      "Include both endpoints by the ratio test",
      "The left endpoint alternates and the right endpoint is harmonic.",
      [
        move(
          "Radius?",
          a,
          "Adjacent absolute term ratios tend to |x−center|/scale for noncentral x.",
        ),
        move(
          "Smallest included integer?",
          b - a,
          "Alternating magnitudes decrease to zero.",
        ),
        move(
          "Largest included integer?",
          b + a - 1,
          "The positive harmonic endpoint diverges.",
        ),
        move(
          "Sum of included integers?",
          a * (2 * b - 1),
          "Pair opposite ends of the included integer range.",
        ),
      ],
    ],
  );
  add(
    "sector",
    "Spiral area",
    "Calculus II",
    "Polar and parametric curves",
    3,
    "Radian measure",
    (a, b) => [
      `A spiral has r = ${a}θ metres for θ from 0 to ${b}/4 radians. Find the area swept by the radius vector.`,
      "Integrate half the squared radius",
      "Integrate the radius as a Cartesian height",
      "A narrow sector has area approaching half the squared radius times its angle.",
      [
        move("Final radius?", (a * b) / 4, "Insert the final angle.", "m"),
        move(
          "Coefficient of θ² in the area integrand?",
          (a * a) / 2,
          "Square the radius before halving.",
          "m²",
        ),
        move(
          "Swept area?",
          (a * a * (b / 4) ** 3) / 6,
          "Integrate θ² and evaluate both endpoints.",
          "m²",
        ),
      ],
    ],
  );
  add(
    "orthogonal",
    "Fit by orthogonal projection",
    "Linear Algebra",
    "Orthogonality",
    4,
    "Inner products",
    (a, b) => [
      `Approximate z=(${b},${a},1) by a linear combination of u=(1,1,0) and v=(1,1,1). Use Gram–Schmidt in that order and find the squared residual norm.`,
      "Remove the first direction before projecting",
      "Treat both columns as orthogonal",
      "A least-squares residual is perpendicular to the column span.",
      [
        move(
          "Coefficient of u removed from v?",
          1,
          "Divide the inner product by the squared length.",
        ),
        move(
          "Third component of the unnormalized remaining direction?",
          1,
          "Subtract u from v.",
        ),
        move(
          "First component of the fitted vector?",
          (a + b) / 2,
          "Projection onto u averages the first two entries.",
        ),
        move(
          "Squared residual norm?",
          (b - a) ** 2 / 2,
          "The third component fits exactly. Add the first two squared errors.",
        ),
      ],
    ],
  );
  add(
    "potential",
    "Recover an exact differential",
    "Differential Equations",
    "Exact equations",
    3,
    "Partial derivatives",
    (a, b) => [
      `Solve (2x+y) dx + (x+2y) dy = 0 through (${a},${b}). With potential zero at the origin, find the level constant.`,
      "Integrate the first coefficient and recover the missing function",
      "Integrate each term separately and add both mixed terms",
      "The mixed partials agree everywhere on the plane.",
      [
        move(
          "Common cross partial?",
          1,
          "Differentiate the first coefficient in y and the second in x.",
        ),
        move(
          "Missing pure y term evaluated at the initial y?",
          b * b,
          "Differentiate x²+xy in y. The remaining derivative is 2y.",
        ),
        move(
          "Level constant?",
          a * a + a * b + b * b,
          "Substitute the initial point into x²+xy+y².",
        ),
      ],
    ],
  );
  add(
    "seriesode",
    "Build a recurrence from a differential equation",
    "Differential Equations",
    "Series solutions",
    3,
    "Power series",
    (a, b) => [
      `An analytic solution satisfies y′=${a}xy with y(0)=${b}. Find the coefficient of x⁴ about zero.`,
      "Match coefficients after shifting indices",
      "Multiply coefficients without differentiating the powers",
      "The coefficient of degree k in the derivative comes from degree k+1.",
      [
        move("Linear coefficient?", 0, "Evaluate the derivative at zero."),
        move(
          "Quadratic coefficient?",
          (a * b) / 2,
          "Match the linear term of each side.",
        ),
        move(
          "Fourth-degree coefficient?",
          (a * a * b) / 8,
          "Four times this coefficient equals the rate times the quadratic coefficient.",
        ),
      ],
      {
        method: "Separate variables and expand the exponential",
        moves: [
          move(
            "Coefficient of x² in the exponent after integrating?",
            a / 2,
            "Use the integral of the linear rate from zero.",
          ),
          move(
            "Constant multiplier outside the exponential?",
            b,
            "Use the initial value.",
          ),
          move(
            "Fourth-degree coefficient?",
            (a * a * b) / 8,
            "Take half the squared exponent coefficient times the multiplier.",
          ),
        ],
      },
    ],
  );
  add(
    "joint",
    "Recover joint dependence",
    "Probability",
    "Joint distributions",
    3,
    "Conditional probability",
    (a, b) => {
      const z = a + b + 2;
      return [
        `For binary X,Y the counts at (0,0),(0,1),(1,0),(1,1) are ${a},1,1,${b}. Treat relative frequencies as probabilities. Find covariance.`,
        "Use the joint moment and marginals",
        "Assume independence from equal marginals",
        "XY equals one only in the bottom-right cell.",
        [
          move(
            "P(Y=1 given X=1)?",
            b / (b + 1),
            "Restrict the denominator to the second row.",
          ),
          move(
            "E[X]?",
            (b + 1) / z,
            "Count the second row over the whole table.",
          ),
          move(
            "E[XY]?",
            b / z,
            "Use the joint event rather than the conditional probability.",
          ),
          move(
            "Covariance?",
            (a * b - 1) / z ** 2,
            "Subtract the product of the two equal means.",
          ),
        ],
      ];
    },
  );
  add(
    "student",
    "Interval with estimated noise",
    "Statistics",
    "Estimation",
    3,
    "Sample variance",
    (a, b) => [
      `Nine independent readings from one normal population average ${b} mm. Population variance is unknown. Sample SD is ${a} mm. For a two-sided 95% interval use the supplied t multiplier 2.306. Find the upper endpoint.`,
      "Use Student’s t with estimated standard error",
      "Use known-variance normal theory because the readings are normal",
      "Estimating the variance introduces sampling uncertainty. Independence and normality justify the small-sample t procedure.",
      [
        move(
          "Degrees of freedom?",
          8,
          "One fitted mean leaves eight residual degrees of freedom.",
        ),
        move(
          "Estimated standard error?",
          a / 3,
          "Divide by the square root of nine.",
          "mm",
        ),
        move(
          "Upper bound?",
          b + (2.306 * a) / 3,
          "Add the scaled uncertainty.",
          "mm",
        ),
      ],
    ],
  );
  add(
    "mutation",
    "Separate alias and copy",
    "Programming I",
    "Arrays",
    2,
    "Integer parsing",
    (a, b) => [
      `Parse decimal text “${b}” into an integer. A is a one-element list holding it. B aliases A and C copies A. Through B add ${a} to the element. Rebind B to a new list containing zero. Sum the elements of A, B and C.`,
      "Track objects separately from their names",
      "Undo the mutation when rebinding B",
      "A shared write remains visible through A after rebinding B.",
      [
        move(
          "Value observed through A after mutation?",
          b + a,
          "B and A first name one list.",
        ),
        move("Value in C?", b, "The copy holds an independent integer."),
        move("Final sum?", 2 * b + a, "B now contributes zero."),
      ],
    ],
  );
  add(
    "deleted",
    "Probe across deleted slots",
    "Data Structures",
    "Hash tables",
    3,
    "Circular arrays",
    (a, b) => [
      `A linear-probing table has ${b} slots indexed from zero. Insert ${a} distinct keys all hashing to the last slot, then delete every key except the last inserted using tombstones. Look up that surviving key from its home slot.`,
      "Continue through tombstones",
      "Stop at the first deleted marker",
      "Only a never-used slot can end this unsuccessful search early.",
      [
        move(
          "Index of the surviving key?",
          a - 2,
          "The second insertion wraps to zero.",
        ),
        move(
          "Tombstones passed?",
          a - 1,
          "All earlier colliding keys were deleted.",
        ),
        move(
          "Probes including the successful one?",
          a,
          "Count the final comparison too.",
        ),
      ],
    ],
  );
  add(
    "watts",
    "Complex power from RMS phasors",
    "Circuits II",
    "AC power",
    3,
    "Conjugation",
    (a, b) => [
      `A load absorbs current ${a}−3i A RMS at voltage ${b} V RMS with zero phase. Under passive sign convention find power factor magnitude.`,
      "Multiply voltage by conjugate current",
      "Multiply real power by reactance",
      "Complex power has real and reactive components. Apparent power is its magnitude.",
      [
        move(
          "Real power?",
          a * b,
          "Only the in-phase component contributes average power.",
          "W",
        ),
        move(
          "Reactive power?",
          3 * b,
          "Conjugating current makes reactive power positive.",
          "var",
        ),
        move(
          "Power factor magnitude?",
          a / Math.hypot(a, 3),
          "Divide real by apparent power.",
        ),
      ],
    ],
  );
  add(
    "ports",
    "Load a two-port network",
    "Circuits II",
    "Two-port networks",
    4,
    "Simultaneous equations",
    (a, b) => [
      `A resistive two-port has impedance rows (${b},1) and (1,${a}) in ohms. Both currents enter. Terminate output with 2 Ω. Find input resistance.`,
      "Impose the load sign before elimination",
      "Set the output voltage to positive load resistance times entering current",
      "The port current enters the network, opposite the load current.",
      [
        move(
          "Ratio of output port current to input current?",
          -1 / (a + 2),
          "Combine the second row with the negative load drop.",
        ),
        move(
          "Output voltage for one ampere input?",
          2 / (a + 2),
          "Multiply the current ratio by −2 Ω for this test.",
          "V",
        ),
        move(
          "Input resistance?",
          b - 1 / (a + 2),
          "Substitute the signed ratio in the first row.",
          "Ω",
        ),
      ],
    ],
  );
  add(
    "locus",
    "Trace a root locus boundary",
    "Control Systems",
    "Root locus",
    4,
    "Quadratic discriminants",
    (a, b) => [
      `Unity negative feedback has open loop K/((s+${a})(s+${b})), K ≥ 0 in normalized units. Find the gain at which the two real closed poles merge.`,
      "Force a repeated characteristic root",
      "Set the constant coefficient to zero",
      "The roots coincide when the discriminant vanishes.",
      [
        move(
          "Linear coefficient of the monic closed characteristic polynomial?",
          a + b,
          "Add the two rates.",
        ),
        move(
          "Repeated pole?",
          -(a + b) / 2,
          "The repeated root equals the mean of the two open poles.",
        ),
        move(
          "Gain at merger?",
          (b - a) ** 2 / 4,
          "Subtract the open constant from the square of the repeated root.",
        ),
      ],
    ],
  );
  add(
    "state",
    "Read a state model",
    "Control Systems",
    "State space",
    3,
    "Matrix products",
    (a, b) => [
      `A normalized plant obeys x′=v, v′=−${a}x−${b}v+u. Output is x. Initially at rest at the origin, apply a unit step. Find steady output.`,
      "Check stability and solve the equilibrium",
      "Use the initial acceleration as the final output",
      "The monic second-order characteristic polynomial has positive damping and stiffness.",
      [
        move(
          "Right-hand initial acceleration?",
          1,
          "All state terms initially vanish.",
        ),
        move(
          "Trace of the state matrix?",
          -b,
          "Add the diagonal entries. The determinant is the positive stiffness.",
        ),
        move(
          "Steady output?",
          1 / a,
          "Set both derivatives to zero and balance the input.",
        ),
      ],
    ],
  );
  add(
    "pid",
    "One sampled PID update",
    "Control Systems",
    "PID",
    3,
    "Finite differences",
    (a, b) => [
      `In normalized units update a PID controller with gains P=${a}, I=1, D=2. Step size is 0.5. Previous integral is ${b}, previous error is 1, current error is 3. Use a right rectangle and backward difference. No saturation.`,
      "Update the integral before forming the output",
      "Multiply the difference by the time step",
      "The integral accumulates area while the derivative divides change by elapsed time.",
      [
        move(
          "Updated integral?",
          b + 1.5,
          "Add current error times step size.",
        ),
        move(
          "Derivative estimate before gain?",
          4,
          "Divide the error change by the step.",
        ),
        move(
          "Controller output?",
          3 * a + b + 9.5,
          "Sum the three gain-weighted terms.",
        ),
      ],
    ],
  );
})(StepUp.practice.register);

Object.assign(StepUp.alternatives, {
  mesh: (a, b) => ({
    method: "Replace the two return paths by a parallel equivalent",
    moves: [
      [
        "Return resistance?",
        0.5,
        2,
        "Both one-ohm paths connect the same nodes.",
        "Ω",
      ],
      [
        "Voltage across the shared resistor?",
        b / (2 * a + 1),
        b / a,
        "Apply a divider to the parallel return.",
        "V",
      ],
      [
        "Shared current?",
        b / (2 * a + 1),
        b,
        "Divide by the one-ohm branch resistance.",
        "A",
      ],
    ],
  }),
  geometric: (a, b) => ({
    method: "Subtract the captured pulses from the infinite budget",
    moves: [
      [
        "Full energy?",
        (a * b) / (a - 1),
        b,
        "Sum the series from the very first pulse.",
        "mJ",
      ],
      [
        "First three combined?",
        b + b / a + b / a ** 2,
        b,
        "Include the initial pulse and the next two.",
        "mJ",
      ],
      [
        "Uncaptured energy?",
        b / (a * a * (a - 1)),
        b / a ** 3,
        "Subtract captured energy from the full sum.",
        "mJ",
      ],
    ],
  }),
  span: (a, b) => ({
    method: "Use orthogonality to preserve scaled squared length",
    moves: [
      [
        "Squared length of each basis vector?",
        2,
        1,
        "Each direction has two unit-magnitude components.",
      ],
      [
        "Squared length in the original plane?",
        b * b + a * a,
        b + a,
        "Sum the squared Cartesian components.",
      ],
      [
        "Squared coordinate length?",
        (a * a + b * b) / 2,
        b * b + a * a,
        "Cross terms vanish and each squared basis length is two.",
      ],
    ],
  }),
});
