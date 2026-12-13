// The Coco Mademoiselle Copycat Perfume Recipe Contest
// Slug: u-goldbars-the-coco-mademoiselle-copycat-perfume-c489a186
// Entry: 744 characters (gate: 1-800 chars)
import { mkdir, writeFile } from "node:fs/promises";
import { join } from "node:path";

const text = `Citrus Rose Chypre — an original inspired-by DIY (not the commercial formula)
You need: 30 ml glass spray bottle, dropper, small funnel.
Top: 8 drops Sicilian/sweet orange, 6 bergamot.
Heart: 7 May rose, 6 jasmine, 4 lychee fragrance oil.
Base: 5 patchouli, 3 vetiver, 4 vanilla, 5 white musk fragrance oil.
Carrier: 30 ml perfumer's alcohol (or fractionated coconut oil for a roll-on).
Add base, then heart, then top to the bottle; top up with carrier, cap, shake gently 30 seconds. Rest in a dark, cool cupboard 7-14 days, shaking daily — the sharp citrus softens into rose-jasmine over a warm, clean musk. Strain if cloudy.
Patch-test inner elbow for 24 hours first; avoid eyes/broken skin, keep from flame and children, use within 6 months.`;

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
await mkdir(outputDir, { recursive: true });
await writeFile(join(outputDir, "entry.txt"), text + "\n", "utf8");
