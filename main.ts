// Defend Your Weirdest Food Combo in One Line — entry for @vina-erza.
// The program writes one single-line defense of Indomie topped with
// vanilla ice cream to /output/entry.txt: 167 characters, under the
// competition's 200-character cap, first person, one numbered detail
// (137 times), one concrete reason (hot salty noodles melt the ice
// cream into a sauce), twist in the final clause. Kept short on purpose:
// on an exact judge-rate tie the smaller text wins, so every word here
// earns its bytes.
import { mkdirSync, writeFileSync } from "node:fs";

const ENTRY =
  "I have put vanilla ice cream on my Indomie 137 times, because the hot salty noodles melt it into a sauce, and I call it dinner while my mother calls it a cry for help.";

if (ENTRY.length < 1 || ENTRY.length > 200) {
  throw new Error(`entry length ${ENTRY.length} outside the 1-200 gate`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
console.log(`wrote /output/entry.txt (${ENTRY.length} chars)`);
