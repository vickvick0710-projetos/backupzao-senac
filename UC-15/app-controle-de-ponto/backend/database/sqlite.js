const sqlite3 = require('sqlite3')
const { open } = require('sqlite')
 
async function conectarBanco() {
    const db = await open({
        filename: './sigrh_ponto.db',
        driver: sqlite3.Database
    })
 
    await db.run('PRAGMA foreign_keys = ON')
 
    await db.exec(`
    CREATE TABLE IF NOT EXISTS Colaboradores (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE,
        setor TEXT,
        senha TEXT NOT NULL
    ) `)
 
    await db.exec(`
    CREATE TABLE IF NOT EXISTS Registros_Ponto (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        id_colaborador INTEGER NOT NULL,
        data TEXT NOT NULL,
        hora TEXT NOT NULL,
        FOREIGN KEY (id_colaborador) REFERENCES Colaboradores(id)
    ) `)
 
    console.log('🎲 Banco de dados SIGRH conectado')
    return db
}
 
module.exports = conectarBanco