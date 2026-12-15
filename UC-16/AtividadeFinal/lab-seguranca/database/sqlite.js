const path = require('path');
const Database = require('better-sqlite3');

function conectarBanco() {
  // Aponta para o ficheiro seguro.db que está dentro de lab-seguranca
  const dbPath = path.resolve(__dirname, '../seguro.db');
  const db = new Database(dbPath);

  db.pragma('foreign_keys = ON');

  db.exec(`
    CREATE TABLE IF NOT EXISTS usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE,
      senha_hash TEXT,
      email TEXT UNIQUE,
      perfil TEXT
    )
  `);

  return db;
}

module.exports = conectarBanco();