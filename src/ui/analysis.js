StepUp.analysis = (() => {
  const { E } = StepUp.ui;
  function log(s, answer, status, question, why) {
    s.log.push({
      id: s.ex.id,
      seed: s.ex.seed,
      index: s.index,
      route: s.route,
      kind: s.kind === "method" && s.planRoute != null ? "plan" : s.kind,
      answer,
      status,
      question,
      why,
      first: !s.tried && ["correct", "incorrect"].includes(status),
      right: status === "correct",
      help: !!(s.hint || s.usedTool || s.conceptUsed),
      hints: s.hint,
      tool: s.usedTool,
    });
  }
  function navigation(s) {
    if (
      s.accepted ||
      s.index < 0 ||
      s.format === "Review" ||
      s.exam?.round === 2 ||
      s.retry
    )
      return "";
    const { nodes, states } = s.ex.graph;
    const edges = nodes[states[s.route][s.index]].edges;
    if (new Set(edges.map((e) => e.to)).size < 2) return "";
    return `<details><summary>Other valid next moves</summary><p>The current calculation is shared. Choose how to continue from here.</p>${edges
      .filter((e) => e.route !== s.route)
      .map(
        (e) =>
          `<button data-p="switch" data-value="${e.route}">${E(s.ex.methods[e.route])}</button>`,
      )
      .join("")}</details>`;
  }
  function review(s) {
    const attempts = s.log,
      first = attempts.filter((x) => x.first);
    const assisted = first.filter((x) => x.help).length;
    const independent = first.filter((x) => x.kind === "typed" && !x.help);
    const miss = first.find((x) => !x.right);
    const focus = StepUp.training.find(miss?.id || s.ex.id);
    const motifs = StepUp.training.tags(focus);
    const paths = s.ex.paths;
    const shortest = Math.min(...paths.map((p) => p.length));
    const extra = paths[s.route].length - shortest;
    const at = s.frame ?? 0,
      move = attempts[at];
    const btn = (label, action, v = "") =>
      `<button data-p="${action}" data-value="${v}">${E(label)}</button>`;
    return `<section class="panel analysis"><div class="eyebrow">Problem analysis · unrated</div>
 <h2>${first.filter((x) => x.right).length}/${first.length} correct on the first try</h2>
 <p>${assisted} assisted first tries · ${independent.length ? independent.filter((x) => x.right).length + "/" + independent.length + " unassisted typed moves correct" : "No independent typed evidence"} · no rating change</p>
 ${
   move
     ? `<div class="replay"><strong>Replay · ${at + 1} of ${attempts.length}</strong>
 <p>${E(StepUp.practice.generate(move.id, move.seed).problem)}</p><strong>${E(move.question)}</strong>
 <div class="feedback ${move.right ? "good" : move.status === "incorrect" ? "bad" : ""}">${E(move.status)} · ${E(move.answer)}</div>
 <p>${E(move.why)} · ${move.hints} hints${move.tool ? " · toolkit used" : ""}</p>
 <div class="actions">${at ? btn("← Previous", "frame", at - 1) : ""}${at + 1 < attempts.length ? btn("Next →", "frame", at + 1) : ""}${!s.retry && move.kind !== "plan" && move.status !== "route change" ? btn("Retry this move", "drill", at) : ""}</div></div>`
     : ""
 }
 <details><summary>All attempts</summary>${attempts.map((x, i) => `<p>${btn(i + 1 + ". " + x.status + " · " + x.answer, "frame", i)}</p>`).join("")}</details>
 ${
   paths.length > 1
     ? `<h3>Compare routes</h3><p>Cost counts authored calculations after method selection. ${extra ? "Your selected route has " + extra + " additional calculation(s). It remains valid." : "Your selected route uses the fewest listed calculations."} This count does not measure algebraic effort.</p>
 ${paths.map((path, r) => `<details><summary>${E(s.ex.methods[r])} · ${path.length} moves</summary>${path.map((v) => `<p>${E(v.q)} <strong>${E(v.options[0] + " " + v.unit)}</strong> · ${E(v.why)}</p>`).join("")}</details>`).join("")}`
     : ""
 }
 <h3>${miss ? "Revisit the missed decision" : "Next practice"}</h3>
 <p>${E(focus.topic)} · ${E(focus.prerequisite)}</p>
 ${motifs.map((m) => `<p><strong>${E(m.name)}</strong> · ${E(m.cue)}</p>`).join("")}
 ${s.retry ? btn("Return to analysis", "return") : btn("Train this skill", "follow", focus.id)}</section>`;
  }
  return { log, navigation, review };
})();
