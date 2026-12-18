// A local assignment record contains no account identifiers or remote calls.
StepUp.classroom = (() => {
  const { templates, levels } = StepUp.practice;
  const key = "stepup-assignments-v1";
  let tasks = [];
  try {
    tasks = JSON.parse(localStorage.getItem(key)) || [];
  } catch {}
  let temporary = false;
  function save() {
    try {
      localStorage.setItem(key, JSON.stringify(tasks));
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
  return {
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
