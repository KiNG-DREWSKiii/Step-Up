(() => {
  const { $, E, btn } = StepUp.ui,
    { p, save } = StepUp.semester,
    { decks, round, forms, measures } = StepUp.study;
  StepUp.rush = (saved = {}) => {
    StepUp.rushState = null;
    const root = $("#app");
    root.innerHTML = `<section class="panel form study"><div class="eyebrow">Technique recognition</div><h1>Tactic Rush</h1><p>Choose a valid next move. Ten prompts increase in difficulty. Rush records never affect academic ratings.</p><form id="rush"><label>Deck<select name="deck">${Object.keys(
      decks,
    )
      .map((x) => `<option>${x}</option>`)
      .join(
        "",
      )}</select></label><label>Time limit<select name="seconds"><option value="0">Untimed</option><option value="60">60 seconds</option><option value="120">120 seconds</option></select></label><p id="record"></p><button class="primary">Start Rush →</button></form></section>`;
    const form = $("#rush");
    const key = () =>
      form.elements.deck.value + "/" + form.elements.seconds.value;
    form.onchange = () =>
      ($("#record").textContent =
        "Personal best · " + (p.records[key()] ?? "—") + " / 10");
    if (saved.deck) {
      form.elements.deck.value = saved.deck;
      form.elements.seconds.value = saved.seconds;
    }
    form.onchange();
    form.onsubmit = (e) => {
      e.preventDefault();
      const deck = form.elements.deck.value,
        seconds = +form.elements.seconds.value,
        k = key();
      const questions = saved.questions || round(deck),
        log = saved.log || [];
      const deadline = seconds
        ? (saved.deadline ?? Date.now() + seconds * 1000)
        : Infinity;
      const state = (StepUp.rushState = {
        questions,
        log,
        deadline,
        deck,
        seconds,
      });
      const panel = form.parentNode;
      let timer,
        ended = false;
      function finish() {
        if (ended) return;
        ended = true;
        state.ended = true;
        clearInterval(timer);
        const score = log.filter((x) => x.right).length;
        p.records[k] = Math.max(score, p.records[k] || 0);
        save();
        panel.innerHTML = `<div class="eyebrow">${deck}</div><h1 tabindex="-1">${score} / 10 correct</h1><p>${log.length} answered · Best ${p.records[k]} / 10</p>${btn("Another Rush", "nav:rush", "primary")}<h2>Mistake review</h2>${
          log
            .filter((x) => !x.right)
            .map(
              ({ ex, value }) =>
                `<article><p class="math">${E(ex.problem)}</p><p>You chose · ${E(value)}</p><strong>${E(ex.methods[0])}</strong><p>${E(ex.rule)}</p>${btn("Work through it", "lesson:" + ex.id + ":" + ex.seed)}</article>`,
            )
            .join("") || "<p>No missed moves among answered questions.</p>"
        }`;
        panel.querySelector("h1").focus();
      }
      function tick() {
        if (!panel.isConnected) return clearInterval(timer);
        if (Date.now() >= deadline) return finish();
        panel.querySelector("output").textContent = seconds
          ? Math.ceil((deadline - Date.now()) / 1000) + " s"
          : "Untimed";
      }
      function prompt() {
        if (log.length === questions.length) return finish();
        const { ex, options } = questions[log.length];
        panel.innerHTML = `<div class="eyebrow">${deck} · ${ex.template.level}</div><h2 tabindex="-1">${log.length + 1} / 10 · Choose the next move</h2><output aria-live="off"></output><p class="math">${E(ex.problem)}</p>${options.map((x) => `<button class="choice">${E(x)}</button>`).join("")}<button id="finish">End & review</button>`;
        panel.querySelector("h2").focus();
        panel.querySelectorAll(".choice").forEach(
          (b, i) =>
            (b.onclick = () => {
              if (Date.now() >= deadline) return finish();
              log.push({
                ex,
                value: options[i],
                right: ex.methods.includes(options[i]),
              });
              prompt();
            }),
        );
        $("#finish").onclick = finish;
        tick();
      }
      if (seconds) timer = setInterval(tick, 250);
      if (saved.ended) finish();
      else prompt();
    };
    if (saved.questions) form.onsubmit({ preventDefault() {} });
  };
  StepUp.pilot = () => {
    const root = $("#app");
    const report = () =>
      Object.entries(measures(p.sessions.filter((s) => s.mode !== "Exam Mode")))
        .map(
          ([name, [n, d]]) =>
            `<p>${name} · <strong>${d ? n + " / " + d : "No observations"}</strong></p>`,
        )
        .join("");
    const r = p.study;
    function recall() {
      if (p.practice)
        return "<p>Finish your current practice before starting a delayed check.</p>";
      const { ready } = StepUp.study.followUps(p.sessions);
      if (!ready.length)
        return "<p>Complete an independent exercise and return at least 24 hours later to check recall with different values.</p>";
      return (
        "<p>Try a different variant without hints. The interval starts when you finish the previous independent exercise.</p>" +
        ready
          .map((row) =>
            btn(
              StepUp.training.find(row.id).topic,
              "lesson:" +
                row.id +
                ":" +
                ((row.seed + 1) % 25) +
                ":Independent Practice",
            ),
          )
          .join("")
      );
    }
    function results() {
      return ["Before training", "After training"]
        .map((title, i) => {
          const list = r.answers[i];
          return `<h3>${title}</h3><p>${list.length} / 3 completed · ${list.filter((a) => a.right).length} correct · Comprehension ${r.confidence[i] || "—"} / 5</p>${i ? `<p>Unfamiliar transfer items · ${list.filter((a) => !a.familiar && a.right).length} correct of ${list.filter((a) => !a.familiar).length} reported unfamiliar</p>` : ""}${list.map((a, j) => `<details><summary>${forms[i][j].topic} · ${a.right ? "Correct" : "Review"}</summary><p>${E(forms[i][j].problem)}</p><p>${E(forms[i][j].why)}</p>${a.reason ? `<p>Your explanation · ${E(a.reason)} (ungraded)</p>` : ""}</details>`).join("")}`;
        })
        .join("");
    }
    function render() {
      const stage = r?.confidence.length || 0,
        list = r?.answers[stage],
        check = forms[stage]?.[list?.length];
      root.innerHTML = `<section class="study panel form"><div class="eyebrow">Supervised pilot</div><h1>Learning check</h1>
${!r ? `<p>With your supervisor, complete two short assessments separated by training. Answer without help. Participation is optional. Responses and self-reports are saved with your progress and included in exports. No effect on ratings.</p><button id="consent">Begin pre-training check</button>` : stage === 2 ? results() : stage === 1 && !r.ready ? `<h2>Training interval</h2><p>Practice substitution, node voltages and collisions. Return here when your supervisor asks you to.</p>${["substitution", "node", "collision"].map((id) => btn(StepUp.training.find(id).topic, "lesson:" + id + ":8")).join("")}<button id="post">Begin post-training check</button>` : `<h2>${stage ? "After" : "Before"} training</h2><form id="check">${check ? `<p>${list.length + 1} / 3 · ${check.topic}</p><label>${E(check.problem)}<input name="answer" required maxlength="150" placeholder="Number or exact fraction"></label><label>Explain your choice of method (optional, saved for human review)<textarea name="reason" maxlength="500"></textarea></label><label>Seen a problem with this structure before?<select required name="seen"><option value="">Choose…</option><option>Yes</option><option>No</option></select></label>` : `<label>How well could you explain these techniques?<select required name="rating"><option value="">Choose…</option><option value="1">1 · Unsure</option><option>2</option><option>3</option><option>4</option><option value="5">5 · Can teach them</option></select></label>`}<p role="status"></p><button class="primary">Record response</button></form>`}
<h2>Practice evidence</h2><p>Up to 1,000 recent generated practice sessions, excluding exams. First attempts count once per decision. Unverified inputs are excluded.</p>${report()}<details><summary>Applying a tactic to a different problem</summary><p>First recorded independent attempts on a new structure sharing a tactic with earlier practice. Unassisted completions / attempts</p>${StepUp.study
        .transfer(p.sessions)
        .map(
          ([n, d], i) =>
            `<p>${i ? "After hints" : "After practice without hints"} · ${d ? n + " / " + d : "No observations"}</p>`,
        )
        .join(
          "",
        )}<p>Recent sessions only. Prior exposure and difficulty may differ. This comparison cannot tell us whether hints caused improvement.</p></details>${StepUp.challenges.report()}<h2>Delayed recall</h2>${recall()}</section>`;
      if ($("#consent"))
        $("#consent").onclick = () => {
          p.study = { start: Date.now(), answers: [[], []], confidence: [] };
          save();
          StepUp.pilot();
        };
      if ($("#post"))
        $("#post").onclick = () => {
          r.ready = Date.now();
          save();
          render();
        };
      if ($("#check"))
        $("#check").onsubmit = (e) => {
          e.preventDefault();
          const data = new FormData(e.target);
          if (check) {
            const grade = StepUp.answers.grade(data.get("answer"), check);
            if (grade === "unverified") {
              $("#check p[role=status]").textContent =
                "Unable to verify. Enter a number or fraction.";
              return;
            }
            list.push({
              time: Date.now(),
              right: grade === "correct",
              reason: data.get("reason"),
              familiar: data.get("seen") === "Yes",
            });
          } else r.confidence.push(+data.get("rating"));
          save();
          render();
          root.querySelector("input,select,button,summary")?.focus();
        };
    }
    render();
  };
})();
