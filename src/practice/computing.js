StepUp.practice.register(
  "remainder",
  "Integer remainder",
  "Programming I",
  "Variables",
  1,
  "Integer division",
  (a, b) => [
    `Positive integers x=${b}, d=${a}. What is x % d?`,
    `Subtract d times the integer quotient`,
    `Return the quotient instead`,
    `The remainder lies between zero inclusive and d exclusive.`,
    [
      [
        `Remainder?`,
        b % a,
        Math.floor(b / a),
        `Remove all complete groups of ${a}.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "stride",
  "Loop iteration count",
  "Programming I",
  "Control flow",
  2,
  "Integer division",
  (a, b) => [
    `A loop starts at i=1, runs while i≤${b} and adds ${a} each time. Count executions.`,
    `Count terms 1+k·${a} up to the inclusive bound`,
    `Use the final index as the iteration count`,
    `The counter starts at one, and k starts at zero.`,
    [
      [
        `Largest allowed k?`,
        Math.floor((b - 1) / a),
        Math.ceil(b / a),
        `Solve k≤(${b}−1)/${a} in integers.`,
      ],
      [
        `Executions?`,
        Math.ceil(b / a),
        Math.floor((b - 1) / a),
        `Include the visit for k=0.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "indexing",
  "Row-major addressing",
  "Programming I",
  "Arrays",
  2,
  "Arrays",
  (a, b) => [
    `Row-major ${a} by ${b} array, 4 bytes per element. Find byte offset of last element from base.`,
    `Count complete rows and columns from zero`,
    `Use number of rows as row stride`,
    `Row-major order stores ${b} consecutive elements in each row.`,
    [
      [
        `Last flat index?`,
        a * b - 1,
        a * b,
        `Subtract one from the element count.`,
      ],
      [
        `Byte offset?`,
        4 * (a * b - 1),
        4 * a * b,
        `Multiply the index by the element size.`,
        `bytes`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "recursive",
  "Recursive evaluation",
  "Programming I",
  "Recursion",
  3,
  "Recursion",
  (a, b) => [
    `f(0)=1. For n>0, f(n)=${a}+f(n−1). Find f(${b}).`,
    `Unwind to the base and add each increment`,
    `Raise the increment to the recursion depth`,
    `Each nonbase frame adds the same amount on return.`,
    [
      [
        `Number of active calls at maximum including the base?`,
        b + 1,
        b,
        `Count indices from ${b} down to zero.`,
      ],
      [
        `Returned value?`,
        1 + a * b,
        a * b,
        `Add ${b} increments to the base value.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "fifo",
  "FIFO queues",
  "Data Structures",
  "Stacks and queues",
  2,
  "Queues",
  (a, b) => [
    `Enqueue integers 1 through ${b} in order into an empty FIFO queue. Dequeue ${a} times and enqueue 0. Find the front.`,
    `Remove the earliest arrivals first`,
    `Pop the newest entry first`,
    `The front of a nonempty queue is the oldest remaining arrival.`,
    [
      [
        `Length before appending zero?`,
        b - a,
        b - a + 1,
        `Each dequeue removes one element.`,
      ],
      [
        `New front?`,
        a + 1,
        0,
        `Values through ${a} are gone. Zero joins the back.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "tree",
  "Perfect trees",
  "Data Structures",
  "Trees",
  3,
  "Geometric series",
  (a, b) => [
    `A perfect ${a}-ary tree has leaf depth ${b}, root depth zero. Count internal vertices.`,
    `Sum widths through depth ${b - 1}`,
    `Include the leaf level in the internal count`,
    `Every internal vertex has ${a} children. Width multiplies by ${a} at each level.`,
    [
      [`Leaf count?`, a ** b, a * b, `There are ${b} branching transitions.`],
      [
        `Internal count?`,
        (a ** b - 1) / (a - 1),
        (a ** (b + 1) - 1) / (a - 1),
        `Sum powers from zero through ${b - 1}.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "probing",
  "Linear probing",
  "Data Structures",
  "Hash tables",
  3,
  "Modular arithmetic",
  (a, b) => [
    `Circular hash table of size ${b} has only the last ${a} slots occupied. Linear probing starts at index ${b - a}. Count probes including the successful insertion.`,
    `Advance by one modulo table size`,
    `Stop at the last slot even when occupied`,
    `Linear probing wraps after the last index. At least one slot is empty.`,
    [
      [
        `Index of first free slot encountered?`,
        0,
        b,
        `The occupied suffix extends to index ${b - 1}.`,
      ],
      [
        `Probes?`,
        a + 1,
        a,
        `Count the occupied suffix and the successful check.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "inversions",
  "Inversion count",
  "Algorithms",
  "Sorting",
  3,
  "Ordering",
  (a, b) => [
    `Sort [${b},${Array.from({ length: a }, (_, i) => i + 1).join(", ")}] ascending using only adjacent swaps. Minimum swaps?`,
    `Count inversions`,
    `Count pairs regardless of order`,
    `An adjacent swap removes at most one inversion. Swapping adjacent inverted pairs attains that bound.`,
    [
      [
        `Inversions within the increasing suffix?`,
        0,
        a - 1,
        `No pair of suffix entries is reversed.`,
      ],
      [
        `Minimum swaps?`,
        a,
        a + 1,
        `The first element must cross every suffix element once.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "knapsack",
  "0/1 knapsack",
  "Algorithms",
  "Dynamic programming",
  4,
  "Optimization",
  (a, b) => [
    `Capacity ${b}. Two items have (weight,value) (${a},${b}) and (${b - a + 1},${b + 1}). Each is available once. Find maximum value.`,
    `Compare feasible subsets`,
    `Fill with fractional items`,
    `In 0/1 knapsack a whole item must fit in the remaining capacity.`,
    [
      [`Combined weight?`, b + 1, b, `Add both weights.`],
      [
        `Capacity after choosing the first?`,
        b - a,
        b,
        `The other item needs one unit too many.`,
      ],
      [
        `Best value?`,
        b + 1,
        2 * b + 1,
        `Each item fits alone. Select the larger value.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "routing",
  "Shortest paths",
  "Algorithms",
  "Graph algorithms",
  4,
  "Graphs",
  (a, b) => [
    `Directed edges S→A cost ${a}, A→T cost ${b}, S→T cost ${b + 1}, S→B cost 1, B→T cost ${a}. No others. Find shortest cost.`,
    `Relax edges using accumulated distance`,
    `Choose the direct edge because it uses fewest hops`,
    `For nonnegative edges, settle the nearest tentative vertex and compare routes by total cost.`,
    [
      [`Distance via A?`, a + b, b, `Sum both edge costs.`],
      [`Distance via B?`, 1 + a, a, `Include the initial edge of cost one.`],
      [
        `Shortest distance?`,
        a + 1,
        b + 1,
        `Compare both indirect costs with the direct cost.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "signed",
  "Two’s complement",
  "Computer Architecture",
  "Binary arithmetic",
  2,
  "Binary arithmetic",
  (a, b) => [
    `In ${b}-bit two’s complement, encode −${a}. Find its unsigned decimal interpretation.`,
    `Reduce the negative integer modulo 2^${b}`,
    `Use the absolute value as the bit pattern`,
    `For a representable negative value, adding one full modulus preserves the bit pattern.`,
    [
      [`Modulus?`, 2 ** b, 2 ** (b - 1), `All ${b} bits contribute.`],
      [
        `Unsigned interpretation?`,
        2 ** b - a,
        2 ** b - 1 - a,
        `Subtract the magnitude. Complement alone misses the carry of one.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "pipeline",
  "Pipeline latency",
  "Computer Architecture",
  "Pipelines",
  2,
  "Counting",
  (a, b) => [
    `Ideal ${a}-stage pipeline with one cycle per stage and no stalls processes ${b} instructions. Find total cycles.`,
    `Count fill time then one cycle per remaining instruction`,
    `Multiply instruction count by latency`,
    `The first instruction crosses every stage. Later ones overlap.`,
    [
      [
        `First completion cycle starting at cycle 1?`,
        a,
        1,
        `Latency equals stage count.`,
        `cycles`,
      ],
      [
        `Last completion cycle?`,
        a + b - 1,
        a * b,
        `Add ${b - 1} further completions.`,
        `cycles`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "cache",
  "Cache indexing",
  "Computer Architecture",
  "Caches",
  3,
  "Integer division",
  (a, b) => [
    `Direct-mapped cache with ${a} lines and 8-byte blocks. Which zero-based line receives byte address ${8 * b + 3}?`,
    `Remove the block offset before indexing`,
    `Take byte address modulo line count directly`,
    `Divide by block size using floor, then reduce the block number modulo line count.`,
    [
      [
        `Memory block number?`,
        b,
        b + 1,
        `The extra three bytes stay inside the same block.`,
      ],
      [`Cache line?`, b % a, b, `Lines repeat every ${a} blocks.`],
    ],
  ],
);
StepUp.practice.register(
  "logit",
  "Log odds",
  "Machine Learning",
  "Classification",
  3,
  "Odds",
  (a, b) => [
    `A binary model gives positive to negative odds ${a}:${b}. Find the natural logit of the positive class.`,
    `Log the ratio p/(1−p)`,
    `Log the probability alone`,
    `Odds divide two complementary probabilities.`,
    [
      [
        `Positive probability?`,
        a / (a + b),
        a / b,
        `Normalize by both weights.`,
      ],
      [
        `Logit?`,
        Math.log(a / b),
        Math.log(a / (a + b)),
        `Take the natural log of the original odds. The sign should be negative.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "backprop",
  "Backpropagation",
  "Machine Learning",
  "Neural networks",
  4,
  "Chain rule",
  (a, b) => [
    `For y=w·ReLU(${a}x−1), x=1 and w=${b}, find d(y²/2)/dx.`,
    `Propagate the loss gradient through the active unit`,
    `Differentiate only the output layer`,
    `ReLU transmits slope one for positive inputs and zero for negative inputs.`,
    [
      [
        `Hidden activation?`,
        a - 1,
        a,
        `The preactivation is strictly positive.`,
      ],
      [
        `Output sensitivity dy/dx?`,
        a * b,
        b,
        `Multiply the two local linear slopes.`,
      ],
      [
        `Input loss gradient?`,
        a * b * b * (a - 1),
        a * b,
        `The outer squared loss contributes another factor y.`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "fscore",
  "F1 score",
  "Machine Learning",
  "Evaluation",
  2,
  "Fractions",
  (a, b) => [
    `A classifier has TP=${b}, FP=${a}, FN=1. Find F1.`,
    `Use the harmonic mean of precision and recall`,
    `Average the two rates arithmetically`,
    `F1 gives equal weight to precision and recall on the reciprocal scale.`,
    [
      [
        `Precision?`,
        b / (a + b),
        b / (b + 1),
        `Restrict the denominator to predicted positives.`,
      ],
      [
        `F1?`,
        (2 * b) / (2 * b + a + 1),
        b / (a + b + 1),
        `Use 2TP/(2TP+FP+FN).`,
      ],
    ],
  ],
);
StepUp.practice.register(
  "bernoulli",
  "Bernoulli pressure",
  "Fluid Mechanics",
  "Bernoulli equation",
  4,
  "Energy",
  (a, b) => [
    `Steady inviscid water flow along a horizontal streamline accelerates from ${a} to ${b} m/s. Density 1000 kg/m³. Find pressure drop in kPa.`,
    `Balance pressure with kinetic energy per volume`,
    `Use the square of the speed difference`,
    `At equal elevations the gravitational terms cancel in Bernoulli’s equation.`,
    [
      [
        `Change in squared speed?`,
        b * b - a * a,
        (b - a) ** 2,
        `Square each speed before subtracting.`,
        `m²/s²`,
      ],
      [
        `Pressure drop?`,
        (b * b - a * a) / 2,
        b * b - a * a,
        `Multiply by half the density and divide pascals by 1000.`,
        `kPa`,
      ],
    ],
  ],
);
