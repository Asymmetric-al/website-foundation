import { createHash, randomUUID } from "node:crypto";
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  renameSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import path from "node:path";
import process from "node:process";
import { DatabaseSync } from "node:sqlite";
import { fileURLToPath } from "node:url";

export interface BackupOptions {
  sourcePath: string;
  outPath: string;
}

export interface BackupResult {
  backupPath: string;
  checksumPath: string;
  sha256: string;
  bytes: number;
}

export interface RestoreOptions {
  backupPath: string;
  targetPath: string;
}

export interface RestoreResult {
  targetPath: string;
  sha256: string;
  bytes: number;
}

export interface VerifiedChecksum {
  sha256: string;
  checksumPath: string;
}

const sha256Pattern = /^(?<digest>[a-f0-9]{64})(?:\s+.*)?$/u;

const escapeSqlStringLiteral = (value: string): string =>
  value.replaceAll("'", "''");

export const computeFileSha256 = (filePath: string): string =>
  createHash("sha256").update(readFileSync(filePath)).digest("hex");

export const getChecksumPath = (backupPath: string): string =>
  `${backupPath}.sha256`;

const isIntegrityOkRow = (value: unknown): value is { integrity_check: "ok" } =>
  typeof value === "object" &&
  value !== null &&
  "integrity_check" in value &&
  value.integrity_check === "ok";

const assertSqliteIntegrity = (databasePath: string): void => {
  const db = new DatabaseSync(databasePath, { readOnly: true });

  try {
    const row: unknown = db.prepare("PRAGMA integrity_check").get();

    if (!isIntegrityOkRow(row)) {
      throw new Error(`SQLite integrity_check failed for ${databasePath}.`);
    }
  } finally {
    db.close();
  }
};

export const backupDatabase = ({
  sourcePath,
  outPath,
}: BackupOptions): BackupResult => {
  const resolvedSource = path.resolve(sourcePath);
  const resolvedOut = path.resolve(outPath);

  if (!existsSync(resolvedSource)) {
    throw new Error(`Source SQLite database does not exist: ${resolvedSource}`);
  }

  mkdirSync(path.dirname(resolvedOut), { recursive: true });

  const stagingPath = `${resolvedOut}.tmp.${process.pid}.${randomUUID()}`;
  const checksumPath = getChecksumPath(resolvedOut);
  const checksumStagingPath = `${checksumPath}.tmp.${process.pid}.${randomUUID()}`;

  try {
    const sourceDb = new DatabaseSync(resolvedSource, { readOnly: true });

    try {
      sourceDb.exec(`VACUUM INTO '${escapeSqlStringLiteral(stagingPath)}'`);
    } finally {
      sourceDb.close();
    }

    assertSqliteIntegrity(stagingPath);

    const sha256 = computeFileSha256(stagingPath);
    const bytes = statSync(stagingPath).size;

    writeFileSync(
      checksumStagingPath,
      `${sha256}  ${path.basename(resolvedOut)}\n`,
      "utf-8"
    );

    renameSync(stagingPath, resolvedOut);
    renameSync(checksumStagingPath, checksumPath);

    return {
      backupPath: resolvedOut,
      checksumPath,
      sha256,
      bytes,
    };
  } catch (error) {
    rmSync(stagingPath, { force: true });
    rmSync(checksumStagingPath, { force: true });
    throw error;
  }
};

export const verifyBackupChecksum = (backupPath: string): VerifiedChecksum => {
  const resolvedBackup = path.resolve(backupPath);
  const checksumPath = getChecksumPath(resolvedBackup);

  if (!existsSync(resolvedBackup)) {
    throw new Error(`Backup file does not exist: ${resolvedBackup}`);
  }

  if (!existsSync(checksumPath)) {
    throw new Error(`Missing SHA-256 checksum sidecar: ${checksumPath}`);
  }

  const rawSidecar = readFileSync(checksumPath, "utf-8").trim();
  const match = sha256Pattern.exec(rawSidecar);
  const expected = match?.groups?.digest;

  if (expected === undefined) {
    throw new Error(`Malformed SHA-256 checksum sidecar: ${checksumPath}`);
  }

  const actual = computeFileSha256(resolvedBackup);

  if (actual !== expected) {
    throw new Error(
      `Backup checksum mismatch for ${resolvedBackup}: expected ${expected}, got ${actual}.`
    );
  }

  assertSqliteIntegrity(resolvedBackup);

  return { sha256: actual, checksumPath };
};

