// Read-only. Paste as `code` in ONE use_figma call per page. Set PAGE_ID first.
// Returns every component on the page with size, spacing, corners, colours and text.
// In a set, the first variant is complete; the others list only the lines that differ.
const PAGE_ID = '18:157';
const MAX_CHARS = 18000; // keep the answer under the tool's output limit

const page = await figma.getNodeByIdAsync(PAGE_ID);
await figma.setCurrentPageAsync(page);
const variables = await figma.variables.getLocalVariablesAsync();
const nameOf = Object.fromEntries(variables.map((v) => [v.id, v.name]));
const round = (n) => Math.round(n * 10) / 10;
const hex = (c) => '#' + [c.r, c.g, c.b].map((x) => Math.round(x * 255).toString(16).padStart(2, '0')).join('');

function paint(list) {
  if (!Array.isArray(list)) return 'mixed';
  return list
    .filter((p) => p.visible !== false)
    .map((p) => {
      if (p.type !== 'SOLID') return p.type;
      const bound = p.boundVariables && p.boundVariables.color;
      const opacity = p.opacity !== undefined && p.opacity < 1 ? '@' + round(p.opacity) : '';
      return (bound ? nameOf[bound.id] || hex(p.color) : hex(p.color)) + opacity;
    })
    .join('+');
}

const paintOf = (node, key) => (key in node ? paint(node[key]) : '');

function describe(node, depth) {
  const parts = [`${node.name} ${node.type} ${round(node.width)}x${round(node.height)}`];
  if ('layoutMode' in node && node.layoutMode !== 'NONE') {
    parts.push(`${node.layoutMode[0]} gap${node.itemSpacing} pad${[node.paddingTop, node.paddingRight, node.paddingBottom, node.paddingLeft].join('/')}`);
  }
  if ('cornerRadius' in node && node.cornerRadius) {
    parts.push(`r${typeof node.cornerRadius === 'number' ? node.cornerRadius : 'mixed'}`);
  }
  if ('fills' in node && paint(node.fills)) parts.push(`fill ${paint(node.fills)}`);
  if ('strokes' in node && paint(node.strokes)) {
    parts.push(`stroke ${paint(node.strokes)} ${typeof node.strokeWeight === 'number' ? node.strokeWeight : 'mixed'}`);
  }
  if ('opacity' in node && node.opacity < 1) parts.push(`opacity${round(node.opacity)}`);
  if ('effects' in node && node.effects.some((e) => e.visible)) parts.push('shadow/effect');
  if (node.type === 'TEXT') {
    const font = typeof node.fontName === 'object' ? `${node.fontName.family} ${node.fontName.style}` : 'mixed';
    const size = typeof node.fontSize === 'number' ? node.fontSize : 'mixed';
    const line = node.lineHeight && node.lineHeight.value ? round(node.lineHeight.value) + (node.lineHeight.unit === 'PERCENT' ? '%' : '') : 'auto';
    parts.push(`"${node.characters.slice(0, 40)}" ${font} ${size}/${line}`);
  }
  const out = ['  '.repeat(depth) + parts.join(' | ')];
  // Icons: one line with the colour, not every path.
  if ('children' in node && node.width <= 24 && node.height <= 24 && !node.findOne((n) => n.type === 'TEXT')) {
    const shape = node.findOne((n) => n.visible && (paintOf(n, 'fills') || paintOf(n, 'strokes')) && !('children' in n));
    if (shape) out[0] += ` | icon colour ${paintOf(shape, 'fills') || paintOf(shape, 'strokes')}`;
    return out;
  }
  if ('children' in node && depth < 6) {
    for (const child of node.children) if (child.visible) out.push(...describe(child, depth + 1));
  }
  return out;
}

const firstInSet = {};
const blocks = page.findAllWithCriteria({ types: ['COMPONENT'] }).map((c) => {
  const set = c.parent.type === 'COMPONENT_SET' ? c.parent : null;
  const lines = describe(c, 0);
  let shown = lines;
  if (set) {
    if (firstInSet[set.id]) shown = [lines[0], ...lines.slice(1).filter((l) => !firstInSet[set.id].includes(l))];
    else firstInSet[set.id] = lines;
  }
  return `[${c.id}] ${set ? set.name + ' ' + set.id + ' > ' : ''}${shown.join('\n')}`;
});

const kept = [];
let length = 0;
for (const block of blocks) {
  if (length + block.length > MAX_CHARS) break;
  kept.push(block);
  length += block.length;
}
const skipped = blocks.slice(kept.length).map((b) => b.slice(0, b.indexOf(']') + 1)).join(' ');
return { page: page.name, total: blocks.length, details: kept.join('\n'), idsOnly: skipped };
