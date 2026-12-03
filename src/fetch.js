import { writeFile } from "node:fs/promises";
import packageM from "../package.json" with { type: "json" };
const BASE = "https://assets.abyssalfragments.org/";

/**
 * reqwest uwu
 * @param {string} path
 * @param {RequestInit} init
 */
export function fixedFetch(path, init = {}) {
  const url = new URL(BASE);
  url.pathname = path;
  return fetch(url, {
    ...init,
    headers: {
      ...init,
      "User-Agent": `AssetsApiMirror/${packageM.version} fragmentedadmin@abyssalfragments.org`,
    },
  });
}

/**
 *
 * @param {string} path
 * @param {string} target
 */
export async function downloadImage(path, target) {
  console.log(`Downloading image ${path} to ${target}`);
  await writeFile(
    target,
    await fixedFetch(path)
      .then((i) => (i.ok ? i : Promise.reject(new Error(`Failed to fetch image ${path}`))))
      .then((i) => i.arrayBuffer())
      .then(Buffer.from),
  );
}
