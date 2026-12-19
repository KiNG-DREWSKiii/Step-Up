// Use the same lesson registry and probe format as the core sequences.
(({ add }, { checks, variants, needs, paths }) => {
  function lesson(
    id,
    title,
    skill,
    prior,
    notice,
    formula,
    why,
    condition,
    example,
    steps,
    warning,
    connections,
    first,
    second,
  ) {
    add(
      id,
      title,
      skill,
      notice,
      formula,
      why,
      condition,
      example,
      steps,
      warning,
      connections,
    );
    checks[id] = first;
    variants[id] = second;
    needs[id] = prior;
  }
  lesson(
    "notation",
    "Read indices, sums and products",
    "blocks",
    "balance",
    "An index is a temporary name that walks through a list. The lower and upper bounds tell you where to start and stop.",
    "Σᵢ₌₁ⁿ aᵢ = a₁+…+aₙ, Πᵢ₌₁ⁿ aᵢ = a₁⋯aₙ",
    "Adding sizes counts disjoint items. Multiplying sizes counts tuples, since each earlier choice can be extended by every next choice. Changing the dummy letter consistently leaves the result unchanged.",
    "Finite inclusive integer bounds. The product rule here assumes all combinations are allowed.",
    "For i from 1 to 3 let aᵢ=i+1. Compare labels across bins with ways to take one per bin.",
    [
      "Substitute each index to get 2,3,4.",
      "The sum is 9 physical labels.",
      "The product is 24 selections, exceeding the sum by 15.",
    ],
    "A subscript selects an entry. A superscript usually raises it to a power.",
    "Loss functions sum errors while sequential choices can multiply counts.",
    ["Sum 2i for i=1 through 3.", 12, "Expand all three terms."],
    ["Multiply i+1 for i from 2 through 4.", 60, "The first factor is three."],
  );
  lesson(
    "sets",
    "Read membership, unions and intersections",
    "union",
    "notation",
    "A set records which objects qualify. Repetition and listing order do not change membership.",
    "x∈A∩B ⇔ x∈A and x∈B",
    "In a union A∪B an item may belong to either set or both. Adding finite sizes counts common elements twice, so subtract the intersection size once. A⊆B means every element of A belongs to B.",
    "Use distinct elements and finite sets for this counting rule.",
    "Let A={1,2,3} and B={2,3,4,5}. Count the union.",
    [
      "Common elements 2 and 3 form the intersection.",
      "Separate sizes add to 7.",
      "Remove the duplicate count of 2 for a union size of 5.",
    ],
    "Membership concerns an element. Inclusion compares whole sets.",
    "Probability uses the same overlap correction for events.",
    [
      "Sizes 5 and 6 with overlap 3. Union size?",
      8,
      "Subtract the double count.",
    ],
    [
      "Sizes 6 and 8 with union size 10. Intersection size?",
      4,
      "Rearrange the counting rule.",
    ],
  );
  lesson(
    "logic",
    "Read quantifiers and justify implications",
    "implication",
    "sets",
    "A universal statement must survive every allowed input. One witness can establish an existential claim or refute a universal one.",
    "¬(∀x P(x)) ⇔ ∃x ¬P(x)",
    "For P⇒Q, P is sufficient for Q and Q is necessary for P. A counterexample satisfies P∧¬Q. Equivalently prove ¬Q⇒¬P. A biconditional needs both implications. Contradiction assumes the negation and derives an impossibility.",
    "Fix a domain. Keep the order of quantifiers. A false premise makes the implication true in classical logic.",
    "Among 1 through 6, test whether every number below 5 is even.",
    [
      "Restrict to the four true premises 1,2,3,4.",
      "Only 2 and 4 satisfy the conclusion.",
      "The two witnesses 1 and 3 each refute the universal claim.",
    ],
    "The converse does not follow automatically. Inclusive OR, written ∨, permits both statements to hold.",
    "Loop correctness requires a claim valid for every reachable state.",
    [
      "From 1 through 5 how many witnesses refute x≤3 ⇒ x is odd?",
      1,
      "Restrict to the first three.",
    ],
    [
      "How many directions must a proof of P ⇔ Q establish?",
      2,
      "Read the double arrow as two implications.",
    ],
  );
  lesson(
    "order",
    "Manipulate inequalities without losing solutions",
    "implication",
    "balance logic",
    "An inequality compares positions on a number line. Reflection reverses their order.",
    "a < b ⇒ ca > cb for c < 0",
    "The gap b−a is positive. Multiply by −c, which is positive, to obtain ca−cb > 0. When a multiplier has unknown sign, split the domain and exclude zeros before dividing.",
    "For real numbers distinguish strict from inclusive endpoints. Never clear a variable denominator without checking its sign.",
    "Solve (x−2)/(x+1) ≤ 0 and count integer solutions.",
    [
      "Mark −1 as excluded and 2 as an allowed zero.",
      "On the three open intervals the signs are positive, negative and positive.",
      "Keep (−1,2]. Its integers are 0,1,2, giving three solutions.",
    ],
    "Multiplying by x+1 without a case split can create a wrong half-line.",
    "Feasible designs and probability bounds depend on correct endpoints.",
    [
      "Smallest integer satisfying −2x < −6?",
      4,
      "Reverse the inequality when dividing.",
    ],
    [
      "How many integers satisfy −1 < x ≤ 4?",
      5,
      "Include the right endpoint only.",
    ],
  );
  lesson(
    "inverse",
    "Reverse a function on a chosen branch",
    "bounds",
    "bounds order",
    "An inverse must undo a rule and return one input. Two possible originals make recovery ambiguous.",
    "f⁻¹(f(x)) = x on the selected domain",
    "A one-to-one function has a unique preimage for each value in its range. Solve y=f(x) for x, enforcing the original restrictions. The range becomes the domain of the inverse.",
    "Restrict the square function to one side of its vertex. Only invert outputs actually attained.",
    "Invert f(x)=(x−2)² on x≥2 and recover the input for output 25.",
    [
      "Taking roots gives the distance from 2, namely √y.",
      "The domain chooses the positive displacement, so x=2+√y.",
      "For y=25 recover x=7 and check (7−2)²=25.",
    ],
    "The superscript −1 on a function usually denotes inversion, not reciprocal value.",
    "An inverse calibration turns a reading into an estimated physical input.",
    [
      "With the same rule on x≤2, recover x for output 16.",
      -2,
      "Take the left branch.",
    ],
    ["Invert 3x−2 for output 10.", 4, "Reverse subtraction then scaling."],
  );
  lesson(
    "arc",
    "Choose an inverse trigonometric branch",
    "trig-sub",
    "circle inverse",
    "A periodic wave visits a height repeatedly. A principal inverse chooses just one angle for each admissible value.",
    "arcsin y ∈ [−π/2,π/2], arccos y ∈ [0,π]",
    "Sine increases on its selected interval, while cosine decreases on its own. For tangent restrict to the open interval between −π/2 and π/2. Fold or shift the angle to a representative with the same function value.",
    "Real sine and cosine inverses require inputs from −1 to 1. The tangent inverse accepts every finite real input.",
    "Evaluate arcsin(sin(5π/6)) as a multiple of π.",
    [
      "The original angle lies outside the principal interval.",
      "Its reflection across π/2 has the same sine, namely 1/2.",
      "The selected angle is π/6, not 5π/6.",
    ],
    "A radical √(cos²θ) becomes an absolute value before a branch fixes the sign.",
    "Trig substitution and phase recovery both need branch information.",
    [
      "Give arccos(cos 240°) in degrees.",
      120,
      "Reflect to the interval from zero to 180 degrees.",
    ],
    [
      "Give arctan(tan 135°) in degrees.",
      -45,
      "Use the tangent period of 180 degrees.",
    ],
  );
  lesson(
    "infinity",
    "Distinguish one-sided infinite limits",
    "removable",
    "order limit",
    "A denominator can shrink to zero with different signs on opposite sides. Look at each side before combining limits.",
    "lim x→a⁺ 1/(x−a) = +∞",
    "For any threshold M>0, choosing 0<x−a<1/M forces the reciprocal above M. From the other side the reciprocal is negative with unbounded magnitude.",
    "Infinity describes unbounded behavior. A common factor can instead leave a finite hole. Check cancellation before inferring a pole.",
    "Study 2/(x−3) near 3. How close on the right guarantees a value above 100?",
    [
      "For x<3 the quotient is negative. From the right it is positive.",
      "Solve 2/(x−3)>100 with positive denominator.",
      "Any positive offset below 0.02 works. Opposite signs prevent a common two-sided limit.",
    ],
    "Substituting zero in the denominator is not a limit calculation.",
    "A near-singular model can strongly amplify input noise.",
    ["Evaluate 2/(x−3) at x=2.9.", -20, "Check the sign of the offset."],
    [
      "What is the right-side threshold M at offset 0.01 for 2/(x−3)?",
      200,
      "Divide by the stated positive offset.",
    ],
  );
  lesson(
    "implicit",
    "Differentiate a constraint",
    "chain",
    "chain circle",
    "A curve can constrain two quantities without explicitly giving one as a function of the other.",
    "F(x,y)=0 ⇒ y′=−Fₓ/Fᵧ",
    "Along a differentiable branch the total derivative of F vanishes. Each y term needs the chain rule. Solve Fₓ+Fᵧy′=0 only after identifying the coefficient of y′.",
    "Continuous first partials and Fᵧ≠0 ensure a local differentiable graph. If it vanishes investigate vertical tangents or singularities separately.",
    "Find the tangent to x²+y²=25 at (3,4).",
    [
      "Differentiate to get 2x+2yy′=0.",
      "Here 2y=8, so y′=−3/4.",
      "The tangent is y−4=−3(x−3)/4. Its direction is perpendicular to the radius.",
    ],
    "Dropping y′ from the derivative of y² treats y as the independent variable.",
    "Implicit constraints appear in linkages and level curves.",
    ["On x²+y²=5 at (2,1), find y′.", -2, "Use the negative coordinate ratio."],
    [
      "For xy=12 at (2,6), find y′.",
      -3,
      "Differentiate the product before solving.",
    ],
  );
  lesson(
    "optimum",
    "Optimize a constrained design",
    "optimize",
    "order tangent",
    "A constraint turns a two-variable design into a one-variable problem. Limits of feasibility matter as much as stationary points.",
    "A(w)=w(B−2cw) when parallel unit cost is 1",
    "Spending 2cw on the two widths leaves length B−2cw in consistent units. The derivative B−4cw changes from positive to negative. Equivalently maximize the product of two nonnegative spending shares with fixed sum.",
    "B,c positive. The fourth side needs no fence. Compare both limiting zero-area designs.",
    "With 48 credits, width cost 3 per metre and length cost 1, maximize area.",
    [
      "Length is 48−6w, so 0≤w≤8 in metres.",
      "Set 48−12w=0 to obtain 4 m. Curvature is negative.",
      "The length is 24 m and the maximum area 96 m². Each spending share is 24 credits.",
    ],
    "A stationary point alone does not guarantee a maximum.",
    "Cost allocation changes optimal aspect ratios.",
    [
      "Budget 80, width cost 5 and length cost 1. Optimal width in metres?",
      4,
      "Split spending equally between the two groups.",
    ],
    [
      "With fixed perimeter 20 m what is the largest rectangular area in m²?",
      25,
      "Use the bound from completing a square.",
    ],
  );
  lesson(
    "comparison",
    "Choose a series comparison",
    "tail",
    "geometric limit order",
    "Large-index behavior determines convergence. Finite initial terms cannot rescue a divergent tail.",
    "aₙ/bₙ → L with 0<L<∞ ⇒ same convergence",
    "For positive tails the ratio eventually lies between L/2 and 2L. This gives upper and lower bounds by constant multiples. A one-sided bound alone proves convergence from above or divergence from below.",
    "Require eventual nonnegativity and positive comparison terms. A zero or infinite ratio does not give the two-way result.",
    "Test Σ(3n+1)/(n³+2) from n=1 onward.",
    [
      "Leading powers suggest comparison with 1/n².",
      "The ratio is (3n³+n²)/(n³+2), tending to 3.",
      "The comparison sum converges by the integral test, hence so does this series.",
    ],
    "Having terms approach zero is necessary but insufficient.",
    "Bounds control total error across repeated numerical refinements.",
    [
      "Limit comparison constant for (5n+2)/n³ against 1/n²?",
      5,
      "Cancel the highest powers.",
    ],
    [
      "What power p matches the decay of n²/(n⁵+1) as 1/nᵖ?",
      3,
      "Subtract polynomial degrees.",
    ],
  );
  lesson(
    "ratioTest",
    "Distinguish ratio and root tests",
    "endpoints",
    "comparison powers",
    "A factorial often simplifies between adjacent terms. An nth power often simplifies after taking an nth root.",
    "L = lim ∣aₙ₊₁/aₙ∣ or lim ∣aₙ∣^(1/n)",
    "If L<1 choose q strictly between L and 1. Eventually the ratio or root bound gives a geometric upper bound on absolute terms. For L>1 terms fail to approach zero.",
    "Use existing limits, with eventually nonzero denominators for ratios. At L=1 choose a different test.",
    "Test Σ n²/3ⁿ and Σ (2n/(n+1))ⁿ.",
    [
      "For the first, the ratio is (1+1/n)²/3 and tends to 1/3.",
      "Its absolute sum converges. For the second take an nth root.",
      "The root tends to 2. The second series diverges.",
    ],
    "At limit one the test makes no decision, even for positive terms.",
    "Power series inherit geometric bounds strictly inside their radius.",
    ["Root limit for (4n/(n+2))ⁿ?", 4, "Remove the outer nth power."],
    [
      "Ratio limit of 1/n²?",
      1,
      "Divide consecutive terms before taking the limit.",
    ],
  );
  lesson(
    "endpoints",
    "Check absolute and conditional convergence",
    "endpoints",
    "ratioTest comparison",
    "The radius identifies an open interval. Its two endpoints become separate numerical series.",
    "Σ zⁿ/n, n≥1, with z=(x−c)/R",
    "For nonzero z the absolute ratio tends to its magnitude. At z=−1 alternating partial sums squeeze a common limit because 1/n decreases to zero. Absolute values give the divergent harmonic series. At z=1 there is no cancellation.",
    "R>0. At z=0 all terms vanish. The alternating remainder is bounded by the first omitted magnitude under the decreasing-to-zero hypothesis.",
    "Use c=4 and R=2. Sum all integer inputs where the series converges.",
    [
      "Absolute convergence holds for 2<x<6.",
      "At 2 the series converges conditionally. At 6 it diverges.",
      "The integers 2,3,4,5 sum to 14.",
    ],
    "An alternating sign alone does not imply convergence.",
    "A convergent expansion can still need many terms near its boundary.",
    [
      "Center 6, radius 3, same series. Largest included integer?",
      8,
      "Exclude the positive harmonic endpoint.",
    ],
    [
      "For the alternating harmonic series after 9 terms, the first omitted magnitude is 1 divided by what integer?",
      10,
      "Advance the index once.",
    ],
  );
  lesson(
    "remainderBound",
    "Certify a Taylor approximation",
    "taylor",
    "chain geometric",
    "A polynomial matches local derivatives. A derivative bound across the whole interval controls what the truncation misses.",
    "Error ≤ M ∣x−a∣ⁿ⁺¹/(n+1)!",
    "Taylor’s theorem expresses the remainder using the next derivative at an intermediate point. Replace its magnitude by an upper bound M. A smaller step reduces the bound by a power.",
    "Use a continuous derivative through order n+1 on the interval between center and target. A coefficient at the center alone need not bound it.",
    "Approximate exp(1/2) using degree two at zero. Use exp(t)≤2 on this interval.",
    [
      "The polynomial gives 1+1/2+1/8=13/8.",
      "The third derivative is exp(t), bounded by 2 since exp(1/2)<2.",
      "The absolute error is at most 2(1/2)³/6=1/24.",
    ],
    "An upper bound need not equal the actual error.",
    "Choose approximation order to meet an engineering tolerance.",
    [
      "For degree three, what factorial value divides the derivative bound?",
      24,
      "Use the next order.",
    ],
    [
      "For degree two and unchanged M, by what factor does the bound shrink when the step halves?",
      8,
      "Cube the step ratio.",
    ],
  );
  lesson(
    "sector",
    "Sweep a polar curve and trace a parameter",
    "sector",
    "circle primitive",
    "In polar coordinates a changing radius sweeps thin sectors. A parameter can also describe both Cartesian coordinates independently.",
    "A = ½∫r²dθ, dy/dx = (dy/dt)/(dx/dt)",
    "A narrow angular slice has area between the sectors from its smallest and largest radii. As slices shrink these sums coincide for continuous r. The tangent ratio follows by the chain rule.",
    "Use radians, nonnegative radius and no overlapping sweep for ordinary area. Require nonzero dx/dt for a finite slope ratio.",
    "For r=3θ on 0≤θ≤2 find swept area and express the endpoint in Cartesian form.",
    [
      "At θ=2 the radius is 6. Coordinates are (6 cos 2,6 sin 2).",
      "The area integrand is 9θ²/2.",
      "The integral is 9·8/6=12 square units.",
    ],
    "Integrating radius alone does not measure area.",
    "A rotating antenna covers sectors with range-dependent area.",
    [
      "For r=6θ from 0 to 1, find swept area.",
      6,
      "Integrate half the squared radius.",
    ],
    ["If dx/dt=2 and dy/dt=8, find dy/dx.", 4, "Divide the two rates."],
  );
  lesson(
    "rank",
    "Diagnose a deficient linear system",
    "elimination",
    "elimination span",
    "A second equation can repeat a constraint instead of narrowing the solution set. Pivots count independent constraints.",
    "dim ker A = number of columns − rank A",
    "Row operations preserve solutions. Each pivot expresses one variable in terms of free variables. Setting one free coordinate to one and the others to zero in the homogeneous system constructs independent null directions.",
    "Check the augmented column first. A row with zero left side and nonzero right side means inconsistency.",
    "Solve x+2y=5 and 2x+4y=10. What changes if the last constant becomes 11?",
    [
      "Subtract twice row one from row two. This leaves 0=0, so rank is one.",
      "Set y=t. Solutions are (5,0)+t(−2,1), one free direction.",
      "With 11 on the right the reduced equation becomes 0=1. No solution survives.",
    ],
    "Dependent rows alone do not guarantee infinitely many solutions.",
    "Redundant sensor channels cannot identify all unknowns.",
    [
      "A consistent matrix has 6 columns and rank 4. How many free coordinates?",
      2,
      "Count nonpivot columns.",
    ],
    [
      "How many solutions remain when reduction gives 0=3?",
      0,
      "Check consistency before counting free variables.",
    ],
  );
  lesson(
    "orthogonal",
    "Construct an orthonormal basis for fitting",
    "orthogonal",
    "projection span rank",
    "Remove a vector’s component along the directions already chosen. Whatever remains supplies genuinely new information.",
    "w = v−u(u·v)/(u·u), q = w/‖w‖",
    "Dotting w with u gives zero. Normalize each nonzero direction. In an orthonormal basis, summing the projections gives the closest fit because any change adds a perpendicular squared distance.",
    "Use real Euclidean data and nonzero u. A zero remainder indicates dependence. Small remainders may be unreliable in finite precision.",
    "Fit z=(6,2,3) in the span of u=(1,1,0) and v=(1,1,1).",
    [
      "Subtract u from v to get (0,0,1). Normalize u by √2.",
      "The fitted vector is (4,4,0)+(0,0,3).",
      "Residual (2,−2,0) is orthogonal to both columns. Its squared norm is 8.",
    ],
    "Normalizing before removing overlap alone cannot make directions orthogonal.",
    "Least squares separates representable changes from residual noise.",
    [
      "For u=(1,0), v=(4,5), find the length left after removing the u projection.",
      5,
      "Remove the horizontal component.",
    ],
    [
      "Fit (2,6) by a multiple of (1,1). What is the first fitted component?",
      4,
      "Average the coordinates.",
    ],
  );
  lesson(
    "svd",
    "Interpret singular values as stretches",
    "singular",
    "orthogonal eigen",
    "Rotate to perpendicular input directions, scale along them and express the result in output directions. A zero stretch identifies a lost direction.",
    "A = UΣVᵀ, AᵀA vᵢ = σᵢ² vᵢ",
    "The real symmetric matrix AᵀA has an orthonormal eigenbasis and nonnegative eigenvalues since vᵀAᵀAv=‖Av‖². For positive σᵢ, dividing Avᵢ by σᵢ gives orthonormal output vectors.",
    "Use the real finite-dimensional SVD. Complete the output basis separately for zero stretches. Signs of paired vectors can change together.",
    "Find the nonzero stretch of the matrix with rows (3,4) and (0,0).",
    [
      "The image depends only on the dot product with (3,4).",
      "The unit vector (3/5,4/5) maps to (5,0). A perpendicular unit vector maps to zero.",
      "The singular values are 5 and 0. Only one independent direction survives.",
    ],
    "Singular values are square roots of the normal matrix eigenvalues.",
    "Truncating small stretches can stabilize a noisy inverse at the cost of bias.",
    [
      "If AᵀA has largest eigenvalue 49, what is the largest singular value?",
      7,
      "Take the nonnegative root.",
    ],
    [
      "How many positive singular values has a rank-three matrix?",
      3,
      "Each surviving direction contributes one.",
    ],
  );
  lesson(
    "potential",
    "Recover a potential from an exact equation",
    "potential",
    "directional primitive",
    "An exact differential describes a change in a scalar quantity. Following a solution keeps that quantity constant.",
    "M dx + N dy = dF, Mᵧ = Nₓ",
    "Integrate M with respect to x treating y as fixed. The missing integration term may depend on y. Differentiate the result in y and match N to recover it.",
    "Continuous first derivatives on a simply connected open domain make the cross-partial test sufficient. On punctured domains a local potential may fail globally.",
    "Solve (2x+y)dx+(x+2y)dy=0 through (2,3).",
    [
      "Both cross partials equal 1 everywhere.",
      "Integrating in x gives x²+xy+g(y). Matching y derivatives gives g′=2y.",
      "Choose g=y². The initial point gives level 4+6+9=19.",
    ],
    "Adding two full antiderivatives can count a mixed term twice.",
    "A conservative force field admits potential differences independent of path.",
    ["If F=x²+xy+g(y) and N=x+6y, find g′ at y=2.", 12, "Subtract x from N."],
    [
      "For F=x²+xy+y², find the level through (1,2).",
      7,
      "Evaluate the three terms.",
    ],
  );
  lesson(
    "resonant",
    "Recognize a resonant forcing term",
    "oscillator",
    "oscillator parts",
    "A periodic drive can continue adding energy in phase. An undamped model permits growth even with a bounded input.",
    "y″+ω²y=cos(ωt) ⇒ yₚ=t sin(ωt)/(2ω)",
    "A plain cosine trial lies in the homogeneous space. Multiplying a sine by t leaves two product-rule terms after the original frequency terms cancel. Their combined coefficient is 2ω.",
    "Positive ω and no damping. Add homogeneous terms to enforce initial data. A damped system has a different response.",
    "Solve y″+4y=cos(2t) starting with zero displacement and velocity.",
    [
      "Try A t sin(2t) since cosine and sine alone solve the unforced problem.",
      "Substitution leaves 4A cos(2t), so A=1/4.",
      "Both initial values vanish. At π/4 the displacement is π/16.",
    ],
    "Bounded forcing does not guarantee a bounded undamped response.",
    "Electrical resonators show analogous growth in ideal lossless models.",
    [
      "For ω=3, what denominator multiplies the resonant term as a reciprocal?",
      6,
      "Double the angular frequency.",
    ],
    [
      "For A t sin(4t), what factor multiplies A cos(4t) after applying the resonant operator?",
      8,
      "Count the two product-rule contributions.",
    ],
  );
  lesson(
    "defective",
    "Evolve a system with too few eigenvectors",
    "decouple",
    "rank forcing eigen",
    "A repeated eigenvalue may supply only one independent eigenvector. A coupled coordinate can force a polynomial factor into the response.",
    "A = λI+N, N²=0 ⇒ exp(At)=exp(λt)(I+tN)",
    "The scalar matrix commutes with N. Expand the exponential of N and all powers after the first vanish. Differentiation verifies the result with identity at zero.",
    "This truncation requires the stated nilpotence. Repeated eigenvalues alone do not determine the block size.",
    "For x′=−x+y and y′=−y start at (1,2). Find x(1).",
    [
      "The upper triangular matrix has only the horizontal eigenvector direction.",
      "The second state is 2 exp(−t). Multiplying the first equation by exp(t) gives derivative 2 for exp(t)x.",
      "Thus x=(1+2t)exp(−t), giving 3/e at one second in normalized units.",
    ],
    "Two copies of one eigenvector cannot represent arbitrary initial states.",
    "Repeated poles produce polynomial factors in Laplace inversion.",
    [
      "For x(0)=3, y(0)=4 in this system, find the coefficient of t inside x(t) after factoring out exp(−t).",
      4,
      "The second state drives the first.",
    ],
    ["With initial (2,3), give exp(2)x(2).", 8, "Evaluate the linear factor."],
  );
  lesson(
    "seriesode",
    "Construct a solution coefficient by coefficient",
    "seriesode",
    "taylor notation",
    "When the solution is unfamiliar, an equation can determine its local coefficients one degree at a time.",
    "y=Σcₖxᵏ, (k+1)cₖ₊₁=a cₖ₋₁ for y′=axy and k≥1",
    "Differentiation lowers the degree by one while multiplication by x raises it. Matching the same power forces the recurrence. The constant equation gives c₁=0.",
    "Termwise differentiation is valid inside the radius of convergence. Treat the lowest degree separately. Here separation yields an entire exponential.",
    "For y′=2xy and y(0)=6 find c₄.",
    [
      "The initial value gives c₀=6 and the derivative at zero gives c₁=0.",
      "Match x to get 2c₂=12. Match x³ to get 4c₄=2c₂.",
      "Thus c₄=3. Check against 6 exp(x²).",
    ],
    "The coefficient of degree k equals the kth derivative at zero divided by k factorial.",
    "Perturbation methods approximate solutions locally from a few coefficients.",
    ["For y′=4xy and y(0)=5, find c₂.", 10, "Match the coefficient of x."],
    [
      "For the same equation, find c₃.",
      0,
      "It depends on the first derivative at zero.",
    ],
  );
  lesson(
    "counting",
    "Decide whether order matters",
    "ordered",
    "notation sets",
    "Choosing a committee and assigning offices both select people, but swapping two people changes only the office assignment.",
    "P(n,k)=n!/(n−k)!, C(n,k)=P(n,k)/k!",
    "With distinct roles the number of remaining candidates drops by one per choice. For an unordered set all k factorial permutations describe the same outcome, so divide out that repetition.",
    "Distinct objects, no replacement and 0≤k≤n. The empty selection counts once.",
    "From five students choose three to serve. Compare a committee with three distinct offices.",
    [
      "There are 5·4·3=60 assignments.",
      "Each committee produces 3·2·1=6 assignments.",
      "The committee count is 10.",
    ],
    "Dividing by k factorial destroys information when positions are labeled.",
    "These multiplicities appear in binomial event probabilities.",
    [
      "How many unordered pairs from six students?",
      15,
      "Count ordered choices and halve.",
    ],
    [
      "How many ways to assign two distinct roles among four people?",
      12,
      "The second role has one fewer candidate.",
    ],
  );
  lesson(
    "waiting",
    "Count trials through the first success",
    "waiting",
    "geometric payout",
    "After a failed independent trial the remaining wait has the original distribution. This renewal makes a long sum manageable.",
    "P(T=k)=(1−p)ᵏ⁻¹p, E[T]=1/p",
    "To reach trial k the preceding k−1 trials must fail. Summing survival probabilities from zero gives a geometric series with ratio 1−p. Equivalently E=1+(1−p)E.",
    "Independent trials with identical probability 0<p≤1. Count the successful trial. At p=0 a finite waiting time is impossible.",
    "A link succeeds with probability 1/4 per retry. Find expected attempts and the chance of success first on attempt three.",
    [
      "Two failures then success have probability (3/4)²·1/4=9/64.",
      "The expected count solves E=1+3E/4.",
      "Expect four attempts, including an average of three failures.",
    ],
    "After many failures the next probability is unchanged only under the model assumptions.",
    "Retry budgets require tail probabilities as well as average latency.",
    [
      "Expected attempts at success probability 1/5?",
      5,
      "Include the successful attempt.",
    ],
    [
      "At probability 1/3, expected failures before success?",
      2,
      "Remove one from the waiting time.",
    ],
  );
  lesson(
    "joint",
    "Read dependence from a joint table",
    "joint",
    "draws payout variance",
    "A joint table preserves pairings. Summing a margin forgets one variable. Conditioning restricts to a slice and rescales it.",
    "Cov(X,Y)=E[XY]−E[X]E[Y], ρ=Cov/(σₓσᵧ)",
    "Expand the product of centered variables to obtain covariance. Divide by positive standard deviations for unitless correlation. Independence requires every joint probability to equal its marginal product and implies zero covariance when moments exist.",
    "Use finite second moments. Zero correlation need not imply independence. A conditioning event must have positive probability.",
    "Binary counts in row order are 3,1,1,3 with X indexing rows. Find covariance and correlation.",
    [
      "Each mean is 1/2, while P(Y=1 given X=1)=3/4. They are dependent.",
      "E[XY]=3/8. Subtract 1/4 for covariance 1/8.",
      "Each variance is 1/4. Correlation is 1/2.",
    ],
    "Equal marginal distributions can conceal strong dependence.",
    "Paired sensor errors affect the variance of their combined output.",
    [
      "For the example, give the conditional probability as a percentage.",
      75,
      "Use only the second row.",
    ],
    [
      "If covariance is 6 and both SDs are 3 and 2 respectively, what is the correlation?",
      1,
      "Divide by both deviations.",
    ],
  );
  lesson(
    "student",
    "Estimate an unknown noise scale",
    "student",
    "interval variance",
    "A noisy sample must now estimate both center and spread. The standardized average has heavier tails because its denominator is random.",
    "T = (x̄−μ)/(s/√n) follows t with n−1 degrees of freedom",
    "For independent normal data the standardized mean is normal and independent of the scaled sample variance, which is chi-square with n−1 degrees of freedom. Their normalized ratio defines Student’s t. Invert the two-sided inequality for μ.",
    "Unknown variance, positive sample SD and independent normal observations for exact small-sample inference. Repeated measurements of one subject may require a paired or clustered analysis.",
    "Nine independent normal readings have mean 20 mm and sample SD 3 mm. Use 2.306 for the two-sided 95% critical value.",
    [
      "The population SD was not supplied. Use t with eight degrees of freedom.",
      "Estimated standard error is 3/3 = 1 mm.",
      "The interval is [17.694,22.306] mm. A known-noise cutoff would be narrower here.",
    ],
    "Switching to t does not fix selection bias or dependence.",
    "Repeatability studies need an independent sampling unit.",
    [
      "With 16 independent normal readings and unknown variance, what are the degrees of freedom?",
      15,
      "One mean is estimated.",
    ],
    [
      "Sample SD 10 and n=25. Estimated standard error?",
      2,
      "Divide by the square root of n.",
    ],
  );
  lesson(
    "powerTest",
    "Plan power and control false alarms",
    "z-score",
    "testmean binomial",
    "A cutoff controls false positives under a null. Power is the probability of rejection under a specified alternative. Repeating tests increases the chance of a false alarm.",
    "Power = P(reject given alternative), family error ≤ Σαᵢ",
    "For independent true nulls, no rejection has probability (1−α)ᵐ. Without independence the union bound still controls family error if each test uses α/m. More stringent cutoffs reduce power at fixed sample size.",
    "Fix hypotheses and the family in advance. For a known-variance one-sided z test with upper cutoff c and standardized shift δ, power is 1−Φ(c−δ), where Φ is the standard normal CDF.",
    "Four independent true nulls are each tested at 5%. Find the family error and a safe per-test threshold.",
    [
      "The chance of no false alarm is 0.95⁴.",
      "Subtract from one for 0.18549375, about 18.55%.",
      "For family error at most 5%, use 1.25% per test by the union bound.",
    ],
    "Power is not the probability the alternative is true after rejection.",
    "Repeated production checks require planning the full alarm policy.",
    [
      "For five tests and a 10% family bound, give the Bonferroni threshold as a percent.",
      2,
      "Divide the error budget evenly.",
    ],
    [
      "If the true standardized shift equals the upper cutoff, what is power in percent?",
      50,
      "Use symmetry about the shifted mean.",
    ],
  );
  lesson(
    "posterior",
    "Update a probability with evidence",
    "posterior",
    "binomial payout",
    "Bayesian inference weights a prior by how well each parameter predicts the data. Normalization restores a distribution.",
    "Beta(a,b) + h successes and t failures → Beta(a+h,b+t)",
    "The prior density is proportional to p^(a−1)(1−p)^(b−1). Multiplying by the likelihood adds exponents. The posterior mean gives the next Bernoulli success probability after averaging over p.",
    "Positive prior parameters and trials independent conditional on one fixed probability. A drifting process may require another model.",
    "Begin with Beta(2,3). Observe four successes and one failure. Predict the next result.",
    [
      "Add counts separately to get parameters 6 and 4.",
      "The posterior mean is 6/(6+4)=0.6.",
      "That prediction lies between the prior mean 0.4 and observed fraction 0.8.",
    ],
    "The posterior mean is a model-based prediction rather than a guaranteed frequency.",
    "Sequential reliability estimates combine prior knowledge with small samples.",
    [
      "From Beta(3,2) after five failures, what is the second parameter?",
      7,
      "Add failures to the second parameter.",
    ],
    [
      "With Beta(4,6) what is the predicted chance of success in percent?",
      40,
      "Normalize the first parameter.",
    ],
  );
  lesson(
    "mutation",
    "Parse values and track shared objects",
    "mutation",
    "indexing functions",
    "A variable can name a mutable object. Passing a reference by value copies the reference, so two local names may still reach one object.",
    "B ← A shares a list, C ← copy(A) creates a new outer list",
    "Parsing decimal text creates an integer before arithmetic. Writing through a shared reference changes the object. Assigning a new reference to a local name changes that binding only.",
    "Use this stated reference model, flat integer lists and valid decimal input. Nested mutable elements require extra care with shallow copies.",
    "Parse text “12” into A=[12]. B shares A and C copies it. Increment B’s element by 3 then set B=[1].",
    [
      "Initially A and B point to one cell. C points to a separate cell.",
      "The write makes A and B read 15. C still reads 12.",
      "Rebinding B leaves element values 15,1,12. Their sum is 28.",
    ],
    "Concatenating text and adding parsed integers give different results.",
    "A queue implementation must update shared links without losing its head.",
    [
      "A=[7], B shares A. Set B’s entry to 4. What does A contain?",
      4,
      "The write reaches the shared cell.",
    ],
    ["Parse “09” in base ten and add 3. Result?", 12, "Parse before adding."],
  );
  lesson(
    "queue",
    "Maintain a linked queue invariant",
    "fifo",
    "list mutation",
    "A queue removes from the front and appends at the rear. Keeping both endpoints avoids a scan on every arrival.",
    "empty ⇔ head and tail are both null",
    "For an empty enqueue set both endpoints to the new node. Otherwise link the old tail to it before moving tail. On removal advance head and clear tail if the last node leaves. This preserves one chain ending at null.",
    "Assume exclusive sequential updates and reject removal from an empty queue. Each update touches only a constant number of links.",
    "Start with node 7 alone. Remove it and then enqueue 4 and 9.",
    [
      "Removal clears both references.",
      "Enqueuing 4 assigns both endpoints to 4.",
      "Appending 9 sets 4.next to 9. Head stays 4 and tail is 9.",
    ],
    "A stale tail after the last removal can cause the next enqueue to lose its node.",
    "A breadth-first frontier needs reliable first-in order.",
    [
      "How many queue endpoint references are null after removing its only item?",
      2,
      "Check both head and tail.",
    ],
    [
      "Enqueue 3,8,5 then remove once. Which label is now at the front?",
      8,
      "Advance to the first successor.",
    ],
  );
  lesson(
    "deleted",
    "Delete without breaking probe chains",
    "deleted",
    "probing invariant",
    "An empty slot can certify absence only when it has never interrupted a chain of displaced keys. A tombstone preserves that history.",
    "probe(j) = (home+j) mod capacity",
    "Search continues over deleted markers until a match, a never-used slot or a full cycle. During insertion remember the first tombstone but keep checking for duplicates. Each probe consumes one of at most capacity positions.",
    "Linear probing, positive capacity and at most one copy per key. Track full cycles when no never-used slot remains.",
    "Keys 4,9,14 hash to 4 modulo 5. Delete 9 and search for 14.",
    [
      "They occupy slots 4,0,1 in insertion order.",
      "Mark 0 deleted. Check 4, then pass 0.",
      "Slot 1 holds 14 on the third probe. Stopping at 0 would falsely report absence.",
    ],
    "A deleted slot is reusable but does not prove absence.",
    "Caches and symbol tables rely on correct deletion under collisions.",
    [
      "Capacity 7, home 6. What index comes after two advances?",
      1,
      "Wrap past index six.",
    ],
    [
      "With capacity 9 and no unused slots, how many distinct probes form a full cycle?",
      9,
      "Stop before visiting the home slot again.",
    ],
  );
  lesson(
    "average",
    "Separate worst case from average cost",
    "binary-locate",
    "search payout",
    "Cost depends on an input distribution. The maximum answers a different question from a weighted mean.",
    "E[C] = Σ pᵢCᵢ, worst = max Cᵢ",
    "For linear successful search with uniform positions, costs run from 1 to n. Pairing opposite positions gives mean (n+1)/2. Binary search instead halves a sorted candidate interval after each miss.",
    "State the distribution and operation counted. Random access and sorted keys are needed for logarithmic binary search comparisons.",
    "Compare successful searches over seven distinct sorted keys, equally likely. Count one inspected key per comparison.",
    [
      "Linear costs average 4 and peak at 7.",
      "Binary midpoints have one key at depth one, two at depth two and four at depth three.",
      "The binary mean is (1+4+12)/7=17/7 and the worst is 3.",
    ],
    "An average cannot be asserted without a probability model.",
    "Index selection trades preparation cost against future lookups.",
    [
      "Uniform successful linear search among 11 keys. Mean inspections?",
      6,
      "Average the first and last cost.",
    ],
    [
      "For a balanced binary search of 15 keys, worst successful inspection count?",
      4,
      "Count levels starting with the root as one.",
    ],
  );
  lesson(
    "dependent",
    "Test a network with a dependent source",
    "loading",
    "equivalent sources",
    "A controlled source responds to an internal measurement. Turning it off can change the resistance seen by a load.",
    "Rin = Vtest/Itest",
    "Zero independent sources only. Apply a test voltage, keep each control equation active and solve for net entering current. Linearity then makes the ratio independent of the nonzero test amplitude.",
    "Linear one-port. Current is positive into the port. Active networks can present negative resistance, so check positivity before invoking load matching.",
    "Across a 4 Ω resistor a controlled current source draws 0.25 A per volt in parallel. Find input resistance.",
    [
      "Apply a 2 V test across both branches.",
      "The resistor draws 0.5 A. The source draws another 0.5 A.",
      "One ampere enters. The input resistance is 2 Ω.",
    ],
    "Removing the controlled branch would double the predicted resistance.",
    "A sensor may load its divider even when its external supply is suppressed.",
    [
      "At 6 V a port draws 2 A. Resistance in ohms?",
      3,
      "Divide the test voltage by net current.",
    ],
    [
      "A 0.5 siemens controlled branch sees 8 V. Current in A?",
      4,
      "Multiply voltage by transconductance.",
    ],
  );
  lesson(
    "initial",
    "Switch a loaded divider with stored charge",
    "discharge",
    "equivalent storage",
    "A capacitor can remember its old voltage even as the resistive network changes. The new final value can differ from the supply.",
    "v(t)=V∞+(v₀−V∞)exp(−t/(RₜC))",
    "Open the capacitor for the DC equilibrium and find the terminal resistance with independent sources suppressed. Subtract equilibrium from the node equation. The remaining deviation decays exponentially.",
    "Linear stable one-capacitor network with no impulsive current. Voltage is continuous at switching.",
    "A 12 V source through 2 kΩ feeds a node with 2 kΩ to ground and a 1 μF capacitor initially at 2 V. Find voltage after ln 2 milliseconds.",
    [
      "The loaded divider gives 6 V at equilibrium.",
      "The resistances in parallel give 1 kΩ, hence τ=1 ms.",
      "The initial −4 V deviation halves. The node reaches 4 V.",
    ],
    "Continuity constrains the initial value, not the final value.",
    "A sample-and-hold circuit needs time to settle after switching channels.",
    [
      "A capacitor starts at 8 V and tends to 2 V. Voltage after one half-life in V?",
      5,
      "Halve the deviation from equilibrium.",
    ],
    [
      "Two 6 kΩ resistors in parallel drive 2 μF. Time constant in ms?",
      6,
      "Combine the resistors first.",
    ],
  );
  lesson(
    "watts",
    "Distinguish real, reactive and apparent power",
    "watts",
    "phasor conjugate",
    "Only current in phase with voltage transfers energy on average. Quadrature current can still raise conductor losses.",
    "S = V conjugate(I) = P+iQ, PF = P/∣S∣ for absorbing loads",
    "Conjugation subtracts phase angles. The real projection is the average of the instantaneous product over a cycle, while the imaginary part measures signed reactive exchange.",
    "RMS sinusoidal phasors with passive sign convention. Power factor requires nonzero apparent power. Lagging current gives positive Q here.",
    "A 10 V real RMS voltage drives current 3−4i A. Find complex power and factor.",
    [
      "Conjugate the current to get 3+4i A.",
      "Multiplication gives 30 W real and 40 var reactive. Magnitude is 50 VA.",
      "Power factor is 0.6 lagging. Only 30 W is mean real power.",
    ],
    "Using peak phasors in the RMS formula doubles the answer.",
    "Reactive compensation can lower current at fixed real power.",
    [
      "Real power 80 W, apparent power 100 VA. Give power factor in percent.",
      80,
      "Divide the real part by magnitude.",
    ],
    [
      "Voltage 5 V and entering current 2−3i A RMS. Reactive power in var?",
      15,
      "Reverse the imaginary sign before multiplying.",
    ],
  );
  lesson(
    "ports",
    "Terminate a two-port network",
    "ports",
    "mesh elimination",
    "The current entering an output port leaves its load. Respecting that sign turns a pair of terminal equations into a useful input model.",
    "Rin = z₁₁ − z₁₂z₂₁/(z₂₂+Rᴸ)",
    "Both port currents enter. Set V₂=−Rᴸ I₂ in the second impedance equation. Solve for I₂/I₁ and substitute into the first row. Cross terms convey the effect of loading.",
    "Real linear impedance parameters and a nonzero denominator. Use consistent reference polarities.",
    "Rows (8,2) and (2,3) Ω drive a 1 Ω load. Apply a 1 A input.",
    [
      "The second row gives 2+3I₂=−I₂, so I₂=−0.5 A.",
      "The output voltage is +0.5 V, consistent with current into the load.",
      "The input drop is 8−1=7 V. Input resistance is 7 Ω.",
    ],
    "An output voltage sign error can predict the wrong effect of increasing load.",
    "Two-port models connect stages without exposing every internal component.",
    [
      "If z₁₂=0 and z₁₁=9 Ω, find input resistance in Ω.",
      9,
      "The reverse coupling vanishes.",
    ],
    [
      "A 4 Ω load receives 8 V. Current entering the output port in A?",
      -2,
      "Use the opposite sign from load current.",
    ],
  );
  lesson(
    "bandwidth",
    "Estimate resonant bandwidth",
    "resonance",
    "damping phasor watts",
    "A series RLC current peaks where reactances cancel. The half-power points measure how sharply it peaks.",
    "ω₀=1/√(LC), Δω=R/L, Q=ω₀/Δω",
    "Constant voltage gives power proportional to 1/(R²+X²). Half power requires X=±R with X=ωL−1/(ωC). Solve the two quadratics. Subtracting their positive roots leaves R/L.",
    "Ideal series RLC with positive constants and a fixed sinusoidal voltage magnitude. Angular frequency uses rad/s.",
    "For L=1 H, C=1/16 F and R=2 Ω find bandwidth and Q.",
    [
      "The peak is at 4 rad/s.",
      "The edge frequencies are √17−1 and √17+1 rad/s.",
      "Their difference is 2 rad/s. Q is 4/2=2.",
    ],
    "The geometric mean of the edges gives resonance. The arithmetic midpoint generally differs.",
    "Tuning trades selectivity against response speed.",
    [
      "R=12 Ω, L=3 H. Bandwidth in rad/s?",
      4,
      "Divide resistance by inductance.",
    ],
    [
      "Center 24 rad/s and bandwidth 4 rad/s. Quality factor?",
      6,
      "Divide center by width.",
    ],
  );
  lesson(
    "piecewise",
    "Convolve a ramp with a moving window",
    "shift",
    "overlap primitive warp",
    "Convolution slides a reversed kernel across the input. A rectangular kernel integrates only the part of the input under the moving window.",
    "y(t)=∫ x(u)h(t−u) du over the real line",
    "For a ramp x(u)=u on [0,2] and h=1 on [0,1], intersect [0,2] with [t−1,t]. The bounds change at endpoint sums 0,1,2,3. Integrate u between the larger lower and smaller upper endpoint when they overlap.",
    "Zero outside the stated supports. For general piecewise signals split at every input and reflected kernel breakpoint inside the overlap.",
    "Evaluate this convolution at t=2.5 in normalized units.",
    [
      "The window extends from 1.5 to 2.5.",
      "Clipping to the ramp leaves [1.5,2].",
      "Integrate to obtain (4−2.25)/2=0.875. The area decreases to zero at 3.",
    ],
    "Overlap length alone works only for unit-height rectangles.",
    "Moving averages smooth changes while retaining a memory of the recent past.",
    [
      "At t=1 the integral is 1 divided by which integer?",
      2,
      "Integrate u over the unit interval.",
    ],
    [
      "At what final time do the supports stop overlapping with positive width?",
      3,
      "Add the right endpoints.",
    ],
  );
  lesson(
    "roc",
    "Invert a transform with its convergence region",
    "cascade",
    "cascade fractions",
    "A bilateral Laplace expression alone may describe different signals. The region of convergence selects which time direction decays in the integral.",
    "1/(s+a) ↔ exp(−at) for t≥0 with Re(s)>−a",
    "Integrate exp(−(s+a)t) over the positive half-line. Over the negative half-line the negative of the same exponential gives the same fraction when Re(s)<−a. For multiple terms intersect the valid half-planes.",
    "Each expression is zero on the other half-line. No pole belongs to the region. A stable impulse response must have an absolutely convergent imaginary-axis transform.",
    "Invert 1/((s+1)(s+3)) with Re(s)>−1.",
    [
      "Split as half of 1/(s+1) minus half of 1/(s+3).",
      "Both components must be right-sided because the region extends to the right.",
      "The causal result is (exp(−t)−exp(−3t))/2. Its area is 1/3.",
    ],
    "The same poles with a different region can produce a noncausal signal.",
    "Frequency response by setting s=iω requires the imaginary axis in the region.",
    ["For 1/(s+5) causal, what is the real boundary?", -5, "Locate its pole."],
    [
      "For causal poles −2 and −7, find the rightmost boundary.",
      -2,
      "Intersect both right half-planes.",
    ],
  );
  lesson(
    "reconstruct",
    "Reconstruct a bandlimited waveform",
    "alias",
    "spectrum harmonics",
    "Sampling repeats a spectrum at multiples of the sample rate. Overlapping copies make distinct signals indistinguishable.",
    "x(t)=Σₖ x(kT) sinc(t/T−k), sinc u=sin(πu)/(πu)",
    "Isolate the central spectral copy with an ideal rectangular filter. Its inverse transform gives a shifted sinc at each sample. At integer offsets sinc is zero except at zero where the limit is one.",
    "Ideal uniform sampling of a bandlimited finite-energy signal, rate strictly above twice the band edge. The sum uses all integer samples. A finite implementation approximates this ideal.",
    "A 7 Hz tone is sampled at 10 Hz. Can ideal reconstruction uniquely recover it without prior band information?",
    [
      "Nyquist frequency is 5 Hz, below the tone.",
      "At sampled times cosine symmetry makes 7 Hz and 3 Hz identical for zero phase.",
      "The baseband reconstruction returns 3 Hz. The original cannot be inferred uniquely.",
    ],
    "Interpolation cannot undo aliasing after sampling.",
    "An analog anti-alias filter limits the input bandwidth first.",
    [
      "A zero-phase 9 Hz cosine sampled at 12 Hz appears at what baseband frequency in Hz?",
      3,
      "Reflect around the nearest sample-rate multiple.",
    ],
    [
      "What is sinc(0) under the stated convention?",
      1,
      "Use the limiting ratio.",
    ],
  );
  lesson(
    "locus",
    "Follow poles as gain changes",
    "locus",
    "feedback stability",
    "Root locus follows closed-loop poles as a real nonnegative gain varies. A merger can change the shape of a transient without destabilizing it.",
    "(s+a)(s+b)+K=0, s=−(a+b)/2 ± √((a−b)²/4−K)",
    "Set one plus the loop transfer equal to zero. Complete the square. Before the discriminant vanishes roots are real. Beyond it they share a real part and have opposite imaginary parts.",
    "Normalized unity negative feedback with two distinct stable real open poles, no zeros and positive a,b.",
    "With a=2 and b=8 find the merger and the poles at gain 13.",
    [
      "The two branches start at −2 and −8 at zero gain.",
      "The square root vanishes at K=9, giving a repeated pole at −5.",
      "At 13 the poles are −5±2i. Both still decay.",
    ],
    "A complex pole need not be unstable. Check its real part.",
    "Gain choice can trade monotone response for ringing.",
    [
      "With poles −1 and −7, find the gain at merger.",
      9,
      "Square half the pole separation.",
    ],
    [
      "For a=4 and b=8, what is the real part after merger?",
      -6,
      "Negate the mean rate.",
    ],
  );
  lesson(
    "margin",
    "Read Bode gain and phase margins",
    "gain",
    "phase feedback logs",
    "A Bode plot separates magnitude and phase over logarithmic frequency. Near unit loop gain, phase delay determines proximity to positive feedback.",
    "Magnitude dB = 20 log₁₀ ∣L∣, PM = 180° + arg L at ∣L∣=1",
    "At phase −180° the loop points toward the critical value −1. Gain margin in dB is minus the magnitude in dB there. At unity magnitude the remaining angle to −180° gives phase margin.",
    "Use an unwrapped phase and standard negative feedback. The simple interpretation assumes a stable open loop with ordinary single crossings. Multiple crossings or unstable poles need a full stability analysis.",
    "At unity magnitude the phase is −135°. At the phase crossover magnitude is 1/2.",
    [
      "Phase margin is 180−135=45 degrees.",
      "At −180° the loop magnitude must double to reach unity.",
      "Gain margin is 20 log₁₀2, about 6.02 dB.",
    ],
    "Read the two margins at different crossover conditions.",
    "Delay reduces phase margin even when it leaves magnitude unchanged.",
    [
      "Phase at unit gain is −150°. Margin in degrees?",
      30,
      "Measure distance to −180 degrees.",
    ],
    [
      "At phase crossover magnitude is −8 dB. Gain margin in dB?",
      8,
      "Find the increase needed to reach zero dB.",
    ],
  );
  lesson(
    "state",
    "Build a state-space model",
    "state",
    "matvec oscillator stability",
    "The state records enough information to predict the next change given the input. A second-order motion needs both position and velocity.",
    "z′=Az+Bu, y=Cz+Du",
    "Set z=(x,v) with v=x′. For x″+cv+kx=u the rows of A are (0,1) and (−k,−c). The input column is (0,1). Measuring position uses C=(1,0) and D=0.",
    "Normalized constant-coefficient model. A static equilibrium is a long-time limit only when the relevant modes decay.",
    "For k=4 and c=3 start at (2,−1) with constant input 8.",
    [
      "The rate is (−1,−8+3+8)=(−1,3).",
      "The trace is −3 and determinant 4, ensuring strictly stable poles for this real two-state model.",
      "At equilibrium v=0 and 4x=8. The output tends to 2.",
    ],
    "Zero velocity at one instant does not imply zero acceleration.",
    "Controllers can estimate hidden velocities from measured trajectories.",
    [
      "For k=5 and input 15 find the stable equilibrium position.",
      3,
      "Set the derivatives to zero.",
    ],
    [
      "With c=6 what is the trace of the state matrix?",
      -6,
      "Read both diagonal entries.",
    ],
  );
  lesson(
    "pid",
    "Update a sampled feedback controller",
    "pid",
    "feedback rectangles tangent",
    "Proportional action reacts to current error, integral action remembers accumulated error and derivative action responds to rapid change.",
    "Iₖ=Iₖ₋₁+h eₖ, uₖ=Kₚeₖ+KᵢIₖ+K𝒹(eₖ−eₖ₋₁)/h",
    "A right rectangle approximates the integral over one sample. A backward secant estimates error slope. Gains scale the three terms to the actuator’s units before addition.",
    "Positive fixed time step. Here the integral is updated before output with no saturation or derivative filter. Real saturation can cause windup and derivative action amplifies noise.",
    "Use gains (2,1,1), step 0.5, previous integral 3 and error rising from 1 to 2 in normalized units.",
    [
      "Add 0.5·2, making the new integral 4.",
      "The difference quotient is (2−1)/0.5=2.",
      "The output is 4+4+2=10. A smaller sample interval changes the derivative for the same observed jump.",
    ],
    "One plausible update cannot prove closed-loop stability.",
    "Test gain changes against model poles and actuator limits.",
    [
      "Error rises from 1 to 4 over 0.5. Derivative estimate?",
      6,
      "Divide change by duration.",
    ],
    [
      "Previous integral 7, current error −2, h=1. Updated integral?",
      5,
      "Add signed area.",
    ],
  );
  // Practice links here rehearse a prerequisite or adjacent technique.
  StepUp.teaching.relatedOnly = new Set(
    "order inverse arc infinity implicit comparison ratioTest remainderBound rank resonant defective powerTest queue average dependent initial bandwidth piecewise roc reconstruct margin".split(
      " ",
    ),
  );
  function extend(index, after, insert) {
    const path = paths[index];
    const i = path.ids.indexOf(after);
    if (i < 0) throw Error(after);
    path.ids.splice(i + 1, 0, ...insert.split(" "));
  }
  extend(1, "indexing", "mutation");
  extend(1, "fifo", "queue");
  extend(1, "probing", "deleted average");
  extend(8, "bounds", "notation sets logic order inverse");
  extend(8, "limit", "infinity");
  extend(8, "tangent", "circle implicit optimum");
  extend(9, "circle", "arc");
  extend(9, "geometric", "comparison ratioTest endpoints");
  extend(9, "taylor", "remainderBound sector");
  extend(10, "span", "rank");
  extend(10, "projection", "orthogonal");
  extend(10, "eigen", "svd");
  extend(10, "separation", "primitive directional potential");
  extend(10, "oscillator", "resonant");
  extend(10, "decouple", "defective");
  extend(10, "laplace", "taylor notation seriesode");
  extend(11, "ratios", "notation sets counting");
  extend(11, "variance", "geometric waiting joint");
  extend(11, "testmean", "student powerTest posterior");
  extend(12, "equivalent", "dependent");
  extend(12, "storage", "initial");
  extend(12, "phasor", "watts ports");
  extend(12, "damping", "bandwidth");
  extend(13, "overlap", "piecewise");
  extend(13, "alias", "reconstruct");
  extend(13, "cascade", "roc");
  extend(13, "stability", "locus margin state pid");
  paths.push({
    name: "Mathematical foundations",
    objective: "Read symbols, choose a valid branch and justify a claim",
    prior: "Whole-number arithmetic",
    ids: "balance ratios notation sets logic order powers factor affine bounds inverse logs circle arc identity conjugate counting draws payout".split(
      " ",
    ),
    use: "Check a sampling claim or construct an argument on the Check slide.",
  });
})(StepUp.library, StepUp.teaching);
