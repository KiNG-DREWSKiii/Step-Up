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
