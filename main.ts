import { mkdirSync, writeFileSync } from "node:fs";

const LINE = "Indonesia is 17,000 islands where you can watch the sun rise over a volcano, eat the best meal of your life for two dollars at noon, and be adopted by a stranger's family before dinner.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote /output/entry.txt (${LINE.length} chars)`);
