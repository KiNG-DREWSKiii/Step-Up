StepUp.perspectives = [
  {
    lessons: ["optimum"],
    skills: ["optimize"],
    title: "Area or a square of equal cost",
    change:
      "Turn two positive spending shares into the sides of a rectangle. Moving budget from the longer side to the shorter increases its area.",
    example:
      "At fixed sum 10, shares 3 and 7 give 21. Shares 5 and 5 give 25. In general xy = 25 − (x−5)².",
    same: "The sum and the feasible budget stay fixed. For fencing, the physical area is the spending product divided by the two cost factors.",
    use: "Use the square to spot equality without differentiation. If a side must come in whole panels, test neighboring feasible values instead.",
  },
  {
    lessons: ["tangent", "primitive"],
    skills: ["chain", "primitive", "substitution", "logparts"],
    title: "Slope or accumulated change",
    change:
      "A rate describes a local change. The signed area under it reconstructs the change across an interval.",
    example:
      "For s(t)=t² metres with t in seconds, v(t)=2t. From 1 to 3 seconds, ∫₁³ 2t dt = 9−1 = 8 m.",
    same: "Net displacement agrees in both descriptions. The initial position is needed for absolute position.",
    use: "Use endpoints when a primitive is known and integrate when a continuous rate is measured. Negative velocity contributes negative displacement.",
  },
  {
    lessons: ["harmonics", "phasor"],
    skills: ["harmonics", "phasor"],
    title: "Waveform or frequency components",
    change:
      "Replace pointwise oscillation by coordinates along orthogonal tones. Imagine summing two traces before squaring them.",
    example:
      "x(t)=3 cos t + 4 sin 2t. Over 2π the cross term averages to zero. Mean square is (9+16)/2 = 12.5.",
    same: "Mean square can be measured on the waveform or by adding component mean squares.",
    use: "For these real tones integrate a full common period. A short window can retain cross terms. Keep the waveform for peak constraints.",
  },
  {
    lessons: ["circle", "sector"],
    skills: ["polar", "sector"],
    title: "Cartesian grid or radial shells",
    change:
      "On a disk a thin ring has circumference 2πr. Stretching the angular coordinate changes the area weight.",
    example:
      "A disk of radius 3 has area ∫₀³ 2πr dr = 9π. The Cartesian slices are 2√(9−x²) high.",
    same: "The region and its area agree when each interior point is counted once.",
    use: "Use shells for radial symmetry. For a rectangle the angular bounds can be more difficult than two Cartesian limits.",
  },
  {
    lessons: ["dot", "projection"],
    skills: ["dot", "projection"],
    title: "One component or the full vector",
    change:
      "A dot product measures signed length along a unit direction. Multiplying by the direction puts that component back in space.",
    example:
      "For v=(3,1) and u=(1,1)/√2, v·u=2√2. The projected vector is (2,2). The residual (1,−1) is perpendicular to u.",
    same: "The signed length is recovered by taking the projection’s dot product with u.",
    use: "Use the scalar to measure alignment and the vector for a reconstruction. Normalize a nonzero direction first.",
  },
  {
    lessons: ["elimination", "matvec"],
    skills: ["elimination", "matvec", "mesh"],
    title: "Rows or simultaneous constraints",
    change:
      "Each row gives a constraint. Stack coefficients to see one linear map, or follow the lines to their intersection.",
    example:
      "x+y=5 and x−y=1 mean [[1,1],[1,−1]](x,y)ᵀ=(5,1)ᵀ. The point (3,2) satisfies both.",
    same: "Invertible row operations on the augmented matrix preserve the solution set.",
    use: "Use rows for a small exact solve and matrix products for many predictions. Dependent rows need a consistency check.",
  },
  {
    lessons: ["recursive", "invariant"],
    skills: ["recursive", "invariant"],
    title: "Call stack or loop",
    change:
      "Trade pending additions for an accumulator. Compare the state after each completed addition.",
    example:
      "f(0)=1 and f(n)=2+f(n−1). Starting at 1, three iterations visit 3, 5, 7.",
    same: "After k additions the accumulator equals f(k)=1+2k.",
    use: "For nonnegative integers the argument decreases to zero. A loop avoids storing pending calls. With side effects, reversing evaluation order may matter.",
  },
  {
    lessons: ["forcing", "storage"],
    skills: ["forcing", "discharge"],
    title: "Capacitor or equilibrium error",
    change:
      "Subtract the final voltage. A driven circuit then looks like a free decay of the difference.",
    example:
      "For a 5 V source, initial 1 V and RC=2 s, V(t)=5−4 exp(−t/2). The error after 2 s is −4/e V.",
    same: "The initial condition and rate of approach agree after adding the equilibrium back.",
    use: "Use the error to compare settling times across circuits. Assume constant drive and positive R and C over this interval.",
  },
  {
    lessons: ["span", "orthogonal"],
    skills: ["span", "orthogonal"],
    title: "Coordinates or length",
    change:
      "An orthogonal basis lets you measure lengths without solving for every coefficient.",
    example: "For (3,1)=2(1,1)+(1,−1), squared length 10 equals 2(2²+1²).",
    same: "The geometric length stays fixed. Coordinate squares need the basis scale.",
    use: "Use the scaled norm for energy and solve for individual coefficients to reconstruct. Nonorthogonal bases introduce cross terms.",
  },
];
