// Arquivo: src/database/sqlite.js

const sqlite3 = require('sqlite3');
const { open } = require('sqlite');

async function conectarBanco(){
  const db = await open({
    filename: './database.db',
    driver: sqlite3.Database
  });

  // Criando a tabela de Usuários
  await db.exec(`
    CREATE TABLE IF NOT EXISTS Usuarios (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      nome TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      senha TEXT NOT NULL
    )
  `);

  console.log("📦 Banco de dados SQLite conectado!");
  return db;
}

module.exports = conectarBanco;