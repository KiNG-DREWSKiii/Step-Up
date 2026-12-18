import { readFileSync } from "node:fs";
import assert from "node:assert/strict";
const { PGlite } = await import(
  process.env.PGLITE_MODULE || "@electric-sql/pglite"
);
const db = new PGlite();
const alice = "00000000-0000-4000-8000-000000000001",
  bob = "00000000-0000-4000-8000-000000000002";
await db.exec(`create role anon;create role authenticated;create schema auth;
create table auth.users(id uuid primary key);
insert into auth.users values ('${alice}'),('${bob}');
create function auth.uid() returns uuid language sql as $$select current_setting('test.uid',true)::uuid$$;
grant usage on schema auth to authenticated;`);
await db.exec(
  readFileSync("supabase/migrations/202612180001_progress.sql", "utf8"),
);
await db.exec("set role anon");
for (const sql of [
  "select * from student_progress",
  "select delete_my_account()",
  "select save_progress(0,'{}')",
])
  await assert.rejects(db.query(sql), /permission denied/);
await db.exec(`reset role;set role authenticated;set test.uid='${alice}'`);
const save = (rev) => db.query(`select save_progress(${rev},'{}')`);
await save(0);
await save(1);
await assert.rejects(save(1), /Revision conflict/);
await db.exec(`set test.uid='${bob}'`);
assert.equal((await db.query("select * from student_progress")).rows.length, 0);
await assert.rejects(
  db.query(
    `insert into student_progress(owner,snapshot) values('${alice}','{}')`,
  ),
  /permission denied/,
);
await save(0);
assert.equal(
  (
    await db.query(
      `update student_progress set revision=8 where owner='${alice}' returning *`,
    )
  ).rows.length,
  0,
);
await db.exec("select delete_my_account();reset role");
for (const [table, key] of [
  ["auth.users", "id"],
  ["student_progress", "owner"],
])
  assert.deepEqual((await db.query(`select ${key} from ${table}`)).rows, [
    { [key]: alice },
  ]);
await db.close();
console.log(
  "Embedded PostgreSQL passed anonymous denial, owner isolation, stale write and account cascade checks",
);
