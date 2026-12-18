import vm from "node:vm";
import { readFileSync } from "node:fs";
const context = vm.createContext({});
for (const name of [
  "curriculum",
  "practice/answers",
  "practice/engine",
  "practice/math",
  "practice/engineering",
  "practice/computing",
  "practice/graph",
  "practice/alternatives",
  "practice/pilot",
  "practice/mastery",
  "visualizations/challenges",
]) {
  vm.runInContext(readFileSync("src/" + name + ".js", "utf8"), context, {
    filename: name,
  });
}
export default vm.runInContext("StepUp", context);
