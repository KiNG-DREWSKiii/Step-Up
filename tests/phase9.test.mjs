import test from "node:test";
import assert from "node:assert/strict";
import S from "./practice/load.mjs";
test("Manual sync requires authentication and checks revision before sending progress", async () => {
  const requests = [];
  let conflict = false;
  const service = async (url, opts) => {
    requests.push(opts);
    const data = url.includes("token?")
      ? { access_token: "mock" }
      : url.includes("select=")
        ? [{ revision: 7, snapshot: {} }]
        : 8;
    return {
      ok: !conflict,
      status: conflict ? 409 : 200,
      json: async () => data,
    };
  };
  const c = S.cloud.client("http://127.0.0.1:54321", "publishable", service);
  await assert.rejects(c.read(), /Sign in/);
  assert.ok(await c.login("test@example.invalid", "mock"));
  assert.ok(!requests[0].headers.Authorization);
  await assert.rejects(c.save({}), /Check/);
  await c.read();
  assert.equal(await c.save({}), 8);
  assert.equal(requests.at(-1).headers.Authorization, "Bearer mock");
  assert.equal(JSON.parse(requests.at(-1).body).expected, 7);
  conflict = true;
  await assert.rejects(c.save({}), /Upload failed/);
  conflict = false;
  await c.close(true);
  await assert.rejects(c.read(), /Sign in/);
});
test("Playback preserves the integral, harmonic sum, eigenvalues and relative phase", () => {
  const { sample } = S.playback;
  for (let n = 0; n < 25; n++) {
    const [harmonics, basis, phase] = ["harmonics", "basis", "phase"].map(
      (id) => S.practice.generate(id, n),
    );
    const { a, b } = basis;
    for (let i = 0; i <= 40; i++) {
      const t = i / 40;
      const [u, v, s] = sample(harmonics, t);
      assert.equal(u + v, s);
      const [x, y, r, j] = sample(phase, t);
      assert.ok(
        Math.abs(a * r - b * j - a * x) < 1e-10 &&
          Math.abs(a * j + b * r - a * y) < 1e-10,
      );
      const [p, q] = sample(basis, t);
      assert.ok(
        Math.abs(p - (1 - t + t * (b + a))) < 1e-10 &&
          Math.abs(q - (1 - t + t * (b - a))) < 1e-10,
      );
    }
    assert.equal(sample({}, 1)[0], 2);
  }
});
test("A new structure counts once after hinted practice, independent of Rush", () => {
  const a = {
    id: "parts",
    moves: 2,
    done: true,
    hints: 1,
    finishedAt: 1,
    mode: "Guided Practice",
  };
  const b = {
    id: "repeated",
    time: 2,
    moves: 3,
    done: true,
    unassisted: true,
    mode: "Independent Practice",
  };
  assert.equal(JSON.stringify(S.study.transfer([a, b, b])), "[[0,0],[1,1]]");
});
