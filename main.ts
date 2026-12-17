// The one reply that ends any group-chat argument:
// make the next message the most expensive one in the thread.
// Nobody wants to host, so nobody types. Argument over.
import { mkdirSync, writeFileSync } from "node:fs";

const text =
  "New rule: whoever messages next volunteers to host, cook, clean, and explain this entire thread to Grandma.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", text + "\n", "utf8");
console.log(text);
