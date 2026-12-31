import { getDatabase } from './database';

const WELCOME_SEEN = 'welcome_seen';

export async function getWelcomeSeen(): Promise<boolean> {
  const database = await getDatabase();
  const row = await database.getFirstAsync<{ value: string }>(
    'SELECT value FROM settings WHERE name = ?',
    WELCOME_SEEN,
  );
  return row?.value === 'yes';
}

export async function saveWelcomeSeen(): Promise<void> {
  const database = await getDatabase();
  await database.runAsync(
    `INSERT INTO settings (name, value, changed_at) VALUES (?, ?, ?)
     ON CONFLICT (name) DO UPDATE SET value = excluded.value, changed_at = excluded.changed_at`,
    WELCOME_SEEN,
    'yes',
    new Date().toISOString(),
  );
}
