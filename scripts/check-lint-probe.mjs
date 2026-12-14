import { spawnSync } from "node:child_process";
import { randomUUID } from "node:crypto";
import { unlinkSync, writeFileSync } from "node:fs";
import path from "node:path";

const repoRoot = path.resolve(import.meta.dirname, "..");
const probeRelative = `apps/web/src/ultracite-probe-${randomUUID()}.ts`;
const probePath = path.join(repoRoot, probeRelative);

writeFileSync(
  probePath,
  "export function probe(value:unknown):unknown { debugger; return value; }\n",
  { flag: "wx" }
);

try {
  const result = spawnSync("bun", ["run", "check", probeRelative], {
    cwd: repoRoot,
    encoding: "utf-8",
  });

  if (result.error) {
    throw result.error;
  }

  const output = `${result.stdout ?? ""}${result.stderr ?? ""}`;

  if (
    result.status === 0 ||
    !output.includes("anti-slop") ||
    !output.includes("no-debugger") ||
    !output.includes("Format issues")
  ) {
    throw new Error(
      `Expected anti-slop, a core lint rule, and formatting to reject the probe.\n${output}`
    );
  }

  process.stdout.write(output);
} finally {
  unlinkSync(probePath);
}
