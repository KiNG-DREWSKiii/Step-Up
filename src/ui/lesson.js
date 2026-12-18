StepUp.renderLesson = function (
  {
    active,
    nextLesson,
    idx,
    selected,
    think,
    revealed,
    choices,
    feedback,
    hint,
    reviewOnly,
  },
  drawModel,
) {
  const { $, E, btn } = StepUp.ui;
  let b = active,
    done = idx >= b.steps.length,
    step = b.steps[idx],
    correct = StepUp.math.isCorrect(step, selected);
  $("#app").innerHTML =
    `<div class="bar">${btn("← Back", "close")}<span class="tag">${E(b.level)}</span><small>${E(b.course)} · ${E(b.unit)}</small></div><div class="progress"><i style="width:${(idx / b.steps.length) * 100}%"></i></div><p>${done ? "Complete" : `Move ${idx + 1} of ${b.steps.length}`} · ${E(b.type)}</p><div class="lesson"><section class="panel"><div class="eyebrow">The position</div><div class="math">${E(b.problem)}</div>${b.model ? `<div id="model" class="visual"></div>` : ""}<h2>Solution trail</h2><div class="trail">${
      b.steps
        .slice(0, idx)
        .map(
          (s, i) =>
            `<article><strong>✓ ${i + 1}. ${E(s.q)}</strong><div class="math">${E(s.a)}</div><small>${E(s.why)}</small></article>`,
        )
        .join("") || "<p>Your accepted moves will appear here.</p>"
    }</div></section><section class="panel">${done ? `<div class="eyebrow">Problem complete</div><h1>Nicely done.</h1><p>${E(b.tip)}</p><div class="actions">${nextLesson ? btn("Next · " + nextLesson.course, "start:" + nextLesson.id, "primary") : btn(StepUp.sequence.includes(b) ? "Practice again" : "Another variation", "variant", "primary")}${btn("Back to course", "close")}</div>` : `<div class="eyebrow">Choose the next move</div><h2>${E(step.q)}</h2><div class="actions">${btn(think ? "Think first: on" : "Think first: off", "think")}</div>${revealed ? choices.map((a, i) => `<button class="choice ${selected === a ? (correct ? "correct" : "wrong") : ""}" data-act="answer:${i}" ${correct ? "disabled" : ""}>${E(a)}</button>`).join("") : btn("Reveal choices", "reveal", "primary")}${feedback ? `<div role="status" class="feedback ${correct ? "good" : "bad"}">${E(feedback)}</div>` : ""}${hint ? `<div class="feedback"><strong>Hint ${hint}</strong><p>${E(hint === 1 ? (idx === 0 ? "Identify the target and the given information. What can you simplify first?" : "Read the last line of your solution trail. What must remain true after this move?") : b.tip)}</p></div>` : ""}<div class="actions">${hint < 2 && !correct ? btn(hint ? "Next hint" : "Hint", "hint") : ""}${correct ? btn(reviewOnly ? "Finish review" : "Continue →", "next", "primary") : ""}</div><details style="margin-top:20px"><summary>Technique toolkit</summary><p>${E(b.tip)}</p></details>`}</section></div>`;
  if (b.model) drawModel();
};
