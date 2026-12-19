StepUp.progress = (() => {
  let S;
  try {
    S =
      JSON.parse((StepUp.store ?? localStorage).getItem("stepup-rebuild-v3")) ||
      {};
  } catch {
    S = {};
  }
  S.done = S.done || {};
  S.review = S.review || {};
  S.days = S.days || {};
  const day = () => new Date().toLocaleDateString("en-CA");
  function save() {
    try {
      (StepUp.store ?? localStorage).setItem(
        "stepup-rebuild-v3",
        JSON.stringify(S),
      );
    } catch {}
  }
  return { S, day, save };
})();
