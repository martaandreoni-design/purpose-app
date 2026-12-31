import { Platform } from 'react-native';

// Keeps a folder out of iPhone backups. It throws if it cannot be sure.
// Android needs nothing here: plugins/withNoBackup.js covers it.
export async function keepOutOfBackup(path: string): Promise<void> {
  if (Platform.OS !== 'ios') return;

  // Loaded here because the add-on does not exist on Android.
  // eslint-disable-next-line @typescript-eslint/no-require-imports
  const NoBackup = require('../../modules/no-backup/src/NoBackupModule').default;
  if ((await NoBackup.excludeFolderAsync(path)) !== true) {
    throw new Error('Could not keep the data folder out of backups');
  }
}
