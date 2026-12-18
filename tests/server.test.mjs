import test from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync } from "node:fs";
import { tmpdir } from "node:os";
import { DatabaseSync } from "node:sqlite";
import { app } from "../server/app.mjs";
import S from "./practice/load.mjs";
test("Private classrooms, revisions, exports and deletion", async (t) => {
  const file = mkdtempSync(tmpdir() + "/stepup-") + "/test.sqlite";
  const server = app(file);
  await new Promise((r) => server.listen(0, "127.0.0.1", r));
  t.after(() => server.close());
  const origin = "http://127.0.0.1:" + server.address().port;
  const password = "a test fixture";
  async function client(name, route = "signup") {
    let cookie = "",
      id;
    async function request(path, data = {}, status = 200, source = origin) {
      const res = await fetch(origin + "/" + path, {
        headers: { cookie, origin: source, "Content-Type": "application/json" },
        ...(!path
          ? {}
          : { method: "POST", body: JSON.stringify({ ...data, id }) }),
      });
      assert.equal(res.status, status, path);
      if (res.headers.has("set-cookie"))
        cookie = res.headers.get("set-cookie").split(";")[0];
      return path
        ? res.json()
        : JSON.parse(
            (await res.text()).match(/id="account">(.*?)<\/script>/)[1],
          );
    }
    await request(route, { name, password, role: "instructor" });
    id = (await request("")).id;
    return request;
  }
  const a = await client("student"),
    b = await client("peer"),
    c = await client("teacher");
  await a("demo", { role: "instructor" }, 404);
  await a("room", { title: "Fake" }, 403);
  await a("classes", {}, 403, "https://other.invalid");
  const db = new DatabaseSync(file);
  db.exec("UPDATE users SET role='instructor' WHERE name='teacher'");
  db.close();
  const [{ code: room }] = await c("room", { title: "Calculus" });
  const [
    {
      jobs: [{ id: job }],
    },
  ] = await c("assign", { room, skill: "parts" });
  await b("submit", { job, answer: "1" }, 403);
  assert.deepEqual(await b("classes"), []);
  const [
    {
      jobs: [{ seed }],
    },
  ] = await a("join", { room });
  const answer = S.practice.generate("parts", seed).paths[0].at(-1).answer;
  await a("submit", { job, answer, correct: false });
  await a("submit", { job, answer }, 409);
  assert.equal((await c("classes"))[0].jobs[0].records[0].correct, 1);
  assert.equal((await c("classes"))[0].jobs[0].records[0].seed, seed);
  const [peerClass] = await b("join", { room });
  assert.equal(peerClass.jobs[0].record, undefined);
  assert.equal(peerClass.jobs[0].records, undefined);
  assert.equal(JSON.stringify(peerClass).includes("student"), false);
  const second = await client("student", "login");
  const data = { "stepup-semester-v1": JSON.stringify({ note: "</script>" }) };
  await a("save", { revision: 0, data });
  await second("save", { revision: 0, data: {} }, 409);
  assert.deepEqual((await second("")).data, data);
  await a("delete", { password });
  await second("classes", {}, 401);
  assert.equal((await c("classes"))[0].jobs[0].records.length, 0);
});
