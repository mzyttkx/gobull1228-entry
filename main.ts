// Quote the GoBull.ai Waitlist Post, Win on Engagement (make.fun $50).
// The entry is the X post named in POST.json. This program validates the
// address shape offline and copies POST.json to /output, where the house
// reads it and then reads the post itself for its public counts.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url));
const raw = readFileSync(join(here, 'POST.json'), 'utf8');
const post: unknown = JSON.parse(raw);

if (typeof post !== 'object' || post === null || Array.isArray(post)) {
  throw new Error('POST.json must be a JSON object');
}
const url = (post as { url?: unknown }).url;
if (typeof url !== 'string') {
  throw new Error('POST.json must carry a string "url"');
}
const match =
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/([A-Za-z0-9_]{1,15})\/status\/(\d+)(\?[^\s#]*)?(#[^\s]*)?$/.exec(
    url,
  );
if (!match) {
  throw new Error(`not an X status URL: ${url}`);
}
// The quote must come from the entrant's own public account, never from
// the sponsor account whose waitlist post it quotes.
if (match[3].toLowerCase() === 'gobull_ai') {
  throw new Error('POST.json must name the entrant post, not @GoBull_AI');
}

mkdirSync('/output', { recursive: true });
copyFileSync(join(here, 'POST.json'), '/output/POST.json');
console.log(`POST.json ok: @${match[3]} status ${match[4]}`);
console.log('copied POST.json to /output/POST.json');
