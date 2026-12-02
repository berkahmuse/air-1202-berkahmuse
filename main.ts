// Apakah semua air sama? Satu baris, bahasa Indonesia.
// Molekulnya identik; yang beda isinya dan akibatnya —
// dari menyegarkan, mengusir, sampai bukti kalah debat.
import { mkdirSync, writeFileSync } from "node:fs";

const jawaban =
  "Tidak: molekulnya sama, isinya beda — air mineral menyegarkan, air banjir mengusir, air mata membuktikan ada yang kalah debat.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", jawaban, "utf8");
console.log(`entry.txt: ${[...jawaban].length} chars`);
