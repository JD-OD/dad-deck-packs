// Extracts the original question arrays from the preserved prototype
// (dad-deck/legacy/connect-cards.jsx) and emits packs/dad-teen-core-v1.json.
// Run once from the repo root: node tools/build-core-pack.mjs
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';

const SRC = new URL('../../dad-deck/legacy/connect-cards.jsx', import.meta.url);
const src = readFileSync(SRC, 'utf8');

function extractArray(name) {
  const m = src.match(new RegExp(`const ${name} = \\[([\\s\\S]*?)\\n\\];`));
  if (!m) throw new Error(`Array ${name} not found`);
  // The block is a plain JS array literal of string literals — safe to evaluate.
  return Function(`return [${m[1]}]`)();
}

const conversation = extractArray('CONVERSATION_QUESTIONS');
const realtalk = extractArray('REAL_TALK_QUESTIONS');

const pad = (n) => String(n).padStart(3, '0');
const questions = [
  ...conversation.map((text, i) => ({ id: `dt1-c-${pad(i + 1)}`, cat: 'conversation', text })),
  ...realtalk.map((text, i) => ({ id: `dt1-r-${pad(i + 1)}`, cat: 'realtalk', text })),
];

const pack = { id: 'dad-teen-core-v1', deck: 'dad-teen', questions };
mkdirSync(new URL('../packs/', import.meta.url), { recursive: true });
writeFileSync(
  new URL('../packs/dad-teen-core-v1.json', import.meta.url),
  JSON.stringify(pack, null, 2) + '\n'
);
console.log(`dad-teen-core-v1: ${conversation.length} conversation + ${realtalk.length} realtalk = ${questions.length}`);
