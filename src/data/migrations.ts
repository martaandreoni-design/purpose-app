// Never change or remove a migration after it is merged. Add a new one at the end.
export const migrations: string[] = [
  `CREATE TABLE settings (
    name TEXT PRIMARY KEY NOT NULL,
    value TEXT NOT NULL,
    changed_at TEXT NOT NULL
  );`,
];
