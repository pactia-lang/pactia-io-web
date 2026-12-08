#!/usr/bin/env node
// Compiles every Pactia program shown on the site (a <pre class="code code--pactia">
// whose text declares a `product`) against the published packages.
//
//   PACTIAC=/path/to/pactiac/dist/cli.js PACKAGES=/path/to/vendor-root \
//   node scripts/check-snippets.mjs [files...]

import { spawnSync } from "node:child_process";
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

const BLOCK = /<pre class="code code--pactia[^"]*"[^>]*><code>([\s\S]*?)<\/code><\/pre>/g;
const PRODUCT = /^\s*product\s+[A-Za-z_]\w*\s*\{/m;
const ENTITIES = { "&lt;": "<", "&gt;": ">", "&amp;": "&", "&quot;": '"', "&#39;": "'", "&rsquo;": "’" };

const pactiac = process.env.PACTIAC;
const packagesRoot = process.env.PACKAGES;
if (!pactiac || !packagesRoot) {
  console.error("check-snippets: set PACTIAC and PACKAGES");
  process.exit(2);
}

/** Highlighted source → plain text. Each `.l` span is one line in the hero. */
function toText(html) {
  return html
    .replace(/<span class="l[^"]*"[^>]*>/g, "\u0000")
    .replace(/<[^>]+>/g, "")
    .replace(/&[a-z#0-9]+;/g, (e) => ENTITIES[e] ?? e)
    .split("\u0000")
    .join("\n")
    .replace(/^\n/, "");
}

function manifests() {
  const packages = readdirSync(packagesRoot)
    .map((dir) => /^@([^-]+)--(.+)@(\d+\.\d+\.\d+)$/.exec(dir))
    .filter(Boolean)
    .map(([, scope, name, version]) => ({ name: `@${scope}/${name}`, version }));
  const deps = packages.map((p) => `"${p.name}" = "^${p.version}"`).join("\n");
  const lock = packages
    .map((p) => `[[package]]\nname = "${p.name}"\nversion = "${p.version}"\ndigest = "sha256:snippet"`)
    .join("\n\n");

  return {
    toml: `[package]\nname = "snippet"\nversion = "0.0.0"\n\n[dependencies]\n${deps}\n`,
    lock: `lockVersion = 1\n\n${lock}\n`,
  };
}

function compile(code, m) {
  const dir = mkdtempSync(join(tmpdir(), "site-snippet-"));
  try {
    writeFileSync(join(dir, "product.pactia"), code);
    writeFileSync(join(dir, "pactia.toml"), m.toml);
    writeFileSync(join(dir, "pactia.lock"), m.lock);
    const r = spawnSync(process.execPath, [pactiac, "compile", "-w", dir, "-o", join(dir, "out")], {
      encoding: "utf8",
      env: { ...process.env, PACTIA_VENDOR_ROOT: packagesRoot },
    });
    const problems = `${r.stderr}`.split("\n").filter((l) => /^(error|warning):/.test(l));

    return { ok: r.status === 0 && problems.length === 0, problems };
  } finally {
    rmSync(dir, { recursive: true, force: true });
  }
}

const files = process.argv.length > 2 ? process.argv.slice(2) : ["index.html"];
const m = manifests();
let total = 0;
let failed = 0;
for (const file of files) {
  const html = readFileSync(file, "utf8");
  for (const match of html.matchAll(BLOCK)) {
    const code = toText(match[1] ?? "");
    if (!PRODUCT.test(code)) continue;
    total += 1;
    const where = `${file}:${html.slice(0, match.index).split("\n").length}`;
    const { ok, problems } = compile(code, m);
    console.log(`${ok ? "ok  " : "FAIL"}  ${where}`);
    for (const p of problems) console.log(`        ${p}`);
    if (!ok) failed += 1;
  }
}
console.log(`\n${total - failed}/${total} site snippets compile without errors or warnings.`);
process.exit(failed === 0 && total > 0 ? 0 : 1);
