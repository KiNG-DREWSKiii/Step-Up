import { app } from "./app.mjs";
import { sandbox } from "./demo.mjs";

const host = process.env.CODEX_PREVIEW_HOST;
const port = host ? 3000 : 3101;
const base = host ? "https://" + host : "http://127.0.0.1:" + port;
app(":memory:", base, sandbox).listen(
  port,
  host ? "0.0.0.0" : "127.0.0.1",
  () => console.log(base),
);
