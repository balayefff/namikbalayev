import fs from "fs/promises";
import path from "path";

const contentPath = path.join(process.cwd(), "data", "content.json");

export async function readContent() {
  const raw = await fs.readFile(contentPath, "utf8");
  return JSON.parse(raw);
}

export async function writeContent(data) {
  const serialized = JSON.stringify(data, null, 2);
  await fs.writeFile(contentPath, serialized, "utf8");
}
