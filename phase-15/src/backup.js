// Keep the synchronous store for existing lessons. IndexedDB holds a recoverable
// structured copy. A restore stages a whole generation before switching readers.
StepUp.backup = (() => {
  const keys = [
    "rebuild-v3",
    "semester-v1",
    "assessment-v1",
    "practice-v1",
  ].map((k) => "stepup-" + k);
  const base = location.pathname.includes("/phase-15/")
    ? "preview15:"
    : location.pathname.includes("/phase-14/")
      ? "preview14:"
      : location.pathname.includes("/phase-13/")
        ? "preview13:"
        : location.pathname.includes("/phase-12/")
          ? "preview12:"
          : location.pathname.includes("/phase-11/")
            ? "preview11:"
            : location.pathname.includes("/phase-10/")
              ? "preview10:"
              : location.pathname.includes("/phase-9/")
                ? "preview9:"
                : "";
  const pointer = base + "stepup-active";
  let slot = "";
  const warn = (message) =>
    (document.querySelector("#sync").textContent = message);
  try {
    slot = localStorage.getItem(pointer) || "";
  } catch {
    warn("Storage is blocked. Export this session before leaving.");
  }
  const prefix = base + slot;
  function migrate() {
    if (!base || slot) return;
    try {
      if (localStorage.getItem(base + "initialized")) return;
      const source =
        base === "preview15:" && localStorage.getItem("preview14:initialized")
          ? "preview14:" +
            (localStorage.getItem("preview14:stepup-active") || "")
          : ["preview15:", "preview14:"].includes(base) &&
              localStorage.getItem("preview13:initialized")
            ? "preview13:" +
              (localStorage.getItem("preview13:stepup-active") || "")
            : ["preview15:", "preview14:", "preview13:"].includes(base) &&
                localStorage.getItem("preview12:initialized")
              ? "preview12:" +
                (localStorage.getItem("preview12:stepup-active") || "")
              : [
                    "preview15:",
                    "preview14:",
                    "preview13:",
                    "preview12:",
                  ].includes(base) &&
                  localStorage.getItem("preview11:initialized")
                ? "preview11:" +
                  (localStorage.getItem("preview11:stepup-active") || "")
                : [
                      "preview15:",
                      "preview14:",
                      "preview13:",
                      "preview12:",
                      "preview11:",
                    ].includes(base) &&
                    localStorage.getItem("preview10:initialized")
                  ? "preview10:" +
                    (localStorage.getItem("preview10:stepup-active") || "")
                  : base !== "preview9:" &&
                      localStorage.getItem("preview9:initialized")
                    ? "preview9:" +
                      (localStorage.getItem("preview9:stepup-active") || "")
                    : localStorage.getItem("preview8:initialized")
                      ? "preview8:"
                      : "";
      for (const key of keys) {
        const raw = localStorage.getItem(source + key);
        if (raw !== null && localStorage.getItem(prefix + key) === null)
          localStorage.setItem(prefix + key, raw);
      }
      localStorage.setItem(base + "initialized", "1");
    } catch {
      warn(
        "Could not copy earlier progress. You can still practice and export.",
      );
    }
  }
  function snapshot() {
    return Object.fromEntries(
      keys.map((k) => [k, StepUp.store.getItem(k) ?? null]),
    );
  }
  function structured(raw) {
    if (!raw || !keys.every((k) => Object.hasOwn(raw, k)))
      throw Error("Choose a Step Up guest export.");
    return Object.fromEntries(
      keys.map((k) => {
        const v = raw[k];
        if (v !== null && typeof v !== "string") throw Error("Invalid record.");
        return [k, JSON.parse(v)];
      }),
    );
  }
  function validate(raw) {
    const records = structured(raw);
    const invalid = () => {
      throw Error(
        "Invalid or incompatible Step Up progress. No changes saved.",
      );
    };
    function inspect(v, depth = 0) {
      if (depth > 32) invalid();
      if (
        typeof v === "string" &&
        /<\/?[a-z][^>]*>|["']\s*(on\w+|style|src|href)\s*=/i.test(v)
      )
        invalid();
      if (v && typeof v === "object")
        for (const [k, x] of Object.entries(v)) {
          if (
            ["__proto__", "constructor", "prototype"].includes(k) ||
            /[<>]/.test(k)
          )
            invalid();
          inspect(x, depth + 1);
        }
    }
    inspect(records);
    for (const v of Object.values(records))
      if (v !== null && (typeof v !== "object" || Array.isArray(v))) invalid();
    const p = records[keys[1]],
      r = records[keys[2]];
    const item = (x) =>
      x &&
      StepUp.training.find(x.id) &&
      Number.isInteger(x.seed) &&
      x.seed >= 0 &&
      x.seed < 25;
    if (p) {
      if (
        !Array.isArray(p.courses) ||
        !p.courses.every((c) => Object.hasOwn(StepUp.curriculum.courses, c)) ||
        !Array.isArray(p.sessions) ||
        !p.sessions.every(item) ||
        !p.units ||
        !p.days ||
        !Number.isFinite(p.goal)
      )
        invalid();
      if (p.practice && !item(p.practice)) invalid();
      if (
        p.passport &&
        (!Array.isArray(p.passport.probes) ||
          !p.passport.probes.every(item) ||
          !p.passport.status ||
          !p.passport.topics)
      )
        invalid();
    }
    if (r && (!Array.isArray(r.history) || !r.history.every(item) || !r.seen))
      invalid();
    if (!Object.values(records).some(Boolean)) invalid();
    return records;
  }
  let db;
  function open() {
    return (db ??= new Promise((resolve, reject) => {
      const req = indexedDB.open(base + "stepup-progress", 1);
      req.onupgradeneeded = () => req.result.createObjectStore("snapshots");
      req.onsuccess = () => resolve(req.result);
      req.onerror = req.onblocked = () =>
        reject(Error("IndexedDB unavailable"));
    }));
  }
  async function transaction(write) {
    const database = await open();
    return new Promise((resolve, reject) => {
      const tx = database.transaction(
        "snapshots",
        write ? "readwrite" : "readonly",
      );
      const store = tx.objectStore("snapshots");
      const req = write
        ? store.put({ time: Date.now(), records: write }, "latest")
        : store.get("latest");
      tx.oncomplete = () => resolve(req.result);
      tx.onabort = () => reject(Error("Snapshot unavailable"));
    });
  }
  async function mirror() {
    try {
      const raw = snapshot();
      if (Object.values(raw).some(Boolean)) await transaction(structured(raw));
    } catch {
      if (!document.querySelector("#sync").textContent)
        warn("Backup unavailable. Export your progress before leaving.");
    }
  }
  function restore(raw) {
    validate(raw);
    if (StepUp.store.account?.id) throw Error("Switch to guest mode first.");
    if (
      !confirm(
        "Replace guest progress in this browser? Export your current progress first.",
      )
    )
      return;
    const next = slot === "A:" ? "B:" : "A:";
    try {
      if ((localStorage.getItem(pointer) || "") !== slot) throw Error();
      for (const k of keys) {
        if (raw[k] === null) localStorage.removeItem(base + next + k);
        else localStorage.setItem(base + next + k, raw[k]);
      }
      localStorage.setItem(pointer, next);
    } catch {
      throw Error("Could not save. Check storage space and reload.");
    }
    history.replaceState(null, "", location.pathname + location.search);
    location.reload();
  }
  function mount(root) {
    root.innerHTML = `<details><summary>Restore guest progress</summary><p>Use your own trusted Step Up export. Restoring replaces practice, passport and ratings on this device. Close other tabs first. Classroom data is excluded.</p><label>Import JSON<input type="file" accept=".json,application/json"></label><button type="button">Recover local backup</button><p role="status"></p></details><div id="cloud"></div>`;
    const error = (e) =>
      (root.querySelector("[role=status]").textContent = e.message);
    root.querySelector("input").onchange = async (e) => {
      try {
        const f = e.target.files[0];
        if (!f) return;
        if (f.size > 10000000) throw Error("File exceeds 10 MB.");
        restore(JSON.parse(await f.text()).snapshot);
      } catch (e) {
        error(e);
      }
    };
    root.querySelector("button").onclick = async () => {
      try {
        const copy = await transaction();
        if (!copy) throw Error("No backup found in this browser.");
        restore(
          Object.fromEntries(
            keys.map((k) => [
              k,
              copy.records[k] === null ? null : JSON.stringify(copy.records[k]),
            ]),
          ),
        );
      } catch (e) {
        error(e);
      }
    };
    StepUp.cloud?.mount(root.querySelector("#cloud"));
  }
  return { prefix, migrate, mirror, snapshot, mount, restore, validate };
})();
if (
  /\/phase-(9|10|11|12|13|14|15)\/$/.test(location.pathname) &&
  !document.querySelector("#account") &&
  "serviceWorker" in navigator
) {
  navigator.serviceWorker.register("./offline.js").catch(() => {
    document.querySelector("#sync").textContent =
      "Offline practice unavailable. Keep this tab open.";
  });
}
