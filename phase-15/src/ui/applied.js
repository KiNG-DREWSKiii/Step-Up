StepUp.workshop = (() => {
  const { projects, transfers, search } = StepUp.applied,
    { E, $, btn, tile } = StepUp.ui;
  const link = (id) => btn(StepUp.lessons.get(id).title, "study:" + id);
  const related = (id) =>
    projects
      .filter((x) => x.lessons.includes(id))
      .map((x) => btn("Project · " + x.title, "project:" + x.id))
      .join("");
  const uses = (id) =>
    transfers
      .filter((x) => x.lesson === id)
      .map(
        (x) =>
          `<p>${E(x.uses)}</p>${btn("Try a transfer challenge", "nav:transfer")}`,
      )
      .join("");
  const app = () => $("#app");
  const { p, save } = StepUp.semester;
  const record = (p.applications ??= {});
  function show(view, id, query) {
    if (StepUp.teacher.pending(() => show(view, id, query))) return;
    if (view === "reference") {
      app().innerHTML = `<h1>Concept encyclopedia</h1><label>Find a concept, equation or skill<input type="search" id="lookup" maxlength="120" placeholder="Try regression, BFS or sin²" value="${E(query)}"></label><p role="status" id="matches"></p><div id="articles"></div>`;
      const update = () => {
        const list = search($("#lookup").value);
        $("#matches").textContent = list.length
          ? list.length + " matching lessons"
          : "Try a shorter term or a skill name.";
        $("#articles").innerHTML = list
          .map(
            (m) =>
              `<details class="panel"><summary>${E(m.title)}</summary><p>${E(m.notice)}</p><strong>${E(m.formula)}</strong><p>${E(m.why)}</p><p>${E(m.condition)}</p><h2>${E(m.example)}</h2><ol>${m.steps.map((s) => `<li>${E(s)}</li>`).join("")}</ol><p>${E(m.connections)}</p><div class="actions">${link(m.id)}${btn("Practice options", "concept:" + m.id)}${StepUp.teaching.prerequisites(m.id).map(link).join("")}${related(m.id)}</div></details>`,
          )
          .join("");
      };
      $("#lookup").oninput = update;
      update();
      return;
    }
    const progress = (x) =>
      Number.isInteger(record[x.id])
        ? Math.max(0, Math.min(record[x.id], x.steps.length))
        : 0;
    if (view === "projects") {
      app().innerHTML = `<h1>Applied projects</h1><p>Work through a design or experiment. These optional checkpoints stay separate from your ratings and mastery.</p><div class="grid">${projects.map((x) => tile(x.title, x.purpose + " · " + progress(x) + " of " + x.steps.length, "project:" + x.id)).join("")}</div>${btn("Transfer challenges", "nav:transfer")}`;
      return;
    }
    if (view === "project") {
      const x = projects.find((z) => z.id === id),
        n = progress(x),
        step = x.steps[n];
      app().innerHTML = `<article class="deck"><h1>${E(x.title)}</h1><p>${E(x.purpose)}</p><details><summary>Skills to review</summary><div class="actions">${x.lessons.map(link).join("")}</div></details><p>${E(x.model)}</p>
 ${x.lab ? '<section id="experiment" class="panel"></section>' : ""}
 ${x.steps
   .slice(0, n)
   .map(
     ([q, a, , why]) =>
       `<details><summary>✓ ${E(q)}</summary><p>${a} · ${E(why)}</p></details>`,
   )
   .join("")}
 <section class="panel" id="checkpoint" tabindex="-1">${n ? `<p>${E(x.steps[n - 1][3])}</p>` : ""}
 ${step ? `<h2>Step ${n + 1} of ${x.steps.length}</h2><form><label>${E(step[0])}<input required type="number" step="any" id="answer"></label><button class="primary">Check step</button><p role="status"></p></form>` : `<h2>Project complete</h2><p>Guided work · Test yourself on a fresh problem in the lesson.</p>${link(x.lessons.at(-1))}<button id="restart">Start over</button>`}</section>${btn("All projects", "nav:projects")}</article>`;
      if (x.lab)
        StepUp.explorer(
          StepUp.explore[x.lab],
          (record[x.id + "Lab"] ??= {}),
          save,
        );
      function move(i) {
        record[id] = i;
        save();
        show(view, id, query);
        $("#checkpoint").focus();
      }
      if (step)
        $("#checkpoint form").onsubmit = (e) => {
          e.preventDefault();
          if ($("#answer").valueAsNumber === step[1]) move(n + 1);
          else $("#checkpoint [role=status]").textContent = step[2];
        };
      else $("#restart").onclick = () => move(0);
      return;
    }
    const i = Math.max(
        0,
        transfers.findIndex((t) => !record[t.id]?.solved),
      ),
      x = transfers[i];
    const completed = transfers.filter((t) => record[t.id]?.solved);
    app().innerHTML = `<article class="deck"><h1>Transfer challenges</h1><p>Choose a method and calculate a result. First attempts are recorded separately from your ratings.</p><p>${completed.length} of ${transfers.length} solved · ${transfers.filter((t) => record[t.id]?.first === true).length} correct first time</p>
 ${
   completed.length === transfers.length
     ? `<h2>All contexts solved</h2>${completed.map((t) => `<p>${E(t.prompt)} ${t.key} · ${E(t.why)}</p>${link(t.lesson)}`).join("")}`
     : `<section class="panel"><h2>${E(x.prompt)}</h2><form><label>Method<select required><option value="">Choose a method</option>${transfers
         .map((t) => t.method)
         .sort()
         .map((m) => `<option>${E(m)}</option>`)
         .join(
           "",
         )}</select></label><label>Result<input required type="number" step="any" id="answer"></label><button class="primary">Check reasoning</button></form><div role="status" id="result"></div></section>`
 }</article>`;
    StepUp.challenges.contexts(app().querySelector("article"));
    if (!$("#answer")) return;
    $("#answer").form.onsubmit = (e) => {
      e.preventDefault();
      const ok =
        $("#app select").value === x.method &&
        $("#answer").valueAsNumber === x.key;
      record[x.id] = { first: record[x.id]?.first ?? ok, solved: ok };
      save();
      if (!ok) {
        $("#result").textContent =
          "Reconsider both the model and your calculation. This retry is for practice.";
        return;
      }
      e.target.hidden = true;
      $("#result").innerHTML =
        `<p>${E(x.method)} · ${x.key}</p><p>${E(x.why)}</p>${link(x.lesson)}<button id="another">Continue</button>`;
      $("#another").onclick = () => {
        show(view);
        $("#app h1").tabIndex = -1;
        $("#app h1").focus();
      };
    };
  }
  return { show, related, uses };
})();
