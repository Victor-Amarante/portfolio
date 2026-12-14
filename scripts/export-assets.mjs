// Next copies all of public/ into the Pages artifact, including original camera
// files. Filter only the generated out/assets tree. Leave the sources intact.
import { readdir, rm, copyFile, readFile } from "node:fs/promises";
import { join, relative, sep } from "node:path";

const approved = new Set([
  "recife.webp",
  "class.webp",
  "victor-portrait.webp",
  "va.svg",
  "Victor-Amarante.pdf",
  "license-dm-mono.txt",
  "license-dm-sans.txt",
  "license-fraunces.txt",
]);
for (const name of [
  "ai-governance",
  "ai-timeline",
  "fine-tuning-workshop",
  "google-cloud",
  "hands-on-lab",
  "ligia-ufpe",
  "llm-lecture",
]) {
  for (const size of ["sm", "lg"])
    approved.add(`img/talks/${name}-${size}.webp`);
}

const root = "out/assets";
for (const entry of await readdir(root, {
  recursive: true,
  withFileTypes: true,
})) {
  if (entry.isDirectory()) continue;
  const file = join(entry.parentPath, entry.name);
  if (!approved.has(relative(root, file).split(sep).join("/"))) await rm(file);
}

// Reject EXIF and XMP chunks if a replacement photograph contains metadata.
for (const path of approved) {
  const data = await readFile(join(root, path));
  if (!path.endsWith(".webp")) continue;
  if (data.toString("ascii", 8, 12) !== "WEBP")
    throw Error(`Invalid WebP: ${path}`);
  for (let pos = 12; pos < data.length;) {
    const chunk = data.toString("ascii", pos, pos + 4);
    if (chunk === "EXIF" || chunk === "XMP ")
      throw Error(`Remove ${chunk} metadata from ${path}`);
    const size = data.readUInt32LE(pos + 4);
    pos += 8 + size + (size % 2);
  }
}

// Keep the previous English download URL pointing to the current résumé.
await copyFile(
  join(root, "Victor-Amarante.pdf"),
  join(root, "curriculum/CV_VictorAmarante_EN.pdf"),
);
