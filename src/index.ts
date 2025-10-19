// /src/index.ts
import { Database } from './Database';
import { BaseModel } from './BaseModel';
import { User } from './User';

async function main() {
    const db = new Database('./main.db');
    // "Injeta" a conexão do banco em todos os nossos modelos
    BaseModel.use(db);

    // Cria a tabela (ainda precisamos do db.run para isso)
    await db.run(`
        CREATE TABLE IF NOT EXISTS users (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            name TEXT NOT NULL,
            email TEXT NOT NULL UNIQUE
        );
    `);
    await db.run(`INSERT OR IGNORE INTO users (name, email) VALUES (?, ?)`, ['Alice', 'alice@email.com']);
    await db.run(`INSERT OR IGNORE INTO users (name, email) VALUES (?, ?)`, ['Bob', 'bob@email.com']);

    // --- USANDO O NOSSO ORM ---
    console.log("\nBuscando todos os usuários com o Model:");
    const allUsers = await User.all<User>(); // <User> para o TypeScript saber o tipo de retorno
    console.log("Resultado:", allUsers);

    console.log("\nBuscando apenas o email de 'Alice' com o Model:");
    const alice = await User.select<User>('email')
                            .where('name', '=', 'Alice')
                            .get();
    console.log("Resultado:", alice);

    db.close();
}

main();