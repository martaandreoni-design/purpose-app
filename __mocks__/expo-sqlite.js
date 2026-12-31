/* eslint-env jest, node */
// A stand-in for expo-sqlite. It uses the SQLite that is part of Node, so the
// tests run our real SQL. It saves to a file in a temporary folder, one per test
// file. It only has the functions that our code calls.
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { DatabaseSync } = process.getBuiltinModule('node:sqlite');

// Kept on globalThis, so that the folder survives jest.resetModules().
globalThis.sqliteFolder ??= fs.mkdtempSync(path.join(os.tmpdir(), 'purpose-'));

class Database {
  constructor(file) {
    this.file = file;
    this.connection = new DatabaseSync(file);
  }

  async execAsync(sql) {
    this.connection.exec(sql);
  }

  async runAsync(sql, ...values) {
    return this.connection.prepare(sql).run(...values);
  }

  async getFirstAsync(sql, ...values) {
    return this.connection.prepare(sql).get(...values) ?? null;
  }

  // Like the real one, the transaction has its own connection.
  async withExclusiveTransactionAsync(task) {
    const transaction = new Database(this.file);
    try {
      await transaction.execAsync('BEGIN EXCLUSIVE');
      await task(transaction);
      await transaction.execAsync('COMMIT');
    } catch (error) {
      await transaction.execAsync('ROLLBACK');
      throw error;
    } finally {
      await transaction.closeAsync();
    }
  }

  async closeAsync() {
    this.connection.close();
  }
}

module.exports = {
  Database,
  defaultDatabaseDirectory: globalThis.sqliteFolder,
  openDatabaseAsync: jest.fn(async (name) => new Database(path.join(globalThis.sqliteFolder, name))),
};
