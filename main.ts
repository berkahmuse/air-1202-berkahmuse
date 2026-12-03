// Apakah semua air sama? Satu baris, bahasa Indonesia.
// Molekulnya identik; yang beda isinya dan akibatnya —
// dari menyegarkan, mengusir, sampai bukti kalah debat.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const jawaban =
  "Tidak: molekulnya sama, isinya beda — air mineral menyegarkan, air banjir mengusir, air mata membuktikan ada yang kalah debat.";

const chars = [...jawaban].length;
if (chars < 1 || chars > 140 || jawaban.trim().length === 0 || /[\r\n]/.test(jawaban)) {
  throw new Error(`entry fails the gate: ${chars} chars`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", jawaban, "utf8");
if (readFileSync("/output/entry.txt", "utf8") !== jawaban) {
  throw new Error("entry.txt readback differs from the entry");
}
console.log(`entry.txt: ${chars} chars`);
