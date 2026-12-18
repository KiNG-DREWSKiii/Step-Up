# Mathematical audit

The baseline is 2136bca. The automated key in tests/math.test.mjs checks each accepted move in order for all 150 original problems. It uses independent formulas, procedural simulations and manually derived symbolic results. It compares text, so equivalent notation changes require review. It does not prove uniqueness among all possible alternative solutions or parse arbitrary math.

## Repeated families

IDs 1–13 and 15–79 cycle through the same 13 techniques with coefficients 2 through 7.

- For the first two integrals, write the primitive as exp(kx)P(x). Match coefficients in P′ + kP = x or x². Descending from the leading term gives (1/k, −1/k²) or (1/k, −2/k², 2/k³). For partial fractions, the cleared numerator has constant kA and slope A+B, requiring A=1/k and B=−A. Integrate on each interval avoiding both poles. For substitution the outer fourth power divided by four differentiates to the cube times 2kx.
- Growth has constant logarithmic derivative k and initial value 2. For relaxation, y−1 has logarithmic derivative −k and starts at 2. RC charging has the same decay in the voltage deficit with τ in milliseconds.
- Work divided by half the mass gives 36 m²/s². The triangular determinant factors along the first column and Ae₁=ke₁. At cutoff, rationalizing H gives (1−j)/2, so the output lags by 45°.
- Inclusive binary search with floor midpoints visits 4,6,7. In 1000 screenings at p percent prevalence there are 9p true and 100−p false positives. The collector voltage is 10−0.5k volts, safely above saturation for every variant.

IDs 95–150 run four cycles of 14. Differentiate each factor of the product, complete the square to get 1+k²−(x−k)², and evaluate the gradient (2kxy,kx²+z²,2yz). The voltage divider gives two thirds of 12 V. Three-phase real power is three times phase voltage times current times power factor with phase voltage 400/√3 for an equivalent wye. Inductor volt-second balance gives D(Vin−Vo)−(1−D)Vo=0. Discount each future receipt three times. Divide axial force in newtons by area in mm² for MPa, then by E for strain, assuming linear elasticity.

DFT bins off the tone cancel as a full sum of roots of unity. At the tone all eight terms equal one. The tests also perform base conversion, simulate the stack, weight the two possible payouts, apply the wall conductance kA/L, and use v²r=GM for orbital scaling.

## Individual derivations

| ID | Independent check |
| --- | --- |
| 14 | If A is zero all terms vanish. If A is one the OR is one. |
| 80 | (x+1)(x−1)+2=x²+1. The remainder contributes a logarithm. |
| 81 | Differentiating the primitive gives sin x cos²x (1−cos²x). |
| 82 | Product differentiation cancels the sine terms and doubles the cosine before division by two. |
| 83 | For nonzero x the absolute ratio is abs(x)n/(n+1). Zero converges directly. The alternating harmonic endpoint converges and the positive harmonic endpoint diverges. |
| 84 | Substitute y=e^(2x)u to get u″=0 with u(0)=1 and u′(0)=−2. |
| 85 | Intersection length is max(0,min(2,t)−max(0,t−2)). |
| 86 | Taking moments about the right support gives 6A=48. The reactions sum to 12 kN. |
| 87–89 | One quarter of the flow area requires four times the speed. Heat in less work out leaves 320 J. Three moles of hydrogen consume 1.5 moles of oxygen, leaving 0.5 mol. |
| 90 | Root sum −3 and product K give negative real parts exactly when K is positive, including the complex conjugate case. |
| 91 | Replace sin² by (1−cos(2πx/L))/2. The oscillating part integrates to zero. |
| 92 | Radial symmetry makes the flux 4πr² times the outward field. Divide enclosed charge by vacuum permittivity and area. |
| 93–94 | Unwind from f(1)=1 through 2,6,24. Doubling reaches n in ceil(log₂ n) steps for each of n iterations. |

Clarifications specify steady flow, beam supports, energy assumptions, time units, midpoint convention and the general duty law. At D=0.5 the complementary duty formula coincides numerically with D Vin. No accepted answer changed.

## Independent symbolic pass

