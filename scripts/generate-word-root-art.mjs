import { access, mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname } from 'node:path';
import sharp from 'sharp';
import { build } from 'esbuild';
import { createRequire } from 'node:module';

let key = process.env.GOOGLE_API_KEY || process.env.Google_API_KEY;
if (!key) {
  try {
    const local = (await readFile('.dev.vars', 'utf8')).replace(/^\uFEFF/, '');
    key = local.match(/^(?:GOOGLE_API_KEY|Google_API_KEY)\s*=\s*["']?([^\r\n"']+)/m)?.[1];
  } catch {}
}
if (!key) throw new Error('GOOGLE_API_KEY is not configured in environment or .dev.vars.');

await mkdir('artifacts', { recursive: true });
await build({
  entryPoints: ['src/data/word-roots.ts'],
  bundle: true,
  platform: 'node',
  format: 'cjs',
  outfile: 'artifacts/word-roots-data.cjs',
});
const { curatedWordRoots } = createRequire(import.meta.url)('../artifacts/word-roots-data.cjs');

const jobs = [];
const promptLog = {};
for (const family of curatedWordRoots) {
  for (const item of family.words) {
    if (!item.imageUrl) continue;
    const output = `public${item.imageUrl}`;
    const prompt = [
      'Use case: stylized-concept.',
      `Asset type: visual etymology card illustration for teen English learners (ages 13-19) showing why "${item.word}" grows from the root meaning "${family.coreMeaning}".`,
      `Primary scene: ${item.scenePrompt}`,
      'Art direction: sophisticated playful editorial 3D/mixed-media illustration, warm daylight, tactile clay, paper, wood and ceramic textures, cohesive Lingoost palette (off-white #f7f8f2, deep forest green #183d35, lime #cef579, warm terracotta/tangerine accents).',
      'Composition: crisp 4:3 full-bleed framing, strong single focal point so the visual metaphor is immediately clear even as a card thumbnail.',
      'Strict rules: NO text, NO letters, NO words, NO numbers, NO captions, NO logos, NO watermarks, NO split-screen collage.',
    ].join(' ');
    promptLog[`${family.slug}/${item.word}`] = prompt;
    jobs.push({ id: `${family.slug}/${item.word}`, output, prompt });
  }
}

await mkdir('docs/design', { recursive: true });
await writeFile('docs/design/word-roots.prompts.json', JSON.stringify(promptLog, null, 2));

const model = 'gemini-3.1-flash-image';

async function generateOne(job) {
  try {
    await access(job.output);
    console.log(`Existing ${job.id}`);
    return;
  } catch {}
  await mkdir(dirname(job.output), { recursive: true });
  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent`,
        {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
          body: JSON.stringify({
            contents: [{ parts: [{ text: job.prompt }] }],
            generationConfig: {
              responseModalities: ['IMAGE'],
              imageConfig: { aspectRatio: '4:3', imageSize: '512' },
            },
          }),
          signal: AbortSignal.timeout(180000),
        },
      );
      if (!response.ok) {
        const errText = await response.text().catch(() => '');
        throw new Error(`HTTP ${response.status}: ${errText.slice(0, 180)}`);
      }
      const data = await response.json();
      const part = data.candidates?.[0]?.content?.parts?.find((p) => p.inlineData?.data);
      if (!part) throw new Error('No inlineData returned');
      await sharp(Buffer.from(part.inlineData.data, 'base64'))
        .resize(640, 480, { fit: 'cover' })
        .webp({ quality: 84 })
        .toFile(job.output);
      console.log(`Created ${job.output}`);
      return;
    } catch (error) {
      console.warn(`Attempt ${attempt} failed for ${job.id}: ${error.message}`);
      if (attempt === 3) throw error;
      await new Promise((r) => setTimeout(r, 2000 * attempt));
    }
  }
}

const queue = [...jobs];
async function worker() {
  while (queue.length) {
    const job = queue.shift();
    if (job) await generateOne(job);
  }
}
await Promise.all([worker(), worker(), worker()]);
console.log(`Done: ${jobs.length} curated word-root illustrations ready.`);
