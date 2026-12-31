const fs = require('node:fs');

// The app is loaded again in each test, like after a full restart.
jest.mock('../modules/no-backup/src/NoBackupModule', () => ({
  __esModule: true,
  default: { excludeFolderAsync: jest.fn(async () => true) },
}));

function startApp() {
  jest.resetModules();
  return {
    sqlite: require('expo-sqlite'),
    noBackup: require('../modules/no-backup/src/NoBackupModule').default,
    ...(require('../src/data/database') as typeof import('../src/data/database')),
    ...(require('../src/data/migrations') as typeof import('../src/data/migrations')),
    ...(require('../src/data/settings') as typeof import('../src/data/settings')),
  };
}

type App = ReturnType<typeof startApp>;

async function closeApp(app: App) {
  await (await app.getDatabase()).closeAsync();
}

async function version(app: App) {
  const database = new app.sqlite.Database(`${app.sqlite.defaultDatabaseDirectory}/purpose.db`);
  const row = await database.getFirstAsync('PRAGMA user_version');
  await database.closeAsync();
  return row.user_version;
}

beforeEach(() => {
  // Each test starts with no database.
  const { sqliteFolder } = globalThis as { sqliteFolder?: string };
  if (sqliteFolder) fs.rmSync(`${sqliteFolder}/purpose.db`, { force: true });
});

test('gives false when nothing is saved', async () => {
  const app = startApp();

  expect(await app.getWelcomeSeen()).toBe(false);
});

test('keeps the setting after a close and a new start', async () => {
  const first = startApp();
  await first.saveWelcomeSeen();
  await closeApp(first);

  expect(await startApp().getWelcomeSeen()).toBe(true);
});

test('saves twice without an error, in one row', async () => {
  const app = startApp();
  await app.saveWelcomeSeen();
  await app.saveWelcomeSeen();

  const database = await app.getDatabase();
  expect(await database.getFirstAsync('SELECT COUNT(*) AS rows FROM settings')).toEqual({
    rows: 1,
  });
});

test('runs all migrations on an empty database', async () => {
  const app = startApp();
  await app.getDatabase();

  expect(await version(app)).toBe(app.migrations.length);
});

test('runs no migration on an up-to-date database, and keeps the data', async () => {
  const first = startApp();
  await first.saveWelcomeSeen();
  await closeApp(first);

  const app = startApp();
  const transaction = jest.spyOn(app.sqlite.Database.prototype, 'withExclusiveTransactionAsync');

  expect(await app.getWelcomeSeen()).toBe(true);
  expect(transaction).not.toHaveBeenCalled();
});

test('keeps the old data and version when a migration fails halfway', async () => {
  const first = startApp();
  await first.saveWelcomeSeen();
  await closeApp(first);

  const broken = startApp();
  const before = broken.migrations.length;
  broken.migrations.push('DELETE FROM settings; CREATE TABLE half (x); SELECT * FROM missing; x');
  await expect(broken.getDatabase()).rejects.toThrow();

  expect(await version(broken)).toBe(before);
  const app = startApp();
  expect(await app.getWelcomeSeen()).toBe(true);
  const database = await app.getDatabase();
  expect(
    await database.getFirstAsync('SELECT name FROM sqlite_master WHERE name = ?', 'half'),
  ).toBeNull();
});

test('refuses a database from a newer app, and changes nothing', async () => {
  const first = startApp();
  const database = await first.getDatabase();
  await database.execAsync('PRAGMA user_version = 99');
  await database.closeAsync();

  const app = startApp();
  await expect(app.getDatabase()).rejects.toThrow('newer version');
  expect(await version(app)).toBe(99);
});

test('iPhone: sets the backup mark before the database opens', async () => {
  const app = startApp();
  await app.getDatabase();

  expect(app.noBackup.excludeFolderAsync).toHaveBeenCalledWith(app.sqlite.defaultDatabaseDirectory);
  expect(app.noBackup.excludeFolderAsync.mock.invocationCallOrder[0]).toBeLessThan(
    app.sqlite.openDatabaseAsync.mock.invocationCallOrder[0],
  );
});

test('iPhone: does not open the database when the mark fails, and tries again later', async () => {
  const app = startApp();
  app.noBackup.excludeFolderAsync.mockResolvedValueOnce(false);

  await expect(app.getDatabase()).rejects.toThrow('out of backups');
  expect(app.sqlite.openDatabaseAsync).not.toHaveBeenCalled();

  await app.getDatabase();
  expect(app.sqlite.openDatabaseAsync).toHaveBeenCalledTimes(1);
});

test('opens the database only once when two parts ask at the same time', async () => {
  const app = startApp();
  const [one, two] = await Promise.all([app.getDatabase(), app.getDatabase()]);

  expect(one).toBe(two);
  expect(app.sqlite.openDatabaseAsync).toHaveBeenCalledTimes(1);
});