export const restoreDatabase = ({
  backupPath,
  targetPath,
}: RestoreOptions): RestoreResult => {
  const resolvedBackup = path.resolve(backupPath);
  const resolvedTarget = path.resolve(targetPath);
  const { sha256 } = verifyBackupChecksum(resolvedBackup);

  mkdirSync(path.dirname(resolvedTarget), { recursive: true });

  const stagingPath = `${resolvedTarget}.restore.${process.pid}.${randomUUID()}`;

  try {
    copyFileSync(resolvedBackup, stagingPath);

    const stagedSha = computeFileSha256(stagingPath);

    if (stagedSha !== sha256) {
      throw new Error(
        `Staged restore checksum mismatch for ${resolvedTarget}.`
      );
    }

    assertSqliteIntegrity(stagingPath);

    // Clear stale WAL/SHM sidecars so SQLite never replays old frames onto the restored DB.
    rmSync(`${resolvedTarget}-wal`, { force: true });
    rmSync(`${resolvedTarget}-shm`, { force: true });

    renameSync(stagingPath, resolvedTarget);

    return {
      targetPath: resolvedTarget,
      sha256,
      bytes: statSync(resolvedTarget).size,
    };
  } catch (error) {
    rmSync(stagingPath, { force: true });
    throw error;
  }
};

const resolveDefaultDatabasePath = (): string => {
  const override = process.env.PAYLOAD_DATABASE_URL?.trim();

  if (override !== undefined && override !== "") {
    return fileURLToPath(override);
  }

  return path.resolve(process.cwd(), "apps", "web", ".data", "payload.sqlite");
};

const formatBackupTimestamp = (): string =>
  new Date().toISOString().replaceAll(/[:.]/gu, "-");

const parseFlagValue = (
  args: readonly string[],
  flag: string
): string | null => {
  const index = args.indexOf(flag);

  if (index === -1) {
    return null;
  }

  const next = args[index + 1];

  if (next === undefined || next.startsWith("--")) {
    throw new Error(`Flag ${flag} requires a value.`);
  }

  return next;
};

const cliUsage =
  "Usage: node scripts/cms-backup.ts <create|backup [--source path] [--out path] | restore --in path [--target dbPath]>";

const runCli = (): void => {
  const [command, ...rest] = process.argv.slice(2);

  if (command === "--help" || command === "-h") {
    process.stdout.write(`${cliUsage}\n`);

    return;
  }

  if (command === "create" || command === "backup") {
    const sourcePath =
      parseFlagValue(rest, "--source") ?? resolveDefaultDatabasePath();

    const defaultOut = path.resolve(
      path.dirname(sourcePath),
      "backups",
      `payload-${formatBackupTimestamp()}.sqlite`
    );

    const outPath = parseFlagValue(rest, "--out") ?? defaultOut;
    const result = backupDatabase({ sourcePath, outPath });

    process.stdout.write(
      `Backup created: ${result.backupPath} (${result.bytes} bytes, sha256=${result.sha256})\n`
    );

    return;
  }

  if (command === "restore") {
    const backupPath = parseFlagValue(rest, "--in");

    if (backupPath === null) {
      throw new Error(
        "Usage: node scripts/cms-backup.ts restore --in <backupPath> [--target <dbPath>]"
      );
    }

    const targetPath =
      parseFlagValue(rest, "--target") ?? resolveDefaultDatabasePath();

    const result = restoreDatabase({ backupPath, targetPath });

    process.stdout.write(
      `Database restored: ${result.targetPath} (${result.bytes} bytes, sha256=${result.sha256})\n`
    );

    return;
  }

  throw new Error(cliUsage);
};

const [, invokedFile] = process.argv;

if (
  invokedFile !== undefined &&
  path.resolve(import.meta.filename).toLowerCase() ===
    path.resolve(invokedFile).toLowerCase()
) {
  runCli();
}
