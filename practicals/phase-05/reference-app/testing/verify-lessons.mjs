// Strict type checking of the cumulative solution snapshots with real React and Next types.
import { cpSync, existsSync, mkdtempSync, readdirSync, rmSync, symlinkSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const reference = fileURLToPath(new URL("../", import.meta.url));
const phase = resolve(reference, "..");
const temp = mkdtempSync(join(tmpdir(), "phase05-lessons-"));
try {
  for (const file of ["tsconfig.json", "next.config.ts", "package.json"]) {
    cpSync(join(reference, file), join(temp, file));
  }
  writeFileSync(join(temp, "next-env.d.ts"), '/// <reference types="next" />\n/// <reference types="next/image-types/global" />\n');
  symlinkSync(join(reference, "node_modules"), join(temp, "node_modules"), "dir");
  for (const folder of readdirSync(phase).filter(name => /^lesson-\d+/.test(name)).sort()) {
    const solution = join(phase, folder, "solution", "src");
    if (!existsSync(solution)) throw new Error("Missing solution: " + folder);
    cpSync(solution, join(temp, "src"), { recursive: true });
    const check = spawnSync(process.execPath,
      [join(reference, "node_modules/typescript/bin/tsc"), "--noEmit", "--incremental", "false"],
      { cwd: temp, stdio: "inherit" });
    if (check.status !== 0) throw new Error("Type check failed: " + folder);
    console.log("PASS", folder);
  }
} finally {
  rmSync(temp, { recursive: true, force: true });
}
