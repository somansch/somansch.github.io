// Asks GitHub for the latest release of every integration and writes
// src/versions.json. A repository that cannot be read is left out; the page
// then shows it without a version.
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { INTEGRATIONS, OWNER } from "../src/integrations.js";

const headers = { Accept: "application/vnd.github+json", "User-Agent": "site-build" };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

const versions = {};
for (const { repo } of INTEGRATIONS) {
  try {
    const answer = await fetch(`https://api.github.com/repos/${OWNER}/${repo}/releases/latest`, { headers });
    if (answer.ok) versions[repo] = (await answer.json()).tag_name;
    else console.warn(`${repo}: GitHub answered ${answer.status}`);
  } catch (err) {
    console.warn(`${repo}: ${err.message}`);
  }
}
const site = join(dirname(fileURLToPath(import.meta.url)), "..");
writeFileSync(join(site, "src", "versions.json"), JSON.stringify(versions, null, 2) + "\n");
console.log(`versions: ${Object.keys(versions).length} of ${INTEGRATIONS.length}`);
