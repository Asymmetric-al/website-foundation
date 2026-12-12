import { mkdirSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

export const getDatabaseURL = (appRoot: string): string => {
  const override = process.env.PAYLOAD_DATABASE_URL;
  let databasePath = path.resolve(appRoot, ".data", "payload.sqlite");

  if (override !== undefined && override !== "") {
    const url = URL.parse(override);

    if (
      url === null ||
      !override.startsWith("file:///") ||
      url.hash ||
      url.search
    ) {
      throw new Error(
        "Set PAYLOAD_DATABASE_URL to an absolute local file URL."
      );
    }

    try {
      databasePath = fileURLToPath(url);
    } catch (error) {
      throw new Error(
        "Set PAYLOAD_DATABASE_URL to an absolute local file URL.",
        { cause: error }
      );
    }
  }

  mkdirSync(path.dirname(databasePath), { recursive: true });

  return pathToFileURL(databasePath).href;
};
