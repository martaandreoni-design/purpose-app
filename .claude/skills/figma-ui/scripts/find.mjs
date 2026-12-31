#!/usr/bin/env node
// Search the saved Figma library. Uses no Figma tool calls.
// Usage: node find.mjs pencil trash     -> components and icons matching any word
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const refs = join(dirname(fileURLToPath(import.meta.url)), '..', 'references');
const words = process.argv.slice(2).map((w) => w.toLowerCase());
if (words.length === 0) {
  console.error('Usage: node find.mjs <word> [word...]');
  process.exit(2);
}
const matches = (text) => words.some((w) => text.toLowerCase().includes(w));

const components = readFileSync(join(refs, 'components.md'), 'utf8')
  .split('\n')
  .filter((line) => line.startsWith('| ') && /\d+:\d+/.test(line) && matches(line));

const icons = readFileSync(join(refs, 'icons.tsv'), 'utf8')
  .trim()
  .split('\n')
  .slice(1)
  .filter((line) => matches(line.split('\t')[0]));

console.log(`Components (${components.length})`);
components.forEach((line) => console.log(line));
console.log(`\nIcons (${icons.length})`);
icons.forEach((line) => console.log(line));
if (components.length + icons.length === 0) {
  console.log('\nNo match. Try another word, then read references/components.md before you decide it is missing.');
}
