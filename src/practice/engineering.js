StepUp.practice.register(
  "ohm",
  "Ohm’s law",
  "Circuits I",
  "Ohm law",
  1,
  "Unit conversion",
  (a, b) => [
    `A ${b} V drop drives a ${a} kΩ resistor. Find current in mA.`,
    `Divide voltage by resistance`,
    `Multiply voltage by resistance`,
    `A volt per kilohm gives a milliamp.`,
    [[`Current?`, b / a, a * b, `I=V/R for an ohmic element.`, `mA`]],
  ],
);
StepUp.practice.register(
  "node",
  "Node voltage",
  "Circuits I",
  "Nodal analysis",
  2,
  "Kirchhoff laws",
  (a, b) => [
    `A node connects to ${b} V through ${a} Ω and ground through 1 Ω. Find its voltage.`,
    `Balance currents at the node`,
    `Split voltage equally regardless of resistance`,
    `No other branch carries current. Use (V−Vs)/R+V=0 in SI units.`,
    [
      [
        `Coefficient of V after multiplying through by ${a}?`,
        1 + a,
        a,
        `Both branches contribute conductance.`,
      ],
      [
        `Node voltage?`,
        b / (a + 1),
        (a * b) / (a + 1),
        `Divide source voltage by the collected coefficient.`,
        `V`,
      ],
    ],
    {
      method: "Treat both resistors as one series path",
      moves: [
        [
          "Current through the series path?",
          b / (a + 1),
          b / a,
          "Divide the source voltage by the total resistance.",
          "A",
        ],
        [
          "Voltage across the source-side resistor?",
          (a * b) / (a + 1),
          b,
          "Multiply branch current by its resistance.",
          "V",
        ],
        [
          "Node voltage?",
          b / (a + 1),
          (a * b) / (a + 1),
          "Subtract the source-side drop from the supply.",
          "V",
        ],
      ],
    },
  ],
);
StepUp.practice.register(
  "loading",
  "Maximum power transfer",
  "Circuits I",
  "Thevenin and Norton",
  3,
  "Th\u00e9venin equivalent",
  (a, b) => [
    `A source has open voltage ${b} V and internal resistance ${a} Ω. Find maximum power into a positive resistor.`,
    `Match load to internal resistance`,
    `Short the terminals for maximum load power`,
    `For a resistive source, P=V²R/(R+r)² peaks at R=r.`,
    [
      [
        `Matched load?`,
        a,
        2 * a,
        `At the maximum the two resistances agree.`,
        `Ω`,
      ],
      [
        `Power delivered to load?`,
        (b * b) / (4 * a),
        (b * b) / a,
        `Half the open voltage appears across the load.`,
        `W`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "discharge",
  "Capacitor discharge",
  "Circuits I",
  "RC circuits",
  3,
  "Exponential decay",
  (a, b) => [
    `A 1 μF capacitor initially at ${b} V discharges through ${a} kΩ. Find voltage after 1 ms.`,
    `Use the initial voltage times a decay factor`,
    `Use a charging curve from zero`,
    `With no source the final voltage is zero. The time constant is RC.`,
    [
      [
        `Time constant?`,
        a,
        1000 * a,
        `A kilohm times a microfarad gives a millisecond.`,
        `ms`,
      ],
      [
        `Remaining voltage?`,
        b * Math.exp(-1 / a),
        b * (1 - Math.exp(-1 / a)),
        `Use the ratio of elapsed time to RC in the exponent.`,
        `V`,
      ],
    ],
  ],
  "circuit",
);
StepUp.practice.register(
  "inductive",
  "Initial inductor slope",
  "Circuits I",
  "RL circuits",
  2,
  "Differential equations",
  (a, b) => [
    `An initially unenergized ${a} H inductor in series with 1 Ω is switched to ${b} V DC. Find initial current slope.`,
    `Use continuity of inductor current`,
    `Assume the final current flows immediately`,
    `Finite voltage cannot jump inductor current. Initially the resistor drop is zero.`,
    [
      [
        `Initial inductor voltage?`,
        b,
        0,
        `All source voltage appears across the coil.`,
        `V`,
      ],
      [`Initial slope?`, b / a, a * b, `Divide voltage by inductance.`, `A/s`],
    ],
  ],
);
StepUp.practice.register(
  "impedance",
  "Series impedance",
  "Circuits II",
  "Impedance",
  2,
  "Complex numbers",
  (a, b) => [
    `A series load has resistance ${a} Ω and inductive reactance ${b} Ω. Find current magnitude at 12 V RMS.`,
    `Add impedances as perpendicular components`,
    `Add resistance and reactance as real numbers`,
    `Resistance and inductive reactance lie on orthogonal axes.`,
    [
      [
        `Impedance magnitude?`,
        Math.hypot(a, b),
        a + b,
        `Use the modulus of R+jX.`,
        `Ω`,
      ],
      [
        `RMS current?`,
        12 / Math.hypot(a, b),
        12 / (a + b),
        `Divide RMS voltage by impedance magnitude.`,
        `A`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "resonance",
  "Series resonance",
  "Circuits II",
  "RLC circuits",
  2,
  "Reactance",
  (a, b) => [
    `A series RLC has L=${a} H and C=1/${b} F. Find resonant angular frequency.`,
    `Cancel inductive and capacitive reactances`,
    `Set resistance equal to inductive reactance`,
    `Series resonance requires ωL=1/(ωC).`,
    [
      [
        `Product LC?`,
        a / b,
        a * b,
        `Multiply inductance by capacitance.`,
        `s²`,
      ],
      [
        `Positive angular frequency?`,
        Math.sqrt(b / a),
        b / a,
        `Take the reciprocal square root.`,
        `rad/s`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "diode",
  "Diode load line",
  "Electronics I",
  "Diodes",
  2,
  "Kirchhoff laws",
  (a, b) => [
    `A forward diode with fixed 0.7 V drop and ${a} kΩ resistor are in series across ${b} V. Find current.`,
    `Subtract the forward drop before dividing`,
    `Treat the forward drop as a resistance`,
    `Check that the applied voltage exceeds the model threshold.`,
    [
      [
        `Resistor voltage?`,
        b - 0.7,
        b + 0.7,
        `The two drops sum to the supply.`,
        `V`,
      ],
      [
        `Branch current?`,
        (b - 0.7) / a,
        b / a,
        `Use the remaining voltage across the resistor.`,
        `mA`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "saturation",
  "MOSFET saturation",
  "Electronics I",
  "MOSFET bias",
  4,
  "Inequalities",
  (a, b) => [
    `NMOS with threshold 1 V, VGS=${a} V, VDS=${b} V. k=2 mA/V², saturation current k(VGS−VT)²/2. Ignore channel modulation. Find ID.`,
    `Check the saturation boundary before applying the square law`,
    `Use the triode expression at every positive VDS`,
    `Strong inversion requires positive overdrive. Saturation requires VDS at least the overdrive.`,
    [
      [`Overdrive?`, a - 1, a, `Subtract the threshold.`, `V`],
      [
        `Margin VDS minus overdrive?`,
        b - a + 1,
        b - a,
        `A positive margin selects saturation.`,
        `V`,
      ],
      [
        `Drain current?`,
        (a - 1) ** 2,
        2 * (a - 1) ** 2,
        `Square the overdrive and apply k/2.`,
        `mA`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "inverter",
  "Inverting amplifiers",
  "Electronics II",
  "Operational amplifiers",
  2,
  "Feedback",
  (a, b) => [
    `Ideal inverting amplifier with input resistor ${a} kΩ and feedback ${b} kΩ. Noninverting input grounded. Linear operation. Output for 1 V input?`,
    `Balance resistor currents at virtual ground`,
    `Use noninverting gain 1+Rf/Rin`,
    `Negative feedback maintains nearly zero differential voltage without input current.`,
    [
      [
        `Input resistor current toward summing node?`,
        1 / a,
        1 / b,
        `Divide the input voltage by input resistance.`,
        `mA`,
      ],
      [
        `Output?`,
        -b / a,
        b / a,
        `The feedback current flows from zero toward a negative potential.`,
        `V`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "overlap",
  "Pulse convolution",
  "Signals and Systems",
  "Convolution",
  3,
  "Intervals",
  (a, b) => [
    `Convolve indicators of [0,${a}] and [0,${b}]. Evaluate at t=${b + 1}.`,
    `Intersect the first support with the reflected shifted second`,
    `Multiply both signals pointwise at t`,
    `For unit rectangles the convolution equals the length of the overlap in integration time.`,
    [
      [
        `Lower endpoint of the overlap?`,
        1,
        0,
        `Take the larger of zero and t−${b}.`,
      ],
      [
        `Convolution value?`,
        a - 1,
        a,
        `The upper endpoint is ${a}. Subtract the lower endpoint.`,
      ],
    ],
  ],
  "overlap",
);
StepUp.practice.register(
  "harmonics",
  "Fourier mean power",
  "Signals and Systems",
  "Fourier series",
  3,
  "Orthogonality",
  (a, b) => [
    `Find mean power (average squared signal) over one 2π period of ${a} cos t + ${b} sin 2t.`,
    `Average the square using orthogonality`,
    `Square the average signal`,
    `Distinct harmonics have zero average product over a common period.`,
    [
      [
        `Average cross term in the square?`,
        0,
        2 * a * b,
        `Integration cancels the alternating cross term.`,
      ],
      [
        `Mean power?`,
        (a * a + b * b) / 2,
        (a + b) ** 2 / 2,
        `Each unit sinusoid contributes mean square one half.`,
      ],
    ],
  ],
  "fourier",
);
StepUp.practice.register(
  "alias",
  "Sampling and aliasing",
  "Signals and Systems",
  "Sampling",
  2,
  "Frequency folding",
  (a, b) => [
    `A ${b} Hz cosine is sampled at ${b + a} Hz. Find the nonnegative baseband alias.`,
    `Fold about half the sampling rate`,
    `Use the original frequency without checking Nyquist`,
    `Frequencies differing by a sampling-rate multiple have equal samples. Cosine is even.`,
    [
      [`Nyquist frequency?`, (b + a) / 2, b + a, `Halve the rate.`, `Hz`],
      [
        `Observed frequency?`,
        a,
        b,
        `Subtract the tone from the sampling rate to get the mirror below Nyquist.`,
        `Hz`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "adder",
  "Adder width",
  "Digital Logic",
  "Combinational logic",
  2,
  "Binary arithmetic",
  (a, b) => [
    `An unsigned ${a}-bit value and a ${b}-bit value are added. Minimum output bits to guarantee no overflow?`,
    `Bound the largest possible sum`,
    `Keep only the larger input width`,
    `An unsigned n-bit word reaches 2ⁿ−1.`,
    [
      [
        `Maximum sum?`,
        2 ** a + 2 ** b - 2,
        2 ** (a + b) - 1,
        `Add both maxima.`,
      ],
      [
        `Required width?`,
        b + 1,
        b,
        `The maximum reaches 2^${b} but stays below 2^${b + 1}.`,
        `bits`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "counter",
  "Modulo counters",
  "Digital Logic",
  "Counters",
  2,
  "Modular arithmetic",
  (a, b) => [
    `A modulo-${b} counter starts at ${a} and advances ${2 * b - 1} times. Find its final state.`,
    `Reduce the accumulated count modulo ${b}`,
    `Saturate at the maximum state`,
    `After each complete cycle the state repeats.`,
    [
      [
        `Unwrapped count?`,
        a + 2 * b - 1,
        2 * b - 1,
        `Include the initial offset.`,
      ],
      [`State?`, a - 1, a, `Remove two full cycles.`],
    ],
  ],
);
StepUp.practice.register(
  "closed-loop",
  "Closed-loop poles",
  "Control Systems",
  "Transfer functions",
  3,
  "Feedback",
  (a, b) => [
    `G(s)=${b}/(s+${a}) under unity negative feedback. Find the closed-loop pole.`,
    `Use G/(1+G)`,
    `Use the positive-feedback denominator`,
    `The error signal subtracts output. Clear the open-loop denominator once.`,
    [
      [
        `Constant in the monic closed-loop denominator?`,
        a + b,
        a - b,
        `The numerator adds to s+${a}.`,
      ],
      [`Pole?`, -(a + b), a + b, `Set the denominator to zero.`, `s⁻¹`],
    ],
  ],
);
StepUp.practice.register(
  "routh",
  "Routh stability",
  "Control Systems",
  "Stability",
  5,
  "Polynomial roots",
  (a, b) => [
    `Find the supremum of positive K for strict stability of s³+${a}s²+${b}s+K.`,
    `Test the cubic Routh column`,
    `Require positive coefficients alone`,
    `For a monic cubic with coefficients A,B,C positive, the remaining condition is AB>C.`,
    [
      [
        `Second entry of the first column?`,
        a,
        b,
        `The s² row begins with the quadratic coefficient.`,
      ],
      [
        `s¹ row first entry at K=1?`,
        b - 1 / a,
        b + 1 / a,
        `Eliminate the leading term to get (AB−K)/A.`,
      ],
      [
        `Supremum of stable K?`,
        a * b,
        a + b,
        `Set the entry to zero. Equality itself is excluded.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "gain",
  "Bode magnitude",
  "Control Systems",
  "Bode plots",
  3,
  "Complex modulus",
  (a, b) => [
    `H(s)=${a}/(s+${a}). Find gain in dB at ω=${b} rad/s.`,
    `Use 20 log₁₀ of the amplitude ratio`,
    `Use 10 log₁₀ directly on amplitude`,
    `At jω, sum the squared real and imaginary denominator parts.`,
    [
      [
        `Amplitude ratio?`,
        a / Math.hypot(a, b),
        a / (a + b),
        `Divide numerator by the complex modulus.`,
      ],
      [
        `Gain?`,
        20 * Math.log10(a / Math.hypot(a, b)),
        10 * Math.log10(a / Math.hypot(a, b)),
        `A squared amplitude ratio uses ten times its base-ten logarithm.`,
        `dB`,
      ],
    ],
  ],
  "bode",
);
StepUp.practice.register(
  "wye",
  "Three-phase power",
  "Power Systems",
  "Three-phase systems",
  2,
  "Phasors",
  (a, b) => [
    `Balanced wye load with phase voltage ${b} V RMS and phase current ${a} A RMS at unity power factor. Total real power?`,
    `Sum three phase powers`,
    `Use the line-voltage formula with phase voltage`,
    `Each phase consumes VI cos φ with cos φ=1.`,
    [
      [
        `Single-phase power?`,
        a * b,
        (a * b) / 2,
        `RMS quantities already account for sinusoidal averaging.`,
        `W`,
      ],
      [
        `Total?`,
        3 * a * b,
        Math.sqrt(3) * a * b,
        `Add the three equal contributions.`,
        `W`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "per-unit",
  "Per-unit impedance",
  "Power Systems",
  "Per-unit analysis",
  2,
  "Unit conversion",
  (a, b) => [
    `On a single-phase base of ${b} kV and ${a} MVA, express 2 Ω in per unit.`,
    `Compute base impedance V²/S`,
    `Use S/V² as impedance`,
    `The kilo prefix is squared and cancels mega.`,
    [
      [
        `Base impedance?`,
        (b * b) / a,
        b / a,
        `Divide squared base voltage by apparent power.`,
        `Ω`,
      ],
      [
        `Per-unit impedance?`,
        (2 * a) / (b * b),
        (2 * b * b) / a,
        `Divide actual impedance by the base.`,
        `pu`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "sidebands",
  "Modulation sidebands",
  "Communication Systems",
  "Modulation",
  2,
  "Trigonometry",
  (a, b) => [
    `Multiply cos(2π·${a}t) by cos(2π·${b}t). Find the upper frequency in Hz.`,
    `Use product-to-sum`,
    `Multiply the frequencies`,
    `A product of cosines gives half the sum of two cosines at difference and sum frequencies.`,
    [
      [`Lower frequency?`, b - a, a, `Subtract the smaller frequency.`, `Hz`],
      [`Upper frequency?`, a + b, a * b, `Add the frequencies.`, `Hz`],
    ],
  ],
);
StepUp.practice.register(
  "capacity",
  "Channel capacity",
  "Communication Systems",
  "Digital communications",
  3,
  "Logarithms",
  (a, b) => [
    `An ideal AWGN channel has bandwidth ${a} Hz and linear SNR ${b}. Find capacity.`,
    `Use Shannon’s logarithmic relation`,
    `Scale bandwidth directly by SNR`,
    `Ideal coding gives C=B log₂(1+S/N) for linear power ratios.`,
    [
      [
        `Spectral efficiency?`,
        Math.log2(1 + b),
        Math.log2(b),
        `Add one before taking the base-two logarithm.`,
        `bit/s/Hz`,
      ],
      [
        `Capacity?`,
        a * Math.log2(1 + b),
        a * b,
        `Multiply efficiency by bandwidth.`,
        `bit/s`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "flux",
  "Line-charge fields",
  "Electromagnetics",
  "Electrostatics",
  3,
  "Gauss law",
  (a, b) => [
    `An infinite line has λ/(2πε₀)=${b} V. Find radial electric field at radius ${a} m in vacuum.`,
    `Use a coaxial Gaussian cylinder`,
    `Use inverse-square point-charge decay`,
    `Cylindrical symmetry gives flux through the curved wall alone.`,
    [
      [
        `Curved area for 1 m length?`,
        2 * Math.PI * a,
        4 * Math.PI * a * a,
        `Multiply circumference by length.`,
        `m²`,
      ],
      [
        `Outward field?`,
        b / a,
        b / (a * a),
        `Divide the enclosed charge per permittivity by curved area.`,
        `V/m`,
      ],
    ],
  ],
  "electric",
);
StepUp.practice.register(
  "propagation",
  "Waves in dielectrics",
  "Electromagnetics",
  "Plane waves",
  2,
  "Wave speed",
  (a, b) => [
    `A lossless nonmagnetic medium has relative permittivity ${a * a}. Find wavelength at ${b} MHz using c=300 Mm/s.`,
    `Reduce wave speed by the refractive index`,
    `Keep vacuum speed in the medium`,
    `For relative permeability one, n is the square root of relative permittivity.`,
    [
      [`Index?`, a, a * a, `Take the positive root.`],
      [
        `Wavelength?`,
        300 / (a * b),
        300 / b,
        `Divide medium speed by frequency.`,
        `m`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "trajectory",
  "Projectile apex",
  "Physics I: Mechanics",
  "Kinematics",
  2,
  "Kinematics",
  (a, b) => [
    `Launch upward at ${b} m/s from height ${a} m. With g=10 m/s² and no drag find peak height.`,
    `Set vertical velocity to zero at the peak`,
    `Set acceleration to zero at the peak`,
    `Constant downward acceleration changes the velocity sign at the apex.`,
    [
      [`Time to peak?`, b / 10, (2 * b) / 10, `Solve v₀−gt=0.`, `s`],
      [
        `Peak above ground?`,
        a + (b * b) / 20,
        (b * b) / 20,
        `Add the launch height to the rise v₀²/(2g).`,
        `m`,
      ],
    ],
  ],
  "apex",
);
StepUp.practice.register(
  "collision",
  "Inelastic collisions",
  "Physics I: Mechanics",
  "Momentum",
  3,
  "Momentum",
  (a, b) => [
    `A ${a} kg cart at ${b} m/s sticks to a stationary 1 kg cart with no external impulse. Energy lost?`,
    `Conserve momentum then compare kinetic energies`,
    `Conserve kinetic energy in a sticking collision`,
    `A common final velocity follows from total momentum divided by total mass.`,
    [
      [
        `Final speed?`,
        (a * b) / (a + 1),
        b,
        `The initially stationary mass also moves.`,
        `m/s`,
      ],
      [
        `Lost energy?`,
        (a * b * b) / (2 * (a + 1)),
        (a * b * b) / 2,
        `Subtract the kinetic energy of the combined mass from the initial energy.`,
        `J`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "torque",
  "Torque and rotation",
  "Physics I: Mechanics",
  "Rotation",
  2,
  "Cross products",
  (a, b) => [
    `A perpendicular ${b} N force at radius ${a} m turns a wheel of inertia 2 kg·m². Find angular acceleration.`,
    `Divide torque by rotational inertia`,
    `Divide force by rotational inertia directly`,
    `The perpendicular moment arm converts force to torque.`,
    [
      [`Torque magnitude?`, a * b, b / a, `Multiply by the lever arm.`, `N·m`],
      [`Angular acceleration?`, (a * b) / 2, b / 2, `Use τ=Iα.`, `rad/s²`],
    ],
  ],
);
StepUp.practice.register(
  "lagrange",
  "Euler–Lagrange equation",
  "Classical Mechanics",
  "Lagrangian mechanics",
  4,
  "Partial derivatives",
  (a, b) => [
    `L=${a}v²/2−${b}q²/2 with v=q′. Find q″ at q=1.`,
    `Apply Euler–Lagrange to q`,
    `Equate kinetic and potential energies at every instant`,
    `Differentiate generalized momentum in time and equate to ∂L/∂q.`,
    [
      [
        `Coefficient of v in momentum?`,
        a,
        a / 2,
        `Differentiate the squared velocity.`,
      ],
      [
        `Generalized force at q=1?`,
        -b,
        b,
        `Differentiate the negative potential term.`,
      ],
      [`Acceleration?`, -b / a, b / a, `Divide force by generalized mass.`],
    ],
  ],
);
StepUp.practice.register(
  "stored",
  "Capacitor energy",
  "Physics II: Electricity and Magnetism",
  "Capacitance",
  2,
  "Capacitors",
  (a, b) => [
    `A ${a} μF capacitor charges from 0 to ${b} V. Find stored energy.`,
    `Integrate voltage over charge`,
    `Use final voltage for every increment of charge`,
    `For a linear capacitor voltage grows from zero to its final value.`,
    [
      [`Final charge?`, a * b, b / a, `Use Q=CV.`, `μC`],
      [
        `Energy?`,
        (a * b * b) / 2,
        a * b * b,
        `Multiply total charge by average voltage.`,
        `μJ`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "induction",
  "Faraday’s law",
  "Physics II: Electricity and Magnetism",
  "Induction",
  3,
  "Magnetic flux",
  (a, b) => [
    `A ${b}-turn coil of area ${a} m² faces a normal field rising uniformly from zero to 3 T in 2 s. EMF magnitude?`,
    `Use rate of change of flux linkage`,
    `Use final flux alone`,
    `Faraday’s law uses the time derivative and the turn count.`,
    [
      [
        `Flux change per turn?`,
        3 * a,
        3,
        `Multiply field change by area.`,
        `Wb`,
      ],
      [
        `EMF magnitude?`,
        1.5 * a * b,
        3 * a * b,
        `Multiply by turns and divide by elapsed time.`,
        `V`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "carnot",
  "Carnot work",
  "Thermodynamics",
  "Cycles",
  3,
  "Absolute temperature",
  (a, b) => [
    `A reversible engine runs between ${a * 100} K and ${b * 100} K and absorbs 100 J. Maximum work?`,
    `Use the Carnot bound`,
    `Use the cold-to-hot ratio as efficiency`,
    `Reversibility balances heat divided by absolute temperature across the reservoirs.`,
    [
      [
        `Rejected heat magnitude?`,
        (100 * a) / b,
        (100 * b) / a,
        `Use Qc/Qh=Tc/Th.`,
        `J`,
      ],
      [
        `Work?`,
        100 * (1 - a / b),
        (100 * a) / b,
        `Energy conservation gives heat in minus heat out.`,
        `J`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "entropy",
  "Isothermal entropy",
  "Thermodynamics",
  "Entropy",
  2,
  "Logarithms",
  (a, b) => [
    `An ideal gas expands isothermally to ${a} times its initial volume with nR=${b} J/K. Find gas entropy change.`,
    `Integrate nR dV/V`,
    `Set entropy change to zero because temperature is fixed`,
    `Entropy depends on volume as well as temperature. Use a reversible path between the states.`,
    [
      [
        `Natural logarithm of volume ratio?`,
        Math.log(a),
        a,
        `The ratio is dimensionless.`,
      ],
      [
        `Entropy change?`,
        b * Math.log(a),
        b * (a - 1),
        `Scale the logarithm by nR.`,
        `J/K`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "interference",
  "Double-slit interference",
  "Physics III: Waves and Optics",
  "Interference",
  2,
  "Geometry",
  (a, b) => [
    `Double slit separation ${a} mm, screen ${b} m away, wavelength 500 nm. Find paraxial fringe spacing in mm.`,
    `Use small-angle spacing λL/d`,
    `Scale spacing directly with slit separation`,
    `Neighboring bright fringes differ in path by one wavelength.`,
    [
      [
        `Approximate angular separation?`,
        0.5 / a,
        0.5 * a,
        `Divide wavelength by slit separation and convert to milliradians.`,
        `mrad`,
      ],
      [
        `Spacing?`,
        (0.5 * b) / a,
        0.5 / a,
        `One milliradian over one meter spans about one millimeter.`,
        `mm`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "lens",
  "Thin lenses",
  "Physics III: Waves and Optics",
  "Geometric optics",
  3,
  "Reciprocals",
  (a, b) => [
    `A converging lens of focal length ${a} cm views an object ${b} cm away. Find image distance.`,
    `Subtract reciprocal object distance from reciprocal focal length`,
    `Subtract distances directly`,
    `Use the thin lens equation with a positive real object distance beyond the focus.`,
    [
      [
        `Reciprocal image distance?`,
        1 / a - 1 / b,
        1 / a + 1 / b,
        `Move the object term across the equals sign.`,
        `cm⁻¹`,
      ],
      [
        `Image distance?`,
        (a * b) / (b - a),
        b - a,
        `Invert the positive result for a real image.`,
        `cm`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "wavefunction",
  "Wavefunction normalization",
  "Quantum Mechanics",
  "Wavefunctions",
  3,
  "Normalization",
  (a, b) => [
    `With x in meters on [0,${b}] let ψ=A sin(${a}πx/${b}), A positive, zero elsewhere. Find probability density at x=${b}/(${2 * a}).`,
    `Normalize the squared amplitude`,
    `Normalize the amplitude integral`,
    `Integer half-waves give mean sine squared one half. Density is the square of the normalized magnitude.`,
    [
      [
        `Normalization A?`,
        Math.sqrt(2 / b),
        2 / b,
        `Require A²·${b}/2=1.`,
        `m⁻¹ᐟ²`,
      ],
      [
        `Density at the specified point for lengths in meters?`,
        2 / b,
        Math.sqrt(2 / b),
        `The phase there is π/2, so square A.`,
        `m⁻¹`,
      ],
    ],
  ],
  "quantum",
);
StepUp.practice.register(
  "expectation",
  "Energy expectation",
  "Quantum Mechanics",
  "Operators",
  3,
  "Probability",
  (a, b) => [
    `Normalized state has amplitudes proportional to ${a} and ${b} in orthogonal energy states of 1 and 3 eV. Mean energy?`,
    `Weight energies by normalized squared amplitudes`,
    `Weight energies by raw coefficients`,
    `Orthogonal measurement outcomes have probabilities proportional to squared magnitudes.`,
    [
      [
        `Probability of 3 eV?`,
        (b * b) / (a * a + b * b),
        b / (a + b),
        `Divide the second squared magnitude by their sum.`,
      ],
      [
        `Expected energy?`,
        (a * a + 3 * b * b) / (a * a + b * b),
        2,
        `Sum energy times probability.`,
        `eV`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "zero",
  "Inverse response from a right-half-plane zero",
  "Control Systems",
  "Transfer functions",
  5,
  "Laplace transforms",
  (a, b) => [
    `A causal system at rest has H(s)=(${a}−s)/(s+${b})². For a unit step at t=0, find the first positive time when the output reaches a local minimum. Time is in seconds.`,
    "Find a negative-to-positive zero crossing of the impulse response",
    "Set the step response itself to zero to find a turning point",
    "For zero initial conditions the derivative of a unit-step response is the impulse response. A positive real zero can reverse the initial direction.",
    [
      [
        "Real coordinate of the finite zero?",
        a,
        -a,
        "Set the numerator to zero. The repeated pole lies on the negative real axis.",
        "s⁻¹",
      ],
      [
        "Coefficient of 1/(s+b)² when b is the positive pole magnitude?",
        a + b,
        a - b,
        `Write the numerator as −(s+${b})+(${a}+${b}).`,
        "s⁻¹",
      ],
      [
        "Initial step-response slope?",
        -1,
        1,
        `The impulse response is exp(−${b}t)·(−1+${a + b}t). Evaluate at zero.`,
        "s⁻¹",
      ],
      [
        "Time of the minimum?",
        1 / (a + b),
        1 / b,
        "The exponential stays positive. The linear factor changes sign exactly once from negative to positive.",
        "s",
      ],
    ],
  ],
  "zero",
);
