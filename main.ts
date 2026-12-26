// 1 Prompt Art entry runner (Node 22, standard library only).
// The entry is the X post named in POST.json; this program validates that
// address and copies POST.json to the output directory for the grader.
// Nothing written here is scored — the house reads the post itself, so the
// only job here is handing in exactly the address POST.json names, unchanged.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const statusPattern = /^https:\/\/(www\.|mobile\.)?(x|twitter)\.com\/[A-Za-z0-9_]+\/status\/\d+$/;

function loadPostUrl(): string {
  const raw = readFileSync(join(botDir, 'POST.json'), 'utf8');
  const parsed: unknown = JSON.parse(raw);
  const url = (parsed as { url?: unknown }).url;
  if (typeof url !== 'string' || !statusPattern.test(url)) {
    throw new Error(`POST.json url is not an X post address: ${String(url)}`);
  }
  return url;
}

try {
  const url = loadPostUrl();
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, 'POST.json'), JSON.stringify({ url }, null, 2) + '\n');
  console.log(`1-prompt-art: handed in ${url}`);
} catch (err) {
  console.error(`1-prompt-art entry failed: ${(err as Error).message}`);
  process.exit(1);
}
