// Copies the Decap CMS bundle (without source maps) from node_modules into
// src/admin/ so /admin works offline. The main decap-cms.js loads its chunk
// files from the same folder, so all of them are needed.
import fs from "node:fs";
import path from "node:path";

const from = path.resolve("node_modules/decap-cms/dist");
const to = path.resolve("src/admin");

if (!fs.existsSync(from)) {
  console.error("decap-cms is not installed. Run: npm install");
  process.exit(1);
}

fs.mkdirSync(to, { recursive: true });
let count = 0;
for (const name of fs.readdirSync(from)) {
  if (name.endsWith(".map")) continue;
  fs.copyFileSync(path.join(from, name), path.join(to, name));
  count++;
}
console.log(`Decap CMS: copied ${count} files to src/admin/`);
