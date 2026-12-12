import { randomBytes } from "node:crypto";
import { readFileSync, writeFileSync } from "node:fs";

const example = new URL("../apps/web/.env.example", import.meta.url);
const local = new URL("../apps/web/.env.local", import.meta.url);

const contents = readFileSync(example, "utf-8").replace(
  /^PAYLOAD_SECRET=$/mu,
  `PAYLOAD_SECRET=${randomBytes(32).toString("hex")}`
);

try {
  writeFileSync(local, contents, { flag: "wx", mode: 0o600 });
  process.stdout.write(
    "Created apps/web/.env.local with a local CMS secret.\n"
  );
} catch (error) {
  if (!(error instanceof Error && "code" in error && error.code === "EEXIST")) {
    throw error;
  }

  process.stdout.write("Using existing apps/web/.env.local.\n");
}
