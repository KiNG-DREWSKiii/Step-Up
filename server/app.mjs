import { createServer } from "node:http";
import { DatabaseSync } from "node:sqlite";
import { randomBytes, createHash, scrypt, timingSafeEqual } from "node:crypto";
import { promisify } from "node:util";
import { readFileSync, existsSync } from "node:fs";
import S from "./catalog.mjs";

const random = () => randomBytes(32).toString("hex");
const hash = (x) => createHash("sha256").update(x).digest("hex");
const derive = (pass, salt) =>
  promisify(scrypt)(pass, salt, 64, { N: 32768, maxmem: 64 * 1024 ** 2 });
function check(ok, status = 400, message = "Invalid request") {
  if (!ok) throw Object.assign(Error(message), { status });
}
export function app(file, base, demoFactory) {
  if (demoFactory && file !== ":memory:")
    throw Error("Demonstration requires an isolated in-memory database");
  const db = new DatabaseSync(file);
  db.exec(`PRAGMA foreign_keys=ON;
CREATE TABLE IF NOT EXISTS users(id TEXT PRIMARY KEY,name TEXT UNIQUE,role TEXT,salt TEXT,digest BLOB,revision INTEGER DEFAULT 0,data TEXT DEFAULT '{}');
CREATE TABLE IF NOT EXISTS sessions(token TEXT PRIMARY KEY,user TEXT REFERENCES users ON DELETE CASCADE,expires INTEGER);
CREATE TABLE IF NOT EXISTS rooms(code TEXT PRIMARY KEY,title TEXT,owner TEXT REFERENCES users ON DELETE CASCADE);
CREATE TABLE IF NOT EXISTS members(room TEXT REFERENCES rooms ON DELETE CASCADE,user TEXT REFERENCES users ON DELETE CASCADE,PRIMARY KEY(room,user));
CREATE TABLE IF NOT EXISTS jobs(id INTEGER PRIMARY KEY,room TEXT REFERENCES rooms ON DELETE CASCADE,skill TEXT);
CREATE TABLE IF NOT EXISTS results(job INTEGER REFERENCES jobs ON DELETE CASCADE,user TEXT REFERENCES users ON DELETE CASCADE,answer TEXT,correct INTEGER,submitted INTEGER,PRIMARY KEY(job,user));`);
  const statement = (sql) => db.prepare(sql);
  const one = (sql, ...args) => statement(sql).get(...args);
  const all = (sql, ...args) => statement(sql).all(...args);
  const run = (sql, ...args) => statement(sql).run(...args);
  const seed = (job, user) =>
    parseInt(hash(job + ":" + user).slice(0, 8), 16) % 25;
  const demo = demoFactory?.(db, seed);
  function classes(u) {
    const teacher = u.role === "instructor";
    const rooms = teacher
      ? all("SELECT * FROM rooms WHERE owner=?", u.id)
      : all(
          "SELECT code,title FROM rooms JOIN members ON room=code WHERE user=?",
          u.id,
        );
    return rooms.map((r) => {
      const jobs = all("SELECT * FROM jobs WHERE room=?", r.code);
      const size = one("SELECT count(*) n FROM members WHERE room=?", r.code).n;
      return {
        ...r,
        size,
        jobs: jobs.map((j) =>
          teacher
            ? {
                ...j,
                records: all(
                  "SELECT user,name,answer,correct,submitted FROM results JOIN users ON results.user=users.id WHERE job=?",
                  j.id,
                ).map(({ user, ...row }) => ({
                  ...row,
                  seed: seed(j.id, user),
                })),
              }
            : {
                ...j,
                seed: seed(j.id, u.id),
                record: one(
                  "SELECT answer,correct,submitted FROM results WHERE user=? AND job=?",
                  u.id,
                  j.id,
                ),
              },
        ),
      };
    });
  }
  const limits = new Map();
  const server = createServer(async (req, res) => {
    const origin = base || "http://127.0.0.1:" + server.address().port;
    const path = req.url.split("?")[0];
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader(
      "Content-Security-Policy",
      "default-src 'self'; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'; base-uri 'none'; form-action 'self'; object-src 'none'",
    );
    const send = (data) => {
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify(data));
    };
    try {
      check(req.headers.host === new URL(origin).host, 403);
      const token = hash(
        req.headers.cookie?.match(/(?:^|; )stepup=([a-f0-9]{64})/)?.[1] || "",
      );
      const user = () =>
        one(
          "SELECT users.* FROM users JOIN sessions ON user=id WHERE token=? AND expires>?",
          token,
          Date.now(),
        );
      if (req.method === "GET") {
        if (["/", "/index.html"].includes(path)) {
          const u = user();
          const state = u
            ? {
                id: u.id,
                name: u.name,
                role: u.role,
                revision: u.revision,
                data: JSON.parse(u.data),
              }
            : {};
          if (demo) state.demo = true;
          res.setHeader("Content-Type", "text/html; charset=utf-8");
          return res.end(
            readFileSync("index.html", "utf8").replace(
              "<!--account-->",
              () =>
                `<script type="application/json" id="account">${JSON.stringify(state).replaceAll("<", "\\u003c")}</script>`,
            ),
          );
        }
        check(
          /^\/src\/[\w/-]+\.(js|css)$/.test(path) && existsSync("." + path),
          404,
        );
        res.setHeader(
          "Content-Type",
          path.endsWith(".js") ? "text/javascript" : "text/css",
        );
        return res.end(readFileSync("." + path));
      }
      check(
        req.method === "POST" &&
          req.headers.origin === origin &&
          req.headers["content-type"] === "application/json",
        403,
      );
      let bytes = 0,
        parts = [];
      for await (const part of req) {
        bytes += part.length;
        check(bytes <= 4 * 1024 ** 2, 413, "Save exceeds 4 MiB");
        parts.push(part);
      }
      let b;
      try {
        b = JSON.parse(Buffer.concat(parts));
      } catch {}
      check(b && typeof b === "object");
      const u = user();
      function issue(id, cookies = []) {
        const key = random();
        run(
          "DELETE FROM sessions WHERE token=? OR expires<=?",
          token,
          Date.now(),
        );
        run(
          "INSERT INTO sessions VALUES(?,?,?)",
          hash(key),
          id,
          Date.now() + 86400000,
        );
        res.setHeader("Set-Cookie", [
          ...cookies,
          `stepup=${key}; Path=/; HttpOnly; SameSite=Strict; Max-Age=86400${origin.startsWith("https:") ? "; Secure" : ""}`,
        ]);
      }
      if (demo && path === "/demo") {
        check(["student", "instructor"].includes(b.role));
        const selected = demo(req.headers.cookie || "", b.role);
        check(selected, 429, "Demo capacity reached.");
        issue(selected.id, [
          `sandbox=${selected.key}; Path=/; HttpOnly; SameSite=Strict${origin.startsWith("https:") ? "; Secure" : ""}`,
        ]);
        return send({});
      }
      if (demo)
        check(
          ["/save", "/logout", "/classes", "/submit", "/assign"].includes(path),
          403,
          "This action is disabled in the demonstration.",
        );
      if (["/login", "/signup", "/delete"].includes(path)) {
        const addr = req.socket.remoteAddress;
        let l = limits.get(addr);
        if (!l || l.until < Date.now())
          limits.set(addr, (l = { until: Date.now() + 60000, n: 0 }));
        check(++l.n <= 20, 429, "Too many attempts. Wait one minute.");
        check(
          typeof b.password === "string" &&
            b.password.length >= 12 &&
            b.password.length <= 128,
          400,
          "Use 12–128 characters.",
        );
        const name = path === "/delete" ? u?.name : b.name;
        check(
          typeof name === "string" && /^[a-z0-9_-]{3,32}$/.test(name),
          400,
          "Use 3–32 lowercase letters, numbers, _ or -.",
        );
        const row = one("SELECT * FROM users WHERE name=?", name);
        const salt = row?.salt || random(),
          digest = await derive(b.password, salt);
        if (path === "/signup") {
          check(
            !row &&
              run(
                "INSERT OR IGNORE INTO users(id,name,role,salt,digest) VALUES(?,?,'student',?,?)",
                random(),
                name,
                salt,
                digest,
              ).changes,
            409,
            "Name unavailable",
          );
        } else
          check(
            row &&
              timingSafeEqual(row.digest, digest) &&
              one("SELECT id FROM users WHERE name=?", name)?.id === row.id,
            401,
            "Check your credentials",
          );
        if (path === "/delete") {
          check(u && user()?.id === b.id && u.id === b.id, 403);
          run("DELETE FROM users WHERE id=?", u.id);
        } else {
          issue(one("SELECT id FROM users WHERE name=?", name).id);
        }
        return send({});
      }
      check(
        u && u.id === b.id,
        401,
        "Session changed. Export unsaved work and reload.",
      );
      const teacher = u.role === "instructor";
      switch (path) {
        case "/logout":
          run("DELETE FROM sessions WHERE token=?", token);
          res.setHeader(
            "Set-Cookie",
            "stepup=; Path=/; HttpOnly; SameSite=Strict; Max-Age=0",
          );
          return send({});
        case "/save": {
          check(b.data && typeof b.data === "object" && !Array.isArray(b.data));
          for (const [key, value] of Object.entries(b.data)) {
            check(
              /^stepup-(rebuild-v3|assessment-v1|practice-v1|assignments-v1|semester-v1)$/.test(
                key,
              ) && typeof value === "string",
            );
            try {
              JSON.parse(value);
            } catch {
              check(false);
            }
          }
          check(
            run(
              "UPDATE users SET revision=revision+1,data=? WHERE id=? AND revision=?",
              JSON.stringify(b.data),
              u.id,
              b.revision,
            ).changes,
            409,
            "Newer progress exists. Export this copy before reloading.",
          );
          return send({ revision: u.revision + 1 });
        }
        case "/room":
          check(teacher, 403);
          check(
            typeof b.title === "string" &&
              b.title.trim() &&
              b.title.length <= 80,
          );
          run(
            "INSERT INTO rooms VALUES(?,?,?)",
            random().slice(0, 20),
            b.title,
            u.id,
          );
          break;
        case "/join":
          check(
            !teacher && one("SELECT 1 FROM rooms WHERE code=?", b.room),
            403,
            "Check your invitation",
          );
          run("INSERT OR IGNORE INTO members VALUES(?,?)", b.room, u.id);
          break;
        case "/assign":
          check(
            teacher &&
              one("SELECT 1 FROM rooms WHERE code=? AND owner=?", b.room, u.id),
            403,
          );
          check(S.training.find(b.skill));
          run("INSERT INTO jobs(room,skill) VALUES(?,?)", b.room, b.skill);
          break;
        case "/submit": {
          const job = one(
            "SELECT jobs.* FROM jobs JOIN members USING(room) WHERE id=? AND user=?",
            b.job,
            u.id,
          );
          check(!teacher && job, 403);
          const step = S.practice
            .generate(job.skill, seed(job.id, u.id))
            .paths[0].at(-1);
          const grade = S.answers.grade(b.answer, step);
          check(
            typeof b.answer === "string" && grade !== "unverified",
            400,
            "Unable to verify. Check your expression.",
          );
          check(
            run(
              "INSERT OR IGNORE INTO results VALUES(?,?,?,?,?)",
              job.id,
              u.id,
              b.answer,
              Number(grade === "correct"),
              Date.now(),
            ).changes,
            409,
            "Already submitted",
          );
          break;
        }
        case "/classes":
          break;
        default:
          check(false, 404);
      }
      send(classes(u));
    } catch (e) {
      res.statusCode = e.status || 500;
      send({ error: e.status ? e.message : "Request failed" });
    }
  });
  server.on("close", () => db.close());
  return server;
}
