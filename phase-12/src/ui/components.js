StepUp.ui = (() => {
  const $ = (s) => document.querySelector(s);
  const esc = (s) =>
    String(s).replace(
      /[&<>"']/g,
      (c) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[c],
    );
  const E = esc;
  function btn(label, action, cls = "") {
    return `<button class="${cls}" data-act="${E(action)}">${E(label)}</button>`;
  }
  function tile(title, sub, action, meta = "") {
    return `<button class="tile" data-act="${E(action)}"><strong>${E(title)}</strong><span>${E(sub)}</span>${meta ? `<b>${E(meta)}</b>` : ""}</button>`;
  }
  return { $, E, btn, tile };
})();
