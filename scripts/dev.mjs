// Starts the Eleventy dev server (port 8080) and the Decap local server (port 8081)
// together, so /admin works with no login.
//
// Eleventy's dev server does not add files created after it started (an entry
// saved in /admin would not appear on the site), so this script restarts it
// whenever a content file is added or removed.
import { spawn } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

const eleventyCmd = path.resolve("node_modules/@11ty/eleventy/cmd.cjs");
const decapCmd = path.resolve("node_modules/decap-server/dist/index.js");
const contentRoot = path.resolve("src");

let stopping = false;
let eleventy = null;

function startEleventy() {
  const child = spawn(process.execPath, [eleventyCmd, "--serve", "--port=8080"], { stdio: "inherit" });
  child.on("exit", () => {
    // An exit we did not ask for (crash, Ctrl+C in the child) ends the whole dev session.
    if (!stopping && eleventy === child) shutdown();
  });
  return child;
}

// decap-server reads PORT from the environment; without this it can take over port 8080.
const decap = spawn(process.execPath, [decapCmd], { stdio: "inherit", env: { ...process.env, PORT: "8081" } });
decap.on("exit", () => { if (!stopping) shutdown(); });

function shutdown() {
  stopping = true;
  eleventy?.kill();
  decap.kill();
  process.exit();
}
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);
process.on("exit", () => { eleventy?.kill(); decap.kill(); });

// Names of all content files, ignoring the Decap bundle copied into src/admin.
function listContent(dir = contentRoot, out = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name !== "admin") listContent(full, out);
    } else if (/\.(md|njk|json)$/.test(entry.name)) {
      out.push(full);
    }
  }
  return out.sort();
}

let known = listContent().join("\n");
eleventy = startEleventy();

setInterval(() => {
  if (stopping) return;
  const now = listContent().join("\n");
  if (now === known) return;
  known = now;
  console.log("[dev] A content file was added or removed; restarting Eleventy.");
  const old = eleventy;
  eleventy = null;
  old.once("exit", () => { if (!stopping) eleventy = startEleventy(); });
  old.kill();
}, 1500);
