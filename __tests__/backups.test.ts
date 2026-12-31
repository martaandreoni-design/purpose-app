const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');

import appJson from '../app.json';

const { pointToRules, writeRules } = require('../plugins/withNoBackup');

const domains = [
  'root',
  'file',
  'database',
  'sharedpref',
  'external',
  'device_root',
  'device_file',
  'device_database',
  'device_sharedpref',
];

test('Android rules exclude all nine domains in every block', () => {
  const folder = fs.mkdtempSync(path.join(os.tmpdir(), 'android-'));
  writeRules(folder);
  const rules = fs.readFileSync(
    path.join(folder, 'app/src/main/res/xml/data_extraction_rules.xml'),
    'utf8',
  );

  for (const block of ['cloud-backup', 'device-transfer', 'cross-platform-transfer']) {
    const content = rules.split(new RegExp(`</?${block}[^>]*>`))[1];
    for (const domain of domains) {
      expect(content).toContain(`<exclude domain="${domain}" path="." />`);
    }
  }
  expect(rules).not.toContain('<include');
});

test('the Android manifest points to the rules', () => {
  const manifest = { manifest: { application: [{ $: { 'android:name': '.MainApplication' } }] } };

  expect(pointToRules(manifest).manifest.application[0].$).toHaveProperty(
    ['android:dataExtractionRules'],
    '@xml/data_extraction_rules',
  );
});

test('app.json turns off Android backup and uses our plugin', () => {
  expect(appJson.expo.android.allowBackup).toBe(false);
  expect(appJson.expo.plugins).toContain('./plugins/withNoBackup');
});
