const sqlite3 = require('sqlite3')
const {open} = require('sqlite')

// Criação da funcao 
async function conectarBanco() {
    // 1. Abrindo conexao com o banco
    const db = await open({
        filename: './database.db',
        driver: sqlite3.Database
    })

    //2. Executa a DDL (Criação da tabela)
    await db.exec(`
        CREATE TABLE IF NOT EXISTS Equipamentos (
        id INTERGER PRIMARY KEY AUTOINCREMENT,
        patrimonio TEXT NOT NULL UNIQUE,
        descricao TEXT NOT NULL,
        laboratorio TEXT NOT NULL,
        status TEXT NOT NULL
        )
    `)

    console.log("Banco de Dados SQLite conectando e sincronizando!")

    return db
}

module.exports = conectarBanco