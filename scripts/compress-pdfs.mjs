// Shrinks large PDFs in the built site (_site/files/) with Ghostscript, so visitors
// download small files and the published site stays well under GitHub Pages' 1 GB limit.
// The uploaded originals in src/ are left untouched.
// Runs after "npm run build". Where Ghostscript is not installed (the laptop), it only
// reports sizes; the GitHub publishing workflow installs it.
import { spawnSync } from "node:child_process";
import crypto from "node:crypto";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";

const SITE = path.resolve("_site/files");
const CACHE = path.resolve(".cache/pdf");
const MIN_BYTES = 1.5 * 1024 * 1024; // smaller PDFs are left as they are
const mb = (n) => (n / 1024 / 1024).toFixed(1) + " MB";
// In GitHub Actions, results also appear as notes on the workflow run (visible without the full log).
const note = (level, msg) => {
  console.log(msg);
  if (process.env.GITHUB_ACTIONS) console.log(`::${level} title=PDF::${msg.replace(/\n/g, " ")}`);
};

function findGhostscript() {
  for (const cmd of ["gs", "gswin64c", "gswin32c"]) {
    const r = spawnSync(cmd, ["--version"], { encoding: "utf8" });
    if (r.status === 0) return cmd;
  }
  return null;
}

function listPdfs(dir, out = []) {
  if (!fs.existsSync(dir)) return out;
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, e.name);
    if (e.isDirectory()) listPdfs(full, out);
    else if (e.name.toLowerCase().endsWith(".pdf")) out.push(full);
  }
  return out;
}

const large = listPdfs(SITE).filter((f) => fs.statSync(f).size > MIN_BYTES);
if (!large.length) process.exit(0);

const gs = findGhostscript();
if (!gs) {
  console.log(`PDF: ${large.length} large file(s) left as they are (Ghostscript not installed here; the publishing workflow shrinks them):`);
  for (const f of large) console.log(`  ${path.relative(SITE, f)}  ${mb(fs.statSync(f).size)}`);
  process.exit(0);
}

fs.mkdirSync(CACHE, { recursive: true });
for (const file of large) {
  const original = fs.readFileSync(file);
  // Cached by content, so each upload is shrunk once, not on every nightly rebuild.
  const hash = crypto.createHash("sha256").update(original).digest("hex");
  const cached = path.join(CACHE, hash + ".pdf");
  const name = path.relative(SITE, file);

  if (!fs.existsSync(cached)) {
    // Ghostscript's safe mode refused to write inside the hidden .cache folder; the
    // system temp folder works, and the result is moved into the cache afterwards.
    const tmp = path.join(os.tmpdir(), `${hash}.pdf`);
    const r = spawnSync(gs, [
      "-sDEVICE=pdfwrite", "-dCompatibilityLevel=1.5",
      // /ebook: images at 150 dpi; sharp on screen and fine for home printing.
      "-dPDFSETTINGS=/ebook", "-dDetectDuplicateImages=true",
      "-dNOPAUSE", "-dBATCH", "-dQUIET", "-dSAFER",
      `-sOutputFile=${tmp}`, file,
    ], { encoding: "utf8" });
    const ok = r.status === 0 && fs.existsSync(tmp) && fs.statSync(tmp).size > 0;
    if (!ok) {
      // Not cached, so the next build tries again.
      fs.rmSync(tmp, { force: true });
      note("warning", `${name}: shrinking failed (exit ${r.status}): ${(r.stderr || r.stdout || "").slice(0, 300)}`);
      continue;
    }
    // Keep the original when shrinking saves less than 10%.
    if (fs.statSync(tmp).size < original.length * 0.9) { fs.copyFileSync(tmp, cached); fs.rmSync(tmp, { force: true }); }
    else {
      note("notice", `${name}: kept as uploaded (${mb(original.length)}); shrinking saved less than 10% (${mb(fs.statSync(tmp).size)})`);
      fs.rmSync(tmp, { force: true });
      fs.writeFileSync(cached, original);
    }
  }

  const result = fs.readFileSync(cached);
  fs.writeFileSync(file, result);
  note("notice", `${name}: ${mb(original.length)} -> ${mb(result.length)}`);
}