The SymPy suite reads the displayed formulas for 61 problems, including 59 originals. It differentiates antiderivatives, checks ODE residuals and initial conditions, verifies RC dynamics in milliseconds, integrates the quantum probability density, and checks derivatives, maxima and gradients. It also substitutes the new Euler reference solution and the rod solution into their respective equations. The parser handles the particular notation in these trusted fixtures only. Logarithmic derivatives apply on each interval excluding poles.

## Phase 4 validation

Run the commands in [README.md](README.md). [INVENTORY.md](INVENTORY.md) gives the stable template keys used in the tests. The generator creates only the requested seed. Its parameter domain is the Cartesian product of integers a from 2 through 6 and b from 7 through 11. Thus 0 < a < b, all supplied scales are positive, the two simple poles remain distinct and the contour excludes the outer pole. The Newton example uses b+0.5 to avoid an exact integer starting root. Seed indices must be integers from 0 through 24.

### Automated reference checks

- The full Node run has 11 tests across library and generated content. The generated sweep reconstructs each prompt twice, checks statement uniqueness and compares every move on every path against tests/practice/checks.mjs. It checks for three distinct choices before and after display rounding and verifies agreement of branch endpoints. There are 103 structures, 2,575 seeds, 2,750 paths and 5,900 worked answers. Unknown or out-of-range seeds are rejected.
- References use formulas, numerical sums and procedural simulations. Examples include sampled Fourier mean square, boundary circulation, recurrence iteration, queue simulation, signed bit-pattern conversion, series voltage drops and comparing feasible routes. Some simple references reproduce the same mathematical identity used by the template. They serve as regression checks. They do not independently prove that the English statement matches that identity.
- tests/practice/independent.py uses SymPy to cross-check 24 generated families over all 25 seeds, or 600 exercises. The 24 keys are primitive, chain, tangent, removable, substitution, parts, repeated, cyclic, half-angle, trig-sub, fractions, division, nested, tail, taylor, triangle, polar, residue, forcing, oscillator, laplace, zero, wavefunction and backprop. Checks include differentiation of primitives, endpoint limits, inverse transformation, ODE residuals and initial values, quantum normalization and zero endpoints, and an active ReLU derivative. For the double pole a+0.5 lies strictly between the pole radii. The slope of the inverse response changes sign at the sole positive zero.
- Additional checks evaluate SI conversions, capacitor energy and time constants, complex impedance, gain, Faraday induction, diffraction geometry, dielectric speed, momentum and energy, pressure, per-unit bases, three-phase power and Carnot work. Checks compare expected unit strings as well as values for selected outputs. The interface supplies units beside the answer input. A learner cannot substitute another unit system.
- All 15 interactive models are evaluated at every permitted slider position for every seed. Targets must be reachable and agree with the test keys. Generated SVG and readouts must be finite. These tests check numerical geometry and target selection, not perceptual effectiveness.
- The Chromium suite runs all 531 preserved accepted moves, exercises the ten original models, tests all 103 templates at seed 4 along every guided route, manipulates all 15 new models, and samples the other modes. It tests an omitted integration constant, reordered polynomial terms, retry after a miss, a three-round exam, reload persistence, keyboard adjustment, hints, the toolkit, course navigation and narrow layout. The exhaustive seed sweep is in Node, not the browser.

### Equivalence and domains

The runtime grammar evaluates arithmetic, fractions, implicit multiplication, pi, e, square roots, selected logarithms, sine, cosine, arctangent, exponentials and univariate polynomials. Function inputs must be constants. Powers use bounded integer exponents and expressions have a length limit. Polynomial coefficients are compared with absolute tolerance 1e−13 plus relative tolerance 1e−6. Discrete count tasks require exact equality. Use seven significant digits for approximate results. Denominators containing x are rejected even if a simplification might cancel them. This prevents accepting x/x as 1 at zero. General polynomial primitives require a trailing +C. Fixed endpoint evaluations reject +C.

No learner input reaches SymPy or a JavaScript evaluator. Tests use trusted authored fixtures. The checker is intentionally conservative and can reject equivalent expressions outside its grammar. It cannot infer arbitrary domains, unit conversions, or prove method descriptions. Mastery tests simulate elapsed time, hints, repeat errors, route changes, review queues and prerequisite recommendations. They check implementation behavior, not educational efficacy.
