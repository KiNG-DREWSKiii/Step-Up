StepUp.account = () => {
  const { $, E } = StepUp.ui,
    { api, account: a, download } = StepUp.store;
  const root = $("#accounts");
  const password =
    '<label>Password<input type="password" name="password" minlength="12" maxlength="128" required autocomplete="current-password"></label>';
  root.innerHTML =
    (a?.id
      ? `<h2>${E(a.name)}</h2><p>${a.role} · Connected</p><form><button value="logout">Sign out</button></form><div id="classes"></div><details><summary>Delete account</summary><form>${password}<label><input required type="checkbox"> Permanently erase my records and any classes I own</label><button value="delete">Delete forever</button></form></details>`
      : `<h2>Guest mode</h2><p>Progress stays in this browser.${a ? " Accounts start separately." : " Accounts require the optional Step Up server."}</p>${a ? `<form><label>Username<input required autocomplete="username" name="name" pattern="[a-z0-9_\\-]{3,32}"></label>${password}<p>Use a pseudonym and at least 12 password characters.</p><button value="login">Sign in</button> <button value="signup">Register</button></form>` : ""}`) +
    '<p role="status"></p><button type="button" id="export">Export data</button>';
  if (a?.demo) {
    root.innerHTML = `<h2>Try the classroom</h2><p>Use synthetic data only. This browser’s class resets when staging restarts.</p>
    <form><button value="student">Open student demo</button><button value="instructor">Open instructor demo</button>${a.id ? '<button value="logout">Return to guest mode</button>' : ""}</form>
    ${a.id ? `<p>Viewing as ${E(a.role)}</p><div id="classes"></div>` : ""}<p role="status"></p><button id="export">Export data</button>`;
  }
  if (!a?.id) {
    const backup = document.createElement("section");
    root.after(backup);
    StepUp.backup.mount(backup);
  }
  const status = root.querySelector("[role=status]");
  const teacher = a?.role === "instructor";
  function task(j) {
    const ex = StepUp.practice.generate(j.skill, j.seed);
    const step = ex.paths[0].at(-1);
    return `<h3>${E(ex.template.topic)}</h3><p>${E(ex.problem)}</p>${j.record ? `<p>Submitted · ${E(j.record.answer)} · ${j.record.correct ? "Correct" : "Revisit this skill"}</p>` : `<form><input type="hidden" name="job" value="${j.id}"><label>${E(step.q)} ${E(step.unit)}<input required name="answer" maxlength="150"></label><small>Enter an expression without units. ${step.constant ? "Include +C." : step.exact ? "Give an exact integer." : "Use seven significant digits or more."} One submission.</small><button value="submit">Submit answer</button></form>`}`;
  }
  function summary(r) {
    const skills = [...new Set(r.jobs.map((j) => j.skill))];
    return `<p>Invitation · ${r.code} · ${r.size} enrolled</p><form><input type="hidden" name="room" value="${r.code}"><label>Skill<select name="skill">${StepUp.practice.templates.map((t) => `<option value="${t.id}">${E(t.course + " · " + t.topic)}</option>`).join("")}</select></label><button value="assign">Assign variant</button></form>${skills
      .map((id) => {
        const jobs = r.jobs.filter((j) => j.skill === id),
          records = jobs.flatMap((j) => j.records);
        return `<details><summary>${E(StepUp.training.find(id).topic)} · ${records.filter((x) => x.correct).length} correct / ${records.length} submitted / ${jobs.length * r.size} assigned</summary>${jobs.map((j) => `<strong>Task ${j.id}</strong>${j.records.map((x) => `<p>${E(x.name)} · Seed ${x.seed} · ${E(x.answer)} · ${x.correct ? "Correct" : "Review"}</p>`).join("")}`).join("")}</details>`;
      })
      .join("")}`;
  }
  function render(rows) {
    root.querySelector("#classes").innerHTML =
      `<h2>Private classes</h2><form ${a.demo ? "hidden" : ""}><label>${teacher ? "Class title" : "Invitation code"}<input name="${teacher ? "title" : "room"}" required maxlength="80"></label><button value="${teacher ? "room" : "join"}">${teacher ? "Create" : "Join"}</button><button value="classes" formnovalidate>Refresh</button></form>${rows.map((r) => `<hr><h2>${E(r.title)}</h2>${teacher ? summary(r) : r.jobs.map(task).join("")}`).join("")}`;
  }
  const error = (e) => (status.textContent = e.message);
  if (a?.id) api("classes").then(render).catch(error);
  $("#export").onclick = async () => {
    try {
      download(a?.id ? await api("classes") : []);
    } catch (e) {
      download([]);
      error(Error("Exported progress only. Classes unavailable."));
    }
  };
  root.onsubmit = async (e) => {
    e.preventDefault();
    const action = e.submitter.value;
    if (StepUp.store.busy) return error(Error("Saving changes. Please retry."));
    const fields = Object.fromEntries(new FormData(e.target));
    e.submitter.disabled = true;
    try {
      const switching = a?.demo && ["student", "instructor"].includes(action);
      const reply = switching
        ? await api("demo", { role: action })
        : await api(action, fields);
      if (Array.isArray(reply)) {
        render(reply);
        status.textContent = "Class records updated.";
      } else location.reload();
    } catch (e) {
      error(e);
    } finally {
      e.submitter.disabled = false;
    }
  };
};
