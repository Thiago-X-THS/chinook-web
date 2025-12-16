const sqlite = require("sqlite3").verbose();
const { log } = require("console");
const path = require("path");

//resolve junta internamente e monta o caminho da pasta do banco
const dbPath = path.resolve(__dirname, "../../../database/chinookDB.sqlite"); 

//Atribuimos o banco SQLite, para ele passamos o local onde está o DB e caso não encontre retorna um error message.
const db = new sqlite.Database(dbPath, (err) => {
    if (err) {
        console.error("Erro ao conectar no SQLite:", err.message);
        return
    };
    
    //printa o text mais o pah que é o endereço do BD nos arquivos:
    //Conectado no SQLite: C:\vsc\chinook\database\chinookDB.sqlite
    console.log("Conectado no SQLite:", dbPath);
});

//exporta o banco para ser acessado em outros lugares
module.exports = db;