import { defaultDatabaseDirectory, openDatabaseAsync, type SQLiteDatabase } from 'expo-sqlite';

import { migrations } from './migrations';
import { keepOutOfBackup } from './noBackup';

let opening: Promise<SQLiteDatabase> | undefined;

// Everyone shares one open database. If opening fails, the next call tries again.
export function getDatabase(): Promise<SQLiteDatabase> {
  opening ??= open().catch((error) => {
    opening = undefined;
    throw error;
  });
  return opening;
}

async function open(): Promise<SQLiteDatabase> {
  // This comes first: nothing is saved in a folder that a backup could copy.
  await keepOutOfBackup(defaultDatabaseDirectory);
  const database = await openDatabaseAsync('purpose.db');
  try {
    await migrate(database);
  } catch (error) {
    await database.closeAsync();
    throw error;
  }
  return database;
}

// "user_version" says how many migrations are done.
async function migrate(database: SQLiteDatabase) {
  const row = await database.getFirstAsync<{ user_version: number }>('PRAGMA user_version');
  const done = row?.user_version ?? 0;
  if (done > migrations.length) {
    throw new Error('The data comes from a newer version of the app');
  }

  for (let version = done + 1; version <= migrations.length; version++) {
    await database.withExclusiveTransactionAsync(async (transaction) => {
      await transaction.execAsync(migrations[version - 1]);
      // PRAGMA takes no "?" values. The number is our own, never text from outside.
      await transaction.execAsync(`PRAGMA user_version = ${version}`);
    });
  }
}
