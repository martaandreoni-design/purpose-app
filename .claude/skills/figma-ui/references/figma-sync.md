# Reading Figma

Use this only when the saved files cannot answer the question.

## The budget

The owner's Starter plan allows about 20 reads a month. Figma does not say when
the count resets. Each of these is one read, even when small: `get_design_context`,
`get_metadata`, `get_screenshot`, `get_variable_defs`, `use_figma` (when reading).
`whoami` and writing tools are free.

- Before you read, tell the owner how many reads you plan.
- One call per page with `scripts/figma-dump.js` beats one call per component.
- Do not send many reads at once. If the limit hits halfway, you cannot choose what
  you lose.
- If you see "tool call limit", stop. Do not retry. Work from the saved files, or
  use the free way below.

## The free way: ask the owner

The owner can do this in the Figma app, with no limit:

- **A component's values:** select it, and send a screenshot of the right panel.
- **Icons and pictures:** select, Export, SVG. Best for assets in any case.
- **A new screen:** export it as PNG.

## Which file

The file key is in `figma-file.local`, next to `SKILL.md`. It is not in Git,
because the repository is public. If it is missing, ask the owner for the link. Do
not write the key or link into any file that Git tracks.

## How to read one page

1. Load the `figma:figma-use` skill.
2. Call `create_session` with the file key.
3. Call `use_figma` with the code in `scripts/figma-dump.js`. Change `PAGE_ID`.
4. Save the result: values into `components.md` or `tokens.md`, with the date.

The script was run on the real file on 2026-12-31 and works. For a new page, it gives
each component's values; for a set, only the differences after the first variant.

For one component with a picture, use `get_design_context` on its node, after the
`figma:figma-design-to-code` skill.

## What we have read

Read in full on 2026-12-31: Buttons 18:157, Navigation 18:160, Pills 18:147, Checkbox
54:512, Text 62:1039, Cards 74:1388, Dialogue 74:1620, Bottom Navi 99:2102,
Illustration 28:207 (the list, and nine pictures as SVG), and the layout of the screens
on 95:693.

Not read, because no MVP screen needs them: Slider 62:757, Radio 62:597, and the
details of Progress 54:298. The values we have for radio and progress come from the
sheet and modal that use them.

Read again on 2026-12-31: Welcome 0 (95:694). The rainbow's large shape had changed
from peach to violetSoft. The other saved pictures were not checked again.

## When the owner changes Figma

Ask which page changed and read only that one. Update the saved files and the date.
If the change affects code that exists, list the files, and ask before you edit.
