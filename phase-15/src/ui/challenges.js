// These fixed, low-stakes checks have no effect on practice scores or ratings.
StepUp.challenges = (() => {
  const { p, save } = StepUp.semester,
    { E, btn } = StepUp.ui;
  const day = 86400000;
  function task(root, key, title, card, baseline) {
    const store = (p.contextChecks ??= {});
    const box = document.createElement("details");
    box.className = "thinking";
    box.innerHTML = `<summary>${E(title)}</summary><div></div>`;
    root.append(box);
    const panel = box.querySelector("div");
    box.ontoggle = () => {
      if (!box.open) return;
      const now = Date.now(),
        last = baseline?.lastCheck;
      const r = (store[key] ??= {
        opened: now,
        interval: last != null ? now - last : null,
      });
      save();
      const label = baseline
        ? r.interval >= day
          ? "Delayed check"
          : "Practice · first opened before a full day away"
        : card.type + " transfer";
      const history = () =>
        r.first
          ? `<p>${r.first.right ? "Correct on the first attempt" : "First attempt missed"} · ${r.tries} attempts</p>`
          : "";
      function show() {
        panel.innerHTML = `<p class="eyebrow">${E(label)}</p><h3>${E(card.prompt)}</h3>${history()}${
          r.solved
            ? `<p>Result · ${E(card.answer)}</p><p>${E(card.why)}</p>${r.note ? `<p>My reasoning · ${E(r.note)}</p>` : ""}<small>Compare your explanation yourself. Only the result was graded.</small>${card.lesson ? btn("Review the technique", "study:" + card.lesson) : ""}`
            : `<form><label>${E(card.question || "What justifies your answer?")}<textarea name="note" maxlength="480">${E(r.note || "")}</textarea></label><small>Optional explanation saved with progress. Human review only.</small>
 ${baseline ? "" : `<label>Have you seen this structure before?<select name="seen"><option value="">Unsure</option><option ${r.seen === "Yes" ? "selected" : ""}>Yes</option><option ${r.seen === "No" ? "selected" : ""}>No</option></select></label>`}
 <label>Result · number or fraction<input required maxlength="150" name="value" value="${E(r.value || "")}"></label><button>Check result</button>
 <p role="status"></p></form>`
        }`;
        const form = panel.querySelector("form");
        if (!form) return;
        form.oninput = () => {
          r.note = form.elements.note.value;
          r.value = form.elements.value.value;
          r.seen = form.elements.seen?.value;
          save();
        };
        form.onsubmit = (e) => {
          e.preventDefault();
          form.oninput();
          const status = StepUp.answers.grade(r.value, {
            answer: String(card.answer),
            exact: !!baseline,
          });
          const message = form.querySelector("[role=status]");
          if (status === "unverified") {
            message.textContent =
              "Use a number or fraction. No attempt counted.";
            return;
          }
          r.tries = (r.tries || 0) + 1;
          r.solved = status === "correct";
          r.first ??= {
            right: r.solved,
            at: Date.now(),
            seen: r.seen,
            note: r.note,
            value: r.value,
          };
          save();
          if (r.solved) {
            show();
            panel.tabIndex = -1;
            panel.focus();
          } else
            message.textContent =
              "Check your model and units. Your first attempt is recorded. You can retry.";
        };
      }
      show();
    };
  }
  function contexts(root, lesson) {
    const rows = StepUp.contexts.filter((c) => !lesson || c.lesson === lesson);
    if (!rows.length) return;
    root.insertAdjacentHTML(
      "beforeend",
      "<h2>Try a new context</h2><p>Choose any question. Plan first and enter a result without method choices. These checks are unrated.</p>",
    );
    for (const c of rows) task(root, c.id, c.name, c);
  }
  function follow(root, id, record) {
    const [prompt, answer, why] = StepUp.teaching.later[id];
    root.insertAdjacentHTML(
      "beforeend",
      "<p>For a delayed check, finish a question above and wait at least 24 hours before opening this one. You can also practice now.</p>",
    );
    task(root, id, "Fresh question for later", { prompt, answer, why }, record);
  }
  function report() {
    const rows = Object.entries(p.contextChecks || {}).filter(
      ([, r]) => r.first,
    );
    const summary = (list) =>
      list.filter(([, r]) => r.first.right).length + " / " + list.length;
    const plans = p.sessions.filter((r) => typeof r.planFirst === "boolean");
    const proof = Object.values(p.argumentsV1 || {}).flatMap((t) =>
      Object.values(t.decisions || {}),
    );
    return `<details class="thinking"><summary>Reasoning and fresh checks</summary><p>First recorded results only. A zero denominator means no observations.</p>
 <p>Matched route on first plan check · ${plans.filter((r) => r.planFirst).length} / ${plans.length} (includes assistance and repeats)</p>
 <p>Structured proof choices · ${proof.filter((d) => d.first).length} / ${proof.length} first time. ${proof.filter((d) => d.drafted).length} had a written response.</p>
 ${["Near", "Cross-disciplinary"].map((type) => `<p>${type} · reported unfamiliar · ${summary(rows.filter(([k, r]) => r.first.seen === "No" && StepUp.contexts.some((c) => c.id === k && c.type === type)))}</p>`).join("")}
 <p>Fresh lesson checks first opened after 24h · ${summary(rows.filter(([, r]) => r.interval >= day))}</p>
 ${Object.entries(StepUp.teaching.later)
   .filter(
     ([id]) =>
       !p.contextChecks?.[id] &&
       Date.now() - p.instruction?.[id]?.lastCheck >= day,
   )
   .map(([id]) =>
     btn("Return for Check · " + StepUp.lessons.get(id).title, "study:" + id),
   )
   .join("")}</details>`;
  }
  return { contexts, follow, report };
})();
