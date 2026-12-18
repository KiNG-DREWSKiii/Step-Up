// A local assignment record contains no account identifiers or remote calls.
StepUp.classroom = (() => {
  const { templates, levels } = StepUp.practice;
  const key = "stepup-assignments-v1";
  let tasks = [];
  try {
    tasks = JSON.parse((StepUp.store ?? localStorage).getItem(key)) || [];
  } catch {}
  let temporary = false;
  function save() {
    try {
      (StepUp.store ?? localStorage).setItem(key, JSON.stringify(tasks));
    } catch {
      temporary = true;
    }
  }
  function variant(code, skill, due) {
    let hash = 2166136261;
    for (const c of JSON.stringify([code.trim(), skill, due]))
      hash = Math.imul(hash ^ c.charCodeAt(0), 16777619);
    return (hash >>> 0) % 25;
  }
  function eligible(course, unit, min, max) {
    return templates.filter(
      (t) =>
        t.course === course &&
        (!unit || t.unit === unit) &&
        levels.indexOf(t.level) >= min &&
        levels.indexOf(t.level) <= max,
    );
  }
  function assign({ course, unit, min, max, skills, due, code }) {
    const available = eligible(course, unit, min, max);
    if (
      !Number.isInteger(min) ||
      !Number.isInteger(max) ||
      min < 0 ||
      max >= levels.length ||
      min > max ||
      !code.trim() ||
      !/^\d{4}-\d\d-\d\d$/.test(due) ||
      !Number.isFinite(Date.parse(due)) ||
      new Date(due).toISOString().slice(0, 10) !== due ||
      !skills.length ||
      skills.some((id) => !available.some((t) => t.id === id))
    )
      throw Error("Select a student code, date and matching skills.");
    const task = {
      course,
      unit,
      min,
      max,
      due,
      code: code.trim(),
      items: [...new Set(skills)].map((id) => ({
        id,
        seed: variant(code, id, due),
      })),
    };
    tasks.push(task);
    save();
    return task;
  }
  function finish(item, attempts) {
    if (item.completed) return;
    const first = attempts.filter((a) => a.first);
    item.completed = Date.now();
    item.summary = {
      decisions: first.length,
      correct: first.filter((a) => a.right).length,
      assisted: first.filter((a) => a.help).length,
    };
    save();
  }
  function summaries() {
    const rows = new Map();
    for (const task of tasks)
      for (const item of task.items) {
        if (!rows.has(item.id))
          rows.set(item.id, {
            id: item.id,
            assigned: 0,
            finished: 0,
            correct: 0,
            decisions: 0,
            assisted: 0,
          });
        const row = rows.get(item.id);
        row.assigned++;
        if (item.completed) {
          row.finished++;
          for (const key of ["correct", "decisions", "assisted"])
            row[key] += item.summary[key];
        }
      }
    return [...rows.values()];
  }
  return {
    summaries,
    tasks,
    variant,
    eligible,
    assign,
    finish,
    get temporary() {
      return temporary;
    },
  };
})();
