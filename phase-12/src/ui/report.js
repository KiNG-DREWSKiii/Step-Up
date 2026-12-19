// Only a reproducible exercise reference and a selected category leave the page.
StepUp.report = (
  id,
  seed,
  step,
  route = 0,
) => `<details class="report"><summary>Report a problem</summary><p>Download a report to share with your instructor. It contains the exercise reference and category only. Nothing is sent automatically.</p><label>Issue <select><option>Ambiguous wording</option><option>Answer or grading</option><option>Hint or explanation</option><option>Visual model</option><option>Another valid method</option></select></label>
<button type="button" data-report="${StepUp.ui.E(JSON.stringify({ version: 9, id, seed, step, route }))}">Download report</button></details>`;
document.addEventListener("click", (e) => {
  const raw = e.target.dataset.report;
  if (!raw) return;
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob(
      [
        JSON.stringify({
          ...JSON.parse(raw),
          issue: e.target.closest("details").querySelector("select").value,
        }),
      ],
      { type: "application/json" },
    ),
  );
  a.download = "step-up-report.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
});
