import app from '../app.json';
import { text } from '../src/theme';

// Typed here, so that we do not need the Node types for one function.
const { existsSync } = jest.requireActual<{ existsSync: (path: string) => boolean }>('fs');

// If a font is missing, the phone quietly shows another one. So check app.json.
type FontOptions = {
  android: {
    fonts: { fontFamily: string; fontDefinitions: { path: string; weight: number }[] }[];
  };
  ios: { fonts: string[] };
};

const plugin = app.expo.plugins.find((entry) => Array.isArray(entry) && entry[0] === 'expo-font');
const fonts = (plugin as unknown as [string, FontOptions])[1];

test.each(Object.entries(text))('app.json builds in the font for %s', (_name, style) => {
  const definition = fonts.android.fonts
    .find((font) => font.fontFamily === style.fontFamily)
    ?.fontDefinitions.find((entry) => entry.weight === Number(style.fontWeight));

  expect(definition).toBeDefined();
  expect(fonts.ios.fonts).toContain(definition?.path);
  expect(existsSync(definition?.path ?? 'missing')).toBe(true);
});
