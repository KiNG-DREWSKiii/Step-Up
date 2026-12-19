// Prerequisites are suggestions. No completion gates. Check answers use exact integers.
StepUp.teaching = (() => {
  const checks = {
    substitution:["If u = x³, what is du/dx at 2?",12,"Evaluate 3x²."],
    parts:["Take u = x and dv = eˣ dx. What is du/dx?",1,"Differentiate the polynomial factor."],
    repeated:["How many differentiations reduce x³ to a nonzero constant?",3,"Track the degree after each pass."],
    cyclic:["If I = 10 − I, what is I?",5,"Collect both copies on the left."],
    fractions:["In 8/[(x+1)(x+3)], what multiplies 1/(x+1)?",4,"Clear both factors before substituting −1."],
    division:["What is the remainder of (x² + 3) divided by x+1?",4,"Evaluate the numerator at the root of the divisor."],
    identity:["What is the integral of cos(2x) from 0 to π?",0,"Count full periods."],
    combined:["After u = 1+x², what is the upper limit if x ends at 3?",10,"Apply the substitution to that endpoint."],
    tail:["For which integer p below 3 and above 0 does ∫₁^∞ x⁻ᵖ dx converge?",2,"Check the boundary at p = 1."],
    forcing:["For y′ + 4y = 20, what is the equilibrium?",5,"Set the derivative to zero."],
    separation:["Which constant value solves y′ = −y²?",0,"Find a solution dividing by y² could lose."],
    modes:["Which repeated root solves r² + 6r + 9 = 0?",-3,"Complete the square."],
    laplace:["For 1/(s+5), what number multiplies t in the causal exponential’s exponent?",-5,"Locate the pole on the real axis."],
    eigen:["How much does diag(3,5) scale (0,2)?",5,"The first component stays zero."],
    projection:["Project (2,7) onto the x-axis. What is the residual’s y component?",7,"Subtract the projection from the vector."],
    node:["If 9 A enters a node and 4 A leaves one branch, how many amperes leave the only other branch?",5,"Balance incoming and outgoing current."],
    storage:["Voltage triples at constant capacitance. By what factor does energy change?",9,"Energy depends on voltage squared."],
    harmonics:["Mean square of 2 cos t over one full period?",2,"The mean of cos² is one half."],
    phase:["For H(s)=1/(s+1), give the phase in degrees at ω=1.",-45,"Take the negative of the denominator angle."],
    flux:["Inside a uniformly charged sphere, by what factor does field magnitude change from R/4 to R/2?",2,"Enclosed charge scales as r³ and area as r²."],
    momentum:["Two equal masses stick together at initial velocities 8 and 0 m/s. Give the final speed in m/s.",4,"Divide total momentum by combined mass."],
    routing:["Two available routes cost 3+4 and 2+7. Give the cheapest total.",7,"Sum each route before comparing."],
    knapsack:["Capacity 4. Items (weight,value) are (2,3) and (3,5), one each. Best value?",5,"Can they both fit?"],
    taylor:["What is the coefficient of x² for f(x)=3x² at 0?",3,"Divide the second derivative by 2!."],
    radical:["Set x = 7 sin θ. What is x at θ = π/2?",7,"Evaluate sine at a quarter turn."],
    elimination:["If x+y=8 and x−y=2, find x.",5,"Add the two rows."],
    area:["Area spanned by (2,0) and (0,4)?",8,"Multiply perpendicular lengths."],
    singular:["Largest singular value of diag(−4,2)?",4,"Measure stretches by magnitude."],
    overlap:["Length of the intersection of [2,6] and [3,8]?",3,"Subtract the later start from the earlier end."],
    alias:["Lowest nonnegative frequency matching a 12 Hz cosine sampled at 10 Hz?",2,"Remove an integer multiple of the sample rate."],
    propagation:["A wave travels at 30 m/s at 6 Hz. Wavelength in meters?",5,"How far does it move in one period?"],
    stokes:["The circulation is 6. What is it with the opposite orientation?",-6,"The tangent reverses."],
    torque:["Net torque 18 N·m, inertia 3 kg·m². Angular acceleration in rad/s²?",6,"Divide torque by inertia."],
    inversions:["How many inversions in [3,2,1]?",3,"Inspect each pair once."],
    prefix:["Sum the first four positive odd numbers.",16,"Use the square invariant."],
    fifo:["Enqueue 6, 8, 9 and remove one. What is at the front?",8,"The oldest waiting element stays first."],
    tree:["Leaves at depth 4 in a perfect binary tree?",16,"Double at each level."],
    probing:["Start at index 6 in a size-7 table. Only 6 is occupied. How many probes including success?",2,"Wrap after the final slot."],
    amortized:["From empty, push 5 and pop 3. Total amortized cost with size as potential?",10,"Add the net size change to the actual cost."],
    remainder:["Compute 23 mod 6.",5,"Remove whole groups of six."],
    stride:["Start i at 0, add 2 while i < 8. How many body visits?",4,"Include zero and exclude eight."],
    functions:["If f(n) = n+2, find f(f(3)).",7,"Evaluate the inner call first."],
    indexing:["Four-byte cells, five columns, row-major. Byte offset of [1,1] from base?",24,"Skip a full row then one more cell."],
    recursive:["T(0)=0 and T(n)=n+T(n−1). Find T(5).",15,"Sum the pending additions."],
    search:["In [0,8), mid=4 was too small. What is the next lower index?",5,"Discard the tested item too."],
    greedy:["Coins 1,4,5. Fewest coins for 8?",2,"Try two medium coins."],
    signed:["Unsigned reading of −1 in five-bit two’s complement?",31,"One less than the wrap point."],
    pipeline:["Four ideal stages and five instructions. How many cycles?",8,"Fill the pipeline then count later exits."],
    cache:["Address 27, 4-byte blocks, four lines. Which zero-based line?",2,"Use the block number before the remainder."],
    schedule:["A and B need 3 ticks each. A starts, quantum 1. When does A finish?",5,"Alternate until A completes its third tick."],
    logit:["Logit for equal odds?",0,"Take the log of one."],
    backprop:["At x = −2, what is the derivative of ReLU(x)?",0,"The output is locally flat."],
    fscore:["TP = 3, FP = 1, FN = 1. Give F₁ as a whole percent.",75,"Precision and recall match."],
    factor:["If x²+9x+20=(x+4)(x+b), find b.",5,"Compare constant terms."],
    balance:["Solve 5x + 4 = 24.",4,"Undo addition first."],
    chain:["Slope of (2x+1)² at x = 1?",12,"Include the inner factor of two."],
    rectangles:["Two right rectangles for f(x)=x on [0,4]. Total area?",12,"Multiply the sum of heights by the width."],
    binomial:["How many orders give one head in four tosses?",4,"Choose the position of the head."],
    gradient:["L=x², x=6, step size 1/4. Next iterate?",3,"Subtract a quarter of the slope."],
    conjugate:["Real part of (4+2i)/(1+i)?",3,"Multiply top and bottom by 1−i."],
    expectation:["Amplitudes 1 and i before normalization. Chance of reading 1 in percent?",50,"The squared magnitudes match."],
    interference:["Double slit spacing d while keeping λ and L fixed. If fringes were 8 mm apart, give the new spacing in mm.",4,"Spacing varies inversely with d."]
  };
  const needs = {
    factor:"balance",fractions:"factor balance",division:"factor",laplace:"fractions forcing",modes:"factor",forcing:"balance",separation:"substitution",
    parts:"chain rectangles",substitution:"chain",repeated:"parts",cyclic:"parts balance",combined:"substitution parts",tail:"parts",radical:"identity substitution",
    eigen:"elimination",elimination:"balance",singular:"projection",phase:"conjugate",harmonics:"identity",storage:"forcing node",
    stride:"remainder",functions:"remainder",recursive:"functions",search:"indexing stride",indexing:"stride",inversions:"indexing",fifo:"indexing",tree:"recursive",probing:"remainder indexing",amortized:"fifo",routing:"fifo",knapsack:"recursive",greedy:"stride",cache:"indexing remainder",signed:"remainder",schedule:"fifo",pipeline:"stride",backprop:"chain gradient",gradient:"chain",logit:"binomial",fscore:"binomial",expectation:"conjugate projection",interference:"phase",prefix:"stride"
  };
  const paths = [
    ["Artificial intelligence fundamentals","Fit and evaluate a binary classifier","Algebra and proportions","binomial logit chain gradient backprop fscore","Choose a fault detection threshold."],
    ["Software development","Trace programs and compare search strategies","Whole numbers","remainder stride functions indexing recursive search inversions fifo tree probing amortized greedy knapsack routing signed pipeline cache schedule","Predict the cost of a work queue."],
    ["Applied mathematics","Turn changing rates into totals and solve a response","Algebra","balance chain rectangles substitution parts factor fractions forcing laplace","Model a decaying dose."],
    ["Electronics and embedded systems","Connect bits and memory to a sensor response","Arithmetic and units","signed indexing cache node storage conjugate phase","Estimate a sensor settling time."],
    ["Robotics","Resolve forces and reason about motion and control","Coordinates and units","projection torque momentum forcing eigen routing","Plan a path with changing loads."],
    ["Quantitative computing","Accumulate and optimize numerical estimates","Algebra","stride prefix binomial rectangles taylor gradient","Choose an update size in a numerical model."],
    ["Quantum computing fundamentals","Interpret two-state amplitudes and measurement","Squares and fractions","conjugate projection eigen expectation","Predict a qubit measurement distribution."],
    ["Photonics and optics fundamentals","Relate wavelength, phase and interference","Trigonometry","propagation conjugate phase harmonics interference","Estimate fringe spacing in an optical sensor."]
  ].map(([name,objective,prior,ids,use])=>({name,objective,prior,ids:ids.split(" "),use}));
  const extra = {
    schedule:["Operating Systems","Scheduling"],
    functions:["Programming I","Functions"],
    search:["Algorithms","Searching"],
    amortized:["Algorithms","Complexity"]
  };
  const prerequisites=id=>(needs[id]||"").split(" ").filter(Boolean);
  const modules=StepUp.library.modules;
  const forUnit=(c,u)=>modules.filter(m=>extra[m.id]?.[0]===c && extra[m.id][1]===u);
  return {checks,paths,prerequisites,extra,forUnit};
})();
