// A single running example connects estimation, iteration and physical decay.
StepUp.sequence = [
  {
    id: 151,
    course: "Statistics",
    unit: "Estimation",
    type: "Estimating a constant",
    level: "Foundation",
    problem:
      "Three independent sensor readings are 1, 2 and 6 °C. They share an unknown mean μ and variance σ². Estimate μ with their average.",
    tip: "Keep the observed average separate from its variation over repeated samples.",
    steps: [
      {
        q: "What is the observed average?",
        a: "3 °C",
        wrong: ["2 °C", "9 °C"],
        why: "Sum the readings and divide by three. The middle reading is the median.",
      },
      {
        q: "Before observing the data, what is the expected sample mean?",
        a: "μ",
        wrong: ["3μ", "μ/3"],
        why: "Expectation is linear. The three means add to 3μ before division by three.",
      },
      {
        q: "What is the variance of the sum?",
        a: "3σ²",
        wrong: ["9σ²", "σ²/3"],
        why: "Independence makes each covariance zero, so the variances add.",
      },
      {
        q: "What is the variance of the average?",
        a: "σ²/3",
        wrong: ["σ²", "σ²/9"],
        why: "Scaling by one third multiplies the variance of the sum by one ninth.",
      },
      {
        q: "How many independent readings with the same variance would halve the standard error relative to three readings?",
        a: "12",
        wrong: ["6", "9"],
        why: "Standard error is σ/√n. To double the denominator, quadruple the sample size.",
      },
    ],
  },
  {
    id: 152,
    course: "Machine Learning",
    unit: "Linear models",
    type: "Fitting an intercept",
    level: "Standard",
    model: "loss",
    problem:
      "A model predicts the same temperature w for readings 1, 2 and 6. Minimize mean squared error L(w), then test the fit on a new reading of 5.",
    tip: "Expand the squares and group powers of w. The minimum becomes visible when you complete the square.",
    steps: [
      {
        q: "Which loss gives each training reading equal weight and measures mean squared error?",
        a: "[(w−1)²+(w−2)²+(w−6)²]/3",
        wrong: ["(w−3)²", "[(w−1)+(w−2)+(w−6)]/3"],
        why: "Square each residual before averaging so opposite errors cannot cancel.",
      },
      {
        q: "Collect the terms in w.",
        a: "w²−6w+41/3",
        wrong: ["w²−3w+41/3", "3w²−18w+41"],
        why: "The linear terms total −18w and the constants sum to 41. Divide every term by three.",
      },
      {
        q: "Complete the square.",
        a: "(w−3)²+14/3",
        wrong: ["(w−3)²+41/3", "(w−6)²+14/3"],
        why: "The square already includes 9. Subtract 9 from 41/3 to keep the original value.",
      },
      {
        q: "Which constant gives the smallest training loss?",
        a: "w=3",
        wrong: ["w=2", "w=14/3"],
        why: "The square vanishes at the sample mean. The remaining loss reflects the spread of the readings.",
      },
      {
        q: "What squared error does that fixed model incur on the new reading?",
        a: "4",
        wrong: ["14/3", "2"],
        why: "Keep w fixed and square 3−5. A single test observation does not establish the generalization error.",
      },
    ],
  },
  {
    id: 153,
    course: "Optimization",
    unit: "Gradient methods",
    type: "Learning rate and overshoot",
    level: "Exam",
    model: "iteration",
    problem:
      "Minimize L(w)=(w−3)²+14/3 by gradient descent from w₀=0. Use a constant learning rate η. When does the sequence converge to 3?",
    tip: "Subtract the minimizer from both sides of the update. Track the signed error eₙ=wₙ−3.",
    steps: [
      {
        q: "Find the gradient in one dimension.",
        a: "2(w−3)",
        wrong: ["w−3", "2w+14/3"],
        why: "Differentiate the square. Its inner derivative is one and the constant disappears.",
      },
      {
        q: "Take one descent step with η=3/4 from zero.",
        a: "w₁=4.5",
        wrong: ["w₁=−4.5", "w₁=2.25"],
        why: "Subtract η times the gradient −6. The step crosses the minimizer.",
      },
      {
        q: "For general η, how does the signed error change?",
        a: "eₙ₊₁=(1−2η)eₙ",
        wrong: ["eₙ₊₁=(1+2η)eₙ", "eₙ₊₁=−2ηeₙ"],
        why: "Subtract 3 from wₙ₊₁=wₙ−2η(wₙ−3). The old error still contributes once.",
      },
      {
        q: "What happens for η=3/4?",
        a: "Signs alternate and magnitudes halve",
        wrong: ["Errors double", "Errors halve without changing sign"],
        why: "The multiplier is −1/2. A negative sign causes overshoot while its magnitude controls decay.",
      },
      {
        q: "Solve |1−2η|<1.",
        a: "0<η<1",
        wrong: ["0<η≤1", "0<η<1/2"],
        why: "The lower inequality gives η<1 and the upper gives η>0. At η=1 the iteration oscillates forever.",
      },
    ],
  },
  {
    id: 154,
    course: "Real Analysis",
    unit: "Sequences",
    type: "A quantitative convergence proof",
    level: "Exam",
    problem:
      "Let wₙ=3−3(−1/2)ⁿ for integers n≥0. Prove convergence to 3 and find the earliest index after which the absolute error stays strictly below 0.01.",
    tip: "An ε proof must control every later term. Work with the absolute error so the alternating sign drops out.",
    steps: [
      {
        q: "Simplify |wₙ−3|.",
        a: "3/2ⁿ",
        wrong: ["−3/2ⁿ", "1/2ⁿ"],
        why: "Absolute value removes the sign and preserves the initial distance of three.",
      },
      {
        q: "For ε>0, which inequality is equivalent to error below ε?",
        a: "2ⁿ>3/ε",
        wrong: ["2ⁿ≥3/ε", "2ⁿ<3/ε"],
        why: "Multiply by the positive number 2ⁿ/ε. Equality would fail the strict bound.",
      },
      {
        q: "Choose a nonnegative N guaranteed to work for every ε>0.",
        a: "max(0, ⌊log₂(3/ε)⌋+1)",
        wrong: ["max(0, ⌈log₂(3/ε)⌉)", "max(0, ⌊log₂(ε/3)⌋+1)"],
        why: "Floor plus one always exceeds the logarithm. Ceiling alone fails when the logarithm is an integer.",
      },
      {
        q: "Why does this bound hold for every n≥N?",
        a: "2ⁿ≥2ᴺ, so 3/2ⁿ≤3/2ᴺ",
        wrong: [
          "wₙ increases at every step",
          "The signed error is always positive",
        ],
        why: "The distance decreases monotonically even though the sequence crosses its limit.",
      },
      {
        q: "Find the smallest N for ε=0.01.",
        a: "9",
        wrong: ["8", "10"],
        why: "We need 2ᴺ>300. The neighboring powers 256 and 512 establish minimality.",
      },
    ],
  },
  {
    id: 155,
    course: "Numerical Methods",
    unit: "ODE solvers",
    type: "Stability versus physical fidelity",
    level: "Exam",
    model: "iteration",
    problem:
      "A body exchanging heat with its surroundings follows T′=−2(T−3), T(0)=0, with time in seconds. Apply forward Euler with step h>0. Compare numerical stability with the exact approach to equilibrium.",
    tip: "Use the deviation T−3. Decay in magnitude and staying on one side of equilibrium are separate conditions.",
    steps: [
      {
        q: "What is the exact temperature?",
        a: "3−3e^(−2t)",
        wrong: ["3+3e^(−2t)", "3−3e^(2t)"],
        why: "The deviation starts at −3 and solves a homogeneous decay equation.",
      },
      {
        q: "Use the slope at the start of the interval.",
        a: "Tₙ₊₁=Tₙ−2h(Tₙ−3)",
        wrong: ["Tₙ₊₁=Tₙ−2h(Tₙ₊₁−3)", "Tₙ₊₁=Tₙ+2h(Tₙ−3)"],
        why: "Forward Euler uses the current temperature throughout the slope calculation.",
      },
      {
        q: "Which factor multiplies the deviation each step?",
        a: "1−2h",
        wrong: ["−2h", "e^(−2h)"],
        why: "Subtract 3 from the update. Euler replaces the exact exponential by its linear approximation.",
      },
      {
        q: "At h=0.75, what happens on the first two steps?",
        a: "4.5 then 2.25",
        wrong: ["1.5 then 2.25", "4.5 then 6.75"],
        why: "Successive deviations are 1.5 and −0.75. The computed path crosses equilibrium while the exact path never does.",
      },
      {
        q: "Which steps give convergence without overshoot, allowing an exact landing?",
        a: "0<h≤0.5",
        wrong: ["0<h<1", "0.5<h<1"],
        why: "Require 0≤1−2h<1. A negative factor can be stable but introduces artificial oscillation.",
      },
    ],
  },
  {
    id: 156,
    course: "PDEs",
    unit: "Heat equation",
    type: "Decay of a spatial mode",
    level: "Exam",
    model: "heat",
    problem:
      "A rod on 0≤x≤π obeys uₜ=½uₓₓ with both ends held at 3. Initially u(x,0)=3−3 sin(2x). Find the temperature and the time for peak deviation to halve.",
    tip: "Subtract the boundary temperature. A second spatial derivative returns a multiple of this sine wave.",
    steps: [
      {
        q: "Which trial solution satisfies both boundaries for every amplitude A(t) and can match the initial profile?",
        a: "3+A(t) sin(2x)",
        wrong: ["A(t) sin(2x)", "3+A(t) cos(2x)"],
        why: "The sine vanishes at both endpoints. Adding 3 restores the prescribed temperatures.",
      },
      {
        q: "Compute uₓₓ.",
        a: "−4A(t) sin(2x)",
        wrong: ["−2A(t) sin(2x)", "4A(t) sin(2x)"],
        why: "Each derivative brings down a factor of two. Differentiating cosine introduces a minus sign.",
      },
      {
        q: "Match the sine coefficients in the PDE.",
        a: "A′=−2A",
        wrong: ["A′=−4A", "A′=2A"],
        why: "Multiply the curvature coefficient by the diffusivity 1/2. Matching coefficients avoids dividing by zero at nodes.",
      },
      {
        q: "Apply the initial condition.",
        a: "A(t)=−3e^(−2t)",
        wrong: ["A(t)=3e^(−2t)", "A(t)=−3e^(2t)"],
        why: "The signed amplitude starts at −3 and follows the same decay law as a temperature deviation.",
      },
      {
        q: "When does the largest absolute deviation from 3 fall to 1.5?",
        a: "t=ln(2)/2",
        wrong: ["t=2 ln(2)", "t=1/2"],
        why: "The maximum of |sin(2x)| is one. Solve 3e^(−2t)=1.5 by taking logarithms.",
      },
    ],
  },
];
StepUp.banks.push(StepUp.sequence);
