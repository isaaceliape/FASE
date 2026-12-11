#!/usr/bin/env node
// FASE overlay installer .
// Order verified in spike 2026-12-11:
//   1. install GSD Core for the chosen runtimes
//   2. install the fase capability from this package directory
//   3. reinstall GSD Core  <-- capability skills are only staged into
//      runtime skills dirs on a core (re)install, as gsd-<stem>
//   4. stage exact-name copies fase-<stem> into each runtime skills dir
//      (verified to survive a later core reinstall), so /fase-ajuda
//      exists as a directory name, not only /gsd-fase-ajuda
//   5. set response_language in the current project's .planning/config.json
//      if present, and in ~/.gsd/defaults.json
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { homedir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const pkgRoot = join(dirname(fileURLToPath(import.meta.url)), "..");
const args = process.argv.slice(2);
const dryRun = args.includes("--dry-run");
const home = process.env.HOME || homedir();
const runtimes = args.includes("--opencode") ? ["opencode"]
  : args.includes("--both") ? ["claude", "opencode"] : ["claude"];
const skillsRoots = {
  claude: join(home, ".claude", "skills"),
  opencode: join(home, ".config", "opencode", "skills"),
};
function run(cmd, cmdArgs) {
  console.log(`$ ${cmd} ${cmdArgs.join(" ")}`);
  if (!dryRun) execFileSync(cmd, cmdArgs, { stdio: "inherit", env: process.env });
}
// 1+3. GSD Core (pinned; bump after testing a new minor)
const coreArgs = runtimes.length === 2 ? ["--both", "--global"]
  : [`--${runtimes[0]}`, "--global"];
run("npx", ["-y", "@opengsd/gsd-core@1.24.0", ...coreArgs]);
// 2. Capability (declarative only: skills + fragments, no consent prompt)
run("npx", ["-y", "--package=@opengsd/gsd-core@1.24.0", "gsd-tools",
  "capability", "install", pkgRoot]);
run("npx", ["-y", "@opengsd/gsd-core@1.24.0", ...coreArgs]);
// 4. Exact-name skill staging
const mapping = JSON.parse(readFileSync(join(pkgRoot, "mapping.json"), "utf8"));
const names = mapping.flatMap((m) => [m.name, m.alias].filter(Boolean));
for (const rt of runtimes) {
  for (const name of names) {
    const src = join(pkgRoot, "skills", name);
    const dst = join(skillsRoots[rt], name);
    console.log(`stage ${name} -> ${dst}`);
    if (!dryRun) { mkdirSync(dirname(dst), { recursive: true }); cpSync(src, dst, { recursive: true }); }
  }
}
// 5. response_language (docs example value is the language name)
for (const cfg of [join(process.cwd(), ".planning", "config.json"),
                   join(home, ".gsd", "defaults.json")]) {
  console.log(`set response_language="Portuguese" in ${cfg}`);
  if (!dryRun) {
    mkdirSync(dirname(cfg), { recursive: true });
    const data = existsSync(cfg) ? JSON.parse(readFileSync(cfg, "utf8")) : {};
    data.response_language = "Portuguese";
    writeFileSync(cfg, JSON.stringify(data, null, 2) + "\n");
  }
}
console.log("\nFASE instalado. Comandos em português:");
for (const m of mapping) console.log(`  /${m.name}  ->  /${m.gsd}`);
