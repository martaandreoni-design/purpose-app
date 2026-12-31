#!/usr/bin/env node
// Flags UI code that bypasses the design system or breaks on other screen sizes.
// Usage: node check-ui.mjs [file or folder ...]   (default: app src)
// A line can be excused with a reason:  // ui-ok: <why>
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const rules = [
  ['raw-colour', /['"`](#[0-9a-f]{3,8}|rgba?\([^)]*\)|hsla?\([^)]*\))['"`]/i, 'Use a colour from the theme.'],
  ['raw-type', /\b(fontSize|lineHeight|fontFamily)\s*:\s*['"\d]/, 'Use a text style from the theme.'],
  ['raw-radius', /\bborder\w*Radius\s*:\s*[1-9]/, 'Use a radius from the theme.'],
  ['raw-spacing', /\b(padding|margin|gap|rowGap|columnGap)\w*\s*:\s*-?[1-9]/, 'Use a spacing step from the theme.'],
  ['fixed-width', /\bwidth\s*:\s*([2-9]\d{2}|\d{4,})\b/, 'Widths this large break small phones. Use flex, or maxWidth.'],
  ['frozen-size', /\bDimensions\.get\(/, 'Use useWindowDimensions, so rotation and split screen work.'],
  ['no-font-scaling', /allowFontScaling\s*=\s*\{\s*false\s*\}/, 'People must be able to enlarge text.'],
  ['old-touchable', /\bTouchable(Opacity|Highlight|WithoutFeedback|NativeFeedback)\b/, 'Use Pressable.'],
  ['old-safe-area', /import\s*\{[^}]*\bSafeAreaView\b[^}]*\}\s*from\s*['"]react-native['"]/, 'Import it from react-native-safe-area-context.'],
  ['old-tabs-import', /expo-router\/unstable-native-tabs/, 'Use expo-router/native-tabs.'],
];
// The theme is where raw values belong.
const isTheme = (path) => /(^|\/)theme(\/|\.tsx?$)/.test(path);
const isTest = (path) => /__tests__|\.test\.tsx?$/.test(path);

function filesIn(path) {
  if (statSync(path).isFile()) return [path];
  return readdirSync(path, { withFileTypes: true }).flatMap((entry) =>
    entry.name === 'node_modules' || entry.name.startsWith('.') ? [] : filesIn(join(path, entry.name)),
  );
}

const given = process.argv.slice(2);
const missing = given.filter((path) => !existsSync(path));
if (missing.length > 0) {
  console.error(`Not found: ${missing.join(', ')}`);
  process.exit(2);
}
const targets = given.length > 0 ? given : ['app', 'src'].filter(existsSync);
const files = targets.flatMap(filesIn).filter((p) => /\.tsx?$/.test(p) && !isTheme(p) && !isTest(p));

let count = 0;
for (const file of files) {
  const lines = readFileSync(file, 'utf8').split('\n');
  lines.forEach((line, index) => {
    if (/\/\/\s*ui-ok:\s*\S/.test(line)) return;
    for (const [name, pattern, advice] of rules) {
      if (pattern.test(line)) {
        count += 1;
        console.log(`${file}:${index + 1}  ${name}  ${advice}\n    ${line.trim()}`);
      }
    }
  });
}
console.log(`${files.length} files checked, ${count} to fix.`);
process.exit(count > 0 ? 1 : 0);
