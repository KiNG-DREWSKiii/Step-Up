StepUp.reasonUI = (() => {
  const { E, btn } = StepUp.ui;
  const { annotations, proofs } = StepUp.reasoning;
  function inspect(id) {
    const rows = annotations[id];
    if (!rows) return "";
    const m = StepUp.lessons.get(id);
    return `<details class="inspector"><summary>Read this equation</summary><p class="law math">${E(m.formula)}</p>${rows
      .map(([token, name, meaning, example, target]) => {
        const related = [
          ...new Set([target, ...StepUp.teaching.prerequisites(target)]),
        ];
        return `<details><summary><strong>${E(token)}</strong> · ${E(name)}</summary><p>${E(meaning)}</p><p>${E(example)}</p><div class="actions">${related.map((k) => btn(StepUp.lessons.get(k).title, "study:" + k)).join("")}</div></details>`;
      })
      .join("")}<p>${E(m.condition)}</p></details>`;
  }
  function guided(session) {
    if (
      session.format !== "Guided Practice" ||
      session.exam ||
      session.assignment
    )
      return "";
    const id = Object.keys(annotations).find(
      (k) => StepUp.lessons.get(k).skills[0] === session.ex.id,
    );
    return id ? inspect(id) : "";
  }
  function preference(id, root) {
    const task = proofs.find((t) => t.lesson === id);
    if (!task) return;
    const { p, save } = StepUp.semester;
    const state = ((p.argumentsV1 ??= {})[task.id] ??= {});
    const label = document.createElement("label");
    label.innerHTML =
      '<input type="checkbox"> On Check, let me write my proof steps before seeing choices';
    const toggle = label.querySelector("input");
    toggle.checked = !!state.cover;
    toggle.onchange = () => {
      state.cover = toggle.checked;
      save();
    };
    root.append(label);
  }
  function mount(id, root) {
    const task = proofs.find((x) => x.lesson === id);
    if (!task) return;
    const { p, save } = StepUp.semester;
    const state = ((p.argumentsV1 ??= {})[task.id] ??= {});
    // Preserve each argument independently when comparing strategies.
    if (!Array.isArray(state.positions)) {
      state.positions = [];
      if (task.routes[state.route]) state.positions[state.route] = state.step;
    }
    const panel = document.createElement("section");
    panel.className = "argument";
    root.append(panel);
    function draw(focus = false) {
      const index =
        Number.isInteger(state.route) && task.routes[state.route]
          ? state.route
          : 0;
      const [, steps] = task.routes[index];
      const n =
        Number.isInteger(state.step) &&
        state.step >= 0 &&
        state.step <= steps.length
          ? state.step
          : 0;
      const current = steps[n];
      const key = index + "-" + n;
      const notes = (state.notes ??= {});
      const decisions = (state.decisions ??= {});
      panel.innerHTML = `<h2 tabindex="-1">Build a proof</h2><p>${E(task.claim)}</p><p><strong>Given</strong> · ${E(task.given)}</p>
 <small>Choose justified statements along an authored route. Other proofs may work. No rating or formal proof certification.</small>
 ${task.routes.length > 1 ? `<label>Strategy<select>${task.routes.map(([name], i) => `<option value="${i}" ${index === i ? "selected" : ""}>${E(name)}</option>`).join("")}</select></label>` : ""}
 ${steps
   .slice(0, n)
   .map(
     ([role, , right, , ,], i) =>
       `<p class="claim"><strong>${E(role)}</strong> · ${E(right)} <small>${E(steps[i][4])}</small>${notes[index + "-" + i] ? `<small>Your reasoning · ${E(notes[index + "-" + i])} (ungraded)</small>` : ""}</p>`,
   )
   .join("")}
 ${current ? `<h3 tabindex="-1">${n + 1} / ${steps.length} · ${E(current[0])}</h3><p>${E(current[1])}</p><label>Why does the step follow? (optional)<textarea maxlength="480" id="justify">${E(notes[key] || "")}</textarea></label><small>Saved for self-review. Only the choices are checked.</small><button type="button" id="cover">${state.cover ? "Show choices" : "Hide choices until I am ready"}</button><div class="claims" ${state.cover ? "hidden" : ""}></div>` : '<h3 tabindex="-1">Argument complete</h3>'}
 <p role="status"></p><button type="button" class="restart">Start this route over</button>`;
      const update = (route, step) => {
        state.positions[route] = step;
        Object.assign(state, { route, step });
        save();
        draw(true);
      };
      if (current) {
        const note = panel.querySelector("#justify");
        note.oninput = () => {
          notes[key] = note.value;
          save();
        };
        const cover = panel.querySelector("#cover"),
          box = panel.querySelector(".claims");
        cover.onclick = () => {
          if (!box.hidden) state.cover = true;
          box.hidden = !box.hidden;
          cover.textContent = box.hidden
            ? "Show choices"
            : "Hide choices until I am ready";
          save();
          (box.hidden ? note : box.querySelector("button")).focus();
        };
        const choices = [current[2], current[3]];
        if (Math.random() < 0.5) choices.reverse();
        for (const choice of choices) {
          const b = document.createElement("button");
          b.textContent = choice;
          b.onclick = () => {
            decisions[key] ??= {
              first: choice === current[2],
              drafted: !!notes[key]?.trim(),
            };
            save();
            if (choice === current[2]) update(index, n + 1);
            else
              panel.querySelector("[role=status]").textContent =
                "This step does not follow. " + current[4];
          };
          panel.querySelector(".claims").append(b);
        }
      }
      const select = panel.querySelector("select");
      if (select)
        select.onchange = () => {
          const route = Number(select.value);
          update(route, state.positions[route] ?? 0);
        };
      panel.querySelector(".restart").onclick = () => update(index, 0);
      if (focus) panel.querySelector("h3").focus();
    }
    draw();
  }
  return { inspect, guided, mount, preference };
})();
