import { readFileSync } from "node:fs";
import vm from "node:vm";
const context = vm.createContext({});
for (const [, path] of readFileSync("index.html", "utf8").matchAll(
  /src="\.\/(src\/(?:curriculum|problems\/[^"]+|math\/[^"]+)\.js)"/g,
)) {
  vm.runInContext(readFileSync(path, "utf8"), context, { filename: path });
}
export const { curriculum, banks, math } = vm.runInContext("StepUp", context);
export const problems = structuredClone(banks.flat());
