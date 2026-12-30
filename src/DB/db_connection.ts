import Database from "better-sqlite3";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const db = new Database(
    path.resolve(__dirname, "../../../Banco_de_dados/meu_banco.db")
);

console.log("Banco conectado!");

export default db;