import { app } from "./app.mjs";
import { DatabaseSync } from "node:sqlite";
process.umask(0o077);
const file = process.env.DATABASE || "stepup.sqlite";
if (process.argv[2] === "promote") {
  const db = new DatabaseSync(file);
  if (
    !db
      .prepare("UPDATE users SET role='instructor' WHERE name=?")
      .run(process.argv[3]).changes
  )
    throw Error("Unknown account");
  db.close();
} else {
  const port = Number(process.env.PORT || 3100);
  const base = process.env.ORIGIN || "http://127.0.0.1:" + port;
  app(file, base).listen(port, "127.0.0.1", () => console.log(base));
}
