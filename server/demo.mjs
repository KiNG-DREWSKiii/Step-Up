import { randomBytes } from "node:crypto";
import S from "./catalog.mjs";

// Each browser owns one disposable classroom. Keep identities out of URLs.
export function sandbox(db, seed) {
  const groups = new Map();
  const run = (sql, ...values) => db.prepare(sql).run(...values);
  const random = () => randomBytes(24).toString("hex");
  return function select(cookie, role) {
    const now = Date.now();
    for (const [key, group] of groups) {
      if (group.until > now) continue;
      run(
        "DELETE FROM users WHERE id IN (?,?)",
        group.student,
        group.instructor,
      );
      groups.delete(key);
    }
    let key = cookie.match(/(?:^|; )sandbox=([a-f0-9]{48})/)?.[1];
    if (!groups.has(key)) {
      if (groups.size >= 100) return null;
      key = random();
      const student = random(),
        instructor = random(),
        room = random().slice(0, 20);
      const data = {
        "stepup-semester-v1": JSON.stringify({
          major: "Electrical Engineering",
          year: "Year 2",
          aim: "Practice independently",
          courses: ["Circuits I", "Calculus II", "Signals and Systems"],
        }),
      };
      run(
        "INSERT INTO users(id,name,role,data) VALUES(?,?,?,?)",
        student,
        "learner_" + student.slice(0, 8),
        "student",
        JSON.stringify(data),
      );
      run(
        "INSERT INTO users(id,name,role) VALUES(?,?,?)",
        instructor,
        "tutor_" + instructor.slice(0, 8),
        "instructor",
      );
      run(
        "INSERT INTO rooms VALUES(?,?,?)",
        room,
        "Signals lab · Demonstration",
        instructor,
      );
      run("INSERT INTO members VALUES(?,?)", room, student);
      const job = run(
        "INSERT INTO jobs(room,skill) VALUES(?,?)",
        room,
        "ohm",
      ).lastInsertRowid;
      const answer = S.practice
        .generate("ohm", seed(job, student))
        .paths[0].at(-1).answer;
      run(
        "INSERT INTO results VALUES(?,?,?,?,?)",
        job,
        student,
        answer,
        1,
        now,
      );
      run("INSERT INTO jobs(room,skill) VALUES(?,?)", room, "node");
      groups.set(key, { student, instructor, until: now + 86400000 });
    }
    return { key, id: groups.get(key)[role] };
  };
}
