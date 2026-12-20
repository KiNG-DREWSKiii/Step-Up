import vm from "node:vm";
import { readFileSync } from "node:fs";
const context = vm.createContext({});
for (const name of [
  "curriculum",
  "cloud",
  "practice/answers",
  "practice/engine",
  "practice/math",
  "practice/engineering",
  "practice/computing",
  "practice/graph",
  "practice/alternatives",
  "practice/pilot",
  "practice/applied",
  "practice/core",
  "practice/depth",
  "practice/mastery",
  "practice/tactics",
  "practice/capstones",
  "practice/study",
  "practice/coaching",
  "practice/ratings",
  "practice/academic",
  "lessons/library",
  "lessons/applications",
  "lessons/foundations",
  "lessons/extension",
  "lessons/applied",
  "lessons/teaching",
  "lessons/core",
  "lessons/depth",
  "lessons/independent",
  "practice/independence",
  "lessons/perspectives",
  "lessons/reasoning",
  "lessons/projects",
  "visualizations/explore",
  "practice/classroom",
  "visualizations/challenges",
  "visualizations/playback",
]) {
  vm.runInContext(readFileSync("src/" + name + ".js", "utf8"), context, {
    filename: name,
  });
}
export default vm.runInContext("StepUp", context);
