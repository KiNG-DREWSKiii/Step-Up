StepUp.store = (() => {
  const state = document.querySelector("#account");
  const account = state && JSON.parse(state.textContent);
  const signed = !!account?.id;
  const data = account?.data || {};
  const status = document.querySelector("#sync");
  if (account?.demo) {
    const banner = document.createElement("button");
    banner.className = "demoBanner";
    banner.dataset.act = "nav:profile";
    banner.textContent =
      "Demo · " +
      (account.role || "Guest") +
      " · Synthetic data only · Switch role →";
    status.before(banner);
  }
  let pending = false,
    saving = false,
    failed = false;
  async function api(path, fields = {}) {
    const response = await fetch("./" + path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...fields, id: account.id }),
    });
    const reply = await response.json();
    if (!response.ok) throw Error(reply.error);
    return reply;
  }
  async function flush() {
    if (!signed || saving || failed) return;
    saving = true;
    status.textContent = "Saving…";
    try {
      while (pending) {
        pending = false;
        account.revision = (
          await api("save", { revision: account.revision, data })
        ).revision;
      }
      status.textContent = "";
    } catch (e) {
      failed = true;
      status.textContent =
        "Changes unsaved. " + e.message + " Open Profile to export.";
    } finally {
      saving = false;
    }
  }
  window.addEventListener("beforeunload", (e) => {
    if (signed && (pending || saving || failed)) {
      e.preventDefault();
      e.returnValue = true;
    }
  });
  window.addEventListener("pageshow", (e) => {
    if (e.persisted && state) location.reload();
  });
  const { prefix, migrate, mirror } = StepUp.backup;
  if (!signed) {
    migrate();
    queueMicrotask(mirror);
  }
  function getItem(k) {
    if (signed) return data[k];
    try {
      return data[k] ?? localStorage.getItem(prefix + k);
    } catch {
      return null;
    }
  }
  function setItem(k, v) {
    data[k] = v;
    if (signed) {
      pending = true;
      flush();
      return;
    }
    try {
      localStorage.setItem(prefix + k, v);
      delete data[k];
    } catch (e) {
      status.textContent =
        "Device storage unavailable. Export your progress before leaving.";
    } finally {
      mirror();
    }
  }
  function download(classes) {
    const keys = [
      "rebuild-v3",
      "semester-v1",
      "assessment-v1",
      "practice-v1",
      "assignments-v1",
    ].map((n) => "stepup-" + n);
    const snapshot = Object.fromEntries(keys.map((k) => [k, getItem(k)]));
    const a = document.createElement("a");
    a.href = URL.createObjectURL(
      new Blob(
        [
          JSON.stringify(
            { name: account?.name, role: account?.role, classes, snapshot },
            null,
            2,
          ),
        ],
        { type: "application/json" },
      ),
    );
    a.download = "step-up.json";
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
  }
  return {
    getItem,
    setItem,
    api,
    account,
    download,
    get busy() {
      return !failed && (pending || saving);
    },
  };
})();
