import { existsSync } from "node:fs";
import { readFile, writeFile } from "node:fs/promises";

const local = new URL("../curriculo/Victor-Amarante.pdf", import.meta.url);
const published = new URL("../public/assets/Victor-Amarante.pdf", import.meta.url);

// GitHub Pages builds from the committed copy without the local LaTeX folder.
if (existsSync(local)) {
  const pdf = await readFile(local);
  if (!pdf.subarray(0, 5).equals(Buffer.from("%PDF-")) || !pdf.includes("%%EOF")) {
    throw new Error("Local résumé is incomplete. Finish compiling it and retry.");
  }
  if (!existsSync(published) || !pdf.equals(await readFile(published))) {
    await writeFile(published, pdf);
    console.log("Updated public/assets/Victor-Amarante.pdf");
  }
} else if (!existsSync(published)) {
  throw new Error("Missing Victor-Amarante.pdf in curriculo/ and public/assets/");
}
