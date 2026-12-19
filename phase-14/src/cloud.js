// Optional Supabase Auth + PostgREST. No persistent session, automatic upload or third-party JS.
StepUp.cloud = (() => {
  function client(url, key, send = fetch) {
    if (
      !/^https:\/\/[a-z0-9-]+\.supabase\.co$|^http:\/\/(localhost|127\.0\.0\.1):54321$/.test(
        url,
      ) ||
      !key
    )
      throw Error("Invalid cloud configuration");
    let token = "",
      revision;
    async function request(path, body, auth = true) {
      if (auth && !token) throw Error("Sign in first.");
      const res = await send(url + path, {
        method: body ? "POST" : "GET",
        headers: {
          apikey: key,
          "Content-Type": "application/json",
          ...(auth ? { Authorization: "Bearer " + token } : {}),
        },
        credentials: "omit",
        cache: "no-store",
        redirect: "error",
        referrerPolicy: "no-referrer",
        body: body ? JSON.stringify(body) : undefined,
      });
      if (!res.ok) {
        if (res.status === 401) token = "";
        throw Error(
          path.endsWith("save_progress")
            ? "Upload failed. Check for a newer revision before trying again."
            : "Request failed. Check your sign-in and connection.",
        );
      }
      return res.status === 204 ? null : res.json();
    }
    async function login(email, password, register = false) {
      token = "";
      revision = undefined;
      const data = await request(
        "/auth/v1/" + (register ? "signup" : "token?grant_type=password"),
        { email, password },
        false,
      );
      token = data.access_token || "";
      return !!token;
    }
    async function read() {
      const rows = await request(
        "/rest/v1/student_progress?select=revision,snapshot",
      );
      if (rows.length > 1) throw Error("Unexpected progress records.");
      revision = rows[0]?.revision ?? 0;
      return rows[0]?.snapshot;
    }
    async function save(snapshot) {
      if (revision === undefined) throw Error("Check the cloud copy first.");
      revision = await request("/rest/v1/rpc/save_progress", {
        expected: revision,
        payload: snapshot,
      });
      return revision;
    }
    async function close(remove = false) {
      try {
        await request(
          remove
            ? "/rest/v1/rpc/delete_my_account"
            : "/auth/v1/logout?scope=local",
          {},
        );
      } finally {
        token = "";
        revision = undefined;
      }
    }
    return { login, read, save, close };
  }
  let session;
  function mount(root) {
    const meta = document.querySelector('meta[name="stepup-cloud"]');
    if (!meta || StepUp.store.account) return;
    const api = (session ??= client(meta.content, meta.dataset.key));
    root.innerHTML = `<details><summary>Optional cloud backup</summary><p>Use a personal device. Your local progress remains after sign-out. Uploading sends your passport and practice records to this project. Export before replacing either copy.</p><form><label>Email<input required type="email" autocomplete="username" name="email"></label><label>Password<input required minlength="12" name="password" type="password" autocomplete="current-password"></label><button>Sign in</button><button value="new">Create account</button></form><div class="actions"><button data-cloud="check">Check cloud copy</button><button data-cloud="pull">Restore cloud copy</button><button data-cloud="push">Upload local copy</button><button data-cloud="export">Export cloud data</button><button data-cloud="logout">Sign out</button><button data-cloud="delete">Delete cloud account</button></div><p role="status"></p></details>`;
    const status = root.querySelector("[role=status]");
    const run = async (action) => {
      const buttons = root.querySelectorAll("button");
      buttons.forEach((b) => (b.disabled = true));
      try {
        status.textContent = await action();
      } catch (e) {
        status.textContent = e.message;
      } finally {
        buttons.forEach((b) => (b.disabled = false));
      }
    };
    root.querySelector("form").onsubmit = (e) => {
      e.preventDefault();
      const { email, password } = e.target.elements;
      run(async () => {
        const logged = await api.login(
          email.value,
          password.value,
          e.submitter.value === "new",
        );
        password.value = "";
        return logged
          ? "Signed in. Check the cloud copy before uploading."
          : "Check your email to confirm, then sign in.";
      });
    };
    root.onclick = (e) => {
      const action = e.target.dataset.cloud;
      if (!action) return;
      run(async () => {
        if (action === "check")
          return (await api.read())
            ? "Cloud progress found. Compare exports before replacing it."
            : "No cloud progress yet.";
        if (action === "push") {
          const raw = StepUp.backup.snapshot();
          StepUp.backup.validate(raw);
          if (
            !confirm(
              "Replace cloud progress with this browser’s guest progress?",
            )
          )
            return "Cancelled.";
          return "Saved cloud revision " + (await api.save(raw));
        }
        if (action === "delete" || action === "logout") {
          if (
            action === "delete" &&
            !confirm(
              "Permanently delete this cloud account and all its saved progress?",
            )
          )
            return "Cancelled.";
          await api.close(action === "delete");
          return action === "delete" ? "Cloud account deleted." : "Signed out.";
        }
        const snapshot = await api.read();
        if (!snapshot) return "No cloud progress yet.";
        if (action === "pull") {
          StepUp.backup.restore(snapshot);
          return "Restore requested.";
        }
        const a = document.createElement("a");
        a.href = URL.createObjectURL(
          new Blob([JSON.stringify({ snapshot })], {
            type: "application/json",
          }),
        );
        a.download = "step-up-cloud.json";
        a.click();
        setTimeout(() => URL.revokeObjectURL(a.href), 1000);
        return "Exported cloud progress.";
      });
    };
  }
  return { client, mount };
})();
