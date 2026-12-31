// Keeps all app data out of Android backups and phone-to-phone transfers.
// Android 11 and older are covered by "allowBackup": false in app.json.
const { AndroidConfig, withAndroidManifest, withDangerousMod } = require('expo/config-plugins');
const fs = require('node:fs');
const path = require('node:path');

// expo-sqlite keeps our database in "file", not in "database".
const DOMAINS = [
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

const excludes = DOMAINS.map((domain) => `    <exclude domain="${domain}" path="." />`).join('\n');

// Android's guide also asks for <platform-specific-params> in the last block,
// with the Apple team ID of the iPhone app. We have no team ID yet.
const RULES = `<?xml version="1.0" encoding="utf-8"?>
<data-extraction-rules>
  <cloud-backup>
${excludes}
  </cloud-backup>
  <device-transfer>
${excludes}
  </device-transfer>
  <cross-platform-transfer platform="ios">
${excludes}
  </cross-platform-transfer>
</data-extraction-rules>
`;

function writeRules(androidFolder) {
  const folder = path.join(androidFolder, 'app/src/main/res/xml');
  fs.mkdirSync(folder, { recursive: true });
  fs.writeFileSync(path.join(folder, 'data_extraction_rules.xml'), RULES);
}

function pointToRules(manifest) {
  const application = AndroidConfig.Manifest.getMainApplicationOrThrow(manifest);
  application.$['android:dataExtractionRules'] = '@xml/data_extraction_rules';
  return manifest;
}

function withNoBackup(config) {
  config = withDangerousMod(config, [
    'android',
    (modConfig) => {
      writeRules(modConfig.modRequest.platformProjectRoot);
      return modConfig;
    },
  ]);
  return withAndroidManifest(config, (modConfig) => {
    modConfig.modResults = pointToRules(modConfig.modResults);
    return modConfig;
  });
}

module.exports = withNoBackup;
module.exports.writeRules = writeRules;
module.exports.pointToRules = pointToRules;
