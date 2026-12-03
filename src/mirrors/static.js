import { mkdir } from "node:fs/promises";
import { fixedFetch, downloadFile } from "../fetch.js";
import { dirname, join } from "node:path";
import { OUT_DIR } from "../constants.js";

export default async function mirror() {
  console.log("Mirroring Static...");
  /**
   * @type {string[]}
   */
  const files = await fixedFetch("/staticindex").then((i) => i.json());

  for (const path of files) {
    console.log(`Downloading file ${path}`);
    await mkdir(join(OUT_DIR, dirname(path)), { recursive: true });
    await downloadFile(path, join(OUT_DIR, path));
  }
}
