// Your Fridge Light Saw Everything at 3 A.M. (Node 22, standard library only).
// One line, spoken by the fridge light, written to /output/entry.txt.
// Candidates were drafted and cut on specificity: the winner names the
// leftover (Mara's last pork dumpling), the mumbled excuse ("quality
// control"), and who gets blamed at breakfast, then turns on the last clause.
import { mkdirSync, writeFileSync } from "node:fs";

const scene = {
  time: "3:14 a.m.",
  leftover: "Mara's last pork dumpling",
  excuse: '"quality control,"',
  blamed: "the cat buried in March",
};
const line =
  `At ${scene.time} he ate ${scene.leftover} in my glow, whispered ` +
  `${scene.excuse} licked the soy dish, and at breakfast blamed ${scene.blamed}.`;

// Gate: UTF-8 text of 1 to 160 characters. Fail loudly rather than hand in
// an over-length line or one missing a required element.
for (const part of [scene.leftover, "quality control", "breakfast", "cat"]) {
  if (!line.includes(part)) throw new Error(`line is missing: ${part}`);
}
if (line.length > 160 || line.length < 144 || line.includes("\n")) {
  throw new Error(`line is ${line.length} characters, cap is 160`);
}

try {
  mkdirSync("/output", { recursive: true });
  writeFileSync("/output/entry.txt", line + "\n", "utf8");
} catch {
  writeFileSync("./entry.txt", line + "\n", "utf8");
}
console.log(`${line.length}/160: ${line}`);
