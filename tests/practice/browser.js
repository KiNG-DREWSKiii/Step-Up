() => {
  const find = (selector) => document.querySelector(selector);
  function filter(name, value) {
    const el = find('[data-filter="' + name + '"]');
    el.value = value;
    if (el.value !== String(value)) throw Error("Missing " + value);
    el.dispatchEvent(new Event("change", { bubbles: true }));
  }
  function click(name) {
    const el = find('[data-p="' + name + '"]');
    if (!el)
      throw Error(
        "Missing " + name + " in " + find("#app").innerText.slice(-300),
      );
    el.click();
  }
  function choose(text) {
    const el = [...document.querySelectorAll(".choice")].find(
      (x) => x.textContent.trim() === text,
    );
    if (!el)
      throw Error(
        "No choice " + text + " in " + find("#app").innerText.slice(-300),
      );
    el.click();
  }
  function submit(v) {
    find("[name=answer]").value = v;
    find("#response").requestSubmit();
  }
  function start(mode, id, seed = 0) {
    filter("mode", mode);
    filter("topic", id);
    if (mode !== "Review") filter("seed", seed);
    click("begin");
  }
  function done() {
    if (
      !find("#studio").innerText.includes("Practice complete") &&
      !find("#studio").innerText.includes("PRACTICE COMPLETE")
    )
      throw Error("Unfinished");
    click("back");
  }
  const { templates, generate } = StepUp.practice;
  const method = (ex, i = 0) => {
    choose(ex.methods[i]);
    click("next");
  };
  for (const t of templates) {
    const ex = generate(t.id, 4);
    for (let r = 0; r < ex.paths.length; r++) {
      start("Guided Practice", t.id, 4);
      method(ex, r);
      for (const step of ex.paths[r]) {
        const val = step.options[0];
        choose(
          Number.isFinite(Number(val))
            ? String(Number(Number(val).toPrecision(9))) +
                (step.unit ? " " + step.unit : "")
            : val,
        );
        click("next");
      }
      done();
    }
    if (t.model) {
      start("Visual Challenges", t.id, 4);
      const slider = find("#probe");
      slider.value = StepUp.challenge(ex, 0).target;
      slider.dispatchEvent(new Event("input", { bubbles: true }));
      click("probe");
      click("next");
      done();
    }
  }
  start("Independent Practice", "primitive");
  method(generate("primitive", 0));
  submit("2x^2+7x");
  if (!find(".bad")) throw Error("missing constant accepted");
  submit("7x+x*x*2+C");
  click("next");
  done();
  start("Review", "primitive");
  submit("7x+2x^2+C");
  click("next");
  done();
  if (StepUp.mastery.stats("primitive").review)
    throw Error("review still pending");
  start("Find the Error", "chain");
  document.querySelectorAll(".choice")[1].click();
  click("next");
  done();
  start("Technique Selection", "work");
  method(generate("work", 0), 1);
  done();
  start("Exam Mode", "dot");
  for (let i = 0; i < 3; i++) {
    if (i > 0 && find("[data-p=hint]")) throw Error("assistance during exam");
    if (i < 2) method(generate("dot", i));
    submit(String((2 + i) * 7 - 2));
    click("next");
  }
  if (!find("#studio").innerText.includes("5 of 5")) throw Error("exam score");
  done();
  return templates.length;
};
