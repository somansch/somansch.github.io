// Takes every integration's overview picture from its repository and writes a
// small one for the list and a large one for the pop-up into public/shots,
// with their sizes in src/pictures.json. A picture that cannot be read is left
// out; the page then shows the integration without one.
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";
import { INTEGRATIONS, OWNER } from "../src/integrations.js";

const site = join(dirname(fileURLToPath(import.meta.url)), "..");
const out = join(site, "public", "shots");
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

// The ground the cards stand on in every picture.
const ground = "#111111";

async function read(url) {
  for (let attempt = 1; ; attempt++) {
    try {
      const answer = await fetch(url);
      if (!answer.ok) throw new Error(`GitHub answered ${answer.status}`);
      return Buffer.from(await answer.arrayBuffer());
    } catch (err) {
      if (attempt === 3) throw err;
      await new Promise((resolve) => setTimeout(resolve, 2000 * attempt));
    }
  }
}

const pictures = {};
for (const { repo, picture } of INTEGRATIONS) {
  if (!picture) continue;
  try {
    const source = await read(`https://raw.githubusercontent.com/${OWNER}/${repo}/main/docs/${picture}`);
    // The first frame of an animation.
    const still = sharp(source, { limitInputPixels: false }).flatten({ background: ground });
    const { width, height } = await still.metadata();
    await still
      .clone()
      .resize(480, 360, { fit: "contain", background: ground })
      .webp({ quality: 82 })
      .toFile(join(out, `${repo}-small.webp`));
    // An animation is shown as it is.
    let large = `${repo}.webp`;
    if (picture.endsWith(".gif")) {
      large = `${repo}.gif`;
      writeFileSync(join(out, large), source);
    } else {
      await still.clone().webp({ quality: 88 }).toFile(join(out, large));
    }
    pictures[repo] = { large, width, height };
  } catch (err) {
    console.warn(`${repo}: no picture, ${err.message}`);
  }
}
writeFileSync(join(site, "src", "pictures.json"), JSON.stringify(pictures, null, 2) + "\n");
console.log(`pictures: ${Object.keys(pictures).length} of ${INTEGRATIONS.filter((item) => item.picture).length}`);
